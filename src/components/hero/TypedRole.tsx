"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Cycles through a list of roles with a simple type/delete effect, matching
 * the Inbio reference hero's "a [typed role]" line. Renders the first role
 * statically (no interval, no layout thrash) when reduced motion is on.
 */
export function TypedRole({ roles }: { roles: string[] }) {
  const reducedMotion = useReducedMotion();
  const [text, setText] = useState(reducedMotion ? roles[0] : "");
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setText(roles[0] ?? "");
      return;
    }

    const current = roles[roleIndex % roles.length];
    const typingSpeed = deleting ? 35 : 65;
    const atFullWord = !deleting && text === current;
    const atEmpty = deleting && text === "";

    const timeout = setTimeout(() => {
      if (atFullWord) {
        setDeleting(true);
        return;
      }
      if (atEmpty) {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
        return;
      }
      setText(current.slice(0, deleting ? text.length - 1 : text.length + 1));
    }, atFullWord ? 1400 : atEmpty ? 300 : typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex, roles, reducedMotion]);

  return (
    <span className="text-foreground">
      {text}
      <span className="ml-0.5 inline-block w-[3px] animate-pulse-dot bg-primary align-middle" style={{ height: "0.85em" }} aria-hidden />
    </span>
  );
}
