import { Boxes, Cpu, Gauge, Layers, ShieldCheck, Workflow } from "lucide-react";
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
    icon: Layers,
    title: "Full-Stack Development",
    description:
      "React and Next.js on the front end, NestJS and Node.js on the back — typed end to end, one contract driving both sides.",
  },
  {
    icon: Boxes,
    title: "Multi-Tenant Architecture",
    description:
      "Self-referencing data models, branding inheritance, and tenant isolation — built for 20+ branded client deployments on one codebase.",
  },
  {
    icon: Cpu,
    title: "AI Engineering",
    description:
      "Production OpenAI integrations — survey summarization, structured JSON generation — with PII-safe prompt design by default.",
  },
  {
    icon: Gauge,
    title: "Performance & Caching",
    description:
      "Finding the bottleneck query, not guessing. Redis caching strategy cut API response times 85–90% on a live platform.",
  },
  {
    icon: Workflow,
    title: "APIs & Backend Systems",
    description:
      "REST and GraphQL services, Bull queues, and Socket.IO — designed for correctness under real production load.",
  },
  {
    icon: ShieldCheck,
    title: "DevOps & Cloud",
    description:
      "Docker, GitHub Actions, GCP and AWS deployments — shipped for real users, not left running as a local demo.",
  },
];
