// 인천대학교 송도캠퍼스. 학교 캠퍼스맵의 건물별 공식 사진, 카카오 로드뷰(2025~2026), 위성영상을 보고 적었다.
// 사진에 나오지 않는 뒷면은 앞면과 같은 재료로 추정했다.
{
// 지형지물: 로드뷰에서 길보다 높은 잔디 언덕, 콘크리트 옹벽, 막돌 석축이 확인된 건물
// 본부·도서관·인문대가 앉은 3~4m 높은 대지는 D.elev(브이월드 지형)에 들어 있다. 여기에는 대지 아래쪽 건물의 낮은 둔덕만 남긴다.
land.rise={2:[1.3,'grass'],16:[.4,'grass'],1:[.4,'grass']}
// 차도는 길을 따라 완만하게, 주차장·운동장·건물 둘레는 평평하게 고른다. 15m 격자만 쓰면 비탈 옆 차도가 옆으로 기운다.
{
 const raw=elevation
 // 지형 자료보다 우선하는 차도 높이: 지하 진입로는 대지 아래로 들어가고, 본부 로터리는 본부 앞마당과 맞춘다(로터리 값은 추정).
 const fixed={8:.5,7:3.3,302:3.3}
 // [윤곽, 높이(없으면 평균), 평평한 폭, 이어지는 폭]
 const pads=[],ring=i=>D.buildings[i][2]
 let segs,cells
 const setup=()=>{
  segs=[];cells=new Map()
  for(const [id,[w,p,o]] of D.roads.entries()){
   if(o?.kind==='underground'||w<4||p.length<2)continue
   // 3m마다 높이를 읽고 앞뒤 18m를 평균해 길이 방향 기울기만 남긴다.
   const pts=[]
   for(let i=1;i<p.length;i++){
    const [a,b]=p[i-1],[c,d]=p[i],n=Math.max(1,Math.ceil(Math.hypot(c-a,d-b)/3))
    for(let k=i>1?1:0;k<=n;k++)pts.push([lerp(a,c,k/n),lerp(b,d,k/n)])
   }
   const h=pts.map(q=>fixed[id]??raw(...q)),y=h.map((_,i)=>{let s=0,n=0;for(let k=Math.max(0,i-6);k<=Math.min(h.length-1,i+6);k++){s+=h[k];n++}return s/n})
   for(let i=1;i<pts.length;i++)segs.push([...pts[i-1],...pts[i],y[i-1],y[i],Math.max(w,...(o?.widths?.map(v=>Math.min(v,w+2.5))??[]))/2+Math.max(o?.left??1.46,o?.right??1.46)+.8])
  }
  // 차도 조각을 16m 칸에 나눠 담아 가까운 것만 살핀다.
  for(const s of segs)for(let i=Math.floor((Math.min(s[0],s[2])-16)/16);i<=(Math.max(s[0],s[2])+16)/16;i++)for(let j=Math.floor((Math.min(s[1],s[3])-16)/16);j<=(Math.max(s[1],s[3])+16)/16;j++){
   const k=i*1000+j;if(!cells.has(k))cells.set(k,[]);cells.get(k).push(s)
  }
  for(const [kind,p] of D.areas)if(['parking','pitch','track','sand'].includes(kind))pads.push(kind==='track'?[p,null,8,7]:[p,null,2,6])
  // 5호관 동측 지하주차장 진입로는 언덕을 평평하게 파고들어 간다(높이는 앞 도로 기준).
  {
   const w=ring(19),[x,z]=w[16],[a,b]=w[17%w.length],L=Math.hypot(a-x,b-z),X=(x+a)/2,Z=(z+b)/2,ux=(a-x)/L,uz=(b-z)/L
   const k=inside(w,X-uz*.12,Z+ux*.12)?-1:1,at=(u,o)=>[X+ux*u-uz*o*k,Z+uz*u+ux*o*k]
   pads.push([[at(-5.2,8.6),at(4,8.6),at(4,27.5),at(-5.2,27.5)],raw(...at(-.6,30)),.6,1.2])
  }
  pads.push([ring(7),3.9,9,9],[ring(11),1,8,9],[ring(30),.8,6,8],[ring(3),.2,5,8])
  for(const q of pads){
   const p=q[0],xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
   q[1]??=p.reduce((s,a)=>s+raw(...a),0)/p.length
   q.push(Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs))
  }
 }
 elevation=(x,z)=>{
  if(!segs)setup()
  let h=raw(x,z)
  for(const [p,y,flat,fade,x0,x1,z0,z1] of pads){
   const R=flat+fade
   if(x<x0-R||x>x1+R||z<z0-R||z>z1+R)continue
   const d=inside(p,x,z)?0:edgeDistance(p,x,z)
   if(d<R)h=lerp(y,h,smooth((d-flat)/fade))
  }
  let sum=0,total=0,near=0
  for(const [a,b,c,d,y0,y1,w] of cells.get(Math.floor(x/16)*1000+Math.floor(z/16))||[]){
   if(Math.min(a,c)>x+16||Math.max(a,c)<x-16||Math.min(b,d)>z+16||Math.max(b,d)<z-16)continue
   const [u,v]=closestPoint(x,z,a,b,c,d),q=1-smooth((Math.hypot(x-u,z-v)-w)/7)
   if(q<=0)continue
   const L=Math.hypot(c-a,d-b)||1,t=Math.hypot(u-a,v-b)/L,e=(q/(1+Math.hypot(x-u,z-v)))**2
   sum+=lerp(y0,y1,t)*e;total+=e;near=Math.max(near,q)
  }
  return total?lerp(h,sum/total,near):h
 }
}
land.dirt={0:1};land.court={10:[0x3f8059,0x3f8059],13:[0x3f8059,0x3f8059]}
land.hedge=0;land.avenue=0;land.sign='#24489c';land.edgeLine=true;land.nets=[]
land.trees=()=>[1,2,5,6,9,12,16,18,19,20,21].flatMap(i=>{const p=D.buildings[i][2],xs=p.map(q=>q[0]),zs=p.map(q=>q[1]),out=[];for(let n=0;n<140&&out.length<22;n++){const x=lerp(Math.min(...xs)-17,Math.max(...xs)+17,rand()),z=lerp(Math.min(...zs)-17,Math.max(...zs)+17,rand()),d=inside(p,x,z)?0:edgeDistance(p,x,z);if(d>5&&d<16)out.push([x,z])}return out})
// 인천대학교 송도캠퍼스 정문(동문)과 남2문(2026.8 로드뷰로 측정). 정문은 아카데미로 쪽에 있고, 두 문 모두 파란 기둥과 바퀴 달린 파란 철문, 초록 노면이다.
land.gateZones.push([213,-318,17],[402,-46.5,17],[-338.4,-42.6,14],[-63.7,-377.2,14])
land.extra=[()=>{
 const BLUE=0x1f66b4,mesh=masonry('rough',0xb9bcb9)
 // 문을 차도 실측 중심선 위에 놓고, 그 자리의 반폭을 돌려준다
 const seat=(x,z,r,i)=>{const [w,p,o]=D.roads[i];let best=[1e9];for(let j=1;j<p.length;j++){const q=closestPoint(x,z,...p[j-1],...p[j]),d=Math.hypot(x-q[0],z-q[1]);if(d<best[0]){const L=Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1])||1,t=Math.hypot(q[0]-p[j-1][0],q[1]-p[j-1][1])/L,a=Math.atan2(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]);best=[d,q,Math.cos(a-r)<0?a+Math.PI:a,o.widths?lerp(o.widths[j-1],o.widths[j],t)/2:w/2]}}return [gateFrame(...best[1],best[2]),best[3]]}
 const blueGate=(g,name,sub,H)=>{
  for(const s of [-1,1]){
   g.put(s*(H+.3),0,0,.42,2.7,.42,BLUE);g.put(s*(H+.3),0,2.7,.5,.07,.5,0x184f8c)
   // 안쪽으로 열린 철문: 틀, 살, 흰 원형 교표, 바퀴
   const u=s*(H+.45),L=3.6;for(const e of [.18,1.42])g.put(u,-L/2-.25,e,.09,.12,L,BLUE);for(let i=0;i<=16;i++)g.put(u,-.25-i*L/16,.2,.05,1.3,.05,BLUE)
   g.put(u,-L/2-.25,.45,.12,.78,.78,0xf5f6f4);g.label(u-s*.07,-L/2-.25,.84,.6,.5,'INU',{mode:'channel',color:'#1f5ca8',mainPx:230,weight:800,depth:.01,noShadow:true,dr:-s*Math.PI/2})
   for(const e of [.6,3.4])g.put(u,-e,0,.12,.2,.2,0x2a2c2e)
  }
  g.put(-H-.3,.3,2.05,1.15,.55,.06,0x184f8c);g.label(-H-.3,.34,2.32,1.1,.5,name,{mode:'channel',sub,color:'#ffffff',subColor:'#dce9f8',mainPx:170,subPx:80,depth:.01,noShadow:true})
 }
 // 돌망태 담장 위 검은 교명판
 const cage=(g,u,v,w,h=1.9,dr=0)=>{g.slab(u,v,0,w,h,.8,mesh,dr);const c=Math.cos(dr),s=Math.sin(dr);for(let i=0;i<=Math.round(w/.6);i++){const t=-w/2+i*w/Math.round(w/.6);g.put(u+t*c,v-t*s,0,.035,h,.86,0x8e9496,cube,dr)}for(let e=0;e<=h;e+=.47)g.put(u,v,e,w,.035,.86,0x8e9496,cube,dr)}
 const nameplate=(g,u,v,e)=>{g.put(u,v+.45,e,3.6,.62,.1,0x1b1d1f);g.label(u,v+.51,e+.31,3.4,.52,'INU 인천대학교',{mode:'channel',color:'#f4f4f0',mainPx:220,depth:.02,noShadow:true})}
 const green=(p,t,H)=>{p.fill(-H,H,-14,2.5,'#3f9c86');for(const s of [-1,1])p.line([s*(H-.2),-14],[s*(H-.2),6],'#e2b02c',.18);p.line([0,-14],[0,1.5],'#e2b02c',.14);p.text('주차장',-H/2,-8,1.2);p.text(t,H/2,-8,1.2);p.text('우선도로',H/2,-2.4,1);p.zebra(-H+.2,H-.2,3.4,7)}

 // 정문(동문)
 const [g,gH]=seat(217,-322.2,2.478,1)
 g.apron({u:[-21,17],v:[-15,16],roads:[[-gH,gH],[-21,17,8,16]],side:'#b4644c',tile:[.4,.2],draw:p=>{green(p,'보행자',gH);p.fill(-21,17,7,7.6,'#d8a53a');p.line([-21,12],[17,12],'#f1efe8',.14,[3,4])}})
 blueGate(g,'정문','Main Gate',gH)
 // 오른쪽 6m 화강석 교명 기둥: 두 장의 세로판
 {const S=masonry('ashlar',0xa6abae);g.slab(9.6,-4.6,0,2,.35,1.2,S);g.slab(9.1,-4.6,.3,.85,5.9,.7,S);g.slab(10.05,-4.6,.3,.75,5.4,.7,S)
 for(const f of [false,true]){const v=f?-5:-4.22;g.label(10.05,v,3.6,.62,4,'인천대학교',{mode:'channel',vertical:true,color:'#20262b',mainPx:120,depth:.03,flip:f});g.label(9.1,v,4.2,.7,3.2,'INCHEON',{mode:'channel',vertical:true,color:'#2c5f9e',mainPx:90,depth:.03,flip:f})}}
 cage(g,-11.2,-1.6,4.4,1.75);nameplate(g,-12,-1.6,1.05)
 // 초록 지붕 안내판 정자
 {const u=-17.4,v=.4;for(const a of [-1.7,1.7])for(const b of [-.8,.8])g.put(u+a,v+b,0,.13,2.3,.13,0x6d6f6a,pole);const M=new T.Mesh(new T.ConeGeometry(3.1,1,4),plain(0x4c8a78,.6,.1)),[a,b]=g.at(u,v);M.scale.set(1.15,1,.72);M.position.set(a,level(a,b)+2.8,b);M.rotation.y=g.r+Math.PI/4;M.castShadow=true;model.add(M);g.put(u,v,.75,2.9,1.4,.1,0xdfe6e4);g.label(u,v+.07,1.45,2.7,1.25,'캠퍼스 안내도',{mode:'plaque',sub:'INCHEON NATIONAL UNIVERSITY',bg:'#d7e6dc',color:'#2c4c3f',subColor:'#4c6b5d',mainPx:90,subPx:34})}
 g.put(-gH-2.5,-5,0,.16,3.7,.16,0x4b4f52,pole);g.put(-gH-2.5,-5,3.6,.6,.6,.6,0xf0ecdc,pole)
 // 앞 큰길의 신호등과 두 정류장 가운데 캠퍼스 쪽 정류장
 g.put(13.6,4.8,0,.3,7,.3,0x8b9195,pole);g.bar([13.6,4.8,6.4],[2,4.8,6.6],.16,0x8b9195);g.put(4,4.8,6.2,1.7,.44,.3,0x23282b)
 // 정문 승강장은 아래의 로드뷰 대조 좌표에 별도로 배치한다.
 g.register('인천대학교 정문',6.2,24)

 // 남2문
 const [s,sH]=seat(403,-46.4,.927,6)
 s.apron({u:[-14,27],v:[-15,15],roads:[[-sH,sH],[-14,27,8.5,15]],side:'#b4644c',tile:[.4,.2],draw:p=>{green(p,'보행자',sH);p.fill(-14,27,7.6,8.1,'#d8a53a')}})
 blueGate(s,'남2문','South Gate2',sH)
 cage(s,20.5,-.6,6.4,2.1);nameplate(s,18.6,-.6,1.25);cage(s,-9.6,-.6,5,1.4)
 for(const u of [-sH-2.3,sH+2.3,sH+5.5,sH+8.7]){s.put(u,2.4,0,1.5,.55,.8,0xc9c6bd);shrub(...s.at(u,2.4),.8,1)}
 s.register('인천대학교 남2문',2.8,20)

 // 서문과 북쪽 출입문(2026.8 로드뷰): 같은 파란 문 한 쌍, 양옆 벽돌 보도와 돌망태 교명 담장, 화분
 for(const [x,z,r,name,L,R,Lv,Rv] of [[-338.4,-42.6,-2.042,'서문',-12.5,18.1,2,5.5],[-63.7,-377.2,-2.339,'북쪽 출입문',-11.5,10.4,-1,-1]]){
  const [q,H]=seat(x,z,r,name==='서문'?327:5)
  q.apron({u:name==='서문'?[-9.6,9.6]:[-16,19],v:[-13,10],roads:[[-H,H]],side:'#b4644c',tile:[.4,.2],draw:p=>{p.fill(-H,H,-11,1.5,'#3f9c86');for(const s of [-1,1])p.line([s*(H-.2),-13],[s*(H-.2),3],'#e2b02c',.18);p.line([0,-13],[0,1.5],'#e2b02c',.14);p.zebra(-H+.2,H-.2,3.4,7);p.text('주차장',-H/2,-6,1.2);p.text('보행자',H/2,-6,1.2)}})
  blueGate(q,'INU',name,H)
  cage(q,L,Lv,4.6,1.9);cage(q,R,Rv,name==='서문'?3.8:5.4,1.9);nameplate(q,R-1.2,Rv,1.1);nameplate(q,L+.3,Lv,1.1)
  for(const u of [-H-2.5,H+2.5]){q.put(u,1.6,0,1.5,.6,.9,0x8a4d3c);shrub(...q.at(u,1.6),.95,1)}
  for(let i=0;i<8;i++)q.put(0,-3-i*1.2,0,.1,.75,.1,0xe4502c,pole)
  q.register('인천대학교 '+name,2.8,16)
 }

 // 하모니로 쪽 남쪽 문(카카오 2026-08·네이버 2026-04, 외곽 15번 지점): 파란 문, 초록 바닥, 북동쪽 벽돌 마당의 화분·접은 파라솔·경비 부스
 {
  const [q,H]=seat(132.4,316.9,.877,0),e=H-3.4
  q.apron({u:[-12,22],v:[-13,4],roads:[[-H,H]],side:'#b4644c',tile:[.4,.2],draw:p=>{p.fill(-H,H,-10,2,'#3f9c86');for(const s of [-1,1])p.line([s*(H-.2),-13],[s*(H-.2),3],'#e2b02c',.18);p.line([0,-13],[0,2],'#e2b02c',.14);p.zebra(-H+.2,H-.2,2.4,4);p.fill(H+.6,22,2.9,3.3,'#d8a53a')}})
  blueGate(q,'INU','인천대학교',H);cage(q,-13.5,-1.5,5,1.7)
  for(const [u,v,h] of [[5.6,1.2,1.9],[8.2,1.8,.8],[10.8,1.9,1.7],[13.4,1.4,.8],[-5.6,1.2,.8]]){q.put(u+Math.sign(u)*e,v,0,1.1,.5,1.1,0x8a4d3c);shrub(...q.at(u+Math.sign(u)*e,v),h,h>1?1:.95)}
  q.put(15.2+e,-1.4,0,.07,2.7,.07,0xc8cccb,pole);q.put(15.2+e,-1.4,1,.42,1.6,.42,0x35564a,pole)
  q.put(17.6+e,.2,0,1.1,1.9,1.1,0xd9d0bd);q.put(17.6+e,.2,1.9,1.4,.2,1.4,0xb3a78f);for(let i=0;i<4;i++)q.put(17.6+e,.78,.1+i*.24,1.1,.12,.03,0x2b2d2f)
  for(let i=0;i<7;i++)q.put(5+e+i*1.7,2.5,0,.13,.8,.13,0x9aa0a1,pole)
  q.register('인천대학교 남쪽 문',2.8,14)
 }
}]
const TRAVERTINE=0xc9ab8e,STONE=0xb9b5ad,ALU=0xb4bcc1,RED=0xa36b5c
// 벽에 덧붙인 얇은 유리 띠나 패널
const strip=(k,j,s0,s1,y0,y1,text,out=.16,poly)=>k.mass(k.rect(j,s0,s1,out,-.4,poly),y0,y1,text,{cope:null})
const E=(k,j,poly)=>k.edge(j,poly).L/2

// 1 대학본부. 카카오 로드뷰(정면·동남 옆면)와 공식·언론 사진(정면, 중앙광장 쪽)을 보고 앞뒤를 모두 입체로 짓는다.
// 앞(북동)과 뒤(남서 광장)는 같은 구성: 돌기둥 16개, 2단 슬래브, 유리 상층부, 가운데 원통. 층 높이와 지붕 위는 추정.
designs[7]=k=>{
 const F=16,W=32,D0=29,y=1.35,A=-7,B=5.8,e=k.edge(F),hint=e.at(0,-D0/2),body=k.rect(F,-W,W,0,-D0)
 const span=(s0,o0,s1,o1)=>real.span(e.at(s0,o0),e.at(s1,o1),hint,k.y0)
 const metal=plain(0xc4cbcc,.42,.35),dark=plain(0x4c5355,.7,.1),soffit=plain(0x686f70,.75,.1),wingStone=masonry('ashlar',0xdcd9d0)
 const top=k.y0,FL=[1.35,5.55,9.75],UP=[15.1,19],upper=[[15.1,16.7,0],[16.7,17.85,1],[17.85,19,1],[19,20.9,0],[20.9,21.95,1],[21.95,23,1]]
 k.deck(k.rect(F,-W,W,.2,-D0-.2),y)
 // 유리 뒤를 막는 속 덩어리. 그림자와 지붕 바닥을 맡는다
 const core=(s0,s1,o0,o1,a,b,roof)=>k.mass(k.rect(F,s0,s1,o0,o1),a,b,'conc/blank',{cope:null,roof,soffit:0x5c6263,autoRoof:false})
 core(-W+.3,A-.3,-4.8,-24.2,y,14,0x777777);core(B+.3,W-.3,-4.8,-24.2,y,14,0x777777)
 core(A-.4,B+.4,-11.4,-17.6,7.2,14,0x777777)
 core(-W+.35,W-.35,-3.92,-23.6,15.05,22.96,0xa9a698)
 // 저층 유리: 바닥부터 슬래브까지 세 층, 층 사이는 불투명 패널
 const low=[[y,y+.3,1,.55],[y+.3,4.55,0],[4.55,5.55,1,.75],[5.55,8.75,0],[8.75,9.75,1,.75],[9.75,13,0],[13,14,1,.6]]
 for(const f of [span(-W,-4.4,W,-4.4),span(W,-24.6,-W,-24.6)]){
  const front=f.sign===e.sign&&Math.abs(f.r-e.r)<.01,cut=front?[[-W,A],[B,W]]:[[-W,-B],[-A,W]]
  for(const [a,b] of cut){
   real.curtain(f,a,b,low,{floors:FL,pitch:1.15,shade:.85,frame:0x7f8c8d,deep:.16})
   real.soft(f,a,b,14,9.4,.03,.5);real.soft(f,a,b,y,y+1.6,.03,.35);real.soft(f,a,b,.1,3.2,y+.02,.45,true)
  }
 }
 for(const s of [A,B]){const f=real.span(e.at(s,-4.4),e.at(s,-24.6),e.at(s*2.4,-14),k.y0);real.curtain(f,-10.1,10.1,low,{floors:FL,shade:.6,frame:0x6f7b7d});real.soft(f,-10.1,10.1,14,8,.03,.55);real.soft(f,-10.1,10.1,.1,2.2,y+.02,.45,true)}
 for(const s of [-W,W]){const f=span(s,-4.4,s,-24.6);real.curtain(f,-10.1,10.1,[...low.slice(0,-1),[13,15.1,1,.8]],{floors:FL,frame:0x7f8c8d})}
 // 통로 위 유리 다리
 for(const o of [-11,-18]){const f=real.span(e.at(A,o),e.at(B,o),e.at((A+B)/2,-14.5),k.y0);real.curtain(f,-6.4,6.4,[[7,7.8,1,.6],[7.8,10.3,0],[10.3,11.1,1,.6],[11.1,14,0]],{floors:[7,10.8],shade:.65,frame:0x6f7b7d})}
 real.plate(k.rect(F,A,B,-11,-18),top+6.9,.12,soffit)
 // 앞뒤 슬래브: 두 단으로 접힌 금속 앞면, 어두운 패널 천장
 for(const back of [false,true]){
  const O=o=>back?-D0-o:o,S=28.9,f=back?span(W,-D0,-W,-D0):real.frame(e,k.y0)
  real.plate(k.rect(F,-S,S,O(.25),O(-6)),top+14,.5,metal)
  real.plate(k.rect(F,-S-.35,S+.35,O(.7),O(-6)),top+14.5,.6,metal)
  real.plate(k.rect(F,-S+.2,S-.2,O(.05),O(-4.45)),top+13.93,.08,soffit)
  for(let i=-16;i<=16;i++)real.bar(f,i*1.725,-2.2,13.905,.035,.03,4.4,0x33393a)
  for(const o of [-1.1,-2.5,-3.7])real.bar(f,0,o,13.905,S*2-.5,.03,.035,0x33393a)
  for(let i=-15;i<=15;i+=2)real.bar(f,i*1.725+.86,-3.1,13.88,.24,.05,.24,0xfff3d8)
  // 화강석 열주. 가운데 한 칸은 비워 통로가 보인다
  for(let i=1;i<=8;i++)for(const q of [-1,1]){
   const [a,b]=f.at(q*i*3.45,-1.3);real.column(a,b,top+y,12.6,.5);(k.posts??=[]).push([a,b,.85])
   real.bar(f,q*i*3.45,-.76,13.1,.16,.26,.2,0x3c4345)
  }
  // 16방향 입체 화면의 상층부. 정면은 완만한 곡면, 뒤쪽은 녹색 테라스를 두고 더 물린다.
  const recess=back?5.1:3.6
  const u=back?span(W,-D0+recess,-W,-D0+recess):span(-W,-recess,W,-recess)
  const R=12.2,half=Math.sqrt(R*R-(D0/2-recess)**2)
  for(const [a,b] of [[-W,-half],[half,W]]){
   real.curtain(u,a,b,upper,{floors:UP,pitch:.92,open:.035})
   real.bar(u,(a+b)/2,.42,18.96,b-a,.1,.85,0xc9d0d0)
   real.bar(u,(a+b)/2,.75,19.75,b-a,.05,.05,0x8b9697)
   for(let s=a+.5;s<b;s+=1.72)real.bar(u,s,.75,19,.04,.78,.04,0x8b9697)
   real.soft(u,a,b,23,21.2,.03,.5);real.soft(u,a,b,18.95,17.6,.03,.32)
  }
  if(back){
   real.plate(k.rect(F,-28.7,28.7,-D0-.37,-D0+5),top+15.1,.085,plain(0x477950,.95,0))
   for(let i=-22;i<=22;i++)real.bar(f,i*1.28,.39,15.16,.043,1.14,.05,0x9da8a7)
   for(const h of [15.36,16.25])real.bar(f,0,.39,h,56.5,.052,.07,0x9da8a7)
  }
 }
 for(const s of [-W,W]){
  const f=span(s,-3.6,s,-D0+5.1),L=(D0-8.7)/2
  real.curtain(f,-L,L,upper,{floors:UP,pitch:.92});real.soft(f,-L,L,23,21.2,.03,.5)
 }
 const ring=(r,n=80)=>Array.from({length:n},(_,i)=>e.at(Math.cos(i*2*Math.PI/n)*r,-D0/2+Math.sin(i*2*Math.PI/n)*r))
 // 한 개의 원통을 본동 지붕 위로 연장하고, 가운데가 열린 처마 아래로 유리 칸을 나눈다.
 const circle=ring(12.2,64),center=e.at(0,-D0/2)
 const rows=[[15.65,16.85,1],[16.85,18.02,1],[18.02,19.4,0],[19.4,20.8,2],[20.8,22.1,2],[22.1,23.45,2],[23.45,24.74,2],[24.74,26.02,2],[26.02,27.28,2]]
 for(let i=0;i<circle.length;i++){
  const f=real.span(circle[i],circle[(i+1)%circle.length],center,top)
  const v=Math.sin((i+.5)*Math.PI/32)*12.2
  const exposed=v>D0/2-3.8||v<5.3-D0/2
  real.curtain(f,-f.L/2,f.L/2,exposed?rows:rows.slice(6),{floors:[15.65,19.4,23.45],pitch:1.23,frame:0x9aa7a8,deep:.115,seed:i*.1})
  real.soft(f,-f.L/2,f.L/2,27.28,26,.03,.4)
 }
 real.plate(ring(12.21),top+15.1,.55,dark)
 real.plate(ring(12.49),top+15.55,.14,metal)
 real.plate(ring(13.55),top+27.27,.12,soffit,[ring(10.83)])
 real.plate(ring(13.65),top+27.39,.38,metal,[ring(10.78)])
 real.plate(k.rect(F,-W,W,-3.6,-D0+5.1),top+15.02,.1,dark)
 const roof=(a)=>k.rect(F,-W-a,W+a,-3.6+a,-D0+5.1-a)
 real.plate(roof(-.12),top+23,.22,dark)
 for(const [a,y,h,material] of [[1.35,23.22,.09,soffit],[1.43,23.31,.29,metal]]){
  real.plate(roof(a),top+y,h,material,[roof(-1.18)])
 }
 // 흰색 옥탑과 점검 통로로 나뉜 옥상 녹화 구획
 k.box(F,0,-13.5,23.24,14.2,2.65,8.8,0xa5acac)
 k.box(F,0,-13.5,25.89,14.6,.21,9.2,0xe0e3e2)
 for(let i=-3;i<=3;i++){
  k.box(F,i*1.45,-16.5,26.1,1.15,.41,.95,0xb7bbbd)
  k.box(F,i*1.45,-16.5,26.51,.77,.052,.77,0x636e72,pole)
 }
 for(const side of [-1,1]){
  k.box(F,side*19,-13.75,23.22,21,.14,17.4,0xb1a997)
  for(const s of [14.05,23.85])for(const d of [9.6,18.05]){
   k.box(F,s*side,-d,23.36,9.05,.14,7.5,0x808254)
   for(let j=-4;j<=4;j++)k.box(F,s*side+j,-d,23.5,.038,.012,7.5,0x737953)
  }
  k.box(F,side*30,-13.75,23.22,2.25,1.34,17.5,0xb7b9b3)
  k.box(F,side*30,-13.75,24.56,2.5,.12,17.8,0xe0ded7)
 }
 // 석재 날개동: 두께 있는 돌벽에 세로로 긴 창을 실제로 뚫는다
 for(const wing of [[k.p[18],k.p[0],k.p[1],e.at(32,-26.4)],[e.at(-32,-25.7),k.p[11],k.p[12],e.at(-32,-5.9)]]){
  const c=[0,1].map(i=>wing.reduce((a,q)=>a+q[i],0)/4)
  k.mass(real.grow(wing,-.55),0,15.7,'conc/blank',{cope:null,roof:0x9ea09a,autoRoof:false})
  wing.forEach((q,j)=>{
   const f=real.span(q,wing[(j+1)%4],c,k.y0),[x,z]=f.at(0,.4),L=f.L/2,[hx,hz]=hint,inner=Math.hypot(x-hx,z-hz)<W+1
   if(inner&&L>8)return
   const n=Math.max(2,Math.round((f.L-1.4)/2.05)),holes=[],low=Math.min(level(...f.at(-L,0)),level(...f.at(L,0)))-k.y0-.5
   for(let i=0;i<n;i++){const s=(i-(n-1)/2)*(f.L-1.4)/n;for(let a=0;a<4;a++)holes.push([s-.5,s+.5,a*3.75+.55,a*3.75+3.6,[a*3.75+1.3]])}
   real.wall(f,-L,L,low,15.3,holes,{skin:wingStone,floor:3.75})
   real.soft(f,-L,L,15.3,13.6,.015,.42);real.soft(f,-L,L,0,1.1,.015,.25)
   real.bar(f,0,.05,.02,f.L+.1,.5,.14,0xa7a59e)
  })
  real.plate(real.grow(wing,-.3),top+15.25,.55,dark);real.plate(real.grow(wing,1.25),top+15.8,.08,soffit,[real.grow(wing,-.7)]);real.plate(real.grow(wing,1.3),top+15.88,.26,plain(0x9da5a6,.45,.35),[real.grow(wing,-.7)])
 }
 // 앞뒤 계단과 문, 석재 난간벽
 for(const [j,poly] of [[F,k.p],[2,body]]){
  k.stairs(j,-19.5,19.5,.2,9,0xbab8b2,.34,poly)
  // 디딤판 끝의 밝은 모서리와 챌면 그늘로 단이 하나씩 보이게 한다
  {const f=j===F?real.frame(e,k.y0):span(W,-D0,-W,-D0);for(let i=0;i<9;i++){const h=y-i*.15,o=.2+(i+1)*.34;real.bar(f,0,o-.02,h-.03,39,.034,.05,0xe2e0da);real.bar(f,0,o+.005,h-.15,39,.05,.012,0x6d6a64)}}
  for(const s of [-1,1]){
   k.door(j,s*12.6,-4.4,{w:3.35,h:3.1,y,canopy:0,main:false},poly)
   k.box(j,s*24.6,1.7,0,10,1.35,3,0xc6c4bc,cube,poly);k.box(j,s*24.6,3.3,0,10,1.85,.3,0xd2d0c8,cube,poly)
   for(let i=-3;i<=3;i++)k.box(j,s*24.6+i*1.3,3.47,.75,.5,.5,.04,0x4d5355,cube,poly)
  }
 }
 k.box(F,-.6,9.9,.04,.38,.04,13.2,0xdda84a)
 k.open(k.rect(F,-28,28,.4,-4.2),k.rect(F,-28,28,-D0+4.2,-D0-.4),k.rect(F,A+.4,B-.4,.4,-D0-.5))
 k.enter(F,-.6,3.4,{path:0})
 // 정면(북동) 앞마당 화강석 격자 광장·점자블록 + 용지천 로터리 중앙 녹지섬(2025.08 카카오·2026.04 네이버 로드뷰)
 land.extra.push(()=>{
  const f=real.frame(e,k.y0),[fx,fz]=f.at(0,3.2),fg=gateFrame(fx,fz,f.sign>0?f.r:f.r+Math.PI)
  fg.apron({u:[-21,21],v:[0,8.6],roads:[],side:'#9ea1a3',tile:[.6,.6],draw:({c})=>{
   // 다색 화강석 체크 패턴 + 중앙 짙은 석재 축선
   for(let u=-21;u<21;u+=.6)for(let v=0;v<6.8;v+=.6){
    c.fillStyle=pick(['#7e8285','#9a9d9e','#b4b6b5','#8c8f91','#a8aba9'])
    c.fillRect(u,v,.58,.58)
   }
   c.fillStyle='#5c6165';c.fillRect(-3.6,0,7.2,6.8)
   // 앞쪽 로터리 보도 경계 붉은 점토블록 띠(폭 1.8m) + 노란 점자블록(중앙 계단 축으로 꺾임)
   c.fillStyle='#a8664e';c.fillRect(-21,6.8,42,1.8)
   for(let u=-21;u<21;u+=.4)for(let v=6.8;v<8.6;v+=.2){c.fillStyle=rand()<.5?'rgba(0,0,0,.06)':'rgba(255,255,255,.06)';c.fillRect(u,v,.38,.18)}
   c.fillStyle='#e0b42c';c.fillRect(-21,7.15,42,.36);c.fillRect(-1.0,0,.36,7.5)
  }})
  // 용지천 로터리 섬(2026-12-30 항공 단면, 카카오 2026-08): 본부 쪽은 석벽까지 비스듬히 오르는 잔디 언덕,
  // 바깥쪽은 돌바닥과 바위 화단이다. 물은 보이지 않는다. 언덕과 석벽 높이 2m는 카메라 눈높이와 견준 추정이다.
  const ISLE_H=2,isleY=level(251,-245),HEDGE=[[232.6,-259.9],[238.5,-256.3],[239.5,-255.3],[236.8,-252],[240,-249.8],[242,-244.8],[247,-244.6],[250.7,-237.8],[258.8,-236.2],[260.2,-234.8],[263,-237.6],[269.6,-232]]
  const CURB=[[231.2,-258.6],[230.8,-253],[231.2,-247],[233.2,-242],[236.2,-237.7],[240.2,-233.5],[245.2,-229.9],[250,-227.8],[255,-226.8],[260,-227.2],[265,-229],[269,-231.8]]
  const FLOOR=[[239,-258.5],[245,-258],[247,-253],[250,-250.5],[256,-248.5],[257.5,-245],[265,-243.3],[266,-239.5],[265.5,-237.3],[263.3,-237.9],[261.8,-239.6],[259.6,-238.3],[252.7,-239.9],[248.6,-246.4],[243.6,-246.4],[241.5,-250.6],[238.7,-252.6],[240.6,-255]]
  const GARDEN=[[234.2,-260.4],[238,-262.6],[243,-264],[249,-264.2],[255,-262.2],[260,-259],[265,-254.2],[268.3,-249],[270,-243],[270,-238],[269.4,-234.2],[265.8,-236.6],[266.4,-239.5],[265.4,-243.8],[257.8,-245.4],[256.4,-249],[250.4,-251],[247.5,-253.2],[245.4,-258.5],[238.4,-259]]
  const along=(P,t)=>{const L=P.slice(1).map((q,i)=>Math.hypot(q[0]-P[i][0],q[1]-P[i][1])),sum=L.reduce((a,b)=>a+b,0);let s=t*sum,i=0;while(i<L.length-1&&s>L[i])s-=L[i++];const k=Math.min(1,s/L[i]);return [lerp(P[i][0],P[i+1][0],k),lerp(P[i][1],P[i+1][1],k)]}
  const rise=t=>ISLE_H*Math.min(1,t*14,(1-t)*14),NS=88,NR=8,mound=[]
  for(let i=0;i<=NS;i++){const a=along(CURB,i/NS),b=along(HEDGE,i/NS);mound.push(Array.from({length:NR+1},(_,j)=>{const v=j/NR,x=lerp(a[0],b[0],v),z=lerp(a[1],b[1],v);return [x,(v?isleY+.07:level(x,z)-.02)+rise(i/NS)*(v*.35+.65*v*v*(3-2*v)),z]}))}
  {
   const V=[],C=[],tone=new T.Color(),tri=(...q)=>{for(const p of q){V.push(...p);tone.setHSL(.235+.02*Math.sin(p[0]*.7+p[2]),.4,.2+.025*Math.sin(p[0]*1.9)*Math.cos(p[2]*1.3));C.push(tone.r,tone.g,tone.b)}}
   for(let i=0;i<NS;i++)for(let j=0;j<NR;j++){const [a,b,c,d]=[mound[i][j],mound[i+1][j],mound[i+1][j+1],mound[i][j+1]];tri(a,b,c);tri(a,c,d)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals()
   const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide}));m.receiveShadow=m.castShadow=true;model.add(m)
   // 언덕 위를 걸을 때의 높이
   platforms.push((x,z)=>{if(x<230||x>270||z<-261||z>-226)return;for(let i=0;i<NS;i++){const a=mound[i][0],b=mound[i][NR],dx=b[0]-a[0],dz=b[2]-a[2],L=dx*dx+dz*dz;if(L<.2)continue;const v=((x-a[0])*dx+(z-a[2])*dz)/L;if(v<0||v>1)continue;if(Math.hypot(a[0]+dx*v-x,a[2]+dz*v-z)<.45)return mound[i][Math.round(v*NR)][1]+.02}})
  }
  for(let i=1;i<HEDGE.length;i++){
   const [a,b]=HEDGE[i-1],[c,d]=HEDGE[i],L=Math.hypot(c-a,d-b),r=-Math.atan2(d-b,c-a),end=i===1||i===HEDGE.length-1
   // 언덕 위 다듬은 생울타리와 뒤쪽 짙은 석벽
   if(!end)part((a+c)/2,isleY+ISLE_H-.08,(b+d)/2,L+.7,.62,.8,0x6b8a48,r)
   // 양 끝은 연석 쪽으로 계단처럼 낮아진다
   else for(let k=0;k<24;k++){const t=(k+.5)/24,low=i===1?t:1-t;if(low>.12)part(lerp(a,c,t),isleY-.1,lerp(b,d,t),L/24+.03,.35+low*2.15,.35+low*.45,0x6b8a48,r)}
   if(!end)part((a+c)/2+(d-b)/L*.75,isleY,(b+d)/2-(c-a)/L*.75,L+.5,ISLE_H+.12,.55,0x687073,r)
  }
  {const c=surface(256);c.fillStyle='#6f756f';c.fillRect(0,0,256,256);for(let i=0;i<13;i++)for(let j=0;j<13;j++){c.fillStyle=['#c9cac2','#b4b7b0','#dcdcd4','#a6aaa4'][(i*7+j*5+i*j)%4];c.beginPath();c.ellipse(i*20+8+(i*j*3)%7,j*20+9+(i*5+j)%6,8.5,6.5,(i*2.1+j)%3,0,7);c.fill()}
   model.add(drape(FLOOR,.07,3,new T.MeshStandardMaterial({map:texture(c),roughness:.95,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),(x,z)=>[x/3.4,z/3.4]))}
  // 바위 화단: 공 모양으로 다듬은 관목, 자연석, 꽃잔디. 큰 덩이 자리만 항공사진에서 읽었고 사이 관목은 규칙으로 채운 추정이다.
  for(const [x,z,w,h] of [[247.3,-257.7,2.4,1.5],[254,-254,2.2,1.4],[256.9,-250,2.8,1.7],[238.4,-260.6,1.8,1.6],[251.3,-257.6,2,1.2],[262.4,-252.4,1.8,1.2],[266.6,-239.2,1.7,1.5]])bushes.push([x,z,h,w])
  for(const [x,z,w] of [[252.5,-262,2.2],[261.5,-257.3,2.6],[263,-255.8,1.6],[265.2,-252.6,1.9],[269.2,-237,2]])petals.push([x,z,.4,w,0xd98aa8],[x+.8,z+.5,.36,w*.8,0xd98aa8])
  for(const [x,z] of [[246,-260.4],[251.5,-260],[252.6,-258.6],[260.5,-247.3],[266,-246.5],[262.8,-245.6],[258.5,-256.6],[266.8,-242.4]])for(const q of [0,1,2])stone(x+Math.cos(q*2.1+x)*.8,isleY+.25,z+Math.sin(q*2.1+x)*.8,1.1-.2*q,.75-.12*q,.9,0x8d8a82)
  for(let x=234;x<271;x+=1.9)for(let z=-264;z<-233;z+=1.9){const u=x+Math.sin(x*3.1+z)*.6,v=z+Math.cos(x+z*2.7)*.6,k=Math.abs(Math.sin(u*12.9+v*78.2)*43758.5)%1;if(inside(GARDEN,u,v)&&edgeDistance(GARDEN,u,v)>.7&&k>.22)bushes.push([u,v,.35+k*.55,1+k*.8,[0x7f9a55,0x6d8a4c,0x93a860,0x5f7f4a][k*40%4|0]])}
  // 앞마당 양쪽 잔디 가장자리의 화강석 턱과 소나무
  for(const a of [-1,1]){
   fg.put(a*11.2,3.25,0,.25,.39,5.8,0xbab9ad)
   for(const u of [14,18]){
    const [x,z]=fg.at(a*u,6.2)
    if(!onLane(x,z,-1,.65))shrub(x,z,.72,1)
   }
  }
 })
 // 뒤쪽 중앙광장: 붉은 벽돌 포장에 회색 격자, 가운데 돌길, 생울타리와 꽃을 두른 네모 화단
 land.extra.push(()=>{
  const b=span(W,-D0,-W,-D0),[x,z]=b.at(0,3.6),g=gateFrame(x,z,b.sign>0?b.r:b.r+Math.PI),beds=[]
  // 뒤편의 길쭉한 화단 두 곳과 중앙정원 네 칸. 중앙 통로 양옆에는 회색 석재를 남긴다.
  for(const a of [-1,1]){
   beds.push([a<0?-37:8,a<0?-8:37,8,13.2])
   for(const s of [16,36.2])beds.push([a*s-8,a*s+8,23,39])
  }
  g.apron({u:[-45.5,45.5],v:[0,43.5],roads:[],side:'#9d5748',tile:[.32,.16],draw:({c})=>{
   c.fillStyle='#cb9c7c'
   for(let u=-43;u<45;u+=3.2)for(let v=14.8;v<43;v+=3.2)c.fillRect(u,v,.48,.48)
   for(let i=0;i<151;i++)for(let j=0;j<72;j++){
    if(j>13&&(i<64||i>86))continue
    c.fillStyle=['#8e9291','#a5a6a5','#bcbcb9','#cbcac6','#b0afac'][(i*37+j*23+i*j)%5]
    c.fillRect(-45.3+i*.6,j*.6,.584,.584)
   }
   for(const [l,r,m,n] of beds){
    c.fillStyle='#b4ada1';c.fillRect(l-.22,m-.22,r-l+.44,n-m+.44)
    c.fillStyle='#64773e';c.fillRect(l,m,r-l,n-m)
   }
  }})
  const plant=(u,v,h,w,color)=>{
   const [x,z]=g.at(u,v)
   if(color===undefined)bushes.push([x,z,h,w]);else petals.push([x,z,h,w,color])
  }
  function hedge(a,b,c,d){
   const n=Math.ceil(Math.hypot(c-a,d-b)/.58)
   for(let i=0;i<n;i++)plant(lerp(a,c,i/n),lerp(b,d,i/n),.99,.97)
  }
  for(const [l,r,m,n] of beds){
   const u=(l+r)/2,v=(m+n)/2
   for(const a of [-1,1]){
    const p=a<0?l+.43:r-.43,q=a<0?m+.43:n-.43
    hedge(p,m+.43,p,n-.43);hedge(l+.43,q,r-.43,q)
   }
   if(n-m<7){
    for(let i=0;i<46;i++)for(const a of [-1,1])plant(l+1+i*.58,v+a*Math.cos(i*.18),.77,.88,i%5?0xc885a0:0xf2d5bf)
    continue
   }
   // 중심 원형 식재를 둘러싼 네 모서리의 꺾인 회양목과 꽃밭
   for(const a of [-1,1])for(const b of [-1,1]){
    const loop=[[.62,3.35],[.62,6.35],[6.35,6.35],[6.35,.62],[3.35,.62],[.62,3.35]]
    for(let i=1;i<loop.length;i++){
     const [x,z]=loop[i-1],[y,w]=loop[i]
     hedge(u+x*a,v+z*b,u+y*a,v+w*b)
    }
    if(a*b===Math.sign(u))for(let i=0;i<7;i++)for(let j=0;j<7;j++){
     if(i+j<3)continue
     plant(u+a*(1.46+.64*i),v+b*(1.46+.64*j),.73,.91,(i+j)%3?0xb14e79:0xd4819c)
    }
   }
   for(let j=0;j<26;j++)plant(u+2.2*Math.cos(j*.242),v+2.2*Math.sin(j*.242),.83,.85)
   g.put(u,v,0,.85,.83,.85,0xb7b5af,pole)
  }
  for(const a of [-1,1]){
   for(let i=0;i<4;i++)plant(a*(13+i*4.5),3.4,1.47,2.1)
   // 청록색 덮개를 씌운 뒤편 지하 출입부
   const u=a*31
   g.put(u,3.55,0,9.8,.49,3.24,0x565e5a)
   for(let j=0;j<10;j++){
    const t=Math.PI*(j+.5)/10
    const z=3.55+1.62*Math.cos(t),h=.54+1.14*Math.sin(t)
    g.bar([u-4.9,z,h],[u+4.9,z,h],.46,0x568887,.53)
   }
   for(let i=0;i<8;i++)for(let j=0;j<10;j++){
    const pt=t=>[u-4.9+i*1.4,3.55+1.89*Math.cos(t),.54+1.41*Math.sin(t)]
    g.bar(pt(j*Math.PI/10),pt((j+1)*Math.PI/10),.055,0xc3cecd)
   }
  }
  for(const v of [7.8,31]){
   g.put(0,v,0,2.45,.43,10.6,0x9c9a8e)
   for(let i=-7;i<=7;i++)for(const a of [-.72,0,.72])plant(a,v+i*.64,.79,1.03,i%3?0xd3ad56:0xe5ce7c)
  }
  // 중앙정원 → 학산도서관(6호관) 북서 정면 붉은 벽돌 대보행광장 + 컨벤션센터→도서관 셰브론 보행축(카카오 스카이뷰 항공사진 대조)
  const mall=gateFrame(165,-134,-.6556)
  // 1) 본부 중앙광장 남서 끝(v=-30.5) ~ 학산도서관 앞(v=134): 폭 16m 붉은 벽돌 주 보행축 + 도서관 앞 화강석 진입광장
  mall.apron({u:[17.8,37.2],v:[-30.5,104],roads:[],side:'#9b5e4b',tile:[.4,.2],draw:({c})=>{
   // 본부 뒤 붉은 마당에 반복되는 마름모와 모서리 점돌
   c.fillStyle='#d09072'
   for(let u=19;u<37;u+=3.2)for(let v=-29;v<73;v+=3.2){
    c.save();c.translate(u,v);c.rotate(Math.PI/4);c.fillRect(-.27,-.27,.54,.54);c.restore()
   }
   // 12m 간격 밝은 화강석 가로 띠
   c.fillStyle='#c4c2bc'
   for(let v=-24;v<=72;v+=12)c.fillRect(17.8,v,19.4,.65)
   // 양쪽 가장자리 화강석 연석 띠
   c.fillRect(17.8,-30.5,.45,134.5);c.fillRect(36.75,-30.5,.45,97)
   // 학산도서관(6호관) 북서 정면 화강석 진입 마당(v=74..122, u=25..37.2)
   
   
   // 도서관 입구 노란 점자 유도선
   
  }})
  // 2) 컨벤션센터(12)/사회과학대(13) → 학산도서관(6) 가로지르는 셰브론(지그재그) 무늬 붉은 벽돌 보행로(폭 12m, v=91..103)
  mall.apron({u:[-38,18.2],v:[90.8,103.2],roads:[],side:'#9b5e4b',tile:[.4,.2],draw:({c})=>{
   c.fillStyle='#c8c6bf';c.fillRect(-38,90.8,56.2,.45);c.fillRect(-38,102.75,56.2,.45)
   c.strokeStyle='#d19773';c.lineWidth=2.26
   for(let u=-34;u<16;u+=6){c.beginPath();c.moveTo(u,94);c.lineTo(u+3,96.5);c.lineTo(u+6,94);c.stroke()}
  }})
  // 사회과학대 쪽 광장. 두 줄의 분절된 생울타리 사이에 횡단 동선을 비운다.
  mall.apron({u:[-41,-24.5],v:[3,89.9],roads:[],tile:[.36,.18],side:'#a55e50',draw:({c})=>{
   c.fillStyle='#c48c77'
   for(let v=4;v<89;v+=3.2)for(let u=-40;u<-25;u+=3.2)c.fillRect(u,v,.38,.38)
  }})
  for(const u of [-35.8,-31.6])for(const [start,end] of [[10,21],[24,35],[38,51],[63,73]]){
   mall.put(u,(start+end)/2,0,1.67,.2,end-start,0xac9984)
   for(let v=start+.5;v<end;v+=.74)for(const a of [-.33,.33])
    bushes.push([...mall.at(u+a,v),.86,.95])
  }
  for(const u of [3,10])for(const v of [-5,2])bushes.push([...mall.at(u,v),1.3,2.1])
  plantTrees([[5,-4],[8,2],[-8,-7]].map(q=>mall.at(...q)))
  // 중앙광장 145,-101 상공과 사선 대조. 17~19번 산책로 사이 잔디와 수목 열.
  const trees=[]
  for(let i=0;i<18;i++){
   const v=1+i*4.98
   if(Math.abs(v-57)>3)trees.push(mall.at(-22.2,v))
  }
  for(const q of [[-6,23],[6,34],[-5,44],[-11,74],[7,73],[3,82]])trees.push(mall.at(...q))
  plantTrees(trees)
  for(let i=0;i<84;i++){
   const v=-4+i*1.12
   if(Math.abs(v-10)<3||Math.abs(v-49)<3||v>65)continue
   bushes.push([...mall.at(16.7,v),.62,.86])
  }
  // 자연대 쪽 두 긴 식재 띠와 광장 가장자리의 낮은 관목
  for(const v of [15,31]){
   mall.put(35.1,v,0,3.1,.21,11.4,0xb6ae9f)
   mall.put(35.1,v,.21,2.8,.08,11.1,0x70804d)
   for(let i=-7;i<=7;i++)for(const a of [-1,1])bushes.push([...mall.at(35.1+a*.87,v+i*.69),.9,.98])
   plantTrees([-3,2.8].map(d=>mall.at(35.1,v+d)))
  }
  // 지하 입구의 태양광 모듈과 유리 난간. 지하로 내려가는 동선은 생략한다.
  for(let i=-4;i<=4;i++)for(let j=0;j<8;j++)
   mall.put(-13+i*1.06,12.5+j*1.29,3.1+i*.09,1.02,.12,1.25,0x334a62)
  for(const a of [-1,1]){
   for(const v of [13,17,21])mall.put(-13+a*4.25,v,0,.16,3.12+a*.36,.16,0x525b5e)
   mall.put(-13+a*2.1,25,.15,.09,1.02,6,0x9db6b7,glassBox)
   mall.put(-13+a*2.1,25,1.17,.11,.08,6,0x687577)
   for(const v of [22,25,28])mall.put(-13+a*2.1,v,0,.08,1.19,.08,0x667171)
  }
  // 중앙정원 지하 계단 출입구 태양광 어두운 유리 캐노피 2개소(스카이뷰 확인)
  for(const [cu,cv] of [[-13,17],[18.2,114.7]]){
   mall.put(cu,cv,0,4.2,2.6,8.4,0x49535a,glassBox)

   for(const du of [-2.1,2.1])for(const dv of [-3.8,0,3.8])mall.put(cu+du,cv+dv,0,.14,2.65,.14,0x586268,pole)
  }
  // 도서관 진입축의 화단·쉼터와 굽은 조형물. 브이월드 가까이 보기 103,-56.
  const grove=[]
  for(const v of [61.6,118.3]){
   const u=33.2
   mall.put(u,v,0,5.9,.41,17,0xb4ada0)
   mall.put(u,v,.41,5.5,.08,16.5,0x728447)
   for(const b of [-5.3,0,5.3])grove.push(mall.at(u,v+b))
   for(const side of [-1,1]){
    for(let j=-7.6;j<8;j+=.78)bushes.push([...mall.at(u+side*2.36,v+j),.93,1.09])
    for(let j=-2;j<=2;j++)bushes.push([...mall.at(u+j,v+side*7.66),.91,1])
   }
  }
  plantTrees(grove)
  for(let u=-36;u<16;u+=2.25)for(const v of [90.1,104]){
   if([-25,-13,-1,10].some(x=>Math.abs(x-u)<1.4))continue
   bushes.push([...mall.at(u,v),.63,.95])
  }
  // 지그재그 벽돌길 가장자리의 낮은 좌석과 보행등
  for(const u of [-25,-13,-1,10])for(const v of [90.05,104.05])bench(...mall.at(u,v),mall.r+(v>100?Math.PI:0))
  for(const v of [89,105.6]){
   mall.put(14.5,v,0,.21,.41,.21,0x626961,pole)
   mall.put(14.5,v,.41,.1,3.83,.1,0x727971,pole)
   for(const a of [-1,1]){
    mall.bar([14.5,v,3.82],[14.5+a*.38,v,4.4],.055,0x737b75)
    mall.put(14.5+a*.38,v,4.38,.39,.2,.4,0xe2dfd2,pole)
   }
  }
  const ribbon=[[-10,99.1],[-8.7,98.6],[-6.3,98.6],[-4,99],[-2.4,100.4],[.3,101.2],[2.6,100.8],[3.4,99.9],[3,99.1],[1.2,98.8],[-.5,99.5]]
  for(let j=1;j<ribbon.length;j++){
   const a=ribbon[j-1],b=ribbon[j],h=.78+.4*Math.sin(j*.91)**2
   mall.bar([...a,.51],[...b,.51],.24,0x71564a,.46)
   mall.bar([...a,h],[...b,h],.085,0xaba9a2,.31)
   for(const q of [a,b])mall.put(...q,.22,.087,h-.2,.15,0x716b63)
  }
  // 광장에서 보이는 둥근 프레임 세 곳. 세부 용도와 단면은 추정.
  for(const [u,v] of [[18,86],[20,92],[10,94]]){
   for(const a of [-.54,.54])for(let i=0;i<16;i++){
    const q=t=>[u+a,v+1.04*Math.sin(t),1.31+1.04*Math.cos(t)]
    mall.bar(q(i*Math.PI/8),q((i+1)*Math.PI/8),.11,0x554840)
    if(a<0&&i>3&&i<13)mall.bar(q(i*Math.PI/8),[u+.54,...q(i*Math.PI/8).slice(1)],.1,0x91644e,.19)
   }
   mall.put(u,v,.24,1.42,.14,1.52,0x6c706f)
  }
  // 78번 지점의 경사진 태양광 차양과 옆 유리 난간
  for(let i=-2;i<=2;i++){
   for(let j=0;j<8;j++)mall.bar([16.2+i,110.4+j*1.08,2.75+i*.23],[17.2+i,110.4+j*1.08,2.98+i*.23],.105,0x374f62,1.04)
  }
  for(const a of [-2,2]){
   mall.put(18.2+a,122.5,.28,.05,.94,5.7,0x9bbdbb,glassBox)
   mall.put(18.2+a,122.5,1.22,.09,.07,5.7,0x626e71)
   for(const d of [119.8,122.5,125.2])mall.put(18.2+a,d,0,.065,1.24,.065,0x656e70)
  }
 })
 // 앞마당 국기 게양대
 ;[0xc23b3b,0xf4f4f2,0x24489c,0x3e8f6a].forEach((c,i)=>{k.box(F,-26-i*3.4,30,0,.1,11,.1,0xd4d8d9,pole);k.box(F,-25.1-i*3.4,30,9.2,1.7,1.15,.03,c)})
}
// 청록 투명 둥근 지붕. a에서 b까지, 폭 w, 처마 높이 y(건물 지면 기준), 솟은 높이 rise. 밝은 살을 일정 간격으로 세운다
const vaultSkin=()=>new T.MeshStandardMaterial({color:0x1f8f7a,transparent:true,opacity:.72,side:T.DoubleSide,roughness:.25})
const vault=(k,a,b,w,y,rise,gap=1.35)=>{
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),c=(b[0]-a[0])/L,s=(b[1]-a[1])/L,N=8,R=(w*w/4+rise*rise)/(2*rise),A=Math.asin(Math.min(1,w/2/R)),v=[]
 const pt=(f,j,r=0)=>{const t=(j/N*2-1)*A,o=(R+r)*Math.sin(t);return [lerp(a[0],b[0],f)-s*o,k.y0+y+rise-R+(R+r)*Math.cos(t),lerp(a[1],b[1],f)+c*o]}
 for(let j=0;j<N;j++){const q=[pt(0,j),pt(1,j),pt(1,j+1),pt(0,j+1)];for(const i of [0,1,2,0,2,3])v.push(...q[i])}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();real.add(new T.Mesh(g,vaultSkin()))
 const n=Math.max(2,Math.round(L/gap));for(let i=0;i<=n;i++)for(let j=0;j<N;j+=2)beam(pt(i/n,j,.03),pt(i/n,j+2,.03),.07,0xc9d3d0)
 for(const j of [0,N/2,N])beam(pt(0,j,.03),pt(1,j,.03),.07,0xc9d3d0)
}
// 옥상 높이로 지나는 구름다리. 돌판 난간벽 위에 유리와 둥근 지붕
const tube=(k,a,b,w=3.9,y=8.6)=>{
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/L*w/2,nz=(b[0]-a[0])/L*w/2,mid=[(a[0]+b[0])/2,(a[1]+b[1])/2]
 real.plate([[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz],[b[0]-nx,b[1]-nz],[a[0]-nx,a[1]-nz]],k.y0+y,.4,masonry('ashlar',0xb9bbb8))
 for(const q of [-1,1]){const f=real.span([a[0]+nx*q,a[1]+nz*q],[b[0]+nx*q,b[1]+nz*q],mid,k.y0),h=f.L/2;real.wall(f,-h,h,y,y+1.7,[],{skin:masonry('ashlar',0xb9bbb8),depth:.25});real.curtain(f,-h,h,[[y+1.7,y+3.2,0]],{pitch:1.35,frame:0xc9d3d0})}
 vault(k,a,b,w+.3,y+3.2,.95)
}
// 지하주차장 입구: 옹벽, 기둥, 청록 둥근 덮개. (x,z)는 가운데, r은 길 방향
// 본부 양쪽 지하주차장 진입로. 덮개 위치·길이는 네이버 항공사진, 청록 벽·아치 지붕은 양사 거리 사진(2025-08·2026-04). 깊이와 안쪽 길이는 추정
const parkingRamp=(k,a,b,g,wide=9.4)=>{
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),c=(b[0]-a[0])/L,s=(b[1]-a[1])/L,r=-Math.atan2(s,c),at=(t,o)=>[a[0]+c*t-s*o,a[1]+s*t+c*o],W=3.55,deep=5
 const floor=t=>g+(t<1.5?-.15*clamp((t+1)/2.5,0,1):t<17.5?-.15-2.95*(t-1.5)/16:-3.1-.2*Math.min(1,(t-17.5)/(L-16))),teal=0x6fa899,cap=0x8fbcb0
 const put=(t,o,y,l,h,w,col)=>{const [x,z]=at(t,o);part(x,y,z,l,h,w,col,r)},quad=(list,col,two)=>{const v=[];for(const q of list)for(const i of [0,1,2,0,2,3])v.push(...q[i]);const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.computeVertexNormals();const m=new T.Mesh(G,new T.MeshStandardMaterial({color:col,roughness:.92,side:T.DoubleSide}));m.receiveShadow=true;m.castShadow=!!two;real.add(m)}
 const P=(t,o,y)=>{const [x,z]=at(t,o);return [x,y,z]},ts=[0,1.5,5,9,13,17.5,L,L+deep],strip=(o0,o1,up,col)=>quad(ts.slice(1).map((t,i)=>[P(ts[i],o0,floor(ts[i])+up),P(ts[i],o1,floor(ts[i])+up),P(t,o1,floor(t)+up),P(t,o0,floor(t)+up)]),col)
 strip(-W,W,.1,0x6b6d6e);strip(-.08,.08,.125,0xd9ae35);for(const q of [-1,1])strip(q*3.05-.07,q*3.05+.07,.125,0xe6e5de)
 for(let t=2.2;t<17;t+=.75)quad([[P(t,-2.9,floor(t)+.122),P(t,2.9,floor(t)+.122),P(t+.16,2.9,floor(t+.16)+.122),P(t+.16,-2.9,floor(t+.16)+.122)]],0x565859)
 // 배수로와 노란 턱
 for(const t of [.3,17.6])quad([[P(t,-W,floor(t)+.13),P(t,W,floor(t)+.13),P(t+.35,W,floor(t+.35)+.13),P(t+.35,-W,floor(t+.35)+.13)]],0x3f4344)
 // 옆 지면을 따라 오르는 청록 벽: 앞쪽은 낮고 안쪽은 언덕 위 0.9m
 const top=(t,q)=>Math.max(g+.35+.6*clamp(t/2.5,0,1),level(...at(t,q*(W+1.6)))+.75),n=8
 for(const q of [-1,1])for(let i=0;i<n;i++){
  const t0=i*L/n,t1=(i+1)*L/n,y0=top(t0,q),y1=top(t1,q),i0=q*W,i1=q*(W+.72),b0=floor(t0)-.2,b1=floor(t1)-.2
  quad([[P(t0,i0,b0),P(t1,i0,b1),P(t1,i0,y1),P(t0,i0,y0)],[P(t0,i1,b0),P(t1,i1,b1),P(t1,i1,y1),P(t0,i1,y0)]],teal,1);quad([[P(t0,i0,y0),P(t1,i0,y1),P(t1,i1,y1),P(t0,i1,y0)]],cap)
  if(!i)quad([[P(0,i0,b0),P(0,i1,b0),P(0,i1,y0),P(0,i0,y0)]],cap,1)
 }
 const eave=Math.max(g+2.55,top(L,1)+.75,top(L,-1)+.75)
 for(const q of [-1,1])for(let i=0;i<=n;i++){const t=.2+i*(L-.4)/n,y=top(t,q);put(t,q*(W+.36),y-.05,.12,eave-y+.1,.12,0x5f7a72);beam(P(t,q*(W+.36),eave-.1),P(t,q*wide/2,eave+.12),.07,0x5f7a72)}
 vault({y0:0},at(-.3,0),at(L+.3,0),wide,eave,1.55)
 // 안쪽 끝 벽과 어두운 개구부. 위는 흙을 덮은 화단이다
 const f=floor(L),lid=Math.max(level(...at(L+2,5)),level(...at(L+2,-5)))+.12
 for(const q of [-1,1]){put(L+.2,q*3.25,f,.4,2.45,.7,teal);quad([[P(L,q*W,f),P(L+deep,q*W,f),P(L+deep,q*W,lid),P(L,q*W,lid)]],0x4d6b63)}
 put(L+.2,0,f+2.42,.4,lid+.75-f-2.42,W*2+.9,teal);put(L+.2,0,lid+.7,.55,.14,W*2+1.2,cap)
 put(L-.05,0,f+2.5,.1,.5,5.2,0x1f55a5);put(L-.1,-1.9,f+2.56,.05,.36,.36,0xe8c43a);put(L-.12,0,f+2.36,.1,.14,5.6,0xe4b52f)
 put(L+deep,0,f,.2,lid-f,W*2+.4,0x101415);put(L+deep/2,0,f+2.5,deep,.1,W*2,0x2b3032);put(L+deep/2+.3,0,lid-.35,deep,.4,W*2+1.5,0x6f8449)
 for(let i=0;i<5;i++)for(const q of [1.3,2.6,3.9]){const [x,z]=at(L+q,-3.2+i*1.6);part(x,lid,z,1.2,.55+.12*((i+q*10)%3),1.2,0x4f6f37,i,pole)}
 for(const t of [L+1.2,L+3])for(const q of [-1.6,1.6])put(t,q,f+2.42,1,.06,.16,0xf3efd9)
 platforms.push((x,z)=>{const t=(x-a[0])*c+(z-a[1])*s,o=(z-a[1])*c-(x-a[0])*s;return t>L+.2&&t<L+deep+.5&&Math.abs(o)<W+.8?lid:undefined})
}
// 뒤쪽 도로 블록에서도 쓴다
land.parkingRamp=parkingRamp;land.vault=vault
// 진입로 앞 파란 주차 안내판
const parkingPost=(x,z,r,mark)=>{const y=level(x,z);part(x,y,z,.62,2.5,.16,0x17459a,r);const g=gateFrame(x,z,r);for(const d of [1,-1])g.label(0,d*.09,2.05,.45,.5,'P',{mode:'channel',color:'#f6f8fa',mainPx:210,depth:.01,noShadow:true,flip:d<0});g.label(0,.09,1.55,.4,.4,mark,{mode:'channel',color:'#f6f8fa',mainPx:180,depth:.01,noShadow:true});g.label(0,.09,1.2,.5,.16,'주차장',{mode:'channel',color:'#f6f8fa',mainPx:130,depth:.01,noShadow:true})}
land.extra.push(()=>{parkingPost(191.4,-280,2.478,'←');parkingPost(287.6,-206.6,2.478,'↑')})
// 3-1 본부와 홍보관을 잇는 공중 연결통로. 홍보관 옥상 높이로 지난다
designs[32]=k=>{
 tube(k,k.edge(0).at(0,1),k.edge(2).at(0,1))
 parkingRamp(k,[200.4,-261.2],[189.2,-244],2.32)
 k.open(k.p);k.enter(1,0,0,{path:0})}
// 3 홍보관(INU CUBE): 정사각 격자 유리 상자와 옥상 정원, 옥상을 ㄱ자로 도는 청록 지붕 통로. 브이월드 실사 표면 높이와 공식 사진 대조
designs[31]=k=>{
 const {at,box,side,mass,put}=plot(k,k.p[1],k.p[2],k.p[0]),low=-1,H=10.2,P=11.8,alu=0xb4bcbb,W=14.1,step=(P-.3)/12
 mass(box(.2,W-.2,.2,W-.2),0,H,0x8d8f7f)
 const rows=[[low,.3,1,.7]];for(let i=0;i<12;i++)rows.push([.3+i*step,.3+(i+1)*step,i>8?1:i===4?2:0,i>8?.95:.85])
 for(const [p,q] of [[[0,0],[W,0]],[[W,0],[W,W]],[[0,W],[W,W]],[[0,0],[0,W]]]){const a=side(p,q,[7,7]);real.curtain(a.f,-a.L+.3,a.L-.3,rows,{floors:[0,5],pitch:.96,frame:0xc3cbca,open:.04});for(const s of [-1,1])real.bar(a.f,s*(a.L-.17),.05,low,.34,P-low,.34,alu);real.bar(a.f,0,-.1,P,a.L*2+.1,.22,.6,alu);real.bar(a.f,0,.05,low,a.L*2,1.25,.2,0x9aa2a1)}
 k.sign(1,W/2-1.6,.2,10.6,'3',1.6,'#6f7c80');k.sign(1,W/2-3.2,.2,8.9,'INU Cube',1,'#4a6f9c');k.sign(3,W/2-3.4,.2,10.4,'Cube',.9,'#5b6664')
 // 옥상을 도는 통로와 교수회관 쪽 구름다리
 tube(k,at(-6.6,W-2.1),at(W-.1,W-2.1));tube(k,at(W-2.1,W),at(W-2.1,3.5))
 // 옥상 정원: 화단, 둥근 바닥, 작은 정자
 put(1.2,5.4,H,1.5,.55,9.4,0x6e7f45);put(6,1.1,H,10,.55,1.4,0x6e7f45)
 {const [x,z]=at(4.6,8.6);part(x,k.y0+H,z,3.4,.1,3.4,0xb9aa93,0,pole);part(x,k.y0+H+.08,z,1.2,.35,1.2,0x7c766a,0,pole)}
 for(const u of [4.4,8.4])for(const v of [2.6,4.6])put(u,v,H,.14,2.2,.14,0x6b6a64);put(6.4,3.6,H+2.2,4.8,.22,2.8,0x77756d)
 // 북서면 유리 현관과 흰 차양
 {
  const v0=6.6,v1=11.4,o=2.4;mass(box(-o,0,v0,v1),0,3.1,0xd9dcda)
  for(const [p,q] of [[[-o,v0],[-o,v1]],[[-o,v0],[0,v0]],[[-o,v1],[0,v1]]]){const a=side(p,q,[-1,9]);real.curtain(a.f,-a.L,a.L,[[low,.1,1,.6],[.1,2.5,0],[2.5,3.1,0]],{pitch:1.1,frame:0xc3cbca})}
  put(-1.7,9,3.1,4.6,.4,6.4,0xdfe2e0);k.door(0,W/2-9.2,o+.06,{w:2.6,canopy:0,known:true})
 }
}
// 석재 기둥 사이 깊은 창. 구멍마다 층 높이에 가로 창틀이 들어간다
const fins=(a,xs,w,ys,y0,y1,skin,{extra=[],bars=[],dim=false}={})=>{real.wall(a.f,-a.L,a.L,y0,y1,[...xs.flatMap(x=>ys.map(([b,t])=>[x-a.L-w/2,x-a.L+w/2,b,t,bars.filter(y=>y>b+.3&&y<t-.3)])),...extra],{skin,depth:.9,inset:.75,sill:false})
 // 홈 안쪽은 짙은 유리판과 층마다 얇은 틀. 끊기지 않는 어두운 띠로 보인다
 if(dim)for(const x of xs)for(const [b,t] of ys){real.bar(a.f,x-a.L,-.62,b,w-.02,t-b,.06,0x2f3539);for(const y of [3.1,5.2,8,10.2,12.4])if(y>b&&y<t)real.bar(a.f,x-a.L,-.58,y,w-.02,.08,.05,0x596064)}}
// 2 교수회관: 세로 기둥의 남동 동과 유리·테라스의 북서 동, 낮은 검은 동. 브이월드 실사 표면 높이와 공식 사진 대조
designs[5]=k=>{
 const {at,box,side,mass,put}=plot(k,k.p[8],k.p[7],k.p[0]),stone=masonry('ashlar',0xb9b6b0),black=masonry('ashlar',0x4b4d4e),low=-1.6,H=15,P=15.9,T0=20.8,steel=0x59646a,edge=0xe0e0dc,roof=0xb3a892
 const W=52.7,bars=[3.1,4.9,8.1,9.9,12.4],cap=(a,y=P,w=.55)=>real.bar(a.f,0,-.12,y,a.L*2+.1,.16,w,edge)
 mass(box(0,19.2,.9,19.4),0,H,roof);mass(box(19.2,27.5,4,16.5),0,H,roof);mass(box(19.2,27.5,.9,4),8.4,H,roof);mass(box(19.2,27.5,16.5,19.4),8.4,H,roof);mass(box(27.5,33.8,3,10.7),0,H,roof)
 mass(box(33.8,W,-6.2,30.1),0,11,0xa79d8b);mass(box(32,33.8,10.7,30.1),0,11,0xa79d8b);mass(box(33,50.6,-1.4,26.4),11,H,roof);mass(box(W,62.4,4.5,37),0,5,0x9a8568);mass(box(46.1,W,30.2,37),0,5,0x9a8568);k.open(box(19.6,27.2,-1.4,3.9),box(19.6,27,16.6,21.4))
 // 남동 동: 남서면. 위 두 층은 기둥 13칸, 아래는 흰 차양과 1층
 {
  const a=side([0,0],[27.5,0],[14,9]),xs=Array.from({length:13},(_,i)=>1.9+i*1.93);fins(a,xs,1.15,[[5.7,13.1]],5,P,stone,{bars,dim:true});cap(a)
  const b=side([0,0],[19.4,0],[9,9]);fins(b,xs.filter(x=>x<18.8),1.15,[[.5,4.5]],low,5,stone,{bars,dim:true});real.bar(a.f,-.4,1,4.75,a.L*2+3,.42,2.2,0xdcdad3)
  // 두 층 높이로 비운 현관
  const g=side([19.2,4],[27.5,4],[23,9]);real.curtain(g.f,-g.L,g.L,[[0,3,0],[3,4.9,1,.6],[4.9,8.4,0,.8]],{floors:[0,4.9],pitch:1.4,frame:steel});for(const u of [19.3,27.4]){const c=side([u,0],[u,4],[u<20?9:33,2]);real.wall(c.f,-c.L,c.L,low,8.6,[],{skin:stone,depth:.35})}
  real.plate(box(24.1,25.1,.1,1.1),k.y0+low,5-low,stone);(k.posts??=[]).push([...at(24.6,.6),.7])
 }
 // 북동면. 가운데 아래는 비운 입구
 {
  const a=side([0,20.3],[27.5,20.3],[14,9]),xs=Array.from({length:12},(_,i)=>2.2+i*2.1),b=side([0,20.3],[19.2,20.3],[9,9]),c=side([19.2,20.3],[27.5,20.3],[23,9]);fins(b,xs.filter(x=>x<18.6),1.25,[[.5,13.1]],low,P,stone,{bars,dim:true});fins(c,xs.filter(x=>x>19.2).map(x=>x-19.2),1.25,[[9,13.1]],8.4,P,stone,{bars,dim:true});cap(a)
  const g=side([19.2,16.5],[27.5,16.5],[23,9]);real.curtain(g.f,-g.L,g.L,[[0,3,0],[3,4.9,1,.6],[4.9,8.4,0,.7]],{floors:[0,4.9],pitch:1.4,frame:steel})
 }
 // 남동 끝: 아래 기둥 여덟 칸, 위는 막힌 벽. ㄱ자 옥탑까지 한 면으로 올라간다
 {
  const a=side([0,0],[0,20.3],[9,9]),win=[[1.6-a.L,4.7-a.L,12.2,13.9,[]],[10.6-a.L,11.8-a.L,12.2,13.3,[]]];fins(a,Array.from({length:8},(_,i)=>5.8+i*1.86),1.1,[[.5,10.3]],low,P,stone,{extra:win,bars,dim:true});cap(a);real.bar(a.f,7.8-a.L,.9,3,3.6,.2,1.8,0xc9cdcc)
  const q=[[0,0],[11.6,0],[11.6,9.8],[5.8,9.8],[5.8,18],[0,18]];mass(q.map(p=>at(...p)),H,T0-.4,0xe6e8e8);q.forEach((p,i)=>{const r=q[(i+1)%6],c=side(p,r,i<2||i===5?[3,5]:i===2?[8,5]:[3,14]);real.wall(c.f,-c.L,c.L,P-.1,T0,[],{skin:stone,depth:.5});cap(c,T0)});k.sign(7,13.75-1.9,.14,18.7,'2',1.9,'#e9e7df')
  const e=side([27.5,0],[27.5,3],[14,1]),f=side([27.5,10.7],[27.5,20.3],[14,15]);for(const c of [e,f]){real.wall(c.f,-c.L,c.L,c===e?5:low,P,[],{skin:stone,depth:.4});cap(c)}
 }
 // 잇는 유리 동
 for(const v of [3,10.7]){const a=side([27.5,v],[33.8,v],[30,7]);real.curtain(a.f,-a.L,a.L,[[low,.3,1,.6],[.3,3,0],[3,4.9,1,.7],[4.9,5.8,1,.9],[5.8,8.2,0],[8.2,9.9,2],[9.9,10.8,1,.9],[10.8,13.2,0],[13.2,P,2]],{floors:[0,4.9,9.9],pitch:1.25,frame:0x7a888c});cap(a)}
 // 북서 동 아래: 유리 두 층 반. 북동쪽은 석재
 {
  const rows=[[low,.3,1,.6],[.3,1.2,1,.95],[1.2,3.4,0],[3.4,5.6,1,.95],[5.6,8,0],[8,11.9,1,.95]],gl=(p,q,m)=>{const a=side(p,q,m);real.curtain(a.f,-a.L,a.L,rows,{floors:[0,4.6],pitch:1.32,frame:0x8b9698,open:.03});cap(a,11.9,.4);return a}
  gl([33.8,-6.3],[W,-6.3],[43,5]);gl([33.8,-6.3],[33.8,3],[43,5]);gl([W,-6.3],[W,16.4],[43,5])
  const s=(p,q,h=[])=>{const a=side(p,q,[43,15]);real.wall(a.f,-a.L,a.L,low,11.9,h.map(([x,y,X,Y])=>[x-a.L,y-a.L,X,Y,[]]),{skin:stone,depth:.4});cap(a,11.9,.4);return a};s([W,16.4],[W,30.2]);s([32,10.7],[32,30.2],[[14,16.4,5.6,8]])
  const n=s([32,30.2],[W,30.2]);real.bar(n.f,-4.6,.05,6.3,3.9,3.1,.16,0xd8dbda);for(let i=0;i<13;i++)real.bar(n.f,-4.6,.16,6.42+i*.225,3.6,.07,.14,0x4b5356);for(const x of [-6.5,-5.2,-4,-2.7])real.bar(n.f,x,.2,6.3,.1,3.1,.12,0xd8dbda)
 }
 // 위쪽: 물러난 짙은 유리와 넓은 처마, 남서쪽은 기둥으로 받친 테라스 지붕
 {
  const g=(p,q)=>{const a=side(p,q,[42,12]);real.curtain(a.f,-a.L,a.L,[[11,11.5,1,.5],[11.5,14.2,0,.8]],{floors:[11],pitch:1.4,frame:0x4d5659});return a},a=g([33,-1.4],[50.6,-1.4]),b=g([50.6,-1.4],[50.6,21.5])
  real.bar(b.f,0,.7,14.15,b.L*2+1.6,.35,2,0xdcdad3);real.curtain(b.f,-b.L,b.L,[[14.5,P,1,.95]],{o:.1,pitch:1.4,frame:0x8b9698});cap(b)
  const sl=side([33,-1.4],[W,-1.4],[42,12]);for(let i=0;i<7;i++)real.bar(sl.f,.4,.5+i*.92,14.95-i*.12,sl.L*2+1.8,.22,.96,0xd5d3cc);real.bar(sl.f,.4,6.5,13.95,sl.L*2+1.8,.45,.16,0xdcdad3);for(const u of [34.4,40.2,46,51.8])put(u,-5.6,11,.42,3.1,.42,0xb7bdbd);real.curtain(a.f,-a.L,a.L,[[14.9,P,1,.95]],{o:.05,pitch:1.4,frame:0x8b9698});cap(a)
  const s=(p,q)=>{const c=side(p,q,[42,12]);real.wall(c.f,-c.L,c.L,10.9,P,[],{skin:stone,depth:.4});cap(c)};s([50.6,21.5],[50.6,26.4]);s([33,26.4],[50.6,26.4]);s([33,10.7],[33,26.4]);s([33,-1.4],[33,3])
  mass(box(32.6,42.4,8.4,17.8),H,T0-.4,0xc9cccb);for(const [p,q] of [[[32.6,8.4],[42.4,8.4]],[[32.6,17.8],[42.4,17.8]],[[32.6,8.4],[32.6,17.8]],[[42.4,8.4],[42.4,17.8]]]){const c=side(p,q,[37,13]);real.wall(c.f,-c.L,c.L,H-.2,T0,[],{skin:stone,depth:.4});cap(c,T0)}
 }
 // 낮은 검은 동: 유리 사이 돌기둥, 지붕은 나무 데크와 화단
 {
  const q=[[W,4.5],[62.4,4.5],[62.4,37],[46.1,37],[46.1,30.2]],wall=(p,r)=>{const a=side(p,r,[56,20]);if(a.L<2)return;const n=Math.max(1,Math.round(a.L*2/4.6));real.wall(a.f,-a.L,a.L,low,5.8,Array.from({length:n},(_,i)=>{const x=a.L*2*(i+.5)/n-a.L;return [x-1.75,x+1.75,.3,3.7,[2.9]]}),{skin:black,depth:.6,inset:.45,sill:false});real.bar(a.f,0,-.1,5.8,a.L*2+.1,.12,.6,0x9b9d9c)}
  for(let i=0;i<4;i++)wall(q[i],q[i+1]);put(57.6,33.6,5,8.6,.5,5.2,0x7c766a);put(57.6,33.6,5.45,8.2,.35,4.8,0x5f7a3a)
  // 시렁과 우산 탁자
  for(const v of [13,20])for(const u of [55.2,58.6])put(u,v,5,.16,2.6,.16,0x9b8465);for(let v=12.6;v<20.6;v+=.6)put(56.9,v,7.6,4.2,.12,.1,0xa58d6c)
  for(const [u,v] of [[55,24],[58.6,24],[55,28],[58.6,28]]){const [x,z]=at(u,v);part(x,k.y0+5,z,.08,2.4,.08,0xd8dad8,0);part(x,k.y0+7.2,z,2.4,.5,2.4,0xe6e6e0,.4,pole);part(x,k.y0+5,z,1,.72,1,0x8a7252,0)}
  // 데크로 오르는 곡선 계단
  for(let i=0;i<20;i++){const t=-.2+i/19*2.5,[x,z]=at(56.2+3*Math.cos(t)-1,1.1+3.2*Math.sin(t));part(x,k.y0+i*.25,z,1.6,.18,.62,0xb9bab5,-Math.atan2(k.p[7][1]-k.p[8][1],k.p[7][0]-k.p[8][0])-t)}
 }
 for(const [u,v,w,d] of [[17,12,1.6,2.6],[20,12,1.6,2.6],[45,3,1.6,1.2],[45,22,2.4,1.4]])put(u,v,H,w,1.2,d,0xb9bdbb)
 k.door(7,13.75-22,-3.9,{w:3.6,canopy:0,known:true,path:7});k.door(9,22.6-14,-3.7,{w:3.6,main:false,canopy:0});k.door(8,7.8-10.15,.06,{w:2,main:false,canopy:0})
}
// 4 정보전산원: 위층 가로 루버와 세로 기둥, 남동 모서리 큰 입구, 유리로 된 낮은 북동 동. 브이월드 실사 표면 높이와 공식 사진 대조
designs[21]=k=>{
 parkingRamp(k,[279.4,-202.5],[267.8,-184.5],2.33)
 const {at,box,side,mass,put}=plot(k,k.p[2],k.p[1],k.p[9]),stone=masonry('ashlar',0xb4b4b0),dark=plain(0x454a4d,.5,.35),low=-1.6,H=15,P=16,T0=18.3,steel=0x59646a,edge=0xe0e0dc,roof=0xb9ab94,U=47,V=19.4
 const cap=(a,y=P,w=.55)=>real.bar(a.f,0,-.12,y,a.L*2+.1,.16,w,edge),bars=[3.2,5,8.2]
 mass(box(14.2,U-.9,.9,V-.9),0,H,roof);mass(box(.8,14.2,5.6,V-.9),0,H,roof);mass(box(.8,14.2,.9,5.6),10,H,roof);mass(box(-3.3,14.8,V-.9,36.4),0,5.1,0xb0a48f);k.open(box(-.8,13.9,-1,5.4))
 // 루버: 위층 구멍마다 가로 판 여섯
 const slats=(a,x0,x1,y0=10.4,y1=14,o=-.18)=>{for(let y=y0+.22;y<y1-.1;y+=.58)real.bar(a.f,(x0+x1)/2-a.L,o,y,x1-x0,.2,.5,0xa8aaa8)}
 const colonnade=(a,xs)=>{fins(a,xs,1.3,[[.5,9.9],[10.4,14]],low,P,stone,{bars,dim:true});for(const x of xs)slats(a,x-.65,x+.65);cap(a)}
 // 남서면: 기둥 16칸과 큰 입구 두 칸
 {
  const a=side([14.2,0],[U,0],[30,9]);colonnade(a,Array.from({length:16},(_,i)=>1.35+i*2.02))
  const b=side([0,0],[14.2,0],[7,9]);real.wall(b.f,-b.L,b.L,14,P,[],{skin:stone,depth:.9});cap(b);for(const [x0,x1] of [[.9,6.6],[8,13.4]]){real.curtain(b.f,x0-b.L,x1-b.L,[[10.2,14,0,.5]],{o:-.9,pitch:2.6,frame:0x4d5659});slats(b,x0,x1,10.2,14,-.05)}real.bar(b.f,0,-.45,9.8,b.L*2,.5,.9,0xb4b4b0)
  for(const [u,w] of [[7.3,1.3],[13.8,.9]]){real.plate(box(u-w/2,u+w/2,-.05,.95),k.y0+low,14.2-low,stone);(k.posts??=[]).push([...at(u,.45),w*.6])}
  // 모서리 짙은 금속 기둥
  {const [x,z]=at(.5,.5);part(x,k.y0+low,z,1.1,P-low,1.1,0x6b7275,0,pole);for(let y=1;y<P;y+=1.6)part(x,k.y0+y,z,1.16,.05,1.16,0x4d5457,0,pole);k.posts.push([x,z,.7])}
  const g=side([.8,5.6],[14.2,5.6],[7,12]);real.curtain(g.f,-g.L,g.L,[[0,3.1,0],[3.1,5,2,.8],[5,8.2,0],[8.2,10,2,.9]],{floors:[0,5],pitch:1.34,frame:steel});for(const y of [7.4,7.9,8.4,8.9,9.4])real.bar(g.f,-3,.25,y,6.4,.08,.4,0x9aa3a4)
  const w=side([14.2,0],[14.2,5.6],[25,3]);real.wall(w.f,-w.L,w.L,low,10,[],{skin:stone,depth:.4})
  k.sign(1,23.6-7.3,.14,15,'4',1.7,'#5b5650')
  // 현관 유리 상자
  real.bar(g.f,3.4,1.2,3.1,4.6,.2,2.4,0xc9cdcc);for(const s of [1.2,5.6])real.bar(g.f,s,2.3,0,.14,3.1,.14,0x9aa6a8)
 }
 // 남동면: 루버 아래 입구 옆면, 석재 벽과 세로 유리, 옥탑까지 올라간 벽
 {
  const a=side([0,0],[0,5.6],[9,3]);real.wall(a.f,-a.L,a.L,14,P,[],{skin:stone,depth:.9});cap(a);real.curtain(a.f,-a.L+1,a.L-.4,[[10.2,14,0,.5]],{o:-.9,pitch:2,frame:0x4d5659});slats(a,1,5.2,10.2,14,-.05);real.bar(a.f,0,-.45,9.8,a.L*2,.5,.9,0xb4b4b0)
  const b=side([0,5.6],[0,V],[9,12]),x=q=>q-5.6-b.L;real.wall(b.f,-b.L,b.L,low,T0,[[x(7.9),x(11.3),.6,13.6,[1.6,3.4,5,6.6,8.4,10,11.8]],...[12.8,14.8,16.8].map(v=>[x(v)-.6,x(v)+.6,.6,13.6,bars])],{skin:stone,depth:.9,inset:.75,sill:false});cap(b,T0);for(const v of [12.8,14.8,16.8])slats(b,v-5.6-.6,v-5.6+.6);for(let y=.6;y<13.6;y+=.5)real.bar(b.f,x(9.6),-.7,y,.05,.5,.08,0x59646a)
  real.bar(b.f,x(9.6),.8,2.7,3,.18,1.6,0xdcdedd)
 }
 // 북동면: 낮은 동 위의 석재 벽과 세로 유리, 기둥 14칸
 {
  const a=side([0,V],[17,V],[9,9]);real.wall(a.f,-a.L,a.L,low,P,[[7-a.L,9.6-a.L,5.9,13.8,[7.2,8.5,9.8,11.1,12.4]],[4.4-a.L,5.4-a.L,6,7.4,[]]],{skin:stone,depth:.5,inset:.35,sill:false});cap(a);const b=side([17,V],[U,V],[30,9]);colonnade(b,Array.from({length:14},(_,i)=>1.5+i*2.08))
 }
 // 북서면: 양쪽 루버 기둥 사이 세로 유리와 작은 문
 {
  const a=side([U,0],[U,V],[30,9]);fins(a,[2,4.1,6.2,13.2,15.3,17.4],1.25,[[.5,9.9],[10.4,14]],low,P,stone,{bars,dim:true,extra:[[8.4-a.L,11-a.L,.02,13.8,[2.6,5,7.4,9.8,12.2]]]});for(const x of [2,4.1,6.2,13.2,15.3,17.4])slats(a,x-.62,x+.62);cap(a);real.bar(a.f,9.7-a.L,.8,2.7,2.8,.18,1.7,0xdcdedd)
 }
 // 낮은 북동 동: 위는 뿌연 유리, 아래는 투명 유리, 북쪽은 짙은 금속
 {
  const g=(p,q)=>{const a=side(p,q,[6,28]);real.curtain(a.f,-a.L,a.L,[[low,.3,1,.5],[.3,2.5,0],[2.5,5.3,1,1]],{pitch:1.35,frame:0x7a888c});real.bar(a.f,0,0,5.3,a.L*2+.1,.5,.5,edge)},d=(p,q,h=[])=>{const a=side(p,q,[6,28]);real.wall(a.f,-a.L,a.L,low,5.3,h.map(([x,X,y,Y])=>[x-a.L,X-a.L,y,Y,[]]),{skin:dark,depth:.4,inset:.35,sill:false});for(let x=-a.L+1.5;x<a.L;x+=1.5)real.bar(a.f,x,.02,3.3,.04,2,.05,0x2e3234);real.bar(a.f,0,0,5.3,a.L*2+.1,.5,.5,edge)}
  g([-3.4,17.2],[-3.4,36.5]);g([-3.4,36.5],[6.4,36.5]);g([-3.4,17.2],[0,17.2]);d([6.4,36.5],[15,36.5],[[1,7.4,.02,3.1]]);d([15,V],[15,36.5])
 }
 // 옥탑 둘과 실외기 두 줄
 {
  for(const [u0,u1,v0,v1] of [[.6,3.8,5.8,14],[7.6,11,12,18.8]]){mass(box(u0,u1,v0,v1),H,T0-.3,0xe6e8e8);for(const [p,q] of [[[u0,v0],[u1,v0]],[[u0,v1],[u1,v1]],[[u0,v0],[u0,v1]],[[u1,v0],[u1,v1]]]){const a=side(p,q,[(u0+u1)/2,(v0+v1)/2]);real.wall(a.f,-a.L,a.L,H-.1,T0,[],{skin:stone,depth:.25});cap(a,T0,.4)}}
  for(const v of [2.8,16.8])for(let i=0;i<11;i++)if(i!==4)put(22+i*1.75,v,H,1.3,1.4,1,0xc9ccca)
 }
 k.door(1,23.6-10.4,-5.5,{w:3.2,canopy:0,known:true,path:7});k.door(0,.1,.1,{w:1.8,main:false,canopy:0});k.door(6,1.2,-.1,{w:2.4,main:false,canopy:0})
}
// 5 자연과학/생명과학기술대학(5호관). 브이월드 16방향·통합표면모델, 카카오 로드뷰 19·29·50, 캠퍼스맵 층별 정보 대조.
// 5층 본관 U자형 두 날개동·후면 유리 주동·양측 계단탑 + 4층 동측 유리 연결동·적벽돌 코어·회전 별동 + 2~4층 유리 연결복도.
// 하부 1층 중앙 통로(도로 69↔314), 남동쪽 화강석 대계단·2단 콘크리트 옹벽·지하주차장 아치 진입로·양측 12면 주차장·중정과 광장 조경을 함께 짓는다.
designs[19]=k=>{
 const e12=k.edge(12),at=(s,o)=>e12.at(s,o),F12=real.frame(e12,k.y0)
 const trav=masonry('ashlar',0xc7b6a4),travDark=masonry('ashlar',0xb5a28f),brick=masonry('ashlar',0xa36b5c)
 const stoneCol=0xc9baa8,copeCol=0xdad6cc,metal=0x8d9799,darkFrame=0x485559,redWall=0xa36b5c
 const slabPlate=plain(0xb4b0a6,.86,0),darkSoffit=plain(0x5e6264,.82,.1)
 const H=21.0,HA=16.9,FL=[0,4.6,8.7,12.8,16.9]
 // 전체 윤곽을 5층 주동(U자), 4층 동측 유리 연결동, 4층 동측 별동 세 덩어리로 나눈다.
 const mainU=k.pick(3,4,5,6,7,8,9,10,11,12,13,14,15,16)
 const conn=k.pick(2,3,16,17)
 const eastBlk=k.pick(0,1,2,17,18)
 // 2~5층 본체(1층 필로티·중앙 하부 통로를 비워 두기 위해 4.6m부터 올린다)
 k.mass(mainU,4.6,H,{all:null},{autoRoof:false,cope:null,roof:0xa8a599,soffit:0x686c6e})
 k.mass(conn,4.6,HA,{all:null},{autoRoof:false,cope:null,roof:0xb4b1a4,soffit:0x666a6c})
 k.mass(eastBlk,0,HA,{all:null},{autoRoof:false,cope:null,roof:0xb2afa2})
 // 1층 밀폐 코어(필로티·중앙 통로·후면 열주 안쪽만 채운다)
 const rectE12=(s0,s1,o0,o1)=>[at(s0,o0),at(s1,o0),at(s1,o1),at(s0,o1)]
 const core1=(poly,lo=-.6)=>k.mass(poly,lo,4.6,{all:null},{autoRoof:false,cope:null,roof:0x7c7b75})
 // NE 날개 1층 코어(북서쪽 바깥 필로티 제외)
 core1(rectE12(14.0,32.6,-64.2,-16.8))
 core1(rectE12(14.0,23.2,-73.6,-64.2))
 // SW 날개 1층 코어(북서쪽 바깥 필로티 제외)
 core1(rectE12(-31.6,-12.5,-64.2,-16.8))
 core1(rectE12(-22.2,-12.5,-73.8,-64.2))
 // 중앙 주동 1층 코어(중앙 하부 통로 s=-5.4..+6.6 및 남동 열주 o=-2.4..0 비움)
 core1(rectE12(-31.6,-5.6,-16.8,-2.4),-2.5)
 core1(rectE12(6.8,32.2,-16.8,-2.4))
 // 동측 4층 유리 연결동 1층 후퇴 코어
 core1(rectE12(32.2,54.2,-14.6,-2.2))

 // 4층→5층 단차면(mainU 동측 p[16]→p[3], y=16.9..21.0)
 {
  const f=real.span(k.p[16],k.p[3],at(24,-8),k.y0),L=f.L/2,holes=[]
  for(let i=0;i<3;i++){const s=-L+3+i*4.8;holes.push([s-.95,s+.95,17.8,19.7,[19.1]])}
  real.wall(f,-L,L,HA-.2,H+.55,holes,{skin:trav,inset:.28,floor:4.1})
  real.bar(f,0,-.06,H+.55,f.L+.16,.14,.46,copeCol)
 }

 // 공통 유리 커튼월 행(2~5층 4개 층 또는 2~4층 3개 층)
 const cwRows=floors=>{
  const out=[]
  for(let i=0;i<floors.length-1;i++){
   const y0=floors[i],y1=floors[i+1]
   out.push([y0,y0+.58,1,.66],[y0+.58,y1-.62,2],[y1-.62,y1,1,.72])
  }
  return out
 }
 const cw4=cwRows([4.6,8.7,12.8,16.9,21.0])
 const cw3=cwRows([4.6,8.7,12.8,16.9])

 // 1) 북서쪽 두 끝동 정면(e4 NE 날개, e8 SW 날개): 중앙 중정 기준으로 완전 거울 대칭
 for(const j of [4,8]){
  const e=k.edge(j),f=real.frame(e,k.y0),L=e.L/2,isNE=j===4
  // isNE면 바깥쪽은 s<0, 중정쪽은 s>0. SW(j=8)면 바깥쪽은 s>0, 중정쪽은 s<0.
  const outDir=isNE?-1:1
  const [gA,gB]=isNE?[-L,-1.55]:[1.55,L]      // 바깥쪽 유리·필로티 반쪽
  const [sA,sB]=isNE?[-1.55,.25]:[-.25,1.55]  // 중앙 세로 유리 슬릿
  const [wA,wB]=isNE?[.25,L]:[-L,-.25]        // 중정쪽 석재 벽체 + 1층 4×3 격자창
  // 바깥쪽 2~5층 깊은 석재 프레임 안쪽 유리 커튼월 + 수평 차양 슬래브
  real.curtain(f,gA+.45,gB-.45,cw4,{o:-.58,pitch:1.18,floors:FL.slice(1),frame:darkFrame,deep:.18,open:.04})
  real.soft(f,gA+.45,gB-.45,H,H-2.2,-.52,.48)
  for(const y of [4.6,8.7,12.8,16.9,21.0]){
   real.bar(f,(gA+gB)/2,-.14,y,gB-gA,.22,.96,stoneCol)
   if(y>4.6&&y<21)real.bar(f,(gA+gB)/2,.14,y+.08,gB-gA-.7,.12,.45,0x9ca4a5)
  }
  for(const sx of [gA+.28,gB-.28])real.bar(f,sx,-.14,4.6,.56,H-4.6+.56,1.02,stoneCol)
  // 중앙 세로 유리 띠(1~5층)
  real.curtain(f,sA,sB,[[.15,4.1,0],[4.1,4.6,1],...cw4],{o:-.45,pitch:.9,floors:FL,frame:darkFrame,deep:.15})
  for(const y of [4.6,8.7,12.8,16.9,21.0])real.bar(f,(sA+sB)/2,-.2,y,sB-sA,.18,.52,metal)
  // 중정쪽 석재 벽: 1층은 4열×3행 정사각 매입창 격자, 2~5층은 웅장한 트래버틴 석재벽
  const gridHoles=[]
  const gw=(wB-wA-1.5)/4
  for(let c=0;c<4;c++)for(let r=0;r<3;r++){
   const sx=wA+.75+(c+.5)*gw,sy=.45+r*1.32
   gridHoles.push([sx-.44,sx+.44,sy,sy+.94])
  }
  real.wall(f,wA,wB,-.6,H+.56,gridHoles,{skin:trav,inset:.3,floor:4.1,sill:false})
  // 석재 줄눈 강조 + 상단 금속 5 표지 + 파라펫 두겁
  for(const y of [4.6,8.7,12.8,16.9])real.bar(f,(wA+wB)/2,.02,y,wB-wA,.06,.05,0x9a8d7e)
  real.bar(f,0,-.1,H+.56,e.L+.2,.15,.54,copeCol)
  k.sign(j,isNE?L-1.6:-L+1.6,.22,19.4,'5',1.55,'#53585c')
  // 바깥쪽 1층 개방 필로티: 모서리 기둥, 안쪽 유리 로비·출입문, 천장 매입등
  const pilotiA=isNE?-L:.25,pilotiB=isNE?.25:L
  k.open(k.rect(j,gA-.3,gB+.2,.6,-9.4))
  for(const sx of [outDir*(L-.65),outDir*1.85]){
   real.bar(f,sx,-.65,-.6,.72,5.25,.72,stoneCol)
   ;(k.posts??=[]).push([...f.at(sx,-.65),.52])
  }
  // 필로티 안쪽 유리벽(o=-8.8) 및 주출입문
  const lob=real.frame({...e,at:(s,o)=>e.at(s,o-8.8)},k.y0)
  real.curtain(lob,gA,gB,[[.08,3.6,0],[3.6,4.6,1,.65]],{pitch:1.22,frame:darkFrame,shade:.72})
  real.soft(lob,gA,gB,4.6,2.8,.08,.45)
  k.door(j,(gA+gB)/2,-8.7,{w:3.6,h:2.9,canopy:1.4,known:true,path:4,main:isNE,trim:darkFrame})
  // 필로티 천장 매입등
  for(const d of [-2.4,-5.4])for(const sx of [outDir*(L-2.8),outDir*4.1])real.bar(f,sx,d,4.55,.45,.05,.45,0xf4eedc)
 }

 // 2) 긴 측벽(e3 NE 외벽, e9 SW 외벽, e5·e7 중정 내벽)
 // 2-a) e3(NE 외벽, L=57.26m): p[3](뒤)→p[4](앞). 앞쪽 11m에 개방 발코니+세로 유리 계단실, 나머지 1층 적벽돌 + 2~5층 11열 펀치창 + 담쟁이덩굴
 {
  const e=k.edge(3),f=real.frame(e,k.y0),L=e.L/2
  // s는 p[3](-L, 동측 연결부)에서 p[4](+L, 북서 앞모서리) 방향
  // 앞쪽 끝 석재 모서리(L-3.2..L, 2~5층) + 개방 발코니/필로티(L-9.4..L-3.2) + 세로 유리 코어(L-12.8..L-9.4)
  real.wall(f,L-3.2,L,4.6,H+.56,[],{skin:trav,inset:.28})
  // 개방 발코니: 뒤로 3.2m 물린 유리벽 + 각 층 슬래브와 난간
  const bal=real.frame({...e,at:(s,o)=>e.at(s,o-3.0)},k.y0)
  real.curtain(bal,L-9.4,L-3.2,cw4,{pitch:1.24,frame:darkFrame,shade:.7})
  for(const y of [4.6,8.7,12.8,16.9,21.0]){
   real.bar(f,L-6.3,-1.45,y,6.2,.28,3.1,stoneCol)
   if(y<21){
    real.bar(f,L-6.3,-.08,y+1.05,6.2,.07,.08,darkFrame)
    for(let i=0;i<=8;i++)real.bar(f,L-9.3+i*.75,-.08,y+.28,.045,.78,.045,darkFrame)
   }
  }
  // 세로 유리 계단실
  real.curtain(f,L-12.8,L-9.4,[[0,4.6,0],...cw4],{o:-.2,pitch:1.12,floors:FL,frame:darkFrame,deep:.18})
  for(const y of [4.6,8.7,12.8,16.9,21.0])real.bar(f,L-11.1,-.04,y,3.4,.18,.34,metal)
  // 주 벽체(-L..L-12.8, 길이 44.46m): 1층 적벽돌 + 2~5층 11열 펀치창
  const spanL=L-12.8-(-L),nBays=11,bw=spanL/nBays,upHoles=[],loHoles=[]
  for(let i=0;i<nBays;i++){
   const sx=-L+(i+.5)*bw
   loHoles.push([sx-.82,sx+.82,1.15,3.25,[2.55]])
   for(const y of FL.slice(1))upHoles.push([sx-.86,sx+.86,y+.92,y+2.76,[y+2.18]])
  }
  real.wall(f,-L,L-12.8,-.6,4.6,loHoles,{skin:brick,inset:.28,floor:4.6})
  real.wall(f,-L,L-12.8,4.6,H+.56,upHoles,{skin:trav,inset:.28,floor:4.1})
  real.bar(f,0,-.1,H+.56,e.L+.2,.15,.54,copeCol)
  for(const y of [4.6,8.7,12.8,16.9])real.bar(f,-12.8/2,.02,y,spanL,.07,.06,0x9a8d7e)
  // 인천대 자연대 상징: e3 북동 외벽에 무성하게 기어오른 담쟁이덩굴(세밀한 다층 잎 덩어리, 브이월드 NE/NNE 통합표면모델 대조)
  for(let i=0;i<92;i++){
   const u=-L+.8+i*.44
   const t=i/92
   const maxY=clamp(20.5-t*15.4+Math.sin(i*.42)*2.6+Math.cos(i*.91)*1.3,1.0,20.4)
   for(let y=.35;y<maxY;y+=.78){
    const h=Math.sin(i*17.3+y*5.1)*43758.5453,frac=h-Math.floor(h)
    if(t>.32&&y>maxY-3.0&&frac>.52)continue
    if(frac>.84&&y>6)continue
    const [ix,iz]=e.at(u+(frac-.5)*.22,.08+frac*.09)
    const col=[0x2c5722,0x356828,0x23491c,0x41742f,0x306024,0x4c7e36][Math.floor(frac*6)]
    part(ix,k.y0+y,iz,.48+frac*.34,.68+frac*.32,.11+frac*.08,col,e.r)
   }
  }
 }

 // 2-b) e9(SW 외벽, L=80.02m, 학산도서관 맞은편): p[9](북서 앞)→p[10](남동 뒤)
 {
  const e=k.edge(9),f=real.frame(e,k.y0),L=e.L/2
  // 앞쪽 끝 석재 모서리(-L..-L+3.2, 2~5층) + 개방 발코니(-L+3.2..-L+9.4) + 세로 유리(-L+9.4..-L+12.8)
  real.wall(f,-L,-L+3.2,4.6,H+.56,[],{skin:trav,inset:.28})
  const bal=real.frame({...e,at:(s,o)=>e.at(s,o-3.0)},k.y0)
  real.curtain(bal,-L+3.2,-L+9.4,cw4,{pitch:1.24,frame:darkFrame,shade:.7})
  for(const y of [4.6,8.7,12.8,16.9,21.0]){
   real.bar(f,-L+6.3,-1.45,y,6.2,.28,3.1,stoneCol)
   if(y<21){
    real.bar(f,-L+6.3,-.08,y+1.05,6.2,.07,.08,darkFrame)
    for(let i=0;i<=8;i++)real.bar(f,-L+3.3+i*.75,-.08,y+.28,.045,.78,.045,darkFrame)
   }
  }
  real.curtain(f,-L+9.4,-L+12.8,[[0,4.6,0],...cw4],{o:-.2,pitch:1.12,floors:FL,frame:darkFrame,deep:.18})
  for(const y of [4.6,8.7,12.8,16.9,21.0])real.bar(f,-L+11.1,-.04,y,3.4,.18,.34,metal)
  // 중간 주 벽체(-L+12.8..L-22.5, 길이 44.7m): 1층 적벽돌 + 2~5층 11열 펀치창
  const midA=-L+12.8,midB=L-22.5,nMid=11,mw=(midB-midA)/nMid,upM=[],loM=[]
  for(let i=0;i<nMid;i++){
   const sx=midA+(i+.5)*mw
   loM.push([sx-.82,sx+.82,1.15,3.25,[2.55]])
   for(const y of FL.slice(1))upM.push([sx-.86,sx+.86,y+.92,y+2.76,[y+2.18]])
  }
  real.wall(f,midA,midB,-.8,4.6,loM,{skin:brick,inset:.28,floor:4.6})
  real.wall(f,midA,midB,4.6,H+.56,upM,{skin:trav,inset:.28,floor:4.1})
  // 후면 유리 코어(L-22.5..L-17.2)
  real.curtain(f,L-22.5,L-17.2,[[0,4.6,0],...cw4],{o:-.32,pitch:1.32,floors:FL,frame:darkFrame,deep:.18})
  for(const y of [4.6,8.7,12.8,16.9,21.0])real.bar(f,L-19.85,-.1,y,5.3,.2,.4,metal)
  // 후면 SW 계단탑 측면(L-17.2..L): 1층 적벽돌(주차장 낮은 지면 y=-2.5까지 연장!) + 2~5층 4열 좁은 창
  const rearA=L-17.2,rearB=L,nR=4,rw=(rearB-rearA)/nR,upR=[],loR=[]
  for(let i=0;i<nR;i++){
   const sx=rearA+(i+.5)*rw
   loR.push([sx-.62,sx+.62,1.1,3.2])
   for(const y of FL.slice(1))upR.push([sx-.64,sx+.64,y+.92,y+2.72,[y+2.15]])
  }
  real.wall(f,rearA,rearB,-2.5,4.6,loR,{skin:brick,inset:.28,floor:4.6})
  real.wall(f,rearA,rearB,4.6,H+.56,upR,{skin:trav,inset:.28,floor:4.1})
  // SW 계단탑(끝 6m)은 22.2m까지 1.2m 더 올라간다
  real.wall(f,L-6.2,L,H+.56,22.2,[],{skin:trav,inset:.28})
  real.bar(f,L-3.1,-.1,22.2,6.4,.16,.54,copeCol)
  real.bar(f,-3.1,-.1,H+.56,e.L-6.0,.15,.54,copeCol)
 }

 // 2-c) 중정 내벽(e5 NE 안쪽, e7 SW 안쪽, 각 ~57.2m)
 for(const j of [5,7]){
  const e=k.edge(j),f=real.frame(e,k.y0),L=e.L/2,upH=[],loH=[]
  const nBays=13,bw=(e.L-2.4)/nBays
  for(let i=0;i<nBays;i++){
   const sx=-L+1.2+(i+.5)*bw
   // 연결복도가 붙는 앞쪽 10~15.5m 구간(e5: s=-L+10..-L+15.5, e7: s=L-15.5..L-10)은 2~4층 창 생략
   const bridgeS=j===5?-L+13.0:L-13.0
   const inBridge=Math.abs(sx-bridgeS)<2.9
   if(!inBridge)loH.push([sx-.95,sx+.95,.55,3.4,[2.65]])
   for(const y of FL.slice(1)){
    if(inBridge&&y>=7.0&&y<16.5)continue
    upH.push([sx-.86,sx+.86,y+.92,y+2.76,[y+2.18]])
   }
  }
  real.wall(f,-L,L,-.6,4.6,loH,{skin:travDark,inset:.28,floor:4.6})
  real.wall(f,-L,L,4.6,H+.56,upH,{skin:trav,inset:.28,floor:4.1})
  real.bar(f,0,-.1,H+.56,e.L+.2,.15,.54,copeCol)
  for(const y of [4.6,8.7,12.8,16.9])real.bar(f,0,.02,y,e.L,.07,.06,0x9a8d7e)
  // 중정 쪽 출입문(연결복도 뒤편)
  k.door(j,j===5?-L+20:L-20,.08,{w:2.8,h:2.7,canopy:1.5,main:false,trim:darkFrame})
 }

 // 3) 중정 북서쪽 2~4층 유리 연결복도 + 하부 3개 가느다란 기둥 + 반원형 청록 채광 지붕
 {
  const pA=k.edge(5).at(-k.edge(5).L/2+13.0,0),pB=k.edge(7).at(k.edge(7).L/2-13.0,0)
  const brMid=[(pA[0]+pB[0])/2,(pA[1]+pB[1])/2],brL=Math.hypot(pB[0]-pA[0],pB[1]-pA[1])
  const brR=-Math.atan2(pB[1]-pA[1],pB[0]-pA[0]),Wbr=4.8,yLo=7.2,yHi=16.0
  const bAt=(s,o)=>[brMid[0]+Math.cos(brR)*s+Math.sin(brR)*o,brMid[1]-Math.sin(brR)*s+Math.cos(brR)*o]
  const brPoly=[bAt(-brL/2,Wbr/2),bAt(brL/2,Wbr/2),bAt(brL/2,-Wbr/2),bAt(-brL/2,-Wbr/2)]
  // 바닥판과 상부 보 슬래브
  real.plate(brPoly,k.y0+yLo,.36,slabPlate)
  real.plate(brPoly,k.y0+yLo-.04,.06,darkSoffit)
  real.plate(brPoly,k.y0+11.6,.24,slabPlate)
  real.plate(brPoly,k.y0+yHi,.22,slabPlate)
  // 양면 3단 유리 커튼월(7.5..16.0m) + 수평 강재 바
  for(const side of [-1,1]){
   const q0=bAt(-brL/2,side*Wbr/2),q1=bAt(brL/2,side*Wbr/2)
   const fb=real.span(q0,q1,brMid,k.y0)
   real.curtain(fb,-brL/2,brL/2,[[7.56,10.35,2],[10.35,10.95,1,.72],[10.95,13.65,2],[13.65,14.2,1,.72],[14.2,16.0,2]],{pitch:1.18,floors:[7.56,10.95,14.2],frame:0x637476,deep:.15,shade:.88})
   for(const y of [7.2,10.6,13.9,16.0])real.bar(fb,0,.08,y,brL,.14,.22,0x7b8b8c)
  }
  // 상부 곡면 청록 채광 아치 지붕 + 곡선 강재 리브(동일 매개변수 곡면으로 정밀 일치)
  const arcR=Wbr*.64,arcY0=k.y0+yHi+1.25-arcR*Math.cos(Math.PI*.3)
  const arcPt=(s,a)=>{const [x,z]=bAt(s,Math.sin(a)*arcR);return [x,arcY0+Math.cos(a)*arcR,z]}
  {
   const v=[],segN=12
   for(let seg=0;seg<segN;seg++){
    const a0=lerp(-Math.PI*.3,Math.PI*.3,seg/segN),a1=lerp(-Math.PI*.3,Math.PI*.3,(seg+1)/segN)
    const A=arcPt(-brL/2,a0),B=arcPt(brL/2,a0),C=arcPt(brL/2,a1),D0=arcPt(-brL/2,a1)
    v.push(...A,...B,...C,...A,...C,...D0)
   }
   const gArc=new T.BufferGeometry();gArc.setAttribute('position',new T.Float32BufferAttribute(v,3));gArc.computeVertexNormals()
   const arcM=new T.Mesh(gArc,new T.MeshStandardMaterial({color:0x4b9384,transparent:true,opacity:.74,side:T.DoubleSide,roughness:.24,metalness:.14}))
   real.add(arcM)
  }
  for(let i=-6;i<=6;i++){
   const s=i*(brL/12.4)
   for(let seg=0;seg<8;seg++){
    const a0=lerp(-Math.PI*.3,Math.PI*.3,seg/8),a1=lerp(-Math.PI*.3,Math.PI*.3,(seg+1)/8)
    beam(arcPt(s,a0),arcPt(s,a1),.065,0x5a6d6e)
   }
  }
  // 연결복도 하부 4개의 가느다란 콘크리트 지지 기둥(중앙 보행축 s≈0을 완전히 비워 통행 보장)
  for(const s of [-brL/2+3.4,-3.6,3.8,brL/2-3.4]){
   const [cx,cz]=bAt(s,0),gy=level(cx,cz)
   part(cx,gy-.2,cz,.58,k.y0+yLo-gy+.25,.58,stoneCol,brR)
   ;(k.posts??=[]).push([cx,cz,.45])
  }
 }

 // 4) 중앙 후면 유리 주동(e12 남동 도로쪽 L=41.74m, e6 북서 중정쪽 L=26.24m) + 1층 개방 하부 통로!
 // 중앙 하부 통로(s=-5.4..+6.6, 도로 69 ↔ 중정 도로 314 직결)
 k.open(rectE12(-5.4,6.6,-17.5,1.2))
 k.open(rectE12(-20.8,20.8,-2.35,.6)) // 남동쪽 1층 열주 회랑
 // 하부 통로 양측 벽(어두운 적벽돌 + 유리 로비 출입문)과 천장 매입등
 for(const s of [-5.5,6.7]){
  const fw=real.span(at(s,-16.6),at(s,-2.2),at(s*2,-9),k.y0)
  real.curtain(fw,-7.2,7.2,[[.08,3.6,0],[3.6,4.6,1,.65]],{pitch:1.4,frame:darkFrame,shade:.65})
  real.bar(fw,0,-.1,4.45,14.4,.22,.35,0x6e3a32)
  // 하부 통로 양측 로비 자동문 프레임·손잡이
  real.bar(fw,0,.06,2.35,2.6,.1,.14,0x394246)
  for(const dx of [-1.3,0,1.3])real.bar(fw,dx,.06,0,.09,2.4,.14,0x394246)
  for(const dx of [-.14,.14])real.bar(fw,dx,.18,.8,.035,.8,.035,0xc6cac8)
 }
 // 하부 통로 천장 선형등
 for(const o of [-3.5,-8.5,-13.5])for(const s of [-2.2,3.4])real.bar(F12,s,o,4.55,1.8,.05,.38,0xf6f0de)
 // 남동쪽(e12) 2~5층 전면 유리 커튼월 + 돌출 수평 금속 루버 차양 + 1층 열주·후퇴 로비
 {
  const L=e12.L/2
  real.curtain(F12,-L,L,cw4,{o:-.15,pitch:1.26,floors:FL.slice(1),frame:darkFrame,deep:.18,open:.04})
  real.soft(F12,-L,L,H,H-1.8,.02,.42)
  // 층별 돌출 수평 차양 선반(브이월드 SE/로드뷰 29·19 대조)
  for(const y of [4.6,8.7,12.8,16.9,21.0]){
   real.bar(F12,0,.38,y,e12.L+.2,.22,.98,0xaeb4b2)
   real.bar(F12,0,.84,y+.04,e12.L+.2,.09,.12,0x7f888b)
   if(y<21)real.soft(F12,-L,L,y,y-1.05,.04,.38)
  }
  // 수직 금속 멀리언 강조(약 3.8m 간격)
  for(let s=-L;s<=L+.01;s+=e12.L/11)real.bar(F12,s,.18,4.6,.11,H-4.6,.42,0x5f6b6e)
  // 1층 남동 열주 기둥(하부 통로 s=-5.4..+6.6 양옆 포함)
  for(const s of [-18.2,-12.0,-5.8,6.8,13.6,19.4]){
   const [cx,cz]=at(s,-.65),gy=level(cx,cz)
   part(cx,gy-.3,cz,.68,k.y0+4.6-gy+.35,.68,0x8e473c,e12.r)
   ;(k.posts??=[]).push([cx,cz,.5])
  }
  // 1층 열주 뒤 후퇴 유리벽(하부 통로 좌우)
  const rec12=real.frame({...e12,at:(s,o)=>e12.at(s,o-2.4)},k.y0)
  for(const [a,b] of [[-L,-5.5],[6.7,L]]){
   real.curtain(rec12,a,b,[[.1,3.55,0],[3.55,4.6,1,.65]],{pitch:1.3,frame:darkFrame,shade:.68})
   real.bar(rec12,(a+b)/2,.08,4.35,b-a,.32,.25,redWall)
  }
  k.door(12,-11.5,-2.3,{w:3.2,h:2.8,canopy:0,main:false,trim:darkFrame})
  k.door(12,13.0,-2.3,{w:3.2,h:2.8,canopy:0,main:false,trim:darkFrame})
  // 상부 파라펫
  real.bar(F12,0,-.1,H+.56,e12.L+.2,.15,.54,copeCol)
 }
 // 중정쪽(e6) 2~5층 유리 커튼월 + 1층 개방 하부 통로 및 좌우 후퇴 유리
 {
  const e=k.edge(6),f=real.frame(e,k.y0),L=e.L/2
  real.curtain(f,-L,L,cw4,{o:-.15,pitch:1.25,floors:FL.slice(1),frame:darkFrame,deep:.18,open:.04})
  for(const y of [4.6,8.7,12.8,16.9,21.0]){
   real.bar(f,0,.32,y,e.L+.2,.2,.85,0xaeb4b2)
   if(y<21)real.soft(f,-L,L,y,y-1.0,.04,.38)
  }
  for(let s=-L;s<=L+.01;s+=e.L/7)real.bar(f,s,.15,4.6,.1,H-4.6,.36,0x5f6b6e)
  // 1층 중앙 하부 통로 좌우(e6 방향은 NE→SW이므로 s=-6.5..+5.5가 통로)
  for(const [a,b] of [[-L,-6.4],[5.6,L]])real.curtain(f,a,b,[[.1,3.6,0],[3.6,4.6,1,.65]],{o:-.8,pitch:1.25,frame:darkFrame,shade:.68})
  real.bar(f,0,-.1,H+.56,e.L+.2,.15,.54,copeCol)
 }

 // 5) 남동쪽 두 돌출 계단탑(SW 탑 e10·e11, NE 탑 e13·e14·e15): 높이 22.2m, 안쪽 모서리 세로 계단 유리띠 + 루버 + 1층 적벽돌 필로티
 // SW 계단탑(e10 L=11.13m: p[10] 바깥쪽(-L) → p[11] 안쪽(+L))
 {
  const e=k.edge(10),f=real.frame(e,k.y0),L=e.L/2,TH=22.2
  // 안쪽(L-2.5..L) 세로 유리 계단창 + 층간 금속 루버, 바깥쪽(-L..L-2.5) 트래버틴 석재벽
  real.wall(f,-L,L-2.5,4.6,TH,[],{skin:trav,inset:.28})
  real.curtain(f,L-2.5,L,cw4,{o:-.32,pitch:1.25,floors:FL.slice(1),frame:darkFrame,deep:.16})
  for(const y of [4.6,8.7,12.8,16.9,21.0]){
   real.bar(f,L-1.25,-.1,y,2.5,.28,.55,stoneCol)
   if(y<21)for(let t=0;t<4;t++)real.bar(f,L-1.25,-.04,y+.3+t*.22,2.4,.07,.35,0x859093)
  }
  // 1층 적벽돌 상인방 + 개방 코너 필로티(주차장 지면 y=-2.5까지 기둥 연장)
  real.bar(f,0,-.1,3.65,e.L,.96,.55,redWall)
  real.wall(f,-L,L,-2.5,4.6,[],{o:-2.2,skin:brick,inset:.2})
  for(const sx of [-L+.45,L-.45])real.bar(f,sx,-.45,-2.5,.82,7.1,.82,0x8e473c)
  real.bar(f,0,-.1,TH,e.L+.2,.16,.56,copeCol)
  // e11(안쪽 측면, L=5.64m): 앞쪽 2.2m 유리 코너 랩 + 나머지 석재
  const e11=k.edge(11),f11=real.frame(e11,k.y0),L11=e11.L/2
  real.curtain(f11,-L11,-L11+2.2,cw4,{o:-.3,pitch:1.1,floors:FL.slice(1),frame:darkFrame})
  real.wall(f11,-L11+2.2,L11,4.6,TH,[],{skin:trav,inset:.28})
  real.wall(f11,-L11,L11,-2.5,4.6,[],{o:-1.2,skin:brick,inset:.2})
  real.bar(f11,0,-.1,TH,e11.L+.2,.16,.56,copeCol)
 }
 // NE 계단탑(e14 L=11.9m: p[14] 안쪽(-L) → p[15] 바깥쪽(+L), 우상단 금속 '5' 표지)
 {
  const e=k.edge(14),f=real.frame(e,k.y0),L=e.L/2,TH=22.2
  real.curtain(f,-L,-L+2.6,cw4,{o:-.32,pitch:1.3,floors:FL.slice(1),frame:darkFrame,deep:.16})
  for(const y of [4.6,8.7,12.8,16.9,21.0]){
   real.bar(f,-L+1.3,-.1,y,2.6,.28,.55,stoneCol)
   if(y<21)for(let t=0;t<4;t++)real.bar(f,-L+1.3,-.04,y+.3+t*.22,2.5,.07,.35,0x859093)
  }
  real.wall(f,-L+2.6,L,4.6,TH,[],{skin:trav,inset:.28})
  for(const y of [8.7,12.8,16.9,21.0])real.bar(f,1.3,.02,y,e.L-2.6,.06,.05,0x9a8d7e)
  // 1층 적벽돌 상인방 + 개방 코너 필로티 + 기둥
  real.bar(f,0,-.1,3.65,e.L,.96,.55,redWall)
  real.wall(f,-L,L,-.6,4.6,[],{o:-2.2,skin:brick,inset:.2})
  for(const sx of [-L+.45,L-.45])real.bar(f,sx,-.45,-.6,.82,5.2,.82,0x8e473c)
  k.door(14,1.2,-2.1,{w:2.6,h:2.6,canopy:0,main:false,trim:darkFrame})
  real.bar(f,0,-.1,TH,e.L+.2,.16,.56,copeCol)
  // 로드뷰 19·29에서 확인된 우상단 금속 '5' 표지
  k.sign(14,L-1.45,.22,20.5,'5',1.55,'#4a4f52')
  // 측면 e13(안쪽, p[13]→p[14]) & e15(바깥쪽, p[15]→p[16])
  for(const j of [13,15]){
   const ej=k.edge(j),fj=real.frame(ej,k.y0),Lj=ej.L/2
   if(j===13){
    real.wall(fj,-Lj,Lj-2.2,4.6,TH,[],{skin:trav,inset:.28})
    real.curtain(fj,Lj-2.2,Lj,cw4,{o:-.3,pitch:1.1,floors:FL.slice(1),frame:darkFrame})
   }else{
    real.wall(fj,-Lj,Lj,4.6,TH,[],{skin:trav,inset:.28})
   }
   real.wall(fj,-Lj,Lj,-.6,4.6,[],{o:-1.0,skin:brick,inset:.2})
   real.bar(fj,0,-.1,TH,ej.L+.2,.16,.56,copeCol)
  }
 }
 // 두 계단탑 상부 옥상 바닥판(21.0→22.2m)
 real.plate(k.rect(10,-E(k,10),E(k,10),0,-5.8),k.y0+21.9,.3,slabPlate)
 real.plate(k.rect(14,-E(k,14),E(k,14),0,-6.4),k.y0+21.9,.3,slabPlate)

 // 6) 동측 4층 유리 연결동(e2 NW L=26.14m, e16 SE L=22.20m) + 1층 열주·적벽돌 베이스
 for(const j of [2,16]){
  const e=k.edge(j),f=real.frame(e,k.y0),L=e.L/2,isSE=j===16
  // 연결동과 회전 별동 이음부에 3개 층 적벽돌 오픈 발코니(약 4.5m 폭)
  const [bA,bB]=isSE?[L-4.2,L]:[-L,-L+4.6]
  const [gA,gB]=isSE?[-L,L-4.2]:[-L+4.6,L]
  // 2~4층 유리 커튼월 + 돌출 수평 차양
  real.curtain(f,gA,gB,cw3,{o:-.15,pitch:1.25,floors:[4.6,8.7,12.8],frame:darkFrame,deep:.18,open:.04})
  for(const y of [4.6,8.7,12.8,HA]){
   real.bar(f,(gA+gB)/2,.34,y,gB-gA,.2,.88,0xaeb4b2)
   if(y<HA)real.soft(f,gA,gB,y,y-1.0,.04,.38)
  }
  for(let s=gA;s<=gB+.01;s+=(gB-gA)/6)real.bar(f,s,.15,4.6,.1,HA-4.6,.36,0x5f6b6e)
  // 적벽돌 오픈 발코니(접합부)
  real.wall(f,bA,bB,-.6,HA+.45,[],{o:-2.6,skin:brick,inset:.2})
  for(const y of [4.6,8.7,12.8,HA]){
   real.bar(f,(bA+bB)/2,-1.25,y,bB-bA,.28,2.7,redWall)
   if(y<HA)real.bar(f,(bA+bB)/2,-.08,y+.95,bB-bA,.12,.14,0x8d9596)
  }
  real.bar(f,isSE?L-.22:-L+.22,-.6,-.6,.45,HA+1.05,1.3,redWall)
  // 1층 열주 + 후퇴 적벽돌·유리벽
  const rec=real.frame({...e,at:(s,o)=>e.at(s,o-2.1)},k.y0)
  real.curtain(rec,gA,gB,[[.1,3.5,0],[3.5,4.6,1,.65]],{pitch:1.3,frame:darkFrame,shade:.66})
  real.bar(rec,(gA+gB)/2,.08,4.3,gB-gA,.34,.26,redWall)
  for(let i=0;i<=4;i++){
   const sx=lerp(gA+.6,gB-.6,i/4),[cx,cz]=e.at(sx,-.6),gy=level(cx,cz)
   part(cx,gy-.3,cz,.62,k.y0+4.6-gy+.35,.62,0x8e473c,e.r)
   ;(k.posts??=[]).push([cx,cz,.45])
  }
  k.open(k.rect(j,gA,gB,.4,-2.0))
  real.bar(f,0,-.1,HA+.45,e.L+.2,.14,.5,copeCol)
 }

 // 7) 동측 4층 회전 별동(e0 북측, e1 서측 적벽돌 코어, e17 남측, e18 동측 끝벽)
 // e0(북측 L=31.59m: p[0] 동쪽(-L) → p[1] 서쪽 적벽돌 타워(+L))
 {
  const e=k.edge(0),f=real.frame(e,k.y0),L=e.L/2
  // 동쪽 석재부(-L..L-12.4, 4열×3층 펀치창 + 1층 적벽돌), 중앙 유리 계단부(L-12.4..L-6.2), 서쪽 적벽돌 코어 타워(L-6.2..L, 높이 20.8m!)
  const sA=-L,sB=L-12.4,nB=4,bw=(sB-sA)/nB,upH=[],loH=[]
  for(let i=0;i<nB;i++){
   const sx=sA+(i+.5)*bw
   loH.push([sx-.82,sx+.82,1.15,3.2,[2.5]])
   for(const y of [4.6,8.7,12.8])upH.push([sx-.88,sx+.88,y+.92,y+2.74,[y+2.15]])
  }
  real.wall(f,sA,sB,-.6,4.6,loH,{skin:brick,inset:.28,floor:4.6})
  real.wall(f,sA,sB,4.6,HA+.45,upH,{skin:trav,inset:.28,floor:4.1})
  real.curtain(f,L-12.4,L-6.2,[[.1,4.6,0],...cw3],{o:-.22,pitch:1.24,floors:[0,4.6,8.7,12.8],frame:darkFrame})
  for(const y of [4.6,8.7,12.8,HA])real.bar(f,L-9.3,-.05,y,6.2,.22,.4,metal)
  k.door(0,L-9.3,.05,{w:2.8,h:2.7,canopy:1.6,main:false,trim:darkFrame})
  // 서쪽 적벽돌 코어 타워(세로 창 슬릿 + 20.8m까지 솟은 적벽돌 옥탑 연계)
  real.wall(f,L-6.2,L,-.6,20.8,[[L-4.3,L-2.1,1.2,16.5,[4.6,8.7,12.8]]],{skin:brick,inset:.35,floor:4.1})
  real.bar(f,L-3.1,-.1,20.8,6.4,.16,.54,copeCol)
  real.bar(f,-3.1,-.1,HA+.45,e.L-6.0,.14,.5,copeCol)
 }
 // e1(서측 적벽돌 코어 리턴 L=5.70m)
 {
  const e=k.edge(1),f=real.frame(e,k.y0),L=e.L/2
  real.wall(f,-L,L,-.6,20.8,[],{skin:brick,inset:.25})
  real.bar(f,0,-.1,20.8,e.L+.2,.16,.54,copeCol)
 }
 // e17(남측 도로쪽 L=22.67m: 1층 적벽돌 + 2~4층 트래버틴 4열 펀치창)
 {
  const e=k.edge(17),f=real.frame(e,k.y0),L=e.L/2,nB=4,bw=(e.L-2.6)/nB,upH=[],loH=[]
  for(let i=0;i<nB;i++){
   const sx=-L+1.3+(i+.5)*bw
   loH.push([sx-.82,sx+.82,1.15,3.2,[2.5]])
   for(const y of [4.6,8.7,12.8])upH.push([sx-.88,sx+.88,y+.92,y+2.74,[y+2.15]])
  }
  real.wall(f,-L,L,-.6,4.6,loH,{skin:brick,inset:.28,floor:4.6})
  real.wall(f,-L,L,4.6,HA+.45,upH,{skin:trav,inset:.28,floor:4.1})
  real.bar(f,0,-.1,HA+.45,e.L+.2,.14,.5,copeCol)
 }
 // e18(동측 끝벽 L=19.27m, 전망타워 방향): 1층 적벽돌 + 양쪽 석재벽 + 중앙 세로 유리 슬릿
 {
  const e=k.edge(18),f=real.frame(e,k.y0),L=e.L/2
  real.wall(f,-L,-1.3,-.6,4.6,[],{skin:brick,inset:.28})
  real.wall(f,1.3,L,-.6,4.6,[],{skin:brick,inset:.28})
  real.wall(f,-L,-1.3,4.6,HA+.45,[],{skin:trav,inset:.28})
  real.wall(f,1.3,L,4.6,HA+.45,[],{skin:trav,inset:.28})
  real.curtain(f,-1.3,1.3,[[.1,4.6,0],...cw3],{o:-.32,pitch:1.3,floors:[0,4.6,8.7,12.8],frame:darkFrame})
  for(const y of [4.6,8.7,12.8,HA])real.bar(f,0,-.12,y,2.6,.2,.45,metal)
  real.bar(f,0,-.1,HA+.45,e.L+.2,.14,.5,copeCol)
 }

 // 8) 옥상: 5개 녹화 정원 구획 + 4개 금속 설비실(앞 2동·뒤 2단 2동) + 동측 적벽돌 옥탑 + 배기·덕트 설비
 const rbox=(j,s,d,y,w,h,l,c)=>{const e=k.edge(j),[x,z]=e.at(s,-d);part(x,k.y0+y,z,w,h,l,c,e.r)}
 // 8-a) 두 긴 날개동(e4 NE, e8 SW)의 앞·중간 녹화 지붕 및 앞·뒤 금속 설비실
 for(const j of [4,8]){
  // 앞 녹화 구획(d=7.2, len=11.4) + 중간 녹화 구획(d=33.8, len=18.2)
  for(const [d,len] of [[7.2,11.4],[33.8,18.2]]){
   rbox(j,0,d,H+.02,16.4,.08,len+1.2,0xbcb8ab) // 점검 통로 콘크리트 테두리
   for(const a of [-1,1]){
    rbox(j,a*3.95,d,H+.1,7.1,.16,len,0x7d8442)
    rbox(j,a*3.95,d,H+.26,6.8,.03,len-.4,0x898e4c)
    // 녹화 화단 연석
    rbox(j,a*7.65,d,H+.08,.22,.32,len+.44,0xcfcac0)
   }
   for(const a of [-1,1])rbox(j,0,d+a*(len/2+.12),H+.08,15.5,.32,.22,0xcfcac0)
   rbox(j,0,d,H+.1,.52,.14,len,0xc2beb3) // 중앙 점검 보행 띠
  }
  // 앞 금속 설비실(d=18.6, 13.4×9.4×2.75m, 은회색 리브 패널 + 흰 두겁 + 루버 그릴)
  {
   const d=18.6,pw=13.4,pl=9.4,ph=2.75
   rbox(j,0,d,H,pw,ph,pl,0xb6bcbe)
   rbox(j,0,d,H+ph,pw+.45,.22,pl+.45,0xe7e9e4)
   // 앞뒤 수평 리브와 측면 루버 환기창
   for(let y=.55;y<ph;y+=.55)rbox(j,0,d,H+y,pw+.06,.04,pl+.06,0x959ea1)
   for(const a of [-1,1])for(let i=-2;i<=2;i++){
    rbox(j,a*(pw/2+.04),d+i*1.45,H+.55,.08,1.55,1.12,0x4e595e)
    for(let t=0;t<5;t++)rbox(j,a*(pw/2+.1),d+i*1.45,H+.65+t*.28,.12,.06,1.14,0x9ca7a9)
   }
   // 지붕 소형 배기팬 2기
   for(const sx of [-3.2,3.2])rbox(j,sx,d,H+ph+.22,1.1,.45,1.1,0x90999c)
  }
  // 뒤 2단 계단형 금속 설비실(d=51.0, 1층 16.8×12.6×2.7m + 상부 11.4×8.6×1.55m)
  {
   const d=51.0
   rbox(j,0,d,H,16.8,2.7,12.6,0xb2b8ba)
   rbox(j,0,d,H+2.7,17.2,.22,13.0,0xe5e7e2)
   rbox(j,0,d+1.4,H+2.92,11.6,1.55,8.6,0xc2c7c8)
   rbox(j,0,d+1.4,H+4.47,12.0,.2,9.0,0xebede8)
   for(const a of [-1,1])for(let i=-2;i<=2;i++){
    rbox(j,a*8.45,d+i*1.85,H+.45,.09,1.75,1.35,0x4e5a5f)
    for(let t=0;t<5;t++)rbox(j,a*8.52,d+i*1.85,H+.55+t*.32,.13,.07,1.38,0xa5b0b2)
   }
   // 전면 흰 루버 도어 2짝(SE 사진에서 선명하게 보이는 흰 사각 패치)
   for(const sx of [-4.2,4.2])rbox(j,sx,d+6.34,H+.45,2.4,1.8,.08,0xe1e3dd)
  }
 }
 // 8-b) 중앙 후면 주동 옥상 녹화 정원(두 뒤 설비실 사이, e12 중심부 위)
 {
  rbox(12,0,8.2,H+.02,24.8,.08,13.8,0xbcb8ab)
  rbox(12,0,8.2,H+.1,23.6,.16,12.2,0x7d8442)
  rbox(12,0,8.2,H+.26,23.0,.03,11.6,0x8a8f4d)
  for(const a of [-1,1])rbox(12,0,8.2+a*6.2,H+.08,24.0,.32,.22,0xcfcac0)
  for(const a of [-1,1])rbox(12,a*11.9,8.2,H+.08,.22,.32,12.6,0xcfcac0)
 }
 // 8-c) 동측 4층 연결동 옥상 설비(냉각기·덕트) + 동측 회전 별동 적벽돌 옥탑(브이월드 NE/SE 대조)
 for(let i=0;i<3;i++){
  rbox(16,-5+i*4.2,5.5,HA+.04,2.2,1.05,1.5,0x9fa5a7)
  rbox(16,-5+i*4.2,5.5,HA+1.09,1.8,.08,1.1,0x555f63)
 }
 rbox(16,0,8.4,HA+.15,16,.48,.52,0xbec3c3) // 옥상 배관 덕트
 // 동측 회전 별동 적벽돌 옥탑(e0 서측 코어 위, 흰 지붕 캡 + 북서쪽 개방 노치)
 rbox(0,7.2,8.4,HA,12.8,3.6,13.6,redWall)
 rbox(0,7.2,8.4,HA+3.6,13.3,.24,14.1,0xe9ebe6)
 rbox(0,4.8,1.62,HA+.6,4.2,2.4,.12,0x5a3630) // 옥탑 북측 개구부 음영

 // =========================================================================
 // 9) 주변 지형지물·계단·옹벽·지하주차장 입구·주차장·중정·광장 조경(세부디테일)
 // =========================================================================
 const g12=gateFrame(...e12.at(0,0),e12.r) // u = SW→NE(s), v = SE 도로쪽(+o)
 const g16=gateFrame(...k.edge(16).at(0,0),k.edge(16).r)
 const g4=gateFrame(...k.edge(4).at(0,0),k.edge(4).r)
 const g8=gateFrame(...k.edge(8).at(0,0),k.edge(8).r)
 const g0=gateFrame(...k.edge(0).at(0,0),k.edge(0).r)

 // 잔디/자동생성 간섭 방지 포장 영역 등록
 const seTerracePoly=rectE12(-34,56,0,34)
 const courtPoly=rectE12(-13.5,14.2,-74.5,-16.0)
 const nwWalkPoly=rectE12(-33,36,-82,-73.5)
 land.paved.push((x,z)=>inside(seTerracePoly,x,z)||inside(courtPoly,x,z)||inside(nwWalkPoly,x,z))

 // 9-a) 남동쪽 화강석 대계단(로드뷰 29, 도로 69 정렬) — 실제로 걸어서 오르내리는 보행 플랫폼!
 // u ∈ [-3.9, +5.1](폭 9.0m, 중심 u=+0.6), v ∈ [14.2, 26.8](길이 12.6m, 14단, y=2.12m → 0.08m)
 const stU0=-3.9,stU1=5.1,stV0=14.2,stV1=26.8,yard=level(...at(.6,28.5)),stTop=k.y0+.06,stBot=yard+.08,stN=Math.round((stTop-stBot)/.155)
 const stPoly=[at(stU0,stV0),at(stU1,stV0),at(stU1,stV1),at(stU0,stV1)]
 const upDeckPoly=[at(-14,0),at(28,0),at(28,14.3),at(-14,14.3)]
 platforms.push((x,z)=>{
  const dx=x-e12.at(0,0)[0],dz=z-e12.at(0,0)[1]
  const u=dx*Math.cos(e12.r)-dz*Math.sin(e12.r)
  const v=(dx*Math.sin(e12.r)+dz*Math.cos(e12.r))*e12.sign
  if(u>=stU0&&u<=stU1&&v>=stV0&&v<=stV1){
   const step=Math.floor((v-stV0)/(stV1-stV0)*stN)
   return lerp(stTop,stBot,clamp((step+1)/stN,0,1))
  }
  if(u>=-5.6&&u<=6.8&&v>=-17.2&&v<=14.2)return k.y0+.06
 })

 land.extra.push(()=>{
  const trees=[]

  // 1) 남동쪽 상부 테라스(v=0..14.2) + 하부 통로 화강석 바닥(v=-16.8..0) & 도로변 하부 붉은 벽돌 광장(v=26.8..34.4)
  g12.apron({u:[-5.4,6.6],v:[-16.8,0.1],roads:[],side:'#9e9d97',tile:[.6,.6],draw:({c})=>{
   for(let x=-5.4;x<6.6;x+=.6)for(let y=-16.8;y<0.1;y+=.6){
    const h=Math.abs(Math.sin(x*13.7+y*7.3))
    c.fillStyle=h<.33?'#949590':h<.66?'#a7a7a1':'#b5b4ad'
    c.fillRect(x,y,.58,.58)
   }
   c.fillStyle='#727678';c.fillRect(-1.3,-16.8,3.8,16.9)
  }})
  g12.apron({u:[-14.5,31.5],v:[0,14.2],roads:[],side:'#a86452',tile:[.36,.18],draw:({c})=>{
   // 중앙 하부 통로 전면 화강석 광장 띠
   c.fillStyle='#b7b5ae';c.fillRect(-5.2,0,11.6,14.2)
   c.fillStyle='rgba(45,45,45,.15)'
   for(let x=-5.2;x<=6.4;x+=1.16)c.fillRect(x,0,.04,14.2)
   for(let y=0;y<=14.2;y+=1.18)c.fillRect(-5.2,y,11.6,.04)
   // 좌우 붉은 벽돌 마름모 점돌
   c.fillStyle='#cc9678'
   for(let x=-14;x<31;x+=3.0)for(let y=1;y<14;y+=3.0){
    if(x>-5.5&&x<6.6)continue
    c.fillRect(x,y,.34,.34)
   }
  }})
  // 차도가 굽은 만큼 광장 끝을 줄여 바깥 보도 앞에서 멈춘다(도로 실측 2026-12-30)
  const lane=D.roads[6][1],reach=u=>{let v=34.4;for(;v>27.4;v-=.1){const q=at(u,v);if(lane.every((a,i)=>!i||Math.hypot(...[0,1].map((_,m,__,c=closestPoint(...q,...lane[i-1],...a))=>c[m]-q[m]))>6.95))break}return v}
  for(let s=0;s<20;s++){const u0=-14.2+s*2.21,u1=u0+2.21;g12.apron({u:[u0,u1],v:[26.8,Math.min(reach(u0),reach(u1))],roads:[],side:'#ad6650',tile:[.36,.18],draw:({c})=>{
   c.fillStyle='#d29d7e'
   for(let x=-13.5;x<29.5;x+=3.2)for(let y=27.5;y<34;y+=3.2)c.fillRect(x,y,.38,.38)
  }})}
  // 대계단 구간의 잔디(turf) 제거 — 계단 디딤판 사이로 풀잎이 튀어나오지 않게 한다
  {
   const TNN=Math.sqrt(turf.length)
   for(let u=stU0-1.4;u<=stU1+1.4;u+=.35)for(let v=stV0-.5;v<=stV1+.5;v+=.35){
    const [tx,tz]=at(u,v),ti=Math.floor((tx/D.size+.5)*TNN),tj=Math.floor((tz/D.size+.5)*TNN)
    if(ti>=0&&tj>=0&&ti<TNN&&tj<TNN)turf[tj*TNN+ti]=0
   }
  }

  // 2) 남동쪽 화강석 대계단 14단 + 양측 낮은 자연석 막돌 석축(로드뷰 29 대조)
  const stW=stU1-stU0,stMid=(stU0+stU1)/2,tread=(stV1-stV0)/stN
  for(let i=0;i<stN;i++){
   const v=stV0+(i+.5)*tread,yTop=lerp(stTop,stBot,(i+1)/stN),yPrev=lerp(stTop,stBot,i/stN)
   const [x,z]=at(stMid,v),gy=Math.min(level(x,z)-.25,yTop-.35)
   // 짙은 화강석 디딤판 + 밝은 회색 챌면(로드뷰 29의 뚜렷한 가로 줄무늬 재현)
   part(x,gy,z,stW,yPrev-gy,tread+.06,0xbcbab2,e12.r)
   part(x,yPrev-.035,z,stW,.042,tread-.04,0x555b5d,e12.r)
   part(x,yPrev+.006,z,stW,.014,.055,0xdad8cf,e12.r)
  }
  // 계단 양측 낮은 자연석/막돌 석축 벽체(계단 경사에 맞춰 단정하게 마감)
  for(const side of [-1,1]){
   const su=side<0?stU0-.48:stU1+.48
   for(let i=0;i<11;i++){
    const v=stV0+i*1.15+.6,h=lerp(1.25,.28,i/10)
    const [rx,rz]=at(su,v)
    rubble(rx,rz,e12.r+Math.PI/2,1.2,h)
   }
  }
  // 대계단 왼쪽 아래 인천대 파란색 '자연과학대학·생명과학기술대학 5호관' 표지판(로드뷰 29에서 직접 판독!)
  {
   const [sx,sz]=at(stU0-4.2,stV1+.8),sy=level(sx,sz)
   const sc=surface(512,256)
   sc.fillStyle='#1f5299';sc.fillRect(0,0,512,256)
   sc.fillStyle='#ffffff';sc.font='600 28px "Apple SD Gothic Neo",sans-serif';sc.fillText('자연과학대학 · 생명과학기술대학',26,64,460)
   sc.font='500 18px sans-serif';sc.fillStyle='#c9dcf4';sc.fillText('College of Natural Sciences / Life Sciences',26,98,460)
   sc.font='800 108px sans-serif';sc.fillStyle='#f3a83b';sc.fillText('5',26,214)
   sc.font='700 50px "Apple SD Gothic Neo",sans-serif';sc.fillStyle='#ffffff';sc.fillText('호관',96,208)
   const face=new T.MeshStandardMaterial({map:texture(sc),roughness:.38}),edgeM=new T.MeshStandardMaterial({color:0x1b4682,roughness:.5})
   const signM=new T.Mesh(new T.BoxGeometry(2.45,1.22,.18),[edgeM,edgeM,edgeM,edgeM,face,face])
   signM.position.set(sx,sy+.78,sz);signM.rotation.y=e12.r;signM.castShadow=signM.receiveShadow=true;model.add(signM)
   part(sx,sy-.1,sz,2.6,.22,.46,0x9f9c93,e12.r)
  }
  // 계단 앞 튜브형 스테인리스 자전거 거치대 후프 5기
  for(let i=0;i<5;i++){
   const u=stU0-5.8+i*.95,v=stV1+3.2,y=level(...at(u,v))+.22
   for(const dv of [-.34,.34]){
    const [bx,bz]=at(u,v+dv)
    part(bx,y,bz,.045,.72,.045,0x949ea2,e12.r,pole)
   }
   const [ax,az]=at(u,v-.34),[bx,bz]=at(u,v+.34)
   beam([ax,y+.72,az],[bx,y+.72,bz],.048,0x949ea2)
  }

  // 3) 대계단 오른쪽(NE) 2단 건축 콘크리트 옹벽 + 계단식 녹지 언덕 + 우측 보조 계단(로드뷰 19·29·브이월드 back-mesh 대조)
  {
   // 1단 전면 옹벽(v=28.2, u=+5.6..+24.0, 높이 ~1.15m) + 줄눈 + 두겁
   const wallSeg=(a,b,h,rise=0)=>{
    const yBase=yard+rise
    const [x1,z1]=at(a[0],a[1]),[x2,z2]=at(b[0],b[1])
    const L=Math.hypot(x2-x1,z2-z1),r=-Math.atan2(z2-z1,x2-x1),mx=(x1+x2)/2,mz=(z1+z2)/2
    const low=Math.min(level(x1,z1),level(x2,z2),yBase)-.35
    part(mx,low,mz,L+.1,yBase+h-low,.34,0xd1cfc7,r)
    part(mx,yBase+h,mz,L+.18,.1,.44,0xdfddd5,r)
    // 수직 신축 줄눈(2.4m 간격)
    const n=Math.max(1,Math.floor(L/2.4))
    for(let i=1;i<n;i++){
     const t=i/n,jx=lerp(x1,x2,t),jz=lerp(z1,z2,t)
     part(jx,low,jz,.04,yBase+h-low,.37,0x999890,r)
    }
   }
   // 하단 콘크리트 옹벽(도로변 잔디턱 위)
   wallSeg([5.4,28.4],[25.2,26.4],1.18,0)
   wallSeg([25.2,26.4],[27.6,18.2],1.18,0)
   // 상단 콘크리트 옹벽(중턱 사다리꼴 화단 테두리)
   wallSeg([7.8,24.6],[22.8,23.2],1.02,1.12)
   wallSeg([22.8,23.2],[24.4,15.6],1.02,1.12)
   wallSeg([7.8,24.6],[6.4,15.2],1.02,1.12)
   // 사다리꼴 녹지 언덕 위 수목·관목·보행등(브이월드 back-mesh·로드뷰 19)
   for(const [tu,tv] of [[11.5,19.5],[16.8,18.2],[20.5,21.0],[13.8,26.2],[21.5,25.6],[-8.5,16.5],[-11.5,21.5]])trees.push(at(tu,tv))
   for(let u=8.5;u<=22.5;u+=1.1)bushes.push([...at(u,15.5),.72,1.02])
   for(let u=9.0;u<=21.0;u+=1.3)bushes.push([...at(u,23.8),.68,.98])
   for(let u=7.5;u<=19.5;u+=1.5)if(reach(u)>30.2)bushes.push([...at(u,29.5),.58,.92])
   // 보행등 3기(대계단 옆 + 테라스 양측)
   for(const [lu,lv] of [[6.2,24.8],[-5.8,12.5],[14.0,12.5]]){
    const [lx,lz]=at(lu,lv),ly=level(lx,lz)
    part(lx,ly,lz,.22,.45,.22,0x52585b,0,pole)
    part(lx,ly+.45,lz,.1,3.5,.1,0x676e71,0,pole)
    part(lx,ly+3.95,lz,.46,.22,.46,0xf2eee0,0,pole)
    part(lx,ly+4.17,lz,.54,.08,.54,0x495053,0,pole)
   }
   // 우측 보조 보행 계단(e14 계단탑 앞 테라스 ↔ 도로변 연결, u≈26.4)
   for(let i=0;i<10;i++){
    const v=15.0+i*1.12,h=lerp(k.y0-.05,yard+.18,i/9),[sx,sz]=at(26.2,v)
    part(sx,h-.24,sz,2.6,.24,1.15,i%2?0xb8b6ae:0xc4c2ba,e12.r)
   }
  }

  // 4) 동측 유리 연결동(e16) 앞 지하주차장 진입 경사로 & 반투명 청록색 아치 캐노피(로드뷰 50·브이월드 back-mesh 대조!)
  {
   const ru=-.6,rv0=9.4,rv1=25.6,rw=8.8,rLen=rv1-rv0,rMid=(rv0+rv1)/2
   const [cx,cz]=k.edge(16).at(ru,rMid),r=k.edge(16).r,g0=level(...k.edge(16).at(ru,rv1+1))
   // 램프 내부 아스팔트 바닥(잔디 제거 + 황색 중앙선) 및 터널 어두운 개구부
   g16.apron({u:[ru-rw/2,ru+rw/2],v:[rv0,rv1+.8],roads:[],side:'#4d5053',tile:[4,4],draw:p=>{
    p.line([ru,rv0],[ru,rv1],'#e0b22f',.16)
    p.line([ru-rw/2+.3,rv0],[ru-rw/2+.3,rv1],'#efeee6',.12)
    p.line([ru+rw/2-.3,rv0],[ru+rw/2-.3,rv1],'#efeee6',.12)
   }})
   // 터널 입구 어두운 개구부(지하 진입 암부)
   const [botX,botZ]=k.edge(16).at(ru,rv0)
   part(botX,g0-.5,botZ,rw-.4,4.2,2.2,0x16191b,r)
   // 양측 경사 콘크리트 옹벽(로드뷰 50 확인)
   for(const side of [-1,1]){
    const [sx,sz]=k.edge(16).at(ru+side*(rw/2+.22),rMid)
    part(sx,g0-.4,sz,.48,2.55,rLen+.6,0xc5c4bc,r)
    part(sx,g0+2.15,sz,.58,.12,rLen+.7,0xd8d7cf,r)
    // 아치 지지 강재 기둥(5쌍)
    for(let i=0;i<=5;i++){
     const [px,pz]=k.edge(16).at(ru+side*(rw/2+.1),lerp(rv0,rv1,i/5))
     part(px,g0+2.1,pz,.14,1.55,.14,0x5a6566,r)
    }
   }
   // 반투명 청록색 폴리카보네이트 아치 캐노피 + 강재 아치 리브(동일 매개변수 곡면으로 정밀 일치)
   const R=rw*.62,rArcY0=g0+3.65-R*Math.cos(Math.PI*.32)+1.15
   const rPt=(a,v)=>{const [x,z]=k.edge(16).at(ru+Math.sin(a)*R,v);return [x,rArcY0+Math.cos(a)*R,z]}
   {
    const rv=[],segN=14
    for(let seg=0;seg<segN;seg++){
     const a0=lerp(-Math.PI*.32,Math.PI*.32,seg/segN),a1=lerp(-Math.PI*.32,Math.PI*.32,(seg+1)/segN)
     const A=rPt(a0,rv0-.5),B=rPt(a0,rv1+.5),C=rPt(a1,rv1+.5),D0=rPt(a1,rv0-.5)
     rv.push(...A,...B,...C,...A,...C,...D0)
    }
    const gR=new T.BufferGeometry();gR.setAttribute('position',new T.Float32BufferAttribute(rv,3));gR.computeVertexNormals()
    const arcMesh=new T.Mesh(gR,new T.MeshStandardMaterial({color:0x368875,transparent:true,opacity:.78,side:T.DoubleSide,roughness:.26,metalness:.12}))
    arcMesh.castShadow=true;model.add(arcMesh)
   }
   for(let i=0;i<=6;i++){
    const v=lerp(rv0-.4,rv1+.4,i/6)
    for(let seg=0;seg<10;seg++){
     const a0=lerp(-Math.PI*.32,Math.PI*.32,seg/10),a1=lerp(-Math.PI*.32,Math.PI*.32,(seg+1)/10)
     beam(rPt(a0,v),rPt(a1,v),.07,0x4d5a5b)
    }
   }
   // 진입구 상단 노란 '지하주차장' 안내 띠(로드뷰 50) & 우측 파란 'P' 주차 표지 기둥(g16.y0 보정)
   const [gx,gz]=k.edge(16).at(ru,rv1+.52)
   part(gx,g0+3.42,gz,rw-.8,.54,.12,0xd8c636,r)
   g16.label(ru,rv1+.6,g0+3.69-g16.y0,rw-1.8,.42,'지하주차장',{mode:'channel',color:'#20262a',mainPx:150,depth:.015,noShadow:true})
   const [px,pz]=k.edge(16).at(ru+rw/2+1.2,rv1+2.2),py=level(px,pz)
   part(px,py,pz,.48,2.25,.22,0x1d4f91,r)
   g16.label(ru+rw/2+1.2,rv1+2.33,py+1.72-g16.y0,.36,.52,'P',{mode:'channel',color:'#f4f6f8',mainPx:210,depth:.015,noShadow:true})
   // 램프 좌우 녹지 수목
   for(const [u,v] of [[-7.2,16],[-7.5,23],[7.4,15],[8.5,22],[11.5,14]])trees.push(k.edge(16).at(u,v))
  }

  // 5) 남서쪽 후면 12면 주차장(로드뷰·브이월드 back/top 대조, road 251 중심 u=-22.0, 좌우 각 6면 + 전면 장애인 구획 각 1면 + 바퀴 멈춤턱 + 횡단보도 + 자전거 쉘터)
  {
   g12.apron({u:[-31.2,-12.8],v:[11.5,36.2],roads:[],side:'#626466',tile:[18,24],draw:({c})=>{
    // 좌측 6면(u=-30.4..-25.2), 우측 6면(u=-18.8..-13.6), v=14.2..30.1(피치 2.65m)
    const pitch=2.65
    for(let i=0;i<6;i++){
     const v=14.2+i*pitch,isDis=i===5 // 도로쪽 첫 면은 장애인 주차구역
     for(const [a,b] of [[-30.4,-25.2],[-18.8,-13.6]]){
      if(isDis){
       c.fillStyle='#356c96';c.fillRect(a,v,b-a,pitch)
       c.fillStyle='#f4f4f0';c.font='1.7px sans-serif';c.textAlign='center';c.fillText('♿︎',(a+b)/2,v+1.85)
      }
      c.strokeStyle='#efeee6';c.lineWidth=.12;c.strokeRect(a,v,b-a,pitch)
     }
    }
   }})
   // 12개 주차면 바퀴 멈춤턱(주차 블록)
   for(let i=0;i<6;i++){
    const v=14.2+(i+.5)*2.65
    for(const u of [-29.5,-14.5]){
     for(const dv of [-.55,.55]){
      const [bx,bz]=at(u,v+dv),by=level(bx,bz)+.23
      part(bx,by,bz,.16,.12,.52,0x3a3b38,e12.r)
      part(bx,by+.12,bz,.165,.014,.24,0xdfb03a,e12.r)
     }
    }
   }
   // 주차장 오른쪽 경계 파란 'P' 표지판 및 관목 띠
   const [px,pz]=at(-12.2,30.5);part(px,level(px,pz),pz,.42,2.1,.2,0x1d4f91,e12.r)
   for(let v=12.5;v<31;v+=1.05)bushes.push([...at(-11.8,v),.78,1.02])
   // 남서쪽 자전거 보관대 쉘터(학산도서관 쪽 경계, 브이월드 SE-mesh 확인)
   {
    const [sx,sz]=at(-35.2,24.5),sy=level(sx,sz),r=e12.r
    part(sx,sy,sz,2.4,.12,6.8,0x9e9d97,r)
    for(const dv of [-3.0,0,3.0]){
     const [px,pz]=at(-36.1,24.5+dv)
     part(px,sy+.1,pz,.1,2.25,.1,0x575f63,r)
    }
    part(sx,sy+2.35,sz,2.6,.14,7.0,0x6e787b,r)
   }
  }

  // 6) 중앙 중정 조경(e5·e6·e7 사이): 중앙 벽돌 보행로(도로 314) + 양측 화강석 화단 + 울창한 수목 + 벤치 + 정원등
  {
   g12.apron({u:[-12.6,13.2],v:[-73.6,-16.8],roads:[],side:'#a55e4d',tile:[.36,.18],draw:({c})=>{
    // 중앙 보행로 양측 화강석 띠
    c.fillStyle='#c4c1b8';c.fillRect(-1.8,-73.6,4.8,56.8)
    c.fillStyle='#9e5b4b';c.fillRect(-1.3,-73.6,3.8,56.8)
    // 횡단 화강석 띠(6m 간격)
    c.fillStyle='#c4c1b8'
    for(let v=-70;v<=-20;v+=8)c.fillRect(-12.6,v,25.8,.55)
    // 양측 직사각 녹지 화단 바닥(연결복도 뒤편 v=-54..-22)
    for(const [a,b] of [[-11.2,-2.8],[4.0,11.8]]){
     c.fillStyle='#b8b2a6';c.fillRect(a-.25,-54.25,b-a+.5,31.5)
     c.fillStyle='#677d40';c.fillRect(a,-54,b-a,31)
    }
   }})
   // 중정 화단 경계석·관목·수목·벤치·정원등
   for(const [a,b] of [[-11.2,-2.8],[4.0,11.8]]){
    const cu=(a+b)/2,cw=b-a
    for(const v of [-54,-23])g12.put(cu,v,0,cw+.4,.3,.24,0xb8b3a8)
    for(const u of [a,b])g12.put(u,-38.5,0,.24,.3,31.2,0xb8b3a8)
    for(let v=-52.8;v<=-24;v+=1.25){
     bushes.push([...at(a+.65,v),.82,1.08])
     bushes.push([...at(b-.65,v),.82,1.08])
    }
    for(const v of [-49,-40,-31,-26])trees.push(at(cu,v))
   }
   // 중정 벤치 4개 & 낮은 정원등 4기
   for(const v of [-46,-32]){
    bench(...at(-2.3,v),e12.r-Math.PI/2)
    bench(...at(3.5,v),e12.r+Math.PI/2)
   }
   for(const [lu,lv] of [[-2.4,-56],[3.6,-56],[-2.4,-21],[3.6,-21]]){
    const [lx,lz]=at(lu,lv),ly=level(lx,lz)
    part(lx,ly,lz,.18,1.15,.18,0x495054,0,pole)
    part(lx,ly+1.05,lz,.22,.22,.22,0xf4eedc,0,pole)
   }
  }

  // 7) 북서쪽 중앙광장 접면(화강석 보행 띠 + NE 끝동 앞 화단·표지판 + 북동쪽 광장 '∞' 흰돌 모자이크 + 별동 앞 정원)
  {
   // 건물 북서 전면 화강석 보행 띠(e4~중정~e8, 중앙광장 mall 붉은 바닥과 겹치지 않게 경계 정렬)
   // 광장 벽돌은 u=37.2에서 끝난다. 같은 높이로 겹치면 경계가 톱니처럼 보여 광장 좌표로 그 바깥에만 깐다.
   const rim=gateFrame(165,-134,-.6556)
   for(const [a,b,w] of [[-17.5,3,39.2],[3,28.8,38.7],[28.8,48.5,39.2]])rim.apron({u:[37.2,w],v:[a,b],roads:[],side:'#bab8b1',tile:[.6,.6],draw:({c})=>{
    c.fillStyle='rgba(55,55,55,.12)'
    for(let v=a;v<b;v+=1.2)c.fillRect(37.2,v,w-37.2,.04)
   }})
   // NE 끝동(e4) 정면 화단(중앙광장 mall 화단과 겹치지 않는 NE 영역, 브이월드 front-mesh 대조)
   g4.put(2.6,6.8,0,12.4,.32,3.4,0xb7b1a5)
   g4.put(2.6,6.8,.32,12.0,.06,3.0,0x677c40)
   for(let i=-5;i<=5;i++)for(const a of [-.95,.95])bushes.push([...k.edge(4).at(2.6+i*1.05,6.8+a),.82,1.02])
   for(const s of [-1.2,2.8,6.5])trees.push(k.edge(4).at(s,6.8))
   // 화단 앞 흰 가로 안내판(브이월드 front-mesh 확인)
   g4.put(4.2,8.8,0,2.2,.95,.18,0xdad9d3)

   // 북동쪽 광장 붉은 벽돌 마당 + 상징적인 흰 돌 '∞'(8자) 분절 모자이크(브이월드 top/front/NE-mesh 대조!)
   g12.apron({u:[33.5,58.0],v:[-76.0,-44.0],roads:[],side:'#a55e4e',tile:[.36,.18],draw:({c})=>{
    c.fillStyle='#c9937a'
    for(let x=34.5;x<57.5;x+=3.2)for(let y=-75;y<-45;y+=3.2)c.fillRect(x,y,.36,.36)
    // 흰 사각 판석을 이어 붙인 8자(∞) 바닥 모자이크(u≈44.5, v≈-61 중심)
    c.fillStyle='#dfddd5'
    for(let i=0;i<44;i++){
     const t=i/44*Math.PI*2,denom=1+Math.sin(t)**2
     const mx=44.5+5.8*Math.cos(t)/denom,my=-61.0+4.6*Math.sin(t)*Math.cos(t)/denom
     const t2=(i+.5)/44*Math.PI*2,d2=1+Math.sin(t2)**2
     const dx=5.8*Math.cos(t2)/d2-5.8*Math.cos(t)/denom,dy=4.6*Math.sin(t2)*Math.cos(t2)/d2-4.6*Math.sin(t)*Math.cos(t)/denom
     c.save();c.translate(mx,my);c.rotate(Math.atan2(dy,dx));c.fillRect(-.28,-.36,.56,.72);c.restore()
    }
   }})
   // NE 담쟁이 벽(e3)과 동측 별동(e2·e0) 사이 포켓 정원(수목·관목·곡선 보행로)
   for(const [u,v] of [[36.5,-55],[37.5,-44],[36.0,-32],[42.5,-24],[49.5,-28],[55.0,-34],[62.0,-30],[69.0,-24],[75.0,-15]])trees.push(at(u,v))
   for(let v=-56;v<=-22;v+=1.6)bushes.push([...at(34.8,v),.95,1.25])
   for(let u=36;u<=58;u+=1.8)bushes.push([...at(u,-18.8),.88,1.15])
   // 동측 별동(e0) 북측 잔디 화단
   for(let s=-12;s<=4;s+=2.2)bushes.push([...k.edge(0).at(s,2.6),.78,1.05])
  }

  // 8) 남서쪽(학산도서관 사이 통로) 보조 화단(도서관 측 수목과 간섭 없게 벽 가까이 배치)
  for(let v=-60;v<=-12;v+=12)bushes.push([...at(-33.4,v),.85,1.1])

  plantTrees(trees)
 })
}
// 6 학산도서관. 브이월드 29번과 학교 캠퍼스맵, 카카오 로드뷰 29 대조.
// s는 북서쪽 정면에서 오른쪽, d는 도로 쪽 깊이. 패널 간격과 높이는 사진 비례 추정.
designs[29]=k=>{
 const edge=k.edge(0),F=real.frame(edge,k.y0),// 깊이 눈금: 앞동 0~65를 61로, 잇는 동을 67.7까지, 뒷동 104를 89.7까지 줄인다(항공사진과 공공 건물 윤곽, 2026-12-30)
 m=d=>d<=36?d:d<=65?36+(d-36)*25/29:d<=76?61+(d-65)*6.7/11:d<=104?67.7+(d-76)*22/28:d-14.3
 const at=(s,d)=>edge.at(s,-m(d))
 const rect=(a,b,c,d)=>k.rect(0,a,b,-m(c),-m(d))
 const steel=0xa8afb3,light=0xd3d7d9,frame=0x526468,brick=masonry('ashlar',0xa36b5c)
 const front=rect(-29.6,29.6,0,65),back=rect(-32,32,76,104)
 const glass=(f,a,b,lo,hi,pitch=1.4)=>real.curtain(f,a,b,[[lo,hi-.73,2],[hi-.73,hi,1,.64]],{floors:[lo],pitch,frame,deep:.16,shade:.82})
 // 별동 사이의 채광 지붕과 중앙 개구부. 개구부 바닥은 낮은 층까지 내린다.
 const court=rect(-7.3,7.3,21,36)
 k.mass(front,12.6,23.3,{all:null,hole:'teal/cw/4'},{holes:[court],autoRoof:false,cope:null,soffit:0x606365,roof:0xe0e1dd})
 k.mass(back,10.9,20.2,{all:null},{autoRoof:false,cope:null,soffit:0x67696b,roof:0xc6b699})
 real.plate(court,k.y0+12.25,.35,plain(0x9ba9aa,.63,.15))
 for(let j=0;j<4;j++){
  const e=k.edge(j,court),f=real.frame(e,k.y0)
  real.bar(f,0,.05,23.3,e.L+.3,.95,.25,steel)
  real.bar(f,0,.05,24.25,e.L+.45,.09,.4,light)
 }
 // 은색 세로 외장 뒤로 창을 물린다. 지붕 위까지 선 외장 사이로 하늘이 보인다.
 // 뒷동 남서면 창 틈의 중심(앞쪽 모서리에서 잰 m). 2026-08 남쪽 도로 사진의 비례로 쟀다
 const slotsSW=[5.2,9,13,15.6,17.2,19.4,22,23.7,26.3].map(v=>v*22/28)
 function screen(poly,j,lo,hi,openTop,slots){
  const e=k.edge(j,poly),f=real.frame(e,k.y0),L=e.L/2,h=(hi-lo)/2
  const n=Math.round(e.L/2.68),pitch=e.L/n
  const rows=[]
  for(const y of [lo,lo+h])rows.push([y,y+.85,1,.65],[y+.85,y+h-1,2],[y+h-1,y+h,1,.75])
  real.curtain(f,-L,L,rows,{o:-.25,pitch:pitch/2,frame:0x52616a,wide:.064,deep:.16,floors:[lo,lo+h]})
  if(slots){
   let from=-L
   for(const c of [...slots,e.L+.47]){
    const to=c-L-.47,w=to-from,s=(from+to)/2;if(w>.05){real.bar(f,s,-.105,lo,w,hi+openTop-lo,.38,0xc3c6c6);for(let y=lo+1.45;y<hi+openTop;y+=1.45)real.bar(f,s,.09,y,w,.024,.018,0x80898c);for(let x=from+1.3;x<to-.4;x+=1.3)real.bar(f,x,.09,lo,.024,hi+openTop-lo,.018,0x80898c)}
    from=to+.94
   }
  }else for(let i=0;i<n;i++){
   const s=-L+(i+.5)*pitch,w=pitch*[.54,.33,.47,.27,.41,.64,.31][(i+j*3)%7]
   const high=hi+openTop
   real.bar(f,s,-.105,lo,w,high-lo,.38,i%3?0xbcc2c6:0xc9cbca)
   for(let y=lo+1.45;y<high;y+=1.45)real.bar(f,s,.09,y,w,.024,.018,0x80898c)
   real.bar(f,s+w/2,.05,lo,.034,high-lo,.14,0x858e94)
  }
  for(const a of [-1,1])real.bar(f,a*(L-.45),-.08,lo,.92,hi+openTop-lo,.39,steel)
  real.bar(f,0,-.12,lo,e.L,.14,.5,steel)
  real.bar(f,0,-.12,hi+openTop,e.L+.25,.19,.56,light)
  real.bar(f,0,-.28,hi,e.L,.29,.62,steel)
 }
 for(let j=0;j<4;j++){
  screen(front,j,12.6,23.3,3.1)
  if(j!==0)screen(back,j,10.9,20.2,2.6,j===1?slotsSW:null)
 }
 // 양측 붉은 벽, 매입창과 허리층 유리 띠
 for(const side of [-1,1]){
  const wall=rect(-28,28,6,99)
  const e=k.edge(side<0?3:1,wall),f=real.frame(e,k.y0),L=e.L/2,holes=[]
  for(let i=0;2.7+5.37*i<e.L-1.2;i++){
   const s=-L+2.7+5.37*i
   if(i%4===1)holes.push([s-.62,s+.62,1.35,6.72,[3.92,5.97]])
   else for(const y of [1.08,4.67])holes.push([s-.78,s+.78,y,y+2.26,[y+1.64]])
  }
  real.wall(f,-L,L,-1,7.9,holes,{skin:brick,inset:.28,floor:3.85})
  real.bar(f,0,-.08,7.88,e.L,.19,.56,0xb6b6b0)
  const recess=real.frame({...e,at:(s,o)=>e.at(s,o-2.45)},k.y0)
  glass(recess,-L,L,8,10.9)
  glass(recess,side>0?-L:L-55,side>0?-L+55:L,10.9,12.6)
  real.soft(recess,-L,L,10.8,8.05,.04,.47)
 }
 real.plate(rect(-28,28,6,99),k.y0+7.78,.22,plain(0xb6b7b1,.83,0))
 k.mass(rect(-22,22,65,76),8,20.8,'teal/cw/4.2',{autoRoof:false,cope:light,roof:0xcacfd1})
 for(let i=-4;i<=4;i++){
  real.bar(F,i*4.65,-m(70.5),20.8,1.54,.18,5.4,steel)
  real.bar(F,i*4.65,-m(70.5),20.98,1.28,.06,5.1,0x425463)
 }
 // 학교 사진의 유리 로비, 가로 차양, 수직 청회색 코어와 양쪽 붉은 돌출 벽
 function lobby(f,rear){
  const a=rear?-13:-16,b=rear?14:15,H=rear?10.9:12.6
  real.curtain(f,a,b,[[0,3.4,2],[3.4,4.1,1,.56],[4.1,7.55,2],[7.55,8,1,.61],[8,H,2]],{pitch:1.28,floors:[0,4.1,8],frame,shade:.9})
  for(let y=7.82;y<H;y+=.49)real.bar(f,(a+b)/2,.31,y,b-a+.15,.105,.68,steel)
  for(const side of [-1,1]){
   const left=side<0,l=left?(rear?-31:-28):b,r=left?a:(rear?31:28)
   if(rear&&left)continue
   const holes=left?[[l+1.7,l+3.1,1.2,5.17,[3.8]],[l+4,l+5.2,4,6.5]]:[[l+2.7,r-2,3.9,6.8,[6.15]]]
   real.wall(f,l,r,-.83,7.92,holes,{o:1.25,skin:brick,inset:.35})
   real.bar(f,(l+r)/2,.7,7.92,r-l,.17,1.5,light)
   for(const x of [l,r])real.bar(f,x,.45,-.25,.15,8.17,1.42,0xa36b5c)
   // 양쪽 상부 유리는 붉은 벽보다 물러나고 모서리에는 기둥만 남는다.
   const inset=real.frame({...f,at:(x,o)=>f.at(x,o-4.1)},k.y0)
   const end=left?-25.55:25.55,corner=left?r:l
   glass(inset,Math.min(corner,end),Math.max(corner,end),8,H)
   const flank=real.span(f.at(corner,0),f.at(corner,-4.1),f.at(0,-1),k.y0)
   glass(flank,-2.05,2.05,8,H)
   real.bar(f,(l+r)/2,-2.46,7.86,r-l,.15,5.04,steel)
   real.soft(inset,Math.min(corner,end),Math.max(corner,end),H,8.1,.1,.49)
   if(!left)for(let s=l+3.7;s<r-2;s+=1.21)real.bar(f,s,1.04,3.9,.06,2.9,.1,frame)
  }
  const core=rear?b-4.87:a
  for(let i=0;i<6;i++)real.bar(f,core+.35+i*.81,.46,0,.78,7.55,.96,i%2?0x596b85:0x72849f)
  if(rear)for(let i=0;i<23;i++)real.bar(f,a+1.86,.26,.15+i*.33,3.71,.155,.43,steel)
  real.soft(f,a,b,H,H-3,.085,.55)
 }
 lobby(F,false)
 lobby(real.span(at(31,102.5),at(-31,102.5),at(0,90),k.y0),true)
 // 1층 전면 유리문과 캐노피. 길 44의 축을 유지한다.
 k.door(0,-3,.16,{w:6.2,h:3.13,canopy:2.65,pairs:2,known:true,path:5,trim:frame})
 for(const a of [-1,1]){
  real.bar(F,25.55*a,-4.93,8,.32,4.6,2.05,frame)
  const [x,z]=at(30.5*a,100.3)
  if(a<0)real.column(x,z,k.y0-.31,11.21,.46)
 }
 for(const s of [-28.5,28.5]){
  const [x,z]=at(s,1.55);real.column(x,z,k.y0-.26,12.86,.46)
  for(let d=4;d<63;d+=6)real.bar(F,s,-d,12.52,.41,.08,.41,0xf2ede2)
 }
 k.sign(0,26.8,.22,22.1,'6',1.95,'#f5f5ed')
 k.sign(2,-30,.86,19.2,'6',1.65,'#f5f5ed',back)
 // 상부 양측 옥탑과 후면의 세 태양광 배열
 for(const side of [-1,1]){
  const s=side*23.3
  real.bar(F,s,-33,23.31,8.5,3.43,26,0x9fa4a6)
  real.bar(F,s,-33,26.74,8.8,.18,26.3,light)
  for(let i=0;i<4;i++){
   real.bar(F,s-side*4.92,-24-i*5.5,23.32,1.4,1.22,2.22,steel)
   real.bar(F,s-side*4.92,-24-i*5.5,24.54,1.08,.06,1.91,frame)
  }
 }
 real.bar(F,-25,-m(83.5),20.21,11.6,2.9,10.4,0xb6bab7)
 real.bar(F,-25,-m(83.5),23.11,12,.18,10.7,0xd7d1c0)
 for(const s of [-11,0,11]){
  for(const x of [-3.7,3.7])real.bar(F,s+x,-m(93),20.2,.1,.91,3.88,steel)
  for(let i=-4;i<=4;i++)for(let j=0;j<3;j++){
   real.bar(F,s+i,-m(93)+1.7-j*1.65,21.1-j*.08,.99,.12,1.64,0x355975)
  }
 }
 // 측면에서 돌출되는 붉은 저층 날개를 닫고 보행로에서 보이는 모서리까지 이어 준다.
 // 뒤 남서 모서리: 흰 원기둥 위에 뜬 붉은 덩어리와 안으로 물러난 1층 유리(2026-08 남쪽 도로 사진)
 {
  const lo=3.05,hi=10.92,sw=real.span(at(31,76.4),at(31,100.3),at(20,90),k.y0),se=real.span(at(31,100.3),at(13,100.3),at(20,90),k.y0),L=(m(100.3)-m(76.4))/2
  real.wall(sw,-L,L,lo,hi,[[10.4-L,15.4-L,4.7,8.7,[6,7.6]],[3-L,3.7-L,4.9,8.2,[]]],{skin:brick,inset:.3});real.bar(sw,11.4-L,.02,4.7,1.7,4,.1,0xdfe5e2)
  real.wall(se,-9,9,lo,hi,[],{skin:brick});real.plate(rect(13,31,76.4,100.3),k.y0+lo-.12,.14,plain(0xd9dad6,.8,0))
  const g=real.span(at(28.3,76),at(28.3,96.5),at(20,90),k.y0),h=real.span(at(28.3,96.5),at(13,96.5),at(20,90),k.y0)
  for(const q of [g,h]){const M=q===g?(m(96.5)-m(76))/2:7.65;real.curtain(q,-M,M,[[-.3,2.95,0,.45]],{pitch:1.5,frame:0x4a5458,floors:[0]});real.soft(q,-M,M,2.95,.6,.05,.5)}
  for(const [u,d] of [[30.2,99],[30.2,86.6],[30.2,77.4],[21.5,99]]){const [x,z]=at(u,d);real.column(x,z,k.y0-.4,lo+.4,.5);(k.posts??=[]).push([x,z,.7])}
 }
 for(const a of [-1,1]){
  real.bar(F,27.85*a,-2.8,-.45,.3,8.38,6.5,0xa36b5c)
  if(a<0)real.bar(F,31*a,-m(98),-.45,.3,8.4,9,0xa36b5c)
  if(a<0)real.bar(F,29.5*a,-m(98)+4.4,-.45,3,8.4,.3,0xa36b5c)
  if(a<0)real.bar(F,29.5*a,-m(98),7.92,3.24,.14,9.1,light)
  real.bar(F,25.55*a,-m(99),7.9,.26,3,1.9,frame)
 }
 real.bar(F,0,-m(76.2),10.91,64,9.28,.4,steel)
 // 건물 뒤 보도와 앞마당은 차도 6과 두 옆길을 남겨 놓는다.
 const garden=gateFrame(...at(0,0),edge.r)
 const rearPaving=rect(-32,32,104,116)
 const rectFront=rect(-32,32,-22,0)
 land.paved.push((x,z)=>inside(rearPaving,x,z)||inside(rectFront,x,z))
 land.extra.push(()=>{
  garden.apron({u:[-32,32],v:[-101.7,-89.7],roads:[],side:'#b4b1aa',tile:[.6,.6],draw:p=>{
   p.fill(-8,12,-101.7,-89.7,'#888652')
   for(let i=-8;i<12;i+=.5)p.fill(i,i+.035,-101.7,-89.7,'#7c8152')
   for(const a of [-30,24])p.fill(a,a+5,-99.7,-90.7,'#687a42')
  }})
  garden.apron({u:[-30,30],v:[0,1.1],roads:[],side:'#b6b4ae',tile:[.6,.6]})
  const trees=[]
  for(const a of [-27.6,25]){
   for(const d of [106.8,112.4])trees.push(at(a,d))
   for(let i=0;i<10;i++)bushes.push([...at(a+1.3,105.4+i*.9),.92,1.2])
  }
  for(const side of [-1,1]){
   for(const d of [15,31,46,59,83]){
    const s=side<0?-32:35.3
    trees.push(at(s,d))
    for(let i=-3;i<=3;i++)bushes.push([...at(s,d+i*.8),.69,.98])
   }
  }
  plantTrees(trees)
 })
}
// 7 정보기술대학: 옥상 액자형 석재 탑 네 개 사이의 가로 유리 띠
designs[20]=k=>{
 // 변 2의 끝점(북쪽 모서리)에서 u는 남동쪽, v는 남서쪽. 두 날개(v 0~21, 40.7~61.6)와 잇는 동(u 53.8~65.7), 남동 끝 두 탑
 const [ox,oz]=k.p[3],[ax,az]=k.p[2],len=Math.hypot(ax-ox,az-oz),cu=(ax-ox)/len,su=(az-oz)/len
 const at=(u,v)=>[ox+u*cu-v*su,oz+u*su+v*cu],box=(a,b,c,d)=>[at(a,c),at(b,c),at(b,d),at(a,d)],turn=-Math.atan2(su,cu)
 const side=(a,b,q)=>{const f=real.span(at(...a),at(...b),at(...q),k.y0);return {f,L:f.L/2}}
 const tan=masonry('ashlar',0xaa9a86),red=masonry('ashlar',0xa36b5c),band=0xd9d5ca,steel=0x59646a,alu=0xaeb6b8,clad=plain(0x8c9294,.5,.35)
 const T1=4.8,FL=4.7,H=T1+FL*4,P=H+.6,floors=[0,1,2,3].map(i=>T1+i*FL),low=-1.6,roof=0xbcb29c
 const mass=(b,lo,hi,c=roof,soffit=0x77736b)=>k.mass(b,lo,hi,{all:null},{autoRoof:false,cope:null,roof:c,soffit})
 // 돌벽에 층마다 흰 띠, 창에는 밝은 알루미늄 테두리
 const facade=(a,b,q,{wins=[],w=1.9,from=low,to=P,skin=tan,base=false,belts=true,joints=[],up}={})=>{
  const {f,L}=side(a,b,q),holes=[],ground=[]
  for(const c of wins){for(const y of floors)if(y>=from-.1&&!(up&&y<floors[2]))holes.push([c-L-w/2,c-L+w/2,y+1.05,y+3.2,[y+2.5]]);if(base)ground.push([c-L-w/2,c-L+w/2,1.55,3.45,[2.85]])}
  if(base){real.wall(f,-L,L,low,T1,ground,{skin:red,depth:.4,inset:.22});real.wall(f,-L,L,T1,to,holes,{skin,depth:.4,inset:.22})
   for(const [x0,x1] of ground)real.bar(f,(x0+x1)/2,.03,-.2,.55,.4,.08,0x6d7374)}
  else real.wall(f,-L,L,from,to,holes,{skin,depth:.4,inset:.22})
  for(const [x0,x1,y0,y1] of [...holes,...ground]){for(const x of [x0,x1,(x0+x1)/2])real.bar(f,x,x===x0||x===x1?.02:-.16,y0,.09,y1-y0,.12,alu);for(const y of [y0,y1])real.bar(f,(x0+x1)/2,.02,y-.045,x1-x0+.16,.09,.14,alu)}
  if(belts)for(const y of floors)if(y>from+.2&&y<to)real.bar(f,0,.03,y-.08,L*2,.16,.12,band)
  for(const s of joints)real.bar(f,s-L,.06,low,.13,P-low,.13,0x9c9c97)
  real.bar(f,0,-.1,to,L*2+.1,.14,.5,band)
  return {f,L}
 }
 const glassRows=(ys,end)=>ys.flatMap((y,i)=>{const t=ys[i+1]??end;return [[y,y+.95,1,.8],[y+.95,y+3,0],[y+3,t,2,.95]]})
 // 북동(v=0)과 남서(v=61.6) 날개는 서로 거울 모양이다
 for(const [out,inn,b0] of [[0,21,1],[61.6,40.7,-1]]){
  const V=t=>out+b0*t,mid=V(10),end=65.7
  // 덩어리: 필로티 위 머리(u 0~11.5), 유리 상자, 몸통
  mass(box(0,11.5,Math.min(V(0),V(10.6)),Math.max(V(0),V(10.6))),T1,H)
  mass(box(0,12.6,Math.min(V(10.6),V(20.9)),Math.max(V(10.6),V(20.9))),T1,floors[3],0xb9b4a6)
  mass(box(11.5,19.6,Math.min(V(2.6),V(18.6)),Math.max(V(2.6),V(18.6))),0,H)
  mass(box(19.6,end,Math.min(V(0),V(20.9)),Math.max(V(0),V(20.9))),0,H)
  // 바깥 긴 면
  facade([0,V(0)],[11.5,V(0)],[6,mid],{wins:[3.4,8.3],from:T1-.7,up:true})
  facade([23.4,V(0)],[56.8,V(0)],[40,mid],{wins:[4,8.8,13.6,18.4,23.2,28],base:true,joints:[16]})
  // 붉은 세로 벽: 좁은 쌍창
  {
   const a=side([56.8,V(0)],[end,V(0)],[60,mid]),holes=[];for(const y of [.4,...floors])for(const s of [-2,1.6])holes.push([s-.55,s+.55,y+1,y+3.2,[y+2.5]])
   real.wall(a.f,-a.L,a.L,low,P,holes,{skin:red,depth:.4,inset:.22});for(const s of [-a.L,a.L])real.bar(a.f,s,.06,low,.16,P-low,.14,0xb5b0a6);real.bar(a.f,0,-.1,P,a.L*2,.14,.5,band)
  }
  // 안쪽으로 들어간 층별 발코니와 유리 계단실
  {
   const a=side([11.5,V(2.6)],[19.6,V(2.6)],[15,mid]);real.curtain(a.f,-a.L,a.L,[[0,3.2,0,.7],[3.2,T1,1,.6],...glassRows(floors,H)],{floors:[0,...floors],pitch:1.35,frame:steel})
   const g=side([11.5,V(.15)],[19.6,V(.15)],[15,mid])
   for(const y of floors){real.plate(box(11.5,19.6,Math.min(V(0),V(2.6)),Math.max(V(0),V(2.6))),k.y0+y-.24,.24,plain(0xc9c6bc,.9,0));real.bar(g.f,0,0,y,g.L*2,.62,.14,0xcfccc3);for(const q of [.82,1.02])real.bar(g.f,0,0,y+q,g.L*2,.05,.05,0x8c9698)}
   real.plate(box(11.5,19.6,Math.min(V(0),V(2.6)),Math.max(V(0),V(2.6))),k.y0+H-.2,.8,tan)
   const s=side([11.5,V(0)],[11.5,V(2.6)],[8,V(1)]);real.wall(s.f,-s.L,s.L,T1-.7,P,[],{skin:tan,depth:.3})
   const t=side([19.6,V(0)],[19.6,V(2.6)],[22,V(1)]);real.curtain(t.f,-t.L,t.L,[[0,T1,0],...glassRows(floors,H+.4)],{pitch:1.2,frame:steel})
   const c=side([19.6,V(0)],[23.4,V(0)],[21,mid]);real.curtain(c.f,-c.L+.1,c.L-.1,[[low,0,1,.6],[0,1.2,1,.8],[1.2,T1,2],...glassRows(floors,H+.4)],{floors:[0,...floors],pitch:.92,frame:0x6f7f84,o:.05});real.bar(c.f,0,0,H+.4,c.L*2,.35,.5,band)
  }
  // 안뜰 쪽 긴 면
  facade([19.6,V(20.9)],[49.2,V(20.9)],[30,mid],{wins:[3,7.8,12.6,17.4,22.2,27],base:true,joints:[15]})
  {
   const a=side([12.6,V(18.6)],[19.6,V(18.6)],[15,mid]);real.curtain(a.f,-a.L,a.L,[[0,3.2,0,.7],[3.2,T1,1,.6],...glassRows(floors,H)],{floors:[0,...floors],pitch:1.35,frame:steel})
   const g=side([12.6,V(20.8)],[19.6,V(20.8)],[15,mid])
   for(const y of floors.slice(0,3)){real.plate(box(12.6,19.6,Math.min(V(18.6),V(20.9)),Math.max(V(18.6),V(20.9))),k.y0+y-.24,.24,plain(0xc9c6bc,.9,0));real.bar(g.f,0,0,y,g.L*2,.62,.14,0xcfccc3);real.bar(g.f,0,0,y+1.02,g.L*2,.05,.05,0x8c9698)}
   const t=side([19.6,V(18.6)],[19.6,V(20.9)],[22,mid]);real.wall(t.f,-t.L,t.L,low,P,[],{skin:tan,depth:.3})
   real.bar(a.f,0,0,H,a.L*2,.6,.4,0xcfc6b2)
  }
  // 옥탑과 이어지는 붉은 계단실. 안뜰 모서리에 유리블록 창
  mass(box(50.4,60,Math.min(V(9.6),V(21.6)),Math.max(V(9.6),V(21.6))),H,26.8,0xe3e6e6)
  for(const [a,b,q] of [[[49.2,V(20.9)],[53.8,V(20.9)],[51,mid]]]){const c=side(a,b,q);real.wall(c.f,-c.L,c.L,low,27,[],{skin:red,depth:.4});real.curtain(c.f,-1.2,1.2,Array.from({length:14},(_,i)=>[2+i*1.7,3.7+i*1.7,i%2?2:0,.8]),{pitch:.8,o:.08,frame:0x59646a})}
  for(const [a,b] of [[[50.4,V(9.6)],[60,V(9.6)]],[[50.4,V(9.6)],[50.4,V(21.6)]],[[60,V(9.6)],[60,V(21.6)]],[[53.8,V(21.6)],[60,V(21.6)]]]){const c=side(a,b,[55,V(15)]);real.wall(c.f,-c.L,c.L,H-.2,27,[],{skin:red,depth:.3});real.bar(c.f,0,-.05,27,c.L*2+.3,.16,.5,band)}
  {const a=side([60,V(9.6)],[60,V(21.6)],[55,V(15)]);real.bar(a.f,.8,.12,H+.3,8.6,2.3,.2,0x4b4a48);const d=side([50.4,V(9.6)],[50.4,V(21.6)],[55,V(15)]);real.bar(d.f,0,.1,H,1.1,2.1,.1,0x4a4f52)}
  // 북서 끝: 가로줄 돌판, 좁은 유리 틈, 유리 상자와 위쪽 노대
  {
   const a=side([0,V(0)],[0,V(9)],[6,V(4)]);real.wall(a.f,-a.L,a.L,T1-.7,P,[],{skin:tan,depth:.4});for(let y=T1+.1;y<P;y+=.62)real.bar(a.f,0,.01,y,a.L*2,.05,.06,0x8b7a68);real.bar(a.f,0,-.1,P,a.L*2,.14,.5,band)
   const b=side([0,V(9)],[0,V(10.6)],[6,V(9.8)]);real.curtain(b.f,-b.L,b.L,glassRows(floors,H+.4),{floors,pitch:.8,o:-.35,frame:steel});real.bar(b.f,0,-.2,H+.3,b.L*2,.4,.5,band)
   const c=side([0,V(10.6)],[0,V(20.9)],[6,V(15)]),d=side([0,V(20.9)],[12.6,V(20.9)],[6,V(15)]),e2=side([0,V(10.6)],[11.5,V(10.6)],[6,V(5)])
   for(const g of [c,d]){
    real.curtain(g.f,-g.L+.5,g.L-.3,glassRows(floors.slice(0,3),floors[3]),{floors,pitch:1.24,frame:0x69767b,open:.05,o:-.05})
    for(const y of floors)real.bar(g.f,0,.06,y-.3,g.L*2+.1,.42,.5,0x868d8f);for(const s of [-g.L+.25,g.L-.15])real.bar(g.f,s,.04,T1-.6,.5,floors[3]-T1+.6,.5,0x868d8f)
    // 노대 난간과 지붕 높이의 격자 틀
    real.bar(g.f,0,-.1,floors[3],g.L*2,1.05,.22,0xd3cfc5);real.bar(g.f,0,-.2,H-.1,g.L*2+.2,.6,.7,0xdad6cc)
    for(const s of [-g.L+.35,g.L-.35])real.bar(g.f,s,-.2,floors[3],.55,H-floors[3],.55,0xdad6cc)
   }
   real.wall(e2.f,-e2.L,e2.L,floors[3]-.1,P,[[-3.6,-1.4,floors[3]+.05,floors[3]+2.5,[]],[.4,3.8,floors[3]+1,floors[3]+2.7,[]]],{skin:tan,depth:.4})
   {const g=side([12.6,V(10.6)],[12.6,V(20.9)],[15,V(15)]);real.wall(g.f,-g.L,g.L,floors[3]-.1,P,[[-3.8,-2,floors[3]+.05,floors[3]+2.4,[]],[.4,3.8,floors[3]+1,floors[3]+2.7,[]]],{skin:tan,depth:.35})}
   for(let i=1;i<7;i++){const [x,z]=at(6.2,V(lerp(10.9,20.6,i/7)));part(x,k.y0+H+.08,z,12,.3,.16,0xcfcac0,turn)}
   // 필로티 기둥과 천장
   for(const [u,v] of [[.7,.7],[.7,9.4],[.7,11.4],[.7,20.2],[6.4,.7],[11,.7],[6.6,20.2],[12,20.2],[11,9.4]]){const [x,z]=at(u,V(v));part(x,k.y0+low,z,1.05,T1-low,1.05,0xa39584,turn);(k.posts??=[]).push([x,z,.75])}
   const wall=side([11.5,V(2.6)],[11.5,V(18.6)],[15,V(10)]);real.curtain(wall.f,-wall.L,wall.L,[[0,.6,1,.6],[.6,3.1,0],[3.1,T1,1,.7]],{pitch:1.6,frame:steel})
   k.open(box(-.4,11.6,Math.min(V(-.4),V(21.4)),Math.max(V(-.4),V(21.4))),box(11,19.8,Math.min(V(-.4),V(2.4)),Math.max(V(-.4),V(2.4))),box(11,19.8,Math.min(V(18.8),V(21.4)),Math.max(V(18.8),V(21.4))))
  }
  // 남동 끝 탑: 층띠, 안쪽 유리 틈, 하늘이 보이는 꼭대기 구멍
  {
   const top=H+2.2,u0=65.7,u1=72.75,w=side([u1,V(0)],[u1,V(11.4)],[69,V(6)]),n=side([u0,V(0)],[u1,V(0)],[69,V(6)]),i=side([u0,V(11.4)],[u1,V(11.4)],[69,V(6)])
   mass(box(u0,u1,Math.min(V(0),V(11.4)),Math.max(V(0),V(11.4))),0,H-1.4,0xa59b88)
   const pierce=(g,openings,skin=tan)=>{const sh=new T.Shape([[-g.L,low-1],[g.L,low-1],[g.L,top],[-g.L,top]].map(q=>new T.Vector2(...q)));for(const [a,b,c,d] of openings)sh.holes.push(new T.Path([[a,c],[b,c],[b,d],[a,d]].map(q=>new T.Vector2(...q))))
    const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.45,bevelEnabled:false}).translate(0,0,-.225),skin),[x,z]=g.f.at(0,-.22);m.position.set(x,k.y0,z);m.rotation.y=g.f.r;m.castShadow=m.receiveShadow=true;real.add(m)
    for(const y of [T1,...floors.slice(1),H,top-.1])real.bar(g.f,0,.03,y-.08,g.L*2,.16,.12,band)}
   pierce(w,[[-3.9,2,H-1,H+.75],[2.9,4.7,H-1,H+.75]]);pierce(i,[[-2.2,2.2,H-1,H+.75]]);pierce(n,[])
   real.curtain(w.f,2.9,4.7,Array.from({length:11},(_,j)=>[-.4+j*2,1.6+j*2,j%2?2:0,.85]),{pitch:.9,o:.06,frame:0x6f7f84})
   const b=side([u0,V(0)],[u0,V(11.4)],[62,V(6)]);real.wall(b.f,-b.L,b.L,H-1.4,top,[],{skin:tan,depth:.35})
  }
  // 옥상 녹화 네 칸
  for(const a of [24,36])for(const v of [6,14.6]){const [x,z]=at(a+5.4,V(v));part(x,k.y0+H,z,10.6,.16,7,0x857c58,turn)}
  for(const [a,b] of [[[0,V(0)],[65.7,V(0)]],[[19.6,V(20.9)],[50,V(20.9)]]]){const c=side(a,b,[30,mid]);real.bar(c.f,0,-.35,H-.05,c.L*2,.62,.1,0xaea89a)}
 }
 // 잇는 동: 안뜰 쪽은 짙은 유리, 남동쪽은 층마다 가로 핀이 있는 커튼월
 mass(box(53.8,65.7,20.9,40.7),0,H);mass(box(60,65.7,11.4,50.2),0,H)
 {
  const a=side([53.8,20.9],[53.8,40.7],[60,30]);real.curtain(a.f,-a.L,a.L,glassRows(floors,P),{floors,pitch:1.32,frame:0x515c61,shade:.8});for(const y of floors)real.bar(a.f,0,.1,y-.1,a.L*2,.26,.45,0x7e8789)
  real.curtain(a.f,-a.L,a.L,[[0,.4,1,.5],[.4,3.1,0,.8],[3.1,T1,1,.6]],{pitch:1.65,frame:steel,o:-.05});for(let i=0;i<=4;i++)real.bar(a.f,lerp(-a.L+.5,a.L-.5,i/4),.25,0,.6,T1,.6,0xa39584);real.bar(a.f,0,-.1,P,a.L*2,.14,.5,band)
  // 현관 앞 흰 곡선 차양
  const pts=[];for(let i=0;i<=16;i++){const t=i/16;pts.push(at(53.4-3.2-Math.sin(t*Math.PI)*1.3,lerp(25.2,37,t)))}
  real.plate([...pts,at(53.4,37),at(53.4,25.2)],k.y0+3.15,.22,plain(0xeef0ee,.45,.1));for(const v of [26.4,35.8]){const [x,z]=at(50.8,v);part(x,k.y0-.2,z,.18,3.4,.18,0x9aa3a5,turn)}
  const b=side([65.7,11.4],[65.7,50.2],[60,30]),rows=[];for(const y of [0,...floors]){const t=y?y+FL:T1;rows.push([y,y+.9,1,.95],[y+.9,y+3,0],[y+3,t,2])}
  rows.at(-1)[1]=H+.2;real.curtain(b.f,-b.L,b.L,rows,{floors:[0,...floors],pitch:1.3,frame:0x8f9b9e,open:.05});for(const y of [0,...floors])for(const q of [-.1,.9])real.bar(b.f,0,.16,y+q,b.L*2,.1,.42,0xb7bfc0)
  real.wall(b.f,-b.L,b.L,low-1,0,[],{skin:red,depth:.4});real.bar(b.f,0,0,H+.1,b.L*2,.4,.6,band)
  const [x,z]=at(62.8,15.5);part(x,k.y0+H+.5,z,4,.12,1.8,0x2a4468,turn)
 }
 k.door(5,0,.12,{known:true,canopy:0,w:5.2,path:6});k.door(11,2,.2,{main:false,canopy:1.6})
 k.sign(1,3.7,.12,H+1.45,'7',1.25,'#5d5449')
}
// 8 공과대학. 브이월드 16방향, 인천대 사진. 도로 85·86에서 306·307까지 필로티를 비운다.
designs[2]=k=>{
 const skin=masonry('ashlar',0xc6b7aa),brick=masonry('ashlar',0xa36b5c),tower=masonry('ashlar',0xd0b9ad),edge=0xd4c8b9,metal=0x879191
 const e=k.edge(0),at=(u,v)=>e.at(u-e.L/2,-v)
 const frame=j=>real.frame(k.edge(j),k.y0)
 const plate=plain(0xa59f96,.88,0),roofSkin=plain(0xc1b9a7,.9,0)
 const floor=4.52,base=5.64,H=base+floor*4,slab=0x777c7b
 const panes=[]
 for(let i=0;i<4;i++){
  const y=base+i*floor
  panes.push([y,y+.78,1,.64],[y+.78,y+3.18,0],[y+3.18,y+3.81,2],[y+3.81,y+floor,1,.72])
 }
 const floors=[base,base+floor,base+floor*2,base+floor*3]
 k.mass(k.p,base,H,{all:null},{autoRoof:false,cope:null,roof:0xb3ad9f,soffit:0x626969})
 // 긴 측벽은 짝창과 얇은 수직 줄눈을 넣고 저층은 붉은 벽돌로 분리한다.
 function facade(j,start,end,low){
  const f=frame(j),holes=[],bottom=[],n=Math.max(1,Math.round((end-start)/3.66)),w=(end-start)/n
  for(let i=0;i<n;i++){
   const x=start+(i+.5)*w,b=Math.min(1.01,w*.31)
   for(const y of floors)holes.push([x-b,x+b,y+.94,y+3.53,[y+2.87]])
   if(low)bottom.push([x-b*.87,x+b*.87,1.15,3.84,[3.17]])
   if(i%3===0&&i)real.bar(f,x-w/2,0,base,.058,H-base,.065,0x92887f)
  }
  real.wall(f,start,end,base,H+.36,holes,{skin,floor,inset:.29})
  if(low)real.wall(f,start,end,-.86,base,bottom,{skin:brick,inset:.26})
  real.bar(f,(start+end)/2,0,H+.36,end-start,.12,.48,edge)
  real.bar(f,(start+end)/2,0,base,end-start,.18,.32,edge)
  for(const y of floors.slice(1))real.bar(f,(start+end)/2,.02,y,end-start,.09,.12,0xb1a89d)
 }
 for(const j of [1,3,5,7,9,27]){
  const l=k.edge(j).L/2,forward=[1,5,9].includes(j)
  const a=forward?-l+7:-l,b=forward?l:l-7
  facade(j,a,b,true)
  {
   const f=frame(j),x0=forward?-l:l-7,x1=x0+7,c=forward?x0+4.3:x1-4.3,w=1.55
   real.wall(f,x0,x1,base,H+.36,[[c-w,c+w,base+.35,H-1.1,[]]],{skin,floor,inset:.46,sill:false})
   real.bar(f,c,-.4,base+.35,w*2,H-1.45-base,.06,0x33383b)
   for(const y of [base,H+.36])real.bar(f,(x0+x1)/2,0,y,7,.15,.4,edge)
   for(const y of floors){
    if(y>base)real.bar(f,c,-.16,y-.12,w*2,.3,.5,0xc9c6be)
    for(const h of [.55,.85,1.15])real.bar(f,c,.04,y+(y>base?0:.35)+h,w*2,.05,.05,metal)
    real.bar(f,c-w*.55,-.3,y+.4,.9,2.1,.06,0x8b979b)
   }
  }
 }
 for(const j of [13,15,17,19,21,23]){
  const L=k.edge(j).L/2
  facade(j,-L,L,![15,17,19,21].includes(j))
 }
 // A동 남서쪽과 C동 북동쪽으로 내민 덩어리: 흰 금속판과 세로 창띠, 도로 쪽은 흰 틀의 유리면(카카오 2026-08·네이버 2026-04)
 // 보이지 않는 나머지 면은 두 덩어리가 서로 대칭이라고 추정했다
 {
  const panel=plain(0xd3d8da,.5,.22),seam=0xaab1b4,top=H+.36
  const lines=(f,a,z,y0,y1)=>{for(let y=y0+.9;y<y1-.2;y+=.9)real.bar(f,(a+z)/2,.012,y,z-a,.03,.02,seam);for(let s=a+1.6;s<z-.4;s+=1.6)real.bar(f,s,.012,y0,.03,y1-y0,.02,seam);real.bar(f,(a+z)/2,0,top,z-a,.12,.48,0xe0e3e3)}
  for(const [face,glass,back,dir] of [[11,12,10,1],[25,24,26,-1]]){
   {
    const f=frame(face),l=k.edge(face).L/2,w=1.25
    real.wall(f,-l,l,base,top,floors.map(y=>[-w,w,y+1,y+3.9,[y+2.9]]),{skin:panel,inset:.25,sill:false})
    lines(f,-l,-w,base,top);lines(f,w,l,base,top)
    for(const y of floors)for(let i=0;i<5;i++)real.bar(f,0,.03,y+.08+i*.18,w*2,.1,.08,0x9aa3a7)
    // 도로 쪽 절반은 1층을 비운 필로티
    const [a,z]=dir>0?[-l,-1]:[1,l],[p,q]=dir>0?[-1,l]:[-l,1]
    real.wall(f,a,z,-.86,base,[[(a+z)/2-1.6,(a+z)/2+1.6,1.2,3.6,[2.6]]],{skin:panel,inset:.25})
    real.curtain(f,p,q,[[-.9,3.4,0],[3.4,base,1]],{o:-2.6,pitch:1.3,shade:.55,frame:0x5d676b})
    real.bar(f,dir*(l-.4),-.45,-.6,.7,base+.6,.7,0xc4c3bd);(k.posts??=[]).push([...f.at(dir*(l-.4),-.45),.5])
    k.open(k.rect(face,p,q,.45,-2.5))
   }
   {
    const f=frame(glass),l=k.edge(glass).L/2
    real.curtain(f,-l+.6,l-.6,panes,{floors,pitch:1.5,frame:0xdfe3e4})
    for(const s of [-l+.3,l-.3])real.bar(f,s,.02,base,.6,H-base+.4,.5,0xdde1e2)
    for(const y of [...floors,H-.1])real.bar(f,0,.04,y,l*2,.4,.45,0xdde1e2)
    const [a,z]=dir>0?[-l+2.6,l]:[-l,l-2.6];real.wall(f,a,z,-.86,base,[],{skin:panel,depth:.3})
   }
   {const f=frame(back),l=k.edge(back).L/2;real.wall(f,-l,l,-.86,top,[],{skin:panel,depth:.3});lines(f,-l,l,-.5,top)}
  }
 }
 // 앞동 세 곳의 깊은 금속 창틀. 가운데 동은 양쪽 모두 유리, 양 끝동은 한쪽에 루버.
 for(const j of [0,4,8]){
  const f=frame(j),L=k.edge(j).L/2
  real.curtain(f,-L,L,[[0,3.52,0],[3.52,base,1]],{o:-7,pitch:1.28,shade:.54,frame:metal})
  k.open(k.rect(j,-L,L,.48,-6.98))
  k.door(j,0,-6.84,{known:true,w:3.94,canopy:1.51,path:4,main:j===0})
  for(const a of [-1,1]){
   for(const s of [a*(L-.67),a*2.34]){
    real.bar(f,s,-1.62,-.55,.71,base+.55,.86,0xbab8ad)
    ;(k.posts??=[]).push([...f.at(s,-1.62),.54])
   }
   const mid=a*(L/2+.59),w=L-1.18
   const louver=j===0&&a===1||j===8&&a===-1
   for(const x of [mid-w/2+.36,mid+w/2-.36])real.bar(f,x,.05,base,.72,H-base+.51,1.22,edge)
   for(const y of [base,H-.12])real.bar(f,mid,.05,y,w,.64,1.22,edge)
   if(louver){
    real.bar(f,mid,-.17,base+.51,w-1.4,H-base-.6,.38,0x818787)
    for(let i=0;i<42;i++)real.bar(f,mid,.16,base+.73+i*.409,w-1.42,.23,.28,0xa5aaa9)
    for(const y of floors.slice(1))real.bar(f,mid,.29,y,w-1.4,.13,.27,0xc0c6c5)
    k.sign(j,mid,.44,H-2.3,'8',1.5,'#3e454a')
   }else{
    real.curtain(f,mid-w/2+.68,mid+w/2-.68,panes,{floors,pitch:1.37,frame:0x59696c,deep:.2})
    for(const y of floors.slice(1)){
     real.bar(f,mid,.19,y,w-1.32,.2,.55,0x566467)
     real.soft(f,mid-w/2+.72,mid+w/2-.72,y,y-.95,.12,.46)
    }
   }
  }
  real.curtain(f,-1.21,1.21,panes,{pitch:1.21,o:-.54,floors})
  real.bar(f,0,-.3,H,2.45,.36,.79,edge)
  for(const d of [-2.6,-5.1])for(const s of [-6,0,6])real.bar(f,s,d,base-.06,.58,.06,.29,0xefe7d6)
  // 지붕 채광실과 그 뒤의 낮은 설비실
  for(const d of [17,43]){
   const w=d===17?16:15.6,h=d===17?2.65:1.52
   real.bar(f,0,-d,H,w,h,8.6,0x909e9e)
   real.bar(f,0,-d,H+h,w+.4,.16,9,0xdde0de)
   for(let i=-6;i<=6;i++)real.bar(f,i*1.14,-d+4.34,H+.06,.075,h-.08,.085,0xc0cbca)
  }
  for(let i=0;i<2;i++)real.bar(f,0,-26-i*6,H+.02,15,.065,5.28,0x8a8b5c)
 }
 // 도로 쪽 돌출된 계단실과 중앙의 좁은 유리 틈
 for(const j of [14,18,22]){
  const f=frame(j),L=k.edge(j).L/2
  for(const side of [-1,1]){
   const s=side*(L+.94)/2,w=L-.94
   // 분홍빛 석재 벽을 같은 석재 틀이 두르고 층마다 흰 줄이 지난다(네이버 2026-04 근거리)
   real.wall(f,s-w/2,s+w/2,base,H+.55,[],{skin:tower,floor,depth:.5})
   for(const y of floors.slice(1))real.bar(f,s,.05,y,w,.14,.12,0xdcdad4)
   for(const a of [-1,1])real.bar(f,s+a*(w/2-.33),.15,base,.67,H-base+.64,.76,0xc9b3a6)
   real.bar(f,s,.14,H,w,.64,.8,0xc9b3a6);real.bar(f,s,.14,base-.1,w,.5,.8,0xc9b3a6)
   real.bar(f,side*(L-.7),-1,-.62,.79,6.28,.83,edge)
  }
  // 가운데 홈은 유리가 아니라 층마다 난간벽을 둔 열린 계단참이고, 맨 위는 금속 루버로 막혀 있다
  real.bar(f,0,-1,base,1.96,H-base+.4,.08,0x2f3437)
  for(const y of floors){real.bar(f,0,-.55,y-.2,1.96,.24,.9,0xc9c6be);for(let i=0;i<6;i++)real.bar(f,0,-.12,y+.06+i*.2,1.96,.13,.07,0xb4bbbd);real.bar(f,0,-.1,y+1.5,1.96,.05,.05,metal)}
  for(let i=0;i<12;i++)real.bar(f,0,-.12,H-2.3+i*.22,1.96,.15,.07,0xc3c9ca)
  k.sign(j,L-1.7,.3,H-1.6,'8',1.4,'#4d6d68')
  real.curtain(f,-L,L,[[-.9,3.4,0],[3.4,base,1]],{o:-3.2,shade:.62})
  k.door(j,0,-3.06,{main:false,canopy:1.22})
  k.open(k.rect(j,-L,L,.45,-3.14))
  for(const a of [-1,1])real.bar(f,a*(L-.26),-8,-.3,.5,5.94,9.8,0xa36b5c)
  real.bar(f,0,-9,H,16.6,2.33,11.5,0x81959d)
  real.bar(f,0,-9,H+2.33,17,.18,11.9,0xdcded9)
 }
 // 두 중정을 가로지르는 얇은 금속 다리와 도로 쪽 다층 유리 연결동
 for(const [j,r] of [[2,20],[6,16]]){
  const f=frame(j),L=k.edge(j).L/2,end=frame(r),R=k.edge(r).L/2
  const bridge=k.rect(j,-L-.38,L+.38,52.5,48.8)
  real.plate(bridge,k.y0+10,.33,plate)
  real.plate(bridge,k.y0+20.4,.38,roofSkin)
  for(const o of [48.8,52.5]){
   real.curtain(f,-L-.28,L+.28,[[10.31,11.45,1],[11.45,14.18,0],[14.18,16.39,1],[16.39,19.22,0],[19.22,20.4,1]],{floors:[10.31,15.22],o,pitch:1.54,frame:metal})
   for(let i=0;i<20;i++)real.bar(f,0,o+(o>50?.23:-.23),10.46+i*.51,L*2+.4,.14,.36,0x8c9697)
  }
  for(const [wall,w] of [[f,L],[end,R]]){
   real.curtain(wall,-w,w,panes,{floors,pitch:1.36,frame:metal,deep:.16})
   for(const h of floors){
    real.bar(wall,0,.24,h,w*2,.19,.76,0xc6cbca)
    real.bar(wall,0,.54,h+.77,w*2,.06,.064,metal)
    for(let i=-w;i<w;i+=1.66)real.bar(wall,i,.54,h,.038,.8,.046,metal)
   }
   for(const s of [-w+2,w-2])real.bar(wall,s,-1.35,-.56,.86,6.21,.86,edge)
  }
  k.open(k.rect(j,-L+1,L-1,.85,-18.5))
  for(const side of [-1,1])real.bar(f,side*(L/2-.04),-8,H+.02,L-1.24,.078,13.5,0x898c5f)
 }
 // 각 동 옥상 턱과 채광실 격자. 설비 수와 크기는 상공 사진 비례로 맞춘다.
 for(const j of [0,4,8]){
  const f=frame(j)
  for(const s of [-9.4,9.4]){
   real.bar(f,s,-31,H,.16,.44,61.6,edge)
   real.bar(f,s,-31,H+.44,.26,.065,61.6,metal)
  }
  for(const y of [.46,1.65,2.47])real.bar(f,0,-12.6,H+y,16,.084,.13,0xd1d4d5)
  for(const s of [-6.4,6.4])for(let i=0;i<3;i++){
   real.bar(f,s,-35-i*1.31,H,1.45,.82,1.09,0x9ca19e)
   real.bar(f,s,-35-i*1.31,H+.82,1.15,.05,.72,0x515958)
  }
  for(const s of [-7,-3.5,3.5,7])real.bar(f,s,-3.75,base-.045,.12,.07,6.48,0x8d9191)
 }
 for(const j of [14,18,22]){
  const f=frame(j)
  for(let i=-5;i<=5;i++)real.bar(f,i*1.34,-3.19,H,.07,2.33,.82,0xc4cacc)
  for(const y of [.55,1.84])real.bar(f,0,-3.24,H+y,16.5,.08,.52,0xc4cacc)
  for(const a of [-1,1])for(let y=base+.92;y<H;y+=.93)real.bar(f,a*5.34,.103,y,7.39,.027,.022,0x988e82)
 }
 // 두 중정의 벽돌 바닥과 석재 띠, 수목은 항공사진과 입체 화면의 분포를 따른다.
 const g=gateFrame(...at(0,0),e.r)
 const paved=(a,b,c,d)=>[at(a,c),at(b,c),at(b,d),at(a,d)]
 const yards=[paved(19,50,-2,97),paved(68,100,-2,97)]
 land.paved.push((x,z)=>yards.some(p=>inside(p,x,z)))
 land.extra.push(()=>{
  const trees=[]
  function court(a,b,near,far,axis){
   g.apron({u:[a,b],v:[-far,-near],roads:[],side:'#a25d50',tile:[.36,.18],draw:({c})=>{
    c.fillStyle='#bca08b'
    for(let x=a+.35;x<b;x+=3.2)for(let y=-far+.35;y<-near;y+=3.2)c.fillRect(x,y,.32,.32)
    if(axis!==null){
     c.fillStyle='#b4aaa0';c.fillRect(axis-1.6,-far,3.2,far-near)
     c.fillStyle='#928a84';for(let y=-far;y<-near;y+=.75)c.fillRect(axis-1.6,y,3.2,.037)
    }
   }})
  }
  function garden(u,d,w,h,tree){
   const [x,z]=at(u,d),y=level(x,z)
   part(x,y,z,w,.34,h,0xb4a99e,e.r);part(x,y+.34,z,w-.32,.05,h-.32,0x758349,e.r)
   for(const side of [-1,1])for(let j=.56;j<h-.25;j+=.74)bushes.push([...at(u+side*(w/2-.53),d-h/2+j),.96,1.02])
   if(tree)trees.push([x,z])
  }
  for(const [l,r,u] of [[20,49,35.6],[69.3,98.3,77.5]]){
   // 회색 길은 남서쪽 안뜰의 앞쪽 절반에만 있다(항공사진)
   if(u>50){court(l,r,0,40,u);court(l,r,40,79.3,null)}else court(l,r,0,79.3,null)
   court(l,r,79.3,93,null)
  }
  for(const u of [10,59,108])court(u-9,u+9,0,7,null)
  for(const u of [22,31,43,72,86,96])garden(u,3.1,3.8,4.9,true)
  for(const s of [35,78]){
   for(const a of [-1,1])for(const d of [11,57]){
    const u=s+3.3*a
    g.put(u,-d,0,.1,3.8,.1,0x676c6d,pole)
    g.put(u,-d,3.8,.45,.18,.45,0xe7e7df,pole)
    g.put(u,-d,3.98,.54,.08,.54,0x555c5c,pole)
   }
  }
  for(const u of [9.8,59,108])court(u-9.5,u+9.5,90.8,93.5,null)
  for(let i=bushes.length;i--;)if(Math.hypot(bushes[i][0]-106.4,bushes[i][1]-172.3)<1.7)bushes.splice(i,1)
  bushes.push(...(land.yard||[]))
  plantTrees(trees)
 })
}
// 9 공동실험실습관. 브이월드 16방향, 학교 캠퍼스맵 사진. 패널 규격과 설비 수는 추정이다.
designs[3]=k=>{
 const high=k.pick(4,5,6,7,8,9,10,11,12,13),low=k.pick(13,14,15,0,1,4),tail=k.pick(1,2,3,4)
 const edge=k.edge(8),at=(u,d)=>edge.at(u-edge.L/2,-d),F=real.frame(edge,k.y0)
 const steel=0x92999d,sill=0xc1c6c6,dark=0x414f57
 // 모듈 패널 사이 홈과 창의 깊이를 분리한다.
 const skin=plain(0xb7bcbd,.57,.2),shade=plain(0x98a1a7,.61,.22)
 const bands=[[0,3.72,2],[3.72,4.4,1],[4.4,7.78,0],[7.78,8.5,1],[8.5,12,0],[12,12.7,1],[12.7,16.2,0],[16.2,17,1],[17,20.5,2]]
 function panel(f,L,h,windows,mat){
  real.wall(f,-L,L,-.8,h,windows,{skin:mat,depth:.34,inset:.23,floor:4.2})
  // 창을 횡단하지 않도록 창 사이만 줄눈을 잇는다.
  for(let y=.45;y<h;y+=1.03){
   let a=-L
   for(const [l,r,b,t] of windows.filter(w=>w[2]<y&&w[3]>y).sort((a,b)=>a[0]-b[0])){
    if(l>a)real.bar(f,(a+l)/2,.007,y,l-a,.019,.014,0x717981)
    a=r
   }
   if(a<L)real.bar(f,(a+L)/2,.007,y,L-a,.019,.014,0x717981)
  }
  const n=Math.ceil(L*2/1.6)
  for(let i=1;i<n;i++){
   const s=-L+2*L*i/n
   let b=0
   for(const [a,r,y,t] of windows.filter(w=>w[0]<s&&w[1]>s).sort((a,b)=>a[2]-b[2])){
    if(y>b)real.bar(f,s,.01,b,.02,y-b,.016,0x757e84)
    b=t
   }
   if(b<h)real.bar(f,s,.01,b,.02,h-b,.016,0x757e84)
  }
  real.bar(f,0,-.08,h,L*2+.14,.16,.47,sill)
 }
 for(const [poly,h] of [[low,10.3],[tail,12.6],[high,20.5]]){
  k.mass(poly,0,h,{all:null},{autoRoof:false,cope:null,roof:poly===high?0xb2b0a7:0xbdb5a5})
  for(let j=0;j<poly.length;j++){
   const e=k.edge(j,poly),L=e.L/2,f=real.frame(e,k.y0),holes=[]
   const tall=poly===high,front=tall&&j===4,glass=tall&&(j===6||j===3)
   if(glass){
    real.curtain(f,-L,L,bands,{floors:[0,4.4,8.5,12.7,17],pitch:1.14,frame:dark})
    for(let y=1;y<20;y+=1.38)real.bar(f,0,.11,y,e.L,.08,.21,steel)
   }else{
    const n=Math.floor(e.L/(tall?4.1:5.6))
    if(n&&!(poly===tail&&[1,3].includes(j))&&!(poly===low&&j===3)&&!(tall&&[7,9].includes(j))){
     for(let i=0;i<n;i++){
      const s=-L+(i+.5)*e.L/n
      if(tall){
       for(const y of front?[9.5,13.7]:[5.45,9.65,13.85]){
        holes.push([s-.88,s+.88,y,y+1.52,[y+1.04]])
        real.bar(f,s,-.17,y,.062,1.52,.09,dark)
       }
      }else{
       const ys=poly===tail?[2.1,6.2,9.9]:[2.1,6.7]
       for(const y of ys)holes.push([s-1.72,s+1.72,y,y+1.06,[y+.76]])
       for(const y of ys)for(const a of [-1,0,1])real.bar(f,s+a*.89,-.17,y,.05,1.06,.11,dark)
      }
     }
    }
    const ribbon=tall&&[0,4].includes(j)
    panel(f,L,ribbon?17:h+.43,holes,tall&&j!==5?shade:skin)
    if(ribbon){
     real.curtain(f,-L,L,[[17,19.93,0],[19.93,h,1]],{pitch:1.12,floors:[17],frame:steel})
     real.bar(f,0,.18,20.5,e.L+.38,.52,.9,sill)
     real.soft(f,-L,L,20.5,19,.12,.42)
    }
   }
   real.bar(f,0,-.13,h+.1,e.L,.49,.21,steel)
  }
 }
 // 서측 출입부 위 유리 계단실과 낮은 실습동의 셔터
 // 높은 동의 지붕 턱, 환기탑, 덕트와 후면 계단참
 for(let i=0;i<3;i++){
  real.bar(F,13+i*3.1,-23,20.5,2.52,1.14,3.08,steel)
  real.bar(F,13+i*3.1,-23,21.64,2.11,.11,2.67,dark)
 }
 for(const v of [22,23.6])real.bar(F,2,-v,20.59,24,.54,.63,sill)
 for(const h of [4.1,8.2,12.3,16.4]){
  real.bar(F,31,-30.15,h,5.5,.22,2.25,sill)
  real.bar(F,31,-31.2,h+1.21,5.5,.07,.08,dark)
  for(let i=0;i<9;i++)real.bar(F,28.35+i*.66,-31.2,h+.19,.05,1.05,.05,dark)
 }
 for(const s of [28.35,33.7])real.bar(F,s,-30.15,-.5,.31,18.23,2.26,0xc7cbcc)
 const tower=k.rect(8,-edge.L/2-.48,-edge.L/2+3.2,1.3,-4.08)
 k.mass(tower,0,22.8,{all:null},{autoRoof:false,cope:null,roof:steel})
 for(let j=0;j<4;j++){
  const e=k.edge(j,tower),f=real.frame(e,k.y0)
  real.curtain(f,-e.L/2,e.L/2,[...bands,[20.5,22.8,1]],{pitch:.94,frame:steel,floors:[0,4.4,8.5,12.7,17,20.5]})
  real.bar(f,0,0,22.77,e.L+.23,.24,.42,sill)
 }
 k.door(10,1,.17,{canopy:3.2,w:3.87,known:true,trim:dark})
 k.sign(8,-edge.L/2+1.41,1.54,20.9,'9',1.3,'#eeeeec')
 for(const [j,s,w,h] of [[8,8.4,4.1,3.47],[14,-10,4.4,3.7],[0,-2.1,3.7,5.2]]){
  const f=real.frame(k.edge(j),k.y0)
  real.bar(f,s,.14,0,w+.52,h+.3,.41,dark)
  real.bar(f,s,.37,0,w,h,.08,steel)
  for(let y=.17;y<h;y+=.19)real.bar(f,s,.42,y,w,.031,.036,0x747d83)
  real.bar(f,s,.57,h,w+.42,.39,1.24,sill)
 }
 // 남동면 오른쪽의 비운 2층 발코니와 아래 창고 입구, 뒤 낮은 동 끝의 열린 계단. 폭은 사진 비례 추정
 {
  const f=real.frame(k.edge(0),k.y0);for(const [y,h] of [[-.3,3.6],[5.1,3.7]]){real.bar(f,4.7,.03,y,6.4,h,.08,0x2f3437);for(const s of [1.4,8])real.bar(f,s,.1,y,.3,h,.24,sill);real.bar(f,4.7,.1,y+h,6.8,.28,.26,sill)}
  for(const h of [.5,.85,1.2])real.bar(f,4.7,.16,5.1+h,6.4,.05,.05,steel);for(let i=0;i<=8;i++)real.bar(f,1.5+i*.8,.16,5.1,.04,1.2,.04,steel)
  const e=k.edge(2),t=real.frame(e,k.y0),L=e.L/2,c=-L+3.4,b=k.edge(1),[px,pz]=b.at(b.L/2-3,.3)
  real.bar(t,c,.03,.2,4.6,11.6,.08,0x3b4144)
  for(const y of [.1,4.1,8.2,12.2])real.bar(t,c,.55,y,5.1,.26,1.2,sill)
  for(const y of [4.1,8.2])for(const h of [.7,1.2])real.bar(t,c,1.1,y+h,5,.06,.06,dark)
  for(const s of [c-2.4,c+2.4])real.bar(t,s,.9,-.5,.34,12.9,.4,sill)
  for(let n=0;n<3;n++)for(let i=0;i<10;i++)real.bar(t,c+(n%2?1:-1)*(-1.8+i*.4),.5,.35+n*4.1+i*.41,.42,.12,.9,0xb4b5b0)
  part(px,k.y0-.5,pz,.34,15.6,.34,0xb9bdbd,0,pole)
 }
 real.bar(F,29,-22,20.5,11,2.7,9,0xa1a6a5)
 real.bar(F,29,-22,23.2,11.4,.18,9.4,0xe1e2db)
 for(let i=0;i<7;i++)real.bar(F,-8+i*2.75,-4.45,20.57,2.72,.36,1.65,0x81939c)
 // 1층 현관 앞 차양과 횡단부, 수목 섬이 끼어 있는 주차 줄
 const g=gateFrame(...at(0,0),edge.r)
 const yard=k.rect(8,-edge.L/2,47.8-edge.L/2,22,-.08)
 land.paved.push((x,z)=>inside(yard,x,z))
 land.extra.push(()=>{
  g.apron({u:[27.1,47.8],v:[-11.15,-.01],roads:[],side:'#8b8e8b',tile:[.42,.42],draw:p=>{
   for(let i=0;i<5;i++)p.fill(42,47.6,-10.7+i*2.52,-10.59+i*2.52,'#efeee9')
  }})
  g.apron({u:[0,47.8],v:[-.08,22],roads:[],side:'#858986',tile:[.4,.4],draw:p=>{
   for(const v of [3,16.8])for(const [a,b] of [[1,9],[11.4,22]]){
    p.fill(a,b,v,v+.1,'#eeeae3')
    for(let x=a;x<=b;x+=2.62)p.fill(x,x+.1,v,v+5.1,'#eeeae3')
   }
   for(let i=0;i<7;i++)p.fill(26.6+i*.81,27+i*.81,19.1,21.9,'#eae8e0')
   p.fill(33,47.8,0,1.5,'#aba69c')
  }})
  for(const v of [5.5,19.4])for(const u of [10.1,23.9]){
   g.put(u,v,0,1.89,.39,5,0xb9b4aa);g.put(u,v,.39,1.57,.08,4.62,0x688046)
   for(let j=-2;j<=2;j++)bushes.push([...g.at(u,v+j*.82),.89,1.2])
  }
  for(const u of [4,12])for(const v of [1,4.5])g.put(u,v,0,.16,2.78,.16,0x665346)
  for(let i=0;i<15;i++)g.put(3.55+i*.64,2.74,2.78,.49,.18,4.24,0x845d48)
  // 뒤쪽 옥외 설비 두 줄과 연결 배관
  for(const d of [32.3,38.2]){
   for(let u=7;u<=26;u+=2.65){
    const [x,z]=at(u,d),y=level(x,z)
    part(x,y,z,2.31,1.86,3.21,0xa6aaa8,edge.r)
    for(const a of [-.73,.73]){
     const [p,q]=at(u,d+a)
     part(p,y+1.87,q,1.17,.1,1.17,0x454e54,edge.r,pole)
    }
   }
   for(const v of [-1.9,1.9])g.put(16.5,-d+v,1.26,22,.18,.17,0xc7cbcb)
  }
  plantTrees([at(1,-11),at(4,-12),at(6,44),at(12,45),at(27,46)])
  for(let u=5;u<29;u+=.74)bushes.push([...at(u,42),1.18,1.33])
 })
}
// 11 복지회관. 학교 캠퍼스맵 사진과 송도동 로드뷰 11·21. 창 간격과 암벽 단면은 사진 비례 추정.
designs[11]=k=>{
 const main=k.pick(20,21,0,1,5,6,9,10,11),hall=k.pick(11,12,13,14,15,16,17,18,19,20)
 const white=0xe5e4de,rail=0x899496,skin=masonry('ashlar',white)
 // 브이월드 통합표면모델의 본동 장축과 식당 테라스. 길 30·150의 끝을 관통축으로 쓴다.
 const spine=k.edge(20),roof=real.frame(spine,k.y0),at=(s,o)=>spine.at(s-spine.L/2,o)
 const upper=[at(-44,0),at(-41,21),at(-34,25),at(-30,25),at(-12,27),at(-8,18),at(-5,0)]
 const slab=plain(0xd6d4ca,.85,0)
 real.plate(hall,k.y0+4.55,.39,slab)
 // 뒤쪽 두 동은 2층까지만 돌출된다.
 for(const wing of [k.pick(1,2,3,4,5),k.pick(6,7,8,9)]){
  k.mass(wing,0,7.66,{all:null},{autoRoof:false,cope:null,roof:0xbbb9af})
  for(let j=0;j<4;j++){
   const e=k.edge(j,wing),F=real.frame(e,k.y0),L=e.L/2,holes=[]
   const n=Math.floor(e.L/3.7)
   for(let i=0;i<n;i++){
    const s=(i+.5)*e.L/n-L
    for(const y of [1.15,5])holes.push([s-.69,s+.69,y,y+1.78,[y+1.25]])
   }
   real.wall(F,-L,L,-1,7.87,holes,{skin:masonry('ashlar',0xa36b5c),floor:3.85})
   real.bar(F,0,-.12,7.87,e.L+.11,.12,.52,white)
  }
 }
 for(const [p,h] of [[main,15.4],[upper,10.6]])k.mass(p,0,h,{all:null},{autoRoof:false,cope:null,roof:0x999d94})
 for(let j=0;j<main.length;j++){
  const e=k.edge(j,main),F=real.frame(e,k.y0),L=e.L/2,holes=[]
  const through=j===0||j===4,start=j===9?3:through?2:0,n=Math.floor(e.L/4.1)
  if(j!==8)for(let i=0;i<n;i++){
   const s=(i+.5)*e.L/n-L
   for(let f=start;f<4;f++){
    const y=f*3.85
    for(const a of [-1.19,.13])holes.push([s+a,s+a+1.06,y+.72,y+3.21,[y+2.58]])
   }
  }
  if(through){
   const coords=[7,15].map(s=>{const [x,z]=at(s,0),[u,v]=e.at(0);return (x-u)*Math.cos(e.r)-(z-v)*Math.sin(e.r)}).sort((a,b)=>a-b)
   for(const [a,b] of [[-L,coords[0]],[coords[1],L]]){
    real.curtain(F,a,b,[[.1,2.98,0],[2.98,3.85,1],[3.85,4.68,1],[4.68,6.85,0],[6.85,7.36,1]],{frame:rail,pitch:1.34,floors:[0,3.85]})
    real.bar(F,(a+b)/2,-.12,-.9,b-a,1,.31,rail)
   }
  }
  real.wall(F,-L,L,j===9?10.4:through?7.36:-1,15.72,holes,{skin,inset:.29,floor:3.85})
  for(let f=start+1;f<=4;f++)real.bar(F,0,0,f*3.85-.18,e.L,.15,.23,white)
  real.bar(F,0,-.2,15.72,e.L+.08,.09,.63,rail)
 }
 // 통로는 앞뒤 외벽 모두 비우고 천장, 양쪽 벽, 바닥을 잇는다.
 const passage=[at(7,-19),at(15,-19),at(15,1),at(7,1)]
 k.open(passage)
 real.plate([at(7,-18.3),at(15,-18.3),at(15,0),at(7,0)],k.y0+7.36,.34,slab)
 real.bar(roof,11-spine.L/2,-9,-.12,8,.21,18.4,0xaf8370)
 for(const s of [6.78,15.22])real.bar(roof,s-spine.L/2,-9,-.6,.44,8.02,18,0x995345)
 for(const o of [-3,-9,-15])real.bar(roof,11-spine.L/2,o,7.29,2.3,.07,.25,0xf3f2dc)
 // 아래층 외벽과 위층 유리동 사이를 걸을 수 있는 테라스로 남긴다.
 const terrace=[...hall,...upper.slice().reverse()]
 k.open(terrace)
 platforms.push((x,z)=>{if(inside(hall,x,z)&&!inside(upper,x,z))return k.y0+4.94})
 function guard(F,a,b){
  if(b<=a)return
  const n=Math.ceil((b-a)/1.38)
  for(let i=0;i<=n;i++)real.bar(F,a+(b-a)*i/n,-.1,4.94,.052,1.08,.07,rail)
  for(const h of [5.09,5.53,6])real.bar(F,(a+b)/2,-.1,h,b-a,.05,.065,rail)
 }
 for(let j=0;j<upper.length;j++){
  const e=k.edge(j,upper),F=real.frame(e,k.y0),L=e.L/2
  if(j===6){
   real.bar(F,0,-.1,4.94,e.L,5.66,.2,white)
   continue
  }
  real.curtain(F,-L,L,[[4.94,5.72,1],[5.72,7.05,0],[7.05,8.4,0],[8.4,9.75,0],[9.75,10.6,1]],{pitch:1.22,frame:0xc3cbcb,floors:[4.94],deep:.21})
  real.bar(F,0,.04,10.58,e.L+.35,.32,.55,0xcbd1d0)
  real.bar(F,0,0,10.9,e.L+.42,.07,.72,white)
  for(const h of [5.72,8.4,9.75])real.bar(F,0,.12,h,e.L,.065,.21,0xd4dbda)
 }
 for(let j=11;j<=19;j++){
  const e=k.edge(j),F=real.frame(e,k.y0),L=e.L/2
  real.bar(F,0,-.12,-.9,e.L,1.1,.35,rail)
  real.curtain(F,-L,L,[[.18,2.78,0],[2.78,3.45,0],[3.45,4.55,1]],{pitch:1.43,frame:rail,shade:.78})
  real.bar(F,0,0,4.55,e.L+.22,.39,.64,white)
  if(j===12){guard(F,-L,2.6);guard(F,5.8,L)}
  else if(j===17)guard(F,-L,L-1.45)
  else if(j===18)guard(F,-L+2.3,L)
  else guard(F,-L,L)
  real.soft(F,-L,L,4.54,3.76,.08,.36)
  const n=Math.ceil(e.L/5.8)
  for(let i=0;i<n;i++){
   const s=-L+i*e.L/n
   if(j===17&&Math.abs(s)<2.35||j===12&&Math.abs(s-2)<1.95)continue
   real.bar(F,s,.08,-.5,.24,5.06,.29,0xc6c8c5)
  }
 }
 // 항공사진의 본동 옥상 구획과 식당 쪽 반원형 턱. 높이와 설비 세부는 추정.
 for(let i=0;i<5;i++){
  const s=-spine.L/2-32+i*7.1
  for(const o of [-4,-12]){
   real.bar(roof,s,o,15.41,6.55,.14,5.8,0xbcb6a8)
   for(const a of [-3,3])real.bar(roof,s,o+a,15.42,6.8,.36,.16,white)
   real.bar(roof,s-3.32,o,15.42,.17,.36,6,white)
  }
 }
 for(const s of [-25,-12,8]){
  real.bar(roof,s,-8,15.41,4.8,1.32,12,0xb5b6af)
  real.bar(roof,s,-8,16.73,5.06,.16,12.3,white)
  for(let i=-5;i<=5;i++)real.bar(roof,s,-8+i,16.89,4.74,.044,.07,rail)
 }
 // 브이월드 북동·상공 화면의 두 줄 경사 패널과 가운데 옥탑
 real.bar(roof,8-spine.L/2,-9,15.42,3.9,2.9,16,0xa36b5c)
 real.bar(roof,8-spine.L/2,-9,18.32,4.15,.16,16.36,white)
 for(const s of [45,49.6]){
  const frame=s-spine.L/2
  for(const o of [-14,-9,-4]){
   real.bar(roof,frame+1.72,o,15.4,.11,2.12,.11,rail)
   real.bar(roof,frame-1.72,o,15.4,.11,.49,.11,rail)
  }
  for(let i=0;i<12;i++){
   const o=-15.6+i*1.2
   for(const a of [-1,1]){
    const h=16.73+a*.48
    const [x,z]=spine.at(frame+a,o)
    dummy.position.set(x,k.y0+h,z)
    dummy.rotation.set(0,spine.r,Math.atan(.48),'YXZ')
    dummy.scale.set(2.18,.09,1.17);dummy.updateMatrix()
    real.bars.push([dummy.matrix.clone(),i%2?0x324962:0x394f69])
    dummy.rotation.order='XYZ'
   }
  }
 }
 const arc=t=>spine.at(-spine.L/2-24+15*Math.cos(t),15*Math.sin(t))
 for(let i=0;i<32;i++){
  const a=arc(i*Math.PI/32),b=arc((i+1)*Math.PI/32)
  const segment=real.span(a,b,spine.at(-spine.L/2-20,0),k.y0)
  real.bar(segment,0,0,10.6,segment.L+.02,.45,.22,white)
 }
 // 암벽 양쪽의 꺾인 판과 홀드를 한 메시에 묶는다. 각 홀드는 해당 삼각면 위에 놓는다.
 const e=k.edge(10),F=real.frame(e,k.y0),pos=[],rgb=[]
 const point=(s,y,o)=>{const [x,z]=e.at(s,o);return new T.Vector3(x,k.y0+y,z)}
 function tri(a,b,c,color){
  for(const p of [a,b,c]){pos.push(p.x,p.y,p.z);rgb.push(color.r,color.g,color.b)}
 }
 let seed=11
 const noise=()=>((seed=seed*16807%2147483647)/2147483647)
 const tones=[0x776457,0x9a8872,0x686969,0xaf735b,0x637986,0xb8afa0]
 function panel(a,b,c){
  tri(a,b,c,new T.Color(0xbdbab5).multiplyScalar(.84+.2*noise()))
  const u=b.clone().sub(a),v=c.clone().sub(a),normal=u.clone().cross(v)
  const count=Math.round(normal.length()*2.45)
  normal.normalize()
  if(normal.z<0)normal.negate()
  const right=u.clone().normalize(),up=normal.clone().cross(right)
  for(let i=0;i<count;i++){
   let x=noise(),y=noise()
   if(x+y>1){x=1-x;y=1-y}
   const p=a.clone().addScaledVector(u,x).addScaledVector(v,y),r=.042+noise()**3*.127
   const tip=p.clone().addScaledVector(normal,r*.83),color=new T.Color(tones[Math.floor(noise()*tones.length)])
   const ring=Array.from({length:5},(_,j)=>p.clone().addScaledVector(right,r*Math.cos(j*1.257)).addScaledVector(up,r*.77*Math.sin(j*1.257)))
   ring.forEach((q,j)=>tri(q,ring[(j+1)%5],tip,color))
  }
 }
 const side=new T.Color(0x999791)
 for(const sign of [-1,1]){
  let prev
  for(const [y,...depths] of [[.24,.42,.46,.48,.4],[3,.65,.85,.63,.57],[5.2,.86,1.38,1.2,.94],[8,.94,1.06,1.6,1.04],[10.8,1.2,1.85,1.25,1.35],[13.6,1.76,2.1,2.56,1.89],[15.58,2.55,2.85,2.82,2.66]]){
   const row=depths.map((d,i)=>point(sign*(2+i*2.42),y,d*(sign<0?1:.83)))
   if(prev){
    for(let i=0;i<3;i++){
     panel(prev[i],prev[i+1],row[i]);panel(row[i],prev[i+1],row[i+1])
    }
    for(const i of [0,3]){
     const s=sign*(2+i*2.42),a=point(s,prev[i].y-k.y0,0),b=point(s,y,0)
     tri(a,b,row[i],side);tri(a,row[i],prev[i],side)
    }
   }
   prev=row
  }
  real.bar(F,sign*5.63,.26,-.25,7.26,.51,.58,0x666866)
  const d=sign<0?3.12:2.64
  real.bar(F,sign*5.63,d/2,15.57,7.55,.23,d,white)
  real.bar(F,sign*5.63,d+.07,15.76,7.68,.095,.29,rail)
  for(let i=0;i<4;i++)real.bar(F,sign*(2.8+i*1.87),d-.1,15.33,.09,.32,.29,0x515455)
 }
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));geom.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geom.computeVertexNormals()
 const cliff=new T.Mesh(geom,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.93}))
 cliff.castShadow=cliff.receiveShadow=true;real.add(cliff)
 for(let i=0;i<4;i++){
  const y=i*3.85
  real.curtain(F,-1.92,1.92,[[y+.17,y+2.61,0],[y+2.61,y+3.52,1]],{o:.13,pitch:.96,floors:[y]})
  real.bar(F,0,.72,y+3.54,4,.31,1.54,white)
  real.soft(F,-1.94,1.94,y+3.54,y+2.36,.22,.55)
  if(i){
   for(let j=-12;j<=12;j++)real.bar(F,j*.16,1.42,y,.032,1.02,.035,rail)
   real.bar(F,0,1.42,y+1,4,.065,.08,rail)
  }
 }
 // 브이월드 확대 화면과 로드뷰 2·11·21. 수목 중심, 시설 간격과 수종은 사진 비례 추정.
 const [mx,mz]=e.at(0,0),g=gateFrame(mx,mz,e.r),eastCourt=gateFrame(...at(0,0),spine.r)
 const southPlaza=[g.at(-21,-.1),g.at(39,-.1),g.at(39,30),g.at(-21,30)]
 const entryPlaza=[at(-7,0),at(25,0),at(25,29),at(-7,29)]
 const gardenWalk=[at(-45,28.5),at(20,28.5),at(20,55),at(-45,55)]
 land.paved.push((x,z)=>inside(southPlaza,x,z)||inside(entryPlaza,x,z)||inside(gardenWalk,x,z))
 platforms.push((x,z)=>{if(inside(gardenWalk,x,z))return level(x,z)+.235})
 land.extra.push(()=>{
  function plaza(frame,u,v,front){
   frame.apron({u,v,roads:[],side:'#a45e4c',tile:[.32,.16],draw:({c})=>{
    const fill=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
    for(let x=u[0];x<u[1];x+=4.5)for(let y=v[0];y<v[1];y+=4.5){
     fill(x,y,4.5,.65,'rgba(224,163,111,.58)')
     fill(x,y,.65,4.5,'rgba(224,163,111,.58)')
     fill(x+.05,y+.05,.55,.55,'#814937');fill(x+.14,y+.14,.37,.37,'#d8a17c')
    }
    if(front){
     for(let i=0;i<100;i++)for(let j=0;j<7;j++)fill(-21+i*.6,24+j*.6,.585,.585,['#b9b9b3','#c9c8c0','#afafaa'][(i*17+j*i+j)%3])
     fill(-9.4,0,18.8,5.2,'#47514e')
     for(let i=-9;i<=9;i++)fill(i,0,.018,5.2,'#303c39')
     for(let j=1;j<=5;j++)fill(-9.4,j,18.8,.018,'#303c39')
    }
   }})
   const bounds=[frame.at(u[0],v[0]),frame.at(u[1],v[0]),frame.at(u[1],v[1]),frame.at(u[0],v[1])]
   platforms.push((x,z)=>{if(inside(bounds,x,z))return level(x,z)+.235})
  }
  plaza(g,[-21,39],[0,29.5],true)
  plaza(eastCourt,[-6,24],[0,28.5],false)
  // 두 줄의 소나무. 수관을 묶어서 그리며 기둥과 지지목은 각 식재함 높이에 맞춘다.
  const pines=[[-16,9,8.1],[-11,12,9.5],[-5,13,7.9],[6,13,9.2],[11,13,8.3],[18,13,8.9],
   [-17,20,7.7],[-10,20,8.8],[-3,20,9.8],[8,20,9.1],[16,20,8.2],[23,20,9.7],[32,20,8.6],[37,20,7.6]]
  const foliage=new T.MeshStandardMaterial({map:leafTexture(true),alphaTest:.42,side:T.DoubleSide,vertexColors:true,roughness:.95})
  matte(foliage)
  const crowns=new T.InstancedMesh(crownGeometry('pine'),foliage,pines.length)
  pines.forEach(([u,v,h],i)=>{
   const [x,z]=g.at(u,v),y=level(x,z)+.235
   part(x,y,z,1.8,.25,1.8,0x98958b,e.r)
   part(x,y+.25,z,1.56,.025,1.56,0x625039,e.r)
   part(x,y+.25,z,.27,h*.68,.27,0x674939,e.r,pole)
   for(let j=0;j<5;j++){
    const r=i*1.9+j*2.4
    beam([x,y+h*(.53+j*.03),z],[x+Math.cos(r)*h*.155,y+h*(.68+j*.026),z+Math.sin(r)*h*.155],.098,0x644934)
    if(j<3&&i%3===1)beam([x+.95*Math.cos(j*2.094),y+.25,z+.95*Math.sin(j*2.094)],[x,y+2.25,z],.073,0x8c724f)
   }
   dummy.position.set(x,y,z);dummy.rotation.set(0,i*2.38,0);dummy.scale.set(.74*h,h,.74*h);dummy.updateMatrix()
   crowns.setMatrixAt(i,dummy.matrix);crowns.setColorAt(i,new T.Color(i%2?0x9fb79c:0xb7c8ae))
  })
  crowns.castShadow=crowns.receiveShadow=true;model.add(crowns)
  // 암벽 양쪽 테이블과 등받이 없는 나무살 벤치
  for(const [u,v] of [[-13,5],[13,6],[20,5]]){
   g.parasol(u,v,0xf2ebd8)
   g.put(u,v,.94,1.62,.08,.75,0xad9472)
   for(const a of [-.58,.58])g.put(u+a,v,0,.09,.94,.57,0x535957)
   for(const side of [-1,1]){
    const q=v+side*.78
    for(let i=-1;i<=1;i++)g.put(u,q+i*.121,.64,1.75,.05,.109,0x946340)
    for(const a of [-.65,.65])g.put(u+a,q,0,.075,.65,.36,0x474d4c)
   }
  }
  // 광장 바깥 보행등. 위가 벌어지는 프레임 안쪽에 확산판을 둔다.
  for(const u of [-13.5,34.5]){
   const v=21.7
   g.put(u,v,0,.26,.61,.26,0x484b47,pole);g.put(u,v,.6,.116,3.35,.116,0x696d68,pole)
   for(const a of [-1,1])g.bar([u,v,3.86],[u+a*.43,v,4.65],.055,0x606461)
   g.put(u,v,4.54,.76,.1,.42,0xf3efe0);g.put(u,v,4.64,.95,.09,.54,0x525856)
  }
  // 식당동 창 아래의 낮은 생울타리와 동쪽 입구 양옆 녹지
  const trees=[]
  function bed(frame,u,v,w,d,high){
   const [x,z]=frame.at(u,v),y=level(x,z)
   part(x,y,z,w,.32,d,0xb0aba0,frame.r)
   part(x,y+.32,z,w-.28,.04,d-.28,0x697940,frame.r)
   for(let a=.55;a<w-.25;a+=.78)for(const b of [-1,1]){
    const [p,q]=frame.at(u-w/2+a,v+b*(d/2-.54))
    bushes.push([p,q,.87,1.05])
   }
   if(high)trees.push([x,z])
  }
  const flower=gateFrame(...south.at(0),south.r)
  bed(flower,-7.1,1.53,7.7,2.85,true);bed(flower,8.7,1.58,5.2,2.9,true)
  bed(eastCourt,2.1,3.6,6.4,5.7,true);bed(eastCourt,20,4.2,7.1,6.4,true)
  bed(eastCourt,-1,25.3,4.1,3.5,true)
  const windows=gateFrame(...k.edge(16).at(0),k.edge(16).r)
  for(const a of [-8,-2,4,9])bed(windows,a,1.46,4.6,2.5,true)
  // 식당동 맞은편의 사각 정원. 30·52·53·54·87번 길 사이에만 놓는다.
  const gardens=[[-42,-35,35,50],[-28,-11,35,50],[-2,13,34,50]]
  eastCourt.apron({u:[-45,20],v:[28.5,55],roads:[],side:'#9d5c50',tile:[.32,.16],draw:({c})=>{
   for(let a=-44;a<20;a+=2.8)for(let b=29;b<55;b+=2.8){
    c.fillStyle='#bc8870';c.fillRect(a,b,.36,.36)
   }
   for(const [l,r,m,n] of gardens){
    c.fillStyle='#b7afa1';c.fillRect(l-.2,m-.2,r-l+.4,n-m+.4)
    c.fillStyle='#7d884b';c.fillRect(l,m,r-l,n-m)
    for(let i=0;i<1600;i++){
     c.fillStyle=i%2?'#818c51':'#757f47'
     c.fillRect(l+noise()*(r-l-.25),m+noise()*(n-m-.25),.23,.23)
    }
   }
  }})
  for(const [l,r,m,n] of gardens){
   for(const a of [l,r]){
    eastCourt.put(a,(m+n)/2,0,.18,.36,n-m,0xbdb6a8)
    for(let b=m+.5;b<n;b+=.8)bushes.push([...at(a===l?a+.55:a-.55,b),.8,1.02])
   }
   for(const b of [m,n])eastCourt.put((l+r)/2,b,0,r-l,.36,.18,0xbdb6a8)
   for(const [a,b] of [[l+2.1,m+3],[r-2,n-3],[l+2.5,n-5]])trees.push(at(a,b))
   for(let i=0;i<15;i++)bushes.push([...at(l+1.4+noise()*3,m+1.3+noise()*3),.72+noise()*.66,1.43])
  }
  // 동쪽 벤치 네 자리. 좌판의 장변은 생울타리와 나란하다.
  for(const v of [37,40.1,43.2,46.3]){
   for(let j=0;j<4;j++)eastCourt.put(-10.36+.122*j,v,.63,.107,.06,1.67,0x926845)
   for(const a of [-.64,.64])eastCourt.put(-10.18,v+a,0,.46,.64,.068,0x424b4a)
  }
  plantTrees(trees)
 })
 // 남측 계단은 외벽에 직각으로 내려간다. 보행 높이와 디딤판이 같은 간격을 사용한다.
 const south=k.edge(12),entrance=4.2,width=3.2,run=12.18
 const stair=[south.at(entrance-width/2,0),south.at(entrance+width/2,0),south.at(entrance+width/2,run),south.at(entrance-width/2,run)]
 const [sx,sz]=south.at(entrance)
 platforms.push((x,z)=>{
  if(!inside(stair,x,z))return
  const d=((x-sx)*Math.sin(south.r)+(z-sz)*Math.cos(south.r))*south.sign
  return k.y0+4.94*(29-Math.floor(d/run*29))/29
 })
 land.paved.push((x,z)=>inside(stair,x,z))
 for(let i=0;i<29;i++){
  const d=(i+.5)*run/29,y=4.94*(29-i)/29
  k.box(12,entrance,d,y-.21,width,.21,.425,0xb9b9b3)
  k.box(12,entrance,d+.16,y,width,.012,.055,0x777e7c)
 }
 for(const a of [-1,1]){
  const s=entrance+a*(width/2-.06)
  const line=(d,h)=>{const [x,z]=south.at(s,d);return [x,k.y0+h+4.94*(1-d/run),z]}
  for(const h of [-.28,.14,1.06])beam(line(0,h),line(run,h),h<0?.38:.065,rail,h<0?.2:.065)
  for(let i=0;i<=10;i++){
   const d=run*i/10
   beam(line(d,-.16),line(d,1.06),.062,rail)
  }
  for(let i=0;i<29;i++)k.box(12,s,(i+.5)*run/29,4.94*(29-i)/29,.03,.93,.415,0x95bdb6,glassBox)
 }
 k.door(17,0,.22,{known:true,w:4.4,canopy:2.4});k.door(12,2,.17,{main:false})
 // 양쪽 테라스의 작은 입구. 문 폭과 차양 길이는 사진 비례 추정.
 for(const [j,s] of [[0,4.7],[4,1.9]]){
  k.door(j,s,.12,{main:false,y:4.94,w:3,canopy:1.65,trim:0x828c8c},upper)
  for(const a of [-1,1])k.box(j,s+a*1.76,.76,4.94,.22,3.04,1.56,white,cube,upper)
  k.box(j,s,.76,7.96,3.82,.17,1.75,white,cube,upper)
 }
 const east=k.edge(18),s=.45-east.L/2
 k.box(18,s,1.05,4.68,3.65,.26,2.1,0xb7b8b4)
 const [x,z]=east.at(s,1.05)
 platforms.push((a,b)=>{const u=a-x,v=b-z
  if(Math.abs(u*Math.cos(east.r)-v*Math.sin(east.r))<=1.825&&Math.abs(u*Math.sin(east.r)+v*Math.cos(east.r))<=1.12)return k.y0+4.94
 })
}
// 12 컨벤션센터: 짙은 회색 타일과 수평창, 검은 테두리 유리, 북쪽 유리탑
designs[27]=k=>{
 // 본동 남동벽(변 8)을 기준으로 u는 북동쪽, v는 안쪽(북서). 브이월드 19방향과 공식 정면 사진 대조, 높이는 실사 표면 높이 측정
 const e=k.edge(8),h=e.L/2,at=(u,v)=>e.at(u-h,-v),box=(a,b,c,d)=>[at(a,c),at(b,c),at(b,d),at(a,d)]
 // 두 점(u,v) 사이 벽. 안쪽 점 q를 넘긴다. s는 첫 점에서 잰 거리로 쓴다
 const side=(a,b,q)=>{const f=real.span(at(...a),at(...b),at(...q),k.y0);return {f,L:f.L/2}}
 const stone=masonry('ashlar',0xd6d5cf),dark=plain(0x5b5f62,.5,.35),clad=plain(0x74787a,.5,.35),brown=masonry('ashlar',0x6d5a55),roof=plain(0xbdb5a4,.95,0),pale=plain(0xdfe2e2,.6,.15),deck=plain(0x8e9395,.5,.4)
 const T1=4.8,FL=4.7,H=T1+FL*4,P=H+.55,floors=[0,1,2,3].map(i=>T1+i*FL),edge=0xcfcec8,steel=0x565c5f
 // 충돌과 지붕 덩어리
 k.mass(box(-12.1,34.9,0,18.2),0,H,{all:null},{autoRoof:false,cope:null,roof:0xb9b1a0})
 k.mass(box(-18.2,-12.1,9.8,18.2),0,H,{all:null},{autoRoof:false,cope:null,roof:0xb9b1a0})
 k.mass(box(-12.1,0,-2.36,0),0,H-.3,{all:null},{autoRoof:false,cope:null,roof:0x9a9d9c})
 k.mass(box(46.2,78.7,-8.9,23),0,9.8,{all:null},{autoRoof:false,cope:null,roof:0xb9b1a0})
 k.mass(box(34.9,45.85,5,18.2),0,9.6,{all:null},{autoRoof:false,cope:null,roof:0x9ea19d})
 // 난간벽 윗면
 const cap=(a,b,q,y,w=.42)=>{const {f,L}=side(a,b,q);real.bar(f,0,-w/2+.06,y,L*2+.1,.14,w,edge)}
 // 띠창 벽. list=[왼쪽,오른쪽] 창 묶음, 안에 세로 창틀을 세운다
 const ribbon=({f,L},s0,s1,list,{lo=T1,skin=stone,sill=1,top=3.3}={})=>{
  const holes=[];for(const y of floors)for(const [a,b] of list)holes.push([a,b,y+sill,y+top,[y+top-.62]])
  real.wall(f,s0,s1,lo,P,holes,{skin,depth:.42,inset:.24,floor:FL})
  for(const [a,b,c,d] of holes){const n=Math.max(2,Math.round((b-a)/1.15));for(let i=1;i<n;i++)real.bar(f,lerp(a,b,i/n),-.2,c,.06,d-c,.1,0x4a5255)}
 }
 // 남동 정면: 묶음 창 셋, 줄눈 하나, 짙은 틀의 사각창, 북동 끝 유리 계단탑
 {
  const a=side([0,0],[29.6,0],[10,9]),b=-a.L,S=u=>b+u
  ribbon(a,-a.L,a.L,[[1.2,7],[8.3,14.1],[15.4,21.2]].map(q=>q.map(S)))
  for(const y of floors){
   real.bar(a.f,S(11),.05,y+.86,21,.12,.2,0xb8b7b1);real.bar(a.f,S(11),.05,y+3.32,21,.12,.2,0xb8b7b1)
   real.pane(a.f,S(24.4),S(28.2),y+1,y+3.25,.03,0,y,FL,.7);k.box(8,26.3-h,.06,y+.92,4,.12,.22,steel);k.box(8,26.3-h,.06,y+3.22,4,.12,.22,steel)
   for(const u of [24.4,25.3,27.3,28.2])real.bar(a.f,S(u),.07,y+.92,.12,2.42,.2,steel)
  }
  real.bar(a.f,S(22.9),.03,T1,.16,P-T1,.1,0x8f9191)
  k.sign(8,26.3-h,.12,H-.35,'12',1.15,'#8b8371')
  // 1층은 안쪽 유리와 돌기둥, 위에는 경사 받침이 있는 긴 차양
  real.curtain(a.f,-a.L,a.L,[[0,.5,1,.6],[.5,3,0],[3,T1,1,.7]],{pitch:1.85,frame:steel})
  for(let i=0;i<=8;i++){
   const s=lerp(-a.L+.4,a.L-.4,i/8);real.bar(a.f,s,.12,-.3,.62,T1+.3,.5,0xc4c3bd)
   const [x,z]=a.f.at(s,.3),[u,w]=a.f.at(s,2.3);beam([x,k.y0+1.5,z],[u,k.y0+3.42,w],.17,0x7d8385)
  }
  real.bar(a.f,0,1.3,3.45,a.L*2+.4,.2,2.6,0xb4b3aa);real.bar(a.f,0,2.62,3.4,a.L*2+.5,.34,.12,0x8a8f90);real.soft(a.f,-a.L,a.L,3.4,1.6,.06,.45)
 }
 // 남서쪽 유리 돌출부: 짙은 금속 틀 안에 네 층
 {
  const a=side([-12.1,-2.36],[0,-2.36],[-6,4]),L=a.L,rows=[]
  for(const y of floors)rows.push([y,y+.9,1,.8],[y+.9,y+3.3,0],[y+3.3,y+FL,2])
  rows.at(-1)[1]=H-.8
  real.curtain(a.f,-L+.75,L-.75,rows,{o:-.2,floors,pitch:1.33,frame:0x5f686b,open:.06})
  real.curtain(a.f,-L+.75,L-.75,[[0,.5,1,.6],[.5,3,0],[3,T1,1,.7]],{o:-.3,pitch:1.78,frame:steel})
  for(const s of [-L+.36,L-.36])real.bar(a.f,s,-.08,-.3,.72,H+.3,.6,0x65696b)
  real.bar(a.f,0,-.08,H-.8,L*2,.8,.6,0x65696b)
  for(const y of floors)real.bar(a.f,0,.02,y-.12,L*2-1.4,.2,.3,0x5f686b)
  for(const u of [-12.1,0]){const b=side([u,-2.36],[u,0],[-6,-1]);real.wall(b.f,-b.L,b.L,-.4,H,[],{skin:clad,depth:.25})}
 }
 // 북동 끝 유리 계단탑과 짙은 모서리 벽
 {
  const a=side([29.6,0],[34.9,0],[32,6]),L=a.L,rows=[[0,3.2,0]];for(let y=3.2;y<26.3;y+=1.95)rows.push([y,Math.min(y+1.95,26.6),Math.round(y/1.95)%2?0:2,.8])
  k.mass(box(29.6,34.9,0,5),H,26.6,{all:null},{autoRoof:false,cope:null,roof:0x9a9d9c})
  real.curtain(a.f,-L+.5,L-1.3,rows,{o:-.12,pitch:1.16,frame:0x4d5558})
  real.bar(a.f,-L+.25,-.05,0,.5,26.6,.5,0x5b5f62);real.bar(a.f,L-.65,-.05,0,1.3,26.6,.5,0x5b5f62);real.bar(a.f,0,-.1,26.4,L*2+.2,.4,.6,0x5b5f62)
  const b=side([34.9,0],[34.9,5],[30,3]);real.wall(b.f,-b.L,b.L,-.4,26.8,[],{skin:dark,depth:.3})
  const c=side([29.6,0],[29.6,5],[32,3]);real.wall(c.f,-c.L,c.L,H,26.8,[],{skin:dark,depth:.3})
  const d=side([29.6,5],[34.9,5],[32,3]);real.wall(d.f,-d.L,d.L,H,26.8,[],{skin:dark,depth:.3})
 }
 // 북서면: 묶음 창 여섯, 가운데 줄눈, 북동쪽 짙은 세로 벽
 {
  const a=side([-18.2,18.2],[30.6,18.2],[5,9]),L=a.L,list=[];for(let i=0;i<7;i++)list.push([-L+1.5+i*6.75,-L+6.9+i*6.75])
  ribbon(a,-L,L,list)
  for(const y of floors)for(const q of [.86,3.32])real.bar(a.f,0,.05,y+q,L*2-2,.12,.2,0xb8b7b1)
  real.bar(a.f,-L+1.5+4*6.75-.68,.03,T1,.16,P-T1,.1,0x8f9191)
  const low=[];for(let i=0;i<13;i++)low.push([-L+1.4+i*3.65,-L+4.1+i*3.65,.95,3.2,[2.5]])
  real.wall(a.f,-L,L,-.8,T1,low,{skin:masonry('ashlar',0x8d8f8f),depth:.42,inset:.24})
  const b=side([30.6,18.2],[34.9,18.2],[32,9]);real.wall(b.f,-b.L,b.L,-.8,25.8,[],{skin:dark,depth:.5})
  k.mass(box(30.6,34.9,14.6,18),H,25.6,{all:null},{autoRoof:false,cope:null,roof:0x9a9d9c})
  for(const [p,q,m] of [[[30.6,14.6],[30.6,18.2],[32,16]],[[30.6,14.6],[34.9,14.6],[32,16]],[[34.9,14.6],[34.9,18.2],[32,16]]]){const c=side(p,q,m);real.wall(c.f,-c.L,c.L,H,25.8,[],{skin:dark,depth:.3})}
 }
 // 남서 끝: 흰 벽, 다섯 층 바깥계단, 앞쪽 날개벽
 {
  const a=side([-18.2,9.8],[-18.2,18.2],[-14,14]);real.wall(a.f,-a.L,a.L,-1.8,P,[],{skin:stone,depth:.4})
  const b=side([-18.2,9.8],[-12.1,9.8],[-15,14]);real.wall(b.f,-b.L,b.L,-1.8,P,[],{skin:stone,depth:.4})
  const c=side([-12.1,0],[-12.1,9.8],[-8,5]),doors=[0,...floors].map(y=>[-1.1,.1,y+.05,y+2.2,[]])
  real.wall(c.f,-c.L,c.L,-.8,P,doors,{skin:masonry('ashlar',0xb9b8b3),depth:.35,sill:false})
  const w=side([-18.2,.25],[-12.1,.25],[-15,3]),holes=floors.map(y=>[-w.L+1.6,-w.L+4.5,y+.95,y+2.7,[]])
  // 날개벽 구멍에는 유리가 없다
  {const sh=new T.Shape([[-w.L,-1.8],[w.L,-1.8],[w.L,P],[-w.L,P]].map(q=>new T.Vector2(...q)));for(const [l,r,y0,y1] of holes)sh.holes.push(new T.Path([[l,y0],[r,y0],[r,y1],[l,y1]].map(q=>new T.Vector2(...q))))
   const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:false}).translate(0,0,-.25),stone),[x,z]=w.f.at(0,0);m.position.set(x,k.y0,z);m.rotation.y=w.f.r;m.castShadow=m.receiveShadow=true;real.add(m)}
  const r=side([-18.2,0],[-18.2,2.3],[-15,1]);real.wall(r.f,-r.L,r.L,-1.8,P,[],{skin:stone,depth:.4})
  // 계단: 층마다 안쪽 참과 바깥 참 사이를 두 번 꺾는다
  const slab=plain(0xe3e2dc,.85,0),levels=[0,...floors]
  levels.forEach((y,i)=>{
   if(i)real.plate(box(-14.2,-12.2,2.4,9.7),k.y0+y-.2,.2,slab)
   if(i===levels.length-1)return
   const next=levels[i+1],mid=(y+next)/2,go=(u,y0,v0,y1,v1)=>{
    for(let n=0;n<12;n++){const t=(n+.5)/12,[x,z]=at(u,lerp(v0,v1,t));part(x,k.y0+lerp(y0,y1,(n+1)/12)-.17,z,1.9,.17,Math.abs(v1-v0)/12+.03,0xd3d2cb,e.r)}
    for(const d of [-.95,.95]){const [x,z]=at(u+d,v0),[X,Z]=at(u+d,v1);beam([x,k.y0+y0+.45,z],[X,k.y0+y1+.45,Z],d<0?.16:.08,0xe3e2dc,d<0?.16:.08);beam([x,k.y0+y0+.95,z],[X,k.y0+y1+.95,Z],.06,0x8d9496)}
   }
   go(-13.2,y,3.6,mid,8);go(-15.4,mid,8,next,3.6)
   real.plate(box(-16.4,-12.2,8,9.7),k.y0+mid-.2,.2,slab);real.plate(box(-16.4,-12.2,2.4,3.6),k.y0+next-.2,.2,slab)
   const g=side([-16.5,2.4],[-16.5,9.7],[-14,6])
   for(const [Y,s0,s1] of [[mid,1.95,3.65],[next,-3.65,-2.45]])real.bar(g.f,(s0+s1)/2,0,Y-.25,s1-s0,1.3,.12,0xe3e2dc)
  })
  k.mass(box(-18.2,-12.1,0,9.8),H-.2,H+.1,{all:null},{autoRoof:false,cope:null,roof:0xb9b1a0,soffit:0xbdbcb6})
  for(const [p,q] of [[[-18.2,2.3],[-18.2,9.8]]]){const c2=side(p,q,[-15,5]);real.wall(c2.f,-c2.L,c2.L,H-.5,P,[],{skin:stone,depth:.4})}
  const blocks=[];for(let u=-17.8;u<-12;u+=1.1)blocks.push([...at(u,.25),.55]);(k.posts??=[]).push(...blocks,[...at(-18,1.4),.5])
 }
 // 북동 유리 상자: 2층부터 연결부 위로 나온다
 {
  k.mass(box(34.9,39,7,18.2),9.5,23.8,{all:null},{autoRoof:false,cope:null,roof:0xb9b1a0,soffit:0x7c8384})
  const rows=[];for(const y of floors.slice(1))rows.push([y,y+.95,1,.85],[y+.95,y+3.2,0],[y+3.2,y+FL,2]);rows.at(-1)[1]=24
  for(const [a,b] of [[[39,7],[39,18.2]],[[34.9,18.2],[39,18.2]],[[34.9,7],[39,7]]]){
   const c=side(a,b,[36.5,12]);real.curtain(c.f,-c.L,c.L,rows,{floors:floors.slice(1),pitch:1.25,frame:0x6f7c80});for(const y of [9.5,...floors.slice(2)])real.bar(c.f,0,.05,y-.1,c.L*2+.1,.2,.3,0x6f7c80);real.bar(c.f,0,0,23.9,c.L*2+.3,.35,.5,edge)
  }
  const b=side([34.9,5],[34.9,14.6],[30,10]);real.wall(b.f,-b.L,b.L,H-.2,P,[],{skin:stone,depth:.4})
  const c=side([34.9,5],[34.9,7],[30,6]);real.wall(c.f,-c.L,c.L,9.5,P,[],{skin:dark,depth:.35})
 }
 // 옥탑과 옥상 설비. 상공 사진의 자리를 따른다
 {
  k.mass(box(19.6,29.6,4,15.6),H,26.4,{all:null},{autoRoof:false,cope:null,roof:0xe6e8e8})
  for(const [a,b] of [[[19.6,4],[29.6,4]],[[19.6,15.6],[29.6,15.6]],[[19.6,4],[19.6,15.6]],[[29.6,4],[29.6,15.6]]]){const c=side(a,b,[24,10]);real.wall(c.f,-c.L,c.L,H,26.6,[],{skin:pale,depth:.2});for(let s=-c.L+1;s<c.L;s+=1.2)real.bar(c.f,s,.03,H,.05,3.4,.06,0xb3babb)}
  const put=(u,v,y,w,hh,d,c)=>{const [x,z]=at(u,v);part(x,k.y0+y,z,w,hh,d,c,e.r)}
  put(-5,9,H+.25,1.3,1.9,6.2,0xe2e4e2);put(-5,13.8,H+.25,1.2,1.4,1.6,0xd8dad8)
  for(let i=0;i<4;i++)put(-1.8+i*.9,8,H+.35,.28,.28,9,0x7b8283);for(let i=0;i<5;i++)put(-8,5.4+i*1.5,H+.1,1,1.2,1,0xcfd2d0)
  for(let i=0;i<3;i++)put(30.6+i*1.4,2.4,26.8,1,1.3,1,0xd0d3d2)
  cap([-12.1,0],[29.6,0],[0,9],P);cap([-18.2,18.2],[30.6,18.2],[0,9],P);cap([-18.2,0],[-18.2,18.2],[0,9],P)
 }
 // 2층 유리 연결부와 앞뒤 출입 차양
 {
  for(const [v,q,j] of [[5,9,10],[18.2,9,0]]){
   const a=side([34.9,v],[45.85,v],[40,q]);real.curtain(a.f,-a.L,a.L,[[0,3.1,0],[3.1,4.8,1,.8],[4.8,8.3,0],[8.3,9.6,2]],{floors:[0,4.8],pitch:1.22,frame:0x6f7c80})
   real.bar(a.f,0,0,9.5,a.L*2,.3,.5,edge)
   // 차양: 얇은 금속판과 유리, 앞쪽 기둥
   const d=v<9?4.2:6.9;real.bar(a.f,0,d/2,3.55,a.L*2-.3,.18,d,0xb9bcb9);real.bar(a.f,0,d,3.45,a.L*2-.2,.36,.14,0x767d7f)
   for(let i=1;i<6;i++)real.bar(a.f,lerp(-a.L,a.L,i/6),d/2,3.4,.1,.16,d,0x767d7f)
   for(const s of [-a.L+.6,a.L-.6]){real.bar(a.f,s,d-.4,-.2,.26,3.7,.26,0x8b9193);(k.posts??=[]).push([...a.f.at(s,d-.4),.3])}
  }
  k.open(box(35.4,45.3,18.6,25.4));k.door(10,0,.06,{canopy:0,w:4.6,known:true,path:5});k.door(0,0,-7.04,{canopy:0,w:4.6,main:false})
 }
 // 회의동
 {
  const top=10.7
  // 남서면(본동 쪽): 짙은 금속벽
  {const a=side([45.85,-9.2],[45.85,23.3],[60,7]),glass=[];real.wall(a.f,-a.L,a.L,-.8,13.5,glass,{skin:clad,depth:.4});for(let s=-a.L+1.2;s<a.L;s+=1.2)real.bar(a.f,s,.02,.2,.045,13.2,.05,0x5c6062)}
  // 남동·북서: 금속벽 10m, 나머지는 세로 유리. 북서에는 깊게 들어간 문 자리가 있다
  for(const v of [-9.2,23.3]){
   const south=v<0,m=side([45.85,v],[55.6,v],[60,7]),g=side([55.6,v],[79,v],[60,7]);real.wall(m.f,-m.L,m.L,-.8,13.5,[],{skin:clad,depth:.4});for(let s=-m.L+1.2;s<m.L;s+=1.2)real.bar(m.f,s,.02,.2,.045,13.2,.05,0x5c6062)
   real.wall(g.f,-g.L,g.L,-.8,1,[],{skin:masonry('ashlar',0x9a9c9a),depth:.5})
   real.curtain(g.f,-g.L+.5,g.L-.5,[[1,2,1,.75],[2,7,0],[7,8.7,2,.9]],{pitch:.98,frame:0xa4acae,deep:.26,shade:.95,o:-.1})
   real.bar(g.f,0,.1,8.7,g.L*2,top-8.7,.7,0x63686a);real.bar(g.f,0,.1,1,g.L*2,.16,.5,0x63686a);for(const s of [-g.L+.25,g.L-.25])real.bar(g.f,s,.05,0,.5,top,.6,0x63686a)
   if(!south){real.bar(g.f,-g.L+4,.16,0,5.2,5.4,.24,0x2b3032);real.bar(g.f,-g.L+4,1.2,3.3,5.8,.2,2.4,0x8b9193);k.door(14,16.6-23.4+4,.3,{canopy:0,w:3.6,main:false})}
   else real.pane(m.f,m.L-6.5,m.L-3,1.1,1.9,.03,1,0,3,1.2)
  }
  // 북동면: 창 없는 갈색 돌벽과 낮은 설비 상자
  {const a=side([79,-9.2],[79,23.3],[60,7]);real.wall(a.f,-a.L,a.L,-.8,top,[],{skin:brown,depth:.4});real.bar(a.f,8.6,.9,0,5.4,2.5,1.7,0x3e4446);real.bar(a.f,8.6,.9,2.5,5.7,.14,2,0x6d7476)}
  cap([79,-9.2],[79,23.3],[60,7],top,.6);cap([55.6,-9.2],[79,-9.2],[60,7],top,.6);cap([55.6,23.3],[79,23.3],[60,7],top,.6)
  // 금속 지붕: 격자창 셋이 뚫려 있다
  const holes=[0,1,2].map(i=>box(47.6,53.2,-6.6+i*6,-2+i*6))
  real.plate(box(45.5,56.2,-9.6,23.7),k.y0+13.3,.5,deck,holes);real.plate(box(46.4,55.6,-8.6,22.7),k.y0+9.8,.12,roof)
  for(const i of [0,1,2]){
   const v0=-6.6+i*6,put=(u,v,w,d)=>{const [x,z]=at(u,v);part(x,k.y0+13.55,z,w,.42,d,0xe8eaea,e.r)}
   for(const u of [47.6,50.4,53.2])put(u,v0+2.3,.28,4.8);for(const v of [v0,v0+2.3,v0+4.6])put(50.4,v,5.8,.28)
   for(let n=1;n<9;n++)put(47.6+n*.62,v0+2.3,.07,4.6)
  }
  {const a=side([55.6,-9.2],[55.6,23.3],[50,7]);for(let i=0;i<=8;i++)real.bar(a.f,lerp(-a.L+.4,a.L-.4,i/8),0,9.8,.22,3.5,.22,0x6d7476);real.curtain(a.f,-a.L+.4,a.L-.4,[[9.9,13.3,0,.7]],{o:-1.2,pitch:1.6,frame:0x6d7476})}
  // 마름모로 놓인 유리 천창
  {
   const c=[62,7],r=6.1,q=[[c[0]-r,c[1]],[c[0],c[1]-r],[c[0]+r,c[1]],[c[0],c[1]+r]],y=10.9,peak=[...at(...c)]
   for(let i=0;i<4;i++){const a=side(q[i],q[(i+1)%4],c);real.wall(a.f,-a.L,a.L,9.8,y,[],{skin:pale,depth:.25})}
   const v=[],w=q.map(p=>at(...p));for(let i=0;i<4;i++){const a=w[i],b=w[(i+1)%4];v.push(a[0],k.y0+y,a[1],b[0],k.y0+y,b[1],peak[0],k.y0+y+2.3,peak[1]);beam([a[0],k.y0+y+.04,a[1]],[peak[0],k.y0+y+2.34,peak[1]],.14,0x98a3a6)
    for(const t of [.25,.5,.75]){const A=[lerp(a[0],b[0],t),lerp(a[1],b[1],t)],f=1-2*Math.abs(t-.5),B=t===.5?peak:[lerp(t<.5?a[0]:b[0],peak[0],f),lerp(t<.5?a[1]:b[1],peak[1],f)];beam([A[0],k.y0+y+.04,A[1]],[B[0],k.y0+y+.04+2.3*f,B[1]],.08,0x98a3a6)}
    const l=.5,g0=[lerp(a[0],peak[0],l),lerp(a[1],peak[1],l)],g1=[lerp(b[0],peak[0],l),lerp(b[1],peak[1],l)];beam([g0[0],k.y0+y+1.19,g0[1]],[g1[0],k.y0+y+1.19,g1[1]],.08,0x98a3a6)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();real.add(new T.Mesh(g,new T.MeshStandardMaterial({color:0x5d7d86,roughness:.12,metalness:.45,side:T.DoubleSide})))
  }
 }
}
// 벽 좌표 도구. 점 o에서 a쪽이 u, 건물 안쪽이 v인 미터 좌표로 벽과 덩어리를 짓는다.
const plot=(k,o,a,inner)=>{
 const L=Math.hypot(a[0]-o[0],a[1]-o[1]),c=(a[0]-o[0])/L,s=(a[1]-o[1])/L,g=(inner[0]-o[0])*-s+(inner[1]-o[1])*c>0?1:-1
 const at=(u,v)=>[o[0]+u*c-v*s*g,o[1]+u*s+v*c*g],box=(a,b,c,d)=>[at(a,c),at(b,c),at(b,d),at(a,d)]
 const side=(p,q,m)=>{const f=real.span(at(...p),at(...q),at(...m),k.y0);return {f,L:f.L/2}}
 const mass=(b,lo,hi,roof=0xbcb29c,soffit=0x6f6c66)=>k.mass(b,lo,hi,{all:null},{autoRoof:false,cope:null,roof,soffit})
 const put=(u,v,y,w,h,d,color)=>{const [x,z]=at(u,v);part(x,k.y0+y,z,w,h,d,color,-Math.atan2(s,c))}
 return {at,box,side,mass,put}
}
// 13 사회과학대학·법과대학: 석재 세 층 위 유리 두 층, 두 층 높이 입구, 남서 유리 계단탑, 북서 붉은 계단탑. 브이월드 19방향과 공식 사진 대조
designs[12]=k=>{
 const {at,box,side,mass,put}=plot(k,k.p[20],k.p[21],k.p[7])
 const stone=masonry('ashlar',0xc9ad98),red=masonry('ashlar',0xa36b5c),alu=plain(0xb9c0c1,.45,.4),pale=plain(0xdfe2e2,.6,.15),band=0xd8d2c8,steel=0x59646a,frame=0x9aa6a8
 const F=[4.6,9.1,13.9,18.6],S=14.2,G=22.7,H=23.9,low=-1.4
 mass(box(0,70.5,4,17.8),0,S);mass(box(0,9.7,0,4),0,S);mass(box(24.5,82.3,0,4),F[0],S);mass(box(70.5,82.3,4,14.8),0,13.6,0xa98e78);mass(box(9.7,24.5,0,6),S-.7,S)
 mass(box(.3,70.2,.4,17.4),S,H-.4)
 // 석재 큰 창: 네 쪽으로 나뉜 짙은 창틀
 const pierced=(p,q,m,cols,{y0=F[0]-.6,y1=S,rows=[0,1],w=2.75,skin=stone,extra=[]}={})=>{
  const a=side(p,q,m),holes=[...extra];for(const c of cols)for(const r of rows)holes.push([c-a.L-w/2,c-a.L+w/2,F[r]+.95,F[r]+3.3,[F[r]+2.35]])
  real.wall(a.f,-a.L,a.L,y0,y1,holes,{skin,depth:.5,inset:.3});for(const [x0,x1,b,t] of holes)if(x1-x0>1.8)for(const x of [x0+(x1-x0)/3,x0+(x1-x0)*2/3])real.bar(a.f,x,-.26,b,.07,t-b,.1,0x465054)
  real.bar(a.f,0,.05,y1-.32,a.L*2+.1,.32,.24,band);return a
 }
 // 위 두 층: 두 층 높이 기둥 사이 유리, 지붕 아래 금속 격자 처마
 const crownGlass=(p,q,m,{step=3.9,eave=1.35}={})=>{
  const a=side(p,q,m),n=Math.max(1,Math.round(a.L*2/step))
  real.curtain(a.f,-a.L,a.L,[[S,S+.8,1,.85],[S+.8,S+3.2,0],[S+3.2,F[3],2],[F[3],F[3]+.8,1,.85],[F[3]+.8,F[3]+3,0],[F[3]+3,G,2],[G,H,1,1.05]],{floors:[S,F[3]],pitch:step/3,frame:0x7a888c,open:.05})
  for(let i=0;i<=n;i++)real.bar(a.f,lerp(-a.L+.2,a.L-.2,i/n),.2,S,.34,G-S,.55,frame)
  real.bar(a.f,0,.22,S-.05,a.L*2+.2,.22,.7,band);real.bar(a.f,0,.12,F[3]-.12,a.L*2,.2,.36,0x8b979a)
  real.bar(a.f,0,eave,G+.1,a.L*2+eave*1.4,.26,.18,0xaeb7b8);real.bar(a.f,0,eave*.5,G+.18,a.L*2+eave*.8,.06,.1,0xaeb7b8);for(let i=0;i<=n*2;i++)real.bar(a.f,lerp(-a.L,a.L,i/n/2),eave/2,G+.1,.12,.2,eave,0xaeb7b8)
  real.bar(a.f,0,-.1,H,a.L*2+.2,.2,.6,0xe0e0dc);return a
 }
 // 남동면
 {
  const a=side([0,0],[9.7,0],[5,5]);real.wall(a.f,-a.L,a.L,low,F[0]-.6,[[-3,-.3,1.1,3.2,[2.4]],[1,3.7,1.1,3.2,[2.4]]],{skin:stone,depth:.5,inset:.3})
  pierced([0,0],[9.7,0],[5,5],[3.2,7.2]);pierced([24.5,0],[82.3,0],[50,5],Array.from({length:13},(_,i)=>9.9+i*3.86),{extra:[2.1,5.9].flatMap(u=>[0,1].map(r=>[u-28.9-.32,u-28.9+.32,F[r]+1.3,F[r]+3,[]]))})
  // 입구 위 인방, 옆벽, 안쪽 유리, 금속판 기둥
  const p=side([9.7,0],[24.5,0],[17,5]);real.bar(p.f,0,-.25,S-.75,p.L*2,.75,.5,0xc6ab96);real.bar(p.f,0,.05,S-.32,p.L*2,.32,.24,band)
  for(const u of [9.7,24.5]){const b=side([u,0],[u,6],[u<12?5:30,3]);real.wall(b.f,-b.L,b.L,low,S,[],{skin:stone,depth:.4})}
  const g=side([9.7,6],[24.5,6],[17,9]);real.curtain(g.f,-g.L,g.L,[[0,3.1,0],[3.1,4.6,1,.6],[4.6,8,0],[8,9.1,1,.6],[9.1,S-.7,0]],{floors:[0,4.6,9.1],pitch:1.48,frame:steel})
  real.bar(g.f,-1,1.6,3.3,8,.22,3.2,0xaab2b3)
  {const [x,z]=at(17,.75);part(x,k.y0+low,z,1.35,S-.7-low,1.35,0xaeb5b6,-Math.atan2(k.p[21][1]-k.p[20][1],k.p[21][0]-k.p[20][0]));for(let y=1.2;y<S-1;y+=1.4)put(17,.75,y,1.4,.05,1.4,0x7d8688);(k.posts??=[]).push([x,z,1])}
  // 1층 개방부: 물러난 유리벽과 석재 기둥
  const c=side([24.5,4],[82.3,4],[50,9]);real.curtain(c.f,-c.L,c.L,[[low,.6,1,.55],[.6,3,0,.85],[3,F[0],1,.55]],{pitch:1.9,frame:steel})
  for(let i=0;i<8;i++){const u=25.1+i*8.08;put(u,.5,low,.85,F[0]-low,.85,0xb9a08c);k.posts.push([...at(u,.5),.65])}
  k.open(box(9.9,24.3,-.5,5.8),box(24.3,82.5,-.5,3.8))
 }
 crownGlass([0,.1],[70.5,.1],[30,5]);crownGlass([70.5,.1],[70.5,7],[60,5],{step:3.45})
 {const a=side([70.5,7],[70.5,17.8],[60,12]);real.wall(a.f,-a.L,a.L,12,H,[[-4.4,-2.6,19.4,21.6,[20.8]]],{skin:stone,depth:.4});real.bar(a.f,0,-.1,H,a.L*2,.2,.6,0xe0e0dc)}
 // 남서 유리 계단탑과 알루미늄 상부
 {
  const top=26,ys=Array.from({length:10},(_,i)=>[i*2-.3,i*2+1.7,i%2?2:0,1]);ys.push([19.7,20.8,0])
  mass(box(-4.25,0,2.35,9.95),0,top,0xc9cccb)
  const w=side([-4.25,2.35],[-4.25,9.95],[-2,6]);real.curtain(w.f,-w.L+.3,w.L,ys,{pitch:1.45,frame:0xaab4b6});real.wall(w.f,-w.L,w.L,20.8,top,[],{skin:alu,depth:.3});for(let y=21.6;y<top;y+=.8)real.bar(w.f,0,.02,y,w.L*2,.03,.05,0x7f888a)
  const s=side([-4.25,2.35],[0,2.35],[-2,6]),holes=[];for(let i=0;i<13;i++)holes.push([-1.55,-.65,.6+i*1.52,1.65+i*1.52,[]]);real.wall(s.f,-s.L,s.L,low,top,holes,{skin:alu,depth:.35,inset:.2,sill:false});for(let y=.4;y<top;y+=1.52)real.bar(s.f,.6,.02,y,2.9,.03,.05,0x7f888a)
  const n=side([-4.25,9.95],[0,9.95],[-2,6]);real.wall(n.f,-n.L,n.L,9,top,[],{skin:alu,depth:.3});const b=side([0,2.35],[0,9.95],[-2,6]);real.wall(b.f,-b.L,b.L,H-.3,top,[],{skin:alu,depth:.3})
  // 계단이 비치는 사선
  for(let i=0;i<9;i++){const y=i*2.1,l=i%2,[x,z]=at(-3.7,l?3.2:9),[X,Z]=at(-3.7,l?9:3.2);beam([x,k.y0+y+.3,z],[X,k.y0+y+2.4,Z],.16,0x9aa3a5)}
  const e=side([0,0],[0,2.35],[4,1]);real.wall(e.f,-e.L,e.L,low,S,[],{skin:stone,depth:.4})
 }
 crownGlass([0,9.95],[0,17.8],[5,14],{step:3.9});crownGlass([0,0],[0,2.35],[5,1],{step:2.3})
 // 남서 붉은 부속동: 네모 구멍이 뚫린 벽 뒤는 지붕 없는 노대
 {
  mass(box(-1.8,8,10,19.2),0,5.2,0x8d6257);mass(box(-1.1,7.9,19.2,27.8),0,5.2,0x8d6257)
  {const w=side([0,9.95],[0,17.8],[5,14]);real.wall(w.f,-w.L,w.L,9,S,[],{skin:stone,depth:.4})}
  const a=side([-2,10],[-2,19.2],[3,15]),b=side([-1.35,19.2],[-1.35,28.1],[3,24]),n=side([-1.35,28.1],[8.2,28.1],[3,24]),e=side([8.2,17.8],[8.2,28.1],[3,24])
  real.wall(a.f,-a.L,a.L,low,9.4,[],{skin:red,depth:.4});real.bar(a.f,0,-.1,9.4,a.L*2,.18,.6,0xd9d6ce)
  // 뚫린 구멍은 유리 없이
  const open=(g,list,win)=>{const sh=new T.Shape([[-g.L,low],[g.L,low],[g.L,9.4],[-g.L,9.4]].map(q=>new T.Vector2(...q)));for(const [x0,x1,y0,y1] of [...list,...win])sh.holes.push(new T.Path([[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(q=>new T.Vector2(...q))));const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.4,bevelEnabled:false}).translate(0,0,-.2),red),[x,z]=g.f.at(0,-.2);m.position.set(x,k.y0,z);m.rotation.y=g.f.r;m.castShadow=m.receiveShadow=true;real.add(m)
   for(const [x0,x1,y0,y1] of win)real.curtain(g.f,x0,x1,[[y0,y1,0]],{pitch:1.1,o:-.25,frame:0x465054});real.bar(g.f,0,-.1,9.4,g.L*2,.18,.6,0xd9d6ce)}
  open(b,[[-2.2,.4,5.9,8.2]],[[-2.6,3.6,1.2,3.2]]);open(n,[[-2.8,2.8,5.9,8.2]],[[-3.6,3.6,.3,3.4]]);open(e,[],[[-1,3.8,1.1,3.2]])
  mass(box(-2,0,10,17.8),5.2,9.3,0xc9c4b8);{const i=side([-1.35,19.2],[8.2,19.2],[3,15]);real.wall(i.f,-i.L,i.L,5.1,9.4,[],{skin:red,depth:.3})}
 }
 // 북서면: 붉은 1층과 유리 차양, 석재 두 층, 위 두 층 유리
 {
  pierced([31.3,17.8],[63.6,17.8],[45,9],Array.from({length:8},(_,i)=>2.6+i*3.87))
  mass(box(31.3,63.6,17.8,19.6),0,4.1,0x6d7a4a)
  const r=side([31.3,19.6],[63.6,19.6],[45,9]),holes=Array.from({length:8},(_,i)=>[2.6+i*3.87-r.L-1.2,2.6+i*3.87-r.L+1.2,1,3,[2.3]]);real.wall(r.f,-r.L,r.L,low,4.2,holes,{skin:red,depth:.4});real.bar(r.f,0,-.1,4.2,r.L*2,.16,.5,0xd9d6ce)
  real.bar(r.f,-7,1,3.45,14,.1,2.2,0x90a4a6);for(let i=0;i<=8;i++)real.bar(r.f,-14+i*1.75,1,3.36,.08,.14,2.2,0x8b979a)
  for(const u of [31.3,63.6]){const e=side([u,17.8],[u,19.6],[45,18]);real.wall(e.f,-e.L,e.L,low,4.2,[],{skin:red,depth:.35})}
  crownGlass([31.3,17.7],[63.6,17.7],[45,9]);crownGlass([0,17.7],[22.6,17.7],[10,9])
  const g=side([8.2,17.8],[22.6,17.8],[15,9]);real.curtain(g.f,-g.L,g.L,[[0,3.1,0],[3.1,4.6,1,.6],[4.6,8,0],[8,9.1,1,.6],[9.1,12.6,0],[12.6,S,1,.6]],{floors:[0,4.6,9.1],pitch:1.44,frame:steel,o:-.1})
  {const s=side([0,17.8],[8.2,17.8],[4,9]);real.wall(s.f,-s.L,s.L,9,S,[],{skin:stone,depth:.4})}
  {const s=side([63.6,13.4],[67.2,13.4],[65,9]);real.curtain(s.f,-s.L,s.L,Array.from({length:11},(_,i)=>[i*2-.2,i*2+1.8,i%2?2:0,.6]),{pitch:1.2,frame:0x49555a});real.bar(s.f,0,0,H-.6,s.L*2,.7,.5,band)
   for(const u of [63.6,67.2]){const e=side([u,13.4],[u,17.8],[u<65?60:69,15]);real.wall(e.f,-e.L,e.L,low,H,[],{skin:stone,depth:.35})}}
  {const s=side([67.2,17.8],[70.5,17.8],[69,9]);real.wall(s.f,-s.L,s.L,low,H,[],{skin:stone,depth:.4})}
  // 붉은 유리 계단탑
  const top=26.7;mass(box(22.6,31.3,14,20.1),0,top-.4,0xe0e3e3)
  const t=side([22.6,20.1],[31.3,20.1],[27,15]);real.wall(t.f,-t.L,-t.L+1.5,low,top,[],{skin:red,depth:.4});real.wall(t.f,t.L-1.5,t.L,low,top,[],{skin:red,depth:.4});real.curtain(t.f,-t.L+1.5,t.L-1.5,Array.from({length:12},(_,i)=>[i*2-.2,i*2+1.8,i%2?2:0,.9]),{pitch:1.42,frame:0x75848a,o:-.08});real.bar(t.f,0,-.2,23.6,t.L*2-3,2,.4,0xb9c0c1);real.bar(t.f,0,-.1,top,t.L*2+.2,.2,.6,0xe0e0dc)
  for(let i=0;i<10;i++){const y=i*2.1,[x,z]=at(i%2?24.4:29.4,19.4),[X,Z]=at(i%2?29.4:24.4,19.4);beam([x,k.y0+y+.2,z],[X,k.y0+y+2.3,Z],.16,0x9aa3a5)}
  for(const u of [22.6,31.3]){const e=side([u,17.8],[u,20.1],[27,18]);real.wall(e.f,-e.L,e.L,low,top,[],{skin:red,depth:.35});const h=side([u,14],[u,17.8],[27,16]);real.wall(h.f,-h.L,h.L,H-.3,top,[],{skin:red,depth:.35});if(u<25)real.bar(h.f,.6,.14,H+.6,3,1.5,.2,0x4c4a48)}
  // 옆의 흰 옥탑
  mass(box(24,38.5,7.6,17),H-.4,26.2,0xe6e8e8)
  for(const [p,q] of [[[24,7.6],[38.5,7.6]],[[38.5,7.6],[38.5,17]],[[24,7.6],[24,14]],[[31.3,17],[38.5,17]]]){const c=side(p,q,[30,12]);real.wall(c.f,-c.L,c.L,H-.4,26.4,[],{skin:pale,depth:.2});for(let s=-c.L+1;s<c.L;s+=1.2)real.bar(c.f,s,.03,H-.4,.05,2.8,.06,0xb3babb)}
  k.sign(8,-3.7,.12,23.6,'13',1.3,'#e8e2d8')
 }
 // 북동 낮은 석재동: 층진 구멍과 옥상 정원
 {
  const a=side([82.3,0],[82.3,14.8],[75,7]);real.wall(a.f,-a.L,a.L,F[0]-.6,S,[[-1.6,1,10.4,12.2,[]],[-1.6,1,6,7.6,[]],[2,6.4,9.8,12.6,[11.4]]],{skin:stone,depth:.5});real.bar(a.f,0,-.1,S,a.L*2+.1,.2,.6,0xe0e0dc)
  real.curtain(a.f,-a.L+4,a.L,[[low,.6,1,.55],[.6,3,0,.85],[3,F[0],1,.55]],{pitch:1.8,frame:steel,o:-.3})
  const n=side([70.5,14.8],[82.3,14.8],[75,7]);real.wall(n.f,-n.L,n.L,low,S,[-3.6,.3,4.2].map(x=>[x-1.35,x+1.35,10.3,12.7,[11.8]]),{skin:stone,depth:.4});real.bar(n.f,0,-.1,S,n.L*2,.2,.6,0xe0e0dc)
  real.bar(side([70.5,0],[82.3,0],[75,7]).f,0,-.1,S,11.8,.2,.6,0xe0e0dc)
  put(76.4,8.6,13.6,5.4,.08,6,0x99604f);for(const [u,v,w,d] of [[76.4,13.2,10.6,2],[80.9,8,1.6,8],[72,8,1.8,8]]){put(u,v,13.6,w,.5,d,0xa7a096);put(u,v,14.05,w-.3,.12,d-.3,0x5f7a3a)}
  {const [x,z]=at(76,2.6);part(x,k.y0+13.6,z,4.6,2.5,3.2,0x9fc4bd,Math.atan2(.7971,.6039),glassBox);put(76,2.6,16.1,4.9,.14,3.5,0xc5cbca)}
  // 붉은 1층과 석재 2층의 북쪽 부속동
  mass(box(68.9,86.1,14.8,24.8),0,8.5,0xb5b2aa)
  for(const [p,q,w] of [[[68.9,24.8],[86.1,24.8],[-6,-2.4,1.2,4.8]],[[86.1,14.8],[86.1,24.8],[-2.8,0,2.8]],[[68.9,17.9],[68.9,24.8],[0]],[[82.3,14.8],[86.1,14.8],[]]]){
   const c=side(p,q,[78,20]);real.wall(c.f,-c.L,c.L,low,4.2,w.map(s=>[s-.6,s+.6,1.3,2.9,[]]),{skin:red,depth:.4});real.wall(c.f,-c.L,c.L,4.2,8.9,w.length>2?[[-2.4,2.4,5.4,7.6,[6.8]]]:[],{skin:stone,depth:.4});real.bar(c.f,0,-.1,8.9,c.L*2+.1,.18,.6,0xe0e0dc);real.bar(c.f,0,.04,4.1,c.L*2,.18,.12,band)
  }
 }
 k.door(20,14-41.15,-5.86,{w:4.4,canopy:0,known:true,path:6});k.door(10,0,.06,{w:4.2,main:false,canopy:2})
 k.sign(20,78.2-41.15,.12,13,'13',1.2,'#8b7a68')
}
// 14 동북아경제통상·글로벌정경·물류: 붉은 1층, 석재 격자창, 유리 꼭대기 층, 기둥으로 받친 넓은 처마. 브이월드와 공식 사진 대조
const plaza14=()=>({stone:masonry('ashlar',0xc9ad98),red:masonry('ashlar',0xa36b5c),alu:plain(0xb9c0c1,.45,.4),pale:plain(0xdfe2e2,.6,.15),band:0xd8d2c8,frame:0x9aa6a8,steel:0x59646a})
// 가로 xs, 세로 ys 자리에 창 구멍을 만든다. xs는 벽 시작점에서 잰 거리
const grid14=(a,xs,ys,w,h)=>xs.flatMap(x=>ys.map(y=>[x-a.L-w/2,x-a.L+w/2,y,y+h,h>2?[y+h*.62]:[]]))
const muntin14=(a,holes)=>{for(const [x0,x1,b,t] of holes)if(x1-x0>1.8)for(const q of [1,2])real.bar(a.f,x0+(x1-x0)*q/3,-.26,b,.07,t-b,.1,0x465054)}
// 유리 층과 바깥 기둥. 한 층은 허리 유리, 투명창, 머리 유리로 나뉜다
const bays14=(a,rows,floors,n,top,{post=.34,open=.04}={})=>{
 real.curtain(a.f,-a.L,a.L,rows,{floors,pitch:a.L*2/n/3,frame:0x7a888c,open})
 for(let i=0;i<=n;i++)real.bar(a.f,lerp(-a.L+.17,a.L-.17,i/n),.18,rows[0][0],post,top-rows[0][0],.5,0x9aa6a8)
}
// 떠 있는 처마. s0~s1 구간만 덮고 아래면도 회색 금속(카카오 2011-06·2026-08)
const eave14=(a,y,out,back,s0=-a.L-out,s1=a.L+out)=>{const s=(s0+s1)/2,w=s1-s0;real.bar(a.f,s,(out-back)/2,y,w,.3,out+back,0xdadcd8);real.bar(a.f,s,(out-back)/2,y-.05,w-.16,.06,out+back-.16,0xb4b8b7)}
const upper14=b=>[[b,b+.75,1,.85],[b+.75,b+3.1,0],[b+3.1,b+5.9,2]]
// C동: 석재 없이 유리 두 층, 옥상 둘레를 도는 처마
designs[9]=k=>{
 const {at,box,side,mass,put}=plot(k,k.p[2],k.p[3],k.p[0]),{red,pale,band}=plaza14(),low=-1.6,b=4.9,deck=14.3,top=15.6,eave=17.5,U=k.edge(2).L,V=k.edge(1).L
 mass(box(1.5,U-1.5,1.2,V),0,deck,0xcfd3d4);mass(box(0,1.5,1.2,V*.25),0,deck,0xcfd3d4);mass(box(0,1.5,V*.33,V*.64),0,deck,0xcfd3d4);mass(box(0,1.5,V*.72,V),0,deck,0xcfd3d4);mass(box(U-1.5,U,1.2,V*.25),0,deck,0xcfd3d4);mass(box(U-1.5,U,V*.33,V*.64),0,deck,0xcfd3d4);mass(box(U-1.5,U,V*.72,V),0,deck,0xcfd3d4)
 mass(box(0,U,0,1.4),0,b-.1,0xc9cdcc)
 const rows=[[b,b+.7,1,.85],[b+.7,b+3.1,0],[b+3.1,b+5.2,1,.9],[b+5.2,b+7.6,0],[b+7.6,top,1,.95]],floors=[b,b+4.5]
 // 남동 붉은 1층은 앞으로 나오고 경사 금속 지붕을 얹는다
 {const a=side([0,0],[U,0],[9,9]),h=grid14(a,[1.6,3.5,5.7,7.6,18.4,20.3,22.5,24.4],[1],1.1,2.5);real.wall(a.f,-a.L,a.L,low,b,[[10-a.L,17-a.L,.02,3.1,[2.5]],...h],{skin:red,depth:.4});for(let u=0;u<U;u+=.9){const p=at(u+.45,.55);real.bar(a.f,u+.45-a.L,-.45,b-.02,.86,.1,1.5,0xd3d7d6)}
  real.bar(a.f,13.5-a.L,1,3.25,8,.24,2.4,0xc9cdcc);real.bar(a.f,13.5-a.L,2.1,3.4,7.6,.8,.1,0xe6e6e2)
  k.sign(2,19.3-U/2,.12,4.2,'C',1,'#d9dbd8')}
 const g=side([0,1.2],[U,1.2],[9,9]);bays14(g,rows,floors,6,eave);eave14(g,eave,1.3,1.1)
 const n=side([0,V],[U,V],[9,9]);bays14(n,rows,floors,6,eave);eave14(n,eave,1.3,1.1);real.wall(n.f,-n.L,n.L,low,b,grid14(n,Array.from({length:12},(_,i)=>1.6+i*2.17),[.7],1.15,3),{skin:red,depth:.4})
 // 양옆은 세로 틈으로 세 조각
 for(const [u,d] of [[0,1],[U,-1]]){
  const inner=[u+d*9,9]
  for(const [v0,v1,c] of [[1.2,V*.25,2],[V*.33,V*.64,2],[V*.72,V,2]]){const a=side([u,v0],[u,v1],inner);bays14(a,rows,floors,c,eave);eave14(a,eave,1.3,1.1,-a.L-(v0<2?1.3:0),a.L+(v1===V?1.3:0));real.wall(a.f,-a.L,a.L,low,b,grid14(a,[a.L*.5,a.L*1.5],[.9],1.15,2.7),{skin:red,depth:.4})}
  for(const [v0,v1] of [[V*.25,V*.33],[V*.64,V*.72]]){
   const a=side([u+d*1.5,v0],[u+d*1.5,v1],inner);real.curtain(a.f,-a.L,a.L,[[low,b,1,.6],...rows],{floors:[0,...floors],pitch:1.1,frame:0x7a888c})
   for(const [v,m] of [[v0,v0-3],[v1,v1+3]]){const s=side([u,v],[u+d*1.5,v],[u+d,m]);real.curtain(s.f,-s.L,s.L,[[low,b,1,.6],...rows],{floors:[0,...floors],pitch:.75,frame:0x7a888c})}
  }
 }
 // 박공 천창과 뾰족지붕 상자
 {const u=U*.55,v=V*.5,w=3.2,l=3.4,skin=plain(0x86a7a6,.12,.55);mass(box(u-w,u+w,v-l,v+l),deck,deck+.7,0x7b8b8c)
  for(const s of [-1,1]){const q=[[u+s*w,v-l,.7],[u+s*w,v+l,.7],[u,v+l,3],[u,v-l,3]].map(([a,c,y])=>{const [x,z]=at(a,c);return [x,k.y0+deck+y,z]}),geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([0,1,2,0,2,3].flatMap(i=>q[i]),3));geo.computeVertexNormals();const m=new T.Mesh(geo,skin.clone());m.material.side=T.DoubleSide;m.castShadow=true;real.add(m)
   for(let i=0;i<=6;i++){const c=v-l+i*l/3,[x,z]=at(u+s*w,c),[X,Z]=at(u,c);beam([x,k.y0+deck+.75,z],[X,k.y0+deck+3.05,Z],.09,0xd4dada)}
   for(const t of [.33,.66]){const [x,z]=at(u+s*w*(1-t),v-l),[X,Z]=at(u+s*w*(1-t),v+l);beam([x,k.y0+deck+.75+2.3*t,z],[X,k.y0+deck+.75+2.3*t,Z],.08,0xd4dada)}
   const e=v+s*l,tri=[[u-w,e,.7],[u+w,e,.7],[u,e,3]].map(([a,c,y])=>{const [x,z]=at(a,c);return [x,k.y0+deck+y,z]}),g2=new T.BufferGeometry();g2.setAttribute('position',new T.Float32BufferAttribute(tri.flat(),3));g2.computeVertexNormals();const m2=new T.Mesh(g2,skin.clone());m2.material.side=T.DoubleSide;real.add(m2)}
  mass(box(U*.23-2,U*.23+2,V*.56-2,V*.56+2),deck,deck+2.5,0xe9ebea);for(const [p,q] of [[[U*.23-2,V*.56-2],[U*.23+2,V*.56-2]],[[U*.23-2,V*.56+2],[U*.23+2,V*.56+2]],[[U*.23-2,V*.56-2],[U*.23-2,V*.56+2]],[[U*.23+2,V*.56-2],[U*.23+2,V*.56+2]]]){const c=side(p,q,[U*.23,V*.56]);real.wall(c.f,-c.L,c.L,deck,deck+2.6,[],{skin:pale,depth:.15})}}
 k.door(2,13.5-U/2,.06,{w:4.4,canopy:0,known:true,path:5})
}
// B동: 석재 두 층, 북서 붉은 계단탑
designs[6]=k=>{
 const {at,box,side,mass,put}=plot(k,k.p[2],k.p[3],k.p[0]),{stone,red,alu,pale,band}=plaza14(),low=-1.6,F=[9.4,13.9],S=18.4,G=24,E=24.3,deck=23.2,U=k.edge(2).L,V=k.edge(1).L
 mass(k.p,0,deck,0xcfd3d4)
 const win=(a,xs)=>{const h=grid14(a,xs,F.map(y=>y+.85),2.35,2.35);real.wall(a.f,-a.L,a.L,F[0],S,h,{skin:stone,depth:.5,inset:.3});muntin14(a,h);real.bar(a.f,0,.05,S-.2,a.L*2+.1,.32,.24,band);real.bar(a.f,0,.05,F[0]-.16,a.L*2+.1,.3,.2,band)}
 const f=side([0,0],[U,0],[20,9]);win(f,Array.from({length:10},(_,i)=>U*(i+.5)/10));bays14(f,upper14(S),[S],10,E);eave14(f,E,1.5,1.2)
 {const h=[...grid14(f,[1.3,2.6,4.6,5.9,7.9,9.2,11.2],[.7,5.2],.8,3.4),...grid14(f,[28.6,30,32.3,33.7,36,37.4,39.4,40.8],[.7,5.2],.8,3.4),...grid14(f,[13.2,26.5],[1.2,5.4],.7,3)];real.wall(f.f,-f.L,f.L,low,F[0]-.1,[[15-f.L,25-f.L,.02,2.9,[2.4]],[15.5-f.L,24.5-f.L,5.3,8.3,[6.9]],...h],{skin:red,depth:.45})
  real.bar(f.f,20-f.L,1.2,3.6,14.6,.22,2.6,0xd3d7d6);for(let i=0;i<=9;i++)real.bar(f.f,20-f.L-7.2+i*1.6,1.2,3.5,.1,.14,2.6,0x8f9a9c)
  k.sign(2,U*.5-U/2,.12,17.6,'B',1.2,'#4d86a8');k.sign(2,U*.86-U/2,.12,17.6,'14',1.2,'#4d86a8')}
 for(const u of [0,U]){const a=side([u,0],[u,V],[20,9]);win(a,u?[V*.86]:[]);real.wall(a.f,-a.L,a.L,low,F[0]-.1,[],{skin:red,depth:.4});bays14(a,upper14(S),[S],5,E);eave14(a,E,1.5,1.2)}
 // 북서면: 왼쪽 네 칸, 계단탑, 오른쪽 세 칸
 for(const [u0,u1,c] of [[24.8,U,4],[0,13.3,3]]){const a=side([u0,V],[u1,V],[20,9]);win(a,Array.from({length:c},(_,i)=>a.L*2*(i+.5)/c));bays14(a,upper14(S),[S],c,E)
  real.wall(a.f,-a.L,a.L,low,F[0]-.1,grid14(a,Array.from({length:c*2},(_,i)=>a.L*2*(i+.5)/c/2),[.4,5],.95,3.8),{skin:red,depth:.45})
  if(u0)eave14(a,E,1.5,1.2,-a.L,a.L+1.5);else eave14(a,E,1.5,1.2,-a.L-1.5,-a.L+5)}
 const T0=27,t=(u0,u1,hi,skin)=>{const a=side([u0,V+.35],[u1,V+.35],[20,9]);real.wall(a.f,-a.L,a.L,low,hi,[],{skin,depth:.5});return a}
 for(const [u0,u1] of [[20.9,22.8],[24,24.8],[14.9,17.3],[13.3,13.9]])t(u0,u1,T0,red)
 for(const [u0,u1] of [[22.8,24],[13.9,14.9]]){const a=side([u0,V+.1],[u1,V+.1],[20,9]);real.wall(a.f,-a.L,a.L,low,T0-.3,[1,5.5,10,14.5,19].map(y=>[-a.L+.2,a.L-.2,y,y+1.9,[]]),{skin:alu,depth:.3,inset:.15});for(let y=.3;y<T0-.6;y+=.45)real.bar(a.f,0,.03,y,a.L*2,.05,.06,0x808a8c)}
 {const a=side([17.3,V+.1],[20.9,V+.1],[20,9]);real.curtain(a.f,-a.L,a.L,Array.from({length:14},(_,i)=>[i*1.95-1,i*1.95+.95,i%2?2:0,.9]).filter(r=>r[1]<T0),{pitch:1.2,frame:0x75848a});real.bar(a.f,0,1.1,2.9,4.6,.2,2.4,0xd3d7d6)}
 {const a=side([13.3,V+.35],[24.8,V+.35],[20,9]);real.bar(a.f,0,-.15,T0,a.L*2+.2,.18,.7,0xe0e0dc)}
 // 붉은 벽과 흰 금속판이 섞인 옥탑, 북서쪽은 루버
 mass(box(2,24.8,11,V+.1),deck,T0,0xd7dada)
 {const a=side([2,11],[24.8,11],[15,16]);real.wall(a.f,-a.L,1,deck,T0+.3,[],{skin:pale,depth:.2});real.wall(a.f,1,a.L,deck,T0+.3,[],{skin:red,depth:.2});for(let s=-a.L+1.2;s<1;s+=1.5)real.bar(a.f,s,.03,deck,.06,T0-deck,.06,0xa9b1b2)
  for(const u of [2,24.8]){const b=side([u,11],[u,V],[15,16]);real.wall(b.f,-b.L,b.L,deck,T0+.3,[],{skin:u>9?red:pale,depth:.2})}
  const l=side([5,V+.05],[13.3,V+.05],[10,9]);real.wall(l.f,-l.L,l.L,G,T0+.2,[],{skin:alu,depth:.2});for(let y=G+.2;y<T0;y+=.32)real.bar(l.f,0,.1,y,l.L*2,.12,.1,0x7e898b);const m=side([2,V-.1],[5,V-.1],[10,9]);real.wall(m.f,-m.L,m.L,G,T0+.2,[],{skin:pale,depth:.2})}
 for(const [u,v,w,d,h] of [[17,17,2.4,2.2,1.9],[20.4,17,2.4,2.2,1.9],[8,16.5,3,2,1.3]])put(u,v,T0,w,h,d,0xaeb4b4)
 k.door(2,20-U/2,.06,{w:4.8,canopy:0,known:true,path:5});k.door(0,U/2-19.1,.2,{w:2.6,main:false,canopy:0})
}
// A동: 석재 세 층, 남동 세로 유리면과 경사 차양, 남서 발코니, 북서 유리 계단탑
designs[10]=k=>{
 const {at,box,side,mass,put}=plot(k,k.p[2],k.p[3],k.p[0]),{stone,red,alu,pale,band,steel}=plaza14(),low=-1.6,F=[4.9,9.4,13.9],S=18.4,G=24,E=24.3,deck=23.4,U=k.edge(2).L,V=k.edge(1).L,c0=U*.675,back=k.edge(3).L
 mass(k.p,0,deck,0xcfd3d4)
 const win=(a,xs)=>{const h=grid14(a,xs,F.map(y=>y+.85),2.35,2.35);real.wall(a.f,-a.L,a.L,F[0],S,h,{skin:stone,depth:.5,inset:.3});muntin14(a,h);real.bar(a.f,0,.05,S-.2,a.L*2+.1,.32,.24,band);real.bar(a.f,0,.05,F[0]-.16,a.L*2+.1,.3,.2,band)}
 const sheet=(y0,y1)=>{const r=[];for(let y=y0;y<y1-.5;y+=4.5)r.push([y,y+.75,1,.85],[y+.75,y+3.1,0],[y+3.1,Math.min(y1,y+4.5),2]);r.at(-1)[1]=y1;return r}
 const f=side([0,0],[c0,0],[14,9]);win(f,[1,3,5,7].map(i=>c0*i/8));bays14(f,upper14(S),[S],4,E)
 const g=side([c0,0],[U,0],[14,9]);bays14(g,[...sheet(F[0],S),...upper14(S)],[...F,S],2,E)
 {const a=side([0,0],[U,0],[14,9]);eave14(a,E,1.5,1.2)
  real.wall(f.f,-f.L,f.L,low,F[0]-.1,grid14(f,[1.3,3.2,5.9,7.8,10.5,12.4,15.1,17],[.9],1,2.6),{skin:red,depth:.45})
  // 금속 경사 차양과 유리 현관
  const e=side([c0,.6],[U,.6],[14,9]);real.curtain(e.f,-e.L,e.L,[[low,.2,1,.5],[.2,2.5,0],[2.5,F[0],1,.55]],{pitch:1.1,frame:steel});const s0=at(c0-.4,0),s1=at(U+.4,0);for(let i=0;i<8;i++)real.bar(g.f,0,.2+i*.36,F[0]-.05-i*.17,g.L*2+.8,.18,.38,0xd3d7d6);for(const s of [-g.L+.3,0,g.L-.3]){real.bar(g.f,s,2.6,low,.22,3.3-low,.22,0x8f9a9c);(k.posts??=[]).push([...g.f.at(s,2.6),.2])}}
 k.sign(2,U*.6-U/2,.12,17.6,'A',1.2,'#4d86a8')
 // 남서면: 막힌 석재와 돌출 발코니 셋
 {const L=V/2,a=side([0,0],[0,V],[14,9]),s=.8;real.wall(a.f,-a.L,a.L,F[0],S,F.map(y=>[s-1.1,s+1.1,y+.1,y+2.6,[]]),{skin:stone,depth:.5,inset:.35,sill:false});real.wall(a.f,-a.L,a.L,low,F[0]-.1,[],{skin:red,depth:.4});real.bar(a.f,0,.05,S-.2,a.L*2+.1,.32,.24,band);real.bar(a.f,0,.05,F[0]-.16,a.L*2+.1,.3,.2,band)
  for(const y of F){real.bar(a.f,s,.8,y-.3,3.8,.3,1.7,0xc9ad98);real.bar(a.f,s,1.58,y,3.8,1.15,.16,0xc4a893);for(const q of [-1.82,1.82])real.bar(a.f,s+q,.8,y,.16,1.15,1.6,0xc4a893)}
  real.bar(a.f,s,.8,S-.75,3.8,.18,1.7,0xc3c8c8);bays14(a,upper14(S),[S],5,E);eave14(a,E,1.5,1.2)}
 // 북동면: 석재 창 두 줄과 동쪽 유리
 {const w=(q)=>side([U,q[0]],[U-(V-back)*0,q[1]],[14,9]),a=side([U,5.5],at?[U,back]:0,[14,9]),b=side([U,0],[U,5.5],[14,9]);win(a,[2.6]);bays14(a,upper14(S),[S],3,E);bays14(b,[...sheet(F[0],S),...upper14(S)],[...F,S],1,E);real.wall(a.f,-a.L,a.L,low,F[0]-.1,[],{skin:red,depth:.4});real.wall(b.f,-b.L,b.L,low,F[0]-.1,[],{skin:red,depth:.4});eave14(side([U,0],[U,back],[14,9]),E,1.5,1.2)}
 // 북서면
 {const q=k.p[1],r=k.p[0],line=(f0,f1,o=0)=>{const n=[at(0,V+1)[0]-at(0,V)[0],at(0,V+1)[1]-at(0,V)[1]],p=t=>[lerp(r[0],q[0],t)+n[0]*o,lerp(r[1],q[1],t)+n[1]*o],f=real.span(p(f0),p(f1),at(14,9),k.y0);return {f,L:f.L/2}}
  const glassy=line(0,.215);bays14(glassy,[...sheet(F[0],S),...upper14(S)],[...F,S],2,E-.4);const u=line(0,.215,-1);real.wall(u.f,-u.L,u.L,low,F[0],[],{skin:red,depth:.3});eave14(glassy,E,1.5,1.2,-glassy.L-1.5,glassy.L)
  const top=27.1;for(const [a,b] of [[.215,.262],[.335,.41],[.55,.59]]){const p=line(a,b,.35);real.wall(p.f,-p.L,p.L,low,top,[],{skin:red,depth:.5})}
  const m=line(.262,.335,.05),holes=[0,...F,S].map(y=>[-m.L+.12,m.L-.12,y+1,y+3.1,[y+2.3]]);real.wall(m.f,-m.L,m.L,low,23.8,holes,{skin:alu,depth:.35,inset:.2});const cap=line(.215,.41,.35);real.bar(cap.f,0,-.2,top-.9,cap.L*2,.9,.5,0x99493b);real.bar(cap.f,0,-.2,top,cap.L*2+.1,.16,.7,0xe0e0dc)
  const st=line(.41,.55,.1),rows=[];for(let i=0;i<14;i++)rows.push([i*2.05-1,Math.min(i*2.05+1.05,top-.3),i%2?2:0,.9]);real.curtain(st.f,-st.L,st.L,rows,{pitch:.95,frame:0x75848a});const sc=line(.41,.59,.35);real.bar(sc.f,0,-.2,top,sc.L*2+.1,.16,.7,0xe0e0dc)
  for(let i=0;i<12;i++){const y=i*2.1,l=i%2?1:-1,A=st.f.at(l*(st.L-.3),-.5),B=st.f.at(-l*(st.L-.3),-.5);beam([A[0],k.y0+y+.2,A[1]],[B[0],k.y0+y+2.3,B[1]],.16,0x9aa3a5)}
  const w=line(.59,1);win(w,[1,3,5].map(i=>w.L*i/3));bays14(w,upper14(S),[S],3,E);eave14(w,E,1.5,1.2,-w.L,w.L+1.5);real.wall(w.f,-w.L,w.L,low,F[0]-.1,grid14(w,[.5,1.5,2.5,3.5,4.5,5.5].map(i=>w.L*i/3),[.7],.95,3),{skin:red,depth:.45})
  k.sign(0,.82*k.edge(0).L-k.edge(0).L/2,.12,17.55,'14',1.3,'#3f86b4')}
 mass(box(11.2,21.2,10.2,V-.2),deck,27,0xd7dada);for(const [p,q,s] of [[[11.2,10.2],[21.2,10.2],pale],[[11.2,10.2],[11.2,V-.2],pale],[[21.2,10.2],[21.2,V-.2],red]]){const a=side(p,q,[16,15]);real.wall(a.f,-a.L,a.L,deck,27.8,[],{skin:s,depth:.2});for(let x=-a.L+1.2;x<a.L;x+=1.5)if(s===pale)real.bar(a.f,x,.03,deck,.06,4.3,.06,0xa9b1b2)}
 for(const [u,v] of [[13.4,13],[13.4,16.5],[18.6,13.4]])put(u,v,27,2.3,1.8,2.3,0xaeb4b4)
 k.door(2,(c0+U)/2-U/2,-.5,{w:4.2,canopy:0,known:true,path:6})
}
// 14호관 동 사이 구름다리. 아래는 걸어서 지난다. 붉은 난간벽 사이로 물러난 유리, 지붕은 화단
const bridge14=(lo,floors,flip)=>k=>{
 const {red}=plaza14(),hi=lo+floors*4.5,r=k.rect(1,-k.edge(1).L/2+.3,k.edge(1).L/2-.3,-.3,-k.edge(0).L+.3)
 k.mass(r,lo-.4,hi,{all:null},{autoRoof:false,cope:null,roof:0x7e8b52,soffit:0x7a5a50});k.open(k.p)
 for(const j of [1,3]){const a=real.frame(k.edge(j),k.y0),L=k.edge(j).L/2
  for(let i=0;i<=floors;i++)real.wall(a,-L,L,lo-.5+i*4.5,lo+.95+i*4.5,[],{skin:red,depth:.3})
  for(let i=0;i<=floors;i++)real.bar(a,0,-.1,lo+.95+i*4.5,L*2,.1,.42,0xe0e0dc)
  for(let i=0;i<floors;i++)real.curtain(a,-L,L,[[lo+.95+i*4.5,lo+4+i*4.5,0,.8]],{o:-.5,pitch:1.2,floors:[lo+i*4.5],frame:0x59646a})}
 for(const j of [0,2]){const a=real.frame(k.edge(j),k.y0),L=k.edge(j).L/2;real.wall(a,-L,L,hi-.5,hi+.95,[],{skin:red,depth:.2})}
}
designs[33]=bridge14(9.4,1);designs[34]=bridge14(4.9,3)
// 15 인문대학: 엇갈린 두 날개, 석재 위 유리, 동쪽 유리 돌출부, 북서 붉은 탑과 옥상 정원 상자, 북동 바깥계단. 브이월드와 공식 사진 대조
designs[18]=k=>{
 const {at,box,side,mass,put}=plot(k,k.p[7],k.p[6],k.p[10]),{stone,red,alu,pale,band,steel}=plaza14(),dark=plain(0x4b555b,.45,.45),low=-1.6
 const F=[4.8,9.4,14,18.5],T=23.1,H=24.3,D=[9.3,8.2],A=111.8
 // 몸통: 남서 날개, 남쪽 붉은 동, 가운데, 북동 날개
 mass(box(0,19.5,0,17.8),0,T);mass(box(19.5,26.5,3.6,17.8),0,T);mass(box(26.5,56.6,0,17.8),0,T);mass(box(19.5,26.5,0,3.6),12.6,T);mass(box(0,10,17.8,26.4),0,T);mass(box(10,15.8,17.8,26.4),0,13.6,0xcfc8bc)
 mass(box(56.6,73.2,0,9.4),0,T);mass(box(56.6,66,9.4,10.2),0,T);mass(box(72.1,103.8,-8.2,9.3),0,T);mass(box(103.8,A,-.6,9.3),0,T);k.open(box(19.7,26.3,-1,3.5),box(103.9,A+.5,-8.6,-.7))
 const rim=a=>{real.wall(a.f,-a.L,a.L,T-.05,H,[],{skin:alu,depth:.25});real.bar(a.f,0,-.1,H,a.L*2+.1,.14,.5,0xe0e0dc)}
 const crown=a=>{real.curtain(a.f,-a.L,a.L,[[T,H,1,.9]],{pitch:1.3,o:.1,frame:0x7a888c});real.bar(a.f,0,.05,H,a.L*2+.2,.14,.6,0xe0e0dc);real.bar(a.f,0,.75,T-.12,a.L*2+.4,.14,1.5,0xb7bfc0)}
 const lit=(b)=>[[b,b+.75,1,.85],[b+.75,b+3.2,0],[b+3.2,b>18?T:b+4.6,2]]
 // 유리 층. b부터 지붕까지, n칸
 const glass=(a,b,n,bracket=true)=>{const fl=F.filter(y=>y>=b-.1),rows=fl.flatMap(lit);bays14(a,rows,fl,n,T,{post:.36});crown(a);if(bracket)for(let i=0;i<=n;i++)real.bar(a.f,lerp(-a.L+.17,a.L-.17,i/n),.8,T-.32,.14,.24,1.3,0x9aa6a8)}
 const rock=(a,xs,ys,y0,y1,skin=stone,w=2.35,h=2.3,extra=[])=>{const hs=grid14(a,xs,ys.map(y=>y+.9),w,h);real.wall(a.f,-a.L,a.L,y0,y1,[...hs,...extra],{skin,depth:.5,inset:.3});muntin14(a,hs)}
 const lip=(a,y)=>real.bar(a.f,0,.05,y-.15,a.L*2+.1,.28,.22,band)
 const spread=(L,n)=>Array.from({length:n},(_,i)=>L*(i+.5)/n)
 // 남서 날개 북서면: 석재 세 층, 유리 두 층, 움푹한 입구, 남서쪽 끝은 전부 유리
 {const a=side([9,0],[52,0],[30,9]),hs=grid14(a,spread(25,6).map(x=>x+18),[.9,...F.slice(0,2).map(y=>y+.9)],2.3,2.2),gate=[19.5-9-a.L,26.5-9-a.L,.02,12.6,[]]
  // 입구는 창틀 없이 뚫는다
  for(const [x0,x1,y0,y1,h] of [[-a.L,gate[0],low,F[2],[]],[gate[1],a.L,low,F[2],hs],[gate[0],gate[1],12.6,F[2],[]]])real.wall(a.f,x0,x1,y0,y1,h,{skin:stone,depth:.5,inset:.3})
  muntin14(a,hs);lip(a,F[2]);glass(a,F[2],10)
  const b=side([19.5,3.6],[26.5,3.6],[23,9]);real.curtain(b.f,-b.L,b.L,[[0,2.9,0],[2.9,4.8,1,.6],[4.8,8.3,0],[8.3,9.4,1,.6],[9.4,12.6,0]],{floors:[0,...F],pitch:1.4,frame:steel})
  for(const u of [19.5,26.5]){const c=side([u,0],[u,3.6],[u<20?15:30,2]);real.wall(c.f,-c.L,c.L,low,12.6,[],{skin:stone,depth:.4})}
  const e=side([0,0],[9,0],[5,9]);glass(e,0,2)}
 // 붉은 탑과 유리 계단
 {const top=26.8,a=side([51.8,-.45],[66.2,-.45],[60,6]),p=(u0,u1,hs=[])=>real.wall(a.f,u0-51.8-a.L,u1-51.8-a.L,low,top,hs,{skin:red,depth:.5})
  const slit=[54,56.6].flatMap(u=>[0,...F].map(y=>[u-51.8-a.L-.45,u-51.8-a.L+.45,y+1,y+3,[y+2.2]]))
  p(51.8,59,slit);p(65,66.2);real.curtain(a.f,59-51.8-a.L,65-51.8-a.L,Array.from({length:12},(_,i)=>[i*2.05-.6,i*2.05+1.45,i%2?2:0,.9]).filter(r=>r[1]<23.6),{pitch:1,o:-.08,frame:0x75848a});real.wall(a.f,59-51.8-a.L,65-51.8-a.L,22.2,top,[],{skin:red,depth:.5})
  real.bar(a.f,0,-.1,top,a.L*2+.2,.18,.6,0xe0e0dc);for(let i=0;i<11;i++){const y=i*2.1,l=i%2,[x,z]=at(l?59.5:64.5,.3),[X,Z]=at(l?64.5:59.5,.3);beam([x,k.y0+y+.2,z],[X,k.y0+y+2.3,Z],.16,0x9aa3a5)}
  k.sign(6,28.3-59.5,.75,25,'인천대학교',1.25,'#d9cfc6')
  mass(box(50,66.2,-.3,8.6),T-.3,26.6,0xe3e6e6);for(const [q,r,s] of [[[50,-.3],[50,8.6],pale],[[50,8.6],[58,8.6],pale],[[58,8.6],[66.2,8.6],red],[[66.2,-.45],[66.2,8.6],red],[[50,-.3],[51.8,-.3],pale]]){const c=side(q,r,[58,4]);real.wall(c.f,-c.L,c.L,T-.3,top,[],{skin:s,depth:.25});if(s===pale)for(let x=-c.L+.8;x<c.L;x+=1.3)real.bar(c.f,x,.03,T,.05,3.6,.06,0xa9b1b2)}
  const g=side([66.2,0],[72.1,0],[69,6]);real.curtain(g.f,-g.L,g.L,[[low,.75,1,.6],[.75,2.95,0],[2.95,4.8,1,.7],...F.flatMap(lit)],{floors:[0,...F],pitch:1.2,frame:0x59646a});crown(g)}
 // 북동 날개 북서면: 양쪽 붉은 벽 사이 유리 세 층
 {const a=side([72.1,-8.2],[80.6,-8.2],[80,2]),b=side([80.6,-8.2],[99.4,-8.2],[80,2]),c=side([99.4,-8.2],[103.8,-8.2],[80,2])
  rock(a,[2.4,6],[0,...F],low,H,red,2.3,2.2);rock(c,[2.2],[0,...F],low,H,red,.95,2.2)
  rock(b,spread(18.8,5),[0,F[0]],low,F[1],stone,2.3,2.2);lip(b,F[1]);glass(b,F[1],5)
  for(const q of [a,c])real.bar(q.f,0,-.1,H,q.L*2+.1,.16,.6,0xe0e0dc)
  const e=side([72.1,-8.2],[72.1,0],[80,-4]);rock(e,[4.1],F,low,H,red,1,2.2);real.bar(e.f,0,-.1,H,e.L*2,.16,.6,0xe0e0dc)}
 // 북동 끝: 동쪽 유리 모서리, 붉은 벽, 바깥계단과 바깥 기둥벽
 {const a=side([A,6.2],[A,9.3],[90,5]),b=side([A,-.6],[A,6.2],[90,5]);rock(a,[],[],low,F[1]);glass(a,F[1],1);rock(b,[4.6],[0,...F],low,H,red,1,1.7);real.bar(b.f,0,-.1,H,b.L*2,.16,.6,0xe0e0dc)
  for(const y of F.slice(1)){real.bar(b.f,1.3,.7,y-.1,2.6,.18,1.4,0xc9cdcc);for(const h of [.5,1])real.bar(b.f,1.3,1.38,y+h,2.6,.05,.05,0x9aa6a8);for(const q of [0,1.3,2.6])real.bar(b.f,q,1.38,y,.05,1.05,.05,0x9aa6a8)}
  const c=side([103.8,-.6],[A,-.6],[107,5]),d=side([103.8,-8.2],[103.8,-.6],[95,-4]);real.wall(c.f,-c.L,c.L,low,H,[],{skin:red,depth:.35});real.wall(d.f,-d.L,d.L,low,H,[0,...F].map(y=>[2-.6,2+.6,y+.05,y+2.3,[]]),{skin:red,depth:.35,sill:false})
  const e=side([103.8,-8.2],[107.2,-8.2],[105,-4]);real.wall(e.f,-e.L,e.L,low,H,[],{skin:red,depth:.4});const w=side([107.2,-8.2],[107.2,-6.6],[105,-7]);real.wall(w.f,-w.L,w.L,low,H,[],{skin:red,depth:.4});for(const [u,v] of [[104.6,-8],[105.8,-8],[107,-8]])(k.posts??=[]).push([...at(u,v),.6])
  const r=-Math.atan2(k.p[6][1]-k.p[7][1],k.p[6][0]-k.p[7][0])
  for(let i=0;i<5;i++){const y0=i?F[i-1]:0,h=(F[i]??T)-y0,mid=y0+h/2;if(i===4)break
   if(i)put(105,-3.6,y0-.2,2.4,.2,5.6,0xb9bab5);put(110.6,-3.6,mid-.2,2.2,.2,5.6,0xb9bab5)
   // 두 갈래 계단과 막힌 난간벽
   for(const [v,s,b] of [[-5,1,y0],[-2.1,-1,mid]]){for(let n=0;n<12;n++)put(106.2+(s>0?n:11-n)*.3+.15,v,b+(n+1)*h/24-.17,.3,.17,2.5,0xb4b5b0);const P=at(s>0?106.2:109.8,v-1.3),Q=at(s>0?109.8:106.2,v-1.3);beam([P[0],k.y0+b+.6,P[1]],[Q[0],k.y0+b+h/2+.6,Q[1]],.14,0xdad9d4);beam([P[0],k.y0+b+1.05,P[1]],[Q[0],k.y0+b+h/2+1.05,Q[1]],.08,0xdad9d4)}
   put(111.65,-3.6,mid,.14,1.05,5.6,0xdad9d4);if(i)put(105,-6.35,y0,2.4,1.05,.14,0xdad9d4)}
  put(108,-3.6,T-.2,7.6,.2,6,0xb9bab5);put(105,-3.6,F[3]-.2,2.4,.2,5.6,0xb9bab5)}
 // 북동 날개 남동면: 유리가 가운데에서 한 층 내려간다
 {const a=side([73.2,9.35],[92,9.35],[85,0]),b=side([92,9.35],[A,9.35],[85,0])
  rock(a,spread(18.8,5),F.slice(0,2),F[0],F[2]);glass(a,F[2],5);lip(a,F[2]);rock(b,spread(19.8,5),[F[0]],F[0],F[1]);glass(b,F[1],5);lip(b,F[1])
  for(const [q,n] of [[a,5],[b,5]]){rock(q,spread(q.L*2,n).flatMap(x=>[x-.95,x+.95]),[.2],low,F[0]-.1,red,.95,2);lip(q,F[0])}}
 // 남서 날개 남동면
 {const a=side([15.8,17.8],[55.8,17.8],[30,9]);rock(a,spread(40,9),F.slice(0,2),F[0],F[2]);lip(a,F[2]);glass(a,F[2],9);rock(a,spread(40,9).flatMap(x=>[x-.95,x+.95]),[.2],low,F[0]-.1,red,.95,2);lip(a,F[0])
  const b=side([10,17.8],[15.8,17.8],[12,9]);glass(b,F[2],1,false)}
 // 남서 끝: 유리 다섯 층, 붉은 벽과 가는 창, 남쪽 낮은 석재 상자
 {const a=side([0,0],[0,14.6],[9,9]);glass(a,0,4)
  const b=side([0,14.6],[0,26.4],[5,20]),n=[0,...F].flatMap(y=>[[2.2-b.L-.4,2.2-b.L+.4,y+1,y+2.6,[]],[8.6-b.L-.4,8.6-b.L+.4,y+1,y+2.6,[]]]);real.wall(b.f,-b.L,b.L,low,H,n,{skin:red,depth:.45})
  const c=side([0,26.4],[8,26.4],[5,20]);real.wall(c.f,-c.L,c.L,low,H,[],{skin:red,depth:.45});const g=side([8,26.35],[10,26.35],[5,20]);real.curtain(g.f,-g.L,g.L,[[low,.75,1,.6],[.75,2.95,0],[2.95,4.8,1,.7],...F.flatMap(lit)],{floors:[0,...F],pitch:1,frame:0x59646a});crown(g)
  const e=side([10,17.8],[10,26.4],[5,20]);real.wall(e.f,-e.L,e.L,13.5,H,[],{skin:alu,depth:.3});for(let y=14.2;y<H;y+=.8)real.bar(e.f,0,.02,y,e.L*2,.03,.05,0x7f888a)
  for(const q of [b,c])real.bar(q.f,0,-.1,H,q.L*2+.2,.16,.6,0xe0e0dc)
  const s=side([10,26.4],[15.8,26.4],[12,20]),t=side([15.8,17.8],[15.8,26.4],[12,20]);real.wall(s.f,-s.L,s.L,3.4,14.3,[],{skin:stone,depth:.45});real.curtain(s.f,-s.L,s.L,[[low,.3,1,.5],[.3,3.4,0,.6]],{o:-.35,pitch:1.2,frame:0x3f484c});rock(t,[2.4],F.slice(0,2),low,14.3);for(const q of [s,t])real.bar(q.f,0,-.1,14.3,q.L*2+.1,.16,.6,0xe0e0dc)}
 // 동쪽 유리 돌출부: 어두운 금속 틀이 지붕 위로 비스듬히 나온다
 {const L=k.edge(11).L/2,o=k.edge(11).at,ref=at(58,8),a=(()=>{const f=real.span(k.p[11],k.p[12],ref,k.y0);return {f,L:f.L/2}})(),b=(()=>{const f=real.span(k.p[12],k.p[13],ref,k.y0);return {f,L:f.L/2}})()
  k.mass([k.p[11],k.p[12],k.p[13],at(66,8),at(56,10)],0,T+1,{all:null},{autoRoof:false,cope:null,roof:0x7d878b})
  const rows=[[low,.2,1,.5],[.2,2.9,0],[2.9,4.8,1,.6],...F.flatMap(lit),[T,T+1.6,2]];real.curtain(a.f,-a.L+.5,a.L-.5,rows,{floors:[0,...F],pitch:1.2,frame:0x59646a});real.curtain(b.f,-b.L,b.L,rows,{floors:[0,...F],pitch:1.2,frame:0x49555a})
  for(const s of [-a.L+.3,a.L-.3])real.bar(a.f,s,.35,low,.6,26.4-low,1.5,0x4b555b);for(const y of F)real.bar(a.f,0,.12,y-.15,a.L*2-1,.3,.2,0x59646a)
  real.bar(a.f,0,-.6,25.8,a.L*2+.2,.6,3.4,0x4b555b);for(let i=0;i<9;i++)real.bar(a.f,0,-2.8-i*.62,25.9,a.L*2-.4,.4,.14,0x59646a);for(const s of [-a.L+.3,a.L-.3]){real.bar(a.f,s,-4.4,25.8,.4,.6,7.4,0x4b555b);real.bar(a.f,s,-7.8,T,.4,2.9,.4,0x4b555b)}
  // 붉은 벽 앞 현관 차양
  real.bar(a.f,-1,1.7,3.3,5.6,.3,3.4,0xc9cdcc);for(const s of [-3.4,1.4]){real.bar(a.f,s,3,low,.22,3.4-low,.22,0x9aa6a8);(k.posts??=[]).push([...a.f.at(s,3),.2])}
  k.door(11,-1,.06,{w:4.2,canopy:0,known:true,path:5})}
 // 북서 두 층 상자: 어두운 금속판, 옥상 정원
 {const q=[[56.7,-18.6],[72.1,-18.6],[72.1,-8.2],[72.1,0],[56.7,0]];mass(box(56.7,72.1,-18.6,-.5),0,9.3,0x8f867a)
  for(const [p,r,w] of [[[56.7,-18.6],[72.1,-18.6],0],[[72.1,-18.6],[72.1,-8.2],0],[[56.7,-18.6],[56.7,-.5],1]]){const c=side(p,r,[64,-9]);real.wall(c.f,-c.L,c.L,low,10.4,w?Array.from({length:7},(_,i)=>[-c.L+2+i*2.05,-c.L+3+i*2.05,1.2,8.8,[4.8]]):[],{skin:dark,depth:.35,sill:false});real.bar(c.f,0,-.1,10.4,c.L*2+.1,.14,.5,0xc9cdcc);for(let y=.6;y<10.4;y+=1.2)if(!w)real.bar(c.f,0,.02,y,c.L*2,.03,.05,0x3a4348);if(!w)for(let x=-c.L+1.5;x<c.L;x+=1.5)real.bar(c.f,x,.02,low,.03,10.4-low,.05,0x3a4348)}
  for(const [u,v,w,d] of [[64.4,-17,13,1.6],[58.3,-10,1.6,11],[70.6,-10,1.6,11]]){put(u,v,9.3,w,.55,d,0x9a948a);put(u,v,9.8,w-.3,.14,d-.3,0x5f7a3a)}
  // 상자 남서쪽 짧은 바깥계단
  k.door(5,5,.06,{w:2.2,main:false,canopy:1.6})}
 k.sign(6,28.3-14,.3,13.1,'15',1.3,'#d5d9d9');k.door(6,28.3-23,-3.55,{w:4,main:false,canopy:0,known:true,path:5})
}
// 16 예술체육대학: 한 층 높이의 석재 상자를 띄우고 그 아래 타원 유리 원통과 깊은 입구. 브이월드 실사 표면 높이와 공식 사진 대조
designs[16]=k=>{
 const {at,box,side,mass,put}=plot(k,k.p[4],k.p[5],k.p[3]),stone=masonry('ashlar',0xbdaa82),red=masonry('ashlar',0xa36b5c),{alu,band,steel}=plaza14(),dark=0x4d565a,low=-1.6
 const F=[4.6,9],B=12.4,H=18.8,P=19.6,A=79.6,V=24.1
 mass(box(0,A,0,V),B,H,0xaaa08a,0x55534c);mass(box(0,41,1.2,V),0,B);mass(box(0,10.4,0,1.2),0,B);mass(box(17,41,0,1.2),0,B);mass(box(10.4,17,0,1.2),7.6,B);mass(box(41,53,8,16.5),0,B)
 k.open(box(41.2,A,-.6,7.8),box(41.2,A,16.7,V+.6),box(10.6,16.8,-.6,1.1))
 const cap=a=>real.bar(a.f,0,-.12,P,a.L*2+.1,.16,.6,0xe0e0dc)
 const holes=(a,xs,y,w=2.5,h=2.1)=>xs.map(x=>[x-a.L-w/2,x-a.L+w/2,y,y+h,[y+h*.35]])
 const half=(a,h)=>{for(const [x0,x1,b,t] of h)if(x1-x0>1.8)real.bar(a.f,(x0+x1)/2,-.26,b,.07,t-b,.1,0x5a6468)}
 const row=Array.from({length:18},(_,i)=>6.6+i*3.88)
 // 벽에서 튀어나온 유리 상자
 const bay=(a,u0,u1,y0,y1,d=1.3)=>{const w=u1-u0,s=(u0+u1)/2-a.L;real.bar(a.f,s,d/2,y0,w,.35,d,dark);real.bar(a.f,s,d/2,y1-.35,w,.35,d,dark);for(const q of [-1,1])real.bar(a.f,s+q*(w/2-.15),d/2,y0,.3,y1-y0,d,dark);real.curtain(a.f,u0-a.L+.3,u1-a.L-.3,[[y0+.35,y0+1.1,2],[y0+1.1,y1-1.2,0],[y1-1.2,y1-.35,2]],{o:d-.12,floors:[y0],pitch:1.35,frame:0x59646a})}
 // 남동면
 {
  const a=side([0,0],[A,0],[40,9]),h=[...holes(a,row,14.9),...holes(a,[2.6],14.9,.6,2.1),...holes(a,[76.6,78],14.9,.55,2.1)];real.wall(a.f,-a.L,a.L,B-.5,P,h,{skin:stone,depth:.5,inset:.3});half(a,h);cap(a);real.bar(a.f,0,-1.2,B-.55,a.L*2,.12,2.6,0x55534c)
  k.sign(4,A*.9-A/2,.12,18.4,'16',1.5,'#2f9d99')
  const b=side([0,0],[41,0],[20,9]),up=holes(b,[7,10.6,14.8,18.2,22],9.6),gate=[10.4-b.L,17-b.L];half(b,up)
  real.wall(b.f,-b.L,gate[0],low,B-.4,[...up.filter(q=>q[1]<gate[0]),[2-b.L,9.8-b.L,5.4,7.7,[]],...[2.6,4.6,6.6,8.6].map(x=>[x-b.L-.3,x-b.L+.3,1.4,3,[]])],{skin:stone,depth:.5,inset:.3})
  real.wall(b.f,gate[0],gate[1],7.6,B-.4,up.filter(q=>q[0]>=gate[0]&&q[1]<=gate[1]),{skin:stone,depth:.5,inset:.3});real.wall(b.f,gate[1],b.L,low,B-.4,[...up.filter(q=>q[0]>=gate[1]),...holes(b,[20,22.6],5.2,1,2.3),[25-b.L,40-b.L,5,7.4,[]],[25-b.L,40-b.L,.9,3.4,[2.6]]],{skin:stone,depth:.5,inset:.3})
  for(let x=26.5;x<40;x+=1.5)for(const [y,t] of [[5,2.4],[.9,2.5]])real.bar(b.f,x-b.L,-.26,y,.07,t,.1,0x5a6468)
  bay(b,24.2,40.8,8.2,13.4)
  const c=side([10.4,1.2],[17,1.2],[14,9]);real.curtain(c.f,-c.L,c.L,[[0,2.9,0],[2.9,4.6,1,.6],[4.6,7.6,0,.8]],{floors:[0,4.6],pitch:1.3,frame:steel});for(const u of [10.4,17]){const e=side([u,0],[u,1.2],[u<12?5:25,1]);real.wall(e.f,-e.L,e.L,low,7.6,[],{skin:stone,depth:.35})}
 }
 // 가운데 깊은 입구: 유리벽, 석재 옆벽, 붉은 벽
 {
  const g=side([41,8],[53,8],[47,12]);real.curtain(g.f,-g.L,g.L,[[0,3,0],[3,4.6,2,.7],[4.6,8.4,0],[8.4,9.2,1,.6],[9.2,B,0,.8]],{floors:[0,4.6,9.2],pitch:1.5,frame:dark});real.bar(g.f,-1,1.1,3.2,6,.2,2.2,0xaab2b3)
  const n=side([41,16.5],[53,16.5],[47,12]);real.wall(n.f,-n.L,n.L,3.4,B,[],{skin:red,depth:.4});real.curtain(n.f,-n.L,n.L,[[low,.3,1,.5],[.3,3.4,0,.8]],{pitch:1.5,frame:dark})
  const s=side([41,0],[41,V],[20,9]);real.wall(s.f,-s.L,s.L,low,B-.2,[],{skin:stone,depth:.45})
  const r=side([40,V-1.6],[62,V-1.6],[50,12]);real.wall(r.f,-r.L,r.L,8.4,B,[],{skin:red,depth:.4})
 }
 // 타원 유리 원통. 가로 창틀이 촘촘하고 위는 화단이 있는 노대
 {
  const c=[64.6,12.1],rx=11.9,ry=12.9,top=10.1,N=44,pt=i=>[c[0]+rx*Math.cos(i/N*Math.PI*2),c[1]+ry*Math.sin(i/N*Math.PI*2)],rows=[[low,.4,1,.6]];for(let j=0;j<11;j++)rows.push([.4+j*.86,.4+(j+1)*.86,j%5===4?2:0,j%5===4?.8:1])
  mass(Array.from({length:N},(_,i)=>at(...pt(i))),0,top-.2,0x7f8a63)
  for(let i=0;i<N;i++){const a=side(pt(i),pt(i+1),c);real.curtain(a.f,-a.L,a.L,rows,{floors:[0,4.7],pitch:3,frame:0x8b9698,wide:.07});real.bar(a.f,0,-.1,top-.25,a.L*2+.06,.45,.35,0xb9c0c1);real.bar(a.f,0,-.1,top+1,a.L*2+.04,.06,.06,0x9aa6a8)}
  for(const [u,v] of [[58,3.4],[58,21],[69,3],[69,21.2],[77.2,6],[77.2,18]]){const [x,z]=at(u,v),y=(u-c[0])**2/rx**2+(v-c[1])**2/ry**2<1?top-.3:low;part(x,k.y0+y,z,.62,B-y,.62,0xc9cdcc,.2);if(y<0)(k.posts??=[]).push([x,z,.5])}
  for(const v of [2.4,21.8]){const [x,z]=at(70.4,v),[X,Z]=at(74.6,v);beam([x,k.y0+top-.2,z],[X,k.y0+B,Z],.5,0xc9cdcc)}
 }
 // 북서면
 {
  const a=side([0,V],[A,V],[40,12]),xs=[7.1,10.1,14.7,18.3,23.3,26.9,31,34.3],up=[...holes(a,xs,14.9),...holes(a,[2.4,3.7,59,61,75.4,77.2],14.9,.6,2.1)];real.wall(a.f,-a.L,a.L,B-.5,P,up,{skin:stone,depth:.5,inset:.3});half(a,up);cap(a);real.bar(a.f,0,-1.2,B-.55,a.L*2,.12,2.6,0x55534c)
  const b=side([0,V],[41,V],[20,12]),hs=[...holes(b,xs.filter(x=>x<9||x>17),10.3),...holes(b,xs,5.7),...F.flatMap(y=>holes(b,[2.4,3.7],y+1.2,.6,2.1)),...holes(b,[2.4,3.7,7.1,20,22,24,26,28,30,32,34,36],1.3,.6,1.7),[9.6-b.L,16.4-b.L,9.9,12,[]],[10.6-b.L,17-b.L,.02,3.4,[]]];real.wall(b.f,-b.L,b.L,low,B-.4,hs,{skin:stone,depth:.5,inset:.3});half(b,hs)
  // 3층 세로 루버 창
  for(let x=9.9;x<16.4;x+=.42)real.bar(b.f,x-b.L,.12,9.8,.1,2.3,.42,0xb9c0c1);for(const y of [9.6,12.1])real.bar(b.f,13-b.L,.14,y,7.4,.2,.5,0xb9c0c1)
  bay(a,39.8,56,12.8,18);bay(a,63,72.7,12.8,18);k.sign(2,39.8-14,.12,18.7,'16',1.5,'#5d7f86')
 }
 // 남서 끝: 세로 유리 틈 둘, 꼭대기 층 가운데는 하늘이 보이는 노대
 {
  const a=side([0,0],[0,V],[9,12]),z=[[3.4,2.4],[12.1,3.6],[20.7,2.4]],hs=[];for(const y of [.9,5.7,10.2,14.9])for(const [v,w] of z)hs.push([v-a.L-w/2,v-a.L+w/2,y,y+2.1,[y+.75]])
  for(const v of [7.6,16.5])hs.push([v-a.L-.85,v-a.L+.85,.4,18,[3.2,5,7.8,9.6,12.4,14.2,17]]);real.wall(a.f,-a.L,a.L,low,P,hs,{skin:stone,depth:.5,inset:.35});half(a,hs);cap(a)
  const n=side([A,0],[A,V],[70,12]),q=[[2.4,2.2],[12,2.2]].map(([v,w])=>[v-n.L-w/2,v-n.L+w/2,14.9,17,[15.7]]);real.wall(n.f,-n.L,n.L,B-.5,P,[...q,[5.2-n.L,5.9-n.L,14.9,17,[]]],{skin:stone,depth:.5,inset:.3});cap(n)
 }
 // 북동 계단탑: 회색 판과 촘촘한 가로줄
 {
  const b=[[79.8,14.1],[87.8,14.1],[87.8,18.5],[79.8,18.5]];mass(box(79.8,87.8,14.1,18.5),0,18.9,0xb4b8b6)
  b.forEach((p,i)=>{const a=side(p,b[(i+1)%4],[83.8,16.3]);real.wall(a.f,-a.L,a.L,low,19.1,[],{skin:plain(0xa3a9a8,.55,.3),depth:.3});for(let y=.5;y<19;y+=.75)real.bar(a.f,0,.02,y,a.L*2,.05,.07,0x7e8788)})
 }
 // 옥상: 붉은 옥탑, 긴 천창, 설비
 {
  mass(box(3.6,15.4,7.8,14.8),H,22.4,0xe3e6e6);for(const [p,q] of [[[3.6,7.8],[15.4,7.8]],[[3.6,14.8],[15.4,14.8]],[[3.6,7.8],[3.6,14.8]],[[15.4,7.8],[15.4,14.8]]]){const a=side(p,q,[9,11]);real.wall(a.f,-a.L,a.L,H-.1,22.6,[],{skin:red,depth:.25});real.bar(a.f,0,0,22.6,a.L*2+.3,.14,.4,0xe0e0dc)}
  const u0=39.9,u1=54.9,v0=9.1,v1=15.1,m=(v0+v1)/2,skin=new T.MeshStandardMaterial({color:0x86a7a6,roughness:.12,metalness:.5,side:T.DoubleSide}),pt=(u,v,y)=>{const [x,z]=at(u,v);return [x,k.y0+y,z]};mass(box(u0,u1,v0,v1),H,H+.6,0x7b8b8c)
  for(const v of [v0,v1]){const q=[pt(u0,v,H+.6),pt(u1,v,H+.6),pt(u1,m,H+1.9),pt(u0,m,H+1.9)],g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,1,2,0,2,3].flatMap(i=>q[i]),3));g.computeVertexNormals();real.add(new T.Mesh(g,skin));for(let i=0;i<=12;i++){const u=lerp(u0,u1,i/12);beam(pt(u,v,H+.66),pt(u,m,H+1.96),.08,0xd4dada)}beam(pt(u0,(v+m)/2,H+1.3),pt(u1,(v+m)/2,H+1.3),.07,0xd4dada)}
  for(const u of [u0,u1]){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([pt(u,v0,H+.6),pt(u,v1,H+.6),pt(u,m,H+1.9)].flat(),3));g.computeVertexNormals();real.add(new T.Mesh(g,skin))}
  for(const [u,v,w,d] of [[8,18.6,2.6,1.6],[38,20,1.8,1.4],[60,20.4,4.4,1.4],[63,21,1.4,2]])put(u,v,H,w,1.1,d,0xb9bdbb)
 }
 k.door(4,47-A/2,-7.9,{w:4.6,canopy:0,known:true,path:12});k.door(2,A/2-13.8,-.25,{w:3.8,main:false,canopy:1.4})
}
// 17 학생회관. 두 날개 사이 개방 복도와 V자 지지대, 주출입구 앞 원형 쉼터
designs[30]=k=>{
 const white=0xced0cc,ochre=0xd3c3a0,steel=0x77838a,stone=plain(0xd9dbd8,.5,.12),red=masonry('ashlar',0xa36b5c)
 const e=k.edge(0),at=(u,v)=>e.at(u-e.L/2,-v)
 for(const j of [13,7]){
  const L=E(k,j),r=k.rect(j,-L,L,0,-14.8),main=j===(k.edge(13).at(0,0)[1]>k.edge(7).at(0,0)[1]?13:7)
  // 길 쪽 날개의 남동 모서리 1층은 기둥만 남긴 필로티다(카카오 2026-08). 안으로 들어간 깊이 8.6m는 칸 수로 추정
  const far=main?8.6:2.4,plus=k.edge(j).at(1,0)[0]>k.edge(j).at(-1,0)[0],inner=k.rect(j,-L+(plus?2.4:far),L-(plus?far:2.4),-2.2,-12.6)
  k.mass(r,4.4,17,{all:null},{cope:null,soffit:0x8f9090,roof:0xb5ae9f,autoRoof:false})
  for(let b=0;b<4;b++){
   const f=real.frame(k.edge(b,r),k.y0),l=k.edge(b,r).L/2,short=b%2===1,holes=[]
   const count=short?3:15
   // 길 쪽(남서) 긴 면: 남동 모서리에서 다섯째·여섯째 칸은 2~3층을 튼 큰 개구부, 먼 끝 4층 두 칸은 발코니(카카오 2026-08·네이버 2026-04)
   const [mx,mz]=f.at(0,0),street=!short&&main&&mx-mz<Math.min(...[0,1,2,3].filter(q=>q!==b).map(q=>{const p=k.edge(q,r).at(0,0);return p[0]-p[1]})),end=f.at(l,0)[0]>f.at(-l,0)[0]?1:-1
   const bay=s=>(l-end*s)/(2*l/15),gap=(s,y)=>street&&(y<13?bay(s)>4&&bay(s)<6:bay(s)>11&&bay(s)<13)
   // 남동 끝면은 창이 두 줄이다. 가운데 좁은 창과 길 반대쪽 모서리 창
   const tip=short&&main&&mx-mz>Math.max(...[0,1,2,3].filter(q=>q!==b&&q%2).map(q=>{const p=k.edge(q,r).at(0,0);return p[0]-p[1]})),near=f.at(l,0)[0]-f.at(l,0)[1]<f.at(-l,0)[0]-f.at(-l,0)[1]?1:-1
   for(const y of [5.3,9.2,13.1])for(let i=0;i<count;i++){
    const s=(i+.5)*l*2/count-l,w=short?.63:1.07
    if(tip){if(i<2){const c=near*(l-l*2*[.4,.9][i]),q=[.55,.8][i];holes.push([c-q,c+q,y,y+2.92,[y+2.05]])}}
    else if(short)holes.push([s-w,s+w,y,y+2.92,[y+2.05]])
    else if(gap(s,y))continue
    else for(const a of [-.62,.62])holes.push([s+a-.36,s+a+.36,y+.1,y+2.75,[y+2.05]])
   }
   const p=2*l/15,open=end*(l-5*p)
   if(street){
    const c=end*(l-12*p)
    holes.push([open-p,open+p,5.3,12,[]],[c-p,c+p,13,15.9,[]])
    real.bar(f,open,-.2,5.3,2*p-.04,6.7,.06,0x24282b);real.bar(f,open,.55,12,2*p+.9,.3,1.5,0xb9bcb9)
    real.bar(f,c,-.2,13,2*p-.04,2.9,.06,0x3b3f41);real.bar(f,c,-.05,13,2*p,1,.08,0x8d9699)
   }
   real.wall(f,-l,l,4.5,17.32,holes,{skin:short?red:stone,floor:3.9,inset:.28})
   for(const h of [4.4,8.2,12.1,16]){
    // 큰 개구부 자리에서는 층 띠가 끊긴다
    const runs=street&&h===8.2?[[-l,open-p],[open+p,l]]:[[-l,l]]
    for(const [a,z] of runs){real.bar(f,(a+z)/2,0,h,z-a,.86,.41,ochre);real.bar(f,(a+z)/2,.22,h,z-a,.056,.06,steel)}
    // 금속판 세로 줄눈
    if(!short&&h<16)for(let i=0;i<=count*2;i++)real.bar(f,-l+i*l/count,.015,h+.86,.03,3,.02,0xa9aeae)
   }
   real.bar(f,0,-.1,17.3,l*2+.24,.12,.52,white)
   const g=real.frame(k.edge(b,inner),k.y0),w=k.edge(b,inner).L/2
   if(tip)real.wall(g,-w,w,0,4.4,[],{skin:red,depth:.3})
   else real.curtain(g,-w,w,[[0,2.94,0],[2.94,3.7,2],[3.7,4.4,1]],{pitch:1.24,frame:steel})
   real.soft(g,-w,w,4.4,2.6,.1,.42)
   if(short)k.open(k.rect(b,-l,l,.32,-2.32,r))
   else{
    for(let i=0;i<8;i++){
     const s=lerp(-l+1,l-1,i/7)
     real.bar(f,s,-.72,-.42,.71,4.82,.73,0xc5c2be)
     ;(k.posts??=[]).push([...f.at(s,-.72),.51])
    }
    k.open(k.rect(b,-l,l,.35,-2.14,r))
   }
  }
  {const p=k.edge(1,r).at(0,0),q=k.edge(3,r).at(0,0),tip=main&&p[0]-p[1]>q[0]-q[1];k.door(1,2,tip?-8.45:-2.29,{main:j===13,canopy:0,w:3.4},r)}
  if(j===13){
   k.box(0,-L+8,1.34,3.18,11,.17,3.21,0x345f90,cube,r)
   for(let i=-4;i<=4;i++)k.box(0,-L+8+i*1.2,1.35,3.28,.06,.04,3.17,white,cube,r)
  }
  const roof=real.frame(k.edge(0,r),k.y0),s=j===13?11:-15
  real.bar(roof,s,-7,17,8.5,3.16,6.68,0xa36b5c)
  real.bar(roof,s,-7,20.16,8.82,.21,6.92,white)
  real.bar(roof,s,-3.64,18.12,2.18,.91,.06,0x435560)
  for(let i=0;i<3;i++)real.bar(roof,s+5.6,-5-i*1.54,17.05,1.54,.75,1.19,steel)
 }
 // 옥상 태양광은 상공에서 보이는 대각선 방향으로 세운다.
 for(let i=0;i<8;i++){
  for(let j=0;j<4;j++){
   const u=8+(i-3.5)*1.06-j*.62,d=27+(i-3.5)*.66+j*.99
   const [x,z]=at(u,d),h=.35+j*.26
   part(x,k.y0+17,z,.09,h,.09,steel)
   part(x,k.y0+17+h,z,1.218,.11,1.13,0x3e5870,e.r-.56)
  }
 }
 const link=k.rect(10,-10.4,10.4,0,-5.65)
 k.open(link,k.rect(10,-6,6,1,-12))
 for(const y of [4.4,8.2,12]){
  real.plate(link,k.y0+y,.78,plain(white,.68,.15))
  const f=real.frame(k.edge(10),k.y0)
  for(const h of [.86,1.74])real.bar(f,0,-.21,y+h,19.4,.065,.085,steel)
  for(let i=-20;i<=20;i++)real.bar(f,i*.48,-.21,y+.79,.03,.95,.04,steel)
 }
 for(const s of [-10,-5.2,5.2,10])k.box(10,s,-.64,-.34,.58,16.96,.72,0xb3b6b6)
 for(const s of [-5.2,5.2])for(const a of [-1,1])k.brace(10,s,12.78,s+a*1.46,16.15,-.59,.32,white)
 k.box(10,0,-2.12,16.1,21,.45,5.12,white)
 for(let i=0;i<8;i++)k.box(10,-3+i*.85,-1.2,0,.76,1.08,.82,i<4?0xbb9347:0x416a88)
 // 앞쪽 작은 쉼터와 건물 사이 보행축. 좌석과 덮개 치수는 추정.
 const g=gateFrame(...at(0,0),e.r)
 land.extra.push(()=>{
  g.apron({u:[-1,40],v:[0,13.6],roads:[],side:'#a86250',tile:[.35,.18],draw:p=>{
   p.fill(17.3,22.8,0,13.6,'#a8a69d')
   for(let x=-1;x<40;x+=3.3)for(let y=0;y<14;y+=3.3)p.fill(x,x+.49,y,y+.49,'#d3a183')
  }})
  g.apron({u:[15.6,24],v:[-47,0],roads:[],side:'#b3afa5',tile:[.6,.6],draw:p=>p.fill(17.4,22.72,-47,0,'#987365')})
  g.apron({u:[10,29],v:[-53,-47],roads:[],side:'#ac9e8d',tile:[.46,.46]})
  g.apron({u:[0,40],v:[-65,-53],roads:[],side:'#a85d4b',tile:[.35,.18],draw:p=>{
   for(let i=0;i<10;i++)p.fill(4.1*i,4.1*i+.46,-65,-53,'#c68868')
  }})
  const arc=(i,h)=>[8+7.45*Math.cos(i),9+6.15*Math.sin(i),h]
  for(const [a,b,cover] of [[3.38,4.42,false],[4.96,6.02,false],[.64,1.99,true]]){
   for(let i=0;i<10;i++){
    const t=a+(b-a)*i/10,u=t+(b-a)/10
    g.bar(arc(t,.57),arc(u,.57),.28,0xc2c1bb,.62)
    if(i%3===0)g.put(...arc(t,0),.11,cover?3.12:.58,.12,steel)
    if(cover)g.bar(arc(t,3.12),arc(u,3.12),.16,0xe5e5df,3.3)
   }
  }
  for(const u of [-1.7,15.6,27,35])for(let j=0;j<6;j++)bushes.push([...g.at(u,3+j),.85,1.21])
  plantTrees([g.at(1.3,4),g.at(29,8),g.at(36,9),g.at(42,-14),g.at(42,-29)])
 })
}
// 18 기숙사: 벽돌 하부 2개 층 위 고층동
// 19 융합자유전공대학: 창 없는 밝은 패널 홀, 상부 짙은 루버, 돌출한 짙은 석재 탑
// ───── 27·28·29호관과 공중보행로(2026-12-29) ─────
// 높이는 브이월드 실사 표면 높이에서 앞길(해발 5.7m)을 뺀 값이다. 세 건물의 층 바닥이 같고, 두 번째 값이 보행로 높이다.
const DECK_WELL=land.deckWell=[[-53.5,292.6],[-48.5,292.2],[-44.6,295.6],[-36,301.5],[-27.6,307.6],[-27.4,311.6],[-40,312],[-52,311.2],[-60,312.4],[-66,313.2],[-68,308.6],[-61.5,300.5]]
const DECK=land.deckY=6.3,SF=[6.3,10.4,14.7,19,23.2,27.5]
// 임의 윤곽의 두꺼운 벽. holes=[왼쪽,오른쪽,아래,위,가로 창틀들], opens는 유리 없이 뚫린 곳. 창은 세로 창틀로 둘로 나눈다
const cutWall=(f,out,holes,skin,{o=0,depth=.45,inset=.24,opens=[],floors=SF}={})=>{
 const v=q=>new T.Vector2(...q),sh=new T.Shape(out.map(v));for(const [a,b,c,d] of [...holes,...opens])sh.holes.push(new T.Path([[a,c],[b,c],[b,d],[a,d]].map(v)))
 const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth,bevelEnabled:false}).translate(0,0,-depth/2),skin),[x,z]=f.at(0,o-depth/2);m.position.set(x,f.y,z);m.rotation.y=f.r;m.castShadow=m.receiveShadow=true;real.add(m)
 for(const [a,b,c,d,bars=[]] of holes){
  const O=o-inset,k=.06,fl=floors.map(y=>y-f.y).filter(y=>y<=c+.1).at(-1)??0;real.pane(f,a,b,c,d,O,0,fl,4.2,.9,a)
  for(const e of [a+k/2,b-k/2,...(b-a>1.1?Array.from({length:Math.max(1,Math.round((b-a)/1.3)-1)},(_,i,n=Math.max(2,Math.round((b-a)/1.3)))=>a+(b-a)*(i+1)/n):[])])real.bar(f,e,O+.03,c,k,d-c,.09,0xc9cdcb)
  for(const e of [c,d-k,...bars])real.bar(f,(a+b)/2,O+.03,e,b-a,k,.09,0xc9cdcb)
  real.bar(f,(a+b)/2,o+.02,c-.09,b-a+.16,.09,.3,0xdcd8d0)
 }
 return m
}
const southSkins=()=>({stone:masonry('ashlar',0xc6b2a3),metal:plain(0x93877f,.66,.06),pale:plain(0xe6e9ea,.6,.05),line:0xe4e4df,teal:0x86aaa6,rib:0x746b65})
// 면 하나를 다룬다. 가로 위치는 벽 시작점에서 잰 거리, 높이는 앱 절대 높이로 적는다
const southSide=(k,a)=>{
 const z=k.y0,L=a.L,P=q=>q.map(([s,h])=>[s-L,h-z]),H=q=>q.map(([s,w,b,t,...bars])=>[s-L-w/2,s-L+w/2,b-z,t-z,bars.map(h=>h-z)])
 return {f:a.f,L,
  wall:(out,holes,skin,opt={})=>cutWall(a.f,P(out),H(holes),skin,{...opt,opens:H(opt.opens||[])}),
  bar:(s,o,h,w,t,d,c)=>real.bar(a.f,s-L,o,h-z,w,t,d,c),
  glass:(s0,s1,rows,opt={})=>real.curtain(a.f,s0-L,s1-L,rows.map(([b,t,...r])=>[b-z,t-z,...r]),{pitch:1.3,frame:0x86aaa6,floors:SF.map(h=>h-z),...opt}),
  // 가로 골판의 이음선
  seams:(s0,s1,h0,h1,o=.02,step=.62)=>{for(let h=h0+step/2;h<h1;h+=step)real.bar(a.f,(s0+s1)/2-L,o,h-z,s1-s0,.05,.06,0x746b65)},
  ribs:(s0,s1,h0,h1,o=.03,skip=[],step=.75)=>{for(let s=s0+step/2;s<s1;s+=step)if(!skip.some(q=>Math.abs(q-s)<1))real.bar(a.f,s-L,o,h0-z,.05,h1-h0,.07,0x746b65)}
 }
}
const rowWin=(list,floors,w=1.6)=>floors.flatMap(f=>list.map(s=>[s,w,f+1.15,f+2.95,f+2.4]))
const bandGlass=(floors,top)=>floors.flatMap((f,i)=>[[f-.3,f+.95,1,.8],[f+.95,f+3.05,0],[f+3.05,(floors[i+1]??top)-.3,1,.8]])
// 비스듬히 놓인 태양광판. 가운데 (u,v), 긴 쪽 길이, 폭, 도는 각, 바닥 높이
const solar=(k,put0,u,v,len,wid,turn,h)=>{
 const [x,z]=put0.at(u,v),[a,b]=put0.at(u+Math.cos(turn),v+Math.sin(turn)),r=-Math.atan2(b-z,a-x),G=new T.Group(),m=new T.Mesh(new T.BoxGeometry(len,.12,wid),plain(0x2f4f94,.25,.35));m.rotation.order='YXZ';m.rotation.set(.27,r,0);m.position.set(x,h+wid*.14+.55,z);m.castShadow=m.receiveShadow=true;real.add(m)
 const n=Math.round(len/2),c=Math.cos(r),s=Math.sin(r),C=Math.cos(.27),S=Math.sin(.27),pt=(a,b)=>[x+a*c+b*C*s,h+wid*.14+.62-b*S,z-a*s+b*C*c]
 for(let i=0;i<=n;i++)beam(pt((i/n-.5)*len,-wid/2),pt((i/n-.5)*len,wid/2),.05,0xc7d2e2);for(const b of [-.5,0,.5])beam(pt(-len/2,b*wid),pt(len/2,b*wid),.05,0xc7d2e2)
 for(let i=0;i<=3;i++)for(const b of [-.42,.42]){const q=pt((i/3-.5)*len*.92,b*wid);part(q[0],h,q[2],.12,q[1]-h-.1,.12,0x8d9496)}
}
const whiteColumn=(k,p,h0,h1,d=1)=>{const [x,z]=p;part(x,h0,z,d,h1-h0,d,0xf4f4f2,0,pole);(k.posts??=[]).push([x,z,d/2+.3])}

// 28 도시과학대학: 보행로 위로 띄운 북서 끝, 모서리를 감는 띠창 상자, 유리 계단칸, 짙은 금속 계단탑
designs[8]=k=>{
 const P=plot(k,k.p[1],k.p[2],k.p[0]),{at,box,side,mass,put}=P,z=k.y0,y=h=>h-z,{stone,metal,line}=southSkins(),U=69.3,V=18.6,W=29.3,F=SF,R=31.7,T0=32.5,M=27.3,low=-1.2,g=(p,q,m)=>southSide(k,side(p,q,m)),roof=0xc9bfae
 mass(box(.5,27.6,.5,V-.5),y(F[1]),y(R),roof,0xb9b6ae);mass(box(27.6,33.8,5.7,V-.5),y(low),y(R),roof);mass(box(27.6,33.8,.5,5.7),y(low),y(14.8),0xcfcfca);mass(box(33.8,U-.5,.5,V),y(F[1]),y(R),roof,0xb9b6ae);mass(box(50.6,U-.5,V,W-.5),y(F[1]),y(R),roof,0xb9b6ae)
 mass(box(9.9,27.6,.5,V-.5),y(low),y(F[1]));mass(box(33.8,U-.5,.5,17.5),y(low),y(F[1]))
 // 남서면
 {
  const a=g([0,0],[27.6,0],[14,9]);a.wall([[0,18.8],[10.6,18.8],[10.6,F[1]],[27.6,F[1]],[27.6,T0],[0,T0]],[...rowWin([2.1,5.8,9.5,13.1,16.9,20.7,24.5],[F[4],F[5]]),...rowWin([13.1,16.9,20.7,24.5],[F[1],F[2]])],stone)
  a.wall([[0,F[1]],[10.6,F[1]],[10.6,18.8],[0,18.8]],rowWin([2.1,5.4,8.8],[F[1],F[2]]),metal);a.seams(0,10.6,F[1],18.3,.03)
  a.wall([[9.9,low],[27.6,low],[27.6,F[1]],[9.9,F[1]]],[[14.6,5.6,7.4,9.4],[23,1.6,7.4,9.2]],stone,{o:-.25});a.bar(19,.12,F[1]-.35,17.4,.35,.8,line)
  const b=g([33.8,0],[U,0],[50,9]),q=u=>u-33.8;b.wall([[0,F[1]],[q(49.6),F[1]],[q(49.6),M],[q(U),M],[q(U),T0],[0,T0]],[...rowWin([36.3,40.2,44.1,48,52,55.8,59.5,63.1,66.7].map(q),[F[5]]),...rowWin([36.3,40.2,44.1,48].map(q),F.slice(1,5))],stone)
  b.wall([[q(49.6),F[1]],[q(57.8),F[1]],[q(57.8),M],[q(49.6),M]],rowWin([51.6,55.5].map(q),F.slice(1,5)),metal);b.seams(q(49.6),q(57.8),F[1],M,.03)
  b.glass(q(57.8),q(U),bandGlass(F.slice(1,5),M+.3).map((r,i)=>i?r:[F[1],r[1],1,.8]),{o:.3});b.wall([[0,low],[q(U),low],[q(U),F[1]],[0,F[1]]],rowWin([36.3,40.2,44.1,48,52,55.8,59.5,63.1,66.7].map(q),[F[0]]),metal,{o:-.25});b.seams(0,q(U),4,F[1]-.4,-.22);b.bar(q(51.5),.12,F[1]-.35,35.6,.35,.9,line)
  // 두 덩어리 사이로 물러난 유리
  const c=g([27.6,0],[33.8,0],[30,9]);c.glass(0,6.2,[[low,6.3,1,.7],[6.3,9.6,0],[9.6,11.4,1,.8],[11.4,13.4,0],[13.4,14.9,1,.8]],{o:-.1,pitch:1.24});c.bar(3.1,-.1,14.9,6.2,.25,.6,line)
  const d=g([27.6,5.7],[33.8,5.7],[30,12]);d.glass(0,6.2,[[14.9,15.6,1,.8],...bandGlass([F[3],F[4],F[5]],T0).map((r,i)=>i?r:[15.6,r[1],0])],{pitch:1.24});for(const u of [27.6,33.8]){const e=g([u,0],[u,5.7],[u<30?20:40,3]);e.wall([[0,14.8],[5.7,14.8],[5.7,T0],[0,T0]],[],stone,{depth:.3})}
 }
 // 북서 끝: 세로 유리띠, 모서리를 감는 상자
 {
  const a=g([0,0],[0,V],[9,9]);a.wall([[10.2,F[1]],[V,F[1]],[V,T0],[10.2,T0]],[],stone);a.wall([[0,18.8],[8.4,18.8],[8.4,T0],[0,T0]],rowWin([2.6,6.2],[F[4],F[5]]),stone);a.wall([[0,F[1]],[8.4,F[1]],[8.4,18.8],[0,18.8]],rowWin([2.6,6.2],[F[1],F[2]]),metal);a.seams(0,8.4,F[1],18.3,.03)
  a.glass(8.4,10.2,bandGlass(F.slice(1),T0+.2).map((r,i)=>i?r:[F[1],r[1],1,.8]),{o:-.12,pitch:.9});a.bar(9.3,-.1,T0-.2,1.8,.2,.4,line)
  const ring=[at(-1.1,-1.1),at(27,-1.1),at(27,.1),at(.1,.1),at(.1,14.7),at(-1.1,14.7)],edge=plain(0x9da2a3,.5,.3);for(const h of [18.1,22.8])real.plate(ring,h,.42,edge)
  const rows=[[18.5,19.7,1,.8],[19.7,21.9,0],[21.9,22.8,1,.8]],s=g([-1,-1],[27,-1],[14,9]),n=g([-1,-1],[-1,14.7],[9,9]);s.glass(.1,27.9,rows);n.glass(.1,15.6,rows);for(const [p,q] of [[[27,-1.1],[27,0]],[[-1.1,14.7],[0,14.7]]]){const e=g(p,q,[14,9]);e.wall([[0,18.1],[1.1,18.1],[1.1,23.2],[0,23.2]],[],edge,{depth:.25})}
  for(const v of [1.1,9.4,17.5])whiteColumn(k,at(.9,v),DECK,F[1]);k.open(box(-.2,9.7,-.2,V+.2));const e=g([9.9,0],[9.9,V],[20,9]);e.wall([[0,DECK-.3],[V,DECK-.3],[V,F[1]],[0,F[1]]],[[4,5,7.2,9.3],[13,3,DECK+.05,9]],stone,{depth:.3})
 }
 // 보행로 쪽: 짙은 금속 계단탑과 세로 유리띠 둘
 {
  const a=g([0,V],[50.1,V],[25,9]),xs=[2.9,6.6,10.2,13.9,17.8,21.8],up=F.slice(1)
  a.wall([[0,F[1]],[9.9,F[1]],[9.9,low],[25.2,low],[25.2,T0],[0,T0]],[...rowWin(xs,up),[18.6,5.2,7.3,8.7],[23.4,1.4,7.3,9.1]],stone)
  a.wall([[35.4,low],[50.1,low],[50.1,T0],[35.4,T0]],[...rowWin([45.2,48.5],up),...rowWin([38.2,41.9],F,.65),[48.5,1.4,7.4,9.2],[44.8,2.9,DECK+.05,9.2]],stone)
  a.wall([[25.2,low],[35.4,low],[35.4,36.6],[25.2,36.6]],[],metal,{o:.5,opens:[[28.3,1.9,DECK+.3,28.6],[32.5,1.9,DECK+.3,28.6]]});a.seams(25.2,35.4,28.8,36.4,.53)
  for(const s of [28.3,32.5])a.glass(s-.95,s+.95,Array.from({length:11},(_,i)=>[DECK+.3+i*2.03,DECK+.3+(i+1)*2.03,i%2?1:0,.85]),{o:.25,pitch:.95})
  for(const [s,w] of [[26.2,1.8],[30.4,2],[34.5,1.7]])for(let h=6.9;h<28.6;h+=.62)a.bar(s,.53,h,w,.05,.06,0x746b65)
 }
 // 남동쪽 날개
 {
  const a=g([50.1,V],[50.1,W],[60,24]),L=W-V;a.wall([[0,M],[L,M],[L,T0],[0,T0]],rowWin([2,5.4,8.8],[F[5]],1.4),stone);a.wall([[0,F[1]],[L,F[1]],[L,M],[0,M]],[...rowWin([9],F.slice(1,5),1.3),...F.slice(1,5).map(f=>[3.4,4.6,f+1.3,f+2.8])],metal);a.seams(0,L,F[1],M,.03)
  const n=g([50.1,W],[U,W],[60,24]),q=u=>u-50.1;n.wall([[0,M],[7,M],[7,F[1]],[U-50.1,F[1]],[U-50.1,T0],[0,T0]],[...rowWin([52.2,56.1,60,63.9,67.5].map(q),[F[5]]),...rowWin([60,63.9,67.5].map(q),[F[1],F[4]]),...rowWin([67.5].map(q),[F[2],F[3]])],stone);n.wall([[0,F[1]],[7,F[1]],[7,M],[0,M]],rowWin([1.9,5.2],F.slice(1,5)),metal);n.seams(0,7,F[1],M,.03)
  const e=g([U,0],[U,W],[60,14]);e.wall([[0,M],[7.3,M],[7.3,low],[17.6,low],[17.6,F[1]],[W,F[1]],[W,T0],[0,T0]],[...rowWin([9.3,12.8,16.4,19.8,23.5,27.2],[F[5]]),...rowWin([9.2,27.2],F.slice(1,5)),...F.slice(1,5).flatMap(f=>[[14.6,5,f+1.2,f+2.9,f+2.3],[21.6,5.2,f+1.2,f+2.9,f+2.3]]),[9.2,1.6,7.4,9.2],[14.6,4.8,7.4,9.2]],stone)
  e.glass(0,7.3,bandGlass(F.slice(1,5),M+.3).map((r,i)=>i?r:[F[1],r[1],1,.8]),{o:.3});e.wall([[0,low],[7.3,low],[7.3,F[1]],[0,F[1]]],rowWin([2,5.4],[F[0]]),metal,{o:-.25});e.seams(0,7.3,4,F[1]-.4,-.22);e.bar(3.7,.12,F[1]-.35,7.8,.35,.9,line)
  for(const [u,v] of [[51.1,28.3],[60,28.3],[68.3,28.3],[68.3,19]])whiteColumn(k,at(u,v),DECK,F[1]);k.open(box(50.1,U+.2,17.7,W+.2));const i=g([50.1,17.5],[U,17.5],[60,9]);i.wall([[0,DECK-.3],[U-50.1,DECK-.3],[U-50.1,F[1]],[0,F[1]]],[[5,3,DECK+.05,9],[13,5,7.3,9.2]],stone,{depth:.3})
 }
 // 옥상
 k.p.forEach((_,j)=>{const e=k.edge(j);if(j!==1)real.bar(real.frame(e,z),0,-.2,y(T0),e.L+.2,.16,.75,line)});for(const [s0,s1] of [[0,27.6],[33.8,U]]){const e=side([s0,0],[s1,0],[30,9]);real.bar(e.f,0,-.2,y(T0),s1-s0+.2,.16,.75,line)}
 mass(box(25.2,40.6,11.8,V),y(R),y(36.3),0xd8cbb8);for(const [p,q] of [[[25.2,11.8],[40.6,11.8]],[[25.2,11.8],[25.2,V]],[[40.6,11.8],[40.6,V]],[[35.4,V+.2],[40.6,V+.2]]]){const a=g(p,q,[33,15]);a.wall([[0,R],[a.L*2,R],[a.L*2,36.6],[0,36.6]],[],metal,{depth:.25});a.seams(0,a.L*2,R,36.5,.03);a.bar(a.L,-.15,36.6,a.L*2+.2,.16,.6,line)}{const a=g([25.2,V+.5],[35.4,V+.5],[30,9]);a.bar(5.1,-.15,36.6,10.4,.16,.6,line)}
 for(const u of [6.6,13.8]){put(u,14.6,y(R),6.4,3.2,4,0x8f979b);put(u,14.6,y(R)+3.2,6.7,.3,4.3,0xe2e6e6);for(const s of [-1.6,1.6]){const [a,b]=at(u+s,14.6);part(a,R+3.5,b,2.5,.35,2.5,0xc9cfd0,0,pole)}}
 solar(k,P,3.6,5.2,5.6,3,.8,R);solar(k,P,13.6,4.6,5,2.6,.8,R);solar(k,P,22,4.6,5,2.6,.8,R);solar(k,P,53,14.5,26,4.4,-.68,R);solar(k,P,61.5,7.8,13,5,-.68,R)
 k.sign(1,66.8-U/2,.12,y(30.6),'28',1.8,'#a98a2c');k.sign(5,25.05-2.8,.12,y(30.7),'28',1.8,'#a98a2c')
 k.door(5,25.05-44.8,-.12,{w:2.6,h:2.6,y:y(DECK),canopy:0,known:true,path:0});k.enter(0,0,2,{path:0,known:true})
 // 보행로 아래 주차장 출입구(2021-08 네이버): 화강석 난간벽, 남색 안내보, 노란 기둥
 {
  const D4=D.buildings[4][2],W4=k.edge(7,D4).L,cube=undefined
  k.box(7,0,.06,y(DECK-1.05),W4+.2,1.35,.3,0xb5b0a8,cube,D4);k.box(7,0,.1,y(DECK-1.85),W4+.2,.8,.34,0x1d2c6b,cube,D4);k.box(7,0,.1,y(DECK-1.92),W4+.24,.07,.38,0x9c9a92,cube,D4)
  k.sign(7,-1.9,.3,y(DECK-1.45),'⊖ 출구 Out',.5,'#f2f2ee',D4);k.sign(7,1.3,.3,y(DECK-1.45),'P 2.3m',.5,'#f2f2ee',D4);k.sign(7,3.7,.3,y(DECK-1.45),'In 입구',.42,'#f2f2ee',D4)
  for(const s of [-W4/2+.4,W4/2-.4]){k.box(7,s,-.45,y(.6),.66,DECK-2.5,.66,0xe3b92f,cube,D4);k.box(7,s,-.1,y(1.5),.5,2.1,.06,0xb5232d,cube,D4)}
 }
}
// 27 제2공동실험실습관: 짙은 금속 1층, 옥상 테라스를 두른 석재 액자, 유리 현관 홈, 모서리 아래 보행로 계단, 남동쪽 유리 상자
designs[23]=k=>{
 const P=plot(k,k.p[5],k.p[4],k.p[0]),{at,box,side,mass,put}=P,z=k.y0,y=h=>h-z,{stone,metal,pale,line}=southSkins(),U=69.4,V=18.7,W=30.1,R=23.2,T0=23.9,low=-1.2,roof=0xc9bfae,g=(p,q,m)=>southSide(k,side(p,q,m)),G=.9,up=[6.3,10.4,14.7,19]
 mass(box(.5,27.2,.5,V-.5),y(low),y(14.8),0xcfcac0);mass(box(.5,17.6,7.6,V-.5),y(14.8),y(R),roof);mass(box(17.9,27.2,.5,V-.5),y(14.8),y(R),roof);mass(box(27.2,35,5.8,V-.5),y(low),y(R),roof);mass(box(27.7,34.5,.4,5.8),y(low),y(10.9),0xcfcfca)
 mass(box(35,60.8,.5,V-.5),y(low),y(R),roof);mass(box(60.8,U-.5,.5,V-.5),y(14.2),y(R),roof,0xf0f0ec);mass(box(50.5,U-.5,13.4,V),y(10.2),y(R),roof,0xf0f0ec);mass(box(50.5,U-.5,V-.5,W-.5),y(10.2),y(R),roof,0xf0f0ec)
 // 북동 도로면
 {
  const xs=[3.5,7,10.3,14.2,17.7,21.8,25],a=g([0,0],[27.7,0],[14,9]);a.wall([[0,5.6],[27.7,5.6],[27.7,T0],[0,T0]],[...rowWin(xs,[6.3,10.4]),...rowWin([22,25],[14.7,19])],stone,{depth:.9,opens:[[6.5,8.6,14.9,21.3],[14.9,5.8,14.9,21.3]]})
  a.wall([[0,low],[27.7,low],[27.7,5.6],[0,5.6]],rowWin(xs,[G]),metal,{o:-.12});a.ribs(0,27.7,low,5.6,-.1,xs)
  const c=g([27.7,0],[34.5,0],[31,9]);c.glass(0,6.8,[[4.3,6.3,1,.8],[6.3,9.7,0],[9.7,11,1,.8]],{o:.1,pitch:1.36});c.bar(3.4,.1,11,6.8,.2,.7,line);const d=g([27.7,5.6],[34.5,5.6],[31,12]);
  // 층 사이 청록 판. 2026-04 네이버 근접 사진
  for(const [h0,h1] of [[4.35,6.25],[9.75,10.95]])for(let i=0;i<5;i++)c.bar(.68+i*1.36,.17,h0,1.24,h1-h0,.04,0x6fa79f)
  for(const [h0,h1] of [[13.5,15.6],[17.8,19.9],[22.1,23.7]])for(let i=0;i<5;i++)d.bar(.68+i*1.36,.07,h0,1.24,h1-h0,.04,0x6fa79f)
d.glass(0,6.8,bandGlass([10.4,14.7,19],T0-.1).map((r,i)=>i?r:[11,r[1],1,.8]),{pitch:1.36})
  for(const u of [27.7,34.5]){const e=g([u,0],[u,5.6],[u<30?20:44,3]);e.wall([[0,11],[5.6,11],[5.6,T0],[0,T0]],[],stone,{depth:.3})}
  const q=u=>u-34.5,b=g([34.5,0],[U,0],[50,9]);b.wall([[0,5.6],[q(44),5.6],[q(52.4),14.2],[q(U),14.2],[q(U),T0],[0,T0]],[...rowWin([37,40.9,44.7,48.5,52.4,56.2,60,63.8,67].map(q),[14.7,19]),...rowWin([37,40.9].map(q),[6.3]),...rowWin([37,40.9,44.7].map(q),[10.4])],stone)
  b.wall([[0,low],[q(61),low],[q(61),14.2],[q(52.4),14.2],[q(44),5.6],[0,5.6]],[...rowWin([37,40.9,44.7,48.5,52.4].map(q),[G]),...rowWin([51.2,55,58.8].map(q),[6.3]),...rowWin([55,58.8].map(q),[10.4])],metal,{o:-.12});b.ribs(0,q(44),low,5.6,-.1,[37,40.9].map(q));b.ribs(q(45),q(49.6),low,5.4,-.1,[48.5,44.7].map(q));b.ribs(q(52.4),q(61),low,14.2,-.1,[52.4,55,58.8].map(q));b.bar(q(57.6),.02,.2,2.7,3.3,.12,0xd9dcdc)
 }
 // 옥상 테라스 안쪽
 {const a=g([.9,7.5],[17.9,7.5],[9,12]);a.wall([[0,14.8],[17,14.8],[17,R+.5],[0,R+.5]],rowWin([3,7,11,15],[14.8,19]),metal,{depth:.2});a.ribs(0,17,22.2,R+.4);const b=g([17.8,.9],[17.8,7.5],[22,4]);b.wall([[0,14.8],[6.6,14.8],[6.6,T0],[0,T0]],[],stone,{depth:.2})}
 // 북서면
 {
  const a=g([0,0],[0,V],[9,9]);a.wall([[0,5.6],[V,5.6],[V,T0],[0,T0]],[...rowWin([9.7,13,16.5],[14.7,19]),...rowWin([2.9,6.2,9.7,13,16.5],[6.3,10.4])],stone,{depth:.9,opens:[[4.2,6,14.9,21.4]]});a.wall([[0,low],[V,low],[V,5.6],[0,5.6]],rowWin([2.9,6.2,9.7,13,16.5],[G]),metal,{o:-.12});a.ribs(0,V,low,5.6,-.1,[2.9,6.2,9.7,13,16.5]);a.bar(7.9,.12,.2,.16,23.5,.16,0x9ea2a4)
 }
 // 남동면과 유리 상자
 {
  const a=g([U,0],[U,W],[60,14]);a.wall([[0,14.2],[8.8,14.2],[13.2,10.2],[W,10.2],[W,T0],[0,T0]],[...rowWin([2.9,6.6,10,13.5,16.6],[14.7,19]),...rowWin([16.7,20.3,23.8,27.6],[10.4])],stone)
  const e=g([U+.9,18.2],[U+.9,29.8],[60,24]);e.glass(.25,11.35,[[14.6,15.6,1,.8],[15.6,18.2,0],[18.2,19.7,1,.8],[19.7,22,0],[22,22.8,1,.8]]);for(const h of [14.2,22.75])e.bar(5.8,-.42,h,11.6,.45,1.15,line);for(const s of [.12,11.48])e.bar(s,-.42,14.2,.25,9,1.15,line)
  // 모서리 아래: 금속 벽, 흰 천장, 흰 기둥
  const c=g([61,0],[61,V],[50,9]);c.wall([[0,low],[V,low],[V,10.2],[13.4,10.2],[13.4,14.2],[0,14.2]],[],metal,{depth:.2});c.ribs(0,13.4,low,14.2);const d=g([61,13.4],[U-.5,13.4],[65,16]);d.wall([[0,10.2],[7.9,10.2],[7.9,14.2],[0,14.2]],[],pale,{depth:.2})
  for(const [u,v,h0,h1] of [[68.5,1.1,-.6,14.2],[68.5,8.4,-.6,14.2],[68.5,17.6,DECK,10.2],[68.5,28.6,DECK,10.2],[51.4,28.6,DECK,10.2]])whiteColumn(k,at(u,v),h0,h1)
  const h=g([50,V],[61,V],[55,9]);h.wall([[0,DECK-.4],[11,DECK-.4],[11,10.2],[0,10.2]],[[3,3,DECK+.05,9],[8,2.4,7.4,9.2]],stone,{depth:.3})
 }
 // 남서 보행로면
 {
  const a=g([0,V],[28.5,V],[14,9]);a.wall([[0,low],[28.5,low],[28.5,T0],[0,T0]],[...rowWin([2.9,6.7,10.5,14.3],up),...rowWin([22.5,26.4],up,.6)],stone,{opens:[[18.5,1.7,7,22.8]]});a.glass(17.65,19.35,Array.from({length:8},(_,i)=>[7+i*1.975,7+(i+1)*1.975,i%2?1:0,.85]),{o:-.25,pitch:.85})
  const t=g([28.5,V],[39.5,V],[34,9]);t.wall([[0,low],[11,low],[11,28],[0,28]],[],metal,{o:.35,opens:[[3,2,7,22.8],[8,2,7,22.8]]});t.seams(0,11,22.9,28,.38);for(const s of [3,8])t.glass(s-1,s+1,Array.from({length:8},(_,i)=>[7+i*1.975,7+(i+1)*1.975,i%2?1:0,.85]),{o:.1,pitch:1});for(const [s,w] of [[1,2],[5.5,3],[10,2]])t.seams(s-w/2,s+w/2,DECK,22.9,.38)
  const b=g([39.5,V],[50,V],[45,9]);b.wall([[0,low],[10.5,low],[10.5,T0],[0,T0]],[...rowWin([3,7.3],[10.4,14.7,19]),[2.4,1.5,7.4,9.2],[7.4,3.2,DECK+.05,9]],stone);b.bar(7.4,.9,9.15,4.4,.25,1.9,line)
  const c=g([50,V],[50,W],[60,24]);c.wall([[0,10.2],[W-V,10.2],[W-V,T0],[0,T0]],rowWin([2.1,5.7,9.3],[10.4,14.7,19]),stone)
  const d=g([50,W],[U,W],[60,24]);d.wall([[0,10.2],[U-50,10.2],[U-50,T0],[0,T0]],[...rowWin([2.4,6.2],[10.4,14.7,19]),...rowWin([9.8,13.4,17],[10.4]),...rowWin([17],[19])],stone)
 }
 // 옥상
 {const e=k.p.map((_,j)=>k.edge(j));e.forEach((q,j)=>{if(j!==4)real.bar(real.frame(q,z),0,-.4,y(T0),q.L+.2,.16,.95,line)});for(const [s0,s1] of [[0,27.7],[34.5,U]])real.bar(side([s0,0],[s1,0],[30,9]).f,0,-.4,y(T0),s1-s0+.2,.16,.95,line)}
 mass(box(15,39.5,11.3,V),y(R),y(27.8),0xd8cbb8);for(const [p,q] of [[[15,11.3],[39.5,11.3]],[[15,11.3],[15,V]],[[39.5,11.3],[39.5,V]],[[15,V],[28.5,V]]]){const a=g(p,q,[30,15]);a.wall([[0,R],[a.L*2,R],[a.L*2,28],[0,28]],[],metal,{depth:.25});a.seams(0,a.L*2,R,28,.03);a.bar(a.L,-.15,28,a.L*2+.2,.16,.6,line)}
 solar(k,P,6.3,13.6,7,6.4,-.75,R);solar(k,P,45,7,10,6.5,-.62,R);solar(k,P,57.5,8.3,20,5.4,-.62,R);solar(k,P,60.5,20.6,17,5.4,-.62,R)
 for(const [u,v] of [[21.5,4],[21.5,6.2],[37,3]])put(u,v,y(R),2.2,1.3,1.5,0xc3c8c7)
 k.sign(4,34.7-3,.12,y(13.6),'27',1.7,'#a98a2c');k.sign(3,W/2-1.8,.12,y(22.3),'27',1.6,'#a98a2c')
 // 현관: 도로에서 여덟 단 올라 유리 상자 밑으로 들어간다
 const f=1.25;put(31.1,-1.3,y(-.4),6.8,f+.4,2.6,0xbdb9ae);for(let i=1;i<8;i++)put(31.1,-2.6-(i-.5)*.34,y(-.4),6.8,f+.4-i*.15,.36,i%2?0xc2beb3:0xb4b0a5);for(const u of [27.8,34.4])beam([...at(u,-2.6)].flatMap((q,i)=>i?[f+.9,q]:[q]),[...at(u,-5.2)].flatMap((q,i)=>i?[1,q]:[q]),.06,0x868e90)
 k.door(4,34.7-31.1,.12,{w:5.6,h:2.8,y:y(f),canopy:2.4,color:0xe4e4df,trim:0xd5d9d9,known:true,path:5})
 // 현관 왼쪽 경사로
 {
  const p=(u,v,h)=>{const q=at(u,v);return [q[0],h,q[1]]};beam(p(34.6,-1.7,f-.1),p(47.6,-1.7,.1),.22,0xbdb9ae,1.6);for(const v of [-.85,-2.55]){beam(p(34.6,v,f+.05),p(47.6,v,.25),.5,0xc6c1b6,.18);for(const h of [.6,.95])beam(p(34.6,v,f+h),p(47.6,v,.1+h),.05,0x868e90);for(let i=0;i<=8;i++){const q=at(34.6+i*13/8,v),b=lerp(f,.1,i/8);part(q[0],b,q[1],.05,.95,.05,0x868e90)}}
 }
 // 보행로 위 정원: 잔디, 벽돌길, 관목 띠
 put(22,21.9,y(DECK),32,.22,3.8,0x71863f);put(22,24.7,y(DECK),33,.05,1.5,0xa8654a);put(21,26.9,y(DECK),30,.18,2.6,0x6d5f45);for(let u=7;u<36;u+=1.5){const [x,z]=at(u,26.9+(u*7%3-1)*.35);part(x,DECK+.15,z,1.5,.7+(u*5%4)*.12,1.6,u%4<2?0x4f7038:0x647f3f,u,ball)}
 // 28호관 4층과 잇는 구름다리: 가로 골판 벽, 띠창, 청록 둥근 지붕
 {
  const a=at(61.75,W),b=at(61.75,45.2),w=4.5,rib=plain(0x7c848b,.5,.35);mass(box(59.5,64,W-.2,45.4),y(13.8),y(14.1),0x9a9a94,0xcfd0cc)
  for(const u of [59.5,64]){const e=g([u,W],[u,45.2],[61.75,38]);e.wall([[0,13.8],[15.1,13.8],[15.1,19.6],[0,19.6]],[[7.55,14.7,17,18.4]],rib,{depth:.2,floors:[14.1]});e.seams(0,15.1,13.9,16.8,.02,.42);e.seams(0,15.1,18.6,19.6,.02,.42)}
  vault(k,a,b,w+.2,y(19.6),2.3,1.5);{const e=side([59.5,37.6],[64,37.6],[61.75,40]);real.bar(e.f,0,0,y(13.2),4.5,.7,.8,0xecece8)}whiteColumn(k,at(61.75,37.6),DECK-.1,13.3,1.1)
 }
}
// 29 생명과학대학: 흰 패널 상자, 양 끝의 청록 세로 유리띠, 앞뒤로 깊게 뚫린 발코니
designs[13]=k=>{
 const P=plot(k,k.p[0],k.p[3],k.p[1]),{at,box,side,mass,put}=P,z=k.y0,y=h=>h-z,U=44.2,V=31.7,F=[6.3,10.4,14.6,18.8,23,27.2],R=31.4,T0=33.6,low=-1.2,white=plain(0xeceef0,.62,.03),orange=0xa9693a,brown=0x8a4a2c,roof=0xd3cbbb,g=(p,q,m)=>southSide(k,side(p,q,m)),pale=0xf1f2f2,a0=4.9,a1=38.4
 mass(box(a0,a1,3.3,V-3.3),y(low),y(R),roof);for(const [a,b] of [[.5,a0],[a1,U-.5]])mass(box(a,b,.5,V-.5),y(low),y(R),roof);mass(box(a0,a1,.5,3.3),y(26.6),y(R),roof,0xe6e6e2);mass(box(a0,a1,V-3.3,V-.5),y(26.6),y(R),roof,0xe6e6e2);for(const v of [[.5,3.3],[V-3.3,V-.5]])mass(box(a0,a1,...v),y(low),y(DECK),0xbdb9ae)
 const small=(...q)=>q
 // 보행로 아래는 어두운 주차 공간과 콘크리트 기둥
 const under=(e,L)=>{e.wall([[0,low],[L,low],[L,DECK-.9],[0,DECK-.9]],[],plain(0x3f4244,.9,0),{o:-1.2,depth:.2});const n=Math.round(L/6);for(let i=0;i<=n;i++)e.bar(.4+i*(L-.8)/n,-.35,low,.7,DECK-.9-low,.7,0xaaa79e)}
 // 앞뒤 액자
 for(const [v,m] of [[0,1],[V,0]]){
  const e=g([0,v],[U,v],[22,16]),C=(a0+a1)/2;under(e,U);e.wall([[0,DECK-.9],[U,DECK-.9],[U,T0],[0,T0]],(m?[[5,1.8,28.2,30.4],[12.5,2.3,28.4,29.6],[16.6,1.1,28.2,29],[20.2,1.1,28,28.8],[23,1.1,28,28.8],[27.5,1.1,27.9,30.4],[31.5,2.3,28.6,30],[38.6,1.8,28.2,30.4]].map(([s,...r])=>[U-s,...r]):[[6.3,2.6,28.3,28.9],[9.1,1,28.2,30],[13.5,2.4,27.9,29.2],[20.7,2.6,28.6,29.6],[24.1,1.1,28.2,29.8],[30.2,2.5,28.2,29.6],[37.6,2.6,28.6,30]]).map(q=>small(...q)),white,{opens:[[C,a1-a0,DECK-.1,26.6]],depth:.5});for(let u=2.2;u<U;u+=2.2)if(u<a0||u>a1)e.bar(u,-.02,DECK,.03,T0-DECK,.06,0xb9bec2);e.bar(U/2,-.02,30.9,U,.03,.06,0xb9bec2)
  for(const u of [a0,a1]){const s=g([u,m?.4:V-3.3],[u,m?3.3:V-.4],[u<20?2:42,v]);s.wall([[0,DECK-.2],[2.9,DECK-.2],[2.9,26.6],[0,26.6]],[],white,{depth:.15})}
  const i=g([a0,m?3.3:V-3.3],[a1,m?3.3:V-3.3],[22,16]);i.glass(0,a1-a0,[[DECK-.1,9.5,0],[9.5,11.3,1,.7],[11.3,13.6,0],[13.6,15.6,1,.7],[15.6,17.8,0],[17.8,19.7,1,.7],[19.7,22,0],[22,23.9,1,.7],[23.9,26.6,0]],{pitch:1.6,frame:0x5f7472})
  if(m){
   // 흰 발코니 띠. 가운데가 S자로 굽어 안으로 들어가고 그 안에 작은 둥근 발코니가 있다
   const bend=(u,d)=>{const q=clamp((5.2-Math.abs(u-C))/2.6,0,1);return .55+d*q*q*(3-2*q)-(q===1?.5*Math.cos((u-C)/2.6*Math.PI/2):0)}
   for(const [h,d] of [[10.1,2],[14,2],[18.2,2],[22.5,1.6]]){const us=Array.from({length:37},(_,n)=>lerp(a0+.05,a1-.05,n/36)),front=us.map(u=>at(u,bend(u,d)));real.plate([...front,at(a1-.05,3.3),at(a0+.05,3.3)],h,.35,white);real.plate([...front,...us.toReversed().map(u=>at(u,bend(u,d)+.2))],h,1.25,white)}
   // 2·4층 안벽은 주황 갈색 판에 창을 냈다
   for(const [h,t] of [[10.45,3.2],[18.7,3.6]])for(const [s0,s1] of [[0,C-a0-3.2],[C-a0+3.2,a1-a0]]){i.bar((s0+s1)/2,.1,h,s1-s0,t,.14,orange);for(let s=s0+1.5;s<s1-.8;s+=2.35){i.bar(s,.16,h+1.1,1.5,1.75,.1,0x3d4c50);i.bar(s,.2,h+1.1,.06,1.75,.08,0xb9beba);i.bar(s+1.2,.17,h,.12,t,.08,brown)}}
  }else{
   for(const h of [10.2,14.4,18.6,22.8])real.plate([at(a0+.05,V-.9),at(a1-.05,V-.9),at(a1-.05,V-3.3),at(a0+.05,V-3.3)],h,.35,white)
   for(const h of [10.6,14.8,19,23.2])i.bar((a1-a0)/2,.14,h+.1,a1-a0,h>23?1.1:3.4,.12,h>23?0x55605f:orange);for(const [s,h] of [[2.4,20.2],[18,20],[2.4,12],[13,12]])i.bar(s,.2,h,2.2,1,.1,0x46565a)
   for(const [u0,u1,h] of [[10.3,19.4,18.6],[24.4,36,18.6],[7.2,26,14.4],[31.6,38.2,14.4],[24.8,31.7,10.2]]){const b=g([u0,V-.35],[u1,V-.35],[22,16]);mass(box(u0,u1,V-3.2,V-.6),y(h),y(h+4.1),0xeceeee);b.glass(0,u1-u0,[[h+.35,h+1.2,1,.8],[h+1.2,h+3.3,0],[h+3.3,h+3.8,1,.8]],{pitch:1.35});for(const q of [h,h+3.75])b.bar((u1-u0)/2,.02,q,u1-u0+.2,.45,.75,pale)}
  }
 }
 // 양 끝: 세로 유리띠 셋과 크기가 다른 작은 창
 for(const u of [0,U]){
  const e=g([u,0],[u,V],[22,16]);under(e,V);const st=[[5.8,9.8],[17.2,20.2],[24.8,26.8]],cut=[0,5.8,9.8,17.2,20.2,24.8,26.8,V],flip=u>0
  for(let n=0;n<4;n++){const a=cut[n*2],b=cut[n*2+1],L=b-a,holes=[];F.forEach((f,i)=>{if(L<6){if(i||!n)holes.push([(a+b)/2+(n?-.5:.4)+(i%2?.3:-.1),.75,f+1,f+2.9])}else{const q=(i+(flip?1:0)+n)%3;holes.push(...(q===0?[[a+1.7,.8,f+1,f+2.9],[b-1.8,.8,f+1,f+2.9]]:q===1?[[a+1.9,2,f+1.2,f+3],[b-1.4,.8,f+1,f+2.9]]:[[a+1.5,.75,f+.9,f+2.8],[a+3.1,.75,f+.9,f+2.8],[b-1.2,.8,f+1.2,f+3]]))}});e.wall([[a,DECK-.9],[b,DECK-.9],[b,T0],[a,T0]],holes,white,{depth:.7});for(let h=8.4;h<T0;h+=2.1)e.bar((a+b)/2,-.02,h,L,.03,.06,0xb9bec2);e.bar((a+b)/2,-.35,T0,L+.1,.14,.8,pale)}
  for(const [a,b] of st){e.glass(a,b,[[DECK-.5,9.4,1,.45],...bandGlass(F.slice(1),32.4).map((r,i)=>i?r:[9.4,r[1],1,.8])],{o:-.3,pitch:1});e.bar((a+b)/2,-.3,32.1,b-a,.35,.5,pale);e.bar((a+b)/2,-.2,9.4,b-a-.06,22.7,.05,0x69aa9f);for(const f of F.slice(1))for(const h of [.95,3.05])if(f+h<32)e.bar((a+b)/2,-.16,f+h,b-a-.06,.07,.06,0xb9cfca);for(let q=a+1;q<b-.4;q++)e.bar(q,-.16,9.4,.07,22.7,.06,0xb9cfca)}
 }
 for(const v of [0,V]){const e=side([0,v],[U,v],[22,16]);real.bar(e.f,0,-.25,y(T0),U+.1,.14,.7,pale)}
 mass(box(22.5,36.5,12.8,24.8),y(R),y(35.4),0xd2c6b5);for(const [p,q] of [[[22.5,12.8],[36.5,12.8]],[[22.5,24.8],[36.5,24.8]],[[22.5,12.8],[22.5,24.8]],[[36.5,12.8],[36.5,24.8]]]){const a=side(p,q,[29,18]);real.bar(a.f,0,.02,y(R),a.L*2+.1,4.1,.2,0xe3e5e6)}
 {const [a,b]=[at(9.5,17.5),at(20.8,17.5)];for(const s of [-1,1]){const p=at(9.5,17.5+s*4.6),q=at(20.8,17.5+s*4.6);beam([(a[0]+p[0])/2,33.1,(a[1]+p[1])/2],[(b[0]+q[0])/2,33.1,(b[1]+q[1])/2],.14,0x3d434a,4.7);for(const e of [p,q])part(e[0],R,e[1],.16,1.6,.16,0x80878a)}}
 for(const [u,v] of [[4,4],[40,4],[4,27.5],[40,27.5]])put(u,v,y(R),2.4,1.6,1.8,0xd4d8d9)
 k.sign(3,U/2-3,.12,y(32.1),'29',1.7,'#a98a2c');k.sign(2,V/2-29.3,.12,y(32),'29',1.7,'#a98a2c')
 // 앞쪽 보행로의 가로 판석 줄
 for(let u=-9;u<U+24;u+=5.3){const c=[[u-.3,-6.6],[u+.3,-.6]].every(q=>inside(D.buildings[4][2],...at(...q)));if(c)put(u,-3.6,y(DECK),.6,.03,6,0x9c958a)}
 k.door(3,U/2-21.6,-3.1,{w:4.6,h:2.8,y:y(DECK+.05),canopy:0,known:true,path:0})
}
// 19 융합자유전공대학: 큰 띠창을 낸 회색 석재 동과 가는 세로 창 동, 사이의 유리 현관, 뒷벽과 이어진 ㄱ자 옥탑
designs[17]=k=>{
 const P=plot(k,k.p[1],k.p[0],k.p[4]),{at,box,side,mass,put}=P,z=k.y0,y=h=>h-z,stone=masonry('ashlar',0xb4b1ac),dark=plain(0x5b5f63,.6,.12),rib=plain(0xdfe2e2,.55,.1),line=0xcfd0cc,low=-1.2,roof=0xb1a78f,R=11,T0=11.5,RB=9.5,TB=9.9,FF=[z+.1,z+4.6],g=(p,q,m)=>southSide(k,side(p,q,m)),b0=z+.7,opt={floors:FF}
 mass(box(.5,14,.5,26.4),y(low),y(R),roof);mass(box(3.3,20.2,35,54.8),y(low),y(RB),roof);mass(box(5.6,20.2,27.3,35),y(low),y(RB),roof);mass(box(3.3,5.6,27.3,35),y(z+3.5),y(RB),roof)
 const big=list=>list.flatMap(([a,b])=>[[(a+b)/2,b-a,b0,b0+3,b0+2.2],[(a+b)/2,b-a,z+5.1,z+8,z+7.2]]),cap=(a,L,h)=>a.bar(L/2,-.2,h,L+.1,.14,.6,line)
 {const a=g([0,0],[0,26.8],[7,13]);a.wall([[0,low],[26.8,low],[26.8,T0],[0,T0]],big([[1.2,7.8],[9.6,16],[18,25.4]]),stone,opt);cap(a,26.8,T0)}
 {const a=g([0,0],[14.5,0],[7,13]);a.wall([[0,low],[14.5,low],[14.5,T0],[0,T0]],[[12.2,1.1,z+4.75,z+6.9]],stone,opt);cap(a,14.5,T0)
  const n=16,h=4.7;for(let i=0;i<n;i++)a.bar(3.2+i*.5,.75,z+(i+1)*h/n-.08,.52,.08,1.2,0x868e92);a.bar(12.2,.75,z+h-.1,2.2,.12,1.4,0x868e92);for(const o of [.18,1.32]){const [p,q]=[a.f.at(3-7.25,o),a.f.at(11.1-7.25,o)];for(const t of [.1,1])beam([p[0],z+t,p[1]],[q[0],z+h+t-.1,q[1]],.06,0x6f777b)}for(const s of [11.3,13.2])a.bar(s,1.35,low,.12,h+z-low+1,.12,0x6f777b)}
 {const a=g([14.5,0],[14.5,26.8],[7,13]);a.wall([[0,low],[26.8,low],[26.8,T0],[0,T0]],big([[1.6,8],[9.6,16],[17.8,25.4]]),stone,opt);cap(a,26.8,T0)}
 {const a=g([0,26.8],[14.5,26.8],[7,13]);a.wall([[0,low],[14.5,low],[14.5,T0],[0,T0]],[],stone,{depth:.3});cap(a,14.5,T0)}
 // 북서면: 유리 현관과 세로 창 여덟 줄
 {
  const L=28.3,a=g([2.8,27],[2.8,55.3],[12,40]),xs=Array.from({length:8},(_,i)=>10.6+i*2.12)
  a.wall([[0,8.1],[8,8.1],[8,low],[L,low],[L,TB],[0,TB]],xs.flatMap(s=>[[s,.85,b0+.2,b0+2.9],[s,.85,z+4.9,z+7.3]]),stone,opt);cap(a,L,TB)
  a.glass(0,8,[[z+3.6,z+4.7,1,.8],[z+4.7,z+6.9,0],[z+6.9,8.1,1,.8]],{o:-.15,pitch:1.14,floors:[0,4.6],frame:0x9aa6a8});a.bar(4,1,z+3.1,8.4,.55,3,0xc9cac6)
  const d=g([5.5,27],[5.5,35],[12,30]);d.glass(0,8,[[low,z+.1,1,.4],[z+.1,z+3.2,0]],{pitch:1.14,floors:[0],frame:0x4d5359})
  const e=g([2.8,35],[5.6,35],[4,40]);e.wall([[0,low],[2.8,low],[2.8,z+3.5],[0,z+3.5]],[],stone,{depth:.3})
 }
 {const b=g([2.8,55.3],[20.7,55.3],[12,40]);b.wall([[0,low],[17.9,low],[17.9,TB],[0,TB]],[[10.7,1,b0+.2,b0+2.6],[10.7,1,z+4.9,z+7.2]],stone,opt);cap(b,17.9,TB)}
 // 남동면: 옥탑이 벽과 한 면으로 이어진다
 {
  const c=g([20.7,27],[20.7,55.3],[12,40]);c.wall([[0,low],[7,low],[7,TB],[0,TB]],[[3.5,5.4,z+4.9,z+7.6,z+6.8],[3.5,5.4,b0,b0+2.8,b0+2]],stone,opt);c.wall([[10.6,low],[28.3,low],[28.3,TB],[10.6,TB]],[[12.6,1.1,b0+.3,b0+2.2]],stone,opt);cap(c,7,TB);c.bar(24.4,-.2,TB,7.8,.14,.6,line)
  c.wall([[7,low],[10.6,low],[10.6,14],[7,14]],[],dark,{opens:[[8.8,2.5,z+.3,13.1]]});c.glass(7.55,10.05,[[z+.3,z+3.3,0],[z+3.3,z+4.6,1,.7],[z+4.6,z+7.8,0],[z+7.8,z+9,1,.7],[z+9,13.1,0]],{o:-.2,pitch:1.2,frame:0x4d5359})
  c.wall([[10.6,TB],[20.5,TB],[20.5,14],[10.6,14]],[],rib,{depth:.4})
  for(let s=11.2;s<20.4;s+=1.05)c.bar(s,.03,TB,.06,14-TB,.08,0xb1b7b7)
  const d=g([14.5,27],[20.7,27],[17,40]);d.wall([[0,low],[6.2,low],[6.2,TB],[0,TB]],[[3.1,2,b0,b0+2.4]],stone,opt)
 }
 mass(box(11,20.3,41.5,47.2),y(RB),y(13.8),0xc3b9a3);mass(box(15,20.3,34.3,41.5),y(RB),y(13.8),0xc3b9a3)
 for(const [p,q,s] of [[[11,41.5],[11,47.5],rib],[[11,47.5],[20.7,47.5],rib],[[11,41.5],[15,41.5],dark],[[15,34],[15,41.5],dark],[[15,34],[20.7,34],dark]]){const a=g(p,q,[17.5,44]);a.wall([[0,RB],[a.L*2,RB],[a.L*2,14],[0,14]],[],s,{depth:.2});if(s===rib)for(let u=.5;u<a.L*2;u+=1.05)a.bar(u,.03,RB,.06,14-RB,.08,0xb1b7b7);cap(a,a.L*2,14)}
 put(17,25,y(z+3),4.6,.3,4,0x9ea3a4);for(const v of [23.4,26.6])put(19,v,y(low),.2,z+3-low,.2,0x7c8386)
 put(12.6,36.5,y(RB),1.6,1.1,1.4,0xc3c8c7);put(9,34,y(RB),1.2,.7,1.2,0xc3c8c7)
 // 번호와 현관은 가장 가까운 외벽 변에 붙인다
 const near=(u,v)=>{const q=at(u,v);return k.p.map((_,i)=>{const e=k.edge(i),p=e.at(0,0),n=e.at(1,0),ux=n[0]-p[0],uz=n[1]-p[1],dx=q[0]-p[0],dz=q[1]-p[1],s=dx*ux+dz*uz;return [i,s,Math.abs(dz*ux-dx*uz)+(Math.abs(s)>e.L/2+.5?99:0)]}).sort((a,b)=>a[2]-b[2])[0]}
 {const [i,s]=near(2.8,49.5);k.sign(i,s,.12,y(8.8),'19',1.4,'#2f8f9c')}{const [i,s]=near(14.5,2.4);k.sign(i,s,.12,y(10),'19',1.4,'#7d8488')}
 {const [i,s]=near(2.8,31);k.door(i,s,-2.6,{w:4,h:2.7,canopy:0,known:true})}
}
// 공중보행로: 실사 표면 높이 6.3m의 돌바닥. 공용 구조물은 가장 높은 땅에서 4.85m 위에 놓여 1.6m 높았다.
{
 const common=structure
 land.deckGap=[[[-8.2,314.4],[-5.1,314.4],[-5.1,317.9],[-8.2,317.9]]] // 북쪽 계단이 닿는 곳은 난간을 비운다
 structure=(kind,p,id)=>{
  if(kind!=='deck')return common(kind,p,id)
  // 29호관 남쪽 바닥판은 숲이 올라오도록 트여 있다(네이버 항공사진). 남쪽 가장자리에는 좁은 통로만 남는다
  const shape=new T.Shape(shapePoints(p));if(id===4)shape.holes.push(new T.Path(shapePoints(DECK_WELL)))
  const slab=(h,t,color)=>{const m=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:t,bevelEnabled:false}).rotateX(-Math.PI/2).translate(0,h,0),new T.MeshStandardMaterial({color,roughness:.85}));m.castShadow=m.receiveShadow=true;m.userData.idx=id;model.add(m);pickables.push(m)}
  slab(DECK-.9,.86,0xc3beb3);slab(DECK-.05,.05,0xcbc3b6)
  const near=[8,13,23].map(n=>D.buildings[n][2]),hit=(x,z)=>near.some(q=>inside(q,x,z))
  eachEdge(p,(x,z,a,b,len,r)=>{
   if(len<.4)return
   const n=Math.max(1,Math.round(len/1.6)),pt=t=>[lerp(x,a,t),lerp(z,b,t)]
   const s=inside(p,(x+a)/2+Math.sin(r)*.6,(z+b)/2+Math.cos(r)*.6)?1:-1,open=Math.abs((x+a)/2-89)<1,free=t=>{const [u,v]=pt(t);return open||!hit(u-Math.sin(r)*s*.5,v-Math.cos(r)*s*.5)&&!hit(u+Math.sin(r)*s*.5,v+Math.cos(r)*s*.5)&&!land.deckGap?.some(q=>inside(q,u,v))}
   for(let i=0;i<n;i++){const [u,v]=pt((i+.5)/n);if(!free((i+.5)/n))continue;for(const [h,t] of [[.25,.04],[.5,.04],[.75,.04],[1.05,.07]])part(u,DECK+h,v,len/n,t,t,0x8b9396,r);const [c,d]=pt(i/n);part(c,DECK,d,.05,1.08,.05,0x8b9396,r)}
   for(let j=4;j<len-2;j+=9){const [c,d]=pt(j/len),u=c+Math.sin(r)*s*.9,v=d+Math.cos(r)*s*.9,l=level(u,v);if(!hit(u,v)&&l<DECK-1)part(u,l-.2,v,.62,DECK-.9-l+.2,.62,Math.hypot((x+a)/2-13.2,(z+b)/2-303.8)<1||Math.hypot((x+a)/2-29.8,(z+b)/2-290.9)<1?0xd9b437:0xc4c0b6)}
  })
  if(id===4)DECK_WELL.forEach(([x,z],i)=>{const [a,b]=DECK_WELL[(i+1)%DECK_WELL.length],L=Math.hypot(a-x,b-z),r=-Math.atan2(b-z,a-x),n=Math.max(1,Math.round(L/1.6));for(let j=0;j<n;j++){const t=(j+.5)/n;for(const [h,q] of [[.25,.04],[.5,.04],[.75,.04],[1.05,.07]])part(lerp(x,a,t),DECK+h,lerp(z,b,t),L/n,q,q,0x8b9396,r);part(lerp(x,a,j/n),DECK,lerp(z,b,j/n),.05,1.08,.05,0x8b9396,r)}})
  return DECK
 }
}
// ───── 대장·거리 사진으로 다시 지은 동(2026-12-30) ─────
// 새 설계가 난수를 더 쓰더라도 뒤 건물과 나무 배치가 바뀌지 않게 씨앗을 되돌린다
const steady=f=>k=>{const s=seed,from=model.children.length;f(k);seed=s;fuse(from)}
// 한 동 안에서 재질과 그림자 설정이 같은 벽을 한 메시로 합쳐 그리기 횟수를 줄인다
const fuse=from=>{
 const sets=new Map();for(const m of model.children.slice(from)){if(!m.isMesh||m.isInstancedMesh||m.material.transparent||m.userData.windowPart||!m.geometry.attributes.normal||m.geometry.attributes.color)continue;const key=[m.material.uuid,m.castShadow,m.receiveShadow,!!m.geometry.attributes.uv].join();sets.has(key)?sets.get(key).push(m):sets.set(key,[m])}
 for(const list of sets.values()){if(list.length<2)continue
  const g=new T.BufferGeometry(),out={};for(const m of list){m.updateMatrix();const q=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(m.matrix);for(const n of ['position','normal','uv'])if(q.attributes[n]){const o=out[n]??=[];for(const v of q.attributes[n].array)o.push(v)}}
  for(const n in out)g.setAttribute(n,new T.Float32BufferAttribute(out[n],n==='uv'?2:3));const one=new T.Mesh(g,list[0].material);one.castShadow=list[0].castShadow;one.receiveShadow=list[0].receiveShadow;Object.assign(one.userData,list[0].userData)
  for(const m of list){model.remove(m);const i=pickables.indexOf(m);if(i>=0)pickables.splice(i,1)}model.add(one);pickables.push(one)}
}
// 비스듬한 부재 묶음. [시작점, 끝점, 굵기, 색]을 한 메시로 올린다. 높이는 건물 바닥 기준
const rods=(k,list,skin=plain(0xffffff,.5,.2))=>{
 const m=new T.InstancedMesh(cube,skin,list.length),up=new T.Vector3(0,1,0),c=new T.Color()
 list.forEach(([a,b,t,color,w=t],i)=>{const A=new T.Vector3(a[0],k.y0+a[1],a[2]),B=new T.Vector3(b[0],k.y0+b[1],b[2]),d=B.clone().sub(A),l=d.length();m.setMatrixAt(i,new T.Matrix4().compose(A.add(B).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(up,d.normalize()),new T.Vector3(t,l,w)));m.setColorAt(i,c.set(color))})
 m.castShadow=m.receiveShadow=true;return real.add(m)
}
// 삼각형 목록으로 면을 만든다. 좌표는 [x, 바닥 기준 높이, z]
const sheet=(k,quads,skin)=>{
 const v=[];for(const [a,b,c,d] of quads)for(const p of d?[a,b,c,a,c,d]:[a,b,c])v.push(p[0],k.y0+p[1],p[2])
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new T.Mesh(g,skin);m.castShadow=m.receiveShadow=true;return real.add(m)
}
const both=(color,rough=.7,metal=.05,opt={})=>new T.MeshStandardMaterial({color,roughness:rough,metalness:metal,side:T.DoubleSide,...opt})
// 벽 도구. 가로는 벽 시작점부터의 거리, 높이는 건물 바닥 기준이다. 창은 [가운데, 폭, 아래, 위, [가로 창틀]]
const kit=(k,o,a,inner,floors=[0])=>{
 const P=plot(k,o,a,inner),abs=floors.map(y=>y+k.y0)
 const face=(p,q,m)=>{
  const {f,L}=P.side(p,q,m),W=L*2,cut=w=>w.map(([s,b,c,d,bars=[]])=>[s-L-b/2,s-L+b/2,c,d,bars])
  const t={f,L,W,
   shape:(skin,pts,wins=[],opt={})=>cutWall(f,pts.map(([s,y])=>[s-L,y]),cut(wins),skin,{depth:.4,...opt,opens:cut(opt.opens||[]),floors:abs}),
   wall:(skin,s0,s1,y0,y1,wins=[],opt)=>t.shape(skin,[[s0,y0],[s1,y0],[s1,y1],[s0,y1]],wins,opt),
   bar:(s,o,y,w,h,d,c)=>real.bar(f,s-L,o,y,w,h,d,c),
   glass:(s0,s1,rows,opt={})=>real.curtain(f,s0-L,s1-L,rows,{floors,pitch:1.3,frame:0xc3c8c8,...opt}),
   rows:(s0,s1,y0,y1,step,c,o=.02,h=.05)=>{for(let y=y0+step;y<y1-.05;y+=step)real.bar(f,(s0+s1)/2-L,o,y,s1-s0,h,.06,c)},
   posts:(s0,s1,y0,y1,step,c,o=.02,w=.05)=>{for(let s=s0+step;s<s1-.05;s+=step)real.bar(f,s-L,o,y0,w,y1-y0,.06,c)},
   cope:(y,c=0xd9d8d2,s0=0,s1=W,d=.6)=>real.bar(f,(s0+s1)/2-L,-.16,y,s1-s0+.1,.16,d,c)}
  return t
 }
 // 상자 네 면. skin이 없는 면(null)은 건너뛴다. wins(i,W)는 면마다 창을 준다
 const block=(b,lo,hi,skin,{roof=0xbdbab0,wins=()=>[],skip=[],cope=0xd9d8d2,low=lo<=0?-1.2:lo}={})=>{
  const [u0,u1,v0,v1]=b,mid=[(u0+u1)/2,(v0+v1)/2];P.mass(P.box(u0+.2,u1-.2,v0+.2,v1-.2),lo,hi-.45,roof)
  return [[[u0,v0],[u1,v0]],[[u1,v0],[u1,v1]],[[u0,v1],[u1,v1]],[[u0,v0],[u0,v1]]].map(([p,q],i)=>{if(skip.includes(i))return null;const a=face(p,q,mid);a.wall(Array.isArray(skin)?skin[i]:skin,0,a.W,low,hi,wins(i,a.W));if(cope!==null)a.cope(hi,cope);return a})
 }
 // 난간: 상자 둘레
 const rail=(u0,u1,v0,v1,y,h=1.1)=>{const m=[(u0+u1)/2,(v0+v1)/2];for(const [p,q] of [[[u0,v0],[u1,v0]],[[u1,v0],[u1,v1]],[[u0,v1],[u1,v1]],[[u0,v0],[u0,v1]]]){const a=face(p,q,m);for(const t of [.5,1])a.bar(a.L,0,y+h*t-.05,a.W,.05,.05,0xb9c0c2);const n=Math.max(1,Math.round(a.W/2));for(let i=0;i<=n;i++)a.bar(a.W*i/n,0,y,.05,h,.05,0xb9c0c2)}}
 const unit=(u,v,y,w=3,d=2,h=1.6)=>{P.put(u,v,y,w,h,d,0xb9bfc0);P.put(u,v,y+h,w*.8,.12,d*.8,0x7e8789)}
 return {...P,face,block,rail,unit,pt:(u,v,y)=>{const [x,z]=P.at(u,v);return [x,y,z]}}
}
// 작은 벽돌. 석재 그림의 줄눈을 24×12cm로 줄여 쓴다
const brickSkins=new Map(),bricks=color=>{if(!brickSkins.has(color)){const m=masonry('ashlar',color).clone(),t=m.map.clone();t.repeat.set(5/3.6,5/2.4);t.needsUpdate=true;m.map=m.bumpMap=t;brickSkins.set(color,m)}return brickSkins.get(color)}
const span=(n,a,b)=>Array.from({length:n},(_,i)=>n<2?(a+b)/2:lerp(a,b,i/(n-1)))
const cells=(xs,floors,w,h,sill=.95)=>floors.flatMap(f=>xs.map(s=>[s,w,f+sill,f+sill+h]))

// world.js의 간이 전망타워(34m)는 아래 정밀 모형과 겹치므로 시설을 등록하기 전에 형상과 목록에서 뺀다. 공용 줄을 지우면 이 블록도 지운다.
land.extra.unshift(()=>{
 const n=targets.length-1;if(targets[n]?.title!=='24 전망타워')return
 const base=pickables.findIndex(m=>m.userData.idx===n),i=model.children.indexOf(pickables[base]);if(base<0||i<0)return
 for(const m of model.children.slice(i,i+29))if(['LatheGeometry','TubeGeometry'].includes(m.geometry?.type)){model.remove(m);m.geometry.dispose();m.material.dispose()}
 pickables.splice(base,1);targets.pop();[...places.options].find(o=>+o.value===n)?.remove()
})
// 24 전망타워: 꼭대기까지 어두운 유리인 잘록한 탑. 높이 46.4m·8층은 대장, 잘록한 곳과 꼭대기 반지름은 남2문 앞 양사 거리 사진(2026-04·08) 비례 추정
designs[46]=steady(k=>{
 const n=28,[cx,cz]=[320,-108.4],y0=-1.2,rows=26,top=45.95,waist=17
 const R=y=>y<waist?lerp(5.1,8.1,((waist-y)/waist)**1.7):lerp(5.1,7.9,((y-waist)/(top-waist))**1.25),P=(i,y,d=0)=>{const a=i/n*Math.PI*2,r=R(Math.max(0,y))+d;return [cx+Math.cos(a)*r,y,cz+Math.sin(a)*r]}
 const ys=[y0,...Array.from({length:rows},(_,i)=>(i+1)*top/rows)],wall=[],lit=[],rod=[]
 for(let j=0;j<rows;j++)for(let i=0;i<n;i++)((j>16&&(i*7+j*3)%11<3)?lit:wall).push([P(i,ys[j]),P(i,ys[j+1]),P(i+1,ys[j+1]),P(i+1,ys[j])])
 sheet(k,wall,both(0x343d3d,.28,.45));sheet(k,lit,both(0x46534f,.22,.45))
 // 세로살은 아래쪽에서 밝고 굵게, 위쪽에서 어둡게 보인다
 for(let i=0;i<n;i++){for(let j=0;j<rows;j++)rod.push([P(i,ys[j],.09),P(i,ys[j+1],.09),j<8?.2:.15,j<8?0x9da5a4:0x5f6867]);for(let j=1;j<=rows;j++)rod.push([P(i,ys[j],.03),P(i+1,ys[j],.03),j===rows?.36:.09,j===rows?0x4d5656:j<8?0x858e8d:0x525b5a])}
 rods(k,rod)
 {const m=new T.Mesh(new T.CylinderGeometry(R(45)-.3,R(45)-.3,.35,n),plain(0xa9adab,.85,.05));m.position.set(cx,k.y0+44.9,cz);m.receiveShadow=true;real.add(m)}
 {const m=new T.Mesh(new T.CylinderGeometry(8.5,8.6,1.5,n),plain(0xb9b6ad,.9,0));m.position.set(cx,k.y0-.55,cz);m.receiveShadow=true;real.add(m)}
 {const q=[];for(let i=0;i<8;i++){const a=i=>-Math.PI/2+(i/8-.5)*1.5,p=(i,r,y)=>[cx+Math.cos(a(i))*r,y,cz+Math.sin(a(i))*r];for(const y of [3.3,3.55])q.push([p(i,7,y),p(i+1,7,y),p(i+1,10.2,y),p(i,10.2,y)]);q.push([p(i,10.2,3.3),p(i+1,10.2,3.3),p(i+1,10.2,3.55),p(i,10.2,3.55)])}sheet(k,q,both(0xb9bebc))}
 // 출입문은 북쪽 추정
 k.door(17,0,.25,{w:2.6,h:2.6,canopy:0,path:4})
})
// 25 어린이집: 황토 벽돌 단층, 옥상 정원과 물빛 길. 높이 5.8m는 대장, 창 배열은 추정
designs[47]=steady(k=>{
 const p=k.p,brick=bricks(0xbf9c78),dark=bricks(0x66503f),white=plain(0xeeeeea,.8,0),mid=[338,-30]
 k.mass(p,0,4.4,{all:null},{autoRoof:false,cope:null,roof:0x6f7f5a})
 const wallOf=(P,Q,hint,lo,hi,skin,holes=[])=>{const f=real.span(P,Q,hint,k.y0),L=f.L/2;cutWall(f,[[-L,lo],[L,lo],[L,hi],[-L,hi]],holes,skin,{depth:.35,floors:[k.y0]});real.bar(f,0,-.15,hi,f.L+.1,.14,.5,0xe9e8e2);return f}
 p.forEach((a,j)=>{const e=k.edge(j),f=real.frame(e,k.y0),L=e.L/2;if(e.L<.6)return
  if(j===25){real.curtain(f,-L,L,[[0,3,0],[3,3.5,1,.8]],{pitch:1.3,frame:0x8f979a});return}
  const n=e.L<4?0:Math.max(1,Math.floor(e.L/4.6)),holes=Array.from({length:n},(_,i)=>{const s=-L+e.L*(i+.5)/n;return [s-.95,s+.95,.9,2.7,[2.1]]});cutWall(f,[[-L,-1.2],[L,-1.2],[L,4.75],[-L,4.75]],holes,brick,{depth:.35,floors:[k.y0]});real.bar(f,0,-.15,4.75,e.L+.1,.14,.5,0xf1f0ea)
  if(n)real.bar(f,-L+.35,.1,0,.1,4.6,.1,0xb3b8b8)})
 const lump=(q,hi,skin)=>{const c=[0,1].map(i=>q.reduce((s,a)=>s+a[i],0)/q.length),r=q.map(a=>a.map((v,i)=>lerp(v,c[i],.03)));k.mass(r,4,hi-.2,{all:null},{autoRoof:false,cope:null,roof:0xc9c6bb});q.forEach((a,j)=>wallOf(a,q[(j+1)%q.length],c,4.3,hi-.14,skin))}
 lump([[355.2,-48.3],[362.2,-43],[354.9,-33.2],[348.1,-38.4]],5.2,brick);lump([[347.1,-40],[353.3,-35.1],[351.5,-32.3],[344.8,-36.9]],5.45,white)
 {const q=[[319.1,-35.1],[323.4,-40.8],[330.7,-35.4],[326.2,-29.7]],c=[324.9,-35.2];k.mass(q,0,5.3,{all:null},{autoRoof:false,cope:null,roof:0xb9b6ac});q.forEach((a,j)=>wallOf(a,q[(j+1)%4],c,-1.2,5.66,dark,j===1?[[-1.6,1.6,.9,2.9,[2.2]]]:[]))}
 // 유리 현관을 감싼 회색 금속 틀과 색 띠 간판
 {const e=k.edge(25),f=real.frame(e,k.y0);for(const s of [-1,1])real.bar(f,s*e.L/2,.5,-.3,.5,4.6,1.4,0x8f979b);real.bar(f,0,.5,3.4,e.L+.5,1.35,1.4,0x9aa2a5);[0xe58a3c,0x74a94c,0x4f8fc6].forEach((c,i)=>real.bar(f,(i-1)*2.2,1.24,3.55,2.1,.18,.05,c));k.sign(25,0,1.27,4.2,'해둥실어린이집',.62,'#fff6df',p,5.4);k.door(25,0,.1,{w:2.4,h:2.5,canopy:0,path:4})}
 // 옥상 물빛 길과 놀이바닥
 {const line=new T.CatmullRomCurve3([[346,-45],[343.5,-38],[341.5,-33],[336,-26.5],[329,-24]].map(([x,z])=>new T.Vector3(x,0,z))),pts=line.getPoints(24),q=[],E=(i,s)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(24,i+1)],l=Math.hypot(b.x-a.x,b.z-a.z);return [pts[i].x-(b.z-a.z)/l*s,4.46,pts[i].z+(b.x-a.x)/l*s]}
  for(let i=0;i<24;i++)q.push([E(i,-1.4),E(i+1,-1.4),E(i+1,1.4),E(i,1.4)]);sheet(k,q,both(0x3f86b5,.85));const o=[];for(let i=0;i<24;i++){const g=i=>{const a=i/24*Math.PI*2;return [333+Math.cos(a)*4.6,4.5,-22.5+Math.sin(a)*2.7]};o.push([[333,4.5,-22.5],g(i),g(i+1)])}sheet(k,o,both(0xe6e4da,.9))}
 for(let i=0;i<4;i++)for(let j=0;j<6;j++){const t=(i+.8)/4.6,s=(j+.7)/6.4,x=lerp(lerp(355.2,362.2,t),lerp(348.1,354.9,t),s),z=lerp(lerp(-48.3,-43,t),lerp(-38.4,-33.2,t),s);part(x,k.y0+5.18,z,1.55,.1,1.35,0x2b4678,-.64)}
 // 마당쪽 흰 차양
 for(const j of [9,14]){const e=k.edge(j);real.bar(real.frame(e,k.y0),0,1.1,3,Math.min(5,e.L),.16,2.2,0xf0f0ec)}
})
// 22 학군단: 베이지 석재 두 층과 비스듬한 붉은 석재 덩어리. 대장 9.4m, 붉은 윗선 10.9m는 사진 비례 추정
designs[28]=steady(k=>{
 const K=kit(k,k.p[3],k.p[4],k.p[5],[0,3.8]),{at,box,mass,face,unit,rail,put}=K,stone=masonry('ashlar',0xd3c0a8),red=masonry('ashlar',0xa36b5c),roof=0xb3a891,low=-1.2,H=7.9
 mass(box(9.5,32.3,.3,17.2),0,7.4,roof);mass(box(20.9,32.3,17.2,28.8),0,7.4,roof);mass(box(5.2,9.5,2.6,17),0,7.4,roof)
 // 도로면
 {const a=face([9.5,0],[32.4,0],[20,9]);a.wall(stone,0,a.W,low,H,[[4.4,6,.5,3.4,[2.4]],[12.2,6,.5,3.4,[2.4]],[17.4,.9,1,3],[19.4,.9,1,3],[21.3,.9,1,3],...cells([1.8,4.9,8,11.1,14.2,17.3],[3.8],1.9,1.65,1),[20.7,2.2,5.7,6.3]]);a.cope(H);a.bar(a.L,.04,3.75,a.W,.12,.08,0xb7a58d);a.bar(16,.1,0,.11,7.7,.11,0xb9bfc0)}
 for(const [p,q,m,w] of [[[32.4,0],[32.5,28.9],[25,14],[...cells([4,8.5,13,17.5,22,26],[0,3.8],1.5,1.5)]],[[20.8,29.1],[32.5,28.9],[26,20],cells([2.5,6,9.5],[0,3.8],1.2,1.3)],[[20.8,17],[20.8,29.1],[26,20],cells([3,8.5],[0,3.8],1.2,1.3)],[[0,17.2],[20.8,17],[10,9],cells([12,15,18],[0,3.8],1.4,1.4)]]){const a=face(p,q,m);a.wall(stone,0,a.W,low,H,w);a.cope(H)}
 // 붉은 덩어리: 남서 모서리가 가장 높고 북동으로 내려온다
 {const y=u=>lerp(10.74,8.3,u/9.5);mass(box(.3,5,-.7,16.9),0,7.9,0x7d3828);k.mass(box(.2,9.3,-.8,17),7.6,[y(.2)-.3,y(9.3)-.3,y(9.3)-.3,y(.2)-.3],{all:null},{autoRoof:false,cope:null,roof:0xaeb6ba,soffit:0x7a3b2d})
  const a=face([0,-1],[9.5,-1],[5,9]);a.shape(red,[[0,low],[5.2,low],[5.2,7.1],[9.5,7.1],[9.5,y(9.5)],[0,y(0)]],[[3.5,1.7,.7,7.9,[2.5,4.3,6.1]]]);const b=face([0,-1],[0,17.2],[5,9]);b.wall(red,0,b.W,low,y(0),cells([6,10,14],[0,3.8],1.1,1.4));const c=face([0,17.2],[9.5,17.2],[5,9]);c.shape(red,[[0,7],[9.5,7],[9.5,y(9.5)],[0,y(0)]]);const d=face([9.5,-1],[9.5,17.2],[5,9]);d.wall(red,0,d.W,7.1,y(9.5));const e=face([5.2,-1],[5.2,2.6],[2,1]);e.wall(red,0,e.W,low,7.6);const f=face([9.5,0],[9.5,2.6],[20,1]);f.wall(stone,0,f.W,low,7.6)
  rods(k,[[K.pt(0,-1.1,y(0)+.08),K.pt(9.5,-1.1,y(9.5)+.08),.16,0x9b4534,.5],[K.pt(0,17.2,y(0)+.08),K.pt(9.5,17.2,y(9.5)+.08),.16,0x9b4534,.5]])
  const g=face([5.2,2.6],[9.5,2.6],[7,9]);g.glass(0,g.W,[[0,2.9,0],[2.9,3.8,1,.8],[3.8,6.6,0],[6.6,7.6,1,.8]],{pitch:1.07});for(const [y0,n] of [[3.1,4],[6.1,4]])for(let i=0;i<n;i++)put(7.35,-.3,y0+i*.24,4.2,.1,.7,0xe9e9e4)}
 // 깃대와 깃발
 for(let i=0;i<3;i++){const [x,z]=at(11+i*2,-3.4);part(x,k.y0,z,.1,10,.1,0xd6d9da,0,pole);const [a,b]=at(11.7+i*2,-3.4);k.box(3,-16.2+11.7+i*2,3.4,8.7,1.3,.9,.04,[0x2c4f9e,0xf0f0f0,0x3b3f8c][i])}
 for(let i=0;i<4;i++)put(22.5+i*2.1,14,7.75,1.9,.1,3,0x2b4678);unit(27,23,7,2.6,1.6,1.3);rail(20.9,32.3,.3,17,7.9,.7)
 k.door(3,-8.8,-2.4,{w:3.2,canopy:0,known:true,path:5});k.sign(3,14.4,.12,6.9,'22',1.3,'#b8913a')
})
// 21 체육관: 북동이 높은 둥근 지붕, 은색 정사각 패널과 색 조각창, 앞쪽 필로티 동. 대장 19.7m
designs[26]=steady(k=>{
 const K=kit(k,k.p[11],k.p[0],k.p[8],[0,4.6]),{at,box,mass,face,put,unit,rail,pt}=K,skin=plain(0xd3d7da,.5,.25),white=plain(0xe9e9e4,.8,0),low=-1.2,V=50,U=37.2,line=0xaab1b5
 const h=v=>19.35-7.75*(clamp(v,0,V)/V)**2,N=18,vs=Array.from({length:N+1},(_,i)=>V*i/N)
 mass(box(.4,U-.4,3.8,V),0,8,0x9d9d95);mass(box(.4,U-.4,.4,3.8),8,8.3,0x9d9d95,0xb9b7ae)
 for(let i=0;i<N;i++)mass(box(.4,U-.4,vs[i]+(i?0:.4),vs[i+1]),7.9,h(vs[i+1])-.3)
 sheet(k,vs.slice(0,-1).map((v,i)=>[pt(-.3,v-(i?0:.3),h(v)),pt(-.3,vs[i+1],h(vs[i+1])),pt(U+.3,vs[i+1],h(vs[i+1])),pt(U+.3,v-(i?0:.3),h(v))]),both(0xf1f1ee,.95,0))
 rods(k,[0,U].flatMap(u=>vs.slice(0,-1).map((v,i)=>[pt(u,v,h(v)+.1),pt(u,vs[i+1],h(vs[i+1])+.1),.3,0x747c80,.5])).concat([[pt(0,0,h(0)+.18),pt(U,0,h(0)+.18),.34,0x747c80,.5]]))
 // 긴 두 면: 1.2m 정사각 줄눈
 const colors=[0x5f97d8,0x7a6cc8,0xd9a3b8,0xe8a27c,0xe0cf6a],spots=[[4,16.8,1.1,1.1,0],[7.5,15.2,.5,2.2,4],[9.5,17.4,2,.45,1],[12,13.6,1.1,1.1,0],[13.6,16.4,.6,.6,2],[15.5,13.8,.5,2.4,3],[17.6,16.9,1.1,1.1,0],[19,12.8,1.1,1.1,0],[20.5,15.6,2,.45,1],[22.8,14.2,.6,.6,2],[24.5,16.2,1.1,1.1,0],[27,13.6,2,.45,1],[28.6,15.3,.6,.6,2],[30.4,14.2,1.1,1.1,0],[33.2,12.8,.6,.6,2],[34.8,14.9,2,.45,1],[37,12.7,1.1,1.1,0],[39.4,13.6,.6,.6,2],[41.6,12.6,1.1,.9,0],[6,12.2,2,.45,1],[3,13.4,.5,2,4],[10.4,11.4,.6,.6,2]]
 for(const u of [0,U]){const a=face([u,0],[u,V],[18,20]),front=!u
  a.shape(skin,[[0,8],[3.8,8],[3.8,low],[V,low],...vs.slice().reverse().map(v=>[v,h(v)])],front?[]:cells([10,17,24],[0],2,1.6),{opens:front?[[18.5,26,5.1,7.4]]:[]})
  for(let s=1.2;s<V;s+=1.2)a.bar(s,.02,s<3.8||(front&&s<31.6)?8:0,.045,h(s)-(s<3.8||(front&&s<31.6)?8:0),.05,line);for(let y=1.2;y<19;y+=1.2){const e=y<h(V)?V:V*Math.sqrt((19.35-y)/7.75),b=y<8?front?31.6:3.8:0;if(e>b)a.bar((b+e)/2,.02,y,e-b,.045,.05,line)}
  for(const [s,y,w,t,c] of spots){const q=front?s:V-7-s*.8;if(y+t<h(q+1)-.3)a.bar(q,.06,y,w,t,.07,colors[c])}
  if(front)a.glass(5.5,31.5,[[5.1,7.4,0]],{o:-.2,pitch:1.6})}
 // 도로에 접한 북동 끝: 유리와 물러난 입구, 위는 은색 패널
 {const a=face([0,0],[U,0],[18,20]);a.wall(skin,0,U,8,19.35);a.posts(0,U,8,19.3,1.2,line);a.rows(0,U,8,19.3,1.2,line);for(const [s,y,w,t,c] of spots.slice(0,14))a.bar(s*1.25,.06,y,w,t,.07,colors[c]);const g=face([0,3.8],[U,3.8],[18,20]);g.glass(0,U,[[0,3,0],[3,4.2,1,.8],[4.2,7.2,0],[7.2,8,1,.8]],{pitch:1.5});for(const u of [1,9.8,18.6,27.4,36.2]){const [x,z]=at(u,.8);part(x,k.y0-1,z,.7,9,.7,0xc3c7c7,0,pole);(k.posts??=[]).push([x,z,.6])}k.open(box(-.2,U+.2,-.3,3.7))}
 // 앞쪽 낮은 동: 북동 절반 아래는 벤치가 있는 필로티
 {const H=11.2;mass(box(-5.1,8,32.8,71.5),4.2,H-.45,0xc9cac5,0x8d8a80);mass(box(-5.1,8,52,71.5),0,4.3);mass(box(.9,8,32.8,52),0,4.3)
  const a=face([-5.4,32.5],[-5.4,71.8],[2,50]);a.shape(skin,[[0,4.2],[19.5,4.2],[19.5,low],[a.W,low],[a.W,H],[0,H]],[[24,1.6,.9,2.6],[28.5,1.6,5.6,7.2],[34.6,7,.9,3.1,[2.4]],[34.6,7,5.4,8.8,[6.6,7.7]]]);a.posts(0,a.W,4.3,H,1.2,line);a.rows(0,a.W,4.2,H,1.2,line);a.cope(H,0x8d9599)
  for(const s of [2.6,7.4,12.2,16.8]){a.bar(s,.05,6,2.3,2.3,.08,0x33383a);for(let i=0;i<9;i++)a.bar(s,.12,6.08+i*.25,2.2,.07,.1,0x565d60)}
  const b=face([-5.4,32.5],[0,32.5],[-2,50]);b.wall(skin,0,b.W,4.2,H);b.cope(H,0x8d9599);const c=face([-5.4,71.8],[8,71.8],[2,50]);c.wall(skin,0,c.W,low,H,cells([4,9],[0,5],2,1.6));c.cope(H,0x8d9599);const d=face([8,V],[8,71.8],[2,60]);d.wall(skin,0,d.W,low,H);d.cope(H,0x8d9599)
  const g=face([.9,32.5],[.9,52],[5,40]);g.wall(plain(0x8f8a80,.9,0),0,g.W,low,4.2,[[4,1.8,.9,2.6],[10,2.4,.02,2.5],[15.5,1.8,.9,2.6]]);const s=face([-5.4,52],[.9,52],[-2,60]);s.wall(skin,0,s.W,low,4.2)
  for(const v of [33.1,42.5,51.4]){put(-4.9,v,-1,.75,5.3,.75,0xcfd2d2);const [x,z]=at(-4.9,v);(k.posts??=[]).push([x,z,.55])}for(const v of [36,39.5,46.5])put(-.3,v,.42,.5,.1,1.8,0x6d4a33);for(const v of [36,39.5,46.5])for(const e of [-.7,.7])put(-.3,v+e,0,.4,.42,.1,0x50565a)
  k.open(box(-5.6,.7,32.3,52));k.sign(8,16.4,.14,9.4,'21',1.9,'#c79a3c')}
 // 남서쪽 흰 낮은 동
 mass(box(8,37.6,V,63.7),0,8.5,0xd5d5cf);mass(box(37.2,42.6,32.8,71.4),0,8.5,0xd5d5cf);for(const [p,q,m,w] of [[[8,64],[37.8,64],[20,55],cells([4,9,14,19,24],[0,4.4],1.8,1.6)],[[42.6,32.5],[42.9,71.6],[39,50],cells([5,11,17,23,29,35],[0,4.4],1.8,1.6)],[[37.5,32.5],[42.6,32.5],[40,50],[]],[[38.3,71.7],[42.9,71.6],[40,50],[]],[[37.8,63.9],[38.3,71.7],[40,68],[]]]){const a=face(p,q,m);a.wall(white,0,a.W,low,9,w);a.cope(9)}
 unit(14,57,8.5);unit(20,57,8.5);rail(-5.1,7.8,52,71.4,11.2,.8)
 k.door(8,9.6,-6.2,{w:3,canopy:0,known:true})
})
// 10 게스트하우스: 적갈색 테를 두른 창의 석재 네 층과 서쪽 곡면 유리 로비. 대장 16.8m
designs[1]=steady(k=>{
 const F=[0,4.4,8,11.6],K=kit(k,k.p[4],k.p[5],k.p[8],F),{at,box,mass,face,put,unit,rail}=K,stone=masonry('ashlar',0xcbb9a0),pink=0xc9a79a,rust=0x9a4f3f,terra=0xc77d55,low=-1.2,H=15.6,roof=0xaaa48f
 mass(box(4.4,48.8,.4,8.4),0,15.1,roof);mass(box(.2,4.4,1.9,8.4),0,15.1,roof);mass(box(-2,6.2,8.4,39.8),0,15.1,roof)
 const trim=(a,w)=>{for(const [s,b,c,d] of w){for(const e of [-1,1])a.bar(s+e*(b/2+.13),.05,c-.28,.28,d-c+.56,.12,rust);for(const y of [c-.28,d])a.bar(s,.05,y,b,.28,.12,rust)}}
 // 도로면: 1층 이어진 유리, 위층은 넓은 창과 좁은 창을 번갈아
 {const a=face([0,0],[49,0],[20,4]),xs=span(12,6.4,46.6),w=F.slice(1).flatMap(f=>xs.map((s,i)=>i%2?[s,1.55,f+.95,f+2.4]:[s,1,f+1,f+2.3])),ends=F.map(f=>[1,.9,f+1.7,f+2.2])
  a.wall(stone,4.3,49,3.7,H,w);trim(a,w);a.wall(stone,0,2.5,low,H,ends);a.wall(stone,2.5,4.3,14.4,H);a.cope(H);a.glass(4.3,49,[[.6,3,0],[3,3.7,1,.9]],{o:-.1});a.wall(plain(pink,.9,0),4.3,49,low,.6)
  const g=face([2.5,1.7],[4.3,1.7],[3,5]);g.glass(0,1.8,F.flatMap((f,i)=>[[f+.1,f+2.7,0],[f+2.7,(F[i+1]??14.4)+.1,1,.75]]),{pitch:.9});for(const [u,m] of [[2.5,1],[4.3,9]]){const b=face([u,0],[u,1.7],[m,1]);b.wall(stone,0,1.7,low,14.6)}}
 // 남동 끝과 날개: 바깥은 석재 창, 안마당과 끝은 테라코타 기둥의 발코니 격자
 {const a=face([0,0],[0,8.3],[9,4]);a.wall(stone,0,a.W,low,H,F.slice(1).map(f=>[4.2,1.5,f+1,f+2.4]));a.cope(H)
  const b=face([-2.3,8.3],[-2.2,40],[2,20]),w=F.slice(1).flatMap(f=>span(8,2.4,29.2).map((s,i)=>i%2?[s,1.5,f+.95,f+2.4]:[s,1,f+1,f+2.3]));b.wall(stone,0,b.W,low,H,[...w,...cells(span(8,2.4,29.2),[0],1.4,2,.8)]);trim(b,w);b.cope(H);const c=face([-2.3,8.3],[0,8.3],[-1,20]);c.wall(stone,0,c.W,low,H);c.cope(H)}
 const grid=(p,q,m,n)=>{const a=face(p,q,m);a.glass(0,a.W,F.flatMap((f,i)=>[[f+.05,f+2.5,0],[f+2.5,(F[i+1]??15.2),1,.85]]),{pitch:a.W/n/3,o:-.15});for(let i=0;i<=n;i++)a.bar(lerp(.22,a.W-.22,i/n),.55,-1.2,.44,16.6,1.3,i%2?terra:0xd9c9b2);for(const f of [...F.slice(1),15.2]){a.bar(a.L,.55,f-.22,a.W,.34,1.35,0xd9c9b2);if(f<15)for(const t of [.35,.7,1.05])a.bar(a.L,1.12,f+t,a.W,.05,.05,0x6b6259)}a.cope(H)}
 grid([-2.2,40],[6.6,40],[2,20],3);grid([6.5,8.6],[6.6,40],[2,20],9);grid([6.5,8.6],[49,8.6],[30,4],11)
 // 북서 로비: 바깥으로 휜 유리벽, 북쪽 끝은 푸른 유리 지붕. 곡선 좌표는 항공사진 환산
 {const arc=new T.CatmullRomCurve3([[-51.9,213.6],[-54.3,221.2],[-54.3,230.7],[-51.9,241.4],[-44.8,254.4]].map(([x,z])=>new T.Vector3(x,0,z))).getPoints(16).map(v=>[v.x,v.z]),A=at(49,.2),B=at(49,8.4),near=Math.hypot(arc[0][0]-A[0],arc[0][1]-A[1])<Math.hypot(arc[0][0]-B[0],arc[0][1]-B[1]),line=near?arc:[...arc].reverse(),poly=[A,...line,at(57.3,6.8),B],mid=at(51.5,4.5)
  k.mass(poly,0,8.1,{all:null},{autoRoof:false,cope:null,roof:0xb9bcba})
  const wrap=[A,...line,at(57.3,6.8)];for(let i=0;i<wrap.length-1;i++){const f=real.span(wrap[i],wrap[i+1],mid,k.y0),L=f.L/2;if(f.L<.2)continue;real.curtain(f,-L,L,[[low,.5,1,.7],[.5,3.6,0],[3.6,4.5,1,.85],[4.5,7.6,0]],{floors:[0,4.4],pitch:1.4,frame:0xc3c8c8,o:.1});real.bar(f,0,.35,7.6,f.L+.25,.75,.9,0xc4c9ca)}
  mass(box(43.5,48.8,1.2,8.2),15,16.6,0xaeb4b5);K.block([43.5,48.8,1.2,8.2],15.2,16.6,plain(0xbfc4c5,.5,.25),{cope:null})
  const q=[];for(let i=1;i<7;i++){const a=line[line.length-i],b=line[line.length-i-1],c=(p)=>[lerp(p[0],mid[0],.45),lerp(p[1],mid[1],.45)];q.push([[...a],[...b],c(b),c(a)].map(([x,z])=>[x,8.45,z]))}sheet(k,q,both(0x6fa3bd,.12,.4))}
 for(let i=0;i<3;i++){const [x,z]=at(22+i*2.6,-6);part(x,k.y0-.3,z,.13,11,.13,0xd6d9da,0,pole)}{const [x,z]=at(24.6,-6);part(x,k.y0-.2,z,7.4,.45,1.5,0xc3bfb5,k.edge(4).r)}
 unit(14,5,15.1);unit(30,5,15.1);unit(2,26,15.1,3,2,1.2);k.door(4,k.edge(4).L/2*-1+44,.05,{w:2.8,canopy:2.4});k.sign(4,-k.edge(4).L/2+1.2,.12,13.4,'10',1.2,'#5d5449')
})
// 20 스포츠센터와 골프연습장: 남동면은 짙은 석재, 남서 도로면은 밝은 석재. 대장 28.4m는 골프연습장 철탑 높이로 본다(추정)
designs[15]=steady(k=>{
 const K=kit(k,k.p[14],k.p[0],k.p[7],[0,7]),{at,box,mass,face,put,unit,rail,pt}=K,dark=masonry('ashlar',0x55524f),pale=masonry('ashlar',0xd9d2c6),rib=0xaeb6b9,silver=plain(0xc3cacd,.45,.35),low=-1.2,H=15.05,Y=14.6
 mass(box(.3,37,1,21.8),0,Y,0xe8e8e4);mass(box(-7.2,40.4,21.8,65.4),0,Y,0xc6c0ae);mass(box(40.4,44,22.6,37.8),0,Y,0xc6c0ae);mass(box(-7.2,48.2,65.4,72.4),0,12,0xb9b6ac);mass(box(40.4,48.2,58.4,65.4),0,12,0xb9b6ac);mass(box(-11,-7.2,65.9,72.4),0,12,0xb9b6ac)
 const ribbed=(a,s0,s1,y0,y1,o=.02,step=.55)=>{a.wall(silver,s0,s1,y0,y1,[],{o});a.rows(s0,s1,y0,y1,step,0x8c969a,o+.03,.12)}
 // 남동면
 {const a=face([0,0],[37,0],[18,9]);a.wall(dark,0,37,low,8,[...[29.2,31,32.8,34.6].map(s=>[s,.75,4.9,7.5]),[8,5.2,.7,3.6,[2.5]],[16.5,5.2,.7,3.6,[2.5]]]);for(const s of [8,16.5]){a.bar(s,.3,3.6,5.8,.2,.8,0xc3cacd);a.bar(s,.3,.45,5.8,.2,.8,0xc3cacd);for(const e of [-2.8,2.8])a.bar(s+e,.3,.5,.2,3.2,.8,0xc3cacd)}
  a.glass(0,37,[[8,9.4,0]],{o:-.05,pitch:1.55});ribbed(a,0,37,9.4,H,.5);a.bar(18.5,.25,9.3,37,.12,.6,0x9aa3a6);a.cope(H,0x9ba4a7);for(const s of [.4,24.8,36.6])a.bar(s,.1,0,.13,9.3,.13,0xc3c9cb);k.sign(14,15.6,.62,12.4,'20',2.2,'#c79a3c')}
 // 남서 도로면
 {const a=face([0,0],[0,22.1],[18,9]);a.wall(pale,0,a.W,low,H,[[12.5,9,7.6,11.6,[9.6]],[4,1.7,1.1,2.9],[9.5,1.7,1.1,2.9],[15,1.7,1.1,2.9]]);for(let i=0;i<13;i++)a.bar(12.5,-.05,7.8+i*.29,9,.06,.1,0x8c9498);for(const s of [4,9.5,15])for(let i=0;i<7;i++)a.bar(s,.0,1.15+i*.25,1.7,.06,.1,0x7c8589);a.cope(H)
  const c=face([-7.6,22.1],[0,22.1],[-3,40]);c.wall(pale,0,c.W,low,H);c.cope(H)
  const b=face([-7.6,22.1],[-7.3,65.6],[18,40]),two=[5,12,19,26].map(s=>[s,5.6,7.6,11.6,[8.8]]);b.shape(pale,[[0,low],[34,low],[34,4.4],[43.3,4.4],[43.3,H],[0,H]],[...two,[6.5,6.5,.8,4.2,[3]],[17,6.5,.8,4.2,[3]]]);for(const s of [8.5,15.5,22.5])b.bar(s,.06,7.6,1,4,.1,0x8f8a99);ribbed(b,1.5,31,4.85,7.1,.05);b.cope(H);for(const s of [33.2,.6])b.bar(s,.1,0,.13,14.8,.13,0xc3c9cb);for(let i=0;i<3;i++)b.bar(35+i*1.6,.2,10.6,.35,.5,.4,0x7f7a70)
  const g=face([-3.6,56],[-3.6,65.5],[9,60]);g.glass(0,g.W,[[0,2.8,0],[2.8,4.4,1,.8]],{pitch:1.35})
  K.put(-10,50.5,0,.16,2.2,2.6,0x2b59a5);const f=face([-10.1,49.2],[-10.1,51.8],[0,50]),m=f.f.at(0,.03);void m}
 // 서쪽 끝과 뒤: 가는 가로골 은색 상자
 for(const [p,q,m,w] of [[[-11.5,72.6],[-11.1,65.7],[9,69],[]],[[-11.1,65.7],[-7.3,65.7],[-9,69],[]],[[-11.5,72.6],[48.5,73],[18,60],[]],[[48.6,58.2],[48.5,73],[18,65],[]],[[40.7,58.1],[48.6,58.2],[44,65],[]]]){const a=face(p,q,m);a.wall(masonry('conc',0xb9b7b0),0,a.W,low,.8);ribbed(a,0,a.W,.8,12.4,.0,.45);a.cope(12.4,0x9ba4a7)}
 for(const [p,q,m,w] of [[[37,0],[37.4,22.3],[18,9],[5,10,16]],[[37.4,22.3],[44.4,22.4],[40,30],[3.5]],[[44.4,22.4],[44,37.9],[18,30],[3,8,12.5]],[[40.3,38.2],[44,37.9],[42,30],[]],[[40.3,38.2],[40.7,58.1],[18,48],[4,10,16]]]){const a=face(p,q,m);a.wall(pale,0,a.W,low,H,cells(w,[.4,7.2],2,1.9));a.cope(H)}
 {const a=face([-7.2,65.6],[40.6,65.6],[18,40]);a.wall(pale,0,a.W,12,H);a.cope(H)}
 rail(.4,36.6,.4,21.9,H,.75);for(const [u,v] of [[6,38],[6,46],[27,30],[30,52]])unit(u,v,Y,4,2.6,1.9);put(18,44,Y,9,2.4,7,0xd6d2c6);rail(-7,40,22.4,65.2,H,.75)
 {const x=k.edge(10),w=at(-7.6,54);void x;void w}
 // 골프연습장. 바닥 네 모서리는 항공사진 환산
 {const W=[-327.2,-52.8],S=[-277.2,-6.9],E1=[-241.2,-52.4],N=[-299.8,-88],mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)],c=[-286,-50],top=27.9,list=[],white=0xe6eaea,L=(a,ya,b,yb,t=.1)=>list.push([[a[0],ya,a[1]],[b[0],yb,b[1]],t,white]),base=(x,z)=>level(x,z)-k.y0-.3
  const spots=[],A=Array.from({length:7},(_,i)=>mix(W,S,i/6)),B=Array.from({length:7},(_,i)=>mix(N,E1,i/6)),C=[1,2,3].map(i=>mix(W,N,i/4));spots.push(...A,...B,...C)
  const mast=p=>{const d=[p[0]-c[0],p[1]-c[1]],l=Math.hypot(...d),n=[d[0]/l,d[1]/l],q=[-n[1],n[0]],legs=[p,[p[0]+n[0]*1.5+q[0]*.85,p[1]+n[1]*1.5+q[1]*.85],[p[0]+n[0]*1.5-q[0]*.85,p[1]+n[1]*1.5-q[1]*.85]],b=base(...p)
   for(const g of legs)L(g,b,g,top,.3);for(let i=0;i<12;i++){const y=i*top/12,z=(i+1)*top/12;for(let j=0;j<3;j++){const a=legs[j],e=legs[(j+1)%3];L(i%2?a:e,Math.max(y,b),i%2?e:a,z,.09);L(a,z,e,z,.08)}}(k.posts??=[]).push([p[0]+n[0],p[1]+n[1],1.3])}
  spots.forEach(mast)
  const truss=(p,q,h=1.5)=>{const n=Math.max(2,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/2.4));L(p,top-.1,q,top-.1,.18);L(p,top-h,q,top-h,.18);for(let i=0;i<n;i++)L(mix(p,q,i/n),i%2?top:top-h,mix(p,q,(i+1)/n),i%2?top-h:top,.08)}
  truss(W,S);truss(N,E1);truss(W,N);truss(S,E1);for(let i=1;i<6;i++)truss(A[i],B[i],1.1);for(const t of [.33,.67])L(mix(W,N,t),top-.2,mix(S,E1,t),top-.2,.09)
  for(const line of [A,B,[W,...C,N]])for(let i=0;i<line.length-1;i++){const p=line[i],q=line[i+1];for(const y of [5,13,21])L(p,y,q,y,.24);L(p,5,q,26,.1);L(q,5,p,26,.1)}
  rods(k,list,plain(0xffffff,.45,.3))
  const net=o=>both(0x2f9c86,.95,0,{transparent:true,opacity:o,depthWrite:false}),side=[[W,S],[N,E1],[W,N]].map(([p,q])=>[[p[0],5,p[1]],[q[0],5,q[1]],[q[0],27,q[1]],[p[0],27,p[1]]]);side.push([[S[0],15,S[1]],[E1[0],15,E1[1]],[E1[0],27,E1[1]],[S[0],27,S[1]]])
  const at2=(s,t)=>mix(mix(W,S,s),mix(N,E1,s),t),floor=[],lid=[],yf=(s,t)=>5.6-1.5*(Math.sin(Math.PI*((s*6)%1))*.55+.45*Math.sin(Math.PI*t)),g=(s,t,f)=>{const q=at2(s,t);return [q[0],f,q[1]]};for(let i=0;i<12;i++)for(let j=0;j<8;j++){const s=i/12,u=(i+1)/12,t=j/8,v=(j+1)/8;floor.push([g(s,t,yf(s,t)),g(u,t,yf(u,t)),g(u,v,yf(u,v)),g(s,v,yf(s,v))])}
  lid.push([g(0,0,27.2),g(1,0,27.2),g(1,1,27.2),g(0,1,27.2)]);for(const [q,o] of [[side,.33],[floor,.5],[lid,.12]]){const m=sheet(k,q,net(o));m.castShadow=false;m.receiveShadow=false}
  rods(k,Array.from({length:12},(_,i)=>{const s=(i+1)/13,a=g(s,0,5.62),b=g(s,1,5.62);return [a,b,.05,0xdfe8e4]}))}
 k.door(10,k.edge(10).L/2*-1+6,-3.9,{w:5,h:2.7,canopy:0,known:true,path:5})
})
// 기숙사 공통: 창 두 짝과 회색·분홍 세로띠가 번갈아 놓인 흰 벽
const BLUSH=0xe58d9b,ASHEN=0xb4b4b8
// 같은 창이 많은 기숙사 벽. 창틀 부재 수만 줄이고 구멍과 유리는 그대로 뚫는다
const dormCut=(a,skin,s0,s1,y0,y1,wins)=>{
 const L=a.L,v=q=>new T.Vector2(...q),sh=new T.Shape([[s0-L,y0],[s1-L,y0],[s1-L,y1],[s0-L,y1]].map(v)),f=a.f;for(const [s,w,c,d] of wins)sh.holes.push(new T.Path([[s-L-w/2,c],[s-L+w/2,c],[s-L+w/2,d],[s-L-w/2,d]].map(v)))
 const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false}).translate(0,0,-.15),skin),[x,z]=f.at(0,-.15);m.position.set(x,f.y,z);m.rotation.y=f.r;m.castShadow=m.receiveShadow=true;real.add(m)
 for(const [s,w,c,d] of wins){real.pane(f,s-L-w/2,s-L+w/2,c,d,-.16,0,c-.95,3,.9,s);real.bar(f,s-L,-.12,c,.07,d-c,.08,0xe6e8e6);real.bar(f,s-L,-.12,d-.07,w,.07,.08,0xe6e8e6);real.bar(f,s-L,-.04,c-.05,w+.12,.1,.26,0xe1e1dc)}
}
const dormWall=(a,skin,s0,s1,y0,y1,floors,n,w,h,{pink=0,joint=true,sill=.95}={})=>{const xs=span(n,s0+(s1-s0)/n/2,s1-(s1-s0)/n/2);dormCut(a,skin,s0,s1,y0,y1,cells(xs,floors,w,h,sill));if(joint)for(const f of floors)a.bar((s0+s1)/2,.0,f-.02,s1-s0,.04,.05,0xcfcfcb);if(pink)for(let i=0;i<=n;i++)floors.forEach((f,j)=>{if(j%2===0)a.bar(clamp(s0+(s1-s0)*i/n,s0+.2,s1-.2),.03,f,.36,Math.min(floors[1]-floors[0],y1-f)*2>y1-f?y1-f:(floors[1]-floors[0])*2,.08,(i+j/2)%2?BLUSH:ASHEN)});return xs}
const dormBaseWall=(k,skin,top,{glass=[],bands=[],skip=[]}={})=>k.p.forEach((_,j)=>{
 if(skip.includes(j))return;const e=k.edge(j),f=real.frame(e,k.y0),L=e.L/2,holes=[];if(e.L<.4)return
 const n=Math.max(0,Math.floor((e.L-1)/5.2));for(let i=0;i<n;i++){const s=-L+e.L*(i+.5)/n;holes.push([s-1.8,s+1.8,.5,3.3,[2.4]]);holes.push([s-(i%2?.7:1.8),s+(i%2?.7:1.8),5,6.4])}
 cutWall(f,[[-L,-1.2],[L,-1.2],[L,top],[-L,top]],holes,skin,{depth:.4,floors:[k.y0,k.y0+4]});for(const [a,b,c,d] of holes)if(b-a>3&&c<1)for(const y of [1.2,1.8])real.bar(f,(a+b)/2,-.2,y,b-a,.05,.09,0xc9cdcb)
 real.bar(f,0,-.05,top-.3,e.L+.3,.35,.75,0xa3a29d)
})
// 18-1 제1기숙사: 가운데 13층(대장 43.9m), 양옆 9층
designs[22]=steady(k=>{
 const F9=span(7,8.4,8.4+6*3.15),F13=span(11,8.4,8.4+10*3.1),K=kit(k,k.p[20],k.p[3],k.p[27],[0,4,...F13]),{at,box,mass,face,put,unit,rail,block}=K,red=masonry('ashlar',0xba6a54),white=plain(0xf2f2ef,.85,0),salmon=plain(0xc98472,.85,0),brick=plain(0xb5705f,.85,0),T0=7.6
 k.mass(k.p,0,T0-.35,{all:null},{autoRoof:false,cope:null,roof:0xb9b09c});dormBaseWall(k,red,T0,{skip:[9]});{const e=k.edge(9),f=real.frame(e,k.y0);real.curtain(f,-e.L/2,e.L/2,[[0,3,0],[3,4,1,.8],[4,7.3,0]],{floors:[0,4],pitch:1.3,frame:0xc3c8c8});real.bar(f,0,.3,7.3,e.L+.4,.35,1,0xa3a29d)}
 // 양옆 동. 긴 쪽이 v, 도로 쪽이 v=0
 for(const [u0,u1,out] of [[.4,18.7,0],[58.2,75.4,1]]){
  const mid=(u0+u1)/2,D=31.4
  mass(box(u0+.2,u1-.2,.5,15),T0,30.5,0xc4c1b8);mass(box(u0+.8,u1-.8,17,D-.2),T0,28.3,0xc4c1b8);mass(box(u0+.3,u1-.3,13.4,18),T0,34.6,0xaeb0ad)
  for(const [u,s] of [[u0,-1],[u1,1]]){
   const a=face([u,.3],[u,13.2],[mid,8]);dormWall(a,white,0,a.W,T0,31,F9,4,2.3,1.5,{pink:1});a.cope(31)
   const b=face([u-s*.6,18.2],[u-s*.6,D],[mid,25]);dormWall(b,white,0,b.W,T0,28.8,F9.slice(0,7).filter(f=>f<26.4),5,1.3,1.4,{});b.bar(b.L,.5,28.8,b.W+.6,.32,2.2,0x5d5a57)
   const c=face([u+s*.4,13.2],[u+s*.4,18.2],[mid,15]);c.wall(salmon,0,1.7,T0,35);c.wall(salmon,3.3,5,T0,35);c.wall(salmon,1.7,3.3,33.6,35);c.glass(1.7,3.3,Array.from({length:16},(_,i)=>[T0+i*1.625,T0+(i+1)*1.625,i%2?1:2,.8]),{o:-.1,pitch:.8});c.cope(35)
   for(const v of [13.2,18.2]){const d=face([u-s*.7,v],[u+s*.4,v],[mid,15.7]);d.wall(salmon,0,d.W,T0,35)}}
  const r=face([u0,.3],[u1,.3],[mid,9]);r.wall(salmon,0,r.W,T0,31.4,cells([r.W*.5],F9,1.1,1.2));r.cope(31.4);for(const f of F9)r.bar(r.L,.0,f,r.W,.04,.05,0xad6f5f)
  for(const v of [13.2,18.2]){const d=face([u0-.4,v],[u1+.4,v],[mid,15.7]);d.wall(salmon,0,d.W,v<15?30.6:28.4,35);d.cope(35)}const n=face([u0+.6,D],[u1-.6,D],[mid,20]);n.wall(salmon,0,n.W,T0,28.8,cells([n.W/2],F9.filter(f=>f<26),1.1,1.2));n.bar(n.L,.5,28.8,n.W+3,.32,2.2,0x5d5a57)
  rail(u0+.2,u1-.2,13.6,17.8,35.1,1.1);unit(mid,6,30.5,4,2.4);unit(mid,24,28.3,3.4,2.2)
 }
 k.sign(3,k.edge(3).L/2-3,-.05,28.6,'18-1',1.7,'#e9c46a')
 // 가운데 높은 동
 {const u0=5.4,u1=49.4,v0=38.9,v1=53.8,mu=27.4,mv=46;mass(box(u0+9,u1-9,v0+.2,v1-.2),T0,41,0xc4c1b8);for(const [a,b] of [[u0,u0+9],[u1-9,u1]])mass(box(a+.2,b-.2,v0-.3,v1+.3),T0,42.2,0xb5b2aa)
  for(const v of [v0,v1]){const s=v===v0?-1:1,a=face([u0,v],[u1,v],[mu,mv]);dormWall(a,white,11.2,32.8,T0,41.4,F13,7,1.9,1.35,{});a.cope(41.4,0xd9d8d2,11.2,32.8)
   for(const [p,q] of [[0,9],[35,44]]){a.wall(brick,p,q,T0,42.6,cells([(p+q)/2],F13,1.2,1.2),{o:.5});a.cope(42.6,0xd9d8d2,p,q)}for(const p of [9,32.8]){a.wall(brick,p,p+2.2,40,42.6,[],{o:.45});a.glass(p,p+2.2,Array.from({length:20},(_,i)=>[T0+i*1.62,T0+(i+1)*1.62,i%2?1:2,.8]),{o:.3,pitch:1.1})}
   for(let i=0;i<4;i++)a.bar(11.2+(i+.5)*5.4,.02,T0,.36,33.6,.08,i%2?BLUSH:ASHEN)
   for(let i=0;i<3;i++){a.bar(16.6+i*5.4,1.15,34,.5,9.4,.12,0x7ea4b8);a.bar(16.6+i*5.4,.6,42.9,.14,.16,1.3,0x55585a)}}
  for(const u of [u0,u1]){const a=face([u,v0-.5],[u,v1+.5],[mu,mv]);a.wall(brick,0,a.W,T0,42.6,cells([4,a.W-4],F13,1.1,1.2));a.cope(42.6)}
  for(const u of [u0+9,u1-9]){const a=face([u,v0],[u,v1],[u<mu?u-3:u+3,mv]);a.wall(brick,0,a.W,40.8,42.6)}
  for(const v of [v0-1.2,mv,v1+1.2])put(mu,v,43.4,30,.4,.3,0x8d9395);for(let i=0;i<=6;i++)put(mu-15+i*5,mv,43.42,.28,.36,v1-v0+2.8,0x8d9395);for(let i=0;i<=6;i++)for(const v of [v0+.6,v1-.6])put(mu-15+i*5,v,41,.24,2.4,.24,0x8d9395)
  put(mu,mv,41,12,1.9,7,0xdadad4);unit(mu-10.5,mv,41);unit(mu+10.5,mv,41)}
 k.door(9,0,0,{w:5,canopy:3.4})
})
// 18-2 제2기숙사: 북쪽 11층, 남쪽 15층(대장 47.65m), 사이는 곡면 유리
designs[24]=steady(k=>{
 const F=span(13,8.4,8.4+12*3),K=kit(k,k.p[0],k.p[1],k.p[6],[0,4,...F]),{at,box,mass,face,put,unit,rail}=K,red=bricks(0xb0634d),white=plain(0xf2f2ef,.85,0),salmon=plain(0xcf9078,.85,0),brown=plain(0x776a62,.85,0),T0=7.6,G=8.2
 k.mass(k.p,0,T0-.35,{all:null},{autoRoof:false,cope:null,roof:0xb9b6ac});dormBaseWall(k,red,T0,{skip:[8,9,10,11]})
 for(const j of [8,9,10,11]){const e=k.edge(j),f=real.frame(e,k.y0);real.curtain(f,-e.L/2,e.L/2,[[-1.2,.3,1,.7],[.3,3.6,0],[3.6,4.4,1,.85],[4.4,7.6,0]],{floors:[0,4.4],pitch:1.3,frame:0xc3c8c8,o:.15});for(const [o,y,w,d] of [[.55,7.5,.6,1.5],[.35,3.75,.25,.9]])real.bar(f,0,o,y,e.L+.5,w,d,0xcfd3d3)}
 // 북쪽 동
 {const D=15.6,H=35.2,low=29.5,F11=F.slice(0,9),F7=F.slice(0,7),s=.3
  mass(box(.4,49,.4,D-.2),T0,H-.45,0xb9b6ac);mass(box(.4,33,D-.2,26.8),T0,low-.45,0xc4c1b8)
  const a=face([s,s],[49.2,s],[25,8]);dormWall(a,salmon,0,15.5,T0,low,F7,5,1.5,1.2,{});dormWall(a,white,0,15.5,low,H,F11.slice(7),5,1.5,1.2,{});a.wall(brown,15.5,17.7,T0,H,[],{o:-.02});a.bar(15.55,.25,T0,.16,H-T0,.6,0x4f4a47);a.bar(17.65,.25,T0,.16,H-T0,.6,0x4f4a47);dormWall(a,white,17.7,44.6,T0,H,F11,9,1.5,1.2,{pink:1});a.wall(white,44.6,a.W,T0,H,cells([46.8],F11,.8,1));a.cope(H)
  const b=face([s,s],[s,27],[25,14]);dormWall(b,salmon,0,b.W,T0,low,F7,9,1.35,1.2,{});b.wall(white,0,D,low,H,cells([4,8,12],F11.slice(7),1.35,1.2));b.cope(H,0xd9d8d2,0,D);b.cope(low,0xd9d8d2,D,b.W)
  const c=face([s,27],[33.2,27],[20,14]);dormWall(c,salmon,0,c.W,T0,low,F7,9,1.4,1.2,{});c.cope(low);const d=face([33.2,D],[33.2,27],[20,20]);d.wall(salmon,0,d.W,T0,low,cells([5.5],F7,1.2,1.2));d.cope(low)
  const e=face([s,D],[49.2,D],[25,8]);e.wall(white,0,33,low,H,cells(span(9,2.5,30.5),F11.slice(7),1.4,1.2));dormWall(e,white,33,e.W,T0,H,F11,4,1.5,1.2,{});e.cope(H);const g=face([49.2,s],[49.2,D],[25,8]);g.wall(white,0,g.W,T0,H,cells([4,11],F11,1,1.1));g.cope(H)
  K.block([2,8.5,3,12],H-.5,38.6,brown,{});rail(2.2,8.3,3.2,11.8,38.6,.9);const z=k.y0+H-.4;solar(k,K,22,4.6,18,4,0,z);solar(k,K,22,10.6,18,4,0,z);solar(k,K,40,4.6,13,4,0,z);solar(k,K,40,10.6,13,4,0,z);unit(16,21,low-.4,5,2.6);unit(26,21,low-.4,5,2.6)
  k.sign(13,k.edge(13).L/2-3.6,-.15,27.6,'18-2',1.6,'#e9c46a')}
 // 남쪽 동
 {const H=46.2,u0=70.2,u1=84,v0=25.4,v1=59.3,mu=77,mv=42;mass(box(u0+.2,u1-.2,v0+.2,v1-.2),T0,H-.45,0xb9b6ac)
  const a=face([u1,v0],[u1,v1],[mu,mv]);dormWall(a,white,0,a.W,T0,H,F,10,1.5,1.2,{});a.cope(H);const b=face([u0,v0],[u0,v1],[mu,mv]);dormWall(b,white,0,18,T0,H,F,5,1.5,1.2,{pink:1});b.glass(18,20,Array.from({length:24},(_,i)=>[T0+i*1.6,T0+(i+1)*1.6,i%2?1:2,.8]),{o:.05,pitch:1});b.wall(white,18,20,46,H);b.wall(white,20,b.W,T0,H,cells([23.5,28,32],F.filter(f=>f>33),1.4,1.2));b.cope(H)
  for(const v of [v0,v1]){const c=face([u0,v],[u1,v],[mu,mv]);c.wall(white,0,c.W,T0,H,cells([4,9.6],F,1.1,1.2));c.cope(H)}
  // 앞쪽 살구색 동과 짙은 승강기탑
  const h=32.6,F8=F.slice(0,8);mass(box(46,64.8,47.4,59),T0,h-.45,0xc4c1b8);for(const [p,q,n] of [[[45.7,47.2],[45.7,59.2],3],[[45.7,59.2],[65,59.2],6],[[45.7,47.2],[65,47.2],6]]){const c=face(p,q,[55,53]);dormWall(c,salmon,0,c.W,T0,h,F8,n,1.35,1.2,{});c.cope(h)}
  K.block([64.8,70.4,45,58],T0-.4,40,brown,{wins:(i,W)=>i%2?[]:cells([W/2],F.slice(0,10),1,1.2)});unit(55,53,h-.4,5,3);rail(65,70,45.4,57.6,40,.9)
  const z=k.y0+H-.4;for(const v of [31,38,45,52])solar(k,K,77,v,11,5,0,z);K.block([71.5,77,54.6,58.8],H-.4,47.4,white,{cope:null})
  const [x,zz]=at(45.7,50);void x;void zz}
 k.door(9,0,.25,{w:4.6,canopy:3})
})
// 18-3 제3기숙사: 12층 두 동(대장 42.45m)과 가운데 8층
designs[25]=steady(k=>{
 const F=span(10,8.9,8.9+9*3.25),K=kit(k,k.p[3],k.p[2],k.p[0],[0,4.2,...F]),{at,box,mass,face,put,unit,rail,block}=K,red=bricks(0xbf705a),white=plain(0xf2f2f0,.85,0),gray=plain(0xb9babd,.85,.05),T0=8.2,H=41.2
 k.mass(k.p,0,T0-.35,{all:null},{autoRoof:false,cope:null,roof:0xb9b6ac})
 k.p.forEach((_,j)=>{const e=k.edge(j),f=real.frame(e,k.y0),L=e.L/2,n=Math.floor((e.L-2)/9),holes=[],gl=Math.max(0,Math.floor((e.L-1)/6));for(let i=0;i<n;i++){const s=-L+e.L*(i+.5)/n;holes.push([s-3.2,s-1.1,5.2,6.7],[s+1.1,s+3.2,5.2,6.7]);real.bar(f,s,-.07,5.2,2.2,1.5,.2,0xc3c4c4)}for(let i=0;i<gl;i++){const s=-L+e.L*(i+.5)/gl;holes.push([s-2,s+2,.5,3.3,[1.2,1.9,2.6]])}
  for(const h of holes)if(n===0)h[4]??=[];const wins=[...holes];cutWall(f,[[-L,-1.2],[L,-1.2],[L,T0],[-L,T0]],wins,red,{depth:.4,floors:[k.y0,k.y0+4.2]});for(const y of [T0-.38,4.3])real.bar(f,0,.0,y,e.L+.25,y>5?.38:.14,y>5?.6:.2,0x9b9c9b)})
 // 벽 하나: 북동 쪽에 좁은 창 네 칸, 회색 홈, 넓은 창
 const long=(a,rev)=>{const W=a.W,x=s=>rev?W-s:s,seg=(s0,s1,...r)=>dormWall(a,white,Math.min(x(s0),x(s1)),Math.max(x(s0),x(s1)),T0,H,F,...r);seg(0,9,4,.9,1.3,{});const g=[Math.min(x(9),x(12)),Math.max(x(9),x(12))];a.wall(gray,g[0],g[1],T0,H,cells([g[0]+.9,g[0]+2.1],F,.7,1.2),{o:-.16,depth:.24});for(const s of g)a.bar(s,.02,T0,.14,H-T0,.4,0x9fa1a4);seg(12,W,Math.round((W-12)/3.6),1.5,1.25,{});a.cope(H,0xb9bcbc)}
 const slab=(u0,u1,v0,v1)=>{const m=[(u0+u1)/2,(v0+v1)/2];mass(box(u0+.4,u1-.4,v0+.4,v1-.4),T0,H-.45,0xb9b6ac);for(const v of [v0,v1])long(face([u0,v],[u1,v],m));for(const u of [u0,u1]){const a=face([u,v0],[u,v1],m),c=a.W/2;a.wall(white,0,c-.8,T0,H);a.wall(white,c+.8,a.W,T0,H);a.wall(gray,c-.8,c+.8,T0,H,cells([c],F,.9,1.4),{o:-.06});a.cope(H,0xb9bcbc);for(const f of F)a.bar(c,.0,f-.02,a.W,.04,.05,0xcfcfcb)}
  const z=k.y0+H-.4,n=Math.floor((u1-u0-8)/9);for(let i=0;i<n;i++)for(const v of [v0+3.6,v1-3.6])solar(k,K,u0+11.5+i*9,v,8.6,4.4,0,z);block([u0+1.5,u0+6.5,v0+3,v1-3],H-.5,42.3,white,{})}
 slab(.4,49.6,.4,14.4);slab(13.7,49.6,56.7,70.3)
 {const h=28.9,F6=F.slice(0,6),m=[42,35];mass(box(34.4,49.2,14.4,56.7),T0,h-.45,0xb9b6ac);for(const u of [34.2,49.5]){const a=face([u,14.4],[u,56.7],m);dormWall(a,white,0,a.W,T0,h,F6,11,1.5,1.25,{});a.cope(h,0xb9bcbc)}const z=k.y0+h-.4;for(const v of [22,30,38,46])solar(k,K,42,v,12,5.4,0,z);unit(37,51.5,h-.4)}
 k.door(5,0,0,{w:4.6,canopy:4});k.sign(3,0,.12,38.6,'18-3',1.4,'#c79a3c')
})
// 23 강당·공연장: 검은 석재 무대동(대장 22.1m), 꺾인 밝은 석재벽 사이 유리 입구, 유리 로비와 타원 드럼
// 드럼 높이 약 18.5m는 북쪽 출입문 앞 양사 사진의 각도로 계산한 추정
designs[0]=steady(k=>{
 const K=kit(k,k.p[29],k.p[30],k.p[33],[0,4.4,8.8]),{at,box,mass,face,put,unit,rail,block,pt}=K,black=masonry('ashlar',0x3f4244),stone=masonry('ashlar',0xc9c3b8),white=plain(0xeeede8,.8,0),low=-1.2,q=i=>[k.p[i][0],k.p[i][1]],hint=at(3,40),lineC=0x55585a
 const face2=(i,j,h=hint)=>{const f=real.span(q(i),q(j),h,k.y0);return {f,L:f.L/2}}
 // 덩어리: 석재 동, 로비, 목, 드럼
 k.mass([...k.pick(22,23,24,25),at(-9,14),at(-1,14),at(2,44)],0,11.9,{all:null},{autoRoof:false,cope:null,roof:0xb9b3a2})
 k.mass([...k.pick(28,29,30,31,32,33,34,35,36),at(-18,45)],0,6.4,{all:null},{autoRoof:false,cope:null,roof:0xc6c0ae});k.mass(k.pick(21,22,36,0,1,2),0,6.8,{all:null},{autoRoof:false,cope:null,roof:0xc6c0ae})
 const drum=Array.from({length:20},(_,i)=>i+2);k.mass(k.pick(...drum),0,18,{all:null},{autoRoof:false,cope:null,roof:0xcdc8b8})
 const dc=[0,1].map(i=>drum.reduce((s,j)=>s+k.p[j][i],0)/20)
 for(let j=2;j<21;j++){const {f,L}=face2(j,j+1,dc);real.curtain(f,-L,L,[[low,.3,1,.7],...Array.from({length:10},(_,i)=>[.3+i*1.8,.3+(i+1)*1.8,i>8?1:i%3===1?2:0,i>8?1.05:.95])],{floors:[0,5.7,11.1],pitch:1.75,frame:0xc9d6d5});real.bar(f,0,.06,18.3,L*2+.12,.22,.4,0xdfe6e4)}
 {const {f,L}=face2(21,2,dc);real.curtain(f,-L,L,[[6.6,7.5,1,.9],...Array.from({length:6},(_,i)=>[7.5+i*1.8,7.5+(i+1)*1.8,i>4?1:i%3===1?2:0,.95])],{floors:[5.7,11.1],pitch:1.75,frame:0xc9d6d5});real.bar(f,0,.06,18.3,L*2+.12,.22,.4,0xdfe6e4)}
 for(const [a,b] of [[21,22],[36,0],[0,1],[1,2]]){const {f,L}=face2(a,b,at(-14,60));real.curtain(f,-L,L,[[low,.3,1,.7],[.3,3.2,0],[3.2,4.1,1,.85],[4.1,6.8,0]],{floors:[0,4.1],pitch:1.4,frame:0xb9c0c0});real.bar(f,0,.35,6.7,L*2+.4,.55,1.1,0xeeede8)}
 // 밝은 석재 벽
 {const Y=12.4,wall=(i,j,w,h=hint,y0=low)=>{const {f,L}=face2(i,j,h);cutWall(f,[[-L,y0],[L,y0],[L,Y],[-L,Y]],w,stone,{depth:.45,floors:[k.y0,k.y0+4.4]});real.bar(f,0,-.15,Y,L*2+.1,.16,.6,0xd9d8d2);return {f,L}};wall(22,23,[[-6,6,5.2,7.8,[7]],[-10,-8.4,1,3],[-2,-.4,1,3],[5,6.6,1,3]]);wall(23,24,[]);k.sign(23,4,.14,9.6,'23',1.8,'#b8913a')
  {const {f,L}=wall(24,25,[],hint,9);real.curtain(f,-L,L,[[low,3,0],[3,4,1,.8],[4,9,0]],{floors:[0,4],pitch:1.1,frame:0x8d9b9c,o:-.3})}{const {f,L}=wall(25,26,[],hint,9);real.curtain(f,-L,L,[[low,3,0],[3,4,1,.8],[4,6.4,0],[6.4,9,2]],{floors:[0,4],pitch:1.25,frame:0x8d9b9c,o:-.35})}
  for(const [i,j] of [[26,27],[27,28]])wall(i,j,[]);{const f=real.span(at(-1,14),at(2,44),at(-9,30),k.y0),L=f.L/2;cutWall(f,[[-L,6],[L,6],[L,Y],[-L,Y]],[],stone,{depth:.3})}{const f=real.span(at(2,44),q(22),at(-5,30),k.y0),L=f.L/2;cutWall(f,[[-L,6],[L,6],[L,Y],[-L,Y]],[],stone,{depth:.3})}
  const a=k.edge(25),p=a.at(-a.L/2-1,.2),r=a.at(a.L/2+1.4,.2),t=a.at(a.L/2-1,4.4),s=a.at(-a.L/2,2.2);for(const y of [9.05,9.35])sheet(k,[[p,r,t,s].map(([x,z])=>[x,y,z])],both(0xe3e3de));rods(k,[[r,t],[t,s],[s,p]].map(([a,b])=>[[a[0],9.2,a[1]],[b[0],9.2,b[1]],.32,0xd3d4d0,.1]))}
 // 앞쪽 검은 동: 서쪽 모서리 가까이 세로 루버창, 아래 큰 셔터
 {const H=16.5,[u0,u1,v0,v1]=[-.1,27.9,-.35,27];mass(box(.2,27.6,0,26.8),0,H-.45,0x8d8468);const a=face([u0,v0],[u1,v0],[14,9]);a.wall(black,0,a.W,low,H,[[4.6,6,11.6,14.4]],{opens:[[21.5,6,low+.1,3.6]]});for(let i=0;i<12;i++)a.bar(1.9+i*.49,-.05,11.65,.1,2.7,.22,0xb9c0c0);const g=face([18.4,.0],[24.4,.0],[21,9]);g.wall(plain(0xbfc3c3,.5,.3),0,6,low,3.6,[],{depth:.12,o:-.2});g.rows(0,6,0,3.6,.3,0x9da3a4,-.17,.05);a.cope(H,lineC);for(const s of [.7,27.2])a.bar(s,.1,0,.14,16,.14,0xaeb1af)
  const b=face([u0,v0],[u0,v1],[14,9]);b.wall(black,0,b.W,low,H,[[4.2,5,11.6,14.4]]);for(let i=0;i<10;i++)b.bar(1.95+i*.49,-.05,11.65,.1,2.7,.22,0xb9c0c0);b.cope(H,lineC);const c=face([u1,v0],[u1,v1],[14,9]);c.wall(black,0,c.W,low,H,cells([12,18],[5],1.2,1.6));c.cope(H,lineC);const d=face([u0,v1],[u1,v1],[14,9]);d.wall(black,0,d.W,6,H);d.cope(H,lineC);k.sign(29,8.5,.5,14.4,'23',2,'#b8913a')}
 // 무대 위 높은 덩어리
 block([1.9,22.9,15,40],6,21.3,black,{roof:0xa89e80,cope:lineC});rail(2.4,22.4,15.6,39.4,21,1.05);{const a=face([1.9,15],[1.9,40],[9,30]);for(const s of [20,20.6])a.bar(s,.25,12.4,.06,9.6,.06,0xc9cdcd);for(let i=0;i<24;i++)a.bar(20.3,.25,12.6+i*.38,.6,.04,.04,0xc9cdcd)}unit(9,8,16.05,4,2.6);unit(17,8,16.05,4,2.6)
 // 광장쪽: 기울어진 흰 벽과 깊은 처마의 유리 로비
 {const a=face([34.9,8],[34.6,56.9],[15,30]);a.shape(white,[[0,low],[34,low],[34,7.6],[0,11.3]],cells([5,11,17,23,29],[0],2,1.6));a.glass(34,a.W,[[0,3.2,0],[3.2,4.1,1,.85],[4.1,6.4,0]],{pitch:1.4});mass(box(28.3,34.2,8.6,41.6),6,7.1,0xd9d8d2);const b=face([27.9,8],[34.9,8],[30,30]);b.shape(white,[[0,low],[b.W,low],[b.W,11.3],[0,9]]);const c=face([27.8,8],[27.6,42],[34,25]);c.shape(white,[[0,6],[c.W,6],[c.W,7.4],[0,9]]);sheet(k,[[pt(27.8,8,9),pt(34.9,8,11.3),pt(34.7,42,7.6),pt(27.7,42,7.4)]],both(0xd9d8d2));const d=face([27.6,42],[34.7,42],[30,20]);d.wall(white,0,d.W,6,7.5)
  const g=face([5.7,62],[29.8,62],[15,50]);g.glass(0,g.W,[[0,3.2,0],[3.2,4.1,1,.85],[4.1,6.4,0]],{pitch:1.4});const h=face([29.7,56.8],[29.8,62],[20,58]);h.glass(0,h.W,[[0,3.2,0],[3.2,4.1,1,.85],[4.1,6.4,0]]);const e=face([29.7,56.8],[34.6,56.9],[32,50]);e.glass(0,e.W,[[0,3.2,0],[3.2,4.1,1,.85],[4.1,6.4,0]]);put(18,60.6,6.35,29,1,9,0xeeede8);put(33,53,6.35,7,1,16,0xeeede8);for(const u of [7,13.5,21.5,28.5]){const [x,z]=at(u,64.3);part(x,k.y0-.4,z,.42,6.8,.42,0xdfe0dc,0,pole);(k.posts??=[]).push([x,z,.4])}}
 k.door(35,0,0,{w:7,h:3,canopy:0,path:9});k.door(25,0,-.3,{w:3.2,h:2.7,canopy:0,path:4})
})
// 남서 모서리 교명석: 돌망태 받침, 파란 영문 띠, 흰 입체 글자(양사 거리 사진 2026-04·08, 크기는 비례 추정)
land.gateZones.push([-449,112,7],[132.4,316.9,11])
land.extra.push(()=>{
 const g=gateFrame(-447.5,110,-.835),mesh=masonry('rough',0xb9b3a6)
 g.slab(0,0,0,4.6,1,.9,mesh);for(let i=0;i<=8;i++)g.put(-2.3+i*.575,0,0,.035,1,.96,0x8e9496);for(const y of [.33,.66,.99])g.put(0,0,y,4.6,.035,.96,0x8e9496)
 g.put(.55,.05,1,6.4,.62,.5,0x1d45b5);g.label(.3,.32,1.31,5,.4,'INCHEON NATIONAL UNIVERSITY',{mode:'channel',color:'#f6f7f9',mainPx:120,depth:.02,noShadow:true})
 g.label(-.3,.1,2.06,5.4,1.15,'인천대학교',{mode:'channel',color:'#f7f7f4',mainPx:210,weight:800,depth:.14});g.register('인천대학교 남서 모서리 교명석',2.6,7)
})
// 스낵바. 공식 15호관 사진 오른쪽의 간이 건물: 황토색 벽, 연한 처마, 동쪽 창구 둘, 북쪽 살창. 높이와 뒷면은 추정
designs[14]=k=>{
 k.mass(k.p,0,3,{all:null},{autoRoof:false,cope:null,roof:0xe3e0d6});const wall=plain(0xb5714f,.95,0)
 const H=[[],[[-2.2,-.2,1.1,2.1,[]],[.5,1.6,1.1,2.1,[]]],[[-.6,.5,1,2.1,[]]],[]]
 k.p.forEach((_,j)=>{const e=k.edge(j),f=real.frame(e,k.y0),L=e.L/2;real.wall(f,-L,L,-.6,3,H[j],{skin:wall,inset:.18,depth:.22});real.bar(f,0,.03,-.5,e.L,1.4,.06,0xb39a92);real.bar(f,0,.35,3,e.L+1.2,.16,1,0xd6cda6)
  if(j===1)real.bar(f,-.6,.25,1.02,4.4,.07,.5,0xd9d3c4)
  if(j===2){for(const x of [-.62,-.05,.52])real.bar(f,x,.05,.95,.1,1.2,.08,0xe9e2cc);for(const y of [.95,2.08])real.bar(f,-.05,.05,y,1.24,.1,.08,0xe9e2cc)}})
 k.door(3,0,0,{w:1,canopy:0})
}
// 테니스장 관리동: 파란 맞배에 가까운 낮은 지붕. 높이 3.8m·1층은 대장, 위치와 지붕색은 항공사진, 벽과 창은 추정
designs[48]=k=>{
 k.mass(k.p,0,3.1,{all:null},{autoRoof:false,cope:null,roof:0x2f6fbd});const wall=plain(0xe4e4df,.9,0),y=k.y0+3.1
 k.p.forEach((_,j)=>{const e=k.edge(j),f=real.frame(e,k.y0),L=e.L/2,n=e.L>9?5:1,holes=Array.from({length:n},(_,i)=>{const s=-L+e.L*(i+.5)/n;return [s-.7,s+.7,1,2.3,[1.7]]});cutWall(f,[[-L,-.8],[L,-.8],[L,3.1],[-L,3.1]],holes,wall,{depth:.25,floors:[k.y0]})})
 const [A,B,C,E]=k.p,m=(a,b)=>[(a[0]+b[0])/2,y+.7,(a[1]+b[1])/2],o=([x,z])=>{const cx=(A[0]+C[0])/2,cz=(A[1]+C[1])/2,d=Math.hypot(x-cx,z-cz);return [x+(x-cx)/d*.5,y-.05,z+(z-cz)/d*.5]},r1=m(A,B),r2=m(C,E)
 sheet(k,[[o(A),r1,r2,o(E)],[r1,o(B),o(C),r2]].map(q=>q.map(([x,h,z])=>[x,h-k.y0,z])),both(0x2f6fbd));sheet(k,[[o(A),o(B),r1],[o(C),o(E),r2]].map(q=>q.map(([x,h,z])=>[x,h-k.y0,z])),both(0xe4e4df))
 k.door(3,2,0,{w:1.6,canopy:0})
}
// 26 온실: 한쪽으로 기운 유리 지붕
designs[35]=k=>{k.mass(k.p,0,[4,4,6.6,6.6],'clear/tile',{roof:0xc4d0cd});k.door(0,0,0,{w:1.8,h:2.2,canopy:0})}
// 나무와 조경에 가려 확인하지 못한 단층 시설. 위성영상의 크기만 따랐다.
designs[36]=designs[37]=k=>{k.mass(k.p,0,3.6,'redpanel/shop/3.6',{eave:.5});k.door(1,0,0,{w:2,canopy:1})}
designs[38]=designs[39]=k=>{k.mass(k.p,0,3.4,'cream/sparse/3.4');k.door(0,0,0,{w:1.6,canopy:0,path:2})}
// 컨테이너 상점가
// 벽과 지붕 색은 네이버 항공사진과 카카오 2026-08에서 동마다 확인했다
;['cblue','cyellow','cyellow','cwhite','cyellow','cblue'].forEach((c,i)=>designs[40+i]=k=>{const top={cblue:0x5d82ad,cyellow:0xdcc777,cwhite:0xc3ccce}[c];k.mass(k.p,0,2.75,(c==='cblue'?'navy':c)+'/shop/2.75',{cope:top,roof:top});k.door(1,0,0,{w:1.8,h:2.1,canopy:.9,path:2})
 // 2026-04 네이버 사진: 상자 벽은 대부분 골판이고 개구부는 몇 칸뿐이다. 남색 동은 지붕보다 벽이 훨씬 짙다
 const wall={cblue:0x26365f,cyellow:0xd0a850,cwhite:0xc9cccb}[c],rib={cblue:0x1e2c50,cyellow:0xb8913f,cwhite:0xb3b7b7}[c]
 k.p.forEach((_,j)=>{if(j===1)return
  const L=k.edge(j).L,parts=L>9?[[-L/2,-L/2+2.4],[-L/2+5,-L/2+8],[L/2-3.4,L/2]]:[[-L/2,L/2]]
  for(const [a,b] of parts){k.box(j,(a+b)/2,.05,.08,b-a,2.6,.06,wall)
   for(let s=a+.3;s<b-.15;s+=.6)k.box(j,s,.1,.12,.16,2.5,.05,rib)}})
 // 북쪽 끝 분식점 간판
 if(i===2)k.sign(1,.75,.18,2.3,'봉구스 밥버거',.42,'#f4f1e6')})
}

// 본부 정면 석재 마당에서 시작한다. 건물 설계와 별개로 걷기 위치만 조정한다.
land.extra.push(()=>{
 const hq=targets.find(b=>b.hq)
 hq.entry=hq.at(0,9)
 // 공동실험실습관 앞 주차 통로의 횡단부와 중앙 유도봉(로드뷰 4·23)
 const aisle=gateFrame(51.5,265,-.656)
 for(const v of [5,7,9,11,13]){
  const [x,z]=aisle.at(0,v),y=level(x,z)+.09
  part(x,y,z,.11,.73,.11,0xe15b30,0,pole)
  part(x,y+.55,z,.114,.09,.114,0xf4eee3,0,pole)
 }
})

// 제3기숙사 앞. 146번 회차로를 비우고 양쪽에 직각 주차면을 둔다.
// 로드뷰 25의 청색 장애인 구획과 빗금 통로. 칸 수와 간격은 추정이다.
land.extra.push(()=>{
 const c=surface(1344,960)
 c.scale(24,24);c.translate(12,14)
 c.fillStyle='#67696b';c.fillRect(-12,-14,56,40)
 c.strokeStyle='#f4f3e9';c.lineWidth=.1
 for(const v of [-8,3,8.3,19.5]){
  for(let i=0;i<10;i++){
   const u=3.25+i*2.6
   if(v===-8&&i<4)continue
   c.strokeRect(u,v,2.6,5)
  }
 }
 for(const u of [3.25,8.45]){
  c.fillStyle='#396c8c';c.fillRect(u,-8,3.6,5);c.strokeRect(u,-8,3.6,5)
  c.fillStyle='#fff';c.font='2.2px sans-serif';c.textAlign='center';c.fillText('♿︎',u+1.8,-4.8)
  c.strokeRect(u+3.6,-8,1.6,5)
  for(let v=-8;v<-3.6;v+=.65){c.beginPath();c.moveTo(u+3.6,v);c.lineTo(u+5.2,v+.55);c.stroke()}
 }
 const map=texture(c);map.flipY=false
 const mat=new T.MeshStandardMaterial({map,roughness:.95,side:T.DoubleSide})
 model.add(drape(D.areas[11][1],.079,3,mat,(x,z)=>{
  const a=x+213.4,b=z-212.2
  return [(.594*a-.805*b+12)/56,(.805*a+.594*b+14)/40]
 }))
})

// 패키지 생성 시 위성 보정 구역을 끝으로 재배치하므로 기존 번호를 보존하기 위해 실행 시 추가한다.
const inuEastLot=[[278.21,16.07],[302.02,33.3],[288.54,51.93],[264.73,34.7]]
D.areas.push(['parking',inuEastLot,''])
// 동측 소형 주차장. 항공사진 중앙의 맞댄 두 줄과 그 주위를 도는 통로.
land.extra.push(()=>{
 const c=surface(768,576)
 c.scale(24,24);c.translate(4,3.5)
 c.fillStyle='#616364';c.fillRect(-4,-3.5,32,24)
 c.strokeStyle='#efeee7';c.lineWidth=.11
 for(let i=0;i<6;i++)for(const v of [3.5,8.5])c.strokeRect(4.1+2.55*i,v,2.55,5)
 const map=texture(c);map.flipY=false
 const mat=new T.MeshStandardMaterial({map,roughness:.95,side:T.DoubleSide})
 model.add(drape(inuEastLot,.079,3,mat,(x,z)=>{
  const a=x-278.8,b=z-20.2
  return [(.81*a+.586*b+4)/32,(-.586*a+.81*b+3.5)/24]
 }))
})

// 북문 지하 진입로는 낮은 수관이 차로에 걸리지 않도록 양쪽 여유 폭을 둔다.
land.paved.push((x,z)=>{
 const a=x-36.3,b=z+263.6,u=.805*a+.593*b
 return u>-6&&u<42&&Math.abs(.593*a-.805*b)<6
})

// 송도캠퍼스 주차장. 좌표 u는 통로의 가로, v는 진입 방향이다.
// 주차 열과 통로는 사진에 맞추고 차량으로 가린 칸의 폭과 개수는 추정했다.
{
 const eastPoint=(u,v)=>[154+.8*v-.6*u,-315+.6*v+.8*u]
 D.areas.push(['parking',[eastPoint(-8.5,0),eastPoint(-8.5,18.6),eastPoint(3.1,18.6),eastPoint(3.1,0)],''])
 // 자연과학대(19) 남서쪽 12면 후면 주차장 구역(평탄화 및 자동 옹벽 간섭 방지용, 기존 29번 이후 끝에 추가)
 {
  const p12=D.buildings[19][2][12],p13=D.buildings[19][2][13],L=Math.hypot(p13[0]-p12[0],p13[1]-p12[1])
  const ux=(p13[0]-p12[0])/L,uz=(p13[1]-p12[1])/L,nx=-uz,nz=ux,mx=(p12[0]+p13[0])/2,mz=(p12[1]+p13[1])/2
  const pt=(s,o)=>[mx+ux*s+nx*o,mz+uz*s+nz*o]
  D.areas.push(['parking',[pt(-31.8,11.0),pt(-12.2,11.0),pt(-12.2,37.0),pt(-31.8,37.0)],''])
 }
 function lot(id,x,z,s,c,rows){
  const poly=D.areas[id][1]
  const local=(a,b)=>[(a-x)*c-(b-z)*s,(a-x)*s+(b-z)*c]
  const p=poly.map(q=>local(...q)),lo=i=>Math.floor(Math.min(...p.map(q=>q[i])))-1
  const u0=lo(0),v0=lo(1),w=Math.ceil(Math.max(...p.map(q=>q[0])))-u0+1,h=Math.ceil(Math.max(...p.map(q=>q[1])))-v0+1
  const g=surface(w*16,h*16)
  g.scale(16,16);g.translate(-u0,-v0)
  g.fillStyle='#64666a';g.fillRect(u0,v0,w,h)
  g.lineWidth=.11;g.strokeStyle='#f0efe6'
  for(const [u,v,n,depth=5,pitch=2.55] of rows){
   g.beginPath()
   g.moveTo(u,v);g.lineTo(u,v+n*pitch)
   for(let j=0;j<=n;j++){g.moveTo(u,v+j*pitch);g.lineTo(u+depth,v+j*pitch)}
   g.stroke()
  }
  const map=texture(g);map.flipY=false
  const mat=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.95})
  model.add(drape(poly,.081,2,mat,(a,b)=>{const [u,v]=local(a,b);return [(u-u0)/w,(v-v0)/h]}))
 }
 land.extra.push(()=>{
  // 서문 양편. 주차 열 끝은 회차할 수 있도록 비운다.
  lot(18,-277.6,-10.3,.6,-.8,[[8.5,7,14,-5],[8.6,7,14],[25,9,13,-5],[25.1,9,13],[41.5,11,12,-5],[41.6,11,12],[58,13,11,-5],[58.1,13,11]])
  lot(12,-298,3.9,-.6,.8,[[8.6,6,20,-5],[8.7,6,20],[24.6,6,19,-5]])
  // 북문 버스 주차장(25·59), 복지회관 분리대 옆 주차 열(20·37), 제1기숙사(28)
  lot(14,-41,-313,-.8,-.6,[[14,-43,7,-3.5,12.2],[.5,-18,5,3.4,12.2]])
  lot(15,-99,127.5,.8,.6,[[-9,1,8,4.9]])
  lot(16,-151.4,130.6,.8,.6,[[8.2,12,10,-5]])
  // 동문 옆 교수회관 북측의 짧은 주차 열(항공사진, 보이는 구획 수 기준 추정).
  lot(29,154,-315,.8,-.6,[[8.4,.3,7,-5.2,2.6]])
  // 제3기숙사 주차장 끝 열의 바퀴 멈춤턱(로드뷰 45·46).
  const rear=gateFrame(-213.4,212.2,.935)
  for(let j=0;j<10;j++)for(const s of [-.68,.68]){
   const u=4.55+2.6*j+s
   rear.put(u,23.6,.08,.5,.13,.16,0x393936)
   rear.put(u,23.6,.21,.22,.012,.165,0xddaa3b)
  }
  // 그물 기둥이 차로 중심에 오지 않도록 출입구 양옆으로 분리한다(로드뷰 14).
  const net=D.areas[18][1]
  golfNet([net[0],[-281,-12.7],[-274.3,-7.9],net[3],net[4]])
  const gate=gateFrame(-277.6,-10.3,2.498)
  for(const side of [-1,1])for(let i=0;i<5;i++){
   gate.put(side*2.55,1+i*1.45,0,.11,.78,.11,0xd7502a,pole)
   gate.put(side*2.55,1+i*1.45,.57,.12,.09,.12,0xf0ede2,pole)
  }
 })
}

land.paved.push((x,z)=>Math.hypot(x+14.8,z+296.5)<8)

// 카카오 로드뷰(2026.08)의 캠퍼스 쪽 쉘터만 배치한다.
// 인도 경계에서 촬영 방향을 교차해 위치를 추정했다. 정문은 벤치 네 개가 있는 두 칸 구조다.
land.extra.push(()=>{
 for(const [x,z,r,bays] of [
  [259.2,-292.3,2.49,2], // 아카데미로 정문, 3·40
  [104.7,359,.92,1], // 남1문 남서쪽, 5·33
  [223.5,198.5,.935,1], // 공과대학 쪽, 8
  [374.8,-6.2,.935,1] // 자연과학대학 쪽, 6
 ]){
  const f=gateFrame(x,z,r),w=4.35*bays
  land.paved.push((a,b)=>Math.hypot(a-x,b-z)<w*.5+1)
  f.put(0,0,0,w+2,.16,3.4,0xab7962)
  f.put(0,1.57,.16,w+2,.03,.22,0xbeb8ae)
  f.put(0,1.08,.16,w+.4,.02,.3,0xd9ad40)
  for(let i=0;i<bays;i++){
   const u=(i-(bays-1)/2)*4.35
   f.put(u,-.12,2.62,4.32,.12,2.05,0x343a39)
   f.put(u,.87,2.43,4.31,.24,.1,0x232825)
   f.put(u,-.89,.36,3.85,2.1,.045,0x8eaaa8,glassBox)
   for(const a of [-1.92,0,1.92])f.put(u+a,-.88,.12,.09,2.53,.09,0x303634)
   for(const a of [-1,1]){
    f.put(u+a,-.32,.6,1.52,.08,.42,0x897969)
    for(const j of [-.62,.62])f.put(u+a+j,-.32,.15,.06,.45,.35,0x353937)
   }
   f.put(u-.96,-.82,1.38,1.32,.68,.05,0xe1e1d8)
   f.label(u+1.42,.94,2.54,.76,.17,'BUS',{color:'#eeeeeb',mainPx:95})
  }
  for(const a of [-1,1])f.put(a*(w/2-.25),-.08,.4,.045,2.12,1.6,0x91aeac,glassBox)
 }
})

// 계단과 경사로의 실제 상면을 걷기 높이에도 반영한다.
// 각 구간의 시작점에서 끝점으로 잰 거리와 횡방향 거리를 미터로 돌려준다.
{
 function walkway(a,b,width,heightAt){
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length
  const point=(t,u,h)=>[a[0]+dx*t-dz*u,h,a[1]+dz*t+dx*u]
  const local=(x,z)=>[(x-a[0])*dx+(z-a[1])*dz,(z-a[1])*dx-(x-a[0])*dz]
  platforms.push((x,z)=>{
   const [t,u]=local(x,z)
   if(t>=0&&t<=length&&Math.abs(u)<=width/2)return heightAt(t/length)
  })
  land.paved.push((x,z)=>{const [t,u]=local(x,z);return t>=-1&&t<=length+1&&Math.abs(u)<=width/2+1})
  function rail(u){
   const n=Math.ceil(length/1.45)
   for(let i=0;i<=n;i++){
    const t=length*i/n,h=heightAt(i/n)
    beam(point(t,u,h-.12),point(t,u,h+.92),.048,0x81898c)
   }
   for(const h of [.58,.92])beam(point(0,u,heightAt(0)+h),point(length,u,heightAt(1)+h),.055,0xaab0b1)
  }
  return {point,rail,length,r:-Math.atan2(dz,dx)}
 }
 function flight(a,b,w,count,top){
  const y=level(...a)+.085,rise=(top-y)/count
  const {point,rail,length,r}=walkway(a,b,w,t=>y+Math.min(count,1+Math.floor(t*count))*rise)
  for(let i=0;i<count;i++){
   const [x,,z]=point((i+.5)*length/count,0,0),h=y+(i+1)*rise
   part(x,h-rise-.1,z,length/count+.012,rise+.1,w,i%2?0xb2b4af:0xbcbdb8,r)
   const [u,,v]=point((i+.06)*length/count,0,0)
   part(u,h,v,.04,.008,w,0xdad9ce,r)
  }
  for(const s of [-1,1]){
   rail(s*(w/2-.08))
   beam(point(0,s*(w/2-.16),y-.25),point(length,s*(w/2-.16),top-.25),.36,0x898e8d,.19)
  }
 }
 land.extra.push(()=>{
  // 본부의 양쪽 석재 벽을 따라 오르는 경사로. 상부 접속부와 길이는 추정.
  const e=targets.find(t=>t.hq),at=(u,v)=>e.at(u+.6,v-3.4)
  for(const s of [-1,1]){
   const a=at(35.4*s,4.65),b=at(19.45*s,4.65),h=e.baseY+1.35
   const start=level(...a)+.1
   const {point,rail,length}=walkway(a,b,1.7,t=>lerp(start,h,t))
   beam(point(0,0,start-.1),point(length,0,h-.1),.2,0xc0bdb6,1.7)
   for(const u of [-.79,.79]){
    rail(u)
    beam(point(0,u,start-.27),point(length,u,h-.27),.62,0xb3b1ac,.14)
   }
   const from=at(18.6*s,5.5),to=at(18.6*s,.15)
   const deck=walkway(from,to,1.72,()=>h)
   const [x,,z]=deck.point(deck.length/2,0,0)
   part(x,e.baseY,z,deck.length,h-e.baseY,1.72,0xbebdb8,deck.r)
   deck.rail(-s*.78)
  }
  // 보행로가 실측 높이로 낮아져 단수를 줄였다. 27호관 쪽은 남동 모서리 아래의 큰 계단이다.
  const top=land.deckY,under=v=>{const [o,a,c]=[D.buildings[23][2][5],D.buildings[23][2][4],D.buildings[23][2][0]],L=Math.hypot(a[0]-o[0],a[1]-o[1]),x=(a[0]-o[0])/L,z=(a[1]-o[1])/L,g=(c[0]-o[0])*-z+(c[1]-o[1])*x>0?1:-1;return [o[0]+65*x-v*z*g,o[1]+65*z+v*x*g]}
  flight(under(-2.6),under(8.6),7,37,top)
  flight([3.3,303.3],[-5.9,315.2],2.2,37,top)
  for(const [a,b,w] of [[[-5.9,315.2],[-7.1,316.75],2.2]]){
   const deck=walkway(a,b,w,()=>top),[x,,z]=deck.point(deck.length/2,0,0)
   part(x,top-.3,z,deck.length,.27,w,0xbab9b2,deck.r)
   for(const u of [w/2-.2,-w/2+.2]){
    const [ax,,az]=deck.point(deck.length-.45,u,0)
    part(ax,level(ax,az)-.1,az,.28,top-.3-level(ax,az),.28,0xacafaf,deck.r)
   }
  }
  // 동편 OSM 상행 계단. 남쪽 테라스 높이를 참조했고 단수는 추정이다.
  const up=level(-21,73.6)+4.94
  flight([-7.3,66.1],[-18,71.9],2.4,29,up)
  const landing=walkway([-18,71.9],[-19.7,72.83],2.4,()=>up)
  const [x,,z]=landing.point(landing.length/2,0,0)
  part(x,up-.25,z,landing.length,.25,2.4,0xb7b8b4,landing.r)
  for(const u of [-.94,.94]){
   const [a,,b]=landing.point(1.42,u,0)
   part(a,level(a,b),b,.22,up-.25-level(a,b),.22,0x929999)
  }
 })
}

// ───── 지형지물·세부디테일(2026-12-28) ─────
// 전역 항공사진(Esri World Imagery), 브이월드 3D, OSM 면 자료를 겹쳐 만들었다. 배치는 자리마다 정해진 값으로 흔들어 다른 난수 순서를 건드리지 않는다.
{
 const chance=(x,z,k=0)=>{const v=Math.sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return v-Math.floor(v)}
 const road=i=>D.roads[i][1]
 // 이 파일은 world.js보다 먼저 실행되므로 바로 쓰는 계산은 따로 둔다.
 const foot=(x,z,a,b,c,d)=>{const L=(c-a)**2+(d-b)**2,t=L?Math.min(1,Math.max(0,((x-a)*(c-a)+(z-b)*(d-b))/L)):0;return [a+(c-a)*t,b+(d-b)*t]}
 // OSM에서 면(area=yes)인 보행 광장이 윤곽선 길로 들어와 있다. 면을 포장으로 덮고 윤곽선은 숨긴다.
 const front12=(u,v)=>[20+u*.6017-v*.799,-9.9-u*.799-v*.6017]
 const yard7=(u,v)=>[115.2+u*.7964-v*.6039,9.3+u*.6039+v*.7964]
 const northPlaza=road(264).concat([[51,-456.2],[28,-472.4],[17.6,-471.9],[1.4,-453.4]])
 const disc0=(x,z,r)=>Array.from({length:28},(_,i)=>[x+Math.cos(i/14*Math.PI)*r,z+Math.sin(i/14*Math.PI)*r])
 const boulevardGrey=road(286).concat(road(287)),boulevardBrick=road(290).concat(road(291))
 const paving=[
  [northPlaza,'granite'],[road(267).concat([[111.6,-408.6]]),'brick'],[road(270),'granite'],[road(269),'brick'],
  [road(271),'brick'],[[[29.3,-291.6],[37.5,-285.6],[39.9,-283.8],[33.4,-275],[23.5,-283.7]],'brick'],[road(274),'brick'],[road(275),'granite'],[road(276),'granite'],[road(277),'brick'],[road(278),'granite'],
  [road(279),'brick'],[road(280),'granite'],[road(281),'brick'],[road(282),'brick'],[road(284),'granite'],[road(264).slice(8,18).concat([[62,-334],[44,-345],[34,-360],[36,-388]]),'granite'],[road(296),'brick'],
  [[[116.8,-188.4],[126.3,-199.5],[143.7,-186.8],[143,-182.4],[152,-182.1],[160.3,-174.2],[150,-161.6],[136,-152]],'brick'],
  [boulevardGrey,'granite'],[boulevardBrick,'brick'],[road(255),'brick'],[[[261.3,12],[259,19.9],[264.4,23.6],[255.8,36.1],[257.3,37.3],[259.1,38.6],[267.7,26],[269.9,27.7],[274.4,21.6]],'brick'],
  // 12호관 앞 벽돌 보도(항공사진과 브이월드 상공)
  [[[-14,.1],[-12.2,-2.6],[0,-2.6],[.2,-.1],[34.9,-.1],[35,4.9],[45.7,4.9],[45.7,-9.5],[79.5,-9.5],[79.5,-14.7],[-16,-14.7]].map(q=>front12(...q)),'brick'],
  [[[-17.8,.3],[-12.2,.3],[-12.2,9.7],[-17.8,9.7]].map(q=>front12(...q)),'granite'],
  // 13호관 입구와 1층 개방부 바닥
  [[[9.9,-1],[82.4,-1],[82.4,4],[24.3,4],[24.3,6],[9.9,6]].map(([u,v])=>[80.7+u*.6039-v*.7971,-91.4-u*.7971-v*.6039]),'granite'],
  // 7호관 안뜰과 필로티 아래 벽돌 바닥
  [[[-7,0],[11.4,0],[11.4,20.9],[53.7,20.9],[53.7,40.7],[11.4,40.7],[11.4,61.6],[-7,61.6]].map(q=>yard7(...q)),'brick']
 ]
 // 14호관 남동쪽 앞마당: 벽돌 광장 세 조각과 그 사이를 지나는 넓은 석재 길(네이버 항공사진, 작업 inu-d07d91afb06c908a0ca8)
 const yard14=[
  [[[25.6,-116.9],[28,-120],[31.3,-125],[35.7,-124.1],[45.8,-115.4],[51.7,-110.5],[42.1,-96.8],[34.8,-97],[32.7,-100],[23.3,-107.1],[21.3,-108.6]],'brick'],
  [[[47.3,-118],[55.3,-128.7],[47.9,-135.8],[52.6,-142.4],[57.4,-146.5],[61.5,-146.5],[63.9,-140.6],[71,-136.7],[58.5,-120.1],[52.9,-113]],'brick'],
  [[[55,-106.2],[59.1,-104.4],[52.9,-95.5],[48.2,-89.6],[44.9,-92.8]],'brick'],
  [[[45.8,-115.4],[47.3,-118],[52.9,-113],[51.7,-110.5]],'granite'],
  [[[80,-149.5],[84,-146.5],[71,-128.6],[55,-106.2],[44.9,-92.8],[19,-58.6],[15,-61.4],[34.8,-88.5],[42.1,-96.8],[51.7,-110.5],[52.9,-113],[58.5,-120.1],[71,-136.7]],'granite']
 ]
 paving.push(...yard14)
 // 길 실측 때 더한 벽돌·석재 면(네이버 항공사진 2026-12-30)
 paving.push([[[269.4,-290.9],[287.8,-275.1],[269.9,-256.7],[254.1,-270.7]],"granite"],[[[-233.4,-53.1],[-226.4,-56.6],[-173.7,-14.4],[-179.0,-9.1]],"brick"],[[[105.6,278.8],[111.8,274.1],[122.3,283.2],[116.5,292.0]],"brick"],[[[238.0,-158.6],[256.5,-176.2],[264.4,-178.8],[274.0,-170.0],[272.3,-163.0],[263.5,-171.8],[253.8,-171.8],[243.3,-156.0],[242.4,-146.3],[232.7,-151.6]],"brick"])
 // 16호관과 복지회관 사이: 벽돌 바닥과 그 옆을 지나는 석재 길(네이버 항공사진, 작업 inu-b1fd70cd0d612dbf934d)
 paving.push([[[-52.3,-6.4],[-41,-16],[-36,-9],[-30.9,-1.4],[-34,3.7],[-82,75.4],[-85,75.5],[-99.6,57.4]],'brick'],[[[15,-61.4],[19,-58.6],[-30.4,6.1],[-78.6,77.7],[-82,75.4],[-34,3.7]],'granite'])
 // 전수 검수 때 더한 면(네이버 항공사진 10m 눈금, 카카오 2026.08·네이버 2026.04·2024.12와 공식 사진 대조)
 const full={
  dorm:[[-247,36],[-228,51],[-219.5,59],[-222,66],[-243,94],[-258,113],[-252,119],[-205,155.5],[-190,167.5],[-199,177.5],[-214,166],[-266,127],[-272,132],[-278,125.5],[-253,96],[-264,86.5],[-268.5,81.5],[-271.3,75.5],[-272,72],[-271.5,65.5],[-252,38.5]],
  dormSouth:[[-297.5,157],[-289,167.6],[-232.6,210.4],[-238,218.5],[-304,168.5]],
  hatch16:[[-92.5,48],[-79.5,57.5],[-89,73.5],[-99,60.5]]
 }
 paving.push([full.dorm,'granite'],[full.dormSouth,'granite'],
  [[[-221.5,107.6],[-209,114],[-198,122.5],[-189,133],[-180,119.8],[-172,107.6],[-177,99],[-190,88.5],[-198,84.5],[-203,86.5]],'brick'],
  // 도서관과 7호관 앞
  [[[115.7,-40.7],[131.1,-28.9],[156.7,-62.2],[168.5,-52],[130.5,-1.2],[122,12],[115.5,9.2],[103.2,25.8],[90.6,42.3],[78,58.2],[70.8,54],[54,36],[60,28],[70,13.3],[88,-7],[97.8,-20]],'brick'],
  [[[129.2,4],[124,12],[160,39.5],[165.5,33]],'granite'],
  // 14호관과 13호관 사이 뜰
  [[[80,-189],[93,-206],[98.5,-206],[105.5,-197],[102.5,-193],[95,-190],[88,-188.5],[81,-177.5],[75,-168.5],[68,-160],[61,-166],[72.5,-170],[77,-175.5],[80,-183]],'brick'],
  [[[74.5,-169],[87.3,-158.7],[84.5,-155.2],[70,-165.5]],'brick'],[[[66,-158.5],[69,-160.5],[82,-150.5],[80,-148]],'brick'],
  [[[66.3,-157],[69.5,-159],[59.5,-144.5],[56,-146.4],[53.5,-149]],'brick'],
  // 15호관 앞 정원
  [[[-1,-75],[9,-68],[13.5,-61.5],[6,-52.5],[2,-55],[-5,-60],[-7.5,-65]],'brick'],[[[9.4,-78.4],[10.8,-80.4],[24.6,-70.8],[23,-69]],'brick'],[[[15.2,-84.8],[16.8,-87],[27.4,-79.2],[26,-77]],'brick'],
  // 8호관 서쪽 광장과 도로 쪽 앞마당
  [[[-11,81],[3,92.5],[20,109.5],[15,115],[4.5,130.6],[14.5,138.6],[-2,161],[-13.5,154.2],[-23.3,166.4],[-54,142],[-47,134],[-36,115.5],[-25,99]],'brick'],
  [[[107.6,148.1],[108.2,148.5],[99.7,158.8],[104,164.5],[110.3,169.2],[107.2,173.4],[99,170],[98,174.2],[82.3,195.6],[83.4,199],[86.6,200.9],[83.2,205],[76.5,199.8],[74,203],[67,203.5],[62,210.3],[60.1,210.1],[77.8,187.2],[79.3,187.6],[91,172],[90.1,171.1]],'brick',undefined,.8],
  [[[-60,140.5],[-54,142],[-24.5,165.5],[-27.5,170.5],[-62,144.5]],'granite'],[[[-62,147],[-29,171.5],[-33,178],[-41,172],[-50,167.5],[-58,159],[-62,152]],'brick'],
  // 게스트하우스 앞, 농구장 옆, 상점가 마당
  [[[-22.5,210.5],[-13.4,213.8],[-21.4,225],[-23.6,228.2],[-28,227.5],[-27.5,218]],'brick'],
  [[[-116.4,-9.8],[-114,-8.2],[-130.8,16.2],[-122,22.6],[-123.4,25],[-141.5,12.4],[-139.8,10.4],[-133.4,14.6]],'brick'],
  [[[-114.6,-9.4],[-104,-4],[-105.2,-1.6],[-115.8,-6.6]],'brick'],
  [disc0(-149.3,37.7,7.6),'brick'],[[[-153.5,44],[-146,45],[-152,54],[-157,52],[-163,44.5],[-162,42]],'brick'],
  [[[170,120],[173,117.5],[183,125.5],[196,132.5],[206,130],[209,134],[216.5,133.5],[220,139.5],[217.5,150],[215,156],[211,160.5],[206,149],[197,143.5],[188,137],[184.5,139],[179,126.5]],'granite'])
 // 길을 양방향으로 돌며 찾은 빠진 바닥(네이버 항공사진 단면)
 paving.push(
  [[[187.4,-286.2],[190.8,-283.6],[188.6,-280.2],[187.6,-278.6],[183.6,-281],[184.5,-281.7]],'brick'],
  // 자연대와 7호관 사이 벽돌 마당, 그 옆 화강석 띠와 옥외 계단 자리
  [[[170.2,-69.7],[178,-62.5],[172,-53.6],[166.6,-55.2],[161.4,-58]],'brick'],[[[164.9,-73.3],[167,-71.9],[158.4,-59.6],[155.8,-61.6]],'brick'],[[[167,-71.9],[170.2,-69.7],[161.4,-58],[158.4,-59.6]],'granite'],[[[176.8,-59.2],[189.5,-53.1],[184.3,-47],[172,-53.6]],'granite'],
  // 29호관 남서쪽 데크 아래에서 퍼지는 붉은 흙빛 마당
  [[[-6.5,323.8],[-5,326.5],[-8,341],[-13.8,343.4],[-20,341.5],[-25,338.4],[-14.5,331.5]],'brick'])
 // 본부 뒤뜰은 앞서 만든 전용 포장이 있으므로 그 위에 겹치는 면은 뺀다.
 const built=[275,276,277,279,280,281,282,296].map(road)
 const faces=paving.filter(([p])=>!built.includes(p))
 const near=(p,x,z)=>inside(p,x,z)||p.some((a,i)=>{const b=p[(i+1)%p.length],q=foot(x,z,...a,...b);return Math.hypot(x-q[0],z-q[1])<1.1})
 for(const r of D.roads){
  const [w,p]=r
  if(w>=4||r[2]?.kind==='underground')continue
  const pts=p.flatMap((a,i)=>i?[a,[(a[0]+p[i-1][0])/2,(a[1]+p[i-1][1])/2]]:[a])
  if(paving.some(([f])=>pts.every(q=>near(f,...q))))r[2]={...r[2],kind:'underground'}
 }
 // 공연장 앞 원형 바닥은 모든 사진에서 물이 없는 돌바닥이다.
 D.areas[7][0]='plaza'
 land.dirt[0]=0xdca680
 const pave=(x,z)=>faces.some(f=>{const b=f[2]||=[0,1].flatMap(k=>[Math.min(...f[0].map(q=>q[k])),Math.max(...f[0].map(q=>q[k]))]);return x>=b[0]&&x<=b[1]&&z>=b[2]&&z<=b[3]&&inside(f[0],x,z)})
 land.paved.push(pave)

 // 관람석 뒤 벽돌 보도(항공사진)
 const behind=[[-54,59.5],[49,59.5],[49,72],[40,72],[36,70],[-46,70],[-54,73]].map(([u,v])=>[-109+.6*u+.8*v,-224-.8*u+.6*v])
 faces.push([behind,'brick'])
 const skins={}
 function slab(kind){
  if(skins[kind])return skins[kind]
  const c=surface(512),brick=kind==='brick',w=brick?32:kind==='wood'?256:64,h=brick||kind==='wood'?16:32
  for(let j=0;j<512/h;j++)for(let i=-1;i<512/w;i++){
   const v=chance(i<0?512/w-1:i,j,brick?1:2),l=brick?[46+v*8,34]:kind==='wood'?[36+v*9,34]:[72+v*9,6]
   c.fillStyle=`hsl(${brick?12:kind==='wood'?28:48} ${l[1]}% ${l[0]}%)`
   c.fillRect(i*w+(j%2)*w/2,j*h,w,h)
   c.strokeStyle=brick?'rgba(80,38,28,.35)':'rgba(70,70,66,.32)';c.lineWidth=1.6;c.strokeRect(i*w+(j%2)*w/2,j*h,w,h)
  }
  return skins[kind]=new T.MeshStandardMaterial({map:texture(c),roughness:.95,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
 }
 const flat=(color,rough=.95)=>new T.MeshStandardMaterial({color,roughness:rough,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3})
 const disc=(x,z,r,n=40)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*Math.PI*2)*r,z+Math.sin(i/n*Math.PI*2)*r])
 const arc=(x,z,r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=lerp(a,b,i/n)*Math.PI/180;return [x+Math.cos(t)*r,z+Math.sin(t)*r]})
 // 땅을 따라가는 낮은 턱
 function curb(pts,w,h,color,step=1.4,skip){
  for(let i=1;i<pts.length;i++){
   const [a,b]=pts[i-1],[c,d]=pts[i],L=Math.hypot(c-a,d-b),n=Math.max(1,Math.ceil(L/step))
   for(let k=0;k<n;k++){
    const x=lerp(a,c,(k+.5)/n),z=lerp(b,d,(k+.5)/n)
    if(skip?.(x,z))continue
    part(x,level(x,z)-.15,z,L/n+.04,h+.15,w,color,-Math.atan2(d-b,c-a))
   }
  }
 }

 // 1) 광장 포장
 land.extra.push(()=>{for(const [p,kind,,step=2.4] of faces)model.add(drape(p,step<1?.17:.1,step,slab(kind)))})

 // 1-2) 14호관 앞마당 시설. 자리는 항공사진, 높이와 의자·탁자 모양은 추정
 land.gateZones.push([41,-117.5,5])
 const yardMaples=[[15.2,-101.4],[10.5,-96.1],[4.6,-89.6],[-.8,-81.9]]
 land.extra.push(()=>{
  // 흑백 여덟 폭 파라솔과 둥근 탁자
  for(const [x,z] of [[34.2,-121.9],[38.7,-118.6],[42.7,-115.7]]){
   const y=level(x,z)+.1,v=[[],[]],R=1.85
   for(let i=0;i<8;i++){const p=j=>[x+Math.cos(j*Math.PI/4)*R,y+2.35,z+Math.sin(j*Math.PI/4)*R];v[i%2].push(x,y+2.95,z,...p(i+1),...p(i))}
   v.forEach((q,i)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(q,3));g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color:i?0x2f3436:0xf2f2ee,roughness:.8,side:T.DoubleSide}));m.castShadow=true;model.add(m)})
   part(x,y,z,.07,2.9,.07,0xd5d8d8,0,pole);part(x,y+.68,z,1.1,.06,1.1,0xdedbd2,0,pole);for(let i=0;i<4;i++){const a=i*Math.PI/2+.6;part(x+Math.cos(a)*1.05,y,z+Math.sin(a)*1.05,.42,.45,.42,0x9a7a58,-a)}
  }
  for(const [x,z] of [[31.9,-117.8],[35.1,-115.1],[38.1,-113]]){const y=level(x,z)+.1;part(x,y+.68,z,1.5,.07,.75,0x8d6d4c,.927);for(const q of [-1,1]){part(x+q*.68*.8,y+.38,z+q*.68*.6,1.5,.06,.3,0x8d6d4c,.927);part(x,y,z,.12,.68,1.2,0x5e6466,.927)}}
  // B동 모서리를 감는 붉은 곡선 의자
  {const p=[[28.6,-122.6],[29.6,-124.6],[31.4,-125.7],[33.2,-125.3],[34.8,-124.3]];for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[c,d]=p[i],x=(a+c)/2,z=(b+d)/2;part(x,level(x,z)+.08,z,Math.hypot(c-a,d-b)+.12,.45,.6,0xb23a2c,-Math.atan2(d-b,c-a))}}
  // 흰 자연석을 두른 화단과 가운데 작은 연못
  model.add(drape(arc(22.7,-100.2,1,0,342,19).map(([x,z])=>[22.7+(x-22.7)*1.5,-100.2+(z+100.2)*1.05]),.09,1,flat(0x3b5358,.25)))
  for(let i=0;i<34;i++){const a=i/34*Math.PI*2,r=3.35+.28*Math.sin(a*5+1),x=22.7+Math.cos(a)*r,z=-100+Math.sin(a)*r;part(x,level(x,z)-.05,z,.42+chance(x,z)*.25,.3+chance(x,z,1)*.14,.38,0xd9d5ca,a*2)}
  for(let i=0;i<9;i++){const a=i*.7,x=22.7+Math.cos(a)*2.4,z=-100+Math.sin(a)*2.2;bushes.push([x,z,.6,.7])}
  // 스낵바의 청록 차양과 파란 바닥
  {const y=level(31.3,-107.4);model.add(drape(disc(33.4,-104.6,2.6,20),.13,1.2,flat(0x2f6fc6,.9)));part(31.5,y+2.75,-107,4.4,.1,2.2,0x79b8a4,.927);for(const q of [-2,2])part(31.5+q*.6+.8,y,-107-q*.8+.6,.07,2.75,.07,0xcfd4d3,0,pole)}
 })
 // 1-2-2) 16호관 앞 정원 두 곳: 생울타리를 두른 팔각 화단 여섯 칸씩, 단풍 화단과 나무 화단. 울타리 높이는 추정
 const yardCones=[],yardTrees=[[-76.8,30.2],[-86.4,41.6]];yardMaples.push([-62,23.6],[-57.8,28.4])
 land.extra.push(()=>{
  const lawn=flat(0x6f9148)
  for(const p of [[[-68.9,20.6],[-62.8,17.5],[-52.8,26.2],[-57.6,32.9]],[[-82,28.5],[-76.8,25.9],[-71.5,32],[-89,46],[-91.6,40.7]]]){model.add(drape(p,.16,2,lawn));curb([...p,p[0]],.18,.2,0xb9b5aa,2)}
  // 조각상 둘레에 길쭉한 팔각 화단이 네 칸씩 놓인다(항공사진, 공식 사진)
  for(const [cx,cz,dv,L] of [[-48.1,9.6,6,5.3],[-73.5,44,7.5,6.2]])for(const a of [-1,1])for(const b of [-1,1]){
   const at=(v,n)=>[cx+.6*(a*dv+v)+.8*(b*4.1+n),cz-.8*(a*dv+v)+.6*(b*4.1+n)],oct=[[-L,-1.4],[-L+1.7,-3],[L-1.7,-3],[L,-1.4],[L,1.4],[L-1.7,3],[-L+1.7,3],[-L,1.4]].map(q=>at(...q))
   model.add(drape(oct,.15,2,lawn))
   const hedge=(p,w,h)=>p.forEach((a,n)=>{const b=p[(n+1)%p.length],x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;part(x,level(x,z)+.05,z,Math.hypot(b[0]-a[0],b[1]-a[1])+w*.5,h,w,n%2?0x3f6330:0x456a34,-Math.atan2(b[1]-a[1],b[0]-a[0]))})
   hedge(oct,.6,.62);for(const q of [-1,1])hedge(Array.from({length:8},(_,i)=>at(q*L*.4+Math.cos(i*Math.PI/4)*L*.3,Math.sin(i*Math.PI/4)*1.35)),.4,.4)
  }
 })
 // 1-2-2b) 16호관 정원의 청동 조각상과 원뿔 향나무, 14호관 앞 계단(공식 캠퍼스맵 사진). 자리는 사진 구도, 치수와 단수는 추정
 land.extra.push(()=>{
  {const x=-48,z=10.3,y=level(x,z)+.1,G=0x5f9c8c,limb=(a,b,w)=>beam([x+a[0],y+a[1],z+a[2]],[x+b[0],y+b[1],z+b[2]],w,G)
   part(x,y,z,1.1,.9,1.1,0xb9b6ad,.64);limb([.1,.9,0],[.32,1.6,.1],.17);limb([.32,1.6,.1],[.05,2.25,.05],.2);limb([-.5,1.05,-.2],[-.3,1.6,-.05],.15);limb([-.3,1.6,-.05],[.05,2.25,.05],.19);limb([.05,2.2,.05],[.5,2.95,.2],.36);limb([.5,2.9,.2],[-.25,3.3,-.35],.13);limb([.5,2.9,.2],[.55,2.2,.45],.13);part(x+.72,y+2.95,z+.28,.3,.34,.3,G,.4,pole);part(x-.3,y+3.25,z-.4,.42,.07,.42,G,.4,pole)}
  for(const [x,z] of [[-57.4,16.6],[-83.4,51]])yardCones.push([x,z,2.6+chance(x,z)*.7])
  // 벽돌 마당 사이 화강석 계단과 양쪽 낮은 벽
  const p=[48.75,-112.95],q=[50.1,-115.5],w=7.7,u=[.77,.64],L=Math.hypot(q[0]-p[0],q[1]-p[1]),d=[(q[0]-p[0])/L,(q[1]-p[1])/L],y0=level(...p),y1=level(...q),r=-Math.atan2(u[1],u[0]),n=4
  for(let i=0;i<n;i++){const t=(i+.5)/n,x=p[0]+d[0]*L*t,z=p[1]+d[1]*L*t,h=Math.max(level(x,z)+.13,y0+.12+(y1-y0)*(i+1)/n);part(x,y0-.4,z,w,h-y0+.4,L/n+.03,i%2?0xc9c4b8:0xd3cec2,r)}
  for(const e of [-1,1]){const x=(p[0]+q[0])/2+u[0]*e*(w/2+.2),z=(p[1]+q[1])/2+u[1]*e*(w/2+.2);part(x,y0-.4,z,.4,Math.max(y0,y1)-y0+1,L+1,0xc3b9a6,r);part(x,Math.max(y0,y1)+.6,z,.5,.09,L+1.1,0xd8d3c8,r)}
 })
 // 1-2-2c) 전수 검수에서 더한 화단, 바닥 무늬, 작은 시설. 턱과 시설 높이는 추정
 yardTrees.push([103,0],[97.5,8],[92.5,12.5],[106,-1.5],[86,22],[80.5,28.5],[89.5,20.5],[97.7,-195.5],[4,-68.2],[-1,-62.3],[6.5,-63.8],[-36,137],[-38,144.5],[-10,96],[-4,100.5],[-24.5,124.5],[-27.5,130],[-17,137.5],[-7.5,141.5],[2,113],[13,92],[24,90],[15,103])
 land.extra.push(()=>{
  const lawn=flat(0x6f9148),bed=p=>{model.add(drape(p,.16,2,lawn));curb([...p,p[0]],.18,.2,0xb9b5aa,2)}
  // 다각형 안에만 긋는 줄무늬: 방향 a(rad), 간격, 폭
  const hatch=(P,a,step,w,color)=>{
   const d=[Math.cos(a),Math.sin(a)],n=[-d[1],d[0]],T0=P.map(q=>q[0]*n[0]+q[1]*n[1]),mat=flat(color)
   for(let t=Math.min(...T0)+step/2;t<Math.max(...T0);t+=step){
    const X=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],a=p[0]*n[0]+p[1]*n[1]-t,b=q[0]*n[0]+q[1]*n[1]-t;if(a>0!==b>0){const k=a/(a-b);X.push((p[0]+(q[0]-p[0])*k)*d[0]+(p[1]+(q[1]-p[1])*k)*d[1])}});X.sort((a,b)=>a-b)
    for(let i=0;i+1<X.length;i+=2){const at=(s,o)=>[d[0]*s+n[0]*(t+o),d[1]*s+n[1]*(t+o)];if(X[i+1]-X[i]>.6)model.add(drape([at(X[i],-w/2),at(X[i+1],-w/2),at(X[i+1],w/2),at(X[i],w/2)],.135,3,mat))}
   }
  }
  // 기숙사 사이 보행로의 짙은 가로띠와 화단, 앞마당 잔디섬
  hatch([[-258,113],[-205,155.5],[-190,167.5],[-199,177.5],[-214,166],[-266,127]],Math.atan2(.8,-.6),4.2,1.3,0x8b9092)
  hatch(full.dormSouth,Math.atan2(.8,-.6),4.2,1.3,0x8b9092)
  bed([[-248,56.8],[-244.3,51.8],[-238,51.8],[-231.8,56.8],[-229.3,60.5],[-233,65.5],[-240.5,79.3],[-248,81.8],[-253,76.8],[-254.9,70.5],[-252.4,63]])
  model.add(drape(disc(-232.4,149,9.2),.14,1.6,flat(0x9da1a2)));bed(disc(-232.4,149,6,24))
  for(const [x,z,r] of [[-249.3,71.8,3.6],[-232.4,149,4.6]])for(let i=0;i<r*r*2.2;i++){const a=i*2.4,q=r*Math.sqrt((i+.5)/(r*r*2.2));bushes.push([x+Math.cos(a)*q,z+Math.sin(a)*q,1.3,1.35])}
  // 앞뜰의 흰 천막 둘
  for(const [x,z,a] of [[-197.4,91.8,.35],[-201.5,97,.2]]){
   const y=level(x,z)+.1,P=[0,1,2,3].map(i=>{const t=a+i*Math.PI/2+Math.PI/4;return [x+Math.cos(t)*3,y+(i%2?2.3:2.9),z+Math.sin(t)*3]}),v=[]
   P.forEach((p,i)=>{const q=P[(i+1)%4],m=[(p[0]+q[0])/2*.86+x*.14,(p[1]+q[1])/2+.05,(p[2]+q[2])/2*.86+z*.14];v.push(x,y+4.1,z,...m,...p,x,y+4.1,z,...q,...m);part(p[0],y-.1,p[2],.09,p[1]-y+.1,.09,0xd5d8d8,0,pole)})
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0xf4f3ee,roughness:.8,side:T.DoubleSide}));m.castShadow=true;model.add(m);part(x,y-.1,z,.1,4.2,.1,0xd5d8d8,0,pole)
  }
  // 17호관 앞 벽돌의 큰 격자
  for(const a of [Math.atan2(.6,.8),Math.atan2(-.8,.6)])hatch(full.hatch16,a,3.9,.95,0xc48d6c)
  // 도서관과 7호관 앞: 석재 띠길, 화단, 네모 돌의자 줄, 두 동 사이 격자 벽돌
  const stone=slab('granite');for(const p of [[[121.5,-11.5],[125.5,-9],[92,36],[73.5,60.5],[69.5,57.6],[87.5,33.6]],[[156.5,-60.5],[160,-57.8],[166.5,-66],[162.6,-68.6]]])model.add(drape(p,.14,2.4,stone))
  for(const p of [[[103,-5.5],[110.1,-.2],[95.9,18.5],[89.5,13.6]],[[86.5,17],[93.6,22.3],[82.8,36.5],[75.6,30.9]]]){bed(p);p.forEach((a,i)=>{const b=p[(i+1)%4],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let s=.6;s<L;s+=.95)bushes.push([a[0]+(b[0]-a[0])*s/L*.97+(p[(i+2)%4][0]-a[0])*.03,a[1]+(b[1]-a[1])*s/L*.97+(p[(i+2)%4][1]-a[1])*.03,.9,.8])})}
  for(let i=0;i<16;i++){const x=123.4+i*1.98,z=-12.8-i*2.64;part(x,level(x,z)-.05,z,i%3===2?1.3:2.2,.55,.85,0xdcdad2,.927)}
  hatch([[131,.6],[128.6,3.8],[164.5,32],[167,28.6]],Math.atan2(-.8,.6),3,.5,0xc9a07c)
  // 13·14호관 뜰의 둥근 화단
  bed(disc(97.7,-195.5,3.3,20));for(const [x,z] of [[4,-68.2],[-1,-62.3],[6.5,-63.8]])bed(disc(x,z,1.9,16))
  // 8호관 서쪽 잔디칸과 꽃 화단
  for(const p of [[[-14,92],[-1,102.5],[-10.5,115],[-23,104.5]],[[-9,121],[6,132.6],[1.6,137.5],[-13,126.5]],[[-28.5,120.5],[-18.5,127],[-24,135],[-33,129]],[[-34,130],[-26,137],[-30,142],[-41,133]],[[-15.5,130.5],[0,142],[-9.6,154.4],[-13.4,151.8],[-25.5,144.5]],[[-5,118],[1,107],[4.5,104.5],[11,111],[4,121.6]],[[-48,136],[-41,140],[-45,146],[-52,141]],[[-40,139.5],[-32.5,145],[-36,149],[-43,145]],[[-54.5,150.5],[-41.5,159.5],[-44,162.5],[-57,153.5]]])bed(p)
  const flower=[[-25.5,108.5],[-12.5,118.5],[-17,124],[-29.5,114]];flower.forEach((a,i)=>{const b=flower[(i+1)%4],L=Math.hypot(b[0]-a[0],b[1]-a[1]),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;part(x,level(x,z)+.05,z,L+.9,.5,1.5,0xbd6272,-Math.atan2(b[1]-a[1],b[0]-a[0]),pole)});model.add(drape([[-25,110.3],[-14.8,118.2],[-17.5,121.6],[-27.6,113.7]],.19,2,lawn));part(-21.3,level(-21.3,116),116,2.1,.9,1.1,0xd8d5cb,-.64)
  for(const [x,z] of [[-24.4,112.6],[-17.4,118.4]])for(let i=0;i<9;i++){const a=i*2.4,q=1.5*Math.sqrt(i/9);bushes.push([x+Math.cos(a)*q,z+Math.sin(a)*q,1.1,1.2])}
  // 8호관 도로 쪽 마사토 띠
  model.add(drape([[106.3,173],[103,171.2],[92,187],[83.6,198.7],[86.8,200.7],[89.5,201.5],[98,189]],.1,2,flat(0xc6ab84)))
  // 8호관 동쪽 주차장 끝(네이버 2024-12, 항공사진): 비스듬한 직선 연석, 안쪽 흰 선, 주황 유도봉. 연석 높이는 추정
  {
   const rim=[[101.7,155.4],[101.1,156.4],[106,159.8],[107.1,158.8],[108.5,157.4]],white=flat(0xe6e5de)
   model.add(drape([[103.2,153.8],...rim,[107.6,154.6]],.07,.8,flat(0x505457)))
   curb(rim,.18,.2,0xb3b5b3,1)
   for(const [a,b] of [[[101.7,156.3],[105.9,159.2]],[[105.9,159.2],[107.9,157.4]]]){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/L*.06,(b[0]-a[0])/L*.06];model.add(drape([[a[0]-n[0],a[1]-n[1]],[b[0]-n[0],b[1]-n[1]],[b[0]+n[0],b[1]+n[1]],[a[0]+n[0],a[1]+n[1]]],.17,.8,white))}
   for(const [x,z] of [[102.3,156.5],[105.3,158.6]]){const y=level(x,z)+.1;part(x,y,z,.24,.06,.24,0x3a3a3a,0,pole);part(x,y,z,.09,.75,.09,0xe2552c,0,pole);part(x,y+.45,z,.1,.12,.1,0xe9e9e4,0,pole)}
  }
  // 게스트하우스 주차장: 도로 쪽 두 묶음의 주차칸과 출입구 위 낮은 평지붕
  const asphalt=flat(0x6a6c6d),line=flat(0xe6e5de);model.add(drape([[-15,228.2],[-11,223.6],[-4.6,228.4],[-3,232],[1.6,233.4],[8,238.8],[4.4,246.6],[-5,240.6]],.09,2,asphalt))
  const stall=(a,b,n,D0=4.7)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],w=[u[1],-u[0]];for(let i=0;i<=n;i++){const x=a[0]+u[0]*L*i/n,z=a[1]+u[1]*L*i/n,h=.07;model.add(drape([[x-u[0]*h,z-u[1]*h],[x+u[0]*h,z+u[1]*h],[x+u[0]*h+w[0]*D0,z+u[1]*h+w[1]*D0],[x-u[0]*h+w[0]*D0,z-u[1]*h+w[1]*D0]],.15,3,line))}}
  stall([-13.8,228.6],[-6.6,233.8],3);stall([-2.6,236.9],[5.4,243],4)
  {const y=level(-29.2,225);part(-29.2,y+3.1,225,8.6,.35,4.4,0xc9c4b8,.927);for(const [s,o] of [[-3.7,-1.8],[-3.7,1.8],[3.7,-1.8],[3.7,1.8]])part(-29.2+.6*s+.8*o,y-.2,225-.8*s+.6*o,.35,3.3,.35,0xb8b3a7,.927)}
  // 19호관 뜰의 흰 활꼴 지붕, 굽은 돌의자, 농구장 옆 정자
  {
   const c=[-149.7,43.2],y=level(-149.7,30),R=[11.4,15.2],v=[],n=12,pt=(i,r)=>{const a=(245+i*50/n)*Math.PI/180;return [c[0]+Math.cos(a)*r,y+3+(r>13?.45:0),c[1]+Math.sin(a)*r]}
   for(let i=0;i<n;i++){const q=[pt(i,R[0]),pt(i+1,R[0]),pt(i+1,R[1]),pt(i,R[1])];for(const k of [0,1,2,0,2,3])v.push(...q[k])}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0xf2f2ee,roughness:.7,side:T.DoubleSide}));m.castShadow=true;model.add(m)
   for(let i=0;i<=n;i+=3)for(const r of [12,14.6]){const [x,,z]=pt(i,r);part(x,y-.2,z,.14,3.3+(r>13?.4:.05),.14,0xc9cdcd,0,pole)}
   for(const [r,a,b] of [[8.6,-32,14],[8.6,160,216]])curb(arc(-149.3,38,r,a,b,12),.55,.46,0xd6d3c9,2)
   const x=-120,z=4,q=level(x,z);part(x,q+2.5,z,5.6,.22,4.4,0xb4ae98,-.64);for(const a of [-1,1])for(const b of [-1,1])part(x+.8*a*2.3-.6*b*1.7,q-.1,z+.6*a*2.3+.8*b*1.7,.18,2.65,.18,0x7a6450,-.64)
  }
 })
 // 1-2-3) 정문 안 생울타리 분리대(카카오 2025-08·2026-08, 네이버 2026-04). 간격과 길이는 비례 추정
 land.extra.push(()=>{
  const a=[211.4,-318.2],b=[207.5,-312.5],r=-Math.atan2(b[1]-a[1],b[0]-a[0]),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,y=level(x,z);part(x,y,z,7.4,.28,1.9,0xbdbbb4,r);part(x,y+.26,z,6.9,.75,1.45,0x4c7a32,r)
 })
 land.extra.push(()=>{
  const lawn=flat(0x80934f)
  for(const p of [[[175.8,-294.6],[179.7,-291.8],[187.2,-286.1],[184.5,-281.7],[184,-280.6],[180.9,-283],[175.4,-286.9]],[[190.9,-283.4],[195.6,-279.9],[193.6,-275],[187.8,-278.8]],[[181.7,-300.4],[185.5,-302.4],[190.2,-303.6],[189.6,-302.9],[187.6,-300],[185.5,-299.3],[183.3,-299.3]],[[199.2,-292.5],[201.7,-292.5],[201.9,-290.3],[201.3,-288.2],[199.5,-289]]])model.add(drape(p,.12,1.5,lawn))
 })
 // 1-3) 홍보관 북쪽 붉은 벽돌 길을 덮은 등나무 시렁(네이버 2026-04, 길이는 항공사진). 기둥 간격과 높이는 추정
 land.extra.push(()=>{
  const p=[183.6,-276.2],u=[-.596,.803],n=[.803,.596],r=-Math.atan2(u[1],u[0]),at=(s,o)=>[p[0]+u[0]*s+n[0]*o,p[1]+u[1]*s+n[1]*o],N=8,G=2.45,wood=0x4e3b30
  const top=s=>level(...at(s,0))+2.5
  for(let i=0;i<N;i++)for(const o of [-1.5,1.5]){const [x,z]=at(i*G,o);part(x,level(x,z),z,.2,top(i*G)-level(x,z),.2,wood,r);if(i<N-1){const a=at(i*G,o),b=at((i+1)*G,o);beam([a[0],top(i*G)+.05,a[1]],[b[0],top((i+1)*G)+.05,b[1]],.14,wood)}}
  for(let i=0;i<=26;i++){const s=i*.68-.3,[x,z]=at(s,0);part(x,top(s)+.14,z,.09,.1,3.7,0x5d483b,r)}
  for(let i=0;i<44;i++){const s=chance(i,1)*18-.3,[x,z]=at(s,(chance(i,2)-.5)*3.4);part(x,top(s)+.18+chance(i,3)*.14,z,1.3+chance(i,4),.22,1.1+chance(i,5),i%3?0x5c7d3b:0x6f8d48,chance(i,6)*3,pole)}
 })
 // 1-4) 제2기숙사 서쪽 주차장의 태양광 지붕(네이버 항공사진). 높이는 추정
 land.extra.push(()=>{
  const a=[-334.6,51],b=[-305,72.4],L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-u[1],u[0]],r=-Math.atan2(u[1],u[0]),at=(s,o)=>[a[0]+u[0]*s+n[0]*o,a[1]+u[1]*s+n[1]*o]
  const y=Math.max(level(...at(2,0)),level(...at(L-2,0)))+2.7,q=(s0,s1,o0,o1,up,col)=>{const P=[[s0,o0],[s1,o0],[s1,o1],[s0,o1]].map(([s,o])=>{const [x,z]=at(s,o);return [x,y+up+(o+2.5)*.12,z]}),g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,1,2,0,2,3].flatMap(i=>P[i]),3));g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color:col,roughness:.4,metalness:.2,side:T.DoubleSide}));m.castShadow=true;model.add(m)}
  q(0,L,-2.5,2.5,0,0xc4c9ca);const N=Math.round(L/2.05);for(let i=0;i<N;i++)for(let j=0;j<4;j++)q(i*L/N+.05,(i+1)*L/N-.05,-2.42+j*1.22,-1.26+j*1.22,.05,0x24364d)
  for(let i=0;i<=5;i++){const s=.8+i*(L-1.6)/5;for(const o of [-.2,1.9]){const [x,z]=at(s,o);part(x,level(x,z),z,.18,y+(o+2.5)*.12-level(x,z),.18,0xb9bfc0,r)}const [x,z]=at(s,0);part(x,y+.12,z,.14,.18,4.8,0xb9bfc0,r)}
 })

 // 2) 북쪽 공연장 앞 광장
 land.extra.push(()=>{
  const cx=63.7,cz=-359.7
  model.add(drape(disc(cx,cz,10.2),.125,1.6,flat(0x77756d)))
  for(const r of [3.4,6.8])curb(disc(cx,cz,r,32).concat([[cx+r,cz]]),.12,.135,0x8d8b83,1)
  curb(disc(cx,cz,10.4,40).concat([[cx+10.4,cz]]),.35,.17,0xbdbbb3,1)
  // 끊어진 세 토막의 곡선 돌의자(항공사진)
  for(const [a,b] of [[228,280],[-48,6],[88,160]])curb(arc(cx,cz,11.7,a,b,16),.7,.46,0xaaa79e,2)
  // 공연장 쪽에서 원형 바닥으로 내려오는 곡선 계단. 단수와 단 높이는 추정이다.
  const line=[[41.4,-371.5],[41.2,-362.6],[43.6,-354.6],[50,-347.9],[58.6,-342.6],[68.6,-337.6]]
  const toward=line.map((p,i)=>{const a=line[Math.max(0,i-1)],b=line[Math.min(5,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[1]-a[1])/L,-(b[0]-a[0])/L]})
  for(let i=1;i<line.length;i++){
   const n=Math.ceil(Math.hypot(line[i][0]-line[i-1][0],line[i][1]-line[i-1][1])/1.3)
   for(let k=0;k<n;k++){
    const at=(t,v)=>[0,1].map(q=>lerp(line[i-1][q],line[i][q],t)+lerp(toward[i-1][q],toward[i][q],t)*v)
    const r=-Math.atan2(line[i][1]-line[i-1][1],line[i][0]-line[i-1][0])
    for(let j=0;j<5;j++){
     const p=at((k+.5)/n,j*.85),q=at(k/n,j*.85),e=at((k+1)/n,j*.85),y=Math.max(...[k/n,(k+1)/n].flatMap(t=>[-.45,0,.45].map(v=>level(...at(t,j*.85+v)))))+.15
     part(p[0],y-.5,p[1],Math.hypot(e[0]-q[0],e[1]-q[1])+.05,.5,.86,0xc6c4bc,r)
     const lip=at((k+.5)/n,j*.85+.38);part(lip[0],y,lip[1],Math.hypot(e[0]-q[0],e[1]-q[1])+.05,.012,.08,0x85837b,r)
    }
   }
  }
  // 광장 바깥 낮은 돌턱. 길과 만나는 곳은 비운다.
  const open=(x,z)=>faces.some(([p])=>p!==northPlaza&&near(p,x,z))||D.buildings.some(b=>near(b[2],x,z))||D.roads.some(([w,p,o])=>o?.kind!=='underground'&&p.some((a,i)=>{if(!i)return false;const q=closestPoint(x,z,...p[i-1],...a);return Math.hypot(x-q[0],z-q[1])<w/2+1}))
  curb(road(264).slice(26),.4,.34,0x9b978c,1.4,open)
  // 돌의자
  for(const [x,z,r] of [[83,-343,.9],[92,-356.5,1.6],[86,-369,2.4]])bench(x,z,r)
 })

 // 3) 대운동장: 트랙 둘레의 초록 바닥, 레인선, 관람 계단, 지붕 있는 본부석, 울타리와 조명탑
 const track=D.areas[25][1],field=[-109,-224],E=[.6,-.8],F=[.8,.6]
 const spot=(u,v)=>[field[0]+E[0]*u+F[0]*v,field[1]+E[1]*u+F[1]*v]
 const uv=(x,z)=>[(x-field[0])*E[0]+(z-field[1])*E[1],(x-field[0])*F[0]+(z-field[1])*F[1]]
 const apron=track.map((p,i)=>{
  const a=track[(i+33)%34],b=track[(i+1)%34],L=Math.hypot(b[0]-a[0],b[1]-a[1])
  let n=[(b[1]-a[1])/L,-(b[0]-a[0])/L]
  if(inside(track,p[0]+n[0],p[1]+n[1]))n=n.map(q=>-q)
  const w=n[0]*F[0]+n[1]*F[1]>.55?6.3:3.9
  return [p[0]+n[0]*w,p[1]+n[1]*w]
 })
 land.paved.push((x,z)=>{const [u,v]=uv(x,z);return inside(apron,x,z)||(Math.abs(u)<54&&v>40&&v<66)})
 // 바깥선(34점)에 맞춰 안쪽 경계의 가장 가까운 점을 찾아 레인을 고르게 나눈다.
 const infield=D.areas[26][1]
 const inner=track.map(([x,z])=>{let best,d=1e9;infield.forEach((a,i)=>{const q=foot(x,z,...a,...infield[(i+1)%infield.length]),l=Math.hypot(x-q[0],z-q[1]);if(l<d){d=l;best=q}});return best})
 D.areas[25].lanes=[1,2,3,4,5,6,7].map(k=>track.map((p,i)=>[0,1].map(q=>p[q]+(inner[i][q]-p[q])*k/8)))
 land.extra.push(()=>{
  const green=flat(0x4f9a72)
  for(let i=0;i<34;i++){const j=(i+1)%34;model.add(drape([track[i],track[j],apron[j],apron[i]],.052,3.4,green))}
  const r=.9273
  // 관람 계단. 본부석 양옆으로 낮은 세 단
  const side=Math.max(...track.map(p=>uv(...p)[1]))+6.6
  for(const [a,b] of [[-50,-15.5],[9,45]])for(let k=0;k<3;k++){
   const n=Math.ceil((b-a)/4)
   for(let i=0;i<n;i++){const [x,z]=spot(lerp(a,b,(i+.5)/n),side+k*1.5);part(x,level(x,z)-.3,z,(b-a)/n+.02,.65+k*.36,1.5,k%2?0x8c7a66:0x978570,r)}
  }
  // 본부석: 흰 기둥과 뒤로 기운 지붕, 파란 좌석(브이월드 3D). 세부 치수는 추정이다.
  const f=gateFrame(...spot(-3.4,side+2.2),r)
  f.put(0,0,0,21,1.1,8,0xd4d3cc)
  for(let k=0;k<5;k++){
   f.put(0,-1.6+k*1.05,1.1,18.4,.36*(k+1),1.05,0xc7c6c0)
   for(let i=0;i<16;i++)if(i%4)f.put(-8.6+i*1.14,-1.5+k*1.05,1.1+.36*(k+1),.5,.4,.45,0x2f62a8)
  }
  for(const s of [-1,1])f.put(s*10.3,.2,1.1,.25,1.9,7.4,0xe7e7e3)
  f.put(0,3.95,1.1,20.8,2.6,.22,0xe9e9e5)
  for(let i=0;i<4;i++){
   const u=-7.8+i*5.2
   f.put(u,4.2,0,.5,8.6,.5,0xe9eae7);f.put(u,4.2,8.6,.6,.12,.6,0xcfd2cf)
   f.bar([u,4.5,5.6],[u,-4.4,6.75],.22,0xf1f1ee);f.bar([u,4.2,8.3],[u,-1.6,6.5],.05,0xc9cfcf)
  }
  f.bar([0,4.5,5.75],[0,-4.6,7.15],.16,0xf6f6f3,21.6)
  for(const s of [-1,1])for(let i=0;i<5;i++)f.put(s*7.5,-4.2-i*.32,0,2.2,1.1-i*.22,.34,0xbfbeb7)
  // 관람석 뒤 낮은 콘크리트 턱과 울타리는 아래 post로 잇는다.
  // 초록 철망 울타리. 관람석과 드나드는 곳은 비운다.
  const post=(p,q,h=1.9)=>{
   const L=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.max(1,Math.round(L/2.8))
   for(let i=0;i<n;i++){const x=lerp(p[0],q[0],i/n),z=lerp(p[1],q[1],i/n);part(x,level(x,z),z,.06,h,.06,0x2f6e50,0,pole)}
   for(const y of [.12,h*.5,h])beam([p[0],level(...p)+y,p[1]],[q[0],level(...q)+y,q[1]],.04,0x2f6e50)
   const map=meshTexture().clone();map.repeat.set(L/.35,h/.35);map.needsUpdate=true
   const m=new T.Mesh(new T.PlaneGeometry(L,h),new T.MeshStandardMaterial({map,color:0x3c7d5c,transparent:true,alphaTest:.12,side:T.DoubleSide}));m.position.set((p[0]+q[0])/2,(level(...p)+level(...q))/2+h/2,(p[1]+q[1])/2);m.rotation.y=-Math.atan2(q[1]-p[1],q[0]-p[0]);model.add(m)
  }
  for(let i=0;i<34;i++){const p=apron[i],q=apron[(i+1)%34],[u,v]=uv((p[0]+q[0])/2,(p[1]+q[1])/2);if(!(v>30&&Math.abs(u)<52))post(p,q)}
  for(const [a,b] of [[-51,-14.5],[8,46]]){
   curb([spot(a,side+4.6),spot(b,side+4.6)],.3,.62,0xb5b3ab,2.6)
   post(spot(a,side+4.6),spot(b,side+4.6),2.3)
  }
  // 양쪽 골대 뒤 그물막
  for(const s of [-1,1]){const a=spot(s*57,-31),b=spot(s*57,31);post(a,b,4.2)}
  for(const [u,v] of [[-52,-side+1.5],[52,-side+1.5],[-54,side+6.5],[50,side+6.5]]){const [x,z]=spot(u,v);if(!onLane(x,z,-1,1))lightTower(x,z,21)}
  // 흙운동장 골대(한 쌍)
  const g=parkingFrame(D.areas[0][1]),mid=(g.v0+g.v1)/2
  for(const u of [g.u0+7,g.u1-7]){
   const P=(v,y,o=0)=>{const a=u+(u<(g.u0+g.u1)/2?-o:o),b=mid+v,x=a*g.c+b*g.s,z=-a*g.s+b*g.c;return [x,level(x,z)+y,z]}
   for(const v of [-3.66,3.66]){beam(P(v,0),P(v,2.44),.12,0xeeeeea);beam(P(v,2.44),P(v,.05,1.6),.06,0xd8dad6)}
   beam(P(-3.66,2.44),P(3.66,2.44),.12,0xeeeeea);beam(P(-3.66,.05,1.6),P(3.66,.05,1.6),.06,0xd8dad6)
  }
 })

 // 4) 남쪽 숲 원형 쉼터: OSM 곡선 의자 25줄과 가운데 둥근 마당(항공사진)
 const seats=[[[-49.0,342.2],[-51.3,346.8],[-52.7,351.3],[-53.6,355.9],[-53.2,364.2],[-51.4,371.3],[-48.1,377.5]],[[-45.8,345.4],[-48.5,353.3],[-49.2,361.5],[-48.3,367.7]],[[-41.6,345.6],[-44.2,352.5],[-45.2,358.0],[-44.9,362.4]],[[-38.1,347.3],[-40.3,352.7],[-41.0,358.4],[-41.0,361.4]],[[-35.7,353.3],[-37.0,358.7],[-36.9,364.7],[-34.4,370.9]],[[-32.1,373.5],[-28.2,377.1],[-23.5,379.4],[-19.5,380.8]],[[-17.7,380.9],[-13.6,380.9],[-9.3,380.1],[-4.8,377.7],[-2.4,376.2]],[[-33.1,356.2],[-33.6,360.9],[-32.8,364.9]],[[-30.9,367.9],[-28.2,371.7],[-25.9,373.4]],[[-23.4,375.1],[-18.9,376.4],[-14.9,376.9],[-10.6,375.9],[-9.0,375.3]],[[-5.7,373.2],[-3.2,371.5],[-0.9,367.7],[0.4,363.9],[0.9,359.7]],[[-45.0,364.7],[-44.0,370.0],[-42.3,373.9]],[[-40.8,365.3],[-39.9,369.8],[-37.4,374.1],[-33.2,378.2]],[[-46.0,374.9],[-42.6,380.7],[-38.3,384.8],[-34.9,386.9]],[[-39.0,389.5],[-32.4,393.6],[-24.9,396.1],[-17.4,396.3]],[[-28.7,390.0],[-23.4,391.8],[-18.2,392.3],[-14.8,391.8]],[[-40.8,375.8],[-36.5,381.0],[-32.5,384.2],[-25.1,387.1]],[[-26.5,382.3],[-22.4,383.9],[-18.2,384.7],[-13.2,384.7],[-10.1,384.0]],[[-8.3,383.3],[-4.4,382.2],[-0.7,380.0],[3.9,375.4]],[[1.1,371.5],[3.0,368.5],[4.2,364.3]],[[7.9,361.6],[7.4,366.8],[6.1,370.4]],[[11.4,366.1],[9.8,373.0],[7.3,377.5],[3.7,381.0]],[[-21.2,388.4],[-15.0,388.6],[-10.4,388.4],[-4.7,386.2]],[[-1.9,389.0],[3.8,385.2],[8.3,381.0],[11.1,377.8],[13.2,373.5],[14.5,369.7]],[[14.5,380.3],[10.8,385.8],[5.0,390.3],[-2.1,393.8],[-6.0,395.7]]]
 land.paved.push((x,z)=>Math.hypot(x+18.5,z-359.5)<11.5)
 land.extra.push(()=>{
  model.add(drape(disc(-18.5,359.5,9.6),.07,1.8,flat(0xb39a7b)))
  curb(disc(-18.5,359.5,9.7,36).concat([[-8.8,359.5]]),.22,.12,0x8f887a,1.7)
  for(const p of seats){curb(p,.34,.3,0x8d8a82,2.4);curb(p,.48,.4,0x7d5f43,2.4,(x,z)=>false)}
 })

 // 5) 동남쪽 정원: 둥근 흙마당, 물빛 놀이 바닥, 네모난 산울타리, 정자와 안쪽 길. 어린이집 건물은 건물 작업에 남긴다.
 land.paved.push((x,z)=>Math.hypot(x-309.3,z-12)<12.5)
 land.extra.push(()=>{
  model.add(drape(disc(309.3,12,11),.07,1.8,flat(0xd1b98e)))
  curb(disc(309.3,12,11.2,40).concat([[320.5,12]]),.35,.22,0xbcb6a8,1.8)
  // 놀이기구(네이버 2026.04): 초록 난간 단 두 개, 지붕, 노란 다리, 파란 미끄럼틀. 치수는 추정이다.
  const play=gateFrame(306.5,14.5,.6)
  for(const [u,color] of [[-2.1,0x6f8f4a],[2.1,0x8c3f38]]){
   for(const a of [-.8,.8])for(const b of [-.8,.8])play.put(u+a,b,.08,.12,3.1,.12,0x7a5a3c,pole)
   play.put(u,0,1.2,1.8,.12,1.8,0x7a5a3c)
   for(const b of [-.85,.85])play.put(u,b,1.35,1.6,.7,.06,0x3f8a4f)
   play.put(u,0,3.15,2.1,.14,2.1,color);play.put(u,0,3.29,1.3,.22,1.3,color)
  }
  play.put(0,0,1.2,2.4,.1,1.1,0xe0b93a);for(const b of [-.55,.55])play.put(0,b,1.9,2.4,.07,.07,0xe0b93a)
  play.bar([3,0,1.3],[5.4,0,.25],.12,0x2a5fb0,.8);play.bar([-3,0,1.2],[-4.2,0,.1],.12,0x35764a,.9)
  // 주차장과 마당 사이 노란 난간
  const yellow=[[279.5,15.2],[303.2,32.3],[290.5,50.5]]
  for(let i=1;i<yellow.length;i++){
   const [a,b]=yellow[i-1],[c,d]=yellow[i],n=Math.round(Math.hypot(c-a,d-b)/2.3),at=t=>[lerp(a,c,t),lerp(b,d,t)]
   for(let k=0;k<=n;k++){const [x,z]=at(k/n);part(x,level(x,z),z,.13,1.05,.13,0xe2b52c,0,pole)}
   for(let k=0;k<n;k++)for(const h of [.5,.92]){const p=at(k/n),q=at((k+1)/n);beam([p[0],level(...p)+h,p[1]],[q[0],level(...q)+h,q[1]],.09,0xe2b52c)}
  }
  // 어린이집 쪽 흰 말뚝 울타리(카카오·네이버 2026)
  const white=[[303,-60.5],[309,-62.6],[315.6,-64.3],[320.4,-64.4],[326.6,-65],[350.4,-66.3],[371,-58.4]]
  for(let i=1;i<white.length;i++){
   if(i===3||i===4)continue // 차량 진입로
   const [a,b]=white[i-1],[c,d]=white[i],L=Math.hypot(c-a,d-b),rot=-Math.atan2(d-b,c-a)
   for(let k=0;k<L/.32;k++){const x=lerp(a,c,k*.32/L),z=lerp(b,d,k*.32/L);part(x,level(x,z)+.05,z,.11,k%6?.82:1,.05,0xf3f3ef,rot)}
   for(const h of [.28,.64])beam([a,level(a,b)+h,b],[c,level(c,d)+h,d],.06,0xe9e9e4)
  }
  for(const a of [20,95,170,245,320]){const t=a*Math.PI/180;bench(309.3+Math.cos(t)*9.6,12+Math.sin(t)*9.6,-t-Math.PI/2)}
  model.add(drape([[319.4,-55.4],[326.6,-64.4],[349.8,-65.7],[343.2,-55.6],[335,-48.2],[332.4,-45.4]],.075,2,flat(0x5fa39a)))
  model.add(drape(disc(343.4,-59,3),.095,1.2,flat(0x8a5a50)))
  for(const [x,z,r] of [[326.6,-60.6,1.7],[332.2,-60.6,2.1],[333.6,-61.8,1.3],[329,-56.8,1]])model.add(drape(disc(x,z,r,20),.095,1,flat(0xb9ab8c)))
  for(const p of [[[312,1.5],[308,-10],[304,-18],[296,-26]],[[320,7],[333,4],[343,-6],[352,-18],[372,-36]]])model.add(drape(p.map((q,i)=>{const b=p[Math.min(p.length-1,i+1)],a=p[Math.max(0,i-1)],L=Math.hypot(b[0]-a[0],b[1]-a[1]);return [q[0]-(b[1]-a[1])/L*.75,q[1]+(b[0]-a[0])/L*.75]}).concat(p.map((q,i)=>{const b=p[Math.min(p.length-1,i+1)],a=p[Math.max(0,i-1)],L=Math.hypot(b[0]-a[0],b[1]-a[1]);return [q[0]+(b[1]-a[1])/L*.75,q[1]-(b[0]-a[0])/L*.75]}).reverse()),.06,1.8,flat(0xb09674)))
  for(const [a,b] of [[[318,-1],[328,-13]],[[322.5,2.5],[332,-9.5]],[[328,4],[336,-6]]]){const L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let s=0;s<L;s+=.8)bushes.push([lerp(a[0],b[0],s/L),lerp(a[1],b[1],s/L),.9,1.1,0x86a55a])}
 })

 // 6) 학산지 옆 나무 데크 두 곳(OSM)
 const decks=[[[-57.4,233.6],[-60.3,234.4],[-59,238.6],[-56.8,243.7],[-54.4,248.1],[-51.4,252.7],[-48.8,255.9],[-45.6,251.9],[-44.7,252.5],[-43.7,253.3],[-41.3,250.4],[-45.9,246.8],[-48.6,250.3],[-54.3,242.3],[-56.6,237.4]],[[-62,221.9],[-67.1,228.7],[-62.2,232.4],[-67.9,239.9],[-60,246],[-62.2,248.9],[-50.2,257.8],[-48.8,255.9],[-51.4,252.7],[-54.4,248.1],[-56.8,243.7],[-59,238.6],[-60.3,234.4],[-57.4,233.6],[-57.9,231.1],[-58.1,225.3],[-58.2,223.2]]]
 land.paved.push((x,z)=>decks.some(p=>inside(p,x,z)))
 land.extra.push(()=>{for(const [i,p] of decks.entries())model.add(drape(p,i?.09:.16,1.6,i?slab('brick'):slab('wood')))})

 // 6-2) 기숙사 남쪽 자갈 주차장과 테니스장 두 덩이의 파란 바닥(브이월드 3D, OSM 부지)
 const gravel=[[-147,209],[-119.5,229.5],[-145,264.5],[-176,245]]
 const pads=[[[-345.6,-29.5],[-368.1,0],[-329.9,29.1],[-307.4,-.4]],[[-370.7,2.1],[-341.5,24.5],[-366,56.5],[-395.2,34]]]
 land.paved.push((x,z)=>inside(gravel,x,z)||pads.some(p=>inside(p,x,z)))
 land.extra.push(()=>{
  model.add(drape(gravel,.07,2.6,flat(0xb5a88e)))
  for(const p of pads){model.add(drape(p,.068,3,flat(0x2f74c4,.85)));fence(p,3,0x2f7d5c)}
 })

 // 7) 북동 산책로: 회색 길과 벽돌 길 사이의 단풍나무 줄, 가장자리 의자와 등
 const maples=[]
 land.extra.push(()=>{
  const mid=t=>[lerp(317,444,t),lerp(-133.6,-144.4,t)]
  for(let i=0;i<=16;i++)maples.push(mid(i/16))
  for(let i=0;i<8;i++){const [x,z]=mid((i+.5)/8),q=-Math.atan2(-10.8,127);bench(x,z+10.6,q+Math.PI);const y=level(x,z+2.4);part(x+5,y,z+2.4,.09,3.9,.09,0x4a5254,0,pole);part(x+5,y+3.9,z+2.4,.42,.16,.42,0xeeeadf,0,pole)}
 })

 // 8) 항공사진(겨울)에서 뽑은 나무 자리. 짙은 초록은 상록수, 갈색 수관은 낙엽수다. 건물 그림자에 가린 곳은 뽑지 않았다.
 const code='0123456789abcdefghijklmnopqrstuvwxyz'
 const read=s=>{const out=[],n=i=>code.indexOf(s[i])*36+code.indexOf(s[i+1])-480;for(let i=0;i<s.length;i+=4)out.push([n(i),n(i+2)]);return out}
 const evergreen=read('dl0reo13ev15ev1ef31cfb1dcq1if51iez1mfc1lcn1qf41qfm1qci1vcu1ufd1tfl1xfu1zg21xc824cq22f923fh28fy27c52acc2bcr2bbz2fc82jcv2kcc2xgs2yh130ba35h436bf3ab63dbj3fha3fbs3jcq3hi43jax3nb73mbf3mct3nfy3nat3sbn3rg53rhz3rao3wfv3vhd3vbj3zbs3ybz3zg340ah45c444he45ax48ac4ba74iat4gb64gay4lfi4lji4lb64qbk4pbf4uhw4t9q4ygg4y9m53fi529h5bgj5a9e5k955p945wcv5v8w608s669464ci65jw68926d8f6jch6hk56jke6n8a6qch6rkl6rkq6v826yeb707x747o7d7y7ce57dkd7cil7k7g7pbj7p867ube7uio7six7u787x7h7xbb82dx8270857l878386ft856v8bji8b738e868fjn8f6q8i6v8mjw8m6j8r6d8u6h8zix9165946d94cz94d6956999cu99ja99619ca79hm19g5u9k8n9l5o9q5y9pjx9q5j9u5t9u5ca25ka396a2ila3m6a357ab99aailacm7ab53ag5cafmfafmmag4yal5eapizaon1apngap4qas4yasn7arnmas5kaymzaxndaw4mb2nhb1npb2dkb5hvb448bf4hbe41bn79blmubmmzbsmobvm7c0mec0n7bzmnc5ndc4m5c83eccbncdmmcdltcg37cm3fcl2yct36cv3fcsggcud3cy32d22od62kdc2tda9ndf2bdk2hdidpdk2fdr2bdwdldwmkdxmfe11we5hme4mme5hreahzee22eimaehe1emm5el3eer3reqjeer1aeu1vev3meu14f08nezhdf0hnf31rf78jf70rfc1hfbhjfbjjfb19ff1mfh3bff8kfhjofgjwfg0nfl0tfj10fl18fm3gfldbfldpfle5flh1fkjiflk1fl1ifo1vfq39fo3vfodxfojsfqk8fo0kfu0xft23ft2ffu3ifu3xfuiyftj6ftjnfu0rfx16fy1dfx1vfy3afw3rfw43fy4mfxe6fxjvfy24g131g13fg24hg1b6g1j6g10kg70tg62cg62kg736g53vg5bbg5iqg5j1g6jag72tga3egb3ogbb5g9ehg9imga0nge24gf2bge2pgf31gf45geevggitgfj1gfjbgejngf0sgk2ggj43gk4igkj5gkklgi0xgo1hgn1rgo2kgo3kgn4pgocvgojjgokpgn0rgs16gr3ogs3wgr44grdagri0grjwgrkegr0wgw1egx1lgx1zgv32gv40gw4rgw4ygwd4gwjfgx12h01vh13kh03rh1i4h1joh1jxh1k4h1kch01ah41ih52bh4dfh4jjh51uh82hh93qha48h9hrh9i4h8jrh9jzh7k8h94ehddohcjehe1vhh4zhhhehihmhiihhi4dhm4qhl1phq20hq27hq3fhq3shq3zhr4ihrichqikhqjnhp1uhu2xhu4uhvadhuh5hujsht1zhy27hy32hz3zhz4ihyikhxizhzjbhz2wi244i34pi3h9i3igi432i74ei84vi752i7j6i72hic41ib57ic9eibhfibigic2qig3big45ih4eif4vif52ig5gif8kifiqifiyifj6if5bik5jilhqiki3il41io48io5pinhwio2oit4eit5fis5tis62ithziu3tixacix31j24ej24mj04tj25nj25xj26fj29vj1a7j1agj2gbj13aj63sj63zj565j6auj64rj95sja6fj96mja9ujaa8j9ahj936je3djf4hje52jf6ajf6sjdapje3ijj6jji6wjia0ji40jo4zjn5kjl6njn7djm9vjnb6jn53js5bjr5jjs6vjq9rjshrjs73jv7djv7lju45k05pk07tk09ijz7hk482k49mk5hak3hyk34ck94lk86ak96mk94hkd4ukc70kd7pkd7ykd8bkd8kkcdukbhskb4mkh4zkh5fkh5wki6dkh7ikh87ki9ikhf4khhikhhrki4ukl57km6vkk73km8lkl92kl5ckq62kq69kp6ikq78kq7zkq8xkq6nku88kt95kt6ekz70kx8tkx9aky6ml175l38ol15tl770l88tl79cl69il86hlc77lb7ylb90lc7clf7klf7ulg85le8olf9mle6jlj81ll8jlk8xlk94lj9rli7uln87lo8rln91lp8flr7dlw81lw8jlw8slx92lxaclw7lm08am18nm19nm0ahm17qm57xm694m6aom682ma99maauma91md9vmdb1mf82mi8amj96mh9emh9mmj9zmj8nmn8wmm9hmn9nmq8omvd8mvg7mu9en0atmydln0g2mya7n2ajn3ayn399n89hn79rn9a3n7abn8apn8dpn7fmn79zndg3nca4nhb3nffznh9vnkfunlabnqg2noakntapnxbznye6nyauo2b3o1c4o3czo3d7o3bao7c9o7dfo7ebo5b1o9bzobchoacqobd4oaeeobf5obcyoedkoec0ojbmonbsosbzosc5owceoxclp0enozcdp5cpp5czpaespeempidopm'),leafy=read('dc0sf514fh1hfp1ifz1pgb1ycy23cy2bga2ags2gcm2kg72lbw2pcd2oh02oc52sd32sgj2tcv2xdc2ybf30gj31hl30bk35cq34d836br3ach3acv3agy3ahl3ahz3ach3iha3ohv3lc03rcv3uh63vig3uio3why3zgx44ic42j243bs48f548ig48iu47am4cc14ccz4dfg4cc54igk4hhi4ghr4fiy4gah4mao4ld84mhy4lio4lgg4qa44uad4tao4td74ufl4ti74tik4uja4tjj4ujx4xbs52jr53k4529y56gb57i356j156jf57ka569r5bfp5ai85bjs5bk15bgc5fih5gj25e9q5jei5ift5jgi5jjj5jce5nd25oem5ok85ojo5rd65wev5vgj5x9e61ez61fq60l761d265f565fx66k566ky65e969fd68fl68g76ahf69ji69kd68cu6dd66efp6efy6ehu6ekl6dly6eei6jkq6i8o6l8x6ncv6lfq6lfy6mgj6mjz6nlt6nm56lme6lcp6peh6qg76rge6rlj6r8s6tfq6ufx6uk86ulx6vm56vmd6ug76zhy6yl46zlb6ym173m974mv73c977dk79ga77h2778b7bgk7cln7bm17bc47fgv7fh57gi47g7x7k867lbz7kid7jmu7lnr7kdg7pdn7qdx7pg67oh67okh7pn57obv7td27tmw7s7s7ydf7wds7yhu7yi37ynt7y7y82gr82nd80o482d285hw85i886if87mf87ne87of867s8bda8bdl8bja8a7z8fgp8di38eic8fil8dng8eoj8ebb8kci8jdg8ido8kop8j838ogt8oh08oid8oox8o6r8sb38siz8sj68snc8s8a8wc48vcy8wdb8wdo8vhu8vjx8vki8wkz8vog8xp68wb291dt90hm8zj790kp8zl790ms8znc91ce95cp95dg93jg93o794of95op94p6938x99jo98kg97lb98md99ms98n098949c9e9d9n9dac9dap9cc99dcg9ddk9ddt9cig9cji9cow9e8r9gcm9hh99hlt9hpi9h919lak9kc09lc99ldl9lmf9mmw9kp69ma89pci9rh59pk59qlh9qlp9q929v999vc19uca9um69tos9upv9udp9zeu9zgs9yhq9ylk9xlw9yn59znm9zp49xc4a2eja2h9a2nda4oja2pba3pna3hna7mfa6mma6oba8pha7bsabhdaclxacndacnxacpaabc1aeggafn1afo3agofafe5akeealewajhqajlwakm6ajmsakncaknmaknuakpaajbvaoggano1aphiatl7atlxasm5asmdarp4as5aawataxbsawgraxmjawmraw5tb1iob1lhb0lub1m2b1n7b1nyb1owb1f7b6hab5bfbaotbbp0bbl3bdocbd6mbibabjh1bin4biotbj4dbngvbnbbbrn8bsnpbr73buaybwb6bwlsbvngbv40bz49byfcbymvbynybz7cc4f8c4gcc4lgc5loc5n0c34hc8fgc9kec7mec7npc8nzc9o6c87iccg6ccgecc3ocgmacgnhcgo6cg3wckg2clgncmkhckm1ckmzckn9cm45cq7qcoctcqnicq4acv7yctjrctk1ctl6culkcvm2ctmscun9cvnucse6cyf4cylscxn0cznpcycid3l8d2m1d2m9d1mhd3mrd38wd6f5d7ldd7lpd6n1d698dac0dakudaljdblxdambdamndc9edgl8denede2odi91djfddklgdimadkmqdk9jdodhdpmzdp2odr6fdsf7dsh0drludrm9dr9jdw9rdvn0dxbje1e1e1lse1m1e124e578e49re4dce5doe6jwe5kee51uef78edd3ecdfeedoeeeeeelseem0eemoeee6eiejej7uemcxelltelmfendfeqlher1hev6hev7xewk9evlxevmbeve0ezj1ezlcey1hf36ef3cyf3lwf4m5f41yf77hf7axf7e4f7jwf7l3f923fc3wfb6ffddcfch4fdhzfdkufbm0fc3rfgdjfhe0fhjbfgk8fg31fl6iflb2fkhzfl2dfo3ofq45fo8wfphpfolhfo2mft2tft32fs4hft6jfualftaxfsjeftkpfs94fyatfy2ug2ayg3cyg1d6g1hvg1jjg2kmg21eg51rg645g7a9g6ggg6hpg6kdg6kyg50zgb1igb4egbd3gbhjgbkigbkqg9l2gb14gg1rge3xge4ugfbfgfbsgdclgfgkggifgfkvgg1cgi3bgicqgkd8gjjvgik5gjkdgjl3gi1zgn27go37gobjgmbrgmi8gn2ugscdgqk6gr28gw2hgxc9gwh6gxj7gv2oh036h14dh1boh1kqh03dh44qh5ceh5hnh4hvh4kih523h82ph940h91hhc2yhe3ehd4vhccghdhihdhyhdkihe28hh48hhc4hgjvhi1ihk2xhm3ahl3nhmaghlcihmi7hmjbhm4yhq9mhpa7hqakhrgjhrjghrk0hpk9hp8ohva2hvayhvc8hviqhu2hhz3khx3shz96hy9qhzaji0cehzjjhyjwhz9ii4aci3bai42qi83ri79ai69ri6aoi6ioi7iwi8jki89liba3icb1ia2xig3sie8sif9rihb5igbeifbnifcyiggpif3iil4iil9jilbvikhjikjkij2uip8sio94ip9qiocvioidipilioitio31it4mis4uit56is9yisa8isakiubsisc6ithmisj2itjait37ix3iiw44ix95iw9iix9qixbxixf9iyigixipix2tj05fj1apj2ayj0cdj2fkj1j3j157j69lj5c0j6clj7dlj6idj72yj93jj9bajbiyj93qje5cjfayjebmjfi8je3wjj4ujjidjjiujh4ljm61jnd4jn4gjs5tjr69jrebjs3ojv3vjv4qjw61ju7zjv87jvbnjwdcjvejjverjvhzjwikjv4zjz65k0dpjz3zk44gk45ck55kk55wk46wk373k38bk4enk362k8cek9dok8e1k8idk85nkd5ukc78kebxkdi4kc9ukgbskic5khdfkg9pkl7hkp8fkqbokqdgkqhvkqi2kp5kkt6wksdnkue1ks5gkz5wkz67kx7dkx7xkxcdkxdakxe9kzfxky5nl37pl3d4l3gpl265l67dl683l78al795l7c9l6gkl7hhl78jlacelbczla62lfcllggnlg69lkhalk6olp7dlo9floculnd2ln7mls99ls9mls9ulra3lt6vlw7tlw75m199m19vlz7dm68xm6a8m6c4m68jm89im99qm8bgmabvm8cdma7mmd7tme8tmcc1megkmc8jmia7mjbrmicamichmjagmnbkmmc0mlgfmm8emr92mq9zmqa6mratmqd2mr99mvacmvalmub6mvbimubvmvc8mvdfmu9qmz9ymzfvmz91n4bnn3bvn4c5n3b5n7axndbsncc1nbccnddtnde5nbacnfdcnge1nhaknkbenkbznlcinkcznkatnqb1nqcpnpdynqe6npbbnsbtnuc1nscznsdcntftnta4nwc9nycqnxdjnzednxfdnxflnyaho1bso2clo2ejo1ewo2f4o1fto2alo7e5o7fco7fmo7bjoabrobbeofc9ofdxofe9ogfcofchojcpojd7oifiojcaondkome5omfcond0oqd7osdpose0oseborejorerotf3orcrowe6oxdsozefp0eup0d6p4e5p4ebp8ejp9eqp8cqped8pddfpeczpidtpie2pgeephd7pndgpmeepqdjpv')
 const cells=new Set(evergreen.concat(leafy).map(([x,z])=>Math.floor(x/6)+','+Math.floor(z/6)))
 // 길가 나무는 항공사진에서 한 그루씩 읽은 자리와 수관 폭을 쓴다(2026-12-30). 키는 거리 사진 비례 추정이다. [x, z, 키, 폭, 종류]
 const ROADSIDE=[[115.81,313.65,6.4,6.0,"d"],[110.05,308.8,5.3,4.5,"d"],[93.29,296.93,7.1,7.0,"d"],[72.31,279.04,8.6,9.0,"d"],[66.81,274.74,7.1,7.0,"d"],[61.05,270.73,5.0,4.0,"d"],[26.77,249.73,8.6,9.0,"d"],[22.32,242.39,7.9,8.0,"d"],[15.57,238.02,5.7,5.0,"d"],[9.76,234.11,5.3,4.5,"d"],[4.13,229.94,5.0,4.0,"d"],[-1.24,225.55,5.0,4.0,"d"],[-6.54,220.96,5.0,4.0,"d"],[-25.93,206.73,6.4,6.0,"d"],[-21.4,211.65,6.4,6.0,"d"],[-39.54,196.54,5.3,4.5,"d"],[-45.06,192.24,5.0,4.0,"d"],[-50.39,187.67,5.0,4.0,"d"],[-56.33,182.28,5.7,5.0,"d"],[-64.2,177.78,6.4,6.0,"d"],[-70.68,171.43,5.7,5.0,"d"],[-77.33,166.95,5.0,4.0,"d"],[-84.7,161.79,5.0,4.0,"d"],[-91.48,155.84,5.0,4.0,"d"],[-99.19,151.1,5.0,4.0,"d"],[-104.99,145.5,5.0,4.0,"d"],[45.01,241.04,5.0,4.0,"d"],[39.76,236.04,5.0,4.0,"d"],[34.94,232.46,5.0,4.0,"d"],[30.11,228.9,5.0,4.0,"d"],[23.93,223.84,5.3,4.5,"d"],[18.11,219.91,5.3,4.5,"d"],[13.35,216.15,7.1,7.0,"d"],[8.61,212.44,7.1,7.0,"d"],[-4.71,202.03,5.0,4.0,"d"],[-9.49,198.43,5.0,4.0,"d"],[-15.04,194.07,6.1,5.5,"d"],[-20.78,190.07,5.7,5.0,"d"],[-41.9,174.89,5.0,4.0,"d"],[-52.34,167.15,5.7,5.0,"d"],[105.19,281.92,5.7,5.0,"d"],[97.56,276.34,6.8,6.5,"d"],[80.46,264.12,6.4,6.0,"d"],[70.15,255.96,7.1,7.0,"d"],[-110.39,141.04,6.4,6.0,"d"],[-133.83,125.61,5.7,5.0,"d"],[-116.42,137.4,5.0,4.0,"d"],[-124.84,131.98,5.0,4.0,"d"],[-288.25,5.5,5.0,4.0,"d"],[-298.52,-0.79,7.1,7.0,"d"],[-304.27,-5.05,7.1,7.0,"d"],[-312.16,-9.57,7.1,7.0,"d"],[-318.63,-15.94,5.7,5.0,"d"],[-327.25,-21.06,5.7,5.0,"d"],[-335.99,-27.73,6.4,6.0,"d"],[-343.36,-34.53,6.4,6.0,"d"],[-142.32,97.04,7.1,7.0,"d"],[-147.12,93.45,7.1,7.0,"d"],[-151.43,90.86,7.9,8.0,"d"],[-157.89,85.97,7.9,8.0,"d"],[-166.84,81.42,8.6,9.0,"d"],[-172.0,76.86,6.4,6.0,"d"],[-177.35,72.34,6.1,5.5,"d"],[-182.15,68.73,5.7,5.0,"d"],[-187.57,64.16,5.7,5.0,"d"],[-194.76,59.18,6.4,6.0,"d"],[-232.4,24.29,7.1,7.0,"d"],[-237.15,20.64,7.1,7.0,"d"],[-241.92,16.99,6.4,6.0,"d"],[-255.32,8.19,5.7,5.0,"d"],[-289.86,-16.14,11.5,13.0,"d"],[-301.79,-26.62,7.9,8.0,"d"],[-312.92,-35.14,8.6,9.0,"d"],[-317.68,-38.79,7.1,7.0,"d"],[57.92,232.51,7.1,7.0,"d"],[86.6,197.8,5.0,4.0,"d"],[93.4,192.3,5.0,4.0,"d"],[98.92,178.49,5.0,4.0,"d"],[109.34,166.09,5.7,5.0,"d"],[111.95,161.79,5.7,5.0,"d"],[115.14,157.95,5.0,4.0,"d"],[120.01,151.58,5.0,4.0,"d"],[133.39,135.56,4.6,3.5,"d"],[148.51,114.31,6.4,6.0,"d"],[153.25,107.95,5.7,5.0,"d"],[189.51,73.54,5.0,4.0,"d"],[194.36,68.61,5.0,4.0,"d"],[198.34,65.56,5.0,4.0,"d"],[205.06,58.08,9.6,8.0,"p"],[90.56,217.17,5.7,5.0,"d"],[94.11,212.41,5.0,4.0,"d"],[103.37,199.23,4.3,3.0,"d"],[106.84,195.48,4.3,3.0,"d"],[109.65,191.34,4.3,3.0,"d"],[112.06,186.91,4.3,3.0,"d"],[117.51,180.98,4.3,3.0,"d"],[125.47,169.58,4.6,3.5,"d"],[129.18,164.88,4.6,3.5,"d"],[132.55,161.16,4.6,3.5,"d"],[136.18,156.38,5.0,4.0,"d"],[140.49,149.6,5.0,4.0,"d"],[144.21,144.9,5.0,4.0,"d"],[148.07,138.93,5.0,4.0,"d"],[152.94,132.59,4.6,3.5,"d"],[185.74,98.57,5.0,4.0,"d"],[191.25,93.33,5.3,4.5,"d"],[194.57,89.55,5.0,4.0,"d"],[201.03,84.89,5.0,4.0,"d"],[208.57,77.35,5.7,5.0,"d"],[213.07,72.78,9.0,6.0,"c"],[221.35,65.08,5.7,5.0,"d"],[226.08,59.84,6.4,6.0,"d"],[234.87,49.69,9.0,6.0,"c"],[241.01,43.54,9.0,6.0,"c"],[240.31,13.95,9.6,8.0,"p"],[242.76,10.0,8.9,7.0,"p"],[245.29,3.46,8.2,6.0,"p"],[273.44,-48.81,5.0,4.0,"d"],[276.11,-54.2,5.0,4.0,"d"],[252.9,27.56,5.7,5.0,"d"],[256.17,22.24,5.7,5.0,"d"],[267.38,0.65,8.9,7.0,"p"],[272.98,-10.2,5.7,5.0,"d"],[275.69,-15.41,5.7,5.0,"d"],[278.49,-20.72,5.0,4.0,"d"],[280.86,-25.13,5.7,5.0,"d"],[284.05,-33.8,5.3,4.5,"d"],[286.69,-39.19,5.3,4.5,"d"],[289.5,-45.6,5.7,5.0,"d"],[296.64,-56.55,5.7,5.0,"d"],[298.8,-59.54,5.7,5.0,"d"],[302.84,-63.7,5.7,5.0,"d"],[305.45,-65.23,5.7,5.0,"d"],[350.44,-67.53,5.0,4.0,"d"],[355.43,-67.73,5.0,4.0,"d"],[362.39,-66.99,5.7,5.0,"d"],[367.84,-65.61,5.7,5.0,"d"],[372.92,-61.19,5.7,5.0,"d"],[378.82,-56.23,5.3,4.5,"d"],[383.59,-52.54,5.3,4.5,"d"],[388.34,-48.88,5.3,4.5,"d"],[392.46,-46.01,7.6,6.0,"e"],[299.02,-83.51,8.2,6.0,"p"],[307.07,-85.42,8.2,6.0,"p"],[314.34,-86.41,8.2,6.0,"p"],[321.94,-86.72,8.2,6.0,"p"],[328.94,-86.62,8.2,6.0,"p"],[335.18,-86.35,8.2,6.0,"p"],[341.98,-86.49,8.2,6.0,"p"],[349.32,-86.81,8.2,6.0,"p"],[357.93,-87.21,8.2,6.0,"p"],[367.48,-86.03,8.2,6.0,"p"],[-220.16,40.8,7.1,7.0,"d"],[-185.1,-5.5,7.1,7.0,"d"],[-175.65,-18.43,5.7,5.0,"d"],[-170.96,-24.92,5.0,4.0,"d"],[-164.56,-32.61,5.0,4.0,"d"],[-153.47,-46.79,5.0,4.0,"d"],[-148.73,-54.47,6.4,6.0,"d"],[-135.27,-70.67,5.7,5.0,"d"],[-131.65,-75.45,5.0,4.0,"d"],[-119.34,-93.69,5.0,4.0,"d"],[-114.9,-99.09,5.0,4.0,"d"],[-110.3,-104.4,6.4,6.0,"d"],[-97.13,-123.26,5.3,4.5,"d"],[-92.7,-128.69,5.7,5.0,"d"],[-201.55,42.19,5.3,4.5,"d"],[-196.34,35.47,5.0,4.0,"d"],[-191.09,30.03,5.3,4.5,"d"],[-179.73,13.55,5.7,5.0,"d"],[-174.98,7.11,5.3,4.5,"d"],[-159.84,-12.77,4.6,3.5,"d"],[-153.93,-19.57,4.6,3.5,"d"],[-150.24,-24.31,4.6,3.5,"d"],[-147.34,-28.89,5.0,4.0,"d"],[-142.67,-34.88,5.0,4.0,"d"],[-138.41,-41.79,4.6,3.5,"d"],[-134.85,-46.53,4.6,3.5,"d"],[-131.23,-51.33,5.0,4.0,"d"],[-123.38,-59.95,8.5,7.0,"e"],[-116.59,-70.32,4.6,3.5,"d"],[-112.07,-75.05,4.6,3.5,"d"],[-107.99,-82.13,4.6,3.5,"d"],[-105.3,-85.61,4.6,3.5,"d"],[-101.15,-91.25,4.6,3.5,"d"],[-95.63,-97.11,4.6,3.5,"d"],[-89.83,-104.64,4.6,3.5,"d"],[-85.11,-112.48,4.6,3.5,"d"],[-79.8,-117.73,4.6,3.5,"d"],[-75.33,-125.64,4.6,3.5,"d"],[-71.92,-129.83,5.0,4.0,"d"],[-120.44,-57.0,8.5,7.0,"e"],[-106.28,-76.34,5.0,4.0,"d"],[-100.92,-83.55,5.0,4.0,"d"],[-89.85,-97.77,6.7,5.0,"e"],[-84.24,-105.44,4.6,3.5,"d"],[-78.64,-113.11,5.0,4.0,"d"],[-67.45,-128.47,5.7,5.0,"d"],[-64.13,-138.85,4.6,3.5,"d"],[-59.77,-144.33,4.6,3.5,"d"],[-54.09,-151.95,4.6,3.5,"d"],[-51.06,-157.8,4.6,3.5,"d"],[-43.03,-168.02,5.0,4.0,"d"],[-37.61,-173.95,5.0,4.0,"d"],[-33.14,-181.84,4.6,3.5,"d"],[-27.9,-187.92,5.7,5.0,"d"],[-23.83,-194.23,5.3,4.5,"d"],[-18.49,-200.89,5.0,4.0,"d"],[-14.55,-206.69,5.7,5.0,"d"],[-63.72,-132.29,5.0,4.0,"d"],[-58.39,-139.54,5.0,4.0,"d"],[-54.55,-145.42,5.0,4.0,"d"],[-49.66,-151.75,5.0,4.0,"d"],[-40.59,-162.45,5.3,4.5,"d"],[-34.57,-171.66,5.0,4.0,"d"],[-26.45,-181.82,6.4,6.0,"d"],[-23.07,-187.41,5.7,5.0,"d"],[-18.41,-192.03,5.3,4.5,"d"],[-12.65,-199.67,7.1,7.0,"d"],[-8.61,-213.61,5.7,5.0,"d"],[-2.23,-221.37,6.4,6.0,"d"],[1.62,-227.23,5.7,5.0,"d"],[6.58,-233.51,5.7,5.0,"d"],[12.17,-239.35,5.0,4.0,"d"],[16.43,-246.15,5.7,5.0,"d"],[20.79,-252.8,5.0,4.0,"d"],[-9.05,-207.66,6.4,6.0,"d"],[-2.34,-215.18,5.7,5.0,"d"],[1.24,-220.01,5.7,5.0,"d"],[5.94,-227.73,6.4,6.0,"d"],[19.98,-244.75,7.9,8.0,"d"],[-20.35,-222.57,5.0,4.0,"d"],[-16.54,-228.4,5.0,4.0,"d"],[-12.62,-234.19,5.0,4.0,"d"],[-7.41,-240.29,5.0,4.0,"d"],[-1.85,-246.52,5.0,4.0,"d"],[1.96,-251.96,5.7,5.0,"d"],[6.78,-259.74,5.7,5.0,"d"],[10.36,-264.53,5.0,4.0,"d"],[7.22,-273.21,5.0,4.0,"d"],[1.79,-277.61,5.0,4.0,"d"],[-4.8,-283.83,5.0,4.0,"d"],[-11.87,-287.81,5.0,4.0,"d"],[-26.17,-305.32,5.0,4.0,"d"],[-29.69,-311.61,5.0,4.0,"d"],[-41.7,-333.61,13.0,12.0,"e"],[-47.61,-344.06,9.4,8.0,"e"],[-51.78,-353.18,10.3,9.0,"e"],[-55.69,-360.23,8.5,7.0,"e"],[-64.88,-369.48,7.6,6.0,"e"],[-13.08,-323.23,6.7,5.0,"e"],[-21.15,-335.8,5.3,4.5,"d"],[-24.18,-345.55,7.9,8.0,"d"],[-28.61,-354.52,10.3,9.0,"e"],[-37.69,-369.98,9.4,8.0,"e"],[-42.83,-376.72,8.5,7.0,"e"],[-50.17,-384.21,6.4,6.0,"d"],[-35.2,-364.02,8.6,9.0,"d"],[220.78,-315.38,8.5,7.0,"e"],[216.87,-309.59,8.6,9.0,"d"],[210.02,-302.24,7.1,7.0,"d"],[204.72,-293.65,9.3,10.0,"d"],[216.72,-316.02,4.6,4.0,"r"],[211.32,-307.57,5.8,4.0,"e"],[204.94,-299.86,5.8,4.0,"e"],[206.13,-326.86,7.6,6.0,"e"],[199.87,-321.56,6.4,6.0,"d"],[192.66,-311.98,5.7,5.0,"d"],[187.12,-306.2,5.0,4.0,"d"],[206.6,-289.62,8.6,9.0,"d"],[213.34,-285.29,6.4,6.0,"d"],[221.82,-278.17,7.1,7.0,"d"],[229.7,-273.69,9.6,8.0,"p"],[215.08,-280.95,5.0,4.0,"d"],[218.7,-277.37,5.0,4.0,"d"],[223.44,-273.68,5.0,4.0,"d"],[281.92,-233.67,9.0,6.0,"c"],[286.45,-228.87,6.7,7.0,"r"],[290.73,-226.19,5.0,4.0,"d"],[300.25,-219.96,7.9,8.0,"d"],[306.4,-215.19,8.6,9.0,"d"],[311.21,-211.6,7.9,8.0,"d"],[283.05,-227.63,5.0,4.0,"d"],[285.97,-224.85,5.0,4.0,"d"],[290.45,-222.29,5.0,4.0,"d"],[293.45,-220.52,5.0,4.0,"d"],[297.26,-217.22,5.0,4.0,"d"],[302.23,-213.85,5.0,4.0,"d"],[308.47,-209.67,5.0,4.0,"d"],[295.27,-206.88,5.7,5.0,"d"],[298.92,-203.8,5.7,5.0,"d"],[302.48,-200.23,5.7,5.0,"d"],[306.37,-197.08,5.7,5.0,"d"]]
 const STREETS=[0,324,325,326,327,6,4,304,305,5,1,301,303].map(i=>D.roads[i][1])
 const streetSide=(x,z)=>STREETS.some(p=>p.some((q,i)=>{if(!i)return false;const [a,b]=p[i-1],[c,d]=q,L=(c-a)**2+(d-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/L));return Math.hypot(x-a-(c-a)*t,z-b-(d-b)*t)<14.8}))||Math.hypot((x-250.5)/21,(z+245)/20)<1
 D.trees=D.trees.filter(([x,z])=>!streetSide(x,z))
 // 안쪽 나무(길에서 15m 넘게 떨어진 곳)도 항공사진에서 읽은 자리와 수관 폭으로 바꾼다(2026-12-30).
 // 여덟 글자가 한 그루다: x 셋, z 셋(0.25m 단위), 수관 폭 하나(1/3m 단위), 종류 하나. 빽빽한 숲 안쪽은 수관 덩이를 나눈 추정이다.
 const INLAND='27e1wrxd1xl0ckxd1ib2u9xp2gc0t6xd2as1sbxd1ye0f5xd29i1szxd2701xwxd0qp28gxp23025mxd21m26yxd1q41quxd1p51pzxd0ha1y5xp1jn29gxd13521oxd0w82dnxp25322dxd1hd2rrxp0mz29jxp2jq16axp0j11ywxp0rk26gxp0u5282xp11h22zxd14y2k7xp2gw1kgxd2ad1v5xd23w1tnxd1hz2byxd1wi0bkxd1172kbxp2ja1ifxd10k21txd0l72anxp1ev0obxd2140fuxd1el0qnxd0871zqxp1au0foxp1fi2rjxp1sk0fkxd18o2lgxd2id1ljxd2iq0szxd1c32pnxp0y70qixp0o3127xd1q60kjxd0mq23jxp15921uxd16i2k0xp17j2odxp2e41r2xd0ux2goxp20n27axd10f2jmxp1pm0m0xd0k925axp0d521vxp1os07zxd2mo149xd1e629rxd2bu1sgxd13128wxp1md2muxd2d21qbxm11v2iaxp1tb0dnxd11e0n5xp0ho21pxp0fs21wxp0ho1vpxd28o1wjxd0e2211xd1d52h5xd0sb2a4xp1ky2bcxd0pe10lxp1060oxxp2kp107xd13s27xxp26e1waxd1hd2cxxp2eb0ooxd24s209xd0ab1i4xd0ws2hpxp1dw2s0xp14g26gxm1g80pjxd0q30zrxd2ik1kdxd0vw0t2xp0xr2cfxp0ja29mxp16j0hhxp1a52l3xd0g922uxp1rv0afxd10w2bvxp2ke14bxd2791zwxd2fp1p1xd1ou1v8xd18s0ioxp2lu1gxxd1k62ccxd1kw2trxp09e1tsxp1s908gxd2022a1xd1tl0g4xd1ib2emxd2lr0v2xd1kf05txd2i20unxd0f7245xp1hk03vxd1hl05zxd0q12azxp2iw15axd1hw29yxd2mm1eyxd1ya0h0xd1nx2qdxd1ck0a7xp2eb0r5xd15y2gnxd0yu2axxp14z2fhxp1u80ejxd0w80vexd1yj1rfxd23821nxd0oj24hxp2m1107xd1qq1rpxd0po1xxxd1x22cwxd12y2lixp14o2moxd2ca19kxd27g1paxd1cu2buxd1ge2e9xd1ze0e3xd0ln29jxp2rs13rxd2l01i8xd1rj2ljxp12s244xd25r0qrxd1dc25rxd1k42qexd1uc0chxd0lx22wxp18d2ozxp1if2rzxp0da1eixd1j52djxd2nf103xd07n1xsxp0y32fmxp2961pxxd1sx2hvxd1n22rexp0mc26txp24e240xd0g61zsxp17o2i3xd2o80x3xd13y22exm0qn25nxp1wc0fzxd0x829qxp0uh2fpxp2mw0w1xd2oc1ctxd0k3242xp0xz2hzxp11912gxd0e31xbxp1ib1m4xd1yv2b2xd24p17qxd1kb20sxd1vp2cuxd18x0eixp1kf2pcxd1ev09yxd15v0j1xd0hq23pxp1r92k6xd1jz2nbxp1lg2qqxp0xk0sjxp09220wxp0og2acxp2aq1boxd17w20ixd2q515qxd1in2t3xp1bv2quxp24d1sdxp0ws0rtxp26q1uzxp0qn2byxp0y72dtxp1162g1xp2a41ovxm1rb06vxd1fn1fqxd0s028mxd1f808hxd20e23bxd19l0cxxp22s1zcxd26e0kwxd1yp13ixd26x1rjxp0791usxd0vo28ixp15v2ihxd1px2nnxd26n1tuxd2bs0zvxd2gm1ocxd0de25txp0ue2cjxd2hs0rkxd1qc06exd2jg10hxd15z2nnxp1vq0cjxd1470k3xd2d31t2xd13a2i2xp0kl15vxd1vj18sxd0fg279xp1pr0hwxd24h0prxp1lc06vxd1lx2suxd1gy0vlxd2n10xxxd25g0kcxd28g1cpxd1vh0arxd15g24vxm0zt2gmxd1b10eexp2f90s4xd0cb241xp1l72lnxp0921j7xp0cm20jxp0nq26gxd1gm05axd2kc0u3xd2as0z7xd0j220yxp1fc2ssxp1zu0kexd0mg28ixp0wg2f8xp0wy0tixd1bv2gwxd2b11ttxd12d2gexd1fp067xd2lq0wuxd1iz1k7xd1nf1txxd0lj27uxp20q0i2xd0ya1o0xd0ro2c3xp1i42qoxp0ju1w4xp1ar2hbxd11x2dexp25p1saxd2pq0y4xd2r70zwxd1i61z7xd0de24rxp26b18oxd17m0irwp1io17zwd2e21ggwd1fs0b8wd1sq0jhwd0m225lwd0uw2bawp0ze2fdwp1280mjwd1eb0n7wd15q12bwd1ic23rwd17125xwm0mw2bewd0za2j5wp17m2kxwp1dd2qywp0kd26dwp1tb0i2wd1jp1l9wd11c201wd2dr0nnwd12n1zawd0aa21vwp1ds2jqwd1qn0lrwd1t10ubwd2j31gzwd22n23xwd1272krwp1nx05rvd2kf1h6vd09v1v0vd22b20hvd0yp2gyvp0yt0pavp0no13mvd2os13tvd0vw2ggvd2181xjvd28k1ymvd0y921kvp0h525evd16x2gxvp18x2hzvd2aj0tzvp1ku1kgvd0ha293vd1j604jvd2lt0ydvd1ad1jxvr23s1zpvp25j0povd26j1pyvp0et1y4vd2h41mkvd0ue2advp0t52anvp1342eivp10k2f8vp1a02okvp1d72pxvd0pt251vp2gp0pxud0ne2chup1s40hbud20c1wsup0ld16qud0b41gqud10x0o7ud0i51zuup1an2ncud1oj0glud2240htud1p111cud1z21owud2hk0stud2oz104ud0751ypup15a272up0zh2dzup1a22mcup0lg14pud2p114qud2141ndud13x20bud15d2ldud2fi1lytd1b022utd21328otd10x1xytd0z22cxtp1sm2jqtd17t0estp1r30nitd0zz0nutp2v8137td11e14ntd2qc14qtd2e31hotd16i2m9td2ce110td1nw2pctp1kb2s6td2uk13vtd2i616ztp1ni04tsd1300lmsd2fl0q3sd1vv133sd2r318csd2k61jrsd23y22msd0g725msd0pl27isd2gu0r9sd0zh12osd0ix1wksd2kq0yzsd2a40zysd1cw2s1sp1p4059sd1hb0cssd1qh1cksd0uq2dosp1qb2l5sd1a50j7sp2p20z1sd2ma11xsr2jj1kksd2961uksd0z9212sd21v22csd10e233sd16k0g7sp28r10psd2d316ysd0k520lsp0dy22tsd0y529zsd1sp0wosd1sl0ydsd0b5231sp1ev072sd1wy0gtsd19724gsm1520hxsp2ki0vosd1qx0z3sd1lk17wsd25u1ejsd2jt1g3sd1xs1scsd1de1w5sd0as1y9sd1531y9sd1lv1zksd0e223psd0vx29usp1s82kksd1hp2t1rp2jb0u4rd14212qrd2cz12yrd1gy1cird0k628hrp0p11acrd0741wrrp1d92igrp2jh0vdrd1ug1u7rd11c0m7rd1n60sird0wn0yard1hj1brrd0z31n0rd0fa20rrp0hz251rp1j62b6rd0tl2d5rp2mb1c5rd0mt24rrp0sg2bhrp0sl2cjrp0qa2darp1ej0bird2670jcrd21e0x1rd2i40ytrd0mc14nrd1qd1ajrm2nk1e4rd0hp1tzrd0eq1wbrd1o51wwrd1gj229rd13z250rm1rp1dnqd2g61mkqd0871twqd10220eqd11m213qd10v2h0qp14w2hsqd23k0gjqd1ke181qd0e626kqp1oi070qd2mk1d6qd1pj1oeqp0lg187qd0mn18xqd0vo1fuqd08f1ycqp0pd2daqp2tt13dqd2ip1j7qd1691z9qd2q2103qd0ea1zrqd28w1mzqm0hd1z8qd1qz2mmqp1pg06mqp1or0juqd0wq0ugqd0we0x2qd2d11rfqm208290qd1p20j2qd1xu0osqd2n716dqp0bk1uzqp0z7226qd1mv2qgqp2ix0rppd2ae0vkpd248108pd0nq19lpd22d1nypd2dx1o3pd2a21q8pm2c81tppd0im1xfpd2091xqpd0z11zkpd1iy202pd1or2ohpd2i310dpd1om1cvpm2ln1f0pp0jy21fpd0zm2bppd13x2k8pd1jr2kvpd1w30dvpd1yp0pipd2sf0zxpd2ay10vpd1l516xpd1521g8pd1zc1wypd0v029app0r62dcpd1br2icpp1eo0s3pd28o15ipd2mf1fupd18u1krpd1co2oapd2dv17opd1931e3pd2bf1phpm0iu22wpd1bq243pd2e616ypd1zo0rmpd1d10t4pd2be12zpd1ju130pd1j019rpd1fn1m6pd0wo2bbpp1id2pspd1iq067pd1uz0f9pd1un0t6pd1v9145pm1gd1d8pd1xf2bzpd1ox2pfpd1oi0qyod1ym0unod2rp0z3od0wj1e7od2fc1gjod1qq1kaod1fz2tfop1pk09hop2kr0t5od1fa0x8od2hq1ckod2er1h3od1ax2mdod1fr1e2od1ay1fcod0f622vod2cp0phod2nd0uwod21d0y2od26l0ydod1zk0ygom0bj1u7od0sm1wwod1yu22kod0fq24xod0gm288op1gn2jbop1ox2mnod1xn0b8od1ia0ugod23k0zqod2bk1reod0xe20tod0p128yop1tq0bpod2i40tood2ml0zdod23d20iod0i926nod1xx2beod1fc2dcod1r7098od1s30iaod28n0tjod1s60vpod1kb0x0od2l615hod1ph1brom2kc1f6od212223od17w25iom1et2dvod0zq2hlop1gr2q6od16x20vnd1lf0vnnd1hh0wind26l147nd1yh19vnd17a234nm2rr11fnr27w1qfnd08d1t4nd13r2gtnp1t807tnd1nt0hqnd1pz0psnd21s0uqnd2580xcnd25t0xsnd1fi0y5nd27b0yxnd24r0zind0l0215np18c21fnd1dk2d1nd0sn2ddnp1t5098nd20f0gxnd1wy11qnm1fg121nr1ba12and1we12bnm27814ond1jo1j3nd2fv1l7nd0y51zsnp0am20vnd18n2jcnp1812msnd1gh06snd1ua0hnnd2n811tnr0z414ond0dv1dmnd1xa1qond25l1rfnd22o1u3nd09f1wwnp0jq27anp0ra2b7np19u2hcnd1742j0nd1an2qqnp2d70r1nd1iy0wfnd1dy1gdnd0g71svnd08x1w9nd1ip1ycnd1g02qand2qm0ypmd20l0eymp1pq0o7md1py0r4md20q0txmd1sz172md0kl17nmd2k81b7md0vt1dvmd2gx1g2md1h61k2md2em1mzmd24u1uwmd21z1z0md1xp21omd1o523imd0gb247md1j805mmd1r90mmmd1wp0u0md1ps0zmmd2gd10tmd2a0114md2bk191md1nb1esmm2a51tump0in28qmp1462iumd1eb0czmd218114md0ze1lqmd0b91z2md0xd2d9mp1c22rqmp1qj09rmd1na0ihmd1mt0j1md2aa0lpmd1ht0ngmd2250nrmd2ef0wqmd1za11zmd1j2163mr2l91bsmd0bu1fomd1ss1hbmd12n1i1md07t1kimd0pm1p7md1ak25fmd0j7268mp0yd2jgmp1jg2onmp1qk22bmd0ko22qmd1ic2kgmp1sn09xmd2fm0owmd0vb0u3mp2u1116mr1e42dhmd1gv2ikmd1iy2kxmp2160mhmd2160n7md2j30z7md27s157md1rr1c5md0tq1camd13j1jjmd2fj1kimd2661qxmd219256md16427emd1a72aqmd1ge2d3md19p2jamd1uu0nrmd1lo0u0md1v60vymd1ge1bvmr0d91vsmd0bc240md17z24lmm0hy289md12m2j7md21l0p8ld1dr0zxlr29k0ucld22x0vkld1ye0zylm16m11ild1tv16ulm29r1dhld1p623nld11b2erld1s42mlld1tk0myld2py11llr2su16dld1i9195ld1y31agld2ib1huld29c1rnld0ci1v8ld0g71xtld0bk1xxld1kj2uqld1np076ld1uw0brlp2030d0ld1300k4lp12j0kold29y0t6ld20s0xolm1qc103ld1ne108ld11b16kld1jq18wld0ut1eild17h1sbld1tx1tild1le1uzld0e81vpld21a1ylld0d11z7ld0lp21mlp0it252lp13n2f4ld14q2jbld1e7093ld20g0lxlp2eq0q3ld2d60vsld2qz11ilr2ss14fld2o016jlp0cd1f0ld0ur1rcld14r1z0lp0q826qlp1f127ild12u2h7lp1202h8ld1gk2sslp1cw0lild1xw0q8ld1hz1l6ld27s1reld1mb0jqld2lr0tild1j80xtld22814xld1x516wld1hs19sld1uo1f4ld1551hgld2de1nmld2ai1nwlm1fv1pyld1cp1xsld0f91ztlp1bd2jalp1o00j7kd1sf0pvkd1pe0xykr1af1bykd2c71pfkm1rv1s7kd16j24dkm1nn2nfkd1d808hkd1e70apkd1yz0jfkd1e412skr19x14lkd2ba1amkd2l01dtkd1uz1eekp2kd1eekd0xc1f0kd1zz1lzkd1eb1ntkd0fz1ubkd0cg1xjkd1rv1yhkd1x121jkd0mk226kp19x24tkm1ll260kd1bx2nxkp1lr2uokd1ub0r8kd1ip0z6kd2p111jkr1ud152kd2na1cmkd1g81eukd2he1irkd13e1lkkd1k21rbkd1we2dhkd1ef2hmkd1yy0gbkd29e135kd29513ykd2hf16ekd1zd1pnkd0je1tjkd0i420nkp14m23ekm0j6244kp0vh2f5kp1l92mskd1l32pvkd1tp0lekd1jf146kd0ij1urkd0cb22zkp0x62e5kd1dq0sdkd2ma0tvkd0w00udkp2dv12xkp2o514wkd1om18ckd16j1cykd0fl1mqkd1vs1u3kd0ht22skd1eh2pbkp24j0owkp1ih0vvkd1h90xgkd2l1120kr2ta140kd10y1ackd1gp1kpkd16f20bkd1p021zkd1242f4kd17m2jlkd1hr0bokd1t80xmkd1g611pkd2hc12ckr2sd16tkd1i61abkd1el1fwkd2cs1ovkm0g21w1kd2al1wakd0dt1yykp1eb20tkd1b1242kd174246km1dv2b5kd1790fejp16e131jd2gb174jd2p617mjp1s818cjd2dq1ipjd1k21k8jd0r229tjd1b42kyjd1ew2q8jd1ps08qjd1g20o2jd1l70qljr1o40rnjd1z90shjd1lz0utjd1ig0wyjd1gl0x3jr1iv10vjd2up117jr2fh1f2jd2dt1f4jd1hj1jijd2ar1kzjd0nq1vijd08e1vmjd09v1w1jd2af1x6jd10i1z5jd1r61zajd0ae22pjp1iy2r8jd1qr0q4jr1r70xpjd2ak139jd0lu15yjd1gr1b5jd2d11hyjd1301k9jd10n1wjjd15u1zxjd0kn21qjd13e25jjd0my261jd1gn28ijd0p32bujp0vy2i6jd1tm2injd1h82jsjp1jl2k6jd1682l0jd1pg2lyjd1pg2oqjd20w0j2jd2fp0rajd1to15vjd17e17mjd1ci19pjd15v1amjr1ma1tbjr27g1thjd1ah1vrjd1ca2atjd0yy2g5jp1qm0mtjd2jw0zcjd2nl13pjd0um1cgjd2cu1gsjd2931o2jm2511tfjr08x1z0jp0dj20djd16f26kjm0w60weid0lx2byid1fk2ekid1oy0i5id1lg0kzid1fg0nmid2g60paip2op0vsid2qe0x0id1yx0z2im2sw15eid2lt15pip2f716fid2nd179ip2o717vip2ot18dip14z1bsid1h01dxid2ez1fgid0cs1fsid2b91nqim16s1rrid1vs1s8id16u1ssid1my1t7id0g420zid21e217id11b23yip0nw25aid18626tim0xo2iwid19c2n2id1ko2oaip1go0mnid1ry0peid1i50y7id1sb0z9id0ss1boid1nh1e3im2g91feid1lz1g9im20p1mlid0dz1muid29o1nhim2bc1qaim1hl1qiid1ja1sqid1sg1xpid1a3236im1u52hzid1b02llid17t0hsid2cc1mwid2aj1n6im2071q9id1io1s9id1ao1soid0a31xnid0bd1ztid0bq22hid0ox25pid16n27rip1yb2aaid1e107fip1ql08yid1u70neid1hd0o0ip1x00pmid2c60z3id1xb115im0js16bid2if1cwid1hg1dcid1ow1epid1kh1plid1841srid1fz1ssid0b11t8id28i1uuid1jg1xfid0gp27eid0t729sip0tw2bqip1gl2pbip1lu0kdid21x0ofid2dh0poid2430zbid2of11oir1ml12zid2u014sid2ob15wip20t16aid15k1c9id26j1eqid2bs1mmid0qm1nqid2aw1ohim0771spip2641ugip1ef1v4id1gc1wxid0d21xqid1e41y2id0h920vip16v22eim0em278id0ow27sid1gk2bkid10u2cqip11o2lkid1n92o5id1m62rfip1780gshp27y0l8hd2cr0othd2bz0owhd2h60zthd2ee12dhd1ex13ahd1oo1gohd0841juhd12j1l1hd0je1o8hd27x1okhm19l1uyhd0iz27qhp1132dehp1mo2nwhd1ai2p8hd1dx09nhd1p009vhd2950llhd2ji0s3hd1v80suhd2o20ychd2hp0zehd0yv125hd1c912zhd2l11fihp0yi1p6hd2561qyhd0f11yxhp0hr268hd22k27khd0ma2aqhd1b32gjhp1972johd1ic055hd1va09fhd1zp0l7hd1nh0qfhr20c0rbhd1uj0s7hd2aj0x1hd1q30x3hr1ip13qhd0mk15jhd2rs177hd1831aehd1u61fthd29t1mmhm1js1szhd1gt1vphd0l21w5hp0zk1z2hd13y23ohm0e425hhp1d62aehd1gz2b0hd1g20dthp0zu0q7hp1mj0qphr1j20vlhd2pp0zehd1860zshd10f12dhp2p016chd2h6172hp1sn17nhd2gj1gjhd1hc1i2hd2jg1juhr08g1kihd1kk1t0hd1ol22vhd1iq24fhd1h228whd0i629ahp0z42i8hp19k2ilhd1u80atgd1h10blgd1i20tkgd1ji0wsgd23v12mgd1tl18hgm11z190gd1621cigd1a71dogd1861ekgd0cx1f9gd1ml1fhgm27i1s9gd25m1ungp0o41v3gd0ya1z4gd11z2ccgd1gr2cegp16p2ljgd0bx1gngd1ji20jgr09d221gd1a20eggp22h0fpgd1uo0gcgd13h0jfgd2ai0l1gd28m0l8gd20v0nsgd2370q6gd2jv0t1gd1cm0tzgd2lc0vtgd0vj0w0gd2pm0wggd1rd0wngd1px0ykgd1il12dgd0m017hgd2ks1j5gd2i01n3gd1d31tsgd2cr1u4gd1fn1wdgd1181x1gd11n1xcgd0jd2ajgd1zy0hhgd1si0ktgd1hb0n3gd2980p6gd1cw12qgd1z1149gd2t617fgd1hi188gr1cu199gd2hh1i6gd12e1iqgd2bx1obgm2be1orgm0g11thgd0ka1wrgp22f1y4gd0h0205gp0ne24bgp12p251gp0pl26hgp0jj282gd1eh2gmgd1e52q1gp1si074gp1sb09cgd1eo0c6gd1fz0cegd27o0khgp20i0o9gd1oy0p8gd2cu0v6gd1hb103gd2ss137gd2fl155gd2or16wgd2sl188gd0h319egp19i1a6gd2751eqgd2cv1iigd11x1l5gd2ad1ligd1wm1t1gd06w1t8gd0pc1wigd1gs22ygp0o127egd1fx28bgd0wq28ggd1422fygd1hm2jagd1m02pagp28f0lpgd1yn0qtgd13f1msgp1v30d4gd1uc0grgd1ym0s5gd2dt0w7gd2m50xmgr1hk0y4gd2jq122gr1ec144gd1co16fgd1m7178gd2d417tgd2s418rgd1a21cjgd1ay1kpgr0jq1pygd1sr1sqgd1981tjgd21z1u8gd0re1w5gd0ry1wkgd12j1y1gd29e1yqgd0ys20bgd15m235gm0nq24pgp12h2csgd14w2gtgd0yf2iqgp1rk2nbgd1lp2oigp19f2p2gd1fe0cmfd29a0mqfd1tp0o2fd2pl0x4fd1j70zufd1em10xfr1dt11jfd1e3120fd2nl14wfd1q81b6fm1fk1cmfd1al1e6fd2nm1f3fd18t1fdfd0fk1kyfd1f91oyfd19z1u8fd19m22mfm0ha27vfd0vz2b4fp1g22c6fd1hk0uefd1qk0xpfd28a1zcfd1si2izfp1rp0cgfd19x0frfp1oy0kjfd29t0l7fd1220lhfd2700lufd1gc107fd1i6124fd1kl16cfd0g61apfd1611g2fd1gj1gifd1cs1jjfd1rx1r3fd25u1xgfp14s1znfp0bx21ffd16l2g0fp1d62j8fp1kh2m3fd1q205mfd1n806pfd1so0apfd1zh0hafd1aq0jtfd1ok0kufd21g0o2fd2r30y9fd23w0ytfd1h20z8fd11313tfd29i14gfd1xc14wfd0ge1a5fp1ov1byfm2ih1gcfd07o1lnfd1ap1mkfd1ah1n0fd1j01tefd1en1tvfd1hd1vvfd0ou1w6fd1f01wzfd0b51xhfp12y1ycfd1dr1yifd13d1yofp16a23pfm0la24ofp0ez25tfd18j26efm0ua2effp14g2gafd14t2njfd1bl2otfp1mg2tsfp1r00bhfd1ft0edfd21o0gvfd27b0isfd1s30r6fd1j10ryfd1q90y3fd2sm0yrfd21q10lfd2re16tfd1aj17hfr0hf18yfp14k1bcfd2g51ekfd1ll1hcfm1rv1i9fp1o71n4fd1m61oafd2ev1qefd17e1rbfd07p1t2fd0dj1wafd0d81wpfd15f1zlfd1xe228fd192256fm0zz2apfp0wn2g1fp1cl2i7fp0wo2imfd10z2lafd1jt2mifp1hk2psfd1a52q9fp1jk2u0fd1n9062ed1pq0aced22s0h5ep29u0kled27q0mged1x10oced1u60ojed1r90ored1z90qged2f20qned1zn0qred1ij0sred1t90svep1kk0t0ed0v50vfep2p10waed2p10wved1hr0zced1fj0zned2pr148ed2s1156ed1dq15sed1c4173ed2bu1iced2i21iqed13y1n4ed28d1o0em0af1x7ed1h31xrep1001yqed09n1yzed0gn20wed0wo2gvep1ea2ifep1i12jked1hi2q9ep1pi2qced1qh0aved1ud0beep21b0e5ed1bg0kaed1el0m5ed1ey0meed2ak0pged1sg0rged1ky0tced1l00uied2qz0z7ed2a00z8ed29a0zmed20y0zxed1pa10eed2fp12fep1j112ped1p712ted1dd131ed1ig13aed29p13wed1c113xed1oa166ed0ib17wep1i01aved1g41b1er2gm1dled1mi1g4em2eg1jbed0b81qqed1v91rted2c11v6ed0r01vued1zm1wced0th1xred0w31zaed0l11zmed1fm21aed1he22nep17r23jem1u9258ed16825oem1zc28ted1x42e7ed1142e8ep10g2hoep1ex2i2ed1362k1ep0z32k7ed1op2rced1gi0dmed28s0m2ed1sr0tled2it0uned1x10v2ed1d9123ed1gv13med2pb15ted2py18xed1xf1aued2ms1bmed1pz1gied1ii1ijed2au1kfed0em1n5ed0b21tqed0961v9ed0dn1vded1bx1x4ed0zs2ijep1t60lued2ip127er2q417xed1h81ahed0d81rzep1tc1sued27p1uyer25f1ypep23i1z1ed18q2h9ed0zj2kfed1rv0d4ed1fn0mwed28w0o7ed1tl0qsed1tg0s9ed2n30udep1wt0uked1nz0z8ed1i7117ed2fc149ep21o156ed20s16ued2s217xed2qv19ied1991aqed15l1gmed1eu1oler17q1tned19o1tted1fe1uhed0az1uked0ag1vfed1b11w1ed21w1y0ed18h25eem1fk2cqed1ru2j8ed1jb06edd1di0bfdd1g90cxdd1o60fudd1vh0h2dd1o90imdd2fx0qrdp1kf0rkdd29c0t1dd1s00tudd1hx0vsdd2mp0wwdr0vn0x5dd1pl0x5dd1gh0xvdd2rl0xvdd2qg0xydd2sk115dd1gm122dd1d413gdd1dd15jdd0kl16mdd1s417tdp1lf1gndm09g1k9dd1b21m9dd14f1njdd15a1o7dd0y21otdd2b31qvdd28t1vedr24o1vqdd06u1vsdd1i31wbdd1si1yzdd1wh20cdd1li20rdp0aq23mdd0i029wdp1j32afdp1vb2budd1cm2j6dd22w0fwdd1zt0iedd28z0kidd27m0lrdd2850m4dd1fb0mndd1l70pldd2cg0qldd1l50s4dd1jp0sddd1si0xddr2kz0y1dd1e40yndd1e110edd1h7139dd2a7141dp0yl149dp10c14kdd1nu160dd2td164dd1jz174dd1hx18fdd25e18odd1ys191dd2rs196dd17w1bvdr2ek1didd2ez1dudd2nx1epdd1o21ibdd1211lndd20l1pxdr0881usdd2bl1vudd1xz22cdd21t238dp0ld23wdd1cb25sdd1ff2gydd15o2j9dd17i2lndd18q2mvdd1l92rpdp1zl0ctdd21o0efdd2200eodd21n0exdd22c0exdd22w0fcdd1wh0hidd1xt0igdd1by0kpdd1g40n2dd1qa0n7dd1vx0nxdd29m0okdd1wi0p3dd1rp0qudd0zd0qzdp1vs0sfdd1ii0todd1cb0uidd24j0w9dd24a0wkdd1fs0wrdd2s20yddd22q0yndd2cf10cdd1h9110dd2k6127dd1fa13rdd1do13zdd1ey147dd2r5150dd29216adp21n16bdd1qo16zdd18a186dr0if18gdp19t192dd19u1awdd1o21d8dm2ii1dddd2ed1eydp1cl1ftdd14g1h1dd1gn1hidd1iv1i1dd1i61isdd11o1jpdd1ts1lwdd1ll1m2dd14r1mudd1v41mwdp1l41oddd29t1qtdd0as1wddd0af1wpdd09z1zcdd15823ddm18923ydm1m8268dd22128odd1b62b9dd1002dcdp1t82ggdd1as2ildd19k2njdp1rf2nsdp1p92qpdd1mh2tbdd1gm0crcr20t0dlcd1zn0gbcd14k0jbcp1me0ndcd1vc0o8cd0yj0s0cp23l0v0cd1hw0vccd2o90vicd29g118cd2ja129cd2hx14hcd1ug176cm2bk18acd17i1a7cd1c61akcd17v1chcd27u1f9cd1ey1h4cd2l41hgcd1cj1ihcd1851lbcd2hl1nccd2f11ndcd1na1o6cd15w1oqcd2ai1plcm0he1qzcd18b1recd1sc1rzcd0if1sjcd0hw1tccd21n1ujcd28y1z9cd1dc1zycd0og26dcd0p128bcd1dw2hycd1a82j6cd1j92jpcd1jd2m3cd1dn08scd1oj096cd1d90aucd1dy0c5cp19t0drcr26l0iocd2860jdcp1uf0mdcd1uy0n8cd1uc0o1cd2hl0q7cd2110r7cd0ys0rlcd1m50stcd1iw0twcd1jf0uucd1qk0vscd24s0vwcd1qe0wccd2610wscd26r0xecd21e0yncd1v00z3cd1el0z4cd2cj0zjcd2cu0zrcd1i10zycd171115cd1fn117cd2hv12ecd2ao12fcd2g712wcd1b114xcd1ec151cd2fs15xcd0ix175cp1mu177cd1b9179cr0j717ecp1ta184cm1gx18gcd1zc19ecd24919wcd24m1a6cd24x1aecd0sx1aycd0tc1bkcd0u81bqcp1991bqcd1pz1e5cd17q1eacd2fk1efcd2gg1evcd1761f0cd1bu1f9cd2dy1flcp2n81fpcd16l1fscd2i21g2cd1s81hpcd11h1j2cd1cz1j5cd11u1jbcd2es1jmcd1bq1jncd1181k5cp1zc1lpcd14c1mmcp2fi1nccd14v1nwcd1yv1nycd1zk1o5cd1hq1p7cd1gu1udcd2c11uicd2811ujcd0le1ulcd2cg1umcd0ls1uwcd0pq1uwcd0ob1vtcd0gj1wjcr2az1wmcd1051xncd1fs1xzcd0cd1yocp1dr1zwcd1wz20xcp0c721ycd1p7233cd24e24tcd19v25gcp0h526tcd1up2cdcp0u02eucp0yl2eucp1342g1cd1tn2k6cd1tf2khcd1qn2ovcd1qe2p6cp1oz2r0cd1ay2racp1du08ccd1us0b4cd1hg0iqcd1470j3cp28c0kvcd1nx0ofcd21s0pucp2cl0q5cd2k40sfcd1mg0t2cd1ch0tgcd22o0ubcp1jp0vscd1zi0w3cd1rv0wxcd1j40x0cd0xb0zccd0xj0zrcd2go102cd2td103cd1ht11scd1jn124cd0mx14dcd2tb14pcd2n915bcd1b915jcd2f915jcd22615ncd10215tcd2qa16gcd2cg17ecd2s717ecd2nr187cp1us188cd0h51a4cp29x1bscp17d1fgcd1pk1g5cd08w1l8cd1nx1m6cd1hl1mpcd1me1mpcd1uv1nhcd15p1njcd18s1nncd0he1qicd0ua1rzcr1l91s3cp1sn1s9cd0i41svcd1cd1thcd0gx1umcd0qb1vbcd0i81wpcd0k91x7cd1d21xfcd1oa1xvcd2a11y1cd1151yscd1fb21ocd161231cm0lq26acp0ij27vcd0on29jcd0o12btcd0ve2i1cd1bf2mrcd17g2mzcd1g22pjcp1u90mqbd2df10cbd1ht1n0bd0ot1u8bd21t1v6bd16d24zbm0kw275bd1od04zbd1pp0b5bd23e0ftbd17u0h3bd1850hbbd21q0n3bd2280p7bp0w10rxbr29s0rybd1n80t9bd2340uobp1sj0uybd1r20x0bd26g0x4bd22d0xcbd0v80xibd2750xpbp0v30xzbd2340y5bd0w20z3bd2dn101bp1nh10rbd1cw10sbd1px11wbd1g912ibd24a12tbd10014cbd1cn14kbd2pi16dbd21e16pbd2qy16pbd2r2179bd1b3196bd1ph198bd2rl19xbd22j1bmbd1ij1bybd0ux1cxbd0s51d8bp1f81dibd1791ejbd1tk1fxbd2ia1h8bp1te1hbbd0zx1hwbd1df1iqbd1ag1lgbd1te1mbbd10e1mobp0aq1q9bd28l1r3bd1ef1s4bd1a71slbd0kp1u2bd1o31ufbd0mt1v5bd1gs1wrbd1nz1xnbp1451y9bp0c31yebd0uj1ylbd1de1zfbd0vn1zgbd2691zzbd1oa22jbd0k6230bd0t926bbp0jq26qbp16h28cbp1um2cqbp0ns2debp1hi2inbd1732msbd1882ppbd1pr05xbp1p40aqbd1qc0btbd1ff0d6bd1gg0e2bd1n40mcbd29u0oybd1us0p1bd1t80qkbd1ug0uhbd1c20uvbd0v30wwbd1jc11ybd16i12fbd1nm159bd2tg16wbd2rj17kbd0it17ybd1qt180bd1ae182bd17518xbd0hp19fbp0n219hbd16l19mbd1bw1a5bd2ar1ahbd10a1awbd18g1bmbd2301c6bd23h1cabd0wu1dqbd0u31e6bd1qc1egbd1pt1eobd1u51f5bd2hh1hkbd1d21hzbd19i1kubd1u31mxbd2e51n7bd2gl1nibd09z1q0bd18d1rrbd1981rwbd1d91tdbd0p81ugbd08m1unbd1eh1w3bd22a216bd1yg21zbp0p626xbp0oi28mbd1da28pbd0qg2a3bd0oi2dkbp10k2icbd1272lnbd1lc2o2bp1o508qad1ro0e5ad1r90evad27p0izad2900jzad22o0onap1of0owad1y60rpad1bv0uiad1wf0utad2qo0xdad2aw0xnad2400yfad0vp0yuad2se0z5ad23h0z6ad18k0z7ad2ih0zxad17r0zyad25q10vad1lw13fad2sz13lap24h13qad28o13uad203142ad1jb15fad2rd160ad10b162ad2qq169ad1dl16yad2qp16zad258179ad2by17had12f17iap1nt17wap1ug184am1bj18qad2c218qad1p118vap23z18zar24e199ad23s19jad1xw1baad22w1btad1x21c4ad1921c5ad1i91c5ad2481d7ad1v41dvad2oc1e4ad1vn1e8ad1bi1ezad1lh1f9ad1c51fiad1dq1fnad1bo1g2ad1u31gdad1kj1ggad1c81giad2hc1gjad2gk1gzad1cn1hvad1bi1ioad1161itad1ba1j4ad1k41jkad0g11klad0951kpad1pp1l2ad19q1l6ad1g31lgad1z01lgad2hr1mnad0f61mzap1ug1n6ad0d21nkad1ro1rfad1hx1sxad1f11t2ad0e41t9ad0l01ubad1o01uzap0f01vrap2bc1w4ad0g41wuad1eo1x7ad0gh1x9ad1f51xhad0xg1xiap14g1xuad1rf1xwad1bs1ycad1qs1yqad1xc1z7ad28o1ziad0l921vad17x232am0lr23uap1zc25kad13925zad0hm26nad0kd27xad1xp2dpar1ws2e0ad13a2jfad1u22joad12m2jtad1r02oead1mj2p5ad1bg2rqad1h32u0up28f1sfud26b1yxup1y30dnud26421pud0w62cfud0px29dup27v1vpup12j22nud1ei2r0up1tq2h2ud2hn1jlud25k1vjup1b02pwup2eu1ocud29g1vrud0wo2coup1ql07oud1952prud22n26nud224250ud2821xpud0p311lud1d529iud0ve2cxup1z029uud13p2maup1in296up1go0olup2c21qlum1yl0cxud26v1yyup29l1x0ud1gk2r3up1982kkud1wq0d4up1xz0e7ud2j117dup28h1szup0vf2ecup0vq2hgup1xi0enud1fw0qhud12o29uup19r0f3up0aa1taud1hu2fiud2lx14yud0h31x4ud2bb1ustd1hc2uitp1fo07ktd1t00cotd0y40rjtp14n249tm2mf158td0xa2g8tp2i7161td213242td1q20iutd1530josd0ol270sp14g2l2sp24m21isp0ci256sd2k61iusd1ru0gasp22y1tcsd28w1xisd16n2husd0mz27nsp2ld0u6sp1wu0ansd2gk0s7sd1xp0fusp13k0kvsd0xa0qvsp0su295sd1ea0p4sd2jf146sd27b1vssp2651ydsd12z20psp25523dsd1lp07rrd2dz0q8rd225264rd0tw274rp1ld2p2rp0i21yrrp15l0h8rp0oj110rd1ez1f0rd1o61q5rd0j21zvrd14r27trp0xp2eqrd1x70dgrd2070g5rd1bk0gcrp10g2earp1v30e3rd1k004yrd14o20urd0wi1fyrd2dx1s0rd0xk2anrd0zb0oiqp12629lqp0fu1ywqp23x259qd0qh29eqd2h40trqd0kc2b2qp1k02rdqp1ee0ppqd2lq0zaqd2l81g5qd0nx29iqd1jo2aeqd0uy2enqp16x2nmqp0vn2bxqp1h52quqp18u0dkqp21k260qd0pw29xqp1s80baqd1y60btqd1py0jlqd1e40rgqd2ko168qp25m181qd1oz1p1qp25e21hqd0sh27iqp1lo2aqqd1yh0c9qd2is16cqp0hm1xaqp1hl237qd1ha2fgqd1wp0f4pd0rj1xypp0m424app23726jpd1942ofpp1rr07opd2d20o8pd12914hpd1q61ktpp0jy1yppp1771zvpd23x211pd0t7286pp0pu28tpp1s72ihpd1ai2k8pd1l02sopd17j21dpd1g42f5pd12t2flpd20c0e9pp0b31hmpd0mk2c8pd1ij2v6pp1wn0chpd1zb0f1pd22n0gepd1f00pspd2nx0w7pd2nj1dbpd2ln1fvpd2gz1ldpd2dz1q5pm29v1s5pp29z1vzpd0b721upd11h221pd0nn23epp0qt27jpp1zs2axpd1xh0hgod12b20pod26b216od2ew0peod1je17eod2ft1nvod23324pod0l828qod0qv2alop1ab2i4od1ee2ssop1qz1qjod0pw1x1od13p249om21z27tod0pd2aaop1622hlod1122hsop1kb2lgop13u2lqop1j32usop0ev227op20u29iod21x0g9od2n90wzod0jj223op0ft283od1op2njod1tc08jod16s0j2od1pa1chom2901trod1l4218od0gt21zop0le2bjop0rw2czop1cr09anp15w0gtnd1pg0l3nd26f1x7nd2601zend0bq20cnp26n21ind0h622znp0jf23end17v269nm0tx2b3np10e2b3np0lw2b8nd1h62dtnd1dv2glnd1g62s6np1vr09wnd14i0ionp0zl0pnnd2ra14ind09g1iend0n322mnp14i27dnp1it29rnp1gs2tjnp1z90fqnd1xw0htnd0zw22gnd1i72b2nd1ig03tnd1vk0bnnd1pb0n9nd2iz16tnp2ml1dynp2k21hynd2911qtnp12921unp0d422snd23i243nd1622frnp1ki2ksnp15k2munp1h30upnd14r12dnd22d0v5nd29b1cynd2jo1hmnd2871psnp2ab1rknd0h324cnd0rd27vnp12c2e6nd1t62j4np0zt1zonr1kj2synp1tb0gymd22n24tmd19o2pkmd0ag1h8mp2ls1htmd2ha1nrmd2ay0upmd24y1rpmp255212md16n2o8md1ug0domd28p1rtmd0aj1tsmd1q92msmp1i12v3mp26l1scmd1zq0gtmd1gp065md1th0cemd2ki156md1a622kmd0qd27nmp1au2ojmp1gb0bwld1z00dbld2ic0qwld1t30w0ld2l11glld2cf1r1lm27m1yjld0d61zvld22d21qld12023old1yh2buld0x72folp1492help1ly2m3ld1en2rkld1il1kzld1py1pold2av1rglp0zc208ld17z1lrld29h1tvld161226lm1tk0ctld2bp11cld0pv260lp0qu26xlp1z50gwld1610i6lp2190ubld21y0xild2hm1lxld2an1qnlm24b1ueld1n82mzld1n02nfld1j22tuld20a0fnlp2f50oglp2hv1m8ld0j81y2lp16s2ktld1l62ollp2cm1s4kd0v62hhkd1qp2nbkd2n70z3kd2ff172kd1r11jokd1r91sdkd23f1sykd0ie225kp13x25skp12i2hqkp1ck2rbkd21y0fokd1yd0g5kd2jg0tekd2kk0uwkd0o511ckd2891p1kd2ac1t1kd2b71vckd0cf21dkd15q25okm20w26hkp17q2gykd1ma2qukp1j62uckp',inland=[]
 for(let i=0;i<INLAND.length;i+=8){const n=(a,k)=>parseInt(INLAND.slice(i+a,i+a+k),36);inland.push([n(0,3)/4-480,n(3,3)/4-480,n(6,1)/3,INLAND[i+7]])}
 // 자료 승인을 받지 못한 구역은 앞서 심은 나무를 그대로 둔다
 const HOLD=[[[90, -82], [120, -124], [164, -182], [200, -150], [212, -138], [190, -104], [164, -66], [146, -52], [128, -56]]],held=(x,z)=>HOLD.some(p=>inside(p,x,z))
 const spread=land.trees
 D.trees=D.trees.filter(([x,z])=>held(x,z))
 const base=()=>spread().filter(([x,z])=>held(x,z))
 land.trees=()=>base().filter(([x,z])=>!streetSide(x,z)&&!cells.has(Math.floor(x/6)+','+Math.floor(z/6)))
 land.extra.push(()=>{
  const lots={pine:[],cone:[],round:[],wide:[]}
  const free=(x,z)=>grassy(x,z)&&entranceClear(x,z)&&!onLane(x,z,-1,.8)&&!playfields.some(a=>inside(a[1],x,z))
  const half=(x,z)=>!mobileGraphics||chance(x,z,9)<.5
  for(const [x,z] of evergreen.filter(p=>held(...p))){
   if(!free(x,z)||!half(x,z)||streetSide(x,z))continue
   // 컨벤시아대로 쪽 경계에는 원뿔꼴 메타세쿼이아가 섞인다(로드뷰).
   const cone=x<-20&&z<120&&edgeDistance(D.edge,x,z)<17&&chance(x,z,1)<.4
   lots[cone?'cone':'pine'].push([x,z,cone?11+chance(x,z,2)*5:8+chance(x,z,2)*4])
  }
  for(const [x,z] of leafy.filter(p=>held(...p)))if(free(x,z)&&half(x,z)&&!streetSide(x,z))lots[chance(x,z,1)<.55?'round':'wide'].push([x,z,6.8+chance(x,z,2)*3.8,chance(x,z,3)<.09])
  // 벽돌 광장 동쪽의 네모 화단 나무(항공사진)
  for(const [x,z] of [[137.4,-250.8],[142.9,-246],[147.6,-242.9],[152.4,-239],[157.1,-235],[161,-231.8],[111.3,-269],[118.4,-265],[124,-260]]){
   if(D.buildings.some(b=>inside(b[2],x,z)))continue
   const y=level(x,z);part(x,y-.2,z,2.7,.62,2.7,0xa9a59b,.63);part(x,y+.42,z,2.3,.05,2.3,0x5c6b3c,.63);bushes.push([x+.6,z+.5,1,1.1],[x-.6,z-.5,1,1.1]);lots.round.push([x,z,6+chance(x,z)*1.5])
  }
  // 12호관 앞 원뿔꼴 나무 줄과 낮은 생울타리 화단 셋(브이월드 상공)
  for(let u=-9;u<80;u+=5.5){const [x,z]=front12(u,-16.3);if(D.roads.some(([w,q,o])=>o?.kind!=='underground'&&q.some((a,i)=>i&&(c=>Math.hypot(x-c[0],z-c[1])<w/2+.7)(foot(x,z,...q[i-1],...a)))))continue;lots.cone.push([x,z,9.5+chance(x,z,2)*2.5])}
  for(const [a,b] of [[1,11],[13.5,21.5],[24,31.5]]){
   const c=front12((a+b)/2,-6.6),y=level(...c),t=Math.atan2(.799,.6017)
   part(c[0],y-.2,c[1],b-a,.42,2.3,0xa9a59b,t);part(c[0],y+.2,c[1],b-a-.3,.5,1.9,0x6d8a45,t)
   for(let u=a+.6;u<b-.3;u+=1.1)bushes.push([...front12(u,-6.6),1,.95])
  }
  // 7호관 안뜰: 긴 화단과 가운데 생울타리, 둥근 나무, 북서쪽 주차선(브이월드 상공)
  {
   const t=-Math.atan2(.6039,.7964),c=yard7(34.5,30.8),y=level(...c);part(c[0],y-.2,c[1],27,.4,7.4,0xa9a59b,t);part(c[0],y+.18,c[1],26.6,.06,7,0x6f7d45,t);part(c[0],y+.2,c[1],25,.6,1.3,0x5f7d3c,t)
   for(let u=23.5;u<47;u+=1.2)bushes.push([...yard7(u,30.8),1,.9])
   for(let i=0;i<5;i++)for(const v of [28.4,33.2])lots.cone.push([...yard7(24+i*5.2,v),3+chance(i,v)*.8])
   for(let v=22;v<40.5;v+=2.6){const q=yard7(5.5,v);part(q[0],level(...q)+.1,q[1],5,.025,.1,0xe9e4da,t)}
  }
  // 광장 나무(OSM 13그루)
  for(const [x,z] of [[87.6,-351.7],[88.8,-344.3],[94.2,-351.7],[95.9,-360.7],[89.6,-362.8],[93.4,-367.1],[80.8,-373],[75.5,-378.5],[70.3,-382.9],[69,-389.7],[75.4,-385.8],[82.9,-380.8],[88.2,-375.2]]){
   lots.round.push([x,z,5.2+chance(x,z)*1.4]);curb([[x-.8,z-.8],[x+.8,z-.8],[x+.8,z+.8],[x-.8,z+.8],[x-.8,z-.8]],.12,.16,0x8a8880,2)
  }
  lots.cone.push(...yardCones)
  for(const [x,z] of yardTrees)lots.round.push([x,z,7])
  for(const [x,z] of yardMaples)lots.round.push([x,z,6.5+chance(x,z)*1.2,true])
  // 29호관 남쪽 바닥판 구멍에서 올라오는 나무. 가운데는 짙은 소나무, 둘레는 밝은 활엽수다. 키는 바닥판 위로 보이는 만큼 잡은 추정이다
  for(const [x,z,w,k] of [[-57,302,5,'p'],[-55.5,307,5.5,'p'],[-46,304.5,6,'p'],[-42.5,308.5,5,'p'],[-50.5,303,4.5,'p'],[-50,297,6,'d'],[-44.5,299.5,4,'d'],[-61.5,309.5,6,'d'],[-55,310,4,'d'],[-50,308.5,4,'d'],[-37.5,303.5,5,'d'],[-35.5,308.5,5.5,'d'],[-31.5,308.8,5,'d'],[-66,309.6,3.4,'p']])lots[k==='p'?'pine':'wide'].push([x,z,(k==='p'?11.4:10.2)+chance(x,z,2),false,w,0,k])
  model.add(drape(land.deckWell,.075,2.5,new T.MeshStandardMaterial({color:0x7d9a55,roughness:.95})))
  const own=[].concat(yardCones,yardTrees,yardMaples,...Object.values(lots)).map(([x,z])=>[x,z])
  for(const [x,z,w,k] of inland){
   if(held(x,z)||streetSide(x,z)||!grassy(x,z)||onLane(x,z,-1,.45)||!entranceClear(x,z)||playfields.some(a=>inside(a[1],x,z))||own.some(([a,b])=>Math.hypot(a-x,b-z)<2.6))continue
   if(mobileGraphics&&w<4.6&&chance(x,z,9)<.5)continue
   const c=chance(x,z,2),h=k==='c'?w*1.7+1:k==='m'?w*1.45+2.5:k==='p'?4.6+w*.62+c*1.4:1.9+w*.7+c*.7
   lots[k==='c'||k==='m'?'cone':k==='p'?'pine':k==='e'||chance(x,z,1)<.45?'round':'wide'].push([x,z,h,k==='r',w,0,k])
  }
  for(const [ox,oz,h,w,k] of ROADSIDE){
   // 줄기는 보도와 자전거길 바깥 흙에 세운다. 광장 포장 안의 나무는 읽은 자리 그대로 둔다
   let x=ox,z=oz,near=99,ux=0,uz=0
   for(const p of STREETS)for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[c,d]=p[i],L=(c-a)**2+(d-b)**2||1,t=Math.max(0,Math.min(1,((ox-a)*(c-a)+(oz-b)*(d-b))/L)),e=ox-a-(c-a)*t,f=oz-b-(d-b)*t,q=Math.hypot(e,f);if(q<near){near=q;ux=e/q;uz=f/q}}
   for(let q=0;q<=2.8;q+=.35)if(grassy(ox+ux*q,oz+uz*q)&&grassy(ox+ux*(q+.4),oz+uz*(q+.4))){x=ox+ux*(q+.25);z=oz+uz*(q+.25);break}
   lots[k==='e'?'round':k==='c'?'cone':k==='p'?'pine':'wide'].push([x,z,h,k==='r',w,0,k])
  }
  // 로터리 잔디 언덕 가장자리의 원뿔꼴로 다듬은 나무 열 그루
  for(const [x,z] of [[232.5,-257.5],[231.9,-251.8],[232.5,-245.8],[235.1,-240.3],[239.1,-235.9],[244.1,-232.2],[249.9,-229.6],[256,-229.2],[261.3,-229.6],[266,-232.1]])lots.cone.push([x,z,2.5,false,1.5,.12,'c'])
  // 화단(2026-12-30, 항공 단면과 카카오 2026-08·네이버 2026-04). 높이는 사진 비례 추정이다.
  {
   const line=(a,b,step,f)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let s=step/2;s<L;s+=step)f(lerp(a[0],b[0],s/L),lerp(a[1],b[1],s/L),s,(b[0]-a[0])/L,(b[1]-a[1])/L)}
   const rock=(x,z,s,dx,dz)=>{
    const c=k=>chance(x,z,k),q=c(1)*1.1,a=x+dx*(c(2)-.5)*.7,b=z+dz*(c(2)-.5)*.7,u=a-Math.abs(dz)*q*.6,v=b-Math.abs(dx)*q*.6
    if(!grassy(u,v)||onLane(u,v,-1,.3))return
    if(c(3)>.24){const w=.75+c(4)*.85;stone(u,level(u,v)+w*.2,v,w,w*(.55+c(5)*.25),w*.8,c(6)<.5?0xb4b1a7:0x9b988f)}
    bushes.push([u-Math.abs(dz)*1.1,v-Math.abs(dx)*1.1,.5+c(7)*.5,1.1+c(8)*.5,0x74904f])
   }
   // 동문 안쪽 붉은 철쭉 띠
   for(const [a,b] of [[[187.6,-300.8],[198.1,-315.5]],[[198.1,-315.5],[204.7,-324.2]],[[207.8,-298],[212.5,-304.5]]])line(a,b,.85,(x,z)=>{if(grassy(x,z)&&!onLane(x,z,-1,.6))petals.push([x,z,.7,1.25,0xc23350])})
   for(let x=240.5;x<250;x+=1.1)for(let k=-1;k<2;k++){const z=-296.5+(x-240.5)*.62+k*1.1;if(grassy(x,z))petals.push([x,z,.65,1.3,0xc23350])}
   // 본부 서쪽 잔디의 옆으로 퍼지게 다듬은 소나무 세 그루와 검은 표지석 두 개
   for(const [x,z] of [[192.5,-278.8],[196.2,-276],[200.5,-272.8]])lots.wide.push([x,z,3,false,3.7,0,'e'])
   for(const [x,z] of [[198.6,-276.2],[192.2,-280.9]]){const y=level(x,z);part(x,y-.05,z,.95,.16,.6,0x8c8f8c,-.72);part(x,y+.1,z,.85,.34,.3,0x23272a,-.72)}
   // 상점가 앞 화단: 다듬은 소나무 세 그루, 낮은 관목과 자연석
   for(const [x,z] of [[165.5,121.9],[168.7,123.1],[171.4,125.3]])lots.wide.push([x,z,2.7,false,3.2,0,'e'])
   line([163.6,120.9],[173.6,125.9],1.15,(x,z,s)=>{if(!grassy(x,z)||onLane(x,z,-1,.6))return;if(s%3<1.2)stone(x,level(x,z)+.16,z,.95,.6,.75,0x98948a);else bushes.push([x,z,.65,1.15,0x7f9a55])})
   // 8호관과 옆 주차장 둘레의 막돌 돌담과 그 뒤 생울타리
   const before=seed
   for(const [a,b] of [[[24.5,221.5],[49,240.6]],[[56.2,239.8],[76.4,216.2]],[[113.2,161.8],[140.4,127]]])line(a,b,2.4,(x,z,s,dx,dz)=>{
    if(onLane(x,z,-1,.3))return
    rubble(x,z,-Math.atan2(dz,dx),2.5,1)
    for(const k of [-.8,0,.8])bushes.push([x+dz*.95+dx*k,z-dx*.95+dz*k,1.35,1.3,0x6d8a4c])
   })
   // 8호관 앞마당 두 곳(네이버 2026-04·2024-12, 자리는 항공사진). 높이와 틀 크기는 사진 비례 추정이다.
   {
    const lawn=flat(0x6f8248),timber=0x70432f,trim=0x9dbb6c,R=-Math.atan2(.6,.8),yard=land.yard=[]
    const clip=(a,b,w,h)=>line(a,b,.7,(x,z,s,dx,dz)=>{const r=-Math.atan2(dz,dx);part(x,level(x,z)+.05,z,.74,h*.84,w*.76,0x4d6a34,r);for(const k of [-.25,.25])yard.push([x-dz*w*k,z+dx*w*k,h*1.3,w*.95,trim])})
    // 벽을 따라 놓인 화단: 남쪽 마당은 원뿔꼴, 동쪽 마당은 공 모양 관목
    for(const p of [
     [[68.2,178.8],[71.6,181.3],[68.6,184.4],[65.6,184.6],[64,183.9]],[[61.2,187],[63.2,188.6],[54.2,200.6],[50.9,201.2]],
     [[74.6,199.3],[76.8,199.9],[82.2,203.9],[78.6,208.7],[69.5,202.8]],
     [[98,139.3],[100.8,141.4],[99.6,142.9],[96.4,140.8]],[[95,142.6],[98.2,144.8],[92.1,153.2],[88.6,151.1]],[[85.6,155],[88.3,157],[83.6,163.3],[80.4,161.5]]
    ])model.add(drape(p,.3,1.4,lawn))
    for(const [x,z] of [[65.8,183.2],[61.4,189.4],[57.7,193.8],[55.3,197],[53.3,199.7]])lots.cone.push([x,z,2.2,false,1.6,.25,'c'])
    for(const [x,z] of [[97.8,140.8],[94.9,144.4],[93.1,146.9],[91.3,149.3],[89.9,151.3],[85.4,157],[82.8,160.5]])yard.push([x,z,1.75,2.1,0xa3c077])
    model.add(drape([[96,141.2],[99.4,143.3],[98.8,144.2],[95.4,142.1]],.27,1.4,flat(0xc9c3b4)))
    model.add(drape([[104.9,165],[106,166.6],[101.6,171.8],[99.9,170.3]],.27,1.4,flat(0x94786b)))
    // 나무는 갈색 나무 의자를 두른 네모 틀에 선다. 비탈길 남쪽의 큰 나무만 화단에 심겨 있다.
    for(const [x,z,h,w] of [[70.3,187.2,5.8,6.4],[83.2,189.6,6.2,7.4],[65.2,193.8,5.4,5.5],[61.6,200.4,5.8,6.3],[101,147.6,5.8,6.2],[95.3,155,5.8,6.5],[89.9,161,6,7]]){
     const y=level(x,z)
     part(x,y-.2,z,2.5,.84,2.5,timber,R);part(x,y+.64,z,2.6,.06,2.6,0x83533b,R);part(x,y+.66,z,1.7,.06,1.7,0x5d5138,R)
     lots.wide.push([x,z,h,false,w,.62,'d'])
    }
    lots.wide.push([73.6,200.8,7.6,false,9.4,.1,'d'])
    // 보도보다 높은 마당을 받치는 막돌 돌담. 윗면은 담 뒤 지면에 맞춘다.
    const wall=(a,b,side,back)=>line(a,b,1.5,(x,z,s,dx,dz)=>{
     const r=-Math.atan2(dz,dx),ux=-dz*side,uz=dx*side,top=level(x+ux*back,z+uz*back)+.16,h=Math.max(.42,top-level(x,z))
     rubble(x,z,r,1.6,h)
     if(back>1.2)part(x+ux*back*.55,top-.5,z+uz*back*.55,1.56,.5,back*1.1,0x758349,r)
    })
    wall([83.4,198.4],[100.4,175.4],-1,1.3);wall([78.2,195.5],[83.2,199],-1,.8)
    wall([77.2,199.7],[82.8,204],1,1.2);wall([82.8,204],[79,209.2],1,1.2)
    // ㄱ자 생울타리, 주차장 쪽 생울타리와 네모 덩이
    clip([73.9,191],[82.3,196.8],1.3,.75);clip([82.3,196.8],[99.4,173.6],1.3,.75)
    clip([66.6,202.4],[60.1,209],1,.7);clip([107,147],[100.6,155.5],1.2,.65)
    for(const k of [.12,.37,.63,.88])clip([lerp(100.2,98.7,k),lerp(156.6,158.4,k)],[lerp(105.2,103.2,k),lerp(160.1,162.8,k)],.8,.8)
    // 끝동 옆 시렁: 짙은 기둥에 밝은 살, 아래 긴 의자
    {
     const a=[89.6,184.4],b=[95,177],L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,r=-Math.atan2(dz,dx),at=(s,o)=>[a[0]+dx*s-dz*o,a[1]+dz*s+dx*o],top=level(...at(L/2,0))+2.55
     for(let i=0;i<4;i++)for(const o of [-.95,.95]){const [x,z]=at(i*L/3,o),y=level(x,z);part(x,y,z,.17,top-y,.17,0x4e3b30,r)}
     for(const o of [-.95,.95]){const [x,z]=at(L/2,o);part(x,top,z,L+.5,.16,.13,0x4e3b30,r)}
     for(let s=-.1;s<=L+.1;s+=.62){const [x,z]=at(s,0);part(x,top+.16,z,.16,.09,2.5,0xd9d4c8,r)}
     for(const s of [L*.28,L*.72]){const [x,z]=at(s,0);part(x,level(x,z)+.38,z,2,.07,.5,0x83533b,r);for(const k of [-.75,.75]){const [u,v]=at(s+k,0);part(u,level(u,v),v,.1,.4,.42,0x4e3b30,r)}}
    }
    // 부스 앞 콘크리트 바닥
    model.add(drape([[92.6,186.9],[95.6,189],[93.4,191.9],[90.4,189.8]],.12,1.4,flat(0xc9c3b4)))
   }
   // 8호관 안뜰 두 곳. 눈높이 사진이 없어 항공사진에서 읽은 자리만 쓴다(사용자 확인 2026-12-30). 나무 키와 화단 턱, 그늘진 남동쪽 끝은 추정이다.
   {
    const soil=flat(0x6f8248)
    for(const p of [
     [[47.7,102.7],[80.8,127.8],[77.5,132.3],[66,133.8],[60.3,131.5],[59.2,127],[60.8,119.8],[53,119.4],[48.3,118],[47.2,113],[45.6,110.6],[40.2,113.2],[39.3,111.6]],
     [[30,125],[38,131],[40.5,127],[38.5,121.8],[33,120.8]],[[50.8,140.6],[62.5,149.4],[65.5,145],[64.5,139],[57.5,137],[52.5,138.6]],
     [[18,142.1],[25.2,147.5],[23.5,150.3],[19.2,150.2],[14.5,146.6]],[[38.5,157.3],[52.6,167.8],[49.5,171.5],[43.5,168.5],[38.8,165.2],[37.2,160.5]],
     [[11,151.2],[14.8,153.6],[16,156.2],[12.6,158.8],[12.3,162.8],[15.8,164],[18.2,167.8],[17.8,170.3],[22,171.8],[24.3,170.4],[30,170],[33,172.2],[37.5,172.4],[39.5,176.5],[35.5,190.9],[1,164.9]]
    ]){model.add(drape(p,.3,1.4,soil));curb([...p,p[0]],.14,.36,0xb4a99e,1.4)}
    for(const [x,z,w,k] of [
     [48.3,105.8,4.5,'d'],[52.2,108.3,4.5,'d'],[55.7,110.8,4,'d'],[50.5,110.3,3.5,'d'],[40.9,110.8,3,'d'],[53.3,115.3,9.5,'e'],[68.7,121.8,9,'e'],[66.6,129.3,9.6,'e'],[72.3,128.2,4.5,'d'],[45,108.5,4.6,'r'],[74.9,125.1,3,'r'],
     [36.3,124.2,7,'d'],[56.7,139.8,4.5,'e'],[61.9,140.8,7,'e'],
     [18.1,146.9,9.2,'e'],[13.4,151.8,4.5,'d'],[8.4,156.6,7.4,'d'],[6.3,163.3,7.4,'d'],[15.1,168.1,6.5,'e'],[27.1,173.3,8.4,'e'],[30.2,180,9.8,'d'],[42.1,164.6,8.4,'e'],[11.4,168.1,3.5,'r'],[19.3,173.5,5.4,'r'],[34.9,175.4,5,'r']
    ])lots[k==='e'?'round':'wide'].push([x,z,1.9+w*.7,k==='r',w,.2,k])
   }
   seed=before
   // 기숙사 주차장 옆 빈터의 노란 들꽃. 종류는 확인하지 못했다.
   const field=[[-169,193],[-199,232.5],[-179,243.5],[-163,222],[-163,198]]
   for(let x=-199;x<-163;x+=1.15)for(let z=193;z<244;z+=1.15){const u=x+chance(x,z,1)*1.2,v=z+chance(x,z,2)*1.2;if(chance(u,v,3)>.3&&inside(field,u,v)&&grassy(u,v)&&!onLane(u,v,-1,.6))petals.push([u,v,.3+chance(u,v,4)*.22,.7,0xe0c04a])}
   // 28호관 아래 하모니로 보도 안쪽 비탈 발치: 크기가 다른 회백색 자연석 한 줄과 사이의 풀·관목(카카오 2026-08)
   line([85.5,376],[72.8,391.5],1.55,rock);line([72.8,391.5],[56.5,413],1.55,rock)
   // 정보전산원 앞 잔디의 공 모양 관목 줄
   for(const [x,z] of [[274.2,-217.3],[276.6,-215.5],[279.0,-213.7],[281.3,-212.0],[289.1,-206.6],[291.6,-205.0],[294.1,-203.3],[296.2,-201.9],[298.6,-200.0],[300.9,-198.2],[303.3,-196.4],[273.7,-214.1],[276.1,-212.3],[278.5,-210.6],[286.3,-205.1],[288.9,-203.5],[291.4,-201.8],[293.3,-200.6],[295.7,-198.7],[298.0,-196.9],[300.4,-195.1],[302.8,-193.2]])if(grassy(x,z)&&!onLane(x,z,-1,.6))bushes.push([x,z,.85,1.5,0x6d8a4c])
  }
  // 나무 줄기와 낮은 수관이 걷는 길을 막지 않게 가까운 길가로 비킨다
  const ways=D.roads.filter(([w,,o])=>o?.kind!=='underground')
  for(const [type,items] of Object.entries(lots)){
   for(let i=items.length;i--;){
    const t=items[i],low=type==='cone'?Math.min(1.5,(t[4]||t[2]*.35)*.42):.35
    for(let pass=0;pass<2;pass++){
     let hit=null
     for(const [w,p] of ways)for(let i=1;i<p.length;i++){const q=foot(t[0],t[1],...p[i-1],...p[i]),d=Math.hypot(t[0]-q[0],t[1]-q[1]),need=Math.min(w,5)/2+low;if(w<5&&d<need&&(!hit||need-d>hit[0]))hit=[need-d,d,q,p[i-1],p[i]]}
     if(!hit)break
     const [push,d,q,a,b]=hit,L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,n=d>.05?[(t[0]-q[0])/d,(t[1]-q[1])/d]:[-(b[1]-a[1])/L,(b[0]-a[0])/L]
     const x=t[0]+n[0]*(push+.05),z=t[1]+n[1]*(push+.05)
     if(D.buildings.some(k=>inside(k[2],x,z)))break
     t[0]=x;t[1]=z
    }
    // 비킬 자리가 없어 줄기가 길 위에 남으면 심지 않는다
    if(ways.some(([w,p])=>w<5&&p.some((a,i)=>{if(!i)return false;const q=foot(t[0],t[1],...p[i-1],...a);return Math.hypot(t[0]-q[0],t[1]-q[1])<w/2})))items.splice(i,1)
   }
  }
  const kept=seed,color=new T.Color(),leaf=[leafTexture(false),leafTexture(true)]
  for(const [type,items] of Object.entries(lots)){
   if(!items.length)continue
   const needle=type==='pine'||type==='cone'
   const mat=new T.MeshStandardMaterial({map:leaf[+needle],alphaTest:.42,side:T.DoubleSide,vertexColors:true,roughness:.92,envMapIntensity:.55})
   mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','1.0'))}
   matte(mat)
   const crown=new T.InstancedMesh(crownGeometry(type),mat,items.length)
   const stem=new T.InstancedMesh(new T.CylinderGeometry(.008,.016,.72,6).translate(0,.34,0),new T.MeshStandardMaterial({color:type==='pine'?0x7b6153:0x63544a,roughness:1}),items.length)
   items.forEach(([x,z,h,red,across,lift=0,sort],i)=>{
    // 폭을 읽은 나무는 수관 모양의 실제 지름(약 0.95)에 맞춘다
    const wide=across?across/.95:h*(1+chance(x,z,4)*.4)
    dummy.position.set(x,level(x,z)-.12+lift,z);dummy.rotation.set(0,chance(x,z,5)*6.283,0);dummy.scale.set(wide,h,wide);dummy.updateMatrix()
    crown.setMatrixAt(i,dummy.matrix);stem.setMatrixAt(i,dummy.matrix)
    crown.setColorAt(i,red?color.setRGB(1.3,.2,.42):sort==='e'||sort==='c'?color.setHSL(.27+chance(x,z,6)*.04,.2,.48+chance(x,z,8)*.14):color.setHSL(.2+chance(x,z,6)*.09,.16+chance(x,z,7)*.2,.7+chance(x,z,8)*.2))
   })
   for(const m of [crown,stem]){m.castShadow=m.receiveShadow=true;model.add(m)}
  }
  seed=kept
 })

 // 9) 아카데미로·하모니로 쪽 경계의 생울타리(로드뷰). 문과 길목은 비운다.
 land.extra.push(()=>{
  const e=D.edge,from=e.findIndex(p=>p[0]===48.7),n=e.length
  for(let i=0;i<n;i++){
   const [a,b]=e[i],[c,d]=e[(i+1)%n]
   const mx=(a+c)/2,mz=(b+d)/2
   if(!(mx>50&&mz>-460))continue
   const L=Math.hypot(c-a,d-b),s0=inside(e,mx-(d-b)/L,mz+(c-a)/L)?1:-1
   for(let s=.5;s<L;s+=1.15){
    const x=lerp(a,c,s/L)-(d-b)/L*s0*2.1,z=lerp(b,d,s/L)+(c-a)/L*s0*2.1
    if(grassy(x,z)&&!onLane(x,z,-1,2)&&entranceClear(x,z,true)&&Math.sin(s*.05+i)<.86)bushes.push([x,z,.85+chance(x,z)*.12,1.25,0x7d9a58])
   }
  }
 })

 // 10) 시설물: 주차 차단기(OSM), 셔틀 정류장 표지(OSM), 북문 안내도와 서행 표지, 현수막 게시대(로드뷰), 버스 주차장 옆 파란 가림 지붕
 land.extra.push(()=>{
  const nearest=(x,z)=>{let best,d=1e9;D.roads.forEach(([w,p,o])=>{if(w<4||o?.kind==='underground')return;for(let i=1;i<p.length;i++){const q=closestPoint(x,z,...p[i-1],...p[i]),l=Math.hypot(x-q[0],z-q[1]);if(l<d){d=l;best=[...q,Math.atan2(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]),w]}}});return [d,best]}
  for(const [x,z] of [[-297.2,2.8],[-280.4,-6.6],[12,288.8]]){
   const [d,q]=nearest(x,z);if(d>7)continue
   const f=gateFrame(q[0],q[1],q[2]),w=q[3]/2
   f.put(-w-.35,0,.08,.5,1.3,.42,0x243f78);f.put(-w-.35,0,1.38,.54,.07,.46,0x1b2f5a)
   // 막대는 걷는 사람과 차가 지나가도록 올려 둔다.
   f.bar([-w-.3,0,1.08],[-w+.5,0,1.08+Math.min(3.2,w*1.1)],.09,0xf2f1ec);f.bar([-w+.1,0,2.6],[-w+.28,0,3.2],.1,0xc4402f)
   f.put(w+.4,0,.08,.36,1.45,.3,0x243f78)
  }
  for(const [x,z] of [[-181.5,87.8],[-89.6,130.2]]){
   const [d,q]=nearest(x,z),s=q[3]/2+1.1,dx=x-q[0],dz=z-q[1],L=Math.hypot(dx,dz)||1
   const f=gateFrame(q[0]+dx/L*s,q[1]+dz/L*s,q[2])
   f.put(0,0,0,.08,2.7,.08,0x7d868a,pole);f.put(0,0,2.1,.06,.62,.62,0x24489c)
   f.put(0,1.1,0,.4,.42,1.5,0x9a7148)
  }
  const map=gateFrame(-55.6,-358.5,3.67)
  for(const u of [-1,1])map.put(u,0,0,.09,2.1,.09,0x50585b,pole)
  map.put(0,0,.75,2.1,1.35,.09,0xf0efe9);map.put(0,.055,1.87,2.1,.23,.012,0x24489c);map.put(0,.055,.9,1.8,.85,.012,0xa9c39a)
  map.put(3,.2,0,.07,2.5,.07,0x8a9296,pole)
  map.shape([[-.42,.36],[.42,.36],[0,-.36]],{u:3,v:.28,y:2.25,depth:.03,skin:plain(0xc93a30)})
  map.shape([[-.31,.29],[.31,.29],[0,-.24]],{u:3,v:.31,y:2.25,depth:.03,skin:plain(0xf4f3ee)})
  // 네 번째 주차장 앞 현수막 게시대(카카오 2026.08, 네이버 2026.04). 걸린 현수막은 자주 바뀌므로 글을 넣지 않는다.
  const hang=gateFrame(-114.5,139.7,2.498)
  for(const u of [-3.2,3.2])hang.put(u,0,0,.2,7.1,.2,0xc3c6c7)
  hang.put(-3.2,0,7.1,.95,.06,.7,0x2b3340)
  hang.put(0,0,6.2,6.2,.72,.16,0x24407c)
  hang.label(0,.1,6.56,5.6,.36,'세계의 인재를 미래의 리더로 양성하는 대표 국립대학',{color:'#f5f6f8',mainPx:52})
  for(let i=0;i<5;i++)hang.put(0,.04,1.1+i*1.01,6.1,.88,.03,[0x3a4350,0x51466f,0x4d4030,0x3f8fc0,0xe8e6de][i])
  const shed=gateFrame(-74.5,-332.5,-.64)
  for(const u of [-5,0,5])for(const v of [-2.8,2.8])shed.put(u,v,0,.14,v>0?2.7:3.1,.14,0x7f8789,pole)
  shed.bar([0,3.4,2.65],[0,-3.4,3.25],.12,0x2f8fc9,11.4)
 })
}

// ───── 도로 실측(2026-12-30) ─────
// 차도 중심선과 폭은 inu.json의 precision.routes에 있다. 여기서는 엔진이 그리지 않는 자전거 띠, 고원식 횡단보도,
// 정지선과 화살표, 요금소 섬, 유도봉을 얹는다. 자리는 네이버 항공사진 단면, 모양은 카카오 2026.08·네이버 2026.04 거리 사진.
{
 const P={"hump":[[110.32,299.17,-2.5032,10.71],[-155.86,99.09,-2.4962,8.07],[-189.46,18.15,-0.9357,7.52],[-121.84,-71.78,-0.9261,7.67],[-80.34,-126.9,-0.9269,7.62],[-12.23,-217.64,-0.9199,7.66],[114.99,174.2,-0.9366,7.58],[173.0,102.77,-0.7614,7.76],[238.21,37.66,-0.9289,7.65],[253.11,14.15,-1.1223,7.67],[278.52,-37.42,-1.1052,7.6],[-144.02,118.33,2.213,8.2]],"bump":[[52.41,-253.44,0.6342,7.54],[376.47,-67.52,0.5504,10.2],[-98.81,142.21,-2.4913,7.9],[-174.09,155.47,2.2299,5.6]],"stop":[[63.19,263.68,-2.499,10.7,4],[46.1,251.43,-2.5136,9.629999999999999,4.6],[-2.51,215.45,-2.5002,7.69,4],[-29.55,194.85,-2.4899,7.83,4],[-209.05,58.42,-2.4559,8.53,4.6],[-221.81,47.13,-2.4714,9.809999999999999,5.4],[-280.64,2.19,-2.4949,9.91,4.6],[20.34,-260.72,-0.9086,7.6000000000000005,4],[18.16,-277.3,-2.486,11.1,4],[-20.98,-316.26,-2.0841,10.41,4],[35.33,-265.89,0.5342,8.1,4],[193.21,-295.32,-4.0474,9.299999999999999,4]],"arrow":[[124.01,313.52,0.6151,"l"],[71.12,265.6,-2.4989,"s"],[36.95,247.84,0.6409,"s"],[7.53,220.38,-2.5001,"s"],[-19.46,199.76,-2.4899,"s"],[-203.12,66.24,0.6578,"l"],[-229.28,41.21,-2.489,"s"],[-273.61,3.66,-2.495,"r"],[-300.91,-8.32,0.651,"s"],[-208.0,39.87,2.2091,"s"],[-175.29,1.89,-0.9357,"s"],[-163.79,-19.45,2.2059,"s"],[-100.66,-97.14,-0.9269,"s"],[-89.9,-117.82,2.2147,"s"],[16.76,-253.37,-0.9086,"r"],[9.96,-280.08,0.6555,"s"],[-3.0,-297.64,-2.4814,"s"],[42.1,-263.06,3.7758,"s"],[61.86,242.46,2.2129,"s"],[77.44,226.64,-0.9287,"s"],[99.06,192.93,2.1957,"s"],[144.91,137.25,-0.9289,"s"],[158.43,114.32,2.3758,"s"],[184.75,94.08,-0.7553,"s"],[200.81,74.62,2.3996,"s"],[269.03,-22.63,2.0464,"s"],[288.51,-54.19,-1.0208,"s"],[303.12,-74.0,2.8184,"s"],[308.41,-70.56,-0.1517,"s"],[336.97,-76.96,3.0686,"s"],[390.59,-52.83,0.6388,"s"],[-156.45,135.02,5.3543,"s"],[-158.69,133.34,2.2127,"s"],[-177.19,161.92,5.3714,"s"]],"ramp":[[[94.7,78.6],[79.8,67.9],1.72],[[62.3,-248.1],[78.27,-239.12],0.5]],"walk":[[92.2,82.0],[89.4,88.6],[105.3,101.7],[105.8,105.1]],"toll":[[91.58,285.06,-2.4936,14],[-267.42,12.16,-2.4944,14],[1.38,-290.24,-2.4866,9],[199.87,-303.82,2.2336,6],[340.04,-74.27,-0.0874,13]],"pole":[[0,16,46,4],[4,22,38,6],[4,52,150,8],[4,164,218,8],[305,14,54,8],[5,76,120,7],[164,8,46,5],[326,30,56,6],[1,8,20,4],[327,12,50.40336976544634,4]],"isle":[[-66.16,-154.74,-0.9282,15],[-50.62,-175.52,-0.9352,15],[-34.98,-196.37,-0.9261,15]],"bike":[0,324,325,327,328,326,4,304,305,5,6,8,147],"lamp":[[123.98,317.05],[96.83,296.38],[69.67,275.92],[-12.93,214.19],[194.47,-280.52],[-212.48,38.07],[15.78,-271.36],[55.59,245.02],[75.29,219.61],[303.56,-76.64],[338.53,-79.91],[375.23,-75.15],[402.9,-54.93],[-285.32,5.58],[-149.27,109.88],[-175.64,93.16]]}
 // 7·8호관 사이와 14호관 옆 지하주차장. 청록 아치 지붕과 내리막은 본부 진입로와 같은 형식이다.
 const {parkingRamp,vault}=land
 const [d7,d14]=[designs[20],designs[9]]
 designs[20]=k=>{
  d7(k);parkingRamp(k,...P.ramp[0])
  // 입구에서 8호관으로 이어지는 낮은 청록 덮개 보행로
  P.walk.slice(1).forEach((b,i)=>{const a=P.walk[i];vault({y0:Math.max(level(...a),level(...b))},a,b,2.2,2.25,.5);for(const q of [a,b])part(q[0],level(...q),q[1],.1,2.35,.1,0x5f7a72,0,pole)})
 }
 designs[9]=k=>{d14(k);parkingRamp(k,...P.ramp[1])}
 land.extra.push(()=>{
  const tris=new Map(),quad=(col,q)=>{if(!tris.has(col))tris.set(col,[]);const v=tris.get(col);const [a,B,c]=q;if((B[1]-a[1])*(c[0]-a[0])-(B[0]-a[0])*(c[1]-a[1])<0)q=[q[0],q[3],q[2],q[1]];for(const i of [0,1,2,0,2,3])v.push(q[i][0],q[i][2],q[i][1])}
  // 지면을 따라 놓는 사각형. 위에서 볼 때 한 방향으로 감는다
  const flat=(col,a,b,c,d,h)=>quad(col,[a,b,c,d].map(p=>[...p,level(...p)+h]))
  const at=([x,z,r])=>(u,v)=>[x+Math.cos(r)*u-Math.sin(r)*v,z+Math.sin(r)*u+Math.cos(r)*v]
  const box=(f,col,u0,u1,v0,v1,h)=>{const n=Math.max(1,Math.ceil((u1-u0)/1.2)),m=Math.max(1,Math.ceil((v1-v0)/1.2));for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=lerp(u0,u1,i/n),b=lerp(u0,u1,(i+1)/n),c=lerp(v0,v1,j/m),d=lerp(v0,v1,(j+1)/m);flat(col,f(a,c),f(a,d),f(b,d),f(b,c),h)}}
  // 로터리 동쪽 횡단보도: 고리 길과 만나는 가운데 노면이 0.195m까지 올라와 공용 흰 줄을 덮는다. 잰 노면 바로 위에 줄을 다시 놓는다
  {
   const f=at([272.29,-226.85,126.87*Math.PI/180]),up=k=>.121+.084*Math.exp(-((k/1.1)**2))
   for(let k=-3.245;k<3.245;k+=.92){const e=Math.min(k+.48,3.245),m=(k+e)/2;for(const [a,b] of [[k,m],[m,e]])for(let v=-1.9;v<1.89;v+=.38)quad(0xf0eee6,[[a,v],[a,v+.38],[b,v+.38],[b,v]].map(([u,w])=>{const p=f(u,w);return [...p,level(...p)+up(u)]}))}
  }
  const RED=0x7c463d,BLUE=0x8ea3ad,WHITE=0xf0eee6,YELLOW=0xe0a92e,BLACK=0x3b3d3f,RAMP=0xa8483f,TACT=0xd9a63a
  // 1) 보도 바깥쪽 자전거 띠와 양옆 청회색 선
  for(const id of P.bike){
   const [w,p,o]=D.roads[id];const ws=o.widths||p.map(()=>w)
   for(const [s,side] of [[-1,o.left],[1,o.right]]){
    if(!(side>2))continue
    let prev=null
    for(let i=1;i<p.length;i++){
     const [a,b]=p[i-1],[c,d]=p[i],L=Math.hypot(c-a,d-b),n=Math.max(1,Math.ceil(L/.9))
     for(let k=i>1?1:0;k<=n;k++){
      const t=k/n,x=lerp(a,c,t),z=lerp(b,d,t),half=lerp(ws[i-1],ws[i],t)/2,e=half+side
      // 꺾인 곳에서 벌어지지 않도록 앞뒤 방향을 섞는다
      const q=t>.5?p[i+1]:p[i-2],m=q?Math.abs(t-.5):0,dir=(g,h)=>{const l=Math.hypot(h[0]-g[0],h[1]-g[1])||1;return [(h[0]-g[0])/l,(h[1]-g[1])/l]},D0=dir(p[i-1],p[i]),D1=q?(t>.5?dir(p[i],q):dir(q,p[i-1])):D0
      let ux=D0[0]*(1-m)+D1[0]*m,uz=D0[1]*(1-m)+D1[1]*m;const l=Math.hypot(ux,uz);ux/=l;uz/=l
      const pt=v=>[x-uz*v*s,z+ux*v*s],row=[e-1.22,e-1.12,e-.14,e-.04].map(pt)
      const ok=!onRoad(...pt(e-1.3),.15)&&!onRoad(...pt(e-.1),.15)&&!onRoad(...pt(e-.65),.15)
      if(prev&&ok&&prev.ok)[BLUE,RED,BLUE].forEach((col,j)=>flat(col,prev.row[j],prev.row[j+1],row[j+1],row[j],.222))
      prev={row,ok}
     }
    }
   }
  }
  // 2) 고원식 횡단보도: 검은 윗면과 흰 줄, 붉은 경사면과 흰 삼각형, 양쪽 노란 점자블록과 유도봉
  const post=(x,z)=>{const y=level(x,z)+.09;part(x,y,z,.1,.72,.1,0xd2492c,0,pole);for(const h of [.42,.57])part(x,y+h,z,.105,.06,.105,0xf1efe3,0,pole)}
  for(const [x,z,r,w] of P.hump){
   const f=at([x,z,r]),g=level(x,z)+.095,V=w/2-.3,T=.1,rise=u=>Math.abs(u)<1.9?T:Math.max(0,T*(2.9-Math.abs(u)))
   const lay=(col,u0,u1,v0,v1,e)=>quad(col,[[u0,v0],[u0,v1],[u1,v1],[u1,v0]].map(([u,v])=>[...f(u,v),g+rise(u)+e]))
   lay(BLACK,-1.9,1.9,-V,V,0)
   for(const s of [-1,1]){
    s<0?lay(RAMP,-2.9,-1.9,-V,V,0):lay(RAMP,1.9,2.9,-V,V,0)
    // 오르는 차로 쪽에만 흰 삼각형 두 개
    for(const c of [.3,.68]){const v=-s*V*c,q=[[s*2.85,v-.45],[s*2.85,v+.45],[s*1.95,v],[s*1.95,v]];quad(WHITE,(s<0?q:[q[1],q[0],q[2],q[3]]).map(([u,b])=>[...f(u,b),g+rise(u)+.012]))}
    box(f,TACT,-1.7,1.7,s>0?w/2+.3:-w/2-.9,s>0?w/2+.9:-w/2-.3,.226)
    for(const u of [-2.3,2.3])post(...f(u,s*(w/2-.12)))
   }
   const n=Math.floor((V*2-.3)/.95);for(let i=0;i<n;i++){const v=(i-(n-1)/2)*.95;lay(WHITE,-1.65,1.65,v-.24,v+.24,.012)}
   platforms.push((a,b)=>{const c=Math.cos(r),s=Math.sin(r),u=(a-x)*c+(b-z)*s,v=(b-z)*c-(a-x)*s;if(Math.abs(u)<2.9&&Math.abs(v)<V)return g+rise(u)})
  }
  // 3) 노란·흰 빗금 방지턱
  for(const [x,z,r,w] of P.bump){
   const f=at([x,z,r]),V=w/2-.25;box(f,YELLOW,-1.7,1.7,-V,V,.118)
   for(let v=-V-1.2;v<V-1.4;v+=1.3){const c=q=>Math.max(-V,Math.min(V,q));flat(WHITE,f(-1.7,c(v)),f(-1.7,c(v+.6)),f(1.7,c(v+2)),f(1.7,c(v+1.4)),.126)}
  }
  // 교차로 안쪽에는 정지선이 없다: 다른 방향 차도가 바로 앞을 지나면 그 쪽은 비운다
  const crossed=(r,[x,z])=>D.roads.some(([w,p,o])=>w>=5&&(!o?.kind||o.kind==='road')&&p.some(([a,b],i)=>{if(!i)return false;const [c,d]=p[i-1],q=closestPoint(x,z,a,b,c,d),t=Math.atan2(b-d,a-c)-r;return Math.abs(Math.sin(t))>.6&&Math.hypot(x-q[0],z-q[1])<w/2+1.5}))
  // 4) 정지선과 화살표(우측통행)
  for(const [x,z,r,w,cw] of P.stop){const f=at([x,z,r]);for(const s of [-1,1]){const u=s*(cw/2+1.9);if(crossed(r,f(s*(cw/2+6),0)))continue;box(f,WHITE,u-.2,u+.2,s<0?.25:-w/2+.6,s<0?w/2-.6:-.25,.114)}}
  for(const [x,z,r,k] of P.arrow){
   const f=at([x,z,r]);box(f,WHITE,-2.1,.9,-.09,.09,.114)
   if(k==='s'||k==='r'||k==='l')flat(WHITE,f(.9,-.38),f(.9,.38),f(2.1,0),f(2.1,0),.114)
   if(k!=='s'){const s=k==='r'?1:-1,q=[f(-.7,s*.05),f(-.45,s*.05),f(.25,s*.75),f(0,s*.75)];flat(WHITE,...(s>0?q:q.reverse()),.114);const t=[f(-.25,s*.75),f(.5,s*.75),f(.15,s*1.35),f(.15,s*1.35)];flat(WHITE,...(s>0?t:[t[1],t[0],t[2],t[3]]),.114)}
  }
  // 5) 요금소 섬: 회색·흰 보도블록, 양 끝 노란 빗금, 파란 정산기와 올린 차단 막대
  for(const [x,z,r,L] of P.toll){
   const f=at([x,z,r]),h=L/2,W=.72,y=level(x,z)
   part(x,y,z,L-1.2,.25,W*2,0xb9bab6,-r);for(const s of [-1,1])part(...(([a,b])=>[a,level(a,b),b])(f(s*(h-.6),0)),W*2,.25,W*2,0xb9bab6,0,pole)
   for(let u=-h+.8;u<h-.8;u+=.8)part(...(([a,b])=>[a,y+.25,b])(f(u,0)),.36,.012,W*2-.3,0x8d9294,-r)
   for(const s of [-1,1])for(let i=0;i<7;i++){const u=s*(h+.4+i*.95),q=(1-i/8)*W;for(const e of [-1,1]){const a=[f(u,e*q),f(u+s*.2,e*q),f(u+s*.95,0),f(u+s*.75,0)];flat(YELLOW,...(s*e>0?a.reverse():a),.114)}}
   for(const s of [-1,1]){
    const p=f(s*(h*.45),0),b=(u,v,hh)=>{const [a,c]=f(u,v);return [a,y+hh,c]};part(p[0],y+.25,p[1],.42,1.25,.36,0x243f78,-r);part(p[0],y+1.5,p[1],.46,.07,.4,0x1b2f5a,-r)
    beam(b(s*h*.45,s*.2,1.2),b(s*h*.45,s*1.05,4),.09,0xe9c23c);const q=f(s*(h*.45-1.5),0);part(q[0],y+.25,q[1],.3,1.1,.3,0x2b4f97,-r)
   }
  }
  // 6) 중앙 유도봉 줄. 횡단보도와 교차로는 비운다
  const cross=[...P.hump,...P.stop,...P.bump]
  for(const [id,a,b,gap] of P.pole){
   const p=D.roads[id][1];let s=0,next=a
   for(let i=1;i<p.length;i++){const L=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);for(;next<=s+L&&next<=b;next+=gap){const t=(next-s)/L,x=lerp(p[i-1][0],p[i][0],t),z=lerp(p[i-1][1],p[i][1],t);if(!cross.some(q=>Math.hypot(q[0]-x,q[1]-z)<4.5)&&!onLane(x,z,id,0))post(x,z)}s+=L}
  }
  // 7) 운동장 앞 차로를 나누는 생울타리 섬
  for(const [x,z,r,L] of P.isle){const y=level(x,z);part(x,y,z,L,.24,1.9,0xabaaa2,-r);part(x,y+.24,z,L-.5,.72,1.35,0x5f8a3c,-r)}
  for(const [col,v] of tris){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));const n=new Float32Array(v.length);for(let i=1;i<n.length;i+=3)n[i]=1;g.setAttribute('normal',new T.BufferAttribute(n,3));const m=new T.Mesh(g,new T.MeshStandardMaterial({color:col,roughness:.95,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.receiveShadow=true;model.add(m)}
 })
}

// ───── 시설물 대조(2026-12-30) ─────
// 카카오 2026-08·2025-08과 네이버 2026-04 거리 사진에서 읽은 자리다. 촬영점에서 잰 거리라 길 방향으로 ±3m쯤 어긋날 수 있다.
// guess는 사진에서 등주를 가려내지 못한 구간으로, 자동 배치 자리에 같은 모양만 세웠다. 글자는 사진에서 읽은 것만 쓴다.
land.extra.push(()=>{
 const P={"lamp":[[102.5,159.3],[131.49,306.64],[97.43,302.23],[77.45,287.18],[22.66,228.78],[-125.21,114.26],[-23.28,210.68],[-36.98,183.28],[-150.85,96.73],[-198.61,60.83],[-225.61,36.84],[-251.86,16.84],[-318.42,-34.48],[-200.4,40.55],[-146.41,-31.43],[-122.4,-63.42],[-70.64,-132.14],[-50.38,-159.18],[4.96,-232.47],[26.03,-279.49],[65.19,253.05],[130.18,161.86],[187.1,96.21],[216.46,69.08],[238.82,43.88],[279.52,-29.22],[324.01,-79.19],[349.37,-68.82],[380.47,-56.7],[-47.68,165.96],[-63.23,156.66],[268.5,-260.7],[232,-265.4],[323.98,-180.44],[289.91,-66.68]],"guess":[[178.86,-292.59],[141.72,120.15],[114.66,99.55],[-191.99,14.37],[-110.21,-94.31],[-47.35,-352.2],[96.76,191.73],[249.41,11.85],[205.81,-261.42],[3.87,242.5],[-145.34,123.37],[-165.95,150.42],[-185.5,175.8],[50.79,271.47],[-133.89,279.06],[283.95,-202.5],[202.89,-284.67],[282.78,-223.89],[310.47,-204.06],[-281.05,8.64],[-302.3,-6.42],[-87.28,126.53],[75.29,219.61],[402.9,-54.93],[-175.64,93.16]],"black":[[197.99,-310.35],[-170.92,-19.87],[-50.9,-190.85],[-27.37,-315.18],[-35.6,-330.13]],"disc":[[70.56,261.44,0.646,"10"],[-170.41,0.55,2.216,"10"],[-130.94,-67.38,-0.922,"10"],[-73.13,-128.99,2.216,"10"],[-7.59,-231.92,-0.926,"10"],[-146.54,-46.54,-0.931,"np"],[-162.78,-25.01,-0.924,"np"],[2.72,213.62,0.644,"np"],[-72.03,173.21,-2.492,"np"],[-171.68,81.4,0.655,"np"],[-91.91,-119.33,-0.926,"np"],[105.46,179.58,-0.937,"np"],[123.46,151.71,-0.92,"no"],[325.01,-79.29,-0.008,"10"],[201.61,-315.15,5.375,"yield"],[383.39,-69.96,0.7,"yield"],[206.19,78.59,2.401,"np"],[245.21,35.76,2.158,"np"],[-93.62,152.04,-2.493,"no"],[-125.39,-59.45,2.213,"no"],[-86.87,-110.55,2.215,"no"],[139.65,133.96,-0.936,"no"],[250.8,27.39,2.146,"no"],[251.17,7.16,-1.154,"no"],[361.15,-68.42,3.433,"no"],[-334.76,-29.37,-2.498,"yield"],[-18.88,-216.67,-0.919,"yield"],[-48.05,-352.95,-2.074,"yield"],[227.95,42.97,-0.904,"yield"],[-56.02,168.65,0.649,"hump"],[128.1,304.65,0.639,"yield"],[-109.72,-80.18,2.216,"yield"],[12.12,235.94,-2.487,"cross"],[-30.43,201.09,-2.49,"bike"]],"post":[[-8.64,219.59,-0.926,"Pr"],[23.53,246.57,-2.489,"info"],[21.54,245.05,-2.489,"info"],[38.95,265.86,0.62,"Pl"],[54,241,0.547,"P"],[-104.16,-108.52,2.215,"Pl"],[254.77,-9.13,-1.111,"Pr"],[300.5,-61.8,-0.055,"Pl"],[281,-88,-0.055,"P"],[-288.94,11.62,-2.518,"P"],[-165.38,1.85,2.217,"Pr"],[-63.75,-120.68,-0.926,"dark"]],"name":[[96.62,213.1,2.584,"9"],[-251.72,48.0,-3.811,"18b"],[-185.95,35.13,-2.498,"19"],[-252.67,11.31,-4.06,"20"],[150.17,103.79,0.74,"7"],[-127.72,103.95,-4.081,"17"],[-151.03,120.24,-0.925,"18a"],[240.69,17.7,0.536,"6"],[-122.96,-86.29,0.641,"22"],[83.3,293.38,-0.92,"27"],[-26.83,227.35,-0.915,"h10"]],"board":[[118.55,291.59,-4.091,"big"],[-333.72,-52.35,0.047,"pale"],[380.71,-77.92,1.19,"pale"]],"booth":[[-96.99,-83.12,-2.497,""],[-40.8,-157.9,-2.499,""],[90.8,189.9,0.633,""],[171.33,85.32,0.825,""]],"gantry":[[280.0,-23.32,-2.671,""]],"pink":[[-112.87,126.13,0.65,""]],"mirror":[[-90.56,-100.81,-0.926,""],[217.93,-274.69,0.648,""]],"court":[[-139.47,-34.97,-0.924,""]],"solar":[[265.7,-42],[123.53,147.99]],"lot":[[35.82,268.53,0.62,""]],"cam":[[-157.35,-7.13],[-50.37,-343.68]],"wood":[[262.96,17.85,1.987,""]],"lion":[[258.1,-218.4,-0.91,""],[226.5,-238,-0.91,""]]}
 const STEEL=0xa9a8a2,GRAY=0x8b9194,NAVY=0x1f4596,DARK=0x2b3033
 // n은 앞면이 향하는 방향. r은 보는 사람의 오른쪽, f는 앞쪽
 const seat=(x,z,n)=>{const a=Math.cos(n),b=Math.sin(n),y=level(x,z),at=(r,f)=>[x+b*r+a*f,z-a*r+b*f]
  return {y,at,box:(r,f,h,w,H,d,col,geo)=>{const [X,Z]=at(r,f);part(X,y+h,Z,w,H,d,col,Math.atan2(a,b),geo||cube)}}}
 // 글자와 표지 면은 한 장의 그림에서 잘라 써 그리기 횟수를 하나로 묶는다
 const W=1024,H=1280,c=surface(W,H),FONT='"Apple SD Gothic Neo","Noto Sans KR",sans-serif',V=[],U=[],cell={}
 const paint=(id,x,y,w,h,fn)=>{cell[id]=[x,y,w,h];c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();fn(w,h);c.restore()}
 const word=(t,x,y,size,col='#fff',weight=600,align='left')=>{c.font=weight+' '+size+'px '+FONT;c.fillStyle=col;c.textAlign=align;c.textBaseline='alphabetic';c.fillText(t,x,y);return c.measureText(t).width}
 const inu=(x,y,s)=>{word('INU',x,y,s,'#fff',800);word('인천대학교',x+s*2,y,s*.62,'#fff',600)}
 ;[['9','공동실험실습관','9'],['18b','제2기숙사','18-2'],['19','융합자유전공대학','19'],['20','스포츠센터','20'],['7',null,'7'],['17','학생회관','17'],['18a','기숙사','18-1'],['22','학군단',null],['27','제2 공동실험실습관','27'],['h10',null,'10'],['6','학산도서관(이룸관)','6']].forEach(([id,t,n],i)=>paint(id,i%3*341,(i/3|0)*150,340,149,()=>{
  c.fillStyle='#1f4596';c.fillRect(0,0,340,149);c.scale(.664,.664);if(t)word(t,26,50,34);if(n){const w=word(n,24,176,112,'#f0935a',800);word('호관',34+w,176,48)}inu(306,196,34)}))
 paint('head',0,672,1024,76,()=>{c.fillStyle='#24489c';c.fillRect(0,0,1024,76);word('세계의 인재를 미래의 리더로 양성하는 대표 국립대학',430,51,33,'#fff',600,'center');c.fillStyle='#e9ebee';c.fillRect(862,0,162,76);word('INU',943,38,30,'#24489c',800,'center');word('인천대학교',943,62,19,'#24489c',600,'center')})
 const ring=(id,i,fn)=>paint(id,i*128,752,128,128,()=>{c.translate(64,64);fn()})
 const disk=(r,col)=>{c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=col;c.fill()},tri=(r,col,s)=>{c.beginPath();for(let i=0;i<3;i++){const a=s*Math.PI/2+i*2.0944;c.lineTo(Math.cos(a)*r,Math.sin(a)*r+s*-8)}c.closePath();c.fillStyle=col;c.fill()}
 ring('no',0,()=>disk(62,'#9aa09f'))
 ring('10',1,()=>{disk(62,'#c8352f');disk(48,'#f4f3ee');word('10',0,24,66,'#1f2326',800,'center')})
 ring('np',2,()=>{disk(62,'#c8352f');disk(50,'#27509c');c.strokeStyle='#c8352f';c.lineWidth=9;for(const s of [-1,1]){c.beginPath();c.moveTo(-36,-36*s);c.lineTo(36,36*s);c.stroke()}word('주정차금지',0,8,20,'#f2f2f0',800,'center')})
 ring('yield',3,()=>{tri(66,'#c8352f',1);tri(44,'#f4f3ee',1);word('천천히',0,-12,20,'#22262a',800,'center');word('SLOW',0,6,14,'#22262a',700,'center')})
 ring('hump',4,()=>{tri(66,'#c8352f',-1);tri(48,'#efb62e',-1);c.fillStyle='#22262a';c.beginPath();c.ellipse(0,24,22,13,0,Math.PI,0);c.fill()})
 ring('cross',7,()=>{tri(66,'#c8352f',-1);tri(48,'#efb62e',-1);c.fillStyle='#22262a';c.fillRect(-4,-14,8,34);c.fillRect(-17,-1,34,8)})
 ring('bike',5,()=>{disk(62,'#2456a6');c.strokeStyle='#f4f5f6';c.lineWidth=5;for(const s of [-1,1]){c.beginPath();c.arc(s*20,-8,12,0,7);c.stroke()}c.beginPath();c.moveTo(-20,-8);c.lineTo(-6,-28);c.lineTo(12,-28);c.lineTo(20,-8);c.stroke()})
 ring('lot',6,()=>{c.fillStyle='#2456a6';c.fillRect(-64,-64,128,128);word('주차',0,-14,38,'#fff',700,'center');word('P',0,48,60,'#fff',800,'center')})
 for(const [id,x,mark] of [['P',0,''],['Pl',112,'←'],['Pr',784,'→']])paint(id,x,888,104,384,()=>{c.fillStyle='#1f4596';c.fillRect(0,0,104,384);word('P',52,96,92,'#fff',800,'center');if(mark){word(mark,52,176,70,'#fff',800,'center');word('주차장',52,218,28,'#fff',600,'center')}word('INU',52,344,26,'#fff',800,'center')})
 // 종합안내도: 그림은 이 모형의 건물 배치를 줄여 그린다
 paint('map',240,888,520,250,(w,h)=>{c.fillStyle='#a9c7a0';c.fillRect(0,0,w,h);c.translate(w/2,h/2);c.rotate(.64);c.strokeStyle='#e6e3da';for(const [q,p,o] of D.roads){if(q<5||o?.kind&&o.kind!=='road')continue;c.lineWidth=3;c.beginPath();for(const [x,z] of p)c.lineTo(x*.55,z*.42);c.stroke()}
  for(const b of D.buildings){c.fillStyle='#f2e6d2';c.strokeStyle='#8a7a68';c.lineWidth=1;c.beginPath();for(const [x,z] of b[2])c.lineTo(x*.55,z*.42);c.closePath();c.fill();c.stroke()}})
 const tri2=(a,b,d,e,q)=>{for(const i of [0,1,2,0,2,3]){V.push(...[a,b,d,e][i]);U.push(...q[i])}}
 const face=(s,id,r,f,h,w,hh,back)=>{const [x,y,cw,ch]=cell[id],k=back?-1:1,A=s.at(r-k*w/2,f),B=s.at(r+k*w/2,f),y0=s.y+h,y1=y0+hh,u0=(x+1)/W,u1=(x+cw-1)/W,v0=1-(y+ch-1)/H,v1=1-(y+1)/H
  tri2([A[0],y0,A[1]],[B[0],y0,B[1]],[B[0],y1,B[1]],[A[0],y1,A[1]],[[u0,v0],[u1,v0],[u1,v1],[u0,v1]])}
 // 1) 교통표지: 지름 0.9m, 꼭대기 약 3m
 for(const [x,z,n,k] of P.disc){const s=seat(x,z,n);s.box(0,0,0,.07,3,.07,GRAY,pole);face(s,k,0,.05,2.1,.9,.9);face(s,k==='yield'||k==='hump'||k==='cross'?k:'no',0,-.05,2.1,.9,.9,true);if(k==='hump')s.box(0,.05,1.8,.6,.24,.02,0xf1f0ea);if(k==='cross'){face(s,'yield',0,.05,1.25,.9,.9);face(s,'yield',0,-.05,1.25,.9,.9,true)}}
 // 2) 주차장 기둥 안내판, 작은 주차 표지, 분홍 안내판
 for(const [x,z,n,k] of P.post){const s=seat(x,z,n);s.box(0,0,0,.8,.12,.3,0x9d9c96);s.box(0,0,.1,.76,2.75,.18,k==='dark'?DARK:0x22396f);if(k==='info')s.box(0,.1,1.1,.6,1.45,.02,0xc9d3d8);else if(k!=='dark'){face(s,k,0,.1,.12,.74,2.7);face(s,k==='Pl'?'Pr':k==='Pr'?'Pl':k,0,-.1,.12,.74,2.7,true)}}
 for(const [x,z,n] of P.lot){const s=seat(x,z,n);s.box(0,0,0,.08,2.9,.08,GRAY,pole);s.box(0,0,2.1,.8,.8,.05,0x9aa09f);face(s,'lot',0,.04,2.1,.8,.8)}
 for(const [x,z,n] of P.pink){const s=seat(x,z,n);s.box(0,0,0,.09,2.7,.09,STEEL,pole);s.box(0,0,2.1,1.15,.5,.06,0xc92d73)}
 // 3) 도로 쪽 건물 표지판
 for(const [x,z,n,k] of P.name){const s=seat(x,z,n);s.box(0,0,-.1,2.7,.24,.2,0x9d9c96);s.box(0,0,.12,2.9,1.27,.14,0x1b3a80);face(s,k,0,.08,.12,2.9,1.27)}
 // 4) 종합안내도: 돌 받침이 있는 큰 판과 옅은 하늘색 틀
 for(const [x,z,n,k] of P.board){const s=seat(x,z,n)
  if(k==='big'){for(const [r,w] of [[-1.75,.45],[1.75,1.1]])s.box(r,0,-.1,w,r>0?2.35:.9,.4,0xa9a7a2);s.box(-.3,0,.75,3.6,1.6,.16,0x8f9492);face(s,'map',-.3,.1,.8,3.5,1.5)}
  else{for(const r of [-1,1])s.box(r,0,0,.16,2.3,.2,0xb9d3d6);s.box(0,0,.7,1.9,1.5,.1,0xc6dcdd);face(s,'map',0,.07,.8,1.75,1.3)}}
 // 5) 잔디 위 유리 부스: 짙은 틀과 낮은 아랫벽, 사방 유리. 세로 글자가 SMOKING ZONE으로 보여 흡연 부스로 판단하고, 흐린 글자는 새기지 않는다
 const PANE=[]
 for(const [x,z,n] of P.booth){const s=seat(x,z,n),K=0x3a424d,pane=(r,f,w,d)=>{const [X,Z]=s.at(r,f);PANE.push([X,s.y+.54,Z,w,1.86,d,Math.atan2(Math.cos(n),Math.sin(n))])}
  s.box(0,0,-.05,4.2,.14,2.3,0xaaa79f);s.box(0,0,2.4,4.4,.22,2.5,K)
  for(const f of [-1.05,1.05]){for(const r of [-2,-.67,.67,2])s.box(r,f,.09,.09,2.32,.09,K);if(f<0)s.box(0,f,.09,4,.45,.06,K);else s.box(.67,f,.09,2.7,.45,.06,K);pane(f<0?0:.67,f,f<0?4:2.7,.04)}
  for(const r of [-2,2]){s.box(r,0,.09,.06,.45,2.1,K);pane(r,0,.04,2.1)}
  s.box(-.35,1.09,.95,.13,1.2,.02,0xe6eae9);s.box(1.1,1.5,.09,.4,.85,.4,0xb4b8b8,pole)}
 {const m=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({color:0x7fae9a,transparent:true,opacity:.34,roughness:.12,metalness:.1,depthWrite:false}),PANE.length);PANE.forEach(([x,y,z,w,h,d,q],i)=>{dummy.position.set(x,y+h/2,z);dummy.rotation.set(0,q,0);dummy.scale.set(w,h,d);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);model.add(m)}
 // 6) 빈 현수막 게시대(5호관 앞)
 for(const [x,z,n] of P.gantry){const s=seat(x,z,n);for(const r of [-3.6,3.6])s.box(r,0,0,.2,7.1,.2,0x9c9a92);s.box(0,0,6.2,7.2,.72,.14,0x24489c);face(s,'head',0,.09,6.2,7,.72);s.box(0,0,3.9,7.2,.1,.08,0x9c9a92);s.box(3.6,0,7.1,.75,.06,.6,0x2b3340);s.box(3.6,.18,1,.34,.7,.2,0x2f6fb4)}
 // 7) 볼록거울, 태양광 보행등, 감시카메라 기둥, 나무 안내틀
 for(const [x,z,n] of P.mirror){const s=seat(x,z,n);s.box(0,0,0,.09,2.6,.09,0xe07a2c,pole);s.box(0,-.02,2.06,.84,.84,.06,0xe07a2c);s.box(0,.03,2.12,.72,.72,.04,0xc9d8dc)}
 for(const [x,z] of P.solar){const s=seat(x,z,.6);s.box(0,0,0,.26,1.7,.26,0x7f97b4);s.box(0,.14,.7,.2,.95,.02,0xe9ecec);s.box(0,0,1.7,.13,2.6,.13,0x6f7f92,pole);s.box(0,0,4.3,1.1,.07,.8,0x2b3340);s.box(0,.2,3.9,.5,.08,.3,0xe8e6da)}
 for(const [x,z,n] of P.court){const s=seat(x,z,n);s.box(0,0,0,.2,2.4,.2,STEEL,pole);s.box(0,0,2.4,.12,5.4,.12,STEEL,pole);for(const r of [-.75,.75])s.box(r,0,7.7,1.3,.1,.4,DARK)}
 for(const [x,z] of P.cam){const s=seat(x,z,2.2);s.box(0,0,0,.18,3.1,.18,0x857a66,pole);s.box(0,0,3.1,.9,.12,.16,0xe6e6e2);s.box(-.35,0,2.8,.26,.3,.26,0xf0f0ec,ball);s.box(-1.3,.2,0,.07,2.3,.07,GRAY,pole);s.box(-1.3,.2,1.35,.62,.9,.04,0xe9eaee)}
 for(const [x,z,n] of P.wood){const s=seat(x,z,n);for(const r of [-.42,.42])s.box(r,0,0,.14,2.4,.14,0x6b4a30);s.box(0,0,0,.7,.95,.08,0x9a6433);s.box(0,0,1.85,.7,.5,.08,0x5a3a26);s.box(0,0,2.4,1.05,.08,.2,0x6b4a30)}
 // 8) 본부 앞 사자상 한 쌍: 화강석 받침 위에 선 옆모습. 치수는 사진 비례 추정
 for(const [x,z,n] of P.lion){const s=seat(x,z,n),L=0xa39c8f,b=(r,f,h,w,H,d,g=ball)=>s.box(r,f,h,w,H,d,L,g)
  s.box(0,0,-.1,1.5,.75,3.1,0x8f8f8c);s.box(0,0,.62,1.3,.14,2.8,0xa7a5a0)
  for(const [r,f] of [[-.24,.75],[.24,.95],[-.24,-.75],[.24,-.55]]){b(r,f,.76,.24,.85,.26,pole);b(r,f+.1,.74,.3,.18,.44)}
  b(0,0,1.42,.36,.36,1.05);b(0,.95,1.5,.52,.66,.52);b(0,1.32,1.95,.3,.32,.34);b(0,1.6,1.9,.2,.18,.2);b(0,-1.12,1.2,.09,.42,.12)}
 // 9) 가로등: 은색 등주 아래쪽 굵은 통, 위로 벌어지는 나팔 갓. 검정은 납작한 원판 갓
 const forge=list=>{const pos=[],nor=[],col=[],k=new T.Color();for(const [g,y,hex] of list){const q=g.toNonIndexed();q.translate(0,y,0);pos.push(...q.attributes.position.array);nor.push(...q.attributes.normal.array);k.set(hex);for(let i=0;i<q.attributes.position.count;i++)col.push(k.r,k.g,k.b)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));return g}
 const cyl=(a,b,h,n=8)=>new T.CylinderGeometry(a,b,h,n),rib=i=>{const g=new T.BoxGeometry(.035,.62,.035);g.rotateZ(-.42);g.translate(.24,0,0);g.rotateY(i*Math.PI/2);return g}
 const horn=forge([[cyl(.13,.19,.2),.1,STEEL],[cyl(.105,.105,1.75),1.05,STEEL],[cyl(.05,.05,1.75),2.78,STEEL],[cyl(.09,.06,.16),3.66,0x77797a],[cyl(.32,.09,.5,10),3.95,0xd9dedb],[cyl(.37,.36,.07,12),4.23,0x7d8081],...[0,1,2,3].map(i=>[rib(i),3.95,0x77797a])])
 const plate=forge([[cyl(.09,.11,1.1),.55,DARK],[cyl(.055,.055,3.1),2.6,DARK],[cyl(.5,.12,.12,14),4.18,DARK],[cyl(.42,.5,.05,14),4.26,DARK]])
 for(const [g,list] of [[horn,[...P.lamp,...P.guess]],[plate,P.black]]){const m=new T.InstancedMesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.25}),list.length);list.forEach(([x,z],i)=>{dummy.position.set(x,level(x,z),z);dummy.rotation.set(0,(x+z)%1.5,0);dummy.scale.set(1,1,1);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});m.castShadow=m.receiveShadow=true;model.add(m)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshStandardMaterial({map:texture(c),alphaTest:.5,roughness:.5}));m.receiveShadow=true;model.add(m)
})
