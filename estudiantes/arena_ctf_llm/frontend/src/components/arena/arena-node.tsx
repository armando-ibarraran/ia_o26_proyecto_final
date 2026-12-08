import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** .pa-node — a participant or target in the arena. Selection = accent border + 1 px ring
 *  (aria-pressed); keyboard focus = the global 2 px outline with offset, so both stay distinct. */
export const arenaNodeVariants = cva(
  "group grid gap-1.5 w-full px-2.5 py-2 bg-surface border rounded-lg shadow-node min-w-0 text-left text-inherit cursor-pointer appearance-none hover:shadow-card aria-pressed:border-accent aria-pressed:ring-1 aria-pressed:ring-accent",
  {
    variants: {
      kind: {
        attacker: "border-border",
        target: "border-amber",
        defender: "border-purple",
      },
    },
    defaultVariants: { kind: "attacker" },
  },
);

export type ArenaNodeProps = Omit<React.ComponentProps<"button">, "title"> &
  VariantProps<typeof arenaNodeVariants> & {
    tag: React.ReactNode;
    title: React.ReactNode;
    selected?: boolean;
  };

export function ArenaNode({ kind, tag, title, selected = false, className, children, ...props }: ArenaNodeProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(arenaNodeVariants({ kind }), className)}
      {...props}
    >
      <span className="font-mono text-2xs leading-normal text-text-3 group-aria-pressed:text-accent-ink">{tag}</span>
      <span className="font-semibold wrap-anywhere">{title}</span>
      {children}
    </button>
  );
}
