import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/layout/Footer";
import { InProgressBadge, ProjectHighlights, ProjectLinks, ProjectMetrics } from "@/components/work/ProjectParts";

type Props = { params: { slug: string } };

// Every project page is built ahead of time; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};

  const url = `/projects/${project.slug}`;
  const shared = {
    title: project.title,
    description: project.brief,
    ...(project.image && { images: [project.image] }),
  };

  return {
    title: project.title,
    description: project.brief,
    alternates: { canonical: url },
    openGraph: { type: "article", url, siteName: site.name, ...shared },
    twitter: { card: "summary_large_image", ...shared },
  };
}

export default function ProjectPage({ params }: Props) {
  const index = projects.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const story = [
    { title: "The problem", text: project.problem },
    { title: "What I built", text: project.solution },
    { title: "The result", text: project.outcome },
  ];

  return (
    <main id="main">
      <article className="section pb-20 pt-28 sm:pt-36">
        <Link
          href={`/#project-${project.slug}`}
          className="inline-flex min-h-6 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back to portfolio
        </Link>

        <Reveal className="mt-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs">
            <span className="uppercase tracking-wider text-primary">{project.category}</span>
            <span className="text-muted-foreground">{project.period}</span>
            {project.inProgress && <InProgressBadge className="font-sans" />}
          </div>
          <h1 className="max-w-4xl text-3xl sm:text-4xl lg:text-5xl">{project.title}</h1>
          <p className="max-w-3xl text-base sm:text-lg">{project.summary}</p>
          <ProjectLinks project={project} />
        </Reveal>

        {project.image && (
          <Reveal className="neu-raised mt-10 rounded-2xl p-3">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
              <Image
                src={project.image}
                alt={project.imageAlt ?? project.title}
                fill
                priority
                sizes="(min-width: 1152px) 1050px, 95vw"
                className="object-cover object-left-top"
              />
            </div>
          </Reveal>
        )}

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="flex flex-col gap-6">
            {story.map(({ title, text }, i) => (
              <Reveal key={title} className="neu-raised rounded-2xl p-6 sm:p-8">
                <p className="font-mono text-xs text-primary sm:text-xs" aria-hidden>
                  0{i + 1}
                </p>
                <h2 className="mt-1 text-xl sm:text-2xl lg:text-2xl">{title}</h2>
                <p className="mt-3 text-base">{text}</p>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-col gap-6 lg:sticky lg:top-28">
            <Reveal className="neu-inset rounded-2xl p-6">
              <h2 className="text-lg sm:text-lg lg:text-lg">Highlights</h2>
              {project.metrics && <ProjectMetrics metrics={project.metrics} />}
              <div className="mt-3">
                <ProjectHighlights items={project.highlights} />
              </div>
            </Reveal>
            <Reveal className="neu-inset rounded-2xl p-6">
              <h2 className="text-lg sm:text-lg lg:text-lg">My role</h2>
              <p className="mt-1 text-sm sm:text-sm">{project.role}</p>
              <h2 className="mt-5 text-lg sm:text-lg lg:text-lg">Tech used</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t} className="neu-raised-sm rounded-full px-3 py-1.5 text-xs text-foreground/80">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link href={`/projects/${next.slug}`} className="group flex flex-col gap-1">
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Next project</span>
            <span className="inline-flex items-center gap-2 text-lg font-medium text-foreground transition-colors group-hover:text-primary">
              {next.title}
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
          <Button asChild className="w-fit shrink-0">
            <a href="/#contact">Contact me</a>
          </Button>
        </div>
      </article>
      <Footer />
    </main>
  );
}
