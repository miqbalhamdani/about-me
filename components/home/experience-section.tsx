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
        {experiences.map((experience) => {
          // A role with one line and no company blurb is short enough to sit beside its heading.
          const compact = experience.bullets.length === 1 && !experience.about;
          const aside = compact ? experience.bullets[0] : experience.about;

          return (
            <li key={`${experience.company}-${experience.period}`} className="py-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-4">
                <div>
                  <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-primary">{experience.company}</h3>
                  <p className="mt-1 font-body-md text-body-md text-secondary">{experience.role}</p>
                </div>
                <div className="lg:pt-2">
                  <p className="font-label-bold text-label-bold uppercase tracking-widest text-secondary">{experience.period}</p>
                  {aside ? <p className="mt-3 font-body-md text-body-md text-on-surface-variant">{aside}</p> : null}
                </div>
              </div>
              {compact ? null : (
                // Two text columns that the browser balances, so neither side is left half empty.
                <div className="mt-8 lg:columns-2 lg:gap-12">
                  {experience.summary ? (
                    <p className="mb-4 break-inside-avoid font-body-md text-body-md font-bold text-primary">{experience.summary}</p>
                  ) : null}
                  <ul className="list-disc space-y-3 pl-5 marker:text-primary font-body-md text-body-md text-on-surface-variant">
                    {experience.bullets.map((bullet) => (
                      <li key={bullet} className="break-inside-avoid">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
