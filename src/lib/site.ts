export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://shriroopindustries.com"
).replace(/\/$/, "");

export const company = {
  legalName: "Shri Roop Industries Pvt. Ltd.",
  shortName: "Shri Roop Industries",
  hindiName: "श्री रूप इंडस्ट्रीज प्राइवेट लिमिटेड",
  description:
    "Copper scrap in Panipat and Delhi NCR. Procurement of lal maal (copper millberry), telewire and armature copper at 99.9%+ purity with transparent inspection and accurate weighment.",
  streetAddress:
    "Khewat No. 1193, Khasra No. 70, NH-44, Near Different Gym, Opposite Geeta Ashram, GT Karnal Road",
  locality: "Panipat",
  district: "Panipat",
  region: "Haryana",
  postalCode: "132101",
  country: "India",
  countryCode: "IN",
  phoneDisplay: "+91 99278 48855",
  phoneTel: "+919927848855",
  phoneWhatsApp: "919927848855",
  email: "parth@rastogiassociates.com",
  gstin: "06AAICV0763E1ZF",
} as const;

export const offices = [
  {
    id: "panipat",
    label: "Panipat office (visit)",
    lines: [
      "Khewat No. 1193, Khasra No. 70",
      "NH-44, Near Different Gym",
      "Opposite Geeta Ashram",
      "GT Karnal Road, Panipat",
      "Haryana, 132101",
      "India",
    ],
    mapsQuery:
      "Near Different Gym, Opposite Geeta Ashram, GT Karnal Road, NH-44, Panipat, Haryana 132101",
  },
  {
    id: "nsp",
    label: "Sales Office, Netaji Subhash Place",
    lines: [
      "Netaji Subhash Place",
      "Sales Office",
      "Delhi, 110034",
      "India",
    ],
    mapsQuery: "Netaji Subhash Place, Delhi 110034",
  },
  {
    id: "rama-vihar",
    label: "Office",
    lines: ["Rama Vihar", "New Delhi, 110081", "India"],
    mapsQuery: "Rama Vihar, New Delhi 110081",
  },
] as const;

export const addressLines = offices.flatMap((office) => office.lines);

export const mapsQuery = offices[0].mapsQuery;

export function mapsSearchUrl(query: string = mapsQuery) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function mapsEmbedUrl(query: string = mapsQuery) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&hl=en&output=embed`;
}

export const nav = [
  { href: "/materials", label: "Materials" },
  { href: "/grades", label: "Grades" },
  { href: "/process", label: "Process" },
  { href: "/industries", label: "Industries" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type MaterialTone = "copper" | "alum";

export const purity = "99.9%+" as const;

export const ticker = [
  "Copper scrap",
  "Lal maal (millberry)",
  "Millberry 99.9%+",
  "Telewire 99.9%+",
  "Armature copper 99.9%+",
  "On-site inspection",
  "Transparent weighment",
] as const;

export const samples = [
  {
    metal: "Millberry",
    tone: "copper" as MaterialTone,
    line: `Lal maal. Purity ${purity}. Bare bright copper wire.`,
    image: "/images/stock-copper-wire.jpg",
    alt: "Lal maal (copper millberry) bare bright wire",
  },
  {
    metal: "Telewire",
    tone: "copper" as MaterialTone,
    line: `Purity ${purity}. Communication cable copper.`,
    image: "/images/copper-cable.jpg",
    alt: "Copper telewire and communication cable",
  },
  {
    metal: "Armature",
    tone: "copper" as MaterialTone,
    line: `Purity ${purity}. Motors and windings.`,
    image: "/images/enameled-wire.jpg",
    alt: "Armature copper from motors and windings",
  },
] as const;

export const products = [
  {
    id: "millberry",
    name: "Millberry",
    alsoKnownAs: "Lal maal",
    metal: "Copper",
    tone: "copper" as MaterialTone,
    purity,
    image: "/images/stock-copper-wire.jpg",
    alt: "Lal maal (copper millberry) bare bright wire",
    summary:
      "Lal maal: bare, bright, unalloyed copper millberry wire with no insulation.",
    detail:
      "We procure lal maal (copper millberry): bare bright copper wire with no insulation and no heavy burning. Supplied at 99.9%+ purity. Graded with care at the Panipat office; weight and grade are fixed from the lot itself.",
  },
  {
    id: "telewire",
    name: "Telewire",
    metal: "Copper",
    tone: "copper" as MaterialTone,
    purity,
    image: "/images/copper-cable.jpg",
    alt: "Copper telewire from communication cable",
    summary: "Copper conductor recovered from telephone and communication cable.",
    detail:
      "Telewire is copper from telephone and communication cable. Supplied at 99.9%+ purity on the recovered copper. Insulation and sheathing are noted at transparent on-site inspection.",
  },
  {
    id: "armature",
    name: "Armature",
    metal: "Copper",
    tone: "copper" as MaterialTone,
    purity,
    image: "/images/enameled-wire.jpg",
    alt: "Armature copper from motors and windings",
    summary: "Copper from motor armatures, stators, and related windings.",
    detail:
      "Armature copper from motors, stators, and winding assemblies. Supplied at 99.9%+ purity. Paper, enamel, and iron attachments are allowed for on inspection.",
  },
] as const;

export const gallery = [
  {
    src: "/images/stock-copper-wire.jpg",
    alt: "Bare bright millberry copper wire at the office",
    caption: "Millberry (lal maal)",
  },
  {
    src: "/images/copper-cable.jpg",
    alt: "Copper telewire and cable scrap",
    caption: "Telewire",
  },
  {
    src: "/images/enameled-wire.jpg",
    alt: "Armature copper from motors and windings",
    caption: "Armature",
  },
] as const;

export const officePhoto = {
  src: "/images/stock-industrial-metal.jpg",
  alt: "Industrial metal work connected with the Panipat office",
} as const;

/** @deprecated Use officePhoto, kept as alias for older imports */
export const yardPhoto = officePhoto;

export const dealSteps = [
  {
    title: "Offer",
    text: "Say whether the lot is millberry (lal maal), telewire, or armature copper, and roughly how much there is. A photograph can start the conversation.",
  },
  {
    title: "Inspection",
    text: "On-site inspection at the Panipat office looks at the metal, what is attached to it, and whether the lot is one form or several.",
  },
  {
    title: "Weighment",
    text: "Transparent weighment is taken at the office. The quantity in the settlement is that weight.",
  },
  {
    title: "Settlement",
    text: "The rate is agreed for the lot that was seen and weighed. Graded with care. Settled with clarity.",
  },
] as const;

export const processNotes = [
  {
    title: "Photographs help",
    text: "A clear picture of the lot can start the talk. It does not fix a grade or a rate. That waits for on-site inspection.",
  },
  {
    title: "One name, many lots",
    text: "Two loads called millberry, telewire, or armature can still be different metal. Paint, tin, iron, and burning change the grade even when the word is the same.",
  },
  {
    title: "No card rate",
    text: "This website does not list prices. Copper moves with the day, and the office prices what it can see and weigh.",
  },
] as const;

export const gradeTerms = [
  {
    name: "Millberry",
    metal: "Copper",
    text: `Also called lal maal. Bare, bright, unalloyed copper wire with no insulation and no heavy burning. We procure this grade at the Panipat office. Purity ${purity}.`,
  },
  {
    name: "Telewire",
    metal: "Copper",
    text: `Copper conductor from telephone and communication cable. Purity ${purity} on the recovered copper.`,
  },
  {
    name: "Armature",
    metal: "Copper",
    text: `Copper recovered from motor armatures and stator windings. Purity ${purity}.`,
  },
] as const;

export const faqs = [
  {
    question: "Do you publish copper rates online?",
    answer:
      "No. A rate is fixed after transparent on-site inspection and weighment at the Panipat office. Two lots with the same name can still be different metal.",
  },
  {
    question: "Can I send a photograph and get a firm price?",
    answer:
      "A photograph can start the conversation. It does not settle the grade or the rate. That waits for the metal on site.",
  },
  {
    question: "What materials does the office take?",
    answer:
      "Copper scrap only: millberry (lal maal), telewire, and armature copper. We procure lal maal (copper millberry) along with telewire and armature. Materials are supplied at 99.9%+ purity with transparent inspection and accurate weighment.",
  },
  {
    question: "What is lal maal?",
    answer:
      "Lal maal is the common trade name for copper millberry: bare bright copper wire with no insulation. We procure lal maal at the Panipat office after on-site inspection and transparent weighment.",
  },
  {
    question: "What purity do you supply?",
    answer:
      "Copper products are supplied at 99.9%+ purity where the graded lot allows.",
  },
  {
    question: "What should I say before I bring a load?",
    answer:
      "The form (millberry, telewire, or armature), the condition, a rough quantity, and whether the lot is already at Panipat or still to be brought.",
  },
  {
    question: "Where can I connect with you?",
    answer:
      "The office is in Panipat (GT Karnal Road, near Different Gym, opposite Geeta Ashram). Sales offices are at Netaji Subhash Place, Delhi 110034, and Rama Vihar, New Delhi 110081, Delhi NCR. GSTIN 06AAICV0763E1ZF. Call +91 99278 48855, email parth@rastogiassociates.com, or use the contact page.",
  },
  {
    question: "How do I send an enquiry?",
    answer:
      "Call +91 99278 48855, email parth@rastogiassociates.com, WhatsApp the same number, or submit the enquiry form on the contact page.",
  },
] as const;

export const industries = [
  {
    title: "Cable and wire",
    text: "Millberry and related bare copper for works that draw wire or build cable.",
  },
  {
    title: "Telecom and communication",
    text: "Telewire and recovered copper from telephone and data cable.",
  },
  {
    title: "Transformers and motors",
    text: "Armature copper from coils, stators, and scrap motors.",
  },
  {
    title: "Foundries and melting",
    text: "Graded copper lots for a melt that needs a known feed.",
  },
  {
    title: "Rod and rolling",
    text: "Sorted millberry and bright wire for a melt that feeds rod and conductor.",
  },
] as const;

export const parties = [
  {
    title: "Workshops and factories",
    text: "Copper offcuts, telewire arisings, and armature windings from a job.",
  },
  {
    title: "Collectors and aggregators",
    text: "Copper already gathered as millberry, telewire, or armature lots.",
  },
  {
    title: "Buyers of scrap",
    text: "Melting shops and buyers that take a quality-graded copper lot.",
  },
] as const;

export const briefing = [
  {
    title: "Metal",
    text: "Copper. If you are unsure, say what the piece was used for.",
  },
  {
    title: "Form",
    text: "Millberry (lal maal), telewire, or armature copper.",
  },
  {
    title: "Condition",
    text: "Clean or burnt, any iron or plastic attached, any enamel or insulation left on.",
  },
  {
    title: "Quantity",
    text: "A rough weight is enough: a few bags, a tempo, or a number of tonnes.",
  },
  {
    title: "Where it is",
    text: "Already at Panipat, or still to be brought to the office.",
  },
] as const;

export const materialOptions = [
  "Lal maal / Millberry copper",
  "Telewire",
  "Armature copper",
  "Not sure yet",
] as const;

export const materials: {
  id: string;
  name: string;
  tone: MaterialTone;
  image?: string;
  alt?: string;
  summary: string;
  detail: string;
  forms: { name: string; note: string; purity?: string }[];
}[] = [
  {
    id: "copper",
    name: "Copper",
    tone: "copper",
    image: "/images/stock-copper-wire.jpg",
    alt: "Bare bright millberry copper wire",
    summary: `Millberry, telewire, and armature copper, purity ${purity}.`,
    detail:
      `We deal in quality-graded copper with transparent inspection and accurate weighment. From millberry and telewire to armature copper, every lot is graded with care at the Panipat office. All copper products are supplied at ${purity} purity.`,
    forms: [
      {
        name: "Millberry (lal maal)",
        note: `Also called lal maal. Bare, bright, unalloyed copper wire. No insulation and no heavy burning. We procure this grade. Purity ${purity}.`,
        purity,
      },
      {
        name: "Telewire",
        note: `Copper conductor from telephone and communication cable. Purity ${purity} on the recovered copper.`,
        purity,
      },
      {
        name: "Armature",
        note: `Copper from motor armatures and stator windings. Purity ${purity} after enamel and paper are allowed for.`,
        purity,
      },
    ],
  },
];

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Organization"],
  "@id": `${siteUrl}/#business`,
  name: company.legalName,
  alternateName: [company.shortName, company.hindiName],
  description: company.description,
  url: siteUrl,
  telephone: company.phoneTel,
  email: company.email,
  vatID: company.gstin,
  taxID: company.gstin,
  logo: `${siteUrl}/images/shri-roop-logo-v3.png`,
  image: `${siteUrl}/images/shri-roop-logo-v3.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.streetAddress,
    addressLocality: company.locality,
    addressRegion: company.region,
    postalCode: company.postalCode,
    addressCountry: company.countryCode,
  },
  areaServed: [
    {
      "@type": "AdministrativeArea",
      name: "Panipat, Haryana",
    },
    {
      "@type": "City",
      name: "Panipat",
    },
    {
      "@type": "City",
      name: "Delhi",
    },
    {
      "@type": "City",
      name: "New Delhi",
    },
    {
      "@type": "AdministrativeArea",
      name: "Delhi NCR",
    },
  ],
  department: offices.map((office) => {
    const place =
      office.id === "panipat"
        ? {
            locality: "Panipat",
            region: "Haryana",
            postalCode: "132101",
          }
        : office.id === "nsp"
          ? {
              locality: "Delhi",
              region: "Delhi",
              postalCode: "110034",
            }
          : {
              locality: "New Delhi",
              region: "Delhi",
              postalCode: "110081",
            };

    return {
      "@type": "LocalBusiness",
      name: `${company.shortName} · ${office.label}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: office.lines.slice(0, -2).join(", "),
        addressLocality: place.locality,
        addressRegion: place.region,
        postalCode: place.postalCode,
        addressCountry: company.countryCode,
      },
      telephone: company.phoneTel,
      hasMap: mapsSearchUrl(office.mapsQuery),
    };
  }),
  hasMap: mapsSearchUrl(),
  knowsAbout: [
    "Copper scrap",
    "Lal maal",
    "Millberry copper",
    "Telewire",
    "Armature copper",
    "99.9% purity copper",
    "Procurement of lal maal",
  ],
};
