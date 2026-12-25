import type { Metadata } from "next";

/** Title, description, canonical and OG/Twitter tags for one page. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const images = [{ url: "/og-image.png", width: 1200, height: 630, alt: "Rewrite" }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Rewrite", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
