import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogPostViewEvent, ShareLinks } from "@/components/blog/blog-analytics";
import { MaterialIcon } from "@/components/shared/material-icon";
import {
  formatBlogDate,
  getAllBlogPosts,
  getBlogPostBySlug,
  getRecommendedBlogPosts,
  renderMarkdown,
} from "@/lib/blog";
import { getProjectSummariesInOrder } from "@/lib/projects";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { homepageContent } from "@/lib/site-content";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllBlogPosts().then((posts) => posts.map((post) => ({ slug: post.slug })));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const postPath = `/blog/${post.slug}`;
  const title = post.seoTitle ?? post.title;

  return {
    title,
    description: post.description,
    alternates: {
      canonical: postPath,
    },
    openGraph: {
      type: "article",
      url: postPath,
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description: post.description,
      publishedTime: post.date,
      tags: post.tags,
      images: [{ url: post.coverImage, alt: post.coverAlt }],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const recommendedPosts = await getRecommendedBlogPosts(post.slug, 3);
  const relatedProjects = await getProjectSummariesInOrder(post.relatedProjects ?? []);
  const content = await renderMarkdown(post.content);
  const author = { "@type": "Person", name: siteConfig.name, url: absoluteUrl("/") };
  const date = `${post.date}T00:00:00Z`;
  const postUrl = absoluteUrl(`/blog/${post.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
          { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
        ],
      },
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        image: absoluteUrl(post.coverImage),
        datePublished: date,
        dateModified: date,
        keywords: post.tags,
        mainEntityOfPage: postUrl,
        author,
        publisher: author,
      },
    ],
  };

  return (
    <main className="mx-auto w-full max-w-max-width px-margin-mobile py-section-gap md:px-margin-desktop">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <BlogPostViewEvent slug={post.slug} category={post.category} />
      <Link className="tap-target mb-12 flex w-max items-center gap-2 font-label-bold text-label-bold uppercase tracking-widest text-secondary hover:text-primary" href="/blog">
        <MaterialIcon icon="arrow_back" className="text-[16px]" />
        Articles
      </Link>

      <header className="mb-16">
        <div className="mb-6 flex flex-wrap gap-2">
          <Link className="tap-target bg-primary px-3 py-1 font-label-bold text-label-sm uppercase tracking-wider text-on-primary" href={`/blog?category=${encodeURIComponent(post.category)}`}>
            {post.category}
          </Link>
        </div>
        <h1 className="mb-8 font-display-xl-mobile text-display-xl-mobile text-primary md:font-display-xl md:text-display-xl">
          {post.title}
        </h1>
        <p className="max-w-3xl font-body-lg text-body-lg text-secondary">{post.description}</p>
      </header>

      <div className="flex flex-col gap-16 lg:flex-row">
        <article className="lg:w-[70%]">
          <div className="relative mb-12 aspect-[16/9] overflow-hidden border border-outline-variant bg-surface-container-low">
            <Image
              alt={post.coverAlt}
              className="object-cover grayscale transition-all duration-700 hover:grayscale-0"
              fill
              preload
              sizes="(min-width: 1024px) 760px, 100vw"
              src={post.coverImage}
            />
          </div>
          <div className="font-body-md text-body-md">{content}</div>
        </article>

        <aside className="flex flex-col gap-12 lg:w-[30%]" aria-label="Article information">
          <div className="border-b border-outline-variant pb-8">
            <p className="mb-4 font-label-bold text-label-sm uppercase tracking-widest text-secondary">Author</p>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-container font-label-bold text-label-bold text-primary grayscale">
                IH
              </div>
              <div>
                <p className="font-label-bold text-label-bold text-primary">Iqbal Hamdani</p>
                <p className="font-label-sm text-label-sm text-secondary">Senior Frontend Engineer</p>
              </div>
            </div>
          </div>

          <div className="border-b border-outline-variant pb-8">
            <div className="flex flex-col gap-4">
              <div>
                <p className="mb-1 font-label-bold text-label-sm uppercase tracking-widest text-secondary">Published</p>
                <p className="font-body-md text-body-md">{formatBlogDate(post.date)}</p>
              </div>
              <div>
                <p className="mb-1 font-label-bold text-label-sm uppercase tracking-widest text-secondary">Read Time</p>
                <p className="font-body-md text-body-md">{post.readTime}</p>
              </div>
            </div>
          </div>

          <div className="sticky top-32 flex flex-col gap-6">
            <div>
              <p className="mb-4 font-label-bold text-label-sm uppercase tracking-widest text-secondary">Share Article</p>
              <ShareLinks slug={post.slug} title={post.title} url={absoluteUrl(`/blog/${post.slug}`)} />
            </div>

            {/* <div className="mt-8">
              <p className="mb-4 font-label-bold text-label-sm uppercase tracking-widest text-secondary">Related Topics</p>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Link className="border border-outline-variant px-3 py-1 font-label-sm text-label-sm italic transition-colors hover:border-primary" href="/blog" key={tag}>
                    #{tag}
                  </Link>
                ))}
              </div>
            </div> */}
          </div>
        </aside>
      </div>

      {relatedProjects.length > 0 ? (
        <section className="mt-section-gap">
          <h2 className="mb-8 font-headline-lg-mobile text-headline-lg-mobile text-primary">See it in practice</h2>
          <div className="border-t border-outline-variant divide-y divide-outline-variant">
            {relatedProjects.map((project) => (
              <Link
                key={project.slug}
                className="group -mx-4 flex flex-col justify-between gap-4 px-4 py-8 transition-colors hover:bg-surface-container-low md:flex-row md:items-center"
                href={`/projects/${project.slug}`}
              >
                <div className="flex max-w-3xl flex-col gap-2">
                  <h3 className="font-headline-lg text-[24px] font-bold leading-tight text-primary underline-offset-4 decoration-1 group-hover:underline">
                    {project.title}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">{project.description}</p>
                </div>
                <span className="flex shrink-0 items-center gap-1 font-label-bold text-label-bold uppercase tracking-widest text-primary">
                  View project
                  <MaterialIcon icon="arrow_forward" className="text-[16px]" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <aside className="mt-section-gap flex flex-col md:flex-row md:items-center justify-between gap-8 bg-primary text-on-primary p-8 md:p-12">
        <div className="max-w-2xl">
          <p className="mb-2 font-label-bold text-label-bold uppercase tracking-widest text-inverse-primary">Written by {siteConfig.name}</p>
          <p className="font-headline-lg-mobile text-headline-lg-mobile leading-tight">
            Senior frontend engineer, open to new roles. See what I build with these ideas.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-6 shrink-0">
          <Link
            className="bg-on-primary text-primary px-8 py-4 font-label-bold text-label-bold uppercase tracking-widest hover:opacity-80 transition-opacity"
            href="/#portfolio"
          >
            View Portfolio
          </Link>
          <a
            className="px-8 py-4 border border-on-primary font-label-bold text-label-bold uppercase tracking-widest hover:bg-on-primary hover:text-primary transition-colors"
            href={homepageContent.hero.contact.href}
          >
            Contact Me
          </a>
        </div>
      </aside>

      <section className="mt-section-gap border-t border-outline-variant pt-16">
        <h2 className="mb-12 font-headline-lg-mobile text-headline-lg-mobile text-primary md:font-headline-lg md:text-headline-lg">
          Recommended for You
        </h2>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
          {recommendedPosts.map((recommendedPost) => (
            <Link className="group" href={`/blog/${recommendedPost.slug}`} key={recommendedPost.slug}>
              <div className="relative mb-6 aspect-video overflow-hidden border border-outline-variant bg-surface-container">
                <Image
                  alt={recommendedPost.coverAlt}
                  className="object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  src={recommendedPost.coverImage}
                />
              </div>
              <span className="mb-2 block font-label-bold text-label-sm uppercase text-secondary">{recommendedPost.category}</span>
              <h3 className="mb-4 font-headline-lg-mobile text-[24px] leading-tight text-primary underline-offset-4 decoration-1 group-hover:underline">
                {recommendedPost.title}
              </h3>
              <p className="line-clamp-2 font-body-md text-body-md text-secondary">{recommendedPost.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
