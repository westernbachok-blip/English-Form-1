import { Volume2, Square } from "lucide-react";
import { useBoxAudio } from "../utils/audioPlayer";

interface BoxAudioButtonProps {
  audioKey: string;
  label?: string;
  compact?: boolean;
  className?: string;
}

export function BoxAudioButton({
  audioKey,
  label = "Listen",
  compact = false,
  className = "",
}: BoxAudioButtonProps) {
  const { isPlaying, playAudio } = useBoxAudio();
  const playing = isPlaying(audioKey);

  return (
    <button
      type="button"
      data-sfx="toggle"
      onClick={(e) => {
        e.stopPropagation();
        playAudio(audioKey);
      }}
      title={playing ? "Stop explanation audio" : "Play British teacher MP3 explanation"}
      aria-label={playing ? `Stop ${label}` : `Play ${label}`}
      className={`box-audio-btn inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-slate-900 font-black transition-transform cursor-pointer shrink-0 active:translate-x-0.5 active:translate-y-0.5 ${
        playing
          ? "bg-rose-500 text-white shadow-comic-sm"
          : "bg-amber-300 hover:bg-amber-400 text-slate-950 shadow-comic-sm"
      } ${compact ? "p-1.5 text-[11px]" : "px-2.5 py-1 text-[11px]"} ${className}`}
    >
      {playing ? (
        <Square className="w-3.5 h-3.5 fill-current" />
      ) : (
        <Volume2 className="w-3.5 h-3.5" />
      )}
      {!compact && <span>{playing ? "Stop" : label}</span>}
    </button>
  );
}
