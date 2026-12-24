import { ExperienceSection } from "@/components/home/experience-section";
import { HeroSection } from "@/components/home/hero-section";
import { HireSection } from "@/components/home/hire-section";
import { PortfolioSection } from "@/components/home/portfolio-section";
import { WritingSection } from "@/components/home/writing-section";
import { getAllBlogPosts } from "@/lib/blog";
import { getProjectSummariesInOrder } from "@/lib/projects";
import { absoluteUrl, getProfileLinks, siteConfig } from "@/lib/site";
import { homepageContent } from "@/lib/site-content";

const WRITING_POST_COUNT = 3;

export default async function Home() {
  const [portfolioProjects, posts] = await Promise.all([
    getProjectSummariesInOrder(homepageContent.portfolioOrder),
    getAllBlogPosts(),
  ]);
  const writingPosts = [...posts.filter((post) => post.featured), ...posts.filter((post) => !post.featured)].slice(
    0,
    WRITING_POST_COUNT,
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: siteConfig.name, url: absoluteUrl("/") },
      {
        "@type": "Person",
        name: siteConfig.name,
        jobTitle: siteConfig.role,
        description: siteConfig.description,
        email: `mailto:${siteConfig.email}`,
        url: absoluteUrl("/"),
        image: absoluteUrl("/profile.jpg"),
        sameAs: getProfileLinks(),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main>
        <HeroSection />
        <PortfolioSection projects={portfolioProjects} />
        <ExperienceSection experiences={homepageContent.experiences} cvHref={homepageContent.navCta.href} />
        <WritingSection posts={writingPosts} />
        <HireSection hire={homepageContent.hire} />
      </main>
    </>
  );
}
