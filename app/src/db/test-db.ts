import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { getPlatformProxy } from "wrangler";
import { createDb } from "./client";

/** テスト用に、まっさらなローカル D1 を作ってマイグレーションを当てる。 */
export async function createTestDb() {
  const proxy = await getPlatformProxy<CloudflareEnv>({ persist: false });
  const dir = join(process.cwd(), "drizzle");
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
    const statements = readFileSync(join(dir, file), "utf8")
      .split("--> statement-breakpoint")
      .map((s) => s.trim())
      .filter(Boolean);
    for (const sql of statements) await proxy.env.DB.prepare(sql).run();
  }
  return { db: createDb(proxy.env.DB), dispose: () => proxy.dispose() };
}
