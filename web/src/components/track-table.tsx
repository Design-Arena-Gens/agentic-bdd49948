"use client";

import { PlayIcon, PauseIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import clsx from "clsx";
import type { Track } from "@/data/tracks";

function formatDuration(seconds: number) {
  if (!Number.isFinite(seconds)) {
    return "0:00";
  }
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${remaining}`;
}

type TrackTableProps = {
  tracks: Track[];
  currentTrackId: string;
  isPlaying: boolean;
  onTrackSelect: (track: Track) => void;
};

export function TrackTable({
  tracks,
  currentTrackId,
  isPlaying,
  onTrackSelect,
}: TrackTableProps) {
  return (
    <div className="rounded-3xl bg-black/40 p-4 shadow-2xl shadow-emerald-500/5 backdrop-blur">
      <table className="w-full table-fixed border-separate border-spacing-y-3 text-left text-sm text-zinc-300">
        <thead className="text-xs uppercase tracking-wide text-zinc-500">
          <tr>
            <th className="w-12 px-4">#</th>
            <th className="px-4">Title</th>
            <th className="px-4">Album</th>
            <th className="w-20 px-4 text-right">Time</th>
          </tr>
        </thead>
        <tbody>
          {tracks.map((track, index) => {
            const active = track.id === currentTrackId;
            return (
              <tr
                key={track.id}
                className={clsx(
                  "group cursor-pointer rounded-2xl transition hover:bg-white/5",
                  active && "bg-white/10 text-white"
                )}
                onClick={() => onTrackSelect(track)}
              >
                <td className="w-12 px-4 py-3 text-center text-xs text-zinc-500 group-hover:text-white">
                  {active ? (
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">
                      <SoundBars isPlaying={isPlaying} />
                    </span>
                  ) : (
                    index + 1
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-12 overflow-hidden rounded-lg">
                      <Image
                        src={track.coverUrl}
                        alt={track.title}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                      <button
                        type="button"
                        className={clsx(
                          "absolute inset-0 hidden items-center justify-center bg-black/50 text-white transition group-hover:flex",
                          active && "bg-black/30 text-emerald-300"
                        )}
                        onClick={(event) => {
                          event.stopPropagation();
                          onTrackSelect(track);
                        }}
                        aria-label={
                          active && isPlaying
                            ? `Pause ${track.title}`
                            : `Play ${track.title}`
                        }
                      >
                        {active && isPlaying ? (
                          <PauseIcon className="h-6 w-6" />
                        ) : (
                          <PlayIcon className="h-6 w-6" />
                        )}
                      </button>
                    </div>
                    <div>
                      <p className="font-medium text-white">{track.title}</p>
                      <p className="text-xs text-zinc-500">{track.artist}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-zinc-500 group-hover:text-zinc-300">
                  {track.album}
                </td>
                <td className="px-4 py-3 text-right text-sm text-zinc-500 group-hover:text-zinc-300">
                  {formatDuration(track.duration)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function SoundBars({ isPlaying }: { isPlaying: boolean }) {
  return (
    <span
      className={clsx(
        "mt-0.5 inline-flex items-end gap-[0.2rem]",
        isPlaying ? "animate-pulse" : ""
      )}
    >
      <span className="h-2 w-[0.15rem] rounded-full bg-emerald-300" />
      <span className="h-3 w-[0.15rem] rounded-full bg-emerald-400" />
      <span className="h-2 w-[0.15rem] rounded-full bg-emerald-300" />
    </span>
  );
}

