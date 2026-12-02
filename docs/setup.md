# 開発環境のセットアップ

## 全員共通

1. Git をインストールする
2. VS Code をインストールする
3. このリポジトリを clone する

   ```bash
   git clone <このリポジトリのURL>
   ```

4. 使う AI エージェントに、レビュー依頼ボットの URL（オンボーディング資料にある）を1回登録する。登録の仕方は `tools/review-bot/README.md`

## 技術スタック別

### ライフベスト（`app/`）

1. Node.js 22 以上をインストールする
2. `cd app && npm install`
3. `npm run dev` で http://localhost:3000 が開けば OK
4. 画面のテストを手元で動かすときは、1回だけ `npx playwright install chromium`

ほかのコマンドと Cloudflare へのつなぎ方は `app/README.md`。
