import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rewrite",
    short_name: "Rewrite",
    description: "Better words in any app, one shortcut away.",
    start_url: "/",
    display: "browser",
    background_color: "#FFFFFF",
    theme_color: "#5B3BF5",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
