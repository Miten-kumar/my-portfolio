"use client";

import { useEffect, useState } from "react";

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/**
 * Cheap low-end/mobile signal for scaling back 3D quality — not a precise
 * benchmark, just enough to pick a lighter tier before rendering anything.
 */
export function useDeviceTier(): "low" | "high" {
  const isCoarsePointer = useMediaQuery("(pointer: coarse)");
  const isNarrow = useMediaQuery("(max-width: 768px)");
  const [tier, setTier] = useState<"low" | "high">("high");

  useEffect(() => {
    const lowCores =
      typeof navigator !== "undefined" &&
      "hardwareConcurrency" in navigator &&
      navigator.hardwareConcurrency > 0 &&
      navigator.hardwareConcurrency <= 4;

    setTier(isCoarsePointer || isNarrow || lowCores ? "low" : "high");
  }, [isCoarsePointer, isNarrow]);

  return tier;
}
