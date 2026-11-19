#!/usr/bin/env bash
# Master to -14 LUFS / <= -1.5 dBTP: static gain + 4x-oversampled peak limiter (keeps the mix's dynamics, unlike
# loudnorm's dynamic fallback). Video stream copied untouched. Re-measures and corrects the gain once if off by > 0.3 LU.
set -euo pipefail
B=/c/Users/Asus/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin
FF=$B/ffmpeg; FP=$B/ffprobe
IN=/c/Users/Asus/Downloads/FeiFei_edo_v1_raw.mp4
OUT=/c/Users/Asus/Downloads/FeiFei_edo_v1.mp4
T=-14

meas() { local af="ebur128=peak=true"; [ -n "${2:-}" ] && af="$2,$af"; "$FF" -hide_banner -nostats -i "$1" -vn -af "$af" -f null - 2>&1 | sed -n "/Summary:/,/Peak:/p"; }
ival() { echo "$1" | grep -E "^\s+I:" | awk '{print $2}'; }

s=$(meas "$IN"); I0=$(ival "$s")
G=$(awk -v t=$T -v i="$I0" 'BEGIN{printf "%.2f", t - i + 0.4}')
echo "raw: I=$I0 LUFS -> gain $G dB"
chain() { echo "volume=${1}dB,aresample=192000,alimiter=limit=0.79:attack=1:release=80:level=false,aresample=48000"; }

s=$(meas "$IN" "$(chain $G)"); I1=$(ival "$s")
G=$(awk -v t=$T -v i="$I1" -v g=$G 'BEGIN{d=t-i; if (d>0.3||d<-0.3) g+=d; printf "%.2f", g}')
echo "trial: I=$I1 -> final gain $G dB"

"$FF" -hide_banner -y -loglevel error -i "$IN" -c:v copy -af "$(chain $G)" \
  -c:a aac -b:a 256k -ar 48000 -movflags +faststart "$OUT"

echo "check:"; meas "$OUT" | grep -E "I:|Peak:|LRA:"
"$FP" -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate -of compact "$OUT"
