"use client";

import { useEffect, useRef } from "react";
import { subscribeDepth } from "./depth-clock";

const MARKS = [
  { m: 0, label: "0" },
  { m: 200, label: "200" },
  { m: 1000, label: "1,000" },
  { m: 4000, label: "4,000" },
  { m: 6000, label: "6,000" },
];

// Positions on the gauge: zones get equal room, not linear metres.
function position(m: number) {
  const stops = MARKS.map((x) => x.m);
  for (let i = 0; i < stops.length - 1; i++) {
    if (m <= stops[i + 1]) {
      const t = (m - stops[i]) / (stops[i + 1] - stops[i]);
      return (i + t) / (stops.length - 1);
    }
  }
  return 1;
}

export default function DepthGauge() {
  const markerRef = useRef<HTMLDivElement>(null);
  const metersRef = useRef<HTMLSpanElement>(null);
  const zoneRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let lastText = "";
    let lastZone = "";
    return subscribeDepth((s) => {
      const p = position(s.meters);
      if (markerRef.current)
        markerRef.current.style.transform = `translateY(${p * 100}cqh)`;
      const text = `${Math.round(s.meters).toLocaleString("en-US")} m`;
      const zone = s.zone === "Surface" ? "Surface" : `${s.zone} zone`;
      if (text !== lastText || zone !== lastZone) {
        if (metersRef.current) metersRef.current.textContent = text;
        if (zoneRef.current) zoneRef.current.textContent = zone;
        lastText = text;
        lastZone = zone;
      }
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-14 top-1/2 z-40 hidden h-[52vh] -translate-y-1/2 min-[1440px]:block"
    >
      <div className="relative h-full w-px bg-foam/20 [container-type:size]">
        {MARKS.map((mark, i) => (
          <div
            key={mark.m}
            className="absolute left-0 flex items-center gap-2"
            style={{
              top: `${(i / (MARKS.length - 1)) * 100}%`,
              transform: "translateY(-50%)",
            }}
          >
            <span className="h-px w-2 bg-foam/40" />
            <span className="font-mono text-[10px] tnum text-drift">
              {mark.label}
            </span>
          </div>
        ))}
        <div
          ref={markerRef}
          className="absolute -left-[3px] top-0 will-change-transform"
        >
          <div className="-translate-y-1/2">
            <span className="block size-[7px] rounded-full bg-biolume shadow-[0_0_0_4px_rgb(126_240_232/0.18)]" />
            <div className="absolute right-5 top-1/2 -translate-y-1/2 whitespace-nowrap text-right">
              <span
                ref={metersRef}
                className="block font-mono text-xs tnum text-foam"
              >
                0 m
              </span>
              <span ref={zoneRef} className="block text-[11px] text-drift">
                Surface
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
