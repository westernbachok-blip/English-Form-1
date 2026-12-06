export type SfxKind = "pop" | "sparkle" | "toggle" | "chirp" | "meow";

const SFX_FILES: Record<SfxKind, string> = {
  pop: "./audio/sfx_pop.mp3",
  sparkle: "./audio/sfx_sparkle.mp3",
  toggle: "./audio/sfx_toggle.mp3",
  chirp: "./audio/real_bird_chirp.mp3",
  meow: "./audio/real_cat_meow.mp3",
};

const DEFAULT_VOLUMES: Record<SfxKind, number> = {
  pop: 0.34,
  sparkle: 0.36,
  toggle: 0.22,
  chirp: 0.42,
  meow: 0.36,
};

let audioCtx: AudioContext | null = null;
let userUnlocked = false;
const decodedBuffers: Partial<Record<SfxKind, AudioBuffer>> = {};
const loadingPromises: Partial<Record<SfxKind, Promise<AudioBuffer | null>>> = {};

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  return audioCtx;
}

export function markAudioUnlocked(): void {
  userUnlocked = true;
  const ctx = getAudioContext();
  if (ctx && ctx.state === "suspended") {
    void ctx.resume().catch(() => {
      // Ignore resume error
    });
  }
}

export function hasAudioUnlocked(): boolean {
  return userUnlocked;
}

async function loadDecodedMp3(kind: SfxKind): Promise<AudioBuffer | null> {
  if (decodedBuffers[kind]) return decodedBuffers[kind]!;
  if (loadingPromises[kind]) return loadingPromises[kind]!;

  const ctx = getAudioContext();
  if (!ctx) return null;

  const promise = fetch(SFX_FILES[kind])
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.arrayBuffer();
    })
    .then((arr) => ctx.decodeAudioData(arr))
    .then((buf) => {
      decodedBuffers[kind] = buf;
      return buf;
    })
    .catch(() => null);

  loadingPromises[kind] = promise;
  return promise;
}

export function preloadButtonSfx(): void {
  (Object.keys(SFX_FILES) as SfxKind[]).forEach((kind) => {
    void loadDecodedMp3(kind);
  });
}

function playFallbackHtmlAudio(kind: SfxKind, volume: number): void {
  try {
    const el = new Audio(SFX_FILES[kind]);
    el.volume = Math.max(0, Math.min(1, volume));
    void el.play().catch(() => {
      // Ignore autoplay blocks
    });
  } catch {
    // Ignore unsupported audio error
  }
}

export function playButtonSfx(kind: SfxKind = "pop", customVolume?: number): void {
  const volume = customVolume ?? DEFAULT_VOLUMES[kind];
  const ctx = getAudioContext();

  if (!ctx) {
    playFallbackHtmlAudio(kind, volume);
    return;
  }

  if (ctx.state === "suspended") {
    void ctx.resume().catch(() => {
      // Ignore resume error
    });
  }

  const cached = decodedBuffers[kind];
  if (cached) {
    try {
      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      src.buffer = cached;
      gain.gain.value = volume;
      src.connect(gain);
      gain.connect(ctx.destination);
      src.start(0);
      return;
    } catch {
      playFallbackHtmlAudio(kind, volume);
      return;
    }
  }

  void loadDecodedMp3(kind);
  playFallbackHtmlAudio(kind, volume);
}
