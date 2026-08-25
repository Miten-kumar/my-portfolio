export type SkillCategory = {
  title: string;
  items: string[];
};

// Kept in sync with the resume PDF in /public (Miten_Resume.pdf) — its
// "Technical Skills" section is the source of truth for this list.
export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "HTML", "CSS", "Shell Script"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "Redux Toolkit", "Material UI", "Tailwind CSS", "React Hook Form"],
  },
  {
    title: "Backend",
    items: ["Node.js", "NestJS", "Express.js", "REST APIs", "GraphQL", "Socket.IO"],
  },
  {
    title: "Data & Caching",
    items: ["MongoDB", "Mongoose / Typegoose", "Redis (caching, pub/sub)", "Bull Queues"],
  },
  {
    title: "AI Engineering",
    items: ["OpenAI API", "Prompt Engineering", "Structured JSON Outputs", "PII-Safe Prompt Design", "Claude Code"],
  },
  {
    title: "Cloud & DevOps",
    items: ["GCP (Cloud Run, Pub/Sub, Cloud Tasks)", "AWS (EC2, S3, Lambda)", "Docker", "GitHub Actions"],
  },
  {
    title: "Security & Quality",
    items: ["Auth0", "JWT", "Multi-Tenant Data Isolation", "Jest", "Supertest", "SonarQube"],
  },
];
