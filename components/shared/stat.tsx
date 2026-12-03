import type { Stat as StatData } from "@/lib/content-types";

export function Stat({ value, label }: StatData) {
  return (
    <div className="border-t-2 border-accent pt-4">
      <p className="font-headline-lg text-[28px] md:text-[32px] font-semibold leading-none tracking-tight text-primary">{value}</p>
      <p className="mt-3 font-body-md text-[15px] leading-snug text-on-surface-variant">{label}</p>
    </div>
  );
}
