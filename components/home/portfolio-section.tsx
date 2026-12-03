import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/shared/material-icon";
import { SectionHeading } from "@/components/shared/section-heading";
import type { ProjectSummary } from "@/lib/content-types";

type PortfolioSectionProps = {
  projects: ProjectSummary[];
};

export function PortfolioSection({ projects }: PortfolioSectionProps) {
  const [featured, ...rest] = projects;

  return (
    <section className="px-margin-mobile md:px-margin-desktop py-12 md:py-16 max-w-max-width mx-auto" id="portfolio">
      <SectionHeading eyebrow="Selected work" title="Three builds that show how I work." />
      {featured ? <ProjectCard featured project={featured} /> : null}
      {rest.length > 0 ? (
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
          {rest.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : null}
    </section>
  );
}

type ProjectCardProps = {
  project: ProjectSummary;
  featured?: boolean;
};

function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <Link
      className={`group block ${featured ? "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center" : ""}`}
      href={`/projects/${project.slug}`}
    >
      <div
        className={`relative aspect-video overflow-hidden border border-outline-variant bg-surface-container ${
          featured ? "lg:col-span-7" : "mb-6"
        }`}
      >
        <Image
          alt={project.imageAlt}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          fill
          sizes={featured ? "(min-width: 1024px) 700px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          src={project.imageSrc}
        />
      </div>
      <div className={featured ? "lg:col-span-5" : ""}>
        <h3 className="font-headline-lg text-[28px] font-semibold leading-tight tracking-tight text-primary underline-offset-4 decoration-1 group-hover:underline">
          {project.title}
        </h3>
        <p className="mt-3 font-body-md text-body-md text-on-surface-variant">{project.description}</p>
        {project.highlight ? (
          <p className="mt-4 font-label-bold text-label-bold text-accent">{project.highlight}</p>
        ) : null}
        <p className="mt-4 font-label-sm text-label-sm uppercase tracking-widest text-secondary">{project.tags.join(" · ")}</p>
        <span className="mt-6 inline-flex items-center gap-1 font-label-bold text-label-bold uppercase tracking-widest text-primary">
          View case study
          <MaterialIcon icon="arrow_forward" className="text-[16px] transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
