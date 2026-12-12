import Link from "next/link";
import { company, nav, offices, purity } from "@/lib/site";
import { Logo } from "./Logo";

const explore = [
  { href: "/", label: "Home" },
  ...nav.filter((link) => link.href !== "/contact"),
  { href: "/contact", label: "Contact" },
];

const materials = [
  { href: "/materials#millberry", label: "Millberry" },
  { href: "/materials#telewire", label: "Telewire" },
  { href: "/materials#armature", label: "Armature" },
  { href: "/materials#aluminium", label: "Aluminium" },
  { href: "/materials", label: "All materials" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div className="footer-intro">
          <Link
            href="/"
            className="footer-brand-link"
            aria-label={company.shortName}
          >
            <Logo className="footer-logo" />
          </Link>
          <p className="footer-tagline">
            Copper and aluminium scrap at {purity} purity. Graded with care.
            Settled with clarity at the Samalkha office, with sales across Delhi
            NCR.
          </p>
          <p className="hindi footer-hindi" lang="hi">
            {company.hindiName}
          </p>
          <div className="footer-cta">
            <a
              className="btn btn-copper footer-call"
              href={`tel:${company.phoneTel}`}
            >
              Call
            </a>
            <a
              className="btn btn-line footer-whatsapp"
              href={`https://wa.me/${company.phoneWhatsApp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
          <p className="footer-direct">
            <a href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <p className="footer-direct">GSTIN {company.gstin}</p>
        </div>

        <div className="footer-columns">
          <div className="footer-col">
            <p className="footer-heading">Addresses</p>
            <ul className="footer-office-cards">
              {offices.map((office) => (
                <li key={office.id} className="footer-office-card">
                  <span className="footer-office-label">{office.label}</span>
                  <span className="footer-office-lines">
                    {office.lines.map((line) => (
                      <span key={line} className="footer-office-line">
                        {line}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <p className="footer-contact-links">
              <a href={`mailto:${company.email}`}>{company.email}</a>
              <Link href="/contact">Map &amp; enquiry</Link>
            </p>
          </div>

          <div className="footer-col">
            <p className="footer-heading">Products</p>
            <ul className="footer-list">
              {materials.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-heading">Company</p>
            <ul className="footer-list">
              {explore.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-heading">Legal</p>
            <ul className="footer-list">
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms of Use</Link>
              </li>
              <li>
                <Link href="/cookies">Cookie Policy</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-base-wrap">
        <div className="wrap footer-base">
          <p className="footer-copy">© 2026 {company.legalName}</p>
          <p className="footer-meta">
            <span>Samalkha · Delhi · India</span>
            <span className="footer-dot" aria-hidden="true">
              ·
            </span>
            <span>GSTIN {company.gstin}</span>
            <span className="footer-dot" aria-hidden="true">
              ·
            </span>
            <Link href="/privacy">Privacy</Link>
            <span className="footer-dot" aria-hidden="true">
              ·
            </span>
            <Link href="/terms">Terms</Link>
            <span className="footer-dot" aria-hidden="true">
              ·
            </span>
            <Link href="/cookies">Cookies</Link>
            <span className="footer-dot" aria-hidden="true">
              ·
            </span>
            <a href="/sitemap.xml">Sitemap</a>
            <span className="footer-dot" aria-hidden="true">
              ·
            </span>
            <a href="/llms.txt">llms.txt</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
