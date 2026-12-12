import type { Metadata } from "next";
import { ogImage, seoDescription } from "./schema";
import { company } from "./site";
import { absoluteUrl, getPage, type SitePage } from "./seo";

export function pageMetadata(
  path: string,
  overrides: Partial<Pick<SitePage, "title" | "description">> = {},
): Metadata {
  const page = getPage(path);
  if (!page) {
    throw new Error(`Unknown page path for metadata: ${path}`);
  }

  const title = overrides.title ?? page.title;
  const description = overrides.description ?? page.description;
  const url = absoluteUrl(page.path);
  const markdown = absoluteUrl(page.mdPath);

  return {
    // Absolute so the root layout template does not append the brand twice.
    title: { absolute: title },
    description,
    authors: [{ name: company.legalName, url: absoluteUrl("/") }],
    creator: company.legalName,
    publisher: company.legalName,
    category: "business",
    alternates: {
      canonical: url,
      types: {
        "text/markdown": markdown,
      },
      languages: {
        "en-IN": url,
      },
    },
    openGraph: {
      title,
      description,
      url,
      locale: "en_IN",
      type: "website",
      siteName: company.shortName,
      images: [
        {
          url: ogImage.url,
          width: ogImage.width,
          height: ogImage.height,
          alt: ogImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    other: {
      "geo.region": "IN-HR",
      "geo.placename": "Samalkha, Panipat, Haryana",
      "geo.position": "29.2333;76.9333",
      ICBM: "29.2333, 76.9333",
    },
  };
}

export { seoDescription };
