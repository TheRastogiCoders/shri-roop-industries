export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://shriroopindustries.com"
).replace(/\/$/, "");

export const company = {
  legalName: "Shri Roop Industries Pvt. Ltd.",
  shortName: "Shri Roop Industries",
  hindiName: "श्री रूप इंडस्ट्रीज प्राइवेट लिमिटेड",
  description:
    "Copper and aluminium scrap in Samalkha, Panipat and Delhi NCR. Millberry, telewire, armature copper and graded aluminium at 99.9%+ purity with transparent inspection and accurate weighment.",
  streetAddress:
    "Khewat No. 1193, Khasra No. 70, NH-44, Near Different Gym, Opposite Geeta Ashram, GT Karnal Road",
  locality: "Samalkha",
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
    id: "samalkha",
    label: "Samalkha office — visit",
    lines: [
      "Khewat No. 1193, Khasra No. 70",
      "NH-44, Near Different Gym",
      "Opposite Geeta Ashram",
      "GT Karnal Road, Samalkha",
      "District Panipat, Haryana — 132101",
      "India",
    ],
    mapsQuery:
      "Near Different Gym, Opposite Geeta Ashram, GT Karnal Road, NH-44, Samalkha, Panipat, Haryana 132101",
  },
  {
    id: "nsp",
    label: "Sales Office — Netaji Subhash Place",
    lines: [
      "Netaji Subhash Place",
      "Sales Office",
      "Delhi — 110034",
      "India",
    ],
    mapsQuery: "Netaji Subhash Place, Delhi 110034",
  },
  {
    id: "rama-vihar",
    label: "Office",
    lines: ["Rama Vihar", "New Delhi — 110081", "India"],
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
  "Copper & aluminium scrap",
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
    line: `Purity ${purity}. Bare bright copper wire.`,
    image: "/images/stock-copper-wire.jpg",
    alt: "Bare bright millberry copper wire",
  },
  {
    metal: "Telewire",
    tone: "copper" as MaterialTone,
    line: `Purity ${purity}. Communication cable copper.`,
    image: "/images/copper-cable.jpg",
    alt: "Copper telewire and communication cable",
  },
  {
    metal: "Aluminium",
    tone: "alum" as MaterialTone,
    line: `Purity ${purity}. Graded aluminium scrap.`,
    image: "/images/aluminium-scrap.jpg",
    alt: "Graded aluminium scrap",
  },
] as const;

export const products = [
  {
    id: "millberry",
    name: "Millberry",
    metal: "Copper",
    tone: "copper" as MaterialTone,
    purity,
    image: "/images/stock-copper-wire.jpg",
    alt: "Bare bright millberry copper wire",
    summary: "Bare, bright, unalloyed copper wire with no insulation.",
    detail:
      "Millberry is bare bright copper wire — no insulation and no heavy burning. Supplied at 99.9%+ purity. Graded with care at the Samalkha office; weight and grade are fixed from the lot itself.",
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
      "Armature copper from motors, stators, and winding assemblies, including related enameled wire. Supplied at 99.9%+ purity. Paper, enamel, and iron attachments are allowed for on inspection.",
  },
  {
    id: "aluminium",
    name: "Aluminium scrap",
    metal: "Aluminium",
    tone: "alum" as MaterialTone,
    purity,
    image: "/images/aluminium-scrap.jpg",
    alt: "Graded aluminium scrap",
    summary: "Quality-graded aluminium scrap for foundry and trade.",
    detail:
      "Aluminium scrap graded at the Samalkha office with the same care as our copper lots — inspected on site, weighed transparently, and settled with clarity at 99.9%+ purity where the metal allows.",
  },
] as const;

export const gallery = [
  {
    src: "/images/stock-copper-wire.jpg",
    alt: "Bare bright millberry copper wire ready for trade",
    caption: "Millberry",
  },
  {
    src: "/images/copper-cable.jpg",
    alt: "Copper telewire and cable scrap",
    caption: "Telewire",
  },
  {
    src: "/images/enameled-wire.jpg",
    alt: "Enameled winding wire and armature copper",
    caption: "Armature",
  },
  {
    src: "/images/aluminium-scrap.jpg",
    alt: "Graded aluminium scrap",
    caption: "Aluminium",
  },
  {
    src: "/images/aluminium-ingot.jpg",
    alt: "Aluminium metal for trade",
    caption: "Aluminium lot",
  },
  {
    src: "/images/stock-copper-sheets.jpg",
    alt: "Copper metal at the Samalkha office",
    caption: "Copper lot",
  },
] as const;

export const officePhoto = {
  src: "/images/stock-industrial-metal.jpg",
  alt: "Industrial metal work connected with the Samalkha office",
} as const;

/** @deprecated Use officePhoto — kept as alias for older imports */
export const yardPhoto = officePhoto;

export const dealSteps = [
  {
    number: "01",
    title: "Offer",
    text: "Say whether the lot is copper or aluminium — millberry, telewire, armature, or aluminium scrap — and roughly how much there is. A photograph can start the conversation.",
  },
  {
    number: "02",
    title: "Inspection",
    text: "On-site inspection at the Samalkha office looks at the metal, what is attached to it, and whether the lot is one form or several.",
  },
  {
    number: "03",
    title: "Weighment",
    text: "Transparent weighment is taken at the office. The quantity in the settlement is that weight.",
  },
  {
    number: "04",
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
    text: "Two loads called millberry or aluminium scrap can still be different metal. Paint, tin, iron, and burning change the grade even when the word is the same.",
  },
  {
    title: "No card rate",
    text: "This website does not list prices. Copper and aluminium move with the day, and the office prices what it can see and weigh.",
  },
] as const;

export const gradeTerms = [
  {
    name: "Millberry",
    metal: "Copper",
    text: `Bare, bright, unalloyed copper wire with no insulation and no heavy burning. Purity ${purity}.`,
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
  {
    name: "Enameled wire",
    metal: "Copper",
    text: `Winding wire with the enamel still on it — often traded with armature lots. Copper purity ${purity}.`,
  },
  {
    name: "Aluminium scrap",
    metal: "Aluminium",
    text: `Quality-graded aluminium scrap for foundry and trade. Purity ${purity} where the metal allows.`,
  },
] as const;

export const faqs = [
  {
    question: "Do you publish copper or aluminium rates online?",
    answer:
      "No. A rate is fixed after transparent on-site inspection and weighment at the Samalkha office. Two lots with the same name can still be different metal.",
  },
  {
    question: "Can I send a photograph and get a firm price?",
    answer:
      "A photograph can start the conversation. It does not settle the grade or the rate. That waits for the metal on site.",
  },
  {
    question: "What materials does the office take?",
    answer:
      "Copper and aluminium scrap — including millberry, telewire, armature copper, and graded aluminium. Materials are supplied at 99.9%+ purity with transparent inspection and accurate weighment.",
  },
  {
    question: "What purity do you supply?",
    answer:
      "Copper and aluminium products are supplied at 99.9%+ purity where the graded lot allows.",
  },
  {
    question: "What should I say before I bring a load?",
    answer:
      "Whether it is copper or aluminium, the form (millberry, telewire, armature, or aluminium scrap), the condition, a rough quantity, and whether the lot is already at Samalkha or still to be brought.",
  },
  {
    question: "Where can I connect with you?",
    answer:
      "The office is in Samalkha, District Panipat (GT Karnal Road, near Different Gym, opposite Geeta Ashram). Sales offices are at Netaji Subhash Place, Delhi 110034, and Rama Vihar, New Delhi 110081 — Delhi NCR. GSTIN 06AAICV0763E1ZF. Call +91 99278 48855, email parth@rastogiassociates.com, or use the contact page.",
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
    text: "Armature copper and enameled winding wire from coils, stators, and scrap motors.",
  },
  {
    title: "Foundries and melting",
    text: "Graded aluminium and copper lots for a melt that needs a known feed.",
  },
  {
    title: "Rod and rolling",
    text: "Sorted millberry and bright wire for a melt that feeds rod and conductor.",
  },
] as const;

export const parties = [
  {
    title: "Workshops and factories",
    text: "Copper and aluminium offcuts, telewire arisings, and armature windings from a job.",
  },
  {
    title: "Collectors and traders",
    text: "Copper and aluminium already gathered — millberry, telewire, armature, or mixed aluminium lots.",
  },
  {
    title: "Buyers of scrap",
    text: "Traders and melting shops that take a quality-graded copper or aluminium lot.",
  },
] as const;

export const briefing = [
  {
    title: "Metal",
    text: "Copper or aluminium. If you are unsure, say what the piece was used for.",
  },
  {
    title: "Form",
    text: "Millberry, telewire, armature, enameled winding wire, or aluminium scrap.",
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
    text: "Already at Samalkha, or still to be brought to the office.",
  },
] as const;

export const materialOptions = [
  "Millberry copper",
  "Telewire",
  "Armature copper",
  "Enameled winding wire",
  "Aluminium scrap",
  "Not sure yet",
] as const;

export const materials: {
  id: string;
  index: string;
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
    index: "01",
    name: "Copper",
    tone: "copper",
    image: "/images/stock-copper-wire.jpg",
    alt: "Bare bright millberry copper wire",
    summary: `Millberry, telewire, and armature copper — purity ${purity}.`,
    detail:
      `We deal in quality-graded copper with transparent inspection and accurate weighment. From millberry and telewire to armature copper, every lot is graded with care at the Samalkha office. All copper products are supplied at ${purity} purity.`,
    forms: [
      {
        name: "Millberry",
        note: `Bare, bright, unalloyed copper wire. No insulation and no heavy burning. Purity ${purity}.`,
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
      {
        name: "Enameled wire",
        note: `Winding wire with the enamel still on it — traded with armature lots. Copper content graded to purity ${purity}.`,
        purity,
      },
    ],
  },
  {
    id: "aluminium",
    index: "02",
    name: "Aluminium",
    tone: "alum",
    image: "/images/aluminium-scrap.jpg",
    alt: "Graded aluminium scrap",
    summary: `Quality-graded aluminium scrap — purity ${purity}.`,
    detail:
      `Aluminium scrap is inspected on site and weighed transparently at the Samalkha office. Paint, iron inserts, and mixed alloy lots are graded with the lot. Supplied at ${purity} purity where the metal allows.`,
    forms: [
      {
        name: "Aluminium scrap",
        note: `Graded aluminium for foundry and trade. Purity ${purity} where the metal allows.`,
        purity,
      },
      {
        name: "Extrusion and section",
        note: `Window and door profiles and other sections. Purity ${purity} on the aluminium metal.`,
        purity,
      },
      {
        name: "Sheet and utensil",
        note: `Sheet offcuts, circles, and aluminium utensils. Purity ${purity}.`,
        purity,
      },
      {
        name: "Cast aluminium",
        note: `Castings and heavier pieces. Purity ${purity} where alloy and inserts allow.`,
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
      name: "Samalkha",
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
      office.id === "samalkha"
        ? {
            locality: "Samalkha",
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
    "Aluminium scrap",
    "Millberry copper",
    "Telewire",
    "Armature copper",
    "Enameled winding wire",
    "99.9% purity copper",
    "99.9% purity aluminium",
  ],
};
