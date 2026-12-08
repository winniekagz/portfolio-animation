"use client";

import { Dialog } from "radix-ui";
import { BookOpen, X } from "lucide-react";
import { useMindState } from "@/hooks/useMindState";
import { clearJournal } from "@/lib/mind/store";
import { DISCOVERIES, WORLDS, discoveryById } from "@/lib/mind/content";

export function DiscoveryJournal() {
  const { journal } = useMindState();
  // Ignore ids from older versions of the story that no longer exist.
  const entries = journal.flatMap((id) => {
    const d = discoveryById(id);
    return d ? [d] : [];
  });

  return (
    <Dialog.Root>
      <Dialog.Trigger className="inline-flex h-9 items-center gap-[0.5rem] whitespace-nowrap rounded-full border border-border px-[0.75rem] font-mono text-xs text-foreground transition-colors hover:border-brand-accent hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent">
        <BookOpen className="size-[1rem]" aria-hidden />
        <span className="hidden sm:inline">Journal</span>
        <span
          aria-label={`${entries.length} of ${DISCOVERIES.length} discoveries`}
          className="rounded-full bg-brand-accent px-1.5 py-px text-[11px] font-semibold text-brand-bg"
        >
          {entries.length}
        </span>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content
          data-lenis-prevent
          className="fixed right-0 top-0 z-[61] flex h-full w-full max-w-md flex-col border-l border-border bg-brand-surface p-[1.5rem] shadow-2xl focus:outline-none data-[state=open]:animate-in data-[state=open]:slide-in-from-right data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right"
        >
          <div className="flex items-start justify-between gap-[1rem]">
            <div>
              <Dialog.Title className="font-display text-2xl font-medium text-foreground">Discovery journal</Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-brand-text-muted">
                {entries.length} of {DISCOVERIES.length} found. Saved in this browser only.
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Close journal"
              className="rounded-full p-2 text-foreground transition-colors hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-brand-accent"
            >
              <X className="size-[1.25rem]" aria-hidden />
            </Dialog.Close>
          </div>

          <div className="mt-[1.5rem] flex-1 overflow-y-auto pr-[0.25rem]">
            {entries.length === 0 ? (
              <p className="text-brand-text-muted">Nothing yet. Open a star, a book or a link in any world and it is kept here.</p>
            ) : (
              WORLDS.map((w) => {
                const mine = entries.filter((d) => d.world === w.id);
                if (!mine.length) return null;
                return (
                  <section key={w.id} className="mb-[1.5rem]">
                    <h3 className="font-mono text-[11px] uppercase tracking-widest text-brand-accent">
                      {String(w.index).padStart(2, "0")} · {w.title}
                    </h3>
                    <ul className="mt-[0.6rem] space-y-[0.9rem]">
                      {mine.map((d) => (
                        <li key={d.id} className="border-l border-brand-accent/40 pl-[0.8rem]">
                          <p className="font-mono text-[10px] uppercase tracking-widest text-brand-text-muted">{d.kind}</p>
                          <p className="font-display text-[1.05rem] leading-snug text-foreground">{d.title}</p>
                          <p className="mt-[0.2rem] text-sm leading-relaxed text-brand-text-muted">{d.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })
            )}
          </div>

          {entries.length > 0 && (
            <button
              type="button"
              onClick={clearJournal}
              className="mt-4 self-start font-mono text-xs text-brand-text-muted underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-brand-accent"
            >
              Clear journal
            </button>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
