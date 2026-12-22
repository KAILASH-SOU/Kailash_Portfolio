"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Network } from "lucide-react";
import type { Project, Track } from "@/data/portfolio";
import { GithubIcon } from "./icons";
import { usePortfolio } from "./PortfolioProvider";

const TRACK_META: Record<Track, { label: string; style: string }> = {
  backend: {
    label: "Software / Backend",
    style: "border-live/25 bg-live/[0.07] text-live",
  },
  ai: {
    label: "AI / Backend",
    style: "border-accent/25 bg-accent/[0.07] text-accent",
  },
  systems: {
    label: "C++ Systems",
    style: "border-line-strong bg-white/[0.04] text-fg/85",
  },
};

export function CategoryBadge({ track }: { track: Track }) {
  const { label, style } = TRACK_META[track];
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-md border px-1.5 py-0.5 font-mono text-[10.5px] leading-4 tracking-wide ${style}`}
    >
      {label}
    </span>
  );
}

export function MetricPill({ metric }: { metric: string }) {
  const parts = metric.split("|").map((s) => s.trim());
  return (
    <p className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-md border border-live/20 bg-live/[0.06] px-2.5 py-1 font-mono text-[11.5px] leading-5 text-live">
      {parts.map((p, i) => (
        <span key={p} className="inline-flex items-center gap-2">
          {i > 0 && <span className="text-live/40" aria-hidden>|</span>}
          {p}
        </span>
      ))}
    </p>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { openProject } = usePortfolio();

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="card card-hover group relative flex flex-col p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-[17px] leading-snug font-semibold tracking-tight text-fg">{project.title}</h3>
        <CategoryBadge track={project.track} />
      </div>

      <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{project.problem}</p>

      <div className="mt-4">
        <MetricPill metric={project.metric} />
      </div>

      <ul className="mt-4 mb-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {project.stack.slice(0, 5).map((t) => (
          <li key={t} className="pill">
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-1 border-t border-line pt-4">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost h-8 px-2.5 text-[13px]"
            aria-label={`${project.title} — GitHub repository`}
          >
            <GithubIcon className="size-3.5" />
            GitHub Repo
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost h-8 px-2.5 text-[13px]"
            aria-label={`${project.title} — ${project.demo.label}`}
          >
            <ArrowUpRight className="size-3.5" aria-hidden />
            {project.demo.label}
          </a>
        )}
        <button
          type="button"
          onClick={() => openProject(project.id)}
          className="btn ml-auto h-8 border border-line-strong bg-bg px-2.5 text-[13px] text-fg hover:border-accent/50 hover:text-accent"
          aria-haspopup="dialog"
        >
          <Network className="size-3.5" aria-hidden />
          System Design
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
        </button>
      </div>
    </motion.article>
  );
}
