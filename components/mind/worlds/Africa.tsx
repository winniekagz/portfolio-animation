"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { plate } from "@/lib/mind/plates";
import { pullBack } from "@/lib/mind/camera";
import { HYPOTHESES, worldById } from "@/lib/mind/content";
import { FaceBadge, Hotspot, Reading, Tag, discover } from "../parts";
import { WorldShell, type GoFn } from "../WorldShell";

const map = plate("africa-map");
const hero = plate("africa-hero");
const idea = plate("idea");

export function Africa({ calm, onGo }: { calm: boolean; onGo: GoFn }) {
  const world = worldById("africa");
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const hyp = HYPOTHESES.find((h) => h.id === activeId);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || calm) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-continent]",
        { yPercent: 6, scale: 1.04 },
        { yPercent: -6, scale: 1.04, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } },
      );
      pullBack(root);
      gsap.to("[data-pulse]", { opacity: 0.85, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, root);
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
      field="/mind/bg-africa.webp"
      lede="The loop does not care which city it is in, but the city cares a great deal about the loop. Before I would trust this model anywhere in Africa, these are the questions I would take to the street first."
    >
      <div ref={rootRef} className="grid gap-[2.5rem] lg:grid-cols-12 lg:items-center">
        <div className="relative mx-auto w-full max-w-[34rem] lg:col-span-6 lg:max-w-none">
          <div className="relative mx-auto aspect-[250/432] w-[min(100%,20rem,calc(72svh*250/432))]">
            <div data-continent className="absolute inset-0">
              <Image
                src={map.src}
                alt="Illustration: a glowing pink outline of Africa, filled with a web of connected points."
                width={map.w}
                height={map.h}
                sizes="(min-width: 1024px) 20rem, 90vw"
                className="h-full w-full object-contain [mask-image:radial-gradient(closest-side,#000_78%,transparent)]"
              />
            </div>
            <div
              data-pulse
              aria-hidden
              className="pointer-events-none absolute inset-[10%] rounded-full opacity-40 blur-3xl"
              style={{ background: "radial-gradient(closest-side, rgb(var(--w-a) / 0.5), transparent)" }}
            />
            <ul className="absolute inset-0 hidden lg:block">
              {HYPOTHESES.map((h) => (
                <li key={h.id}>
                  <Hotspot
                    id={h.id}
                    label={h.label}
                    x={h.point.x}
                    y={h.point.y}
                    expanded={activeId === h.id}
                    controls="africa-reading"
                    onOpen={() => open(h.id)}
                  />
                </li>
              ))}
            </ul>
          </div>
          <ul className="mt-[1rem] flex flex-wrap gap-[0.4rem] lg:hidden">
            {HYPOTHESES.map((h) => (
              <li key={h.id}>
                <Hotspot id={h.id} label={h.label} expanded={activeId === h.id} controls="africa-reading" onOpen={() => open(h.id)} />
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <p className="mind-eyebrow">Step 10 · I apply it to African markets</p>

          <div className="mt-[1rem] flex items-end gap-[1rem]">
            <div className="mind-arch relative aspect-[426/714] w-[7rem] shrink-0 !rounded-2xl">
              <div data-pull className="absolute inset-0">
                <Image src={hero.src} alt="Illustration: Winfred beside a glowing globe, creating." width={hero.w} height={hero.h} sizes="112px" className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="mind-arch relative aspect-[382/570] w-[5.5rem] shrink-0 !rounded-2xl">
              <Image src={idea.src} alt="Illustration: Winfred smiling, holding an idea." fill sizes="88px" className="object-cover" />
            </div>
            <FaceBadge mood={hyp ? "wonder" : "smile"} />
          </div>

          <Reading id="africa-reading" empty="Choose a question on the map. These are hypotheses to test, not answers." className="mt-[1.5rem]">
            {hyp && (
              <div className="mind-fadein space-y-[0.7rem]">
                <Tag kind="open">Hypothesis to research</Tag>
                <p className="font-display text-[1.3rem] text-foreground">{hyp.label}</p>
                <p className="text-brand-text-muted">{hyp.question}</p>
                {hyp.link && (
                  <Link href={hyp.link.href} className="mind-btn !inline-flex">
                    {hyp.link.label}
                    <ArrowUpRight className="size-[1rem]" aria-hidden />
                  </Link>
                )}
              </div>
            )}
          </Reading>

          <p className="mt-[2rem] max-w-md font-display text-[1.25rem] leading-snug text-foreground">
            Same problem, new city. The loop is unchanged. What changes is what it takes to get the first few streets turning.
          </p>
        </div>
      </div>
    </WorldShell>
  );
}
