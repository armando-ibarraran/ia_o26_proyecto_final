import * as React from "react";
import { cn } from "@/lib/utils";
import { AsiPill, type AsiCode } from "./asi-pill";
import { Pill } from "./pill";

/** .pa2-monkey — what a chaos monkey did. Active: amber with its ASI category.
 *  `simulated` (leashed): gray, with «simulado · sin efecto» instead of the ASI. */
export function MonkeyNotice({
  monkey,
  asi,
  simulated = false,
  children,
  className,
}: { monkey: string; asi?: AsiCode; simulated?: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div
      role="status"
      className={cn(
        "flex flex-wrap items-center gap-x-2 gap-y-1.5 px-2.5 py-1.5 border-l-3 rounded-ctl text-sm min-w-0",
        simulated ? "border-text-3 bg-gray-soft text-gray-ink" : "border-amber bg-amber-soft text-amber-ink",
        className,
      )}
    >
      <strong className="font-mono text-xs">{monkey}</strong>
      <span>{children}</span>
      {simulated ? <Pill>simulado · sin efecto</Pill> : asi && <AsiPill code={asi} />}
    </div>
  );
}
