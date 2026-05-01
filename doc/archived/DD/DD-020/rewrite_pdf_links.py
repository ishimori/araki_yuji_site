"""DD-020: PDF link rewrite (root-relative -> pdf/ prefix)"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]

targets = {
    ROOT / "agroecology/achievement.html": [
        "2017suisan.pdf",
        "荒木ら201605生物育成概念.pdf",
        "論文_技術教育分科会(荒木)20150413.pdf",
        "2014saitama_junior.pdf",
        "201303雑草自然体験学習論文.pdf",
        "201203植栽樹インベントリーpdf.pdf",
    ],
    ROOT / "agroecology/farm.html": [
        "poster2018.pdf",
        "202603manabinomadoIXII.pdf",
        "202512manabinomadoIXI.pdf",
        "202509manabinomadoX.pdf",
        "202506manabinomadoIX.pdf",
        "202503manabinomadoVIII.pdf",
        "202412manabinomadoVII.pdf",
        "202409manabinomadoVI.pdf",
        "202406manabinomadoV.pdf",
        "202401manabinomadoIV.pdf",
        "202312jugyoude.pdf",
        "202310manabinomadoIII.pdf",
        "202309manabinomado.pdf",
        "202306manabinomado.pdf",
        "201811Syukakusai.pdf",
        "201711Syukakusai.pdf",
        "201611Syukakusai.pdf",
        "201511Syukakusai.pdf",
        "201411Syukakusai.pdf",
        "201311Syukakusai.pdf",
        "201211Syukakusai.pdf",
    ],
    ROOT / "agroecology/access.html": ["campusmap1.pdf"],
}


def main():
    for path, names in targets.items():
        text = path.read_text(encoding="utf-8")
        original = text
        replaced = 0
        for name in names:
            old = f'href="{name}"'
            new = f'href="pdf/{name}"'
            count = text.count(old)
            if count == 0:
                print(f"  WARN  not found in {path.name}: {name}")
                continue
            text = text.replace(old, new)
            replaced += count
            print(f"  OK    {count}x  {name}")
        if text != original:
            path.write_text(text, encoding="utf-8", newline="")
            print(f"=> {path.name}: {replaced} replacements written")
        else:
            print(f"=> {path.name}: no changes")


if __name__ == "__main__":
    main()
