import { Stat } from "@/components/shared/stat";
import { homepageContent } from "@/lib/site-content";

export function HeroSection() {
  const { hero } = homepageContent;

  return (
    <section className="px-margin-mobile md:px-margin-desktop py-section-gap max-w-max-width mx-auto">
      <div className="flex flex-col items-start gap-8 max-w-4xl">
        <p className="font-label-bold text-label-bold uppercase tracking-widest text-secondary">{hero.eyebrow}</p>
        <h1 className="font-display-xl text-[40px] sm:text-[52px] md:text-[64px] leading-[0.95] tracking-tighter uppercase font-bold text-primary">
          {hero.title}
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">{hero.subtitle}</p>
        <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center">
          <a
            className="bg-primary text-on-primary px-10 py-5 font-label-bold text-label-bold uppercase tracking-widest hover:opacity-80 transition-opacity duration-150"
            href={hero.primaryCta.href}
          >
            {hero.primaryCta.label}
          </a>
          <a
            className="tap-target text-primary font-label-bold text-label-bold uppercase tracking-widest hover:underline transition-all duration-200"
            href={hero.secondaryCta.href}
          >
            {hero.secondaryCta.label}
          </a>
        </div>
        <p className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">{hero.availability}</p>
      </div>

      <ul className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12 border-t border-outline-variant pt-12">
        {hero.proof.map((item) => (
          <li key={item.value}>
            <Stat label={item.label} value={item.value} />
          </li>
        ))}
      </ul>
    </section>
  );
}
