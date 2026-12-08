"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "@/contexts/LenisContext";
import { useCalmMotion } from "@/hooks/useCalmMotion";
import { CHAPTERS, MindHeader } from "./MindHeader";
import { ThresholdHero } from "./ThresholdHero";
import { AtlasOverlay } from "./AtlasOverlay";
import { LaboratorySection } from "./LaboratorySection";
import { Wonderland } from "./worlds/Wonderland";
import { Library } from "./worlds/Library";
import { Studio } from "./worlds/Studio";
import { Connection } from "./worlds/Connection";
import { Workshop } from "./worlds/Workshop";
import { Africa } from "./worlds/Africa";

const HEADER_OFFSET = -56;

export function MindExperience() {
  const lenis = useLenis();
  const { calm, reduced } = useCalmMotion();
  const [activeId, setActiveId] = useState<string>(CHAPTERS[0].id);
  const [atlasOpen, setAtlasOpen] = useState(false);

  // Track the chapter nearest the middle of the viewport.
  useEffect(() => {
    const els = CHAPTERS.map((c) => document.getElementById(c.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Deep links (/mind#library): LenisProvider resets scroll to 0 shortly after mount, which cancels the
  // browser's anchor jump. Re-apply it once afterwards.
  const hashApplied = useRef(false);
  useEffect(() => {
    if (!lenis || hashApplied.current) return;
    hashApplied.current = true;
    const id = window.location.hash.slice(1);
    const el = id ? document.getElementById(id) : null;
    if (!el) return;
    const t = window.setTimeout(() => {
      lenis.scrollTo(el, { immediate: true, offset: id === "threshold" ? 0 : HEADER_OFFSET });
    }, 150);
    return () => window.clearTimeout(t);
  }, [lenis]);

  // While calm, stop smooth-scroll hijacking entirely.
  useEffect(() => {
    if (!lenis) return;
    if (calm) lenis.stop();
    else lenis.start();
    return () => lenis.start();
  }, [lenis, calm]);

  const jump = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenis && !calm) lenis.scrollTo(el, { offset: id === "threshold" ? 0 : HEADER_OFFSET, duration: 1.6 });
      else el.scrollIntoView({ behavior: "auto", block: "start" });
      history.replaceState(null, "", `#${id}`);
      // Move keyboard focus to the chapter so screen readers follow the jump.
      el.focus({ preventScroll: true });
    },
    [lenis, calm],
  );

  const go = useCallback(
    (e: React.MouseEvent<HTMLElement>, id: string) => {
      e.preventDefault();
      jump(id);
    },
    [jump],
  );

  const atlasOpener = useRef<HTMLElement | null>(null);
  const openAtlas = useCallback(() => {
    atlasOpener.current = document.activeElement as HTMLElement | null;
    setAtlasOpen(true);
  }, []);

  return (
    <div data-calm={calm ? "true" : "false"} className="relative bg-brand-bg text-foreground">
      <MindHeader activeId={activeId} reduced={reduced} onNavigate={go} onAtlas={openAtlas} />
      <ThresholdHero calm={calm} onNavigate={go} onAtlas={openAtlas} />
      <Wonderland calm={calm} onGo={go} />
      <Library calm={calm} onGo={go} />
      <Studio calm={calm} onGo={go} />
      <Connection calm={calm} onGo={go} />
      <Workshop calm={calm} onGo={go} />
      <Africa calm={calm} onGo={go} />
      <LaboratorySection />
      <AtlasOverlay open={atlasOpen} onOpenChange={setAtlasOpen} onJump={jump} returnFocusRef={atlasOpener} />
    </div>
  );
}
