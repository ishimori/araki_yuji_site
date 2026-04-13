# 荒木祐二研究室サイト リニューアルプロジェクト

埼玉大学 荒木祐二教授の栽培生態学研究室サイトのデザインリニューアル。
コンテンツを維持したまま、CSS・レイアウトを刷新しレスポンシブ対応する。

## プロジェクト概要

- **目的**: 大学教授の研究室にふさわしい「風格」と「信頼感」を持つサイトへ刷新
- **計画**: `doc/plan/00_overview.md` に全体計画、DD番号との対応表あり
- **現在のフェーズ**: Phase 1（現状分析）完了 → Phase 2（調査・方針策定）から着手

## 技術スタック

- **フロントエンド**: 素のHTML 4.01 + CSS（フレームワークなし）
- **既存CSS**: `hpbparts.css`, `container_1Ad_2c_left.css`, `main_1Ad_2c.css`, `user.css`, `table.css`
- **ビルドツール**: なし（静的HTML）
- **モバイル対応**: 現状は `/sp/` 配下に別ページ（jQuery UA判定でリダイレクト）→ レスポンシブで統合予定

## 重要な制約

- **コンテンツ不変**: テキスト・画像パス・PDFリンク・外部リンクは一切変更しない
- **ページ構成維持**: 8ページ構成（index, profile, achievement, laboratory, farm, class, access, tour）を基本維持
- **HTMLの変更は最小限**: CSS置き換えが主。HTML構造変更は必要箇所のみ
- **画像・アセットが不足している場合**: オリジナルサイト `https://park.saitama-u.ac.jp/~agroecology/` から取得する（curl でダウンロード）

## サイト構造

```
agroecology/          ← サイトルート
├── index.html        ← トップ（研究テーマ、TOPICS、NEWS）
├── profile.html      ← プロフィール（経歴、研究課題）
├── achievement.html  ← 業績（論文70+件、学会150+件）★巨大167KB
├── laboratory.html   ← 研究室紹介（学生9名の詳細紹介）
├── farm.html         ← 大久保農場だより（学びの窓 連載）
├── class.html        ← 担当講義（30+講義の表）
├── access.html       ← アクセス（Google Maps）
├── tour.html         ← 出張記録（ほぼ空・工事中）
├── sp/               ← モバイル版（リニューアル後は不要化の可能性）
└── css/              ← 既存スタイルシート
```

## DD設定

- **フロー**: full（9ステップ）
- **DDフォルダ**: `doc/DD/`
- **アーカイブ**: `doc/archived/DD/`
- **テンプレート**: `doc/templates/dd_template.md`
- **インデックス**: `doc/DD/DD-INDEX.md`

## 利用可能なスキル

> スキルは `.claude/skills/` に配置されています（skills形式）

### DD管理
- `/dd new タイトル` - 新規DD作成
- `/dd status` - 進捗確認
- `/dd list` - DD一覧
- `/dd log メモ` - ログ追記
- `/dd archive 番号` - アーカイブ
- `/dd search キーワード` - DD検索
- `/dd rebuild-index` - インデックス再構築
- DA メソッド: `doc/da-method.md`（DA品質フィルター・再チェック条件）

## 開発フロー（Full: 9ステップ）

1. DD作成 → 2. 仕様確認 → 3. 実装前チェック → 4. コーディング → 5. テスト作成 → 6. コード検証 → 7. レビュー → 8. 仕様書同期 → 9. コミット・アーカイブ

詳細は `doc/development-flow-full.md` を参照。

## コーディング規約

- 新CSSで既存CSSを置き換える（上書きではなく置換）
- 既存HTMLのID/クラスを可能な限り活かす
- 詳細: `doc/templates/coding-standards.md`

## テスト方針

- PC（Chrome, Edge）での全ページ表示確認
- モバイル表示（レスポンシブ）確認
- 全コンテンツ（テキスト・画像・PDF・リンク）の整合性確認
- 検証項目の詳細: `doc/plan/05_verification.md`
