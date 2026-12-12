import { buildCookiesMarkdown, markdownResponse } from "@/lib/seo";

export function GET() {
  return markdownResponse(buildCookiesMarkdown());
}
