"use client";

import { estimateDisclaimer } from "@/lib/site";

type ResultCardProps = {
  title: string;
  description: string;
  tone?: "positive" | "warning" | "neutral";
  badgeLabel?: string;
  children?: React.ReactNode;
};

const badgeStyles = {
  positive: "bg-good-soft text-good",
  warning: "bg-warn-soft text-warn",
  neutral: "bg-accent-soft text-accent-dark",
};

export function ResultCard({
  title,
  description,
  tone = "neutral",
  badgeLabel = "Estimate",
  children,
}: ResultCardProps) {
  return (
    <section
      aria-live="polite"
      className="form-card min-w-0 p-5 sm:p-6"
    >
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-semibold text-muted">Estimate result</p>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold transition-colors duration-200 ${badgeStyles[tone]}`}
          >
            {badgeLabel}
          </span>
        </div>
        <h2 className="mt-3 text-2xl font-bold text-ink">
          {title}
        </h2>
        <p className="mt-2 leading-7 text-ink-2">{description}</p>
      </div>
      {children ? <div className="mt-5">{children}</div> : null}
      <p className="mt-5 border-t border-rule pt-4 text-xs leading-6 text-muted">
        {estimateDisclaimer}
      </p>
    </section>
  );
}
