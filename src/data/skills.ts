import { certifications } from "@/data/experience";

export type SkillCategory = {
  title: string;
  items: string[];
};

// Kept in sync with the resume PDF in /public (Miten_Resume.pdf) — its
// "Technical Skills" section is the source of truth for this list.
export const skillCategories: SkillCategory[] = [
  {
    title: "AI & LLM",
    items: ["Vertex AI Gemini", "OpenAI API", "Claude", "MCP Servers", "Agentic LLM Workflows", "RAG", "Structured JSON Outputs", "Prompt Engineering", "PII-Safe Prompt Design", "Claude Code"],
  },
  {
    title: "Chat & Integrations",
    items: ["Slack API / Slack Apps", "Microsoft Teams Apps", "OAuth 2.0", "Auth0", "Socket.IO (WebSockets)"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS (EC2, S3, Lambda)", "GCP (Vertex AI, Cloud Run, Cloud Tasks, Pub/Sub)", "Docker", "Docker Compose", "Nginx", "Vercel", "GitHub Actions CI/CD"],
  },
  {
    title: "Languages & Frontend",
    items: ["TypeScript", "JavaScript", "Python", "React.js", "Next.js", "Vite", "Redux Toolkit", "Material UI", "Tailwind CSS"],
  },
  {
    title: "Backend & APIs",
    items: ["Node.js", "NestJS", "Express.js", "REST APIs", "GraphQL", "Microservices"],
  },
  {
    title: "Databases & Queues",
    items: ["PostgreSQL", "Sequelize", "MongoDB", "Mongoose / Typegoose", "Redis", "Bull Queues", "Supabase"],
  },
  {
    title: "Testing & Security",
    items: ["Jest", "Supertest", "Vitest", "SonarQube", "JWT", "RBAC", "Multi-Tenant Isolation", "Audit History"],
  },
  {
    title: "Certifications",
    items: certifications.map((cert) => cert.name),
  },
];
