# DD-020 リンク切れPDFリスト（Phase 0確定版）

調査日: 2026-05-01
オリジナルサイト: https://park.saitama-u.ac.jp/~agroecology/

すべての対象PDFはオリジナルサイトに存在し，取得可能であることを確認した。

## achievement.html（6件）

| 行 | ファイル名 | サイズ | 取得 |
|---:|-----------|------:|:---:|
| 363 | `2017suisan.pdf` | 6.7MB | ✅ |
| 389 | `荒木ら201605生物育成概念.pdf` | 4.4MB | ✅ |
| 406 | `論文_技術教育分科会(荒木)20150413.pdf` | 851KB | ✅ |
| 426 | `2014saitama_junior.pdf` | 3.9MB | ✅ |
| 456 | `201303雑草自然体験学習論文.pdf` | 6.5MB | ✅ |
| 476 | `201203植栽樹インベントリーpdf.pdf` | 3.8MB | ✅ |

## farm.html（21件）

| 行 | ファイル名 | サイズ | 取得 |
|---:|-----------|------:|:---:|
| 86 | `poster2018.pdf` | 5.4MB | ✅ |
| 149 | `202603manabinomadoIXII.pdf` | 2.5MB | ✅ |
| 152 | `202512manabinomadoIXI.pdf` | 3.1MB | ✅ |
| 154 | `202509manabinomadoX.pdf` | 3.0MB | ✅ |
| 156 | `202506manabinomadoIX.pdf` | 2.3MB | ✅ |
| 158 | `202503manabinomadoVIII.pdf` | 2.4MB | ✅ |
| 160 | `202412manabinomadoVII.pdf` | 2.8MB | ✅ |
| 162 | `202409manabinomadoVI.pdf` | 3.0MB | ✅ |
| 164 | `202406manabinomadoV.pdf` | 2.8MB | ✅ |
| 166 | `202401manabinomadoIV.pdf` | 2.9MB | ✅ |
| 168 | `202312jugyoude.pdf` | 2.7MB | ✅ |
| 170 | `202310manabinomadoIII.pdf` | 2.8MB | ✅ |
| 172 | `202309manabinomado.pdf` | 3.5MB | ✅ |
| 174 | `202306manabinomado.pdf` | 1.5MB | ✅ |
| 677 | `201811Syukakusai.pdf` | 539KB | ✅ |
| 681 | `201711Syukakusai.pdf` | 1.1MB | ✅ |
| 689 | `201611Syukakusai.pdf` | 1.4MB | ✅ |
| 693 | `201511Syukakusai.pdf` | 6.2MB | ✅ |
| 697 | `201411Syukakusai.pdf` | 1.6MB | ✅ |
| 722 | `201311Syukakusai.pdf` | 1.2MB | ✅ |
| 768 | `201211Syukakusai.pdf` | 14.2MB | ✅ |

## access.html（1件）

| 行 | ファイル名 | サイズ | 取得 |
|---:|-----------|------:|:---:|
| 80 | `campusmap1.pdf` | 1.6MB | ✅ |

## 合計

- 28件中 28件が取得成功
- 合計サイズ 約93MB

## 取得方法の留意点

curl + Bash heredoc 経由では日本語ファイル名がShift-JIS化けして 404 を返すサーバーが存在する。検証・取得は Python `urllib.parse.quote()` でUTF-8 percent-encode してから実施するのが確実。
