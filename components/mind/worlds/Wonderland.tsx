"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { plate } from "@/lib/mind/plates";
import { pullBack } from "@/lib/mind/camera";
import { ASSUMPTIONS, PROBLEM, REFRAME, worldById } from "@/lib/mind/content";
import { FaceBadge, Hotspot, Reading, Tag, discover, useDiscovered } from "../parts";
import { WorldShell, type GoFn } from "../WorldShell";

const explore = plate("explore");
const vision = plate("vision");

export function Wonderland({ calm, onGo }: { calm: boolean; onGo: GoFn }) {
  const world = worldById("wonderland");
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = ASSUMPTIONS.find((a) => a.id === activeId);
  const allDone = useAllDone();

  const open = (id: string) => {
    setActiveId((cur) => (cur === id ? null : id));
    discover(id);
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || calm) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      pullBack(stage);
      gsap.from("[data-star]", {
        opacity: 0,
        scale: 0.2,
        duration: 0.9,
        stagger: 0.14,
        ease: "back.out(2)",
        scrollTrigger: { trigger: stage, start: "top 70%", once: true },
      });
    }, stage);
    return () => ctx.revert();
  }, [calm]);

  return (
    <WorldShell
      world={world}
      calm={calm}
      onGo={onGo}
      field="/mind/bg-explore.webp"
      lede={PROBLEM.setup}
    >
      <div className="grid gap-[2.5rem] lg:grid-cols-12 lg:items-center">
        {/* The scene: four assumption-stars hang in the sky above the stargazer. */}
        <div ref={stageRef} className="relative mx-auto w-full max-w-[34rem] lg:col-span-7 lg:max-w-none">
          <div className="mind-arch relative mx-auto aspect-[494/714] w-[min(100%,28rem,calc(70svh*494/714))] lg:mx-0">
            <div data-pull className="absolute inset-0">
              <Image
                src={explore.src}
                alt="Illustration: Winfred sits on a rocky ledge at night, looking up at a distant planet and a spiral galaxy."
                width={explore.w}
                height={explore.h}
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#15100f]/55 via-transparent to-transparent" />
            <FaceBadge mood={active?.face ?? "wonder"} className="absolute bottom-[1rem] left-[1rem]" />
          </div>

          {/* Thin constellation lines tie the stars together */}
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            {ASSUMPTIONS.slice(1).map((a, i) => (
              <line
                key={a.id}
                x1={ASSUMPTIONS[i].star.x}
                y1={ASSUMPTIONS[i].star.y}
                x2={a.star.x}
                y2={a.star.y}
                vectorEffect="non-scaling-stroke"
                strokeWidth="1"
                className="mind-flow stroke-[rgb(var(--w-a)/0.4)]"
              />
            ))}
          </svg>

          <ul className="mt-[1.25rem] flex flex-wrap gap-[0.5rem] lg:mt-0 lg:contents">
            {ASSUMPTIONS.map((a) => (
              <li key={a.id} data-star className="lg:contents">
                <Hotspot
                  id={a.id}
                  label={a.claim}
                  x={undefined}
                  y={undefined}
                  expanded={activeId === a.id}
                  controls="wonder-reading"
                  onOpen={() => open(a.id)}
                  className="lg:hidden"
                />
                <Hotspot
                  id={a.id}
                  label={a.claim}
                  x={a.star.x}
                  y={a.star.y}
                  expanded={activeId === a.id}
                  controls="wonder-reading"
                  onOpen={() => open(a.id)}
                  className="max-lg:hidden"
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <p className="mind-eyebrow">Step 01 · I meet the problem</p>
          <p className="mt-[0.6rem] font-display text-[1.35rem] leading-snug text-foreground">
            Four things everyone assumes. Open each star, and watch what happens to the question.
          </p>

          <Reading id="wonder-reading" empty="Choose a star. Nothing here is a test." className="mt-[1.5rem]">
            {active && (
              <div className="mind-fadein space-y-[0.7rem]">
                <Tag kind="reading">Assumption</Tag>
                <p className="font-display text-[1.15rem] leading-snug text-foreground line-through decoration-[rgb(var(--w-a)/0.7)]">
                  {active.claim}
                </p>
                <p className="text-brand-text-muted">{active.question}</p>
                <p className="text-foreground">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[rgb(var(--w-a))]">Shift </span>
                  {active.shift}
                </p>
              </div>
            )}
          </Reading>

          {/* The question itself changes once the assumptions are gone */}
          <div className="mt-[2rem]" aria-live="polite">
            <p className="font-mono text-[11px] uppercase tracking-widest text-brand-text-muted">Step 02 · I question the assumptions</p>
            <p className="mt-[0.5rem] font-display text-[1.5rem] leading-tight">
              <span className={allDone ? "text-brand-text-muted line-through decoration-[rgb(var(--w-a)/0.7)]" : "text-foreground"}>
                {REFRAME.from}
              </span>
              {allDone && (
                <span className="mind-fadein mt-[0.4rem] block text-[rgb(var(--w-a))]">{REFRAME.to}</span>
              )}
            </p>
            {!allDone && (
              <p className="mt-[0.5rem] text-sm text-brand-text-muted">Open all four stars to reframe it.</p>
            )}
          </div>

          <figure className="mt-[2rem] hidden items-center gap-[1rem] lg:flex">
            <div className="mind-arch relative aspect-[586/682] w-[5.5rem] shrink-0 !rounded-2xl">
              <Image
                src={vision.src}
                alt="Illustration: Winfred looks up with a glow of ideas behind her."
                fill
                sizes="88px"
                className="object-cover"
              />
            </div>
            <figcaption className="text-sm text-brand-text-muted">{PROBLEM.caveat}</figcaption>
          </figure>
          <p className="mt-[1.25rem] text-sm text-brand-text-muted lg:hidden">{PROBLEM.caveat}</p>
        </div>
      </div>
    </WorldShell>
  );
}

function useAllDone() {
  const a = useDiscovered(ASSUMPTIONS[0].id);
  const b = useDiscovered(ASSUMPTIONS[1].id);
  const c = useDiscovered(ASSUMPTIONS[2].id);
  const d = useDiscovered(ASSUMPTIONS[3].id);
  return a && b && c && d;
}
