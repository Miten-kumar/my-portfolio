// Condensed from the resume PDF in /public (Miten_Resume.pdf) and the
// previous AboutUsDemo.tsx content. Durable phrasing where it matters (no
// hardcoded age), but the resume's own quantified numbers are real and
// worth keeping — they're the kind of fact that ages fine.
export const about = {
  paragraphs: [
    "I'm a software engineer working across the full stack — React and Next.js on the front end, NestJS and Node.js on the back, MongoDB and Redis underneath. I care about the seams between those layers as much as either side on its own.",
    "Day to day I build and own client features end-to-end on an Enterprise Supplier Management Platform, a B2B supplier performance management platform — a NestJS/MongoDB backend and React frontend serving 20+ branded, multi-tenant client deployments. Lately that has meant AI work: bringing the platform's assistant into Slack and Microsoft Teams, letting each client bring its own LLM provider, and owning the OpenAI service behind survey summaries and action plans. Outside of that I build and ship my own projects end to end — typed, deployed, used by real people, not left as local demos.",
    "The problems I enjoy most sit where reliability meets ambiguity: wiring an LLM into a system without letting it invent facts or leak PII, untangling a codebase after years of untouched dependencies, or getting a client project from a sketch to production infrastructure. What I think sets my approach apart is that discipline — verify before you trust, type it before you ship it.",
  ],
  facts: [
    { label: "Based in", value: "Ahmedabad, Gujarat, India" },
    { label: "Building software since", value: "Feb 2023" },
    { label: "Education", value: "B.E., Information Technology" },
    { label: "Currently", value: "Software Engineer, Aspire SoftServ" },
  ],
};
