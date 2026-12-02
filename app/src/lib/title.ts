/** 最初の見出し「〇〇の人生を変えた一曲」を作る。名前が空なら「わたし」にする。 */
export function defaultTitle(displayName: string): string {
  const name = displayName.trim() || "わたし";
  return `${name}の人生を変えた一曲`;
}
