import * as React from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

/** .kbd */
export function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      className={cn("font-mono text-2xs leading-4 border border-border-strong rounded-xs px-1 bg-surface text-text-2", className)}
      {...props}
    />
  );
}

/** .topbar — title, ⌘K search (also Ctrl+K) and actions. */
export function Topbar({
  title,
  titleAs: Title = "span",
  searchPlaceholder,
  onSearch,
  nav,
  children,
  className,
  sticky,
}: {
  title: React.ReactNode;
  titleAs?: "span" | "h1";
  searchPlaceholder?: string;
  onSearch?: () => void;
  /** Optional page index right after the title (scrolls sideways). */
  nav?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  sticky?: boolean;
}) {
  React.useEffect(() => {
    if (!onSearch) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onSearch]);

  return (
    <header
      className={cn(
        "flex items-center gap-2 min-h-11 px-2.5 py-1.5 bg-surface border-b border-border min-w-0 max-md:flex-wrap",
        sticky && "md:sticky md:top-0 z-10",
        className,
      )}
    >
      <Title className="m-0 text-base font-semibold whitespace-nowrap overflow-hidden text-ellipsis min-w-0">{title}</Title>
      {nav && <div className="flex flex-nowrap items-center gap-2 flex-1 min-w-0 overflow-x-auto">{nav}</div>}
      {searchPlaceholder !== undefined && (
        <button
          type="button"
          onClick={onSearch}
          aria-keyshortcuts="Meta+K Control+K"
          className="flex-1 basis-50 max-w-search mx-auto flex items-center gap-1.5 h-7 px-2 border border-border rounded-ctl bg-surface-2 text-text-3 cursor-pointer min-w-0 max-md:order-3 max-md:basis-full max-md:max-w-none max-md:min-h-11"
        >
          <Search aria-hidden className="size-4 flex-none" />
          <span className="flex-1 min-w-0 text-left overflow-hidden whitespace-nowrap text-ellipsis">{searchPlaceholder}</span>
          <Kbd>⌘K</Kbd>
        </button>
      )}
      {children && <div className="flex items-center gap-1.5 flex-wrap ml-auto">{children}</div>}
    </header>
  );
}
