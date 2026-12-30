"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { site } from "@/data/site";
import { cn, scrollToTop } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function sectionIdFor(href: string) {
  return href.startsWith("#") ? href.slice(1) : "top";
}

export function MobileNav({ activeId }: { activeId: string }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const reducedMotion = useReducedMotion();

  // Portal target must only be touched client-side.
  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll while the overlay is open, and always allow Escape to close it.
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="icon-tile h-11 w-11 rounded-full text-foreground"
      >
        <Menu className="h-5 w-5" aria-hidden />
      </button>

      {/*
        Rendered via portal directly under <body>. A "fixed" element nested
        inside the (backdrop-blurred) header would otherwise be positioned
        relative to that header instead of the viewport - filters/transforms
        on an ancestor redefine the containing block for fixed descendants -
        which is what made the overlay render transparent/overlapping.
      */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] flex flex-col overflow-y-auto"
                style={{ backgroundColor: "hsl(var(--background))" }}
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation"
              >
            <div className="section flex items-center justify-between py-5">
              <span className="text-base font-semibold uppercase tracking-[0.15em]">Miten</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="icon-tile h-11 w-11 rounded-full text-foreground"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <nav className="section flex flex-1 flex-col justify-center gap-2" aria-label="Mobile">
              {site.nav.map((item, i) => {
                const isActive = activeId === sectionIdFor(item.href);
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      setOpen(false);
                      if (item.href === "/") scrollToTop(e);
                    }}
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={reducedMotion ? { duration: 0 } : { delay: 0.05 * i, duration: 0.3 }}
                    className={cn(
                      "flex min-h-[56px] items-center text-3xl font-medium",
                      isActive ? "text-primary" : "text-foreground"
                    )}
                  >
                    {item.label}
                  </motion.a>
                );
              })}
            </nav>

            <div className="section flex flex-col gap-6 py-8">
              <Button asChild size="lg" onClick={() => setOpen(false)}>
                <a href="#contact">Let&rsquo;s work together</a>
              </Button>
              <div className="flex items-center gap-4 text-muted-foreground">
                <a href={site.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-tile h-11 w-11 rounded-full">
                  <GithubIcon className="h-5 w-5" aria-hidden />
                </a>
                <a href={site.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-tile h-11 w-11 rounded-full">
                  <LinkedinIcon className="h-5 w-5" aria-hidden />
                </a>
                <a href={`mailto:${site.email}`} aria-label="Email" className="icon-tile h-11 w-11 rounded-full">
                  <Mail className="h-5 w-5" aria-hidden />
                </a>
              </div>
            </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
