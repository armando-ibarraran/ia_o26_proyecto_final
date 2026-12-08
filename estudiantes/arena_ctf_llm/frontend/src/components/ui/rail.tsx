import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** .rail — vertical icon bar; becomes a row below 760 px. */
export function Rail({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      className={cn(
        "flex flex-col items-center gap-1 px-1.5 py-2 bg-surface border-r border-border max-md:flex-row max-md:overflow-x-auto max-md:border-r-0 max-md:border-b",
        className,
      )}
      {...props}
    />
  );
}

export const railButtonVariants = cva(
  "size-8 grid place-items-center flex-none border-0 rounded-ctl cursor-pointer [&_svg]:size-4 max-md:size-11",
  {
    variants: {
      current: {
        true: "bg-accent-soft text-accent-ink",
        false: "bg-transparent text-text-2 hover:bg-gray-soft hover:text-text",
      },
    },
    defaultVariants: { current: false },
  },
);

export function RailButton({
  label,
  current,
  className,
  children,
  ...props
}: React.ComponentProps<"button"> & { label: string; current?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-current={current ? "page" : undefined}
      className={cn(railButtonVariants({ current: !!current }), className)}
      {...props}
    >
      {children}
    </button>
  );
}

export const RailSpacer = ({ className }: { className?: string }) => (
  <span className={cn("flex-1 max-md:hidden", className)} />
);
