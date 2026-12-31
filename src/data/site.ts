// Single source of truth for identity/contact facts used across metadata,
// the hero, the contact section, and the footer. Kept in sync with the
// resume PDF in /public — see Miten_Resume.pdf for the source of truth on
// employment dates, metrics, and skills.

export const site = {
  name: "Miten Patel",
  legalName: "Mitenkumar Mukeshbhai Patel",
  role: "Software Engineer",
  title: "Miten Patel — Full-Stack & AI Software Engineer",
  description:
    "Full-stack software engineer in Ahmedabad, India, building AI assistants, MCP servers and multi-tenant SaaS with TypeScript, Node.js, React and Python.",
  url: "https://my-portfolio-two-tawny-14.vercel.app",
  location: "Ahmedabad, Gujarat, India",
  email: "mitenpatel1210@gmail.com",
  phone: "+91 95100 39054",
  phoneHref: "tel:+919510039054",
  resumeUrl: "/Miten_Resume.pdf",
  social: {
    github: "https://github.com/Miten-Kumar",
    linkedin: "https://www.linkedin.com/in/miten-patel-8939571b2/",
    twitter: "https://twitter.com/miten03",
    instagram: "https://www.instagram.com/miten_02/",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Features", href: "/#features" },
    { label: "Portfolio", href: "/#work" },
    { label: "Resume", href: "/#resume" },
    { label: "Certificates", href: "/#certificates" },
    { label: "Stack", href: "/#stack" },
    { label: "Blog", href: "/#blog" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;
