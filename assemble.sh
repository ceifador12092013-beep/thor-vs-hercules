#!/bin/bash
# assemble.sh — muxa cada shot renderizado com a narração energizante v2
# + efeitos sonoros (mux-shot.sh) e concatena tudo em thor-vs-hercules-final.mp4.
# Ordem: cartão de local (00b), cartão individual do Thor (00c), cartão VS
# animado (00a), depois a batalha 01..12. Durações: 00a 5.0s (animado),
# 00b/00c 2.5s, 04 6s, 05/12 4.5s, demais 4s. Total ~61s.
# Uso: ./assemble.sh   (depois de ./render-all.sh, ou no GitHub Actions)
set -e
cd "$(dirname "$0")"

declare -a SHOTS=(
  "shot00b:2.5" "shot00c:2.5" "shot00a:5.0"
  "shot01:4" "shot02:4" "shot03:4" "shot04:6" "shot05:4.5" "shot06:4"
  "shot07:4" "shot08:4" "shot09:4" "shot10:4" "shot11:4" "shot12:4.5"
)

mkdir -p final-shots
> concat-final.txt
for entry in "${SHOTS[@]}"; do
  IFS=':' read -r shot dur <<< "$entry"
  [ -s "renders/$shot.mp4" ] || { echo "MISSING renders/$shot.mp4 — renderize antes (./render-all.sh ou GitHub Actions)"; exit 1; }
  ./mux-shot.sh "$shot" "$dur"
  echo "file 'final-shots/$shot.mp4'" >> concat-final.txt
done

ffmpeg -y -v error -f concat -safe 0 -i concat-final.txt -c copy thor-vs-hercules-final.mp4
echo "=== FINAL ==="
ffprobe -v error -show_entries format=duration,size \
  -show_entries stream=codec_name,codec_type,width,height,r_frame_rate \
  -of default=noprint_wrappers=1 thor-vs-hercules-final.mp4
