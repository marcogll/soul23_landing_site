// Recovered from the published static build of soul23.mx
import { C, Te, g, wt } from "../vendor/aliases";
import { hT } from "../vendor/lucide";

function pT() {
  const r = C.useRef(null),
    n = C.useRef([]);
  return (
    C.useEffect(() => {
      if (window.matchMedia("(max-width: 767px)").matches) return;
      const a = n.current.filter(Boolean);
      if (a.length === 0) return;
      const s = [];
      return (
        a.forEach((o, c) => {
          wt.fromTo(
            o,
            { opacity: 0, y: 60 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: o,
                start: "top 85%",
                toggleActions: "play none none none",
                onRefresh: (u) => s.push(u),
              },
              delay: c * 0.15,
            },
          );
        }),
        () => {
          s.forEach((o) => o.kill());
        }
      );
    }, []),
    g.jsx("section", {
      "code-path": "src/sections/ServicesSection.tsx:73:5",
      id: "servicios",
      ref: r,
      className: "py-20 md:py-40 bg-alabaster",
      children: g.jsxs("div", {
        "code-path": "src/sections/ServicesSection.tsx:78:7",
        className: "max-w-6xl mx-auto px-6 lg:px-8",
        children: [
          g.jsxs("div", {
            "code-path": "src/sections/ServicesSection.tsx:79:9",
            className: "text-center mb-12 md:mb-20 max-w-3xl mx-auto",
            children: [
              g.jsx("p", {
                "code-path": "src/sections/ServicesSection.tsx:80:11",
                className: "text-caption text-ash mb-4",
                children: "Qué hacemos",
              }),
              g.jsx("h2", {
                "code-path": "src/sections/ServicesSection.tsx:81:11",
                className: "text-display-l text-void",
                children:
                  "Agencia digital con músculo técnico para ir más allá del sitio.",
              }),
              g.jsx("p", {
                "code-path": "src/sections/ServicesSection.tsx:84:11",
                className:
                  "mt-6 text-charcoal text-lg leading-relaxed font-sans font-light",
                children:
                  "Empezamos con lo que la mayoría de negocios necesita: sitio, diseño, marketing y contenido. Sumamos automatización, dashboards o web apps cuando hay procesos que ya no deberían hacerse a mano.",
              }),
            ],
          }),
          g.jsx("div", {
            "code-path": "src/sections/ServicesSection.tsx:89:9",
            className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6",
            children: hT.map((a, s) =>
              g.jsxs(
                "div",
                {
                  "code-path": "src/sections/ServicesSection.tsx:91:13",
                  ref: (o) => {
                    n.current[s] = o;
                  },
                  className:
                    "group bg-white rounded-lg p-7 shadow-card hover:shadow-xl transition-shadow duration-500 opacity-100 md:opacity-0 text-center flex flex-col items-center",
                  children: [
                    g.jsx("div", {
                      "code-path": "src/sections/ServicesSection.tsx:96:15",
                      className:
                        "w-14 h-14 rounded-xl bg-obsidian flex items-center justify-center mb-8 group-hover:bg-amber transition-colors duration-300",
                      children: g.jsx(a.icon, {
                        "code-path": "src/sections/ServicesSection.tsx:97:17",
                        className:
                          "w-7 h-7 text-alabaster group-hover:text-void transition-colors duration-300",
                      }),
                    }),
                    g.jsx("h3", {
                      "code-path": "src/sections/ServicesSection.tsx:100:15",
                      className:
                        "text-2xl font-serif font-medium text-void mb-5",
                      children: a.title,
                    }),
                    g.jsx("ul", {
                      "code-path": "src/sections/ServicesSection.tsx:104:15",
                      className: "space-y-3 mb-7",
                      children: a.items.map((o) =>
                        g.jsxs(
                          "li",
                          {
                            "code-path":
                              "src/sections/ServicesSection.tsx:106:19",
                            className:
                              "text-charcoal font-sans text-base flex items-center justify-center gap-3",
                            children: [
                              g.jsx("span", {
                                "code-path":
                                  "src/sections/ServicesSection.tsx:107:21",
                                className:
                                  "w-1.5 h-1.5 rounded-full bg-amber flex-shrink-0",
                              }),
                              o,
                            ],
                          },
                          o,
                        ),
                      ),
                    }),
                    g.jsx("div", {
                      "code-path": "src/sections/ServicesSection.tsx:113:15",
                      className: "pt-6 border-t border-sand w-full",
                      children: g.jsx("p", {
                        "code-path": "src/sections/ServicesSection.tsx:114:17",
                        className: "text-amber font-medium text-sm",
                        children: a.result,
                      }),
                    }),
                  ],
                },
                a.title,
              ),
            ),
          }),
        ],
      }),
    })
  );
}
wt.registerPlugin(Te);

export { pT };
