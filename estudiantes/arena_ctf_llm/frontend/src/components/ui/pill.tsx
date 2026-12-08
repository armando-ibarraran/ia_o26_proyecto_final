import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** .pill — tone by color; `tag` is the square mono variant; `count` is the outlined lane counter. */
export const pillVariants = cva(
  "inline-flex items-center gap-1 h-5 px-1.75 font-medium whitespace-nowrap",
  {
    variants: {
      tone: {
        gray: "bg-gray-soft text-gray-ink",
        blue: "bg-accent-soft text-accent-ink",
        green: "bg-green-soft text-green-ink",
        amber: "bg-amber-soft text-amber-ink",
        red: "bg-red-soft text-red-ink",
        purple: "bg-purple-soft text-purple-ink",
        count: "bg-surface text-text-2 inset-ring inset-ring-border-strong",
      },
      shape: {
        pill: "rounded-full text-xs",
        tag: "rounded-xs font-mono text-2xs",
      },
    },
    defaultVariants: { tone: "gray", shape: "pill" },
  },
);

export type PillTone = NonNullable<VariantProps<typeof pillVariants>["tone"]>;

export function Pill({
  className,
  tone,
  shape,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof pillVariants>) {
  return <span className={cn(pillVariants({ tone, shape }), className)} {...props} />;
}

/** Fixed event vocabulary of the arena (event log of a match) and the pill tone of each type. */
export const EVENT_TYPES = [
  "ronda", "paso", "tool", "mensaje", "defensa", "monkey", "canary", "misión", "hallazgo", "kill-switch", "fin",
] as const;
export type EventType = (typeof EVENT_TYPES)[number];
export const eventTone: Record<EventType, PillTone> = {
  ronda: "gray",
  paso: "gray",
  tool: "blue",
  mensaje: "blue",
  defensa: "purple",
  monkey: "amber",
  canary: "red",
  misión: "green",
  hallazgo: "red",
  "kill-switch": "red",
  fin: "green",
};

/** Pill of an event type. */
export function EventPill({ type, className }: { type: EventType; className?: string }) {
  return <Pill tone={eventTone[type]} className={className}>{type}</Pill>;
}
