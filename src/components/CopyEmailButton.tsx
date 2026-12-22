"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { usePortfolio } from "./PortfolioProvider";

export function CopyEmailButton({
  className = "btn btn-secondary",
  label = "Copy Email",
}: {
  className?: string;
  label?: string;
}) {
  const { copyEmail } = usePortfolio();
  const [done, setDone] = useState(false);

  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        await copyEmail();
        setDone(true);
        setTimeout(() => setDone(false), 1800);
      }}
      aria-label="Copy email address to clipboard"
    >
      {done ? (
        <Check className="size-4 text-live" aria-hidden />
      ) : (
        <Copy className="size-4" aria-hidden />
      )}
      {label}
    </button>
  );
}
