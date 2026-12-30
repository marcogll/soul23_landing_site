// Recovered from the published static build of soul23.mx

function UT(r) {
  return Object.prototype.toString.call(r) === "[object Object]";
}
function ty(r) {
  return UT(r) || Array.isArray(r);
}
function BT() {
  return !!(
    typeof window < "u" &&
    window.document &&
    window.document.createElement
  );
}
function tg(r, n) {
  const a = Object.keys(r),
    s = Object.keys(n);
  if (a.length !== s.length) return !1;
  const o = JSON.stringify(Object.keys(r.breakpoints || {})),
    c = JSON.stringify(Object.keys(n.breakpoints || {}));
  return o !== c
    ? !1
    : a.every((u) => {
        const d = r[u],
          p = n[u];
        return typeof d == "function"
          ? `${d}` == `${p}`
          : !ty(d) || !ty(p)
            ? d === p
            : tg(d, p);
      });
}
function ny(r) {
  return r
    .concat()
    .sort((n, a) => (n.name > a.name ? 1 : -1))
    .map((n) => n.options);
}
function qT(r, n) {
  if (r.length !== n.length) return !1;
  const a = ny(r),
    s = ny(n);
  return a.every((o, c) => {
    const u = s[c];
    return tg(o, u);
  });
}
function ng(r) {
  return typeof r == "number";
}
function cm(r) {
  return typeof r == "string";
}
function Gd(r) {
  return typeof r == "boolean";
}
function ay(r) {
  return Object.prototype.toString.call(r) === "[object Object]";
}
function Lt(r) {
  return Math.abs(r);
}
function ag(r) {
  return Math.sign(r);
}
function Wl(r, n) {
  return Lt(r - n);
}
function HT(r, n) {
  if (r === 0 || n === 0 || Lt(r) <= Lt(n)) return 0;
  const a = Wl(Lt(r), Lt(n));
  return Lt(a / r);
}
function YT(r) {
  return Math.round(r * 100) / 100;
}
function dc(r) {
  return fc(r).map(Number);
}
function as(r) {
  return r[wc(r)];
}
function wc(r) {
  return Math.max(0, r.length - 1);
}
function sg(r, n) {
  return n === wc(r);
}
function sy(r, n = 0) {
  return Array.from(Array(r), (a, s) => n + s);
}
function fc(r) {
  return Object.keys(r);
}
function U_(r, n) {
  return [r, n].reduce(
    (a, s) => (
      fc(s).forEach((o) => {
        const c = a[o],
          u = s[o],
          d = ay(c) && ay(u);
        a[o] = d ? U_(c, u) : u;
      }),
      a
    ),
    {},
  );
}
function um(r, n) {
  return typeof n.MouseEvent < "u" && r instanceof n.MouseEvent;
}
function VT(r, n) {
  const a = { start: s, center: o, end: c };
  function s() {
    return 0;
  }
  function o(p) {
    return c(p) / 2;
  }
  function c(p) {
    return n - p;
  }
  function u(p, m) {
    return cm(r) ? a[r](p) : r(n, p, m);
  }
  return { measure: u };
}
function hc() {
  let r = [];
  function n(o, c, u, d = { passive: !0 }) {
    let p;
    if ("addEventListener" in o)
      (o.addEventListener(c, u, d), (p = () => o.removeEventListener(c, u, d)));
    else {
      const m = o;
      (m.addListener(u), (p = () => m.removeListener(u)));
    }
    return (r.push(p), s);
  }
  function a() {
    r = r.filter((o) => o());
  }
  const s = { add: n, clear: a };
  return s;
}
function GT(r, n, a, s) {
  const o = hc(),
    c = 1e3 / 60;
  let u = null,
    d = 0,
    p = 0;
  function m() {
    o.add(r, "visibilitychange", () => {
      r.hidden && E();
    });
  }
  function x() {
    (S(), o.clear());
  }
  function v(w) {
    if (!p) return;
    u || ((u = w), a(), a());
    const T = w - u;
    for (u = w, d += T; d >= c;) (a(), (d -= c));
    const j = d / c;
    (s(j), p && (p = n.requestAnimationFrame(v)));
  }
  function _() {
    p || (p = n.requestAnimationFrame(v));
  }
  function S() {
    (n.cancelAnimationFrame(p), (u = null), (d = 0), (p = 0));
  }
  function E() {
    ((u = null), (d = 0));
  }
  return { init: m, destroy: x, start: _, stop: S, update: a, render: s };
}
function XT(r, n) {
  const a = n === "rtl",
    s = r === "y",
    o = s ? "y" : "x",
    c = s ? "x" : "y",
    u = !s && a ? -1 : 1,
    d = x(),
    p = v();
  function m(E) {
    const { height: b, width: w } = E;
    return s ? b : w;
  }
  function x() {
    return s ? "top" : a ? "right" : "left";
  }
  function v() {
    return s ? "bottom" : a ? "left" : "right";
  }
  function _(E) {
    return E * u;
  }
  return {
    scroll: o,
    cross: c,
    startEdge: d,
    endEdge: p,
    measureSize: m,
    direction: _,
  };
}
function br(r = 0, n = 0) {
  const a = Lt(r - n);
  function s(m) {
    return m < r;
  }
  function o(m) {
    return m > n;
  }
  function c(m) {
    return s(m) || o(m);
  }
  function u(m) {
    return c(m) ? (s(m) ? r : n) : m;
  }
  function d(m) {
    return a ? m - a * Math.ceil((m - n) / a) : m;
  }
  return {
    length: a,
    max: n,
    min: r,
    constrain: u,
    reachedAny: c,
    reachedMax: o,
    reachedMin: s,
    removeOffset: d,
  };
}
function B_(r, n, a) {
  const { constrain: s } = br(0, r),
    o = r + 1;
  let c = u(n);
  function u(_) {
    return a ? Lt((o + _) % o) : s(_);
  }
  function d() {
    return c;
  }
  function p(_) {
    return ((c = u(_)), v);
  }
  function m(_) {
    return x().set(d() + _);
  }
  function x() {
    return B_(r, d(), a);
  }
  const v = { get: d, set: p, add: m, clone: x };
  return v;
}
function QT(r, n, a, s, o, c, u, d, p, m, x, v, _, S, E, b, w, T, j) {
  const { cross: A, direction: M } = r,
    D = ["INPUT", "SELECT", "TEXTAREA"],
    U = { passive: !1 },
    R = hc(),
    k = hc(),
    H = br(50, 225).constrain(S.measure(20)),
    F = { mouse: 300, touch: 400 },
    ae = { mouse: 500, touch: 600 },
    ee = E ? 43 : 25;
  let xe = !1,
    re = 0,
    oe = 0,
    B = !1,
    X = !1,
    Q = !1,
    ce = !1;
  function L(ie) {
    if (!j) return;
    function ge(Ke) {
      (Gd(j) || j(ie, Ke)) && me(Ke);
    }
    const Ee = n;
    R.add(Ee, "dragstart", (Ke) => Ke.preventDefault(), U)
      .add(Ee, "touchmove", () => {}, U)
      .add(Ee, "touchend", () => {})
      .add(Ee, "touchstart", ge)
      .add(Ee, "mousedown", ge)
      .add(Ee, "touchcancel", Ce)
      .add(Ee, "contextmenu", Ce)
      .add(Ee, "click", Se, !0);
  }
  function z() {
    (R.clear(), k.clear());
  }
  function K() {
    const ie = ce ? a : n;
    k.add(ie, "touchmove", se, U)
      .add(ie, "touchend", Ce)
      .add(ie, "mousemove", se, U)
      .add(ie, "mouseup", Ce);
  }
  function ne(ie) {
    const ge = ie.nodeName || "";
    return D.includes(ge);
  }
  function te() {
    return (E ? ae : F)[ce ? "mouse" : "touch"];
  }
  function ue(ie, ge) {
    const Ee = v.add(ag(ie) * -1),
      Ke = x.byDistance(ie, !E).distance;
    return E || Lt(ie) < H
      ? Ke
      : w && ge
        ? Ke * 0.5
        : x.byIndex(Ee.get(), 0).distance;
  }
  function me(ie) {
    const ge = um(ie, s);
    ((ce = ge),
      (Q = E && ge && !ie.buttons && xe),
      (xe = Wl(o.get(), u.get()) >= 2),
      !(ge && ie.button !== 0) &&
        (ne(ie.target) ||
          ((B = !0),
          c.pointerDown(ie),
          m.useFriction(0).useDuration(0),
          o.set(u),
          K(),
          (re = c.readPoint(ie)),
          (oe = c.readPoint(ie, A)),
          _.emit("pointerDown"))));
  }
  function se(ie) {
    if (!um(ie, s) && ie.touches.length >= 2) return Ce(ie);
    const Ee = c.readPoint(ie),
      Ke = c.readPoint(ie, A),
      ct = Wl(Ee, re),
      $ = Wl(Ke, oe);
    if (!X && !ce && (!ie.cancelable || ((X = ct > $), !X))) return Ce(ie);
    const Ct = c.pointerMove(ie);
    (ct > b && (Q = !0),
      m.useFriction(0.3).useDuration(0.75),
      d.start(),
      o.add(M(Ct)),
      ie.preventDefault());
  }
  function Ce(ie) {
    const Ee = x.byDistance(0, !1).index !== v.get(),
      Ke = c.pointerUp(ie) * te(),
      ct = ue(M(Ke), Ee),
      $ = HT(Ke, ct),
      Ct = ee - 10 * $,
      Ut = T + $ / 50;
    ((X = !1),
      (B = !1),
      k.clear(),
      m.useDuration(Ct).useFriction(Ut),
      p.distance(ct, !E),
      (ce = !1),
      _.emit("pointerUp"));
  }
  function Se(ie) {
    Q && (ie.stopPropagation(), ie.preventDefault(), (Q = !1));
  }
  function Ie() {
    return B;
  }
  return { init: L, destroy: z, pointerDown: Ie };
}
function $T(r, n) {
  let s, o;
  function c(v) {
    return v.timeStamp;
  }
  function u(v, _) {
    const E = `client${(_ || r.scroll) === "x" ? "X" : "Y"}`;
    return (um(v, n) ? v : v.touches[0])[E];
  }
  function d(v) {
    return ((s = v), (o = v), u(v));
  }
  function p(v) {
    const _ = u(v) - u(o),
      S = c(v) - c(s) > 170;
    return ((o = v), S && (s = v), _);
  }
  function m(v) {
    if (!s || !o) return 0;
    const _ = u(o) - u(s),
      S = c(v) - c(s),
      E = c(v) - c(o) > 170,
      b = _ / S;
    return S && !E && Lt(b) > 0.1 ? b : 0;
  }
  return { pointerDown: d, pointerMove: p, pointerUp: m, readPoint: u };
}
function FT() {
  function r(a) {
    const { offsetTop: s, offsetLeft: o, offsetWidth: c, offsetHeight: u } = a;
    return {
      top: s,
      right: o + c,
      bottom: s + u,
      left: o,
      width: c,
      height: u,
    };
  }
  return { measure: r };
}
function ZT(r) {
  function n(s) {
    return r * (s / 100);
  }
  return { measure: n };
}
function KT(r, n, a, s, o, c, u) {
  const d = [r].concat(s);
  let p,
    m,
    x = [],
    v = !1;
  function _(w) {
    return o.measureSize(u.measure(w));
  }
  function S(w) {
    if (!c) return;
    ((m = _(r)), (x = s.map(_)));
    function T(j) {
      for (const A of j) {
        if (v) return;
        const M = A.target === r,
          D = s.indexOf(A.target),
          U = M ? m : x[D],
          R = _(M ? r : s[D]);
        if (Lt(R - U) >= 0.5) {
          (w.reInit(), n.emit("resize"));
          break;
        }
      }
    }
    ((p = new ResizeObserver((j) => {
      (Gd(c) || c(w, j)) && T(j);
    })),
      a.requestAnimationFrame(() => {
        d.forEach((j) => p.observe(j));
      }));
  }
  function E() {
    ((v = !0), p && p.disconnect());
  }
  return { init: S, destroy: E };
}
function WT(r, n, a, s, o, c) {
  let u = 0,
    d = 0,
    p = o,
    m = c,
    x = r.get(),
    v = 0;
  function _() {
    const U = s.get() - r.get(),
      R = !p;
    let k = 0;
    return (
      R
        ? ((u = 0), a.set(s), r.set(s), (k = U))
        : (a.set(r), (u += U / p), (u *= m), (x += u), r.add(u), (k = x - v)),
      (d = ag(k)),
      (v = x),
      D
    );
  }
  function S() {
    const U = s.get() - n.get();
    return Lt(U) < 0.001;
  }
  function E() {
    return p;
  }
  function b() {
    return d;
  }
  function w() {
    return u;
  }
  function T() {
    return A(o);
  }
  function j() {
    return M(c);
  }
  function A(U) {
    return ((p = U), D);
  }
  function M(U) {
    return ((m = U), D);
  }
  const D = {
    direction: b,
    duration: E,
    velocity: w,
    seek: _,
    settled: S,
    useBaseFriction: j,
    useBaseDuration: T,
    useFriction: M,
    useDuration: A,
  };
  return D;
}
function JT(r, n, a, s, o) {
  const c = o.measure(10),
    u = o.measure(50),
    d = br(0.1, 0.99);
  let p = !1;
  function m() {
    return !(p || !r.reachedAny(a.get()) || !r.reachedAny(n.get()));
  }
  function x(S) {
    if (!m()) return;
    const E = r.reachedMin(n.get()) ? "min" : "max",
      b = Lt(r[E] - n.get()),
      w = a.get() - n.get(),
      T = d.constrain(b / u);
    (a.subtract(w * T),
      !S &&
        Lt(w) < c &&
        (a.set(r.constrain(a.get())), s.useDuration(25).useBaseFriction()));
  }
  function v(S) {
    p = !S;
  }
  return { shouldConstrain: m, constrain: x, toggleActive: v };
}
function IT(r, n, a, s, o) {
  const c = br(-n + r, 0),
    u = v(),
    d = x(),
    p = _();
  function m(E, b) {
    return Wl(E, b) <= 1;
  }
  function x() {
    const E = u[0],
      b = as(u),
      w = u.lastIndexOf(E),
      T = u.indexOf(b) + 1;
    return br(w, T);
  }
  function v() {
    return a
      .map((E, b) => {
        const { min: w, max: T } = c,
          j = c.constrain(E),
          A = !b,
          M = sg(a, b);
        return A ? T : M || m(w, j) ? w : m(T, j) ? T : j;
      })
      .map((E) => parseFloat(E.toFixed(3)));
  }
  function _() {
    if (n <= r + o) return [c.max];
    if (s === "keepSnaps") return u;
    const { min: E, max: b } = d;
    return u.slice(E, b);
  }
  return { snapsContained: p, scrollContainLimit: d };
}
function eA(r, n, a) {
  const s = n[0],
    o = a ? s - r : as(n);
  return { limit: br(o, s) };
}
function tA(r, n, a, s) {
  const c = n.min + 0.1,
    u = n.max + 0.1,
    { reachedMin: d, reachedMax: p } = br(c, u);
  function m(_) {
    return _ === 1 ? p(a.get()) : _ === -1 ? d(a.get()) : !1;
  }
  function x(_) {
    if (!m(_)) return;
    const S = r * (_ * -1);
    s.forEach((E) => E.add(S));
  }
  return { loop: x };
}
function nA(r) {
  const { max: n, length: a } = r;
  function s(c) {
    const u = c - n;
    return a ? u / -a : 0;
  }
  return { get: s };
}
function aA(r, n, a, s, o) {
  const { startEdge: c, endEdge: u } = r,
    { groupSlides: d } = o,
    p = v().map(n.measure),
    m = _(),
    x = S();
  function v() {
    return d(s)
      .map((b) => as(b)[u] - b[0][c])
      .map(Lt);
  }
  function _() {
    return s.map((b) => a[c] - b[c]).map((b) => -Lt(b));
  }
  function S() {
    return d(m)
      .map((b) => b[0])
      .map((b, w) => b + p[w]);
  }
  return { snaps: m, snapsAligned: x };
}
function sA(r, n, a, s, o, c) {
  const { groupSlides: u } = o,
    { min: d, max: p } = s,
    m = x();
  function x() {
    const _ = u(c),
      S = !r || n === "keepSnaps";
    return a.length === 1
      ? [c]
      : S
        ? _
        : _.slice(d, p).map((E, b, w) => {
            const T = !b,
              j = sg(w, b);
            if (T) {
              const A = as(w[0]) + 1;
              return sy(A);
            }
            if (j) {
              const A = wc(c) - as(w)[0] + 1;
              return sy(A, as(w)[0]);
            }
            return E;
          });
  }
  return { slideRegistry: m };
}
function iA(r, n, a, s, o) {
  const { reachedAny: c, removeOffset: u, constrain: d } = s;
  function p(E) {
    return E.concat().sort((b, w) => Lt(b) - Lt(w))[0];
  }
  function m(E) {
    const b = r ? u(E) : d(E),
      w = n
        .map((j, A) => ({ diff: x(j - b, 0), index: A }))
        .sort((j, A) => Lt(j.diff) - Lt(A.diff)),
      { index: T } = w[0];
    return { index: T, distance: b };
  }
  function x(E, b) {
    const w = [E, E + a, E - a];
    if (!r) return E;
    if (!b) return p(w);
    const T = w.filter((j) => ag(j) === b);
    return T.length ? p(T) : as(w) - a;
  }
  function v(E, b) {
    const w = n[E] - o.get(),
      T = x(w, b);
    return { index: E, distance: T };
  }
  function _(E, b) {
    const w = o.get() + E,
      { index: T, distance: j } = m(w),
      A = !r && c(w);
    if (!b || A) return { index: T, distance: E };
    const M = n[T] - j,
      D = E + x(M, 0);
    return { index: T, distance: D };
  }
  return { byDistance: _, byIndex: v, shortcut: x };
}
function rA(r, n, a, s, o, c, u) {
  function d(v) {
    const _ = v.distance,
      S = v.index !== n.get();
    (c.add(_),
      _ && (s.duration() ? r.start() : (r.update(), r.render(1), r.update())),
      S && (a.set(n.get()), n.set(v.index), u.emit("select")));
  }
  function p(v, _) {
    const S = o.byDistance(v, _);
    d(S);
  }
  function m(v, _) {
    const S = n.clone().set(v),
      E = o.byIndex(S.get(), _);
    d(E);
  }
  return { distance: p, index: m };
}
function oA(r, n, a, s, o, c, u, d) {
  const p = { passive: !0, capture: !0 };
  let m = 0;
  function x(S) {
    if (!d) return;
    function E(b) {
      if (new Date().getTime() - m > 10) return;
      (u.emit("slideFocusStart"), (r.scrollLeft = 0));
      const j = a.findIndex((A) => A.includes(b));
      ng(j) && (o.useDuration(0), s.index(j, 0), u.emit("slideFocus"));
    }
    (c.add(document, "keydown", v, !1),
      n.forEach((b, w) => {
        c.add(
          b,
          "focus",
          (T) => {
            (Gd(d) || d(S, T)) && E(w);
          },
          p,
        );
      }));
  }
  function v(S) {
    S.code === "Tab" && (m = new Date().getTime());
  }
  return { init: x };
}
function Ul(r) {
  let n = r;
  function a() {
    return n;
  }
  function s(p) {
    n = u(p);
  }
  function o(p) {
    n += u(p);
  }
  function c(p) {
    n -= u(p);
  }
  function u(p) {
    return ng(p) ? p : p.get();
  }
  return { get: a, set: s, add: o, subtract: c };
}
function q_(r, n) {
  const a = r.scroll === "x" ? u : d,
    s = n.style;
  let o = null,
    c = !1;
  function u(_) {
    return `translate3d(${_}px,0px,0px)`;
  }
  function d(_) {
    return `translate3d(0px,${_}px,0px)`;
  }
  function p(_) {
    if (c) return;
    const S = YT(r.direction(_));
    S !== o && ((s.transform = a(S)), (o = S));
  }
  function m(_) {
    c = !_;
  }
  function x() {
    c ||
      ((s.transform = ""),
      n.getAttribute("style") || n.removeAttribute("style"));
  }
  return { clear: x, to: p, toggleActive: m };
}
function lA(r, n, a, s, o, c, u, d, p) {
  const x = dc(o),
    v = dc(o).reverse(),
    _ = T().concat(j());
  function S(R, k) {
    return R.reduce((H, F) => H - o[F], k);
  }
  function E(R, k) {
    return R.reduce((H, F) => (S(H, k) > 0 ? H.concat([F]) : H), []);
  }
  function b(R) {
    return c.map((k, H) => ({
      start: k - s[H] + 0.5 + R,
      end: k + n - 0.5 + R,
    }));
  }
  function w(R, k, H) {
    const F = b(k);
    return R.map((ae) => {
      const ee = H ? 0 : -a,
        xe = H ? a : 0,
        re = H ? "end" : "start",
        oe = F[ae][re];
      return {
        index: ae,
        loopPoint: oe,
        slideLocation: Ul(-1),
        translate: q_(r, p[ae]),
        target: () => (d.get() > oe ? ee : xe),
      };
    });
  }
  function T() {
    const R = u[0],
      k = E(v, R);
    return w(k, a, !1);
  }
  function j() {
    const R = n - u[0] - 1,
      k = E(x, R);
    return w(k, -a, !0);
  }
  function A() {
    return _.every(({ index: R }) => {
      const k = x.filter((H) => H !== R);
      return S(k, n) <= 0.1;
    });
  }
  function M() {
    _.forEach((R) => {
      const { target: k, translate: H, slideLocation: F } = R,
        ae = k();
      ae !== F.get() && (H.to(ae), F.set(ae));
    });
  }
  function D() {
    _.forEach((R) => R.translate.clear());
  }
  return { canLoop: A, clear: D, loop: M, loopPoints: _ };
}
function cA(r, n, a) {
  let s,
    o = !1;
  function c(p) {
    if (!a) return;
    function m(x) {
      for (const v of x)
        if (v.type === "childList") {
          (p.reInit(), n.emit("slidesChanged"));
          break;
        }
    }
    ((s = new MutationObserver((x) => {
      o || ((Gd(a) || a(p, x)) && m(x));
    })),
      s.observe(r, { childList: !0 }));
  }
  function u() {
    (s && s.disconnect(), (o = !0));
  }
  return { init: c, destroy: u };
}
function uA(r, n, a, s) {
  const o = {};
  let c = null,
    u = null,
    d,
    p = !1;
  function m() {
    ((d = new IntersectionObserver(
      (E) => {
        p ||
          (E.forEach((b) => {
            const w = n.indexOf(b.target);
            o[w] = b;
          }),
          (c = null),
          (u = null),
          a.emit("slidesInView"));
      },
      { root: r.parentElement, threshold: s },
    )),
      n.forEach((E) => d.observe(E)));
  }
  function x() {
    (d && d.disconnect(), (p = !0));
  }
  function v(E) {
    return fc(o).reduce((b, w) => {
      const T = parseInt(w),
        { isIntersecting: j } = o[T];
      return (((E && j) || (!E && !j)) && b.push(T), b);
    }, []);
  }
  function _(E = !0) {
    if (E && c) return c;
    if (!E && u) return u;
    const b = v(E);
    return (E && (c = b), E || (u = b), b);
  }
  return { init: m, destroy: x, get: _ };
}
function dA(r, n, a, s, o, c) {
  const { measureSize: u, startEdge: d, endEdge: p } = r,
    m = a[0] && o,
    x = E(),
    v = b(),
    _ = a.map(u),
    S = w();
  function E() {
    if (!m) return 0;
    const j = a[0];
    return Lt(n[d] - j[d]);
  }
  function b() {
    if (!m) return 0;
    const j = c.getComputedStyle(as(s));
    return parseFloat(j.getPropertyValue(`margin-${p}`));
  }
  function w() {
    return a
      .map((j, A, M) => {
        const D = !A,
          U = sg(M, A);
        return D ? _[A] + x : U ? _[A] + v : M[A + 1][d] - j[d];
      })
      .map(Lt);
  }
  return { slideSizes: _, slideSizesWithGaps: S, startGap: x, endGap: v };
}
function fA(r, n, a, s, o, c, u, d, p) {
  const { startEdge: m, endEdge: x, direction: v } = r,
    _ = ng(a);
  function S(T, j) {
    return dc(T)
      .filter((A) => A % j === 0)
      .map((A) => T.slice(A, A + j));
  }
  function E(T) {
    return T.length
      ? dc(T)
          .reduce((j, A, M) => {
            const D = as(j) || 0,
              U = D === 0,
              R = A === wc(T),
              k = o[m] - c[D][m],
              H = o[m] - c[A][x],
              F = !s && U ? v(u) : 0,
              ae = !s && R ? v(d) : 0,
              ee = Lt(H - ae - (k + F));
            return (M && ee > n + p && j.push(A), R && j.push(T.length), j);
          }, [])
          .map((j, A, M) => {
            const D = Math.max(M[A - 1] || 0);
            return T.slice(D, j);
          })
      : [];
  }
  function b(T) {
    return _ ? S(T, a) : E(T);
  }
  return { groupSlides: b };
}
function hA(r, n, a, s, o, c, u) {
  const {
      align: d,
      axis: p,
      direction: m,
      startIndex: x,
      loop: v,
      duration: _,
      dragFree: S,
      dragThreshold: E,
      inViewThreshold: b,
      slidesToScroll: w,
      skipSnaps: T,
      containScroll: j,
      watchResize: A,
      watchSlides: M,
      watchDrag: D,
      watchFocus: U,
    } = c,
    R = 2,
    k = FT(),
    H = k.measure(n),
    F = a.map(k.measure),
    ae = XT(p, m),
    ee = ae.measureSize(H),
    xe = ZT(ee),
    re = VT(d, ee),
    oe = !v && !!j,
    B = v || !!j,
    {
      slideSizes: X,
      slideSizesWithGaps: Q,
      startGap: ce,
      endGap: L,
    } = dA(ae, H, F, a, B, o),
    z = fA(ae, ee, w, v, H, F, ce, L, R),
    { snaps: K, snapsAligned: ne } = aA(ae, re, H, F, z),
    te = -as(K) + as(Q),
    { snapsContained: ue, scrollContainLimit: me } = IT(ee, te, ne, j, R),
    se = oe ? ue : ne,
    { limit: Ce } = eA(te, se, v),
    Se = B_(wc(se), x, v),
    Ie = Se.clone(),
    Ne = dc(a),
    ie = ({
      dragHandler: an,
      scrollBody: Ka,
      scrollBounds: xt,
      options: { loop: zn },
    }) => {
      (zn || xt.constrain(an.pointerDown()), Ka.seek());
    },
    ge = (
      {
        scrollBody: an,
        translate: Ka,
        location: xt,
        offsetLocation: zn,
        previousLocation: vt,
        scrollLooper: vn,
        slideLooper: Bt,
        dragHandler: ja,
        animation: Wa,
        eventHandler: Oe,
        scrollBounds: Gn,
        options: { loop: sn },
      },
      rn,
    ) => {
      const qt = an.settled(),
        Xn = !Gn.shouldConstrain(),
        On = sn ? qt : qt && Xn,
        Qn = On && !ja.pointerDown();
      Qn && Wa.stop();
      const is = xt.get() * rn + vt.get() * (1 - rn);
      (zn.set(is),
        sn && (vn.loop(an.direction()), Bt.loop()),
        Ka.to(zn.get()),
        Qn && Oe.emit("settle"),
        On || Oe.emit("scroll"));
    },
    Ee = GT(
      s,
      o,
      () => ie(fn),
      (an) => ge(fn, an),
    ),
    Ke = 0.68,
    ct = se[Se.get()],
    $ = Ul(ct),
    Ct = Ul(ct),
    Ut = Ul(ct),
    Kt = Ul(ct),
    et = WT($, Ut, Ct, Kt, _, Ke),
    Mn = iA(v, se, te, Ce, Kt),
    Vn = rA(Ee, Se, Ie, et, Mn, Kt, u),
    Et = nA(Ce),
    jt = hc(),
    oa = uA(n, a, u, b),
    { slideRegistry: ht } = sA(oe, j, se, me, z, Ne),
    dn = oA(r, a, ht, Vn, et, jt, u, U),
    fn = {
      ownerDocument: s,
      ownerWindow: o,
      eventHandler: u,
      containerRect: H,
      slideRects: F,
      animation: Ee,
      axis: ae,
      dragHandler: QT(
        ae,
        r,
        s,
        o,
        Kt,
        $T(ae, o),
        $,
        Ee,
        Vn,
        et,
        Mn,
        Se,
        u,
        xe,
        S,
        E,
        T,
        Ke,
        D,
      ),
      eventStore: jt,
      percentOfView: xe,
      index: Se,
      indexPrevious: Ie,
      limit: Ce,
      location: $,
      offsetLocation: Ut,
      previousLocation: Ct,
      options: c,
      resizeHandler: KT(n, u, o, a, ae, A, k),
      scrollBody: et,
      scrollBounds: JT(Ce, Ut, Kt, et, xe),
      scrollLooper: tA(te, Ce, Ut, [$, Ut, Ct, Kt]),
      scrollProgress: Et,
      scrollSnapList: se.map(Et.get),
      scrollSnaps: se,
      scrollTarget: Mn,
      scrollTo: Vn,
      slideLooper: lA(ae, ee, te, X, Q, K, se, Ut, a),
      slideFocus: dn,
      slidesHandler: cA(n, u, M),
      slidesInView: oa,
      slideIndexes: Ne,
      slideRegistry: ht,
      slidesToScroll: z,
      target: Kt,
      translate: q_(ae, n),
    };
  return fn;
}
function pA() {
  let r = {},
    n;
  function a(m) {
    n = m;
  }
  function s(m) {
    return r[m] || [];
  }
  function o(m) {
    return (s(m).forEach((x) => x(n, m)), p);
  }
  function c(m, x) {
    return ((r[m] = s(m).concat([x])), p);
  }
  function u(m, x) {
    return ((r[m] = s(m).filter((v) => v !== x)), p);
  }
  function d() {
    r = {};
  }
  const p = { init: a, emit: o, off: u, on: c, clear: d };
  return p;
}
const mA = {
  align: "center",
  axis: "x",
  container: null,
  slides: null,
  containScroll: "trimSnaps",
  direction: "ltr",
  slidesToScroll: 1,
  inViewThreshold: 0,
  breakpoints: {},
  dragFree: !1,
  dragThreshold: 10,
  loop: !1,
  skipSnaps: !1,
  duration: 25,
  startIndex: 0,
  active: !0,
  watchDrag: !0,
  watchResize: !0,
  watchSlides: !0,
  watchFocus: !0,
};
function gA(r) {
  function n(c, u) {
    return U_(c, u || {});
  }
  function a(c) {
    const u = c.breakpoints || {},
      d = fc(u)
        .filter((p) => r.matchMedia(p).matches)
        .map((p) => u[p])
        .reduce((p, m) => n(p, m), {});
    return n(c, d);
  }
  function s(c) {
    return c
      .map((u) => fc(u.breakpoints || {}))
      .reduce((u, d) => u.concat(d), [])
      .map(r.matchMedia);
  }
  return { mergeOptions: n, optionsAtMedia: a, optionsMediaQueries: s };
}
function xA(r) {
  let n = [];
  function a(c, u) {
    return (
      (n = u.filter(({ options: d }) => r.optionsAtMedia(d).active !== !1)),
      n.forEach((d) => d.init(c, r)),
      u.reduce((d, p) => Object.assign(d, { [p.name]: p }), {})
    );
  }
  function s() {
    n = n.filter((c) => c.destroy());
  }
  return { init: a, destroy: s };
}

export { BT, cm, gA, hA, hc, mA, pA, qT, tg, xA };
