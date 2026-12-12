import type { MetadataRoute } from "next";
import { ogImage } from "@/lib/schema";
import { absoluteUrl, pages } from "@/lib/seo";
import { products } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const productImages = products.map((product) => absoluteUrl(product.image));

  return pages.map((page) => {
    const entry: MetadataRoute.Sitemap[number] = {
      url: absoluteUrl(page.path),
      lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    };

    if (page.path === "/" || page.path === "/materials") {
      entry.images = [absoluteUrl(ogImage.url), ...productImages];
    }

    return entry;
  });
}
