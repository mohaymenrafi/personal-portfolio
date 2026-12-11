"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { FiArrowDown } from "react-icons/fi";
import { RESUME_URL } from "@/lib/site";
import { MOTION_QUERY, motionAllowed } from "@/components/ocean/reveal";

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      if (!motionAllowed()) return;
      mm.add(MOTION_QUERY, () => {
        gsap.from(".hero-in", {
          opacity: 0,
          y: 28,
          filter: "blur(12px)",
          duration: 1.4,
          stagger: 0.12,
          ease: "expo.out",
          delay: 0.2,
          clearProps: "filter",
        });
        gsap.to(".hero-cue", {
          y: 6,
          duration: 1.6,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      data-zone="Surface"
      className="relative mx-auto flex min-h-[100svh] max-w-5xl flex-col items-center justify-center pb-20 pt-28 text-center"
    >
      <h1 className="hero-in font-display text-[clamp(3.25rem,11vw,6rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-foam [text-wrap:balance]">
        Abdullah Rafi
      </h1>

      <p className="hero-in mt-6 font-display text-[clamp(1.35rem,3vw,1.9rem)] font-medium tracking-[-0.02em] text-foam/90">
        Full-Stack Engineer
      </p>

      <p className="hero-in mt-5 max-w-[34rem] text-lg leading-relaxed text-foam [text-wrap:pretty]">
        I build web products end to end: interfaces, APIs, queues and deploys.
        Five years in production, Top Rated on Upwork.
      </p>

      <div className="hero-in mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link href="/#contact" className="pill pill-primary">
          Get in touch
        </Link>
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="pill pill-glass">
          Resume
        </a>
      </div>

      <Link
        href="/#projects"
        className="hero-in absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-sm text-foam transition-colors hover:text-foam"
      >
        Dive into the work
        <FiArrowDown className="hero-cue size-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
