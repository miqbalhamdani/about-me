import Image from "next/image";
import { Stat } from "@/components/shared/stat";
import { homepageContent } from "@/lib/site-content";

const PRIMARY_CTA_CLASS =
  "bg-accent text-on-accent px-8 py-4 font-label-bold text-label-bold uppercase tracking-widest hover:opacity-90 transition-opacity duration-200";
const SECONDARY_CTA_CLASS =
  "border border-primary text-primary px-8 py-4 font-label-bold text-label-bold uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors duration-200";

export function HeroSection() {
  const { hero } = homepageContent;

  return (
    <section className="px-margin-mobile md:px-margin-desktop pt-16 md:pt-24 pb-12 md:pb-16 max-w-max-width mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="order-first lg:order-last lg:col-span-4 lg:justify-self-end">
          <Image
            alt={hero.photo.alt}
            className="h-28 w-28 md:h-44 md:w-44 lg:h-60 lg:w-60 object-cover border border-outline-variant"
            height={240}
            priority
            src={hero.photo.src}
            width={240}
          />
        </div>

        <div className="lg:col-span-8 flex flex-col items-start gap-8">
          <p className="font-label-bold text-label-bold uppercase tracking-widest text-accent">{hero.eyebrow}</p>
          <h1 className="font-display-xl text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.05] tracking-[-0.03em] font-bold text-primary max-w-4xl">
            {hero.title}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">{hero.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
            <a className={PRIMARY_CTA_CLASS} href={hero.primaryCta.href}>
              {hero.primaryCta.label}
            </a>
            <a className={SECONDARY_CTA_CLASS} href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </a>
          </div>
          <p className="flex items-center gap-2 font-label-sm text-label-sm uppercase tracking-widest text-secondary">
            <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-accent" />
            {hero.availability}
          </p>
        </div>
      </div>

      <ul className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {hero.proof.map((item) => (
          <li key={item.value}>
            <Stat label={item.label} value={item.value} />
          </li>
        ))}
      </ul>
    </section>
  );
}
