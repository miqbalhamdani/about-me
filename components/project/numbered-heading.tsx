type NumberedHeadingProps = {
  /** Anchor target for the "On this page" links. */
  id?: string;
  number: string;
  title: string;
};

export function NumberedHeading({ id, number, title }: NumberedHeadingProps) {
  return (
    <div className="flex scroll-mt-8 items-baseline gap-5 border-t border-primary pt-6" id={id}>
      <span aria-hidden="true" className="font-label-bold text-label-bold tracking-widest text-secondary">
        {number}
      </span>
      <h2 className="font-headline-lg text-[28px] leading-9 font-semibold uppercase tracking-[-0.04em] text-primary md:text-[40px] md:leading-[48px]">
        {title}
      </h2>
    </div>
  );
}
