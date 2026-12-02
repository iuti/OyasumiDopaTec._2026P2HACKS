import { defineConfig } from "drizzle-kit";

// マイグレーションの SQL を作るだけに使う（`npm run db:generate`）。
// 当てるのは wrangler（`npm run db:migrate:local` / `db:migrate:remote`）。
export default defineConfig({
  dialect: "sqlite",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
});
