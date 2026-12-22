import { ArrowUpRight, FileText, GraduationCap, Mail } from "lucide-react";
import { education, footer, profile, socials } from "@/data/portfolio";
import { CopyEmailButton } from "./CopyEmailButton";
import { GithubIcon, LinkedinIcon } from "./icons";
import { SectionHeader } from "./SectionHeader";

export function Education() {
  return (
    <section id="education" className="border-t border-line bg-surface/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
        <SectionHeader index="06" label="Education" title="Education" />
        <div className="card overflow-hidden">
          <div className="flex flex-col gap-6 p-5 sm:p-6 md:flex-row md:items-start md:justify-between">
            <div className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-bg">
                <GraduationCap className="size-5 text-accent" aria-hidden />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[17px] font-semibold tracking-tight text-fg">
                    {education.school}
                  </h3>
                  <span className="inline-flex items-center rounded-md border border-accent/25 bg-accent/[0.07] px-2 py-0.5 font-mono text-[10.5px] text-accent">
                    {education.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-fg/80">{education.schoolFull}</p>
                <p className="mt-1 text-[14.5px] text-muted">{education.degree}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Relevant coursework">
                  {education.coursework.map((c) => (
                    <li key={c} className="pill">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <dl className="flex flex-wrap shrink-0 gap-6 font-mono text-sm md:flex-col md:gap-3 md:text-right">
              <div>
                <dt className="text-[10.5px] tracking-[0.14em] text-subtle uppercase">Period</dt>
                <dd className="mt-0.5 text-fg">{education.period}</dd>
              </div>
              <div>
                <dt className="text-[10.5px] tracking-[0.14em] text-subtle uppercase">CSE Minor CGPA</dt>
                <dd className="mt-0.5 text-live">{education.minorCgpa}</dd>
              </div>
              <div>
                <dt className="text-[10.5px] tracking-[0.14em] text-subtle uppercase">EEE Major CGPA</dt>
                <dd className="mt-0.5 text-fg">{education.majorCgpa}</dd>
              </div>
            </dl>
          </div>
          <div className="flex flex-col gap-1 border-t border-line bg-bg/40 px-5 py-3.5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <span className="text-muted">{education.highSchool.board}</span>
            <span className="font-mono text-fg/85">{education.highSchool.scores}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-line">
      <div aria-hidden className="spotlight absolute inset-0 -z-10 rotate-180" />
      <div className="mx-auto max-w-6xl px-4 pt-20 pb-10 sm:px-6">
        <p className="section-index">
          07 <span className="text-subtle">{"//"}</span> Contact
        </p>
        <h2 className="mt-4 max-w-3xl text-2xl leading-tight font-semibold tracking-tight text-balance text-fg sm:text-3xl">
          {footer.cta} <span className="text-accent">{footer.ctaTail}</span>
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-primary h-10 px-4">
            <Mail className="size-4" aria-hidden />
            {profile.email}
          </a>
          <CopyEmailButton className="btn btn-secondary h-10 px-3.5" />
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-secondary h-10 px-3.5">
            <FileText className="size-4" aria-hidden />
            Resume
          </a>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-subtle">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <div className="flex items-center gap-1">
            <a href={socials.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost h-8 px-2.5 text-xs">
              <GithubIcon className="size-3.5" />
              GitHub
            </a>
            <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost h-8 px-2.5 text-xs">
              <LinkedinIcon className="size-3.5" />
              LinkedIn
            </a>
            <a href="#top" className="btn btn-ghost h-8 px-2.5 text-xs">
              Top
              <ArrowUpRight className="size-3.5 -rotate-45" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
