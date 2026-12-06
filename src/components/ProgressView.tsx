import { useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Filter,
  Headphones,
  Home,
  Info,
  List,
  Sparkles,
  Star,
  Users,
  Cpu,
  HeartPulse,
  Wallet,
  X,
  FileText,
} from "lucide-react";
import { ALL_CHAPTERS } from "../data/lessons";
import { THEMES } from "../data/themes";
import type { ChapterProgress, ThemeId, LessonModuleType } from "../types/lesson";
import { BoxAudioButton } from "./BoxAudioButton";

interface ProgressViewProps {
  currentChapterId: number;
  showBm: boolean;
  progressMap: Record<number, ChapterProgress>;
  onSelectChapter: (chapterId: number, module?: LessonModuleType) => void;
  onGoHome: () => void;
  onOpenSyllabus: () => void;
  onOpenTeacher?: () => void;
}

type ProgressFilter = "all" | "in_progress" | "mastered";

export function ProgressView({
  currentChapterId,
  showBm,
  progressMap,
  onSelectChapter,
  onGoHome,
  onOpenSyllabus,
  onOpenTeacher,
}: ProgressViewProps) {
  const [filterMode, setFilterMode] = useState<ProgressFilter>("all");
  const [selectedTheme, setSelectedTheme] = useState<ThemeId | "all">("all");
  const [showInfoModal, setShowInfoModal] = useState(false);

  const totalChapters = ALL_CHAPTERS.length;
  const maxStars = totalChapters * 3;

  const totalStars = ALL_CHAPTERS.reduce(
    (sum, c) => sum + (progressMap[c.id]?.stars ?? 0),
    0
  );

  const completedCount = ALL_CHAPTERS.filter((c) => {
    const p = progressMap[c.id];
    return p?.stars && p.stars > 0;
  }).length;

  const completionPct = Math.round((completedCount / totalChapters) * 100);

  const visibleChapters = ALL_CHAPTERS.filter((c) => {
    const p = progressMap[c.id];
    const stars = p?.stars ?? 0;
    const matchesTheme =
      selectedTheme === "all" || c.theme === selectedTheme;

    if (!matchesTheme) return false;
    if (filterMode === "in_progress") return (p?.bestScorePct ?? 0) > 0 || stars > 0;
    if (filterMode === "mastered") return stars >= 2;
    return true;
  });

  return (
    <div className="min-h-screen bg-transparent text-slate-900 pb-24 comic-halftone-light">
      {/* Top Header Navigation */}
      <header className="bg-white/85 border-b-2 border-slate-900 sticky top-0 z-20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onGoHome}
              className="p-2 rounded-xl bg-amber-300 hover:bg-amber-400 border-2 border-slate-900 shadow-comic-sm text-slate-950 transition-transform cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
              title="Return to Main Page"
            >
              <Home className="w-5 h-5" />
            </button>
            <div>
              <span className="px-2 py-0.5 bg-yellow-400 text-slate-950 text-[10px] font-black uppercase rounded border border-slate-900 shadow-comic-sm">
                ACHIEVEMENTS
              </span>
              <h1 className="text-base sm:text-lg font-black text-slate-900">
                My Learning Progress
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowInfoModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-slate-900 bg-white text-xs font-black text-slate-800 shadow-comic-sm hover:bg-slate-50 transition-colors"
            >
              <Info className="w-4 h-4 text-blue-600" />
              <span>Scoring Guide</span>
            </button>

            <button
              type="button"
              onClick={onOpenSyllabus}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black border-2 border-slate-900 shadow-comic-sm transition-colors"
            >
              <List className="w-4 h-4" />
              <span>Table of Contents</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Top Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Chapters Completed */}
          <div
            data-lesson-box="true"
            className="bg-white rounded-3xl border-[3px] border-slate-900 p-5 shadow-comic flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-400 border-2 border-slate-900 shadow-comic-sm text-slate-950 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-black text-slate-500 uppercase tracking-wider">
                  Chapters Mastered
                </p>
                <BoxAudioButton audioKey="progress_mastered" compact />
              </div>
              <p className="text-2xl font-black text-slate-900">
                {completedCount}{" "}
                <span className="text-sm font-bold text-slate-400">
                  / {totalChapters}
                </span>
              </p>
              <p className="text-xs text-slate-500 mt-0.5 font-bold">
                {Math.round((completedCount / totalChapters) * 100)}% of Form 1 syllabus
              </p>
            </div>
          </div>

          {/* Card 2: Star Tallies */}
          <div
            data-lesson-box="true"
            className="bg-white rounded-3xl border-[3px] border-slate-900 p-5 shadow-comic flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-400 border-2 border-slate-900 shadow-comic-sm text-slate-950 flex items-center justify-center shrink-0">
              <Star className="w-6 h-6 fill-slate-950 text-slate-950" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-black text-slate-500 uppercase tracking-wider">
                  Mastery Stars
                </p>
                <BoxAudioButton audioKey="progress_stars" compact />
              </div>
              <p className="text-2xl font-black text-amber-600">
                {totalStars}{" "}
                <span className="text-sm font-bold text-slate-400">
                  / {maxStars}
                </span>
              </p>
              <p className="text-xs text-slate-500 mt-0.5 font-bold">
                Earn up to 3 stars per chapter assessment
              </p>
            </div>
          </div>

          {/* Card 3: Overall Completion */}
          <div
            data-lesson-box="true"
            className="bg-white rounded-3xl border-[3px] border-slate-900 p-5 shadow-comic flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-400 border-2 border-slate-900 shadow-comic-sm text-slate-950 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-black text-slate-500 uppercase tracking-wider">
                  Overall Progress
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black text-blue-600">
                    {completionPct}%
                  </span>
                  <BoxAudioButton audioKey="progress_overall" compact />
                </div>
              </div>
              <div className="h-3 w-full bg-slate-100 border border-slate-900 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(completionPct, 4)}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-1 font-bold">
                {completedCount === totalChapters
                  ? "Congratulations! You have completed all Form 1 units!"
                  : `${totalChapters - completedCount} units remaining`}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Curriculum Theme Breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <h2 className="text-sm font-bold text-slate-900 mb-3">
            Syllabus by Theme (KSSM Pelangi)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {(Object.keys(THEMES) as ThemeId[]).map((themeId) => {
              const meta = THEMES[themeId];
              const themeChapters = ALL_CHAPTERS.filter((c) => c.theme === themeId);
              const themeDone = themeChapters.filter((c) => {
                const p = progressMap[c.id];
                return p?.stars && p.stars > 0;
              }).length;
              const themeStars = themeChapters.reduce(
                (sum, c) => sum + (progressMap[c.id]?.stars ?? 0),
                0
              );

              return (
                <button
                  key={themeId}
                  type="button"
                  onClick={() =>
                    setSelectedTheme((prev) => (prev === themeId ? "all" : themeId))
                  }
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedTheme === themeId
                      ? "border-blue-600 bg-blue-50/50 ring-2 ring-blue-600/20"
                      : "border-slate-200 bg-slate-50/60 hover:bg-slate-100/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${meta.badgeBg} ${meta.badgeBorder} ${meta.badgeText}`}
                    >
                      {meta.title}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                        {themeStars}/12
                      </span>
                      <BoxAudioButton audioKey={`theme_${themeId}`} compact />
                    </div>
                  </div>
                  <p className="text-xs font-bold text-slate-800 line-clamp-1">
                    {meta.titleBm}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                    <span>{themeDone}/4 Chapters</span>
                    <span className="font-semibold">{Math.round((themeDone / 4) * 100)}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 rounded-full mt-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${meta.color}`}
                      style={{ width: `${(themeDone / 4) * 100}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter and Chapter List */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5" />
                Filter:
              </span>
              <div className="inline-flex rounded-xl bg-slate-200/70 p-0.5 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setFilterMode("all")}
                  className={`px-3 py-1 rounded-lg transition-colors ${
                    filterMode === "all"
                      ? "bg-white text-slate-900 shadow-xs font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  All ({ALL_CHAPTERS.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode("in_progress")}
                  className={`px-3 py-1 rounded-lg transition-colors ${
                    filterMode === "in_progress"
                      ? "bg-white text-slate-900 shadow-xs font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Attempted
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode("mastered")}
                  className={`px-3 py-1 rounded-lg transition-colors ${
                    filterMode === "mastered"
                      ? "bg-white text-slate-900 shadow-xs font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Mastered (2+ Stars)
                </button>
              </div>
            </div>

            {selectedTheme !== "all" && (
              <button
                type="button"
                onClick={() => setSelectedTheme("all")}
                className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
              >
                Clear theme filter ({THEMES[selectedTheme].title}) &times;
              </button>
            )}
          </div>

          {/* Chapters Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="divide-y divide-slate-100">
              {visibleChapters.map((chapter) => {
                const p = progressMap[chapter.id];
                const stars = p?.stars ?? 0;
                const bestPct = p?.bestScorePct ?? 0;
                const isCurrent = chapter.id === currentChapterId;
                const themeMeta = THEMES[chapter.theme];

                return (
                  <div
                    key={chapter.id}
                    className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                      isCurrent ? "bg-blue-50/40" : "hover:bg-slate-50/80"
                    }`}
                  >
                    {/* Left: Badge + Title + Subtitle */}
                    <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                      <div
                        className={`w-11 h-11 rounded-2xl ${themeMeta.color} text-white flex flex-col items-center justify-center shrink-0 shadow-xs`}
                      >
                        <span className="text-[10px] font-bold uppercase tracking-widest leading-none">
                          Ch
                        </span>
                        <span className="text-base font-extrabold leading-none mt-0.5">
                          {chapter.id}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${themeMeta.badgeBg} ${themeMeta.badgeBorder} ${themeMeta.badgeText}`}
                          >
                            {themeMeta.title}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            Pages {chapter.pageRange}
                          </span>
                          {isCurrent && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                              Active Unit
                            </span>
                          )}
                        </div>

                        <h3 className="text-sm font-bold text-slate-900 truncate">
                          {chapter.title}
                        </h3>
                        <p className="text-xs text-slate-500 truncate">
                          {chapter.subtitle} • {chapter.grammar.title}
                        </p>
                      </div>
                    </div>

                    {/* Middle: Star rating & Score */}
                    <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0 pl-14 sm:pl-0">
                      <div className="text-left sm:text-right">
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3].map((starNum) => (
                            <Star
                              key={starNum}
                              className={`w-4 h-4 ${
                                starNum <= stars
                                  ? "fill-amber-400 text-amber-500"
                                  : "text-slate-200"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {bestPct > 0 ? (
                            <span className="font-semibold text-emerald-600">
                              Best score: {bestPct}%
                            </span>
                          ) : (
                            <span className="text-slate-400">Not attempted</span>
                          )}
                        </p>
                      </div>

                      {/* Right Action buttons */}
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectChapter(chapter.id, "grammar")}
                          className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors hidden md:inline-flex items-center gap-1"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                          <span>Grammar</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectChapter(chapter.id, "listen_speak")}
                          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-colors inline-flex items-center gap-1"
                        >
                          <span>Open Chapter</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Scoring Guide Modal */}
      {showInfoModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowInfoModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  How Mastery Stars Are Awarded
                </h3>
                <p className="text-xs text-slate-500">
                  KSSM Form 1 English Assessment Criteria
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowInfoModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex items-start gap-2.5">
                <div className="flex items-center gap-0.5 shrink-0 mt-0.5">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                </div>
                <div>
                  <strong className="text-amber-900">3 Stars (90% - 100%)</strong>:
                  Excellent mastery of grammatical rules, reading comprehension, and pronunciation accuracy.
                </div>
              </div>

              <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 flex items-start gap-2.5">
                <div className="flex items-center gap-0.5 shrink-0 mt-0.5">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <Star className="w-4 h-4 text-slate-300" />
                </div>
                <div>
                  <strong className="text-blue-900">2 Stars (65% - 89%)</strong>:
                  Good working competence. Minor grammar or vocabulary gaps to review.
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
                <div className="flex items-center gap-0.5 shrink-0 mt-0.5">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <Star className="w-4 h-4 text-slate-300" />
                  <Star className="w-4 h-4 text-slate-300" />
                </div>
                <div>
                  <strong className="text-slate-900">1 Star (35% - 64%)</strong>:
                  Developing foundation. Ask Teacher Siti for guided practice and explanations.
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowInfoModal(false)}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
