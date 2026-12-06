import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { isBoxAudioPlaying } from "../utils/audioPlayer";
import { hasAudioUnlocked, markAudioUnlocked, playButtonSfx } from "../utils/sfxPlayer";

interface BirdState {
  id: number;
  name: string;
  variant: "chestnut" | "sky";
  mode: "flying" | "perched";
  facing: 1 | -1;
  bubble: string | null;
  heartTick: number;
}

interface CatState {
  mode: "walking" | "meowing" | "hopping";
  facing: 1 | -1;
  bubble: string | null;
  heartTick: number;
}

interface BirdPhysics {
  x: number;
  y: number;
  vx: number;
  vy: number;
  mode: "flying" | "approaching" | "perched";
  facing: 1 | -1;
  targetEl: HTMLElement | null;
  perchRatio: number;
  phaseTimer: number;
  chirpCooldown: number;
  wingPhase: number;
}

interface CatPhysics {
  x: number;
  y: number;
  targetEl: HTMLElement | null;
  boxOffsetX: number;
  dir: 1 | -1;
  mode: "walking" | "meowing" | "hopping";
  hopStartX: number;
  hopStartY: number;
  hopProgress: number;
  phaseTimer: number;
  laps: number;
  meowCooldown: number;
}

function getVisibleLessonBoxes(minWidth = 170): HTMLElement[] {
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-lesson-box="true"]'));
  const vh = window.innerHeight;
  const vw = window.innerWidth;
  return els.filter((el) => {
    const r = el.getBoundingClientRect();
    return (
      r.width >= minWidth &&
      r.height >= 48 &&
      r.top >= 88 &&
      r.top <= vh - 72 &&
      r.right > 40 &&
      r.left < vw - 40
    );
  });
}

function pickRandomBox(minWidth: number, exclude?: HTMLElement | null): HTMLElement | null {
  const candidates = getVisibleLessonBoxes(minWidth);
  if (candidates.length === 0) return null;
  const filtered = exclude && candidates.length > 1 ? candidates.filter((c) => c !== exclude) : candidates;
  return filtered[Math.floor(Math.random() * filtered.length)] ?? null;
}

function SparrowSvg({ variant, flying }: { variant: "chestnut" | "sky"; flying: boolean }) {
  const backColor = variant === "chestnut" ? "#C27838" : "#38BDF8";
  const wingColor = variant === "chestnut" ? "#9A5520" : "#0284C7";
  const bellyColor = variant === "chestnut" ? "#FEF3C7" : "#F0F9FF";
  const cheekColor = variant === "chestnut" ? "#FDBA74" : "#BAE6FD";

  return (
    <svg width="42" height="36" viewBox="0 0 42 36" fill="none" aria-hidden="true">
      {/* Tail feathers */}
      <path
        d="M8 20 L1 14 L3 21 L0 24 L9 24 Z"
        fill={wingColor}
        stroke="#0F172A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Legs when perched */}
      {!flying && (
        <g stroke="#0F172A" strokeWidth="2" strokeLinecap="round">
          <path d="M18 29 L17 34 M17 34 L14 34 M17 34 L20 34" />
          <path d="M24 29 L25 34 M25 34 L22 34 M25 34 L28 34" />
        </g>
      )}
      {/* Plump body */}
      <ellipse
        cx="21"
        cy="21"
        rx="11.5"
        ry="9.5"
        fill={bellyColor}
        stroke="#0F172A"
        strokeWidth="2.2"
      />
      {/* Cap & back */}
      <path
        d="M11 19 C12 11, 21 8, 30 13 C32 15, 31 19, 27 20 C22 21, 15 21, 11 19 Z"
        fill={backColor}
        stroke="#0F172A"
        strokeWidth="2"
      />
      {/* Rosy cheek */}
      <circle cx="27" cy="17.5" r="2.2" fill={cheekColor} />
      {/* Beak */}
      <path
        d="M32 15 L39 17 L32 19.5 Z"
        fill="#FBBF24"
        stroke="#0F172A"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Eye */}
      <circle cx="29" cy="14.5" r="2" fill="#0F172A" />
      <circle cx="29.6" cy="13.8" r="0.7" fill="#FFFFFF" />
      {/* Wing (flaps when flying, tucked when perched) */}
      <g className={flying ? "animate-sparrow-wing" : ""}>
        <path
          d={
            flying
              ? "M14 18 C11 6, 22 4, 24 16 C21 19, 16 19, 14 18 Z"
              : "M13 19 C15 15, 24 16, 25 22 C20 25, 14 23, 13 19 Z"
          }
          fill={wingColor}
          stroke="#0F172A"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function CuteCatSvg({ mode }: { mode: "walking" | "meowing" | "hopping" }) {
  const walking = mode === "walking";
  const meowing = mode === "meowing";

  return (
    <svg width="62" height="52" viewBox="0 0 62 52" fill="none" aria-hidden="true">
      {/* Wagging Striped Tail */}
      <g className="animate-cat-tail">
        <path
          d="M15 34 C7 32, 4 21, 10 15 C12 13, 15 15, 13 18 C10 22, 12 28, 17 30"
          fill="#FB923C"
          stroke="#0F172A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>

      {/* Back legs */}
      <g className={walking ? "animate-cat-paw-b" : ""}>
        <rect
          x="17"
          y="37"
          width="6"
          height="11"
          rx="3"
          fill="#FDBA74"
          stroke="#0F172A"
          strokeWidth="2"
        />
      </g>
      <g className={walking ? "animate-cat-paw-a" : ""}>
        <rect
          x="36"
          y="37"
          width="6"
          height="11"
          rx="3"
          fill="#FDBA74"
          stroke="#0F172A"
          strokeWidth="2"
        />
      </g>

      {/* Plump Body */}
      <ellipse
        cx="29"
        cy="33"
        rx="15"
        ry="10"
        fill="#FED7AA"
        stroke="#0F172A"
        strokeWidth="2.3"
      />
      {/* Cute tabby stripes on back */}
      <path d="M22 24 L23 28 M27 23 L27 27 M32 24 L31 28" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />

      {/* Front legs */}
      <g className={walking ? "animate-cat-paw-a" : ""}>
        <rect
          x="21"
          y="38"
          width="6"
          height="11"
          rx="3"
          fill="#FFEDD5"
          stroke="#0F172A"
          strokeWidth="2"
        />
      </g>
      <g className={walking ? "animate-cat-paw-b" : ""}>
        <rect
          x="40"
          y="38"
          width="6"
          height="11"
          rx="3"
          fill="#FFEDD5"
          stroke="#0F172A"
          strokeWidth="2"
        />
      </g>

      {/* Red Collar & Golden Bell */}
      <path d="M35 26 Q42 30 46 27" stroke="#E11D48" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="44" cy="30.5" r="2.7" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />

      {/* Cat Head */}
      <path
        d="M35 15 L36 6 L43 12 Q47 11 51 12 L57 6 L57 16 C59 22, 55 28, 46 28 C37 28, 33 22, 35 15 Z"
        fill="#FED7AA"
        stroke="#0F172A"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Pink Inner Ears */}
      <path d="M37.5 13 L38 9 L41.5 12 Z" fill="#FDA4AF" />
      <path d="M52 12 L55.5 9 L55.5 13 Z" fill="#FDA4AF" />

      {/* Forehead stripe */}
      <path d="M46 12 L46 15 M43.5 12.8 L44 15 M48.5 12.8 L48 15" stroke="#EA580C" strokeWidth="1.6" strokeLinecap="round" />

      {/* Cute Eyes */}
      <circle cx="42" cy="18.5" r="2.1" fill="#0F172A" />
      <circle cx="42.6" cy="17.8" r="0.7" fill="#FFFFFF" />
      <circle cx="51" cy="18.5" r="2.1" fill="#0F172A" />
      <circle cx="51.6" cy="17.8" r="0.7" fill="#FFFFFF" />

      {/* Rosy cheeks */}
      <circle cx="38.5" cy="21" r="1.8" fill="#FDA4AF" opacity="0.75" />
      <circle cx="54.2" cy="21" r="1.8" fill="#FDA4AF" opacity="0.75" />

      {/* Pink Nose & Mouth (open when meowing!) */}
      <polygon points="45.2,20.5 47.8,20.5 46.5,22" fill="#FB7185" />
      {meowing ? (
        <ellipse cx="46.5" cy="24.2" rx="2.3" ry="2.2" fill="#F43F5E" stroke="#0F172A" strokeWidth="1.4" />
      ) : (
        <path d="M44 23.2 Q45.2 24.5 46.5 23.2 Q47.8 24.5 49 23.2" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
      )}

      {/* Whiskers */}
      <path d="M34 19.5 L38 20 M33.5 22 L38 21.8 M55 20 L59 19.5 M55 21.8 L59.5 22" stroke="#0F172A" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function LivelyCompanions() {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const soundEnabledRef = useRef<boolean>(true);
  soundEnabledRef.current = soundEnabled;

  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const birdRefs = useRef<Array<HTMLButtonElement | null>>([null, null]);
  const catRef = useRef<HTMLButtonElement | null>(null);

  const [birds, setBirds] = useState<BirdState[]>([
    { id: 0, name: "Pip", variant: "chestnut", mode: "flying", facing: 1, bubble: null, heartTick: 0 },
    { id: 1, name: "Sunny", variant: "sky", mode: "flying", facing: -1, bubble: null, heartTick: 0 },
  ]);

  const [cat, setCat] = useState<CatState>({
    mode: "walking",
    facing: 1,
    bubble: null,
    heartTick: 0,
  });

  const birdPhysicsRef = useRef<BirdPhysics[]>([
    {
      x: 110,
      y: 120,
      vx: 38,
      vy: 9,
      mode: "flying",
      facing: 1,
      targetEl: null,
      perchRatio: 0.25,
      phaseTimer: 5.5,
      chirpCooldown: 3.5,
      wingPhase: 0,
    },
    {
      x: 520,
      y: 160,
      vx: -34,
      vy: 11,
      mode: "flying",
      facing: -1,
      targetEl: null,
      perchRatio: 0.72,
      phaseTimer: 8.0,
      chirpCooldown: 5.0,
      wingPhase: 1.2,
    },
  ]);

  const catPhysicsRef = useRef<CatPhysics>({
    x: 200,
    y: 260,
    targetEl: null,
    boxOffsetX: 40,
    dir: 1,
    mode: "walking",
    hopStartX: 200,
    hopStartY: 260,
    hopProgress: 0,
    phaseTimer: 4.5,
    laps: 0,
    meowCooldown: 2.5,
  });

  const maybePlayCritterSfx = (kind: "chirp" | "meow") => {
    if (!soundEnabledRef.current) return;
    if (!hasAudioUnlocked()) return;
    if (isBoxAudioPlaying()) return;
    playButtonSfx(kind);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches) {
      setReducedMotion(true);
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const showBirdBubble = (id: number, text: string) => {
      setBirds((prev) =>
        prev.map((b) => (b.id === id ? { ...b, bubble: text } : b))
      );
      window.setTimeout(() => {
        setBirds((prev) =>
          prev.map((b) => (b.id === id && b.bubble === text ? { ...b, bubble: null } : b))
        );
      }, 1700);
    };

    const showCatBubble = (text: string) => {
      setCat((prev) => ({ ...prev, bubble: text }));
      window.setTimeout(() => {
        setCat((prev) => (prev.bubble === text ? { ...prev, bubble: null } : prev));
      }, 1900);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // --- Update Sparrows ---
      birdPhysicsRef.current.forEach((bp, idx) => {
        bp.phaseTimer -= dt;
        bp.chirpCooldown -= dt;
        bp.wingPhase += dt * 4.2;

        if (bp.mode === "flying") {
          bp.x += bp.vx * dt;
          bp.y += bp.vy * dt + Math.sin(bp.wingPhase * 0.45) * 8.5 * dt;

          // Keep smoothly within comfortable sky bounds
          if (bp.x < 24) {
            bp.x = 24;
            bp.vx = Math.abs(bp.vx);
          } else if (bp.x > vw - 66) {
            bp.x = vw - 66;
            bp.vx = -Math.abs(bp.vx);
          }
          if (bp.y < 76) {
            bp.y = 76;
            bp.vy = Math.abs(bp.vy) + 6;
          } else if (bp.y > vh * 0.55) {
            bp.y = vh * 0.55;
            bp.vy = -Math.abs(bp.vy) - 5;
          }

          const nextFacing: 1 | -1 = bp.vx >= 0 ? 1 : -1;
          if (bp.facing !== nextFacing) {
            bp.facing = nextFacing;
            setBirds((prev) =>
              prev.map((b) => (b.id === idx ? { ...b, facing: nextFacing } : b))
            );
          }

          // Occasional happy mid-flight chirp
          if (bp.chirpCooldown <= 0) {
            bp.chirpCooldown = 8 + Math.random() * 8;
            if (Math.random() < 0.65) {
              showBirdBubble(idx, idx === 0 ? "Chirp! ♪" : "Tweet! ♪");
              maybePlayCritterSfx("chirp");
            }
          }

          // Time to perch on a lesson box!
          if (bp.phaseTimer <= 0) {
            const box = pickRandomBox(165);
            if (box) {
              bp.targetEl = box;
              bp.perchRatio = 0.16 + Math.random() * 0.68;
              bp.mode = "approaching";
              bp.phaseTimer = 7.5;
            } else {
              bp.phaseTimer = 3.5;
            }
          }
        } else if (bp.mode === "approaching") {
          if (!bp.targetEl || !bp.targetEl.isConnected) {
            bp.mode = "flying";
            bp.phaseTimer = 3.5;
          } else {
            const rect = bp.targetEl.getBoundingClientRect();
            const goalX = rect.left + rect.width * bp.perchRatio - 20;
            const goalY = rect.top - 29;
            const dx = goalX - bp.x;
            const dy = goalY - bp.y;
            const dist = Math.hypot(dx, dy);

            if (dist < 6 || bp.phaseTimer <= 0) {
              bp.x = goalX;
              bp.y = goalY;
              bp.mode = "perched";
              bp.phaseTimer = 6.2 + Math.random() * 3.2;
              showBirdBubble(idx, idx === 0 ? "Chirp! ♪" : "Tweet-tweet!");
              maybePlayCritterSfx("chirp");
              setBirds((prev) =>
                prev.map((b) =>
                  b.id === idx ? { ...b, mode: "perched", facing: bp.facing } : b
                )
              );
            } else {
              const speed = Math.min(98, Math.max(26, dist * 1.15));
              bp.x += (dx / dist) * speed * dt;
              bp.y += (dy / dist) * speed * dt;
              const nextFacing: 1 | -1 = dx >= 0 ? 1 : -1;
              if (bp.facing !== nextFacing) {
                bp.facing = nextFacing;
                setBirds((prev) =>
                  prev.map((b) => (b.id === idx ? { ...b, facing: nextFacing } : b))
                );
              }
            }
          }
        } else if (bp.mode === "perched") {
          if (!bp.targetEl || !bp.targetEl.isConnected) {
            bp.mode = "flying";
            bp.phaseTimer = 5.0;
            setBirds((prev) =>
              prev.map((b) => (b.id === idx ? { ...b, mode: "flying" } : b))
            );
          } else {
            const rect = bp.targetEl.getBoundingClientRect();
            if (rect.top < 72 || rect.top > vh - 30) {
              // Box scrolled out of view -> glide away smoothly
              bp.mode = "flying";
              bp.phaseTimer = 4.5;
              bp.vy = -22;
              setBirds((prev) =>
                prev.map((b) => (b.id === idx ? { ...b, mode: "flying" } : b))
              );
            } else {
              bp.x = rect.left + rect.width * bp.perchRatio - 20;
              bp.y = rect.top - 29;

              if (bp.phaseTimer <= 0) {
                bp.mode = "flying";
                bp.phaseTimer = 6.5 + Math.random() * 4.5;
                bp.vx = (Math.random() > 0.5 ? 1 : -1) * (32 + Math.random() * 18);
                bp.vy = -(16 + Math.random() * 14);
                bp.facing = bp.vx >= 0 ? 1 : -1;
                setBirds((prev) =>
                  prev.map((b) =>
                    b.id === idx ? { ...b, mode: "flying", facing: bp.facing } : b
                  )
                );
              }
            }
          }
        }

        const el = birdRefs.current[idx];
        if (el) {
          el.style.transform = `translate3d(${bp.x.toFixed(2)}px, ${bp.y.toFixed(2)}px, 0)`;
        }
      });

      // --- Update Cute Cat ---
      const cp = catPhysicsRef.current;
      cp.phaseTimer -= dt;
      cp.meowCooldown -= dt;

      if (!cp.targetEl || !cp.targetEl.isConnected) {
        const box = pickRandomBox(210);
        if (box) {
          const r = box.getBoundingClientRect();
          cp.targetEl = box;
          cp.boxOffsetX = Math.min(48, r.width * 0.2);
          cp.x = r.left + cp.boxOffsetX;
          cp.y = r.top - 43;
          cp.dir = 1;
          cp.mode = "walking";
          cp.laps = 0;
          cp.phaseTimer = 5.5 + Math.random() * 2.5;
        }
      } else {
        const rect = cp.targetEl.getBoundingClientRect();
        const outOfView = rect.top < 78 || rect.top > vh - 40;

        if (outOfView && cp.mode !== "hopping") {
          const nextBox = pickRandomBox(210, cp.targetEl);
          if (nextBox) {
            cp.hopStartX = cp.x;
            cp.hopStartY = cp.y;
            cp.targetEl = nextBox;
            cp.boxOffsetX = 32;
            cp.hopProgress = 0;
            cp.mode = "hopping";
            setCat((prev) => ({ ...prev, mode: "hopping" }));
          }
        } else if (cp.mode === "walking") {
          const maxOffset = Math.max(40, rect.width - 76);
          cp.boxOffsetX += cp.dir * 18 * dt;

          if (cp.boxOffsetX >= maxOffset) {
            cp.boxOffsetX = maxOffset;
            cp.dir = -1;
            cp.laps++;
            setCat((prev) => ({ ...prev, facing: -1 }));
          } else if (cp.boxOffsetX <= 20) {
            cp.boxOffsetX = 20;
            cp.dir = 1;
            cp.laps++;
            setCat((prev) => ({ ...prev, facing: 1 }));
          }

          cp.x = rect.left + cp.boxOffsetX;
          cp.y = rect.top - 43;

          if (cp.laps >= 2) {
            const nextBox = pickRandomBox(210, cp.targetEl);
            if (nextBox) {
              cp.hopStartX = cp.x;
              cp.hopStartY = cp.y;
              cp.targetEl = nextBox;
              cp.boxOffsetX = 28;
              cp.hopProgress = 0;
              cp.laps = 0;
              cp.mode = "hopping";
              setCat((prev) => ({ ...prev, mode: "hopping" }));
            } else {
              cp.laps = 0;
            }
          } else if (cp.phaseTimer <= 0) {
            cp.mode = "meowing";
            cp.phaseTimer = 2.8;
            setCat((prev) => ({ ...prev, mode: "meowing", facing: cp.dir }));
            showCatBubble("Meow~ ♪");
            maybePlayCritterSfx("meow");
          }
        } else if (cp.mode === "meowing") {
          cp.x = rect.left + cp.boxOffsetX;
          cp.y = rect.top - 43;
          if (cp.phaseTimer <= 0) {
            cp.mode = "walking";
            cp.phaseTimer = 5.8 + Math.random() * 3.0;
            setCat((prev) => ({ ...prev, mode: "walking" }));
          }
        } else if (cp.mode === "hopping") {
          cp.hopProgress = Math.min(1, cp.hopProgress + dt * 0.62);
          const eased = cp.hopProgress * cp.hopProgress * (3 - 2 * cp.hopProgress);
          const goalX = rect.left + cp.boxOffsetX;
          const goalY = rect.top - 43;
          const arc = Math.sin(eased * Math.PI) * 44;
          cp.x = cp.hopStartX + (goalX - cp.hopStartX) * eased;
          cp.y = cp.hopStartY + (goalY - cp.hopStartY) * eased - arc;

          const hopFacing: 1 | -1 = goalX >= cp.hopStartX ? 1 : -1;
          if (cp.hopProgress >= 1) {
            cp.mode = "walking";
            cp.dir = hopFacing;
            cp.phaseTimer = 5.2;
            setCat((prev) => ({ ...prev, mode: "walking", facing: hopFacing }));
          }
        }
      }

      if (catRef.current) {
        catRef.current.style.transform = `translate3d(${cp.x.toFixed(2)}px, ${cp.y.toFixed(2)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleClickBird = (id: number) => {
    markAudioUnlocked();
    if (soundEnabled) {
      playButtonSfx("chirp");
    }
    setBirds((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              bubble: "Tweet-tweet! ♪",
              heartTick: b.heartTick + 1,
            }
          : b
      )
    );
    window.setTimeout(() => {
      setBirds((prev) =>
        prev.map((b) =>
          b.id === id && b.bubble === "Tweet-tweet! ♪" ? { ...b, bubble: null } : b
        )
      );
    }, 1600);
  };

  const handleClickCat = () => {
    markAudioUnlocked();
    if (soundEnabled) {
      playButtonSfx("meow");
    }
    catPhysicsRef.current.mode = "meowing";
    catPhysicsRef.current.phaseTimer = 1.9;
    setCat((prev) => ({
      ...prev,
      mode: "meowing",
      bubble: "Purr~ Meow! ♥",
      heartTick: prev.heartTick + 1,
    }));
    window.setTimeout(() => {
      setCat((prev) =>
        prev.bubble === "Purr~ Meow! ♥" ? { ...prev, bubble: null } : prev
      );
    }, 1800);
  };

  return (
    <>
      {/* Ambient Drifting Soft Pastel Clouds (Behind Everything) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      >
        <div className="animate-soft-cloud absolute top-20 left-[6%] w-56 h-20 rounded-full bg-white/55 blur-xl" />
        <div
          className="animate-soft-cloud absolute top-44 right-[10%] w-72 h-24 rounded-full bg-sky-100/60 blur-2xl"
          style={{ animationDelay: "-9s" }}
        />
        <div
          className="animate-soft-cloud absolute bottom-28 left-[22%] w-80 h-24 rounded-full bg-amber-100/45 blur-2xl"
          style={{ animationDelay: "-16s" }}
        />
      </div>

      {/* Animated Sparrows & Walking Cat Layer */}
      {!reducedMotion && (
        <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
          {birds.map((bird, idx) => (
            <button
              key={bird.id}
              ref={(el) => {
                birdRefs.current[idx] = el;
              }}
              type="button"
              data-sfx="none"
              onClick={() => handleClickBird(bird.id)}
              title={`${bird.name} the Sparrow — tap to chirp!`}
              aria-label={`Pet ${bird.name} the sparrow`}
              className="pointer-events-auto absolute left-0 top-0 -m-1 p-1 cursor-pointer focus:outline-none select-none group"
              style={{ willChange: "transform" }}
            >
              {bird.bubble && (
                <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-lg bg-white border-2 border-slate-900 shadow-comic-sm text-[10px] font-black text-slate-900">
                  {bird.bubble}
                </span>
              )}
              {bird.heartTick > 0 && (
                <span
                  key={bird.heartTick}
                  className="animate-float-note absolute -top-5 right-0 text-xs font-black text-amber-500"
                >
                  ♪ ♫
                </span>
              )}
              <div
                className={bird.mode === "perched" ? "animate-sparrow-bob" : ""}
                style={{
                  transform: `scaleX(${bird.facing})`,
                }}
              >
                <SparrowSvg variant={bird.variant} flying={bird.mode === "flying"} />
              </div>
            </button>
          ))}

          {/* Cute Walking Cat on Lesson Boxes */}
          <button
            ref={catRef}
            type="button"
            data-sfx="none"
            onClick={handleClickCat}
            title="Milo the Lesson Cat — tap to pet & meow!"
            aria-label="Pet Milo the cat"
            className="pointer-events-auto absolute left-0 top-0 -m-1 p-1 cursor-pointer focus:outline-none select-none"
            style={{ willChange: "transform" }}
          >
            {cat.bubble && (
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-lg bg-rose-50 border-2 border-slate-900 shadow-comic-sm text-[10px] font-black text-rose-700">
                {cat.bubble}
              </span>
            )}
            {cat.heartTick > 0 && (
              <span
                key={cat.heartTick}
                className="animate-float-note absolute -top-5 left-3 text-sm font-black text-rose-500"
              >
                ♥ ♥
              </span>
            )}
            <div style={{ transform: `scaleX(${cat.facing})` }}>
              <CuteCatSvg mode={cat.mode} />
            </div>
          </button>
        </div>
      )}

      {/* Subtle Bottom-Left Critter Sound Toggle */}
      <div className="fixed bottom-5 left-5 z-40">
        <button
          type="button"
          data-sfx="toggle"
          onClick={() => setSoundEnabled((prev) => !prev)}
          title={soundEnabled ? "Mute bird chirps & cat meows" : "Unmute bird chirps & cat meows"}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-slate-900 bg-white/90 hover:bg-amber-100 text-[11px] font-black text-slate-800 shadow-comic-sm backdrop-blur-sm cursor-pointer"
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-slate-400" />
          )}
          <span>{soundEnabled ? "🐾 Birds & Cat: ON" : "🐾 Critters: Muted"}</span>
        </button>
      </div>
    </>
  );
}
