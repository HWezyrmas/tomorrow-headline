// /tomorrow -> the current issue
import { allIssues } from "@/lib/issues";
import { htmlResponse, renderIssue } from "@/lib/render";
export const dynamic = "force-static";
export function GET() {
  const all = allIssues();
  return htmlResponse(renderIssue(all[0], all, true));
}
