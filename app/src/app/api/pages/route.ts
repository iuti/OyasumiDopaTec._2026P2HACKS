import { getDb } from "@/db/client";
import { createPage, UnknownTopicError } from "@/db/pages";
import { createPageInput } from "@/lib/page-input";

/** ページを作る。返した editKey は、ブラウザが覚えて編集画面の URL（#key=）に入れる。 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const input = createPageInput.safeParse(body ?? {});
  if (!input.success) {
    return Response.json({ error: "invalid_input", issues: input.error.issues }, { status: 400 });
  }
  try {
    const result = await createPage(await getDb(), input.data);
    return Response.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof UnknownTopicError) {
      return Response.json({ error: "unknown_topic" }, { status: 400 });
    }
    throw error;
  }
}
