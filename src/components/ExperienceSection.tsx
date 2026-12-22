import { ArrowUpRight, GitPullRequest, Users } from "lucide-react";
import { leadership, openSource } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-line bg-surface/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
        <SectionHeader
          index="02"
          label="Experience"
          title="Open source & engineering leadership"
          description="Upstream contributions in production C++ and Linux ecosystems alongside campus engineering mentorship."
        />

        {/* Open Source Contributions */}
        <div className="grid gap-4 md:grid-cols-2">
          {openSource.map((item) => (
            <article key={item.project} className="card card-hover flex flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/[0.07]">
                    <GitPullRequest className="size-4 text-accent" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[17px] leading-snug font-semibold tracking-tight text-fg">
                      {item.project}
                    </h3>
                    <p className="font-mono text-xs text-subtle">{item.org}</p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center rounded-md border border-live/25 bg-live/[0.06] px-2 py-0.5 font-mono text-[10.5px] text-live">
                  {item.period}
                </span>
              </div>

              <p className="mt-3 font-mono text-[11.5px] text-accent">{item.role}</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{item.summary}</p>

              <ul className="mt-3.5 space-y-2">
                {item.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-[13.5px] leading-relaxed text-muted">
                    <span className="mt-[8px] size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-5">
                <ul className="mb-4 flex flex-wrap gap-1.5" aria-label="Contribution areas">
                  {item.tags.map((t) => (
                    <li key={t} className="pill">
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="border-t border-line pt-3.5">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost h-8 px-2.5 text-[13px]"
                  >
                    {item.linkLabel}
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Positions of Responsibility */}
        <div className="card mt-4 p-5 sm:p-6">
          <p className="flex items-center gap-2 text-sm font-medium text-fg">
            <Users className="size-4 text-accent" aria-hidden />
            Positions of responsibility
          </p>
          <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
            {leadership.map((l) => (
              <li key={l.organization} className="bg-surface p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-[15px] font-semibold text-fg">
                    {l.role} <span className="font-normal text-subtle">· {l.organization}</span>
                  </p>
                  <span className="font-mono text-[11px] text-subtle">{l.period}</span>
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{l.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
