import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { faqs } from "@/lib/site";

export const metadata = pageMetadata("/faq");

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <PageHero
        kicker="FAQ"
        title="Questions the office hears often."
        lede="Rates are not listed online. Grades wait for transparent on-site inspection and accurate weighment. Addresses and GSTIN are on the contact page."
        breadcrumbLabel="FAQ"
        breadcrumbPath="/faq"
      />

      <section className="section">
        <div className="wrap">
          <p className="kicker">
            <span>01</span> Answers
          </p>
          <h2>Before you bring a load.</h2>
          <div className="faq-list">
            {faqs.map((item) => (
              <details key={item.question} className="faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-dark">
        <div className="wrap prose-grid">
          <p className="kicker kicker-on-dark">
            <span>02</span> Still unsure
          </p>
          <div>
            <h2>Send an enquiry, or read the process.</h2>
            <p className="hero-lede measure rate-note">
              The enquiry form takes a name, a phone, and the material. The
              process page shows how a lot is settled once it reaches the
              Samalkha office.
            </p>
            <div className="actions">
              <Link className="btn btn-copper" href="/contact">
                Contact Our Team
              </Link>
              <Link className="btn btn-ghost" href="/process">
                Process
              </Link>
              <Link className="btn btn-ghost" href="/grades">
                Grades
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
