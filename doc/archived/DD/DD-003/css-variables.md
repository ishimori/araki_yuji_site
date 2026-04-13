# DD-003 補足: CSS変数定義

## カラー変数

```css
:root {
  /* メインカラー */
  --color-primary:        #2D5A1B;  /* ディープフォレストグリーン（ヘッダー背景・ボーダー） */
  --color-primary-hover:  #4A7C2F;  /* ミッドグリーン（ホバー・アクティブリンク） */
  --color-accent:         #B8860B;  /* アンバーゴールド（CTAボタン・重要ハイライト） */
  --color-footer:         #1E3D12;  /* ダークグリーン（フッター背景） */

  /* 背景 */
  --color-bg-main:        #FAFAF7;  /* オフホワイト（メインコンテンツ背景） */
  --color-bg-section-alt: #F0F4EC;  /* ライトセージ（交互セクション背景） */

  /* テキスト */
  --color-text-body:      #2C2C2C;  /* ダークチャコール（本文） */
  --color-text-heading:   #1A3A0F;  /* ディープグリーンブラック（H1〜H3） */
  --color-text-sub:       #666666;  /* グレー（日付・キャプション・メタ情報） */
  --color-text-inverse:   #FAFAF7;  /* オフホワイト（ヘッダー・フッター内テキスト） */

  /* ボーダー */
  --color-border:         #D5DDD0;  /* ライトグリーングレー（区切り線・カードボーダー） */
}
```

## フォント変数

```css
:root {
  --font-heading-ja:  'Noto Serif JP', 'Georgia', serif;
  --font-body-ja:     'Noto Sans JP', 'Hiragino Kaku Gothic ProN', sans-serif;
  --font-heading-en:  'EB Garamond', 'Georgia', serif;
  --font-ui-en:       'Inter', 'Arial', sans-serif;

  --font-size-base:   1rem;        /* 16px */
  --font-size-sm:     0.875rem;    /* 14px */
  --font-size-h1:     2.0rem;      /* 32px */
  --font-size-h2:     1.6rem;      /* 25.6px */
  --font-size-h3:     1.25rem;     /* 20px */
  --font-size-nav:    0.9rem;      /* 14.4px */

  --line-height-body:    1.85;
  --line-height-heading: 1.4;
  --letter-spacing-heading: 0.05em;
}
```

## スペーシング変数

```css
:root {
  --space-xs:   0.25rem;   /*  4px */
  --space-sm:   0.5rem;    /*  8px */
  --space-md:   1rem;      /* 16px */
  --space-lg:   1.5rem;    /* 24px */
  --space-xl:   2rem;      /* 32px */
  --space-2xl:  3rem;      /* 48px */
  --space-3xl:  4rem;      /* 64px */

  --section-padding-v: var(--space-3xl);  /* セクション上下余白 */
}
```

## 幅・ブレイクポイント変数

```css
:root {
  --max-width:        1100px;  /* コンテンツエリア最大幅 */
  --header-height:    64px;    /* ヘッダー高さ（sticky計算用） */

  --bp-tablet:        1099px;  /* max-width: 1099px → タブレット */
  --bp-mobile:        767px;   /* max-width: 767px  → スマートフォン */
}
```

> 注: CSS Media Query では変数が使用不可のため `var()` でなく数値直書き
> 記述例: `@media (max-width: 767px) { ... }`
