"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { projects } from "@/data/portfolio";
import { ArchitectureFlow } from "./ArchitectureFlow";
import { GithubIcon } from "./icons";
import { usePortfolio } from "./PortfolioProvider";
import { CategoryBadge, MetricPill } from "./ProjectCard";

/** Slide-over drawer showing a project's system design. */
export function ArchitectureModal() {
  const { activeProjectId, closeProject } = usePortfolio();
  const project = projects.find((p) => p.id === activeProjectId) ?? null;
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    restoreFocus.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => closeRef.current?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProject();
      // Minimal focus trap
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      restoreFocus.current?.focus?.();
    };
  }, [project, closeProject]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="drawer"
          className="fixed inset-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" onClick={closeProject} aria-hidden />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="design-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col border-l border-line-strong bg-surface shadow-[var(--shadow-pop)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] tracking-[0.16em] text-accent uppercase">
                  System Design
                </p>
                <h2 id="design-title" className="mt-1.5 text-lg font-semibold tracking-tight text-fg sm:text-xl">
                  {project.title}
                </h2>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <CategoryBadge track={project.track} />
                  {project.stack.slice(0, 5).map((s) => (
                    <span key={s} className="pill">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={closeProject}
                className="btn btn-ghost size-9 shrink-0 px-0"
                aria-label="Close system design"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-8 overflow-y-auto px-5 py-6 sm:px-7">
              <MetricPill metric={project.metric} />

              <section>
                <h3 className="font-mono text-xs tracking-[0.14em] text-subtle uppercase">
                  01 — Problem & Constraints
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-fg/90">{project.design.problem}</p>
                <ul className="mt-4 space-y-2">
                  {project.design.constraints.map((c) => (
                    <li key={c} className="flex gap-2.5 text-[14px] leading-relaxed text-muted">
                      <span className="mt-[9px] size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                      {c}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="mb-3 font-mono text-xs tracking-[0.14em] text-subtle uppercase">
                  02 — Architecture Flow
                </h3>
                <ArchitectureFlow flow={project.design.flow} />
              </section>

              <section>
                <h3 className="font-mono text-xs tracking-[0.14em] text-subtle uppercase">
                  03 — Key Engineering Trade-offs
                </h3>
                <ol className="mt-3 space-y-3">
                  {project.design.tradeoffs.map((t, i) => (
                    <li key={t.decision} className="rounded-lg border border-line bg-bg/50 p-4">
                      <p className="flex gap-2.5 text-[14.5px] font-medium text-fg">
                        <span className="font-mono text-accent">{i + 1}.</span>
                        {t.decision}
                      </p>
                      <p className="mt-1.5 pl-6 text-[13.5px] leading-relaxed text-muted">{t.why}</p>
                    </li>
                  ))}
                </ol>
              </section>
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center gap-2 border-t border-line px-5 py-3.5 sm:px-7">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary h-9">
                  <GithubIcon className="size-4" />
                  View Source
                </a>
              )}
              {project.demo && (
                <a href={project.demo.href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary h-9">
                  <ArrowUpRight className="size-4" aria-hidden />
                  {project.demo.label}
                </a>
              )}
              <span className="ml-auto hidden font-mono text-[11px] text-subtle sm:inline">
                <kbd className="kbd">ESC</kbd> to close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
