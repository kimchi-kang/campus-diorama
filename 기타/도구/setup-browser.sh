#!/usr/bin/env bash
# 설치는 환경 준비 단계에서만 한다. 프로젝트에 패키지나 브라우저를 넣지 않는다.
set -eu
case "${1:-}" in
  ""|--with-deps) ;;
  *) echo '사용법: bash 기타/도구/setup-browser.sh [--with-deps]' >&2; exit 1 ;;
esac
if [ "$#" -gt 1 ]; then exit 1; fi
prefix="$HOME/.cache/campus-browser"
mkdir -p "$prefix"
npm install --prefix "$prefix" --no-audit --no-fund --no-save --ignore-scripts playwright@1.66.1
"$prefix/node_modules/.bin/playwright" install --no-shell "$@" chromium
