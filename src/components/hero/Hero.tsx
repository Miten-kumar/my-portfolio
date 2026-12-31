"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon } from "@/components/icons/BrandIcons";
import { site } from "@/data/site";
import { about } from "@/data/about";
import { Button } from "@/components/ui/button";
import { TypedRole } from "@/components/hero/TypedRole";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const roles = [
  "a Software Engineer.",
  "a Full-Stack Developer.",
  "an AI Engineer.",
  "a Problem Solver.",
];
const socials = [
  { href: site.social.github, label: "GitHub", Icon: GithubIcon },
  { href: site.social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: site.social.twitter, label: "Twitter", Icon: TwitterIcon },
  { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
];

const skillMarks = [
  { src: "/react.png", alt: "React" },
  { src: "/nextjs.png", alt: "Next.js", invertOnDark: true },
  { src: "/Nest_js.png", alt: "NestJS" },
  { src: "/node-js.png", alt: "Node.js" },
];

export function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
      <div
        className="pointer-events-none absolute inset-0 bg-dot-neutral-900/[0.05] dark:bg-dot-white/[0.07]"
        style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)" }}
        aria-hidden
      />

      <div className="section grid w-full grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Full-stack &amp; AI engineering
          </span>

          <h1>
            Hi, I&rsquo;m <span className="text-primary">{site.name}</span>
            <br />
            <TypedRole roles={roles} />
          </h1>

          <p className="max-w-xl text-lg">{about.intro}</p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button asChild size="lg">
              <a href="#work">
                See my work <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={site.resumeUrl} download>
                Download resume <Download className="h-4 w-4" aria-hidden />
              </a>
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-12 gap-y-6">
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Find me on
              </p>
              <div className="flex items-center gap-3">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="icon-tile h-11 w-11 rounded-xl"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Top skills
              </p>
              <div className="flex items-center gap-3">
                {skillMarks.map((mark) => (
                  <span key={mark.alt} className="icon-tile h-11 w-11 rounded-xl p-2" title={mark.alt}>
                    <Image src={mark.src} alt={mark.alt} width={24} height={24} className={cn("h-full w-full object-contain", mark.invertOnDark && "dark:invert")} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="relative mx-auto aspect-[1199/1267] w-full max-w-[460px]"
        >
          {/* The card starts below the head, so the figure rises out of it, and
              its rounded bottom corners also trim the ends of the desk. */}
          <div className="neu-raised absolute inset-x-0 bottom-0 top-[16%] rounded-[2rem]" aria-hidden />
          <Image
            src="/avatar.webp"
            alt={site.name}
            fill
            priority
            sizes="(min-width: 1024px) 460px, 95vw"
            className="rounded-b-[2rem] object-contain object-bottom"
          />
        </motion.div>
      </div>
    </section>
  );
}
