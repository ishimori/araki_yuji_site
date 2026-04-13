# DD-019: アセット整理 画像・PDFをサブフォルダ化

> アプローチ: 標準（ファイル移動 + パス一括置換のみ。UIなし）

| 作成日 | 更新日 | ステータス |
|--------|--------|------------|
| 2026-04-13 | 2026-04-13 | 完了 |

## 目的

`agroecology/` 直下に無造作に置かれている画像103ファイル・PDF12ファイルを
論理的なサブフォルダに整理し、ルートディレクトリを HTML8本のみにする。

## 背景・課題

- ルート直下 132ファイル中 **115ファイルが画像/PDF**（88%）
- `farm-practice-01~62.jpg` のような連番ファイルが全部ルートに存在
- リニューアル作業（CSS編集・HTML編集）の際にファイルを探しにくい
- CSSファイルからの参照は**ない**（確認済み）。参照元は HTML のみ

## 決定事項

### フォルダ構成

```
agroecology/
├── images/
│   ├── farm/   ← farm-practice-01~62.jpg, farm-scene-01~03.jpg  (65ファイル)
│   ├── lab/    ← lab-event-01~06.jpg, lab-student-01~04.png     (10ファイル)
│   ├── ui/     ← bg_1Ad_*, logo_*, mainmenu_*, navtitle_* 等    (17ファイル)
│   └── (直下)  ← その他コンテンツ画像                           (11ファイル)
└── pdf/        ← 全PDF                                           (12ファイル)
```

### images/ui/ 対象ファイル（17本）

`bg_1Ad_02_01.png`, `bg_1Ad_02_02.png`, `content_title_1Ad.png`,
`fbg_1Ad.png`, `fpoint_1Ad.png`, `logo_1Ad.png`, `logo_1Ad1111121111111.png`,
`mainmenu_1Ad_01.png`, `mainmenu_1Ad_01_on.png`, `navtitle_1Ad_02.png`,
`point_1Ad.png`, `returnTop_1Ad.png`, `top_banner_1Ad_01.png`,
`top_banner_1Ad_03.png`, `top_indexBg_1Ad.png`, `top_mainimg_1Ad_01.png`,
`top_mainimg_1Ad_202102191.png`

### images/ 直下（その他コンテンツ画像 11本）

`am500_fo047.jpg`, `DSCF915312111.jpg`, `DSCF9153121112.jpg`, `firm21.jpg`,
`greeting2111211111111111.jpg`, `IMG_0568_80021111111.jpg`,
`IMG_0571_800_640.jpg`, `IMG_0574_800_640.jpg`, `pop201807_1.png`,
`pop201807_2.gif`, `pop201812aftercutting.jpg`

### HTML更新対象（9ファイル）

`index.html`, `profile.html`, `achievement.html`, `laboratory.html`,
`farm.html`, `class.html`, `access.html`, `tour.html`, `sp/index.html`

## タスク一覧

### Phase 0: 事前精査

- [ ] 📋 **各Phaseのタスク精査・詳細化**
  - 各ファイルの参照元が正しく特定されているか
  - 移動前後のパス対応表が完備されているか
  - 機械検証コマンドが実行可能か
- [ ] 😈 **Devil's Advocate調査**
  - `sp/` 内の CSS や JS からの画像参照が漏れていないか
  - `achievement.html` の PDF 参照（21.pdf~26.pdf 等）が全て捕捉されているか
  - 移動後に404が出るファイルが1件でも残っていないか

### Phase 1: 全参照の洗い出し（移動計画の確定）

- [ ] HTML全文から `src=`, `href=`, `url(` で始まる全アセット参照を抽出
  - 対象: `agroecology/**/*.html`, `agroecology/css/*.css`
  - コマンド: `grep -rn 'src=\|href=.*\.\(jpg\|png\|gif\|pdf\)\|url(' agroecology/ --include="*.html" --include="*.css"`
- [ ] 洗い出し結果と「決定事項」のフォルダ構成に差異がないか確認
- [ ] 🔬 **機械検証**: 参照ファイル一覧 vs ルート直下の実ファイル一覧を diff
  - `ls agroecology/*.{jpg,png,gif,pdf}` の出力と参照リストが一致すること
- [ ] 😈 **DA批判レビュー（「このPhaseで何が壊れるか」を最低1件発見）**

### Phase 2: フォルダ作成・ファイル移動

- [ ] サブフォルダを作成: `images/farm/`, `images/lab/`, `images/ui/`, `pdf/`
- [ ] `farm-practice-*.jpg`, `farm-scene-*.jpg` → `images/farm/` へ移動
- [ ] `lab-event-*.jpg`, `lab-student-*.png` → `images/lab/` へ移動
- [ ] UI系17ファイル → `images/ui/` へ移動
- [ ] その他コンテンツ画像11ファイル → `images/` へ移動
- [ ] 全PDF12ファイル → `pdf/` へ移動
- [ ] 🔬 **機械検証**: `ls agroecology/*.jpg agroecology/*.png agroecology/*.gif agroecology/*.pdf 2>&1` → "No such file" のみ出力されること（ルートに残存ゼロ）
- [ ] 😈 **DA批判レビュー（「このPhaseで何が壊れるか」を最低1件発見）**

### Phase 3: HTML参照パスの一括更新

- [ ] 各HTMLで `"farm-practice-` → `"images/farm/farm-practice-` に一括置換（9ファイル）
- [ ] 各HTMLで `"farm-scene-` → `"images/farm/farm-scene-` に一括置換
- [ ] 各HTMLで `"lab-event-` → `"images/lab/lab-event-` に一括置換
- [ ] 各HTMLで `"lab-student-` → `"images/lab/lab-student-` に一括置換
- [ ] UI系アセット参照を `images/ui/{filename}` に更新
- [ ] その他コンテンツ画像参照を `images/{filename}` に更新
- [ ] PDF参照を `pdf/{filename}` に更新
- [ ] 🔬 **機械検証**: `grep -rn '"farm-practice-\|"farm-scene-\|"lab-event-\|"lab-student-' agroecology/*.html agroecology/sp/` → 0件ヒット（旧パス残存ゼロ）
- [ ] 😈 **DA批判レビュー（「このPhaseで何が壊れるか」を最低1件発見）**

### Phase 4: ブラウザ動作確認・クリーンアップ

- [ ] 全8ページをブラウザで開き、画像・PDFリンクが正常表示されることを確認
- [ ] `sp/index.html` のモバイル表示確認
- [ ] 🔬 **機械検証**: `grep -rn '\.jpg\|\.png\|\.gif\|\.pdf' agroecology/*.html | grep -v 'images/\|pdf/\|http'` → 0件（旧パス完全消滅）
- [ ] 😈 **DA批判レビュー（「このPhaseで何が壊れるか」を最低1件発見）**

## ログ

### 2026-04-13
- DD作成・全Phase実施・完了
- CSSファイルからのアセット参照がないことを確認済み
- Phase 0 DA調査: PDF参照/href形式/og:image絶対URL等を特定
- Phase 1: 全参照洗い出し（37PDF参照のうち12件のみローカル存在を確認）
- Phase 2: images/farm/(65), images/lab/(10), images/ui/(17), images/(11), pdf/(12) に分類移動
- Phase 3: HTML 9ファイルのパスを一括置換。pop系・IMG_0571/0574が href= 参照であることを発見・補完
- Phase 4: HTTP 200確認（全画像・存在するPDF全件）。broken_count=0を確認

---

## DA批判レビュー記録

### Phase 0 DA批判レビュー

**DA観点:** このアプローチで最も見落としやすいリスクは何か？

| # | 発見した問題/改善点 | 重要度 | 再現手順 | DA観点 | 対応 |
|---|-------------------|--------|----------|--------|------|
| 1 | HTML内のPDF参照37件中、ローカルに存在するのは12件のみ。残り25件は未ダウンロード | 高 | `ls *.pdf` vs `grep -rh 'href=.*\.pdf'` の差分 | 網羅性 | ✅ 存在する12件のみ移動・更新。未存在PDFは参照変更しない |
| 2 | UI系17ファイル中14件はHTMLから参照ゼロ（旧HPBuilderテンプレートの残骸）| 中 | 各ファイルをgrep検索 | 死参照 | ✅ 移動のみ（HTML更新不要）。ファイルは整理として移動する |
| 3 | `og:image`メタタグは絶対URL（`https://park.saitama-u.ac.jp/...`）のため更新不要 | 中 | grep `og:image` | URL形式の誤認 | ✅ `src=` 属性のみ置換対象とする |
| 4 | `logo_1Ad1111121111111.png` はinline style `url(...)` で参照されており、`src=` 置換では漏れる | 高 | `grep 'url(logo_1Ad'` | 参照形式の多様性 | ✅ `url(` パターンも別途置換コマンド追加 |
