import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogFeed, BlogFeedFromQuery } from "@/components/blog/blog-feed";
import { formatShortBlogDate, getAllBlogPosts, getBlogCategories } from "@/lib/blog";
import { absoluteUrl, siteConfig } from "@/lib/site";

// Search title; the page heading stays "Blog".
const title = "Frontend Engineering and DevOps Articles";
const description =
  "Articles by Iqbal Hamdani on frontend engineering and DevOps: Next.js rendering, React forms, Git workflows, Vercel domains, and self-hosted MinIO.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    type: "website",
    url: "/blog",
    siteName: siteConfig.name,
    title: `${title} | ${siteConfig.name}`,
    description,
    images: [siteConfig.defaultOgImage],
  },
};

export default async function BlogPage() {
  const [allPosts, categories] = await Promise.all([getAllBlogPosts(), getBlogCategories()]);
  const posts = allPosts.map((post) => ({ ...post, dateLabel: formatShortBlogDate(post.date) }));
  const author = { "@type": "Person", name: siteConfig.name, url: absoluteUrl("/") };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
        ],
      },
      {
        "@type": "Blog",
        name: `${siteConfig.name} Blog`,
        description,
        url: absoluteUrl("/blog"),
        author,
        blogPost: allPosts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: absoluteUrl(`/blog/${post.slug}`),
          datePublished: `${post.date}T00:00:00Z`,
          author,
        })),
      },
    ],
  };

  return (
    <main className="w-full max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-section-gap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <header className="mb-12 max-w-3xl">
        <p className="mb-4 font-label-bold text-label-bold uppercase tracking-widest text-secondary">Articles</p>
        <h1 className="font-display-xl-mobile text-display-xl-mobile md:font-display-xl md:text-display-xl text-primary">
          Blog
        </h1>
        <p className="mt-6 font-body-lg text-body-lg text-on-surface-variant">
          Notes from 9 years building frontend for SaaS and travel products.
        </p>
      </header>

      <Suspense fallback={<BlogFeed posts={posts} categories={categories} selectedCategory="All" />}>
        <BlogFeedFromQuery posts={posts} categories={categories} />
      </Suspense>
    </main>
  );
}
