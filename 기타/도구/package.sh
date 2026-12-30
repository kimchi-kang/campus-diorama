set -eu
cd "$(dirname "$0")/../.."
if [ "$#" -ne 0 ]; then echo '통합 압축은 인수 없이 실행하세요.' >&2; exit 1; fi
if [ -z "${CAMPUS_PACKAGE_ROOT:-}" ]; then exec python3 기타/도구/work.py package; fi
for f in 기타/앱/*.js 기타/도구/*.js 기타/도구/*.cjs 기타/도구/*.mjs 학교별/*/*.js; do node --check "$f"; done
python3 -B 기타/도구/apply-facades.py --csv-only
node 기타/도구/atlas.mjs
node 기타/도구/campus-check.cjs
node 기타/도구/craft.cjs report --all
python3 -B 기타/도구/bundle.py zip
