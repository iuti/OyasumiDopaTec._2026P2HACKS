# 011: 試運用アプリ「ライフベスト」を、Next.js の Web アプリにして Cloudflare に置く

- 日付：2026-12-02
- 変更：2026-12-02 Next.js の Cache Components（`cacheComponents`）は OpenNext の Cloudflare 版で動かないので使わない（`docs/troubleshooting.md`）。ISR のキャッシュは R2 ではなく静的ファイルから読む形にして、準備するものを減らした（#46）
- 決めた人：作る案（ライフベスト）はこうのすけ（#44 の投票が3案同票になり、こうのすけが選んだ）。技術の選び方は AI の提案（この PR のレビューで決める）

## 決めたこと

企画書と仕様書（画面・データの流れ・作る順番）はドライブの試運用フォルダにある：[企画書](https://docs.google.com/document/d/1KFJprSg2ry_EA1oj6_D_RNpG-7Av-mrZT1a7dHVylJg/edit)、[仕様書](https://docs.google.com/document/d/1Rj4Po0alsCPKCHcShl3K3OROf73RI-xiUuowuLrcoAE/edit)。

- **形**：スマホで使う Web アプリ（ホーム画面に追加できる PWA）。ネイティブアプリにはしない。
- **言語・フレームワーク**：TypeScript、Next.js（App Router）、Tailwind CSS。動きは Motion（旧 Framer Motion）。
- **置き場所**：Cloudflare Workers（Next.js は OpenNext の Cloudflare 版で動かす）。GitHub とつなぐ Workers Builds で、PR ごとにプレビュー URL を出す。
- **データ**：Cloudflare D1（SQLite）に Drizzle ORM でアクセスする。写真やジャケットの画像は Cloudflare R2。
- **ログイン**：最初は作らない。ページを作ると「編集用の秘密のリンク」を出し、それを持っている人だけが直せる。アカウントは、マイページや殿堂が要るところまで進んだら足す。
- **シェア画像**：公開ページごとに OGP 画像（X の横長カード）をサーバーで作る（`next/og`、Cloudflare で動かなければ `@cf-wasm/og`）。
- **曲の検索**：iTunes Search API（キー不要で、ジャケットと30秒の試聴が取れる）。本は Google Books API。映画・場所などは、そのお題を作るときに選ぶ。
- **AI インタビュー**：Claude の API を、サーバー側から `fetch` で呼ぶ（キーは Worker の Secret）。モデルの分け方は [010](010-llm-in-review-bot.md) と同じ考え方。
- **テスト**：Vitest（関数）と Playwright（画面）。
- アプリのコードはリポジトリの `app/` に置く（`tools/` のボットと分ける）。

## 理由

- この企画の中心は「シェアされたリンクを、見る人が登録もインストールもなしで開ける」こと。見る側は必ず Web になるので、作る側も同じ Web にして1つのコードで両方作る。
- OGP 画像と、ページごとの `<meta>` をサーバーで作れることが必須。Next.js はこれを標準で持っていて、AI も一番書き慣れている。
- チームはすでに Cloudflare（こうのすけのアカウント）で NEMU を動かしている。新しいサービスのアカウントを増やさずに、ホスティング・DB・画像置き場・PR ごとのプレビューまでそろう。フィードバックを速く回すために、プレビュー URL を出しやすいことを重視した（[005](005-feedback-loop.md)）。
- ログインを後回しにすると、レビューする人が準備なしで「作る→シェアする」まで3手で試せる。
- iTunes Search API はキーも審査も要らないので、最初のお題「人生を変えた一曲」をすぐ作れる。

## 検討したほかの案

- **Next.js ＋ Vercel ＋ Supabase**：Next.js とプレビューの相性は一番よく、ログインもすぐ作れる。ただし Vercel と Supabase の2つのアカウントが増え、無料プランの決まりも確認が要る。Cloudflare で `next/og` やビルドがうまく動かなかったら、こちらに切り替える。
- **ネイティブアプリ（React Native / Flutter）**：触り心地は一番よいが、見る側に Web が別に要る。試してもらうのにもインストールが必要になり、フィードバックが遅くなる。
- **Vite の SPA ＋ Hono の API**：軽いが、ページごとの OGP をサーバーで出す仕組みを自分で作ることになる。

## 影響（変わること・注意すること）

- Cloudflare 側で、このリポジトリを Workers Builds につなぐ必要がある（こうのすけの Cloudflare アカウントで、リポジトリの持ち主の梅さんが Cloudflare の GitHub アプリを許可する）。
- 試すときは、OpenNext で `next/og` が動くかを最初に確かめる（動かなければ `@cf-wasm/og` に替える）。
- iTunes Search API は1分あたりの回数に上限がある（目安20回）。検索結果はサーバー側で少しのあいだ覚えておく。
- 実在の人を載せるので、人物カードには「名前を出さない」「イニシャルにする」を最初から付ける。
- 技術スタックは `AGENTS.md` の「技術スタック」と `docs/setup.md` に書いた。起動・テストのコマンドは、最初の実装の PR で書き足す。
