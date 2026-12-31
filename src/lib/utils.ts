import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function scrollToTop(e: { preventDefault: () => void }) {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// For "Home" and logo links: on the homepage they scroll up instead of
// reloading it, and on every other page they open the homepage as usual.
export function goHome(e: { preventDefault: () => void }) {
  if (window.location.pathname === "/") scrollToTop(e);
}

// The section a nav link points to. "Home" is the hero, whose id is "top".
export function sectionIdFor(href: string) {
  return href.split("#")[1] ?? "top";
}
