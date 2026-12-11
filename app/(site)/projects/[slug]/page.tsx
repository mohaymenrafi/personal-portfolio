import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { projects } from "@/data/projects";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.name, description: project.tagline };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto max-w-5xl pb-24 pt-32">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 rounded-full py-2 pr-3 text-sm text-tide transition-colors hover:text-foam"
      >
        <FiArrowLeft aria-hidden="true" className="size-4" />
        All work
      </Link>

      <header className="mt-8">
        <h1 className="font-display text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[1] tracking-[-0.035em] text-foam [text-wrap:balance]">
          {project.name}
        </h1>
        <p className="mt-5 max-w-[56ch] text-xl leading-relaxed text-tide">{project.tagline}</p>
        <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-drift">
          <div><dt className="sr-only">Year</dt><dd className="font-mono tnum">{project.year}</dd></div>
          <div><dt className="sr-only">Role</dt><dd>{project.role}</dd></div>
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Status</dt>
            <dd className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`size-1.5 rounded-full ${project.status === "Live" ? "bg-biolume" : "ring-1 ring-drift"}`}
              />
              {project.status}
            </dd>
          </div>
        </dl>

        {project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {project.links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`pill ${i === 0 ? "pill-primary" : "pill-glass"}`}
              >
                {link.label}
                <FiArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="glass mt-12 overflow-hidden !rounded-[1.5rem] p-2 md:p-3">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={2880}
          height={1800}
          sizes="(min-width: 1100px) 1000px, 100vw"
          className="h-auto w-full rounded-[1.1rem]"
          priority
        />
      </div>

      <div className="mt-16 grid gap-12 md:grid-cols-[1.6fr_1fr]">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-foam">Overview</h2>
          <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-tide">{project.overview}</p>

          <h2 className="mt-12 font-display text-2xl font-semibold tracking-[-0.02em] text-foam">What it does</h2>
          <ul className="mt-5 space-y-4">
            {project.features.map((f) => (
              <li key={f} className="flex gap-4 leading-relaxed text-tide">
                <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-biolume/80" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="glass h-fit p-6">
          <h2 className="font-display text-base font-semibold text-foam">Stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.techs.map((tech) => (
              <li key={tech} className="rounded-full bg-foam/[0.07] px-3 py-1 text-sm text-tide ring-1 ring-inset ring-foam/10">
                {tech}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {project.gallery?.map((shot) => (
        <figure key={shot.src} className="glass mt-16 overflow-hidden !rounded-[1.5rem] p-2 md:p-3">
          <Image src={shot.src} alt={shot.alt} width={2880} height={1800} sizes="(min-width: 1100px) 1000px, 100vw" className="h-auto w-full rounded-[1.1rem]" />
          <figcaption className="px-3 pb-2 pt-4 text-sm text-drift">{shot.alt}</figcaption>
        </figure>
      ))}

      {next.slug !== project.slug && (
        <Link
          href={`/projects/${next.slug}`}
          className="group mt-20 flex items-center justify-between gap-6 border-t border-foam/10 pt-8"
        >
          <span>
            <span className="block text-sm text-drift">Next project</span>
            <span className="mt-1 block font-display text-2xl font-semibold tracking-[-0.02em] text-foam transition-colors group-hover:text-biolume">
              {next.name}
            </span>
          </span>
          <FiArrowLeft aria-hidden="true" className="size-6 rotate-180 text-tide transition-transform duration-500 group-hover:translate-x-1" />
        </Link>
      )}
    </article>
  );
}
