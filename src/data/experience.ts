export type ExperienceEntry = {
  period: string;
  company: string;
  role: string;
  project?: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tech: string[];
  writing?: { title: string; href: string; description: string }[];
};

// Kept in sync with the resume PDF in /public (Miten_Resume.pdf) — that's
// the source of truth for dates, metrics, and framing. One continuous role
// at Aspire SoftServ since Feb 2023, with the enterprise supplier platform
// as the primary, ongoing engagement and the earlier fintech platform work
// underneath it.
export const experience: ExperienceEntry[] = [
  {
    period: "2025 — Present",
    company: "Aspire SoftServ Private Ltd (since Feb 2023)",
    role: "Software Engineer (Full Stack Developer)",
    project: "SupplyHive, Supplier Performance Management Platform",
    current: true,
    summary:
      "Own client features end-to-end — from requirements and system design through production support — on a multi-tenant B2B platform with a NestJS/MongoDB backend, a React/TypeScript frontend, and an AI assistant built on Vertex AI (Gemini) and MCP tools.",
    highlights: [
      "Built the platform's AI assistant in Python on Vertex AI (Gemini), and a custom MCP server that exposes product data and actions as assistant tools",
      "Brought the assistant into Slack and Microsoft Teams — workspace connection, account linking, a Slack slash command and Home tab, and replies formatted for each app; now extending it to WhatsApp and Telegram",
      "Added per-client LLM providers with a bring-your-own-key option, so each client can run the assistant on its own AI account and control its own billing",
      "Own the AI summary and action-plan service on OpenAI — JSON-schema structured outputs, a concurrency limiter, retries and response caching to cut cost, with PII-safe prompt design",
      "Cut API payloads by ~90% and brought the slowest endpoints from ~9s to milliseconds across 20+ high-traffic endpoints, and rebuilt the Redis caching layer to eliminate stale-data bugs",
      "Re-engineered Auth0 bulk user import with tuned batching and concurrency — from ~1,000 users in 8–9 minutes to 4,000–5,000 in 1–2 minutes",
      "Led development of the parent/child supplier hierarchy — a self-referencing data model with branding inheritance and correct tenant isolation across 20+ branded client deployments",
      "Led an upgrade of 91 npm packages and Node.js 18 to 22 in two weeks with zero regressions; shipped 100+ client-facing features and mentor junior engineers",
    ],
    tech: ["React", "TypeScript", "NestJS", "Python", "MongoDB", "Redis", "Bull Queue", "Vertex AI Gemini", "OpenAI API", "Claude", "MCP", "Slack API", "Microsoft Teams", "Auth0", "GCP"],
    writing: [
      {
        title: "Taming the Bill: Strategies for Optimizing Infrastructure Costs in the Age of AI",
        href: "https://medium.com/@miten.patel_67993/taming-the-bill-strategies-for-optimizing-infrastructure-costs-in-the-age-of-ai-e124deef0807",
        description:
          "How product teams can control cloud and AI costs without weakening reliability, performance, or growth.",
      },
      {
        title: "AI Systems for Production, Beyond the Prompt",
        href: "https://medium.com/@miten.patel_67993/ai-systems-for-production-beyond-the-prompt-architecting-multi-agent-ai-systems-for-production-1088c6effb0f",
        description:
          "The orchestration patterns, guardrails, and metrics that turn multi-agent AI systems into reliable production software.",
      },
      {
        title: "TanStack Upgrade — Full Package Update, Practical Guide",
        href: "https://medium.com/@miten.patel_67993/tanstack-upgrade-full-package-update-practical-guide-for-real-projects-b9ee0648bd6d",
        description: "A real-world write-up on upgrading a production project's TanStack Table, Router, and Query after 2–3 years.",
      },
    ],
  },
  {
    period: "2023 — 2024",
    company: "Aspire SoftServ Private Ltd",
    role: "Software Engineer (Full Stack Developer)",
    project: "Fintech Platform, Blockchain Fund Investment & Asset Management",
    summary:
      "Built a blockchain-based investment platform with secure KYC and payment integrations, alongside its animated marketing website.",
    highlights: [
      "Integrated KYC verification via ShuftiPro and payments via Plaid into the core platform",
      "Contributed to the platform's animated marketing website",
    ],
    tech: ["Next.js", "TypeScript", "GraphQL", "Tailwind CSS"],
  },
];

export const education = {
  institution: "Shantilal Shah Engineering College (GTU)",
  degree: "B.E., Information Technology",
  period: "2019 — 2023",
  detail: "CGPA 8.51 / 10",
};

export type Certification = {
  name: string;
  issuer: string;
  period: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
};

// Names, issuers and dates follow the certificates shown in the images.
export const certifications: Certification[] = [
  {
    name: "Aspire AWS Developer – Associate (DVA‑C03)",
    issuer: "Aspire SoftServ",
    period: "Dec 2026",
    image: "/certificates/aws-developer.webp",
    imageWidth: 1120,
    imageHeight: 792,
  },
  {
    name: "Certified RAG & Agentic AI Engineer",
    issuer: "Aspire SoftServ",
    period: "Sep 2026",
    image: "/certificates/rag-agentic-ai.webp",
    imageWidth: 1120,
    imageHeight: 792,
  },
  {
    name: "OWASP Web Security (MERN)",
    issuer: "Aspire SoftServ",
    period: "Jul 2025",
    image: "/certificates/owasp-web-security.webp",
    imageWidth: 918,
    imageHeight: 647,
  },
];
