"use client";

import { useEffect, useRef } from "react";
import { subscribeDepth } from "./depth-clock";

/** Compact depth reading for the nav pill, where the side gauge doesn't fit. */
export default function DepthReadout({
  className = "",
}: {
  className?: string;
}) {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let last = "";
    return subscribeDepth((s) => {
      const text = `${Math.round(s.meters).toLocaleString("en-US")} m · ${s.zone}`;
      if (text !== last && textRef.current) {
        textRef.current.textContent = text;
        last = text;
      }
    });
  }, []);

  return (
    <span
      aria-hidden="true"
      className={`items-center gap-2 whitespace-nowrap ${className}`}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-biolume" />
      <span ref={textRef} className="font-mono text-[11px] tnum text-drift">
        0 m · Surface
      </span>
    </span>
  );
}
