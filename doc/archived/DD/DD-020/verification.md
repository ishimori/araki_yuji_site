# DD-020 修正検証レポート

確認日: 2026-05-01
環境: Windows 11 / Playwright Chromium / `python -m http.server 8765`（127.0.0.1）

## 検証手順

1. ローカルHTTPサーバーを起動（`python -m http.server 8765 --bind 127.0.0.1`）
2. Playwright で各ページを開き，全PDFリンクに対し `fetch(href, { method: 'HEAD' })` を実行
3. ステータスコード 200 かつ `Content-Type: application/pdf` を「OK」と判定
4. ユーザー報告のPDF（`荒木ら201605生物育成概念.pdf`）について実際にブラウザで開いて表示確認

## ページ別結果

| ページ | PDFリンク | OK | NG | External | 判定 |
|--------|---------:|---:|---:|---------:|:---:|
| achievement.html | 6 | 6 | 0 | 0 | ✅ PASS |
| farm.html | 22 | 21 | 0 | 1 | ✅ PASS |
| access.html | 1 | 1 | 0 | 0 | ✅ PASS |
| **合計** | **29** | **28** | **0** | **1** | **✅ PASS** |

External 1件（farm.html）は埼玉大学広報誌へのフルURLリンクで本DDの対象外。

## ユーザー報告分の視覚的確認

### 該当箇所（achievement.html 論文セクション）

リンクをハイライト表示して位置を可視化:

![achievement.html link highlighted](bug020-after-achievement-link-highlighted.png)

赤枠内 — 論文「中学校技術科の生物育成教育における生物生産の基礎概念に関する分析」の `pdf` リンクが正常にDOM上に存在し，到達可能。

### PDF実機表示

リンクをクリック相当のナビゲーションを行いブラウザのPDFビューアでレンダリング:

![PDF opened](bug020-after-pdf-opened.png)

- 表紙に `[研究論文] 中学校技術科の生物育成教育における生物生産の基礎概念に関する分析`
- 著者: 荒木祐二，飯島恵理，大谷忠，谷田親彦，安藤明伸，入江隆，上野耕史，中西康雅，東原貴志，山﨑淳，久保田豊和（HTML側の著者表記と一致）
- 全10ページが正常にレンダリング

## 確認結果サマリー

| 種別 | 件数 | Before（修正前） | After（修正後） | エビデンス手段 | 判定 |
|------|----:|----------------|----------------|--------------|:---:|
| achievement.html PDFリンク | 6 | 全件 404（ローカル不在） | 全件 200 / application/pdf | Playwright + fetch HEAD | PASS |
| farm.html PDFリンク | 21 | 全件 404 | 全件 200 / application/pdf | Playwright + fetch HEAD | PASS |
| access.html PDFリンク | 1 | 404 | 200 / application/pdf | Playwright + fetch HEAD | PASS |
| ユーザー報告分PDF表示 | 1 | クリックで 404 | PDFビューアで正常表示 | Playwright スクリーンショット | PASS |

**修正内容**: オリジナルサイトから不足PDF 28件をUTF-8パーセントエンコード経由で取得し `agroecology/pdf/` へ集約。HTML側の `href="X.pdf"` を `href="pdf/X.pdf"` に書き換え（完全一致置換）。
