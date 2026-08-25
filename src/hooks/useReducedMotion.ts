"use client";

import { useEffect, useState } from "react";

/**
 * Live prefers-reduced-motion value. A one-time `.matches` read at mount
 * would miss the user flipping the OS setting mid-session, so this keeps
 * a `change` listener attached for the lifetime of the component
 * (per the threejs/accessibility guideline in .roo/skills/ui-ux-pro-max).
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);

    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
