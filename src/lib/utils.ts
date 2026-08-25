import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Used on "Home"/logo links: href stays "/" (never "/#top") while still
// smooth-scrolling to the top of the current page instead of reloading it.
export function scrollToTop(e: { preventDefault: () => void }) {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
