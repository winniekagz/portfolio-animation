"use client";

import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useMindState } from "@/hooks/useMindState";
import { discoveriesIn, WORLDS, type World } from "@/lib/mind/content";
import { AmbientCanvas } from "./AmbientCanvas";
import { cn } from "@/lib/utils";

export type GoFn = (e: React.MouseEvent<HTMLElement>, id: string) => void;

type Props = {
  world: World;
  calm: boolean;
  onGo: GoFn;
  /** one blurred colour field from the plate manifest, e.g. "/mind/bg-explore.webp" */
  field: string;
  lede: string;
  children: React.ReactNode;
  className?: string;
};

/**
 * Common frame for each world: a palette-tinted backdrop that irises open as the camera arrives,
 * drifting particles, the world title, and the "where the problem stands" ribbon.
 * Text is always visible; only decoration is scroll-animated.
 */
export function WorldShell({ world, calm, onGo, field, lede, children, className }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const { journal } = useMindState();
  const mine = discoveriesIn(world.id);
  const found = mine.filter((d) => journal.includes(d.id)).length;
  const next = WORLDS[world.index] as World | undefined;
  const vars = { "--w-a": world.palette.a, "--w-b": world.palette.b } as React.CSSProperties;

  useEffect(() => {
    const root = rootRef.current;
    if (!root || calm) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Camera iris: the world's backdrop opens like a lens as you arrive.
      gsap.fromTo(
        "[data-iris]",
        { clipPath: "circle(22% at 50% 30%)" },
        {
          clipPath: "circle(140% at 50% 30%)",
          ease: "none",
          scrollTrigger: { trigger: root, start: "top 92%", end: "top 8%", scrub: true },
        },
      );
      // Slow push-in on the backdrop across the whole world.
      gsap.fromTo(
        "[data-push]",
        { scale: 1.12, yPercent: -3 },
        { scale: 1, yPercent: 3, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } },
      );
    }, root);
    return () => ctx.revert();
  }, [calm]);

  return (
    <section
      id={world.id}
      ref={rootRef}
      tabIndex={-1}
      aria-labelledby={`${world.id}-title`}
      style={vars}
      className={cn("relative isolate scroll-mt-14 overflow-hidden outline-none", className)}
    >
      <div aria-hidden data-iris className="absolute inset-0 -z-10">
        <div data-push className="absolute inset-[-6%]">
          <div
            className="absolute inset-0 scale-110 bg-cover bg-center blur-[48px] saturate-150"
            style={{ backgroundImage: `url(${field})`, opacity: 0.85 }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 50% at 20% 15%, rgb(var(--w-b) / 0.7), transparent 70%), radial-gradient(50% 45% at 85% 85%, rgb(var(--w-a) / 0.18), transparent 70%)",
            }}
          />
        </div>
        <div className="absolute inset-0 bg-[#15100f]/55" />
        <AmbientCanvas calm={calm} className="absolute inset-0 h-full w-full" colors={[world.palette.a.replaceAll(" ", ","), "255,255,255"]} />
        <div className="mind-grain pointer-events-none absolute inset-0" />
        <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-brand-bg to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-brand-bg to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-[1.25rem] pb-[3.5rem] pt-[6rem] sm:px-[2rem] lg:pt-[7rem]">
        <header className="max-w-2xl">
          <p className="mind-eyebrow">
            World {String(world.index).padStart(2, "0")} · {world.steps.length > 1 ? "Steps" : "Step"}: {world.steps.join(" / ")}
          </p>
          <h2 id={`${world.id}-title`} className="mind-h2 mt-[0.9rem]">
            {world.title}
          </h2>
          <p className="mind-lede mt-[1rem]">{lede}</p>
        </header>

        <div className="mt-[2.5rem]">{children}</div>

        <footer className="mt-[3rem] flex flex-wrap items-end justify-between gap-[1.5rem] border-t border-white/10 pt-[1.25rem]">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-widest text-brand-text-muted">Where the problem stands</p>
            <p className="mt-[0.4rem] font-display text-lg leading-snug text-foreground">{world.ribbon}</p>
            <p className="mt-[0.5rem] font-mono text-[11px] text-brand-text-muted" data-found={found}>
              {found} of {mine.length} discoveries here
            </p>
          </div>
          {next ? (
            <a
              href={`#${next.id}`}
              onClick={(e) => onGo(e, next.id)}
              className="mind-btn"
              aria-label={`Next world: ${next.title}`}
            >
              Next: {next.short}
              <ArrowDown className="size-[1rem]" aria-hidden />
            </a>
          ) : (
            <a href="#laboratory" onClick={(e) => onGo(e, "laboratory")} className="mind-btn">
              On to the Laboratory
              <ArrowDown className="size-[1rem]" aria-hidden />
            </a>
          )}
        </footer>
      </div>
    </section>
  );
}
