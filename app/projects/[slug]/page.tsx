import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NumberedHeading } from "@/components/project/numbered-heading";
import { PageIntro } from "@/components/project/page-intro";
import { ProjectClosing } from "@/components/project/project-closing";
import { ProjectFacts } from "@/components/project/project-facts";
import { ProjectHow } from "@/components/project/project-how";
import { MaterialIcon } from "@/components/shared/material-icon";
import { getAllBlogPosts } from "@/lib/blog";
import type { LinkItem, Project } from "@/lib/content-types";
import { getAllProjects, getNextProject, getProjectBySlug } from "@/lib/projects";
import { absoluteUrl, siteConfig } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

const CONTAINER_CLASS = "mx-auto max-w-max-width px-margin-mobile md:px-margin-desktop";
const SECTION_CLASS = `${CONTAINER_CLASS} pt-16 md:pt-24`;
const DECISION_LABEL_CLASS = "font-label-sm text-label-sm font-semibold uppercase tracking-widest text-secondary";
const DECISION_TEXT_CLASS = "font-body-md text-body-md text-on-surface-variant lg:pr-8";

/** The numbered sections a project has content for, in page order. Numbers and the "On this page" links follow this list. */
function getSections(project: Project) {
  return [
    { id: "context", label: "Context", shown: project.context.length > 0 },
    { id: "role", label: "My role", shown: Boolean(project.role?.length) },
    { id: "how", label: "How it works", shown: Boolean(project.how) },
    { id: "challenges", label: "Challenges", shown: Boolean(project.challenges?.length) },
    { id: "decisions", label: "Decisions", shown: Boolean(project.decisions?.length) },
    { id: "stack", label: "Stack", shown: project.stack.length > 0 },
  ].filter((section) => section.shown);
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function generateStaticParams() {
  return getAllProjects().then((allProjects) => allProjects.map((project) => ({ slug: project.slug })));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const projectPath = `/projects/${project.slug}`;
  const title = project.seoTitle ?? project.title;
  const description = project.seoDescription ?? project.subtitle;

  return {
    title,
    description,
    alternates: {
      canonical: projectPath,
    },
    openGraph: {
      type: "website",
      url: projectPath,
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      // Company work has no screenshot to show, so it falls back to the site image.
      images: project.coverImage ? [{ url: project.coverImage, alt: project.coverAlt }] : [siteConfig.defaultOgImage],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const next = await getNextProject(project.slug);
  // The reverse of an article's "See it in practice": articles that name this project.
  const relatedPosts = (await getAllBlogPosts()).filter((post) => post.relatedProjects?.includes(project.slug));
  const projectUrl = absoluteUrl(`/projects/${project.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Projects", item: absoluteUrl("/projects") },
          { "@type": "ListItem", position: 3, name: project.title, item: projectUrl },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.seoDescription ?? project.subtitle,
        url: projectUrl,
        mainEntityOfPage: projectUrl,
        image: project.coverImage ? absoluteUrl(project.coverImage) : undefined,
        keywords: project.stack,
        author: { "@type": "Person", name: siteConfig.name, url: absoluteUrl("/") },
      },
    ],
  };
  const sections = getSections(project);
  const numberOf = (id: string) => pad(sections.findIndex((section) => section.id === id) + 1);
  const links = [
    project.demoUrl ? { href: project.demoUrl, label: "View demo" } : null,
    project.repoUrl ? { href: project.repoUrl, label: "GitHub" } : null,
  ].filter((link): link is LinkItem => link !== null);
  const role = project.role ?? [];
  const challenges = project.challenges ?? [];
  const decisions = project.decisions ?? [];
  const hasAlternatives = decisions.some((decision) => decision.insteadOf);
  const decisionColumns = hasAlternatives ? "lg:grid-cols-[28%_40%_32%]" : "lg:grid-cols-[28%_72%]";

  return (
    <main className="antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageIntro
        eyebrow={project.eyebrow}
        lead={project.subtitle}
        links={links}
        navItems={sections.map((section) => ({ href: `#${section.id}`, label: section.label }))}
        navLabel="On this page"
        title={project.title}
      />

      <ProjectFacts meta={project.meta} results={project.results} />

      {project.coverImage ? (
        <figure className={`${CONTAINER_CLASS} pt-16`}>
          <div className="relative aspect-[16/10] overflow-hidden border border-outline-variant bg-surface-container-low">
            <Image
              alt={project.coverAlt ?? ""}
              className="object-cover object-top"
              fill
              preload
              sizes="(min-width: 1200px) 1040px, 100vw"
              src={project.coverImage}
            />
          </div>
          {project.coverCaption ? (
            <figcaption className="mt-3 font-body-md text-[14px] leading-5 text-secondary">{project.coverCaption}</figcaption>
          ) : null}
        </figure>
      ) : null}

      {project.context.length > 0 ? (
        <section className={SECTION_CLASS}>
          <NumberedHeading id="context" number={numberOf("context")} title="Context" />
          <div className="mt-8 max-w-[880px] space-y-6 font-body-lg text-[20px] leading-8 text-primary md:text-[22px] md:leading-[34px]">
            {project.context.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      ) : null}

      {role.length > 0 ? (
        <section className={SECTION_CLASS}>
          <NumberedHeading id="role" number={numberOf("role")} title="My role" />
          <ul className="mt-4 grid grid-cols-1 gap-x-12 lg:grid-cols-2">
            {role.map((item) => (
              <li key={item} className="flex gap-4 border-b border-outline-variant py-5">
                <span aria-hidden="true" className="mt-[11px] size-2 shrink-0 bg-primary" />
                <span className="font-body-lg text-[18px] leading-[30px] text-on-surface-variant">{item}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {project.how ? <ProjectHow how={project.how} number={numberOf("how")} /> : null}

      {challenges.length > 0 ? (
        <section className={SECTION_CLASS}>
          <NumberedHeading id="challenges" number={numberOf("challenges")} title="Challenges" />
          <ul className="mt-8 border-t border-outline-variant">
            {challenges.map((challenge, index) => (
              <li
                key={challenge.title}
                className="grid grid-cols-1 gap-x-12 gap-y-2 border-b border-outline-variant py-6 lg:grid-cols-12"
              >
                <span
                  aria-hidden="true"
                  className="font-label-bold text-[14px] leading-7 font-semibold tracking-widest text-secondary lg:col-span-1"
                >
                  {String.fromCharCode(65 + index)}
                </span>
                <h3 className="font-body-lg text-[20px] leading-7 font-semibold text-primary lg:col-span-4">{challenge.title}</h3>
                <p className="font-body-md text-[16px] leading-7 text-on-surface-variant lg:col-span-7">{challenge.description}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {decisions.length > 0 ? (
        <section className={SECTION_CLASS}>
          <NumberedHeading id="decisions" number={numberOf("decisions")} title="Technical decisions" />
          {/* A table on desktop. On narrower screens each decision stacks, with its column names as labels. */}
          <div className="mt-8">
            <div aria-hidden="true" className={`hidden border-b border-primary pb-3 lg:grid ${decisionColumns}`}>
              <span className={DECISION_LABEL_CLASS}>Decision</span>
              <span className={DECISION_LABEL_CLASS}>Why</span>
              {hasAlternatives ? <span className={DECISION_LABEL_CLASS}>Instead of</span> : null}
            </div>
            <ul className="border-t border-outline-variant lg:border-t-0">
              {decisions.map((decision) => (
                <li
                  key={decision.title}
                  className={`grid grid-cols-1 gap-y-4 border-b border-outline-variant py-6 ${decisionColumns}`}
                >
                  <h3 className="font-body-lg text-[18px] leading-7 font-semibold text-primary lg:pr-8">{decision.title}</h3>
                  <p className={DECISION_TEXT_CLASS}>
                    <span className={`mb-1 block ${DECISION_LABEL_CLASS} lg:sr-only`}>Why</span>
                    {decision.why}
                  </p>
                  {decision.insteadOf ? (
                    <p className={DECISION_TEXT_CLASS}>
                      <span className={`mb-1 block ${DECISION_LABEL_CLASS} lg:sr-only`}>Instead of</span>
                      {decision.insteadOf}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {project.stack.length > 0 ? (
        <section className={SECTION_CLASS}>
          <div className="grid grid-cols-1 gap-x-12 gap-y-16 lg:grid-cols-12">
            <div className={project.lessons ? "lg:col-span-4" : "lg:col-span-12"}>
              <NumberedHeading id="stack" number={numberOf("stack")} title="Tech stack" />
              <ul className="mt-8 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="bg-primary px-3 py-1.5 font-label-bold text-[13px] leading-5 font-medium uppercase tracking-[0.05em] text-on-primary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {project.lessons ? (
              <div className="lg:col-span-8">
                <NumberedHeading number={pad(sections.length + 1)} title="What I'd do differently" />
                <p className="mt-8 font-body-lg text-[18px] leading-[30px] text-on-surface-variant">{project.lessons}</p>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {relatedPosts.length > 0 ? (
        <section aria-labelledby="related-articles" className={SECTION_CLASS}>
          <h2
            className="border-t border-primary pt-6 font-label-bold text-label-bold uppercase tracking-widest text-secondary"
            id="related-articles"
          >
            Related articles
          </h2>
          <ul className="mt-2">
            {relatedPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  className="group -mx-4 flex items-start justify-between gap-6 border-b border-outline-variant px-4 py-6 transition-colors hover:bg-surface-container-low"
                  href={`/blog/${post.slug}`}
                >
                  <span className="max-w-[760px]">
                    <span className="block font-body-lg text-[20px] leading-7 font-semibold text-primary underline-offset-4 decoration-1 group-hover:underline">
                      {post.title}
                    </span>
                    <span className="mt-2 block font-body-md text-body-md text-on-surface-variant">{post.description}</span>
                  </span>
                  <MaterialIcon icon="arrow_forward" className="mt-1 text-[20px] text-primary" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <ProjectClosing next={next} />
    </main>
  );
}
