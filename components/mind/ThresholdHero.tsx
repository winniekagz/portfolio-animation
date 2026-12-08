"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, Compass } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { plate } from "@/lib/mind/plates";
import { PROBLEM } from "@/lib/mind/content";
import { AmbientCanvas } from "./AmbientCanvas";

const portrait = plate("portrait");
const QUESTION = ["Why", "does", "a", "new", "app", "start", "with", "no", "one", "on", "it"];

type Props = {
  calm: boolean;
  onNavigate: (e: React.MouseEvent<HTMLElement>, id: string) => void;
  onAtlas: () => void;
};

export function ThresholdHero({ calm, onNavigate, onAtlas }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);

  // Entrance choreography (skipped entirely when calm: content is already visible).
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || calm) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-hero-kicker]", { opacity: 0, y: 14, duration: 0.6 })
        .from("[data-hero-word]", { yPercent: 110, duration: 0.9, stagger: 0.06 }, "-=0.3")
        .from("[data-hero-sub]", { opacity: 0, y: 18, duration: 0.8 }, "-=0.4")
        .from("[data-hero-cta]", { opacity: 0, y: 18, duration: 0.7, stagger: 0.1 }, "-=0.5")
        .from(
          "[data-hero-portrait]",
          { autoAlpha: 0, scale: 0.94, y: 28, duration: 1.3, ease: "power2.out" },
          0.15,
        );

      // Slow orbit ring behind the portrait.
      if (ringRef.current) {
        gsap.to(ringRef.current, { rotate: 360, duration: 140, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
      }

      // Pointer parallax: three layers at different depths. Fine pointers only.
      const portrait = portraitRef.current;
      if (portrait && window.matchMedia("(pointer: fine)").matches) {
        const img = portrait.querySelector<HTMLElement>("[data-parallax-img]");
        const glow = root.querySelectorAll<HTMLElement>("[data-parallax-glow]");
        const toX = img && gsap.quickTo(img, "x", { duration: 0.9, ease: "power3.out" });
        const toY = img && gsap.quickTo(img, "y", { duration: 0.9, ease: "power3.out" });
        const gx = Array.from(glow).map((g) => gsap.quickTo(g, "x", { duration: 1.6, ease: "power3.out" }));
        const gy = Array.from(glow).map((g) => gsap.quickTo(g, "y", { duration: 1.6, ease: "power3.out" }));
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          toX?.(nx * -18);
          toY?.(ny * -14);
          gx.forEach((q, i) => q(nx * (i % 2 ? 46 : -34)));
          gy.forEach((q, i) => q(ny * (i % 2 ? 34 : -28)));
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      }
    }, root);

    return () => ctx.revert();
  }, [calm]);

  return (
    <section
      id="threshold"
      ref={rootRef}
      tabIndex={-1}
      aria-labelledby="threshold-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden pb-12 pt-32 outline-none md:pt-20"
    >
      {/* Atmosphere, back to front */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-brand-bg" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 60% at 18% 12%, rgb(75 31 53 / 0.85), transparent 70%), radial-gradient(55% 50% at 88% 88%, rgb(28 122 82 / 0.28), transparent 70%)",
        }}
      />
      <div data-parallax-glow aria-hidden className="absolute -left-[10%] top-[8%] -z-10 h-[46vmax] w-[46vmax]">
        <div className="mind-aurora h-full w-full rounded-full bg-brand-aubergine-2/40 blur-[110px]" />
      </div>
      <div data-parallax-glow aria-hidden className="absolute -right-[12%] bottom-[-6%] -z-10 h-[40vmax] w-[40vmax]">
        <div className="mind-aurora mind-aurora-b h-full w-full rounded-full bg-brand-accent/15 blur-[120px]" />
      </div>
      <AmbientCanvas calm={calm} className="absolute inset-0 -z-10 h-full w-full" />
      <div aria-hidden className="mind-grain pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-b from-transparent to-brand-bg"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-[1.25rem] sm:px-[2rem] lg:grid-cols-12 lg:gap-8">
        {/* Portrait: independently layered (ring, plate, image) */}
        <div className="order-first flex justify-center lg:order-last lg:col-span-5">
          <div data-hero-portrait ref={portraitRef} className="relative">
            <svg
              ref={ringRef}
              aria-hidden
              viewBox="0 0 200 200"
              className="absolute left-1/2 top-1/2 h-[135%] w-[135%] -translate-x-1/2 -translate-y-1/2 text-brand-accent/40"
            >
              <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="0.35" strokeDasharray="1 5" />
              <circle cx="100" cy="100" r="84" fill="none" stroke="currentColor" strokeWidth="0.25" />
              <circle cx="100" cy="2" r="1.8" fill="currentColor" />
              <circle cx="16" cy="100" r="1.1" fill="currentColor" />
            </svg>
            <div data-parallax-img className="relative aspect-[970/1166] h-[34svh] overflow-hidden rounded-3xl border border-border shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)] sm:h-[44svh] lg:h-[min(66svh,640px)]">
              <div className="absolute inset-0">
                <Image
                  src={portrait.src}
                  alt="Illustrated portrait of Winfred: curly amber hair, headphones with a planet emblem, in front of a nebula."
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 60vw"
                  className="object-cover"
                />
              </div>
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-brand-bg/60 via-transparent to-transparent" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p data-hero-kicker className="font-mono text-xs uppercase tracking-[0.22em] text-brand-accent">
            The Curious Mind · Winfred Kagendo
          </p>

          <h1
            id="threshold-title"
            className="mt-4 font-display text-[clamp(2.1rem,4.2vw+0.4rem,4.4rem)] font-medium leading-[1.04] tracking-tight text-foreground"
          >
            {QUESTION.map((w, i) => (
              <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span data-hero-word className="inline-block">
                  {w}
                </span>
              </span>
            ))}
            <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <span data-hero-word className="inline-block text-brand-accent">
                yet?
              </span>
            </span>
          </h1>

          <p data-hero-sub className="mt-5 max-w-xl text-base leading-relaxed text-brand-text-muted sm:text-lg">
            One problem, six worlds. Watch how I pull it apart: questioning it, reading around it, borrowing from
            other minds, drawing it, simulating it, and asking what changes in an African city.
          </p>
          <p data-hero-sub className="mt-3 max-w-xl font-mono text-xs leading-relaxed text-brand-text-muted">
            {PROBLEM.caveat}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              data-hero-cta
              href="#wonderland"
              onClick={(e) => onNavigate(e, "wonderland")}
              className="group inline-flex items-center gap-2 rounded-full bg-brand-accent px-6 py-3.5 font-body text-sm font-semibold text-brand-bg transition-colors hover:bg-brand-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
            >
              Begin the Thread
              <ArrowRight className="size-[1rem] transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <button
              data-hero-cta
              type="button"
              onClick={onAtlas}
              className="inline-flex items-center gap-2 rounded-full border border-brand-accent/50 px-6 py-3.5 font-body text-sm font-semibold text-foreground transition-colors hover:border-brand-accent hover:bg-brand-accent/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
            >
              <Compass className="size-[1rem]" aria-hidden />
              Explore the Atlas
            </button>
          </div>
          <p data-hero-cta className="mt-4 font-mono text-xs text-brand-text-muted">
            Two ways in. Take either; there is no wrong door.
          </p>
        </div>
      </div>
    </section>
  );
}
