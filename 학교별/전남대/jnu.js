// 전남대학교 광주캠퍼스(용봉동). 카카오 로드뷰(2025년 9월, 일부 2019년)를 보고 적었다.
// 나무에 가린 뒷면과 이름 없는 115번 이후의 농장 건물은 위성 윤곽과 옆 건물 재료로 추정했다.
{
const {E,holes,strip,bands,piers,pipes,stilts,gate,back,loggia,std,shrink,glasshouse,vinyl,shed,watertower,put}=kit
const WHITE=0xe8e7e2,GRAN=0xcbc8c0,CONC=0xbdbab1,CREAM=0xe2dcc9,DARK=0x4a5054,LINT=0xdedbd2
land.forecourts.push([52,3,10,12,34])
land.hedge=.5;land.sign='#1f5a3a';land.avenue=9;land.bloom=[0x6f8f4a,0x5f8040,0x7a9450,0xb98a92]
land.dirt={0:1,27:1,202:1};land.court={121:[0xc48e69,0xcda483],2:[0xc48e69,0xcda483],80:[0xc48e69,0xcda483],252:[0x74818e,0x74897a],253:[0x74818e,0x74897a],254:[0x74818e,0x74897a]}
// 용지: 나무가 자라는 섬 둘, 그 사이 연밭, 둘레의 버드나무
land.water={1:0x33543a};land.islet=[[405,136,9],[370,189,11]];land.lotus=[[394,166,24,620],[352,205,12,110]];land.willow=[[1,15,3.4]]
land.trees=()=>[[403,133],[407,139],[401,139],[408,133],[366,186],[373,191],[369,194],[375,185],[364,192],[370,188]]
land.rise={36:[2.4,'grass'],22:[2,'grass'],31:[2.2,'grass'],32:[1.8,'grass'],37:[1.4,'stone'],24:[1.6,'grass'],99:[1.2,'boulder'],27:[1.2,'stone'],48:[.8,'boulder'],11:[1.6,'stone'],30:[1.2,'grass'],13:[1.4,'concrete']}
{const lights=(f)=>land.extra.push(()=>{const at=(a,b)=>[(f.cu+a)*f.c+(f.cv+b)*f.s,-(f.cu+a)*f.s+(f.cv+b)*f.c];for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])lightTower(...at(a*(f.tall?f.W+1:f.H*.6),b*(f.tall?f.H*.6:f.W+1)))});lights(stadium(120,118,{lanes:6}));stadium(28,undefined,{lanes:4,pad:3})}
const redbrick=(k,h,o={})=>std(k,h,'brick',{cope:0x9a7468,face:'wide',...o})
// 북문(2025.8 로드뷰): 낮은 콘크리트 문기둥 셋, 접이식 철문, 연두·노랑 살 담장
land.extra.push(()=>{
 const g=gateFrame(365.9,-641.5,2.531),C=masonry('conc',0xbfbdb8)
 g.apron({u:[-8,12],v:[-8,9],roads:[[-3.5,3.5]],side:'#b5b1aa',draw:p=>{p.line([-.2,-8],[-.2,5],'#e2b02c',.16);p.line([3.3,-8],[3.3,8],'#e2b02c',.14);p.line([-3.3,-8],[-3.3,8],'#e2b02c',.14);p.fill(-3.2,-.4,5,5.5,'#efede6');p.text('우치로',1.6,6.6,.9)}})
 for(const [u,w,h] of [[-4.5,1.9,2.4],[4.5,1.35,2.1],[6.6,1.2,2]]){g.slab(u,0,0,w,h,.95,C);g.put(u,0,h,w+.08,.1,1.03,0xcfcdc8)}
 g.put(6.6,.5,1.05,.85,.6,.04,0xf5f4f0);g.label(6.6,.53,1.35,.8,.5,'차량통제',{mode:'channel',color:'#b3242c',mainPx:150,depth:.01,noShadow:true})
 for(let i=0;i<6;i++)g.put(-3.45,-.4+i*.16,.1,.05,1.55,.05,0xc9ccce,pole);g.put(-3.45,0,1.6,.07,.07,1,0xc9ccce)
 for(const s of [-1,1])for(let i=0;i<9;i++){const u=s>0?8+i*1.25:-6.2-i*1.25;g.put(u,-.4,0,.09,2.5,.09,0xa9adae);for(let e=0;e<6;e++)g.put(u+s*.6,-.4,.35+e*.35,1.15,.27,.05,[0x7fae72,0x7fae72,0xd9c25a,0xd98f4a,0xe6e0d2,0xe6e0d2][e])}
 for(let i=0;i<8;i++){shrub(...g.at(8.4+i*1.3,.5),.8,1.3);shrub(...g.at(-6.4-i*1.3,.5),.8,1.3)}
 for(let i=0;i<5;i++){g.put(3.2,-2-i*1.3,0,.1,.8,.1,0xd9482e,pole)}
 g.register('전남대학교 북문',2.6,16)
})
// 후문(2025.9 로드뷰): 돌을 층층이 쌓은 네모 기둥, 꽃 분리대, 안쪽의 푸른 곡면 차량통제 지붕
land.extra.push(()=>{
 const g=gateFrame(569,44.8,-4.555),S=masonry('ashlar',0xd3cfc6)
 g.apron({u:[-11,13],v:[-12,28],roads:[[-9.6,8.2]],side:'#c1bcb2',draw:p=>{for(const a of [-9.3,8])p.line([a,-12],[a,22],'#e2b02c',.15);p.line([-5.4,-12],[-5.4,20],'#f1efe8',.14,[3,4]);p.fill(-9.4,-1,20.3,20.8,'#efede6');for(let i=0;i<44;i++)for(let j=0;j<6;j++)p.fill(-9.6+i*.4,-9.24+i*.4,22+j*.5,22.42+j*.5,(i+j)%2?'#c4c1b9':'#aeaba3')}})
 const stack=(u,h,w)=>{g.slab(u,0,0,w,h*.34,w,S);g.slab(u+.05,0,h*.34,w*.8,h*.34,w*.8,S);g.slab(u-.05,0,h*.68,w*.88,h*.32,w*.88,S)}
 stack(-11,4.6,1.5);stack(8.9,5.3,1.7);stack(11.3,2.9,1.3);stack(-12.9,3,1.3)
 // 꽃 분리대와 분리봉
 for(let i=0;i<12;i++){const v=-11+i*2.2;g.put(-.3,v,0,1.3,.4,1.9,0xbab4a8);shrub(...g.at(-.3,v),.75,1,i%3?undefined:0xd8b04a)}
 g.cones(-.6,16.5,.8,17.5,4);g.cones(-9.8,14,-9.8,20,4);g.cones(9.4,12,9.4,21,4)
 // 차량통제 지붕: 얇은 곡면을 푸른 기둥이 받친다
 {const A=[];for(let i=0;i<=10;i++){const t=i/5-1;A.push([-.4+t*7,-33,4.9-.7*t*t])}for(let i=1;i<A.length;i++)g.bar(A[i-1],A[i],.22,0x6f8fa6,4);for(const u of [-6.6,-.4,5.8])g.put(u,-33,0,.32,4.2,.32,0x5b7f9a,pole);g.booth(-.4,-33,{w:1.5,d:2.6,h:2.6})}
 // 흰 그늘막 정류소
 for(const s of [-1,1])g.put(-15.5+s*2,19,0,.12,2.7,.12,0x767d82,pole);g.put(-15.5,19,2.7,6.4,.16,2.6,0xeeeeea);g.put(-15.5,18.4,.42,3.6,.08,.45,0x9a7350);g.put(-15.5,18.4,0,3,.42,.12,0x6d7478)
 g.register('전남대학교 후문',5.3,24)
})
// 전남대학교 정문(2025.9 로드뷰 두 지점으로 측정): 왼쪽 16m 석탑(곡선 절개·꼭대기 개구부·검은 수평 지붕), 오른쪽 돌기둥과 흰 수위실 위를 지나는 긴 검은 지붕
land.gateZones.push([-68,360,15],[-48,368,17],[365.9,-641.5,13],[566,46,16])
land.extra.push(()=>{
 const g=gateFrame(-61.7,361,-.349),S=masonry('ashlar',0xd9d2c5),R=masonry('rough',0xd2cabb),D=plain(0x3b3431,.5,.35),W=plain(0xe4e2dc,.85,0)
 g.apron({u:[-16,25],v:[-9,20],roads:[[-5.2,6.4]],side:'#b7b4ad',draw:p=>{for(const a of [.5,.75])p.line([a,-9],[a,20],'#e2b02c');for(const a of [-2.4,3.6])p.line([a,-9],[a,20],'#f1efe8',.14,[3,4])}})
 // 탑: 앞 기둥(낮음)과 뒤 기둥(높음), 위쪽 판에 S자 곡선 절개
 g.slab(-9,.9,0,1.5,12.3,1.5,S)
 g.slab(-6.4,.1,0,1.5,16,1.7,S)
 {const p=new T.Shape();p.moveTo(-1.95,14);p.lineTo(-1.95,16);p.lineTo(.75,16);p.lineTo(.75,8.7);p.lineTo(-.9,8.7);p.lineTo(-.9,9.9);p.absarc(-.55,10.7,.86,-Math.PI*.6,Math.PI/2,true);p.lineTo(-.4,11.3);p.absarc(-.4,12.9,1.55,-Math.PI/2,Math.PI/2,false);p.lineTo(-.7,14.45);p.lineTo(-.7,14);p.closePath();g.shape(p,{u:-6.4,v:1.15,depth:.6,skin:S})}
 g.shape([[-1.95,8],[-.3,8],[-.3,14.2],[-1.95,14.2]],{u:-6.4,v:.75,depth:.35,skin:D})
 g.shape([[-.95,7.6],[1.05,7.6],[1.05,9.1],[.55,9.1],[.55,12.3],[-.95,12.3]],{u:-8.6,v:1.25,depth:.75,skin:S})
 g.put(-7.7,.5,5.1,1.6,.6,.7,0xd6cebf);g.put(-7.7,.5,0,.5,5.1,.5,0xcfc7b8)
 // 도로 쪽으로 내민 검은 골진 지붕
 for(let i=0;i<5;i++)g.bar([-13.2,-.6+i*.42,6.05],[-3.6,-.6+i*.42,7],.34,0x37302d,.3)
 // 탑 밑 금속 안내판과 왼쪽 세로 루버벽
 g.put(-7.7,1.25,.5,1.7,1.5,.08,0xb9bfc2);for(let i=0;i<5;i++)g.put(-7.7,1.31,.7+i*.26,1.4,.1,.03,0x7d878d)
 g.slab(-14,.8,0,1.3,6.2,1.7,S)
 for(let i=0;i<6;i++)g.put(-12.9+i*.42,.4,0,.26,5.9,.75,0x4a3f3a)
 g.slab(-10.5,-.6,0,.6,5,1.2,S)
 // 오른쪽: 거친 돌기둥(개구부와 원형 교표) - 흰 수위실 - 교명벽 - 끝 돌벽
 g.shape([[-1.7,-.5],[1.7,-.5],[1.7,4.4],[-1.7,4.4]],{u:8.4,v:2.2,depth:1.7,skin:R,holes:[[[-1.05,.02],[-.25,.02],[-.25,2.9],[-1.05,2.9]]]})
 g.put(9.3,3.08,2.2,.62,.5,.06,0xf1efe8);g.label(9.3,3.13,2.45,.5,.38,'全南大',{mode:'carved',color:'#22563a',mainPx:150})
 g.put(8.4,2.2,4.4,.16,.75,.16,0x3b3431,pole)
 g.slab(17.2,1.6,0,6.6,4.2,3,W);g.put(13.8,1.7,1.25,.9,1.7,2.6,0x22282b);g.put(13.5,1.7,1.05,1.6,.14,3,0xdedbd3)
 for(let i=0;i<5;i++)g.put(15.4+i*.62,3.13,.3,.2,3.2,.08,0x2c3032)
 g.label(19.9,3.12,2.4,2.5,.62,'전남대학교',{mode:'channel',font:'serif',color:'#2c2a28',mainPx:190,depth:.05})
 g.slab(22,1.2,0,2,4.6,2.2,R)
 for(let i=0;i<5;i++)g.bar([4.6,1+i*.42,6],[21.5,1+i*.42,5],.3,0x35302e,.36)
 // 소나무 앞 잔디와 돌 화분, 주황 분리봉
 for(let i=0;i<4;i++){const v=6+i*4.2;g.put(0,v,0,1.4,.65,.9,0xb9b2a5);shrub(...g.at(0,v),.95,1)}
 g.cones(0,-3,0,4,6)
 // 5·18 사적비: 바퀴 모양 원판
 {const [a,b]=g.at(27,6);const y=level(a,b);part(a,y,b,2.6,.6,1.3,0x4b4844,g.r);const m=new T.Mesh(new T.TorusGeometry(1.25,.2,12,40),plain(0xc9ccca,.35,.6));m.position.set(a,y+1.95,b);m.rotation.y=g.r;m.castShadow=true;model.add(m);for(let i=0;i<3;i++){const q=new T.Mesh(new T.BoxGeometry(2.4,.16,.12),plain(0xc9ccca,.35,.6));q.position.set(a,y+1.95,b);q.rotation.set(0,g.r,i*Math.PI/3);model.add(q)}part(a,y+1.75,b,.5,.4,.3,0x3b3a38,g.r)}
 // 왼쪽 공원의 노란 물방울 조형물
 for(const [u,v,h,w] of [[-27,6,2.6,1.5],[-29.6,4.5,1.9,1.2],[-25,3.6,1.6,1]]){const p=new T.Shape();p.moveTo(0,h);p.bezierCurveTo(-w*.25,h*.6,-w*.5,h*.45,-w*.5,h*.28);p.absarc(0,h*.28,w*.5,Math.PI,0,false);p.bezierCurveTo(w*.5,h*.45,w*.12,h*.6,0,h);g.shape(p,{u,v,depth:.5,bevel:.12,skin:plain(0xe0a526,.35,.35)})}
 g.busStop(-34,1.5,'전남대 정문',0x1f5a3a)
 g.register('전남대학교 정문',16,26)
})

// 0 학생군사교육단: 황갈색 벽돌 3층
designs[0]=k=>{std(k,11.8,'orange',{face:'pair',short:10,cope:0xb58a78,band:0xcfa793});gate(k,0,-2,'학생군사교육단',GRAN,7.6,3.6);back(k,2);k.sign(1,0,.12,10.4,'ROTC',1.2)}
// 1 AI융합대학: 갈색 벽돌 5층, 서쪽 끝은 크림색 콘크리트 계단탑과 꺾인 난간
designs[1]=k=>{std(k,18.8,'umber',{face:'ribbon',short:7.4,end:'pair',cope:0x8b7166,band:0xb39c90,step:3.7});const W=E(k,0);k.mass(k.rect(0,-W-1,W+.6,2.6,-3),0,20.4,{all:'cream/blank'},{cope:0xded7c5});k.box(0,-W+3,2.7,0,5,6,.2,0xe0d9c8);k.box(0,-W+3,2.84,.2,3.4,4.6,.1,0x5d6a6e,glassBox);k.sign(0,-W+7.6,2.75,4.6,'DESIGN INNOVATION STUDIO',.5,'#2b2f31');for(let y=7.2;y<20;y+=3.7){k.box(0,-W-1.6,.6,y,3.4,1.1,4,0xd8d0bd);k.brace(0,W+.4,y-3,W+4.2,y,1,.9,0xd8d0bd)}k.box(0,W+3,2.4,0,5.6,4.6,.5,0xcfc7b5);k.door(0,-W+3,2.7,{w:3,canopy:1.4,known:true,path:7});gate(k,9,-4,'AI융합대학',CREAM,9,4.4);back(k,8,6)}
// 2 G&R허브: 나뭇가지 모양 기둥이 세 층짜리 흰 유리 상자를 들어 올린 건물
designs[2]=k=>{
 const W=E(k,10),q=k.rect(10,-W-1,W+5,3.4,-28),low=k.rect(10,-W+1,-W+17,0,-26),b2=k.rect(10,-W+17,W,-11,-60),b3=k.rect(9,-E(k,9)+4,E(k,9)-30,-4,-22)
 k.mass(low,0,16.6,{all:'gray/sparse/4',0:'gray/blank'},{cope:0xc9cbca});k.mass(b2,0,16.6,{all:'terra/pair/4'},{cope:0xb58a78});k.mass(b3,0,14.6,{all:'terra/wide/3.8'},{cope:0xb58a78});k.sign(0,3,.15,14.6,'G&R 허브',1.8,'#5d666b',low)
 k.mass(q,17.4,29,{all:'skyw/cwband/3.8'},{cope:WHITE,soffit:0xe3e2dc});for(let j=0;j<4;j++){const w=E(k,j,q);for(const y of [17.2,21,24.8,28.6])k.box(j,0,.9,y,w*2+3,.55,2.2,WHITE,cube,q);const n=Math.round(w*2/4.6);for(let i=0;i<=n;i++)k.box(j,-w+w*2*i/n,1.5,17.4,.16,11.6,1,0xd5d7d6,cube,q)}
 for(const [s,o] of [[4,-1],[15,-4],[10,-9]]){const A=k.edge(10).at(s,o);beam([A[0],k.y0,A[1]],[A[0],k.y0+7,A[1]],.55,WHITE);for(const [u,v] of [[-4.4,2],[4.4,2],[-3,-4],[3.4,-3.6],[0,3.4]]){const B=k.edge(10).at(s+u,o+v),M=k.edge(10).at(s+u*.45,o+v*.45);beam([A[0],k.y0+6.4,A[1]],[M[0],k.y0+11,M[1]],.36,WHITE);beam([M[0],k.y0+11,M[1]],[B[0],k.y0+17.2,B[1]],.28,WHITE)}}
 k.open(k.rect(10,-W+17,W+5,3.4,-10.8));k.box(10,8,-6,10,9,5,6,0x6d7579);k.door(10,9,-11,{w:6,h:3.2,canopy:0,known:true,path:12});k.door(10,-W+4,0,{w:3,canopy:1.8,main:false});back(k,0,8);back(k,8,6);k.box(10,18,9,0,26,1.6,.5,0x8d8a82)
}
// 3·4 경영대학: 붉은 벽돌 4~5층, 창 위 크림 돌띠와 낮은 현관
designs[3]=k=>{redbrick(k,18.6,{face:'pair',step:3.7,short:12,band:0xc2a497});strip(k,7,-10,-4,0,19.4,'smoke/cwband/3.7',.35);k.mass(k.rect(0,-7,7,3.4,0),0,8.4,{all:'brick/pair/4'},{cope:0xe0d9cb});k.box(0,0,3.6,7.4,15,1.2,1,0xe6e0d3);k.door(0,0,3.4,{w:5,h:3,canopy:2.6,known:true,path:7});k.sign(0,0,4.2,7.6,'경영대학',.9,'#4b3b33');back(k,3,2);back(k,13,-10);k.door(1,12,0,{w:3.6,canopy:2})}
designs[4]=k=>{std(k,18.6,'terra',{face:'pair',step:3.7,short:15,end:'blank',cope:0xa8705c,band:0xc79a87});strip(k,8,8,14,.2,19.2,'smoke/cwband/3.7',.4);gate(k,8,-6,'경영대학 2호관',0xd8bfb3,9,4.4);back(k,0,0);back(k,2,4);k.door(9,0,0,{w:3,canopy:1.8,main:false})}
designs[5]=shed('metal',3.2)
// 6 공과대학 2호관: 흰 3층 긴 띠창, 옥상에 물러앉은 유리 층, X자 콘크리트 다리의 현관
designs[6]=k=>{
 k.mass(k.p,0,12.6,{all:'white/ribbon/4',1:'white/blank',8:'white/sparse/4',12:'white/sparse/4',16:'white/slit/4'},{cope:WHITE});for(const j of [0,5,6,9,11,13]){const W=E(k,j);bands(k,j,-W,W,4,13,4.1,.5,WHITE,.9);piers(k,j,4.2,.16,.12,12.4,0xc3c6c4)}
 for(const j of [0,5]){const W=E(k,j);k.mass(k.rect(j,-W+1,W-1,-2,-11),12.6,16,{all:'aquaw/cwband/3.4'},{cope:0xd8dad8})}
 const j=5,s=-E(k,5)+2;k.box(j,s,3.4,4,18,.7,7.6,0xdedbd2);for(const a of [-6,-1.6,2.8,7.2])for(const b of [-1,1])k.brace(j,s+a-b*1.2,0,s+a+b*1.2,4.1,5.4,.75,0xd3d0c6);for(let i=0;i<9;i++)k.box(j,s-8+i*2,3.4,4.7,.3,.4,7.4,0xc9c6bc);k.box(j,s,3.4,-.3,16,.6,7,0xb9b6ad);k.door(j,s,0,{w:7,h:3,canopy:0,known:true,path:12,steps:3});k.sign(j,s,7.3,4.1,'공과대학 2호관',.9,'#3b4347');k.door(0,8,0,{w:3.4,canopy:2,main:false});back(k,9,8);back(k,6,6);back(k,11,0)
}
// 7 별관: 창이 거의 없는 흰 판벽, 옥상 모서리 유리 계단실
designs[7]=k=>{k.mass(k.p,0,[13.4,12.2,12.2,13.4],{all:'paint/blank',0:'paint/blank',1:'paint/sparse/4.2'},{cope:null,roof:0xb9bcbb});for(const j of [0,3]){const W=E(k,j);for(let s=-W+4;s<W-1;s+=4.6)k.box(j,s,.04,0,.1,12.6,.1,0xb3b5b0)}k.mass(k.rect(3,-6,-.6,-1,-5),12,16.6,{all:'aquaw/cw/2.2'},{cope:WHITE});strip(k,2,-3,3,8,12,'aquaw/cw/2',.3);k.door(1,4,0,{w:3.4,canopy:2,known:true,path:5});k.box(2,8,3,0,8,3.4,6,0xd8d9d5)}
// 8 공과대학 3호관: 중정을 둘러싼 흰 2~4층, 크림색 낮은 벽과 붉은 벽돌 계단
designs[8]=k=>{std(k,15.4,'white',{face:'ribbon',step:3.8,short:14,end:'sparse',cope:WHITE,band:0xd5d6d2,holes:holes(k).holes});const W=E(k,1);k.mass(k.rect(1,-W+4,W-4,2.4,0),0,4.6,{all:'cream/bays/4.6'},{cope:0xe3dcc9});for(const s of [-30,8,34])strip(k,1,s-2,s+2,4.4,16.4,'brick/slit/3.8',.7);k.box(1,-8,4.6,3.2,14,.9,5,0xe3dcc9);k.columns(1,[-14,-2],6.6,0,3.2,.5,0xd3cdbb,false);k.door(1,-8,2.4,{w:5,h:2.9,canopy:0,known:true,path:7});k.sign(1,-8,7.15,3.7,'공과대학 3호관',.8,'#4b4540');back(k,4,6);back(k,9,0);back(k,22,4);k.door(0,3,0,{w:3,canopy:1.8,main:false})}
// 9 공과대학 4호관: 적갈색 벽돌 4층, 맨 위에 크림색 틀
designs[9]=k=>{redbrick(k,15.4,{short:12,step:3.8,band:0xb99385});for(const j of [4,17,14]){const W=E(k,j);k.box(j,0,1,15.8,W*2+1,.5,2.4,0xe0d8c5);for(let i=0;i<=Math.round(W*2/5.4);i++)k.box(j,-W+W*2*i/Math.round(W*2/5.4),1.9,12,.4,4.2,.4,0xe0d8c5)}strip(k,14,-6,4,.2,16,'smoke/cwband/3.8',.3);gate(k,17,-4,'공과대학 4호관',0xe0d8c5,9,4.4);k.door(4,6,0,{w:3.6,canopy:2.2});back(k,14,14);back(k,1,2)}
// 10 공과대학 5호관: 흰 세로 기둥 사이 넓은 창 4층, 동쪽 끝 줄눈을 판 주황 벽돌벽
designs[10]=k=>{std(k,15.4,'white',{face:'wide',step:3.8,short:14,end:'blank',cope:0xdcd9cf,pier:[3.6,.5,.7,0xe6e4dc],holes:holes(k).holes});for(const j of [8,3,6]){const W=E(k,j);k.mass(k.rect(j,-W-.2,W+.2,.6,-3),0,17,'terra/blank',{cope:0xb5806c});for(let y=1.6;y<16.6;y+=1.5)k.box(j,0,.62,y,W*2+.3,.12,.1,0x7f4a3b)}const W=E(k,0);strip(k,0,-W-.1,-W+12,0,17,'terra/blank',.7);for(let y=1.6;y<16.6;y+=1.5)k.box(0,-W+6,.72,y,12,.12,.1,0x7f4a3b);gate(k,0,4,'공과대학 5호관',LINT,11,5);k.door(0,34,0,{w:3.2,canopy:2,main:false});back(k,2,10);back(k,7,-8);back(k,1,6)}
// 11 공과대학 6호관: 흰 9층 판상형. 좁은 끝에 검은 캐노피와 넓은 돌계단, 옆면은 파란 난간의 띠창
designs[11]=k=>{const H=35;k.mass(k.p,0,H,{all:'white/ribbon/3.8',1:[[5,'smoke/cw/5'],[H,'white/ribbon/3.8']],3:'white/slit/3.8'},{cope:WHITE});for(const j of [0,2]){const W=E(k,j),n=Math.round(W*2/7.4);for(let f=1;f<9;f++)for(let i=0;i<n;i++)k.box(j,-W+3.7+i*7.4,.45,f*3.8+.5,5.4,.7,.5,0x7fa3b8);piers(k,j,7.4,.5,.35,H,WHITE)}const W=E(k,1);for(const s of [-W+.6,W-.6])k.box(1,s,.3,5,1.2,H-5,.7,WHITE);k.box(1,0,3.4,4.6,W*2+10,.9,7.4,0x5d605f);k.columns(1,[-6,-2,2,6],3,0,4.6,.8,0xb9b6ad);k.stairs(1,-11,11,6.8,9,0xc3c0b6,.45);k.box(1,0,3.4,-1.2,24,1.2,7,0xbdbab1);k.door(1,0,0,{w:8,h:3.2,canopy:0,known:true,path:12});k.sign(1,0,.8,H-15,'6',2,'#24569c');k.door(0,10,0,{w:3.6,canopy:2.2});back(k,2,-10);back(k,3,0)}
// 12 공과대학 7호관: 회랑 기둥이 큰 처마를 받치고, 위는 붉은 벽돌과 크림 층
designs[12]=k=>{std(k,19.4,'terra',{face:'wide',step:3.8,short:12,end:'sparse',cope:0xe0d8c5,more:{1:[[7.6,'smoke/cw/3.8'],[14.6,'terra/sparse/3.8'],[19.4,'cream/wide/4.2']]}});const W=E(k,1);k.box(1,0,4,7.8,W*2+6,.6,9,0xe0ddd3);for(let i=0;i<=6;i++)k.box(1,-W-1.6+(W*2+3.2)*i/6,7.4,0,.7,7.8,.7,0xe3e0d6,pole);for(const y of [11.4,15.2]){k.box(1,0,1,y,8,.25,2,0xd5d1c5);k.box(1,0,1.9,y,8,1,.1,0x8f989b)}for(const j of [0,2]){const w=E(k,j);bands(k,j,-w,w,3.8,19,3.8,.14,0xd8bfb3,.3);k.box(j,0,.5,14.6,w*2,.5,1.1,0xe0d8c5);strip(k,j,10,18,.2,20,'smoke/cwband/3.8',.35)}k.box(1,0,4,-.8,W*2+4,.8,8.6,0xb9b6ad);k.door(1,0,0,{w:8,h:3.2,canopy:0,known:true,path:14,steps:4});k.door(0,0,0,{w:4,canopy:2.4});back(k,2,-20);k.sign(1,0,.15,13,'공과대학 7호관',1.3,'#efece4')}
designs[13]=k=>{k.mass(k.p,0,8,{all:'white/pair/4',1:'white/sparse/4'},{cope:WHITE});for(const y of [3.8,7.6])k.box(1,-8,1.2,y,10,1,2.4,WHITE);for(const s of [-6,0,6])k.box(3,s,.1,.2,4.4,3.4,.12,0x9aa4a8);k.door(3,11,0,{w:3,canopy:1.8,known:true,path:5});k.sign(3,0,.12,6.6,'엔진실습동',1);k.box(0,0,5,-1,22,2.6,.4,0xb9b6ad)}
designs[14]=k=>{k.mass(k.p,0,6.6,{all:'paint/blank'},{cope:null});k.box(7,1,.1,0,1.6,3.2,.12,0x9fa4a3);k.door(8,0,0,{w:1.8,canopy:.6,known:true,path:4});k.box(3,0,.2,.6,1,5,.3,0xb9bcbb)}
// 15 자동차공학관: 흰 콘크리트 계단탑과 층마다 벽돌 띠가 보이는 6층
designs[15]=k=>{const W=E(k,0);k.mass(k.p,0,22.4,{all:'white/ribbon/3.7',3:'terra/sparse/3.7',4:'white/sparse/3.7'},{cope:WHITE});for(const j of [0,2])bands(k,j,-E(k,j),E(k,j),3.7,22,3.7,.4,WHITE,1);const t=k.rect(0,W-9,W,3,-4);k.mass(t,0,26,{all:'paint/blank'},{cope:WHITE});k.mass(k.rect(0,W-16,W-9,1.6,-1),0,24,{all:'paint/slit/3.7'},{cope:WHITE});for(let f=1;f<6;f++){k.box(0,W-12.5,2.6,f*3.7,7,.22,2.2,0xd5d6d2);k.box(0,W-12.5,3.6,f*3.7,7,1.05,.12,0xe6e6e1)}k.box(0,W-4.5,3.05,5,1,18,.1,0x56656b);k.sign(0,W-7,3.15,21,'자동차공학관',1.5,'#3b4347');strip(k,0,-W+14,-W+22,.2,22,'smoke/cwband/3.7',.5);k.box(0,-4,2.4,3.4,11,.8,4.8,WHITE);k.columns(0,[-8.6,.6],4.3,0,3.4,.5,WHITE);k.door(0,-4,0,{w:5,h:3,canopy:0,known:true,path:8});back(k,2,-10);back(k,5,0);back(k,2,20)}
// 16 중량실험동: 곡면 흰 계단탑, 휘어 오른 지붕과 유리벽
designs[16]=k=>{k.mass(k.p,0,12.6,{all:'white/sparse/4.2',4:'azure/cwband/4.2',0:'white/pair/4.2'},{cope:WHITE});const [x,z]=k.edge(5).at(E(k,5)-5,1.5);k.drum([x,z],4.4,3.2,0,17.6,'paint/blank',{sides:28,turn:-k.edge(5).r,cope:WHITE});strip(k,5,-8,4,0,14.4,'azure/cw/4.2',.6);for(let i=0;i<7;i++){const a=i/6;k.box(5,-10+i*3.4,1.4,14.6+Math.sin(a*Math.PI)*2.4,3.5,.25,7,0x9b6f55)}for(const y of [4.2,8.4]){k.box(5,E(k,5)-5,5.4,y,7,.25,2,0xd5d6d2);k.box(5,E(k,5)-5,6.3,y,7,1,.1,0x8f989b)}k.door(5,-2,.6,{w:4.4,h:3,canopy:2.4,known:true,path:6});for(const s of [-10,0])k.box(0,s,.1,.2,6,5,.12,0x9aa4a8);back(k,4,-8)}
// 17 공동실험실습관: 붉은 벽돌과 흰 판의 9층, 정면 가운데 유리 발코니 줄
designs[17]=k=>{const H=33;k.mass(k.p,0,H,{all:'brick/pair/3.6',5:'brick/wide/3.6',11:'brick/wide/3.6'},{cope:0xdedbd2});for(const j of [5,11]){const W=E(k,j);for(const s of [-W+6,0,W-6])strip(k,j,s-2.4,s+2.4,3.6,H+.8,'white/pair/3.6',.35);bands(k,j,-W,W,3.6,H-1,3.6,.1,0xd5cabd,.2)}strip(k,6,-E(k,6),E(k,6),0,H+1.6,'white/slit/3.6',.4);for(let y=4;y<H-1;y+=3.6){k.box(0,0,1,y,6.6,.2,1.9,0xcfccc4);k.box(0,0,1.9,y,6.6,1.05,.1,0x6f8790,glassBox)}strip(k,0,-3,3,0,H,'smoke/cw/3.6',.1);k.box(11,-6,2.6,3.6,13,.8,5.2,0xdedbd2);k.columns(11,[-11.6,-.4],4.6,0,3.6,.6,0xdedbd2);k.door(11,-6,0,{w:5,h:3,canopy:0,known:true,path:8});back(k,5,6);k.sign(11,8,.4,H-2.6,'공동실험실습관',2,'#efece4')}
// 18 교육융합관: 아래는 흰 노출콘크리트와 붉은 세로 벽돌, 위는 짙은 금속판. 북쪽에 10층 동
designs[18]=k=>{
 const h={holes:holes(k).holes};k.mass(k.p,0,8.4,{all:[[8.4,'paint/wide/4.2']],12:[[8.4,'paint/wide/4.2']]},{cope:null,...h});k.mass(k.p,8.4,15.6,{all:'darkmetal/bays/3.6'},{cope:0x3f464b,...h});for(const j of [12,4,7,1,8]){const W=E(k,j),n=Math.round(W*2/6);for(let i=0;i<n;i++)for(const y of [.3,4.4])k.box(j,-W+2+i*6,.06,y,1.6,3.6,.12,0xa3604c);k.box(j,0,.25,8,W*2,.8,.6,0x3f464b);for(let i=0;i<W*2/.8;i++)k.box(j,-W+.4+i*.8,.08,8.8,.05,6.8,.12,0x59626a)}
 const t=k.rect(7,-E(k,7)+.6,E(k,7)-.6,-.6,-16);k.mass(t,15.6,38,{all:'silver/wide/3.7',1:'silver/pair/3.7',3:'silver/pair/3.7'},{cope:0xd0d3d3});k.sign(2,0,.15,35.6,'교육융합관',2.4,'#24476f',t);k.door(12,10,0,{w:6,h:3.2,canopy:3,known:true,path:7});k.door(4,-8,0,{w:5,h:3.2,canopy:2.6});back(k,1,4);back(k,7,-8)
}
// 19 급식실: 노란 벽돌 2층, 바깥계단과 초록 투명 지붕
designs[19]=k=>{k.mass(k.p,0,7.4,{all:'ochre/sparse/3.6',2:'ochre/wide/3.6'},{cope:0xd8d3c6});for(let i=0;i<12;i++)k.box(0,-9+i*.8,1.4,0,.8,.4+i*.3,2.6,0xbdbab1);k.brace(0,-9.4,1.6,.4,5.2,2.8,1.1,0xcda56a);k.brace(0,-9.4,2.3,.4,5.9,2.8,.24,0xd8d5cc);for(let i=0;i<10;i++)k.box(0,-18+i*4,-3,9+Math.sin(i/9*Math.PI)*1.4,4.1,.14,9,0x3a9a86,glassBox);for(const s of [-17,-6,6,17]){k.box(0,s,1,0,.3,9.4,.3,0x5d4a42,pole);k.box(0,s,-7,7.4,.3,2,.3,0x5d4a42,pole)}k.door(0,6,0,{w:4,canopy:2,known:true,path:4});back(k,2,8)}
// 20 기초과학특성화관: 필로티 위 노출콘크리트 5층, 층 띠와 좁은 창, 모서리 테라스
designs[20]=k=>{const H=23.6,q=k.p;k.open(k.p);const core=k.rect(1,-E(k,1)+16,E(k,1)-1,-4,-13);k.mass(core,0,4.6,{all:'dark/shop/4.6'},{cope:null});k.mass(q,4.6,H,{all:'conc/slot/3.8',1:'conc/slot/3.8',0:'conc/sparse/3.8'},{cope:0xd3d0c6,soffit:0xc9c6bc});for(const j of [0,1,2,3]){const W=E(k,j);bands(k,j,-W,W,4.8,H,3.8,.7,0xd3d0c6,.7);k.columns(j,Array.from({length:Math.max(2,Math.round(W*2/8)+1)},(_,i,)=>-W+.7+i*(W*2-1.4)/Math.round(W*2/8)),-.7,0,4.6,.9,0xdcd9d0,false)}for(const j of [1,3]){const W=E(k,j),n=Math.round(W*2/3.6);for(let i=0;i<n;i++)k.box(j,-W+1.8+i*3.6,.05,5.4,.9,H-6.2,.14,0x4b4e4f);strip(k,j,W-5,W,8.6,H-1,'dark/blank',.05)}k.sign(1,8,.75,8.7,'기초과학특성화관',1.1,'#3b4347');k.door(1,6,-4,{w:6,h:3.2,canopy:0,known:true,path:7});k.door(3,-4,-4,{w:4,h:3,canopy:0,main:false});back(k,2)}
// 21 나인틴52: 회색 전돌 벽과 살창의 단층 카페, 나무 물결 차양
designs[21]=k=>{k.mass(k.p,0,4.6,{all:'slate/blank',0:'smoke/shop/4.6',4:'smoke/shop/4.6'},{cope:0x6f7470});for(const j of [0,4]){const W=E(k,j);k.box(j,0,.1,3.2,W*2,1.4,.5,0x7d827d);for(let i=0;i<W*2/.5;i++)k.box(j,-W+.25+i*.5,.38,3.3,.12,1.2,.06,0x5b605c);k.columns(j,[-W+.5,0,W-.5],.1,0,3.3,.5,0xc9c6bc)}for(let i=0;i<9;i++)k.box(0,2+i*.24,.25,.2,.12,3,.12,0xa4663f);for(let i=0;i<4;i++)k.box(1,-3+i*2,1.6,3.4+Math.sin(i*1.4)*.6,2.1,.14,4,0xb98a5c);k.sign(0,-2,.5,3.9,'nineteen52',.6,'#efece4');k.door(0,-1,.05,{w:2.6,canopy:0,known:true,path:4})}
// 22~25 농업생명과학대학
designs[22]=k=>{std(k,15.4,'brick',{face:'pair',step:3.8,short:15,end:'sparse',cope:0xd5cdbf,band:0xc9a598});for(const j of [0,12,8,4])k.box(j,0,.5,14.8,E(k,j)*2+.8,.8,1.2,0xd5cdbf);strip(k,8,-4,4,.2,16.4,'white/cwband/3.8',.4);gate(k,8,0,'농업생명과학대학 1호관',LINT,11,5);back(k,0,8);back(k,12,-6);k.door(7,4,0,{w:3.4,canopy:2,main:false});k.mass(k.rect(7,-6,6,7,1.4),0,3.4,{all:'terra/sparse/3.4'},{cope:0xd5cdbf})}
designs[23]=k=>{std(k,15.4,'cream',{face:'wide',step:3.8,short:14,end:'slit',cope:0xe3dcc6,band:0xe3dcc6,pier:[4.6,.5,.45,0xe6dfca]});for(const j of [8,10,1,6]){const W=E(k,j);k.box(j,0,.1,11.2,W*2-1,.9,.4,0xdcb64c)}gate(k,1,-10,'농업생명과학대학 2호관',0xe3dcc6,10,4.8);k.door(6,6,0,{w:3.6,canopy:2.2});back(k,8,0);back(k,10,10)}
designs[24]=k=>{std(k,15.4,'peach',{face:'wide',step:3.8,short:18,end:'pair',cope:0xe6cba9,band:0xe6cba9,pier:[4.7,.5,.4,0xe3c39d]});strip(k,1,-7,7,3.6,17,'apricot/pair/3.8',.8);for(const s of [-7,-2.4,2.4,7])k.box(1,s,.9,3.6,1,13.8,.6,0xc48a58);k.box(1,0,2.6,3.2,14,1,5.2,0xb0563f);k.columns(1,[-6.2,6.2],4.4,0,3.2,.6,0xc07a5a,false);k.stairs(1,-7,7,5.4,6,0xbdbab1,.4);k.door(1,0,0,{w:6,h:2.9,canopy:0,known:true,path:12});k.sign(1,0,5.25,3.4,'농업생명과학대학 3호관',.7,'#efece4');back(k,3,2);back(k,9,6);back(k,5)}
designs[25]=k=>{std(k,15.8,'terra',{face:'wide',step:3.8,short:12,end:'pair',cope:0xe3dcd0,pier:[4.8,.6,.55,0xb0614c]});for(const j of [12,1,11]){const W=E(k,j);k.box(j,0,.5,15,W*2+.6,.9,1.2,0xe3dcd0);bands(k,j,-W,W,3.7,15,3.8,.15,0xdfd3c6,.35)}strip(k,12,10,17,.2,17.4,'smoke/cwband/3.8',.5);gate(k,12,-6,'농업생명과학대학 4호관',LINT,10,4.8);k.door(1,8,0,{w:3.6,canopy:2.2});back(k,11,0);back(k,3,8);k.door(0,0,0,{w:3,canopy:1.8,main:false})}
// 26 농생대 5호관: 은색 타원 원통과 흰 직선 동
designs[26]=k=>{k.mass(k.p,0,12.4,{all:'paint/wide/4'},{cope:WHITE});const c=[-473,182];k.drum(c,13,10.4,0,17.4,'silver/sparse/4.3',{sides:52,turn:-.7,cope:0xc3c9cb});for(let i=0;i<52;i++){const a=i/52*6.283,u=Math.cos(a)*13.05,v=Math.sin(a)*10.45,C=Math.cos(-.7),S=Math.sin(-.7);part(c[0]+u*C-v*S,k.y0,c[1]+u*S+v*C,.09,17.4,.09,0x9fa9ae)}k.drum(c,8,6,17.4,19.6,'silver/slit/2.2',{sides:36,turn:-.7,cope:0xc3c9cb});k.sign(0,2,.3,10.6,'농업생명과학대학 5호관',.9,'#3b4347');k.door(0,7,0,{w:4.6,h:3,canopy:2.6,known:true,path:7});back(k,5,3);back(k,2,0)}
// 27 농생대 6호관: 화강석 틀 안 초록 유리벽, 양옆 발코니
designs[27]=k=>{const W=22.5,H=20.6,S=9;k.mass(k.p,0,H,{all:'granite/wide/4'},{cope:0xd5d2c8});strip(k,0,S-7,S+7,6.4,H-1,'green/cw/3.4',.3);for(let i=0;i<14;i++)k.box(0,S-6.5+i,.5,6.4,.06,H-7.4,.06,0xd8dcdc);k.box(0,S,.8,H-.6,W*2+1,1.4,1.8,0xd5d2c8);k.box(0,S,1.4,4.4,W*2+1,2,2.6,0xd5d2c8);k.sign(0,S,2.8,5.3,'전남대학교 친환경농업연구소',.95,'#4b5357');for(const s of [S-W+1.4,S+W-1.4])strip(k,0,s-1.6,s+1.6,6.4,H+.6,'aqua/cw/3.4',1.3);k.columns(0,[S-W+1,S-7.6,S+7.6,S+W-1],1.6,0,4.4,1.1,0xc3c0b6,false);k.box(0,S,4,-1.4,30,1.5,7.6,0xb9b6ad);k.stairs(0,S-6,S+6,7.8,7,0xbdbab1,.42);k.door(0,S,0,{w:6,h:3,canopy:0,known:true,path:14});back(k,5,6);back(k,2,0)}
designs[28]=k=>{std(k,15,'white',{face:'ribbon',step:3.7,short:15,cope:WHITE,band:0xd8d9d5});gate(k,0,-6,'농업실습교육원',LINT,9,4.4);back(k,2,0);back(k,7,4)}
designs[29]=k=>{std(k,18.6,'white',{face:'wide',step:3.7,cope:WHITE});for(const j of [0,2]){strip(k,j,-13,-5,.2,19,'cyellow/pair/3.7',.3);strip(k,j,-4,3,.2,18.6,'aqua/cwband/3.7',.4)}gate(k,2,4,'농업전문창업보육센터',LINT,8,4);back(k,0,8)}
// 30 대학본부: 흰 타일 8층 판상 동과 서쪽의 둥근 용봉홀(골이 진 돔 지붕)
designs[30]=k=>{
 const W=E(k,1),t=k.rect(1,W-46,W,0,-18),H=31;k.mass(k.p,0,8.6,{all:'wtile/wide/4.2',2:'wtile/pair/4.2'},{cope:0xe3e1d8});k.mass(t,8.6,H,{all:'wtile/ribbon/3.7',1:'wtile/slit/3.7',3:'wtile/slit/3.7'},{cope:0xe3e1d8});for(const j of [0,2])bands(k,j,-E(k,j,t),E(k,j,t),12.2,H,3.7,.4,0xe6e4dc,1.1,t)
 const w=k.edge(9),[x,z]=w.at(0,-13.4);k.drum([x,z],13.4,13.4,0,14.6,'wtile/sparse/4.6',{sides:48,cope:0xe3e1d8});for(let i=0;i<4;i++)k.drum([x,z],13.6,13.6,3.4+i*3.2,3.6+i*3.2,'paint/blank',{sides:48,cope:null});{const N=36,g=new T.LatheGeometry([[13.2,0],[12,2],[9.6,4],[5.6,5.4],[0,6]].map(q=>new T.Vector2(...q)),N);put(x,k.y0+14.6,z,g,0x6d7a7c);for(let i=0;i<N;i++){const a=i/N*6.283;for(const [r0,y0,r1,y1] of [[13.3,.05,12.1,2.05],[12.1,2.05,9.7,4.05],[9.7,4.05,5.7,5.45]])beam([x+Math.cos(a)*r0,k.y0+14.6+y0,z+Math.sin(a)*r0],[x+Math.cos(a)*r1,k.y0+14.6+y1,z+Math.sin(a)*r1],.16,0x9aa5a6)}}
 k.box(1,W-23,3,4.2,20,.8,6.4,0xe3e1d8);k.columns(1,[W-32,W-26,W-20,W-14],5.4,0,4.2,.8,0xe3e1d8);k.door(1,W-23,0,{w:8,h:3.4,canopy:0,known:true,path:12,steps:3});k.sign(1,W-23,6.25,4.6,'전남대학교',1.1,'#1f5a3a');k.sign(0,0,.45,H-2.6,'전남대학교',2.4,'#1f5a3a',t);k.door(1,-W+12,0,{w:4,canopy:2.4});k.door(3,0,0,{w:5,h:3,canopy:3});back(k,2,2)
}
designs[31]=k=>{std(k,12.4,'cream',{face:'wide',step:4,short:20,end:'slit',cope:0xe3dcc9});strip(k,0,-6,4,.2,13.4,'smoke/cwband/4',.4);gate(k,0,-1,'도서관 별관',0xe3dcc9,9,4.4);back(k,12,6);back(k,15,0);k.door(4,6,0,{w:3.4,canopy:2,main:false})}
designs[32]=k=>{std(k,12.4,'white',{face:'pair',step:4,short:16,end:'sparse',cope:0xd5d2c8});for(const j of [0,2,3,28,22,12]){const W=E(k,j);bands(k,j,-W,W,4,12,4,.12,0xd5d2c8,.35)}gate(k,0,0,'도서관 열람실',0xd5d2c8,10,4.6);back(k,28,6);back(k,3,0);k.door(12,0,0,{w:3.4,canopy:2,main:false});
 for(const j of [0,2,3,28]){
 const L=E(k,j),n=Math.max(2,Math.round(2*L/5.52))
 for(let i=0;i<=n;i++){
 const s=(2*i/n-1)*(L-.57)
 if((j===0||j===3)&&Math.abs(s)<3.9||j===28&&Math.abs(s-6)<2)continue
 strip(k,j,s-.54,s+.54,0,12.6,'brick/blank',.32)
 }
 }
 strip(k,28,-12,-7,0,13.1,'smoke/cw/4.3',.62)
 for(const s of [-4,0,3])k.fins(28,s-.82,s+.82,11,.78,2.34,.036,.08,.39,0x838c90)
}
// 33 동물병원: 회색 석재 상자가 앞으로 나오고 가운데는 검은 유리 홀
designs[33]=k=>{const W=E(k,1),H=16.4;k.mass(k.p,0,H,{all:'granite/pair/4',1:[[4.6,'smoke/cw/4.6'],[H,'granite/sparse/4']],3:'granite/wide/4'},{cope:0xd0d3d3});k.mass(k.rect(1,-W-1,-1,3.4,-3),7,H+.8,{all:'silver/blank'},{cope:0xd0d3d3,soffit:0xc3c6c4});k.mass(k.rect(1,W-6.4,W+.6,3.4,-3),5,H+2,{all:'silver/blank'},{cope:0xd0d3d3,soffit:0xc3c6c4});strip(k,1,-1,W-6.4,0,H-.4,'smoke/cw/4',1);k.mass(k.rect(1,-W-1,-W+3.6,3.2,-2),0,7,{all:'slate/blank'},{cope:null});k.box(1,2.6,4,4.4,14,.3,5,0x5b6266);k.columns(1,[-3,8.4],6,0,4.4,.25,0x5b6266);for(let i=0;i<4;i++)k.box(1,.6+i*2.2,1.05,8,.18,5,.3,0xe3e6e6);k.door(1,2.6,1,{w:6,h:3.2,canopy:0,known:true,path:14});k.sign(1,W-3,3.5,14.4,'동물병원',1.5,'#24569c');back(k,0,10);back(k,3,0);k.door(2,-8,0,{w:3.6,canopy:2.2})}
designs[34]=shed('metal',4.4,0x5f8a7a)
// 35 만들마루: 짙은 회색 골강판 덩어리들과 주황 창틀
designs[35]=k=>{const O=0xd8683a;k.mass(k.p,0,8,{all:'darkmetal/sparse/4',6:'darkmetal/sparse/4'},{cope:0x4a5054});const W=E(k,0),t=k.rect(0,W-12,W+.4,.5,-13);k.mass(t,0,11.6,{all:'darkmetal/blank'},{cope:0x4a5054});const wn=(s,y,w,h,o)=>{k.box(0,s,o+.1,y,w,h,.3,O);k.box(0,s,o+.28,y+.4,w-.8,h-.8,.1,0x8fb4bc,glassBox);for(let i=1;i<3;i++)k.box(0,s-w/2+w*i/3,o+.36,y+.4,.1,h-.8,.06,0xe6e8e6)};wn(W-6,6,9.6,3.6,.5);wn(W-3,1.2,4.6,3,.5);k.box(0,W-9,.6,.2,4.6,4.4,.3,0xc9d2d2,glassBox);for(let i=0;i<4;i++)k.box(0,W-9,.8,.6+i*1.1,4.6,.12,.1,0xe6e8e6);wn(-W+4,4.4,5,2.6,0);k.box(0,-1.6,.3,0,5.4,4.2,1,O);k.box(0,-.4,.85,.1,2.6,3.2,.1,0x4d5a5e,glassBox);k.box(0,-W+5,.2,3.4,9,.3,.4,O);k.sign(0,W-6,.75,9.9,'만들마루',1.6,'#efece4');k.sign(0,-3.2,.85,2,'만들마루',.5,'#fff');k.door(0,-.4,.8,{w:2.8,canopy:0,known:true,path:6});back(k,4,4);back(k,2,4)}
// 36·38 언덕 위 미래교육관과 전돌 박공집
designs[36]=k=>{for(const [a,b] of [[-15,-5],[-4,5],[6,15]]){const q=k.rect(3,a,b,-1,-13);k.mass(q,0,3.8,{all:'cream/pair/3.8'},{cope:null});k.gable(q,1,3.8,2,0x8b8f8a,.6)}k.mass(k.rect(3,-15,15,-6,-8),0,3.2,'smoke/cw/3.2',{cope:0x8b8f8a});k.door(3,0,-1,{w:2.6,canopy:1.4,known:true,path:5});back(k,1)}
designs[38]=k=>{const q=k.rect(1,-7.4,7.4,0,-28);k.mass(q,0,7.4,{all:'wbrick/slit/7',0:'wbrick/blank'},{cope:null});k.gable(q,1,7.4,3.3,0x5f6568,.25,0xcac4b7);k.box(0,0,.12,0,8.6,6.4,.3,0x3b4347,cube,q);k.box(0,0,.3,.1,8,6.1,.08,0x5d6d72,glassBox,q);for(let i=0;i<=6;i++)k.box(0,-4+i*1.333,.38,.1,.1,6.1,.08,0x2f3538,cube,q);for(const y of [2,4])k.box(0,0,.38,y,8,.1,.08,0x2f3538,cube,q);for(const s of [-.6,.6])k.box(0,s,.1,8.6,.5,1.2,.12,0x2f3538,cube,q);k.sign(0,0,.2,7.4,'민주역사기념관',.7,'#2b2f31',q);k.mass(k.rect(0,-13,-2,-8,-30),0,3.6,{all:'cream/pair/3.6'},{cope:null});k.gable(k.rect(0,-13,-2,-8,-30),1,3.6,1.8,0x8b8f8a,.6);k.door(1,1.4,.42,{w:3,h:2.6,canopy:0,known:true,path:6})
 k.box(1,1.4,1.27,2.85,3.45,.09,1.72,0x899a9e)
 for(const x of [-.1,1.4,2.9]){
 const [a,b]=k.edge(1).at(x,2.1),[u,v]=k.edge(1).at(x,.47)
 beam([a,k.y0+2.88,b],[u,k.y0+3.67,v],.032,DARK)
 };
 for(let i=-3;i<=3;i++)k.box(1,i*1.23,.47,.2,.043,6.22,.082,0x202a2e)
 for(const s of [-1,1])k.brace(1,0,10.71,s*7.49,7.34,.15,.11,0x454f53)
}
// 37 민주마루: 흰 상자가 가는 기둥 위로 뻗은 공연장
designs[37]=k=>{k.mass(k.p,0,11,{all:[[4,'white/blank'],[11,'white/bays/7']],0:[[4,'white/blank'],[11,'white/bays/7']]},{cope:WHITE});for(const j of [0,3,4,5]){const W=E(k,j),n=Math.round(W*2/5);for(let i=0;i<n;i++){k.box(j,-W+2.5+i*5,.1,5.2,4,4.6,.14,0x9c5a48);k.box(j,-W+5+i*5,.3,4,.6,7,.7,WHITE)}k.box(j,0,.5,10.4,W*2+1,.9,1.2,WHITE)}const q=k.rect(5,-20,10,3,-22);k.mass(q,11,16.6,{all:'white/blank',0:'white/blank'},{cope:WHITE});const u=k.rect(7,-9,15,8,-13);k.mass(u,15,21.6,{all:'white/blank'},{cope:WHITE,soffit:0xd8d9d5});for(let j=0;j<4;j++){const W=E(k,j,u),n=Math.max(3,Math.round(W*2/3));for(let i=0;i<n;i++)k.box(j,-W+W*2*(i+.5)/n,.06,17.2,W*2/n*.6,2.8,.12,0x50646c,glassBox,u);k.box(j,0,.5,21.2,W*2+1.6,.6,1.4,WHITE,cube,u)}k.columns(7,[-7,13],5.6,0,15,.42,WHITE);k.box(7,3,4,14.2,23,.8,7.4,0xd8d9d5);k.open(k.rect(7,-9,15,8,.3));k.box(7,3,5,-.6,24,.6,10,0xb9b6ad);k.door(7,3,0,{w:8,h:3.2,canopy:0,known:true,path:14,steps:3});k.sign(7,3,.2,9,'민주마루',1.3,'#3b4347');k.door(0,8,0,{w:4,canopy:2.4});back(k,4,4)}
designs[39]=k=>{k.mass(k.p,0,6,{all:'paint/sparse/6'},{cope:0xb9bcbb});k.door(3,-8,0,{w:3.4,h:3,canopy:1.6,known:true,path:4});for(let i=0;i<7;i++)k.box(3,-2+i*2.4,.06,3.2,2.2,.1,.08,0xb3b5b0)}
designs[40]=k=>{k.mass(k.p,0,6.6,{all:'white/pair/3.3'},{cope:WHITE});k.box(3,0,1.4,3.2,16,.2,2.8,0x9a7352);k.door(3,0,0,{w:2.4,canopy:0,known:true,path:4})}
// 41 법학전문대학원 2호관: 흰 3층 기단 위 7층 탑
designs[41]=k=>{const W=E(k,3);k.mass(k.p,0,12,{all:'wtile/wide/3.9'},{cope:0xe3e1d8});const t=k.rect(0,-20,20,-1,-15);k.mass(t,12,28,{all:'wtile/pair/3.8',0:'wtile/pair/3.8'},{cope:0xe3e1d8});strip(k,0,-2,14,12,25,'aqua/cwband/3.8',.4,t);k.mass(k.rect(0,-20.4,-12,.4,-9,t),12,32,'wtile/slit/3.8',{cope:0xe3e1d8});for(const j of [0,3]){const w=E(k,j);bands(k,j,-w,w,3.9,12,3.9,.2,0xd3d1c8,.35)}k.sign(0,8,.5,26.4,'법학전문대학원',1.7,'#3b4347',t);k.box(0,0,2.6,3.6,14,.8,5.2,0xe3e1d8);k.columns(0,[-6,6],4.6,0,3.6,.6,0xe3e1d8);k.door(0,0,0,{w:6,h:3,canopy:0,known:true,path:8});k.door(3,2,0,{w:4,canopy:2.4});back(k,2,8);back(k,1,0)}
designs[42]=k=>{std(k,18.6,'terra',{face:'pair',step:3.7,short:12,end:'sparse',cope:0xa8705c,band:0xc79a87});gate(k,1,0,'법학전문대학원 프라임홀',0xd8bfb3,9,4.4);back(k,3,8)}
designs[43]=k=>{std(k,15.4,'white',{face:'wide',step:3.8,short:15,end:'pair',cope:WHITE,band:0xd5d6d2,pier:[7.6,.5,.3,0xd8d9d5]});strip(k,8,-5,5,.2,16.4,'gray/cwband/3.8',.4);gate(k,8,0,'전남대사대부고',WHITE,11,5);k.door(9,-10,0,{w:3.6,canopy:2.2});back(k,4,-12);back(k,4,16);back(k,7,2)}
// 44 부설중학교: 회색 4층, 살구색 1층, 현관 위 주황 세로살 탑
designs[44]=k=>{std(k,15.6,'gray',{face:'wide',step:3.8,short:13,end:'pair',cope:0xc9cbca,band:0xc9cbca});for(const j of [0,3,1,6,4]){const W=E(k,j);strip(k,j,-W,W,0,3.8,'peach/wide/3.8',.15)}const j=5,s=0;k.mass(k.rect(j,s-3.4,s+3.4,1.4,-2),3.8,19,'gray/blank',{cope:0xc9cbca,soffit:0xc9cbca});for(let i=0;i<9;i++)k.box(j,s-3+i*.75,1.7,4.2,.3,14.4,.6,0xc07a42);k.box(j,s,2.6,3.2,9,.7,5,0xc9cbca);k.columns(j,[s-3.8,s+3.8],4.6,0,3.2,.5,0xc9cbca);k.door(j,s,0,{w:5,h:2.9,canopy:0,known:true,path:12});k.sign(j,s+9,.3,3.2,'전남대학교사범대학부설중학교',.6,'#3b4347');back(k,0,10);back(k,3,-14)}
designs[45]=k=>{std(k,15.6,'granite',{face:'wide',step:3.8,short:15,end:'sparse',cope:0xd5d2c8,band:0xd5d2c8});k.mass(k.rect(0,-24,-14,.4,-9),0,19,'granite/slit/3.8',{cope:0xd5d2c8});gate(k,0,6,'사범대학 1호관',0xd5d2c8,10,4.6);back(k,11,2);back(k,1,2);k.door(12,0,0,{w:3.4,canopy:2,main:false})}
// 46 과학교육관: 흰 벽과 주황 벽돌 기단 5층, 앞마당 쪽 유리 승강기탑
designs[46]=k=>{std(k,19.4,'white',{face:'ribbon',step:3.8,short:27,end:'sparse',cope:WHITE});for(const j of [7,1]){const W=E(k,j);strip(k,j,-W,W,0,7.6,'terra/wide/3.8',.15);bands(k,j,-W,W,7.6,19,3.8,.4,WHITE,.9)}const W=E(k,6);k.mass(k.rect(6,-2.4,2.4,3.4,-1),0,23.4,{all:'aqua/cw/3.8'},{cope:0xd8dcdc});k.box(6,0,3.5,20.4,4.8,3,.2,0x3f7fc0);k.sign(6,0,3.7,21.6,'46',1.4,'#fff');for(const y of [11.4,15.2])k.box(6,-W+3.4,1.2,y,6.4,1.1,2.4,WHITE);k.box(6,W-4,.2,5,6,13,.4,0xcdd0ce);k.door(6,4.6,0,{w:3.6,canopy:2.2,known:true,path:8});k.door(7,-6,0,{w:5,h:3,canopy:3});back(k,1,4);back(k,0,2)}
designs[47]=k=>{k.mass(k.p,0,15.4,{all:'terra/wide/3.8',1:'terra/pair/3.8',3:'terra/pair/3.8'},{cope:0xdcd6dc});for(const j of [0,2]){piers(k,j,5.4,.7,.5,15.2,0xdcd6dc);bands(k,j,-E(k,j),E(k,j),3.8,15,3.8,.3,0xdcd6dc,.4)}k.box(0,0,.6,15,45,.7,1.6,0xdcd6dc);k.mass(k.rect(3,-5,5,3,0),0,3.6,'granite/sparse/3.6',{cope:0xdcd6dc});gate(k,2,8,'사범대학 체육교육관',0xdcd6dc,9,4.4);back(k,0,-6);k.door(3,0,3,{w:3,canopy:1.6,main:false})}
// 48·49 사회과학대학: 흰 틀과 주황 벽돌 띠, 남쪽 넓은 계단 위 현관
designs[48]=k=>{std(k,19,'white',{face:'wide',step:3.7,short:12,end:'sparse',cope:WHITE});for(const j of [7,8,0,10,16,21,23,24]){const W=E(k,j);for(let y=2.9;y<18;y+=3.7)k.box(j,0,.12,y+.9,W*2-.6,.9,.16,0xb5664c);piers(k,j,6.2,.6,.7,19,WHITE);k.box(j,0,.6,18.2,W*2+.6,1,1.4,WHITE)}const s=-E(k,7)+7;k.mass(k.rect(7,s-7,s+4,1.4,-6),0,24,{all:'white/slit/3.7'},{cope:WHITE});strip(k,7,s-4,s+1,4,20,'terra/pair/3.7',1.6);k.box(7,s,5.6,4.2,16,.7,8,WHITE);k.stairs(7,s-10,s+8,3,12,0xd5d3cb,.42);k.door(7,s,1.4,{w:7,h:3.2,canopy:0,known:true,path:16});k.door(10,0,0,{w:4,canopy:2.4});back(k,21,4);back(k,24,0);k.sign(7,E(k,7)-10,.8,17,'사회과학대학',1.4,'#3b4347')}
designs[49]=k=>{std(k,15.4,'white',{face:'pair',step:3.8,short:10,end:'sparse',cope:WHITE,band:0xd8d9d5});for(const j of [0,13,16]){for(const y of [3.8,7.6,11.4])k.box(j,E(k,j)-3,1.1,y,4.6,1.05,2.2,WHITE)}gate(k,0,-2,'사회과학대학 별관',WHITE,8.4,4);back(k,16,0);back(k,15,2)}
// 50 산학협력공학관: 흰 격자 8층, 가운데 푸른 유리 줄
designs[50]=k=>{const H=31;k.mass(k.p,0,H,{all:'white/wide/3.8'},{cope:WHITE});for(const j of [0,1,2,3]){piers(k,j,4.7,.8,.5,H,WHITE);bands(k,j,-E(k,j),E(k,j),3.6,H,3.8,.5,WHITE,.9)}for(const j of [0,2]){strip(k,j,-2.8,2.8,3.8,H-1,'azure/cw/3.8',.55)}k.box(0,0,2.2,3.4,12,.9,4.4,0x3f7fb0);k.sign(0,0,4.5,3.8,'산학협력공학관',.7,'#fff');k.columns(0,[-5,5],3.8,0,3.4,.4,0xd8dad8);k.door(0,0,0,{w:5,h:3,canopy:0,known:true,path:7});back(k,2,6)}
designs[51]=k=>{k.mass(k.p,0,11.8,{all:'white/wide/3.9'},{cope:0x999889});for(const j of [0,2,6,10])k.box(j,0,.2,11.2,E(k,j)*2,.7,.5,0xc8c4bc);gate(k,0,2,'산학협력2관',LINT,8,3.8);back(k,10,4);k.door(2,-4,0,{w:3,canopy:1.8,main:false});
 for(const j of [0,2,10])piers(k,j,5.7,.61,.46,11.68,0xd5d4cc)
 k.mass(k.rect(10,-8,-1,-.75,-7.6),11.78,14.41,'white/sparse/2.6',{cope:GRAN})
}
designs[52]=k=>{
k.mass(k.p,0,11.1,{all:'orange/pair/3.7',3:'cocoa/blank'},{cope:0x71605a})
 for(const j of [0,2,3,6])k.box(j,0,.26,10.86,2*E(k,j)+.83,.43,1.13,0x6c5950)
 const q=k.rect(3,-4.6,2.9,3.3,-1)
 k.mass(q,0,14.58,'azure/cw/3.55',{cope:null,autoRoof:false})
 k.mass(q,14.58,17,'silver/blank',{cope:0x7f858a})
 for(const j of [0,1,3]){
 const w=E(k,j,q)
 k.fins(j,-w,w,Math.ceil(w*1.5)+1,.1,14.5,.093,.12,.09,0x9da6a3,q)
 for(let y=1.8;y<14.4;y+=1.8)k.box(j,0,.09,y,w*2,.08,.14,0x879392,cube,q)
 }
 strip(k,3,4.1,6.6,0,14.4,'aqua/cw/3.6',3.1)
 for(const x of [4,6.7])k.box(3,x,1.6,0,.27,14.6,3.3,WHITE)
 k.box(3,-3,4.19,2.85,3.41,.36,2.25,0x577995)
 k.door(3,-3,3.35,{w:2.77,h:2.56,canopy:0,path:6})
 k.box(3,-5.57,.14,8.6,2.09,1.1,.25,0x225a87)
 k.sign(3,-5.57,.28,9.12,'산학협력관3',.31)
 for(const j of [0,2])for(let x=-E(k,j)+2;x<E(k,j)-1;x+=5.4){
 k.box(j,x,.52,4.82,.99,.69,.73,0xd2d1ca)
 k.louvers(j,x-.42,x+.42,4.9,.51,.1,.79,0x8b8980)}
 back(k,6,2)
}
// 53 산학협력브랜드숍: 담쟁이가 오르는 흰 2층, 청록 글씨
designs[53]=k=>{k.mass(k.p,0,7.6,{all:'paint/blank'},{cope:WHITE});k.box(2,6,.08,.7,4.6,2.6,.14,0x5d7379,glassBox);k.box(2,-7,.08,4.4,2,2,.14,0x3b4347);k.box(2,-5.4,.12,2.4,7,2,.3,0x6f9448);k.box(2,-4,.14,1.6,4,1.2,.34,0x7da054);k.sign(2,5,.15,6.2,'Everything',1,'#2f97a8');k.sign(2,6.4,.15,5,'Is Okay',1,'#2f97a8');k.box(2,0,1.8,0,20,.9,.12,0x9a9c97);k.door(1,0,0,{w:2.2,canopy:1.2,known:true,path:3});k.door(0,-4,0,{w:2,canopy:1,main:false})}
designs[54]=k=>{const P=k.p;k.mass(P,0,11.8,{all:'darkmetal/sparse/3.9',4:'umber/pair/3.9',0:'umber/pair/3.9'},{cope:0x5b6266});strip(k,5,2,6,0,11.4,'smoke/cw/3.9',.2);k.box(5,-1,1.6,3.2,8,.5,3.2,0x3b4347);k.sign(5,-1,3.25,3.25,'생체재료개발센터',.55,'#efece4');k.door(5,-1,0,{w:3.6,canopy:0,known:true,path:7});back(k,0,8);k.door(4,-6,0,{w:3.6,canopy:2.2})}
// 55 생활과학대학: 잿빛 벽돌 3~4층, 감색 벽기둥
designs[55]=k=>{std(k,15.4,'cocoa',{face:'ribbon',step:3.8,short:14,end:'pair',cope:0x5b6266,pier:[8.4,1.1,.5,0x4b5668]});for(const j of [8,9,6,1]){const W=E(k,j);bands(k,j,-W,W,3.6,15,3.8,.08,0xb9b0a6,.2);k.mass(k.rect(j,-W+2,W-2,-2,-6),15.4,17.8,'gray/ribbon/2.4',{cope:0x5b6266});for(let i=0;i<5;i++)k.box(j,-W+6+i*(W*2-12)/4,.7,0,.9,1,.7,0xe0e1dd)}gate(k,9,2,'생활과학대학',LINT,10,4.8);k.door(8,-12,0,{w:3.6,canopy:2.2});back(k,6,8);back(k,1,-6)}
// 56·57·64·105 북동쪽 기숙사
designs[56]=k=>{redbrick(k,17.6,{face:'dorm',step:3.4,short:13,end:'blank',band:0xb99385});gate(k,6,4,'정아학사',LINT,8.4,4);back(k,2,6)}
designs[57]=k=>{std(k,17.6,'slate',{face:'dorm',step:3.4,cope:0xc3c9cb});for(const j of [0,2]){strip(k,j,-4,3,.2,18.4,'azure/cwband/3.4',.4);for(const s of [-20,14])strip(k,j,s-2,s+2,0,17.6,'paint/dorm/3.4',.25)}gate(k,2,0,'보람학사',LINT,9,4);back(k,0,8)}
designs[64]=k=>{redbrick(k,8.6,{face:'wide',step:4.2,short:22,end:'pair',cope:0xd5cdbf});strip(k,0,-11,-6,0,10.84,'azure/cw/3.61',.6)
 k.box(0,-8.5,.47,10.77,5.57,.45,1.14,0xc6ced3)
 gate(k,0,2,'광주생활관 관리동',LINT,10,4.6);back(k,4,6);k.door(1,4,0,{w:3.4,canopy:2,main:false})}
designs[105]=k=>{const H=35;k.mass(k.p,0,H,{all:[[4.4,'smoke/shop/4.4'],[H,'terra/dorm/3.3']]},{cope:0xe0ddd5});for(const j of [4,5,1,2]){const W=E(k,j);strip(k,j,-W+12,W-10,4.4,H,'white/dorm/3.3',.2);strip(k,j,-W+12,-W+15,4.4,H+1,'cobalt/cw/3.3',.35)}for(const j of [0,3,4,5,1,2]){const W=E(k,j);k.box(j,0,.35,4.2,W*2+.8,1.1,1,0xdedbd2);k.columns(j,Array.from({length:Math.max(2,Math.round(W/3.4))},(_,i,)=>-W+1+i*(W*2-2)/(Math.max(2,Math.round(W/3.4))-1)),.2,0,4.3,.8,0xc9c6bc,false)}k.mass(k.rect(0,-5,5,-1,-9),H,H+4,'terra/blank',{cope:0xe0ddd5});k.sign(0,0,.3,H-2.6,'청아관',2.2,'#efece4');k.door(1,0,.3,{w:6,h:3.2,canopy:3,known:true,path:9});k.door(3,0,.3,{w:4,canopy:2.4});back(k,5,-10)}
// 58·59 남쪽 생활관: 회색 줄무늬 7층과 갈색·흰 6층
designs[58]=k=>{const H=25.4;k.mass(k.p,0,H,{all:[[3.8,'slate/pair/3.6'],[H,'ltile/dorm/3.6']]},{cope:0xb9bcc0});for(const j of [0,3,6,9]){const W=E(k,j);for(let i=0;i<6;i++)k.box(j,-W+1.6,.12,5+i*3.6,3.2,1.8,.16,0x7c838a);const n=Math.round(W*2/5);for(let f=1;f<7;f++)for(let i=1;i<n;i++)if(i%2){k.box(j,-W+i*5,.7,f*3.6+.4,3.6,.18,1.3,0xd0c9b4);k.box(j,-W+i*5,1.3,f*3.6+.5,3.6,.95,.1,0xc9bd98)}}strip(k,9,-3,3,3.8,H+1.4,'sand/pair/3.6',.4);k.box(3,0,2,3.4,14,.8,4,0x5f79a0);k.columns(3,[-6,-2,2,6],3.6,0,3.4,.6,0x5f79a0,false);k.door(3,0,0,{w:5,h:3,canopy:0,known:true,path:7});back(k,9,8);back(k,6,0);k.sign(0,2,.15,H-2.4,'이룰학사',1.8,'#3b4347')}
designs[59]=k=>{const H=21.6;k.mass(k.p,0,H,{all:[[3.8,'umber/shop/3.8'],[H,'gray/dorm/3.5']]},{cope:0xd5cdbf});for(const j of [5,0,4,6,11]){const W=E(k,j);bands(k,j,-W,W,7.3,H-1,3.5,.12,0x9b7a68,.8)}strip(k,5,-4,4,3.8,H+1,'umber/pair/3.5',.3);gate(k,5,4,'한울학사',LINT,9,4.2);back(k,0,4);back(k,6,0)}
// 60~63·81 예향학사: 주황 벽돌 기단과 회랑, 흰 난간 발코니가 줄지은 12층
const yeh=(k,H,name,front,backs)=>{k.mass(k.p,0,8.8,{all:[[4.6,'orange/blank'],[8.8,'orange/ribbon/4.2']]},{cope:0xe3dccd});k.mass(shrink(k.p,.93),8.8,H,{all:'cream/dorm/3'},{cope:0xe3dccd});const u=shrink(k.p,.93);u.forEach((_,j)=>{const W=E(k,j,u);if(W<8)return;strip(k,j,-W,-W+4,8.8,H+.8,'orange/slit/3',.2,u);strip(k,j,W-3,W,8.8,H+1.4,'cobalt/cw/3',.15,u);const n=Math.floor((W*2-9)/4);for(let f=0;f<(H-10)/3-.6;f++)for(let i=0;i<n;i++){const s=-W+6.4+i*4;k.box(j,s,.7,9.6+f*3,2.8,.16,1.3,0xe6e6e1,cube,u);k.box(j,s,1.3,9.7+f*3,2.8,.95,.08,0xeef0ee,cube,u)}});k.p.forEach((_,j)=>{const W=E(k,j);if(W<8)return;k.box(j,0,.5,4.4,W*2+.6,.5,1.4,0xe3dccd);k.box(j,0,.5,8.6,W*2+.6,.5,1.4,0xe3dccd);k.columns(j,Array.from({length:Math.round(W*2/6)+1},(_,i)=>-W+.8+i*(W*2-1.6)/Math.round(W*2/6)),.7,4.6,8.7,.7,0xe3dccd)});gate(k,front,2,name,LINT,9,4.4);for(const [j,s] of backs)back(k,j,s)}
designs[60]=k=>yeh(k,38,'예향학사 A동',0,[[4,10],[2,2]]);designs[61]=k=>yeh(k,38,'예향학사 B동',0,[[7,6],[4,-10]]);designs[62]=k=>yeh(k,38,'예향학사 C동',0,[[2,8]]);designs[63]=k=>{yeh(k,38,'예향학사 D동',10,[[9,6],[7,2]]);
 const q=shrink(k.p,.93),w=E(k,8,q)
 for(let y=9;y<37;y+=3)k.box(8,0,.15,y,2*w,.75,.32,0xdba48e,cube,q)
 for(const x of [-w+.6,w-.6])k.louvers(8,x-.59,x+.59,8.8,29,.34,.27,0xdbd8ca,q)
 k.louvers(8,-7,7,0,1.64,.23,3.67,0x789056)
 k.fins(8,-7,7,8,0,1.72,.1,.1,3.62,0x52653e)
}
designs[81]=k=>{k.mass(k.p,0,9.8,{all:'orange/sparse/4.4'},{cope:0xe3dccd});for(const j of [22,20,18,17,23]){const W=E(k,j);strip(k,j,-W+1,W-1,5.2,8.6,'aqua/cwband/3.4',.5);strip(k,j,-W+1,W-1,.1,3.8,'smoke/shop/3.8',.1);k.box(j,0,.6,3.9,W*2,.9,1.4,0xe6dfd2)}k.columns(22,[-12,-6,0,6,12],.6,0,3.9,.7,0x8f8d86,false);k.sign(22,-6,1.35,4.35,'예향학사 학생식당',.7,'#3b4347');k.door(22,0,.2,{w:6,h:3,canopy:0,known:true,path:7});k.door(18,0,0,{w:4,canopy:2.4});back(k,23,2);back(k,0,2)}
designs[65]=k=>{k.mass(k.p,0,7.4,{all:'cream/pair/3.6'},{cope:0xb5673f});k.door(1,0,0,{w:3,canopy:1.8,known:true,path:4});k.sign(1,-6,.12,6.4,'서남해안황칠협동조합',.7);back(k,3,4)}
designs[66]=k=>{k.mass(k.p,0,7.4,{all:'white/pair/3.6'},{cope:0x5f8a7a});k.door(1,0,0,{w:2.6,canopy:1.6,known:true,path:4});k.sign(1,0,.12,6.4,'석면환경센터',.7)}
designs[67]=k=>{k.mass(k.p,0,3.8,{all:'terra/pair/3.8'},{cope:null});k.hip(k.p,3.8,2.2,0x5f6568,.2,.8);k.door(0,0,0,{w:2.8,canopy:1.4,known:true,path:4});k.sign(0,0,.12,3.2,'수목원 관리동',.5,'#efece4')}
// 68·69 수의과대학
designs[68]=k=>{std(k,15.4,'cocoa',{face:'bays',step:3.8,short:13,end:'pair',cope:0x5d4a42});k.mass(k.rect(1,-21,-14,.4,-8),0,18.6,'cocoa/slit/3.8',{cope:0x5d4a42});for(const j of [1,7])pipes(k,j,[-12,-4,4,12],15.2,0xc9cbca);k.box(1,2,1.6,3.3,14,.6,3.2,0xd8d5cc);k.door(1,2,0,{w:5,h:3,canopy:0,known:true,path:8});back(k,7,-6);back(k,4,0)}
designs[69]=k=>{std(k,8.32,'russet',{face:'bays',step:4,short:15,end:'pair',cope:0xa8705c});for(const j of [1,7,2]){const W=E(k,j),n=Math.round(W*2/6);for(let i=0;i<n;i++)k.box(j,-W+3+i*6,.2,3.7,3.4,.35,.4,0xe0d8cb)}gate(k,1,-10,'수의과대학 2호관',0x49494b,5.8,2.1);k.door(0,2,0,{w:3.4,canopy:2});back(k,7,8);back(k,2,4);
 const L=E(k,1),n=Math.round(L*2/3.3)
 for(let i=0;i<n;i++){
  const x=-L+(i+.5)*2*L/n
  if(Math.abs(x+10)<3.6)continue
  k.fins(1,x-1,x+1,12,.96,1.88,.042,.06,.11,0xafa79a)
  for(const y of [.91,2.84,4.96,6.9])k.box(1,x,.1,y,2.34,.11,.29,0xd5ccc3)
 }
 pipes(k,1,[-17.6,1.6,20.5],8.2,0x856051)
}
designs[70]=k=>{k.mass(k.p,0,7.8,{all:'darkmetal/sparse/3.9'},{cope:0x5b6266});k.mass(k.rect(1,-14,-5,6,0),0,3.4,{all:'paint/pair/3.4'},{cope:null});k.gable(k.rect(1,-14,-5,6,0),0,3.4,1.2,0xb9bcbb,.3);k.door(1,4,0,{w:3,canopy:1.8,known:true,path:5});back(k,3,0)}
// 71·72·75 약학대학: 잿빛 벽돌에 돌출한 벽기둥, 유리 현관과 연결 다리
designs[71]=k=>{std(k,12.6,'cocoa',{face:'ribbon',step:4,short:20,end:'pair',cope:0xb9b0a6,pier:[8.3,1.1,.8,0x75594f]});for(const j of [3,5]){const W=E(k,j);bands(k,j,-W,W,1,12,4,.1,0xc3b9ae,.25)}strip(k,5,-4,3,0,8.6,'clear/cw/2.8',.4);k.box(5,-.5,.6,8.4,8,.5,1.4,0xc3b9ae);k.door(5,-.5,.4,{w:5,h:3,canopy:0,known:true,path:9});gate(k,3,6,'약학대학 1호관',0xc3b9ae,9,4.4);back(k,3,-14);k.sign(0,0,.12,11,'약학대학',1.3)}
designs[72]=k=>{std(k,12.6,'cocoa',{face:'ribbon',step:4,end:'blank',cope:0xb9b0a6,pier:[9,1,.7,0x75594f]});const W=E(k,1);k.mass(k.rect(0,-9,1,3.4,-1),0,7.4,'brick/blank',{cope:0x9a7468});strip(k,0,1,9.4,0,8.6,'azure/cw/2.8',3);k.mass(k.rect(0,1,9.4,3.2,-1),8.6,9,'silver/blank',{cope:null});k.door(0,4,3,{w:3.4,canopy:0,known:true,path:6,steps:3});gate(k,3,-8,'약학대학 2호관',0xc3b9ae,9,4.4);back(k,1,10)}
designs[75]=k=>{
k.mass(k.p,0,13.2,{all:'cocoa/ribbon/4.3',0:'cocoa/blank'},{cope:0xc7c6b9})
 const w=E(k,0)
 for(const x of [-w+.3,-2.22,2.22,w-.3])k.box(0,x,.37,0,.56,13.16,.75,0x604743)
 for(const x of [-3.99,0,3.99])for(const y of [1.4,4.63,8.14]){
 if(!x&&y<8)continue
 const h=y>8?1.71:1.29,W=x?2.97:3.83,b=x>0&&y<8?y-1:y
 k.box(0,x,.11,b,W,h,.19,0x47515b,glassBox)
 for(const dy of [0,h])k.box(0,x,.26,b+dy,W,.15,.47,0xc1b7a9)
 k.fins(0,x-W/2,x+W/2,4,b,h,.07,.14,.23,0x3a3733)
 }
 strip(k,0,-1.85,1.85,0,6.26,'smoke/cw/3.1',.12)
 k.box(0,0,.44,6.26,4.26,.28,.95,0xb3a698)
 k.door(0,0,.16,{w:3.17,h:2.43,canopy:0,path:8,approach:16})
 back(k,3,2)
 k.bridge(k.edge(1).at(-8,0),k.edge(1).at(-8,9.2),3.2,5.4,3.6,0x5b413c)
}
designs[73]=k=>{k.mass(k.p,0,11.4,{all:[[3.8,'white/pair/3.8'],[11.4,'umber/pair/3.8']]},{cope:0x8b7166});strip(k,2,-10,14,3.8,7.6,'white/wide/3.8',.2);for(let i=0;i<6;i++)k.box(2,-8+i*4,.3,4.2,.4,.6,.4,[0x8fb56b,0xe0b04a,0xc96b5a,0x6fa3c4][i%4]);k.box(2,2,1.8,3.2,10,.5,3.6,0xe6e4dc);k.door(2,2,0,{w:4,canopy:0,known:true,path:10});k.sign(2,-14,.2,6.6,'전남대 어린이집',.9,'#4b6b3a');back(k,0,10);back(k,1,0)}
designs[74]=k=>{k.mass(k.p,0,11,{all:'cream/ribbon/3.6'},{cope:0x7fa3b8});k.door(0,0,0,{w:2.8,canopy:1.8,known:true,path:4});k.sign(0,0,.12,9.8,'연구실안전관리센터',.8);
 k.mass(k.rect(3,-2.74,2.74,1.2,-1),0,12.4,'pink/pair/4',{cope:null})
 k.door(3,-.83,1.2,{w:1.25,canopy:0,main:false})
}
// 76~80 예술대학: 적갈색 벽돌, 창 위 돌림띠와 홈통, 넓은 돌계단 앞마당
designs[76]=k=>{redbrick(k,14.8,{face:'wide',step:3.7,short:13,end:'sparse',pier:[6.4,.7,.5,0x7f564b]});for(const j of [8,17,12,14,15]){const W=E(k,j);k.box(j,0,.25,13.6,W*2+.3,1.2,.6,0x99a0a0);pipes(k,j,[-W+1,W-1],14.6,0xb9bcbb)}gate(k,8,2,'예술대학 1호관',0xb9a497,10,4.8);k.door(12,-8,0,{w:4,canopy:2.4});back(k,17,4);back(k,15,0)}
designs[77]=k=>{std(k,12.2,'terra',{face:'wide',step:4,short:14,end:'pair',cope:0x99a0a0,band:0xc99683});gate(k,16,0,'예술대학 2호관',LINT,9,4.4);k.door(3,4,0,{w:4,canopy:2.4});back(k,7,0);back(k,13,2);k.sign(3,-8,.15,10.4,'예술대학',1.3)}
designs[78]=k=>{redbrick(k,14.8,{face:'wide',step:3.7,short:15,end:'blank',pier:[5.8,.6,.4,0x7f564b]});for(const y of [5.6,8.4,11.2])for(const j of [16,17])k.box(j,E(k,j)-3,.12,y,5.4,.25,.3,0x77493d);for(const [j,c] of [[12,0x46536b],[12,0xe3e1da],[12,0xd8b14a]]);[0x5f5878,0xe3e1da,0x7d8f6a,0xd8b14a].forEach((c,i)=>k.box(12,-4,.16,10.4-i*2.2,16,1.7,.06,c));k.stairs(12,-14,14,1.4,5,0xbdbab1,.6);k.box(12,10,1.6,3.4,7,1.6,3.2,0xdedbd2);k.door(12,10,0,{w:4,canopy:0,known:true,path:7,steps:2});k.door(19,2,0,{w:3.6,canopy:2.2});k.box(16,E(k,16)+2.4,-2,2.6,4,1.2,4,0xd8d0c0);back(k,13,4);back(k,14,-10)}
designs[79]=k=>{k.mass(k.p,0,6.4,{all:'slate/blank',3:'slate/sparse/6'},{cope:0x3b4347});k.box(3,3,.1,0,5.6,5,.14,0xb3b9b9);for(let y=.4;y<5;y+=.4)k.box(3,3,.19,y,5.6,.06,.05,0x8f9797);k.box(3,1,1.2,5.4,12,.4,2.6,0x3b4347);k.door(3,-5,0,{w:2.2,canopy:0,known:true,path:5});back(k,1)}
designs[80]=k=>{k.mass(k.p,0,7.6,{all:'slate/pair/3.8',0:'slate/wide/3.8'},{cope:0x3b4347});for(const s of [-9,-2])k.box(2,s,.1,0,4.6,4.2,.14,0xb3b9b9);k.door(2,6,0,{w:3,canopy:1.8,known:true,path:5});back(k,0,6)}
// 82 용봉관: 1950년대 적벽돌 3층. 가운데 탑과 흰 세로살 현관, 흰 테를 두른 오르내리창
designs[82]=k=>{
 const W=E(k,4),H=12.8,q=k.p;k.mass(q,0,H,{all:'brick/blank'},{cope:0xcfc9bc});for(let j=0;j<5;j++){const w=E(k,j);if(w<4)continue;const n=Math.max(2,Math.round(w*2/3.7));for(let i=0;i<n;i++)for(let f=0;f<3;f++){const s=-w+w*2*(i+.5)/n;if(j===4&&Math.abs(s)<6)continue;const y=1.3+f*4;k.box(j,s,.05,y-.1,2.1,2.7,.16,0xe6e2d8);k.box(j,s,.1,y,1.8,2.5,.12,0x5f757c,glassBox);k.box(j,s,.17,y+1.2,1.8,.1,.06,0xefece4);k.box(j,s,.17,y,.09,2.5,.06,0xefece4);k.box(j,s,.16,y-.28,2.3,.18,.3,0xcfc9bc)}for(const y of [4.4,8.4,H-.7])k.box(j,0,.1,y,w*2+.3,.22,.4,0xcfc9bc);k.box(j,0,.15,0,w*2+.4,.9,.5,0xb3afa5)}
 const t=k.rect(4,-5.4,5.4,1.4,-9);k.mass(t,0,17.6,{all:'brick/blank'},{cope:0xcfc9bc});const u=k.rect(4,-3.8,3.8,.2,-7.4);k.mass(u,17.6,24.4,{all:'brick/slit/5'},{cope:0xcfc9bc});k.mass(kit.shrink(u,.75),24.4,26,'brick/blank',{cope:0xcfc9bc});for(let j=0;j<4;j++)for(const s of [-1.4,1.4])k.box(j,s,.1,19,.9,3.8,.2,0xe6e2d8,cube,u);for(let i=0;i<5;i++)k.box(4,-3.4+i*1.7,1.8,3.6,.55,12.6,1,0xefece4);k.box(4,0,1.5,4,7,11.8,.3,0x56696f,glassBox);k.box(4,0,3.6,3.3,11,.7,5.6,0xefece4);k.columns(4,[-5,-1.8,1.8,5],6,0,3.3,.45,0xefece4);k.door(4,0,1.5,{w:5,h:2.9,canopy:0,known:true,path:10,steps:3});k.sign(4,0,6.45,3.55,'용봉관',.6,'#4b3b33');const e=k.edge(0);k.box(0,0,.3,9.6,.2,4,.2,0x8f989b,pole);k.door(1,0,0,{w:3.6,canopy:2});k.door(3,2,0,{w:2.6,canopy:1.4,main:false})
}
// 83 용봉문화관: 밝은 석재와 옥상의 철선 원통, 1층 카페
designs[83]=k=>{k.mass(k.p,0,15.8,{all:'granite/pair/3.9',15:'granite/wide/3.9',0:'granite/sparse/3.9'},{cope:0xd5d2c8});for(const j of [15,14,0]){const W=E(k,j);strip(k,j,-W+.6,W-.6,.2,3.6,'smoke/shop/3.6',.1);k.box(j,0,1,3.7,W*2,.6,2.2,0x5f5a86)}k.sign(15,-10,2.15,4,'투썸플레이스',.5,'#fff');const [x,z]=k.edge(14).at(2,-9);for(const y of [16,17.6,19.2,20.8])put(x,k.y0+y,z,new T.TorusGeometry(6,.09,6,40).rotateX(Math.PI/2),0xd8dcdc);for(let i=0;i<20;i++){const a=i/20*6.283;part(x+Math.cos(a)*6,k.y0+15.8,z+Math.sin(a)*6,.12,5,.12,0xd8dcdc)}strip(k,15,6,14,3.8,15.4,'azure/cwband/3.9',.35);k.door(15,4,.15,{w:6,h:3.2,canopy:0,known:true,path:8});k.sign(15,-6,.15,14,'용봉문화관',1.6,'#3b4347');k.door(1,4,0,{w:5,h:3,canopy:3});back(k,0,-4)}
// 84~86 용지관: 둥근 기둥 위 청록 유리벽과 큰 화강석 벽, 남쪽 동 사이 넓은 계단
designs[84]=k=>{const H=24,b=k.pull(0,2.4,k.pull(2,2.4));k.mass(b,0,8.8,{all:[[4.2,'smoke/shop/4.2'],[5.6,'cream/blank'],[8.8,'smoke/cwband/3.2']]},{cope:null});k.mass(k.p,8.8,H,{all:'teal/cw/3.8',1:'granite/sparse/3.8',3:'granite/blank'},{cope:0xd5d2c8,soffit:0xd8d5cb});for(const j of [0,2]){const W=E(k,j);k.open(k.rect(j,-W,W,.3,-2.2));k.columns(j,Array.from({length:10},(_,i)=>-W+1.6+i*(W*2-3.2)/9),-1,0,8.8,1.3,0xb5b8b6);k.box(j,0,-1.2,4,W*2,2.6,1.2,0xcdc5b6)}strip(k,0,-E(k,0),-E(k,0)+10,0,H+.6,'granite/blank',.3);for(let y=4;y<22;y+=3.8){k.box(1,0,1.8,y,10,.3,3.6,0xdcd9d0);k.box(1,0,3.5,y,10,1.1,.2,0xe3e0d7);k.box(1,-5,1.8,y,.2,1.1,3.6,0xe3e0d7)}k.sign(3,0,.15,22,'용지관',2,'#24476f');k.door(0,6,-2.4,{w:6,h:3.2,canopy:0,known:true,path:9});k.door(2,-6,-2.4,{w:5,h:3,canopy:0,main:false});back(k,1,3)}
designs[85]=k=>{k.mass(k.p,0,20.4,{all:'teal/cwband/3.9',3:'granite/blank',9:'granite/blank',4:'granite/slit/3.9'},{cope:0xd5d2c8});strip(k,2,8,13.5,0,21.2,'granite/blank',.4);k.door(4,2,0,{w:6,h:3.2,canopy:3,known:true,path:8});back(k,1,-4)}
designs[86]=k=>{k.mass(k.p,0,16.6,{all:'teal/cw/3.9',7:'granite/sparse/3.9',1:'granite/sparse/3.9'},{cope:0xd5d2c8});strip(k,0,-20.6,-13,0,17.4,'granite/blank',.5);strip(k,0,4,12,0,17.4,'granite/blank',.5);k.box(0,-4,4,-.4,16,.8,8,0xc9c6bc);k.stairs(0,-12,4,8,7,0xc9c6bc,.42);k.box(0,-4,2.6,4,14,.4,5,0x5b6266);k.door(0,-4,0,{w:6,h:3.2,canopy:0,known:true,path:15});back(k,6,8);back(k,7,-4);
 k.box(0,0,.3,3.87,E(k,0)*2,1.13,.74,0xd6d5ca)
 k.box(0,0,.4,8.3,E(k,0)*2,.78,.88,0xcfc8bb)
}
// 87·181 인문대학 1호관: 1955년 붉은 벽돌 2~3층, 주황빛 모임지붕과 돌림띠
designs[87]=k=>{k.mass(k.p,0,11.6,{all:'brick/blank'},{cope:0xd5cdbf});k.p.forEach((_,j)=>{const w=E(k,j);if(w<3)return;const n=Math.max(1,Math.round(w*2/3.4));for(let i=0;i<n;i++)for(let f=0;f<3;f++){const s=-w+w*2*(i+.5)/n,y=1.1+f*3.7;k.box(j,s,.05,y-.1,1.9,2.4,.16,0xe0dace);k.box(j,s,.1,y,1.6,2.2,.12,0x5f757c,glassBox);k.box(j,s,.17,y+1.1,1.6,.09,.06,0xefece4)}for(const y of [4,7.7,11])k.box(j,0,.12,y,w*2+.3,.25,.4,0xd5cdbf);piers(k,j,6.8,.6,.25,11.4,0x9a5f50)});const W=E(k,4),D2=E(k,1)*2;k.gable(k.rect(4,-W-1,W+1,.6,-D2*.62),0,11.8,4,0xa2523f,.7);const w=E(k,7);k.gable(k.rect(7,-w,w,.3,-13),0,11.8,4,0xa2523f,.7);const w1=E(k,1);k.gable(k.rect(1,-w1,w1,.3,-13),0,11.8,4,0xa2523f,.7);k.mass(k.rect(4,-4,4,1.6,-2),0,12.6,'brick/slit/4',{cope:0xd5cdbf});k.pediment(4,-4.4,4.4,12.6,2.6,1.8,.6,0xd5cdbf);k.arcade(4,-2.2,2.2,1,4,.5,1.9,0xe0dace,{pier:.7,flat:.7,head:.8});k.door(4,0,1.6,{w:3,h:2.8,canopy:0,known:true,path:8,steps:3});k.sign(4,0,1.75,9.6,'인문대학',.9,'#efece4');back(k,10,-6);k.door(7,4,0,{w:2.8,canopy:1.4,main:false})}
designs[181]=k=>{k.mass(shrink(k.p,.94),0,4.2,{all:'brick/pair/4.2'},{cope:0xd5cdbf});k.door(0,0,0,{w:2.2,canopy:1.2,path:3})}
designs[88]=k=>{std(k,18.8,'terra',{face:'wide',step:3.7,short:15,end:'pair',cope:0xc9cbca,more:{3:'gray/ribbon/3.7',2:'gray/wide/3.7'}});for(const j of [0,4]){const W=E(k,j);bands(k,j,-W,W,3.7,18.6,3.7,.2,0xc9cbca,.5)}k.mass(k.rect(0,-17.5,17.5,3,0),0,4.2,{all:'terra/wide/4.2'},{cope:0xd8d5cc});k.door(0,4,3,{w:4.6,h:3,canopy:2.6,known:true,path:7});k.sign(0,4,3.2,3.6,'인문대학 2호관',.6,'#efece4');back(k,4,4);back(k,9,0)}
// 89 인문대학 3호관: 황갈색 벽돌 기둥이 2층을 받치는 회랑
designs[89]=k=>{const W=E(k,0),b=k.pull(0,3.4);k.mass(b,0,8,{all:'brick/wide/4'},{cope:null});k.mass(k.p,8,16.4,{all:'brick/pair/4'},{cope:0xb09a7c,soffit:0xd8cfbe});k.open(k.rect(0,-W,W,.3,-3.2));for(let i=0;i<=6;i++)k.box(0,-W+.7+i*(W*2-1.4)/6,-.8,0,1.4,8,1.4,0x874d40);k.box(0,0,.2,8,W*2+.4,.5,.6,0x8d7a5f);strip(k,6,4,8,3.8,12.4,'sky/cw/4',.2);strip(k,6,-6,-2,3.8,12.4,'sky/cw/4',.2);k.mass(k.rect(5,-5,5,.3,-10),0,19,'terra/slit/4',{cope:0xb09a7c});k.door(0,4,-3.4,{w:5,h:3,canopy:0,known:true,path:7});k.door(6,1,0,{w:4,canopy:2.4});back(k,3,0);back(k,4,4);
 for(let i=0;i<6;i++){
 const s=-W+.7+(i+.5)*(W*2-1.4)/6
 k.box(0,s,-2.1,7.84,5.96,.17,2.64,0xb29885)
 k.box(0,s,-1.12,7.74,1,.08,.14,0xf4e9cd)
 }
 k.box(0,-7,-2.98,.1,1.14,.72,.53,0xc3beb7)
 k.box(0,-7,-2.69,.17,.68,.56,.05,0x464947)
}
designs[90]=shed('silver',6.4,0x5f8a9a)
// 91~95 자연과학대학
designs[91]=k=>{const PC=[0xa4b4ba,0x9aaeb6,0xa5b1b5,0xaabad0];std(k,15.4,'granite',{face:'wide',step:3.8,short:15,end:'sparse',cope:0xdedbd2,pier:[4.2,.51,.34,0xb6b2b1]});for(const j of [4,2,3]){const W=E(k,j),n=Math.floor(W*2/7.2);for(let i=0;i<n;i++)for(let f=0;f<4;f++)k.box(j,-W+3.6+i*7.2,.1,.4+f*3.8,6,.85,.16,PC[(i+(f>>1))%4]);k.box(j,0,.8,15,W*2+1,.8,1.8,0xdedbd2)}strip(k,4,-34,-26,.2,3.6,'smoke/shop/3.6',.3);k.box(4,-30,1.6,3.5,16,.9,3.4,0x444f58);k.door(4,-30,.3,{w:5,h:3,canopy:0,known:true,path:7});gate(k,2,4,'자연과학대학 1호관',0xdedbd2,11,5);k.door(4,24,0,{w:3.6,canopy:2.2});back(k,2,-28);back(k,8,2);
 strip(k,2,8.6,13.7,3.46,15.21,'clear/cw/3.86',.46)
 k.box(2,11.15,1.7,3.4,8.4,.68,3.7,0x444b57)
 k.columns(2,[7.54,14.75],2.85,0,3.4,.5,GRAN,false)
 k.door(2,11.15,0,{w:3.6,h:2.9,canopy:0,main:false})
}
designs[92]=k=>{std(k,15.4,'white',{face:'ribbon',step:3.8,short:26,end:'sparse',cope:WHITE,band:0xd8d9d5});const j=9,W=E(k,j);for(let y=3.8;y<16;y+=3.8){const g=new T.CylinderGeometry(4,4,1.1,24,1,true,0,Math.PI),[x,z]=k.edge(j).at(-W+4,0);put(x,k.y0+y+.55,z,g,WHITE,k.edge(j).r-Math.PI/2+(k.edge(j).sign<0?Math.PI:0),{side:T.DoubleSide});k.box(j,4,1.6,y,W*2-8,1.1,3.2,WHITE);k.box(j,-W+4,1.8,y-.1,8,.22,3.6,0xd5d6d2)}k.mass(k.rect(j,-2,W,0,-8),15.4,19,'white/sparse/3.6',{cope:WHITE});gate(k,10,4,'자연과학대학 2호관',WHITE,10,4.6);k.door(9,3,0,{w:3.6,canopy:0});back(k,0,4);back(k,4,-6)}
designs[93]=k=>{std(k,15.4,'salmon',{face:'wide',step:3.8,short:19,end:'sparse',cope:0xdedbd2,pier:[4.8,.5,.4,0xe3e1d9]});for(const j of [9,3]){const W=E(k,j);bands(k,j,-W,W,3.4,15,3.8,.12,0xb8604c,.5)}const W=E(k,6)+4;const t=k.rect(6,-6.5,6.5,2.4,-7);k.mass(t,0,17.4,{all:'brick/blank'},{cope:0x9a7468});strip(k,0,-2.6,2.6,4.4,16.4,'azure/cw/3.8',.2,t);k.box(0,0,2,3.4,8,.9,4,0xdedbd2,cube,t);k.sign(0,0,.4,16.6,'자연과학대학 3호관',.7,'#efece4',t);k.door(6,0,2.4,{w:4.6,h:3,canopy:0,known:true,path:8});back(k,9,10);back(k,0,2)}
designs[94]=k=>{std(k,15.4,'brick',{face:'ribbon',step:3.8,short:16,end:'sparse',cope:WHITE,band:0xd8d9d5});const j=5;for(let y=3.8;y<16;y+=3.8){k.box(j,0,1.9,y,12,.25,3.8,0xd5d6d2);k.box(j,0,3.8,y,12,1.1,.2,WHITE);for(const s of [-6,6])k.box(j,s,1.9,y,.2,1.1,3.8,WHITE);if(y<14)k.brace(j,-4.6,y,4.6,y+3.8,1.6,.5,WHITE)}k.box(j,-6,1.9,0,.5,17,3.8,WHITE);gate(k,6,-4,'자연과학대학 4호관',WHITE,10,4.6);back(k,4,6);back(k,0,-2);k.door(5,2,0,{w:3,canopy:0,main:false})}
// 95 자연과학대학 5호관: 베이지 9층 탑, 아래 두 층은 흰 콘크리트와 검은 벽
designs[95]=k=>{const H=33.6;k.mass(k.p,0,8,{all:[[4.2,'dark/wide/4.2'],[8,'paint/slot/3.8']]},{cope:0xdedbd2});k.mass(shrink(k.p,.92),8,H,{all:'beige/pair/3.6'},{cope:0xd8cbb2});k.p.forEach((_,j)=>{const W=E(k,j);if(W<4)return;k.columns(j,Array.from({length:Math.round(W*2/6)+1},(_,i)=>-W+.6+i*(W*2-1.2)/Math.round(W*2/6)),.2,0,4.3,.9,0xe0ddd5,false);k.box(j,0,.4,4.2,W*2+.6,.7,1,0xe0ddd5)});const u=shrink(k.p,.92);for(const j of [8,9,0,7])if(E(k,j,u)>6){bands(k,j,-E(k,j,u),E(k,j,u),11.6,H,3.6,.12,0xcbbd9f,.25,u)}k.door(9,0,0,{w:6,h:3.2,canopy:2.6,known:true,path:7});back(k,7,4);back(k,0,-6);k.sign(9,0,.2,H-2.4,'자연과학대학',2,'#5d4a40',u)}
designs[96]=shed('metal',5.4,0x4f7a9a)
// 97 스포츠센터: 미색 석재 4층, 휘어진 지붕 두 장과 둥근 유리 모서리
designs[97]=k=>{const H=17;k.mass(k.p,0,H,{all:'cream/pair/4',5:'cream/pair/4'},{cope:null});const [x,z]=k.edge(5).at(0,-1.4);k.drum([x,z],4.6,4.6,0,13.6,'azure/cwband/2',{sides:28,cope:null});k.drum([x,z],6.2,6.2,13.6,14.3,'paint/blank',{sides:32,cope:null});for(const [j,s,w] of [[3,0,E(k,3)*2],[6,0,E(k,6)*2]])k.box(j,s,-3,H,w+3,.7,10,0xd8dad8);k.mass(shrink(k.p,1.06),H,H+.8,'paint/blank',{cope:null,roof:0xd0d3d3});k.box(4,0,.12,14,3,1.6,.1,0x3f7fc0);k.sign(6,-8,.12,14.6,'전남대학교 스포츠센터',1.3,'#24569c');k.door(5,-1,3,{w:3.4,canopy:1.8,known:true,path:7});back(k,3,-10);back(k,0,0)}
// 98 정보마루(디지털도서관): 황갈색 벽돌 계단탑과 층마다 휘감는 흰 띠, 북쪽은 흰 곡면 껍질
designs[98]=k=>{
 k.mass(k.p,0,8.4,{all:'terra/wide/4.2',9:'smoke/cw/4.2',10:'smoke/cw/4.2',11:'smoke/cw/4.2',12:'smoke/cw/4.2',13:'smoke/cw/4.2'},{cope:0xe3e2dc});const c=[-34,-44],ring=[[17,4.4],[16,8.6],[15,12.8]];k.p.forEach((_,j)=>{const W=E(k,j);if(W>2){k.box(j,0,.6,3.8,W*2+1.4,1.2,1.6,WHITE);k.box(j,0,.6,7.8,W*2+1.4,1.2,1.6,WHITE)}});const d=k.edge(6),[x,z]=d.at(0,-13);
 k.drum([x,z],17,12,8.4,17.6,'terra/cwband/4.4',{sides:48,turn:-d.r,cope:null});for(const y of [8.2,12.4,16.8])k.drum([x,z],18.2,13.2,y,y+1.3,'paint/blank',{sides:56,turn:-d.r,cope:null});k.mass(k.rect(9,-12,2,.4,-12),0,20,{all:'tan/slit/4'},{cope:0xb09a7c});strip(k,9,-3,1,0,18.6,'smoke/cw/4',.6)
 const n=k.edge(15),W=E(k,15);k.box(15,0,.9,0,W*1.9,1.4,.8,WHITE);for(let i=0;i<26;i++){const t=i/25,s=-W+4+t*(W*2-8),h=2.4+Math.pow(t,1.6)*8;k.box(15,s,1.4,h>4?h-3.4:.8,(W*2-8)/25+.1,3.4+(h>4?0:h-.8-3.4),.35,0xe9e9e4)}strip(k,15,4,W-4,0,5,'smoke/cw/5',.4);k.door(15,W-12,.4,{w:6,h:3.2,canopy:0,main:false});k.sign(15,W-10,1.7,9.6,'정보마루',1.4,'#3b4347');k.door(9,8,.29,{w:5,h:3,canopy:3,path:8});back(k,13,4);back(k,6,-6)
;
 for(const j of [9,10,11,12,13]){
 const L=E(k,j),n=Math.round(2*L/2.64)
 for(let i=0;i<n;i++){
 const s=-L+(i+.5)*2*L/n
 k.box(j,s,.11,4.45,L/n,3.32,.17,0xa6533e)
 if(j!==13&&Math.abs(s-8)>3)k.box(j,s,.11,.64,L/n,3.15,.17,0xb26349)
 k.box(j,s-L/n,.23,0,.056,7.85,.09,0xb4b7b7)
 k.box(j,s,1.13,9,.04,1.02,.04,0x989e9e)
 }
 for(const y of [9.28,9.61,9.96])k.box(j,0,1.13,y,L*2,.036,.043,0xa4aaab)
 }
 k.sign(9,-7,.52,17.7,'정보마루',.75,'#eff2ed',k.p,4.72)
}
// 99 정보화본부: 구릿빛 금속판 4층, 창 사이 크림색 칸
designs[99]=k=>{const H=16;k.mass(k.p,0,H,{all:'umber/wide/3.8',4:'plum/pair/3.8'},{cope:0x9a6a58});for(const j of [4,2,3]){const W=E(k,j),n=Math.round(W*2/3);for(let i=0;i<n;i++)for(let f=0;f<4;f++)k.box(j,-W+1.5+i*3,.05,1+f*3.8,i%2?1.5:1.3,2.4,.12,i%2?0xdccfb6:0x4d5a5e);for(let i=0;i<=n;i++)k.box(j,-W+i*3,.12,0,.12,H,.16,0x8f6555)}k.mass(k.rect(3,-10,-1,1.6,-6),0,H+.8,'umber/blank',{cope:0x9a6a58});k.mass(k.rect(3,1,8,3.4,-1),0,7.4,{all:'smoke/cw/3.6'},{cope:0x9a6a58});k.door(3,4.6,3.4,{w:4.4,h:3,canopy:1.8,known:true,path:7});k.sign(4,0,.2,14.6,'정보화본부',1.3,'#efece4');back(k,2,-6);back(k,5,4)}
// 100 제1학생마루: 푸른 유리와 흰 판의 4층
designs[100]=k=>{k.mass(k.p,0,16,{all:'wtile/wide/4',9:'azure/cwband/4',1:'azure/cwband/4',4:'azure/cwband/4'},{cope:0xd8dcdc});for(const j of [0,2,3])bands(k,j,-E(k,j),E(k,j),4,16,4,.3,0xdfe2e2,.8);for(const j of [9,1,4]){strip(k,j,-E(k,j),-E(k,j)+5,0,17,'paint/blank',.3);k.box(j,0,.6,15.4,E(k,j)*2+1,.9,1.6,0xe3e6e6)}k.box(1,2,3,4,18,.6,6,0xe3e6e6);k.columns(1,[-6,2,10],5.4,0,4,.5,0xe3e6e6);k.door(1,2,0,{main:false,w:8,h:3.2,canopy:0,known:true,path:10});const j=0,W=E(k,j),c=0xe7e8e5
 k.deck(k.rect(j,-W,W,2.2,-.2),1.2)
 k.stairs(j,-W,W,2.2,8)
 k.mass(k.rect(j,-9.4,9.4,2.5,-1),6.9,17.7,'smoke/cw/3.6',{cope:DARK,soffit:DARK})
 for(let i=-6;i<=6;i++)k.box(j,i*1.55,2.56,6.9,.075,10.8,.11,0xb8bebe)
 k.box(j,0,2.61,7.1,11,1.15,.16,0x242d34)
 for(const d of [-1,1])for(let i=0;i<7;i++)k.box(j,d*(9.35+i*1.72),.54,1.2,.16,14.7,1.14,c)
 k.box(j,0,.6,15.35,W*2,.8,1.4,c)
 strip(k,j,-8.7,8.7,1.2,6.8,'clear/cw/2.8',.21)
 k.box(j,0,.45,4.1,16,1.1,.5,c)
 k.sign(j,0,.72,4.4,'제1학생마루',.53,'#243c35')
 k.door(j,0,.25,{y:1.2,w:6.4,h:2.8,canopy:0,known:true,path:9})
 k.door(9,0,0,{w:6,h:3,canopy:3,main:false});back(k,4,-8);
  // 지상층 벽돌 위로 유리 복도와 세로 골이 있는 회색 금속벽이 겹친 측면
 const L=E(k,4)
 strip(k,4,-L,L,0,3.42,'cocoa/pair/3.42',.32)
 strip(k,4,-L,L,3.42,7.42,'clear/cw/4',.56)
 k.box(4,0,.68,3.37,2*L,.46,.77,0x454b55)
 k.box(4,0,.81,7.36,2*L,1.31,1.71,0x848c95)
 k.fins(4,-L,L,Math.ceil(L*6),7.39,1.26,.023,.061,1.68,0x5e686e)
 for(let x=-L+.25;x<L;x+=2.65)k.box(4,x,1,8.6,.14,3.15,1.43,0x889299)
 k.door(4,-8,.39,{w:2.3,h:2.7,canopy:0,main:false})
}
designs[101]=k=>{k.mass(k.p,0,3.8,{all:'cream/pair/3.8'},{cope:null});k.gable(k.p,1,3.8,2.2,0x8b8f8a,.6);k.door(3,0,0,{w:2.4,canopy:1.4,known:true,path:4});k.sign(3,0,.12,3.3,'주한독일문화원',.5,'#3b4347')}
// 102 중앙도서관(홍도): 적벽돌 5층. 서쪽 정면은 완만한 물결 곡면, 흰 기둥 현관
designs[102]=k=>{const H=19.6;k.mass(k.p,0,H,{all:'brick/pair/3.9',0:'brick/pair/3.9'},{cope:0xd5cdbf});for(const j of [0,1,2,3]){const W=E(k,j);bands(k,j,-W,W,4,5,3.9,.2,0xd5cdbf,.45);bands(k,j,-W,W,H-1.4,H,3.9,.25,0xd5cdbf,.4);piers(k,j,5.6,.8,.3,H-1.2,0x8d5a4d);const n=Math.round(W*2/5.6);for(let i=0;i<n;i++)for(let f=1;f<5;f++)k.box(j,-W+2.8+i*5.6,.12,f*3.9+.6,3.4,.2,.3,0xd5cdbf)}const [x,z]=k.edge(0).at(8,-14);k.drum([x,z],14,16.4,4.4,H+.02,'brick/pair/3.9',{sides:48,turn:-k.edge(0).r,cope:0xd5cdbf});k.mass(k.rect(0,-13,13,-3,-14),H,H+3.6,{all:'smoke/ribbon/3.6'},{cope:0xd5cdbf});strip(k,0,-14,14,.1,4,'smoke/shop/4',.15);k.box(0,0,2,4,30,.7,4.2,0xe6e2d8);k.columns(0,[-13.6,-8.2,-2.8,2.8,8.2,13.6],3.4,0,4,.7,0xefece4,false);k.door(0,0,.2,{w:7,h:3.2,canopy:0,known:true,path:9});k.sign(0,0,4.15,4.35,'중앙도서관',.8,'#4b3b33');k.door(2,0,0,{w:6,h:3,canopy:3});k.sign(2,0,.4,H-2,'전남대학교 도서관',1.8,'#efece4');back(k,1,10);back(k,3,-10)}
// 103 진리관: 흰 격자에 황토색 칸과 푸른 창 9층, 4층에 뚫린 하늘마당
designs[103]=k=>{const H=33.4;k.mass(k.p,0,H,{all:'white/blank'},{cope:WHITE});k.p.forEach((_,j)=>{const W=E(k,j);if(W<4)return;const n=Math.max(2,Math.round(W*2/3.8));for(let f=1;f<9;f++)for(let i=0;i<n;i++){const s=-W+W*2*(i+.5)/n,w=W*2/n;if(f===3){k.box(j,s,.05,f*3.7+.4,w-.3,2.9,.14,0x4f413c);continue}k.box(j,s-w*.18,.06,f*3.7+.6,w*.56,2.4,.12,0x709fb4,glassBox);k.box(j,s+w*.28,.06,f*3.7+.6,w*.34,2.4,.12,0x885d49)}for(let f=1;f<=9;f++)k.box(j,0,.2,f*3.7-.2,W*2+.3,.5,.5,WHITE);for(let i=0;i<=n;i+=2)k.box(j,-W+W*2*i/n,.2,0,.45,H,.5,WHITE);strip(k,j,-W+.4,W-.4,0,3.4,'smoke/shop/3.4',.05)});k.box(3,0,2.4,3.4,12,.7,4.8,WHITE);k.columns(3,[-5,5],4.4,0,3.4,.5,WHITE,false);k.sign(3,0,4.85,3.6,'진 리 관',.7,'#3b4347');k.door(3,0,0,{w:5,h:3,canopy:0,known:true,path:9,steps:3});back(k,0,8);back(k,7,2);land.extra.push(()=>{const x=-196,z=-137,y=level(x,z),H=21,R=8.6,P=[[2.3,0],[2.1,H*.42],[2.4,H*.54],[4,H*.66],[R*.8,H*.8],[R,H*.87],[R,H*.95],[R*.5,H],[0,H+.3]].map(q=>new T.Vector2(...q));put(x,y-.3,z,new T.LatheGeometry(P,40),0xc6c2b7);for(let i=0;i<36;i++){const a=i/36*6.283;beam([x+Math.cos(a)*2.5,y+H*.55,z+Math.sin(a)*2.5],[x+Math.cos(a)*R*.99,y+H*.86,z+Math.sin(a)*R*.99],.08,0xa19d92)}});
 for(const j of [0,6]){
 const L=E(k,j)
 for(let f=1;f<9;f++){
 k.box(j,0,.31,3.7*f+.14,L*2+.7,.12,.84,0xe7e6e2)
 k.box(j,0,.28,3.7*f+1.15,L*2,.059,.13,0xaebbc2)
 }
 }
}
// 104 창조관: 갈색 벽돌 4~5층, 모서리 황토빛 콘크리트 계단실, 푸른 띠 차양
designs[104]=k=>{std(k,18.8,'umber',{face:'wide',step:3.7,short:20,end:'sparse',cope:0x5b6a86});const W=E(k,3);k.mass(k.rect(3,-W-.4,-W+9,1.8,-7),0,20.8,{all:'sand/blank'},{cope:0xb9a573});for(let y=6;y<20;y+=3.7)k.box(3,-W+4.4,1.86,y,3,1.4,.14,0x4d5254);k.box(3,-W+4.4,1.9,16,4,2.2,.2,0x5b554a);for(const j of [0,6,4])bands(k,j,-E(k,j),E(k,j),3.7,18.6,3.7,.1,0xb39c90,.25);k.box(6,0,2.4,3.2,12,.4,4.8,0x6f93b0);k.columns(6,[-5.4,5.4],4.4,0,3.2,.35,0xd8dad8);k.door(6,0,0,{w:5,h:2.9,canopy:0,known:true,path:7});back(k,0,4);back(k,7,-6);k.door(3,6,0,{w:3,canopy:1.8,main:false})}
// 106 체육관: 검붉은 벽돌과 붉은 철골 틀, 2층 창 띠
designs[106]=k=>{const R=0x8a4544;k.mass(k.p,0,11.4,{all:[[7,'brick/blank'],[11.4,'brick/ribbon/4.4']]},{cope:R});for(const j of [5,4,1,6]){const W=E(k,j),n=Math.round(W*2/6);for(let i=0;i<=n;i++)k.box(j,-W+W*2*i/n,.35,0,.5,11.6,.7,R);for(const y of [6.6,11])k.box(j,0,.35,y,W*2+.6,.5,.7,R)}{const W=E(k,5)-2;k.gable(k.rect(5,-W,W,-2,-30),0,11.6,2.6,0xb9c0c2,.4)}k.door(4,2,0,{w:6,h:3.2,canopy:3,known:true,path:8});k.sign(4,2,.8,8.6,'체육관',1.4,'#efece4');back(k,5,14);back(k,1,-6)}
designs[107]=k=>{const W=E(k,0),L=E(k,1)*2;k.mass(k.p,0,9,{all:'white/pair/9',1:[[5.4,'white/blank'],[9,'azure/cwband/3.6']]},{cope:WHITE});k.gable(k.rect(0,-W+.4,W-.4,-.6,-L+.6),0,9.1,2.4,0x8fa3ab,.3);gate(k,3,4,'체육관',LINT,9,4);back(k,2,6)}
// 108·109 치의학전문대학원
designs[108]=k=>{const W=E(k,0);k.mass(k.p,0,15.8,{all:'silver/wide/3.9',0:'aqua/cwband/3.9'},{cope:0xd0d3d3});strip(k,0,6,W-6,0,16,'silver/pair/3.9',.4);strip(k,0,W-6,W,0,12,'aqua/cw/3.9',.4);k.mass(k.rect(0,-W-3,W+3,4.4,-9),15.8,16.8,'silver/blank',{cope:null,soffit:0xd8dad8,roof:0xc3c6c4});for(let i=0;i<10;i++)k.columns(0,[-W+2+i*(W*2-4)/9],3.4,0,15.8,.5,0xd8dcdc);const t=k.rect(0,-11,28,-7,-23);k.mass(t,15.8,36,{all:'aqua/cwband/3.9',1:'silver/pair/3.9',3:'silver/pair/3.9'},{cope:0xd0d3d3});strip(k,0,-19.5,-14,15.8,37,'silver/pair/3.9',.3,t);k.sign(0,4,.3,34.2,'전남대학교 치과병원',2,'#24569c',t);k.door(0,-2,0,{w:8,h:3.4,canopy:0,known:true,path:14});k.door(1,4,0,{w:5,h:3,canopy:3});back(k,4,10);back(k,5,0)}
designs[109]=k=>{std(k,27,'white',{face:'wide',step:3.8,short:11,end:'sparse',cope:WHITE,band:0xd8d9d5});strip(k,7,-6,2,.2,28,'aqua/cwband/3.8',.4);gate(k,7,-2,'치의학전문대학원 교육연구관',WHITE,11,4.8);back(k,6,2);back(k,10,0);k.sign(6,0,.2,24.6,'치의학전문대학원',1.6,'#24569c')}
// 110 치전원 기초교육관: 황갈색 벽돌 4층, 안으로 접힌 현관과 옥상 초록 틀
designs[110]=k=>{std(k,15.6,'orange',{face:'wide',step:3.8,short:12,end:'pair',cope:0xb5806c,band:0xcfa793,pier:[7,.8,.35,0xb0745f]});for(const s of [-12,-6,0])k.box(6,s,-3,15.6,.5,3,.5,0x7d9a6a);k.box(6,-6,-3,18.4,13,.5,.6,0x7d9a6a);k.box(6,-6,-7,18.4,13,.5,.6,0x7d9a6a);strip(k,8,2,9,3.8,14.6,'dark/cwband/3.8',.3);k.mass(k.rect(8,-12,-5,.5,-8),0,19,'orange/slit/3.8',{cope:0xb5806c});k.box(8,5,1.8,3.2,10,.6,3.6,0xe0d8cb);k.columns(8,[.6,9.4],3.2,0,3.2,.5,0xe0d8cb);k.door(8,5,0,{w:5,h:3,canopy:0,known:true,path:8});back(k,3,4);back(k,6,4);k.door(1,2,0,{w:3.4,canopy:2,main:false});k.sign(3,-6,.12,13.8,'치의학전문대학원',1.2)}
designs[111]=k=>{k.mass(k.p,0,4.4,{all:'cream/sparse/4.4'},{cope:0x7f9a7a});k.door(8,4,0,{w:3,canopy:1.8,known:true,path:4});back(k,1)}
designs[112]=k=>{k.mass(k.p,0,8.8,{all:'white/sparse/4.4',0:'white/wide/4.4'},{cope:0xb9bcbb});const [x,z]=k.edge(8).at(6,-8);part(x,k.y0+8.8,z,2.2,16,2.2,0xc9b9ad,0,pole);part(x,k.y0+24.8,z,2.5,.6,2.5,0x9b5a4b,0,pole);for(const s of [-10,-3,4])k.box(0,s,.1,.1,5,5,.12,0x8f9aa0);k.door(0,13,0,{w:3,canopy:1.8,known:true,path:5});k.sign(0,0,.12,7.4,'파워플랜트',1.1);back(k,8,-8);
 strip(k,8,-14,13,4.5,6.1,'smoke/ribbon/1.6',.18)
 k.box(8,-.5,.49,6.14,27.3,.18,1.05,WHITE)
}
designs[113]=k=>{k.mass(k.p,0,7.6,{all:'tan/pair/3.7'},{cope:0x8d7a5f});k.door(4,0,0,{w:3,canopy:1.8,known:true,path:4});k.sign(4,0,.12,6.6,'한국공룡연구센터',.8);back(k,2,3)}
// 114 한국기초과학지원연구원: 잿빛 벽돌에 흰 줄눈띠, 둥근 모서리
designs[114]=k=>{k.mass(k.p,0,15.4,{all:'white/ribbon/3.8'},{cope:0xd6d7d3});k.p.forEach((_,j)=>{const W=E(k,j);if(W>1.5)bands(k,j,-W,W,1,15,1.27,.05,0xcfc6bb,.12)});const j=k.p.map((_,q)=>q).sort((a,b)=>E(k,b)-E(k,a))[0];k.drum(k.edge(j).at(E(k,j)-3,-2.6),4.2,4.2,0,15.8,'white/ribbon/3.8',{sides:28,cope:0xd6d7d3});gate(k,j,-4,'한국기초과학지원연구원',0xd6d7d3,10,4.6);const q=k.p.map((_,q)=>q).sort((a,b)=>E(k,b)-E(k,a))[1];back(k,q,2)}

// 이름 없는 건물(추정)
designs[115]=k=>{k.mass(k.p,0,3.6,{all:'brick/pair/3.6'},{cope:0x9a7468});k.door(0,0,0,{w:2.2,canopy:1.2,path:3})}
designs[187]=k=>{
// 흰 원형 수탑의 줄기, 나팔 모양 상부, 점검 난간과 피뢰침
 const [x,z]=k.mid,y=k.y0
 const points=[[2.46,-.9],[2.37,14.1],[2.54,14.94],[3,15.88],[4.26,17.1],[7.76,19.51],[8.32,20.15],[8.32,21.63],[7.91,21.84],[7.45,22.03],[0,22.19]]
 put(x,y,z,new T.LatheGeometry(points.map(q=>new T.Vector2(...q)),64),0xdadad1)
 for(const h of [20.36,21.04,21.74,22.48])put(x,y+h,z,new T.TorusGeometry(8.36,.057,6,64).rotateX(Math.PI/2),0x8a9492)
 for(let i=0;i<48;i++){
 const a=i*Math.PI/24
 part(x+8.36*Math.cos(a),y+20.26,z+8.36*Math.sin(a),.077,2.27,.077,0x929a95)
 }
 part(x,y+21.9,z,.09,2.62,.09,0x545e60,pole)
 for(const h of [5.45,12.64])part(x,y+h,z+2.36,.51,.46,.13,0x465353)
 k.mass(kit.shrink(k.p,.33),0,3,'conc/blank',{cope:null})
 k.enter(0,0,0,{approach:32})
}
const small=(mat,h,roof)=>k=>{k.mass(k.p,0,h,{all:`${mat}/pair/${h>5?3.6:h}`},{cope:roof});const j=E(k,0)>E(k,1)?0:1;k.door(j,0,0,{w:Math.min(2.6,E(k,j)*1.3),canopy:1.1,path:3})}
for(const i of [179,180,183,188,201])designs[i]=small('cream',6.8,0xb5a98f)
for(const i of [182,184,185,186,189,190,191,193,194,196,199,200])designs[i]=small('gray',3.2,0x9aa4a8)
designs[192]=k=>{k.open(k.p);const j=E(k,0)>E(k,1)?0:1,W=E(k,j);k.mass(k.p,2.9,3.2,'silver/blank',{cope:null,roof:0x5f8a7a});for(const e of [0,2].map(a=>(j+a)%4))k.columns(e,[-W+.6,-W/3,W/3,W-.6],-.4,0,2.9,.18,0x8f989b);k.enter(j,0,0,{path:0})}
designs[198]=k=>{k.mass(k.p,0,1.2,'granite/blank',{cope:GRAN,roof:0x7f9a5a});k.enter(0,0,0,{path:1})}
for(const i of [116,176,166,169,172])designs[i]=shed('paint',2.8,0x7f8f9a)
for(const i of [117,132,133,134,146,147,158,159,160])designs[i]=k=>glasshouse(k,E(k,0)>E(k,1)?0:1,2.8,1.6,Math.max(2,Math.round(Math.min(E(k,0),E(k,1))/3.6)))
// 수목원 실험온실. 낮은 단동과 높이가 다른 두 연동의 아치 단면
function nursery(k,j,count,wall,rise){
 const w=E(k,j),depth=2*E(k,(j+1)%4),d=depth/count
 k.mass(k.p,0,wall,'clear/cw/1.55',{cope:0xb9c9ca,autoRoof:false})
 for(let i=0;i<count;i++){
 const top=Array.from({length:19},(_,a)=>[-d*(i+a/18),wall+rise*Math.sin(a*Math.PI/18)])
 k.profile(j,-w,w,top,0xbacbd2)
 for(let s=-w;s<w+.02;s+=1.83)k.profile(j,s,s+.057,[...top,...top.slice().reverse().map(([x,y])=>[x,y+.077])],0x85969e)
 }
 for(const e of [j,(j+2)%4])k.fins(e,-w,w,1+Math.round(w*2/1.83),0,wall,.072,.12,.066,0xa1adb1)
 const g=(j+1)%4
 k.door(g,0,0,{w:2.34,h:2.12,canopy:0,path:3,trim:0xa4b4b8})
}
designs[145]=k=>nursery(k,1,2,4.18,1.82)
designs[128]=k=>nursery(k,0,1,2.23,1.66)
for(const i of [125,126,127,129,130,131,135,136,137,138,139,140,141,149,150,151,152,153,154,155,156,157])designs[i]=k=>vinyl(k,E(k,0)>E(k,1)?0:1,Math.min(3.2,Math.min(E(k,0),E(k,1))*.95+.6))
for(const [i,h,m,c] of [[118,4,'metal',0x5f8a7a],[119,4,'paint',0x4f7a9a],[120,3.6,'metal',0x7f8f9a],[121,4,'paint',0x8a5548],[122,3.6,'metal',0x5f8a7a],[123,3.4,'paint',0x4f7a9a],[124,3.4,'metal',0x7f8f9a],[142,5,'metal',0x5f8a7a],[143,5,'metal',0x4f7a9a],[144,4.6,'paint',0x8a5548],[148,5,'metal',0x4f7a9a],[161,3.4,'paint',0x7f8f9a],[162,4,'metal',0x5f8a7a],[163,3.8,'paint',0x4f7a9a],[164,4.4,'metal',0x8a5548],[165,4.4,'metal',0x4f7a9a],[167,4.4,'paint',0x5f8a7a],[168,5,'metal',0x4f7a9a],[170,5,'metal',0x7f8f9a],[171,3.8,'paint',0x4f7a9a],[173,3.6,'metal',0x5f8a7a],[174,3.8,'paint',0x8a5548],[175,4.6,'metal',0x4f7a9a],[177,4.4,'metal',0x7f8f9a],[178,3.4,'paint',0x4f7a9a]])designs[i]=shed(m,h,c)
designs[195]=small('tan',3.2,0xa0a29d)
designs[197]=k=>{
 // 38번과 모서리를 공유하는 부속 윤곽. 로드뷰의 큰 박공은 38번에만 둔다.
 k.mass(k.p,0,3.45,{all:'wbrick/blank',3:'wbrick/pair/3.45'},{cope:GRAN})
 k.door(3,0,0,{w:1.8,h:2.2,canopy:.85,path:2})
}
}
