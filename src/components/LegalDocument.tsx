import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import {
  cookiesDoc,
  legalUpdated,
  privacyDoc,
  termsDoc,
  type LegalDoc,
} from "@/lib/legal";

const related = [privacyDoc, termsDoc, cookiesDoc];

export function LegalDocument({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHero
        kicker={doc.kicker}
        title={doc.title}
        lede={doc.lede}
        breadcrumbLabel={doc.title}
        breadcrumbPath={doc.path}
      />

      <section className="section">
        <div className="wrap legal-layout">
          <p className="legal-updated">Last updated: {legalUpdated}</p>
          <div className="legal-sections">
            {doc.sections.map((section, index) => (
              <article className="legal-section" key={section.title}>
                <p className="kicker">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {section.title}
                </p>
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={`${section.title}-${paragraphIndex}`}>{paragraph}</p>
                ))}
                {section.bullets ? (
                  <ul className="legal-list">
                    {section.bullets.map((item, itemIndex) => (
                      <li key={`${section.title}-b-${itemIndex}`}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>

          <nav className="legal-related" aria-label="Other legal pages">
            <p className="footer-heading">Also see</p>
            <ul className="footer-list">
              {related
                .filter((item) => item.slug !== doc.slug)
                .map((item) => (
                  <li key={item.path}>
                    <Link href={item.path}>{item.title}</Link>
                  </li>
                ))}
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
