# 荒木祐二研究室 サイトリニューアルプロジェクト

埼玉大学 荒木祐二研究室（栽培生態学）の既存サイトを、**コンテンツを変更せずに見た目をブラッシュアップ**するプロジェクト。

元サイト: https://park.saitama-u.ac.jp/~agroecology/index.html

## プロジェクト方針

- コンテンツ（テキスト・画像・PDF）は一切変更しない
- レイアウト・デザイン・CSSのみを刷新する
- 既存のページ構成・ナビゲーション構造は維持する

---

## サイト構造

### ページ一覧（8ページ + モバイル版）

| ファイル | ページ名 | 内容 |
|---------|---------|------|
| `index.html` | トップページ | 研究テーマ紹介、TOPICS（更新履歴）、NEWS（新着情報） |
| `profile.html` | プロフィール | 自己紹介、研究分野、学歴、職歴、メッセージ |
| `tour.html` | 出張・渡航の記録 | カンボジア出張記録（工事中ページ） |
| `achievement.html` | 教育・研究業績 | 著書・論文・学会発表・研究費（最大167KB、テキスト量多い） |
| `class.html` | 担当講義・実習 | 講義一覧テーブル（教育学部、大学院等） |
| `laboratory.html` | 研究室紹介 | ゼミ生紹介（写真+研究テーマ）、卒業生、活動記録 |
| `farm.html` | 大久保農場だより | 農場紹介、スタッフ紹介、学びの窓、実習の様子 |
| `access.html` | アクセス | Google Maps埋め込み、交通案内 |
| `sp/index.html` | モバイル版トップ | デスクトップ版index.htmlと同一内容 |

### ナビゲーション構造

```
[ヘッダー] ロゴ + 連絡先（TEL/FAX, Email, 住所）

[左サイドバー]
  メインメニュー（5項目）:
    1. トップページ     → index.html
    2. プロフィール     → profile.html
    3. 出張・渡航の記録  → tour.html
    4. 教育・研究業績    → achievement.html
    5. 担当講義・実習    → class.html

  バナーリンク（3項目）:
    1. 研究室紹介       → laboratory.html
    2. 大久保農場だより  → farm.html
    3. アクセス         → access.html

  研究室情報（住所・TEL・Email・カウンター）

[メインコンテンツ] 各ページ固有の内容（右側650px）

[フッター] copyright©2012 Agroecology Laboratory
```

---

## 共通レイアウト（全ページ共通）

全ページが同一のHTML構造を共有:

```
#hpb-container          … 全体ラッパー
├── #hpb-header         … ヘッダー（94px）
│   ├── #hpb-headerMain     … h1（SEO用、非表示）
│   ├── #hpb-headerLogo     … ロゴ（背景画像: logo_1Ad1111121111111.png）
│   └── #hpb-headerExtra1   … 連絡先
├── #hpb-inner          … コンテンツ領域（900px）
│   ├── #hpb-title      … ページタイトル（h2 or トップ画像）
│   ├── #hpb-wrapper
│   │   └── #hpb-main   … メインコンテンツ（650px）
│   ├── #hpb-nav        … 左サイドバー・メニュー（220px）
│   └── #hpb-aside      … 左サイドバー・バナー＋研究室情報
└── #hpb-footer         … フッター（128px）
```

レイアウト: **左サイドバー220px + メインコンテンツ650px = 900px固定幅**

---

## CSS構成

| ファイル | 役割 | 内容 |
|---------|------|------|
| `hpbparts.css` | 部品ライブラリ | フロートクリア、見出し、画像ボックス、HR、バナーリスト等の基本部品 |
| `container_1Ad_2c_left.css` | レイアウト | 2カラム左サイドバー構造、ヘッダー/フッター配置、ナビメニュースタイル |
| `main_1Ad_2c.css` | メインスタイル | ヘッダー/フッター装飾、h2-h5、テーブル、リスト、バナー画像、TOPICSセクション |
| `user.css` | カスタム | テーマカラー（緑 #3C7C00）のオーバーライド |
| `table.css` | テーブル | class.htmlで使用（※破損の可能性あり、要確認） |

読み込み順: `hpbparts.css` → `container_1Ad_2c_left.css` → `main_1Ad_2c.css` → `user.css`

テーマカラー: **緑系 (#3C7C00, #3C7A01, #6CBD1E, #88de32)**

---

## 画像ファイル分類

### UI・装飾画像（CSS背景等、全ページ共通）

| ファイル | 用途 |
|---------|------|
| `logo_1Ad.png` / `logo_1Ad1111121111111.png` | ヘッダーロゴ |
| `top_mainimg_1Ad_202102191.png` | トップページヘッダー画像（900x220px） |
| `content_title_1Ad.png` | h2背景（ページタイトルバー） |
| `mainmenu_1Ad_01.png` / `_on.png` | ナビメニュー通常/ホバー |
| `navtitle_1Ad_02.png` | ナビタイトル背景 |
| `top_banner_1Ad_01.png` | バナー「研究室紹介」 |
| `am500_fo047.jpg` | バナー「大久保農場だより」 |
| `top_banner_1Ad_03.png` | バナー「アクセス」 |
| `point_1Ad.png` / `fpoint_1Ad.png` | リスト・フッターの弾丸マーク |
| `top_indexBg_1Ad.png` | TOPICS/NEWSセクション見出し背景 |
| `returnTop_1Ad.png` | ページトップボタン |
| `fbg_1Ad.png` / `fbg_1Ad11.png` / `fbg_1Ad12.png` | 背景テクスチャ |
| `bg_1Ad_02_01.png` / `bg_1Ad_02_02.png` | レイアウト背景 |

### ページ別ナビボタン（GIF）

| ファイル | 使用ページ | ラベル |
|---------|-----------|--------|
| `button11.gif` | achievement.html | 著書 |
| `button21.gif` | achievement.html | 論文 |
| `button31.gif` | achievement.html | 学会発表 |
| `button3121.gif` | achievement.html | 研究費 |
| `button1111.gif` | laboratory.html | ゼミ生 |
| `button11211.gif` | laboratory.html | 卒業生 |
| `button1121.gif` | laboratory.html | 活動記録 |
| `button4.gif` | farm.html | 農場紹介 |
| `button1.gif` | farm.html | スタッフ |
| `button2.gif` | farm.html | イベント |
| `button32.gif` | farm.html | 実習 |
| `a_btn152.gif` | tour.html | 工事中アイコン |

### コンテンツ写真

| 使用ページ | 画像 | 内容 |
|-----------|------|------|
| profile.html | `DSCF915312111.jpg`, `DSCF9153121112.jpg` | 教授・研究室の写真 |
| profile.html | `greeting2111211111111111.jpg` | カンボジア |
| farm.html | `DSCF915311111111111111.jpg`, `IMG_0568_80021111111.jpg` | 農場風景 |
| farm.html | `DSCF91531211.jpg`, `DSCF915312112.jpg` | スタッフ |
| access.html | `firm21.jpg` | キャンパスマップ |
| index.html | `IMG_0571_800_640.jpg`, `IMG_0574_800_640.jpg` | イヌ写真 |
| index.html | `pop201807_1.png`, `pop201807_2.gif`, `pop201812aftercutting.jpg` | 近況 |
| laboratory.html | `photos/Downsized/*.jpg/png` | ゼミ生写真（8ファイル） |
| laboratory.html | `CIMG2246_*.jpg`（70+ファイル） | 活動写真 |
| laboratory.html | `service-s*.jpg`（6ファイル） | 研究室活動 |
| tour.html | `CIMG2246_*611.jpg` | カンボジア渡航 |

---

## PDF一覧

| ファイル | 内容 | 参照元 |
|---------|------|--------|
| `21.pdf` 〜 `26.pdf` | 第21〜26回 栽培・環境教育研究会 | index.html |
| `2023Iwasaki.pdf` | 岩崎さん博士号取得 | index.html |
| `202002_45thEventPostpone.pdf` | 農場45周年行事 | index.html |
| `201804Tokyo.pdf` | 東京新聞記事 | index.html |
| `20131211poster.pdf` / `20121003poster.pdf` | 講演ポスター | index.html |
| `20121003impressions.pdf` | 学生の感想 | index.html |

---

## 技術情報

- **生成ツール**: JustSystems Homepage Builder Version 22.0.2.0
- **文字コード**: HTML=UTF-8 / CSS=Shift_JIS
- **レイアウト**: 900px固定幅、レスポンシブ非対応
- **モバイル対応**: User-Agent判定でsp/index.htmlへリダイレクト
- **外部サービス**: Google Analytics (UA-32802843-1, UA-34361874-1)、FC2カウンター
