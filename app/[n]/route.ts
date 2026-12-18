// /tomorrow/10 -> issue No. 10
import { allIssues } from "@/lib/issues";
import { htmlResponse, renderIssue } from "@/lib/render";
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return allIssues().map((i) => ({ n: String(i.n) }));
}
export async function GET(_req: Request, ctx: { params: Promise<{ n: string }> }) {
  const { n } = await ctx.params;
  const all = allIssues();
  const issue = all.find((i) => String(i.n) === n);
  if (!issue) return new Response("Not found", { status: 404 });
  return htmlResponse(renderIssue(issue, all));
}
