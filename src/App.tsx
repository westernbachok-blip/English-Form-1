import { useEffect, useState } from "react";
import { ALL_CHAPTERS } from "./data/lessons";
import type { ChapterProgress, LessonModuleType } from "./types/lesson";
import type { TeacherPart } from "./data/teacherScope";
import { TopBar, type AppView } from "./components/TopBar";
import { HomeMenu } from "./components/HomeMenu";
import { JourneyMap } from "./components/JourneyMap";
import { LessonTemplate } from "./components/LessonTemplate";
import { RecitationStudio } from "./components/RecitationStudio";
import { ProgressView } from "./components/ProgressView";
import { FloatingUstazahAgent } from "./components/FloatingUstazahAgent";
import { ButtonEffectsLayer } from "./components/ButtonEffectsLayer";
import { LivelyCompanions } from "./components/LivelyCompanions";
import type { UstazahNavigationTarget } from "./hooks/useUstazahAgent";

const STORAGE_KEY = "kssm_form1_english_progress_v1";

function loadInitialProgress(): Record<number, ChapterProgress> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Record<number, ChapterProgress>;
  } catch {
    // ignore storage read error
  }
  return {};
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>("home");
  const [currentChapterId, setCurrentChapterId] = useState<number>(1);
  const [activeModule, setActiveModule] = useState<LessonModuleType>("listen_speak");

  // Floating Teacher Sarah AI Coach state
  const [isTeacherOpen, setIsTeacherOpen] = useState<boolean>(false);
  const [teacherChapterId, setTeacherChapterId] = useState<number>(1);
  const [teacherPart, setTeacherPart] = useState<TeacherPart>("listen_speak");
  const [teacherExcerpt, setTeacherExcerpt] = useState<string | null>(null);

  // Bahasa Melayu translation helper toggle for Form 1 learners
  const [showBm, setShowBm] = useState<boolean>(true);
  const [progressMap, setProgressMap] = useState<Record<number, ChapterProgress>>(
    loadInitialProgress
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // ignore storage write error
    }
  }, [progressMap]);

  const currentChapter =
    ALL_CHAPTERS.find((c) => c.id === currentChapterId) ?? ALL_CHAPTERS[0];
  const teacherChapter =
    ALL_CHAPTERS.find((c) => c.id === teacherChapterId) ?? currentChapter;

  const openChapterAtModule = (chapterId: number, module: LessonModuleType) => {
    setCurrentChapterId(chapterId);
    setActiveModule(module);
    setTeacherChapterId(chapterId);
    setTeacherPart(module);
    setTeacherExcerpt(null);
    setActiveView("lesson");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectChapter = (chapterId: number, module?: LessonModuleType) => {
    openChapterAtModule(chapterId, module ?? "listen_speak");
  };

  const handleChangeModule = (module: LessonModuleType) => {
    setActiveModule(module);
    setTeacherChapterId(currentChapterId);
    setTeacherPart(module);
    setTeacherExcerpt(null);
  };

  const handleAskTeacher = (opts?: {
    chapterId?: number;
    module?: TeacherPart;
    excerpt?: string;
  }) => {
    if (opts?.chapterId !== undefined) {
      setTeacherChapterId(opts.chapterId);
    } else {
      setTeacherChapterId(currentChapterId);
    }

    if (opts?.module !== undefined) {
      setTeacherPart(opts.module);
    } else if (activeView === "lesson") {
      setTeacherPart(activeModule);
    } else {
      setTeacherPart("all");
    }

    setTeacherExcerpt(opts?.excerpt ?? null);
    setIsTeacherOpen(true);
  };

  const handleTeacherNavigate = (target: UstazahNavigationTarget) => {
    const nextChapterId = target.lessonId ?? currentChapterId;
    const nextModule: LessonModuleType =
      (target.part as LessonModuleType) ?? "listen_speak";

    openChapterAtModule(nextChapterId, nextModule);
  };

  const handleRecordScore = (chapterId: number, pct: number) => {
    const stars: 0 | 1 | 2 | 3 =
      pct >= 90 ? 3 : pct >= 65 ? 2 : pct >= 35 ? 1 : 0;

    setProgressMap((prev) => {
      const existing = prev[chapterId];
      const bestScorePct = Math.max(existing?.bestScorePct ?? 0, pct);
      const bestStars = Math.max(existing?.stars ?? 0, stars) as 0 | 1 | 2 | 3;
      return {
        ...prev,
        [chapterId]: {
          completedModules: {
            listen_speak: true,
            reading: true,
            writing: true,
            grammar: true,
            action_task: true,
          },
          bestScorePct,
          stars: bestStars,
        },
      };
    });
  };

  return (
    <div className="min-h-screen soft-pastel-canvas text-slate-900 flex flex-col font-sans relative">
      {/* 3-Zone Clean Header */}
      <TopBar
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onOpenTeacher={() => setIsTeacherOpen(true)}
      />

      <div className="flex-1 relative z-10">
        {activeView === "home" && (
          <HomeMenu
            currentChapterId={currentChapterId}
            progressMap={progressMap}
            showBm={showBm}
            onToggleBm={() => setShowBm((v) => !v)}
            onOpenSyllabus={() => {
              setActiveView("map");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenGrammar={() => openChapterAtModule(currentChapterId, "grammar")}
            onOpenProgress={() => {
              setActiveView("progress");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenStudio={() => {
              setActiveView("recite");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onStartChapter={() => openChapterAtModule(currentChapterId, activeModule)}
            onOpenTeacher={() => setIsTeacherOpen(true)}
          />
        )}

        {activeView === "map" && (
          <JourneyMap
            currentChapterId={currentChapterId}
            progressMap={progressMap}
            onSelectChapter={handleSelectChapter}
            onGoHome={() => {
              setActiveView("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenStudio={() => {
              setActiveView("recite");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {activeView === "lesson" && (
          <LessonTemplate
            chapter={currentChapter}
            activeModule={activeModule}
            onChangeModule={handleChangeModule}
            showBm={showBm}
            onToggleBm={() => setShowBm((v) => !v)}
            onSelectChapter={(id) => handleSelectChapter(id, "listen_speak")}
            onGoHome={() => {
              setActiveView("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenMap={() => {
              setActiveView("map");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onAskTeacher={handleAskTeacher}
            onRecordScore={handleRecordScore}
          />
        )}

        {activeView === "recite" && (
          <RecitationStudio
            chapter={currentChapter}
            onSelectChapter={(id) => {
              setCurrentChapterId(id);
              setTeacherChapterId(id);
            }}
            onNavigate={(view) => {
              setActiveView(view);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {activeView === "progress" && (
          <ProgressView
            currentChapterId={currentChapterId}
            showBm={showBm}
            progressMap={progressMap}
            onSelectChapter={handleSelectChapter}
            onGoHome={() => {
              setActiveView("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenSyllabus={() => {
              setActiveView("map");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenTeacher={() => setIsTeacherOpen(true)}
          />
        )}
      </div>

      {/* Floating Teacher Sarah Agent Drawer and Dock */}
      <FloatingUstazahAgent
        activeView={activeView}
        isOpen={isTeacherOpen}
        onToggleOpen={() => setIsTeacherOpen((v) => !v)}
        onClose={() => setIsTeacherOpen(false)}
        chapter={teacherChapter}
        module={teacherPart}
        focusedExcerpt={teacherExcerpt}
        onChangeChapter={(id) => {
          setCurrentChapterId(id);
          setTeacherChapterId(id);
          setTeacherExcerpt(null);
        }}
        onChangeModule={(m) => {
          setTeacherPart(m);
          if (m !== "all") {
            setActiveModule(m);
          }
          setTeacherExcerpt(null);
        }}
        onClearExcerpt={() => setTeacherExcerpt(null)}
        onNavigate={handleTeacherNavigate}
      />

      <LivelyCompanions />
      <ButtonEffectsLayer />
    </div>
  );
}
