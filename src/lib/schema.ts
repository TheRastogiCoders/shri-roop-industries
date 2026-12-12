import { absoluteUrl } from "./seo";
import { company, products, siteUrl } from "./site";

export const ogImage = {
  url: "/images/stock-copper-wire.jpg",
  width: 1200,
  height: 800,
  alt: `${company.shortName} — copper and aluminium scrap, Samalkha and Delhi NCR`,
} as const;

export const seoDescription =
  "Copper and aluminium scrap in Samalkha, Panipat & Delhi NCR. Millberry, telewire, armature copper and graded aluminium at 99.9%+ purity. Transparent inspection and weighment. GSTIN 06AAICV0763E1ZF.";

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: company.shortName,
    description: seoDescription,
    publisher: { "@id": `${siteUrl}/#business` },
    inLanguage: "en-IN",
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Copper and aluminium materials",
    description:
      "Quality-graded copper and aluminium scrap from Shri Roop Industries",
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.name,
      url: absoluteUrl(`/materials#${product.id}`),
      description: product.summary,
      image: absoluteUrl(product.image),
    })),
  };
}

export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${company.shortName}`,
    url: absoluteUrl("/contact"),
    description:
      "Contact Shri Roop Industries in Samalkha, Panipat or Delhi NCR for copper and aluminium scrap enquiries.",
    mainEntity: { "@id": `${siteUrl}/#business` },
  };
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
