#!/usr/bin/env bash
# Master a Kino export to -14 LUFS integrated, -1 dBTP, and make a phone copy.
# Usage: bash master.sh <raw export.mp4> <out basename without extension>
set -euo pipefail
IN="$1"; OUT="$2"
# pass 1: measure
J=$(ffmpeg -hide_banner -nostats -i "$IN" -af loudnorm=I=-14:TP=-1.5:LRA=7:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
mi=$(echo "$J" | grep input_i | sed 's/[^-0-9.]//g'); mtp=$(echo "$J" | grep input_tp | sed 's/[^-0-9.]//g')
mlra=$(echo "$J" | grep input_lra | sed 's/[^-0-9.]//g'); mth=$(echo "$J" | grep input_thresh | sed 's/[^-0-9.]//g')
off=$(echo "$J" | grep target_offset | sed 's/[^-0-9.]//g')
echo "measured I=$mi TP=$mtp LRA=$mlra"
# pass 2: linear normalisation, video copied untouched
ffmpeg -hide_banner -loglevel error -y -i "$IN" -c:v copy \
  -af "loudnorm=I=-14:TP=-1.5:LRA=7:measured_I=$mi:measured_TP=$mtp:measured_LRA=$mlra:measured_thresh=$mth:offset=$off:linear=true,aresample=48000" \
  -c:a aac -b:a 256k -movflags +faststart "$OUT.mp4"
# phone copy (smaller, same picture)
ffmpeg -hide_banner -loglevel error -y -i "$OUT.mp4" -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p -c:a copy -movflags +faststart "${OUT}_phone.mp4"
ffmpeg -hide_banner -nostats -i "$OUT.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I:|LRA:|Peak:)"
