"use client";

import { useSyncExternalStore } from "react";

/**
 * "Site ready" signal: flips to true once the preloader starts revealing the page,
 * so intro animations (hero, header) play in view instead of behind the loader.
 */
let ready = false;
const listeners = new Set<() => void>();

export function markReady() {
  if (ready) return;
  ready = true;
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useReady() {
  return useSyncExternalStore(
    subscribe,
    () => ready,
    () => false
  );
}
