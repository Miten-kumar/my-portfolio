"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { site } from "@/data/site";
import { cn, scrollToTop } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/useActiveSection";
import { MobileNav } from "@/components/layout/MobileNav";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

// "Home" is a same-page scroll-to-top, not a "/#top" hash - so it needs its
// own section id ("top", matching Hero's id) since its href is just "/".
function sectionIdFor(href: string) {
  return href.startsWith("#") ? href.slice(1) : "top";
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(site.nav.map((item) => sectionIdFor(item.href)));

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-normal",
        scrolled
          ? "bg-background/90 backdrop-blur-md py-3"
          : "bg-transparent py-5"
      )}
    >
      <nav className="section flex items-center justify-between" aria-label="Primary">
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="/"
            onClick={scrollToTop}
            className="text-base font-semibold uppercase tracking-[0.15em] text-foreground"
          >
            Miten
          </a>
        </div>

        <ul className="hidden items-center gap-1 lg:flex">
          {site.nav.map((item) => {
            const isActive = activeId === sectionIdFor(item.href);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={item.href === "/" ? scrollToTop : undefined}
                  className={cn(
                    "rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-all duration-fast",
                    isActive
                      ? "neu-inset text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <Button asChild size="sm">
            <a href={site.resumeUrl} download>
              Resume <Download className="h-3.5 w-3.5" aria-hidden />
            </a>
          </Button>
        </div>

        <MobileNav activeId={activeId} />
      </nav>
    </header>
  );
}
