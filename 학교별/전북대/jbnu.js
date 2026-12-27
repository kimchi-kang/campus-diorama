// 전북대학교 전주캠퍼스. 카카오 로드뷰(대부분 2026년 2월, 병원·치대 일부는 2011년)를 보고 적었다.
// 나무에 가리거나 길이 없는 면, 이름 없는 140~190번은 위성 윤곽과 옆 건물 재료로 추정했다.
{
land.forecourts.push([102,4,16,12])
const {E,holes,strip,bands,piers,pipes,stilts}=kit
const WHITE=0xe8e7e2,GRAN=0xcbc8c0,CONC=0xbdbab1,CREAM=0xe2dcc9,DARK=0x4a5054,LINT=0xdedbd2,ROSE=0xd9b9ae,MINT=0x8dbfb3
land.hedge=.6;land.sign='#1c3f7c';land.avenue=9;land.bloom=[0xb08a8e,0xa8707e,0x7d5148]
land.dirt={54:1};D.areas.push(['pitch',[[-16,-9.5],[16,-9.5],[16,9.5],[-16,9.5]].map(([a,b])=>[294+a*.978+b*.208,177-a*.208+b*.978]),'basketball']);land.court={1:[0xc48e69,0xcda483],57:[0x8a9a84,0xb8573c]}
land.rise={19:[3,'boulder'],99:[1.2,'concrete'],118:[1.2,'boulder'],31:[1.4,'boulder'],42:[1.2,'boulder'],47:[3,'grass'],64:[2.4,'concrete'],75:[2.6,'grass'],77:[1.6,'grass'],20:[1.6,'grass'],8:[1.8,'grass'],79:[1.6,'grass'],96:[.6,'boulder'],32:[.9,'boulder'],14:[.6,'grass'],10:[.5,'boulder']}
{const f=stadium(52,undefined,{pad:-10});land.extra.push(()=>{const at=(a,b)=>[(f.cu+a)*f.c+(f.cv+b)*f.s,-(f.cu+a)*f.s+(f.cv+b)*f.c];for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])lightTower(...at(a*(f.tall?f.W+1:f.H*.6),b*(f.tall?f.H*.6:f.W+1)))})}
land.extra.push(()=>{island(-1,384,7.5) // 사회과학대 앞 소나무 회차로
 // 건지광장 분수대: 둥근 수조와 화강석 턱, 물줄기
 const x=-414,z=74,y=level(x,z),put=(g,c,o={})=>{const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.6,...o}));m.position.set(x,y,z);m.receiveShadow=true;model.add(m);return m}
 put(new T.CylinderGeometry(13,13,.5,56,1,true),0xb9b6ad,{side:T.DoubleSide});put(new T.RingGeometry(12.4,13.4,56).rotateX(-Math.PI/2).translate(0,.5,0),0xc9c6bd);put(new T.CircleGeometry(12.6,48).rotateX(-Math.PI/2).translate(0,.28,0),0x5f8d99,{roughness:.12,metalness:.25})
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2;part(x+Math.cos(a)*8,y+.2,z+Math.sin(a)*8,.12,.5,.12,0x9aa3a5)}
 // 전북대학교 한옥 신정문 앞 정문 광장 디테일: 화강석 표지석(서측 광장), 전통 석등, 국기게양대, 정문 버스정류장(동측 보도)
 const g=gateFrame(-192.5,645,.295)
 // 길가로 층층이 내려오는 긴 화강석 단과 둥근 화단의 노거수(2026.2 로드뷰)
 {const S=masonry('ashlar',0xb9babb);for(let i=0;i<4;i++)g.slab(-16.5+i*.5,18.2+i*.6,0,15-i*.6,1.75-i*.42,7.4-i*.2+i*1.3,S)
 g.put(-13,25,0,4.6,.75,4.6,0xb3b4b2,pole);g.put(-13,25,.75,4.2,.1,4.2,0x7a8a45,pole)
 const [a,b]=g.at(-13,25),y=level(a,b);beam([a,y,b],[a+.5,y+3.2,b],.5,0x7a695b);for(let i=0;i<16;i++){const t=i*.79,q=[a+.5+Math.cos(t)*2.3,y+4.6+rand()*1.4,b+Math.sin(t)*2.3];beam([a+.5,y+2.4+rand(),b],q,.13,0x7a695b);for(let k=0;k<3;k++)beam(q,[q[0]+Math.cos(t+k-1)*1.7,q[1]+.7+rand(),q[2]+Math.sin(t+k-1)*1.7],.09,0x83746a)}}
 // 초록 주물 가로등, 검정·노랑 볼라드
 for(const [u,v] of [[-22,23.5],[-8.8,25]]){g.put(u,v,0,.36,.7,.36,0x2f6152,pole);g.put(u,v,.7,.15,4.6,.15,0x2f6152,pole);for(const q of [-.6,0,.6]){g.put(u+q,v,5.2+(q?0:.4),.06,.3,.06,0x2f6152,pole);g.put(u+q,v,5.45+(q?0:.4),.3,.42,.3,0xf1ecd6,pole)}g.bar([u-.6,v,5.2],[u+.6,v,5.2],.06,0x2f6152)}
 for(let i=0;i<7;i++){const u=-23+i*2.4;g.put(u,26.4,0,.16,.8,.16,0x2b2c2d,pole);g.put(u,26.4,.35,.17,.14,.17,0xe2b02c,pole)}
 g.flags(17.5,27.5,[0xf5f5f2,0x5a2b82,0x1c3f7c],2.0)
 g.busStop(12.2,33.5,'전북대 신정문',0x5a2b82)
})
land.gateZones.push([-201.6,666.6,9],[-168.5,670.5,11])
const gate=(k,j,s,name,color=GRAN,w=9,d=4.5,h=3.5)=>{k.porch(j,s,0,{w,d,h,color,text:name});k.door(j,s,0,{w:Math.min(5,w-2.4),h:2.9,canopy:0,known:true,path:6})}
const register2=(x,y,z,g,color,r)=>{const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:.6}));m.position.set(x,y,z);m.rotation.y=r;m.castShadow=true;model.add(m)}
const back=(k,j,s=0)=>k.door(j,s,0,{w:3,canopy:1.8,main:false})
const ends=(k,w=26)=>k.p.map((_,j)=>j).filter(j=>E(k,j)*2<w)
const loggia=(k,j,s,w,h,step=3.6,d=1.6,color=WHITE)=>{k.box(j,s,.06,0,w,h,.2,0x54524e);for(let y=step;y<h-1;y+=step){k.box(j,s,d/2,y-.25,w,.25,d,CONC);k.box(j,s,d,y-.25,w,1.35,.16,color)}for(const a of [-1,1])k.box(j,s+a*w/2,d/2,0,.24,h,d,color)}
// 표준 동: 재질·창 모양, 끝벽, 층 사이 띠, 벽기둥
const std=(k,h,mat,{face='wide',step=3.8,end='sparse',more={},cope=GRAN,band,pier,eave,short=26,poly=k.p}={})=>{
 const f={all:`${mat}/${face}/${step}`};poly.forEach((_,j)=>{if(E(k,j,poly)*2<short)f[j]=`${mat}/${end}/${step}`});k.mass(poly,0,h,{...f,...more},{cope:eave?null:cope,...(eave?{eave,eaveColor:cope,thick:.7}:{})})
 poly.forEach((_,j)=>{const W=E(k,j,poly);if(W*2<short)return;if(band!==undefined)bands(k,j,-W,W,step,h-1,step,.16,band,.3,poly);if(pier)piers(k,j,pier[0],pier[1],pier[2],h,pier[3],0,poly)})
}
// 겹쳐 그려진 윤곽: 큰 건물이 이미 있으면 옥탑만 얹고, 탑이면 낮은 층은 속에 숨긴다
const shrink=(p,f=.86)=>{const c=[0,1].map(i=>p.reduce((a,q)=>a+q[i],0)/p.length);return p.map(q=>[c[0]+(q[0]-c[0])*f,c[1]+(q[1]-c[1])*f])}
const pent=(h,mat='gray/blank',f=.5)=>k=>{k.mass(shrink(k.p,f),0,h,mat,{cope:0xc3c6c4});k.enter(0,0,0,{path:0})}
const core=(k,h,f=.8)=>k.mass(shrink(k.p,f),0,h,'conc/blank',{cope:null})
// 한옥: 화강석 기단, 흙벽에 나무 기둥과 살창
const WOOD=0x6b4028
const hanokBody=(k,poly,h,{base=.6,wall='cream/blank',open=[],roof={},rh=3,step=2.7,door,lattice=true,wood=WOOD,panel=0xe9dfc6,rib=0x7d5236}={})=>{
 const out=k.edge(0,poly);k.mass(shrink(poly,1.06),0,base,'granite/blank',{cope:null,roof:0xc2beb4});k.mass(poly,base,h,{all:wall,...Object.fromEntries(open.map(j=>[j,'dark/blank']))},{cope:null})
 poly.forEach((_,j)=>{const W=E(k,j,poly),n=Math.max(1,Math.round(W*2/step));for(let i=0;i<=n;i++)k.box(j,-W+W*2*i/n,.06,base,.3,h-base,.3,wood,pole,poly);for(const y of [base+.05,base+.95,h-.35])k.box(j,0,.05,y,W*2,.22,.16,wood,cube,poly)
  if(lattice)for(let i=0;i<n;i++){const s=-W+W*2*(i+.5)/n,w=W*2/n-.7;if(w<.8)continue;k.box(j,s,.05,base+1.15,w,h-base-1.7,.1,panel,cube,poly);for(let q=0;q<=4;q++)k.box(j,s-w/2+w*q/4,.11,base+1.15,.06,h-base-1.7,.06,rib,cube,poly);for(let q=0;q<=3;q++)k.box(j,s,.11,base+1.15+(h-base-1.7)*q/3-.03,w,.06,.06,rib,cube,poly)}})
 k.hanok(poly,h,rh,roof)
}

// 0 JBNU 인터내셔널센터: 흰 석재 7층. 길 쪽 1·2층은 뒤로 물러난 회랑, 북쪽 끝은 콘크리트 틀 안의 층층 테라스
designs[0]=k=>{
 const H=29.6,W=E(k,2),b=k.pull(2,6);k.open(k.rect(2,-W,W,.3,-5.8));k.mass(b,0,8.2,{all:'gray/sparse/4.1',2:'smoke/cw/4.1',3:'smoke/cw/4.1'},{cope:null})
 k.mass(k.p,8.2,H,{all:'silver/pair/4.2',2:[[12.4,'silver/ribbon/4.2'],[16.6,'silver/pair/4.2'],[H,'silver/wide/4.2']],3:'dark/ribbon/4.2',1:'silver/sparse/4.2'},{cope:0xd0d3d3,soffit:0xe0e0dc})
 k.columns(2,Array.from({length:12},(_,i)=>-W+1.2+i*(W*2-2.4)/11),-1,0,8.2,.95,0xc9c7bf);for(let i=0;i<14;i++){k.box(2,-W+22+i*2.6,-5.85,0,2.2,3,.1,0xb99a4e);k.box(2,-W+22+i*2.6,-5.78,.3,.9,2.4,.06,0x3b4347)}
 for(let i=0;i<40;i++)k.box(2,-W+8+i*1.75,.2,6.1+Math.sin(i*.33)*.35,1.1,.8,.04,[0xb8413f,0xe6e4dc,0x31508a,0x3f8a5b,0xd9b13f][i*7%5])
 k.box(2,6,1.5,17,5.6,8.4,3,0x55707c,glassBox);for(const y of [16.9,21,25.3])k.box(2,6,1.5,y,5.9,.3,3.3,0xc4c8c9)
 for(const s of [-E(k,3)+.5,E(k,3)-.5])k.box(3,s,1.6,0,1,H+3,3.4,0xc4c3bd);k.box(3,0,1.6,H+1.6,E(k,3)*2,1.4,3.4,0xc4c3bd);for(let y=8.2;y<H;y+=4.2){k.box(3,0,1.4,y,E(k,3)*2-1.6,.5,3,0xb9b8b2);k.box(3,0,2.8,y+.5,E(k,3)*2-2,1,.08,0x8f989b)}
 k.sign(2,-W+18,.12,H-2,'JBNU 인터내셔널센터',2,'#24476f');k.door(2,-W+30,-5.8,{w:6,h:3,canopy:0,known:true,path:7});k.door(2,20,-5.8,{w:5,h:3,canopy:0,known:true,main:false});back(k,4,6);back(k,0,8);k.mass(k.rect(4,-14,2,-3,-11),H,H+3.4,'silver/blank',{cope:0xd0d3d3})
}
// 1 간호대학: 회색 석재 6층, 가운데 유리 계단실. 길 쪽(북) 윗벽에 큰 글씨
designs[1]=k=>{
 const H=23.4;k.mass(k.p,0,H,{all:'gray/pair/3.7',2:[[13,'gray/slit/4.2'],[H,'gray/blank']],4:'gray/pair/3.7',1:'gray/sparse/3.7',5:'gray/sparse/3.7'},{cope:0xcfd1cf})
 strip(k,4,-E(k,4),-E(k,4)+10,.3,H-2.4,'azure/cw/3.7',.12);k.box(4,E(k,4)-6,.5,H-4.2,9,3,.9,0x555c60);k.box(4,E(k,4)-6,.98,H-3.4,7,1.4,.06,0xc3c8c8)
 k.sign(2,0,.12,H-3,'간호대학',3.2,'#4b5357');k.door(4,-E(k,4)+5,.12,{w:5,h:3,canopy:3,known:true,path:6});back(k,0,-16);back(k,0,20)
}
// 2 문회루: 연못가에 선 2층 누각
designs[2]=k=>{const q=k.rect(3,-5.5,5.5,-1,-8);k.mass(shrink(q,1.2),0,.7,'granite/blank',{cope:null,roof:0xc2beb4});k.open(shrink(q,1.15));q.forEach((_,j)=>k.columns(j,[-E(k,j,q),0],0,.7,2.6,.34,0x8d8a82,true,q));k.mass(shrink(q,1.1),3.2,3.6,'dark/blank',{cope:null,roof:0x8a6243});q.forEach((_,j)=>{const W=E(k,j,q);k.columns(j,[-W,-W/3,W/3],0,3.6,3,.26,0x7d3a2c,true,q);k.box(j,0,.5,3.7,W*2+1,.7,.08,0x7d3a2c,cube,q);k.box(j,0,0,6.2,W*2,.4,.24,0x3f6a55,cube,q)});k.hanok(q,6.6,2.6,{over:1.6,lift:.7});k.enter(0,0,0,{path:2,known:true})}
// 3 건지원: 짙은 벽돌 2층과 옥탑, 서쪽 옥외계단
designs[3]=k=>{k.mass(k.p,0,7.6,{all:'umber/pair/3.7',10:'umber/blank',9:'umber/sparse/3.7'},{cope:0x8b7166});k.mass(k.rect(11,-5,5,-1,-11),7.6,11.4,'umber/sparse/3.7',{cope:0x8b7166});k.mass(k.rect(8,-3,6,2.2,0),0,3.4,'paint/pair/3.4',{cope:WHITE});k.stairs(8,-6.4,-4,.2,12,0xd8d5cc,.3);k.door(11,2,0,{w:3.4,canopy:2.2,known:true,path:5});back(k,7,-6)}
// 4 경상대학 1호관: 살구빛 4층, 층마다 크림색 띠, 붉은 지붕턱
designs[4]=k=>{std(k,15.4,'salmon',{face:'ribbon',step:3.7,cope:0xb7684e,band:0xe0cfb2,pier:[7.2,.4,.3,0xdcc3a8]});for(const j of [9,7,5])k.box(j,0,.3,14.4,E(k,j)*2+.4,1.1,.7,0xb7684e);gate(k,11,0,'경상대학 1호관',CREAM,8.4,4);k.door(9,-14,0,{w:3.4,canopy:2,main:false});back(k,7,8)}
// 5·6 경상대학 2·3호관: 짙은 갈색 벽돌 4층, 끝벽은 막힘
designs[5]=k=>{std(k,15.6,'cocoa',{end:'blank',more:{2:'cocoa/wide/3.8',4:'cocoa/sparse/3.8'},cope:0x6f5a51,band:0x8c766b});gate(k,0,8,'경상대학 2호관',0xb7a497,9,4.4);back(k,2,8);k.sign(5,0,.12,13.6,'8-2',1.6)}
designs[6]=k=>{std(k,15.6,'umber',{cope:0x8b7166,band:0xb39c90});gate(k,3,-8,'경상대학 3호관',0xc3b2a6,9,4.4);k.door(1,2,0,{w:3.4,canopy:2,main:false});back(k,7,6);strip(k,4,-3,3,.3,15.8,'smoke/cwband/3.8',.3)}
// 7 공과대학 1호관: 분홍 미장 3층 여러 날개
designs[7]=k=>{std(k,11.8,'blush',{face:'wide',end:'pair',more:{34:'blush/sparse/3.8',6:'blush/sparse/3.8'},cope:0xe6d3cb,band:0xe9d9d1});for(const j of [5,7,33,15])pipes(k,j,[-E(k,j)*.5,E(k,j)*.5],11.6,0xd9c7bf);gate(k,29,0,'공과대학 1호관',0xe6d9d2,9,4.4);k.door(5,0,0,{w:3.4,canopy:2,main:false});k.door(33,10,0,{w:3.4,canopy:2,main:false});back(k,11,8);back(k,15,-10)}
// 8 공과대학 2호관: 옅은 분홍 3층, 이어진 띠창
designs[8]=k=>{std(k,12,'blush',{face:'ribbon',end:'pair',step:3.9,cope:0xe6d3cb,band:0xead9d2});gate(k,2,-6,'공과대학 2호관',0xe6d9d2,8.4,4);k.door(2,28,0,{w:3,canopy:1.8,main:false});back(k,0,16);k.sign(3,0,.12,10.6,'2-2',1.4,'#7a5f58')}
// 9 공과대학 3호관: 흰 분홍 4층, 벌어진 처마와 끝벽 둥근 발코니
designs[9]=k=>{std(k,15.6,'blush',{step:3.8,cope:0xe7dcd3,eave:1.3,pier:[4.6,.45,.45,0xe8ddd5],band:0xdccac0});loggia(k,1,1,3.6,15,3.8,1.6,0xe7dcd3);loggia(k,4+1,0,3.2,15,3.8,1.4,0xe7dcd3);for(let i=0;i<6;i++)k.sign(2,2,.1,12.6-i*1.7,'공과대학삼'[i]||'',.9,'#8a7670');gate(k,3,-10,'공과대학 3호관',0xe7dcd3,8.4,4);back(k,0,12);k.door(3,22,0,{w:3,canopy:1.8,main:false})}
// 10 공과대학 4호관: 129m 5층. 살구빛 세로 기둥, 민트색 지붕턱과 긴 현관 캐노피
designs[10]=k=>{
 std(k,19.4,'blush',{face:'wide',step:3.8,cope:MINT,eave:.9,pier:[4.6,.55,.6,0xdcc6b8],band:0xd8c2b4});const W=E(k,2);k.box(2,0,.6,19.4,W*2+1.6,.35,1.6,MINT);k.mass(k.rect(2,-20,20,-3,-12),19.4,22.6,{all:'blush/ribbon/3.2'},{cope:MINT});for(let i=0;i<9;i++)k.box(2,-50+i*3.2,-6,20.4,2.9,.1,3.6,0x2f4152)
 k.box(2,0,3.2,3.5,34,1,6.4,MINT);k.columns(2,[-15,-7.5,7.5,15],5.6,0,3.5,.6,0xdcc6b8,false);k.door(2,0,0,{w:9,h:3,canopy:0,known:true,path:10});k.sign(2,0,.75,17.2,'2-4',1.8,'#6d5a52');k.sign(2,0,6.45,4,'공과대학 4호관',1.1,'#2f4f4a');for(const s of [-42,42])k.door(2,s,0,{w:3.4,canopy:2.2,main:false});back(k,0,-30);back(k,0,30);loggia(k,1,0,4,19,3.8,1.5,0xe2d3c8);loggia(k,3,0,4,19,3.8,1.5,0xe2d3c8)
}
// 11 공과대학 5호관: 주황 벽돌과 살구색 세로 띠 4층
designs[11]=k=>{std(k,15.6,'amber',{face:'pair',end:'blank',cope:0xe3cfc0,pier:[7.8,1,.35,0xe3cfc0],more:{2:'amber/pair/3.8',3:'amber/pair/3.8'}});strip(k,1,2,7.6,0,15.8,'peach/slit/3.8',.3);gate(k,0,-8,'공과대학 5호관',0xe3cfc0,8.4,4);back(k,2,4);k.door(4,0,0,{w:3,canopy:1.8,main:false})}
// 12 공과대학 6호관: 짙은 벽돌 4층, 북동쪽 모서리에 흰 기단의 주황 벽돌탑
designs[12]=k=>{
 std(k,15.6,'umber',{face:'ribbon',end:'pair',cope:0xcbb9ad,band:0xb9a497});const t=k.rect(6,-E(k,6)-.4,-E(k,6)+7,1,-7);k.mass(t,0,22,{all:[[7.4,'paint/blank'],[22,'amber/blank']]},{cope:0xdcd4ca});strip(k,1,-3,3,8,21,'smoke/cwband/3.6',.1,t)
 k.sign(6,3,.12,14,'2-6',1.5);gate(k,7,4,'공과대학 6호관',0xc3b2a6,9,4.4);k.door(5,8,0,{w:3.2,canopy:2,main:false});back(k,2,-6);back(k,0,8)
}
// 13 공과대학 7호관: 분홍빛 갈색 벽돌 6층, 꺾인 모서리마다 둥근 유리 계단탑
designs[13]=k=>{std(k,23,'terra',{face:'ribbon',step:3.8,short:14,end:'blank',cope:0xb58a78,band:0xc79a87});for(const [j,s] of [[7,E(k,7)],[7,-E(k,7)]])k.drum(k.edge(7).at(s,-1.2),3.4,3.4,0,23.6,'azure/cwband/3.8',{sides:28,cope:0xc9a596});k.mass(k.rect(12,-9,9,-3,-10),23,26.4,'terra/blank',{cope:0xb58a78});gate(k,12,0,'공과대학 7호관',0xcdb3a6,12,5);k.door(7,-6,0,{w:4,canopy:2.4,main:false});back(k,1,4);k.sign(10,0,.12,21,'2-7',1.8)}
// 14 공과대학 8호관: 적갈색 벽돌 5층, 두 짝 창
designs[14]=k=>{std(k,18.8,'umber',{face:'pair',step:3.7,cope:0x9f7a6c,more:{5:'umber/pair/3.7'}});for(const j of [8,12]){const W=E(k,j);bands(k,j,-W,W,3.6,4,3.7,.18,0xc2a497,.3);pipes(k,j,[-W*.6,-W*.2,W*.25,W*.65],18.6,0x7f5a4f)}strip(k,8,8,13.5,.3,17,'smoke/cwband/3.7',.12);gate(k,12,-6,'공과대학 8호관',0xc9b0a4,9,4.4);k.door(8,10.7,.12,{w:4,canopy:2.4});back(k,0,6)}
// 15 공과대학 9호관: 어두운 유리 고층과 흰 석재 틀
designs[15]=k=>{const W=E(k,3);k.mass(k.p,0,8,{all:'silver/wide/4'},{cope:0xd5d7d6});const b=k.rect(3,-W+1.5,W-9,-1,-24);k.mass(b,8,33,{all:'teal/cw/3.8',1:'silver/slit/3.8'},{cope:0xd5d7d6});for(let j=0;j<4;j++)for(const s of [-E(k,j,b)+.4,E(k,j,b)-.4])k.box(j,s,.25,8,.8,25.4,.6,0xd5d7d6,cube,b);k.mass(k.rect(3,W-9,W-1,-1,-16),8,28,{all:'silver/pair/3.8'},{cope:0xd5d7d6});k.sign(0,0,.35,31,'공과대학',2,'#e9ecea',b);gate(k,3,-4,'공과대학 9호관',0xd5d7d6,10,4.6);back(k,1,6);k.door(0,4,0,{w:3.4,canopy:2,main:false})}
designs[16]=k=>{std(k,7.6,'cocoa',{face:'ribbon',short:9,cope:0x7a645a});k.mass(k.rect(10,6,14,.4,-10),0,11,{all:'cocoa/blank'},{cope:0x7a645a});k.box(8,0,1.4,3.4,7,.9,2.8,0xdedcd5);k.door(8,0,0,{w:3.6,canopy:0,known:true,path:5});for(const s of [-8,0])k.door(10,s,0,{w:4,h:3.4,canopy:0,main:false});back(k,5,6)}
// 17 공동실험실습관: 황갈색 벽돌에 회색 돌띠 5층, 서쪽 모서리는 녹색 유리
designs[17]=k=>{
 k.mass(k.p,0,19.6,{all:'amber/pair/3.8',2:'amber/wide/3.8'},{cope:0x8e8c85});for(const j of [0,1,2,3]){const W=E(k,j);bands(k,j,-W,W,.9,8,1.4,.06,0x8e8c85,.35)}strip(k,1,-E(k,1),-E(k,1)+4.6,0,19,'green/cw/3.8',.2);k.box(1,0,.3,18.4,E(k,1)*2+.6,1.8,.7,0x8e8c85);k.sign(1,-3,.7,19.3,'공동실험실습관',1.5,'#eef0ea')
 for(let f=0;f<3;f++)for(let i=0;i<4;i++)k.frame(2,-12+i*6.2,-7+i*6.2,8+f*3.8,3,.4,1.2,.6,0xb5b3ab);k.box(1,3,2.6,3.3,11,1,5.2,WHITE);k.columns(1,[-1.6,7.6],4.6,0,3.3,.5,0x9b8a6d,false);k.door(1,3,0,{w:5,h:3,canopy:0,known:true,path:8});back(k,2,8)
}
// 18 구정문: 화강석 문기둥 여섯
designs[18]=k=>{k.open(k.p);for(const [s,h] of [[-7,2.6],[-5.2,4.4],[-1.8,5.6],[1.8,5.6],[5.2,4.4],[7,2.6]]){k.box(1,s,-1.4,0,1.1,h,1.1,0xa9a8a2);k.box(1,s,-1.4,h,1.3,.25,1.3,0xbdbbb4);for(let y=.8;y<h;y+=.8)k.box(1,s,-1.4,y,1.12,.04,1.12,0x86857f)}k.sign(1,-1.8,-.8,3.6,'전북대학교',1,'#2d3133');k.enter(1,0,0,{path:0,known:true});k.mass(k.rect(1,6.2,7.4,-.6,-2.2),0,2.4,'granite/blank',{cope:GRAN})}
// 19 글로벌인재관: 언덕 위 4층. 크림색 틀에 분홍 세로 살창, 넓은 처마
designs[19]=k=>{std(k,15.8,'cream',{face:'bays',short:8,step:3.8,cope:0xe5dcc4,eave:1.5});for(const j of [0,1,4,7]){const W=E(k,j),n=Math.round(W*2/1.5);for(let i=0;i<=n;i++)k.box(j,-W+W*2*i/n,.35,3.8,.22,11.6,.5,i%4?0xc98d80:0xe5dcc4);bands(k,j,-W,W,3.8,15,3.8,.5,0xc98d80,.9)}gate(k,3,0,'글로벌인재관',0xe5dcc4,10,4.6);back(k,7,-6);back(k,0,8)}
// 20 농생대 1호관: 흰 분홍 4층
designs[20]=k=>{std(k,15,'peach',{face:'ribbon',step:3.7,cope:0xe9ddcf,band:0xeadfd3,pier:[6.4,.4,.35,0xeadfd3]});k.box(0,8,.6,0,9,15.6,1,0xe2cfa6);strip(k,0,5,11,4,14.6,'smoke/cwband/3.7',1.2);gate(k,0,8,'농업생명과학대학 1호관',0xe9ddcf,10,5.4);k.door(0,-28,0,{w:3.2,canopy:2,main:false});back(k,2,-10);back(k,2,20)}
// 21 농생대 2호관: 흰 벽기둥 사이 붉은 벽돌, 나팔처럼 벌어진 처마
designs[21]=k=>{std(k,15.4,'amber',{face:'wide',step:3.8,cope:0xe6dfd1,eave:1.6,pier:[5.2,.7,.8,0xe6dfd1],band:0xd8cfc0});for(const j of [2,4])loggia(k,j,3,3.6,15,3.8,1.5,0xe6dfd1);k.box(3,-4,3,3.4,16,1.2,6,0x7d5c46);k.columns(3,[-11,-6.5,-1.5,3],5.2,0,3.4,.6,0x7d5c46,false);k.door(3,-4,0,{w:6,h:3,canopy:0,known:true,path:8});k.door(3,28,0,{w:3.2,canopy:2,main:false});back(k,1,0);back(k,5,0)}
// 22 농생대 3호관: 주황 벽돌 5층, 1층은 아치창, 가운데 흰 캐노피
designs[22]=k=>{std(k,19.4,'amber',{face:'wide',step:3.8,end:'sparse',cope:0xb0714f,pier:[8.1,.7,.3,0xb0714f]});const W=E(k,0);for(const [a,b] of [[-W+1,-7],[7,W-1]])k.arcade(0,a,b,6,3.6,.45,.3,0xb0714f,{pier:.8,flat:.6,head:.4});k.box(0,0,3.4,3.6,14,1.3,6.8,WHITE);k.columns(0,[-6.2,6.2],6,0,3.6,.7,WHITE,false);k.door(0,0,0,{w:8,h:3.1,canopy:0,known:true,path:12});k.sign(0,0,6.85,4.3,'농업생명과학대학 3호관',.9,'#4f5558');k.mass(k.rect(0,-7,7,-4,-12),19.4,22,'amber/blank',{cope:0xb0714f});for(const s of [-W+2,W-2])k.box(0,s,.7,0,1.6,3.4,1.4,0xd7d3c8);back(k,2,-18);back(k,2,18)}
designs[23]=k=>{std(k,15.6,'brick',{end:'blank',cope:0x9a7468,band:0xb99385});gate(k,1,-8,'농업생명과학대학 4호관',0xcdb7ab,9.4,4.6);k.mass(k.rect(2,-6,6,.6,-7),0,18.6,'brick/blank',{cope:0x9a7468});back(k,3,14);k.sign(2,0,.75,16,'3-4',1.8)}
designs[24]=k=>{k.mass(k.p,0,4,{all:'gray/pair/4',3:'gray/wide/4'},{cope:0xb9bcbb});k.mass(k.rect(3,-20,-6,-1,-10),4,7.4,{all:'brick/sparse/3.4'},{cope:0x9a7468});k.door(3,2,0,{w:2.8,canopy:1.4,known:true,path:4});back(k,1,-12)}
// 25 농생대 본부: 붉은 벽돌 5층, 동쪽 끝 크림색 발코니 계단실과 경사로
designs[25]=k=>{std(k,19.4,'amber',{face:'pair',step:3.8,end:'blank',cope:0xa8674b});for(const j of [0,2])pipes(k,j,[-40,-24,-8,8,24,40],19.2,0x8f5a44);loggia(k,1,5.4,4.4,19.4,3.8,2.2,0xe5dac0);strip(k,1,-7.4,-2,0,19.8,'dark/slit/3.8',.4);gate(k,0,-4,'농업생명과학대학',0xd8c3b2,11,5);k.door(0,38,0,{w:3.6,canopy:2.2});k.ramp(0,26,36,2,.9,1.7);k.box(1,5.4,3.4,0,6,.9,3.4,0xc9c5bb);back(k,2,-14);back(k,2,22);k.sign(1,-4.6,.65,17.6,'3-5',1.6)}
// 26 온실: 팔각 유리온실과 이어진 낮은 관리동
designs[26]=k=>{const c=[-329.5,-141.5];k.drum(c,6.6,6.6,0,5.2,'clear/cw/1.3',{sides:8,turn:Math.PI/8,cope:0xd5dad8});const o=Array.from({length:8},(_,i)=>[c[0]+Math.cos(i*Math.PI/4+Math.PI/8)*6.6,c[1]+Math.sin(i*Math.PI/4+Math.PI/8)*6.6]);k.hip(o,5.2,4.6,0xbcd3d4,.16,.2);for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;beam([c[0]+Math.cos(a)*6.7,k.y0+5.2,c[1]+Math.sin(a)*6.7],[c[0]+Math.cos(a)*1.1,k.y0+9.9,c[1]+Math.sin(a)*1.1],.12,0xe6ebe9)}k.mass(k.pick(5,6,7,8,9,10),0,3.6,{all:'clear/cw/1.8'},{cope:0xd5dad8,roof:0xb9c9c6});k.door(9,0,0,{w:2.4,canopy:1.2,known:true,path:5});k.door(0,0,0,{w:2,h:2.2,canopy:0,path:3})}
const glasshouse=(k,j=1,wall=2.6,rise=1.7,n=1)=>{k.mass(k.p,0,wall,{all:'clear/cw/1.3'},{cope:0xd5dad8,roof:0xb9c9c6});const W=E(k,j),D2=E(k,(j+1)%4)*2;for(let i=0;i<n;i++)k.gable(k.rect(j,-W,W,-D2*i/n,-D2*(i+1)/n),0,wall,rise,0xc6d8d8,.1);k.door((j+1)%4,0,0,{w:1.8,h:2.1,canopy:0,path:2})}
designs[27]=k=>glasshouse(k,1,3.6,2,4)
// 28 느티나무 카페: ㄱ자 한옥
designs[28]=k=>{const a=k.rect(5,-8.4,8.4,-.8,-7.4);hanokBody(k,a,3.9,{rh:2.7,roof:{over:1.7}});const b=k.rect(0,-4,4.4,-.8,-6.6);hanokBody(k,b,3.6,{rh:2.3,roof:{over:1.5}});k.deck(k.rect(0,-4.6,5,1.6,-.6),.55,0x9a7352);k.door(0,0,-.75,{w:2.4,h:2.3,canopy:0,known:true,path:4});k.sign(0,0,-.6,3.3,'느티나무 카페',.55,'#f0e6cf')}
// 29 대운동장 본부석: 남쪽 운동장을 보는 콘크리트 계단식 관람석, 가운데 흰 지붕
designs[29]=k=>{const W=E(k,1),n=9;for(let i=0;i<n;i++)k.mass(k.rect(1,-W,W,-i*1.25,-18.2),i?.5*i:0,.5*(i+1),'conc/blank',{cope:null,roof:i%2?0xc9c6bd:0xbdbab1});k.mass(k.rect(1,-9,9,-10,-17.6),4.5,8,{all:'paint/ribbon/3.5'},{cope:WHITE});k.columns(1,[-14,-5,5,14],-6.5,2.4,8.4,.4,0xe0e2e0);k.box(1,0,-9,10.6,34,.35,13,0xe6e7e4);k.box(1,0,-2.6,10.2,34,1,.3,0xe6e7e4);k.sign(1,0,-2.4,10.7,'전북대학교 대운동장',1,'#24476f');for(const s of [-26,26]){k.stairs(3,s-4,s+4,.1,26,0xbdbab1,.32);k.box(3,s-4.1,4,0,.1,5.4,8,0x8f989b);k.box(3,s+4.1,4,0,.1,5.4,8,0x8f989b)}k.door(3,0,0,{w:4,canopy:2.4,known:true,path:5})}
// 30 대학본부: 세로 홈창이 난 흰 석재 탑과 낮은 날개, 푸른 유리 상자가 얹힌 차 통로
designs[30]=k=>{
 const W=E(k,3),t=k.rect(3,W-31,W,0,-20.6),H=39;k.mass(k.p,0,11.4,{all:'silver/sparse/3.8',2:'silver/sparse/3.8',1:'silver/wide/3.8',5:'silver/wide/3.8'},{cope:0xd6d8d8});k.mass(t,11.4,H,{all:'silver/slit/3.8',0:'silver/slit/3.8',1:'silver/slit/3.8',3:'silver/blank'},{cope:0xd6d8d8})
 for(const j of [0,2]){const w=E(k,j,t);for(let i=0;i<=11;i++)k.box(j,-w+w*2*i/11,.25,4.4,.7,H-5.4,.6,0xd9dbda,cube,t)}k.box(3,W-31.8,.4,2,2.2,H-6,.9,0x3f78a6,glassBox);strip(k,3,W-31,W,.2,4.2,'smoke/shop/4.2',.15);for(let i=0;i<4;i++)k.box(3,W-31.8,.86,6+i*7.4,2.3,.3,.1,0xd6d8d8)
 strip(k,3,-W+24,-W+44,5.6,11,'sky/cw/2.7',.5);k.box(3,-W+34,.06,0,18,5,.2,0x2f3538);k.columns(3,[-W+26,-W+34,-W+42],.4,0,5.4,.6,0xc9cbca);for(let i=0;i<7;i++)k.box(3,-W+27+i*2.3,-3-i%2,14.6,2.1,.1,5,0x2f3f50);for(const s of [-W+26,-W+42])k.box(3,s,-3,11.4,.2,3.2,.2,0x8f989b)
 k.box(3,W-14,2.2,4.2,15,.6,4.6,0x4a5a63);k.door(3,W-14,.15,{w:6,h:3.2,canopy:0,known:true,path:8});k.sign(0,3,.6,H-2.2,'1-1 대학본부',2.4,'#a34b3a',t);k.sign(3,W-15,.6,H-2.2,'전북대학교',2.4,'#24476f');k.box(4,5,.2,18,6,16,.1,0x24569c);k.sign(4,5,.3,27,'JBNU',2.6,'#fff')
 k.door(1,0,0,{w:5,canopy:3,known:true});k.door(2,-10,0,{w:3.4,canopy:2,main:false});k.door(4,0,0,{w:3.4,canopy:2,main:false});for(let i=0;i<4;i++)k.box(1,-14+i*8,5,5,5,3,.1,0x7d8c94,glassBox)
}
// 31 대학본부 별관: 크림색 미장 5층, 맨 위층은 살창 난간
designs[31]=k=>{k.mass(k.p,0,18.6,{all:'cream/pair/3.6',3:'cream/wide/3.6'},{cope:0xe2dac6});for(const j of [0,1,2,3]){const W=E(k,j);k.box(j,0,.35,16.6,W*2+.8,2,.7,0xe2dac6);for(let i=0;i<W*2/1.1-2;i++)k.box(j,-W+1.4+i*1.1,.72,16.9,.6,1.2,.06,0x55524c)}k.box(3,-2,.5,7.2,8,3.4,.9,0xe8e2d2);gate(k,3,2,'대학본부 별관',0xe2dac6,7.4,3.6);back(k,0,-8)}
// 32·33 대형풍동센터: 은회색 금속판 상자, 노란 크레인
designs[32]=k=>{k.mass(k.p,0,14.6,{all:'silver/blank',2:[[7,'silver/blank'],[14.6,'silver/blank']]},{cope:0x55708c});for(const j of [0,1,2,3]){const W=E(k,j);bands(k,j,-W,W,1.8,14,1.8,.03,0x8f989d,.05)}strip(k,2,-10,1,8.2,11.6,'smoke/cw/1.7',.1);for(const s of [-9.5,-1.5])k.box(2,s,.08,5.4,1.6,1,.1,0x7e888d);k.door(1,16,0,{w:5,h:5,canopy:0,known:true,path:5});k.door(2,9,0,{w:1.8,canopy:1,main:false});k.sign(1,-8,.12,12.4,'대형풍동실험센터',2,'#24569c')}
designs[33]=k=>{
const W=E(k,1),C=0x305585
 k.mass(k.p,0,8.4,{all:'silver/blank',1:'smoke/cw/4.2',2:'metal/blank'},{cope:0x44739a})
 for(const j of [0,2]){
 const L=E(k,j)
 strip(k,j,-L,L,5.4,7.89,'azure/cw/2.5',.12)
 for(const y of [1.12,1.63,3.91,4.4])k.box(j,0,.13,y,L*2,.48,.19,C)
 k.fins(j,-L,L,10,0,8.36,.16,.43,.18,0xb1babf)
 }
 k.box(1,0,.42,7.2,W*2,1.36,1.12,0xb8bfc4)
 for(let x=-W+.6;x<W;x+=2.2)k.box(1,x,.24,.2,.08,7.11,.46,0xc6cbcc)
 k.box(1,0,1.9,3.45,11.7,1.48,4.3,C)
 k.sign(1,0,4.08,4.44,'대형풍동실험센터',.74,'#f7f3e8',k.p,8.42)
 k.sign(1,0,4.08,3.85,'Wind Tunnel Center',.37,'#e1e9f2',k.p,5.54)
 k.door(1,0,.52,{w:5.35,h:3.1,trim:0xb5b8bc,canopy:0,known:true,path:5})
}
// 34 동아리전용관: 노란 벽돌 3층, 창마다 흰 인방과 물받이, 자전거 보관대
designs[34]=k=>{k.mass(k.p,0,12,{all:'amber/pair/3.8',0:'amber/sparse/3.8',5:'amber/sparse/3.8',2:'amber/sparse/3.8'},{cope:0xa97e4c});for(const j of [4,6]){const W=E(k,j);pipes(k,j,Array.from({length:6},(_,i)=>-W+2+(W*2-4)*i/5),11.8,0x6b4c38);bands(k,j,-W+1,W-1,3.45,11.8,3.8,.1,0xd8cdb6,.16)}k.box(5,3,.3,7.6,8,3,.5,0xa97e4c);gate(k,4,-8,'동아리전용관',0xd8cdb6,8.4,4);k.box(4,6,3.6,2.3,11,.12,2.4,0x55756a);k.columns(4,[1,6,11],3.6,0,2.3,.12,0x5e666a);back(k,6,6)}
designs[35]=k=>{k.mass(k.p,0,12.4,{all:'silver/ribbon/4',12:'sky/cwband/4',6:'silver/wide/4'},{cope:0xd0d3d3});gate(k,6,4,'로스알라모스연구소',0xc4c8c9,8.4,4);back(k,7)}
// 36 목재가공지원센터: 청록 띠를 두른 회색 공장, 앞쪽은 주황 벽 차고
designs[36]=k=>{const P=k.pick(0,1,2,3,4,5);k.mass(P,0,8,{all:[[5.4,'paint/sparse/5.4'],[7,'aqua/blank'],[8,'paint/blank']]},{cope:0x6fa7a4});k.mass(k.rect(3,-7,7,.3,-16),0,5,{all:'peach/blank'},{cope:0x7d9a45});k.box(3,0,.5,4.2,14.6,1.2,1,0x7d9a45);for(const s of [-3.6,3.6])k.box(3,s,.35,0,5,3.6,.1,0xb97a4c);k.door(1,4,0,{w:4,h:3.4,canopy:1.6,known:true,path:5});back(k,2,4)}
designs[37]=k=>{k.mass(k.p,0,7.6,{all:'silver/sparse/3.8'},{cope:0x7a8d9b});k.door(2,-8,0,{w:3.6,h:3.2,canopy:1.4,known:true,path:4});k.sign(2,6,.1,6.4,'무진동실험실',.8,'#3b4347')}
designs[38]=k=>{k.mass(k.p,0,2.8,{all:'conc/blank',3:'conc/sparse/2.8'},{cope:0xa9a79f,roof:0x7f8a62});k.door(3,8,0,{w:2.4,h:2.2,canopy:1.2,known:true,path:3});k.sign(3,2,.08,2.1,'민방위 대피소',.6,'#2f4f3b')}
// 39 박물관: 창 없는 화강석 큰 벽에 옥빛 유리 띠, 북쪽 끝에 비스듬한 홈창
designs[39]=k=>{
 k.mass(k.p,0,17.4,{all:'granite/blank',6:'granite/sparse/4.2',8:'granite/sparse/4.2',4:'granite/slit/4.2'},{cope:0xd5d2c8});const W=E(k,0);strip(k,0,-W+12,W-8,6.6,9.6,'aquaw/cw/3',.12);strip(k,0,W-8,W-5.4,0,9.6,'aquaw/cw/3',.12);const t=k.rect(0,-W-.3,-W+10,.7,-10);k.mass(t,0,18.8,'granite/blank',{cope:0xd5d2c8});for(let i=0;i<4;i++)k.box(0,-W+7,.75,3+i*3.8,4.4,.6,.12,0x4b5458)
 k.sign(0,2,.12,15.2,'전북대학교박물관',2.2,'#a5662f');gate(k,1,4,'박물관',0xd5d2c8,9,5);k.door(0,W-6.7,.12,{w:2.6,canopy:2,main:false});k.door(6,10,0,{w:3.6,canopy:2.2});back(k,9,10);k.mass(k.rect(0,-10,10,3.6,.4),0,1,'granite/blank',{cope:0xd5d2c8})
}
designs[40]=k=>{k.mass(k.p,0,9.4,{all:'silver/wide/4.6',0:'silver/sparse/4.6',2:'silver/blank'},{cope:0x7d8b94});k.box(3,0,-6,9.4,16,2.4,6,0x9aa4a8);gate(k,3,6,'반도체공정연구센터',0xc4c8c9,8,3.6);back(k,1,-8)}
// 41 반도체물성연구소·162: 붉은 벽돌 4층과 회색 콘크리트 세로 띠, 검은 현관 캐노피
designs[41]=k=>{k.mass(k.p,0,15.6,{all:'brick/pair/3.8',7:'brick/sparse/3.8',5:'brick/sparse/3.8'},{cope:0x9a7468});const W=E(k,6);for(const s of [-W+9,-6,W-12])strip(k,6,s-1.8,s+1.8,0,16.4,'conc/slit/3.8',.35);strip(k,6,-1.6,2.6,0,15.4,'smoke/cwband/3.8',.15);k.box(6,8,2.4,3.2,12,1.9,4.8,0x34393c);k.columns(6,[2.6,13.4],4.2,0,3.2,.5,0x8e5a4b,false);k.door(6,8,0,{w:4.4,h:3,canopy:0,known:true,path:6,steps:3});k.sign(6,8,4.85,4.1,'반도체물성연구소',.8,'#e4e6e4');back(k,4,6);k.door(0,0,0,{w:3,canopy:1.8,main:false})}
designs[162]=pent(18.4,'brick/blank')
// 42 법학도서관·133 한승헌도서관·43 법학전문대학원·174 가운데 마당
designs[42]=k=>{std(k,18.6,'gray',{face:'pair',step:3.7,cope:0xc9cbca});strip(k,0,-8,8,4,17.6,'smoke/cwband/3.6',.3);gate(k,1,0,'법학도서관',0xc9cbca,8,4);back(k,2,6)}
designs[43]=k=>{k.mass(k.p,0,12.4,{all:[[4,'silver/sparse/4'],[5.6,'redpanel/blank'],[12.4,'silver/sparse/3.4']],0:[[4,'silver/wide/4'],[5.6,'redpanel/blank'],[12.4,'silver/wide/3.4']]},{cope:0xd6d8d8});for(let i=0;i<14;i++)k.box(2,-25+i*3.8,.05,4.1+(i%3)*.4,1.9,.7,.06,[0xb0603f,0x9c4d3a,0xc27a50][i%3]);strip(k,2,14,20,5.6,12.6,'terra/sparse/3.4',.3);gate(k,0,-6,'법학전문대학원',0xc9cbca,10,4.6);k.door(2,-6,0,{w:3.6,canopy:2.2});back(k,2,17)}
designs[133]=k=>{
 // 2026년 2월 남쪽. 석재 하부와 중앙 통로, 목조 상층의 격자창, 회랑과 팔작지붕
 const L=E(k,0),timber=0x986435,teak=0xb98550
 const base=k.notch(0,-2.34,2.34,7.2,k.pull(0,1.8))
 k.mass(base,0,4.5,{all:[[1.28,'granite/blank'],[3.38,'terra/sparse/3.1'],[4.5,'dark/blank']],2:'dark/blank',1:'gray/blank',3:'gray/blank'},{cope:null})
 k.open(k.rect(0,-L,L,.3,-1.79),k.rect(0,-2.3,2.3,.2,-8.87))
 k.mass(k.p,4.5,5.01,'ltile/blank',{cope:null,soffit:0x9a9c95})
 k.mass(k.pull(0,1.32),5,8.86,{all:'cream/wide/3.8',0:'smoke/cw/3.8'},{cope:null})
 k.hanok(k.p,8.95,3.68,{over:1.67,lift:.82,gable:.48,color:'#465054'})
 for(let i=0;i<10;i++){
  const x=(i-4.5)*4.46
  k.box(0,x,-.51,0,.89,2.34,.89,0xc9c6ba,cube,k.p,true)
  k.box(0,x,-.51,2.34,.48,2.23,.48,timber,pole)
 }
 for(let i=0;i<22;i++){
  const x=(i-10.5)*2
  k.box(0,x-1,-1.16,5,.22,3.91,.23,timber)
  k.frame(0,x-.91,x+.91,5.3,2.69,.118,.19,-1.11,teak)
  k.fins(0,x-.68,x+.68,6,5.34,2.62,.043,.087,-1.07,teak)
  for(const y of [5.89,6.34,7.52])k.box(0,x,-1.07,y,1.71,.053,.09,teak)
  k.box(0,x,-1.2,8.02,1.98,.41,.28,0xd6ad78)
  k.box(0,x,-.18,8.48,.36,.31,2.56,0x71422b)
 }
 for(let i=0;i<114;i++)k.box(0,-L+.3+i*(2*L-.6)/113,.06,8.75,.145,.144,2.79,0x78492e)
 k.fins(0,-L+.25,L-.25,99,5,.98,.093,.122,-.1,timber)
 for(const y of [5.23,5.61,5.97])k.box(0,0,-.09,y,2*L,.086,.132,teak)
 k.box(0,0,-.78,7.23,3.88,.89,.27,0x281f19)
 k.sign(0,0,-.61,7.66,'한승헌도서관',.73,'#fff4db',k.p,3.55)
 k.stairs(0,-2.25,2.25,-8.95,11,0xaba498,.41)
 k.door(0,0,-8.93,{w:3.4,h:2.63,y:1.65,canopy:0,known:true,path:4.6})
 back(k,2,-8)
}
designs[174]=k=>{const court=k.pull(2,12);k.mass(court,0,.1,'granite/blank',{cope:null,roof:0xb9b5aa});platforms.push((x,z)=>inside(court,x,z)?k.y0+.1:undefined);k.open(k.p);const [x,z]=k.mid;land.extra.push(()=>island(x+4,z-1,3.6));k.enter(2,20,0,{path:0,known:true})}
designs[44]=k=>{k.mass(k.p,0,5,{all:'conc/sparse/5'},{cope:0xa9a79f});for(let i=0;i<9;i++){k.box(2,-16+i*4,8.4,1,3.8,3.2,.12,0xb9b28c);k.box(2,-18+i*4,8.4,0,.2,4.4,.24,0x6f7779)}k.box(2,0,8.4,0,37,1,.5,0xa9a79f);k.door(1,0,0,{w:2.6,canopy:1,known:true,path:4})}
// 45 사범대학 과학관: 흰 벽에 연두색 면, 동쪽 위층은 앞으로 튀어나온 연두 상자
designs[45]=k=>{const W=E(k,9);k.mass(k.p,0,15,{all:'cream/wide/3.7',9:'cream/ribbon/3.7'},{cope:0xb9c08d});for(const j of [9,3,8,12])piers(k,j,6.2,.45,.35,14.8,0xe9e6d6);bands(k,9,-W,W,3.7,8,3.7,.1,0xb4bd84,1.1);k.box(9,-W+5,1,10.4,10,4.8,2.4,0xb4bd84);k.box(9,W-.4,.5,0,1.2,15.4,1.4,0xb4bd84);k.box(9,0,.35,14.2,W*2,1,.8,0xe9e6d6);gate(k,6,0,'사범대학 과학관',0xe9e6d6,8,4);k.door(9,-4,0,{w:3.4,canopy:2});back(k,12,0);k.sign(9,W-5,.4,12.4,'6-3',1.4,'#5d6637')}
// 46 사범대학 교육연구동: 베이지 석재 5층, 짙은 창과 검은 지붕틀
designs[46]=k=>{std(k,19.2,'travertine',{face:'pair',step:3.8,end:'slit',cope:0x5b6266});for(const j of [0,1,2,3])k.box(j,0,.5,19.2,E(k,j)*2+1.6,.5,1.4,0x5b6266);strip(k,3,-10,-4,.3,20.4,'smoke/cw/3.8',.5);strip(k,3,10,24,3.8,19,'smoke/cwband/3.8',.2);gate(k,1,-6,'사범대학 교육연구동',0xc9c0ae,10,4.6);k.door(3,-7,.5,{w:4,canopy:2.4});back(k,3,20);k.sign(0,0,.15,17,'6-2',1.8,'#5b5346')}
// 47 사범대학 본관: 언덕길 위 흰 4층, 가는 벽기둥과 북쪽 붉은 벽돌 계단
designs[47]=k=>{std(k,15.6,'white',{step:3.8,face:'wide',end:'sparse',cope:WHITE,pier:[5.2,.4,.4,WHITE],band:0xdcdbd5});k.box(11,-3,.9,4,8,11,1.8,0xd5d6d3);strip(k,11,-6.4,.4,4.2,14.6,'dark/cwband/3.6',1.85);gate(k,0,0,'사범대학',WHITE,10,4.6);k.door(11,4,0,{w:3.2,canopy:2});back(k,4,4);back(k,8,-4)}
// 48 예체능관: Y자 3층. 회색 금속판, 가운데 유리 현관
designs[48]=k=>{k.mass(k.p,0,12,{all:'silver/sparse/3.9',1:[[4,'silver/low/4'],[12,'silver/wide/3.9']],2:[[4,'metal/sparse/4'],[12,'metal/wide/3.9']]},{cope:0xb5babc});const W=E(k,1);strip(k,1,W-4,W,.2,12.4,'smoke/cw/3.9',.3);bands(k,1,-W,W-4,4,12,3.9,.1,0xc9cdcd,.4);k.sign(1,W-7,.15,10.6,'6-4',1.5,'#3b4347');k.door(1,W-2,.3,{w:3.6,h:3,canopy:3,known:true,path:6});back(k,5,4);k.door(8,0,0,{w:3.4,canopy:2,main:false});back(k,9,-4)}
// 49 사회과학대학: 황갈색 벽돌 5층과 흰 세로 벽, 앞마당 소나무 회차로
designs[49]=k=>{std(k,19.4,'amber',{face:'wide',end:'blank',step:3.8,cope:0xa9794c,band:0xd9ceb8});for(const s of [-1,1])strip(k,1,s*20-2.6,s*20+2.6,0,19.8,'white/pair/3.8',.3);strip(k,1,-7,7,3.8,19.8,'amber/pair/3.8',.6);k.sign(1,0,.75,17.4,'사회과학대학',1.9,'#6d4a2c');gate(k,1,0,'사회과학대학',0xd9ceb8,14,5.6);k.door(1,32,0,{w:3.2,canopy:2,main:false});k.door(1,-32,0,{w:3.2,canopy:2,main:false});back(k,3,-16);back(k,3,16);k.sign(2,0,.12,17,'5-1',1.8)}
// 50 산학융합플라자: 흰 띠와 푸른 유리 9층, 모서리가 둥글다. 1층은 유리 상가
designs[50]=k=>{
 k.mass(k.p,0,8.4,{all:'skyw/cwband/4.2',3:'skyw/cwband/4.2'},{cope:0xeceeee});const c=k.mid,r=k.edge(4).r,rx=22,rz=14,q=Array.from({length:44},(_,i)=>{const a=i/44*Math.PI*2,f=v=>Math.sign(v)*Math.pow(Math.abs(v),.45),u=f(Math.cos(a))*rx,v=f(Math.sin(a))*rz;return [c[0]+4+u*Math.cos(r)+v*Math.sin(r),c[1]-u*Math.sin(r)+v*Math.cos(r)]})
 k.mass(q,8.4,38,'skyw/cw/3.9',{cope:0xeceeee,round:true});const s0=new T.MeshStandardMaterial({color:0xe9ebea,roughness:.6});for(let i=0;i<=7;i++){const s=new T.Shape(shrink(q,1.05).map(v=>new T.Vector2(v[0],-v[1]))),m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:i===7?2:1.5,bevelEnabled:false}).rotateX(-Math.PI/2),s0);m.position.y=k.y0+8+i*3.9+(i===7?1.6:0);m.castShadow=true;m.userData.idx=k.id;model.add(m);pickables.push(m)}
 for(const j of [0,1,2,3,4]){const W=E(k,j);bands(k,j,-W-.6,W+.6,3.9,9,4.2,.8,0xeceeee,1.2)}k.door(2,0,0,{w:5,h:3,canopy:3,known:true,path:7});k.door(4,6,0,{w:4,canopy:2.4});back(k,1,8)
}
// 51 삼성문화회관: 붉은 벽돌 공연장. 크게 벌어진 크림색 처마와 검은 타원 지붕, 남쪽 큰 계단
designs[51]=k=>{
 k.mass(k.p,0,12.6,{all:'amber/blank',2:'amber/slit/6',1:[[9,'smoke/cw/4.5'],[12.6,'amber/blank']],0:'amber/slit/6'},{cope:null,eave:2.2,eaveColor:0xdcc4b0,thick:1.5});const c=k.mid,r=k.edge(0).r;k.drum([c[0]+1,c[1]-3],25,20,14,20,'amber/blank',{sides:48,turn:-r,cope:null});k.drum([c[0]+1,c[1]-3],29,23.4,19.4,21.4,'dark/blank',{sides:48,turn:-r,cope:null,roof:0x2f3436})
 {const g=new T.SphereGeometry(1,48,14,0,Math.PI*2,0,Math.PI/2);const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0x34393b,roughness:.7}));m.scale.set(28,5,22.6);m.rotation.y=r;m.position.set(c[0]+1,k.y0+21.3,c[1]-3);m.castShadow=true;model.add(m)}
 k.columns(1,[-18,-12,-6,0,6,12,18],1.6,0,12.4,.8,0xd8c8ba);k.stairs(1,-20,20,2.4,9,0xcdc4b6,.42);k.door(1,0,0,{w:9,h:3.4,canopy:0,known:true,path:12});k.sign(1,0,2.3,13.3,'삼성문화회관',1.5,'#4b3b33')
 for(const s of [-16,0,16]){k.box(2,s,1,0,5,9.4,2,0xc08a72);k.box(2,s,1.6,8.2,9,1.5,3,0xd8b9a6)}k.door(2,8,0,{w:4,canopy:2.4});k.door(5,6,0,{w:4,h:3.6,canopy:2,main:false});back(k,3,2)
}
designs[52]=k=>{k.mass(k.p,0,13.4,{all:'terra/blank',0:'terra/slit/6',3:'terra/slit/6'},{cope:0xb5806c});k.mass(k.rect(0,-10,6,-2,-11),13.4,20.6,'terra/blank',{cope:0xb5806c});strip(k,0,8,11,0,11,'smoke/slit/5.5',.2);k.stairs(0,-17,-9,.3,8,0xc99f8d,.36);k.door(0,-13,0,{w:4.4,h:3,canopy:2.6,known:true,path:7});k.sign(1,0,.12,11.6,'건지아트홀',1.3);back(k,2,0)}
// 53 생활과학대학: 노란 벽돌 5층, 모서리 크림색 세로 띠
designs[53]=k=>{std(k,18.8,'amber',{face:'pair',step:3.7,short:12,end:'sparse',cope:0xb98a50,more:{10:'amber/blank',2:'amber/sparse/3.7'}});for(const [j,s] of [[10,-E(k,10)+2],[2,E(k,2)-1.6],[9,E(k,9)-2],[3,-E(k,3)+2]])strip(k,j,s-1.6,s+1.6,0,19,'cream/pair/3.7',.25);for(let y=7.4;y<18;y+=3.7)k.box(2,0,1,y-.3,3.4,1.4,2,0xb98a50);gate(k,3,6,'생활과학대학',0xe2d3b4,10,4.6);k.door(9,-6,0,{w:3.6,canopy:2.2});back(k,10,2)}
// 54 생활관 관리동: 둥근 벽돌 2층 식당, 흰 띠지붕과 정자 쉼터
designs[54]=k=>{k.mass(k.p,0,8,{all:'brick/wide/4',6:[[4.2,'brick/blank'],[8,'brick/ribbon/3.8']],0:'smoke/cwband/4',1:'smoke/cwband/4',9:'smoke/cwband/4',8:'smoke/cwband/4'},{cope:null,eave:1.1,eaveColor:0xe4dfd8,thick:1.4});for(const j of [9,8,1])k.columns(j,[-4,4],.7,0,6.8,.45,0xd8d3cb);k.door(8,0,0,{w:5,h:3,canopy:3,known:true,path:7});k.stairs(1,-4,4,.6,10,0xc9c5bb,.32);k.box(6,2,8,2.6,7,.25,5,0x4b5e55);k.columns(6,[-1,5],6,0,2.6,.3,0x7d4b38,false);k.columns(6,[-1,5],10,0,2.6,.3,0x7d4b38,false);back(k,4,4)}
// 55 대동관: 주황 벽돌 5층, 흰 띠와 유리 계단실
designs[55]=k=>{std(k,17.8,'amber',{face:'dorm',step:3.4,end:'blank',short:15,cope:0xdcd3c7,band:LINT});strip(k,3,-5,5,.2,19,'aqua/cw/3.4',1);strip(k,2,E(k,2)-5,E(k,2)-1,0,20,'white/slit/3.4',.5);for(const j of [2,4])for(let f=0;f<5;f++)for(let i=0;i<6;i++)k.box(j,-E(k,j)+3+i*E(k,j)*.31,.35,.7+f*3.4,.8,.7,.6,0xe6e7e4);k.box(3,0,2.6,2.8,9,.2,3.6,0x4d9a8d);k.door(3,0,1,{w:4,canopy:0,known:true,path:6});back(k,0,8)}
// 56·57 새빛관: 붉은 벽돌 10층, 두 층마다 흰 띠, 끝벽 발코니와 검은 유리
const sae=(k,h,js,es,j,s,name)=>{k.mass(k.p,0,h,{all:'russet/dorm/3.2',...Object.fromEntries(es.map(e=>[e,'russet/blank']))},{cope:0xd9d3c9});k.p.forEach((_,i)=>{const W=E(k,i);if(W>4)bands(k,i,-W,W,3.4,h-2,6.4,.1,0xdcd2c6,.3)});for(const e of es){strip(k,e,-E(k,e),-E(k,e)+2.2,0,h-.6,'dark/cw/3.2',.15);const s1=E(k,e)-3;for(let y=6.6;y<h-1;y+=3.2){k.box(e,s1,.9,y-.2,4,.25,1.8,0xcdc8be);for(const o of [1.75])k.box(e,s1,o,y,4,1,.08,0x3f4446);k.box(e,s1,.06,y,2,2.2,.1,0x4d5559)}}strip(k,j,s-6,s+6,3.6,h-3,'dark/cw/3.2',.2);k.box(j,s,2,3.3,12,.5,4,0xd9d3c9);k.columns(j,[s-5,s+5],3.6,0,3.3,.5,0xd9d3c9);k.door(j,s,.2,{w:5,h:3,canopy:0,known:true,path:7});k.sign(j,s,.3,h-1.6,name,1.9,'#efece4');back(k,js,4)}
designs[56]=k=>sae(k,33,5,[0,3],1,0,'새빛관')
designs[57]=k=>sae(k,33,0,[1,3],2,0,'새빛관')
// 58~62 참빛관: 13층. 흰 저층부 위 주황 벽돌, 끝벽 가운데 홈에 층마다 흰 발코니
const cham=(k,h,j,s,shop)=>{k.mass(k.p,0,h,{all:[[7.2,'silver/pair/3.6'],[h-3,'russet/dorm/3'],[h,'white/dorm/3']]},{cope:0xe3dfd5});k.p.forEach((_,i)=>{const W=E(k,i);if(W<5)return;bands(k,i,-W,W,7.2,8,3,.2,0xe3dfd5,.5);if(W<12){k.box(i,0,.08,7.4,2.6,h-8,.2,0x6d5a50);for(let y=8.4;y<h-2;y+=3){k.box(i,0,.8,y,2.8,1,1.5,0xe3dfd5)}k.box(i,0,.4,h,3.4,2.2,1.2,0xe3dfd5)}else for(const q of [-W*.5,W*.5])strip(k,i,q-1.2,q+1.2,7.2,h+.6,'white/slit/3',.3)});if(shop)strip(k,j,-E(k,j),E(k,j),.1,3.8,'smoke/shop/3.8',.2);k.box(j,s,1.6,3.6,8,.6,3.2,0xe3dfd5);k.door(j,s,.2,{w:4,canopy:0,known:true,path:6})}
designs[58]=k=>{cham(k,41.4,2,-8,true);back(k,5,4)};designs[59]=k=>cham(k,41.4,0,3);designs[60]=k=>cham(k,41.4,2,4);designs[61]=k=>cham(k,41.4,2,4);designs[62]=k=>{cham(k,41.4,0,8,true);back(k,2,-8)}
designs[63]=k=>{k.mass(k.p,0,27,{all:[[4,'granite/pair/4'],[27,'terra/dorm/3.2']],0:[[4,'granite/pair/4'],[27,'terra/slit/3.2']]},{cope:0xe3dfd5});for(const j of [4,5,2]){const W=E(k,j);bands(k,j,-W,W,4,26,6.4,.12,LINT,.3)}strip(k,5,-20,-14,.2,28,'aqua/cw/3.2',.4);gate(k,5,0,'창의관',WHITE,10,4.6);back(k,1,6);back(k,4,-10);
 for(const j of [2,4]){
 const L=E(k,j)
 for(let x=-L+1.7;x<L;x+=3.4)for(let y=5;y<26;y+=3.2)k.box(j,x,.18,y,1.67,.09,.51,0xccafa0)
 }
}
// 64 한빛관: 축대 위 13층. 주황·흰 벽돌 바둑무늬와 초록 유리 모서리
designs[64]=k=>{const h=41;k.mass(k.p,0,h,{all:'orange/dorm/3'},{cope:0xe3dfd5});for(const j of [0,4]){const W=E(k,j),n=Math.floor(W*2/4.2);for(let i=0;i<n;i++)for(let f=0;f<12;f++)if((i+f)%2)k.box(j,-W+3+i*4.2,.03,4.6+f*3,1.3,1.7,.08,0xe6ddcd);bands(k,j,-W,W,4,40,3,.06,0xd9bfa6,.12)}strip(k,0,E(k,0)-5,E(k,0),0,h+1,'green/cw/3',.5);strip(k,1,-E(k,1),-E(k,1)+5,0,h+1,'green/cw/3',.5);strip(k,0,-4,E(k,0)-5,.2,5,'green/cw/2.4',2);k.door(0,6,2,{w:5,h:3,canopy:3,known:true,path:7});back(k,4,-6);k.sign(1,2,.15,h-3,'한빛관',2.4,'#efece4');
 k.fins(0,-3.8,E(k,0)-5,8,.33,4.59,.084,.14,2.12,0x95b6ad)
 k.box(0,1,2.13,2.64,10,.12,.16,0x9eccc3)
}
// 65·66 혜민관: 회색 저층과 꼭대기 사이 주황 벽돌, 가운데 발코니
const hye=(k,name)=>{const h=21.4;k.mass(k.p,0,h,{all:[[3.6,'gray/pair/3.6'],[17.8,'orange/dorm/3.5'],[h,'gray/dorm/3.5']]},{cope:0x5b6266});for(const j of [0,2]){const W=E(k,j);for(const s of [-3])loggia(k,j,s,5.6,h,3.5,1.5,0xd8dad8);strip(k,j,1,3.4,0,h+1.4,'azure/cw/3.5',.4);strip(k,j,-9,-6.4,0,h,'gray/slit/3.5',.25);k.box(j,0,.5,h,W*2+1,.35,1.4,0x5b6266)}k.mass(k.rect(0,-7,2,-3,-10),h,h+3,'gray/blank',{cope:0xb9bcbb});k.box(0,-3,2,3.2,8,.5,4,0xd8dad8);k.door(0,-3,.1,{w:4,canopy:0,known:true,path:6});back(k,2,12);k.sign(0,16,.12,h-1.6,name,1.4,'#3b4347')}
designs[65]=k=>hye(k,'혜민1관');designs[66]=k=>hye(k,'혜민2관')
designs[67]=k=>{k.mass(k.p,0,3.8,{all:'paint/blank',3:'smoke/shop/3.8',4:'smoke/shop/3.8'},{cope:WHITE});k.box(3,0,.2,3,12,.75,.2,0x2f7a4d);k.sign(3,0,.35,3.4,'세븐일레븐',.7,'#fff');k.door(3,2,0,{w:2.4,canopy:0,known:true,path:4})}
designs[68]=k=>{k.mass(k.p,0,7.2,{all:'apricot/pair/3.6',10:'cream/pair/3.6'},{cope:0xd9a04e});for(const [j,c] of [[0,0x8fb56b],[10,0xe0b04a],[7,0x6fa3c4]])k.box(j,0,.2,3.4,E(k,j)*1.8,.5,.4,c);k.door(3,0,0,{w:2.8,canopy:1.8,known:true,path:4});k.sign(0,0,.12,6,'숲속어린이집',.9,'#7a5a2f')}
// 69 심천학당: 한옥
designs[69]=k=>{hanokBody(k,k.rect(0,-8.6,8.6,-1.2,-9.6),4.1,{rh:3.1,roof:{over:1.8}});k.door(0,0,-1.1,{w:2.4,h:2.3,canopy:0,known:true,path:4});k.stairs(0,-2,2,-.6,3,0xbdbab1);k.sign(0,0,-.95,3.6,'심천학당',.6,'#f0e6cf')}
// 70·71 야외음악당: 무대와 부채꼴 계단 객석
designs[70]=k=>{k.mass(k.p,0,1.1,'brick/blank',{cope:null,roof:0xb9a28f});platforms.push((x,z)=>inside(k.p,x,z)?k.y0+1.1:undefined);k.mass(k.rect(2,-13,13,0,-1),1.1,6.4,'terra/blank',{cope:0xb5806c});for(const s of [-10,-3.4,3.4,10])k.box(0,s,-1,1.1,.4,6.6,.4,0xd8d3cb);k.box(0,0,-5.6,7.6,24,.35,11,0xe3e0d8);k.enter(1,0,0,{path:2,known:true})}
designs[71]=k=>{const c=[-505,-192],n=8;for(let i=0;i<n;i++){const f=1-i*.052;const q=k.p.map(([x,z],q)=>{const a=Math.atan2(z-c[1],x-c[0]),d=Math.hypot(x-c[0],z-c[1]);return d>36?[x,z]:[c[0]+Math.cos(a)*(d+i*2.5),c[1]+Math.sin(a)*(d+i*2.5)]});k.mass(q,i?i*.42:0,(i+1)*.42,i===n-1?'terra/blank':'conc/blank',{cope:null,roof:i%2?0xc9c2b6:0xb9b2a6})}k.enter(6,0,0,{path:2,known:true})}
// 72 약학대학: 주황 벽돌 4층. 북서쪽 모서리 큰 창과 세로 홈
designs[72]=k=>{k.mass(k.p,0,16.6,{all:'terra/slit/4',1:[[8,'cocoa/strip/4'],[15.5,'ltile/slit/3.75'],[16.6,'russet/blank']],5:'terra/slit/4'},{cope:0x9c614a});strip(k,2,-9,-2,4.4,14,'smoke/cw/4.6',.1);k.frame(2,-9.4,-1.6,4,10.6,.5,.7,.3,0x9c614a);k.box(2,4.6,.12,5,6,9.4,.2,0x8f4a36);for(let i=0;i<9;i++)k.box(2,2.2+i*.6,.26,5,.08,9.4,.1,0x74382a);for(let i=0;i<12;i++)k.box(3,-14+i*2.4,.2,5.4,.25,9.6,.4,0x9c614a);k.sign(2,0,.15,15.4,'약학대학',1.8,'#efece4');strip(k,3,8,15,0,8,'dark/cw/4',.3);k.box(3,11,2,3.4,8,.5,4,0x4a4543);k.door(3,11,.3,{w:4.4,h:3,canopy:0,main:false});k.door(2,-5,0,{w:3.6,canopy:2});const W=E(k,1)
 strip(k,1,-4,W-2,0,7.43,'smoke/cw/1.85',.18)
 k.box(1,0,.14,7.52,2*W,.48,.36,0xa0563e)
 k.box(1,0,.51,7.47,2*W,.14,1.15,0xc0b6ac)
 k.mass(k.rect(1,W-13,W,.28,-.12),8,16.6,'russet/blank',{cope:null})
 strip(k,1,W-11.8,W-2.8,8.55,15.53,'smoke/cw/3.49',.34)
 k.fins(1,W-11.8,W-2.8,7,8.45,7.21,.61,1.22,.7,0xa46247)
 k.box(1,4,.45,3.24,6.3,1.19,.67,0x393532)
 k.sign(1,4,.82,3.85,'약 학 대 학',.78,'#e7d7bd',k.p,4.6)
 k.door(1,4,.24,{w:5.8,h:3.2,canopy:0,known:true,path:7})
 k.box(1,W-11,1.03,3.25,18,.65,1.93,0x705a4d);
 k.enter(1,4,.24,{known:true,path:7})
}
designs[73]=k=>{k.mass(k.p,0,7.6,{all:'cyellow/pair/3.7'},{cope:0xd98f3d});for(const j of [0,2]){k.box(j,-8,.2,3.4,9,.5,.4,0x7fae5f);k.box(j,8,.2,3.4,9,.5,.4,0xd87a4a)}k.gable(k.rect(0,-5,5,1.4,-6),0,7.6,1.8,0x9d5b45,.5);k.door(0,0,0,{w:3,canopy:2,known:true,path:4});k.sign(0,0,1.5,7.2,'건지어린이집',.9,'#7a4a2f')}
// 74 역사관: 1950년대 석조 2층, 베이지 벽돌과 벽기둥
designs[74]=k=>{std(k,8.6,'conc',{face:'pair',step:4,end:'pair',short:10,cope:0xb9b2a0,pier:[6.8,.6,.35,0xb9b2a0]});for(const j of [1,3])k.box(j,0,.3,8,E(k,j)*2+.6,.7,.7,0xb9b2a0);strip(k,3,-1.6,1.6,4,8,'dark/cw/4',.4);k.box(3,0,1.5,3,6,.4,3,0xb9b2a0);k.columns(3,[-2.6,2.6],2.7,0,3,.3,0xb9b2a0);k.door(3,0,0,{w:3,canopy:0,known:true,path:6});k.sign(3,-14,.4,7.4,'역사관',.9,'#4f493c');back(k,1,8);k.box(3,-11,.42,4.6,5,1.4,.06,0x9c4a42)}
// 75 예술대학 2호관: 축대 위 긴 4층, 노랑·분홍이 섞인 크림색 벽, 앞마당 큰 계단
designs[75]=k=>{const W=E(k,0);std(k,15.4,'cream',{face:'ribbon',step:3.8,cope:0xe3d7bd,band:0xe6dcc6,pier:[3.8,.4,.35,0xe0cfa4]});strip(k,0,-12,-4,0,16.6,'peach/pair/3.8',.4);strip(k,0,8,13,0,16.6,'peach/slit/3.8',.4);k.box(0,-8,2.4,3.4,12,.8,4.8,0xe0b75a);k.columns(0,[-13,-3],4.3,0,3.4,.5,0xe3d7bd,false);k.door(0,-8,.4,{w:5,h:3,canopy:0,known:true,path:10});for(let i=0;i<18;i++)k.box(0,-W+3+i*1.4,.6,3.9,.1,1,.1,0x7d8a4f);k.sign(1,0,.12,13.6,'13-2',1.5,'#6d5a40');back(k,2,-14);back(k,2,16)}
designs[76]=k=>{std(k,12,'wtile',{face:'slit',step:3.9,end:'pair',cope:0xe2dac6,band:0xd78675,pier:[6.4,.4,.3,0xe2dac6]});gate(k,1,-10,'예술대학 3호관',0xe2dac6,9,4.4);k.door(1,24,0,{w:3,canopy:1.8,main:false});back(k,5,10);strip(k,3,-5,5,3.8,12.4,'smoke/cwband/3.9',.4);
 for(const y of [3.42,7.32,11.22])k.box(1,0,.37,y,E(k,1)*2,.87,.83,0xdc8d79)
 k.sign(1,2,.84,7.76,'13-3',1.12,'#5a3f37')
}
designs[168]=pent(14.4,'cream/blank')
// 77 예술대학 본관: 갈색 벽돌 5층, 흰 나팔 처마
designs[77]=k=>{std(k,17.4,'brick',{face:'wide',step:3.5,end:'sparse',short:20,cope:0xe9e4d9,eave:1.7,band:0xcfc4b5,pier:[4.8,.4,.35,0xb09385]});const j=3,s=-8,blue=0x0765b4
 strip(k,j,s-2.14,s+2.14,3.92,17.32,'smoke/cw/3.48',.36)
 for(const x of [-2.2,-.74,.74,2.2])k.box(j,s+x,.4,4.19,.16,13.29,.43,WHITE)
 k.deck(k.rect(j,s-5,s+5,4.12,-.1),.6)
 k.stairs(j,s-5,s+5,4.12,4)
 k.box(j,s,2.24,3.73,10.1,1.32,4.72,blue)
 k.box(j,s,2.26,3.69,9.85,.085,4.51,0xb2a99a)
 k.columns(j,[s-3.59,s+3.59],3.6,.6,3.13,.65,blue)
 k.sign(j,s,4.64,4.56,'예 술 대 학',.74,'#212733',k.p,5.36)
 k.sign(j,s,4.64,4.05,'COLLEGE OF ARTS',.28,'#212733',k.p,3.37)
 strip(k,j,s-4.6,s+4.6,.6,3.7,'smoke/cw/3.1',.21)
 k.door(j,s,.24,{w:5.3,h:2.89,y:.6,canopy:0,known:true,path:7});k.door(8,0,0,{w:3.4,canopy:2});back(k,5,6);k.box(8,8,1.4,0,5,3.6,2.8,0xe6e1d6)}
designs[78]=k=>{k.mass(k.p,0,4.4,{all:'white/pair/4.4'},{cope:null});k.hanok(k.rect(5,-11,11,.4,-18),4.4,3.4,{over:1.2,lift:.5});k.p.forEach((_,j)=>{const W=E(k,j);if(W>4)piers(k,j,3,.26,.2,4.3,0x7d5236)});k.door(9,0,0,{w:2.8,canopy:0,known:true,path:4});k.door(5,-4,0,{w:2.6,canopy:0,main:false});k.sign(9,0,.15,3.6,'예지원',.7,'#4b3324')}
designs[79]=k=>{std(k,12,'white',{face:'wide',step:3.9,end:'sparse',cope:WHITE,band:0xdcdbd5});strip(k,0,-5,5,3.9,12.6,'azure/cwband/3.9',.4);k.box(0,0,2.44,3.51,12,1.01,5,WHITE)
 k.columns(0,[-5.47,5.47],4.51,0,3.51,.69,WHITE,false)
 k.sign(0,0,4.99,4,'우림인재등용관',.78,'#4a4842',k.p,6.97)
 k.door(0,0,0,{w:4.8,canopy:0,path:7,steps:true})
 for(const x of [-22,-9,9,22])k.box(0,x,.35,0,.12,11.98,.12,0x666a6a,pole);back(k,4,-8);k.door(1,4,0,{w:3,canopy:1.8,main:false})}
const shed=(mat='metal',h=4,roof=0x7f8f9a,j=0,rise)=>k=>{const J=E(k,0)>E(k,1)?0:1;k.mass(k.p,0,h,{all:`${mat}/sparse/${h}`},{cope:null});if(k.p.length===4)k.gable(k.p,J,h,rise||Math.min(2.6,E(k,1-J)*.36),roof,.4);k.door(J,0,0,{w:3,h:Math.min(3,h-.6),canopy:0,known:false,path:3})}
designs[80]=k=>{shed('paint',3.4,0x4f7a9a)(k);for(const s of [-9,-3,3,9])k.box(0,s,.1,1,3.6,1.5,.1,0xd9d5c4)}
// 81 의과대학 2호관·161: 짙은 벽돌 5층
designs[81]=k=>{std(k,18.6,'cocoa',{face:'wide',step:3.7,end:'sparse',short:18,cope:0x6f5a51});for(const j of [0,4])pipes(k,j,Array.from({length:6},(_,i)=>-E(k,j)+3+i*(E(k,j)*2-6)/5),18.4,0x5d4a42);k.mass(k.rect(4,-4,3,.4,-10),18.6,22,'cocoa/blank',{cope:0x6f5a51});for(let f=0;f<4;f++)for(let i=0;i<9;i++)if((f*5+i*3)%4<2)k.box(4,-30+i*7,.35,1.4+f*3.7,.8,.7,.6,0xe3e4e1);gate(k,0,0,'의과대학 2호관',0xc3b2a6,9.4,4.6);k.box(4,20,1.6,0,4,3,3,0x8f5a48);k.door(4,20,3.1,{w:2.4,canopy:.8,main:false});back(k,1,6)}
designs[161]=pent(20.4,'cocoa/blank',.3)
// 82 의과대학 4호관: 붉은 테라코타 상자가 흰 기둥 위에 뜨고, 앞에 낮은 회색 석재동
designs[82]=k=>{
 const W=E(k,1),up=k.rect(1,-W,W-4,0,-15);k.mass(k.rect(1,-W+8,W-10,-5,-14),0,8.6,{all:'smoke/cw/4.3'},{cope:null});k.mass(up,8.6,22.6,{all:'terra/pair/4',0:[[20,'dark/cw/3.8'],[22.6,'terra/blank']],1:'terra/sparse/4',3:'terra/sparse/4'},{cope:0xb5604a,soffit:0xe0ddd5});k.mass(k.rect(3,-W,W,0,-9),0,7.4,{all:'silver/blank',0:[[3.2,'smoke/cw/3.2'],[7.4,'silver/blank']],3:[[3.2,'smoke/cw/3.2'],[7.4,'silver/blank']],1:[[3.2,'smoke/cw/3.2'],[7.4,'silver/blank']]},{cope:0xd0d3d3})
 for(const o of [-1,-4.4])k.columns(1,[-W+1,-W/2,0,W/2,W-5],o,0,8.6,.75,0xe2e0d9);k.open(k.rect(1,-W,W,.3,-4.8),k.rect(1,W-10,W,.3,-13),k.rect(1,-W,-W+8,.3,-13));k.sign(1,W-12,.15,21.4,'의과대학 4호관',1.8,'#efece4');k.sign(1,-W+10,.15,21.4,'의생명융합관',1.8,'#efece4')
 for(let i=0;i<14;i++)k.box(1,W-9.6+i*.62,-2.6,i*.6,.7,.18,3,0x8f989b);k.brace(1,W-9.8,1,W-1.4,9.2,-1.05,.07,0x8f989b);k.brace(1,W-9.8,1,W-1.4,9.2,-4.1,.07,0x8f989b);k.door(1,0,-5,{w:6,h:3,canopy:0,known:true,path:9});k.door(2,-6,0,{w:3.4,canopy:2});back(k,3,-10)
}
// 83 의과대학 교수연구동: 붉은 벽돌 6층, 창 둘레가 안으로 들어간 두 짝 창
designs[83]=k=>{std(k,22.8,'brick',{face:'pair',step:3.7,end:'blank',short:18,cope:0x9c5f4a});for(const j of [1,3]){const W=E(k,j);piers(k,j,6.8,1.5,.35,22.6,0xb06a52);pipes(k,j,[-W*.5,0,W*.5],22.4,0x7d8a86);bands(k,j,-W,W,3.4,22,3.7,.2,0x9c5f4a,.22);for(let f=0;f<6;f++)for(let i=0;i<7;i++)if((f*3+i*5)%4<2)k.box(j,-W+4+i*7.6,.5,.8+f*3.7,.8,.65,.5,0xe3e4e1)}k.box(3,-12,2,3.1,14,1.2,4,0x5d6165);k.columns(3,[-18,-6],3.5,0,3.1,.4,0x5d6165,false);k.door(3,-12,0,{w:4.6,h:2.8,canopy:0,known:true,path:6});back(k,1,10);k.sign(0,0,.12,20.6,'의과대학 교수연구동',1.7);
 for(let i=0;i<5;i++){
  const y=i*3.7,x=i%2?1:-1
  k.box(2,x*3.65,1.93,y+3.38,2.55,.35,3.86,0xc8c1b9)
  k.box(2,x*3.65,3.83,y+3.62,2.55,1.06,.18,0xe0d8ca)
  for(let a=0;a<22;a++)k.box(2,x*(a/21-.5)*4.97,1.91,y+(a+1)*3.7/22-.18,.26,.22,3.65,0xbfb9b0)
  k.brace(2,-x*2.52,y+.51,x*2.52,y+4.21,3.78,.94,0xddd7ca)
 }
}
// 84 의과대학 본관·160: 분홍·회색·주황 3층
designs[84]=k=>{std(k,13,'blush',{face:'wide',step:4,end:'pair',short:12,cope:0xd9c0b4,more:{6:'gray/pair/4',8:'gray/pair/4'},band:0xe2cfc5});for(const j of [6,8]){for(const s of [-E(k,j)+4,E(k,j)-4])if(E(k,j)>8)strip(k,j,s-2,s+2,0,13.8,'gray/slit/4',.4)}k.box(6,E(k,6)-3,.6,0,6,14.6,1.4,0xd99a62);const W=E(k,5);strip(k,5,-W,-W+6,0,13.4,'gray/sparse/4',.3);k.box(5,2,3.6,4.2,22,1.2,7.2,0xd8cfc6);k.columns(5,[-7.6,-1,5,11.6],6.4,0,4.2,.8,0xd8cfc6);k.door(5,2,0,{w:7,h:3.2,canopy:0,known:true,path:10});k.sign(5,2,7.3,4.8,'의과대학',1.3,'#4b4540',k.p,5.4);k.door(6,2,0,{w:3.4,canopy:2});back(k,7,-8);
 k.sign(5,2,.21,11.45,'의 과 대 학',1.49,'#294469',k.p,9)
}
designs[160]=pent(16,'gray/blank',.3)
designs[85]=k=>{std(k,15.8,'umber',{face:'wide',step:3.8,short:12,cope:0xb9a497,band:0xb39c90,...holes(k)});strip(k,1,-6,2,.3,16.2,'smoke/cwband/3.8',.4);gate(k,1,-2,'의학전문대학원 생명과학관',0xc9b9ad,10,4.8);back(k,0,-8);k.door(4,8,0,{w:3.4,canopy:2,main:false});k.sign(3,-10,.12,13.8,'11-6',1.5)}
designs[163]=pent(17.4,'umber/blank',.6);designs[164]=pent(17.6,'umber/blank',.6);designs[165]=pent(18.6,'gray/blank',.4)
// 86 의학계 도서관: 짙은 벽돌 3층, 붉은 모서리 기둥과 흰 현관 틀
designs[86]=k=>{std(k,12.6,'umber',{face:'ribbon',step:3.9,end:'sparse',cope:0x8b6f64});for(const j of [0,1,2,3])for(const s of [-E(k,j)+.5,E(k,j)-.5])k.box(j,s,.25,0,1,12.4,.7,0xa9573f);piers(k,1,8.6,.7,.35,12.2,0xa9573f);k.box(1,0,.35,11,E(k,1)*2+.6,1.7,.8,0x8b6f64);strip(k,1,1,10,0,9,'smoke/cw/3.6',.6);k.frame(1,.4,10.6,0,10,.8,1.4,.8,WHITE);k.sign(1,-E(k,1)+5,.8,11.9,'11-5',1.4);k.sign(1,5.6,1.55,9.6,'의학도서관',1,'#4b4540');k.door(1,5.6,.65,{w:5,h:3,canopy:0,known:true,path:8});back(k,3,-8)}
designs[87]=k=>{k.mass(k.p,0,9.4,{all:'cocoa/wide/4.6',0:'cocoa/sparse/4.6',3:'cocoa/blank'},{cope:0x6f5a51});k.mass(k.rect(0,E(k,0)-10,E(k,0)+.3,1.4,-10),0,10.4,'conc/blank',{cope:0xc3c1b9});for(let i=0;i<14;i++)k.box(0,-E(k,0)+1+i*.9,.1,0,.3,9.2,.3,0x4d3a33);k.box(0,2,2,3.2,8,.7,4,0xc9c6bd);k.door(0,2,0,{w:4,canopy:0,known:true,path:6,steps:2});back(k,2,8);k.sign(0,-12,.3,7.8,'의학계 학생회관',1.1);
 const w=E(k,2)
 strip(k,2,-w+4,-w+9,.1,11.5,'smoke/cw/3.75',1.33)
 for(const s of [-w+3.7,-w+9.3])k.box(2,s,1,0,.64,11.9,2.12,WHITE)
 k.box(2,-w+6.5,1.12,10.5,6.2,1.43,2.13,WHITE)
 k.fins(2,-w+4,-w+9,5,0,10.5,.09,.23,1.54,0x777f82)
}
// 88 인문대학 1호관: 흰 미장 5층, 서쪽 덩어리가 한 층 높고 갈색 현관 틀
designs[88]=k=>{k.mass(k.p,0,15.4,{all:'white/pair/3.7',3:'white/wide/3.7',5:'white/wide/3.7'},{cope:WHITE});k.mass(k.rect(1,-E(k,1),E(k,1),0,-18),15.4,19,{all:'white/pair/3.7'},{cope:WHITE});for(const j of [1,7,5,3])bands(k,j,-E(k,j),E(k,j),3.7,15,3.7,.08,0xd6d5cf,.2);const W=E(k,7);k.box(7,W-7,2.2,3.4,11,1.3,4.4,0x8a6243);k.columns(7,[W-12,W-2],3.8,0,3.4,.7,0x8a6243,false);k.door(7,W-7,0,{w:5,h:3,canopy:0,known:true,path:7});k.door(1,E(k,1)-6,0,{w:3.6,canopy:2.2});k.sign(1,0,.12,17.4,'인문대학 1호관',1.6,'#4f5558');back(k,5,-8);back(k,3,6)}
// 89 인문대학 2호관: 분홍 미장 벽기둥과 갈색 벽돌 5층, 서쪽 끝은 회색 새 동
designs[89]=k=>{const W=E(k,2);k.mass(k.p,0,19.2,{all:'umber/wide/3.8',5:'gray/pair/3.8',6:'gray/sparse/3.8',4:'gray/blank',3:'gray/blank',1:'pink/sparse/3.8'},{cope:0xdcb3a6});for(const j of [2,0]){piers(k,j,5.2,.7,.5,19,0xdcb3a6);bands(k,j,-E(k,j),E(k,j),3.8,18.8,3.8,.2,0xdcb3a6,.4);k.box(j,0,.5,18.2,E(k,j)*2+.8,1.1,1.2,0xdcb3a6)}strip(k,2,W-8,W,0,19.4,'pink/slit/3.8',.7);k.box(2,W-4,1.6,3.2,8,.5,3,0xdcb3a6);k.door(2,W-4,.7,{w:3.6,canopy:0,known:true,path:6});gate(k,2,-4,'인문대학 2호관',0xe0c3b8,11,5);back(k,0,-14);k.door(5,0,0,{w:3.4,canopy:2,main:false})}
// 90 인문사회관: 흰 분홍 9층, 짙은 기와 지붕을 두르고 1층은 기둥 회랑
designs[90]=k=>{
 const H=34,b=k.pull(1,4,k.pull(3,4));k.mass(b,0,5,{all:'smoke/shop/5'},{cope:null});k.mass(k.p,5,H,{all:'white/pair/3.6',0:'white/sparse/3.6',2:'white/sparse/3.6'},{cope:null,soffit:0xe0ddd6});for(const j of [1,3]){const W=E(k,j);k.open(k.rect(j,-W,W,.3,-3.8));k.columns(j,Array.from({length:12},(_,i)=>-W+1+i*(W*2-2)/11),-.9,0,5,.8,0xe0dcd6);bands(k,j,-W,W,5.2,6,3,.4,0xe0dcd6,.7);strip(k,j,-W,-W+6,5,H,'peach/pair/3.6',.2);strip(k,j,W-6,W,5,H,'peach/pair/3.6',.2)}
 for(const j of [0,1,2,3]){k.box(j,0,.7,H-.4,E(k,j)*2+2.6,.9,1.6,0x4b554f)}k.hanok(k.p,H+.2,3.8,{over:1.9,lift:1.1,gable:.35,color:'#46504b'});k.sign(1,0,.15,H-3,'인문사회관',2.4,'#5d4a40');k.door(3,4,-4,{w:7,h:3.4,canopy:0,known:true,path:9});k.door(1,-10,-4,{w:6,h:3.4,canopy:0,known:true,path:8})
}
// 91~95 자연과학대학: 분홍·흰 벽기둥 4층들
designs[91]=k=>{std(k,12,'salmon',{face:'wide',step:3.8,end:'sparse',cope:0xd9a79c,pier:[4.8,.5,.45,0xe0b3a8],band:0xdcc9b4});for(const j of [5,1,3])k.box(j,0,.5,14.4,E(k,j)*2+.6,1.3,1.1,0xd9a79c);k.mass(k.rect(5,-10,10,-1,-9),15.4,18.6,{all:'pink/ribbon/3.2'},{cope:0xd9a79c});strip(k,5,-8,8,3.8,15.6,'pink/pair/3.8',.55);k.box(5,0,2.4,3.3,11,1,4.8,0xb59a76);k.columns(5,[-4.8,4.8],4.2,0,3.3,.6,0xb59a76,false);k.door(5,0,0,{w:5,h:2.9,canopy:0,known:true,path:9});back(k,1,6);back(k,3,-4)}
designs[92]=k=>{std(k,15.4,'salmon',{face:'wide',step:3.8,end:'blank',cope:0xe0bcb2,pier:[4.6,.5,.45,0xe6cdc5],band:0xe6dcd2});for(const j of [1,3]){k.box(j,0,.7,14.6,E(k,j)*2+1.4,1.3,1.6,0xe0c6bd);pipes(k,j,[-12,0,14],15.4,0xe9e6e0)}loggia(k,2,4,5,15.2,3.8,1.8,0xe9e4da);loggia(k,0,-4,5,15.2,3.8,1.8,0xe9e4da);k.box(3,-4,2.8,3.4,12,1,5.6,0x5d5148);k.box(3,-4,5.65,3.5,11,.8,.06,0x24569c);k.sign(3,-4,5.75,3.9,'자연과학대학 2호관',.8,'#fff');k.columns(3,[-9.4,1.4],5,0,3.4,.5,0x7d6a5d,false);k.door(3,-4,0,{w:6,h:3,canopy:0,known:true,path:10});for(const s of [-26,24])strip(k,3,s-2.6,s+2.6,.2,3.7,'white/pair/3.6',.5);back(k,1,8)}
designs[93]=k=>{std(k,12,'salmon',{face:'ribbon',step:3.9,end:'pair',cope:0xd99a97,band:0xe3b0ab});gate(k,1,8,'자연과학대학 3호관',0xe6cfc8,9,4.4);k.door(2,-3,0,{w:3,canopy:1.8,main:false});back(k,3,-10)}
designs[94]=k=>{std(k,15.4,'brick',{face:'pair',step:3.8,end:'pair',cope:0x96604f});for(const j of [1,3]){const W=E(k,j),n=9;for(let i=0;i<=n;i++)k.box(j,-W+W*2*i/n,.25,0,.7,15.2,.5,0x9c5a4b);bands(k,j,-W,W,3.6,15,3.8,.1,0xc9a598,.18)}k.box(1,-30,1,0,2.4,3,2,0x8f4d40);gate(k,3,-6,'자연과학대학 4호관',0xcdb0a5,9,4.4);k.door(3,E(k,3)-6,0,{w:3,canopy:1.6});back(k,1,10);
 for(const j of [1,3]){
 const L=E(k,j)
 for(let i=0;i<9;i++){
 const s=-L+(i+.5)*2*L/9
 if((j===3&&Math.abs(s+6)<6)||(j===1&&Math.abs(s-10)<4))continue
 k.fins(j,s-1.38,s+1.38,18,.74,2.18,.028,.06,.41,0x7e8281)
 k.box(j,s,.4,2.89,3.12,.095,.13,0x979c9d)
 }
 for(const x of [-15.4,-3.8,11.6])k.box(j,x,.4,0,.13,15.38,.13,0xbabcb6,pole)
 }
}
designs[95]=k=>{std(k,15.4,'terra',{face:'wide',step:3.8,short:16,end:'sparse',cope:0xb58a78,band:0xd0ab9c});const c=k.edge(2).at(-.71,-.1)
 strip(k,2,-8.2,8.2,0,15.5,'brick/blank',.17)
 k.drum(c,3.1,3.1,3.85,5.45,'brick/blank',{sides:32,cope:0xaba69c,soffit:0xbfb6ab})
 k.drum(c,3,3,5.4,11.92,'cobalt/cw/1.31',{sides:32,cope:0x9d998f})
 k.drum(c,3.1,3.1,11.9,13.41,'brick/blank',{sides:32,cope:null})
 strip(k,2,4.68,7.32,10.89,14.32,'brick/grid/3.43',.27)
 strip(k,3,14,E(k,3),.2,15.8,'azure/cwband/3.8',.3);gate(k,3,-6,'자연과학대학 5호관',0xd8bfb3,9.4,4.6);back(k,1,6);k.door(8,4,0,{w:3.4,canopy:2})}
// 96 자연과학대학 본관: 보랏빛 갈색 벽돌 6층, 서쪽 끝 크림색 틀 발코니와 바깥으로 휜 모서리
designs[96]=k=>{std(k,23,'cocoa',{face:'wide',step:3.8,short:20,end:'sparse',cope:0xd8cdb9,more:{1:'dark/blank',5:'dark/blank',7:'cocoa/wide/3.8',8:'cocoa/pair/3.8'}});for(const j of [1,5]){const W=E(k,j);for(let y=0;y<=23;y+=3.8){k.box(j,0,1.1,y,W*2+.4,.7,2.4,0xd8cdb9);if(y<22)k.box(j,0,2.1,y+.7,W*2-1,.8,.12,0x6d5a53)}for(const s of [-W,-W/3,W/3,W])k.box(j,s,1.1,0,.6,23.4,2.4,0xd8cdb9)}for(const j of [0,6])bands(k,j,-E(k,j),E(k,j),3.6,22,3.8,.1,0xa58d84,.2);strip(k,7,-5,5,.2,23.4,'cream/cwband/3.8',.35);k.box(0,-4,2.4,3.4,11,1,4.8,0xd8cdb9);k.columns(0,[-8.8,.8],4.2,0,3.4,.6,0xd8cdb9,false);k.door(0,-4,0,{w:5.4,h:3,canopy:0,known:true,path:7});k.sign(0,14,.12,21,'자연과학대학 본관',2);k.door(6,2,0,{w:3.6,canopy:2.2});back(k,3,2)}
// 97 자연사박물관(옛 중앙도서관): 거친 화강석 2층, 세모 박공과 아치문
designs[97]=k=>{k.mass(k.p,0,9.4,{all:'granite/slit/4.6',6:'granite/slit/9'},{cope:0xa9a69c});const W=E(k,5);for(const j of [5,3,7]){const w=E(k,j);k.box(j,0,.15,4.6,w*2,.4,.4,0xa9a69c);piers(k,j,5,.5,.25,9.2,0xb3b0a6)}k.gable(k.p.length?k.rect(5,-W,W,0,-14):k.p,0,9.4,2.6,0x6a7174,.5);k.mass(k.rect(5,-4.6,4.6,1.4,-3),0,10.6,{all:'granite/blank'},{cope:null});k.pediment(5,-5,5,10.6,2.2,1.6,.7,0xb9b6ab);k.arcade(5,-2.2,2.2,1,4.6,.6,1.6,0xc3c0b5,{pier:.7,flat:.7,head:.95});k.box(5,0,1.5,7.2,5,1.5,.1,0x2f7a5a);k.sign(5,0,1.6,7.95,'자연사박물관',1.1,'#f0ede2');k.door(5,0,1.35,{w:2.8,h:2.8,canopy:0,known:true,path:7,steps:2});back(k,1,2)}
designs[98]=k=>{std(k,20,'gray',{face:'pair',step:3.9,short:14,cope:0xc9cbca,band:0xc9cbca});strip(k,4,-4,3,0,20.6,'azure/cwband/3.9',.3);gate(k,4,-1,'자혜관',0xc9cbca,8,4);back(k,0,4)}
// 99 전대학술문화관: 흰 띠창 2층 원형관을 두 장의 붉은 벽이 끼고 있다
designs[99]=k=>{const W=E(k,7),R=0x85373c;k.mass(k.p,0,9.6,{all:[[4.6,'tan/bays/4.6'],[9.6,'white/ribbon/5']],7:[[4.6,'smoke/shop/4.6'],[9.6,'white/ribbon/5']]},{cope:WHITE});k.p.forEach((_,j)=>{const w=E(k,j);k.box(j,0,.7,4.4,w*2+1,1,1.5,WHITE);k.box(j,0,.6,8.6,w*2+1,1.2,1.4,WHITE);piers(k,j,3.2,.18,.5,4.4,0xb59a4e)});k.mass(k.rect(9,-7,7,-2,-16),9.6,13.4,{all:'silver/ribbon/3.8'},{cope:0xb0553f});for(const s of [-W-1.4,W+1.4]){k.mass(k.rect(7,s-1.6,s+1.6,2.4,-7),0,12.6,'redpanel/blank',{cope:R});k.box(7,s,2.44,0,3.24,12.6,.1,R);k.box(7,s+(s>0?1.64:-1.64),-2.2,0,.1,12.6,9.2,R)}k.sign(7,-W-1.4,2.55,10.8,'1-5',1.3,'#f0ede4');k.sign(7,0,1.35,9.2,'전대학술문화관',1,'#4b5357');k.box(7,0,2.4,3.4,W*2,.4,4.4,WHITE);k.door(7,0,0,{w:6,h:3,canopy:0,known:true,path:8,steps:3});k.door(4,0,0,{w:3.4,canopy:2});back(k,0,2);
 k.fins(7,-W+.4,W-.4,13,5.6,2.87,.1,.22,.16,0xc4cbc8)
 k.box(7,0,1.3,5.31,W*2,.22,.38,0xa9a9a0)
}
designs[100]=k=>{k.mass(k.p,0,3.6,{all:'smoke/shop/3.6',3:'paint/blank'},{cope:0x6b3f8f});k.box(1,0,.2,2.9,7,.7,.2,0x6b3f8f);k.sign(1,0,.32,3.25,'CU',.7,'#b9d64a');k.door(1,0,0,{w:2.4,h:2.3,canopy:0,known:true,path:4})}
// 101·159 노인보건의료센터
designs[101]=k=>{
 const W=E(k,2)
 k.mass(k.p,0,15.77,{all:'wtile/wide/3.9',2:'azure/cw/1.91'},{cope:0xc5c1bc})
 k.frame(2,-W,W,4.1,11.74,1.01,.74,.38,0xddd7c8)
 k.box(2,0,.41,13.48,W*2,2.33,.82,0xd8d4c9)
 k.sign(2,W-9,.86,14.67,'노인보건의료센터',1.39,'#4c6169',k.p,11.66)
 k.columns(2,[-W+1,-16,-9,-2,5,12,19,W-1],.28,0,4.29,.78,0xd6d4cc,false)
 k.box(2,10,2.45,3.57,10.53,.24,4.91,0x9eb2b7,glassBox)
 k.door(2,10,.09,{w:6.11,pairs:2,h:3.3,canopy:0,path:7,known:true})
 back(k,0,10);back(k,1,4)
}
designs[159]=k=>{core(k,8.6);k.mass(k.p,8.4,25,{all:'silver/pair/3.8',0:'silver/ribbon/3.8'},{cope:0xd0d3d3});k.enter(0,0,0,{path:0})}
// 102·151·152 전북대병원 본관: 흰 타일 3층 저층부 뒤로 9층 병동
designs[102]=k=>{const f={all:'wtile/wide/4.2'};k.mass(k.p,0,13.2,f,{cope:0xe3dfd2});for(const j of [4,6,8,11]){const W=E(k,j);bands(k,j,-W,W,4.2,5,4.2,.08,0xcfcabb,.25)}k.box(6,0,1.2,0,E(k,6)*1.9,.9,.8,0x5f7d45);const W=E(k,4);k.box(4,0,7.5,4.4,20,.77,15,0xe1e3e3);k.columns(4,[-8.9,8.9],13.6,0,4.4,.55,0xb9bdbd);k.box(4,0,7.5,5.2,19.8,.15,15,0x9fb5bd,glassBox);k.door(4,0,0,{w:9,h:3.2,canopy:0,known:true,path:12});k.sign(4,0,15.06,4.75,'전북대학교병원',1.2,'#24569c');k.door(6,16,0,{w:4,canopy:2.4});k.door(11,0,0,{w:4,canopy:2.4,main:false});back(k,0,-20);
 k.columns(4,[-8.9,8.9],5,0,4.4,.55,WHITE)
 for(const z of [3,6,9,12,14.5])k.box(4,0,z,4.17,19.9,.25,.25,0x969fa6)
 strip(k,4,-11,11,0,4.3,'smoke/cw/4.3',.04)
}
designs[152]=k=>{core(k,13.6);k.mass(k.p,13.2,40,{all:'wtile/pair/3.8',1:'wtile/pair/3.8',7:'wtile/pair/3.8'},{cope:0xdccfae});for(const j of [2,6,4]){const W=E(k,j);bands(k,j,-W,W,13.4,39,3.8,.12,0xe3e3dc,.3)}k.mass(shrink(k.p,.4),40,44,'cream/blank',{cope:0xdccfae});k.sign(6,-6,.2,38,'전북대학교병원',1.56,'#24569c');k.enter(6,0,0,{path:0})}
designs[151]=pent(16.4,'wtile/blank',.45)
designs[154]=k=>{k.mass(k.p,0,9.2,{all:'silver/wide/4.4',2:'azure/cw/4.4'},{cope:0xd0d3d3});k.door(2,4,0,{w:5,h:3,canopy:3,known:true,path:7});back(k,5,10)}
// 103·108·153 어린이병원·호흡기전문질환센터: 회색 금속판에 굵은 노란 띠, 비스듬히 잘린 유리 로비
designs[108]=k=>{k.mass(k.p,0,12.6,{all:'silver/wide/4.2',4:'silver/ribbon/4.2',8:'silver/ribbon/4.2'},{cope:0xc3c9ca,...holes(k)});const W=E(k,15);strip(k,15,-W+3,-W+26,.2,11.4,'azure/cw/3.8',.5);k.brace(15,-W+22,.4,-W+27,11.6,.94,3.3,0xd8dcdc)
 strip(k,15,-W+29,W-8,1,11.35,'smoke/cw/3.45',.4)
 k.fins(15,-W+29,W-8,27,1,10.36,.11,.31,.53,0xbfc5ca)
 k.sign(15,-W+14,6.67,4.05,'호흡기전문질환센터',.61,'#374c55',k.p,8.73);k.box(15,-W+14,3.4,3.8,26,.6,6.4,0xd8dcdc);k.columns(15,[-W+3,-W+25],5.8,0,3.8,.4,0xd8dcdc);k.door(15,-W+14,.5,{w:6,h:3,canopy:0,known:true,path:9});for(const j of [4,8]){const w=E(k,j);k.box(j,0,.1,.4,w*1.8,3.4,.14,0x6f787c);bands(k,j,-w*.9,w*.9,.6,3.6,.5,.12,0xaab2b4,.1)}k.sign(8,0,.15,11.8,'호흡기전문질환센터',1,'#3b4347');back(k,8,8);back(k,4,4)}
designs[153]=k=>{core(k,12.8);k.mass(k.p,12.6,36,{all:'silver/wide/3.9',6:'skyw/cwband/3.9',5:'silver/pair/3.9'},{cope:0xd0d3d3});const W=E(k,6);k.frame(6,-W*.6,W*.6,16.1,16.1,1.68,1.72,.9,0xe6b332)
 k.box(6,W*.32,1.03,17.5,1.22,13.8,1.61,0xe6b332)
 for(const y of [20,24,28])k.box(6,0,.32,y,W*1.1,.31,.8,0xafbdc3);k.sign(6,0,1.1,34.2,'호흡기전문질환센터',2.4,'#2f7a4d');k.enter(6,0,0,{path:0})}
designs[103]=k=>{const q=k.pick(13,14,15,16);k.mass(shrink(k.p,.98),0,17,{all:'silver/ribbon/4.2'},{cope:0xe0b22c});const [x,z]=k.edge(6).at(0,-7);k.drum([x,z],9.4,9.4,0,19,'azure/cwband/4.2',{sides:32,cope:0xe0b22c});k.sign(14,0,.4,15.4,'어린이병원',1.8,'#d8862c');k.door(14,-6,0,{w:4.4,h:3,canopy:3,known:true,path:7});back(k,14,12)}
designs[190]=k=>{k.mass(k.p,0,5,{all:'azure/cwband/5'},{cope:0xc9cdcd});k.door(1,0,0,{w:3,canopy:2,known:true,path:4})}
designs[155]=k=>{const j=E(k,1)>E(k,0)?1:0;k.open(k.p);k.mass(k.p,4.6,8.6,{all:'azure/cwband/4'},{cope:0xc9cdcd,soffit:0xd8dad8});for(const e of [1,5])k.columns(e,[-E(k,e)+2,0,E(k,e)-2],-.4,0,4.6,.5,0xc3c6c4);k.enter(0,0,0,{path:0})}
designs[104]=k=>{
 // 남쪽 유리 입면과 2층 높이의 저층부, 흰 테두리의 상층
 const j=1,L=E(k,j),silver=0xb9c3c8
 k.mass(k.p,0,9.2,{all:'silver/ribbon/4.6',1:'smoke/cw/4.6',3:'smoke/cw/4.6'},{cope:WHITE})
 const upper=k.rect(j,-L+4,L,-.65,-29)
 k.mass(upper,9.2,21.6,{all:'silver/wide/4.1',0:'smoke/cw/4.1',2:'azure/cw/4.1'},{cope:WHITE})
 k.frame(j,-L+3.8,L+.2,9,12.95,.82,1.29,-.3,WHITE)
 for(const y of [1.18,2.35,3.52,5.1,6.16,7.22,8.28])k.box(j,0,.09,y,L*2,.064,.16,silver)
 for(const y of [12.32,16.41,20.5])k.box(j,2,-.48,y,L*2-5,.27,.38,0x344e61)
 k.box(j,0,.41,9,2*L+.8,.53,1.15,WHITE)
 k.sign(j,-10,-.1,22.48,'임상연구지원센터',1.38,'#84c7de',k.p,12.3)
 const s=-4.5
 k.columns(j,[s-5.1,s+5.1],4.25,0,4.43,.69,silver)
 k.box(j,s,2.34,4.43,12.5,.16,4.95,0xb4cfd5,glassBox)
 for(let a=-6;a<=6;a+=1.5)k.box(j,s+a,2.41,4.21,.115,.23,5.1,silver)
 for(const z of [1.6,3,4.25])k.box(j,s,z,4.01,12.4,.21,.16,silver)
 k.door(j,s,.15,{w:6.3,h:3.51,trim:0x878e8e,canopy:0,path:10,steps:true,known:true})
 k.door(5,-16,0,{w:4.4,canopy:2.4,main:false});k.door(3,0,0,{w:3.6,canopy:2,main:false})
;
 for(let x=-L+5;x<L;x+=1.35)k.box(1,x,-.44,9.68,.062,11.27,.19,0x374f5b)
}
designs[156]=k=>{core(k,9.2);k.mass(k.p,9,21,{all:'skyw/cwband/4'},{cope:0xd8dcdc});for(const j of [0,1,2,3])piers(k,j,8,.5,.4,21,0xd8dcdc,9);strip(k,3,-6,6,0,9,'azure/cw/4.4',.4);k.sign(3,0,.5,19.4,'임상연구지원센터',2,'#24569c');k.door(3,0,.4,{w:5.4,h:3.2,canopy:3,known:true,path:8});back(k,0,8);
 k.fins(1,-E(k,1)+1,E(k,1)-1,15,0,20.7,1.35,.64,.57,0xc7985c)
}
designs[105]=k=>{k.mass(k.p,0,9.4,{all:'travertine/slit/4.6',3:'travertine/wide/4.6'},{cope:0x5b6266});k.box(3,-6,4,4,18,.8,8,0x5b6266);k.columns(3,[-14,-6,2],7.2,0,4,.6,0xc9c0ae,false);k.door(3,-6,0,{w:6,h:3,canopy:0,known:true,path:10});k.sign(3,-6,8.05,4.4,'장례식장',.9,'#efece4');back(k,1,10)}
designs[106]=k=>{std(k,15.6,'white',{face:'slit',step:3.8,cope:WHITE,band:0xd8dad8});k.box(0,-15,.2,0,10,15.8,.4,0x6fa7b8);gate(k,0,0,'장애인구강진료센터',WHITE,10,4.4);back(k,2,8);
 strip(k,2,-6.7,1.7,0,15.74,'teal/cwband/3.84',.31)
}
// 107 전북지역암센터: 짙은 금속판에 푸른 창 띠, 파란 3층 상자, 남쪽은 흰 벽에 검은 창틀
designs[107]=k=>{
 const W=E(k,1);k.mass(k.p,0,24.6,{all:'silver/pair/4',1:'metal/pair/4',0:'metal/wide/4',2:'silver/wide/4'},{cope:0x5b6266,...holes(k)});k.box(1,0,.7,24.6,W*2+1.6,.5,1.8,0x5b6266);const e=k.edge(1).sign
 for(const sgn of [1]){const n=-W,m=8;for(let f=1;f<6;f++)for(let i=0;i<9;i++)k.box(1,-W+3+i*4.6,.06,f*4+1.2,1.9,1.6,.1,0x6f93b8);const bx=k.rect(1,-W-.4,-W+26,4,-6);k.mass(bx,0,12.4,{all:'bluepanel/blank',0:[[4,'bluepanel/sparse/4'],[12.4,'bluepanel/blank']]},{cope:0x3f7fc0});k.box(1,-W+14,4.06,6.4,16,3,.1,0x4d565a);for(let i=0;i<5;i++)k.box(1,-W+8+i*3,4.12,7.4,2,1,.06,0x9fc0d0)}
 strip(k,1,W-26,W,0,24.8,'silver/pair/4',.4);for(let f=0;f<3;f++){k.frame(1,W-23,W-7,10+f*4,2.4,.35,.9,.7,0x2f3538);k.box(1,W-15,.6,10.3+f*4,15.4,1.8,.1,0x8fb0c0,glassBox)}k.box(1,W-18,2,3.4,10,.5,4,0x5b6266);k.door(1,W-18,.4,{w:4.4,h:3,canopy:0,known:true,path:7});k.door(3,10,0,{w:4,canopy:2.4});back(k,0,8);k.sign(1,0,.3,22.6,'전북지역암센터',2.4,'#eef0f0')
}
designs[109]=k=>{std(k,8.4,'white',{face:'pair',step:4,cope:WHITE});k.mass(k.rect(1,18,25,.6,-9),0,16.6,{all:'darkmetal/blank'},{cope:0x4b5458});for(let i=0;i<11;i++)k.box(1,18.4+i*.62,.65,.4,.12,16,.14,0x7a8488);gate(k,1,-4,'학생군사교육단',WHITE,9,4.2);back(k,3,8);k.sign(1,-16,.12,7.2,'ROTC',1,'#2f4f3b')}
// 110 신정문(한옥 정문): 큰길을 가로지르는 기와 다락 문. 양쪽 문간채가 기둥 다락을 받친다
designs[110]=k=>{
 const a=k.rect(0,-11.6,11.6,-1,-11),b=k.rect(6,-11.6,11.6,-1,-11);for(const q of [a,b])hanokBody(k,q,7,{rh:3.6,base:.7,step:3.2,roof:{over:2,lift:1},wood:0xc4873a,panel:0xd9a552,rib:0xa9692a});const m=k.edge(9),q=k.rect(9,-13,13,1.4,-8.6);k.open(k.rect(9,-11.4,11.4,3,-11));k.mass(q,5.6,6.3,'dark/blank',{cope:null,soffit:0xb57b38,roof:0xb98a4c});for(const j of [0,2]){const W=E(k,j,q);k.columns(j,[-11.4,-4,4,11.4],-.6,0,5.6,.7,0xd8cbb0,true,q);k.columns(j,[-12,-8,-4,0,4,8,12],-.4,6.3,2.8,.32,0xc4873a,true,q);k.box(j,0,.1,6.4,W*2,.8,.1,0xc4873a,cube,q);k.box(j,0,-.4,8.8,W*2,.45,.3,0xa9692a,cube,q)}
 k.hanok(q,9.2,3.6,{over:2,lift:.9});k.box(0,0,.2,7.6,7,1.7,.2,0x2b2f31,cube,k.rect(3,-11,11,2.8,2));k.sign(3,0,3.1,8,'전북대학교',1.5,'#e9dcae');k.sign(9,0,1.6,7.9,'전북대학교',1.5,'#e9dcae');k.enter(3,0,0,{path:0,known:true})
}
designs[111]=k=>{k.mass(shrink(k.p,.995),0,9,{all:'wtile/wide/4.4',9:'paint/sparse/4.4'},{cope:0xd8dad8});k.box(12,0,3.6,4,16,.9,7.2,0xc0392f);k.columns(12,[-7,7],6.4,0,4,.5,0xd8dad8);k.sign(12,0,7.25,4.45,'응급의료센터',.9,'#fff');k.door(12,0,0,{w:5,h:3,canopy:0,known:true,path:8});back(k,9,4)}
designs[158]=k=>{core(k,9.2,.75);k.mass(k.p,9,29,{all:'silver/wide/3.9',0:'skyw/cwband/3.9'},{cope:0xd0d3d3});k.sign(0,0,.15,27,'권역응급의료센터',2.4,'#c0392f');k.box(0,8,-8,29,12,.5,12,0x5b6266);k.enter(0,0,0,{path:0})}
designs[112]=k=>{std(k,19.4,'wtile',{face:'pair',step:3.8,end:'wide',short:8,cope:0xe3e1d8,band:0xd6d3c8});k.box(3,0,2.4,3.2,26,.4,4.8,0x7f9aa8);k.columns(3,[-12,-4,4,12],4.4,0,3.2,.3,0x9aa4a8);k.door(3,0,0,{w:5,h:2.9,canopy:0,known:true,path:7});k.door(0,10,0,{w:5,h:3,canopy:3});back(k,2,-10);k.sign(0,18,.12,17.6,'전북대학교치과병원',1.8,'#24569c')}
designs[157]=pent(22,'wtile/blank',.35)
// 113 합동연구동 자리: 2026년 2월 로드뷰에서는 회색 가림막을 친 공사 터다
designs[113]=k=>{k.mass(k.p,0,.12,'conc/blank',{cope:null,roof:0xa58a66});k.p.forEach((_,j)=>{const W=E(k,j),n=Math.round(W*2/2);for(let i=0;i<n;i++)if(j!==0||Math.abs(i-n/2)>2)k.box(j,-W+1+i*2,0,0,1.96,2.8,.08,i%2?0xc3c8ca:0xb6bcbe)});const [x,z]=k.mid;for(const [a,b,c] of [[-8,4,4],[5,-6,3],[9,7,2.6]])part(x+a,k.y0-.6,z+b,c*2,c*.7,c*2,0x9c7f58,a,ball);k.enter(0,0,0,{path:2,known:true})}
// 114 정보혁신본부: 갈색 벽돌 3층을 회색 곡면 난간 띠가 감싼다
designs[114]=k=>{k.mass(k.p,0,13.4,{all:'umber/ribbon/4.2',3:'umber/wide/4.2'},{cope:0xb9b9b0});for(const j of [1,0,2]){const W=E(k,j);bands(k,j,-W-.6,W+.6,8.4,9,4.2,1.1,0xc3c3bb,1.7);k.box(j,0,.9,12.6,W*2+1.8,1.6,2,0xc3c3bb)}k.drum(k.edge(1).at(-8,-1),9,4.4,4.2,12.6,'umber/ribbon/4.2',{sides:36,turn:-k.edge(1).r,cope:0xc3c3bb});k.box(1,E(k,1)-1,1.4,0,.9,12.6,.9,0x8b7166);gate(k,1,E(k,1)-7,'정보혁신본부',0xa94f46,9,4.4);k.door(3,-4,0,{w:4,canopy:2.4});back(k,2,4)}
designs[115]=k=>{std(k,8.6,'umber',{face:'pair',step:4.2,short:9,cope:0x8b7166});k.bridge(k.edge(2).at(0,0),k.edge(3).at(0,17),3.6,4,3.4,0xb9b9b0);k.box(1,0,2,3.2,7,.5,4,0xc3c3bb);k.door(4,-6,0,{w:3.6,canopy:2.4,known:true,path:5});back(k,13,2)}
// 116 중앙도서관: 화강석 4층. 층층이 줄눈을 판 기둥, 1층 회랑, 뾰족탑 가운데 큰 아치 유리창
designs[116]=k=>{
 const H=19.6,W=E(k,1),b=k.pull(1,5);k.mass(b,0,5.2,{all:'granite/pair/5.2',1:'granite/bays/5.2'},{cope:null});k.open(k.rect(1,-W,W,.3,-4.8));k.mass(k.p,5.2,H,{all:'granite/pair/4.8'},{cope:0xd5d2c8,soffit:0xd8d5cb})
 for(const j of [0,1,2,3]){const w=E(k,j),n=Math.round(w*2/7.2);for(let i=0;i<=n;i++){const s=-w+.7+(w*2-1.4)*i/n,z=i===0||i===n;if(j===1&&Math.abs(s)<5.4)continue;k.box(j,s,.3,0,z?1.8:1.2,H+.9,z?1.2:.9,0xcfccc2);for(let y=1;y<H;y+=1)k.box(j,s,.32,y,z?1.84:1.24,.07,z?1.2:.9,0xa9a69c)}for(const y of [5.2,H-1.2])k.box(j,0,.35,y,w*2+.6,.7,.9,0xd5d2c8);const m=Math.floor(w*2/2.4);for(let i=0;i<m;i++)k.box(j,-w+1.4+i*2.4,0,H,1.3,.9,.7,0xd5d2c8)}
 const t=k.rect(1,-5.2,5.2,2.2,-7);k.mass(t,0,27,'granite/blank',{cope:0xd5d2c8});for(const s of [-4.9,4.9]){k.box(1,s,2.3,0,1.6,28.4,1.4,0xcfccc2);k.box(1,s,2.3,28.4,1.2,.9,1,0xd5d2c8)}k.pediment(1,-4.4,4.4,27,2,.8,1.8,0xd5d2c8);k.arcade(1,-3.6,3.6,1,12.4,.5,2.5,0xd5d2c8,{y:10,pier:.7,flat:.6,head:1.2});k.box(1,0,2.24,10.4,5.6,10.4,.1,0x5f9c95,glassBox);for(let i=-2;i<=2;i++)k.box(1,i*1.1,2.34,10.4,.09,10.8,.08,0xd8dcd8);for(let i=0;i<6;i++)k.box(1,0,2.34,11.6+i*1.8,5.6,.09,.08,0xd8dcd8)
 k.arcade(1,-3.4,3.4,1,6.8,.5,2.6,0xcfccc2,{pier:.8,flat:.7,head:.95});k.box(1,0,2.24,0,5,5.6,.08,0x39464a);k.sign(1,0,2.75,8.2,'중앙도서관',1.7,'#b58a3a');k.door(1,0,2.3,{w:4.6,h:3.2,canopy:0,known:true,path:14,steps:4});k.stairs(1,-13,-7,.2,3,0xc9c5bb,.4);k.stairs(1,7,13,.2,3,0xc9c5bb,.4);k.door(3,0,0,{w:5,h:3,canopy:3});back(k,0,10);back(k,2,-10);k.mass(k.rect(1,-14,14,-20,-42),H,H+4.4,{all:'aquaw/cw/2.2'},{cope:0xd5d2c8})
}
designs[117]=k=>{
 // 2-24 서남쪽 안마당. 긴 연구동과 2층 반입구가 만나는 안쪽 모서리
 const silver=0xc4cacf,red=0x9e393b,blue=0x225284
 const q=[k.p[0],k.p[1],k.p[2],k.edge(5).at(E(k,5)-16,0)]
 k.mass(k.p,0,9.4,{all:'silver/sparse/4.6',0:'silver/blank',1:'silver/blank',2:'silver/blank'},{cope:0x8997a2,autoRoof:false})
 k.mass(q,9.4,15.3,'silver/blank',{cope:0x849097})
 strip(k,1,-6,6,0,13.9,'azure/cw/3.5',.22)
 k.fins(1,-6,6,8,.1,13.8,.075,.13,.31,0x495e70)
 for(const y of [3.6,7.1,10.6])k.box(1,0,.3,y,12,.095,.12,0x394e5a)
 for(let y=1.4;y<14;y+=1.4)k.box(0,0,.045,y,E(k,0)*2,.045,.09,0x89959f)
 for(const y of [5.4,10.6])for(const s of [-7,0,7])k.box(0,s,.1,y,2.4,s?1:2.8,.16,blue,glassBox)
 for(const y of [0,4.5]){
 k.box(2,-2.6,.13,y+.04,3.9,3.76,.24,blue)
 k.box(2,-2.6,.92,y+3.81,5.4,.59,1.92,red)
 for(const s of [-3.4,-1.8])k.box(2,s,.28,y+2.09,.82,.42,.08,0x29384a)
 k.box(2,3.4,.11,y+.94,1.55,2.1,.16,0x294967,glassBox)
 }
 k.sign(2,3,.24,8.7,'2-24',.95,'#253957')
 k.box(1,0,1.35,3.73,12.2,.71,2.8,red)
 k.sign(1,0,2.8,4.09,'중재적메카노바이오기술융합연구센터',.45,'#fff9ed')
 k.door(1,3.5,.26,{w:3.8,h:3,canopy:0,path:5,approach:13})
 k.box(0,0,1,3.5,5,.65,2,red);k.door(0,0,0,{w:3,canopy:0,main:false})
}
// 118 진수당: 옅은 석재 3층과 가운데 유리 홀, 도로 쪽 깃대
designs[118]=k=>{k.mass(k.p,0,12.6,{all:'travertine/pair/4',0:'travertine/blank',4:'travertine/sparse/4',8:'smoke/cw/4',6:'smoke/cw/4',3:'travertine/wide/4'},{cope:0xd2cab8});const W=E(k,3);strip(k,3,-14,10,.3,12.8,'azure/cwband/4',.4);strip(k,3,W-16,W,0,13.8,'travertine/blank',.6);k.box(3,-2,3,4,20,.8,6,0xd2cab8);k.columns(3,[-10,-2,6],5.2,0,4,.7,0xd2cab8);k.door(3,-2,.4,{w:7,h:3.2,canopy:0,known:true,path:9});for(let i=0;i<5;i++){k.box(3,-22+i*2,17,0,.1,11,.1,0xd8dcdc,pole)}k.sign(3,W-8,.75,11.6,'진수당',1.8,'#5d5344');k.door(9,14,0,{w:4,canopy:2.4});back(k,0,10);strip(k,0,E(k,0)-7,E(k,0)-3,2,11,'azure/slit/4',.2)}
// 119 찬솔관: 분홍 벽돌 3층, 창 위아래로 튀어나온 벽돌 틀
designs[119]=k=>{std(k,12,'terra',{face:'pair',step:3.8,end:'pair',cope:0xa8705c});for(const j of [0,2,3,1]){const W=E(k,j),n=Math.max(1,Math.round(W*2/5.6));for(let i=0;i<n;i++)for(let f=0;f<3;f++){const s=-W+W*2*(i+.5)/n;k.box(j,s,.3,.75+f*3.8,3,.4,.6,0xa86d58);k.box(j,s,.3,3.05+f*3.8,3,.3,.6,0xa86d58)}pipes(k,j,[-W+.6],11.8,0x9aa2a4)}k.mass(k.rect(3,-1,7,.3,-6),0,14.6,'salmon/sparse/3.8',{cope:0xa8705c});gate(k,2,-14,'찬솔관',0xd8bfb3,8,4);back(k,0,10)}
designs[120]=k=>{std(k,12,'peach',{face:'pair',step:3.8,end:'sparse',short:18,cope:0xe0d0c2,band:0xe6d9cc});gate(k,2,4,'창업보육센터',0xe0d0c2,8,4);back(k,0,-6)}
// 121 창조1관: 청록빛 짙은 틀이 네 다리로 서고, 오른쪽은 흰 석재 벽
designs[121]=k=>{
 const T1=0x56666a,W=E(k,8);k.mass(k.p,0,16.4,{all:'silver/pair/4',8:'silver/blank'},{cope:0xd5d7d6});const q=k.rect(8,-W-2,W-13,3,.05);k.mass(q,7.6,17.6,{all:'slate/blank',0:'slate/pair/3.6'},{cope:T1,soffit:T1});k.box(8,(-2-13)/2,3.04,16.4,W*2-11,1.3,.12,T1)
 for(const j of [1,3])k.box(j,0,.05,7.6,E(k,j,q)*2,10,.12,T1,cube,q);for(const y of [7.6,11,14.4,17])k.box(0,0,.12,y,E(k,0,q)*2,1,.14,T1,cube,q);for(let i=0;i<=6;i++)k.box(0,-E(k,0,q)+E(k,0,q)*2*i/6,.12,7.6,.9,9.8,.14,T1,cube,q);for(const s of [-W-1,-W+7.6,-W+16,W-14])k.box(8,s,1.6,0,1.5,7.6,3,T1);strip(k,8,-W+1,W-14,3.8,7.4,'smoke/cwband/3.6',.1)
 for(let i=0;i<5;i++)k.brace(8,W-19+i*1.1,4.2,W-18.4+i*1.1,7.4,2.6,.35,0xe6e7e4);k.box(8,W-6,.1,8.4,5,6.4,.1,0xf0f0ec);k.sign(8,W-6,.2,11.6,'창조관',1.2,'#a8323a');k.sign(8,-W+3,3.25,16.9,'1-44 창조1관',1.4,'#e9ecea');k.open(k.rect(8,-W-2,W-13,3.2,.2));k.door(8,-4,.05,{w:5,h:3,canopy:0,known:true,path:6});back(k,0,8);back(k,1,-6)
}
designs[122]=k=>{std(k,16.4,'granite',{face:'ribbon',step:4,end:'slit',short:16,cope:0xcfccc2});k.mass(k.rect(11,-E(k,11),-E(k,11)+8,1.4,-8),0,19.6,{all:'granite/slit/4'},{cope:0xcfccc2});for(const j of [11,0]){const W=E(k,j);bands(k,j,-W,W,4,16,4,.35,0xcfccc2,.5)}k.box(11,5,2.2,3.6,10,.7,4.4,0xcfccc2);k.columns(11,[.8,9.2],3.8,0,3.6,.7,0xb9b6ac);k.door(11,5,0,{w:5,h:3,canopy:0,known:true,path:7});k.sign(11,2,.15,14.8,'1-45 창조2관',1.4,'#4b5357');k.bridge(k.edge(2).at(-6,0),k.edge(2).at(-6,9),3.4,4.4,3.4,0x9aa4a8);back(k,0,-12);back(k,1,4)}
// 123 체육관: 모래빛 석재 벽 위로 날개처럼 들린 커다란 외쪽지붕
designs[123]=k=>{
 const L=k.edge(6),poly=k.pick(4,5,6,7),hs=[17,12.4,12.4,17];k.mass(k.p,0,9.4,{all:'sand/sparse/4.6',5:'sand/pair/4.6'},{cope:0xcdbb95});const q=k.rect(5,-20,22,-.6,-60),W=E(k,0,q),D2=E(k,1,q)*2
 k.mass(q,9.4,[20.5,11.4,11.4,20.5],{all:'sand/pair/4.6',0:'sand/pair/4.6'},{cope:null,roof:0x8f9a94});
 {const e=k.edge(5,k.p),at=(s,o,y)=>{const [u,v]=e.at(s,o);return [u,k.y0+y,v]},g=new T.BufferGeometry(),A=at(-29,3.4,25),B=at(24.5,3.4,11),C=at(24.5,-62,11),D3=at(-29,-62,25),dn=v=>[v[0],v[1]-1.1,v[2]],tri=[];const Q=(a,b,c,d)=>tri.push(...a,...b,...c,...a,...c,...d);Q(A,B,C,D3);Q(dn(A),dn(D3),dn(C),dn(B));Q(A,dn(A),dn(B),B);Q(B,dn(B),dn(C),C);Q(C,dn(C),dn(D3),D3);Q(D3,dn(D3),dn(A),A);g.setAttribute('position',new T.Float32BufferAttribute(tri,3));g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0x9aa8a0,roughness:.6,metalness:.2,side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;m.userData.idx=k.id;model.add(m);pickables.push(m)}
 for(const s of [-9,14])strip(k,5,s-2.6,s+2.6,.2,s<0?16:12,'smoke/cwband/3.8',.2);for(let i=0;i<6;i++)k.box(5,-20+i*2.4,.1,1.4,.5,5,.12,0x55595a);k.mass(k.rect(5,-38,-20,-.2,-12),0,6,{all:'sand/slit/6'},{cope:0xcdbb95});k.box(5,-30,-3,6,3.4,9,3.4,0xcdbb95);k.door(5,2,0,{w:7,h:3.2,canopy:3.4,known:true,path:12,steps:4});k.sign(5,8,.12,8,'체육관',1.5,'#5d5344');k.door(6,-16,0,{w:4,canopy:2.4});back(k,1,4)
}
designs[124]=k=>{std(k,8.6,'umber',{face:'wide',step:4.2,short:10,cope:0x8b7166,band:0xb39c90});const j=4,e=k.edge(j)
 const arc=(radius)=>Array.from({length:25},(_,i)=>{
 const angle=(i/24-.5)*1.98
 return e.at(-1+radius*Math.sin(angle),radius*Math.cos(angle)-7.24)
 })
 const front=arc(13.24)
 k.mass(arc(12),0,3.97,'smoke/cw/3.91',{round:true,cope:null})
 k.mass(front,3.97,5.65,'wtile/blank',{round:true,cope:WHITE,roof:0xb0aca4})
 k.mass(front,8.67,9.04,'wtile/blank',{round:true,cope:WHITE,soffit:0xe2d2ba})
 for(const i of [3,8,16,21]){
 const [x,z]=arc(12.6)[i]
 k.part(x,z,5.65,.46,3.05,.46,0xe9e0c9,0,pole)
 }
 k.door(4,-1,4.77,{w:4.6,h:3.3,canopy:0,path:8})
 k.sign(4,-1,6.25,4.73,'양이재',.68,'#385375');back(k,1,6);back(k,9,-4)}
designs[125]=k=>{std(k,12.6,'white',{face:'ribbon',step:4,end:'sparse',cope:WHITE,band:0xd8d9d5,pier:[7.4,.45,.35,WHITE]});k.box(3,0,.3,0,3,13,.7,WHITE);gate(k,0,0,'치과대학 3호관',WHITE,10,4.6);back(k,2,-14);back(k,2,16)}
designs[126]=k=>{std(k,8.8,'brick',{face:'wide',step:4.3,cope:0xcdbfb3,end:'pair'});k.box(3,0,2,3.4,12,1.3,4,0x3f4244);k.box(3,3,2.2,0,9,1.1,4,0xc3c1b9);k.door(3,1,0,{w:4,h:2.9,canopy:0,known:true,path:5,steps:4});k.box(3,-6.5,.1,.4,5,3,.12,0xb5b2a8);for(let i=0;i<5;i++)k.box(3,-6.5,.18,.7+i*.55,5,.1,.06,0xc0623a);gate(k,0,6,'의학계열공용관',0xcdbfb3,9,4.2)
 k.sign(3,6,.19,7.56,'12-4',1.18,'#f1ede2',k.p,3.26)
 for(const x of [-11,-6,0,10.8])k.box(3,x,.31,0,.22,8.64,.36,0x803c36);back(k,2,10)}
// 127 치과대학 본관: 갈색 벽돌 4층, 북쪽 흰 아치 현관
designs[127]=k=>{std(k,16.4,'umber',{face:'wide',step:4,end:'sparse',short:18,cope:0x8b7166});strip(k,1,-9,-3,3.8,15.4,'azure/cwband/4',.35);k.box(1,-6,2,3.3,9,1.1,4,WHITE);k.columns(1,[-9.6,-2.4],3.5,0,3.3,.6,WHITE,false);k.door(1,-6,0,{w:4.4,h:2.9,canopy:0,known:true,path:9});for(const j of [1,3])pipes(k,j,[-20,0,20],16.2,0x6d564c);k.door(3,6,0,{w:3.6,canopy:2.2});back(k,3,-22);k.sign(1,14,.12,14.4,'치과대학',1.8)}
designs[128]=k=>{k.mass(k.p,0,7.6,{all:'cream/pair/3.8',2:'cream/wide/3.8'},{cope:0xcdb98f});k.mass(k.rect(3,-8,-1,-1,-12),0,11,'gray/sparse/3.8',{cope:0xb9bcbb});for(const s of [-1,1])k.box(1,3+s*4,6,0,.3,4.2,.3,0x5b6266);{const [x,z]=k.edge(1).at(3,7),g=new T.CylinderGeometry(5,5,12,20,1,true,-.95+Math.PI/2*0,1.9).rotateZ(Math.PI/2).rotateX(-Math.PI/2),m=new T.Mesh(g,new T.MeshStandardMaterial({color:0x6d7d86,side:T.DoubleSide,roughness:.5}));m.rotation.y=k.edge(1).r+Math.PI/2;m.position.set(x,k.y0+.8,z);m.castShadow=true;model.add(m)}k.box(4,4,.12,3.6,20,.7,.2,0xd9963a);k.sign(4,-10,.12,6.4,'1-29',1,'#5d5344');k.door(4,-6,0,{w:3.2,canopy:2,known:true,path:5});for(const s of [2,8,14])k.door(4,s,0,{w:4,h:3.2,canopy:0,main:false});back(k,2,4)}
designs[129]=k=>{k.mass(k.p,0,7.6,{all:'metal/sparse/3.8'},{cope:0x55708c});k.door(2,6,0,{w:3.6,h:3.2,canopy:1.4,known:true,path:4});k.sign(2,-8,.1,6.4,'풍동실험실',.8)}
// 130 학생타운: 베이지 판과 푸른 유리 3층, 모서리를 비스듬히 자른 새 건물과 시계탑
designs[130]=k=>{
 const H=17;k.mass(k.p,0,H,{all:[[4.4,'smoke/shop/4.4'],[H,'travertine/pair/4.2']],1:[[4.4,'smoke/shop/4.4'],[8.6,'travertine/pair/4.2'],[H,'travertine/blank']],2:[[4.4,'smoke/shop/4.4'],[8.6,'travertine/pair/4.2'],[H,'travertine/blank']],0:'travertine/pair/4.2'},{cope:0xd6cfc0})
 const W=E(k,1);strip(k,1,-4,W,9.2,14.6,'sky/cw/2.7',.12);strip(k,2,-E(k,2),12,9.2,14.6,'sky/cw/2.7',.12);strip(k,1,-13,-7,4.4,14,'sky/cwband/4.2',.5);k.box(1,-10,.5,3.8,20,.9,1.4,0xd6cfc0);k.box(1,(W-4)/2,.4,8.4,W+4.6,.7,1,0xd6cfc0);k.box(2,-4,.4,8.4,E(k,2)*2-8,.7,1,0xd6cfc0);k.sign(1,W-6,.2,15.8,'1-7 학생타운',2,'#b5552f');k.door(1,-10,0,{w:6,h:3.2,canopy:3,known:true,path:10});k.door(1,10,0,{w:4.4,h:3,canopy:2});k.door(2,-6,0,{w:4.4,h:3,canopy:2});back(k,5,4);back(k,7,-4)
 land.extra.push(()=>{const [x,z]=k.edge(1).at(14,19),y=level(x,z);part(x,y,z,3.4,.7,3.4,0xb9b6ad);for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;part(x+Math.cos(a)*.7,y+.7,z+Math.sin(a)*.7,.32,14.5,.32,0xa9b0b1)}for(let q=2.6;q<15;q+=2.4)part(x,y+q,z,1.5,.12,1.5,0x8f989b,.4);const g=new T.SphereGeometry(1.25,24,16);register2(x,y+9.6,z,g,0xe9ebe8,0);for(let i=0;i<4;i++)register2(x,y+13+i*.75,z,new T.TorusGeometry(1.25,.07,8,28).rotateX(Math.PI/2),0x8f989b,0)})
}
designs[131]=k=>{
k.mass(k.p,0,7.52,'tan/pair/3.71',{cope:null})
 k.hip(k.p,7.52,2.24,0x5d5753,.34,1.25)
 k.box(0,0,1.25,3.44,6.53,.37,2.5,0xbf9d79)
 k.columns(0,[-2.74,2.74],2.07,0,3.5,.44,0xbf9d79,false)
 k.door(0,0,0,{w:3,canopy:0,path:4})
}
designs[132]=k=>{std(k,16.4,'amber',{face:'wide',step:4,end:'pair',cope:0xe0c9ba,band:0xead9cc});for(const s of [-20,-6,10,20])strip(k,1,s-1.8,s+1.8,0,16.8,'white/pair/4',.35);strip(k,1,-2,4,4,16,'smoke/cwband/4',.3);k.box(1,2,3,3.6,13,1.1,6,0x3a3d3f);k.columns(1,[-3.4,7.4],5.4,0,3.6,.8,0x6d4a40,false);k.door(1,2,0,{w:5,h:3,canopy:0,known:true,path:8});k.sign(1,2,6.05,4.15,'한국기초과학지원연구원',.8,'#e9ecea');back(k,3,-12);back(k,3,16)}
designs[134]=k=>{k.mass(k.p,0,7,{all:'silver/blank',1:'silver/sparse/7'},{cope:0x4f7a9a});k.door(1,0,0,{w:9,h:5,canopy:0,known:true,path:5});k.sign(1,0,.12,6.1,'항공교육실습장',1,'#24569c')}
designs[135]=k=>{k.mass(k.p,0,21,{all:'brick/bays/4.2',3:'skyw/cwband/4.2'},{cope:0xd0d3d3});for(const j of [0,1,2,3])k.box(j,0,.5,20.2,E(k,j)*2+1,1.2,1.2,0xe3e6e6);strip(k,3,-14,-8,0,21.6,'azure/cw/4.2',.6);k.sign(3,4,.2,19,'해상풍력국제공동연구소',1.9,'#24569c');k.door(3,4,0,{w:5,h:3.2,canopy:3,known:true,path:7});back(k,1,8);
 strip(k,1,-12,-3,4.21,20.47,'cobalt/cw/2.02',.61)
}
designs[136]=k=>{k.mass(k.p,0,5.2,{all:'vblue/shop/5.2',4:'smoke/cw/5.2',2:'vblue/pair/5.2'},{cope:0xb9bebe});k.hip(k.p,5.2,1.5,0x8a9296,.45,1.2);k.box(4,5,.3,0,4,3.6,.5,0xb8362f);k.box(4,-3,.2,3.4,12,1,.25,0x3f7fb5);k.sign(4,-3,.4,3.9,'헌혈의집',.9,'#fff');k.door(4,5,.5,{w:2.4,canopy:1.6,known:true,path:5})}
designs[137]=k=>{std(k,16,'white',{face:'ribbon',step:3.9,end:'sparse',short:20,cope:0xd8dad8});strip(k,1,-3,3,.2,16.2,'smoke/cwband/3.9',.3);k.door(1,0,.3,{w:4,canopy:2.6,known:true,path:6});back(k,0,8);k.sign(1,-4,.4,14.6,'비임상센터',1.2,'#3b4347')}
designs[138]=k=>{std(k,12.4,'cream',{face:'wide',step:4,short:10,end:'pair',cope:0xdccfae,band:0xe3d9c0});strip(k,9,-12,12,.1,3.8,'smoke/shop/3.8',.2);k.box(9,0,1.4,3.7,24,.5,2.8,0xb5552f);k.door(9,4,.2,{w:5,h:3,canopy:0,known:true,path:7});k.sign(9,-4,.5,10.6,'후생관',1.6,'#5d5344');k.door(3,4,0,{w:4,canopy:2.4});back(k,10,8)}
designs[139]=k=>{
k.mass(k.p,0,15.5,{all:'russet/ribbon/3.86',4:'cocoa/wide/3.86',6:'cocoa/wide/3.86',5:'teal/cw/1.94',7:'russet/blank'},{cope:0x676264})
 for(const j of [4,6]){
  const W=E(k,j)
  k.fins(j,-W+.25,W-.25,Math.round(2*W/3.75)+1,0,15.5,.19,.48,.37,0xdddbcf)
  bands(k,j,-W,W,3.6,15.3,3.86,.48,0xd8d6cf,.18)
 }
 strip(k,5,-3.97,3.97,3.81,15.63,'teal/cw/1.96',.53)
 k.box(5,0,1.66,3.29,8.41,.81,3.32,0xad9788)
 k.sign(5,0,3.38,3.68,'훈산건지하우스',.64,'#453b38',k.p,5.38)
 k.door(5,0,0,{w:6.2,h:3.13,canopy:0,pairs:2,path:7,known:true,steps:true})
 back(k,2,8)
}

// 이름 없는 건물(추정). 144·146·148·150은 사대부고 자리: 분홍 교사동과 둥근 지붕 체육관
designs[140]=shed('metal',6,0x6f8f8a);designs[141]=k=>{
k.mass(k.p,0,4.23,'mint/wide/4.22',{cope:0x97a660})
 k.box(1,0,.54,3.64,E(k,1)*2,.81,1.19,0x8c9f50)
 k.sign(1,2,.75,4.11,'3-6',.59,'#f5f3ef')
 k.door(1,0,.13,{w:3.22,canopy:0,path:4})
}
designs[142]=k=>{k.mass(k.p,0,7.4,{all:'cream/pair/3.6'},{cope:0xcdbb95});k.door(5,4,0,{w:3,canopy:1.8,path:4})}
designs[143]=shed('paint',4.6,0x5f7f93);designs[145]=shed('metal',5,0x8a9a9f);designs[147]=k=>{k.mass(k.p,0,4.2,{all:'brick/pair/4.2'},{cope:0x9a7468});k.door(1,0,0,{w:2.6,canopy:1.4,path:4})}
designs[144]=k=>{std(k,8,'cream',{face:'wide',step:3.9,short:8,cope:0xe2dac6});k.door(0,-6,0,{w:4,canopy:2.4,path:5});back(k,4)}
designs[146]=k=>{std(k,15.4,'blush',{face:'wide',step:3.8,short:10,end:'pair',cope:0xe6d3cb,band:0xecdcd5,pier:[7.8,.45,.3,0xecdcd5]});strip(k,7,-5,3,0,16.6,'cream/pair/3.8',.4);k.box(7,-1,2.2,3.3,11,.8,4.4,0xe6d3cb);k.columns(7,[-5.6,3.6],3.9,0,3.3,.5,0xe6d3cb,false);k.door(7,-1,.4,{w:4.6,h:2.9,canopy:0,path:7});k.door(3,0,0,{w:3.4,canopy:2});back(k,13,-20);back(k,13,16)}
designs[148]=k=>{k.mass(k.p,0,4.4,{all:'cream/wide/4.4'},{cope:0xe2dac6});k.door(4,0,0,{w:3,canopy:1.6,path:4})}
designs[149]=k=>{std(k,7.6,'peach',{face:'pair',step:3.7,short:10,cope:0xe0d0c2});k.door(5,0,0,{w:3,canopy:1.8,path:4});back(k,1)}
designs[150]=k=>{const W=E(k,1),L=E(k,0)*2;k.mass(k.p,0,9,{all:'white/pair/9',0:[[5.4,'white/blank'],[9,'azure/cwband/3.6']],2:[[5.4,'white/blank'],[9,'azure/cwband/3.6']]},{cope:null});{const R=W*1.25,a=Math.asin((W+.6)/R),g=new T.CylinderGeometry(R,R,L+1.2,28,1,true,-a,a*2).rotateX(-Math.PI/2),e=k.edge(1),[x,z]=k.mid,m=new T.Mesh(g,new T.MeshStandardMaterial({color:0xb5bdc0,side:T.DoubleSide,roughness:.45,metalness:.3}));m.rotation.y=e.r;m.position.set(x,k.y0+9-Math.cos(a)*R,z);m.castShadow=true;m.userData.idx=k.id;model.add(m);pickables.push(m);const s=new T.Shape();s.moveTo(-W,0);for(let i=0;i<=16;i++){const t=-W+W*2*i/16;s.lineTo(t,Math.sqrt(R*R-t*t)-Math.cos(a)*R)}s.lineTo(W,0);for(const o of [0,-L]){const f=new T.Mesh(new T.ShapeGeometry(s),new T.MeshStandardMaterial({color:0xe4e4df,side:T.DoubleSide}));const [u,v]=e.at(0,o);f.rotation.y=e.r;f.position.set(u,k.y0+9,v);model.add(f)}}k.box(1,0,2,3.4,12,.6,4,0xd8dad8);k.door(1,0,0,{w:6,h:3,canopy:0,path:7});back(k,2,10)}
designs[166]=k=>{k.open(k.p);const W=E(k,0);k.mass(k.p,3.4,3.8,'silver/blank',{cope:null,soffit:0xd8dad8,roof:0x9fb5bd});for(const j of [0,2])k.columns(j,Array.from({length:8},(_,i)=>-W+1+i*(W*2-2)/7),-.4,0,3.4,.22,0x8f989b);k.enter(0,0,0,{path:0})}
designs[167]=k=>{k.mass(shrink(k.p,.96),0,5,{all:'wtile/pair/5'},{cope:0xd8dad8});k.door(2,0,0,{w:2.8,canopy:1.6,path:3})}
designs[169]=k=>{k.mass(k.p,0,1.2,'granite/blank',{cope:GRAN});const [x,z]=k.mid;part(x,k.y0+1.2,z,1,3.8,.7,0xa9a8a2,.4);part(x,k.y0+5,z,1.2,.4,.9,0xbdbbb4,.4);k.enter(0,0,0,{path:1})}
designs[170]=k=>{shed('metal',4.4,0x4f7a9a)(k)};designs[171]=shed('paint',3.4,0x7f8f9a);designs[172]=k=>{k.mass(k.p,0,3.4,{all:'metal/sparse/3.4'},{cope:0x7f8f9a});k.door(1,0,0,{w:2.4,canopy:0,path:2})}
designs[173]=shed('paint',4.2,0x8a5548)
for(const [i,h,m,c] of [[175,5,'metal',0x5f8a8f],[176,3.4,'paint',0x4f7a9a],[177,3,'metal',0x8a9a9f],[178,3.4,'paint',0x4f7a9a],[179,4.4,'metal',0x7f8f9a],[180,3.6,'paint',0x8a5548],[181,3.6,'metal',0x5f8a8f],[182,3.4,'paint',0x7f8f9a],[183,3.2,'metal',0x4f7a9a]])designs[i]=shed(m,h,c)
// 농장 비닐하우스와 연동온실
designs[184]=k=>glasshouse(k,1,2.6,1.6,2);designs[185]=k=>glasshouse(k,0,2.6,1.6,2);designs[186]=k=>glasshouse(k,1,2.8,1.6,2);designs[187]=k=>glasshouse(k,1,2.8,1.6,3);designs[188]=k=>glasshouse(k,1,3.6,1.9,5);designs[189]=k=>glasshouse(k,0,3,1.7,4)
}
