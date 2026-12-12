import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";
import { company } from "@/lib/site";

type Crumb = {
  name: string;
  path: string;
};

export function Breadcrumbs({
  current,
  currentPath,
}: {
  current: string;
  currentPath: string;
}) {
  const items: Crumb[] = [
    { name: "Home", path: "/" },
    { name: current, path: currentPath },
  ];

  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          {items.map((item, index) => {
            const last = index === items.length - 1;
            return (
              <li key={item.path}>
                {last ? (
                  <span aria-current="page">{item.name}</span>
                ) : (
                  <Link href={item.path}>{item.name}</Link>
                )}
              </li>
            );
          })}
        </ol>
        <span className="sr-only">
          {company.shortName} — {current}
        </span>
      </nav>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </>
  );
}
