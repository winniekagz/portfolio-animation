import { gsap } from "@/lib/gsap";

/** Camera pull-back: each [data-pull] starts slightly zoomed and settles at 1, so the whole plate is in frame while it is read. */
export function pullBack(scope: Element, selector = "[data-pull]") {
  gsap.utils.toArray<HTMLElement>(selector, scope).forEach((el) => {
    gsap.fromTo(
      el,
      { scale: 1.06 },
      { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 45%", scrub: true } },
    );
  });
}
