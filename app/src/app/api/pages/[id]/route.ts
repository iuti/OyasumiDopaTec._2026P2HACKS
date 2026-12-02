import { getDb } from "@/db/client";
import { getPage, updatePage } from "@/db/pages";
import { updatePageInput } from "@/lib/page-input";

// 編集用の秘密は X-Edit-Key ヘッダーで受け取る（URL に入れるとログに残るため）。
const EDIT_KEY_HEADER = "x-edit-key";

export async function GET(request: Request, ctx: RouteContext<"/api/pages/[id]">) {
  const { id } = await ctx.params;
  const result = await getPage(await getDb(), id, request.headers.get(EDIT_KEY_HEADER));
  if (!result) return Response.json({ error: "not_found" }, { status: 404 });
  return Response.json(result, { headers: { "cache-control": "no-store" } });
}

export async function PATCH(request: Request, ctx: RouteContext<"/api/pages/[id]">) {
  const { id } = await ctx.params;
  const body = await request.json().catch(() => null);
  const patch = updatePageInput.safeParse(body ?? {});
  if (!patch.success) {
    return Response.json({ error: "invalid_input", issues: patch.error.issues }, { status: 400 });
  }
  const result = await updatePage(await getDb(), id, request.headers.get(EDIT_KEY_HEADER), patch.data);
  if (!result.ok) {
    const status = result.reason === "not_found" ? 404 : 403;
    return Response.json({ error: result.reason }, { status });
  }
  return Response.json({ page: result.page });
}
