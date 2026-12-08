"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { plate } from "@/lib/mind/plates";
import { pullBack } from "@/lib/mind/camera";
import { worldById } from "@/lib/mind/content";
import { simulate, WEEKS, type Strategy } from "@/lib/mind/sim";
import { FaceBadge, Reading, discover } from "../parts";
import { WorldShell, type GoFn } from "../WorldShell";

const architecture = plate("architecture");
const process = plate("process");
const lab = plate("lab");

const RUN_ID: Record<string, string> = {
  "spread-false": "exp-spread-plain",
  "spread-true": "exp-spread-bonus",
  "core-false": "exp-core-plain",
  "core-true": "exp-core-bonus",
};

const W = 100;
const H = 56;
const x = (week: number) => ((week - 1) / (WEEKS - 1)) * W;
const y = (conv: number) => H - conv * H;

export function Workshop({ calm, onGo }: { calm: boolean; onGo: GoFn }) {
  const world = worldById("workshop");
  const rootRef = useRef<HTMLDivElement>(null);
  const [strategy, setStrategy] = useState<Strategy>("spread");
  const [guarantee, setGuarantee] = useState(false);
  const [seed, setSeed] = useState(40);
  const [ran, setRan] = useState(false);

  const series = useMemo(() => simulate({ strategy, guarantee, seed }), [strategy, guarantee, seed]);
  const last = series[series.length - 1];
  const first = series[0];
  const path = series.map((p, i) => `${i ? "L" : "M"}${x(p.week).toFixed(2)} ${y(p.conv).toFixed(2)}`).join(" ");
  const verdict = last.conv >= 0.6 ? "takes off" : last.conv >= 0.3 ? "stalls" : "collapses";

  // Keep both strategies drawn for comparison.
  const ghost = useMemo(() => {
    const other: Strategy = strategy === "spread" ? "core" : "spread";
    return simulate({ strategy: other, guarantee, seed })
      .map((p, i) => `${i ? "L" : "M"}${x(p.week).toFixed(2)} ${y(p.conv).toFixed(2)}`)
      .join(" ");
  }, [strategy, guarantee, seed]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || calm) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      pullBack(root);
      gsap.from("[data-bench]", {
        opacity: 0,
        y: 28,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 70%", once: true },
      });
    }, root);
    return () => ctx.revert();
  }, [calm]);

  // Re-draw the line each time the visitor changes a setting.
  useEffect(() => {
    if (calm) return;
    const el = document.querySelector<SVGPathElement>("[data-curve]");
    if (!el) return;
    const len = el.getTotalLength();
    gsap.fromTo(el, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.out" });
  }, [path, calm]);

  const run = () => {
    setRan(true);
    discover(RUN_ID[`${strategy}-${guarantee}`]);
  };

  return (
    <WorldShell
      world={world}
      calm={calm}
      onGo={onGo}
      field="/mind/bg-collage.webp"
      lede="I draw it first. Then I stop believing my drawing and make it run. Below is a deliberately small model of the cold start. Change one thing at a time and see which decision the loop rewards."
    >
      <div ref={rootRef} className="space-y-[3rem]">
        {/* Step 07: draw it. Blueprint strip, panned like a camera across the drawing. */}
        <div>
          <p className="mind-eyebrow">Step 07 · I draw and visualise solutions</p>
          <div className="mind-arch relative mx-auto mt-[1rem] aspect-[1032/354] w-full max-w-[64rem] !rounded-3xl">
            <div data-pull className="absolute inset-0">
              <Image
                src={architecture.src}
                alt="Illustration: Winfred sketches in an open notebook beside a glowing pink wireframe of a building."
                width={architecture.w}
                height={architecture.h}
                sizes="(min-width: 1024px) 64rem, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#15100f]/55 via-transparent to-transparent" />
            <svg aria-hidden viewBox="0 0 100 40" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block">
              <g fill="none" stroke="rgb(var(--w-a))" strokeWidth="1" vectorEffect="non-scaling-stroke" className="mind-flow" opacity="0.8">
                <path d="M52 30 C 60 12, 74 12, 82 24" vectorEffect="non-scaling-stroke" />
                <path d="M52 30 C 62 36, 76 36, 88 30" vectorEffect="non-scaling-stroke" />
              </g>
            </svg>
            <p className="absolute bottom-[0.9rem] right-[0.9rem] hidden max-w-[16rem] rounded-xl bg-[#15100f]/70 px-[0.8rem] py-[0.5rem] text-sm text-foreground backdrop-blur sm:block">
              Two sketches: <strong>spread thin</strong> across the city, or <strong>one dense core</strong>.
            </p>
          </div>
          <p className="mt-[0.75rem] text-sm text-brand-text-muted sm:hidden">
            Two sketches: <strong className="text-foreground">spread thin</strong> across the city, or <strong className="text-foreground">one dense core</strong>.
          </p>
        </div>

        {/* Steps 08 + 09: simulate decisions, build the experiment */}
        <div className="grid gap-[2rem] lg:grid-cols-12">
          <div data-bench className="lg:col-span-4">
            <p className="mind-eyebrow">Step 08 · I simulate the decisions</p>

            <div className="mt-[1rem] space-y-[1.5rem]">
              <fieldset>
                <legend className="font-mono text-[11px] uppercase tracking-widest text-brand-text-muted">Where do we launch?</legend>
                <div className="mt-[0.5rem] flex flex-wrap gap-[0.5rem]">
                  <button type="button" className="mind-btn" aria-pressed={strategy === "spread"} onClick={() => { setStrategy("spread"); setRan(false); }}>
                    Whole city, thin
                  </button>
                  <button type="button" className="mind-btn" aria-pressed={strategy === "core"} onClick={() => { setStrategy("core"); setRan(false); }}>
                    One core zone
                  </button>
                </div>
              </fieldset>

              <fieldset>
                <legend className="font-mono text-[11px] uppercase tracking-widest text-brand-text-muted">Guarantee driver earnings?</legend>
                <div className="mt-[0.5rem] flex flex-wrap gap-[0.5rem]">
                  <button type="button" className="mind-btn" aria-pressed={!guarantee} onClick={() => { setGuarantee(false); setRan(false); }}>
                    No
                  </button>
                  <button type="button" className="mind-btn" aria-pressed={guarantee} onClick={() => { setGuarantee(true); setRan(false); }}>
                    Yes, while thin
                  </button>
                </div>
              </fieldset>

              <div>
                <label htmlFor="seed" className="font-mono text-[11px] uppercase tracking-widest text-brand-text-muted">
                  Drivers online on day one: <span className="text-foreground">{seed}</span>
                </label>
                <input
                  id="seed"
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={seed}
                  onChange={(e) => { setSeed(Number(e.target.value)); setRan(false); }}
                  className="mt-[0.25rem] block h-[2.5rem] w-full accent-[rgb(var(--w-a))]"
                />
              </div>

              <button type="button" className="mind-btn !bg-[rgb(var(--w-a)/0.2)]" onClick={run} aria-describedby="wk-result">
                Run 12 weeks
              </button>
            </div>
          </div>

          <div data-bench className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-brand-text-muted">Share of ride requests that become rides</p>
            <div className="relative mt-[0.5rem] rounded-2xl border border-white/10 bg-[#15100f]/55 p-[0.9rem]">
              <svg
                viewBox={`-6 -4 ${W + 10} ${H + 14}`}
                role="img"
                aria-label={`Line chart, 12 weeks. With your settings, the share of requests that become rides moves from ${Math.round(first.conv * 100)} percent to ${Math.round(last.conv * 100)} percent. The dotted line shows the other launch strategy.`}
                className="block h-auto w-full"
              >
                {[0, 0.25, 0.5, 0.75, 1].map((v) => (
                  <g key={v}>
                    <line x1="0" x2={W} y1={y(v)} y2={y(v)} stroke="rgb(255 255 255 / 0.1)" strokeWidth="0.3" />
                    <text x="-1.5" y={y(v) + 1} textAnchor="end" fontSize="3" fill="rgb(243 231 238 / 0.7)">
                      {Math.round(v * 100)}%
                    </text>
                  </g>
                ))}
                {[1, 4, 8, 12].map((wk) => (
                  <text key={wk} x={x(wk)} y={H + 6} textAnchor="middle" fontSize="3" fill="rgb(243 231 238 / 0.7)">
                    wk {wk}
                  </text>
                ))}
                <path d={ghost} fill="none" stroke="rgb(255 255 255 / 0.4)" strokeWidth="0.7" strokeDasharray="1 1.4" />
                <path data-curve d={path} fill="none" stroke="rgb(var(--w-a))" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx={x(WEEKS)} cy={y(last.conv)} r="1.5" fill="rgb(var(--w-a))" />
              </svg>
              <p className="mt-[0.5rem] font-mono text-[11px] text-brand-text-muted">
                <span className="text-[rgb(var(--w-a))]">Solid</span>: your choice. <span>Dotted</span>: the other launch strategy, same settings.
              </p>
            </div>
          </div>

          <div data-bench className="lg:col-span-3">
            <div className="flex items-end gap-[0.75rem]">
              <div className="mind-arch relative aspect-[526/772] w-[4.5rem] shrink-0 !rounded-2xl">
                <Image src={process.src} alt="Illustration: Winfred sketching in a notebook." fill sizes="72px" className="object-cover" />
              </div>
              <div className="mind-arch relative aspect-[552/772] w-[4.5rem] shrink-0 !rounded-2xl">
                <Image src={lab.src} alt="Illustration: Winfred at a desk of screens with a glowing globe behind her." fill sizes="72px" className="object-cover" />
              </div>
              <FaceBadge mood={ran ? (last.conv >= 0.6 ? "smile" : "surprise") : "focus"} className="!size-[2.75rem]" />
            </div>
            <Reading id="wk-result" empty="Choose settings, then run the weeks." className="mt-[1rem]">
              {ran && (
                <div className="mind-fadein space-y-[0.5rem]" aria-live="polite">
                  <p className="font-display text-[1.25rem] leading-snug text-foreground">
                    This launch <span className="text-[rgb(var(--w-a))]">{verdict}</span>.
                  </p>
                  <p className="text-sm text-brand-text-muted">
                    By week 12 about {Math.round(last.conv * 100)}% of requests become rides, pickups average {last.wait.toFixed(1)} min, and about {Math.round(last.drivers)} drivers are online.
                  </p>
                </div>
              )}
            </Reading>
          </div>
        </div>

        <div data-bench className="mind-rule max-w-3xl">
          <p className="mind-eyebrow">Step 09 · I build the experiment</p>
          <p className="mt-[0.5rem] font-display text-[1.3rem] leading-snug text-foreground">
            In this model, density beats headcount. The same 40 drivers collapse when spread thin and take off in one core zone. A guarantee helps either, but cannot rescue a launch that is spread too thin.
          </p>
          <p className="mt-[0.6rem] text-sm text-brand-text-muted">
            That is a property of my toy model, not a finding about any real company. The real experiment would pick one core zone and measure pickup time and second-week return in it. The question only the real data can answer: how small can the first zone be?
          </p>
        </div>
      </div>
    </WorldShell>
  );
}
