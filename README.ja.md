[English](README.md) | 日本語

# `@kandotrun/ui`

二宮 貫（Kan Ninomiya）が制作するツール・Web サービスのための、ゼロ依存・厳格 CSP 対応 CSS デザインシステム＆AI エージェント向け UI スキルです。`send.2-38.com`（`kandotrun/send`）と `giga-site.com`（`kandotrun/ai-slop`）、`txt.2-38.com`（`kandotrun/txt`）の実装から抽出した **Shadcn の構造 × Bootstrap 2 のやわらかい光沢 × `txt` の青アクセント** を 1 つの標準仕様に統合しています。

## 特長

- **完全ゼロ依存**: 外部フォント・CDN・JS フレームワーク不要。`css/kan-ui.css` を 1 ファイル読み込むだけで完結します。
- **厳格 CSP / Trusted Types 準拠**: インライン `<style>`・`style=""`・CSS 内 `url()`（data URI 含む）を一切使いません。`style-src 'self'`・`require-trusted-types-for 'script'` 環境でそのまま動作します。
- **ライト＆ダーク両対応**: OS 設定（`prefers-color-scheme`）に自動追従し、`<html data-theme="light|dark">` で手動切替も可能です。
- **WCAG AA コントラスト＆アクセシビリティ**: 青を 3 段（非文字印 `--kan-brand`・文字 `--kan-accent`・光沢塗り `--kan-accent-fill`）に分離し、44px タッチターゲット、`scroll-padding-top`、`forced-colors`、`prefers-reduced-motion` に対応しています。
- **AI エージェント向けスキル同梱**: [`skills/kan-ui/SKILL.md`](skills/kan-ui/SKILL.md) を他リポジトリのワーカーに読ませるだけで、一貫した UI を実装できます。

## ディレクトリ構成

```text
css/
  tokens.css       # 色・サーフェス・ボーダー・微光沢グラデ＆シャドウ・タイポ・余白・角丸・モーション
  base.css         # 最小リセット・フォーカス可視化・本文・見出し・リンク・モノスペース・モーション抑制
  components.css   # ボタン・カード・well・入力欄・タブ・ドロップゾーン・バッジ・アラート・トースト・プログレス・ダイアログ・コピー枠・JA/EN切替・ヘッダ／フッタ
  kan-ui.css       # 上記 3 ファイルを結合した配布用バンドル
skills/
  kan-ui/SKILL.md  # AI エージェント向け実装ガイド・トークン表・NG 例・厳格 CSP / 375px チェックリスト
docs/
  design-system.md # 設計思想、ライト／ダーク設計、send・giga-site・txt からの抽出根拠
preview/           # 日英（JA/EN）＆ライト／ダーク切替付きコンポーネント見本＋実画面ミニ見本（厳格 CSP）
```

## 使い方

### 1. CSS を読み込む

静的サイトへそのまま配置する場合:
```html
<link rel="stylesheet" href="/css/kan-ui.css" />
```

npm / バンドラーで GitHub から導入する場合:
```bash
npm install github:kandotrun/ui
```

```css
@import "@kandotrun/ui";
/* または個別レイヤー */
@import "@kandotrun/ui/css/tokens.css";
@import "@kandotrun/ui/css/base.css";
@import "@kandotrun/ui/css/components.css";
```

### 2. ライト／ダーク切替（任意）

`data-theme` を指定しなければ OS 設定に自動追従します。手動で切り替える場合は `<html>` の属性を更新します。

```js
document.documentElement.dataset.theme = "dark"; // または "light"
```

### 3. AI エージェントで再利用する

各プロジェクトの `AGENTS.md` から [`skills/kan-ui/SKILL.md`](skills/kan-ui/SKILL.md) を参照するか、リポジトリへコピーしてワーカーへ渡してください。

## ローカルプレビューと検証

```bash
npm install
npm run build      # css/tokens.css + base.css + components.css から css/kan-ui.css を生成
npm run check      # バンドル一致・未定義変数ゼロ・url() ゼロ・WCAG AA コントラスト・厳格 CSP を検証
npm run preview    # 厳格 CSP ヘッダー付きで preview/ を起動 (http://127.0.0.1:4173)
npm test           # check + 単体テスト + Playwright E2E（1280px/375px × JA/EN × Light/Dark）
```

## Feedback / 要望・不具合報告

不具合報告や機能要望は、人間・AI エージェントのどちらからでも統一窓口へ送れます（個人情報や API キーなどの秘密情報は含めないでください）。

- 仕様・Web 案内: https://kan.2-38.com/feedback
- AI エージェント向けスキル: https://kan.2-38.com/SKILL.md
- 公開 MCP: `https://kan.2-38.com/mcp`（`get_feedback_challenge` → `submit_feedback`、`project: "kandotrun/ui"`）

## ライセンス

[MIT](LICENSE)
