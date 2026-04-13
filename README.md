# 荒木祐二研究室サイト リニューアル

埼玉大学 荒木祐二教授の栽培生態学研究室サイトを、コンテンツを維持したままデザイン・レイアウトを刷新し、レスポンシブ対応するプロジェクト。

**元サイト**: https://park.saitama-u.ac.jp/~agroecology/

## 目的

- 大学教授の研究室にふさわしい「風格」と「信頼感」を持つサイトへ刷新
- モバイル対応（レスポンシブ化）
- 既存コンテンツ（テキスト・画像・PDF・外部リンク）は一切変更しない

## 技術スタック

- 素の HTML + CSS（フレームワークなし）
- ビルドツールなし（静的 HTML）
- 元サイトは HTML 4.01 + Homepage Builder 生成

## ローカル確認

静的HTMLなので、ブラウザで直接開くだけで確認できます。

```bash
# agroecology/ 配下のHTMLをブラウザで開く
open agroecology/index.html        # macOS
start agroecology/index.html       # Windows
```

## ディレクトリ構成

```
araki_yuji_site/
├── agroecology/            ← サイト本体（HTML・CSS・画像・PDF）
│   ├── index.html          ← トップページ
│   ├── profile.html        ← プロフィール
│   ├── achievement.html    ← 教育・研究業績
│   ├── laboratory.html     ← 研究室紹介
│   ├── farm.html           ← 大久保農場だより
│   ├── class.html          ← 担当講義
│   ├── access.html         ← アクセス
│   ├── tour.html           ← 出張記録（工事中）
│   ├── css/                ← スタイルシート
│   └── sp/                 ← 旧モバイル版（レスポンシブ化で不要予定）
├── doc/
│   ├── DD/                 ← 設計ドキュメント（DD）
│   ├── plan/               ← 計画書
│   ├── about/              ← 既存サイト分析資料
│   ├── templates/          ← DD・コーディング規約テンプレート
│   └── archived/           ← 完了済みDDアーカイブ
└── CLAUDE.md               ← AI開発ガイド
```

## 進捗

全体計画の詳細は [doc/plan/00_overview.md](doc/plan/00_overview.md) を参照。

| フェーズ | DD | 内容 | 状態 |
|---------|-----|------|------|
| Phase 1 | DD-001 | 現状分析・コンテンツ言語化 | 完了 |
| Phase 2 | DD-002 | 他大学サイト調査・デザイン方針策定 | 完了 |
| Phase 3 | DD-003 | デザイン設計 | 完了 |
| Phase 4 | DD-004 | 共通部分（CSS基盤・ヘッダー・ナビ・フッター） | 完了 |
|  | DD-005 | トップページ実装 | 完了 |
|  | DD-006 | プロフィールページ実装 | 完了 |
|  | DD-007 | 業績ページ実装 | 完了 |
|  | DD-008 | 研究室紹介ページ実装 | 完了 |
|  | DD-009 | 農場だよりページ実装 | 完了 |
|  | DD-010 | その他ページ実装（class/access/tour） | 完了 |
|  | DD-011 | モバイル対応 | 完了 |
| Phase 5 | DD-012 | 検証・調整 | 未着手 |
| — | DD-013 | コンテンツ改良（研究内容の言語化） | 進行中 |

## 制約事項

- **コンテンツ不変**: テキスト・画像パス・PDFリンク・外部リンクは変更しない
- **ページ構成維持**: 8ページ構成を基本維持
- **HTMLの変更は最小限**: CSSの置き換えが主、HTML構造変更は必要箇所のみ
- **不足アセット**: 元サイトから curl で取得

## 開発フロー

DD（設計ドキュメント）管理による9ステップのフルフローを採用。

1. DD作成 → 2. 仕様確認 → 3. 実装前チェック → 4. コーディング → 5. テスト作成 → 6. コード検証 → 7. レビュー → 8. 仕様書同期 → 9. コミット・アーカイブ

詳細は [doc/development-flow-full.md](doc/development-flow-full.md) を参照。

## 参考資料

- [全体計画](doc/plan/00_overview.md)
- [既存サイト分析](doc/about/site-analysis.md)
- [デザイン設計](doc/plan/03_design_spec.md)
- [コーディング規約](doc/templates/coding-standards.md)
- [検証項目](doc/plan/05_verification.md)
