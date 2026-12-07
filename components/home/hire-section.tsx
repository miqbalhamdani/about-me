import type { HireContent, LabelValue } from "@/lib/content-types";

type HireSectionProps = {
  hire: HireContent;
};

const PRIMARY_LINK_CLASS =
  "bg-primary text-on-primary px-6 py-4 font-label-bold text-label-bold uppercase tracking-widest hover:opacity-80 transition-opacity duration-150";
const SECONDARY_LINK_CLASS =
  "border border-primary text-primary px-6 py-4 font-label-bold text-label-bold uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors duration-300";

function opensInNewTab(href: string): boolean {
  return href.startsWith("http") || href.endsWith(".pdf");
}

function DetailList({ items, className }: { items: LabelValue[]; className: string }) {
  return (
    <dl className={className}>
      {items.map((item) => (
        <div key={item.label}>
          <dt className="font-label-bold text-label-bold uppercase tracking-widest text-secondary">{item.label}</dt>
          <dd className="mt-1 font-body-md text-body-md text-primary">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function HireSection({ hire }: HireSectionProps) {
  // Wider than the other sections on purpose: a 1200px box plus the two 80px margins.
  return (
    <section className="px-margin-mobile md:px-margin-desktop py-section-gap max-w-[1360px] mx-auto" id="hire">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border border-primary p-8 md:p-14">
        <div className="lg:col-span-8">
          <p className="mb-3 font-label-bold text-label-bold uppercase tracking-widest text-secondary">{hire.eyebrow}</p>
          <h2 className="font-headline-lg text-headline-lg uppercase tracking-tighter text-primary">{hire.title}</h2>
          <p className="mt-4 max-w-2xl font-headline-lg-mobile text-headline-lg-mobile leading-tight text-primary">{hire.lead}</p>
          <div className="mt-6 max-w-2xl space-y-4 font-body-lg text-body-lg text-on-surface-variant">
            {hire.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            {hire.links.map((link, index) => (
              <a
                key={link.label}
                className={index === 0 ? PRIMARY_LINK_CLASS : SECONDARY_LINK_CLASS}
                href={link.href}
                rel={opensInNewTab(link.href) ? "noopener noreferrer" : undefined}
                target={opensInNewTab(link.href) ? "_blank" : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="lg:col-span-4 border-t border-outline-variant pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <DetailList className="space-y-6" items={hire.details} />
          <DetailList className="mt-6 space-y-6 border-t border-outline-variant pt-6" items={hire.stack} />
        </div>
      </div>
    </section>
  );
}
