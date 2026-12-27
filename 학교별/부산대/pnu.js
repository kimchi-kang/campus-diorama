// 부산대학교 부산캠퍼스. 학교 캠퍼스맵의 건물별 공식 사진과 카카오 로드뷰(2025년 11월, 일부 2011년)를 보고 적었다.
// 두 자료가 다르면 최근 로드뷰를 따랐다. 사진에 안 나온 면은 보이는 면과 같은 재료로 추정했다.
{
const E=(k,j,poly)=>k.edge(j,poly).L/2
const strip=(k,j,s0,s1,y0,y1,text,out=.18,poly)=>k.mass(k.rect(j,s0,s1,out,-.4,poly),y0,y1,text,{cope:null})
// 층마다 얇은 돌출 띠
const bands=(k,j,s0,s1,y0,y1,step,d,color,t=.3,poly)=>{for(let y=y0;y<=y1+.01;y+=step)k.box(j,(s0+s1)/2,d/2-.05,y-t/2,Math.abs(s1-s0),t,d,color,cube,poly)}
const rail=(k,j,s,y,w,d,color=WHITE,h=1)=>{k.box(j,s,d/2,y-.15,w,.22,d,color);k.box(j,s,d-.05,y,w,h,.12,color)}
const WHITE=0xe6e6e1,STEEL=0x69747b,CREAM=0xdcd6c6,BROWN=0x7a4a38
land.hedge=.4;land.sign='#1b4f93';land.paver=2
// 비탈에 앉은 건물. 로드뷰에서 길과 건물 사이에 큰 자연석 석축과 철쭉 비탈이 보이는 곳
land.rise={5:[2.2,'boulder'],26:[3,'boulder'],28:[2.4,'boulder'],45:[2.4,'boulder'],50:[2.2,'boulder'],57:[2,'boulder'],61:[3.2,'boulder'],68:[1.8,'boulder'],78:[2.4,'boulder'],80:[2.4,'boulder'],85:[2.4,'boulder'],8:[1.4,'boulder'],24:[1.4,'boulder'],33:[1.2,'grass'],71:[1.6,'concrete'],58:[1.2,'grass'],19:[1,'grass'],79:[1.6,'concrete']}
// 대운동장: 옹벽 위 400m 트랙과 인조잔디 축구장
{const f=stadium(99,undefined,{pad:4});land.plateau=[[99,4.5]]
land.extra.push(()=>{const at=(a,b)=>[(f.cu+a)*f.c+(f.cv+b)*f.s,-(f.cu+a)*f.s+(f.cv+b)*f.c],r=f.r+(f.tall?Math.PI/2:0);for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const u=a*(f.tall?f.H-3:f.W*.62),v=b*(f.tall?f.W*.62:f.H-3);lightTower(...at(u*.97,v))}
 const [x,z]=at(f.tall?-f.H-1.2:0,f.tall?0:-f.H-1.2);stands(x,z,r+(f.tall?Math.PI:0),60,6)})}
// 노란 차단석과 담장
land.guard=[[[-262,-190],[-268,-214],[-279,-232]],[[-232,22],[-233,50]]]
land.court={1:[0x3a6ea5,0xb8763f],33:[0x3a6ea5,0x477a5c],34:[0x4a7f6a,0x55806a]}
// 부산대학교 무지개문(국가등록문화유산, 김중업 설계). 2025.11 로드뷰로 실제 자리를 찾아 옮겼다. 위로 갈수록 가늘어지는 흰 콘크리트 아치가 길을 비스듬히 가로지른다.
land.gateZones.push([284.5,384.5,15],[438,261.5,20])
land.extra.push(()=>{
 const g=gateFrame(284.5,384,1.139),C=masonry('conc',0xf6f4ee)
 {
  const N=44,H=10.8,W=7.3,curve=t=>[t*W,H*(1-Math.pow(Math.abs(t),2.35))],out=[],inn=[]
  for(let i=0;i<=N;i++){const t=i/N*2-1,[a,b]=curve(t),e=.004,[p,q]=curve(Math.min(1,t+e)),[p2,q2]=curve(Math.max(-1,t-e)),dx=p-p2,dy=q-q2,l=Math.hypot(dx,dy)||1,k=.26+.72*Math.pow(Math.abs(t),2.6);out.push([a-dy/l*k,Math.max(-.5,b+dx/l*k)]);inn.push([a+dy/l*k,Math.max(-.5,b-dx/l*k)])}
  g.shape([...out,...inn.reverse()],{depth:1.05,skin:C})
  // 다리 밑동은 앞뒤로 두꺼워지고 세로로 긴 아치 구멍이 뚫린다
  for(const s of [-1,1]){const p=new T.Shape();[[-1.05,-.5],[1.05,-.5],[.5,3.6],[-.5,3.6]].forEach(q=>p.lineTo?.(...q));const h=new T.Path();h.moveTo(-.34,.02);h.lineTo(.34,.02);h.lineTo(.34,1.35);h.absarc(0,1.35,.34,0,Math.PI,false);h.lineTo(-.34,.02);g.shape([[-1.05,-.5],[1.05,-.5],[.5,3.6],[-.5,3.6]],{u:s*7.1,depth:.5,dr:Math.PI/2,skin:C,holes:[h]})}
  g.put(0,0,10.2,.22,.3,.22,0x2d2f31,pole)
 }
 // 대나무 숲과 회양목 울타리, 파란 갈래 이정표
 for(let i=0;i<60;i++)g.bamboo(10+rand()*7,-13+rand()*24)
 for(let i=0;i<20;i++)shrub(...g.at(9,-12+i*1.15),.95,1.35)
 {const [u,v]=[9.4,11.5];g.put(u,v,0,.13,3.4,.13,0x4a6a86,pole);for(const [e,s,t] of [[3.05,-1,'인문대학'],[2.75,1,'제6공학관'],[2.45,1,'대학본부'],[2.1,-1,'중앙도서관']]){g.put(u+s*.8,v,e,1.5,.26,.05,0x3f8fc6);g.label(u+s*.8,v+.03,e+.13,1.4,.22,t,{mode:'channel',color:'#ffffff',mainPx:200,depth:.01,noShadow:true})}}
 // 왼쪽 화단(노란 꽃)과 배너 가로등
 for(let i=0;i<12;i++){const [a,b]=g.at(-10.2,-12+i*1.1);shrub(a,b,.5,1);part(a,level(a,b)+.42,b,.8,.12,.8,0xe0a02c,rand()*3)}
 g.put(-8.6,-7,0,.13,6,.13,0x9aa3a8,pole);for(const s of [-.42,.42]){g.put(-8.6+s,-7,3.1,.7,1.9,.05,0x2f7fc0);g.label(-8.6+s,-6.96,4.05,.62,1.5,'PNU',{mode:'channel',vertical:true,color:'#ffffff',mainPx:150,depth:.01,noShadow:true})}
 // 구 수위실(왼쪽 숲 속): 자연석 기단 위 흰 원통과 띠창
 g.put(-16,2,0,5,.8,5,0x8f887d,pole);g.put(-16,2,.8,4.8,.9,4.8,0xefeee8,pole);g.put(-16,2,1.7,4.7,1.2,4.7,0x6c8f9c,pole);g.put(-16,2,2.9,5.5,.35,5.5,0xf2f1ec,pole);g.put(-19.6,2,0,4.6,3.1,3.6,0xefeee8)
 g.register('부산대학교 무지개문',11,24)

 // 현 정문(2025.11 로드뷰로 측정): 위가 바깥으로 말린 콘크리트 판벽이 담쟁이 틈을 끼고 둘씩 서고, 길과 나란히 안쪽으로 이어진다
 const m=gateFrame(436.5,261.2,1.365),K=masonry('conc',0xc3bdb1),R=masonry('rough',0xc9bfae)
 m.apron({u:[-24,14],v:[-14,13.5],roads:[[-2.9,4.4,-14,3.4],[-24,14,7,13.5]],side:'#b9b3a8',tile:[.3,.3],band:'rgba(92,90,88,.55)',draw:p=>{p.line([.7,-14],[.7,-4],'#f1efe8',.14,[2,2.4]);p.fill(-24,14,6.2,6.9,'#d8b13a');p.zebra(-21,-12,7.4,12.4);p.fill(-11.5,-10.6,7,13,'#e2b02c')}})
 const wall=(u,v,len,h,curl)=>{ // 단면(앞뒤 v, 높이)을 길 방향으로 두 장 세운다
  m.slab(u,v-len/2+.4,0,1.95,.42,len+1.1,K)
  for(const s of [-1,1]){const p=new T.Shape();p.moveTo(-.14,0);p.lineTo(.14,0);p.lineTo(.14,h-.75);if(curl){p.quadraticCurveTo(.16,h-.2,.85,h-.12);p.lineTo(.85,h+.1);p.quadraticCurveTo(-.14,h+.1,-.14,h-.7)}else{p.lineTo(.14,h);p.lineTo(-.14,h)}p.closePath()
   const M=new T.Mesh(new T.ExtrudeGeometry(p,{depth:len,bevelEnabled:false,curveSegments:10}),K),[a,b]=m.at(u+s*.52,v-len);if(s<0){M.scale.x=-1;M.material=K.clone();M.material.side=T.DoubleSide}M.position.set(a,m.y0,b);M.rotation.y=m.r;M.castShadow=M.receiveShadow=true;model.add(M)}
  for(let i=0;i<Math.round(len/.55);i++)for(let e=.45;e<h-.6;e+=.5)m.put(u,v-.35-i*.55,e,.8,.44,.5,pick([0x8b8375,0x6f7d4a,0x587a3c,0x9b9282,0x4b6f35]))
 }
 wall(-4.6,1.4,2.2,5,true);wall(-11.6,1.8,5,4.2,false);wall(5.9,1.6,5.4,4.9,true)
 m.put(-4.6,.9,5.1,.07,.8,.07,0x8b8f90,pole);m.put(-4.6,.9,5.85,.55,.55,.55,0xf3eccb,ball)
 // 왼쪽 판벽의 하늘색 교표, 오른쪽 판벽의 흰 안내판
 m.label(-10.84,-.9,2.3,1.9,2.2,'P',{mode:'channel',font:'serif',color:'#3f8fc6',mainPx:300,depth:.05,dr:Math.PI/2,noShadow:true})
 // 오른쪽 네모 콘크리트 벽과 회색 명판
 m.slab(9.6,1.8,0,4.6,3.9,.7,K);m.put(9.6,2.18,1.6,1.5,.9,.05,0x9aa0a2);m.label(9.6,2.2,2.05,1.4,.8,'부산대학교',{mode:'carved',sub:'PUSAN NATIONAL UNIVERSITY',color:'#2a3036',mainPx:110,subPx:36})
 m.put(6.75,1.95,1.5,.95,1.7,.06,0xf1f1ee);m.label(6.75,1.99,2.35,.85,1.5,'THE FIRST',{mode:'plaque',sub:'부산대학교',bg:'#1d2a5e',color:'#ffffff',subColor:'#cfd8ff',mainPx:100,subPx:60})
 // 안경 조형물과 붉은 표지
 {const M=plain(0xf4f3ee,.4,.1);for(const s of [-1,1]){const t=new T.Mesh(new T.TorusGeometry(.62,.09,10,28),M),[a,b]=m.at(12.6+s*.68,3.4);t.position.set(a,m.y0+2.6,b);t.rotation.set(0,m.r,s*.1);t.castShadow=true;model.add(t)}m.put(12.6,3.4,0,.1,2,.1,0xb8b8b2,pole);m.put(12.6,3.4,2.55,.25,.1,.08,0xf4f3ee)}
 for(const u of [11.4,14]){m.put(u,2.6,0,.18,3.4,.18,0xb23a32)}m.put(12.7,2.6,3.4,2.9,.2,.3,0xb23a32)
 // 왼쪽 거친 석재 수위실
 m.slab(-17.8,-1,0,9,3.7,5,R);m.put(-17.8,-1,3.7,9.5,.45,5.5,0xb5ab9a);m.put(-14.9,1.55,1.35,2.6,1.35,.12,0x23292d);m.put(-14.9,1.63,1.98,2.6,.07,.05,0x8b9296);m.put(-18.2,1.55,.3,1,2.3,.12,0x2b3134);m.put(-15.3,1.6,2.95,.75,.45,.08,0xf2f0ea,ball);for(let i=0;i<3;i++)m.put(-18.4,2.7-i*.35,i*.17,2,.18,.5+i*.02,0xb5ab9a)
 m.busStop(-30,3.2,'부산대후문·정문',0x1b4f93)
 m.register('부산대학교 정문',5.5,24)

 // NC백화점·효원산학협동관: 정문 오른쪽(북쪽), 경사 V기둥 위로 떠 있는 흰 상자와 청록 유리. 캠퍼스 경계 밖이라 받침대를 달았다.
 const nc=gateFrame(411,214,1.365),w=56,d=42
 nc.put(0,0,-16,w+6,16.05,d+6,0xc4b195);nc.put(0,0,.05,w+6,.14,d+6,0xbdb9b0)
 nc.put(2,-3,.15,w-14,7.6,d-14,0x3f7f80,glassBox)
 for(const v of [-d/2+1.5,d/2-1.5])for(let u=-w/2+4;u<w/2;u+=9.6)for(const s of [-1,1])nc.bar([u,v,0],[u+s*2.9,v,8],1,0xcfcfca,1)
 for(const u of [-w/2+1.5,w/2-1.5])for(let v=-d/2+8;v<d/2-4;v+=9)for(const s of [-1,1])nc.bar([u,v,0],[u,v+s*2.7,8],1,0xcfcfca,1)
 nc.put(0,0,7.8,w,1.2,d,0xdcdcd6);nc.put(0,0,9,w-.5,5,d-.5,0x2f8f8a,glassBox);for(const y of [9,11.4,13.8])nc.put(0,0,y,w,.35,d,0xe3e4df)
 nc.put(0,0,14.1,w,15.2,d,0xe9e8e2);for(let y=16.4;y<29;y+=2.5)nc.put(0,0,y,w+.06,.07,d+.06,0xc9c8c2)
 for(const f of [-1,1])for(let i=0;i<5;i++)nc.put(-w/2+7+i*3.4,f*(d/2+.02),15.5,2.7,11.5,.12,0x3d9a93,glassBox)
 nc.put(0,0,29.3,w+.6,.7,d+.6,0xd2d1cb);nc.put(6,-4,30,18,3,12,0xc7c6c0)
 nc.label(10,d/2+.1,25,20,4.6,'NC백화점',{mode:'channel',color:'#c1272d',mainPx:210,weight:800,depth:.2})
 nc.label(-w/2-.1,6,24,15,4.6,'언어교육원',{mode:'channel',sub:'효원산학협동관',color:'#2b3034',subColor:'#2b3034',mainPx:140,subPx:70,depth:.12,dr:-Math.PI/2})
 nc.register('NC백화점 · 효원산학협동관',30,34)
})

// 403 10.16기념관: 짙은 청록 유리 상자, 붉은 문, 위쪽 파란 전광판
designs[0]=k=>{
 const W=E(k,2);k.mass(k.p,0,10.5,{all:'conc/blank',2:'teal/cw/3.5',3:'teal/cw/3.5',1:'aqua/cw/3.5'},{cope:0x6f8488})
 k.box(2,0,.8,11,8,5.4,.5,0x2d8fd0);k.box(2,0,.5,10.4,9,.4,1.4,0xd9dddd);k.sign(2,0,1.1,13.7,'10.16 기념관',2.2,'#ffffff')
 k.frame(2,-4,4,0,4,.5,1.6,.8,0xc02a25);k.door(2,0,.1,{w:6,h:3,canopy:0,known:true,path:9})
}
// 101 MEMS/NANO 클린룸동: 흰 금속판 3층, 모서리를 파낸 현관
designs[1]=k=>{
 const W=E(k,0);k.mass(k.notch(0,-W+.1,-W+5,5),0,4.2,'wtile/pair/4.2',{cope:null});k.mass(k.p,4.2,13,{all:'wtile/pair/4.2',0:'wtile/wide/4.2'})
 k.columns(0,[-W+.9],-.8,0,4.2,1.1,WHITE,false);k.frame(0,-W+4,W-2,4.6,3.6,.4,.7,.35,0xbfc6c9);k.open(k.rect(0,-W,-W+5,.2,-5));k.door(0,-W+2.5,-5,{w:3,canopy:0})
}
// 511 간이체육관: 비스듬한 노출 콘크리트 벽과 그 사이 세로 유리
designs[2]=k=>{
 const W=E(k,0);k.mass(k.p,0,[13,9.5,7.5,11],{all:'cwhite/blank'},{roof:0xb9bcb8});k.mass(k.rect(0,1,4.6,.5,-9),0,12.6,'smoke/cw/4.2',{cope:STEEL});for(const j of [1,3]){const V=E(k,j);k.box(j,-V+2,.2,0,2.6,6.6,.3,0x9fb0b4,glassBox)}
 k.box(0,-W/2,.6,0,W-1,11,.7,0xdcdedb);k.door(0,2.8,.6,{w:3,canopy:2,known:true})
}
// 401 건설관: 청록 유리 고층부, 은색 다이아몬드 금속판 저층부, 흰 기둥과 기울어 뻗은 데크
designs[3]=k=>{
 const W=E(k,4),N=E(k,5)
 k.mass(k.pull(4,8),0,8.6,{all:'azure/cw/4.3',1:'conc/ribbon/4.3',0:'conc/ribbon/4.3'},{cope:null})
 k.mass(k.rect(4,-W+1,-W+22,1,-14),0,13,'metal/blank',{roof:0x9ea5a8});for(let i=0;i<42;i++)k.box(4,-W+1.25+i*.5,1.08,.2,.16,12.6,.16,0x8f979b)
 k.mass(k.p,8.6,10,'paint/blank',{cope:WHITE,soffit:0xd7dad8});rail(k,4,-3,10,W*2-8,1.4)
 k.columns(4,[W-2,W-9,W-16,W-23],-1.4,0,8.7,.95,WHITE);k.columns(4,[W-2,W-16],-6,0,8.7,.95,WHITE)
 k.mass(k.rect(5,-N,N,-3,-23),10,46,{all:'aqua/cwband/4',0:'aqua/cwband/4',2:'aqua/cwband/4'},{roof:0x8fa1a2})
 k.mass(k.rect(5,-N,N*.2,-2.4,-24),30,46,'aqua/cw/4',{cope:0xbfd6d4});k.mass(k.rect(5,-N+3,N-3,-23,-44),10,24,'aqua/cwband/4')
 for(let i=0;i<7;i++)k.box(5,-N+4+i*(N*2-8)/6,-2.7,10,.35,36,.35,0xc9d7d6)
 k.open(k.rect(4,-W+22,W,.2,-7.6));k.door(4,4,-7.9,{w:7,h:3.4,canopy:0,known:true,path:8});k.sign(4,-W+26,.2,9.5,'401 건설관',1.5,'#46535a')
}
// 706 경암체육관: 파란 유리 정면, 한쪽으로 들린 흰 지붕, 그늘진 1층
designs[4]=k=>{
 const W=E(k,9)
 k.mass(k.pull(9,3),0,5,{all:'conc/sparse/5',9:'smoke/cw/5'},{cope:null});k.mass(k.p,5,16.5,{all:'wtile/blank',9:'cobalt/cw/3.8',10:'cobalt/cw/3.8',8:'cobalt/cw/3.8'},{cope:WHITE,roof:0xd4d7d5})
 const roof=k.rect(9,-W-3,W+2,3,-32);k.mass(roof,17.6,[20.4,18.6,19.2,20.6],'paint/blank',{cope:null,roof:0xdfe2e0,soffit:0xd9dcda})
 k.columns(9,[-.9,-.6,-.3,0,.3,.6,.9].map(f=>f*W),-.8,0,5.1,.7,WHITE);k.box(9,0,.3,4.6,W*2,.7,.8,WHITE)
 k.open(k.rect(9,-W,W,.2,-2.6));k.door(9,0,-2.9,{w:8,h:3.4,canopy:0,known:true,path:9})
}
// 312 공동실험실습관: 은색 띠와 청록 유리가 층층이 놓인 9층, 가운데 유리 탑
designs[5]=k=>{
 k.mass(k.p,0,35,{all:[[4.4,'granite/wide/4.4'],[35,'aquaw/cwband/3.8']]});const W=E(k,1),V=E(k,0)
 strip(k,1,-2.5,3.5,4.4,36.5,'aqua/cw/3.8',.9);strip(k,0,-V,-V+5,4.4,35,'aqua/cw/3.8',.4);k.mass(k.rect(1,-W+4,W,-3,-14),35,39,'metal/blank')
 k.door(1,0,.9,{w:4.5,canopy:3,path:6})
}
// 311 공동연구기기동: 회색 석재 벽 가운데로 튀어나온 둥근 청록 유리
designs[6]=k=>{
 const W=E(k,1);k.mass(k.p,0,27,{all:'granite/pair/3.8',1:'granite/sparse/3.8',3:'granite/sparse/3.8'})
 const c=k.edge(1).at(0,-1.2);k.drum(c,5,4.4,4,24.5,'aqua/cw/3.8',{sides:28,roof:0xb7bcb9});k.door(1,0,3.2,{w:3,canopy:1});k.door(0,0,0,{main:false})
}
// 607 수학관·공동연구소동: 콘크리트 벽에 청록 유리 띠, 날개마다 다른 높이
designs[7]=k=>{
 k.mass(k.p,0,16,{all:'aquaw/cwband/3.9',5:'conc/blank',9:'conc/blank',22:'conc/blank',15:'conc/blank'});const W=E(k,14)
 k.mass(k.pick(14,15,16,17,13),16,31,'aqua/cwband/3.8',{roof:0xa9b2b0});k.mass(k.rect(10,-E(k,10),E(k,10),0,-13),0,20,{all:'aqua/cwband/3.9',1:'conc/blank',3:'conc/blank'})
 k.door(10,2,0,{w:4,canopy:2.6,path:6});k.door(4,0,0,{main:false});k.sign(10,-E(k,10)+5,.3,18.6,'607 수학관',1.3,'#4b5a60')
}
// 709 과학기술연구동: 밝은 석재, 청록 가로창, 큰 글씨 간판
designs[8]=k=>{
 const W=E(k,2);k.mass(k.p,0,21,{all:'granite/ribbon/4',2:'granite/wide/4',1:'granite/blank'});k.sign(2,-2,.3,17.6,'컬러변조 선도연구센터',2.1,'#2d5ba5')
 k.mass(k.rect(2,-W,-W+6,.1,-6),21,24.5,'granite/blank');k.box(2,3,.7,3.9,4.4,.3,1.5,0xb9a88a);k.box(2,3,.1,0,3.4,3.8,.12,0x8d8d86);k.door(2,-6,0,{canopy:2});k.sign(2,W-5,.3,19.6,'709',1.4,'#4b5a60')
}
// 409 교수회관: 베이지 기둥이 늘어선 2층, 완만한 둥근 지붕, 앞면 격자 유리
designs[9]=k=>{
 const W=E(k,1),V=E(k,2);k.mass(k.p,0,8.6,{all:'cream/bays/4.2',2:'smoke/cw/4.2'},{cope:CREAM});k.gable(k.p,1,8.6,1.7,0xb9ae98,.5)
 for(let i=0;i<=6;i++)k.box(1,(i/6-.5)*W*1.97,.35,0,.55,8.6,.9,CREAM);for(const s of [-V+.5,V-.5])k.box(2,s,.3,0,1,9.6,.8,CREAM)
 k.box(2,0,1.1,3.1,V*1.7,.12,2.1,0x9c4a43);k.sign(2,0,.5,6.6,'교내서점',1.3,'#3f6aa8');k.door(2,0,.1,{w:3.4,canopy:0,known:true})
}
// 301 구조실험동: 회색 도장 실험동, 큰 녹슨 철문
designs[10]=k=>{
 k.mass(k.p,0,[13,13,14.5,14.5],{all:'gray/sparse/3.9',3:'gray/pair/3.9'},{roof:0x8f9598});k.box(3,0,.2,0,5.4,6.6,.25,0x8d4a33);for(const s of [-1.8,0,1.8])k.box(3,s,.36,0,.12,6.6,.1,0x6e3827)
 k.box(3,0,1,6.8,6.4,.2,2,0x8d4a33);k.sign(3,0,.3,11,'구조실험동',1.2,'#5b6468');k.door(0,3,0,{w:2.2})
}
// 516 경제통상관(국제관): 회색 석재 11층, 세로 창, 아래 두 층은 유리, 북쪽 가운데 발코니
designs[11]=k=>{
 k.mass(k.pull(3,1.6),0,8.4,{all:'smoke/cw/4.2'},{cope:null});k.mass(k.p,8.4,47,{all:'granite/slit/3.75'},{roof:0x9b9d98,soffit:0xb9bbb7})
 const W=E(k,5);strip(k,5,-3.4,3.4,12,43,'smoke/blank',.05);for(let y=12;y<43;y+=3.75)rail(k,5,0,y,6.8,1.1,0xd5d5cf)
 k.columns(3,[-.9,-.45,0,.45,.9].map(f=>f*E(k,3)),-.6,0,8.5,1,0xc6c6c0,false);k.door(5,W-6,0,{w:4,canopy:3,path:7});k.mass(k.rect(3,-9,9,-7,-16),47,51,'metal/blank')
}
// 419 금정회관: 붉은 벽돌, 기와색 모임지붕, 앞면 아치창
designs[12]=k=>{
 const W=E(k,0);k.mass(k.p,0,8.4,{all:'brick/bays/4.2',0:'brick/blank'},{cope:null});k.hip(k.p,8.4,3.2,0x6d5a4b,.45,1.6)
 const g=k.rect(0,-6,6,3.4,-3);k.mass(g,0,9.6,'brick/blank',{cope:null});k.hip(g,9.6,2.6,0x6d5a4b,.1,1.4)
 k.box(0,0,3.6,1.2,3.4,5,.2,0x5f7f90,glassBox);for(const s of [-1.9,1.9])k.box(0,s,3.6,0,.4,6.4,.4,CREAM);k.box(0,0,3.6,6.2,4.2,.4,.4,CREAM);k.box(0,0,5.4,3.3,7,.35,3.6,CREAM);k.columns(0,[-3,3],6.6,0,3.3,.5,CREAM);k.door(0,0,3.6,{w:3,canopy:0,known:true,path:5})
}
// 208 기계기술연구동: 2025년 새 외벽. 흰 석재 띠와 어두운 가로창 4층
designs[13]=k=>{
 k.mass(k.p,0,15.6,{all:'wtile/ribbon/3.8',0:[[.9,'conc/blank'],[15.6,'wtile/ribbon/3.7']]},{cope:0x5b6165});const W=E(k,0)
 k.mass(k.rect(0,-W+18,-W+24,.7,-3),0,17,'slate/strip/3.8');bands(k,0,-W+24,W,4.6,12.2,3.8,.35,0x4e555a,.18);k.door(0,-W+21,.7,{w:3.6,canopy:2.4,known:true});k.door(6,6,0,{main:false})
}
// 205 대학본부: 밝은 분홍빛 석재 4층 날개, 가운데 10층 탑과 파란 세로 유리
designs[14]=k=>{
 k.mass(k.p,0,16.6,{all:[[4.6,'stone/bays/4.6'],[16.6,'stone/pair/4']]},{cope:0xd9d0c4,roof:0xa9a396});const j=8,W=E(k,8)
 const mid=k.rect(4,-15,9,-5,-27);k.mass(mid,16.6,41,{all:'stone/pair/3.75'},{cope:0xd9d0c4});const T=k.rect(4,-10,4,-7.5,-24.5);k.mass(T,41,46.5,'stone/slit/4.5',{cope:0xd9d0c4})
 for(const q of [0,2]){strip(k,q,-2.6,2.6,16.6,44,'cobalt/cw/3.75',.4,mid);for(const s of [-3.1,3.1])k.box(q,s,.5,16.6,.8,29,.9,0xd6cbbd,cube,mid)}
 k.box(10,0,1.6,5,E(k,10)*2+4,.6,5.2,0xd3c9bb);k.columns(10,[-E(k,10)-1,E(k,10)+1],3.4,0,5,.9,0xd3c9bb,false);k.door(10,0,0,{w:4.6,h:3.2,canopy:0,known:true,path:11})
 k.door(4,0,0,{w:4.4,canopy:3.4,main:false});bands(k,2,-E(k,2),E(k,2),4.8,4.8,1,.5,0xd9d0c4);bands(k,4,-E(k,4),E(k,4),4.8,4.8,1,.5,0xd9d0c4);bands(k,12,-E(k,12),E(k,12),4.8,4.8,1,.5,0xd9d0c4);bands(k,8,-W,W,4.8,4.8,1,.5,0xd9d0c4)
}
// 310 문창회관: 흰 5층, 나무색 계단탑, 층층 발코니, 1층 비스듬한 버팀기둥
designs[15]=k=>{
 const W=E(k,7),S=E(k,6);k.mass(k.p,0,19.4,{all:'paint/wide/3.8',6:'paint/bays/3.8',7:'paint/bays/3.8'},{cope:WHITE})
 k.mass(k.rect(4,-E(k,4)+20,-E(k,4)+28,1.2,-6),0,22.5,'tan/strip/3.8');for(let y=4;y<19;y+=3.8){rail(k,4,E(k,4)-9,y,14,1.9);rail(k,6,0,y,S*1.5,1.7)}
 k.mass(k.rect(6,-S+1,S-1,3,-1),3.6,6.6,'paint/blank',{cope:WHITE});k.sign(6,0,3.2,5.1,'건강증진센터',1.7,'#28343a');for(const s of [-S+1,0,S-1])k.columns(6,[s],2.4,0,3.7,.5,WHITE,false)
 for(let s=6;s<20;s+=4.6)k.brace(4,E(k,4)-s,0,E(k,4)-s-2.6,4,1.4,.5,WHITE);k.door(6,3,0,{w:4,canopy:0,known:true});k.door(4,E(k,4)-8,0,{main:false,w:4})
}
// 703 미술관: 폭이 제각각인 은회색 금속판 4층, 세로 유리 계단실
designs[16]=k=>{
 k.mass(k.p,0,15.4,{all:'silver/pair/3.7',7:'silver/bays/3.7',9:'silver/bays/3.7'},{cope:0xa3abb0});const W=E(k,7)
 for(let i=0;i<34;i++)if(i%5!==2)k.box(7,(i/33-.5)*W*1.94,.14,(i%4)*3.7+.1,.55,2.4+(i%3)*.8,.14,[0x9aa5ab,0xc7cdd0,0x7f8a90][i%3])
 k.mass(k.rect(7,4,8.5,.9,-6),0,18.8,'silver/blank');strip(k,7,5,6.6,1.5,17.6,'teal/cw/3.7',1.02);k.door(7,2,0,{w:3,canopy:2,known:true});k.door(9,0,0,{main:false})
}
// 412·413 박물관: 거친 화강석, 청록빛 회색 박공지붕, 긴 파란 창, 네모 석탑
const museum=(k,j,blocks,tower)=>{
 k.mass(k.p,0,7,{all:'rock/bays/3.6'},{cope:0xb3a68f});for(const [q,a,b,d] of blocks){const r=k.rect(q,a,b,0,-d);k.gable(r,0,7,3.4,0x5e7478,.5)}
 const t=k.rect(...tower);k.mass(t,0,14.5,'rock/slit/7',{cope:0xb3a68f});for(let i=0;i<4;i++)k.box(i,0,-.2,14.4,1.6,1,.6,0xa3957d,cube,t)
}
designs[17]=k=>{const L=E(k,0);museum(k,0,[[0,-L,L,9],[7,-E(k,7),E(k,7),9],[3,-E(k,3),E(k,3),9]],[7,-E(k,7),-E(k,7)+4.4,.6,-3.8]);strip(k,7,-1,4.4,.8,6,'cobalt/cw/3',.15);k.door(5,0,0,{w:2.6,canopy:1.2,known:true});k.door(4,0,0,{main:false})}
designs[18]=k=>{museum(k,5,[[5,-E(k,5),E(k,5),8]],[5,-E(k,5),-E(k,5)+4.2,.6,-3.6]);strip(k,0,-2.2,2.2,.8,7,'cobalt/cw/3',.4);k.door(3,0,0,{w:2.4,canopy:1})}
// 509 박물관별관: 갈색 막돌, 아치창, 주황 나무문
designs[19]=k=>{
 k.mass(k.p,0,7.4,'rock/slit/3.7',{cope:0x8a7a66,roof:0x8d8376});const W=E(k,3);for(const s of [-W*.6,0,W*.6]){k.box(3,s,.1,.2,1.7,2.3,.2,0xb55a2a);k.box(3,s,.1,4,1.3,2,.16,0x3c5877);k.box(3,s,.1,5.9,1.3,.5,.18,0x3c5877,pole)}
 k.door(3,W*.3,0,{w:1.8,canopy:0,trim:0xb55a2a,known:true})
}
// 609 법학관: 흰 콘크리트 4층, 긴 처마와 복도 난간
designs[20]=k=>{
 k.mass(k.p,0,15.6,{all:'cream/ribbon/3.8',5:'cream/blank',7:'cream/blank',0:'cream/pair/3.8'},{cope:CREAM});const W=E(k,3);for(let y=3.9;y<16;y+=3.9)rail(k,3,0,y,W*1.96,1.6,CREAM,.9);k.box(3,0,1.1,15.5,W*2+1,.4,2.6,CREAM)
 for(let i=0;i<=9;i++)k.box(3,(i/9-.5)*W*1.94,1.4,0,.4,15.5,.4,CREAM);k.mass(k.rect(6,-4,4,.8,-6),0,18.6,'cream/blank');strip(k,6,-1,1,1,18,'aqua/cw/3.8',1);k.door(3,-6,0,{w:3.6,canopy:0,known:true});k.sign(3,W-7,2.5,16.6,'609 법학관',1.3,'#59646a')
}
// 315·316 자유관: 흰 14층 기숙사, 도로 쪽 끝면의 파란 세로 유리
const jayu=(end,h)=>k=>{
 k.mass(k.p,0,h,{all:[[7.6,'granite/wide/3.8'],[h,'wtile/pair/2.95']]});const W=E(k,end);k.mass(k.rect(end,-W*.1,W+.2,.5,-6),7.6,h+2.4,{all:'vblue/blank',0:'cobalt/cw/2.95'},{cope:0x2d62a0})
 strip(k,end,-W+1,-W*.1-1,8,h,'wtile/sparse/2.95',.1);k.mass(k.rect(7,-7,7,-2,-9),h,h+4,'wtile/blank');k.door(3,0,0,{w:4,canopy:3})
}
designs[21]=jayu(0,45);designs[22]=jayu(0,45);designs[23]=k=>{const h=45;k.mass(k.p,0,h,{all:[[7.6,'granite/wide/3.8'],[h,'wtile/pair/2.95']]});const W=E(k,1);strip(k,1,W-6,W-1,7,h+2,'cobalt/cw/2.95',.6);strip(k,0,2,7,7.6,h+2,'cobalt/cw/2.95',.5);k.door(3,0,0,{w:4,canopy:3})}
// 421 사회관: 흰 5층, 긴 가로창, 서쪽 모서리 7층 탑과 둥근 황토색 발코니
designs[24]=k=>{
 k.mass(k.p,0,19.6,{all:'cream/ribbon/3.8',15:'cream/blank'},{cope:WHITE});const end=k.pick(8,9,10,11,12).slice(0,4);const t=k.rect(11,-E(k,11),E(k,11),0,-15);k.mass(t,0,27,{all:'cream/wide/3.8',0:'cream/sparse/3.8'},{cope:WHITE})
 const c=k.edge(9).at(0,.2);for(let y=4;y<23;y+=3.8)k.box(9,0,0,y,.1,.1,.1,0xc9a875);k.drum(c,2.7,2.7,0,26,'sand/ribbon/3.8',{sides:28,cope:0xc9a875})
 for(let i=0;i<14;i++)k.box(12,(i/13-.5)*E(k,12)*1.9,.25,0,.35,19.4,.6,WHITE);k.door(11,3,0,{w:4,canopy:2.4,known:true});k.door(2,0,0,{main:false})
}
// 508 산학협동관: 밝은 석재 격자와 짙은 창 9층, 가운데 유리면
designs[25]=k=>{
 k.mass(k.p,0,35.5,{all:[[4.2,'smoke/cw/4.2'],[35.5,'granite/bays/3.9']],0:[[4.2,'smoke/cw/4.2'],[35.5,'aquaw/bays/3.9']]});const W=E(k,0),V=E(k,1);strip(k,0,-W+1,-W+7,4.2,37,'aqua/cw/3.9',.5);strip(k,1,-V+1,-V+6,4.2,37,'aqua/cw/3.9',.5)
 k.mass(k.rect(0,-W+8,W-8,-8,-22),35.5,40,'metal/blank');k.columns(0,[-.8,-.4,0,.4,.8].map(f=>f*W),.2,0,4.3,.9,0xc9cbc7,false);k.door(0,0,0,{w:5,h:3,canopy:3.4,known:true,path:7})
}
// 514 경영관(상학관): 도로 쪽은 밝은 회색 타일과 파란 가로창, 안쪽 동은 붉은 벽돌과 흰 판
designs[26]=k=>{k.mass(k.p,0,19,{all:'skyw/ribbon/3.7',4:'skyw/sparse/3.7'},{cope:WHITE});k.mass(k.rect(5,-6,7,.2,-9),0,14,'skyw/wide/3.7');strip(k,9,-4,1,1,20,'cobalt/cw/3.7',.4);k.door(9,-1.5,.4,{w:4,canopy:2.6});k.door(13,0,0,{main:false})}
designs[27]=k=>{
// 경영관 B동. 남서쪽 도로에 면한 흰 끝벽, 붉은 가로띠, 개방 계단과 안마당 연결부
 const h=18.6,w=E(k,5)
 k.mass(k.p,0,h,{all:'wtile/wide/3.7',5:'paint/blank',3:'paint/blank',0:'wtile/ribbon/3.7',13:'wtile/blank'},{cope:WHITE})
 for(const j of [1,2,3,4,5,6,7,8])k.box(j,0,.095,4.11,E(k,j)*2+.09,.63,.21,0xa94a4a)
 for(const j of [6,8]){
 const W=E(k,j)
 k.fins(j,-W+.21,W-.21,6,0,h,.48,.48,.22,WHITE)
 }
 for(let y=1.16;y<18;y+=3.7){
 k.box(5,-1.27,.19,y,1.86,1.86,.14,0x809397,glassBox)
 k.frame(5,-2.29,-.25,y-.1,2.02,.1,.21,.29,WHITE)
 k.box(5,-1.26,.34,y,.06,1.88,.08,WHITE)
 k.box(5,-1.26,.34,y+1.26,1.96,.08,.09,WHITE)
 }
 for(let y=3.7;y<17;y+=3.7){
 k.box(5,-w+1.45,1.08,y,3.04,.21,2.35,WHITE)
 k.box(5,-w+.48,2.11,y+.17,1.12,1.32,.27,WHITE)
 k.box(5,-w+2.8,2.12,y,.23,3.7,.27,WHITE)
 }
 k.mass(k.rect(0,-4,4,.8,-5),0,20.6,'wtile/strip/3.7')
 k.door(0,0,.8,{canopy:2.4})
 k.door(5,-w+1.48,0,{w:2.48,canopy:0,main:false})
}
// 420 새벽벌도서관: 흰 콘크리트, 기둥 위로 내민 팔각 유리 열람실, 조형물 붙은 벽탑, 넓은 계단
designs[28]=k=>{
 k.mass(k.p,0,16.4,{all:'conc/wide/4',13:'conc/bays/4',0:'conc/bays/4'},{cope:0xd9d6cc,roof:0xc4c2b8});const W=E(k,10)
 const bay=[[-11,0],[-11,5],[-7,9],[6,9],[10,5],[10,0]].map(([s,o])=>k.edge(10).at(s-3,o));k.mass(bay,8.4,18.6,{all:'conc/cwband/4.6',5:null},{cope:0xe2e0d8,soffit:0xcfccc2,roof:0xc4c2b8})
 k.box(10,-4,4.6,16.9,23,.5,9.8,0xdedcd3);for(const [s,o] of [[-13,4.2],[-9,7.6],[-3,7.8],[2,7.6],[6,4.2]])k.columns(10,[s],o,0,8.5,1.1,0xd2cfc4)
 k.mass(k.rect(10,-W-1,-W+4,2.6,-3),0,21,'conc/blank',{cope:0xc9c0a4});k.box(10,-W+1.5,2.75,16,2.4,2.6,.3,0xa89b75,pole)
 // 남서쪽: 가는 세로창 띠가 있는 상자가 앞으로 나와 있고 아래 두 층은 가로창
 const V=E(k,5),r=k.rect(5,-V+2,V-2,2.2,-6);k.mass(r,9.4,18.4,{all:'conc/slit/4.4'},{cope:0xe2e0d8,soffit:0xcfccc2});for(const y of [4.2,8.9])k.box(5,0,1.3,y,V*2-3,.5,2.6,0xdedcd3);for(let i=0;i<=5;i++)k.box(5,(i/5-.5)*(V*2-4),1,0,.5,9.4,1.6,0xd2cfc4)
 k.door(10,-3,.1,{w:7,h:3.2,canopy:0,known:true,path:14});k.stairs(10,-14,8,9.4,8,0xb7b0a2);k.door(5,0,0,{main:false,w:4,canopy:3});k.sign(0,4,.3,15,'새벽벌도서관',1.8,'#59646a')
}
// 415 샛벌회관: 흰 벽과 유리의 2층, 위쪽 주황 타일 띠와 네모 탑
designs[29]=k=>{const W=E(k,0),V=E(k,1);k.mass(k.p,0,7.6,{all:'paint/wide/3.8',0:'skyw/cw/3.8'},{cope:WHITE});k.mass(k.rect(0,-W,W*.35,.1,-8),7.6,9.6,'orange/blank',{cope:null});k.mass(k.rect(0,W*.4,W,.5,-4),0,10.6,'conc/blank');k.door(0,0,0,{w:3.6,canopy:2.4,known:true});k.frame(1,-3,3,0,3.6,.35,1,.5,0xe0a02c);k.door(1,0,.1,{main:false,canopy:0})}
// 416 생물관: 크림색 4층, 가로창과 배관, 간판이 붙은 계단실 벽
designs[30]=k=>{
 k.mass(k.p,0,15.4,{all:'cream/ribbon/3.7',6:'cream/blank',3:'cream/blank'},{cope:CREAM});const W=E(k,7);k.mass(k.rect(7,2,7.4,.7,-4),0,17.4,'cream/blank');for(let i=0;i<12;i++)k.box(7,(i/11-.5)*W*1.92,.2,0,.3,15.2,.5,CREAM);for(const s of [-W+9,-W+9.6,-3,-2.4])k.box(7,s,.55,0,.3,15,.3,0xc3c5c2,pole)
 for(let y=4;y<15;y+=3.7)rail(k,7,-W+3,y,5.4,1.6,CREAM);k.sign(7,4.7,.85,15.9,'416 생물관',1.2,'#6b6558');k.door(7,-2,0,{w:3.4,canopy:2.4});k.door(5,0,0,{main:false})
}
// 602 생활과학관 강의동: 흰 벽 4층 위에 적갈색 경사 지붕층, 1층 상점
designs[31]=k=>{
 k.mass(k.p,0,15.4,{all:[[4,'dark/shop/4'],[15.4,'paint/pair/3.8']],1:'paint/wide/3.8',3:'paint/wide/3.8'},{cope:0x797372})
 k.hip(k.p,15.4,4.3,0x544546,.92,.47)
 k.mass(k.rect(2,-6.39,6.39,.18,-4.14),15.4,19.76,'copper/blank',{cope:0x634e49})
 k.box(2,0,.34,17.1,6.6,.52,.12,0x282429,glassBox)
 k.sign(2,0,.36,18.92,'생활과학관 강의동',.65,'#d0ced0',k.p,7.6)
 k.box(2,0,.28,3.77,12.65,.31,.54,0x489ca4)
 k.box(2,0,.31,4.03,12.65,.16,.59,0x9bccb9)
 for(const j of [1,2,3]){
  const L=E(k,j),n=Math.round(2*L/(j===2?3.1:5.4))
  for(let t=0;t<n;t++)for(const y of [4.87,8.67,12.47]){
   const s=L*((2*t+1)/n-1)
   k.box(j,s,.25,y,(j===2?2.4:4.86),.16,.63,0x919292)
   k.box(j,s,.21,y+1.8,(j===2?2.4:4.86),.13,.54,0xb3b5b6)
  }
 }
 k.box(3,-13,1.6,3.62,8.6,.2,3.25,0x91a5ac,glassBox)
 k.door(3,-13,0,{w:5.6,h:3.13,canopy:0,known:true})
 k.door(2,0,.24,{w:3.4,canopy:0,main:false})
}
// 407 선박예인수조연구동: 흰 긴 실험동, 앞면 파란 띠
designs[32]=k=>{k.mass(k.p,0,9.6,{all:'paint/sparse/4.8'},{cope:WHITE});const ends=[1,3];k.gable(k.p,0,9.6,1.8,0xb7bdbd,.3);for(const j of ends){const W=E(k,j);k.box(j,0,.1,0,W*2,12,.3,WHITE);for(const y of [4.6,5.6,6.6])k.box(j,0,.28,y,W*2,.42,.05,0x4b78a8);k.box(j,0,.3,0,3.6,4.2,.1,0x7e868a)}k.sign(1,0,.4,8.6,'선박예인수조연구동',1.4,'#3a65a0');k.door(1,0,.35,{w:3,canopy:1.4,known:true})}
// 422 성학관: 밝은 석재 8층, 파란 가로창, 비스듬한 막힌 옆벽
designs[33]=k=>{k.mass(k.p,0,30.4,{all:'skyw/ribbon/3.75',3:'granite/blank',13:'granite/ribbon/3.75',hole:'skyw/wide/3.75'},{holes:D.buildings[33][3],cope:0xd3d1c8});const W=E(k,4);bands(k,4,-W,W,3.9,30,3.75,.35,0xd6d2c6,.2);k.mass(k.rect(4,-W-.6,-W+3,.8,-8),0,31.4,'granite/blank');k.door(4,-6,0,{w:4.4,canopy:3,path:7})}
// 111 실험폐기물처리장: 흰 칠 벽돌 2층, 짙은 초록 창틀
designs[34]=k=>{k.mass(k.p,0,8,{all:'wbrick/wide/4',5:'brick/wide/4',7:'brick/wide/4'},{cope:0xcfcfc8});for(const [s,w] of [[-4,.35],[-3.3,.35]])k.box(4,s,.5,0,w,7.6,w,0xdadcd8,pole);k.door(1,0,0,{w:3,canopy:2})}
// 603 생활과학관 연구동: 흰 5층, 큰 창과 층마다 가는 턱
designs[35]=k=>{k.mass(k.p,0,19,{all:'skyw/wide/3.7',1:'paint/blank',7:'paint/blank'},{cope:WHITE});const W=E(k,3);bands(k,3,-W,W,3.8,18.5,3.7,.4,WHITE,.2);bands(k,0,-E(k,0),E(k,0),3.8,18.5,3.7,.4,WHITE,.2);k.mass(k.rect(4,-E(k,4),E(k,4),.4,-5),0,21,'paint/slit/3.7');k.sign(4,0,.6,19.6,'603',1.6,'#59646a');const L=E(k,2)
 k.box(2,0,1.92,4.76,9,.64,4.08,0x565c64)
 k.columns(2,[-3.91,3.91],3.54,0,4.81,.33,0xbfc1bd,false)
 k.box(2,0,.12,7.28,6.4,2.96,.39,0xe7e6e0)
 k.sign(2,0,.37,8.61,'생활과학관',.7,'#394f79',k.p,4.27)
 for(const y of [4.2,8,11.8,15.6])k.box(2,0,.24,y,2*L,.17,.66,0xa5a8aa)
 k.door(2,0,.26,{w:5.87,h:3.27,canopy:0,y:1.2,known:true,path:10})
 k.box(2,0,2,.03,9,1.17,4,0xb9bcb9)
 k.stairs(2,-4.5,4.5,4,8,0xb7b6ae,.37)
 k.door(3,4,0,{w:3.6,canopy:2.6,main:false})}
// 503 약학관. 흰 판과 유리 띠. 북쪽 동은 기둥 위에 띄운 3층, 남쪽은 10층
const pharm=(k,j)=>{const W=E(k,j);k.mass(k.p,4.4,16.4,{all:'wtile/blank',[j]:[[8,'aquaw/ribbon/3.8'],[16.4,'skyw/ribbon/3.9']]},{soffit:0xd9dcda});k.mass(k.rect(j,0,W,-4,-9),0,4.4,'paint/shop/4.4',{cope:null})}
designs[36]=k=>{k.mass(k.p,0,12.4,{all:'wtile/pair/4',0:'wtile/ribbon/4'},{cope:WHITE});k.door(0,0,0,{canopy:1.6})}
designs[38]=k=>{
 const W=E(k,2),a=E(k,3);k.mass(k.p,4.4,16.4,{all:'wtile/blank',2:[[8.6,'aquaw/ribbon/3.8'],[16.4,'skyw/ribbon/3.9']],3:'wtile/sparse/3.9'},{soffit:0xd9dcda});k.columns(3,[-.9,-.6,-.3,0,.3,.6,.9].map(f=>f*a),-.7,0,4.5,.8,WHITE,false);k.columns(1,[-.8,0,.8].map(f=>f*E(k,1)),-.7,0,4.5,.8,WHITE,false);k.mass(k.rect(3,-6,8,-3,-10),0,4.4,'paint/shop/4.4',{cope:null})
 // 서쪽 끝: 파란 유리 계단실과 회색 테 현관
 strip(k,2,W*.25,W*.62,4.4,16.8,'sky/cw/3.9',.5);k.frame(2,W*.02,W*.8,0,5.4,.8,2.4,1.2,0x8f999e);k.columns(2,[-W+.6,-W*.45],-.7,0,4.5,.8,WHITE,false);k.sign(2,-W*.35,.3,15.4,'503 약학관',1.4,'#59646a');k.open(k.rect(3,-a,-7,.2,-12),k.rect(2,-W,W,.2,-4));k.mass(k.rect(2,W*.05,W*.78,-.6,-3),0,4.4,'azure/cw/4.4',{cope:null});k.door(2,W*.41,-.5,{canopy:0,w:3.4,known:true,path:7})
}
designs[37]=k=>{const W=E(k,2);k.mass(k.pull(2,1.8),0,4.6,{all:'azure/cw/4.6',1:'conc/blank'},{cope:null});k.mass(k.p,4.6,20,{all:'wtile/ribbon/3.8',1:'granite/blank',2:[[5.6,'granite/blank'],[12.4,'azure/cw/3.6'],[20,'wtile/ribbon/3.8']]},{soffit:0xc9cbc8});k.columns(1,[-.7,.7].map(f=>f*E(k,1)),1.6,0,5,1,0xb9b3a6,false);k.box(1,0,1,4.9,E(k,1)*2,1.2,3.6,0xc2bdb0);k.mass(k.rect(2,-W+8,-W+15,2.6,-1),0,4,'paint/cw/4',{cope:WHITE});k.columns(2,[-W+2,0,W*.5,W-2],-.5,0,4.7,.7,0xc9cbc8,false);k.open(k.rect(2,-W,W,.2,-1.7));k.door(2,-W+11.5,2.7,{canopy:0,w:4,known:true})}
designs[39]=k=>{k.mass(k.p,0,38,{all:[[4.6,'aqua/cw/4.6'],[38,'skyw/pair/3.7']]},{cope:WHITE});const W=E(k,5);k.crown(k.rect(5,-W,W,-1,-12),38,2.6,.5,WHITE,8);for(let y=8;y<38;y+=3.7)rail(k,4,0,y,E(k,4)*1.3,1.5);k.door(5,0,0,{w:5,canopy:3,path:6})}
// 110 에너지분야실험실(담장에 가림): 크림색 단층 실험동
designs[40]=k=>{k.mass(k.p,0,[5.6,6.8,6.8,5.6],{all:'cream/hall/5'},{roof:0xa8a79c});k.box(1,2,.15,0,4,4,.2,0x6f7a72);k.door(2,0,0,{w:2.6,canopy:1})}
// 601 예술관(숲에 가림): 흰 벽과 붉은 벽돌이 번갈아 나오는 3~4층 ㄷ자
designs[41]=k=>{
 k.mass(k.p,0,12.2,{all:'paint/wide/3.8',3:'brick/bays/3.8',40:'brick/bays/3.8',25:'brick/bays/3.8',34:'brick/bays/3.8'},{cope:WHITE});k.mass(k.rect(3,-E(k,3),E(k,3),-.2,-13),12.2,16,'paint/ribbon/3.8');k.mass(k.rect(22,-E(k,22),E(k,22),.2,-9),0,15.4,'brick/slit/3.8')
 k.mass(k.rect(41,-E(k,41),E(k,41),.2,-10),0,15,'paint/bays/3.8');k.door(34,2,0,{w:4,canopy:3});k.door(22,0,.2,{main:false});k.sign(41,0,.5,13.6,'601 예술관',1.2,'#59646a')
}
// 202 운죽정(대숲에 가림): 검은 처마, 유리벽, 나무 데크가 있는 2층 쉼터
designs[42]=k=>{k.mass(k.p,0,6.8,{all:'cream/shop/3.4',1:'smoke/cw/3.4'},{eave:1.5,thick:.4,eaveColor:0x4a4f52,roof:0x5a5f61});const W=E(k,1);k.deck(k.rect(1,-W-1,W+1,4.6,.1),.5,0x8a6a4c);for(let i=0;i<=8;i++)k.box(1,(i/8-.5)*(W*2+1.6),4.5,.5,.1,1,.1,0x6b4e38);k.box(1,0,4.5,1.45,W*2+1.8,.1,.12,0x6b4e38);k.door(1,0,0,{w:3.4,canopy:0})}
// 713 웅비관 B동: 흰 격자에 청록 창 14층, 오목하게 꺾인 유리 저층부
designs[43]=k=>{
 k.mass(k.p,0,9.4,{all:'aqua/cw/3.1',2:'paint/dorm/3.1',1:'paint/dorm/3.1',3:'paint/dorm/3.1'},{cope:WHITE});const L=E(k,2),W=E(k,1),V=E(k,3)
 for(const [j,a,b] of [[2,-L,L],[1,-W,W-13]]){const r=k.rect(j,a,b,0,-13);k.mass(r,9.4,45,{all:'aquaw/grid/3.05',1:'paint/blank',3:'paint/blank',0:'aquaw/grid/3.05'},{cope:WHITE})
 for(const s of [0,2])bands(k,s,-E(k,s,r),E(k,s,r),9.4,45,3.05,.8,WHITE,.18,r)}
 for(let y=6;y<45;y+=3.05){k.box(0,0,.9,y,5,.2,1.8,WHITE);k.box(0,0,1.8,y,5,1,.12,WHITE)}k.sign(1,W-6,.4,43,'웅비관',2,'#59646a');k.door(6,0,0,{w:5,h:3,canopy:3.4,known:true,path:7})
}
// 712 웅비관 A동: 흰 격자 13층, 굵은 기둥 필로티와 1층 편의점
designs[83]=k=>{
 const L=E(k,4),r=k.rect(4,-L,L,0,-13.5),B=E(k,3),q=k.rect(3,-B,B-13,0,-13.5);k.mass(r,9.6,45,{all:'aquaw/grid/3.05',1:'paint/blank',3:'paint/sparse/3.05'},{cope:WHITE,soffit:0xd7dad7});k.mass(q,9.6,45,{all:'aquaw/grid/3.05',1:'paint/blank',3:'paint/blank'},{cope:WHITE,soffit:0xd7dad7})
 for(const [poly,s] of [[r,0],[r,2],[q,0],[q,2]])bands(k,s,-E(k,s,poly),E(k,s,poly),9.6,45,3.05,.8,WHITE,.18,poly)
 k.mass(k.rect(4,L-24,L,-.6,-13),0,9.6,{all:'aqua/cw/3.2',0:[[3.6,'paint/shop/3.6'],[9.6,'aqua/cw/3']]},{cope:null});k.mass(k.rect(3,-B+3,B-14,-3,-12),0,9.6,'aqua/cw/3.2',{cope:null});for(let s=-L+1.2;s<L-25;s+=5.4)k.columns(4,[s],-.9,0,9.7,1,WHITE);for(let s=-L+1.2;s<L-25;s+=5.4)k.columns(4,[s],-12.4,0,9.7,1,WHITE)
 k.open(k.rect(4,-L,L-24.2,.3,-13.6));k.door(4,L-18,-.5,{w:6,canopy:1.4,known:true});k.sign(4,L-10,-.35,3.9,'GS25',1.1,'#2a7bbf')
}
// 707 음악관(숲에 가림): 막힌 콘크리트 벽과 비스듬한 유리 정면
designs[44]=k=>{k.mass(k.p,0,16.6,{all:'conc/slit/4',14:'conc/blank',5:'conc/blank',12:'conc/blank',7:'azure/cw/4',8:'azure/cw/4',9:'azure/cw/4'},{cope:0xd2cfc5});k.mass(k.rect(14,-14,14,.2,-16),16.6,23,{all:'conc/blank',0:'azure/cwband/3.6',2:'azure/cw/3.6'});for(let i=0;i<9;i++)k.box(14,(i/8-.5)*26,.6,4,.4,19,.8,0xd2cfc5);k.door(8,0,0,{w:4.4,canopy:3,path:7});k.sign(5,0,.3,13.6,'707 음악관',1.5,'#59646a')}
// 507 인덕관: 네 기둥과 삼각 박공의 흰 현관, 길게 뻗은 평지붕 회랑
designs[45]=k=>{
 k.mass(k.p,0,7.4,{all:'paint/bays/3.7',7:'paint/cw/3.7',6:'paint/cw/3.7'},{cope:WHITE});const r=k.rect(4,-4.6,4.6,4,-1);k.mass(r,5.2,6,'paint/blank',{cope:null,soffit:WHITE});k.gable(k.rect(5,-4.6,4.6,4,-1),1,6,.01,WHITE,0)
 for(const s of [-3.9,-1.4,1.4,3.9])k.columns(4,[s],3.5,0,5.2,.75,0xeeeeea);const e=k.edge(4);for(const o of [4,-1]){k.brace(4,-5,6,0,8.4,o,.4,WHITE);k.brace(4,5,6,0,8.4,o,.4,WHITE)}for(let i=0;i<6;i++)k.box(4,0,3.7,6+i*.4,9.2-i*1.6,.42,.3,0xe2e2dd)
 k.sign(4,0,4.3,5.6,'인덕관',.9,'#59646a');const s0=-E(k,4)-13;k.box(4,(s0-4.6)/2,2.4,3.6,-4.6-s0,.45,4,WHITE);for(let s=s0+.8;s<-5;s+=3.6)k.columns(4,[s],3.9,0,3.7,.4,0xeeeeea);k.door(4,0,0,{w:3.6,canopy:0,known:true})
}
// 306 인문관: 휘어진 흰 띠와 유리 5층, 남쪽 끝은 막힌 흰 벽, 굽은 쪽 기둥 현관
designs[46]=k=>{
 const g=5,base={all:'paint/cwband/3.8',0:'paint/blank',9:'paint/blank',10:'paint/blank'};k.mass(k.p,g,20.6,base,{cope:WHITE,roof:0xb9bab4,soffit:0xe2e2dd});for(const j of [1,2,3,4,5,12,13,14,15]){const W=E(k,j);bands(k,j,-W-.2,W+.2,g+.2,20.4,3.8,.6,WHITE,.3)}
 k.mass(k.rect(0,-E(k,0)-.6,E(k,0)+.6,.5,-3.4),0,22,'paint/blank',{cope:WHITE});const W=E(k,5),L=E(k,1)
 // 1층은 기둥만 남기고 뚫려 있고, 양 끝에 방이 있다.
 k.mass(k.rect(5,-W,-W+W*.55,-1.5,-11),0,g,'paint/cwband/5',{cope:null});k.mass(k.rect(5,W*.62,W,-1,-11),0,g,'paint/ribbon/5',{cope:null});k.mass(k.rect(1,-L+3,L-9,-1.5,-9),0,g,'paint/cwband/5',{cope:null})
 for(let s=-W+.6;s<W;s+=5.6)for(const o of [-.6,-10.6])k.columns(5,[s],o,0,g+.1,.7,WHITE,false);for(let i=0;i<=11;i++)k.box(5,(i/11-.5)*W*1.98,.3,g,.4,15.6,.6,WHITE);k.columns(2,[-4,4],-1,0,g,.8,WHITE);k.columns(3,[0],-1,0,g,.8,WHITE);k.columns(4,[0],-1,0,g,.8,WHITE)
 k.open(k.rect(5,-W*.44,W*.61,.4,-14));k.door(5,W*.62+3,-1.1,{main:false,w:4,canopy:0});k.door(5,-W*.44-5,-1.6,{w:4.4,canopy:0,known:true,path:9});k.sign(0,0,.7,18,'306 인문관',1.8,'#b9b9b3')
}
// 307 인문대교수연구동(숲에 가림): 흰 6층, 작은 창이 빼곡하고 층마다 꺾임
designs[47]=k=>{k.mass(k.p,0,23,{all:'paint/bays/3.6',4:'paint/blank',0:'paint/blank'},{cope:WHITE});k.mass(k.rect(13,-6,4,.9,-6),0,25.6,'paint/strip/3.6');bands(k,13,-E(k,13),E(k,13),3.8,22.4,3.6,.4,WHITE,.2);k.door(13,-1,.9,{w:4,canopy:2.6});k.door(5,0,0,{main:false})}
// 313 자연대연구실험동: 살구색 벽돌 4층, 가로창, 안쪽으로 살짝 꺾인 정면
designs[48]=k=>{k.mass(k.p,0,15,{all:'peach/ribbon/3.7',11:'peach/blank',16:'peach/blank',0:'peach/blank',5:'peach/blank'},{cope:0xb98360});for(const j of [6,7,10]){const W=E(k,j);bands(k,j,-W,W,3.8,14,3.7,.25,0xd9b59c,.35)}k.box(8,1,2,3.4,8,.3,4.4,0xd9c9b9);k.columns(8,[-2,4],3.8,0,3.4,.5,0xd9c9b9);k.door(8,1,0,{w:4,canopy:0,known:true})}
// 314 정보화교육관: 진회색·연회색 판 4층, 띄엄띄엄 가로창
designs[49]=k=>{k.mass(k.p,0,15.2,{all:'slate/wide/3.8',4:'silver/ribbon/3.8'},{cope:0x8d9498});const W=E(k,4);k.mass(k.rect(4,-W,-W+13,.25,-9),0,17.4,'slate/wide/3.8',{cope:0x6d7479});for(let y=1.6;y<15;y+=3.8)k.box(4,3,.08,y,W*2-16,.8,.12,0x5d656b);k.sign(4,-W+7,.5,16.4,'314 정보화교육관',1.2,'#e8eaea');k.mass(k.rect(4,1,5,.6,-5),0,18,'slate/strip/3.8');k.door(4,3,.6,{w:3.2,canopy:2,known:true})}
// 515 정보화본부: 파란 유리 상자 5층
designs[50]=k=>{k.mass(k.p,0,20.6,{all:'cobalt/cw/4',0:'conc/blank'},{cope:0x7ba2bc});for(const j of [1,4,5]){const W=E(k,j);bands(k,j,-W,W,4.1,20.4,4,.22,0xdde5e8,.28);for(let i=0;i<=5;i++)k.box(j,(i/5-.5)*W*1.98,.12,0,.2,20.4,.24,0xdde5e8)}k.door(4,-4,0,{w:3.6,canopy:2.6,known:true})}
// 201 제6공학관: 흰 5층, 가로창, 양 끝 막힌 벽, 북쪽 큰 계단
designs[51]=k=>{
 const W=E(k,3);k.mass(k.p,0,19.2,{all:'paint/ribbon/3.7',0:'paint/sparse/3.7',2:'paint/sparse/3.7'},{cope:WHITE});for(const s of [-1,1])k.mass(k.rect(3,s*W-(s>0?3.4:0),s*W+(s<0?3.4:0),.7,-7),0,20.6,'paint/blank',{cope:WHITE});for(let i=1;i<9;i++)k.box(3,(i/9-.5)*(W*2-7),.3,0,.4,19,.6,WHITE)
 k.box(3,0,2.6,5.2,10,.4,5,0x8b8f8e);k.columns(3,[-4,4],4.6,0,5.2,.6,WHITE,false);k.door(3,0,0,{w:5,h:3,canopy:0,known:true,path:8})
}
// 207 제10공학관: 깊은 격자창 8층, 1층 붉은 석재 띠, 가운데 높은 유리 현관
designs[52]=k=>{
 k.mass(k.p,0,30.6,{all:[[4,'redpanel/grid/4'],[30.6,'beige/grid/3.8']],0:'beige/pair/3.8',8:'beige/pair/3.8'},{cope:0xe0d6c2});for(const j of [3,5,7,9]){const W=E(k,j);bands(k,j,-W,W,4,30.4,3.8,.7,0xe0d6c2,.34);const n=Math.round(W*2/4.3);for(let i=0;i<=n;i++)k.box(j,(i/n-.5)*W*2,.35,4,.5,26.6,.7,0xe0d6c2)}
 const W=E(k,5);strip(k,5,-3,3,0,11.4,'smoke/cw/3.8',.9);k.box(5,0,2.2,3.7,8,.6,4.4,0x8c3b36);k.door(5,0,.9,{w:4.6,canopy:0,known:true,path:7});k.mass(k.rect(9,-9,9,-3,-10),30.6,34.6,'beige/blank')
}
// 206 제11공학관: 회갈색 6층, 끝벽의 작은 창, 짙은 붉은 문틀 현관
designs[53]=k=>{k.mass(k.p,0,23,{all:'cream/wide/3.7',3:'cream/sparse/3.7',1:'cream/sparse/3.7'},{cope:CREAM});const W=E(k,2),V=E(k,3);bands(k,2,-W,W,3.9,22.5,3.7,.5,CREAM,.3);bands(k,0,-W,W,3.9,22.5,3.7,.5,CREAM,.3);k.frame(3,-V+1,-V+10,0,5.4,1,3.4,1.8,0x7d4640);k.mass(k.rect(2,-4,4,1.2,-5),0,25,'cream/slit/3.7');k.door(2,0,1.2,{w:3.6,canopy:2.4,known:true});k.door(3,-V+5.5,0,{main:false,canopy:0})}
// 103 제12공학관: 흰 3층, 앞면에 어둡게 뚫린 두 칸
designs[54]=k=>{const W=E(k,0);k.mass(k.p,0,11,{all:'paint/wide/3.7',0:'paint/sparse/3.7'},{cope:WHITE});k.box(0,-W/2,.05,0,3.6,4,.15,0x2f3436);k.box(0,W/2,.05,0,4.4,4,.15,0x3b4144);k.door(3,-6,0,{canopy:2});k.sign(0,0,.3,9.6,'103',1.2,'#59646a')}
// 102 IT관: 청록 유리 저층부 5층, 짙은 회색 세로창 고층부. 지도 이름은 옛 제1부속공장
designs[56]=k=>{
 const W=E(k,0),L=E(k,3);k.mass(k.p,0,20,{all:'azure/cw/4',0:'cobalt/cw/4',2:'azure/cw/4'},{cope:0x7e989f});const t=k.rect(3,-L+9,L-3,-4,-24);k.mass(t,20,64,{all:'silver/strip/3.7'},{cope:0x9aa2a7});k.crown(t,64,3,.6,0x7b848b,8)
 k.frame(0,-W+1,-W+13,0,8,1.2,4,2,0x5f686d);k.open(k.rect(0,-W+2,-W+12,.3,-5));k.door(0,-W+7,0,{w:7,h:3.4,canopy:0,known:true,path:9})
}
// 308 제1물리관: 크림색 4층, 큰 창, 노란 발코니
designs[55]=k=>{k.mass(k.p,0,15.6,{all:'cream/bays/3.8',9:'cream/sparse/3.8'},{cope:CREAM});for(const j of [1,2,3,7]){const W=E(k,j);bands(k,j,-W,W,3.9,15,3.8,.4,CREAM,.3)}for(let y=7.6;y<15;y+=3.8){k.box(7,0,.9,y-.1,4,.2,1.8,CREAM);k.box(7,0,1.8,y,4,1,.12,0xd9b64a)}k.door(5,0,0,{w:3,canopy:2.4,known:true})}
// 309 제2물리관: 흰 4층, 주황 세로 기둥, 층마다 발코니
designs[60]=k=>{k.mass(k.p,0,15.8,{all:'paint/bays/3.8',2:'paint/sparse/3.8'},{cope:WHITE});const W=E(k,0),V=E(k,3);for(const s of [-V+7,V-7])k.box(3,s,.5,0,1.5,17,1.1,0xc98f5c);for(const s of [-W+5,W-5])k.box(0,s,.5,0,1.5,17,1.1,0xc98f5c);for(let y=3.9;y<15;y+=3.8)rail(k,3,0,y,9,1.7);k.door(3,0,0,{w:3.4,canopy:0,known:true});k.door(0,0,0,{main:false})}
// 417 제1사범관: 베이지 5층, 가로창, 촘촘한 세로 부재
designs[57]=k=>{k.mass(k.p,0,19,{all:'beige/ribbon/3.7',0:'beige/blank',2:'beige/blank'},{cope:0xe0d3b8});for(const j of [1]){const W=E(k,j);bands(k,j,-W,W,3.8,18.6,3.7,.6,0xe0d3b8,.32);for(let i=0;i<=16;i++)k.box(j,(i/16-.5)*W*1.98,.35,0,.28,19,.7,0xe0d3b8)}k.mass(k.rect(5,-E(k,5),E(k,5),.3,-4),0,21,'beige/slit/3.7');k.door(5,0,.3,{w:3.6,canopy:2.4});k.door(1,-4,0,{main:false,w:4,canopy:3})}
// 418 제2교수연구동: 베이지 4층 ㄴ자
designs[59]=k=>{k.mass(k.p,0,15.4,{all:'beige/wide/3.7',3:'beige/blank',6:'beige/blank'},{cope:0xe0d3b8});for(const j of [0,5,11,7]){const W=E(k,j);bands(k,j,-W,W,3.8,15,3.7,.5,0xe0d3b8,.3)}k.mass(k.rect(9,-E(k,9),E(k,9),.3,-5),0,17.4,'beige/slit/3.7');k.door(9,0,.3,{w:3.6,canopy:2.6})}
// 405 제2공학관: 흰 5층 가로창, 북동쪽 모서리는 기둥 위로 내민 팔각 유리실
designs[58]=k=>{
 k.mass(k.p,0,19.4,{all:'skyw/ribbon/3.75',1:'paint/blank',2:'paint/blank',3:'paint/ribbon/3.75'},{cope:WHITE});for(const j of [0,4]){const W=E(k,j);bands(k,j,-W,W,3.9,19,3.75,.5,WHITE,.35);for(let i=0;i<=12;i++)k.box(j,(i/12-.5)*W*1.98,.3,0,.35,19.2,.6,WHITE)}
 const W=E(k,5);strip(k,5,-W-1,W+1,8,19.6,'skyw/ribbon/3.75',2.6);k.box(5,0,1.2,7.5,W*2+3,.6,4,WHITE);k.columns(5,[-W+1,W-1],1.8,0,7.6,.9,WHITE);strip(k,5,-3,3,0,7.4,'smoke/cw/3.7',.2);k.mass(k.rect(8,-E(k,8),E(k,8),.5,-6),0,22,'paint/strip/3.75');k.door(5,0,.2,{w:4.4,canopy:0,known:true,path:6})
}
// 608 제2법학관: 회백색 5층, 세로 판이 촘촘한 정면, 붉은 벽돌 옆벽
designs[61]=k=>{k.mass(k.p,0,19.4,{all:'granite/wide/3.8',13:'brick/pair/3.8',9:'brick/blank',11:'brick/blank'},{cope:0xd9dad6});const W=E(k,10);k.fins(10,-W+.4,W-.4,22,3.6,15.8,.22,1.5,.8,0xdadcd9);bands(k,10,-W,W,3.6,19.4,15.8,1.7,0xdadcd9,.4);k.door(10,3,0,{w:4,canopy:2.6});k.sign(13,0,.3,17.8,'608',1.4,'#e9e9e4')}
// 701 제2사범관: 검붉은 벽돌 4층과 흰 원통 탑, 옥상 둥근 천문 돔
designs[62]=k=>{
 k.mass(k.p,0,15.4,{all:'brick/bays/3.8',0:'paint/ribbon/3.8',2:'paint/ribbon/3.8',28:'paint/ribbon/3.8',26:'paint/ribbon/3.8'},{cope:0x8d5a4a});const a=k.edge(21).at(0,-1),b=k.edge(16).at(0,-1);k.drum(a,5.2,5.2,0,21,'paint/blank',{sides:30});k.drum(b,4.2,4.2,0,18.4,'brick/slit/3.8',{sides:26})
 for(let i=0;i<5;i++)k.drum(b,3.8*Math.cos(i*.3),3.8*Math.cos(i*.3),18.4+Math.sin(i*.3)*3.8,18.4+Math.sin((i+1)*.3)*3.8,'silver/blank',{sides:22,cope:null,roof:0xd6dadb});strip(k,23,-1.8,1.8,1,15,'aqua/cw/3.8',.3);k.door(26,0,0,{w:3.6,canopy:2.6});k.door(20,0,0,{main:false})
}
// 105 제3공학관(융합기계관): 흰 5층 가로창, 둥근 모서리 계단실
designs[63]=k=>{k.mass(k.p,0,19,{all:'paint/ribbon/3.7',11:'paint/wide/3.7',15:'paint/blank',16:'paint/blank'},{cope:WHITE});for(const j of [4,14,11]){const W=E(k,j);bands(k,j,-W,W,3.8,18.8,3.7,.6,WHITE,.4);const n=Math.round(W/3.6);for(let i=0;i<=n;i++)k.box(j,(i/n-.5)*W*1.98,.35,0,.35,19,.7,WHITE)}k.mass(k.pick(5,6,7,4).length?k.rect(6,-3.4,3.4,.3,-7):k.p,0,21.6,'paint/strip/3.7');k.door(11,2,0,{w:3.6,canopy:2.4,known:true});k.door(4,0,0,{main:false,w:4})}
// 408 제5공학관: 베이지 2층, 콘크리트 격자 복도, 북쪽 끝 현관
designs[64]=k=>{k.mass(k.p,0,8.2,{all:'beige/wide/4'},{cope:0xd9cba9});for(const j of [2,6]){const W=E(k,j);if(W<6)continue;const n=Math.round(W*2/4);for(let i=0;i<=n;i++)k.box(j,(i/n-.5)*W*2,1.2,0,.35,8,.35,0xd3c5a6);bands(k,j,-W,W,4,8,4,1.5,0xd3c5a6,.35);for(let i=0;i<n;i++)k.brace(j,(i/n-.5)*W*2,4,((i+1)/n-.5)*W*2,8,1.2,.22,0xc9bb9c)}k.box(0,0,1.8,4,E(k,0)*1.6,.45,4,0xe0d5bb);k.columns(0,[-2.6,2.6],3.4,0,4,.5,0xe0d5bb,false);k.door(0,0,0,{w:3.4,canopy:0,known:true})}
// 406 제7공학관: 회백색 4층, 막힌 북쪽 벽과 뚫린 계단·복도
designs[65]=k=>{k.mass(k.p,0,16,{all:'granite/ribbon/3.8',0:'granite/blank',2:'conc/blank',6:'granite/blank'},{cope:0xd4d3cd});const W=E(k,1);const L=E(k,7);for(let y=3.9;y<16;y+=3.8)rail(k,2,0,y,E(k,2)*1.8,1.8,0xc9c7bf);k.columns(2,[-E(k,2)+.6,E(k,2)-.6],1.7,0,16,.5,0xc9c7bf,false);bands(k,7,-L,L,3.9,15.6,3.8,.4,0xd4d3cd,.25);k.sign(0,-1,.3,14.4,'406 제7공학관',1.3,'#59646a');k.door(2,0,0,{w:3.2,canopy:0,known:true});k.door(7,4,0,{main:false,w:3.6})}
// 107 제8공학관(항공관): 연보랏빛 흰 4층, 긴 가로창, 앞으로 나온 계단탑
designs[66]=k=>{k.mass(k.p,0,15.2,{all:'wtile/ribbon/3.7',5:'wtile/blank',7:'wtile/blank'},{cope:0xdfe0e6});for(const j of [0,4,6]){const W=E(k,j);bands(k,j,-W,W,3.8,15,3.7,.35,0xdfe0e6,.25)}k.mass(k.rect(2,-E(k,2),E(k,2),.6,-6),0,17.8,'wtile/pair/3.7');k.sign(2,0,.8,16.6,'107 제8공학관',1.1,'#59646a');k.door(4,E(k,4)-5,0,{w:4,h:3,canopy:3.4,known:true});k.door(6,0,0,{main:false})}
// 108 제9공학관: 갈색 벽돌 5층과 흰 기둥, 동쪽 끝은 흰 벽에 지그재그 비상계단
designs[67]=k=>{
 k.mass(k.p,0,19.4,{all:'copper/wide/3.8',1:'brick/wide/3.8',3:'brick/wide/3.8',2:'wtile/blank',0:'wtile/blank'},{cope:0xd9d9d4});for(const j of [1,3]){const W=E(k,j);for(const s of [-W+1,-W/3,W/3,W-1])k.box(j,s,.6,0,1.6,20.6,1.4,0xc9d0d4);for(const s of [-W*.66,W*.66])strip(k,j,s-2,s+2,3.8,19,'aqua/cwband/3.8',.3)}
 for(let y=3.8,i=0;y<19;y+=3.8,i++){k.box(2,1,1,y-.15,6,.25,2,0xe6e6e1);k.box(2,1,2,y,6,1.05,.14,0xe6e6e1);k.brace(2,i%2?-1.8:3.8,y-3.8,i%2?3.8:-1.8,y,1.3,.35,0xdcdcd6)}k.box(2,1,.1,0,6,19.4,.1,0x9a5a45);k.door(1,0,0,{w:5,h:3,canopy:3.2,known:true})
}
// 702 조소실: 흰 조립식 단층, 완만한 박공지붕 여러 채
designs[68]=k=>{k.mass(k.p,0,4.8,{all:'paint/wide/4.8'},{cope:WHITE,roof:0xd3d6d3});k.gable(k.rect(0,-E(k,0),E(k,0),0,-10),0,4.8,1.7,0xdadcd9,.5);k.gable(k.rect(17,-E(k,17),E(k,17),0,-7),0,4.8,1.3,0xb9a89c,.4);for(const s of [-8,2,9])k.box(0,s,.15,0,2.4,2.7,.16,0xa0a5a4);k.door(0,5,0,{w:2.4,canopy:1})}
// 704 조형관: 흰 기둥 위에 떠 있는 물결 모양 청록 유리와 가로 금속 살
designs[69]=k=>{
 const all={all:'aqua/cw/3.8',9:'wtile/wide/3.8',8:'wtile/wide/3.8',0:'wtile/wide/3.8',10:'wtile/blank',11:'wtile/blank'};k.mass(k.p,5.4,18.4,all,{cope:0xd5dadb,soffit:0xd7dad8});k.mass(k.rect(8,-4,E(k,8),-3,-9),0,5.4,'conc/shop/5.4',{cope:null})
 for(let j=13;j<k.p.length;j++){const W=E(k,j);for(let y=5.8;y<18.4;y+=(y>13?.55:1.27))k.box(j,0,.5,y,W*2+.5,.12,.5,0xc3cdd2)}k.columns(14,[-.92,-.6,-.28,.04,.36,.68,.95].map(f=>f*E(k,14)),-1.5,0,5.5,.8,WHITE);k.columns(19,[-.8,0,.8].map(f=>f*E(k,19)),-1.5,0,5.5,.8,WHITE)
 k.open(k.p);k.door(8,2,-2.95,{w:4,canopy:0});k.sign(14,-E(k,14)+7,.9,6.4,'704 조형관',1.2,'#59646a')
}
// 510 중앙도서관: 위로 갈수록 벌어지는 거대한 콘크리트 세로판 정면, 막힌 옆벽과 낮은 창
designs[70]=k=>{
 const j=11,W=E(k,j),n=k.notch(j,W-17,W-.6,11);k.mass(n,0,16.8,{all:[[4.6,'conc/ribbon/4.6'],[16.8,'conc/blank']],16:'conc/slit/4',[j]:[[4.8,'azure/cw/4.8'],[16.8,'cream/slit/4']],[j+1]:'smoke/cw/4.2',[j+2]:'smoke/cw/4.2',[j+3]:'smoke/cw/4.2'},{cope:null});k.mass(k.p,16.8,20.4,'conc/blank',{cope:0xd2cec2,roof:0x8f9c90,soffit:0x8c9294})
 for(const q of [9,3,16]){const V=E(k,q);k.box(q,0,.6,4.6,V*2,.5,1.5,0xcac6ba)}
 // 2025년 남쪽 정면: 아래는 유리, 위 세 층은 세로창과 보랏빛 타공판
 const a=-W,b=W-17.4;k.box(j,(a+b)/2,1.1,4.4,b-a+.8,1.7,2.4,0xc2b6a2);for(let y=8.9;y<17;y+=4)k.box(j,(a+b)/2,.45,y,b-a,.35,1.2,0xc9bfac);const m=Math.floor((b-a)/2.7);for(let i=0;i<=m;i++){k.box(j,a+(b-a)*i/m,.4,6,.22,11,.9,0xb9b3a6);if(i%6===3||i%7===1)for(let f=0;f<3;f++)k.box(j,a+(b-a)*(i+.5)/m,.35,6.2+f*3.9,1.5,3.3,.08,0xaea6c4)}
 k.box(j,0,.9,19,W*2+1.4,1.5,2.8,0xd2cec2);k.columns(j,[W-14.5,W-8,W-1.6],-.9,0,17,1.1,0xe8e8e4);strip(k,j,W-16.8,W-1,8.4,16.8,'smoke/cw/4.2',-6)
 k.open(k.rect(j,W-17,W-.6,.5,-11.2));k.door(j,W-9,-11,{w:9,h:3.6,canopy:0,known:true,path:20});k.sign(j,a+8,2.4,5.3,'510 중앙도서관',1.5,'#6d665a');k.door(3,0,0,{main:false,w:4,canopy:2.5})
}
// 414 지구관: 흰 띠와 주황 보·기둥 3층, 옥상 둥근 천문대
designs[71]=k=>{
 const W=E(k,1);k.mass(k.p,0,12,{all:'cream/ribbon/3.8',2:'peach/blank',0:'peach/blank'},{cope:0xc27d48});for(const j of [1,3])for(let i=0;i<=10;i++)k.box(j,(i/10-.5)*W*1.98,.45,0,.45,12.2,.9,0xc27d48);for(const j of [1,3]){k.box(j,0,.9,11.7,W*2+1.6,.9,2,0xc27d48);for(let i=0;i<10;i++)if(i%3===1)k.box(j,((i+.5)/10-.5)*W*1.98,.1,i%2?3.6:7.4,W*.17,1.1,.12,0xe0a94f)}
 const c=k.mid;k.drum(c,3.4,3.4,12.4,15,'cream/slit/2.6',{sides:24});for(let i=0;i<5;i++)k.drum(c,3.2*Math.cos(i*.31),3.2*Math.cos(i*.31),15+Math.sin(i*.31)*3.2,15+Math.sin((i+1)*.31)*3.2,'silver/blank',{sides:22,cope:null,roof:0x9ba7ab});k.sign(2,0,.3,10.6,'414 지구관',1.2,'#f2ede0');k.door(1,-6,0,{w:3.4,canopy:2.4,known:true})
}
// 715~717 진리관: 흰 8층 기숙사, 남쪽 끝의 청록 유리 계단실과 하늘색 발코니
const jinri=(h,tone)=>k=>{const W=E(k,2);k.mass(k.p,0,h,{all:'paint/dorm/3.05',2:'paint/blank'},{cope:WHITE});strip(k,2,-W+.2,1,.6,h+1.4,'aqua/cw/3.05',1);k.mass(k.rect(2,1,W+.1,.3,-3),0,h+2,'paint/blank');for(let y=3;y<h;y+=3.05){k.box(3,-E(k,3)+4,.6,y,6,.9,1.2,tone);k.box(1,E(k,1)-4,.6,y,6,.9,1.2,tone)}if(tone!==0x9fc8e0)k.mass(k.rect(3,-E(k,3)+9,-E(k,3)+17,.6,-4),0,h+1.6,'vblue/slit/3.05');k.sign(2,W/2+.6,.5,h+.4,'진리관',1.2,'#59646a');k.door(3,-E(k,3)+12,.6,{w:3,canopy:2.2})}
designs[72]=jinri(25.6,0x5d83b8);designs[73]=jinri(25.6,0x9fc8e0);designs[74]=jinri(25.6,0x9fc8e0)
// 410 선박충격·도장시험연구동: 회색 골강판, 위쪽 긴 유리 띠, 철문
designs[75]=k=>{const W=E(k,6);k.mass(k.p,0,9,{all:'metal/blank',0:'metal/sparse/4.5'},{cope:0x8f989c,roof:0x9aa2a5});strip(k,6,-W+1,W-1,5,7.4,'teal/cw/2.4',.12);k.box(6,W-3.4,.2,0,4.4,4.2,.2,0x8c9194);k.sign(6,0,.35,8.2,'선박충격·피로·도장 시험연구동',1,'#3a65a0');k.box(6,-W+4,.2,1.4,2,1.4,.16,0x9fb1b5);k.door(6,-1,0,{w:1.8,canopy:1.2})}
// 302 토조실험실: 크림색 뼈대 사이를 채운 붉은 벽돌 2층, 넓은 평지붕 처마
designs[76]=k=>{k.mass(k.p,0,7.8,{all:'brick/wide/3.8'},{eave:1.1,thick:.35,eaveColor:0xd7c9a4,roof:0x8c8a80});for(let j=0;j<6;j++){const W=E(k,j);if(W<2)continue;bands(k,j,-W,W,.4,7.6,3.6,.25,0xd8caa5,.45);const n=Math.max(1,Math.round(W*2/4.4));for(let i=0;i<=n;i++)k.box(j,(i/n-.5)*W*2,.1,0,.4,7.7,.3,0xd8caa5)}k.box(5,.5,.2,0,3,3,.15,0x9fa6a6);k.door(0,0,0,{w:2,canopy:1})}
// 303 기계관: 삼각으로 꺾인 파란 유리 고층부, 큰 타원창이 뚫린 은색 곡면 저층부
designs[77]=k=>{
 const N=E(k,6),V=E(k,2),P=k.p,A=k.edge(6).at(-N+20,.4),B=P[3],C=[P[6][0]*1.25-P[5][0]*.25+1,P[6][1]*1.25-P[5][1]*.25],D2=[P[4][0]+2.5,P[4][1]+1],m=16
 // 북동쪽 모서리는 은색 금속판이 둥글게 감싼다.
 const arc=Array.from({length:m+1},(_,i)=>{const t=i/m,u=1-t;return [0,1].map(q=>u*u*u*B[q]+3*u*u*t*D2[q]+3*u*t*t*C[q]+t*t*t*A[q])}),q=[P[0],P[1],P[2],...arc],n=q.length
 const f={all:'silver/blank',0:'azure/cwband/4.2',1:'wtile/ribbon/4',2:'azure/cw/4.2',[n-1]:'azure/cw/4.2'};for(let i=n-8;i<n-2;i++)f[i]=[[6.6,'silver/blank'],[15.4,'azure/cw/2.9'],[17.8,'silver/blank']]
 k.mass(q,4.4,17.8,f,{cope:0xcfd5d7,soffit:0xe2e4e2});k.mass(k.pull(2,4,k.pull(6,3)).map((v,i)=>i===3?[v[0]-7,v[1]+3]:i===4||i===5?[v[0]-8,v[1]+3]:i===6?[v[0]-9,v[1]+2]:v),0,4.4,{all:'smoke/cw/4.4'},{cope:null})
 for(let i=0;i<10;i++){const a=arc[1+i],b=arc[2+i],x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;k.part(x,z,6+(i*37%6),.8,3.6,.24,0x8f989c,-Math.atan2(b[1]-a[1],b[0]-a[0]))}
 const t=k.rect(6,-N+5,N-14,-7,-37);k.mass(t,17,50,{all:'sky/cw/3.9',1:'azure/cwband/3.9',2:'azure/cwband/3.9'},{cope:0xd5dadb});for(const q of [0,3])k.box(q,0,.1,49.2,E(k,q,t)*2,.8,.4,WHITE,cube,t)
 for(let s=-V+4;s<V;s+=6)k.columns(2,[s],-.8,0,4.5,.7,WHITE);for(let s=-N+24;s<N;s+=7)k.columns(6,[s],-.8,0,4.5,.7,WHITE);for(const i of [3,7,11])k.part(arc[i][0]-1.6,arc[i][1],0,.7,4.5,.7,WHITE,0,pole)
 k.open(k.rect(6,-N,N,.3,-2.8));k.open(k.rect(2,-V,V,.3,-3.8));k.sign(6,-N+23,.7,16.5,'303 기계관',1.7,'#6d7a82');k.door(6,10,-3.1,{w:7,h:3.2,canopy:0,known:true,path:8});k.door(2,0,-4.1,{main:false,w:4})
}
// 605 학군단: 흰 2층, 가로창 띠, 뒤쪽 계단식 탑
designs[78]=k=>{const W=E(k,3);k.mass(k.p,0,8.4,{all:'paint/ribbon/4',3:[[4.2,'paint/sparse/4.2'],[8.4,'skyw/ribbon/4.2']]},{cope:WHITE});k.box(3,0,.4,4.2,W*2,.5,.9,WHITE);k.mass(k.rect(4,-E(k,4)+1,E(k,4)-1,-1,-9),8.4,14.6,'paint/blank');k.mass(k.rect(4,-E(k,4)+3,E(k,4)-3,-2,-6),14.6,17,'paint/blank');k.sign(3,-W+8,.5,7.4,'605 학군단',1.5,'#6d777c');k.door(3,2,0,{w:3.4,canopy:2,known:true})}
// 708 학생회관: 선명한 청색 금속판과 유리 5층
designs[79]=k=>{
 k.mass(k.p,0,17.6,{all:[[7.6,'bluepanel/pair/3.8'],[17.6,'wtile/pair/3.4']],12:'azure/cw/3.8',13:'azure/cw/3.8',11:'azure/cw/3.8',2:'skyw/wide/3.8',6:'skyw/wide/3.8'},{cope:0xd0dadd});k.mass(k.rect(14,-E(k,14),E(k,14),.4,-14),0,21.4,{all:[[8,'bluepanel/pair/3.8'],[21.4,'wtile/pair/3.8']]},{cope:0xd0dadd});k.mass(k.rect(8,-E(k,8),4,.3,-12),0,19.6,{all:[[8,'bluepanel/slit/3.8'],[19.6,'wtile/slit/3.8']]})
 const W=E(k,12);strip(k,12,-W+.5,-W+4.5,0,20,'azure/cw/3.8',1.4);k.frame(12,-W+5,W-.3,0,17,.5,.8,.4,0xc9d3d6);k.stairs(12,-W-2,W+3,.4,9,0xb7b0a2);for(const s of [-W*.3,W*.4])k.box(12,s,2.6,1,.08,.9,4.6,0xa9b0b3)
 k.door(12,0,0,{w:7,h:3,canopy:1.4,known:true});k.door(2,0,0,{main:false,w:4,canopy:3});k.sign(14,0,.7,19.6,'708 학생회관',1.6,'#6d777c')
}
// 606 화학관: 밝은 베이지 5층 ㄷ자, 가로창과 갈색 현관
designs[80]=k=>{k.mass(k.p,0,19,{all:'cream/wide/3.7',2:'cream/bays/3.7'},{cope:CREAM});for(const j of [6,7,5,2]){const W=E(k,j);bands(k,j,-W,W,3.8,18.6,3.7,.5,CREAM,.28);const n=Math.round(W*2/5.4);for(let i=0;i<=n;i++)k.box(j,(i/n-.5)*W*2,.3,0,.32,19,.6,CREAM)}k.mass(k.rect(0,-E(k,0),E(k,0),.3,-5),0,21,'cream/slit/3.7');k.box(6,0,1.8,4,9,.8,3.8,0x6d4a34);k.columns(6,[-3.8,3.8],3.2,0,4,.7,0x6d4a34,false);k.door(6,0,0,{w:5,canopy:0,known:true,path:7})}
// 506 효원산학협동관: 청록 유리를 흰 테가 감싼 6층, 층마다 어긋난 테라스
designs[81]=k=>{
 k.mass(k.p,0,24,{all:'aqua/cw/3.8',10:'wtile/ribbon/3.8',4:'wtile/ribbon/3.8'},{cope:WHITE});const W=E(k,8),V=E(k,9);const r=k.rect(9,-V-1.4,V*.3,2,-9);k.mass(r,4.6,10,{all:'wtile/blank',0:'wtile/cwband/4.6',3:'wtile/cwband/4.6'},{cope:WHITE,soffit:0xd9dcda})
 for(const j of [5,6,7,8]){const w=E(k,j);for(let y=8.4;y<24;y+=3.8)k.box(j,0,.8,y,w*2+.8,.35,1.8,WHITE)}k.mass(k.rect(10,-6,6,-2,-9),24,27.4,'wtile/blank');k.columns(9,[-V,-V*.4],1.4,0,4.7,.7,WHITE);k.door(9,V*.6,0,{w:4,h:3,canopy:2.4,known:true})
}
// 711 효원재: 베이지 6층 숙소, 앞면이 톱니처럼 나오고 발코니가 있음
designs[82]=k=>{const W=E(k,3);k.mass(k.p,0,19.8,{all:'beige/dorm/3.1',0:'beige/slit/3.1',2:'beige/slit/3.1'},{cope:0xd9cdb4});for(let i=0;i<5;i++){const s=(i/5-.4)*W*2;const r=k.rect(3,s-3.6,s+3.6,1.5,-1);k.mass(r,0,i%2?21:19.8,'beige/wide/3.1',{cope:0xd9cdb4})}for(const s of [-W*.6,0,W*.6])k.mass(k.rect(1,s-2,s+2,1.2,-3),0,22,'beige/slit/3.1');k.door(1,0,1.2,{w:3,canopy:2})}
// 705 경암체육관 교수연구동: 흰 틀 안에 파란 유리와 가로 차양 6층, 1층 필로티와 붉은 계단
designs[84]=k=>{
 const j=8,W=E(k,j);k.mass(k.pull(8,3),0,4.6,{all:'conc/pair/4.6',8:'smoke/cw/4.6'},{cope:null});k.mass(k.p,4.6,27.4,{all:'wtile/pair/3.75',8:'wtile/sparse/3.75',5:'wtile/wide/3.75'},{cope:WHITE,soffit:0xd9dcda});strip(k,j,-W+4.5,W-1,6,26,'cobalt/cw/3.75',.35)
 for(let y=7.4;y<26;y+=1.25)k.box(j,1.75,.9,y,W*2-5.8,.14,.9,0x5f8fb4);k.columns(j,[-W+.8,0,W-.8],-.6,0,4.7,.8,WHITE,false);k.open(k.rect(j,-W,W,.2,-2.7));k.door(j,2,-3,{w:5,h:3,canopy:0,known:true,path:9});k.sign(j,W-6,.4,26.7,'705',1.1,'#59646a')
}
// 이름 없는 원형 시설(언덕 위 나무에 가림): 파란 지붕의 낮은 전시·관리 시설로 추정
designs[85]=k=>{k.mass(k.p,0,3.8,'paint/shop/3.8',{eave:.8,eaveColor:0x3b6ea5,roof:0x4a7bb0});k.door(3,0,0,{w:2,canopy:0})}
// 진리관 앞 경비실: 갈색 판벽 단층, 넓은 평지붕과 비스듬한 기둥
designs[86]=k=>{const r=k.p;k.mass(r,0,2.9,'copper/shop/2.9',{cope:null});const W=E(k,2);k.box(2,0,-3.4,2.9,W*2+4,.4,11,0x9aa4a6);k.box(2,W*.1,.8,0,.5,3.8,2.2,0xc9c8c0);for(const s of [-W-1,W+1])k.brace(2,s,0,s+(s<0?-.9:.9),2.9,1.4,.25,0x8b98a0);k.door(2,-W*.5,0,{w:1.4,canopy:0,known:true})}
// 714 진리관 관리동: 비탈에 세운 흰 단층, 파란 지붕과 태양광판
designs[87]=k=>{const W=E(k,0);k.mass(k.p,0,4.4,{all:'paint/wide/4.4'},{eave:.7,eaveColor:0x4f86bd,roof:0x86a7bd});for(let i=0;i<5;i++)k.part(...(p=>[p[0],p[1]])(k.edge(0).at((i/5-.4)*W*1.8,-9)),5.1,4.2,.12,9,0x2f4a78,k.edge(0).r);k.sign(1,0,1.1,3.8,'714 진리관 관리동',1,'#2a5c9a');k.box(0,0,1.5,2.9,W*1.4,.12,2.6,0x9cc7dd);k.door(0,3,0,{w:3,canopy:0,known:true})}
}
