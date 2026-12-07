"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Experience, ExperienceRole } from "@/lib/content-types";

type ExperienceSectionProps = {
  experiences: Experience[];
  cvHref: string;
};

const CV_LINK_LABEL = "Full history in the CV";

const LABEL_SM_CLASS = "font-label-sm text-label-sm uppercase tracking-widest";
const LABEL_BOLD_CLASS = "font-label-bold text-label-bold uppercase tracking-widest";
const ENTRY_TITLE_CLASS = "font-headline-lg-mobile text-[24px] leading-8 font-semibold tracking-[-0.02em] text-primary";
const BODY_CLASS = "font-body-md text-body-md text-on-surface-variant";
const NEXT_ENTRY_CLASS = "mt-10 border-t border-outline-variant pt-10";

export function ExperienceSection({ experiences, cvHref }: ExperienceSectionProps) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys move between tabs, which is what a tab list promises to keyboard users.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const count = experiences.length;
    const moves: Record<string, number> = {
      ArrowRight: (selected + 1) % count,
      ArrowLeft: (selected + count - 1) % count,
      Home: 0,
      End: count - 1,
    };
    const next = moves[event.key];
    if (next === undefined) return;

    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="px-margin-mobile md:px-margin-desktop py-section-gap max-w-max-width mx-auto" id="experience">
      <SectionHeading
        title="Experience"
        action={
          <a
            className={`tap-target ${LABEL_BOLD_CLASS} text-primary hover:underline`}
            href={cvHref}
            rel="noopener noreferrer"
            target="_blank"
          >
            {CV_LINK_LABEL}
          </a>
        }
      />

      <div
        aria-label="Experience by company"
        className="grid grid-cols-3 gap-6 border-b border-outline-variant"
        onKeyDown={onKeyDown}
        role="tablist"
      >
        {experiences.map((experience, index) => {
          const active = index === selected;

          return (
            <button
              key={experience.company}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              aria-controls={`experience-panel-${index}`}
              aria-selected={active}
              className={`-mb-px flex cursor-pointer flex-col items-start gap-1 border-b-[3px] py-5 text-left transition-colors ${
                active ? "border-primary text-primary" : "border-transparent text-secondary hover:text-primary"
              }`}
              id={`experience-tab-${index}`}
              onClick={() => setSelected(index)}
              role="tab"
              tabIndex={active ? 0 : -1}
              type="button"
            >
              <span className="font-body-lg text-base leading-[22px] font-semibold md:text-[20px] md:leading-7">
                {experience.company}
              </span>
              <span className={LABEL_SM_CLASS}>{experience.period}</span>
            </button>
          );
        })}
      </div>

      {/* Every panel is in the HTML, so search engines read all of it; only one is shown. */}
      {experiences.map((experience, index) => (
        <div
          key={experience.company}
          aria-labelledby={`experience-tab-${index}`}
          className="grid grid-cols-1 gap-x-12 gap-y-8 pt-12 lg:grid-cols-12"
          hidden={index !== selected}
          id={`experience-panel-${index}`}
          role="tabpanel"
          tabIndex={0}
        >
          <div className="lg:col-span-4">
            {experience.about ? (
              <>
                <p className={`${LABEL_SM_CLASS} text-secondary`}>About {experience.company}</p>
                <p className={`mt-2 ${BODY_CLASS}`}>{experience.about}</p>
              </>
            ) : null}
            {experience.tags ? (
              <div className={`flex flex-wrap gap-2 ${experience.about ? "mt-6" : ""}`}>
                {experience.tags.map((tag) => (
                  <span key={tag} className="bg-primary text-on-primary px-2 py-0.5 font-label-bold text-[10px] uppercase">
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
          <div className="lg:col-span-8">
            {experience.roles.map((role, roleIndex) => (
              <RoleEntry key={role.period} first={roleIndex === 0} role={role} />
            ))}
            {experience.alongside?.map((side) => (
              <div key={side.company} className={NEXT_ENTRY_CLASS}>
                <h3 className={ENTRY_TITLE_CLASS}>{side.company}</h3>
                <p className="mt-1 font-body-md text-body-md text-secondary">{side.role}</p>
                <p className={`mt-1 ${LABEL_BOLD_CLASS} text-secondary`}>{side.period}</p>
                <p className={`mt-4 ${BODY_CLASS}`}>{side.description}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

type RoleEntryProps = {
  role: ExperienceRole;
  first: boolean;
};

function RoleEntry({ role, first }: RoleEntryProps) {
  // One line and no summary reads better as a sentence than as a one-item list.
  const compact = role.bullets.length === 1 && !role.summary;

  return (
    <div className={first ? "" : NEXT_ENTRY_CLASS}>
      <h3 className={ENTRY_TITLE_CLASS}>{role.title}</h3>
      <p className={`mt-1 ${LABEL_BOLD_CLASS} text-secondary`}>{role.period}</p>
      {role.summary ? <p className="mt-4 font-body-md text-body-md font-bold text-primary">{role.summary}</p> : null}
      {compact ? (
        <p className={`mt-4 ${BODY_CLASS}`}>{role.bullets[0]}</p>
      ) : (
        <ul className={`mt-4 list-disc space-y-3 pl-5 marker:text-primary ${BODY_CLASS}`}>
          {role.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
