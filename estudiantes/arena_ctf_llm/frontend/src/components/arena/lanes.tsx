import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Pill } from "@/components/ui/pill";

/** .pa-lanes — fixed columns: Rojo · enjambre | Superficie | Azul · sistema auditado.
 *  ≤1100 px: Superficie on top, red and blue side by side. ≤760 px: stacked
 *  (Superficie, Rojo, Azul). */
export function Lanes({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("grid grid-cols-3 gap-4 items-start min-w-0 max-lg:grid-cols-2 max-md:grid-cols-1", className)}
      {...props}
    />
  );
}

export const laneVariants = cva("grid gap-2 content-start min-w-0", {
  variants: {
    kind: {
      red: "",
      surface: "max-lg:col-span-full max-lg:-order-1 max-md:col-auto",
      blue: "",
    },
  },
  defaultVariants: { kind: "red" },
});

const LANE = {
  red: { title: "Rojo · enjambre", label: "Rojo · enjambre", team: "bg-red" },
  surface: { title: "Superficie", label: "Superficie de ataque", team: null },
  blue: { title: "Azul · sistema auditado", label: "Azul · sistema auditado", team: "bg-accent" },
} as const;

/** .pa-lane — no border; head = team square + uppercase title + count (.pa-lane__count)
 *  (+ extra, e.g. the attack mode). */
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
    count: React.ReactNode;
    extra?: React.ReactNode;
    title?: string;
  }) {
  const lane = LANE[kind ?? "red"];
  return (
    <div role="group" aria-label={title ?? lane.label} {...props} className={cn(laneVariants({ kind }), className)}>
      <div className="flex flex-wrap items-center gap-1.5 text-ui font-bold text-text uppercase tracking-caps">
        {lane.team && <span aria-hidden className={cn("inline-block flex-none size-2.5 rounded-2xs", lane.team)} />}
        <span>{title ?? lane.title}</span>
        <Pill tone="count" className="normal-case tracking-normal">{count}</Pill>
        {extra && <span className="contents normal-case tracking-normal">{extra}</span>}
      </div>
      {children}
    </div>
  );
}
