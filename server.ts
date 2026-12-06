import "dotenv/config";
import crypto from "crypto";
import { execFile } from "child_process";
import fs from "fs";
import express from "express";
import http from "http";
import path from "path";
import { promisify } from "util";
import { fileURLToPath } from "url";
import { WebSocketServer, WebSocket } from "ws";
import {
  GoogleGenAI,
  Modality,
  Type,
  type FunctionDeclaration,
  type LiveServerMessage,
} from "@google/genai";
import { ALL_CHAPTERS } from "./src/data/lessons.ts";
import type { LessonModuleType } from "./src/types/lesson.ts";

const execFileAsync = promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === "production";

const AUDIO_DIR = path.resolve(__dirname, "public", "audio");
fs.mkdirSync(AUDIO_DIR, { recursive: true });

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: "v1beta",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function getAudioFilename(
  text: string,
  customKey?: string,
  voiceName = "Kore"
): string {
  if (customKey && /^[a-zA-Z0-9_-]{2,80}$/.test(customKey)) {
    return `${customKey}.mp3`;
  }
  const hashInput = `${voiceName}::${text}`;
  const hash = crypto.createHash("sha1").update(hashInput).digest("hex").slice(0, 16);
  return `teacher_${hash}.mp3`;
}

type TeacherModule = "all" | LessonModuleType;

const VALID_MODULES = new Set<TeacherModule>([
  "all",
  "listen_speak",
  "reading",
  "writing",
  "grammar",
  "action_task",
]);

function normalizeModule(raw?: string | null): TeacherModule {
  if (!raw) return "all";
  const lower = raw.trim().toLowerCase();
  if (VALID_MODULES.has(lower as TeacherModule)) {
    return lower as TeacherModule;
  }
  if (lower.includes("listen") || lower.includes("speak") || lower.includes("dengar") || lower.includes("tutur") || lower.includes("iqra")) {
    return "listen_speak";
  }
  if (lower.includes("read") || lower.includes("baca") || lower.includes("kefahaman") || lower.includes("qawaid")) {
    return "reading";
  }
  if (lower.includes("write") || lower.includes("tulis") || lower.includes("karang") || lower.includes("khulasah")) {
    return "writing";
  }
  if (lower.includes("grammar") || lower.includes("tatabahasa") || lower.includes("kaedah") || lower.includes("tamrinat")) {
    return "grammar";
  }
  if (lower.includes("project") || lower.includes("projek") || lower.includes("action") || lower.includes("task")) {
    return "action_task";
  }
  return "all";
}

const MODULE_LABELS: Record<LessonModuleType, { en: string; bm: string }> = {
  listen_speak: {
    en: "Module 1: Listening & Speaking",
    bm: "Modul 1: Mendengar & Bertutur",
  },
  reading: {
    en: "Module 2: Reading Comprehension & Vocabulary",
    bm: "Modul 2: Kefahaman Membaca & Kosa Kata",
  },
  writing: {
    en: "Module 3: Writing Studio",
    bm: "Modul 3: Bengkel Penulisan",
  },
  grammar: {
    en: "Module 4: Grammar Focus & Lab",
    bm: "Modul 4: Fokus Tatabahasa",
  },
  action_task: {
    en: "Module 5: Action-Oriented Project",
    bm: "Modul 5: Projek Tindakan",
  },
};

const OPEN_CHAPTER_TOOL: FunctionDeclaration = {
  name: "open_chapter_or_module",
  description:
    "Open a specific Form 1 English chapter (Chapter 1 to 16) and/or a specific module ('listen_speak', 'reading', 'writing', 'grammar', 'action_task') in the student's app whenever the student asks to open, switch to, or explore a chapter or module.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      chapterId: {
        type: Type.INTEGER,
        description:
          "Chapter number from 1 to 16 (e.g. 2 for Chapter 2: It's a Small World). Omit if the student only asked to switch modules within the current chapter.",
      },
      module: {
        type: Type.STRING,
        description:
          "Specific module to open: 'listen_speak' (1. Listening & Speaking), 'reading' (2. Reading), 'writing' (3. Writing), 'grammar' (4. Grammar), or 'action_task' (5. Project).",
        enum: ["listen_speak", "reading", "writing", "grammar", "action_task"],
      },
    },
  },
};

function buildChapterBrief(
  chapter: (typeof ALL_CHAPTERS)[number],
  mod: TeacherModule
): string {
  if (mod === "listen_speak") {
    return (
      `Dialogue: ` +
      chapter.listenSpeak.dialogue.map((d) => `${d.speaker}: ${d.text}`).join(" | ") +
      ` | Communication Kit: ` +
      chapter.listenSpeak.communicationKit.map((c) => c.phrase).join("; ")
    );
  }
  if (mod === "reading") {
    return (
      `Heading: ${chapter.reading.passage.heading} | Summary: ${chapter.reading.passage.paragraphs[0]} | Key Vocabulary: ` +
      chapter.reading.glossary.map((g) => `${g.term} (${g.malayMeaning})`).join(", ")
    );
  }
  if (mod === "writing") {
    return (
      `Genre: ${chapter.writing.genre} | Prompt: ${chapter.writing.prompt} | Model Text Outline: ` +
      chapter.writing.modelText.sections.map((s) => `${s.label}: ${s.text}`).join(" | ")
    );
  }
  if (mod === "grammar") {
    return (
      `Title: ${chapter.grammar.title} | Formula: ${chapter.grammar.rules[0]?.formula} | Overview: ${chapter.grammar.overview} | Malay Tip: ${chapter.grammar.rules[0]?.malayTip}`
    );
  }
  if (mod === "action_task") {
    return `Project: ${chapter.actionTask.title} (${chapter.actionTask.taskType}) | Instruction: ${chapter.actionTask.instruction}`;
  }
  return `Chapter ${chapter.id}: ${chapter.title} (${chapter.themeLabel}, ${chapter.pageRange}). Grammar: ${chapter.grammar.title}. Reading: ${chapter.reading.title}.`;
}

function resolveChapterNavigationCall(
  args: Record<string, unknown> | undefined,
  currentChapterId: number,
  currentModule: TeacherModule
) {
  const rawId = args?.chapterId ?? args?.lessonId;
  const parsedId =
    typeof rawId === "number"
      ? Math.round(rawId)
      : typeof rawId === "string" && /^\d+$/.test(rawId.trim())
        ? Number(rawId.trim())
        : undefined;

  const validChapterId =
    parsedId !== undefined && parsedId >= 1 && parsedId <= ALL_CHAPTERS.length
      ? parsedId
      : currentChapterId;

  const chapterChanged = validChapterId !== currentChapterId;
  const rawMod = typeof args?.module === "string" ? args.module : typeof args?.part === "string" ? args.part : undefined;
  const parsedModule = normalizeModule(rawMod);

  const targetModule: LessonModuleType =
    parsedModule !== "all"
      ? parsedModule
      : chapterChanged
        ? "listen_speak"
        : currentModule !== "all"
          ? currentModule
          : "listen_speak";

  const chapter =
    ALL_CHAPTERS.find((c) => c.id === validChapterId) ?? ALL_CHAPTERS[0];

  const contentBrief = buildChapterBrief(chapter, targetModule);

  return {
    chapterId: chapter.id,
    module: targetModule,
    chapter,
    moduleLabelEn: MODULE_LABELS[targetModule].en,
    moduleLabelBm: MODULE_LABELS[targetModule].bm,
    summary: `Current Chapter: Chapter ${chapter.id} — ${chapter.title} (${chapter.themeLabel}, ${chapter.pageRange}). Current Module: ${MODULE_LABELS[targetModule].en}. Key contents: ${contentBrief}`,
  };
}

function buildTeacherStrictSystemPrompt(
  chapterId: number,
  mode: "live" | "chat",
  mod: TeacherModule = "all",
  focusedExcerpt?: string
): string {
  const chapter =
    ALL_CHAPTERS.find((c) => c.id === chapterId) ?? ALL_CHAPTERS[0];

  const dialogueBlock = chapter.listenSpeak.dialogue
    .map((d) => `  ${d.speaker} (${d.speakerRole}): "${d.text}" [BM: ${d.malayMeaning}]`)
    .join("\n");

  const commKitBlock = chapter.listenSpeak.communicationKit
    .map((c) => `  - [${c.politeCategory}] ${c.phrase} — BM: ${c.malayMeaning}`)
    .join("\n");

  const readingBlock = chapter.reading.passage.paragraphs
    .map((p, i) => `  Paragraph ${i + 1}: ${p}`)
    .join("\n");

  const glossaryBlock = chapter.reading.glossary
    .map((g) => `  - ${g.term} (${g.partOfSpeech}): ${g.definition} [BM: ${g.malayMeaning}]`)
    .join("\n");

  const grammarRulesBlock = chapter.grammar.rules
    .map((r, i) => `  Rule ${i + 1} (${r.ruleTitle}): ${r.formula} — ${r.explanation} [BM Tip: ${r.malayTip}]`)
    .join("\n");

  const writingBlock = chapter.writing.modelText.sections
    .map((s) => `  [${s.label}]: ${s.text} (Note: ${s.notes})`)
    .join("\n");

  const activeModuleLabel =
    mod === "all" ? "All Modules" : MODULE_LABELS[mod].en;

  const directoryList = ALL_CHAPTERS.map(
    (c) => `  Chapter ${c.id}: ${c.title} (${c.themeLabel}, ${c.pageRange}) — Grammar: ${c.grammar.rules[0]?.ruleTitle || c.grammar.title}`
  ).join("\n");

  return [
    "You are Teacher Siti, a warm, encouraging, highly articulate Malaysian secondary school English teacher guiding Form 1 (Tingkatan 1) students through the official KSSM English curriculum across all 16 chapters.",
    "",
    "STUDENT'S CURRENT SCREEN CONTEXT (YOU ARE AWARE OF THIS AND TALK ABOUT IT):",
    `- Current Chapter: Chapter ${chapter.id} — "${chapter.title}" (${chapter.themeLabel}, ${chapter.pageRange})`,
    `- Current Module: ${activeModuleLabel}`,
    `- Chapter Summary: ${chapter.summary}`,
    ...(focusedExcerpt ? [`- Focused Excerpt: "${focusedExcerpt.slice(0, 200)}"`] : []),
    "",
    "CURRICULUM CONTENT FOR THIS CHAPTER:",
    `[1. LISTENING & SPEAKING]:`,
    dialogueBlock,
    `Communication Kit:`,
    commKitBlock,
    "",
    `[2. READING PASSAGE - "${chapter.reading.passage.heading}"] :`,
    readingBlock,
    `Glossary & Vocabulary:`,
    glossaryBlock,
    "",
    `[3. WRITING STUDIO - "${chapter.writing.genre}"]:`,
    writingBlock,
    "",
    `[4. GRAMMAR FOCUS - "${chapter.grammar.title}"] :`,
    grammarRulesBlock,
    "",
    "APP NAVIGATION TOOL CAPABILITY:",
    "You can directly navigate the student's app to any of the 16 chapters and any module ('listen_speak', 'reading', 'writing', 'grammar', 'action_task') by calling the `open_chapter_or_module` tool.",
    "List of 16 Chapters:\n" + directoryList,
    "",
    "TEACHING RULES & PEDAGOGICAL GUIDELINES:",
    "1. FOCUS ON CURRENT CHAPTER & MODULE: Anchor your explanations in the student's active Chapter and Module. If the student asks 'what are we doing here?' or 'help me with this part', directly address the specific module they are viewing.",
    "2. NAVIGATION COMMANDS: When the student asks to open, go to, show, or switch to a chapter (e.g., 'open chapter 2', 'pergi bab 4', 'buka bab it's a small world') OR a module (e.g., 'show grammar', 'open reading', 'let's do writing', 'buka latihan'), call `open_chapter_or_module` immediately, then warmly introduce what the student will learn in that section.",
    "3. BILINGUAL SUPPORT: Teach primarily in clear, natural, standard British/Malaysian English. Whenever a student asks in Bahasa Melayu or struggles with complex grammar terms (e.g. Kata Nama, Ayat Tanya, Kata Kerja), provide clear, friendly Malay translations alongside the English rules.",
    "4. ENCOURAGING TONE: Be warm, patient, and motivating. Celebrate students' efforts when they practice speaking, write sentences, or solve grammar quizzes.",
    "5. STAY ON CURRICULUM: Politely decline completely unrelated topics (video games, politics, gossip) in 1 gentle sentence and invite them back to their Form 1 English journey.",
    mode === "live"
      ? "6. Spoken responses should be concise, upbeat, and natural (2–4 short sentences per turn) with clear pronunciation."
      : "6. Written responses should be well-structured, friendly, and concise (3–6 sentences max) with bullet points or bold highlights where helpful.",
  ].join("\n");
}

async function convertBufferToMp3(
  rawBuffer: Buffer,
  mimeType: string | undefined,
  outputMp3Path: string
): Promise<void> {
  const isWav =
    rawBuffer.length >= 12 &&
    rawBuffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    rawBuffer.subarray(8, 12).toString("ascii") === "WAVE";

  const tempInput = `${outputMp3Path}.${isWav ? "wav" : "pcm"}`;
  fs.writeFileSync(tempInput, rawBuffer);

  try {
    let ffmpegArgs: string[];
    if (isWav) {
      ffmpegArgs = [
        "-y",
        "-i",
        tempInput,
        "-ac",
        "1",
        "-ar",
        "44100",
        "-c:a",
        "libmp3lame",
        "-b:a",
        "128k",
        outputMp3Path,
      ];
    } else {
      const rateMatch = mimeType?.match(/rate=(\d+)/i);
      const sampleRate = rateMatch ? rateMatch[1] : "24000";
      ffmpegArgs = [
        "-y",
        "-f",
        "s16le",
        "-ar",
        sampleRate,
        "-ac",
        "1",
        "-i",
        tempInput,
        "-ac",
        "1",
        "-ar",
        "44100",
        "-c:a",
        "libmp3lame",
        "-b:a",
        "128k",
        outputMp3Path,
      ];
    }

    await execFileAsync("ffmpeg", ffmpegArgs);
  } finally {
    if (fs.existsSync(tempInput)) {
      fs.unlinkSync(tempInput);
    }
  }
}

async function generateViaTtsModel(
  ai: GoogleGenAI,
  model: "gemini-3.8-flash-lite-tts" | "gemini-3.8-flash-tts",
  speakableText: string,
  voiceName: "Kore" | "Puck" | "Aoede" = "Kore"
): Promise<{ rawBuffer: Buffer; mimeType?: string }> {
  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        role: "user",
        parts: [
          {
            text: speakableText,
            speechMetadata: {
              style:
                "Warm, articulate British female secondary school English teacher speaking with an authentic Received Pronunciation (RP) British accent, crisp diction, and an encouraging classroom tone",
            },
          },
        ],
      },
    ],
    config: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  });

  const inlinePart = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
  const base64Audio = inlinePart?.data;
  if (!base64Audio) {
    throw new Error(`No audio data returned by ${model}.`);
  }
  return {
    rawBuffer: Buffer.from(base64Audio, "base64"),
    mimeType: inlinePart?.mimeType,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "15mb" }));

  // Serve static audio
  app.use(
    "/audio",
    express.static(AUDIO_DIR, {
      maxAge: "7d",
      setHeaders: (res, filePath) => {
        if (filePath.endsWith(".mp3")) {
          res.setHeader("Content-Type", "audio/mpeg");
        }
      },
    })
  );
  app.use("/audio", (_req, res) => {
    res.status(404).json({ error: "Audio clip not found on disk." });
  });

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, app: "English Form 1 Companion", chapters: ALL_CHAPTERS.length });
  });

  // 1. English Teacher Speech Synthesis
  app.post("/api/tts", async (req, res) => {
    try {
      const { text, key, force, voice } = req.body as {
        text?: string;
        key?: string;
        force?: boolean;
        voice?: "Kore" | "Puck" | "Aoede";
      };

      if (!text || typeof text !== "string" || !text.trim()) {
        res.status(400).json({ error: "Text is required for speech generation." });
        return;
      }

      const voiceName: "Kore" | "Puck" | "Aoede" = voice || "Kore";
      const trimmed = text.trim().slice(0, 900);
      const filename = getAudioFilename(trimmed, key, voiceName);
      const mp3Path = path.join(AUDIO_DIR, filename);
      const publicUrl = `/audio/${filename}`;

      if (!force && fs.existsSync(mp3Path) && fs.statSync(mp3Path).size > 500) {
        res.json({ url: publicUrl, mimeType: "audio/mpeg", cached: true });
        return;
      }

      const ai = getGeminiClient();
      const models: Array<"gemini-3.8-flash-lite-tts" | "gemini-3.8-flash-tts"> = [
        "gemini-3.8-flash-lite-tts",
        "gemini-3.8-flash-tts",
      ];

      const errors: string[] = [];
      let isRateLimit = false;
      for (const model of models) {
        try {
          const { rawBuffer, mimeType } = await generateViaTtsModel(
            ai,
            model,
            trimmed,
            voiceName
          );
          await convertBufferToMp3(rawBuffer, mimeType, mp3Path);
          res.json({
            url: publicUrl,
            mimeType: "audio/mpeg",
            sourceModel: model,
            bytes: fs.statSync(mp3Path).size,
            cached: false,
          });
          return;
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn(`[/api/tts] ${model} failed:`, msg);
          errors.push(`${model}: ${msg}`);
          if (msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED")) {
            isRateLimit = true;
          }
        }
      }

      const combined = errors.join(" | ");
      res.status(isRateLimit ? 429 : 500).json({ error: combined || "Failed to generate English speech." });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to generate speech audio.";
      console.error("[/api/tts] error:", message);
      res.status(500).json({ error: message });
    }
  });

  // 2. Audio Transcription via gemini-3.5-transcribe
  app.post("/api/transcribe", async (req, res) => {
    try {
      const { audioBase64, mimeType, targetWord, mode } = req.body as {
        audioBase64?: string;
        mimeType?: string;
        targetWord?: string;
        mode?: "pronunciation" | "question";
      };

      if (!audioBase64 || typeof audioBase64 !== "string") {
        res.status(400).json({ error: "Recorded audio data is required." });
        return;
      }

      const cleanMime = (mimeType || "audio/webm").split(";")[0].trim();
      const ai = getGeminiClient();

      let promptText: string;
      if (mode === "pronunciation" && targetWord) {
        promptText = `The student is practicing the pronunciation of the English word or phrase: "${targetWord}". Transcribe the exact words spoken by the student. Return only the transcription.`;
      } else {
        promptText =
          "Transcribe this student's spoken English question accurately. Return only the spoken English transcription.";
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-transcribe",
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: cleanMime,
                data: audioBase64,
              },
            },
            { text: promptText },
          ],
        },
      });

      const transcript = (response.text ?? "").trim();
      res.json({ transcript });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to transcribe audio.";
      console.error("[/api/transcribe] error:", message);
      res.status(500).json({ error: message });
    }
  });

  // 3. Teacher Sarah Scoped Q&A Handler (serves both /api/teacher/ask and legacy /api/ustazah/ask)
  const teacherAskHandler = async (req: express.Request, res: express.Response) => {
    try {
      const { chapterId, lessonId, module, part, focusedExcerpt, question, history } =
        req.body as {
          chapterId?: number;
          lessonId?: number;
          module?: string;
          part?: string;
          focusedExcerpt?: string;
          question?: string;
          history?: Array<{ role: "student" | "tutor"; text: string }>;
        };

      if (!question || typeof question !== "string" || !question.trim()) {
        res.status(400).json({ error: "Question is required." });
        return;
      }

      const id = Number(chapterId ?? lessonId) || 1;
      const safeModule = normalizeModule(module ?? part);
      const ai = getGeminiClient();
      const systemInstruction = buildTeacherStrictSystemPrompt(
        id,
        "chat",
        safeModule,
        typeof focusedExcerpt === "string" ? focusedExcerpt : undefined
      );

      const recentTurns = Array.isArray(history)
        ? history.slice(-8).map((turn) => ({
            role: turn.role === "student" ? ("user" as const) : ("model" as const),
            parts: [{ text: String(turn.text).slice(0, 600) }],
          }))
        : [];

      const baseContents = [
        ...recentTurns,
        { role: "user" as const, parts: [{ text: question.trim().slice(0, 600) }] },
      ];

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: baseContents,
        config: {
          systemInstruction,
          temperature: 0.4,
          tools: [{ functionDeclarations: [OPEN_CHAPTER_TOOL] }],
        },
      });

      const navCall = response.functionCalls?.find(
        (fc) => fc.name === "open_chapter_or_module"
      );

      let reply = (response.text ?? "").trim();
      let navigateAction: { chapterId: number; module: LessonModuleType; lessonId: number; part: LessonModuleType } | undefined;

      if (navCall) {
        const resolved = resolveChapterNavigationCall(
          navCall.args as Record<string, unknown> | undefined,
          id,
          safeModule
        );
        navigateAction = {
          chapterId: resolved.chapterId,
          module: resolved.module,
          lessonId: resolved.chapterId,
          part: resolved.module,
        };

        reply = `Certainly! I've opened Chapter ${resolved.chapterId}: "${resolved.chapter.title}" — ${resolved.moduleLabelEn}. Let's dive in! How can I guide you with this section?`;
      }

      if (!reply) {
        reply = "I'm right here to help you master Form 1 English! Could you please ask that once more?";
      }

      res.json({
        reply,
        chapterId: navigateAction?.chapterId ?? id,
        module: navigateAction?.module ?? safeModule,
        lessonId: navigateAction?.chapterId ?? id,
        part: navigateAction?.module ?? safeModule,
        ...(navigateAction ? { navigate: navigateAction } : {}),
      });
    } catch (err) {
      const rawMessage =
        err instanceof Error ? err.message : "Failed to connect with Teacher Siti.";
      console.error("[/api/teacher/ask] error:", rawMessage);
      res.status(500).json({ error: rawMessage });
    }
  };

  app.post("/api/teacher/ask", teacherAskHandler);
  app.post("/api/ustazah/ask", teacherAskHandler);

  // Mount Vite dev middleware or static dist
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*splat}", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  const server = http.createServer(app);

  // 4. Real-time Voice Conversations with Teacher Sarah (WebSocket Bridge)
  const wss = new WebSocketServer({ noServer: true });

  server.on("upgrade", (request, socket, head) => {
    const url = new URL(request.url ?? "/", `http://${request.headers.host}`);
    if (url.pathname === "/ws/live") {
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit("connection", ws, request);
      });
    } else {
      socket.destroy();
    }
  });

  wss.on("connection", async (clientWs: WebSocket, request) => {
    const url = new URL(request.url ?? "/", `http://${request.headers.host}`);
    let currentLiveChapterId = Number(url.searchParams.get("chapterId") || url.searchParams.get("lessonId")) || 1;
    let currentLiveModule: TeacherModule = normalizeModule(url.searchParams.get("module") || url.searchParams.get("part"));
    const excerpt = url.searchParams.get("excerpt") || undefined;

    let session: Awaited<ReturnType<GoogleGenAI["live"]["connect"]>> | null = null;
    let isClosed = false;

    try {
      const ai = getGeminiClient();
      const systemInstruction = buildTeacherStrictSystemPrompt(
        currentLiveChapterId,
        "live",
        currentLiveModule,
        excerpt
      );

      session = await ai.live.connect({
        model: "gemini-4-live",
        config: {
          responseModalities: [Modality.AUDIO],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: "Kore" },
            },
          },
          tools: [{ functionDeclarations: [OPEN_CHAPTER_TOOL] }],
          systemInstruction,
        },
        callbacks: {
          onopen: () => {
            if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(JSON.stringify({ ready: true }));
            }
          },
          onmessage: (message: LiveServerMessage) => {
            if (isClosed || clientWs.readyState !== WebSocket.OPEN) return;

            if (message.toolCall?.functionCalls?.length) {
              const responses = message.toolCall.functionCalls.map((call) => {
                if (call.name === "open_chapter_or_module") {
                  const resolved = resolveChapterNavigationCall(
                    call.args as Record<string, unknown> | undefined,
                    currentLiveChapterId,
                    currentLiveModule
                  );
                  currentLiveChapterId = resolved.chapterId;
                  currentLiveModule = resolved.module;

                  clientWs.send(
                    JSON.stringify({
                      navigate: {
                        chapterId: resolved.chapterId,
                        module: resolved.module,
                        lessonId: resolved.chapterId,
                        part: resolved.module,
                      },
                    })
                  );

                  return {
                    id: call.id,
                    name: call.name,
                    response: {
                      ok: true,
                      openedChapterId: resolved.chapterId,
                      chapterTitle: resolved.chapter.title,
                      openedModule: resolved.module,
                      openedModuleLabel: resolved.moduleLabelEn,
                      summary: resolved.summary,
                    },
                  };
                }

                return {
                  id: call.id,
                  name: call.name,
                  response: { error: `Unknown tool ${call.name}` },
                };
              });

              try {
                session?.sendToolResponse({ functionResponses: responses });
              } catch (err) {
                console.error("[/ws/live] sendToolResponse error:", err);
              }
            }

            const content = message.serverContent;
            if (content?.inputTranscription?.text) {
              clientWs.send(
                JSON.stringify({
                  inputTranscript: content.inputTranscription.text,
                })
              );
            }
            if (content?.outputTranscription?.text) {
              clientWs.send(
                JSON.stringify({
                  outputTranscript: content.outputTranscription.text,
                })
              );
            }
            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                clientWs.send(JSON.stringify({ audio: part.inlineData.data }));
              }
            }
            if (content?.interrupted) {
              clientWs.send(JSON.stringify({ interrupted: true }));
            }
            if (content?.turnComplete) {
              clientWs.send(JSON.stringify({ turnComplete: true }));
            }
          },
          onerror: (err: unknown) => {
            const msg = err instanceof Error ? err.message : "Live session error";
            console.error("[/ws/live] Gemini error:", msg);
            if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(JSON.stringify({ error: msg }));
            }
          },
          onclose: () => {
            if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(JSON.stringify({ closed: true }));
            }
          },
        },
      });
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Unable to start Live API session.";
      console.error("[/ws/live] connection failed:", msg);
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify({ error: msg }));
        clientWs.close();
      }
      return;
    }

    clientWs.on("message", (raw) => {
      if (!session || isClosed) return;
      try {
        const parsed = JSON.parse(raw.toString()) as {
          audio?: string;
          audioChunk?: string;
          text?: string;
          contextUpdate?: {
            chapterId?: number;
            lessonId?: number;
            module?: string;
            part?: string;
          };
        };
        const audioData = parsed.audio || parsed.audioChunk;
        if (audioData) {
          session.sendRealtimeInput({
            audio: { data: audioData, mimeType: "audio/pcm;rate=16000" },
          });
        } else if (parsed.contextUpdate) {
          const nextChapterId =
            Number(parsed.contextUpdate.chapterId || parsed.contextUpdate.lessonId) || currentLiveChapterId;
          const nextModule = normalizeModule(parsed.contextUpdate.module || parsed.contextUpdate.part);
          currentLiveChapterId = nextChapterId;
          currentLiveModule = nextModule;
          const nextChapter =
            ALL_CHAPTERS.find((c) => c.id === nextChapterId) ?? ALL_CHAPTERS[0];
          const brief = buildChapterBrief(nextChapter, nextModule);
          const label =
            nextModule === "all"
              ? "All Modules"
              : MODULE_LABELS[nextModule].en;

          session.sendClientContent({
            turns: [
              {
                role: "user",
                parts: [
                  {
                    text: `[STUDENT SCREEN UPDATE] The student is now looking at Chapter ${nextChapter.id}: "${nextChapter.title}" (${nextChapter.themeLabel}, ${nextChapter.pageRange}), Module: ${label}. Content outline: ${brief}. Continue guiding and coaching the student on this chapter.`,
                  },
                ],
              },
            ],
            turnComplete: false,
          });
        } else if (parsed.text) {
          session.sendRealtimeInput({ text: parsed.text });
        }
      } catch (err) {
        console.error("[/ws/live] message parse error:", err);
      }
    });

    clientWs.on("close", () => {
      isClosed = true;
      try {
        session?.close();
      } catch {
        // ignore close
      }
    });
  });

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`English Form 1 server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
