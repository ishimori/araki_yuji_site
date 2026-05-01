# DD-020: PDF切れリンク修正

| 作成日 | 更新日 | ステータス |
|--------|--------|------------|
| 2026-05-01 | 2026-05-01 | 完了 |

> アプローチ: バグ修正・ライトパス（画面ロジックではなく単純なリンク切れのため）
> エビデンス: テスト出力（HTTP HEADリクエストでリンク到達性を検証）

## 概要

`agroecology/` 配下のHTMLに記述されたPDFリンクのうち，ローカルにファイルが存在しないものが計28件ある。ユーザーが業績ページで「中学校技術科の生物育成教育における生物生産の基礎概念に関する分析」のPDFを開こうとして404となったことで発覚。

| ページ | 件数 | 例 |
|--------|------|------|
| achievement.html | 6 | `荒木ら201605生物育成概念.pdf` ほか |
| farm.html | 21 | `202603manabinomadoIXII.pdf` ほか連載・収穫祭ニューズレター |
| access.html | 1 | `campusmap1.pdf` |

詳細は [missing-pdfs.md](DD-020/missing-pdfs.md)。

## 原因分析

DD-019（2026-04-29完了）でルート直下の画像・PDFを `pdf/` `images/` 等のサブフォルダに整理したが，本28件はそもそも当初からローカルにダウンロードされていなかった。HTML側はルート直下を相対参照しているため，DD-019前から既にリンク切れ状態だった可能性が高い（DD-019で生まれた問題ではない）。

> 詳細: [cause-analysis.md](DD-020/cause-analysis.md)

## 修正方針

1. オリジナルサイト `https://park.saitama-u.ac.jp/~agroecology/` から不足PDF 28件をPython urllib（UTF-8パーセントエンコード）でダウンロード
2. すべて `agroecology/pdf/` に配置（DD-019の整理方針に合わせる）
3. HTML側のリンクを `href="ファイル名.pdf"` → `href="pdf/ファイル名.pdf"` に書き換え（完全一致置換）
4. （Phase 0で全件取得可能と判明したため，「取得不能時の方針」は不要）

## 対象ファイル

| ファイル | 変更内容 |
|---------|---------|
| `agroecology/achievement.html` | 6箇所の `href="〜.pdf"` を `href="pdf/〜.pdf"` に書き換え |
| `agroecology/farm.html` | 21箇所の `href="〜.pdf"` を `href="pdf/〜.pdf"` に書き換え |
| `agroecology/access.html` | 1箇所（`campusmap1.pdf`）を書き換え |
| `agroecology/pdf/` | 不足PDFを最大28件追加 |

## エビデンス配置

```
doc/DD/DD-020/
  missing-pdfs.md       # リンク切れPDFの完全リスト（パス・参照HTML・行番号）
  cause-analysis.md     # 原因分析（DD-019との関係，相対パス問題）
  verification.md       # 修正後検証（HEADリクエスト一覧 + 画面確認）
```

## タスク一覧

### Phase 0: 調査・スコープ確定

- [x] 不足PDFリスト確定（[missing-pdfs.md](DD-020/missing-pdfs.md) を作成）
- [x] オリジナルサイトに各PDFが存在するか HEAD リクエストで確認
  - 結果: **28件すべてオリジナルに存在し，取得可能**（ユーザー報告分含む）
  - 当初curl経由で3件を404と誤判定したが，原因はBash経由の日本語URL文字化け（Shift-JIS→curl）
  - Pythonの `urllib.parse.quote` でUTF-8パーセントエンコードしてGETしたところ全件200 OK
- [x] [cause-analysis.md](DD-020/cause-analysis.md) 作成（DD-019との関係を明確化）
- [x] 😈 **Devil's Advocate調査**
  - 日本語ファイル名はBash/curlで送信時に文字化けする → Python urllib で対処（DA-1）
  - PDFリンクの有無でfarm.htmlレイアウトが変わらないか → 取得後HTMLは表示要素を増減させていないため影響なし（DA-2）
  - 既に `pdf/` プレフィクス付きのリンクを誤って `pdf/pdf/` にしないか → 置換は完全一致 `href="<name>"` 限定なので対象外（DA-3）

### Phase 1: PDFダウンロード・配置・リンク書き換え

- [x] オリジナルサイトから不足PDFを `agroecology/pdf/` にダウンロード（28/28件成功）
- [x] 取得できなかったPDFがあれば一覧化してログに記載 → なし
- [x] `agroecology/achievement.html`: 6件書き換え
- [x] `agroecology/farm.html`: 21件書き換え
- [x] `agroecology/access.html`: 1件書き換え
- [x] 🔬 **機械検証**: `python doc/DD/DD-020/verify_links.py` → `OK 40件 / NG 0件 / External 2件`
- [x] 😈 **DA批判レビュー**: Phase 0 DAレビューに統合（DA-3 で `pdf/pdf/` 重複を排除する完全一致置換を採用）

### Phase 2: 修正後エビデンス・検証

- [x] [verification.md](DD-020/verification.md) 作成
  - Playwright + `fetch HEAD` で 28/28件 200 OK / application/pdf 確認
  - ユーザー報告分PDFをブラウザで開いて表示確認（[bug020-after-pdf-opened.png](DD-020/bug020-after-pdf-opened.png)）
- [x] 関連DD（DD-019）の参照記述があれば更新 → DD-019との関係は cause-analysis.md に記載済み（リグレッションではない旨明確化）

## ログ

### 2026-05-01
- DD作成
- 現状監査: achievement.html 6件・farm.html 21件・access.html 1件のPDFリンク切れを確認
- 業績ページの「中学校技術科の生物育成教育における生物生産の基礎概念に関する分析」（`荒木ら201605生物育成概念.pdf`）でユーザーが現象を確認
- **Phase 0 完了**:
  - オリジナル到達性確認: 当初Bash+curlで3件404判定→原因は日本語URL文字化け．Python urllib で再検証し**全28件200 OK**を確認（ユーザー指摘により再検証）
  - 28件すべて `agroecology/pdf/` にダウンロード完了（合計約120MB追加）
  - DA調査結果は本体のPhase 0タスクに記載
- **Phase 1 完了**:
  - リンク書き換えスクリプト [`DD-020/rewrite_pdf_links.py`](DD-020/rewrite_pdf_links.py) を作成・実行
  - achievement.html: 6件，farm.html: 21件，access.html: 1件（計28件）の `href="X.pdf"` → `href="pdf/X.pdf"` 書き換え完了
  - 機械検証 [`DD-020/verify_links.py`](DD-020/verify_links.py): ローカル参照40件すべて存在，リンク切れ0件
- **Phase 2 完了**:
  - `python -m http.server 8765`（127.0.0.1）でローカルサーブ
  - Playwright Chromium で achievement / farm / access の3ページを開き，全PDFリンクに対し `fetch HEAD` を実行 → 28/28件 200 OK / application/pdf
  - ユーザー報告分PDF（`荒木ら201605生物育成概念.pdf`）をブラウザで開き表示確認 — 表紙のタイトル・著者がHTML記載と一致
  - エビデンス: [`verification.md`](DD-020/verification.md), `bug020-after-achievement-link-highlighted.png`, `bug020-after-pdf-opened.png`
  - サーバー停止確認済み

---

## DA批判レビュー記録

### Phase 0 DA批判レビュー

**DA観点:** 不足リソースの取得可否判定が誤ると，対応すべきリンクを「対応不要」と誤って結論付けてしまう

| # | 発見した問題/改善点 | 重要度 | 再現手順 | DA観点 | 対応 |
|---|-------------------|--------|----------|--------|------|
| 1 | curl + Bash heredoc 経由で日本語URLを送ると Shift-JIS → 不正バイト列となり 404 を返す。検証ツール選定の落とし穴 | 高 | `curl -I "$BASE/荒木ら201605生物育成概念.pdf"` → 404 / Python `urllib.parse.quote` 経由 → 200 | 検証手段そのものの信頼性 | ✅Python urllib に切り替え |
| 2 | 取得不能と誤判定したPDFを早期に「リンク削除」と決め打ちしていたら，ユーザー報告分のPDFを永遠に欠落させていた | 高 | Phase 0 で「取得不能時はリンク削除」フローに即進んでいたケース | スコープ確定の早計 | ✅ユーザー指摘で再検証→全件取得可能と判明 |
| 3 | `pdf/` プレフィクス重複の懸念（既存 `href="pdf/X.pdf"` を再書換） | 中 | 置換ロジックが部分一致の場合 `href="pdf/X.pdf"` → `href="pdf/pdf/X.pdf"` | 置換ロジックの厳密性 | ✅完全一致 `href="<name>"` のみ対象（重複なし） |
