import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { MetalPhoto } from "@/components/MetalPhoto";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { productListJsonLd } from "@/lib/schema";
import { briefing, gallery, materials, products, purity } from "@/lib/site";

export const metadata = pageMetadata("/materials");

export default function MaterialsPage() {
  return (
    <>
      <JsonLd data={productListJsonLd()} />
      <PageHero
        kicker="Materials"
        title="Copper scrap, graded with care."
        lede={`Quality-graded copper at ${purity} purity: Millberry (lal maal), Telewire, and Armature. We procure lal maal with transparent inspection and accurate weighment at Panipat.`}
        breadcrumbLabel="Materials"
        breadcrumbPath="/materials"
      />

      <section className="section" id="products">
        <div className="wrap">
          <p className="kicker">Products</p>
          <h2>What we deal in, at {purity} purity.</h2>
          <p className="measure">
            Three copper grades for workshops, collectors, and melting shops:
            Millberry (lal maal), Telewire, and Armature. We procure lal maal
            (copper millberry) with the same care as every other lot.
          </p>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id} id={product.id}>
                <MetalPhoto
                  src={product.image}
                  alt={product.alt}
                  sizes="(max-width: 860px) 100vw, 33vw"
                />
                <div className="product-copy">
                  <p className="product-purity">Purity {product.purity}</p>
                  <h3>{product.name}</h3>
                  {"alsoKnownAs" in product && product.alsoKnownAs ? (
                    <p className="product-aka">
                      Also known as {product.alsoKnownAs}
                    </p>
                  ) : null}
                  <p>{product.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section grade-section band-sand">
        <div className="wrap">
          <p className="kicker">
            On site
          </p>
          <h2>Forms the office sees.</h2>
          <ul className="grade-photos">
            {gallery.map((photo) => (
              <li key={photo.caption}>
                <figure>
                  <MetalPhoto
                    src={photo.src}
                    alt={photo.alt}
                    sizes="(max-width: 720px) 50vw, 16vw"
                  />
                  <figcaption>
                    {photo.caption}
                    <span>Purity {purity}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {materials.map((material, index) => (
        <section
          className={index % 2 === 1 ? "section band-sand" : "section"}
          id={material.id}
          key={material.id}
        >
          <div className="wrap material-layout">
            <div className="material-sticky">
              <p className="kicker">Material</p>
              <h2>{material.name}</h2>
              <p className="product-purity material-purity">Purity {purity}</p>
              {material.image && material.alt ? (
                <MetalPhoto
                  src={material.image}
                  alt={material.alt}
                  sizes="(max-width: 860px) 100vw, 360px"
                  className="photo-frame material-swatch"
                />
              ) : (
                <div
                  className={`swatch swatch-${material.tone} material-swatch`}
                  aria-hidden="true"
                />
              )}
            </div>
            <div>
              <p className="measure">{material.detail}</p>
              <dl className="defs">
                {material.forms.map((form) => (
                  <div key={form.name}>
                    <dt>
                      {form.name}
                      {form.purity ? (
                        <span className="form-purity">{form.purity}</span>
                      ) : null}
                    </dt>
                    <dd>{form.note}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="wrap prose-grid">
          <div>
            <p className="kicker">
              Before you come
            </p>
            <h2>What to tell the office.</h2>
          </div>
          <ol className="check-list">
            {briefing.map((item) => (
              <li key={item.title}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section band-dark">
        <div className="wrap prose-grid">
          <p className="kicker kicker-on-dark">
            Rates
          </p>
          <div>
            <h2>A rate is not listed here.</h2>
            <p className="hero-lede measure rate-note">
              Purity is {purity} across copper grades. Rates still move with
              the day. The office prices what it can see and weigh, with
              transparent inspection and accurate weighment.
            </p>
            <div className="actions">
              <Link className="btn btn-copper" href="/contact">
                Contact Our Team
              </Link>
              <Link className="btn btn-ghost" href="/grades">
                Grade names
              </Link>
              <Link className="btn btn-ghost" href="/process">
                Process
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
