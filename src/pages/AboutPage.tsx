// About / Nosotros — links from homepage navigation and footer.
import { g } from "../vendor/aliases";
import { Sc } from "../lib/seo";
import { bc } from "../components/Navigation";
import { _c } from "../components/Footer";

const BLOCKS = [
  {
    title: "Quiénes somos",
    body: "soul:23 es una agencia digital con base en Saltillo, Coahuila, México. Diseñamos presencia digital y sistemas para negocios que quieren vender más, medir mejor y reducir trabajo manual mediante servicios de IA, marketing digital, sitios web, contenido audiovisual y automatización.",
  },
  {
    title: "Servicios de IA y automatización",
    body: "Implementamos inteligencia artificial aplicada a operaciones reales: clasificación y respuesta de solicitudes, asistentes y bots de WhatsApp, encuestas automáticas, generación de reportes e integraciones con n8n, CRM, hojas de cálculo y webhooks.",
  },
  {
    title: "Marketing digital y contenido",
    body: "Creamos estrategias de marketing digital, campañas de captación, identidad visual y contenido audiovisual para marca, redes sociales, reclutamiento, cursos y conversión.",
  },
  {
    title: "Desarrollo web y web apps",
    body: "Construimos sitios web, landing pages, dashboards de operación y web apps a la medida, con foco en velocidad, claridad y datos accionables.",
  },
  {
    title: "Dónde estamos",
    body: "Saltillo, Coahuila, México. Atendemos negocios en México, Saltillo, Zacatecas y el norte del país, de forma remota y presencial.",
  },
];

function AboutPage() {
  return g.jsxs("div", {
    className: "min-h-screen bg-alabaster",
    children: [
      g.jsx(Sc, {
        title: "Nosotros / About — soul:23 | Servicios de IA y marketing",
        description:
          "Conoce a soul:23, agencia digital en Saltillo especializada en servicios de IA, marketing digital, sitios web, contenido y automatización para negocios.",
        path: "/about",
      }),
      g.jsx(bc, { showInlineLinks: false }),
      g.jsxs("main", {
        children: [
          g.jsx("section", {
            className: "bg-void pt-32 pb-20 md:pt-40 md:pb-28",
            children: g.jsx("div", {
              className: "max-w-6xl mx-auto px-6 lg:px-8",
              children: g.jsxs("div", {
                className: "max-w-3xl",
                children: [
                  g.jsx("p", {
                    className: "text-caption text-amber mb-5",
                    children: "Nosotros / About",
                  }),
                  g.jsx("h1", {
                    className: "text-display-l text-alabaster mb-6",
                    children: "Tecnología y marketing con músculo operativo",
                  }),
                  g.jsx("p", {
                    className:
                      "text-ash text-lg md:text-xl leading-relaxed font-sans font-light",
                    children:
                      "Somos una agencia digital mexicana de servicios de IA, marketing digital, diseño web, contenido audiovisual y automatización.",
                  }),
                ],
              }),
            }),
          }),
          g.jsx("article", {
            className: "max-w-6xl mx-auto px-6 lg:px-8 py-16 md:py-24",
            children: g.jsx("div", {
              className: "max-w-4xl mx-auto space-y-5",
              children: BLOCKS.map((b, i) =>
                g.jsx(
                  "section",
                  {
                    className:
                      "bg-white rounded-lg p-6 md:p-8 shadow-card border border-sand/60",
                    children: g.jsxs("div", {
                      className: "flex items-start gap-5",
                      children: [
                        g.jsx("span", {
                          className:
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-void text-sm font-medium text-alabaster",
                          children: String(i + 1).padStart(2, "0"),
                        }),
                        g.jsxs("div", {
                          children: [
                            g.jsx("h2", {
                              className:
                                "text-2xl font-serif font-medium text-void mb-3",
                              children: b.title,
                            }),
                            g.jsx("p", {
                              className:
                                "text-charcoal leading-relaxed font-sans font-light",
                              children: b.body,
                            }),
                          ],
                        }),
                      ],
                    }),
                  },
                  b.title,
                ),
              ),
            }),
          }),
        ],
      }),
      g.jsx(_c, {}),
    ],
  });
}

export { AboutPage };
