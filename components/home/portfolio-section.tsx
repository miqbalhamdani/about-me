import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/shared/material-icon";
import { SectionHeading } from "@/components/shared/section-heading";
import type { ProjectSummary } from "@/lib/content-types";

type PortfolioSectionProps = {
  projects: ProjectSummary[];
};

export function PortfolioSection({ projects }: PortfolioSectionProps) {
  return (
    <section className="px-margin-mobile md:px-margin-desktop py-section-gap max-w-max-width mx-auto" id="portfolio">
      <SectionHeading
        title="Selected Work"
        action={
          <Link
            className="tap-target font-label-bold text-label-bold uppercase tracking-widest text-primary hover:underline"
            href="/projects"
          >
            All projects
          </Link>
        }
      />
      <div className="border-t border-outline-variant">
        {projects.map((project, index) => {
          const heading = (
            <>
              <p className="mb-2 font-label-sm text-label-sm uppercase tracking-widest text-secondary">{project.eyebrow}</p>
              <h3 className="font-headline-lg-mobile text-headline-lg-mobile leading-10 text-primary underline-offset-4 decoration-1 group-hover:underline">
                {project.title}
              </h3>
            </>
          );
          const summary = (
            <>
              <p className="mt-2 font-body-md text-body-md text-on-surface-variant first:mt-0">{project.description}</p>
              {project.highlight ? (
                <p className="mt-3 font-label-bold text-label-bold text-primary">{project.highlight}</p>
              ) : null}
            </>
          );
          const tags = (
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="bg-primary text-on-primary px-2 py-0.5 font-label-bold text-[10px] uppercase">
                  {tag}
                </span>
              ))}
            </div>
          );
          const more = (
            <span className="mt-6 inline-flex items-center gap-1 font-label-bold text-label-bold uppercase tracking-widest text-primary">
              View Detail
              <MaterialIcon icon="arrow_forward" className="text-[16px]" />
            </span>
          );

          return (
            <Link
              key={project.slug}
              className="group -mx-4 grid grid-cols-1 lg:grid-cols-12 items-start gap-x-12 gap-y-6 border-b border-outline-variant px-4 py-10 transition-colors hover:bg-surface-container-low"
              href={`/projects/${project.slug}`}
            >
              <span className="lg:col-span-1 lg:pt-[34px] font-label-bold text-label-bold tracking-widest text-secondary">
                {String(index + 1).padStart(2, "0")}
              </span>
              {project.imageSrc ? (
                <>
                  <div className="lg:col-span-7">
                    {heading}
                    {summary}
                    {tags}
                    {more}
                  </div>
                  <div className="relative aspect-video overflow-hidden bg-surface-container-highest lg:col-span-4">
                    <Image
                      alt={project.imageAlt ?? ""}
                      className="object-cover"
                      fill
                      sizes="(min-width: 1024px) 320px, 100vw"
                      src={project.imageSrc}
                    />
                  </div>
                </>
              ) : (
                // No screenshot (company work): the text takes both columns, so none is left empty.
                <>
                  <div className="lg:col-span-4">
                    {heading}
                    {tags}
                  </div>
                  <div className="lg:col-span-7 lg:pt-[30px]">
                    {summary}
                    {more}
                  </div>
                </>
              )}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
