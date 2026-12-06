import type { Chapter, LessonModuleType } from "../types/lesson";

export type TeacherPart = "all" | LessonModuleType;
// Alias for legacy components
export type UstazahPart = TeacherPart;

export interface TeacherPartMeta {
  id: TeacherPart;
  labelEn: string;
  labelBm: string;
  shortLabel: string;
  description: string;
}

export const TEACHER_PARTS: TeacherPartMeta[] = [
  {
    id: "all",
    labelEn: "Entire Chapter Overview",
    labelBm: "Keseluruhan Bab",
    shortLabel: "All Modules",
    description: "Guidance across Listening, Speaking, Reading, Writing, Grammar, and Projects.",
  },
  {
    id: "listen_speak",
    labelEn: "Module 1: Listening & Speaking",
    labelBm: "Modul 1: Mendengar & Bertutur",
    shortLabel: "1. Listen & Speak",
    description: "Conversations, pronunciation studio, gap-fills, and polite communication phrases.",
  },
  {
    id: "reading",
    labelEn: "Module 2: Reading Comprehension",
    labelBm: "Modul 2: Kefahaman Membaca",
    shortLabel: "2. Reading",
    description: "Passages, vocabulary in context, dictionary skills, and comprehension quizzes.",
  },
  {
    id: "writing",
    labelEn: "Module 3: Writing Studio",
    labelBm: "Modul 3: Bengkel Penulisan",
    shortLabel: "3. Writing",
    description: "Model text breakdown, connectors lab, and step-by-step composition drafting.",
  },
  {
    id: "grammar",
    labelEn: "Module 4: Grammar Focus & Lab",
    labelBm: "Modul 4: Fokus Tatabahasa",
    shortLabel: "4. Grammar",
    description: "Grammar rules, interactive syntax transformer, visual concept mind maps, and quizzes.",
  },
  {
    id: "action_task",
    labelEn: "Module 5: Action-Oriented Project",
    labelBm: "Modul 5: Projek Tindakan",
    shortLabel: "5. Action Project",
    description: "Creative group tasks, exhibition posters, sketches, and oral presentations.",
  },
];

export function getTeacherPartMeta(part: TeacherPart): TeacherPartMeta {
  return TEACHER_PARTS.find((p) => p.id === part) ?? TEACHER_PARTS[0];
}

export function getTeacherStarterPrompts(
  chapter: Chapter,
  part: TeacherPart
): string[] {
  if (part === "listen_speak") {
    return [
      `Teacher Siti, can you help me practice the dialogue for Chapter ${chapter.id}?`,
      `How do I pronounce the phonemic targets in Chapter ${chapter.id} accurately?`,
      `Give me a speaking tip for making polite requests and invitations.`,
    ];
  }
  if (part === "reading") {
    return [
      `Teacher Siti, explain the main idea of the reading passage in Chapter ${chapter.id}.`,
      `What do the key vocabulary words in this passage mean in Bahasa Melayu?`,
      `How do I use dictionary guide words to locate words quickly?`,
    ];
  }
  if (part === "writing") {
    return [
      `Teacher Siti, how should I start drafting my paragraph for Chapter ${chapter.id}?`,
      `Which connectors (because, but, although, so) should I use to link my sentences?`,
      `Can you review my writing plan and give me suggestions?`,
    ];
  }
  if (part === "grammar") {
    return [
      `Teacher Siti, explain the grammar rule for ${chapter.grammar.title} with simple examples.`,
      `What are the most common mistakes students make with this grammar topic?`,
      `Test my understanding with a quick 3-question grammar quiz!`,
    ];
  }
  if (part === "action_task") {
    return [
      `Teacher Siti, give me ideas for completing the ${chapter.actionTask.title} project.`,
      `How can we organize our presentation slides or poster effectively?`,
    ];
  }
  return [
    `Teacher Siti, what are we learning in Chapter ${chapter.id}: ${chapter.title}?`,
    `Explain the grammar focus of this chapter in simple terms.`,
    `Give me a quick summary of the reading passage and vocabulary.`,
  ];
}
