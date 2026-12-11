"use client";

/**
 * One clock for the whole page. Every frame it reads the scroll position,
 * works out how deep the visitor is, eases toward it, and tells every
 * subscriber (the water shader, the depth gauge). Nothing else runs its own
 * animation loop for scroll.
 */

export type Zone = "Surface" | "Sunlight" | "Twilight" | "Midnight" | "Abyss";

export interface DepthState {
  /** Eased depth in metres. */
  meters: number;
  /** 0 at the surface, 1 in the abyss. Drives the water colour. */
  depth: number;
  zone: Zone;
  /** Seconds since the clock started. */
  time: number;
}

const ZONE_RANGES: Record<Zone, [number, number]> = {
  Surface: [0, 0],
  Sunlight: [0, 200],
  Twilight: [200, 1000],
  Midnight: [1000, 4000],
  Abyss: [4000, 6000],
};

const MAX_METERS = 6000;

type Listener = (s: DepthState) => void;

const listeners = new Set<Listener>();
let raf = 0;
let start = 0;
let eased = 0;
let zone: Zone = "Surface";

function targetMeters(): { meters: number; zone: Zone } {
  const sections = document.querySelectorAll<HTMLElement>("[data-zone]");
  const probe = window.innerHeight * 0.5;

  if (sections.length === 0) {
    // Pages without zones (blog, project pages) stay in the upper water.
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    const m = p * 900;
    return { meters: m, zone: m < 1 ? "Surface" : m < 200 ? "Sunlight" : "Twilight" };
  }

  let current: HTMLElement | null = null;
  for (const el of sections) {
    const r = el.getBoundingClientRect();
    if (r.top <= probe) current = el;
  }
  if (!current) return { meters: 0, zone: "Surface" };

  const name = (current.dataset.zone as Zone) ?? "Surface";
  const [from, to] = ZONE_RANGES[name] ?? [0, 0];
  const r = current.getBoundingClientRect();
  const t = Math.min(1, Math.max(0, (probe - r.top) / Math.max(1, r.height)));
  return { meters: from + (to - from) * t, zone: name };
}

function tick(now: number) {
  if (!start) start = now;
  const target = targetMeters();
  // Ease toward the target: smooth like a heavy body moving in water.
  eased += (target.meters - eased) * 0.08;
  if (Math.abs(target.meters - eased) < 0.05) eased = target.meters;
  zone = target.zone;

  const state: DepthState = {
    meters: eased,
    depth: Math.pow(Math.min(1, eased / MAX_METERS), 0.6),
    zone,
    time: (now - start) / 1000,
  };
  listeners.forEach((l) => l(state));
  raf = requestAnimationFrame(tick);
}

export function subscribeDepth(listener: Listener): () => void {
  listeners.add(listener);
  if (listeners.size === 1) raf = requestAnimationFrame(tick);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      cancelAnimationFrame(raf);
      start = 0;
    }
  };
}
