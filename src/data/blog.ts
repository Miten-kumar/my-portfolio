import { experience } from "@/data/experience";

export type BlogPost = {
  title: string;
  description: string;
  category: string;
  readTime: string;
  href: string;
  image: string;
};

// Cover images pulled from each article's own Medium page (its actual
// header graphic), saved to /public/blog - not stock photos.
const meta: Record<string, { category: string; readTime: string; image: string }> = {
  "Taming the Bill: Strategies for Optimizing Infrastructure Costs in the Age of AI": {
    category: "Infrastructure",
    readTime: "6 min read",
    image: "/blog/taming-the-bill.png",
  },
  "AI Systems for Production, Beyond the Prompt": {
    category: "AI Engineering",
    readTime: "8 min read",
    image: "/blog/ai-systems-production.png",
  },
  "TanStack Upgrade — Full Package Update, Practical Guide": {
    category: "Frontend",
    readTime: "5 min read",
    image: "/blog/tanstack-upgrade.png",
  },
};

// Sourced from the Medium posts already linked in experience.ts — kept in
// one place instead of duplicating titles/links by hand.
export const blogPosts: BlogPost[] = experience
  .flatMap((entry) => entry.writing ?? [])
  .map((post) => ({
    title: post.title,
    description: post.description,
    href: post.href,
    ...meta[post.title],
  }));
