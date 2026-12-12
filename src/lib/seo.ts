import { cookiesDoc, legalUpdated, privacyDoc, termsDoc } from "./legal";
import {
  briefing,
  company,
  dealSteps,
  faqs,
  gradeTerms,
  industries,
  materials,
  offices,
  parties,
  processNotes,
  siteUrl,
} from "./site";

export { siteUrl };

export type SitePage = {
  path: string;
  mdPath: string;
  title: string;
  description: string;
  keywords: string[];
  changeFrequency: "weekly" | "monthly";
  priority: number;
};

const brand = company.shortName;

export const pages: SitePage[] = [
  {
    path: "/",
    mdPath: "/index.md",
    // Keep short so browser tabs show “Copper & Aluminium Scrap”, not “Copper &”.
    title: `${brand} | Copper & Aluminium Scrap`,
    description:
      "Buy and sell copper and aluminium scrap in Samalkha, Panipat and Delhi NCR. Millberry, telewire, armature copper and graded aluminium at 99.9%+ purity with transparent weighment.",
    keywords: [
      "copper scrap Panipat",
      "aluminium scrap Delhi NCR",
      "millberry copper Samalkha",
      "telewire copper scrap",
      "armature copper scrap",
      "Shri Roop Industries",
      "non ferrous scrap Haryana",
      "copper scrap GT Karnal Road",
    ],
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    path: "/materials",
    mdPath: "/materials.md",
    title: `Materials | Copper & Aluminium Scrap | ${brand}`,
    description:
      "Explore copper and aluminium scrap materials at 99.9%+ purity — millberry, telewire, armature copper and graded aluminium from Shri Roop Industries, Samalkha.",
    keywords: [
      "millberry copper 99.9%",
      "telewire copper India",
      "armature copper scrap",
      "aluminium scrap Panipat",
      "enameled winding wire scrap",
      "copper scrap grades",
    ],
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/grades",
    mdPath: "/grades.md",
    title: `Grade Names | Millberry, Telewire & Armature | ${brand}`,
    description:
      "Understand millberry, telewire, armature and aluminium scrap grade names used at Shri Roop Industries before you bring a load to Samalkha.",
    keywords: [
      "millberry copper meaning",
      "telewire copper grade",
      "armature copper scrap grade",
      "aluminium scrap grades India",
      "non ferrous scrap grade names",
    ],
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    path: "/process",
    mdPath: "/process.md",
    title: `Deal Process | Inspection & Weighment | ${brand}`,
    description:
      "See how Shri Roop Industries inspects, weighs and settles copper and aluminium scrap at Samalkha — graded with care, settled with clarity.",
    keywords: [
      "copper scrap weighment Panipat",
      "aluminium scrap inspection",
      "how scrap deal works India",
      "Samalkha scrap yard process",
    ],
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    path: "/industries",
    mdPath: "/industries.md",
    title: `Industries | Cable, Motors & Foundries | ${brand}`,
    description:
      "Copper and aluminium scrap for cable works, telecom, motors, foundries and rod mills — supplied by Shri Roop Industries from Samalkha and Delhi NCR.",
    keywords: [
      "copper scrap for cable industry",
      "motor winding copper scrap",
      "aluminium foundry scrap India",
      "telewire copper for telecom",
    ],
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/faq",
    mdPath: "/faq.md",
    title: `FAQ | Copper & Aluminium Scrap | ${brand}`,
    description:
      "FAQ on copper and aluminium scrap rates, photographs, purity, mixed lots and contacting Shri Roop Industries in Samalkha, Panipat.",
    keywords: [
      "copper scrap rate online India",
      "aluminium scrap FAQ Panipat",
      "millberry copper enquiry",
      "do scrap yards publish rates",
    ],
    changeFrequency: "monthly",
    priority: 0.75,
  },
  {
    path: "/about",
    mdPath: "/about.md",
    title: `About Us | Copper & Aluminium Scrap | ${brand}`,
    description:
      "About Shri Roop Industries Pvt. Ltd. — copper and aluminium scrap company in Samalkha, Panipat with sales offices in Delhi NCR. GSTIN 06AAICV0763E1ZF.",
    keywords: [
      "Shri Roop Industries Pvt. Ltd.",
      "copper scrap company Panipat",
      "aluminium scrap Delhi NCR",
      "Samalkha scrap office",
    ],
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/contact",
    mdPath: "/contact.md",
    title: `Contact | Samalkha & Delhi NCR | ${brand}`,
    description:
      "Contact Shri Roop Industries: Samalkha office on GT Karnal Road, Panipat, plus Netaji Subhash Place and Rama Vihar in Delhi NCR. Call +91 99278 48855.",
    keywords: [
      "Shri Roop Industries phone number",
      "Samalkha scrap office address",
      "GT Karnal Road NH-44 Panipat",
      "Netaji Subhash Place copper scrap",
      "GSTIN 06AAICV0763E1ZF",
    ],
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: privacyDoc.path,
    mdPath: privacyDoc.mdPath,
    title: `Privacy Policy | ${brand}`,
    description: privacyDoc.description,
    keywords: privacyDoc.keywords,
    changeFrequency: "monthly",
    priority: 0.4,
  },
  {
    path: termsDoc.path,
    mdPath: termsDoc.mdPath,
    title: `Terms of Use | ${brand}`,
    description: termsDoc.description,
    keywords: termsDoc.keywords,
    changeFrequency: "monthly",
    priority: 0.4,
  },
  {
    path: cookiesDoc.path,
    mdPath: cookiesDoc.mdPath,
    title: `Cookie Policy | ${brand}`,
    description: cookiesDoc.description,
    keywords: cookiesDoc.keywords,
    changeFrequency: "monthly",
    priority: 0.35,
  },
];

export function absoluteUrl(path = "/") {
  if (path === "/") return `${siteUrl}/`;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getPage(path: string) {
  return pages.find((page) => page.path === path);
}

function markdownEscape(text: string) {
  return text.replace(/\r\n/g, "\n").trim();
}

function bulletList(items: string[]) {
  return items.map((item) => `- ${item}`).join("\n");
}

export function buildLlmsTxt() {
  const pageLinks = pages
    .map(
      (page) =>
        `- [${page.title}](${absoluteUrl(page.mdPath)}): ${page.description}`,
    )
    .join("\n");

  return markdownEscape(`# ${company.legalName}

> ${company.description}

${company.shortName} (${company.hindiName}) deals in copper and aluminium scrap from its office in Samalkha, District Panipat, with sales offices across Delhi NCR. GSTIN ${company.gstin}. Quality-graded materials with transparent inspection and accurate weighment — graded with care, settled with clarity.

Prefer the Markdown pages linked below over scraping the HTML site. For a single long context, use [llms-full.txt](${absoluteUrl("/llms-full.txt")}).

## Pages

${pageLinks}

## Company

- [Contact and offices](${absoluteUrl("/contact.md")}): Samalkha office, Netaji Subhash Place sales office, Rama Vihar office, GST, and how to enquire.
- [About](${absoluteUrl("/about.md")}): Company form and how the office works.
- [Privacy Policy](${absoluteUrl("/privacy.md")})
- [Terms of Use](${absoluteUrl("/terms.md")})
- [Cookie Policy](${absoluteUrl("/cookies.md")})

## Optional

- [Full site digest](${absoluteUrl("/llms-full.txt")}): One file with materials, industries, deal steps, and address.
- [Sitemap](${absoluteUrl("/sitemap.xml")})
- [Robots](${absoluteUrl("/robots.txt")})
`);
}

export function buildLlmsFullTxt() {
  const materialBlocks = materials
    .map((material) => {
      const forms = material.forms
        .map((form) => `  - **${form.name}**: ${form.note}`)
        .join("\n");
      return `### ${material.name}\n\n${material.summary}\n\n${material.detail}\n\n${forms}`;
    })
    .join("\n\n");

  const industryBlocks = industries
    .map((item) => `- **${item.title}**: ${item.text}`)
    .join("\n");

  const partyBlocks = parties
    .map((item) => `- **${item.title}**: ${item.text}`)
    .join("\n");

  const stepBlocks = dealSteps
    .map((step) => `${step.number}. **${step.title}** — ${step.text}`)
    .join("\n");

  const briefingBlocks = briefing
    .map((item) => `- **${item.title}**: ${item.text}`)
    .join("\n");

  return markdownEscape(`# ${company.legalName}

> ${company.description}

## Identity

- Legal name: ${company.legalName}
- Hindi: ${company.hindiName}
- Short name: ${company.shortName}
- GSTIN: ${company.gstin}
- Location: ${company.locality}, ${company.region}, ${company.country} ${company.postalCode}

## Offices

${offices
  .map(
    (office) =>
      `### ${office.label}\n\n${office.lines.map((line) => `- ${line}`).join("\n")}`,
  )
  .join("\n\n")}

## Phone

- ${company.phoneDisplay}

## Email

- ${company.email}

## GST

- ${company.gstin}

## Materials

${materialBlocks}

## Industries and parties

### Where metal goes

${industryBlocks}

### Who brings metal

${partyBlocks}

## Grade names

${gradeTerms.map((term) => `- **${term.name}** (${term.metal}): ${term.text}`).join("\n")}

## How a deal works

${stepBlocks}

### Process notes

${processNotes.map((n) => `- **${n.title}**: ${n.text}`).join("\n")}

## What to say in an enquiry

${briefingBlocks}

## FAQ

${faqs.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n")}

## Site map for agents

${pages.map((page) => `- [${page.title}](${absoluteUrl(page.mdPath)}) — HTML: ${absoluteUrl(page.path)}`).join("\n")}
`);
}

export function buildHumansTxt() {
  return `/* TEAM */
Company: ${company.legalName}
Location: ${company.locality}, ${company.region}, ${company.country}
GSTIN: ${company.gstin}

/* SITE */
Standards: HTML5, Markdown llms.txt
Language: English (en-IN), Hindi name present
Doctype: HTML5
`;
}

function pageHeader(page: SitePage) {
  return `# ${page.title}

> ${page.description}

Source HTML: ${absoluteUrl(page.path)}
`;
}

export function buildHomeMarkdown() {
  const page = getPage("/")!;
  return markdownEscape(`${pageHeader(page)}
${company.shortName} deals in copper and aluminium scrap from its office in Samalkha, with sales offices across Delhi NCR. From Millberry and Telewire to Armature copper — graded with care, settled with clarity. GSTIN ${company.gstin}.

## Materials overview

${materials.map((m) => `- **${m.name}**: ${m.summary}`).join("\n")}

## Deal steps

${dealSteps.map((s) => `- **${s.title}**: ${s.text}`).join("\n")}

## Related

- [Materials](${absoluteUrl("/materials.md")})
- [Grades](${absoluteUrl("/grades.md")})
- [Process](${absoluteUrl("/process.md")})
- [Industries](${absoluteUrl("/industries.md")})
- [FAQ](${absoluteUrl("/faq.md")})
- [About](${absoluteUrl("/about.md")})
- [Contact](${absoluteUrl("/contact.md")})
- [llms.txt](${absoluteUrl("/llms.txt")})
`);
}

export function buildGradesMarkdown() {
  const page = getPage("/grades")!;
  return markdownEscape(`${pageHeader(page)}
## Grade glossary

${gradeTerms.map((term) => `- **${term.name}** (${term.metal}): ${term.text}`).join("\n")}

## Related

- [Materials](${absoluteUrl("/materials.md")})
- [Process](${absoluteUrl("/process.md")})
- [Contact](${absoluteUrl("/contact.md")})
`);
}

export function buildProcessMarkdown() {
  const page = getPage("/process")!;
  return markdownEscape(`${pageHeader(page)}
## Steps

${dealSteps.map((s) => `- **${s.title}**: ${s.text}`).join("\n")}

## Notes

${processNotes.map((n) => `- **${n.title}**: ${n.text}`).join("\n")}

## What to say before you come

${briefing.map((item) => `- **${item.title}**: ${item.text}`).join("\n")}
`);
}

export function buildFaqMarkdown() {
  const page = getPage("/faq")!;
  return markdownEscape(`${pageHeader(page)}
${faqs.map((item) => `## ${item.question}\n\n${item.answer}`).join("\n\n")}
`);
}

export function buildMaterialsMarkdown() {
  const page = getPage("/materials")!;
  const body = materials
    .map((material) => {
      const forms = material.forms
        .map((form) => `- **${form.name}**: ${form.note}`)
        .join("\n");
      return `## ${material.name}\n\n${material.detail}\n\n${forms}`;
    })
    .join("\n\n");

  return markdownEscape(`${pageHeader(page)}
${body}

## Briefing for an enquiry

${briefing.map((item) => `- **${item.title}**: ${item.text}`).join("\n")}
`);
}

export function buildIndustriesMarkdown() {
  const page = getPage("/industries")!;
  return markdownEscape(`${pageHeader(page)}
## Where it goes

${industries.map((item) => `- **${item.title}**: ${item.text}`).join("\n")}

## Who brings metal

${parties.map((item) => `- **${item.title}**: ${item.text}`).join("\n")}
`);
}

export function buildAboutMarkdown() {
  const page = getPage("/about")!;
  return markdownEscape(`${pageHeader(page)}
${company.shortName} deals in copper and aluminium scrap from the Samalkha office, with sales offices across Delhi NCR. GSTIN ${company.gstin}.

## Parties the office works with

${parties.map((item) => `- **${item.title}**: ${item.text}`).join("\n")}

## How a deal works

${dealSteps.map((s) => `- **${s.title}**: ${s.text}`).join("\n")}
`);
}

export function buildContactMarkdown() {
  const page = getPage("/contact")!;
  const officeBlocks = offices
    .map(
      (office) =>
        `### ${office.label}\n\n${bulletList([...office.lines])}`,
    )
    .join("\n\n");
  return markdownEscape(`${pageHeader(page)}
## Offices

${officeBlocks}

## Phone

- ${company.phoneDisplay}
- Tel: ${company.phoneTel}

## Email

- ${company.email}

## GST

- ${company.gstin}

## Enquiry notes

${briefing.map((item) => `- **${item.title}**: ${item.text}`).join("\n")}
`);
}

function buildLegalMarkdown(
  path: "/privacy" | "/terms" | "/cookies",
  sections: { title: string; paragraphs: string[]; bullets?: string[] }[],
) {
  const page = getPage(path)!;
  const body = sections
    .map((section) => {
      const paras = section.paragraphs.map((p) => p).join("\n\n");
      const bullets = section.bullets
        ? `\n\n${section.bullets.map((item) => `- ${item}`).join("\n")}`
        : "";
      return `## ${section.title}\n\n${paras}${bullets}`;
    })
    .join("\n\n");

  return markdownEscape(`${pageHeader(page)}
Last updated: ${legalUpdated}

${body}
`);
}

export function buildPrivacyMarkdown() {
  return buildLegalMarkdown("/privacy", [...privacyDoc.sections]);
}

export function buildTermsMarkdown() {
  return buildLegalMarkdown("/terms", [...termsDoc.sections]);
}

export function buildCookiesMarkdown() {
  return buildLegalMarkdown("/cookies", [...cookiesDoc.sections]);
}

export const markdownBuilders: Record<string, () => string> = {
  "/": buildHomeMarkdown,
  "/materials": buildMaterialsMarkdown,
  "/grades": buildGradesMarkdown,
  "/process": buildProcessMarkdown,
  "/industries": buildIndustriesMarkdown,
  "/faq": buildFaqMarkdown,
  "/about": buildAboutMarkdown,
  "/contact": buildContactMarkdown,
  "/privacy": buildPrivacyMarkdown,
  "/terms": buildTermsMarkdown,
  "/cookies": buildCookiesMarkdown,
};

export function textResponse(body: string, contentType = "text/plain; charset=utf-8") {
  return new Response(body, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

export function markdownResponse(body: string) {
  return textResponse(body, "text/markdown; charset=utf-8");
}
