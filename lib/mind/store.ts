/**
 * Tiny persisted external store for /mind (discovery journal + calm motion).
 * Consumed with useSyncExternalStore so server and first client render agree
 * (EMPTY), then the persisted state is applied without a hydration mismatch.
 */

const KEY = "mind:v1";

export type MindState = {
  readonly journal: readonly string[];
  readonly calm: boolean;
};

const EMPTY: MindState = { journal: [], calm: false };

let state: MindState = EMPTY;
let hydrated = false;
const listeners = new Set<() => void>();

function read(): MindState {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<MindState>;
    return {
      journal: Array.isArray(parsed.journal)
        ? parsed.journal.filter((id): id is string => typeof id === "string")
        : [],
      calm: parsed.calm === true,
    };
  } catch {
    return EMPTY;
  }
}

function commit(next: MindState) {
  state = next;
  hydrated = true;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage unavailable (private mode): keep in-memory state
  }
  listeners.forEach((l) => l());
}

export function getSnapshot(): MindState {
  if (!hydrated && typeof window !== "undefined") {
    state = read();
    hydrated = true;
  }
  return state;
}

export function getServerSnapshot(): MindState {
  return EMPTY;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    state = read();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function addToJournal(id: string) {
  const current = getSnapshot();
  if (current.journal.includes(id)) return;
  commit({ ...current, journal: [...current.journal, id] });
}

export function clearJournal() {
  commit({ ...getSnapshot(), journal: [] });
}

export function setCalm(calm: boolean) {
  commit({ ...getSnapshot(), calm });
}
