"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { THEME_COLORS, THEME_KEY } from "@/lib/theme";

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", dark ? THEME_COLORS.dark : THEME_COLORS.light);
}

/**
 * Header mascot that doubles as the theme switch: a smiling sun in light mode,
 * a sleeping moon in a nightcap in dark mode. The artwork reacts to the `dark`
 * class in CSS (see globals.css), so it is right before React hydrates. The
 * new theme spreads out from the mascot where View Transitions are supported,
 * and switches instantly elsewhere or when reduced motion is on.
 */
export function ThemeToggle() {
  const ref = useRef<HTMLButtonElement>(null);
  const busy = useRef(false);
  const [dark, setDark] = useState(false);

  // The inline script in layout.tsx has already set the class by now.
  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setDark(isDark);
    applyTheme(isDark);
  }, []);

  const toggle = () => {
    if (busy.current || !ref.current) return;
    const next = !document.documentElement.classList.contains("dark");
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }

    const root = document.documentElement;
    const update = () => {
      applyTheme(next);
      flushSync(() => setDark(next));
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("startViewTransition" in document)) {
      update();
      return;
    }

    const box = ref.current.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    busy.current = true;
    root.classList.add("theme-switching");
    const transition = document.startViewTransition(update);
    transition.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 750, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" }
        )
      )
      // The browser can skip the animation (e.g. a hidden tab); the theme is applied either way.
      .catch(() => {});
    transition.finished.finally(() => {
      root.classList.remove("theme-switching");
      busy.current = false;
    });
  };

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={dark ? "Wake up the sun" : "Put the sun to sleep"}
      onClick={toggle}
      className="theme-toggle neu-raised-sm flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
    >
      <svg viewBox="0 0 48 48" className="h-9 w-9 overflow-visible" fill="none" strokeLinecap="round" aria-hidden>
        <g className="tt-rays" strokeWidth="3">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <path key={angle} d="M24 6.5V3.5" transform={`rotate(${angle} 24 24)`} />
          ))}
        </g>
        <g className="tt-stars">
          <path d="M5 8l1.1 2.9L9 12l-2.9 1.1L5 16l-1.1-2.9L1 12l2.9-1.1z" />
          <path d="M43 31l.9 2.1L46 34l-2.1.9L43 37l-.9-2.1L40 34l2.1-.9z" />
          <path d="M6 36l.7 1.6 1.6.7-1.6.7L6 40.6l-.7-1.6-1.6-.7 1.6-.7z" />
        </g>
        <circle className="tt-head" cx="24" cy="25" r="14" />
        <g className="tt-eyes-open">
          <circle cx="18.5" cy="24" r="2.2" />
          <circle cx="29.5" cy="24" r="2.2" />
          <circle className="tt-glint" cx="19.3" cy="23.2" r="0.8" />
          <circle className="tt-glint" cx="30.3" cy="23.2" r="0.8" />
        </g>
        <path className="tt-eyes-closed" strokeWidth="1.8" d="M16 24.5q2.5 2.4 5 0M27 24.5q2.5 2.4 5 0" />
        <g className="tt-cheeks">
          <circle cx="15.2" cy="28.8" r="2" />
          <circle cx="32.8" cy="28.8" r="2" />
        </g>
        <path className="tt-mouth" strokeWidth="1.8" d="M21 29.5q3 3.2 6 0" />
        {/* Striped nightcap with a star on its drooping tip. */}
        <g className="tt-cap">
          <path className="tt-cap-red" d="M10.8 19C10.5 9 19 2.5 28.5 4.5C37 6.3 43.5 12 44.5 22.5C40.5 16.5 38.5 14.5 36.8 19Q24 14.5 10.8 19Z" />
          <path className="tt-cap-stripe" strokeWidth="2.6" strokeLinecap="butt" d="M17.6 7.6Q21 11 21.4 16.2M27 4.4Q30.6 9.5 30.4 16.4M35.3 7.2Q39 11 39.6 15.7" />
          <path className="tt-cap-star" d="M44.5 21l1.35 2.75 3 .43-2.2 2.1.55 3-2.7-1.43-2.7 1.43.55-3-2.2-2.1 3-.43z" />
        </g>
      </svg>
    </button>
  );
}
