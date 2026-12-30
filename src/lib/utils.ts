// Recovered from the published static build of soul23.mx
import { i4 } from "../vendor/tailwind-merge";
import { Y_ } from "../vendor/embla";
import { C, g, mm } from "../vendor/aliases";

function Za(...r) {
  return i4(Y_(r));
}
function uy(r, n) {
  if (typeof r == "function") return r(n);
  r != null && (r.current = n);
}
function Xd(...r) {
  return (n) => {
    let a = !1;
    const s = r.map((o) => {
      const c = uy(o, n);
      return (!a && typeof c == "function" && (a = !0), c);
    });
    if (a)
      return () => {
        for (let o = 0; o < s.length; o++) {
          const c = s[o];
          typeof c == "function" ? c() : uy(r[o], null);
        }
      };
  };
}
function wr(...r) {
  return C.useCallback(Xd(...r), r);
}
var r4 = Symbol.for("react.lazy"),
  zd = mm[" use ".trim().toString()];
function o4(r) {
  return typeof r == "object" && r !== null && "then" in r;
}
function t2(r) {
  return (
    r != null &&
    typeof r == "object" &&
    "$$typeof" in r &&
    r.$$typeof === r4 &&
    "_payload" in r &&
    o4(r._payload)
  );
}
function n2(r) {
  const n = c4(r),
    a = C.forwardRef((s, o) => {
      let { children: c, ...u } = s;
      t2(c) && typeof zd == "function" && (c = zd(c._payload));
      const d = C.Children.toArray(c),
        p = d.find(d4);
      if (p) {
        const m = p.props.children,
          x = d.map((v) =>
            v === p
              ? C.Children.count(m) > 1
                ? C.Children.only(null)
                : C.isValidElement(m)
                  ? m.props.children
                  : null
              : v,
          );
        return g.jsx(n, {
          ...u,
          ref: o,
          children: C.isValidElement(m) ? C.cloneElement(m, void 0, x) : null,
        });
      }
      return g.jsx(n, { ...u, ref: o, children: c });
    });
  return ((a.displayName = `${r}.Slot`), a);
}
var l4 = n2("Slot");
function c4(r) {
  const n = C.forwardRef((a, s) => {
    let { children: o, ...c } = a;
    if (
      (t2(o) && typeof zd == "function" && (o = zd(o._payload)),
      C.isValidElement(o))
    ) {
      const u = h4(o),
        d = f4(c, o.props);
      return (
        o.type !== C.Fragment && (d.ref = s ? Xd(s, u) : u),
        C.cloneElement(o, d)
      );
    }
    return C.Children.count(o) > 1 ? C.Children.only(null) : null;
  });
  return ((n.displayName = `${r}.SlotClone`), n);
}
var u4 = Symbol("radix.slottable");
function d4(r) {
  return (
    C.isValidElement(r) &&
    typeof r.type == "function" &&
    "__radixId" in r.type &&
    r.type.__radixId === u4
  );
}
function f4(r, n) {
  const a = { ...n };
  for (const s in n) {
    const o = r[s],
      c = n[s];
    /^on[A-Z]/.test(s)
      ? o && c
        ? (a[s] = (...d) => {
            const p = c(...d);
            return (o(...d), p);
          })
        : o && (a[s] = o)
      : s === "style"
        ? (a[s] = { ...o, ...c })
        : s === "className" && (a[s] = [o, c].filter(Boolean).join(" "));
  }
  return { ...r, ...a };
}
function h4(r) {
  let n = Object.getOwnPropertyDescriptor(r.props, "ref")?.get,
    a = n && "isReactWarning" in n && n.isReactWarning;
  return a
    ? r.ref
    : ((n = Object.getOwnPropertyDescriptor(r, "ref")?.get),
      (a = n && "isReactWarning" in n && n.isReactWarning),
      a ? r.props.ref : r.props.ref || r.ref);
}

export { Xd, Za, l4, n2, wr };
