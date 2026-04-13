# DD-003 補足: 共通コンポーネント仕様

## ヘッダー

```css
/* ヘッダー全体 */
#site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  background-color: var(--color-primary);  /* #2D5A1B */
  height: var(--header-height);            /* 64px */
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}

/* 内部コンテナ（幅制限・中央寄せ） */
.header-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-lg);
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* サイトタイトル（ロゴ） */
.site-logo {
  font-family: var(--font-heading-ja);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-text-inverse);
  text-decoration: none;
  letter-spacing: var(--letter-spacing-heading);
}
```

## グローバルナビゲーション

```css
/* PC用ナビ */
.global-nav ul {
  display: flex;
  gap: var(--space-xs);
  list-style: none;
  margin: 0;
  padding: 0;
}

.global-nav a {
  display: block;
  padding: var(--space-sm) var(--space-md);
  font-family: var(--font-body-ja);
  font-size: var(--font-size-nav);
  font-weight: 500;
  color: var(--color-text-inverse);
  text-decoration: none;
  border-radius: 2px;
  transition: color 0.2s, background-color 0.2s;
}

.global-nav a:hover,
.global-nav a.is-active {
  color: var(--color-accent);              /* #B8860B */
  background-color: rgba(255,255,255,0.08);
}
```

## ハンバーガーメニュー（モバイル）

```css
/* ハンバーガーボタン（モバイルのみ表示） */
.hamburger {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 28px;
  height: 20px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.hamburger span {
  display: block;
  width: 100%;
  height: 2px;
  background-color: var(--color-text-inverse);
  transition: transform 0.25s, opacity 0.25s;
}

/* 開いた状態 */
.hamburger.is-open span:nth-child(1) { transform: translateY(9px) rotate(45deg); }
.hamburger.is-open span:nth-child(2) { opacity: 0; }
.hamburger.is-open span:nth-child(3) { transform: translateY(-9px) rotate(-45deg); }

/* モバイルメニューオーバーレイ */
.mobile-menu {
  display: none;
  position: fixed;
  top: var(--header-height);
  left: 0;
  right: 0;
  background-color: var(--color-primary);
  z-index: 99;
  padding: var(--space-md);
}

.mobile-menu.is-open { display: block; }

.mobile-menu ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.mobile-menu a {
  display: block;
  padding: var(--space-md) var(--space-lg);
  color: var(--color-text-inverse);
  font-size: 1rem;
  text-decoration: none;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

@media (max-width: 767px) {
  .global-nav { display: none; }
  .hamburger   { display: flex; }
}
```

## フッター

```css
#site-footer {
  background-color: var(--color-footer);  /* #1E3D12 */
  color: var(--color-text-inverse);
  padding: var(--space-xl) var(--space-md);
  text-align: center;
}

.footer-inner {
  max-width: var(--max-width);
  margin: 0 auto;
}

.footer-copyright {
  font-size: var(--font-size-sm);
  color: rgba(250,250,247,0.7);
  margin-top: var(--space-sm);
}
```

## セクション見出し（h2〜h4）

```css
/* h2: セクション見出し */
.content-area h2 {
  font-family: var(--font-heading-ja);
  font-size: var(--font-size-h2);       /* 1.6rem */
  font-weight: 700;
  color: var(--color-text-heading);
  line-height: var(--line-height-heading);
  letter-spacing: var(--letter-spacing-heading);
  padding-bottom: var(--space-sm);
  border-bottom: 3px solid var(--color-primary);
  margin-top: var(--space-2xl);
  margin-bottom: var(--space-lg);
}

/* h3: サブセクション見出し */
.content-area h3 {
  font-family: var(--font-heading-ja);
  font-size: var(--font-size-h3);       /* 1.25rem */
  font-weight: 600;
  color: var(--color-text-heading);
  line-height: var(--line-height-heading);
  letter-spacing: var(--letter-spacing-heading);
  padding-left: var(--space-sm);
  border-left: 4px solid var(--color-primary);
  margin-top: var(--space-xl);
  margin-bottom: var(--space-md);
}

/* h4: 細かい見出し（研究テーマ等） */
.content-area h4 {
  font-family: var(--font-body-ja);
  font-size: 1.0rem;
  font-weight: 700;
  color: var(--color-primary);
  margin-top: var(--space-lg);
  margin-bottom: var(--space-xs);
}
```

## テーブルスタイル

```css
.content-area table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--font-size-base);
  margin: var(--space-lg) 0;
}

.content-area th {
  background-color: var(--color-primary);
  color: var(--color-text-inverse);
  font-family: var(--font-body-ja);
  font-weight: 600;
  padding: var(--space-sm) var(--space-md);
  text-align: left;
}

.content-area td {
  padding: var(--space-sm) var(--space-md);
  border-bottom: 1px solid var(--color-border);
  vertical-align: top;
}

.content-area tr:nth-child(even) td {
  background-color: var(--color-bg-section-alt);
}

/* レスポンシブ: テーブルは横スクロール */
@media (max-width: 767px) {
  .table-wrapper { overflow-x: auto; }
}
```

## 定義リスト（dl > dt + dd）スタイル

```css
/* NEWS・TOPICSなど日付＋内容のリスト */
.content-area dl {
  margin: 0;
  padding: 0;
}

.content-area dl > div {
  display: flex;
  gap: var(--space-md);
  padding: var(--space-sm) 0;
  border-bottom: 1px solid var(--color-border);
  flex-wrap: wrap;
}

.content-area dt {
  flex: 0 0 7rem;
  font-size: var(--font-size-sm);
  color: var(--color-text-sub);
  font-family: var(--font-ui-en);
}

.content-area dd {
  flex: 1;
  margin: 0;
  line-height: var(--line-height-body);
}

@media (max-width: 767px) {
  .content-area dl > div { flex-direction: column; gap: var(--space-xs); }
  .content-area dt       { flex: none; }
}
```

## ページ内ジャンプボタン（gif画像 → CSSボタンへ置き換え）

```css
/* button11.gif / button21.gif 等の代替 */
.jump-nav {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-bottom: var(--space-xl);
}

.jump-nav a {
  display: inline-block;
  padding: var(--space-xs) var(--space-md);
  background-color: var(--color-primary);
  color: var(--color-text-inverse);
  font-family: var(--font-body-ja);
  font-size: var(--font-size-sm);
  text-decoration: none;
  border-radius: 3px;
  transition: background-color 0.2s;
}

.jump-nav a:hover {
  background-color: var(--color-primary-hover);
}
```

## 「ページトップへ」リンク（背景画像 → CSSへ置き換え）

```css
/* #pagetop 内の <a> に適用（returnTop_1Ad.png の代替） */
.page-top-link {
  display: block;
  text-align: right;
  margin: var(--space-xl) 0 var(--space-md);
}

.page-top-link a {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  font-size: var(--font-size-sm);
  color: var(--color-primary);
  text-decoration: none;
  font-family: var(--font-body-ja);
  transition: color 0.2s;
}

.page-top-link a::before {
  content: '↑';
  font-weight: bold;
}

.page-top-link a:hover {
  color: var(--color-primary-hover);
}
```
