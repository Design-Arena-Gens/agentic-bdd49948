"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  PlayIcon,
  PauseIcon,
  BoltIcon,
  SparklesIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";
import clsx from "clsx";
import { Sidebar } from "@/components/sidebar";
import { TopBar } from "@/components/top-bar";
import { TrackTable } from "@/components/track-table";
import { PlayerBar } from "@/components/player-bar";
import { playlists, tracks, type Track } from "@/data/tracks";

type RepeatMode = "off" | "all" | "one";

export default function Home() {
  const [searchValue, setSearchValue] = useState("");
  const [currentTrack, setCurrentTrack] = useState<Track>(tracks[0]!);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>("off");
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(tracks[0]?.duration ?? 0);
  const [volume, setVolume] = useState(0.75);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isPlayingRef = useRef(isPlaying);

  const filteredTracks = useMemo(() => {
    if (!searchValue) return tracks;
    const query = searchValue.toLowerCase();
    return tracks.filter(
      (track) =>
        track.title.toLowerCase().includes(query) ||
        track.artist.toLowerCase().includes(query) ||
        track.album.toLowerCase().includes(query)
    );
  }, [searchValue]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.pause();
    audio.load();
    audio.currentTime = 0;

    if (isPlayingRef.current) {
      const playPromise = audio.play();
      playPromise?.catch(() => setIsPlaying(false));
    }
  }, [currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      const playPromise = audio.play();
      playPromise?.catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const handleSelectTrack = useCallback(
    (track: Track) => {
      if (track.id === currentTrack.id) {
        setIsPlaying((prev) => !prev);
        return;
      }
      setCurrentTrack(track);
      setProgress(0);
      setDuration(track.duration);
      setIsPlaying(true);
    },
    [currentTrack]
  );

  const handleNext = useCallback(
    (options?: { manual?: boolean }) => {
      if (!tracks.length) return;

      if (isShuffling) {
        const pool = tracks.filter((track) => track.id !== currentTrack.id);
        const randomTrack =
          pool[Math.floor(Math.random() * pool.length)] ?? currentTrack;
        setCurrentTrack(randomTrack);
        setProgress(0);
        setDuration(randomTrack.duration);
        setIsPlaying(true);
        return;
      }

      const currentIndex = tracks.findIndex(
        (track) => track.id === currentTrack.id
      );
      if (currentIndex === -1) {
        const first = tracks[0]!;
        setCurrentTrack(first);
        setProgress(0);
        setDuration(first.duration);
        setIsPlaying(true);
        return;
      }

      const isLast = currentIndex === tracks.length - 1;
      if (isLast) {
        if (repeatMode === "all" || options?.manual) {
          const first = tracks[0]!;
          setCurrentTrack(first);
          setProgress(0);
          setDuration(first.duration);
          setIsPlaying(true);
        } else {
          setIsPlaying(false);
        }
        return;
      }

      const nextTrack = tracks[currentIndex + 1]!;
      setCurrentTrack(nextTrack);
      setProgress(0);
      setDuration(nextTrack.duration);
      setIsPlaying(true);
    },
    [currentTrack, isShuffling, repeatMode]
  );

  const handlePrevious = useCallback(() => {
    if (!tracks.length) return;
    const audio = audioRef.current;
    if (audio && audio.currentTime > 5) {
      audio.currentTime = 0;
      setProgress(0);
      return;
    }

    if (isShuffling) {
      const pool = tracks.filter((track) => track.id !== currentTrack.id);
      if (!pool.length) return;
      const randomTrack = pool[Math.floor(Math.random() * pool.length)];
      setCurrentTrack(randomTrack);
      setProgress(0);
      setDuration(randomTrack.duration);
      setIsPlaying(true);
      return;
    }

    const currentIndex = tracks.findIndex(
      (track) => track.id === currentTrack.id
    );

    if (currentIndex <= 0) {
      const first = tracks[0]!;
      setCurrentTrack(first);
      setProgress(0);
      setDuration(first.duration);
      setIsPlaying(true);
      return;
    }

    const previousTrack = tracks[currentIndex - 1]!;
    setCurrentTrack(previousTrack);
    setProgress(0);
    setDuration(previousTrack.duration);
    setIsPlaying(true);
  }, [currentTrack, isShuffling]);

  const handleTimeUpdate = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setProgress(audio.currentTime);
  }, []);

  const handleLoadedMetadata = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const metadataDuration = Number.isFinite(audio.duration)
      ? audio.duration
      : currentTrack.duration;
    setDuration(metadataDuration);
    if (isPlayingRef.current) {
      const playPromise = audio.play();
      playPromise?.catch(() => setIsPlaying(false));
    }
  }, [currentTrack.duration]);

  const handleEnded = useCallback(() => {
    if (repeatMode === "one") {
      const audio = audioRef.current;
      if (!audio) return;
      audio.currentTime = 0;
      audio.play().catch(() => setIsPlaying(false));
      return;
    }
    handleNext();
  }, [handleNext, repeatMode]);

  const handleSeek = useCallback((value: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setProgress(value);
  }, []);

  const handleVolumeChange = useCallback((value: number) => {
    setVolume(value);
  }, []);

  const toggleShuffle = useCallback(() => {
    setIsShuffling((prev) => !prev);
  }, []);

  const toggleRepeat = useCallback(() => {
    setRepeatMode((prev) => {
      if (prev === "off") return "all";
      if (prev === "all") return "one";
      return "off";
    });
  }, []);

  const curatedSets = useMemo(
    () => [
      {
        title: "Code Flow",
        subtitle: "Hypnotic electronica for deep work",
        icon: BoltIcon,
        track: tracks[1],
      },
      {
        title: "Night Drive",
        subtitle: "Synthwave anthems to ride the neon sky",
        icon: SparklesIcon,
        track: tracks[5],
      },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0b0f16] to-[#111726] text-white">
      <div className="flex min-h-screen">
        <Sidebar playlists={playlists} />

        <main className="relative flex flex-1 flex-col overflow-hidden px-8 pb-36 pt-8">
          <TopBar
            searchValue={searchValue}
            onSearchChange={setSearchValue}
          />

          <section className="mt-8 grid gap-6 lg:grid-cols-[1.7fr_1fr]">
            <div
              className={clsx(
                "relative overflow-hidden rounded-[32px] border border-white/10 p-8 shadow-xl backdrop-blur",
                "bg-gradient-to-br",
                currentTrack.palette
              )}
            >
              <div className="absolute -right-36 -top-36 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
              <div className="relative flex flex-col gap-6 md:flex-row">
                <div className="relative h-48 w-48 flex-shrink-0 overflow-hidden rounded-3xl shadow-2xl shadow-black/30">
                  <Image
                    src={currentTrack.coverUrl}
                    alt={currentTrack.title}
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.4em] text-white/70">
                      Featured mix
                    </p>
                    <h1 className="text-4xl font-bold drop-shadow-sm md:text-5xl">
                      {currentTrack.title}
                    </h1>
                    <p className="text-sm text-white/80">
                      {currentTrack.artist} · {currentTrack.album}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
                      onClick={() => setIsPlaying((prev) => !prev)}
                    >
                      {isPlaying ? (
                        <>
                          <PauseIcon className="h-4 w-4" />
                          Pause
                        </>
                      ) : (
                        <>
                          <PlayIcon className="h-4 w-4" />
                          Play
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:text-white"
                      onClick={() => handleNext({ manual: true })}
                    >
                      Next up
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              {curatedSets.map(({ title, subtitle, icon: Icon, track }) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => handleSelectTrack(track)}
                  className="group flex items-center gap-4 rounded-3xl border border-white/5 bg-white/5 p-5 text-left transition hover:border-emerald-300/40 hover:bg-emerald-400/10"
                >
                  <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-2xl">
                    <Image
                      src={track.coverUrl}
                      alt={track.title}
                      fill
                      sizes="64px"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="text-xs text-zinc-400">{subtitle}</p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-200 ring-1 ring-emerald-300/40">
                    <Icon className="h-5 w-5" />
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="mt-8 flex-1 overflow-y-auto pr-2">
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-white">Good evening</h2>
                <p className="text-sm text-zinc-400">
                  Dive back into the playlists crafted for your coding flow.
                </p>
              </div>
              <TrackTable
                tracks={filteredTracks}
                currentTrackId={currentTrack.id}
                isPlaying={isPlaying}
                onTrackSelect={handleSelectTrack}
              />
            </div>
          </section>
        </main>

        <audio
          ref={audioRef}
          src={currentTrack.audioUrl}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleEnded}
          preload="metadata"
        />
      </div>

      <div className="fixed inset-x-6 bottom-6 z-50">
        <PlayerBar
          track={currentTrack}
          isPlaying={isPlaying}
          onPlayPause={() => setIsPlaying((prev) => !prev)}
          onNext={() => handleNext({ manual: true })}
          onPrevious={handlePrevious}
          progress={progress}
          duration={duration}
          onSeek={handleSeek}
          volume={volume}
          onVolumeChange={handleVolumeChange}
          isShuffling={isShuffling}
          onToggleShuffle={toggleShuffle}
          repeatMode={repeatMode}
          onToggleRepeat={toggleRepeat}
        />
      </div>
    </div>
  );
}
