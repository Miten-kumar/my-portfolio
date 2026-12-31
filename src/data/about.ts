// Condensed from the resume PDF in /public (Miten_Resume.pdf) and the
// previous AboutUsDemo.tsx content. Durable phrasing where it matters (no
// hardcoded age), but the resume's own quantified numbers are real and
// worth keeping — they're the kind of fact that ages fine.
export const about = {
  // Hero copy: the strongest, most specific work first.
  intro:
    "I build AI assistants, MCP servers and multi-tenant SaaS that run in production. On SupplyHive, I brought an AI assistant into Slack and Microsoft Teams and cut the slowest APIs from ~9 seconds to milliseconds.",
  paragraphs: [
    "I'm a full-stack software engineer who builds AI into real products. My day-to-day stack is TypeScript, Node.js, NestJS and React, with Python for AI services and MongoDB, PostgreSQL and Redis underneath.",
    "Most of my work is on SupplyHive, a supplier performance platform with 20+ branded client deployments. I built its AI assistant on Vertex AI (Gemini), a custom MCP server that gives the assistant safe access to product data and actions, and the Slack and Microsoft Teams apps that put it where people already work. I also own the OpenAI service behind its survey summaries and action plans.",
    "Getting a model to answer is the easy part. I spend my time on what makes AI dependable: grounding answers in real data, validating structured outputs, keeping personal data out of prompts, and controlling cost with limits, retries and caching. I work with AI coding tools such as Claude Code, and I review and test what ships.",
  ],
  facts: [
    { label: "Based in", value: "Ahmedabad, Gujarat, India" },
    { label: "Building software since", value: "Feb 2023" },
    { label: "Education", value: "B.E., Information Technology" },
    { label: "Currently", value: "Software Engineer, Aspire SoftServ" },
  ],
};
