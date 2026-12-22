import type { ReactNode } from "react";

export function SectionHeader({
  index,
  label,
  title,
  description,
  children,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="section-index">
          {index} <span className="text-subtle">{"//"}</span> {label}
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{title}</h2>
        {description && <p className="mt-2 text-[15px] leading-relaxed text-muted">{description}</p>}
      </div>
      {children}
    </div>
  );
}
