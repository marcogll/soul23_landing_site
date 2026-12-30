// Recovered from the published static build of soul23.mx
import { E2, N2, N4, T2, _2, _r, j2, lg, w2, z2 } from "../../vendor/radix";
import { C, g } from "../../vendor/aliases";
import { Za } from "../../lib/utils";
import { D_ } from "../../vendor/lucide";

function cg(r) {
  return r ? "open" : "closed";
}
var O2 = "DialogTitleWarning",
  [e6, D2] = N4(O2, { contentName: _r, titleName: lg, docsSlug: "dialog" }),
  cR = ({ titleId: r }) => {
    const n = D2(O2),
      a = `\`${n.contentName}\` requires a \`${n.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${n.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${n.docsSlug}`;
    return (
      C.useEffect(() => {
        r && (document.getElementById(r) || console.error(a));
      }, [a, r]),
      null
    );
  },
  uR = "DialogDescriptionWarning",
  dR = ({ contentRef: r, descriptionId: n }) => {
    const s = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${D2(uR).contentName}}.`;
    return (
      C.useEffect(() => {
        const o = r.current?.getAttribute("aria-describedby");
        n && o && (document.getElementById(n) || console.warn(s));
      }, [s, r, n]),
      null
    );
  },
  fR = _2,
  hR = w2,
  pR = E2,
  mR = N2,
  gR = T2,
  xR = j2,
  vR = z2;
function Ey({ ...r }) {
  return g.jsx(fR, {
    "code-path": "src/components/ui/dialog.tsx:10:10",
    "data-slot": "dialog",
    ...r,
  });
}
function Ny({ ...r }) {
  return g.jsx(hR, {
    "code-path": "src/components/ui/dialog.tsx:16:10",
    "data-slot": "dialog-trigger",
    ...r,
  });
}
function yR({ ...r }) {
  return g.jsx(pR, {
    "code-path": "src/components/ui/dialog.tsx:22:10",
    "data-slot": "dialog-portal",
    ...r,
  });
}
function bR({ className: r, ...n }) {
  return g.jsx(mR, {
    "code-path": "src/components/ui/dialog.tsx:36:5",
    "data-slot": "dialog-overlay",
    className: Za(
      "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
      r,
    ),
    ...n,
  });
}
function Ty({ className: r, children: n, showCloseButton: a = !0, ...s }) {
  return g.jsxs(yR, {
    "code-path": "src/components/ui/dialog.tsx:56:5",
    "data-slot": "dialog-portal",
    children: [
      g.jsx(bR, { "code-path": "src/components/ui/dialog.tsx:57:7" }),
      g.jsxs(gR, {
        "code-path": "src/components/ui/dialog.tsx:58:7",
        "data-slot": "dialog-content",
        className: Za(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 outline-none sm:max-w-lg",
          r,
        ),
        ...s,
        children: [
          n,
          a &&
            g.jsxs(vR, {
              "code-path": "src/components/ui/dialog.tsx:68:11",
              "data-slot": "dialog-close",
              className:
                "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                g.jsx(D_, {
                  "code-path": "src/components/ui/dialog.tsx:72:13",
                }),
                g.jsx("span", {
                  "code-path": "src/components/ui/dialog.tsx:73:13",
                  className: "sr-only",
                  children: "Close",
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
function _R({ className: r, ...n }) {
  return g.jsx(xR, {
    "code-path": "src/components/ui/dialog.tsx:109:5",
    "data-slot": "dialog-title",
    className: Za("text-lg leading-none font-semibold", r),
    ...n,
  });
}

export { Ey, Ny, Ty, _R, cR, cg, dR };
