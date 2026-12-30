export type Project = {
  slug: string;
  title: string;
  category: string;
  period: string;
  role: string;
  summary: string;
  problem: string;
  solution: string;
  outcome: string;
  tech: string[];
  image?: string;
  imageAlt?: string;
  // Most project screenshots anchor their title/content to the left third
  // of a wide frame - "left" keeps that in an object-cover crop instead of
  // the default center crop slicing the title in half.
  imagePosition?: "left" | "center";
  links: { label: string; href: string }[];
  featured: boolean;
};

// Real projects only — transcribed from the previous ProjectSectionDemo.tsx
// and reconciled with the professional work already documented in
// experience.ts. Order below is deliberate (enterprise supplier platform
// first, most recent client tooling last), not derived from `featured`.
// Client/product names are kept generic by design — no disclosure of the
// underlying company products.
export const projects: Project[] = [
  {
    slug: "enterprise-supplier-management-platform",
    title: "Enterprise Supplier Management Platform",
    category: "Enterprise SaaS",
    period: "Feb 2023 — Present",
    role: "Software Engineer, Aspire SoftServ",
    summary:
      "A B2B Supplier Performance Management platform — a 30-module NestJS/MongoDB backend and React/Redux frontend serving 20+ branded, multi-tenant client deployments.",
    problem:
      "A multi-tenant enterprise SaaS platform where every client gets a branded deployment, suppliers form real parent/child hierarchies, and survey data needs AI-assisted summarization — without leaking any client's data into another's, or any PII into a model prompt.",
    solution:
      "Led development of a self-referencing parent/child supplier hierarchy with aggregation-based resolution and branding inheritance for correct tenant isolation, and engineered OpenAI-powered features — survey-response summarization and structured JSON action-plan generation — with PII-safe prompt design that blocks names, contact details, and account data from ever reaching the model.",
    outcome:
      "Cut API response times by 85–90% by identifying bottleneck queries and implementing Redis caching. Also mentored 6 interns and helped ship internationalization across 13 locales — the ownership grew well past just shipping features.",
    tech: ["React", "Redux", "TypeScript", "NestJS", "MongoDB", "Mongoose/Typegoose", "Redis", "Bull Queue", "OpenAI API", "Auth0", "GCP"],
    image: "/enterprise-supplier-platform.png",
    imageAlt: "Enterprise Supplier Management Platform marketing site",
    imagePosition: "left",
    links: [],
    featured: true,
  },
  {
    slug: "franchise-dekho",
    title: "FranchiseDekho: Franchise Discovery Platform for India",
    category: "Full-Stack Platform",
    period: "2026",
    role: "Independent design and development",
    summary:
      "A full-stack platform for finding, researching and comparing franchise brands across India, with 3,000+ published brand profiles. Visitors can filter by budget, city and category, compare up to three brands, and check a franchise offer for warning signs. An automated collector finds new brands and checks details on their own websites.",
    problem:
      "Franchise information in India is scattered, and it is hard to tell which claims are documented.",
    solution:
      "Built a directory where every published profile cites a source, missing details are marked \"Not documented\", and brands are labelled verified or unverified. A background collector respects robots.txt and site terms, removes duplicates and re-checks sources before publishing. In the offer checker, the model can only point to lines in the visitor's text: each quote is checked against that text, and rule-based checks still work when AI is off.",
    outcome:
      "Live with 3,000+ sourced brand profiles, side-by-side comparison, an investment calculator, and a franchise advisor that takes plain-language requests in English, Hindi or Gujarati.",
    // The card shows the first four entries.
    tech: ["Next.js", "TypeScript", "Supabase (PostgreSQL, Auth)", "OpenAI API", "React", "Tailwind CSS", "Node.js", "Vercel"],
    image: "/franchise-dekho.png",
    imageAlt: "FranchiseDekho homepage with franchise search, brand counts and categories",
    imagePosition: "left",
    links: [
      { label: "Live site", href: "https://franchise-atlas-ashen.vercel.app" },
      { label: "GitHub", href: "https://github.com/Miten-kumar/franchise-atlas" },
    ],
    featured: true,
  },
  {
    slug: "git-gardener",
    title: "Git Gardener",
    category: "Developer Tooling",
    period: "2026",
    role: "Independent design and development",
    summary:
      "A tool that checks the health of a Git repository, explains every branch, and safely cleans up the ones that are no longer needed. It has a command line and an interactive 3D dashboard.",
    problem:
      "Repositories collect old branches. Deleting them is risky, because Git does not recognise work that was squash-merged or rebased, so nobody knows what is safe.",
    solution:
      "Git Gardener compares the exact changes on each branch with the main branch and marks it Keep, Review or Safe to delete, with the reason. Nothing is deleted without approval, and a fresh scan checks the result afterwards. The 3D tree is built with plain WebGL 2, without any 3D library.",
    outcome:
      "Cut the scan of 1,500 branches from 47 to about 11 seconds, with 79 automated tests that run against real temporary Git repositories. The online demo runs the real dashboard in the browser, with no server.",
    // The card shows the first four entries.
    tech: ["Python", "Git", "JavaScript", "WebGL 2", "HTML", "CSS", "GitHub CLI"],
    image: "/git-gardener.png",
    imageAlt: "Git Gardener dashboard comparing a repository's 3D branch tree before and after cleanup",
    imagePosition: "left",
    links: [
      { label: "Live demo", href: "https://git-gardener-bice.vercel.app" },
      { label: "GitHub", href: "https://github.com/Miten-kumar/git-gardener" },
    ],
    featured: true,
  },
  {
    slug: "hikayat-dubai",
    title: "Hikayat Dubai",
    category: "Interactive Web Experience",
    period: "2026",
    role: "Independent design and development",
    summary:
      "A bilingual story of Dubai with an interactive timeline, a then-and-now comparison slider, and a guided visual presentation.",
    problem:
      "The experience needed to make a long timeline easy to explore on phones and desktops in both English and Arabic.",
    solution:
      "Built a responsive static site with right-to-left Arabic layouts, keyboard-accessible controls, and direct links to timeline milestones.",
    outcome:
      "Published a live demo on Netlify that opens directly at the 2017 milestone.",
    tech: ["HTML", "CSS", "JavaScript", "Netlify"],
    image: "/hikayat-dubai.png",
    imageAlt: "Hikayat Dubai homepage with an illustrated portrait, a falcon and the Dubai skyline",
    imagePosition: "left",
    links: [
      {
        label: "Live demo",
        href: "https://idyllic-crostata-20aa4a.netlify.app/?lang=en#journey-2017",
      },
      {
        label: "Source",
        href: "https://github.com/Miten-kumar/Hikayat-Dubai",
      },
    ],
    featured: true,
  },
  {
    slug: "fintech-investment-platform",
    title: "Fintech Investment Platform",
    category: "Fintech / Web3",
    period: "2023",
    role: "Software Engineer, Aspire SoftServ",
    summary:
      "A blockchain-based fund investment and asset management platform, built with real KYC and payment rails instead of a crypto-only demo.",
    problem:
      "A blockchain fund investment and asset management platform still needed to be usable by real investors — which meant standard identity verification and payment processing, not just wallet connections.",
    solution:
      "Integrated KYC verification via ShuftiPro and payments via Plaid into the core investment platform, and contributed to its animated marketing website.",
    outcome:
      "A production Web3 investment platform with the compliance and payment plumbing real investors expect, not just a token demo.",
    tech: ["Next.js", "TypeScript", "GraphQL", "Tailwind CSS"],
    links: [],
    featured: false,
  },
  {
    slug: "dockerize-base-project",
    title: "Dockerize Your Base Project",
    category: "DevOps Tooling",
    period: "2023",
    role: "Solo, tooling",
    summary:
      "A cross-platform (Windows/macOS/Linux) shell + PowerShell script that Dockerizes a base React/Node/Angular project from a simple set of user prompts.",
    problem: "",
    solution: "",
    outcome: "",
    tech: ["Shell scripting", "PowerShell", "Docker"],
    links: [],
    featured: false,
  },
  {
    slug: "blog-site",
    title: "Blog Site",
    category: "MERN Stack",
    period: "2023",
    role: "Solo, MERN stack",
    summary:
      "A full CRUD blog app with sign-in/sign-up: React frontend, Node.js + MongoDB backend, image uploads, and full create/read/update/delete post management.",
    problem: "",
    solution: "",
    outcome: "",
    tech: ["React", "Node.js", "MongoDB Atlas"],
    links: [],
    featured: false,
  },
  {
    slug: "kundli-report-generator",
    title: "Project Kundal",
    category: "AI Engineering",
    period: "2026",
    role: "Solo, AI-assisted engineering",
    summary: "An AI-assisted tool that turns birth details into a personalized, astronomically accurate Vedic astrology report — built to run inside Claude Code.",
    problem:
      "Generating a real 5–6 page Vedic astrology (Jyotish) PDF report from just a birth date/time/place, without letting an LLM hallucinate the one part that actually has to be correct: the planetary positions.",
    solution:
      "Rather than letting the model guess, the chart is computed with a real sidereal Swiss Ephemeris calculation in Python first, so every placement is astronomically accurate before the AI ever writes a word of interpretation — then that data is formatted into a polished, shareable PDF from natural-language input.",
    outcome:
      "A small, concrete showcase of the AI engineering I care about: pairing an LLM with a deterministic, verifiable data source instead of trusting it to invent facts, then wrapping the result in a genuinely usable document.",
    tech: ["Python", "Claude Code", "Swiss Ephemeris", "PDF generation"],
    image: "/kundli_report.png",
    imageAlt: "Kundli Report Generator PDF output",
    imagePosition: "left",
    links: [{ label: "Source", href: "https://github.com/Miten-Kumar/kundli-report-generator" }],
    featured: true,
  },
  {
    slug: "jagdish-panipuri",
    title: "Jagdish Panipuri",
    category: "Full-Stack Platform",
    period: "2026",
    role: "Solo full-stack engineer, client project",
    summary: "A production ordering platform for a real cafe client, built as a typed pnpm monorepo instead of a throwaway app.",
    problem:
      "A cafe needed a real online ordering site — not a demo, something that could go live for actual customers and survive being maintained after launch.",
    solution:
      "Structured the whole project as a pnpm monorepo: the cafe-website frontend and api-server backend live in their own workspaces but share a common lib/ layer for database access, Zod-validated schemas, and a typed API client — so the same contracts drive both sides instead of duplicating types by hand.",
    outcome:
      "Shipped to production end to end: the frontend deployed on Vercel, the backend shipped independently to Hostinger, with SPA route fallbacks and environment-specific build pipelines for each target. It's how I now approach client work — typed end-to-end, workspace-isolated, deployed for real users rather than left as a local demo.",
    tech: ["TypeScript", "Next.js", "Zod", "pnpm workspaces", "Vercel", "Hostinger"],
    image: "/jagdish_panipuri.png",
    imageAlt: "Jagdish Panipuri cafe ordering platform interface",
    imagePosition: "left",
    links: [{ label: "Source", href: "https://github.com/Miten-Kumar/jagdishpanipuri" }],
    featured: true,
  },
  {
    slug: "apple-sso-nextauth",
    title: "Apple SSO with NextAuth",
    category: "Auth Integration",
    period: "2023",
    role: "Frontend integration",
    summary:
      "A working proof of concept wiring Apple Sign In into a Next.js app through NextAuth, alongside its usual Google/GitHub/Facebook providers.",
    problem:
      "Apple Sign In has a stricter, less forgiving setup than Google or GitHub OAuth — a private key file, a Services ID, and redirect/domain verification that's easy to get subtly wrong.",
    solution:
      "Built a real-world proof of concept integrating Apple SSO into a Next.js app through NextAuth: configuring the Apple Developer account and key file, wiring up the NextAuth provider, and handling the response flow end to end.",
    outcome:
      "A working reference implementation for a sign-in flow most tutorials get wrong on the Apple-specific edge cases.",
    tech: ["Next.js", "NextAuth"],
    image: "/apple-sso.png",
    imageAlt: "Apple SSO with NextAuth demo",
    links: [],
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
