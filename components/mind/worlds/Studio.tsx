"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { plate } from "@/lib/mind/plates";
import { pullBack } from "@/lib/mind/camera";
import { MINDS, worldById } from "@/lib/mind/content";
import { FaceBadge, Hotspot, Reading, Tag, discover } from "../parts";
import { WorldShell, type GoFn } from "../WorldShell";

const workspace = plate("workspace");
const engineering = plate("engineering");

export function Studio({ calm, onGo }: { calm: boolean; onGo: GoFn }) {
  const world = worldById("studio");
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const mind = MINDS.find((m) => m.id === activeId);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || calm) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      pullBack(stage);
      gsap.to("[data-glow]", { opacity: 0.9, duration: 2.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, stage);
    return () => ctx.revert();
  }, [calm]);

  const open = (id: string) => {
    setActiveId((c) => (c === id ? null : id));
    discover(id);
  };

  return (
    <WorldShell
      world={world}
      calm={calm}
      onGo={onGo}
      field="/mind/bg-workspace.webp"
      lede="Before I build anything, I borrow. These are people whose creative methods are written down, and the questions I put to each method. What is documented and what is my interpretation are labelled apart."
    >
      <div className="grid gap-[2rem] lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div ref={stageRef} className="mind-arch relative aspect-[16/9] w-full !rounded-3xl">
            <div data-pull className="absolute inset-0">
              <Image
                src={workspace.src}
                alt="Illustration: Winfred at a desk in a sci-fi study, chin on hand, with a ghostly portrait of Nikola Tesla and a Tesla coil to the left, glowing diagrams to the right and a stack of books on systems design, architecture and economics."
                width={workspace.w}
                height={workspace.h}
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div
              data-glow
              aria-hidden
              className="pointer-events-none absolute left-[2%] top-[4%] h-[44%] w-[22%] rounded-full opacity-40 blur-2xl"
              style={{ background: "radial-gradient(closest-side, rgb(var(--w-a) / 0.7), transparent)" }}
            />
            {mind?.id === "mind-tesla" && (
              <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
                <ellipse cx="11" cy="34" rx="10" ry="30" fill="none" stroke="rgb(var(--w-a))" strokeWidth="0.6" strokeDasharray="2 2" className="mind-flow" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#15100f]/45 via-transparent to-transparent" />
            <FaceBadge mood={mind ? "thinking" : "focus"} className="absolute bottom-[0.9rem] left-[0.9rem]" />
            <p className="absolute right-[0.9rem] top-[0.9rem] rounded-full bg-[#15100f]/60 px-[0.7rem] py-[0.15rem] font-mono text-[11px] text-brand-text-muted backdrop-blur">
              The studio
            </p>
          </div>

          <p className="mind-eyebrow mt-[1.75rem]">Step 05 · I borrow methods from other minds</p>
          <ul className="mt-[0.5rem] flex flex-wrap gap-x-[0.5rem] gap-y-0">
            {MINDS.map((m) => (
              <li key={m.id}>
                <Hotspot
                  id={m.id}
                  label={m.name}
                  expanded={activeId === m.id}
                  controls="studio-reading"
                  onOpen={() => open(m.id)}
                />
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-4">
          <div className="flex items-end gap-[1rem]">
            <div className="mind-arch relative aspect-[400/570] w-[6.5rem] shrink-0 !rounded-2xl">
              <Image src={engineering.src} alt="Illustration: Winfred, thoughtful, looking upward." fill sizes="104px" className="object-cover" />
            </div>
            <p className="text-sm text-brand-text-muted">What goes on inside the head before any code or drawing exists.</p>
          </div>

          <Reading id="studio-reading" empty="Choose a name. Everything shown is either sourced or marked as a question for me." className="mt-[1.5rem]">
            {mind && (
              <div className="mind-fadein space-y-[0.7rem]">
                <p className="font-display text-[1.3rem] text-foreground">{mind.name}</p>
                {mind.fact ? (
                  <>
                    <p>
                      <Tag kind="documented">Documented</Tag>
                    </p>
                    <p className="text-foreground">{mind.fact}</p>
                    <p className="font-mono text-xs text-brand-text-muted">Source: {mind.source}</p>
                    <p>
                      <Tag kind="reading">My reading</Tag>
                    </p>
                    <p className="text-brand-text-muted">{mind.reading}</p>
                    <p>
                      <Tag kind="applied">Applied to the cold start</Tag>
                    </p>
                    <p className="text-brand-text-muted">{mind.applied}</p>
                  </>
                ) : (
                  <>
                    <p>
                      <Tag kind="open">Not yet researched</Tag>
                    </p>
                    <p className="text-brand-text-muted">{mind.toResearch}</p>
                  </>
                )}
              </div>
            )}
          </Reading>
        </aside>
      </div>
    </WorldShell>
  );
}
