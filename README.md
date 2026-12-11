# Abdullah Al Mohaymen Rafi: Portfolio

The personal site of Abdullah Al Mohaymen Rafi, a full-stack engineer with 5+ years in production and a Top Rated badge on Upwork.

**Live:** [mhabdullah.vercel.app](https://mhabdullah.vercel.app)

## The design: a dive

The site is a dive into the ocean. A WebGL water column sits behind every page. At the top you are in lit water, with light rays and caustics that move. As you scroll, the water gets darker, zone by zone, and a depth gauge on the right reads your depth: Sunlight, Twilight, Midnight, then the Abyss, where the contact form is.

- **One clock.** One `requestAnimationFrame` loop reads the scroll position, eases the depth, and drives both the shader and the gauge (`components/ocean/depth-clock.ts`).
- **Cheap water.** The shader renders at half resolution, pauses when the tab is hidden, and falls back to a CSS gradient when WebGL is not available.
- **Reduced motion.** With `prefers-reduced-motion`, the water is a still frame that only changes with depth, and the entrance animations do not run.
- **Dark only.** One deep-water palette, contrast checked against WCAG AA.

## Featured work

| Project | What it is | Links |
| --- | --- | --- |
| **Project Camp** | A team project tracker I built end to end: an Express 5, MongoDB and Redis/BullMQ API with 199 tests and Docker CI, plus a Next.js client typed from the API's OpenAPI spec. | [Demo](https://camp.mhrafi.dev/login) · [API docs](https://basecamp-api.mhrafi.dev/api/v1/docs) · [Frontend code](https://github.com/mohaymenrafi/basecamp-ui) · [API code](https://github.com/mohaymenrafi/basecamp-api) |
| **Airwork AI** | B2B SaaS talent marketplace with two portals, Stripe billing and an OpenAPI-generated SDK. | [Site](https://airwork.ai) |
| **Expatal** | Two-sided AI recruitment platform with resume parsing and an ATS. | Client work |
| **Offsight** | Construction management SaaS, migrated from Angular.js to React with 65% faster loads. | Client work |

Project content lives in `data/projects.ts`; work history in `data/experience.ts`.

## Tech stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4, shadcn/ui primitives
- **Motion:** WebGL (raw, no library) for the water, GSAP for entrances
- **Type:** Sora (display), Geist (text), SF Mono (depth readings)
- **Contact form:** React Hook Form, Zod, EmailJS
- **Hosting:** Vercel

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Hero, about, experience, selected work, contact |
| `/projects/[slug]` | A case study for one project |

## Run it locally

You need Node.js 20 or later and Yarn 1.

```bash
yarn install
```

Create `.env.local` for the contact form:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Start the dev server:

```bash
yarn dev
```

Open `http://localhost:3000`.

| Script | What it does |
| --- | --- |
| `yarn dev` | Dev server |
| `yarn build` | Production build |
| `yarn start` | Serve the production build |
| `yarn lint` | ESLint |

## Deploy

The site deploys on [Vercel](https://vercel.com). Set the same `NEXT_PUBLIC_EMAILJS_*` variables in the Vercel project settings.
