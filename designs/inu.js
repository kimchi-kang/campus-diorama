// 인천대학교 송도캠퍼스. 학교 캠퍼스맵의 건물별 공식 사진, 카카오 로드뷰(2025~2026), 위성영상을 보고 적었다.
// 사진에 나오지 않는 뒷면은 앞면과 같은 재료로 추정했다.
{
// 지형지물: 로드뷰에서 길보다 높은 잔디 언덕, 콘크리트 옹벽, 막돌 석축이 확인된 건물
land.rise={19:[2.1,'concrete'],20:[1.7,'concrete'],2:[2.2,'stone'],18:[1.5,'grass'],9:[2.3,'grass'],6:[2.3,'grass'],21:[1.1,'grass'],16:[.9,'grass'],12:[1,'grass'],5:[.7,'grass'],1:[.7,'grass']}
land.dirt={0:1};land.court={10:[0x3f8059,0x3f8059],13:[0x3f8059,0x3f8059]}
land.hedge=.36;land.sign='#24489c';land.edgeLine=true;land.nets=[18]
land.trees=()=>Object.keys(land.rise).flatMap(i=>{const p=D.buildings[i][2],xs=p.map(q=>q[0]),zs=p.map(q=>q[1]),out=[];for(let n=0;n<140&&out.length<22;n++){const x=lerp(Math.min(...xs)-17,Math.max(...xs)+17,rand()),z=lerp(Math.min(...zs)-17,Math.max(...zs)+17,rand()),d=inside(p,x,z)?0:edgeDistance(p,x,z);if(d>5&&d<16)out.push([x,z])}return out})
// 인천대학교 송도캠퍼스 정문(동문)과 남2문(2026.8 로드뷰로 측정). 정문은 아카데미로 쪽에 있고, 두 문 모두 파란 기둥과 바퀴 달린 파란 철문, 초록 노면이다.
land.gateZones.push([213,-318,17],[402,-46.5,17],[-338.4,-42.6,14],[-63.7,-377.2,14])
land.extra=[()=>portal(66,-236,-2.356),()=>{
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
 g.busStop(-27,2.6,'인천대학교 정문',0x24489c)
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

// 1 대학본부: 가운데가 뚫린 필로티, 둥근 기둥 14개, 떠 있는 유리 상층부와 원통, 석재 날개동
designs[7]=k=>{
 const F=16,W=E(k,F),y=1.35,A=-7,B=5.8
 for(const wing of [k.pick(17,18,0,1,2,3,4,5),k.pick(7,8,9,10,11,12,13,14,15,16)])k.mass(wing,0,15.8,'granite/slot',{eave:1.2})
 k.deck(k.rect(F,-W,W,.2,-28.5),y)
 k.mass(k.rect(F,-W,A,-4.4,-28),y,12.4,'azure/cw',{roof:0x64824c})
 k.mass(k.rect(F,B,W,-4.4,-28),y,12.4,'azure/cw',{roof:0x64824c})
 k.mass(k.rect(F,A,B,-12,-24),7,12.4,'azure/cw',{roof:0x64824c,soffit:0x55595a})
 k.box(F,(A+B)/2,-16,12.1,B-A,.3,24,0x6a6e6e)
 k.box(F,0,-9.2,12.3,W*2+1.4,1,19.4,0xd3d5d1)
 k.mass(k.rect(F,-W,W,-1.1,-18.5),13.3,23.8,'clear/cwband/3.5',{eave:1.5,thick:.45,roof:0x9b8a72})
 for(const h of [16.7,20.2])k.box(F,0,-.75,h,W*2,.14,.9,0xcdd2d1)
 k.drum(k.edge(F).at(0,-5),8.6,8.6,13.3,25.6,'clear/cwband/3.5',{eave:.8,thick:.4,soffit:0x55595a,roof:0xe4e4de})
 k.columns(F,[-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7].map(i=>i*4.25),-1.3,y,11,1.02,0xd9dad5)
 k.columns(F,[-3.6,2.6],-27,y,11,.7,0x6b7072)
 k.stairs(F,-19.5,19.5,.2,9,0x999b9e)
 for(let i=-7;i<=7;i++)if(i){
 const s=i*4.25
 for(let h=2.25;h<12.2;h+=1.15)k.box(F,s,-1.3,h,1.033,.024,1.033,0x999997,pole)
 k.box(F,s,-.84,11.85,.18,.28,.23,0x494c51)
 }
 for(let i=-14;i<=14;i++)k.box(F,i*2.15,-2.1,12.29,.032,.046,5.4,0x969a9a)
 for(const s of [-1,1]){
 for(const h of [13.8,14.32,14.84])k.box(F,s*18,-.41,h,23,.08,.12,0xb9c5c8)
 k.door(F,s*10.6,-4.4,{w:3.35,h:3.22,y,canopy:0,main:false})
 }
 k.box(F,-.6,9.9,.04,.38,.04,13.2,0xdda84a)
 for(const s of [-1,1]){k.box(F,s*25.6,1.7,0,12.2,1.35,3,0xc6c4bc);k.box(F,s*25.6,3.3,0,12.2,1.75,.3,0xcfcdc5)}
 const side=k.rect(F,-W,A,-4.4,-28);k.door(1,2,0,{y,main:false,canopy:0},side)
 k.open(k.rect(F,-21,21,.4,-4.2),k.rect(F,A+.4,B-.4,.4,-29.5))
 k.enter(F,-.6,3.4,{path:22})
 // 앞마당 왼쪽 국기 게양대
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
// 11 복지회관: 유리 식당동, 흰 본동, 남쪽 인공암벽
designs[11]=k=>{
 k.mass(k.pick(20,21,0,1,2,3,4,5,6,7,8,9,10,11),0,15.4,{all:[[4,'clear/cw'],[15.4,'paint/ribbon']],10:'paint/pair',21:'azure/cwband'},{cope:0xf0efea})
 const g=k.pick(11,12,13,14,15,16,17,18,19,20)
 k.mass(g,0,4.6,'clear/cw/4.6',{cope:null});k.mass(g,5.1,10.6,'clear/tile',{eave:.3,roof:0x9b9a6f})
 k.mass(g,4.6,5.1,'paint/blank',{cope:null})
 const cliff=k.edge(10),wide=Math.min(9.4,cliff.L/2)
 land.extra.push(()=>{for(let y=.3;y<17.4;y+=.95)for(let s=-wide+.5;s<wide;s+=1.05){const ledge=.5+.5*Math.sin(s*.9+y*.42)*Math.cos(y*.62-s*.35),o=.15+y*.085+ledge*1.5,[x,z]=cliff.at(s+(rand()-.5)*.5,o);stone(x,k.y0+y,z,1.5+rand()*.9,1.3+rand()*1.1,1.5+ledge*1.6,pick([0x9c8468,0xab9274,0x8b7560,0x7a6650,0xb59f80]),cliff.r+(rand()-.5)*.7)}})
 k.box(10,0,.1,0,wide*2,17.2,.7,0x7d6950)
 // 2층 테라스로 오르는 바깥 계단
 for(let i=0;i<29;i++)k.box(12,-11.2+i*.42,3.4,i*.172-.06,.46,.2,2.2,0xbab6ab)
 for(const o of [2.3,4.5]){k.brace(12,-11.4,-.25,.9,4.65,o,.36,0x8d8f8c);k.brace(12,-11.4,.95,.9,5.85,o,.07,0x5d6669);for(let i=0;i<8;i++)k.box(12,-11.2+i*1.68,o,i*.688,.05,1.02,.05,0x5d6669)}
 k.box(12,3.2,2.2,4.72,4.8,.22,4.6,0xbab6ab);k.columns(12,[1.4,5.2],4.1,0,4.72,.42,0x8d8f8c);k.box(12,3.2,4.5,5.8,4.8,.07,.07,0x5d6669)
 k.box(12,3.2,.4,4.95,4.6,3.6,.5,0xa39d92);k.box(12,3.2,.7,4.95,3,2.7,.12,0x394347)
 k.door(17,0,0,{known:true,w:4.4,canopy:2.4});k.door(12,2,0,{main:false})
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
