import { Fragment, type CSSProperties } from "react";
import type { ProjectDiagram } from "@/lib/content-types";

type FlowDiagramProps = {
  diagram: ProjectDiagram;
};

type BoxProps = {
  title: string;
  detail: string;
  emphasis?: boolean;
  className?: string;
  style: CSSProperties;
};

const ARROW_HEAD_CLASS = "after:absolute after:size-2 after:border-t-2 after:border-r-2 after:border-secondary";
// Between two steps: points down while the steps are stacked, right once they sit in a row.
const STEP_ARROW_CLASS = [
  "relative my-2 ml-6 h-6 w-0.5 bg-secondary",
  ARROW_HEAD_CLASS,
  "after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:rotate-[135deg]",
  "lg:mx-3 lg:my-0 lg:h-0.5 lg:w-auto lg:self-center",
  "lg:after:top-1/2 lg:after:right-0 lg:after:bottom-auto lg:after:left-auto lg:after:translate-x-0 lg:after:-translate-y-1/2 lg:after:rotate-45",
].join(" ");
// From a step to its side step. Only drawn in the row layout; stacked, the side step is indented instead.
const SIDE_ARROW_CLASS = `relative my-2 hidden h-8 w-0.5 justify-self-center bg-secondary lg:block ${ARROW_HEAD_CLASS} after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:rotate-[135deg]`;

function Box({ title, detail, emphasis = false, className = "", style }: BoxProps) {
  return (
    <div
      className={`flex min-h-[72px] flex-col justify-center border px-4 py-3 lg:min-h-[88px] ${
        emphasis ? "border-primary bg-primary" : "border-outline-variant bg-surface-container-lowest"
      } ${className}`}
      style={style}
    >
      <p className={`font-body-md text-[16px] leading-[22px] font-semibold ${emphasis ? "text-on-primary" : "text-primary"}`}>
        {title}
      </p>
      <p className={`mt-1 font-body-md text-[13px] leading-[18px] ${emphasis ? "text-inverse-primary" : "text-secondary"}`}>
        {detail}
      </p>
    </div>
  );
}

/**
 * Steps joined by arrows, each with an optional side step.
 * From 1024px: one row, side steps under their step. Below that: one column, side steps indented.
 * Neither layout is wider than its box, so the diagram never scrolls sideways.
 * The grid placement is inline because it depends on the step's position; it has no effect
 * while the steps are stacked.
 */
export function FlowDiagram({ diagram }: FlowDiagramProps) {
  const { label, nodes } = diagram;
  // Step, arrow, step, arrow, ...: a step sits in every odd column. Steps are 192px wide and
  // give up to 44px each when 4 of them share an 864px box (a 1024px screen).
  const gridTemplateColumns = nodes.map(() => "minmax(148px, 192px)").join(" minmax(48px, 1fr) ");

  return (
    <div aria-label={`Diagram. ${label}`} className="bg-surface-container-lowest" role="group">
      <div className="p-6 lg:p-10">
        <p className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">{label}</p>
        <div className="mt-6 flex flex-col lg:mt-7 lg:grid" style={{ gridTemplateColumns }}>
          {nodes.map((node, index) => {
            const column = index * 2 + 1;

            return (
              <Fragment key={node.title}>
                {index > 0 ? (
                  <span aria-hidden="true" className={STEP_ARROW_CLASS} style={{ gridColumn: column - 1, gridRow: 1 }} />
                ) : null}
                <Box detail={node.detail} emphasis={node.emphasis} style={{ gridColumn: column, gridRow: 1 }} title={node.title} />
                {node.below ? (
                  <>
                    <span aria-hidden="true" className={SIDE_ARROW_CLASS} style={{ gridColumn: column, gridRow: 2 }} />
                    <Box
                      className="mt-2 ml-12 lg:mt-0 lg:ml-0"
                      detail={node.below.detail}
                      style={{ gridColumn: column, gridRow: 3 }}
                      title={node.below.title}
                    />
                  </>
                ) : null}
              </Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
