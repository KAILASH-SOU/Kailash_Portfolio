import { ArrowDown, ArrowRight } from "lucide-react";
import { Fragment } from "react";
import type { FlowStage } from "@/data/portfolio";

/**
 * Stylised node-flow diagram rendered with HTML/CSS (crisp at any zoom,
 * fully responsive, screen-reader friendly via an ordered list).
 *
 * orientation="vertical"   → stacked stages (drawer / narrow layouts)
 * orientation="responsive" → vertical on mobile, horizontal on lg+
 */
export function ArchitectureFlow({
  flow,
  orientation = "vertical",
}: {
  flow: FlowStage[];
  orientation?: "vertical" | "responsive";
}) {
  const horizontal = orientation === "responsive";

  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-bg/60">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
    <ol
      aria-label="Architecture flow"
      className={`relative p-4 sm:p-5 ${
        horizontal ? "flex flex-col gap-0 lg:flex-row lg:items-stretch" : "flex flex-col"
      }`}
    >
      {flow.map((s, i) => (
        <Fragment key={s.stage}>
          <li className={`relative ${horizontal ? "lg:min-w-0 lg:flex-1" : ""}`}>
            <p className="mb-2 font-mono text-[10.5px] tracking-[0.16em] text-accent uppercase">
              <span className="text-subtle">{String(i + 1).padStart(2, "0")}</span> {s.stage}
            </p>
            <div className={`flex flex-wrap gap-1.5 ${horizontal ? "lg:flex-col" : ""}`}>
              {s.nodes.map((n) => (
                <span
                  key={n}
                  className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-[11.5px] leading-tight text-fg/90 shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]"
                >
                  {n}
                </span>
              ))}
            </div>
          </li>
          {i < flow.length - 1 && (
            <li
              aria-hidden
              className={`relative flex items-center gap-2 py-2.5 pl-3 ${
                horizontal ? "lg:flex-col lg:justify-center lg:px-3 lg:py-0" : ""
              }`}
            >
              <ArrowDown className={`size-3.5 text-accent/70 ${horizontal ? "lg:hidden" : ""}`} />
              {horizontal && <ArrowRight className="hidden size-3.5 text-accent/70 lg:block" />}
              {s.edge && (
                <span
                  className={`font-mono text-[10.5px] text-subtle ${
                    horizontal ? "lg:max-w-[5.5rem] lg:text-center lg:leading-tight" : ""
                  }`}
                >
                  {s.edge}
                </span>
              )}
            </li>
          )}
        </Fragment>
      ))}
    </ol>
    </div>
  );
}
