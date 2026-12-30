// Recovered from the published static build of soul23.mx
import { C, Te, g, wt } from "../vendor/aliases";

const CT = [
  {
    image: "/images/projects/vanityexp_site.png",
    category: "Sitio principal y automatización",
    title: "Vanity Experience",
    description:
      "Sitio principal para Vanity Nail Salon con servicios, galería, sucursales, reservaciones, contacto, reclutamiento y partnership.",
    result:
      "Centraliza la experiencia de marca y conecta citas, formularios, onboarding, contactos y consentimientos digitales.",
    url: "https://vanityexperience.mx/",
  },
  {
    image: "/images/projects/vanity_academy.png",
    category: "Venta digital",
    title: "Cursos Vanity",
    description:
      "Academy con carrito, checkout y cursos conectados a la marca principal.",
    result:
      "La formación se vende por separado sin perder continuidad de marca.",
    url: "https://cursos.vanityexperience.mx/",
  },
  {
    image: "/images/projects/soytuconta.png",
    category: "Captación profesional",
    title: "Soy tu Conta",
    description:
      "Landing con servicios, paquetes, testimonios y contacto directo.",
    result:
      "Convierte visitas en conversaciones con claridad fiscal desde el primer scroll.",
    url: "https://soytuconta.soul23.mx/",
  },
  {
    image: "/images/projects/notary.png",
    category: "Servicios legales",
    title: "Notaría Pública 39",
    description:
      "Sitio institucional para una notaría en Saltillo con servicios, recursos legales, equipo, contacto y agenda de citas.",
    result:
      "Comunica seguridad jurídica, experiencia y confianza mientras facilita la conversión de visitantes en citas.",
    url: "https://zh27cg41jvfblt4e8dibi7qy.soul23.cloud/",
  },
  {
    image: "/images/projects/dradfg.jpg",
    category: "Salud y captación",
    title: "Dra. Daniela Flores",
    description:
      "Landing de contacto con WhatsApp, Doctoralia, ubicación, pagos y servicios.",
    result:
      "Reduce fricción para pacientes que necesitan agendar o encontrar datos clave.",
    url: "https://dradfg.soul23.mx/",
  },
  {
    image: "/images/projects/industry-dashboard.png",
    category: "Operación industrial",
    title: "Dashboard Industrial",
    description:
      "Panel ejecutivo para producción, kanban, analytics y alertas operativas.",
    result: "Datos de planta convertidos en decisiones visibles.",
    url: "https://h40uopuz4q1ymockyok4mrjn.soul23.cloud/",
  },
  {
    image: "/images/projects/massive-dynamic-dashboard.png",
    category: "Control interno",
    title: "Massive Dynamic",
    description:
      "Sistema de asistencia, horarios, retardos, horas extra y cumplimiento.",
    result: "Control de personal sin reportes manuales dispersos.",
    url: "https://s4d4vlibmubd7vsqanml5u45.soul23.cloud/",
  },
  {
    image: "/images/projects/carol_welcome.png",
    category: "Evaluación técnica",
    title: "CAROL Assessment",
    description:
      "Evaluación para moldeo por inyección con routing inteligente y reporte PDF.",
    result: "Diagnóstico objetivo para operadores, técnicos e ingenieros.",
    url: "https://carol.soul23.cloud/",
  },
  {
    image: "/images/projects/business-dashboard.png",
    category: "Beauty operations",
    title: "Dashboard Beauty",
    description:
      "Panel para citas, clientes, staff, ventas, comisiones y rentabilidad.",
    result: "Visibilidad por sucursal, staff, categoría y periodo.",
    url: "https://agytao39e2jhy56eqobo1fqg.soul23.cloud/",
  },
  {
    image: "/images/projects/gloria_demo.png",
    category: "Servicios profesionales",
    title: "Gloria",
    description:
      "Presencia digital clara para servicios profesionales y contacto directo.",
    result:
      "Convierte visitas en conversaciones sin depender de mensajes manuales repetidos.",
    url: "https://gloria.soul23.mx/",
  },
  {
    image: "/images/projects/portfolio_mg.png",
    category: "Portfolio y herramientas",
    title: "Marco Gallegos",
    description:
      "Portfolio con servicios, automatizaciones, herramientas útiles y demos de IA.",
    result:
      "Unifica perfil técnico, servicios profesionales y productos digitales.",
    url: "https://marco.soul23.cloud/",
  },
];
function ET() {
  const r = C.useRef(null),
    n = C.useRef([]);
  return (
    C.useEffect(() => {
      if (window.matchMedia("(max-width: 767px)").matches) return;
      const a = n.current.filter(Boolean);
      return (
        a.forEach((s, o) => {
          wt.fromTo(
            s,
            { opacity: 0, y: 48 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "power2.out",
              scrollTrigger: {
                trigger: s,
                start: "top 85%",
                toggleActions: "play none none none",
              },
              delay: o * 0.08,
            },
          );
        }),
        () => {
          Te.getAll().forEach((s) => {
            a.some((o) => s.trigger === o) && s.kill();
          });
        }
      );
    }, []),
    g.jsx("section", {
      "code-path": "src/sections/ProjectsSection.tsx:134:5",
      id: "portafolio",
      ref: r,
      className: "py-20 md:py-40 bg-obsidian",
      children: g.jsxs("div", {
        "code-path": "src/sections/ProjectsSection.tsx:139:7",
        className: "max-w-7xl mx-auto px-6 lg:px-8",
        children: [
          g.jsxs("div", {
            "code-path": "src/sections/ProjectsSection.tsx:140:9",
            className: "max-w-3xl mb-12 md:mb-16",
            children: [
              g.jsx("p", {
                "code-path": "src/sections/ProjectsSection.tsx:141:11",
                className: "text-caption text-amber mb-4",
                children: "Casos reales",
              }),
              g.jsx("h2", {
                "code-path": "src/sections/ProjectsSection.tsx:142:11",
                className: "text-display-l text-alabaster mb-6",
                children:
                  "Vanity Experience como caso principal. Sitios, campañas y sistemas alrededor.",
              }),
              g.jsx("p", {
                "code-path": "src/sections/ProjectsSection.tsx:145:11",
                className:
                  "text-ash text-lg leading-relaxed font-sans font-light",
                children:
                  "Nuestro trabajo más completo vive en Vanity: sitio principal, reservas, servicios, sucursales, formularios, onboarding, contactos y consentimientos digitales. A partir de esa misma base construimos cursos, landings, notarías, salud, contabilidad y demos operativos.",
              }),
            ],
          }),
          g.jsx("div", {
            "code-path": "src/sections/ProjectsSection.tsx:150:9",
            className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6",
            children: CT.map((a, s) =>
              g.jsxs(
                "a",
                {
                  "code-path": "src/sections/ProjectsSection.tsx:152:13",
                  ref: (o) => {
                    n.current[s] = o;
                  },
                  href: a.url,
                  target: "_blank",
                  rel: "noreferrer",
                  className:
                    "group bg-charcoal rounded-lg overflow-hidden opacity-100 md:opacity-0 border border-alabaster/10 hover:border-amber/60 transition-colors duration-300",
                  children: [
                    g.jsx("div", {
                      "code-path": "src/sections/ProjectsSection.tsx:160:15",
                      className: "aspect-[16/10] overflow-hidden bg-void",
                      children: g.jsx("img", {
                        "code-path": "src/sections/ProjectsSection.tsx:161:17",
                        src: a.image,
                        alt: a.title,
                        className:
                          "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500",
                        loading: "lazy",
                      }),
                    }),
                    g.jsxs("div", {
                      "code-path": "src/sections/ProjectsSection.tsx:169:15",
                      className: "p-6",
                      children: [
                        g.jsx("p", {
                          "code-path":
                            "src/sections/ProjectsSection.tsx:170:17",
                          className:
                            "text-mono-m text-amber text-xs mb-3 uppercase",
                          children: a.category,
                        }),
                        g.jsx("h3", {
                          "code-path":
                            "src/sections/ProjectsSection.tsx:173:17",
                          className:
                            "text-2xl font-serif font-medium text-alabaster mb-3",
                          children: a.title,
                        }),
                        g.jsx("p", {
                          "code-path":
                            "src/sections/ProjectsSection.tsx:176:17",
                          className:
                            "text-ash text-sm leading-relaxed font-sans font-light mb-5",
                          children: a.description,
                        }),
                        g.jsx("p", {
                          "code-path":
                            "src/sections/ProjectsSection.tsx:179:17",
                          className:
                            "text-alabaster/90 text-sm leading-relaxed font-sans",
                          children: a.result,
                        }),
                      ],
                    }),
                  ],
                },
                a.title,
              ),
            ),
          }),
          g.jsx("p", {
            "code-path": "src/sections/ProjectsSection.tsx:187:9",
            className: "text-ash/60 text-xs font-sans mt-10 text-center",
            children:
              "*Algunos datos y elementos visuales de estas demos han sido alterados o simulados con fines de presentación, basados en información semilla real.",
          }),
        ],
      }),
    })
  );
}
wt.registerPlugin(Te);

export { ET };
