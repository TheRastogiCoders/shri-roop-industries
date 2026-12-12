import Image from "next/image";
import Link from "next/link";
import { DealSteps } from "@/components/DealSteps";
import { IndustryList } from "@/components/IndustryList";
import { JsonLd } from "@/components/JsonLd";
import { MetalPhoto } from "@/components/MetalPhoto";
import { Ticker } from "@/components/Ticker";
import { pageMetadata } from "@/lib/metadata";
import { productListJsonLd } from "@/lib/schema";
import {
  company,
  gallery,
  materials,
  officePhoto,
  purity,
  samples,
} from "@/lib/site";

export const metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <>
      <JsonLd data={productListJsonLd()} />
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <Image
            src="/images/yard-road.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-bg-img"
          />
        </div>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker kicker-on-dark">Samalkha · Delhi NCR</p>
            <p className="hero-hindi" lang="hi">
              {company.hindiName}
            </p>
            <h1>
              Copper &amp; Aluminium.
              <br />
              <em>Graded with care. Settled with clarity.</em>
            </h1>
            <p className="hero-lede">
              {company.legalName} deals in copper and aluminium scrap, offering
              quality-graded materials with transparent inspection and accurate
              weighment. From Millberry and Telewire to Armature copper, we
              focus on straightforward transactions and dependable business
              relationships.
            </p>
            <ul className="hero-points" aria-label="At a glance">
              <li>{purity} Purity</li>
              <li>On-site Inspection</li>
              <li>Transparent Weighment</li>
            </ul>
            <div className="actions">
              <Link className="btn btn-copper" href="/materials">
                Explore Our Materials
              </Link>
              <Link className="btn btn-ghost" href="/contact">
                Contact Our Team
              </Link>
            </div>
          </div>
          <aside className="samples" aria-label="Copper grades dealt in">
            <p className="samples-label">What we take</p>
            {samples.map((sample) => (
              <article className="sample" key={sample.metal}>
                <MetalPhoto
                  src={sample.image}
                  alt={sample.alt}
                  sizes="(max-width: 860px) 100px, 120px"
                  priority
                />
                <div>
                  <strong>{sample.metal}</strong>
                  <p>{sample.line}</p>
                </div>
              </article>
            ))}
          </aside>
        </div>
        <Ticker />
      </section>

      <section className="spec-band" aria-label="At a glance">
        <dl className="wrap spec-strip">
          <div>
            <dt>Company</dt>
            <dd>{company.legalName}</dd>
          </div>
          <div>
            <dt>GSTIN</dt>
            <dd>{company.gstin}</dd>
          </div>
          <div>
            <dt>Offices</dt>
            <dd>Netaji Subhash Place — Rama Vihar</dd>
          </div>
        </dl>
      </section>

      <section className="section">
        <div className="wrap intro-grid">
          <div>
            <p className="kicker">
              <span>01</span> The house
            </p>
            <h2>The metal is graded at this office.</h2>
          </div>
          <div className="intro-copy">
            <p>
              {company.legalName} deals in copper and aluminium scrap —
              quality-graded materials with transparent inspection and accurate
              weighment at the Samalkha office.
            </p>
            <p>
              From Millberry and Telewire to Armature copper, we focus on
              straightforward transactions and dependable business
              relationships. GSTIN {company.gstin}.
            </p>
            <Link className="link-arrow" href="/about">
              About the company
            </Link>
          </div>
        </div>
      </section>

      <section className="section band-dark" id="metals">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker kicker-on-dark">
                <span>02</span> On site
              </p>
              <h2>What the office takes.</h2>
            </div>
            <Link className="link-arrow light" href="/grades">
              Grade names
            </Link>
          </div>
          <div className="metal-rows">
            {materials.map((material) => (
              <article className="metal-row" key={material.id}>
                {material.image && material.alt ? (
                  <MetalPhoto
                    src={material.image}
                    alt={material.alt}
                    sizes="220px"
                  />
                ) : (
                  <div
                    className={`swatch swatch-${material.tone}`}
                    aria-hidden="true"
                  />
                )}
                <div>
                  <p className="metal-index">{material.index}</p>
                  <h3>{material.name}</h3>
                  <p>{material.summary}</p>
                  <ul className="chip-list">
                    {material.forms.map((form) => (
                      <li key={form.name}>{form.name}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-sand" id="industries">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">
                <span>03</span> Industries
              </p>
              <h2>Where this metal is used.</h2>
            </div>
            <Link className="link-arrow" href="/industries">
              The trades
            </Link>
          </div>
          <p className="measure">
            Graded copper and aluminium lots move into the trades that melt,
            draw, wind, or recover them. Those same trades bring scrap back.
          </p>
          <IndustryList />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">
            <span>04</span> A deal
          </p>
          <div className="section-head">
            <h2>How a lot is settled.</h2>
          </div>
          <p className="measure">
            Graded with care. Settled with clarity. Rates are fixed at the
            office after inspection and weighment — not listed on this website.
          </p>
          <ul className="grade-photos floor-photos">
            {gallery.map((photo) => (
              <li key={photo.caption}>
                <figure>
                  <MetalPhoto
                    src={photo.src}
                    alt={photo.alt}
                    sizes="(max-width: 720px) 50vw, 20vw"
                  />
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <figure className="yard-figure">
            <MetalPhoto
              src={officePhoto.src}
              alt={officePhoto.alt}
              sizes="(max-width: 1180px) 100vw, 1180px"
              className="photo-frame yard-photo"
              priority
            />
          </figure>
          <DealSteps />
        </div>
      </section>

      <section className="section band-dark yard">
        <div className="wrap">
          <p className="kicker kicker-on-dark">
            <span>05</span> The offices
          </p>
          <h2>Connect in Delhi.</h2>
          <p className="measure">
            Reach the sales office at Netaji Subhash Place, Delhi 110034, or
            the office at Rama Vihar, New Delhi 110081. Addresses and a map
            are on the contact page.
          </p>
          <div className="actions">
            <Link className="btn btn-copper" href="/contact">
              Contact
            </Link>
            <Link className="btn btn-ghost" href="/materials">
              Materials
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
