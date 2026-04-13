#!/usr/bin/env bash
# build-assets.sh — CSS結合・minify & 画像WebP変換
# Usage: bash scripts/build-assets.sh

set -euo pipefail
cd "$(dirname "$0")/.."

CSS_DIR="agroecology/css"
CSS_ORDER="reset.css variables.css layout.css components.css pages.css"
OUT_FILE="$CSS_DIR/style.min.css"

echo "=== CSS結合・minify ==="
# 結合
cat_files=""
for f in $CSS_ORDER; do
  cat_files="$cat_files $CSS_DIR/$f"
done
cat $cat_files | npx --yes clean-css-cli -o "$OUT_FILE"

original_size=0
for f in $CSS_ORDER; do
  s=$(wc -c < "$CSS_DIR/$f")
  original_size=$((original_size + s))
done
min_size=$(wc -c < "$OUT_FILE")
echo "  結合元: ${original_size} bytes (5ファイル)"
echo "  minify: ${min_size} bytes (style.min.css)"
echo "  Done."

echo ""
echo "=== 画像WebP変換 ==="
HERO_DIR="agroecology/img/hero"
for png in "$HERO_DIR"/*.png; do
  name="${png%.png}"
  webp="${name}.webp"
  if [ ! -f "$webp" ] || [ "$png" -nt "$webp" ]; then
    npx --yes sharp-cli --input "$png" --output "$webp" --quality 85 --format webp resize 1920
    echo "  converted: $(basename $png) -> $(basename $webp)"
  else
    echo "  skip (up to date): $(basename $webp)"
  fi
done
echo "  Done."
