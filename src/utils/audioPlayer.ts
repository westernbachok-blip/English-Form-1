import { useEffect, useState } from "react";
import { AUDIO_MANIFEST } from "../data/audioManifest";

export function safeAudioKey(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 78);
}

let activeAudio: HTMLAudioElement | null = null;
let activeKey: string | null = null;
const listeners = new Set<(key: string | null) => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener(activeKey);
  }
}

export function stopBoxAudio(): void {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  activeKey = null;
  notifyListeners();
}

export function isBoxAudioPlaying(): boolean {
  return activeAudio !== null && !activeAudio.paused && !activeAudio.ended;
}

export function playPrecomputedAudio(rawKey: string): void {
  const key = safeAudioKey(rawKey);
  if (activeKey === key) {
    stopBoxAudio();
    return;
  }

  stopBoxAudio();

  const relPath = AUDIO_MANIFEST[key] ?? `audio/${key}.mp3`;
  const cleanRel = relPath.replace(/^\//, "");
  const url = `./${cleanRel}`;

  const audio = new Audio(url);
  activeAudio = audio;
  activeKey = key;
  notifyListeners();

  audio.onended = () => {
    if (activeAudio === audio) {
      activeAudio = null;
      activeKey = null;
      notifyListeners();
    }
  };

  audio.onerror = () => {
    if (activeAudio === audio) {
      activeAudio = null;
      activeKey = null;
      notifyListeners();
    }
  };

  void audio.play().catch(() => {
    if (activeAudio === audio) {
      activeAudio = null;
      activeKey = null;
      notifyListeners();
    }
  });
}

export function useBoxAudio() {
  const [playingKey, setPlayingKey] = useState<string | null>(activeKey);

  useEffect(() => {
    const handler = (nextKey: string | null) => setPlayingKey(nextKey);
    listeners.add(handler);
    return () => {
      listeners.delete(handler);
    };
  }, []);

  return {
    playingKey,
    isPlaying: (rawKey: string) => playingKey === safeAudioKey(rawKey),
    playAudio: playPrecomputedAudio,
    stopAudio: stopBoxAudio,
  };
}
