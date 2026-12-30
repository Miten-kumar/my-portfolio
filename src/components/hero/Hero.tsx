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
  "a Vibe Coder.",
  "a Problem Solver."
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
            Welcome to my world
          </span>

          <h1>
            Hi, I&rsquo;m <span className="text-primary">{site.name}</span>
            <br />
            <TypedRole roles={roles} />
          </h1>

          <p className="max-w-xl text-lg">{about.paragraphs[0]}</p>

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
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Find with me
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
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Best skill on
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
          className="relative mx-auto aspect-[4/5] w-full max-w-[420px]"
        >
          {/* Decorative backdrop card, offset up-left - the cutout photo is
              sized larger than it and anchored bottom-right, so the figure
              itself crosses past its edge instead of being cropped into
              it. */}
          <div className="neu-raised absolute inset-y-[8%] left-0 right-[22%] rounded-[2rem]" aria-hidden />
          <div className="absolute -right-[8%] bottom-0 left-[8%] top-[-4%]">
            <Image
              src="/my-image.png"
              alt={site.name}
              fill
              priority
              sizes="(min-width: 1024px) 460px, 95vw"
              className="object-contain object-bottom dark:hidden"
            />
            {/* my-image.png has a light backdrop baked in, so dark mode uses a cutout. */}
            <Image
              src="/my-image-cutout.webp"
              alt={site.name}
              fill
              // Loaded up front so it is ready the moment the theme switches.
              loading="eager"
              sizes="(min-width: 1024px) 460px, 95vw"
              className="hidden object-contain object-bottom dark:block"
              style={{ maskImage: "linear-gradient(to bottom, black 84%, transparent 96%)" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
