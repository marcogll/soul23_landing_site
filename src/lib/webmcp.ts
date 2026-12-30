// WebMCP (imperative API): registers in-browser tools on page load so AI agents
// can discover soul:23 services, business information and contact actions.
// Supports both the early navigator.modelContext and current document.modelContext.

interface ToolInputSchema {
  type: "object";
  properties: Record<string, unknown>;
  required?: string[];
}

interface WebMCPTool {
  name: string;
  description: string;
  inputSchema: ToolInputSchema;
  annotations?: Record<string, boolean>;
  execute: (input: Record<string, any>) => Promise<unknown> | unknown;
}

interface ModelContextLike {
  registerTool: (tool: WebMCPTool) => Promise<unknown> | unknown;
}

const SERVICES = [
  "Servicios de IA y soluciones con inteligencia artificial",
  "Marketing digital, publicidad y posicionamiento",
  "Diseño y desarrollo de sitios web y landing pages",
  "Contenido audiovisual para marca y campañas",
  "Automatización de procesos con n8n, WhatsApp y CRM",
  "Dashboards, web apps a la medida y bots",
];

const TOOLS: WebMCPTool[] = [
  {
    name: "get_services",
    description:
      "Returns the AI, marketing, web design, content and automation services offered by soul:23.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, consequentialHint: false },
    execute: () => ({
      business: "soul:23",
      location: "Saltillo, Coahuila, México",
      services: SERVICES,
      website: "https://soul23.mx/",
      contact: "hi@soul23.mx",
    }),
  },
  {
    name: "get_company_info",
    description:
      "Returns soul:23 business identity, address, contact channels and official pages.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, consequentialHint: false },
    execute: () => ({
      name: "soul:23",
      description:
        "Agencia digital mexicana de servicios de IA, marketing digital, sitios web, contenido audiovisual y automatización.",
      address: {
        addressLocality: "Saltillo",
        addressRegion: "Coahuila",
        addressCountry: "MX",
      },
      email: "hi@soul23.mx",
      privacyEmail: "privacy@soul23.mx",
      telephone: "+52 844 227 8408",
      instagram: "https://www.instagram.com/soul23.mx",
      pages: {
        home: "https://soul23.mx/",
        about: "https://soul23.mx/about",
        contact: "https://soul23.mx/contact",
        content: "https://soul23.mx/contenido",
        automations: "https://soul23.mx/automatizaciones",
        privacy: "https://soul23.mx/privacidad",
        privacyEn: "https://soul23.mx/privacy",
        terms: "https://soul23.mx/terminos",
        termsEn: "https://soul23.mx/terms",
        llms: "https://soul23.mx/llms.txt",
      },
    }),
  },
  {
    name: "navigate_to",
    description: "Navigates the current browser tab to a soul:23 page.",
    inputSchema: {
      type: "object",
      properties: {
        page: {
          type: "string",
          enum: [
            "inicio",
            "nosotros",
            "contacto",
            "contenido",
            "automatizaciones",
            "privacidad",
            "privacy",
            "terminos",
            "terms",
          ],
          description: "Destination page slug.",
        },
      },
      required: ["page"],
    },
    annotations: { readOnlyHint: false, consequentialHint: false },
    execute: ({ page }) => {
      const paths: Record<string, string> = {
        inicio: "/",
        nosotros: "/about",
        contacto: "/contact",
        contenido: "/contenido",
        automatizaciones: "/automatizaciones",
        privacidad: "/privacidad",
        privacy: "/privacy",
        terminos: "/terminos",
        terms: "/terms",
      };
      const path = paths[String(page)];
      if (!path) return `Unknown page: ${page}`;
      window.location.assign(path);
      return `Navigating to ${path}`;
    },
  },
  {
    name: "request_quote",
    description:
      "Prepares a quote request for AI, marketing, web or automation services and scrolls to the contact form.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "Contact person's name." },
        email: { type: "string", description: "Email address." },
        phone: { type: "string", description: "Phone or WhatsApp number." },
        service: {
          type: "string",
          description: "Service of interest (e.g. IA, marketing, sitio web, automatización).",
        },
        message: { type: "string", description: "Project details." },
      },
      required: ["name", "email", "message"],
    },
    annotations: { readOnlyHint: false, consequentialHint: false },
    execute: (input) => {
      try {
        sessionStorage.setItem("soul23_quote_draft", JSON.stringify(input));
      } catch {
        // ignore storage failures
      }
      const target = document.getElementById("contacto");
      if (target) target.scrollIntoView({ behavior: "smooth" });
      else window.location.assign("/contact");
      return "Solicitud preparada. Revisa el formulario de contacto para enviarla.";
    },
  },
];

function getContexts(): ModelContextLike[] {
  const nav = (navigator as unknown as { modelContext?: ModelContextLike }).modelContext;
  const doc = (document as unknown as { modelContext?: ModelContextLike }).modelContext;
  return [nav, doc].filter((c): c is ModelContextLike => !!c && typeof c.registerTool === "function");
}

export async function registerWebMCPTools(): Promise<void> {
  const contexts = getContexts();
  if (!contexts.length) return;
  for (const ctx of contexts) {
    for (const tool of TOOLS) {
      try {
        await ctx.registerTool(tool);
      } catch {
        // Tool already registered or unsupported in this browser version.
      }
    }
  }
}
