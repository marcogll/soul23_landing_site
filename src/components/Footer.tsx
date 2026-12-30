// Recovered from the published static build of soul23.mx
import { g } from "../vendor/aliases";

const MN = [
    { label: "Sitios web", href: "/#servicios" },
    { label: "Marketing y diseño", href: "/#servicios" },
    { label: "Contenido audiovisual", href: "/contenido" },
    { label: "Automatizaciones", href: "/automatizaciones" },
  ],
  zN = [
    { label: "General", value: "hi@soul23.mx", href: "mailto:hi@soul23.mx" },
    {
      label: "Privacidad",
      value: "privacy@soul23.mx",
      href: "mailto:privacy@soul23.mx",
    },
  ],
  ON = [
    { label: "soul23.mx", href: "https://soul23.mx" },
    { label: "Instagram", href: "https://www.instagram.com/soul23.mx" },
  ];
function _c() {
  return g.jsx("footer", {
    "code-path": "src/components/Footer.tsx:20:5",
    id: "nosotros",
    className: "bg-void pt-24 pb-10",
    children: g.jsxs("div", {
      "code-path": "src/components/Footer.tsx:21:7",
      className: "max-w-6xl mx-auto px-6 lg:px-8",
      children: [
        g.jsxs("div", {
          "code-path": "src/components/Footer.tsx:22:9",
          className:
            "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16",
          children: [
            g.jsxs("div", {
              "code-path": "src/components/Footer.tsx:23:11",
              children: [
                g.jsx("img", {
                  "code-path": "src/components/Footer.tsx:24:13",
                  src: "/images/logos/logo_soul23_cream.svg",
                  alt: "soul:23",
                  className: "h-12 w-auto mb-6",
                }),
                g.jsx("p", {
                  "code-path": "src/components/Footer.tsx:29:13",
                  className:
                    "text-ash text-base leading-relaxed font-sans font-light max-w-xs",
                  children:
                    "Agencia digital para sitios web, diseño, marketing, contenido audiovisual, automatización y web apps.",
                }),
              ],
            }),
            g.jsxs("div", {
              "code-path": "src/components/Footer.tsx:34:11",
              children: [
                g.jsx("h4", {
                  "code-path": "src/components/Footer.tsx:35:13",
                  className: "text-alabaster font-medium mb-6 font-sans",
                  children: "Servicios",
                }),
                g.jsx("ul", {
                  "code-path": "src/components/Footer.tsx:36:13",
                  className: "space-y-3",
                  children: MN.map((r) =>
                    g.jsx(
                      "li",
                      {
                        "code-path": "src/components/Footer.tsx:38:17",
                        children: g.jsx("a", {
                          "code-path": "src/components/Footer.tsx:39:19",
                          href: r.href,
                          className:
                            "text-ash hover:text-amber transition-colors duration-300 font-sans font-light",
                          children: r.label,
                        }),
                      },
                      r.label,
                    ),
                  ),
                }),
              ],
            }),
            g.jsxs("div", {
              "code-path": "src/components/Footer.tsx:50:11",
              children: [
                g.jsx("h4", {
                  "code-path": "src/components/Footer.tsx:51:13",
                  className: "text-alabaster font-medium mb-6 font-sans",
                  children: "Contacto",
                }),
                g.jsxs("ul", {
                  "code-path": "src/components/Footer.tsx:52:13",
                  className: "space-y-3",
                  children: [
                    zN.map((r) =>
                      g.jsxs(
                        "li",
                        {
                          "code-path": "src/components/Footer.tsx:54:17",
                          className: "text-ash font-sans font-light",
                          children: [
                            g.jsx("span", {
                              "code-path": "src/components/Footer.tsx:55:19",
                              className:
                                "block text-xs uppercase tracking-[0.05em] text-ash/70",
                              children: r.label,
                            }),
                            g.jsx("a", {
                              "code-path": "src/components/Footer.tsx:58:19",
                              href: r.href,
                              className: "hover:text-amber transition-colors",
                              children: r.value,
                            }),
                          ],
                        },
                        r.value,
                      ),
                    ),
                    g.jsx("li", {
                      "code-path": "src/components/Footer.tsx:63:15",
                      className: "text-ash font-sans font-light",
                      children: g.jsx("a", {
                        "code-path": "src/components/Footer.tsx:64:17",
                        href: "tel:+528442278408",
                        className: "hover:text-amber transition-colors",
                        children: "+52 844 227 8408",
                      }),
                    }),
                  ],
                }),
              ],
            }),
            g.jsxs("div", {
              "code-path": "src/components/Footer.tsx:71:11",
              children: [
                g.jsx("h4", {
                  "code-path": "src/components/Footer.tsx:72:13",
                  className: "text-alabaster font-medium mb-6 font-sans",
                  children: "Links",
                }),
                g.jsx("ul", {
                  "code-path": "src/components/Footer.tsx:73:13",
                  className: "space-y-3",
                  children: ON.map((r) =>
                    g.jsx(
                      "li",
                      {
                        "code-path": "src/components/Footer.tsx:75:17",
                        children: g.jsx("a", {
                          "code-path": "src/components/Footer.tsx:76:19",
                          href: r.href,
                          target: "_blank",
                          rel: "noreferrer",
                          className:
                            "text-ash hover:text-amber transition-colors duration-300 font-sans font-light",
                          children: r.label,
                        }),
                      },
                      r.href,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
        g.jsxs("div", {
          "code-path": "src/components/Footer.tsx:90:9",
          className:
            "border-t border-charcoal pt-8 flex flex-col md:flex-row items-center justify-between gap-4",
          children: [
            g.jsx("p", {
              "code-path": "src/components/Footer.tsx:91:11",
              className: "text-caption text-ash",
              children: "© 2026 soul:23. Todos los derechos reservados.",
            }),
            g.jsxs("div", {
              "code-path": "src/components/Footer.tsx:94:11",
              className: "flex items-center gap-6",
              children: [
                g.jsx("a", {
                  href: "/about",
                  className:
                    "text-caption text-ash hover:text-alabaster transition-colors",
                  children: "About / Nosotros",
                }),
                g.jsx("a", {
                  href: "/contact",
                  className:
                    "text-caption text-ash hover:text-alabaster transition-colors",
                  children: "Contact / Contacto",
                }),
                g.jsx("a", {
                  "code-path": "src/components/Footer.tsx:95:13",
                  href: "/privacidad",
                  className:
                    "text-caption text-ash hover:text-alabaster transition-colors",
                  children: "Privacidad",
                }),
                g.jsx("a", {
                  href: "/privacy",
                  className:
                    "text-caption text-ash hover:text-alabaster transition-colors",
                  children: "Privacy (EN)",
                }),
                g.jsx("a", {
                  "code-path": "src/components/Footer.tsx:101:13",
                  href: "/terminos",
                  className:
                    "text-caption text-ash hover:text-alabaster transition-colors",
                  children: "Términos",
                }),
                g.jsx("a", {
                  href: "/terms",
                  className:
                    "text-caption text-ash hover:text-alabaster transition-colors",
                  children: "Terms (EN)",
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}

export { _c };
