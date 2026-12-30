// English Terms of Service — also published as static HTML at public/terms/index.html
import { g } from "../vendor/aliases";
import { Sc } from "../lib/seo";
import { bc } from "../components/Navigation";
import { _c } from "../components/Footer";

const SECTIONS: Array<{ title: string; body: string }> = [
  {
    title: "Scope",
    body: "These Terms of Service govern the contracting of software development, automation, AI solutions, system design, digital marketing and technology consulting services offered by soul:23, based in Saltillo, Coahuila, Mexico, through its website and official channels.",
  },
  {
    title: "Contracting & payments",
    body: "All projects require express acceptance of these terms before work begins. Payments are processed through Stripe and structured by phases: 50% at kickoff, 35% on the second draft and 15% on final delivery and go-live. Recurring services are paid in advance monthly; licenses and hardware are paid in full upon purchase or as agreed in writing.",
  },
  {
    title: "Stripe payment links",
    body: "Payments are made securely through Stripe. Once scope is agreed and the contract is signed, we send the payment link for each phase. soul:23 does not store full card numbers.",
  },
  {
    title: "Scope & deliverables",
    body: "Project scope is defined in writing before starting. Additional features outside the agreed scope are quoted separately and require a signed addendum. Deliverables include source code (unless otherwise agreed), basic technical documentation, team training when applicable, and the agreed post-delivery support period.",
  },
  {
    title: "Intellectual property",
    body: "Upon 100% payment, the client acquires the rights to use the custom-developed system. soul:23 retains rights over frameworks, internal libraries, methodologies and reusable know-how. Third-party code remains subject to its respective licenses.",
  },
  {
    title: "Confidentiality",
    body: "All information, data, processes and materials shared by the client are treated as strictly confidential, including operational data, end-customer information, commercial strategies and financial data. See our Privacy Policy at /privacy for personal data handling.",
  },
  {
    title: "Post-delivery support",
    body: "Each project includes a free post-delivery support period, typically 30 days, for bug fixes and minor adjustments. Ongoing support can be contracted as a monthly retainer or hourly, as agreed.",
  },
  {
    title: "Limitation of liability",
    body: "soul:23 is not liable for indirect losses, lost profits or consequential damages arising from use of the system outside the agreed specifications. Total liability shall not exceed the total amount paid for the service in question.",
  },
  {
    title: "Dispute resolution",
    body: "The parties agree to attempt an amicable resolution for 30 calendar days. If unresolved, disputes are submitted to the competent courts of Saltillo, Coahuila, Mexico.",
  },
  {
    title: "Modifications",
    body: "soul:23 reserves the right to update these Terms of Service. Changes will be published on this page with the updated effective date.",
  },
  {
    title: "Contact",
    body: "hi@soul23.mx · +52 844 227 8408 · Saltillo, Coahuila, Mexico",
  },
];

function TermsEnPage() {
  return g.jsxs("div", {
    className: "min-h-screen bg-alabaster",
    children: [
      g.jsx(Sc, {
        title: "Terms of Service — soul:23",
        description:
          "Terms of Service for soul:23 software development, AI, marketing and automation services, payments via Stripe, intellectual property and support.",
        path: "/terms",
      }),
      g.jsx(bc, { showInlineLinks: false }),
      g.jsxs("main", {
        children: [
          g.jsx("section", {
            className: "bg-void pt-32 pb-20 md:pt-40 md:pb-28",
            children: g.jsx("div", {
              className: "max-w-6xl mx-auto px-6 lg:px-8",
              children: g.jsxs("div", {
                className: "max-w-3xl",
                children: [
                  g.jsx("p", {
                    className: "text-caption text-amber mb-5",
                    children: "Legal",
                  }),
                  g.jsx("h1", {
                    className: "text-display-l text-alabaster mb-6",
                    children: "Terms of Service",
                  }),
                  g.jsx("p", {
                    className:
                      "text-ash text-lg md:text-xl leading-relaxed font-sans font-light",
                    children:
                      "These Terms of Service govern the use of the soul:23 website and the contracting of software, AI, marketing and automation services.",
                  }),
                  g.jsx("p", {
                    className: "mt-6 text-sm text-ash font-sans",
                    children: "Last updated: December 30, 2026",
                  }),
                  g.jsx("a", {
                    href: "/terminos",
                    className:
                      "mt-3 inline-block text-sm text-amber hover:underline font-sans",
                    children: "Leer en español →",
                  }),
                ],
              }),
            }),
          }),
          g.jsx("article", {
            className: "max-w-6xl mx-auto px-6 lg:px-8 py-16 md:py-24",
            children: g.jsx("div", {
              className: "max-w-4xl mx-auto space-y-5",
              children: SECTIONS.map((s, i) =>
                g.jsx(
                  "section",
                  {
                    className:
                      "bg-white rounded-lg p-6 md:p-8 shadow-card border border-sand/60",
                    children: g.jsxs("div", {
                      className: "flex items-start gap-5",
                      children: [
                        g.jsx("span", {
                          className:
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-void text-sm font-medium text-alabaster",
                          children: String(i + 1).padStart(2, "0"),
                        }),
                        g.jsxs("div", {
                          children: [
                            g.jsx("h2", {
                              className:
                                "text-2xl font-serif font-medium text-void mb-3",
                              children: s.title,
                            }),
                            g.jsx("p", {
                              className:
                                "text-charcoal leading-relaxed font-sans font-light",
                              children: s.body,
                            }),
                          ],
                        }),
                      ],
                    }),
                  },
                  s.title,
                ),
              ),
            }),
          }),
        ],
      }),
      g.jsx(_c, {}),
    ],
  });
}

export { TermsEnPage };
