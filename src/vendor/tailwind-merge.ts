// Recovered from the published static build of soul23.mx

const vA = (r, n) => {
    const a = new Array(r.length + n.length);
    for (let s = 0; s < r.length; s++) a[s] = r[s];
    for (let s = 0; s < n.length; s++) a[r.length + s] = n[s];
    return a;
  },
  yA = (r, n) => ({ classGroupId: r, validator: n }),
  V_ = (r = new Map(), n = null, a) => ({
    nextPart: r,
    validators: n,
    classGroupId: a,
  }),
  Md = "-",
  iy = [],
  bA = "arbitrary..",
  _A = (r) => {
    const n = wA(r),
      { conflictingClassGroups: a, conflictingClassGroupModifiers: s } = r;
    return {
      getClassGroupId: (u) => {
        if (u.startsWith("[") && u.endsWith("]")) return SA(u);
        const d = u.split(Md),
          p = d[0] === "" && d.length > 1 ? 1 : 0;
        return G_(d, p, n);
      },
      getConflictingClassGroupIds: (u, d) => {
        if (d) {
          const p = s[u],
            m = a[u];
          return p ? (m ? vA(m, p) : p) : m || iy;
        }
        return a[u] || iy;
      },
    };
  },
  G_ = (r, n, a) => {
    if (r.length - n === 0) return a.classGroupId;
    const o = r[n],
      c = a.nextPart.get(o);
    if (c) {
      const m = G_(r, n + 1, c);
      if (m) return m;
    }
    const u = a.validators;
    if (u === null) return;
    const d = n === 0 ? r.join(Md) : r.slice(n).join(Md),
      p = u.length;
    for (let m = 0; m < p; m++) {
      const x = u[m];
      if (x.validator(d)) return x.classGroupId;
    }
  },
  SA = (r) =>
    r.slice(1, -1).indexOf(":") === -1
      ? void 0
      : (() => {
          const n = r.slice(1, -1),
            a = n.indexOf(":"),
            s = n.slice(0, a);
          return s ? bA + s : void 0;
        })(),
  wA = (r) => {
    const { theme: n, classGroups: a } = r;
    return CA(a, n);
  },
  CA = (r, n) => {
    const a = V_();
    for (const s in r) {
      const o = r[s];
      rg(o, a, s, n);
    }
    return a;
  },
  rg = (r, n, a, s) => {
    const o = r.length;
    for (let c = 0; c < o; c++) {
      const u = r[c];
      EA(u, n, a, s);
    }
  },
  EA = (r, n, a, s) => {
    if (typeof r == "string") {
      NA(r, n, a);
      return;
    }
    if (typeof r == "function") {
      TA(r, n, a, s);
      return;
    }
    AA(r, n, a, s);
  },
  NA = (r, n, a) => {
    const s = r === "" ? n : X_(n, r);
    s.classGroupId = a;
  },
  TA = (r, n, a, s) => {
    if (jA(r)) {
      rg(r(s), n, a, s);
      return;
    }
    (n.validators === null && (n.validators = []), n.validators.push(yA(a, r)));
  },
  AA = (r, n, a, s) => {
    const o = Object.entries(r),
      c = o.length;
    for (let u = 0; u < c; u++) {
      const [d, p] = o[u];
      rg(p, X_(n, d), a, s);
    }
  },
  X_ = (r, n) => {
    let a = r;
    const s = n.split(Md),
      o = s.length;
    for (let c = 0; c < o; c++) {
      const u = s[c];
      let d = a.nextPart.get(u);
      (d || ((d = V_()), a.nextPart.set(u, d)), (a = d));
    }
    return a;
  },
  jA = (r) => "isThemeGetter" in r && r.isThemeGetter === !0,
  RA = (r) => {
    if (r < 1) return { get: () => {}, set: () => {} };
    let n = 0,
      a = Object.create(null),
      s = Object.create(null);
    const o = (c, u) => {
      ((a[c] = u), n++, n > r && ((n = 0), (s = a), (a = Object.create(null))));
    };
    return {
      get(c) {
        let u = a[c];
        if (u !== void 0) return u;
        if ((u = s[c]) !== void 0) return (o(c, u), u);
      },
      set(c, u) {
        c in a ? (a[c] = u) : o(c, u);
      },
    };
  },
  dm = "!",
  ry = ":",
  MA = [],
  oy = (r, n, a, s, o) => ({
    modifiers: r,
    hasImportantModifier: n,
    baseClassName: a,
    maybePostfixModifierPosition: s,
    isExternal: o,
  }),
  zA = (r) => {
    const { prefix: n, experimentalParseClassName: a } = r;
    let s = (o) => {
      const c = [];
      let u = 0,
        d = 0,
        p = 0,
        m;
      const x = o.length;
      for (let b = 0; b < x; b++) {
        const w = o[b];
        if (u === 0 && d === 0) {
          if (w === ry) {
            (c.push(o.slice(p, b)), (p = b + 1));
            continue;
          }
          if (w === "/") {
            m = b;
            continue;
          }
        }
        w === "[" ? u++ : w === "]" ? u-- : w === "(" ? d++ : w === ")" && d--;
      }
      const v = c.length === 0 ? o : o.slice(p);
      let _ = v,
        S = !1;
      v.endsWith(dm)
        ? ((_ = v.slice(0, -1)), (S = !0))
        : v.startsWith(dm) && ((_ = v.slice(1)), (S = !0));
      const E = m && m > p ? m - p : void 0;
      return oy(c, S, _, E);
    };
    if (n) {
      const o = n + ry,
        c = s;
      s = (u) =>
        u.startsWith(o) ? c(u.slice(o.length)) : oy(MA, !1, u, void 0, !0);
    }
    if (a) {
      const o = s;
      s = (c) => a({ className: c, parseClassName: o });
    }
    return s;
  },
  OA = (r) => {
    const n = new Map();
    return (
      r.orderSensitiveModifiers.forEach((a, s) => {
        n.set(a, 1e6 + s);
      }),
      (a) => {
        const s = [];
        let o = [];
        for (let c = 0; c < a.length; c++) {
          const u = a[c],
            d = u[0] === "[",
            p = n.has(u);
          d || p
            ? (o.length > 0 && (o.sort(), s.push(...o), (o = [])), s.push(u))
            : o.push(u);
        }
        return (o.length > 0 && (o.sort(), s.push(...o)), s);
      }
    );
  },
  DA = (r) => ({
    cache: RA(r.cacheSize),
    parseClassName: zA(r),
    sortModifiers: OA(r),
    ..._A(r),
  }),
  kA = /\s+/,
  LA = (r, n) => {
    const {
        parseClassName: a,
        getClassGroupId: s,
        getConflictingClassGroupIds: o,
        sortModifiers: c,
      } = n,
      u = [],
      d = r.trim().split(kA);
    let p = "";
    for (let m = d.length - 1; m >= 0; m -= 1) {
      const x = d[m],
        {
          isExternal: v,
          modifiers: _,
          hasImportantModifier: S,
          baseClassName: E,
          maybePostfixModifierPosition: b,
        } = a(x);
      if (v) {
        p = x + (p.length > 0 ? " " + p : p);
        continue;
      }
      let w = !!b,
        T = s(w ? E.substring(0, b) : E);
      if (!T) {
        if (!w) {
          p = x + (p.length > 0 ? " " + p : p);
          continue;
        }
        if (((T = s(E)), !T)) {
          p = x + (p.length > 0 ? " " + p : p);
          continue;
        }
        w = !1;
      }
      const j = _.length === 0 ? "" : _.length === 1 ? _[0] : c(_).join(":"),
        A = S ? j + dm : j,
        M = A + T;
      if (u.indexOf(M) > -1) continue;
      u.push(M);
      const D = o(T, w);
      for (let U = 0; U < D.length; ++U) {
        const R = D[U];
        u.push(A + R);
      }
      p = x + (p.length > 0 ? " " + p : p);
    }
    return p;
  },
  PA = (...r) => {
    let n = 0,
      a,
      s,
      o = "";
    for (; n < r.length;)
      (a = r[n++]) && (s = Q_(a)) && (o && (o += " "), (o += s));
    return o;
  },
  Q_ = (r) => {
    if (typeof r == "string") return r;
    let n,
      a = "";
    for (let s = 0; s < r.length; s++)
      r[s] && (n = Q_(r[s])) && (a && (a += " "), (a += n));
    return a;
  },
  UA = (r, ...n) => {
    let a, s, o, c;
    const u = (p) => {
        const m = n.reduce((x, v) => v(x), r());
        return (
          (a = DA(m)),
          (s = a.cache.get),
          (o = a.cache.set),
          (c = d),
          d(p)
        );
      },
      d = (p) => {
        const m = s(p);
        if (m) return m;
        const x = LA(p, a);
        return (o(p, x), x);
      };
    return ((c = u), (...p) => c(PA(...p)));
  },
  BA = [],
  ln = (r) => {
    const n = (a) => a[r] || BA;
    return ((n.isThemeGetter = !0), n);
  },
  $_ = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  F_ = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  qA = /^\d+\/\d+$/,
  HA = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  YA =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  VA = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  GA = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  XA =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  lo = (r) => qA.test(r),
  Ue = (r) => !!r && !Number.isNaN(Number(r)),
  Si = (r) => !!r && Number.isInteger(Number(r)),
  Tp = (r) => r.endsWith("%") && Ue(r.slice(0, -1)),
  qs = (r) => HA.test(r),
  QA = () => !0,
  $A = (r) => YA.test(r) && !VA.test(r),
  Z_ = () => !1,
  FA = (r) => GA.test(r),
  ZA = (r) => XA.test(r),
  KA = (r) => !he(r) && !pe(r),
  WA = (r) => ko(r, J_, Z_),
  he = (r) => $_.test(r),
  sr = (r) => ko(r, I_, $A),
  Ap = (r) => ko(r, n4, Ue),
  ly = (r) => ko(r, K_, Z_),
  JA = (r) => ko(r, W_, ZA),
  Ku = (r) => ko(r, e2, FA),
  pe = (r) => F_.test(r),
  Rl = (r) => Lo(r, I_),
  IA = (r) => Lo(r, a4),
  cy = (r) => Lo(r, K_),
  e4 = (r) => Lo(r, J_),
  t4 = (r) => Lo(r, W_),
  Wu = (r) => Lo(r, e2, !0),
  ko = (r, n, a) => {
    const s = $_.exec(r);
    return s ? (s[1] ? n(s[1]) : a(s[2])) : !1;
  },
  Lo = (r, n, a = !1) => {
    const s = F_.exec(r);
    return s ? (s[1] ? n(s[1]) : a) : !1;
  },
  K_ = (r) => r === "position" || r === "percentage",
  W_ = (r) => r === "image" || r === "url",
  J_ = (r) => r === "length" || r === "size" || r === "bg-size",
  I_ = (r) => r === "length",
  n4 = (r) => r === "number",
  a4 = (r) => r === "family-name",
  e2 = (r) => r === "shadow",
  s4 = () => {
    const r = ln("color"),
      n = ln("font"),
      a = ln("text"),
      s = ln("font-weight"),
      o = ln("tracking"),
      c = ln("leading"),
      u = ln("breakpoint"),
      d = ln("container"),
      p = ln("spacing"),
      m = ln("radius"),
      x = ln("shadow"),
      v = ln("inset-shadow"),
      _ = ln("text-shadow"),
      S = ln("drop-shadow"),
      E = ln("blur"),
      b = ln("perspective"),
      w = ln("aspect"),
      T = ln("ease"),
      j = ln("animate"),
      A = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      M = () => [
        "center",
        "top",
        "bottom",
        "left",
        "right",
        "top-left",
        "left-top",
        "top-right",
        "right-top",
        "bottom-right",
        "right-bottom",
        "bottom-left",
        "left-bottom",
      ],
      D = () => [...M(), pe, he],
      U = () => ["auto", "hidden", "clip", "visible", "scroll"],
      R = () => ["auto", "contain", "none"],
      k = () => [pe, he, p],
      H = () => [lo, "full", "auto", ...k()],
      F = () => [Si, "none", "subgrid", pe, he],
      ae = () => ["auto", { span: ["full", Si, pe, he] }, Si, pe, he],
      ee = () => [Si, "auto", pe, he],
      xe = () => ["auto", "min", "max", "fr", pe, he],
      re = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
        "baseline",
        "center-safe",
        "end-safe",
      ],
      oe = () => [
        "start",
        "end",
        "center",
        "stretch",
        "center-safe",
        "end-safe",
      ],
      B = () => ["auto", ...k()],
      X = () => [
        lo,
        "auto",
        "full",
        "dvw",
        "dvh",
        "lvw",
        "lvh",
        "svw",
        "svh",
        "min",
        "max",
        "fit",
        ...k(),
      ],
      Q = () => [r, pe, he],
      ce = () => [...M(), cy, ly, { position: [pe, he] }],
      L = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }],
      z = () => ["auto", "cover", "contain", e4, WA, { size: [pe, he] }],
      K = () => [Tp, Rl, sr],
      ne = () => ["", "none", "full", m, pe, he],
      te = () => ["", Ue, Rl, sr],
      ue = () => ["solid", "dashed", "dotted", "double"],
      me = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      se = () => [Ue, Tp, cy, ly],
      Ce = () => ["", "none", E, pe, he],
      Se = () => ["none", Ue, pe, he],
      Ie = () => ["none", Ue, pe, he],
      Ne = () => [Ue, pe, he],
      ie = () => [lo, "full", ...k()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [qs],
        breakpoint: [qs],
        color: [QA],
        container: [qs],
        "drop-shadow": [qs],
        ease: ["in", "out", "in-out"],
        font: [KA],
        "font-weight": [
          "thin",
          "extralight",
          "light",
          "normal",
          "medium",
          "semibold",
          "bold",
          "extrabold",
          "black",
        ],
        "inset-shadow": [qs],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: [
          "dramatic",
          "near",
          "normal",
          "midrange",
          "distant",
          "none",
        ],
        radius: [qs],
        shadow: [qs],
        spacing: ["px", Ue],
        text: [qs],
        "text-shadow": [qs],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"],
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", lo, he, pe, w] }],
        container: ["container"],
        columns: [{ columns: [Ue, he, pe, d] }],
        "break-after": [{ "break-after": A() }],
        "break-before": [{ "break-before": A() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        sr: ["sr-only", "not-sr-only"],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: D() }],
        overflow: [{ overflow: U() }],
        "overflow-x": [{ "overflow-x": U() }],
        "overflow-y": [{ "overflow-y": U() }],
        overscroll: [{ overscroll: R() }],
        "overscroll-x": [{ "overscroll-x": R() }],
        "overscroll-y": [{ "overscroll-y": R() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: H() }],
        "inset-x": [{ "inset-x": H() }],
        "inset-y": [{ "inset-y": H() }],
        start: [{ start: H() }],
        end: [{ end: H() }],
        top: [{ top: H() }],
        right: [{ right: H() }],
        bottom: [{ bottom: H() }],
        left: [{ left: H() }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: [Si, "auto", pe, he] }],
        basis: [{ basis: [lo, "full", "auto", d, ...k()] }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
        flex: [{ flex: [Ue, lo, "auto", "initial", "none", he] }],
        grow: [{ grow: ["", Ue, pe, he] }],
        shrink: [{ shrink: ["", Ue, pe, he] }],
        order: [{ order: [Si, "first", "last", "none", pe, he] }],
        "grid-cols": [{ "grid-cols": F() }],
        "col-start-end": [{ col: ae() }],
        "col-start": [{ "col-start": ee() }],
        "col-end": [{ "col-end": ee() }],
        "grid-rows": [{ "grid-rows": F() }],
        "row-start-end": [{ row: ae() }],
        "row-start": [{ "row-start": ee() }],
        "row-end": [{ "row-end": ee() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": xe() }],
        "auto-rows": [{ "auto-rows": xe() }],
        gap: [{ gap: k() }],
        "gap-x": [{ "gap-x": k() }],
        "gap-y": [{ "gap-y": k() }],
        "justify-content": [{ justify: [...re(), "normal"] }],
        "justify-items": [{ "justify-items": [...oe(), "normal"] }],
        "justify-self": [{ "justify-self": ["auto", ...oe()] }],
        "align-content": [{ content: ["normal", ...re()] }],
        "align-items": [{ items: [...oe(), { baseline: ["", "last"] }] }],
        "align-self": [{ self: ["auto", ...oe(), { baseline: ["", "last"] }] }],
        "place-content": [{ "place-content": re() }],
        "place-items": [{ "place-items": [...oe(), "baseline"] }],
        "place-self": [{ "place-self": ["auto", ...oe()] }],
        p: [{ p: k() }],
        px: [{ px: k() }],
        py: [{ py: k() }],
        ps: [{ ps: k() }],
        pe: [{ pe: k() }],
        pt: [{ pt: k() }],
        pr: [{ pr: k() }],
        pb: [{ pb: k() }],
        pl: [{ pl: k() }],
        m: [{ m: B() }],
        mx: [{ mx: B() }],
        my: [{ my: B() }],
        ms: [{ ms: B() }],
        me: [{ me: B() }],
        mt: [{ mt: B() }],
        mr: [{ mr: B() }],
        mb: [{ mb: B() }],
        ml: [{ ml: B() }],
        "space-x": [{ "space-x": k() }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": k() }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{ size: X() }],
        w: [{ w: [d, "screen", ...X()] }],
        "min-w": [{ "min-w": [d, "screen", "none", ...X()] }],
        "max-w": [
          { "max-w": [d, "screen", "none", "prose", { screen: [u] }, ...X()] },
        ],
        h: [{ h: ["screen", "lh", ...X()] }],
        "min-h": [{ "min-h": ["screen", "lh", "none", ...X()] }],
        "max-h": [{ "max-h": ["screen", "lh", ...X()] }],
        "font-size": [{ text: ["base", a, Rl, sr] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{ font: [s, pe, Ap] }],
        "font-stretch": [
          {
            "font-stretch": [
              "ultra-condensed",
              "extra-condensed",
              "condensed",
              "semi-condensed",
              "normal",
              "semi-expanded",
              "expanded",
              "extra-expanded",
              "ultra-expanded",
              Tp,
              he,
            ],
          },
        ],
        "font-family": [{ font: [IA, he, n] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{ tracking: [o, pe, he] }],
        "line-clamp": [{ "line-clamp": [Ue, "none", pe, Ap] }],
        leading: [{ leading: [c, ...k()] }],
        "list-image": [{ "list-image": ["none", pe, he] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "list-style-type": [{ list: ["disc", "decimal", "none", pe, he] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "placeholder-color": [{ placeholder: Q() }],
        "text-color": [{ text: Q() }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...ue(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: [Ue, "from-font", "auto", pe, sr] },
        ],
        "text-decoration-color": [{ decoration: Q() }],
        "underline-offset": [{ "underline-offset": [Ue, "auto", pe, he] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: k() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              pe,
              he,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", pe, he] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: ce() }],
        "bg-repeat": [{ bg: L() }],
        "bg-size": [{ bg: z() }],
        "bg-image": [
          {
            bg: [
              "none",
              {
                linear: [
                  { to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                  Si,
                  pe,
                  he,
                ],
                radial: ["", pe, he],
                conic: [Si, pe, he],
              },
              t4,
              JA,
            ],
          },
        ],
        "bg-color": [{ bg: Q() }],
        "gradient-from-pos": [{ from: K() }],
        "gradient-via-pos": [{ via: K() }],
        "gradient-to-pos": [{ to: K() }],
        "gradient-from": [{ from: Q() }],
        "gradient-via": [{ via: Q() }],
        "gradient-to": [{ to: Q() }],
        rounded: [{ rounded: ne() }],
        "rounded-s": [{ "rounded-s": ne() }],
        "rounded-e": [{ "rounded-e": ne() }],
        "rounded-t": [{ "rounded-t": ne() }],
        "rounded-r": [{ "rounded-r": ne() }],
        "rounded-b": [{ "rounded-b": ne() }],
        "rounded-l": [{ "rounded-l": ne() }],
        "rounded-ss": [{ "rounded-ss": ne() }],
        "rounded-se": [{ "rounded-se": ne() }],
        "rounded-ee": [{ "rounded-ee": ne() }],
        "rounded-es": [{ "rounded-es": ne() }],
        "rounded-tl": [{ "rounded-tl": ne() }],
        "rounded-tr": [{ "rounded-tr": ne() }],
        "rounded-br": [{ "rounded-br": ne() }],
        "rounded-bl": [{ "rounded-bl": ne() }],
        "border-w": [{ border: te() }],
        "border-w-x": [{ "border-x": te() }],
        "border-w-y": [{ "border-y": te() }],
        "border-w-s": [{ "border-s": te() }],
        "border-w-e": [{ "border-e": te() }],
        "border-w-t": [{ "border-t": te() }],
        "border-w-r": [{ "border-r": te() }],
        "border-w-b": [{ "border-b": te() }],
        "border-w-l": [{ "border-l": te() }],
        "divide-x": [{ "divide-x": te() }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": te() }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{ border: [...ue(), "hidden", "none"] }],
        "divide-style": [{ divide: [...ue(), "hidden", "none"] }],
        "border-color": [{ border: Q() }],
        "border-color-x": [{ "border-x": Q() }],
        "border-color-y": [{ "border-y": Q() }],
        "border-color-s": [{ "border-s": Q() }],
        "border-color-e": [{ "border-e": Q() }],
        "border-color-t": [{ "border-t": Q() }],
        "border-color-r": [{ "border-r": Q() }],
        "border-color-b": [{ "border-b": Q() }],
        "border-color-l": [{ "border-l": Q() }],
        "divide-color": [{ divide: Q() }],
        "outline-style": [{ outline: [...ue(), "none", "hidden"] }],
        "outline-offset": [{ "outline-offset": [Ue, pe, he] }],
        "outline-w": [{ outline: ["", Ue, Rl, sr] }],
        "outline-color": [{ outline: Q() }],
        shadow: [{ shadow: ["", "none", x, Wu, Ku] }],
        "shadow-color": [{ shadow: Q() }],
        "inset-shadow": [{ "inset-shadow": ["none", v, Wu, Ku] }],
        "inset-shadow-color": [{ "inset-shadow": Q() }],
        "ring-w": [{ ring: te() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: Q() }],
        "ring-offset-w": [{ "ring-offset": [Ue, sr] }],
        "ring-offset-color": [{ "ring-offset": Q() }],
        "inset-ring-w": [{ "inset-ring": te() }],
        "inset-ring-color": [{ "inset-ring": Q() }],
        "text-shadow": [{ "text-shadow": ["none", _, Wu, Ku] }],
        "text-shadow-color": [{ "text-shadow": Q() }],
        opacity: [{ opacity: [Ue, pe, he] }],
        "mix-blend": [
          { "mix-blend": [...me(), "plus-darker", "plus-lighter"] },
        ],
        "bg-blend": [{ "bg-blend": me() }],
        "mask-clip": [
          {
            "mask-clip": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
          "mask-no-clip",
        ],
        "mask-composite": [
          { mask: ["add", "subtract", "intersect", "exclude"] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [Ue] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": se() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": se() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": Q() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": Q() }],
        "mask-image-t-from-pos": [{ "mask-t-from": se() }],
        "mask-image-t-to-pos": [{ "mask-t-to": se() }],
        "mask-image-t-from-color": [{ "mask-t-from": Q() }],
        "mask-image-t-to-color": [{ "mask-t-to": Q() }],
        "mask-image-r-from-pos": [{ "mask-r-from": se() }],
        "mask-image-r-to-pos": [{ "mask-r-to": se() }],
        "mask-image-r-from-color": [{ "mask-r-from": Q() }],
        "mask-image-r-to-color": [{ "mask-r-to": Q() }],
        "mask-image-b-from-pos": [{ "mask-b-from": se() }],
        "mask-image-b-to-pos": [{ "mask-b-to": se() }],
        "mask-image-b-from-color": [{ "mask-b-from": Q() }],
        "mask-image-b-to-color": [{ "mask-b-to": Q() }],
        "mask-image-l-from-pos": [{ "mask-l-from": se() }],
        "mask-image-l-to-pos": [{ "mask-l-to": se() }],
        "mask-image-l-from-color": [{ "mask-l-from": Q() }],
        "mask-image-l-to-color": [{ "mask-l-to": Q() }],
        "mask-image-x-from-pos": [{ "mask-x-from": se() }],
        "mask-image-x-to-pos": [{ "mask-x-to": se() }],
        "mask-image-x-from-color": [{ "mask-x-from": Q() }],
        "mask-image-x-to-color": [{ "mask-x-to": Q() }],
        "mask-image-y-from-pos": [{ "mask-y-from": se() }],
        "mask-image-y-to-pos": [{ "mask-y-to": se() }],
        "mask-image-y-from-color": [{ "mask-y-from": Q() }],
        "mask-image-y-to-color": [{ "mask-y-to": Q() }],
        "mask-image-radial": [{ "mask-radial": [pe, he] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": se() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": se() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": Q() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": Q() }],
        "mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: ["side", "corner"], farthest: ["side", "corner"] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": M() }],
        "mask-image-conic-pos": [{ "mask-conic": [Ue] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": se() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": se() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": Q() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": Q() }],
        "mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
        "mask-origin": [
          {
            "mask-origin": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
        ],
        "mask-position": [{ mask: ce() }],
        "mask-repeat": [{ mask: L() }],
        "mask-size": [{ mask: z() }],
        "mask-type": [{ "mask-type": ["alpha", "luminance"] }],
        "mask-image": [{ mask: ["none", pe, he] }],
        filter: [{ filter: ["", "none", pe, he] }],
        blur: [{ blur: Ce() }],
        brightness: [{ brightness: [Ue, pe, he] }],
        contrast: [{ contrast: [Ue, pe, he] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", S, Wu, Ku] }],
        "drop-shadow-color": [{ "drop-shadow": Q() }],
        grayscale: [{ grayscale: ["", Ue, pe, he] }],
        "hue-rotate": [{ "hue-rotate": [Ue, pe, he] }],
        invert: [{ invert: ["", Ue, pe, he] }],
        saturate: [{ saturate: [Ue, pe, he] }],
        sepia: [{ sepia: ["", Ue, pe, he] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none", pe, he] }],
        "backdrop-blur": [{ "backdrop-blur": Ce() }],
        "backdrop-brightness": [{ "backdrop-brightness": [Ue, pe, he] }],
        "backdrop-contrast": [{ "backdrop-contrast": [Ue, pe, he] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": ["", Ue, pe, he] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [Ue, pe, he] }],
        "backdrop-invert": [{ "backdrop-invert": ["", Ue, pe, he] }],
        "backdrop-opacity": [{ "backdrop-opacity": [Ue, pe, he] }],
        "backdrop-saturate": [{ "backdrop-saturate": [Ue, pe, he] }],
        "backdrop-sepia": [{ "backdrop-sepia": ["", Ue, pe, he] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": k() }],
        "border-spacing-x": [{ "border-spacing-x": k() }],
        "border-spacing-y": [{ "border-spacing-y": k() }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "",
              "all",
              "colors",
              "opacity",
              "shadow",
              "transform",
              "none",
              pe,
              he,
            ],
          },
        ],
        "transition-behavior": [{ transition: ["normal", "discrete"] }],
        duration: [{ duration: [Ue, "initial", pe, he] }],
        ease: [{ ease: ["linear", "initial", T, pe, he] }],
        delay: [{ delay: [Ue, pe, he] }],
        animate: [{ animate: ["none", j, pe, he] }],
        backface: [{ backface: ["hidden", "visible"] }],
        perspective: [{ perspective: [b, pe, he] }],
        "perspective-origin": [{ "perspective-origin": D() }],
        rotate: [{ rotate: Se() }],
        "rotate-x": [{ "rotate-x": Se() }],
        "rotate-y": [{ "rotate-y": Se() }],
        "rotate-z": [{ "rotate-z": Se() }],
        scale: [{ scale: Ie() }],
        "scale-x": [{ "scale-x": Ie() }],
        "scale-y": [{ "scale-y": Ie() }],
        "scale-z": [{ "scale-z": Ie() }],
        "scale-3d": ["scale-3d"],
        skew: [{ skew: Ne() }],
        "skew-x": [{ "skew-x": Ne() }],
        "skew-y": [{ "skew-y": Ne() }],
        transform: [{ transform: [pe, he, "", "none", "gpu", "cpu"] }],
        "transform-origin": [{ origin: D() }],
        "transform-style": [{ transform: ["3d", "flat"] }],
        translate: [{ translate: ie() }],
        "translate-x": [{ "translate-x": ie() }],
        "translate-y": [{ "translate-y": ie() }],
        "translate-z": [{ "translate-z": ie() }],
        "translate-none": ["translate-none"],
        accent: [{ accent: Q() }],
        appearance: [{ appearance: ["none", "auto"] }],
        "caret-color": [{ caret: Q() }],
        "color-scheme": [
          {
            scheme: [
              "normal",
              "dark",
              "light",
              "light-dark",
              "only-dark",
              "only-light",
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              pe,
              he,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": ["fixed", "content"] }],
        "pointer-events": [{ "pointer-events": ["auto", "none"] }],
        resize: [{ resize: ["none", "", "y", "x"] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": k() }],
        "scroll-mx": [{ "scroll-mx": k() }],
        "scroll-my": [{ "scroll-my": k() }],
        "scroll-ms": [{ "scroll-ms": k() }],
        "scroll-me": [{ "scroll-me": k() }],
        "scroll-mt": [{ "scroll-mt": k() }],
        "scroll-mr": [{ "scroll-mr": k() }],
        "scroll-mb": [{ "scroll-mb": k() }],
        "scroll-ml": [{ "scroll-ml": k() }],
        "scroll-p": [{ "scroll-p": k() }],
        "scroll-px": [{ "scroll-px": k() }],
        "scroll-py": [{ "scroll-py": k() }],
        "scroll-ps": [{ "scroll-ps": k() }],
        "scroll-pe": [{ "scroll-pe": k() }],
        "scroll-pt": [{ "scroll-pt": k() }],
        "scroll-pr": [{ "scroll-pr": k() }],
        "scroll-pb": [{ "scroll-pb": k() }],
        "scroll-pl": [{ "scroll-pl": k() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          {
            "will-change": ["auto", "scroll", "contents", "transform", pe, he],
          },
        ],
        fill: [{ fill: ["none", ...Q()] }],
        "stroke-w": [{ stroke: [Ue, Rl, sr, Ap] }],
        stroke: [{ stroke: ["none", ...Q()] }],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-x",
          "border-w-y",
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-x",
          "border-color-y",
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": [
          "translate",
          "translate-x",
          "translate-y",
          "translate-z",
        ],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
      orderSensitiveModifiers: [
        "*",
        "**",
        "after",
        "backdrop",
        "before",
        "details-content",
        "file",
        "first-letter",
        "first-line",
        "marker",
        "placeholder",
        "selection",
      ],
    };
  },
  i4 = UA(s4);

export { i4 };
