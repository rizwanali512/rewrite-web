import type { MetadataRoute } from "next";
import { ROUTES, SITE_URL } from "@/lib/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const { home, pricing, download, contact, terms, privacy, refund } = ROUTES;
  return [home, pricing, download, contact, terms, privacy, refund].map((path) => ({ url: SITE_URL + path }));
}
