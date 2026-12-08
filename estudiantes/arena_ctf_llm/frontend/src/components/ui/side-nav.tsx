import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** .sidenav — list of items grouped by uppercase titles. */
export function SideNav({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      className={cn(
        "flex flex-col gap-0.5 p-2 bg-surface border-r border-border min-w-0 max-md:border-r-0 max-md:border-b",
        className,
      )}
      {...props}
    />
  );
}

export function SideNavTitle({ children, meta, className }: { children: React.ReactNode; meta?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center justify-between gap-1.5 px-1.5 pt-2 pb-1 text-2xs font-semibold text-text-3 uppercase tracking-caps", className)}>
      <span>{children}</span>
      {meta}
    </div>
  );
}

export const sideNavItemVariants = cva(
  "flex items-center gap-2 w-full px-1.5 py-1.25 border-0 rounded-ctl text-ui text-left no-underline cursor-pointer min-w-0 max-md:min-h-11",
  {
    variants: {
      active: {
        true: "bg-accent-soft text-accent-ink",
        false: "bg-transparent text-text hover:bg-gray-soft",
      },
    },
    defaultVariants: { active: false },
  },
);

type ItemProps = {
  label: React.ReactNode;
  lead?: React.ReactNode;
  meta?: React.ReactNode;
  /** Current location (aria-current) — for navigation. */
  current?: boolean;
  /** Selected item (aria-pressed) — for lists that drive an inspector. */
  selected?: boolean;
  title?: string;
  className?: string;
};

/** Renders an <a> with `href`, otherwise a <button>. */
export function SideNavItem({
  label,
  lead,
  meta,
  current,
  selected,
  className,
  href,
  ...rest
}: ItemProps & ({ href: string } & Omit<React.ComponentProps<"a">, keyof ItemProps> | { href?: undefined } & Omit<React.ComponentProps<"button">, keyof ItemProps>)) {
  const cls = cn(sideNavItemVariants({ active: !!(current || selected) }), className);
  const inner = (
    <>
      {lead}
      <span className="flex-1 min-w-0 overflow-hidden whitespace-nowrap text-ellipsis">{label}</span>
      {meta && <span className="text-2xs text-text-3 whitespace-nowrap">{meta}</span>}
    </>
  );
  if (href !== undefined) {
    return (
      <a href={href} aria-current={current ? "true" : undefined} className={cls} {...(rest as React.ComponentProps<"a">)}>
        {inner}
      </a>
    );
  }
  return (
    <button
      type="button"
      aria-current={current ? "true" : undefined}
      aria-pressed={selected}
      className={cls}
      {...(rest as React.ComponentProps<"button">)}
    >
      {inner}
    </button>
  );
}
