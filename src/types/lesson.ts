export type ThemeId =
  | "people_culture"
  | "science_tech"
  | "health_env"
  | "consumerism_finance";

export interface ThemeMeta {
  id: ThemeId;
  title: string;
  titleBm: string;
  color: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  iconName: string;
}

export type LessonModuleType =
  | "listen_speak"
  | "reading"
  | "writing"
  | "grammar"
  | "action_task";

export interface DialogueLine {
  id: string;
  speaker: string;
  speakerRole: string;
  text: string;
  malayMeaning: string;
  audioKey?: string;
}

export interface InformationTransferItem {
  id: string;
  fieldLabel: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface CommunicationKitPhrase {
  id: string;
  situation: string;
  phrase: string;
  malayMeaning: string;
  politeCategory: "formal" | "neutral" | "informal";
  sampleDialogue: string;
}

export interface PronunciationTarget {
  id: string;
  word: string;
  ipa: string;
  soundPair: string;
  phonemicFocus: string;
  audioHint: string;
}

export interface ListenSpeakModule {
  title: string;
  topic: string;
  audioScenario: string;
  dialogue: DialogueLine[];
  infoTransfer: InformationTransferItem[];
  communicationKit: CommunicationKitPhrase[];
  pronunciation: PronunciationTarget[];
}

export interface GlossaryItem {
  id: string;
  term: string;
  partOfSpeech: "noun" | "verb" | "adjective" | "adverb" | "preposition" | "conjunction";
  definition: string;
  malayMeaning: string;
  sampleSentence: string;
}

export interface ComprehensionQuestion {
  id: string;
  question: string;
  type: "mcq" | "true_false" | "hots";
  options?: string[];
  correctAnswer: string;
  explanation: string;
  evidenceFromText: string;
}

export interface ReadingModule {
  title: string;
  genre: "article" | "interview" | "infographic" | "story" | "brochure";
  passage: {
    heading: string;
    paragraphs: string[];
  };
  strategyTip: string;
  glossary: GlossaryItem[];
  dictionaryTask: {
    guideWords: string;
    headword: string;
    instruction: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  comprehension: ComprehensionQuestion[];
}

export interface ModelTextSection {
  label: string;
  text: string;
  notes: string;
  colorType: "hook" | "body" | "connector" | "conclusion";
}

export interface WritingModule {
  title: string;
  genre: string;
  prompt: string;
  modelText: {
    title: string;
    sections: ModelTextSection[];
  };
  connectorsExercise: {
    instruction: string;
    items: {
      sentence: string;
      options: string[];
      correctAnswer: string;
      explanation: string;
    }[];
  };
  guidedDraft: {
    brainstormPrompts: string[];
    sentenceStarters: string[];
    editingChecklist: string[];
  };
}

export interface SyntaxTransformerPreset {
  id: string;
  label: string;
  subjectOptions: string[];
  verbOptions: string[];
  modifierOptions: string[];
  template: (subject: string, verb: string, modifier: string) => {
    sentence: string;
    malayTranslation: string;
    grammarNote: string;
    isCorrect: boolean;
  };
}

export interface GrammarRuleItem {
  id: string;
  ruleTitle: string;
  formula: string;
  explanation: string;
  malayTip: string;
  examples: {
    en: string;
    bm: string;
    highlight: string;
  }[];
}

export interface GrammarMindMapNode {
  id: string;
  label: string;
  description: string;
  examples: string[];
}

export interface GrammarExerciseItem {
  id: string;
  prompt: string;
  type: "choice" | "error_fix" | "sentence_scramble";
  options?: string[];
  tiles?: string[];
  correctAnswer: string;
  explanation: string;
}

export interface GrammarModule {
  title: string;
  overview: string;
  rules: GrammarRuleItem[];
  syntaxTransformer: SyntaxTransformerPreset;
  mindMap: {
    rootLabel: string;
    nodes: GrammarMindMapNode[];
  };
  exercises: GrammarExerciseItem[];
}

export interface ActionTaskModule {
  title: string;
  themeContext: string;
  taskType: "poster" | "presentation" | "roleplay" | "brochure" | "survey";
  instruction: string;
  steps: string[];
  checklist: string[];
}

export interface Chapter {
  id: number;
  theme: ThemeId;
  pageRange: string;
  title: string;
  subtitle: string;
  themeLabel: string;
  summary: string;
  bannerImage?: string;
  listenSpeak: ListenSpeakModule;
  reading: ReadingModule;
  writing: WritingModule;
  grammar: GrammarModule;
  actionTask: ActionTaskModule;
}

export interface ChapterProgress {
  completedModules: {
    listen_speak: boolean;
    reading: boolean;
    writing: boolean;
    grammar: boolean;
    action_task: boolean;
  };
  bestScorePct: number;
  stars: 0 | 1 | 2 | 3;
}

export type LessonStage = LessonModuleType;
export type Lesson = Chapter;
export type LessonProgress = ChapterProgress;
