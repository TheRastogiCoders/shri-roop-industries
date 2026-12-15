import { company, offices } from "./site";

export const legalUpdated = "12 December 2026";

export type LegalSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LegalDoc = {
  slug: "privacy" | "terms" | "cookies";
  path: string;
  mdPath: string;
  title: string;
  kicker: string;
  lede: string;
  description: string;
  keywords: string[];
  sections: LegalSection[];
};

const contactBlock = [
  `${company.legalName}`,
  `GSTIN ${company.gstin}`,
  `Email: ${company.email}`,
  `Phone: ${company.phoneDisplay}`,
  `Office: ${offices[0].lines.join(", ")}`,
];

export const privacyDoc: LegalDoc = {
  slug: "privacy",
  path: "/privacy",
  mdPath: "/privacy.md",
  title: "Privacy Policy",
  kicker: "Legal",
  lede: `How ${company.shortName} collects, uses, and protects information when you use this website or send an enquiry.`,
  description: `Privacy policy for ${company.legalName}: enquiry data, cookies, contact details, and how we handle your information.`,
  keywords: [
    "Shri Roop Industries privacy policy",
    "copper scrap enquiry privacy",
    "Samalkha office privacy",
  ],
  sections: [
    {
      title: "Who we are",
      paragraphs: [
        `${company.legalName} (“we”, “us”) operates this website and deals in copper and aluminium scrap from offices in Samalkha and Delhi NCR. This policy explains what personal information we handle when you browse the site or contact us.`,
        `Governing law for this policy is the law of India. For questions, use the contact details at the end of this page.`,
      ],
    },
    {
      title: "Information we collect",
      paragraphs: [
        "We collect information you choose to give us, and limited technical data needed to run the site.",
      ],
      bullets: [
        "Enquiry details: name, phone number, material, approximate quantity, and any note you submit on the contact form.",
        "Messages you send by email, phone, or WhatsApp.",
        "Basic technical data such as browser type, device type, and pages visited, when provided by hosting or analytics tools.",
        "Cookie preferences you save on this device (for example, that you accepted cookies).",
      ],
    },
    {
      title: "How we use information",
      paragraphs: [
        "We use personal information only for business purposes related to enquiries and site operation.",
      ],
      bullets: [
        "To respond to enquiries and follow up on copper or aluminium scrap lots.",
        "To arrange visits, weighment, or settlement conversations.",
        "To keep the website secure and working.",
        "To remember cookie consent and similar preferences on your device.",
      ],
    },
    {
      title: "Sharing",
      paragraphs: [
        "We do not sell your personal information. We may share it only where needed to run the business or meet a legal duty.",
      ],
      bullets: [
        "Service providers that process form submissions or host the website (for example, form delivery and hosting platforms), under their own terms.",
        "Professional advisers or authorities when required by law or to protect our rights.",
      ],
    },
    {
      title: "Retention",
      paragraphs: [
        "Enquiry and correspondence records are kept as long as needed for the business discussion, follow-up, and ordinary business record-keeping, then deleted or archived when no longer required.",
      ],
    },
    {
      title: "Your choices",
      paragraphs: [
        "You may ask us what personal information we hold about you from an enquiry, request a correction, or ask us to stop using it for follow-up, subject to any legal retention need. Contact us using the details below.",
      ],
    },
    {
      title: "Children",
      paragraphs: [
        "This website is intended for business users. We do not knowingly collect personal information from children.",
      ],
    },
    {
      title: "Contact for privacy",
      paragraphs: contactBlock,
    },
  ],
};

export const termsDoc: LegalDoc = {
  slug: "terms",
  path: "/terms",
  mdPath: "/terms.md",
  title: "Terms of Use",
  kicker: "Legal",
  lede: `The rules for using the ${company.shortName} website and for enquiries about copper and aluminium scrap.`,
  description: `Terms of use for ${company.legalName}: website use, enquiries, grades, rates, and office dealings.`,
  keywords: [
    "Shri Roop Industries terms",
    "copper aluminium scrap terms",
    "millberry enquiry terms",
  ],
  sections: [
    {
      title: "Agreement",
      paragraphs: [
        `By using this website you agree to these Terms of Use and our Privacy Policy and Cookie Policy. If you do not agree, please do not use the site.`,
        `These terms are between you and ${company.legalName} (GSTIN ${company.gstin}).`,
      ],
    },
    {
      title: "What this site is for",
      paragraphs: [
        "This website describes our copper and aluminium scrap business, millberry, telewire, armature copper, and graded aluminium, and how to reach our offices. It is informational. It is not an online shop and does not list live rates.",
      ],
    },
    {
      title: "Enquiries are not binding offers",
      paragraphs: [
        "Sending an enquiry, photograph, or message does not create a sale, purchase, or fixed price. Grade, quantity, and rate are decided after transparent on-site inspection and accurate weighment at our Samalkha office, unless we agree otherwise in writing.",
      ],
    },
    {
      title: "Accuracy of site content",
      paragraphs: [
        "We try to keep product descriptions and office details current. Content may change without notice. Photographs are illustrative. Grade names such as millberry or telewire describe grades; the lot itself decides the settlement.",
      ],
    },
    {
      title: "Acceptable use",
      paragraphs: [
        "You agree not to misuse the site or enquiry channels.",
      ],
      bullets: [
        "Do not submit false, abusive, or unlawful content.",
        "Do not attempt to disrupt, scrape at scale, or probe the site beyond ordinary browsing.",
        "Do not use our contact details for spam or unrelated marketing.",
      ],
    },
    {
      title: "Intellectual property",
      paragraphs: [
        `Text, branding, and layout on this site belong to ${company.legalName} or its licensors. You may view and share links for ordinary business reference. You may not copy the site for a competing service without permission.`,
      ],
    },
    {
      title: "Liability",
      paragraphs: [
        "To the fullest extent allowed by Indian law, we are not liable for loss arising from reliance on website content alone, temporary site downtime, or decisions made before metal is graded and weighed on site. Nothing in these terms excludes liability that cannot be excluded by law.",
      ],
    },
    {
      title: "Third-party links and tools",
      paragraphs: [
        "Maps, WhatsApp, phone links, and form delivery services are provided by third parties. Their terms and privacy practices apply when you use them.",
      ],
    },
    {
      title: "Changes",
      paragraphs: [
        `We may update these terms from time to time. The “Last updated” date on this page will change when we do. Continued use of the site after an update means you accept the revised terms.`,
      ],
    },
    {
      title: "Governing law",
      paragraphs: [
        "These terms are governed by the laws of India. Courts at Panipat / Haryana (or as otherwise required by applicable law) shall have jurisdiction, without limiting any mandatory consumer protections that apply.",
      ],
    },
    {
      title: "Contact",
      paragraphs: contactBlock,
    },
  ],
};

export const cookiesDoc: LegalDoc = {
  slug: "cookies",
  path: "/cookies",
  mdPath: "/cookies.md",
  title: "Cookie Policy",
  kicker: "Legal",
  lede: `How ${company.shortName} uses cookies and similar storage on this website.`,
  description: `Cookie policy for ${company.legalName}: what we store locally, why, and how to manage preferences.`,
  keywords: [
    "Shri Roop Industries cookies",
    "cookie policy copper scrap site",
    "accept cookies Samalkha",
  ],
  sections: [
    {
      title: "What cookies are",
      paragraphs: [
        "Cookies and similar technologies are small pieces of data stored on your device. This site also uses browser local storage for simple preferences such as cookie consent and whether you have dismissed the welcome message.",
      ],
    },
    {
      title: "What we use",
      paragraphs: [
        "We keep the set small and related to site operation.",
      ],
      bullets: [
        "Consent preference: remembers that you accepted cookies so the banner does not keep appearing.",
        "Welcome popup preference: remembers that you closed the welcome message on this device.",
        "Hosting and delivery: our host or CDN may set technical cookies needed to serve pages securely.",
        "Form delivery: if you submit an enquiry, the form provider may process the request under its own privacy terms.",
      ],
    },
    {
      title: "Why we use them",
      paragraphs: [
        "To remember your choices, keep the site reliable, and improve how enquiries reach us. We do not use cookies on this site to sell advertising profiles.",
      ],
    },
    {
      title: "Managing cookies",
      paragraphs: [
        "You can clear site data in your browser settings, which removes stored preferences and may show the cookie banner or welcome popup again. You can also block cookies in your browser; some site features may then reset more often.",
        "For more on personal data, see our Privacy Policy. For website rules, see our Terms of Use.",
      ],
    },
    {
      title: "Contact",
      paragraphs: contactBlock,
    },
  ],
};

export const legalDocs = [privacyDoc, termsDoc, cookiesDoc] as const;

export function getLegalDoc(slug: LegalDoc["slug"]) {
  return legalDocs.find((doc) => doc.slug === slug);
}
