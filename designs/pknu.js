// 국립부경대학교 대연캠퍼스. 카카오 로드뷰(2025년 11월)를 보고 적었다.
// 나무에 가린 23·24·25·36·46·47번과 로드뷰가 없는 뒷면은 보이는 면과 같은 재료로 추정했다.
{
const {E,holes,strip,bands,piers,pipes,stilts}=kit
const WHITE=0xe6e6e1,GRAN=0xc2beb4,CREAM=0xe0d8c4,RED=0xc0343f,NAVY=0x6480a6
land.hedge=.5;land.sign='#1f4f94';land.avenue=8.5
{const f=stadium(30,25,{});land.extra.push(()=>{const at=(a,b)=>[(f.cu+a)*f.c+(f.cv+b)*f.s,-(f.cu+a)*f.s+(f.cv+b)*f.c];for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])lightTower(...at(a*(f.tall?f.W+1:f.H*.6),b*(f.tall?f.H*.6:f.W+1)))})}
// 정문 원형 교차로의 흰 아치탑과 종, 본부 앞 화단, 그리고 문주 없는 정문(2025.11 로드뷰로 측정): 오른쪽으로 높아지는 짙은 화강석 곡면벽과 금색 교명, 바둑판 석재 횡단보도, 대나무 숲
land.gateZones.push([-326,26,22])
land.extra.push(()=>{
 const x=-69.5,z=-2,y=island(x,z,11,{tree:false,n:22})
 for(const s of [-1,1])for(let i=0;i<12;i++){const a=i/12,b=(i+1)/12;beam([x,y+a*21,z+s*(4.4-a*.9)],[x,y+b*21,z+s*(4.4-b*.9)],1.7-a*.4,0xeceae4,1.25-a*.3)}
 for(let i=0;i<14;i++){const a=i/14*Math.PI,b=(i+1)/14*Math.PI;beam([x,y+21+Math.sin(a)*4.2,z+Math.cos(a)*3.5],[x,y+21+Math.sin(b)*4.2,z+Math.cos(b)*3.5],1.3,0xeceae4,1)}
 part(x,y+17.6,z,1.7,1.9,1.7,0x9a8350,0,pole);beam([x,y+20,z-3.4],[x,y+20,z+3.4],.35,0xd8d6cf)
 island(-168,-15,8.5,{tree:true,n:18})
 const g=gateFrame(-330,24.9,-1.473),S=masonry('ashlar',0x6f7173),B=plain(0xd4b25a,.28,.8)
 g.apron({u:[-20,17],v:[-16,20],roads:[[-8.6,8.6]],side:'#a9a8a4',tile:[.8,.4],draw:p=>{
  for(const a of [-4.3,4.3])p.line([a,-16],[a,3],'#f1efe8',.14,[3,4]);p.line([8.2,-16],[8.2,4],'#e2b02c');
  for(let i=0;i<24;i++)for(let j=0;j<4;j++)p.fill(-8.6+i*.72,-7.88+i*.72,5+j*2.6,7.6+j*2.6,(Math.floor(i/2)+j)%2?'#d3d1cb':'#6c6e70')}})
 // 곡면벽: 정문 쪽 모서리를 둥글게 돌아 안쪽 길을 따라 낮아진다
 const P=[[17.6,12],[15.6,10.6],[13.9,8.6],[12.8,5.4],[11.7,2.2],[11.3,-1.4],[11.1,-5],[11,-8.6],[11,-12]],H=[4,3.9,3.7,3.4,3.1,2.8,2.5,2.2,1.9]
 for(let i=1;i<P.length;i++){
  const [a,b]=P[i-1],[c,d]=P[i],L=Math.hypot(c-a,d-b),t=Math.atan2(d-b,a-c)
  g.shape([[-L/2-.03,-.5],[L/2+.03,-.5],[L/2+.03,H[i-1]],[-L/2-.03,H[i]]],{u:(a+c)/2,v:(b+d)/2,depth:.8,skin:S,dr:t})
  if(i>3)for(const s of [-.25,.25]){const q=[(a+c)/2+(c-a)*s,(b+d)/2+(d-b)*s];g.put(q[0]-.42,q[1],1.05,.05,.3,.3,0xdff0ee)}
 }
 {const [a,b]=P[2],[c,d]=P[4],t=Math.atan2(d-b,a-c)
  const l=Math.hypot(a-c,b-d),q=[(a+c)/2-(b-d)/l*.46,(b+d)/2+(a-c)/l*.46]
  g.label(q[0],q[1],2.15,7.4,1.75,'국립부경대학교',{mode:'channel',sub:'PUKYONG NATIONAL UNIVERSITY',color:'#dcbc62',subColor:'#dcbc62',mainPx:150,subPx:46,track:.05,depth:.08,metal:.75,dr:t,noShadow:true})}
 // 벽 뒤 대나무 숲
 for(let i=0;i<85;i++)g.bamboo(14.2+rand()*7,-13+rand()*21)
 // 검은 차선 분리 난간, 검정·흰 볼라드, 하늘색 배너 가로등
 for(let i=0;i<12;i++){g.put(0,-14+i*1.5,.1,.08,.85,.08,0x26292b,pole);if(i<11)for(const e of [.5,.86])g.put(0,-13.25+i*1.5,e,.05,.05,1.5,0x26292b)}
 for(const s of [-1,1])for(let i=0;i<4;i++){const u=s*(9.4+i*1.5);g.put(u,16.6,0,.2,.95,.2,0x2b2e30,pole);g.put(u,16.6,.62,.21,.14,.21,0xf1efe8,pole)}
 for(const [u,v] of [[9.6,-3],[-9.6,-9]]){g.put(u,v,0,.17,8,.17,0x8d959a,pole);for(const s of [-1,1]){g.bar([u,v,7.7],[u+s*1.8,v,8.2],.09,0x8d959a);g.put(u+s*1.9,v,8.15,.8,.1,.25,0xe8e9e6)}for(const s of [-.45,.45]){g.put(u+s,v,3.6,.74,2.1,.05,0x55a8da);g.label(u+s,v+.03,4.7,.66,1.8,'PKNU',{mode:'channel',vertical:true,color:'#ffffff',mainPx:140,depth:.01,noShadow:true})}}
 g.busStop(-16.5,7,'부경대·경성대역',0x1f4f94)
 g.register('국립부경대학교 정문',8.2,24)
})

// 가온관: 흰 석재판 저층부 위에 파란 유리 고층부가 얹혀 있다
designs[0]=k=>{
 const W=E(k,6),V=E(k,8),q=stilts(k,6,4.2,4,9,WHITE);k.mass(q,0,4.2,{all:'white/pair/4.2',6:'smoke/cw/4.2'},{cope:null});k.mass(k.p,4.2,19.5,{all:'white/sparse/3.8'},{cope:WHITE,soffit:0xdedcd4})
 strip(k,6,-W+3,W-.5,7,17.6,'sky/cw/3.5',.25);for(const y of [6.4,17.6])k.box(6,1,.4,y,W*2-2,.7,.9,WHITE);strip(k,8,V-11,V-3,5.5,17,'sky/cw/3.8',.25);strip(k,8,-V+3,-V+5.5,9,11,'sky/cw/2',.1);strip(k,8,-V+3,-V+5.5,13,15,'sky/cw/2',.1)
 const t=k.rect(8,-V-W*2+12,V,-1.6,-23);k.mass(t,19.5,24,{all:'sky/cw/4.5'},{cope:null});k.box(0,0,0,23.6,E(k,0,t)*2+1.6,.9,E(k,1,t)*2+1.6,WHITE,cube,t.map(([x,z],i)=>{const m=[(t[0][0]+t[2][0])/2,(t[0][1]+t[2][1])/2],a=t[0],b=t[1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);return [m[0]+(a[0]-b[0])/2*(i===0||i===3?1:-1),m[1]+(a[1]-b[1])/2*(i===0||i===3?1:-1)]}))
 k.mass(t,24.4,46,{all:'sky/cw/3.7',1:'white/sparse/3.7',2:'white/ribbon/3.7',3:'white/sparse/3.7'},{cope:WHITE});for(const s of [-1,1])k.box(0,s*(E(k,0,t)-.5),.3,24.4,1,21.6,.8,WHITE,cube,t);k.box(0,0,.5,45,E(k,0,t)*2,1.4,1.6,WHITE,cube,t)
 k.door(6,0,-4,{w:7,h:3.2,canopy:0,known:true,path:8});k.door(8,4,0,{w:4,canopy:2.4,main:false});k.door(0,0,0,{w:4,canopy:2.4,main:false})
}
// 건축관: 흰 5층, 중정, 북동 모서리의 흰 원통 계단실, 북쪽의 검은 돌출 상자
designs[1]=k=>{
 k.mass(k.p,0,19,{all:'paint/pair/3.8',hole:'paint/wide/3.8'},{...holes(k),cope:WHITE});const c=k.edge(11).at(0,-2.6);k.drum(c,4.8,4.8,0,24,'paint/blank',{sides:36,cope:WHITE});k.drum(c,4.95,4.95,2,22,'smoke/cw/3.8',{sides:36,cope:null}) 
 const N=E(k,14);k.mass(k.rect(14,N*.3-6,N*.3+6,3.2,-.3),3.4,10.8,'dark/wide/3.7',{cope:0x34393c,soffit:0x44494c});for(const s of [-5,5])k.box(14,N*.3+s,2.6,0,.45,3.4,.45,0x3c4144,pole)
 for(const [j,s] of [[4,E(k,4)-9],[7,0]]){strip(k,j,s-2.6,s+2.6,0,19.4,'slate/sparse/3.8',.3)}
 k.door(14,N*.3,0,{w:6,h:3,canopy:0,known:true,path:6});k.door(4,0,0,{w:4,canopy:2.6,main:false});k.door(2,0,0,{main:false,w:3})
}
// 공학1관: 네모 창이 촘촘한 흰 고층동, 붉은 띠를 두른 남쪽 저층동
designs[2]=k=>{
 const W=E(k,15);k.mass(k.p,0,20,{all:'cream/ribbon/4',5:[[8.4,'aquaw/cw/4.2'],[20,'white/punch/3.7']],15:[[4.2,'aquaw/cw/4.2'],[20,'white/punch/3.7']],4:'white/punch/3.7',14:'white/punch/3.7'},{cope:0xd8d3c7})
 k.mass(k.rect(15,-W,W,0,-E(k,4)*2+.2),20,46,{all:'white/punch/3.7'},{cope:WHITE});k.mass(k.rect(15,-10,10,-5,-15),46,50,'white/blank')
 for(const j of [6,7,9,10]){const L=E(k,j);k.box(j,0,.12,8.2,L*2+.1,1.5,.3,RED);k.box(j,0,.1,16.9,L*2,.35,.25,0x9a8d7c)}
 strip(k,5,-E(k,5)+2,E(k,5)-2,.2,8.4,'aqua/cw/4.1',.2);const V=E(k,6);for(let i=0;i<8;i++)k.box(6,-V+3+i*1.5,1.6,.3+i*.5,1.6,.3,2.8,0xd8d4ca);k.box(6,-V+8,3,1.2,13,1.1,.18,0xd9d5cc)
 k.porch(15,0,0,{w:12,d:5,h:3.8,color:0xd0cdc4,text:'공학1관'});k.door(15,0,0,{w:6,h:3,canopy:0,known:true,path:6});k.door(5,-6,.2,{w:5,h:2.9,canopy:2.4,main:false});k.door(6,V-6,0,{w:4,canopy:2.4,main:false})
}
// 공학2관: 필로티 위로 완만한 띠창, 뒤쪽 고층부, 남쪽 앞마당의 태양광 지붕
designs[3]=k=>{
 const W=E(k,3),q=stilts(k,3,4.6,12,9,0xcfcabd,'smoke/cw/4.6',.9);k.mass(q,0,4.6,{all:'cream/pair/4.6',3:'smoke/cw/4.6'},{cope:null});k.mass(k.p,4.6,13.2,{all:'cream/ribbon/4.1',3:'cream/cwband/4.1'},{cope:CREAM,soffit:0xc8c3b6})
 for(const y of [4.6,8.7,12.6])k.box(3,0,.3,y,W*2+.4,.7,.7,0xd6cfbf);const N=E(k,1);k.mass(k.rect(1,-N+2,N-2,-1,-19),13.2,43,{all:'cream/punch/3.7'},{cope:CREAM})
 k.box(3,-4,11,4.4,W*2-14,.18,8.4,0x2f3a48);for(let i=0;i<7;i++)for(const o of [8.2,13.6])k.box(3,-4-(W-9)+i*(W*2-18)/6,o,0,.24,4.4,.24,0x454b50,pole);k.box(3,-4,6.7,4.1,W*2-14,.5,.16,0x6b7378)
 k.stairs(3,W-13,W-6,-1.8,14,0xcac6ba,.34);k.door(3,-6,-12,{w:8,h:3.4,canopy:0,known:true,path:6});k.sign(3,-6,.7,5.2,'공학2관',1,'#7b2430');k.door(1,0,0,{w:4,canopy:2.6,main:false})
}
// 나래관: 붉은 벽돌 6층, 흰 창대 띠, 동쪽 끝은 둥근 유리 계단실
designs[4]=k=>{
 k.mass(k.p,0,22.5,{all:'copper/ribbon/3.7',0:'brick/sparse/3.7',1:'brick/ribbon/3.7',9:'brick/ribbon/3.7',2:'brick/sparse/3.7',3:'smoke/cw/3.7',4:'smoke/cw/3.7',5:'smoke/cw/3.7',6:'smoke/cw/3.7',7:'smoke/cw/3.7'},{cope:0xcfc9bd})
 for(const j of [1,9]){const W=E(k,j);bands(k,j,-W,W,3.7,18.6,3.72,.24,0xd0c8ba,.32);piers(k,j,10.8,.9,.3,22.4,0x7c5147)}
 k.porch(1,6,0,{w:9,d:4,h:3.4,color:0xcfc9bd,text:'나래관'});k.door(1,6,0,{w:4.4,h:2.9,canopy:0,known:true,path:5});k.door(9,-8,0,{main:false,w:3})
}
// 나비센터: 살구색 벽돌에 파란 기둥, 1층은 유리 가게와 긴 차양
designs[5]=k=>{
 const W=E(k,2);k.mass(k.p,0,12.4,{all:[[4.2,'granite/wide/4.2'],[12.4,'orange/wide/4']],2:[[4.2,'smoke/cw/4.2'],[12.4,'orange/wide/4']],1:[[4.2,'smoke/cw/4.2'],[12.4,'orange/wide/4']]},{cope:0xd8d2c5})
 k.box(2,0,1.4,3.9,W*2-10,.28,2.8,0x7a4a3f);for(let i=0;i<8;i++)k.box(2,-W+6+i*(W*2-12)/7,2.6,0,.18,3.9,.18,0x4f5559,pole);for(const s of [-W+2.2,W-2.2])k.box(2,s,.5,0,3.4,12.9,1.4,NAVY)
 k.door(2,0,0,{w:6,h:3.2,canopy:0,known:true,path:7});k.door(1,-8,0,{w:4,canopy:2.4,main:false});k.sign(2,0,.25,5.6,'나비센터',1.3)
}
// 누리관·웅비관: 흰 세로 기둥 사이로 창이 늘어선 4층, 웅비관은 붉은 가새로 보강했다
const hall=(k,name,ends)=>{
 k.mass(k.p,0,15.8,{all:'paint/wide/3.8',0:'granite/sparse/3.8',2:'granite/sparse/3.8'},{cope:WHITE});for(const j of [1,3]){piers(k,j,5.6,.75,.75,16,0xe2e1db);bands(k,j,-E(k,j),E(k,j),3.8,12,3.8,.5,0xd6d5ce,.5)}
 k.porch(1,0,.6,{w:10,d:4.5,h:3.6,color:0xdcdbd5,text:name});k.door(1,0,.2,{w:5,h:3,canopy:0,known:true,path:5});k.door(3,0,.2,{w:4,canopy:2.4,main:false});k.door(0,0,0,{w:2.4,main:false})
}
designs[6]=k=>hall(k,'누리관')
designs[26]=k=>{
 hall(k,'웅비관');for(const j of [0,1]){const W=E(k,j),n=j?3:2,w=j?6.4:W-1;for(let i=0;i<n;i++){const s=-W+1+i*w;for(const f of [0,1]){k.brace(j,s,.2+f*3.8,s+w-.4,3.9+f*3.8,.75,.42,RED);k.brace(j,s,3.9+f*3.8,s+w-.4,.2+f*3.8,.75,.42,RED);k.box(j,s+w/2-.2,.75,3.75+f*3.8,w,.4,.4,RED)}k.box(j,s,.75,0,.42,8,.42,RED)}k.box(j,-W+1+n*w-.4,.75,0,.42,8,.42,RED)}
}
// 대학극장: 크림색 낮은 덩어리에 갈색 처마
designs[7]=k=>{
 k.mass(k.p,0,9.6,{all:'cream/blank',0:'cream/slit/4.6',2:'cream/slit/4.6'},{cope:null,eave:1.1,eaveColor:0x6f6258,thick:.6});for(const j of [8,5]){const W=E(k,j);for(let s=-W+2;s<W;s+=3.4)k.box(j,s,.15,0,.5,9.2,.4,0xd3cab5)}
 k.mass(k.rect(5,-8,8,-6,-18),9.6,13,'cream/blank',{cope:0x6f6258});k.porch(2,0,0,{w:12,d:5,h:4,color:0xd6cdb9,text:'대학극장'});k.door(2,0,0,{w:7,h:3.1,canopy:0,known:true,path:7});k.door(8,0,0,{w:3,main:false,canopy:1.6})
}
// 대학본부: 화강석 4층 날개, 가운데 10층 탑과 세모 박공, 녹색 유리 세로줄
designs[8]=k=>{
 const P=E(k,5);k.mass(k.p,0,16.4,{all:'granite/pair/3.9',5:'granite/blank'},{cope:0xd2cec4});for(const j of [1,3,7,9])piers(k,j,5.2,.8,.35,16.6,0xcbc7bc)
 const t=k.rect(5,-28,28,-13.6,-33);k.mass(t,16.4,40,{all:'granite/pair/3.75'},{cope:0xd2cec4});const W=28;for(let i=0;i<=10;i++)if(Math.abs(i-5)>0)k.box(0,-W+.6+i*(W*2-1.2)/10,.25,16.4,.9,24.2,.7,0xcbc7bc,cube,t)
 for(const s of [-20,-14.5,14.5,20])k.box(0,s,.15,32,1.5,6.6,.3,0x6f9d94,cube,t)
 const c=k.rect(5,-6.4,6.4,-12.6,-20);k.mass(c,0,42,{all:'granite/blank',0:'aquaw/cw/3.8'},{cope:null});for(const s of [-5.6,-1.9,1.9,5.6])k.box(0,s,.35,0,1.5,42,1,0xc9c5ba,cube,c);k.pediment(0,-7.6,7.6,42,4.2,1.2,-3.6,0xcfcbc0,c);k.box(0,0,.9,43.2,1.7,1.7,.15,0x8b8778,pole,c)
 k.columns(5,[-P+.8,-P*.35,P*.35,P-.8],3.6,0,4.8,1,GRAN,false);k.box(5,0,2,4.8,P*2+.8,1.5,5,0xcbc7bc);k.box(5,0,2,6.3,P*2-1,.4,4,0xb9b5aa);k.sign(5,0,4.6,5.55,'국립부경대학교',1.1,'#4a4438')
 k.door(5,0,.1,{w:8,h:3.4,canopy:0,known:true,path:12});k.door(14,0,0,{w:4,canopy:2.6,main:false});k.door(10,0,0,{w:2.6,main:false})
}
// 동원장보고관: 유리 1층 위에 떠 있는 회색 석재 상자 두 개, 가운데 붉은 틈
designs[9]=k=>{
 k.mass(k.p,0,4.2,{all:'smoke/cw/4.2'},{cope:null});k.mass(k.p,4.2,13.2,{all:'conc/blank',13:'teal/cw/3.6',12:'copper/blank',14:'copper/blank',3:'teal/cw/3.6',0:'conc/sparse/4.4',6:'conc/sparse/4.4',10:'conc/sparse/4.4'},{cope:0xb9b6ad,soffit:0xa9a69d})
 k.columns(11,[-.8,0,.8].map(f=>f*E(k,11)),.6,0,4.2,.5,0x8d8a82);k.columns(15,[-.8,0,.8].map(f=>f*E(k,15)),.6,0,4.2,.5,0x8d8a82);k.box(13,0,3.4,4.2,E(k,13)*2+1,1.5,6,0x7c4238);strip(k,15,E(k,15)-6,E(k,15)-3.4,6,12,'smoke/cw/3',.1)
 k.sign(11,3,.14,10.6,'동원장보고관',1.3,'#b8913e');k.sign(15,-2,.14,10.6,'E22',1.3,'#4c4a45');k.door(13,0,0,{w:7,h:3.3,canopy:0,known:true,path:9});k.door(3,0,0,{w:4,canopy:2,main:false})
}
designs[10]=k=>{
 k.mass(k.p,0,9.4,{all:'silver/ribbon/4.4',2:'paint/blank',14:'paint/blank'},{cope:0xd3d6d6});k.mass(k.pick(12,13,14),9.4,9.5,'paint/blank',{cope:null});for(let i=0;i<5;i++)k.box(15,-E(k,15)+3+i*6,.5,0,.3,9.2,.3,WHITE);for(let i=0;i<4;i++)k.brace(15,-E(k,15)+3+i*6,4.6,-E(k,15)+9+i*6,9,.5,.24,WHITE)
 k.mass(k.rect(1,-14,8,-4,-22),9.4,13.4,{all:'silver/cwband/4'},{cope:0xd3d6d6});k.door(2,0,0,{w:4.4,canopy:3,known:true,path:5});k.door(15,-6,0,{w:3,main:false,canopy:1.6})
}
// 미래관: 청록 유리 상자 두 개를 흰 틀로 감쌌다
designs[11]=k=>{
 const h=30.4;k.mass(k.p,0,h,{all:'teal/cw/3.8',0:'white/sparse/3.8',13:'white/ribbon/3.8',12:'white/blank',10:'white/blank',11:'smoke/cw/3.8',1:'white/blank',hole:'white/wide/3.8'},{...holes(k),cope:WHITE});const W=E(k,3)
 k.box(3,-W+30,.5,0,3,h+.6,1.4,WHITE);k.box(3,W-.8,.5,0,1.6,h+.6,1.4,WHITE);k.box(3,0,.5,h-1.2,W*2,1.8,1.4,WHITE);k.box(6,0,.4,h-1.2,E(k,6)*2+.6,1.8,1.2,WHITE);strip(k,3,-W+6,-W+28,5,26,'white/ribbon/3.8',.4)
 for(const s of [-E(k,6)+.4,E(k,6)-.4])k.box(6,s,.4,0,.9,h,1.2,WHITE);k.porch(3,W-14,0,{w:14,d:5,h:4,color:0xdad9d3,n:3,text:'미래관'});k.door(3,W-14,0,{w:7,h:3.2,canopy:0,known:true,path:8});k.door(6,0,.1,{w:4,canopy:2.6,main:false});k.door(9,0,0,{w:3,main:false})
}
designs[12]=k=>{k.mass(k.p,0,4.4,{all:'paint/low/4.4',1:'paint/blank'},{cope:null,eave:.6,eaveColor:0xb9bab6,thick:.8});for(let i=0;i<8;i++)k.box(2,-E(k,2)+3+i*(E(k,2)*2-6)/7,.12,.4,2.6,2.9,.12,0x8f979a);k.door(2,E(k,2)-5,.1,{w:3,canopy:0,known:true,path:4})}
// 행복기숙사: 진회색 3층 기단 위 흰 객실동, 꺾인 자리에 노란 세로띠
designs[13]=k=>{
 k.mass(k.p,0,48,{all:[[11.4,'slate/ribbon/3.8'],[48,'paint/dorm/3.05']],0:[[11.4,'slate/blank'],[48,'paint/sparse/3.05']],10:[[11.4,'slate/blank'],[48,'paint/sparse/3.05']],5:[[11.4,'slate/blank'],[48,'paint/sparse/3.05']],13:'smoke/cw/3.05'},{cope:WHITE})
 for(const [j,s] of [[1,-1],[2,1],[15,1],[11,-1],[9,1],[6,-1]]){const W=E(k,j);k.box(j,-s*(W-3),.1,11.4,5.6,36.4,.24,0xe0bd55);for(let y=12.6;y<47;y+=3.05)k.box(j,-s*(W-3),.2,y,2.2,1.35,.14,0x55717e)}
 k.box(2,0,2.4,3.7,18,.4,5,0x4a5156);k.columns(2,[-8,-2.7,2.7,8],4.2,0,3.7,.6,0x565d62);k.door(2,0,0,{w:6,h:3,canopy:0,known:true,path:8});k.sign(2,0,.2,5,'부산행복기숙사',1.3);k.door(9,0,0,{w:4,canopy:2.4,main:false})
}
designs[14]=k=>{k.mass(k.p,0,5.4,{all:'cblue/sparse/2.7'},{cope:0xb9bfc2});k.mass(k.p,5.4,8.6,{all:'dark/band/3.2'},{cope:0x4a4f52});for(const j of [3,5,1])for(let s=-E(k,j)+.1;s<E(k,j);s+=6)k.box(j,s,.06,0,.3,5.4,.2,0x2d4a6e);k.door(5,0,0,{w:3,canopy:1.8,known:true,path:4})}
designs[15]=k=>{k.mass(k.p,0,4.8,{all:'metal/blank',1:'metal/sparse/4.8'},{cope:null});k.gable(k.p,0,4.8,1.9,0x8d9599);k.box(0,0,.9,3.1,6,.25,2,0x9aa1a4);k.stairs(0,-2.6,2.6,.6,4);k.door(0,0,0,{w:3,h:2.6,canopy:0,known:true,path:3})}
// 세종1관: 아주 높은 회백색 기숙사 두 동
designs[16]=k=>{
 k.mass(k.p,0,9,{all:'granite/wide/4.5'},{cope:GRAN});const mid=k.rect(16,-22,22,-2,-26)
 for(const q of [k.pick(0,1,2,3,4,18),k.pick(8,9,10,11,12,13)])k.mass(q,9,60,{all:'gray/dorm/2.9'},{cope:0xd3d6d6});for(const j of [1,2,10,11,18,13,8,4]){const W=E(k,j);for(let s=-W+3.2;s<W-1;s+=6.5)k.box(j,s,.08,9,1.4,50.6,.2,0xdfe0dd)}
 for(const j of [0,3,9,12])k.box(j,0,.15,9,3.2,50,.3,0x5b7a86)
 k.porch(16,0,0,{w:12,d:5,h:4,color:GRAN,text:'세종1관'});k.door(16,0,0,{w:6,h:3.2,canopy:0,known:true,path:7});k.door(6,0,0,{w:4,canopy:2.4,main:false})
}
designs[17]=k=>{
 const W=E(k,0);k.mass(k.p,0,9.4,{all:'slate/ribbon/4.7',0:[[4.6,'aqua/cw/4.6'],[9.4,'slate/blank']]},{cope:0x575e63});for(let s=-W;s<=W;s+=8.6)k.box(0,s,.25,0,1.3,5,.8,0x565d62);for(let s=-W+12;s<0;s+=7.4)k.box(0,s,.08,5.8,5.8,2.4,.2,0x2c3134)
 for(const y of [6.2,7.4,8.6])k.box(0,0,.06,y,W*2,.06,.1,0x484f54);strip(k,0,-W+2,-W+6,5.4,8.4,'aqua/cw/3',.12);k.door(0,-6,.1,{w:5,h:3,canopy:1.8,known:true,path:5});k.door(4,0,0,{w:4,canopy:2.4,main:false});k.sign(0,-6,.2,5.2,'세종2관',1.1)
}
// 수산과학관: 콘크리트 기둥과 긴 띠창의 5층, 북쪽 넓은 벽돌 계단 광장
designs[18]=k=>{
 const W=E(k,9);k.mass(k.p,0,20.4,{all:'conc/ribbon/3.95',0:'conc/blank',6:'conc/blank',8:'conc/slit/3.95',10:'conc/slit/3.95'},{cope:0xcbc6ba,eave:.5,eaveColor:0xbdb8ab,thick:.7});for(const j of [9,3,11,7,1,5]){piers(k,j,6.6,.7,.55,20,0xcdc8bb);bands(k,j,-E(k,j),E(k,j),4,17,3.95,.4,0xbbb5a7,.9)}
 k.deck(k.rect(9,-14,14,7,0),1.2,0xa9695a);k.stairs(9,-14,14,7,8,0xb5afa2,.38);k.box(9,0,3.4,5,24,.5,7,0xc8c3b7);k.columns(9,[-11,-3.8,3.8,11],6.2,1.2,3.8,.8,0xc8c3b7,false)
 k.door(9,0,.3,{w:8,h:3.2,y:1.2,canopy:0,known:true,path:0});k.sign(9,0,6.95,4.75,'수산과학관',1.1,'#454037');k.door(3,0,.3,{w:4,canopy:2.4,main:false})
}
designs[19]=k=>{
 const q=stilts(k,19,3.6,5,3,0xa7adb0);k.mass(k.p,3.6,14,{all:'silver/pair/3.5'},{cope:0xc6ccce,soffit:0xa7adb0});k.mass(k.rect(9,-12,12,-3,-12),0,3.6,'gray/sparse/3.6',{cope:null});const c=k.rect(19,-4.4,4.4,1.6,-11);k.mass(c,0,20.8,{all:'slate/pair/3.6',0:'slate/pair/3.6'},{cope:0x565d63});k.mass(k.rect(19,-9.5,9.5,.4,-11),14,17,'silver/pair/3',{cope:0xc6ccce})
 k.box(19,0,3,3.4,10,.7,3.4,0x3f464b);k.sign(19,0,4.8,3.75,'수산질병관리원',.9,'#e0a54a');k.door(19,0,1.7,{w:5,h:3,canopy:0,known:true,path:6});k.door(9,0,0,{w:3,main:false})
}
// 수상레저관: 베이지 석재 기단 위로 앞으로 기운 유리 상자, 위쪽이 뚫린 발코니
designs[20]=k=>{
 const W=E(k,2);k.mass(k.p,0,7.6,{all:'cream/sparse/3.8',2:'cream/sparse/3.8'},{cope:CREAM});k.mass(k.rect(2,-W,W,2.2,-16),7.6,20,{all:'cream/blank',0:'aqua/cw/3.4'},{cope:0xd3cab8,soffit:0xd9d2c2});k.mass(k.rect(0,-E(k,0),E(k,0),0,-E(k,1)*2+15),7.6,10,'cream/blank')
 for(const s of [-W+.7,W-.7])k.box(2,s,2.5,7.6,1.4,12.6,.8,CREAM);k.box(2,0,2.5,18.4,W*2,1.9,.8,CREAM);k.box(2,0,2.45,15,13,3.2,.5,0x5a5a54);strip(k,2,-10,10,4.2,6.6,'sky/cwband/2.4',.12)
 k.door(2,-6,0,{w:4.4,h:2.8,canopy:1.8,known:true,path:5});k.door(2,7,0,{w:3,canopy:1.2,main:false})
}
designs[21]=k=>{
 k.mass(k.p,0,5.2,{all:'paint/sparse/5.2',11:'paint/blank'},{cope:WHITE});k.mass(k.rect(10,-3.2,3.2,5.5,0),4,5,'paint/blank',{soffit:0xdad9d3});for(const s of [-2.9,2.9])k.box(10,s,2.6,0,.4,4,5.6,WHITE);k.mass(k.rect(0,-4,4,-1,-8),5.2,6.8,'paint/blank')
 k.box(0,0,3.2,0,E(k,0)*2,1.1,.3,WHITE);k.stairs(0,-1.4,1.4,0,4);k.door(0,0,0,{w:2.4,canopy:1.2,known:true,path:3});k.sign(0,3,.12,3.4,'LMO',.9,'#4a4a4a')
}
designs[22]=k=>{k.mass(k.p,0,12.2,{all:'gray/pair/3.9',3:'gray/blank'},{cope:0xd0d3d3});part(...k.edge(4).at(0,-5).slice(0,1),k.y0+12.2,k.edge(4).at(0,-5)[1],.5,5.5,.5,0x9aa1a4,0,pole);k.porch(6,0,0,{w:8,d:3.4,h:3.4,color:0xcfd2d2,text:'아름관'});k.door(6,0,0,{w:4,canopy:0,known:true,path:5});k.door(4,0,0,{w:2.6,main:false})}
designs[23]=k=>{
 const j=1
 k.mass(k.p,0,11.8,{all:'white/blank',3:'white/pair/4'},{cope:WHITE})
 for(const [s,w] of [[-14,1],[-11,2],[-7,4],[-3,1.9],[5,2],[9,1],[14,2]])strip(k,j,s-w/2,s+w/2,3.15,11.65,'smoke/cw/4.25',.08)
 for(const [a,b,y] of [[-9,-5,3.2],[4,16,7.4],[-16,-12,3.2]])for(let s=a;s<b;s+=.17)k.box(j,s,.21,y,.055,11.7-y,.29,0xc2c7c9)
 k.box(j,0,.17,7.27,32.5,.14,.43,WHITE)
 k.mass(k.rect(j,-1.8,2.4,1.5,-.2),3,13,'white/blank',{cope:WHITE})
 k.columns(j,[-1.57,2.17],1.25,0,3,.44,WHITE,false)
 k.box(j,.3,.85,2.92,4.5,.33,2.2,WHITE)
 k.door(j,.3,0,{w:2,h:2.65,canopy:0,known:true,path:4})
 k.door(j,-3,0,{w:2.5,h:2.5,canopy:0,main:false})
 k.sign(j,-3,.19,2.63,'안전관리관',.27,'#c57542')
}
designs[24]=k=>{k.mass(k.p,0,4,{all:'sand/sparse/4'},{cope:0xb9b09a});k.door(2,0,0,{w:1.6,canopy:1,path:2})}
designs[25]=k=>{k.mass(k.p,0,4.4,{all:'brick/pair/4.4'},{cope:0xcfc9bd});k.door(1,0,0,{w:3,canopy:1.6,path:3})}
designs[27]=k=>{
 k.mass(k.p,0,3.7,{all:'rock/wide/3.7',7:'rock/shop/3.7',1:'rock/shop/3.7'},{cope:null});k.hip(k.p,3.7,2.9,0x8c3f34,.45,.9);k.box(7,0,1.2,2.9,8,.2,2.4,0x6a4a3c);k.stairs(7,-6,6,2.2,4);k.door(7,0,0,{w:4,h:2.6,canopy:0,known:true,path:6});k.sign(7,0,2.45,3,'워커하우스',.8,'#efe3c8')
}
// 인문사회경영관: 흰 석재판 13층. 서쪽 끝은 둥근 띠창, 동쪽 끝은 막힌 벽에 세로 유리줄
designs[28]=k=>{
 const h=47,f={all:'ltile/wide/3.7',10:'ltile/blank',2:'ltile/blank',25:'ltile/blank',0:'ltile/blank'};for(const j of [16,17,18,19,20,21,22,23])f[j]='ltile/ribbon/3.7';for(const j in f)if(j!=='all')f[j]=[[4.2,'smoke/cw/4.2'],[h,f[j]]];f[11]=f[15]=f[24]=f[5]=f[3]=[[4.2,'smoke/cw/4.2'],[h,'ltile/wide/3.7']]
 k.mass(k.p,0,h,f,{cope:0xd9dddf});strip(k,10,4,8,4.2,h,'smoke/cw/3.7',.25);for(const j of [11,24,5,15])piers(k,j,10.8,1.1,.4,h,0xd7dbdd);for(const j of [22,23,24])k.box(j,0,.5,0,.8,4.3,.8,0xd7dbdd)
 k.mass(k.rect(11,-10,10,-4,-14),h,h+4.4,'ltile/blank');const V=E(k,11);k.box(11,0,3,4.4,18,.6,6,0xd3d7d9);k.columns(11,[-8,-2.7,2.7,8],5.2,0,4.4,.7,0xd7dbdd);k.door(11,0,0,{w:8,h:3.4,canopy:0,known:true,path:8});k.sign(11,0,6.1,4.5,'인문사회경영관',1,'#3e4a52')
 k.door(26,0,0,{w:6,canopy:2.6,main:false});k.door(10,-6,0,{w:3,main:false})
}
designs[29]=k=>{k.mass(k.p,0,16,{all:'brick/lab/4',0:'brick/sparse/3.9',12:'brick/sparse/3.9'},{cope:0xcfc9bd});for(const j of [9,13,5,15,3,17,1])piers(k,j,5.6,.65,.55,15.8,0xc0c2ca);k.mass(k.rect(7,-7,7,-3,-14),16,20.4,'teal/cw/4.4');k.porch(7,0,0,{w:9,d:4,h:3.6,color:0xcfc9bd,text:'자연과학1관'});k.door(7,0,0,{w:4.4,canopy:0,path:5});k.door(19,0,0,{w:3,main:false});
 for(const j of [13,15,17]){
  const L=E(k,j),n=Math.round(2*L/2.8)
  for(let y of [3.5,7.5,11.5])k.box(j,0,.17,y,2*L,.6,.49,0xc2c5cb)
  for(let i=0;i<n;i++){
   const a=L*((2*i+1)/n-1)
   k.fins(j,a-.81,a+.81,10,.93,2.02,.032,.044,.14,0xb9bec4)
   k.box(j,a,.13,1.86,1.73,.049,.065,0xc4c9ca)
   k.box(j,a,.46,3.78,.24,.23,.12,0x8a9094)
  }
 }
}
// 자연과학2관: 거친 회갈색 돌벽에 파랑과 흰색 큰 틀이 번갈아 붙는다
designs[30]=k=>{
 k.mass(k.p,0,15.6,{all:'strata/wide/3.85',0:'strata/sparse/3.85',4:'strata/sparse/3.85'},{cope:WHITE});for(const j of [1,3]){const W=E(k,j),n=Math.round(W*2/9);for(let i=0;i<=n;i++){const s=-W+.6+(W*2-1.2)*i/n,c=i%2?WHITE:NAVY;k.box(j,s,.7,0,1.1,16.2,1.6,c)}k.box(j,0,.6,14.4,W*2,1.7,1.3,WHITE);k.box(j,0,.4,3.6,W*2,.5,.8,0xd9d8d2)}
 const V=E(k,3);for(const s of [-V+3,V-3])k.box(3,s,1,0,2,16.6,2.2,NAVY);k.box(3,0,1.4,15,V*2-4,1.4,2.6,NAVY);k.porch(3,0,.6,{w:9,d:4,h:3.4,color:WHITE,text:'자연과학2관'});k.door(3,0,0,{w:4.6,canopy:0,known:true,path:5});k.door(7,0,0,{w:3,main:false})
}
designs[31]=k=>{k.mass(k.p,0,19.2,{all:'brick/ribbon/3.8',0:'brick/sparse/3.8',2:'brick/sparse/3.8'},{cope:0x9aa0a2});for(const j of [1,3]){const W=E(k,j);piers(k,j,9.4,1.1,.7,19.4,0x9ba1a3);bands(k,j,-W,W,3.8,16,3.8,.45,0x9ba1a3,.5)}k.porch(3,0,.5,{w:10,d:4.5,h:3.6,color:0xa3a9ab,text:'장영실관'});k.door(3,0,0,{w:5,canopy:0,known:true,path:6});k.door(1,0,0,{w:3,main:false,canopy:1.6})}
designs[32]=k=>{k.mass(k.p,0,7.6,{all:'cream/pair/3.7',21:'cream/wide/3.7'},{cope:0xe6dcc4});for(const [j,c] of [[8,0xe0a23c],[9,0x6fa65a],[0,0x4f8fc0],[13,0xd9674a]])k.box(j,0,.1,.2,Math.min(3,E(k,j)*1.4),7,.24,c);k.porch(9,0,0,{w:Math.min(6,E(k,9)*2),d:2.8,h:3,color:0xe6dcc4,text:'어린이집'});k.door(9,0,0,{w:2.6,canopy:0,known:true,path:4})}
// 창의관: 회갈색 판에 청록 띠유리, 동쪽 1층은 유리벽
designs[33]=k=>{
 const h=39,W=E(k,3);k.mass(k.p,0,h,{all:'strata/ribbon/3.8',3:[[4.8,'aqua/cw/4.8'],[h,'strata/cwband/3.8']],5:'strata/cwband/3.8',2:'strata/slit/3.8',1:'strata/ribbon/3.8',0:'strata/sparse/3.8'},{cope:0xb5afac});for(let y=4.8;y<h;y+=7.6)k.box(3,0,.35,y,W*2,1.3,.9,0xaca5a2)
 for(const s of [-W+1,W-1])k.box(3,s,.5,0,2,h+.5,1.2,0xa8a19e);k.mass(k.rect(5,-12,12,-4,-13),h,h+4,'strata/blank');k.box(3,6,2.2,4.2,16,.5,4.6,0x8f8986);k.door(3,6,.1,{w:7,h:3.2,canopy:0,known:true,path:7});k.sign(3,6,4.6,4.45,'창의관',1);k.door(5,0,0,{w:4,canopy:2.4,main:false})
}
designs[34]=k=>{
 // 청운관은 황토색 벽돌과 상층 깊은 세로 차양이 특징
 k.mass(k.p,0,4.1,'smoke/cw/4.1',{cope:null})
 k.mass(k.p,4.1,11.76,'amber/slit/3.83',{cope:null})
 k.mass(k.p,11.76,16.18,'smoke/cw/4.42',{cope:0xb0835c})
 k.p.forEach((_,j)=>{
 const L=E(k,j),n=Math.max(2,Math.round(2*L/1.61))
 k.fins(j,-L+.1,L-.1,n+1,11.7,4.41,.34,.85,.25,0xbf885d)
 k.box(j,0,.23,15.79,L*2+.36,.74,1.03,0xb37e51)
 k.box(j,0,.21,11.57,L*2+.26,.43,.81,0x936544)
 if(L>6)k.columns(j,Array.from({length:Math.ceil(L/3)},(_,i)=>-L+(i+.5)*2*L/Math.ceil(L/3)),-.13,0,4.17,.64,0xac714a,false)
 })
 k.box(6,0,2.05,3.56,9.8,.65,4.32,0xc7c6bc)
 k.sign(6,0,4.24,3.9,'청운관',.61,'#363937')
 k.door(6,0,0,{w:4.4,canopy:0,path:5})
 k.door(0,0,0,{w:4,canopy:2.4,main:false})
}
// 체육관: 낮고 넓은 갈색 접힌 지붕, 노란 보, 안으로 들어간 유리 현관과 넓은 계단
designs[35]=k=>{
 const W=E(k,2),q=k.notch(2,-W+3,W-3,5);k.mass(q,0,8.4,{all:'conc/slit/8.4',2:'conc/blank',4:'smoke/cw/4.2',3:'conc/blank',5:'conc/blank',6:'conc/blank'},{cope:null});k.mass(k.p,8.4,11.4,{all:'dark/blank',2:'dark/cwband/3'},{cope:null,eave:1.6,eaveColor:0x6b5f58,thick:.7,soffit:0xcfc9bb})
 k.hip(k.p,11.6,3.4,0x73675f,.35,1.6);k.box(2,0,.5,6.9,W*2-2,1.3,1.4,0xd8b84e);k.columns(2,[-W*.55,-W*.18,W*.18,W*.55],-.4,0,6.9,.9,0xcfc9bb);k.stairs(2,-W+4,W-4,.6,7,0xc4beb0,.4);k.open(k.rect(2,-W+3,W-3,.6,-4.8))
 k.door(2,0,-5,{w:12,h:3.4,canopy:0,known:true,path:0});k.sign(2,0,2.5,10.2,'D22 체육관',1.3,'#d9d2c4');k.door(5,0,0,{w:4,main:false,canopy:2})
}
designs[36]=k=>{k.mass(k.p,0,16,{all:'wtile/bays/3.9',0:'wtile/sparse/3.9'},{cope:WHITE});for(const j of [7,9])piers(k,j,5.6,.7,.5,16,0xdedcd4);k.porch(3,0,0,{w:9,d:4,h:3.6,color:WHITE,text:'충무관'});k.door(3,0,0,{w:4.4,canopy:0,path:5});k.door(13,0,0,{w:3,main:false});
 const L=E(k,9),n=Math.round(L*2/3.3)
 for(let i=0;i<n;i++)for(let y of [.85,4.75,8.65,12.55]){
  const a=L*((2*i+1)/n-1)
  for(const x of [a-1.23,a+1.23])k.box(9,x,.3,y,.35,1.98,.66,0xc4c9cb)
 }
}
// 학술정보관(중앙도서관): 밝은 화강석과 청록 띠, 동쪽의 거대한 문틀 현관과 가는 기둥 넷
designs[37]=k=>{
 const h=24.5,W=E(k,9),q=k.notch(9,-17,9,9);k.mass(q,0,h,{all:'cream/ribbon/4.1',10:'cream/blank',11:'aqua/cw/4.1',12:'cream/sparse/4.1',9:'cream/sparse/4.1',13:'cream/ribbon/4.1'},{cope:0xe4ddcd})
 k.box(9,-4,-4.4,h-5.2,26,5.4,9.4,0xe0d8c6);for(const j of [9,13])bands(k,j,-E(k,j,q),E(k,j,q),h-7.8,h-3.6,4.1,.2,0x6fae9f,.35,q);for(const s of [-15.8,-13.4,-11,-8.6])k.box(9,s,-.7,0,.95,h-5,1.2,0xe0d8c6);strip(k,11,-12,-3,0,h-5.4,'aqua/cw/4.1',.5,q)
 const f=1.35;k.deck(k.rect(9,-17,9,1,-9),f,0xcfc8b8);k.stairs(9,-17,9,1,9,0xcfc8b8,.4);k.box(9,1.4,-6.6,f+4.4,14,7.6,.5,0xe4dccb);k.box(9,1.4,-5.4,f+3.7,11,.5,4.4,0xdad8d0);k.columns(9,[-3.4,6.2],-3.6,f,3.7,.5,0xd8d4ca);k.open(k.rect(9,-17,9,.4,-8.8))
 k.sign(9,1.4,-6.3,f+9,'도 서 관',2.2,'#7d7563');k.door(9,1.4,-9,{w:9,h:3.2,y:f,canopy:0,known:true,path:0});k.door(3,0,0,{w:5,canopy:2.6,main:false});k.door(8,0,0,{w:3,main:false});k.sign(9,W-9,.15,h-2.4,'학술정보관',1.7,'#7d7563')
}
// 한솔관: 노란 미장에 주황 기둥줄, 3층 긴 건물
designs[38]=k=>{k.mass(k.p,0,12.6,{all:'sand/pair/3.8',0:'sand/sparse/3.8',2:'sand/sparse/3.8'},{cope:null,eave:.6,eaveColor:0xb5745a,thick:.55});for(const j of [3,5,7,1])piers(k,j,6.2,.7,.35,12.2,0xcc9468);k.porch(5,0,.3,{w:9,d:4,h:3.5,color:0xd9c69c,text:'한솔관'});k.door(5,0,0,{w:4.6,canopy:0,known:true,path:6});k.door(1,0,0,{w:3,main:false,canopy:1.6})}
// 한울관: 남쪽은 떠 있는 진회색 금속 상자, 북쪽은 살구색 벽돌
designs[39]=k=>{
 const W=E(k,2);k.mass(k.p,0,3.8,{all:'conc/sparse/3.8',0:'orange/pair/3.8'},{cope:null});k.mass(k.p,3.8,11.6,{all:'orange/pair/3.8'},{cope:0xb9a48f});k.mass(k.rect(2,-12,4,2.4,-9),3.8,12.4,{all:'darkmetal/blank'},{cope:0x565c61,soffit:0x7d8387});for(const y of [5.2,9])strip(k,2,-9.4,-1,y,y+2.3,'smoke/cw/2.3',2.55)
 for(const s of [1,2.4])for(const y of [5.2,9])k.box(2,s,2.45,y,.5,2.3,.1,0x3b4549);k.box(2,-8,.1,0,4.4,3.2,.2,0x3a4044);k.door(2,-2,0,{w:3,canopy:0,known:true,path:4});k.door(2,9,0,{w:2.6,canopy:1.8,main:false})
}
// 해양공동연구관: 북쪽 4층과 남쪽 6층 벽돌동 사이의 유리 원통 계단실
designs[40]=k=>{
 const W=E(k,0);k.mass(k.p,0,16.4,{all:'pink/pair/3.9',0:'brick/pair/3.9',1:'brick/pair/3.9',12:'brick/pair/3.9',15:'brick/pair/3.9',16:'brick/pair/3.9'},{cope:0xa58a80});k.mass(k.rect(0,6,W,0,-E(k,1)*2+8),16.4,24.2,{all:'brick/pair/3.9'},{cope:0xa58a80})
 const c=k.edge(0).at(2.6,1.2);k.drum(c,3,3,3.8,27,'teal/cw/3.9',{sides:28,cope:0x8d8f8c,soffit:0xc9c4b8});for(let i=0;i<5;i++)k.part(c[0]+Math.cos(i*1.26)*2.4,c[1]+Math.sin(i*1.26)*2.4,0,.4,3.8,.4,0xc9c4b8,0,pole);k.open(Array.from({length:10},(_,i)=>[c[0]+Math.cos(i*.628)*3.2,c[1]+Math.sin(i*.628)*3.2]))
 k.frame(0,-W*.5-6,-W*.5+6,3.6,7.4,1,1.2,.5,0xb58b80);k.stairs(0,-.4,5.6,4.2,6);k.door(0,2.6,0,{w:3.6,h:2.8,canopy:0,known:true,path:5});for(let s=-W+3;s<-6;s+=4.4)k.box(0,s,.06,.2,3.4,2.6,.16,0x33383a);k.door(12,0,0,{w:3,main:false})
}
designs[41]=k=>{
 k.mass(k.p,0,5.7,'metal/blank',{cope:null})
 k.gable(k.p,0,5.7,1.15,0x557689,.15)
 for(let y=1;y<5.7;y+=.19)k.box(1,0,.031,y,13.51,.024,.07,0xa9b0b3)
 k.deck(k.rect(1,-2.9,2.8,3.2,-.1),.9,0xc4beb4)
 k.stairs(1,-2.85,-1.61,3.2,6)
 for(const x of [-2.9,2.8])k.box(1,x,1.6,.86,.18,.26,3.2,WHITE)
 for(const x of [-.7,1.68])k.box(1,x,3.25,.36,1.32,.15,.11,0x393738)
 for(const [x,w] of [[-1.84,1],[.35,2.38]]){
 k.box(1,x,.12,.9,w+.13,2.65,.19,0x53575c)
 k.box(1,x,.23,.94,w,2.55,.08,0x85878b)
 k.box(1,x+.31,.31,1.93,.045,.35,.07,0x44484a)
 }
 k.box(1,.35,.29,.93,.04,2.57,.06,0x54575a)
 k.box(1,-.1,1.1,4.7,5.65,.21,2.3,WHITE)
 strip(k,1,3,4.5,2,3.15,'smoke/cw/1.15',.12)
 k.enter(1,-2,0,{known:true,path:3})
}
// 향파관: 붉은 벽돌 5층, 서쪽 끝 유리벽 위 세모 박공
designs[42]=k=>{
 k.mass(k.p,0,19.2,{all:'brick/wide/3.8',0:'teal/cw/3.8',7:'teal/cw/3.8',6:'brick/blank'},{cope:null});for(const j of [1,3]){piers(k,j,5.8,.8,.35,19,0x7c5147);bands(k,j,-E(k,j),E(k,j),3.8,16,3.8,.25,0xc9beb0,.3)}
 k.gable(k.rect(1,-E(k,1),E(k,1),0,-E(k,2)*2),1,19.2,2.9,0x67747a);const W=E(k,0);for(const s of [-W+.5,W-.5])k.box(0,s,.3,0,1,19.4,.8,0x8a5a4e);k.porch(1,0,0,{w:10,d:4.4,h:3.6,color:0xcfc9bd,text:'향파관'});k.door(1,0,0,{w:5,canopy:0,known:true,path:6});k.door(0,0,.1,{w:3.4,canopy:2,main:false});k.door(3,0,0,{w:3,main:false})
}
designs[43]=k=>{
 k.mass(k.p,0,16.2,{all:'ltile/wide/3.95',0:'aquaw/slit/3.95'},{cope:WHITE});for(const j of [5,9,13,17]){const W=E(k,j);bands(k,j,-W,W,.6,16,3.95,.3,0xb9bcb8,.5)}for(const j of [15,7]){const W=E(k,j);k.box(j,0,.3,0,W*2,17.4,.8,0xd9dad6)}k.mass(k.rect(5,E(k,5)-6,E(k,5),.6,-10),16.2,19.8,'aquaw/blank')
 k.porch(0,0,0,{w:8,d:4,h:3.6,color:WHITE,text:'호연관'});k.door(0,0,0,{w:4.2,canopy:0,known:true,path:5});k.door(5,0,.2,{w:4,canopy:2.6,main:false});k.door(17,-6,0,{w:3,main:false})
;
 const c=k.edge(17).at(-E(k,17)+2.4,-1.36)
 k.drum(c,3.15,3.15,0,16.29,'ltile/cwband/4.03',{sides:32,cope:WHITE})
 for(const j of [13,17])bands(k,j,-E(k,j),E(k,j),3.19,15.9,3.95,.68,0xa8aeb1,.18)
}
// 환경해양관: 크림색 석재 6층. 남쪽은 큰 창틀, 북동쪽 날개는 기둥 위에 세로 유리판
designs[44]=k=>{
 const q=stilts(k,2,4.2,6,3,CREAM);k.mass(k.pull(4,5,q),0,4.2,{all:'ltile/wide/4.2',2:'smoke/cw/4.2',4:'smoke/cw/4.2'},{cope:null});k.columns(4,[-.8,-.3,.3,.8].map(f=>f*E(k,4)),-.8,0,4.2,1,CREAM,false);k.open(k.rect(4,-E(k,4),E(k,4),.3,-4.8))
 k.mass(k.p,4.2,24.6,{all:'ltile/pair/4.05',1:'ltile/wide/4.05',2:'ltile/sparse/4.05',4:'cream/blank',5:'ltile/sparse/4.05'},{cope:0xe4ddcd,soffit:0xd3ccbc});const W=E(k,1),V=E(k,4);strip(k,4,-V+2,V-6,6.4,18.6,'smoke/cw/4',.25);k.fins(4,-V+2,V-6,9,5.6,13.6,.35,1.1,.5,0x5b6468)
 for(let y=4.2;y<24;y+=4.05)k.box(1,0,.25,y,W*2,.55,.6,0xd9d1c0);k.box(1,0,.35,23.4,W*2+.6,1.4,1,0xe4ddcd);for(let s=-W+.6;s<=W;s+=10.8)k.box(1,s,.3,0,1.1,24.6,.8,0xe0d8c8)
 k.door(2,0,-6,{w:7,h:3.2,canopy:0,known:true,path:8});k.door(1,-10,0,{w:4,canopy:2.4,main:false});k.sign(2,0,.15,21.5,'환경해양관',1.8,'#7a7263');k.door(11,0,0,{w:3,main:false})
;
 const j=11,L=E(k,j)
 strip(k,j,-L,L,0,24.62,'ltile/quad/4.1',.41)
 for(const end of [-1,1]){
  const s=end*(L+2.9)
  k.mass(k.rect(j,s-2.8,s+2.8,.94,-5.6),0,26.1,{all:'ltile/blank',0:'azure/cw/2.12'},{cope:0xbbc0ca})
  k.box(j,s,1.01,24,5.63,2.08,.25,0xbcbec5)
 }
 for(let t=0;t<4;t++)for(let f=1;f<=5;f++){
  const x=-L+(t+.5)*2*L/4
  k.box(j,x,.58,f*4.1+.82,5.78,.12,.49,0xb1b5bb)
  k.box(j,x,.58,f*4.1+3.28,5.78,.12,.49,0xb1b5bb)
 }
}
designs[45]=k=>{k.mass(k.p,4,11.4,{all:'smoke/cw/3.7'},{cope:WHITE,soffit:0xd6d5ce});k.columns(0,[-.7,0,.7].map(f=>f*E(k,0)),-.5,0,4,.5,WHITE);k.columns(2,[-.7,0,.7].map(f=>f*E(k,2)),-.5,0,4,.5,WHITE);k.open(k.p)}
designs[46]=k=>{k.mass(k.p,0,4.2,{all:'taupe/pair/4.2'},{cope:0xb9b2a4});k.door(3,0,0,{w:2.6,canopy:1.4,path:3})}
designs[47]=k=>{k.mass(k.p,0,8,{all:'smoke/cw/4'},{cope:0xd0ccc0,round:true});k.door(12,0,0,{w:3,canopy:1.4,path:4})}
designs[48]=k=>{
 k.mass(k.p,0,7,{all:'paint/sparse/3.5',2:[[3.2,'brick/wide/3.2'],[7,'paint/sparse/3.6']]},{cope:0xcfd0cb});const W=E(k,1);k.mass(k.rect(1,-W-.3,W+.3,.6,-4.6),3,8.6,{all:'dark/sparse/5'},{cope:0x3c4144,soffit:0x4c5153});k.box(2,0,.9,3.1,E(k,2)*2,.3,2,0xb08468);k.door(2,2,0,{w:2.4,h:2.4,canopy:0,known:true,path:3})
}
designs[49]=k=>{k.mass(k.p,0,3.4,{all:'metal/blank'},{cope:null});k.drum(k.mid,4.6,4.6,3.4,3.75,'cblue/blank',{sides:20,cope:null});k.hip(k.p,3.7,.7,0x5b7f9c,1,1);k.door(2,0,0,{w:2.6,h:2.6,canopy:0,known:true,path:3})}
// 양어장의 검은 차광막 터널 온실
for(let i=50;i<64;i++)designs[i]=k=>{const j=E(k,0)>E(k,1)?1:0;k.mass(k.p,0,1.7,{all:'dark/blank'},{cope:null});k.gable(k.p,j,1.7,1.5,0x4f585a,.15);k.door(j,0,0,{w:1.4,h:1.9,canopy:0,path:0})}
}
