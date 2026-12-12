import { LegalDocument } from "@/components/LegalDocument";
import { pageMetadata } from "@/lib/metadata";
import { termsDoc } from "@/lib/legal";

export const metadata = pageMetadata("/terms");

export default function TermsPage() {
  return <LegalDocument doc={termsDoc} />;
}
