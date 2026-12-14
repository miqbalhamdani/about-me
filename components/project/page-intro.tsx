import { MaterialIcon } from "@/components/shared/material-icon";
import type { LinkItem } from "@/lib/content-types";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  lead: string;
  /** External links under the lead, e.g. the demo and the repository. */
  links?: LinkItem[];
  navLabel: string;
  /** In-page anchors. Each href is a "#id" on the same page. */
  navItems: LinkItem[];
};

const LABEL_BOLD_CLASS = "font-label-bold text-label-bold uppercase tracking-widest";

/** Top of the /projects page and of every project page: title block plus in-page links. */
export function PageIntro({ eyebrow, title, lead, links = [], navLabel, navItems }: PageIntroProps) {
  return (
    <header className="mx-auto max-w-max-width px-margin-mobile pt-16 md:px-margin-desktop md:pt-24">
      <p className={`${LABEL_BOLD_CLASS} text-secondary`}>{eyebrow}</p>
      <h1 className="mt-4 font-display-xl text-[40px] leading-[1.05] font-bold tracking-[-0.05em] text-primary md:text-[56px]">
        {title}
      </h1>
      <p className="mt-6 max-w-[760px] font-body-lg text-body-lg text-on-surface-variant">{lead}</p>

      {links.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-x-8">
          {links.map((link) => (
            <a
              key={link.href}
              className={`inline-flex items-center gap-2 py-3 ${LABEL_BOLD_CLASS} text-primary underline-offset-4 hover:underline`}
              href={link.href}
              rel="noopener noreferrer"
              target="_blank"
            >
              {link.label}
              <MaterialIcon icon="arrow_outward" className="text-[16px]" />
            </a>
          ))}
        </div>
      ) : null}

      <nav aria-label={navLabel} className="mt-10 flex flex-wrap items-center gap-x-8 border-t border-outline-variant">
        <span className="py-3 font-label-sm text-label-sm uppercase tracking-widest text-secondary">{navLabel}</span>
        {navItems.map((item) => (
          <a
            key={item.href}
            className={`py-3 ${LABEL_BOLD_CLASS} text-secondary transition-colors duration-200 hover:text-primary`}
            href={item.href}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
