// 編集用の秘密。ページの持ち主だけが知っている。サーバーにはハッシュだけを保存する。

const ID_ALPHABET = "23456789abcdefghijkmnpqrstuvwxyz"; // 読み間違えやすい 0 1 l o を外す

function randomBytes(length: number): Uint8Array {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return bytes;
}

/** URL に出すページ ID（10文字、約50ビット）。 */
export function newPageId(): string {
  return Array.from(randomBytes(10), (b) => ID_ALPHABET[b % ID_ALPHABET.length]).join("");
}

/** 並べるものの ID。 */
export function newItemId(): string {
  return crypto.randomUUID();
}

/** 編集用の秘密（256ビット、URL に入れられる base64url）。 */
export function newEditKey(): string {
  const bytes = randomBytes(32);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

export async function hashEditKey(key: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** 秘密がハッシュと合うか。長さが同じ文字列どうしを、途中で止めずに比べる。 */
export async function verifyEditKey(key: string | null | undefined, hash: string): Promise<boolean> {
  if (!key) return false;
  const actual = await hashEditKey(key);
  if (actual.length !== hash.length) return false;
  let diff = 0;
  for (let i = 0; i < actual.length; i++) diff |= actual.charCodeAt(i) ^ hash.charCodeAt(i);
  return diff === 0;
}
