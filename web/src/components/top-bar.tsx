"use client";

import { BellIcon, UserCircleIcon } from "@heroicons/react/24/solid";

type TopBarProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
};

export function TopBar({ searchValue, onSearchChange }: TopBarProps) {
  return (
    <header className="flex items-center justify-between gap-4">
      <div className="relative flex-1">
        <input
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="What do you want to listen to?"
          className="w-full rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white outline-none transition focus:border-emerald-400"
        />
        <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-xs uppercase tracking-wide text-emerald-300">
          Search
        </span>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          aria-label="Notifications"
        >
          <BellIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
        >
          <UserCircleIcon className="h-6 w-6 text-emerald-300" />
          Aurora
        </button>
      </div>
    </header>
  );
}

