"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useMindState } from "@/hooks/useMindState";
import { plate } from "@/lib/mind/plates";
import { LINKS, NODES, nodeById, worldById } from "@/lib/mind/content";
import { FaceBadge, Reading, Tag, discover, useDiscovered } from "../parts";
import { WorldShell, type GoFn } from "../WorldShell";

const multi = plate("multi");
const decision = plate("decision");

const FIELD_TONE: Record<string, string> = {
  Economics: "#e0a8c6",
  Systems: "#3faf82",
  Psychology: "#ede6d7",
  Geography: "#e9e1ea",
};

export function Connection({ calm, onGo }: { calm: boolean; onGo: GoFn }) {
  const world = worldById("connection");
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [tracing, setTracing] = useState<string | null>(null);
  const active = LINKS.find((l) => l.id === activeId);

  const open = (id: string) => {
    setActiveId((c) => (c === id ? null : id));
    discover(id);
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root || calm) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-edge]", {
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: "[data-graph]", start: "top 75%", once: true },
      });
      gsap.from("[data-node]", {
        scale: 0,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: "back.out(2.4)",
        scrollTrigger: { trigger: "[data-graph]", start: "top 75%", once: true },
      });
      gsap.fromTo(
        "[data-fig]",
        { yPercent: 8 },
        { yPercent: -8, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } },
      );
    }, root);
    return () => ctx.revert();
  }, [calm]);

  // "Trace the loop" lights the four loop links one after another.
  const trace = () => {
    const loop = LINKS.filter((l) => l.loop);
    if (calm) {
      setTracing(loop[loop.length - 1].id);
      loop.forEach((l) => discover(l.id));
      return;
    }
    const tl = gsap.timeline();
    loop.forEach((l, i) => {
      tl.call(() => {
        setTracing(l.id);
        setActiveId(l.id);
        discover(l.id);
      }, [], i * 1.1);
    });
    tl.call(() => setTracing(null), [], loop.length * 1.1 + 0.6);
  };

  const { journal } = useMindState();
  const loopDone = LINKS.filter((l) => l.loop).every((l) => journal.includes(l.id));

  return (
    <WorldShell
      world={world}
      calm={calm}
      onGo={onGo}
      field="/mind/bg-multi.webp"
      lede="The Library gave me fragments. The Studio gave me methods. Now I lay them on one table and look for the lines between them."
    >
      <div ref={rootRef} className="grid gap-[2.5rem] lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="mind-eyebrow">Step 06 · I connect the discoveries</p>

          <div data-graph className="relative mt-[1rem] aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#15100f]/50 max-sm:aspect-[4/5]">
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <defs>
                <marker id="arr" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M0 0 L6 3 L0 6 z" fill="rgb(var(--w-a))" />
                </marker>
              </defs>
              {LINKS.map((l) => {
                const a = nodeById(l.a);
                const b = nodeById(l.b);
                const on = activeId === l.id || tracing === l.id;
                return (
                  <line
                    key={l.id}
                    data-edge
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    vectorEffect="non-scaling-stroke"
                    strokeWidth={on ? 3 : 1.4}
                    markerEnd={l.loop ? "url(#arr)" : undefined}
                    className={l.loop ? "mind-flow" : ""}
                    style={{
                      stroke: on ? "rgb(var(--w-a))" : l.loop ? "rgb(var(--w-a) / 0.55)" : "rgb(255 255 255 / 0.3)",
                      transition: "stroke-width 0.3s, stroke 0.3s",
                    }}
                  />
                );
              })}
            </svg>
            {NODES.map((n) => (
              <div
                key={n.id}
                data-node
                className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
              >
                <span
                  aria-hidden
                  className="mx-auto block size-[0.9rem] rounded-full"
                  style={{ background: FIELD_TONE[n.field], boxShadow: `0 0 1.2rem ${FIELD_TONE[n.field]}` }}
                />
                <span className="mt-[0.3rem] block whitespace-nowrap rounded-full bg-[#15100f]/70 px-[0.5rem] py-[0.1rem] font-display text-[0.8rem] text-foreground backdrop-blur max-sm:text-[0.7rem]">
                  {n.label}
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-brand-text-muted">{n.field}</span>
              </div>
            ))}
          </div>

          <div className="mt-[1.25rem] flex flex-wrap items-center gap-[0.75rem]">
            <button type="button" className="mind-btn" onClick={trace} aria-pressed={tracing !== null}>
              Trace the loop
            </button>
            <p className="font-mono text-xs text-brand-text-muted">Arrows mark a reinforcing loop. Plain lines are side links.</p>
          </div>

          <ul className="mt-[1rem] grid gap-x-[1rem] sm:grid-cols-2">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button
                  type="button"
                  data-hot={l.id}
                  aria-expanded={activeId === l.id}
                  aria-controls="conn-reading"
                  onClick={() => open(l.id)}
                  className="mind-hot !w-full !justify-start"
                  data-inline="true"
                  style={{ transform: "none" }}
                >
                  <LinkDot id={l.id} />
                  <span className="mind-hot-label !whitespace-normal !rounded-xl !text-left">
                    {nodeById(l.a).label} <span aria-hidden>→</span>
                    <span className="sr-only"> to </span> {nodeById(l.b).label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-4">
          <div className="flex items-end gap-[0.75rem]">
            <div data-fig className="mind-arch relative aspect-[454/772] w-[5.5rem] shrink-0 !rounded-2xl">
              <Image src={multi.src} alt="Illustration: Winfred gazes upward, deep in thought." fill sizes="88px" className="object-cover" />
            </div>
            <div className="mind-arch relative aspect-[422/682] w-[5.5rem] shrink-0 !rounded-2xl">
              <Image src={decision.src} alt="Illustration: Winfred with hands pressed together, weighing a decision." fill sizes="88px" className="object-cover" />
            </div>
            <FaceBadge mood={active ? "surprise" : "thinking"} />
          </div>

          <Reading id="conn-reading" empty="Pick a link, or trace the loop." className="mt-[1.5rem]">
            {active && (
              <div className="mind-fadein space-y-[0.7rem]">
                <Tag kind={active.loop ? "applied" : "open"}>{active.loop ? "Part of the loop" : "Side link"}</Tag>
                <p className="font-display text-[1.2rem] leading-snug text-foreground">
                  {nodeById(active.a).label} → {nodeById(active.b).label}
                </p>
                <p className="text-brand-text-muted">{active.text}</p>
              </div>
            )}
          </Reading>
          {loopDone && (
            <p className="mind-fadein mt-[1.5rem] font-display text-[1.15rem] leading-snug text-[rgb(var(--w-a))]" aria-live="polite">
              The loop is closed: it can spiral down as easily as up. The first few streets are where I get to choose which way.
            </p>
          )}
        </aside>
      </div>
    </WorldShell>
  );
}

function LinkDot({ id }: { id: string }) {
  const done = useDiscovered(id);
  return <span className="mind-hot-dot" data-done={done} aria-hidden />;
}
