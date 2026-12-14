import type { LabelValue, Stat } from "@/lib/content-types";

type ProjectFactsProps = {
  meta: LabelValue[];
  results?: Stat[];
};

const LABEL_SM_CLASS = "font-label-sm text-label-sm uppercase tracking-widest text-secondary";

// One column per item on desktop, so a project with fewer facts leaves no empty column.
const META_COLUMNS: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

/** Grey band under the intro: who, when and with whom, then the 2-3 figures that matter. */
export function ProjectFacts({ meta, results = [] }: ProjectFactsProps) {
  if (meta.length === 0 && results.length === 0) {
    return null;
  }

  return (
    <section aria-label="Project facts" className="mt-14 bg-surface-container-low">
      <div className="mx-auto max-w-max-width px-margin-mobile py-14 md:px-margin-desktop">
        {meta.length > 0 ? (
          <dl className={`grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-3 ${META_COLUMNS[Math.min(meta.length, 5)]}`}>
            {meta.map((item) => (
              <div key={item.label}>
                <dt className={LABEL_SM_CLASS}>{item.label}</dt>
                <dd className="mt-2 font-body-md text-[16px] leading-6 font-medium text-primary">{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {results.length > 0 ? (
          <div className={meta.length > 0 ? "mt-12 border-t border-outline-variant pt-8" : undefined}>
            <h2 className={LABEL_SM_CLASS}>Key results</h2>
            <ul className={`mt-6 grid grid-cols-1 gap-x-12 gap-y-8 ${results.length > 2 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
              {results.map((result) => (
                <li key={result.label}>
                  <p className="font-headline-lg text-[32px] leading-[1.15] font-bold tracking-[-0.03em] text-primary md:text-[40px]">
                    {result.value}
                  </p>
                  <p className="mt-2 font-body-md text-body-md text-on-surface-variant">{result.label}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
