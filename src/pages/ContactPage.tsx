// Contact / Contacto — linked from homepage navigation and footer.
import { g } from "../vendor/aliases";
import { Sc } from "../lib/seo";
import { bc } from "../components/Navigation";
import { _c } from "../components/Footer";

function ContactPage() {
  return g.jsxs("div", {
    className: "min-h-screen bg-alabaster",
    children: [
      g.jsx(Sc, {
        title: "Contacto / Contact — soul:23 | Servicios de IA y marketing",
        description:
          "Contacta a soul:23 para servicios de IA, marketing digital, sitios web, contenido audiovisual y automatización. Saltillo, Coahuila, México.",
        path: "/contact",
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
                    children: "Contacto / Contact",
                  }),
                  g.jsx("h1", {
                    className: "text-display-l text-alabaster mb-6",
                    children: "Hablemos de tu proyecto",
                  }),
                  g.jsx("p", {
                    className:
                      "text-ash text-lg md:text-xl leading-relaxed font-sans font-light",
                    children:
                      "Cuéntanos qué necesitas en IA, marketing digital, diseño web, contenido o automatización y te respondemos con un siguiente paso concreto.",
                  }),
                ],
              }),
            }),
          }),
          g.jsx("article", {
            className: "max-w-6xl mx-auto px-6 lg:px-8 py-16 md:py-24",
            children: g.jsx("div", {
              className: "max-w-4xl mx-auto space-y-5",
              children: [
                g.jsxs("section", {
                  className:
                    "bg-white rounded-lg p-6 md:p-8 shadow-card border border-sand/60",
                  children: [
                    g.jsx("h2", {
                      className: "text-2xl font-serif font-medium text-void mb-4",
                      children: "Canales directos",
                    }),
                    g.jsxs("ul", {
                      className:
                        "space-y-3 text-charcoal leading-relaxed font-sans font-light list-disc pl-5",
                      children: [
                        g.jsxs("li", {
                          children: [
                            "Email: ",
                            g.jsx("a", {
                              href: "mailto:hi@soul23.mx",
                              className: "text-void underline",
                              children: "hi@soul23.mx",
                            }),
                          ],
                        }),
                        g.jsxs("li", {
                          children: [
                            "Teléfono / WhatsApp: ",
                            g.jsx("a", {
                              href: "tel:+528442278408",
                              className: "text-void underline",
                              children: "+52 844 227 8408",
                            }),
                          ],
                        }),
                        g.jsxs("li", {
                          children: [
                            "Consultoría gratis: ",
                            g.jsx("a", {
                              href: "https://calendly.com/alma_dev/30min",
                              target: "_blank",
                              rel: "noreferrer",
                              className: "text-void underline",
                              children: "Agendar 30 min",
                            }),
                          ],
                        }),
                        g.jsxs("li", {
                          children: [
                            "Ubicación: Saltillo, Coahuila, México (atención remota en todo México)",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                g.jsxs("section", {
                  className:
                    "bg-white rounded-lg p-6 md:p-8 shadow-card border border-sand/60",
                  children: [
                    g.jsx("h2", {
                      className: "text-2xl font-serif font-medium text-void mb-4",
                      children: "Formulario de cotización",
                    }),
                    g.jsx("p", {
                      className:
                        "text-charcoal leading-relaxed font-sans font-light mb-5",
                      children:
                        "Completa el formulario de la página principal para enviarnos los detalles de tu proyecto.",
                    }),
                    g.jsx("a", {
                      href: "/#contacto",
                      className:
                        "inline-flex items-center px-6 py-3 bg-void text-alabaster rounded-lg text-sm font-medium hover:bg-amber hover:text-void transition-colors",
                      children: "Ir al formulario →",
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
      g.jsx(_c, {}),
    ],
  });
}

export { ContactPage };
