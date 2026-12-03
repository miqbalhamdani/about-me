import { SectionHeading } from "@/components/shared/section-heading";
import type { HomeAbout } from "@/lib/content-types";

type AboutSectionProps = {
  about: HomeAbout;
};

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section className="px-margin-mobile md:px-margin-desktop py-section-gap max-w-max-width mx-auto" id="about">
      <SectionHeading title={about.eyebrow} />
      <p className="font-display-xl text-[40px] md:text-[56px] leading-tight tracking-tight max-w-4xl mb-16 text-primary">
        {about.title}
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 border-t border-outline-variant pt-12">
        <div className="lg:col-span-7 space-y-6 font-body-lg text-body-lg text-on-surface-variant">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="lg:col-span-5 space-y-6">
          {about.stack.map((row) => (
            <div key={row.label}>
              <dt className="font-label-bold text-label-bold uppercase tracking-widest text-secondary">{row.label}</dt>
              <dd className="mt-1 font-body-md text-body-md text-primary">{row.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
