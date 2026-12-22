"use client";

import { Command, FileText, Search } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";

export function Navbar() {
  const { setPaletteOpen } = usePortfolio();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/75 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/60">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        {/* Left — monogram + status */}
        <a href="#top" className="group flex min-w-0 items-center gap-3" aria-label="Back to top">
          <span className="font-mono text-sm font-medium tracking-tight text-fg">
            {profile.handle}
          </span>
          <span className="hidden items-center gap-1.5 rounded-full border border-live/20 bg-live/[0.06] px-2 py-0.5 whitespace-nowrap sm:inline-flex md:hidden xl:inline-flex">
            <span className="relative flex size-1.5 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-live opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-1.5 rounded-full bg-live" />
            </span>
            <span className="font-mono text-[10.5px] text-live">{profile.status}</span>
          </span>
        </a>

        {/* Center — anchors */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="rounded-md px-2.5 py-1.5 text-sm whitespace-nowrap text-muted transition-colors hover:bg-white/[0.04] hover:text-fg lg:px-3"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right — palette + resume */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="btn btn-ghost hidden h-8 border border-line px-2.5 text-xs sm:inline-flex"
            aria-label="Open command palette"
            aria-keyshortcuts="Meta+K Control+K"
          >
            <Search className="size-3.5" aria-hidden />
            <span className="hidden lg:inline">Search</span>
            <span className="flex items-center gap-0.5">
              <kbd className="kbd">
                <Command className="size-2.5" aria-hidden />
              </kbd>
              <kbd className="kbd">K</kbd>
            </span>
          </button>
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="btn btn-ghost size-9 px-0 sm:hidden"
            aria-label="Open command palette"
          >
            <Search className="size-4" aria-hidden />
          </button>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary h-8 px-3 text-xs"
          >
            <FileText className="size-3.5" aria-hidden />
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
