import { Bot, Boxes, Gauge, Layers, ShieldCheck, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

// What I actually do day to day, condensed from experience.ts / about.ts —
// not generic template copy.
export const features: Feature[] = [
  {
    icon: Bot,
    title: "AI Assistants & Agents",
    description:
      "Assistants on Gemini and OpenAI that work with real product data through MCP tools, and reach users in Slack and Microsoft Teams.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable LLM Features",
    description:
      "JSON-schema outputs, PII-safe prompts, retries, caching and concurrency limits, so AI features stay accurate, private and affordable.",
  },
  {
    icon: Layers,
    title: "Full-Stack Development",
    description:
      "React and Next.js on the front end, NestJS, Express and Python on the back end, typed from the database to the UI.",
  },
  {
    icon: Boxes,
    title: "Multi-Tenant SaaS",
    description:
      "Tenant isolation, role-based access, supplier hierarchies and branding inheritance across 20+ client deployments on one codebase.",
  },
  {
    icon: Gauge,
    title: "Performance & Caching",
    description:
      "Cut API payloads by ~90% and the slowest endpoints from ~9 seconds to milliseconds, and rebuilt the Redis caching layer.",
  },
  {
    icon: Workflow,
    title: "Cloud & Delivery",
    description:
      "Docker, GitHub Actions, Google Cloud and AWS, with background jobs on Bull queues and Cloud Tasks.",
  },
];
