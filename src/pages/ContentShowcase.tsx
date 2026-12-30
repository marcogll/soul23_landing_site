// Recovered from the published static build of soul23.mx
import { C, g } from "../vendor/aliases";
import { Sc } from "../lib/seo";
import { LT } from "./Home";
import { bc } from "../components/Navigation";
import { b4, g4, v4, x4, y4 } from "../components/ui/carousel";
import { A_, B5, D5, a5, iT, oT } from "../vendor/lucide";
import { _c } from "../components/Footer";

const Ju = [
  {
    src: "/videos/this_is_vanity.mp4",
    title: "This is Vanity",
    description:
      "Pieza de marca para presentar la experiencia, ambiente y estilo visual de Vanity.",
  },
  {
    src: "/videos/academy_1.mp4",
    title: "Vanity Academy",
    description:
      "Contenido educativo y comercial para impulsar la venta de cursos y formación.",
  },
  {
    src: "/videos/video_reclutamiento.mp4",
    title: "Reclutamiento",
    description:
      "Video orientado a atraer talento y comunicar cultura, beneficios y oportunidad de crecimiento.",
  },
  {
    src: "/videos/microb.mp4",
    title: "Microblading",
    description:
      "Clip de servicio optimizado para mostrar resultados, técnica y confianza visual.",
  },
  {
    src: "/videos/dia_muertos_3.mp4",
    title: "Campaña Día de Muertos",
    description:
      "Contenido de temporada para redes, campañas y comunicación promocional.",
  },
  {
    src: "/videos/emabarazo-renbder_updt.mp4",
    title: "Campaña especializada",
    description:
      "Pieza audiovisual para comunicar un servicio específico con enfoque comercial.",
  },
];
function _4() {
  const [r, n] = C.useState(),
    [a, s] = C.useState(0),
    [o, c] = C.useState(0),
    [u, d] = C.useState(!0),
    [p, m] = C.useState(() => Ju.map(() => 0)),
    x = C.useRef([]);
  (C.useEffect(() => {
    if (!r) return;
    const b = () => {
      const w = r.selectedScrollSnap();
      (s(w),
        x.current.forEach((T, j) => {
          !T || j === w || (T.pause(), T.removeAttribute("src"), T.load());
        }),
        c(w));
    };
    return (
      b(),
      r.on("select", b),
      r.on("reInit", b),
      () => {
        (r.off("select", b), r.off("reInit", b));
      }
    );
  }, [r]),
    C.useEffect(() => {
      const b = window.requestAnimationFrame(() => {
        const w = x.current[a];
        w &&
          ((w.muted = !0),
          w
            .play()
            .then(() => c(a))
            .catch(() => c(null)));
      });
      return () => window.cancelAnimationFrame(b);
    }, [a]));
  const v = async (b) => {
      const w = x.current[b];
      if (w) {
        if (o === b) {
          (w.pause(), c(null));
          return;
        }
        (x.current.forEach((T, j) => {
          T && j !== b && T.pause();
        }),
          (w.muted = u),
          await w.play(),
          c(b));
      }
    },
    _ = () => {
      const b = !u;
      (d(b),
        x.current.forEach((w) => {
          w && (w.muted = b);
        }));
    },
    S = (b) => {
      const w = x.current[b];
      !w ||
        !w.duration ||
        m((T) => {
          const j = [...T];
          return ((j[b] = (w.currentTime / w.duration) * 100), j);
        });
    },
    E = (b, w) => {
      const T = x.current[b];
      !T || !T.duration || (T.currentTime = (w / 100) * T.duration);
    };
  return g.jsxs("div", {
    "code-path": "src/pages/ContentShowcase.tsx:141:5",
    className: "min-h-screen bg-alabaster",
    children: [
      g.jsx(Sc, {
        "code-path": "src/pages/ContentShowcase.tsx:142:7",
        title:
          "Contenido audiovisual para marca, campañas y conversión — soul:23",
        description:
          "Videos y contenido audiovisual para sitios web, redes sociales, reclutamiento, cursos, campañas comerciales y comunicación de marca.",
        path: "/contenido",
        image: "https://soul23.mx/images/content/social-card.jpg",
        imageAlt: "Muestras de contenido audiovisual creado por soul:23",
        schema: LT,
      }),
      g.jsx(bc, {
        "code-path": "src/pages/ContentShowcase.tsx:150:7",
        showInlineLinks: !1,
      }),
      g.jsxs("main", {
        "code-path": "src/pages/ContentShowcase.tsx:152:7",
        children: [
          g.jsx("section", {
            "code-path": "src/pages/ContentShowcase.tsx:153:9",
            className: "bg-void pt-32 pb-16 md:pt-40 md:pb-24",
            children: g.jsx("div", {
              "code-path": "src/pages/ContentShowcase.tsx:154:11",
              className: "max-w-6xl mx-auto px-6 lg:px-8",
              children: g.jsxs("div", {
                "code-path": "src/pages/ContentShowcase.tsx:155:13",
                className: "max-w-3xl",
                children: [
                  g.jsx("p", {
                    "code-path": "src/pages/ContentShowcase.tsx:156:15",
                    className: "text-caption text-amber mb-4",
                    children: "Samples de video",
                  }),
                  g.jsx("h1", {
                    "code-path": "src/pages/ContentShowcase.tsx:157:15",
                    className: "text-display-l text-alabaster mb-6",
                    children:
                      "Contenido audiovisual creado para marca, campañas y conversión.",
                  }),
                  g.jsx("p", {
                    "code-path": "src/pages/ContentShowcase.tsx:160:15",
                    className:
                      "text-ash text-lg leading-relaxed font-sans font-light",
                    children:
                      "Una selección de videos propios para sitio web, redes sociales, reclutamiento, cursos y campañas comerciales.",
                  }),
                ],
              }),
            }),
          }),
          g.jsx("section", {
            "code-path": "src/pages/ContentShowcase.tsx:167:9",
            className: "py-16 md:py-24",
            children: g.jsxs("div", {
              "code-path": "src/pages/ContentShowcase.tsx:168:11",
              className: "max-w-6xl mx-auto px-6 lg:px-8",
              children: [
                g.jsxs(g4, {
                  "code-path": "src/pages/ContentShowcase.tsx:169:13",
                  setApi: n,
                  opts: { align: "center", loop: !0 },
                  className: "relative",
                  children: [
                    g.jsx(x4, {
                      "code-path": "src/pages/ContentShowcase.tsx:170:15",
                      children: Ju.map((b, w) =>
                        g.jsx(
                          v4,
                          {
                            "code-path": "src/pages/ContentShowcase.tsx:172:19",
                            className: "md:basis-[72%] lg:basis-[58%]",
                            children: g.jsxs("article", {
                              "code-path":
                                "src/pages/ContentShowcase.tsx:173:21",
                              className:
                                "bg-white rounded-lg overflow-hidden shadow-card",
                              children: [
                                g.jsxs("div", {
                                  "code-path":
                                    "src/pages/ContentShowcase.tsx:174:23",
                                  className: "relative bg-void",
                                  children: [
                                    g.jsx("div", {
                                      "code-path":
                                        "src/pages/ContentShowcase.tsx:175:25",
                                      className: "aspect-[9/16] max-h-[72vh]",
                                      children: g.jsx("video", {
                                        "code-path":
                                          "src/pages/ContentShowcase.tsx:176:27",
                                        ref: (T) => {
                                          x.current[w] = T;
                                        },
                                        className: "w-full h-full object-cover",
                                        "aria-label": `${b.title}: ${b.description}`,
                                        autoPlay: a === w,
                                        muted: u,
                                        playsInline: !0,
                                        preload: a === w ? "auto" : "none",
                                        onTimeUpdate: () => S(w),
                                        onEnded: () => c(null),
                                        src: a === w ? b.src : void 0,
                                      }),
                                    }),
                                    g.jsx("div", {
                                      "code-path":
                                        "src/pages/ContentShowcase.tsx:190:25",
                                      className:
                                        "absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-void/85 via-void/45 to-transparent",
                                      children: g.jsxs("div", {
                                        "code-path":
                                          "src/pages/ContentShowcase.tsx:191:27",
                                        className: "flex items-center gap-3",
                                        children: [
                                          g.jsx("button", {
                                            "code-path":
                                              "src/pages/ContentShowcase.tsx:192:29",
                                            type: "button",
                                            onClick: () => {
                                              v(w);
                                            },
                                            className:
                                              "w-11 h-11 rounded-full bg-alabaster text-void flex items-center justify-center hover:bg-amber transition-colors",
                                            "aria-label":
                                              o === w
                                                ? "Pausar video"
                                                : "Reproducir video",
                                            children:
                                              o === w
                                                ? g.jsx(D5, {
                                                    "code-path":
                                                      "src/pages/ContentShowcase.tsx:198:57",
                                                    className: "w-5 h-5",
                                                  })
                                                : g.jsx(B5, {
                                                    "code-path":
                                                      "src/pages/ContentShowcase.tsx:198:89",
                                                    className: "w-5 h-5 ml-0.5",
                                                  }),
                                          }),
                                          g.jsx("input", {
                                            "code-path":
                                              "src/pages/ContentShowcase.tsx:201:29",
                                            type: "range",
                                            min: "0",
                                            max: "100",
                                            value: p[w],
                                            onChange: (T) =>
                                              E(w, Number(T.target.value)),
                                            className:
                                              "h-1.5 flex-1 accent-amber cursor-pointer",
                                            "aria-label": "Progreso del video",
                                          }),
                                          g.jsx("button", {
                                            "code-path":
                                              "src/pages/ContentShowcase.tsx:211:29",
                                            type: "button",
                                            onClick: _,
                                            className:
                                              "w-11 h-11 rounded-full border border-alabaster/30 text-alabaster flex items-center justify-center hover:border-amber hover:text-amber transition-colors",
                                            "aria-label": u
                                              ? "Activar sonido"
                                              : "Silenciar video",
                                            children: u
                                              ? g.jsx(oT, {
                                                  "code-path":
                                                    "src/pages/ContentShowcase.tsx:217:40",
                                                  className: "w-5 h-5",
                                                })
                                              : g.jsx(iT, {
                                                  "code-path":
                                                    "src/pages/ContentShowcase.tsx:217:74",
                                                  className: "w-5 h-5",
                                                }),
                                          }),
                                        ],
                                      }),
                                    }),
                                  ],
                                }),
                                g.jsxs("div", {
                                  "code-path":
                                    "src/pages/ContentShowcase.tsx:223:23",
                                  className: "p-6",
                                  children: [
                                    g.jsxs("div", {
                                      "code-path":
                                        "src/pages/ContentShowcase.tsx:224:25",
                                      className:
                                        "flex items-start justify-between gap-4 mb-3",
                                      children: [
                                        g.jsx("h2", {
                                          "code-path":
                                            "src/pages/ContentShowcase.tsx:225:27",
                                          className:
                                            "text-2xl font-serif font-medium text-void",
                                          children: b.title,
                                        }),
                                        g.jsxs("span", {
                                          "code-path":
                                            "src/pages/ContentShowcase.tsx:228:27",
                                          className:
                                            "text-mono-m text-xs text-ash",
                                          children: [w + 1, "/", Ju.length],
                                        }),
                                      ],
                                    }),
                                    g.jsx("p", {
                                      "code-path":
                                        "src/pages/ContentShowcase.tsx:232:25",
                                      className:
                                        "text-charcoal text-sm leading-relaxed font-sans font-light",
                                      children: b.description,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          },
                          b.src,
                        ),
                      ),
                    }),
                    g.jsx(y4, {
                      "code-path": "src/pages/ContentShowcase.tsx:241:15",
                      className:
                        "left-2 md:-left-5 bg-white/95 border-sand text-void hover:bg-amber hover:text-void",
                      children: g.jsx(a5, {
                        "code-path": "src/pages/ContentShowcase.tsx:242:17",
                        className: "w-5 h-5",
                      }),
                    }),
                    g.jsx(b4, {
                      "code-path": "src/pages/ContentShowcase.tsx:244:15",
                      className:
                        "right-2 md:-right-5 bg-white/95 border-sand text-void hover:bg-amber hover:text-void",
                      children: g.jsx(A_, {
                        "code-path": "src/pages/ContentShowcase.tsx:245:17",
                        className: "w-5 h-5",
                      }),
                    }),
                  ],
                }),
                g.jsx("div", {
                  "code-path": "src/pages/ContentShowcase.tsx:249:13",
                  className: "mt-8 flex justify-center gap-2",
                  children: Ju.map((b, w) =>
                    g.jsx(
                      "button",
                      {
                        "code-path": "src/pages/ContentShowcase.tsx:251:17",
                        type: "button",
                        onClick: () => r?.scrollTo(w),
                        className: `h-2 rounded-full transition-all ${a === w ? "w-8 bg-amber" : "w-2 bg-ash/40 hover:bg-ash"}`,
                        "aria-label": `Ir al video ${w + 1}`,
                      },
                      b.src,
                    ),
                  ),
                }),
              ],
            }),
          }),
        ],
      }),
      g.jsx(_c, { "code-path": "src/pages/ContentShowcase.tsx:266:7" }),
    ],
  });
}
const S4 = [
  {
    title: "Identidad del responsable",
    body: "El responsable del tratamiento de los datos personales es soul:23, con domicilio en Saltillo, Coahuila, México, operando bajo la marca soul:23. Puedes contactarnos en hi@soul23.mx o por WhatsApp al +52 1 844 227 8408. Para temas de privacidad y datos personales, escribe a privacy@soul23.mx.",
  },
  {
    title: "¿Qué datos recopilamos?",
    items: [
      "Datos de contacto: nombre, correo electrónico, teléfono, nombre del negocio.",
      "Datos operativos: tipo de negocio, necesidades identificadas, descripción de la operación.",
      "Datos técnicos: dirección IP, tipo de navegador, dispositivo, cookies y datos de uso del sitio.",
      "Datos de comunicación: mensajes enviados a través de WhatsApp, email o el chatbot Talia.",
    ],
  },
  {
    title: "¿Con qué finalidad?",
    body: "Tus datos se utilizan para responder solicitudes de información y cotizaciones, prestar los servicios contratados, enviar comunicaciones relacionadas con el servicio, mejorar nuestros productos mediante análisis de uso y cumplir con obligaciones legales.",
  },
  {
    title: "Uso de cookies",
    body: "Utilizamos cookies y tecnologías similares para mejorar tu experiencia, analizar el tráfico y personalizar contenido. Puedes gestionar tus preferencias de cookies en cualquier momento desde la configuración de tu navegador.",
  },
  {
    title: "Compartición de datos",
    body: "No vendemos ni alquilamos tus datos personales. Solo compartimos información con proveedores de servicios esenciales, como hosting, analytics y comunicación, bajo acuerdos de confidencialidad y cuando es necesario para prestar el servicio. No compartimos datos con terceros salvo cuando la ley lo ordene expresamente mediante mandamiento judicial o requerimiento de autoridad competente.",
  },
  {
    title: "Datos de cuentas de Google e integraciones",
    items: [
      "Cuando autorizas una integración con servicios de Google (como Google Calendar, Gmail, Drive, Sheets, Analytics o Search Console), accedemos únicamente a los permisos (scopes) que apruebas explícitamente en la pantalla de consentimiento.",
      "Usamos estos datos exclusivamente para operar y mantener la función autorizada; no los vendemos, no los usamos para publicidad ni los compartimos con terceros ajenos a la prestación del servicio.",
      "Puedes revocar el acceso en cualquier momento desde la página de permisos de tu cuenta de Google (myaccount.google.com/permissions) o escribiendo a privacy@soul23.mx; al revocarlo eliminamos o desactivamos los tokens y datos asociados.",
    ],
  },
  {
    title: "Datos sintéticos en demos y materiales públicos",
    body: "La información que mostramos en demos, dashboards y casos de uso de nuestro sitio web ha sido alterada sintéticamente. No corresponde a datos reales de clientes ni de sus operaciones. Toda la data utilizada en materiales promocionales es generada con fines ilustrativos y de protección a la privacidad.",
  },
  {
    title: "Seguridad",
    body: "Implementamos medidas técnicas y organizativas apropiadas para proteger tus datos contra acceso no autorizado, pérdida, alteración o destrucción. Esto incluye encriptación, firewalls y acceso restringido al personal autorizado.",
  },
  {
    title: "Tus derechos ARCO",
    body: 'De acuerdo con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares, tienes derecho a acceder a tus datos personales, rectificar datos inexactos o incompletos, cancelar el tratamiento de tus datos y oponerte al uso de tus datos para fines específicos. Para ejercer estos derechos, envía un correo a privacy@soul23.mx con el asunto "Derechos ARCO".',
  },
  {
    title: "Conservación",
    body: "Conservamos tus datos personales durante el tiempo necesario para cumplir con las finalidades descritas y las obligaciones legales aplicables. Una vez finalizado este período, tus datos se eliminan de forma segura.",
  },
  {
    title: "Cambios a esta política",
    body: "Podemos actualizar esta política ocasionalmente. Te notificaremos de cambios significativos mediante el sitio web o por correo electrónico.",
  },
  {
    title: "Contacto",
    body: "Si tienes preguntas sobre esta política, contáctanos en privacy@soul23.mx.",
  },
];

export { S4, _4 };
