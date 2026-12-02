import { describe, expect, it } from "vitest";
import { hashEditKey, newEditKey, newPageId, verifyEditKey } from "./edit-key";

describe("編集用の秘密", () => {
  it("作った秘密はハッシュと合い、違う秘密は合わない", async () => {
    const key = newEditKey();
    const hash = await hashEditKey(key);
    expect(key).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(await verifyEditKey(key, hash)).toBe(true);
    expect(await verifyEditKey(newEditKey(), hash)).toBe(false);
    expect(await verifyEditKey("", hash)).toBe(false);
    expect(await verifyEditKey(null, hash)).toBe(false);
  });

  it("ページ ID は10文字で、毎回ちがう", () => {
    const ids = new Set(Array.from({ length: 1000 }, newPageId));
    expect(ids.size).toBe(1000);
    for (const id of ids) expect(id).toMatch(/^[a-z2-9]{10}$/);
  });
});
