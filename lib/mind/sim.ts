/**
 * A deliberately small two-sided marketplace model for the "cold start" story.
 * It is an illustration of a feedback loop, NOT calibrated to any real company or market.
 * Every constant is an assumption chosen to make the loop visible.
 */

export type Strategy = "spread" | "core";

export type SimParams = {
  strategy: Strategy;
  /** Pay drivers a top-up per week while the market is thin. */
  guarantee: boolean;
  /** Drivers online in week 1. */
  seed: number;
  /** Multiplies pickup time (1 = baseline). */
  friction?: number;
  /** Weekly guarantee top-up in the model's earning units. */
  bonus?: number;
};

export type Week = {
  week: number;
  /** Minutes from request to pickup. */
  wait: number;
  /** Share of requests that become a ride, 0..1. */
  conv: number;
  drivers: number;
  earn: number;
};

export const WEEKS = 12;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export function simulate(p: SimParams): Week[] {
  const friction = p.friction ?? 1;
  const bonus = p.bonus ?? 12;
  const core = p.strategy === "core";
  // A core zone covers a quarter of the city and a smaller slice of the demand.
  const area = core ? 0.25 : 1;
  const served = core ? 0.4 : 1;

  let drivers = p.seed;
  let requests = 400 * served;
  const out: Week[] = [];

  for (let i = 0; i < WEEKS; i++) {
    const density = drivers / area / 100;
    const wait = (3 + 20 * Math.exp(-density * 1.1)) * friction;
    const conv = 1 / (1 + (wait / 9) ** 2);
    const trips = requests * conv;
    const earn = (trips / Math.max(drivers, 1)) * 14 + (p.guarantee ? bonus : 0);
    out.push({ week: i + 1, wait, conv, drivers, earn });

    drivers = clamp(drivers + (earn - 40) * 0.8, 5, 220);
    requests = Math.min(requests * (1 + 0.35 * (conv - 0.45)), 520 * served);
  }
  return out;
}
