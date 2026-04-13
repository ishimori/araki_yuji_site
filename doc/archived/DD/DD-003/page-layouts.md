# DD-003 補足: ページ別レイアウト仕様

## トップページ（index.html）

### ヒーロー画像エリア
現在の `<img src="top_mainimg_1Ad_202102191.png" width="900" height="220">` を以下に置き換え:

```css
.hero {
  width: 100%;
  height: 360px;
  background-image: url('../top_mainimg_1Ad_202102191.png');
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  align-items: flex-end;
}

.hero-caption {
  width: 100%;
  padding: var(--space-lg) var(--space-xl);
  background: linear-gradient(transparent, rgba(29,61,18,0.75));
  color: var(--color-text-inverse);
  font-family: var(--font-heading-ja);
  font-size: 1.1rem;
  letter-spacing: var(--letter-spacing-heading);
}

@media (max-width: 767px) {
  .hero { height: 220px; }
}
```

### TOPICS / NEWS セクション（スクロールボックス置き換え）
現在の `.box_srcollbar`（高さ150px固定・overflow:auto）を廃止し、全件表示 + 折りたたみ（最新10件表示）方式に変更:

```css
/* TOPICSリスト */
.topics-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.topics-list li {
  padding: var(--space-sm) 0;
  border-bottom: 1px solid var(--color-border);
  font-size: var(--font-size-sm);
  line-height: 1.7;
}

.topics-list li:last-child { border-bottom: none; }

/* 「もっと見る」ボタン（11件目以降を非表示→ボタンクリックで展開） */
.topics-list li.is-hidden { display: none; }

.show-more-btn {
  display: block;
  margin: var(--space-md) auto 0;
  padding: var(--space-xs) var(--space-xl);
  background: none;
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
  font-family: var(--font-body-ja);
  font-size: var(--font-size-sm);
  cursor: pointer;
  border-radius: 2px;
  transition: background-color 0.2s, color 0.2s;
}

.show-more-btn:hover {
  background-color: var(--color-primary);
  color: var(--color-text-inverse);
}
```

## 業績ページ（achievement.html）

### ページ内ナビゲーション
`button11.gif` 等4枚のgif画像をCSSボタンに置き換え（`components.md` の `.jump-nav` を使用）。

アンカーID対応表:
| セクション | 旧アンカー | 新アンカー |
|----------|-----------|-----------|
| 著書 | `#books` | `#books`（変更なし） |
| 論文 | `#thesis` | `#papers`（重複解消） |
| 学会発表・講演 | `#academic-paper` | `#presentations` |
| 研究費 | `#projects` | `#projects`（変更なし） |
| その他報告書 | なし | `#reports`（新設） |
| 教育・研究諸活動 | `#thesis`（重複） | `#activities`（重複解消） |
| 賞罰 | なし | `#awards`（新設） |

```html
<!-- ページ内ナビ HTML例 -->
<nav class="jump-nav" aria-label="業績セクション内ナビ">
  <a href="#books">著書</a>
  <a href="#papers">論文</a>
  <a href="#presentations">学会発表</a>
  <a href="#projects">研究費</a>
  <a href="#reports">報告書</a>
  <a href="#activities">教育・研究活動</a>
  <a href="#awards">賞罰</a>
</nav>
```

## 研究室紹介（laboratory.html）

### 学生カード型レイアウト

```css
/* カードグリッド: 2列 → 1列（モバイル） */
.student-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-xl);
  margin: var(--space-xl) 0;
}

.student-card {
  border: 1px solid var(--color-border);
  border-radius: 6px;
  overflow: hidden;
  background-color: var(--color-bg-main);
}

.student-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  object-position: top center;
  display: block;
}

.student-card-body {
  padding: var(--space-md);
}

.student-card h4 {
  font-family: var(--font-heading-ja);
  font-size: 1.0rem;
  font-weight: 700;
  color: var(--color-text-heading);
  margin: 0 0 var(--space-xs);
}

.student-card h4.research-theme {
  font-size: var(--font-size-sm);
  color: var(--color-primary);
  font-weight: 600;
  margin-top: var(--space-sm);
}

.student-card p {
  font-size: var(--font-size-sm);
  line-height: 1.7;
  margin: 0;
}

@media (max-width: 767px) {
  .student-grid { grid-template-columns: 1fr; }
}
```

### 卒業生テーブル
共通 `components.md` のテーブルスタイルを適用。`style="width:700px"` 等のインラインスタイルは削除し `.table-wrapper` でラップ。

## その他ページ（特記事項）

### プロフィール（profile.html）
- 顔写真を右 or 左にfloat配置（`img.profile-photo { float:right; width:220px; margin:0 0 var(--space-md) var(--space-xl); }`）
- 年譜テーブルは共通テーブルスタイル適用

### 農場だより（farm.html）
- 記事一覧をカードグリッド（`grid-template-columns: repeat(3,1fr)`、タブレットは2列、モバイルは1列）
- サムネイルがない記事は `--color-bg-section-alt` の無地カード

### 講義（class.html）
- 共通テーブルスタイル適用（`table.css` の誤配置ファイルは削除・無効化）
- 科目名 → `<strong>`、担当授業名 → `<a>` でシラバスリンク

### アクセス（access.html）
- Google Maps `<iframe>` を `aspect-ratio: 16/9` のレスポンシブ埋め込みで対応

### 出張記録（tour.html）
- 年別 `<section>` 分割、各年の `<h3>` に `border-left` スタイル適用
