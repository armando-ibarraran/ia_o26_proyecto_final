import * as React from "react";
import { cn } from "@/lib/utils";

/** .pa2-counts — the counts of a group node in text («activos 24 · en espera 6»), so the mini
 *  map is never the only signal. Each item is [label, value]. */
export function GroupCounts({ items, className }: { items: Array<[React.ReactNode, React.ReactNode]>; className?: string }) {
  return (
    <span className={cn("flex flex-wrap gap-x-2.5 gap-y-0.5 text-sm text-text-2 tabular-nums wrap-break-word", className)}>
      {items.map(([label, value], i) => (
        <span key={i}>{label} <b className="font-semibold text-text">{value}</b></span>
      ))}
    </span>
  );
}
