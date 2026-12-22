import { ArrowUpRight, Award, Medal, Trophy } from "lucide-react";
import { achievements, contestRankings, cpProfiles } from "@/data/portfolio";
import { CodeforcesIcon } from "./icons";
import { SectionHeader } from "./SectionHeader";

export function ProofSection() {
  return (
    <section id="achievements" className="border-t border-line bg-surface/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
        <SectionHeader
          index="04"
          label="Achievements"
          title="Competitive programming & recognition"
          description="1,000+ algorithmic problems solved, top national contest finishes, and verified profiles."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {/* Verified CP profiles */}
          {cpProfiles.map((p) => (
            <a
              key={p.platform}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover group flex flex-col p-5"
              aria-label={`${p.platform} profile: ${p.handle}`}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-medium text-fg">
                  {p.platform === "Codeforces" ? (
                    <CodeforcesIcon className="size-4 text-accent" />
                  ) : (
                    <Trophy className="size-4 text-accent" aria-hidden />
                  )}
                  {p.platform}
                </span>
                <ArrowUpRight
                  className="size-4 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                  aria-hidden
                />
              </div>
              <p className="mt-6 font-mono text-[15px] text-fg">@{p.handle}</p>
              <p className="mt-1 font-mono text-xs text-live">{p.badge}</p>
            </a>
          ))}

          {/* Contest rankings */}
          <div className="card p-5 md:col-span-3">
            <p className="flex items-center gap-2 text-sm font-medium text-fg">
              <Medal className="size-4 text-accent" aria-hidden />
              Notable contest rankings
            </p>
            <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
              {contestRankings.map((c) => (
                <li key={c.event} className="bg-surface p-4">
                  <p className="font-mono text-xl font-semibold text-live">{c.rank}</p>
                  <p className="mt-1.5 text-sm font-medium text-fg/90">{c.event}</p>
                  <p className="mt-0.5 font-mono text-xs text-subtle">{c.pool}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic, hiring & case study highlights */}
          <div className="card p-5 md:col-span-3">
            <p className="flex items-center gap-2 text-sm font-medium text-fg">
              <Award className="size-4 text-accent" aria-hidden />
              Academic, hiring & competition highlights
            </p>
            <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {achievements.map((a) => (
                <li key={a.title} className="bg-surface p-4">
                  <p className="font-mono text-lg font-semibold text-fg">{a.result}</p>
                  <p className="mt-1.5 text-sm font-medium text-fg/90">{a.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-subtle">{a.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
