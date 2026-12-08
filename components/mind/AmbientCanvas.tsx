"use client";

import { useEffect, useRef } from "react";

// Brand-derived default: pink-1, sand, emerald highlight ("r,g,b" strings)
const DEFAULT_PALETTE = ["224,168,198", "237,230,215", "63,175,130"];
const MAX_DPR = 1.5;

type Mote = { x: number; y: number; r: number; v: number; phase: number; c: string };

/**
 * Decorative drifting motes. One canvas, one rAF loop, DPR capped, paused
 * offscreen and in background tabs. When calm, a single static frame is drawn.
 */
export function AmbientCanvas({
  calm,
  className,
  colors = DEFAULT_PALETTE,
}: {
  calm: boolean;
  className?: string;
  colors?: string[];
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const palette = colors.join("|");

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let motes: Mote[] = [];
    let raf = 0;
    let last = 0;
    let visible = true;

    const PALETTE = palette.split("|");
    const seed = () => {
      const count = w < 768 ? 22 : 44;
      motes = Array.from({ length: count }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.6 + Math.random() * 1.9,
        v: 0.004 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
        c: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      }));
    };

    const draw = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        if (!calm) {
          m.y -= m.v * dt;
          m.x += Math.sin(t / 2600 + m.phase) * 0.00006 * dt;
          if (m.y < -0.02) {
            m.y = 1.02;
            m.x = Math.random();
          }
        }
        const twinkle = calm ? 0.55 : 0.45 + 0.4 * Math.sin(t / 900 + m.phase);
        const px = m.x * w;
        const py = m.y * h;
        const g = ctx.createRadialGradient(px, py, 0, px, py, m.r * 5);
        g.addColorStop(0, `rgba(${m.c},${twinkle})`);
        g.addColorStop(1, `rgba(${m.c},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, m.r * 5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      if (calm) draw(0, 0);
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(now - last, 64);
      last = now;
      draw(now, dt);
    };

    const start = () => {
      if (calm || raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);

    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [calm, palette]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
