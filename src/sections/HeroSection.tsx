// Recovered from the published static build of soul23.mx
import { C, Te, g, wt } from "../vendor/aliases";

wt.registerPlugin(Te);
function UN() {
  const r = C.useRef(null),
    n = C.useRef(null),
    a = C.useRef(null),
    s = C.useRef(null),
    o = C.useRef(null),
    c = C.useRef(null),
    u = C.useRef(null);
  return (
    C.useEffect(() => {
      const d = r.current,
        p = n.current;
      if (!d || !p) return;
      const m = wt.timeline({
        scrollTrigger: {
          trigger: d,
          start: "top top",
          end: "bottom top",
          scrub: !0,
        },
      });
      (m.fromTo(
        p,
        { filter: "blur(0px)" },
        { filter: "blur(20px)", ease: "none" },
      ),
        wt.to(a.current, {
          opacity: 0,
          scrollTrigger: {
            trigger: d,
            start: "60% top",
            end: "bottom top",
            scrub: !0,
          },
        }));
      const x = wt.timeline({ delay: 0.5 });
      return (
        x
          .to(s.current, {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power2.out",
          })
          .to(
            o.current,
            { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
            "-=1.0",
          )
          .to(
            c.current,
            { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
            "-=1.0",
          )
          .to(
            u.current,
            { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
            "-=1.0",
          ),
        () => {
          (m.kill(), x.kill());
        }
      );
    }, []),
    g.jsxs("section", {
      "code-path": "src/sections/HeroSection.tsx:83:5",
      ref: r,
      className:
        "relative w-full min-h-[100dvh] overflow-hidden flex items-center justify-center",
      children: [
        g.jsx("video", {
          "code-path": "src/sections/HeroSection.tsx:88:7",
          ref: n,
          autoPlay: !0,
          loop: !0,
          muted: !0,
          playsInline: !0,
          "aria-hidden": "true",
          className: "absolute inset-0 w-full h-full object-cover",
          style: { filter: "blur(0px)" },
          children: g.jsx("source", {
            "code-path": "src/sections/HeroSection.tsx:98:9",
            src: "/videos/hero-bg.mp4",
            type: "video/mp4",
          }),
        }),
        g.jsx("div", {
          "code-path": "src/sections/HeroSection.tsx:102:7",
          className: "absolute inset-0",
          style: {
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.3), rgba(10,10,10,0.6))",
          },
        }),
        g.jsxs("div", {
          "code-path": "src/sections/HeroSection.tsx:110:7",
          ref: a,
          className: "relative z-10 max-w-3xl mx-auto px-6 text-center",
          children: [
            g.jsx("p", {
              "code-path": "src/sections/HeroSection.tsx:114:9",
              ref: s,
              className:
                "text-caption text-alabaster/80 mb-4 md:mb-6 opacity-0 translate-y-5",
              children: "Sitios web, marketing y automatización",
            }),
            g.jsx("h1", {
              "code-path": "src/sections/HeroSection.tsx:121:9",
              ref: o,
              className:
                "text-display-xl text-alabaster mb-6 md:mb-8 opacity-0 translate-y-5",
              children: "Tu presencia digital puede vender y operar mejor",
            }),
            g.jsx("p", {
              "code-path": "src/sections/HeroSection.tsx:128:9",
              ref: c,
              className:
                "text-base md:text-xl text-alabaster/90 max-w-2xl mx-auto mb-8 md:mb-10 leading-relaxed opacity-0 translate-y-5 font-sans font-light",
              children:
                "Creamos sitios web, identidad visual, campañas y contenido audiovisual. Y cuando el negocio necesita ir más lejos, automatizamos procesos administrativos y construimos web apps a la medida.",
            }),
            g.jsxs("div", {
              "code-path": "src/sections/HeroSection.tsx:135:9",
              ref: u,
              className:
                "flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 translate-y-5",
              children: [
                g.jsx("a", {
                  "code-path": "src/sections/HeroSection.tsx:139:11",
                  href: "#contacto",
                  className:
                    "w-full sm:w-auto px-7 md:px-8 py-3.5 md:py-4 bg-amber text-void font-medium rounded-lg hover:bg-alabaster transition-colors duration-300",
                  children: "Cotizar mi proyecto",
                }),
                g.jsx("a", {
                  "code-path": "src/sections/HeroSection.tsx:145:11",
                  href: "#como-funciona",
                  className:
                    "w-full sm:w-auto px-7 md:px-8 py-3.5 md:py-4 border border-alabaster text-alabaster font-medium rounded-lg hover:bg-alabaster hover:text-void transition-colors duration-300",
                  children: "Ver capacidades",
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}

export { UN };
