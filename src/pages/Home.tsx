// Recovered from the published static build of soul23.mx
import { AN } from "../hooks/useSmoothScroll";
import { g } from "../vendor/aliases";
import { Sc } from "../lib/seo";
import { bc } from "../components/Navigation";
import { UN } from "../sections/HeroSection";
import { pT } from "../sections/ServicesSection";
import { xT } from "../sections/ContentSection";
import { _T } from "../sections/AutomationSection";
import { wT } from "../sections/GrowthSection";
import { ET } from "../sections/ProjectsSection";
import { TT } from "../sections/IndustriesSection";
import { MT } from "../sections/ContactSection";
import { _c } from "../components/Footer";

const at = "https://soul23.mx",
  Im = {
    "@type": "Organization",
    "@id": `${at}/#organization`,
    name: "soul:23",
    url: `${at}/`,
    logo: `${at}/images/logos/logo_soul23.svg`,
    email: "hi@soul23.mx",
    telephone: "+52 844 227 8408",
    sameAs: ["https://www.instagram.com/soul23.mx"],
  },
  eg = {
    "@type": "WebSite",
    "@id": `${at}/#website`,
    url: `${at}/`,
    name: "soul:23",
    inLanguage: "es-MX",
    publisher: { "@id": `${at}/#organization` },
  },
  zT = [
    "Diseño y desarrollo de sitios web",
    "Landing pages",
    "Marketing digital",
    "Contenido audiovisual",
    "Automatización de procesos",
    "Dashboards",
    "Web apps a la medida",
    "Bots e integraciones con WhatsApp",
  ],
  OT = {
    "@type": "ProfessionalService",
    "@id": `${at}/#service`,
    name: "soul:23",
    url: `${at}/`,
    image: `${at}/images/content/social-card.jpg`,
    areaServed: ["México", "Saltillo", "Zacatecas", "Norte de México"],
    serviceType: zT,
    provider: { "@id": `${at}/#organization` },
  };
function P_(r, n) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${at}/` },
      { "@type": "ListItem", position: 2, name: n, item: `${at}${r}` },
    ],
  };
}
const DT = [
    Im,
    eg,
    OT,
    {
      "@type": "WebPage",
      "@id": `${at}/#webpage`,
      url: `${at}/`,
      name: "soul:23 - Sitios web, contenido y automatización para negocios",
      description:
        "Agencia digital en México para sitios web, landing pages, marketing, contenido audiovisual, automatización de procesos, dashboards y web apps a la medida.",
      isPartOf: { "@id": `${at}/#website` },
      about: { "@id": `${at}/#service` },
      inLanguage: "es-MX",
    },
  ],
  kT = [
    Im,
    eg,
    {
      "@type": "Service",
      "@id": `${at}/automatizaciones#service`,
      name: "Automatización de procesos para negocios",
      serviceType:
        "Automatización de procesos, bots, dashboards e integraciones",
      provider: { "@id": `${at}/#organization` },
      areaServed: ["México"],
      description:
        "Automatizaciones para reducir tareas repetitivas: formularios, WhatsApp, email, CRM, documentos, alertas y dashboards.",
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        url: `${at}/automatizaciones`,
      },
    },
    {
      "@type": "WebPage",
      "@id": `${at}/automatizaciones#webpage`,
      url: `${at}/automatizaciones`,
      name: "Automatización de procesos para negocios - soul:23",
      description:
        "Bots, dashboards, integraciones y flujos automáticos para tareas repetitivas de ventas, operación y atención.",
      isPartOf: { "@id": `${at}/#website` },
      inLanguage: "es-MX",
      breadcrumb: { "@id": `${at}/automatizaciones#breadcrumb` },
    },
    {
      ...P_("/automatizaciones", "Automatizaciones"),
      "@id": `${at}/automatizaciones#breadcrumb`,
    },
  ],
  LT = [
    Im,
    eg,
    {
      "@type": "Service",
      "@id": `${at}/contenido#service`,
      name: "Contenido audiovisual para marca, campañas y conversión",
      serviceType:
        "Producción de video, contenido para redes, campañas y comunicación comercial",
      provider: { "@id": `${at}/#organization` },
      areaServed: ["México"],
      description:
        "Videos y piezas audiovisuales para sitios web, redes sociales, reclutamiento, cursos, campañas comerciales y marca.",
    },
    {
      "@type": "ItemList",
      "@id": `${at}/contenido#videos`,
      name: "Muestras de contenido audiovisual",
      itemListElement: [
        "This is Vanity",
        "Vanity Academy",
        "Reclutamiento",
        "Microblading",
        "Campaña Dia de Muertos",
        "Campaña especializada",
      ].map((r, n) => ({ "@type": "ListItem", position: n + 1, name: r })),
    },
    {
      "@type": "WebPage",
      "@id": `${at}/contenido#webpage`,
      url: `${at}/contenido`,
      name: "Contenido audiovisual para marca, campañas y conversión - soul:23",
      description:
        "Muestras de video y contenido audiovisual para sitio web, redes sociales, reclutamiento, cursos y campañas comerciales.",
      isPartOf: { "@id": `${at}/#website` },
      inLanguage: "es-MX",
      breadcrumb: { "@id": `${at}/contenido#breadcrumb` },
    },
    {
      ...P_("/contenido", "Contenido audiovisual"),
      "@id": `${at}/contenido#breadcrumb`,
    },
  ];
function PT() {
  return (
    AN(),
    g.jsxs("div", {
      "code-path": "src/pages/Home.tsx:19:5",
      className: "relative",
      children: [
        g.jsx(Sc, {
          "code-path": "src/pages/Home.tsx:20:7",
          title:
            "soul:23 — Sitios web, contenido y automatización para negocios",
          description:
            "Agencia digital en México para sitios web, landing pages, marketing, contenido audiovisual, automatización de procesos, dashboards y web apps a la medida.",
          path: "/",
          schema: DT,
        }),
        g.jsx(bc, { "code-path": "src/pages/Home.tsx:26:7" }),
        g.jsxs("main", {
          "code-path": "src/pages/Home.tsx:27:7",
          children: [
            g.jsx(UN, { "code-path": "src/pages/Home.tsx:28:9" }),
            g.jsx(pT, { "code-path": "src/pages/Home.tsx:29:9" }),
            g.jsx(xT, { "code-path": "src/pages/Home.tsx:30:9" }),
            g.jsx(_T, { "code-path": "src/pages/Home.tsx:31:9" }),
            g.jsx(wT, { "code-path": "src/pages/Home.tsx:32:9" }),
            g.jsx(ET, { "code-path": "src/pages/Home.tsx:33:9" }),
            g.jsx(TT, { "code-path": "src/pages/Home.tsx:34:9" }),
            g.jsx(MT, { "code-path": "src/pages/Home.tsx:35:9" }),
          ],
        }),
        g.jsx(_c, { "code-path": "src/pages/Home.tsx:37:7" }),
      ],
    })
  );
}

export { LT, PT, kT };
