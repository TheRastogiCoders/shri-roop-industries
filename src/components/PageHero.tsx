import { Breadcrumbs } from "@/components/Breadcrumbs";

export function PageHero({
  kicker,
  title,
  lede,
  breadcrumbLabel,
  breadcrumbPath,
}: {
  kicker: string;
  title: string;
  lede: string;
  breadcrumbLabel?: string;
  breadcrumbPath?: string;
}) {
  return (
    <header className="page-hero">
      <div className="wrap page-hero-inner">
        {breadcrumbLabel && breadcrumbPath ? (
          <Breadcrumbs current={breadcrumbLabel} currentPath={breadcrumbPath} />
        ) : null}
        <p className="kicker kicker-on-dark">{kicker}</p>
        <h1>{title}</h1>
        <p className="hero-lede">{lede}</p>
      </div>
    </header>
  );
}
