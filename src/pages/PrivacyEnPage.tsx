// English privacy policy — also published as static HTML at public/privacy/index.html
// so crawlers and compliance checkers can read it without executing JavaScript.
import { g } from "../vendor/aliases";
import { Sc } from "../lib/seo";
import { bc } from "../components/Navigation";
import { _c } from "../components/Footer";

const SECTIONS: Array<{ title: string; items?: string[]; body?: string }> = [
  {
    title: "Data controller",
    body: "The controller of the personal data described in this policy is soul:23, a digital agency based in Saltillo, Coahuila, Mexico, operating https://soul23.mx. For privacy inquiries or data requests, contact privacy@soul23.mx or hi@soul23.mx, or call +52 844 227 8408.",
  },
  {
    title: "Data we collect",
    items: [
      "Contact and inquiry data: name, email address, phone number, business name, and project details provided through forms, email, WhatsApp, or consultation bookings.",
      "Communication and survey data: messages exchanged via email, WhatsApp, chatbot, and responses to feedback or evaluation surveys you choose to complete.",
      "Account and authentication data (when applicable): account identifier, name, email, profile picture, and the specific permissions (scopes) you approve when signing in with Google or another provider.",
      "Technical and usage data: IP address, browser type and version, operating system, device type, referring page, pages visited, and cookie identifiers.",
      "Billing data: invoices, payment status, and transaction references. Card details are processed directly by Stripe; we do not store full card numbers.",
    ],
  },
  {
    title: "Google account & API data",
    items: [
      "When you authorize an integration with Google services (Calendar, Gmail, Drive, Sheets, Analytics, Search Console), we access only the data covered by the specific scopes you approve in the Google consent screen.",
      "We use this data solely to provide, maintain, secure, and improve the authorized feature. We do not sell Google user data, do not use it for advertising, and do not build advertising profiles from it.",
      "Google user data is not shared with third parties except with infrastructure providers strictly necessary to run the service under confidentiality obligations, when you explicitly instruct us to send it to another system, or when required by law.",
      "You can revoke access at any time in your Google Account permissions page (myaccount.google.com/permissions) or by emailing privacy@soul23.mx. Upon revocation we delete or disable the associated tokens and data.",
    ],
  },
  {
    title: "How we use your personal data",
    items: [
      "To respond to inquiries, prepare proposals, and book consultations.",
      "To provide, configure, operate, and support the websites, automations, and web applications you contract.",
      "To authenticate users and execute authorized third-party integrations, including Google APIs.",
      "To send service-related notifications, updates, and support communications.",
      "To measure website performance, diagnose errors, prevent abuse and fraud, and improve our services.",
      "To comply with applicable legal, tax, and accounting obligations.",
    ],
  },
  {
    title: "Sharing & service providers",
    body: "We do not sell, rent, or trade personal data. We share it only with processors necessary to deliver our services (hosting, Stripe for payments, Calendly for scheduling, messaging and email delivery, n8n automation infrastructure, Google APIs within authorized scopes, and analytics or error-monitoring tools) under contractual confidentiality obligations, or when required by a valid legal request.",
  },
  {
    title: "Cookies & analytics",
    body: "We use essential cookies for basic functionality and analytics cookies to understand aggregate traffic and improve the experience. Embedded third-party resources such as Google Fonts may set their own cookies. You can block or delete cookies in your browser settings; doing so may affect some features.",
  },
  {
    title: "Security & retention",
    body: "We apply appropriate technical and organizational safeguards, including HTTPS/TLS encryption in transit, encrypted storage where supported, restricted access for authorized personnel, and regular credential review. We retain personal data only as long as necessary for the purposes described here, to provide contracted services, resolve disputes, and meet legal or accounting obligations, after which it is deleted securely or anonymized.",
  },
  {
    title: "Your rights and choices",
    body: "Depending on your location, you may have the right to access, correct, delete, or receive a copy of your personal data, object to or restrict certain processing, and withdraw consent. Under Mexico's LFPDPPP, you may exercise your ARCO rights by emailing privacy@soul23.mx with the subject 'ARCO rights'. If you granted access to a Google account, you can revoke it at myaccount.google.com/permissions.",
  },
  {
    title: "Children's privacy",
    body: "Our website and services are intended for businesses and adults. We do not knowingly collect personal data from children under 16. If you believe a child has provided us with personal data, contact privacy@soul23.mx so we can delete it.",
  },
  {
    title: "Changes to this policy",
    body: "We may update this policy as our services or legal requirements evolve. Updates will be published on this page with a revised 'Last updated' date.",
  },
  {
    title: "Contact us",
    body: "privacy@soul23.mx · hi@soul23.mx · +52 844 227 8408 · Saltillo, Coahuila, Mexico",
  },
];

function PrivacyEnPage() {
  return g.jsxs("div", {
    className: "min-h-screen bg-alabaster",
    children: [
      g.jsx(Sc, {
        title: "Privacy Policy — soul:23",
        description:
          "How soul:23 collects, uses, stores, shares and protects personal data and Google account information, and how you can exercise your privacy rights.",
        path: "/privacy",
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
                    children: "Privacy Policy",
                  }),
                  g.jsx("p", {
                    className:
                      "text-ash text-lg md:text-xl leading-relaxed font-sans font-light",
                    children:
                      "soul:23 respects your privacy. This policy explains in detail what personal data we collect, how and why we use it, who we share it with, how long we keep it, and the choices and rights you have.",
                  }),
                  g.jsx("p", {
                    className: "mt-6 text-sm text-ash font-sans",
                    children: "Last updated: December 30, 2026",
                  }),
                  g.jsx("a", {
                    href: "/privacidad",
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
                            s.items
                              ? g.jsx("ul", {
                                  className:
                                    "space-y-2 text-charcoal leading-relaxed font-sans font-light list-disc pl-5",
                                  children: s.items.map((item) =>
                                    g.jsx("li", { children: item }, item),
                                  ),
                                })
                              : g.jsx("p", {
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

export { PrivacyEnPage };
