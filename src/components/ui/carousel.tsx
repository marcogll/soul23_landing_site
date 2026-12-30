// Recovered from the published static build of soul23.mx
import { C, g } from "../../vendor/aliases";
import { ig } from "../../vendor/embla";
import { Za } from "../../lib/utils";
import { Jl } from "./button";
import { N_, Yd } from "../../vendor/lucide";

const a2 = C.createContext(null);
function Qd() {
  const r = C.useContext(a2);
  if (!r) throw new Error("useCarousel must be used within a <Carousel />");
  return r;
}
function g4({
  orientation: r = "horizontal",
  opts: n,
  setApi: a,
  plugins: s,
  className: o,
  children: c,
  ...u
}) {
  const [d, p] = ig({ ...n, axis: r === "horizontal" ? "x" : "y" }, s),
    [m, x] = C.useState(!1),
    [v, _] = C.useState(!1),
    S = C.useCallback((T) => {
      T && (x(T.canScrollPrev()), _(T.canScrollNext()));
    }, []),
    E = C.useCallback(() => {
      p?.scrollPrev();
    }, [p]),
    b = C.useCallback(() => {
      p?.scrollNext();
    }, [p]),
    w = C.useCallback(
      (T) => {
        T.key === "ArrowLeft"
          ? (T.preventDefault(), E())
          : T.key === "ArrowRight" && (T.preventDefault(), b());
      },
      [E, b],
    );
  return (
    C.useEffect(() => {
      !p || !a || a(p);
    }, [p, a]),
    C.useEffect(() => {
      if (p)
        return (
          S(p),
          p.on("reInit", S),
          p.on("select", S),
          () => {
            p?.off("select", S);
          }
        );
    }, [p, S]),
    g.jsx(a2.Provider, {
      "code-path": "src/components/ui/carousel.tsx:106:5",
      value: {
        carouselRef: d,
        api: p,
        opts: n,
        orientation: r || (n?.axis === "y" ? "vertical" : "horizontal"),
        scrollPrev: E,
        scrollNext: b,
        canScrollPrev: m,
        canScrollNext: v,
      },
      children: g.jsx("div", {
        "code-path": "src/components/ui/carousel.tsx:119:7",
        onKeyDownCapture: w,
        className: Za("relative", o),
        role: "region",
        "aria-roledescription": "carousel",
        "data-slot": "carousel",
        ...u,
        children: c,
      }),
    })
  );
}
function x4({ className: r, ...n }) {
  const { carouselRef: a, orientation: s } = Qd();
  return g.jsx("div", {
    "code-path": "src/components/ui/carousel.tsx:137:5",
    ref: a,
    className: "overflow-hidden",
    "data-slot": "carousel-content",
    children: g.jsx("div", {
      "code-path": "src/components/ui/carousel.tsx:142:7",
      className: Za("flex", s === "horizontal" ? "-ml-4" : "-mt-4 flex-col", r),
      ...n,
    }),
  });
}
function v4({ className: r, ...n }) {
  const { orientation: a } = Qd();
  return g.jsx("div", {
    "code-path": "src/components/ui/carousel.tsx:158:5",
    role: "group",
    "aria-roledescription": "slide",
    "data-slot": "carousel-item",
    className: Za(
      "min-w-0 shrink-0 grow-0 basis-full",
      a === "horizontal" ? "pl-4" : "pt-4",
      r,
    ),
    ...n,
  });
}
function y4({ className: r, variant: n = "outline", size: a = "icon", ...s }) {
  const { orientation: o, scrollPrev: c, canScrollPrev: u } = Qd();
  return g.jsxs(Jl, {
    "code-path": "src/components/ui/carousel.tsx:181:5",
    "data-slot": "carousel-previous",
    variant: n,
    size: a,
    className: Za(
      "absolute size-8 rounded-full",
      o === "horizontal"
        ? "top-1/2 -left-12 -translate-y-1/2"
        : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
      r,
    ),
    disabled: !u,
    onClick: c,
    ...s,
    children: [
      g.jsx(N_, { "code-path": "src/components/ui/carousel.tsx:196:7" }),
      g.jsx("span", {
        "code-path": "src/components/ui/carousel.tsx:197:7",
        className: "sr-only",
        children: "Previous slide",
      }),
    ],
  });
}
function b4({ className: r, variant: n = "outline", size: a = "icon", ...s }) {
  const { orientation: o, scrollNext: c, canScrollNext: u } = Qd();
  return g.jsxs(Jl, {
    "code-path": "src/components/ui/carousel.tsx:211:5",
    "data-slot": "carousel-next",
    variant: n,
    size: a,
    className: Za(
      "absolute size-8 rounded-full",
      o === "horizontal"
        ? "top-1/2 -right-12 -translate-y-1/2"
        : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
      r,
    ),
    disabled: !u,
    onClick: c,
    ...s,
    children: [
      g.jsx(Yd, { "code-path": "src/components/ui/carousel.tsx:226:7" }),
      g.jsx("span", {
        "code-path": "src/components/ui/carousel.tsx:227:7",
        className: "sr-only",
        children: "Next slide",
      }),
    ],
  });
}

export { b4, g4, v4, x4, y4 };
