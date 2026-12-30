// Recovered from the published static build of soul23.mx
import { Y_ } from "../../vendor/embla";
import { Za, l4 } from "../../lib/utils";
import { g } from "../../vendor/aliases";

const dy = (r) => (typeof r == "boolean" ? `${r}` : r === 0 ? "0" : r),
  fy = Y_,
  p4 = (r, n) => (a) => {
    var s;
    if (n?.variants == null) return fy(r, a?.class, a?.className);
    const { variants: o, defaultVariants: c } = n,
      u = Object.keys(o).map((m) => {
        const x = a?.[m],
          v = c?.[m];
        if (x === null) return null;
        const _ = dy(x) || dy(v);
        return o[m][_];
      }),
      d =
        a &&
        Object.entries(a).reduce((m, x) => {
          let [v, _] = x;
          return (_ === void 0 || (m[v] = _), m);
        }, {}),
      p =
        n == null || (s = n.compoundVariants) === null || s === void 0
          ? void 0
          : s.reduce((m, x) => {
              let { class: v, className: _, ...S } = x;
              return Object.entries(S).every((E) => {
                let [b, w] = E;
                return Array.isArray(w)
                  ? w.includes({ ...c, ...d }[b])
                  : { ...c, ...d }[b] === w;
              })
                ? [...m, v, _]
                : m;
            }, []);
    return fy(r, u, p, a?.class, a?.className);
  },
  m4 = p4(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
    {
      variants: {
        variant: {
          default: "bg-primary text-primary-foreground hover:bg-primary/90",
          destructive:
            "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
          outline:
            "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
          secondary:
            "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          ghost:
            "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
          link: "text-primary underline-offset-4 hover:underline",
        },
        size: {
          default: "h-9 px-4 py-2 has-[>svg]:px-3",
          sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
          lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
          icon: "size-9",
          "icon-sm": "size-8",
          "icon-lg": "size-10",
        },
      },
      defaultVariants: { variant: "default", size: "default" },
    },
  );
function Jl({
  className: r,
  variant: n = "default",
  size: a = "default",
  asChild: s = !1,
  ...o
}) {
  const c = s ? l4 : "button";
  return g.jsx(c, {
    "code-path": "src/components/ui/button.tsx:52:5",
    "data-slot": "button",
    "data-variant": n,
    "data-size": a,
    className: Za(m4({ variant: n, size: a, className: r })),
    ...o,
  });
}

export { Jl };
