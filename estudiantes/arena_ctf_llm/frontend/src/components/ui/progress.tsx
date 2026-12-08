import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const progressBarVariants = cva("h-full rounded-[inherit]", {
  variants: {
    tone: { blue: "bg-accent", green: "bg-green", amber: "bg-amber", red: "bg-red", purple: "bg-purple" },
  },
  defaultVariants: { tone: "blue" },
});

/** .progress — value 0–100. */
export function Progress({
  value,
  label,
  tone,
  className,
}: { value: number; label: string; className?: string } & VariantProps<typeof progressBarVariants>) {
  const v = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={v}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("h-1.5 rounded-full bg-gray-soft overflow-hidden min-w-progress", className)}
    >
      <div className={progressBarVariants({ tone })} style={{ width: `${v}%` }} />
    </div>
  );
}
