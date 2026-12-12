import Link from "next/link";
import { DealSteps } from "@/components/DealSteps";
import { MetalPhoto } from "@/components/MetalPhoto";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { company, officePhoto, parties } from "@/lib/site";

export const metadata = pageMetadata("/about");

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About"
        title="Copper and aluminium, settled with clarity."
        lede={`${company.shortName} deals in copper and aluminium scrap from Samalkha, with sales offices across Delhi NCR. Quality-graded materials, transparent inspection, accurate weighment.`}
        breadcrumbLabel="About"
        breadcrumbPath="/about"
      />

      <section className="section">
        <div className="wrap">
          <div className="prose-grid">
            <p className="kicker">
              <span>01</span> The firm
            </p>
            <div className="measure">
              <p>
                {company.legalName} buys and supplies copper and aluminium
                scrap. Lots are received, looked at, weighed, and settled with
                care. Connect through the Delhi NCR offices on the contact
                page.
              </p>
              <p>
                From Millberry and Telewire to Armature copper — and graded
                aluminium — we focus on straightforward transactions and
                dependable business relationships. GSTIN {company.gstin}.
              </p>
            </div>
          </div>
          <figure className="yard-figure">
            <MetalPhoto
              src={officePhoto.src}
              alt={officePhoto.alt}
              sizes="(max-width: 1180px) 100vw, 1180px"
              className="photo-frame yard-photo"
            />
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">
            <span>02</span> The counter
          </p>
          <h2>Who the office deals with.</h2>
          <div className="parties">
            {parties.map((party) => (
              <article key={party.title}>
                <h3>{party.title}</h3>
                <p>{party.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-sand">
        <div className="wrap">
          <p className="kicker">
            <span>03</span> Settlement
          </p>
          <h2>Graded with care. Settled with clarity.</h2>
          <p className="measure">
            Nothing is priced from a photograph alone. Transparent inspection
            and accurate weighment decide the lot.
          </p>
          <DealSteps />
        </div>
      </section>

      <section className="section">
        <div className="wrap prose-grid">
          <p className="kicker">
            <span>04</span> Visit
          </p>
          <div className="measure">
            <p>
              Connect through the sales office at Netaji Subhash Place, Delhi,
              or the office at Rama Vihar, New Delhi. The addresses, GSTIN, a
              map, and an enquiry form are on the contact page.
            </p>
            <div className="actions">
              <Link className="btn btn-ink" href="/contact">
                Contact Our Team
              </Link>
              <Link className="btn btn-line" href="/materials">
                Explore Our Materials
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
