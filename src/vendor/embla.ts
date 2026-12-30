// Recovered from the published static build of soul23.mx
import { BT, cm, gA, hA, hc, mA, pA, qT, tg, xA } from "./cva";
import { C } from "./aliases";

function Rd(r, n, a) {
  const s = r.ownerDocument,
    o = s.defaultView,
    c = gA(o),
    u = xA(c),
    d = hc(),
    p = pA(),
    { mergeOptions: m, optionsAtMedia: x, optionsMediaQueries: v } = c,
    { on: _, off: S, emit: E } = p,
    b = ae;
  let w = !1,
    T,
    j = m(mA, Rd.globalOptions),
    A = m(j),
    M = [],
    D,
    U,
    R;
  function k() {
    const { container: Ne, slides: ie } = A;
    U = (cm(Ne) ? r.querySelector(Ne) : Ne) || r.children[0];
    const Ee = cm(ie) ? U.querySelectorAll(ie) : ie;
    R = [].slice.call(Ee || U.children);
  }
  function H(Ne) {
    const ie = hA(r, U, R, s, o, Ne, p);
    if (Ne.loop && !ie.slideLooper.canLoop()) {
      const ge = Object.assign({}, Ne, { loop: !1 });
      return H(ge);
    }
    return ie;
  }
  function F(Ne, ie) {
    w ||
      ((j = m(j, Ne)),
      (A = x(j)),
      (M = ie || M),
      k(),
      (T = H(A)),
      v([j, ...M.map(({ options: ge }) => ge)]).forEach((ge) =>
        d.add(ge, "change", ae),
      ),
      A.active &&
        (T.translate.to(T.location.get()),
        T.animation.init(),
        T.slidesInView.init(),
        T.slideFocus.init(Ie),
        T.eventHandler.init(Ie),
        T.resizeHandler.init(Ie),
        T.slidesHandler.init(Ie),
        T.options.loop && T.slideLooper.loop(),
        U.offsetParent && R.length && T.dragHandler.init(Ie),
        (D = u.init(Ie, M))));
  }
  function ae(Ne, ie) {
    const ge = z();
    (ee(), F(m({ startIndex: ge }, Ne), ie), p.emit("reInit"));
  }
  function ee() {
    (T.dragHandler.destroy(),
      T.eventStore.clear(),
      T.translate.clear(),
      T.slideLooper.clear(),
      T.resizeHandler.destroy(),
      T.slidesHandler.destroy(),
      T.slidesInView.destroy(),
      T.animation.destroy(),
      u.destroy(),
      d.clear());
  }
  function xe() {
    w || ((w = !0), d.clear(), ee(), p.emit("destroy"), p.clear());
  }
  function re(Ne, ie, ge) {
    !A.active ||
      w ||
      (T.scrollBody.useBaseFriction().useDuration(ie === !0 ? 0 : A.duration),
      T.scrollTo.index(Ne, ge || 0));
  }
  function oe(Ne) {
    const ie = T.index.add(1).get();
    re(ie, Ne, -1);
  }
  function B(Ne) {
    const ie = T.index.add(-1).get();
    re(ie, Ne, 1);
  }
  function X() {
    return T.index.add(1).get() !== z();
  }
  function Q() {
    return T.index.add(-1).get() !== z();
  }
  function ce() {
    return T.scrollSnapList;
  }
  function L() {
    return T.scrollProgress.get(T.offsetLocation.get());
  }
  function z() {
    return T.index.get();
  }
  function K() {
    return T.indexPrevious.get();
  }
  function ne() {
    return T.slidesInView.get();
  }
  function te() {
    return T.slidesInView.get(!1);
  }
  function ue() {
    return D;
  }
  function me() {
    return T;
  }
  function se() {
    return r;
  }
  function Ce() {
    return U;
  }
  function Se() {
    return R;
  }
  const Ie = {
    canScrollNext: X,
    canScrollPrev: Q,
    containerNode: Ce,
    internalEngine: me,
    destroy: xe,
    off: S,
    on: _,
    emit: E,
    plugins: ue,
    previousScrollSnap: K,
    reInit: b,
    rootNode: se,
    scrollNext: oe,
    scrollPrev: B,
    scrollProgress: L,
    scrollSnapList: ce,
    scrollTo: re,
    selectedScrollSnap: z,
    slideNodes: Se,
    slidesInView: ne,
    slidesNotInView: te,
  };
  return (F(n, a), setTimeout(() => p.emit("init"), 0), Ie);
}
Rd.globalOptions = void 0;
function ig(r = {}, n = []) {
  const a = C.useRef(r),
    s = C.useRef(n),
    [o, c] = C.useState(),
    [u, d] = C.useState(),
    p = C.useCallback(() => {
      o && o.reInit(a.current, s.current);
    }, [o]);
  return (
    C.useEffect(() => {
      tg(a.current, r) || ((a.current = r), p());
    }, [r, p]),
    C.useEffect(() => {
      qT(s.current, n) || ((s.current = n), p());
    }, [n, p]),
    C.useEffect(() => {
      if (BT() && u) {
        Rd.globalOptions = ig.globalOptions;
        const m = Rd(u, a.current, s.current);
        return (c(m), () => m.destroy());
      } else c(void 0);
    }, [u, c]),
    [d, o]
  );
}
ig.globalOptions = void 0;
function H_(r) {
  var n,
    a,
    s = "";
  if (typeof r == "string" || typeof r == "number") s += r;
  else if (typeof r == "object")
    if (Array.isArray(r)) {
      var o = r.length;
      for (n = 0; n < o; n++)
        r[n] && (a = H_(r[n])) && (s && (s += " "), (s += a));
    } else for (a in r) r[a] && (s && (s += " "), (s += a));
  return s;
}
function Y_() {
  for (var r, n, a = 0, s = "", o = arguments.length; a < o; a++)
    (r = arguments[a]) && (n = H_(r)) && (s && (s += " "), (s += n));
  return s;
}

export { Y_, ig };
