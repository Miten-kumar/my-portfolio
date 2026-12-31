export type Project = {
  slug: string;
  title: string;
  category: string;
  period: string;
  // Shows an "In progress" label on the card.
  inProgress?: boolean;
  role: string;
  // One short line for the card. Keep it under 100 characters so that every
  // closed card has the same height.
  brief: string;
  // The opening paragraph of the project page.
  summary: string;
  problem: string;
  solution: string;
  outcome: string;
  // The first three show when a card is opened; the project page lists all.
  highlights: string[];
  tech: string[];
  image?: string;
  imageAlt?: string;
  // Most project screenshots anchor their title/content to the left third
  // of a wide frame - "left" keeps that in an object-cover crop instead of
  // the default center crop slicing the title in half.
  imagePosition?: "left" | "center";
  // Headline results, shown on the featured card only.
  metrics?: { value: string; label: string }[];
  links: { label: string; href: string }[];
  // The code is private: the card points to the contact form instead.
  privateSource?: boolean;
  // The featured project gets a full-width card.
  featured: boolean;
};

// Real projects only. Order is deliberate: the main client platform first,
// then the strongest AI and full-stack work. One featured card plus six
// regular cards fills every row at 1, 2 and 3 columns.
export const projects: Project[] = [
  {
    slug: "supplyhive",
    title: "SupplyHive: Supplier Performance Management Platform",
    category: "AI + Enterprise SaaS",
    period: "2025 — Present",
    role: "Software Engineer, Aspire SoftServ",
    brief: "An AI assistant and SaaS platform that enterprises use to score and improve their suppliers.",
    summary:
      "A B2B platform that enterprises use to score, review and improve their suppliers. I built its AI assistant on Gemini with MCP tools and brought it into Slack and Microsoft Teams, and I own the AI service that turns survey responses into summaries and action plans.",
    problem:
      "Every client gets a branded deployment, suppliers form parent/child hierarchies, and AI features have to work on real client data without leaking it to another tenant or sending personal data to a model.",
    solution:
      "Built a Python assistant on Vertex AI (Gemini) with a custom MCP server for product data and actions, per-client LLM providers with bring-your-own-key, and an OpenAI service with JSON-schema outputs and PII-safe prompts. Led the parent/child supplier hierarchy with tenant isolation.",
    outcome:
      "Cut API payloads by ~90% and the slowest endpoints from ~9 seconds to milliseconds, across 20+ branded client deployments.",
    highlights: [
      "Assistant that works inside Slack and Microsoft Teams, backed by a custom MCP server",
      "Each client can connect its own AI provider account and control its own billing",
      "Survey summaries and action plans with JSON-schema outputs and PII-safe prompts",
      "Parent/child supplier hierarchy with branding inheritance and tenant isolation",
    ],
    tech: ["Python", "Vertex AI Gemini", "MCP", "OpenAI API", "NestJS", "React", "TypeScript", "MongoDB", "Redis", "Slack API", "Microsoft Teams", "Auth0", "GCP"],
    image: "/enterprise-supplier-platform.png",
    imageAlt: "SupplyHive public website",
    imagePosition: "left",
    metrics: [
      { value: "~9s to ms", label: "slowest endpoints" },
      { value: "~90%", label: "smaller API payloads" },
      { value: "20+", label: "client deployments" },
    ],
    links: [{ label: "Product website", href: "https://supplyhive.com" }],
    featured: true,
  },
  {
    slug: "franchise-dekho",
    inProgress: true,
    title: "FranchiseDekho: Franchise Discovery Platform for India",
    category: "Full-Stack Platform",
    period: "2026",
    role: "Independent design and development",
    brief: "Find and compare franchises in India, with 3,000+ brand profiles and an AI offer checker.",
    summary:
      "A live platform to find and compare franchises in India, with 3,000+ published brand profiles. An AI offer checker flags warning signs and quotes the exact line it relies on, and an automated pipeline finds, verifies and de-duplicates brand data.",
    problem:
      "Franchise information in India is scattered, and it is hard to tell which claims are documented.",
    solution:
      "Built a directory where every published profile cites a source, missing details are marked \"Not documented\", and brands are labelled verified or unverified. A background collector respects robots.txt and site terms, removes duplicates and re-checks sources before publishing. In the offer checker, the model can only point to lines in the visitor's text: each quote is checked against that text, and rule-based checks still work when AI is off.",
    outcome:
      "Live with 3,000+ sourced brand profiles, side-by-side comparison, an investment calculator, and a franchise advisor that takes plain-language requests in English, Hindi or Gujarati.",
    highlights: [
      "AI offer checker that flags warning signs and quotes the exact line it relies on",
      "Franchise advisor that understands plain requests in English, Hindi or Gujarati",
      "Side-by-side brand comparison and an investment calculator",
      "Automated pipeline that finds, verifies and de-duplicates brand data",
      "Admin area where drafts and their sources are reviewed before publishing",
    ],
    tech: ["Next.js", "TypeScript", "Supabase (PostgreSQL, Auth)", "OpenAI API", "React", "Tailwind CSS", "Node.js", "Vercel"],
    image: "/franchise-dekho.png",
    imageAlt: "FranchiseDekho homepage with franchise search, brand counts and categories",
    imagePosition: "left",
    links: [
      { label: "Live site", href: "https://franchise-atlas-ashen.vercel.app" },
      { label: "GitHub", href: "https://github.com/Miten-kumar/franchise-atlas" },
    ],
    featured: false,
  },
  {
    slug: "git-gardener",
    inProgress: true,
    title: "Git Gardener",
    category: "Developer Tooling",
    period: "2026",
    role: "Independent design and development",
    brief: "Explains every branch in a Git repository and safely removes the ones you no longer need.",
    summary:
      "A tool that explains every branch in a Git repository and safely removes the ones no longer needed. It spots squash-merged and rebased work that Git misses, and shows the result as an interactive 3D tree.",
    problem:
      "Repositories collect old branches. Deleting them is risky, because Git does not recognise work that was squash-merged or rebased, so nobody knows what is safe.",
    solution:
      "Git Gardener compares the exact changes on each branch with the main branch and marks it Keep, Review or Safe to delete, with the reason. Nothing is deleted without approval, and a fresh scan checks the result afterwards. The 3D tree is built with plain WebGL 2, without any 3D library.",
    outcome:
      "Cut the scan of 1,500 branches from 47 to about 11 seconds, with 98 automated tests that run against real temporary Git repositories. The online demo runs the real dashboard in the browser, with no server.",
    highlights: [
      "Finds squash merges, rebase merges and cherry-picks that Git itself misses",
      "Marks each branch Keep, Review or Safe to delete, and gives the reason",
      "Shows a dry run before deleting, and one undo command brings branches back",
      "Needs no extra packages: one Python file and one page drawn with plain WebGL 2",
      "Always keeps a branch that has an open or draft pull request",
    ],
    tech: ["Python", "Git", "JavaScript", "WebGL 2", "HTML", "CSS", "GitHub CLI"],
    image: "/git-gardener.png",
    imageAlt: "Git Gardener dashboard comparing a repository's 3D branch tree before and after cleanup",
    imagePosition: "left",
    links: [
      { label: "Live demo", href: "https://git-gardener-bice.vercel.app" },
      { label: "GitHub", href: "https://github.com/Miten-kumar/git-gardener" },
    ],
    featured: false,
  },
  {
    slug: "umbrella",
    inProgress: true,
    title: "Umbrella: Pharma Quality & Compliance Platform",
    category: "Multi-Tenant SaaS",
    period: "2026 — Present",
    role: "Full-stack engineer",
    brief: "One platform for pharma compliance and lab work, built on Node.js microservices and React.",
    summary:
      "One platform for pharma compliance and lab work, built on Node.js microservices with a React frontend. The GxP and lab management (LIMS) services are open, and four more are planned. I built the LIMS backend with role-based access and a full audit history.",
    problem:
      "Pharma labs must be able to show who changed what and when, across sample, test and result records.",
    solution:
      "Built the LIMS backend on PostgreSQL and Sequelize with consistent REST contracts for create, update, soft-delete, restore and audit history, plus role-based access control.",
    outcome:
      "Deployed on EC2 with Docker Compose behind Nginx, and architected for millions of records per module.",
    highlights: [
      "Lab records with create, update, soft-delete, restore and a full audit history",
      "Role-based access control across the lab management (LIMS) backend",
      "Separate GxP and LIMS services, with four more services planned",
      "Runs on AWS EC2 with Docker Compose behind Nginx",
    ],
    tech: ["Node.js", "TypeScript", "PostgreSQL", "React", "Express.js", "Sequelize", "Docker", "Nginx"],
    image: "/umbrella.png",
    imageAlt: "Umbrella dashboard listing its GxP, LIMS, QMS, ERP, MES and CSV services",
    imagePosition: "left",
    links: [],
    featured: false,
  },
  {
    slug: "kundli-report-generator",
    title: "Project Kundal",
    category: "AI Engineering",
    period: "2026",
    role: "Solo, AI-assisted engineering",
    brief: "An AI agent workflow that turns birth details into a Vedic astrology PDF report.",
    summary: "An AI agent workflow for Claude Code that turns birth details into a Vedic astrology PDF report. A Python script calculates every planetary position first, so the model explains verified data instead of inventing it.",
    problem:
      "A language model can write a convincing astrology report and still get the planetary positions wrong, and those positions are the one part that has to be correct.",
    solution:
      "A Python script calculates the chart first with the Swiss Ephemeris. The AI agent may only use that result: it explains the data in simple language and formats it into a PDF report.",
    outcome:
      "A 5–6 page report where every position comes from a real calculation. It shows how I like to build AI features: the model explains verified data and never invents it.",
    highlights: [
      "A Python script calculates every planetary position before the AI writes anything",
      "Draws four birth charts from the same calculated data",
      "Answers the person's own questions, or writes a general reading if there are none",
      "Treats each request separately, so one person's data never reaches another report",
    ],
    tech: ["Python", "Claude Code", "Swiss Ephemeris", "PDF generation"],
    image: "/kundli_report.png",
    imageAlt: "Kundli Report Generator PDF output",
    imagePosition: "left",
    privateSource: true,
    links: [],
    featured: false,
  },
  {
    slug: "jagdish-panipuri",
    title: "Jagdish Panipuri",
    category: "Full-Stack Platform",
    period: "2026",
    role: "Solo full-stack engineer, client project",
    brief: "An ordering platform for a cafe: menu and cart, admin area and live order status.",
    summary: "An ordering platform for a cafe client: menu and cart for customers, an admin area for staff, and live order status. Validation schemas and the API client are generated from one OpenAPI spec.",
    problem:
      "The cafe needed an online ordering site that real customers could use and that would stay easy to maintain after launch.",
    solution:
      "Built a pnpm monorepo where the website and the API server share one layer for database access, Zod validation and a typed API client, so both sides follow the same contracts.",
    outcome:
      "Shipped end to end, with the frontend on Vercel and the backend on Hostinger, and a separate build pipeline for each.",
    highlights: [
      "Live order status board that updates through server-sent events",
      "Admin area for the menu, orders, branches, gallery, users and analytics",
      "Validation and the API client are generated from one OpenAPI spec",
      "Customers can browse the menu, order from a cart and track their order",
    ],
    tech: ["React", "Express.js", "PostgreSQL", "TypeScript", "Vite", "Drizzle ORM", "Zod", "pnpm workspaces"],
    image: "/jagdish_panipuri.png",
    imageAlt: "Jagdish Panipuri cafe ordering platform interface",
    imagePosition: "left",
    links: [{ label: "GitHub", href: "https://github.com/Miten-Kumar/jagdishpanipuri" }],
    featured: false,
  },
  {
    slug: "hikayat-dubai",
    title: "Hikayat Dubai",
    category: "Interactive Web Experience",
    period: "2026",
    role: "Independent design and development",
    brief: "A bilingual story of Dubai with a timeline, a then-and-now slider and a guided tour.",
    summary:
      "A bilingual story of Dubai with an interactive timeline, a then-and-now comparison slider, and a guided visual presentation.",
    problem:
      "The experience needed to make a long timeline easy to explore on phones and desktops in both English and Arabic.",
    solution:
      "Built a responsive static site with right-to-left Arabic layouts, keyboard-accessible controls, and direct links to timeline milestones.",
    outcome:
      "Published a live demo on Netlify that opens directly at the 2017 milestone.",
    highlights: [
      "Full English and Arabic versions, with a right-to-left layout for Arabic",
      "Interactive timeline where every milestone has its own direct link",
      "Then-and-now comparison slider and a guided visual presentation",
      "Plain HTML, CSS and JavaScript, with no packages or API keys needed",
    ],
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
        label: "GitHub",
        href: "https://github.com/Miten-kumar/Hikayat-Dubai",
      },
    ],
    featured: false,
  },
];
