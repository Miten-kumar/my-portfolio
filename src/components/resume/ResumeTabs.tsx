"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EducationPanel } from "@/components/resume/EducationPanel";
import { SkillsPanel } from "@/components/resume/SkillsPanel";
import { ExperiencePanel } from "@/components/resume/ExperiencePanel";

const tabs = [
  { id: "education", label: "Education", Panel: EducationPanel },
  { id: "skills", label: "Professional Skills", Panel: SkillsPanel },
  { id: "experience", label: "Experience", Panel: ExperiencePanel },
] as const;

export function ResumeTabs() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("skills");
  const reducedMotion = useReducedMotion();
  const ActivePanel = tabs.find((t) => t.id === active)?.Panel ?? EducationPanel;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Resume sections"
        className="neu-inset scrollbar-none flex w-full gap-1 overflow-x-auto rounded-2xl p-1.5"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              "shrink-0 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-medium transition-all duration-fast",
              active === tab.id
                ? "neu-raised-sm text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="neu-raised mt-8 rounded-2xl p-6 sm:p-10">
        {reducedMotion ? (
          <ActivePanel />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <ActivePanel />
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
