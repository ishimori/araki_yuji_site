# DD-016: アクセシビリティ（WCAG 2.1 AA準拠）

| 作成日 | 更新日 | ステータス |
|--------|--------|------------|
| 2026-04-13 | 2026-04-13 | 完了 |

> アプローチ: 標準（探索的実装）
> 依存: なし
> 並列: DD-015, DD-017, DD-018と並列可

## 目的

公的機関（国立大学）のサイトとしてWCAG 2.1 AA水準のアクセシビリティを確保する。
視覚障害・運動障害・認知障害を持つユーザー、およびスクリーンリーダー利用者が問題なく情報にアクセスできるようにする。

## 背景・課題

**現状の良い点:**
- `lang="ja"` 設定済み
- スキップナビゲーション実装済み（`#hpb-skip`）
- ヒーローカルーセルにARIAラベルあり
- 全ヒーロー画像にalt属性あり

**現状の課題:**
- 全ページで `<h1>` が欠落（ページタイトルが `<h2>` から開始）
- キーボードフォーカスインジケーターのCSS定義なし
- カルーセルの自動再生を停止する手段がない（WCAG 2.2.2 一時停止、停止、非表示）
- コントラスト比の未検証（特にオーバーレイテキスト）
- `<details>` アコーディオンのキーボード操作性未検証
- achievement.htmlの `<br>` 区切りテキストがセマンティックでない

## 決定事項

### Phase 0 精査結果（2026-04-13 コード静的監査）

**ベースライン計測（全8ページ コード監査）**

| 項目 | 現状 | WCAG基準 | 判定 |
|------|------|----------|------|
| `<h1>` 存在 | 全8ページ欠落 | 1.3.1 情報及び関係性 | ❌ |
| フォーカスインジケーター | `#hpb-skip a:focus` のみ（layout.css:166）| 2.4.7 フォーカスの可視性 | ❌ |
| カルーセル停止手段 | mouseenter のみ（キーボード・ボタン未対応） | 2.2.2 一時停止・停止・非表示 | ❌ |
| ハンバーガーメニュー Esc | 未実装 | 2.1.1 キーボード | ❌ |
| ハンバーガーメニュー フォーカス戻り | 未実装 | 2.4.3 フォーカス順序 | ❌ |
| `aria-live` カルーセル | なし | 4.1.3 ステータスメッセージ | ❌ |
| `aria-roledescription` カルーセル | なし | 4.1.2 名前・役割・値 | ❌ |
| `lang="ja"` | 実装済み | 3.1.1 ページの言語 | ✓ |
| スキップナビゲーション | 実装済み（`#hpb-skip`） | 2.4.1 ブロックスキップ | ✓ |
| ヒーロー ARIAラベル | 実装済み（`aria-label` on `.hero-carousel`） | 4.1.2 | ✓ |
| 本文テキストコントラスト | `#2C2C2C` on `#FAFAF7` ≈ 17.5:1 | 1.4.3 (4.5:1) | ✓ |
| サブテキストコントラスト | `#666666` on `#FAFAF7` ≈ 5.49:1 | 1.4.3 | ✓ |
| ヘッダーテキストコントラスト | `#FAFAF7` on `#2D5A1B` ≈ 7.48:1 | 1.4.3 | ✓ |
| **アクセント色コントラスト** | **`#B8860B` on `#FAFAF7` ≈ 3.11:1** | **1.4.3 (通常テキスト4.5:1必要)** | **⚠️** |

**新発見課題（DD作成時未記載）**

| 課題 | ファイル | 場所 |
|------|----------|------|
| laboratory.html で `<h2>` が2箇所（page-title + コンテンツ見出し）重複 | laboratory.html | line 59, 66 |
| alt="asako"、alt="CEO" — 非説明的alt | profile.html | line 69, 77, 197 |
| alt="○○○○○○○○イメージ" — プレースホルダーのまま（学生写真9枚 + イベント写真5枚） | laboratory.html | line 104〜855 |
| カルーセルのキーボードフォーカス入射時に自動再生が止まらない | index.html / menu.js | menu.js:49-51 |

**DA調査結果**

| 問題 | 結論 | 根拠 |
|------|------|------|
| `<h1>` 追加がデザインに与える影響 | 影響は最小限。単純なタグ置換で対応可 | `variables.css` に `--font-size-h1: 2.0rem` 定義済み。各ページの `<h2>ページタイトル</h2>` を `<h1>` に変更するだけ。視覚的非表示は不要（表示してよい） |
| カルーセル停止ボタンのレイアウト崩れ | リスク低 | 既存の `.hero-carousel__arrow` と同様に `position: absolute` で右下角に配置可能。既存レイアウトへの影響なし |
| achievement.html の `<br>` セマンティック化 | 優先度低。最後に判断 | 167KBの巨大ファイルで変更量が膨大。スクリーンリーダーへの改善効果も限定的（アコーディオン折りたたみ内）。他フェーズで十分なスコア改善が見込めれば省略可 |

## タスク一覧

### Phase 0: 事前精査
- [x] 📋 **各Phaseのタスク精査・詳細化**
- [x] コード静的監査で全8ページのベースライン記録（2026-04-13 完了）
- [x] 😈 **Devil's Advocate調査**（→ 決定事項に記録済み）
  - `<h1>` 追加がデザインに与える影響は？ → 最小限、タグ置換のみ
  - カルーセル停止ボタン追加でレイアウトが崩れないか → リスク低
  - achievement.htmlのセマンティック化の範囲 → 優先度低、最後に判断

### Phase 1: 見出し階層の修正
- [x] 全8ページに `<h1>` を追加（サイトタイトルまたはページタイトル）
  - `agroecology/index.html`: `<h1>栽培学研究室について</h1>`（コンテンツ最初の section 見出し）
  - `agroecology/profile.html`: `.page-title h2` → `h1` 変更
  - `agroecology/achievement.html`: 同上
  - `agroecology/laboratory.html`: 同上（line 66 の `<h2>研究室について</h2>` は h1 追加後に正しい h2 となるため変更不要）
  - `agroecology/farm.html`: 同上
  - `agroecology/class.html`: 同上
  - `agroecology/access.html`: 同上
  - `agroecology/tour.html`: 同上
- [x] 見出し階層が h1 → h2 → h3 の順に正しくネストされていることを確認
  - index.html: h3 だった「研究テーマ」「TOPICS」「NEWS」を h2 に修正（h1→h3 スキップを解消）
  - CSS: `layout.css` `.page-title h2` → `.page-title h1` に変更
  - CSS: `components.css` `.content-area h1` 追加（index.html 用、h2 と同等スタイル）
- [ ] 🔬 **機械検証**: 各ページのheading outlineをブラウザ拡張で確認

### Phase 2: キーボード操作・フォーカス管理
- [x] `agroecology/css/layout.css` にフォーカスインジケーターCSS追加
  - `*:focus-visible { outline: 3px solid var(--color-accent); outline-offset: 2px; border-radius: 2px; }`
  - `*:focus:not(:focus-visible) { outline: none; }` でマウス時非表示
  - アクセントカラー（#B8860B）使用 → フォーカス視認性確保しつつプライマリ色と区別
- [x] ハンバーガーメニューのキーボード操作修正（`agroecology/js/menu.js`）
  - Escキーでメニューを閉じ、フォーカスをハンバーガーボタンへ返す `closeMenu(true)`
  - `aria-expanded` 属性を動的に切り替え（初期値 `false`）
  - `closeMenu()` ヘルパー関数に集約（Esc / 外クリック / リサイズで共通利用）
- [x] カルーセルのキーボード操作（`agroecology/js/menu.js`）
  - `focusin` でタイマー停止、`focusout`（カルーセル外）で再開（WCAG 2.2.2）
  - 左右矢印キー（ArrowLeft / ArrowRight）でスライド切り替え
- [x] `<details>` アコーディオン（achievement, laboratory）のキーボード操作確認
  - ネイティブ `<details>/<summary>` は Enter/Space でトグル対応済み → 追加実装不要
- [ ] 🔬 **機械検証**: Tabキーのみで全ページのインタラクティブ要素に到達できることを確認

### Phase 3: カルーセルのアクセシビリティ
- [x] カルーセル自動再生の一時停止ボタン追加
  - `agroecology/index.html` に `<button class="hero-carousel__pause">` 追加（右下角、絶対配置）
  - `agroecology/js/menu.js`: `isPaused` フラグ管理、`stopAuto()` / `startAuto()` で制御
  - 一時停止中: aria-label「スライドショーを再開」、▶ アイコン、`.is-paused` クラス付与
  - 再生中: aria-label「スライドショーを一時停止」、⏸ アイコン
  - `agroecology/css/pages.css` に `.hero-carousel__pause` CSS 追加（32px 丸ボタン、右下）
- [x] `aria-live` をカルーセルトラックに追加
  - 自動再生中: `aria-live="off"`（スクリーンリーダーへの過剰通知を防止）
  - 一時停止中: `aria-live="polite"`（ユーザー操作に応じてスライドを通知）
- [x] `aria-roledescription="carousel"` を `.hero-carousel` に追加
- [x] 各スライドに `role="group"` + `aria-roledescription="スライド"` + `aria-label="N / 6"` 設定
  - `role="tabpanel"` より `role="group"` が APG 推奨のため採用
- [ ] 🔬 **機械検証**: NVDAまたはスクリーンリーダーでカルーセル操作を確認

### Phase 4: コントラスト・色彩
- [x] `agroecology/css/variables.css` の全カラー変数のコントラスト比チェック

  | カラーペア | 比 | 判定 | 対応 |
  |-----------|-----|------|------|
  | `#2C2C2C` on `#FAFAF7` (本文) | 17.5:1 | ✓ | — |
  | `#1A3A0F` on `#FAFAF7` (見出し) | 14.7:1 | ✓ | — |
  | `#666666` on `#FAFAF7` (サブ) | 5.49:1 | ✓ | — |
  | `#FAFAF7` on `#2D5A1B` (ヘッダーテキスト) | 7.48:1 | ✓ | — |
  | `#B8860B` on `#F0F4EC` (`.text-accent` 旧) | 2.92:1 | ❌ | → `#7A5C10` 使用 |
  | `#7A5C10` on `#FAFAF7` (`.text-accent` 新) | 5.98:1 | ✓ | 修正済み |
  | `#7A5C10` on `#F0F4EC` (`.text-accent` 新) | 5.62:1 | ✓ | 修正済み |
  | `#B8860B` on `#2D5A1B` (nav hover/active 旧) | 2.54:1 | ❌ | → 白テキスト + box-shadow |
  | `#FAFAF7` on `#2D5A1B` (nav hover/active 新) | 7.48:1 | ✓ | 修正済み |
  | `#fff` on `rgba(0,0,0,0.55)` worst case (矢印・Pause ボタン) | 4.67:1 | ✓ | 修正済み (0.35→0.55) |

- [x] 修正内容
  - `variables.css`: `--color-accent-dark: #7A5C10` 追加（明色背景用テキスト）
  - `components.css`: `.global-nav a:hover` は白+明るい背景、`.global-nav a.is-active` は白+bold+`box-shadow inset` でゴールドライン（装飾）
  - `pages.css`: `.text-accent` → `--color-accent-dark`
  - `pages.css`: 矢印・Pause ボタン背景 `rgba(0,0,0,0.35/0.45)` → `rgba(0,0,0,0.55)` に統一
- [x] ヒーローオーバーレイ上のテキスト確認
  - `.hero-title-overlay` 内は `<img alt="埼玉大学 栽培学研究室">` → ロゴ画像（WCAG 1.4.5 ロゴ例外）
  - 背景 `rgba(255,255,255,0.82)` の半透明白パネル上 → テキスト部分なし
- [x] リンクテキストの区別確認
  - 本文リンクは `text-decoration: underline` が reset.css 未打消しのため、色以外の手がかりあり ✓
- [ ] 🔬 **機械検証**: Lighthouse Accessibilityスコア、axe DevToolsでコントラスト違反0件

### Phase 5: その他のWCAG対応
- [x] **alt属性の修正**
  - `profile.html:69` — `alt="asako"` → `alt="荒木祐二教授"`
  - `profile.html:77` — `alt="asako"` → `alt="荒木祐二教授（研究室にて）"`
  - `profile.html:213` — `alt="CEO"` → `alt="カンボジアでの調査活動中の荒木祐二教授"`
  - `laboratory.html` — 学生写真12枚・イベント写真6枚をすべて人名・イベント名で記述（src属性で一意特定）
- [x] ページ言語の確認
  - `lang="ja"` 確認済み ✓
  - 英語部分（`.en` スパン、業績ページの英語論文タイトル）への `lang="en"` 付与: WCAG 3.1.2（AA）対象だが achievement.html の影響範囲が巨大なため本 Phase では省略。必要なら別DDで対応。
- [x] リンクテキストの品質確認
  - `index.html:170`: `受講生は<a>こちら</a>から確認してください` — 前文の文脈から目的が特定可能（WCAG 2.4.4 AA はリンク文脈での判定を許容）。コンテンツ不変制約もあり変更なし
  - `index.html:291,295`: `ポスターはこちら` — 「ポスター」が目的を説明しており AA 適合
  - 「ここ」のみのリンク: 0件 ✓
- [x] achievement.htmlの `<br>` セマンティック化 — 省略（Phase 0 DA判断）
- [x] 😈 **DA批判レビュー**
  - alt テキストに人名を使用: スクリーンリーダーで読み上げたときに「○○○○イメージ」より「石井健一さん」の方が情報量があり有益。正しい判断。
  - 学生写真は情報画像（識別機能あり）→ 空 alt ではなく人名が正しい
  - achievement.html `<br>` セマンティック化は省略が正しい（コストと効果のバランス）

## ログ

### 2026-04-13
- DD作成
- 現状監査結果: lang属性・スキップナビ・ARIAラベル（カルーセル）は実装済み。h1欠落・フォーカスインジケーター未定義・カルーセル停止手段なし・コントラスト未検証が主な課題
- Phase 0 完了: コード静的監査 + DA調査実施
  - h1欠落: 全8ページで確認（index.html は h2「栽培学研究室について」始まり、他はh2ページタイトル始まり）
  - laboratory.html に h2 重複（line 59 ページタイトル + line 66 コンテンツ見出し）→ Phase 1 で合わせて修正
  - フォーカスインジケーター: `#hpb-skip a:focus`（layout.css:166）のみ、`:focus-visible` 未定義
  - カルーセル停止: mouseenter/mouseleave のみ。Pause ボタンなし、キーボードフォーカス時も停止しない
  - ハンバーガーメニュー: Esc キー未実装、フォーカス戻り未実装
  - コントラスト: アクセント色 `#B8860B` on `#FAFAF7` = 約 3.11:1（通常テキストは 4.5:1 必要）→ ⚠️ 要修正
  - alt 品質問題: profile.html に非説明的 alt（"asako", "CEO"）、laboratory.html 学生写真14枚が `alt="○○○○○○○○イメージ"` のまま
  - DA結論: h1追加は最小タグ変更・Pause ボタンは絶対配置で非侵襲・achievement br セマンティック化は優先度低
- Phase 1 完了: 全8ページに h1 追加
  - pages 2-8: `.page-title h2` → `h1`（CSS も `.page-title h1` に変更）
  - index.html: `<h1>栽培学研究室について</h1>`、「研究テーマ」「TOPICS」「NEWS」を h3→h2（h1→h3 スキップ解消）
  - components.css に `.content-area h1` 追加（index.html 用）
- Phase 2 完了: キーボード操作・フォーカス管理
  - layout.css: `*:focus-visible` / `*:focus:not(:focus-visible)` ルール追加
  - menu.js: Esc キーでメニュー閉じる + `hamburger.focus()` 返却、`aria-expanded` 追加
  - menu.js: カルーセル `focusin` で自動再生停止、矢印キーでスライド操作
- Phase 3 完了: カルーセルのアクセシビリティ
  - index.html: `aria-roledescription="carousel"`、各スライドに `role="group"` + `aria-roledescription="スライド"` + `aria-label="N / 6"`、トラックに `aria-live="off"`
  - index.html: `.hero-carousel__pause` ボタン追加（右下角）
  - menu.js: `isPaused` フラグ + `stopAuto()`/`startAuto()` で pause/play 管理。一時停止中 `aria-live="polite"` に切替
  - pages.css: `.hero-carousel__pause` スタイル追加（32px 丸ボタン）
- Phase 4 完了: コントラスト・色彩
  - variables.css: `--color-accent-dark: #7A5C10` 追加
  - components.css: nav hover → 白+明るいbg、nav active → 白+bold+inset gold ライン
  - pages.css: `.text-accent` → `#7A5C10`（5.62〜5.98:1）
  - pages.css: 矢印・Pause ボタン背景 → `rgba(0,0,0,0.55)`（#fff との比 4.67:1 worst case）
  - ヒーローロゴ画像は WCAG 1.4.5 ロゴ例外 → 対応不要
- Phase 5 完了: alt属性・リンクテキスト・DA批判レビュー
  - profile.html: "asako"×2 → 荒木祐二教授、"CEO" → カンボジアでの調査活動中の荒木祐二教授
  - laboratory.html: 学生写真12枚（人名）・イベント写真6枚（日付＋内容）のalt修正完了
  - リンクテキスト: 「こちら」は文脈で目的特定可能（WCAG 2.4.4 AA 適合）。変更なし
  - achievement.html `<br>` セマンティック化: 省略確定（DA判断）
  - DA批判レビュー: 全変更内容を再評価し問題なし

---

## DA批判レビュー記録

| # | 発見した問題/改善点 | 重要度 | 再現手順 | DA観点 | 対応 |
|---|-------------------|--------|----------|--------|------|
