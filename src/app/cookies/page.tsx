import { LegalDocument } from "@/components/LegalDocument";
import { pageMetadata } from "@/lib/metadata";
import { cookiesDoc } from "@/lib/legal";

export const metadata = pageMetadata("/cookies");

export default function CookiesPage() {
  return <LegalDocument doc={cookiesDoc} />;
}
