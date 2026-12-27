// 경북대학교 대구캠퍼스. 카카오 로드뷰(대부분 2025년 9~10월, 차가 못 들어간 길은 2011·2013년)를 보고 적었다.
// 로드뷰에 안 나온 면은 보이는 면과 같은 재료로 추정했다.
{
land.forecourts.push([26,0,12,16,60],[87,0,15,14,33],[88,3,12,15,20])
const {E,strip,bands,piers,pipes}=kit
const WHITE=0xe6e6e1,CREAM=0xe0d8c4,STONE=0xcdbfa4,STEEL=0x69747b,NAVY=0x33475a,BROWN=0x6e5648
land.hedge=.4;land.sign='#a4202c';land.paver=8
land.court={5:[0xc48e69,0xcda483],6:[0xc48e69,0xcda483]}
land.rise={1:[2,'grass'],2:[2.6,'stone'],3:[2.6,'stone'],11:[2.4,'stone'],19:[1.8,'stone'],59:[2,'grass'],83:[1.3,'stone'],50:[1.2,'grass'],37:[1.2,'stone'],33:[1,'concrete']}
{const f=stadium(1,2,{});land.extra.push(()=>{const at=(a,b)=>[(f.cu+a)*f.c+(f.cv+b)*f.s,-(f.cu+a)*f.s+(f.cv+b)*f.c];for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])lightTower(...at(a*(f.tall?f.W+1:f.H*.6),b*(f.tall?f.H*.6:f.W+1)))})}

land.extra.push(()=>island(458.7,160.4,7.2)) // 사회과학대 앞 회차로
// 서쪽 문(대현로 쪽, 2025.9 로드뷰): 가로 줄눈이 깊은 흰 화강석 문주 셋 위에 둥근 등, 사이는 접이식 스테인리스 문, 양옆 낮은 살 담장
land.extra.push(()=>{
 const g=gateFrame(-621.7,126.5,-1.2566),S=masonry('ashlar',0xdedcd6)
 g.apron({u:[-14,9],v:[-5,11],roads:[[-11.4,3]],side:'#b5644f',tile:[.4,.2],draw:p=>{p.line([3,-5],[3,11],'#e2b02c',.2)}})
 for(const [u,w,h] of [[-13.6,4.2,2.5],[-1.3,2.5,2.7],[4.6,3,2.9]]){
  for(let e=0;e<6;e++)g.slab(u,0,e*h/6+.02,w-(e%2?.12:0),h/6-.05,1.1-(e%2?.1:0),S);g.slab(u,0,0,w-.25,h-.05,.9,S)
  g.put(u,0,h,w+.12,.14,1.2,0xcfccc4);g.put(u,0,h+.14,.14,.4,.14,0x5a5e60,pole);g.put(u,0,h+.5,.5,.5,.5,0xf0dcae,ball)
 }
 for(const [a,b] of [[-11.4,-2.7],[.1,3]]){for(let u=a;u<=b;u+=.3){g.put(u,-.1,.12,.045,1.35,.045,0xc7cbcd,pole);g.bar([u,-.15,.2],[u+.3,.05,1.4],.035,0xb7bcbf)}g.put((a+b)/2,-.1,1.45,b-a,.05,.4,0xc7cbcd)}
 g.put(-10.8,.2,0,.8,1.5,.5,0xb9bdbe)
 for(let i=0;i<5;i++){const u=7+i*2.1;g.put(u,0,0,.32,1.5,.32,0xe9e8e3);g.put(u+1.05,0,0,1.8,.45,.25,0xe9e8e3);for(let q=0;q<6;q++)g.put(u+.3+q*.3,0,.45,.05,.9,.05,0xa9afb1,pole);g.put(u+1.05,0,1.33,1.8,.06,.08,0xa9afb1)}
 g.register('경북대학교 서쪽 문',3.6,18)
})
// 경북대학교 정문(사용자 제공 실물 사진·2025 로드뷰 대조): 진짜 곡면 ExtrudeGeometry 샴페인-건메탈 연속 리본 문주(좌측 오픈 스카이 U루프 위 자립 3D 빨간 KNU + 흰 경북대학교) + 우측 곡면 C루프 빨간 링 로고 수위실 + 원형 투각 교표 교시탑 + 팔공산 바위 표지석 + 구 석조 문주 + 버스정류장
land.gateZones.push([324.9,458,23],[-621.7,126.5,13])
land.extra.push(()=>{
 const g=gateFrame(324.9,458,.433)
 g.apron({u:[-21,20],v:[-9,20],roads:[[-8,8.4]],side:'#a65443',tile:[.4,.2],draw:p=>{for(const a of [-.25,.1])p.line([a,-9],[a,20],'#e2b02c');for(const a of [-4.2,4.4])p.line([a,3],[a,20],'#f1efe8',.14,[3,4]);for(let i=0;i<9;i++)p.fill(-7.8+i*1.8,-6.9+i*1.8,2.2,2.7,i%2?'#26282a':'#e2b02c');p.text('30',4.2,8,2);p.zebra(-7.9,8.3,14.5,18.5,'#e2b02c')}})
 const D2=2.2
 // 1) 메인 연속 곡면 리본 문주(T.Shape + absarc + ExtrudeGeometry로 실제 사진과 동일한 매끄러운 90°/180° 곡선 띠 구현)
 const addRibbon=(shape,depth,color,metal=.45,rough=.34,zOff=0)=>{
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:.06,bevelSize:.05,bevelSegments:3,curveSegments:20})
  geo.translate(0,0,-depth/2+zOff)
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,metalness:metal,roughness:rough}))
  m.position.set(g.x,g.y0,g.z);m.rotation.y=g.r;m.castShadow=true;m.receiveShadow=true;model.add(m);return m
 }
 // 외곽 연속 샴페인-실버 리본 프로파일(우측 기둥 -> 90° 곡선 -> 상부 빔 -> 좌측 180° 오픈 U루프 -> 하부 빔 -> 90° 곡선 -> 중앙 기둥)
 const buildRibbon=(pad=0)=>{
  const t=.58-pad*2,roR=1.35-pad,riR=.77+pad,uY=5.55,uRo=1.22-pad,uRi=.64+pad,cRo=1.18-pad,cRi=.6+pad
  const s=new T.Shape()
  // 바깥쪽 윤곽: 우측 기둥 바깥(u=9.2)에서 시작해 시계반대방향으로 전체 리본 추적
  s.moveTo(9.2-pad,0)
  s.lineTo(9.2-pad,6.77-roR-pad)
  s.absarc(9.2-roR-pad,6.77-roR-pad,roR,0,Math.PI/2,false)
  s.lineTo(-9.3,6.77-pad)
  s.absarc(-9.3,uY,uRo,Math.PI/2,Math.PI*1.5,false)
  s.lineTo(-1.85,uY-uRo)
  // 하부 바깥 곡선(중앙 기둥 좌측으로 90° 꺾임)
  s.absarc(-1.85,uY-uRo-cRi,cRi,Math.PI/2,0,true)
  s.lineTo(-1.85+cRi,0)
  // 중앙 기둥 안쪽(우측)에서 위로 올라가며 내부 윤곽 추적
  s.lineTo(-1.85+cRo,0)
  s.lineTo(-1.85+cRo,uY-uRo-cRi)
  s.absarc(-1.85,uY-uRo-cRi,cRo,0,Math.PI/2,false)
  s.lineTo(-9.3,uY-uRi)
  s.absarc(-9.3,uY,uRi,Math.PI*1.5,Math.PI/2,true)
  s.lineTo(9.2-roR-pad,6.77-t-pad)
  s.absarc(9.2-roR-pad,6.77-roR-pad,riR,Math.PI/2,0,true)
  s.lineTo(9.2-t-pad,0)
  s.closePath()
  return s
 }
 // 메인 샴페인-티타늄 브러시드 메탈 쉘 + 전후면 중앙 음각 다크건메탈 띠
 addRibbon(buildRibbon(0),D2,0xc7a79d,.25,.5,0)
 addRibbon(buildRibbon(.07),D2-.5,0x5b5450,.42,.42,0);for(let u=-8;u<8;u+=1.9)for(const v of [-1.16,1.16])g.put(u,v,6.2,.03,.55,.03,0x7e6a64)
 // 좌측 오픈 U루프 하단을 받치는 가느다란 원형 은색 지지 기둥 + 좌측 끝 수직 가는 기둥 포인트(실물 사진)
 g.bar([-7.7,.3,0],[-8.7,.3,7.2],.34,0xe9e8e4);g.bar([-7.5,-.5,0],[-6.6,-.5,4.4],.34,0xe9e8e4)
 g.put(-8.35,0,0,.78,.28,.78,0x686562,pole)
 // 중앙 기둥 안쪽의 슬림 주차 정산/안내 파일론(과도한 빨간 지붕 박스 제거 — 실물 사진의 단정한 회백색 정산 기둥)
 g.put(-.95,.2,0,1.7,.3,2.6,0x2f8a4f);g.put(-.95,.2,.3,1.25,2.6,1.7,0xd8d7d2);g.put(-.95,1.08,1.7,1.05,.95,.05,0xe8c33a);g.put(-.95,.2,3,1.3,.45,1.75,0x23366b)
 g.put(-.95,1.02,1.55,.95,.95,.06,0x272d34)
 g.put(-.95,.2,2.95,1.35,.16,1.72,0x4a4d50)
 // 좌측 오픈 스카이 U루프 안쪽 하부 리본 위에 자립한 3D 입체 채널 문자(뒤가 하늘로 뚫려 있음! 빨간 KNU 바로 옆 흰 경북대학교)
 g.label(-7.2,D2/2-.2,5.56,2.45,.92,'KNU',{mode:'channel',color:'#e01e2e',mainPx:265,weight:800,track:.05,depth:.18,metal:.18,rough:.22,noShadow:true})
 g.label(-4.1,D2/2-.2,5.55,4.2,.88,'경북대학교',{mode:'channel',color:'#ffffff',mainPx:230,weight:700,track:.10,depth:.16,metal:.26,rough:.24,noShadow:true})
 g.label(-4.1,-D2/2+.2,5.55,4.2,.88,'경북대학교',{mode:'channel',color:'#ffffff',mainPx:230,weight:700,track:.10,depth:.16,metal:.26,rough:.24,noShadow:true,flip:true})
 // 3) 좌측 팔공산 28톤 천연 화강암 표지석("KNU / 경북대학교")
 g.rockSign(-14.2,3.8,6.2,1.95,1.8,'KNU','경북대학교','#a82028',{subColor:'#1f2428',mainPx:134,subPx:66})
 // 4) 안쪽 광장: 사각 베이지 화강석 교시탑(높이 19.5m) + 상단 원형 투각 청동 교표(실물 사진) + 구 정문 거친 화강석 쌍문주
 g.put(-11.8,-10.5,0,3.2,.5,3.2,0xa5a299);g.put(-11.8,-10.5,.5,1.35,18.2,1.35,0xcbc4b5)
 const [tx,tz]=g.at(-11.8,-10.5)
 const tRing=new T.Mesh(new T.TorusGeometry(1.12,.19,12,36),new T.MeshStandardMaterial({color:0x4a4743,roughness:.42,metalness:.48}))
 tRing.position.set(tx,g.y0+19.45,tz);tRing.rotation.y=g.r;tRing.castShadow=true;model.add(tRing)
 const tInner=new T.Mesh(new T.TorusGeometry(.64,.11,10,28),new T.MeshStandardMaterial({color:0x9f8b68,roughness:.38,metalness:.6}))
 tInner.position.set(tx,g.y0+19.45,tz);tInner.rotation.y=g.r;model.add(tInner)
 for(let a=0;a<4;a++){
  const spoke=new T.Mesh(new T.BoxGeometry(2.05,.13,.16),new T.MeshStandardMaterial({color:0x6a645a,roughness:.45,metalness:.5}))
  spoke.position.set(tx,g.y0+19.45,tz);spoke.rotation.y=g.r;spoke.rotation.z=a*Math.PI/4;model.add(spoke)
 }
 for(const u of [-14.6,-8.8]){
  g.put(u,-5.4,0,2.2,.45,2.2,0x99968e);g.put(u,-5.4,.45,1.75,4.2,1.75,0xb9b6ad)
  for(let y=1.0;y<4.5;y+=.52)g.put(u,-5.4,y,1.79,.04,1.79,0x89867e)
  g.put(u,-5.4,4.65,2.05,.32,2.05,0xcac7be);g.put(u,-5.4+1.0,2.2,.8,1.3,.06,0x272a2d)
 }
 // 5) 차단기·볼라드·버스정류장
 g.barrier(-4.4,-1.6,1,3.2);g.barrier(5.6,-1.6,-1,3.2)
 g.bollards(-16,-6,6.8,5);g.bollards(6.5,16.5,6.8,5)
 g.busStop(-19.5,6.2,'경북대 정문',0xa4202c)
 g.register('경북대학교 정문',20.5,28)
})
// 91·92 정문 우측 곡면 C-루프 빨간 링 로고 수위실(사용자 제공 실물 사진 대조: 92=화강석 기단·유리창 본체, 91=둥근 모서리 샴페인-건메탈 C루프 쉘 + 원형 개구부 속 입체 빨간 링 KNU 로고)
designs[91]=k=>{
 // 본체 내부 코어(검증 통과용) + 외곽을 감싸는 실제 곡면 C-루프 ExtrudeGeometry 메탈 쉘
 k.mass(k.p,0,3.5,{all:'darkmetal/blank'},{cope:null,roof:0x6e6a66})
 const e1=k.edge(1),W=E(k,1),D=E(k,0)*2
 const [cx,cz]=k.mid
 // 둥근 모서리 C-루프 단면(X: 전면 방향 폭 5.8m, Y: 높이 4.05m, 상하 모서리 R=0.85m 곡면!)
 const cs=new T.Shape(),w2=W+.25,H=4.05,R=.82
 cs.moveTo(-w2+R,0);cs.lineTo(w2-R,0)
 cs.absarc(w2-R,R,R,-Math.PI/2,0,false)
 cs.lineTo(w2,H-R)
 cs.absarc(w2-R,H-R,R,0,Math.PI/2,false)
 cs.lineTo(-w2+R,H)
 cs.absarc(-w2+R,H-R,R,Math.PI/2,Math.PI,false)
 cs.lineTo(-w2,R)
 cs.absarc(-w2+R,R,R,Math.PI,Math.PI*1.5,false)
 cs.closePath()
 const cGeo=new T.ExtrudeGeometry(cs,{depth:D+.3,bevelEnabled:true,bevelThickness:.14,bevelSize:.12,bevelSegments:4,curveSegments:18})
 cGeo.translate(0,0,-(D+.3)/2)
 const shell=new T.Mesh(cGeo,new T.MeshStandardMaterial({color:0x6d6864,metalness:.48,roughness:.34}))
 shell.position.set(cx,k.y0,cz);shell.rotation.y=e1.r;shell.castShadow=true;shell.receiveShadow=true;model.add(shell)
 // 전후 둥근 샴페인-실버 외곽 림 띠
 for(const zf of [-(D+.32)/2,(D+.32)/2]){
  const rimGeo=new T.ExtrudeGeometry(cs,{depth:.16,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:3,curveSegments:18})
  rimGeo.translate(0,0,zf-.08)
  const rimM=new T.Mesh(rimGeo,new T.MeshStandardMaterial({color:0xa8a199,metalness:.52,roughness:.3}))
  rimM.position.set(cx,k.y0,cz);rimM.rotation.y=e1.r;model.add(rimM)
 }
 // 정면(edge 1: 횡단보도·정면) 대형 원형 개구부 + 가늘고 입체적인 빨간 링 KNU 로고(도로변 edge 0은 석재 기단+파노라마 유리창)
 {
  const e=k.edge(1),[rx,rz]=e.at(0,.34),rad=1.22,cy=k.y0+2.02
  const hole=new T.Mesh(new T.CylinderGeometry(rad,rad,.24,36).rotateX(Math.PI/2),new T.MeshStandardMaterial({color:0x15171a,roughness:.75}))
  hole.position.set(rx,cy,rz);hole.rotation.y=e.r;model.add(hole)
  const rim=new T.Mesh(new T.TorusGeometry(rad,.10,12,36),new T.MeshStandardMaterial({color:0xb5aea6,metalness:.58,roughness:.28}))
  rim.position.set(rx,cy,rz);rim.rotation.y=e.r;model.add(rim)
  for(const [ox,oy,rr,rxRot,ryRot] of [[0,0,.78,0,0],[-.28,.22,.46,.2,-.15],[.28,-.2,.46,-.2,.15],[.26,.22,.44,.15,.2],[-.26,-.2,.44,-.15,-.2]]){
   const red=new T.Mesh(new T.TorusGeometry(rr,.052,10,32),new T.MeshStandardMaterial({color:0xdc1d2e,roughness:.28,metalness:.22}))
   const [px,pz]=e.at(ox,.45)
   red.position.set(px,cy+oy,pz);red.rotation.set(rxRot,e.r+ryRot,0,'YXZ');model.add(red)
  }
  // 도로쪽(edge 0) 파노라마 유리창과 하부 화강석 기단(실물 사진 좌측 유리면)
  const W0=E(k,0)
  k.box(0,0,.32,0,W0*1.7,1.22,.16,0xd0cdc5)
  k.box(0,0,.32,1.22,W0*1.65,1.88,.14,0x8da69e,glassBox)
  for(let s=-W0*.75;s<=W0*.75;s+=1.4)k.box(0,s,.38,1.22,.08,1.88,.08,0x3a3837)
 }
 k.enter(0,0,0,{path:0,known:true})
}
designs[92]=k=>{
 // 수위실 본체: 밝은 화강석 줄눈 기단(1.25m) + 짙은 브론즈 프레임 파노라마 유리창 + 91과 이어지는 둥근 샴페인 메탈 지붕 쉘
 k.mass(k.p,0,1.25,{all:'granite/blank'},{cope:null})
 k.mass(k.p,1.25,3.1,{all:'smoke/cw/2'},{cope:null})
 k.mass(k.p,3.1,4.02,{all:'darkmetal/blank'},{cope:0xa49e96,roof:0x6d6864})
 for(const j of [0,1,2]){
  const W=E(k,j)
  k.box(j,0,.22,3.58,W*2+.42,.48,.42,0xa49e96)
  k.box(j,0,.08,1.22,W*2+.16,.12,.18,0xd6d3cb)
  for(let y=.38;y<1.2;y+=.36)k.box(j,0,.03,y,W*2+.06,.04,.04,0x8f8c85)
  for(let s=-W+1;s<W;s+=1.45)k.box(j,s,.06,1.28,.08,1.82,.1,0x3a3837)
 }
 k.door(2,0,0,{w:1.6,h:2.3,canopy:0,known:true,path:4})
}
// IT 1호관: 흰 타일 10층 판상형. 동쪽 끝은 창 없는 벽에 계단실이 튀어나온다
designs[0]=k=>{
 const N=E(k,7);k.mass(k.pick(0,1,2,7),0,37,{all:'wtile/blank',1:'wtile/ribbon/3.7',7:'wtile/ribbon/3.7',3:'wtile/ribbon/3.7'},{cope:WHITE})
 k.mass(k.pick(3,4,5,6),0,22,{all:'wtile/blank',1:'wtile/slit/3.7'},{cope:WHITE});k.mass(k.rect(7,-N+3,-N+11,-2,-15),37,41,'wtile/blank')
 pipes(k,1,[-24,-8,8,24],37,0xc5c9ca);k.porch(7,0,0,{w:11,d:5,h:3.6,text:'IT대학 1호관'});k.door(7,0,0,{w:5,canopy:0,known:true,path:7});k.door(4,0,0,{w:2.4,canopy:1.4,main:false});k.door(1,0,0,{main:false})
}
// IT 2호관: 중정을 둘러싼 베이지 3층, 갈색 홈통, 넓은 화강석 계단 위 현관
designs[1]=k=>{
 const W=E(k,1),c=k.mid,h=[[-15,-16],[-15,16],[15,16],[15,-16]].map(([x,z])=>[c[0]+x,c[1]+z]);k.mass(k.p,0,12.6,{all:'beige/ribbon/3.9',hole:'beige/ribbon/3.9'},{holes:[h],cope:0xe6d9bf})
 for(let j=0;j<4;j++)pipes(k,j,[-.8,-.48,-.16,.16,.48,.8].map(f=>f*E(k,j)),12.4,BROWN);bands(k,1,-W,W,12.5,12.5,1,.7,0xe6d9bf,.9)
 k.porch(1,0,0,{w:13,d:5,h:3.3,t:.9,color:0xdcc9a4,n:4,text:'전자공학부'});k.door(1,-2.6,.1,{w:3.6,canopy:0,known:true,path:0});k.door(1,2.6,.1,{w:3.6,canopy:0,main:false})
 k.box(1,0,2.8,-.5,15,.52,5.6,0xb9b2a4);k.stairs(1,-7.4,7.4,5.6,12,0xb8ab97,.36);for(const s of [-8,8])k.box(1,s,5.6+2.2,-1.6,.6,1.9,4.6,0xa79c89)
}
designs[2]=k=>{k.mass(k.p,0,16,{all:'brick/wide/3.9',9:'wtile/blank',0:'brick/ribbon/3.9',8:'brick/ribbon/3.9'},{cope:CREAM});pipes(k,8,[-26,-9,9,26],16,BROWN);k.porch(7,0,0,{w:9,d:4,h:3.2,color:CREAM});k.door(7,0,0,{w:4,canopy:0,path:5});k.door(0,0,0,{main:false});
 for(const j of [0,8]){
 const L=E(k,j)
 bands(k,j,-L,L,3.75,16,3.9,.54,WHITE,.32)
 piers(k,j,4.5,.5,.33,16,WHITE)
 k.fins(j,-L+.4,L-.4,Math.round(L*7.5),.68,2.62,.036,.06,.19,0x858b8a)
 }
}
designs[3]=k=>{k.mass(k.p,0,16,{all:'silver/ribbon/3.9',1:'silver/blank',3:'silver/blank'},{cope:CREAM});pipes(k,0,[-18,-6,6,18],16,BROWN);k.door(2,0,0,{w:4,canopy:2.6,path:5});k.door(1,0,0,{main:false,w:2.4});
 strip(k,2,-2.15,2.15,3.4,16.6,'smoke/cw/3.3',.32)
 for(const s of [-2.22,2.22])k.box(2,s,.38,3.38,.27,13.21,.63,0x444a52)
}
// IT융복합관: 은회색 금속판, 노란 창틀 띠, 서쪽은 기둥 위로 떠 있다
designs[4]=k=>{
 const W=E(k,1),V=E(k,0);k.mass(k.pick(0,1,2,3,4,5),0,19.5,{all:'ltile/pair/3.8',0:'ltile/sparse/3.8',1:[[4,'ltile/wide/4'],[19.5,'ltile/pair/3.8']]},{cope:0xd5dadc})
 for(let i=0;i<9;i++)if(i%3!==1)for(let f=0;f<3;f++)k.box(1,-W+8+i*(W*2-16)/8,.12,4.7+f*3.8,.7,3,.26,i%2?0xd99c2b:0x5d6b70)
 const g=k.rect(0,-V+4,V-14,13,.2);k.mass(g,4.4,12.6,{all:'ltile/wide/4',0:'metal/fins/4'},{cope:0xd5dadc,soffit:0x8d9599});k.columns(0,[-V+5.2,(-V+4+V-14)/2,V-15.2],12,0,4.4,.7,0xb9bfc2,false);k.open(k.rect(0,-V+4,V-14,13,.2))
 strip(k,0,V-8,V-1,4,19.5,'metal/blank',.4);k.door(0,-2,0,{w:6,h:3.2,canopy:0,known:true,path:9});k.door(1,W-9,0,{w:3.4,canopy:2,main:false});k.sign(0,V-4.5,.5,15,'IT융복합관',1.5,'#4b5a60')
}
// IT융합산업빌딩: 짙은 금속 저층부, 파란 유리 고층부, 붉은 계단
designs[5]=k=>{
 const W=E(k,1),V=E(k,2);k.mass(k.p,0,11,{all:'darkmetal/blank',1:'darkmetal/cwband/3.7',3:'teal/cwband/3.7'},{cope:0x545b60});k.mass(k.pull(2,3,k.pull(0,3)),11,50,{all:'azure/cwband/3.8',0:'darkmetal/blank',2:'azure/cw/3.8'},{cope:0x8fa3af})
 const e=k.rect(2,-V-1.4,-V+7,1.4,-12);k.mass(e,4.4,15,'darkmetal/blank',{cope:0x545b60,soffit:0x4c5357});k.columns(2,[-V+.2],.4,0,4.4,1,0x555c61,false)
 k.box(2,V*.35,1.6,0,7,4.2,3.2,0x4b5054);k.box(2,V*.35,3.3,.4,5.6,3.2,.12,0x2a2f33,glassBox);k.porch(1,0,0,{w:10,d:4,h:3.8,color:0x6a7278,posts:0x6a7278});k.door(1,0,0,{w:6,h:3.2,canopy:0,path:8});k.stairs(2,-V-7,-V-2,.5,14,0x9c5a4a,.34);k.sign(2,2,.3,46,'IT융합산업빌딩',2.4,'#e8eef2')
}
designs[6]=k=>{k.mass(k.p,0,7.5,{all:'white/wide/3.7'},{cope:0xc9ccc9});k.gable(k.p,0,7.5,2,0x8d9ba0,.6);k.box(3,-4,.2,0,5,4.4,.3,0x7d8a90);k.door(2,0,0,{w:2.6,path:4})}
// 간호대학: 북쪽 절반을 기둥 위 고동색 금속 상자가 가리고, 뒤로 베이지 4층
designs[7]=k=>{
 const W=E(k,3),V=E(k,0);k.mass(k.pull(3,14),0,18.5,{all:'sand/pair/3.8',1:'sand/bays/3.8'},{cope:0xe3d3ae});k.mass(k.rect(3,-W,W,0,-14.2),4.6,15.4,{all:'sand/pair/3.6',0:'copper/blank'},{cope:0x5b463e,soffit:0xd8d5cc})
 const w=k.rect(3,-W*.35,W+2,1.6,.2);k.mass(w,4.6,16.6,'copper/blank',{cope:0x5b463e});for(let i=1;i<8;i++)k.box(3,W/2,1.7,4.6+i*1.5,W*1.3,.06,.06,0x55413a)
 k.columns(3,[-.9,-.55,-.2,.15,.5,.85].map(f=>f*W),-1,0,4.7,.75,WHITE);k.columns(3,[-.9,-.2,.5].map(f=>f*W),-8,0,4.7,.75,WHITE);k.open(k.rect(3,-W,W,.2,-13.6));k.mass(k.rect(3,-6,6,-18,-28),18.5,23.5,'cream/ribbon/4')
 k.door(3,-1,-14,{w:7,h:3.1,canopy:0,known:true,path:9});k.door(1,0,0,{main:false,canopy:2.4});k.sign(3,W*.3,1.75,13.6,'간호대학',1.7,'#d9cfc4')
}
designs[8]=k=>{k.mass(k.p,0,8.4,{all:'brick/bays/4.1'},{cope:0xcfc8bb});k.door(6,0,0,{w:3,canopy:2})}
// 대강당: 붉은 벽돌 3층, 흰 창 띠, 북서쪽 모서리를 파낸 석재 현관
designs[9]=k=>{
 const F=E(k,2),W=E(k,5);k.mass(k.p,0,14.5,{all:'brick/blank',2:'brick/slit/4.4',5:'brick/slit/4.4',7:'brick/slit/4.4',8:'brick/slit/4.4'},{cope:0xcdbfb2});for(const j of [2,5,8])for(let s=-E(k,j)+4;s<E(k,j)-2;s+=5.4)k.box(j,s,.1,1,1,12,.24,0xe4e0d6)
 k.mass(k.pick(8,9,2,3),14.5,21,'brick/blank',{cope:0xcdbfb2});const X=W-9;const g=k.rect(5,X-7,X+7,2.6,-2);k.mass(g,9.4,14.9,'brick/blank',{cope:0xcdbfb2,soffit:0x9a9d98})
 for(const s of [X-6.6,X+6.6])k.box(5,s,2,0,.9,9.5,1.4,0x9a9d9c);k.box(5,X,.3,0,12.4,9.4,.5,0xaeb0ab);k.frame(5,X-3.6,X+3.6,0,7.2,.5,1,.9,0x8b8f8e);k.door(5,X,.6,{w:5,h:3.2,canopy:0,known:true,path:10,steps:true})
 k.ramp(5,X-17,X-8,2.4,.6);k.door(2,0,0,{main:false,w:3});k.sign(5,X,2.75,12.6,'대 강 당',1.6,'#efe7d8')
}
// 박물관: 붉은 벽돌 3층, 창을 감싼 흰 판, 꺾이는 곳의 유리 계단실, 앞뜰에 석조물
designs[10]=k=>{
 k.mass(k.p,0,13.5,{all:'tan/blank'},{cope:0xb46b56,roof:0xa7a69e});const skin=(j)=>{const L=E(k,j);strip(k,j,-L+.02,L-.02,0,13.5,'terra/blank',.04);for(let f=0;f<3;f++)if(L>4)strip(k,j,-L+1.2,L-1.2,.9+f*4.4,3.6+f*4.4,'wtile/wide/2.7',.2)}
 for(let j=0;j<k.p.length;j++)skin(j);const L=E(k,2);strip(k,2,L-8,L-.6,0,14.4,'azure/cw/3.6',.7)
 k.box(2,L-4.3,.9,2.9,5.4,.2,2.2,0x3f5a52);k.door(2,L-4.3,.75,{w:3.4,canopy:0,known:true,path:6});k.door(14,0,0,{main:false,w:4,canopy:2.6})
 for(let i=0;i<9;i++){const [x,z]=k.edge(4).at(-14+i*3.6,5+(i*37%5));k.part(x,z,0,.9,.5,.9,0xb4aea0,i);k.part(x,z,.5,.55,.6+(i%3)*.5,.55,0xc3bdae,i,i%2?ball:cube)}
}
designs[11]=k=>{k.mass(k.p,0,16.5,{all:'brick/wide/3.9',0:'brick/blank',6:'brick/blank'},{cope:WHITE});for(const j of [3,7]){bands(k,j,-E(k,j),E(k,j),4,16.4,3.9,.3,WHITE,.5);piers(k,j,6.4,.45,.4,16,WHITE)}k.porch(3,0,0,{w:10,d:4.5,h:3.4,color:WHITE,text:'약학대학'});k.door(3,0,0,{w:4.4,canopy:0,path:6});k.door(7,0,0,{main:false})}
// 중앙도서관: 북쪽 구관은 흰 판과 파란 띠창, 남쪽 신관은 거울 유리
designs[12]=k=>{
 const N=E(k,5),W=E(k,1),V=E(k,0),A=E(k,4);k.mass(k.p,0,4.6,{all:'smoke/cw/4.6',5:'plum/slit/4.6',4:'plum/slit/4.6'},{cope:null})
 const north=k.rect(5,-N,N,0,-50),south=k.rect(1,-W,W,0,-V*2+50);k.mass(north,4.6,23.5,{all:'wtile/wide/4.3',0:'skyw/cwband/4.3',3:'skyw/cwband/4.3',1:'skyw/cwband/4.3'},{cope:WHITE})
 for(const s of [-A+1,A-1])k.box(4,s,.4,0,2.2,24.6,1.2,0xb9bdbb);for(const s of [-N+1,N-1,0])k.box(5,s,.4,0,2.2,24.6,1.2,0xb9bdbb)
 k.mass(south,5.4,22,{all:'azure/cw/3.7'},{cope:0x9db0bc,soffit:0xe4e5e2});k.mass(k.rect(1,-W-1,W+1,1.6,-V*2+48),4.4,5.6,'paint/blank',{cope:null,soffit:0xe4e5e2})
 k.columns(1,[-.94,-.7,-.46,-.22,.02,.26,.5,.74,.94].map(f=>f*W),.8,0,4.5,.7,WHITE);k.box(1,-6,.4,3.4,20,1,.5,0xb1242c);k.door(1,0,.1,{w:9,h:3.2,canopy:0,known:true,path:12});k.door(1,-18,.1,{w:5,canopy:0,main:false})
 k.porch(4,6,0,{w:16,d:7,h:4.2,color:0xc9ccca,n:4});k.door(4,6,0,{w:7,h:3.1,canopy:0,main:false});k.stairs(4,0,12,7,5);k.sign(1,-6,.75,3.9,'KNU 중앙도서관',1.1,'#ffffff');k.sign(5,0,1.1,21,'중앙도서관',2.4,'#56636a')
}
// 경상대학: 연분홍 콘크리트에 세로 골, 북쪽 안마당의 둥근 흰 발코니와 초록 유리 난간
designs[13]=k=>{
 k.mass(k.p,0,19.8,{all:'pink/pair/3.9',7:'brick/pair/3.9',6:'brick/pair/3.9',8:'brick/pair/3.9',0:'ltile/blank',1:'peach/slit/3.9',10:'peach/slit/3.9',5:'peach/slit/3.9'},{cope:0xd9cdc5});for(const j of [1,5,10])piers(k,j,3.2,.5,.9,20.6,0xd2bfb5)
 strip(k,0,-3,4,4,16,'azure/cw/3.9',.4);const c=k.edge(9).at(0,Math.max(9,Math.min(E(k,8),E(k,10))*2-7));for(let f=0;f<2;f++)k.drum(c,13,11,3.6+f*4,5+f*4,'paint/blank',{sides:36,cope:null,soffit:0xe8e8e3});k.drum(c,12,10,4.8,7.6,'smoke/cw/3',{sides:36,cope:null})
 for(let i=0;i<14;i++){const a=i/14*6.283,x=c[0]+Math.cos(a)*11.5,z=c[1]+Math.sin(a)*9.6;k.part(x,z,0,.7,3.7,.7,WHITE,0,pole);k.posts=(k.posts||[]).concat([[x,z,.7]])}
 k.drum(c,12.7,10.7,9,10.1,'aqua/cw/1.1',{sides:36,cope:null});k.sign(9,0,20.3,7.9,'경상대학',1.5,'#6a5b55');k.door(9,0,.1,{w:7,h:3,canopy:0,known:true,path:9});k.door(1,0,0,{w:4,canopy:2.6,main:false})
}
designs[14]=k=>{const V=E(k,0);k.mass(k.p,0,8,{all:'pink/ribbon/3.9'},{cope:0xc9b9b0});k.mass(k.rect(0,-V,V,0,-30),8,24,{all:'pink/ribbon/3.9',0:'pink/pair/3.9'},{cope:0xc9b9b0});k.porch(1,0,0,{w:9,d:4,h:3.3,color:0xd6cec6,text:'공대 12호관'});k.door(1,0,0,{w:4,canopy:0,path:6});k.door(4,0,0,{main:false})}
// 공대 1호관: 연두빛 베이지 4층, 가운데 잔창 계단탑
designs[15]=k=>{
 const N=E(k,3);k.mass(k.p,0,15,{all:'cream/wide/3.7',0:'cream/blank',2:'cream/blank'},{cope:0xd9d6b6});for(const j of [1,3])bands(k,j,-E(k,j),E(k,j),3.9,15,3.7,.24,0xd6d3b0,.5)
 for(const j of [3]){k.mass(k.rect(j,-3.6,3.6,2.2,-3),0,18.6,'cream/blank',{cope:0xd9d6b6});strip(k,j,-2.8,2.8,4.4,17.6,'smoke/tile/.8',2.3)}k.porch(3,0,2.2,{w:8,d:3.4,h:3,color:0xd9d6b6,text:'공대 1호관'});k.door(3,0,2.2,{w:3.6,canopy:0,known:true,path:5});k.door(1,0,0,{main:false})
}
// 공대 2호관: 흰 세로 기둥 사이를 붉은 벽돌로 채운 4층, 노란 현관 띠
designs[16]=k=>{
 k.mass(k.p,0,15.4,{all:'brick/wide/3.8',0:'white/sparse/3.8',2:'white/sparse/3.8'},{cope:0xd8d5cb});for(const j of [1,3]){piers(k,j,6,.55,.7,15.4,0xdcd9cf);bands(k,j,-E(k,j),E(k,j),3.9,15.3,3.8,.36,0xdcd9cf,.42)}
 k.mass(k.rect(1,-3,3.2,1,-3),0,18.4,{all:'brick/blank',0:'brick/pair/3.8'},{cope:0xd8d5cb});k.box(1,0,2.4,3.1,12,.6,3.4,0xe2b33c);k.columns(1,[-5.4,5.4],3.6,0,3.1,.4,0xdcd9cf,false);k.door(1,0,1,{w:4,canopy:0,known:true,path:5});k.door(3,0,0,{main:false})
}
// 공대 3호관: 노란 측벽, 흰 띠창, 옥상 태양광
designs[17]=k=>{
 k.mass(k.p,0,18.6,{all:'wtile/ribbon/3.7',0:'sand/blank',2:'sand/sparse/3.7'},{cope:0xe6dcc0});for(const j of [1,3]){bands(k,j,-E(k,j),E(k,j),4,18.4,3.7,.3,WHITE,.6);k.box(j,E(k,j)-3,.2,0,6,18.6,.5,0xe0cd98)}
 const W=E(k,1);for(let i=0;i<9;i++)for(const s of [-1,1]){const [x,z]=k.edge(1).at(-W+5+i*(W*2-10)/8,-9.5+s*4.6);k.part(x,z,20.4+s*.7,6.6,.14,4,0x24364a,k.edge(1).r)}for(let i=0;i<10;i++)k.box(1,-W+3+i*(W*2-6)/9,-3,18.6,.14,2,.14,STEEL)
 k.porch(1,0,0,{w:9,d:4,h:3.2,color:0xc77b4a,posts:0xd9d6cc,text:'공대 3호관',ink:'#fff'});k.door(1,0,0,{w:4,canopy:0,known:true,path:5});k.door(3,0,0,{main:false})
}
designs[18]=k=>{k.mass(k.p,0,18.6,{all:'white/ribbon/3.7',0:'sand/blank',2:'sand/blank'},{cope:0xe3dfd0});for(const j of [1,3])bands(k,j,-E(k,j),E(k,j),4,18.4,3.7,.3,WHITE,.5);k.deck(k.rect(3,-7.2,7.2,3,-.1),.9)
 k.stairs(3,-7.2,7.2,3,6)
 k.columns(3,[-5.7,5.7],4.1,0,4.55,.52,WHITE,false)
 k.box(3,0,2.65,4.5,13.2,.62,5.5,WHITE)
 strip(k,3,-5.35,5.35,.91,4.48,'smoke/cw/3.6',.23)
 k.sign(3,0,.38,3.98,'공대 6호관',.46,'#f4eee8')
 k.door(3,0,.25,{w:5.4,y:.9,h:2.84,canopy:0,path:8});k.door(1,0,0,{main:false})}
designs[19]=k=>{k.mass(k.p,0,15,{all:'orange/wide/3.7',0:'orange/blank',2:'orange/blank'},{cope:WHITE});for(const j of [1,3])bands(k,j,-E(k,j),E(k,j),3.9,15,3.7,.3,WHITE,.4);k.porch(3,0,0,{w:8,d:3.6,h:3.1,color:WHITE,text:'공대 7호관'});k.door(3,0,0,{w:4,canopy:0,path:5});k.door(1,0,0,{main:false});
 for(const j of [1,3])strip(k,j,-10,10,3.65,15.2,'white/wide/3.8',.4)
}
// 공대 8호관: 어두운 벽돌, 유리 계단실과 흰 현관 벽
designs[20]=k=>{const N=E(k,3);k.mass(k.p,0,15.4,{all:'brick/bays/3.8',2:'brick/blank'},{cope:0xcfc8bb});strip(k,2,-3,3,0,15.4,'teal/cw/3.8',.5);strip(k,3,-6,2,0,16.4,'smoke/cw/3.8',.6);k.mass(k.rect(3,3,11,3,-1),0,7.6,'wtile/blank');k.box(3,-2,2.4,3.2,10,.4,4.2,WHITE);k.columns(3,[-6.4],4,0,3.2,.4,WHITE);k.door(3,-2,.6,{w:4.6,canopy:0,known:true,path:6});k.door(1,0,0,{main:false})}
// 공대 9호관: 1층 분홍 타일 기둥, 위로 흰 벽 네모창, '공대 9' 현관
designs[21]=k=>{
 const W=E(k,1);k.mass(k.p,0,15.6,{all:[[3.9,'white/wide/3.9'],[15.6,'white/pair/3.9']],0:'white/blank',2:'white/blank'},{cope:0xdedacd});for(const j of [1,3])piers(k,j,5.6,1.3,.7,4.2,0xc99f92);bands(k,1,-W,W,4.4,4.4,1,.8,0xdedacd,.5)
 k.porch(1,-6,0,{w:11,d:6,h:3.1,t:1,color:0xcfcabb,post:.7,round:true,text:'공대 9'});k.door(1,-6,0,{w:5,canopy:0,known:true,path:6,steps:true});k.ramp(1,8,1,2,.6);k.door(3,0,0,{main:false})
}
designs[22]=k=>{k.mass(k.p,0,8.6,{all:'metal/blank',0:'gray/ribbon/4.2',1:'gray/ribbon/4.2'},{cope:0x9aa2a6});for(let i=0;i<46;i++)k.box(0,(i/45-.5)*E(k,0)*1.96,.25,4.2,.12,4,.4,0xa5adb1);k.box(0,0,.3,3.8,E(k,0)*2,.3,.8,0xc5cacb);k.door(2,0,0,{w:4,canopy:2.4,path:5});k.door(0,0,0,{main:false})}
designs[23]=k=>{k.mass(k.p,3,18,{all:'brick/dorm/3',7:'brick/blank',11:'brick/dorm/3'},{cope:0xd5d2c8});for(let f=0;f<5;f++)for(const s of [-9,0,9])k.box(8,s,.6,3.2+f*3,5,1.1,1.2,0xe2dfd4);k.door(4,0,0,{w:3,canopy:2});k.door(10,0,0,{main:false});
 k.mass(k.rect(4,-5,5,.02,-6),0,3,'brick/blank',{cope:null})
 k.open(k.rect(8,-15.6,15.6,.1,-5.2))
 k.p.forEach((_,j)=>{
 const L=E(k,j)
 if(j===4)return
 const n=Math.max(1,Math.round(L/2.7))
 k.columns(j,Array.from({length:n},(_,i)=>-L+(i+.5)*2*L/n),-.47,0,3,.64,0xbca995,false)
 })
}
// 교육대학원(과학영재교육원): 벽돌 2층, 박공 현관 안쪽의 흰 벽
designs[24]=k=>{
 k.mass(k.p,0,8.6,{all:'tan/pair/4.1'},{cope:null,eave:1,eaveColor:0xb9a79a});const W=E(k,2);k.mass(k.rect(2,-7,7,3,-2),0,11,{all:'terra/blank',0:'wtile/blank'},{cope:null});k.pediment(2,-8.4,8.4,11,3.6,7,.8,0x8c5a49)
 for(const s of [-6,-2.2,2.2,6])k.box(2,s,3.3,0,.9,11,.8,0xb57b66);strip(k,2,-1.6,1.6,4.2,10,'smoke/cw/3.6',3.2);k.door(2,0,3.1,{w:3.6,canopy:1.8,known:true,path:6,steps:true});k.door(8,0,0,{main:false})
}
// 국민체육센터: 회색 금속판, 둥글게 도는 모서리, 바깥으로 기운 큰 날개
designs[25]=k=>{
 const W=E(k,1),V=E(k,2),c=k.edge(1).at(W-9,-9);k.mass(k.p.map((q,i)=>q),0,13,{all:'ltile/blank',1:'ltile/sparse/4.4',0:'skyw/cwband/4.2'},{cope:0xd3d8da});k.drum(c,10,10,0,13.4,'ltile/blank',{sides:40,cope:0xd3d8da})
 for(let i=0;i<7;i++)k.brace(1,-W+3+i*4,12,-W+1+i*4,18,.8,.5,0xdfe3e4);k.mass(k.rect(1,-W-1,W-16,2.4,-26),17.4,[18,18,20.4,20.4],'paint/blank',{cope:null,soffit:0xd9dcda});strip(k,1,-W+1,W-18,8.6,12.6,'azure/cw/4',.3);k.door(2,4,0,{w:4,canopy:2.4,path:6});k.door(0,0,0,{main:false})
}
// 글로벌플라자: 흰 격자 유리 17층, 남쪽으로 내민 유리 저층부
designs[26]=k=>{
 // 서쪽 길을 기준으로 s는 북→남, x는 서→동. 지붕 사진과 네 방위 원경을 대조한 추정 치수(m).
 const L=E(k,0),at=(s,x)=>k.edge(0).at(s-L,-x)
 const footprint=(s,t,x,z)=>k.rect(0,s-L,t-L,-x,-z)
 const silver=0xadbac1,rail=0x687881,black=0x23303a
 // 1층을 안쪽에 두고 서쪽과 남쪽으로 이어지는 열주를 개방
 const lobby=[at(1,5),at(79,5),at(79,12),at(81,12),at(81,54),at(1,54)]
 k.mass(lobby,0,4.85,'smoke/cw/4.85',{cope:null})
 k.open(footprint(0,82,-.1,4.89),footprint(81.1,88,-.1,58))
 const podium=[at(0,0),at(79,0),at(79,11),at(88,11),at(88,54),at(57,54),at(57,58),at(2.8,58),at(2.8,44),at(0,44)]
 k.mass(podium,4.82,16.9,'azure/cw/4.03',{cope:silver,roof:0x959994,soffit:0xc4c6bf,autoRoof:false})
 for(const j of [0,2,3,5,7]){
 const l=E(k,j,podium)
 for(const y of [4.86,8.87,12.9,16.81])k.box(j,0,.065,y,2*l,.105,.18,rail,cube,podium)
 k.fins(j,-l+.12,l-.12,Math.ceil(l*2/1.62),4.86,11.99,.046,.11,.082,0x718592,podium)
 }
 const col=Array.from({length:11},(_,i)=>1.2+7.6*i-L)
 k.columns(0,col,-.94,0,4.88,.78,0xd4d4cf)
 k.columns(1,[-16.6,-8.8,-1,6.8,14.6,22.4],-1.15,0,4.88,.78,0xd4d4cf)
 // 북쪽 날개와 남쪽 날개의 서쪽 벽이 한 선상에 있지 않다.
 function wing(s,t,x,z,h){
 const q=footprint(s,t,x,z)
 k.mass(q,16.9,h,'plaza/cw/3.65',{cope:rail,roof:0x999c9b,autoRoof:false})
 for(let j=0;j<4;j++){
 const l=E(k,j,q)
 k.fins(j,-l+.07,l-.07,Math.round(2*l/1.48)+1,16.9,h-16.9,.045,.095,.034,0x556978,q)
 for(let y=20.5;y<h-.3;y+=3.65)k.box(j,0,.047,y,l*2,.074,.097,0x4d6274,cube,q)
 }
 }
 wing(1,21.4,1,39.4,68.1)
 wing(30.6,47.1,14.1,46.5,66.4)
 k.mass(footprint(21.4,30.6,19,38.4),16.9,65.9,'darkmetal/blank',{cope:black,autoRoof:false})
 for(let y=20.45;y<64;y+=3.65){
 k.box(0,26-L,-18.34,y,9.2,.51,1.37,0x10171e)
 k.box(0,26-L,-17.62,y+.09,1.08,.11,.09,0xc2c8c6)
 }
 // 수평 연결층과 높이가 다른 두 옥탑
 k.mass(footprint(15.1,43.4,14.2,37.6),66.41,74.5,'plaza/cw/3.6',{cope:rail,soffit:black,roof:0xa6a49a,autoRoof:false})
 k.mass(footprint(1.7,15.1,16.2,27.3),68.1,73.8,'plaza/cw/3.3',{cope:rail,autoRoof:false})
 k.sign(0,9.1-L,-16.05,72.09,'경북대학교',1.65,'#e6e7e2',k.p,8.7)
 for(const x of [4,8.2,12.4,30.1,34.2])for(const s of [5,11]){
 k.box(0,s-L,-x,68.19,4,1.54,3.45,0xb6b9b7)
 for(const d of [-1,1])k.box(0,s+d-L,-x,69.74,1.43,.13,1.43,0x454e55,pole)
 }
 // 동쪽 중층 연결부, 남측 녹화 지붕과 긴 채광창
 k.mass([at(46,16),at(55,19),at(55,52),at(46,47)],16.91,21.1,'smoke/cw/4.18',{cope:rail,autoRoof:false})
 k.mass(footprint(59,86.4,13.4,52.9),16.91,17.36,'metal/blank',{roof:0x586e49,cope:0xbec4bd,autoRoof:false})
 for(const s of [64,71,79])for(const x of [25,35,45]){
 k.box(0,s-L,-x,17.37,1.29,.38,5.2,silver)
 k.box(0,s-L,-x,17.76,1.16,.09,4.97,0x92a4a9,glassBox)
 }
 k.mass(footprint(63,83,10,16),16.91,19.4,'silver/blank',{cope:silver,autoRoof:false})
 // 서쪽 보행 진입부 두 곳과 남쪽 부출입구
 for(const center of [35.4,58.2]){
 const s=center-L
 k.box(0,s,-4.62,3.63,12.8,.81,.51,0x9a2d39)
 k.box(0,s,-.2,3.56,12.78,.39,.18,0x6b767e)
 for(let a=-5;a<=5;a+=2.5)k.box(0,s+a,-1.83,3.445,.6,.055,.18,0xfff2cf)
 k.box(0,s,-4.22,.168,5.99,.025,1.43,0x404548)
 k.box(0,s,-2.57,3.52,12.8,.12,4.69,silver)
 for(let a=-6;a<=6;a+=1.5)k.box(0,s+a,-2.57,3.38,.088,.16,4.74,rail)
 k.door(0,s,-4.94,{w:6.35,h:3.24,trim:rail,canopy:0,path:12,main:center===35.4,approach:15,y:.15})
 }
 k.door(1,4,-6.88,{w:6.3,h:3.38,canopy:0,main:false})
 k.sign(0,65-L,.2,14.41,'KNU GLOBAL PLAZA',1.13,'#fafafa',k.p,17.4)
 k.sign(1,8,.2,14.5,'GLOBAL PLAZA',1.06,'#f5f5f3',k.p,12.4)

;
 // 서쪽 회랑의 단차와 외곽 배수로
 k.deck(footprint(1,78,-4.4,5),.15,0xb9baba)
 for(let s=1;s<78;s+=1.35)k.box(0,s-L,.3,.151,.013,.005,9.4,0x8d9296)
 for(let x=-4;x<5;x+=.68)k.box(0,39.5-L,x,.151,77,.005,.012,0x8d9296)
 k.box(0,39.5-L,4.22,.15,77,.018,.18,0x596368)
 for(const x of [4.15,4.23,4.3])k.box(0,39.5-L,x,.169,77,.012,.021,0x979fa2)
 for(const s of [35.4,58.2])k.box(0,s-L,.48,.16,.32,.019,8.32,0xcfab52)
;
 // 중앙 음영부의 안쪽 벽과 양옆 세로 프레임, 층별 점검창
 k.box(0,26-L,-18.92,17,9.09,49.26,.14,0x111b23)
 for(const s of [21.58,30.42])k.box(0,s-L,-16.48,17,.32,49.4,4.88,0x17222b)
 for(let y=20.46;y<65;y+=3.65)k.box(0,26-L,-18.74,y+.86,1.12,.76,.17,0x8c9c9e,glassBox)
 const south=footprint(30.6,47.1,14.1,46.5),north=footprint(1,21.4,1,39.4)
 for(const [q,j] of [[south,1],[north,3],[south,0]]){
 for(const [a,f] of [[.21,6],[.68,9],[.72,11],[.36,12],[.32,7],[.85,5],[.12,10]]){
 const x=E(k,j,q)*(a*2-1)
 k.box(j,x,.133,17.3+f*3.65,1.28,.39,.1,0x24323d,cube,q)
 k.box(j,x,.23,17.68+f*3.65,1.34,.06,.34,silver,cube,q)
 }}
 const cap=footprint(15.1,43.4,14.2,37.6)
 k.sign(1,-7,.16,72.85,'경북대학교',1.36,'#e4e8ed',cap,7.3)
 k.box(1,-11.1,.16,72.23,.91,1.12,.1,0xb62639,cube,cap)
 k.box(0,3.8-L,-16.03,71.4,1.22,1.37,.16,0xb7273b)
}
// 금란정: 붉은 기둥에 기와지붕을 얹은 정자
designs[27]=k=>{const [a,b]=[E(k,0),E(k,1)];k.mass(k.p,0,.6,'granite/blank',{cope:0xb5b0a2});for(const j of [0,1,2,3])k.columns(j,[-E(k,j)+.6,0],-.5,.6,2.9,.28,0x7d3a2c);k.hip(k.p,3.3,.5,0x3f6a55,.94,1.2);k.hip(k.p,3.8,2.4,0x4a4f50,.28,1.4);k.open(k.p);k.enter(1,0,0,{path:2})}
// 농대 3호관: 벽돌 벽을 나눈 흰 기둥, 꼭대기 아치창, 유리 승강기탑
designs[28]=k=>{
 const W=E(k,1);k.mass(k.p,0,19.5,{all:'orange/wide/3.9',0:'orange/blank',2:'orange/blank'},{cope:0xe4e1d8});for(const j of [1,3])piers(k,j,6.6,.7,.6,16,0xe4e1d8);for(const j of [1,3])k.arcade(j,-E(k,j),E(k,j),9,3.8,.4,.3,0xb5674c,{y:15.6,pier:1.4,flat:.9,head:.5})
 k.mass(k.rect(2,-3.4,2.6,2.8,-.5),0,21,'azure/cw/3.9',{cope:0xc8d2d6});k.mass(k.rect(0,-7,7,14,.2),0,4.6,{all:'brick/bays/4.6'},{cope:0xe4e1d8});k.door(1,0,0,{w:4.4,canopy:3,path:6});k.door(2,-.4,2.8,{w:2.6,canopy:1.6,main:false})
}
// 농대 1호관: 흰 벽 날개, 갈색 타일 발코니가 있는 남동쪽 끝
designs[29]=k=>{
 k.mass(k.p,0,15.6,{all:'white/wide/3.8',2:'white/slot/3.8',4:'taupe/wide/3.8',3:'taupe/wide/3.8',12:'white/pair/3.8',0:'white/bays/3.8'},{cope:0xe2e0d8});for(const j of [3,4])for(let f=1;f<4;f++)k.box(j,0,.7,f*3.8+.2,E(k,j)*1.9,1,1.3,0x7a6354)
 for(const j of [2,0,12])bands(k,j,-E(k,j),E(k,j),3.9,15.4,3.8,.2,0xe9e7e0,.3);k.porch(2,0,0,{w:11,d:5,h:3.4,color:0xdedbd1,n:4,text:'농업생명과학대학 1호관'});k.door(2,0,0,{w:5,canopy:0,path:7});k.door(12,0,0,{main:false,canopy:2.4});k.door(0,10,0,{main:false})
}
// 농대 2호관: 흰 세로 기둥 3층, 갈색 타일 계단탑 둘, 흰 원기둥 여덟 개가 받친 높은 현관
designs[30]=k=>{
 const W=E(k,1);k.mass(k.p,0,13.6,{all:'white/pair/4.2',0:'white/sparse/4.2',2:'white/sparse/4.2'},{cope:0xe2e0d8});for(const j of [1,3])piers(k,j,3.4,.42,.8,14,WHITE)
 k.mass(k.rect(1,-24,-15,2,-4),0,16.6,{all:'taupe/blank',0:'taupe/sparse/4'},{cope:0x8b7766});for(let i=0;i<30;i++)k.box(1,-23.8+i*.3,2.06,0,.05,16.4,.1,0x82725f);k.mass(k.rect(1,15,24,2,-4),0,16.6,{all:'taupe/blank'},{cope:0x8b7766});strip(k,1,15.4,20.4,.6,15.8,'aqua/cw/3.8',2.2)
 k.box(1,0,3.4,9.6,20,1.6,7,0xe8e8e3);k.box(1,0,3.4,9.2,21,.5,7.8,WHITE);k.columns(1,[-9,-5.6,-2.2,2.2,5.6,9],6.2,0,9.4,.62,WHITE);k.columns(1,[-9,9],2,0,9.4,.62,WHITE);k.box(1,0,.5,3.4,7,.9,.9,0xa92f38);k.door(1,0,.1,{w:6,h:3.1,canopy:0,known:true,path:9});k.door(3,0,0,{main:false})
 k.sign(1,0,6.95,10.4,'농업생명과학대학',1.4,'#59666b');k.sign(1,-19.5,2.15,15,'203',1.2,'#e9e4da')
}
// 농업생명과학대학 4호관: 남색 금속판 2층이 길가에 길게, 뒤로 흰 석재 8층
designs[31]=k=>{
 const L=E(k,5),W=E(k,2);k.mass(k.pick(3,4,5,6,7),0,9.6,{all:'navy/sparse/4.6',5:'navy/blank'},{cope:NAVY});strip(k,5,-L+.02,L-.02,0,9.6,'navy/blank',.03);const skin=k.rect(5,-L-.5,L+.5,.7,.1);k.mass(skin,6.4,9.8,'navy/blank',{cope:NAVY});for(let i=0;i<34;i++)k.box(5,-L+i*L*2/33,.76,6.4,.08,3.4,.1,0x3d5165)
 strip(k,5,-L+1,-2,.4,6.4,'teal/cw/3.1',.2);for(let i=0;i<9;i++)k.box(5,-L+1.6+i*1.7,.7,0,.3,6.5,.9,NAVY);for(const s of [6,8.4,10.8,13.2])k.box(5,s,.5,1.4+(s*7%3),.7,3,.3,0x7f97a5,glassBox)
 k.mass(k.pick(0,1,2,3),0,33,{all:'granite/slit/4',2:'cwhite/slit/4',0:'cwhite/slit/4',3:'cwhite/blank'},{cope:0xdddcd6});k.mass(k.rect(2,-10,10,-5,-14),33,37,'wtile/blank')
 k.box(5,2,2.2,3.4,9,.4,4.4,0x4d6072);k.door(5,2,.2,{w:6,h:3.1,canopy:0,known:true,path:8,steps:true});k.ramp(5,-10,-3,2.2,.6);k.sign(5,-1,.85,8.2,'농업생명과학대학 4호관',1.1,'#e9eef0');k.door(0,0,0,{main:false})
}
// 누리관: 흰·회·분홍 판이 섞인 14층 생활관. 한 동은 초록 유리 모서리, 한 동은 붉은 유리 모서리
const nuri=(k,front,corner,color,h)=>{
 const n=k.p.length,all=(m)=>[[8.4,'slate/pair/4.2'],[h,m+'/dorm/3']];k.mass(k.p,0,h,{all:all('wtile'),[front]:all('wtile')},{cope:0xd9dbd8})
 for(let j=0;j<n;j++){const L=E(k,j);if(L<8)continue;for(let f=0;f<12;f++)for(let i=0;i<Math.floor(L*2/6.6);i++){const t=(f*5+i*7+j*3)%11;if(t<4)k.box(j,-L+3.3+i*6.6+1.6,.06,9+f*3,1.5,2.7,.12,[0xc9a3a0,0xb1b6b8,0xdcc9b8,0x8f989d][t])}}
 const L=E(k,front);strip(k,front,corner<0?-L:L-5,corner<0?-L+5:L,8.4,h+1,color+'/cw/3',.5);strip(k,(front+(corner<0?n-1:1))%n,corner<0?E(k,(front+n-1)%n)-4:-E(k,(front+1)%n),corner<0?E(k,(front+n-1)%n):-E(k,(front+1)%n)+4,8.4,h+1,color+'/cw/3',.5)
}
designs[32]=k=>{nuri(k,1,-1,'teal',42);strip(k,0,-E(k,0)+.1,E(k,0)-6,8.4,42,'wtile/dorm/3',.05);k.porch(1,4,0,{w:9,d:4,h:3.6,color:0x59666d,posts:0x59666d,text:'누리관',ink:'#fff'});k.door(1,4,0,{w:4.6,canopy:0,path:6});k.sign(1,-E(k,1)+2.5,.6,36,'누리관',2.6,'#eef4f2')}
designs[33]=k=>{nuri(k,3,-1,'cred',42);const L=E(k,3);for(let f=0;f<9;f++)k.box(3,-L+2.5,.62,12+f*3.1,4.8,.3,.12,0xe2dfda);k.porch(2,0,0,{w:9,d:4,h:3.6,color:0x59666d,posts:0x59666d});k.door(2,0,0,{w:4.6,canopy:0,path:6});for(let s=-L;s<L;s+=.45)k.box(3,s,3.4,-.2,.05,1.1,.05,0x8e9698)}
// 대학원동: 벽돌 아래층, 회색 판과 파란 띠가 두른 측면
designs[34]=k=>{const W=E(k,1);k.mass(k.p,0,19.5,{all:'terra/wide/3.9',0:[[8,'terra/blank'],[19.5,'ltile/ribbon/3.9']],2:[[8,'terra/blank'],[19.5,'ltile/ribbon/3.9']]},{cope:0xb9c0c4});for(const j of [0,2])for(const y of [10.4,14.3])k.box(j,0,.12,y,E(k,j)*2+.3,.9,.3,0x2d6fb0);k.box(0,0,.2,18.6,E(k,0)*2+.6,1.6,.6,0xaab1b5);k.porch(1,0,0,{w:11,d:5,h:3.4,color:0xaab1b5,n:4,text:'대학원동'});k.door(1,0,0,{w:5,canopy:0,path:7});k.door(3,0,0,{main:false});k.sign(0,0,.55,19.4,'107',1.2,'#4f5b61')}
designs[35]=k=>{k.mass(k.p,0,3.6,'cream/pair/3.6',{cope:null});k.gable(k.p,1,3.6,1.4,0x6d7d86,.5);k.door(3,0,0,{w:2})}
// 면학관: 분홍과 살구색 2층, 녹색 간판이 붙은 세모지붕 현관, 완만한 기와지붕
designs[36]=k=>{
 k.mass(k.p,0,7.2,{all:[[3.4,'peach/pair/3.5'],[4.2,'pink/blank'],[7.2,'sand/pair/3.4']]},{cope:null,eave:.9,eaveColor:0xcdb79c});k.gable(k.p,0,7.2,2.2,0x7d6f63,.9);k.mass(k.rect(2,-2.4,2.4,1.8,-1),0,7.2,{all:'sand/blank',0:[[3.2,'sand/blank'],[7.2,'sand/wide/3.4']]},{cope:null});k.pediment(2,-3.2,3.2,7.2,1.7,3.6,.7,0x8a6b52)
 k.box(2,0,2,3,4.6,.8,.24,0x2f6b47);k.sign(2,0,2.16,3.4,'면 학 관',.75,'#ffffff');k.door(2,0,1.8,{w:2.6,canopy:0,known:true,path:4});for(const s of [-9,-5,5,9])k.box(2,s,.7,0,.08,1,.08,0x3f8a5b)
}
designs[37]=k=>{k.mass(k.p,0,4.2,'slate/slot/4.2',{cope:0x5c6266,round:false});for(let j=0;j<k.p.length;j++)bands(k,j,-E(k,j),E(k,j),.6,3.9,.55,.16,0x7c838a,.12);k.hip(k.p,4.2,1.6,0x55606a,.3,1);k.door(0,0,0,{w:2.4,canopy:1.6})}
// 미래창직관: 기둥 위로 떠오른 크림색 타원 매스, 세로 루버 천장, 흰 석재 곡면 벽과 넓은 계단
designs[38]=k=>{
 const e=k.edge(5),c=e.at(e.L/2,-10),V=E(k,0);k.mass(k.pick(0,1,2,3,11,12),0,19.6,{all:'terra/wide/3.9',1:'orange/bays/3.9'},{cope:CREAM})
 k.drum(c,14.5,13.5,6.4,17.5,'sand/ribbon/4',{sides:56,cope:0xdccdb0,soffit:0x4f5458});k.drum(c,14.7,13.7,6,6.7,'sand/blank',{sides:56,cope:null,soffit:0x4f5458});k.drum([c[0]+4,c[1]+2],8,6.4,0,6.2,'wtile/blank',{sides:36,cope:null})
 for(let i=0;i<34;i++){const x=-13.6+i*.82,q=13.2*Math.sqrt(Math.max(0,1-(x/14.2)**2));k.part(c[0]+x,c[1],5.75,.12,.4,q*2,0x8d9296)}
 for(let i=0;i<9;i++){const a=2.1+i*.42,x=c[0]+Math.cos(a)*12.6,z=c[1]+Math.sin(a)*11.6;k.part(x,z,0,.95,6.3,.95,0xdfe0dc,0,pole);k.posts=(k.posts||[]).concat([[x,z,.8]])}
 k.open(Array.from({length:20},(_,i)=>[c[0]+Math.cos(i/20*6.283)*14.4,c[1]+Math.sin(i/20*6.283)*13.4]));k.door(12,-E(k,12)+7,0,{w:5,h:3.2,canopy:0,known:true,path:7,steps:true});k.door(1,0,0,{main:false})
}
// 반도체융합연구동: 회색 판, 앞으로 내민 파란 유리 상자
designs[39]=k=>{
 const N=E(k,2),V=E(k,1);k.mass(k.p,0,13.5,{all:'ltile/pair/4.4',0:'ltile/ribbon/4.4'},{cope:0xc9cfd1});k.mass(k.rect(2,-N-1.5,N-7,3.4,-10),4.6,14.6,{all:'azure/cw/3.3',1:'metal/blank',3:'metal/blank'},{cope:0xb9c4c9,soffit:0xd5d8d6});k.columns(2,[-N,(N-7-N)/2,N-8.4],2.4,0,4.6,.6,0xc9cfd1);k.open(k.rect(2,-N-1.5,N-7,3.4,.1));k.mass(k.rect(2,-N+4,0,-6,-14),14.6,18,'metal/blank');k.door(2,-4,.1,{w:5,h:3,canopy:0,known:true,path:7});k.sign(2,-4,3.55,13,'반도체융합연구동',1.5,'#ffffff')
}
// 백호관: 어두운 벽돌, 모서리의 둥근 벽돌탑과 그 아래 청록 유리 띠
designs[40]=k=>{
 k.mass(k.p,0,16,{all:'plum/pair/3.8',8:'plum/blank'},{cope:0xb9aca0});const c=k.edge(6).at(E(k,6)-1,-3.5);k.drum(c,6.5,6.5,4.4,18.6,'terra/blank',{sides:40,cope:0xb58a70});k.drum(c,7.3,7.3,2.7,4.8,'aquaw/blank',{sides:40,cope:null});k.drum(c,6.7,6.7,0,2.8,'teal/cw/2.8',{sides:40,cope:null})
 k.sign(6,E(k,6)-3,4.2,3.6,'215',1.1,'#4d6660');k.box(6,-4,1.6,3,12,.4,3.4,0x7d9a90);k.door(6,-2,0,{w:6,h:2.8,canopy:0,known:true,path:7});k.door(3,0,0,{main:false})
}
// 법과대학: 노란 4층, 창이 이어진 띠
designs[41]=k=>{k.mass(k.p,0,16,{all:'sand/ribbon/3.9',0:'sand/blank',2:'sand/blank'},{cope:0xead9ae});for(const j of [1,5,3])bands(k,j,-E(k,j),E(k,j),4,16,3.9,.26,0xead9ae,.5);const c=k.edge(3).at(E(k,3)-1,-5);k.drum(c,6.5,6.5,0,17,'sand/ribbon/3.9',{sides:32,cope:0xead9ae});k.porch(5,0,0,{w:12,d:5,h:3.4,color:0xead9ae,n:4,text:'법과대학'});k.door(5,0,0,{w:5,canopy:0,path:7});k.door(1,0,0,{main:false})}
// 법학전문대학원: 분홍빛 화강석 8층, 파란 유리 틈, 앞으로 나온 흰 곡면 3층과 옥상 화단
designs[42]=k=>{
 const N=E(k,5);k.mass(k.p,0,23,{all:'terra/pair/3.8',5:'terra/sparse/3.8'},{cope:0x9b7a6d});strip(k,5,N-6,N-.4,0,27,'smoke/cw/3.8',.8);const t=k.rect(5,-N+1,N-9,-1.5,-15);k.mass(t,23,36,{all:'gray/pair/3.8'},{cope:0xb9bcbd});{const [u,v]=k.edge(0,t).at(E(k,0,t),0);k.drum([u,v],4.2,4.2,23,37.5,'azure/cw/3.8',{sides:28,cope:0xb9bcbd})};const c=k.edge(3).at(-2,1.4);k.drum(c,8.4,6.8,4.2,14.4,'wtile/ribbon/3.4',{sides:44,cope:0xdfe2e0,soffit:0xd5d8d6})
 for(let i=0;i<9;i++){const a=i/9*6.283;k.part(c[0]+Math.cos(a)*7,c[1]+Math.sin(a)*5.4,0,.6,4.3,.6,WHITE,0,pole)}for(let i=0;i<13;i++){const a=i/13*6.283;k.part(c[0]+Math.cos(a)*7,c[1]+Math.sin(a)*5.4,14.9,2,1.4,2,0x4f7340,a,ball)}
 k.open(Array.from({length:16},(_,i)=>[c[0]+Math.cos(i/16*6.283)*8.6,c[1]+Math.sin(i/16*6.283)*7]));k.door(5,N-3.2,.9,{w:4.4,h:3,canopy:2.4,known:true,path:8});k.door(1,0,0,{main:false})
}
// 보람관: 주황 벽돌과 흰 판이 갈라 쓰는 9층 생활관, 유리 연결부
designs[43]=k=>{
 const h=30;k.mass(k.p,0,h,{all:[[4.2,'wtile/pair/4.2'],[h,'orange/dorm/3.1']],14:[[4.2,'wtile/pair/4.2'],[h,'wtile/dorm/3.1']],13:[[4.2,'wtile/wide/4.2'],[h,'wtile/dorm/3.1']]},{cope:0xd8cfc2});for(const j of [13]){const L=E(k,j);strip(k,j,-L,-L+7,4.2,h,'orange/blank',.1);strip(k,j,L*.2,L*.85,16.6,h,'orange/dorm/3.1',.1)}
 k.mass(k.rect(3,-9,9,5,-.3),3.4,8,'aqua/cw/3.6',{cope:0xc9d6d4});k.door(3,0,.1,{w:5,h:3,canopy:0,path:7});k.door(12,0,0,{w:4,canopy:2.4,main:false});k.sign(13,-E(k,13)+3.5,.25,26,'보람관',1.8,'#f3ece1')
}
// 복지관: 짙은 벽돌 3층, 동쪽 끝 비스듬히 잘린 벽돌 원통, 유리 난간 테라스
designs[44]=k=>{
 const N=E(k,9);k.mass(k.p,0,11.4,{all:'plum/wide/3.8',9:'plum/ribbon/3.8',7:'plum/ribbon/3.8'},{cope:0x8f7b70});const c=k.edge(8).at(0,-5);k.drum(c,8,8,0,16.5,'plum/blank',{sides:44,cope:0x77564c});strip(k,8,-2.4,2.4,0,15,'teal/cw/3.7',3.4)
 k.mass(k.rect(9,-N+5,N-7,-4,-16),11.4,15,{all:'wtile/ribbon/3.6'},{cope:0xd5d8d6});for(let i=0;i<15;i++)k.box(9,-N+4+i*(N*2-14)/14,-.4,11.4,.08,1.1,.08,0xcfd4d5);k.box(9,-1,2,3.4,14,.5,4.2,0x4d4744);k.columns(9,[-7,5],3.6,0,3.4,.5,0x4d4744,false)
 k.door(9,-1,.1,{w:7,h:3,canopy:0,known:true,path:9});k.mass(k.rect(9,N-9,N-3,2.6,.1),0,3,'teal/cw/3',{cope:0x4fa08f});k.door(1,0,0,{main:false,w:5,canopy:3});k.sign(8,0,3.8,13.4,'복지관',1.4,'#efe4d8')
}
designs[45]=k=>{k.mass(k.p,0,12.4,{all:'gray/wide/4',4:'gray/sparse/4'},{cope:0xb9bcb9});k.frame(4,-4,4,5,5.4,.4,.5,.4,0xa23c36);k.frame(4,-3,1,5.4,2.4,.25,.5,.5,0xa23c36);k.box(4,0,1.6,3.2,9,.5,3.4,0xc9ccc9);k.door(4,0,0,{w:5,canopy:0,path:7});k.door(1,0,0,{main:false})}
// 본관: 석재 기둥과 짙은 유리, 넓은 돌계단 위 여섯 기둥과 큰 박공, 교표
designs[46]=k=>{
 const W=E(k,7),h=15,f=Math.min(2.85,Math.max(.6,level(...k.edge(7).at(0,7))-k.y0+2.85));k.mass(k.pull(7,7),0,h,{all:'smoke/cw/3.9'},{cope:null,eave:.9,eaveColor:0x6d8a7d,thick:.4});const q=k.pull(7,7);for(let j=0;j<q.length;j++){const L=E(k,j,q);if(L<2)continue;const n=Math.max(1,Math.round(L*2/3.6));for(let i=0;i<=n;i++)k.box(j,-L+.4+(L*2-.8)*i/n,.2,0,.85,h-.3,.8,STONE,cube,q);k.box(j,0,.2,h-1.5,L*2,1.4,.8,STONE,cube,q);k.box(j,0,.2,-1,L*2,1.9,.9,0xb9ad95,cube,q)}
 k.deck(k.rect(7,-W,W,.2,-7),f,0xc9bfa9);for(const s of [-1,-.6,-.2,.2,.6,1])k.box(7,s*(W-.8),-.9,f,1.5,12.45-f,1.5,STONE);for(const s of [-1,1])k.box(7,s*(W-.4),-4,11.2,.9,1.2,6.4,STONE)
 k.mass(k.rect(7,-W-.3,W+.3,.3,-8.4),12.2,14.9,'travertine/blank',{cope:null,soffit:0xc3b9a3});k.pediment(7,-W-1,W+1,14.9,3.6,9.4,-3.8,0xcabd9f);k.box(7,0,1,15.6,1.5,1.5,.12,0x9d927c,pole);k.box(7,0,-3.8,18.4,.5,.9,.5,0x6d6455,pole)
 k.stairs(7,-W+.6,W-.6,.2,19,0xd0c8b6,.36);for(const s of [-W-.6,W+.6]){k.box(7,s,3.2,f-4.5,1.2,4.6,6.6,STONE);k.box(7,s,5.4,f,1.7,.35,1.7,0xb9ad95);const [u,v]=k.edge(7).at(s,5.4);k.part(u,f+.35,v,1.2,.5,1.2,0x8b7a66,0,pole);k.part(u,f+1.15,v,.62,.55,.62,0x4f6f3c,0,ball)}
 k.open(k.rect(7,-W,W,.4,-6.6));for(const s of [-5.6,0,5.6])k.door(7,s,-6.9,{w:3.4,h:2.9,y:f,canopy:0,known:true,main:s===0,path:0});k.door(2,0,0,{main:false,canopy:2.4});k.door(16,0,0,{main:false})
}
// 봉사관·진리관: 주황 벽돌 생활관, 청록 유리 계단실, 흰 발코니 모서리, 짙은 모임지붕
const dorm=(k,h,bay,name,num)=>{k.mass(k.p,0,h,{all:'orange/dorm/3.2'},{cope:null,eave:.8,eaveColor:0x6a4d42,thick:.45});k.hip(k.p,h,2,0x5a4038,.72,.9);const L=E(k,bay);strip(k,bay,-L*.25,L*.1,0,h,'aqua/cw/3.2',.5);if(num)k.sign(bay,L-2.4,.3,h-1.6,num,1.3,'#f1e8dc');k.porch(bay,-L*.07,0,{w:7,d:3.6,h:3,color:WHITE,round:true,text:name})}
designs[47]=k=>{dorm(k,19.6,7,'봉사관','502');const L=E(k,0);for(let f=1;f<6;f++)for(const j of [0]){k.box(j,-L+1.6,.7,f*3.2,3.4,1,1.5,WHITE)}k.columns(0,[-L+.4,-L+3],1.2,0,19,.4,WHITE);k.door(7,-E(k,7)*.07,.5,{w:3.2,canopy:0,known:true,path:5})}
designs[73]=k=>{dorm(k,17.4,0,'진리관');const L=E(k,1);k.columns(1,[-L+.6,0,L-.6],-.6,0,3.2,.7,0xb9795c,false);k.door(0,-E(k,0)*.07,.5,{w:3.2,canopy:0,known:true,path:5})}
designs[48]=k=>{
 const j=2,W=E(k,j)
 k.mass(k.p,0,7.8,{all:'brick/pair/3.8',2:'brick/blank'},{cope:0xcac7bf})
 k.mass(k.rect(j,.42,W,.12,-12),0,10.92,'brick/blank',{cope:0xd7d7d1})
 for(const [s,y] of [[1.27,1.1],[3.82,1.1],[1.27,4.58],[3.82,4.58],[3.82,8]]){
 k.box(j,s,.21,y,1.54,1.87,.18,WHITE)
 k.box(j,s,.32,y+.07,1.35,1.66,.09,0x515e65,glassBox)
 k.box(j,s,.39,y,.059,1.78,.07,WHITE)
 k.box(j,s,.39,y+1.3,1.4,.068,.07,WHITE)
 k.box(j,s,.36,y-.04,1.63,.13,.44,WHITE)
 if(y<2)k.fins(j,s-.68,s+.68,13,y,1.8,.026,.05,.44,0xa4a49d)
 }
 k.box(j,-4.21,1.05,3.32,5.71,.22,2.32,WHITE)
 k.box(j,-4.21,1.77,3.6,5.87,.84,.48,0xa1433e)
 k.sign(j,-4.21,2.04,4,'사과연구센터',.38,'#f8f1de')
 k.sign(j,6.46,.23,9.4,'사과연구센터',.41,'#fffefa',k.p,3.31)
 k.door(j,-4.21,0,{w:3.32,h:2.75,canopy:0,path:4})
}
// 사회과학대학: 밝은 콘크리트 5층, 옥상 가까이 파란 유리
designs[49]=k=>{k.mass(k.p,0,20.5,{all:'cream/wide/4',5:'plum/sparse/4',9:'plum/sparse/4',3:'plum/sparse/4',7:'plum/sparse/4'},{cope:0x6a524c});for(const j of [2,6,0,4,8])piers(k,j,6.4,1.5,.6,20.8,0x5f4a45);strip(k,6,8,22,0,22,'teal/cw/4',.7);k.box(6,15,5.8,3.6,14.4,.9,.2,0x9b4743);k.porch(6,15,.6,{w:14,d:5,h:3.6,color:0xae8872,n:4});k.door(6,15,.7,{w:7,h:3,canopy:0,path:9});k.door(2,0,0,{main:false,w:4.4,canopy:2.6});
 k.box(6,15,5.96,3.55,14.34,1.29,.33,0x974442)
 k.sign(6,15,6.15,4.39,'사 회 과 학 대 학',.61,'#f8ede0',k.p,6.65)
 k.sign(6,15,6.15,3.91,'College of Social Sciences',.32,'#fbf0df',k.p,5.54)
 for(let z=1;z<5.55;z+=.5)k.box(6,15,z,3.52,13.94,.08,.04,0x917557)
;
 for(let y=3.6;y<20;y+=4)k.box(2,0,.28,y,E(k,2)*2,.48,.62,0xc8ae94)
}
// 생물학관: 짙은 벽돌 4층, 가운데 6층 탑, 아치 달린 벽돌 현관과 부채꼴 돌계단
designs[50]=k=>{
 const N=E(k,3);k.mass(k.p,0,15.2,{all:'brick/wide/3.7',0:'brick/blank',2:'brick/blank'},{cope:0x8f7b70});k.mass(k.rect(3,2,10,2,-6),0,21.5,{all:'brick/blank',0:'brick/pair/3.7'},{cope:0x8f7b70});pipes(k,3,[-22,-8,18,30],15,0xd9dbd8)
 k.arcade(3,0,12,1,4.3,5,4.6,0x7f4d40,{pier:1.3,flat:.4,head:.9});k.box(3,6,4.6,4.3,13,.35,5.6,0xc9bfb2);k.door(3,6,2,{w:5,h:2.9,canopy:0,known:true,path:0});for(let i=0;i<6;i++)k.box(3,6,7.4+i*.42,-.8,17-i*.2+i*1.2,.8+.15*(5-i),.5,i%2?0xb3aea3:0xbdb8ad);k.stairs(3,-2,14,7.2,6,0xb8b3a7,.4);k.sign(3,-N+4,.2,14,'217',1.3,'#eadfd4');k.door(1,0,0,{main:false})
}
designs[51]=k=>{k.mass(k.p,0,19.6,{all:'brick/pair/3.8',6:'brick/bays/3.8'},{cope:0xd1b8aa});for(const j of [0,3,5]){const L=E(k,j);strip(k,j,-L*.3,L*.1,3.9,19.6,'azure/cw/3.8',.4)}k.porch(3,0,0,{w:11,d:5,h:3.5,color:WHITE,n:4,text:'생활과학대학'});k.door(3,0,0,{w:5,canopy:0,path:7});k.door(1,0,0,{main:false,canopy:0,y:.45});k.box(1,0,1.27,3.54,5,.82,2.64,WHITE);k.deck(k.rect(1,-2.5,2.5,1.2,-.1),.45);k.stairs(1,-2.5,2.5,1.2,3)}
designs[52]=k=>{k.mass(k.p,0,23.4,{all:[[3.9,'wtile/wide/3.9'],[23.4,'brick/ribbon/3.9']],6:'brick/blank',0:'brick/sparse/3.9'},{cope:0xcfc4b8});for(const j of [1,7,3])for(let f=1;f<6;f++)k.box(j,0,.08,f*3.9+.05,E(k,j)*2,.7,.22,0x96503f);k.crown(k.rect(7,-12,4,-3,-12),23.4,3,.3,0x4f6a62,6);k.porch(1,0,0,{w:10,d:4.5,h:3.4,color:0xdadbd6,text:'수의과대학'});k.door(1,0,0,{w:4.6,canopy:0,path:6});k.door(7,0,0,{main:false});k.sign(7,-E(k,7)+3,.3,22,'433',1.3,'#efe6dc');
 const w=E(k,3),step=w*2/7
 for(let i=0;i<7;i++){
 const s=-w+step*(i+.5)
 k.box(3,s,.26,2.67,step-.57,2.27,.26,0xe7e2dc)
 k.fins(3,s-step*.39,s+step*.39,14,.77,1.9,.035,.06,.29,0x9b9790)
 for(let y=2.77;y<22;y+=3.9)k.box(3,s,.28,y,step-.29,.13,.65,0xd4c1a6)
 }
 for(const [i,t] of [...'수의과대학'].entries())k.sign(1,-E(k,1)+2,.21,17-i*1.35,t,1.1,'#f5e7d5')
}
// 부속동물병원: 주황 벽돌 2층, 비스듬히 솟은 벽과 흰 격자 현관
designs[53]=k=>{
 const L=E(k,17);k.mass(k.p,0,8.4,{all:'orange/wide/4'},{cope:0xd7c3b2});k.mass(k.rect(17,-L+.2,L*.35,2.2,-5),0,[8.6,12,12,8.6],'orange/blank',{roof:0xb0a49a});k.box(17,-1,3.6,0,8.4,4.8,3,0xd9d5ca);k.box(17,-1,5.12,.2,5.6,3.4,.1,0x2e3436,glassBox);bands(k,17,-5.2,3.2,1.2,4.8,1.2,5.25,0xc7c2b6,.05);k.door(17,-1,5.1,{w:4.6,h:2.9,canopy:0,known:true,path:7,steps:true})
 k.sign(17,-L*.45,2.4,8.6,'Veterinary Medical Teaching Hospital',1.8,'#f0e2c8');for(let y=1;y<8;y+=1.4)k.box(17,L*.35,2.3,y,.9,.5,.2,0xe9e2d5);k.door(0,0,0,{main:false})
}
designs[54]=k=>{k.mass(k.p,0,8.6,{all:'cream/wide/4.1',6:'sand/pair/4.1'},{cope:0xe9ddc0});for(let i=0;i<6;i++)k.box(2,(i/5-.5)*E(k,2)*1.7,.1,.4,1.2,1.2,.16,[0xd9563f,0xe8b03a,0x5a9e5c,0x3f82b8,0xc977a0,0xe07f3c][i]);k.porch(2,0,0,{w:6,d:3,h:2.8,color:0xe8b03a,posts:0xd9563f,round:true});k.door(2,0,0,{w:3,canopy:0,path:4})}
// 어학교육원: 연분홍 화강석, 파란 띠창과 얇은 처마, 왼쪽의 창 없는 낮은 강당
designs[55]=k=>{
 const W=E(k,0);k.mass(k.rect(0,-W+17,W,0,-E(k,1)*2),0,21,{all:'pink/ribbon/3.9',0:[[4.4,'granite/wide/4.4'],[21,'skyw/cwband/4.1']],1:'granite/ribbon/4',3:'granite/pair/4'},{cope:0xcfc3bb});k.mass(k.rect(0,-W,-W+17.2,1.6,-E(k,1)*2),0,8,'granite/blank',{cope:0xc9bdb4});k.mass(k.rect(0,-W+13,-W+21,1,-10),0,24,'granite/blank',{cope:0xcfc3bb})
 const r=k.rect(0,-W+20,W+1.6,3.2,-E(k,1)*2);k.mass(r,22.4,22.9,'paint/blank',{cope:null,soffit:0xe4e5e2});piers(k,0,60,.8,.6,22.4,0xd8d2ca);k.columns(0,[-W+23,-W+31,-W+39,-W+47].filter(s=>s<W-1),2.2,0,22.4,.5,0xdcdedb,false)
 k.box(0,-W+18.6,3,3.4,14,.9,5.6,0xd8cfc6);k.columns(0,[-W+12.4,-W+24.8],5.2,0,3.4,.6,0xcfc3bb,false);k.door(0,-W+18.6,1,{w:5.4,h:3,canopy:0,known:true,path:8});k.door(0,W-12,0,{w:5,canopy:2.4,main:false});k.sign(0,-W+18.6,5.9,3.85,'외국어교육관',1,'#7b3f45')
}
designs[56]=k=>{k.mass(k.p,0,3.8,'wtile/pair/3.8');k.door(3,0,0,{w:2.4,canopy:1.4})}
designs[57]=k=>{
 k.mass(k.p,0,3.68,{all:'russet/hall/3.65',1:'russet/blank'},{cope:null,eave:1.18,eaveColor:0xe0e3de,thick:.48})
 const L=k.edge(1).L/2
 for(const s of [-L+3,4]){
  k.box(1,s,.06,0,3.3,2.88,.14,0x9aa5a9)
  for(let i=0;i<21;i++)k.box(1,s,.15,.12+i*.13,3.26,.035,.07,0xd0d4d3)
 }
 for(const s of [-8,-4,8,11.6,15.2]){
  k.box(1,s,.05,1.65,2.12,1.24,.12,0x293a3a,glassBox)
  k.fins(1,s-.97,s+.97,11,1.64,1.26,.03,.04,.14,0x343637)
 }
 k.fins(1,-L+.7,L-.7,9,3,.33, .22,1.19,.57,0xbfc4c0)
 k.door(1,.35,0,{w:1.25,h:2.7,canopy:0,known:true,path:2.4})
 k.sign(1,-2,.13,1.5,'105',.49)
}
// 예술대학: 붉은 벽돌 3층에 흰 띠, 가운데 날개
designs[58]=k=>{k.mass(k.p,0,13,{all:[[8.4,'white/ribbon/4.1'],[13,'brick/pair/4.3']],9:'brick/blank',3:'brick/blank',6:'brick/blank'},{cope:0xcfc4b8});for(const j of [4,5,2,7])bands(k,j,-E(k,j),E(k,j),8.5,8.5,1,.5,WHITE,.6);k.porch(5,-E(k,5)+9,0,{w:13,d:5,h:3.5,color:0xe0ddd3,n:4,text:'예술대학'});k.door(5,-E(k,5)+9,0,{w:6,canopy:0,path:8});k.door(8,0,0,{main:false})}
designs[59]=k=>{k.mass(k.p,0,15.4,{all:'terra/pair/3.8',1:'terra/pair/3.8',2:'terra/blank'},{cope:0xd1b8aa});for(const j of [1,3])bands(k,j,-E(k,j),E(k,j),4,15.2,3.8,.18,0xc9a998,.22);k.mass(k.rect(1,-E(k,1),-E(k,1)+7,2.4,-1),0,17,{all:'terra/blank',0:'terra/slit/3.8'},{cope:0xd1b8aa});k.porch(3,0,0,{w:9,d:4,h:3.4,color:0xd8d3ca,text:'우당교육관'});k.door(3,0,0,{w:4.4,canopy:0,path:6});k.door(1,8,0,{main:false})}
// 융합교육정보관(301): 테라코타 저층부 위에 흰 격자 7층, 북서쪽 유리 틈
designs[60]=k=>{
 const W=E(k,2),V=E(k,3);k.mass(k.p,0,9.2,{all:'orange/blank',2:[[4.4,'copper/wide/4.4'],[9.2,'smoke/fins/4.6']],3:'orange/blank',4:'orange/ribbon/4.5'},{cope:0xd9b9a2});const t=k.rect(2,-W+1,W-2,-4,-26);k.mass(t,9.2,36,{all:'wtile/wide/3.8',1:'orange/blank'},{cope:WHITE})
 for(const j of [0,2]){const L=E(k,j,t),n=Math.round(L*2/3.4);for(let i=0;i<=n;i++)k.box(j,-L+.3+(L*2-.6)*i/n,.25,9.2,i%2?.35:.9,26.8,.6,i%2?0xc5ccd0:WHITE,cube,t);strip(k,j,-L+22,-L+27,9.2,37.4,'azure/cw/3.8',.8,t)}
 for(let i=0;i<20;i++)k.box(2,-W+3+i*(W*2-24)/19,.4,4.8,.3,4,.9,WHITE);k.columns(3,[-V+1.2,-V+7],.2,0,4.2,.8,0x6d3f33,false);k.box(3,-V+9,1.2,3.6,16,.5,2.8,0x4a4f52);k.sign(3,-V+9,2.7,3.9,'융합교육정보관',1,'#7fc0ea');k.door(3,-V+9,0,{w:7,h:3.1,canopy:0,known:true,path:10});k.door(4,0,0,{w:4,canopy:2.4,main:false});k.sign(2,W-6,.3,7.6,'301',1.7,'#f1e6da')
}
// 인문대학: 2025년 공사 가림막 속. 옛 4층 모습으로 추정
designs[61]=k=>{const W=E(k,1);k.mass(k.p,0,16,{all:'cream/wide/3.9',0:'cream/blank',2:'cream/blank'},{cope:CREAM});for(const j of [1,3])piers(k,j,6.2,.7,.7,16.4,0xd9d1bf);k.porch(1,0,0,{w:14,d:5,h:3.7,color:0xd9d1bf,n:4,text:'인문대학'});k.door(1,0,0,{w:6,h:3,canopy:0,path:8,steps:true});k.door(3,0,0,{main:false})}
// 인문한국진흥관: 흰 세로 루버와 금색 판, 왼쪽은 기둥 위, 큰 문틀 모양 유리 현관
designs[62]=k=>{
 const W=E(k,1);k.mass(k.pull(1,6),0,4.6,{all:'granite/wide/4.4'},{cope:null});k.mass(k.p,4.6,25,{all:'granite/pair/4',1:'skyw/bays/4'},{cope:0xd9dad5,soffit:0xd9dad5});const n=Math.round(W*2/1.7);for(let i=0;i<=n;i++){const s=-W+.2+(W*2-.4)*i/n;if(s>W*.32&&s<W*.86)continue;k.box(1,s,.45,4.6,.28,20.4,1,0xd8d9d6);if(i%2)k.box(1,s+.85,.12,8.8,1.2,3.8,.24,i<n*.35?0xd9dcdb:0xb9945c)}
 for(const y of [8.6,12.6,16.6,20.6])k.box(1,0,.3,y,W*2,.24,.7,0xe2e3df);k.mass(k.rect(1,-W*.42,-W*.42+4,2.2,.1),16,25.6,{all:'dark/blank',0:'smoke/cw/4'},{cope:0x33383b})
 const a=W*.32,b=W*.88;strip(k,1,a+1.2,b-1.2,0,20.5,'azure/cw/3.7',-.2);k.mass(k.rect(1,a,b,4,0),20.4,22.6,'wtile/blank',{cope:WHITE,soffit:0xe4e5e2});for(const s of [a+.6,b-.6])k.box(1,s,2,9.4,1.2,11.2,4,0xdfe1de);k.mass(k.rect(1,a,b,4,0),9,10,'wtile/blank',{cope:null,soffit:0xe4e5e2})
 k.columns(1,[-W+2,-W*.7,-W*.42,-W*.14,W*.12],-1,0,4.7,.8,0xd3d5d0);k.open(k.rect(1,-W,W*.3,.4,-5.6),k.rect(1,a,b,4,-5.6));k.box(1,-W*.05,-5.6,2.4,W*.7,1.3,.2,0x2f6fb5);k.box(1,(a+b)/2,-2.9,3.2,b-a,1.4,6,0xdfe1de);k.door(1,(a+b)/2-2,-5.9,{w:8,h:3.1,canopy:0,known:true,path:10});k.mass(k.rect(1,(a+b)/2-10,(a+b)/2+8,-8,-22),25,29,'metal/blank');k.door(10,0,0,{main:false})
}
// 자연과학대학(209): 노란 벽을 나눈 흰 세로 기둥 4층, 동쪽 끝 유리 계단실, 차를 대는 현관
designs[63]=k=>{
 const W=E(k,1);k.mass(k.p,0,16.4,{all:'cyellow/blank',0:'white/blank',1:'sand/ribbon/4',5:'sand/ribbon/4'},{cope:null});for(const j of [1,5]){const L=E(k,j);for(let f=0;f<4;f++)k.box(j,0,.1,f*4+(f?-.1:0),L*2,f?1.3:.9,.3,0xe0c022);piers(k,j,4.4,.42,1,16.6,0xe9e6da)}
 for(const j of [0,1,2,4,5])k.box(j,0,.3,16,E(k,j)*2+.8,1.3,1.6,0xe3dcc6);k.mass(k.rect(4,-E(k,4),E(k,4),3.6,-.2),0,18.2,'azure/cw/4',{cope:0xc8d2d6});k.porch(1,-W+13,0,{w:15,d:9,h:3.7,t:.8,color:0xe3dcc6,n:3,post:.6});k.door(1,-W+13,0,{w:6,h:3,canopy:0,known:true,path:9});k.door(5,0,0,{main:false});k.sign(1,W-3,1.2,16.6,'209',1.3,'#7e8a5a')
}
designs[64]=k=>{k.mass(k.p,0,12.6,{all:'wtile/ribbon/4',0:'wtile/pair/4'},{cope:WHITE});k.porch(0,0,0,{w:7,d:3.4,h:3.2,color:0x337f79,text:'정보센터'});k.door(0,0,0,{w:3.6,canopy:0,path:5})}
// 정보화본부(110): 붉은 벽돌에 좁은 창이 촘촘한 4층, 회색 석재 아치 현관, 오른쪽 벽돌 아치 날개
designs[65]=k=>{
 const W=E(k,1),V=E(k,0),m=k.pick(0,1,2,5).slice();k.mass(k.pick(0,1,2,5),0,18,{all:[[4.4,'wtile/bays/4.4'],[5.4,'granite/blank'],[18,'brick/bays/4']],0:'brick/blank',2:'brick/blank'},{cope:0x9c6a58})
 for(const j of [1,3]){const n=Math.round(E(k,j,m)*2/3.1);for(let f=0;f<2;f++)for(let i=0;i<n;i++)k.box(j,-E(k,j,m)+(i+.5)*E(k,j,m)*2/n,.05,9.7+f*4,2,.75,.18,0xdcd5c6,cube,m);piers(k,j,3.1,.4,.5,4.6,0xc4c3bb,0,m)}
 k.mass(k.pick(2,3,4,5),0,7.6,'brick/blank',{cope:0x9c6a58});const L=E(k,2);k.arcade(2,-L+.5,L-.5,3,6.4,.5,.3,0x8f5646,{pier:1.4,flat:.8,head:1.2})
 k.arcade(1,W-26,W-4,3,5.2,1.1,5.6,0xa9abad,{pier:1.5,flat:.35,head:1.1});k.box(1,W-15,2.9,4.6,22,.7,5.8,0xb2b4b5);for(const s of [W-25.4,W-4.6])k.box(1,s,2.8,0,1.1,4.7,5.4,0xa9abad);k.box(1,W-15,3,-.3,22,.42,6.4,0xbdbbb3);k.open(k.rect(1,W-26,W-4,6,.2));k.door(1,W-15,.1,{w:8,h:3.1,canopy:0,known:true,path:9});k.door(5,0,0,{main:false,w:4,canopy:2.4});k.sign(1,-W+5,.25,16.8,'110 정보화본부',1.6,'#f0e4d8')
}
// 제1과학관: 아래가 넓은 흰 세로 기둥, 가운데 한 아치로 선 콘크리트 현관과 반달 계단, 경사로
designs[66]=k=>{
 const W=E(k,3);k.mass(k.p,0,16.8,{all:'cream/wide/4.1',0:'cream/blank',4:'cream/blank'},{cope:0xe2dccd});for(const j of [3,9,8,6]){const L=E(k,j),n=Math.round(L*2/4.5);for(let i=0;i<=n;i++){const s=-L+.5+(L*2-1)*i/n;k.box(j,s,.45,0,.7,17.2,1.1,0xe6e0d2);k.box(j,s,.9,0,.8,5.6,1,0xe0dacb);k.box(j,s,.7,5.6,.74,4.4,.9,0xe3ddcf)}}
 k.arcade(3,-6.4,6.4,1,4.1,.7,3.6,0xb4ad9e,{pier:1.1,flat:.42,head:.5});k.mass(k.rect(3,-8.6,8.6,4.6,-.2),4,4.6,'conc/blank',{cope:null,soffit:0xc3bdaf});k.mass(k.rect(3,-8.3,8.3,4.3,.2),4.6,4.95,'conc/blank',{cope:null});k.box(3,0,.4,0,13,4.1,.7,0x8f7f70)
 for(let i=0;i<5;i++){const c=k.edge(3).at(0,3.4);k.drum(c,10.5-i*.42,4.4-i*.42,-.4,.15*(i+1),'conc/blank',{sides:48,cope:null,roof:i%2?0xb3aea1:0xbcb7aa})}k.mass(k.rect(3,-7.4,7.4,4.2,.1),-.3,.75,'conc/blank',{cope:null,roof:0xbcb7aa});k.ramp(3,18,8,1.6,.75,1.6)
 k.door(3,-2.4,.8,{w:3.4,h:2.8,canopy:0,known:true,path:8,y:.75});k.door(3,2.4,.8,{w:3.4,h:2.8,canopy:0,main:false,y:.75});k.door(9,0,0,{main:false})
}
designs[67]=k=>{k.mass(k.p,0,11.4,{all:'white/hall/5.4',1:[[7.6,'white/ribbon/3.8'],[11.4,'pink/ribbon/3.8']]},{cope:0xd6d4cb});for(const j of [0,2,3])piers(k,j,6.4,.7,.9,11.8,0xe0ddd3);k.mass(k.pull(0,5,k.pull(2,5)),11.4,[13.5,13.5,13.5,13.5],'metal/blank',{roof:0x9fb0b6});k.porch(2,0,0,{w:16,d:5,h:3.6,color:0xe0ddd3,n:4,text:'제1체육관'});k.door(2,0,0,{w:8,h:3,canopy:0,path:9});k.door(1,0,0,{w:6,canopy:0,path:8,known:true});
 const L=k.edge(1).L/2
 k.fins(1,-L+.6,L-.6,12,0,11.4,.44,.38,.12,0xe3dfd2)
 k.box(1,0,.25,10.37,2*L,1.17,.76,0xb7978b)
 for(const s of [-L+1,-L*.45,L*.45,L-1])k.box(1,s,.41,0,2.2,11.4,.9,0x494344)
 k.box(1,0,2.4,5.6,14,.67,4.8,0xdedaca)
 for(const s of [-6.5,6.5])k.mass(k.rect(1,s-.65,s+.65,4.8,-.2),0,6.5,'rock/blank',{cope:null})
;
 k.enter(1,0,0,{known:true,path:8})
 for(const c of [-3.08,3.08])for(let i=0;i<12;i++){
  const arc=t=>[c+3.01*Math.cos(t*Math.PI/12),3.21+2.44*Math.sin(t*Math.PI/12)]
  k.brace(1,...arc(i),...arc(i+1),4.66,.34,0xe2dccc)
 }
 for(let i=0;i<=10;i++){
  const a=i*Math.PI/18
  k.box(1,-14,5.4-1.65*Math.cos(a),1.14+1.65*Math.sin(a),10.4,.29,.29,0x48887c,glassBox)
 }
 k.columns(1,[-19,-14,-9],3.8,0,1.39,.1,0x828787)
}
// 제2과학관: 흰 격자 4층, 얇고 긴 현관 지붕, 양옆 노란 표지
designs[68]=k=>{
 const W=E(k,3);k.mass(k.p,0,17.6,{all:'wtile/bays/4.1',0:'white/blank',6:'white/blank'},{cope:0xdad4c6});for(const j of [3,8]){piers(k,j,4.6,.5,.8,17.9,0xe6e1d5);bands(k,j,-E(k,j),E(k,j),4.2,17.4,4.1,.5,0xe6e1d5,.55)}
 k.box(3,0,2.6,3.5,15,.45,5.6,0xcfc8ba);k.box(3,0,.4,0,9.4,3.5,.7,0x55473f);k.box(3,0,1.8,-.3,13,.75,3.8,0xb7b2a5);k.stairs(3,-6,3.4,3.6,3,0xb7b2a5,.4);k.ramp(3,16,6.8,3,.45);k.door(3,0,.8,{w:6,h:2.8,canopy:0,known:true,path:0,y:.45});for(const s of [-15,14]){k.box(3,s,4,0,.1,2.6,.1,0x7b7f80);k.box(3,s,4,2.4,2.6,1.6,.12,0xe2c21f)}k.door(8,0,0,{main:false})
}
// 제2체육관: 은백색 금속판, 크게 내민 지붕과 세로 날개, 청록 유리 곡면, 크림색 계단 현관
designs[69]=k=>{
 const L=E(k,8);k.mass(k.p,0,16.4,{all:'ltile/blank',8:'ltile/sparse/4.6',9:'ltile/sparse/4.6',0:'ltile/wide/4.6'},{cope:0xd9dddd});const r=k.rect(8,-L-2,L+1,3.6,-44);k.mass(r,20,[20.6,20.6,23,23],'paint/blank',{cope:null,soffit:0xd7dad9,roof:0xd8dcdc});k.mass(k.rect(8,-L+1,L-1,-.6,-40),16.4,20,'smoke/bays/3.6',{cope:null})
 for(let i=0;i<20;i++)k.box(8,-L+1.4+i*(L*2-2.8)/19,1,16.2,.35,4,2.6,WHITE);const c=k.edge(8).at(-5,-15);k.drum(c,19,19,5.6,15,'aqua/cw/2.4',{sides:64,cope:0xbdd6d2})
 k.mass(k.rect(8,-13,5,11,.1),4.2,5.4,'cream/blank',{cope:0xe9e0cb,soffit:0xe3dac5});k.columns(8,[-11.6,-7.4,-1,3.4],9.8,0,4.3,.75,0xe9e0cb,false);k.open(k.rect(8,-13,5,11,.2));k.mass(k.rect(8,-6,6,10.8,10.2),5.4,9.4,'cream/blank',{cope:0xe9e0cb});for(const s of [-13.4,12])for(let i=0;i<14;i++)k.box(8,s+(s<0?-1:1)*(i*.42+.2),7.6,-.2,.44,.2+(13-i)*.33,5,0xded5c0);for(const s of [-19.6])k.box(8,s+3,10.2,0,6.8,2.2,.3,0xe9e0cb)
 k.door(8,-4.4,.6,{w:8,h:3.3,canopy:0,known:true,path:9});k.door(1,0,0,{main:false,w:4});for(const [s,y] of [[14,5],[14,10],[18.6,5],[18.6,10]])k.box(8,s,.2,y,3.6,3.6,.16,0x5a9aa0,glassBox)
}
// 제3합동강의동(조형관): 흰 기둥과 처마 띠 사이를 붉은 벽돌로 채운 4층, 평평하게 내민 지붕
designs[70]=k=>{
 k.mass(k.p,0,16.2,{all:'brick/wide/3.9',0:'brick/blank',6:'brick/blank'},{cope:null,eave:1.5,eaveColor:0xd9d6cc,thick:.55});for(const j of [3,7,1,9]){const L=E(k,j);if(L<3)continue;piers(k,j,6.6,.6,.7,16,0xe5e2d8);bands(k,j,-L,L,4,15.9,3.9,.4,0xe5e2d8,.35)}
 k.porch(3,0,0,{w:10,d:4.5,h:3.4,color:0xe0ddd3,text:'제3합동강의동'});k.door(3,0,0,{w:4.6,canopy:0,path:6});k.door(7,4,0,{main:false})
}
// 제4합동강의동(304): 분홍 벽돌 5층, 파란 창 두 짝씩, 가운데 유리와 전광판 달린 현관
designs[71]=k=>{
 const W=E(k,1);k.mass(k.p,0,19.8,{all:'umber/bays/3.8',0:'terra/blank'},{cope:0xb08a7e});for(const j of [1,7,2])for(let f=1;f<5;f++)k.box(j,0,.05,f*3.8+.15,E(k,j)*2,.14,.16,0xcaa79b);piers(k,1,6.2,.5,.34,19.8,0xa9786b);strip(k,1,-5,1.6,3.9,18,'azure/cw/3.8',.3);k.mass(k.rect(1,2,W,.4,-E(k,2)*1.8),19.8,21.4,'terra/blank',{cope:0xb08a7e})
 k.porch(1,-1.7,0,{w:12,d:4.6,h:3.2,t:1.2,color:0x4a4543,posts:0x5b4f4b,post:.6});k.box(1,-1.7,4.7,3.3,9.6,1,.1,0x2d6b46);k.sign(1,-1.7,4.8,3.8,'제4합동강의동',.95,'#ffe9a8');k.door(1,-1.7,0,{w:6,h:2.9,canopy:0,known:true,path:7});k.door(7,0,0,{main:false});k.sign(1,-W+3,.3,18.6,'304',1.2,'#f1e2da')
}
// 조소동: 황토색 벽돌 곡면 벽과 그 옆 유리
designs[72]=k=>{k.mass(k.p,0,11,{all:'tan/blank',0:'tan/pair/4',10:'tan/wide/4',1:'tan/wide/4',9:'tan/blank'},{cope:0xc9a583});strip(k,9,-2,5,0,10,'teal/cw/3.4',.3);for(const j of [3,4,5,6])for(let y=1;y<11;y+=1.4)k.box(j,0,.03,y,E(k,j)*2,.08,.1,0xa9835f);k.porch(5,0,0,{w:7,d:3.6,h:3.1,color:0xcfc9bd});k.door(5,0,0,{w:3.6,canopy:0,path:5});k.door(10,0,0,{main:false,w:4})}
designs[74]=k=>{
 const c=k.edge(2).at(-1.4,-.35)
 k.mass(k.p,0,11.6,{all:'silver/wide/3.8',1:'silver/blank',2:'silver/blank',4:'brick/pair/3.8'},{cope:0x989fa0})
 k.drum(c,3.4,3.4,0,.56,'wtile/blank',{sides:40,cope:null})
 k.drum(c,3.32,3.32,.56,15.2,'teal/cw/1.85',{sides:40,cope:0x657880})
 for(const y of [3.5,7.1,10.7])k.box(2,4.4,1.14,y,4.3,1.03,2.5,0x9ba6aa)
 k.box(2,5.94,1.07,0,.75,11.6,2.23,0xc1c5c4)
 for(let y=2;y<11.5;y+=1.65)k.box(1,2,.28,y,8,.09,.59,0x646b6f)
 k.box(2,-5.33,.38,2.88,1.86,.59,.87,0x72787c)
 k.sign(2,4.2,2.42,4.03,'창업보육센터',.62,'#dcb15a',k.p,3.68)
 k.door(2,-5.33,0,{w:1.66,h:2.83,canopy:0,path:2.3,known:true})
 k.door(4,0,0,{w:3.6,canopy:1.6,main:false})
}
// 첨성관: 황토색 타일과 흰 띠의 10층 생활관, 파란 유리 휴게실, 회색 주차 기단
designs[75]=k=>{
 const h=33;k.mass(k.p,0,h,{all:[[4,'granite/wide/4'],[h,'orange/dorm/3.1']],2:[[4,'granite/blank'],[h,'azure/cw/3.1']],14:[[4,'granite/blank'],[h,'azure/cw/3.1']],6:[[4,'granite/blank'],[h,'azure/cw/3.1']],10:[[4,'granite/blank'],[h,'azure/cw/3.1']]},{cope:0xe0d8c8})
 for(const j of [17,1,15,13,5,11,3,9,7]){const L=E(k,j),n=Math.floor(L*2/6.6);for(let i=0;i<n;i++)k.box(j,-L+3.3+i*6.6,.06,4.4,2.4,h-5,.14,0xe6e2d8)}
 for(let y=6;y<h;y+=3.1)for(const j of [2,14,6,10])k.box(j,0,.2,y,E(k,j)*2,.4,.4,0xe6e2d8);k.porch(5,-2,0,{w:10,d:5,h:3.6,color:0xd8d3c8,text:'첨성관'});k.door(5,-2,0,{w:5,h:3,canopy:0,path:8});k.door(17,0,0,{main:false,w:4,canopy:2.4});k.door(11,0,0,{main:false})
}
designs[76]=k=>{const h=15.6;k.mass(k.p,0,h,{all:'orange/dorm/3.1',0:'orange/blank',4:'orange/blank'},{cope:null,eave:.8,eaveColor:0x6a4d42});k.hip(k.p,h,.4,0x6a4a40,.97,.7);for(const j of [1,7]){const L=E(k,j);strip(k,j,-3,3,0,h,'aqua/cw/3.1',.5)}k.porch(5,0,0,{w:8,d:3.8,h:3.1,color:WHITE,round:true,text:'청룡관'});k.door(5,0,0,{w:4,canopy:0,path:6});k.door(7,0,.5,{main:false})}
designs[77]=k=>{k.mass(k.p,0,19.6,{all:'silver/ribbon/3.8',9:'silver/pair/3.8',1:'silver/pair/3.8',0:'silver/punch/3.8',3:'silver/punch/3.8'},{cope:WHITE});for(const j of [2,4])bands(k,j,-E(k,j),E(k,j),4,19.4,3.8,.24,0xb9c4c9,.35);strip(k,2,-3,4,0,20.4,'azure/cw/3.8',.6);k.porch(2,.5,.5,{w:10,d:4.4,h:3.4,color:0xcfd4d5,text:'테크노빌딩'});k.door(2,.5,.6,{w:5,canopy:0,path:7});k.door(4,0,0,{main:false})}
designs[78]=k=>{k.mass(k.p,0,12,{all:'brick/bays/3.9',2:'brick/blank',5:'brick/blank'},{cope:0xcfc4b8});for(const j of [0,4])bands(k,j,-E(k,j),E(k,j),4,11.9,3.9,.24,0xd9d2c5,.35);k.porch(3,0,0,{w:9,d:4,h:3.3,color:0xd9d2c5,text:'평생교육원'});k.door(3,0,0,{w:4.4,canopy:0,path:6});k.door(0,0,0,{main:false})}
designs[79]=k=>{
 k.mass(k.p,0,12.15,{all:'umber/bays/4',3:'umber/blank',7:'umber/blank'},{cope:0xdadbd5})
 k.mass(k.rect(3,-1.12,1.91,1.05,-1.85),0,13.46,'wtile/blank',{cope:null})
 strip(k,3,.72,1.74,2,11.61,'smoke/cw/1.59',1.16)
 for(const [i,t] of [...'智信勇'].entries())k.sign(3,-.19,1.12,9.27-i*1.39,t,.96,'#d5aa36')
 for(const y of [4.1,8.03]){
  strip(k,3,2.33,7.84,y+.7,y+2.87,'wtile/wide/2.17',.12)
  k.box(3,5.13,.38,y+2.88,5.94,.21,.78,0xd1d2cd)
 }
 k.box(3,5.1,.74,3.31,5.77,1.32,1.56,0xe3e4e4)
 k.sign(3,7.24,.14,11.1,'216',1.07)
 k.box(3,-4.94,.08,5.84,4.8,4.54,.12,0xe1ded4)
 k.sign(3,-4.94,.17,8.51,'ROTC',1.26,'#396d78')
 for(const s of [-7.85,-6.2,-4.55,-2.9])k.fins(3,s,s+.36,2,.7,4.69,.11,.14,.06,0x654336)
 k.door(3,6.5,0,{w:2.62,h:2.62,canopy:0,path:4,known:true,steps:true})
 k.door(4,0,0,{w:3.6,canopy:1.6,main:false})
 k.box(3,-4.9,4,0,.12,11.6,.12,0xc9cfd0,pole)
}
// 한국기초과학지원연구원: 주황 벽돌 3층, 꼭대기 짙은 루버 띠와 은색 처마, 베이지 계단탑, 파란 현관 지붕
designs[80]=k=>{
 const N=E(k,7);k.mass(k.p,0,13.4,{all:'orange/pair/3.9',7:'orange/pair/3.9'},{cope:0xb07a62});k.mass(k.rect(7,-N+8,N-1,1.2,-.4),10.6,13.4,'dark/blank',{cope:0xb9c0c4});k.louvers(7,-N+8,N-1,10.6,2.8,.5,1.25,0x59626a);k.box(7,3.4,.9,13.4,N*2-8,.7,3,0xaab3b8)
 k.mass(k.rect(7,N-1.4,N+.2,2.2,-9),0,17,'orange/blank',{cope:0xc98a6d});strip(k,7,N-4.4,N-1.4,0,14.6,'teal/cw/3.7',.5);k.mass(k.rect(7,-N,-N+6.4,.6,-7),0,18.5,{all:'cream/blank',0:'cream/slit/4'},{cope:0xd9ceb8});k.mass(k.rect(7,-N-11,-N,-.6,-9),0,11,{all:'sand/blank'},{cope:0xd9ceb8});k.box(7,-N-5,1.6,3.2,11,.5,4.6,0x34568c);k.columns(7,[-N-9.6,-N-.6],3.4,0,3.2,.36,0xb9c0c4)
 k.box(7,-N-5,-.2,6.4,8,1.6,.2,0xe9eef2);k.box(7,-N-5,-.4,0,9,3.2,.3,0x55656c,glassBox);k.door(7,-N-5,-.4,{w:5,h:2.9,canopy:0,known:true,path:7});k.sign(7,4,1.4,14.4,'한국기초과학지원연구원',1.3,'#55636a');k.door(3,0,0,{main:false})
}
// 향토관: 황토색 9층이 활처럼 휘고, 남서쪽에 흰 틀과 청록 유리의 둥근 현관 탑
designs[81]=k=>{
 const h=29;k.mass(k.p,0,h,{all:'brick/dorm/3.1',0:'brick/blank',8:'brick/blank'},{cope:0xe3d9c9});for(let j=1;j<14;j++){const L=E(k,j);if(L<3||j===8)continue;for(let f=1;f<9;f++)k.box(j,0,.04,f*3.1+.02,L*2,.16,.14,0xe4e1d8)}
 const L=E(k,4),c=k.edge(4).at(0,-7.5);k.drum(c,9.8,9.8,0,31.5,'wtile/blank',{sides:44,cope:WHITE});strip(k,4,-3.4,3.4,4,30,'aqua/cw/3.1',2.7);for(const s of [-5,5])k.box(4,s,2,0,.7,31.6,1.6,WHITE);for(const j of [6,2]){const M=E(k,j);strip(k,j,-1.6,1.6,3.2,h,'aqua/cw/3.1',.3);for(let f=1;f<9;f++)k.box(j,0,.7,f*3.1,3.4,.9,1,WHITE)}
 const landing=Math.max(.3,level(...k.edge(4).at(0,6.3))-k.y0+.3,level(...k.edge(4).at(0,3.6))-k.y0+.3)
 k.deck(k.rect(4,-5.11,5.11,6.1,2.24),landing)
 k.stairs(4,-5.1,5.1,6.1,Math.ceil(landing/.15))
 k.box(4,0,4.2,landing+3.3,12,1.37,4.4,WHITE);k.columns(4,[-5.4,5.4],5.8,0,landing+3.4,.6,WHITE);k.sign(4,0,6.45,landing+3.98,'향 토 관 (H)',.74,'#29574f');k.door(4,0,2.6,{w:5,h:3,y:landing,canopy:0,known:true,path:8});k.door(11,0,0,{main:false})
;
 k.sign(4,-4.5,6.47,landing+3.86,'113',.81,'#f7f6ed')
 for(const s of [-4.12,4.12])for(let y=landing+5;y<28;y+=3.1){
 k.box(4,s,2.56,y,.96,.78,.67,0xd9d9d2)
 k.box(4,s,2.9,y+.09,.61,.59,.04,0x575a59)
 k.fins(4,s-.29,s+.29,9,y+.09,.59,.019,.041,2.94,0x999a98)
 }
}
designs[82]=k=>{const h=13;k.mass(k.p,0,h,{all:'brick/dorm/3.2',0:'brick/blank',2:'brick/blank'},{cope:null,eave:.8,eaveColor:0x6a4d42});k.gable(k.p,1,h,2.6,0x6a4a40,.8);k.mass(k.rect(3,-3.4,3.4,2,-1),0,14.4,{all:'brick/blank',0:'aqua/cw/3.2'},{cope:0xe3d9c9});k.porch(3,0,2,{w:7,d:3.2,h:3,color:WHITE,round:true,text:'화목관'});k.door(3,0,2,{w:3.4,canopy:0,path:5});k.door(1,0,0,{main:false})}
// 화학관: 크림색 띠벽과 이어진 창 5층, 서쪽 끝은 벽돌, 앞 언덕에 돌담과 히말라야시다
designs[83]=k=>{
 k.mass(k.p,0,18.4,{all:'beige/ribbon/3.7',0:'brick/pair/3.7',12:'brick/pair/3.7',11:'brick/blank',1:'brick/pair/3.7',7:'beige/blank'},{cope:0xe3d5b4});for(const j of [10,3,8])bands(k,j,-E(k,j),E(k,j),4,18.2,3.7,.3,0xe3d5b4,.5);pipes(k,10,[-18,-6,6,18],18,0xd9d9d3)
 k.porch(10,0,0,{w:10,d:4,h:3.2,color:0xe3d5b4,text:'화 학 관'});k.door(10,0,0,{w:4.6,canopy:0,path:6});k.door(3,0,0,{main:false})
 for(const s of [-14,14]){const [x,z]=k.edge(10).at(s,13),r=k.edge(10).r;for(let i=0;i<5;i++)k.part(x+Math.cos(r)*(i-2)*4,z-Math.sin(r)*(i-2)*4,-.6,.12,2.8,.12,0x6f8a7a);k.part(x,z,2.2,20,.12,2.6,0x86a79a,r)}
}
designs[84]=k=>{k.mass(k.p,0,8,{all:'copper/bays/4',1:'smoke/cw/4'},{cope:0xb5a898});k.arcade(2,-E(k,2),E(k,2),5,4,.5,.4,0x8f6a58,{pier:1,flat:.6});k.door(1,0,0,{w:4,canopy:2.4,path:5})}
designs[85]=k=>{k.mass(k.p,0,11.8,{all:'peach/pair/3.8'},{cope:CREAM});k.door(7,0,0,{w:3.6,canopy:2.4,path:5});k.door(3,0,0,{main:false})}
designs[86]=k=>{k.mass(k.p,0,3.8,'granite/wide/3.8');k.door(4,0,0,{w:2.6,canopy:1.4})}
designs[87]=k=>{
// 110번 표지가 있는 저층부. 7연 아치 바깥쪽은 주차장과 접한다.
 const w=E(k,0),brick=0x884f45
 k.mass(k.p,0,7.83,{all:'brick/blank',2:'brick/sparse/3.9'},{cope:0xc1bdac})
 const a=-w+5.7,b=w-4.7
 strip(k,0,a,b,.04,3.76,'smoke/cw/3.75',.13)
 k.arcade(0,a,b,7,4.48,.39,.31,brick,{flat:.4,pier:.48,head:.63})
 for(let i=0;i<7;i++){
 const s=a+.24+(i+.5)*(b-a-.48)/7
 k.box(0,s,.26,0,.09,3.87,.14,0x342d2b)
 k.box(0,s,.27,2.41,2.17,.091,.14,0x342d2b)
 }
 k.sign(0,-w+1.43,.23,6.96,'110',1.28,'#f3f0e7')
 for(let a=-9;a<11;a+=1.6)k.box(3,a,.052,4.6,.35,.19,.14,0x352c29)
 const s=w-1.87
 strip(k,0,s-2.48,s+2.76,0,3.97,'smoke/cw/3.9',1.64)
 k.box(0,s,2.27,3.66,7.81,1.02,4.68,0xbdbcb2)
 k.box(0,s,4.68,3.93,3.27,.33,.08,0x394349)
 k.door(0,s,1.71,{w:3.92,h:3.12,canopy:0,path:8,approach:18,steps:3})
}
designs[88]=k=>{
// 북문 옆 차고. 1층의 큰 두 개구부는 주차동 안쪽까지 비운다.
 const w=E(k,3),roof=0xc4cac7,d=12.2
 const arc=Array.from({length:25},(_,i)=>[-d*i/24,5.14+2.1*Math.sin(i*Math.PI/24)])
 k.profile(3,-w,w,[...arc,[-d,4.86],[0,4.86]],roof)
 for(let s=-w;s<w-.15;s+=1.32)k.profile(3,s,s+.075,[...arc,...arc.slice().reverse().map(([x,y])=>[x,y+.065])],0x8f9a99)
 k.mass(k.rect(3,-w,w,-10.7,-12),0,4.91,'metal/blank',{cope:null})
 for(const [a,b] of [[-w,-24],[-17,2],[20,w]])k.mass(k.rect(3,a,b,0,-10.8),0,4.99,'paint/blank',{cope:null})
 for(const [a,b] of [[-24,-17],[2,20]]){
 k.open(k.rect(3,a,b,.1,-10.6))
 k.box(3,(a+b)/2,-5.3,.03,b-a,.07,10.7,0x767875)
 for(const x of [a+.18,b-.18])k.box(3,x,0,0,.36,4.99,.58,0x7a8486)
 }
 k.box(3,0,.28,4.62,2*w,.77,.73,0xdddacc)
 k.box(3,-7,.57,2.76,4,.17,1.3,0x989d9f)
 k.door(3,-7,0,{w:2.9,h:2.49,canopy:0,path:4})
}
designs[89]=k=>{k.mass(k.p,0,4,'wtile/pair/4');k.door(1,0,0,{w:2.4,canopy:1.4})}
designs[90]=k=>{k.mass(k.p,0,3.6,'cream/pair/3.6');k.box(1,0,1,3,E(k,1)*2,.2,2.4,0x3f7a5a);k.door(1,0,0,{w:2.4,canopy:0})}
// 91·92 정문 우측 C-루프 빨간 링 로고 수위실은 상단에 정의됨
// 미래융합과학관: 흰 콘크리트 주차 데크와 원기둥 위로 뜬 파란 유리 5층
designs[93]=k=>{
 const W=E(k,1);k.mass(k.pull(1,9),0,5.2,{all:'conc/blank',5:'smoke/cw/5.2'},{cope:null});k.mass(k.p,5.2,6.6,'paint/blank',{cope:WHITE,soffit:0x9a9d9a});k.mass(k.p,6.6,24,{all:'sky/cw/4.2',5:'wtile/ribbon/4.2',4:'wtile/blank',3:'sky/cwband/4.2'},{cope:0xd5dbdd});for(let i=0;i<=18;i++)k.box(1,-W+.3+i*(W*2-.6)/18,.2,6.6,.18,17.4,.5,0xd9dfe1)
 k.columns(1,[-.94,-.66,-.38,-.1,.18,.46,.74,.96].map(f=>f*W),-1.4,0,5.3,1.3,0xe2e2dd);for(const s of [-.94,-.66,-.38,-.1,.18,.46,.74,.96])k.box(1,s*W,-1.4,1.2,1.34,.7,1.34,0xe0b92c,pole);k.box(1,0,.1,-1.5,W*2,2.5,.3,0xd8d6cd);k.mass(k.rect(5,-14,14,-4,-18),24,28,'metal/blank')
 k.porch(5,0,0,{w:14,d:6,h:4,color:0xdfe1de,n:4,round:true,text:'미래융합과학관'});k.door(5,0,0,{w:8,h:3.2,canopy:0,path:10});k.door(3,0,0,{main:false,w:4})
}
}
