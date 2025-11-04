"use client";

import {
  ArrowPathRoundedSquareIcon,
  ForwardIcon,
  BackwardIcon,
  PlayCircleIcon,
  PauseCircleIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  ArrowsRightLeftIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";
import clsx from "clsx";
import type { Track } from "@/data/tracks";

function formatDuration(seconds: number) {
  if (!Number.isFinite(seconds)) {
    return "0:00";
  }
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${remainder}`;
}

type PlayerBarProps = {
  track: Track;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  progress: number;
  duration: number;
  onSeek: (value: number) => void;
  volume: number;
  onVolumeChange: (value: number) => void;
  isShuffling: boolean;
  onToggleShuffle: () => void;
  repeatMode: "off" | "all" | "one";
  onToggleRepeat: () => void;
};

export function PlayerBar({
  track,
  isPlaying,
  onPlayPause,
  onNext,
  onPrevious,
  progress,
  duration,
  onSeek,
  volume,
  onVolumeChange,
  isShuffling,
  onToggleShuffle,
  repeatMode,
  onToggleRepeat,
}: PlayerBarProps) {
  const formattedProgress = formatDuration(progress);
  const formattedDuration = formatDuration(duration || track.duration);

  return (
    <footer className="flex h-28 w-full items-center justify-between gap-6 rounded-3xl border border-white/10 bg-black/60 px-6 text-white shadow-2xl shadow-emerald-500/10 backdrop-blur-xl">
      <div className="flex min-w-0 items-center gap-4">
        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl">
          <Image
            src={track.coverUrl}
            alt={track.title}
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{track.title}</p>
          <p className="truncate text-xs text-zinc-400">{track.artist}</p>
        </div>
      </div>

      <div className="flex w-full max-w-xl flex-col items-center gap-3">
        <div className="flex items-center gap-6 text-zinc-300">
          <button
            type="button"
            className={clsx(
              "transition hover:text-white",
              isShuffling && "text-emerald-300"
            )}
            onClick={onToggleShuffle}
            aria-label="Toggle shuffle"
          >
            <ArrowsRightLeftIcon className="h-6 w-6" />
          </button>
          <button
            type="button"
            className="transition hover:text-white"
            onClick={onPrevious}
            aria-label="Previous"
          >
            <BackwardIcon className="h-7 w-7" />
          </button>
          <button
            type="button"
            className="text-emerald-300 transition hover:text-emerald-200"
            onClick={onPlayPause}
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <PauseCircleIcon className="h-14 w-14" />
            ) : (
              <PlayCircleIcon className="h-14 w-14" />
            )}
          </button>
          <button
            type="button"
            className="transition hover:text-white"
            onClick={onNext}
            aria-label="Next"
          >
            <ForwardIcon className="h-7 w-7" />
          </button>
          <button
            type="button"
            className={clsx(
              "transition hover:text-white",
              repeatMode !== "off" && "text-emerald-300"
            )}
            onClick={onToggleRepeat}
            aria-label="Toggle repeat"
          >
            <ArrowPathRoundedSquareIcon className="h-6 w-6" />
            <span className="sr-only">Repeat</span>
          </button>
        </div>
        <div className="flex w-full items-center gap-3 text-xs text-zinc-400">
          <span className="w-10 text-right tabular-nums">
            {formattedProgress}
          </span>
          <input
            type="range"
            min={0}
            max={duration || track.duration || 0}
            value={progress}
            onChange={(event) => onSeek(Number(event.target.value))}
            className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-zinc-700 accent-emerald-400"
          />
          <span className="w-10 tabular-nums">{formattedDuration}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 text-zinc-400">
        {volume === 0 ? (
          <SpeakerXMarkIcon className="h-5 w-5" />
        ) : (
          <SpeakerWaveIcon className="h-5 w-5" />
        )}
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(event) => onVolumeChange(Number(event.target.value))}
          className="h-1 w-32 cursor-pointer appearance-none rounded-full bg-zinc-700 accent-emerald-400"
        />
      </div>
    </footer>
  );
}

