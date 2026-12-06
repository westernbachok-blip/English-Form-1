import { useState } from "react";
import {
  Play,
  BookOpen,
  Sparkles,
  Headphones,
  Award,
  ArrowRight,
  Languages,
  CheckCircle2,
  Info,
  X,
  MessageSquare,
  Zap,
  Star,
  Users,
  Compass,
} from "lucide-react";
import type { ChapterProgress } from "../types/lesson";
import { ALL_CHAPTERS } from "../data/lessons";
import { THEMES } from "../data/themes";
import {
  COMIC_HERO_COVER,
  COMIC_TEEN_DIALOGUE,
  COMIC_GRAMMAR_LAB,
  COMIC_TEACHER_SITI,
} from "../data/comicAssets";
import { BoxAudioButton } from "./BoxAudioButton";

interface HomeMenuProps {
  currentChapterId: number;
  progressMap: Record<number, ChapterProgress>;
  showBm: boolean;
  onToggleBm: () => void;
  onOpenSyllabus: () => void;
  onOpenGrammar: () => void;
  onOpenProgress: () => void;
  onOpenStudio: () => void;
  onStartChapter: () => void;
  onOpenTeacher?: () => void;
}

export function HomeMenu({
  currentChapterId,
  progressMap,
  showBm,
  onToggleBm,
  onOpenSyllabus,
  onOpenGrammar,
  onOpenProgress,
  onOpenStudio,
  onStartChapter,
  onOpenTeacher,
}: HomeMenuProps) {
  const [showInfoModal, setShowInfoModal] = useState(false);

  const currentChapter =
    ALL_CHAPTERS.find((c) => c.id === currentChapterId) ?? ALL_CHAPTERS[0];

  const masteredCount = ALL_CHAPTERS.filter((c) => {
    const p = progressMap[c.id];
    return p?.stars && p.stars > 0;
  }).length;

  const totalStars = ALL_CHAPTERS.reduce(
    (sum, c) => sum + (progressMap[c.id]?.stars ?? 0),
    0
  );

  return (
    <div className="relative min-h-screen bg-transparent text-slate-900 pb-20 comic-halftone-light">
      {/* Top Banner Ticker for 13-Year-Old Students */}
      <div className="bg-amber-400 border-b-2 border-slate-900 py-1.5 px-4 text-center font-black text-xs uppercase tracking-widest text-slate-950 flex items-center justify-center gap-2">
        <span className="bg-red-600 text-white px-2 py-0.5 rounded text-[10px] font-black animate-pulse">
          NEW!
        </span>
        <span>
          ⚡ Official KSSM Form 1 English Adventure Comic • 16 Action-Packed Chapters • Grade 7 / 13-Year-Olds
        </span>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-10">
        {/* HERO SECTION: Dynamic Graphic Novel Cover Style */}
        <section className="relative rounded-3xl border-[3px] border-slate-900 bg-white shadow-comic-lg overflow-hidden">
          {/* Halftone pop background behind split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Column: Graphic Novel Image with Comic Badges */}
            <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[420px] bg-slate-900 overflow-hidden border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-slate-900">
              <img
                src={COMIC_HERO_COVER}
                alt="Form 1 English Adventure Comic Cover with Malaysian secondary school students and Teacher Siti"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

              {/* Pop-art stickers on the cover */}
              <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 bg-red-600 text-white text-xs font-black uppercase tracking-wider rounded-lg border-2 border-slate-900 shadow-comic-sm transform -rotate-2">
                  🔥 FULL 16 CHAPTERS
                </span>
                <span className="px-2.5 py-1 bg-yellow-400 text-slate-900 text-xs font-black uppercase rounded-lg border-2 border-slate-900 shadow-comic-sm transform rotate-1">
                  ⭐ 13 YEARS OLD / FORM 1
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-bold text-yellow-300 uppercase tracking-widest">
                  Textbook Companion • Kementerian Pendidikan Malaysia
                </p>
                <h2 className="text-xl sm:text-2xl font-black drop-shadow-md">
                  English Form 1: The Legend of Learning
                </h2>
              </div>
            </div>

            {/* Right Column: Comic Speech Bubble & Action Portal */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-amber-50/70">
              <div className="space-y-5">
                {/* Comic Speech Bubble from Teacher Siti */}
                <div className="relative p-5 bg-white rounded-2xl border-[3px] border-slate-900 shadow-comic speech-bubble-tail-bottom">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={COMIC_TEACHER_SITI}
                        alt="Teacher Siti avatar"
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-full border-2 border-slate-900 shadow-comic-sm object-cover object-top shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-black text-blue-600 uppercase tracking-wider">
                          Teacher Siti says:
                        </p>
                        <p className="text-sm font-black text-slate-900 truncate">
                          "Welcome to Form 1 English!"
                        </p>
                      </div>
                    </div>
                    <BoxAudioButton audioKey="home_welcome" compact />
                  </div>
                  <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                    Ready to turn English into an adventure? Explore all 16 chapters through exciting comic dialogues, interactive grammar power labs, reading quests, and pronunciation games!
                  </p>
                </div>

                {/* Active Chapter Mission Card */}
                <div
                  data-lesson-box="true"
                  className="p-4 rounded-2xl bg-white border-2 border-slate-900 shadow-comic-sm space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black uppercase text-amber-600 tracking-wide flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
                      Current Mission:
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-300">
                        Pages {currentChapter.pageRange}
                      </span>
                      <BoxAudioButton audioKey={`ch${currentChapter.id}_overview`} compact />
                    </div>
                  </div>
                  <h3 className="text-base font-black text-slate-900">
                    Chapter {currentChapter.id}: {currentChapter.title}
                  </h3>
                  <p className="text-xs text-slate-600 font-medium line-clamp-1">
                    {currentChapter.subtitle} • {currentChapter.grammar.title}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-6">
                <button
                  type="button"
                  onClick={onOpenSyllabus}
                  className="w-full py-3.5 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-base border-[3px] border-slate-900 shadow-comic flex items-center justify-center gap-3 cursor-pointer transition-transform active:translate-x-0.5 active:translate-y-0.5"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>OPEN TABLE OF CONTENTS (16 CHAPTERS)</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={onStartChapter}
                    className="py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs border-2 border-slate-900 shadow-comic-sm flex items-center justify-center gap-1.5 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                  >
                    <Play className="w-4 h-4 fill-slate-900" />
                    <span>START CHAPTER {currentChapter.id}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenTeacher}
                    className="py-2.5 px-3 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-black text-xs border-2 border-slate-900 shadow-comic-sm flex items-center justify-center gap-1.5 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>ASK TEACHER SITI</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 HIGHLY GRAPHICAL FEATURE SPOTLIGHTS (COMIC STYLE) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="px-3 py-1 bg-rose-500 text-white text-xs font-black uppercase rounded-lg border-2 border-slate-900 shadow-comic-sm inline-block mb-1 transform -rotate-1">
                KAPOW! 3 WAYS TO LEARN
              </span>
              <h2 className="text-2xl font-black text-slate-900">
                Interactive Learning Arenas
              </h2>
            </div>
            <button
              type="button"
              onClick={onToggleBm}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 text-xs font-black text-slate-800 shadow-comic-sm transition-transform cursor-pointer"
            >
              <Languages className="w-4 h-4 text-blue-600" />
              <span>BM Helper: {showBm ? "ON (Hidup)" : "OFF"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Arena 1: Dialogue & Pronunciation */}
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-white shadow-comic overflow-hidden flex flex-col justify-between group hover:-translate-y-1 transition-transform"
            >
              <div className="relative h-48 bg-slate-900 overflow-hidden border-b-2 border-slate-900">
                <img
                  src={COMIC_TEEN_DIALOGUE}
                  alt="Malaysian teen dialogue in school courtyard"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-yellow-400 text-slate-950 font-black text-xs rounded-md border-2 border-slate-900 shadow-comic-sm">
                  🎧 SPEAKING & AUDIO
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-black text-slate-900">
                      Teen Dialogue & Pronunciation Studio
                    </h3>
                    <BoxAudioButton audioKey="home_arena_dialogue" compact />
                  </div>
                  <p className="text-xs font-medium text-slate-600 mt-1 leading-relaxed">
                    Practice real Malaysian teen conversations with speech bubble dialogue, microphone transcription, and phonemic contrasts.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenStudio}
                  className="w-full py-2.5 px-4 rounded-xl bg-sky-400 hover:bg-sky-500 text-slate-950 font-black text-xs border-2 border-slate-900 shadow-comic-sm flex items-center justify-center gap-2 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                >
                  <Headphones className="w-4 h-4" />
                  <span>ENTER PRONUNCIATION STUDIO</span>
                </button>
              </div>
            </div>

            {/* Arena 2: Grammar Power Lab */}
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-white shadow-comic overflow-hidden flex flex-col justify-between group hover:-translate-y-1 transition-transform"
            >
              <div className="relative h-48 bg-slate-900 overflow-hidden border-b-2 border-slate-900">
                <img
                  src={COMIC_GRAMMAR_LAB}
                  alt="Comic grammar superhero lab"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-purple-500 text-white font-black text-xs rounded-md border-2 border-slate-900 shadow-comic-sm">
                  ⚡ SYNTAX LAB
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-black text-slate-900">
                      Superhero Grammar Power Lab
                    </h3>
                    <BoxAudioButton audioKey="home_arena_grammar" compact />
                  </div>
                  <p className="text-xs font-medium text-slate-600 mt-1 leading-relaxed">
                    Experiment with the interactive Sentence Synthesizer 5000, mind maps, and discovery quizzes across all 16 units.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenGrammar}
                  className="w-full py-2.5 px-4 rounded-xl bg-purple-400 hover:bg-purple-500 text-slate-950 font-black text-xs border-2 border-slate-900 shadow-comic-sm flex items-center justify-center gap-2 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>LAUNCH GRAMMAR LAB</span>
                </button>
              </div>
            </div>

            {/* Arena 3: Teacher Siti AI Coach */}
            <div
              data-lesson-box="true"
              className="rounded-3xl border-[3px] border-slate-900 bg-white shadow-comic overflow-hidden flex flex-col justify-between group hover:-translate-y-1 transition-transform"
            >
              <div className="relative h-48 bg-slate-900 overflow-hidden border-b-2 border-slate-900">
                <img
                  src={COMIC_TEACHER_SITI}
                  alt="Teacher Siti friendly portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-emerald-500 text-white font-black text-xs rounded-md border-2 border-slate-900 shadow-comic-sm">
                  🤖 AI VOICE COACH
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-black text-slate-900">
                      Teacher Siti Live Companion
                    </h3>
                    <BoxAudioButton audioKey="home_arena_teacher" compact />
                  </div>
                  <p className="text-xs font-medium text-slate-600 mt-1 leading-relaxed">
                    Stuck on a reading word or writing draft? Teacher Siti explains concepts with friendly English and Bahasa Melayu guidance.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenTeacher}
                  className="w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs border-2 border-slate-900 shadow-comic-sm flex items-center justify-center gap-2 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>CHAT & VOICE WITH TEACHER SITI</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4 COMIC THEMES OVERVIEW (THE 16 CHAPTERS ANTHOLOGY) */}
        <section className="p-6 sm:p-8 rounded-3xl border-[3px] border-slate-900 bg-white shadow-comic-lg space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-slate-900 pb-4">
            <div>
              <span className="px-2.5 py-0.5 bg-blue-600 text-white text-[10px] font-black uppercase rounded border border-slate-900">
                KSSM PELANGI CURRICULUM
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                4 Comic Story Arcs (16 Chapters)
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenSyllabus}
              className="inline-flex items-center gap-2 text-sm font-black text-blue-600 hover:text-blue-800 cursor-pointer"
            >
              <span>See Full Table of Contents</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(Object.keys(THEMES) as Array<keyof typeof THEMES>).map((themeKey) => {
              const theme = THEMES[themeKey];
              const themeChapters = ALL_CHAPTERS.filter((c) => c.theme === themeKey);

              return (
                <div
                  key={themeKey}
                  data-lesson-box="true"
                  className="p-4 rounded-2xl border-2 border-slate-900 bg-slate-50 shadow-comic-sm flex flex-col justify-between space-y-3"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded border border-slate-900 bg-white text-slate-900">
                        {themeChapters.length} Issues
                      </span>
                      <BoxAudioButton audioKey={`theme_${themeKey}`} compact />
                    </div>
                    <h3 className="text-sm font-black text-slate-900">
                      {theme.title}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500 mt-0.5">
                      {theme.titleBm}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-slate-200">
                    {themeChapters.map((ch) => (
                      <div
                        key={ch.id}
                        className="text-xs font-bold text-slate-700 flex items-center justify-between"
                      >
                        <span className="truncate">Ch {ch.id}: {ch.title}</span>
                        <span className="text-[10px] text-slate-400 shrink-0 ml-1">p.{ch.pageRange}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={onOpenSyllabus}
                    className="w-full py-1.5 px-3 rounded-lg bg-white hover:bg-slate-200 text-slate-900 text-xs font-black border border-slate-900 shadow-comic-sm transition-transform cursor-pointer"
                  >
                    View Episodes
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROGRESS & BADGES FOOTER BAR */}
        <section className="p-5 sm:p-6 rounded-3xl border-[3px] border-slate-900 bg-amber-300 shadow-comic flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-white border-2 border-slate-900 shadow-comic-sm flex items-center justify-center shrink-0">
              <Award className="w-8 h-8 text-amber-600" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-slate-800">
                Form 1 Mastery Tracker
              </p>
              <h3 className="text-lg font-black text-slate-950">
                {masteredCount} of 16 Chapters Explored • {totalStars} / 48 Stars Collected!
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <BoxAudioButton audioKey="home_progress_bar" label="Explain" />
            <button
              type="button"
              onClick={onOpenProgress}
              className="py-2.5 px-5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-black text-xs border-2 border-slate-900 shadow-comic-sm transition-transform cursor-pointer whitespace-nowrap active:translate-x-0.5 active:translate-y-0.5"
            >
              VIEW FULL PROGRESS & BADGES
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
