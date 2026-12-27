set -eu
cd "$(dirname "$0")/../.."
for f in 기타/앱/*.js 기타/도구/*.cjs 학교별/*/*.js; do node --check "$f"; done
python3 기타/도구/apply-facades.py
node 기타/도구/atlas.mjs
python3 기타/도구/bundle.py zip
