// Recovered from the published static build of soul23.mx
import { C, g } from "../../vendor/aliases";
import { Za, n2 } from "../../lib/utils";

function wR(r, n = []) {
  let a = [];
  function s(c, u) {
    const d = C.createContext(u);
    d.displayName = c + "Context";
    const p = a.length;
    a = [...a, u];
    const m = (v) => {
      const { scope: _, children: S, ...E } = v,
        b = _?.[r]?.[p] || d,
        w = C.useMemo(() => E, Object.values(E));
      return g.jsx(b.Provider, { value: w, children: S });
    };
    m.displayName = c + "Provider";
    function x(v, _) {
      const S = _?.[r]?.[p] || d,
        E = C.useContext(S);
      if (E) return E;
      if (u !== void 0) return u;
      throw new Error(`\`${v}\` must be used within \`${c}\``);
    }
    return [m, x];
  }
  const o = () => {
    const c = a.map((u) => C.createContext(u));
    return function (d) {
      const p = d?.[r] || c;
      return C.useMemo(() => ({ [`__scope${r}`]: { ...d, [r]: p } }), [d, p]);
    };
  };
  return ((o.scopeName = r), [s, CR(o, ...n)]);
}
function CR(...r) {
  const n = r[0];
  if (r.length === 1) return n;
  const a = () => {
    const s = r.map((o) => ({ useScope: o(), scopeName: o.scopeName }));
    return function (c) {
      const u = s.reduce((d, { useScope: p, scopeName: m }) => {
        const v = p(c)[`__scope${m}`];
        return { ...d, ...v };
      }, {});
      return C.useMemo(() => ({ [`__scope${n.scopeName}`]: u }), [u]);
    };
  };
  return ((a.scopeName = n.scopeName), a);
}
var ER = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "select",
    "span",
    "svg",
    "ul",
  ],
  L2 = ER.reduce((r, n) => {
    const a = n2(`Primitive.${n}`),
      s = C.forwardRef((o, c) => {
        const { asChild: u, ...d } = o,
          p = u ? a : n;
        return (
          typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
          g.jsx(p, { ...d, ref: c })
        );
      });
    return ((s.displayName = `Primitive.${n}`), { ...r, [n]: s });
  }, {}),
  ug = "Progress",
  dg = 100,
  [NR] = wR(ug),
  [TR, AR] = NR(ug),
  P2 = C.forwardRef((r, n) => {
    const {
      __scopeProgress: a,
      value: s = null,
      max: o,
      getValueLabel: c = jR,
      ...u
    } = r;
    (o || o === 0) && !Ay(o) && console.error(RR(`${o}`, "Progress"));
    const d = Ay(o) ? o : dg;
    s !== null && !jy(s, d) && console.error(MR(`${s}`, "Progress"));
    const p = jy(s, d) ? s : null,
      m = Dd(p) ? c(p, d) : void 0;
    return g.jsx(TR, {
      scope: a,
      value: p,
      max: d,
      children: g.jsx(L2.div, {
        "aria-valuemax": d,
        "aria-valuemin": 0,
        "aria-valuenow": Dd(p) ? p : void 0,
        "aria-valuetext": m,
        role: "progressbar",
        "data-state": q2(p, d),
        "data-value": p ?? void 0,
        "data-max": d,
        ...u,
        ref: n,
      }),
    });
  });
P2.displayName = ug;
var U2 = "ProgressIndicator",
  B2 = C.forwardRef((r, n) => {
    const { __scopeProgress: a, ...s } = r,
      o = AR(U2, a);
    return g.jsx(L2.div, {
      "data-state": q2(o.value, o.max),
      "data-value": o.value ?? void 0,
      "data-max": o.max,
      ...s,
      ref: n,
    });
  });
B2.displayName = U2;
function jR(r, n) {
  return `${Math.round((r / n) * 100)}%`;
}
function q2(r, n) {
  return r == null ? "indeterminate" : r === n ? "complete" : "loading";
}
function Dd(r) {
  return typeof r == "number";
}
function Ay(r) {
  return Dd(r) && !isNaN(r) && r > 0;
}
function jy(r, n) {
  return Dd(r) && !isNaN(r) && r <= n && r >= 0;
}
function RR(r, n) {
  return `Invalid prop \`max\` of value \`${r}\` supplied to \`${n}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${dg}\`.`;
}
function MR(r, n) {
  return `Invalid prop \`value\` of value \`${r}\` supplied to \`${n}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${dg} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
var zR = P2,
  OR = B2;
function DR({ className: r, value: n, ...a }) {
  return g.jsx(zR, {
    "code-path": "src/components/ui/progress.tsx:12:5",
    "data-slot": "progress",
    className: Za(
      "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
      r,
    ),
    ...a,
    children: g.jsx(OR, {
      "code-path": "src/components/ui/progress.tsx:20:7",
      "data-slot": "progress-indicator",
      className: "bg-primary h-full w-full flex-1 transition-all",
      style: { transform: `translateX(-${100 - (n || 0)}%)` },
    }),
  });
}

export { DR };
