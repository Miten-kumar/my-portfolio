"use client";

import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon } from "@/components/icons/BrandIcons";
import { site } from "@/data/site";
import { goHome, scrollToTop } from "@/lib/utils";

const socials = [
  { href: site.social.github, label: "GitHub", Icon: GithubIcon },
  { href: site.social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: site.social.twitter, label: "Twitter", Icon: TwitterIcon },
  { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="section flex flex-col items-center gap-6 py-14 text-center">
        <a href="/" onClick={goHome} className="neu-raised flex h-16 w-16 items-center justify-center overflow-hidden rounded-full p-1">
          <span className="relative block h-full w-full overflow-hidden rounded-full">
            <Image src="/my-image.png" alt={site.name} fill sizes="64px" className="object-cover" />
          </span>
        </a>

        <span className="font-heading text-lg font-medium uppercase tracking-[0.15em] text-foreground">
          {site.name}
        </span>

        <div className="flex items-center gap-3">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="icon-tile h-10 w-10 rounded-full"
            >
              <Icon className="h-4 w-4" aria-hidden />
            </a>
          ))}
        </div>

        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>

        <a href="/" onClick={scrollToTop} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-primary">
          Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden />
        </a>
      </div>
    </footer>
  );
}
