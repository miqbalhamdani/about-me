import Image from "next/image";
import { FlowDiagram } from "@/components/project/flow-diagram";
import { NumberedHeading } from "@/components/project/numbered-heading";
import type { ProjectHow as ProjectHowContent } from "@/lib/content-types";

type ProjectHowProps = {
  how: ProjectHowContent;
  number: string;
};

/** "How it works": the only numbered section on a grey band, as it holds the diagram and the screenshots. */
export function ProjectHow({ how, number }: ProjectHowProps) {
  const figures = how.figures ?? [];

  return (
    <section className="mt-16 bg-surface-container-low md:mt-24">
      <div className="mx-auto max-w-max-width px-margin-mobile py-16 md:px-margin-desktop md:py-24">
        <NumberedHeading id="how" number={number} title="How it works" />

        {how.intro ? (
          <p className="mt-8 max-w-[880px] font-body-lg text-[18px] leading-[30px] text-on-surface-variant">{how.intro}</p>
        ) : null}

        {how.diagram ? (
          <div className="mt-10">
            <FlowDiagram diagram={how.diagram} />
          </div>
        ) : null}

        <ol className="mt-12 grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-2">
          {how.steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[48px_1fr] border-t border-outline-variant pt-4">
              <span aria-hidden="true" className="font-label-bold text-[14px] leading-7 font-semibold tracking-widest text-secondary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-body-lg text-[18px] leading-7 font-semibold text-primary">{step.title}</h3>
                <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>

        {figures.length > 0 ? (
          <div className="mt-16">
            <h3 className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">In the app</h3>
            <div className="mt-6 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
              {figures.map((figure) => (
                <figure key={figure.src}>
                  <div className="relative aspect-[16/10] overflow-hidden border border-outline-variant bg-surface-container-lowest">
                    <Image
                      alt={figure.alt}
                      className="object-cover object-top"
                      fill
                      sizes="(min-width: 768px) 500px, 100vw"
                      src={figure.src}
                    />
                  </div>
                  <figcaption className="mt-3 font-body-md text-[14px] leading-5 text-secondary">
                    <strong className="font-semibold text-primary">{figure.title}.</strong> {figure.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
