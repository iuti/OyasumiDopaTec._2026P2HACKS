# ライフベスト（`app/`）

試運用アプリ。技術の決定は `docs/decisions/011-lifebest-tech-stack.md`、仕様はドライブの「02_要件 / 仕様書：ライフベスト（試運用）」。

## よく使うコマンド

`app/` で実行する。

| やること | コマンド |
|---|---|
| 入れる | `npm install` |
| 手元で動かす | `npm run dev`（http://localhost:3000） |
| Cloudflare と同じ環境で動かす | `npm run preview`（http://localhost:8787） |
| 型を確かめる | `npm run typecheck` |
| lint | `npm run lint` |
| テスト（関数） | `npm test` |
| テスト（画面） | `npm run e2e`（初回は `npx playwright install chromium`） |
| プレビュー URL に対して画面のテスト | `E2E_BASE_URL=https://… npm run e2e` |

## 置き場所

- 画面：`src/app/`（`/`・`/new`・`/p/[id]/edit`・`/p/[id]`・`/p/[id]/opengraph-image`）
- 型：`src/lib/types.ts`。画面はこの型だけを見て作る
- 仮のデータ：`src/lib/placeholder.ts`（#47 の API ができたら置きかえる）

## Cloudflare につなぐ（1回だけ、人の作業）

1. Cloudflare のダッシュボードで「Workers & Pages」→「作成」→「Git リポジトリをインポート」を選び、このリポジトリを選ぶ（初めてのときは Cloudflare の GitHub アプリの許可を求められる。リポジトリの持ち主が許可する）
2. 設定を次のようにする
   - プロジェクト名：`lifebest`（`wrangler.jsonc` の `name` と同じにする）
   - ルートディレクトリ：`app`
   - ビルドコマンド：`npx opennextjs-cloudflare build`
   - デプロイコマンド：`npx opennextjs-cloudflare deploy`
   - 本番以外のブランチのデプロイコマンド：`npx opennextjs-cloudflare upload`
   - 本番ブランチ：`main`
3. つないだあとに出した PR には、Cloudflare がプレビュー URL をコメントする。`main` の固定 URL は `https://lifebest.<アカウントのサブドメイン>.workers.dev`
