import { describe, expect, it } from "vitest";
import { defaultTitle } from "./title";

describe("defaultTitle", () => {
  it("名前を入れた見出しを作る", () => {
    expect(defaultTitle("はやて")).toBe("はやての人生を変えた一曲");
  });

  it("名前が空なら「わたし」にする", () => {
    expect(defaultTitle("  ")).toBe("わたしの人生を変えた一曲");
  });
});
