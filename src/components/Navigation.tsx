// Recovered from the published static build of soul23.mx
import { C, g } from "../vendor/aliases";

const S_ = [
    { label: "Nosotros / About", href: "/about" },
    { label: "Contacto / Contact", href: "/contact" },
    { label: "Sitios web", href: "#servicios" },
    { label: "Contenido", href: "#contenido" },
    { label: "Automatizaciones", href: "/automatizaciones" },
    { label: "Cómo funciona", href: "#como-funciona" },
    { label: "Portafolio", href: "#portafolio" },
    { label: "Privacidad", href: "/privacidad" },
    { label: "Términos", href: "/terminos" },
  ],
  w_ = S_.filter((r) => r.label !== "Portafolio");
function bc({ showInlineLinks: r = !1 }) {
  const n = C.useRef(null),
    [a, s] = C.useState("hero");
  C.useEffect(() => {
    const d = () => {
      if (window.scrollY <= 24) {
        s("hero");
        return;
      }
      const m = document
          .elementFromPoint(window.innerWidth / 2, 96)
          ?.closest("section, footer"),
        x = !!(
          m?.className.toString().includes("bg-obsidian") ||
          m?.className.toString().includes("bg-void")
        );
      s(x ? "dark" : "light");
    };
    return (
      d(),
      window.addEventListener("scroll", d, { passive: !0 }),
      window.addEventListener("resize", d),
      () => {
        (window.removeEventListener("scroll", d),
          window.removeEventListener("resize", d));
      }
    );
  }, []);
  const o = a === "hero" || a === "dark",
    c =
      a === "hero"
        ? "transparent"
        : a === "dark"
          ? "rgba(10, 10, 10, 0.88)"
          : "rgba(244, 239, 230, 0.9)",
    u = (d, p) => {
      if (!p.startsWith("#")) return;
      if (window.location.pathname !== "/") {
        window.location.href = "/" + p;
        return;
      }
      d.preventDefault();
      const m = document.querySelector(p);
      m && m.scrollIntoView({ behavior: "smooth" });
    };
  return g.jsx("nav", {
    "code-path": "src/components/Navigation.tsx:76:5",
    ref: n,
    className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${a !== "hero" ? "backdrop-blur-md shadow-sm" : ""}`,
    style: { backgroundColor: c },
    children: g.jsxs("div", {
      "code-path": "src/components/Navigation.tsx:83:7",
      className:
        "max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20",
      children: [
        g.jsx("a", {
          "code-path": "src/components/Navigation.tsx:84:9",
          href: "/",
          className: "inline-flex items-center",
          "aria-label": "soul:23 inicio",
          children: g.jsx("img", {
            "code-path": "src/components/Navigation.tsx:85:11",
            src: o
              ? "/images/logos/logo_soul23_cream.svg"
              : "/images/logos/logo_soul23.svg",
            alt: "soul:23",
            className: "h-9 w-auto",
          }),
        }),
        r &&
          g.jsx("div", {
            "code-path": "src/components/Navigation.tsx:93:11",
            className: "hidden xl:flex items-center gap-8",
            children: S_.map((d) =>
              g.jsx(
                "a",
                {
                  "code-path": "src/components/Navigation.tsx:95:15",
                  href: d.href,
                  onClick: (p) => u(p, d.href),
                  className: `text-xs font-sans font-normal uppercase tracking-[0.05em] hover:text-amber transition-colors duration-300 ${o ? "text-alabaster" : "text-void"}`,
                  children: d.label,
                },
                d.label,
              ),
            ),
          }),
        g.jsxs("div", {
          "code-path": "src/components/Navigation.tsx:109:9",
          className: "hidden md:flex items-center gap-3",
          children: [
            g.jsx("a", {
              "code-path": "src/components/Navigation.tsx:110:11",
              href: "#contacto",
              onClick: (d) => u(d, "#contacto"),
              className: `inline-flex items-center px-5 py-3 text-sm font-medium rounded-lg border transition-colors duration-300 ${o ? "border-alabaster/40 text-alabaster hover:bg-alabaster hover:text-void" : "border-void/20 text-void hover:bg-void hover:text-alabaster"}`,
              children: "Contactar",
            }),
            g.jsx("a", {
              "code-path": "src/components/Navigation.tsx:121:11",
              href: "https://calendly.com/alma_dev/30min",
              target: "_blank",
              rel: "noreferrer",
              className: `inline-flex items-center px-5 py-3 text-sm font-medium rounded-lg transition-colors duration-300 ${o ? "bg-alabaster text-void hover:bg-amber" : "bg-void text-alabaster hover:bg-amber hover:text-void"}`,
              children: "Agendar consultoría gratis",
            }),
            g.jsx(jN, {
              "code-path": "src/components/Navigation.tsx:133:11",
              isDarkNav: o,
            }),
          ],
        }),
        g.jsx(RN, {
          "code-path": "src/components/Navigation.tsx:136:9",
          isDarkNav: o,
        }),
      ],
    }),
  });
}
function jN({ isDarkNav: r }) {
  const [n, a] = C.useState(!1);
  C.useEffect(() => {
    if (!n) return;
    const o = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const c = (u) => {
      u.key === "Escape" && a(!1);
    };
    return (
      window.addEventListener("keydown", c),
      () => {
        ((document.body.style.overflow = o),
          window.removeEventListener("keydown", c));
      }
    );
  }, [n]);
  const s = (o, c) => {
    if (!c.startsWith("#")) {
      a(!1);
      return;
    }
    if (window.location.pathname !== "/") {
      (a(!1), (window.location.href = "/" + c));
      return;
    }
    (o.preventDefault(),
      a(!1),
      window.requestAnimationFrame(() => {
        const u = document.querySelector(c);
        u && u.scrollIntoView({ behavior: "smooth" });
      }));
  };
  return g.jsxs("div", {
    "code-path": "src/components/Navigation.tsx:189:5",
    className: "hidden md:block",
    children: [
      g.jsx("button", {
        "code-path": "src/components/Navigation.tsx:190:7",
        onClick: () => a(!0),
        className: `inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors duration-300 ${r ? "border-alabaster/40 text-alabaster hover:bg-alabaster hover:text-void" : "border-void/20 text-void hover:bg-void hover:text-alabaster"}`,
        "aria-label": "Abrir menu",
        "aria-expanded": n,
        children: g.jsxs("svg", {
          "code-path": "src/components/Navigation.tsx:200:9",
          width: "22",
          height: "22",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2",
          children: [
            g.jsx("line", {
              "code-path": "src/components/Navigation.tsx:201:11",
              x1: "4",
              y1: "7",
              x2: "20",
              y2: "7",
            }),
            g.jsx("line", {
              "code-path": "src/components/Navigation.tsx:202:11",
              x1: "8",
              y1: "12",
              x2: "20",
              y2: "12",
            }),
            g.jsx("line", {
              "code-path": "src/components/Navigation.tsx:203:11",
              x1: "4",
              y1: "17",
              x2: "20",
              y2: "17",
            }),
          ],
        }),
      }),
      n &&
        g.jsxs("div", {
          "code-path": "src/components/Navigation.tsx:208:9",
          className: "fixed inset-0 z-[999]",
          children: [
            g.jsx("button", {
              "code-path": "src/components/Navigation.tsx:209:11",
              type: "button",
              className: "fixed inset-0 bg-void/45 backdrop-blur-sm",
              "aria-label": "Cerrar menu",
              onClick: () => a(!1),
            }),
            g.jsxs("aside", {
              "code-path": "src/components/Navigation.tsx:215:11",
              className:
                "fixed inset-y-0 right-0 flex h-[100dvh] w-[440px] max-w-[calc(100vw-2rem)] flex-col bg-alabaster shadow-2xl",
              children: [
                g.jsxs("div", {
                  "code-path": "src/components/Navigation.tsx:216:13",
                  className:
                    "flex items-center justify-between border-b border-sand px-8 py-7",
                  children: [
                    g.jsx("a", {
                      "code-path": "src/components/Navigation.tsx:217:15",
                      href: "/",
                      "aria-label": "soul:23 inicio",
                      onClick: () => a(!1),
                      children: g.jsx("img", {
                        "code-path": "src/components/Navigation.tsx:218:17",
                        src: "/images/logos/logo_soul23.svg",
                        alt: "soul:23",
                        className: "h-10 w-auto",
                      }),
                    }),
                    g.jsx("button", {
                      "code-path": "src/components/Navigation.tsx:224:15",
                      onClick: () => a(!1),
                      className:
                        "flex h-11 w-11 items-center justify-center rounded-lg border border-void/15 text-void hover:bg-void hover:text-alabaster transition-colors",
                      "aria-label": "Cerrar menu",
                      children: g.jsxs("svg", {
                        "code-path": "src/components/Navigation.tsx:229:17",
                        width: "24",
                        height: "24",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        children: [
                          g.jsx("line", {
                            "code-path": "src/components/Navigation.tsx:230:19",
                            x1: "18",
                            y1: "6",
                            x2: "6",
                            y2: "18",
                          }),
                          g.jsx("line", {
                            "code-path": "src/components/Navigation.tsx:231:19",
                            x1: "6",
                            y1: "6",
                            x2: "18",
                            y2: "18",
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
                g.jsxs("div", {
                  "code-path": "src/components/Navigation.tsx:236:13",
                  className: "flex-1 overflow-y-auto px-8 py-8",
                  children: [
                    g.jsx("p", {
                      "code-path": "src/components/Navigation.tsx:237:15",
                      className: "text-caption text-ash mb-5",
                      children: "Menu",
                    }),
                    g.jsx("div", {
                      "code-path": "src/components/Navigation.tsx:238:15",
                      className: "flex flex-col gap-4",
                      children: w_.map((o) =>
                        g.jsxs(
                          "a",
                          {
                            "code-path": "src/components/Navigation.tsx:240:19",
                            href: o.href,
                            onClick: (c) => s(c, o.href),
                            className:
                              "group flex items-center justify-between border-b border-sand pb-4 font-serif text-3xl leading-none text-void transition-colors hover:text-amber",
                            children: [
                              o.label,
                              g.jsx("span", {
                                "code-path":
                                  "src/components/Navigation.tsx:247:21",
                                className:
                                  "text-base text-ash transition-transform group-hover:translate-x-1",
                                children: "→",
                              }),
                            ],
                          },
                          o.label,
                        ),
                      ),
                    }),
                  ],
                }),
                g.jsxs("div", {
                  "code-path": "src/components/Navigation.tsx:255:13",
                  className: "border-t border-sand px-8 py-6 space-y-3",
                  children: [
                    g.jsx("a", {
                      "code-path": "src/components/Navigation.tsx:256:15",
                      href: "#contacto",
                      onClick: (o) => s(o, "#contacto"),
                      className:
                        "inline-flex w-full items-center justify-center px-6 py-4 border border-void/20 text-void text-base font-medium rounded-lg hover:bg-void hover:text-alabaster transition-colors",
                      children: "Contactar",
                    }),
                    g.jsx("a", {
                      "code-path": "src/components/Navigation.tsx:263:15",
                      href: "https://calendly.com/alma_dev/30min",
                      target: "_blank",
                      rel: "noreferrer",
                      onClick: () => a(!1),
                      className:
                        "inline-flex w-full items-center justify-center px-6 py-4 bg-void text-alabaster text-base font-medium rounded-lg hover:bg-amber hover:text-void transition-colors",
                      children: "Agendar consultoría gratis",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
function RN({ isDarkNav: r }) {
  const [n, a] = C.useState(!1);
  C.useEffect(() => {
    if (!n) return;
    const o = document.body.style.overflow;
    return (
      (document.body.style.overflow = "hidden"),
      () => {
        document.body.style.overflow = o;
      }
    );
  }, [n]);
  const s = (o, c) => {
    if (!c.startsWith("#")) {
      a(!1);
      return;
    }
    if (window.location.pathname !== "/") {
      (a(!1), (window.location.href = "/" + c));
      return;
    }
    (o.preventDefault(),
      a(!1),
      window.requestAnimationFrame(() => {
        const u = document.querySelector(c);
        u && u.scrollIntoView({ behavior: "smooth" });
      }));
  };
  return g.jsxs("div", {
    "code-path": "src/components/Navigation.tsx:320:5",
    className: "md:hidden",
    children: [
      g.jsx("button", {
        "code-path": "src/components/Navigation.tsx:321:7",
        onClick: () => a(!n),
        className: `p-2 transition-colors ${n ? "text-void" : r ? "text-alabaster" : "text-void"}`,
        "aria-label": "Toggle menu",
        children: g.jsx("svg", {
          "code-path": "src/components/Navigation.tsx:326:9",
          width: "24",
          height: "24",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2",
          children: n
            ? g.jsxs(g.Fragment, {
                children: [
                  g.jsx("line", {
                    "code-path": "src/components/Navigation.tsx:329:15",
                    x1: "18",
                    y1: "6",
                    x2: "6",
                    y2: "18",
                  }),
                  g.jsx("line", {
                    "code-path": "src/components/Navigation.tsx:330:15",
                    x1: "6",
                    y1: "6",
                    x2: "18",
                    y2: "18",
                  }),
                ],
              })
            : g.jsxs(g.Fragment, {
                children: [
                  g.jsx("line", {
                    "code-path": "src/components/Navigation.tsx:334:15",
                    x1: "3",
                    y1: "6",
                    x2: "21",
                    y2: "6",
                  }),
                  g.jsx("line", {
                    "code-path": "src/components/Navigation.tsx:335:15",
                    x1: "3",
                    y1: "12",
                    x2: "21",
                    y2: "12",
                  }),
                  g.jsx("line", {
                    "code-path": "src/components/Navigation.tsx:336:15",
                    x1: "3",
                    y1: "18",
                    x2: "21",
                    y2: "18",
                  }),
                ],
              }),
        }),
      }),
      n &&
        g.jsx("div", {
          "code-path": "src/components/Navigation.tsx:343:9",
          className:
            "fixed inset-0 z-[999] h-[100dvh] bg-alabaster overflow-y-auto overscroll-contain",
          children: g.jsxs("div", {
            "code-path": "src/components/Navigation.tsx:344:11",
            className: "min-h-[100dvh] flex flex-col px-6 py-6",
            children: [
              g.jsxs("div", {
                "code-path": "src/components/Navigation.tsx:345:13",
                className: "flex items-center justify-between",
                children: [
                  g.jsx("a", {
                    "code-path": "src/components/Navigation.tsx:346:15",
                    href: "/",
                    "aria-label": "soul:23 inicio",
                    onClick: () => a(!1),
                    children: g.jsx("img", {
                      "code-path": "src/components/Navigation.tsx:347:17",
                      src: "/images/logos/logo_soul23.svg",
                      alt: "soul:23",
                      className: "h-10 w-auto",
                    }),
                  }),
                  g.jsx("button", {
                    "code-path": "src/components/Navigation.tsx:353:15",
                    onClick: () => a(!1),
                    className: "p-2 text-void",
                    "aria-label": "Cerrar menu",
                    children: g.jsxs("svg", {
                      "code-path": "src/components/Navigation.tsx:358:17",
                      width: "26",
                      height: "26",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2",
                      children: [
                        g.jsx("line", {
                          "code-path": "src/components/Navigation.tsx:359:19",
                          x1: "18",
                          y1: "6",
                          x2: "6",
                          y2: "18",
                        }),
                        g.jsx("line", {
                          "code-path": "src/components/Navigation.tsx:360:19",
                          x1: "6",
                          y1: "6",
                          x2: "18",
                          y2: "18",
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              g.jsx("div", {
                "code-path": "src/components/Navigation.tsx:365:13",
                className: "flex-1 flex flex-col justify-center gap-5",
                children: w_.map((o) =>
                  g.jsx(
                    "a",
                    {
                      "code-path": "src/components/Navigation.tsx:367:17",
                      href: o.href,
                      onClick: (c) => s(c, o.href),
                      className:
                        "font-serif text-3xl min-[390px]:text-4xl leading-none text-void hover:text-amber transition-colors",
                      children: o.label,
                    },
                    o.label,
                  ),
                ),
              }),
              g.jsxs("div", {
                "code-path": "src/components/Navigation.tsx:378:13",
                className: "border-t border-sand pt-6 space-y-3",
                children: [
                  g.jsx("a", {
                    "code-path": "src/components/Navigation.tsx:379:15",
                    href: "#contacto",
                    onClick: (o) => s(o, "#contacto"),
                    className:
                      "inline-flex w-full items-center justify-center px-6 py-4 border border-void/20 text-void text-base font-medium rounded-lg hover:bg-void hover:text-alabaster transition-colors",
                    children: "Contactar",
                  }),
                  g.jsx("a", {
                    "code-path": "src/components/Navigation.tsx:386:15",
                    href: "https://calendly.com/alma_dev/30min",
                    target: "_blank",
                    rel: "noreferrer",
                    onClick: () => a(!1),
                    className:
                      "inline-flex w-full items-center justify-center px-6 py-4 bg-void text-alabaster text-base font-medium rounded-lg hover:bg-amber hover:text-void transition-colors",
                    children: "Agendar consultoría gratis",
                  }),
                  g.jsx("p", {
                    "code-path": "src/components/Navigation.tsx:395:15",
                    className: "mt-4 text-center text-sm text-ash",
                    children: "hi@soul23.mx",
                  }),
                ],
              }),
            ],
          }),
        }),
    ],
  });
}

export { bc };
