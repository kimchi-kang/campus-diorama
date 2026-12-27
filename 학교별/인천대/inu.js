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
 const metal=plain(0xc4cbcc,.42,.35),dark=plain(0x4c5355,.7,.1),soffit=plain(0x686f70,.75,.1),stone=masonry('ashlar',0xdcd9d0)
 const top=k.y0,FL=[1.35,5.55,9.75],UP=[15.1,19],upper=[[15.1,16.7,0],[16.7,17.85,1],[17.85,19,1],[19,20.9,0],[20.9,21.95,1],[21.95,23,1]]
 k.deck(k.rect(F,-W,W,.2,-D0-.2),y)
 // 유리 뒤를 막는 속 덩어리. 그림자와 지붕 바닥을 맡는다
 const core=(s0,s1,o0,o1,a,b,roof)=>k.mass(k.rect(F,s0,s1,o0,o1),a,b,'conc/blank',{cope:null,roof,soffit:0x5c6263,autoRoof:b>20})
 core(-W+.3,A-.3,-4.8,-24.2,y,14,0x777777);core(B+.3,W-.3,-4.8,-24.2,y,14,0x777777)
 core(A-.4,B+.4,-11.4,-17.6,7.2,14,0x777777)
 core(-W+.35,W-.35,-2,-27,15.05,23.42,0xa9a698)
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
  // 상층 유리: 어두운 창띠와 밝은 띠가 두 층 반복된다. 원통 자리는 비운다
  const u=back?span(W,-D0+1.6,-W,-D0+1.6):span(-W,-1.6,W,-1.6)
  for(const [a,b] of [[-W,-6.4],[6.4,W]]){
   real.curtain(u,a,b,upper,{floors:UP,pitch:.86,open:.05})
   real.bar(u,(a+b)/2,.42,18.96,b-a,.1,.85,0xc9d0d0);real.bar(u,(a+b)/2,.75,19.75,b-a,.05,.05,0x8b9697)
   for(let s=a+.5;s<b;s+=1.72)real.bar(u,s,.75,19,.04,.78,.04,0x8b9697)
   real.soft(u,a,b,23,21.2,.03,.5);real.soft(u,a,b,18.95,17.6,.03,.32);real.soft(u,a,b,.05,1.5,15.13,.4,true)
  }
  // 원통: 옅은 하늘빛 격자 유리, 넓은 원반 처마
  const R=8.2,c=e.at(0,O(-6.8)),n=40,ring=r=>Array.from({length:48},(_,i)=>[c[0]+Math.cos(i/24*Math.PI)*r,c[1]+Math.sin(i/24*Math.PI)*r])
  const pt=i=>[c[0]+Math.cos(i/n*Math.PI*2)*R,c[1]+Math.sin(i/n*Math.PI*2)*R]
  for(let i=0;i<n;i++){
   const g=real.span(pt(i),pt(i+1),c,k.y0),[x,z]=g.at(0,0),[mx,mz]=u.at(0,0),out=((x-mx)*Math.sin(u.r)+(z-mz)*Math.cos(u.r))*u.sign>-.7
   const rows=[[15.75,16.8,1],[16.8,17.85,1],[17.85,19.7,0],[19.7,21.2,2],[21.2,22.7,2],[22.7,23.95,2],[23.95,25.2,2]]
   real.curtain(g,-g.L/2,g.L/2,out?rows:rows.slice(5),{floors:[15.7,19.5,23],pitch:1.3,seed:i*.13,frame:0xa3b0b2,deep:.1})
   real.soft(g,-g.L/2,g.L/2,25.2,24,.02,.4)
  }
  real.plate(ring(R-.25),top+15.1,.65,dark);real.plate(ring(R+.1),top+15.62,.16,metal)
  real.plate(ring(R+1.25),top+25.2,.14,soffit);real.plate(ring(R+1.35),top+25.34,.32,metal);real.plate(ring(R+.5),top+25.66,.06,plain(0xd9dad4,.9,0))
 }
 for(const s of [-W,W]){const f=span(s,-1.6,s,-D0+1.6),L=D0/2-1.6;real.curtain(f,-L,L,upper,{floors:UP,pitch:.92});real.soft(f,-L,L,23,21.2,.03,.5)}
 real.plate(k.rect(F,-W,W,-1.6,-D0+1.6),top+15.02,.1,dark)
 // 지붕: 들어간 어두운 틈 위에 얇고 넓은 처마
 const rim=(q,a,b)=>[k.rect(F,-W+q-a,W-q+a,-1.6-q+a,-D0+1.6+q-a),[k.rect(F,-W+b,W-b,-1.6-b,-D0+1.6+b)]]
 real.plate(rim(.35,0)[0],top+23,.2,dark)
 {const [a,h]=rim(0,1.5,1.2);real.plate(a,top+23.2,.1,soffit,h);const [c,g]=rim(0,1.6,1.2);real.plate(c,top+23.3,.28,metal,g)}
 k.box(F,0,-14.5,23.4,13,2.6,6.4,0xb9bdba);for(const s of [-19,19]){k.box(F,s,-14.5,23.42,17,.12,9,0x8a7257);for(const q of [-1,1])k.box(F,s,-14.5+q*7,23.42,17,.22,2.6,0x6f8250)}
 // 석재 날개동: 두께 있는 돌벽에 세로로 긴 창을 실제로 뚫는다
 for(const wing of [[k.p[18],k.p[0],k.p[1],e.at(32,-26.4)],[e.at(-32,-25.7),k.p[11],k.p[12],e.at(-32,-5.9)]]){
  const c=[0,1].map(i=>wing.reduce((a,q)=>a+q[i],0)/4)
  k.mass(real.grow(wing,-.55),0,15.7,'conc/blank',{cope:null,roof:0x9ea09a,autoRoof:true})
  wing.forEach((q,j)=>{
   const f=real.span(q,wing[(j+1)%4],c,k.y0),[x,z]=f.at(0,.4),L=f.L/2,[hx,hz]=hint,inner=Math.hypot(x-hx,z-hz)<W+1
   if(inner&&L>8)return
   const n=Math.max(2,Math.round((f.L-1.4)/2.05)),holes=[],low=Math.min(level(...f.at(-L,0)),level(...f.at(L,0)))-k.y0-.5
   for(let i=0;i<n;i++){const s=(i-(n-1)/2)*(f.L-1.4)/n;for(let a=0;a<4;a++)holes.push([s-.5,s+.5,a*3.75+.55,a*3.75+3.6,[a*3.75+1.3]])}
   real.wall(f,-L,L,low,15.3,holes,{skin:stone,floor:3.75})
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
  // 용지천 로터리 중앙 녹지섬(252.5, -244.1): 실제 잔디 지형 위 원형 연못·자연석 호안·관목
  const rx=252.5,rz=-244.1,ry=level(rx,rz)
  const pond=new T.Mesh(new T.CircleGeometry(4.6,32).rotateX(-Math.PI/2),waterMaterial(0x3a6c76,true))
  pond.position.set(rx-2.0,ry+.08,rz-1.0);pond.receiveShadow=true;model.add(pond)
  for(let i=0;i<18;i++){const a=i/18*6.283;part(rx-2.0+Math.cos(a)*4.65,ry+.04,rz-1.0+Math.sin(a)*4.65,.95,.42,.85,pick([0x969186,0x827d75,0xa8a396]),a,ball)}
  for(let i=0;i<14;i++){const a=i/14*6.283;shrub(rx+Math.cos(a)*11.5,rz+Math.sin(a)*11.5,.85+rand()*.3,1.5)}
  for(const [dx,dz] of [[-5,5],[5,-4],[1,7],[-6,-4],[6,4]])shrub(rx+dx,rz+dz,2.0+rand()*.6,2.2)
 })
 // 뒤쪽 중앙광장: 붉은 벽돌 포장에 회색 격자, 가운데 돌길, 생울타리와 꽃을 두른 네모 화단
 land.extra.push(()=>{
  const b=span(W,-D0,-W,-D0),[x,z]=b.at(0,3.6),g=gateFrame(x,z,b.sign>0?b.r:b.r+Math.PI),beds=[]
  for(const [m,n] of [[3,10.5],[22,38.5]])for(const [p,q] of [[-43,-29.5],[-24.5,-7.5],[10.5,24],[30,43]])beds.push([p,q,m,n])
  g.apron({u:[-45.5,45.5],v:[0,43.5],roads:[],side:'#8d5748',tile:[.4,.2],draw:({c})=>{
   c.fillStyle='#b9b8b4';for(let u=-43.5;u<45;u+=4.35)c.fillRect(u,0,.42,43.5);for(let v=1.2;v<43;v+=4.35)c.fillRect(-45.5,v,91,.42)
   c.fillStyle='#bfbeba';c.fillRect(-5.5,0,14.5,43.5);for(let i=0;i<24;i++)for(let j=0;j<72;j++){c.fillStyle=pick(['#8f9090','#a5a6a5','#bcbcb9','#cbcac6','#b0afac']);c.fillRect(-5.5+i*.6,j*.6,.6,.6)}
   c.fillStyle='rgba(50,50,50,.22)';for(let u=-5.5;u<9.1;u+=.6)c.fillRect(u,0,.02,43.5);for(let v=0;v<43.5;v+=.6)c.fillRect(-5.5,v,14.5,.02)
   for(const [p,q,m,n] of beds){c.fillStyle='#d3d0c8';c.fillRect(p-.2,m-.2,q-p+.4,n-m+.4);c.fillStyle='#566b36';c.fillRect(p,m,q-p,n-m);for(let i=0;i<(q-p)*(n-m)*14;i++){c.fillStyle=pick(['rgba(30,50,14,.25)','rgba(170,190,100,.18)']);c.fillRect(p+rand()*(q-p),m+rand()*(n-m),.1,.1)}}
  }})
  const plant=(u,v,h,w,tint)=>{const [a,c]=g.at(u,v);tint===undefined?bushes.push([a,c,h,w]):petals.push([a,c,h,w,tint])}
  beds.forEach(([p,q,m,n],i)=>{
   for(let u=p+.5;u<q;u+=.62)for(const v of [m+.45,n-.45])plant(u,v,.78,.95)
   for(let v=m+1;v<n-.6;v+=.62)for(const u of [p+.45,q-.45])plant(u,v,.78,.95)
   const tones=[0xe8b93a,0xd64c6a,0xf0ede4,0xc04a86]
   for(let r=0;r<3;r++)for(let u=p+1.5;u<q-1.2;u+=.55)plant(u,m+1.4+r*.6,.5,.75,tones[(i+r)%4])
  })
  // 돌길 가운데의 둥근 꽃밭 두 곳
  for(const [v0,R] of [[9,1.6],[19,2.3]])for(let i=0;i<R*R*7;i++){const t=rand()*6.283,q=Math.sqrt(rand())*R;plant(1.75+Math.cos(t)*q*1.3,v0+Math.sin(t)*q,.5,.8,q>R*.7?undefined:pick([0xe8b93a,0xf0d060,0xf0ede4]))}
  for(const u of [-6.6,10])for(let v=2;v<42;v+=5.2){if(v>11&&v<21)continue;g.put(u,v,0,1.1,.5,1.1,0x8d8f8e,pole);plant(u,v,1.05,1,pick([0xe8b93a,0xd64c6a,0xf0ede4]))}
  // 중앙정원 → 학산도서관(6호관) 북서 정면 붉은 벽돌 대보행광장 + 컨벤션센터→도서관 셰브론 보행축(카카오 스카이뷰 항공사진 대조)
  const mall=gateFrame(165,-134,-.6556)
  // 1) 본부 중앙광장 남서 끝(v=-30.5) ~ 학산도서관 앞(v=134): 폭 16m 붉은 벽돌 주 보행축 + 도서관 앞 화강석 진입광장
  mall.apron({u:[17.8,37.2],v:[-30.5,133],roads:[],side:'#9b5e4b',tile:[.4,.2],draw:({c})=>{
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
   c.strokeStyle='#cfcdc6';c.lineWidth=.55
   for(let u=-34;u<16;u+=6){c.beginPath();c.moveTo(u,92.2);c.lineTo(u+2.8,97);c.lineTo(u,101.8);c.stroke()}
  }})
  // 중앙정원 지하 계단 출입구 태양광 어두운 유리 캐노피 2개소(스카이뷰 확인)
  for(const [cu,cv] of [[12,18],[12,78]]){
   mall.put(cu,cv,0,4.2,2.6,8.4,0x49535a,glassBox)
   mall.put(cu,cv,2.65,4.8,.16,9.2,0x273545)
   for(const du of [-2.1,2.1])for(const dv of [-3.8,0,3.8])mall.put(cu+du,cv+dv,0,.14,2.65,.14,0x586268,pole)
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
// 5 자연과학대학: 들어 올린 손가락 모양 끝동, 가운데 유리 띠, 동쪽 도로 쪽 계단탑
designs[19]=k=>{
 let q=k.pull(4,9);q=k.pull(8,9,q)
 k.mass(q,0,7.4,{all:'travertine/punch',4:'azure/cw',8:'azure/cw',2:'azure/cw',6:'azure/cw',12:'azure/cw',16:'azure/cw'},{cope:null})
 k.mass(k.p,7.4,19.4,{all:'travertine/punch',2:'azure/cwband',6:'azure/cwband',12:'azure/cwband',16:'azure/cwband',0:'travertine/grid',17:'travertine/grid'})
 for(const j of [4,8]){
 const L=E(k,j),r=k.rect(j,-L,L,.15,-13);k.mass(r,7.4,24,{all:'travertine/punch',0:'travertine/blank'})
 strip(k,j,-6.6,-.4,8.4,22.6,'clear/cwband',.35);strip(k,j,.6,2.4,7.6,24,'azure/cw',.3)
 k.frame(j,-7.1,.1,7.9,15.4,.5,.7,.35,TRAVERTINE)
 k.columns(j,[-L+1.2,-2.9,2.9,L-1.2],-1.4,0,7.4,.85,0xc8c5bd);k.open(k.rect(j,-L,L,.4,-8.6))
 k.door(j,0,-9,{canopy:2,known:true,path:4})
 k.sign(j,L-2.6,.4,21.5,'5',1.7,'#5d5449')
 }
 for(const [j,w] of [[14,5.9],[10,5.4]]){k.mass(k.rect(j,-w,w,.1,-7.5),0,24,'travertine/blank');strip(k,j,-w+.6,-w+2.2,1,22.5,'azure/cwband',.3)}
 k.mass(k.rect(12,-12,12,-3,-10),19.4,22.6,'clear/tile')
}
// 6 학산도서관: 붉은 하부, 유리 전면, 돌출된 은색 상자와 세로창
designs[29]=k=>{
 // 위성영상의 상층부는 63×58m 고리와 남동쪽 낮은 동으로 나뉜다. 변 1이 남서쪽 장변
 const S=E(k,1),ends=E(k,0)
 const low=k.rect(1,-S,S,-3,-ends*2+3)
 k.mass(low,0,8,{all:[[4,'redpanel/sparse'],[8,'redpanel/pair']],3:[[8,'azure/cw/4']]},{cope:0x7d3626})
 // 북서 정면: 유리 벽과 가로 루버
 const front=k.edge(0),gx=11
 k.mass(k.rect(0,-gx-8,gx+4,1.2,-6),0,8.4,'teal/cw/4.2',{roof:0x8d9493})
 k.mass(k.rect(0,-gx-14,-gx-8,2.6,-4),0,6.6,'cblue/blank',{cope:null})
 k.louvers(0,-gx-10,gx+6,8,5.2,.62,-1.2,0x9fb0b3)
 k.mass(k.rect(0,-gx-10,gx+6,-1.6,-8),8.4,13,'teal/cw/4.6',{cope:null})
 // 떠 있는 은색 상자 두 덩이
 const A=k.rect(1,-S-.6,16,.6,-ends*2-.6)
 k.mass(A,12.6,23.2,'silver/strip/5.3',{soffit:0x6d7476,roof:0xe9eae5,cope:0xc4cacc})
 k.mass(k.rect(1,-S+2,15,-2,-ends*2+2),8,12.6,{all:'smoke/cw/4.6'},{cope:null,soffit:0x55595a})
 const B=k.rect(1,20,S+.4,.4,-ends*2-.4)
 k.mass(B,8,19.8,'silver/strip/3.93',{soffit:0x6d7476,roof:0xb9b49f,cope:0xc4cacc})
 k.mass(k.rect(1,16,20,-3,-ends*2+3),8,15,'azure/cw/3.5')
 // 중앙 천창
 k.mass(k.rect(1,-24,-9,-ends+7.5,-ends-7.5),23.2,24,'teal/cw',{roof:0x35504c})
 k.mass(k.rect(1,-34,-6,-6,-15),23.2,26.4,'silver/blank',{roof:0xf0f0ea});k.mass(k.rect(1,-34,-6,-ends*2+15,-ends*2+6),23.2,26.4,'silver/blank',{roof:0xf0f0ea})
 for(let i=0;i<9;i++)k.box(1,24,-10-i*4.6,19.8,5,.8,1.2,0x6f7774)
 k.columns(1,[-S+1,S-1],-1.2,0,12.6,1.1,0xe3e4df);k.columns(3,[S-1,-S+1],-1.2,0,7.2,1.1,0xe3e4df)
 k.door(0,-3,1.2,{w:5,canopy:3,known:true});k.sign(0,-ends+5,1.25,20.4,'6',2.2,'#3d4a54')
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
// 8 공과대학: 북서쪽 끝동 세 개의 유리·금속 루버 액자, 붉은 하부
designs[2]=k=>{
 let q=k.p;for(const j of [0,4,8])q=k.pull(j,7,q)
 const link='silver/ribbon'
 k.mass(q,0,5.6,{all:'redpanel/shop/5.6',2:'azure/cw',6:'azure/cw'},{cope:null})
 k.mass(k.p,5.6,19.6,{all:'travertine/pair/3.5',2:link,6:link,16:link,20:link})
 for(const j of [0,4,8]){
 const L=E(k,j);k.mass(k.rect(j,-L,L,.2,-13),5.6,24.2,{all:'travertine/pair/3.7',0:'travertine/blank'})
 strip(k,j,-L+.9,-1.6,7,23.2,'clear/cwband/3.6',.4);strip(k,j,-1,.8,5.8,24.2,'azure/cw',.3);strip(k,j,1.6,L-.9,7,23.2,'metal/blank',.4)
 for(let y=8;y<23;y+=.9)k.box(j,(L+.7)/2,.45,y,L-2.5,.12,.12,0x838c91)
 k.columns(j,[-L+1.1,-3,3,L-1.1],-1.6,0,5.6,.95,0xc8c5bd);k.open(k.rect(j,-L,L,.4,-6.6));k.door(j,0,-7,{path:4})
 k.sign(j,L-3.4,.75,20.6,'8',1.6,'#565d62')
 }
 for(const j of [14,18,22]){const L=E(k,j);k.mass(k.rect(j,-L,L,.12,-15),0,22.6,{all:[[4,'redpanel/pair'],[22.6,'travertine/pair']]});strip(k,j,-2.2,2.2,2,21.6,'azure/cwband',.3);k.door(j,0,.3,{main:false})}
 for(const [j,o] of [[1,1],[5,1]])for(let i=0;i<4;i++)k.box(j,-24+i*1.6,0,16.4,.35,.35,1.2,ALU)
}
// 9 공동실험실습관: 은색 금속 패널, 낮은 대형 실험동과 4층 동, 유리 계단탑
designs[3]=k=>{
 k.mass(k.pick(13,14,15,0,1,4),0,11.6,{all:[[4,'silver/sparse'],[7.6,'silver/ribbon'],[11.6,'silver/blank']]},{roof:0xb5ad8c})
 k.mass(k.pick(1,2,3,4),0,9,{all:[[4,'silver/shop'],[9,'silver/blank']]})
 k.mass(k.pick(4,5,6,7,8,9,10,11,12,13),0,17.6,{all:[[5,'silver/sparse'],[13,'silver/pair'],[17.6,'silver/blank']]},{eave:.5})
 k.mass(k.rect(8,-E(k,8)-.4,-E(k,8)+4.2,.5,-5),0,22,'clear/tile')
 k.mass(k.rect(9,-5,5,.3,-7),0,20,'silver/sparse');strip(k,10,-5.5,-1,0,17,'azure/cw',.4)
 k.door(10,2.5,0,{canopy:3,w:4.2});k.box(14,-14,.15,0,4.4,4,.3,0x8d979c);k.sign(9,3,.5,18.2,'9',1.5,'#56636c')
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
 const main=k.pick(20,21,0,1,2,3,4,5,6,7,8,9,10,11),hall=k.pick(11,12,13,14,15,16,17,18,19,20)
 const white=0xe5e4de,rail=0x899496,skin=masonry('ashlar',white)
 for(const [p,h] of [[main,15.4],[hall,10.6]])k.mass(p,0,h,{all:null},{autoRoof:false,cope:null,roof:0x999d94})
 for(let j=0;j<main.length;j++){
  const e=k.edge(j,main),F=real.frame(e,k.y0),L=e.L/2,holes=[]
  const start=j===13?3:0,n=Math.floor(e.L/4.1)
  if(j!==12)for(let i=0;i<n;i++){
   const s=(i+.5)*e.L/n-L
   for(let f=start;f<4;f++){
    const y=f*3.85
    for(const a of [-1.19,.13])holes.push([s+a,s+a+1.06,y+.72,y+3.21,[y+2.58]])
   }
  }
  real.wall(F,-L,L,j===13?10.4:-1,15.72,holes,{skin,inset:.29,floor:3.85})
  for(let f=start+1;f<=4;f++)real.bar(F,0,0,f*3.85-.18,e.L,.15,.23,white)
  real.bar(F,0,-.2,15.72,e.L+.08,.09,.63,rail)
 }
 // 유리 식당동. 아래층 상점창과 돌출된 위층 격자, 처마 아래 그늘
 for(let j=11;j<=19;j++){
  const e=k.edge(j),F=real.frame(e,k.y0),L=e.L/2
  real.bar(F,0,-.12,-.9,e.L,1.1,.35,rail)
  real.curtain(F,-L,L,[[.18,2.78,0],[2.78,3.45,0],[3.45,4.55,1]],{pitch:1.43,frame:rail,shade:.78})
  real.bar(F,0,0,4.55,e.L+.22,.39,.64,white)
  real.curtain(F,-L,L,[[4.94,5.72,1],[5.72,7.05,0],[7.05,8.4,0],[8.4,9.75,0],[9.75,10.6,1]],{pitch:1.22,frame:0xc3cbcb,floors:[4.94],o:.14,deep:.21})
  real.soft(F,-L,L,4.54,3.76,.08,.36)
  real.bar(F,0,.04,10.58,e.L+.35,.32,.55,0xcbd1d0)
  real.bar(F,0,0,10.9,e.L+.42,.07,.72,white)
  const n=Math.ceil(e.L/5.8)
  for(let i=0;i<n;i++){
   const s=-L+i*e.L/n
   if(j===17&&Math.abs(s)<2.35||j===12&&Math.abs(s-2)<1.95)continue
   real.bar(F,s,.08,-.5,.24,5.06,.29,0xc6c8c5)
  }
 }
 // 항공사진의 본동 옥상 구획과 식당 쪽 반원형 턱. 높이와 설비 세부는 추정.
 const spine=k.edge(20),roof=real.frame(spine,k.y0)
 for(let i=0;i<5;i++){
  const s=-spine.L/2-32+i*7.1
  for(const o of [-4,-12]){
   real.bar(roof,s,o,15.41,6.55,.14,5.8,0xbcb6a8)
   for(const a of [-3,3])real.bar(roof,s,o+a,15.42,6.8,.36,.16,white)
   real.bar(roof,s-3.32,o,15.42,.17,.36,6,white)
  }
 }
 for(const s of [-24,-15,21]){
  real.bar(roof,s,-8,15.41,4.8,1.32,12,0xb5b6af)
  real.bar(roof,s,-8,16.73,5.06,.16,12.3,white)
  for(let i=-5;i<=5;i++)real.bar(roof,s,-8+i,16.89,4.74,.044,.07,rail)
 }
 const arc=t=>spine.at(-spine.L/2-20+16*Math.cos(t),16*Math.sin(t))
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
  if(i){
   for(let j=-12;j<=12;j++)real.bar(F,j*.16,1.42,y,.032,1.02,.035,rail)
   real.bar(F,0,1.42,y+1,4,.065,.08,rail)
  }
 }
 // 암벽 앞 벽돌 광장. 로드뷰에서 확인한 파라솔은 계단 동선을 비워 배치한다.
 const [mx,mz]=e.at(0,0)
 land.paved.push((x,z)=>{
  const s=(x-mx)*Math.cos(e.r)-(z-mz)*Math.sin(e.r),o=(x-mx)*Math.sin(e.r)+(z-mz)*Math.cos(e.r)
  return s>-12&&s<18&&o>0&&o<13
 })
 land.extra.push(()=>{
  const g=gateFrame(mx,mz,e.r)
  g.apron({u:[-12,18],v:[0,13],roads:[],side:'#ae684e',tile:[.4,.2],band:'#bdb4a5',draw:p=>p.fill(-12,18,10,10.6,'#c1b6a5')})
  for(const u of [-10,7.6,14.6]){
   g.parasol(u,6,0xf2ebd8)
   g.put(u,6,.71,1.36,.08,.76,0xac9678)
   for(const v of [5.3,6.7]){
    g.put(u,v,.4,1.45,.07,.32,0x896548)
    for(const a of [-.55,.55])g.put(u+a,v,0,.08,.4,.24,rail)
   }
  }
 })
 // 남측 외부 계단과 식당 입구
 for(let i=0;i<29;i++){
  const s=-11.2+i*.42,y=i*.172
  k.box(12,s,3.4,y-.06,.46,.2,2.2,0xbab6ab)
  k.box(12,s-.16,3.4,y+.14,.065,.012,2.16,0x737978)
 }
 for(const o of [2.3,4.5]){
  for(let i=0;i<29;i++)k.box(12,-11.2+i*.42,o,i*.172+.1,.419,.88,.025,0x95bdb6,glassBox)
  k.brace(12,-11.4,-.25,.9,4.65,o,.36,rail)
  for(const h of [.41,.95])k.brace(12,-11.4,h,.9,h+4.9,o,.07,rail)
  for(let i=0;i<=10;i++)k.box(12,-11.2+i*1.2,o,i*.49,.055,1.05,.055,rail)
 }
 k.box(12,3.2,2.2,4.72,4.8,.22,4.6,0xbab6ab);k.columns(12,[1.4,5.2],4.1,0,4.72,.42,rail)
 for(let i=0;i<=4;i++)k.box(12,.8+i*1.2,4.5,4.94,.055,.98,.055,rail)
 for(const h of [5.38,5.9]){k.box(12,3.2,4.5,h,4.8,.06,.06,rail);k.box(12,5.6,2.3,h,.06,.06,4.4,rail)}
 k.door(17,0,.22,{known:true,w:4.4,canopy:2.4});k.door(12,2,.17,{main:false})
 k.door(12,3.2,.26,{main:false,y:4.94,w:3,canopy:1.1})
 // 동쪽 계단 끝과 2층 문 사이 연결 참. 문 위치는 추정
 const east=k.edge(18),s=1.5-east.L/2
 k.box(18,s,1.05,4.69,4.6,.25,2.3,0xb7b8b4)
 k.door(18,s,.26,{main:false,y:4.94,w:2.5,canopy:.8})
 const [x,z]=east.at(s,1.05)
 platforms.push((a,b)=>{const u=a-x,v=b-z
  if(Math.abs(u*Math.cos(east.r)-v*Math.sin(east.r))<=2.3&&Math.abs(u*Math.sin(east.r)+v*Math.cos(east.r))<=1.15)return 4.94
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
// 17 학생회관: 알루미늄 띠와 세로창의 두 동을 잇는 개방 복도
designs[30]=k=>{
 const layer=(text)=>[[8.2,text],[9,'silver/blank'],[11.9,text],[12.7,'silver/blank'],[15.6,text],[17,'silver/blank']]
 for(const j of [13,7]){
 const L=E(k,j),r=k.rect(j,-L,L,0,-14.8),inner=k.rect(j,-L+2.4,L-2.4,-2.2,-12.6)
 k.mass(inner,0,4.4,'clear/cw/4.4',{cope:null});k.mass(r,4.4,5.3,'silver/blank',{cope:null,soffit:0xa5a9a8})
 k.mass(r,5.3,17,{all:layer('travertine/strip/2.9'),1:layer('redpanel/strip/2.9'),3:layer('redpanel/strip/2.9')},{cope:0xc7cdd0})
 const n=8;k.columns(0,Array.from({length:n},(_,i)=>lerp(-L+.6,L-.6,i/(n-1))),-.6,0,4.4,1,0xc3c7c7,false,r);k.columns(2,Array.from({length:n},(_,i)=>lerp(-L+.6,L-.6,i/(n-1))),-.6,0,4.4,1,0xc3c7c7,false,r)
 k.box(0,L-9,1.6,3,11,.12,3.4,0x2b62b0,cube,r);k.door(1,2,-2.4,{main:j===13,canopy:0},r)
 k.open(k.rect(0,-L,L,.4,-2,r),k.rect(2,-L,L,.4,-2,r))
 }
 const g=k.pick(2,3,4,5,9,10,11,12);k.open(g)
 for(const y of [4.4,8.2,12])k.mass(g,y,y+1.1,'silver/blank',{cope:null,roof:0xb7b5ae})
 k.columns(10,[-7,0,7],-.7,0,16.4,.55,0xc3c7c7);k.box(10,0,-.5,15.8,E(k,10)*2,1,1,ALU)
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
  // 복지회관 남쪽 기존 29단과 상부 참. 지형에 묻혀 있던 보행 판정만 연결한다.
  const e12=D.buildings[11][2],a=e12[12],b=e12[13],L=Math.hypot(b[0]-a[0],b[1]-a[1])
  const terrace=(u,v)=>[(a[0]+b[0])/2+((b[0]-a[0])*u-(b[1]-a[1])*v)/L,(a[1]+b[1])/2+((b[1]-a[1])*u+(b[0]-a[0])*v)/L]
  walkway(terrace(-11.41,3.4),terrace(.77,3.4),2.2,t=>.14+Math.min(28,Math.floor(t*29))*.172)
  walkway(terrace(.75,2.2),terrace(5.6,2.2),4.6,()=>4.94)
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
