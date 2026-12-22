import { ArrowDown, Download, GraduationCap } from "lucide-react";
import { education, heroMetrics, profile } from "@/data/portfolio";
import { CopyEmailButton } from "./CopyEmailButton";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-line">
      {/* Background: hairline grid + cyan spotlight (pure CSS, no JS) */}
      <div aria-hidden className="bg-grid mask-fade absolute inset-0 -z-10" />
      <div aria-hidden className="spotlight absolute inset-0 -z-10" />

      <div className="mx-auto max-w-6xl px-4 pt-16 pb-14 sm:px-6 sm:pt-24 md:pb-20">
        <div className="flex flex-wrap items-center gap-2">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-[11px] text-muted">
            <span className="text-accent">{profile.name}</span>
            <span className="text-line-strong">/</span>
            Backend · AI · Systems Engineer
          </p>
          <a
            href="#education"
            className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/[0.06] px-3 py-1 font-mono text-[11px] text-fg/90 transition-colors hover:border-accent/40"
          >
            <GraduationCap className="size-3.5 text-accent" aria-hidden />
            {education.school}
            <span className="text-line-strong">·</span>
            <span className="text-accent">{education.status}</span>
          </a>
        </div>

        <h1 className="mt-6 max-w-4xl text-[2.1rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-fg sm:text-5xl md:text-6xl">
          Building Scalable <span className="text-accent">Backends</span>, Production{" "}
          <span className="text-accent">AI</span> & Low-Latency{" "}
          <span className="text-accent">Systems</span>.
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-muted sm:text-lg">
          {profile.subheadline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn btn-secondary h-10 px-4">
            View Selected Work
            <ArrowDown className="size-4" aria-hidden />
          </a>
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary h-10 px-4">
            <Download className="size-4" aria-hidden />
            Download Resume
          </a>
          <CopyEmailButton className="btn btn-ghost h-10 px-3" />
        </div>

        {/* Proof-of-work strip */}
        <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {heroMetrics.map((m) => (
            <li key={m.label} className="bg-surface p-5 transition-colors hover:bg-surface-2">
              <p className="font-mono text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                {m.value}
                {"suffix" in m && m.suffix && (
                  <span className="ml-1.5 text-sm font-normal text-subtle">{m.suffix}</span>
                )}
              </p>
              <p className="mt-2 text-sm font-medium text-fg/90">{m.label}</p>
              <p className="mt-1 text-[13px] leading-snug text-subtle">{m.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
