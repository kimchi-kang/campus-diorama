"""배포할 파일만 골라 묶는다. 대조자료와 옛파일은 넣지 않는다.
python3 기타/도구/bundle.py zip            → 기타/Campus-15.zip (문서 포함)
python3 기타/도구/bundle.py public <폴더>   → 공개 저장소에 올릴 파일을 그 폴더에 복사 (작업 문서 제외)"""
import json, os, shutil, sys, tempfile, unicodedata, zipfile
from pathlib import Path

where = Path(sys.argv[2]).resolve() if sys.argv[1:2] == ['public'] and len(sys.argv) == 3 else None
if not where and sys.argv[1:] != ['zip']:
    sys.exit(__doc__)
os.chdir(Path(__file__).resolve().parents[2])
from work import global_guard
guard = global_guard()
FOLDERS = json.loads(Path('기타/자료/학교.json').read_text(encoding='utf-8'))
APP, BUILT = Path('기타/앱'), ['index.html', 'buildings.html']
files = [Path('학교별', name, code + ext) for code, name in FOLDERS.items() for ext in ('.json', '.js', '.jpg')
         if not (code == 'gnu' and ext == '.jpg' and not json.loads(Path('학교별', name, code+'.json').read_text())['buildings'])]
files += [p for p in sorted(APP.iterdir()) if p.suffix in ('.js', '.html') and p.name not in BUILT]
files += [p for p in sorted(Path('기타/도구').iterdir()) if p.suffix in ('.cjs', '.mjs', '.py', '.html', '.sh')]
files += [p for p in sorted(Path('기타/자료').iterdir()) if p.suffix in ('.json', '.txt', '.csv')]
files.append(Path('기타/도구/palette.js'))
if not where:
    files.append(Path('기타/도구/studio-scene.js'))
if where:
    files = [p for p in files if not p.name.startswith(('vworld-', 'studio', 'geometry-check', 'scene-check', 'palette'))]    # 지도 캡처와 부분 제작 도구는 작업 폴더에서만 쓴다.
    if not where.is_dir():
        sys.exit('폴더가 없습니다: ' + str(where))
    for p in files:
        (where / p).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(p, where / p)
    for name in BUILT:                      # 홈페이지 주소가 바뀌지 않도록 맨 위에 둔다.
        shutil.copyfile(APP / name, where / name)
    print('공개용 파일', len(files) + 2)
else:
    files += sorted(Path('기타/도구/검사').glob('*.test.cjs'))
    files += [APP / n for n in BUILT] + [Path('기타/README.md')] + sorted(Path('전체지침').glob('*.md')) + sorted(p for n in ('이어서하기', '대상별현황', '작업기록') for p in Path('학교별').glob(f'*/{n}.md'))
    with tempfile.TemporaryDirectory(dir='기타') as t:
        made = Path(t, f'Campus-{sum(p.suffix == ".jpg" for p in files)}.zip')
        with zipfile.ZipFile(made, 'w', zipfile.ZIP_DEFLATED) as z:
            for p in files:                 # 한글 경로는 NFC로 저장한다.
                z.write(p, unicodedata.normalize('NFC', str(p)))
        with zipfile.ZipFile(made) as z:
            for p in files:
                if z.read(unicodedata.normalize('NFC', str(p))) != p.read_bytes():
                    raise ValueError(p)
        os.replace(made, Path('기타') / made.name)
    print('압축', len(files))
