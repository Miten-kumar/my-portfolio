import { blogPosts } from "@/data/blog";
import { SectionHeading } from "@/components/ui/section-heading";
import { BlogCard } from "@/components/blog/BlogCard";
import { StaggerGroup } from "@/components/motion/Stagger";

export function BlogSection() {
  if (blogPosts.length === 0) return null;

  return (
    <section id="blog" className="section section-y scroll-mt-24">
      <SectionHeading index="05" eyebrow="Writing" title="My Blog" description="Notes on shipping production AI and web systems." />

      <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <BlogCard key={post.href} post={post} />
        ))}
      </StaggerGroup>
    </section>
  );
}
