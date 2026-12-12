import { buildPrivacyMarkdown, markdownResponse } from "@/lib/seo";

export function GET() {
  return markdownResponse(buildPrivacyMarkdown());
}
