"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { plate } from "@/lib/mind/plates";
import { pullBack } from "@/lib/mind/camera";
import { SHELF, SYSTEMS, worldById } from "@/lib/mind/content";
import { FaceBadge, Hotspot, Reading, Tag, discover } from "../parts";
import { WorldShell, type GoFn } from "../WorldShell";

const study = plate("study");
const multi = plate("multi");
const LIGHT = new Set(["sh-economics", "sh-consciousness", "sh-philosophy"]);

export function Library({ calm, onGo }: { calm: boolean; onGo: GoFn }) {
  const world = worldById("library");
  const rootRef = useRef<HTMLDivElement>(null);
  const [sysId, setSysId] = useState<string | null>(null);
  const [shelfId, setShelfId] = useState<string | null>(null);
  const sys = SYSTEMS.find((s) => s.id === sysId);
  const spine = SHELF.find((s) => s.id === shelfId);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || calm) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      pullBack(root);
      gsap.from("[data-spine]", {
        yPercent: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-shelf]", start: "top 82%", once: true },
      });
      gsap.from("[data-sysline]", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: "[data-systems]", start: "top 80%", once: true },
      });
    }, root);
    return () => ctx.revert();
  }, [calm]);

  return (
    <WorldShell
      world={world}
      calm={calm}
      onGo={onGo}
      field="/mind/bg-study.webp"
      lede="With the question reframed, I stop looking at one big problem. I split it into smaller systems, then go and read how other fields have already studied each part."
    >
      <div ref={rootRef} className="space-y-[4rem]">
        {/* Step 03: break it down. The reader sits on the left, four systems unfold to her right. */}
        <div className="grid gap-[2rem] lg:grid-cols-2 lg:items-center lg:gap-[3rem]">
          <div className="relative mx-auto w-full">
            <div className="mind-arch relative mx-auto aspect-[524/714] w-[min(100%,calc(88svh*524/714))]">
              <div className="absolute inset-0">
                <Image
                  src={study.src}
                  alt="Illustration: Winfred writes in a notebook, studying closely."
                  width={study.w}
                  height={study.h}
                  sizes="(min-width: 1024px) 50vw, 90vw"
                  className="h-full w-full object-contain"
                />
              </div>
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#15100f]/50 via-transparent to-transparent" />
              <FaceBadge mood="focus" className="absolute bottom-[0.8rem] left-[0.8rem]" />
            </div>
          </div>

          <div>
            <p className="mind-eyebrow">Step 03 · I break it into smaller systems</p>
            <div data-systems className="relative mt-[1.25rem] h-[8.5rem] sm:h-[7rem]">
              <div data-sysline className="absolute left-[2%] right-[2%] top-[1.2rem] h-px bg-[rgb(var(--w-a)/0.5)]" aria-hidden />
              <ul className="absolute inset-0 hidden sm:block">
                {SYSTEMS.map((s) => (
                  <li key={s.id}>
                    <Hotspot
                      id={s.id}
                      label={s.label}
                      x={s.x}
                      y={17}
                      expanded={sysId === s.id}
                      controls="lib-sys"
                      onOpen={() => {
                        setSysId((c) => (c === s.id ? null : s.id));
                        discover(s.id);
                      }}
                    />
                  </li>
                ))}
              </ul>
              <ul className="flex flex-wrap gap-[0.5rem] sm:hidden">
                {SYSTEMS.map((s) => (
                  <li key={s.id}>
                    <Hotspot
                      id={s.id}
                      label={s.label}
                      expanded={sysId === s.id}
                      controls="lib-sys"
                      onOpen={() => {
                        setSysId((c) => (c === s.id ? null : s.id));
                        discover(s.id);
                      }}
                    />
                  </li>
                ))}
              </ul>
            </div>
            <Reading id="lib-sys" empty="One problem, four systems. Open each to see the question it hides." className="mt-[0.5rem]">
              {sys && (
                <div className="mind-fadein">
                  <p className="font-display text-[1.3rem] text-foreground">{sys.label}</p>
                  <p className="mt-[0.4rem] text-brand-text-muted">{sys.note}</p>
                </div>
              )}
            </Reading>
          </div>
        </div>

        {/* Step 04: the shelf. Spines are discoveries; pull one out to read it. */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-[1rem]">
            <div>
              <p className="mind-eyebrow">Step 04 · I read across disciplines</p>
              <p className="mt-[0.5rem] max-w-xl font-display text-[1.35rem] leading-snug">
                Eight shelves. Where I can point to a source, I do. Where I can only ask, I say so.
              </p>
            </div>
            <div className="mind-arch relative hidden aspect-[454/772] w-[9rem] !rounded-2xl md:block">
              <Image
                src={multi.src}
                alt="Illustration: Winfred looks up, deep in thought, a glow of ideas around her."
                fill
                sizes="144px"
                className="object-contain"
              />
            </div>
          </div>

          <div data-shelf className="mt-[1.5rem] border-b-[0.55rem] border-[#2a1a20] pb-0 shadow-[0_18px_30px_-18px_rgb(0_0_0/0.8)]">
            <ul className="flex items-end gap-[0.3rem] overflow-x-auto px-[0.25rem] pt-[1.5rem] [scrollbar-width:thin]">
              {SHELF.map((s) => (
                <li key={s.id} data-spine className="flex flex-1 items-end">
                  <button
                    type="button"
                    className={`mind-spine bg-linear-to-b ${s.tone}`}
                    data-tone={LIGHT.has(s.id) ? "light" : "dark"}
                    style={{ height: `${s.h * 2.1}px`, width: "100%" }}
                    aria-expanded={shelfId === s.id}
                    aria-controls="lib-shelf"
                    onClick={() => {
                      setShelfId((c) => (c === s.id ? null : s.id));
                      discover(s.id);
                    }}
                  >
                    <span className="mind-spine-text">{s.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <Reading id="lib-shelf" empty="Pull a book off the shelf." className="mt-[1.5rem] max-w-3xl">
            {spine && (
              <div className="mind-fadein space-y-[0.7rem]">
                <div className="flex flex-wrap items-center gap-[0.6rem]">
                  <p className="font-display text-[1.3rem] text-foreground">{spine.name}</p>
                  {spine.kind === "documented" ? <Tag kind="documented">Documented</Tag> : <Tag kind="open">Open question</Tag>}
                </div>
                {spine.kind === "documented" ? (
                  <>
                    <p className="text-foreground">{spine.claim}</p>
                    <p className="font-mono text-xs text-brand-text-muted">Source: {spine.source}</p>
                    <p>
                      <Tag kind="reading">My reading</Tag> <span className="text-brand-text-muted">{spine.link}</span>
                    </p>
                  </>
                ) : (
                  <p className="text-foreground">{spine.question}</p>
                )}
              </div>
            )}
          </Reading>
        </div>
      </div>
    </WorldShell>
  );
}
