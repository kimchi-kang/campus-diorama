"""기본은 건물대조표.csv만 만든다. --apply를 명시한 경우에만 facades.txt를 전교 JSON에 반영한다.
표준 라이브러리만 쓰므로 /tmp의 원본 사진이 없어도 다시 실행할 수 있다."""
import sys, csv, json, math, os, re
from collections import Counter
from pathlib import Path

os.chdir(Path(__file__).resolve().parents[2])
from work import global_guard
guard = global_guard()
if sys.argv[1:] not in ([], ['--csv-only'], ['--apply']):
    sys.exit('지원하는 인수: --csv-only 또는 --apply')
csv_only = sys.argv[1:] != ['--apply']
FOLDERS = json.loads(Path('기타/자료/학교.json').read_text(encoding='utf-8'))

if not csv_only:
    observations = json.loads(Path('기타/자료/observations.json').read_text(encoding='utf-8'))
    known, blocked, code = {}, set(), None
    for line in open('기타/자료/facades.txt', encoding='utf-8'):
        line = line.strip()
        if not line or line.startswith('#'):
            continue
        if line.startswith('['):
            code = line[1:-1]
        elif line.startswith('X'):
            blocked |= {(code, int(i)) for i in line.split()[1:]}
        else:
            i, ref, mat, floors, form = line.split()
            known[code, int(i)] = (ref, mat, int(floors), form)

# 이름으로 판별되는, 일반 건물이 아닌 구조물
KINDS = [('deck', r'공중보행로|구름다리'), ('statue', r'백마상'), ('gate', r'정문|서문\)|후문'),
         ('glasshouse', r'온실(?!관리)'), ('pavilion', r'정자|금란정')]
PLAIN = {'band', 'bays', 'slit', 'panel'}          # 옆 건물에서 빌려와도 되는 단순 입면
SKIP = {'glass', 'rock', 'blue', 'dark'}           # 개별성이 강해 추정에 쓰지 않는 재질

def area(p):
    return abs(sum(p[i][0]*p[i-1][1] - p[i-1][0]*p[i][1] for i in range(len(p)))) / 2

def middle(p):
    xs, ys = [q[0] for q in p], [q[1] for q in p]
    return (min(xs)+max(xs))/2, (min(ys)+max(ys))/2

# 지도에는 지하주차장이 지상과 구분 없이 들어 있어 광장에 주차면이 깔린다. (중심 좌표로 지정)
UNDERGROUND = {'inu': (171, -88), 'knu': (3, -257)}

def oval(cx, cz, ux, uz, length, width):
    """직선 구간과 반원으로 된 육상 트랙 윤곽. (ux, uz)는 긴 축 방향."""
    r, half, out = width/2, length/2 - width/2, []
    for side in (1, -1):
        for j in range(17):
            a = math.pi*j/16 - math.pi/2
            u, v = side*(half + r*math.cos(a)), side*r*math.sin(a)
            out.append([round(cx + u*ux - v*uz, 1), round(cz + u*uz + v*ux, 1)])
    return out

# 지도에 빠졌지만 위성영상에서 확인되는 운동장
EXTRA = {'inu': [['track', oval(-109, -224, .563, -.826, 176, 92), 'satellite'], ['pitch', oval(-109, -224, .563, -.826, 157, 73), 'satellite'],
                 ['sand', [[-219+a*.563*36+b*.826*39, -116-a*.826*36+b*.563*39] for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))], 'satellite']]}

ledger = []
for path in (Path('학교별', FOLDERS[c], c + '.json') for c in sorted(FOLDERS)):
    d = json.loads(path.read_text(encoding='utf-8'))
    k = d['id']
    if not csv_only and k not in ('gangneung','wonju','samcheok','dogye','korea'):
        if k in UNDERGROUND:
            d['areas'] = [a for a in d['areas'] if a[0] != 'parking' or math.dist((sum(q[0] for q in a[1])/len(a[1]), sum(q[1] for q in a[1])/len(a[1])), UNDERGROUND[k]) > 3]
        d['areas'] = [a for a in d['areas'] if a[2:] != ['satellite']] + EXTRA.get(k, [])
        donors = [(middle(d['buildings'][i][2]), m, f) for (c, i), (_, m, _, f) in known.items() if c == k and m not in SKIP]
        common = Counter(m for _, m, _ in donors).most_common(1)[0][0]
        for i, (b, spec) in enumerate(zip(d['buildings'], d['comparison'])):
            extra = observations.get(k, {}).get(str(i), [])
            if extra:
                spec['angles'] = extra
            else:
                spec.pop('angles', None)
            name, size = b[0], area(b[2])
            for key in ('guess', 'kind'):
                spec.pop(key, None)
            kind = next((v for v, pattern in KINDS if re.search(pattern, name)), None)
            if kind:
                spec['kind'] = kind
            if (k, i) in known:
                ref, mat, floors, form = known[k, i]
                spec.update(mat=mat, h=floors, form=form)
                if ref == 'P':
                    assert any(a['source']=='외관 사진 검색' for a in extra), (k, i)
                    spec['state'] = '외관 사진 참고'
                elif ref in ('N', 'O'):
                    assert any(a['source'].startswith('네이버' if ref=='N' else '강원대' if k=='kangwon' else '춘천교대' if k=='cnue' else '부산대') for a in extra), (k, i)
                    spec['state'] = '공식 사진 참고' if ref=='O' else '네이버 거리뷰 참고'
                elif spec['state'] in ('로드뷰 자동 표본', '로드뷰 판독 보류', '로드뷰 가림', '지붕 색 표본'):
                    spec['state'] = '로드뷰 육안 참고'
            else:
                if (k, i) in blocked:
                    spec['state'] = '로드뷰 가림'
                # 확인하지 못한 외벽은 가장 가까운 확인 건물의 재질을 빌리고 추정임을 표시한다.
                x, y = middle(b[2])
                near = min(donors, key=lambda q: math.dist(q[0], (x, y)))
                mat = near[1] if math.dist(near[0], (x, y)) < 180 else common
                form = near[2] if near[2] in PLAIN else 'bays'
                if size < 130:
                    mat, form = 'gray', 'panel'
                spec.update(mat=mat, form=form, h=0)
                # 본부와 도서관은 사진을 보고 전면을 따로 만들었으므로 추정으로 표시하지 않는다.
                if spec['state'] not in ('본부 로드뷰 참고', '도서관 사진 참고'):
                    spec['guess'] = True
        path.write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    for i, (b, spec) in enumerate(zip(d['buildings'], d['comparison'])):
        name, size, extra = b[0], area(b[2]), spec.get('angles', [])
        ledger.append([k, i, name or f'이름 미등록 건물 {i+1}', round(size), b[1] or '', spec.get('roof') or '', spec['state'],
                       spec['mat'] + (' (추정)' if spec.get('guess') else ''), spec['form'] + (' (추정)' if spec.get('guess') else ''), spec.get('src', ''),
                       ' | '.join(a['source'] + ' ' + a['url'] for a in extra),
                       ' | '.join(a['note'] for a in extra)])


dest = Path('기타/자료/건물대조표.csv')
temp = dest.with_suffix('.csv.tmp')
with open(temp, 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f)
    w.writerow(['학교', '모델 번호', '건물', '윤곽 면적 ㎡', '지도 층수', '지붕 색 표본', '외관 자료', '재질 유형', '형태 요소', '참고 위치 또는 사진', '추가 자료', '다른 각도에서 확인한 부분'])
    w.writerows(ledger)
os.replace(temp, dest)
print(len(ledger), Counter(r[6] for r in ledger))
