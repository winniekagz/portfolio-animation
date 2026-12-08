"use client";

import { useSyncExternalStore } from "react";
import { getServerSnapshot, getSnapshot, subscribe, type MindState } from "@/lib/mind/store";

/** Persisted /mind state: discovery journal ids and the user's calm-motion choice. */
export function useMindState(): MindState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
