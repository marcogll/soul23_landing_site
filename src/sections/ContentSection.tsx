// Recovered from the published static build of soul23.mx
import { M_, N5, T_, j_ } from "../vendor/lucide";
import { C, Te, g, wt } from "../vendor/aliases";

const mT = [
    { icon: M_, label: "Diseño para marca, campañas y piezas comerciales" },
    { icon: T_, label: "Fotografía y video para sitio web, redes y ads" },
    {
      icon: j_,
      label: "Reels, clips cortos y material optimizado para mobile",
    },
    { icon: N5, label: "Publicidad digital con creativos y métricas claras" },
  ],
  gT = [
    {
      src: "/images/content/social-card.jpg",
      alt: "Diseño social de soul:23",
      className: "md:row-span-2 aspect-[4/5] md:aspect-auto",
    },
    {
      src: "/images/content/work1.jpg",
      alt: "Producción de contenido audiovisual",
      className: "aspect-[4/3]",
    },
    {
      src: "/images/content/work2.jpg",
      alt: "Diseño y contenido para marca",
      className: "aspect-[4/3]",
    },
    {
      src: "/images/content/work3.jpg",
      alt: "Contenido visual para campañas",
      className: "aspect-[4/3]",
    },
    {
      src: "/images/content/work4.jpg",
      alt: "Material creativo para redes",
      className: "aspect-[4/3]",
    },
  ];
function xT() {
  const r = C.useRef(null),
    n = C.useRef(null);
  return (
    C.useEffect(() => {
      if (window.matchMedia("(max-width: 767px)").matches || !n.current) return;
      const a = wt.fromTo(
        n.current.children,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: r.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        },
      );
      return () => {
        (a.kill(), Te.getById("content-visuals")?.kill());
      };
    }, []),
    g.jsx("section", {
      "code-path": "src/sections/ContentSection.tsx:55:5",
      id: "contenido",
      ref: r,
      className: "py-20 md:py-40 bg-sand",
      children: g.jsx("div", {
        "code-path": "src/sections/ContentSection.tsx:56:7",
        className: "max-w-7xl mx-auto px-6 lg:px-8",
        children: g.jsxs("div", {
          "code-path": "src/sections/ContentSection.tsx:57:9",
          className:
            "grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14 lg:gap-20 items-center",
          children: [
            g.jsxs("div", {
              "code-path": "src/sections/ContentSection.tsx:58:11",
              children: [
                g.jsx("p", {
                  "code-path": "src/sections/ContentSection.tsx:59:13",
                  className: "text-caption text-ash mb-4",
                  children: "Marketing y contenido",
                }),
                g.jsx("h2", {
                  "code-path": "src/sections/ContentSection.tsx:60:13",
                  className: "text-display-l text-void mb-6",
                  children:
                    "También hacemos que la marca se vea, se entienda y se mueva.",
                }),
                g.jsx("p", {
                  "code-path": "src/sections/ContentSection.tsx:63:13",
                  className:
                    "text-charcoal text-lg leading-relaxed font-sans font-light mb-10",
                  children:
                    "El sitio necesita una marca sólida y contenido que pueda vivir en redes, campañas y páginas de venta. Diseñamos piezas visuales, contenido audiovisual y creativos publicitarios pensados para conversión.",
                }),
                g.jsx("div", {
                  "code-path": "src/sections/ContentSection.tsx:67:13",
                  className: "space-y-5 mb-10",
                  children: mT.map((a) =>
                    g.jsxs(
                      "div",
                      {
                        "code-path": "src/sections/ContentSection.tsx:69:17",
                        className: "flex items-center gap-4",
                        children: [
                          g.jsx("div", {
                            "code-path":
                              "src/sections/ContentSection.tsx:70:19",
                            className:
                              "w-10 h-10 rounded-lg bg-white flex items-center justify-center flex-shrink-0 shadow-xs",
                            children: g.jsx(a.icon, {
                              "code-path":
                                "src/sections/ContentSection.tsx:71:21",
                              className: "w-5 h-5 text-amber",
                            }),
                          }),
                          g.jsx("span", {
                            "code-path":
                              "src/sections/ContentSection.tsx:73:19",
                            className: "text-void font-sans",
                            children: a.label,
                          }),
                        ],
                      },
                      a.label,
                    ),
                  ),
                }),
                g.jsxs("a", {
                  "code-path": "src/sections/ContentSection.tsx:78:13",
                  href: "/contenido",
                  className:
                    "group inline-flex items-center gap-3 px-8 py-4 bg-amber text-void font-semibold rounded-xl hover:bg-void hover:text-alabaster transition-all duration-300 shadow-lg hover:shadow-xl",
                  children: [
                    g.jsx(j_, {
                      "code-path": "src/sections/ContentSection.tsx:82:15",
                      className: "w-5 h-5",
                    }),
                    g.jsx("span", {
                      "code-path": "src/sections/ContentSection.tsx:83:15",
                      children: "Explora nuestros trabajos audiovisuales",
                    }),
                    g.jsx("svg", {
                      "code-path": "src/sections/ContentSection.tsx:84:15",
                      className:
                        "w-4 h-4 transition-transform duration-300 group-hover:translate-x-1",
                      fill: "none",
                      viewBox: "0 0 24 24",
                      stroke: "currentColor",
                      strokeWidth: 2,
                      children: g.jsx("path", {
                        "code-path": "src/sections/ContentSection.tsx:85:17",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        d: "M17 8l4 4m0 0l-4 4m4-4H3",
                      }),
                    }),
                  ],
                }),
              ],
            }),
            g.jsx("div", {
              "code-path": "src/sections/ContentSection.tsx:90:11",
              ref: n,
              className: "grid grid-cols-2 gap-4",
              children: gT.map((a) =>
                g.jsx(
                  "div",
                  {
                    "code-path": "src/sections/ContentSection.tsx:92:15",
                    className: `rounded-lg overflow-hidden bg-white shadow-card opacity-100 md:opacity-0 ${a.className}`,
                    children: g.jsx("img", {
                      "code-path": "src/sections/ContentSection.tsx:96:17",
                      src: a.src,
                      alt: a.alt,
                      className: "w-full h-full object-cover",
                      loading: "lazy",
                    }),
                  },
                  a.src,
                ),
              ),
            }),
          ],
        }),
      }),
    })
  );
}

export { xT };
