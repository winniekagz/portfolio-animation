"use client";

import Image from "next/image";
import { useMindState } from "@/hooks/useMindState";
import { addToJournal } from "@/lib/mind/store";
import { faceSrc, type FaceMood } from "@/lib/mind/faces";
import { cn } from "@/lib/utils";

/** True once this discovery id is in the journal. */
export function useDiscovered(id: string) {
  const { journal } = useMindState();
  return journal.includes(id);
}

export const discover = addToJournal;

type HotspotProps = {
  id: string;
  label: string;
  /** position in % of the nearest positioned ancestor; omit for inline use */
  x?: number;
  y?: number;
  expanded?: boolean;
  pressed?: boolean;
  controls?: string;
  onOpen: () => void;
  className?: string;
};

/** A discoverable point: pulsing dot + always-visible text label. Real <button>, keyboard and touch friendly. */
export function Hotspot({ id, label, x, y, expanded, pressed, controls, onOpen, className }: HotspotProps) {
  const done = useDiscovered(id);
  const inline = x === undefined || y === undefined;
  return (
    <button
      type="button"
      data-hot={id}
      data-done={done}
      data-inline={inline}
      aria-expanded={expanded}
      aria-pressed={pressed}
      aria-controls={controls}
      onClick={onOpen}
      className={cn("mind-hot", className)}
      style={inline ? undefined : { left: `${x}%`, top: `${y}%` }}
    >
      <span className="mind-hot-dot" aria-hidden />
      <span className="mind-hot-label">{label}</span>
      {done && <span className="sr-only"> (already discovered)</span>}
    </button>
  );
}

/** The character's current expression, drawn from the expression sheet. */
export function FaceBadge({ mood, className }: { mood: FaceMood; className?: string }) {
  return (
    <div
      className={cn("relative size-[3.5rem] overflow-hidden rounded-full border-2 shadow-lg", className)}
      style={{ borderColor: "rgb(var(--w-a))" }}
    >
      <Image
        key={mood}
        src={faceSrc(mood)}
        alt={`Winfred's expression: ${mood}`}
        fill
        sizes="56px"
        className="mind-fadein object-cover"
      />
    </div>
  );
}

/** Typographic reading area for whatever hotspot is open. Announced politely; no card chrome. */
export function Reading({
  id,
  children,
  empty,
  className,
}: {
  id: string;
  children?: React.ReactNode;
  empty: string;
  className?: string;
}) {
  return (
    <div id={id} role="region" aria-live="polite" className={cn("mind-rule min-h-[7rem]", className)}>
      {children ? children : <p className="text-sm italic text-brand-text-muted">{empty}</p>}
    </div>
  );
}

/** Small mono tag used to separate documented facts from interpretation. */
export function Tag({ kind, children }: { kind: "documented" | "reading" | "open" | "applied" | "draft"; children: React.ReactNode }) {
  const tone =
    kind === "documented"
      ? "border-[#3faf82] text-[#3faf82]"
      : kind === "open" || kind === "draft"
        ? "border-brand-text-muted text-brand-text-muted"
        : "border-[rgb(var(--w-a))] text-[rgb(var(--w-a))]";
  return (
    <span className={cn("inline-block rounded-full border px-[0.6rem] py-[0.1rem] font-mono text-[11px] uppercase tracking-widest", tone)}>
      {children}
    </span>
  );
}
