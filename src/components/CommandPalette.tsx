"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Binary,
  Bot,
  Copy,
  CornerDownLeft,
  FileText,
  Hash,
  Layers,
  Mail,
  Search,
  Server,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { navLinks, profile, projects, socials, type ProjectFilter, type Track } from "@/data/portfolio";
import { CodeforcesIcon, GithubIcon, LinkedinIcon } from "./icons";
import { usePortfolio } from "./PortfolioProvider";

type IconLike = LucideIcon | typeof GithubIcon;

interface PaletteItem {
  id: string;
  group: "Navigate" | "Filter Projects" | "System Design" | "Actions" | "Profiles";
  label: string;
  hint?: string;
  icon: IconLike;
  keywords?: string;
  run: () => void;
}

const TRACK_HINT: Record<Track, string> = {
  backend: "Software / Backend",
  ai: "AI / Backend",
  systems: "C++ Systems",
};

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

const openExternal = (href: string) => window.open(href, "_blank", "noopener,noreferrer");

function CommandPaletteDialog({
  items,
  onClose,
}: {
  items: PaletteItem[];
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const terms = q.split(/\s+/);
    return items.filter((it) => {
      const hay = `${it.label} ${it.group} ${it.hint ?? ""} ${it.keywords ?? ""}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [items, query]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const execute = (item: PaletteItem | undefined) => {
    if (!item) return;
    onClose();
    setTimeout(item.run, 60);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "Tab") {
      e.preventDefault();
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-start justify-center px-3 pt-[12vh] sm:px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.12 }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        initial={{ opacity: 0, y: -8, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -6, scale: 0.985 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-xl overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[var(--shadow-pop)]"
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="size-4 shrink-0 text-subtle" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Jump to a section, project, or profile…"
            className="h-12 w-full bg-transparent text-[15px] text-fg placeholder:text-subtle focus:outline-none"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[active] ? `opt-${results[active].id}` : undefined}
            aria-label="Search commands"
          />
          <kbd className="kbd shrink-0">ESC</kbd>
        </div>

        <div ref={listRef} id="palette-list" role="listbox" className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
          {results.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-subtle">No results for “{query}”.</p>
          )}
          {results.map((item, i) => {
            const showGroup = i === 0 || results[i - 1]?.group !== item.group;
            const Icon = item.icon;
            const selected = i === active;
            return (
              <div key={item.id}>
                {showGroup && (
                  <p className="px-3 pt-3 pb-1.5 font-mono text-[10.5px] tracking-[0.14em] text-subtle uppercase">
                    {item.group}
                  </p>
                )}
                <button
                  type="button"
                  id={`opt-${item.id}`}
                  role="option"
                  aria-selected={selected}
                  data-index={i}
                  onMouseMove={() => setActive(i)}
                  onClick={() => execute(item)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    selected ? "bg-white/[0.06] text-fg" : "text-muted"
                  }`}
                >
                  <Icon className={`size-4 shrink-0 ${selected ? "text-accent" : "text-subtle"}`} />
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.hint && (
                    <span className="hidden truncate font-mono text-[11px] text-subtle sm:inline">{item.hint}</span>
                  )}
                  {selected && <CornerDownLeft className="size-3.5 shrink-0 text-subtle" aria-hidden />}
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[10.5px] text-subtle">
          <span className="flex items-center gap-1.5">
            <kbd className="kbd">↑</kbd>
            <kbd className="kbd">↓</kbd> navigate
            <kbd className="kbd ml-2">↵</kbd> select
          </span>
          <span>{profile.handle}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function CommandPalette() {
  const { paletteOpen, setPaletteOpen, setFilter, openProject, copyEmail } = usePortfolio();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setPaletteOpen]);

  const close = useCallback(() => setPaletteOpen(false), [setPaletteOpen]);

  const items = useMemo<PaletteItem[]>(() => {
    const filterTo = (f: ProjectFilter) => () => {
      setFilter(f);
      scrollTo("projects");
    };
    return [
      ...navLinks.map<PaletteItem>((l) => ({
        id: `nav-${l.id}`,
        group: "Navigate",
        label: l.label,
        hint: `#${l.id}`,
        icon: Hash,
        keywords: l.id === "experience" ? "open source openvino debian acm" : undefined,
        run: () => scrollTo(l.id),
      })),
      { id: "nav-edu", group: "Navigate", label: "Education", hint: "#education", icon: Hash, run: () => scrollTo("education") },
      { id: "f-all", group: "Filter Projects", label: "All projects", icon: Layers, run: filterTo("all") },
      {
        id: "f-backend",
        group: "Filter Projects",
        label: "Software & Backend",
        icon: Server,
        keywords: "secret santa railguard node express react aws postgres",
        run: filterTo("backend"),
      },
      { id: "f-ai", group: "Filter Projects", label: "AI & Agentic", icon: Bot, keywords: "graphrag llm agent python", run: filterTo("ai") },
      { id: "f-sys", group: "Filter Projects", label: "C++ Systems", icon: Binary, keywords: "cpp c++ lock-free latency compiler lsm", run: filterTo("systems") },
      ...projects
        .filter((p) => p.visible)
        .map<PaletteItem>((p) => ({
          id: `p-${p.id}`,
          group: "System Design",
          label: p.title,
          hint: TRACK_HINT[p.track],
          icon: ArrowRight,
          keywords: p.stack.join(" "),
          run: () => openProject(p.id),
        })),
      { id: "a-copy", group: "Actions", label: "Copy email", hint: profile.email, icon: Copy, run: () => void copyEmail() },
      { id: "a-mail", group: "Actions", label: "Send email", icon: Mail, run: () => (window.location.href = `mailto:${profile.email}`) },
      { id: "a-resume", group: "Actions", label: "Open resume (PDF)", icon: FileText, run: () => openExternal(profile.resume) },
      { id: "s-gh", group: "Profiles", label: "GitHub", hint: "KAILASH-SOU", icon: GithubIcon, run: () => openExternal(socials.github) },
      { id: "s-li", group: "Profiles", label: "LinkedIn", icon: LinkedinIcon, run: () => openExternal(socials.linkedin) },
      { id: "s-lc", group: "Profiles", label: "LeetCode", hint: "Kailash_Choudhari", icon: Trophy, run: () => openExternal(socials.leetcode) },
      { id: "s-cf", group: "Profiles", label: "Codeforces", hint: "Specialist · 1453", icon: CodeforcesIcon, run: () => openExternal(socials.codeforces) },
      { id: "s-cc", group: "Profiles", label: "CodeChef", hint: "kailash_03", icon: Trophy, run: () => openExternal(socials.codechef) },
    ];
  }, [setFilter, openProject, copyEmail]);

  return (
    <AnimatePresence>
      {paletteOpen && <CommandPaletteDialog items={items} onClose={close} />}
    </AnimatePresence>
  );
}
