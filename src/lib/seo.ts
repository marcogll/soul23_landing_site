// Recovered from the published static build of soul23.mx
import { C } from "../vendor/aliases";

const C_ = "https://soul23.mx",
  DN = `${C_}/images/content/social-card.jpg`,
  kN = "soul:23, agencia digital para sitios web, contenido y automatización";
function xa(r, n, a = !1) {
  const s = a ? `meta[property="${r}"]` : `meta[name="${r}"]`;
  let o = document.head.querySelector(s);
  (o ||
    ((o = document.createElement("meta")),
    o.setAttribute(a ? "property" : "name", r),
    document.head.appendChild(o)),
    (o.content = n));
}
function LN(r) {
  let n = document.head.querySelector('link[rel="canonical"]');
  (n ||
    ((n = document.createElement("link")),
    (n.rel = "canonical"),
    document.head.appendChild(n)),
    (n.href = r));
}
function PN(r) {
  const n = "page-structured-data";
  let a = document.head.querySelector(`script#${n}`);
  if (!r) {
    a?.remove();
    return;
  }
  (a ||
    ((a = document.createElement("script")),
    (a.id = n),
    (a.type = "application/ld+json"),
    document.head.appendChild(a)),
    (a.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": Array.isArray(r) ? r : [r],
    })));
}
function Sc({
  title: r,
  description: n,
  path: a = "/",
  image: s = DN,
  imageAlt: o = kN,
  noindex: c = !1,
  schema: u,
}) {
  return (
    C.useEffect(() => {
      const d = new URL(a, C_).toString();
      ((document.title = r),
        LN(d),
        xa("description", n),
        xa(
          "robots",
          c
            ? "noindex, follow"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
        ),
        xa("og:type", "website", !0),
        xa("og:title", r, !0),
        xa("og:description", n, !0),
        xa("og:url", d, !0),
        xa("og:image", s, !0),
        xa("og:image:alt", o, !0),
        xa("twitter:card", "summary_large_image"),
        xa("twitter:title", r),
        xa("twitter:description", n),
        xa("twitter:image", s),
        xa("twitter:image:alt", o),
        PN(u));
    }, [n, s, o, c, a, u, r]),
    null
  );
}

export { Sc };
