import * as React from "react";
import { cn } from "@/lib/utils";
import { EventPill, type EventType } from "./pill";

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

/** .log — one event line: time, type, who, message and an optional badge. */
export function LogLine({
  t,
  type,
  failed,
  who,
  children,
  badge,
  className,
}: {
  t: string;
  type: EventType;
  failed?: boolean;
  who: string;
  children: React.ReactNode;
  badge?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2 whitespace-nowrap", className)}>
      <span className="text-text-3">{t}</span>
      <EventPill type={type} failed={failed} />
      <span className="text-accent-ink">{who}</span>
      <span className="text-text">{children}</span>
      {badge}
    </div>
  );
}
