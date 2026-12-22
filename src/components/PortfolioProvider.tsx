"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { profile, type ProjectFilter } from "@/data/portfolio";

interface PortfolioState {
  filter: ProjectFilter;
  setFilter: (f: ProjectFilter) => void;
  activeProjectId: string | null;
  openProject: (id: string) => void;
  closeProject: () => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  toast: (message: string) => void;
  copyEmail: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioState | null>(null);

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio must be used inside <PortfolioProvider>");
  return ctx;
}

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for non-secure contexts / older browsers.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<{ id: number; text: string } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toast = useCallback((text: string) => {
    if (timer.current) clearTimeout(timer.current);
    setToastMsg({ id: Date.now(), text });
    timer.current = setTimeout(() => setToastMsg(null), 2200);
  }, []);

  const copyEmail = useCallback(async () => {
    const ok = await writeClipboard(profile.email);
    toast(ok ? "Copied to clipboard" : profile.email);
  }, [toast]);

  const value = useMemo<PortfolioState>(
    () => ({
      filter,
      setFilter,
      activeProjectId,
      openProject: setActiveProjectId,
      closeProject: () => setActiveProjectId(null),
      paletteOpen,
      setPaletteOpen,
      toast,
      copyEmail,
    }),
    [filter, activeProjectId, paletteOpen, toast, copyEmail],
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        role="status"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4"
      >
        <AnimatePresence>
          {toastMsg && (
            <motion.div
              key={toastMsg.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="flex items-center gap-2 rounded-lg border border-line-strong bg-surface-2 px-3.5 py-2 text-sm text-fg shadow-[var(--shadow-pop)]"
            >
              <Check className="size-4 text-live" aria-hidden />
              {toastMsg.text}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PortfolioContext.Provider>
  );
}
