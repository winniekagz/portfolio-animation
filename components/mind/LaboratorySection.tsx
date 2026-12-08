import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LAB_LINKS } from "@/lib/mind/content";

const WAYS = [
  { name: "The Thread", tagline: "Experience me", blurb: "Scroll the six worlds in order." },
  { name: "The Atlas", tagline: "Think with me", blurb: "Open the map and pick your own order." },
  { name: "The Laboratory", tagline: "Create with me", blurb: "Open the things I have actually built." },
] as const;

export function LaboratorySection() {
  return (
    <section
      id="laboratory"
      tabIndex={-1}
      aria-labelledby="laboratory-title"
      className="relative scroll-mt-14 px-[1.25rem] pb-[7rem] pt-[4rem] outline-none sm:px-[2rem]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-[3rem] lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mind-eyebrow">The Laboratory</p>
            <h2 id="laboratory-title" className="mind-h2 mt-[0.9rem]">
              Create with me.
            </h2>
            <p className="mind-lede mt-[1rem]">
              The cold-start model above is a sketch. These are things that exist, with real code behind them. Open any one.
            </p>

            <ul className="mt-[2rem] divide-y divide-white/10 border-y border-white/10">
              {LAB_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group flex min-h-[3.5rem] items-center justify-between gap-[1rem] px-[0.25rem] py-[1rem] transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-brand-accent"
                  >
                    <span>
                      <span className="block font-mono text-[11px] uppercase tracking-widest text-brand-accent">{l.kind}</span>
                      <span className="mt-1 block font-display text-lg text-foreground">{l.label}</span>
                    </span>
                    <ArrowUpRight
                      className="size-[1.25rem] shrink-0 text-brand-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-accent"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:pl-[2rem]">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-brand-text-muted">Three ways through this page</p>
            <ol className="mt-[1rem] space-y-[1.5rem]">
              {WAYS.map((e, i) => (
                <li key={e.name} className="flex items-baseline gap-[1.25rem]">
                  <span className="font-mono text-xs text-brand-accent">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-display text-2xl text-foreground">
                      {e.name} <span className="text-brand-text-muted">· {e.tagline}</span>
                    </p>
                    <p className="mt-1 text-brand-text-muted">{e.blurb}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
