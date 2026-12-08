import { simulate } from "./sim";

/*
 * Content for The Curious Mind, one investigation told across six worlds:
 * why a ride-hailing app has no cars on day one (the marketplace cold start).
 *
 * Honesty rules used throughout:
 *  - "documented" entries carry a source; nothing is asserted without one.
 *  - "my reading" entries are interpretation. They are DRAFT copy to be rewritten in Winfred's voice.
 *  - Open questions are labelled as questions, not findings.
 *  - The simulation is a toy model with assumed constants, not Bolt data.
 */

export type WorldId = "wonderland" | "library" | "studio" | "connection" | "workshop" | "africa";

export type World = {
  id: WorldId;
  index: number;
  title: string;
  short: string;
  steps: string[];
  /** "r g b" triplets taken from the brand palette in app/globals.css */
  palette: { a: string; b: string };
  /** One line: where the same problem stands when you arrive in this world. */
  ribbon: string;
};

const PINK = "224 168 198";
const AUBERGINE_2 = "110 47 80";
const AUBERGINE = "75 31 53";
const EMERALD = "63 175 130";
const SAND = "237 230 215";
const LILAC = "233 225 234";

export const WORLDS: World[] = [
  {
    id: "wonderland",
    index: 1,
    title: "The Wonderland",
    short: "Wonderland",
    steps: ["Meet the problem", "Question the assumptions"],
    palette: { a: PINK, b: AUBERGINE_2 },
    ribbon: "Riders see no drivers and leave. Drivers see no riders and leave.",
  },
  {
    id: "library",
    index: 2,
    title: "The Infinite Library",
    short: "Library",
    steps: ["Break it into smaller systems", "Read across disciplines"],
    palette: { a: SAND, b: AUBERGINE_2 },
    ribbon: "Four systems hide inside it: supply, demand, matching and trust.",
  },
  {
    id: "studio",
    index: 3,
    title: "The Studio of Minds",
    short: "Studio",
    steps: ["Borrow methods from other minds"],
    palette: { a: LILAC, b: AUBERGINE },
    ribbon: "Before building: picture it, sketch it, question the price of its parts.",
  },
  {
    id: "connection",
    index: 4,
    title: "The Connection Engine",
    short: "Connections",
    steps: ["Connect the discoveries"],
    palette: { a: EMERALD, b: AUBERGINE },
    ribbon: "It is one loop: density, pickup time, patience, earnings, then density again.",
  },
  {
    id: "workshop",
    index: 5,
    title: "The Mental Workshop",
    short: "Workshop",
    steps: ["Draw it", "Simulate the decisions", "Build an experiment"],
    palette: { a: "232 182 207", b: AUBERGINE_2 },
    ribbon: "Test it: start in one core zone, and guarantee drivers' earnings while it is thin.",
  },
  {
    id: "africa",
    index: 6,
    title: "Africa Reimagined",
    short: "Africa",
    steps: ["Apply it to African markets"],
    palette: { a: EMERALD, b: PINK },
    ribbon: "Same loop, different city. What changes before it can start?",
  },
];

export const worldById = (id: WorldId): World => WORLDS.find((w) => w.id === id) as World;

export const STEPS = WORLDS.flatMap((w) => w.steps.map((label) => ({ world: w.id, label })));

export const PROBLEM = {
  name: "The cold start",
  setup:
    "A ride-hailing app opens in a new city. Riders open it, see no drivers nearby, and leave. Drivers see no riders, and leave too.",
  caveat:
    "This is my framing of the classic marketplace cold-start problem, in the spirit of what Bolt-type services face. The numbers here come from a toy model with assumed constants. They are not Bolt's data.",
};

/* ------------------------------------------------------------------ 1 Wonderland */

export type Assumption = {
  id: string;
  claim: string;
  question: string;
  shift: string;
  star: { x: number; y: number };
  face: "thinking" | "surprise" | "focus" | "wonder";
};

export const ASSUMPTIONS: Assumption[] = [
  {
    id: "as-everywhere",
    claim: "We need drivers everywhere.",
    question: "Does a rider ever see the whole city, or only the few streets around them?",
    shift: "Supply only counts where demand can see it.",
    star: { x: 16, y: 24 },
    face: "thinking",
  },
  {
    id: "as-headcount",
    claim: "More drivers will fix it.",
    question: "If the same drivers are spread thin, is anyone actually nearby?",
    shift: "Density matters more than headcount.",
    star: { x: 34, y: 8 },
    face: "surprise",
  },
  {
    id: "as-patience",
    claim: "Riders will wait while we grow.",
    question: "How long does patience last, compared with how long a network takes to grow?",
    shift: "Patience runs out before the network is built.",
    star: { x: 86, y: 20 },
    face: "focus",
  },
  {
    id: "as-onecity",
    claim: "A city is one market.",
    question: "What if a city is really many small markets, and one of them can start alone?",
    shift: "The first market can be a few streets, not a city.",
    star: { x: 90, y: 54 },
    face: "wonder",
  },
];

export const REFRAME = {
  from: "How do we get more drivers?",
  to: "How do we make the first few streets worth surviving?",
};

/* ------------------------------------------------------------------ 2 Library */

export type System = { id: string; label: string; note: string; x: number };

export const SYSTEMS: System[] = [
  { id: "sys-supply", label: "Supply", x: 14, note: "Drivers. Why would anyone stay online when there is no work?" },
  { id: "sys-demand", label: "Demand", x: 38, note: "Riders. What makes someone open the app a second time after a failed first try?" },
  { id: "sys-matching", label: "Matching", x: 62, note: "Pickup time. How far apart can a driver and a rider be before the ride stops being worth it?" },
  { id: "sys-trust", label: "Trust", x: 86, note: "Fare, safety and honesty about the wait. What does a stranger need to believe?" },
];

export type Spine = {
  id: string;
  name: string;
  /** a sourced claim that connects to the problem, or an open question */
  kind: "documented" | "open";
  claim?: string;
  source?: string;
  link?: string;
  question?: string;
  h: number;
  tone: string;
};

export const SHELF: Spine[] = [
  {
    id: "sh-psychology",
    name: "Psychology",
    kind: "documented",
    claim: "Uncertain waits feel longer than known ones, and unoccupied waits feel longer than occupied ones.",
    source: "David Maister, “The Psychology of Waiting Lines” (1985)",
    link: "An honest pickup estimate can buy patience that an empty map cannot.",
    h: 78,
    tone: "from-[#6e2f50] to-[#4b1f35]",
  },
  {
    id: "sh-neuro",
    name: "Neuroscience",
    kind: "open",
    question: "Why does an empty map feel like being turned away, and not like an empty map?",
    h: 90,
    tone: "from-[#1c7a52] to-[#0f4a31]",
  },
  {
    id: "sh-economics",
    name: "Economics",
    kind: "documented",
    claim:
      "In a two-sided market, each side's value depends on the other side being present, so neither side wants to arrive first.",
    source: "Rochet & Tirole, “Platform Competition in Two-Sided Markets” (2003)",
    link: "That is the cold start, stated precisely.",
    h: 84,
    tone: "from-[#e0a8c6] to-[#a86a8c]",
  },
  {
    id: "sh-quantum",
    name: "Quantum physics",
    kind: "open",
    question: "What changes when you measure a system you are inside of?",
    h: 72,
    tone: "from-[#4b1f35] to-[#211619]",
  },
  {
    id: "sh-consciousness",
    name: "Consciousness",
    kind: "open",
    question: "What is it like to be the person waiting for a ride that might not come?",
    h: 88,
    tone: "from-[#e9e1ea] to-[#a69cb0]",
  },
  {
    id: "sh-philosophy",
    name: "Philosophy",
    kind: "documented",
    claim: "Descartes proposed setting aside whatever can be doubted and rebuilding from what remains.",
    source: "René Descartes, Meditations on First Philosophy (1641)",
    link: "The method I used on the four assumptions in the Wonderland.",
    h: 80,
    tone: "from-[#ede6d7] to-[#b9ad92]",
  },
  {
    id: "sh-spirit",
    name: "Spirituality",
    kind: "open",
    question: "What does patience cost, and who is quietly asked to pay for it?",
    h: 70,
    tone: "from-[#6e2f50] to-[#211619]",
  },
  {
    id: "sh-ancient",
    name: "Ancient knowledge",
    kind: "open",
    question: "How did markets that existed long before apps solve for trust between strangers?",
    h: 86,
    tone: "from-[#1c7a52] to-[#4b1f35]",
  },
];

/* ------------------------------------------------------------------ 3 Studio of Minds */

export type Mind = {
  id: string;
  name: string;
  pos: { x: number; y: number };
  fact?: string;
  source?: string;
  reading?: string;
  applied?: string;
  toResearch?: string;
};

export const MINDS: Mind[] = [
  {
    id: "mind-tesla",
    name: "Nikola Tesla",
    pos: { x: 8, y: 22 },
    fact: "In his autobiography he describes picturing an invention in detail and mentally running it before building anything. This is his own account.",
    source: "Nikola Tesla, My Inventions (1919)",
    reading: "Simulation before construction. I walk a request through a system in my head before I open an editor.",
    applied: "Run the loop in your head first: what happens in week one if only three drivers are online?",
  },
  {
    id: "mind-leonardo",
    name: "Leonardo da Vinci",
    pos: { x: 22, y: 10 },
    fact: "His surviving notebooks mix drawings and notes on the same pages, including anatomical studies made from dissection.",
    source: "Surviving notebooks, e.g. the Codex Atlanticus and the Royal Collection anatomical drawings",
    reading: "Drawing is a way of thinking, not a decoration of a thought I already had.",
    applied: "Sketch both strategies as maps before comparing any numbers.",
  },
  {
    id: "mind-einstein",
    name: "Albert Einstein",
    pos: { x: 36, y: 5 },
    fact: "He described imagining himself chasing a beam of light, a thought experiment from his youth that he later connected to relativity.",
    source: "Einstein, “Autobiographical Notes” in Albert Einstein: Philosopher-Scientist (1949)",
    reading: "Pick an extreme case and see which assumption breaks first.",
    applied: "What if there is exactly one driver in the city? What if there are ten thousand?",
  },
  {
    id: "mind-jobs",
    name: "Steve Jobs",
    pos: { x: 50, y: 3 },
    fact: "In his 2005 Stanford commencement speech he said a calligraphy class he audited at Reed College later influenced the typography of the first Macintosh.",
    source: "Steve Jobs, Stanford commencement address (2005)",
    reading: "Learning that looks unrelated tends to show up later as a design decision.",
    applied: "The shelves in the Library were not a detour. The waiting-time insight came from there.",
  },
  {
    id: "mind-musk",
    name: "Elon Musk",
    pos: { x: 64, y: 5 },
    fact: "He has described reasoning from first principles, for example comparing the market price of a battery pack with the cost of its raw materials. This is his own description.",
    source: "Interview with Kevin Rose (2012), widely cited",
    reading: "Ask what a thing is made of before accepting what it costs.",
    applied: "What is a ride made of? Pickup time, trust and a fair fare. Which of those is actually scarce?",
  },
  {
    id: "mind-mj",
    name: "Michael Jackson",
    pos: { x: 78, y: 10 },
    toResearch: "To research: his creative process in music and dance. No claim is made here until I have sources.",
  },
  {
    id: "mind-kanye",
    name: "Kanye West",
    pos: { x: 92, y: 22 },
    toResearch: "To research: his production process. No claim is made here until I have sources.",
  },
];

/* ------------------------------------------------------------------ 4 Connection Engine */

export type GNode = { id: string; label: string; field: string; x: number; y: number };
export type GLink = { id: string; a: string; b: string; text: string; loop: boolean };

export const NODES: GNode[] = [
  { id: "n-density", label: "Driver density", field: "Economics", x: 14, y: 46 },
  { id: "n-pickup", label: "Pickup time", field: "Systems", x: 40, y: 14 },
  { id: "n-patience", label: "Rider patience", field: "Psychology", x: 76, y: 20 },
  { id: "n-earnings", label: "Driver earnings", field: "Economics", x: 70, y: 74 },
  { id: "n-zone", label: "Zone size", field: "Geography", x: 28, y: 86 },
  { id: "n-trust", label: "Trust in the app", field: "Psychology", x: 80, y: 52 },
];

export const LINKS: GLink[] = [
  { id: "ln-density-pickup", a: "n-density", b: "n-pickup", loop: true, text: "More drivers nearby means shorter pickups." },
  { id: "ln-pickup-patience", a: "n-pickup", b: "n-patience", loop: true, text: "Pickup time is what patience is measured against." },
  { id: "ln-patience-earnings", a: "n-patience", b: "n-earnings", loop: true, text: "Patient riders become rides, and rides become earnings." },
  { id: "ln-earnings-density", a: "n-earnings", b: "n-density", loop: true, text: "Earnings decide whether drivers stay online." },
  { id: "ln-zone-density", a: "n-zone", b: "n-density", loop: false, text: "A smaller zone packs the same drivers closer together." },
  { id: "ln-trust-patience", a: "n-trust", b: "n-patience", loop: false, text: "An honest estimate stretches patience (see Maister, in the Library)." },
];

export const nodeById = (id: string) => NODES.find((n) => n.id === id) as GNode;

/* ------------------------------------------------------------------ 6 Africa */

export type Hypothesis = {
  id: string;
  label: string;
  question: string;
  point: { x: number; y: number };
  link?: { href: string; label: string };
};

export const HYPOTHESES: Hypothesis[] = [
  {
    id: "hy-cash",
    label: "Cash or mobile money",
    question: "If many riders pay in cash, what must a driver's earnings guarantee look like, and who carries the risk?",
    point: { x: 40, y: 20 },
  },
  {
    id: "hy-address",
    label: "Landmarks, not addresses",
    question: "When a pickup is described by a landmark, does matching shift from “nearest driver” to “clearest pin”?",
    point: { x: 70, y: 36 },
  },
  {
    id: "hy-alt",
    label: "The real alternative",
    question: "If the alternative to waiting is a two-wheeler or a shared minibus, how long is a rider actually willing to wait?",
    point: { x: 36, y: 50 },
  },
  {
    id: "hy-offline",
    label: "Patchy data",
    question: "If connectivity drops mid-request, what does the app owe the rider and the driver?",
    point: { x: 60, y: 62 },
    link: { href: "/projects/offline-first-engineering", label: "Read my offline-first case study" },
  },
  {
    id: "hy-trust",
    label: "Who vouches?",
    question: "In a market only a few streets wide, who vouches for a stranger's car?",
    point: { x: 72, y: 80 },
  },
];

/* ------------------------------------------------------------------ Laboratory */

export const LAB_LINKS = [
  { href: "/experiments/rate-limiting", kind: "Experiment", label: "Rate limiting, visualised" },
  { href: "/projects/offline-first-engineering", kind: "Case study", label: "Offline-first engineering" },
  { href: "/projects/componentiq", kind: "Case study", label: "ComponentIQ" },
  { href: "/projects/jobflow-ai-job-search", kind: "Case study", label: "JobFlow AI job search" },
] as const;

/* ------------------------------------------------------------------ Journal registry */

export type Discovery = { id: string; world: WorldId; kind: string; title: string; detail: string };

const SIM_LABEL: Record<string, string> = {
  "exp-spread-plain": "Spread thin, no guarantee",
  "exp-spread-bonus": "Spread thin, with a guarantee",
  "exp-core-plain": "Core zone, no guarantee",
  "exp-core-bonus": "Core zone, with a guarantee",
};

function expDetail(strategy: "spread" | "core", guarantee: boolean) {
  const last = simulate({ strategy, guarantee, seed: 40 }).at(-1)!;
  return `Toy model, 40 drivers on day one: by week 12, ${Math.round(last.conv * 100)}% of requests become rides with about ${Math.round(last.drivers)} drivers online.`;
}

export const DISCOVERIES: Discovery[] = [
  ...ASSUMPTIONS.map((a) => ({
    id: a.id,
    world: "wonderland" as const,
    kind: "Assumption questioned",
    title: a.claim,
    detail: a.shift,
  })),
  ...SYSTEMS.map((s) => ({ id: s.id, world: "library" as const, kind: "System", title: s.label, detail: s.note })),
  ...SHELF.map((s) => ({
    id: s.id,
    world: "library" as const,
    kind: s.kind === "documented" ? "Shelf: documented" : "Shelf: open question",
    title: s.name,
    detail: s.claim ?? s.question ?? "",
  })),
  ...MINDS.map((m) => ({
    id: m.id,
    world: "studio" as const,
    kind: m.fact ? "Method: documented" : "Method: to research",
    title: m.name,
    detail: m.reading ?? m.toResearch ?? "",
  })),
  ...LINKS.map((l) => ({
    id: l.id,
    world: "connection" as const,
    kind: l.loop ? "Link in the loop" : "Link",
    title: `${nodeById(l.a).label} → ${nodeById(l.b).label}`,
    detail: l.text,
  })),
  ...(
    [
      ["exp-spread-plain", "spread", false],
      ["exp-spread-bonus", "spread", true],
      ["exp-core-plain", "core", false],
      ["exp-core-bonus", "core", true],
    ] as const
  ).map(([id, strategy, guarantee]) => ({
    id,
    world: "workshop" as const,
    kind: "Experiment run",
    title: SIM_LABEL[id],
    detail: expDetail(strategy, guarantee),
  })),
  ...HYPOTHESES.map((h) => ({
    id: h.id,
    world: "africa" as const,
    kind: "Hypothesis to research",
    title: h.label,
    detail: h.question,
  })),
];

export const discoveryById = (id: string) => DISCOVERIES.find((d) => d.id === id);
export const discoveriesIn = (world: WorldId) => DISCOVERIES.filter((d) => d.world === world);
