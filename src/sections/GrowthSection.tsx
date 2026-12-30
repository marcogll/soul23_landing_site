// Recovered from the published static build of soul23.mx
import { Jm, K5, M_, O_, Y5, f5, uT } from "../vendor/lucide";
import { Te, g, wt } from "../vendor/aliases";

const ST = [
  {
    num: "01",
    title: "Definimos objetivo y audiencia",
    subtitle:
      "Qué debe comunicar la marca, a quién le habla y qué acción buscamos.",
    icon: K5,
  },
  {
    num: "02",
    title: "Diseñamos la experiencia",
    subtitle:
      "Estructura del sitio, mensajes, estilo visual y camino de conversión.",
    icon: M_,
  },
  {
    num: "03",
    title: "Creamos sitio y contenido",
    subtitle:
      "Landing, web, ecommerce, copy, piezas visuales y material audiovisual.",
    icon: f5,
  },
  {
    num: "04",
    title: "Lanzamos y medimos",
    subtitle:
      "SEO técnico, analítica, campañas, formularios y seguimiento de contactos.",
    icon: Y5,
  },
  {
    num: "05",
    title: "Automatizamos lo repetitivo",
    subtitle:
      "WhatsApp, CRM, recordatorios, registros, reportes y tareas administrativas.",
    icon: Jm,
  },
  {
    num: "06",
    title: "Construimos herramientas internas",
    subtitle:
      "Dashboards o web apps cuando el negocio necesita control propio.",
    icon: uT,
  },
  {
    num: "07",
    title: "Optimizamos con datos",
    subtitle:
      "Mejoramos contenido, campañas, conversión y procesos según evidencia.",
    icon: O_,
  },
];
function wT() {
  return g.jsx("section", {
    "code-path": "src/sections/GrowthSection.tsx:15:5",
    id: "como-funciona",
    className: "py-20 md:py-32 bg-alabaster relative",
    children: g.jsxs("div", {
      "code-path": "src/sections/GrowthSection.tsx:19:7",
      className: "max-w-5xl mx-auto px-6 lg:px-8",
      children: [
        g.jsxs("div", {
          "code-path": "src/sections/GrowthSection.tsx:20:9",
          className: "text-center mb-12 md:mb-20",
          children: [
            g.jsx("p", {
              "code-path": "src/sections/GrowthSection.tsx:21:11",
              className: "text-caption text-ash mb-4",
              children: "Cómo trabajamos",
            }),
            g.jsx("h2", {
              "code-path": "src/sections/GrowthSection.tsx:22:11",
              className: "text-display-l text-void",
              children:
                "De la marca visible al sistema que sostiene el crecimiento.",
            }),
          ],
        }),
        g.jsx("div", {
          "code-path": "src/sections/GrowthSection.tsx:27:9",
          className: "space-y-6 md:space-y-10",
          children: ST.map((r, n) =>
            g.jsx(
              "div",
              {
                "code-path": "src/sections/GrowthSection.tsx:29:13",
                className:
                  "sticky top-24 bg-white rounded-lg p-6 md:p-12 shadow-card min-h-[210px] md:min-h-[300px] transition-transform duration-300",
                style: { zIndex: n + 1 },
                children: g.jsxs("div", {
                  "code-path": "src/sections/GrowthSection.tsx:34:15",
                  className: "h-full flex flex-col justify-between gap-10",
                  children: [
                    g.jsxs("div", {
                      "code-path": "src/sections/GrowthSection.tsx:35:17",
                      className: "flex items-center gap-3",
                      children: [
                        g.jsx("div", {
                          "code-path": "src/sections/GrowthSection.tsx:36:19",
                          className:
                            "w-16 h-16 rounded-lg bg-amber/10 flex items-center justify-center",
                          children: g.jsx(r.icon, {
                            "code-path": "src/sections/GrowthSection.tsx:37:21",
                            className: "w-8 h-8 text-amber",
                          }),
                        }),
                        g.jsx("span", {
                          "code-path": "src/sections/GrowthSection.tsx:39:19",
                          className: "text-mono-m text-amber text-sm",
                          children: r.num,
                        }),
                      ],
                    }),
                    g.jsxs("div", {
                      "code-path": "src/sections/GrowthSection.tsx:43:17",
                      children: [
                        g.jsx("h3", {
                          "code-path": "src/sections/GrowthSection.tsx:44:19",
                          className:
                            "text-2xl md:text-5xl font-serif font-medium text-black mb-4 md:mb-5",
                          children: r.title,
                        }),
                        g.jsx("p", {
                          "code-path": "src/sections/GrowthSection.tsx:47:19",
                          className:
                            "text-charcoal text-base md:text-xl leading-relaxed font-sans font-light max-w-2xl",
                          children: r.subtitle,
                        }),
                      ],
                    }),
                  ],
                }),
              },
              r.num,
            ),
          ),
        }),
      ],
    }),
  });
}
wt.registerPlugin(Te);

export { wT };
