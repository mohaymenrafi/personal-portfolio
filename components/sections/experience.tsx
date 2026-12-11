"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { experiences } from "@/data/experience";
import { surfaceIn } from "@/components/ocean/reveal";

export default function Experience() {
  const [active, setActive] = useState(0);
  const current = experiences[active];
  const ref = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useGSAP(() => void surfaceIn(".exp-in"), { scope: ref });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(panelRef.current, { opacity: 0, y: 12, filter: "blur(6px)", duration: 0.6, ease: "expo.out", clearProps: "filter" });
      });
    },
    { dependencies: [active], revertOnUpdate: true },
  );

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = (active + dir + experiences.length) % experiences.length;
    setActive(next);
    document.getElementById(`exp-tab-${next}`)?.focus();
  }

  return (
    <section ref={ref} id="experience" data-zone="Twilight" className="mx-auto max-w-5xl scroll-mt-24 py-28 md:py-36">
      <h2 className="exp-in font-display text-4xl font-semibold tracking-[-0.03em] text-foam md:text-5xl">
        Where I&apos;ve worked
      </h2>

      <div className="exp-in mt-12 grid gap-6 md:grid-cols-[15rem_1fr]">
        <div
          role="tablist"
          aria-label="Companies"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] md:flex-col md:overflow-visible md:pb-0"
        >
          {experiences.map((exp, i) => {
            const selected = i === active;
            return (
              <button
                key={exp.company}
                id={`exp-tab-${i}`}
                role="tab"
                aria-selected={selected}
                aria-controls="exp-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={`shrink-0 rounded-xl px-4 py-3 text-left transition-colors duration-300 ${
                  selected ? "bg-foam/[0.12] text-foam" : "text-tide hover:bg-foam/[0.06] hover:text-foam"
                }`}
              >
                <span className="block whitespace-nowrap text-[15px] font-medium">{exp.company}</span>
                <span className="block whitespace-nowrap font-mono text-[11px] text-drift">{exp.period}</span>
              </button>
            );
          })}
        </div>

        <div id="exp-panel" role="tabpanel" aria-labelledby={`exp-tab-${active}`} className="glass p-7 md:p-9">
          <div ref={panelRef}>
            <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-foam md:text-2xl">
              {current.title} <span className="text-biolume">at {current.company}</span>
            </h3>
            <p className="mt-2 text-sm text-drift">
              {current.period} · {current.location}
            </p>
            <ul className="mt-6 space-y-4">
              {current.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-4 leading-relaxed text-tide">
                  <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-biolume/80" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
