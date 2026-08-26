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
// underneath it. Client/product names are kept generic by design — no
// disclosure of the underlying company products.
export const experience: ExperienceEntry[] = [
  {
    period: "Feb 2023 — Present",
    company: "Aspire SoftServ Private Ltd",
    role: "Software Engineer (Full Stack Developer)",
    project: "Enterprise Supplier Management Platform",
    current: true,
    summary:
      "Own client features end-to-end — from requirement discussions and story breakdown through delivery — across a 30-module NestJS/MongoDB backend and React/Redux frontend serving 20+ branded, multi-tenant client deployments.",
    highlights: [
      "Led development of the parent/child supplier hierarchy — a self-referencing data model with aggregation-based resolution and branding inheritance, ensuring correct tenant data isolation across client deployments",
      "Engineered AI-powered features on OpenAI's API — survey-response summarization and structured JSON action-plan generation — with PII-safe prompt design blocking names, contact details, and account data from model output",
      "Optimized system performance by identifying bottleneck queries and implementing Redis caching strategies, reducing API response times by 85–90% and lowering server load",
      "Mentored 6 interns through onboarding, code reviews, and pairing; active participant in the team's peer-review culture with protected branches and CODEOWNERS enforcement",
      "Broadened platform ownership: internationalization across 13 locales (i18next), bulk data-import reliability, and email-deliverability visibility in evaluation dashboards",
    ],
    tech: ["React", "Redux", "TypeScript", "NestJS", "MongoDB", "Mongoose/Typegoose", "Redis", "Bull Queue", "OpenAI API", "Auth0", "GCP"],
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
    period: "2023",
    company: "Aspire SoftServ Private Ltd",
    role: "Software Engineer (Full Stack Developer)",
    project: "Fintech Website — Blockchain Fund Investment & Asset Management",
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
