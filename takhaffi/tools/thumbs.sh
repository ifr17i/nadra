#!/usr/bin/env bash
# صور اختيار المكان: tools/thumbs.sh مجلد_مؤقت [ids]
set -e; cd "$(dirname "$0")/.."; o=$1; shift
declare -A V=([majlis]="1.9,1.35,1.75;-2.6,.95,-2.6;56" [toys]="3.2,1.4,0;-2,.8,2;62" [bait]="-6,1.5,5;0,.9,0;62" [school]="-6,1.6,-5;-1,.7,-1.5;62" [souq]="-11,1.5,8;0,.9,0;62" [hyper]="-10,1.5,8;0,.9,0;62")
for m in ${@:-majlis toys bait school souq hyper}; do node tools/maps.cjs shot "$o" $m "${V[$m]}"; ffmpeg -v error -y -i "$o/${m}0.png" -vf "crop=720:430:118:5,scale=480:-1:flags=lanczos" -quality 82 img/$m.webp; done; ls -la img
