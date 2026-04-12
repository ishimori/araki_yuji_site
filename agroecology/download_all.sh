#!/bin/bash
# Bulk download script for all resources from park.saitama-u.ac.jp/~agroecology/
BASE="https://park.saitama-u.ac.jp/~agroecology"
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

# Create subdirectories
mkdir -p photos/Downsized
mkdir -p sp

# All files to download (excluding already downloaded HTML/CSS/main resources)
FILES=(
  # CSS
  table.css

  # PNG images
  fbg_1Ad11.png
  fbg_1Ad12.png
  2024_animal_akusyu_kawauso.png
  2024_animal_akusyu_kawauso1.png
  2024_animal_akusyu_kawauso11.png
  2024_animal_akusyu_kawauso111.png

  # JPG images
  CIMG2246_800.jpg
  CIMG2246_80011.jpg
  CIMG2246_80011111.jpg
  CIMG2246_8001111111.jpg
  CIMG2246_80011111111.jpg
  CIMG2246_800111111111.jpg
  CIMG2246_80011111111111.jpg
  CIMG2246_800111111111111.jpg
  CIMG2246_8001111111111111.jpg
  CIMG2246_80011111111111111.jpg
  CIMG2246_80011111111111112.jpg
  CIMG2246_800111111111111121.jpg
  CIMG2246_8001111111111111211.jpg
  CIMG2246_80011111111111112111.jpg
  CIMG2246_800111111111111121111.jpg
  CIMG2246_8001111111111111211111.jpg
  CIMG2246_80011111111111112111111.jpg
  CIMG2246_800111111111111121111111.jpg
  CIMG2246_800111111111111122.jpg
  CIMG2246_80011111111111112211.jpg
  CIMG2246_80011111111111112212.jpg
  CIMG2246_800111111111111122121.jpg
  CIMG2246_8001111111111111221211.jpg
  CIMG2246_80011111111111112212111.jpg
  CIMG2246_8001111111111111221211111.jpg
  CIMG2246_800111111111111122121112.jpg
  CIMG2246_8001111111111111221211121.jpg
  CIMG2246_80011111111111112212111211.jpg
  CIMG2246_800111111111111122121112111.jpg
  CIMG2246_8001111111111111221211121111.jpg
  CIMG2246_80011111111111112213.jpg
  CIMG2246_80011111111111113.jpg
  CIMG2246_80011111111111114.jpg
  CIMG2246_80011111111111115.jpg
  CIMG2246_80011111111111116.jpg
  CIMG2246_800111111111111161.jpg
  CIMG2246_8001111111111111611.jpg
  CIMG2246_800111111111121.jpg
  CIMG2246_80011111111212.jpg
  CIMG2246_8001111111121211.jpg
  CIMG2246_80011111111212111.jpg
  CIMG2246_800111111112121111.jpg
  CIMG2246_8001111111121211111.jpg
  CIMG2246_80011111111212111111.jpg
  CIMG2246_800111111112121111111.jpg
  CIMG2246_8001111111121211111111.jpg
  CIMG2246_80011111111212111111111.jpg
  CIMG2246_8001111111121211112.jpg
  CIMG2246_8001111111121211113.jpg
  CIMG2246_8001111111121211114.jpg
  CIMG2246_8001111112.jpg
  CIMG2246_800111112.jpg
  CIMG2246_8001111121.jpg
  CIMG2246_80011111211.jpg
  CIMG2246_800111112121.jpg
  CIMG2246_8001111121211.jpg
  CIMG2246_80011111212111.jpg
  CIMG2246_800111112122.jpg
  CIMG2246_8001111122.jpg
  CIMG2246_8001111122111.jpg
  CIMG2246_8001112.jpg
  CIMG2246_80012.jpg
  CIMG2246_80021.jpg
  DSCF915311111111111111.jpg
  DSCF91531211.jpg
  DSCF915312111.jpg
  DSCF9153121112.jpg
  DSCF915312112.jpg
  firm21.jpg
  greeting2111211111111111.jpg
  IMG_0568_80021111111.jpg
  service-s02171111111.jpg
  service-s021711111111.jpg
  service-s02171112111.jpg
  service-s0217111311.jpg
  service-s021711141.jpg
  service-s02171115111.jpg

  # GIF/Button images
  a_btn152.gif
  button1.gif
  button11.gif
  button1111.gif
  button1121.gif
  button11211.gif
  button2.gif
  button21.gif
  button31.gif
  button3121.gif
  button32.gif
  button4.gif

  # PDFs
  "201203植栽樹インベントリーpdf.pdf"
  201211Syukakusai.pdf
  "201303雑草自然体験学習論文.pdf"
  201311Syukakusai.pdf
  201411Syukakusai.pdf
  2014saitama_junior.pdf
  201511Syukakusai.pdf
  201611Syukakusai.pdf
  201711Syukakusai.pdf
  2017suisan.pdf
  201811Syukakusai.pdf
  202306manabinomado.pdf
  202309manabinomado.pdf
  202310manabinomadoIII.pdf
  202312jugyoude.pdf
  202401manabinomadoIV.pdf
  202406manabinomadoV.pdf
  202409manabinomadoVI.pdf
  202412manabinomadoVII.pdf
  202503manabinomadoVIII.pdf
  202506manabinomadoIX.pdf
  202509manabinomadoX.pdf
  202512manabinomadoIXI.pdf
  202603manabinomadoIXII.pdf
  campusmap1.pdf
  poster2018.pdf
  "荒木ら201605生物育成概念.pdf"
  "論文_技術教育分科会(荒木)20150413.pdf"

  # Subdirectory files
  photos/Downsized/2024_animal_akusyu_kawauso.png
  photos/Downsized/2024_baseball_batter.png
  photos/Downsized/2024_kuwahara.jpg
  photos/Downsized/2024_mask_hazusu_man.png
  photos/Downsized/2025_hosizawa_800.jpg
  photos/Downsized/2025_matsudo_800.jpg
  photos/Downsized/2025_shibasaki_AI.jpg
  photos/Downsized/2025_shiozaki_800.jpg

  # SP (mobile) page
  sp/index.html
)

OK=0
FAIL=0
for f in "${FILES[@]}"; do
  echo -n "Downloading $f ... "
  # URL-encode Japanese characters
  encoded=$(python3 -c "import urllib.parse, sys; print(urllib.parse.quote(sys.argv[1]))" "$f")
  if curl -s -f -o "$f" "$BASE/$encoded"; then
    echo "OK"
    ((OK++))
  else
    echo "FAILED"
    ((FAIL++))
  fi
done

echo ""
echo "Done: $OK succeeded, $FAIL failed"
