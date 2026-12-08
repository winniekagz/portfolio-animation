"use client";

import { useSyncExternalStore } from "react";
import { useMindState } from "./useMindState";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/**
 * calm = OS reduced-motion OR the visitor's own toggle.
 * Server and first client render both report false, so no hydration mismatch.
 */
export function useCalmMotion() {
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  const { calm: chosen } = useMindState();
  return { calm: reduced || chosen, reduced };
}
