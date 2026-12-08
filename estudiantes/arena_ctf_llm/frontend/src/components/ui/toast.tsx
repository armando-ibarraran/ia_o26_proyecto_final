import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Check, CircleAlert, SquareTerminal } from "lucide-react";
import { cn } from "@/lib/utils";

/** .toast — left border by tone: ok (green), err (red), info (accent). */
export const toastVariants = cva(
  "flex items-start gap-2.5 max-w-toast px-3 py-2.5 bg-surface border border-border border-l-3 rounded-lg shadow-card",
  {
    variants: { tone: { ok: "border-l-green", err: "border-l-red", info: "border-l-accent" } },
    defaultVariants: { tone: "ok" },
  },
);
const ICON = { ok: Check, err: CircleAlert, info: SquareTerminal };

export function Toast({
  tone,
  title,
  children,
  icon,
  className,
}: { title: React.ReactNode; children?: React.ReactNode; icon?: React.ReactNode; className?: string } & VariantProps<typeof toastVariants>) {
  const Icon = ICON[tone ?? "ok"];
  return (
    <div role="status" className={cn(toastVariants({ tone }), className)}>
      {icon ?? <Icon aria-hidden className="size-4 flex-none" />}
      <div>
        <div className="font-semibold">{title}</div>
        {children && <div className="text-sm text-text-2">{children}</div>}
      </div>
    </div>
  );
}
