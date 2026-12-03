import type { Stat as StatData } from "@/lib/content-types";

export function Stat({ value, label }: StatData) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-headline-lg text-[32px] font-bold leading-none text-primary">{value}</span>
      <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">{label}</span>
    </div>
  );
}
