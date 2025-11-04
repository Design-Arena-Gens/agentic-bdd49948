"use client";

import {
  HomeIcon,
  MagnifyingGlassIcon,
  MusicalNoteIcon,
  PlusCircleIcon,
  BookmarkIcon,
} from "@heroicons/react/24/solid";
import Link from "next/link";

const navLinks = [
  { label: "Home", icon: HomeIcon },
  { label: "Search", icon: MagnifyingGlassIcon },
  { label: "Library", icon: MusicalNoteIcon },
];

type SidebarProps = {
  playlists: string[];
};

export function Sidebar({ playlists }: SidebarProps) {
  return (
    <aside className="flex h-full w-64 flex-shrink-0 flex-col gap-4 bg-black/40 p-6 text-sm text-zinc-300 backdrop-blur-xl">
      <div>
        <Link href="/" className="block text-lg font-semibold text-white">
          Pulsefy
        </Link>
        <p className="mt-1 text-xs text-zinc-500">
          Music for deep focus & inspiration
        </p>
      </div>

      <nav className="space-y-2">
        {navLinks.map(({ label, icon: Icon }) => (
          <button
            key={label}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left font-medium transition hover:bg-white/10 hover:text-white"
            type="button"
          >
            <Icon className="h-5 w-5 text-zinc-400" />
            {label}
          </button>
        ))}

        <div className="mt-6 space-y-2 border-t border-white/5 pt-4 text-xs uppercase tracking-[0.2em] text-zinc-500">
          <p>Playlists</p>
          <div className="flex items-center gap-2 rounded-md px-3 py-2 transition hover:bg-white/10 hover:text-white">
            <PlusCircleIcon className="h-4 w-4" />
            Create Playlist
          </div>
          <div className="flex items-center gap-2 rounded-md px-3 py-2 transition hover:bg-white/10 hover:text-white">
            <BookmarkIcon className="h-4 w-4" />
            Liked Songs
          </div>
        </div>
      </nav>

      <div className="h-px bg-white/5" />

      <div className="scrollbar-thin flex-1 overflow-auto">
        <ul className="space-y-2">
          {playlists.map((playlist) => (
            <li key={playlist}>
              <button
                type="button"
                className="w-full rounded-md px-3 py-2 text-left text-sm text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                {playlist}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-1 text-xs text-zinc-500">
        <p>© {new Date().getFullYear()} Pulsefy</p>
        <p className="text-zinc-600">Privacy · Terms · Cookies</p>
      </div>
    </aside>
  );
}

