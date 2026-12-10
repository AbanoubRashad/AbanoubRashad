"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * One shared clock per interval. Every component that calls `useTick(ms)` with
 * the same `ms` subscribes to the same timer, so small "live" leaf components
 * can each read the tick without drifting apart or each owning a setInterval,
 * and the rest of the page never re-renders on a tick.
 *
 * The timer stops while the tab is hidden (no background re-renders) and the
 * count resets once the last subscriber unmounts, so a page always starts at 0.
 */
interface Clock {
  t: number;
  id: ReturnType<typeof setInterval> | undefined;
  subs: Set<() => void>;
}

const clocks = new Map<number, Clock>();

function getClock(ms: number): Clock {
  let c = clocks.get(ms);
  if (!c) {
    c = { t: 0, id: undefined, subs: new Set() };
    clocks.set(ms, c);
  }
  return c;
}

function start(ms: number, c: Clock) {
  if (c.id !== undefined || document.hidden) return;
  c.id = setInterval(() => {
    c.t += 1;
    c.subs.forEach((fn) => fn());
  }, ms);
}

function stop(c: Clock) {
  if (c.id !== undefined) {
    clearInterval(c.id);
    c.id = undefined;
  }
}

function onVisibility() {
  clocks.forEach((c, ms) => (document.hidden ? stop(c) : c.subs.size && start(ms, c)));
}

let listening = false;

function subscribe(ms: number, fn: () => void) {
  const c = getClock(ms);
  c.subs.add(fn);
  if (!listening) {
    document.addEventListener("visibilitychange", onVisibility);
    listening = true;
  }
  start(ms, c);
  return () => {
    c.subs.delete(fn);
    if (c.subs.size === 0) {
      stop(c);
      c.t = 0;
    }
  };
}

const serverSnapshot = () => 0;

/** Increments once per `ms` — drives the simulated live stream. */
export function useTick(ms: number) {
  const sub = useCallback((fn: () => void) => subscribe(ms, fn), [ms]);
  const snap = useCallback(() => getClock(ms).t, [ms]);
  return useSyncExternalStore(sub, snap, serverSnapshot);
}
