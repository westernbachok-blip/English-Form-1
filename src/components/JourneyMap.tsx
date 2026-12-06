import { useState } from "react";
import { ALL_CHAPTERS } from "../data/lessons";
import { THEMES } from "../data/themes";
import type { ChapterProgress, ThemeId, LessonModuleType } from "../types/lesson";
import {
  BookOpen,
  Headphones,
  FileText,
  Sparkles,
  ArrowRight,
  Search,
  Home,
  Target,
  Star,
  Smile,
} from "lucide-react";
import { BoxAudioButton } from "./BoxAudioButton";

interface JourneyMapProps {
  currentChapterId: number;
  progressMap: Record<number, ChapterProgress>;
  onSelectChapter: (chapterId: number, module?: LessonModuleType) => void;
  onGoHome: () => void;
  onOpenStudio: () => void;
}

const THEME_COMIC_STYLES: Record<
  ThemeId,
  {
    headerBg: string;
    stampBg: string;
    accentText: string;
    buttonBg: string;
  }
> = {
  people_culture: {
    headerBg: "bg-amber-300",
    stampBg: "bg-rose-500 text-white",
    accentText: "text-amber-800",
    buttonBg: "bg-amber-400 hover:bg-amber-500 text-slate-950",
  },
  science_tech: {
    headerBg: "bg-sky-300",
    stampBg: "bg-indigo-600 text-white",
    accentText: "text-sky-800",
    buttonBg: "bg-sky-400 hover:bg-sky-500 text-slate-950",
  },
  health_env: {
    headerBg: "bg-emerald-300",
    stampBg: "bg-teal-700 text-white",
    accentText: "text-emerald-800",
    buttonBg: "bg-emerald-400 hover:bg-emerald-500 text-slate-950",
  },
  consumerism_finance: {
    headerBg: "bg-violet-300",
    stampBg: "bg-fuchsia-600 text-white",
    accentText: "text-violet-800",
    buttonBg: "bg-violet-400 hover:bg-violet-500 text-slate-950",
  },
};

export function JourneyMap({
  currentChapterId,
  progressMap,
  onSelectChapter,
  onGoHome,
  onOpenStudio,
}: JourneyMapProps) {
  const [selectedTheme, setSelectedTheme] = useState<ThemeId | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredChapters = ALL_CHAPTERS.filter((chapter) => {
    const matchesTheme =
      selectedTheme === "all" || chapter.theme === selectedTheme;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      chapter.title.toLowerCase().includes(query) ||
      chapter.subtitle.toLowerCase().includes(query) ||
      chapter.grammar.title.toLowerCase().includes(query) ||
      chapter.reading.title.toLowerCase().includes(query);

    return matchesTheme && matchesQuery;
  });

  const totalStarsEarned = ALL_CHAPTERS.reduce(
    (sum, c) => sum + (progressMap[c.id]?.stars ?? 0),
    0
  );

  return (
    <div className="min-h-screen bg-transparent text-slate-900 pb-24 comic-halftone-light">
      {/* Table of Contents Header */}
      <section className="bg-white/75 backdrop-blur-md border-b-[3px] border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Top Navigation Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onGoHome}
                className="p-2.5 rounded-xl bg-amber-300 hover:bg-amber-400 border-2 border-slate-900 shadow-comic-sm text-slate-950 transition-transform cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                title="Return to Home"
              >
                <Home className="w-5 h-5" />
              </button>
              <div>
                <p className="text-xs font-extrabold text-rose-600 uppercase tracking-wider">
                  Graphic Novel Anthology · KSSM Form 1
                </p>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Table of Contents
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenStudio}
              className="py-2.5 px-4 rounded-xl bg-sky-300 hover:bg-sky-400 border-2 border-slate-900 shadow-comic-sm text-xs font-black text-slate-950 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-transform active:translate-x-0.5 active:translate-y-0.5"
            >
              <Headphones className="w-4 h-4" />
              <span>Pronunciation Studio</span>
            </button>
          </div>

          {/* Cheerful Comic Episode Guide Banner (No Boxes) */}
          <div
            data-lesson-box="true"
            className="relative rounded-3xl border-[3px] border-slate-900 bg-gradient-to-r from-amber-200 via-yellow-100 to-sky-200 p-6 sm:p-8 shadow-comic overflow-hidden"
          >
            <div className="absolute inset-0 comic-halftone-yellow opacity-60 pointer-events-none" />
            <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 -rotate-1 bg-rose-500 text-white px-3 py-1 rounded-lg border-2 border-slate-900 shadow-comic-sm text-xs font-black uppercase tracking-wide">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>16 Action-Packed Chapters!</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 leading-tight text-balance">
                  Pick a Chapter &amp; Start Your English Adventure!
                </h2>
                <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                  Each issue packs 5 fun missions—Dialogue &amp; Speaking, Reading Quest, Writing Studio, Grammar Superpowers, and an Action Project.
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs font-extrabold text-slate-800 tabular-nums">
                  <span className="inline-flex items-center gap-1 text-amber-800">
                    <Star className="w-4 h-4 fill-amber-400 text-slate-900" />
                    {totalStarsEarned} / 48 Stars Collected
                  </span>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                  <span>16 Units</span>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                  <span>5 Interactive Modules Each</span>
                  <BoxAudioButton audioKey="toc_episode_guide" label="Listen Guide" />
                </div>
              </div>

              {/* Cheerful Custom Comic Starburst Emblem (SVG, no boxy cards) */}
              <div className="hidden md:flex items-center justify-center shrink-0 pr-2">
                <svg
                  width="150"
                  height="150"
                  viewBox="0 0 150 150"
                  fill="none"
                  aria-hidden="true"
                  className="drop-shadow-[4px_4px_0px_#0F172A] rotate-3"
                >
                  <path
                    d="M75 6L91 34L122 22L115 54L145 69L120 91L134 121L101 118L92 146L69 124L40 139L44 106L12 101L31 74L10 47L42 46L41 14L68 31L75 6Z"
                    fill="#FACC15"
                    stroke="#0F172A"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  <circle cx="75" cy="76" r="36" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
                  <text
                    x="75"
                    y="72"
                    textAnchor="middle"
                    fill="#0F172A"
                    fontSize="22"
                    fontWeight="900"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    16
                  </text>
                  <text
                    x="75"
                    y="92"
                    textAnchor="middle"
                    fill="#E11D48"
                    fontSize="11"
                    fontWeight="900"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    ISSUES!
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Search & Wrapping Theme Filter Tabs (Zero Horizontal Scrollbar) */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedTheme("all")}
                className={`px-3.5 py-2 rounded-xl text-xs font-black whitespace-nowrap border-2 border-slate-900 transition-transform cursor-pointer ${
                  selectedTheme === "all"
                    ? "bg-slate-900 text-white shadow-comic-sm -translate-y-0.5"
                    : "bg-white text-slate-800 hover:bg-amber-100"
                }`}
              >
                All 16 Chapters
              </button>

              {(Object.keys(THEMES) as ThemeId[]).map((themeKey) => {
                const theme = THEMES[themeKey];
                const isActive = selectedTheme === themeKey;
                const style = THEME_COMIC_STYLES[themeKey];

                return (
                  <button
                    key={themeKey}
                    type="button"
                    onClick={() => setSelectedTheme(themeKey)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-black whitespace-nowrap border-2 border-slate-900 transition-transform cursor-pointer ${
                      isActive
                        ? `${style.headerBg} text-slate-950 shadow-comic-sm -translate-y-0.5`
                        : "bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {theme.title}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search chapter, grammar, topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border-2 border-slate-900 text-xs font-bold placeholder:text-slate-400 shadow-comic-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Cheerful Comic Chapters Grid (Clean, Zero Nested Boxes) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        {filteredChapters.length === 0 ? (
          <div className="rounded-3xl border-[3px] border-slate-900 bg-white p-10 text-center shadow-comic space-y-3">
            <Smile className="w-10 h-10 text-amber-500 mx-auto" />
            <h2 className="text-lg font-black text-slate-900">
              No matching chapters found!
            </h2>
            <p className="text-xs font-semibold text-slate-600">
              Try a different keyword or reset the theme filter to see all 16 episodes.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedTheme("all");
                setSearchQuery("");
              }}
              className="px-4 py-2 rounded-xl bg-amber-300 hover:bg-amber-400 border-2 border-slate-900 shadow-comic-sm text-xs font-black text-slate-950 cursor-pointer"
            >
              Show All 16 Chapters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filteredChapters.map((chapter) => {
              const theme = THEMES[chapter.theme];
              const comicTheme = THEME_COMIC_STYLES[chapter.theme];
              const prog = progressMap[chapter.id];
              const stars = prog?.stars ?? 0;
              const isCurrent = chapter.id === currentChapterId;

              return (
                <article
                  key={chapter.id}
                  data-lesson-box="true"
                  className={`rounded-3xl border-[3px] border-slate-900 bg-white shadow-comic overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-1 ${
                    isCurrent ? "ring-4 ring-amber-400" : ""
                  }`}
                >
                  <div>
                    {/* Cheerful Comic Strip Top Header */}
                    <div
                      className={`${comicTheme.headerBg} border-b-[3px] border-slate-900 px-5 py-3.5 flex items-center justify-between gap-3 comic-halftone-light`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`${comicTheme.stampBg} px-2.5 py-1 rounded-lg border-2 border-slate-900 shadow-comic-sm text-xs font-black tracking-wide -rotate-2 shrink-0 tabular-nums`}
                        >
                          #{String(chapter.id).padStart(2, "0")}
                        </span>
                        <p className="text-xs font-black text-slate-900 truncate">
                          {theme.title} <span aria-hidden="true">·</span>{" "}
                          <span className="font-bold opacity-80">{chapter.pageRange}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="flex items-center gap-1" aria-label={`${stars} of 3 stars earned`}>
                          {[1, 2, 3].map((s) => (
                            <Star
                              key={s}
                              className={`w-4 h-4 ${
                                s <= stars
                                  ? "fill-yellow-300 text-slate-900"
                                  : "fill-white/60 text-slate-700/40"
                              }`}
                            />
                          ))}
                        </div>
                        <BoxAudioButton audioKey={`ch${chapter.id}_overview`} compact />
                      </div>
                    </div>

                    {/* Clean Unboxed Chapter Body */}
                    <div className="p-5 sm:p-6 space-y-4">
                      <div className="space-y-1">
                        <h2 className="text-xl font-black text-slate-950 leading-snug">
                          {chapter.title}
                        </h2>
                        <p className={`text-xs font-extrabold ${comicTheme.accentText}`}>
                          {chapter.subtitle}
                        </p>
                        <p className="text-xs sm:text-[13px] text-slate-600 font-medium leading-relaxed line-clamp-2 pt-1">
                          {chapter.summary}
                        </p>
                      </div>

                      {/* Unboxed Quick-Jump Module Links */}
                      <div className="pt-3 border-t-2 border-dashed border-slate-200 space-y-2">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-extrabold">
                          <button
                            type="button"
                            onClick={() => onSelectChapter(chapter.id, "listen_speak")}
                            className="inline-flex items-center gap-1.5 text-sky-700 hover:text-sky-950 hover:underline cursor-pointer whitespace-nowrap"
                          >
                            <Headphones className="w-3.5 h-3.5" />
                            <span>1. Speak</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onSelectChapter(chapter.id, "reading")}
                            className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-950 hover:underline cursor-pointer whitespace-nowrap"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>2. Read</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onSelectChapter(chapter.id, "writing")}
                            className="inline-flex items-center gap-1.5 text-amber-700 hover:text-amber-950 hover:underline cursor-pointer whitespace-nowrap"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>3. Write</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onSelectChapter(chapter.id, "grammar")}
                            className="inline-flex items-center gap-1.5 text-purple-700 hover:text-purple-950 hover:underline cursor-pointer whitespace-nowrap"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>4. Grammar</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onSelectChapter(chapter.id, "action_task")}
                            className="inline-flex items-center gap-1.5 text-rose-700 hover:text-rose-950 hover:underline cursor-pointer whitespace-nowrap"
                          >
                            <Target className="w-3.5 h-3.5" />
                            <span>5. Project</span>
                          </button>
                        </div>

                        <p className="text-[11px] font-semibold text-slate-500 truncate">
                          Focus: {chapter.grammar.title} · Project: {chapter.actionTask.taskType}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Cheerful Comic Action Footer */}
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                    <button
                      type="button"
                      onClick={() => onSelectChapter(chapter.id, "listen_speak")}
                      className={`w-full py-3 px-4 rounded-2xl ${comicTheme.buttonBg} font-black text-xs uppercase tracking-wider border-2 border-slate-900 shadow-comic-sm flex items-center justify-center gap-2 cursor-pointer transition-transform active:translate-x-0.5 active:translate-y-0.5`}
                    >
                      <span>Start Chapter {chapter.id}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
