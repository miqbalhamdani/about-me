import Link from "next/link";
import { MaterialIcon } from "@/components/shared/material-icon";
import type { ProjectSummary } from "@/lib/content-types";

const LABEL_SM_CLASS = "font-label-sm text-label-sm uppercase tracking-widest text-secondary";
const BUTTON_CLASS = "inline-flex items-center justify-center py-4 font-label-bold text-label-bold uppercase tracking-widest";
const PRIMARY_BUTTON_CLASS = `${BUTTON_CLASS} bg-primary px-8 text-on-primary transition-opacity duration-150 hover:opacity-80`;
const SECONDARY_BUTTON_CLASS = `${BUTTON_CLASS} border border-primary px-6 text-primary transition-colors duration-300 hover:bg-primary hover:text-on-primary`;
const HIRE_HREF = "/#hire";

/** End of a project page: the next project on the left, the way to get in touch on the right. */
export function ProjectClosing({ next }: { next: ProjectSummary | null }) {
  return (
    <section className="mx-auto max-w-max-width px-margin-mobile pt-16 pb-section-gap md:px-margin-desktop md:pt-24">
      <div className="flex flex-col gap-10 border-t border-outline-variant pt-12 md:flex-row md:items-end md:justify-between">
        {next ? (
          <div>
            <p className={LABEL_SM_CLASS}>Next project</p>
            <Link
              className="mt-2 inline-flex min-h-11 items-center gap-3 font-headline-lg-mobile text-headline-lg-mobile leading-10 text-primary underline-offset-4 decoration-1 hover:underline"
              href={`/projects/${next.slug}`}
            >
              {next.title}
              <MaterialIcon icon="arrow_forward" className="text-[24px]" />
            </Link>
            {next.highlight ? (
              <p className="mt-2 max-w-[640px] font-body-md text-body-md text-on-surface-variant">{next.highlight}</p>
            ) : null}
          </div>
        ) : null}
        <Link className={`shrink-0 self-start md:self-auto ${PRIMARY_BUTTON_CLASS}`} href={HIRE_HREF}>
          Hire me
        </Link>
      </div>
    </section>
  );
}

/** End of the /projects page. */
export function HireClosing({ cvHref }: { cvHref: string }) {
  return (
    <section className="mx-auto max-w-max-width px-margin-mobile py-section-gap md:px-margin-desktop">
      <div className="flex flex-col gap-10 border-t border-primary pt-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className={LABEL_SM_CLASS}>Hire me</p>
          <p className="mt-3 font-headline-lg-mobile text-headline-lg-mobile leading-10 text-primary">
            Open to senior frontend and full-stack roles.
          </p>
          <p className="mt-2 font-body-md text-body-md text-on-surface-variant">
            Remote from Jakarta (UTC+7). Full-time or contract.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-4">
          <Link className={PRIMARY_BUTTON_CLASS} href={HIRE_HREF}>
            Hire me
          </Link>
          <a className={SECONDARY_BUTTON_CLASS} href={cvHref} rel="noopener noreferrer" target="_blank">
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
