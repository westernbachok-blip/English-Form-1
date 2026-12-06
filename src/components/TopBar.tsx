import { MessageSquareText, Sparkles } from "lucide-react";

export type AppView = "home" | "map" | "lesson" | "recite" | "progress";

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenTeacher?: () => void;
}

export function TopBar({ activeView, onNavigate, onOpenTeacher }: TopBarProps) {
  const navItems: { id: AppView; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "map", label: "Table of Contents" },
    { id: "lesson", label: "Chapter & Modules" },
    { id: "recite", label: "Pronunciation Studio" },
    { id: "progress", label: "My Progress" },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-slate-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="text-lg font-black tracking-tight text-slate-900 hover:text-amber-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2.5"
        >
          <span className="w-8 h-8 rounded-lg bg-amber-400 border-2 border-slate-900 shadow-comic-sm text-slate-900 flex items-center justify-center font-black text-sm">
            E1
          </span>
          <span className="uppercase tracking-wider">English Form 1</span>
        </button>

        {/* Zone 2: 4-5 Concise Single-Line Text Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-bold"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? "text-blue-600 font-black"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-[22px] h-[3px] bg-blue-600 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenTeacher}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-black text-slate-900 bg-amber-300 hover:bg-amber-400 border-2 border-slate-900 rounded-xl shadow-comic-sm transition-all whitespace-nowrap shrink-0 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
          >
            <MessageSquareText className="w-4 h-4 text-slate-900" />
            <span>Ask Teacher Siti</span>
          </button>
        </div>
      </div>

      {/* Mobile nav bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden border-t-2 border-slate-900 px-4 py-2 flex items-center justify-between gap-2 overflow-x-auto bg-amber-50"
      >
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-3 py-1.5 text-xs font-extrabold rounded-lg whitespace-nowrap shrink-0 transition-all cursor-pointer border ${
                isActive
                  ? "bg-blue-600 text-white border-slate-900 shadow-comic-sm"
                  : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
