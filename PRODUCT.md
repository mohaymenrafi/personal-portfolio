# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Upwork clients** deciding in about two minutes whether to hire Abdullah Al Mohaymen Rafi for a web product. They skim the work, open a project, and contact him.
- **Recruiters and hiring managers** for full-time roles. They check experience and open the resume.

Both audiences carry equal weight. The two primary actions are equal: get in touch (email / contact form) and open the resume.

## Product Purpose

A personal portfolio for a full-stack engineer with 5+ years of production work. It must show, quickly and with proof, that he designs and ships complete products: frontend architecture, backend APIs, queues, infrastructure, CI and deploys. Success: a visitor understands who he is, trusts the work, and acts (contact or resume) in one visit.

## Positioning

A frontend specialist (Lead Frontend Engineer at Airwork AI, Top Rated on Upwork) who now also builds and ships the backend end to end. Project Camp is the proof: an Express 5 / MongoDB / Redis + BullMQ API with 199 tests and Docker CI, plus its own Next.js client with a typed OpenAPI contract, both live on a custom domain.

## Operating Context

- Next.js 16 App Router, React 19, Tailwind CSS v4, GSAP, shadcn/ui primitives. Hosted on Vercel.
- Public pages: home (hero, about, experience, projects, contact) and project detail pages (`/projects/[slug]`). The blog routes still exist but are hidden from navigation (decided 2026-12-11).
- Admin and login pages exist for writing blog posts; they are internal and not part of the public design.
- Project data lives in `data/projects.ts`; experience in `data/experience.ts`.

## Capabilities and Constraints

- Contact form sends through EmailJS. Resume is an external link.
- Blog content loads client-side with a "server is waking up" retry state.
- Dark theme only on public pages (decided 2026-12-11).
- The README must not mention the blog.

## Brand Commitments

- Name: Abdullah Al Mohaymen Rafi ("Abdullah Rafi", short mark "rafi.").
- Role title: Full-Stack Engineer (decided 2026-12-11). The Airwork job title in Experience stays "Lead Frontend Engineer".
- Visual direction requested by the owner: a sci-fi website with an ocean feel.
- The previous navy/teal look is retired.

## Evidence on Hand

- Project screenshots in `public/project-images/` (Airwork, Expatal, Offsight, others) and `public/project-images/project-camp-*.png` (from the Project Camp UI repo).
- Profile photo: `public/images/rafi_portfolio.jpg`.
- Real facts: 5+ years, Top Rated on Upwork, Offsight 65% load-time reduction and 43 enterprise clients, Project Camp 199 tests and measured Lighthouse numbers.
- No testimonials or client logos on hand. Do not invent them.

## Product Principles

1. Proof over adjectives: every claim points to a project, a number or a live link.
2. The work leads; the decoration never hides it.
3. Two clear exits on every page: contact and resume.
4. Fast and readable on a phone; motion never blocks content.

## Accessibility & Inclusion

WCAG 2.2 AA contrast, full keyboard use, visible focus, and reduced-motion support for all animation.
