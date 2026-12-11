"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { featuredProjects, type Project } from "@/data/projects";
import { surfaceIn } from "@/components/ocean/reveal";

function OriginTicket({ project }: { project: Project }) {
  return (
    <dl className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-drift">
      <div className="flex gap-1.5">
        <dt className="sr-only">Year</dt>
        <dd className="font-mono tnum">{project.year}</dd>
      </div>
      <div className="flex gap-1.5">
        <dt className="sr-only">Role</dt>
        <dd>{project.role}</dd>
      </div>
      <div className="flex items-center gap-1.5">
        <dt className="sr-only">Status</dt>
        <dd className="flex items-center gap-1.5">
          {project.status === "Live" ? (
            <span aria-hidden="true" className="size-1.5 rounded-full bg-biolume shadow-[0_0_0_3px_rgb(126_240_232/0.2)]" />
          ) : (
            <span aria-hidden="true" className="size-1.5 rounded-full ring-1 ring-drift" />
          )}
          {project.status}
        </dd>
      </div>
    </dl>
  );
}

function Links({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.links.map((link, i) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`pill ${i === 0 && !compact ? "pill-primary" : "pill-glass"} !min-h-10 !px-4 !py-2 text-sm`}
        >
          {link.label}
          <FiArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      ))}
      <Link
        href={`/projects/${project.slug}`}
        className="pill !min-h-10 !px-3 !py-2 text-sm text-tide hover:text-foam"
      >
        Case study
        <FiArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => void surfaceIn(".proj-in"), { scope: ref });

  const [lead, ...rest] = featuredProjects;

  return (
    <section ref={ref} id="projects" data-zone="Midnight" className="mx-auto max-w-5xl scroll-mt-24 py-28 md:py-36">
      <div className="mx-auto max-w-5xl">
        <h2 className="proj-in font-display text-4xl font-semibold tracking-[-0.03em] text-foam md:text-5xl">
          Selected work
        </h2>
        <p className="proj-in mt-4 max-w-[52ch] text-lg leading-relaxed text-tide">
          The newest first. Project Camp is open source and live; the others are client
          products I built as part of their teams.
        </p>
      </div>

      {/* Lead project */}
      <article className="proj-in mt-14 glass overflow-hidden !rounded-[1.75rem] p-3 md:p-4">
        <Link href={`/projects/${lead.slug}`} className="group block overflow-hidden rounded-[1.25rem]" tabIndex={-1} aria-hidden="true">
          <Image
            src={lead.image}
            alt={lead.imageAlt}
            width={2880}
            height={1800}
            sizes="(min-width: 1200px) 1150px, 100vw"
            className="h-auto w-full transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
          />
        </Link>
        <div className="grid gap-8 px-3 pb-4 pt-8 md:grid-cols-[1.1fr_1fr] md:px-6 md:pb-6">
          <div>
            <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-foam md:text-4xl">
              <Link href={`/projects/${lead.slug}`} className="hover:text-biolume transition-colors">
                {lead.name}
              </Link>
            </h3>
            <p className="mt-3 text-lg leading-relaxed text-tide">{lead.tagline}</p>
            <div className="mt-4">
              <OriginTicket project={lead} />
            </div>
            <div className="mt-6">
              <Links project={lead} />
            </div>
          </div>
          <div>
            <ul className="space-y-3">
              {lead.features.slice(0, 4).map((f) => (
                <li key={f} className="flex gap-3 leading-relaxed text-tide">
                  <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-biolume/80" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
              {lead.techs.map((t) => (
                <li key={t} className="rounded-full bg-foam/[0.07] px-3 py-1 text-[13px] text-tide ring-1 ring-inset ring-foam/10">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {/* The rest */}
      <div className="mx-auto mt-20 flex max-w-5xl flex-col gap-20 md:mt-28 md:gap-28">
        {rest.map((project, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={project.slug} className="proj-in grid items-center gap-8 md:grid-cols-12 md:gap-10">
              <Link
                href={`/projects/${project.slug}`}
                tabIndex={-1}
                aria-hidden="true"
                className={`group glass block overflow-hidden !rounded-[1.25rem] p-2 md:col-span-7 ${flip ? "md:order-2" : ""}`}
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={1200}
                  height={750}
                  sizes="(min-width: 900px) 560px, 100vw"
                  className="aspect-[16/10] h-auto w-full rounded-[0.9rem] object-cover object-top transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </Link>
              <div className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-foam md:text-3xl">
                  <Link href={`/projects/${project.slug}`} className="hover:text-biolume transition-colors">
                    {project.name}
                  </Link>
                </h3>
                <p className="mt-3 leading-relaxed text-tide">{project.overview}</p>
                <div className="mt-4">
                  <OriginTicket project={project} />
                </div>
                <p className="mt-4 text-sm text-drift">{project.techs.join(" · ")}</p>
                <div className="mt-6">
                  <Links project={project} compact />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
