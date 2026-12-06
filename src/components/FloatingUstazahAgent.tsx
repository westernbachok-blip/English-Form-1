import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  ChevronDown,
  MessageSquare,
  Mic,
  MicOff,
  PhoneCall,
  PhoneOff,
  Send,
  Square,
  Volume2,
  X,
  Sparkles,
} from "lucide-react";
import { ALL_CHAPTERS } from "../data/lessons";
import {
  TEACHER_PARTS,
  getTeacherStarterPrompts,
  type TeacherPart,
} from "../data/teacherScope";
import type { Chapter } from "../types/lesson";
import {
  useUstazahAgent,
  type UstazahNavigationTarget,
} from "../hooks/useUstazahAgent";
import type { AppView } from "./TopBar";
import { COMIC_TEACHER_SITI } from "../data/comicAssets";

interface FloatingTeacherAgentProps {
  activeView: AppView;
  isOpen: boolean;
  onToggleOpen: () => void;
  onClose: () => void;
  chapter?: Chapter;
  lesson?: Chapter;
  module?: TeacherPart;
  part?: TeacherPart;
  focusedExcerpt: string | null;
  onChangeChapter?: (chapterId: number) => void;
  onChangeLesson?: (lessonId: number) => void;
  onChangeModule?: (module: TeacherPart) => void;
  onChangePart?: (part: TeacherPart) => void;
  onClearExcerpt: () => void;
  onNavigate: (target: UstazahNavigationTarget) => void;
}

export function FloatingUstazahAgent({
  activeView,
  isOpen,
  onToggleOpen,
  onClose,
  chapter,
  lesson,
  module,
  part,
  focusedExcerpt,
  onChangeChapter,
  onChangeLesson,
  onChangeModule,
  onChangePart,
  onClearExcerpt,
  onNavigate,
}: FloatingTeacherAgentProps) {
  const currentChapter = chapter || lesson || ALL_CHAPTERS[0];
  const currentPart = module || part || "all";
  const changeChap = onChangeChapter || onChangeLesson || (() => {});
  const changeMod = onChangeModule || onChangePart || (() => {});

  const agent = useUstazahAgent({
    chapter: currentChapter,
    module: currentPart,
    focusedExcerpt,
    onNavigate,
  });

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      isOpen &&
      (agent.turns.length > 1 || agent.isAskingText || agent.isTranscribingQuestion)
    ) {
      scrollEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [
    isOpen,
    agent.turns.length,
    agent.isAskingText,
    agent.isTranscribingQuestion,
  ]);

  const isLiveActive =
    agent.status === "connected" || agent.status === "connecting";

  const starterPrompts = getTeacherStarterPrompts(currentChapter, currentPart);

  const handleAvatarIconClick = () => {
    if (isLiveActive) {
      agent.setIsMuted(!agent.isMuted);
    } else {
      void agent.connect();
    }
  };

  return (
    <div className="fixed right-4 sm:right-6 bottom-5 z-50 flex flex-col items-end gap-2.5 pointer-events-none">
      {/* Expandable Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Teacher Siti AI Coach Panel"
            className="pointer-events-auto w-[calc(100vw-2rem)] sm:w-[410px] max-h-[min(74vh,600px)] bg-white rounded-2xl border border-slate-300 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-slate-200 bg-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-10 h-10 rounded-full border-2 overflow-hidden flex items-center justify-center shrink-0 transition-shadow duration-200 ${
                    agent.isTutorSpeaking
                      ? "border-amber-400 ring-2 ring-amber-400"
                      : "border-slate-900"
                  }`}
                >
                  <img
                    src={COMIC_TEACHER_SITI}
                    alt="Teacher Siti"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-slate-900 truncate">
                      Teacher Siti
                    </h2>
                    <span className="px-1.5 py-0.2 rounded text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                      Form 1 Coach
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">
                    {agent.avatarStateLabel}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-2.5 h-8 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 inline-flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
              >
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Hide</span>
              </button>
            </div>

            {/* Scope Selectors */}
            <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="min-w-0">
                  <label
                    htmlFor="teacher-chapter-sel"
                    className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1"
                  >
                    Chapter Focus
                  </label>
                  <select
                    id="teacher-chapter-sel"
                    value={currentChapter.id}
                    onChange={(e) => changeChap(Number(e.target.value))}
                    className="w-full h-8 px-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-600 cursor-pointer truncate"
                  >
                    {ALL_CHAPTERS.map((c) => (
                      <option key={c.id} value={c.id}>
                        Ch {c.id}: {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="teacher-module-sel"
                    className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1"
                  >
                    Active Module
                  </label>
                  <select
                    id="teacher-module-sel"
                    value={currentPart}
                    onChange={(e) => changeMod(e.target.value as TeacherPart)}
                    className="w-full h-8 px-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-blue-600 focus:outline-none focus:border-blue-600 cursor-pointer truncate"
                  >
                    {TEACHER_PARTS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.shortLabel}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {focusedExcerpt && (
                <div className="flex items-center justify-between gap-2 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-xs">
                  <span className="text-blue-900 truncate">
                    Focus: "{focusedExcerpt}"
                  </span>
                  <button
                    type="button"
                    onClick={onClearExcerpt}
                    className="text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Chat Transcript Area */}
            <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3 min-h-[200px] max-h-[300px] bg-white">
              {agent.turns.map((turn) => {
                const isTutor = turn.role === "tutor";
                const isPlayingThis = agent.speakingTurnId === turn.id;
                return (
                  <div
                    key={turn.id}
                    className={`flex flex-col ${
                      isTutor ? "items-start" : "items-end"
                    }`}
                  >
                    <div
                      className={`max-w-[90%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                        isTutor
                          ? "bg-slate-100 border border-slate-200 text-slate-900"
                          : "bg-blue-600 text-white"
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{turn.text}</p>
                      {isTutor && (
                        <div className="mt-2 pt-1.5 border-t border-slate-200 flex items-center justify-between gap-2">
                          <span className="text-[11px] text-slate-500 font-medium">
                            Teacher Siti
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              void agent.speakTurnText(turn.id, turn.text)
                            }
                            className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1 cursor-pointer"
                          >
                            {isPlayingThis ? (
                              <>
                                <Square className="w-3 h-3 fill-current" />
                                <span>Stop</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5" />
                                <span>Listen</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {(agent.isAskingText || agent.isTranscribingQuestion) && (
                <div className="text-xs text-slate-500 px-1 italic">
                  {agent.isTranscribingQuestion
                    ? "Transcribing your voice question..."
                    : "Teacher Siti is writing a helpful explanation..."}
                </div>
              )}

              {agent.turns.length <= 1 && !agent.isAskingText && (
                <div className="pt-1 space-y-1.5">
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                    Suggested prompts for this chapter:
                  </p>
                  {starterPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => void agent.sendTextPrompt(prompt)}
                      className="w-full text-left px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/50 text-xs text-slate-800 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {agent.error && (
                <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 flex items-start gap-2">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{agent.error}</span>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Bottom Controls */}
            <div className="px-3.5 py-2.5 border-t border-slate-200 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {!isLiveActive ? (
                    <button
                      type="button"
                      onClick={() => void agent.connect()}
                      className="px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer shadow-xs"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Live Voice Call</span>
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={agent.disconnect}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <PhoneOff className="w-3.5 h-3.5" />
                        <span>End Call</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => agent.setIsMuted(!agent.isMuted)}
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                          agent.isMuted
                            ? "border-rose-300 bg-rose-50 text-rose-600"
                            : "border-slate-300 bg-white text-slate-700"
                        }`}
                      >
                        {agent.isMuted ? (
                          <MicOff className="w-3.5 h-3.5" />
                        ) : (
                          <Mic className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </>
                  )}
                </div>

                <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agent.autoSpeakReplies}
                    onChange={(e) => agent.setAutoSpeakReplies(e.target.checked)}
                    className="accent-blue-600 rounded cursor-pointer"
                  />
                  <span>Read response aloud</span>
                </label>
              </div>

              {/* Text Input Row */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void agent.sendTextPrompt(agent.textDraft);
                }}
                className="flex items-center gap-1.5"
              >
                <button
                  type="button"
                  disabled={
                    agent.isTranscribingQuestion ||
                    agent.isAskingText ||
                    agent.status === "connected"
                  }
                  onClick={() => {
                    if (agent.isRecordingQuestion) {
                      agent.stopVoiceQuestionRecording();
                    } else {
                      void agent.startVoiceQuestionRecording();
                    }
                  }}
                  className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                    agent.isRecordingQuestion
                      ? "bg-rose-600 border-rose-600 text-white"
                      : "bg-white border-slate-300 text-blue-600 hover:bg-blue-50"
                  }`}
                  title={
                    agent.isRecordingQuestion
                      ? "Stop recording"
                      : "Ask question by voice"
                  }
                >
                  {agent.isRecordingQuestion ? (
                    <Square className="w-3.5 h-3.5 fill-current" />
                  ) : (
                    <Mic className="w-4 h-4" />
                  )}
                </button>

                <input
                  type="text"
                  value={agent.textDraft}
                  onChange={(e) => agent.setTextDraft(e.target.value)}
                  disabled={agent.isAskingText || agent.isTranscribingQuestion}
                  placeholder={`Ask Teacher Siti about Chapter ${currentChapter.id}...`}
                  className="flex-1 min-w-0 h-9 px-3 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
                />

                <button
                  type="submit"
                  disabled={
                    !agent.textDraft.trim() ||
                    agent.isAskingText ||
                    agent.isTranscribingQuestion
                  }
                  className="w-9 h-9 rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shrink-0 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Teacher Siti Action Dock */}
      <div
        className={`pointer-events-auto flex items-center gap-2 rounded-2xl bg-white p-1.5 pr-3 border-[3px] border-slate-900 shadow-comic transition-all duration-200 ${
          agent.isTutorSpeaking || isLiveActive
            ? "bg-amber-100 ring-4 ring-amber-400/40"
            : "hover:bg-amber-50"
        }`}
      >
        <button
          type="button"
          onClick={handleAvatarIconClick}
          className="relative flex items-center gap-2.5 cursor-pointer focus:outline-none"
          title={
            isLiveActive
              ? agent.isMuted
                ? "Click to unmute microphone"
                : "Live Call Active — Click to mute"
              : "Click to start live voice chat with Teacher Siti"
          }
        >
          <div className="w-12 h-12 rounded-xl border-2 border-slate-900 overflow-hidden shadow-comic-sm shrink-0">
            <img
              src={COMIC_TEACHER_SITI}
              alt="Teacher Siti avatar"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="hidden sm:flex flex-col items-start text-left">
            <span className="text-xs font-black text-slate-950">
              Teacher Siti
            </span>
            <span className="text-[10px] font-bold text-blue-600">
              {isLiveActive
                ? agent.isMuted
                  ? "Mic Muted"
                  : "Listening..."
                : "Ask AI Coach"}
            </span>
          </div>
        </button>

        {isLiveActive && (
          <button
            type="button"
            onClick={agent.disconnect}
            className="w-8 h-8 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center transition-colors cursor-pointer"
            title="End live voice call"
          >
            <PhoneOff className="w-3.5 h-3.5" />
          </button>
        )}

        <button
          type="button"
          onClick={onToggleOpen}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            isOpen
              ? "bg-blue-600 text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
          title={isOpen ? "Hide chat drawer" : "Open chat drawer"}
        >
          {isOpen ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <MessageSquare className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
}
