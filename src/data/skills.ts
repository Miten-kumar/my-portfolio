export type SkillCategory = {
  title: string;
  items: string[];
};

// Kept in sync with the "Technical Skills" section of the resume PDF in
// /public (Miten_Resume.pdf): same six groups, main skills only.
export const skillCategories: SkillCategory[] = [
  {
    title: "AI & LLM",
    items: ["OpenAI API", "Vertex AI (Gemini)", "Anthropic Claude", "Google ADK (AI Agents)", "MCP Servers", "RAG", "Prompt Engineering"],
  },
  {
    title: "Languages & Frontend",
    items: ["TypeScript", "HTML / CSS / JavaScript", "Python", "SQL", "React.js", "Next.js", "Redux Toolkit (RTK Query)", "Tailwind CSS"],
  },
  {
    title: "Backend & Integrations",
    items: ["Node.js", "NestJS", "Express.js", "REST & GraphQL APIs", "Swagger / OpenAPI", "Microservices", "WebSockets", "Slack & Microsoft Teams Apps"],
  },
  {
    title: "Databases & Queues",
    items: ["MongoDB", "Mongoose / Typegoose", "PostgreSQL", "Sequelize", "Redis", "Bull Queues", "Supabase"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS (EC2, S3, Lambda)", "Google Cloud Run", "Google Cloud Tasks", "Docker", "Nginx", "GitHub Actions CI/CD"],
  },
  {
    title: "Testing & Security",
    items: ["Jest", "Supertest", "SonarQube", "Auth0 / OAuth 2.0", "JWT & RBAC", "Multi-Tenant Isolation"],
  },
];
