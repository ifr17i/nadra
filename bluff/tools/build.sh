#!/usr/bin/env bash
# Builds bluff/app.js from src. Usage: bluff/tools/build.sh
set -euo pipefail
cd "$(dirname "$0")/.."; THREE=0.170.0; D="${XDG_CACHE_HOME:-$HOME/.cache}/bluff-build-$THREE"; mkdir -p "$D"
[ -x "$D/node_modules/.bin/esbuild" ] || (cd "$D" && npm init -y >/dev/null && npm i --silent three@$THREE esbuild@0.28.2)
IN=${1:-src/main.js}; OUT=${2:-app.js}
NODE_PATH="$D/node_modules" "$D/node_modules/.bin/esbuild" "$IN" --bundle --minify --charset=utf8 --format=esm --legal-comments=none --outfile="$OUT" --log-level=warning
echo "$OUT $(wc -c < "$OUT")"
