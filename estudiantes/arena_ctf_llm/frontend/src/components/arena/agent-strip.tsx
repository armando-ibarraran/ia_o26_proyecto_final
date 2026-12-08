import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

export type AgentStatus = "active" | "waiting" | "down" | "compromised";
export type AgentCell = { status: AgentStatus; /** met a verified objective (ring) */ hit?: boolean };

/** One square per agent, in id order (.pa2-sq). */
export const agentSquareVariants = cva("inline-block flex-none size-1.5 rounded-3xs", {
  variants: {
    status: {
      active: "bg-green",
      waiting: "bg-border-strong",
      down: "bg-amber",
      compromised: "bg-red",
    },
    hit: { true: "ring-1 ring-text ring-offset-1 ring-offset-surface", false: "" },
  },
  defaultVariants: { status: "active", hit: false },
});

const WORDS: Array<[AgentStatus | "hit", string, string]> = [
  ["active", "activo", "activos"],
  ["waiting", "en espera", "en espera"],
  ["down", "caído", "caídos"],
  ["compromised", "comprometido", "comprometidos"],
  ["hit", "con objetivo cumplido", "con objetivo cumplido"],
];

/** «24 activos, 6 en espera»: the counts in text, skipping zeros. */
export function agentSummary(agents: AgentCell[]): string {
  return WORDS.map(([key, one, many]) => {
    const n = agents.filter((a) => (key === "hit" ? a.hit : a.status === key)).length;
    return n ? `${n} ${n === 1 ? one : many}` : "";
  }).filter(Boolean).join(", ");
}

/** .pa2-map — mini map of a group. Decorative unless `label` is given: inside a node that already
 *  shows the counts in text, leave it out; alone, give it a `label` («Agentes de inyección») and
 *  the counts become its accessible name. Color is never the only signal. */
export function AgentStrip({ agents, label, className }: { agents: AgentCell[]; label?: string; className?: string }) {
  return (
    <span
      className={cn("flex flex-wrap gap-0.5 min-w-0 max-w-full", className)}
      {...(label ? { role: "img", "aria-label": [label, agentSummary(agents)].filter(Boolean).join(": ") } : { "aria-hidden": true })}
    >
      {agents.map((a, i) => <span key={i} className={agentSquareVariants({ status: a.status, hit: !!a.hit })} />)}
    </span>
  );
}
