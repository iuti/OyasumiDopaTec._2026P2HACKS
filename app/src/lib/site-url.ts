import { headers } from "next/headers";

/**
 * いま開かれている URL の先頭（https://〜）を返す。
 * プレビューと本番で URL が変わるので、OGP 画像の URL はリクエストのホストから作る。
 */
export async function siteUrl(): Promise<URL> {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto =
    h.get("x-forwarded-proto") ?? (host.startsWith("localhost") || host.startsWith("127.") ? "http" : "https");
  return new URL(`${proto}://${host}`);
}
