import type { MetadataRoute } from "next";
import { siteConfig } from "../data/portfolio";
import { siteSeo } from "../lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — Portfolio`,
    short_name: siteConfig.name,
    description: siteSeo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#e8b15a",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}

