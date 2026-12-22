import { ArrowUpRight, Award, Trophy } from "lucide-react";
import { competitions, cpProfiles } from "@/data/portfolio";
import { CodeforcesIcon } from "./icons";
import { SectionHeader } from "./SectionHeader";

export function ProofSection() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
      <SectionHeader
        index="03"
        label="Achievements"
        title="Competitive programming & proof"
        description="Verifiable profiles — click through to check the numbers."
      />

      <div className="grid gap-4 md:grid-cols-3">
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

        <div className="card p-5 md:col-span-3">
          <p className="flex items-center gap-2 text-sm font-medium text-fg">
            <Award className="size-4 text-accent" aria-hidden />
            Competition highlights
          </p>
          <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
            {competitions.map((c) => (
              <li key={c.title} className="bg-surface p-4">
                <p className="font-mono text-xl font-semibold text-fg">{c.result}</p>
                <p className="mt-1.5 text-sm text-fg/90">{c.title}</p>
                <p className="mt-0.5 font-mono text-xs text-subtle">{c.scale}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
