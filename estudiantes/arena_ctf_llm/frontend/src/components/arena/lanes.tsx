import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Pill } from "@/components/ui/pill";

/** .pa-lanes — Atacantes | Objetivos | Defensores. Without defenders the third column is
 *  dropped. ≤1100 px: target on top, the other two side by side. ≤760 px: stacked
 *  (target, attackers, defenders). */
export function Lanes({
  hasDefenders = true,
  className,
  ...props
}: React.ComponentProps<"div"> & { hasDefenders?: boolean }) {
  return (
    <div
      data-def0={hasDefenders ? undefined : ""}
      className={cn(
        "group/lanes grid gap-4 items-start min-w-0",
        hasDefenders ? "grid-cols-3" : "grid-cols-2",
        "max-lg:grid-cols-2 max-md:grid-cols-1",
        className,
      )}
      {...props}
    />
  );
}

export const laneVariants = cva("grid gap-2 content-start min-w-0", {
  variants: {
    kind: {
      attackers: "max-lg:group-data-def0/lanes:col-span-full max-md:col-auto",
      target: "max-lg:col-span-full max-lg:-order-1 max-md:col-auto",
      defenders: "",
    },
  },
  defaultVariants: { kind: "attackers" },
});

const LANE_TITLE = { attackers: "Atacantes", target: "Objetivos", defenders: "Defensores" } as const;

/** .pa-lane — no border; head = uppercase title + count pill (+ extra, e.g. attack mode). */
export function Lane({
  kind,
  count,
  extra,
  title,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> &
  VariantProps<typeof laneVariants> & {
    count: number;
    extra?: React.ReactNode;
    title?: string;
  }) {
  const name = title ?? LANE_TITLE[kind ?? "attackers"];
  return (
    <div role="group" aria-label={name} {...props} className={cn(laneVariants({ kind }), className)}>
      <div className="flex flex-wrap items-center gap-1.5 text-ui font-bold text-text uppercase tracking-caps">
        <span>{name}</span>
        <Pill tone="count" className="normal-case tracking-normal">{count}</Pill>
        {extra && <span className="contents normal-case tracking-normal">{extra}</span>}
      </div>
      {children}
    </div>
  );
}
