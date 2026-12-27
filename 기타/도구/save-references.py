"""건물별 비교용 로컬 색인. 브라우저로 확인한 자료는 배포 압축에서 제외한다."""
import csv, json, os, re, shutil
from pathlib import Path

os.chdir(Path(__file__).resolve().parents[2])
folder = Path('기타/대조자료')
schools = json.loads(Path('기타/자료/학교.json').read_text())

def local(key):
    # 'walkref/knu-76' 같은 열쇠를 그 학교 폴더의 실제 경로로 바꾼다.
    group, name = key.split('/')
    return '학교별/'+schools[re.match('[a-z]+', name)[0]]+'/대조자료/'+group+'/'+name
folder.mkdir(exist_ok=True)

def archive(src, dst):
    if src.is_file() and not dst.exists():
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)

for group in ['walkref', 'nviews', 'field']:
    for file in Path('/tmp', group).glob('*.json'):
        if not re.match(r'^(cbnu|cnu|knu|kangwon|seoultech|inu|jbnu|jnu|pnu|pknu)-?\d+b?$',file.stem):
            continue
        for f in [file, file.with_suffix('.jpg')]:
            archive(f, Path(local(group+'/'+f.name)))
for f in ['kangrefs.json','pusannames']:
    archive(Path('/tmp',f),folder/('pusannames.json' if f=='pusannames' else f))

def read(name):
    p=Path(local(name)+'.json')
    return json.loads(p.read_text()) if p.exists() else {}
def photo(key):
    return key+'.jpg' if Path(local(key)+'.jpg').exists() else ''
obs=json.loads(Path('기타/자료/observations.json').read_text())
items=[]
with open('기타/자료/건물대조표.csv',encoding='utf-8-sig') as f:
    for k,i,name,area,_,_,status,mat,form,src,_,_ in list(csv.reader(f))[1:]:
        key=k+i
        kakao='walkref/'+k+'-'+i
        naver='nviews/'+key
        nav=read(naver)
        extra=obs.get(k,{}).get(i,[])
        pending=status in ['로드뷰 가림','지붕 색 표본']
        links={a['source']:a['url'] for a in extra}
        if src and src not in links.values(): links['대표 자료']=src
        if read(kakao).get('url') and read(kakao)['url'] not in links.values():links['카카오 후보']=read(kakao)['url']
        pictures={'걷기 렌더':photo('render/'+key),'카카오 후보':photo(kakao),
                  '네이버 '+nav.get('date','')+(' · 반영' if any(a.startswith('네이버 거리뷰') for a in links) else ' · 후보'):photo(naver)}
        for side,label in [('west','서남쪽'),('south','남쪽'),('roof','지붕'),('north','북쪽')]:
            pictures['3D '+label]=photo('model/'+key+'-'+side)
        for p in sorted(Path('학교별',schools[k],'대조자료/angles').glob(key+'-*.json')):
            a=json.loads(p.read_text())
            label='카카오 다른 촬영점 '+a['id']+(' · 대조' if any(b['url']==a['url'] for b in extra) else ' · 후보')
            links[label]=a['url']
            pictures[label]=photo('angles/'+p.stem)
        for suffix in ['','b']:
            query='field/'+key+suffix
            if read(query):
                label='사진 검색 '+read(query)['q']
                pictures[label]=photo(query)
                links[label]=read(query)['url']
        if key=='knu26':
            # 현장 사진과 같은 방향의 모델을 나란히 둔다. 수목과 맞은편 건물만 보이는 촬영점은 제외.
            order=['model/knu26-west.jpg','field/knu26.jpg','model/knu26-south.jpg','angles/knu26-57.jpg',
                   'model/knu26-north.jpg','angles/knu26-58.jpg','model/knu26-roof.jpg','angles/knu26-61.jpg','render/knu26.jpg']
            pictures={label:path for path in order for label,f in pictures.items() if f==path}
            links={a:b for a,b in links.items() if not a.startswith('사진 검색 ') and a!='카카오 다른 촬영점 9 · 후보'}
        items.append(dict(k=k,i=i,name=name,area=int(float(area)),status=status,pending=pending,
                          photos={a:b for a,b in pictures.items() if b},links=links,
                          note=' / '.join(a['note'] for a in extra),nav=nav.get('title','') if photo(naver) else ''))
items.sort(key=lambda a:(not a['pending'],not bool(a['nav']),-a['area']))
with (folder/'자료색인.csv').open('w',encoding='utf-8-sig') as f:
    writer=csv.writer(f)
    writer.writerow(['코드','모델 번호','이름','상태','면적 ㎡','네이버 검색결과 제목','대조 메모','로컬 파일','참고 링크'])
    for a in items:
        writer.writerow([a['k'],a['i'],a['name'],a['status'],a['area'],a['nav'],a['note'],
                         ' | '.join(map(local,a['photos'].values())),' | '.join(a['links'].values())])
# 다음 검토 대상을 자료집과 같은 순서로 둔다. 미확인 사진 후보는 자동 승인하지 않는다.
with (folder/'미확인.csv').open('w',encoding='utf-8-sig') as f:
    writer=csv.writer(f)
    writer.writerow(['학교','모델 번호','건물명','현재 상태','면적 ㎡','우선 확인할 자료','현장 대조용 위치','걷기 화면','정면','측면','후면','입구와 계단','확인일'])
    for a in items:
        if not a['pending']:
            continue
        k,i=a['k'],a['i']
        task='네이버 검색 위치와 간판 일치 확인' if a['nav'] else '카카오 다른 촬영 지점 찾기' if a['status']=='로드뷰 가림' else '위성 윤곽과 공식 캠퍼스맵 대조'
        if '미등록' in a['name']:
            task='인접 건물과 대조해 이름과 용도 확인'
        writer.writerow([schools[k],i,a['name'],a['status'],a['area'],task,
                         next(iter(a['links'].values()),''),'../앱/index.html#'+k+'/b'+i,'','','','',''])
template=Path('기타/도구/reference-view.html').read_text()
(folder/'index.html').write_text(template.replace('/*DATA*/[{},[]]',json.dumps([schools,items],ensure_ascii=False).replace('</','<\\/')))
for k,school in schools.items():
    a=[x for x in items if x['k']==k]
    todo=[x for x in a if x['pending']]
    print('|',school,k,'|',len(a),'|',len(a)-len(todo),'|',sum(x['status']=='로드뷰 가림' for x in a),'|',sum(x['status']=='지붕 색 표본' for x in a),'|',sum(bool(x['note']) for x in a),'|')
print('추가 메모',sum(bool(x['note']) for x in items),'네이버 반영',sum(any(s.startswith('네이버 거리뷰') for s in x['links']) for x in items))
for name in ['walkref','nviews','field','render','angles','model']:
    print(name,len(list(Path('학교별').glob('*/대조자료/'+name+'/*.jpg'))))
