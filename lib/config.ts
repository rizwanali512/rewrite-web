/** The one place to edit prices, links, emails, download URLs and the API address. Nothing here is secret. */

export const SITE_URL = "https://rewrite.devtooldock.com";

/** Override locally with NEXT_PUBLIC_API_BASE in .env.local, e.g. http://localhost:8787 */
export const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "https://api.rewrite.devtooldock.com";

export const PRICES = {
  free: "$0",
  monthly: "$5",
  yearly: "$39",
  /** Yearly price per month, and twelve monthly payments, for the comparison copy. */
  yearlyPerMonth: "$3.25",
  twelveMonths: "$60",
  yearlySaving: "35%",
} as const;

// Public: shown on /contact and the legal pages.
export const SUPPORT_EMAIL: string = "rizwanalibscs@gmail.com";
export const BUSINESS_EMAIL: string = "rizwanalibscs@gmail.com";

// The person or company that provides Rewrite. Shown on /terms, /privacy and /refund.
export const LEGAL_NAME: string = "Rizwan Ali";

/** mailto: link for a real address; a bare "mailto:" (as in the design) while it is still a placeholder. */
export const mailto = (email: string) => (email.includes("@") ? `mailto:${email}` : "mailto:");

export const DOWNLOAD = {
  version: "0.1.0",
  // TODO: set the oldest macOS version the app supports, e.g. "12".
  minMacOS: "[MIN VERSION]",
  appleSilicon: `${SITE_URL}/downloads/Rewrite_0.1.0_aarch64.dmg`,
  // TODO: there is no Intel build yet. While this is empty the Intel button is shown but disabled.
  intel: "" as string,
} as const;

export const ROUTES = {
  home: "/",
  features: "/#features",
  tones: "/#tones",
  faq: "/#faq",
  pricing: "/pricing/",
  download: "/download/",
  contact: "/contact/",
  terms: "/terms/",
  privacy: "/privacy/",
  refund: "/refund/",
} as const;
