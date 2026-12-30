// Recovered from the published static build of soul23.mx
import { g } from "../../vendor/aliases";
import { Za } from "../../lib/utils";

function k2({ className: r, ...n }) {
  return g.jsx("textarea", {
    "code-path": "src/components/ui/textarea.tsx:7:5",
    "data-slot": "textarea",
    className: Za(
      "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
      r,
    ),
    ...n,
  });
}

export { k2 };
