import { useState, useRef, useEffect, useMemo } from "react";
import {
  Mic,
  Square,
  Volume2,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Sparkles,
  Headphones,
  Info,
  X,
  ChevronLeft,
  ChevronRight,
  Home,
  MessageSquare,
} from "lucide-react";
import { ALL_CHAPTERS } from "../data/lessons";
import type { Chapter } from "../types/lesson";
import type { AppView } from "./TopBar";
import { COMIC_TEEN_DIALOGUE } from "../data/comicAssets";
import { useBoxAudio } from "../utils/audioPlayer";
import { BoxAudioButton } from "./BoxAudioButton";

interface PronunciationStudioProps {
  chapter?: Chapter;
  onSelectChapter: (chapterId: number) => void;
  onNavigate: (view: AppView) => void;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const commaIdx = result.indexOf(",");
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error("Failed to read audio blob."));
    reader.readAsDataURL(blob);
  });
}

export function RecitationStudio({
  chapter,
  onSelectChapter,
  onNavigate,
}: PronunciationStudioProps) {
  const currentChapter = chapter || ALL_CHAPTERS[0];
  const targets = currentChapter.listenSpeak.pronunciation;

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [showInfoModal, setShowInfoModal] = useState(false);

  const { isPlaying, playAudio } = useBoxAudio();

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);

  const activeTarget = targets[selectedIdx] ?? targets[0];
  const activePronKey = activeTarget
    ? `ch${currentChapter.id}_pron_${activeTarget.id}`
    : "";
  const isPlayingModel = activePronKey ? isPlaying(activePronKey) : false;

  useEffect(() => {
    setSelectedIdx(0);
    setTranscript("");
    setError(null);
  }, [currentChapter.id]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const playModelAudio = () => {
    if (!activePronKey) return;
    setError(null);
    playAudio(activePronKey);
  };

  const startRecording = async () => {
    setError(null);
    setTranscript("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : MediaRecorder.isTypeSupported("audio/webm")
          ? "audio/webm"
          : "";

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setIsRecording(false);

        const audioBlob = new Blob(chunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });

        if (audioBlob.size < 200) {
          setError("Recording was too short. Please try again.");
          return;
        }

        setIsTranscribing(true);
        try {
          const audioBase64 = await blobToBase64(audioBlob);
          const res = await fetch("./api/transcribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              audioBase64,
              mimeType: recorder.mimeType || "audio/webm",
              targetWord: activeTarget?.word,
              mode: "pronunciation",
            }),
          });

          if (!res.ok) {
            const errData = (await res.json()) as { error?: string };
            throw new Error(errData.error || `HTTP ${res.status}`);
          }

          const data = (await res.json()) as { transcript: string };
          setTranscript(data.transcript || "");
        } catch (err) {
          setError(
            err instanceof Error
              ? `Transcription failed: ${err.message}`
              : "Transcription error."
          );
        } finally {
          setIsTranscribing(false);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start(250);
      setIsRecording(true);
      setRecordingSeconds(0);

      timerRef.current = window.setInterval(() => {
        setRecordingSeconds((prev) => {
          if (prev >= 8) {
            stopRecording();
            return 8;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (err) {
      setError(
        "Microphone access denied or unavailable. Please enable microphone permissions in your browser."
      );
    }
  };

  const stopRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === "recording"
    ) {
      mediaRecorderRef.current.stop();
    }
  };

  const comparison = useMemo(() => {
    if (!transcript || !activeTarget) return null;
    const cleanSpoken = transcript.trim().toLowerCase().replace(/[^a-z0-9 ]/g, "");
    const cleanTarget = activeTarget.word.trim().toLowerCase().replace(/[^a-z0-9 ]/g, "");
    const isExact = cleanSpoken.includes(cleanTarget) || cleanTarget.includes(cleanSpoken);
    return {
      target: activeTarget.word,
      spoken: transcript,
      isMatch: isExact,
    };
  }, [transcript, activeTarget]);

  return (
    <div className="min-h-screen bg-transparent text-slate-900 py-8 px-4 sm:px-6 lg:px-8 comic-halftone-light">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header Breadcrumb & Visual Comic Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-slate-900 pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="p-2 rounded-xl bg-amber-300 hover:bg-amber-400 border-2 border-slate-900 shadow-comic-sm text-slate-950 transition-transform cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
              title="Return to Main Page"
            >
              <Home className="w-5 h-5" />
            </button>
            <div>
              <span className="px-2.5 py-0.5 bg-yellow-400 text-slate-950 text-[10px] font-black uppercase rounded border border-slate-900 shadow-comic-sm">
                AUDIO & SPEECH LAB
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase">
                Pronunciation Studio
              </h1>
            </div>
          </div>

          {/* Chapter Selector Dropdown */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="studio-chap-sel"
              className="text-xs font-black text-slate-800 uppercase"
            >
              Chapter:
            </label>
            <select
              id="studio-chap-sel"
              value={currentChapter.id}
              onChange={(e) => onSelectChapter(Number(e.target.value))}
              className="h-10 px-3 rounded-xl border-2 border-slate-900 bg-white text-xs font-black text-slate-900 shadow-comic-sm focus:outline-none cursor-pointer"
            >
              {ALL_CHAPTERS.map((c) => (
                <option key={c.id} value={c.id}>
                  Ch {c.id}: {c.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Visual Graphic Banner */}
        <div
          data-lesson-box="true"
          className="rounded-3xl border-[3px] border-slate-900 bg-white p-5 sm:p-6 shadow-comic flex flex-col sm:flex-row items-center gap-6"
        >
          <div className="w-32 h-28 rounded-2xl overflow-hidden border-2 border-slate-900 shadow-comic-sm shrink-0 bg-slate-900">
            <img
              src={COMIC_TEEN_DIALOGUE}
              alt="Malaysian teens speaking comic scene"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-between gap-2">
              <span className="px-2 py-0.5 bg-rose-500 text-white font-black text-[10px] uppercase rounded border border-slate-900">
                VOICE RECOGNITION
              </span>
              <BoxAudioButton audioKey={`ch${currentChapter.id}_m1_intro`} label="Explain" />
            </div>
            <h2 className="text-lg font-black text-slate-900">
              Target Sounds for Chapter {currentChapter.id}: {currentChapter.title}
            </h2>
            <p className="text-xs text-slate-600 font-medium">
              Listen to the model pronunciation, tap record, and read aloud. Our AI listens and verifies your phonemic accuracy!
            </p>
          </div>
        </div>

        {/* Target Words Pill Strip */}
        <div
          data-lesson-box="true"
          className="bg-white rounded-3xl border-[3px] border-slate-900 shadow-comic p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-blue-600 uppercase tracking-wide">
              Phonemic Targets ({targets.length} Words):
            </span>
            <span className="text-xs text-slate-500 font-bold">
              Tap word to practice
            </span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {targets.map((tgt, i) => (
              <button
                key={tgt.id}
                type="button"
                onClick={() => {
                  setSelectedIdx(i);
                  setTranscript("");
                  setError(null);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-black border-2 border-slate-900 transition-all cursor-pointer ${
                  selectedIdx === i
                    ? "bg-amber-400 text-slate-950 shadow-comic-sm -translate-y-0.5"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <span>{tgt.word}</span>{" "}
                <span className="opacity-80 font-mono text-[11px] ml-1">
                  {tgt.ipa}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Target Practice Stage */}
        {activeTarget && (
          <div
            data-lesson-box="true"
            className="bg-white rounded-3xl border-[3px] border-slate-900 shadow-comic p-6 sm:p-8 space-y-6"
          >
            {/* Word Display & Model Audio */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-amber-50 border-2 border-slate-900 shadow-comic-sm">
              <div className="space-y-1">
                <span className="text-xs font-black text-purple-700 uppercase">
                  Sound Focus: {activeTarget.phonemicFocus} ({activeTarget.soundPair})
                </span>
                <h2 className="text-3xl font-black text-slate-950 tracking-wide">
                  {activeTarget.word}
                </h2>
                <p className="text-sm font-mono text-blue-800 font-black">
                  {activeTarget.ipa}
                </p>
                <p className="text-xs text-slate-700 font-semibold italic mt-1">
                  💡 Tip: {activeTarget.audioHint}
                </p>
              </div>

              <button
                type="button"
                onClick={playModelAudio}
                className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase border-2 border-slate-900 shadow-comic-sm inline-flex items-center gap-2 transition-transform shrink-0 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
              >
                <Volume2 className="w-4 h-4" />
                <span>{isPlayingModel ? "Stop Audio" : "Hear Model Audio"}</span>
              </button>
            </div>

            {/* Microphone Recording Console */}
            <div className="p-6 rounded-2xl bg-slate-50 border-2 border-slate-900 shadow-comic-sm text-center space-y-4">
              <div className="space-y-1">
                <h3 className="text-base font-black text-slate-900">
                  {isRecording
                    ? "Recording your speech..."
                    : isTranscribing
                      ? "Transcribing with AI..."
                      : "Ready to Speak?"}
                </h3>
                <p className="text-xs text-slate-600 font-semibold">
                  {isRecording
                    ? `Recording: 0:${String(recordingSeconds).padStart(2, "0")}`
                    : "Tap the record button and say the target word clearly into your microphone."}
                </p>
              </div>

              <div className="flex items-center justify-center gap-3">
                {!isRecording ? (
                  <button
                    type="button"
                    disabled={isTranscribing}
                    onClick={startRecording}
                    className="px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs uppercase border-2 border-slate-900 shadow-comic inline-flex items-center gap-2 transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                  >
                    <Mic className="w-4 h-4" />
                    <span>{isTranscribing ? "Processing..." : "Start Recording"}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopRecording}
                    className="px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs uppercase border-2 border-slate-900 shadow-comic inline-flex items-center gap-2 transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                  >
                    <Square className="w-4 h-4 fill-current" />
                    <span>Stop Recording (0:{String(recordingSeconds).padStart(2, "0")})</span>
                  </button>
                )}

                {transcript && !isRecording && (
                  <button
                    type="button"
                    onClick={() => setTranscript("")}
                    className="p-3 rounded-2xl bg-white border-2 border-slate-900 text-slate-700 hover:bg-slate-100 shadow-comic-sm transition-colors cursor-pointer"
                    title="Clear Result"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-50 border-2 border-rose-500 text-xs font-bold text-rose-800 flex items-center gap-2 text-left">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            {/* Speech Result in Comic Speech Bubble */}
            {transcript && comparison && (
              <div
                className={`p-5 rounded-2xl border-[3px] border-slate-900 shadow-comic space-y-2 ${
                  comparison.isMatch ? "bg-emerald-50" : "bg-amber-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-slate-700">
                    AI Transcription Feedback:
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase border border-slate-900 ${
                      comparison.isMatch
                        ? "bg-emerald-400 text-slate-950"
                        : "bg-amber-400 text-slate-950"
                    }`}
                  >
                    {comparison.isMatch ? "EXCELLENT PRONUNCIATION!" : "TRY AGAIN"}
                  </span>
                </div>

                <p className="text-base font-black text-slate-900">
                  You said: <span className="underline font-mono">"{transcript}"</span>
                </p>

                <p className="text-xs text-slate-600 font-semibold">
                  {comparison.isMatch
                    ? "Great job! Your pronunciation matched the target phoneme accurately."
                    : `Listen to the model audio again and focus on the "${activeTarget.phonemicFocus}" contrast.`}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
