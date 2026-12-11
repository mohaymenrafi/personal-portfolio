"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { surfaceIn } from "@/components/ocean/reveal";

const stack = [
  {
    name: "Frontend",
    items: ["TypeScript", "React", "Next.js", "React Native", "TanStack Query", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    name: "Backend",
    items: ["Node.js", "Express", "MongoDB", "PostgreSQL", "Redis + BullMQ", "REST + OpenAPI", "Zod", "JWT auth"],
  },
  {
    name: "Delivery",
    items: ["Docker", "GitHub Actions", "Vitest / Jest", "Vercel", "Sentry", "Stripe", "OpenAI APIs"],
  },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => void surfaceIn(".about-in"), { scope: ref });

  return (
    <section ref={ref} id="about" data-zone="Sunlight" className="mx-auto max-w-5xl scroll-mt-24 py-28 md:py-36">
      <div className="grid items-start gap-12 md:grid-cols-[1fr_17rem] md:gap-16">
        <div>
          <h2 className="about-in font-display text-4xl font-semibold tracking-[-0.03em] text-foam md:text-5xl">
            From the interface down to the database.
          </h2>

          <div className="about-in mt-8 max-w-[62ch] space-y-5 text-lg leading-relaxed text-tide">
            <p>
              I&apos;m a software engineer in Rajshahi, Bangladesh, with more than five years
              of production work and a <span className="text-foam">Top Rated badge on Upwork</span> from
              four years of freelance delivery.
            </p>
            <p>
              I started deep in the frontend: large React and TypeScript codebases, migrations,
              B2B SaaS and AI platforms. I still lead frontend work at Airwork AI.
            </p>
            <p>
              Today I build the <span className="text-foam">whole stack</span>. My latest project,
              Project Camp, has an Express and MongoDB API with per-device sessions, a Redis email
              queue, 199 tests and Docker CI, and its own Next.js client typed from the API&apos;s
              OpenAPI contract.
            </p>
          </div>
        </div>

        <figure className="about-in relative mx-auto w-56 md:mt-3 md:w-full">
          <div className="glass overflow-hidden !rounded-[1.5rem] p-2">
            <Image
              src="/images/rafi_portfolio.jpg"
              alt="Portrait of Abdullah Al Mohaymen Rafi"
              width={320}
              height={320}
              className="h-auto w-full rounded-[1.1rem] object-cover"
              priority
            />
          </div>
        </figure>
      </div>

      <div className="about-in mt-16 grid gap-4 md:grid-cols-3">
        {stack.map((group) => (
          <div key={group.name} className="glass p-6">
            <h3 className="font-display text-base font-semibold tracking-[-0.01em] text-foam">{group.name}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-foam/[0.07] px-3 py-1 text-sm text-tide ring-1 ring-inset ring-foam/10"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
