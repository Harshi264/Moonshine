"use client";

import { useSyncExternalStore } from "react";
import type { LocalStore } from "@/lib/local-store";

export function useLocalStore<T>(store: LocalStore<T>, serverValue: T): T {
  return useSyncExternalStore(store.subscribe, store.get, () => serverValue);
}
