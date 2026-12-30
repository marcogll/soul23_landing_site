// Recovered from the published static build of soul23.mx
import { C, Cm, Te, g, wt } from "../vendor/aliases";
import { Jm, Vd, Wm, Yd, z_ } from "../vendor/lucide";

function L_(r, n, a, s = {}) {
  const o = C.useRef(null);
  C.useEffect(() => {
    if (!a || !n.current) return;
    const c = {
      totalDuration: 1.2,
      glyphSet: ["0", "1", "X", "<", ">", "/", "$", "%", "&", "@"],
      glyphTtl: 0.1,
      resolveRate: 0.7,
      resolutionDelay: 0,
      chunkSize: 1,
      ...s,
    };
    let u = null;
    function d(x) {
      const v = c.totalDuration * c.resolveRate * (x / r.length);
      return {
        start: v,
        end: v + c.totalDuration * c.resolveRate * c.chunkSize,
        resolved: !1,
      };
    }
    const p = Array.from({ length: r.length }, (x, v) => d(v));
    function m(x) {
      u === null && (u = x);
      const v = (x - u) / 1e3,
        _ = [];
      for (let S = 0; S < r.length; S++) {
        const E = p[S].start + c.resolutionDelay,
          b = p[S].end + c.resolutionDelay;
        if (v >= b) {
          ((p[S].resolved = !0), _.push(r[S]));
          continue;
        }
        v > E && (v - E) % c.glyphTtl < c.glyphTtl * 0.5
          ? _.push(c.glyphSet[Math.floor(Math.random() * c.glyphSet.length)])
          : _.push(r[S]);
      }
      (n.current && (n.current.innerText = _.join("")),
        v < c.totalDuration + c.resolutionDelay
          ? (o.current = requestAnimationFrame(m))
          : n.current && (n.current.innerText = r));
    }
    return (
      (o.current = requestAnimationFrame(m)),
      () => {
        o.current && cancelAnimationFrame(o.current);
      }
    );
  }, [a, r, s, n]);
}
wt.registerPlugin(Te);
const vT = [
    {
      value: "24/7",
      label: "Respuestas, registros y avisos para clientes y equipo",
    },
    {
      value: "1",
      label: "Flujo conectado entre sitio, formularios, WhatsApp y CRM",
    },
    {
      value: "0",
      label:
        "Capturas manuales cuando la información ya entró por un canal digital",
    },
    { value: "100%", label: "Pensado para herramientas reales del negocio" },
  ],
  yT = [
    { icon: Jm, text: "Flujos n8n para automatizar tareas administrativas" },
    {
      icon: Vd,
      text: "Bots de WhatsApp para responder, filtrar y registrar solicitudes",
    },
    { icon: Wm, text: "Dashboards para marketing, ventas y operación" },
    { icon: z_, text: "Web apps e integraciones con CRMs, formularios y APIs" },
  ];
function bT({ value: r, label: n }) {
  const a = C.useRef(null),
    [s, o] = C.useState(!1);
  return (
    C.useEffect(() => {
      const c = new IntersectionObserver(
        ([u]) => {
          u.isIntersecting && o(!0);
        },
        { threshold: 0.5 },
      );
      return (a.current && c.observe(a.current), () => c.disconnect());
    }, []),
    L_(r, a, s, {
      totalDuration: 1,
      glyphSet: ["0", "1", "X", "<", ">", "$", "%", "@"],
      resolveRate: 0.6,
    }),
    g.jsxs("div", {
      "code-path": "src/sections/AutomationSection.tsx:47:5",
      className: "bg-charcoal rounded-2xl p-8",
      children: [
        g.jsx("div", {
          "code-path": "src/sections/AutomationSection.tsx:48:7",
          ref: a,
          className:
            "text-mono-m text-amber text-3xl md:text-4xl font-bold mb-3",
          children: r,
        }),
        g.jsx("p", {
          "code-path": "src/sections/AutomationSection.tsx:54:7",
          className: "text-ash text-sm leading-relaxed",
          children: n,
        }),
      ],
    })
  );
}
function _T() {
  const r = C.useRef(null),
    n = C.useRef(null);
  return (
    C.useEffect(() => {
      if (window.matchMedia("(max-width: 767px)").matches || !n.current) return;
      const a = wt.fromTo(
        n.current,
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
      );
      return () => {
        a.kill();
      };
    }, []),
    g.jsx("section", {
      "code-path": "src/sections/AutomationSection.tsx:89:5",
      id: "automatizaciones",
      ref: r,
      className: "py-20 md:py-40 bg-obsidian",
      children: g.jsx("div", {
        "code-path": "src/sections/AutomationSection.tsx:94:7",
        className: "max-w-6xl mx-auto px-6 lg:px-8",
        children: g.jsxs("div", {
          "code-path": "src/sections/AutomationSection.tsx:95:9",
          className: "grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20",
          children: [
            g.jsxs("div", {
              "code-path": "src/sections/AutomationSection.tsx:97:11",
              ref: n,
              className: "opacity-100 md:opacity-0",
              children: [
                g.jsx("p", {
                  "code-path": "src/sections/AutomationSection.tsx:98:13",
                  className: "text-mono-m text-amber mb-6",
                  children: "CAPACIDAD TÉCNICA",
                }),
                g.jsx("h2", {
                  "code-path": "src/sections/AutomationSection.tsx:100:13",
                  className: "text-display-l text-alabaster mb-6",
                  children:
                    "No nos quedamos en la página: conectamos lo que pasa después.",
                }),
                g.jsx("p", {
                  "code-path": "src/sections/AutomationSection.tsx:104:13",
                  className:
                    "text-ash text-lg leading-relaxed mb-10 font-sans font-light",
                  children:
                    "Cuando un sitio empieza a generar leads, citas o ventas, aparecen tareas repetitivas. Ahí entran automatizaciones, dashboards y web apps para que administración, ventas y operación trabajen con menos fricción.",
                }),
                g.jsx("div", {
                  "code-path": "src/sections/AutomationSection.tsx:108:13",
                  className: "space-y-5",
                  children: yT.map((a) =>
                    g.jsxs(
                      "div",
                      {
                        "code-path":
                          "src/sections/AutomationSection.tsx:110:17",
                        className: "flex items-center gap-4",
                        children: [
                          g.jsx("div", {
                            "code-path":
                              "src/sections/AutomationSection.tsx:111:19",
                            className:
                              "w-10 h-10 rounded-lg bg-charcoal flex items-center justify-center flex-shrink-0",
                            children: g.jsx(a.icon, {
                              "code-path":
                                "src/sections/AutomationSection.tsx:112:21",
                              className: "w-5 h-5 text-amber",
                            }),
                          }),
                          g.jsx("span", {
                            "code-path":
                              "src/sections/AutomationSection.tsx:114:19",
                            className: "text-alabaster/90 font-sans",
                            children: a.text,
                          }),
                        ],
                      },
                      a.text,
                    ),
                  ),
                }),
                g.jsxs(Cm, {
                  "code-path": "src/sections/AutomationSection.tsx:119:13",
                  to: "/automatizaciones",
                  className:
                    "inline-flex items-center gap-2 mt-10 px-8 py-4 bg-amber text-void font-medium rounded-lg hover:bg-alabaster transition-colors duration-300",
                  children: [
                    "Ver más",
                    g.jsx(Yd, {
                      "code-path": "src/sections/AutomationSection.tsx:124:15",
                      className: "w-4 h-4",
                    }),
                  ],
                }),
              ],
            }),
            g.jsx("div", {
              "code-path": "src/sections/AutomationSection.tsx:129:11",
              className: "grid grid-cols-2 gap-4",
              children: vT.map((a) =>
                g.jsx(
                  bT,
                  {
                    "code-path": "src/sections/AutomationSection.tsx:131:15",
                    value: a.value,
                    label: a.label,
                  },
                  a.value,
                ),
              ),
            }),
          ],
        }),
      }),
    })
  );
}

export { L_, _T };
