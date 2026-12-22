#!/usr/bin/env bash
# Rebuilds src/assets/fonts from the open-source Anek family (SIL OFL 1.1, by Ek Type).
#
#   ./scripts/build-fonts.sh        needs npm and uv (https://docs.astral.sh/uv/)
#
# Anek Latin sets all the copy, so it keeps the characters the site uses, weights 400-800 and
# widths 88-100. The Indian scripts only ever set the word "hello", so each file holds just those
# letters at weight 800. If you change a word in HELLOS (src/data/site.ts), change it here too and
# run this again, or the new letters fall back to a system font. The script stops if a source font
# lacks a character it is asked for.
set -euo pipefail

OUT="$(cd "$(dirname "$0")/.." && pwd)/src/assets/fonts"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cd "$TMP"
npm init -y >/dev/null
npm i --silent --ignore-scripts @fontsource-variable/anek-{latin,devanagari,bangla,tamil,telugu,kannada}@5

SRC="$TMP/node_modules/@fontsource-variable"
ft() { uvx --quiet --from 'fonttools[woff]' "$@"; }

ft fonttools varLib.instancer "$SRC/anek-latin/files/anek-latin-latin-standard-normal.woff2" wght=400:800 wdth=88:100 -o latin.ttf -q
ft pyftsubset latin.ttf --flavor=woff2 --layout-features='kern,liga,mark,mkmk,ccmp,locl,tnum,calt' \
  --unicodes='U+0020-007E,U+00A0,U+00A9,U+00AE,U+00B7,U+00D7,U+00E0-00FF,U+2013,U+2014,U+2018-201A,U+201C,U+201D,U+2022,U+2026,U+2122' \
  --no-ignore-missing-unicodes --output-file="$OUT/anek-latin.woff2"

# Fontsource keeps the rupee sign in its latin-ext file, so it gets a small file of its own.
ft fonttools varLib.instancer "$SRC/anek-latin/files/anek-latin-latin-ext-standard-normal.woff2" wght=400:800 wdth=88:100 -o rupee.ttf -q
ft pyftsubset rupee.ttf --flavor=woff2 --unicodes=U+20B9 --no-ignore-missing-unicodes --output-file="$OUT/anek-rupee.woff2"

# Bangla, Tamil and Kannada write "lo" with a vowel sign that browsers split and set around the
# letter. The font must hold those parts too (the last argument; Kannada joins them in several steps
# and needs all its vowel signs), or the word comes out misspelt. After a change, compare each word
# with the full font.
hello() { # script, fontsource subset, text, extra code points
  ft fonttools varLib.instancer "$SRC/anek-$1/files/anek-$1-$2-standard-normal.woff2" wght=800 wdth=100 -o "$1.ttf" -q
  ft pyftsubset "$1.ttf" --flavor=woff2 --layout-features='*' --no-hinting --text="$3" --unicodes="$4" \
    --no-ignore-missing-unicodes --output-file="$OUT/anek-$1-hello.woff2"
}
hello devanagari devanagari 'हैलो हॅलो' U+094D
hello bangla bengali 'হ্যালো' U+09C7,U+09BE,U+09CD
hello tamil tamil 'ஹலோ' U+0BC6,U+0BC7,U+0BBE,U+0BCD
hello telugu telugu 'హలో' U+0C4D
hello kannada kannada 'ಹಲೋ' U+0CBC-0CC4,U+0CC6-0CC8,U+0CCA-0CCD,U+0CD5-0CD6

cp "$SRC/anek-latin/LICENSE" "$OUT/OFL.txt"
ls -l "$OUT"
