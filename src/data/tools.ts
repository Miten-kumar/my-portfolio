import { Bot, DatabaseZap, FileJson2, FlaskConical, Layers } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Use `logo` for a product with its own mark, `icon` for a technique that has none.
// `invertOnDark` flips a black logo to white on the dark theme.
export type Tool = { name: string; invertOnDark?: boolean } & ({ logo: string; icon?: never } | { icon: LucideIcon; logo?: never });

// Matched against skills.ts — a "tools I actually use" grid rather than a
// generic logo wall. 30 tiles fill every row at 3 and 6 columns.
export const tools: Tool[] = [
  // AI
  { name: "OpenAI API", logo: "/chatgpt.jpeg" },
  { name: "Vertex AI Gemini", logo: "/tech/gemini.svg" },
  { name: "Claude", logo: "/cluade.png" },
  { name: "Google ADK (AI Agents)", icon: Bot },
  { name: "MCP Servers", logo: "/tech/mcp.svg", invertOnDark: true },
  { name: "RAG", icon: DatabaseZap },
  // Languages and frontend
  { name: "TypeScript", logo: "/typescript.png" },
  { name: "HTML / CSS / JS", logo: "/tech/javascript.svg" },
  { name: "React", logo: "/react.png" },
  { name: "Next.js", logo: "/nextjs.png", invertOnDark: true },
  { name: "Redux Toolkit (RTK Query)", icon: Layers },
  { name: "Tailwind CSS", logo: "/taiwind.png" },
  // Backend
  { name: "Node.js", logo: "/node-js.png" },
  { name: "NestJS", logo: "/Nest_js.png" },
  { name: "Express.js", logo: "/express.png", invertOnDark: true },
  { name: "Python", logo: "/tech/python.svg" },
  { name: "GraphQL", logo: "/graphQl.png" },
  { name: "Swagger / OpenAPI", icon: FileJson2 },
  // Data, access and testing
  { name: "MongoDB (Mongoose)", logo: "/mongodb.png" },
  { name: "PostgreSQL", logo: "/tech/postgresql.svg" },
  { name: "Redis", logo: "/tech/redis.svg" },
  { name: "Supabase", logo: "/tech/supabase.svg" },
  { name: "Auth0", logo: "/tech/auth0.svg", invertOnDark: true },
  { name: "Jest", icon: FlaskConical },
  // Cloud, delivery and chat integrations
  { name: "AWS", logo: "/tech/aws.svg", invertOnDark: true },
  { name: "Google Cloud (Run, Tasks)", logo: "/tech/google-cloud.svg" },
  { name: "Docker", logo: "/docker.png" },
  { name: "GitHub Actions", logo: "/tech/github-actions.svg" },
  { name: "Slack Apps", logo: "/tech/slack.svg" },
  { name: "Microsoft Teams", logo: "/tech/microsoft-teams.svg" },
];
