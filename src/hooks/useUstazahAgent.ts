import { useCallback, useEffect, useRef, useState } from "react";
import type { Chapter, LessonModuleType } from "../types/lesson";
import { getTeacherPartMeta, type TeacherPart } from "../data/teacherScope";

export interface UstazahNavigationTarget {
  chapterId?: number;
  module?: LessonModuleType;
  // Legacy aliases
  lessonId?: number;
  part?: LessonModuleType;
}

export interface TranscriptTurn {
  id: string;
  role: "student" | "tutor";
  text: string;
  viaVoice?: boolean;
}

function pcmFloat32ToBase64(float32: Float32Array): string {
  const int16 = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    int16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  const bytes = new Uint8Array(int16.buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64PcmToFloat32(base64: string): Float32Array<ArrayBuffer> {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const sampleCount = Math.floor(bytes.byteLength / 2);
  const samples = new Float32Array(new ArrayBuffer(sampleCount * 4));
  for (let i = 0; i < samples.length; i++) {
    samples[i] = view.getInt16(i * 2, true) / 32768;
  }
  return samples;
}

async function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result || "");
      const idx = result.indexOf(",");
      resolve(idx >= 0 ? result.slice(idx + 1) : result);
    };
    reader.onerror = () => reject(new Error("Failed to read audio data."));
    reader.readAsDataURL(blob);
  });
}

interface UseTeacherAgentOptions {
  lesson?: Chapter;
  chapter?: Chapter;
  part?: TeacherPart;
  module?: TeacherPart;
  focusedExcerpt?: string | null;
  onNavigate?: (target: UstazahNavigationTarget) => void;
}

export function useUstazahAgent(opts: UseTeacherAgentOptions) {
  const chapter = opts.chapter || opts.lesson!;
  const currentPart = opts.module || opts.part || "all";
  const focusedExcerpt = opts.focusedExcerpt || null;
  const onNavigate = opts.onNavigate;

  const [status, setStatus] = useState<
    "idle" | "connecting" | "connected" | "error"
  >("idle");
  const [isMuted, setIsMuted] = useState(false);
  const [isTutorSpeaking, setIsTutorSpeaking] = useState(false);
  const [tutorLevel, setTutorLevel] = useState(0);
  const [micLevel, setMicLevel] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [turns, setTurns] = useState<TranscriptTurn[]>([]);
  const [textDraft, setTextDraft] = useState("");
  const [isAskingText, setIsAskingText] = useState(false);

  const [isRecordingQuestion, setIsRecordingQuestion] = useState(false);
  const [isTranscribingQuestion, setIsTranscribingQuestion] = useState(false);
  const [speakingTurnId, setSpeakingTurnId] = useState<string | null>(null);
  const [autoSpeakReplies, setAutoSpeakReplies] = useState(true);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const isMutedRef = useRef(false);
  const nextStartTimeRef = useRef(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const outputAnalyserRef = useRef<AnalyserNode | null>(null);

  const questionRecorderRef = useRef<MediaRecorder | null>(null);
  const questionStreamRef = useRef<MediaStream | null>(null);
  const questionChunksRef = useRef<BlobPart[]>([]);
  const replyAudioRef = useRef<HTMLAudioElement | null>(null);
  const turnsRef = useRef<TranscriptTurn[]>(turns);
  const onNavigateRef = useRef(onNavigate);
  const suppressResetKeyRef = useRef<string | null>(null);

  isMutedRef.current = isMuted;
  turnsRef.current = turns;
  onNavigateRef.current = onNavigate;

  useEffect(() => {
    if (!isTutorSpeaking) {
      setTutorLevel(0);
      return;
    }

    let rafId = 0;
    const dataBuf = new Uint8Array(256);

    const animateVoice = () => {
      const analyser = outputAnalyserRef.current;
      if (analyser) {
        analyser.getByteTimeDomainData(dataBuf);
        let sum = 0;
        for (let i = 0; i < dataBuf.length; i++) {
          const v = (dataBuf[i] - 128) / 128;
          sum += v * v;
        }
        const rms = Math.sqrt(sum / dataBuf.length);
        setTutorLevel(Math.min(1, rms * 5.2));
      } else {
        const t = performance.now() / 1000;
        const pulse =
          0.5 +
          0.35 * Math.sin(t * 14.5) +
          0.15 * Math.sin(t * 23.0 + 1.1);
        setTutorLevel(Math.max(0.12, Math.min(1, pulse)));
      }
      rafId = window.requestAnimationFrame(animateVoice);
    };

    rafId = window.requestAnimationFrame(animateVoice);
    return () => window.cancelAnimationFrame(rafId);
  }, [isTutorSpeaking]);

  const stopReplyAudio = useCallback(() => {
    if (replyAudioRef.current) {
      replyAudioRef.current.pause();
      replyAudioRef.current.currentTime = 0;
      replyAudioRef.current = null;
    }
    setSpeakingTurnId(null);
    if (activeSourcesRef.current.size === 0) {
      setIsTutorSpeaking(false);
    }
  }, []);

  const stopScheduledAudio = useCallback(() => {
    for (const src of activeSourcesRef.current) {
      try {
        src.stop();
      } catch {
        // ignore
      }
    }
    activeSourcesRef.current.clear();
    if (outputCtxRef.current) {
      nextStartTimeRef.current = outputCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
    setIsTutorSpeaking(false);
  }, []);

  const disconnect = useCallback(() => {
    stopScheduledAudio();
    stopReplyAudio();

    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (inputCtxRef.current) {
      inputCtxRef.current.close().catch(() => {});
      inputCtxRef.current = null;
    }
    if (outputCtxRef.current) {
      outputCtxRef.current.close().catch(() => {});
      outputCtxRef.current = null;
    }
    outputAnalyserRef.current = null;
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    setStatus("idle");
    setMicLevel(0);
    setIsTutorSpeaking(false);
  }, [stopScheduledAudio, stopReplyAudio]);

  useEffect(() => {
    const currentKey = `${chapter.id}:${currentPart}`;
    if (suppressResetKeyRef.current === currentKey) {
      suppressResetKeyRef.current = null;
      return;
    }

    const partMeta = getTeacherPartMeta(currentPart);
    const scopeText =
      currentPart === "all"
        ? `Chapter ${chapter.id}: ${chapter.title} (${chapter.themeLabel})`
        : `Chapter ${chapter.id} (${chapter.title}) · ${partMeta.labelEn}`;

    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(
        JSON.stringify({
          contextUpdate: {
            chapterId: chapter.id,
            module: currentPart,
          },
        })
      );
      setTurns((prev) => [
        ...prev,
        {
          id: `context-${chapter.id}-${currentPart}-${Date.now()}`,
          role: "tutor",
          text: `I've updated our focus to ${scopeText}. What would you like to explore or practice here?`,
        },
      ]);
      return;
    }

    stopReplyAudio();
    setError(null);
    setTurns([
      {
        id: `welcome-${chapter.id}-${currentPart}`,
        role: "tutor",
        text: `Hello! I'm Teacher Siti, your Form 1 English coach. We are currently looking at ${scopeText}. Feel free to ask me any question, request grammar explanations with Malay hints, or ask me to open any chapter!`,
      },
    ]);
  }, [chapter.id, chapter.title, chapter.themeLabel, currentPart, stopReplyAudio]);

  useEffect(() => {
    return () => {
      disconnect();
      if (questionStreamRef.current) {
        questionStreamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, [disconnect]);

  const appendTranscript = useCallback(
    (role: "student" | "tutor", chunk: string, viaVoice = false) => {
      const clean = chunk.trim();
      if (!clean) return;
      setTurns((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.role === role && !last.id.startsWith("welcome-")) {
          const updated = [...prev];
          updated[updated.length - 1] = {
            ...last,
            text: `${last.text} ${clean}`.replace(/\s+/g, " ").trim(),
          };
          return updated;
        }
        return [
          ...prev,
          { id: `${Date.now()}-${Math.random()}`, role, text: clean, viaVoice },
        ];
      });
    },
    []
  );

  const playPcm24kChunk = useCallback((base64Audio: string) => {
    const outCtx = outputCtxRef.current;
    if (!outCtx) return;

    const samples = base64PcmToFloat32(base64Audio);
    if (samples.length === 0) return;

    const buffer = outCtx.createBuffer(1, samples.length, 24000);
    buffer.copyToChannel(samples, 0);

    const src = outCtx.createBufferSource();
    src.buffer = buffer;

    if (outputAnalyserRef.current) {
      src.connect(outputAnalyserRef.current);
    } else {
      src.connect(outCtx.destination);
    }

    const startAt = Math.max(outCtx.currentTime, nextStartTimeRef.current);
    src.start(startAt);
    nextStartTimeRef.current = startAt + buffer.duration;

    activeSourcesRef.current.add(src);
    setIsTutorSpeaking(true);

    src.onended = () => {
      activeSourcesRef.current.delete(src);
      if (activeSourcesRef.current.size === 0) {
        setIsTutorSpeaking(false);
      }
    };
  }, []);

  const connect = useCallback(async () => {
    disconnect();
    setError(null);
    setStatus("connecting");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
        },
      });
      streamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;

      const inputCtx = new AudioCtx({ sampleRate: 16000 });
      const outputCtx = new AudioCtx({ sampleRate: 24000 });
      const analyser = outputCtx.createAnalyser();
      analyser.fftSize = 512;
      analyser.connect(outputCtx.destination);

      inputCtxRef.current = inputCtx;
      outputCtxRef.current = outputCtx;
      outputAnalyserRef.current = analyser;
      nextStartTimeRef.current = outputCtx.currentTime;

      const protocol = window.location.protocol === "https:" ? "wss" : "ws";
      const params = new URLSearchParams({
        chapterId: String(chapter.id),
        module: currentPart,
      });
      if (focusedExcerpt) {
        params.set("excerpt", focusedExcerpt.slice(0, 260));
      }
      const wsUrl = `${protocol}://${window.location.host}/ws/live?${params.toString()}`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        const source = inputCtx.createMediaStreamSource(stream);
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        processorRef.current = processor;

        processor.onaudioprocess = (event) => {
          if (ws.readyState !== WebSocket.OPEN || isMutedRef.current) {
            setMicLevel(0);
            return;
          }
          const input = event.inputBuffer.getChannelData(0);
          let sum = 0;
          for (let i = 0; i < input.length; i++) {
            sum += input[i] * input[i];
          }
          const rms = Math.sqrt(sum / input.length);
          setMicLevel(Math.min(1, rms * 8));

          const b64 = pcmFloat32ToBase64(input);
          ws.send(JSON.stringify({ audio: b64 }));
        };

        source.connect(processor);
        processor.connect(inputCtx.destination);
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data) as {
            ready?: boolean;
            audio?: string;
            inputTranscript?: string;
            outputTranscript?: string;
            interrupted?: boolean;
            error?: string;
            navigate?: UstazahNavigationTarget;
          };

          if (msg.ready) {
            setStatus("connected");
            const partMeta = getTeacherPartMeta(currentPart);
            const focusLine =
              currentPart === "all"
                ? `Chapter ${chapter.id}: ${chapter.title}`
                : `Chapter ${chapter.id} (${chapter.title}), ${partMeta.labelEn}`;
            ws.send(
              JSON.stringify({
                text: `Hello Teacher Siti! I am now viewing ${focusLine}. Please give me a warm greeting and briefly tell me what we are focusing on!`,
              })
            );
          }
          if (msg.navigate && onNavigateRef.current) {
            const nextChapterId = msg.navigate.chapterId ?? msg.navigate.lessonId ?? chapter.id;
            const nextModule = msg.navigate.module ?? msg.navigate.part ?? currentPart;
            suppressResetKeyRef.current = `${nextChapterId}:${nextModule}`;
            onNavigateRef.current(msg.navigate);
          }
          if (msg.error) {
            setError(msg.error);
            setStatus("error");
          }
          if (msg.interrupted) {
            stopScheduledAudio();
          }
          if (msg.audio) {
            playPcm24kChunk(msg.audio);
          }
          if (msg.inputTranscript) {
            appendTranscript("student", msg.inputTranscript, true);
          }
          if (msg.outputTranscript) {
            appendTranscript("tutor", msg.outputTranscript, true);
          }
        } catch {
          // ignore
        }
      };

      ws.onerror = () => {
        setError("Live voice session requires an active server connection.");
        setStatus("error");
      };

      ws.onclose = () => {
        setStatus((prev) => (prev === "error" ? prev : "idle"));
      };
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to access microphone or start live voice session."
      );
      setStatus("error");
    }
  }, [
    disconnect,
    chapter.id,
    chapter.title,
    currentPart,
    focusedExcerpt,
    stopScheduledAudio,
    playPcm24kChunk,
    appendTranscript,
  ]);

  const speakTurnText = useCallback(
    async (turnId: string, text: string) => {
      if (speakingTurnId === turnId) {
        stopReplyAudio();
        return;
      }

      stopReplyAudio();
      const plainText = text.replace(/[*_`#]+/g, "").trim().slice(0, 480);
      if (!plainText) return;

      setSpeakingTurnId(turnId);
      setIsTutorSpeaking(true);

      try {
        const res = await fetch("./api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: plainText, voice: "Kore" }),
        });
        if (!res.ok) {
          throw new Error("Speech audio unavailable.");
        }
        const data = (await res.json()) as { url?: string };
        if (!data.url) {
          throw new Error("Audio URL not found.");
        }

        const audioUrl = data.url.startsWith("/") ? `.${data.url}` : data.url;
        const audio = new Audio(audioUrl);
        replyAudioRef.current = audio;

        audio.onended = () => {
          replyAudioRef.current = null;
          setSpeakingTurnId(null);
          if (activeSourcesRef.current.size === 0) {
            setIsTutorSpeaking(false);
          }
        };
        audio.onerror = () => {
          replyAudioRef.current = null;
          setSpeakingTurnId(null);
          if (activeSourcesRef.current.size === 0) {
            setIsTutorSpeaking(false);
          }
        };

        await audio.play();
      } catch {
        setSpeakingTurnId(null);
        if (activeSourcesRef.current.size === 0) {
          setIsTutorSpeaking(false);
        }
      }
    },
    [speakingTurnId, stopReplyAudio]
  );

  const submitQuestion = useCallback(
    async (rawText: string, viaVoice = false) => {
      const clean = rawText.trim();
      if (!clean) return;
      setError(null);

      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify({ text: clean }));
        setTurns((prev) => [
          ...prev,
          { id: `${Date.now()}-stu`, role: "student", text: clean, viaVoice },
        ]);
        return;
      }

      const studentTurn: TranscriptTurn = {
        id: `${Date.now()}-stu`,
        role: "student",
        text: clean,
        viaVoice,
      };
      const priorHistory = turnsRef.current
        .filter((t) => !t.id.startsWith("welcome-"))
        .slice(-8)
        .map((t) => ({ role: t.role, text: t.text }));

      setTurns((prev) => [...prev, studentTurn]);
      setIsAskingText(true);

      try {
        const res = await fetch("./api/teacher/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chapterId: chapter.id,
            module: currentPart,
            focusedExcerpt: focusedExcerpt || undefined,
            question: clean,
            history: priorHistory,
          }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          reply?: string;
          error?: string;
          navigate?: UstazahNavigationTarget;
        };

        if (!res.ok || !data.reply) {
          throw new Error(data.error || "Teacher Siti is momentarily unavailable.");
        }

        if (data.navigate && onNavigateRef.current) {
          const nextChapterId = data.navigate.chapterId ?? data.navigate.lessonId ?? chapter.id;
          const nextModule = data.navigate.module ?? data.navigate.part ?? currentPart;
          suppressResetKeyRef.current = `${nextChapterId}:${nextModule}`;
          onNavigateRef.current(data.navigate);
        }

        const tutorTurnId = `${Date.now()}-tut`;
        setTurns((prev) => [
          ...prev,
          { id: tutorTurnId, role: "tutor", text: data.reply! },
        ]);

        if (autoSpeakReplies) {
          void speakTurnText(tutorTurnId, data.reply);
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to contact Teacher Siti."
        );
      } finally {
        setIsAskingText(false);
      }
    },
    [chapter.id, currentPart, focusedExcerpt, autoSpeakReplies, speakTurnText]
  );

  const sendTextPrompt = useCallback(
    async (text: string) => {
      if (!text.trim()) return;
      setTextDraft("");
      await submitQuestion(text, false);
    },
    [submitQuestion]
  );

  const startVoiceQuestionRecording = useCallback(async () => {
    setError(null);
    stopReplyAudio();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      questionStreamRef.current = stream;

      const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : MediaRecorder.isTypeSupported("audio/webm")
          ? "audio/webm"
          : "";

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      questionRecorderRef.current = recorder;
      questionChunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) {
          questionChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        questionStreamRef.current = null;
        setIsRecordingQuestion(false);

        const blob = new Blob(questionChunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        if (blob.size < 400) {
          setError("Voice recording too brief. Please try again.");
          return;
        }

        setIsTranscribingQuestion(true);
        try {
          const audioBase64 = await blobToBase64(blob);
          const res = await fetch("./api/transcribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              audioBase64,
              mimeType: blob.type || "audio/webm",
              mode: "question",
            }),
          });

          const data = (await res.json().catch(() => ({}))) as {
            transcript?: string;
            error?: string;
          };

          if (!res.ok) {
            throw new Error(data.error || "Failed to transcribe voice question.");
          }

          const spokenText = (data.transcript ?? "").trim();
          if (!spokenText) {
            setError("Could not transcribe clearly. Please speak closer to the microphone.");
            return;
          }

          await submitQuestion(spokenText, true);
        } catch (err) {
          setError(
            err instanceof Error ? err.message : "Voice question transcription failed."
          );
        } finally {
          setIsTranscribingQuestion(false);
        }
      };

      recorder.start();
      setIsRecordingQuestion(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Microphone permission required."
      );
    }
  }, [stopReplyAudio, submitQuestion]);

  const stopVoiceQuestionRecording = useCallback(() => {
    if (
      questionRecorderRef.current &&
      questionRecorderRef.current.state !== "inactive"
    ) {
      questionRecorderRef.current.stop();
    }
  }, []);

  const partMeta = getTeacherPartMeta(currentPart);

  const avatarStateLabel = isTutorSpeaking
    ? "Teacher Siti is speaking..."
    : isRecordingQuestion
      ? "Recording your spoken question..."
      : isTranscribingQuestion
        ? "Transcribing your question..."
        : isAskingText
          ? "Teacher Siti is typing a response..."
          : status === "connecting"
            ? "Connecting live voice..."
            : status === "connected"
              ? "Listening live (Mic Active)"
              : currentPart === "all"
                ? `Guiding Chapter ${chapter.id}`
                : `Focusing on Chapter ${chapter.id} · ${partMeta.shortLabel}`;

  return {
    status,
    isMuted,
    setIsMuted,
    isTutorSpeaking,
    tutorLevel,
    micLevel,
    error,
    setError,
    turns,
    textDraft,
    setTextDraft,
    isAskingText,
    isRecordingQuestion,
    isTranscribingQuestion,
    speakingTurnId,
    autoSpeakReplies,
    setAutoSpeakReplies,
    avatarStateLabel,
    connect,
    disconnect,
    sendTextPrompt,
    submitQuestion,
    speakTurnText,
    stopReplyAudio,
    startVoiceQuestionRecording,
    stopVoiceQuestionRecording,
  };
}
