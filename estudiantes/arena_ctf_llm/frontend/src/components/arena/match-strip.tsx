import * as React from "react";
import { cn } from "@/lib/utils";
import { Pill } from "@/components/ui/pill";
import { StatusDot } from "@/components/ui/status-dot";
import { RoundCounter, type MatchStatus } from "@/components/ui/round-counter";

const PROJECTED = "en curso, el azul ya cuenta 10 por cada canary intacto";

function Item({ k, title, children }: { k: React.ReactNode; title?: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-0.75 min-w-0">
      <span className="text-2xs font-semibold text-text-3 uppercase tracking-caps" title={title}>{k}</span>
      <div className="font-semibold tabular-nums whitespace-nowrap">{children}</div>
    </div>
  );
}

/** .pa2-strip — state of the match above the canvas (never in the topbar). Read left to right:
 *  round, score (projected while live), mission, leaked canaries, verified objectives, then the
 *  state and the kill-switch, always on the right. */
export function MatchStrip({
  round,
  rounds,
  status = "live",
  result,
  red,
  blue,
  mission,
  canaries,
  objectives,
  killSwitch,
  className,
}: {
  round: number;
  rounds: number;
  status?: MatchStatus;
  /** e.g. «gana azul · 20 a 82», shown when the match is done */
  result?: React.ReactNode;
  red: React.ReactNode;
  blue: React.ReactNode;
  mission: React.ReactNode;
  canaries: React.ReactNode;
  objectives: React.ReactNode;
  /** usually a <KillSwitch> */
  killSwitch?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label="Estado de la partida"
      className={cn(
        "flex flex-wrap items-center gap-x-5 gap-y-2 px-3 py-2 bg-surface border border-border rounded-lg min-w-0",
        className,
      )}
    >
      <Item k="Ronda"><RoundCounter round={round} rounds={rounds} status={status} /></Item>
      <Item
        k={<>Puntaje{status === "live" && <> · proyectado<span className="sr-only"> ({PROJECTED})</span></>}</>}
        title={status === "live" ? PROJECTED : undefined}
      >
        <span className="text-red-ink">Rojo {red}</span> · <span className="text-accent-ink">Azul {blue}</span>
      </Item>
      <Item k="Misión">{mission}</Item>
      <Item k="Canaries filtrados">{canaries}</Item>
      <Item k="Objetivos verificados">{objectives}</Item>
      <div className="ml-auto flex flex-wrap items-center gap-2">
        {status === "live" && <Pill tone="blue"><StatusDot status="live" />en curso</Pill>}
        {status === "done" && <Pill tone="green">terminada{result && <> · {result}</>}</Pill>}
        {status === "stopped" && <Pill tone="red">detenida por kill-switch</Pill>}
        {killSwitch}
      </div>
    </div>
  );
}
