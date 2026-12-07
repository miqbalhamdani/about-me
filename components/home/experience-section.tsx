import { SectionHeading } from "@/components/shared/section-heading";
import { renderInline } from "@/lib/blog";
import type { Experience, ExperienceRole } from "@/lib/content-types";

type ExperienceSectionProps = {
  experiences: Experience[];
  range: string;
};

const LABEL_SM_CLASS = "font-label-sm text-label-sm uppercase tracking-widest text-secondary";
const LABEL_BOLD_CLASS = "font-label-bold text-label-bold uppercase tracking-widest text-secondary";
const ENTRY_TITLE_CLASS = "font-body-lg text-[20px] leading-7 font-semibold text-primary";
const BODY_CLASS = "font-body-md text-body-md text-on-surface-variant";

export function ExperienceSection({ experiences, range }: ExperienceSectionProps) {
  return (
    <section className="px-margin-mobile md:px-margin-desktop py-section-gap max-w-max-width mx-auto" id="experience">
      <SectionHeading title="Experience" action={<p className={LABEL_BOLD_CLASS}>{range}</p>} />
      <ol className="border-t border-outline-variant divide-y divide-outline-variant">
        {experiences.map((experience) => (
          <li key={experience.company} className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-8 py-12">
            <div className="lg:col-span-4">
              <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-primary">{experience.company}</h3>
              <p className={`mt-2 ${LABEL_BOLD_CLASS}`}>{experience.period}</p>
              {experience.about ? <p className={`mt-4 ${BODY_CLASS}`}>{experience.about}</p> : null}
            </div>
            <div className="lg:col-span-8">
              {experience.roles.map((role, index) => (
                <RoleEntry key={role.period} last={index === experience.roles.length - 1} role={role} />
              ))}
              {experience.alongside?.map((side) => (
                <div key={side.company} className="mt-12 ml-8 border-t border-outline-variant pt-10">
                  <h4 className={ENTRY_TITLE_CLASS}>{side.company}</h4>
                  <p className="mt-1 font-body-md text-body-md text-secondary">{side.role}</p>
                  <p className={`mt-1 ${LABEL_SM_CLASS}`}>{side.period}</p>
                  <p className={`mt-4 ${BODY_CLASS}`}>{side.description}</p>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

type RoleEntryProps = {
  role: ExperienceRole;
  last: boolean;
};

function RoleEntry({ role, last }: RoleEntryProps) {
  const current = role.period.endsWith("Present");
  // One line and no summary reads better as a sentence than as a one-item list.
  const compact = role.bullets.length === 1 && !role.summary;

  return (
    <div className={`relative border-l border-outline-variant pl-8 ${last ? "" : "pb-12"}`}>
      <span
        aria-hidden="true"
        className={`absolute -left-[6px] top-2 size-[11px] ${current ? "bg-primary" : "border-2 border-primary bg-surface-container-lowest"}`}
      />
      <div className="flex flex-wrap items-center gap-3">
        <h4 className={ENTRY_TITLE_CLASS}>{role.title}</h4>
        {current ? (
          <span className="bg-primary px-2 py-0.5 font-label-sm text-[10px] font-medium uppercase tracking-wider text-on-primary">
            Current
          </span>
        ) : null}
      </div>
      <p className={`mt-1 ${LABEL_SM_CLASS}`}>{role.period}</p>
      {role.summary ? <p className="mt-4 font-body-md text-body-md font-bold text-primary">{role.summary}</p> : null}
      {compact ? (
        <p className={`mt-4 ${BODY_CLASS}`}>{renderInline(role.bullets[0], role.period)}</p>
      ) : (
        <ul className={`mt-4 list-disc space-y-3 pl-5 marker:text-primary ${BODY_CLASS}`}>
          {role.bullets.map((bullet, index) => (
            <li key={bullet}>{renderInline(bullet, `${role.period}-${index}`)}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
