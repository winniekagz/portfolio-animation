"use client";

import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { cn } from "@/lib/utils";
import { setCalm } from "@/lib/mind/store";
import { useMindState } from "@/hooks/useMindState";
import { DISCOVERIES, WORLDS } from "@/lib/mind/content";
import { DiscoveryJournal } from "./DiscoveryJournal";

export const CHAPTERS = [
  { id: "threshold", label: "Start" },
  ...WORLDS.map((w) => ({ id: w.id, label: w.short })),
  { id: "laboratory", label: "Laboratory" },
] as const;

type Props = {
  activeId: string;
  reduced: boolean;
  onNavigate: (e: React.MouseEvent<HTMLElement>, id: string) => void;
  onAtlas: () => void;
};

export function MindHeader({ activeId, reduced, onNavigate, onAtlas }: Props) {
  const { calm: chosen, journal } = useMindState();
  const pressed = reduced || chosen;
  const found = DISCOVERIES.filter((d) => journal.includes(d.id)).length;
  const worldIdx = WORLDS.findIndex((w) => w.id === activeId);
  const progress = worldIdx >= 0 ? (worldIdx + 1) / WORLDS.length : activeId === "laboratory" ? 1 : 0;

  const nav = (
    <ul className="flex items-center gap-[0.25rem]">
      {CHAPTERS.map((c) => {
        const active = activeId === c.id;
        return (
          <li key={c.id}>
            <a
              href={`#${c.id}`}
              onClick={(e) => onNavigate(e, c.id)}
              aria-current={active ? "location" : undefined}
              className={cn(
                "inline-flex min-h-[2.25rem] items-center whitespace-nowrap rounded-full px-[0.7rem] font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent",
                active ? "bg-brand-accent text-brand-bg" : "text-brand-text-muted hover:text-foreground",
              )}
            >
              {c.label}
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-brand-bg/75 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-[0.5rem] px-[1.25rem] sm:px-[2rem]">
        <div className="flex items-center gap-[1rem]">
          <Link
            href="/"
            className="inline-flex min-h-[2.25rem] items-center gap-1.5 font-mono text-xs text-brand-text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            <ArrowLeft className="size-[0.875rem]" aria-hidden />
            Labs
          </Link>
          <span className="hidden whitespace-nowrap font-display text-sm font-medium text-foreground xl:inline">The Curious Mind</span>
        </div>

        <nav aria-label="Chapters" className="hidden min-w-0 overflow-x-auto lg:block [scrollbar-width:none]">
          {nav}
        </nav>

        <div className="flex items-center gap-[0.5rem]">
          <button
            type="button"
            onClick={onAtlas}
            className="inline-flex h-9 items-center gap-[0.5rem] whitespace-nowrap rounded-full border border-border px-[0.75rem] font-mono text-xs text-foreground transition-colors hover:border-brand-accent hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            <Compass className="size-[1rem]" aria-hidden />
            <span className="hidden sm:inline">Atlas</span>
            <span className="sr-only sm:hidden">Atlas</span>
          </button>
          <button
            type="button"
            aria-pressed={pressed}
            disabled={reduced}
            onClick={() => setCalm(!chosen)}
            title={reduced ? "Your system already asks for reduced motion" : undefined}
            className="inline-flex h-9 items-center whitespace-nowrap rounded-full border border-border px-[0.75rem] font-mono text-xs text-foreground transition-colors hover:border-brand-accent disabled:cursor-not-allowed disabled:opacity-60 aria-pressed:border-brand-accent aria-pressed:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            <span className="hidden sm:inline">Calm motion:&nbsp;</span>
            <span className="sm:hidden">Calm:&nbsp;</span>
            {pressed ? "on" : "off"}
          </button>
          <DiscoveryJournal />
        </div>
      </div>

      <nav aria-label="Chapters" className="overflow-x-auto border-t border-border px-[1.25rem] py-[0.2rem] lg:hidden [scrollbar-width:none]">
        {nav}
      </nav>

      {/* The thread: how far through the six worlds you are */}
      <div className="relative h-[2px] bg-white/10" role="presentation">
        <div className="absolute inset-y-0 left-0 bg-brand-accent transition-[width] duration-700" style={{ width: `${progress * 100}%` }} />
      </div>
      <p className="sr-only" aria-live="polite">
        {found} of {DISCOVERIES.length} discoveries found.
      </p>
    </header>
  );
}
