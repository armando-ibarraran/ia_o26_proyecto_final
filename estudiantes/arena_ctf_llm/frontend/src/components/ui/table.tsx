import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** .table-wrap + .table — scrolls sideways inside its own box. */
export function Table({
  className,
  wrapClassName,
  footer,
  ...props
}: React.ComponentProps<"table"> & { wrapClassName?: string; footer?: React.ReactNode }) {
  return (
    <div className={cn("relative overflow-x-auto max-w-full border border-border rounded-lg bg-surface", wrapClassName)}>
      <table className={cn("w-full border-collapse text-ui", className)} {...props} />
      {footer}
    </div>
  );
}

export const TableHeader = (props: React.ComponentProps<"thead">) => <thead {...props} />;

export function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody className={cn("[&>tr:last-child>td]:border-b-0", className)} {...props} />;
}

export function TableRow({ selected, className, ...props }: React.ComponentProps<"tr"> & { selected?: boolean }) {
  return (
    <tr
      data-selected={selected || undefined}
      className={cn("hover:[&>td]:bg-surface-2 data-[selected]:[&>td]:bg-accent-soft", className)}
      {...props}
    />
  );
}

export const tableCellVariants = cva("px-2.5 py-1.5 border-b border-border align-middle", {
  variants: {
    align: { start: "text-left", num: "text-right tabular-nums" },
    wrap: { false: "whitespace-nowrap", true: "whitespace-normal min-w-wrap-cell" },
  },
  defaultVariants: { align: "start", wrap: false },
});
type CellVariants = VariantProps<typeof tableCellVariants>;
// the native (deprecated) `align` attribute would collapse the variant type to undefined
type CellProps<T extends "td" | "th"> = Omit<React.ComponentProps<T>, "align"> & CellVariants;

export function TableHead({ className, align, wrap, ...props }: CellProps<"th">) {
  return <th className={cn(tableCellVariants({ align, wrap }), "bg-table-head font-semibold", className)} {...props} />;
}

export function TableCell({ className, align, wrap, ...props }: CellProps<"td">) {
  return <td className={cn(tableCellVariants({ align, wrap }), className)} {...props} />;
}

/** .table__foot — pass it as `footer` of <Table>. */
export function TableFoot({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex justify-between gap-2 px-2.5 py-1.5 border-t border-border text-text-3 text-sm", className)}
      {...props}
    />
  );
}
