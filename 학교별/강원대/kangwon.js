// 강원대학교 춘천캠퍼스. 카카오 로드뷰(2025년 4월)를 보고 적었다.
// 로드뷰로 못 본 뒷면과 28·56~58·61~64·77·80·82·86·87·89~93번, 이름 없는 94~120번은 위성 윤곽과 옆 건물 재료로 추정했다.
{
const {E,holes,strip,bands,piers,pipes,stilts}=kit
const WHITE=0xe8e7e2,GRAN=0xc6c3ba,CREAM=0xe0d7c0,GREEN=0x4f9c8c,CONC=0xbdbab1,DARK=0x4a5054
land.hedge=.6;land.sign='#1c4f8f';land.avenue=9;land.bloom=[0xc2608c,0xc24f45,0xc98db2,0xb5527f,0xc06a93]
// 로드뷰에서 길보다 높은 비탈·석축 위에 앉은 건물
land.court={6:[0xc48e69,0xcda483],10:[0x44618f,0x5b7a70]}
land.rise={20:[4.2,'grass'],18:[4.5,'grass'],15:[3.4,'stone'],19:[3.4,'grass'],21:[2.6,'boulder'],38:[4,'grass'],48:[2.4,'concrete'],12:[2.2,'stone'],5:[1,'grass'],42:[1.6,'stone'],50:[2.6,'grass'],69:[.7,'grass']}
D.areas[32][0]=D.areas[239][0]='grass';stadium(40,0,{})
// 강원대학교 춘천캠퍼스 정문(2025.4 로드뷰 두 지점으로 측정): 거친 화강석 네모 문주가 길 양쪽에 앞뒤로 늘어서고 가운데에 낮은 등기둥, 문주 사이로 현수막
land.gateZones.push([-534.5,85,19])
land.extra.push(()=>{
 const g=gateFrame(-534.5,85.5,-.907),R=masonry('rough',0xd0ccc5)
 g.apron({u:[-15,15],v:[-12,24],roads:[[-6.9,6.9]],side:'#c1bdb5',draw:p=>{for(const a of [-.3,.3])p.line([a,-12],[a,16.5],'#e2b02c',.16);for(const a of [-3.6,3.6])p.line([a,-12],[a,15],'#f1efe8',.14,[3,4]);p.text('천천히',3.4,8,1.5);p.zebra(-6.8,6.8,18,22)}})
 const post=(u,v,w,h)=>{g.slab(u,v,0,w+.25,.35,w+.25,R);g.slab(u,v,.1,w,h,w,R);g.put(u,v,h+.1,w+.3,.14,w+.3,0xb9b9b8);g.put(u,v,h+.24,w+.62,.26,w+.62,0xc6c6c5);g.put(u,v,h+.5,w+.2,.14,w+.2,0xb9b9b8)}
 const lamp=(u,v,y,s)=>{g.put(u+s*.2,v,y,.4,.12,.12,0x5a554c);g.put(u+s*.42,v,y+.05,.3,.28,.3,0xf0ead8,ball)}
 for(const s of [-1,1]){
  post(s*8.6,3.6,1.7,5.5);post(s*8,0,1.55,5.1);post(s*8,-3.6,1.55,5.1);post(s*8.3,-6.6,1.4,4.5)
  lamp(s*7.7,3.6,3.4,-s);lamp(s*7.2,-3.6,3.2,-s)
  // 문주 사이 낮은 돌 구조물과 쇠창살 문
  g.slab(s*8,-1.8,0,1.5,2.1,2.1,R);g.put(s*8,-1.8,2.1,1.9,.2,2.4,0xc0c0bf);g.put(s*7.22,-1.8,.15,.08,1.45,1.1,0x26282a)
  for(let i=0;i<5;i++)g.put(s*7.16,-2.25+i*.22,.15,.04,1.45,.04,0x8a8378,pole)
  // 바깥 보행문
  for(const v of [.2,-3.4])post(s*12.4,v,.95,3.5)
  g.slab(s*10.3,.2,3.1,3.4,.5,.6,R);g.slab(s*10.3,-3.4,3.1,3.4,.5,.6,R)
  // 화단 석축
  g.slab(s*18,3.2,0,9.6,.95,.5,R);for(let i=0;i<7;i++)shrub(...g.at(s*(14+i*1.3),2),1.1,1.3)
 }
 // 가운데 낮은 돌기둥과 안내판
 post(0,.4,1.25,2.5);g.put(0,.4,3.15,.36,.36,.36,0xf3eedf,ball)
 g.put(-1.2,1.3,0,.75,1.6,.08,0xece9e2);g.label(-1.2,1.36,.95,.65,1.2,'서행',{mode:'plaque',sub:'강원대학교',bg:'#f2f0ea',color:'#b3242c',subColor:'#333',mainPx:120,subPx:50})
 // 문주 사이 현수막
 for(const f of [false,true])g.label(0,f?-.03+0:.03,4.65,14.4,1.1,'강원대학교 춘천캠퍼스',{mode:'plaque',sub:'KANGWON NATIONAL UNIVERSITY',bg:'#3b78c4',color:'#ffffff',subColor:'#e3efff',mainPx:150,subPx:46,flip:f})
 g.label(-8.6,4.48,2.4,.6,1.7,'강원대학교',{mode:'carved',vertical:true,font:'serif',color:'#2c2e30',mainPx:90})
 // 앞쪽 가로형 신호등
 g.put(12.6,15.5,0,.28,6.6,.28,0x8b9195,pole);g.bar([12.6,15.5,6],[-3,15.5,6.1],.16,0x8b9195);for(const u of [4.5,-1.5]){g.put(u,15.5,5.75,1.6,.42,.3,0x23282b);for(let i=0;i<3;i++)g.put(u-.5+i*.5,15.68,5.84,.24,.24,.06,[0xb93a30,0x9a7c26,0x35b56a][i])}
 g.busStop(17,11,'강원대학교',0x1c4f8f)
 g.register('강원대학교 정문',6,26)
})
// 처마가 있는 현관: 기둥·지붕·유리문·이름을 한 번에 놓는다
const gate=(k,j,s,name,color=GRAN,w=9,d=4.5)=>{k.porch(j,s,0,{w,d,h:3.5,color,text:name});k.door(j,s,0,{w:Math.min(5,w-2.4),h:2.9,canopy:0,known:true,path:6})}
const back=(k,j,s=0)=>k.door(j,s,0,{w:3,canopy:1.8,main:false})
// 바깥으로 드러난 지그재그 계단: 층마다 발코니 난간판과 비스듬한 난간
const zigzag=(k,j,s,h,color=WHITE,w=6.4,step=3.7,d=3)=>{
 for(let y=step;y<h-.5;y+=step){k.box(j,s,d/2,y-.2,w,.25,d,CONC);k.box(j,s,d,y,w,1.1,.18,color);for(const a of [-1,1])k.box(j,s+a*w/2,d/2,y,.18,1.1,d,color)}
 let left=1;for(let y=0;y<h-step;y+=step){k.brace(j,s-left*(w/2-.6),y+.7,s+left*(w/2-.6),y+step+.7,d+.06,.9,color);left=-left}
 for(const a of [-1,1])k.box(j,s+a*(w/2-.2),d-.2,0,.4,h,.4,color)
 k.box(j,s,d/2,h-.2,w+.5,.35,d+.5,color)
}
// 60주년기념관: 회색 석재 9층 탑과 부채꼴 저층 날개. 탑 앞쪽에 둥근 흰 발코니가 층층이 붙는다
designs[0]=k=>{
 k.mass(k.p,0,12.4,{all:'granite/wide/4.1',2:'granite/cwband/4.1',20:'granite/wide/4.1'},{cope:GRAN})
 const t=k.rect(20,-12.2,12.2,0,-22);k.mass(t,12.4,36.5,{all:'gray/wide/3.9'},{cope:GRAN});const W=12.2;for(const s of [-W+.7,-3.4,W-.7])k.box(0,s,.2,0,1.3,36.8,.8,GRAN,cube,t)
 strip(k,20,3.6,W-1.4,4,36,'aqua/cw/3.9',.16);const e=k.edge(20).at(7.2,.2);for(let y=4.3;y<35;y+=3.9){part(e[0],k.y0+y,e[1],7,1.05,4.6,WHITE,k.edge(20).r,pole);part(e[0],k.y0+y+1.06,e[1],6.7,.06,4.3,0x9a9a92,k.edge(20).r,pole)}
 k.mass(k.rect(0,-7,7,-3,-13,t),36.5,40.4,'gray/blank',{cope:GRAN});k.box(20,-3,2.6,4,11,.5,5.2,0xd5d2c9);k.columns(20,[-7.6,1.6],4.6,0,4,.6,0xd5d2c9)
 k.door(20,-3,.1,{w:6,h:3.2,canopy:0,known:true,path:8});k.sign(20,-3,5.3,4.05,'60주년기념관',.8,'#3b4349');k.door(2,0,0,{w:5,canopy:2.6,main:false});k.door(13,0,0,{w:3,main:false})
}
// 대학본부: 화강석 6층. 1~3층 높이의 아치 유리창, 가운데 유리줄, 서쪽 끝 막힌 탑, 동쪽 끝 둥근 발코니
designs[1]=k=>{
 const W=E(k,1),h=24;k.mass(k.p,0,h,{all:'granite/punch/3.8',0:'granite/slit/3.8'},{cope:0xd4d1c7});k.mass(k.rect(1,-W-.6,-W+6.6,.8,-20.4),0,30,{all:'conc/blank',0:'conc/slit/3.8'},{cope:0xd4d1c7});for(const s of [-W+1.6,-W+4.4])k.box(1,s,.86,1,.9,28,.12,0x6d7478)
 k.box(1,3,.3,11.6,W*2-7.4,.7,.7,0xd4d1c7);k.box(3,0,.3,11.6,W*2,.7,.7,0xd4d1c7);k.box(1,3,.35,h-1.5,W*2-7,.8,.9,0xd4d1c7)
 for(const s of [-18.4,-13.6,-8.8,11.6,16.4,21.2]){k.box(1,s,.2,.9,3.5,7.6,.24,0x7fa3ad,glassBox);const e=k.edge(1).at(s,.2);part(e[0],k.y0+6.75,e[1],3.5,3.5,.24,0x7fa3ad,k.edge(1).r,(()=>{const g=new T.CylinderGeometry(.5,.5,1,28);g.rotateX(Math.PI/2);g.translate(0,.5,0);return g})())
  for(const a of [-1,1])k.box(1,s+a*2,.3,0,.55,8.4,.7,0xd4d1c7);for(let i=0;i<7;i++){const a=i/7*Math.PI,b=(i+1)/7*Math.PI;k.brace(1,s+Math.cos(a)*2,8.4+Math.sin(a)*2,s+Math.cos(b)*2,8.4+Math.sin(b)*2,.35,.5,0xd4d1c7)}
  for(const x of [-.6,.6])k.box(1,s+x,.34,1,.1,8.6,.1,0xe3e6e4);for(const y of [3,5.4,8])k.box(1,s,.34,y,3.4,.1,.1,0xe3e6e4)}
 strip(k,1,-3.6,6.4,5,h-1.6,'sky/cw/3.8',.35);for(const s of [-3.8,1.4,6.6])k.box(1,s,.4,0,.8,h,.9,0xd4d1c7);strip(k,3,-5,5,4,h-1.6,'sky/cw/3.8',.3)
 for(let y=4.4;y<h-2;y+=3.8){k.box(2,0,1,y,7.4,1.15,2,0xd9d5ca);k.box(2,0,.9,y+1.16,7,.06,1.7,0x99958b)}
 k.box(1,1.4,4.6,4.3,17,.9,9.2,0xd4d1c7);k.columns(1,[-6,-2.6,5.4,8.8],8.2,0,4.3,.95,GRAN,false);k.sign(1,1.4,9.25,4.45,'강원대학교',.7,'#3d4a52')
 k.door(1,1.4,.35,{w:7,h:3.3,canopy:0,known:true,path:10});k.door(3,0,.3,{w:5,canopy:3,main:false});back(k,2,-6)
}
// 동물병원·수의과대학: 아래는 크림, 위는 노란 벽돌
const vet=(k,j,name)=>{k.mass(k.p,0,12.2,{all:[[4.1,'cream/pair/4.1'],[12.2,'sand/pair/3.9']]},{cope:0xd9cfb2});for(let i=0;i<k.p.length;i++)k.box(i,0,.08,4,E(k,i)*2+.1,.35,.3,0xe3dcc8);piers(k,j,7.4,.55,.24,12,0xd7bd84);gate(k,j,0,name,0xe3dcc8)}
designs[2]=k=>{vet(k,3,'동물병원');k.mass(k.rect(3,-7,1,-2,-9),12.2,15.4,'sand/blank',{cope:0xd9cfb2});k.sign(0,0,.14,10.7,'강원대학교 동물병원',1,'#7a4b2c');back(k,0,-10)}
designs[54]=k=>{vet(k,1,'수의과대학');k.sign(1,E(k,1)-5,.14,10.4,'412',1.2,'#b0532f');back(k,3)}
// 중앙박물관: 위로 갈수록 넓어지는 회갈색 상자에 비스듬한 흰 콘크리트 핀
designs[3]=k=>{
 const h=16.4;k.mass(k.p,0,h-1.6,{all:'taupe/ribbon/3.6',1:'taupe/blank',3:'taupe/blank'},{cope:null});k.mass(k.p,h-1.6,h,'cwhite/blank',{cope:WHITE,roof:0xb9b9b2})
 for(const j of [0,2]){const W=E(k,j);for(let i=0;i<=9;i++){const s=-W+i*W*2/9,e=k.edge(j),a=e.at(s,.5),b=e.at(s*1.03,3.2);beam([a[0],k.y0-.2,a[1]],[b[0],k.y0+h,b[1]],.55,0xdeddd6,.8)}bands(k,j,-W,W,3.4,h-2,3.6,.9,0xdeddd6,.35);k.box(j,0,1.6,h-1.3,W*2+5,1.3,3.2,0xe3e2db)}
 for(const j of [1,3]){const W=E(k,j);for(const s of [-W,W]){const e=k.edge(j),a=e.at(s,.2),b=e.at(s,3);beam([a[0],k.y0,a[1]],[b[0],k.y0+h,b[1]],.8,0xe3e2db,1)}k.box(j,0,1.4,h-1.3,W*2+3,1.3,3,0xe3e2db);strip(k,j,-W+3,W-3,8,13,'smoke/cwband/2.5',.3)}
 k.box(0,0,4,3.6,12,.5,6,0xe3e2db);k.columns(0,[-5,5],6.4,0,3.6,.6,0xe3e2db);k.door(0,0,.4,{w:6,h:3,canopy:0,known:true,path:9});k.sign(0,0,7.05,3.55,'중앙박물관',.6,'#4a4038');back(k,2,10)
}
// 체육관: 흰 처마 저층부, 붉은 벽돌 날개벽, 초록 돔
designs[4]=k=>{
 k.mass(k.p,0,5,{all:'paint/sparse/5',3:'brick/pair/5'},{cope:null,eave:.9,eaveColor:WHITE,thick:.8});const t=k.rect(7,-23,23,-5,-30);k.mass(t,5,14,{all:'brick/blank',1:'brick/sparse/4.5',3:'brick/sparse/4.5'},{cope:WHITE})
 k.box(0,0,.5,11.4,30,2.4,1.4,WHITE,cube,t);k.mass(k.rect(0,-13,13,.7,-1,t),5,11.4,'terra/blank',{cope:null});for(const s of [-19,19])k.box(0,s,1.6,5,7.5,10.5,.6,0x85594f,cube,t)
 const c=k.edge(7).at(0,-17.5),g=new T.SphereGeometry(.5,40,14,0,Math.PI*2,0,Math.PI/2);part(c[0],k.y0+5.4,c[1],42,17,24,0x7fae6b,k.edge(7).r,g);k.box(7,-5,1.9,4.2,16,.5,3.8,WHITE)
 k.door(7,-5,.1,{w:7,h:3,canopy:0,known:true,path:8});k.sign(7,-5,3.85,4.2,'체육관',.6,'#333c42');k.door(3,0,0,{w:5,canopy:2.4,main:false});k.door(2,0,0,{w:3,main:false})
}
// 주황 미장 강의동(경영대·공대 3·4호관): 갈색 창 아래판, 회색 홈통, 큰 창
const ochre=(k,h,ends,{sill=0xa88458,step=5.2}={})=>{
 const f={all:'ochre/wide/3.7'};for(const j of ends)f[j]='ochre/sparse/3.7';k.mass(k.p,0,h,f,{cope:0xc9a878})
 k.p.forEach((_,j)=>{const W=E(k,j);if(ends.includes(j)||W<8)return;bands(k,j,-W+.6,W-.6,4.25,h-2,3.7,.16,sill,1);piers(k,j,step,.8,.34,h,0xc7a26c);pipes(k,j,[-W*.6,W*.34],h,0xb9bdbd)})
}
designs[5]=k=>{ochre(k,15.4,[1,3]);k.box(3,0,.1,0,6,15.5,.3,0x9b9d9c);gate(k,2,8,'경영대학 1호관',0xd6cfc0);back(k,0,-12);zigzag(k,1,3,14.8,0xdedcd4,6)}
designs[6]=k=>{ochre(k,15.4,[0,2]);strip(k,0,-E(k,0),-1.4,0,15.4,'gray/blank',.3);zigzag(k,0,3.4,14.8,WHITE,7.4,3.7,3.4);k.door(0,-3.6,.3,{w:3.4,h:2.8,canopy:1.4,known:true,path:5});gate(k,1,0,'경영대학 2호관',0xd6cfc0);back(k,3,10)}
designs[9]=k=>{ochre(k,15.6,[1,4]);k.mass(k.rect(0,-6,6,-4,-13),15.6,19,'ochre/blank',{cope:0xc9a878});gate(k,2,8,'공과대학 3호관',0xd9d2c4,11,5);back(k,0,-20);back(k,5,8);k.box(0,10,-6,15.7,26,.12,8,0x26364a)}
designs[10]=k=>{ochre(k,15.6,[0,3]);gate(k,5,6,'공과대학 4호관',0xd9d2c4);back(k,1,-8);const W=E(k,5);for(let i=0;i<4;i++)k.brace(5,-W+4+i*6,15.9,-W+8+i*6,17.6,-4,.14,0x2a3d58)}
designs[13]=k=>{k.mass(k.p,0,5,{all:'sand/pair/5',1:'sand/blank'},{cope:null});k.gable(k.p,0,5,2,0xb29a5a);k.box(0,6,.12,0,4,3.8,.2,0x8c9498);k.door(1,0,0,{w:3,canopy:1.4,known:true,path:4});k.door(2,-8,0,{w:3,main:false})}
// 공과대학 1호관: 분홍빛 석재 4층, 회색 가로띠. 동쪽에 유리 지붕 연결통로
designs[7]=k=>{
 k.mass(k.p,0,15.8,{all:'pink/pair/3.8',0:'granite/wide/3.8',6:'granite/wide/3.8',7:'travertine/sparse/3.8',4:'travertine/sparse/3.8',2:'travertine/sparse/3.8',3:'travertine/pair/3.8',5:'travertine/pair/3.8'},{cope:0xcfc6bf})
 k.p.forEach((_,j)=>{const W=E(k,j);bands(k,j,-W,W,3.9,15,3.8,.14,0xb6a6a0,.35)});piers(k,0,7,.8,.4,15.6,0xcabdb5);piers(k,6,7,.8,.4,15.6,0xcabdb5)
 gate(k,0,6,'공과대학 1호관',0xcfc6bf,12,5);back(k,6,-8);back(k,3)
}
// 공과대학 2호관: 흰 벽에 작은 창, 회색 계단실
designs[8]=k=>{
 k.mass(k.p,0,18.4,{all:'paint/pair/3.7',1:'paint/sparse/3.7',3:'paint/sparse/3.7'},{cope:WHITE});strip(k,1,-8.4,-3.4,0,19.4,'conc/blank',.3);strip(k,1,-3.4,8.4,0,3.9,'granite/blank',.2);for(const j of [0,2]){piers(k,j,6.1,.6,.3,18.4,WHITE);strip(k,j,-4,4,3.8,18,'conc/slit/3.7',.35)}
 k.mass(k.rect(0,-4,4,-2,-12),18.4,22,'conc/blank',{cope:WHITE});gate(k,2,0,'공과대학 2호관',0xd9d8d2);k.door(1,1,.2,{w:3.6,canopy:2,main:false});back(k,0,14)
}
// 공과대학 5호관: 붉은 타일과 청록 유리 곡면
designs[11]=k=>{
 k.mass(k.p,0,19.4,{all:'brick/pair/3.8',3:'brick/sparse/3.8',4:'brick/blank'},{cope:0xb3a59b});const c=k.edge(4).at(-4,-2.6);k.drum(c,6.8,6.8,0,20.8,'teal/cw/3.8',{sides:40,cope:0xb3a59b})
 k.box(4,-4,6.2,3.6,9,.55,5,0x8c4a40);k.columns(4,[-7.6,-.4],8,0,3.6,.5,0x8c4a40);k.door(4,-4,4.4,{w:4.6,h:2.9,canopy:0,known:true,path:5});strip(k,0,-5,5,4,18.6,'teal/cw/3.8',.25);k.door(0,0,.25,{w:5,h:3,canopy:3,main:false});back(k,5,8);k.sign(0,0,.4,4,'공과대학 5호관',.8)
}
// 공과대학 6호관: 붉은 벽돌 덩어리와 흰 콘크리트 계단 발코니, 옥상 초록 지붕
designs[12]=k=>{
 k.mass(k.p,0,19,{all:'brick/pair/3.8',13:'brick/ribbon/3.8',0:'brick/ribbon/3.8',3:'brick/blank',5:'brick/blank',7:'brick/blank'},{cope:0xc9beb2});zigzag(k,5,0,18.6,0xe0ddd4,5.4,3.8,3);k.mass(k.rect(5,-4,4,-1,-8),19,22,'brick/blank',{cope:null,roof:0x4ea27d})
 bands(k,13,-E(k,13),E(k,13),3.8,16,3.8,.3,0xd4cdc0);bands(k,0,-E(k,0),E(k,0),3.8,16,3.8,.3,0xd4cdc0);gate(k,13,0,'공과대학 6호관',0xd4cdc0);back(k,2);back(k,8)
}
// 교육대학(사범대) 1호관: 흰 3층, 가운데가 앞으로 나온 고전풍 현관과 넓은 처마
designs[14]=k=>{
 k.mass(k.p,0,12.4,{all:'cream/wide/3.9',6:'cream/sparse/3.9',0:'cream/sparse/3.9'},{cope:0xdcd6c6});const f=k.rect(3,-8,8,1.6,-10);k.mass(f,0,16,{all:'cream/sparse/3.9',0:'cream/pair/3.9'},{cope:null,eave:1.1,eaveColor:0xdfdacb,thick:.7})
 k.pediment(0,-8.6,8.6,16.2,1.7,.6,.9,0xdfdacb,f);for(const s of [-7.5,-2.7,2.7,7.5])k.box(0,s,.25,0,.9,15.6,.6,0xe4dfd1,cube,f);k.box(0,0,1.6,3.5,8,.45,3.2,0xdfdacb,cube,f)
 k.door(3,0,1.7,{w:5,h:3,canopy:0,known:true,path:9});for(const j of [1,5,7,8])pipes(k,j,[-E(k,j)*.5,E(k,j)*.5],12.4,0xc8c6bd);back(k,7,8);back(k,5,-10)
}
designs[15]=k=>{k.mass(k.p,0,15.4,{all:'paint/pair/3.7',7:'paint/sparse/3.7',1:'paint/sparse/3.7'},{cope:WHITE});bands(k,0,-E(k,0),E(k,0),3.7,12,3.7,.4,0xdad9d2);k.mass(k.rect(7,-4,4,5,-.2),0,4,'paint/sparse/4',{cope:WHITE});gate(k,2,0,'사범대학 2호관',0xdad9d2,7,3.6);back(k,0,-8)}
designs[16]=k=>{k.mass(k.p,0,8.4,{all:'granite/ribbon/4',0:'granite/sparse/4',2:'granite/sparse/4'},{cope:GRAN});bands(k,3,-E(k,3),E(k,3),4.1,8,4.1,.5,0xd0cdc3,.7);zigzag(k,0,2,8.2,0xd8d6cd,6,4,2.6);gate(k,3,0,'사범대학 3호관',0xd0cdc3);back(k,1,10)}
// 사범대 4호관: 주황 벽돌 4층에 흰 창대 띠. 앞에 낮은 박공 벽돌동
designs[17]=k=>{
 k.mass(k.p,0,15.6,{all:'salmon/pair/3.8',3:'salmon/sparse/3.8',4:'salmon/sparse/3.8',8:'salmon/ribbon/3.8'},{cope:0xdcd5c7});for(const j of [2,5,8,1]){const W=E(k,j);bands(k,j,-W,W,4.7,15,3.8,.26,0xdcd5c7,.3);bands(k,j,-W,W,3.4,14,3.8,.26,0xdcd5c7,.22)}
 k.mass(k.rect(0,-7.4,7.4,9,0),0,4.6,{all:'salmon/slit/4.6'},{cope:null});k.gable(k.rect(0,-7.4,7.4,9,0),1,4.6,2.2,0xb8b3a8);k.box(2,-8,2.6,3.6,20,.6,5.2,0xc9bfae);k.columns(2,[-16.5,-10.8,-5.2,.5],4.6,0,3.6,.5,0xb58f7c,false);k.sign(2,-8,5.25,3.6,'사범대학 4호관',.6,'#fff')
 k.door(2,-8,0,{w:6,h:3,canopy:0,known:true,path:9});back(k,8,10);back(k,5,-10)
}
// 국제생활관·국제인재양성관: 비탈 위 주황 벽돌, 콘크리트 격자 상부, 유리 계단줄
designs[18]=k=>{k.mass(k.p,0,21,{all:'salmon/wide/3.3',0:'taupe/sparse/3.3',2:'skyw/wide/3.3'},{cope:0xc9bcab});strip(k,1,-6,-1,0,21.6,'skyw/wide/3.3',.3);bands(k,1,-E(k,1),E(k,1),3.3,20,6.6,.24,0xd5cab8,.4);gate(k,6,0,'국제생활관',0xd5cab8,8,4);back(k,5)}
designs[20]=k=>{
 k.mass(k.p,0,22.4,{all:[[10.8,'salmon/wide/3.6'],[22.4,'conc/pair/3.8']],0:'salmon/sparse/3.7',2:'salmon/sparse/3.7'},{cope:0xc9bfae});for(const j of [1,3]){const W=E(k,j);k.box(j,0,.3,10.7,W*2,.5,.8,0xd0c7b7);for(let i=0;i<=8;i++)k.box(j,-W+.4+i*(W*2-.8)/8,.25,10.8,.6,11.6,.7,0xb79a7c)}
 strip(k,1,12,15,0,23,'teal/cw/3.7',.35);gate(k,3,0,'국제인재양성관',0xd0c7b7);back(k,1,-10)
}
// 국제어학원(공자아카데미): 언덕 숲속 흰 4층, 모서리마다 튀어나온 덩어리
designs[19]=k=>{k.mass(k.p,0,15,{all:'paint/pair/3.7',5:'paint/ribbon/3.7',11:'paint/ribbon/3.7'},{cope:null,eave:.7,eaveColor:0xd6d5cd});k.hip(k.pick(0,4,5,6,10),15.2,2.2,0x8b9094,.7,.6);strip(k,11,-3,3,0,15,'sky/cw/3.7',.3);k.door(11,0,.3,{w:4,canopy:2.6,known:true,path:6});back(k,5,8);k.sign(11,0,.4,4,'국제어학원',.8)}
// 국지원·난지원: 회백색 3층에 청록 지붕띠, 큰 돌 석축 위
const jiwon=(k,j,name)=>{k.mass(k.p,0,11,{all:k.id===21?'russet/dorm/3.5':'paint/dorm/3.5'},{cope:null,eave:.8,eaveColor:GREEN,thick:.9});k.hip(k.p,11.4,1.8,GREEN,.72,.7);for(const i of [j]){const W=E(k,i);bands(k,i,-W,W,3.5,8,3.5,.7,0xd9d9d3,.3)}gate(k,j,0,name,0xd9d9d3,7,3.4)}
designs[21]=k=>{jiwon(k,8,'국지원');back(k,6,14)}
designs[24]=k=>{jiwon(k,1,'난지원');k.box(0,0,.12,6.4,2.2,2.6,.2,0x4f7fae);back(k,3,-12)}
// 글로벌경영관: 화강석 굵은 틀과 유리벽, 남쪽은 회색 금속판 동
designs[22]=k=>{
 const N=k.pick(0,1,2,3),h=18.6;k.mass(k.p,0,h-4,{all:'smoke/cw/3.8',5:'silver/sparse/3.8',6:'silver/ribbon/3.8',4:[[4.2,'smoke/cw/4.2'],[h-4,'silver/blank']]},{cope:0xc4c8ca});k.mass(k.rect(1,-E(k,1),E(k,1),0,-20.6),h-4,h+3,{all:'granite/pair/3.8'},{cope:GRAN})
 for(const j of [1,2,0]){const W=E(k,j);for(let i=0;i<=Math.round(W*2/9);i++)k.box(j,-W+.8+i*(W*2-1.6)/Math.round(W*2/9),.3,0,1.6,h+3,1.2,GRAN);k.box(j,0,.35,h-4.5,W*2,1.4,1.2,GRAN)}
 k.box(2,-2,3,4.6,14,.9,6,GRAN);k.columns(2,[-8,4],5.2,0,4.6,1.4,GRAN,false);k.door(2,-2,.1,{w:7,h:3.6,canopy:0,known:true,path:7});k.sign(2,-2,6.05,4.65,'글로벌경영관',.8,'#8a6a2c');k.door(6,0,0,{w:4,canopy:2.4,main:false});back(k,1,10)
}
// 나래관: 넓은 돌계단 위 흰 현관, 양쪽 띠창과 청록 유리 모서리
designs[23]=k=>{
 const W=E(k,0);k.mass(k.p,0,12.6,{all:'paint/ribbon/4.1',0:[[3.6,'granite/blank'],[12.6,'paint/ribbon/4.4']],12:'paint/pair/4.1'},{cope:WHITE});for(const s of [-W+2.2,W-2.2])strip(k,0,s-2.2,s+2.2,4,11.8,'teal/cw/3.8',.25);bands(k,0,-W,W,4,12.6,4.2,.7,WHITE,.7)
 k.mass(k.rect(0,-5,5,5,0),0,3.6,'granite/blank',{cope:null,roof:0xc9c7bf});platforms.push((x,z)=>inside(k.rect(0,-5,5,5,0),x,z)?k.y0+3.6:undefined);for(const s of [-4.4,4.4])k.box(0,s,2.6,3.6,1.1,6.4,4.6,WHITE);k.box(0,0,2.8,9.2,10.4,1.7,5.6,WHITE);k.sign(0,0,5.65,9.6,'나래관',1.1,'#38434a')
 k.stairs(0,-4.4,4.4,5,18,0xd0cec6,.3);k.door(0,0,.3,{w:6,h:3.4,y:3.6,canopy:0,known:true,path:0});for(const s of [-5,5])k.box(0,s,9.2,0,.5,2,8,WHITE);back(k,12);back(k,3)
}
// 농업생명과학대학: 크림색 4층, 서쪽 끝 노출 계단과 청록 처마
designs[25]=k=>{
 k.mass(k.p,0,15.4,{all:'cream/ribbon/3.7',11:'cream/blank',1:'cream/sparse/3.7',6:'cream/slit/3.7'},{cope:0xd8cfb8});const W=E(k,0);piers(k,0,6.4,.55,.4,15.4,0xd9d0b9);bands(k,0,-W,W,3.7,12,3.7,.45,0xcfc5ab,.7)
 zigzag(k,11,-3,14.6,0xd9d0b9,8,3.7,4);k.box(11,-3,2.2,15,9.6,.3,5.6,GREEN);k.sign(0,-W+14,.4,13.9,'농업생명과학대학',1.1,'#3e4a3c');strip(k,11,3,9,0,3.8,'navy/shop/3.8',.5)
 gate(k,0,8,'농업생명과학대학 1호관',0xd9d0b9,12,5);back(k,6);back(k,2,4);for(let i=0;i<5;i++)k.box(0,-W+4+i*5,-6,15.4,.1,2.8,.1,0x8d9496,pole)
}
designs[26]=k=>{k.mass(k.p,0,15.4,{all:'cream/ribbon/3.7',0:'cream/sparse/3.7',2:'cream/sparse/3.7'},{cope:0xd8cfb8});for(const j of [1,3]){const W=E(k,j);piers(k,j,6.4,.55,.45,15.4,0xddd5c1);bands(k,j,-W,W,3.7,12,3.7,.5,0xd2c9b2,.6)}gate(k,3,-10,'농업생명과학대학 2호관',0xddd5c1,11,5);back(k,1,20);back(k,3,28)}
designs[27]=k=>{
 k.mass(k.p,0,15.4,{all:'cream/ribbon/3.7',0:'cream/sparse/3.7',2:'cream/sparse/3.7'},{cope:0xd8cfb8});for(const j of [1,3]){const W=E(k,j);piers(k,j,6.1,.6,.6,15.4,0xddd5c1);bands(k,j,-W,W,3.7,12,3.7,.6,0xd6cdb7,.5)}
 k.box(0,3,.5,0,1.6,16,1.2,0x46688f);k.box(0,6.8,.5,0,1.2,16,1.2,0x46688f);strip(k,0,3.8,6.2,0,15.4,'sky/cw/3.7',.3);k.box(1,-E(k,1)+7,1.2,4.2,9,.4,2.4,0x8a8d86);gate(k,3,0,'농업생명과학대학 3호관',0xddd5c1);back(k,1,-12)
}
// 붉은 벽돌에 흰 격자 틀을 두른 생활관(율곡·퇴계·다산·예지)
const dorm=(k,j,name,h=15)=>{
 const f={all:'terra/dorm/3.5'};k.mass(k.p,0,h,f,{cope:0xe0ddd4});k.p.forEach((_,i)=>{const W=E(k,i);if(W<6)return;bands(k,i,-W,W,3.6,h-.5,3.5,.4,0xe0ddd4,.45);piers(k,i,6.4,.42,.4,h,0xe0ddd4)})
 gate(k,j,0,name,0xe0ddd4,8,4)
}
designs[28]=k=>{
k.mass(k.p,0,14.35,'brick/dorm/3.5',{cope:0x8f5343})
 strip(k,0,-3,3,0,14.86,'teal/cw/2',.48)
 k.porch(0,0,.54,{w:7,d:4,h:3.34,color:0x768e80,text:'다산관'})
 k.door(0,0,.54,{w:4,canopy:0,path:5})
 back(k,2,12);back(k,1)
}
designs[61]=k=>{
 k.mass(k.p,0,14.8,'russet/dorm/3.64',{cope:0x834e40})
 strip(k,2,-2.55,2.55,3.61,13.27,'teal/cw/1.61',.24)
 for(const x of [-5,5])k.mass(k.rect(2,x-1.87,x+1.87,.69,-2),0,15.72,'russet/blank',{cope:null})
 k.box(2,0,1.85,3.15,11.8,.8,3.7,WHITE)
 k.door(2,0,0,{w:4,h:3,canopy:0,path:6});back(k,9)
}
designs[63]=k=>{dorm(k,0,'율곡관');back(k,4);strip(k,1,-3,3,0,15.6,'sky/cw/3.5',.2);
 zigzag(k,3,-1,14.85,0xebeae6,7.3,3.5,2.8)
 k.box(3,-1,2.81,3.14,7.3,.32,.19,0x34302b)
 for(let i=0;i<15;i++)k.brace(3,-4.53+i*.48,3.16,-4.36+i*.48,3.42,2.94,.15,0xf6be38)
 const L=E(k,4)
 for(let i=0;i<7;i++)for(let f=0;f<4;f++){
  const s=-L+(i+.5)*L*2/7-1.14,y=1.04+f*3.5
  k.box(4,s,.32,y,.95,.65,.55,0xdedcd2)
  k.louvers(4,s-.33,s+.18,y+.07,.48,.1,.45,0x777977)
 }
}
designs[86]=k=>{dorm(k,0,'퇴계관');back(k,6);strip(k,1,-3,3,0,15.6,'sky/cw/3.5',.2)}
// 다온관: 2025년 4월에는 공사 중이던 고층 기숙사. 완성된 모습으로 짓고 옆 이룸관과 같은 재료로 추정했다
designs[29]=k=>{
 k.mass(k.p,0,8.4,{all:'terra/wide/4.2',6:'smoke/cw/4.2',7:'smoke/cw/4.2'},{cope:0xd6d2c8});const a=k.rect(3,-24,30,-1,-17);k.mass(a,8.4,50,{all:'gray/dorm/3',1:'paint/slit/3',3:'paint/slit/3'},{cope:WHITE});k.mass(k.rect(7,-9,9,-2,-24),8.4,44,{all:'paint/dorm/3',1:'gray/sparse/3',3:'gray/sparse/3'},{cope:WHITE})
 for(const s of [-18,-6,6,18])k.box(0,s,.1,8.4,2.6,41.4,.3,0xb99a80,cube,a);k.door(6,0,0,{w:6,h:3.2,canopy:3.4,known:true,path:9});k.sign(6,0,.2,5,'다온관',1.2);back(k,4,4);back(k,2)
}
// 동물생명과학대학: 갈색 벽돌 4층에 흰 창대, 가운데 청록 유리 현관
const animal=(k,j,name,text='umber')=>{
 const W=E(k,j);k.mass(k.p,0,15.8,{all:text+'/pair/3.8'},{cope:0xc7bfb2});k.p.forEach((_,i)=>{const V=E(k,i);bands(k,i,-V,V,4.7,14,3.8,.24,0xd9d3c7,.24);if(V>12)bands(k,i,-V,V,14.6,14.6,1,.3,0x6a4a42,.5)})
 return W
}
designs[30]=k=>{
 animal(k,0,'','brick');strip(k,0,8,E(k,0)-.2,1,15,'aqua/cw/3.5',.4);strip(k,1,-E(k,1),-4,1,15,'aqua/cw/3.5',.4);for(const [j,s] of [[0,-E(k,0)+1.4],[1,E(k,1)-1]])k.box(j,s,.6,0,.8,17.4,1.4,0xc7673f);k.frame(1,2,E(k,1),0,17,.5,.6,1.2,0xc7673f)
 k.box(0,14,2.6,3.7,9,.45,4.6,0xd9d3c7);k.columns(0,[10.4,17.6],4.4,0,3.7,.4,0xd9d3c7);k.door(0,14,.4,{w:5,h:3,canopy:0,known:true,path:10});k.sign(0,14,4.95,3.65,'동물생명과학대학 1호관',.5,'#41352f');back(k,4,-6)
 land.extra.push(()=>{const [x,z]=k.edge(1).at(3,16),y=level(x,z);const g=new T.TorusGeometry(1.5,.42,14,30);register2(x,y+2.1,z,g,0xd36a35,k.edge(1).r)})
}
const register2=(x,y,z,g,color,r)=>{const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:.6}));m.position.set(x,y,z);m.rotation.y=r;m.castShadow=true;model.add(m)}
designs[31]=k=>{
 const W=animal(k,0,'');strip(k,0,-7,7,4,11.6,'aqua/cw/3.8',.4);k.box(0,0,2.4,3.6,12,.7,4.8,WHITE);k.columns(0,[-5,5],4.2,0,3.6,.5,WHITE);k.door(0,0,.3,{w:6,h:3,canopy:0,known:true,path:12});k.sign(0,0,4.85,3.7,'동물생명과학대학 2호관',.55,'#33414a')
 k.box(0,8,-9,16.8,40,.14,9,0x2a3d58);for(let i=0;i<8;i++)for(const o of [-13,-5])k.box(0,-11+i*5.4,o,15.8,.14,1,.14,0x8d9496,pole);back(k,2,0);back(k,1);back(k,3)
}
// 두리관: 층마다 흰 곡면 처마가 겹친 유리 카페와 식당
designs[32]=k=>{
 k.mass(k.p,0,11.6,{all:'smoke/cw/3.9',10:'cwhite/ribbon/3.9',11:'cwhite/ribbon/3.9',12:'cwhite/blank',0:'cwhite/ribbon/3.9'},{cope:null,roof:0xc9ccca});for(const [y,o] of [[3.8,2],[7.7,2.6],[11.4,3.2]])k.p.forEach((_,j)=>{const W=E(k,j);if(j>7||j<1)return;k.box(j,0,o/2,y,W*2+o*.9,.34,o,WHITE);k.box(j,0,o,y-.2,W*2+o*1.2,.8,.34,0xf0efea)})
 for(let i=0;i<4;i++)k.box(3,-4+i*2.6,-4-i*.2,12.6+i*.2,2.4,.12,7,0x2c3f5a);const w=k.mid;part(w[0],k.y0+11.6,w[1],10,2.4,7,0xd9dad6,.3)
 for(const j of [2,3,4])k.columns(j,[-E(k,j)+1.2,E(k,j)-1.2],1.7,0,3.8,.32,WHITE);strip(k,4,-10,4,2.9,3.6,'cred/blank',.12);k.door(3,3,0,{w:5,h:3,canopy:0,known:true,path:12});k.sign(4,-3,2.7,4.1,'A TWOSOME PLACE',.55,'#222');back(k,11);k.door(1,0,0,{w:4,canopy:0,main:false})
}
designs[33]=k=>{k.mass(k.p,0,3.4,{all:'paint/shop/3.4',2:'paint/blank'},{cope:null,eave:.7,eaveColor:0x5a4a40});k.door(1,0,0,{w:2.4,canopy:0,known:true,path:3})}
designs[34]=k=>{k.mass(k.p,0,3.1,'travertine/pair/3.1',{cope:null});k.hip(k.p,3.1,1.3,0x5c6467,0,.6);k.door(3,0,0,{w:1.6,canopy:0,known:true,path:2})}
// 문화예술대학 1호관: 회색 석재 2층, 넓은 계단 현관과 사각 기둥 회랑동
designs[35]=k=>{
 k.mass(k.p,0,9.6,{all:'granite/pair/4.5',2:'granite/pair/4.5',11:'granite/wide/4.5',8:'granite/blank',4:'smoke/cw/4.5',5:'smoke/cw/4.5'},{cope:GRAN});k.mass(k.rect(2,-6,6,2.6,0),0,5.4,{all:'granite/blank',0:'smoke/cw/5.4'},{cope:GRAN});k.box(2,0,2.8,4.1,12.4,1.3,.5,0xd2cfc6);k.sign(2,0,3.08,4.4,'문화예술대학',.75,'#3c4145')
 k.stairs(2,-6,6,2.7,5,0xc9c6bd,.3);k.door(2,0,2.7,{w:7,h:3.2,canopy:0,known:true,path:8});for(const j of [3,4,5]){const W=E(k,j);k.columns(j,[-W+.5,W-.5],1.2,0,6,1.1,GRAN,false);k.box(j,0,.9,6,W*2+1,2.6,1.9,GRAN)}
 for(let i=0;i<4;i++)k.box(2,-8+i*5.2,.06,0,.12,9.4,.12,0x6b7072,pole);back(k,11,-10);back(k,9)
}
// 문화예술대학 2호관: 화강석 4층 띠창, 가운데 청록 유리, 서쪽은 노란 벽돌에 둥근 흰 끝
designs[36]=k=>{
 k.mass(k.p,0,16,{all:'granite/wide/3.9',4:'granite/sparse/3.9',2:'sand/wide/3.9',0:'sand/wide/3.9',1:'granite/wide/3.9'},{cope:0xd4d1c7});strip(k,3,4,11,1,15,'teal/cw/3.8',.35);const e=k.edge(1).at(0,-5.5);k.drum(e,8.6,7.6,0,8.6,'white/ribbon/4.1',{sides:40,cope:WHITE})
 k.p.forEach((_,j)=>{const W=E(k,j);if(W>8)bands(k,j,-W,W,8,12,3.9,.14,0xb7b4aa,.24)});k.porch(3,7.5,0,{w:9,d:5,h:3.7,color:0xd4d1c7,text:'문화예술대학 2호관'});k.door(3,7.5,.35,{w:5,h:3,canopy:0,known:true,path:9});back(k,7,10);back(k,6)
}
// 미래관: 흰 석재에 반원 차양이 달린 높은 현관, 남쪽 크림색 동과 둥근 유리
designs[37]=k=>{
 const h=16;k.mass(k.p,0,h,{all:'white/pair/3.9',1:'white/slit/3.9',5:'cream/pair/3.9',6:'cream/pair/3.9',4:'cream/pair/3.9'},{cope:WHITE});k.mass(k.rect(1,-6,11,0,-14),h,24,{all:'white/blank'},{cope:WHITE});const W=E(k,1)
 for(let i=0;i<9;i++){const a=i/9*Math.PI,b=(i+1)/9*Math.PI,s=2.5;k.brace(1,s+Math.cos(a)*7,16.6+Math.sin(a)*4,s+Math.cos(b)*7,16.6+Math.sin(b)*4,2.6,.9,0xe7e6e0);k.brace(1,s+Math.cos(a)*7,16.6+Math.sin(a)*4,s+Math.cos(b)*7,16.6+Math.sin(b)*4,.6,.9,0xd9d8d2)}
 k.box(1,2.5,1.6,16,14.8,.5,3.2,WHITE);for(const s of [-4.2,9.2])k.box(1,s,1.7,0,1.3,16.4,1.3,WHITE);strip(k,1,-3.4,8.4,1,15.6,'sky/cw/3.8',.3);for(const s of [-W+3,-W+7,W-4])strip(k,1,s-1,s+1,2,12,'smoke/cw/3.6',.12);const c=k.edge(0).at(-2,-1);k.drum(c,4.6,4.6,0,14,'aqua/cw/3.7',{sides:36,cope:WHITE})
 k.box(1,2.5,3.4,4.2,9,.5,5.6,WHITE);k.door(1,2.5,.4,{w:6,h:3.3,canopy:0,known:true,path:8,steps:true});k.sign(1,2.5,6.25,4,'미래관',.8,'#3d464c');k.door(0,5,0,{w:3.6,canopy:2,main:false});back(k,4,6)
}
// 미래도서관: 언덕 위로 층마다 어긋난 흰 금속판 상자, 주황색 벽
designs[38]=k=>{
 const W=E(k,0);k.mass(k.p,0,8.4,{all:'cwhite/ribbon/4.2',5:'smoke/cw/4.2',4:'smoke/cw/4.2'},{cope:WHITE});k.mass(k.rect(0,-W+1,W-6,-.6,-21),8.4,12.6,{all:'smoke/cwband/4.2'},{cope:null});const t=k.rect(0,-W-1.5,W-14,1,-24);k.mass(t,12.6,[18.4,21.8,21.8,18.4],{all:'paint/ribbon/4.4',2:'cwhite/cwband/4.4'},{soffit:0xd9dad7,roof:0xd0d3d2})
 const o=k.rect(0,W-26,W-4,1.6,-17);k.mass(o,12.6,16.8,{all:'cwhite/blank',1:'smoke/cw/4.2'},{cope:WHITE,soffit:0xd9dad7});for(const [j,s,y,w,h] of [[6,-4,1,5,6.4],[4,0,1.2,4,6],[2,-3,1,6,3.2]])strip(k,j,s-w/2,s+w/2,y,y+h,'orange/blank',.22);k.box(2,-9,.3,13.3,7,3.4,.4,0xc77a4a,cube,t);k.box(2,6,.3,13.3,4,5,.4,0xc77a4a,cube,t)
 k.door(5,0,0,{w:6,h:3.2,canopy:3,known:true,path:12});k.sign(2,-6,.2,5,'KNU 미래도서관',1);back(k,0,12);back(k,7)
}
// 백령스포츠센터: 콘크리트 기둥 위로 바깥이 들린 골함석 곡면 지붕
designs[39]=k=>{
 const W=E(k,2),L=E(k,3),lo=6.6,q=k.rect(3,-L+3,L-3,-3.4,-31);k.mass(q,0,lo,{all:'smoke/cw/6.6',1:'travertine/pair/3.3'},{cope:null});const b=k.rect(3,-L-2,L+2,2.5,-35);k.mass(b,lo,lo+3.2,'conc/blank',{cope:null,soffit:0x99968e})
 const u=k.rect(3,-L-6,L+6,5,-40),e=k.edge(3),R=[[2.5,lo+3.2],[4.6,lo+6],[5.6,lo+10.4],[4.4,lo+12.4],[-17,lo+14.6],[-37,lo+12.4],[-38,lo+10.4],[-37,lo+6],[-35,lo+3.2]],v=[],P=(s,[o,y])=>{const a=e.at(s,o);return [a[0],k.y0+y,a[1]]}
 for(let i=0;i<R.length-1;i++){const A=P(-L-4-(i>0&&i<7?2:0),R[i]),B=P(L+4+(i>0&&i<7?2:0),R[i]),C=P(L+4+(i+1<8?2:0),R[i+1]),D1=P(-L-4-(i+1<8?2:0),R[i+1]);v.push(...A,...B,...C,...A,...C,...D1)}
 for(const s of [-1,1])for(let i=1;i<R.length-1;i++)v.push(...P(s*(L+4),R[0]),...P(s*(L+(i<8?6:4)),R[i]),...P(s*(L+(i+1<8?6:4)),R[i+1]))
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0xaab2b8,side:T.DoubleSide,roughness:.45,metalness:.35}));m.castShadow=m.receiveShadow=true;m.userData.idx=k.id;m.userData.raised=true;model.add(m);pickables.push(m)
 for(let i=0;i<34;i++){const s=-L-5+i*(L*2+10)/33;for(const [a,c] of [[R[1],R[2]],[R[7],R[6]]])beam(P(s,[a[0]+(a[0]>0?.06:-.06),a[1]]),P(s,[c[0]+(c[0]>0?.06:-.06),c[1]]),.12,0x8d959b)}
 for(const j of [3])k.columns(j,Array.from({length:10},(_,i)=>-L+2+i*(L*2-4)/9),.4,0,lo,1.1,CONC,false);k.columns(2,[-W+1,-W/3,W/3,W-1],.6,0,lo,1.1,CONC,false);k.columns(4,[-W+1,-W/3,W/3,W-1],.6,0,lo,1.1,CONC,false)
 {const g=k.rect(0,-E(k,0),E(k,0),4,3);k.sign(0,-18,.8,lo+8.2,'백령스포츠센터',2.6,'#56718c',g)}k.sign(3,8,5.8,lo+8.2,'백령스포츠센터',2.4,'#56718c');k.columns(0,Array.from({length:8},(_,i)=>-E(k,0)+2+i*(E(k,0)*2-4)/7),.7,0,lo,1.1,CONC,false);k.stairs(0,E(k,0)-11,E(k,0)-3,1,12,0xc6c3ba,.3);k.door(3,-6,-3.2,{w:9,h:3.4,canopy:0,known:true,path:9});k.door(2,-6,-2.6,{w:6,h:3.2,canopy:0,main:false});back(k,0,0)
}
// 백령아트센터: 흰 석재의 높고 막힌 무대탑과 부채꼴 객석, 서쪽 유리 로비
designs[40]=k=>{
 k.mass(k.p,0,11,{all:'white/blank',11:'sky/cw/3.7',10:'sky/cw/3.7',12:'white/slit/3.7',13:'white/slit/3.7',1:'white/sparse/3.7',7:'white/sparse/3.7'},{cope:WHITE});const t=k.rect(4,-14.4,14.4,-.4,-24);k.mass(t,0,24,{all:'white/blank'},{cope:WHITE});k.mass(k.rect(4,-20,18,-24,-44),11,17,{all:'white/blank'},{cope:WHITE})
 for(const y of [6,12,18])k.box(0,0,.03,y,28.8,.06,.08,0xc9c8c1,cube,t);k.box(11,0,3,8.4,30,1,6,WHITE);k.columns(11,[-14,-8.4,-2.8,2.8,8.4,14],5.2,0,8.4,.8,WHITE);k.stairs(11,-13,13,2,5,0xc9c6bd,.42);k.door(11,0,0,{w:12,h:3.6,canopy:0,known:true,path:10});k.sign(11,0,6.05,8.4,'백령아트센터',1.1,'#454b4f');k.door(3,0,0,{w:3,main:false});back(k,1,6)
}
// 백록관: 벽돌 아치가 늘어선 3층, 층마다 물러난 테라스와 철쭉 화분
designs[41]=k=>{
 const W=E(k,0);k.mass(k.p,0,5,{all:'salmon/pair/5',0:'smoke/cw/5'},{cope:0xd8cfc1});k.arcade(0,-W+1,W-1,8,5,1.2,1.6,0xb58f7c,{flat:.4});k.open(k.rect(0,-W+1,W-1,2.4,0));k.mass(k.rect(0,-W+3,W-5,-6,-34),5,9.4,{all:'salmon/wide/4.4'},{cope:0xd8cfc1});k.mass(k.rect(0,-W+9,W-13,-12,-32),9.4,13.4,{all:'salmon/ribbon/4'},{cope:0xe2ddd2})
 for(let i=0;i<9;i++)k.box(0,-W+4+i*5,-2.6,5.1,3.6,.8,.9,i%2?0xc05a8a:0xb5507c);k.box(0,0,.6,4.7,W*2,.5,1.6,0xd8cfc1);k.door(0,0,-.1,{w:7,h:3.2,canopy:0,known:true,path:10});k.sign(0,0,1.45,4.55,'백록관',.7,'#fff');back(k,6,6);back(k,1)
}
// 법대도서관·법학전문대학원: 살구빛 벽돌, 맨 위층만 회색에 넓은 처마
const law=(k,h,blank=[])=>{
 const f={all:[[h-4,'apricot/pair/3.8'],[h,'conc/pair/3.8']]};for(const j of blank)f[j]=[[h-4,'apricot/sparse/3.8'],[h,'conc/blank']];k.mass(k.p,0,h,f,{cope:null,eave:1,eaveColor:0x8f9490,thick:.4})
 k.p.forEach((_,j)=>{const W=E(k,j);k.box(j,0,.15,h-4.3,W*2+.2,.5,.6,0xb9b6ab);k.box(j,0,.1,3.8,W*2+.1,.4,.35,0xcfc6b4)})
}
designs[42]=k=>{law(k,15.4,[3,6]);k.hip(k.pick(0,3,4,6,7),15.6,1.8,0x767d7f,.6,.9);bands(k,5,-E(k,5),E(k,5),7.6,8,4,.2,0xd8cfbd);k.door(3,-6,0,{w:3.4,canopy:1.6,known:true,path:6});gate(k,7,4,'법학도서관',0xcfc6b4,8,4);back(k,2,4)}
designs[43]=k=>{
 law(k,19.4,[4,5]);k.mass(k.rect(0,-13.4,13.4,8,0),0,4.6,{all:'apricot/sparse/4.6'},{cope:0xcfc6b4});const c=k.rect(1,-5.2,5.2,1.4,-8);k.mass(c,0,20.4,{all:'granite/blank',0:'smoke/cw/3.9'},{cope:0xc3c0b6});for(const s of [-4.4,-1.5,1.5,4.4])k.box(0,s,.3,0,.8,20.4,.8,0xc3c0b6,cube,c);k.pediment(0,-5.6,5.6,20.4,2.6,1,.2,0xc3c0b6,c)
 k.door(1,0,1.5,{w:5,h:3,canopy:2.6,known:true,path:7});k.sign(1,0,1.95,4,'법학전문대학원',.8,'#34393c');zigzag(k,5,0,18.6,0xdbcdb4,6,3.8,2.6);back(k,8,8);strip(k,13,-6,6,4,19,'smoke/cw/3.8',.2)
}
// 보듬관: 흰 띠와 청록 유리가 번갈아 도는 10층, 모서리를 둥글게 감는다
designs[44]=k=>{
 k.mass(k.p,0,4.4,{all:'smoke/cw/4.4'},{cope:null});k.mass(k.p,4.4,38,{all:'cwhite/ribbon/3.36',0:'cwhite/sparse/3.36'},{cope:WHITE,soffit:0xd9d9d4});for(const j of [1,2,3]){const W=E(k,j);for(let y=6;y<37;y+=3.36)strip(k,j,-W+.02,W-.02,y,y+1.75,'aqua/band/1.75',.1);bands(k,j,-W,W,5,37.5,3.36,.4,WHITE,1)}
 k.mass(k.rect(0,-6,6,-3,-12),38,42,'cwhite/blank');k.door(2,2,0,{w:6,h:3.2,canopy:3,known:true,path:6});k.sign(2,2,.3,4.5,'보듬관',1,'#2f5570');back(k,1,-6)
}
// 사회과학대학 2호관: 고동색 벽돌 5층, 돌 현관과 회색 처마
designs[45]=k=>{
 k.mass(k.p,0,18.6,{all:'plum/pair/3.7',9:'plum/sparse/3.7',8:'plum/sparse/3.7'},{cope:null,eave:.9,eaveColor:0x9a9c98,thick:.5});strip(k,8,-1,1,2,18,'dark/slit/3.7',.12);k.mass(k.rect(5,-4,4,5,0),0,4.6,{all:'granite/blank',0:'smoke/cw/4.6'},{cope:GRAN,eave:.6,eaveColor:GRAN});k.door(5,0,5.1,{w:5,h:3,canopy:0,known:true,path:7});k.sign(5,0,5.55,3.9,'사회과학대학',.6,'#40454a');k.sign(9,5,.1,16.4,'503',1.1);back(k,0)
}
// 사회과학대학 1호관: 갈색 벽돌 4층 띠창. 앞마당은 소나무 숲
designs[46]=k=>{k.mass(k.p,0,15.8,{all:'salmon/wide/3.8',1:'salmon/sparse/3.8',3:'salmon/sparse/3.8'},{cope:0xd8cfc0});for(const j of [0,2]){const W=E(k,j);bands(k,j,-W,W,4,12,3.8,.3,0xd4cbbd,.4);strip(k,j,-4,4,3.8,15.4,'aqua/cw/3.8',.35);piers(k,j,9.2,.7,.35,15.6,0x93695c)}gate(k,2,0,'사회과학대학 1호관',0xd4cbbd,12,5);k.door(0,0,.3,{w:5,canopy:2.8,main:false});back(k,1)}
designs[47]=k=>{k.open(k.p);k.mass(k.p,7.6,11.2,{all:'smoke/cw/3.6',0:'gray/blank',2:'gray/blank'},{cope:0xc9cac5,soffit:0xb1b2ac});k.box(1,0,.1,7.4,E(k,1)*2,.6,.4,0xc9cac5)}
// 산림환경과학대학
designs[48]=k=>{
 k.mass(k.p,0,16,{all:'cream/ribbon/3.9',3:'cream/blank',4:'cream/wide/3.9'},{cope:0xd8d0bd});strip(k,3,-8.3,-3.6,0,17,'slate/blank',.35);strip(k,3,4,8.3,0,17,'slate/blank',.35);k.sign(3,6.2,.45,14.6,'406',1.1);k.p.forEach((_,j)=>{const W=E(k,j);if(j!==3)bands(k,j,-W,W,4,16,3.9,.45,0xd8d0bd,.6)})
 piers(k,2,5.4,.6,.7,16,0xd9d1bf);gate(k,2,0,'산림환경과학대학 1호관',0xd8d0bd);back(k,5);k.door(3,0,0,{w:3,canopy:1.6,main:false})
}
designs[49]=k=>{
 const L=E(k,2);k.mass(k.p,0,12.4,{all:'granite/pair/4',5:'granite/wide/4',8:'granite/wide/4',10:'granite/wide/4'},{cope:GRAN});const t=k.rect(2,-L+1,L-15,-1,-13);k.mass(t,12.4,36,{all:'white/pair/3.4'},{cope:0xd8d5cc});k.mass(k.rect(2,L-15,L-5,-1,-11),12.4,28,{all:'terra/pair/3.4'},{cope:0xd8d5cc})
 const c=k.edge(6).at(2,-3);k.drum(c,8.4,8.4,0,13.4,{all:'granite/ribbon/4.2'},{sides:44,cope:0xd8d5cc});k.columns(10,[-8,-4.4,-.8,2.8,6.4],.3,0,8,.9,GRAN,false);k.box(10,-.8,.4,8,18,.9,1.6,GRAN);k.sign(10,-.8,1.25,8.1,'산림환경과학대학',.7,'#454a4c')
 k.door(10,-.8,0,{w:7,h:3.4,canopy:0,known:true,path:8});k.door(5,0,0,{w:5,canopy:2.4,main:false});back(k,2,8);k.sign(1,0,.1,33.4,'강원대학교',1.6,'#50585c',t)
}
designs[50]=k=>{const c=k.mid;k.columns(0,[-4,4],-.6,0,3,.3,0x7a5a42);k.columns(3,[-3.4,3.4],-.6,0,3,.3,0x7a5a42);k.open(k.p);k.deck(k.p,.45,0x9a7a5a);k.hip(k.p,3,1.9,0x5a6063,.05,.9);for(const j of [0,3])k.box(j,0,-1.1,.45,E(k,j)*1.4,.45,.5,0x9a7a5a)}
// 새롬관: 둥근 기둥 필로티 위 고층 기숙사. 남자동은 흰 격자, 여자동은 민트·회색 격자와 파란 유리 모서리
designs[51]=k=>{
 const deck=k.rect(1,-E(k,1),E(k,1),1.6,-14);k.mass(k.pull(1,6),0,5,{all:'smoke/cw/5'},{cope:null});k.columns(1,[-22,-14.6,-7.3,0,7.3,14.6,22],.6,0,5,1,CONC);k.columns(4,[-10,-3,4,10],-.8,0,5,1,CONC);k.mass(k.p,5,6.4,'conc/blank',{cope:CONC,soffit:0xa9a69c});k.open(k.rect(1,-23,23,.8,-5.8))
 const a=k.rect(7,-19,20,-.6,-15),b=k.rect(6,-16,16.5,-.6,-15);for(const [q,m] of [[a,'cwhite/dorm/3'],[b,'cwhite/dorm/3']]){k.mass(q,6.4,50,{all:[[12.4,'brick/dorm/3'],[50,m]]},{cope:WHITE});for(const j of [0,2]){const W=E(k,j,q);for(let i=0;i<=6;i++)k.box(j,-W+.3+i*(W*2-.6)/6,.2,12.4,.5,37.4,.5,0xdad9d2,cube,q)}}
 strip(k,1,16,21,6.4,50,'sky/cw/3',-7);k.box(1,0,1.7,6.4,E(k,1)*2+1,.1,.1,0xe3e3de);for(let i=0;i<24;i++)k.box(1,-23+i*2,1.7,6.4,.06,1.1,.06,0xdededa);k.box(1,0,1.7,7.5,E(k,1)*2,.08,.08,0xdededa);k.door(1,-4,-5.8,{w:7,h:3.4,canopy:0,known:true,path:9});k.sign(1,-4,.2,5.2,'새롬관',.9,'#4a5054');back(k,7,8)
}
designs[52]=k=>{
 const h=47;k.mass(k.p,0,h,{all:[[8.4,'brick/pair/4.2'],[h,'gray/dorm/3']],6:[[4.6,'smoke/cw/4.6'],[8.4,'brick/pair/3.8'],[h,'mint/dorm/3']],7:[[8.4,'brick/pair/4.2'],[h,'gray/dorm/3']],3:'aqua/cw/3'},{cope:0xd9dbd8});strip(k,6,E(k,6)-4,E(k,6)-.1,0,h+1.6,'sky/cw/3',.5);strip(k,7,-E(k,7)+.1,-E(k,7)+4,0,h+1.6,'sky/cw/3',.5)
 for(const j of [6,7,1,4]){const W=E(k,j),n=Math.round(W*2/6);for(let i=0;i<n;i++){const s=-W+3+i*6;k.box(j,s-2.9,.2,8.4,.45,h-8.4,.5,0xe0e2de);if(i%2===0&&j===6)k.box(j,s,.06,8.8,4.6,h-9.4,.16,0xa9cdbf)}for(const s of [-W*.2])k.box(j,s,.3,28,5.4,8.6,.5,0xc99a94);bands(k,j,-W,W,8.4,h,12.9,.5,0xe0e2de,.5)}
 k.box(6,-6,2.6,4.2,22,.7,5.2,CONC);k.columns(6,[-16,-9.4,-2.8,3.8],4.4,0,4.2,.8,CONC);k.door(6,-6,0,{w:6,h:3.2,canopy:0,known:true,path:8});k.sign(6,-6,5.25,4.25,'새롬관 여자동',.6,'#454b50');k.door(7,4,0,{w:4,canopy:2.6,main:false});back(k,1,6)
}
// 서암디지털미디어센터: 앞이 들린 회색 석재 처마 지붕, 수평 루버, 서쪽 큰 화면
designs[53]=k=>{
 const W=E(k,0),V=E(k,3);k.mass(k.p,0,8.6,{all:'smoke/cwband/4.3',3:'granite/blank',1:'granite/sparse/4.3',2:'granite/ribbon/4.3'},{cope:null});const r=k.rect(0,-W-3,W+3,3.4,-20);k.mass(r,8.6,[12.6,9.8,9.8,12.6],{all:'granite/blank'},{soffit:0xd3d1ca,roof:0xbfc2c0});k.louvers(0,-W+12,W-4,4.4,4,.55,1.2,0xb9bcbb);k.columns(0,Array.from({length:9},(_,i)=>-W+3+i*(W*2-6)/8),2.4,0,8.6,.55,0xc9c7bf);strip(k,0,W-14,W-1,4.4,8.4,'brick/blank',.3)
 k.box(3,-1,1,0,V*2+3,11.6,1.4,0xc6c3ba);k.box(3,-1,1.85,3.8,10.5,5.2,.3,0x1e2326);k.box(3,-1,2.6,3.1,12,.4,2.2,0xd8d6ce);k.sign(3,V-2.4,1.75,10,'501',1.1,'#b5452f');k.door(0,-W+8,0,{w:6,h:3.2,canopy:0,known:true,path:7});k.sign(0,-W+8,.3,4.5,'서암관',.9,'#a8782c');back(k,1);back(k,2,14)
 land.extra.push(()=>{const [x,z]=k.edge(0).at(-W+4,9),y=level(x,z);part(x,y,z,2.6,.8,2.6,0xb9b6ad);for(const a of [0,1.05,2.1]){const m=new T.Mesh(new T.TorusGeometry(1.5,.16,12,40),new T.MeshStandardMaterial({color:0xd0d5d8,metalness:.8,roughness:.25}));m.scale.set(.8,2.6,1);m.position.set(x,y+4.7,z);m.rotation.y=a;m.castShadow=true;model.add(m)}})
}
// 스타트업큐브: 파랑·주황 컨테이너와 그물 풋살장
designs[55]=k=>{
 const C=[0x5b83ac,0xc77a45,0xd8d9d5,0x5b83ac];k.box(6,-10,-8,0,.1,.1,.1,0x888888);const e=k.edge(5);for(let i=0;i<9;i++){const s=-16+i%5*8,o=-6-Math.floor(i/5)*9;k.mass(k.rect(5,s-3.1,s+3.1,o,o-2.6),0,2.7,{all:i%3?'cblue/blank':'orange/blank',0:'cblue/shop/2.7'},{cope:C[i%4],roof:C[i%4]});if(i%2)k.mass(k.rect(5,s-3.1,s+3.1,o+.4,o-2.2),2.7,5.4,{all:i%3?'orange/pair/2.7':'cblue/pair/2.7'},{cope:C[(i+1)%4]})}
 const g=k.rect(6,-19,6,-2,-17);g.forEach((_,j)=>{const W=E(k,j,g),n=Math.round(W*2/5);for(let i=0;i<=n;i++)k.box(j,-W+i*W*2/n,0,0,.14,5.6,.14,0x3a3f42,pole,g);for(const y of [2.8,5.5])k.box(j,0,0,y,W*2,.09,.09,0x3a3f42,cube,g);k.box(j,0,0,0,W*2,1.1,.06,0x2b2f31,cube,g)});k.open(g)
 k.door(5,-16,-5.9,{w:2.4,h:2.3,canopy:0,known:true,path:5});k.sign(5,0,-5.8,3.4,'START-UP CUBE',.9,'#25507e')
}
designs[56]=k=>{k.mass(k.p,0,5.6,{all:'terra/wide/5.6',1:'smoke/cw/5.6'},{cope:0xd8d2c6});k.box(1,0,1.4,4.3,E(k,1)*2-4,.35,2.8,0xd8d2c6);k.door(1,0,0,{w:5,h:3,canopy:0,path:6});back(k,3,8)}
designs[57]=k=>{
 k.mass(k.p,0,10.2,{all:'wtile/pair/4.85',1:'smoke/cw/2.37',4:'wtile/ribbon/4.8'},{cope:WHITE})
 k.columns(1,[-6,-2,2,6],3.39,0,9.25,.96,0xe0ded6)
 k.mass(k.rect(1,-7.5,7.5,4.18,-.4),9,11.35,'wtile/blank',{soffit:0xb9b9b5})
 k.sign(1,0,4.22,10.19,'실 사 구 시 관',1.14,'#b0904b',k.p,8.67)
 k.door(1,0,0,{w:3.67,h:3.4,canopy:0,path:10,known:true})
 back(k,6,6)
}
designs[58]=k=>{k.mass(k.p,0,15,{all:'paint/wide/3.6',0:'paint/sparse/3.6',2:'paint/sparse/3.6'},{cope:WHITE});for(const j of [1,3]){piers(k,j,6.5,.5,.35,15,0xdad9d2);bands(k,j,-E(k,j),E(k,j),3.6,12,3.6,.3,0xd0cfc7,.4)}gate(k,1,0,'아산관',0xdad9d2);back(k,3,12);back(k,0);
 strip(k,1,-5.51,5.51,4,15.13,'teal/cw/1.84',.67)
 k.mass(k.rect(1,-10,11,-3,-12),15,18.14,'wtile/ribbon/3.14',{cope:WHITE})
}
// 약학대학: 크림 미장과 갈색 벽돌 4층
designs[59]=k=>{k.mass(k.p,0,15.6,{all:'umber/bays/3.8',3:'umber/pair/3.8',4:'umber/slit/3.8',5:'umber/pair/3.8',2:'umber/blank',6:'umber/blank',0:'umber/sparse/3.8'},{cope:0xd8d0bd});for(const j of [1,7]){const W=E(k,j);bands(k,j,-W,W,3.8,14,3.8,.35,0xd6cdba,.5);piers(k,j,7.2,.5,.3,15.4,0xd9d1bf)}gate(k,1,4,'약학대학',0xd6cdba,11,5);back(k,7,-8);back(k,4)}
// 영상바이오관: 회갈색 미장 4층, 층마다 깊은 처마와 두꺼운 창대. 서쪽 끝 흰 타일 저층동
designs[60]=k=>{
 k.mass(k.p,0,15,{all:'travertine/wide/3.6',2:'travertine/sparse/3.6',5:'travertine/sparse/3.6'},{cope:0xb7aa98});for(const j of [0,1,3,4]){const W=E(k,j);bands(k,j,-W,W,4,16,3.6,.9,0xb9ad9b,.45);bands(k,j,-W,W,5,13,3.6,.5,0xc4b9a8,.55)}
 k.mass(k.rect(2,-4,9,6,0),3.6,9.6,{all:'wtile/ribbon/3'},{cope:0xd9d9d4,soffit:0xc9c9c3});k.columns(2,[-3,2.5,8],5.4,0,3.6,.5,0xc9c9c3,false);k.door(3,-14,0,{w:5,h:2.9,canopy:2.8,known:true,path:6});k.sign(3,-14,.7,3.9,'영상바이오관',.8);k.door(0,8,0,{w:4,canopy:2.4,main:false});back(k,1,10)
;
 k.columns(3,[-20,-8],4.2,0,11.31,1.16,0x969087,false)
 k.box(3,-14,4.18,10.83,13.24,1.38,1.46,0x969087)
 for(const q of [-19,-9])k.box(3,q,1.75,0,.84,8.2,3.42,0x98382f)
 k.box(3,-14,2.29,7.41,10.84,1.21,4.54,0xab4236)
 strip(k,3,-18.57,-9.43,3.73,7.41,'smoke/cw/1.84',.24)
}
designs[62]=k=>{k.mass(k.p,0,4,{all:'clear/cw/2'},{cope:null,roof:0xc6d6d6});for(let i=0;i<4;i++){const W=E(k,1),q=k.rect(1,-W+i*W/2,-W+(i+1)*W/2,0,-23);k.gable(q,1,4,1.9,0xbfd2d3,.1)}k.door(1,0,0,{w:2.6,h:2.3,canopy:0,path:3})}
// 의생명과학대학: 붉은 벽돌 3층에 금속 처마띠가 둘러진 두 동. B동 가운데에 타원 유리탑
const bio=(k,j,s,name)=>{k.mass(k.p,0,10.6,{all:'terra/pair/3.6'},{cope:null});k.mass(k.p,10.6,12.8,{all:'travertine/blank'},{cope:0xb0a99b});k.p.forEach((_,i)=>{const W=E(k,i);if(W>9)piers(k,i,8,.6,.3,10.6,0xb9b1a3)});gate(k,j,s,name,0xb9b1a3,9,4.4)}
designs[64]=k=>{bio(k,1,8,'의생명과학대학 A동');const W=E(k,0);strip(k,0,-W,W,3.6,12.8,'travertine/blank',.6);strip(k,0,-4,1,0,8,'dark/cw/3.6',.7);k.box(1,-14,-8,13.4,26,.14,9,0x2a3d58);back(k,5,-6);back(k,3);k.door(0,-1.5,.7,{w:3,canopy:1.6,main:false})}
designs[65]=k=>{
 bio(k,0,-8,'의생명과학대학 B동');const e=k.edge(11).at(-2,-15);k.drum(e,15,9.6,0,37,{all:'aqua/cw/3.7'},{sides:52,cope:0xc3cccd,turn:-k.edge(11).r});k.drum(e,15.5,10.1,35.4,37.6,'silver/blank',{sides:52,cope:null,turn:-k.edge(11).r});for(let y=8;y<35;y+=3.7)k.drum(e,15.12,9.72,y,y+.35,'silver/blank',{sides:52,cope:null,turn:-k.edge(11).r})
 k.sign(11,-2,.2,6,'의생명과학관',1);k.door(11,0,0,{w:6,h:3.2,canopy:3,known:true,path:7});back(k,3);back(k,6,8);k.box(2,0,-9,13.2,24,.14,8,0x2a3d58)
}
// 의과대학: 1호관은 붉은 벽돌 5층에 흰 띠, 2호관은 살구빛 벽돌에 회색 맨사드 지붕층
designs[66]=k=>{
 const W=E(k,1);k.mass(k.p,0,19.4,{all:'umber/ribbon/3.8',0:'brick/sparse/3.8',4:'brick/sparse/3.8'},{cope:0xdedad0});k.p.forEach((_,j)=>{const V=E(k,j);bands(k,j,-V,V,4.7,17,3.8,.22,0xc9b0a4,.22)});strip(k,1,W-14,W-1,0,17.4,'smoke/cw/3.8',.8);k.box(1,W-14,1.4,17,30,1.1,2.8,0xe3dfd5);for(const s of [W-15,W-.6])k.box(1,s,1.4,0,1.1,17.4,1.4,0xe3dfd5)
 gate(k,1,W-7.5,'의과대학 1호관',0xe3dfd5,11,5);back(k,5,-20);back(k,5,20);back(k,3)
}
designs[67]=k=>{
 k.mass(k.p,0,11.6,{all:'apricot/pair/3.8',9:'smoke/cw/3.8',10:'smoke/cw/3.8'},{cope:0xd8d0c0});const c=k.p.reduce((a,q)=>[a[0]+q[0]/k.p.length,a[1]+q[1]/k.p.length],[0,0]);k.mass(k.p,11.6,15.6,{all:'slate/pair/4'},{cope:0x6d7476,eave:.4,eaveColor:0x6d7476});k.p.forEach((_,j)=>{const W=E(k,j);k.box(j,0,.3,11.3,W*2+.6,.55,.9,0xd8d0c0);k.box(j,0,.1,3.8,W*2,.3,.3,0xd8d0c0)})
 const t=k.rect(4,-26,-12,.6,-14);k.mass(t,0,20,{all:'apricot/pair/3.8'},{cope:null});k.gable(t,1,20,3.4,0x6d7476,.5);k.door(4,2,0,{w:6,h:3.1,canopy:3.2,known:true,path:8});k.sign(4,2,.2,4.4,'의과대학 2호관',.9);k.door(9,0,0,{w:4,canopy:2.4,main:false});back(k,3,8)
}
// 이룸관: 흰 벽 가운데 작은 창이 한 줄로 난 끝벽, 갈색 저층부
designs[68]=k=>{
 const h=49;k.mass(k.p,0,9,{all:'travertine/wide/4.5'},{cope:0xc9c0b2});const a=k.rect(0,-15.5,16,-1,-16),b=k.rect(7,-24,25,-1,-15);for(const q of [a,b]){k.mass(q,9,h,{all:'gray/dorm/3',1:'paint/blank',3:'paint/blank'},{cope:WHITE});for(const j of [1,3])for(let y=10;y<h-2;y+=3)k.box(j,0,.06,y,2,1.6,.14,0x4f5a60,cube,q);for(const j of [0,2]){const W=E(k,j,q);for(let i=0;i<=5;i++)k.box(j,-W+1.3+i*(W*2-2.6)/5,.1,9,2.6,h-8.6,.3,0xd9d9d4,cube,q)}}
 strip(k,8,-4,4,9,h+2,'sky/cw/3',.1);k.sign(0,0,.3,h-3,'강원대학교',2,'#38597c',a);k.door(0,0,0,{w:7,h:3.3,canopy:3.6,known:true,path:9});k.sign(0,0,.2,5,'이룸관',1);back(k,5);back(k,7,10)
}
// 인문대학: 1호관은 연한 분홍 미장 3층 위 흰 판벽 지붕층과 박공창, 3호관은 흰 벽
const human=(k,j,name)=>{
 const h=11.8;k.mass(k.p,0,h,{all:'peach/pair/3.8',0:'peach/sparse/3.8'},{cope:0xe0d5c8});k.mass(k.p,h,15.4,{all:'paint/pair/3.6'},{cope:null,eave:.8,eaveColor:0x565b5e,thick:.35});k.p.forEach((_,i)=>{const W=E(k,i);k.box(i,0,.2,h-.2,W*2+.4,.5,.7,0xe6ddd0);k.box(i,0,.1,3.9,W*2,.35,.35,0xe6ddd0);bands(k,i,-W,W,12.6,15,.6,.06,0xcfcfca,.05);if(W>14)for(let s=-W+8;s<W-4;s+=14){k.pediment(i,s-2,s+2,15.5,1.7,1.6,-.4,0x6a7073)}})
 return h
}
designs[69]=k=>{human(k);gate(k,3,-4,'인문대학 1호관',0xe0d5c8);k.box(3,0,2.2,0,E(k,3)*2-8,.9,.1,0x6b4a3a);back(k,1,-12);back(k,2);
 strip(k,0,-E(k,0),-E(k,0)+4.85,0,15.3,'teal/cw/2.16',.3)
}
designs[70]=k=>{human(k);gate(k,1,0,'인문대학 2호관',0xe0d5c8,8,4);back(k,5,-8)}
designs[71]=k=>{k.mass(k.p,0,15.4,{all:'paint/pair/3.7',1:'paint/sparse/3.7',3:'paint/sparse/3.7'},{cope:WHITE});for(const j of [0,2]){piers(k,j,7,.5,.35,15.4,0xdcdbd5);strip(k,j,-3,3,3.8,15,'sky/cw/3.7',.25)}gate(k,2,0,'인문대학 3호관',0xdcdbd5);back(k,0,10)}
// 자연과학대학: 흰 석재에 짙은 회색 세로 덩어리가 번갈아 붙은 4층
const nature=(k,front,name,no,dark,stone='white')=>{
 k.mass(k.p,0,15.6,{all:stone+'/pair/3.8'},{cope:0xdad9d3});k.p.forEach((_,j)=>{const W=E(k,j);if(W<7)return;for(const f of W>12?dark:[0]){const w=W>12?2.9:4.4;strip(k,j,f*W-w,f*W+w,0,16.2,'slate/pair/3.8',.45)}pipes(k,j,[-W*.5,W*.5],15.6,0xc9cbc9)})
 k.box(front,0,1.8,3.6,11,.6,3.6,DARK);k.columns(front,[-4.8,4.8],3.2,0,3.6,.4,DARK,false);k.sign(front,0,3.65,3.62,name,.55,'#fff');k.door(front,0,.1,{w:5.4,h:3,canopy:0,known:true,path:7});k.sign(front,E(k,front)-3,.55,14.4,no,1.1,'#fff')
}
designs[72]=k=>{nature(k,3,'자연과학대학 1호관','203',[-.9,-.32,.62],'ltile');back(k,1,12)}
designs[73]=k=>{nature(k,3,'자연과학대학 2호관','204',[-.93,.38,.68,.93],'ltile');back(k,1,-10);back(k,0)}
designs[74]=k=>{nature(k,0,'자연과학대학 3호관','205',[-.86,.86],'peach');back(k,2)}
designs[75]=k=>{nature(k,3,'자연과학대학 4호관','206',[-.6,.6],'brick');back(k,1);
 k.box(0,4,.16,1.61,.76,.61,.16,0x9c2a2a)
 k.fins(0,-3.8,-1.14,15,.55,2.36,.035,.08,.28,0x494d4e)
}
designs[76]=k=>{nature(k,5,'자연과학대학 5호관','207',[.7],'terra');back(k,2)}
designs[77]=k=>{
// 북쪽 길에서 보이는 반원 단면 금속 외피. 가운데는 창 높이만큼 비움
 const w=E(k,5),l=E(k,0),metal=0x444950
 k.mass(k.p,0,8.46,{all:'paint/ribbon/4.2',5:'smoke/cw/4.2',0:[[4.2,'paint/ribbon/4.2'],[8.46,'smoke/cw/4.2']]},{cope:WHITE})
 const arc=(a,b)=>Array.from({length:15},(_,i)=>{const t=a+(b-a)*i/14;return [3.29*Math.cos(t)-.72,6.38+3.29*Math.sin(t)]})
 const top=arc(.29,Math.PI/2),bot=arc(-Math.PI/2,-.29)
 for(const points of [top,bot])k.profile(5,-w,w+1.9,[...points,[-1,points.at(-1)[1]],[-1,points[0][1]]],metal)
 for(let s=-w;s<w+1.6;s+=.88)for(const points of [top,bot])k.profile(5,s,s+.04,[...points,...points.slice().reverse().map(([x,y])=>[x+.038,y])],0x62666c)
 for(const x of [-w,-w*.26,w-1.7])k.box(5,x+.38,1.09,5.41,.77,1.96,2.88,metal)
 k.fins(5,-w,w,18,5.36,2,.086,.13,.28,0x8b8e8e)
 k.box(0,0,1.04,4,2*l,.48,2.56,WHITE)
 k.box(0,0,1,8.32,2*l+.4,.32,2.78,0x495e59)
 for(let x=-l+1.7;x<l-1;x+=1.3){
 for(const a of [-1,1])k.brace(0,x-.65,5+a*.46,x+.65,5-a*.46,2.23,.13,WHITE)
 }
 k.box(0,0,2.24,5.45,2*l,.13,.18,WHITE)
 k.columns(0,[-16,-8,0,8,16],2,4.4,4,.19,WHITE,false)
 k.box(1,0,1.8,3.8,10,.4,3.6,WHITE)
 k.door(1,0,0,{w:5.6,h:3,canopy:0,path:7});back(k,0,8);k.sign(1,0,3.65,4,'제1기숙식당',.6,'#53423c')
}
// 제2도서관(집현관): 흰 석재, 동쪽은 층마다 물러나는 둥근 덩어리와 옥상 원형 회랑
designs[78]=k=>{
 k.mass(k.p,0,13,{all:'white/pair/4',0:'white/wide/4',4:'white/wide/4'},{cope:WHITE});const c=k.edge(9).at(0,-14);k.drum(c,15,15,0,17.4,{all:'white/wide/4.2'},{sides:56,cope:WHITE});k.drum(c,11,11,17.4,21.4,{all:'smoke/cwband/4'},{sides:48,cope:null});const R=14.4;for(let i=0;i<22;i++){const a=i/22*Math.PI*2;part(c[0]+Math.cos(a)*R,k.y0+17.4,c[1]+Math.sin(a)*R,.7,4.2,.7,WHITE,-a)}
 for(let i=0;i<44;i++){const a=i/44*Math.PI*2,b=(i+1)/44*Math.PI*2;beam([c[0]+Math.cos(a)*R,k.y0+22,c[1]+Math.sin(a)*R],[c[0]+Math.cos(b)*R,k.y0+22,c[1]+Math.sin(b)*R],1.3,0xe8e7e2,1.4)}
 for(let i=0;i<5;i++){const a=-.5+i*.17;part(c[0]+Math.cos(a)*15.1,k.y0+5,c[1]+Math.sin(a)*15.1,.3,10.6,1.5,0x6fa9ae,-a)}k.mass(k.rect(4,-9,3,-4,-14),13,24,{all:'white/slit/4'},{cope:WHITE});strip(k,4,-12,-7,1,12.4,'aqua/cw/3.8',.2)
 k.box(19,2,5,4.6,10,1,10,WHITE);k.columns(19,[-1.8,5.8],9,0,4.6,1,WHITE,false);k.door(19,2,0,{w:6,h:3.2,canopy:0,known:true,path:11});k.sign(19,2,10.05,4.75,'집현관',.7,'#454b4f');k.door(4,4,0,{w:4,canopy:2.4,main:false});back(k,0,8)
}
// 중앙도서관: 밝은 회색 석재. 서쪽은 넓은 계단과 2층 높이 둥근 기둥, 동쪽은 모서리를 파낸 기둥 현관
designs[79]=k=>{
 const h=18.4,G=0xcfd1cf;k.mass(k.p,0,h,{all:'gray/sparse/4.4',13:'gray/slit/4.4',7:'gray/slit/4.4',10:'gray/punch/4.4'},{cope:G});const f=k.rect(3,-19,19,3.4,-6);k.mass(f,h-5,h,{all:'gray/blank',0:'gray/punch/4.4'},{cope:G,soffit:0xb9bbb8});k.mass(k.rect(3,-18,18,.5,-.4),0,h-5,{all:'smoke/cw/4.4'},{cope:null})
 k.columns(0,[-17.4,-11.6,-5.8,5.8,11.6,17.4],-1.4,0,h-5,1.5,0xc4c6c3,true,f);k.box(3,0,1.7,4.1,14,1.3,3.6,DARK);k.sign(3,0,3.55,4.35,'중앙도서관',.85,'#fff');k.box(3,0,3.6,h-5.3,38.4,.8,.6,G)
 k.deck(k.rect(3,-15,15,10,0),1.2,0xb8b5ac);k.stairs(3,-15,15,10,8,0xb8b5ac,.42);k.door(3,0,.6,{w:9,h:3.2,y:1.2,canopy:0,known:true,path:0})
 k.mass(k.rect(10,-16,16,3.6,0),h-5.4,h,{all:'gray/blank',0:'gray/punch/5'},{cope:G,soffit:0xb9bbb8});k.columns(10,[-14.8,-8.9,-3,3,8.9,14.8],2.6,0,h-5.4,1.1,0xd3d5d2);strip(k,10,-14,14,0,h-5.4,'smoke/cw/4.4',.2);k.door(10,0,.3,{w:8,h:3.2,canopy:0,main:false,path:7})
 for(const j of [13,7]){const W=E(k,j);for(let s=-W+6;s<W-3;s+=7.6)for(const a of [-.7,.7])k.box(j,s+a,.05,2,.75,13.6,.16,0x3c4448)}k.box(13,W0(k,13)-6,2,3.1,8,.3,4,0x4f9c8c)
}
const W0=(k,j)=>E(k,j)
designs[80]=k=>{k.mass(k.p,0,11.6,{all:'mint/bays/3.7'},{cope:WHITE});strip(k,7,-3,3,0,11.4,'sky/cw/3.7',.2);k.door(7,0,.2,{w:4,canopy:2.4,path:5});k.sign(7,0,.4,4,'창강제지연구소',.6);back(k,2)}
// 천지관: 회백색 타일 3층, 짙은 창 띠와 동쪽 회색 상자
designs[81]=k=>{
 k.mass(k.p,0,12,{all:'wtile/wide/3.9',6:'wtile/ribbon/3.9',7:'wtile/ribbon/3.9'},{cope:0xd3d1c8});for(const j of [6,7,2,5]){const W=E(k,j);bands(k,j,-W,W,4,12,3.9,.4,0xc9c7be,.55);piers(k,j,8,.5,.4,12,0xcfcdc4)}k.mass(k.rect(7,9,17,3,-6),0,14.6,{all:'conc/blank',0:'conc/slit/3.8'},{cope:0xa9a9a4})
 k.box(7,-4,2,3.6,12,.4,4,0x5a5f61);k.columns(7,[-9,1],3.4,0,3.6,.3,0x5a5f61);k.door(7,-4,0,{w:6,h:3,canopy:0,known:true,path:7});k.sign(7,-4,4.05,3.4,'천지관',.6,'#fff');k.door(6,10,0,{w:5,canopy:2.6,main:false});back(k,2,6)
}
designs[82]=k=>{k.mass(k.p,0,18.8,{all:'cream/ribbon/3.7',0:'cream/sparse/3.7',2:'cream/sparse/3.7'},{cope:0xd9d1bf});for(const j of [1,3])piers(k,j,5.6,.5,.35,18.8,0xd9d1bf);gate(k,1,0,'첨단건설기술연구소',0xd9d1bf,8,4);back(k,3,8);
 for(let j of [1,3])for(let s of [-5,0,5]){
  strip(k,j,s-1.93,s+1.93,12.07,14.96,'teal/cw/2.87',.13)
  for(let i=0;i<10;i++){
   const pos=t=>[s+2.01*Math.cos(t*Math.PI/10),14.73+1.21*Math.sin(t*Math.PI/10)]
   k.brace(j,...pos(i),...pos(i+1),.45,.21,0x517872)
  }
 }
}
designs[83]=k=>{
 const L=E(k,1),a=k.edge(1),b=k.edge(3)
 // 두 동 사이에서 반대편까지 통과하는 길
 const near=[k.p[0],k.p[1],a.at(-L+3.1),b.at(E(k,3)-2.2),...k.p.slice(4)]
 const far=[a.at(-L+11),k.p[2],k.p[3],b.at(E(k,3)-10)]
 k.open([a.at(-L+3,1),a.at(-L+11.2,1),b.at(E(k,3)-10.2,1),b.at(E(k,3)-2,1)])
 k.mass(near,0,4.3,'orange/blank',{cope:null})
 k.mass(far,0,4.3,'silver/shop/4.3',{cope:null})
 k.mass(k.p,4.3,16.2,{all:'orange/bays/3.95',1:[[8.2,'orange/wide/3.9'],[16.2,'orange/pair/4']],2:'orange/sparse/3.9'},{cope:0xbac2c5,soffit:0x999994})
 k.mass(k.rect(1,-L,-L+3.6,1.4,-1.6),0,16.7,'azure/cw/2.08',{cope:0x9ea6a9})
 k.box(1,-L+8,.55,7.61,13.2,.86,1.3,0xbac1c2)
 k.columns(1,[-L+4.1,-L+14.2],.6,0,7.8,.81,0xbac1c2,false)
 strip(k,1,-L+3.6,-L+12,4.44,7.5,'smoke/cw/1.51',.14)
 strip(k,1,-2.6,4.4,4.32,12.24,'azure/cw/1.98',.2)
 k.box(1,1,2,3.84,10,.36,4,0x909a9d)
 for(const s of [-13,-10,-7,-4,6,9,12,15])for(const y of [8.42,12.33])k.louvers(1,s-.95,s+.95,y,.71,.14,.13,0x593d33)
 k.door(1,1,.13,{w:5,h:3.2,canopy:0,path:7,known:true})
 k.sign(1,1,4.04,4.03,'친환경농업연구센터',.51,'#e3ece2',k.p,6.5)
 back(k,3,-8)
;
 k.fins(1,-L+3.25,-L+10.9,16,4.16,.1,.11,12,-6,0x9b9c99)
 k.box(1,-L+10.8,-4,.03,.29,.86,8,0xb6b5b2)
}
designs[84]=k=>{k.mass(k.p,0,4,{all:'dark/shop/4',3:'dark/blank'},{cope:0x3b4043});k.box(1,0,1.2,3,E(k,1)*2+.6,.18,2.4,0x9a6a44);for(let i=0;i<3;i++)k.box(1,-5+i*5,2.3,0,.1,3,.1,0x3b4043,pole);k.door(1,0,0,{w:2.6,canopy:0,known:true,path:4});k.sign(1,0,.15,3.25,'Cafe Mountain',.45)}
// 태백관: 벽돌 띠와 흰 벽 4층
designs[85]=k=>{
const L=E(k,6),left=k.edge(6).at(-L+.12,.28),right=k.edge(6).at(L-1.67,.95)
 k.mass(k.p,0,16.6,{all:'paint/wide/4.1',2:'paint/pair/4.1',6:'smoke/cw/1.95'},{cope:WHITE})
 for(const y of [0,4.12,8.24,12.36,16.48]){
  k.drum(left,3.12,3.12,y,y+3.79,'wtile/blank',{sides:36,cope:null})
  k.drum(left,3.14,3.14,y+3.79,y+4.12,'slate/blank',{sides:36,cope:null})
 }
 k.drum(right,3.1,3.1,0,18.6,'teal/cw/1.7',{sides:36,cope:0x596269})
 k.drum(right,3.15,3.15,18.6,19.74,'darkmetal/blank',{sides:36,cope:null})
 k.box(6,L-4.53,1.44,0,1.26,19.4,3.13,0x515966)
 for(const y of [10.45,14.24,17.82]){
  k.box(6,-1.32,1.39,y,14.8,1.33,3.08,0xdddfe1)
  k.box(6,-1.32,2.97,y+.17,14.8,.26,.16,0x555e68)
 }
 for(const x of [-6,-1,3.1])k.box(6,x,1.13,10.58,.47,7.52,.47,0xbfc6c9)
 for(const [i,t] of [...'태백관'].entries())k.sign(6,-L+.12,3.48,19.45-i*1.23,t,.89,'#423e41')
 k.sign(6,-1.3,3.07,14.9,'산학협력단',.85,'#303e50',k.p,6.51)
 k.box(6,0,1.43,0,4.9,3.42,3.02,0xaaa9a8)
 k.door(6,0,2.97,{w:2.91,h:2.55,canopy:0,known:true,path:6})
 k.box(6,0,3.06,2.69,3.22,.68,.2,0x213361);k.sign(6,0,3.19,3.03,'신한은행',.54,'#ebeceb',k.p,2.9)
 back(k,1,8)
}
designs[87]=k=>{k.mass(k.p,0,11.6,{all:'wtile/wide/3.7',5:'wtile/slit/3.7'},{cope:0xd5d6d2});for(const j of [1,7,3])bands(k,j,-E(k,j),E(k,j),3.8,11,3.7,.3,0xc3c5c1,.45);gate(k,1,0,'평생교육원',0xd5d6d2);back(k,7,6)}
// 평생교육원(미래융합): 회색 벽돌 상자 3층, 모서리가 비스듬히 파인 유리 현관
designs[88]=k=>{k.mass(k.p,0,12.6,{all:'gray/sparse/4',1:'gray/pair/4',0:'gray/wide/4'},{cope:0xbfc2c2});const W=E(k,0);strip(k,0,-W+1,2,.2,8,'smoke/cw/4',.2);k.box(0,-W/2+1,1.6,8,W+2,.6,3.4,0xd3d5d4);strip(k,1,W,W+4,3,11,'smoke/cw/4',.12);k.door(0,-4,.2,{w:6,h:3.2,canopy:0,known:true,path:9});k.sign(0,3,.15,10.6,'평생교육원',1.1,'#3f4a50');back(k,3,8);k.mass(k.rect(1,-8,0,-5,-14),12.6,16,'gray/blank')}
designs[89]=k=>{k.mass(k.p,0,12.2,{all:'russet/bays/4',3:'granite/blank'},{cope:0xdcd5c7});bands(k,7,-E(k,7),E(k,7),4.2,12,4,.25,0xdcd5c7);k.porch(3,0,0,{w:8,d:3.6,h:3.6,color:0xdcd5c7,text:'학군단'});k.door(3,0,0,{w:4.4,h:2.9,canopy:0,known:true,path:7});back(k,7,8);k.box(3,-7,7,0,.14,9,.14,0xc9cccc,pole)}
designs[90]=k=>{
 const L=E(k,3)
 k.mass(k.pull(3,3.21),0,16.4,{all:'wtile/ribbon/4',2:'ltile/slit/4',3:'silver/ribbon/4'},{cope:WHITE})
 k.open(k.rect(3,-L,L,1,-3.1))
 for(const y of [4,8,12,16]){
  k.box(3,0,-1.49,y-.22,L*2,.54,3.57,0xdadddf)
  if(y<16){
   k.fins(3,-L,L,12,y,.99,.046,.06,.14,0xabb2b5)
   for(let t=1;t<5;t++)k.box(3,0,.15,y+.2*t,L*2,.035,.05,0x9b9f9e)
   k.box(3,0,.16,y+1,2*L,.063,.09,0x90999b)
  }
 }
 for(const s of [-L+.4,L-.4])k.box(3,s,-1.45,3.83,.84,12.64,3.64,0xe6e8e9)
 k.columns(3,[-L+1,L-1],-1.22,0,4,.61,0xb5b9ba)
 for(const s of [-10,-6,-2,2,6,10])strip(k,2,s-1.33,s+1.33,3.9,16.13,'azure/cw/2.04',.19)
 for(const [i,t] of [...'한빛관'].entries()){
  k.box(2,12,.21,12.9-i*1.87,1.54,1.51,.48,0x284779)
  k.sign(2,12,.5,13.67-i*1.87,t,1.35)
 }
 k.door(3,0,-3.18,{w:5,canopy:0,known:true,path:7})
 back(k,2,-7)
}
designs[91]=k=>{
 k.mass(k.p,0,9.8,{all:'silver/sparse/4.8',10:'brick/bays/4.8',11:'redpanel/punch/4.8',12:'redpanel/punch/4.8',0:'redpanel/punch/4.8'},{cope:0x858487})
 k.drum(k.edge(11).at(-1,-1),4.23,4.23,0,10.32,'redpanel/punch/4.84',{sides:28,cope:0x7b554e})
 k.mass(k.rect(10,-13,10,2.94,-.3),7.55,10.04,'ltile/blank',{soffit:0x989796})
 k.columns(10,[-12,-7,-2,3,8],2.51,0,7.86,.72,0xcdd0d2)
 for(let s of [-9.5,-4.5,.5])for(let i=0;i<12;i++){
  const pos=t=>[s+2.5*Math.cos(t*Math.PI/12),5.58+2.06*Math.sin(t*Math.PI/12)]
  k.brace(10,...pos(i),...pos(i+1),2.55,.53,0xd6d8d8)
 }
 k.sign(10,6,3,8.74,'한울관',1.01,'#9c594d')
 k.door(10,5.5,0,{w:4,h:3,canopy:0,path:6,known:true});back(k,1,-6)
}
designs[92]=k=>{k.mass(k.p,0,15.4,{all:'wtile/strip/3.7',9:'ochreBrick/strip/3.7',6:'ltile/slit/3.7'},{cope:0xcfc6b8});strip(k,9,14,20,0,15.4,'smoke/cw/3.7',.25);for(const j of [4,5,9,7])bands(k,j,-E(k,j),E(k,j),3.8,14,3.7,.25,0xcfc6b8,.3);k.door(9,17,.25,{w:5,h:3,canopy:3,path:6});k.sign(9,2,.15,13.8,'혁신제약연구동',.9);back(k,4,6);
 for(const j of [4,9]){
  const L=E(k,j)
  for(let s=-L+1.38;s<L-1;s+=3.12)if(j!==9||s<13||s>20.3)k.box(j,s,.4,4.32,1.14,11.08,.91,0xbf9368)
  k.box(j,0,.37,4.08,L*2,.55,1.46,0xd5d4cd)
 }
 strip(k,9,-10,13,0,4.06,'mint/slit/4.06',.31)
}
designs[93]=k=>{
const base=k.pull(0,4.36)
 k.mass(base,0,5.92,'cocoa/wide/5.9',{cope:null})
 k.mass(k.p,5.92,11.31,'gray/pair/5.2',{cope:0x74777a,soffit:0x858583})
 k.open(k.rect(0,-E(k,0),E(k,0),.15,-4.21))
 k.columns(0,[-4.2],-1.81,0,5.95,.53,0xe2e2de)
 k.sign(0,-5.7,.18,10.38,'401',1.02,'#a36051')
 k.sign(0,0,-4.1,3.16,'환경연구소',.72,'#dfd6c7',k.p,5.26)
 k.door(0,0,-4.31,{w:4,canopy:0,known:true,path:6});back(k,3)
}
// 이름 없는 건물: 크기와 위성사진 지붕색에 맞춘 재료
const plain=[[94,'granite/ribbon/4',8.4,1],[95,'paint/dorm/3.5',10.8,1],[97,'paint/wide/3.8',8,5],[100,'paint/sparse/4.2',4.6,1],[105,'brick/sparse/4',4.4,3],[106,'paint/pair/4',4.6,1],[108,'darkmetal/pair/3.8',3.92,1],[109,'metal/sparse/4',4.6,0],[111,'granite/pair/3.8',8,1],[113,'terra/sparse/4',4.6,0],[117,'terra/pair/3.8',8,7]]
for(const [i,text,h,j] of plain)designs[i]=k=>{k.mass(k.p,0,h,{all:text},{cope:h>5?0xd3d0c6:null,...(h<5?{eave:.5,eaveColor:0x9a9d9b}:{})});if(h>5)bands(k,j,-E(k,j),E(k,j),3.9,h-1,3.9,.25,0xd3d0c6,.35);k.door(j,0,0,{w:3.4,canopy:2,path:4})}
designs[96]=k=>{k.mass(k.p,0,4,{all:'conc/sparse/4'},{cope:0xc2c0b7});k.door(2,0,0,{w:3,canopy:1.4,path:3})}
designs[99]=k=>{
 const H=8.54
 k.mass(k.p,0,H,{all:'brick/blank'},{cope:WHITE})
 for(let j=0;j<4;j++){
 const w=E(k,j)
 for(const y of [2.56,6.61]){
 strip(k,j,-w+.33,w-.33,y,y+.99,'smoke/cw/1',.11)
 for(const b of [y-.16,y+.96])k.box(j,0,.15,b,w*2,.17,.36,WHITE)
 k.fins(j,-w+.3,w-.3,Math.round(2*w/1.4),y,1,.09,.18,.22,WHITE)}
 k.fins(j,-w+.19,w-.19,j%2?3:6,0,H,.47,.49,.31,WHITE)
 k.box(j,0,.36,H-.68,2*w+1,.72,1.15,0xd5d5cb)
 }
 k.door(1,3.5,.08,{w:3,h:2.45,canopy:1.28,path:5})
 for(const s of [-15,-13.7]){
 k.box(2,s,.62,.13,1.13,1.52,.8,WHITE)
 k.louvers(2,s-.5,s+.5,.31,1.19,.1,.97,0x7f8589)}
}
designs[98]=k=>{k.mass(k.p,0,3.8,{all:'terra/pair/3.8'},{cope:null});k.gable(k.p,1,3.8,1.4,0x7d8486);k.door(1,0,0,{w:2.4,canopy:1,path:3})}
designs[101]=k=>{k.columns(1,[0],-.5,0,2.8,.24,0x7a5a42);k.columns(5,[0],-.5,0,2.8,.24,0x7a5a42);k.columns(3,[0],-.5,0,2.8,.24,0x7a5a42);k.columns(8,[0],-.5,0,2.8,.24,0x7a5a42);k.open(k.p);k.hip(k.p,2.8,1.7,0x5a6063,0,.8)}
designs[114]=k=>{k.mass(k.p,0,4.6,{all:'clear/cw/2.3'},{cope:null});k.hip(k.p,4.6,2.4,0xbcd0d2,.1,.2);k.door(1,0,0,{w:2.4,canopy:0,path:3})}
for(const [i,j,text] of [[102,1,'paint/low/3.4'],[103,1,'brick/sparse/3.4'],[104,1,'paint/sparse/3.4'],[107,2,'paint/sparse/3.4'],[110,1,'darkmetal/pair/3.4'],[112,3,'terra/sparse/3.4'],[115,0,'cocoa/pair/3.8'],[116,0,'metal/sparse/3.8'],[118,2,'smoke/cw/3.6'],[119,0,'smoke/cw/3.6'],[120,0,'clear/cw/2.2']])designs[i]=k=>{k.mass(k.p,0,3.6,{all:text},{cope:null,eave:.45,eaveColor:0x9a9d9b});k.door(j,0,0,{w:2.2,canopy:0,path:2})}
}
