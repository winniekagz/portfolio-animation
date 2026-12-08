"use client";

import { useRef } from "react";
import { Dialog } from "radix-ui";
import { Compass, X } from "lucide-react";
import { useMindState } from "@/hooks/useMindState";
import { discoveriesIn, WORLDS } from "@/lib/mind/content";

// Hand-placed positions (% of the map) so the six worlds read as a loose constellation, not a grid.
const POS: Record<string, { x: number; y: number }> = {
  wonderland: { x: 14, y: 70 },
  library: { x: 30, y: 28 },
  studio: { x: 50, y: 62 },
  connection: { x: 66, y: 24 },
  workshop: { x: 82, y: 58 },
  africa: { x: 90, y: 20 },
};

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onJump: (id: string) => void;
  returnFocusRef: React.RefObject<HTMLElement | null>;
};

/**
 * The Atlas: the same six worlds, but you choose the order. It is a constellation of doors, with a
 * plain list underneath that holds the same links (for keyboard, screen reader and small screens).
 */
export function AtlasOverlay({ open, onOpenChange, onJump, returnFocusRef }: Props) {
  const { journal } = useMindState();
  const jumped = useRef(false);

  const stats = WORLDS.map((w) => {
    const all = discoveriesIn(w.id);
    return { w, found: all.filter((d) => journal.includes(d.id)).length, total: all.length };
  });

  const go = (id: string) => {
    jumped.current = true;
    onOpenChange(false);
    // let the dialog unlock scrolling before we move the page
    window.setTimeout(() => onJump(id), 60);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-[#15100f]/90 backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content
          data-lenis-prevent
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            if (!jumped.current) returnFocusRef.current?.focus();
            jumped.current = false;
          }}
          className="fixed inset-0 z-[61] overflow-y-auto px-[1.25rem] pb-[2.5rem] pt-[1.25rem] focus:outline-none sm:px-[2rem] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
        >
          <div className="mx-auto max-w-5xl">
            <div className="flex items-start justify-between gap-[1rem]">
              <div>
                <p className="mind-eyebrow flex items-center gap-[0.5rem]">
                  <Compass className="size-[1rem]" aria-hidden /> The Atlas
                </p>
                <Dialog.Title className="mind-h2 mt-[0.6rem]">Choose your own order.</Dialog.Title>
                <Dialog.Description className="mind-lede mt-[0.6rem]">
                  Six worlds, one problem. Every world works on its own. Brighter stars have more of your discoveries in them.
                </Dialog.Description>
              </div>
              <Dialog.Close
                aria-label="Close the Atlas"
                className="rounded-full p-[0.6rem] text-foreground transition-colors hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-brand-accent"
              >
                <X className="size-[1.5rem]" aria-hidden />
              </Dialog.Close>
            </div>

            {/* Constellation (decorative duplicate of the list below, hidden from assistive tech) */}
            <div className="relative mt-[2rem] hidden aspect-[2.2/1] w-full sm:block" aria-hidden={false}>
              <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                {WORLDS.slice(1).map((w, i) => {
                  const a = POS[WORLDS[i].id];
                  const b = POS[w.id];
                  return (
                    <line
                      key={w.id}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      vectorEffect="non-scaling-stroke"
                      strokeWidth="1"
                      className="mind-flow stroke-[rgb(224_168_198/0.4)]"
                    />
                  );
                })}
              </svg>
              {stats.map(({ w, found, total }) => {
                const p = POS[w.id];
                const glow = 0.35 + 0.65 * (found / total);
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => go(w.id)}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  >
                    <span
                      aria-hidden
                      className="mx-auto block size-[1.1rem] rounded-full transition-transform group-hover:scale-125"
                      style={{
                        background: `rgb(${w.palette.a})`,
                        opacity: glow,
                        boxShadow: `0 0 ${1 + 2 * glow}rem rgb(${w.palette.a})`,
                      }}
                    />
                    <span className="mt-[0.5rem] block whitespace-nowrap font-display text-[1.05rem] text-foreground">{w.short}</span>
                    <span className="block font-mono text-[11px] text-brand-text-muted">
                      {found}/{total}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* The same doors as a plain, always-available list */}
            <ol className="mt-[2rem] divide-y divide-white/10 border-y border-white/10 sm:mt-[1rem]">
              {stats.map(({ w, found, total }) => (
                <li key={w.id}>
                  <button
                    type="button"
                    onClick={() => go(w.id)}
                    className="flex min-h-[3.5rem] w-full items-baseline gap-[1rem] px-[0.25rem] py-[0.9rem] text-left transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-brand-accent"
                  >
                    <span className="font-mono text-xs text-brand-accent">{String(w.index).padStart(2, "0")}</span>
                    <span className="flex-1">
                      <span className="block font-display text-[1.2rem] text-foreground">{w.title}</span>
                      <span className="block text-sm text-brand-text-muted">{w.ribbon}</span>
                    </span>
                    <span className="font-mono text-xs text-brand-text-muted">
                      {found}/{total}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
