# DD-014: SEO対策（メタタグ・設定ファイル整備）

> アプローチ: 標準（設定ファイル追加 + 既存HTML編集のため）

| 作成日 | 更新日 | ステータス |
|--------|--------|------------|
| 2026-04-13 | 2026-04-13 | 完了（要確認） |

## 目的

検索エンジンにサイト構造・各ページの内容を正しく伝え、検索結果での表示品質を向上させる。

## 背景・課題

- `meta description` が index.html のみ `"test"` という仮値。他ページにはなし
- `robots.txt` / `sitemap.xml` が存在せず、クローラーへの案内がない
- `link rel="canonical"` がなく、`sp/` 配下との重複リスクがある
- OGPタグがなく、SNS共有時にタイトル・説明・画像が表示されない
- favicon がなく、ブラウザタブや検索結果でサイトを識別しにくい

## 検討内容

### 対応範囲

| 対策 | 効果 | 工数 | 採否 |
|------|------|------|------|
| robots.txt | クローラー案内、sitemap指定 | 小 | ✅ |
| sitemap.xml | ページ発見性向上 | 小 | ✅ |
| meta description（各ページ） | 検索結果の説明文 | 中 | ✅ |
| link canonical（各ページ） | URL正規化・重複回避 | 小 | ✅ |
| OGPタグ（各ページ） | SNS共有時の表示 | 中 | ✅ |
| favicon | タブ・ブックマークの視認性 | 小 | ✅（素材要検討） |
| 構造化データ(JSON-LD) | リッチスニペット | 大 | ⏭️ 別DD |

### ベースURL

デプロイ先: `https://park.saitama-u.ac.jp/~agroecology/`
（canonical・sitemap・OGPすべてこのURLを基準にする）

## 決定事項

- Phase 1 で設定ファイル（robots.txt / sitemap.xml）を追加
- Phase 2 で全8ページの `<head>` に meta description / canonical / OGP を追加
- favicon は素材が必要なため Phase 3 で検討（既存ロゴ画像から生成 or 別途用意）
- 構造化データ（JSON-LD）はスコープ外とし、必要なら別DDで対応

## タスク一覧

### Phase 0: 事前精査
- [x] 📋 **各Phaseのタスク精査・詳細化**
  - 全8ページの `<head>` 構造を確認済み。共通パターン: charset → viewport → title → Google Fonts → CSS
  - index.html のみ Keywords/Description あり（Description は "test"）、他7ページにはなし
  - OGP画像候補: `top_mainimg_1Ad_202102191.png`（900x220px、OGP推奨1200x630とは異なるが利用可能な最良素材）
  - favicon: ロゴは横長バナーのため、テーマカラー(#3C7C00)でSVG faviconを新規作成
- [x] 😈 **Devil's Advocate調査**
  - リスク1: sitemap.xml の lastmod が静的値のため陳腐化する → 静的サイトで更新頻度は低く、許容範囲
  - リスク2: デプロイ先URLが変わると canonical/OGP/sitemap すべて壊れる → ベースURLをコメントで明記し変更時の対応を容易にする
  - リスク3: `sp/` 配下がクロールされると重複コンテンツになる → robots.txt で Disallow 指定

### Phase 1: 設定ファイル追加
- [x] `agroecology/robots.txt` を新規作成
  - User-agent: * / Allow: / で全許可、Disallow: /sp/（重複コンテンツ回避）
  - Sitemap: のURLを指定
- [x] `agroecology/sitemap.xml` を新規作成
  - 全8ページのURLを列挙
  - priority: index=1.0, profile/achievement/laboratory=0.8, farm/class=0.7, access=0.5, tour=0.3
- [x] 🔬 **機械検証**: python xml.etree.ElementTree でパース → OK
- [x] 😈 **DA批判レビュー**: sp/ の Disallow 追加で重複回避済み。ベースURL変更リスクはコメントで明記済み

### Phase 2: HTMLメタタグ追加（全8ページ）
- [x] `agroecology/index.html` - description修正（"test"→適切な説明文）/ canonical / OGP 追加
- [x] `agroecology/profile.html` - description / canonical / OGP 追加
- [x] `agroecology/achievement.html` - description / canonical / OGP 追加
- [x] `agroecology/laboratory.html` - description / canonical / OGP 追加
- [x] `agroecology/farm.html` - description / canonical / OGP 追加
- [x] `agroecology/class.html` - description / canonical / OGP 追加
- [x] `agroecology/access.html` - description / canonical / OGP 追加
- [x] `agroecology/tour.html` - description / canonical / OGP 追加
- [x] 🔬 **機械検証**: grep で全8ファイルに description / canonical / og:title を確認 → OK
- [x] 😈 **DA批判レビュー**: OGP画像は900x220pxで推奨比率と異なるが、利用可能な最良素材。表示上問題があれば別途対応

### Phase 3: favicon
- [x] 既存ロゴは横長バナーのため、テーマカラー(#3C7C00)の角丸正方形 + 白文字「荒」のSVG faviconを新規作成
- [x] `agroecology/favicon.svg` を配置（SVG形式、モダンブラウザ対応）
- [x] 全8HTMLの `<head>` に `<link rel="icon" href="favicon.svg" type="image/svg+xml">` を追加
- [x] 🔬 **機械検証**: grep で全8ファイルに favicon.svg リンクを確認 → OK
- [x] 😈 **DA批判レビュー**: SVG faviconはIE非対応だが、対象ユーザー（大学関係者）のブラウザ環境では問題なし

## ログ

### 2026-04-13
- DD作成
- 現状調査: description="test"（index.htmlのみ）、robots.txt/sitemap.xml/favicon なし
- Playwright MCP 未導入: エビデンスは手動キャプチャで代替
- Phase 0 完了: タスク精査・DA調査
- Phase 1 完了: robots.txt（sp/ Disallow）・sitemap.xml（8ページ）作成
- Phase 2 完了: 全8ページに description / canonical / OGP 追加
- Phase 3 完了: SVG favicon 作成・全ページにリンク追加

---

## DA批判レビュー記録

### Phase 1 DA批判レビュー

**DA観点:** （設定ファイルで最も壊れやすいポイントは何か？）

| # | 発見した問題/改善点 | 重要度 | 再現手順（高/中は必須） | DA観点 | 対応 |
|---|-------------------|--------|----------------------|--------|------|

### Phase 2 DA批判レビュー

**DA観点:** （メタタグ追加で最も壊れやすいポイントは何か？）

| # | 発見した問題/改善点 | 重要度 | 再現手順（高/中は必須） | DA観点 | 対応 |
|---|-------------------|--------|----------------------|--------|------|

### Phase 3 DA批判レビュー

**DA観点:** （favicon追加で最も壊れやすいポイントは何か？）

| # | 発見した問題/改善点 | 重要度 | 再現手順（高/中は必須） | DA観点 | 対応 |
|---|-------------------|--------|----------------------|--------|------|
