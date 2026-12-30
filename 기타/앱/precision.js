// 학교 JSON의 선택 확장. 구형 번호는 그대로 두고, 브라우저·제작·검사에 같은 규칙을 적용한다.
const campusSpec=(()=>{
 const types=new Set(['road','foot','footway','path','pedestrian','steps','cycleway','plaza','track','underground','hidden'])
 const vehicle=(w,o)=>o?.kind==='road'||((!o?.kind||o.kind==='track')&&w>=4)
 const hidden=o=>o?.kind==='underground'||o?.kind==='hidden'
 const check=(value,msg)=>{if(!value)throw Error('정밀 자료 확인 · '+msg)}
 const finite=Number.isFinite,positive=n=>finite(n)&&n>0
 const record=o=>o!==null&&typeof o==='object'&&!Array.isArray(o)
 const fields=(o,keys,where)=>check(record(o)&&Object.keys(o).every(k=>keys.split(' ').includes(k)),where+' 항목명')
 const point=(p,n=2)=>Array.isArray(p)&&p.length===n&&p.every(finite)
 const text=s=>typeof s==='string'&&s.trim().length>0
 const color=c=>/^#[a-fA-F0-9]{6}$/.test(c)
 const index=(n,a)=>Number.isInteger(n)&&n>=0&&n<a.length
 function validate(D){
  const p=D.precision??{version:1}
  fields(p,'version routes crossings junctions terrain water buildings fixtures exclude reviews','precision')
  check(p.version===1,'지원하지 않는 version')
  for(const [key,rows] of Object.entries(p))if(key!=='version')check(Array.isArray(rows),key+' 배열')
  const ids=new Set()
  for(const [key,rows] of Object.entries(p))if(key!=='version')for(const row of rows){
   check(record(row)&&text(row.source)&&row.source!=='근거 ID를 입력하세요'&&!/(?:api[_-]?key|servicekey|[?&]key)\s*=/i.test(row.source),key+' 근거 또는 추정 사유')
   const id=key+'/'+row.id
   check((text(row.id)||Number.isSafeInteger(row.id))&&!ids.has(id),id+' 번호 또는 중복')
   ids.add(id)
  }
  for(const [i,[w,path,o]] of D.roads.entries()){
   check(positive(w)&&path.length>=2&&path.every(q=>point(q)),i+' 도로 폭·좌표')
   if(o?.kind)check(types.has(o.kind),i+' 도로 종류 '+o.kind)
  }
  for(const r of p.routes||[]){
   fields(r,'id source kind widths left right curb line edge paver noBridge automaticCrossing','도로')
   check(index(r.id,D.roads)&&types.has(r.kind),'도로 번호·종류')
   const path=D.roads[r.id][1]
   if(r.widths!==undefined)check(Array.isArray(r.widths)&&r.widths.length===path.length&&r.widths.every(w=>positive(w)&&w<=D.size)&&path.every(([x,z],i)=>!i||Math.hypot(x-path[i-1][0],z-path[i-1][1])>=.04),'지점별 도로 폭·점 간격')
   for(const k of ['left','right','curb'])if(k in r)check(finite(r[k])&&r[k]>=0,k)
   for(const k of ['noBridge','automaticCrossing'])if(k in r)check(typeof r[k]==='boolean',k)
   if('line' in r)check(['single','double','none'].includes(r.line),'중앙선')
   if('edge' in r)check(['white','yellow','double-yellow','none'].includes(r.edge),'가장자리선')
   if('paver' in r)check([1,2,7,8,9].includes(r.paver),'보행 포장')
  }
  for(const c of p.crossings||[]){
   fields(c,'id source road at angle width length','횡단보도')
   check(index(c.road,D.roads)&&point(c.at)&&finite(c.angle)&&positive(c.width)&&positive(c.length),'횡단보도')
  }
  for(const j of p.junctions||[]){
   fields(j,'id source road polygon','교차로')
   check(index(j.road,D.roads)&&Array.isArray(j.polygon)&&j.polygon.length>=3&&j.polygon.every(q=>point(q)),'교차로')
  }
  for(const r of p.terrain||[]){
   fields(r,'id source points step flat radius','국소 지형')
   check(finite(r.step)&&r.step>=.2&&r.step<=10&&positive(r.radius)&&r.radius>=r.step&&finite(r.flat??0)&&(r.flat??0)>=0&&(r.flat??0)<r.radius,'국소 지형 간격·반경')
   check(Array.isArray(r.points)&&r.points.length&&r.points.every((a,i)=>point(a,3)&&Math.max(Math.abs(a[0]),Math.abs(a[1]))<=D.size/2&&(!i||Math.hypot(a[0]-r.points[i-1][0],a[1]-r.points[i-1][1])>.01)),'국소 지형 기준점')
  }
  const material=m=>{
   fields(m,'color roughness metalness pattern','외장재')
   check(color(m.color)&&['roughness','metalness'].every(k=>!(k in m)||finite(m[k])&&m[k]>=0&&m[k]<=1),'외장재 색·거칠기·금속성')
   if(m.pattern)check(['brick','stone','panel','plain'].includes(m.pattern),'표면 무늬')
  }
  for(const b of p.buildings||[]){
   fields(b,'id source mode height wall roof faces doors parts','정밀 건물')
   check(b.mode==='replace'&&index(b.id,D.buildings)&&positive(b.height)&&color(b.roof),'정밀 건물 번호·높이·지붕')
   material(b.wall)
   const outline=D.buildings[b.id][2],seen=new Set()
   const limit=j=>{
    check(index(j,outline),'벽 번호 '+j)
    const [x,z]=outline[j],[u,v]=outline[(j+1)%outline.length]
    return Math.hypot(u-x,v-z)/2
   }
   check(Array.isArray(b.faces)&&Array.isArray(b.doors)&&b.doors.length,'입면·주출입문')
   for(const face of b.faces){
    fields(face,'edge finish windows','입면')
    const half=limit(face.edge)
    check(!seen.has(face.edge)&&Array.isArray(face.windows),'중복 입면·창 배열')
    seen.add(face.edge)
    if(face.finish)material(face.finish)
    for(const w of face.windows){
     fields(w,'s y width height pitch count rows rise panes inset frame glass omit','창')
     const rows=w.rows??1,panes=w.panes??2
     check([w.count,rows,panes].every(v=>Number.isInteger(v)&&v>0)&&rows*w.count*panes<=5000&&panes<=30,'창 개수')
     check(finite(w.s)&&finite(w.y)&&positive(w.width)&&positive(w.height)&&positive(w.pitch)&&w.pitch>=w.width&&(rows===1||positive(w.rise)&&w.rise>=w.height),'창 치수')
     check(Math.max(Math.abs(w.s),Math.abs(w.s+w.pitch*(w.count-1)))+w.width/2<=half+.01&&w.y+w.height+(rows-1)*(w.rise??0)<=b.height+.01,'벽을 벗어난 창')
     check((w.frame===undefined||color(w.frame))&&(w.glass===undefined||color(w.glass))&&finite(w.inset??0)&&(w.inset??0)>=0,'창틀·유리')
     if(w.omit)check(Array.isArray(w.omit)&&w.omit.every(i=>Number.isInteger(i)&&i>=0&&i<rows*w.count),'생략할 창 번호')
    }
   }
   for(const d of b.doors){
    fields(d,'edge s width height canopy','출입문')
    check(finite(d.s)&&positive(d.width)&&positive(d.height)&&Math.abs(d.s)+d.width/2<=limit(d.edge)+.01&&d.height<=b.height&&finite(d.canopy??0)&&(d.canopy??0)>=0,'출입문 위치·치수')
   }
   check(Array.isArray(b.parts??[]),'부착물 목록')
   for(const a of b.parts||[]){
    fields(a,'edge kind s out y size color text count pitch','부착물')
    limit(a.edge)
    check(['box','pipe','sign','fin','column','vent','balcony','canopy','roof'].includes(a.kind)&&[a.s,a.out,a.y].every(finite)&&point(a.size,3)&&a.size.every(positive)&&color(a.color),'부착물 종류·치수')
    check(Number.isInteger(a.count??1)&&(a.count??1)>0&&(a.count??1)<=500&&finite(a.pitch??0)&&(!(a.count>1)||a.pitch!==0)&&(a.kind!=='sign'||text(a.text)),'부착물 반복·문구')
   }
  }
  const placed=new Set()
  for(const f of p.fixtures||[]){
   const keys={tree:'shape height width trunk lean',lamp:'height arm heads',bench:'width',sign:'width height text',parking:'width length count',garage:'width height length startY drop text'}
   check(Object.hasOwn(keys,f.kind),'시설 종류')
   fields(f,'id source at kind color angle '+keys[f.kind],f.kind)
   check(point(f.at)&&Math.max(...f.at.map(Math.abs))<=D.size/2&&finite(f.angle??0)&&color(f.color),'시설 좌표·방향·색')
   const loc=[f.kind,...f.at].join('/')
   check(!placed.has(loc),'같은 위치의 시설 중복 '+loc)
   placed.add(loc)
   for(const key of keys[f.kind].split(' ')){
    if(['height','width','length','trunk','drop'].includes(key))check(positive(f[key])&&f[key]<=D.size,f.kind+' '+key)
   }
   if(f.kind==='tree')check(['round','wide','pine','cone','willow'].includes(f.shape)&&finite(f.lean??0)&&Math.abs(f.lean??0)<60,'수형·기울기')
   if(f.kind==='lamp')check(finite(f.arm)&&f.arm>=0&&[1,2].includes(f.heads),'등기구')
   if(f.kind==='sign')check(text(f.text),'표지 문구')
   if(f.kind==='parking')check(Number.isInteger(f.count)&&f.count>0&&f.count<=500,'주차면 수')
   if(f.kind==='garage')check(finite(f.startY)&&text(f.text)&&f.width>=1&&f.length>=1,'주차장 진입부')
  }
  for(const a of p.exclude||[]){
   fields(a,'id source at kind radius','자동 배치 제외')
   check(point(a.at)&&positive(a.radius)&&['tree','bench','lamp','steps','sign'].includes(a.kind),'제외 구역')
  }
  for(const lake of p.water||[]){
   fields(lake,'id source level','수면')
   check(index(lake.id,D.areas)&&D.areas[lake.id][0]==='water'&&finite(lake.level),'수면 구역·고도')
  }
  for(const r of p.reviews||[]){
   fields(r,'id source front left right back roof entry color','건물 검수')
   check(index(r.id,D.buildings),'검수 대상 번호')
   for(const name of ['front','left','right','back','roof','entry','color']){
    const item=r[name]
    if(item===undefined)continue
    fields(item,'status sources note','검수 항목')
    check(['일치','부분','추정','불일치','미확인'].includes(item.status)&&text(item.note),'검수 상태와 관찰')
    if(item.status==='일치')check(['카카오','네이버','웹사진'].every(k=>text(item.sources?.[k])),'일치 판정의 양사·웹 근거')
   }
  }
  return p
 }
 function prepare(D){
  const p=validate(D)
  for(const row of p.routes||[]){
   const {id,source,...options}=row
   const old=D.roads[id]
   D.roads[id]=[old[0],old[1],{...old[2],...options}]
  }
  for(const c of [...p.crossings||[],...p.junctions||[]]){
   const [w,,opt]=D.roads[c.road]
   check(vehicle(w,opt),'교차로·횡단보도에 연결된 차도')
  }
  const ramps=(p.fixtures||[]).filter(f=>f.kind==='garage').map(f=>{
   const [x,z]=f.at,a=(f.angle||0)*Math.PI/180
   const end=[x+Math.cos(a)*f.length,z+Math.sin(a)*f.length,f.startY-f.drop]
   check(Math.max(Math.abs(end[0]),Math.abs(end[1]))<=D.size/2,'주차장 입구가 지형 밖')
   return {points:[[x,z,f.startY],end],flat:f.width/2+.3,radius:f.width/2+2,step:.25}
  })
  return ramps.length?{...p,terrain:[...ramps,...p.terrain||[]]}:p
 }
 function width(w,o,i,t){
  return o?.widths?o.widths[i-1]+(o.widths[i]-o.widths[i-1])*t:w
 }
 // 같은 구간의 가변 폭을 조사도·잔디 배제·미니맵에 옮긴다.
 function stroke(ctx,points,w,o,pad=0,min=0){
  if(!o?.widths){
   ctx.beginPath()
   for(const [x,z] of points)ctx.lineTo(x,z)
   ctx.lineWidth=Math.max(min,w+pad);ctx.stroke()
   return
  }
  for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],[u,v]=points[i],n=Math.max(1,Math.ceil(Math.abs(o.widths[i]-o.widths[i-1])/.25))
   for(let j=0;j<n;j++){
    ctx.beginPath();ctx.moveTo(x+(u-x)*j/n,z+(v-z)*j/n);ctx.lineTo(x+(u-x)*(j+1)/n,z+(v-z)*(j+1)/n)
    ctx.lineWidth=Math.max(min,width(w,o,i,(j+.5)/n)+pad);ctx.stroke()
   }
  }
 }
 function spatial(rows,bounds){
  const cells=new Map(),large=[],at=x=>Math.floor(x/32)
  for(const row of rows){
   const [l,t,r,b]=bounds(row).map(at)
   if(![l,t,r,b].every(Number.isSafeInteger)||(r-l+1)*(b-t+1)>256){large.push(row);continue}
   for(let i=l;i<=r;i++)for(let j=t;j<=b;j++){
    const k=i+','+j
    if(!cells.has(k))cells.set(k,[])
    cells.get(k).push(row)
   }
  }
  return (x,z,test)=>!!cells.get(at(x)+','+at(z))?.some(test)||large.some(test)
 }
 return {spatial,stroke,width,validate,prepare,vehicle,hidden}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=campusSpec
