import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  action?: ReactNode;
};

export function SectionHeading({ eyebrow, title, action }: SectionHeadingProps) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-4xl">
        <p className="mb-3 font-label-bold text-label-bold uppercase tracking-widest text-accent">{eyebrow}</p>
        <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">{title}</h2>
      </div>
      {action}
    </div>
  );
}
