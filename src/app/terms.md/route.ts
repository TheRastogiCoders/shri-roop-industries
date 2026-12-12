import { buildTermsMarkdown, markdownResponse } from "@/lib/seo";

export function GET() {
  return markdownResponse(buildTermsMarkdown());
}
