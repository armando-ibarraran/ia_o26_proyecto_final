import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

/** .toggle — the whole row (track + label) is the switch. */
export function Switch({ className, children, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "group inline-flex items-center gap-2 py-0.5 border-0 bg-transparent text-text text-ui text-left cursor-pointer disabled:cursor-not-allowed disabled:opacity-70 max-md:min-h-11",
        className,
      )}
      {...props}
    >
      <span className="relative flex-none w-7 h-4 rounded-full bg-border-control transition-colors group-data-[state=checked]:bg-accent">
        <SwitchPrimitive.Thumb className="absolute top-0.5 left-0.5 size-3 rounded-full bg-on-accent transition-transform data-[state=checked]:translate-x-3" />
      </span>
      {children}
    </SwitchPrimitive.Root>
  );
}
