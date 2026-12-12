import { LegalDocument } from "@/components/LegalDocument";
import { pageMetadata } from "@/lib/metadata";
import { privacyDoc } from "@/lib/legal";

export const metadata = pageMetadata("/privacy");

export default function PrivacyPage() {
  return <LegalDocument doc={privacyDoc} />;
}
