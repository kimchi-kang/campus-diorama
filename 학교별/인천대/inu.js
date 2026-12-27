// 인천대학교 송도캠퍼스. 학교 캠퍼스맵의 건물별 공식 사진, 카카오 로드뷰(2025~2026), 위성영상을 보고 적었다.
// 사진에 나오지 않는 뒷면은 앞면과 같은 재료로 추정했다.
{
// 지형지물: 로드뷰에서 길보다 높은 잔디 언덕, 콘크리트 옹벽, 막돌 석축이 확인된 건물
land.rise={19:[2.1,'concrete'],20:[1.7,'concrete'],2:[2.2,'stone'],18:[1.5,'grass'],9:[2.3,'grass'],6:[2.3,'grass'],21:[1.1,'grass'],16:[.9,'grass'],12:[1,'grass'],5:[.7,'grass'],1:[.7,'grass']}
land.dirt={0:1};land.court={10:[0x3f8059,0x3f8059],13:[0x3f8059,0x3f8059]}
land.hedge=.36;land.sign='#24489c';land.edgeLine=true;land.nets=[]
land.trees=()=>Object.keys(land.rise).flatMap(i=>{const p=D.buildings[i][2],xs=p.map(q=>q[0]),zs=p.map(q=>q[1]),out=[];for(let n=0;n<140&&out.length<22;n++){const x=lerp(Math.min(...xs)-17,Math.max(...xs)+17,rand()),z=lerp(Math.min(...zs)-17,Math.max(...zs)+17,rand()),d=inside(p,x,z)?0:edgeDistance(p,x,z);if(d>5&&d<16)out.push([x,z])}return out})
// 인천대학교 송도캠퍼스 정문(동문)과 남2문(2026.8 로드뷰로 측정). 정문은 아카데미로 쪽에 있고, 두 문 모두 파란 기둥과 바퀴 달린 파란 철문, 초록 노면이다.
land.gateZones.push([213,-318,17],[402,-46.5,17],[-338.4,-42.6,14],[-63.7,-377.2,14])
land.extra=[()=>portal(62.2,-244.55,-2.205),()=>{
 const BLUE=0x1f66b4,mesh=masonry('rough',0xb9bcb9)
 const blueGate=(g,name,sub)=>{
  for(const s of [-1,1]){
   g.put(s*3.35,0,0,.42,2.7,.42,BLUE);g.put(s*3.35,0,2.7,.5,.07,.5,0x184f8c)
   // 안쪽으로 열린 철문: 틀, 살, 흰 원형 교표, 바퀴
   const u=s*3.5,L=3.6;for(const e of [.18,1.42])g.put(u,-L/2-.25,e,.09,.12,L,BLUE);for(let i=0;i<=16;i++)g.put(u,-.25-i*L/16,.2,.05,1.3,.05,BLUE)
   g.put(u,-L/2-.25,.45,.12,.78,.78,0xf5f6f4);g.label(u-s*.07,-L/2-.25,.84,.6,.5,'INU',{mode:'channel',color:'#1f5ca8',mainPx:230,weight:800,depth:.01,noShadow:true,dr:-s*Math.PI/2})
   for(const e of [.6,3.4])g.put(u,-e,0,.12,.2,.2,0x2a2c2e)
  }
  g.put(-3.35,.3,2.05,1.15,.55,.06,0x184f8c);g.label(-3.35,.34,2.32,1.1,.5,name,{mode:'channel',sub,color:'#ffffff',subColor:'#dce9f8',mainPx:170,subPx:80,depth:.01,noShadow:true})
 }
 // 돌망태 담장 위 검은 교명판
 const cage=(g,u,v,w,h=1.9,dr=0)=>{g.slab(u,v,0,w,h,.8,mesh,dr);const c=Math.cos(dr),s=Math.sin(dr);for(let i=0;i<=Math.round(w/.6);i++){const t=-w/2+i*w/Math.round(w/.6);g.put(u+t*c,v-t*s,0,.035,h,.86,0x8e9496,cube,dr)}for(let e=0;e<=h;e+=.47)g.put(u,v,e,w,.035,.86,0x8e9496,cube,dr)}
 const nameplate=(g,u,v,e)=>{g.put(u,v+.45,e,3.6,.62,.1,0x1b1d1f);g.label(u,v+.51,e+.31,3.4,.52,'INU 인천대학교',{mode:'channel',color:'#f4f4f0',mainPx:220,depth:.02,noShadow:true})}
 const green=(p,t)=>{p.fill(-3.1,3.1,-14,2.5,'#3f9c86');for(const s of [-1,1])p.line([s*3.1,-14],[s*3.1,6],'#e2b02c',.18);p.line([0,-14],[0,1.5],'#e2b02c',.14);p.text('주차장',-1.55,-8,.95);p.text(t,1.55,-8,.95);p.text('우선도로',0,-2.4,1);p.zebra(-3,3,3.4,7)}

 // 정문(동문)
 const g=gateFrame(217,-322.2,2.478)
 g.apron({u:[-21,17],v:[-15,16],roads:[[-3.1,3.1],[-21,17,8,16]],side:'#b4644c',tile:[.4,.2],draw:p=>{green(p,'보행자');p.fill(-21,17,7,7.6,'#d8a53a');p.line([-21,12],[17,12],'#f1efe8',.14,[3,4])}})
 blueGate(g,'정문','Main Gate')
 // 오른쪽 6m 화강석 교명 기둥: 두 장의 세로판
 {const S=masonry('ashlar',0xa6abae);g.slab(9.6,-4.6,0,2,.35,1.2,S);g.slab(9.1,-4.6,.3,.85,5.9,.7,S);g.slab(10.05,-4.6,.3,.75,5.4,.7,S)
 for(const f of [false,true]){const v=f?-5:-4.22;g.label(10.05,v,3.6,.62,4,'인천대학교',{mode:'channel',vertical:true,color:'#20262b',mainPx:120,depth:.03,flip:f});g.label(9.1,v,4.2,.7,3.2,'INCHEON',{mode:'channel',vertical:true,color:'#2c5f9e',mainPx:90,depth:.03,flip:f})}}
 cage(g,-11.2,-1.6,4.4,1.75);nameplate(g,-12,-1.6,1.05)
 // 초록 지붕 안내판 정자
 {const u=-17.4,v=.4;for(const a of [-1.7,1.7])for(const b of [-.8,.8])g.put(u+a,v+b,0,.13,2.3,.13,0x6d6f6a,pole);const M=new T.Mesh(new T.ConeGeometry(3.1,1,4),plain(0x4c8a78,.6,.1)),[a,b]=g.at(u,v);M.scale.set(1.15,1,.72);M.position.set(a,level(a,b)+2.8,b);M.rotation.y=g.r+Math.PI/4;M.castShadow=true;model.add(M);g.put(u,v,.75,2.9,1.4,.1,0xdfe6e4);g.label(u,v+.07,1.45,2.7,1.25,'캠퍼스 안내도',{mode:'plaque',sub:'INCHEON NATIONAL UNIVERSITY',bg:'#d7e6dc',color:'#2c4c3f',subColor:'#4c6b5d',mainPx:90,subPx:34})}
 g.put(0,-15.5,.1,2,.4,3.4,0xc7c4bb);shrub(...g.at(0,-15.5),.7,1.6)
 g.put(-5.6,-5,0,.16,3.7,.16,0x4b4f52,pole);g.put(-5.6,-5,3.6,.6,.6,.6,0xf0ecdc,pole)
 // 앞 큰길의 신호등과 두 정류장 가운데 캠퍼스 쪽 정류장
 g.put(13.6,4.8,0,.3,7,.3,0x8b9195,pole);g.bar([13.6,4.8,6.4],[2,4.8,6.6],.16,0x8b9195);g.put(4,4.8,6.2,1.7,.44,.3,0x23282b)
 // 정문 승강장은 아래의 로드뷰 대조 좌표에 별도로 배치한다.
 g.register('인천대학교 정문',6.2,24)

 // 남2문
 const s=gateFrame(403,-46.4,.927)
 s.apron({u:[-14,27],v:[-15,15],roads:[[-3.1,3.1],[-14,27,8.5,15]],side:'#b4644c',tile:[.4,.2],draw:p=>{green(p,'보행자');p.fill(-14,27,7.6,8.1,'#d8a53a')}})
 blueGate(s,'남2문','South Gate2')
 cage(s,20.5,-.6,6.4,2.1);nameplate(s,18.6,-.6,1.25);cage(s,-9.6,-.6,5,1.4)
 for(const u of [-5.4,5.4,8.6,11.8]){s.put(u,2.4,0,1.5,.55,.8,0xc9c6bd);shrub(...s.at(u,2.4),.8,1)}
 s.register('인천대학교 남2문',2.8,20)

 // 서문과 북쪽 출입문(2026.8 로드뷰): 같은 파란 문 한 쌍, 양옆 벽돌 보도와 돌망태 교명 담장, 화분
 for(const [x,z,r,name,L,R] of [[-338.4,-42.6,-2.042,'서문',null,14.5],[-63.7,-377.2,-2.339,'북쪽 출입문',-11.5,10.4]]){
  const q=gateFrame(x,z,r)
  q.apron({u:[-16,19],v:[-13,10],roads:[[-3.1,3.1]],side:'#b4644c',tile:[.4,.2],draw:p=>{p.fill(-3.1,3.1,-11,1.5,'#3f9c86');for(const s of [-1,1])p.line([s*3.1,-13],[s*3.1,3],'#e2b02c',.18);p.line([0,-13],[0,1.5],'#e2b02c',.14);p.zebra(-3,3,3.4,7);p.text('주차장',-1.55,-6,.9);p.text('보행자',1.55,-6,.9)}})
  blueGate(q,'INU',name)
  if(L)cage(q,L,-1,4.6,1.9);cage(q,R,-1,5.4,1.9);nameplate(q,R-1.2,-1,1.1);if(L)nameplate(q,L+.3,-1,1.1)
  for(const u of [-5.6,5.6]){q.put(u,1.6,0,1.5,.6,.9,0x8a4d3c);shrub(...q.at(u,1.6),.95,1)}
  for(let i=0;i<8;i++)q.put(0,-3-i*1.2,0,.1,.75,.1,0xe4502c,pole)
  q.register('인천대학교 '+name,2.8,16)
 }
}]
const TRAVERTINE=0xc9ab8e,STONE=0xb9b5ad,ALU=0xb4bcc1,RED=0x96432f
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
  // 브이월드 250,-244. 로터리 안쪽은 접힌 석벽을 사이에 두고 북동쪽 수반과 남서쪽 잔디가 갈린다.
  const island=gateFrame(251,-245,2.486),bedY=island.y0
  const fold=[[-18,0],[-14,0],[-12,-4],[-6,-4],[-1,-6.5],[4,-3.6],[9,-4.2],[13,-1],[18,-1]]
  const basin=fold.concat([[17,2.6],[12,4],[8,6.2],[1,5],[0,7.7],[-8,6.1],[-13,5],[-17,3.6]])
  const shape=new T.Shape(basin.map(([u,v])=>{const [x,z]=island.at(u,v);return new T.Vector2(x,-z)}))
  const water=new T.Mesh(new T.ShapeGeometry(shape).rotateX(-Math.PI/2),waterMaterial(0x435752,true))
  water.position.y=bedY+.2;water.receiveShadow=true;model.add(water)
  for(let i=1;i<fold.length;i++){
   const a=fold[i-1],b=fold[i]
   for(let row=0;row<7;row++){
    const h=.23+row*.34
    island.bar([...a,h],[...b,h],.334,row%2?0x626465:0x6a6b69,.86)
   }
   island.bar([...a,2.49],[...b,2.49],.15,0xb5b4a8,1.1)
   const n=Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])/.66)
   for(let j=0;j<n;j++){
    const u=lerp(a[0],b[0],j/n),v=lerp(a[1],b[1],j/n)
    const [x,z]=island.at(u,v+.66)
    stone(x,bedY+.27,z,.86,.42,.72,0x888782)
   }
  }
  for(let i=0;i<10;i++){
   const t=.42+i*(Math.PI-.84)/9,u=20.9*Math.cos(t),v=-15*Math.sin(t)
   const [x,z]=island.at(u,v)
   for(let j=0;j<4;j++)bushes.push([x,z,1.35+.45*j,1.68-.32*j])
  }
  for(let i=0;i<52;i++){
   const u=-17+i* .66,v=4.4+5.9*Math.sqrt(1-(u/17.5)**2),[x,z]=island.at(u,v+1.6*Math.sin(i*1.8))
   shrub(x,z,1.25+.65*Math.sin(i*.7),1.74)
   if(i%3===0)stone(x,level(x,z)+.4,z,1.82,1.24,1.45,0x76716a)
   if(i%4===1)petals.push([...island.at(u,v-1.7),.9,1.55,0xb77082])
  }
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
  mall.apron({u:[17.8,37.2],v:[-30.5,133],roads:[],side:'#9b5e4b',tile:[.4,.2],draw:({c})=>{
   // 본부 뒤 붉은 마당에 반복되는 마름모와 모서리 점돌
   c.fillStyle='#d09072'
   for(let u=19;u<37;u+=3.2)for(let v=-29;v<73;v+=3.2){
    c.save();c.translate(u,v);c.rotate(Math.PI/4);c.fillRect(-.27,-.27,.54,.54);c.restore()
   }
   // 12m 간격 밝은 화강석 가로 띠
   c.fillStyle='#c4c2bc'
   for(let v=-24;v<=130;v+=12)c.fillRect(17.8,v,19.4,.65)
   // 양쪽 가장자리 화강석 연석 띠
   c.fillRect(17.8,-30.5,.45,163.5);c.fillRect(36.75,-30.5,.45,163.5)
   // 학산도서관(6호관) 북서 정면 화강석 진입 마당(v=74..122, u=25..37.2)
   c.fillStyle='#bdbcb6';c.fillRect(25.2,74,12,48)
   c.fillStyle='rgba(55,55,55,.18)';for(let u=25.2;u<37.2;u+=1.2)c.fillRect(u,74,.04,48);for(let v=74;v<122;v+=1.2)c.fillRect(25.2,v,12,.04)
   // 도서관 입구 노란 점자 유도선
   c.fillStyle='#dfb22c';c.fillRect(25.2,97.2,12,.35)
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
  for(const [cu,cv] of [[-13,17],[12,78]]){
   mall.put(cu,cv,0,4.2,2.6,8.4,0x49535a,glassBox)

   for(const du of [-2.1,2.1])for(const dv of [-3.8,0,3.8])mall.put(cu+du,cv+dv,0,.14,2.65,.14,0x586268,pole)
  }
  // 도서관 진입축의 화단·쉼터와 굽은 조형물. 브이월드 가까이 보기 103,-56.
  const grove=[]
  for(const v of [75.5,119]){
   const u=19.4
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
   for(let j=0;j<8;j++)mall.bar([10+i,73.7+j*1.08,2.5+i*.23],[11+i,73.7+j*1.08,2.73+i*.23],.105,0x374f62,1.04)
  }
  for(const a of [-2,2]){
   mall.put(12+a,85,.28,.05,.94,5.7,0x9bbdbb,glassBox)
   mall.put(12+a,85,1.22,.09,.07,5.7,0x626e71)
   for(const d of [82.3,85,87.7])mall.put(12+a,d,0,.065,1.24,.065,0x656e70)
  }
  // 학산도서관(6호관) 남동측 도로(road[6]) 험프형 붉은 횡단보도(2026.08 로드뷰 inu-29, 5·6호관 통로 교차점 정합)
  const lx=256.5,lz=7.4,lr=Math.atan2(257.6-253,5-15.4)
  const lg=gateFrame(lx,lz,lr)
  lg.apron({u:[-3.25,3.25],v:[-2.5,2.5],roads:[],side:'#9f4b3e',tile:[.5,.5],draw:p=>{
   p.zebra(-3.0,3.0,-1.6,1.6,'#f1efe8')
   for(const sv of [-2.1,2.1])p.line([-3.0,sv],[3.0,sv],'#f1efe8',.16,[.6,.6])
  }})
 })
 // 앞마당 국기 게양대
 ;[0xc23b3b,0xf4f4f2,0x24489c,0x3e8f6a].forEach((c,i)=>{k.box(F,-26-i*3.4,30,0,.1,11,.1,0xd4d8d9,pole);k.box(F,-25.1-i*3.4,30,9.2,1.7,1.15,.03,c)})
}
// 3-1 본부와 홍보관을 잇는 공중 연결통로
designs[32]=k=>{
 k.bridge(k.edge(0).at(0,1),k.edge(2).at(0,1),3.8,7)
 const a=k.edge(1),b=k.edge(3),n=a.at(0,16),m=b.at(0,16),north=n[0]-n[1]>m[0]-m[1]?n:m;k.garage(north[0],north[1],a.r+Math.PI/2)
 k.open(k.p);k.enter(1,0,0,{path:0})}
// 3 홍보관(INU CUBE): 정사각 격자 유리 상자
designs[31]=k=>{
 k.mass(k.p,0,15.6,'clear/tile/1.3',{cope:0xd5d9d8})
 k.door(1,-3.6,2.2,{w:3,canopy:1.6,color:0xb7bbba});k.box(1,-3.6,1.1,0,4.2,3.2,2.2,0xa9b8b8,glassBox)
 const other=D.buildings[5][2];k.bridge(k.edge(0).at(1,0),[(other[8][0]+other[9][0])/2,(other[8][1]+other[9][1])/2],3.8,7)
 k.sign(2,2,.3,13.2,'3',1.6,'#53616b')
}
// 2 교수회관: 회색 석재 세로 기둥, 남동쪽 높은 상자, 남서쪽 유리 매스와 옥상 테라스
designs[5]=k=>{
 const q=k.edge(3).at(E(k,3),-11)
 k.mass([k.p[0],k.p[1],k.p[2],q,k.p[12],k.p[13],k.p[14],k.p[15]],0,19.3,{all:'granite/slot',0:'granite/pair'})
 k.mass(k.pick(6,7,8,9,10,11),0,19.3,'granite/slot')
 k.mass(k.rect(8,-E(k,8),E(k,8),.12,-8.5),0,25,'granite/blank')
 k.sign(8,-6,.3,22.5,'2',2,'#e9e7df')
 const g=k.rect(3,-E(k,3),E(k,3),.1,-11);k.mass(g,0,11.8,'clear/cwband/3.9',{roof:0xb8b5ac})
 k.columns(0,[-8.8,-2.9,2.9,8.8],-1,11.8,3.6,.4,0xaab0b0,true,g);k.columns(2,[-8.8,8.8],-1,11.8,3.6,.4,0xaab0b0,true,g)
 k.box(0,0,-5.5,15.4,21,.4,12.4,0xb1b6b4,cube,g)
 k.door(9,2,0,{canopy:2.6,w:3.1})
 // 2호관 북동쪽 연결부. 유리벽 아래는 보행 통로로 열어 둔다.
 const passage=k.rect(11,-1.84,1.84,.18,-10.8)
 k.mass(passage,5.6,12.4,'clear/cw/3.4',{cope:0xa8b4b4,soffit:0x9a9995})
 k.open(passage)
 k.door(10,1,0,{canopy:2.3,w:2.65,main:false})
 k.box(9,9,.11,5,4.4,3.7,.25,0x343d43)
 for(let i=0;i<17;i++)k.box(9,9,.27,5.1+i*.21,4.4,.064,.19,0x929696)
 k.box(9,9,.33,5,.11,3.7,.15,0xb8babb)
 k.box(9,12,.13,1.4,.65,.46,.16,0x984839)
}
// 4 정보전산원: 세로 석재 기둥, 가로 루버가 걸린 대형 출입구
designs[21]=k=>{
 k.garage(284.6,-197,-1.92,8,12)
 const q=k.notch(9,1.5,15,5.5)
 k.mass(q,0,11,{all:'granite/slot',10:'granite/blank',11:'azure/cw',12:'granite/blank'},{cope:null})
 k.mass(k.p,11,19.6,'granite/slot',{roof:0xdedfd9})
 k.box(9,8.2,.02,11,13.6,8.1,.3,0x4c5254);k.louvers(9,1.5,15,11.3,7.2,.82,.3,STONE)
 k.columns(9,[1.2,8.2,15.2],-.2,0,19.4,1.25,STONE,false)
 k.door(9,4.8,-5.5,{w:4,canopy:2.4});k.open(k.rect(9,1.9,14.6,.3,-5.2))
 strip(k,0,-2.5,2,1,18.4,'azure/cwband');k.louvers(0,4,9,13,5,.8,.3,STONE)
 k.mass(k.rect(1,-14,-2,-4,-12),19.6,22.6,'granite/blank');k.sign(9,15.2,.6,18,'4',1.5,'#59564f')
}
// 5 자연과학/생명과학기술대학(5호관). 브이월드 16방향·통합표면모델, 카카오 로드뷰 19·29·50, 캠퍼스맵 층별 정보 대조.
// 5층 본관 U자형 두 날개동·후면 유리 주동·양측 계단탑 + 4층 동측 유리 연결동·적벽돌 코어·회전 별동 + 2~4층 유리 연결복도.
// 하부 1층 중앙 통로(도로 69↔314), 남동쪽 화강석 대계단·2단 콘크리트 옹벽·지하주차장 아치 진입로·양측 12면 주차장·중정과 광장 조경을 함께 짓는다.
designs[19]=k=>{
 const e12=k.edge(12),at=(s,o)=>e12.at(s,o),F12=real.frame(e12,k.y0)
 const trav=masonry('ashlar',0xc7b6a4),travDark=masonry('ashlar',0xb5a28f),brick=masonry('ashlar',0x8f463b)
 const stoneCol=0xc9baa8,copeCol=0xdad6cc,metal=0x8d9799,darkFrame=0x485559,redWall=0x91463c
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
 const stU0=-3.9,stU1=5.1,stV0=14.2,stV1=26.8,stN=14,stTop=k.y0+.06,stBot=.08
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
  g12.apron({u:[-14.2,30.0],v:[26.8,34.4],roads:[],side:'#ad6650',tile:[.36,.18],draw:({c})=>{
   c.fillStyle='#d29d7e'
   for(let x=-13.5;x<29.5;x+=3.2)for(let y=27.5;y<34;y+=3.2)c.fillRect(x,y,.38,.38)
   // 횡단보도 앞 노란 점자블록(로드뷰 29 확인)
   c.fillStyle='#e2b432';c.fillRect(-2.6,32.6,6.4,.62)
  }})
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
   const wallSeg=(a,b,h,yBase=0)=>{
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
   for(let u=7.5;u<=19.5;u+=1.5)bushes.push([...at(u,29.5),.58,.92])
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
    const v=15.0+i*1.12,h=lerp(2.05,.18,i/9),[sx,sz]=at(26.2,v)
    part(sx,h-.24,sz,2.6,.24,1.15,i%2?0xb8b6ae:0xc4c2ba,e12.r)
   }
  }

  // 4) 동측 유리 연결동(e16) 앞 지하주차장 진입 경사로 & 반투명 청록색 아치 캐노피(로드뷰 50·브이월드 back-mesh 대조!)
  {
   const ru=-.6,rv0=9.4,rv1=25.6,rw=8.8,rLen=rv1-rv0,rMid=(rv0+rv1)/2
   const [cx,cz]=k.edge(16).at(ru,rMid),r=k.edge(16).r
   // 램프 내부 아스팔트 바닥(잔디 제거 + 황색 중앙선) 및 터널 어두운 개구부
   g16.apron({u:[ru-rw/2,ru+rw/2],v:[rv0,rv1+.8],roads:[],side:'#4d5053',tile:[4,4],draw:p=>{
    p.line([ru,rv0],[ru,rv1],'#e0b22f',.16)
    p.line([ru-rw/2+.3,rv0],[ru-rw/2+.3,rv1],'#efeee6',.12)
    p.line([ru+rw/2-.3,rv0],[ru+rw/2-.3,rv1],'#efeee6',.12)
   }})
   // 터널 입구 어두운 개구부(지하 진입 암부)
   const [botX,botZ]=k.edge(16).at(ru,rv0)
   part(botX,-.5,botZ,rw-.4,4.2,2.2,0x16191b,r)
   // 양측 경사 콘크리트 옹벽(로드뷰 50 확인)
   for(const side of [-1,1]){
    const [sx,sz]=k.edge(16).at(ru+side*(rw/2+.22),rMid)
    part(sx,-.4,sz,.48,2.55,rLen+.6,0xc5c4bc,r)
    part(sx,2.15,sz,.58,.12,rLen+.7,0xd8d7cf,r)
    // 아치 지지 강재 기둥(5쌍)
    for(let i=0;i<=5;i++){
     const [px,pz]=k.edge(16).at(ru+side*(rw/2+.1),lerp(rv0,rv1,i/5))
     part(px,2.1,pz,.14,1.55,.14,0x5a6566,r)
    }
   }
   // 반투명 청록색 폴리카보네이트 아치 캐노피 + 강재 아치 리브(동일 매개변수 곡면으로 정밀 일치)
   const R=rw*.62,rArcY0=3.65-R*Math.cos(Math.PI*.32)+1.15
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
   part(gx,3.42,gz,rw-.8,.54,.12,0xd8c636,r)
   g16.label(ru,rv1+.6,3.69-g16.y0,rw-1.8,.42,'지하주차장',{mode:'channel',color:'#20262a',mainPx:150,depth:.015,noShadow:true})
   const [px,pz]=k.edge(16).at(ru+rw/2+1.2,rv1+2.2),py=level(px,pz)
   part(px,py,pz,.48,2.25,.22,0x1d4f91,r)
   g16.label(ru+rw/2+1.2,rv1+2.33,py+1.72-g16.y0,.36,.52,'P',{mode:'channel',color:'#f4f6f8',mainPx:210,depth:.015,noShadow:true})
   // 진입로 앞 흰색 횡단보도(v=28..31)
   g16.apron({u:[-5.2,4.2],v:[26.5,31.2],roads:[],side:'#5c5e60',tile:[1,1],draw:p=>{
    p.zebra(-4.5,3.5,27.2,30.4,'#f0eee6')
   }})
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
    // 주차장 진입구 횡단보도(v=32.5..35.4)
    c.fillStyle='#f0efe7'
    for(let u=-25.5;u<=-18.5;u+=.92)c.fillRect(u,32.5,.48,2.9)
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
   // 도로 6 위 험프형 횡단보도(대계단 정면, 로드뷰 29·브이월드 back-mesh)
   const [hx,hz]=at(.5,38.4),hr=e12.r+Math.PI/2
   const hg=gateFrame(hx,hz,hr)
   hg.apron({u:[-3.4,3.4],v:[-2.8,2.8],roads:[],side:'#925944',tile:[.5,.5],draw:p=>{
    for(let u=-3.2;u<3.2;u+=.92)p.fill(u,u+.46,-1.8,1.8,'#f0eee6')
    for(const sv of [-2.4,2.4])p.fill(-3.2,3.2,sv-.22,sv+.22,'#e5b334')
   }})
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
   g12.apron({u:[-32.0,34.5],v:[-77.2,-73.7],roads:[],side:'#bab8b1',tile:[.6,.6],draw:({c})=>{
    c.fillStyle='rgba(55,55,55,.12)'
    for(let u=-32;u<34.5;u+=1.2)c.fillRect(u,-77.2,.04,3.5)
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
 const edge=k.edge(0),F=real.frame(edge,k.y0),at=(s,d)=>edge.at(s,-d)
 const rect=(a,b,c,d)=>k.rect(0,a,b,-c,-d)
 const steel=0xa8afb3,light=0xd3d7d9,frame=0x526468,brick=masonry('ashlar',0x9d453b)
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
 function screen(poly,j,lo,hi,openTop){
  const e=k.edge(j,poly),f=real.frame(e,k.y0),L=e.L/2,h=(hi-lo)/2
  const n=Math.round(e.L/2.68),pitch=e.L/n
  const rows=[]
  for(const y of [lo,lo+h])rows.push([y,y+.85,1,.65],[y+.85,y+h-1,2],[y+h-1,y+h,1,.75])
  real.curtain(f,-L,L,rows,{o:-.25,pitch:pitch/2,frame:0x52616a,wide:.064,deep:.16,floors:[lo,lo+h]})
  for(let i=0;i<n;i++){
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
  if(j!==0)screen(back,j,10.9,20.2,2.6)
 }
 // 양측 붉은 벽, 매입창과 허리층 유리 띠
 for(const side of [-1,1]){
  const wall=rect(-28,28,6,99)
  const e=k.edge(side<0?3:1,wall),f=real.frame(e,k.y0),L=e.L/2,holes=[]
  for(let i=0;i<17;i++){
   const s=-L+2.7+5.37*i
   if(i%4===1)holes.push([s-.62,s+.62,1.35,6.72,[3.92,5.97]])
   else for(const y of [1.08,4.67])holes.push([s-.78,s+.78,y,y+2.26,[y+1.64]])
  }
  real.wall(f,-L,L,-1,7.9,holes,{skin:brick,inset:.28,floor:3.85})
  real.bar(f,0,-.08,7.88,e.L,.19,.56,0xb6b6b0)
  const recess=real.frame({...e,at:(s,o)=>e.at(s,o-2.45)},k.y0)
  glass(recess,-L,L,8,10.9)
  glass(recess,side>0?-L:L-59,side>0?-L+59:L,10.9,12.6)
  real.soft(recess,-L,L,10.8,8.05,.04,.47)
 }
 real.plate(rect(-28,28,6,99),k.y0+7.78,.22,plain(0xb6b7b1,.83,0))
 k.mass(rect(-22,22,65,76),8,20.8,'teal/cw/4.2',{autoRoof:false,cope:light,roof:0xcacfd1})
 for(let i=-4;i<=4;i++){
  real.bar(F,i*4.65,-70.5,20.8,1.54,.18,6.7,steel)
  real.bar(F,i*4.65,-70.5,20.98,1.28,.06,6.35,0x425463)
 }
 // 학교 사진의 유리 로비, 가로 차양, 수직 청회색 코어와 양쪽 붉은 돌출 벽
 function lobby(f,rear){
  const a=rear?-13:-16,b=rear?14:15,H=rear?10.9:12.6
  real.curtain(f,a,b,[[0,3.4,2],[3.4,4.1,1,.56],[4.1,7.55,2],[7.55,8,1,.61],[8,H,2]],{pitch:1.28,floors:[0,4.1,8],frame,shade:.9})
  for(let y=7.82;y<H;y+=.49)real.bar(f,(a+b)/2,.31,y,b-a+.15,.105,.68,steel)
  for(const side of [-1,1]){
   const left=side<0,l=left?(rear?-31:-28):b,r=left?a:(rear?31:28)
   const holes=left?[[l+1.7,l+3.1,1.2,5.17,[3.8]],[l+4,l+5.2,4,6.5]]:[[l+2.7,r-2,3.9,6.8,[6.15]]]
   real.wall(f,l,r,-.83,7.92,holes,{o:1.25,skin:brick,inset:.35})
   real.bar(f,(l+r)/2,.7,7.92,r-l,.17,1.5,light)
   for(const x of [l,r])real.bar(f,x,.45,-.25,.15,8.17,1.42,0x91443c)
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
  real.column(x,k.y0-.31,z,11.21,.46)
 }
 for(const s of [-28.5,28.5]){
  const [x,z]=at(s,1.55);real.column(x,k.y0-.26,z,12.86,.46)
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
 real.bar(F,-25,-82,20.21,11.6,2.9,11.9,0xb6bab7)
 real.bar(F,-25,-82,23.11,12,.18,12.24,0xd7d1c0)
 for(const s of [-11,0,11]){
  for(const x of [-3.7,3.7])real.bar(F,s+x,-93,20.2,.1,.91,3.88,steel)
  for(let i=-4;i<=4;i++)for(let j=0;j<3;j++){
   real.bar(F,s+i,-91.3-j*1.65,21.1-j*.08,.99,.12,1.64,0x355975)
  }
 }
 // 측면에서 돌출되는 붉은 저층 날개를 닫고 보행로에서 보이는 모서리까지 이어 준다.
 for(const a of [-1,1]){
  real.bar(F,27.85*a,-2.8,-.45,.3,8.38,6.5,0x944439)
  real.bar(F,31*a,-98,-.45,.3,8.4,11.5,0x944439)
  real.bar(F,29.5*a,-92.35,-.45,3,8.4,.3,0x944439)
  real.bar(F,29.5*a,-98,7.92,3.24,.14,11.6,light)
  real.bar(F,25.55*a,-99,7.9,.26,3,1.9,frame)
 }
 real.bar(F,0,-76.2,10.91,64,9.28,.4,steel)
 // 건물 뒤 보도와 앞마당은 차도 6과 두 옆길을 남겨 놓는다.
 const garden=gateFrame(...at(0,0),edge.r)
 const rearPaving=rect(-32,32,104,116)
 const rectFront=rect(-32,32,-22,0)
 land.paved.push((x,z)=>inside(rearPaving,x,z)||inside(rectFront,x,z))
 land.extra.push(()=>{
  garden.apron({u:[-32,32],v:[-116,-104],roads:[],side:'#b4b1aa',tile:[.6,.6],draw:p=>{
   p.fill(-8,12,-116,-104,'#888652')
   for(let i=-8;i<12;i+=.5)p.fill(i,i+.035,-116,-104,'#7c8152')
   for(const a of [-30,24])p.fill(a,a+5,-114,-105,'#687a42')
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
 k.mass(k.p,0,18,{all:[[4,'redpanel/shop'],[18,'azure/cwband/3.5']]},{roof:0x8e7a5e})
 for(const [j,d] of [[3,11],[7,11],[1,9],[9,9]]){
 const L=E(k,j)+.15,r=k.rect(j,-L,L,.2,-d);k.mass(r,0,19.6,{all:[[4,'travertine/blank'],[19.6,'travertine/sparse']]})
 k.crown(r,19.6,4.6,1.35,TRAVERTINE,3);strip(k,j,L-3.2,L-1.4,4.4,18.6,'azure/cwband',.36)
 }
 k.door(11,2,0,{canopy:2.6});k.door(3,-4,.2,{main:false,known:true});k.door(7,-4,.2,{main:false})
 k.sign(3,-7,.4,17.6,'7',1.7,'#5d5449')
}
// 8 공과대학. 브이월드 16방향, 인천대 사진. 도로 85·86에서 306·307까지 필로티를 비운다.
designs[2]=k=>{
 const skin=masonry('ashlar',0xc6b7aa),brick=masonry('ashlar',0x9d5144),edge=0xd4c8b9,metal=0x879191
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
  facade(j,forward?-l:l-7,forward?-l+7:l,false)
 }
 for(const j of [10,11,12,13,15,17,19,21,23,24,25,26]){
  const L=k.edge(j).L/2
  facade(j,-L,L,![15,17,19,21].includes(j))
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
   real.bar(f,s,-.21,base,w,H-base+.55,.62,0xb9ada4)
   for(const y of floors)real.bar(f,s,.13,y,w,.108,.2,0x847d78)
   for(const a of [-1,1])real.bar(f,s+a*(w/2-.33),.15,base,.67,H-base+.64,.76,edge)
   real.bar(f,s,.14,H,w,.64,.8,edge)
   real.bar(f,side*(L-.7),-1,-.62,.79,6.28,.83,edge)
  }
  real.curtain(f,-1,1,panes,{floors,o:-.57,pitch:.96})
  real.curtain(f,-L,L,[[0,3.4,0],[3.4,base,1]],{o:-3.2,shade:.62})
  k.door(j,0,-3.06,{main:false,canopy:1.22})
  k.open(k.rect(j,-L,L,.45,-3.14))
  for(const a of [-1,1])real.bar(f,a*(L-.26),-8,-.3,.5,5.94,9.8,0x9a5144)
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
 const yards=[paved(19,50,-2,97),paved(68,100,-2,97),paved(-1,118,-16,1)]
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
   court(l,r,0,79.3,u)
   court(l,r,79.3,93,u)
   for(const s of [l+3.6,r-3.8])for(const t of [16,25,34,43,52]){
    garden(s,t,4.8,7.8,true)
   }
   for(const s of [l+6,r-6])garden(s,85,6.7,6.4,true)
   for(const t of [22,38,49])for(const s of [l+6.9,r-7.1]){
    for(let i=0;i<4;i++)g.put(s-.18+i*.12,-t,.64,.105,.051,1.84,0x90613f)
    for(const a of [-.7,.7])g.put(s,-t+a,0,.46,.64,.073,0x535a5d)
   }
  }
  court(0,118,-17.7,0,null)
  for(const u of [10,59,108])court(u-9,u+9,0,7,null)
  for(const u of [3,26,46,68,89,100])garden(u,-10.9,5.4,7.25,true)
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
  for(const u of [32,42,72,84]){
   if(!onLane(...at(u,97),-1,.9))garden(u,97,3.25,4.25,true)
  }
  plantTrees(trees)
 })
}
// 9 공동실험실습관. 브이월드 16방향, 학교 캠퍼스맵 사진. 패널 규격과 설비 수는 추정이다.
designs[3]=k=>{
 const high=k.pick(4,5,6,7,8,9,10,11,12,13),low=k.pick(13,14,15,0,1,4),tail=k.pick(1,2,3,4)
 const edge=k.edge(8),at=(u,d)=>edge.at(u-edge.L/2,-d),F=real.frame(edge,k.y0)
 const steel=0x92999d,sill=0xc1c6c6,dark=0x414f57
 // 모듈 패널 사이 홈과 창의 깊이를 분리한다.
 const skin=plain(0xa7afb4,.57,.27),shade=plain(0x838d95,.61,.26)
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
    if(n&&!(poly===tail&&j===3)&&!(tall&&[7,9].includes(j))){
     for(let i=0;i<n;i++){
      const s=-L+(i+.5)*e.L/n
      if(tall){
       for(const y of front?[9.5,13.7]:[5.45,9.65,13.85]){
        holes.push([s-.88,s+.88,y,y+1.52,[y+1.04]])
        real.bar(f,s,-.17,y,.062,1.52,.09,dark)
       }
      }else{
       for(const y of [2.1,6.7])holes.push([s-1.72,s+1.72,y,y+1.06,[y+.76]])
       for(const y of [2.1,6.7])for(const a of [-1,0,1])real.bar(f,s+a*.89,-.17,y,.05,1.06,.11,dark)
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
 for(const [j,s,w,h] of [[8,8.4,4.1,3.47],[14,-10,4.4,3.7],[15,-2,8.6,6.41]]){
  const f=real.frame(k.edge(j),k.y0)
  real.bar(f,s,.14,0,w+.52,h+.3,.41,dark)
  real.bar(f,s,.37,0,w,h,.08,steel)
  for(let y=.17;y<h;y+=.19)real.bar(f,s,.42,y,w,.031,.036,0x747d83)
  real.bar(f,s,.57,h,w+.42,.39,1.24,sill)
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
// 10 게스트하우스: 발코니 격자와 작은 창의 석재 벽
designs[1]=k=>{
 k.mass(k.p,0,16.4,{all:'travertine/punch',8:'travertine/balcony',9:'travertine/balcony',4:'travertine/punch'},{roof:0x8c8468})
 for(const j of [8,9]){const L=E(k,j);for(let f=1;f<4;f++)k.box(j,0,.35,16.4-f*3.85-.2,L*2-.3,.34,.9,0xd9c9b2);for(let i=0;i<=Math.round(L*2/4.1);i++)k.box(j,-L+.2+i*(L*2-.4)/Math.round(L*2/4.1),.35,0,.42,16.2,.9,i%2?0xc77d55:0xd9c9b2)}
 k.mass(k.rect(4,-E(k,4),-E(k,4)+9,.12,-10),0,19.2,'travertine/blank');k.box(4,-E(k,4)+4.5,.1,16.8,5.4,1.5,.4,0x39464a)
 k.door(4,-13,0,{canopy:2.8});k.sign(4,-E(k,4)+3,.35,14.6,'10',1.5,'#5d5449')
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
   real.wall(F,-L,L,-1,7.87,holes,{skin:masonry('ashlar',0xa05345),floor:3.85})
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
 real.bar(roof,8-spine.L/2,-9,15.42,3.9,2.9,16,0x964f43)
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
 k.mass(k.p,0,19.8,{all:[[4.2,'strata/shop'],[19.8,'strata/ribbon/3.9']],3:'strata/blank',4:'strata/blank'},{cope:0x8f9395})
 const L=E(k,8);strip(k,8,-L+3,-L+15,5,18.6,'smoke/cwband',.5);k.frame(8,-L+2.4,-L+15.6,4.6,14.8,.7,.9,.45,0x54595c)
 k.mass(k.rect(8,L-4,L,.7,-6),0,23.4,'smoke/cw');k.mass(k.rect(2,-6,8,-4,-14),19.8,22.4,'strata/blank')
 k.mass(k.rect(13,-13,3,-3,-20),19.8,[25.6,20,20,25.6],'azure/tile',{roof:0x9fb4ba})
 k.door(8,L-8,0,{canopy:2.4});k.door(10,0,0,{main:false,known:true});k.sign(8,L-7,.3,17.6,'12',1.5,'#d8dcdc')
}
// 13 사회과학대학·법과대학: 석재 3개 층 위 유리 2개 층, 4층 높이 출입구, 유리 계단탑과 붉은 부속동
designs[12]=k=>{
 const q=k.pick(20,21,22,23,0,1,2,3,4,5,6,7,8,9,10,19),L=E(k,0,q),n=k.notch(0,-L+11,-L+21,6,q)
 k.mass(n,0,13.6,{all:[[4,'travertine/shop'],[13.6,'travertine/grid/4.8']],1:'travertine/blank',2:'azure/cw',3:'travertine/blank'},{cope:null})
 k.mass(q,13.6,22.2,'azure/cw/4.3',{eave:1.4,thick:.4,soffit:0x8f9391})
 for(let i=0;i<=16;i++)k.box(0,lerp(-L+.4,L-.4,i/16),.25,13.6,.28,8.5,.5,0x8b979d,cube,q)
 k.columns(0,[-L+16],-1.2,0,13.6,1.5,0xa9a49c,false,q);k.open(k.rect(0,-L+11.3,-L+20.7,.4,-5.6,q))
 k.door(0,-L+18.4,-6,{canopy:1.4,known:false},q)
 k.mass(k.rect(0,-L-.4,-L+7,.8,-7,q),0,25.6,'clear/tile',{cope:0xb9c1c4})
 k.mass(k.pick(11,12,13,14,15,16,17,18),0,9.4,{all:[[4,'redpanel/sparse'],[9.4,'redpanel/pair']]});k.sign(0,-L+3,1,23.6,'13',1.4,'#56636c',q)
}
// 14 동북아경제통상·글로벌정경·물류: 벽돌 1층, 석재 격자창 3개 층, 유리 꼭대기 층과 넓은 처마
const business=(top,balcony)=>k=>{
 k.mass(k.p,0,top,{all:[[4.2,'redpanel/shop'],[15.6,'travertine/grid/3.8'],[top,'azure/cw/'+(top-15.6).toFixed(1)]]},{eave:2,thick:.38,eaveColor:0xbba57f,roof:0x8d927f})
 for(const j of [0,1,2,3]){const L=E(k,j),n=Math.round(L*2/4.3);for(let i=0;i<=n;i++)k.box(j,lerp(-L+.2,L-.2,i/n),.15,15.6,.26,top-15.8,.4,0x87949a)}
 for(const j of balcony)for(const y of [7.4,11.2,15])for(const s of [-1,1]){k.box(j,s*E(k,j)*.45,1,y,3.6,1.15,2,0xd2b698)}
 k.door(2,-3,0,{canopy:2.4});k.sign(1,-E(k,1)+3,.3,13.6,'14',1.4,'#5d5449')
}
designs[9]=business(20.8,[3]);designs[6]=business(20.8,[]);designs[10]=business(20.8,[1])
designs[33]=designs[34]=k=>{k.mass(k.p,0,16.4,'azure/cw');k.door(1,0,0,{path:3})}
// 15 인문대학: 석재 2개 층 위 유리 3개 층, 검은 유리 돌출부, 남쪽 붉은 벽과 발코니
designs[18]=k=>{
 const glass=[[7.8,'travertine/grid/3.9'],[20.6,'clear/cw/4.2']],back=[[11.6,'travertine/pair'],[20.6,'azure/cwband']]
 k.mass(k.p,0,20.6,{all:back,2:glass,6:glass,7:'redpanel/pair',8:'redpanel/sparse',0:'redpanel/sparse',3:'smoke/cw',4:'smoke/cw',5:'smoke/cw'},{eave:.7})
 for(const j of [2,6]){const L=E(k,j),n=Math.round(L*2/4.6);for(let i=0;i<=n;i++)k.box(j,lerp(-L+.3,L-.3,i/n),.3,7.8,.42,12.6,.6,0xaab3b7)}
 k.frame(4,-E(k,4)-.2,E(k,4)+.2,.3,20.6,.9,.8,.2,0x70797e)
 for(const y of [6,10,14])k.box(7,-7,1,y,4.6,1.1,2,0xb7bcbc)
 k.door(6,-14,0,{canopy:2.4});k.door(10,4,0,{main:false});k.sign(7,8,.3,18.4,'15',1.6)
}
// 16 예술체육대학: 띄운 긴 석재 상자 아래 타원형 유리 원통
designs[16]=k=>{
 const e=k.edge(2),L=e.L/2,q=k.notch(2,-6,L-.5,8)
 k.mass(q,0,11.6,{all:'travertine/wide',3:'travertine/blank',4:'smoke/cw',5:'travertine/blank'},{cope:null})
 k.mass(k.p,11.6,20,'travertine/pair/4.2',{soffit:0x5c5650,roof:0x8d8a6c})
 k.drum(e.at(23,-3.5),14.5,9.5,0,10.6,'clear/tile',{turn:-e.r,roof:0xa7aaa5,cope:0xc3c8c8})
 k.columns(2,[-3,4,38.4],-1,0,11.6,.7,0x9da3a5);k.open(k.rect(2,-5.6,8,.4,-7.6))
 strip(k,2,-26,-14,8,14,'smoke/cwband',1.2);k.door(2,1,-8,{canopy:1.6,w:5,path:6})
 k.mass(k.rect(4,-6,6,-7,-15),20,22,'azure/tile');k.mass(k.rect(4,18,30,-5,-13),20,23,'paint/blank');k.sign(2,L-6,.3,17.8,'16',2,'#4c9c92')
}
// 17 학생회관. 두 날개 사이 개방 복도와 V자 지지대, 주출입구 앞 원형 쉼터
designs[30]=k=>{
 const white=0xced0cc,steel=0x77838a,stone=masonry('ashlar',0xc4b9a9),red=masonry('ashlar',0xa24c43)
 const e=k.edge(0),at=(u,v)=>e.at(u-e.L/2,-v)
 for(const j of [13,7]){
  const L=E(k,j),r=k.rect(j,-L,L,0,-14.8),inner=k.rect(j,-L+2.4,L-2.4,-2.2,-12.6)
  k.mass(r,4.4,17,{all:null},{cope:null,soffit:0x8f9090,roof:0xb5ae9f,autoRoof:false})
  for(let b=0;b<4;b++){
   const f=real.frame(k.edge(b,r),k.y0),l=k.edge(b,r).L/2,short=b%2===1,holes=[]
   const count=short?3:15
   for(const y of [5.3,9.2,13.1])for(let i=0;i<count;i++){
    const s=(i+.5)*l*2/count-l,w=short?.63:1.07
    holes.push([s-w,s+w,y,y+2.92,[y+2.05]])
   }
   real.wall(f,-l,l,4.5,17.32,holes,{skin:short?red:stone,floor:3.9,inset:.28})
   for(const h of [4.4,8.2,12.1,16]){
    real.bar(f,0,0,h,l*2,.86,.41,white)
    real.bar(f,0,.22,h,l*2,.056,.06,steel)
   }
   real.bar(f,0,-.1,17.3,l*2+.24,.12,.52,white)
   const g=real.frame(k.edge(b,inner),k.y0),w=k.edge(b,inner).L/2
   real.curtain(g,-w,w,[[0,2.94,0],[2.94,3.7,2],[3.7,4.4,1]],{pitch:1.24,frame:steel})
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
  k.door(1,2,-2.29,{main:j===13,canopy:0,w:3.4},r)
  if(j===13){
   k.box(0,-L+8,1.34,3.18,11,.17,3.21,0x345f90,cube,r)
   for(let i=-4;i<=4;i++)k.box(0,-L+8+i*1.2,1.35,3.28,.06,.04,3.17,white,cube,r)
  }
  const roof=real.frame(k.edge(0,r),k.y0),s=j===13?11:-15
  real.bar(roof,s,-7,17,8.5,3.16,6.68,0x984943)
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
const tower=(k,r,h,side,end,opt={})=>{
 k.mass(r,7.6,h,{0:side,2:side,1:end,3:end},{cope:0xd7d4cb,roof:opt.roof??0x8d9aa2})
 k.box(0,0,-k.edge(1,r).L/2,h+1.7,k.edge(0,r).L+1.6,.35,k.edge(1,r).L+1.6,0x7f7d78,cube,r);k.columns(0,[-k.edge(0,r).L/2+1,0,k.edge(0,r).L/2-1],-1,h,1.8,.4,0x8e8c86,false,r);k.columns(2,[-k.edge(0,r).L/2+1,0,k.edge(0,r).L/2-1],-1,h,1.8,.4,0x8e8c86,false,r)
 if(opt.red)for(const j of [0,2]){const L=k.edge(j,r).L/2;for(let i=1;i<4;i++)k.box(j,lerp(-L,L,i/4),.1,7.8,.32,h-8,.24,0xc04a41,cube,r)}
 if(opt.slit)for(const j of [1,3])strip(k,j,-1,1,8,h-.4,opt.slit,.2,r)
}
const dormBase=[[3.9,'redpanel/shop'],[7.6,'redpanel/ribbon']]
designs[22]=k=>{
 k.mass(k.p,0,7.6,{all:dormBase},{roof:0x9a8f7d})
 tower(k,k.rect(20,-15.8,15.8,-.4,-18.6),36.6,'paint/dorm/2.9','orange/sparse/2.9',{red:true})
 tower(k,k.rect(2,-15.8,15.8,-.4,-17.4),36.6,'paint/dorm/2.9','orange/sparse/2.9',{red:true})
 const r=k.rect(27,-13.6,30.5,-1.2,-16);tower(k,r,42.4,'paint/dorm/2.9','orange/sparse/2.9')
 for(const j of [0,2])for(const s of [-1,1]){strip(k,j,s*14-(s<0?8:0),s*14+(s>0?8:0),7.8,42.4,'orange/blank',.5,r);strip(k,j,s*16.4-1,s*16.4+1,9,40,'azure/cwband/2.9',.75,r)}
 k.door(9,0,0,{w:5,canopy:3.4});k.sign(0,0,.8,40.6,'18-1',1.4,'#5a5552',r)
}
designs[24]=k=>{
 k.mass(k.p,0,7.6,{all:[[3.9,'orange/shop'],[7.6,'orange/ribbon']],8:'azure/cw',9:'azure/cw',10:'azure/cw',11:'azure/cw',1:'azure/cw',2:'azure/cw',3:'azure/cw'},{roof:0x9a8f7d})
 for(const [j,d] of [[0,26.6],[5,32]]){const L=E(k,j)-.4
 tower(k,k.rect(j,-L,L,-.3,-d*.48),35.4,'orange/dorm/2.9','orange/sparse/2.9');tower(k,k.rect(j,-L+1.5,L,-d*.5,-d),40.2,'paint/dorm/2.9','paint/sparse/2.9',{red:true})}
 k.box(9,0,1,8,18,.4,4,0x6f6c67);k.door(9,0,0,{w:4.6,canopy:3});k.sign(0,E(k,0)-5,.1,33,'18-2',1.4,'#5a3f30')
}
designs[25]=k=>{
 k.mass(k.p,0,7.6,{all:dormBase},{roof:0x9a8f7d})
 tower(k,k.rect(0,-18,18,-.5,-14.4),40.2,'paint/dorm/2.9','paint/blank',{slit:'smoke/cwband/2.9'})
 tower(k,k.rect(1,-17,20,-.5,-16),36.6,'paint/dorm/2.9','paint/sparse/2.9')
 tower(k,k.rect(2,-24.6,24.6,-.5,-14.4),40.2,'paint/dorm/2.9','paint/blank',{slit:'smoke/cwband/2.9'})
 k.door(5,0,0,{w:4.6,canopy:4});k.sign(2,-20,-.1,38.2,'18-3',1.4,'#c79a3c')
}
// 19 융합자유전공대학: 창 없는 밝은 패널 홀, 상부 짙은 루버, 돌출한 짙은 석재 탑
designs[17]=k=>{
 k.mass(k.pick(9,0,1,2),0,8.6,{all:[[4.2,'cream/shop'],[8.6,'cream/ribbon']]})
 k.mass(k.pick(3,4,5,6,7,8),0,13,{all:[[9.2,'cream/blank'],[13,'darkmetal/blank']],0:'cream/blank',1:'cream/blank'},{roof:0xb1ad96})
 k.box(3,0,.05,0,.7,13,.3,0x55595a);k.box(4,3,.06,1,3,.7,.2,0x4a5052)
 k.mass(k.rect(9,-E(k,9)-3,-E(k,9)+3,.8,-7),0,14.2,'strata/blank');strip(k,9,-E(k,9)-1.6,-E(k,9)+1.6,8.6,12.4,'smoke/cw',1)
 k.door(9,-E(k,9)+7.5,0,{w:4.4,canopy:3});k.sign(4,-6,.2,11,'19',1.6,'#5d6468')
}
// 20 스포츠센터: 검은 석재 하부, 띠창, 은색 골판 상부
designs[15]=k=>{
 const dark=[[7.6,'basalt/blank'],[9.2,'clear/cw/1.6'],[15.2,'metal/blank']]
 k.mass(k.p,0,15.2,{all:dark,7:'metal/blank',5:'metal/blank',3:'metal/blank',0:'metal/blank',1:'metal/blank'},{cope:0x8f999e,roof:0xd8d8cd})
 for(let y=9.6;y<15;y+=.55)for(const j of [10,13,14])k.box(j,0,.1,y,E(k,j)*2,.12,.2,0xc3cacd)
 const L=E(k,10);strip(k,10,-L,-L+5.6,0,7.6,'clear/tile',.35);k.door(10,-L+11.6,.6,{w:5.4,h:3,canopy:.9,color:0x9a9d9e});k.frame(10,-L+8,-L+15.2,0,4.6,.6,1.4,.5,0x8f9496)
 for(let i=0;i<4;i++){k.box(10,L-13+i*2.1,.12,3.4,.95,3,.2,0xdfe2e0);k.box(10,L-13+i*2.1,.2,3.55,.7,2.7,.12,0x6d8086,glassBox)}
 k.sign(10,L-8,.45,12.8,'20',2.4,'#c79a3c')
}
// 21 체육관: 북동쪽으로 높아지는 은색 격자 상자와 색 조각창, 아래는 유리
designs[26]=k=>{
 const e=k.edge(11),h=k.p.map(([x,z])=>{const [u,v]=e.at(0,0),[a,b]=e.at(0,-70);const t=((x-u)*(a-u)+(z-v)*(b-v))/4900;return lerp(18,11.4,clamp(t,0,1))})
 const low=k.pull(11,4)
 k.mass(low,0,8.6,{all:[[4.6,'cream/sparse'],[8.6,'clear/cw/4']]},{cope:null})
 k.mass(k.p,8,h,'silver/blank',{roof:0xe6e6df,soffit:0x8f8a72})
 k.columns(11,[-17,-8.5,0,8.5,17],-1,0,8,.7,0xc3c7c7);k.open(k.rect(11,-18,18,.4,-3.6))
 for(const j of [0,2,8,10,11]){const L=E(k,j);for(let i=0;i<L*.55;i++){const a=(i*.618+j*.37)%1,b=(i*.414+j*.23)%1;k.box(j,lerp(-L+2,L-2,a),.06,9+b*(j===2||j===8?2.4:6),.5+1.3*((i*.73)%1),.5+.8*((i*.29)%1),.16,[0x3f7fae,0x5b9bc4,0x2f5f8f,0x6f7f8f,0xc9a94e][i%5])}}
 const r=k.rect(8,-7,7,3,-1);k.mass(r,3.8,9.4,'cream/blank');k.columns(0,[-6.2,0,6.2],-.6,0,3.8,.7,0xd2cec3,false,r);k.sign(0,5,.12,8,'21',1.7,'#5d6468',r)
 k.door(8,0,0,{w:5,canopy:0})
}
// 22 학군단: 기울어진 붉은 매스와 석재 2층
designs[28]=k=>{
 const L=E(k,3);k.mass(k.p,0,8.4,{all:[[3.8,'travertine/shop'],[8.4,'travertine/sparse']]},{roof:0xa39c86})
 k.mass(k.rect(3,-L-.4,-L+9.5,1,-16),0,[15,11,11,15],'redpanel/blank',{roof:0x7d3828});strip(k,3,-L+.1,-L+1.7,1,13,'azure/tile',1.3)
 strip(k,3,-L+3.6,-L+9.5,0,8.6,'azure/cw/4.3',1.25);k.door(3,-L+7,1.4,{canopy:1.6})
 for(let i=0;i<3;i++)k.box(3,-L+13+i*2,3.4,0,.09,11,.09,0xd6d9da,pole);for(let i=0;i<3;i++)k.box(3,-L+13.7+i*2,3.4,9.6,1.3,.9,.04,[0x2c4f9e,0xf0f0f0,0x3b3f8c][i])
}
// 23 강당·공연장: 검은 석재 무대동, 기울어진 흰 벽, 유리 로비, 북쪽 유리 원통
designs[0]=k=>{
 const lobby={eave:1.6,thick:1.2,eaveColor:0xeeede8,roof:0xb4a98a}
 k.mass(k.pick(22,23,24,25,26,27,28,29,30,31,32,33,34,35,36),0,8.4,{all:'paint/sparse',14:'clear/cw/4.2',12:'clear/cw/4.2',13:'clear/cw/4.2'},{roof:0xb4a98a,cope:null})
 k.mass(k.pick(21,22,36,0,1,2),0,7.2,'clear/cw/3.6',lobby)
 k.mass(k.pick(2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21),0,12.4,{all:[[4.8,'clear/cw/4.8'],[5.6,'paint/blank'],[12.4,'clear/tile']]},{roof:0xb9b08f,cope:0xe8e8e2})
 k.box(35,0,1.6,5.6,E(k,35)*2+3,1.1,4.4,0xeeede8);k.columns(35,[-10,-3.4,3.4,10],3,0,5.6,.36,0xdfe0dc)
 k.mass(k.rect(29,-14,14,.35,-27),0,14.6,{all:[[10.4,'basalt/blank'],[13.6,'basalt/grid/3.2'],[14.6,'basalt/blank']]},{roof:0x8d8468,cope:0x55585a})
 k.mass(k.rect(29,-12,9,-15,-40),0,18,'basalt/blank',{roof:0xa89e80,cope:0x55585a})
 k.mass(k.rect(32,-E(k,32)+1,E(k,32)-10,.15,-9),0,[11.5,8.5,8.5,11.5],{all:[[4.4,'cream/wide'],[11.5,'cream/blank']]},{roof:0xd9d8d2})
 k.door(35,0,0,{w:7,h:3,canopy:0,path:9});k.box(29,2,.6,.5,18,1,.12,0x2a4fa0)
}
// 27 제2공동실험실습관: 짙은 금속 1층, 석재 벽, 북서쪽 옥상 액자 골조
designs[23]=k=>{
 const wall=[[4.8,'darkmetal/pair'],[16.6,'travertine/pair']],L=E(k,5),r=k.rect(5,-L,L,.15,-21)
 k.mass(k.p,0,16.6,{all:wall});k.mass(r,0,16.8,{all:wall},{cope:null});k.crown(r,16.8,6.4,1.5,TRAVERTINE,3)
 k.mass(k.rect(5,-L+4,L-2,-7,-20),16.8,21.4,'darkmetal/pair');k.mass(k.rect(5,-L,L,-21,-27),16.6,23,'travertine/pair')
 strip(k,4,2,9,4.8,12.6,'teal/cwband',.4);k.mass(k.rect(4,-E(k,4),-E(k,4)+20,.1,-14),16.6,20.4,'travertine/pair')
 k.door(4,5.5,.4,{canopy:2.6});k.sign(4,E(k,4)-4,.4,15,'27',2,'#a98a2c')
}
// 28 도시과학대학: 필로티 위 석재 탑, 청록 유리 띠상자, 짙은 금속 패널
designs[8]=k=>{
 const q=k.pull(2,13),L=E(k,2),r=k.rect(2,-L,L,.15,-17)
 k.mass(q,0,5.2,{all:'travertine/shop/5.2'},{cope:null});k.mass(k.p,5.2,19.6,'travertine/pair/3.6',{roof:0x9c9682})
 k.mass(r,5.2,27.4,{all:'travertine/pair/3.7',0:'travertine/blank'},{soffit:0x8c8a82})
 strip(k,2,-L+.4,3.4,5.2,15,'darkmetal/pair/3.7',.35);strip(k,2,-L+.4,3.4,19.4,27.2,'travertine/pair/3.8',.35)
 strip(k,2,3.6,5.8,5.4,27.4,'teal/cw',.45);k.mass(k.rect(2,-L-.8,7.6,1.8,-.6),15.4,19.2,'teal/cw/3.8',{cope:0x5c6163,soffit:0x5c6163});k.frame(2,-L-1,7.8,15.1,4.4,.35,.6,1.8,0x5c6163)
 k.columns(2,[-L+1.4,-L/3,L/3,L-1.4],-1.6,0,5.2,1.25,0xe2e1dc);k.columns(2,[-L+1.4,L-1.4],-11,0,5.2,1.25,0xe2e1dc);k.open(k.rect(2,-L,L,.4,-12.6))
 k.mass(k.rect(1,-8,14,-3,-14),19.6,23.2,'darkmetal/blank');k.door(2,0,-13,{canopy:1.4,path:4});k.sign(2,L-4,.4,24,'28',1.7,'#a98a2c')
}
// 29 생명과학관: 흰 벽에 청록 세로 유리 띠
designs[13]=k=>{
 k.mass(k.p,0,27,'paint/pair',{cope:0xf2f1ec,roof:0xc9c7bd})
 for(let j=0;j<4;j++){const L=E(k,j),n=Math.round(L*2/12);for(let i=0;i<n;i++){const s=-L+(i+.5)*2*L/n;strip(k,j,s-1.6,s+1.6,.6,26,'teal/cw',.22);if(i%2===0)k.mass(k.rect(j,s+1.6,Math.min(L,s+7.5),.1,-2.5),27,28.3,'paint/blank',{cope:0xf2f1ec})}}
 for(let f=1;f<7;f++)k.box(2,E(k,2)-6,1.1,f*3.85-.2,9,1.2,2.2,0xe4e3dd)
 k.door(0,-4,.3,{canopy:2.6});k.sign(1,-E(k,1)+4,.3,25,'29',1.7,'#a98a2c')
}
designs[14]=k=>{k.mass(k.p,0,3.5,'redpanel/shop/3.5',{eave:1,eaveColor:0x7a6a58});k.door(1,0,0,{w:1.8,canopy:0})}
// 26 온실: 한쪽으로 기운 유리 지붕
designs[35]=k=>{k.mass(k.p,0,[4,4,6.6,6.6],'clear/tile',{roof:0xc4d0cd});k.door(0,0,0,{w:1.8,h:2.2,canopy:0})}
// 나무와 조경에 가려 확인하지 못한 단층 시설. 위성영상의 크기만 따랐다.
designs[36]=designs[37]=k=>{k.mass(k.p,0,3.6,'redpanel/shop/3.6',{eave:.5});k.door(1,0,0,{w:2,canopy:1})}
designs[38]=designs[39]=k=>{k.mass(k.p,0,3.4,'cream/sparse/3.4');k.door(0,0,0,{w:1.6,canopy:0,path:2})}
// 컨테이너 상점가
;['cyellow','cblue','cwhite','cblue','cyellow','cred'].forEach((c,i)=>designs[40+i]=k=>{k.mass(k.p,0,2.75,c+'/shop/2.75',{cope:0x555555});k.door(1,0,0,{w:1.8,h:2.1,canopy:.9,path:2})})
}

// 본부 정면 석재 마당에서 시작한다. 건물 설계와 별개로 걷기 위치만 조정한다.
land.extra.push(()=>{
 const hq=targets.find(b=>b.hq)
 hq.entry=hq.at(0,9)
 // 서문 양쪽 주차장 입구 사이 횡단보도와 진입 차로 정지선(로드뷰 15·24, 거리 추정)
 const mark=(x,z,r,width)=>{
  const f=gateFrame(x,z,r)
  function paint(u,v,w,d,color=0xf2f0e4){
   const [a,b]=f.at(u,v)
   part(a,level(a,b)+.118,b,w,.012,d,color,r)
  }
  for(let u=-.45*(Math.floor(width/.9)-1);u<width/2-.2;u+=.9)paint(u,0,.46,3.2)
  for(const s of [-1,1])paint(-s*width/4,s*2.6,width/2-.3,.35)
 }
 mark(-288.7,-2,-2.227,6.8)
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
 // 운동장 앞 분리섬. 사진상 끊어진 가운데 통로는 비운다.
 for(const [start,end] of [[79,108],[113,143]]){
  for(let u=start+.5;u<end;u++){
   const x=.6*u-.8*143.8,z=-.8*u-.6*143.8
   const width=Math.min(1.85,(u-start)*2,(end-u)*2)
   part(x,level(x,z),z,1.01,.22,width,0xaba99e,.9273)
   part(x,level(x,z)+.22,z,1,.08,width-.3,0x688244,.9273)
  }
 }
})

// 제1기숙사 사거리(로드뷰 22). 적색 고원식 횡단부 높이와 유도봉 간격은 추정.
land.extra.push(()=>{
 const r=-2.218,c=Math.cos(r),s=Math.sin(r),x=-147.4,z=106.8
 const f=gateFrame(x,z,r)
 const rise=v=>Math.max(0,Math.min(.105,(2.55-Math.abs(v))*.14))
 for(let i=0;i<34;i++){
  const v=-2.475+i*.15,[a,b]=f.at(0,v)
  part(a,level(a,b)+.084,b,6.76,.01+rise(v),.151,0x9f5447,r)
 }
 for(let i=-3;i<=3;i++){
  const [a,b]=f.at(i*.92,0)
  part(a,level(a,b)+.2,b,.48,.012,3.4,0xf6f3e9,r)
 }
 platforms.push((a,b)=>{
  const u=(a-x)*c-(b-z)*s,v=(a-x)*s+(b-z)*c
  if(Math.abs(u)<3.38&&Math.abs(v)<2.55)return level(a,b)+.1+rise(v)
 })
 const drive=gateFrame(-142.4,118.4,-.64)
 for(let i=0;i<6;i++){
  const [a,b]=drive.at(0,2.8+i*1.45),y=level(a,b)+.09
  part(a,y,b,.1,.74,.1,0xcf4e2c,0,pole)
  for(const h of [.48,.61])part(a,y+h,b,.105,.065,.105,0xf1efe3,0,pole)
 }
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
  // 4주차장 일방향 통로와 광장 쪽 벽돌 보도(로드뷰 19·20·37).
  const drive=[[-101.7,126.1],[-99,127.5],[-83.1,139.5],[-79,143.8],[-78.2,145]]
  const band=(a,b,color,h)=>{
   const edge=w=>drive.map(([x,z],i)=>{
    const q=drive[Math.max(0,i-1)],p=drive[Math.min(drive.length-1,i+1)]
    const r=Math.atan2(p[1]-q[1],p[0]-q[0])
    return [x-Math.sin(r)*w,z+Math.cos(r)*w]
   })
   const poly=edge(a).concat(edge(b).reverse())
   model.add(drape(poly,h,1.5,new T.MeshStandardMaterial({color,roughness:.96,side:T.DoubleSide})))
   land.paved.push((x,z)=>inside(poly,x,z))
  }
  band(-2.35,3.95,0x555758,.084)
  band(-4.7,-2.32,0xb47356,.15)
  band(2.52,2.65,0xe2ae26,.105)
  // 북문 진입로 동쪽의 실제 보도 횡단부와 유도봉(59)
  const crossing=gateFrame(-14.8,-296.5,-.797)
  for(let i=-3;i<=3;i++)crossing.put(i*.87,0,.103,.46,.018,2.6,0xeeeade)
  for(const u of [-3.3,3.3])for(let i=0;i<3;i++){
   crossing.put(u,1.3+i*1.3,.04,.1,.74,.1,0xc55232,pole)
   crossing.put(u,1.3+i*1.3,.57,.11,.08,.11,0xf1eee6,pole)
  }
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
  // 자전거 포장이 두 진입로를 가로지른다. 그물 쪽은 유도봉이 이어진다.
  for(const [x,z,r] of [[-282.1,-4.5,2.49],[-295.5,.4,-.64]]){
   const f=gateFrame(x,z,r)
   f.put(0,0,.09,5.8,.018,1.15,0xad5946)
   for(let j=-3;j<=3;j++)f.put(j*.82,1.9,.091,.44,.02,2.55,0xeceae1)
  }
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
  // 27호관 아래가 막혀 있어 로드뷰 16·52의 계단을 외벽 바로 바깥으로 옮긴다.
  const top=Math.max(...D.buildings[4][2].map(q=>level(...q)))+4.85
  flight([106.9,317.1],[97.4,329.7],3.6,31,top)
  flight([3.3,303.3],[-5.9,315.2],2.2,31,top)
  for(const [a,b,w] of [[[97.4,329.7],[94.6,333.4],3.6],[[-5.9,315.2],[-7.1,316.75],2.2]]){
   const deck=walkway(a,b,w,()=>top),[x,,z]=deck.point(deck.length/2,0,0)
   part(x,top-.3,z,deck.length,.3,w,0xbab9b2,deck.r)
   for(const u of [w/2-.2,-w/2+.2]){
    const [ax,,az]=deck.point(deck.length-.45,u,0)
    part(ax,level(ax,az)-.1,az,.28,top-.2,.28,0xacafaf,deck.r)
   }
  }
  // 동편 OSM 상행 계단. 남쪽 테라스 높이를 참조했고 단수는 추정이다.
  flight([-7.3,66.1],[-18,71.9],2.4,29,4.94)
  const landing=walkway([-18,71.9],[-19.7,72.83],2.4,()=>4.94)
  const [x,,z]=landing.point(landing.length/2,0,0)
  part(x,4.69,z,landing.length,.25,2.4,0xb7b8b4,landing.r)
  for(const u of [-.94,.94]){
   const [a,,b]=landing.point(1.42,u,0)
   part(a,level(a,b),b,.22,4.69,.22,0x929999)
  }
 })
}
