// 충남대학교 대덕캠퍼스. 카카오 로드뷰(2026년 9월)를 정면·옆면·대각선에서 보고 적었다.
// 나무나 언덕에 가린 뒷면, 이름 없는 84번 이후 농장·부속 건물은 위성 윤곽과 옆 건물 재료로 추정했다.
{
land.forecourts.push([69,7,11,45,60],[78,6,9,19,68],[79,0,9,21,35],[69,0,8,19,42],[70,3,6,16,24],[86,1,10,15,23],[87,0,9,12,24])
const {E,holes,strip,bands,piers,pipes,stilts,gate,back,loggia,std,shrink,glasshouse,shed,put}=kit
const WHITE=0xe8e7e2,GRAN=0xcbc8c0,CONC=0xbdbab1,CREAM=0xe2dcc9,DARK=0x4a5054,LINT=0xdedbd2,PINK=0xd8cbc3,RED='#a8323a',NAVY='#24467e'
// 필로티 위로 보간된 산비탈을 정리하고 출입구에서 후면 주차장으로 이어지는 구간을 완만하게 잇는다.
// 경사지에서 현관 계단 끝과 보행로가 끊긴 동의 기초 및 앞마당만 정지한다.
land.forecourts.push([15,3,7,14,35],[55,2,6,14,31],[10,5,7,14,45],[33,7,6,13,58],[46,1,7,15,32],[72,1,8,14,42])
land.forecourts.push([56,11,6,16,42],[61,12,7,20,64],[73,3,9,21,49],[36,11,16,25],[18,6,7,20,38],[136,0,4,13,24],[2,12,8,24,26],[53,4,8,30,46])
land.hedge=.6;land.sign='#24467e';land.avenue=9
land.rise={33:[2.2,'grass'],34:[2.4,'grass'],10:[1.8,'grass'],46:[2.4,'grass'],73:[1.8,'stone'],68:[.8,'boulder'],63:[1.6,'grass'],62:[1.6,'grass'],23:[1.4,'grass'],15:[1.2,'concrete']}
land.dirt={0:1,136:1,74:0x5f8a72,50:0xc79f7c};for(const i of [53,56,59,62,65,68,71])land.dirt[i]=0xc79f7c
land.court={19:[0x9a8f8c,0x8f8784]};for(const i of [49,51,52,54,55,57,58,60,61,63,64,66,67,69,70])land.court[i]=[0xc48e69,0xc79f7c]
{const f=stadium(75,76,{lanes:8,pad:0});land.extra.push(()=>{const at=(a,b)=>[(f.cu+a)*f.c+(f.cv+b)*f.s,-(f.cu+a)*f.s+(f.cv+b)*f.c];for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])lightTower(...at(a*(f.tall?f.W+1:f.H*.6),b*(f.tall?f.H*.6:f.W+1)))})}
const redbrick=(k,h,o={})=>std(k,h,'brick',{cope:0x9a7468,face:'wide',...o})
const mark=(k,j,s,y,t,c=RED,size=1.6)=>k.sign(j,s,.16,y,t,size,c)
// 현장 사진에서 읽힌 표기는 돌출 문자와 바탕을 나눠 배치한다.
function wallLetters(k,j,s,o,y,w,h,t,color,params={}){
 const e=k.edge(j),g=gateFrame(...e.at(0,0),e.r)
 g.label(s,o*e.sign,k.y0-g.y0+y,w,h,t,{mode:'channel',flip:e.sign<0,color,depth:.082,weight:800,track:.045,...params})
}

// 서문(2026.9 로드뷰): 길 양쪽에 큰 돌문과 작은 돌문이 하나씩, 납작하게 벌어진 지붕돌 아래 거친 돌벽을 끼웠다. 왼쪽 앞에 흰 CNU 글자
land.extra.push(()=>{
 const g=gateFrame(-530,-112.9,-1.937),S=masonry('ashlar',0xcfccc6),R=masonry('rough',0xaeb1ae)
 g.apron({u:[-22,20],v:[-10,16],roads:[[-9.4,8]],side:'#a5574a',tile:[.4,.2],draw:p=>{for(const a of [-5.8,-2.4])p.line([a,-10],[a,6],'#f1efe8',.14,[3,4]);p.line([1.4,-10],[1.4,7],'#e2b02c',.16);p.line([-9,7.4],[1,7.4],'#f1efe8',.3);p.zebra(-9.2,7.8,9,13)}})
 const post=(u,v,w,h,L)=>{ // 길과 나란히 선 문틀 하나
  for(const s of [-1,1])g.slab(u,v+s*(L/2-.28),0,w,h-.9,.56,S)
  g.slab(u,v,0,w*.55,h-1.5,L-1.1,R)
  g.shape([[-L/2-.15,0],[L/2+.15,0],[L/2+.5,.62],[L/2+.5,.9],[-L/2-.5,.9],[-L/2-.5,.62]],{u,v,y:h-.9,depth:w+.7,skin:S,dr:Math.PI/2})
 }
 for(const [s,o] of [[-1,-.9],[1,.2]]){
  post(s*10.9+o,0,1.5,6.3,3.2);post(s*15.4+o,-.8,1.3,5,2.8)
  g.slab(s*13.2+o,-.9,4,3.4,.5,.8,S)
  g.bollards(s*12+o,s*14.6+o,3,3)
 }
 for(let i=0;i<9;i++)g.put(1.4,-8+i*1.6,0,.1,.8,.1,0x3a3d40,pole)
 // 흰 입체 글자와 받침
 {const q=level(...g.at(-26,1.5))-g.y0;g.slab(-26,1.5,q,10,.45,1.2,S);g.label(-26,1.5,q+1.75,8.8,2.5,'CNU',{mode:'channel',font:'sans',color:'#f4f5f4',mainPx:300,weight:900,depth:.45})}
 for(let i=0;i<7;i++)shrub(...g.at(-31+i*1.6,-3),2.4,2.4)
 // 가로형 신호등
 g.put(-16.5,8,0,.28,6.6,.28,0x8b9195,pole);g.bar([-16.5,8,6.3],[2,8,6.4],.16,0x8b9195);for(const u of [-6,-3,0]){g.put(u,8,5.9,1.8,.42,.3,0x23282b)}
 g.register('충남대학교 서문',6.3,26)
})
// 충남대학교 정문. 로드뷰 두 지점(2025.9)의 각도로 위치·크기를 쟀다: 높이 16.4m 오각 아치 세 겹이 거의 붙어 서고 양옆으로 버팀 다리가 내려온다.
land.gateZones.push([-142.9,680,24],[-530,-113,19])
land.extra.push(()=>{
 const g=gateFrame(-142.9,680.5,-.115),S=masonry('ashlar',0xddcdbb),W=masonry('ashlar',0xd6cfc4)
 g.apron({u:[-30,24],v:[-13,20],roads:[[-10.6,10.6]],side:'#bdb9b1',draw:p=>{p.line([-.12,-13],[-.12,7],'#e2b02c');p.line([.12,-13],[.12,7],'#e2b02c');for(const a of [-5.3,5.3])p.line([a,-13],[a,6],'#f1efe8',.14,[3,4]);p.fill(-10.6,10.6,13,17,'#a4433c');p.zebra(-10.4,10.4,8.2,12.2)}})
 for(const v of [-3.15,0,3.15]){
  g.shape([[-6.5,-.6],[-6.5,9],[0,16.4],[6.5,9],[6.5,-.6],[4.95,-.6],[4.95,8.4],[0,14.05],[-4.95,8.4],[-4.95,-.6]],{v,depth:1.95,skin:S})
  for(const s of [-1,1])g.shape([[s*6.5,8.7],[s*11.6,3.6],[s*11.6,-.6],[s*10.2,-.6],[s*10.2,3.05],[s*6.5,6.65]],{v,depth:1.95,skin:S})
 }
 // 기둥 안쪽 면의 작은 격자 명판
 for(const s of [-1,1])g.put(s*4.93,2.2,3.2,.05,1.1,.7,0x9a8f82)
 // 아치 안쪽 파란 현수막
 g.label(0,-4.6,7.15,9.7,2.3,'충남대학교',{mode:'plaque',sub:'CHUNGNAM NATIONAL UNIVERSITY',bg:'#2a6db3',color:'#ffffff',subColor:'#dcecff',mainPx:140,subPx:44})
 // 왼쪽 전광판과 흰 교명벽, 오른쪽 낮은 유리 수위실
 for(const u of [-19.4,-15.2])g.put(u,1,0,.3,4,.3,0x6f757a);g.put(-17.3,1,3.9,6.4,3.4,.45,0x2a3036)
 g.label(-17.3,1.3,5.6,6,3,'충남대학교',{mode:'led',sub:'CHUNGNAM NATIONAL UNIVERSITY',bg:'#17508f',color:'#ffffff',subColor:'#bfe0ff',mainPx:110,subPx:36})
 g.slab(-19,-3,0,9.5,2.3,.7,W);g.label(-19,-2.6,1.3,6.6,1.2,'충남대학교',{mode:'carved',font:'serif',color:'#2a2f34',mainPx:120})
 g.put(16.8,-2.5,0,6.4,3.1,4,0x5f7a83,glassBox);g.put(16.8,-2.5,3.1,8.6,.4,6,0xc9c5bc);g.slab(20.4,-2.5,0,.8,3.1,4.2,W)
 for(const [u,v] of [[-14.6,5.2],[-18.4,5.6],[14.8,5],[18.2,5.4]])g.parasol(u,v)
 // 노란 안전 난간과 돌말뚝
 for(let i=0;i<4;i++){const u=-15.6+i*1.5;g.put(u,-1.5,0,.08,1,.08,0xe0ac20,pole);g.put(u+.7,-1.5,.9,1.4,.09,.07,0xe0ac20);g.put(u+.7,-1.5,.45,1.4,.07,.06,0xe0ac20)}
 g.bollards(12.6,20,7,5);g.bollards(-20,-12.6,7,5)
 g.busStop(-27.5,4.6,'충남대 정문',0x24467e)
 // 남쪽 횡단보도는 보행 경계 밖이므로 캠퍼스 안쪽에서 정문을 바라본다.
 g.register('충남대학교 정문',16.4,-21)
})
// 대학로 보행광장. 원본지도 480614999의 면을 보행 가능 경계와 포장에 함께 쓴다.
const gatePlaza=[[-132.9,689],[-131.7,693.5],[-126.7,702.9],[-126.2,703.8],[-118.8,713.9],[-81.8,736.1],[-80.6,734.2],[-79.1,731.9],[-101.1,695.1],[-113.6,693.5],[-124.7,692],[-130.4,689.8]]
land.paved.push((x,z)=>x>=-133&&z>=689&&inside(gatePlaza,x,z))
land.extra.push(()=>{
 const c=surface(256,256)
 c.fillStyle='#c3bfba';c.fillRect(0,0,256,256)
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
  c.fillStyle=(i+j)%5===0?'#bdb9b4':(i+j)%3===0?'#d2ceca':'#cecac5'
  c.fillRect(i*32,j*32,31,31)
 }
 const map=texture(c)
 map.wrapS=map.wrapT=T.RepeatWrapping
 const floor=drape(gatePlaza,.112,1.5,new T.MeshStandardMaterial({map,roughness:.96,side:T.DoubleSide}),(x,z)=>[(x*.858+z*.513)/5,(-x*.513+z*.858)/5])
 model.add(floor)
})
// 0 CNU 파빌리온: 얇은 처마와 화강석 기둥의 유리 단층
// 파빌리온 중앙은 광장으로 이어지는 외부 통로다. 지붕 아래 양쪽 유리실과 기둥은 남긴다.
designs[0]=k=>{
 const [,b,c,d,e,f,g,h,i,j]=k.p
 const north=[[-118.45,668.4],[-111.9,669.2],e,f,g,h,i,j]
 const south=[[-118.92,673.2],b,c,d,[-112.52,674]]
 k.mass(north,0,4,{all:'smoke/shop/4',5:'travertine/blank'},{cope:null,autoRoof:false})
 k.mass(south,0,4,{all:'smoke/shop/4',2:'travertine/blank'},{cope:null,autoRoof:false})
 k.mass(k.p,4,4.7,'conc/blank',{eave:1.3,eaveColor:0xb9b1a6,thick:.7,cope:null,soffit:0xd2cbbf})
 k.open([[-121,668.18],[-110,669.39],[-110,674.3],[-121,673.01]])
 k.columns(1,[-7,-2,3,8],1,0,4,.57,0xc6bbab,true)
 k.door(1,4,0,{w:3.6,h:2.8,canopy:0,known:true,path:8})
 k.door(9,-.8,0,{w:3,h:2.8,canopy:0,path:5})
 const face=k.edge(9),title=gateFrame(...face.at(0,0),face.r)
 title.label(-3,1.35,k.y0+4.37-title.y0,6.85,.55,'CNU PAVILION',{mode:'channel',weight:700,depth:.06,color:'#ecebe8'})
}
// 1 생명시스템과학대학: 주황 벽돌과 붉은 벽돌이 맞물린 4층, 크림색 낮은 현관
designs[1]=k=>{std(k,15.4,'orange',{face:'pair',step:3.8,short:11,end:'sparse',cope:0xb58a78,band:0xcfa793,more:{15:'brick/pair/3.8',25:'brick/pair/3.8',27:'brick/pair/3.8'}});k.mass(k.rect(24,-5.4,5.4,5,0),0,4.4,{all:'cream/shop/4.4'},{cope:0xe2dcc9});k.door(24,0,5,{w:4.4,h:2.9,canopy:2,known:true,path:7});mark(k,24,0,13.4,'N11',NAVY);strip(k,2,-3,3,.2,16.4,'smoke/cwband/3.8',.4);gate(k,2,-12,'생명시스템과학대학',LINT,10,4.4);k.door(5,0,0,{w:3.4,canopy:2.2});back(k,10,4);back(k,15,0)}
// 2 수의과대학: 붉은 벽돌 4층, 서쪽 끝 흰 발코니 계단
// 수의대 N13-1. 동쪽 신관 아래 두 칸은 필로티다. 78번은 동쪽 칸으로 통과한다.
designs[2]=k=>{
 const e=k.edge(12),W=e.L/2,at=(s,d)=>e.at(s-W,-d)
 const H=15.4,F=3.95
 const low=[at(15.35,16.34),...k.p.slice(1,13),at(15.35,0)]
 k.mass(low,0,F,{all:'brick/pair/3.95',12:'brick/blank'},{cope:null,autoRoof:false})
 k.mass(k.p,F,H,{all:'brick/pair/3.82',7:'brick/sparse/3.82'},{cope:0x917e73,roof:0x65925f,soffit:0xc8c4b7,autoRoof:false})
 k.open([at(15.32,-.2),at(31.6,-.2),at(31.6,16.7),at(15.32,16.7)])
 // 벽돌 기둥과 모서리 충돌 방지대
 for(const u of [16,22.05,30.74])for(const d of [.64,8.2,15.66]){
  const [x,z]=at(u,d),y=level(x,z)
  k.mass(k.rect(12,u-W-.5,u-W+.5,-d+.51,-d-.51),0,F,'brick/blank',{cope:null,autoRoof:false})
  ;(k.posts??=[]).push([x,z,.77])
  if(d<1)for(const a of [-.59,.59]){
   const [b,c]=at(u+a,d-.56)
   for(let i=0;i<4;i++)part(b,y+i*.185,c,.11,.19,.11,i%2?0xe2af2e:0x272822,e.r,pole)
   part(b,y+.74,c,.11,.1,1.04,0xe2af2e,e.r)
  }
 }
 k.box(12,7.8,.09,F-.08,15.8,.2,.32,0xd6d7cf)
 for(const u of [19.1,26.42])for(const d of [3.5,11.7])k.box(12,u-W,-d,F-.09,1.3,.1,.23,0xe9e8da)
 for(let j of [10,12]){
  const w=E(k,j)
  for(let i=-w+.45;i<w;i+=5.8)k.box(j,i,.09,j===12?F:0,.21,H-(j===12?F:0),.22,0xb7b1a7)
  for(let h=F;h<14;h+=3.82)k.box(j,0,.1,h,w*2,.18,.17,0xb8b4a8)
 }
 loggia(k,7,2,13,15.6,3.8,2.4,WHITE)
 k.brace(7,-3,.6,8,4.2,1.8,.7,WHITE);k.brace(7,8,4.4,-3,8,1.8,.7,WHITE)
 strip(k,10,6,11,0,16.4,'aqua/cwband/3.8',.35)
 gate(k,10,8.5,'수의과대학',0xd8d5cc,9,4.4)
 const front=k.edge(10),g=gateFrame(...front.at(0,0),front.r)
 g.label(-12,.34,k.y0+14.17-g.y0,10.4,1.13,'N13-1 수의과대학',{mode:'channel',color:'#f3f3ee',depth:.063,weight:800})
 back(k,4,0)
 // 옥상 패널 묶음과 동쪽 흰색 방수면
 k.box(12,7.8,-8.15,H+.02,14.92,.07,15.45,0xd9dddb)
 for(const [j,width,depth] of [[10,30,6],[12,10,10]]){
  const n=Math.floor(width/2.4)
  for(let a=0;a<n;a++)for(let b=0;b<2;b++){
   k.box(j,(a-(n-1)/2)*2.4,-depth+b*2.35,H+.22,2.31,.14,2.26,0x2d404f)
  }
 }
}
// 3 동물병원: 검붉은 벽돌 3층의 경사 끝벽, 짙은 회색 골강판 탑, 흰 발코니
designs[3]=k=>{std(k,11.6,'cocoa',{face:'pair',short:14,end:'sparse',cope:0x7d6258});{const W=E(k,16),t=k.rect(16,-W-1,W+1,2.6,-4);k.mass(t,0,16.6,{all:'darkmetal/blank'},{cope:0x43494c});for(let j=0;j<4;j++){const w=E(k,j,t);for(let s=-w+.4;s<w;s+=.8)k.box(j,s,.06,.4,.08,15.8,.14,0x666d70,cube,t)}}loggia(k,8,0,14,14.8,3.7,2,WHITE);k.brace(6,-9,.4,9,3.8,1.6,.6,WHITE);k.door(12,0,0,{w:5,h:3,canopy:3,known:true,path:8});k.sign(12,0,.14,9.6,'충남대학교 동물병원',1.1,'#e8e4da');back(k,1,8);back(k,7,3);k.door(0,-4,0,{w:3.4,canopy:2})}
// 4 생활과학대학: 회색 석재 상자와 청록 유리벽 6층, 검은 유리 탑, 앞쪽 긴 경사로
designs[4]=k=>{std(k,22.8,'gray',{face:'wide',step:3.8,short:12,end:'blank',cope:0xc3c6c4,more:{6:'aqua/cwband/3.8',7:'aqua/cwband/3.8'}});for(const s of [-32,-14,6,26])strip(k,3,s-3,s+3,0,23.6,'gray/slit/3.8',.6);const W=E(k,4);k.mass(k.rect(4,-W,W,1.6,-6),0,26.4,{all:'smoke/cw/3.8'},{cope:0x59646a});k.box(3,-6,3.4,4.4,16,.6,6.6,0xd5d6d2);k.columns(3,[-13,-6,1],6.2,0,4.4,.6,0xd5d6d2);k.door(3,-6,0,{w:7,h:3.2,canopy:0,known:true,path:9});k.enter(3,-4.45,0,{known:true,path:5,approach:9});k.ramp(3,4,22,5,1,2.2);{const V=E(k,3);k.mass(k.rect(3,V-19,V+.4,2.4,-6),7.6,23.6,{all:'white/wide/3.8'},{cope:WHITE,soffit:0xd8d9d5});strip(k,3,V-17,V-8,12,22,'dark/cwband/3.8',2.5);k.columns(3,[V-17,V-9,V-1],1.4,0,7.6,.8,0xd5d6d2);k.sign(3,V-4.6,2.6,20.6,'생활과학대학',1,NAVY)};mark(k,2,-20,20.4,'N14',NAVY);k.door(2,4,0,{w:4,canopy:2.4});back(k,10,0);back(k,12,-6);back(k,1,0)}
// 5 TIPS타운: 기둥 위에 뜬 유리 상자, 은색·노란 세로 판, 옥상 틀
designs[5]=k=>{const H=20;k.open(k.p);const D2=E(k,1)*2,L=E(k,0),core=k.rect(0,-L+8,L-14,-4,-D2+4);k.mass(core,0,4.6,{all:'smoke/shop/4.6'},{cope:null});k.mass(k.p,4.6,H,{all:'aquaw/cwband/3.85'},{cope:0xd8dad8,soffit:0xdfe1df});for(let j=0;j<4;j++){const W=E(k,j),n=Math.round(W*2/1.5);for(let f=0;f<4;f++)for(let i=0;i<n;i++)if(j!==3&&(i*7+f*5+j*3)%5<3)k.box(j,-W+.75+i*1.5,.28,4.9+f*3.85,.34,3.4,.4,(i*3+f*7)%11===0?0xd9b64c:0xc9cdce);k.columns(j,Array.from({length:Math.max(3,Math.round(W*2/8)+1)},(_,i,)=>-W+1+i*(W*2-2)/Math.max(2,Math.round(W*2/8))),-1.2,0,4.6,.7,0xd3d5d2)}
 for(const j of [0,2]){const W=E(k,j);k.box(j,0,.1,H+3.2,W*2,.4,.4,0xb9bebf);for(let i=0;i<=8;i++)k.box(j,-W+W*2*i/8,.1,H,.25,3.4,.25,0xb9bebf)}// 도로에서 보이는 짧은 면 오른쪽의 옥상 철골과 입체 글자
 for(const s of [-9,-4,1,6,9])k.box(3,s,.1,H,.16,3.4,.19,0x879094)
 for(const h of [.2,3.25])k.box(3,0,.1,H+h,2*E(k,3),.16,.2,0x8c9698)
 for(const s of [-9.8,-8.5,-7.1,-5.6,2.66,4.11,5.69,7.27,9.12])
  k.box(3,s,.46,4.6,.72,H-4.6,.94,s===9.12||s===-8.5?0xbc925b:0xbfc2c1)
 k.box(3,5.25,.25,H+1.32,6.72,.13,.36,DARK)
 wallLetters(k,3,3.79,.4,H+1.58,3.59,1.9,'TIPS','#dae0df',{weight:650,noShadow:true})
 wallLetters(k,3,7.11,.4,H+1.56,3.13,1.36,'TOWN','#ccd2d1',{weight:550,noShadow:true});k.stairs(3,-6,6,7,1,0xc9c6bc,.4);k.enter(0,0,-4,{w:5});k.door(3,0,-8,{w:4,h:3,canopy:0,known:true,path:10})}
// 6 경상대학: 회백 석재 3층, 아치 다섯 개의 두 층 현관
designs[6]=k=>{
 const e=k.edge(7),at=(u,d)=>e.at(u-e.L/2,-d)
 // 경영경제연구소 하부. 중심선이 북쪽으로 올라가며 서쪽으로 꺾인다.
 const F=4.52,H=12.4
 const body=[...k.p.slice(0,8),at(10.18,0),at(5.65,17.2),...k.p.slice(10)]
 k.mass(body,0,F,{all:'granite/wide/4.52',8:'granite/blank'},{cope:null,autoRoof:false})
 k.mass([at(16.88,0),k.p[8],k.p[9],at(12.35,17.2)],0,F,{all:'granite/sparse/4.52',3:'granite/blank'},{cope:null,autoRoof:false})
 k.open([at(10.3,-.35),at(17,-.35),at(12.2,17.75),at(5.5,17.75)])
 k.mass(k.p,F,H,{all:'granite/wide/3.94',7:'metal/sparse/3.94',8:'granite/sparse/3.94',9:'metal/sparse/3.94'},{roof:0xd0d0c8,cope:0xd5d2c8,soffit:0xa3a6aa,autoRoof:false})
 for(const [u,d] of [[13.53,0],[9,17.2]]){
  k.box(7,u-e.L/2,-d,F-.25,7.24,.32,.3,0xb7bcc0)
  for(const s of [-1,1])k.box(7,u-e.L/2+s*3.47,-d,.02,.25,F-.06,.32,0xb0b4b8)
 }
 for(let t=1;t<17;t+=1.1)k.box(7,13.53-t*.263-e.L/2,-t,F-.025,6.65,.026,.032,0x7b7f81)
 for(let i=0;i<11;i++){
  const p=at(17.7,-i-.55)
  k.box(7,17.7-e.L/2,i+.55,level(...p)-k.y0-.21,.35,1.27,1.04,0xbab7ae)
 }
 for(let j=0;j<5;j++)for(let i=0;i<13;i++){
  const u=-19.8+i*3.3,v=-2-j*2.88
  k.box(3,u,v,H+.16,3.23,.16,2.32,0x9da5a3)
  k.box(3,u,v,H+.32,3.13,.05,2.21,0x354559)
 }
 const W=E(k,26)
 k.mass(k.rect(26,-W+.4,W-.4,4.4,0),8.6,13.6,{all:'granite/blank'},{cope:0xd5d2c8,soffit:0xcfccc2})
 k.arcade(26,-W+.4,W-.4,5,8.6,1.2,4.4,0xcfccc2)
 strip(k,26,-W+1,W-1,0,8.4,'smoke/cw/4.2',.12)
 k.door(26,0,.2,{w:7,h:3.2,canopy:0,known:true,path:14})
 strip(k,22,-E(k,22)+1,E(k,22)-1,1,11.4,'aquaw/cwband/3.8',.25)
 strip(k,0,-9.5,9.5,0,12.35,'granite/blank',.16)
 const sign=k.edge(0),g=gateFrame(...sign.at(0,0),sign.r)
 g.label(0,.22,k.y0-g.y0+10.8,9.9,1.35,'경상대학  E6',{mode:'channel',color:'#383e45',depth:.095,weight:700})
 k.door(14,-8,0,{w:3.6,canopy:2.2});k.door(3,0,0,{w:4,canopy:2.6});back(k,21,6);back(k,11,0)
 const [x,z]=k.edge(26).at(0,20);land.extra.push(()=>island(x,z,5,{n:7}))
}
// 7·8 공과대학 2호관: 짙은 갈색 끝벽, 황토빛 창 탑, 층마다 흰 발코니 띠
designs[7]=k=>{std(k,15.6,'white',{face:'wide',step:3.9,short:20,end:'sparse',cope:0xd8d9d5,band:0xb9bcbb});for(const j of [1,3]){const W=E(k,j);for(let s=-W+3;s<W;s+=5.4)for(let f=0;f<4;f++)k.box(j,s,.06,f*3.9+.3,2.4,.9,.1,0xa9adac)}
 // 북쪽 하역장과 실외기 받침
 k.box(3,5,.18,0,5.6,3.72,.38,0x656968)
 for(let i=0;i<16;i++)k.box(3,5,.42,i*.219,5.18,.202,.12,0xa5a6a2)
 k.box(3,5,.7,3.6,8.5,.21,1.54,0x626b6d)
 for(const s of [1.7,3.1,4.6,6.6,8.3]){
  k.box(3,s,.76,3.81,1.12,.93,.7,0xd3d1c5)
  k.box(3,s,1.14,3.94,.73,.67,.08,0x636a68)
 }
 gate(k,3,-8,'공과대학 2호관',LINT,9,4.4);back(k,1,6)}
designs[8]=k=>{std(k,15.6,'white',{face:'ribbon',step:3.9,short:14,end:'blank',cope:0xd8d9d5});for(const j of [1,3,5,16,14,17,15,12]){const W=E(k,j);for(let y=3.9;y<16;y+=3.9){k.box(j,0,.6,y-.3,W*2,.24,1.3,0xcfcdc6);k.box(j,0,1.2,y-.3,W*2,1.15,.16,0xe6e5e0)}piers(k,j,7.2,.4,.9,15.6,0xdedcd5)}
 for(const j of [2,4,0]){const W=E(k,j);k.mass(k.rect(j,-W-.4,W+.4,1.4,-5),0,18.6,{all:'cocoa/blank'},{cope:0x8b7166});
  if(j!==2){strip(k,j,-2.4,2.4,0,19.6,'ochre/slit/3.9',1.9);continue}
  strip(k,2,-4,4,0,19.6,'ochre/blank',1.9)
  strip(k,2,-3.36,3.36,3.7,16.7,'paint/ribbon/4.3',2.06)
  wallLetters(k,2,0,1.93,18.21,3.48,2.15,'E2','#313238',{track:.13,depth:.13})
 }
 k.door(3,-20,0,{w:6,h:3.2,canopy:3.4,known:true,path:8});k.sign(3,-20,3.5,3.4,'공과대학 2호관',.8);k.door(1,6,0,{w:4,canopy:2.6});k.door(12,4,0,{w:4,canopy:2.6});back(k,5,0);back(k,16,0);back(k,15,6)}
// 9·10 공과대학 4호관: 흰 타일 줄무늬 벽과 흰 탑, 파란 차양
designs[9]=k=>{
 const H=33
 k.mass(k.p,0,H,{all:'wtile/pair/3.6',1:'wtile/slit/3.6',3:'wtile/blank',5:'wtile/slit/3.6'},{cope:0xd8d9d5,roof:0x5e8473})
 for(const j of [0,2,3]){
  const W=E(k,j)
  bands(k,j,-W,W,3.6,H-1,3.6,.15,0xd9cfc3,.25)
  if(j!==3)piers(k,j,6.2,.5,.3,H,0xe3e3de)
 }
 k.door(2,-8,.08,{w:4,canopy:2.6,known:true,path:6,approach:9})
 k.sign(2,-8,2.8,3.4,'공과대학 4호관',.7)
 back(k,0,6)
 const e=k.edge(3),s=.64
 for(let f=1;f<9;f++){
  k.box(3,s,.18,3.6*f+.93,1.82,1.68,.14,0x44484a)
  for(const a of [-.425,.425]){
   k.box(3,s+a,.27,3.6*f+1.01,.77,.96,.06,0x829497)
   k.box(3,s+a,.27,3.6*f+2.06,.77,.43,.06,0x79878e)
  }
 }
 const n=Math.max(1,Math.round((level(...e.at(s,1.85))-k.y0+.48)/.15))
 k.deck(k.rect(3,s-1,s+1,.76,0),.15*n,0xbebbb4)
 k.stairs(3,s-1,s+1,.76,n,0xbab9b4,.32)
 k.door(3,s,.06,{w:1.77,h:2.43,y:.15*n,canopy:0,known:true,path:2,main:false})
 for(const u of [s-2.56,s+2.23]){
  const p=e.at(u,1.18),y=level(...p)
  for(let i=0;i<8;i++)part(p[0],y+.34*i,p[1],1.95-.19*i,.53,1.73-.16*i,i<5?0x496133:0x506b3b,e.r,pole)
 }
 for(const u of [1,4,6,10,11.4,19]){
  k.box(2,u,.63,0,1.13,1.2,.64,0xd2d4cf)
  for(const h of [.13,.66])k.box(2,u,.98,h,.48,.45,.07,0x717575)
 }
}
designs[10]=k=>{const H=25.6;k.mass(k.p,0,H,{all:'white/pair/3.65',6:'white/ribbon/3.65',0:'white/ribbon/3.65'},{cope:0xd8d9d5});const W=E(k,5);k.mass(k.rect(5,-W,W,2,-5),0,H+3,{all:'paint/slit/3.65'},{cope:WHITE});k.box(5,0,3.6,3.6,8,.35,3.6,0x4f7fb0);k.columns(5,[-3.4,3.4],5,0,3.6,.35,0x4f7fb0);k.door(5,0,2,{w:4,h:2.8,canopy:0,known:true,path:7,approach:5,steps:4});k.sign(5,0,2.15,H-1,'E3',1.8,NAVY);k.door(6,6,0,{w:3.4,canopy:2.2});back(k,0,0)}
// 11 공과대학 5호관: 흰 저층과 유리, 6층 흰 탑, 푸른 유리와 가로 살
designs[11]=k=>{const W=E(k,4),L=E(k,5);k.mass(k.p,0,22.6,{all:'white/ribbon/3.75',4:'azure/cwband/3.75',0:'white/pair/3.75',3:'white/pair/3.75'},{cope:0xd8d9d5});k.louvers(4,-W+8,W-10,4,17.6,.9,.45,0xd5dadb);k.mass(k.rect(4,-W-.4,-W+8,1.2,-9),0,26.4,{all:'paint/slit/3.75'},{cope:WHITE});k.mass(k.rect(4,W-10,W+.4,1.2,-9),0,24.6,{all:'white/sparse/3.75'},{cope:WHITE});bands(k,5,-L,L,3.75,22,3.75,.2,0xdfe1df,.6);k.mass(k.rect(5,-L+14,-L+44,6,0),0,11.2,{all:'aquaw/cwband/3.7'},{cope:WHITE});k.door(5,-L+29,6,{w:6,h:3.1,canopy:3,known:true,path:7});k.sign(5,-L+29,6.2,9.7,'공과대학 5호관',1.1,NAVY);mark(k,4,-W+3.6,24,'W2',RED,1.8);k.door(4,2,0,{w:4,canopy:2.6});k.door(1,0,0,{w:4,canopy:2.4});back(k,2,0);back(k,3,6)
 for(let i=0;i<7;i++)k.box(4,-10+i*3,10,0,.24,2.5,.24,0x7d5a44);k.box(4,-1,10,2.5,20,.16,2.6,0x8a9296)}
// 12 공과대학 1호관(W3): 흰 4층 띠창이 중정을 두르고, 네 모서리에 계단 탑
designs[12]=k=>{const H=15.8;k.mass(k.p,0,H,{all:'white/ribbon/3.8',...Object.fromEntries(k.p.map((_,j)=>[j,E(k,j)<6?'white/sparse/3.8':'white/ribbon/3.8']))},{cope:0xdcddd9,holes:holes(k).holes});for(const j of [2,14,26,38]){const W=E(k,j);bands(k,j,-W,W,3.8,H-1,3.8,.3,0xe3e3de,.7);piers(k,j,6.8,.5,.35,H,WHITE)}for(const j of [7,19,31,43]){const W=E(k,j);for(let f=1;f<4;f++)k.box(j,0,.5,f*3.8-.2,W*2-1,1,1,WHITE);k.box(j,0,.14,H-2.2,W*2,2.6,.3,WHITE)}
 mark(k,38,-E(k,38)+3,13.4,'W3',RED,2);mark(k,2,E(k,2)-3,13.4,'W3',RED,2);k.box(2,0,3.2,4.2,14,.7,6.4,0xd8d9d5);k.columns(2,[-6,-2,2,6],5.8,0,4.2,.6,0xdedcd5);k.door(2,0,0,{w:7,h:3.1,canopy:0,known:true,path:9});k.sign(2,0,6.5,4.25,'공과대학 1호관',.9,NAVY);k.door(38,6,0,{w:5,canopy:3});k.door(26,0,0,{w:4,canopy:2.6});k.door(14,0,0,{w:4,canopy:2.6});for(const j of [26,38])for(let i=0;i<4;i++)k.box(j,-14+i*8,.35,1,1.2,14.2,.6,WHITE)}
// 13 공동실험실습관: 흰 6층, 파란 틀의 현관
designs[13]=k=>{std(k,22.8,'granite',{face:'pair',step:3.8,cope:0xd8d9d5,band:0xd8d9d5});strip(k,3,-4,4,3.8,23.6,'azure/cwband/3.8',.4);k.porch(3,0,0,{w:10,d:4.6,h:3.6,color:0x5f86b4,text:'공동실험실습관'});k.door(3,0,0,{w:5,h:2.9,canopy:0,known:true,path:7});back(k,1,8);k.door(2,0,0,{w:3.4,canopy:2.2})}
// 14 공학3호관(H자): 갈색 벽돌 5층, 흰 벽에 세로 줄, 마당 파고라
designs[14]=k=>{const o={face:'wide',step:3.7,short:19,end:'blank',cope:0x8b7166,band:0xb39c90},w=E(k,11),v=E(k,5),h=E(k,2);std(k,18.8,'umber',{...o,poly:k.rect(11,-w,w,0,-18)});std(k,18.8,'umber',{...o,poly:k.rect(5,-v,v,0,-20)});k.mass(k.rect(2,-h-1,h+1,0,-5),0,11.2,{all:'white/slit/3.7'},{cope:0xd8d9d5});for(let i=0;i<=7;i++){const s=-h+1+i*(h*2-2)/7;for(const o of [-.4,-4.6])k.box(2,s,o,11.2,.22,3.2,.22,0x5b4a42);k.box(2,s,-2.5,14.4,.22,.3,5,0x5b4a42)}for(const o of [-.4,-4.6])k.box(2,0,o,14.4,h*2,.3,.22,0x5b4a42);for(const [j,s] of [[11,-10],[5,8]]){strip(k,j,s-3,s+3,.2,19.8,'white/cwband/3.7',.4);gate(k,j,s,'공학 3호관',LINT,9,4.4)}back(k,7,4);back(k,3,-6);k.door(0,0,0,{w:3,canopy:1.8});mark(k,4,0,16.2,'E4','#e8e4da',1.7)
 for(let i=0;i<4;i++){for(const o of [6,10])k.box(2,-9+i*6,o,0,.26,2.7,.26,0x8a6248);}for(let i=0;i<10;i++)k.box(2,-9+i*2,8,2.7,.12,.18,5.4,0x9a7054)}
// 15 글로벌인재양성센터: 회색 석재·금속판, 넓은 돌계단과 유리 현관
designs[15]=k=>{std(k,16.4,'gray',{face:'slot',step:4,short:24,end:'blank',cope:0xb9bcbb});const W=E(k,3);strip(k,3,-W+1,W-1,0,16.4,'aquaw/cwband/4',.3);k.mass(k.rect(2,-E(k,2),E(k,2),.6,-5),4.2,17.6,{all:'metal/blank'},{cope:0xa9adac});strip(k,2,-E(k,2)+1,E(k,2)-1,0,4.1,'smoke/shop/4.1',.15);k.box(3,0,2.6,4,18,.5,5.2,0xc3c6c4);k.columns(3,[-8,0,8],4.8,0,4,.5,0xb9bcbb);k.stairs(3,-10,10,6,1,0xc9c6bc,.4);k.door(3,0,0,{w:7,h:3.2,canopy:0,known:true,path:12});k.enter(3,1.55,0,{known:true,path:5,approach:9});k.sign(3,0,5.3,4.05,'글로벌인재양성센터',.8,NAVY);k.door(1,10,0,{w:4,canopy:2.4});back(k,0,0)
 for(let i=0;i<7;i++)k.box(3,-14+i*4.6,16,.02,1.4,.05,14,i%2?0xb9b3a8:0xd3cdc0)}
// 16 노천극장: 흰 처마와 자주색 벽의 무대동, 뒤쪽 육각 유리돔
designs[16]=k=>{k.mass(k.p,0,4.4,{all:'plum/sparse/4.4'},{cope:null});k.mass(k.p,4.4,5.9,'paint/blank',{cope:null,eave:1.7,eaveColor:WHITE,thick:1.5});const [x,z]=k.edge(12).at(4,-6);put(x,k.y0+5.4,z,new T.IcosahedronGeometry(5.4,2),0x9ccbd2,.3,{transparent:true,opacity:.82,roughness:.18,flatShading:true});k.door(10,0,0,{w:3,canopy:1.6,known:true,path:5});k.door(12,-8,0,{w:3,canopy:1.4,main:false})
 for(let i=0;i<7;i++)k.box(12,0,9+i*1.7,.05+i*.38,30+i*2,.42,1.5,i%2?0xbdbab1:0xc9c6bc)}
// 17 농대(E10): 검붉은 벽돌 4층
designs[17]=k=>{std(k,15.4,'cocoa',{face:'wide',step:3.8,short:21,end:'sparse',cope:0x8b7166,band:0xa78a7d});k.mass(k.rect(19,-14,10,7,0),0,4.6,{all:'cocoa/bays/4.6'},{cope:0x8b7166});for(const s of [-10,-2,6])strip(k,19,s-2.4,s+2.4,.3,4,'smoke/shop/3.8',7.2);k.door(19,-2,7.3,{w:4,h:2.9,canopy:2.4,main:false});strip(k,11,-4,4,.2,16.4,'smoke/cwband/3.8',.4);gate(k,11,0,'농업생명과학대학',LINT,11,5);k.door(13,4,0,{w:4,canopy:2.4});k.door(6,-10,0,{w:3.6,canopy:2.2});back(k,10,12);back(k,21,6);back(k,18,0);mark(k,9,0,13,'E10','#e8e4da',1.6)}
// 18 농업생명공학관: 흰 벽 4층, 소나무 언덕
designs[18]=k=>{
 std(k,15.6,'granite',{face:'pair',step:3.9,short:16,end:'sparse',cope:0xd8d9d5})
 // 안마당 쪽 주출입구와 북동쪽의 짧은 붉은 차양
 const e=k.edge(6),w=e.L*.5
 strip(k,6,-w+.2,w-.2,.2,15.8,'smoke/cwband/3.9',.18)
 k.box(6,0,2.5,3.4,8.65,1.36,5.07,0x304748)
 k.box(6,0,2.5,3.37,8.5,.06,4.93,0xb9afa0)
 k.box(6,0,5.06,3.39,8.69,.08,.09,0x1e3435)
 const n=Math.max(1,Math.round((level(...e.at(0,3.3))-k.y0+.45)/.15))
 k.deck(k.rect(6,-w,w,2.42,0),n*.15,0xbfbcb4)
 k.stairs(6,-w,w,2.4,n,0xbab7af,.34)
 for(const u of [-1.5,1.5])k.box(6,u,1.68,n*.15+.012,.31,.024,1.15,0xd7ab38)
 k.box(6,0,2.1,n*.15+.013,3.24,.024,.32,0xe1b43b)
 k.door(6,0,.18,{w:5.73,h:2.76,y:n*.15,canopy:0,known:true,path:4,approach:8})
 k.door(10,0,0,{w:1.6,canopy:0,main:false})
 k.box(10,0,.7,2.93,3.48,.69,1.46,0x99505f)
 back(k,3,4)
 const g=gateFrame(...e.at(0,0),e.r)
 g.label(0,.3,k.y0-g.y0+14.1,2.35,1.55,'E8',{mode:'channel',color:'#a14e58',depth:.15,weight:700})
}
// 19 로켓연소실험실: 붉은 벽돌 단층, 흰 처마
designs[19]=k=>{
 k.mass(k.p,0,5.2,'brick/blank',{cope:0xdad4c3})
 const w=E(k,1)
 k.box(1,0,.58,3.12,w*2+1.05,1.52,1.63,0xe1d9c5)
 k.box(1,w+.16,.58,0,.56,3.13,1.6,0xd8d2c2)
 k.box(1,-w+.98,.09,0,1.68,3.09,.2,0x168579)
 for(const s of [-3.41,4.74]){
  k.box(1,s,.101,.73,2.24,1.95,.22,0x47524e,glassBox)
  for(let q=-1;q<=1.01;q+=.2)k.box(1,s+q,.25,.72,.04,1.98,.06,0xbcb9a8)
  for(const y of [.66,2.33,2.69])k.box(1,s,.27,y,2.37,.09,.16,0xcac7b9)
 }
 k.door(1,1.74,0,{w:2.05,h:2.47,canopy:0,known:true,path:5})
 k.box(1,1.74,.19,2.56,2.42,.47,.16,WHITE)
 // 2012년 사진에는 키릴 문자가 있다. 현재 문구는 미확인.
 wallLetters(k,1,1.74,.282,2.79,2.25,.44,'НАДЕЖДА','#22211e',{font:'serif',depth:.012,track:.01})
 k.box(2,2,.1,0,4.2,3.6,.12,0x9aa2a4)
}
// 20 백마교양교육관: 흰 석재 벽 사이 주황 벽돌 틈 5층
designs[20]=k=>{std(k,20,'white',{face:'wide',step:4,short:24,end:'blank',cope:0xd8d9d5});for(const j of [0,2]){strip(k,j,-4.6,4.6,0,20.8,'orange/slit/4',.3);strip(k,j,-E(k,j),-4.6,0,20.4,'granite/blank',.5);strip(k,j,4.6,E(k,j),0,20.4,'granite/blank',.5)}for(const j of [1,3]){for(const s of [-18,-6,6,18])strip(k,j,s-1.2,s+1.2,.2,20.4,'orange/blank',.25);bands(k,j,-E(k,j),E(k,j),4,19,4,.14,0xd5d2c8,.4)}gate(k,3,0,'백마교양교육관',LINT,11,4.8);k.door(1,12,0,{w:4,canopy:2.6});k.door(0,0,.5,{w:3.4,canopy:2,main:false})}
// 21 백마상: 붉은 판석 마당 가운데 하얀 말
designs[21]=k=>{k.open(k.p);k.enter(0,0,2,{path:4});const [x,z]=k.mid,y=k.y0,W=0xeceae4;part(x,y-.3,z,17,.42,17,0xa86a58,0,pole);part(x,y+.1,z,11,.14,11,0xc99a86,0,pole);part(x,y+.2,z,7,.7,4.6,0xb9b4a9,.12);part(x,y+.9,z,5.6,2.4,3,0xcfcac0,.12)
 const at=(u,h,v=0)=>[x+u*Math.cos(.12)+v*Math.sin(.12),y+3.3+h,z-u*Math.sin(.12)+v*Math.cos(.12)];const bit=(u,h,v,w,H,d,r=0)=>{const m=new T.Mesh(ball,new T.MeshStandardMaterial({color:W,roughness:.45}));const g=new T.Box3().setFromBufferAttribute(ball.getAttribute('position')).getSize(new T.Vector3());m.scale.set(w/g.x,H/g.y,d/g.z);m.position.set(...at(u,h,v));m.rotation.set(0,.12,r,'YXZ');m.castShadow=true;model.add(m)}
 bit(0,2.7,0,3.4,1.5,1.3,.35);bit(-1.2,2.3,0,1.6,1.6,1.4);bit(1.9,4,0,2.2,.95,.7,1.05);bit(2.75,4.9,0,1.3,.55,.5,-.45);bit(1.45,4.4,0,1.6,.5,.25,1.05)
 for(const v of [-.4,.4]){beam(at(-1.4,2.1,v),at(-1.1,1,v),.36,W);beam(at(-1.1,1,v),at(-1.6,0,v),.26,W);beam(at(1.2,2.9,v),at(2.3,2.5,v),.34,W);beam(at(2.3,2.5,v),at(2.2,1.5,v),.24,W)}beam(at(-1.9,2.6),at(-3,1.6),.34,W);for(let i=0;i<14;i++){const a=i/14*6.283;if(Math.abs(Math.sin(a*2))>.35)part(x+Math.cos(a)*7.4,y,z+Math.sin(a)*7.4,1,.75,1,0x4f7340,0,ball)}}
// 22·23 사회과학대학
designs[22]=k=>{std(k,15.4,'cocoa',{face:'wide',step:3.8,short:12,end:'sparse',cope:0x8b7166,band:0xa78a7d});for(let f=0;f<4;f++)for(let i=0;i<7;i++)k.box(0,-26+i*8,.4,f*3.8+.35,1,.8,.6,0xdfe1df);strip(k,0,-3,3,.2,16.4,'smoke/cwband/3.8',.4);gate(k,0,0,'사회과학대학',LINT,10,4.6);k.door(3,0,0,{w:3.6,canopy:2.2});k.door(8,8,0,{w:3.6,canopy:2.2});back(k,7,0);back(k,9)}
designs[23]=k=>{std(k,11.8,'cocoa',{face:'ribbon',step:3.8,short:21,end:'sparse',cope:0x8b7166,band:0xa78a7d});gate(k,3,-5,'사회과학대학 강의동',LINT,8.6,4);back(k,1,6);
 const w=E(k,1)
 strip(k,1,w-6,w-.6,.5,11.66,'smoke/cw/3.8',.22)
 k.fins(1,w-6,w-.6,4,.52,11.1,.1,.16,.35,0x8f9d9c)
 for(const x of [w-6.4,w-.31])k.box(1,x,.31,0,.4,11.76,.65,0x8f5943)
 k.box(1,w-6.9,.35,0,.17,11.8,.17,0x7f7166)
}
// 24~27 산학연교육연구관
designs[24]=k=>{
 const H=38
 k.mass(k.p,0,H,{all:'blush/ribbon/3.8',2:'aquaw/cwband/3.8',0:'blush/pair/3.8'},{cope:0xcdbfb4,roof:0x577964})
 for(const j of [1,3]){
  strip(k,j,-9.3,9.3,7.6,H-.9,'smoke/cwband/3.8',.16)
  bands(k,j,-9.3,9.3,7.6,H-.9,3.8,.25,0x364b62,.72)
 }
 for(const s of [-1,1])strip(k,2,s*E(k,2)-(s>0?5:0),s*E(k,2)+(s>0?0:5),0,H+1,'blush/blank',.5)
 // 북면 2층 높이의 유리벽과 석재 원기둥, 도로와 평행한 설비 받침
 strip(k,3,-9.4,9.4,1.6,7.6,'smoke/cw/3',.23)
 k.columns(3,[-9,-3,3,9],.62,.2,7.6,.83,0xc8b9ae,true)
 k.box(3,0,.61,7.55,19.4,.7,1.3,0xcdbfb4)
 k.box(3,0,.96,-.68,31.8,1.48,1.98,0xb8b2a8)
 for(const u of [-14.6,-13.5,1.45,2.6,3.75,4.9,6.05,12,13.15,14.3]){
  k.box(3,u,1.4,.8,1.03,.84,.46,0xd8d8cf)
  k.box(3,u,1.65,.93,.6,.55,.03,0x727b7a)
 }
 for(let i=-14;i<15;i+=2){
  const y=level(...k.edge(3).at(i,2.16))-k.y0
  k.box(3,i,2.16,y,.11,.74,.11,0xb94b31,pole)
  for(const h of [.46,.59])k.box(3,i,2.16,y+h,.12,.062,.12,WHITE,pole)
 }
 k.door(2,7.1,.08,{w:3.6,h:3.1,canopy:1.5,path:5,approach:12})
 back(k,1,-6)
}
designs[25]=k=>{
 std(k,15.6,'aquaw',{face:'cwband',step:3.8,short:12,end:'cwband',cope:0xcdbfb4,more:{1:'blush/sparse/3.8',4:'blush/ribbon/3.8'}})
 bands(k,2,-E(k,2),E(k,2),3.8,15,3.8,.25,0xd8cbc2,.6)
 const u=6
 k.mass(k.rect(2,u-10,u+10,2.7,0),5.25,10.3,'blush/wide/4.9',{cope:0xd3c7ba,soffit:0xbeb7ac,autoRoof:false})
 k.columns(2,[u-9.3,u-5.1,u+5.1,u+9.3],2.1,0,5.25,.65,0xd2c4b4,true)
 k.box(2,u,2.88,5.1,9.3,2.05,.35,0x333739)
 k.box(2,u,3.08,5.23,9.02,1.79,.055,0x739ba9)
 const e=k.edge(2),g=gateFrame(...e.at(0,0),e.r)
 g.label(u+7.46,2.78,k.y0-g.y0+5.64,4.15,.34,'산·학·연 교육연구관',{mode:'channel',color:'#b6995b',depth:.04,weight:700})
 k.deck(k.rect(2,u-7,u+7,1.98,0),1.8,0xccc6ba)
 k.stairs(2,u-7,u+7,2,12,0xc9c1b5,.39)
 for(const s of [u-3,u+3]){
  const r=e.at(s,2),t=e.at(s,6.6)
  beam([r[0],k.y0+2.72,r[1]],[t[0],k.y0+1.02,t[1]],.065,0x93999a)
  for(let i=0;i<12;i+=3)k.box(2,s,2+i*.39,1.8-i*.15,.056,.94,.056,0x93999a,pole)
 }
 k.door(2,u,.16,{w:7.9,h:3.2,y:1.8,canopy:0,known:true,path:9,approach:12})
 back(k,0,0)
}
designs[26]=k=>{k.open(k.p);k.mass(k.rect(0,-6,E(k,0)-1,-2,-13),0,4,{all:'smoke/shop/4'},{cope:null});k.mass(k.p,4,12.4,{all:'blush/ribbon/4',3:'blush/blank'},{cope:0xcdbfb4,soffit:0xd5c8be});for(const j of [0,2]){const W=E(k,j);k.columns(j,[-W+1,-W/3,W/3,W-1],-1,0,4,.7,0xcdbfb4,false)}k.sign(3,0,.15,9.4,'ORCA',1.5,'#2f6fa8');k.sign(3,0,.15,7.6,'CNU',1.2,NAVY);k.enter(2,4,-2,{w:4});k.door(0,4,-2,{w:3,canopy:0,known:true,path:6})}
designs[27]=k=>{std(k,13,'white',{face:'sparse',step:4.2,short:20,end:'pair',cope:0xd8d9d5});
 k.box(3,1,.13,0,4.21,3.65,.29,0xa4a7aa)
 k.box(3,1,.32,0,.085,3.65,.06,0x656e74)
 k.box(3,1,.56,3.72,5.1,.34,1.16,0xc4c6c2)
 k.box(3,-5.4,.44,4,.8,9.4,.82,0xa4acad)
 k.brace(3,-5.4,4.02,-6.58,3.43,.44,.75,0x9ea7a9)
 for(let y=4.3;y<13;y+=1.28)k.box(3,-5.4,.46,y,.86,.062,.87,0x7b8588)
 k.door(2,-14,0,{w:3.4,canopy:2.2,known:true,path:5});k.sign(2,-14,2.3,2.9,'산학연교육연구관 별관',.6);for(const s of [0,14,26])k.box(2,s,.1,0,4.6,4.4,.14,0x9aa2a4);back(k,0,10)}
// 28 약학대학: 회색 석재 5층, 동쪽 모서리 청록 유리 계단실, 남쪽 연두 세로 살
designs[28]=k=>{const H=19.4;std(k,H,'gray',{face:'wide',step:3.8,short:10,end:'sparse',cope:0xb9bcbb});const W=E(k,14);strip(k,15,-E(k,15)+1,E(k,15)-4,0,H+.6,'aqua/cwband/3.8',.35);strip(k,14,-W+.6,W-.6,0,H+.6,'gray/blank',.3);const L=E(k,12);for(let s=-L+4;s<L-2;s+=5.4){k.box(12,s,.35,3.8,.28,H-4,.6,(Math.round(s)%3)?0xd3d6d4:0x9fbf4f)}bands(k,12,-L,L,3.8,H-1,3.8,.16,0xd0d3d1,.5);k.mass(k.rect(15,-3,7,4,0),0,4,{all:'white/shop/4'},{cope:0xd8d9d5});k.door(15,2,4,{w:4,h:2.9,canopy:2,known:true,path:7});mark(k,15,5,H-2.4,'약학대학',NAVY,1.1);k.door(12,4,0,{w:5,canopy:3});back(k,18,0);back(k,6,2);k.door(9,0,0,{w:3,canopy:1.8,main:false})}
// 29~31 융합교육혁신센터: 흰 세로 루버와 주황 갈색 띠
designs[29]=k=>{const H=16;std(k,H,'white',{face:'blank',step:4,cope:0xd8d9d5});for(let j=0;j<4;j++){const W=E(k,j),n=Math.round(W*2/1.5);for(let f=0;f<4;f++)for(let i=0;i<n;i++)if((i*5+f*3)%7<4)k.box(j,-W+.75+i*W*2/n,.05,f*4+.7,.62,2.9,.12,0x4d5a60,glassBox);bands(k,j,-W,W,4,H-1,4,.06,0xc3c6c4,.1);k.box(j,0,.2,H-.7,W*2+.3,.7,.5,WHITE)}strip(k,0,-4,4,.2,3.8,'smoke/shop/3.8',.2);k.box(0,0,1.8,3.8,9,.35,3.4,0xc3c6c4);k.stairs(0,-7,7,3.6,1,0xc9c6bc,.4);k.door(0,0,.2,{w:6,h:3,canopy:0,known:true,path:9});k.sign(0,0,3.6,3.85,'융합교육혁신센터',.6,NAVY);k.door(2,4,0,{w:4,canopy:2.2});back(k,1,6)}
designs[30]=k=>{std(k,12.4,'orange',{face:'slit',step:4,short:10,cope:0xa8705c});strip(k,2,-E(k,2),-2,0,12.6,'sand/blank',.3);strip(k,2,2,4.6,.3,12,'smoke/cw/4',.35);k.door(2,3.3,.3,{w:3,canopy:1.8,known:true,path:5});strip(k,0,-9,9,4,8.2,'orange/blank',.6);k.box(0,0,.75,6.4,18.4,1.5,.4,0x8d5a3c);k.sign(0,0,1,6.75,'INNO-FACTORY',.85,'#f3efe6');strip(k,0,-7,7,.3,3.8,'smoke/shop/3.6',.2);k.door(0,3,.2,{w:3,canopy:0,main:false});k.door(3,0,0,{w:3,canopy:1.8,main:false})}
designs[31]=k=>{k.mass(k.p,0,8.2,{all:'sand/ribbon/4.1'},{cope:0xd8d9d5});k.door(2,0,0,{w:3,canopy:1.6,known:true,path:4});k.door(0,0,0,{w:3,canopy:1.6,main:false})}
// 32 인문대학(W7): 회백 석재 4층, 서쪽 짙은 가로 살과 회색 기둥 현관
designs[32]=k=>{const H=16;std(k,H,'granite',{face:'ribbon',step:3.9,short:17,end:'sparse',cope:0xd5d2c8,more:{1:'granite/ribbon/3.9',2:'granite/blank',11:'granite/blank'}});const W=E(k,0);k.louvers(0,-W+8,-W+24,5,9.6,.6,.35,0x5b6164);bands(k,0,-W,W,3.9,H,3.9,.2,0xdedbd2,.6);k.mass(k.rect(0,-4,10,5,0),4.6,8.6,{all:'slate/blank'},{cope:0x7f8688,soffit:0xa9adac});k.columns(0,[-3.2,.9,5.1,9.2],4.2,0,4.6,1,0x8d9496,false);k.door(0,3,0,{w:7,h:3.2,canopy:0,known:true,path:10});k.sign(0,3,5.15,5.8,'인문대학',1.3,'#f0eee8');mark(k,2,0,13,'W7',RED,2);bands(k,12,-E(k,12),E(k,12),3.9,H,3.9,.2,0xdedbd2,.6);mark(k,12,E(k,12)-6,13.2,'W7',RED,1.6);k.door(12,10,0,{w:5,canopy:3});k.door(1,-8,0,{w:4,canopy:2.6});back(k,10,0);back(k,9,0);k.door(5,0,0,{w:4,canopy:2.4})}
// 33 자연과학대학 1호관: 회갈색 콘크리트 격자 4층, 동남 모서리 청록 유리 탑
designs[33]=k=>{const H=15.6;std(k,H,'taupe',{face:'wide',step:3.8,short:14,end:'blank',cope:0xb3a596,pier:[5.2,.6,.6,0xb0a294],band:0xb8ab9d});for(const j of [7,6,0]){const W=E(k,j);k.box(j,0,.35,H-1,W*2+.6,1.1,.9,0xb8ab9d);for(let s=-W+2.6;s<W;s+=5.2)k.box(j,s,.05,.25,4.2,1,.1,0xaeb4b6)}const W=E(k,7);k.mass(k.rect(7,W-7,W+.6,1.6,-7),0,H+4,{all:'aqua/cwband/3.8'},{cope:0xb8ab9d});k.mass(k.rect(8,-1,E(k,8),4,-1),0,H+.4,{all:'beige/slit/3.8'},{cope:0xb8ab9d});k.sign(7,W-12,.9,H-1.1,'자연과학대학 1호관',1,RED);k.door(7,W-3.4,1.6,{w:4,h:3,canopy:2.4,known:true,path:9,steps:4});const g=k.rect(7,-5,4,4.4,0);k.mass(g,0,H+1.6,{all:'paint/blank'},{cope:WHITE});for(let j=0;j<4;j++){const w=E(k,j,g);for(let f=1;f<4;f++)for(const s of j?[0]:[-2.6,2.4])k.frame(j,s-1.1,s+1.1,f*3.9+.6,2,.3,.6,.25,0x3b4144,g);for(let f=1;f<4;f++)for(const s of j?[0]:[-2.6,2.4])k.box(j,s,.06,f*3.9+.8,1.8,1.6,.1,0x5a6d74,glassBox,g)}k.box(7,-.5,5.8,3.4,4.6,1.3,2.6,0x8b9296);k.door(7,-.5,4.4,{w:3,h:2.8,canopy:0,known:true,path:5});strip(k,7,4.2,13,4,H,'aqua/cwband/3.8',.5);k.box(7,8.6,.2,0,7,3.4,.2,0x5b5f60);k.door(6,0,0,{w:4,canopy:2.6});k.door(0,-6,0,{w:4,canopy:2.4});back(k,9,0);back(k,3,6)}
// 34 자연과학대학 2호관: 흰 4층 푸른 띠창, 갈색 벽돌 아랫단과 뚫린 계단 탑
// W4 자연과학대학 2호관. 네이버 2026-10 동쪽 중정, 카카오 북쪽 주차장.
designs[34]=k=>{
 const H=16
 k.mass(k.p,0,H,{all:[[1.32,'umber/blank'],[H,'white/ribbon/3.9']],0:'white/blank',1:'white/blank',2:'white/slit/3.9',12:'white/blank'},{cope:0xd8d9d5})
 // 동쪽 도로에서 안뜰로 오르는 계단. 경사 전환 구간을 따라 단마다 지면까지 내린다.
 {
  const len=Math.hypot(18,2.2),c=18/len,s=2.2/len,r=-Math.atan2(s,c)
  const at=(d,w=0)=>[-206-d*c-w*s,-116.4-d*s+w*c]
  const start=1.25,end=8.35,n=16,run=(end-start)/n
  const low=level(...at(start))+.11,high=level(...at(end))+.11
  const top=i=>lerp(low,high,(i+1)/n)
  for(let i=0;i<n;i++){
   const d=start+(i+.5)*run,[x,z]=at(d)
   const base=Math.min(level(...at(d,-2.4)),level(...at(d,2.4)),top(i))-.46
   k.part(x,z,base-k.y0,run+.018,top(i)-base,4.8,0xbebdb6,r)
  }
  platforms.push((x,z)=>{
   const a=x+206,b=z+116.4,d=-a*c-b*s
   if(d>=start&&d<end&&Math.abs(-a*s+b*c)<2.4)return top(Math.floor((d-start)/run))
  })
 }
 for(const j of [3,5,11,13]){
  const W=E(k,j),n=Math.round(W*2/4.3)
  for(let i=1;i<n;i++)k.box(j,-W+i*W*2/n,.07,1.32,.32,H-1.37,.16,0xc4c3bf)
  for(let f=0;f<4;f++)k.box(j,0,.08,1.27+3.9*f,W*2,.11,.21,0xb8b6af)
 }
 const W=E(k,12)
 // 북쪽 끝 계단실의 세 층 난간과 내부 유리
 strip(k,12,W-9,W-1,.15,15.4,'smoke/cwband/3.9',.23)
 for(let f=1;f<=3;f++){
  k.box(12,W-5,.83,f*3.9-.14,8.2,.22,1.73,0xb8b6b2)
  k.box(12,W-5,1.56,f*3.9,8.2,1.36,.28,0xe0ddd6)
  for(let s of [W-8.96,W-1.04])k.box(12,s,.82,f*3.9,.25,1.36,1.48,0xd5d3cd)
 }
 mark(k,12,-W+3,13.5,'W4',NAVY,1.35)
 gate(k,11,18,'',0xd8d9d5,8,4)
 k.door(12,W-5,.24,{w:3.4,canopy:0});k.door(3,0,0,{w:3.6,canopy:2.2})
 back(k,5,4);back(k,2,0)
}
// 35·36 자연과학대학 3·4호관
designs[35]=k=>{
 k.mass(k.p,0,7.5,{all:'cocoa/pair/3.75',0:'cocoa/blank',3:'cocoa/blank'},{cope:null,autoRoof:false})
 k.mass(k.p,7.5,19,{all:'cocoa/ribbon/3.75',0:'cocoa/blank',3:'cocoa/blank'},{cope:0x8b7166})
 for(const j of [1,2,4,5]){const W=E(k,j),n=Math.round(W*2/6);bands(k,j,-W,W,3.75,18.8,3.75,.12,0xe0ddd4,.4);for(let i=0;i<n;i++)for(let f=0;f<5;f++)k.box(j,-W+6*i+4,.35,f*3.75+.5,.9,.65,.5,0xc9cbca)}strip(k,4,-4,4,.2,20,'white/cwband/3.75',.5);gate(k,4,0,'자연과학대학 3호관',LINT,10,4.6);k.door(1,-10,0,{w:4,canopy:2.6});back(k,5,6);k.door(2,20,0,{w:3.4,canopy:2.2});mark(k,0,0,16,'W11-1','#e8e4da',1.5)}
designs[36]=k=>{
 const e=k.edge(11),W=e.L/2,at=(u,d)=>e.at(u-W,-d)
 const center=[...k.p.slice(1,11)],F=3.45,H=14.85
 // 십자형에서 북쪽 날개는 네 층이고 1층 북단에 두 칸이 열린다.
 k.mass(center,0,19,{all:'brick/pair/3.8',1:'brick/blank',3:'brick/blank',7:'brick/sparse/3.8'},{cope:0x99766b})
 k.mass([at(0,12.72),at(2*W,12.72),k.p[1],k.p[10]],0,F,{all:'brick/pair/3.45',0:'brick/blank'},{cope:null,autoRoof:false})
 k.mass([k.p[11],k.p[0],k.p[1],k.p[10]],F,H,{all:'brick/pair/3.8',0:'brick/sparse/3.8'},{cope:0xa78b81,roof:0xcecdc9,soffit:0xcac6bc,autoRoof:false})
 k.open([at(-.2,-.1),at(2*W+.2,-.1),at(2*W+.2,12.72),at(-.2,12.72)])
 for(const u of [.46,2*W-.46])for(const d of [.5,6.29,12.39]){
  k.mass(k.rect(11,u-W-.46,u-W+.46,.45-d,-.45-d),0,F,'brick/blank',{cope:null,autoRoof:false})
  ;(k.posts??=[]).push([...at(u,d),.62])
 }
 for(const j of [0,10]){
  const w=E(k,j)
  bands(k,j,-w,w,F,H,3.8,.11,0xdfd7c8,.19)
  for(let i=0;i<11;i++)k.box(j,(i-5)*3.85,.08,F,.46,H-F,.27,0x915f51)
 }
 const g=gateFrame(...at(0,9.37),e.r-Math.PI/2)
 const sy=level(...at(0,9.37))-g.y0+2.3
 g.put(0,0,sy,3.55,.48,.13,0xdfddd5)
 g.label(0,.085,sy+.24,3.19,.35,'통과높이 2.3M',{mode:'channel',color:'#353733',depth:.015,weight:700})
 for(let i=0;i<2;i++)for(let j=0;j<4;j++){
  const u=(j-1.5)*2.63,v=-2.7-i*5.4
  k.box(11,u,v,H+.18,2.53,.19,2.58,0x838d91)
  k.box(11,u,v,H+.37,2.44,.09,2.5,0x354556)
 }
 for(const j of [4,6])piers(k,j,6.6,.7,.3,19,0x8f5a4e)
 strip(k,8,-3,3,.2,19.8,'smoke/cwband/3.75',.35)
 gate(k,8,0,'자연과학대학 4호관',LINT,10,4.6)
 k.enter(8,0,0,{approach:10,known:true,path:6})
 k.door(9,4,0,{w:3.6,canopy:2.2});k.door(2,0,0,{w:3.4,canopy:2});back(k,3,-6);back(k,1,6)
}
// 37 자연사박물관: 공사 중(2026년 9월) — 회백 건물과 가림막
designs[37]=k=>{k.mass(k.p,0,13,{all:'granite/slit/4.3',0:'granite/sparse/4.3'},{cope:0xd5d2c8});for(let j=0;j<4;j++){const W=E(k,j);for(let s=-W+1.2;s<W;s+=2.4)k.box(j,s,4,0,2.36,3,.08,Math.round(s/2.4)%4?0xe3e6e6:0x5f86b4);for(let s=-W;s<=W;s+=3)k.box(j,s,1.1,0,.09,13.6,.09,0x9aa2a4);for(const y of [3.4,6.8,10.2])k.box(j,0,1.1,y,W*2,.08,.09,0x9aa2a4)}k.enter(0,0,4.2,{path:4});k.sign(0,0,.15,10.6,'자연사박물관',1.4,'#4b4f50')}
// 38~42 정심화국제문화회관: 은색 금속·타일 판, 푸른 유리 로비, 옥상 글자
designs[38]=k=>{std(k,6.4,'silver',{face:'blank',step:4,short:10,end:'cwband',cope:0xc3c6c4,more:{0:'azure/cwband/3.2'}});k.box(0,0,1.6,5.8,28,.7,3.6,0xd3d6d5);k.columns(0,[-12,-4,4,12],2.8,0,5.8,.5,0xd3d6d5);k.door(0,4,0,{w:7,h:3.2,canopy:0,known:true,path:9});k.enter(0,2.45,0,{known:true,path:5,approach:9});k.sign(0,4,3.45,5.8,'정심화국제문화회관',.7,NAVY);back(k,3,0)}
// 정심화홀 서측. u는 로비를 따라 남쪽, v는 정문 쪽이다.
// OSM 480654897의 면 경계와 두 지도 상공 사진을 맞췄다. 계단 높이와 조형물 세부는 사진 비례 추정.
function hallPlaza(k){
 const e=k.edge(1),at=e.at,[ox,oz]=at(0,0),c=Math.cos(e.r),s=Math.sin(e.r)
 const local=(x,z)=>[(x-ox)*c-(z-oz)*s,((x-ox)*s+(z-oz)*c)*e.sign]
 const width=u=>u< -31?24.3:u< -13.6?50.4:u< -9.3?44.8:u<21.1?56.5:45.6
 const limit=u=>u< -55?-.5:0
 const on=(u,v)=>u>=-60&&u<=32&&v>=limit(u)&&v<=width(u)
 const curve=u=>27-9*Math.tanh((u+12)/5)-7*Math.tanh((u-15)/4)
 const rise=.15,n=6,run=.37
 const top=(u,v)=>{
  const natural=level(...at(u,v))+.19
  const w=clamp((32-u)/5,0,1)*clamp((u+60)/8,0,1)*clamp((56.5-v)/5,0,1)
  const h=k.y0+.04-.022*v+clamp((-u-25)/30,0,1)*.38
  return lerp(natural,Math.max(natural,h),w)
 }
 const stair=(u,v)=>clamp(Math.floor((v-curve(u))/run)+1,0,n)
 const floor=(u,v,i=stair(u,v))=>{
  const h=top(u,v),g=level(...at(u,v))+.19
  if(u>27&&v>2.15&&v<5.85)return g
  return Math.max(g,h-i*rise*clamp((u+31)/12,0,1)*clamp((32-u)/5,0,1))
 }
 land.paved.push((x,z)=>on(...local(x,z)))
 platforms.push((x,z)=>{if(x< -114||x> -38||z<570||z>676)return
  const [u,v]=local(x,z)
  if(u>=27&&u<31.68&&Math.abs(v-4)<1.73)return lerp(riseAt(4),baseAt(4),Math.floor((u-27)/.52)/9)
  if(on(u,v))return floor(u,v)
 })
 // 각 단의 윗면과 수직면을 따로 만든다. 바닥과 보행 높이는 같은 곡선을 쓴다.
 const pts=[],uv=[],colors=[]
 const V=(u,v,i,dy=0)=>{const [x,z]=at(u,v);return [x,floor(u,v,i)+dy,z,u,v]}
 const quad=(a,b,d,f,t=1)=>{for(const q of [a,b,d,a,d,f]){pts.push(q[0],q[1],q[2]);uv.push(q[3]/6,q[4]/6);colors.push(t,t,t)}}
 for(const [lo,hi] of [[-60,-55],[-55,-31],[-31,-13.6],[-13.6,-9.3],[-9.3,21.1],[21.1,27],[27,32]]){
  const W=width((lo+hi)/2),start=lo===27?5.7:limit((lo+hi)/2),N=Math.ceil(hi-lo)
  for(let j=0;j<N;j++){
   const a=lerp(lo,hi,j/N),b=lerp(lo,hi,(j+1)/N)
   const bound=(u,i)=>i<0?start:i>=n?W:Math.min(W,curve(u)+i*run)
   for(let i=0;i<=n;i++){
    const A=bound(a,i-1),B=bound(b,i-1),C=bound(a,i),F=bound(b,i)
    if(C<=A&&F<=B)continue
    const m=i===0||i===n?18:1
    for(let l=0;l<m;l++){
     const row=(u,v,w,q)=>V(u,lerp(v,w,q/m),i)
     quad(row(a,A,C,l),row(b,B,F,l),row(b,B,F,l+1),row(a,A,C,l+1),m===1?.86:1)
    }
    if(i<n)quad(V(a,C,i),V(b,F,i),V(b,F,i+1),V(a,C,i+1),.54)
   }
   quad(V(a,W,n),V(b,W,n),V(b,W,n,-2),V(a,W,n,-2),.66)
  }
 }
 const tile=surface(512,512)
 tile.fillStyle='#d8d1c4';tile.fillRect(0,0,512,512)
 tile.fillStyle='#b9b3a9'
 for(let i=0;i<10;i++){tile.fillRect(i*51.2,0,1.1,512);tile.fillRect(0,i*51.2,512,1.1)}
 tile.fillStyle='#a6a29c';tile.fillRect(0,0,512,16);tile.fillRect(0,0,16,512)
 tile.fillStyle='#716f69';tile.fillRect(0,0,31,31)
 const map=texture(tile);map.wrapS=map.wrapT=T.RepeatWrapping
 const g=new T.BufferGeometry()
 for(const [key,arr,size] of [['position',pts,3],['uv',uv,2],['color',colors,3]])g.setAttribute(key,new T.Float32BufferAttribute(arr,size))
 g.computeVertexNormals()
 const pl=new T.Mesh(g,new T.MeshStandardMaterial({map,vertexColors:true,roughness:.92,side:T.DoubleSide}))
 pl.receiveShadow=true;model.add(pl)

 const box=(u,v,y,w,h,d,color,geo=cube)=>{const [x,z]=at(u,v);part(x,y,z,w,h,d,color,e.r,geo)}
 const block=(u,v,r)=>{(k.posts??=[]).push([...at(u,v),r])}
 // 남쪽의 통로와 광장 사이 단차. 화단 사이를 비워 두고 계단으로 잇는다.
 const riseAt=v=>floor(27,v),baseAt=v=>level(...at(36,v))+.15
 for(let i=0;i<9;i++){
  const u=27+(i+.5)*.52,h=lerp(riseAt(4),baseAt(4),i/9)
  box(u,4,h-1.35,.54,1.35,3.45,0xbcb7ae)
 }
 for(const [v,d] of [[1,2.3],[11.4,11.1],[27.5,19.9]]){
  const y=level(...at(31.3,v)),h=1.5+Math.max(0,.9-v/22)
  box(31.3,v,y-.7,5.1,h+.7,d,0xadaba2)
  box(31.3,v,y+h,5.26,.14,d+.16,0xcac5b8)
  for(let t=-d/2+.6;t<d/2;t+=1.2){
   const a=at(31.3,v+t)
   block(31.3,v+t,1.4)
   part(a[0],y+h+.1,a[1],4,.58,1.8,0x526e35,e.r,pole)
  }
 }
 // 열린 지붕 통로는 박물관 동벽과 회관을 잇는다. 아래는 걸어서 통과할 수 있다.
 const canopy=top(-33,10)+3.35
 for(let v=1;v<=23;v+=5.5){
  for(const u of [-35,-31.5]){
   const y=floor(u,v);box(u,v,y-.1,.16,canopy-y+.1,.16,0x345e80);block(u,v,.24)
  }
  box(-33.25,v,canopy,3.8,.15,.16,0xa6b9b9)
 }
 for(let i=0;i<8;i++){
  const a=(i+.5)*Math.PI/8,[x,z]=at(-33.25+1.91*Math.cos(a),12.25)
  const m=new T.Mesh(new T.BoxGeometry(.78,.075,24.5),new T.MeshStandardMaterial({color:0x77acaa,roughness:.33}))
  m.rotation.order='YXZ';m.rotation.set(0,e.r,Math.PI/2-a);m.position.set(x,canopy+.13+1.91*Math.sin(a),z)
  m.castShadow=true;model.add(m)
 }
 // 서편의 사각 기둥과 화단, 양팔 가로등
 for(const u of [-5.5,.5,6.5,12.5,18.5]){
  const v=53.8,y=floor(u,v)
  box(u,v,y-.15,1.65,6.15,1.08,0xd2cfc4);block(u,v,.94)
  for(const side of [-1,1])for(const b of [1.25,3.6])box(u,v+side*.55,y+b,1.08,1.94,.05,0x878686)
 }
 const ball=new T.SphereGeometry(.5,12,8)
 for(const [u,v] of [[-44,7],[-38,7],[-24,7],[-18,7],[-12,7],[26,18]]){
  const y=floor(u,v)
  box(u,v,y-.12,3.1,.32,3.1,0xb8b3a7);box(u,v,y+.19,2.88,.06,2.88,0x717c50)
  box(u,v,y,.3,3.8,.3,0x685540,pole);block(u,v,.43)
  for(const b of [-1,0,1])box(u+b*.67,v,y+2.4+(.7-Math.abs(b)*.62),3.3,2.9,3.9,b===0?0x546e37:0x627c49,ball)
 }
 for(const [u,v] of [[-26,15],[24,7],[25,31],[-6,50]]){
  const y=floor(u,v);box(u,v,y,.13,4.45,.13,0x8c9498,pole)
  box(u,v,y+4.3,.08,.08,2.16,0xa3aaac)
  for(const side of [-1,1]){
   box(u,v+side,y+3.99,.07,.37,.07,0x9fa5a6,pole)
   box(u,v+side,y+3.6,.57,.42,.57,0xf6efda,ball)
  }
 }
 for(const v of [19,25,31,37,43]){
  const y=floor(30,v)
  box(30,v,y+.36,.6,.12,2.2,0x8c6650)
  for(const d of [-.83,.83])box(30,v+d,y-.18,.52,.55,.21,0x676966)
 }
 // 은색 조형물의 양 날개와 중앙 구체. 사진에 보이지 않는 뒷면은 대칭으로 추정했다.
 const U=8,V0=36,y=floor(U,V0),metal=0xaab5bb
 box(U,V0,y-.22,7.8,.38,7.8,0x585b59)
 box(U,V0,y+.16,4.5,.25,3.6,0x9a9b94);block(U,V0,2.05)
 const xyz=(u,h,v=0)=>{const [x,z]=at(U+u,V0+v);return [x,y+h,z]}
 const [x,z]=at(U,V0)
 const orb=new T.Mesh(new T.SphereGeometry(1.17,24,16),new T.MeshStandardMaterial({color:0xcfd9df,metalness:.48,roughness:.21}))
 orb.position.set(x,y+4.15,z);orb.castShadow=true;model.add(orb)
 for(const side of [-1,1]){
  const line=[[.48,.4],[.75,2.3],[2.45,4.5],[2.86,6],[2.09,7.7],[.28,10.6]]
  for(let i=1;i<line.length;i++){
   const [a,h]=line[i-1],[b,H]=line[i]
   beam(xyz(side*a,h),xyz(side*b,H),.45,metal,.69)
   if(i>1)for(let j=0;j<3;j++){
    const u=side*lerp(a,b,j/3),t=lerp(h,H,j/3)
    beam(xyz(u,t),xyz(u+side*.52,t+.93,.23),.32,0xc6ced0,.47)
   }
  }
  beam(xyz(side*.67,.4),xyz(side*.32,3.18),.41,metal,.57)
 }
}
// 정심화홀 서쪽 로비. 유리 코너, 흰 금속 처마와 낮은 차양은 따로 둔다.
designs[39]=k=>{
 const W=E(k,1),H=10.2
 k.mass(k.p,0,H,{all:'wtile/blank',1:'azure/cw/3.4',2:'azure/cw/3.4'},{cope:0xd6d7d3,roof:0x557956,autoRoof:false})
 const e=k.edge(1),F=real.frame(e,k.y0)
 real.curtain(F,-W+.1,W-.1,[[.12,2.64,0],[2.64,4,0],[4,5.7,0],[5.7,7.35,0],[7.35,8.75,0]],{o:.13,pitch:1.7,floors:[0,4,8.75],frame:0xb7c5c8,wide:.062,deep:.12,shade:.84})
 k.box(1,0,.38,8.76,W*2+.6,1.57,1.25,0xe0e0da)
 k.box(1,0,.88,10.22,W*2+2,.24,2.05,0xe7e8e6)
 k.box(1,5,1.85,4.25,42,.42,4.1,0xd9dcd8)
 for(let u=-15;u<26;u+=5){
  k.box(1,u,3.55,-.16,.26,4.47,.26,0x375675)
  ;(k.posts??=[]).push([...e.at(u,3.55),.25])
 }
 for(const u of [7,-3,17])k.door(1,u,.19,{w:7.4,h:3.2,y:.16,canopy:0,known:true,path:0,approach:16})
 const logo=gateFrame(...e.at(0,0),e.r)
 logo.label(6,1.08,k.y0+9.54-logo.y0,14,.99,'정심화국제문화회관',{mode:'channel',weight:800,depth:.055,color:'#243b59'})
 hallPlaza(k)
}
// 남측 주차장과 서측 광장에서 모두 보이는 공연장 상부.
designs[40]=k=>{
 const H=19.8
 k.mass(k.p,0,H,{all:'silver/blank',0:'wtile/blank'},{cope:0xcbd0cf,roof:0x557b50,autoRoof:false})
 for(const j of [0,3]){
  const W=E(k,j)
  for(let y=1.6;y<H;y+=1.6)k.box(j,0,.042,y,W*2,.048,.06,0x979e9f)
  for(let s=-W+2.5;s<W;s+=2.5)k.box(j,s,.042,0,.046,H,.06,0x989f9e)
  const e=k.edge(j),g=gateFrame(...e.at(0,0),e.r)
  g.label(j===3?-6:0,.11,k.y0+H-1.52-g.y0,17.1,1.26,'정심화국제문화회관',{mode:'channel',depth:.08,weight:800,color:'#24334a'})
 }
 for(const s of [2,11])strip(k,0,s-.8,s+.8,1,13,'azure/slit/3',.15)
 strip(k,0,-15,-6,8,9.6,'azure/ribbon/2',.15)
 k.box(0,-6,.75,14,22,.52,1.9,0xe3e4df)
 k.door(0,8,0,{w:4,canopy:2.4,known:true,path:5,approach:9})
}

designs[41]=k=>{const H=19.55;k.mass(k.p,0,H,{all:'white/blank'},{cope:0xd4d7d2,roof:0x598053,autoRoof:false});for(let j=0;j<5;j++){const W=E(k,j),n=Math.round(W*2/.9);for(let i=0;i<=n;i++)k.box(j,-W+W*2*i/n,.07,0,.14,H,.18,0xc3c6c4)}k.box(3,6,.12,0,5,5.6,.16,0x7f888b);k.door(3,-6,0,{w:3.4,canopy:2,known:true,path:5});back(k,2,4)}
designs[42]=k=>{std(k,12,'wtile',{face:'ribbon',step:4,short:6,end:'aquaw',cope:0xd3d6d5,more:{1:'aquaw/cwband/4',0:'aquaw/cwband/4'}});k.door(4,0,0,{w:4,canopy:2.4,known:true,path:5});back(k,3,3)}
// 43 제1학생회관: 회색 세로 골판 3층, 흰 석재 상자, 청록 투명 지붕의 구름다리
designs[43]=k=>{const H=13;std(k,H,'slate',{face:'wide',step:4.2,short:10,end:'blank',cope:0x9aa1a3,more:{6:'granite/pair/4.2',7:'granite/pair/4.2',4:'granite/sparse/4.2'}});for(const j of [0,1,3]){const W=E(k,j),n=Math.round(W*2/.62);for(let i=0;i<n;i++)if(i%7<4||i%3===0)k.box(j,-W+.3+i*.62,.16,1.2+(i%5)*.35,.16,H-1.5-(i%4)*.4,.3,i%2?0x969da0:0x7d8588)}k.mass(k.rect(6,-E(k,6),E(k,6),.7,-10),H,H+1.8,{all:'granite/blank'},{cope:0xd5d2c8});strip(k,1,4,14,0,4.2,'smoke/shop/4.2',.4);k.door(1,9,.4,{w:4.6,h:3,canopy:2.4,known:true,path:6});k.sign(1,9,2.6,3.4,'제1학생회관',.8);k.door(6,-2,0,{w:4,canopy:2.4});k.door(7,4,0,{w:4,canopy:2.4});back(k,0,6)
 k.mass(k.rect(1,-20,-14.6,5,.4),0,3.6,{all:'brick/sparse/3.6'},{cope:0x8b7166});const a=k.edge(1).at(-18.4,.2),b=k.edge(1).at(-18.4,26);k.box(1,-18.4,7,4.4,3,.4,14,0xd8d3c6);k.box(1,-18.4,7,7.4,3.4,.12,14,0x7fc3b0,glassBox);for(const s of [-19.8,-17])for(let i=0;i<5;i++)k.box(1,s,1+i*3,4.8,.12,2.7,.12,0x7fa89c)}
// 44 제2학생회관: 흰 3층의 큰 아치 창과 검붉은 벽돌 계단탑
designs[44]=k=>{const H=13.6;std(k,H,'white',{face:'pair',step:4.4,short:10,end:'sparse',cope:0xd8d9d5});const W=E(k,0);k.arcade(0,-W+3,W-9,6,8.6,.7,.7,WHITE);for(const s of [-W+5.5])strip(k,0,-W+3,W-9,.4,8.2,'smoke/cw/4.2',.1);const t=k.rect(3,-5,5,2.2,-7);k.mass(t,0,H+3.4,{all:'cocoa/blank',3:'cocoa/slit/4.4'},{cope:0x7d6258});k.sign(3,2.6,.16,H+.6,'E5',1.9,'#e8e4da',t);k.door(0,-4,0,{w:6,h:3.2,canopy:3,known:true,path:8});k.sign(0,-4,3.1,3.4,'제2학생회관',.85);k.door(6,4,0,{w:4,canopy:2.4});back(k,9,4);k.door(5,0,0,{w:3,canopy:1.6,main:false})}
designs[45]=k=>{
 glasshouse(k,0,3.4,2.4,3)
 const w=E(k,2)
 for(let x=-w;x<=w;x+=1.59)k.box(2,x,.071,0,.068,3.47,.12,0x6a706d)
 for(const s of [-8.33,.1,8.53]){
  k.box(2,s,.18,2.27,1.09,1.07,.36,0xcfc9b9)
  k.box(2,s,.39,2.36,.45,.45,.059,0x414545,ball)
  for(let i=0;i<4;i++){
   const a=i*Math.PI/4
   k.brace(2,s-.44*Math.cos(a),2.81-.44*Math.sin(a),s+.44*Math.cos(a),2.81+.44*Math.sin(a),.49,.041,0x939184)
  }
 }
 // 바깥쪽 지붕의 열린 천창 네 곳
 const ridge=E(k,1)/3
 for(const s of [-11.4,-4.1,3.2,10.5]){
  k.profile(2,s-1.88,s+1.88,[[-ridge,5.78],[-ridge+1.72,6.1],[-ridge+1.72,6.15],[-ridge,5.83]],0xabc3c5)
  for(const a of [-1.85,0,1.85])k.box(2,s+a,-ridge+1.66,4.7,.054,1.44,.06,0x666d6f)
  k.box(2,s,-ridge+1.72,6.09,3.8,.09,.08,0x646c70)
 }
 k.enter(1,0,0,{path:2,approach:8})
}
// 46 청룡관(N5-2): 붉은 벽돌 4층, 박공 머리 현관탑과 큰 돌계단
designs[46]=k=>{redbrick(k,15.2,{face:'pair',step:3.7,short:16,end:'sparse',eave:1,band:0xb58c80});k.hip(k.p,15.2,3.2,0x4f5355,.5,1);const t=k.rect(1,-4.6,4.6,2.6,-3);k.mass(t,0,17.4,{all:'brick/slit/3.7',0:'brick/pair/3.7'},{cope:null});
 k.gable(t,1,17.4,2.76,0x4f5355,.56,0x96594b)
 for(const a of [-1,1]){
  const s=a*6.36,wing=k.rect(1,s-1.78,s+1.78,1.28,-4.35)
  k.mass(wing,12.8,16.65,'brick/pair/3.8',{cope:null,autoRoof:false})
  k.gable(wing,1,16.65,1.52,0x4f5355,.32,0x96594b)
  for(const b of [-1,1])k.brace(1,s,18.17,s+b*2.02,16.44,1.61,.29,WHITE)
  k.brace(1,0,20.16,a*5.16,17.06,3.17,.38,WHITE)
  k.box(1,a*2.98,3.62,0,.47,3.42,1.73,0xe0d8c8)
  k.brace(1,0,4.88,a*3.75,3.36,4.66,.29,WHITE)
 }
 k.pediment(1,-3.73,3.73,3.35,1.53,2.04,3.62,0x8d5347)
 k.stairs(1,-7,7,4,1,0xc4bdb0,.42);k.door(1,0,2.6,{w:4.6,h:3,canopy:0,known:true,path:12});for(let y=3.7;y<17;y+=3.7)k.box(0,0,.1,y-.3,9.2,.4,.3,0xd5c8ba,cube,t);back(k,3,0);k.door(2,0,0,{w:3,canopy:1.8,main:false})}
// 47 농업마이스터대학(E13): 흰·은색 판 2층, 푸른 창틀 띠
designs[47]=k=>{const H=8.6;std(k,H,'silver',{face:'ribbon',step:4.2,short:10,end:'blank',cope:0xd3d6d5});for(const j of [5,0,1,4]){const W=E(k,j);for(const y of [3.9,8])k.box(j,0,.12,y,W*2,.4,.24,0x7fa6c2);for(let s=-W+3;s<W;s+=3)k.box(j,s,.05,0,.05,H,.06,0xb3babc)}strip(k,5,4,9,.2,H+.8,'azure/cwband/4.2',.4);k.door(5,6.5,.4,{w:4,h:2.9,canopy:2.6,known:true,path:6});k.sign(5,-6,.16,H-1.4,'충남농업마이스터대학',.9,NAVY);mark(k,0,-6,H-1.8,'E13',RED,1.2);back(k,1,6)}
// 48 언어교육원: 흰 타일 고층과 청록 유리, 문화회관으로 이어지는 흰 다리
designs[48]=k=>{const H=30.4;k.mass(k.p,0,H,{all:'wtile/pair/3.8',2:'aqua/cwband/3.8',8:'wtile/ribbon/3.8',0:'wtile/ribbon/3.8',3:'aqua/cwband/3.8',4:'aqua/cwband/3.8',5:'aqua/cwband/3.8',6:'aqua/cwband/3.8',7:'aqua/cwband/3.8'},{cope:0xd8dad8});for(const j of [8,0])bands(k,j,-E(k,j),E(k,j),3.8,H-1,3.8,.14,0xcfd4d4,.3);bands(k,2,-E(k,2),E(k,2),3.8,H-1,3.8,.25,WHITE,.6);k.box(8,-10,5,8,4.2,3.4,10,0xe6e6e1);k.box(8,-10,5,9,4.3,1.5,9.6,0x7fb3b8);k.columns(8,[-10],8.6,0,8,.9,0xd8dad8);k.sign(8,6,.16,H-2.4,'국제언어교육원',1.5,NAVY);k.door(8,2,0,{w:5,h:3.1,canopy:3,known:true,path:7});k.door(0,0,0,{w:4,canopy:2.4});back(k,9,4)}
// 49 골프학습장: 초록 지붕 타석동과 높은 그물
designs[49]=k=>{k.open(k.p);const W=E(k,3),q=k.rect(1,-E(k,1)+1,E(k,1)-1,-.6,-8);k.mass(q,0,4.4,{all:'silver/ribbon/4.4',2:'dark/hall/4.4'},{cope:null});k.gable(q,0,4.4,1.8,0x4f8a5f,.8);const N=(j)=>{const w=E(k,j),n=Math.max(2,Math.round(w*2/11));for(let i=0;i<=n;i++)k.box(j,-w+w*2*i/n,-.3,0,.34,16,.34,0x6f8f7a);for(const y of [5,10,15.8])k.box(j,0,-.3,y,w*2,.07,.07,0x6f8f7a);const e=k.edge(j),[x,z]=e.at(0,-.3),m=new T.Mesh(new T.PlaneGeometry(w*2,15.6),new T.MeshStandardMaterial({color:0x4f8a5f,transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false}));m.position.set(x,k.y0+8,z);m.rotation.y=e.r;model.add(m)};for(const j of [3,4,5])N(j);k.sign(1,0,-.4,3.2,'골프학습장',.8);k.enter(1,0,-.6,{w:3,path:5})}
// 50 농업생명과학대학 1호관(E10-1): 붉은 벽돌 4층, 맨 위 아치창, 막힌 벽돌 탑
designs[50]=k=>{const face={all:'brick/pair/3.8'}
 for(let j=0;j<k.p.length;j++)if(E(k,j)<6.5)face[j]='brick/blank'
 k.mass(k.p,0,15.6,face,{autoRoof:false,roof:0xd6d5ca,cope:0x9a7468})
 for(const j of [3,19,16,10,8,6]){const W=E(k,j),n=Math.floor(W*2/3.4);for(let i=0;i<n;i++){const s=(i-(n-1)/2)*3.4;k.box(j,s,.08,12,1.7,1.3,.12,0x4d5a60,glassBox);k.box(j,s,.08,13.25,.85,.8,.07,0x4d5a60,ball)}k.box(j,0,.14,11.2,W*2,.35,.24,0xd5c8ba)}k.mass(k.rect(5,-E(k,5)-.4,E(k,5)+.4,.6,-6),0,18.4,{all:'brick/blank'},{cope:0x9a7468});gate(k,3,4,'농업생명과학대학 1호관',LINT,11,4.8);k.door(19,0,0,{w:4,canopy:2.6});k.door(8,4,0,{w:3.6,canopy:2.2});back(k,16,10);back(k,10,0);mark(k,1,0,13,'E10-1','#e8e4da',1.4)
 const e=k.edge(3),g=gateFrame(...e.at(0,0),e.r)
 g.label(6.85,.2,k.y0-g.y0+14.81,12.8,.82,'농업생명과학대학 1호관',{mode:'channel',color:'#e6e3db',depth:.09,weight:700})
 g.label(15.05,.2,k.y0-g.y0+14.81,3.26,1.08,'E10-1',{mode:'channel',color:'#f2efe8',depth:.09,weight:700})
 for(let i=0;i<13;i++){
  k.box(3,(i-6)*2.53,-7,15.96,2.48,.18,5.6,0xabaeab)
  k.box(3,(i-6)*2.53,-7,16.14,2.39,.066,5.46,0x2f4053)
 }
 for(const [x,z] of [[542.5,-48.2],[550.8,-61],[559.3,-73.8],[567.8,-86.6]]){
  for(let i=-2;i<=2;i++){
   part(x+2.64*i,k.y0+16.01,z,2.59,.17,5.54,0x989e9e)
   part(x+2.64*i,k.y0+16.18,z,2.5,.07,5.42,0x30455a)
  }
 }
}
// 51 도서관 별관(창조학술정보관). 브이월드 16방향·상공, 카카오 로드뷰 cnu-51 대조.
// 경사 대지(서측 광장 32.5m ~ 동측 도로 37.5m)에 맞춰 어두운 유리 커튼월과 불규칙 리듬의 검은 수직 루버,
// 둥근 모서리의 흰 상부 매스, 옥상 CNU 글자·태양광·설비, 동측 소나무 군락 및 북측 장애인 주차 구획을 구현한다.
designs[51]=k=>{
 const e5=k.edge(5),e9=k.edge(9),e14=k.edge(14),e16=k.edge(16)
 const H1=7.0,H2=11.4,lo=-4.2
 const darkFin=0x262b2f,frameCol=0x373f44,whiteClad=masonry('ashlar',0xe5e6e1),copeCol=0xd6d8d4
 const roofSkin=plain(0xc7c2b0,.92,0)
 // 하부 2층 규모 암회색 유리·루버 본체(서측 낮은 광장 지면까지 -4.2m 연장)
 k.mass(k.p,lo,H1,{all:null},{autoRoof:false,cope:null,roof:0xc7c2b0})
 const glassRows=[[lo,lo+3.6,0],[lo+3.6,lo+4.2,1,.62],[lo+4.2,2.2,2],[2.2,2.85,1,.62],[2.85,H1-.45,2],[H1-.45,H1,1,.68]]
 for(let j=0;j<k.p.length;j++){
  const e=k.edge(j),f=real.frame(e,k.y0),L=e.L/2
  if(e.L<.3)continue
  real.curtain(f,-L,L,glassRows,{o:-.16,pitch:Math.min(1.35,e.L/Math.max(1,Math.round(e.L/1.3))),floors:[lo,lo+4.2,2.85],frame:frameCol,deep:.16,shade:.78})
  // 상부 밝은 석재 두겁과 하부 기단 띠
  real.bar(f,0,-.02,H1,e.L+.16,.24,.46,copeCol)
  real.bar(f,0,-.06,lo,e.L+.14,1.1,.42,0xbcbab2)
  // 외곽을 감싸는 리듬감 있는 검은 수직 알루미늄 루버(로드뷰 cnu-51 대조)
  if(e.L>2.2){
   const n=Math.max(2,Math.round(e.L/1.05))
   for(let i=0;i<=n;i++){
    const s=-L+e.L*i/n
    const h=Math.sin(j*13.7+i*4.3)*43758.5453,frac=h-Math.floor(h)
    // 남·동측은 촘촘하고 서측 입구부는 약간 열어 리듬감을 준다
    if(j===16&&Math.abs(s+2)<3.4)continue
    const w=frac<.25?.38:frac<.6?.22:.12
    const d=frac<.3?.56:.38
    real.bar(f,s,.2,lo+.4,w,H1-lo-.45,d,frac<.5?darkFin:0x32383d)
   }
  }else{
   // 둥근 모서리 구간에도 얇은 수직 핀 유지
   real.bar(f,0,.18,lo+.4,.14,H1-lo-.45,.36,darkFin)
  }
 }
 // 상부 둥근 모서리 흰색 매스(남·서측 옥상 위, 브이월드 cnu51-top & 로드뷰 cnu-51 대조)
 {
  const at5=(s,o)=>e5.at(s,o)
  const upPoly=[at5(-13.8,-1.2),at5(14.5,-1.2),at5(14.5,-7.5),at5(2.5,-7.5),at5(2.5,-13.6),at5(-7.8,-13.6),at5(-14.6,-5.8)]
  k.mass(upPoly,H1,H2,{all:null},{autoRoof:false,cope:null,roof:0xd8dad6})
  for(let j=0;j<upPoly.length;j++){
   const e=k.edge(j,upPoly),f=real.frame(e,k.y0),L=e.L/2,holes=[]
   const n=Math.floor(e.L/4.2)
   if(e.L>6)for(let i=0;i<n;i++){
    const sx=-L+(i+.5)*e.L/n
    holes.push([sx-.72,sx+.72,H1+1.35,H1+2.85,[H1+2.35]])
   }
   real.wall(f,-L,L,H1,H2+.3,holes,{skin:whiteClad,inset:.24,floor:4.4})
   real.bar(f,0,-.06,H2+.3,e.L+.16,.14,.44,0xeef0ec)
  }
  // 상부 흰 매스 서측 지붕 태양광 모듈(브이월드 cnu51-top 확인)
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){
   const [sx,sz]=at5(-7.5+c*1.35,-7.2-r*1.55)
   part(sx,k.y0+H2+.18,sz,1.24,.12,1.38,0x2e4a66,e5.r)
  }
  // L자 안쪽 옥상 공조 설비(냉각기·배관, 브이월드 cnu51-top 확인)
  for(let i=0;i<4;i++){
   const [hx,hz]=at5(4.8+i*2.2,-10.2)
   part(hx,k.y0+H1+.05,hz,1.7,1.25,2.4,0x9ea5a7,e5.r)
   part(hx,k.y0+H1+1.3,hz,1.2,.08,1.2,0x495357,e5.r,pole)
  }
 }
 // 옥상 바닥의 대형 'CNU' 글자(브이월드 cnu51-top·cnu67-top 확인)
 {
  const [cx,cz]=e5.at(-1.2,-20.2)
  const cv=surface(512,256)
  cv.fillStyle='#c7c2b0';cv.fillRect(0,0,512,256)
  cv.fillStyle='#3c4246';cv.font='900 185px sans-serif';cv.textAlign='center';cv.textBaseline='middle';cv.fillText('CNU',256,134)
  const m=new T.Mesh(new T.PlaneGeometry(11.5,5.8),new T.MeshStandardMaterial({map:texture(cv),roughness:.92,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}))
  m.rotation.set(-Math.PI/2,0,e5.r,'YXZ');m.position.set(cx,k.y0+H1+.05,cz);m.receiveShadow=true;model.add(m)
 }
 // 출입구: 동측 도로(e9) 부출입구 + 서측 선큰광장(e16) 주출입구 + 남측(e5) 보조 출입구
 k.door(16,-2,.05,{w:4.8,h:3.1,canopy:0,known:true,path:8,trim:darkFin})
 k.door(9,-4,.05,{w:4.2,h:3.0,canopy:2.2,main:false,trim:darkFin,color:0x394045})
 k.door(5,4,.05,{w:3.6,h:2.9,canopy:1.8,main:false,trim:darkFin,color:0x394045})

 // 창조학술정보관 주변 지형지물: 동측 소나무 군락·벽돌 보도·볼라드(로드뷰 cnu-51) + 북측 장애인 주차열(브이월드 cnu51-top)
 land.extra.push(()=>{
  // 동측·남동측 모서리 적송(소나무) 군락(로드뷰 cnu-51에서 확인된 키 큰 소나무 9주)
  const pines=[
   ...[-9,-4.5,0,5,9.5].map(s=>[...e9.at(s,3.2),9.2+Math.abs(Math.sin(s))*2.6]),
   ...[9,13.5,17].map(s=>[...e5.at(s,3.4),8.8+Math.abs(Math.cos(s))*2.2]),
   [...e9.at(13,2.6),10.4]
  ]
  const foliage=new T.MeshStandardMaterial({map:leafTexture(true),alphaTest:.42,side:T.DoubleSide,vertexColors:true,roughness:.95})
  matte(foliage)
  const crowns=new T.InstancedMesh(crownGeometry('pine'),foliage,pines.length)
  pines.forEach(([x,z,h],i)=>{
   const y=level(x,z)
   part(x,y-.1,z,.28,h*.7,.28,0x6e4c3a,0,pole)
   for(let j=0;j<4;j++){
    const a=i*1.7+j*1.65
    beam([x,y+h*(.56+j*.04),z],[x+Math.cos(a)*h*.16,y+h*(.7+j*.03),z+Math.sin(a)*h*.16],.095,0x664835)
   }
   dummy.position.set(x,y,z);dummy.rotation.set(0,i*2.1,0);dummy.scale.set(.68*h,h,.68*h);dummy.updateMatrix()
   crowns.setMatrixAt(i,dummy.matrix);crowns.setColorAt(i,new T.Color(i%2?0x8ea98a:0xa3ba98))
  })
  crowns.castShadow=crowns.receiveShadow=true;model.add(crowns)
  // 동측 화단 관목띠 & 남서 광장 진입부 스테인리스 볼라드(로드뷰 cnu-51 확인)
  for(let s=-11;s<=12;s+=1.2)bushes.push([...e9.at(s,1.8),.78,1.08])
  for(let s=6;s<=15;s+=1.2)bushes.push([...e5.at(s,1.8),.72,1.02])
  for(let i=0;i<5;i++){
   const [bx,bz]=e5.at(-16.5-i*1.8,3.2),by=level(bx,bz)
   part(bx,by,bz,.16,.76,.16,0x8c9396,0,pole)
   part(bx,by+.64,bz,.17,.08,.17,0x343a3d,0,pole)
  }
  // 북측(e14 앞) 주차 열(브이월드 cnu51-top 확인: 12면 + 좌측 장애인 구획 3면 + 바퀴 멈춤턱)
  const g14=gateFrame(...e14.at(0,0),e14.r)
  g14.apron({u:[-14,14],v:[1.2,7.2],roads:[],side:'#5c5f62',tile:[14,6],draw:({c})=>{
   const pitch=2.55
   for(let i=0;i<10;i++){
    const u=-12.8+i*pitch,isDis=i>=7
    if(isDis){
     c.fillStyle='#326a96';c.fillRect(u,1.5,pitch,5.1)
     c.fillStyle='#f4f4f0';c.font='1.6px sans-serif';c.textAlign='center';c.fillText('♿︎',u+pitch/2,4.4)
    }
    c.strokeStyle='#efeee6';c.lineWidth=.11;c.strokeRect(u,1.5,pitch,5.1)
   }
  }})
  for(let i=0;i<10;i++){
   const u=-12.8+(i+.5)*2.55
   for(const du of [-.55,.55]){
    const [bx,bz]=e14.at(u+du,2.2),by=level(bx,bz)+.23
    part(bx,by,bz,.5,.12,.16,0x3a3b38,e14.r)
    part(bx,by+.12,bz,.22,.014,.165,0xdfb03a,e14.r)
   }
  }
 })
}
// 52 박물관(N8): 창이 거의 없는 흰 벽, 푸른 창틀 띠, 검은 격자 유리와 원뿔 지붕창
designs[52]=k=>{const H=12;std(k,H,'paint',{face:'blank',step:4,short:8,cope:WHITE,more:{2:'smoke/cw/3',8:'paint/sparse/4'}});for(const j of [0,9,8,4]){const W=E(k,j);k.box(j,0,.25,4.6,W*2,.35,.6,0x6f8f8a)}k.mass(k.rect(0,-E(k,0)+.4,E(k,0)-.4,1.4,-8),5,H+1.4,{all:'paint/blank'},{cope:WHITE,soffit:0xdedfda});strip(k,4,-8,8,2,8,'azure/slit/3',.2);const at=(s,o)=>k.edge(8).at(s,o);for(const [s,o] of [[-10,-12],[2,-12]]){const [x,z]=at(s,o);put(x,k.y0+H+1.6,z,new T.ConeGeometry(3.4,3.2,20),0x9fc3c6,0,{transparent:true,opacity:.85,roughness:.2});part(x,k.y0+H-.1,z,7,.3,7,0xb9bcbb,0,pole)}k.box(2,0,3,4,14,.5,6,WHITE);k.columns(2,[-6,6],5.4,0,4,.6,WHITE);k.door(2,0,0,{w:6,h:3.1,canopy:0,known:true,path:9});k.sign(2,0,6.1,4.05,'충남대학교 박물관',.8,'#3b4347');back(k,9,-8);back(k,6,3)}
// 53 법학전문대학원: 주황 벽돌과 흰 틀 유리 6층, 낮은 석재 동, 은색 캐노피
// 법학전문대학원. 서편 기둥 안으로 진입하고 바깥으로 나온다. 표지에 적힌 통과높이는 3.6m다.
designs[53]=k=>{
 const e=k.edge(4),W=e.L/2,at=(u,d)=>e.at(u-W,-d)
 const H=23.6,F=4.43
 const main=[...k.p.slice(0,6),at(69.6,0),...k.p.slice(8)]
 const low=main.slice()
 low[3]=at(9.5,16.82);low[4]=at(9.5,0)
 k.mass(low,0,F,{all:'orange/wide/4.4',3:'brick/blank',4:'blush/wide/4.4'},{cope:null,autoRoof:false})
 k.mass(main,F,H,{all:'orange/wide/3.83',3:'orange/sparse/3.83',4:'orange/ribbon/3.83'},{cope:0xe3dfd6,roof:0x658463,soffit:0xc5c2ba,autoRoof:false})
 k.open([at(-.2,-.2),at(9.5,-.2),at(9.5,17.2),at(-.2,17.2)])
 for(const d of [.7,8.3,15.9]){
  k.mass(k.rect(4,.18-W,1.52-W,-d+.6,-d-.6),0,F,'orange/blank',{cope:null,autoRoof:false})
  ;(k.posts??=[]).push([...at(.85,d),.84])
 }
 for(let d=-1;d<17;d+=1){
  const y=level(...at(1.7,d))-k.y0
  k.box(4,1.55-W,-d,y-.25,.42,1.13,1.02,0xbeb9ad)
  k.box(4,1.55-W,-d,y+.87,.47,.07,1.03,0xd6d3ce)
 }
 const g=gateFrame(...e.at(0,0),e.r)
 const clearance=level(...at(4,0))-g.y0+3.69
 g.put(4-W,.19,clearance,3.14,.53,.09,0xeeeae2)
 g.label(4-W,.25,clearance+.26,2.88,.33,'통과높이 3.6M',{mode:'channel',color:'#2b3035',depth:.014,weight:700})
 for(const u of [2.9,5.1])g.put(u-W,.17,clearance+.51,.035,Math.max(.06,k.y0+F-g.y0-clearance-.51),.04,0x4a5053)
 // 저층 강의실과 본관 사이의 연결부
 k.mass([at(51.2,-12),k.p[6],k.p[7],at(69.9,-12)],0,8.5,{all:'orange/blank',3:'orange/wide/4.25'},{cope:0xdcdad4,roof:0x626260,autoRoof:false})
 k.mass(k.rect(4,52-W,69.5-W,12,0),3.94,5.45,'blush/blank',{soffit:0xaba9a4,cope:0xe1dfda,roof:0xacb5ae,autoRoof:false})
 k.open(k.rect(4,50.7-W,70.7-W,12,.001))
 for(const d of [2,10])k.box(4,53-W,d,0,.78,4,.78,0xb5815e)
 // 현관은 주차장과 마주보는 남쪽 중앙에 있다.
 for(let u=9;u<=49;u+=8)k.box(4,u-W,.19,F,.43,H-F,.44,0xb77b58)
 strip(k,4,25-W,36-W,0,H+.7,'aquaw/cwband/3.85',.37)
 for(const u of [25,28.67,32.33,36])k.box(4,u-W,.58,4,.32,H-3.25,.61,0xe3dfd6)
 for(let h=4;h<=H;h+=3.86)k.box(4,30.5-W,.52,h,11.4,.27,.84,0xd9d9d4)
 k.mass(k.rect(4,13-W,25-W,1.3,0),0,8.5,'blush/wide/4.25',{cope:null,autoRoof:false})
 g.label(19-W,1.42,k.y0+7.52-g.y0,8.6,1.18,'법학전문대학원',{mode:'channel',sub:'CNU LAW SCHOOL',color:'#bc995a',subColor:'#bc995a',depth:.065,weight:800,mainPx:125,subPx:50})
 k.box(4,30.5-W,3,4.16,10.6,.18,5.85,0x85a9b5,glassBox)
 for(const u of [25.3,27.9,30.5,33.1,35.7])k.box(4,u-W,3,4.1,.17,.26,5.9,0xd6d9d8)
 k.box(4,30.5-W,5.9,4.07,10.65,.39,.2,0xe7e7e2)
 for(const u of [26.6,34.4]){
  k.box(4,u-W,3.6,0,.26,3.2,.26,0x858e90,pole)
  for(const t of [-1,1])k.brace(4,u-W,2.48,u-W+t*1.12,4.17,3.6,.19,0x9b9fa1)
 }
 k.door(4,30.5-W,.52,{w:7.3,h:3.4,steps:true,canopy:0,known:true,path:9,approach:16})
 k.door(4,11.1-W,.05,{w:2.55,canopy:0,path:3})
 back(k,10,0);back(k,2,-6)
}
// 대학본부(E7). 광장 쪽 도로와 서측 현관, 후면 주차장은 한 대지에 있다.
// 동쪽 산비탈을 그대로 보간하면 네 모서리의 표고차가 11m를 넘는다.
land.forecourts.push([54,0,19,31,34],[54,2,16,22,22])
designs[54]=k=>{
 const saved=seed
 const W=E(k,0),D2=2*E(k,1),e=k.edge(0),at=e.at,F=real.frame(e,k.y0)
 const stone=0xdecfc7,trim=0xedeae5,metal=0x3a353a,glass=0x455961
 const skin=real.granite(stone),rear=real.granite(0xe1e0da)
 const f=(j)=>real.frame(k.edge(j),k.y0)
 const r=(s,o,y,w,h,d,c)=>real.bar(F,s,o,y,w,h,d,c)
 const local=(x,z)=>{const [a,b]=at(0,0),u=x-a,v=z-b
  return [u*Math.cos(e.r)-v*Math.sin(e.r),(u*Math.sin(e.r)+v*Math.cos(e.r))*e.sign]}
 // 지붕과 기단. 전면은 1·2층의 기둥과 3층의 얇은 곡면 받침을 나눈다.
 const shell=k.rect(0,-W+.45,W-.45,-1.78,-D2+.35)
 k.mass(shell,0,.45,'granite/blank',{cope:null,autoRoof:false})
 k.mass(k.p,12.26,13.96,'blush/blank',{cope:null,roof:0xd5d5cf,soffit:0xc8c3bf,autoRoof:false})
 k.mass(k.rect(0,-W,W,0,-5.8),8.08,9.16,'blush/blank',{cope:null,autoRoof:false,roof:stone,soffit:0xbcb5af})
 const pitch=(W-.9)/12
 for(const j of [0,2]){
  const frame=f(j),front=j===0,o=front?-1.78:-.35,windows=[]
  for(let i=0;i<24;i++){
   const s=(i-11.5)*pitch
   for(let floor=0;floor<3;floor++){
    if(front&&floor===0&&Math.abs(s)<4)continue
    if(!front&&(Math.abs(s)<2.6||floor===0&&s<0&&s>-8))continue
    const y=[1.62,5.56,9.62][floor],w=front?.76:.81
    windows.push([s-w,s+w,y,y+1.86,[y+1.42]])
    real.bar(frame,s,o-.17,y,.053,1.86,.09,0x39383a)
   }
  }
  real.wall(frame,-W+.45,W-.45,.39,12.3,windows,{skin:front?skin:rear,o,inset:.22,depth:.37,floor:4})
  real.soft(frame,-W+.45,W-.45,12.25,11.4,o+.01,.5)
  if(!front)continue
  real.soft(frame,-W+.45,W-.45,8.06,7.21,o+.01,.46)
  for(let i=-12;i<=12;i++){
   const s=i*pitch
   if(i%2===0&&i!==0)r(s,-.94,.35,.57,7.73,1.75,stone)
   k.profile(0,s-.105,s+.105,[[-1.79,8.86],[-.65,8.86],[-.63,9.54],[-.57,10.1],[-.44,10.65],[-.21,11.18],[.08,11.66],[.22,11.89],[.22,12.28],[-1.79,12.28]],trim)
  }
  // 가로 석재 줄눈은 창 사이에만 둔다.
  for(const y of [.96,3.68,4.26,4.84,7.68,9.39,11.81,12.05])
   for(const side of [-1,1]){
    const a=y<4.25?4.44:0,b=W-.46
    r(side*(a+b)/2,o+.01,y,b-a,.019,.019,0xb7aba5)
   }
  for(const [y,h] of [[8.08,1.08],[12.26,1.7]]){
   for(let i=1;i<3;i++)r(0,.012,y+i*h/3,W*2,.017,.02,0xb7aba5)
   for(let i=1;i<72;i++)r((i-36)*W/36,.013,y,.015,h,.018,0xbeb1ab)
  }
 }
 // 남·북쪽 짧은 면은 숲 쪽을 막고 광장 쪽에 옆문과 창을 둔다.
 for(const j of [1,3]){
  const dir=j===1?-1:1,L=E(k,j),holes=[]
  for(const y of [5.56,9.62])for(const s of [dir*4.35,dir*8.1])holes.push([s-.78,s+.78,y,y+1.86,[y+1.42]])
  real.wall(f(j),-L+.3,L-.3,-.25,12.31,holes,{skin,o:-.52,inset:.22})
  k.box(j,-dir*4.3,-.19,-.15,14.82,14.16,.82,stone)
  k.door(j,dir*6.1,-.49,{w:2.6,y:.27,h:2.95,canopy:1.94,color:metal,main:false})
  for(const s of [5.65,8.86])k.profile(j,dir*s-.11,dir*s+.11,[[-.6,9.12],[-.16,9.12],[-.14,10.36],[.1,11.4],[.23,12.3],[-.6,12.3]],trim)
 }
 // 회색 옥탑과 남쪽 설비, 동측 유리 승강기와 부출입구
 k.mass(k.rect(0,-1,11,-10,-22.6),13.94,16.63,'gray/blank',{roof:0xbebfbb,cope:0xd5d3cf,autoRoof:false})
 for(const s of [29,31,33]){r(s,-17,13.96,1.52,1.1,2,0xc1c0b8);r(s,-17,15.06,1.12,.07,1.42,0x747476)}
 const tower=k.rect(2,-1.95,1.95,2.4,-.34)
 for(const j of [0,1,3]){
  const edge=k.edge(j,tower),half=edge.L/2
  real.curtain(real.frame(edge,k.y0),-half,half,Array.from({length:10},(_,i)=>[i*1.58+.12,(i+1)*1.58+.12,2]),{pitch:1.95,frame:0x929d9f,shade:.67,floors:[0,4,8,12]})
 }
 k.box(2,0,1.04,15.92,4.1,.19,2.98,0x888e91)
 k.door(2,-5,-.32,{main:false,y:.27,w:3,h:2.68,canopy:2.2,color:0x839899})
 // 정면 계단과 경사로. 옆문이 대표 출입구를 덮어쓰지 않도록 서쪽만 지정한다.
 k.open(k.rect(0,-W+.2,W-.2,.25,-1.79))
 k.door(0,0,-1.73,{w:8.52,pairs:4,h:2.95,y:.87,canopy:0,trim:metal,main:false})
 k.enter(0,0,-1.35,{known:true,path:0,approach:16})
 r(0,1.88,4.91,11.8,.51,7.6,metal)
 for(const y of [4.88,5.42])r(0,1.88,y,12.02,.09,7.8,0x27232b)
 for(const s of [-4,0,4])for(const o of [.5,3.95])r(s,o,4.855,.31,.035,.31,0xe6e4de)
 k.columns(0,[-5.07,5.07],4.46,0,4.94,.61,metal,false)
 r(0,.9,-.17,10.62,1.04,5.32,0xb4ada5)
 for(let i=1;i<=4;i++){
  const h=.87-i*.145,o=3.56+(i-.5)*.37
  r(0,o,-.15,9.5,h+.15,.38,0xb5b1ad)
  r(0,o+.16,h-.034,9.5,.034,.054,0xe7e3df)
 }
 for(const [o,h] of [[3.24,.88],[5.44,.277]])r(0,o,h,8.7,.025,.32,0xe1b339)
 r(-2.8,1.29,.878,.32,.026,3.62,0xe1b339)
 k.ramp(0,-15.5,-5.3,2.26,.87,1.85,0xc9c4bc)
 platforms.push((x,z)=>{
  const [s,o]=local(x,z)
  if(o< -1.78||o>5.04||Math.abs(s)>5.31)return
  if(o<=3.56)return k.y0+.87
  if(Math.abs(s)<4.75)return k.y0+.87-.145*Math.ceil((o-3.56)/.37)
 })
 // 진청색 채널 문자. 위치와 자폭은 남서·북서 근접 사진 비례.
 const letter=(j,x,y,char,h)=>{
  const frame=f(j),ink=0x193b60
  const glyph={
   '대':[[0,0,.42,0],[0,0,0,.88],[0,.88,.42,.88],[.58,0,.58,1],[.58,.49,.86,.49],[.86,0,.86,1]],
   '학':[[.08,.78,.58,.78],[.24,.97,.42,.97],[.75,.42,.75,1],[.75,.69,.96,.69],[.1,.28,.76,.28],[.76,.28,.76,0]],
   '본':[[.18,.98,.18,.61],[.76,.98,.76,.61],[.18,.8,.76,.8],[.18,.61,.76,.61],[.47,.6,.47,.44],[.04,.44,.91,.44],[.16,.26,.16,.03],[.16,.03,.82,.03]],
   '부':[[.16,1,.16,.52],[.78,1,.78,.52],[.16,.76,.78,.76],[.16,.52,.78,.52],[0,.34,.94,.34],[.47,.34,.47,0]],
   E:[[0,0,0,1],[0,0,.62,0],[0,.51,.56,.51],[0,1,.62,1]],7:[[0,1,.62,1],[.62,1,.19,0]]
  }[char]
  if(char==='학')for(let i=0;i<16;i++){
   const a=i*Math.PI/8,b=a+Math.PI/8
   glyph.push([.33+.19*Math.cos(a),.56+.135*Math.sin(a),.33+.19*Math.cos(b),.56+.135*Math.sin(b)])
  }
  for(const [a,b,c,d] of glyph){
   const pt=(u,v)=>{const [X,Z]=frame.at(x+u*h,.135);return [X,k.y0+y+v*h,Z]}
   beam(pt(a,b),pt(c,d),h*.117,ink,.19)
  }
 }
 ;[...'대학본부'].forEach((ch,i)=>letter(0,W-6.68+i*1.04,12.72,ch,.87))
 for(const [j,s] of [[0,W-2.35],[3,E(k,3)-3.7]]){letter(j,s,12.56,'E',1.15);letter(j,s+1.04,12.56,'7',1.15)}
 // 별관과 잇는 2층 유리 통로. 도로와 만나는 하부는 비운다.
 const bridge=k.rect(1,-1.95,1.95,13.5,-.9)
 for(const y of [4.94,8.52])k.box(1,0,6.3,y,4.25,.46,14.4,0xa6a8a9)
 for(const j of [1,3]){
  const wall=k.edge(j,bridge)
  real.curtain(real.frame(wall,k.y0),-wall.L/2,wall.L/2,[[5.4,6.4,2],[6.4,7.55,2],[7.55,8.52,2]],{pitch:1.42,frame:0x4d5459,floors:[5.4],wide:.087})
 }
 // 주차 차양은 후면 유리탑 북쪽에만 둔다.
 const yCan=2.61
 k.box(2,11.1,4.78,yCan,16.8,.43,5.64,0xd9d9d2)
 k.box(2,11.1,4.78,yCan+.43,16.85,.08,5.65,0x7da7bf)
 k.box(2,11.1,7.55,yCan+.36,16.82,.48,.12,0x734b36)
 for(let i=0;i<119;i++)real.bar(f(2),2.76+i*.141,7.65,yCan+.37,.068,.47,.092,0x965e42)
 for(const s of [2.8,8.34,13.88,19.42])for(const o of [2.17,7.36]){
  const [x,z]=k.edge(2).at(s,o)
  part(x,level(x,z)-.12,z,.16,k.y0+yCan-level(x,z)+.12,.16,0xb9b9b3,e.r)
 }
 // 서편 주차 통로 양쪽과 현관 앞 빈 공간. 구획 수와 간격은 위성 축척에 맞춘 추정.
 const white=0xeceae3
 land.extra.push(()=>{
  const pavement=new Map()
  const surfaceAt=(p,color,lift=.12)=>{
   // 지면에 맞춘 판을 색별로 합쳐 매 주차선이 별도 그리기 호출을 만들지 않게 한다.
   if(!pavement.has(color))pavement.set(color,[])
   const g=drape(p,lift+.13,1.25,null).geometry
   const points=pavement.get(color)
   for(const value of g.attributes.position.array)points.push(value)
   g.dispose()
  }
  const pad=(j,a,b,d1,d2,color,lift)=>surfaceAt(k.rect(j,a,b,d1,d2),color,lift)
  const rows=(j,start,n,w,o,dir,access=-1)=>{
   const edge=k.edge(j),end=o+dir*4.96
   for(let i=0;i<=n;i++){
    const s=start+i*w
    pad(j,s-.052,s+.052,o,end,white,.16)
    if(i===n)break
    const center=s+w/2
    pad(j,s,s+w,end-.052,end+.052,white,.163)
    if(i===access){
     pad(j,s+.06,s+w-.06,o,end,0x3268a1,.149)
     for(let a=.25;a<4.7;a+=.52)pad(j,s+.1,s+.52,o+a*dir,o+(a+.18)*dir,white,.168)
    }
    for(const ds of [-.59,.59]){
     const [x,z]=edge.at(center+ds,o+dir*.79),y=level(x,z)
     part(x,y+.245,z,.58,.115,.2,0x393b3b,edge.r)
     part(x,y+.356,z,.18,.013,.2,0xe0dcc5,edge.r)
    }
   }
  }
  // 4개 주차열은 중앙 계단과 현관을 가리지 않는다.
  pad(0,-39.4,39.4,.73,17.54,0xa19e97)
  pad(0,-5.44,5.44,-1.63,5.98,0xaaa69e,.126)
  pad(0,-43.4,-39.4,1.1,17.54,0xa19e97,.124)
  pad(0,39.4,43.1,1.1,17.54,0xa19e97,.124)
  for(const [s,n] of [[-37.8,12],[6.6,12]]){
   rows(0,s,n,2.6,.91,1,s>0?0:-1)
   rows(0,s,n,2.6,17.48,-1)
  }
  pad(2,-32,28,1.85,7.48,0x959590)
  pad(2,-32,28,7.49,9.38,0xa5554a,.136)
  rows(2,2.8,6,2.77,2.05,1)
  rows(2,-29,7,2.58,2.05,1)
  pad(2,-8,-1.9,-.28,7.48,0xaaa9a4,.131)
  pad(2,-7.7,-2.15,.4,4.01,0xb6b5b0,.135)
  // 북쪽 차로 끝에 보이는 두 주차열과 옆문 앞 바닥
  for(const j of [1,3])pad(j,-9.8,9.8,-.45,4.18,0x969590,.124)
  pad(3,-9,36,3.98,16.88,0x989791,.127)
  rows(3,-3.3,5,2.52,1.38,1)
  rows(3,-8.5,17,2.52,16.8,-1)
  pad(3,12.7,34.9,1.19,6.23,0x999893,.13)
  rows(3,13,8,2.68,1.25,1)
  // 현관 양옆의 낮은 관목과 수형을 다듬은 나무
  for(const a of [-1,1])for(let i=0;i<17;i++){
   const s=a*(6.6+1.92*i),[x,z]=at(s,-.3)
   if(i%5!==0){shrub(x,z,.72,1.25);continue}
   const y=level(x,z)
   part(x,y,z,.18,2.85,.18,0x594634,0,pole)
   for(let n=0;n<4;n++)part(x,y+.78+n*.63,z,1.22-n*.16,.38,1.03-n*.14,0x395d35,.4*n,ball)
  }
  for(const s of [-14,-10.7,-7.4]){
   const [x,z]=at(s,20.3),y=level(x,z)
   part(x,y,z,.55,.49,.55,0xa7a39a)
   part(x,y+.48,z,.135,12.75,.135,0xd1d4d2,0,pole)
   part(x,y+13.23,z,.13,.22,.13,0xb6964d,0,ball)
  }
  for(const [color,positions] of pavement){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
   geo.computeVertexNormals()
   const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.9}))
   mesh.receiveShadow=true
   model.add(mesh)
  }
 })
 // 통로의 자동 연석 위로 이어지는 전용 포장은 보행 높이와 식재 제외 영역에도 반영한다.
 const paved=(x,z)=>{
  if(x< -18||x>78||z< -70||z>47)return false
  const [s,o]=local(x,z)
  return Math.abs(s)<43.2&&o>.73&&o<17.54||
   s> -28&&s<32&&o< -D2-1.85&&o> -D2-9.38||
   Math.abs(s)>W-.45&&Math.abs(s)<W+4.18&&o< -2.3&&o> -21.9||
   s< -W-4&&s> -W-16.88&&o> -21.1&&o<23.8
 }
 land.paved.push(paved)
 platforms.push((x,z)=>paved(x,z)?level(x,z)+.25:undefined)
 seed=saved
}
// 55 사범대학: 유리 받침 위에 뜬 회색 석재 상자
designs[55]=k=>{const H=31;k.mass(shrink(k.p,.93),0,8,{all:'aqua/cwband/4'},{cope:null});k.mass(k.p,8,H,{all:'gray/wide/3.8',2:'gray/slot/3.8',0:'gray/slot/3.8'},{cope:0xb9bcbb,soffit:0xc9cbca});for(const j of [1,3])bands(k,j,-E(k,j),E(k,j),11.8,H-1,3.8,.12,0xb3b7b6,.25);k.columns(2,[-8.6,-3,3,8.6],-.8,0,8,.8,0xb9bcbb);k.open(k.rect(2,-2.4,2.4,.08,-.75));k.door(2,0,-.6,{w:6,h:3.1,canopy:2.4,known:true,path:9,approach:10});k.sign(2,0,.16,H-2.6,'사범대학',1.8,NAVY);k.door(3,10,-.6,{w:4,canopy:2.2});back(k,1,8)}
// 56 상록회관·57 스마트팜·58 실내체육관·59 어린이집
designs[56]=k=>{std(k,11.6,'brick',{face:'pair',step:3.8,short:9,end:'pair',cope:0xd5cdc2});strip(k,11,-4,4,.2,12.4,'aquaw/cwband/3.8',.35);
 // 상록회관 남동쪽 차도 쪽은 벽돌 돌출 현관과 경사로로 마감한다.
 const e=k.edge(11),g=gateFrame(...e.at(0,0),e.r)
 k.box(11,0,1.49,3.51,11.8,1.26,3.1,0x8b4d42)
 k.box(11,0,1.49,4.77,11.96,.12,3.19,0xe2ddd2)
 k.box(11,5.56,1.37,0,.68,3.55,2.74,0x8b4d42)
 k.columns(11,[-5.56],2.57,0,3.55,.61,0x8b4d42,false)
 k.deck(k.rect(11,-4.86,4.86,1.66,0),.6,0xcbc8c1)
 k.stairs(11,-3.5,3.5,1.64,4,0xbab8b0,.33)
 k.ramp(11,-13,-4.84,1.05,.6,1.48,0xd5d2cd)
 for(const o of [.28,1.82])k.box(11,-8.9,o,-.22,8.2,1.1,.15,0xe5e0d9)
 k.door(11,0,.38,{w:4.45,h:2.75,y:.6,canopy:0,path:5,known:true,approach:6})
 g.label(0,3.09,k.y0+4.13-g.y0,5.05,.7,'상록회관',{mode:'channel',color:'#eee6dc',depth:.055,weight:700})
 k.door(15,4,0,{w:3.6,canopy:2.2});back(k,14,0);
 for(let j=1;j<=10;j++){
 const w=E(k,j)
 strip(k,j,-w,w,0,8.2,'brick/blank',.12)
 strip(k,j,-w,w,1.1,4.8,'smoke/cw/3.7',.22)
 for(const y of [1,4.72])k.box(j,0,.24,y,2*w+.19,.24,.55,0xe7dfcf)
 for(const y of [2.21,3.56])k.box(j,0,.29,y,2*w+.09,.094,.13,0x322a23)
 if(j%2===0)k.columns(j,[-w],.35,1.19,3.62,.43,0xf2eee8)
 }
}
designs[57]=k=>{k.mass(k.p,0,4.6,{all:'gray/blank',1:'paint/sparse/4.6'},{cope:null});const W=E(k,1),L=E(k,0)*2;for(const [a,b] of [[-W,0],[0,W]])k.gable(k.rect(1,a,b,0,-L).slice(1).concat([k.rect(1,a,b,0,-L)[0]]),0,4.6,2.6,0xd8dbd8,.4);for(const j of [0,2]){const w=E(k,j);for(let y=.6;y<4.4;y+=.5)k.box(j,0,.06,y,w*2,.07,.07,0x8d9598);for(let s=-w+3;s<w;s+=4)k.box(j,s,.1,.5,2.2,1.4,.1,0xdfe6e6,glassBox)}k.door(1,-5,0,{w:3.4,h:3,canopy:0,known:true,path:5});k.door(1,6,0,{w:3.4,h:3,canopy:0,main:false});k.sign(1,0,.12,3.6,'스마트팜현장실습교육장',.6)}
designs[58]=k=>{
 // 흰 콘크리트: 접힌 세로판이 두른 2층, 격자 처마를 굵은 벽기둥이 받친다. 남쪽은 낮은 수영장동
 const L=E(k,0),W=E(k,1),D2=54,q=k.rect(1,-W+4,W-4,-7,-D2+7),low=k.rect(7,-E(k,7),E(k,7),-.4,-24);k.open(k.p);k.mass(q,0,13.4,{all:[[5,'paint/slit/5'],[13.4,'paint/blank']]},{cope:null});k.mass(k.rect(1,-W,W,0,-D2),13.4,15.4,'paint/blank',{cope:WHITE,soffit:0xcfd0cc,roof:0xc3c6c4})
 for(let j=0;j<4;j++){const w=E(k,j,q),n=Math.round(w*2/2.6);for(let i=0;i<n;i++){const s=-w+(i+.5)*w*2/n;k.box(j,s,.7,5,w*2/n-.35,7.2,.5,i%2?0xe6e6e1:0xd8d8d3,cube,q);k.box(j,s+w/n-.1,1,4.6,.3,7.9,1.2,0xeeeeea,cube,q)}}
 const R=k.rect(1,-W,W,0,-D2);for(let j=0;j<4;j++){const w=E(k,j,R);for(const s of [-w+4,-w/3,w/3,w-4])k.box(j,s,-1.6,0,4.2,13.4,1.5,0xe3e3de,cube,R);for(let i=0;i<=12;i++)k.box(j,-w+w*2*i/12,-3.4,12.5,.4,.9,6.6,0xd3d4d0,cube,R);for(const o of [-.6,-2.4,-4.2,-6])k.box(j,0,o,12.5,w*2,.9,.4,0xd3d4d0,cube,R)}
 k.mass(low,0,6.6,{all:'white/slit/6.6'},{cope:WHITE});const w=E(k,6);k.box(6,0,1.8,6,w*2+2,1,5,0xe6e6e1);k.columns(6,[-w+.5,-w/3,w/3,w-.5],3.4,0,6,.9,0xe3e3de,false);k.door(6,0,-.4,{w:6,h:3.1,canopy:0,known:true,path:8});k.sign(6,0,4.35,6.05,'스포렉스',.8,NAVY);k.door(8,0,-7,{w:6,h:3.1,canopy:0,path:12});k.door(1,0,-7,{w:5,h:3.1,canopy:0,path:12});k.sign(1,0,.15,13.7,'충남대학교 체육관',1.3,NAVY)}
designs[59]=k=>{k.mass(k.p,0,7.4,{all:'apricot/pair/3.7'},{cope:0xe6cba9});for(const [j,c] of [[0,'cyellow'],[5,'green'],[8,'vblue']])strip(k,j,-3,3,0,8,`${c}/pair/3.7`,.25);k.door(5,2,0,{w:3,canopy:2,known:true,path:5});k.sign(5,2,2.1,2.8,'충남대학교 어린이집',.6);back(k,9,0)}
// 60~63 예술대학
designs[60]=k=>{std(k,12.4,'ochre',{face:'ribbon',step:4,short:18,end:'sparse',cope:0xb39a6c});strip(k,8,8,14,.2,13.2,'smoke/cwband/4',.35);k.door(0,-6,0,{w:4,canopy:2.6,known:true,path:7,approach:5.5});k.sign(0,-6,2.7,2.9,'디자인관',.8);k.door(8,11,.3,{w:3.6,canopy:2.2});back(k,9,0)}
// 61 미술관: 짙은 갈색 벽돌 3층, 찻길 위로 뻗은 옅은 하늘색 현관 지붕
designs[61]=k=>{const H=12.4;std(k,H,'cocoa',{face:'wide',step:4,short:12,end:'pair',cope:0x7d6258});for(const j of [12,18,3,16]){const W=E(k,j);piers(k,j,8,.5,.18,H,0x6d5148)}k.mass(k.rect(16,-13,4,4.6,0),0,8.2,{all:'cocoa/pair/4'},{cope:0x7d6258});
 // 남쪽 유리 삼각 차양. 대각선 처마 끝의 원기둥 한 개가 지붕을 받친다.
 const W=E(k,12),e=k.edge(12),s=W-8
 const A=e.at(W-18,0),B=e.at(W,0),C=e.at(W-1.3,10.65)
 const roof=[A,C,B],tint=0x354f5c
 k.mass(roof,4.43,4.53,'metal/blank',{roof:0x7aada2,cope:null,soffit:0x88a89f,autoRoof:false})
 for(let j=0;j<3;j++)k.box(j,0,0,3.64,E(k,j,roof)*2+.12,.94,.23,tint,cube,roof)
 k.columns(12,[W-1.67],9.95,0,3.86,.76,tint,true)
 for(let i=1;i<9;i++){
  const v=i/9
  for(const [a,b,c] of [[A,C,B],[B,C,A],[C,A,B]]){
   const pt=q=>[lerp(a[0],q[0],v),k.y0+4.54,lerp(a[1],q[1],v)]
   beam(pt(b),pt(c),.073,0x425a60)
  }
 }
 strip(k,12,W-13,W-3,0,4,'smoke/shop/4',.2)
 k.deck(k.rect(12,s-4.65,s+4.65,2.1,0),.6,0xc9c6be)
 k.stairs(12,s-4.65,s+4.65,2.1,4,0xbfbdb4,.34)
 k.door(12,s,.2,{w:5,h:2.9,y:.6,canopy:0,known:true,path:7,approach:10})
 const g=gateFrame((A[0]+C[0])/2,(A[1]+C[1])/2,-Math.atan2(C[1]-A[1],C[0]-A[0])),y=k.y0+4.1-g.y0
 g.label(.56,.17,y,5.15,.8,'예 술 대 학',{mode:'channel',weight:700,sub:'College of Art & Music',color:'#c6a15b',subColor:'#c6a15b',depth:.047,mainPx:130,subPx:44})
 for(const r of [.36,.26]){
  const disk=new T.TorusGeometry(r,.024,5,30),pos=g.at(-2.52,.18)
  part(pos[0],k.y0+3.6,pos[1],1,1,1,0xc6a15b,-Math.atan2(C[1]-A[1],C[0]-A[0]),disk)
 }
 g.label(-2.52,.21,y,.43,.19,'CNU',{mode:'channel',color:'#c6a15b',weight:800,depth:.018})
 back(k,18,6);back(k,3,4);k.door(13,0,0,{w:3,canopy:1.8,main:false})
}
// 62·63 음악관: 갈색 벽돌, 둥근 공연장
designs[62]=k=>{std(k,11.8,'umber',{face:'pair',step:3.9,short:11,end:'blank',cope:0x8b7166});const c=[-245,-448];let x=0,z=0,n=0;for(let j=3;j<10;j++){x+=k.p[j][0];z+=k.p[j][1];n++}k.drum([x/n,z/n+-3],9,7,11.8,15.6,'umber/blank',{sides:36,cope:0x8b7166});for(const j of [5,6,7,9])k.box(j,0,.2,10.6,E(k,j)*2,.6,.4,0xcdbdae);strip(k,16,-4,4,.2,12.8,'smoke/cwband/3.9',.35);k.door(28,0,0,{w:3.6,canopy:2.4,color:0xe9e6df,known:true,path:7});k.sign(28,0,2.5,2.9,'음악 1호관',.6);k.door(16,0,.3,{w:4,canopy:2.4});k.door(38,2,0,{w:5,h:3,canopy:3});back(k,10,0)}
designs[63]=k=>{std(k,8.6,'cocoa',{face:'pair',step:4,short:13.5,end:'sparse',cope:0x7d6258});k.door(5,-10,0,{w:4,canopy:2.6,known:true,path:7,approach:5.5});k.sign(5,-10,2.7,2.9,'음악 2호관',.7);k.door(3,6,0,{w:3.4,canopy:2});back(k,0,0);
 for(const j of [3,5]){
 const L=E(k,j)
 for(let x=-L+1;x<L;x+=3.5){
 k.box(j,x,.22,0,.49,8.5,.51,0x8b5445)
 k.box(j,x-.32,.21,.42,.14,7.67,.28,0xe8e4d7)
 }
 }
}
// 64 정보화본부(N2): 크림색 벽과 세로 벽기둥의 3층, 모서리의 흰 탑
designs[64]=k=>{const H=12.8;std(k,H,'cream',{face:'pair',step:4,short:11,end:'sparse',cope:0xdcd5c0,pier:[5.4,.8,.5,0xe3dcc8]});k.mass(k.rect(0,-E(k,0),E(k,0),1.4,-8),0,H+2.2,{all:'cream/pair/4'},{cope:0xdcd5c0});
 wallLetters(k,0,-3.68,1.45,H+1.23,2.22,1.4,'N2','#995666',{track:.11})
 wallLetters(k,0,-.39,1.45,H+1.18,4.51,1.16,'정보화본부','#353149',{depth:.069})
 for(const j of [13,12,7,11])k.box(j,0,.5,H-.6,E(k,j)*2+1,1.2,1.3,0xe3dcc8);strip(k,4,-5,5,.2,H,'aquaw/cwband/4',.35);k.door(4,0,.3,{w:5,h:3,canopy:3,known:true,path:8});k.door(11,8,0,{w:3.6,canopy:2.4});back(k,12,0);back(k,13,-6);const [x,z]=k.edge(13).at(-8,-6);part(x,k.y0+H,z,.5,7,.5,0xa9b0b3,0,pole);for(const y of [3,5])part(x,k.y0+H+y,z,2,1.4,.3,0xdfe3e3);
 const q=k.rect(13,-4.8,.8,1.4,-3.6)
 k.mass(q,0,14.7,'cream/blank',{cope:0xc4b7a3,autoRoof:false})
 strip(k,13,-3.97,.07,.1,13.9,'smoke/cw/4.2',1.47)
 for(const s of [-4.53,.53])k.box(13,s,1.45,0,.52,15.21,.74,0xc7bba6)
 for(const s of [3,6,9,12])for(let y=4.9;y<11;y+=4)k.box(13,s,.66,y,.83,2.23,.15,0x36434a,glassBox)
}
// 65 대학본부별관 E7-1. 서측 현관층 아래가 남쪽 주차장이다.
designs[65]=k=>{
 const W=E(k,0),L=E(k,1),e=k.edge(0),south=k.edge(1),s=-4.7
 const stone=0xd1cfcd,frame=0x58666c,rail=0x959ea2
 // 본부의 남쪽 연결교 바닥을 기준으로 잡는다.
 const deck=level(...D.buildings[54][2][1])+.39-k.y0,F=deck+4.56,H=F+12.65
 const mouth=-L+10.8,base=level(...south.at(mouth,0))-k.y0
 const garage=k.rect(1,mouth-3.96,mouth+3.96,.15,-6.1)
 k.open(garage)
 k.mass(k.rect(1,-L,L,-6.2,-2*W),0,F,'granite/blank',{cope:null,autoRoof:false,roof:stone})
 for(const [l,r] of [[-L,mouth-4],[mouth+4,L]]){
  k.box(1,(l+r)/2,-3.11,base-3.4,r-l,F-base+3.4,6.24,stone)
 }
 // 남쪽 주차장. 위쪽 환기구와 아래쪽 진입로 사이에 회색 가림판이 있다.
 k.box(1,mouth,-3.04,deck-.37,8.03,.37,6.24,0xc2c1bb)
 k.box(1,mouth,-3.04,base+2.68,8.03,.71,6.24,0x8b9499)
 k.box(1,mouth,-6.08,base-1,7.96,deck-base+.63,.12,0x242b2e)
 for(const u of [mouth-4.33,mouth+4.33])k.box(1,u,.15,base-.55,.12,deck-base+.61,.12,rail,pole)
 for(const [u,y] of [[5.03,.6],[5.03,2.23],[6.82,2.23]])k.box(1,mouth+u,.06,base+y,1.02,1.04,.15,0x3a4649)
 for(let j=0;j<3;j++)k.box(1,mouth,.17+j*.13,base+.14,7.96,.036,.071,0x686c6c)
 // 지상층의 실제 유리문은 서쪽으로 열리고 전면 기둥에서 한 칸 물러서 있다.
 k.box(0,0,-2.16,deck-.32,W*2,.32,4.64,stone)
 k.box(0,0,-2.17,deck,W*2,F-deck,4.39,0xbfc1be)
 // 출입구 쪽 후퇴부를 따로 구성한다.
 const front=real.frame(e,k.y0)
 real.curtain(front,-W+.6,W-.7,[[deck+.08,deck+2.86,2],[deck+2.86,F,2]],{o:.09,pitch:1.38,floors:[deck],frame})
 k.door(0,s,.14,{w:4.45,h:3.06,y:deck,canopy:0,known:true,path:6.2,approach:23})
 const landing=k.rect(0,-W+.2,W-.2,3.65,-.06)
 k.box(0,0,1.82,deck-.32,W*2-.4,.32,3.68,stone)
 platforms.push((x,z)=>inside(landing,x,z)?k.y0+deck:undefined)
 for(const u of [-17.2,-9.65,-.26,7.7,16.85]){
  k.columns(0,[u],2.7,deck,F-deck,.95,0xd6d7d5,true)
 }
 k.box(0,0,1.74,F-.3,2*W,.35,3.57,0xbebfbc)
 for(const [x,z] of [[-W+.28,s-3.56],[s+3.56,W-.27]]){
  k.box(0,(x+z)/2,3.47,deck+1.04,z-x,.062,.073,rail)
  const n=Math.ceil((z-x)/.34)
  for(let i=0;i<=n;i++)k.box(0,lerp(x,z,i/n),3.47,deck,.034,1.04,.038,rail)
 }
 // 기단의 작은 수평 개구부. 실제 남동쪽 경사는 지형을 유지한다.
 for(let i=0;i<8;i++){
  const u=-W+2.5+4.93*i
  k.box(0,u,.07,deck-3.68,4.21,1.17,.17,0x485153)
  k.box(0,u,.07,deck-1.21,4.21,.78,.17,0x4e575b)
 }
 const ground=o=>level(...e.at(s,o))-k.y0
 let n=14
 for(let i=0;i<5;i++)n=clamp(Math.round((deck-ground(3.65+n*.36))/.15),4,44)
 const tread=.36,mid=Math.floor(n/2),rest=1.65,end=3.65+n*tread+rest
 const rise=(deck-ground(end)-.1)/n,run=i=>i*tread+(i>=mid?rest:0)
 const lo=ground(3.65+mid*tread)-.8
 k.box(0,s,3.65+mid*tread+rest/2,lo,6.94,deck-mid*rise-lo,rest+.02,0xcccac4)
 for(let i=0;i<n;i++){
  const v=3.65+run(i)+tread/2,y=deck-i*rise,lo=Math.min(y-.28,ground(v)-.8)
  k.box(0,s,v,lo,6.94,y-lo,tread+.015,i%2?0xbabbb7:0xc7c6c0)
 }
 const [ox,oz]=e.at(s,3.65)
 platforms.push((x,z)=>{
  const a=x-ox,b=z-oz,u=a*Math.cos(e.r)-b*Math.sin(e.r),v=(a*Math.sin(e.r)+b*Math.cos(e.r))*e.sign
  if(Math.abs(u)<3.47&&v>=0&&v<end-3.65)return k.y0+deck-rise*Math.floor((v-clamp(v-mid*tread,0,rest))/tread+1e-7)
 })
 for(const u of [s-3.34,s+3.34]){
  const p=(i,v=run(i))=>{const [x,z]=e.at(u,3.65+v);return [x,k.y0+deck-i*rise+.9,z]}
  const turn=p(mid,mid*tread)
  beam(p(0),turn,.068,rail);beam(turn,p(mid),.068,rail);beam(p(mid),p(n),.068,rail)
  for(let i=0;i<=n;i+=4)k.box(0,u,3.65+run(i),deck-i*rise,.052,.94,.052,rail)
 }
 // 유리 수직 핀과 최상층 창, 남쪽의 수평 띠창.
 k.mass(k.p,F,H,{all:'gray/ribbon/4.2',0:'gray/blank',1:'gray/blank'},{roof:0x526c5b,cope:0xd6d4d1,soffit:0xc6c6c4,autoRoof:false})
 real.curtain(front,-6.5,12.47,[[F+.32,F+4.21,2],[F+4.21,F+8.06,2]],{o:.11,pitch:1.34,frame,floors:[F,F+4.21]})
 for(let i=0;i<=14;i++)k.box(0,-6.5+i*18.97/14,.58,F+.19,.19,8.12,1.07,0xc3c7c6)
 for(const [l,r] of [[-W+.54,-15.6],[-14.4,-6.96],[-6.15,1.6],[3.3,9.3],[10.8,17.9]]){
  real.curtain(front,l,r,[[F+9.81,H-.72,2]],{o:.09,pitch:1.6,frame,floors:[F+8.43]})
 }
 k.box(0,-W+3,.32,F,5.45,11.14,.89,0xadb9be)
 for(let i=0;i<17;i++)k.box(0,-W+.36+i*.325,.81,F,.069,11.14,.14,0x8c9da2)
 for(const f of [0,1])real.curtain(front,-W+5.99,-7.05,[[F+f*4.1+1,F+f*4.1+3.63,2]],{o:.1,pitch:1.41,frame})
 for(let f=0;f<4;f++){
  const y=deck+f*4.24+1.27
  real.curtain(real.frame(south,k.y0),-L+11.63,L-4,[[y,y+2.21,2]],{o:.14,pitch:1.57,frame,floors:[y-1.27]})
  for(const u of [-L+2.8,-L+6.7])k.box(1,u,.14,y,1.31,2.14,.2,0x546f76,glassBox)
 }
 const g=gateFrame(...e.at(0,0),e.r),y=k.y0-g.y0+F+8.92
 g.label(11.54,.2,y,7.37,.87,'대학본부별관',{mode:'channel',color:'#17396b',weight:800,depth:.115})
 g.label(17.09,.2,y,3.38,1.27,'E7-1',{mode:'channel',color:'#17396b',weight:800,depth:.15})
 for(const [u,v,count] of [[3,-4.9,12],[1,-26.3,7]]){
  for(let j=0;j<count;j++){
   const m=u+(j-(count-1)/2)*2.26
   for(let q=0;q<4;q++){
    k.box(1,m,v-q*1.05,H+.42+.19*q,2.23,.12,1.04,0x314d66)
    k.box(1,m,v-q*1.05,H+.54+.19*q,.034,.026,1.02,0x909da6)
   }
   for(const q of [0,3])k.box(1,m,v-q*1.05,H,.11,.44+.19*q,.11,0xa7a9aa)
  }
 }
 k.mass(k.rect(1,-L+3,-L+12,-2*W+10,-2*W+2),H,H+2.7,'gray/sparse/3',{cope:stone,roof:0xc3c7c8,autoRoof:false})
 // 서측 쉼터
 const canopy=level(...e.at(12,14))+2.83-k.y0
 for(const o of [12,16]){
  k.box(0,12,o,canopy-.2,10.71,.2,.21,0x72503e)
  for(let i=0;i<5;i++){
   const u=7+i*2.5,p=e.at(u,o),low=level(...p)-k.y0-.16
   k.box(0,u,o,low,.22,canopy-low,.22,0x7a5a44)
   ;(k.posts??=[]).push([...p,.48])
  }
 }
 for(let i=0;i<15;i++)k.box(0,7+i*.72,14,canopy,.13,.16,4.76,0x865f44)
 for(let i=0;i<16;i++){
  const [x,z]=e.at(6+i*.8,5.27)
  part(x,level(x,z)+.03,z,1.04,.82,1.12,i%2?0x75393b:0x643c38,e.r,ball)
 }
}
// 66 제3학생회관(N7): 검은 세로 골판 상자와 붉은 갈색 벽, 흰 바깥계단
// N7 제3학생회관. 남서쪽 낮은 벽돌동과 북동쪽 금속 외장 증축부.
designs[66]=k=>{
 const H=12.1,e=k.edge(3),w=e.L/2
 k.mass(k.p,0,7.75,{all:'brick/pair/3.8',3:'brick/blank',9:'darkmetal/blank',10:'darkmetal/blank'},{cope:0x845140,autoRoof:false})
 const top=[e.at(2,-.15),...k.p.slice(4,18),e.at(2,-33.9)]
 k.mass(top,7.75,H,'darkmetal/blank',{cope:0x363b40,roof:0xc5c6c3})
 for(const j of [9,10,11,5]){
  const W=E(k,j)
  k.fins(j,-W,W,Math.ceil(4*W),.3,H-.32,.07,.12,.12,0x43464c)
 }
 // 두 줄의 아치 쌓기와 창틀
 for(let i=0;i<6;i++){
  const s=-w+2.45+4.35*i
  k.box(3,s,.09,.48,3.12,1.43,.16,0x33363b,glassBox)
  k.box(3,s,.18,1.94,3.65,.15,.39,0x8f4137)
  k.box(3,s,.12,3.4,3.22,2.18,.18,0x547080,glassBox)
  for(let a of [-1.6,-.65,.65,1.6])k.box(3,s+a,.25,3.36,.09,2.29,.09,0xb5b5ae)
  for(let y of [3.36,4.89,5.56])k.box(3,s,.25,y,3.35,.105,.15,0xc0bcb7)
  const arc=(x,y)=>{const [u,v]=e.at(s+x,.28);return [u,k.y0+y-.145*x*x,v]}
  for(let y of [6.06,6.25])for(let a=-4;a<4;a++)beam(arc(.43*a,y),arc(.43*(a+1),y),.16,0x6a342f)
  k.box(3,s+1.99,.08,0,.23,7.65,.2,0x8e4b3f)
 }
 k.box(3,-14.9,.21,6.7,4.6,.8,.22,0xf3f3ef)
 k.sign(3,-15.24,.34,6.84,'GS',.51,'#1c6196');k.sign(3,-14.54,.34,6.84,'25',.51,'#239cbd')
 for(let s of [3.4,6,8.6,11.2])k.box(3,s,.15,8.6,1.1,1.64,.18,0x30383c,glassBox)
 k.fins(3,2,w-.1,43,7.8,4.28,.042,.11,.105,0x42464a)
 k.sign(3,3.45,.24,10.9,'N7',.8,'#f3f2ef')
 k.sign(3,7.33,.24,10.96,'제3학생회관',.61,'#f3f2ef')
 const q=k.rect(3,10.3,17.8,2.1,-3.2)
 k.mass(q,0,11.65,{all:'smoke/cw/3.75'},{cope:0x292b2f,autoRoof:false})
 k.box(3,14,2.14,10.8,7.75,1.13,.3,0x383e44)
 k.box(3,14,3,3.34,7.8,.51,2,0x323639)
 k.columns(3,[10.45,17.55],2.23,0,10.9,.36,0x3d4247)
 k.door(3,14,2.14,{w:4.7,h:3.1,canopy:0,path:5.8,known:true,approach:12,steps:5})
 k.box(0,-7,2.1,4,10.6,.72,4.35,0xe0dacf)
 k.door(0,-7,0,{w:6.2,canopy:0,path:6,main:false})
 loggia(k,16,0,7,H,3.8,2,WHITE);k.brace(16,-3.4,.4,3.4,3.9,1.4,.6,WHITE);k.brace(16,3.4,4,-3.4,7.6,1.4,.6,WHITE)
 k.door(9,0,.3,{w:4,canopy:2.4});back(k,17,8)
}
// 67 중앙도서관(N1). 브이월드 16방향·상공, 카카오 로드뷰 cnu-67·cnu-51 대조.
// 5층 대칭 사다리꼴 분홍빛 화강석 본관 + 1층 전면 포치(상부 태양광) + 에메랄드 녹색 방수 옥상(3열 태양광·청록 팔각 옥탑·5개 채광돔·서측 냉각탑 2기)
// + 동측 창조학술정보관 연결 유리 브릿지 + 전면 명암 줄무늬 대광장·원형 유리 카페·원형/반원형 선큰·CNU 조형물·남측 대계단과 하부 유리벽·서측 주차장 옹벽.
designs[67]=k=>{
 const e3=k.edge(3),at=(s,o)=>e3.at(s,o),F3=real.frame(e3,k.y0)
 const pinkStone=masonry('ashlar',0xd6c3b6),pinkDark=masonry('ashlar',0xc4b0a3),slateStone=masonry('ashlar',0x4d5558)
 const pinkCol=0xd6c3b6,copeCol=0xe3d6cc,darkFrame=0x455055,metal=0x8d9799
 // k.y0(33.01m) 기준: 전면 광장 지면은 약 -2.0m(31.0m), 1층 포치 바닥은 -0.95m(32.06m), 5층 본관 옥상은 19.6m(총고 ~21.6m)
 const lo=-2.4,yP=-.95,Hp=4.8,H=19.6,FL=[yP,3.5,7.6,11.6,15.6]
 // 전체 윤곽을 5층 본관(p[0],1,6,7..16)과 1층 전면 돌출 포치(p[2],3,4,5)로 분리한다!
 const mainPoly=k.pick(0,1,6,7,8,9,10,11,12,13,14,15,16)
 const porchPoly=k.pick(2,3,4,5)
 // 5층 본관 본체(에메랄드 녹색 방수 옥상)
 k.mass(mainPoly,lo,H,{all:null},{autoRoof:false,cope:null,roof:0x3d8b4b})
 // 1층 전면 포치 상부 지붕판(y=3.6..Hp, 하부는 유리 현관)
 k.mass(porchPoly,3.6,Hp,{all:null},{autoRoof:false,cope:null,roof:0xc9cbc6,soffit:0x7c7872})
 // 포치 바닥 기단(y=lo..yP, 광장에서 7단 계단으로 오르는 화강석 포디움)
 k.mass(porchPoly,lo,yP,{all:null},{autoRoof:false,cope:null,roof:0xc4bfb6})
 // 충남대 제공 2021.1.20 개관 사진. 전면은 석재 상층이 아래 네 층 유리보다 돌출된다.
 const front=real.span(at(-38,-8.85),at(38,-8.85),at(0,-25),k.y0)
 const bronze=0x484649,alum=0x9ba5a6
 for(const a of [-1,1]){
  real.bar(front,a*36.25,-.23,lo,3.5,H-lo,.66,pinkCol)
  for(let i=0;i<15;i++)real.bar(front,a*36.25,.11,lo+1.2*i,3.5,.021,.02,0xb8a99b)
 }
 // 연속 창과 불투명 스팬드럴. 정면 사진의 어두운 띠는 유리 앞에 두어 깊이를 남긴다.
 for(const [l,r,y] of [[-34.5,-11.48,lo],[11.48,34.5,lo],[-11.48,11.48,Hp]]){
  const rows=[]
  for(const [b,t] of [[lo,3.5],[3.5,7.6],[7.6,11.6],[11.6,15.6]]){
   if(t<=y)continue
   const m=b===lo?.35:b+1.84
   rows.push([Math.max(y,b),m,1,.38],[m,t,0,.74])
   real.bar(front,(l+r)/2,-.23,Math.max(b,y),r-l,m-Math.max(b,y),.09,0x353638)
   real.bar(front,(l+r)/2,-.08,t-.095,r-l,.095,.25,0x756d65)
  }
  real.curtain(front,l,r,rows,{o:-.32,pitch:1.14,floors:FL,frame:bronze,wide:.065,deep:.29,shade:.73})
  const count=Math.round((r-l)/1.14)
  for(let i=0;i<=count;i++)real.bar(front,lerp(l,r,i/count),-.094,y,.05,15.6-y,.22,0x716c65)
 }
 const upper=[]
 for(let i=-7;i<=7;i++){
  const x=i*4.52
  upper.push([x-1.94,x+1.94,17,18.52])
  for(let j=-1;j<=1;j++)real.bar(front,x+j*.97,.47,17,.067,1.52,.16,bronze)
 }
 real.wall(front,-38,38,15.6,H+.46,upper,{skin:pinkStone,o:.78,depth:1.14,inset:.33})
 real.bar(front,0,.23,15.54,76.1,.1,1.32,0xab9f93)
 real.bar(front,0,.31,H+.46,76.18,.16,1.21,copeCol)
 real.soft(front,-34.5,34.5,15.52,14.7,.035,.48)
 const title=gateFrame(...front.at(0,0),front.r)
 title.label(-34.65,.83,k.y0+19.25-title.y0,5.96,.82,'N1 중앙도서관',{mode:'channel',weight:800,depth:.065,color:'#283249'})
 // 현관 양옆 유리와 사선으로 접힌 금속 띠. 입구 유효 폭은 사진 비례 추정.
 k.open(k.rect(3,-11.5,11.5,.6,-9.3))
 k.door(3,0,-.62,{w:8.4,h:3.3,y:yP,canopy:0,pairs:3,known:true,path:14,trim:darkFrame})
 for(const a of [-1,1]){
  const x=a*7.8
  real.curtain(F3,x-3.6,x+3.6,[[yP,2.85,2],[2.85,3.6,0]],{o:-.65,pitch:1.2,floors:[yP],frame:alum,deep:.16})
  real.bar(F3,a*10.98,-.88,yP,.36,4.6,.43,alum)
  const side=real.frame(k.edge(a<0?2:4),k.y0)
  real.curtain(side,-4.28,4.28,[[yP,2.85,2],[2.85,3.6,0]],{pitch:1.22,o:-.08,frame:alum,floors:[yP]})
 }
 real.curtain(F3,-4.2,4.2,[[2.35,3.6,0]],{o:-.73,pitch:1.2,frame:alum,floors:[yP]})
 for(const j of [2,3,4]){
  const f=real.frame(k.edge(j),k.y0),L=k.edge(j).L/2
  real.wall(f,-L,L,lo,yP,[],{skin:pinkDark,depth:.35})
  real.bar(f,0,.02,Hp,2*L+.45,.15,.85,0xd4d8d6)
  if(j!==3)real.bar(f,0,-.03,3.55,L*2,1.25,.65,0xb7c2c4)
 }
 const fascia=gateFrame(...at(0,0),e3.r)
 fascia.shape([[-11.52,4.82],[11.52,4.82],[9.35,2.78],[-9.35,2.78]],{v:.16,y:k.y0-fascia.y0,skin:plain(0xd3d8d6,.48,.28),depth:.36})
 for(const a of [-1,1]){
  fascia.bar([a*11.52,.38,k.y0+4.82-fascia.y0],[a*9.35,.38,k.y0+2.78-fascia.y0],.095,alum)
  real.bar(F3,a*10.54,-.38,2.8,1.96,1.95,.24,0x55717b)
 }
 for(let i=-5;i<=5;i++)real.bar(F3,i*1.8,.35,2.81,.018,1.97,.02,0xa3acad)
 real.bar(F3,0,.32,2.74,18.8,.065,.22,bronze)
 // 포치 지붕 전면 태양광 패널 배열(브이월드 cnu67-top·front 확인)
 for(let r=0;r<4;r++)for(let c=-8;c<=8;c++){
  const [sx,sz]=at(c*1.22,-1.3-r*1.88)
  part(sx,k.y0+Hp+.16,sz,1.14,.1,1.62,0x2b4560,e3.r)
 }
 // 포치 정면 7단 화강석 대계단(o=0..3.6m, 광장 y≈-2.0 → 포치 yP=-0.95m, 보행 플랫폼 연동!)
 {
  const nSt=7,tr=.48,sw=20.4
  for(let i=0;i<nSt;i++){
   const y=lerp(yP,-2.05,(i+1)/nSt),o=.12+(i+.5)*tr
   const [sx,sz]=at(0,o)
   part(sx,k.y0-2.6,sz,sw,y+2.6,tr+.04,i%2?0xc4bfb6:0xbab5ac,e3.r)
   const [tx,tz]=at(0,o+tr/2-.045)
   part(tx,k.y0+y+.006,tz,sw,.014,.05,0xdcd8cf,e3.r)
  }
  platforms.push((x,z)=>{
   const dx=x-e3.at(0,0)[0],dz=z-e3.at(0,0)[1]
   const u=dx*Math.cos(e3.r)-dz*Math.sin(e3.r),v=(dx*Math.sin(e3.r)+dz*Math.cos(e3.r))*e3.sign
   if(Math.abs(u)<=sw/2&&v>=0&&v<=nSt*tr+.2){
    const step=Math.floor((v-.12)/tr)
    return k.y0+lerp(yP,-2.05,clamp((step+1)/nSt,0,1))
   }
   if(Math.abs(u)<=11.4&&v>=-8.8&&v<0)return k.y0+yP
  })
 }

 // 2) 서측(e0 L=36.0m) & 동측(e6 L=35.26m) 사선 날개 외벽 — 로드뷰 cnu-67 정밀 대조!
 // cnu-67 확인: 분홍 화강석 애슐러 벽체, 어두운 슬레이트 석재+청회 유리 세로 계단 슬릿, 우측 2열 정사각 펀치창, 좌측 1열 창 및 상단 N1 표지
 for(const j of [0,6]){
  const e=k.edge(j),f=real.frame(e,k.y0),L=e.L/2,isW=j===0
  // 세로 계단 유리 슬릿 위치(cnu-67 기준: 중앙에서 남쪽으로 치우친 s=+2.2..+4.8 / 동측 거울 대칭)
  const [slA,slB]=isW?[1.8,4.4]:[-4.4,-1.8]
  const leftH=[],rightH=[]
  // cnu-67 로드뷰. 서측은 북쪽 창 한 줄이 안으로 물러나고 중앙 석벽은 창 없이 이어진다.
  const cols=isW?[-11.5,7.5,14.2]:[-14.2,-8.5,4.5,11.5]
  for(const sx of cols){
   const holes=sx<slA?leftH:rightH
   for(const y of [.25,4.35,8.45,12.45,16.45]){
    const deep=isW&&sx<0?.91:0
    holes.push([sx-.82,sx+.82,y,y+1.82,[y+1.36]])
    if(!isW)continue
    real.bar(f,sx+.31,-deep-.255,y,.055,1.39,.085,metal)
    real.bar(f,sx,-deep-.06,y-.085,1.88,.085,.39,0xc2bbb1)
    if(sx!==14.2){
     real.bar(f,sx-1.15,-deep+.026,y+1.46,.25,.23,.07,0x3a4040)
     for(let t=0;t<3;t++)real.bar(f,sx-1.15,-deep+.072,y+1.48+t*.076,.26,.016,.04,metal)
    }
   }
  }
  if(isW){
   real.wall(f,-L,-9.4,lo,H+.52,leftH,{o:-.91,skin:pinkStone,inset:.32,floor:4.1})
   real.bar(f,-9.43,-.51,lo,.1,H+.52-lo,1.04,0xbda99b)
   real.wall(f,-9.4,slA,lo,H+.52,[],{skin:pinkStone})
  }else real.wall(f,-L,slA,lo,H+.52,leftH,{skin:pinkStone,inset:.32,floor:4.1})
  real.wall(f,slB,L,lo,H+.52,rightH,{skin:pinkStone,inset:.32,floor:4.1})
  // 세로 슬릿: 어두운 슬레이트 석재 스팬드럴 + 깊은 청회 유리창(로드뷰 cnu-67의 짙은 회색 세로 띠!)
  real.wall(f,slA,slB,lo,H+.52,[],{o:-.22,skin:slateStone,depth:.25})
  for(const y of [3.5,7.6,11.6,15.6]){
   real.curtain(f,slA+.12,slB-.12,[[y+.65,y+2.85,2]],{o:-.16,pitch:2.4,floors:[y],frame:darkFrame,deep:.12})
  }
  // 슬릿 하단 흰색 서비스 출입문(로드뷰 cnu-67 확인!)
  real.bar(f,(slA+slB)/2,-.14,yP,2.0,2.4,.14,0xdcded9)
  if(isW){
   const mid=(slA+slB)/2
   for(const y of [3.5,7.6,11.6,15.6]){
    real.bar(f,mid,-.055,y+1.21,2.44,.068,.11,metal)
    real.bar(f,mid,-.05,y+.65,.06,.56,.105,metal)
   }
   for(const dx of [-1,0,1])real.bar(f,mid+dx,-.045,yP,.045,2.42,.07,darkFrame)
   for(const dx of [-.13,.13])real.bar(f,mid+dx,.01,yP+.85,.038,.4,.06,metal)
   real.bar(f,mid,-.03,yP+2.4,2.1,.065,.12,darkFrame)
  }
  // 수평 석재 두겁 및 옥상 장식 떠 있는 보
  real.bar(f,0,-.06,H+.52,e.L+.2,.16,.56,copeCol)
  if(isW)k.sign(0,L-1.45,.22,H-1.15,'N1',1.45,'#24467e')
  // 측면 부출입구
  k.door(j,isW?-14.5:14.5,isW?-.84:.06,{w:3.4,h:2.8,canopy:2.2,main:false,trim:darkFrame,color:0xb8b4ac})
 }

 // 3) 북측 후면 외벽(e7~e16, 숲 언덕 쪽) — 분홍 화강석 + 리듬감 있는 펀치창·세로 계단 유리
 for(let j=7;j<=16;j++){
  const e=k.edge(j),f=real.frame(e,k.y0),L=e.L/2,holes=[]
  // e7(동측 단차 테라스)과 e16(서측 냉각탑 테라스)은 지붕이 조금 낮은 4층(16.2m) 단차 느낌으로 상부 파라펫 구분
  const isWing=j===7||j===16
  const topH=H+.48
  if(e.L>5.5){
   const n=Math.max(1,Math.floor((e.L-2.2)/4.2)),bw=(e.L-2.2)/n
   for(let i=0;i<n;i++){
    const sx=-L+1.1+(i+.5)*bw
    for(const y of [3.5,7.6,11.6,15.6])holes.push([sx-.82,sx+.82,y+.9,y+2.65,[y+2.05]])
   }
  }
  real.wall(f,-L,L,lo,topH,holes,{skin:pinkStone,inset:.28,floor:4.0})
  real.bar(f,0,-.06,topH,e.L+.2,.15,.52,copeCol)
 }

 // 4) 중앙도서관 옥상 디테일(브이월드 cnu67-top·S·W·E 정밀 대조!)
 // 4-a) 에메랄드 녹색 방수 옥상 위 3열 대형 태양광 패널 배열
 {
  const solarRow=(s0,s1,o,cols)=>{
   for(let i=0;i<cols;i++){
    const s=lerp(s0,s1,(i+.5)/cols),w=(s1-s0)/cols-.14
    const [sx,sz]=at(s,o)
    part(sx,k.y0+H+.04,sz,.14,.42,.14,0x788286,e3.r)
    // 은색 프레임과 모듈 사이 이음. 지지대 단면은 추정.
    real.bar(F3,s,o,H+.38,w,.08,2.6,0xabb4b3)
    for(const a of [-1,1])for(const b of [-1,1])
     real.bar(F3,s+a*w*.244,o+b*.64,H+.46,w*.47,.036,1.23,0x263b54)
   }
  }
  solarRow(-34,34,-18.5,24)      // 중앙 최장열(68m)
  // 상공에서 보이는 남측 3개 묶음과 그 사이 점검 통로
  solarRow(-32,-9,-13.8,8)
  solarRow(-6,9,-13.8,5)
  solarRow(12,32,-13.8,7)
  solarRow(-30,-11,-23.5,7)      // 북서 보조열
  solarRow(15,32,-23.5,6)        // 북동 보조열
 }
 // 4-b) 북중앙 청록색(0x286f5d) 계단형 팔각/부채꼴 옥탑 + 전방 5개 원형 채광돔(브이월드 cnu67-top!)
 {
  const [px,pz]=at(0,-42.5)
  part(px,k.y0+H,pz,19.5,3.4,13.5,0x286f5d,e3.r)
  part(px,k.y0+H+3.4,pz,20.0,.2,14.0,0x378570,e3.r)
  // 좌우 사선 날개형 부속 옥탑(브이월드 cnu67-top의 V자 청록 지붕)
  for(const side of [-1,1]){
   const [wx,wz]=at(side*11.5,-34.5)
   part(wx,k.y0+H,wz,12.5,2.2,6.8,0x2b7562,e3.r+side*.46)
   part(wx,k.y0+H+2.2,wz,12.9,.16,7.2,0x3c8a75,e3.r+side*.46)
  }
  // 청록 옥탑 앞 호형으로 배치된 5개 원형 채광 돔(스카이라이트)
  for(const [ds,doff,dr] of [[-7.2,-27.2,1.6],[-3.6,-30.8,1.5],[0,-32.2,1.5],[3.6,-30.8,1.5],[6.8,-27.6,1.5]]){
   const [dx,dz]=at(ds,doff)
   part(dx,k.y0+H,dz,dr*2,.42,dr*2,0xdadcd8,0,pole)
   part(dx,k.y0+H+.42,dz,dr*1.65,.55,dr*1.65,0x7da4a8,0,ball)
  }
 }
 // 4-c) 서측 밝은 회색 옥상 테라스 + 대형 원형 냉각탑 2기(브이월드 cnu67-top 좌상단!)
 {
  const westRoof=[at(-55.2,-40.2),at(-47.5,-26.5),at(-22.5,-41.5),at(-25.0,-56.5)]
  real.plate(westRoof,k.y0+H+.06,.12,plain(0xcfd1cc,.9,0))
  for(const [cs,co] of [[-44.5,-40.5],[-33.5,-46.8]]){
   const [cx,cz]=at(cs,co)
   part(cx,k.y0+H+.18,cz,6.2,1.55,6.2,0xdadcd7,0,pole)
   part(cx,k.y0+H+1.73,cz,4.2,.18,4.2,0x353c40,0,pole)
   part(cx,k.y0+H+1.91,cz,.8,.21,.8,0x9ca3a1,0,pole)
   for(let i=0;i<8;i++){
    const t=i*Math.PI/4
    part(cx+Math.cos(t),k.y0+H+1.92,cz+Math.sin(t),1.82,.055,.34,0x757f82,-t+.18)
   }
   for(let i=-4;i<=4;i++)
    part(cx,k.y0+H+2.14,cz+i*.43,2*Math.sqrt(4.41-(i*.43)**2),.035,.04,0xabb1ad)

  }
  // 남서 모서리 소형 기계실
  const [mx,mz]=at(-39.5,-21.5)
  part(mx,k.y0+H,mz,6.5,2.4,4.8,0xc4c7c2,e3.r-.5)
  part(mx,k.y0+H+2.4,mz,6.9,.18,5.2,0xe1e3de,e3.r-.5)
 }
 // 4-d) 동측 밝은 회색 옥상 테라스 + 소형 승강기 옥탑(브이월드 cnu67-top 우상단!)
 {
  const eastRoof=[at(18.0,-48.0),at(36.0,-49.5),at(54.5,-39.0),at(43.5,-20.5)]
  real.plate(eastRoof,k.y0+H+.06,.12,plain(0xd3d5d0,.9,0))
  const [ex,ez]=at(39.0,-20.5)
  part(ex,k.y0+H,ez,5.8,2.5,9.5,0xc6c8c3,e3.r+.52)
  part(ex,k.y0+H+2.5,ez,6.2,.18,9.9,0xe3e5e0,e3.r+.52)
 }

 // 5) 중앙도서관(67) ↔ 창조학술정보관(51) 공중 연결 유리 브릿지(브이월드 cnu67-top·cnu51-top 확인!)
 {
  const bA=at(42.0,-16.8),bB=at(56.4,-11.2)
  const bL=Math.hypot(bB[0]-bA[0],bB[1]-bA[1]),bR=-Math.atan2(bB[1]-bA[1],bB[0]-bA[0])
  const bMid=[(bA[0]+bB[0])/2,(bA[1]+bB[1])/2],bW=4.2,by0=2.4,by1=5.9
  const bAt=(s,o)=>[bMid[0]+Math.cos(bR)*s+Math.sin(bR)*o,bMid[1]-Math.sin(bR)*s+Math.cos(bR)*o]
  const bPoly=[bAt(-bL/2,bW/2),bAt(bL/2,bW/2),bAt(bL/2,-bW/2),bAt(-bL/2,-bW/2)]
  real.plate(bPoly,k.y0+by0,.34,plain(0x4b5256,.6,.2))
  real.plate(bPoly,k.y0+by1,.28,plain(0x3a4145,.55,.25))
  for(const side of [-1,1]){
   const fBr=real.span(bAt(-bL/2,side*bW/2),bAt(bL/2,side*bW/2),bMid,k.y0)
   real.curtain(fBr,-bL/2,bL/2,[[by0+.34,by1,2]],{pitch:1.35,floors:[by0+.34],frame:0x323a3e,deep:.14,shade:.85})
  }
  // 브릿지 지붕을 감싸는 검은 강재 아치 리브(브이월드 cnu51-top의 줄무늬 지붕!)
  for(let i=-4;i<=4;i++){
   const s=i*(bL/8.8),[rx,rz]=bAt(s,0)
   part(rx,k.y0+by1+.28,rz,.22,.16,bW+.3,0x2c3236,bR)
  }
 }

 // =========================================================================
 // 6) 주변 지형지물·전면 줄무늬 선큰광장·원형 카페·원형/반원형 선큰·남측 유리 입면과 대계단·서측 옹벽
 // =========================================================================
 const g3=gateFrame(...e3.at(0,0),e3.r) // u = 동쪽(+s), v = 남쪽 광장 방향(+o)
 const plazaPoly=[at(-58,-9),at(56,-9),at(56,56),at(-58,56)]
 land.paved.push((x,z)=>inside(plazaPoly,x,z))

 // 신축 도서관 지붕이 본관 앞 광장이다. 남쪽 보도에 닿는 낮은 층과 상부 보행면을 분리한다.
 const outline=[[-55,-8.8],[45,-8.8],[50,1],[50,20],[44,27],[18,44.5],[-18,44.5],[-34,37],[-48,25],[-56,14],[-57,2]]
 const trimPoly=outline.map(q=>at(...q))
 for(const a of [-1,1])for(const u of [7.86,14.54])for(let i=0;i<=13;i++)
  (k.posts??=[]).push([...at(a*u,44.5+i*.72),.44])
 for(const a of [-1,1])for(let i=0;i<=10;i++)
  (k.posts??=[]).push([...at(a*11.36,-.3-i*.81),.48])
 const [ox,oz]=at(0,0)
 const local=(x,z)=>{
  const dx=x-ox,dz=z-oz
  return [dx*Math.cos(e3.r)-dz*Math.sin(e3.r),(dx*Math.sin(e3.r)+dz*Math.cos(e3.r))*e3.sign]
 }
 const deck=k.y0-1.87
 function paving(x,z){
  const [u,v]=local(x,z),ground=level(x,z)+.21
  return lerp(ground,Math.max(ground,deck),clamp(v/4,0,1)*clamp((48-Math.abs(u))/12,0,1))
 }
 const nSteps=21,run=9.45,start=44.5
 function stairY(side,i){
  return lerp(deck,groundAt(...at(side*11.2,start+run))+.19,clamp((i+1)/nSteps,0,1))
 }
 platforms.push((x,z)=>{
  const [u,v]=local(x,z)
  if(v>=start&&v<=start+run&&Math.abs(u)>=8&&Math.abs(u)<=14.4)
   return stairY(Math.sign(u),Math.floor((v-start)*nSteps/run))
  if(v>=0&&inside(trimPoly,x,z))return paving(x,z)
 })
 // 외벽을 따라 광장 경계가 꺾인다. 낮은 쪽 유리창과 상부 투명 난간.
 const rail=0x657375
 function glazed(A,B,guard=true){
  const f=real.span(at(...A),at(...B),at(0,15),deck)
  const n=Math.ceil(f.L/1.48),w=f.L/n
  // 상부 보행자가 유리 난간을 넘어 도로로 떨어지지 않도록 한다.
  for(let i=0;i<=2*n;i++)(k.posts??=[]).push([...f.at(i*w/2-f.L/2,0),.47])
  for(let i=0;i<n;i++){
   const s=-f.L/2+i*w,m=s+w/2
   const top=paving(...f.at(m,0))-deck,bottom=level(...f.at(m,0))-deck-.35
   real.pane(f,s,s+w,bottom,top-.18,-.13,2,-3.7,3.7,.87)
   real.bar(f,m,-.32,bottom,w,top-bottom-.14,.11,0x425967)
   real.bar(f,s,0,bottom,.09,top-bottom,.26,rail)
   real.bar(f,m,.02,top-.3,w+.01,.26,.33,0xc8cbc6)
   if(top-bottom>1.32)real.bar(f,m,-.03,top-1.16,w,.07,.14,rail)
   if(!guard)continue
   real.bar(f,s,-.08,top-.06,.054,1.17,.055,rail)
   real.bar(f,m,-.08,top+1.07,w+.02,.056,.073,rail)
   const [x,z]=f.at(m,-.08)
   part(x,deck+top+.09,z,w-.055,.94,.026,0xacc5c6,f.r,glassBox)
  }
 }
 for(const i of [3,4,6,7])glazed(outline[i],outline[i+1])
 for(const a of [-1,1])glazed([a*14.4,start],[a*18,start])
 glazed([-8,start],[8,start])
 land.extra.push(()=>{
  const trees=[]

  // 6-a) 전면 명암 화강석 줄무늬 대광장(남서·남동 사선 차도 안쪽에 딱 맞춘 다각형 drape 포장!)
  {
   const u0=-58,u1=52,v0=-9,v1=46,W=u1-u0,L=v1-v0
   const cv=surface(mobileGraphics?1024:2048,mobileGraphics?512:1024)
   cv.scale(cv.canvas.width/W,cv.canvas.height/L);cv.translate(-u0,-v0)
   // 서측 평탄 광장(-58..-16) 균일 화강석 포장
   cv.fillStyle='#a8acab';cv.fillRect(u0,v0,42,L)
   // 중앙~동측(-16..+52) 굵은 명암 화강석 세로 줄무늬(폭 3.2m 교대, 브이월드 cnu67-front!)
   for(let u=-16,idx=0;u<u1;u+=3.2,idx++){
    cv.fillStyle=idx%2?'#c5c8c6':'#8e9495'
    cv.fillRect(u,v0,3.2,L)
   }
   cv.fillStyle='rgba(40,42,44,.12)'
   for(let v=v0;v<=v1;v+=1.6)cv.fillRect(u0,v,W,.04)
   // 동측 반원형 선큰 내부 어두운 바닥(u=+29, v=+4.5 중심 반지름 10.6m)
   cv.save();cv.beginPath();cv.arc(29,4.5,10.6,0,Math.PI);cv.closePath();cv.fillStyle='#5c6163';cv.fill()
   cv.fillStyle='#4e7042';cv.fillRect(18.6,4.5,20.8,2.2);cv.restore()
   // 서측 원형 선큰 내부 어두운 바닥(u=-26.5, v=+19.5 중심 반지름 10.8m)
   cv.save();cv.beginPath();cv.arc(-26.5,19.5,10.8,0,Math.PI*2);cv.fillStyle='#565b5e';cv.fill();cv.restore()
   const map=texture(cv);map.flipY=false;map.wrapS=map.wrapT=T.ClampToEdgeWrapping
   const mat=new T.MeshStandardMaterial({map,roughness:.94,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
   // 차도를 침범하지 않는 실제 광장 윤곽(남서·남동 사선 도로 경계 안쪽으로 깔끔하게 재단)
   const [ex,ez]=e3.at(0,0),cr=Math.cos(e3.r),sr=Math.sin(e3.r)
   const m=drape(trimPoly,.21,2.2,mat,(x,z)=>{
    const dx=x-ex,dz=z-ez,u=dx*cr-dz*sr,v=(dx*sr+dz*cr)*e3.sign
    return [(u-u0)/W,(v-v0)/L]
   })
   const pos=m.geometry.attributes.position
   // 서쪽 원형 중정은 기존 지형이 허용하는 깊이까지 내리고 보행교는 광장 높이에 둔다.
   for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i),[u,v]=local(x,z)
    const fall=clamp((10.85-Math.hypot(u+26.5,v-19.5))*1.7,0,1)
    pos.setY(i,lerp(paving(x,z),level(x,z)+.12,fall))
   }
   m.geometry.computeVertexNormals()
   m.receiveShadow=true;model.add(m)
   // 광장 다각형 및 남측 대계단 구역의 잔디와 자동 관목 정리
   const clearPoly=[at(-55,-8.8),at(45,-8.8),at(50,1),at(50,20),at(44,27),at(18,44.5),at(16,56),at(-16,56),at(-18,44.5),at(-34,37),at(-48,25),at(-56,14),at(-57,2)]
   const TNN=Math.sqrt(turf.length)
   for(let u=-57;u<=50;u+=.5)for(let v=-9;v<=56;v+=.5){
    const [tx,tz]=at(u,v)
    if(!inside(clearPoly,tx,tz))continue
    const ti=Math.floor((tx/D.size+.5)*TNN),tj=Math.floor((tz/D.size+.5)*TNN)
    if(ti>=0&&tj>=0&&ti<TNN&&tj<TNN)turf[tj*TNN+ti]=0
   }
   for(const list of [bushes,petals]){
    const keep=list.filter(q=>!inside(clearPoly,q[0],q[1]))
    list.length=0;list.push(...keep)
   }
  }

  // 6-b) 전면 광장 중앙 3D 흰색 'CNU' 조형물(브이월드 cnu67-front 확인, 받침대 상면에 밀착)
  {
   const [cx,cz]=at(5.2,16.5),cy=paving(cx,cz)
   part(cx,cy,cz,5.8,.32,1.15,0x6e7376,e3.r)
   g3.label(5.2,16.5,cy+.82-g3.y0,5.2,1.45,'CNU',{mode:'channel',font:'sans',color:'#f4f5f2',mainPx:260,weight:900,depth:.34,noShadow:true})
  }

  // 6-c) 서측 원형 유리 카페 파빌리온(브이월드 cnu67-top·front 좌측, u=-47.5, v=+10.5, 반지름 6.8m)
  {
   const [cx,cz]=at(-47.5,10.5),cy=level(cx,cz)+.22,R=6.6
   // 원형 화강석 기단 + 원통형 유리 커튼월 + 방사형 지붕 줄눈을 넣은 둥근 백색 지붕판
   part(cx,cy-.2,cz,R*2+.8,.45,R*2+.8,0xb8b8b2,0,pole)
   part(cx,cy+.25,cz,R*1.86,3.55,R*1.86,0x7d98a1,0,pole)
   // 원주 16개 검은 수직 멀리언 기둥
   for(let i=0;i<16;i++){
    const a=i/16*Math.PI*2
    part(cx+Math.cos(a)*R*.94,cy+.25,cz+Math.sin(a)*R*.94,.12,3.58,.12,0x373e42,0,pole)
   }
   part(cx,cy+3.8,cz,R*2.06,.48,R*2.06,0xdadcd7,0,pole)
   part(cx,cy+4.28,cz,R*2.1,.1,R*2.1,0xc0c4c2,0,pole)
   // 지붕 위 방사형 이음선(브이월드 cnu67-top 확인)
   for(let i=0;i<6;i++){
    const a=i/6*Math.PI
    part(cx,cy+4.38,cz,R*1.96,.03,.08,0x9a9f9e,a)
   }
   // 파빌리온 옆 야외 목재 벤치 3기
   for(const [bu,bv] of [[-40,12],[-41,6],[-53,16]])bench(...at(bu,bv),e3.r)
  }

  // 6-d) 서측 원형 선큰 광장 + 내부 Y자 대각 보행교(브이월드 cnu67-top·front 정밀 대조! u=-26.5, v=+19.5, R=10.8m)
  {
   const cu=-26.5,cv=19.5,R=10.8,seg=28
   const rimPt=a=>{const [x,z]=at(cu+Math.cos(a)*R,cv+Math.sin(a)*R);return [x,paving(x,z)+.01,z]}
   for(let i=0;i<seg;i++){
    const a0=i/seg*Math.PI*2,a1=(i+1)/seg*Math.PI*2
    const A=rimPt(a0),B=rimPt(a1)
    const mid=(a0+a1)/2,[x,z]=at(cu+R*Math.cos(mid),cv+R*Math.sin(mid))
    const floor=level(x,z),top=paving(x,z)
    part(x,floor,z,2*R*Math.sin(Math.PI/seg)+.03,top-floor,.44,0x868c8a,e3.r-mid-Math.PI/2)
    // 원형 석재 난간벽(0.42m) + 상부 어두운 금속 안전 난간(1.05m)
    beam([A[0],A[1]+.2,A[2]],[B[0],B[1]+.2,B[2]],.42,0xc6c4bc,.45)
    beam([A[0],A[1]+.98,A[2]],[B[0],B[1]+.98,B[2]],.055,0x495155)
    if(i%2===0)part(A[0],A[1]+.4,A[2],.05,.6,.05,0x495155,0,pole)
   }
   // 원형 선큰 내부를 가로지르는 Y자/꺾인 콘크리트 보행교(브이월드 cnu67-front!)
   const pW=rimPt(Math.PI*.96),pMid=at(cu+1.8,cv-.6),pE=rimPt(.12),pSE=rimPt(Math.PI*.42)
   const yM=paving(...pMid)+.07
   beam([pW[0],pW[1]+.18,pW[2]],[pMid[0],yM,pMid[1]],.28,0xc4c2ba,1.5)
   beam([pMid[0],yM,pMid[1]],[pSE[0],pSE[1]+.18,pSE[2]],.28,0xc4c2ba,1.5)
   beam([pMid[0],yM,pMid[1]],[pE[0],pE[1]+.18,pE[2]],.28,0xc4c2ba,1.3)
   // 원형 선큰 남서쪽 녹지 둔덕 위 관목 군락(브이월드 cnu67-front 확인)
   for(let i=0;i<14;i++){
    const a=Math.PI*.55+i*.11,rr=R+2.2+(i%3)*1.8
    bushes.push([...at(cu+Math.cos(a)*rr,cv+Math.sin(a)*rr),.85+(i%3)*.25,1.35])
   }
  }

  // 6-e) 동측 반원형 선큰 광장(브이월드 cnu67-top·front·cnu51-top 확인! u=+29, v=+4.5, R=10.6m)
  {
   const cu=29,cv=4.5,R=10.6,seg=18
   const rimPt=a=>{const [x,z]=at(cu+Math.cos(a)*R,cv+Math.sin(a)*R);return [x,paving(x,z)+.01,z]}
   for(let i=0;i<seg;i++){
    const a0=i/seg*Math.PI,a1=(i+1)/seg*Math.PI
    const A=rimPt(a0),B=rimPt(a1)
    beam([A[0],A[1]+.24,A[2]],[B[0],B[1]+.24,B[2]],.48,0xc8c6be,.52)
    beam([A[0],A[1]+1.02,A[2]],[B[0],B[1]+1.02,B[2]],.055,0x495155)
    if(i%2===0)part(A[0],A[1]+.46,A[2],.05,.58,.05,0x495155,0,pole)
   }
   // 반원 직선 북측 경계 옹벽 + 녹지 화단 띠
   const L0=rimPt(Math.PI),R0=rimPt(0)
   beam([L0[0],L0[1]+.26,L0[2]],[R0[0],R0[1]+.26,R0[2]],.52,0xc8c6be,.55)
   for(let u=20;u<=38;u+=1.5)bushes.push([...at(u,5.6),.76,1.05])
  }

  // 남쪽 두 계단과 중앙 유리 입면. 계단 단수와 높이는 사진 및 도로 고도 비례 추정.
  for(const a of [-1,1]){
   const tr=run/nSteps
   for(let i=0;i<nSteps;i++){
    const v=start+(i+.5)*tr,h=stairY(a,i)
    const [x,z]=at(a*11.2,v),foot=level(x,z)-.24
    part(x,foot,z,6.4,h-foot,tr+.018,i%2?0xc6c3bb:0xbdbbb4,e3.r)
    const [nx,nz]=at(a*11.2,v+tr*.41)
    part(nx,h+.003,nz,6.37,.013,.05,0xe0dfda,e3.r)
   }
   for(const u of [a*7.86,a*14.54]){
    const end=stairY(a,nSteps-1)
    const point=(t,h)=>{const [x,z]=at(u,start+t*run);return [x,lerp(deck,end,t)+h,z]}
    beam(point(0,.09),point(1,.09),.41,0xcac8bf,.3)
    beam(point(0,1.02),point(1,1.02),.065,rail)
    for(let i=0;i<=7;i++)beam(point(i/7,.24),point(i/7,1.02),.055,rail)
    for(let i=0;i<nSteps;i++){
     const [x,z]=at(u,start+(i+.5)*tr),foot=level(x,z)-.25
     part(x,foot,z,.28,stairY(a,i)-foot+.12,tr+.02,0xc2c2ba,e3.r)
    }
   }
  }
  // 저층 현관의 프레임과 투명한 문 위 채광부
  const low=level(...at(0,start))+.19
  for(const u of [-3,0,3]){
   for(const s of [-1.35,0,1.35]){
    const [x,z]=at(u+s,start+.05)
    part(x,low,z,.085,deck-low-.3,.17,0x677478,e3.r)
   }
  }
  // 계단 사이의 하부 유리벽 앞과 보도 사이를 석재로 잇는다.
  g3.apron({u:[-7.67,7.67],v:[44.51,54],roads:[],side:'#aaaead',tile:[.8,.55]})
  const leaves=new T.MeshStandardMaterial({map:leafTexture(false),alphaTest:.42,side:T.DoubleSide,vertexColors:true,roughness:.91})
  const crowns=new T.InstancedMesh(crownGeometry('wide'),leaves,8)
  let treeIndex=0
  // 항공사진의 서쪽 수목 군락과 동쪽 식재 띠. 식재 간격은 추정.
  for(const [u,v,w,l] of [[-25,-4,17,5],[-25,34.7,9,3.4],[24,34,8,3.4],[35,24,7,4]]){
   const [x,z]=at(u,v),y=paving(x,z)
   part(x,y-.48,z,w,.8,l,0xc0bdb1,e3.r)
   part(x,y+.32,z,w-.34,.07,l-.34,0x738350,e3.r)
   for(let i=0;i<Math.floor(w/1.18);i++)for(const a of [-1,1]){
    const [p,q]=at(u-w/2+.83+i*1.15,v+a*(l/2-.81))
    part(p,y+.64,q,1.53,.92,1.31,i%3?0x576e33:0x77944c,0,ball)
   }
   for(const s of [-.26,.26]){
    const [p,q]=at(u+w*s,v)
    const h=3.1+treeIndex%3*.56
    part(p,y+.38,q,.15,h*.68,.15,0x645040,0,pole)
    dummy.position.set(p,y+.34,q);dummy.rotation.set(0,treeIndex*2.4,0);dummy.scale.set(h,h,h);dummy.updateMatrix()
    crowns.setMatrixAt(treeIndex,dummy.matrix)
    crowns.setColorAt(treeIndex,new T.Color().setHSL(.21+treeIndex*.008,.25,.78))
    treeIndex++
   }
  }
  crowns.castShadow=crowns.receiveShadow=true
  model.add(crowns)

  // 6-g) 광장 보행등·벤치·수목(브이월드 cnu67-top·front 및 로드뷰 cnu-51)
  for(const [lu,lv] of [[-15.5,8],[-15.5,24],[-15.5,38],[15.5,8],[15.5,24],[15.5,38],[44,12],[44,28]]){
   const [lx,lz]=at(lu,lv),ly=paving(lx,lz)
   part(lx,ly,lz,.2,.42,.2,0x494f52,0,pole)
   part(lx,ly+.42,lz,.095,3.7,.095,0x5f666a,0,pole)
   part(lx,ly+4.12,lz,.48,.16,.48,0xf3efe2,0,pole)
   part(lx,ly+4.28,lz,.56,.07,.56,0x41474a,0,pole)
  }
  for(const [bu,bv] of [[-15.2,14],[-15.2,30],[15.2,18],[15.2,32]]){
   const [x,z]=at(bu,bv),y=paving(x,z)
   for(const v of [-.72,.72]){
    const [p,q]=at(bu,bv+v)
    part(p,y,q,.48,.43,.08,rail,e3.r)
   }
   for(let i=-2;i<=2;i++){
    const [p,q]=at(bu+i*.128,bv)
    part(p,y+.43,q,.113,.055,1.87,0x906b48,e3.r)
   }
  }
  for(const [tu,tv] of [[-38,26],[-44,31],[-52,24],[34,34],[42,30]])trees.push(at(tu,tv))

  // 6-h) 서측(e0 앞) 저층 콘크리트 환기구 옹벽 + 서측 주차장 장애인 구획·바퀴 멈춤턱(로드뷰 cnu-67 정밀 대조!)
  {
   const e0=k.edge(0)
   // 로드뷰 cnu-67에 보이는 밝은 회색 콘크리트 환기구 옹벽(높이 ~1.25m, 상단 두겁 + 우측 어두운 루버 그릴)
   const [wx,wz]=e0.at(3.5,2.6),wy=level(wx,wz)
   part(wx,wy-.2,wz,19.5,1.42,1.65,0xcfd1cd,e0.r)
   part(wx,wy+1.22,wz,19.8,.12,1.88,0xe2e4df,e0.r)
   const [vx,vz]=e0.at(8.2,3.42)
   part(vx,wy+.78,vz,6.2,.36,.08,0x373e41,e0.r)
   const vent=real.frame(e0,wy)
   for(let i=0;i<5;i++)real.bar(vent,8.2,3.49,.79+i*.077,6.2,.024,.105,0x80888a)
   for(let i=0;i<=6;i++)real.bar(vent,5.1+i*1.033,3.5,.78,.04,.36,.1,0x666c6b)
   for(let i=0;i<=9;i++)real.bar(vent,-6+i*2.1,3.436,0,.018,1.22,.025,0x969995)
   // 6개 멈춤턱 쌍에 맞춘 백색 주차선. 끊어진 북쪽 끝의 구획 수는 추정.
   const parking=gateFrame(...e0.at(0,0),e0.r)
   parking.apron({u:[-5.1,11.35],v:[3.58,8.85],roads:[],side:'#606064',tile:[16.45,5.27],draw:({c})=>{
    c.fillStyle='#eeeee7'
    for(let i=0;i<=6;i++)c.fillRect(-4.88+2.65*i,3.63,.11,5.12)
    c.fillRect(-4.88,3.63,16,.11)
   }})
   // 로드뷰 cnu-67의 환기 옹벽 바로 앞 주차 바퀴 멈춤턱 열
   for(let i=0;i<6;i++){
    const s=-3.5+i*2.65
    for(const ds of [-.55,.55]){
     const [px,pz]=e0.at(s+ds,4.4),py=level(px,pz)+.225
     part(px,py,pz,.5,.12,.16,0x3a3b38,e0.r)
     part(px,py+.12,pz,.22,.014,.165,0xdfb03a,e0.r)
    }
   }
   // 서측 주차장 동남단 장애인 주차 구획 3면(브이월드 cnu67-top 좌하단 파란 구획 확인!)
   const g0=gateFrame(...e0.at(0,0),e0.r)
   g0.apron({u:[14.5,23.5],v:[4.5,10.5],roads:[],side:'#5c5f62',tile:[9,6],draw:({c})=>{
    for(let i=0;i<3;i++){
     const u=14.8+i*2.8
     c.fillStyle='#326a96';c.fillRect(u,4.8,2.75,5.2)
     c.fillStyle='#f4f4f0';c.font='1.7px sans-serif';c.textAlign='center';c.fillText('♿︎',u+1.38,7.9)
     c.strokeStyle='#efeee6';c.lineWidth=.11;c.strokeRect(u,4.8,2.75,5.2)
    }
   }})
  }

  plantTrees(trees)
 })
}
// 68 학군단: 길가의 긴 유리 1층과 크림·흰 띠, 옥상 깃대 난간
designs[68]=k=>{k.mass(k.p,0,4,{all:'wtile/pair/4',7:'dark/shop/4',0:'dark/shop/4'},{cope:null});k.p.forEach((_,j)=>{const W=E(k,j);k.box(j,0,.5,3.5,W*2+1,1,1.2,0xe6e6e1);k.box(j,0,.7,4.5,W*2+1.2,.5,1.4,0xd8d9d5);k.box(j,0,.35,5,W*2+.6,2.2,.8,0xe0d3b2)});k.mass(shrink(k.p,.72),5,9.4,{all:'wtile/pair/4'},{cope:0xdcd5c0});const W=E(k,7);k.columns(7,Array.from({length:9},(_,i)=>-W+3+i*(W*2-6)/8),.1,0,3.6,.6,0xe0d3b2,false);for(let i=0;i<15;i++){const s=-W+3+i*(W*2-6)/14;k.box(7,s,.3,7.2,.07,3.8,.07,0xdfe3e3);k.box(7,s+.55,.3,9.8,1,.7,.04,[0xb8453f,0x3f62a0,0xe8e8e4,0x4f8a5f,0xd9b64c][i%5])}k.box(7,0,.5,8,W*2,.07,.07,0x9a9e98);k.box(7,0,.5,7.6,W*2,.05,.05,0x9a9e98);k.door(7,-8,0,{w:4,canopy:0,known:true,path:5});k.sign(7,-8,1.2,5.4,'학생군사교육단',1);k.door(3,0,0,{w:3.4,canopy:2});back(k,6,4)}
// 69~82 학생생활관
const dorm=(k,H,name,j,o={})=>{const {mat='beige',base='umber',b=7.2,top=true,step=3.6,short=9}=o;k.mass(k.p,0,H,Object.fromEntries([['all',[[b,`${base}/dorm/${step}`],[H,`${mat}/dorm/${step}`]]],...k.p.map((_,q)=>[q,E(k,q)*2<short?[[b,`${base}/blank`],[H,`${mat}/slit/${step}`]]:null]).filter(a=>a[1])]),{cope:0x9b6f55});k.p.forEach((_,q)=>{const W=E(k,q);if(W*2<short)return;bands(k,q,-W,W,b+step,H-2,step*2,.08,0xcabda6,.14);if(top)strip(k,q,-W,-W+Math.min(6,W*.7),H-step*2,H,`${base}/dorm/${step}`,.12)});k.sign(j,E(k,j)-3.4,.25,H-2.8,name,1.8,NAVY)}
// 7~11동 광장. 벽돌을 가로로 깐 세 갈래 길과 회색 광장을 분리한다.
const residenceCourt=[[-3,-483],[34,-478],[50,-480],[75,-475],[93,-473],[91,-457],[78,-458],[58,-461],[46,-466],[42,-434],[32,-429],[18,-431],[21,-461],[-4,-466]]
land.paved.push((x,z)=>x>=-4&&x<=93&&z>=-483&&z<=-429&&inside(residenceCourt,x,z))
land.extra.push(()=>{
 const paving=(ring,direction,offset)=>{
  const c=surface(256,256)
  c.fillStyle=direction?'#aa8370':'#a7a6a3';c.fillRect(0,0,256,256)
  for(let j=0;j<16;j++)for(let i=0;i<8;i++){
   c.fillStyle=direction?(j<3?'#d3b596':(i+j)%4?'#bb8065':'#b4715c'):(i*7+j)%11?'#bdbcb7':'#e3e0d7'
   c.fillRect(i*32,j*16,31,15)
  }
  const map=texture(c)
  map.wrapS=map.wrapT=T.RepeatWrapping
  const mat=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.94})
  model.add(drape(ring,offset,1.2,mat,(x,z)=>{const a=x*.992+z*.125,b=-x*.125+z*.992;return direction===1?[b/4,a/3.4]:[a/4,b/3.4]}))
 }
 paving(residenceCourt,0,.116)
 paving([[0,-479],[26,-476],[25,-467],[-1,-470]],1,.133)
 paving([[49,-475],[91,-470],[90,-461],[48,-466]],1,.133)
 paving([[23,-456],[36,-454],[33,-432],[20,-434]],2,.133)
})
// 10동 서쪽의 벽돌 기단과 네 열의 연속창. 북쪽에는 광장 쪽으로 긴 차양이 이어진다.
designs[69]=k=>{
 const H=28.8
 k.mass(k.p,0,H,{all:[[7.2,'umber/pair/3.6'],[H,'terra/dorm/3.6']],0:[[7.2,'umber/blank'],[H,'beige/blank']],7:[[7.2,'umber/blank'],[H,'beige/blank']]},{cope:0xdad7d0})
 for(let i=0;i<4;i++){
  const s=-11.3+i*4.6
  k.box(0,s,.13,4.38,3.46,1.27,.22,0x425660,glassBox)
  for(let a of [-1.71,-.73,.73,1.71])k.box(0,s+a,.28,4.36,.07,1.32,.08,0xe3dfd1)
  for(let y of [4.32,5.67])k.box(0,s,.28,y,3.56,.08,.08,0xe3dfd1)
  for(let f=0;f<6;f++){
   const y=7.2+3.6*f
   k.box(0,s,.16,y,4.6,1.14,.28,0x94594a)
   k.box(0,s,.15,y+1.14,4.52,2.4,.22,0x547381,glassBox)
   for(let dx of [-1.42,1.42])k.box(0,s+dx,.29,y+1.13,.09,2.44,.08,0xd1d5d0)
   k.box(0,s,.29,y+2,4.5,.09,.08,0xd3d9d6)
  }
 }
 k.fins(0,-13.6,4.8,5,7.1,21.75,.32,.26,.37,0xd9ccbb)
 strip(k,0,4.8,5.68,3.6,H,'aqua/cwband/3.6',.24)
 for(let f=2;f<=6;f++)k.box(0,9.68,.1,f*3.6,8,.12,.23,0x938785)
 k.box(0,9.67,.12,21.9,7.8,6.2,.2,0x9a604a)
 k.sign(0,11,.35,H-.97,'10동',.91,NAVY)
 k.deck(k.rect(0,6,12,1.75,0),.45,0xbab9af)
 k.stairs(0,6,12,1.75,3,0xb9b6ad,.38)
 k.ramp(0,-1,6.1,.92,.45,1.57,0xc5c2bb)
 k.box(0,2.55,1.78,-.1,7.2,.85,.18,0xe1e0d9)
 k.door(0,9,0,{w:4,canopy:0,y:.45,known:true,path:6,approach:12})
 k.door(1,8,0,{w:3.4,canopy:2.2});back(k,5,0)
 for(let i=0;i<11;i++){
  const s=3.96-i*2.64
  k.box(7,s,1.6,2.88,2.65,.11,3.42,0x655a51)
  k.box(7,s,1.6,2.98,.06,.1,3.45,0x938c80)
  k.box(7,s-1.32,3.16,0,.075,2.92,.075,0x9d9d98,cube,k.p,true)
  for(let h of [.42,.78,1.04])k.box(7,s,3.16,h,2.67,.044,.044,0xb8b9b4)
 }
}
// 11동 북쪽. 두꺼운 흰 벽 사이에 유리와 개방 복도가 따로 보인다.
designs[70]=k=>{
 const H=54
 k.mass(k.p,0,H,{all:'beige/dorm/3.6',3:'white/blank',1:'white/blank'},{cope:WHITE})
 for(let j of [1,3]){
  strip(k,j,-1.29,.63,0,H-3.6,'aqua/cw/3.6',.18)
  for(let s of [-2.52,3.17])strip(k,j,s-1.07,s+1.07,0,H-3.6,'granite/dorm/3.6',.15)
  k.box(j,1.42,.14,0,1.28,H-3.6,.2,0x454949)
  for(let f=1;f<14;f++){
   k.box(j,1.42,.27,f*3.6,1.39,.18,.25,0xd5c8ac)
   for(let h of [.35,.68,.99])k.box(j,1.42,.34,f*3.6+h,1.33,.052,.062,0xb0b4b5)
  }
  for(let s of [-3.77,-1.4,.72,2.16,4.42])k.box(j,s,.33,0,.16,H-3.6,.42,0xd8cdb9)
 }
 for(let f=1;f<14;f++)for(const s of [-2.52,3.17]){
  k.box(3,s,.3,f*3.6+1,1.67,1.56,.14,0x4b646b,glassBox)
  k.box(3,s,.42,f*3.6+1.43,1.68,.06,.08,0xb7c1c0)
 }
 k.sign(3,6.1,.3,H-3.1,'11동',1.34,NAVY)
 k.door(3,-2,.43,{w:3.6,h:2.8,canopy:1.6,known:true,path:4.2,approach:16})
 k.door(1,0,.4,{w:4,canopy:2.4})
}
// 71 1동: 주황·붉은 벽돌 줄무늬 고층
designs[71]=k=>{const H=32.4;k.mass(k.p,0,H,{all:'russet/dorm/3.6',0:'orange/blank',2:'terra/blank',5:'orange/blank',3:'terra/dorm/3.6'},{cope:0x9b6f55});for(const j of [0,5]){const W=E(k,j);for(const [y,h,c] of [[7.2,1,0x6d4a44],[11,3.4,0x9a5347],[16,1,0x6d4a44],[20,3.4,0x9a5347],[25,1,0x6d4a44],[28.2,3.6,0x9a5347]])k.box(j,0,.06,y,W*2,h,.14,c);strip(k,j,-W,W,0,5,'gray/blank',.2)}for(const j of [7,1]){const W=E(k,j);for(let s=-W+4;s<W;s+=7.2)strip(k,j,s-1,s+1,3.6,H,'brick/blank',.25);strip(k,j,-2.6,2.6,3.6,H+2.4,'aqua/cwband/3.6',.6);strip(k,j,-4.4,-2.6,3.6,H+2.4,'brick/blank',.7)}
 // 북서쪽 주차장에서 보이는 1-7 출입구와 둥근 차양
 const j=6
 strip(k,j,-E(k,j),E(k,j),0,7.2,'slate/dorm/3.6',.15)
 strip(k,j,-.97,1.67,10.8,H,'aqua/cw/3.6',.3)
 for(const s of [-5.82,-1.87,2.08])k.box(j,s,.45,0,.89,10.86,.54,WHITE)
 for(const y of [3.46,7.07,10.17])k.box(j,-1.87,.48,y,8.79,.72,.56,WHITE)
 for(const a of [-1,1])k.box(j,a*2.33,2.98,0,.43,3.51,.49,CREAM)
 const arch=x=>3.53+.79*(1-(x/2.92)**2)
 for(let a=-6;a<6;a++){
  const x=a*2.92/6,u=(a+1)*2.92/6
  k.brace(j,x,arch(x),u,arch(u),3.24,.42,0xc08c5d)
  k.box(j,(x+u)/2,1.64,arch((x+u)/2)-.11,.502,.2,3.18,0xbba58d)
 }
 k.door(j,0,.21,{w:3.38,h:2.85,canopy:0,known:true,path:5,approach:7})
 wallLetters(k,j,0,.31,3.19,1.67,.6,'1-7','#26292b')
 k.door(7,0,0,{w:4.6,h:3,canopy:3,path:7});k.door(1,0,0,{w:3.6,canopy:2.2});back(k,4,4)}
// 72·73 2·3동: 갈색 벽돌 3층, 붉은 모임지붕 처마와 흰 세로 창칸
const redroof=(k,name,js,j,steps)=>{const H=11.8;std(k,H,'cocoa',{face:'blank',step:3.7,short:15,end:'sparse',cope:null});for(const q of js){const W=E(k,q),n=Math.round(W*2/4.2);for(let i=0;i<n;i++){const s=-W+(i+.5)*W*2/n;k.box(q,s,.08,.6,1.9,H-1,.16,0xe0dbcf);for(let f=0;f<3;f++){k.box(q,s,.18,f*3.7+1.5,1.6,1.5,.08,0x4d5a60,glassBox);k.box(q,s+.3,.4,f*3.7+.7,.8,.55,.45,0xe3e6e6)}}k.mass(k.rect(q,-W,W,1.1,-6.8),H,H+.9,'cred/blank',{cope:null,roof:0xa8433a});k.gable(k.rect(q,-W,W,.6,-13),0,H+.9,1.8,0xa8433a,.7)}k.porch(j,0,0,{w:8,d:3.6,h:3.4,color:WHITE,text:name});k.door(j,0,0,{w:4,h:2.8,canopy:0,known:true,path:6,steps})}
designs[72]=k=>{redroof(k,'학생생활관 2동',[9,3,1,7],1,2);back(k,9,8)}
// 3동은 남측 돌출부가 아니라 횡단보도를 마주 보는 안쪽 벽에 현관이 있다.
designs[73]=k=>{
 const e=k.edge(3),s=E(k,3)-5.55,H=14.4
 k.mass(k.p,0,H,'brick/blank',{cope:0x974537,roof:0xa9aba6,autoRoof:false})
 for(const j of [3,5,9,11]){
  const w=E(k,j),n=Math.round(2*w/4.2)
  k.box(j,0,.2,H-.35,2*w+.22,.39,.67,0x9d4339)
  for(let i=0;i<n;i++){
   const u=-w+(i+.5)*2*w/n,porch=j===3&&Math.abs(u-s)<4.45
   k.box(j,u,.08,porch?4.98:.36,2.64,H-(porch?5.38:.76),.2,0xe3e1da)
   for(let f=porch?1:0;f<4;f++){
    const y=1.26+3.6*f
    for(const a of [-.56,.56])k.box(j,u+a,.22,y,1.04,1.71,.09,0x516d77,glassBox)
    k.box(j,u,.28,y+1.21,2.23,.06,.07,0xc6cac6)
    k.box(j,u+.57,.45,y-.73,.92,.6,.49,0xd8dcda)
    k.box(j,u+.47,.71,y-.66,.56,.42,.04,0x838c8b)
   }
  }
 }
 k.deck(k.rect(3,s-4.4,s+4.4,4.72,0),.75,0xc4c2ba)
 k.stairs(3,s-4.38,s+4.38,4.7,5,0xbbb9b1,.36)
 k.ramp(3,s-13.5,s-4.38,3.46,.75,1.58)
 k.columns(3,[s-3.78,s+3.78],4.12,.75,3.32,.6,0xa9adac,false)
 k.box(3,s,2.46,4.04,9.1,.94,5,0xc9cfce)
 k.box(3,s,4.98,4.89,9.12,.09,.12,0x909a9f)
 k.door(3,s,.11,{w:5.1,h:2.86,y:.75,canopy:0,known:true,path:6,approach:10})
 const g=gateFrame(...e.at(s,0),e.r),y=k.y0-g.y0+4.49
 g.label(-2.5,5.01,y,3.13,.84,'N5-1',{mode:'channel',color:'#2d3269',depth:.095,weight:800})
 g.label(1.55,5.01,y,4.16,.66,'학생생활관',{mode:'channel',color:'#2d3269',depth:.065,weight:700})
 k.box(4,0,.06,3.4,1.21,1.08,.1,0xe1e3e1)
 k.sign(4,0,.14,3.92,'3동',.49,'#292f49')
 const side=k.edge(4),id=gateFrame(...side.at(0,0),side.r)
 id.label(0,.22,k.y0-id.y0+8.2,3.46,1.14,'N5-1',{mode:'channel',color:'#e3e5e4',depth:.1,weight:800})
 back(k,11,8)
}
// 74 생활관 4동: 붉은 벽돌 5층, 흰 덮개돌의 경사 끝벽과 창마다 달린 실외기
const slope=(k,name,front,end)=>{const H=17.6;redbrick(k,H,{face:'dorm',step:3.5,short:16,end:'blank',cope:0xdedbd2});for(const j of front){const W=E(k,j),n=Math.round(W*2/3.6);for(let i=0;i<n;i++)for(let f=0;f<5;f++)k.box(j,-W+(i+.5)*W*2/n+.7,.42,f*3.5+.4,.9,.65,.5,0xdfe1df)}for(const j of end){const W=E(k,j);k.box(j,0,.3,H-.3,W*2+.6,.8,1,0xe0ddd4)}k.sign(end[0],0,.2,H-3.4,name,1.7,'#e8e4da');strip(k,front[0],-2.4,2.4,3.4,H+1,'gray/pair/3.5',.3);k.door(front[0],0,0,{w:3.6,h:2.8,canopy:2.4,known:true,path:6})}
designs[74]=k=>{slope(k,'4동',[3,7],[4,0]);back(k,5,3)}
// 5·6동은 주차장 쪽에 크림색 방과 주황색 방, 그 사이에 난간이 있는 유리창이 보인다.
// 6동 끝벽 사진의 상부 여섯 칸과 하부 두 층으로 추정. 5동의 지붕선은 사진에서 잘린다.
function courtDorm(k){
 const floors=8,step=3.18,H=floors*step,w=E(k,1),n=k.id===75?3:5,pitch=2*w/n
 k.mass(k.p,0,H,{all:'terra/blank',3:'terra/dorm/3.18'},{cope:0xd8d3c5,autoRoof:false})
 for(const j of [0,2]){
  const a=E(k,j)
  k.box(j,0,.12,0,2*a,2*step,.26,0x666366)
  for(let f=2;f<floors;f++)k.box(j,0,.075,f*step+.14,2*a-1.07,step-.28,.16,0xd5b498)
  k.box(j,0,.16,H-.14,2*a+.74,.24,.82,CREAM)
 }
 for(let b=0;b<n;b++){
  const s=(b-(n-1)/2)*pitch,brick=b%2===1
  const l=s-pitch*.5,r=l+pitch*.685,t=(l+r)/2,u=(s+pitch*.5+r)/2
  for(const [lo,hi,c] of [[0,step*2,brick?0x706b68:0xd7cab5],[step*2,H,brick?0xb76549:0xd7cab5]])
   k.box(1,t,brick?.17:.45,lo,r-l,hi-lo,brick?.39:.96,c)
  const o=brick?.42:.98
  k.box(1,t,o-.18,H-.19,r-l+.23,.2,.83,CREAM)
  for(let f=0;f<floors;f++){
   const y=f*step
   for(const a of [-1,1]){
    const x=t+a*pitch*.164
    if(f===0&&(Math.abs(x)<3.15||k.id===76&&Math.abs(x-16)<2.16))continue
    k.box(1,x,o,y+.99,pitch*.236,1.68,.13,0x303538)
    k.box(1,x,o+.08,y+1.08,pitch*.221,1.51,.053,0x42585d,glassBox)
    k.box(1,x,o+.13,y+1,.076,1.66,.062,0x23282b)
   }
   if(!f&&(Math.abs(u)<3||k.id===76&&Math.abs(u-16)<2.37))continue
   const span=pitch*.313
   k.box(1,u,.09,y+.22,span,2.72,.14,0x415258,glassBox)
   k.box(1,u,.31,y+.02,span,.24,.65,0xc2bcb1)
   k.box(1,u,.6,y+1.26,span,.094,.086,0xd3d2ca)
   for(let h=-4;h<=4;h++)k.box(1,u+h*span/9,.6,y+.26,.049,1,.057,0xb8bdb8)
  }
 }
 k.door(1,0,1,{w:3.6,h:2.8,canopy:2.4,known:false,path:6})
 back(k,3,8)
}
designs[75]=courtDorm
designs[76]=k=>{courtDorm(k);k.door(1,16,1,{w:3,canopy:1.8,main:false})}
// 77 7동: 갈색 벽돌 아랫단에 상가, 위는 밝은 타일
designs[77]=k=>{const H=36;dorm(k,H,'7동',12,{b:14.4});const W=E(k,12);strip(k,12,-W+1,W-1,.2,3.6,'smoke/shop/3.4',.2);k.box(12,0,1.1,3.6,W*2,.4,2.2,0x8b7166);k.box(12,-W+9,.5,4.4,14,2.2,.4,0x20262b);k.sign(12,-W+9,.75,5,'학생생활관',.8,'#f0c65a');for(let i=0;i<6;i++)k.box(12,-W+4+i*6.6,.35,2.9,4.6,.65,.1,[0x3d5f8a,0x8a5548,0x2f3a48,0x5f8a7a,0xb3873f,0x43494c][i]);strip(k,12,2,7,14.4,H,'dark/cwband/3.6',.15);k.door(12,2,.2,{w:5,h:3,canopy:0,known:true,path:10});for(const s of [-12,12])k.door(12,s,.2,{w:3,h:2.8,canopy:0,path:6,main:false});k.door(7,0,0,{w:4,canopy:2.4});back(k,1,0);k.door(6,0,0,{w:3.6,canopy:2.2})}
// 78 8동: 밝은 타일 8층, 모서리의 휜 유리 로비
// 8동 남서쪽의 원형 유리 로비와 외부 기둥. 서쪽 출입층은 현관 앞 지면을 기준으로 한다.
designs[78]=k=>{
 const edge=k.edge(6),y=level(...edge.at(6,2))-k.y0+.11,H=29+y
 k.mass(k.p,0,H,{all:[[y+7.2,'umber/dorm/3.6'],[H-7.2,'beige/dorm/3.6'],[H,'terra/dorm/3.6']],6:[[y+7.2,'smoke/cw/2.4'],[H-7.2,'beige/dorm/3.6'],[H,'terra/dorm/3.6']]},{cope:0xcfccc6})
 k.drum([61.8,-482.5],7.38,7.65,y,y+6.9,'smoke/cw/2.3',{sides:32,cope:0xdedbd1,autoRoof:false})
 for(const j of [6,7,8,9,10]){
  const W=E(k,j)
  k.box(j,0,.64,y+6.82,W*2+.95,.38,1.68,0xe5ddcf)
  k.box(j,0,.66,y+7.2,W*2+.96,.48,1.65,0x896351)
 }
 for(let s of [-10.8,-4.9,1,10.96])k.box(6,s,1.24,y-.21,.65,7.14,.65,0xe3e0d6)
 k.sign(7,0,.25,H-1.9,'8동',1.04,NAVY)
 k.door(6,6,.23,{w:4.8,h:3,y,canopy:0,known:true,path:5,approach:9})
 k.door(21,6,0,{w:3.6,canopy:2.2});k.door(20,0,0,{w:3.6,canopy:2.2});back(k,15,0)
}
// 9동 서쪽 출입구. 카카오 1215432667에서 보이는 창 네 열과 옥상 가림판.
designs[79]=k=>{
 const H=57.6
 k.mass(k.p,0,H,{all:'white/dorm/3.6',0:'white/blank',1:'white/slit/3.6',3:'white/slit/3.6'},{cope:0xf0efeb})
 strip(k,0,-10.97,2.86,0,7.2,'umber/pair/3.6',.17)
 strip(k,0,2.89,4,0,H-1.6,'aqua/cwband/3.6',.25)
 for(let f=2;f<16;f++){
  const y=f*3.6
  k.box(0,-4,.11,y,13.94,3.59,.17,0xd5c7b8)
  k.box(0,-4,.21,y,14,.14,.25,0x787472)
  for(let i=0;i<4;i++){
   const s=-9.14+i*3.46
   k.box(0,s,.27,y+1,1.92,1.45,.15,0x47616c,glassBox)
   k.box(0,s,.39,y+1.43,1.9,.074,.066,0xd0d2cc)
   k.box(0,s,.39,y+1,.064,.45,.065,0xd0d2cc)
  }
 }
 k.fins(0,-10.96,2.92,21,H-11.1,11.52,.098,.22,.61,0x67554a)
 for(let f=0;f<=8;f++)k.box(0,-4,.59,H-11.1+f*1.42,14,.09,.22,0x67554a)
 k.sign(0,7.32,.2,H-4.35,'9동',1.34,NAVY)
 k.door(0,-1.42,.2,{w:4.4,h:2.9,canopy:1.3,known:true,path:5.5,approach:15})
 back(k,2,4)
}
// 80 평생교육원. 동측 도로에서 올라가는 보행교와 붉은 곡면 외벽
designs[80]=k=>{
 const H=12
 // 입구 상부 테라스는 기존 지붕을 관통하지 않도록 낮은 동과 높은 동을 나눈다.
 const front=[[-477,96],[-477,87.9],[-485.3,87.9],[-485.3,96]]
 const lower=[...k.p.slice(0,6),[-486.89,96],front[0],front[1],...k.p.slice(8)]
 k.mass(lower,0,8.13,{all:'orange/ribbon/4',7:'smoke/shop/4',11:'cream/sparse/4',13:'cream/blank',12:'cream/sparse/4'},{cope:WHITE,autoRoof:false})
 const upper=[...k.p.slice(0,6),[-485.4,98.64],[-494.6,95.1],[-496.1,86.2],[-489.9,80],k.p[9],...k.p.slice(10)]
 k.mass(upper,8.14,H,{all:'orange/ribbon/4',10:'cream/sparse/4',12:'cream/blank',11:'cream/sparse/4'},{cope:WHITE,autoRoof:false})
 for(let j=0;j<6;j++)bands(k,j,-E(k,j),E(k,j),4,H+.4,4,.21,WHITE,.16)
 k.drum([-488.2,90.4],5.43,5.43,8.15,14.37,'aqua/cw/3.11',{cope:WHITE,sides:24})
 const terrace=Array.from({length:15},(_,i)=>{
  const a=1.35-i*2.7/14
  return [-487.95+11.18*Math.cos(a),92+11.18*Math.sin(a)]
 })
 k.mass(terrace,7.63,8.19,'orange/blank',{cope:null,autoRoof:false,soffit:CONC})
 let last
 for(let i=0;i<=14;i++){
  const a=-1.35+i*2.7/14,x=-487.95+10.91*Math.cos(a),z=92+10.91*Math.sin(a)
  if(i%2===1)part(x,k.y0+8.1,z,.24,3.23,.24,WHITE,0,pole)
  if(last)for(const [y,h,w,c] of [[11.23,.55,.36,CREAM],[8.52,.049,.055,CONC],[9.11,.069,.075,WHITE]])
   beam([last[0],k.y0+y,last[1]],[x,k.y0+y,z],h,c,w)
  last=[x,z]
 }
 k.box(0,0,.16,7.49,8.48,.52,.41,0xb66e55,cube,front)
 const floor=k.y0+3.64,road=level(-454,92)+.12
 k.door(0,-.05,0,{w:4.6,h:3.04,y:3.64,canopy:0,known:true,approach:23,path:0},front)
 k.box(0,-.05,1.23,6.87,6.08,.23,2.64,0x554b42,cube,front)
 k.box(0,-.05,-.08,10.92,5.31,.66,.79,CREAM,cube,front)
 const g=gateFrame(-477,92,Math.PI/2)
 g.label(0,.342,k.y0-g.y0+11.27,4.46,.68,'평생교육원',{mode:'channel',depth:.045,color:'#35332d'})
 // 데크 윗면을 보행 높이에도 사용한다.
 const yAt=x=>lerp(floor,road,clamp((x+475)/21,0,1))
 platforms.push((x,z)=>x>=-477.1&&x<=-454&&Math.abs(z-92)<2.05?yAt(x):undefined)
 for(const [x,u] of [[-477,-475],[-475,-454]]){
  beam([x,yAt(x)-.13,92],[u,yAt(u)-.13,92],.26,0xbba173,4.1)
  for(const z of [90.04,93.96])for(const h of [.1,.49,.88,1.16])
   beam([x,yAt(x)+h,z],[u,yAt(u)+h,z],.073,0x359692)
 }
 for(let i=0;i<=13;i++){
  const x=-477+23*i/13
  for(const z of [90.04,93.96]){
   part(x,yAt(x),z,.086,1.19,.086,0x29867e)
   if(i===4||i===9)part(x,level(x,z)-.08,z,.34,yAt(x)-level(x,z),.34,CONC)
  }
 }
 back(k,10,4);k.door(3,0,0,{w:3,canopy:1.8,main:false})
}
designs[81]=k=>{const H=54;k.mass(k.p,0,H,{all:[[7.2,'terra/dorm/3.6'],[H,'white/dorm/3.6']],0:[[7.2,'terra/blank'],[H,'white/slit/3.6']],10:[[H,'terra/dorm/3.6']]},{cope:WHITE});for(const j of [9,1]){const W=E(k,j);strip(k,j,-W,-W+4,7.2,H,'peach/dorm/3.6',.2);strip(k,j,W-3,W,7.2,H,'peach/blank',.2);bands(k,j,-W,W,10.8,H-2,7.2,.08,0xcfd0cc,.2)}k.sign(9,-4,.2,H-2.6,'12동',1.9,NAVY);k.mass(k.rect(9,-12,12,4,0),0,4.2,{all:'terra/shop/4.2'},{cope:0xa8705c});k.door(9,0,4,{w:5,h:3,canopy:2.4,known:true,path:8});k.stairs(9,-4,4,8,1,0xc4bdb0,.4);k.door(1,4,0,{w:3.6,canopy:2.2})}
designs[82]=k=>{const H=39.6;k.mass(k.p,0,H,{all:'white/dorm/3.6',1:'peach/dorm/3.6',6:'gray/ribbon/3.6',7:'gray/ribbon/3.6',2:'peach/slit/3.6',8:'white/slit/3.6'},{cope:WHITE});for(const j of [6,7]){const W=E(k,j);bands(k,j,-W,W,3.6,H-1,3.6,.3,0xdfe3e3,.5);for(let s=-W+3;s<W;s+=6)k.box(j,s,.3,3.6,.4,H-3.6,.5,0xdfe3e3)}{const W=E(k,1);k.mass(k.rect(1,-W-.2,W+.2,.4,-12),H,H+7.2,{all:'peach/dorm/3.6'},{cope:0xb58a78});strip(k,1,-W,W,0,7.2,'terra/dorm/3.6',.5)}for(const j of [0]){const W=E(k,j);for(const s of [-18,0,18])strip(k,j,s-2.4,s+2.4,3.6,H,'peach/dorm/3.6',.2)}k.sign(1,0,.6,H+4.2,'13동',2,NAVY);k.mass(k.rect(6,-8,10,4,0),0,4.2,{all:'smoke/shop/4.2'},{cope:0xd8d9d5});k.door(6,1,4,{w:5,h:3,canopy:2.4,known:true,path:8});k.door(0,6,0,{w:3.6,canopy:2.2});back(k,9,0)}
// 83 한누리회관(W8-1). 주차장 쪽 5개 층과 회색 계단실, 서편 개방부
designs[83]=k=>{
 const H=18.85
 k.mass(k.p,0,H,{all:'wtile/wide/3.76',1:'wtile/blank',5:'wtile/blank',0:'wtile/blank'},{cope:0xd8d9d5})
 const w=E(k,5)
 strip(k,5,2.6,10.47,0,H+1.24,'gray/blank',.39)
 strip(k,5,10.47,18.41,0,H,'paint/blank',.27)
 for(let f=0;f<5;f++){
  const y=f*3.76
  for(const s of [4.55,8.48]){
   k.box(5,s,.435,y+1.22,1.52,f?1.49:.79,.13,0x3b474d,glassBox)
   k.box(5,s,.53,y+1.23,.076,f?1.45:.77,.06,0xc3c5c2)
   k.box(5,s,.54,y+(f?2.31:1.68),1.52,.078,.07,0xd3d4d2)
  }
  k.box(5,14.42,.34,y+1.22,7.77,1.61,.18,0x303c44,glassBox)
  for(let x=11;x<18.3;x+=1.4)k.box(5,x,.47,y+1.22,.086,1.61,.085,CONC)
  for(let s=-w+2.28;s<2;s+=4.38){
   if(!f&&Math.abs(s+6)<5.46)continue
   k.box(5,s,.13,y+.84,3.51,2.23,.28,0x34383c)
   k.box(5,s,.32,y+1.05,3.11,1.81,.14,0x637479,glassBox)
   for(const a of [-.68,.68])k.box(5,s+a,.41,y+1.06,.058,1.78,.065,WHITE)
  }
 }
 for(let s=-5;s<=5;s+=1.61)k.box(1,s,.12,16.4,.38,.38,.24,0x565e5f)
 k.box(1,0,.46,4.12,11.63,3.86,1.02,0xa3a5a3)
 k.box(1,0,.16,.06,11.6,4.02,.36,0x44423c)
 k.columns(1,[-5.62,-1.89,1.89,5.62],.61,0,4.13,.42,CONC,false)
 gate(k,5,-6,'한누리회관',LINT,9,4.2);k.door(4,-2,0,{w:3,canopy:2});back(k,3,10)
 // 앞 주차장의 태양광 지붕
 for(let i=0;i<4;i++){k.box(3,-18+i*11,12,0,.3,3.2,.3,0x8a9296)}k.brace(3,-20,3.4,18,3.4,12,.18,0x5b6164);k.box(3,-1,12,3.4,40,.16,8,0x2f3a48)}

// 이름 없는 건물
const small=(mat,h,roof)=>k=>{k.mass(k.p,0,h,{all:`${mat}/pair/${h>5?3.6:h}`},{cope:roof});const j=E(k,0)>E(k,1)?0:1;k.door(j,0,0,{w:Math.min(2.6,E(k,j)*1.3),canopy:1.1,path:3,approach:({101:2.65,104:3})[k.id]})}
designs[84]=small('brick',7.2,0x9a7468)
// 85·87 벽돌 2층: 콘크리트 처마와 기둥, 높은 벽돌 굴뚝
designs[85]=k=>{k.mass(k.p,0,8,{all:'umber/sparse/4'},{cope:null});k.mass(k.p,8,8.8,'conc/blank',{cope:null,eave:.8,eaveColor:CONC,thick:.8});const [x,z]=k.edge(0).at(5,-6);part(x,k.y0+8,z,2.6,18,2.6,0xa8765a,k.edge(0).r);part(x,k.y0+26,z,2.9,.5,2.9,0x8a5f49,k.edge(0).r);k.box(0,-5,.1,0,4.6,4.4,.14,0x8f9aa0);k.door(0,3,0,{w:2.4,canopy:1.4,known:true,path:4});
 // 짧은 벽의 흰 외부 계단. 주차장 쪽에서 왼쪽으로 올라갔다가 안쪽에서 되돌아온다.
 k.box(1,-.7,1.98,0,4.12,8.78,.14,WHITE)
 for(let f=0;f<4;f++){
  const dir=f%2?1:-1,x=-.7-dir*2.04,y=f*2.2,o=f%2?1.03:2.93
  for(let i=0;i<13;i++)k.box(1,x+dir*(i+.5)*4.08/13,o,y+(i+1)*2.2/13-.22,.33,.22,1.77,CONC)
  for(const q of [-.85,.85])for(let i=0;i<5;i++)k.brace(1,x,y+.05+.24*i,x+dir*4.08,y+2.25+.24*i,o+q,.265,WHITE)
  const s=x+dir*4.94
  k.box(1,s,1.95,y+1.99,1.74,.23,3.76,WHITE)
  k.box(1,s,3.85,y+2.2,1.84,1.12,.18,WHITE)
  k.box(1,s+dir*.82,1.95,y+2.2,.18,1.12,3.8,WHITE)
 }
 k.box(1,5.41,.19,0,2.49,3.48,.44,0xbdb9a8)
 k.box(1,5.41,.92,3.42,3.15,.46,1.94,WHITE)
 k.box(1,5.41,.19,5.21,1.89,1.71,.41,0x3b4549,glassBox)
 }
designs[87]=k=>{
const w=E(k,0)
 k.mass(k.p,0,8.12,{all:'brick/ribbon/4.05',1:'brick/pair/4.05',3:'brick/sparse/4.05'},{cope:0x8f8777})
 for(const j of [0,2]){
 for(const y of [3,7])k.box(j,0,.12,y,2*w,.94,.27,WHITE)
 for(let x=-w+1;x<w;x+=8.3){
 k.box(j,x,.29,0,.34,8.46,.62,0x999585)
 k.box(j,x,.75,7.67,.51,.85,1.52,0x89877c)
 }}
 k.box(0,0,1.47,3.13,5.78,.81,3.21,0x898579)
 k.door(0,0,0,{w:4.22,h:2.93,canopy:0,path:7})
 k.sign(0,0,3.14,3.56,'인재개발원',.45)
 for(let x=-w+4;x<w;x+=8.3){
 k.box(0,x,.62,.07,1.32,1.15,.81,0xd0cdc2)
 k.louvers(0,x-.61,x+.61,.18,.88,.12,.96,0x8c8e8a)
 }
 back(k,2,7)
}
designs[86]=k=>{
const w=E(k,1)
 k.mass(k.p,0,11.36,{all:'paint/wide/3.76',0:'paint/blank',2:'paint/blank'},{cope:WHITE,autoRoof:false})
 strip(k,0,-E(k,0),E(k,0),0,3.61,'gray/blank',.17)
 strip(k,0,-E(k,0),E(k,0),3.63,7.29,'paint/ribbon/3.66',.17)
 for(const s of [-4.5,3.5])k.box(0,s,.33,1.79,2.36,.82,.21,0x465056,glassBox)
 for(const s of [-w+.26,0,w-.26])k.box(1,s,.29,0,.48,11.33,.68,WHITE)
 k.box(1,-3,-2.4,11.35,11.69,1.65,4.15,0x696e6b)
 k.louvers(1,-8.8,2.8,11.44,1.45,.2,-.21,0x454b48)
 k.box(1,5,1.88,3.15,6.2,.44,3.82,WHITE)
 k.columns(1,[2.4,7.6],3.4,0,3.16,.27,CONC,false)
 k.door(1,5,0,{w:3.36,canopy:0,path:7});back(k,3,6)
}
// 88·89·97 스포렉스 조립식 체육동: 흰 골강판
for(const [i,j,h,n] of [[88,1,6.4,''],[89,2,7.4,'N15-3'],[97,2,4.4,'']])designs[i]=k=>{k.mass(k.p,0,h,{all:'silver/blank'},{cope:0xc3c6c4});k.p.forEach((_,q)=>{const W=E(k,q);for(let y=.7;y<h;y+=.7)k.box(q,0,.05,y,W*2,.07,.07,0xaab1b3);for(let s=-W+6;s<W;s+=6)k.box(q,s,.14,0,.2,h,.2,0x9aa1a3)});if(i===88){
 const x=E(k,3)-1.71
 k.box(3,x,.93,2.7,3.18,.75,2.03,0x2b2f31)
 for(const s of [x-1.46,x+1.46])k.box(3,s,.9,0,.094,2.71,1.82,0x535a5b)
 k.door(3,x,1.85,{w:2.72,h:2.61,canopy:0,main:false})
 k.box(5,-E(k,5)+2.35,.12,0,1.66,2.36,.28,0xdcdedc)
 k.box(5,-E(k,5)+2.35,.66,2.44,2.37,.19,1.4,WHITE)
 }
 if(i===89)k.gable(k.p,0,h,1.6,0xc9cfd0,.2);k.door(j,0,0,{w:3,h:2.6,canopy:1.8,known:true,path:4});if(n){
 const s=-E(k,2)
 k.box(2,s+.18,.22,0,.39,h,.41,0x5c6668)
 k.box(2,0,.27,h-.34,-2*s,.43,.61,0x939a9d)
 k.box(2,s+1.01,.33,0,.17,h-.37,.19,0x727b7f)
 wallLetters(k,2,s+4.23,.33,h-1.68,5.84,2.08,n,'#19274e',{track:-.034,weight:900,depth:.14})
 k.box(1,E(k,1)-2.45,.11,0,1.65,2.64,.28,0xd6d5ce)
 k.box(1,E(k,1)-2.45,.85,2.73,2.82,.14,1.86,0x838b8e)
 }}
designs[90]=small('cream',7.4,0xc6c3b2);designs[94]=small('white',4,0xd8d9d5)
designs[95]=k=>{std(k,8.4,'gray',{face:'ribbon',step:4,short:10,cope:0xb9bcbb});k.door(0,0,0,{w:4,canopy:2.4,known:true,path:4,approach:2});back(k,2,4)}
designs[96]=k=>{std(k,8.4,'white',{face:'wide',step:4,short:10,cope:0xd8d9d5});gate(k,0,0,'',LINT,8,3.8);back(k,2,6)}
designs[98]=k=>{
 k.mass(k.p,0,3.51,'paint/pair/3.5',{cope:0xb4b7b5})
 k.mass(k.rect(1,-8,2,-.3,-7.6),3.51,7.03,'gray/pair/3.5',{cope:0xb4b7b5})
 k.door(1,-3,0,{w:2.46,canopy:0,path:3})
}
for(const i of [91,92])designs[i]=k=>{k.mass(k.p,0,3.4,{all:'brick/sparse/3.4'},{cope:null});k.gable(k.p,1,3.4,1.4,0xa8433a,.6);k.door(1,0,0,{w:2.4,canopy:1.2,known:true,path:3})}
for(const i of [93,100,101,104,173,174])designs[i]=small(i%2?'gray':'cream',3.4,0xb5a98f)
designs[99]=k=>{
 k.mass(k.p,0,3.36,'silver/blank',{cope:0x7f8585,autoRoof:false})
 for(const j of [0,1,2,3]){
  const w=E(k,j)
  for(let x=-w+.19;x<w;x+=.52)k.box(j,x,.05,0,.078,3.33,.12,0xa3abad)
  for(const y of [.13,3.22])k.box(j,0,.08,y,w*2,.11,.23,0x636b6d)
  if(j!==2)continue
  for(const s of [-1.31,1.31]){
   k.box(j,s,.16,1.27,1.3,1.22,.19,WHITE)
   k.box(j,s,.29,1.35,1.17,1.06,.12,0x303739,glassBox)
   for(const x of [-.32,0,.32])k.box(j,s+x,.39,1.37,.041,1.06,.055,WHITE)
  }
  k.box(j,-1.07,.46,0,1.02,.78,.68,0xd8d6ca)
  k.box(j,-1.19,.83,.15,.57,.51,.076,0x697270)
 }
 k.door(1,0,0,{w:2.6,canopy:1.1,path:3})
}
designs[102]=k=>{std(k,11,'white',{face:'pair',step:3.65,short:5,cope:0xd8d9d5});k.door(1,0,0,{w:3,canopy:1.8,known:true,path:4})}
designs[103]=k=>{k.mass(k.p,0,29,{all:'paint/slit/3.65'},{cope:WHITE});k.enter(0,0,0,{path:2})}
designs[105]=k=>{
 glasshouse(k,0,3.6,2.4,3)
 const w=E(k,0)
 for(const y of [.24,1.63,3.24])k.box(0,0,.064,y,2*w,.091,.14,0x6b706c)
 for(let u=-w;u<w;u+=1.48)k.box(0,u,.07,0,.058,3.61,.117,0x4e5955)
 for(const s of [-7.41,-3.14,1.13,5.4]){
  k.box(0,s,.15,.39,1.15,1.11,.34,0x4b5150)
  for(let q=0;q<7;q++)k.box(0,s,.39,.51+q*.14,1,.08,.21,0xd1d6d6)
 }
}
// 농장 부속동의 진입 방향은 통로와 벽의 간격을 기준으로 추정했다.
// 외벽을 공유하는 113번과 좁은 틈에 문이 있던 137·138번은 통로를 향하게 한다.
const farmShed=(mat,h,roof)=>k=>{
 const span=E(k,0)>E(k,1)?0:1
 const access={108:[span,3.3],113:[2,5],114:[span,9],115:[span,5.2],137:[0,5],138:[0,5],165:[span,1.9]}[k.id]
 if(!access)return shed(mat,h,roof)(k)
 const [side,approach]=access
 k.mass(k.p,0,h,{all:mat+'/sparse/'+h},{cope:null})
 if(k.p.length===4)k.gable(k.p,span,h,Math.min(2.6,E(k,1-span)*.36),roof,.4)
 k.door(side,0,0,{w:Math.min(3,E(k,side)*1.6),h:Math.min(3,h-.6),canopy:0,known:false,path:3,approach})
}
for(const [i,h,m,c] of [[108,4,'metal',0x5f8a7a],[137,3.8,'metal',0x5f8a7a],[138,3.8,'metal',0x4f7a9a],[139,4,'paint',0x8a5548],[145,4,'metal',0x5f8a7a],[166,4.4,'metal',0x4f7a9a],[113,3.4,'metal',0x5f8a7a],[114,3.4,'metal',0x4f7a9a],[164,3.4,'paint',0x7f8f9a],[165,3,'paint',0x7f8f9a],[135,2.8,'metal',0x7f8f9a],[140,3,'paint',0x5f8a7a]])designs[i]=farmShed(m,h,c)
// 유리온실 남단 소형 시설. 서쪽 사진에서 보인 흰 피복과 차콜색 문
designs[107]=k=>{
 const w=E(k,3)
 k.mass(k.p,0,2.7,'clear/cw/1.3',{cope:null,autoRoof:false})
 k.gable(k.p,3,2.7,1.02,0xc9d3d4,.14,0xc5ced1)
 for(let x=-w;x<w+.01;x+=w/3)k.box(3,x,.078,0,.07,2.71,.13,0x636d71)
 for(const y of [.6,1.5,2.61])k.box(3,0,.08,y,2*w,.067,.16,0x5c696b)
 k.box(3,1.62,.42,2.21,3.36,.19,.96,WHITE)
 for(const s of [.94,2.3])k.box(3,s,.19,0,1.32,2.21,.24,0x343941)
 k.box(3,1.62,.33,0,.057,2.23,.052,0x171b1e)
 k.enter(3,1.62,.32,{approach:5,path:2})
}
// 시험포 갈림길 서쪽의 차광시설. 옆 동 사이가 아닌 서쪽 짧은 면으로 진입.
designs[136]=k=>{
 const e=k.edge(0),r=e.L/2,L=k.edge(1).L,h=2.4
 const profile=[[0,-.06],[-2*r,-.06]]
 for(let j=0;j<=20;j++)profile.push([-r-r*Math.cos(j*Math.PI/20),h+1.54*Math.sin(j*Math.PI/20)])
 k.mass(k.p,0,.12,'metal/blank',{cope:null,autoRoof:false,roof:0x303235})
 k.profile(1,-L/2,L/2,profile,0x252729)
 for(let u=0;u<=L;u+=1.55){
  let last
  for(let j=0;j<=10;j++){
   const a=j*Math.PI/10,p=e.at((r+.014)*Math.cos(a),-u),next=[p[0],k.y0+h+1.56*Math.sin(a),p[1]]
   if(last)beam(last,next,.033,0x4d4e4e)
   last=next
  }
 }
 k.box(0,0,.03,0,1.67,2.16,.09,0x9a9b93)
 k.box(0,0,.09,0,.067,2.16,.04,0x595956)
 k.box(0,2.13,.37,0,1.12,1.07,.6,0xd2d2c9)
 k.enter(0,0,.13,{approach:7.8,path:1.8,known:true})
}
// 시험포 비닐하우스. 양쪽 끝의 높이를 따로 구하고 정확히 같은 단면 꼭짓점을 공유한다.
// 짧은 쪽이 서로 다른 폭인 동도 원본 네 모서리를 따라간다.
function fieldHouse(k){
 const j=E(k,0)>E(k,1)?0:1,end=(j+1)%4,other=(j+3)%4
 const a=k.edge(end),b=k.edge(other),n=16
 const H=k.id>=169?3:Math.min(3.4,Math.min(E(k,0),E(k,1))*.95+.6)
 const rise=H*.49,shade=[120,124,126,127,131].includes(k.id),white=[112,129,149].includes(k.id)
 const vented=[116,117,157,158].includes(k.id)
 const color=shade?0x42494b:white?0xe4e5dc:vented?0xc5d4d6:0xa5b6b8
 const shoulder=k.p.map(p=>level(...p)-k.y0+H-rise)
 k.mass(k.p,0,shoulder,shade?'metal/blank':'clear/cw/1.8',{cope:null,roof:color,autoRoof:false})
 const positions=[],faces=[]
 const rib=(edge,index,sign)=>{
  const arch=[]
  for(let i=0;i<=n;i++){
   const t=i*Math.PI/n,u=(1-sign*Math.cos(t))/2,[x,z]=edge.at(edge.L*(u-.5),0)
   const y=k.y0+lerp(shoulder[index],shoulder[(index+1)%4],u)+rise*Math.sin(t)
   arch.push([x,y,z])
  }
  return arch
 }
 const left=rib(a,end,1),right=rib(b,other,-1)
 for(let i=0;i<=n;i++){
  positions.push(...left[i],...right[i])
  if(i===n)break
  const q=i*2
  faces.push(q,q+1,q+2,q+2,q+1,q+3)
  if(i>0)faces.push(0,q,q+2,1,q+3,q+1)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setIndex(faces);geo.computeVertexNormals()
 const roof=new T.Mesh(geo,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.71}))
 roof.castShadow=roof.receiveShadow=true;roof.userData={idx:k.id,raised:true}
 model.add(roof);pickables.push(roof)
 for(const q of [left,right])for(let i=0;i<n;i+=2)beam(q[i],q[i+2],.04,0x768183)
 for(let i=4;i<n;i+=4)beam(left[i],right[i],.035,0x909c9f)
 if(vented){
  const N=Math.ceil(k.edge(j).L/1.48)
  for(let t=1;t<N;t++){
   let prev
   for(let i=0;i<=n;i+=2){
    const pt=left[i].map((v,m)=>lerp(v,right[i][m],t/N)+(m===1?.022:0))
    if(prev)beam(prev,pt,.035,0x819292)
    prev=pt
   }
  }
  for(const side of [j,j+2]){
   const e=k.edge(side),w=e.L/2
   for(let q=0;q<=N;q++){
    const x=-w+2*w*q/N,y=lerp(shoulder[side],shoulder[(side+1)%4],q/N)
    k.box(side,x,.032,y-H+rise,.043,H-rise,.071,0x82908b)
   }
   for(const h of [.27,1.03,1.38])k.brace(side,-w,shoulder[side]-h,w,shoulder[(side+1)%4]-h,.041,.055,0x7e8783)
  }
 }
 // 북동 네 동은 서쪽 경작지로 문이 난다. 다른 동은 이전 방향을 유지한다.
 const door=k.id>=120&&k.id<=123?other:end
 const e=k.edge(door),base=level(...e.at(0,.24))-k.y0
 for(const o of [-.48,.48]){
  k.box(door,o,.05,base,.95,2.08,.082,shade?0x677477:0xbcc9c6)
  k.box(door,o+.44,.11,base,.046,2.08,.045,0x536263)
 }
 for(const u of [-.96,.96])k.box(door,u,.11,base,.055,2.14,.06,0x677577)
 k.box(door,0,.11,base+2.09,1.97,.06,.06,0x677577)
 k.enter(door,0,.11,{known:door===other,approach:4,path:1.9})
}
for(let i=109;i<=163;i++)if(!designs[i])designs[i]=fieldHouse
for(const i of [169,170,171,172])designs[i]=fieldHouse

// 농장 뒤편. 경량 철골 시설동과 유리온실, 벽돌 작업동의 지붕과 창 형태가 다르다.
designs[106]=k=>{
 k.mass(k.p,0,3.57,'paint/blank',{cope:null,autoRoof:false})
 const w=E(k,2)
 k.gable(k.p,2,3.57,1.67,0x984e5f,.71,0xa85a65)
 k.box(2,0,.64,3.02,2*w+1.29,.39,.16,0x884257)
 for(const s of [-11.75,-6.17,3.58,8.94]){
  k.box(2,s,.07,1.43,1.68,1.16,.16,0x39474b,glassBox)
  k.box(2,s,.18,1.43,.075,1.16,.07,0x222b2c)
 }
 k.box(1,2.45,.07,1.41,1.53,1.19,.17,0x303f45,glassBox)
 k.door(2,-1.22,0,{w:3.07,h:2.89,canopy:0,path:3,approach:5})
 k.box(2,-9.54,.11,0,1.19,2.56,.24,0xb1ccd2)
 for(const u of [-w+.13,w-.13])k.box(2,u,.22,0,.13,3.38,.14,0x717474)
}
designs[115]=farmShed('paint',3.1,0x677262)
designs[119]=k=>{
 k.mass(k.p,0,5.17,'brick/blank',{cope:0x98422e})
 k.mass(k.rect(3,-12.1,11.66,-6,-14.65),5.17,6.64,'brick/blank',{cope:0x994934})
 const W=E(k,3),a=2*W/8
 for(let i=0;i<8;i++){
  const s=-W+(i+.5)*a
  if(i>0&&i<7){
   k.box(3,s,.12,0,a,3.82,.28,0xb9ab9d)
   k.box(3,s,.32,3.67,a,.47,.73,0xd8cec0)
   k.box(3,s-a/2,.32,0,.39,4.1,.76,0xd8cec0)
  }
  k.box(3,s,.38,1.31,1.94,1.62,.14,0x4e5051,glassBox)
  k.fins(3,s-.87,s+.87,12,1.31,1.64,.038,.04,.5,0x979794)
 }
 k.box(3,3*a,.32,0,.39,4.1,.76,0xd8cec0)
 k.door(2,0,0,{w:2.37,canopy:1.18,path:3,approach:9})
}
designs[167]=k=>{
 k.mass(k.p,0,3.66,'paint/pair/3.6',{cope:0x8b7361})
 k.mass(k.rect(0,-8,-.15,.45,-8.42),0,8.69,'brick/blank',{cope:0x8b7361,autoRoof:false})
 for(const s of [-5.78,-2.69]){
  k.box(0,s,.52,4.56,2.24,2.39,.19,WHITE)
  k.box(0,s,.65,4.74,1.95,2.06,.12,0x3a494c,glassBox)
  k.box(0,s,.74,4.69,.093,2.13,.076,WHITE)
  k.box(0,s,.73,6.14,1.98,.12,.07,WHITE)
 }
 wallLetters(k,0,-6.77,.5,7.91,2.21,1.18,'E11','#edece1',{weight:700,depth:.066})
 k.door(0,-4.13,.46,{w:2.94,h:3.07,canopy:0,path:4})
 k.profile(0,-6.21,-2.05,[[.45,3.84],[2.16,3.46],[2.16,3.15],[1.99,3.15],[1.99,3.33],[.45,3.68]],0xd8793a)
}
designs[168]=small('white',3.8,0x878a8b)
// 175번은 농생대 앞의 작은 석판 외장 부속 구조다. 건물명은 미확인.
designs[175]=k=>{
 k.mass(k.p,0,5.2,'ltile/blank',{cope:0xd2d5d5})
 k.box(0,0,.06,4.82,k.edge(0).L,.18,.29,0xa1a5ac)
 k.enter(1,0,0,{path:0})
}
}
