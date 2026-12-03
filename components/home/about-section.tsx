import { SectionHeading } from "@/components/shared/section-heading";
import type { HomeAbout } from "@/lib/content-types";

type AboutSectionProps = {
  about: HomeAbout;
};

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section className="px-margin-mobile md:px-margin-desktop py-12 md:py-16 max-w-max-width mx-auto" id="about">
      <SectionHeading eyebrow={about.eyebrow} title={about.title} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-7 space-y-6 font-body-lg text-body-lg text-on-surface-variant">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="lg:col-span-5 space-y-6 border-t border-outline-variant pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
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
