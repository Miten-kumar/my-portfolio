import Image from "next/image";
import Link from "next/link";
import { GithubIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from "@/components/icons/BrandIcons";
import { site } from "@/data/site";

const socials = [
  { href: site.social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.social.github, label: "GitHub", Icon: GithubIcon },
  { href: site.social.twitter, label: "Twitter", Icon: TwitterIcon },
];

export default function NotFound() {
  return (
    <main id="main" className="section flex min-h-[100svh] flex-col items-center justify-center gap-10 pt-24 text-center sm:flex-row sm:gap-16 sm:text-left">
      <Image
        src="/not_found.png"
        alt=""
        width={320}
        height={320}
        className="h-48 w-48 opacity-90 sm:h-72 sm:w-72"
        priority={false}
      />

      <div className="flex flex-col items-center gap-4 sm:items-start">
        <h1 className="text-3xl sm:text-4xl">Aww… don&rsquo;t cry.</h1>
        <p className="max-w-sm text-base">
          It&rsquo;s just a 404. What you&rsquo;re looking for may have been misplaced in long-term memory.
        </p>
        <Link href="/" className="text-sm font-medium text-primary hover:underline">
          Back to the homepage
        </Link>

        <div className="mt-6 flex items-center gap-4">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="neu-raised-sm flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-primary"
            >
              <Icon className="h-4 w-4" aria-hidden />
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
