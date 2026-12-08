import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** .input — single line, or multiline (textarea, mono). */
export const inputVariants = cva(
  "w-full min-w-0 border border-border-control rounded-ctl bg-surface text-text text-ui placeholder:text-text-3",
  {
    variants: {
      multiline: {
        false: "h-7 px-2 max-md:min-h-11",
        true: "h-auto min-h-16 px-2 py-1.5 resize-y font-mono text-sm leading-normal",
      },
    },
    defaultVariants: { multiline: false },
  },
);

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(inputVariants({ multiline: false }), className)} {...props} />;
}

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea className={cn(inputVariants({ multiline: true }), className)} {...props} />;
}

/** .field — label + control + optional hint. */
export function Field({
  label,
  htmlFor,
  hint,
  className,
  children,
}: { label: React.ReactNode; htmlFor: string; hint?: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("grid gap-1 min-w-0", className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-text-2">{label}</label>
      {children}
      {hint && <span className="text-xs text-text-3">{hint}</span>}
    </div>
  );
}
