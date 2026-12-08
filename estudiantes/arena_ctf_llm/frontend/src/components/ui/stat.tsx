import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** .stat — label, value and delta (up = good, down = bad). */
export const statDeltaVariants = cva("text-sm", {
  variants: { trend: { neutral: "text-text-3", up: "text-green-ink", down: "text-red-ink" } },
  defaultVariants: { trend: "neutral" },
});

export function Stat({
  label,
  value,
  delta,
  trend,
  className,
}: { label: React.ReactNode; value: React.ReactNode; delta?: React.ReactNode; className?: string } & VariantProps<typeof statDeltaVariants>) {
  return (
    <div className={cn("grid gap-0.5 content-start px-3 py-2.5 bg-surface border border-border rounded-lg min-w-0", className)}>
      <span className="text-sm text-text-2">{label}</span>
      <span className="text-h1 font-semibold tabular-nums tracking-tight wrap-anywhere">{value}</span>
      {delta && <span className={statDeltaVariants({ trend })}>{delta}</span>}
    </div>
  );
}
