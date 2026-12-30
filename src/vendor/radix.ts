// Recovered from the published static build of soul23.mx
import { C, My, Ry, g, mm } from "./aliases";
import { Xd, wr } from "../lib/utils";
import { cR, cg, dR } from "../components/ui/dialog";

function Oi(r, n, { checkForDefaultPrevented: a = !0 } = {}) {
  return function (o) {
    if ((r?.(o), a === !1 || !o.defaultPrevented)) return n?.(o);
  };
}
function N4(r, n) {
  const a = C.createContext(n),
    s = (c) => {
      const { children: u, ...d } = c,
        p = C.useMemo(() => d, Object.values(d));
      return g.jsx(a.Provider, { value: p, children: u });
    };
  s.displayName = r + "Provider";
  function o(c) {
    const u = C.useContext(a);
    if (u) return u;
    if (n !== void 0) return n;
    throw new Error(`\`${c}\` must be used within \`${r}\``);
  }
  return [s, o];
}
function T4(r, n = []) {
  let a = [];
  function s(c, u) {
    const d = C.createContext(u),
      p = a.length;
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
  return ((o.scopeName = r), [s, A4(o, ...n)]);
}
function A4(...r) {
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
var pc = globalThis?.document ? C.useLayoutEffect : () => {},
  j4 = mm[" useId ".trim().toString()] || (() => {}),
  R4 = 0;
function jp(r) {
  const [n, a] = C.useState(j4());
  return (
    pc(() => {
      a((s) => s ?? String(R4++));
    }, [r]),
    r || (n ? `radix-${n}` : "")
  );
}
var M4 = mm[" useInsertionEffect ".trim().toString()] || pc;
function z4({ prop: r, defaultProp: n, onChange: a = () => {}, caller: s }) {
  const [o, c, u] = O4({ defaultProp: n, onChange: a }),
    d = r !== void 0,
    p = d ? r : o;
  {
    const x = C.useRef(r !== void 0);
    C.useEffect(() => {
      const v = x.current;
      (v !== d &&
        console.warn(
          `${s} is changing from ${v ? "controlled" : "uncontrolled"} to ${d ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`,
        ),
        (x.current = d));
    }, [d, s]);
  }
  const m = C.useCallback(
    (x) => {
      if (d) {
        const v = D4(x) ? x(r) : x;
        v !== r && u.current?.(v);
      } else c(x);
    },
    [d, r, c, u],
  );
  return [p, m];
}
function O4({ defaultProp: r, onChange: n }) {
  const [a, s] = C.useState(r),
    o = C.useRef(a),
    c = C.useRef(n);
  return (
    M4(() => {
      c.current = n;
    }, [n]),
    C.useEffect(() => {
      o.current !== a && (c.current?.(a), (o.current = a));
    }, [a, o]),
    [a, s, c]
  );
}
function D4(r) {
  return typeof r == "function";
}
var s2 = My();
const k4 = Ry(s2);
function L4(r) {
  const n = P4(r),
    a = C.forwardRef((s, o) => {
      const { children: c, ...u } = s,
        d = C.Children.toArray(c),
        p = d.find(B4);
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
function P4(r) {
  const n = C.forwardRef((a, s) => {
    const { children: o, ...c } = a;
    if (C.isValidElement(o)) {
      const u = H4(o),
        d = q4(c, o.props);
      return (
        o.type !== C.Fragment && (d.ref = s ? Xd(s, u) : u),
        C.cloneElement(o, d)
      );
    }
    return C.Children.count(o) > 1 ? C.Children.only(null) : null;
  });
  return ((n.displayName = `${r}.SlotClone`), n);
}
var U4 = Symbol("radix.slottable");
function B4(r) {
  return (
    C.isValidElement(r) &&
    typeof r.type == "function" &&
    "__radixId" in r.type &&
    r.type.__radixId === U4
  );
}
function q4(r, n) {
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
function H4(r) {
  let n = Object.getOwnPropertyDescriptor(r.props, "ref")?.get,
    a = n && "isReactWarning" in n && n.isReactWarning;
  return a
    ? r.ref
    : ((n = Object.getOwnPropertyDescriptor(r, "ref")?.get),
      (a = n && "isReactWarning" in n && n.isReactWarning),
      a ? r.props.ref : r.props.ref || r.ref);
}
var Y4 = [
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
  Ws = Y4.reduce((r, n) => {
    const a = L4(`Primitive.${n}`),
      s = C.forwardRef((o, c) => {
        const { asChild: u, ...d } = o,
          p = u ? a : n;
        return (
          typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
          g.jsx(p, { ...d, ref: c })
        );
      });
    return ((s.displayName = `Primitive.${n}`), { ...r, [n]: s });
  }, {});
function V4(r, n) {
  r && s2.flushSync(() => r.dispatchEvent(n));
}
function mc(r) {
  const n = C.useRef(r);
  return (
    C.useEffect(() => {
      n.current = r;
    }),
    C.useMemo(
      () =>
        (...a) =>
          n.current?.(...a),
      [],
    )
  );
}
function G4(r, n = globalThis?.document) {
  const a = mc(r);
  C.useEffect(() => {
    const s = (o) => {
      o.key === "Escape" && a(o);
    };
    return (
      n.addEventListener("keydown", s, { capture: !0 }),
      () => n.removeEventListener("keydown", s, { capture: !0 })
    );
  }, [a, n]);
}
var X4 = "DismissableLayer",
  fm = "dismissableLayer.update",
  Q4 = "dismissableLayer.pointerDownOutside",
  $4 = "dismissableLayer.focusOutside",
  hy,
  i2 = C.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
  }),
  r2 = C.forwardRef((r, n) => {
    const {
        disableOutsidePointerEvents: a = !1,
        onEscapeKeyDown: s,
        onPointerDownOutside: o,
        onFocusOutside: c,
        onInteractOutside: u,
        onDismiss: d,
        ...p
      } = r,
      m = C.useContext(i2),
      [x, v] = C.useState(null),
      _ = x?.ownerDocument ?? globalThis?.document,
      [, S] = C.useState({}),
      E = wr(n, (R) => v(R)),
      b = Array.from(m.layers),
      [w] = [...m.layersWithOutsidePointerEventsDisabled].slice(-1),
      T = b.indexOf(w),
      j = x ? b.indexOf(x) : -1,
      A = m.layersWithOutsidePointerEventsDisabled.size > 0,
      M = j >= T,
      D = K4((R) => {
        const k = R.target,
          H = [...m.branches].some((F) => F.contains(k));
        !M || H || (o?.(R), u?.(R), R.defaultPrevented || d?.());
      }, _),
      U = W4((R) => {
        const k = R.target;
        [...m.branches].some((F) => F.contains(k)) ||
          (c?.(R), u?.(R), R.defaultPrevented || d?.());
      }, _);
    return (
      G4((R) => {
        j === m.layers.size - 1 &&
          (s?.(R), !R.defaultPrevented && d && (R.preventDefault(), d()));
      }, _),
      C.useEffect(() => {
        if (x)
          return (
            a &&
              (m.layersWithOutsidePointerEventsDisabled.size === 0 &&
                ((hy = _.body.style.pointerEvents),
                (_.body.style.pointerEvents = "none")),
              m.layersWithOutsidePointerEventsDisabled.add(x)),
            m.layers.add(x),
            py(),
            () => {
              a &&
                m.layersWithOutsidePointerEventsDisabled.size === 1 &&
                (_.body.style.pointerEvents = hy);
            }
          );
      }, [x, _, a, m]),
      C.useEffect(
        () => () => {
          x &&
            (m.layers.delete(x),
            m.layersWithOutsidePointerEventsDisabled.delete(x),
            py());
        },
        [x, m],
      ),
      C.useEffect(() => {
        const R = () => S({});
        return (
          document.addEventListener(fm, R),
          () => document.removeEventListener(fm, R)
        );
      }, []),
      g.jsx(Ws.div, {
        ...p,
        ref: E,
        style: {
          pointerEvents: A ? (M ? "auto" : "none") : void 0,
          ...r.style,
        },
        onFocusCapture: Oi(r.onFocusCapture, U.onFocusCapture),
        onBlurCapture: Oi(r.onBlurCapture, U.onBlurCapture),
        onPointerDownCapture: Oi(
          r.onPointerDownCapture,
          D.onPointerDownCapture,
        ),
      })
    );
  });
r2.displayName = X4;
var F4 = "DismissableLayerBranch",
  Z4 = C.forwardRef((r, n) => {
    const a = C.useContext(i2),
      s = C.useRef(null),
      o = wr(n, s);
    return (
      C.useEffect(() => {
        const c = s.current;
        if (c)
          return (
            a.branches.add(c),
            () => {
              a.branches.delete(c);
            }
          );
      }, [a.branches]),
      g.jsx(Ws.div, { ...r, ref: o })
    );
  });
Z4.displayName = F4;
function K4(r, n = globalThis?.document) {
  const a = mc(r),
    s = C.useRef(!1),
    o = C.useRef(() => {});
  return (
    C.useEffect(() => {
      const c = (d) => {
          if (d.target && !s.current) {
            let p = function () {
              o2(Q4, a, m, { discrete: !0 });
            };
            const m = { originalEvent: d };
            d.pointerType === "touch"
              ? (n.removeEventListener("click", o.current),
                (o.current = p),
                n.addEventListener("click", o.current, { once: !0 }))
              : p();
          } else n.removeEventListener("click", o.current);
          s.current = !1;
        },
        u = window.setTimeout(() => {
          n.addEventListener("pointerdown", c);
        }, 0);
      return () => {
        (window.clearTimeout(u),
          n.removeEventListener("pointerdown", c),
          n.removeEventListener("click", o.current));
      };
    }, [n, a]),
    { onPointerDownCapture: () => (s.current = !0) }
  );
}
function W4(r, n = globalThis?.document) {
  const a = mc(r),
    s = C.useRef(!1);
  return (
    C.useEffect(() => {
      const o = (c) => {
        c.target &&
          !s.current &&
          o2($4, a, { originalEvent: c }, { discrete: !1 });
      };
      return (
        n.addEventListener("focusin", o),
        () => n.removeEventListener("focusin", o)
      );
    }, [n, a]),
    {
      onFocusCapture: () => (s.current = !0),
      onBlurCapture: () => (s.current = !1),
    }
  );
}
function py() {
  const r = new CustomEvent(fm);
  document.dispatchEvent(r);
}
function o2(r, n, a, { discrete: s }) {
  const o = a.originalEvent.target,
    c = new CustomEvent(r, { bubbles: !1, cancelable: !0, detail: a });
  (n && o.addEventListener(r, n, { once: !0 }),
    s ? V4(o, c) : o.dispatchEvent(c));
}
var Rp = "focusScope.autoFocusOnMount",
  Mp = "focusScope.autoFocusOnUnmount",
  my = { bubbles: !1, cancelable: !0 },
  J4 = "FocusScope",
  l2 = C.forwardRef((r, n) => {
    const {
        loop: a = !1,
        trapped: s = !1,
        onMountAutoFocus: o,
        onUnmountAutoFocus: c,
        ...u
      } = r,
      [d, p] = C.useState(null),
      m = mc(o),
      x = mc(c),
      v = C.useRef(null),
      _ = wr(n, (b) => p(b)),
      S = C.useRef({
        paused: !1,
        pause() {
          this.paused = !0;
        },
        resume() {
          this.paused = !1;
        },
      }).current;
    (C.useEffect(() => {
      if (s) {
        let b = function (A) {
            if (S.paused || !d) return;
            const M = A.target;
            d.contains(M) ? (v.current = M) : Ci(v.current, { select: !0 });
          },
          w = function (A) {
            if (S.paused || !d) return;
            const M = A.relatedTarget;
            M !== null && (d.contains(M) || Ci(v.current, { select: !0 }));
          },
          T = function (A) {
            if (document.activeElement === document.body)
              for (const D of A) D.removedNodes.length > 0 && Ci(d);
          };
        (document.addEventListener("focusin", b),
          document.addEventListener("focusout", w));
        const j = new MutationObserver(T);
        return (
          d && j.observe(d, { childList: !0, subtree: !0 }),
          () => {
            (document.removeEventListener("focusin", b),
              document.removeEventListener("focusout", w),
              j.disconnect());
          }
        );
      }
    }, [s, d, S.paused]),
      C.useEffect(() => {
        if (d) {
          xy.add(S);
          const b = document.activeElement;
          if (!d.contains(b)) {
            const T = new CustomEvent(Rp, my);
            (d.addEventListener(Rp, m),
              d.dispatchEvent(T),
              T.defaultPrevented ||
                (I4(sj(c2(d)), { select: !0 }),
                document.activeElement === b && Ci(d)));
          }
          return () => {
            (d.removeEventListener(Rp, m),
              setTimeout(() => {
                const T = new CustomEvent(Mp, my);
                (d.addEventListener(Mp, x),
                  d.dispatchEvent(T),
                  T.defaultPrevented || Ci(b ?? document.body, { select: !0 }),
                  d.removeEventListener(Mp, x),
                  xy.remove(S));
              }, 0));
          };
        }
      }, [d, m, x, S]));
    const E = C.useCallback(
      (b) => {
        if ((!a && !s) || S.paused) return;
        const w = b.key === "Tab" && !b.altKey && !b.ctrlKey && !b.metaKey,
          T = document.activeElement;
        if (w && T) {
          const j = b.currentTarget,
            [A, M] = ej(j);
          A && M
            ? !b.shiftKey && T === M
              ? (b.preventDefault(), a && Ci(A, { select: !0 }))
              : b.shiftKey &&
                T === A &&
                (b.preventDefault(), a && Ci(M, { select: !0 }))
            : T === j && b.preventDefault();
        }
      },
      [a, s, S.paused],
    );
    return g.jsx(Ws.div, { tabIndex: -1, ...u, ref: _, onKeyDown: E });
  });
l2.displayName = J4;
function I4(r, { select: n = !1 } = {}) {
  const a = document.activeElement;
  for (const s of r)
    if ((Ci(s, { select: n }), document.activeElement !== a)) return;
}
function ej(r) {
  const n = c2(r),
    a = gy(n, r),
    s = gy(n.reverse(), r);
  return [a, s];
}
function c2(r) {
  const n = [],
    a = document.createTreeWalker(r, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (s) => {
        const o = s.tagName === "INPUT" && s.type === "hidden";
        return s.disabled || s.hidden || o
          ? NodeFilter.FILTER_SKIP
          : s.tabIndex >= 0
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
      },
    });
  for (; a.nextNode();) n.push(a.currentNode);
  return n;
}
function gy(r, n) {
  for (const a of r) if (!tj(a, { upTo: n })) return a;
}
function tj(r, { upTo: n }) {
  if (getComputedStyle(r).visibility === "hidden") return !0;
  for (; r;) {
    if (n !== void 0 && r === n) return !1;
    if (getComputedStyle(r).display === "none") return !0;
    r = r.parentElement;
  }
  return !1;
}
function nj(r) {
  return r instanceof HTMLInputElement && "select" in r;
}
function Ci(r, { select: n = !1 } = {}) {
  if (r && r.focus) {
    const a = document.activeElement;
    (r.focus({ preventScroll: !0 }), r !== a && nj(r) && n && r.select());
  }
}
var xy = aj();
function aj() {
  let r = [];
  return {
    add(n) {
      const a = r[0];
      (n !== a && a?.pause(), (r = vy(r, n)), r.unshift(n));
    },
    remove(n) {
      ((r = vy(r, n)), r[0]?.resume());
    },
  };
}
function vy(r, n) {
  const a = [...r],
    s = a.indexOf(n);
  return (s !== -1 && a.splice(s, 1), a);
}
function sj(r) {
  return r.filter((n) => n.tagName !== "A");
}
var ij = "Portal",
  u2 = C.forwardRef((r, n) => {
    const { container: a, ...s } = r,
      [o, c] = C.useState(!1);
    pc(() => c(!0), []);
    const u = a || (o && globalThis?.document?.body);
    return u ? k4.createPortal(g.jsx(Ws.div, { ...s, ref: n }), u) : null;
  });
u2.displayName = ij;
function rj(r, n) {
  return C.useReducer((a, s) => n[a][s] ?? a, r);
}
var $d = (r) => {
  const { present: n, children: a } = r,
    s = oj(n),
    o =
      typeof a == "function" ? a({ present: s.isPresent }) : C.Children.only(a),
    c = wr(s.ref, lj(o));
  return typeof a == "function" || s.isPresent
    ? C.cloneElement(o, { ref: c })
    : null;
};
$d.displayName = "Presence";
function oj(r) {
  const [n, a] = C.useState(),
    s = C.useRef(null),
    o = C.useRef(r),
    c = C.useRef("none"),
    u = r ? "mounted" : "unmounted",
    [d, p] = rj(u, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    C.useEffect(() => {
      const m = Iu(s.current);
      c.current = d === "mounted" ? m : "none";
    }, [d]),
    pc(() => {
      const m = s.current,
        x = o.current;
      if (x !== r) {
        const _ = c.current,
          S = Iu(m);
        (r
          ? p("MOUNT")
          : S === "none" || m?.display === "none"
            ? p("UNMOUNT")
            : p(x && _ !== S ? "ANIMATION_OUT" : "UNMOUNT"),
          (o.current = r));
      }
    }, [r, p]),
    pc(() => {
      if (n) {
        let m;
        const x = n.ownerDocument.defaultView ?? window,
          v = (S) => {
            const b = Iu(s.current).includes(CSS.escape(S.animationName));
            if (S.target === n && b && (p("ANIMATION_END"), !o.current)) {
              const w = n.style.animationFillMode;
              ((n.style.animationFillMode = "forwards"),
                (m = x.setTimeout(() => {
                  n.style.animationFillMode === "forwards" &&
                    (n.style.animationFillMode = w);
                })));
            }
          },
          _ = (S) => {
            S.target === n && (c.current = Iu(s.current));
          };
        return (
          n.addEventListener("animationstart", _),
          n.addEventListener("animationcancel", v),
          n.addEventListener("animationend", v),
          () => {
            (x.clearTimeout(m),
              n.removeEventListener("animationstart", _),
              n.removeEventListener("animationcancel", v),
              n.removeEventListener("animationend", v));
          }
        );
      } else p("ANIMATION_END");
    }, [n, p]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(d),
      ref: C.useCallback((m) => {
        ((s.current = m ? getComputedStyle(m) : null), a(m));
      }, []),
    }
  );
}
function Iu(r) {
  return r?.animationName || "none";
}
function lj(r) {
  let n = Object.getOwnPropertyDescriptor(r.props, "ref")?.get,
    a = n && "isReactWarning" in n && n.isReactWarning;
  return a
    ? r.ref
    : ((n = Object.getOwnPropertyDescriptor(r, "ref")?.get),
      (a = n && "isReactWarning" in n && n.isReactWarning),
      a ? r.props.ref : r.props.ref || r.ref);
}
var zp = 0;
function cj() {
  C.useEffect(() => {
    const r = document.querySelectorAll("[data-radix-focus-guard]");
    return (
      document.body.insertAdjacentElement("afterbegin", r[0] ?? yy()),
      document.body.insertAdjacentElement("beforeend", r[1] ?? yy()),
      zp++,
      () => {
        (zp === 1 &&
          document
            .querySelectorAll("[data-radix-focus-guard]")
            .forEach((n) => n.remove()),
          zp--);
      }
    );
  }, []);
}
function yy() {
  const r = document.createElement("span");
  return (
    r.setAttribute("data-radix-focus-guard", ""),
    (r.tabIndex = 0),
    (r.style.outline = "none"),
    (r.style.opacity = "0"),
    (r.style.position = "fixed"),
    (r.style.pointerEvents = "none"),
    r
  );
}
var gs = function () {
  return (
    (gs =
      Object.assign ||
      function (n) {
        for (var a, s = 1, o = arguments.length; s < o; s++) {
          a = arguments[s];
          for (var c in a)
            Object.prototype.hasOwnProperty.call(a, c) && (n[c] = a[c]);
        }
        return n;
      }),
    gs.apply(this, arguments)
  );
};
function d2(r, n) {
  var a = {};
  for (var s in r)
    Object.prototype.hasOwnProperty.call(r, s) &&
      n.indexOf(s) < 0 &&
      (a[s] = r[s]);
  if (r != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, s = Object.getOwnPropertySymbols(r); o < s.length; o++)
      n.indexOf(s[o]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(r, s[o]) &&
        (a[s[o]] = r[s[o]]);
  return a;
}
function uj(r, n, a) {
  if (a || arguments.length === 2)
    for (var s = 0, o = n.length, c; s < o; s++)
      (c || !(s in n)) &&
        (c || (c = Array.prototype.slice.call(n, 0, s)), (c[s] = n[s]));
  return r.concat(c || Array.prototype.slice.call(n));
}
var md = "right-scroll-bar-position",
  gd = "width-before-scroll-bar",
  dj = "with-scroll-bars-hidden",
  fj = "--removed-body-scroll-bar-size";
function Op(r, n) {
  return (typeof r == "function" ? r(n) : r && (r.current = n), r);
}
function hj(r, n) {
  var a = C.useState(function () {
    return {
      value: r,
      callback: n,
      facade: {
        get current() {
          return a.value;
        },
        set current(s) {
          var o = a.value;
          o !== s && ((a.value = s), a.callback(s, o));
        },
      },
    };
  })[0];
  return ((a.callback = n), a.facade);
}
var pj = typeof window < "u" ? C.useLayoutEffect : C.useEffect,
  by = new WeakMap();
function mj(r, n) {
  var a = hj(null, function (s) {
    return r.forEach(function (o) {
      return Op(o, s);
    });
  });
  return (
    pj(
      function () {
        var s = by.get(a);
        if (s) {
          var o = new Set(s),
            c = new Set(r),
            u = a.current;
          (o.forEach(function (d) {
            c.has(d) || Op(d, null);
          }),
            c.forEach(function (d) {
              o.has(d) || Op(d, u);
            }));
        }
        by.set(a, r);
      },
      [r],
    ),
    a
  );
}
function gj(r) {
  return r;
}
function xj(r, n) {
  n === void 0 && (n = gj);
  var a = [],
    s = !1,
    o = {
      read: function () {
        if (s)
          throw new Error(
            "Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.",
          );
        return a.length ? a[a.length - 1] : r;
      },
      useMedium: function (c) {
        var u = n(c, s);
        return (
          a.push(u),
          function () {
            a = a.filter(function (d) {
              return d !== u;
            });
          }
        );
      },
      assignSyncMedium: function (c) {
        for (s = !0; a.length;) {
          var u = a;
          ((a = []), u.forEach(c));
        }
        a = {
          push: function (d) {
            return c(d);
          },
          filter: function () {
            return a;
          },
        };
      },
      assignMedium: function (c) {
        s = !0;
        var u = [];
        if (a.length) {
          var d = a;
          ((a = []), d.forEach(c), (u = a));
        }
        var p = function () {
            var x = u;
            ((u = []), x.forEach(c));
          },
          m = function () {
            return Promise.resolve().then(p);
          };
        (m(),
          (a = {
            push: function (x) {
              (u.push(x), m());
            },
            filter: function (x) {
              return ((u = u.filter(x)), a);
            },
          }));
      },
    };
  return o;
}
function vj(r) {
  r === void 0 && (r = {});
  var n = xj(null);
  return ((n.options = gs({ async: !0, ssr: !1 }, r)), n);
}
var f2 = function (r) {
  var n = r.sideCar,
    a = d2(r, ["sideCar"]);
  if (!n)
    throw new Error(
      "Sidecar: please provide `sideCar` property to import the right car",
    );
  var s = n.read();
  if (!s) throw new Error("Sidecar medium not found");
  return C.createElement(s, gs({}, a));
};
f2.isSideCarExport = !0;
function yj(r, n) {
  return (r.useMedium(n), f2);
}
var h2 = vj(),
  Dp = function () {},
  Fd = C.forwardRef(function (r, n) {
    var a = C.useRef(null),
      s = C.useState({
        onScrollCapture: Dp,
        onWheelCapture: Dp,
        onTouchMoveCapture: Dp,
      }),
      o = s[0],
      c = s[1],
      u = r.forwardProps,
      d = r.children,
      p = r.className,
      m = r.removeScrollBar,
      x = r.enabled,
      v = r.shards,
      _ = r.sideCar,
      S = r.noRelative,
      E = r.noIsolation,
      b = r.inert,
      w = r.allowPinchZoom,
      T = r.as,
      j = T === void 0 ? "div" : T,
      A = r.gapMode,
      M = d2(r, [
        "forwardProps",
        "children",
        "className",
        "removeScrollBar",
        "enabled",
        "shards",
        "sideCar",
        "noRelative",
        "noIsolation",
        "inert",
        "allowPinchZoom",
        "as",
        "gapMode",
      ]),
      D = _,
      U = mj([a, n]),
      R = gs(gs({}, M), o);
    return C.createElement(
      C.Fragment,
      null,
      x &&
        C.createElement(D, {
          sideCar: h2,
          removeScrollBar: m,
          shards: v,
          noRelative: S,
          noIsolation: E,
          inert: b,
          setCallbacks: c,
          allowPinchZoom: !!w,
          lockRef: a,
          gapMode: A,
        }),
      u
        ? C.cloneElement(C.Children.only(d), gs(gs({}, R), { ref: U }))
        : C.createElement(j, gs({}, R, { className: p, ref: U }), d),
    );
  });
Fd.defaultProps = { enabled: !0, removeScrollBar: !0, inert: !1 };
Fd.classNames = { fullWidth: gd, zeroRight: md };
var bj = function () {
  if (typeof __webpack_nonce__ < "u") return __webpack_nonce__;
};
function _j() {
  if (!document) return null;
  var r = document.createElement("style");
  r.type = "text/css";
  var n = bj();
  return (n && r.setAttribute("nonce", n), r);
}
function Sj(r, n) {
  r.styleSheet
    ? (r.styleSheet.cssText = n)
    : r.appendChild(document.createTextNode(n));
}
function wj(r) {
  var n = document.head || document.getElementsByTagName("head")[0];
  n.appendChild(r);
}
var Cj = function () {
    var r = 0,
      n = null;
    return {
      add: function (a) {
        (r == 0 && (n = _j()) && (Sj(n, a), wj(n)), r++);
      },
      remove: function () {
        (r--,
          !r && n && (n.parentNode && n.parentNode.removeChild(n), (n = null)));
      },
    };
  },
  Ej = function () {
    var r = Cj();
    return function (n, a) {
      C.useEffect(
        function () {
          return (
            r.add(n),
            function () {
              r.remove();
            }
          );
        },
        [n && a],
      );
    };
  },
  p2 = function () {
    var r = Ej(),
      n = function (a) {
        var s = a.styles,
          o = a.dynamic;
        return (r(s, o), null);
      };
    return n;
  },
  Nj = { left: 0, top: 0, right: 0, gap: 0 },
  kp = function (r) {
    return parseInt(r || "", 10) || 0;
  },
  Tj = function (r) {
    var n = window.getComputedStyle(document.body),
      a = n[r === "padding" ? "paddingLeft" : "marginLeft"],
      s = n[r === "padding" ? "paddingTop" : "marginTop"],
      o = n[r === "padding" ? "paddingRight" : "marginRight"];
    return [kp(a), kp(s), kp(o)];
  },
  Aj = function (r) {
    if ((r === void 0 && (r = "margin"), typeof window > "u")) return Nj;
    var n = Tj(r),
      a = document.documentElement.clientWidth,
      s = window.innerWidth;
    return {
      left: n[0],
      top: n[1],
      right: n[2],
      gap: Math.max(0, s - a + n[2] - n[0]),
    };
  },
  jj = p2(),
  No = "data-scroll-locked",
  Rj = function (r, n, a, s) {
    var o = r.left,
      c = r.top,
      u = r.right,
      d = r.gap;
    return (
      a === void 0 && (a = "margin"),
      `
  .`
        .concat(
          dj,
          ` {
   overflow: hidden `,
        )
        .concat(
          s,
          `;
   padding-right: `,
        )
        .concat(d, "px ")
        .concat(
          s,
          `;
  }
  body[`,
        )
        .concat(
          No,
          `] {
    overflow: hidden `,
        )
        .concat(
          s,
          `;
    overscroll-behavior: contain;
    `,
        )
        .concat(
          [
            n && "position: relative ".concat(s, ";"),
            a === "margin" &&
              `
    padding-left: `
                .concat(
                  o,
                  `px;
    padding-top: `,
                )
                .concat(
                  c,
                  `px;
    padding-right: `,
                )
                .concat(
                  u,
                  `px;
    margin-left:0;
    margin-top:0;
    margin-right: `,
                )
                .concat(d, "px ")
                .concat(
                  s,
                  `;
    `,
                ),
            a === "padding" &&
              "padding-right: ".concat(d, "px ").concat(s, ";"),
          ]
            .filter(Boolean)
            .join(""),
          `
  }
  
  .`,
        )
        .concat(
          md,
          ` {
    right: `,
        )
        .concat(d, "px ")
        .concat(
          s,
          `;
  }
  
  .`,
        )
        .concat(
          gd,
          ` {
    margin-right: `,
        )
        .concat(d, "px ")
        .concat(
          s,
          `;
  }
  
  .`,
        )
        .concat(md, " .")
        .concat(
          md,
          ` {
    right: 0 `,
        )
        .concat(
          s,
          `;
  }
  
  .`,
        )
        .concat(gd, " .")
        .concat(
          gd,
          ` {
    margin-right: 0 `,
        )
        .concat(
          s,
          `;
  }
  
  body[`,
        )
        .concat(
          No,
          `] {
    `,
        )
        .concat(fj, ": ")
        .concat(
          d,
          `px;
  }
`,
        )
    );
  },
  _y = function () {
    var r = parseInt(document.body.getAttribute(No) || "0", 10);
    return isFinite(r) ? r : 0;
  },
  Mj = function () {
    C.useEffect(function () {
      return (
        document.body.setAttribute(No, (_y() + 1).toString()),
        function () {
          var r = _y() - 1;
          r <= 0
            ? document.body.removeAttribute(No)
            : document.body.setAttribute(No, r.toString());
        }
      );
    }, []);
  },
  zj = function (r) {
    var n = r.noRelative,
      a = r.noImportant,
      s = r.gapMode,
      o = s === void 0 ? "margin" : s;
    Mj();
    var c = C.useMemo(
      function () {
        return Aj(o);
      },
      [o],
    );
    return C.createElement(jj, { styles: Rj(c, !n, o, a ? "" : "!important") });
  },
  hm = !1;
if (typeof window < "u")
  try {
    var ed = Object.defineProperty({}, "passive", {
      get: function () {
        return ((hm = !0), !0);
      },
    });
    (window.addEventListener("test", ed, ed),
      window.removeEventListener("test", ed, ed));
  } catch {
    hm = !1;
  }
var co = hm ? { passive: !1 } : !1,
  Oj = function (r) {
    return r.tagName === "TEXTAREA";
  },
  m2 = function (r, n) {
    if (!(r instanceof Element)) return !1;
    var a = window.getComputedStyle(r);
    return (
      a[n] !== "hidden" &&
      !(a.overflowY === a.overflowX && !Oj(r) && a[n] === "visible")
    );
  },
  Dj = function (r) {
    return m2(r, "overflowY");
  },
  kj = function (r) {
    return m2(r, "overflowX");
  },
  Sy = function (r, n) {
    var a = n.ownerDocument,
      s = n;
    do {
      typeof ShadowRoot < "u" && s instanceof ShadowRoot && (s = s.host);
      var o = g2(r, s);
      if (o) {
        var c = x2(r, s),
          u = c[1],
          d = c[2];
        if (u > d) return !0;
      }
      s = s.parentNode;
    } while (s && s !== a.body);
    return !1;
  },
  Lj = function (r) {
    var n = r.scrollTop,
      a = r.scrollHeight,
      s = r.clientHeight;
    return [n, a, s];
  },
  Pj = function (r) {
    var n = r.scrollLeft,
      a = r.scrollWidth,
      s = r.clientWidth;
    return [n, a, s];
  },
  g2 = function (r, n) {
    return r === "v" ? Dj(n) : kj(n);
  },
  x2 = function (r, n) {
    return r === "v" ? Lj(n) : Pj(n);
  },
  Uj = function (r, n) {
    return r === "h" && n === "rtl" ? -1 : 1;
  },
  Bj = function (r, n, a, s, o) {
    var c = Uj(r, window.getComputedStyle(n).direction),
      u = c * s,
      d = a.target,
      p = n.contains(d),
      m = !1,
      x = u > 0,
      v = 0,
      _ = 0;
    do {
      if (!d) break;
      var S = x2(r, d),
        E = S[0],
        b = S[1],
        w = S[2],
        T = b - w - c * E;
      (E || T) && g2(r, d) && ((v += T), (_ += E));
      var j = d.parentNode;
      d = j && j.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? j.host : j;
    } while ((!p && d !== document.body) || (p && (n.contains(d) || n === d)));
    return (((x && Math.abs(v) < 1) || (!x && Math.abs(_) < 1)) && (m = !0), m);
  },
  td = function (r) {
    return "changedTouches" in r
      ? [r.changedTouches[0].clientX, r.changedTouches[0].clientY]
      : [0, 0];
  },
  wy = function (r) {
    return [r.deltaX, r.deltaY];
  },
  Cy = function (r) {
    return r && "current" in r ? r.current : r;
  },
  qj = function (r, n) {
    return r[0] === n[0] && r[1] === n[1];
  },
  Hj = function (r) {
    return `
  .block-interactivity-`
      .concat(
        r,
        ` {pointer-events: none;}
  .allow-interactivity-`,
      )
      .concat(
        r,
        ` {pointer-events: all;}
`,
      );
  },
  Yj = 0,
  uo = [];
function Vj(r) {
  var n = C.useRef([]),
    a = C.useRef([0, 0]),
    s = C.useRef(),
    o = C.useState(Yj++)[0],
    c = C.useState(p2)[0],
    u = C.useRef(r);
  (C.useEffect(
    function () {
      u.current = r;
    },
    [r],
  ),
    C.useEffect(
      function () {
        if (r.inert) {
          document.body.classList.add("block-interactivity-".concat(o));
          var b = uj([r.lockRef.current], (r.shards || []).map(Cy), !0).filter(
            Boolean,
          );
          return (
            b.forEach(function (w) {
              return w.classList.add("allow-interactivity-".concat(o));
            }),
            function () {
              (document.body.classList.remove("block-interactivity-".concat(o)),
                b.forEach(function (w) {
                  return w.classList.remove("allow-interactivity-".concat(o));
                }));
            }
          );
        }
      },
      [r.inert, r.lockRef.current, r.shards],
    ));
  var d = C.useCallback(function (b, w) {
      if (
        ("touches" in b && b.touches.length === 2) ||
        (b.type === "wheel" && b.ctrlKey)
      )
        return !u.current.allowPinchZoom;
      var T = td(b),
        j = a.current,
        A = "deltaX" in b ? b.deltaX : j[0] - T[0],
        M = "deltaY" in b ? b.deltaY : j[1] - T[1],
        D,
        U = b.target,
        R = Math.abs(A) > Math.abs(M) ? "h" : "v";
      if ("touches" in b && R === "h" && U.type === "range") return !1;
      var k = window.getSelection(),
        H = k && k.anchorNode,
        F = H ? H === U || H.contains(U) : !1;
      if (F) return !1;
      var ae = Sy(R, U);
      if (!ae) return !0;
      if ((ae ? (D = R) : ((D = R === "v" ? "h" : "v"), (ae = Sy(R, U))), !ae))
        return !1;
      if (
        (!s.current && "changedTouches" in b && (A || M) && (s.current = D), !D)
      )
        return !0;
      var ee = s.current || D;
      return Bj(ee, w, b, ee === "h" ? A : M);
    }, []),
    p = C.useCallback(function (b) {
      var w = b;
      if (!(!uo.length || uo[uo.length - 1] !== c)) {
        var T = "deltaY" in w ? wy(w) : td(w),
          j = n.current.filter(function (D) {
            return (
              D.name === w.type &&
              (D.target === w.target || w.target === D.shadowParent) &&
              qj(D.delta, T)
            );
          })[0];
        if (j && j.should) {
          w.cancelable && w.preventDefault();
          return;
        }
        if (!j) {
          var A = (u.current.shards || [])
              .map(Cy)
              .filter(Boolean)
              .filter(function (D) {
                return D.contains(w.target);
              }),
            M = A.length > 0 ? d(w, A[0]) : !u.current.noIsolation;
          M && w.cancelable && w.preventDefault();
        }
      }
    }, []),
    m = C.useCallback(function (b, w, T, j) {
      var A = { name: b, delta: w, target: T, should: j, shadowParent: Gj(T) };
      (n.current.push(A),
        setTimeout(function () {
          n.current = n.current.filter(function (M) {
            return M !== A;
          });
        }, 1));
    }, []),
    x = C.useCallback(function (b) {
      ((a.current = td(b)), (s.current = void 0));
    }, []),
    v = C.useCallback(function (b) {
      m(b.type, wy(b), b.target, d(b, r.lockRef.current));
    }, []),
    _ = C.useCallback(function (b) {
      m(b.type, td(b), b.target, d(b, r.lockRef.current));
    }, []);
  C.useEffect(function () {
    return (
      uo.push(c),
      r.setCallbacks({
        onScrollCapture: v,
        onWheelCapture: v,
        onTouchMoveCapture: _,
      }),
      document.addEventListener("wheel", p, co),
      document.addEventListener("touchmove", p, co),
      document.addEventListener("touchstart", x, co),
      function () {
        ((uo = uo.filter(function (b) {
          return b !== c;
        })),
          document.removeEventListener("wheel", p, co),
          document.removeEventListener("touchmove", p, co),
          document.removeEventListener("touchstart", x, co));
      }
    );
  }, []);
  var S = r.removeScrollBar,
    E = r.inert;
  return C.createElement(
    C.Fragment,
    null,
    E ? C.createElement(c, { styles: Hj(o) }) : null,
    S
      ? C.createElement(zj, { noRelative: r.noRelative, gapMode: r.gapMode })
      : null,
  );
}
function Gj(r) {
  for (var n = null; r !== null;)
    (r instanceof ShadowRoot && ((n = r.host), (r = r.host)),
      (r = r.parentNode));
  return n;
}
const Xj = yj(h2, Vj);
var v2 = C.forwardRef(function (r, n) {
  return C.createElement(Fd, gs({}, r, { ref: n, sideCar: Xj }));
});
v2.classNames = Fd.classNames;
var Qj = function (r) {
    if (typeof document > "u") return null;
    var n = Array.isArray(r) ? r[0] : r;
    return n.ownerDocument.body;
  },
  fo = new WeakMap(),
  nd = new WeakMap(),
  ad = {},
  Lp = 0,
  y2 = function (r) {
    return r && (r.host || y2(r.parentNode));
  },
  $j = function (r, n) {
    return n
      .map(function (a) {
        if (r.contains(a)) return a;
        var s = y2(a);
        return s && r.contains(s)
          ? s
          : (console.error(
              "aria-hidden",
              a,
              "in not contained inside",
              r,
              ". Doing nothing",
            ),
            null);
      })
      .filter(function (a) {
        return !!a;
      });
  },
  Fj = function (r, n, a, s) {
    var o = $j(n, Array.isArray(r) ? r : [r]);
    ad[a] || (ad[a] = new WeakMap());
    var c = ad[a],
      u = [],
      d = new Set(),
      p = new Set(o),
      m = function (v) {
        !v || d.has(v) || (d.add(v), m(v.parentNode));
      };
    o.forEach(m);
    var x = function (v) {
      !v ||
        p.has(v) ||
        Array.prototype.forEach.call(v.children, function (_) {
          if (d.has(_)) x(_);
          else
            try {
              var S = _.getAttribute(s),
                E = S !== null && S !== "false",
                b = (fo.get(_) || 0) + 1,
                w = (c.get(_) || 0) + 1;
              (fo.set(_, b),
                c.set(_, w),
                u.push(_),
                b === 1 && E && nd.set(_, !0),
                w === 1 && _.setAttribute(a, "true"),
                E || _.setAttribute(s, "true"));
            } catch (T) {
              console.error("aria-hidden: cannot operate on ", _, T);
            }
        });
    };
    return (
      x(n),
      d.clear(),
      Lp++,
      function () {
        (u.forEach(function (v) {
          var _ = fo.get(v) - 1,
            S = c.get(v) - 1;
          (fo.set(v, _),
            c.set(v, S),
            _ || (nd.has(v) || v.removeAttribute(s), nd.delete(v)),
            S || v.removeAttribute(a));
        }),
          Lp--,
          Lp ||
            ((fo = new WeakMap()),
            (fo = new WeakMap()),
            (nd = new WeakMap()),
            (ad = {})));
      }
    );
  },
  Zj = function (r, n, a) {
    a === void 0 && (a = "data-aria-hidden");
    var s = Array.from(Array.isArray(r) ? r : [r]),
      o = Qj(r);
    return o
      ? (s.push.apply(s, Array.from(o.querySelectorAll("[aria-live], script"))),
        Fj(s, o, a, "aria-hidden"))
      : function () {
          return null;
        };
  };
function Kj(r) {
  const n = Wj(r),
    a = C.forwardRef((s, o) => {
      const { children: c, ...u } = s,
        d = C.Children.toArray(c),
        p = d.find(Ij);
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
function Wj(r) {
  const n = C.forwardRef((a, s) => {
    const { children: o, ...c } = a;
    if (C.isValidElement(o)) {
      const u = tR(o),
        d = eR(c, o.props);
      return (
        o.type !== C.Fragment && (d.ref = s ? Xd(s, u) : u),
        C.cloneElement(o, d)
      );
    }
    return C.Children.count(o) > 1 ? C.Children.only(null) : null;
  });
  return ((n.displayName = `${r}.SlotClone`), n);
}
var Jj = Symbol("radix.slottable");
function Ij(r) {
  return (
    C.isValidElement(r) &&
    typeof r.type == "function" &&
    "__radixId" in r.type &&
    r.type.__radixId === Jj
  );
}
function eR(r, n) {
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
function tR(r) {
  let n = Object.getOwnPropertyDescriptor(r.props, "ref")?.get,
    a = n && "isReactWarning" in n && n.isReactWarning;
  return a
    ? r.ref
    : ((n = Object.getOwnPropertyDescriptor(r, "ref")?.get),
      (a = n && "isReactWarning" in n && n.isReactWarning),
      a ? r.props.ref : r.props.ref || r.ref);
}
var Zd = "Dialog",
  [b2] = T4(Zd),
  [nR, ss] = b2(Zd),
  _2 = (r) => {
    const {
        __scopeDialog: n,
        children: a,
        open: s,
        defaultOpen: o,
        onOpenChange: c,
        modal: u = !0,
      } = r,
      d = C.useRef(null),
      p = C.useRef(null),
      [m, x] = z4({ prop: s, defaultProp: o ?? !1, onChange: c, caller: Zd });
    return g.jsx(nR, {
      scope: n,
      triggerRef: d,
      contentRef: p,
      contentId: jp(),
      titleId: jp(),
      descriptionId: jp(),
      open: m,
      onOpenChange: x,
      onOpenToggle: C.useCallback(() => x((v) => !v), [x]),
      modal: u,
      children: a,
    });
  };
_2.displayName = Zd;
var S2 = "DialogTrigger",
  w2 = C.forwardRef((r, n) => {
    const { __scopeDialog: a, ...s } = r,
      o = ss(S2, a),
      c = wr(n, o.triggerRef);
    return g.jsx(Ws.button, {
      type: "button",
      "aria-haspopup": "dialog",
      "aria-expanded": o.open,
      "aria-controls": o.contentId,
      "data-state": cg(o.open),
      ...s,
      ref: c,
      onClick: Oi(r.onClick, o.onOpenToggle),
    });
  });
w2.displayName = S2;
var og = "DialogPortal",
  [aR, C2] = b2(og, { forceMount: void 0 }),
  E2 = (r) => {
    const { __scopeDialog: n, forceMount: a, children: s, container: o } = r,
      c = ss(og, n);
    return g.jsx(aR, {
      scope: n,
      forceMount: a,
      children: C.Children.map(s, (u) =>
        g.jsx($d, {
          present: a || c.open,
          children: g.jsx(u2, { asChild: !0, container: o, children: u }),
        }),
      ),
    });
  };
E2.displayName = og;
var Od = "DialogOverlay",
  N2 = C.forwardRef((r, n) => {
    const a = C2(Od, r.__scopeDialog),
      { forceMount: s = a.forceMount, ...o } = r,
      c = ss(Od, r.__scopeDialog);
    return c.modal
      ? g.jsx($d, {
          present: s || c.open,
          children: g.jsx(iR, { ...o, ref: n }),
        })
      : null;
  });
N2.displayName = Od;
var sR = Kj("DialogOverlay.RemoveScroll"),
  iR = C.forwardRef((r, n) => {
    const { __scopeDialog: a, ...s } = r,
      o = ss(Od, a);
    return g.jsx(v2, {
      as: sR,
      allowPinchZoom: !0,
      shards: [o.contentRef],
      children: g.jsx(Ws.div, {
        "data-state": cg(o.open),
        ...s,
        ref: n,
        style: { pointerEvents: "auto", ...s.style },
      }),
    });
  }),
  _r = "DialogContent",
  T2 = C.forwardRef((r, n) => {
    const a = C2(_r, r.__scopeDialog),
      { forceMount: s = a.forceMount, ...o } = r,
      c = ss(_r, r.__scopeDialog);
    return g.jsx($d, {
      present: s || c.open,
      children: c.modal
        ? g.jsx(rR, { ...o, ref: n })
        : g.jsx(oR, { ...o, ref: n }),
    });
  });
T2.displayName = _r;
var rR = C.forwardRef((r, n) => {
    const a = ss(_r, r.__scopeDialog),
      s = C.useRef(null),
      o = wr(n, a.contentRef, s);
    return (
      C.useEffect(() => {
        const c = s.current;
        if (c) return Zj(c);
      }, []),
      g.jsx(A2, {
        ...r,
        ref: o,
        trapFocus: a.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: Oi(r.onCloseAutoFocus, (c) => {
          (c.preventDefault(), a.triggerRef.current?.focus());
        }),
        onPointerDownOutside: Oi(r.onPointerDownOutside, (c) => {
          const u = c.detail.originalEvent,
            d = u.button === 0 && u.ctrlKey === !0;
          (u.button === 2 || d) && c.preventDefault();
        }),
        onFocusOutside: Oi(r.onFocusOutside, (c) => c.preventDefault()),
      })
    );
  }),
  oR = C.forwardRef((r, n) => {
    const a = ss(_r, r.__scopeDialog),
      s = C.useRef(!1),
      o = C.useRef(!1);
    return g.jsx(A2, {
      ...r,
      ref: n,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      onCloseAutoFocus: (c) => {
        (r.onCloseAutoFocus?.(c),
          c.defaultPrevented ||
            (s.current || a.triggerRef.current?.focus(), c.preventDefault()),
          (s.current = !1),
          (o.current = !1));
      },
      onInteractOutside: (c) => {
        (r.onInteractOutside?.(c),
          c.defaultPrevented ||
            ((s.current = !0),
            c.detail.originalEvent.type === "pointerdown" && (o.current = !0)));
        const u = c.target;
        (a.triggerRef.current?.contains(u) && c.preventDefault(),
          c.detail.originalEvent.type === "focusin" &&
            o.current &&
            c.preventDefault());
      },
    });
  }),
  A2 = C.forwardRef((r, n) => {
    const {
        __scopeDialog: a,
        trapFocus: s,
        onOpenAutoFocus: o,
        onCloseAutoFocus: c,
        ...u
      } = r,
      d = ss(_r, a),
      p = C.useRef(null),
      m = wr(n, p);
    return (
      cj(),
      g.jsxs(g.Fragment, {
        children: [
          g.jsx(l2, {
            asChild: !0,
            loop: !0,
            trapped: s,
            onMountAutoFocus: o,
            onUnmountAutoFocus: c,
            children: g.jsx(r2, {
              role: "dialog",
              id: d.contentId,
              "aria-describedby": d.descriptionId,
              "aria-labelledby": d.titleId,
              "data-state": cg(d.open),
              ...u,
              ref: m,
              onDismiss: () => d.onOpenChange(!1),
            }),
          }),
          g.jsxs(g.Fragment, {
            children: [
              g.jsx(cR, { titleId: d.titleId }),
              g.jsx(dR, { contentRef: p, descriptionId: d.descriptionId }),
            ],
          }),
        ],
      })
    );
  }),
  lg = "DialogTitle",
  j2 = C.forwardRef((r, n) => {
    const { __scopeDialog: a, ...s } = r,
      o = ss(lg, a);
    return g.jsx(Ws.h2, { id: o.titleId, ...s, ref: n });
  });
j2.displayName = lg;
var R2 = "DialogDescription",
  lR = C.forwardRef((r, n) => {
    const { __scopeDialog: a, ...s } = r,
      o = ss(R2, a);
    return g.jsx(Ws.p, { id: o.descriptionId, ...s, ref: n });
  });
lR.displayName = R2;
var M2 = "DialogClose",
  z2 = C.forwardRef((r, n) => {
    const { __scopeDialog: a, ...s } = r,
      o = ss(M2, a);
    return g.jsx(Ws.button, {
      type: "button",
      ...s,
      ref: n,
      onClick: Oi(r.onClick, () => o.onOpenChange(!1)),
    });
  });
z2.displayName = M2;

export { E2, N2, N4, T2, _2, _r, j2, lg, w2, z2 };
