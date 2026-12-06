import { useState } from "react";
import type { Chapter, LessonModuleType } from "../types/lesson";
import { THEMES } from "../data/themes";
import {
  Headphones,
  BookOpen,
  FileText,
  Sparkles,
  Award,
  ChevronLeft,
  ChevronRight,
  Volume2,
  CheckCircle2,
  XCircle,
  HelpCircle,
  MessageSquare,
  Languages,
  RotateCcw,
  Home,
  List,
  Target,
  Zap,
} from "lucide-react";
import {
  COMIC_TEEN_DIALOGUE,
  COMIC_GRAMMAR_LAB,
} from "../data/comicAssets";
import { useBoxAudio } from "../utils/audioPlayer";
import { BoxAudioButton } from "./BoxAudioButton";

interface LessonTemplateProps {
  chapter: Chapter;
  activeModule: LessonModuleType;
  onChangeModule: (module: LessonModuleType) => void;
  showBm: boolean;
  onToggleBm: () => void;
  onSelectChapter: (chapterId: number) => void;
  onGoHome: () => void;
  onOpenMap: () => void;
  onAskTeacher: (opts?: {
    chapterId?: number;
    module?: LessonModuleType;
    excerpt?: string;
  }) => void;
  onRecordScore?: (chapterId: number, pct: number) => void;
}

export function LessonTemplate({
  chapter,
  activeModule,
  onChangeModule,
  showBm,
  onToggleBm,
  onSelectChapter,
  onGoHome,
  onOpenMap,
  onAskTeacher,
  onRecordScore,
}: LessonTemplateProps) {
  const themeMeta = THEMES[chapter.theme];

  // Module 1: Info Transfer State
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showInfoResults, setShowInfoResults] = useState(false);

  // Module 2: Glossary & Comprehension State
  const [activeGlossaryTerm, setActiveGlossaryTerm] = useState<string | null>(null);
  const [compAnswers, setCompAnswers] = useState<Record<string, string>>({});
  const [dictAnswer, setDictAnswer] = useState<number | null>(null);
  const [showCompResults, setShowCompResults] = useState(false);

  // Module 3: Writing Studio State
  const [studentDraft, setStudentDraft] = useState("");
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  // Module 4: Syntax Transformer State
  const [selectedSubject, setSelectedSubject] = useState(
    chapter.grammar.syntaxTransformer.subjectOptions[0]
  );
  const [selectedVerb, setSelectedVerb] = useState(
    chapter.grammar.syntaxTransformer.verbOptions[0]
  );
  const [selectedModifier, setSelectedModifier] = useState(
    chapter.grammar.syntaxTransformer.modifierOptions[0]
  );

  // Module 4: Exercises State
  const [grammarAnswers, setGrammarAnswers] = useState<Record<string, string>>({});
  const [showGrammarResults, setShowGrammarResults] = useState(false);

  // Precomputed British teacher MP3 audio playback
  const { isPlaying, playAudio } = useBoxAudio();

  // Current transformed sentence result
  const syntaxResult = chapter.grammar.syntaxTransformer.template(
    selectedSubject,
    selectedVerb,
    selectedModifier
  );

  const modulesList: { id: LessonModuleType; label: string; icon: typeof Headphones }[] = [
    { id: "listen_speak", label: "1. Listen & Speak", icon: Headphones },
    { id: "reading", label: "2. Reading & Vocab", icon: BookOpen },
    { id: "writing", label: "3. Writing Studio", icon: FileText },
    { id: "grammar", label: "4. Grammar Lab", icon: Sparkles },
    { id: "action_task", label: "5. Action Project", icon: Award },
  ];

  const handleInfoTransferCheck = () => {
    setShowInfoResults(true);
  };

  const handleComprehensionCheck = () => {
    setShowCompResults(true);
    let correct = 0;
    const total = chapter.reading.comprehension.length;
    chapter.reading.comprehension.forEach((q) => {
      if (compAnswers[q.id] === q.correctAnswer) correct++;
    });
    const pct = Math.round((correct / total) * 100);
    onRecordScore?.(chapter.id, pct);
  };

  const handleGrammarCheck = () => {
    setShowGrammarResults(true);
    let correct = 0;
    const total = chapter.grammar.exercises.length;
    chapter.grammar.exercises.forEach((item) => {
      if (grammarAnswers[item.id] === item.correctAnswer) correct++;
    });
    const pct = Math.round((correct / total) * 100);
    onRecordScore?.(chapter.id, pct);
  };

  const playDialogueAudio = (lineId: string) => {
    playAudio(`ch${chapter.id}_dlg_${lineId}`);
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-900 pb-24 comic-halftone-light">
      {/* Top Chapter Comic Header Banner */}
      <section className="bg-white/80 backdrop-blur-md border-b-2 border-slate-900 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Left: Home + Table of Contents + Chapter Titles */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onGoHome}
                className="p-2 rounded-xl bg-amber-300 hover:bg-amber-400 border-2 border-slate-900 shadow-comic-sm text-slate-950 transition-transform cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                title="Return to Main Page"
              >
                <Home className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={onOpenMap}
                className="p-2 rounded-xl bg-white hover:bg-slate-100 border-2 border-slate-900 shadow-comic-sm text-slate-800 transition-transform cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                title="Table of Contents (All 16 Chapters)"
              >
                <List className="w-5 h-5" />
              </button>

              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-amber-400 text-slate-950 text-[10px] font-black uppercase rounded border border-slate-900 shadow-comic-sm">
                    ISSUE #{String(chapter.id).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    Pages {chapter.pageRange}
                  </span>
                  <span className="text-xs font-bold text-blue-600">
                    • {themeMeta.title}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                  {chapter.title}: {chapter.subtitle}
                </h1>
              </div>
            </div>

            {/* Right: Quick Chapter Switchers & BM Toggle */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleBm}
                className="px-3 py-1.5 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 text-xs font-black text-slate-800 shadow-comic-sm transition-transform cursor-pointer"
              >
                BM Helper: {showBm ? "ON" : "OFF"}
              </button>

              <div className="flex items-center gap-1 border-2 border-slate-900 rounded-xl bg-white p-0.5 shadow-comic-sm">
                <button
                  type="button"
                  disabled={chapter.id <= 1}
                  onClick={() => onSelectChapter(chapter.id - 1)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer"
                  title="Previous Chapter"
                >
                  <ChevronLeft className="w-4 h-4 text-slate-800" />
                </button>
                <span className="text-xs font-black px-2 text-slate-700">
                  {chapter.id}/16
                </span>
                <button
                  type="button"
                  disabled={chapter.id >= 16}
                  onClick={() => onSelectChapter(chapter.id + 1)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer"
                  title="Next Chapter"
                >
                  <ChevronRight className="w-4 h-4 text-slate-800" />
                </button>
              </div>
            </div>
          </div>

          {/* 5 Comic Module Selection Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {modulesList.map((mod) => {
              const Icon = mod.icon;
              const isActive = activeModule === mod.id;

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onChangeModule(mod.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-black text-xs uppercase whitespace-nowrap border-2 border-slate-900 transition-all cursor-pointer ${
                    isActive
                      ? "bg-blue-600 text-white shadow-comic -translate-y-0.5"
                      : "bg-white text-slate-800 hover:bg-amber-100 shadow-comic-sm"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Module Content Canvas */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        {/* ======================================================== */}
        {/* MODULE 1: LISTENING & SPEAKING                           */}
        {/* ======================================================== */}
        {activeModule === "listen_speak" && (
          <div className="space-y-8">
            {/* Top Comic Banner for Module 1 with Visual Art */}
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-white shadow-comic overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                <div className="lg:col-span-5 h-56 lg:h-72 overflow-hidden border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-slate-900 bg-slate-900">
                  <img
                    src={COMIC_TEEN_DIALOGUE}
                    alt="Malaysian Teen Dialogue Comic Scene"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-8 space-y-3 bg-amber-50/60">
                  <span className="px-2.5 py-1 bg-yellow-400 text-slate-950 font-black text-xs uppercase rounded border-2 border-slate-900 shadow-comic-sm inline-block">
                    MODULE 1 • ORAL FLUENCY & LISTENING
                  </span>
                  <h2 className="text-2xl font-black text-slate-900">
                    {chapter.listenSpeak.title}
                  </h2>
                  <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                    <strong>Topic:</strong> {chapter.listenSpeak.topic} — {chapter.listenSpeak.audioScenario}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <BoxAudioButton audioKey={`ch${chapter.id}_m1_intro`} label="Listen Intro" />
                    <button
                      type="button"
                      onClick={() =>
                        onAskTeacher({
                          chapterId: chapter.id,
                          module: "listen_speak",
                        })
                      }
                      className="py-2 px-4 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-black text-xs border-2 border-slate-900 shadow-comic-sm inline-flex items-center gap-1.5 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Roleplay with Teacher Siti</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Comic Dialogue Panels with Speech Balloons */}
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-white p-6 sm:p-8 shadow-comic space-y-6"
            >
              <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-red-600 text-white text-[11px] font-black uppercase rounded border border-slate-900">
                    COMIC SCRIPT
                  </span>
                  <h3 className="text-lg font-black text-slate-900">
                    Illustrated Dialogue (Tap to Listen)
                  </h3>
                </div>
                <span className="text-xs font-bold text-slate-500 hidden sm:block">
                  Click the speaker button to hear native pronunciation
                </span>
              </div>

              <div className="space-y-4">
                {chapter.listenSpeak.dialogue.map((line, idx) => {
                  const isKai = line.speaker.toLowerCase().includes("kai") || idx % 2 === 0;

                  return (
                    <div
                      key={line.id}
                      className={`flex items-start gap-4 ${
                        isKai ? "flex-row" : "flex-row-reverse"
                      }`}
                    >
                      {/* Avatar */}
                      <div className="flex flex-col items-center shrink-0">
                        <div
                          className={`w-12 h-12 rounded-2xl border-2 border-slate-900 shadow-comic-sm flex items-center justify-center font-black text-sm uppercase ${
                            isKai ? "bg-amber-300 text-slate-900" : "bg-sky-400 text-slate-900"
                          }`}
                        >
                          {line.speaker[0]}
                        </div>
                        <span className="text-[10px] font-black mt-1 text-slate-700">
                          {line.speaker}
                        </span>
                      </div>

                      {/* Comic Speech Bubble */}
                      <div
                        className={`max-w-xl p-4 rounded-2xl border-2 border-slate-900 shadow-comic-sm relative ${
                          isKai ? "bg-white" : "bg-sky-50"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-sm font-bold text-slate-900 leading-relaxed">
                            "{line.text}"
                          </p>
                          <button
                            type="button"
                            onClick={() => playDialogueAudio(line.id)}
                            className={`p-1.5 rounded-lg border border-slate-900 shrink-0 cursor-pointer shadow-xs transition-colors ${
                              isPlaying(`ch${chapter.id}_dlg_${line.id}`)
                                ? "bg-rose-500 text-white"
                                : "bg-amber-400 hover:bg-amber-500 text-slate-900"
                            }`}
                            title="Play British teacher MP3"
                          >
                            <Volume2
                              className={`w-4 h-4 ${
                                isPlaying(`ch${chapter.id}_dlg_${line.id}`) ? "animate-bounce" : ""
                              }`}
                            />
                          </button>
                        </div>

                        {showBm && (
                          <p className="text-xs font-semibold text-slate-500 mt-2 pt-2 border-t border-slate-200">
                            🇲🇾 <em>{line.malayMeaning}</em>
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Information Transfer Activity */}
            <div className="rounded-3xl border-[3px] border-slate-900 bg-amber-50/80 p-6 sm:p-8 shadow-comic space-y-6">
              <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-blue-600 text-white text-[11px] font-black uppercase rounded border border-slate-900">
                    MISSION CHECK
                  </span>
                  <h3 className="text-lg font-black text-slate-900">
                    Information Transfer Challenge
                  </h3>
                </div>
                <span className="text-xs font-bold text-slate-600">
                  Select correct details from dialogue
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chapter.listenSpeak.infoTransfer.map((item) => {
                  const chosen = selectedAnswers[item.id];
                  const isCorrect = chosen === item.correctAnswer;

                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-white border-2 border-slate-900 shadow-comic-sm space-y-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-black uppercase text-amber-600">
                            {item.fieldLabel}
                          </span>
                          <BoxAudioButton audioKey={`ch${chapter.id}_it_${item.id}`} compact />
                        </div>
                        <p className="text-xs font-bold text-slate-900 mt-1">
                          {item.prompt}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        {item.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setSelectedAnswers((prev) => ({
                                ...prev,
                                [item.id]: opt,
                              }))
                            }
                            className={`w-full text-left p-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                              chosen === opt
                                ? "bg-amber-300 border-slate-900 text-slate-950 font-black"
                                : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>

                      {showInfoResults && (
                        <div
                          className={`p-2.5 rounded-xl border text-xs font-bold flex items-start gap-2 ${
                            isCorrect
                              ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                              : "bg-rose-50 border-rose-500 text-rose-800"
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                          )}
                          <div>
                            <p>{item.explanation}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleInfoTransferCheck}
                  className="py-2.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase border-2 border-slate-900 shadow-comic-sm cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                >
                  CHECK ANSWERS
                </button>
              </div>
            </div>

            {/* Communication Kit & Polite Expressions */}
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-white p-6 sm:p-8 shadow-comic space-y-4"
            >
              <div className="flex items-center gap-2 border-b-2 border-slate-900 pb-3">
                <span className="px-2.5 py-0.5 bg-purple-600 text-white text-[11px] font-black uppercase rounded border border-slate-900">
                  TOOLKIT
                </span>
                <h3 className="text-lg font-black text-slate-900">
                  Communication Kit: Polite Expressions for Teens
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {chapter.listenSpeak.communicationKit.map((phrase) => (
                  <div
                    key={phrase.id}
                    className="p-3.5 rounded-xl border-2 border-slate-900 bg-slate-50 shadow-comic-sm space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-white border border-slate-900 text-slate-700">
                        {phrase.situation}
                      </span>
                      <BoxAudioButton audioKey={`ch${chapter.id}_ck_${phrase.id}`} compact />
                    </div>
                    <p className="text-sm font-black text-blue-700">
                      "{phrase.phrase}"
                    </p>
                    {showBm && (
                      <p className="text-xs text-slate-500 font-semibold">
                        🇲🇾 {phrase.malayMeaning}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* MODULE 2: READING COMPREHENSION & VOCABULARY             */}
        {/* ======================================================== */}
        {activeModule === "reading" && (
          <div className="space-y-8">
            {/* Reading Passage in Graphic Comic Frame */}
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-white p-6 sm:p-8 shadow-comic space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-slate-900 pb-4">
                <div>
                  <span className="px-2.5 py-0.5 bg-emerald-600 text-white text-[11px] font-black uppercase rounded border border-slate-900">
                    GENRE: {chapter.reading.genre}
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 mt-1">
                    {chapter.reading.passage.heading}
                  </h2>
                </div>
                <div className="flex flex-col sm:items-end gap-2">
                  <BoxAudioButton audioKey={`ch${chapter.id}_m2_passage`} label="Listen Passage" />
                  <div className="p-2.5 rounded-xl bg-amber-100 border border-slate-900 text-xs font-bold text-slate-800 max-w-sm">
                    💡 <strong>Reading Tip:</strong> {chapter.reading.strategyTip}
                  </div>
                </div>
              </div>

              {/* Passage paragraphs */}
              <div className="space-y-4 text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                {chapter.reading.passage.paragraphs.map((para, idx) => (
                  <p key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    {para}
                  </p>
                ))}
              </div>

              {/* Tap-to-translate Vocabulary Bank */}
              <div className="pt-4 border-t-2 border-slate-900 space-y-3">
                <p className="text-xs font-black uppercase tracking-wider text-slate-600">
                  Tap Any Vocabulary Word to Reveal Definition & BM Translation:
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {chapter.reading.glossary.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setActiveGlossaryTerm((prev) =>
                          prev === item.term ? null : item.term
                        )
                      }
                      className={`px-3 py-1.5 rounded-xl border-2 border-slate-900 font-black text-xs transition-all cursor-pointer ${
                        activeGlossaryTerm === item.term
                          ? "bg-amber-400 text-slate-950 shadow-comic-sm -translate-y-0.5"
                          : "bg-white text-slate-800 hover:bg-slate-100 shadow-xs"
                      }`}
                    >
                      {item.term} ({item.partOfSpeech})
                    </button>
                  ))}
                </div>

                {/* Glossary Detail Card */}
                {activeGlossaryTerm && (() => {
                  const termItem = chapter.reading.glossary.find(
                    (g) => g.term === activeGlossaryTerm
                  );
                  if (!termItem) return null;

                  return (
                    <div className="p-4 rounded-2xl bg-amber-50 border-2 border-slate-900 shadow-comic-sm space-y-2 mt-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-black text-slate-900 uppercase">
                          {termItem.term} • <span className="text-xs text-slate-500 font-bold">{termItem.partOfSpeech}</span>
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                            BM: {termItem.malayMeaning}
                          </span>
                          <BoxAudioButton audioKey={`ch${chapter.id}_voc_${termItem.id}`} label="Pronounce & Explain" />
                        </div>
                      </div>
                      <p className="text-xs text-slate-700 font-semibold">
                        <strong>Definition:</strong> {termItem.definition}
                      </p>
                      <p className="text-xs text-slate-600 italic">
                        <strong>Example:</strong> "{termItem.sampleSentence}"
                      </p>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Dictionary Quest Lab */}
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-sky-50 p-6 sm:p-8 shadow-comic space-y-4"
            >
              <div className="flex items-center justify-between gap-2 border-b-2 border-slate-900 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-blue-600 text-white text-[11px] font-black uppercase rounded border border-slate-900">
                    DICTIONARY QUEST
                  </span>
                  <h3 className="text-lg font-black text-slate-900">
                    Guide Words Skill Challenge
                  </h3>
                </div>
                <BoxAudioButton audioKey={`ch${chapter.id}_m2_dict`} label="Explain Task" />
              </div>

              <div className="p-4 rounded-2xl bg-white border-2 border-slate-900 shadow-comic-sm space-y-3">
                <p className="text-xs font-bold text-slate-800">
                  <strong>Instruction:</strong> {chapter.reading.dictionaryTask.instruction}
                </p>
                <div className="p-3 bg-amber-50 rounded-xl border border-slate-300 text-xs font-black text-slate-900">
                  Guide Words: {chapter.reading.dictionaryTask.guideWords} • Headword to place: <span className="text-blue-600 underline">{chapter.reading.dictionaryTask.headword}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {chapter.reading.dictionaryTask.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setDictAnswer(idx)}
                      className={`p-3 rounded-xl border-2 border-slate-900 text-xs font-black transition-colors cursor-pointer ${
                        dictAnswer === idx
                          ? "bg-amber-400 text-slate-950 shadow-comic-sm"
                          : "bg-slate-50 hover:bg-slate-100 text-slate-800"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {dictAnswer !== null && (
                  <div
                    className={`p-3 rounded-xl text-xs font-bold border ${
                      dictAnswer === chapter.reading.dictionaryTask.correctIndex
                        ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                        : "bg-rose-50 border-rose-500 text-rose-800"
                    }`}
                  >
                    {chapter.reading.dictionaryTask.explanation}
                  </div>
                )}
              </div>
            </div>

            {/* Comprehension Quiz with HOTS Questions */}
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-white p-6 sm:p-8 shadow-comic space-y-6"
            >
              <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-emerald-600 text-white text-[11px] font-black uppercase rounded border border-slate-900">
                    QUIZ
                  </span>
                  <h3 className="text-lg font-black text-slate-900">
                    Comprehension Questions (Includes HOTS / KBAT)
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                {chapter.reading.comprehension.map((q, idx) => {
                  const chosen = compAnswers[q.id];
                  const isCorrect = chosen === q.correctAnswer;

                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-900 shadow-comic-sm space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-black text-slate-900">
                          {idx + 1}. {q.question}
                        </p>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {q.type === "hots" && (
                            <span className="px-2 py-0.5 bg-rose-500 text-white font-black text-[10px] uppercase rounded border border-slate-900">
                              HOTS / KBAT
                            </span>
                          )}
                          <BoxAudioButton audioKey={`ch${chapter.id}_comp_${q.id}`} compact />
                        </div>
                      </div>

                      {q.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setCompAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: opt,
                                }))
                              }
                              className={`p-2.5 rounded-xl border text-xs font-bold text-left transition-colors cursor-pointer ${
                                chosen === opt
                                  ? "bg-amber-300 border-slate-900 text-slate-950 font-black"
                                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}

                      {showCompResults && (
                        <div
                          className={`p-3 rounded-xl border text-xs font-bold flex items-start gap-2 ${
                            isCorrect
                              ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                              : "bg-rose-50 border-rose-500 text-rose-800"
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                          )}
                          <div>
                            <p>{q.explanation}</p>
                            <p className="text-[11px] text-slate-500 mt-1 italic">
                              Evidence: "{q.evidenceFromText}"
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleComprehensionCheck}
                  className="py-2.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase border-2 border-slate-900 shadow-comic-sm cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                >
                  CHECK COMPREHENSION & SAVE SCORE
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* MODULE 3: WRITING STUDIO                                 */}
        {/* ======================================================== */}
        {activeModule === "writing" && (
          <div className="space-y-8">
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-white p-6 sm:p-8 shadow-comic space-y-6"
            >
              <div className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <span className="px-2.5 py-0.5 bg-amber-400 text-slate-950 text-[11px] font-black uppercase rounded border border-slate-900 shadow-comic-sm">
                    WRITING WORKSHOP • {chapter.writing.genre}
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 mt-1">
                    {chapter.writing.title}
                  </h2>
                  <p className="text-xs font-bold text-slate-600 mt-1">
                    Prompt: {chapter.writing.prompt}
                  </p>
                </div>
                <BoxAudioButton audioKey={`ch${chapter.id}_m3_intro`} label="Explain Task" />
              </div>

              {/* Color-Coded Model Text Anatomy */}
              <div className="space-y-3">
                <p className="text-xs font-black uppercase tracking-wider text-slate-700">
                  Model Text Anatomy:
                </p>
                <div className="space-y-2">
                  {chapter.writing.modelText.sections.map((sec, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl border-2 border-slate-900 bg-slate-50 shadow-comic-sm space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-white border border-slate-900 text-slate-800">
                          {sec.label}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold text-blue-700">
                            {sec.notes}
                          </span>
                          <BoxAudioButton audioKey={`ch${chapter.id}_wsec_${idx}`} compact />
                        </div>
                      </div>
                      <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                        {sec.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Guided Draft Pad & Self-Editing Checklist */}
              <div className="pt-4 border-t-2 border-slate-900 grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 space-y-3">
                  <label className="text-xs font-black uppercase text-slate-800">
                    Your Composition Draft:
                  </label>
                  <textarea
                    rows={6}
                    value={studentDraft}
                    onChange={(e) => setStudentDraft(e.target.value)}
                    placeholder="Start drafting your response here! Use sentence connectors (because, although, however) to connect your thoughts..."
                    className="w-full p-4 rounded-2xl border-2 border-slate-900 bg-white font-medium text-xs leading-relaxed placeholder:text-slate-400 shadow-comic-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        onAskTeacher({
                          chapterId: chapter.id,
                          module: "writing",
                          excerpt: studentDraft || undefined,
                        })
                      }
                      className="py-2 px-4 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-black text-xs border-2 border-slate-900 shadow-comic-sm inline-flex items-center gap-1.5 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Ask Teacher Siti to Review Draft</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-4 p-4 rounded-2xl bg-amber-50 border-2 border-slate-900 shadow-comic-sm space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-black uppercase text-slate-900">
                      Self-Editing Checklist:
                    </p>
                    <BoxAudioButton audioKey={`ch${chapter.id}_m3_checklist`} compact />
                  </div>
                  <div className="space-y-2">
                    {chapter.writing.guidedDraft.editingChecklist.map((item, idx) => (
                      <label
                        key={idx}
                        className="flex items-start gap-2 text-xs font-semibold text-slate-800 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={!!checkedItems[idx]}
                          onChange={(e) =>
                            setCheckedItems((prev) => ({
                              ...prev,
                              [idx]: e.target.checked,
                            }))
                          }
                          className="mt-0.5 rounded border-slate-900 text-blue-600 focus:ring-blue-500"
                        />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* MODULE 4: GRAMMAR POWER LAB                              */}
        {/* ======================================================== */}
        {activeModule === "grammar" && (
          <div className="space-y-8">
            {/* Visual Header featuring COMIC_GRAMMAR_LAB */}
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-white shadow-comic overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                <div className="lg:col-span-5 h-56 lg:h-72 overflow-hidden border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-slate-900 bg-slate-900">
                  <img
                    src={COMIC_GRAMMAR_LAB}
                    alt="Superhero Grammar Lab Scene"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-8 space-y-3 bg-purple-50/70">
                  <span className="px-2.5 py-1 bg-purple-600 text-white font-black text-xs uppercase rounded border-2 border-slate-900 shadow-comic-sm inline-block">
                    MODULE 4 • SYNTAX SUPERPOWERS
                  </span>
                  <h2 className="text-2xl font-black text-slate-900">
                    {chapter.grammar.title}
                  </h2>
                  <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                    {chapter.grammar.overview}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <BoxAudioButton audioKey={`ch${chapter.id}_m4_intro`} label="Explain Topic" />
                    <button
                      type="button"
                      onClick={() =>
                        onAskTeacher({
                          chapterId: chapter.id,
                          module: "grammar",
                        })
                      }
                      className="py-2 px-4 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-black text-xs border-2 border-slate-900 shadow-comic-sm inline-flex items-center gap-1.5 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Ask Teacher Siti to Explain Rules</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Syntax Transformer Widget (Sentence Synthesizer 5000) */}
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-amber-50 p-6 sm:p-8 shadow-comic space-y-6"
            >
              <div className="flex items-center justify-between gap-3 border-b-2 border-slate-900 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-yellow-400 text-slate-950 font-black text-[11px] uppercase rounded border border-slate-900 shadow-comic-sm">
                    INTERACTIVE LAB
                  </span>
                  <h3 className="text-lg font-black text-slate-900">
                    Sentence Synthesizer 5000: {chapter.grammar.syntaxTransformer.label}
                  </h3>
                </div>
                <BoxAudioButton audioKey={`ch${chapter.id}_m4_synth`} label="Explain Lab" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Column 1: Subject */}
                <div className="space-y-2">
                  <span className="text-xs font-black uppercase text-slate-700">
                    1. Subject / Pelaku
                  </span>
                  <div className="space-y-1.5">
                    {chapter.grammar.syntaxTransformer.subjectOptions.map((sub) => (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => setSelectedSubject(sub)}
                        className={`w-full text-left p-2.5 rounded-xl text-xs font-black border-2 border-slate-900 transition-colors cursor-pointer ${
                          selectedSubject === sub
                            ? "bg-amber-400 text-slate-950 shadow-comic-sm"
                            : "bg-white text-slate-800 hover:bg-slate-100"
                        }`}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Column 2: Verb */}
                <div className="space-y-2">
                  <span className="text-xs font-black uppercase text-slate-700">
                    2. Verb Form / Kata Kerja
                  </span>
                  <div className="space-y-1.5">
                    {chapter.grammar.syntaxTransformer.verbOptions.map((vb) => (
                      <button
                        key={vb}
                        type="button"
                        onClick={() => setSelectedVerb(vb)}
                        className={`w-full text-left p-2.5 rounded-xl text-xs font-black border-2 border-slate-900 transition-colors cursor-pointer ${
                          selectedVerb === vb
                            ? "bg-sky-400 text-slate-950 shadow-comic-sm"
                            : "bg-white text-slate-800 hover:bg-slate-100"
                        }`}
                      >
                        {vb}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Column 3: Modifier */}
                <div className="space-y-2">
                  <span className="text-xs font-black uppercase text-slate-700">
                    3. Modifier / Pelengkap
                  </span>
                  <div className="space-y-1.5">
                    {chapter.grammar.syntaxTransformer.modifierOptions.map((mod) => (
                      <button
                        key={mod}
                        type="button"
                        onClick={() => setSelectedModifier(mod)}
                        className={`w-full text-left p-2.5 rounded-xl text-xs font-black border-2 border-slate-900 transition-colors cursor-pointer ${
                          selectedModifier === mod
                            ? "bg-emerald-400 text-slate-950 shadow-comic-sm"
                            : "bg-white text-slate-800 hover:bg-slate-100"
                        }`}
                      >
                        {mod}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Synthesizer Live Output */}
              <div className="p-5 rounded-2xl bg-white border-2 border-slate-900 shadow-comic space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-slate-500">
                    Generated Sentence Result:
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase border border-slate-900 ${
                      syntaxResult.isCorrect
                        ? "bg-emerald-400 text-slate-950"
                        : "bg-rose-400 text-slate-950"
                    }`}
                  >
                    {syntaxResult.isCorrect ? "CORRECT SYNTAX" : "ATTENTION NEEDED"}
                  </span>
                </div>
                <p className="text-lg font-black text-slate-900">
                  "{syntaxResult.sentence}"
                </p>
                {showBm && (
                  <p className="text-xs font-semibold text-slate-600">
                    🇲🇾 Maksud: <em>{syntaxResult.malayTranslation}</em>
                  </p>
                )}
                <p className="text-xs font-bold text-blue-700 mt-1">
                  💡 Note: {syntaxResult.grammarNote}
                </p>
              </div>
            </div>

            {/* Grammar Formula Rules */}
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-white p-6 sm:p-8 shadow-comic space-y-4"
            >
              <h3 className="text-lg font-black text-slate-900 border-b-2 border-slate-900 pb-3">
                Core Grammar Formulas ({chapter.grammar.rules.length} Rules)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chapter.grammar.rules.map((rule) => (
                  <div
                    key={rule.id}
                    className="p-4 rounded-2xl border-2 border-slate-900 bg-slate-50 shadow-comic-sm space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-purple-700 uppercase">
                        {rule.ruleTitle}
                      </span>
                      <BoxAudioButton audioKey={`ch${chapter.id}_grule_${rule.id}`} compact />
                    </div>
                    <div className="p-2.5 rounded-xl bg-purple-100 border border-slate-900 font-mono text-xs font-black text-slate-900">
                      Formula: {rule.formula}
                    </div>
                    <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                      {rule.explanation}
                    </p>
                    {showBm && (
                      <p className="text-xs text-slate-500 font-bold">
                        🇲🇾 Petua: {rule.malayTip}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Graded Grammar Quiz */}
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-white p-6 sm:p-8 shadow-comic space-y-6"
            >
              <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3">
                <span className="px-2.5 py-0.5 bg-yellow-400 text-slate-950 text-[11px] font-black uppercase rounded border border-slate-900">
                  PRACTICE QUIZ
                </span>
                <h3 className="text-lg font-black text-slate-900">
                  Grammar Discovery Quiz
                </h3>
              </div>

              <div className="space-y-4">
                {chapter.grammar.exercises.map((item, idx) => {
                  const chosen = grammarAnswers[item.id];
                  const isCorrect = chosen === item.correctAnswer;

                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-900 shadow-comic-sm space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-black text-slate-900">
                          {idx + 1}. {item.prompt}
                        </p>
                        <BoxAudioButton audioKey={`ch${chapter.id}_gex_${item.id}`} compact />
                      </div>

                      {item.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {item.options.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setGrammarAnswers((prev) => ({
                                  ...prev,
                                  [item.id]: opt,
                                }))
                              }
                              className={`p-2.5 rounded-xl border text-xs font-bold text-left transition-colors cursor-pointer ${
                                chosen === opt
                                  ? "bg-amber-300 border-slate-900 text-slate-950 font-black"
                                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}

                      {showGrammarResults && (
                        <div
                          className={`p-3 rounded-xl border text-xs font-bold flex items-start gap-2 ${
                            isCorrect
                              ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                              : "bg-rose-50 border-rose-500 text-rose-800"
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                          )}
                          <p>{item.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleGrammarCheck}
                  className="py-2.5 px-6 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xs uppercase border-2 border-slate-900 shadow-comic-sm cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                >
                  CHECK GRAMMAR & RECORD MASTERY
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* MODULE 5: ACTION-ORIENTED PROJECT                        */}
        {/* ======================================================== */}
        {activeModule === "action_task" && (
          <div className="space-y-8">
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-white p-6 sm:p-8 shadow-comic space-y-6"
            >
              <div className="border-b-2 border-slate-900 pb-4">
                <span className="px-2.5 py-0.5 bg-rose-500 text-white text-[11px] font-black uppercase rounded border border-slate-900 shadow-comic-sm">
                  MISSION DOSSIER • {chapter.actionTask.taskType.toUpperCase()}
                </span>
                <h2 className="text-2xl font-black text-slate-900 mt-1">
                  {chapter.actionTask.title}
                </h2>
                <p className="text-xs font-bold text-slate-600 mt-1">
                  Context: {chapter.actionTask.themeContext}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 border-2 border-slate-900 shadow-comic-sm space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black uppercase text-slate-900">
                    Mission Briefing:
                  </span>
                  <BoxAudioButton audioKey={`ch${chapter.id}_m5_brief`} label="Listen Briefing" />
                </div>
                <p className="text-sm font-bold text-slate-800 leading-relaxed">
                  {chapter.actionTask.instruction}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-700">
                      Action Steps:
                    </h3>
                    <BoxAudioButton audioKey={`ch${chapter.id}_m5_steps`} compact />
                  </div>
                  <div className="space-y-2">
                    {chapter.actionTask.steps.map((st, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border-2 border-slate-900 bg-slate-50 shadow-comic-sm flex items-start gap-3"
                      >
                        <span className="w-6 h-6 rounded-lg bg-amber-400 border border-slate-900 font-black text-xs text-slate-950 flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <p className="text-xs font-bold text-slate-800 pt-0.5">
                          {st}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-700">
                      Project Rubric & Presentation Checklist:
                    </h3>
                    <BoxAudioButton audioKey={`ch${chapter.id}_m5_rubric`} compact />
                  </div>
                  <div className="space-y-2">
                    {chapter.actionTask.checklist.map((chk, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border-2 border-slate-900 bg-emerald-50/70 shadow-comic-sm flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <p className="text-xs font-bold text-slate-800">
                          {chk}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t-2 border-slate-900 flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    onAskTeacher({
                      chapterId: chapter.id,
                      module: "action_task",
                    })
                  }
                  className="py-2.5 px-6 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-black text-xs uppercase border-2 border-slate-900 shadow-comic-sm inline-flex items-center gap-2 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Ask Teacher Siti for Project Feedback</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
