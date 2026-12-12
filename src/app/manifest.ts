import type { MetadataRoute } from "next";
import { seoDescription } from "@/lib/schema";
import { company } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: company.legalName,
    short_name: company.shortName,
    description: seoDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#eef8ef",
    theme_color: "#0f2414",
    lang: "en-IN",
    categories: ["business", "shopping"],
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
