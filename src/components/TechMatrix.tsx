import { Binary, Brain, Code2, Server } from "lucide-react";
import { techMatrix } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

const ICONS = [Code2, Server, Brain, Binary];

export function TechMatrix() {
  return (
    <section id="skills" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
        <SectionHeader
          index="05"
          label="Skills"
          title="Technical stack"
          description="Balanced across full-stack & cloud backends, generative AI infrastructure, and low-level C++ systems."
        />

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {techMatrix.map((col, i) => {
            const Icon = ICONS[i] ?? Code2;
            return (
              <div key={col.category} className="bg-surface p-5">
                <h3 className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
                  <Icon className="size-3.5 text-accent" aria-hidden />
                  {col.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {col.items.map((it) => (
                    <li
                      key={it}
                      className="rounded-md border border-line bg-bg/60 px-2 py-1 text-[13px] text-fg/90"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
