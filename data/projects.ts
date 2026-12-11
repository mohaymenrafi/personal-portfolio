export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  name: string;
  /** One line under the name. */
  tagline: string;
  overview: string;
  features: string[];
  techs: string[];
  image: string;
  imageAlt: string;
  /** Extra screenshots for the project page. */
  gallery?: { src: string; alt: string }[];
  year: string;
  role: string;
  /** "Live" when visitors can open it, otherwise what it is. */
  status: "Live" | "Client work";
  links: ProjectLink[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "project-camp",
    name: "Project Camp",
    tagline: "A team project tracker, built end to end: API, web app, tests and deploys.",
    overview:
      "A project management app for small teams: projects with per-project roles, a drag-and-drop Kanban board, tasks with subtasks, and notes. I designed and built both halves. The REST API runs on Express 5, MongoDB and Redis with a BullMQ email queue, 199 tests and Docker images from CI. The Next.js client calls it through an SDK generated from the API's OpenAPI spec, so a contract change shows up as a type error.",
    features: [
      "Login sessions per device: each refresh token is stored as a hash and rotated on every refresh",
      "Project roles checked against the database on every request; outsiders get a 404",
      "Email sent through a Redis + BullMQ queue with retries, so sign-up never waits on SMTP",
      "Kanban board with mouse, touch and keyboard drag and drop, optimistic moves and rollback",
      "Typed SDK generated from the OpenAPI spec; the type checker finds every API break",
      "199 Vitest tests on an in-memory MongoDB; CI builds Docker images and deploys to Vercel",
    ],
    techs: [
      "Node.js",
      "Express 5",
      "MongoDB",
      "Redis + BullMQ",
      "Zod + OpenAPI",
      "Next.js 16",
      "TanStack Query",
      "dnd-kit",
      "Docker",
      "GitHub Actions",
    ],
    image: "/project-images/project-camp-board.png",
    imageAlt: "Project Camp Kanban board in the dark theme with four status columns",
    gallery: [
      {
        src: "/project-images/project-camp-drawer.png",
        alt: "A Project Camp task open in the side drawer, with subtasks",
      },
    ],
    year: "2026",
    role: "Solo: design, API, frontend, CI/CD",
    status: "Live",
    links: [
      { label: "Try the demo", href: "https://camp.mhrafi.dev/login" },
      { label: "API docs", href: "https://basecamp-api.mhrafi.dev/api/v1/docs" },
      { label: "Frontend code", href: "https://github.com/mohaymenrafi/basecamp-ui" },
      { label: "API code", href: "https://github.com/mohaymenrafi/basecamp-api" },
    ],
    featured: true,
  },
  {
    slug: "airwork-ai",
    name: "Airwork AI",
    tagline: "A B2B SaaS talent marketplace with two portals.",
    overview:
      "A full-scale B2B SaaS talent marketplace with dual portals for organizations and talent. Features Stripe billing, Google OAuth, OpenAPI-generated TypeScript SDK, and PostHog analytics.",
    features: [
      "Dual portal architecture (organization + talent)",
      "Stripe subscription billing with upgrade/downgrade flows",
      "OpenAPI-first SDK generation (TypeScript + Zod schemas)",
      "Multi-step onboarding with server-side route guards",
      "PostHog & Meta Pixel analytics integration",
    ],
    techs: ["Next.js", "TypeScript", "React Query", "Stripe", "Zod", "PostHog", "Tailwind CSS"],
    image: "/project-images/airwork-landing.png",
    imageAlt: "Airwork AI landing page",
    year: "2025",
    role: "Lead Frontend Engineer",
    status: "Live",
    links: [{ label: "Visit site", href: "https://airwork.ai" }],
    featured: true,
  },
  {
    slug: "expatal",
    name: "Expatal",
    tagline: "A two-sided AI recruitment platform.",
    overview:
      "A two-sided AI recruitment platform with a Candidate Portal and Recruiter Portal. Integrates OpenAI for resume parsing, candidate summarization, and natural language smart search. Includes a full ATS with drag-and-drop pipeline management.",
    features: [
      "OpenAI-powered resume parsing and candidate summarization",
      "Natural language smart search for recruiters",
      "Full ATS with multi-stage interview pipeline (drag-and-drop)",
      "Role-based auth: email, Google OAuth, LinkedIn OAuth",
      "File handling via Cloudflare R2 with S3/GCS fallback",
    ],
    techs: ["Next.js", "React", "Vite", "TypeScript", "OpenAI API", "Cloudflare R2", "JWT"],
    image: "/project-images/talt-expatal.png",
    imageAlt: "Expatal recruitment platform screen",
    year: "2024",
    role: "Software Engineer",
    status: "Client work",
    links: [],
    featured: true,
  },
  {
    slug: "offsight",
    name: "Offsight",
    tagline: "Construction management SaaS, migrated from Angular.js to React.",
    overview:
      "Led the frontend migration of a modular construction management SaaS from Angular.js to React.js. Reduced load times by 65%, serving 43 global enterprise clients and generating millions in revenue.",
    features: [
      "Angular → React + TypeScript migration with 30% dev efficiency gain",
      "65% load time reduction through performance optimization",
      "Drag-and-drop form builder with 7+ field types and conditional logic",
      "PDF editor, workflow automation, and report generation",
      "Forecasting, analytics, and feature-permission management",
    ],
    techs: ["React.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "react-beautiful-dnd"],
    image: "/project-images/offsight-landing.png",
    imageAlt: "Offsight construction management landing page",
    year: "2023",
    role: "Software Engineer",
    status: "Client work",
    links: [],
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
