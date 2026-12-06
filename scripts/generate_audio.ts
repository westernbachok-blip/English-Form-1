import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { ALL_CHAPTERS } from "../src/data/lessons.ts";
import { THEMES } from "../src/data/themes.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

interface AudioClipSpec {
  key: string;
  text: string;
}

function cleanSpeechText(raw: string, maxLen = 850): string {
  const cleaned = raw
    .replace(/->/g, " becomes ")
    .replace(/\s*\|\s*/g, ". ")
    .replace(/\[([^\]]+)\]/g, "$1")
    .replace(/[_*`#]+/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (cleaned.length <= maxLen) return cleaned;
  const slice = cleaned.slice(0, maxLen);
  const lastPeriod = Math.max(slice.lastIndexOf(". "), slice.lastIndexOf("! "), slice.lastIndexOf("? "));
  if (lastPeriod > maxLen * 0.5) {
    return slice.slice(0, lastPeriod + 1).trim();
  }
  return slice.trim();
}

function safeKey(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 78);
}

function buildAllSpecs(): AudioClipSpec[] {
  const specs: AudioClipSpec[] = [];

  // Home Menu Boxes
  specs.push(
    {
      key: "home_welcome",
      text: "Welcome to Form 1 English! Ready to turn English into an adventure? Explore all sixteen chapters through exciting comic dialogues, interactive grammar power labs, reading quests, and pronunciation games!",
    },
    {
      key: "home_arena_dialogue",
      text: "Teen Dialogue and Pronunciation Studio. Practice real Malaysian teen conversations with speech bubble dialogue, microphone transcription, and phonemic contrasts.",
    },
    {
      key: "home_arena_grammar",
      text: "Superhero Grammar Power Lab. Experiment with the interactive Sentence Synthesizer five thousand, mind maps, and discovery quizzes across all sixteen units.",
    },
    {
      key: "home_arena_teacher",
      text: "Teacher Siti Live Companion. Stuck on a reading word or writing draft? Ask Teacher Siti for friendly English and Bahasa Melayu guidance anytime.",
    },
    {
      key: "home_progress_bar",
      text: "Form 1 Mastery Tracker. Keep track of every chapter you explore and collect up to forty-eight mastery stars across the syllabus.",
    },
    {
      key: "toc_episode_guide",
      text: "Table of Contents, Episode Guide. Pick a chapter and start your English adventure! Each issue packs five fun missions: Listening and Speaking, Reading Comprehension, Writing Studio, Grammar Superpowers, and an Action-Oriented Project.",
    },
    {
      key: "progress_mastered",
      text: "Chapters Mastered. This card shows how many of the sixteen Form 1 chapters you have explored and scored in.",
    },
    {
      key: "progress_stars",
      text: "Mastery Stars. Earn up to three stars per chapter by scoring ninety percent or higher on your comprehension and grammar quizzes.",
    },
    {
      key: "progress_overall",
      text: "Overall Progress. Track your completion percentage across the entire KSSM Form 1 English curriculum.",
    }
  );

  // 4 Theme Boxes (shared between HomeMenu and ProgressView)
  for (const themeKey of Object.keys(THEMES) as Array<keyof typeof THEMES>) {
    const t = THEMES[themeKey];
    const chaps = ALL_CHAPTERS.filter((c) => c.theme === themeKey)
      .map((c) => `Chapter ${c.id}, ${c.title}`)
      .join("; ");
    specs.push({
      key: safeKey(`theme_${themeKey}`),
      text: `Theme: ${t.title}. This story arc covers four chapters: ${chaps}.`,
    });
  }

  // All 16 Chapters & All Boxes inside each Chapter
  for (const c of ALL_CHAPTERS) {
    const chPrefix = `ch${c.id}`;

    // Chapter overview card (JourneyMap & HomeMenu Current Mission)
    specs.push({
      key: safeKey(`${chPrefix}_overview`),
      text: cleanSpeechText(
        `Chapter ${c.id}: ${c.title}, ${c.subtitle}. ${c.summary}`
      ),
    });

    // Module 1: Listen & Speak Intro Box
    specs.push({
      key: safeKey(`${chPrefix}_m1_intro`),
      text: cleanSpeechText(
        `Module 1, Listening and Speaking: ${c.listenSpeak.title}. Topic: ${c.listenSpeak.topic}. ${c.listenSpeak.audioScenario}`
      ),
    });

    // Module 1: Dialogue Boxes
    for (const d of c.listenSpeak.dialogue) {
      specs.push({
        key: safeKey(`${chPrefix}_dlg_${d.id}`),
        text: cleanSpeechText(d.text),
      });
    }

    // Module 1: Info Transfer Boxes
    for (const item of c.listenSpeak.infoTransfer) {
      specs.push({
        key: safeKey(`${chPrefix}_it_${item.id}`),
        text: cleanSpeechText(
          `Information Transfer, ${item.fieldLabel}. ${item.prompt} Listen carefully to the dialogue to select the accurate answer.`
        ),
      });
    }

    // Module 1: Communication Kit Boxes
    for (const phrase of c.listenSpeak.communicationKit) {
      specs.push({
        key: safeKey(`${chPrefix}_ck_${phrase.id}`),
        text: cleanSpeechText(
          `For ${phrase.situation}, you can say: ${phrase.phrase}`
        ),
      });
    }

    // Pronunciation Studio Targets
    for (const tgt of c.listenSpeak.pronunciation) {
      specs.push({
        key: safeKey(`${chPrefix}_pron_${tgt.id}`),
        text: cleanSpeechText(`${tgt.word}. ${tgt.audioHint}`),
      });
    }

    // Module 2: Reading Passage Box
    specs.push({
      key: safeKey(`${chPrefix}_m2_passage`),
      text: cleanSpeechText(
        `Reading Passage: ${c.reading.passage.heading}. Reading tip: ${c.reading.strategyTip}. ${c.reading.passage.paragraphs.join(" ")}`
      ),
    });

    // Module 2: Glossary Word Boxes
    for (const g of c.reading.glossary) {
      specs.push({
        key: safeKey(`${chPrefix}_voc_${g.id}`),
        text: cleanSpeechText(
          `${g.term}, ${g.partOfSpeech}. ${g.definition} For example: ${g.sampleSentence}`
        ),
      });
    }

    // Module 2: Dictionary Quest Box
    specs.push({
      key: safeKey(`${chPrefix}_m2_dict`),
      text: cleanSpeechText(
        `Dictionary Quest! ${c.reading.dictionaryTask.instruction} The guide words are ${c.reading.dictionaryTask.guideWords}, and the headword to place is ${c.reading.dictionaryTask.headword}.`
      ),
    });

    // Module 2: Comprehension Question Boxes
    for (const q of c.reading.comprehension) {
      specs.push({
        key: safeKey(`${chPrefix}_comp_${q.id}`),
        text: cleanSpeechText(
          `Comprehension question${q.type === "hots" ? ", higher order thinking skills" : ""}: ${q.question}`
        ),
      });
    }

    // Module 3: Writing Prompt Box
    specs.push({
      key: safeKey(`${chPrefix}_m3_intro`),
      text: cleanSpeechText(
        `Writing Workshop, ${c.writing.genre}: ${c.writing.title}. Your writing prompt: ${c.writing.prompt}`
      ),
    });

    // Module 3: Model Text Section Boxes
    c.writing.modelText.sections.forEach((sec, idx) => {
      specs.push({
        key: safeKey(`${chPrefix}_wsec_${idx}`),
        text: cleanSpeechText(
          `${sec.label}. ${sec.text} Writing note: ${sec.notes}`
        ),
      });
    });

    // Module 3: Self-Editing Checklist Box
    specs.push({
      key: safeKey(`${chPrefix}_m3_checklist`),
      text: cleanSpeechText(
        `Self-Editing Checklist. Before finishing your draft, review these questions: ${c.writing.guidedDraft.editingChecklist.join(" ")}`
      ),
    });

    // Module 4: Grammar Intro Banner
    specs.push({
      key: safeKey(`${chPrefix}_m4_intro`),
      text: cleanSpeechText(
        `Module 4, Grammar Lab: ${c.grammar.title}. ${c.grammar.overview}`
      ),
    });

    // Module 4: Sentence Synthesizer Box
    specs.push({
      key: safeKey(`${chPrefix}_m4_synth`),
      text: cleanSpeechText(
        `Sentence Synthesizer Lab: ${c.grammar.syntaxTransformer.label}. Pick a subject, a verb form, and a modifier to test whether your sentence is grammatically accurate.`
      ),
    });

    // Module 4: Grammar Rule Boxes
    for (const rule of c.grammar.rules) {
      specs.push({
        key: safeKey(`${chPrefix}_grule_${rule.id}`),
        text: cleanSpeechText(
          `Grammar Rule: ${rule.ruleTitle}. Formula: ${rule.formula}. ${rule.explanation}`
        ),
      });
    }

    // Module 4: Grammar Quiz Boxes
    for (const ex of c.grammar.exercises) {
      specs.push({
        key: safeKey(`${chPrefix}_gex_${ex.id}`),
        text: cleanSpeechText(`Grammar Practice Question: ${ex.prompt}`),
      });
    }

    // Module 5: Action Project Briefing Box
    specs.push({
      key: safeKey(`${chPrefix}_m5_brief`),
      text: cleanSpeechText(
        `Action-Oriented Project: ${c.actionTask.title}. ${c.actionTask.instruction}`
      ),
    });

    // Module 5: Action Steps Box
    specs.push({
      key: safeKey(`${chPrefix}_m5_steps`),
      text: cleanSpeechText(
        `Action Steps for your project: ${c.actionTask.steps
          .map((s, i) => `Step ${i + 1}: ${s}`)
          .join(" ")}`
      ),
    });

    // Module 5: Project Rubric Box
    specs.push({
      key: safeKey(`${chPrefix}_m5_rubric`),
      text: cleanSpeechText(
        `Project Rubric and Presentation Checklist: ${c.actionTask.checklist.join(" ")}`
      ),
    });
  }

  return specs;
}

function parseRetrySeconds(errText: string): number {
  const match = errText.match(/"retryDelay"\s*:\s*"(\d+)s"/);
  if (match) return Math.min(Number(match[1]) + 2, 65);
  return 20;
}

class DailyQuotaError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DailyQuotaError";
  }
}

async function generateClipWithRetry(spec: AudioClipSpec, attempt = 1): Promise<string> {
  const diskPath = path.join(ROOT, "public", "audio", `${spec.key}.mp3`);
  if (fs.existsSync(diskPath) && fs.statSync(diskPath).size > 500) {
    return `audio/${spec.key}.mp3`;
  }

  const res = await fetch("http://localhost:3000/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: spec.text,
      key: spec.key,
      voice: "Kore",
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => String(res.status));
    if (errText.includes("GenerateRequestsPerDay")) {
      throw new DailyQuotaError(`Daily TTS quota exhausted while generating ${spec.key}`);
    }
    if (res.status === 429 && attempt < 4) {
      const waitSec = parseRetrySeconds(errText);
      await new Promise((r) => setTimeout(r, waitSec * 1000));
      return generateClipWithRetry(spec, attempt + 1);
    }
    if (res.status >= 500 && attempt < 3) {
      await new Promise((r) => setTimeout(r, attempt * 1500));
      return generateClipWithRetry(spec, attempt + 1);
    }
    throw new Error(`Failed ${spec.key} (${res.status}): ${errText}`);
  }

  const data = (await res.json()) as { url?: string };
  if (!data.url) {
    throw new Error(`No URL returned for ${spec.key}`);
  }
  return data.url.replace(/^\//, "");
}

function writeManifests(specs: AudioClipSpec[], generatedMap: Map<string, string>) {
  const manifestJson: Record<string, string> = {};
  const audioManifestTs: Record<string, string> = {};

  for (const spec of specs) {
    const relPath = generatedMap.get(spec.key);
    if (relPath) {
      manifestJson[spec.key] = `/${relPath}`;
      audioManifestTs[spec.key] = relPath;
    }
  }

  const publicManifestPath = path.join(ROOT, "public", "audio", "manifest.json");
  fs.writeFileSync(publicManifestPath, JSON.stringify(manifestJson, null, 2) + "\n");

  const tsLines = [
    "// Auto-generated static manifest for precomputed British female teacher MP3 files.",
    `// Generated on disk: ${generatedMap.size} / ${specs.length} chapter & module box clips.`,
    "export const AUDIO_MANIFEST: Record<string, string> = {",
    ...Object.entries(audioManifestTs).map(
      ([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`
    ),
    "};",
    "",
  ];
  const tsManifestPath = path.join(ROOT, "src", "data", "audioManifest.ts");
  fs.writeFileSync(tsManifestPath, tsLines.join("\n"));
}

async function main() {
  const specs = buildAllSpecs();
  console.log(`Total precomputed MP3 specs: ${specs.length}`);

  const generatedMap = new Map<string, string>();
  let skippedExisting = 0;

  for (const spec of specs) {
    const diskPath = path.join(ROOT, "public", "audio", `${spec.key}.mp3`);
    if (fs.existsSync(diskPath) && fs.statSync(diskPath).size > 500) {
      generatedMap.set(spec.key, `audio/${spec.key}.mp3`);
      skippedExisting++;
    }
  }
  console.log(`Already cached on disk: ${skippedExisting}/${specs.length}`);

  const pendingSpecs = specs.filter((s) => !generatedMap.has(s.key));
  let quotaStopped = false;

  for (const spec of pendingSpecs) {
    try {
      const relPath = await generateClipWithRetry(spec);
      generatedMap.set(spec.key, relPath);
      console.log(`Generated ${generatedMap.size}/${specs.length}: ${spec.key}`);
    } catch (err) {
      if (err instanceof DailyQuotaError) {
        console.warn(`Stopped early due to Free Tier daily TTS limit: ${err.message}`);
        quotaStopped = true;
        break;
      }
      throw err;
    }
  }

  writeManifests(specs, generatedMap);
  console.log(
    `Updated manifest.json and src/data/audioManifest.ts with ${generatedMap.size}/${specs.length} MP3s${
      quotaStopped ? " (stopped at daily TTS quota)." : " (100% complete!)."
    }`
  );
}

main().catch((err) => {
  console.error("Batch MP3 generation failed:", err);
  process.exit(1);
});
