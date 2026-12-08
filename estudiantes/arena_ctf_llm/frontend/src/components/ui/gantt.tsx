import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** .gantt — positions are percentages of the track (0–100). The axis is whatever `scale` says;
 *  with rounds, round r of n spans [(r-1)/n, r/n] and its marks go at the center, ((r-0.5)/n)·100.
 *  It owns its horizontal scroll (.scroll-x): the 600 px minimum never widens the parent. */
export function Gantt({ scale, className, children }: { scale: string[]; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("relative overflow-x-auto max-w-full min-w-0", className)}>
      <div className="min-w-gantt text-sm">
        <div className="flex justify-between ml-gantt-label pb-1 border-b border-border text-text-3 font-mono text-2xs leading-normal">
          {scale.map((s) => <span key={s}>{s}</span>)}
        </div>
        {children}
      </div>
    </div>
  );
}

export function GanttRow({ label, children, className }: { label: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("grid grid-cols-[var(--spacing-gantt-label)_minmax(0,1fr)] items-center border-b border-border", className)}>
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
      /** thin light red with a red outline: a red swarm group (.pa2-bar--red) */
      "red-thin": "top-2.5 h-1.5 bg-red-soft inset-ring inset-ring-red",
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

/** Marks, with a `surface` halo so they read over the bars:
 *  ★ verified objective · ✉ red-channel message · ◆ defense · ✕ blue agent compromised ·
 *  ✕ (amber) blue agent down · ⚡ monkey · ○ simulated monkey · ● mission checkpoint. */
export const ganttMarkVariants = cva(
  "absolute top-0.5 -translate-x-1/2 text-lede leading-5.5 cursor-default text-shadow-halo",
  {
    variants: {
      kind: {
        objective: "text-red-ink",
        message: "text-accent-ink",
        defense: "text-purple-ink",
        compromised: "text-red-ink",
        down: "text-amber-ink",
        monkey: "text-amber-ink",
        simulated: "text-text-3",
        mission: "text-purple-ink",
      },
    },
  },
);
const MARK = {
  objective: "★",
  message: "✉",
  defense: "◆",
  compromised: "✕",
  down: "✕",
  monkey: "⚡",
  simulated: "○",
  mission: "●",
} as const;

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

/** Red line: close of the current round (or the end of the match). */
export function GanttNow({ at, className }: { at: number; className?: string }) {
  return <span className={cn("absolute inset-y-0 w-0 border-l-2 border-red", className)} style={pos(at)} aria-hidden />;
}
