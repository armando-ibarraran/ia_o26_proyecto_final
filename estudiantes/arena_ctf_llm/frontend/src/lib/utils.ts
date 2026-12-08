import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge only knows Tailwind's default scales; these are the names defined in
// the @theme of tokens.css, so conflicting classes (rounded-ctl vs rounded-full) resolve.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["2xs", "xs", "sm", "ui", "base", "lede", "h3", "h1", "h2"],
      radius: ["xs", "ctl", "lg", "xl", "full"],
      shadow: ["node", "card"],
      leading: ["console"],
      tracking: ["tight", "caps"],
      spacing: [
        "rail", "list", "list-md", "inspector", "gantt", "gantt-label", "kv-label",
        "search", "toast", "modal", "page", "wrap-cell", "progress",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
