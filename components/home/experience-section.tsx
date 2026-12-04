import { SectionHeading } from "@/components/shared/section-heading";
import type { Experience } from "@/lib/content-types";

type ExperienceSectionProps = {
  experiences: Experience[];
};

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  return (
    <section className="px-margin-mobile md:px-margin-desktop py-section-gap max-w-max-width mx-auto" id="experience">
      <SectionHeading title="Experience" />
      <ol className="border-t border-outline-variant divide-y divide-outline-variant">
        {experiences.map((experience) => (
          <li key={`${experience.company}-${experience.period}`}className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-12">
            <div className="md:col-span-4">
              <h3 className="font-headline-lg text-[24px] font-bold text-primary">{experience.company}</h3>
              <p className="mt-1 font-body-md text-body-md text-secondary">{experience.role}</p>
              <p className="mt-3 font-label-bold text-label-bold uppercase tracking-widest text-secondary">{experience.period}</p>
            </div>
            <ul className="md:col-span-8 list-disc space-y-3 pl-5 marker:text-primary font-body-md text-body-md text-on-surface-variant">
              {experience.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
