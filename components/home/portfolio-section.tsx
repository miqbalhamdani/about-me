import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import type { ProjectSummary } from "@/lib/content-types";

type PortfolioSectionProps = {
  projects: ProjectSummary[];
};

export function PortfolioSection({ projects }: PortfolioSectionProps) {
  const [featured, ...rest] = projects;

  return (
    <section className="px-margin-mobile md:px-margin-desktop py-section-gap max-w-max-width mx-auto" id="portfolio">
      <SectionHeading title="Selected Work" />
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
        className={`relative aspect-video overflow-hidden bg-surface-container-highest ${featured ? "lg:col-span-7" : "mb-8"}`}
      >
        <Image
          alt={project.imageAlt}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          fill
          sizes={featured ? "(min-width: 1024px) 700px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          src={project.imageSrc}
        />
      </div>
      <div className={featured ? "lg:col-span-5" : ""}>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="bg-primary text-on-primary px-2 py-0.5 font-label-bold text-[10px] uppercase">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-headline-lg text-[28px] mb-2 text-primary">{project.title}</h3>
        <p className="font-body-md text-body-md text-secondary mb-4">{project.description}</p>
        {project.highlight ? (
          <p className="font-label-bold text-label-bold text-primary mb-6">{project.highlight}</p>
        ) : null}
        <span className="inline-block border border-primary px-6 py-3 font-label-bold text-label-sm uppercase tracking-widest group-hover:bg-primary group-hover:text-on-primary transition-all duration-300">
          View Detail
        </span>
      </div>
    </Link>
  );
}
