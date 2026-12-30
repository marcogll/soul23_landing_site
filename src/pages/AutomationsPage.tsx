// Recovered from the published static build of soul23.mx
import { C, Te, g, wt } from "../vendor/aliases";
import { $N, A5, A_, G5, I1, J1, JN, Jm, O_, Q5, R5, R_, Vd, Wm, Yd, _5, aT, k_, l5, m5, tT, u5, y5, z_ } from "../vendor/lucide";
import { L_ } from "../sections/AutomationSection";
import { Sc } from "../lib/seo";
import { kT } from "./Home";
import { bc } from "../components/Navigation";
import { YR } from "../components/RestaurantSurvey";
import { _c } from "../components/Footer";

const Y2 = [
  "cordialidad",
  "conocimiento_menu",
  "precision_pedido",
  "atencion_constante",
  "cuenta",
  "tiempo_espera",
  "calidad_comida",
  "personal_general",
  "experiencia_global",
];
wt.registerPlugin(Te);
const GR = [
    {
      icon: Jm,
      title: "Flujos automáticos",
      desc: "Secuencias que se ejecutan solas cuando pasa algo: un formulario, un pago, un mensaje.",
    },
    {
      icon: Vd,
      title: "Bots y asistentes",
      desc: "Bots de WhatsApp o email que responden, filtran y registran sin que nadie toque nada.",
    },
    {
      icon: Wm,
      title: "Dashboards",
      desc: "Paneles con datos en tiempo real que se actualizan solos.",
    },
    {
      icon: z_,
      title: "Integraciones",
      desc: "Conexiones entre tus herramientas: CRM, WhatsApp, email, hojas de cálculo.",
    },
  ],
  XR = [
    {
      n: "01",
      title: "Detectar",
      sub: "Qué se repite",
      desc: "Identificamos la tarea que consume más tiempo.",
      tags: ["Llenar contratos", "Enviar confirmaciones", "Registrar clientes"],
    },
    {
      n: "02",
      title: "Diseñar",
      sub: "El flujo",
      desc: "Mapeamos qué dispara la automatización y qué acción ejecuta.",
      tags: ["Trigger", "Acciones", "Condiciones"],
    },
    {
      n: "03",
      title: "Conectar",
      sub: "Herramientas",
      desc: "Integramos WhatsApp, email, CRM, bases de datos.",
      tags: ["WhatsApp API", "Sheets", "CRM"],
    },
    {
      n: "04",
      title: "Activar",
      sub: "Y medir",
      desc: "La automatización corre sola. Tú solo revisas los resultados.",
      tags: ["Dashboard", "Alertas", "Reportes"],
    },
  ],
  QR = [
    { icon: u5, val: "40+", label: "horas ahorradas al mes" },
    { icon: k_, val: "0s", label: "de respuesta automática" },
    { icon: aT, val: "100%", label: "clientes sin perder ninguno" },
    { icon: O_, val: "3x", label: "más conversiones" },
  ],
  $R = [
    {
      n: "1",
      icon: R5,
      title: "Cliente responde",
      desc: "Recibe encuesta por WhatsApp.",
    },
    {
      n: "2",
      icon: Vd,
      title: "Bot registra",
      desc: "Captura datos automáticamente.",
    },
    {
      n: "3",
      icon: m5,
      title: "Evalúa score",
      desc: "Si es bajo, alerta al equipo.",
    },
    {
      n: "4",
      icon: $N,
      title: "Notifica",
      desc: "Gerente recibe mensaje al instante.",
    },
    {
      n: "5",
      icon: G5,
      title: "Responde",
      desc: "Mensaje de seguimiento automático.",
    },
    { n: "6", icon: Wm, title: "Reporte", desc: "Dashboard con tendencias." },
  ],
  FR = [
    "Reseña que nadie escribe.",
    "Queja que se pierde.",
    "Sin registro.",
    "Gerente no se entera.",
    "No hay métricas.",
  ],
  ZR = [
    "Encuesta automática.",
    "Datos al instante.",
    "Alertas en minutos.",
    "Dashboard real.",
    "Patrones visibles.",
  ],
  KR = [
    {
      icon: JN,
      title: "Agendamiento de citas",
      desc: "El cliente llena un formulario y la cita se agenda en tu calendario automáticamente.",
    },
    {
      icon: Q5,
      title: "Pedidos y cotizaciones",
      desc: "Un pedido por WhatsApp genera una cotización y la envía por email sin que hagas nada.",
    },
    {
      icon: l5,
      title: "Contratos y documentos",
      desc: "Al recibir datos, se genera un contrato con la información completa y se envía para firmar.",
    },
    {
      icon: tT,
      title: "Alta de clientes",
      desc: "Un lead en tu página crea el registro en tu CRM, envía bienvenida y agenda seguimiento.",
    },
    {
      icon: y5,
      title: "Seguimiento post-venta",
      desc: "Después de una compra, se envía encuesta, se registra en el sistema y se agenda follow-up.",
    },
    {
      icon: _5,
      title: "Soporte y tickets",
      desc: "Un mensaje de WhatsApp crea un ticket, notifica al equipo y responde al cliente con el número de seguimiento.",
    },
  ];
function WR({ value: r, label: n }) {
  const a = C.useRef(null),
    [s, o] = C.useState(!1);
  return (
    C.useEffect(() => {
      const c = a.current;
      if (!c) return;
      const u = new IntersectionObserver(
        ([d]) => {
          d.isIntersecting && o(!0);
        },
        { threshold: 0.5 },
      );
      return (u.observe(c), () => u.disconnect());
    }, []),
    L_(r, a, s, {
      totalDuration: 0.8,
      glyphSet: [
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "+",
        "s",
        "x",
        "%",
      ],
      resolveRate: 0.5,
    }),
    g.jsxs("div", {
      "code-path": "src/pages/AutomationsPage.tsx:73:5",
      className: "text-center",
      children: [
        g.jsx("div", {
          "code-path": "src/pages/AutomationsPage.tsx:74:7",
          ref: a,
          className:
            "text-4xl md:text-5xl font-bold text-amber font-serif mb-2",
          children: r,
        }),
        g.jsx("p", {
          "code-path": "src/pages/AutomationsPage.tsx:75:7",
          className: "text-sm text-ash font-sans font-light",
          children: n,
        }),
      ],
    })
  );
}
function pn({ children: r, className: n = "", delay: a = 0 }) {
  const s = C.useRef(null);
  return (
    C.useEffect(() => {
      if (window.matchMedia("(max-width: 767px)").matches || !s.current) return;
      const o = wt.fromTo(
        s.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          delay: a,
          scrollTrigger: {
            trigger: s.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        },
      );
      return () => {
        o.kill();
      };
    }, [a]),
    g.jsx("div", {
      "code-path": "src/pages/AutomationsPage.tsx:90:10",
      ref: s,
      className: `opacity-100 md:opacity-0 ${n}`,
      children: r,
    })
  );
}
function JR() {
  const r = C.useRef(null);
  return (
    C.useEffect(() => {
      if (window.matchMedia("(max-width: 767px)").matches || !r.current) return;
      const n = r.current.querySelectorAll("[data-h]"),
        a = wt.fromTo(
          n,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.4,
            ease: "power2.out",
            stagger: 0.12,
            delay: 0.2,
          },
        );
      return () => {
        a.kill();
      };
    }, []),
    g.jsxs("div", {
      "code-path": "src/pages/AutomationsPage.tsx:106:5",
      className: "min-h-screen bg-alabaster",
      children: [
        g.jsx(Sc, {
          "code-path": "src/pages/AutomationsPage.tsx:107:7",
          title:
            "Automatización de procesos, bots y dashboards para negocios — soul:23",
          description:
            "Automatizamos tareas repetitivas con flujos conectados a formularios, WhatsApp, email, CRM, documentos, alertas y dashboards para negocios en México.",
          path: "/automatizaciones",
          image: "https://soul23.mx/images/projects/business-dashboard.png",
          imageAlt: "Dashboard e integraciones de automatización para negocios",
          schema: kT,
        }),
        g.jsx(bc, {
          "code-path": "src/pages/AutomationsPage.tsx:115:7",
          showInlineLinks: !1,
        }),
        g.jsxs("section", {
          "code-path": "src/pages/AutomationsPage.tsx:118:7",
          ref: r,
          className:
            "relative bg-void overflow-hidden pt-20 min-h-[80dvh] flex items-center",
          children: [
            g.jsx("video", {
              "code-path": "src/pages/AutomationsPage.tsx:119:9",
              autoPlay: !0,
              loop: !0,
              muted: !0,
              playsInline: !0,
              "aria-hidden": "true",
              className: "absolute inset-0 w-full h-full object-cover",
              children: g.jsx("source", {
                "code-path": "src/pages/AutomationsPage.tsx:127:11",
                src: "/videos/rag_video.mp4",
                type: "video/mp4",
              }),
            }),
            g.jsx("div", {
              "code-path": "src/pages/AutomationsPage.tsx:129:9",
              className: "absolute inset-0",
              style: {
                background:
                  "linear-gradient(to bottom, rgba(10,10,10,0.55), rgba(10,10,10,0.78))",
              },
            }),
            g.jsx("div", {
              "code-path": "src/pages/AutomationsPage.tsx:135:9",
              className:
                "relative max-w-6xl mx-auto px-6 lg:px-8 py-24 md:py-40",
              children: g.jsxs("div", {
                "code-path": "src/pages/AutomationsPage.tsx:136:11",
                className: "max-w-3xl",
                children: [
                  g.jsx("p", {
                    "code-path": "src/pages/AutomationsPage.tsx:137:13",
                    "data-h": !0,
                    className:
                      "text-caption text-amber mb-6 opacity-100 md:opacity-0",
                    children: "Automatizaciones",
                  }),
                  g.jsxs("h1", {
                    "code-path": "src/pages/AutomationsPage.tsx:138:13",
                    "data-h": !0,
                    className:
                      "text-display-l text-alabaster mb-8 opacity-100 md:opacity-0",
                    children: [
                      "Tu negocio trabaja solo.",
                      g.jsx("br", {
                        "code-path": "src/pages/AutomationsPage.tsx:139:39",
                      }),
                      g.jsx("span", {
                        "code-path": "src/pages/AutomationsPage.tsx:139:45",
                        className: "text-amber",
                        children: "Sin contratar más gente.",
                      }),
                    ],
                  }),
                  g.jsx("p", {
                    "code-path": "src/pages/AutomationsPage.tsx:141:13",
                    "data-h": !0,
                    className:
                      "text-ash text-lg md:text-xl leading-relaxed font-sans font-light mb-10 max-w-xl opacity-100 md:opacity-0",
                    children:
                      "Si una tarea te toma 10 minutos y la haces 20 veces por semana, son 3 horas perdidas. Una automatización la hace sola al recibir un formulario, un email o un WhatsApp.",
                  }),
                  g.jsxs("div", {
                    "code-path": "src/pages/AutomationsPage.tsx:144:13",
                    "data-h": !0,
                    className:
                      "flex flex-col sm:flex-row gap-4 opacity-100 md:opacity-0",
                    children: [
                      g.jsxs("a", {
                        "code-path": "src/pages/AutomationsPage.tsx:145:15",
                        href: "#ejemplo",
                        className:
                          "inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber text-void font-medium rounded-xl hover:bg-alabaster transition-colors duration-300",
                        children: [
                          "Ver ejemplo real ",
                          g.jsx(A_, {
                            "code-path": "src/pages/AutomationsPage.tsx:146:34",
                            className: "w-4 h-4",
                          }),
                        ],
                      }),
                      g.jsx("a", {
                        "code-path": "src/pages/AutomationsPage.tsx:148:15",
                        href: "#como-funciona",
                        className:
                          "inline-flex items-center justify-center gap-2 px-8 py-4 border border-alabaster/30 text-alabaster font-medium rounded-xl hover:bg-alabaster hover:text-void transition-colors duration-300",
                        children: "Cómo funciona",
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        }),
        g.jsxs("main", {
          "code-path": "src/pages/AutomationsPage.tsx:156:7",
          children: [
            g.jsx("section", {
              "code-path": "src/pages/AutomationsPage.tsx:158:9",
              className: "bg-void border-t border-charcoal",
              children: g.jsx("div", {
                "code-path": "src/pages/AutomationsPage.tsx:159:11",
                className: "max-w-5xl mx-auto px-6 lg:px-8 py-12",
                children: g.jsx("div", {
                  "code-path": "src/pages/AutomationsPage.tsx:160:13",
                  className: "grid grid-cols-2 md:grid-cols-4 gap-8",
                  children: QR.map((n) =>
                    g.jsx(
                      WR,
                      {
                        "code-path": "src/pages/AutomationsPage.tsx:161:34",
                        value: n.val,
                        label: n.label,
                      },
                      n.label,
                    ),
                  ),
                }),
              }),
            }),
            g.jsx("section", {
              "code-path": "src/pages/AutomationsPage.tsx:167:9",
              className: "py-24 md:py-36",
              children: g.jsx("div", {
                "code-path": "src/pages/AutomationsPage.tsx:168:11",
                className: "max-w-5xl mx-auto px-6 lg:px-8",
                children: g.jsx(pn, {
                  "code-path": "src/pages/AutomationsPage.tsx:169:13",
                  children: g.jsxs("div", {
                    "code-path": "src/pages/AutomationsPage.tsx:170:15",
                    className:
                      "bg-white rounded-3xl p-8 md:p-12 shadow-card border border-sand/50",
                    children: [
                      g.jsx("p", {
                        "code-path": "src/pages/AutomationsPage.tsx:171:17",
                        className: "text-caption text-amber mb-4",
                        children: "En resumen",
                      }),
                      g.jsxs("h2", {
                        "code-path": "src/pages/AutomationsPage.tsx:172:17",
                        className:
                          "text-3xl md:text-4xl font-serif font-medium text-void mb-6 leading-tight",
                        children: [
                          "Llenar un contrato te toma 10 minutos.",
                          g.jsx("br", {
                            "code-path": "src/pages/AutomationsPage.tsx:173:57",
                          }),
                          g.jsx("span", {
                            "code-path": "src/pages/AutomationsPage.tsx:174:19",
                            className: "text-ash",
                            children:
                              "Si lo haces 20 veces por semana, pierdes 3 horas.",
                          }),
                        ],
                      }),
                      g.jsxs("div", {
                        "code-path": "src/pages/AutomationsPage.tsx:176:17",
                        className: "flex flex-col md:flex-row gap-6 mb-8",
                        children: [
                          g.jsxs("div", {
                            "code-path": "src/pages/AutomationsPage.tsx:177:19",
                            className: "flex-1 bg-sand/30 rounded-2xl p-6",
                            children: [
                              g.jsxs("div", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:178:21",
                                className: "flex items-center gap-3 mb-3",
                                children: [
                                  g.jsx("div", {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:179:23",
                                    className:
                                      "w-10 h-10 rounded-xl bg-red-400/10 flex items-center justify-center",
                                    children: g.jsx(I1, {
                                      "code-path":
                                        "src/pages/AutomationsPage.tsx:179:108",
                                      className: "w-5 h-5 text-red-400",
                                    }),
                                  }),
                                  g.jsx("span", {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:180:23",
                                    className:
                                      "font-serif font-medium text-void text-lg",
                                    children: "Sin automatizar",
                                  }),
                                ],
                              }),
                              g.jsxs("p", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:182:21",
                                className:
                                  "text-charcoal text-sm font-sans font-light",
                                children: [
                                  "10 min x 20 veces = ",
                                  g.jsx("strong", {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:182:99",
                                    className: "text-red-400",
                                    children: "3 horas perdidas",
                                  }),
                                  " cada semana haciendo lo mismo.",
                                ],
                              }),
                            ],
                          }),
                          g.jsxs("div", {
                            "code-path": "src/pages/AutomationsPage.tsx:184:19",
                            className: "flex-1 bg-amber/10 rounded-2xl p-6",
                            children: [
                              g.jsxs("div", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:185:21",
                                className: "flex items-center gap-3 mb-3",
                                children: [
                                  g.jsx("div", {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:186:23",
                                    className:
                                      "w-10 h-10 rounded-xl bg-amber/20 flex items-center justify-center",
                                    children: g.jsx(k_, {
                                      "code-path":
                                        "src/pages/AutomationsPage.tsx:186:106",
                                      className: "w-5 h-5 text-amber",
                                    }),
                                  }),
                                  g.jsx("span", {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:187:23",
                                    className:
                                      "font-serif font-medium text-void text-lg",
                                    children: "Con automatización",
                                  }),
                                ],
                              }),
                              g.jsxs("p", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:189:21",
                                className:
                                  "text-charcoal text-sm font-sans font-light",
                                children: [
                                  "El formulario se llena solo. El contrato se genera. Se envía por email. ",
                                  g.jsx("strong", {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:189:151",
                                    className: "text-amber",
                                    children: "0 minutos de tu tiempo.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      g.jsxs("p", {
                        "code-path": "src/pages/AutomationsPage.tsx:192:17",
                        className:
                          "text-charcoal text-lg font-sans font-light leading-relaxed",
                        children: [
                          "Las posibilidades son casi infinitas: al recibir un formulario, un email o un WhatsApp, se ejecutan acciones como generar documentos, enviar confirmaciones, crear registros, notificar al equipo o actualizar dashboards. ",
                          g.jsx("strong", {
                            "code-path":
                              "src/pages/AutomationsPage.tsx:193:238",
                            className: "text-void",
                            children: "Todo automático.",
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              }),
            }),
            g.jsx("section", {
              "code-path": "src/pages/AutomationsPage.tsx:201:9",
              className: "py-16 md:py-24 bg-sand/30",
              children: g.jsxs("div", {
                "code-path": "src/pages/AutomationsPage.tsx:202:11",
                className: "max-w-5xl mx-auto px-6 lg:px-8",
                children: [
                  g.jsxs(pn, {
                    "code-path": "src/pages/AutomationsPage.tsx:203:13",
                    children: [
                      g.jsx("p", {
                        "code-path": "src/pages/AutomationsPage.tsx:204:15",
                        className: "text-caption text-ash mb-4",
                        children: "Trigger",
                      }),
                      g.jsx("h2", {
                        "code-path": "src/pages/AutomationsPage.tsx:205:15",
                        className:
                          "text-3xl font-serif font-medium text-void mb-10",
                        children: "Qué dispara la automatización?",
                      }),
                    ],
                  }),
                  g.jsx("div", {
                    "code-path": "src/pages/AutomationsPage.tsx:207:13",
                    className: "grid grid-cols-1 sm:grid-cols-3 gap-5",
                    children: [
                      {
                        icon: I1,
                        title: "Formulario",
                        desc: "Alguien llena un formulario en tu página.",
                      },
                      {
                        icon: R_,
                        title: "Email",
                        desc: "Llega un correo con datos o una petición.",
                      },
                      {
                        icon: A5,
                        title: "WhatsApp",
                        desc: "Un cliente manda un mensaje o responde una encuesta.",
                      },
                    ].map((n, a) =>
                      g.jsx(
                        pn,
                        {
                          "code-path": "src/pages/AutomationsPage.tsx:213:17",
                          delay: a * 0.1,
                          children: g.jsxs("div", {
                            "code-path": "src/pages/AutomationsPage.tsx:214:19",
                            className:
                              "group bg-white rounded-2xl p-7 shadow-card hover:shadow-xl transition-all duration-500 border border-sand/50 text-center",
                            children: [
                              g.jsx("div", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:215:21",
                                className:
                                  "w-14 h-14 rounded-xl bg-obsidian group-hover:bg-amber flex items-center justify-center mx-auto mb-5 transition-colors duration-300",
                                children: g.jsx(n.icon, {
                                  "code-path":
                                    "src/pages/AutomationsPage.tsx:216:23",
                                  className:
                                    "w-7 h-7 text-alabaster group-hover:text-void transition-colors duration-300",
                                }),
                              }),
                              g.jsx("h3", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:218:21",
                                className:
                                  "text-lg font-serif font-medium text-void mb-2",
                                children: n.title,
                              }),
                              g.jsx("p", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:219:21",
                                className:
                                  "text-charcoal text-sm font-sans font-light leading-relaxed",
                                children: n.desc,
                              }),
                            ],
                          }),
                        },
                        n.title,
                      ),
                    ),
                  }),
                ],
              }),
            }),
            g.jsx("section", {
              "code-path": "src/pages/AutomationsPage.tsx:228:9",
              className: "py-24 md:py-36",
              children: g.jsxs("div", {
                "code-path": "src/pages/AutomationsPage.tsx:229:11",
                className: "max-w-6xl mx-auto px-6 lg:px-8",
                children: [
                  g.jsxs(pn, {
                    "code-path": "src/pages/AutomationsPage.tsx:230:13",
                    children: [
                      g.jsx("p", {
                        "code-path": "src/pages/AutomationsPage.tsx:231:15",
                        className: "text-caption text-ash mb-4",
                        children: "Capacidades",
                      }),
                      g.jsx("h2", {
                        "code-path": "src/pages/AutomationsPage.tsx:232:15",
                        className:
                          "text-3xl md:text-4xl font-serif font-medium text-void mb-6",
                        children: "Qué incluye?",
                      }),
                    ],
                  }),
                  g.jsx("div", {
                    "code-path": "src/pages/AutomationsPage.tsx:234:13",
                    className: "grid grid-cols-1 md:grid-cols-2 gap-5",
                    children: GR.map((n, a) =>
                      g.jsx(
                        pn,
                        {
                          "code-path": "src/pages/AutomationsPage.tsx:236:17",
                          delay: a * 0.08,
                          children: g.jsxs("div", {
                            "code-path": "src/pages/AutomationsPage.tsx:237:19",
                            className:
                              "group bg-white rounded-2xl p-7 shadow-card hover:shadow-xl transition-all duration-500 border border-sand/50 h-full",
                            children: [
                              g.jsx("div", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:238:21",
                                className:
                                  "w-12 h-12 rounded-xl bg-obsidian group-hover:bg-amber flex items-center justify-center mb-5 transition-colors duration-300",
                                children: g.jsx(n.icon, {
                                  "code-path":
                                    "src/pages/AutomationsPage.tsx:239:23",
                                  className:
                                    "w-6 h-6 text-alabaster group-hover:text-void transition-colors duration-300",
                                }),
                              }),
                              g.jsx("h3", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:241:21",
                                className:
                                  "text-lg font-serif font-medium text-void mb-2",
                                children: n.title,
                              }),
                              g.jsx("p", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:242:21",
                                className:
                                  "text-charcoal font-sans font-light text-sm leading-relaxed",
                                children: n.desc,
                              }),
                            ],
                          }),
                        },
                        n.title,
                      ),
                    ),
                  }),
                ],
              }),
            }),
            g.jsx("section", {
              "code-path": "src/pages/AutomationsPage.tsx:251:9",
              id: "como-funciona",
              className: "py-24 md:py-36 bg-sand/30",
              children: g.jsxs("div", {
                "code-path": "src/pages/AutomationsPage.tsx:252:11",
                className: "max-w-5xl mx-auto px-6 lg:px-8",
                children: [
                  g.jsxs(pn, {
                    "code-path": "src/pages/AutomationsPage.tsx:253:13",
                    children: [
                      g.jsx("p", {
                        "code-path": "src/pages/AutomationsPage.tsx:254:15",
                        className: "text-caption text-ash mb-4",
                        children: "Proceso",
                      }),
                      g.jsx("h2", {
                        "code-path": "src/pages/AutomationsPage.tsx:255:15",
                        className:
                          "text-3xl md:text-4xl font-serif font-medium text-void mb-16",
                        children: "4 pasos para automatizar",
                      }),
                    ],
                  }),
                  g.jsx("div", {
                    "code-path": "src/pages/AutomationsPage.tsx:257:13",
                    className: "space-y-5",
                    children: XR.map((n, a) =>
                      g.jsx(
                        pn,
                        {
                          "code-path": "src/pages/AutomationsPage.tsx:259:17",
                          delay: a * 0.08,
                          children: g.jsxs("div", {
                            "code-path": "src/pages/AutomationsPage.tsx:260:19",
                            className: "group flex gap-5 md:gap-8 items-start",
                            children: [
                              g.jsx("div", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:261:21",
                                className:
                                  "flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white shadow-card flex items-center justify-center group-hover:bg-amber group-hover:shadow-xl transition-all duration-500",
                                children: g.jsx("span", {
                                  "code-path":
                                    "src/pages/AutomationsPage.tsx:262:23",
                                  className:
                                    "text-2xl md:text-3xl font-bold text-amber group-hover:text-void font-serif transition-colors duration-300",
                                  children: n.n,
                                }),
                              }),
                              g.jsxs("div", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:264:21",
                                className:
                                  "flex-1 bg-white rounded-2xl p-6 md:p-7 shadow-card group-hover:shadow-xl transition-all duration-500",
                                children: [
                                  g.jsxs("div", {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:265:23",
                                    className:
                                      "flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-2",
                                    children: [
                                      g.jsx("h3", {
                                        "code-path":
                                          "src/pages/AutomationsPage.tsx:266:25",
                                        className:
                                          "text-xl md:text-2xl font-serif font-medium text-void",
                                        children: n.title,
                                      }),
                                      g.jsx("span", {
                                        "code-path":
                                          "src/pages/AutomationsPage.tsx:267:25",
                                        className:
                                          "text-charcoal font-sans font-light text-sm",
                                        children: n.sub,
                                      }),
                                    ],
                                  }),
                                  g.jsx("p", {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:269:23",
                                    className:
                                      "text-charcoal font-sans font-light text-sm mb-3",
                                    children: n.desc,
                                  }),
                                  g.jsx("div", {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:270:23",
                                    className: "flex flex-wrap gap-2",
                                    children: n.tags.map((s) =>
                                      g.jsx(
                                        "span",
                                        {
                                          "code-path":
                                            "src/pages/AutomationsPage.tsx:271:42",
                                          className:
                                            "text-xs bg-sand/60 text-ash px-3 py-1.5 rounded-lg",
                                          children: s,
                                        },
                                        s,
                                      ),
                                    ),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        },
                        n.n,
                      ),
                    ),
                  }),
                ],
              }),
            }),
            g.jsx("section", {
              "code-path": "src/pages/AutomationsPage.tsx:282:9",
              id: "ejemplo",
              className: "py-24 md:py-36 bg-void overflow-hidden",
              children: g.jsx("div", {
                "code-path": "src/pages/AutomationsPage.tsx:283:11",
                className: "max-w-5xl mx-auto px-6 lg:px-8",
                children: g.jsxs(pn, {
                  "code-path": "src/pages/AutomationsPage.tsx:284:13",
                  children: [
                    g.jsx("p", {
                      "code-path": "src/pages/AutomationsPage.tsx:285:15",
                      className: "text-caption text-amber mb-4",
                      children: "Ejemplo real",
                    }),
                    g.jsx("h2", {
                      "code-path": "src/pages/AutomationsPage.tsx:286:15",
                      className: "text-display-l text-alabaster mb-6",
                      children: "Encuesta de satisfacción",
                    }),
                    g.jsx("p", {
                      "code-path": "src/pages/AutomationsPage.tsx:287:15",
                      className:
                        "text-ash text-lg font-sans font-light max-w-2xl",
                      children:
                        "Un restaurante automatiza la encuesta post-visita vía WhatsApp.",
                    }),
                  ],
                }),
              }),
            }),
            g.jsx("section", {
              "code-path": "src/pages/AutomationsPage.tsx:293:9",
              className: "py-20 md:py-28 bg-charcoal",
              children: g.jsxs("div", {
                "code-path": "src/pages/AutomationsPage.tsx:294:11",
                className: "max-w-5xl mx-auto px-6 lg:px-8",
                children: [
                  g.jsxs(pn, {
                    "code-path": "src/pages/AutomationsPage.tsx:295:13",
                    children: [
                      g.jsx("p", {
                        "code-path": "src/pages/AutomationsPage.tsx:296:15",
                        className: "text-caption text-amber mb-3",
                        children: "El proceso",
                      }),
                      g.jsx("h2", {
                        "code-path": "src/pages/AutomationsPage.tsx:297:15",
                        className:
                          "text-2xl md:text-3xl font-serif font-medium text-alabaster mb-14",
                        children: "Cómo funciona paso a paso",
                      }),
                    ],
                  }),
                  g.jsx("div", {
                    "code-path": "src/pages/AutomationsPage.tsx:299:13",
                    className: "space-y-5",
                    children: $R.map((n, a) =>
                      g.jsx(
                        pn,
                        {
                          "code-path": "src/pages/AutomationsPage.tsx:301:17",
                          delay: a * 0.06,
                          children: g.jsxs("div", {
                            "code-path": "src/pages/AutomationsPage.tsx:302:19",
                            className:
                              "group flex items-center gap-5 bg-void rounded-2xl p-6 hover:bg-void/80 transition-all duration-300 border border-charcoal",
                            children: [
                              g.jsx("div", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:303:21",
                                className:
                                  "flex-shrink-0 w-12 h-12 rounded-xl bg-amber/10 group-hover:bg-amber/20 flex items-center justify-center transition-colors",
                                children: g.jsx(n.icon, {
                                  "code-path":
                                    "src/pages/AutomationsPage.tsx:304:23",
                                  className: "w-5 h-5 text-amber",
                                }),
                              }),
                              g.jsxs("div", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:306:21",
                                className: "flex-1",
                                children: [
                                  g.jsxs("div", {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:307:23",
                                    className: "flex items-center gap-3",
                                    children: [
                                      g.jsxs("span", {
                                        "code-path":
                                          "src/pages/AutomationsPage.tsx:308:25",
                                        className:
                                          "text-caption text-amber text-xs",
                                        children: ["Paso ", n.n],
                                      }),
                                      g.jsx("h3", {
                                        "code-path":
                                          "src/pages/AutomationsPage.tsx:309:25",
                                        className:
                                          "text-alabaster font-medium text-lg",
                                        children: n.title,
                                      }),
                                    ],
                                  }),
                                  g.jsx("p", {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:311:23",
                                    className:
                                      "text-ash text-sm font-sans font-light mt-1",
                                    children: n.desc,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        },
                        n.n,
                      ),
                    ),
                  }),
                ],
              }),
            }),
            g.jsx("section", {
              "code-path": "src/pages/AutomationsPage.tsx:321:9",
              className: "py-20 md:py-28 bg-void",
              children: g.jsxs("div", {
                "code-path": "src/pages/AutomationsPage.tsx:322:11",
                className: "max-w-5xl mx-auto px-6 lg:px-8",
                children: [
                  g.jsxs(pn, {
                    "code-path": "src/pages/AutomationsPage.tsx:323:13",
                    children: [
                      g.jsx("p", {
                        "code-path": "src/pages/AutomationsPage.tsx:324:15",
                        className: "text-caption text-amber mb-3",
                        children: "Comparativa",
                      }),
                      g.jsx("h2", {
                        "code-path": "src/pages/AutomationsPage.tsx:325:15",
                        className:
                          "text-2xl md:text-3xl font-serif font-medium text-alabaster mb-14",
                        children: "La diferencia que hace",
                      }),
                    ],
                  }),
                  g.jsx(pn, {
                    "code-path": "src/pages/AutomationsPage.tsx:327:13",
                    delay: 0.1,
                    children: g.jsxs("div", {
                      "code-path": "src/pages/AutomationsPage.tsx:328:15",
                      className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                      children: [
                        g.jsxs("div", {
                          "code-path": "src/pages/AutomationsPage.tsx:329:17",
                          className:
                            "bg-charcoal rounded-2xl p-8 border border-red-400/10",
                          children: [
                            g.jsxs("h3", {
                              "code-path":
                                "src/pages/AutomationsPage.tsx:330:19",
                              className:
                                "text-alabaster font-serif font-medium mb-6 flex items-center gap-3 text-lg",
                              children: [
                                g.jsx("span", {
                                  "code-path":
                                    "src/pages/AutomationsPage.tsx:331:21",
                                  className:
                                    "w-9 h-9 rounded-lg bg-red-400/10 flex items-center justify-center",
                                  children: g.jsx("span", {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:331:105",
                                    className: "text-red-400 font-bold",
                                    children: "✕",
                                  }),
                                }),
                                "Sin automatización",
                              ],
                            }),
                            g.jsx("ul", {
                              "code-path":
                                "src/pages/AutomationsPage.tsx:334:19",
                              className: "space-y-4",
                              children: FR.map((n) =>
                                g.jsxs(
                                  "li",
                                  {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:334:63",
                                    className:
                                      "text-ash text-sm font-sans font-light flex gap-3",
                                    children: [
                                      g.jsx("span", {
                                        "code-path":
                                          "src/pages/AutomationsPage.tsx:334:136",
                                        className: "text-red-400/40 mt-0.5",
                                        children: "•",
                                      }),
                                      n,
                                    ],
                                  },
                                  n,
                                ),
                              ),
                            }),
                          ],
                        }),
                        g.jsxs("div", {
                          "code-path": "src/pages/AutomationsPage.tsx:336:17",
                          className:
                            "bg-charcoal rounded-2xl p-8 border border-amber/15",
                          children: [
                            g.jsxs("h3", {
                              "code-path":
                                "src/pages/AutomationsPage.tsx:337:19",
                              className:
                                "text-alabaster font-serif font-medium mb-6 flex items-center gap-3 text-lg",
                              children: [
                                g.jsx("span", {
                                  "code-path":
                                    "src/pages/AutomationsPage.tsx:338:21",
                                  className:
                                    "w-9 h-9 rounded-lg bg-amber/10 flex items-center justify-center",
                                  children: g.jsx(J1, {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:338:103",
                                    className: "w-4 h-4 text-amber",
                                  }),
                                }),
                                "Con automatización",
                              ],
                            }),
                            g.jsx("ul", {
                              "code-path":
                                "src/pages/AutomationsPage.tsx:341:19",
                              className: "space-y-4",
                              children: ZR.map((n) =>
                                g.jsxs(
                                  "li",
                                  {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:341:63",
                                    className:
                                      "text-ash text-sm font-sans font-light flex gap-3",
                                    children: [
                                      g.jsx(J1, {
                                        "code-path":
                                          "src/pages/AutomationsPage.tsx:341:136",
                                        className:
                                          "w-4 h-4 text-amber mt-0.5 flex-shrink-0",
                                      }),
                                      n,
                                    ],
                                  },
                                  n,
                                ),
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            }),
            g.jsx("section", {
              "code-path": "src/pages/AutomationsPage.tsx:349:9",
              className: "py-20 md:py-28 bg-charcoal",
              children: g.jsxs("div", {
                "code-path": "src/pages/AutomationsPage.tsx:350:11",
                className: "max-w-5xl mx-auto px-6 lg:px-8",
                children: [
                  g.jsxs(pn, {
                    "code-path": "src/pages/AutomationsPage.tsx:351:13",
                    children: [
                      g.jsx("p", {
                        "code-path": "src/pages/AutomationsPage.tsx:352:15",
                        className: "text-caption text-amber mb-3",
                        children: "Visualización",
                      }),
                      g.jsx("h2", {
                        "code-path": "src/pages/AutomationsPage.tsx:353:15",
                        className:
                          "text-2xl md:text-3xl font-serif font-medium text-alabaster mb-10",
                        children: "El flujo completo",
                      }),
                    ],
                  }),
                  g.jsx(pn, {
                    "code-path": "src/pages/AutomationsPage.tsx:355:13",
                    delay: 0.1,
                    children: g.jsx("div", {
                      "code-path": "src/pages/AutomationsPage.tsx:356:15",
                      className:
                        "bg-void rounded-2xl p-8 border border-charcoal",
                      children: g.jsx("div", {
                        "code-path": "src/pages/AutomationsPage.tsx:357:17",
                        className: "flex flex-wrap items-center gap-3",
                        children: [
                          "Cliente come",
                          "WhatsApp",
                          "Encuesta",
                          "Bot registra",
                          "Evalúa",
                          "Notifica",
                          "Dashboard",
                        ].map((n, a, s) =>
                          g.jsxs(
                            "div",
                            {
                              "code-path":
                                "src/pages/AutomationsPage.tsx:359:21",
                              className: "flex items-center gap-3",
                              children: [
                                g.jsx("span", {
                                  "code-path":
                                    "src/pages/AutomationsPage.tsx:360:23",
                                  className: `px-4 py-2.5 rounded-lg text-sm font-sans ${a === 0 || a === s.length - 1 ? "bg-amber text-void font-medium" : "bg-charcoal text-alabaster border border-charcoal"}`,
                                  children: n,
                                }),
                                a < s.length - 1 &&
                                  g.jsx(Yd, {
                                    "code-path":
                                      "src/pages/AutomationsPage.tsx:361:46",
                                    className: "w-5 h-5 text-ash",
                                  }),
                              ],
                            },
                            n,
                          ),
                        ),
                      }),
                    }),
                  }),
                ],
              }),
            }),
            g.jsx("section", {
              "code-path": "src/pages/AutomationsPage.tsx:371:9",
              className: "py-24 md:py-36 bg-void",
              children: g.jsx("div", {
                "code-path": "src/pages/AutomationsPage.tsx:372:11",
                className: "max-w-3xl mx-auto px-6 lg:px-8 text-center",
                children: g.jsxs(pn, {
                  "code-path": "src/pages/AutomationsPage.tsx:373:13",
                  children: [
                    g.jsx("p", {
                      "code-path": "src/pages/AutomationsPage.tsx:374:15",
                      className: "text-caption text-amber mb-4",
                      children: "Experimenta",
                    }),
                    g.jsx("h2", {
                      "code-path": "src/pages/AutomationsPage.tsx:375:15",
                      className:
                        "text-3xl md:text-4xl font-serif font-medium text-alabaster mb-5",
                      children: "Prueba la encuesta",
                    }),
                    g.jsx("p", {
                      "code-path": "src/pages/AutomationsPage.tsx:376:15",
                      className: "text-ash text-lg font-sans font-light mb-4",
                      children:
                        "Abre la encuesta y experimenta cómo un cliente califica su experiencia.",
                    }),
                    g.jsx("p", {
                      "code-path": "src/pages/AutomationsPage.tsx:377:15",
                      className:
                        "text-ash/50 font-sans font-light text-sm mb-10 max-w-md mx-auto",
                      children:
                        "Se puede configurar para distintos destinatarios: dueños, gerentes, socios, responsables de cada sucursal.",
                    }),
                    g.jsx(YR, {
                      "code-path": "src/pages/AutomationsPage.tsx:378:15",
                    }),
                  ],
                }),
              }),
            }),
            g.jsx("section", {
              "code-path": "src/pages/AutomationsPage.tsx:384:9",
              className: "py-24 md:py-36",
              children: g.jsxs("div", {
                "code-path": "src/pages/AutomationsPage.tsx:385:11",
                className: "max-w-6xl mx-auto px-6 lg:px-8",
                children: [
                  g.jsxs(pn, {
                    "code-path": "src/pages/AutomationsPage.tsx:386:13",
                    children: [
                      g.jsx("p", {
                        "code-path": "src/pages/AutomationsPage.tsx:387:15",
                        className: "text-caption text-ash mb-4",
                        children: "Más allá de la encuesta",
                      }),
                      g.jsx("h2", {
                        "code-path": "src/pages/AutomationsPage.tsx:388:15",
                        className:
                          "text-3xl md:text-4xl font-serif font-medium text-void mb-6",
                        children:
                          "La encuesta es solo una de muchas posibilidades",
                      }),
                      g.jsx("p", {
                        "code-path": "src/pages/AutomationsPage.tsx:391:15",
                        className:
                          "text-charcoal text-lg font-sans font-light leading-relaxed mb-14 max-w-2xl",
                        children:
                          "Cada negocio tiene tareas repetitivas que se pueden automatizar. La encuesta del restaurante es solo un ejemplo. Aquí hay más:",
                      }),
                    ],
                  }),
                  g.jsx("div", {
                    "code-path": "src/pages/AutomationsPage.tsx:395:13",
                    className:
                      "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
                    children: KR.map((n, a) =>
                      g.jsx(
                        pn,
                        {
                          "code-path": "src/pages/AutomationsPage.tsx:397:17",
                          delay: a * 0.06,
                          children: g.jsxs("div", {
                            "code-path": "src/pages/AutomationsPage.tsx:398:19",
                            className:
                              "group bg-white rounded-2xl p-7 shadow-card hover:shadow-xl transition-all duration-500 border border-sand/50 h-full",
                            children: [
                              g.jsx("div", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:399:21",
                                className:
                                  "w-12 h-12 rounded-xl bg-obsidian group-hover:bg-amber flex items-center justify-center mb-5 transition-colors duration-300",
                                children: g.jsx(n.icon, {
                                  "code-path":
                                    "src/pages/AutomationsPage.tsx:400:23",
                                  className:
                                    "w-6 h-6 text-alabaster group-hover:text-void transition-colors duration-300",
                                }),
                              }),
                              g.jsx("h3", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:402:21",
                                className:
                                  "text-lg font-serif font-medium text-void mb-2",
                                children: n.title,
                              }),
                              g.jsx("p", {
                                "code-path":
                                  "src/pages/AutomationsPage.tsx:403:21",
                                className:
                                  "text-charcoal font-sans font-light text-sm leading-relaxed",
                                children: n.desc,
                              }),
                            ],
                          }),
                        },
                        n.title,
                      ),
                    ),
                  }),
                ],
              }),
            }),
            g.jsx("section", {
              "code-path": "src/pages/AutomationsPage.tsx:412:9",
              className: "py-24 md:py-36 bg-void",
              children: g.jsx("div", {
                "code-path": "src/pages/AutomationsPage.tsx:413:11",
                className: "max-w-4xl mx-auto px-6 lg:px-8 text-center",
                children: g.jsxs(pn, {
                  "code-path": "src/pages/AutomationsPage.tsx:414:13",
                  children: [
                    g.jsx("h2", {
                      "code-path": "src/pages/AutomationsPage.tsx:415:15",
                      className: "text-display-l text-alabaster mb-6",
                      children: "Automatiza tu negocio hoy",
                    }),
                    g.jsx("p", {
                      "code-path": "src/pages/AutomationsPage.tsx:416:15",
                      className:
                        "text-ash text-lg font-sans font-light mb-10 max-w-xl mx-auto",
                      children:
                        "Desde encuestas hasta flujos completos de ventas y operación.",
                    }),
                    g.jsx("a", {
                      "code-path": "src/pages/AutomationsPage.tsx:417:15",
                      href: "https://calendly.com/alma_dev/30min",
                      target: "_blank",
                      rel: "noreferrer",
                      className:
                        "inline-flex items-center px-10 py-5 bg-amber text-void font-medium rounded-xl hover:bg-alabaster transition-colors duration-300 text-lg",
                      children: "Agendar consultoría gratis",
                    }),
                  ],
                }),
              }),
            }),
          ],
        }),
        g.jsx(_c, { "code-path": "src/pages/AutomationsPage.tsx:424:7" }),
      ],
    })
  );
}

export { JR, Y2 };
