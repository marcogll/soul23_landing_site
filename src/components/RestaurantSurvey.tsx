// Recovered from the published static build of soul23.mx
import { C, g } from "../vendor/aliases";
import { D_, F5, I5, N_, Yd, uc } from "../vendor/lucide";
import { k2 } from "./ui/textarea";
import { SR } from "./ui/input";
import { Y2 } from "../pages/AutomationsPage";
import { Ey, Ny, Ty, _R } from "./ui/dialog";
import { Jl } from "./ui/button";
import { DR } from "./ui/progress";

const kR = [
    {
      id: "sucursal",
      question: "¿Qué sucursal visitaste?",
      description: "Selecciona la sucursal donde te atendimos.",
      type: "options",
      options: ["Sucursal Centro", "Sucursal Norte", "Sucursal Sur"],
      required: !0,
    },
    {
      id: "mesero_nombre",
      question: "¿Cuál es el nombre de tu mesero(a)?",
      description: "Selecciona el nombre o indica que no lo recuerdas.",
      type: "options",
      options: ["Carlos", "María", "Fernando", "Lucía", "Diego", "No recuerdo"],
      required: !0,
    },
    {
      id: "cordialidad",
      question: "¿El mesero se presentó y fue cordial al recibirte?",
      description: "Califica la amabilidad inicial.",
      type: "rating",
      labels: ["Deficiente", "Excelente"],
      required: !0,
    },
    {
      id: "conocimiento_menu",
      question: "¿El mesero conoció el menú y ofreció recomendaciones?",
      description: "Evalúa su dominio de los platillos.",
      type: "rating",
      labels: ["Deficiente", "Excelente"],
      required: !0,
    },
    {
      id: "precision_pedido",
      question: "¿Tus platillos se sirvieron como los ordenaste?",
      description: "Se respetaron modificaciones o peticiones especiales.",
      type: "rating",
      labels: ["Deficiente", "Excelente"],
      required: !0,
    },
    {
      id: "atencion_constante",
      question: "¿El mesero estuvo atento durante la comida?",
      description: "Relleno de bebidas, retiro de platos, atención constante.",
      type: "rating",
      labels: ["Deficiente", "Excelente"],
      required: !0,
    },
    {
      id: "cuenta",
      question: "¿El proceso de cobro fue ágil y amable?",
      description: "Velocidad y trato al finalizar tu visita.",
      type: "rating",
      labels: ["Deficiente", "Excelente"],
      required: !0,
    },
    {
      id: "tiempo_espera",
      question: "¿El tiempo de espera fue adecuado?",
      description: "Desde que ordenaste hasta que llegó tu comida.",
      type: "rating",
      labels: ["Muy lento", "Muy rápido"],
      required: !0,
    },
    {
      id: "calidad_comida",
      question: "¿Cómo calificas la calidad de tus alimentos?",
      description: "Sabor, temperatura y presentación.",
      type: "rating",
      labels: ["Deficiente", "Excelente"],
      required: !0,
    },
    {
      id: "personal_general",
      question: "¿El personal te hizo sentir bienvenido?",
      description: "Hostess, gerencia y personal de apoyo.",
      type: "rating",
      labels: ["Deficiente", "Excelente"],
      required: !0,
    },
    {
      id: "experiencia_global",
      question: "¿Cómo calificas tu experiencia global?",
      description: "Servicio, comida y ambiente general.",
      type: "rating",
      labels: ["Deficiente", "Excelente"],
      required: !0,
    },
    {
      id: "contacto",
      question: "¿Podemos contactarte si hay algún problema?",
      description:
        "Si tuviste una mala experiencia, nos encantaría poder resolverla.",
      type: "contact-permission",
      required: !0,
    },
  ],
  H2 = [
    {
      id: "nombre",
      question: "¿Cómo te llamas?",
      description: "Solo tu nombre.",
      type: "inline-text",
      placeholder: "Nombre",
      required: !1,
    },
    {
      id: "telefono",
      question: "¿Tu teléfono?",
      description: "Para poder comunicarnos contigo.",
      type: "inline-text",
      placeholder: "Teléfono",
      required: !1,
    },
    {
      id: "email",
      question: "¿Tu correo electrónico?",
      description: "Opcional. Te enviaremos una copia.",
      type: "email",
      placeholder: "correo@ejemplo.com",
      required: !1,
    },
  ];
function LR({ question: r, value: n, onSelect: a }) {
  const [s, o] = C.useState(null);
  return g.jsxs("div", {
    "code-path": "src/components/RestaurantSurvey.tsx:166:5",
    className: "flex flex-col items-center gap-4",
    children: [
      g.jsx("div", {
        "code-path": "src/components/RestaurantSurvey.tsx:167:7",
        className: "flex gap-2 md:gap-3",
        children: [1, 2, 3, 4, 5].map((c) => {
          const u = (s ?? n ?? 0) >= c,
            d = n === c;
          return g.jsx(
            "button",
            {
              "code-path": "src/components/RestaurantSurvey.tsx:172:13",
              onClick: () => a(c),
              onMouseEnter: () => o(c),
              onMouseLeave: () => o(null),
              className: `
                relative flex items-center justify-center
                w-14 h-14 md:w-16 md:h-16 rounded-xl
                transition-all duration-200 ease-out cursor-pointer
                ${d ? "bg-amber scale-110 shadow-lg shadow-amber/30" : u ? "bg-amber/20 scale-105" : "bg-sand/60 hover:bg-sand hover:scale-105"}
              `,
              "aria-label": `${c} de 5`,
              children: g.jsx(F5, {
                "code-path": "src/components/RestaurantSurvey.tsx:191:15",
                className: `w-6 h-6 md:w-7 md:h-7 transition-all duration-200 ${u ? "text-void fill-void" : "text-void/30"}`,
              }),
            },
            c,
          );
        }),
      }),
      g.jsx("div", {
        "code-path": "src/components/RestaurantSurvey.tsx:200:7",
        className: "flex gap-2 md:gap-3 -mt-1",
        children: [1, 2, 3, 4, 5].map((c) =>
          g.jsx(
            "span",
            {
              "code-path": "src/components/RestaurantSurvey.tsx:202:11",
              className: "w-14 md:w-16 text-center text-xs text-ash font-sans",
              children: c,
            },
            c,
          ),
        ),
      }),
      r.labels &&
        g.jsxs("div", {
          "code-path": "src/components/RestaurantSurvey.tsx:208:9",
          className: "flex justify-between w-full max-w-xs px-1",
          children: [
            g.jsx("span", {
              "code-path": "src/components/RestaurantSurvey.tsx:209:11",
              className: "text-xs text-ash font-sans",
              children: r.labels[0],
            }),
            g.jsx("span", {
              "code-path": "src/components/RestaurantSurvey.tsx:210:11",
              className: "text-xs text-ash font-sans",
              children: r.labels[1],
            }),
          ],
        }),
    ],
  });
}
function PR({ question: r, value: n, onSelect: a }) {
  return g.jsx("div", {
    "code-path": "src/components/RestaurantSurvey.tsx:228:5",
    className: "grid grid-cols-2 gap-2.5 w-full",
    children: r.options?.map((s) => {
      const o = s === "No recuerdo";
      return g.jsx(
        "button",
        {
          "code-path": "src/components/RestaurantSurvey.tsx:232:11",
          onClick: () => a(s),
          className: `
              px-4 py-3.5 rounded-xl text-left font-sans text-sm
              transition-all duration-200 ease-out border cursor-pointer
              ${o ? "col-span-2 border-dashed border-ash/40 text-center justify-center flex" : ""}
              ${n === s ? "bg-amber text-void border-amber shadow-lg shadow-amber/20 font-medium" : o ? "bg-sand/30 border-ash/30 hover:border-amber/50 hover:bg-sand/60 text-ash hover:text-void" : "bg-white border-sand hover:border-amber/50 hover:bg-sand/30 text-void"}
            `,
          children: g.jsxs("div", {
            "code-path": "src/components/RestaurantSurvey.tsx:252:13",
            className: "flex items-center justify-between",
            children: [
              g.jsx("span", {
                "code-path": "src/components/RestaurantSurvey.tsx:253:15",
                children: s,
              }),
              n === s &&
                g.jsx(uc, {
                  "code-path": "src/components/RestaurantSurvey.tsx:255:17",
                  className: "w-4 h-4 text-void flex-shrink-0",
                }),
            ],
          }),
        },
        s,
      );
    }),
  });
}
function UR({ value: r, onSelect: n }) {
  return g.jsxs("div", {
    "code-path": "src/components/RestaurantSurvey.tsx:274:5",
    className: "flex gap-3 w-full",
    children: [
      g.jsx("button", {
        "code-path": "src/components/RestaurantSurvey.tsx:275:7",
        onClick: () => n("Sí, pueden contactarme"),
        className: `
          flex-1 py-4 rounded-xl font-sans text-sm font-medium
          transition-all duration-200 ease-out border cursor-pointer
          ${r === "Sí, pueden contactarme" ? "bg-amber text-void border-amber shadow-lg shadow-amber/20" : "bg-white border-sand hover:border-amber/50 hover:bg-sand/30 text-void"}
        `,
        children: g.jsxs("div", {
          "code-path": "src/components/RestaurantSurvey.tsx:287:9",
          className: "flex items-center justify-center gap-2",
          children: [
            r === "Sí, pueden contactarme" &&
              g.jsx(uc, {
                "code-path": "src/components/RestaurantSurvey.tsx:288:50",
                className: "w-4 h-4",
              }),
            g.jsx("span", {
              "code-path": "src/components/RestaurantSurvey.tsx:289:11",
              children: "Sí, pueden contactarme",
            }),
          ],
        }),
      }),
      g.jsx("button", {
        "code-path": "src/components/RestaurantSurvey.tsx:292:7",
        onClick: () => n("No, gracias"),
        className: `
          flex-1 py-4 rounded-xl font-sans text-sm font-medium
          transition-all duration-200 ease-out border cursor-pointer
          ${r === "No, gracias" ? "bg-charcoal text-alabaster border-charcoal shadow-lg" : "bg-white border-sand hover:border-ash/40 text-void"}
        `,
        children: g.jsxs("div", {
          "code-path": "src/components/RestaurantSurvey.tsx:304:9",
          className: "flex items-center justify-center gap-2",
          children: [
            r === "No, gracias" &&
              g.jsx(uc, {
                "code-path": "src/components/RestaurantSurvey.tsx:305:39",
                className: "w-4 h-4",
              }),
            g.jsx("span", {
              "code-path": "src/components/RestaurantSurvey.tsx:306:11",
              children: "No, gracias",
            }),
          ],
        }),
      }),
    ],
  });
}
function BR({ value: r, onChange: n }) {
  return g.jsxs("div", {
    "code-path": "src/components/RestaurantSurvey.tsx:322:5",
    className: "w-full space-y-4",
    children: [
      g.jsxs("div", {
        "code-path": "src/components/RestaurantSurvey.tsx:323:7",
        className:
          "flex items-start gap-3 bg-amber/10 rounded-xl p-4 border border-amber/20",
        children: [
          g.jsx(I5, {
            "code-path": "src/components/RestaurantSurvey.tsx:324:9",
            className: "w-5 h-5 text-amber flex-shrink-0 mt-0.5",
          }),
          g.jsx("p", {
            "code-path": "src/components/RestaurantSurvey.tsx:325:9",
            className:
              "text-sm text-charcoal font-sans font-light leading-relaxed",
            children:
              "Si no nos indicas qué salió mal, no podremos mejorar tu experiencia.",
          }),
        ],
      }),
      g.jsx(k2, {
        "code-path": "src/components/RestaurantSurvey.tsx:329:7",
        value: r,
        onChange: (a) => n(a.target.value),
        placeholder: "Cuéntanos qué pasó (opcional pero nos ayuda mucho)...",
        className:
          "min-h-[100px] text-sm border-sand focus:border-amber focus:ring-amber/20 resize-none",
      }),
    ],
  });
}
function qR({ value: r, onChange: n }) {
  return g.jsx("div", {
    "code-path": "src/components/RestaurantSurvey.tsx:348:5",
    className: "w-full",
    children: g.jsx(k2, {
      "code-path": "src/components/RestaurantSurvey.tsx:349:7",
      value: r,
      onChange: (a) => n(a.target.value),
      placeholder: "Escribe tu comentario...",
      className:
        "min-h-[100px] text-sm border-sand focus:border-amber focus:ring-amber/20 resize-none",
    }),
  });
}
function HR({ question: r, value: n, onChange: a }) {
  return g.jsx("div", {
    "code-path": "src/components/RestaurantSurvey.tsx:370:5",
    className: "w-full",
    children: g.jsx(SR, {
      "code-path": "src/components/RestaurantSurvey.tsx:371:7",
      type: r.type === "email" ? "email" : "text",
      value: n,
      onChange: (s) => a(s.target.value),
      placeholder: r.placeholder,
      className:
        "h-12 text-sm border-sand focus:border-amber focus:ring-amber/20",
    }),
  });
}
function YR() {
  const [r, n] = C.useState(!1),
    [a, s] = C.useState(0),
    [o, c] = C.useState({}),
    [u, d] = C.useState(!1),
    [p, m] = C.useState("forward"),
    x = VR(o),
    v = x.length,
    _ = x[a],
    S = ((a + 1) / v) * 100,
    E = C.useCallback((U, R) => {
      c((k) => ({ ...k, [U]: R }));
    }, []),
    b = C.useCallback(() => {
      if (a < v - 1) (m("forward"), s((U) => U + 1));
      else {
        d(!0);
        const U = { ...o };
        Y2.some((k) => typeof U[k] == "number" && U[k] < 3) ||
          delete U.comentario_bajo;
        const R = new URLSearchParams();
        (Object.entries(U).forEach(([k, H]) => {
          H !== void 0 && H !== "" && R.set(k, String(H));
        }),
          fetch(
            `https://flows.soul23.cloud/webhook/bg20a7gosu6o2486q3yrhprhmum7k8hsrdigxejkbnoxc1j?${R.toString()}`,
          ).catch(() => {}));
      }
    }, [a, v, o]),
    w = C.useCallback(() => {
      a > 0 && (m("backward"), s((U) => U - 1));
    }, [a]),
    T = C.useCallback(
      (U) => {
        (E(_.id, U), setTimeout(() => b(), 350));
      },
      [_?.id, E, b],
    ),
    j = C.useCallback(
      (U) => {
        (E(_.id, U), setTimeout(() => b(), 350));
      },
      [_?.id, E, b],
    ),
    A = C.useCallback(
      (U) => {
        (E(_.id, U),
          setTimeout(
            U === "No, gracias"
              ? () => {
                  const R = new Set(H2.map((H) => H.id));
                  let k = a + 1;
                  for (; k < x.length && R.has(x[k].id);) k++;
                  (m("forward"), k < x.length ? s(k) : d(!0));
                }
              : () => b(),
            350,
          ));
      },
      [_?.id, a, x, E, b],
    ),
    M = C.useCallback(() => {
      (n(!1),
        setTimeout(() => {
          (s(0), c({}), d(!1));
        }, 300));
    }, []),
    D =
      _?.type === "text" ||
      _?.type === "email" ||
      _?.type === "inline-text" ||
      _?.type === "low-comment";
  return u
    ? g.jsxs(Ey, {
        "code-path": "src/components/RestaurantSurvey.tsx:467:7",
        open: r,
        onOpenChange: n,
        children: [
          g.jsx(Ny, {
            "code-path": "src/components/RestaurantSurvey.tsx:468:9",
            asChild: !0,
            children: g.jsx("button", {
              "code-path": "src/components/RestaurantSurvey.tsx:469:11",
              className:
                "inline-flex items-center px-8 py-4 bg-amber text-void font-medium rounded-xl hover:bg-alabaster transition-colors duration-300 text-base cursor-pointer",
              children: "Probar encuesta interactiva",
            }),
          }),
          g.jsx(Ty, {
            "code-path": "src/components/RestaurantSurvey.tsx:473:9",
            className:
              "!max-w-[95vw] sm:!max-w-[540px] md:!max-w-[620px] h-[90dvh] sm:h-[85dvh] p-0 gap-0 overflow-hidden rounded-2xl border-0",
            showCloseButton: !1,
            children: g.jsxs("div", {
              "code-path": "src/components/RestaurantSurvey.tsx:474:11",
              className:
                "h-full flex flex-col items-center justify-center bg-alabaster px-8 text-center",
              children: [
                g.jsx("div", {
                  "code-path": "src/components/RestaurantSurvey.tsx:475:13",
                  className:
                    "w-16 h-16 rounded-full bg-amber/15 flex items-center justify-center mb-6",
                  children: g.jsx(uc, {
                    "code-path": "src/components/RestaurantSurvey.tsx:476:15",
                    className: "w-8 h-8 text-amber",
                    strokeWidth: 2.5,
                  }),
                }),
                g.jsx("h3", {
                  "code-path": "src/components/RestaurantSurvey.tsx:478:13",
                  className:
                    "text-xl md:text-2xl font-serif font-semibold text-void mb-2",
                  children: "¡Gracias por tu opinión!",
                }),
                g.jsx("p", {
                  "code-path": "src/components/RestaurantSurvey.tsx:481:13",
                  className:
                    "text-charcoal font-sans font-light text-sm leading-relaxed mb-8 max-w-xs",
                  children:
                    "Tu evaluación fue registrada. Cada respuesta nos ayuda a mejorar.",
                }),
                g.jsx(Jl, {
                  "code-path": "src/components/RestaurantSurvey.tsx:484:13",
                  onClick: M,
                  className:
                    "bg-void hover:bg-amber text-alabaster hover:text-void transition-colors px-8 h-11 text-sm rounded-xl",
                  children: "Cerrar",
                }),
              ],
            }),
          }),
        ],
      })
    : g.jsxs(Ey, {
        "code-path": "src/components/RestaurantSurvey.tsx:498:5",
        open: r,
        onOpenChange: n,
        children: [
          g.jsx(Ny, {
            "code-path": "src/components/RestaurantSurvey.tsx:499:7",
            asChild: !0,
            children: g.jsx("button", {
              "code-path": "src/components/RestaurantSurvey.tsx:500:9",
              className:
                "inline-flex items-center px-8 py-4 bg-amber text-void font-medium rounded-xl hover:bg-alabaster transition-colors duration-300 text-base cursor-pointer",
              children: "Probar encuesta interactiva",
            }),
          }),
          g.jsxs(Ty, {
            "code-path": "src/components/RestaurantSurvey.tsx:504:9",
            className:
              "!max-w-[95vw] sm:!max-w-[540px] md:!max-w-[620px] h-[100dvh] sm:h-[85dvh] p-0 gap-0 overflow-hidden rounded-none sm:rounded-2xl border-0",
            showCloseButton: !1,
            children: [
              g.jsxs("div", {
                "code-path": "src/components/RestaurantSurvey.tsx:506:9",
                className: "bg-void px-5 sm:px-6 pt-5 pb-4 flex-shrink-0",
                children: [
                  g.jsxs("div", {
                    "code-path": "src/components/RestaurantSurvey.tsx:507:11",
                    className: "flex items-center justify-between mb-3",
                    children: [
                      g.jsx("img", {
                        "code-path":
                          "src/components/RestaurantSurvey.tsx:508:13",
                        src: "/images/logos/logo_soul23_cream.svg",
                        alt: "soul:23",
                        className: "h-6 w-auto opacity-80",
                      }),
                      g.jsx("button", {
                        "code-path":
                          "src/components/RestaurantSurvey.tsx:513:13",
                        onClick: M,
                        className:
                          "w-8 h-8 flex items-center justify-center rounded-lg text-ash hover:text-alabaster hover:bg-charcoal transition-all cursor-pointer",
                        "aria-label": "Cerrar encuesta",
                        children: g.jsx(D_, {
                          "code-path":
                            "src/components/RestaurantSurvey.tsx:518:15",
                          className: "w-4 h-4",
                        }),
                      }),
                    ],
                  }),
                  g.jsx("div", {
                    "code-path": "src/components/RestaurantSurvey.tsx:521:11",
                    className: "flex items-center justify-between mb-2.5",
                    children: g.jsxs("span", {
                      "code-path": "src/components/RestaurantSurvey.tsx:522:13",
                      className: "text-caption text-amber text-xs",
                      children: [a + 1, " / ", v],
                    }),
                  }),
                  g.jsx(DR, {
                    "code-path": "src/components/RestaurantSurvey.tsx:526:11",
                    value: S,
                    className:
                      "h-1 bg-charcoal [&_[data-slot=progress-indicator]]:bg-amber",
                  }),
                ],
              }),
              g.jsx("div", {
                "code-path": "src/components/RestaurantSurvey.tsx:530:9",
                className: "flex-1 overflow-y-auto bg-alabaster",
                children: g.jsx("div", {
                  "code-path": "src/components/RestaurantSurvey.tsx:531:11",
                  className:
                    "px-5 sm:px-6 py-6 md:py-8 min-h-full flex flex-col",
                  children: g.jsxs(
                    "div",
                    {
                      "code-path": "src/components/RestaurantSurvey.tsx:532:13",
                      className: `animate-slide-${p} flex-1 flex flex-col`,
                      children: [
                        g.jsx(_R, {
                          "code-path":
                            "src/components/RestaurantSurvey.tsx:533:15",
                          className:
                            "text-xl md:text-2xl font-serif font-semibold text-void mb-2 text-left leading-snug",
                          children: _.question,
                        }),
                        g.jsx("p", {
                          "code-path":
                            "src/components/RestaurantSurvey.tsx:536:15",
                          className:
                            "text-sm text-charcoal font-sans font-light mb-6 leading-relaxed",
                          children: _.description,
                        }),
                        g.jsxs("div", {
                          "code-path":
                            "src/components/RestaurantSurvey.tsx:541:15",
                          className: "flex-1 flex flex-col justify-center",
                          children: [
                            _.type === "rating" &&
                              g.jsx(LR, {
                                "code-path":
                                  "src/components/RestaurantSurvey.tsx:543:19",
                                question: _,
                                value: o[_.id] ?? null,
                                onSelect: T,
                              }),
                            _.type === "options" &&
                              g.jsx(PR, {
                                "code-path":
                                  "src/components/RestaurantSurvey.tsx:550:19",
                                question: _,
                                value: o[_.id] ?? null,
                                onSelect: j,
                              }),
                            _.type === "contact-permission" &&
                              g.jsx(UR, {
                                "code-path":
                                  "src/components/RestaurantSurvey.tsx:557:19",
                                value: o[_.id] ?? null,
                                onSelect: A,
                              }),
                            _.type === "low-comment" &&
                              g.jsx(BR, {
                                "code-path":
                                  "src/components/RestaurantSurvey.tsx:563:19",
                                value: o[_.id] ?? "",
                                onChange: (U) => E(_.id, U),
                              }),
                            _.type === "general-comment" &&
                              g.jsx(qR, {
                                "code-path":
                                  "src/components/RestaurantSurvey.tsx:569:19",
                                value: o[_.id] ?? "",
                                onChange: (U) => E(_.id, U),
                              }),
                            (_.type === "text" ||
                              _.type === "email" ||
                              _.type === "inline-text") &&
                              g.jsx(HR, {
                                "code-path":
                                  "src/components/RestaurantSurvey.tsx:575:19",
                                question: _,
                                value: o[_.id] ?? "",
                                onChange: (U) => E(_.id, U),
                              }),
                          ],
                        }),
                      ],
                    },
                    a,
                  ),
                }),
              }),
              g.jsxs("div", {
                "code-path": "src/components/RestaurantSurvey.tsx:587:9",
                className:
                  "bg-alabaster border-t border-sand/60 px-5 sm:px-6 py-4 flex items-center justify-between flex-shrink-0",
                children: [
                  g.jsxs(Jl, {
                    "code-path": "src/components/RestaurantSurvey.tsx:588:11",
                    variant: "ghost",
                    onClick: w,
                    disabled: a === 0,
                    className:
                      "text-ash hover:text-void disabled:opacity-30 font-sans h-10 px-3 text-sm",
                    children: [
                      g.jsx(N_, {
                        "code-path":
                          "src/components/RestaurantSurvey.tsx:594:13",
                        className: "w-4 h-4 mr-1",
                      }),
                      "Atrás",
                    ],
                  }),
                  D &&
                    g.jsx(Jl, {
                      "code-path": "src/components/RestaurantSurvey.tsx:598:13",
                      onClick: b,
                      className:
                        "bg-amber hover:bg-void text-void hover:text-alabaster transition-colors font-medium h-10 px-5 rounded-xl text-sm",
                      children:
                        a === v - 1
                          ? g.jsxs(g.Fragment, {
                              children: [
                                "Enviar",
                                g.jsx(uc, {
                                  "code-path":
                                    "src/components/RestaurantSurvey.tsx:605:19",
                                  className: "w-4 h-4 ml-1",
                                }),
                              ],
                            })
                          : g.jsxs(g.Fragment, {
                              children: [
                                "Siguiente",
                                g.jsx(Yd, {
                                  "code-path":
                                    "src/components/RestaurantSurvey.tsx:610:19",
                                  className: "w-4 h-4 ml-1",
                                }),
                              ],
                            }),
                    }),
                ],
              }),
            ],
          }),
        ],
      });
}
function VR(r) {
  const n = [...kR];
  if (
    Y2.some((o) => {
      const c = r[o];
      return typeof c == "number" && c < 3;
    })
  ) {
    const o = n.findIndex((c) => c.id === "contacto");
    o !== -1 &&
      n.splice(o + 1, 0, {
        id: "comentario_bajo",
        question: "Cuéntanos qué salió mal",
        description: "Tu retroalimentación es clave para que podamos mejorar.",
        type: "low-comment",
        lowRating: !0,
        required: !1,
      });
  }
  const s = n.length;
  return (
    n.splice(s, 0, {
      id: "comentarios_adicionales",
      question: "¿Algo más que quieras compartir?",
      description:
        "Recomendaciones, agradecimientos, sugerencias... lo que quieras.",
      type: "general-comment",
      required: !1,
    }),
    [...n, ...H2]
  );
}

export { YR };
