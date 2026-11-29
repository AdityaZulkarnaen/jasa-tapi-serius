"use client";

import { useSyncExternalStore } from "react";

/* Satu detak per detik dibagi ke semua countdown. */
let now: number | null = null;
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | null = null;

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!timer) {
    now = Date.now();
    timer = setInterval(() => {
      now = Date.now();
      listeners.forEach((l) => l());
    }, 1000);
    queueMicrotask(() => listeners.forEach((l) => l()));
  }
  return () => {
    listeners.delete(cb);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = null;
    }
  };
}

const getSnapshot = () => now;
const getServerSnapshot = () => null;

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown({ start, end }: { start: string; end: string }) {
  const t = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const startMs = Date.parse(start);
  const endMs = Date.parse(end);

  let phase: "loading" | "before" | "live" | "after" = "loading";
  let parts = { d: 0, h: 0, m: 0, s: 0 };
  if (t !== null) {
    if (t < startMs) {
      phase = "before";
      parts = split(startMs - t);
    } else if (t <= endMs) {
      phase = "live";
      parts = split(endMs - t);
    } else {
      phase = "after";
    }
  }

  if (phase === "after") {
    return (
      <p className="font-display text-2xl leading-tight text-eki">
        Trip selesai. SEE YOU NEXT TRIP!
      </p>
    );
  }

  const cells = [
    { v: parts.d, l: "HARI" },
    { v: parts.h, l: "JAM" },
    { v: parts.m, l: "MNT" },
    { v: parts.s, l: "DTK" },
  ];

  return (
    <div>
      <p className="mb-2 flex items-center gap-2 text-sm font-extrabold text-sumi-soft">
        {phase === "live" ? (
          <>
            <span className="led-blink inline-block size-2.5 rounded-full bg-shu [animation:led-blink_1.2s_steps(1)_infinite]" />
            LAGI HUNTING! Berakhir dalam
          </>
        ) : (
          "Hunting dimulai dalam"
        )}
      </p>
      <div className="grid grid-cols-4 gap-1.5">
        {cells.map((c) => (
          <div key={c.l} className="rounded-lg bg-sumi px-1 py-2 text-center">
            <span className="block led-text tabular font-display text-2xl leading-none sm:text-3xl">
              {phase === "loading" ? "--" : pad(c.v)}
            </span>
            <span className="mt-1.5 block text-[0.65rem] font-extrabold tracking-[0.14em] text-card/70">{c.l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
