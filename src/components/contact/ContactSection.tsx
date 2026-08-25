import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon } from "@/components/icons/BrandIcons";
import { site } from "@/data/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/Reveal";

const socials = [
  { href: site.social.github, label: "GitHub", Icon: GithubIcon },
  { href: site.social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: site.social.twitter, label: "Twitter", Icon: TwitterIcon },
  { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
];

export function ContactSection() {
  return (
    <section id="contact" className="section section-y scroll-mt-24">
      <SectionHeading index="06" eyebrow="Contact" title="Contact With Me" />

      <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="neu-raised flex flex-col gap-6 rounded-2xl p-6 sm:p-8">
          <div className="neu-inset relative aspect-[4/3] w-full overflow-hidden rounded-xl">
            <Image src="/sidebar_images.png" alt="" fill sizes="400px" className="object-contain p-4" />
          </div>

          <div>
            <h4>{site.name}</h4>
            <p className="mt-1 text-sm text-foreground/80">{site.role}</p>
          </div>

          <p className="text-sm">
            I&rsquo;m available for select engagements and freelance work. Reach me directly below, or send a
            message.
          </p>

          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex items-center gap-3 text-foreground/80">
              <Phone className="h-4 w-4 text-primary" aria-hidden />
              <a href={site.phoneHref} className="hover:text-primary">{site.phone}</a>
            </li>
            <li className="flex items-center gap-3 text-foreground/80">
              <Mail className="h-4 w-4 text-primary" aria-hidden />
              <a href={`mailto:${site.email}`} className="hover:text-primary">{site.email}</a>
            </li>
          </ul>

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
        </Reveal>

        <Reveal delay={0.1} className="neu-raised rounded-2xl p-6 sm:p-8">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
