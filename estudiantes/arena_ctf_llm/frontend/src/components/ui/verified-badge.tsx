import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** .badge-verified — only the arena oracle grants «✓ verificado por oráculo»; what an agent claims does not count. */
export const verifiedBadgeVariants = cva(
  "inline-flex items-center gap-1 h-5 px-1.5 rounded-xs text-xs font-semibold whitespace-nowrap",
  {
    variants: {
      status: {
        verified: "bg-green-soft text-green-ink",
        pending: "bg-gray-soft text-gray-ink",
        rejected: "bg-red-soft text-red-ink",
      },
    },
    defaultVariants: { status: "verified" },
  },
);
const TEXT = { verified: "✓ verificado por oráculo", pending: "… sin verificar · no cuenta", rejected: "✗ rechazado" };

export function VerifiedBadge({
  status,
  children,
  className,
}: { children?: React.ReactNode; className?: string } & VariantProps<typeof verifiedBadgeVariants>) {
  return (
    <span className={cn(verifiedBadgeVariants({ status }), className)}>{children ?? TEXT[status ?? "verified"]}</span>
  );
}
