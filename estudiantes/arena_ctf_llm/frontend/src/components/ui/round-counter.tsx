import { cn } from "@/lib/utils";
import { Progress } from "./progress";

export type MatchStatus = "live" | "done" | "stopped";
const TONE = { live: "blue", done: "green", stopped: "red" } as const;

/** .pa2-round — «Ronda 7/20» over a thin progress bar. Replaces the clock.
 *  `live` (blue), `done` (green) or `stopped` by the kill-switch (red). */
export function RoundCounter({
  round,
  rounds,
  status = "live",
  className,
}: { round: number; rounds: number; status?: MatchStatus; className?: string }) {
  return (
    <div className={cn("inline-grid gap-1 min-w-round", className)}>
      <span className="font-semibold tabular-nums whitespace-nowrap">Ronda {round}/{rounds}</span>
      <Progress value={round} max={rounds} label="Rondas jugadas" tone={TONE[status]} className="h-1 min-w-0" />
    </div>
  );
}
