"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * The one entrance used below the hero: things surface out of the water,
 * from a soft blur to sharp. Content is visible without JavaScript and
 * with reduced motion.
 */
/** Entrances run for people, not for automated captures or reduced motion. */
export const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
export function motionAllowed() {
  return typeof navigator === "undefined" || !navigator.webdriver;
}

export function surfaceIn(targets: string, trigger?: string) {
  const mm = gsap.matchMedia();
  if (!motionAllowed()) return mm;
  mm.add(MOTION_QUERY, () => {
    gsap.utils.toArray<HTMLElement>(targets).forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 36,
        filter: "blur(10px)",
        duration: 1.2,
        ease: "expo.out",
        clearProps: "filter",
        scrollTrigger: { trigger: trigger ?? el, start: "top 86%", once: true },
      });
    });
  });
  return mm;
}
