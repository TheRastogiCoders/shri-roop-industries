import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { contactPageJsonLd } from "@/lib/schema";
import {
  company,
  mapsEmbedUrl,
  mapsSearchUrl,
  offices,
} from "@/lib/site";

export const metadata = pageMetadata("/contact");

const panipatOffice = offices.find((office) => office.id === "panipat")!;
const delhiOffices = offices.filter((office) => office.id !== "panipat");

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageJsonLd()} />
      <PageHero
        kicker="Contact"
        title="Visit the Panipat office."
        lede="Bring millberry, telewire, or armature copper to Panipat for on-site inspection and transparent weighment. Delhi NCR offices are for sales talk. Call, WhatsApp, or send an enquiry."
        breadcrumbLabel="Contact"
        breadcrumbPath="/contact"
      />

      <section className="section">
        <div className="wrap contact-grid">
          <div className="plate">
            <p className="kicker kicker-on-dark">Visit address</p>
            <address className="office-block office-featured">
              <p className="office-label">{panipatOffice.label}</p>
              <p className="address-lines">
                {panipatOffice.lines.map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </p>
              <a
                className="link-arrow light"
                href={mapsSearchUrl(panipatOffice.mapsQuery)}
              >
                Open office directions
              </a>
            </address>

            <p className="kicker kicker-on-dark office-split">Delhi offices</p>
            <div className="office-list">
              {delhiOffices.map((office) => (
                <address className="office-block" key={office.id}>
                  <p className="office-label">{office.label}</p>
                  <p className="address-lines">
                    {office.lines.map((line) => (
                      <span key={line}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </p>
                  <a
                    className="link-arrow light"
                    href={mapsSearchUrl(office.mapsQuery)}
                  >
                    Directions
                  </a>
                </address>
              ))}
            </div>

            <p className="contact-phone">
              <a href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>
            </p>
            <p className="contact-email">
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
            <p className="contact-email">
              GSTIN <span>{company.gstin}</span>
            </p>
            <div className="actions">
              <a className="btn btn-copper" href={`tel:${company.phoneTel}`}>
                Call
              </a>
              <a
                className="btn btn-ghost"
                href={`https://wa.me/${company.phoneWhatsApp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
              <a className="btn btn-ghost" href={`mailto:${company.email}`}>
                Email
              </a>
            </div>
            <p className="fine">
              Bring the metal to the Panipat office. Use Netaji Subhash Place
              or Rama Vihar when you need the Delhi counter.
            </p>
          </div>
          <EnquiryForm />
        </div>
      </section>

      <section className="section map-section">
        <div className="wrap">
          <p className="kicker">
            Office map
          </p>
          <h2>Panipat office on the map.</h2>
          <div className="map-wrap">
            <iframe
              title="Map of the Shri Roop Industries office in Panipat"
              src={mapsEmbedUrl(panipatOffice.mapsQuery)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <p className="map-caption">
              GT Karnal Road, Panipat, Haryana, 132101. Near Different Gym,
              opposite Geeta Ashram. GSTIN {company.gstin}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
