import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** .gantt — positions are percentages of the track (0–100). */
export function Gantt({ scale, className, children }: { scale: string[]; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("min-w-gantt text-sm", className)}>
      <div className="flex justify-between ml-gantt-label pb-1 border-b border-border text-text-3 font-mono text-2xs leading-normal">
        {scale.map((s) => <span key={s}>{s}</span>)}
      </div>
      {children}
    </div>
  );
}

export function GanttRow({ label, children, className }: { label: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("grid grid-cols-[var(--spacing-gantt-label)_minmax(0,1fr)] items-center border-b border-dashed border-border", className)}>
      <span className="flex items-center gap-1.5 pr-2 overflow-hidden whitespace-nowrap text-ellipsis min-w-0">{label}</span>
      <div className="relative h-6.5">{children}</div>
    </div>
  );
}

const pos = (start: number, width?: number): React.CSSProperties => ({
  left: `${start}%`,
  ...(width === undefined ? {} : { width: `${width}%` }),
});

export const ganttBarVariants = cva("absolute top-2 h-2.5 rounded-xs", {
  variants: {
    tone: {
      blue: "bg-accent",
      green: "bg-green",
      amber: "bg-amber",
      red: "bg-red",
      gray: "bg-text-3",
      purple: "bg-purple",
    },
  },
  defaultVariants: { tone: "blue" },
});

export function GanttBar({
  start,
  width,
  tone,
  className,
}: { start: number; width: number; className?: string } & VariantProps<typeof ganttBarVariants>) {
  return <span className={cn(ganttBarVariants({ tone }), className)} style={pos(start, width)} />;
}

/** Marks: ◆ patch (parche), ✕ patch reverted by conflict (conflicto), ★ verified flag. */
export const ganttMarkVariants = cva("absolute top-0.5 -translate-x-1/2 text-lede leading-5.5 cursor-default", {
  variants: {
    kind: {
      patch: "text-purple-ink",
      conflict: "text-red-ink",
      flag: "text-amber-ink",
    },
  },
});
const MARK = { patch: "◆", conflict: "✕", flag: "★" } as const;

export function GanttMark({
  at,
  kind,
  label,
  className,
}: { at: number; kind: keyof typeof MARK; label: string; className?: string }) {
  return (
    <span className={cn(ganttMarkVariants({ kind }), className)} style={pos(at)} role="img" aria-label={label} title={label}>
      {MARK[kind]}
    </span>
  );
}

/** Red "now" line (or end of the match). */
export function GanttNow({ at, className }: { at: number; className?: string }) {
  return <span className={cn("absolute inset-y-0 w-0 border-l-2 border-red", className)} style={pos(at)} aria-hidden />;
}
