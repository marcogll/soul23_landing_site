// Recovered from the published static build of soul23.mx
import { C, g, wt } from "../vendor/aliases";
import { KN, P5, R_, w5 } from "../vendor/lucide";

const AT = [
    { code: "+52", country: "MX", label: "México" },
    { code: "+1", country: "US", label: "USA / Canadá" },
    { code: "+34", country: "ES", label: "España" },
    { code: "+57", country: "CO", label: "Colombia" },
    { code: "+54", country: "AR", label: "Argentina" },
  ],
  ey = [
    "Sitio web o landing",
    "Automatización administrativa",
    "Marketing, diseño o publicidad",
    "Contenido audiovisual",
    "Web app o dashboard",
    "Soporte de proyecto existente",
    "Otro",
  ],
  jT = {
    "Sitio web o landing":
      "Describe tu negocio, qué página necesitas y si tienes alguna referencia...",
    "Automatización administrativa":
      "Describe el proceso que quieres automatizar y cuánto tiempo te quita...",
    "Marketing, diseño o publicidad":
      "Describe tu marca, qué campaña tienes en mente y a quién quieres llegar...",
    "Contenido audiovisual":
      "Describe qué contenido necesitas, para qué lo usarás y si tienes referencias...",
    "Web app o dashboard":
      "Describe qué quieres construir, quiénes lo usarán y qué necesitan ver...",
    "Soporte de proyecto existente":
      "Describe qué proyecto necesita atención y qué problemas tienes...",
    Otro: "Cuéntanos en qué te podemos ayudar...",
  },
  RT = {
    "Sitio web o landing": [
      { name: "industry", label: "¿Cuál es el giro de negocio?", type: "text" },
      {
        name: "timeframe",
        label: "¿En cuánto lo necesitas?",
        type: "select",
        options: ["1-2 semanas", "1 mes", "2-3 meses", "Sin prisa"],
      },
    ],
    "Automatización administrativa": [
      {
        name: "process",
        label: "¿Qué proceso quieres automatizar?",
        type: "text",
      },
      {
        name: "frequency",
        label: "¿Con qué frecuencia se realiza?",
        type: "select",
        options: ["Diario", "Semanal", "Mensual", "Esporádico"],
      },
    ],
    "Marketing, diseño o publicidad": [
      {
        name: "campaignType",
        label: "¿Qué tipo de campaña?",
        type: "select",
        options: [
          "Redes sociales",
          "Google Ads",
          "Email marketing",
          "Branding",
          "Otra",
        ],
      },
      {
        name: "targetAudience",
        label: "¿Cuál es tu audiencia objetivo?",
        type: "text",
      },
    ],
    "Contenido audiovisual": [
      {
        name: "contentType",
        label: "¿Qué tipo de contenido?",
        type: "select",
        options: ["Video", "Fotografía", "Animación", "Podcast", "Otro"],
      },
      { name: "contentUse", label: "¿Para qué lo usarás?", type: "text" },
    ],
    "Web app o dashboard": [
      {
        name: "appType",
        label: "¿Qué tipo de app?",
        type: "select",
        options: [
          "Dashboard interno",
          "App para clientes",
          "Herramienta interna",
          "Otra",
        ],
      },
      {
        name: "keyFeatures",
        label: "Describe las funcionalidades clave",
        type: "text",
      },
    ],
    "Soporte de proyecto existente": [
      {
        name: "projectName",
        label: "¿Qué proyecto necesita soporte?",
        type: "text",
      },
      {
        name: "supportType",
        label: "¿Qué tipo de soporte necesitas?",
        type: "select",
        options: ["Corrección de bugs", "Mejoras", "Mantenimiento", "Otro"],
      },
    ],
  };
function MT() {
  const r = C.useRef(null),
    n = C.useRef(null),
    [a, s] = C.useState(!1),
    [o, c] = C.useState("+52"),
    [u, d] = C.useState(""),
    [p, m] = C.useState(!1),
    [x, v] = C.useState(ey[0]),
    [_, S] = C.useState({}),
    E = u.length === 10,
    b = RT[x] || [];
  (C.useEffect(() => {
    S({});
  }, [x]),
    C.useEffect(() => {
      if (window.matchMedia("(max-width: 767px)").matches) return;
      const A = wt.fromTo(
        n.current,
        { opacity: 0, y: 50 },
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
      );
      return () => {
        A.kill();
      };
    }, []));
  const w = (A) => {
      d(A.replace(/\D/g, "").slice(0, 10));
    },
    T = (A, M) => {
      S((D) => ({ ...D, [A]: M }));
    },
    j = async (A) => {
      if ((A.preventDefault(), m(!0), !E)) return;
      const M = A.target,
        D = new FormData(M),
        U = {
          name: D.get("name"),
          company: D.get("company"),
          countryCode: o.replace("+", ""),
          phone: D.get("phone"),
          email: D.get("email"),
          reason: x,
          message: D.get("message"),
          details: _,
          submittedAt: new Date().toISOString(),
        };
      try {
        await fetch(
          "https://flows.soul23.cloud/webhook/zdzxrevtltok42gh4xd61350w3yy54u2kgtwxo70eo57qj",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(U),
          },
        );
      } catch (R) {
        console.error("Error al enviar:", R);
      }
      s(!0);
    };
  return g.jsx("section", {
    "code-path": "src/sections/ContactSection.tsx:147:5",
    id: "contacto",
    ref: r,
    className: "py-20 md:py-40 bg-sand",
    children: g.jsx("div", {
      "code-path": "src/sections/ContactSection.tsx:152:7",
      className: "max-w-6xl mx-auto px-6 lg:px-8",
      children: g.jsxs("div", {
        "code-path": "src/sections/ContactSection.tsx:153:9",
        className:
          "grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 items-start",
        children: [
          g.jsxs("div", {
            "code-path": "src/sections/ContactSection.tsx:154:11",
            className: "text-left",
            children: [
              g.jsx("p", {
                "code-path": "src/sections/ContactSection.tsx:155:13",
                className: "text-caption text-ash mb-4",
                children: "Contacto",
              }),
              g.jsx("h2", {
                "code-path": "src/sections/ContactSection.tsx:156:13",
                className: "text-display-l text-void mb-6",
                children:
                  "Cuéntanos qué quieres lanzar, mejorar o automatizar.",
              }),
              g.jsx("p", {
                "code-path": "src/sections/ContactSection.tsx:159:13",
                className:
                  "text-charcoal text-lg font-sans font-light mb-8 max-w-xl",
                children:
                  "Puede ser un sitio, una campaña, contenido audiovisual, una app interna o un proceso administrativo que ya te está quitando tiempo.",
              }),
              g.jsx("div", {
                "code-path": "src/sections/ContactSection.tsx:163:13",
                className:
                  "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3",
                children: [
                  {
                    icon: R_,
                    label: "General",
                    value: "hi@soul23.mx",
                    href: "mailto:hi@soul23.mx",
                  },
                  {
                    icon: P5,
                    label: "Teléfono",
                    value: "+52 844 227 8408",
                    href: "tel:+528442278408",
                  },
                  {
                    icon: w5,
                    label: "Instagram",
                    value: "@soul23.mx",
                    href: "https://www.instagram.com/soul23.mx",
                  },
                  {
                    icon: KN,
                    label: "Agenda",
                    value: "Consultoría gratis",
                    href: "https://calendly.com/alma_dev/30min",
                  },
                ].map((A) => {
                  const M = A.icon;
                  return g.jsxs(
                    "a",
                    {
                      "code-path": "src/sections/ContactSection.tsx:173:19",
                      href: A.href,
                      target: A.href.startsWith("http") ? "_blank" : void 0,
                      rel: A.href.startsWith("http") ? "noreferrer" : void 0,
                      className:
                        "group flex items-center gap-4 rounded-lg bg-white px-5 py-4 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-xl",
                      children: [
                        g.jsx("span", {
                          "code-path": "src/sections/ContactSection.tsx:180:21",
                          className:
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-sand text-void transition-colors group-hover:bg-void group-hover:text-alabaster",
                          children: g.jsx(M, {
                            "code-path":
                              "src/sections/ContactSection.tsx:181:23",
                            className: "h-4 w-4",
                            "aria-hidden": "true",
                          }),
                        }),
                        g.jsxs("span", {
                          "code-path": "src/sections/ContactSection.tsx:183:21",
                          children: [
                            g.jsx("span", {
                              "code-path":
                                "src/sections/ContactSection.tsx:184:23",
                              className:
                                "block text-xs uppercase tracking-[0.05em] text-ash",
                              children: A.label,
                            }),
                            g.jsx("span", {
                              "code-path":
                                "src/sections/ContactSection.tsx:187:23",
                              className:
                                "block text-void font-sans font-medium",
                              children: A.value,
                            }),
                          ],
                        }),
                      ],
                    },
                    A.href,
                  );
                }),
              }),
            ],
          }),
          a
            ? g.jsxs("div", {
                "code-path": "src/sections/ContactSection.tsx:198:13",
                className:
                  "bg-white rounded-lg p-8 md:p-12 shadow-card text-center",
                children: [
                  g.jsx("div", {
                    "code-path": "src/sections/ContactSection.tsx:199:15",
                    className:
                      "w-16 h-16 rounded-full bg-amber/20 flex items-center justify-center mx-auto mb-6",
                    children: g.jsx("svg", {
                      "code-path": "src/sections/ContactSection.tsx:200:17",
                      className: "w-8 h-8 text-amber",
                      fill: "none",
                      viewBox: "0 0 24 24",
                      stroke: "currentColor",
                      strokeWidth: 2,
                      children: g.jsx("path", {
                        "code-path": "src/sections/ContactSection.tsx:201:19",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        d: "M5 13l4 4L19 7",
                      }),
                    }),
                  }),
                  g.jsx("h3", {
                    "code-path": "src/sections/ContactSection.tsx:204:15",
                    className: "text-2xl font-serif font-medium text-void mb-3",
                    children: "Mensaje enviado",
                  }),
                  g.jsx("p", {
                    "code-path": "src/sections/ContactSection.tsx:207:15",
                    className: "text-charcoal font-sans font-light",
                    children:
                      "Te contactaremos para entender alcance, tiempos y siguiente paso.",
                  }),
                ],
              })
            : g.jsxs("form", {
                "code-path": "src/sections/ContactSection.tsx:212:13",
                ref: n,
                onSubmit: j,
                toolname: "submit_contact_form",
                tooldescription:
                  "Envía una solicitud de cotización de servicios de IA, marketing digital, diseño web o automatización a soul:23.",
                className:
                  "bg-white rounded-lg p-5 sm:p-7 md:p-10 shadow-card text-left opacity-100 md:opacity-0",
                children: [
                  g.jsxs("div", {
                    "code-path": "src/sections/ContactSection.tsx:217:15",
                    className: "mb-8 border-b border-sand pb-6",
                    children: [
                      g.jsx("p", {
                        "code-path": "src/sections/ContactSection.tsx:218:17",
                        className: "text-caption text-ash mb-2",
                        children: "Solicitud",
                      }),
                      g.jsx("h3", {
                        "code-path": "src/sections/ContactSection.tsx:219:17",
                        className:
                          "text-2xl md:text-3xl font-serif font-medium text-void",
                        children: "Agenda el primer paso",
                      }),
                      g.jsx("p", {
                        "code-path": "src/sections/ContactSection.tsx:222:17",
                        className:
                          "mt-3 text-sm md:text-base text-charcoal font-sans font-light",
                        children:
                          "Deja tus datos y el motivo. Respondemos con el siguiente paso adecuado para tu proyecto.",
                      }),
                    ],
                  }),
                  g.jsxs("div", {
                    "code-path": "src/sections/ContactSection.tsx:227:15",
                    className: "grid grid-cols-1 md:grid-cols-2 gap-5 mb-5",
                    children: [
                      g.jsxs("div", {
                        "code-path": "src/sections/ContactSection.tsx:228:17",
                        children: [
                          g.jsx("label", {
                            "code-path":
                              "src/sections/ContactSection.tsx:229:19",
                            className:
                              "block text-sm font-medium text-void mb-2",
                            htmlFor: "contact-name",
                            children: "Nombre",
                          }),
                          g.jsx("input", {
                            "code-path":
                              "src/sections/ContactSection.tsx:232:19",
                            id: "contact-name",
                            name: "name",
                            type: "text",
                            required: !0,
                            className:
                              "w-full px-4 py-3 border border-sand rounded-lg bg-alabaster/50 focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent transition-all",
                            placeholder: "Tu nombre",
                          }),
                        ],
                      }),
                      g.jsxs("div", {
                        "code-path": "src/sections/ContactSection.tsx:241:17",
                        children: [
                          g.jsx("label", {
                            "code-path":
                              "src/sections/ContactSection.tsx:242:19",
                            className:
                              "block text-sm font-medium text-void mb-2",
                            htmlFor: "contact-company",
                            children: "Empresa",
                          }),
                          g.jsx("input", {
                            "code-path":
                              "src/sections/ContactSection.tsx:245:19",
                            id: "contact-company",
                            name: "company",
                            type: "text",
                            className:
                              "w-full px-4 py-3 border border-sand rounded-lg bg-alabaster/50 focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent transition-all",
                            placeholder: "Nombre de tu empresa",
                          }),
                        ],
                      }),
                      g.jsxs("div", {
                        "code-path": "src/sections/ContactSection.tsx:253:17",
                        children: [
                          g.jsx("label", {
                            "code-path":
                              "src/sections/ContactSection.tsx:254:19",
                            className:
                              "block text-sm font-medium text-void mb-2",
                            htmlFor: "contact-phone",
                            children: "Teléfono / WhatsApp",
                          }),
                          g.jsxs("div", {
                            "code-path":
                              "src/sections/ContactSection.tsx:257:19",
                            className: "grid grid-cols-[108px_1fr] gap-2",
                            children: [
                              g.jsx("select", {
                                "code-path":
                                  "src/sections/ContactSection.tsx:258:21",
                                "aria-label": "Código de país",
                                name: "countryCode",
                                value: o,
                                onChange: (A) => c(A.target.value),
                                className:
                                  "w-full px-3 py-3 border border-sand rounded-lg bg-alabaster/50 text-void focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent transition-all",
                                children: AT.map((A) =>
                                  g.jsxs(
                                    "option",
                                    {
                                      "code-path":
                                        "src/sections/ContactSection.tsx:266:25",
                                      value: A.code,
                                      children: [A.country, " ", A.code],
                                    },
                                    A.code,
                                  ),
                                ),
                              }),
                              g.jsx("input", {
                                "code-path":
                                  "src/sections/ContactSection.tsx:271:21",
                                id: "contact-phone",
                                name: "phone",
                                type: "tel",
                                required: !0,
                                inputMode: "numeric",
                                autoComplete: "tel-national",
                                value: u,
                                onChange: (A) => w(A.target.value),
                                onBlur: () => m(!0),
                                pattern: "[0-9]{10}",
                                "aria-invalid": p && !E,
                                "aria-describedby": "contact-phone-help",
                                className:
                                  "w-full px-4 py-3 border border-sand rounded-lg bg-alabaster/50 focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent transition-all",
                                placeholder: "8441234567",
                              }),
                            ],
                          }),
                          g.jsx("p", {
                            "code-path":
                              "src/sections/ContactSection.tsx:288:19",
                            id: "contact-phone-help",
                            className: `mt-2 text-xs font-sans ${p && !E ? "text-red-700" : "text-ash"}`,
                            children:
                              p && !E
                                ? "Ingresa 10 dígitos, sin código de país."
                                : "10 dígitos, sin código de país.",
                          }),
                        ],
                      }),
                      g.jsxs("div", {
                        "code-path": "src/sections/ContactSection.tsx:297:17",
                        children: [
                          g.jsx("label", {
                            "code-path":
                              "src/sections/ContactSection.tsx:298:19",
                            className:
                              "block text-sm font-medium text-void mb-2",
                            htmlFor: "contact-email",
                            children: "Correo electrónico",
                          }),
                          g.jsx("input", {
                            "code-path":
                              "src/sections/ContactSection.tsx:301:19",
                            id: "contact-email",
                            name: "email",
                            type: "email",
                            required: !0,
                            className:
                              "w-full px-4 py-3 border border-sand rounded-lg bg-alabaster/50 focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent transition-all",
                            placeholder: "hola@tuempresa.com",
                          }),
                        ],
                      }),
                    ],
                  }),
                  g.jsxs("div", {
                    "code-path": "src/sections/ContactSection.tsx:312:15",
                    className: "mb-5",
                    children: [
                      g.jsx("label", {
                        "code-path": "src/sections/ContactSection.tsx:313:17",
                        className: "block text-sm font-medium text-void mb-2",
                        htmlFor: "contact-reason",
                        children: "Motivo de contacto",
                      }),
                      g.jsx("select", {
                        "code-path": "src/sections/ContactSection.tsx:316:17",
                        id: "contact-reason",
                        name: "reason",
                        required: !0,
                        value: x,
                        onChange: (A) => v(A.target.value),
                        className:
                          "w-full px-4 py-3 border border-sand rounded-lg bg-alabaster/50 text-void focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent transition-all",
                        children: ey.map((A) =>
                          g.jsx(
                            "option",
                            {
                              "code-path":
                                "src/sections/ContactSection.tsx:325:21",
                              value: A,
                              children: A,
                            },
                            A,
                          ),
                        ),
                      }),
                    ],
                  }),
                  b.length > 0 &&
                    g.jsx("div", {
                      "code-path": "src/sections/ContactSection.tsx:333:17",
                      className: "grid grid-cols-1 md:grid-cols-2 gap-5 mb-5",
                      children: b.map((A) =>
                        g.jsxs(
                          "div",
                          {
                            "code-path":
                              "src/sections/ContactSection.tsx:335:21",
                            children: [
                              g.jsx("label", {
                                "code-path":
                                  "src/sections/ContactSection.tsx:336:23",
                                className:
                                  "block text-sm font-medium text-void mb-2",
                                children: A.label,
                              }),
                              A.type === "select"
                                ? g.jsxs("select", {
                                    "code-path":
                                      "src/sections/ContactSection.tsx:340:25",
                                    name: A.name,
                                    value: _[A.name] || "",
                                    onChange: (M) => T(A.name, M.target.value),
                                    className:
                                      "w-full px-4 py-3 border border-sand rounded-lg bg-alabaster/50 text-void focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent transition-all",
                                    children: [
                                      g.jsx("option", {
                                        "code-path":
                                          "src/sections/ContactSection.tsx:346:27",
                                        value: "",
                                        children: "Selecciona...",
                                      }),
                                      A.options?.map((M) =>
                                        g.jsx(
                                          "option",
                                          {
                                            "code-path":
                                              "src/sections/ContactSection.tsx:348:29",
                                            value: M,
                                            children: M,
                                          },
                                          M,
                                        ),
                                      ),
                                    ],
                                  })
                                : g.jsx("input", {
                                    "code-path":
                                      "src/sections/ContactSection.tsx:352:25",
                                    type: "text",
                                    name: A.name,
                                    value: _[A.name] || "",
                                    onChange: (M) => T(A.name, M.target.value),
                                    className:
                                      "w-full px-4 py-3 border border-sand rounded-lg bg-alabaster/50 focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent transition-all",
                                    placeholder: A.label,
                                  }),
                            ],
                          },
                          A.name,
                        ),
                      ),
                    }),
                  g.jsxs("div", {
                    "code-path": "src/sections/ContactSection.tsx:366:15",
                    className: "mb-8",
                    children: [
                      g.jsx("label", {
                        "code-path": "src/sections/ContactSection.tsx:367:17",
                        className: "block text-sm font-medium text-void mb-2",
                        htmlFor: "contact-message",
                        children: "¿Qué necesitas?",
                      }),
                      g.jsx("textarea", {
                        "code-path": "src/sections/ContactSection.tsx:370:17",
                        id: "contact-message",
                        name: "message",
                        rows: 4,
                        className:
                          "w-full px-4 py-3 border border-sand rounded-lg bg-alabaster/50 focus:outline-none focus:ring-2 focus:ring-amber focus:border-transparent transition-all resize-none",
                        placeholder: jT[x],
                      }),
                    ],
                  }),
                  g.jsx("button", {
                    "code-path": "src/sections/ContactSection.tsx:379:15",
                    type: "submit",
                    className:
                      "w-full md:w-auto px-10 py-4 bg-void text-alabaster font-medium rounded-lg hover:bg-amber hover:text-void transition-colors duration-300",
                    children: "Enviar proyecto",
                  }),
                ],
              }),
        ],
      }),
    }),
  });
}

export { MT };
