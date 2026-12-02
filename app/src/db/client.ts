import { getCloudflareContext } from "@opennextjs/cloudflare";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

export type Db = ReturnType<typeof createDb>;

export function createDb(d1: D1Database) {
  return drizzle(d1, { schema });
}

/** サーバー側（API・ページ）から D1 を使う。`next dev` でも wrangler のローカル D1 につながる。 */
export async function getDb(): Promise<Db> {
  const { env } = await getCloudflareContext({ async: true });
  return createDb(env.DB);
}
