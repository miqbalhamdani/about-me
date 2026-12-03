import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  action?: ReactNode;
};

export function SectionHeading({ title, action }: SectionHeadingProps) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <h2 className="font-headline-lg text-headline-lg uppercase tracking-tighter text-primary">{title}</h2>
      {action}
    </div>
  );
}
