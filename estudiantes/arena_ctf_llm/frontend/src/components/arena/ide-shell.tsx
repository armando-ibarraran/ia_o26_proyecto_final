import * as React from "react";
import { cn } from "@/lib/utils";

/** .canvas — dotted editor background. */
export function Canvas({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("grid gap-3 content-start p-4 min-w-0 bg-canvas-dots", className)} {...props} />;
}

/** .frame + .pa-shell — rail 48 · list 230 · canvas (+ console) · inspector 280.
 *  ≤1100 px the inspector drops below; ≤760 px everything stacks in the order
 *  rail, canvas, list, inspector. */
export function IdeShell({
  topbar,
  rail,
  list,
  console: consolePanel,
  inspector,
  children,
  className,
}: {
  topbar?: React.ReactNode;
  rail: React.ReactNode;
  list: React.ReactNode;
  console?: React.ReactNode;
  inspector?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("bg-surface border border-border-strong rounded-xl shadow-card overflow-hidden min-w-0", className)}>
      {topbar}
      <div
        className={cn(
          "grid min-w-0",
          "grid-cols-[var(--spacing-rail)_var(--spacing-list)_minmax(0,1fr)_var(--spacing-inspector)]",
          "max-lg:grid-cols-[var(--spacing-rail)_var(--spacing-list-md)_minmax(0,1fr)]",
          "max-md:grid-cols-1",
          // inspector: full row below the canvas at ≤1100 px
          "max-lg:[&>aside:last-child]:col-span-full max-lg:[&>aside:last-child]:border-l-0 max-lg:[&>aside:last-child]:border-t max-md:[&>aside:last-child]:col-auto",
          // ≤760 px: the canvas goes before the list, the inspector last
          "max-md:[&>:nth-child(2)]:order-2 max-md:[&>aside:last-child]:order-3",
        )}
      >
        {rail}
        {list}
        <div className="flex flex-col min-w-0 [&>:first-child]:flex-1 max-md:order-1">
          {children}
          {consolePanel}
        </div>
        {inspector}
      </div>
    </div>
  );
}
