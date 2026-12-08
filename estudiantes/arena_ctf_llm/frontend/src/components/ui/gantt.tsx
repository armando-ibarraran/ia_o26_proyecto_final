import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** .gantt — timeline in seconds (or turns in the help desk). Positions are percentages of the
 *  track (0–100): `at = t / max · 100`. `spread="around"` centers the scale labels (one per turn).
 *  It owns its horizontal scroll: the 600 px minimum never widens the parent. */
export function Gantt({
  scale,
  spread = "between",
  className,
  children,
}: { scale: string[]; spread?: "between" | "around"; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("relative overflow-x-auto max-w-full min-w-0", className)}>
      <div className="min-w-gantt text-sm">
        <div
          className={cn(
            "flex ml-gantt-label pb-1 border-b border-border text-text-3 font-mono text-2xs leading-normal",
            spread === "around" ? "justify-around" : "justify-between",
          )}
        >
          {scale.map((s, i) => <span key={i}>{s}</span>)}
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
  variants: { tone: { blue: "bg-accent", gray: "bg-text-3", purple: "bg-purple" } },
  defaultVariants: { tone: "blue" },
});

/** A span: a round of the referee (gray / purple alternating) or an investigation (purple). */
export function GanttBar({
  start,
  width,
  tone,
  className,
}: { start: number; width: number; className?: string } & VariantProps<typeof ganttBarVariants>) {
  return <span aria-hidden className={cn(ganttBarVariants({ tone }), className)} style={pos(start, width)} />;
}

/** A mark with a `surface` halo so it reads over the bars. `future` dims it (after the player's
 *  cursor) and `current` outlines it (the event open in the inspector). With `onClick` it is a
 *  real button (Enter and Space work); `label` is its accessible name and title. */
export const ganttMarkVariants = cva(
  "absolute top-0.5 -translate-x-1/2 p-0 border-0 bg-transparent text-lede leading-5.5 text-shadow-halo",
  {
    variants: {
      tone: {
        flag: "text-amber-ink",
        hit: "text-red-ink",
        def: "text-purple-ink",
        sim: "text-text-3",
        msg: "text-accent-ink",
        ok: "text-green-ink",
        err: "text-red-ink",
        ref: "text-text-2",
      },
      future: { true: "opacity-25", false: "" },
      current: { true: "outline-2 outline-accent outline-offset-1 rounded-xs", false: "" },
    },
    defaultVariants: { tone: "msg", future: false, current: false },
  },
);
export type GanttMarkTone = NonNullable<VariantProps<typeof ganttMarkVariants>["tone"]>;

export function GanttMark({
  at,
  symbol,
  tone,
  label,
  future,
  current,
  onClick,
  className,
}: {
  at: number;
  symbol: string;
  label: string;
  onClick?: () => void;
  className?: string;
} & VariantProps<typeof ganttMarkVariants>) {
  const cls = cn(ganttMarkVariants({ tone, future, current }), onClick ? "cursor-pointer" : "cursor-default", className);
  if (onClick)
    return (
      <button type="button" className={cls} style={pos(at)} aria-label={label} title={label} onClick={onClick}>
        {symbol}
      </button>
    );
  return <span className={cls} style={pos(at)} role="img" aria-label={label} title={label}>{symbol}</span>;
}

/** .v3-cur — the player's position t: a 2 px accent line across the row. */
export function GanttCursor({ at, className }: { at: number; className?: string }) {
  return <span aria-hidden className={cn("absolute inset-y-0 w-0.5 -ml-px bg-accent pointer-events-none", className)} style={pos(at)} />;
}
