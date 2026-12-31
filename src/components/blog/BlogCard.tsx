import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import type { BlogPost } from "@/data/blog";
import { StaggerItem } from "@/components/motion/Stagger";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <StaggerItem>
      <a
        href={post.href}
        target="_blank"
        rel="noreferrer"
        className="neu-raised group flex h-full flex-col overflow-hidden rounded-2xl"
      >
        {/* Same shape as the covers, so the text in them is never cut off. */}
        <div className="relative m-3 aspect-[1200/630] overflow-hidden rounded-xl bg-black">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(min-width: 1024px) 30vw, 90vw"
            className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </div>

        <div className="flex flex-1 flex-col gap-3 px-6 pb-6 pt-1">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-primary">{post.category}</span>
            <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <Clock className="h-3 w-3" aria-hidden /> {post.readTime}
            </span>
          </div>

          <h3 className="text-lg transition-colors group-hover:text-primary sm:text-lg">{post.title}</h3>
          <p className="text-sm">{post.description}</p>

          <span className="mt-auto inline-flex w-fit items-center gap-1.5 pt-2 text-sm font-medium text-foreground transition-colors group-hover:text-primary">
            Read on Medium <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </span>
        </div>
      </a>
    </StaggerItem>
  );
}
