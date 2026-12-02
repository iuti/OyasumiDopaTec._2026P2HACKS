import type { Page } from "./types";

// 保存の仕組み（#47）ができるまで、画面を作るための仮のページ。
// #47 のあとは、デモのページ（#53）に置きかえる。
export const placeholderPage: Page = {
  id: "demo",
  topicId: "life-changing-song",
  title: "そうたの人生を変えた一曲",
  displayName: "そうた",
  theme: "magazine",
  visibility: "public",
  updatedAt: new Date("2026-12-02T00:00:00Z"),
  items: [
    {
      id: "1",
      kind: "song",
      title: "（曲名）",
      subtitle: "（アーティスト名）",
      imageUrl: null,
      previewUrl: null,
      comment: "受験の前の夜に、何度もくり返し聴いた。",
    },
    {
      id: "2",
      kind: "song",
      title: "（曲名）",
      subtitle: "（アーティスト名）",
      imageUrl: null,
      previewUrl: null,
      comment: "はじめて一人で行ったライブの一曲目。",
    },
    {
      id: "3",
      kind: "song",
      title: "（曲名）",
      subtitle: "（アーティスト名）",
      imageUrl: null,
      previewUrl: null,
      comment: "",
    },
  ],
};

export async function getPlaceholderPage(id: string): Promise<Page> {
  return { ...placeholderPage, id };
}
