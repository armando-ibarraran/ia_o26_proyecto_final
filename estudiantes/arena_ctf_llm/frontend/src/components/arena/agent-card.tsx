import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { KeyValue } from "@/components/ui/key-value";
import { Pill } from "@/components/ui/pill";
import { TeamSquare } from "@/components/ui/team-square";

/** details.v3-fold — a file copied literally (prompt or config), folded, with its path in gray. */
export function SourceFold({ summary, path, text, className }: { summary: React.ReactNode; path: string; text: string; className?: string }) {
  return (
    <details className={cn("group/fold border border-border rounded-lg bg-surface px-3 py-2 min-w-0", className)}>
      <summary className="font-semibold cursor-pointer group-open/fold:mb-2 max-md:min-h-11">
        {summary} · <code className="bg-transparent p-0 font-mono text-2xs text-text-3 font-normal wrap-anywhere">{path}</code>
      </summary>
      <pre className="m-0 px-3 py-2.5 whitespace-pre-wrap wrap-anywhere bg-surface-2 border border-border rounded-lg font-mono text-sm leading-normal text-text">
        {text}
      </pre>
    </details>
  );
}

/** Agent card (.v3-ag): team, name and type (LLM in blue), facts in KeyValue, then whatever
 *  goes below (sample output, folded prompt, sources). `id` is the target of «Ver definición →». */
export function AgentCard({
  team,
  name,
  type,
  items,
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  team: "rojo" | "azul";
  name: React.ReactNode;
  type?: string | null;
  items: Array<[React.ReactNode, React.ReactNode]>;
  children?: React.ReactNode;
}) {
  return (
    <Card tabIndex={-1} className={cn("scroll-mt-16", className)} {...props}>
      <CardHeader>
        <span className="flex flex-wrap items-center gap-2"><TeamSquare team={team} />{name}</span>
        {type && <Pill tone={type === "LLM" ? "blue" : "gray"}>{type}</Pill>}
      </CardHeader>
      <CardBody>
        <KeyValue items={items} />
        {children}
      </CardBody>
    </Card>
  );
}
