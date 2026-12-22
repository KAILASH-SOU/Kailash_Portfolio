"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { useState } from "react";
import { projects, type Track } from "@/data/portfolio";
import { ArchitectureFlow } from "./ArchitectureFlow";
import { usePortfolio } from "./PortfolioProvider";
import { CategoryBadge, MetricPill } from "./ProjectCard";
import { SectionHeader } from "./SectionHeader";

const DOT_COLOR: Record<Track, string> = {
  backend: "bg-live",
  ai: "bg-accent",
  systems: "bg-fg",
};

/** Section 03 — interactive blueprint viewer across Backend, AI & C++ Systems. */
export function ArchitectureShowcase() {
  const { openProject } = usePortfolio();
  const visible = projects.filter((p) => p.visible);
  // Default to a systems blueprint so reviewers immediately see C++ architecture depth here.
  const initial = visible.find((p) => p.track === "systems") ?? visible[0];
  const [activeId, setActiveId] = useState(initial?.id);
  const active = visible.find((p) => p.id === activeId) ?? visible[0];

  if (!active) return null;

  return (
    <section id="architecture" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
        <SectionHeader
          index="03"
          label="Architecture"
          title="Systems & backend blueprints"
          description="Data flow and the trade-offs behind each build — from lock-free C++ kernels and graph compilers to event-driven cloud backends."
        />

        <div className="grid gap-4 lg:grid-cols-[270px_1fr]">
          {/* Selector */}
          <div
            role="tablist"
            aria-label="Select a system"
            aria-orientation="vertical"
            className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {visible.map((p) => {
              const selected = p.id === active.id;
              return (
                <button
                  key={p.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="arch-panel"
                  onClick={() => setActiveId(p.id)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-[13px] transition-colors lg:shrink ${
                    selected
                      ? "border-line-strong bg-surface-2 text-fg"
                      : "border-transparent text-muted hover:bg-white/[0.03] hover:text-fg"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`size-1.5 shrink-0 rounded-full ${
                      selected ? DOT_COLOR[p.track] : "bg-line-strong"
                    }`}
                  />
                  <span className="whitespace-nowrap lg:truncate lg:whitespace-normal">{p.title}</span>
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div id="arch-panel" role="tabpanel" className="card min-w-0 p-5 sm:p-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-semibold tracking-tight text-fg">{active.title}</h3>
                      <CategoryBadge track={active.track} />
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{active.design.problem}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openProject(active.id)}
                    className="btn btn-secondary h-8 shrink-0 self-start px-2.5 text-xs"
                    aria-haspopup="dialog"
                  >
                    <Maximize2 className="size-3.5" aria-hidden />
                    Full design
                  </button>
                </div>

                <div className="mt-4">
                  <MetricPill metric={active.metric} />
                </div>

                <div className="mt-5">
                  <ArchitectureFlow flow={active.design.flow} orientation="responsive" />
                </div>

                <ul className="mt-5 grid gap-3 md:grid-cols-3">
                  {active.design.tradeoffs.map((t, i) => (
                    <li key={t.decision} className="rounded-lg border border-line bg-bg/50 p-3.5">
                      <p className="font-mono text-[10.5px] text-accent">TRADE-OFF {String(i + 1).padStart(2, "0")}</p>
                      <p className="mt-1.5 text-[13.5px] leading-snug font-medium text-fg">{t.decision}</p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
