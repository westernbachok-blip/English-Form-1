import { useEffect, useState } from "react";
import { markAudioUnlocked, playButtonSfx, preloadButtonSfx, type SfxKind } from "../utils/sfxPlayer";

interface BurstParticle {
  id: number;
  dx: number;
  dy: number;
  rotate: number;
  color: string;
  shape: "star" | "dot" | "diamond";
  size: number;
}

interface ClickBurst {
  id: number;
  x: number;
  y: number;
  ringColor: string;
  particles: BurstParticle[];
}

const COMIC_COLORS = ["#FACC15", "#38BDF8", "#FB7185", "#34D399", "#A78BFA", "#0F172A"];
const SHAPES: Array<BurstParticle["shape"]> = ["star", "diamond", "dot"];

let nextBurstId = 1;

function detectButtonSfx(el: HTMLElement): SfxKind | "none" {
  const explicit = el.getAttribute("data-sfx");
  if (explicit === "none" || explicit === "pop" || explicit === "sparkle" || explicit === "toggle") {
    return explicit;
  }

  if (el.classList.contains("box-audio-btn")) {
    return "toggle";
  }

  const cls = el.className || "";
  if (
    typeof cls === "string" &&
    (cls.includes("bg-amber-400") ||
      cls.includes("bg-emerald-500") ||
      cls.includes("bg-rose-500") ||
      cls.includes("bg-sky-500") ||
      cls.includes("bg-slate-900"))
  ) {
    return "sparkle";
  }

  return "pop";
}

function detectRingColor(el: HTMLElement): string {
  const cls = typeof el.className === "string" ? el.className : "";
  if (cls.includes("rose")) return "#FB7185";
  if (cls.includes("emerald")) return "#34D399";
  if (cls.includes("sky") || cls.includes("blue")) return "#38BDF8";
  if (cls.includes("violet") || cls.includes("purple")) return "#A78BFA";
  return "#FACC15";
}

function isDisabledButton(el: HTMLElement): boolean {
  if (el instanceof HTMLButtonElement && el.disabled) return true;
  if (el.getAttribute("aria-disabled") === "true") return true;
  return false;
}

export function ButtonEffectsLayer() {
  const [bursts, setBursts] = useState<ClickBurst[]>([]);

  useEffect(() => {
    preloadButtonSfx();

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const handleDocumentClick = (e: MouseEvent) => {
      markAudioUnlocked();
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const btn = target.closest('button, [role="button"], [data-comic-btn="true"]') as HTMLElement | null;
      if (!btn || isDisabledButton(btn)) return;

      // 1. Play precomputed MP3 click sound effect
      const sfxKind = detectButtonSfx(btn);
      if (sfxKind !== "none") {
        playButtonSfx(sfxKind);
      }

      if (prefersReducedMotion) return;

      // 2. Spawn comic visual burst at pointer or button center
      const rect = btn.getBoundingClientRect();
      const hasPointerCoords = e.detail > 0 && (e.clientX !== 0 || e.clientY !== 0);
      const x = hasPointerCoords ? e.clientX : rect.left + rect.width / 2;
      const y = hasPointerCoords ? e.clientY : rect.top + rect.height / 2;

      const id = nextBurstId++;
      const ringColor = detectRingColor(btn);
      const count = 8;
      const particles: BurstParticle[] = Array.from({ length: count }, (_, i) => {
        const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.35 - 0.175);
        const distance = 28 + Math.random() * 24;
        return {
          id: i,
          dx: Math.round(Math.cos(angle) * distance),
          dy: Math.round(Math.sin(angle) * distance),
          rotate: Math.round(Math.random() * 180 - 90),
          color: COMIC_COLORS[(id + i) % COMIC_COLORS.length],
          shape: SHAPES[i % SHAPES.length],
          size: i % 2 === 0 ? 10 : 7,
        };
      });

      // Trigger subtle pop class on the clicked button itself
      btn.classList.remove("comic-btn-clicked");
      void btn.offsetWidth;
      btn.classList.add("comic-btn-clicked");
      window.setTimeout(() => {
        btn.classList.remove("comic-btn-clicked");
      }, 260);

      setBursts((prev) => [...prev.slice(-8), { id, x, y, ringColor, particles }]);

      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 520);
    };

    document.addEventListener("click", handleDocumentClick, true);
    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
    };
  }, []);

  if (bursts.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
    >
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="absolute"
          style={{
            left: `${burst.x}px`,
            top: `${burst.y}px`,
            transform: "translate(-50%, -50%)",
          }}
        >
          {/* Expanding Comic Ring */}
          <span
            className="comic-burst-ring block rounded-full border-[3px]"
            style={{
              borderColor: "#0F172A",
              boxShadow: `0 0 0 2px ${burst.ringColor}`,
            }}
          />

          {/* Center Comic Star Flash */}
          <span
            className="comic-burst-flash block rounded-full"
            style={{ backgroundColor: burst.ringColor }}
          />

          {/* Radial Comic Sparks */}
          {burst.particles.map((p) => (
            <span
              key={p.id}
              className="comic-spark-particle absolute left-0 top-0"
              style={
                {
                  "--dx": `${p.dx}px`,
                  "--dy": `${p.dy}px`,
                  "--rot": `${p.rotate}deg`,
                } as React.CSSProperties
              }
            >
              {p.shape === "star" ? (
                <svg
                  width={p.size + 3}
                  height={p.size + 3}
                  viewBox="0 0 16 16"
                  fill={p.color}
                  stroke="#0F172A"
                  strokeWidth="1.5"
                >
                  <path d="M8 1 L9.9 6.1 L15 8 L9.9 9.9 L8 15 L6.1 9.9 L1 8 L6.1 6.1 Z" />
                </svg>
              ) : p.shape === "diamond" ? (
                <span
                  className="block border border-slate-900"
                  style={{
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    backgroundColor: p.color,
                    transform: "rotate(45deg)",
                  }}
                />
              ) : (
                <span
                  className="block rounded-full border border-slate-900"
                  style={{
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    backgroundColor: p.color,
                  }}
                />
              )}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
