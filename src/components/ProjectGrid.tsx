"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { moreBuilds, projects, socials, type ProjectFilter } from "@/data/portfolio";
import { GithubIcon } from "./icons";
import { ProjectCard } from "./ProjectCard";
import { usePortfolio } from "./PortfolioProvider";
import { SectionHeader } from "./SectionHeader";

const FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "backend", label: "Software & Backend" },
  { id: "ai", label: "AI & Agentic" },
  { id: "systems", label: "C++ Systems" },
];

export function ProjectGrid() {
  const { filter, setFilter } = usePortfolio();
  const [moreOpen, setMoreOpen] = useState(false);

  const visible = projects.filter((p) => p.visible);
  const shown = visible.filter((p) => filter === "all" || p.track === filter);
  const count = (f: ProjectFilter) => visible.filter((p) => f === "all" || p.track === f).length;

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
      <SectionHeader
        index="01"
        label="Projects"
        title="Featured engineering work"
        description="Full-stack & distributed backend builds first, followed by production AI platforms and low-level C++ systems — every card opens its architecture."
      >
        {/* Recruiter role filter */}
        <div
          role="tablist"
          aria-label="Filter projects by role"
          className="flex w-full max-w-full gap-1 overflow-x-auto rounded-lg border border-line bg-surface p-1 md:w-auto"
        >
          <LayoutGroup id="filter">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`relative flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] whitespace-nowrap transition-colors ${
                    active ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-md border border-line-strong bg-surface-2"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    />
                  )}
                  <span className="relative">{f.label}</span>
                  <span className="relative font-mono text-[10.5px] text-subtle">{count(f.id)}</span>
                </button>
              );
            })}
          </LayoutGroup>
        </div>
      </SectionHeader>

      <motion.div layout className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* More engineering builds */}
      <div className="card mt-6 overflow-hidden">
        <button
          type="button"
          onClick={() => setMoreOpen((o) => !o)}
          aria-expanded={moreOpen}
          aria-controls="more-builds"
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-2 sm:px-6"
        >
          <span>
            <span className="text-[15px] font-medium text-fg">More Engineering Builds</span>
            <span className="ml-2 font-mono text-xs text-subtle">{moreBuilds.length} repos</span>
          </span>
          <ChevronDown
            className={`size-4 text-muted transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
            aria-hidden
          />
        </button>
        <AnimatePresence initial={false}>
          {moreOpen && (
            <motion.div
              id="more-builds"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <ul className="divide-y divide-line border-t border-line">
                {moreBuilds.map((b) => (
                  <li
                    key={b.title}
                    className="flex flex-col gap-2 px-5 py-4 transition-colors hover:bg-surface-2 sm:flex-row sm:items-center sm:gap-6 sm:px-6"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={b.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 text-sm font-medium text-fg hover:text-accent"
                        >
                          {b.title}
                          <GithubIcon className="size-3.5 text-subtle transition-colors group-hover:text-accent" />
                        </a>
                        {b.demo && (
                          <a
                            href={b.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 font-mono text-[11px] text-accent hover:underline"
                          >
                            Demo
                            <ArrowUpRight className="size-3" aria-hidden />
                          </a>
                        )}
                      </div>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{b.description}</p>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-1.5 sm:max-w-[45%] sm:justify-end">
                      {b.metric && <span className="font-mono text-[11.5px] text-live">{b.metric}</span>}
                      {b.stack.map((s) => (
                        <span key={s} className="pill">
                          {s}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
                <li>
                  <a
                    href={`${socials.github}?tab=repositories`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-3.5 font-mono text-xs text-muted transition-colors hover:bg-surface-2 hover:text-fg sm:px-6"
                  >
                    Browse all repositories on GitHub →
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
