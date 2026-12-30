// Recovered from the published static build of soul23.mx
import { C, Te, g, wt } from "../vendor/aliases";

const NT = [
  {
    image: "/images/industry-spa.jpg",
    title: "Spas y Bienestar",
    description:
      "Reservas, seguimiento, ventas de servicios y control por sucursal.",
  },
  {
    image: "/images/industry-restaurant.jpg",
    title: "Restaurantes",
    description:
      "Pedidos, menús, promociones, reservas y comunicación con clientes.",
  },
  {
    image: "/images/industry-clinic.jpg",
    title: "Clínicas",
    description:
      "Citas, recordatorios, rutas de contacto y datos clave para pacientes.",
  },
  {
    image: "/images/industry-manufacturing.jpg",
    title: "Manufactura",
    description:
      "Evaluaciones, dashboards, asistencia, producción y alertas operativas.",
  },
  {
    image: "/images/industry-b2b.jpg",
    title: "Empresas B2B",
    description:
      "Leads, CRM, seguimiento comercial, reportes y automatización de ventas.",
  },
  {
    image: "/images/industry-construction.jpg",
    title: "Constructoras",
    description:
      "Avances, reportes, comunicación con clientes y control de proyectos.",
  },
];
function TT() {
  const r = C.useRef(null),
    n = C.useRef([]),
    a = C.useRef(null);
  return (
    C.useEffect(() => {
      if (window.matchMedia("(max-width: 767px)").matches) return;
      const s = n.current.filter(Boolean),
        o = wt.fromTo(
          a.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: r.current,
              start: "top 70%",
              toggleActions: "play none none none",
            },
          },
        ),
        c = [];
      return (
        s.forEach((u, d) => {
          const p = wt.fromTo(
            u,
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: u,
                start: "top 85%",
                toggleActions: "play none none none",
              },
              delay: d * 0.1,
            },
          );
          c.push(p);
        }),
        () => {
          (o.kill(), c.forEach((u) => u.kill()));
        }
      );
    }, []),
    g.jsx("section", {
      "code-path": "src/sections/IndustriesSection.tsx:95:5",
      id: "industrias",
      ref: r,
      className: "py-20 md:py-40 bg-alabaster",
      children: g.jsxs("div", {
        "code-path": "src/sections/IndustriesSection.tsx:100:7",
        className: "max-w-7xl mx-auto px-6 lg:px-8",
        children: [
          g.jsxs("div", {
            "code-path": "src/sections/IndustriesSection.tsx:101:9",
            ref: a,
            className: "text-center mb-12 md:mb-16 opacity-100 md:opacity-0",
            children: [
              g.jsx("p", {
                "code-path": "src/sections/IndustriesSection.tsx:102:11",
                className: "text-caption text-ash mb-4",
                children: "Dónde aplica",
              }),
              g.jsx("h2", {
                "code-path": "src/sections/IndustriesSection.tsx:103:11",
                className: "text-display-l text-void",
                children:
                  "Marcas locales, servicios profesionales y negocios que necesitan verse mejor.",
              }),
            ],
          }),
          g.jsx("div", {
            "code-path": "src/sections/IndustriesSection.tsx:108:9",
            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
            children: NT.map((s, o) =>
              g.jsxs(
                "div",
                {
                  "code-path": "src/sections/IndustriesSection.tsx:110:13",
                  ref: (c) => {
                    n.current[o] = c;
                  },
                  className:
                    "group bg-white rounded-lg overflow-hidden shadow-card hover:shadow-xl transition-shadow duration-500 opacity-100 md:opacity-0 cursor-pointer",
                  children: [
                    g.jsx("div", {
                      "code-path": "src/sections/IndustriesSection.tsx:115:15",
                      className: "aspect-video overflow-hidden",
                      children: g.jsx("img", {
                        "code-path":
                          "src/sections/IndustriesSection.tsx:116:17",
                        src: s.image,
                        alt: s.title,
                        className:
                          "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500",
                        loading: "lazy",
                      }),
                    }),
                    g.jsxs("div", {
                      "code-path": "src/sections/IndustriesSection.tsx:123:15",
                      className: "p-6",
                      children: [
                        g.jsx("h3", {
                          "code-path":
                            "src/sections/IndustriesSection.tsx:124:17",
                          className:
                            "text-xl font-sans font-medium text-void mb-2",
                          children: s.title,
                        }),
                        g.jsx("p", {
                          "code-path":
                            "src/sections/IndustriesSection.tsx:127:17",
                          className:
                            "text-charcoal text-sm leading-relaxed font-sans font-light",
                          children: s.description,
                        }),
                      ],
                    }),
                  ],
                },
                s.title,
              ),
            ),
          }),
        ],
      }),
    })
  );
}
wt.registerPlugin(Te);

export { TT };
