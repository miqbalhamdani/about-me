import Link from "next/link";
import { MaterialIcon } from "@/components/shared/material-icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { formatShortBlogDate } from "@/lib/blog";
import type { BlogPostMeta } from "@/lib/content-types";

type WritingSectionProps = {
  posts: BlogPostMeta[];
};

export function WritingSection({ posts }: WritingSectionProps) {
  return (
    <section className="px-margin-mobile md:px-margin-desktop py-12 md:py-16 max-w-max-width mx-auto" id="writing">
      <SectionHeading
        eyebrow="Writing"
        title="Notes from the work."
        action={
          <Link
            className="flex items-center gap-1 font-label-bold text-label-bold uppercase tracking-widest text-primary hover:text-accent transition-colors"
            href="/blog"
          >
            All articles
            <MaterialIcon icon="arrow_forward" className="text-[16px]" />
          </Link>
        }
      />
      <div className="border-t border-outline-variant divide-y divide-outline-variant">
        {posts.map((post) => (
          <Link
            key={post.slug}
            className="group flex flex-col md:flex-row justify-between gap-4 py-8 hover:bg-surface-container-low transition-colors px-4 -mx-4"
            href={`/blog/${post.slug}`}
          >
            <div className="flex flex-col gap-2 max-w-3xl">
              <p className="font-label-sm text-label-sm uppercase tracking-widest text-accent">{post.category}</p>
              <h3 className="font-headline-lg text-[24px] font-semibold leading-tight tracking-tight text-primary underline-offset-4 decoration-1 group-hover:underline">
                {post.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">{post.description}</p>
            </div>
            <span className="shrink-0 font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              {formatShortBlogDate(post.date)} · {post.readTime}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
