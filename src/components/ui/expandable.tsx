"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const panel: Variants = {
  closed: { height: 0, opacity: 0, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
  open: {
    height: "auto",
    opacity: 1,
    transition: {
      height: { type: "spring", duration: 0.65, bounce: 0.18 },
      opacity: { duration: 0.25 },
      staggerChildren: 0.07,
      delayChildren: 0.1,
    },
  },
};

const item: Variants = {
  closed: { opacity: 0, y: 14, filter: "blur(4px)" },
  open: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

/**
 * A "Read more" button that opens extra content above itself. Wrap each part
 * of the content in ExpandableItem so that the parts arrive one after another.
 */
export function Expandable({
  children,
  label,
  className,
}: {
  children: React.ReactNode;
  // What the button opens, for screen readers.
  label: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const id = useId();

  return (
    <div className={className}>
      <div id={id}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="panel"
              variants={panel}
              initial={reducedMotion ? false : "closed"}
              animate="open"
              exit={reducedMotion ? undefined : "closed"}
              className="overflow-hidden"
            >
              <div className="flex flex-col gap-4 pb-5">{children}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={id}
        className="neu-pressable inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-foreground hover:text-primary"
      >
        {open ? "Show less" : "Read more"}
        <span className="sr-only">: {label}</span>
        <ChevronDown
          className={cn("h-4 w-4 transition-transform duration-slow", open && "rotate-180")}
          aria-hidden
        />
      </button>
    </div>
  );
}

export function ExpandableItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={item} className={className}>
      {children}
    </motion.div>
  );
}
