#!/usr/bin/env bash
# يبني app.js من src. three.js 0.170.0
set -euo pipefail; cd "$(dirname "$0")/.."; d="${XDG_CACHE_HOME:-$HOME/.cache}/nadra-build-0.170.0-0.28.2"; mkdir -p "$d"
[ -x "$d/node_modules/.bin/esbuild" ] || (cd "$d" && npm init -y >/dev/null && npm i --silent three@0.170.0 esbuild@0.28.2)
NODE_PATH="$d/node_modules" "$d/node_modules/.bin/esbuild" "${1:-src/main.js}" --bundle --minify --charset=utf8 --format=esm --target=es2022 --legal-comments=none --outfile="${2:-app.js}" --log-level=warning; wc -c "${2:-app.js}"
