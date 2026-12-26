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

const RELEASES = "https://github.com/rizwanali512/rewrite-releases/releases/latest";

export const DOWNLOAD = {
  version: "0.1.0",
  minMacOS: "11",
  /** One file for Apple Silicon and Intel. Always points at the newest release, so only the version strings change. */
  mac: `${RELEASES}/download/Rewrite-universal.dmg`,
  windowsVersion: "0.1.0",
  windows: `${RELEASES}/download/Rewrite-setup.exe`,
  /** The release page, which lists the file's SHA-256 checksum. */
  checksum: RELEASES,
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
