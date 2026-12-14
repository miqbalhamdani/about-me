import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/project/page-intro";
import { HireClosing } from "@/components/project/project-closing";
import { MaterialIcon } from "@/components/shared/material-icon";
import { getProjectGroups } from "@/lib/projects";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { homepageContent } from "@/lib/site-content";

const description =
  "Projects by Iqbal Hamdani: company work at Koltiva and Mister Aladin, client work and personal tools, each with its context, role and decisions.";

// The page heading stays "All projects"; the search title says what kind.
const title = "Frontend and Full-stack Projects";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    url: "/projects",
    siteName: siteConfig.name,
    title: `${title} | ${siteConfig.name}`,
    description,
    images: [siteConfig.defaultOgImage],
  },
};

const LABEL_BOLD_CLASS = "font-label-bold text-label-bold uppercase tracking-widest";

function countLabel(count: number): string {
  return count === 1 ? "1 project" : `${count} projects`;
}

export default async function ProjectsPage() {
  const groups = await getProjectGroups();
  const total = groups.reduce((sum, group) => sum + group.projects.length, 0);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Projects", item: absoluteUrl("/projects") },
        ],
      },
      {
        "@type": "ItemList",
        itemListElement: groups
          .flatMap((group) => group.projects)
          .map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.title,
            url: absoluteUrl(`/projects/${project.slug}`),
          })),
      },
    ],
  };

  return (
    <main className="antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageIntro
        eyebrow={`Work · ${countLabel(total)}`}
        lead="Company work at Koltiva and Mister Aladin, client work, and tools I built on my own. Each one opens a page with the context, my role, how it works and the decisions behind it."
        navItems={groups.map((group) => ({ href: `#${group.id}`, label: `${group.title} (${group.projects.length})` }))}
        navLabel="Jump to"
        title="All projects"
      />

      {groups.map((group) => (
        <section
          key={group.id}
          aria-labelledby={`${group.id}-title`}
          className="mx-auto max-w-max-width px-margin-mobile pt-16 md:px-margin-desktop md:pt-24"
        >
          <div
            className="flex scroll-mt-8 flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-primary pt-6"
            id={group.id}
          >
            <h2
              className="font-headline-lg text-[28px] leading-9 font-semibold uppercase tracking-[-0.04em] text-primary md:text-[40px] md:leading-[48px]"
              id={`${group.id}-title`}
            >
              {group.title}
            </h2>
            <p className={`${LABEL_BOLD_CLASS} text-secondary`}>
              {[group.period, countLabel(group.projects.length)].filter(Boolean).join(" · ")}
            </p>
          </div>
          <p className="mt-4 max-w-[760px] font-body-md text-body-md text-on-surface-variant">{group.description}</p>

          <ul className="mt-8 border-t border-outline-variant">
            {group.projects.map((project) => (
              <li key={project.slug}>
                <Link
                  className="group -mx-4 grid grid-cols-1 items-start gap-x-12 gap-y-4 border-b border-outline-variant px-4 py-8 transition-colors hover:bg-surface-container-low lg:grid-cols-12"
                  href={`/projects/${project.slug}`}
                >
                  <div className="lg:col-span-4">
                    <h3 className="font-headline-lg-mobile text-[24px] leading-8 font-semibold tracking-[-0.02em] text-primary underline-offset-4 decoration-1 group-hover:underline">
                      {project.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="bg-primary px-2 py-0.5 font-label-bold text-[10px] leading-[15px] uppercase text-on-primary">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="font-body-md text-body-md text-on-surface-variant">{project.description}</p>
                    {project.highlight ? (
                      <p className="mt-3 font-label-bold text-[14px] leading-[22px] font-semibold tracking-[0.05em] text-primary">
                        {project.highlight}
                      </p>
                    ) : null}
                  </div>
                  {/* The icon sets its own display, so the wrapper does the hiding below 1024px. */}
                  <span className="hidden justify-self-end text-primary lg:col-span-1 lg:mt-1.5 lg:block">
                    <MaterialIcon icon="arrow_forward" className="text-[20px]" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <HireClosing cvHref={homepageContent.navCta.href} />
    </main>
  );
}
