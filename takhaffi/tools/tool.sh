#!/usr/bin/env bash
cd "$(dirname "$0")/.."; d="${XDG_CACHE_HOME:-$HOME/.cache}/nadra-build-0.170.0-0.28.2"; NODE_PATH="$d/node_modules" "$d/node_modules/.bin/esbuild" src/tool.js --bundle --minify --charset=utf8 --format=esm --target=es2022 --outfile=tools/tool.js --log-level=warning
