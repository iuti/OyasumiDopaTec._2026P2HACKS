import { expect, test } from "@playwright/test";

test("トップから、つくる→編集→公開ページまで進める", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /変えた一曲は/ })).toBeVisible();

  await page.getByRole("link", { name: "つくる" }).click();
  await page.getByRole("textbox").fill("はやて");
  await expect(page.getByText("はやての人生を変えた一曲")).toBeVisible();
  await page.getByRole("button", { name: "はじめる" }).click();

  await expect(page).toHaveURL(/\/p\/demo\/edit$/);
  await page.getByRole("link", { name: "公開ページを見る" }).click();
  await expect(page.getByRole("link", { name: "自分のページをつくる" })).toBeVisible();
});

test("公開ページに OGP 画像の meta があり、画像が返る", async ({ page, request }) => {
  await page.goto("/p/demo");
  const ogImage = await page.locator('meta[property="og:image"]').getAttribute("content");
  // OGP 画像の URL は、いま開いているサーバーと同じホストを指す（localhost:3000 などに固定されない）
  expect(new URL(ogImage!).origin).toBe(new URL(page.url()).origin);
  const res = await request.get(ogImage!);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
});
