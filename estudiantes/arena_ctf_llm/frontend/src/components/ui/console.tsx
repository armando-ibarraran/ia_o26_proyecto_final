import * as React from "react";
import { cn } from "@/lib/utils";
import { EventPill, Pill, type EventType } from "./pill";
import { AsiPill, type AsiCode } from "./asi-pill";

/** .console — tabbed head (use <TabsList bare>) + mono body. */
export function Console({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("bg-surface border-t border-border min-w-0", className)} {...props} />;
}

export function ConsoleHead({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-wrap items-center justify-between gap-2 px-2 border-b border-border min-w-0", className)}
      {...props}
    />
  );
}

export function ConsoleBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("px-2.5 py-1.5 max-h-60 overflow-auto font-mono text-sm leading-console", className)}
      {...props}
    />
  );
}

/** .log.log--wrap — one event line. The badges (type, ASI, verification, «simulado») go before
 *  who and the message, and the message wraps. `simulated` = a leashed monkey: no effect. */
export function LogLine({
  t,
  type,
  asi,
  badge,
  simulated = false,
  who,
  children,
  className,
}: {
  t: string;
  type: EventType;
  asi?: AsiCode;
  badge?: React.ReactNode;
  simulated?: boolean;
  who: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-0.5", className)}>
      <span className="text-text-3 whitespace-nowrap">{t}</span>
      <EventPill type={type} />
      {asi && <AsiPill code={asi} status={simulated ? "sim" : "finding"} />}
      {badge}
      {simulated && <Pill>simulado · sin efecto</Pill>}
      <span className="text-accent-ink whitespace-nowrap">{who}</span>
      <span className={cn("flex-[1_1_var(--spacing-wrap-cell)] min-w-0 wrap-break-word", simulated ? "text-text-2" : "text-text")}>
        {children}
      </span>
    </div>
  );
}
