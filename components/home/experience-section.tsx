import { SectionHeading } from "@/components/shared/section-heading";
import { Stat } from "@/components/shared/stat";
import type { Experience } from "@/lib/content-types";

type ExperienceSectionProps = {
  experiences: Experience[];
};

const LABEL_CLASS = "font-label-bold text-label-bold uppercase tracking-widest";

function experienceKey(experience: Experience): string {
  return `${experience.company}-${experience.period}`;
}

// The banner of a role: when, where and as what on top, its numbers along the bottom edge.
function RoleBanner({ experience }: { experience: Experience }) {
  return (
    <div className="border border-primary">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 lg:items-end p-6 xl:p-10">
        <div className={experience.about ? "lg:col-span-7" : "lg:col-span-12"}>
          <p className={`${LABEL_CLASS} text-secondary`}>{experience.period}</p>
          <h3 className="mt-3 font-display-xl text-[40px] md:text-[56px] leading-[0.95] tracking-tighter uppercase font-bold text-primary">
            {experience.company}
          </h3>
          <p className="mt-3 font-headline-lg text-[20px] leading-7 md:text-[24px] md:leading-8 font-semibold text-primary">
            {experience.role}
          </p>
        </div>
        {experience.about ? (
          <p className="lg:col-span-5 font-body-md text-body-md text-on-surface-variant">{experience.about}</p>
        ) : null}
      </div>
      <ul className="grid grid-cols-1 lg:grid-cols-3 border-t border-primary divide-y lg:divide-y-0 lg:divide-x divide-outline-variant">
        {experience.highlights?.map((item) => (
          <li key={item.value} className="p-6 xl:px-10 xl:py-8">
            <Stat label={item.label} value={item.value} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  const featured = experiences.filter((experience) => experience.highlights?.length);
  const earlier = experiences.filter((experience) => !experience.highlights?.length);

  return (
    <section className="px-margin-mobile md:px-margin-desktop py-section-gap max-w-max-width mx-auto" id="experience">
      <SectionHeading title="Experience" />
      <ol className="space-y-20">
        {featured.map((experience) => (
          <li key={experienceKey(experience)}>
            <RoleBanner experience={experience} />
            {experience.summary ? (
              <p className="mt-10 max-w-3xl font-body-lg text-body-lg font-semibold text-primary">{experience.summary}</p>
            ) : null}
            <ul className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10">
              {experience.bullets.map((bullet) => (
                <li key={bullet.text} className="border-t border-outline-variant pt-5">
                  {bullet.title ? <h4 className={`${LABEL_CLASS} text-primary`}>{bullet.title}</h4> : null}
                  <p className="mt-2 font-body-md text-body-md text-on-surface-variant">{bullet.text}</p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      {earlier.length > 0 ? (
        <div className="mt-20">
          <h3 className={`${LABEL_CLASS} mb-6 text-secondary`}>Earlier</h3>
          <ul className="border-t border-primary divide-y divide-outline-variant">
            {earlier.map((experience) => (
              <li key={experienceKey(experience)} className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-8">
                <div className="md:col-span-5">
                  <h4 className="font-headline-lg text-[20px] leading-7 font-bold text-primary">{experience.company}</h4>
                  <p className="font-body-md text-body-md text-secondary">{experience.role}</p>
                  <p className={`mt-2 ${LABEL_CLASS} text-secondary`}>{experience.period}</p>
                </div>
                <div className="md:col-span-7 space-y-3 font-body-md text-body-md text-on-surface-variant">
                  {experience.bullets.map((bullet) => (
                    <p key={bullet.text}>{bullet.text}</p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
