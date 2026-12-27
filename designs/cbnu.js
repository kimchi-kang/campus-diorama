// 충북대학교 개신캠퍼스. 카카오 로드뷰(대부분 2026년 10월, 일부 2011·2023년)를 보고 적었다.
// 나무에 가리거나 길이 없는 면, 이름 없는 98~154번 대부분은 위성 윤곽과 옆 건물 재료로 추정했다.
{
const {E,holes,strip,bands,piers,pipes,stilts}=kit
const WHITE=0xe8e7e2,GRAN=0xcbc8c0,CONC=0xbdbab1,CREAM=0xe2dcc9,DARK=0x4a5054,LINT=0xdedbd2
land.forecourts.push([93,8,10,12,42])
land.hedge=.6;land.sign='#a3123f';land.avenue=9;land.bloom=[0xa8506a,0xbd6a8e,0x9d4a5c,0xc295b0]
land.dirt={74:1};land.court={1:[0xcf8a55,0xd39f6b],2:[0xcf8a55,0xd39f6b],4:[0xd08a3e,0xd59a55],5:[0x3f5f94,0x4a6f6a],6:[0x8d7a9c,0x94869c],7:[0xa08c86,0xa3948c]}
D.areas.push(['pitch',[[-88,-50],[88,-50],[88,50],[-88,50]].map(([a,b])=>[466+a*.807-b*.59,208+a*.59+b*.807]),'running']);stadium(D.areas.length-1,58)
land.rise={36:[1.6,'grass'],41:[1.5,'grass'],66:[1.5,'grass'],59:[.8,'grass'],55:[.8,'grass'],35:[1.4,'grass'],34:[.8,'grass'],89:[.6,'grass'],38:[.8,'grass'],62:[1.2,'boulder'],87:[.8,'boulder'],6:[1,'grass']}
// 충북대학교 정문(2026.10 로드뷰 두 지점으로 측정): 위로 갈수록 넓어지는 14m 석재 주탑, 양옆 8.5m 보조탑, 좌우의 긴 교명벽
land.gateZones.push([-326,-466,24],[-350,-471,12])
land.extra.push(()=>{
 const g=gateFrame(-325.9,-466.4,Math.PI),S=masonry('ashlar',0xd3c3a4)
 g.apron({u:[-19,34],v:[-9,24],roads:[[-9.6,10.8]],side:'#c3c0b9',draw:p=>{p.hatch([[-.9,3.6],[1.7,3.6],[4.4,17],[-1.6,17]]);for(const a of [-5.4,6.2])p.line([a,-9],[a,16],'#f1efe8',.14,[3,4]);p.fill(-9.6,10.8,18.5,23,'#57585a');p.zebra(-9.5,10.7,18.5,23,'#efede6','#e2b02c')}})
 // 주탑: 정면과 옆면이 모두 위로 벌어진다
 g.put(.4,0,0,3.6,.28,7,0xbdb8ae);g.put(.4,0,.26,3.1,.1,6.4,0x7d9a4a)
 g.shape([[-.95,-.5],[.95,-.5],[1.6,14],[-1.6,14]],{u:.4,depth:1.5,skin:S})
 for(const f of [false,true]){
  const v=f?-.8:.8
  g.put(.4,v,10.9,1.3,1.3,.1,0xf3eee6,ball)
  g.shape([[-.42,.42],[.42,.42],[.42,-.05],[0,-.5],[-.42,-.05]],{u:.4,v:f?-.89:.89,y:11.5,depth:.06,skin:plain(0x7d1f3c,.5,.1)})
  g.label(.4,v,9.75,2.05,.85,'cbnu',{mode:'channel',color:'#b3173f',mainPx:260,weight:800,track:.02,depth:.08,flip:f})
 }
 // 보조탑
 for(const u of [-11.2,12.4])g.shape([[-.85,-.5],[.85,-.5],[1.02,8.5],[-1.02,8.5]],{u,depth:1.3,skin:S})
 // 왼쪽 벽: 전광판이 얹히고 끝에 사각 개구부
 g.shape([[-4.9,-.5],[4.9,-.5],[4.9,5.6],[2.9,5.6],[2.9,3.6],[-4.9,3.6]],{u:-20.5,v:-1,depth:1.2,skin:S,holes:[[[2.6,.02],[3.9,.02],[3.9,2.9],[2.6,2.9]]]})
 g.put(-21.6,-.9,3.6,7.6,2,.7,0x20262c)
 for(const f of [false,true])g.label(-21.6,f?-1.28:-.52,4.6,7.2,1.7,'충북대학교',{mode:'led',sub:'CHUNGBUK NATIONAL UNIVERSITY',bg:'#122c6b',color:'#ffffff',subColor:'#a9c8ff',mainPx:112,subPx:38,flip:f})
 // 오른쪽 벽: 자주색 방패 교표와 교명, 뒤로 갈수록 뚫린 문틀 두 칸
 const P=[[-8.6,-.5],[8.6,-.5],[8.6,3.8],[-8.6,3.8]]
 g.shape(P,{u:24.4,v:5,depth:1.1,skin:S,holes:[[[1.1,1.5],[4.4,1.5],[4.4,2.9],[1.1,2.9]],[[5.1,.02],[7.5,.02],[7.5,2.9],[5.1,2.9]]]})
 g.shape([[-.95,.7],[.95,.7],[.95,-.2],[0,-1.05],[-.95,-.2]],{u:18.3,v:5.6,y:2.3,depth:.12,skin:plain(0x8e1b3a,.5,.2)})
 g.label(21.7,5.57,2.4,4.6,1.2,'충북대학교',{mode:'channel',sub:'CHUNGBUK NATIONAL UNIVERSITY',color:'#4a4340',subColor:'#5a524c',mainPx:128,subPx:36,track:.06})
 g.put(27,5.58,.55,1.9,.75,.06,0x24407a)
 g.label(24.6,5.62,4.45,11,1.15,'충북대학교',{mode:'plaque',bg:'#f4e6ec',color:'#8e1b3a',mainPx:150})
 g.flags(19.5,-7,[0xf5f5f2,0x8e1b3a,0x2c6db0],3)
 // 차선 분리봉과 노란 사선 분리대
 g.cones(1.4,4.5,3.2,17,7);g.cones(-.6,4.5,-.9,17,7)
 // 정문 옆 큰길 버스정류장
 g.busStop(39,3.5,'충북대학교 정문',0x8e1b3a)
 g.register('충북대학교 정문',14,30)
})
const gate=(k,j,s,name,color=GRAN,w=9,d=4.5)=>{k.porch(j,s,0,{w,d,h:3.5,color,text:name});k.door(j,s,0,{w:Math.min(5,w-2.4),h:2.9,canopy:0,known:true,path:6})}
const back=(k,j,s=0)=>k.door(j,s,0,{w:3,canopy:1.8,main:false})
const zigzag=(k,j,s,h,color=WHITE,w=6.4,step=3.7,d=3)=>{
 for(let y=step;y<h-.5;y+=step){k.box(j,s,d/2,y-.2,w,.25,d,CONC);k.box(j,s,d,y,w,1.1,.18,color);for(const a of [-1,1])k.box(j,s+a*w/2,d/2,y,.18,1.1,d,color)}
 let left=1;for(let y=0;y<h-step;y+=step){k.brace(j,s-left*(w/2-.6),y+.7,s+left*(w/2-.6),y+step+.7,d+.06,.9,color);left=-left}
 for(const a of [-1,1])k.box(j,s+a*(w/2-.2),d-.2,0,.4,h,.4,color)
 k.box(j,s,d/2,h-.2,w+.5,.35,d+.5,color)
}
// 층마다 흰 난간판이 튀어나온 옥외 비상계단실(개성재·청운관·학연산 공동교육관 끝벽)
const loggia=(k,j,s,w,h,step=3.5,d=1.7,color=WHITE)=>{k.box(j,s,.06,0,w,h,.2,0x54524e);for(let y=step;y<h-1;y+=step){k.box(j,s,d/2,y-.25,w,.25,d,CONC);k.box(j,s,d,y-.25,w,1.35,.16,color)}for(const a of [-1,1])k.box(j,s+a*w/2,d/2,0,.24,h,d,color)}
// 충북대 표준 벽돌동: 어두운 벽돌에 옆으로 긴 창, 창 위 흰 인방, 끝벽은 막힘
const brk=(k,h,mat,ends=[],{face='wide',step=3.8,lint=true,end='blank',cope=0xb9a79a,more={}}={})=>{
 const f={all:`${mat}/${face}/${step}`};for(const j of ends)f[j]=`${mat}/${end}/${step}`;k.mass(k.p,0,h,{...f,...more},{cope})
 if(lint)k.p.forEach((_,j)=>{const W=E(k,j);if(W<5||ends.includes(j))return;bands(k,j,-W+.5,W-.5,step-.35,h-.6,step,.14,LINT,.16)})
}
// 0 학군단: 3층 갈색 벽돌, 양 끝은 흰 판 마감, 어두운 처마 현관
designs[0]=k=>{brk(k,11.4,'salmon',[],{more:{0:'paint/sparse/3.8',2:'paint/sparse/3.8'}});for(const s of [-12.4,12.4])strip(k,1,s-2,s+2,0,11.5,'paint/pair/3.8',.2);strip(k,1,6,11,9.4,11.6,'paint/blank',.25)
 k.box(1,-1,2.2,3.1,8,.35,4.4,0x3d3a38);k.columns(1,[-4.6,2.6],3.9,0,3.1,.4,0x8f5a48,false);k.box(1,-1,.3,5.3,12,1.3,.2,0xc9b069);k.sign(1,-1,.45,5.95,'육군 ROTC',.95,'#6a5320');k.door(1,-1,0,{w:4,h:2.8,canopy:0,known:true,path:6,steps:1});back(k,5)}
// 1 NH관: 흰 기단 위로 유리 상자가 튀어나오고 북쪽 모서리에 회색 승강기탑
designs[1]=k=>{
 k.mass(k.p,0,5,{all:'paint/sparse/5',3:'paint/slit/5'},{cope:0xd5d7d6});const b=k.rect(2,-26,27.3,1.4,-19);k.mass(b,5,15.4,{all:'silver/blank',0:'skyw/cw/3.4',3:'silver/blank',1:'silver/slit/3.4'},{cope:0xd5d7d6,soffit:0xd8d8d4});k.mass(k.rect(3,5,13.6,.3,-9),0,16,'gray/blank',{cope:0xc3c6c6})
 for(let i=0;i<7;i++)k.box(3,-9+(i%4)*2.1,1.5,7+Math.floor(i/4)*3.4,.4,2.4,.1,0x3e5c70);k.box(2,18,1.7,9,4,4,.6,0x2f6f8e,glassBox)
 k.sign(3,-3.4,1.6,14.1,'E3-1',1.4,'#1c4f8f');strip(k,3,-10,3,.3,3.6,'smoke/shop/3.4',.12);k.box(3,-3.5,.9,3.6,13,.4,1.6,0x2b6cab);k.sign(3,-3.5,1.75,3.8,'NH농협은행',.5,'#fff');k.door(3,-3,.15,{w:3.4,h:2.7,canopy:0,known:true,path:5});k.door(2,-10,0,{w:4,canopy:2.4});back(k,0,10)
}
const lodge=(k,h,ends,j,s,name)=>{const f={all:'salmon/dorm/3.2'};for(const e of ends)f[e]='salmon/blank';k.mass(k.p,0,h,f,{cope:0xb99480});for(const e of ends)if(E(k,e)>3.4)loggia(k,e,0,3.4,h,3.2,1.4);k.p.forEach((_,i)=>{const W=E(k,i);if(W>8)bands(k,i,-W,W,3.2,h-1,3.2,.12,0xe3cdbb,.18)});gate(k,j,s,name,0xd9cfc2,6,3.2)}
designs[2]=k=>{k.mass(k.p,0,7.6,{all:'orange/pair/3.7',8:'orange/ribbon/3.7'},{cope:null,eave:.5,eaveColor:0x8b7466});gate(k,1,-8,'개성재 관리동',0xd9cfc2,7,3.4);back(k,8,6);k.box(1,6,2,0,3.4,3,.2,0x4b5053)}
designs[4]=k=>{lodge(k,16.6,[7,11],10,-6,'개척관');back(k,0,4)}
designs[75]=k=>{lodge(k,16.6,[6,0],5,0,'정의관');back(k,7,6);
 strip(k,6,-1.3,1.3,0,16.2,'smoke/cw/3.24',.18)
 for(let y=1.9;y<16;y+=3.27)k.box(6,0,.55,y,2.98,1.39,1.2,0xd9d4c7)
}
designs[84]=k=>{lodge(k,16.6,[3,7],0,4,'진리관');back(k,6,-6)}
// 3 개신문화관: 화강석 공연장. 남동쪽에 창 없는 무대탑이 솟는다
designs[3]=k=>{
 k.mass(k.p,0,12.4,{all:'granite/blank',4:'granite/pair/4',0:'granite/slit/4',14:'granite/sparse/4',10:'granite/sparse/4'},{cope:GRAN});const t=k.rect(7,-16.6,15.6,.2,-20);k.mass(t,0,21,'granite/blank',{cope:GRAN});const W=E(k,0)
 for(const y of [5.2,10.4,15.6]){k.box(0,0,.04,y,32,.06,.06,0x9b978e,cube,t)}strip(k,0,-12,12,.2,8.4,'smoke/cw/4',.2);k.box(0,0,3.2,8.6,30,1.2,7,GRAN);k.columns(0,[-13,-6.5,6.5,13],6,0,8.6,.9,GRAN);k.door(0,0,.25,{w:9,h:3.2,canopy:0,known:true,path:12,steps:1});k.sign(0,0,6.75,9.2,'개신문화관',1.1,'#3e3a36')
 k.door(4,8,0,{w:4,canopy:2.4,main:false});k.door(14,0,0,{w:4,canopy:2.2,main:false});k.sign(4,-15,.1,10.8,'E2',1.6,'#4b4843')
}
// 5 건설공학관(E8-3): 짙은 벽돌 4층, 북동쪽은 1층 필로티
designs[5]=k=>{
 const b=stilts(k,7,3.6,4,8,0x5b4a44,'smoke/cw/3.6',.9);k.mass(b,0,3.8,{all:'cocoa/wide/3.8',7:'smoke/shop/3.6',0:'cocoa/blank',4:'cocoa/blank'},{cope:null});k.mass(k.p,3.8,15.8,{all:'cocoa/wide/3.9',0:'cocoa/sparse/3.9',4:'cocoa/sparse/3.9',7:'cocoa/punch/3.9'},{cope:0x6d5a52})
 for(const j of [6,5,3,2]){const W=E(k,j);bands(k,j,-W+.6,W-.6,3.8,15,3.9,.12,LINT,.14)}strip(k,6,E(k,6)-7,E(k,6),0,16.6,'cocoa/sparse/3.9',.5);k.sign(7,-E(k,7)+7,.12,14.2,'E8-3',1.5,'#e8e4da')
 k.enter(7,2,-3.9,{known:true,path:8});k.door(7,2,-3.9,{w:5,h:2.9,canopy:0,known:true,path:8});k.door(6,6,0,{w:3.6,canopy:2.2});k.door(5,-20,0,{w:3.4,canopy:2,main:false});back(k,3,10)
}
// 6 경영대학: 붉은 벽돌 5층 본관 + 낮은 벽돌 별동
designs[6]=k=>{
 k.mass(k.pick(0,1,2,3,4,5,6,7,8,9,10,11,18,19,20),0,18.4,{all:'brick/ribbon/3.7',0:'brick/sparse/3.7',9:'brick/sparse/3.7',4:'brick/blank'},{cope:0x9a7468});k.mass(k.pick(11,12,17,18),0,6.4,{all:'brick/sparse/3.4'},{cope:0x9a7468});k.mass(k.pick(13,14,15,16),0,8,{all:'brick/blank',0:'brick/slit/8',2:'brick/slit/8'},{cope:0x9a7468})
 for(const j of [8,6]){const W=E(k,j);bands(k,j,-W,W,3.7,15,3.7,.24,0xa5806f,.3);piers(k,j,7.2,.6,.3,18.2,0x8f665a)}
 gate(k,8,4,'경영대학',0xb79a8b,11,5);k.door(6,-4,0,{w:3.6,canopy:2.2,main:false});k.door(13,3,0,{w:3,canopy:1.6,main:false});back(k,10,6);k.sign(8,-16,.3,16.9,'N13',1.7)
}
// 고층 기숙사: 흰 벽과 노란·주황 벽돌이 층 묶음으로 번갈아 놓이고 가운데 유리 계단실
const tower=(k,poly,h,{base=0,low='paint/pair/3.4',a='sand',glass=[],step=3.1,shift=0}={})=>{
 const lay=j=>{const r=[];let y=base||6.8;if(!base)r.push([6.8,low]);for(let i=0;y<h-.1;i++){const t=Math.min(h,y+step*4);r.push([h-t<step?h:t,`${(j+i+shift)%3?a:'paint'}/dorm/${step}`]);y=r.at(-1)[0]}return r}
 const f={};poly.forEach((_,j)=>f[j]=lay(j));k.mass(poly,base,h,f,{cope:WHITE});for(const [j,s,w] of glass)strip(k,j,s-w/2,s+w/2,base||.2,h+1,'aqua/cw/3.1',.35,poly)
}
designs[7]=k=>{tower(k,k.p,36,{a:'peach',glass:[[12,0,5]],shift:1});k.crown(k.rect(12,-5,5,-1,-9),36,3.4,.4,0x6f8ca0,3);gate(k,2,2,'계영원',WHITE,8,4);back(k,9)}
// 8 공대공학관(E8-7): 갈색 벽돌 4층, 서쪽 끝에 창 없는 벽돌탑과 둥근 유리 계단
designs[8]=k=>{
 brk(k,15.4,'cocoa',[1,5],{step:3.8});const t=k.rect(0,-6.4,1.4,.3,-9);k.mass(t,0,20.6,'cocoa/blank',{cope:0x6d5a52});k.drum(k.edge(0).at(3.2,.2),2.2,2.2,.4,14.4,'smoke/cw/3.6',{sides:24,cope:0x6d5a52})
 gate(k,3,18,'공과대학 공대공학관',0xb09c90,10,5);k.door(0,-3,.35,{w:3,canopy:1.8,main:false});back(k,6,-8);k.door(9,-8,0,{w:3.6,canopy:2,main:false});k.sign(6,12,.12,14,'E8-7',1.4)
}
// 9 공동실험실습관(N11): 가운데 위쪽이 막힌 벽돌 상자로 튀어나온 본관
designs[9]=k=>{
 k.mass(k.p,0,16.4,{all:'brick/ribbon/3.8',4:'brick/sparse/3.8',0:'brick/sparse/3.8'},{cope:0x8f675b});const c=k.rect(7,-11,11,1.2,-10);k.mass(c,12.4,20.6,{all:'brick/blank'},{cope:0x8f675b});strip(k,7,-3.5,3.5,3.6,12.4,'smoke/cwband/3',.1)
 for(const j of [5,9,3,1]){const W=E(k,j);bands(k,j,-W,W,3.8,16,3.8,.22,0xa27c6e,.3)}k.sign(5,-3,.3,14.8,'N11 공동실험실습관',1.4,'#ece8df');k.door(7,0,0,{w:5,h:3,canopy:2.8,known:true,path:6});back(k,1,-8);back(k,3,6)
}
// 10 공학관(E8-1): 짙은 벽돌 ㄴ자 4층, 유리 연결통로로 건설공학관과 이어진다
designs[10]=k=>{brk(k,15.4,'cocoa',[0,3],{step:3.8,more:{5:'cocoa/slit/3.8',6:'cocoa/slit/3.8'}});gate(k,4,-14,'공과대학 1호관',0xb09c90,11,5);k.door(4,20,0,{w:3.4,canopy:2,main:false});k.door(7,4,0,{w:3.4,canopy:2,main:false});back(k,2,8);back(k,1);k.sign(4,28,.12,14,'E8-1',1.5)}
// 11 공과대학 4호관(E8-8): 붉은 벽돌 3층, 흰 인방, 1층 위 검은 띠와 큰 글씨
designs[11]=k=>{brk(k,12,'brick',[],{step:3.9,cope:0x8a6256});strip(k,0,-E(k,0),-E(k,0)+15,3.9,5.8,'darkmetal/blank',.25);k.sign(0,-9,.14,11,'공과대학 4호관',1.2,'#f2efe8');k.sign(1,0,.14,10.9,'공과대학 4호관',1.1,'#f2efe8');k.box(0,4,2.2,3.2,9,.4,4.4,WHITE);k.columns(0,[0,8],3.9,0,3.2,.4,WHITE,false);k.door(0,4,0,{w:4.2,h:2.8,canopy:0,known:true,path:6});k.door(1,-4,0,{w:3,canopy:1.8});back(k,2,10)}
// 12 과학기술도서관(S1-7): 노란 띠 위 유리 상자를 은색 세로 핀이 감싼다
designs[12]=k=>{
 k.mass(k.rect(0,-9,9,-1.6,-16.6),0,4,{all:'smoke/shop/4'},{cope:null});k.mass(k.p,4,14.4,{all:'smoke/cw/3.4'},{cope:0xc9cccd,soffit:0xe3e1da})
 for(let j=0;j<4;j++){const W=E(k,j);k.box(j,0,.35,4,W*2+.7,1.5,.7,0xd9bc2f);k.box(j,0,.5,14,W*2+1,.5,1,0xc4c8c9);for(let i=0;i<=22;i++){const s=-W+i*W*2/22;k.box(j,s,.75,5.6,.09,8.4+(i*7%4)*.0,.4,i%3?0xbfc5c6:0xe2e5e4)}}
 k.columns(2,[-8,-2.7,2.7,8],-.7,0,4,.45,0xd8d8d4);k.columns(0,[-8,8],-.7,0,4,.45,0xd8d8d4);k.sign(2,-3,1.05,12.4,'과학기술도서관',1.2,'#3b4a52');k.enter(2,0,-1.6,{known:true,path:6});k.door(2,0,-1.55,{w:4.4,h:3,canopy:0,known:true,path:6});back(k,0)
}
// 13 구학생회관(S14): 흰 5층, 북서쪽 언덕 위. 끝벽에 회색 옥외계단
designs[13]=k=>{k.mass(k.p,0,19,{all:'paint/pair/3.7',2:'paint/sparse/3.7',0:'paint/sparse/3.7'},{cope:WHITE});for(const j of [1,3]){piers(k,j,6.5,.5,.4,19,WHITE);bands(k,j,-E(k,j),E(k,j),3.7,18,3.7,.35,0xd8d8d3,.4)}zigzag(k,2,-3,18.4,0xb9bcbb,6.5,3.7,3);k.box(1,0,2.4,3.4,26,.5,4.8,0xc9c9c4);k.columns(1,[-12,-6,0,6,12],4.4,0,3.4,.5,0xc9c9c4);k.door(1,-3,0,{w:5,h:3,canopy:0,known:true,path:7});k.sign(1,-3,4.9,3.65,'학생회관',.6);k.sign(1,-12,.5,17.6,'S14',1.6,'#1c4f8f');back(k,3,8)}
// 14 국제교류본부 3호관(N9): 붉은 벽돌 2층, 겹아치 현관과 아치창
designs[14]=k=>{
 k.mass(k.p,0,8.8,{all:'orange/pair/4.1',1:'orange/sparse/4.1',3:'orange/sparse/4.1'},{cope:0x9b5b45});for(const j of [0,2])pipes(k,j,[-15,-9.6,-4.4,1,11.6],8.8,0x8b5140)
 const arch=(s,y,r,h,color,out)=>{k.box(0,s,out,y,r*2,h,.12,color);const e=k.edge(0).at(s,out);part(e[0],k.y0+y+h-r,e[1],r*2,r*2,.12,color,k.edge(0).r,(()=>{const g=new T.CylinderGeometry(.5,.5,1,28);g.rotateX(Math.PI/2);return g})())}
 for(const [w,c] of [[3.1,0x99523d],[2.7,0xa9634c],[2.3,0x7f4433]])arch(6,0,w,1.7+(3.1-w)*.2,c,.1+(3.1-w)*.12);k.door(0,6,.32,{w:3.2,h:2.5,canopy:0,known:true,path:5,steps:4});arch(6,4.9,1.5,1.3,0x55707c,.12)
 k.sign(0,6,.2,8.05,'N9',1.5,'#dcdcd8');k.box(0,6,.25,4.75,6,.8,.12,0xc2185b);k.sign(0,6,.34,5.15,'국제교류본부 3호관',.75,'#fff');back(k,2,6)
}
// 15 국제교류원(N10 별관): 화강석 3층. 북서쪽 모서리는 둥근 유리와 넓은 캐노피 계단
designs[15]=k=>{
 k.mass(k.p,0,12.8,{all:'granite/pair/4.1',3:[[7.6,'granite/sparse/3.8'],[12.8,'granite/punch/5']],4:'granite/sparse/4.1'},{cope:GRAN});for(const s of [4,-3,-10])k.box(3,s,.05,0,5,6.2,.1,0x4d4a46)
 k.arcade(3,-14,8,3,7.6,.9,.35,GRAN,{pier:1.6,flat:.45,head:.9});strip(k,4,-7,8.8,5.4,11.8,'sky/cwband/3',1);strip(k,5,-4,4.6,5.4,11.8,'sky/cwband/3',1);k.box(4,1,2.6,4.3,18,1,6.4,GRAN);k.box(5,-1,2.2,4.3,12,1,5,GRAN);k.columns(4,[-6.6,1.2,8.6],5,0,4.3,.9,0xb5b0a6)
 k.deck(k.rect(4,-8,9,5.6,0),.9,0xc2beb4);k.stairs(4,-8,9,5.6,6,0xc9c5bb,.34);strip(k,4,-5,7,.9,4.3,'smoke/cw/3.4',.1);k.door(4,1,.2,{w:6,h:3,y:.9,canopy:0,known:true,path:9});k.sign(4,1,5.85,4.8,'대학본부',.8,'#4a4640');bands(k,1,-20,20,4.2,12,4.1,.25,0xd8d5cc,.35);k.door(1,14,0,{w:4,canopy:2.4,main:false});k.door(2,0,0,{w:3.4,canopy:2,main:false})
}
// 25 대학본부(N10): 화강석 9층 탑. 남서쪽 끝벽은 가운데 세로 창 한 줄만 있다
designs[25]=k=>{
 k.mass(k.p,0,35,{all:'granite/wide/3.8',2:'granite/blank',0:'granite/sparse/3.8'},{cope:GRAN});strip(k,2,-1.6,1.6,1,33.6,'granite/slit/3.8',.12);for(const s of [-E(k,2)+.5,E(k,2)-.5])k.box(2,s,.2,0,1,35.2,.6,GRAN);for(const j of [1,3]){k.box(j,0,.2,34,E(k,j)*2,1.1,.6,GRAN);pipes(k,j,[-12.5,12.5],35,0x8d9294)}
 k.mass(k.rect(1,-12,12,-5,-15),35,38.6,'granite/blank',{cope:GRAN});k.box(3,0,2.4,3.6,11,.6,4.8,GRAN);k.columns(3,[-4.8,4.8],4.3,0,3.6,.6,GRAN);k.door(3,0,0,{w:5,h:3,canopy:0,known:true,path:7});k.door(1,6,0,{w:4,canopy:2.4,main:false});k.sign(1,-14,.2,32.6,'충북대학교',2.4,'#a3123f');k.sign(2,0,.35,33.9,'N10',1.1)
}
// 16 글로컬교육스포츠센터(E4-1): 새 붉은 벽돌 4층, 1층에 두 층 높이 문틀
designs[16]=k=>{
 const hall=k.notch(8,-14,14,3.6)
 k.mass(hall,0,5.6,{all:'brick/pair/5.6',10:'brick/shop/5.6'},{cope:null})
 k.mass(k.p,5.6,16.4,{all:'brick/grid/5.4',1:'orange/ribbon/5.4',4:'brick/sparse/5.4',5:'brick/sparse/5.4'},{cope:0x794135})
 for(const s of [-14,-7,0,7,14]){
  k.mass(k.rect(8,s-.81,s+.81,.26,-2.3),0,5.6,'brick/blank',{cope:null})
  for(const x of [s-.61,s+.61])k.box(8,x,.29,0,.16,16.2,.21,0x934b34)
 }
 for(const s of [-10.5,-3.5,3.5,10.5]){
  k.box(8,s,.09,5.3,5.5,.34,.24,0x7c3929)
  for(const y of [6.1,11.5])k.frame(8,s-2.88,s+2.88,y,4.3,.17,.19,.1,0x88412e)
 }
 for(const [j,s,w] of [[0,-E(k,0)+8,6]])k.frame(j,s-w/2,s+w/2,0,5.4,.7,.7,.35,0x8f4e3b);k.sign(0,-E(k,0)+14,.35,15,'E4-1 글로컬교육스포츠센터',1.5,'#ecebe6',k.p,16);k.door(8,-3.5,-3.56,{w:4.4,h:3,canopy:0,known:true,path:8});k.door(0,-10,0,{w:5,canopy:2.4});k.door(0,24,0,{w:4,canopy:2,main:false});back(k,2,8);k.crown(k.rect(8,2,12,-3,-12),16.4,2.4,.18,0xb7bcbe,4)
;
 k.open(k.rect(8,-14,14,.3,-3.42))
}
// 17 나이팅게일관(간호대): 크림색 기단과 갈색 벽돌 띠, 둥근 모서리에 파란 유리
designs[17]=k=>{k.mass(k.p,0,15.4,{all:[[4,'umber/pair/4'],[15.4,'umber/ribbon/3.8']],1:[[4,'umber/blank'],[15.4,'umber/sparse/3.8']]},{cope:CREAM});for(const j of [0,3,4])bands(k,j,-E(k,j),E(k,j),4,15,3.8,.3,CREAM,.5);const c=k.edge(4).at(2,-4.4);k.drum(c,6.4,6.4,0,17.4,'cream/cwband/3.8',{sides:36,cope:CREAM});k.drum(c,6.55,6.55,12,15.4,'cblue/cw/3.4',{sides:36,cope:null});gate(k,0,10,'간호대학 나이팅게일관',CREAM,11,5);back(k,3,-6);k.door(4,-5,0,{w:3,canopy:1.8,main:false})}
// 18~24 농업생명환경대학 일대: 갈색 벽돌
designs[18]=k=>{brk(k,8.2,'cocoa',[0],{step:4,lint:false,more:{3:'cocoa/pair/4'}});for(let i=0;i<5;i++)for(let b=0;b<7;b++)k.box(1,-14+i*7-1+b*.33,.12,1,.05,1.9,.05,0xd3d3cc);k.door(1,3.5,0,{w:3,canopy:1.8,known:true,path:4});k.sign(1,-12,.12,7.4,'S21-22',1);k.door(2,0,0,{w:4,h:3.4,canopy:0,main:false})}
designs[19]=k=>{k.mass(k.p,0,4.6,{all:'salmon/wide/4.6'},{cope:0xa9826f});k.box(1,8.6,.5,.6,.55,5.4,.55,0xe1e2df,pole);k.box(1,-2,1,2.7,2.8,.12,2,0xb8cdd0);k.door(1,-2,0,{w:2.2,canopy:0,known:true,path:3});k.door(2,0,0,{w:3.6,h:3,canopy:0,main:false})}
designs[20]=k=>{brk(k,7.4,'cocoa',[],{step:3.6,lint:false,face:'pair'});k.door(0,0,0,{w:2.8,canopy:1.6,known:true,path:4});k.sign(0,-4,.12,6.6,'S21-24',.8)}
designs[21]=k=>{
 k.mass(k.p,0,11.8,{all:[[8,'brick/wide/3.9'],[11.8,'cyellow/ribbon/3.8']],4:'brick/blank',2:'brick/sparse/3.9',0:'brick/sparse/3.9'},{cope:0xc9cccd});piers(k,3,7.8,.4,.2,11.4,0x7d5449);pipes(k,3,[-20,0,20],11.6,0xa9adac);k.box(3,4,1.6,3.2,6,.3,3.2,0x7fa8bd);k.door(3,4,0,{w:4,canopy:0,known:true,path:5});back(k,7,-10);k.sign(3,22,.2,7,'S21-3',1);k.door(2,0,0,{w:2.8,canopy:1.4,main:false})}
designs[22]=k=>{
 k.mass(k.p,0,12.4,{all:'orange/wide/3.9',0:'orange/blank',8:'orange/sparse/3.9',2:'orange/blank'},{cope:0xa6664f});k.box(1,-E(k,1)+.6,.5,0,1.2,12.6,1.4,0xa0604a);for(const j of [1,10,7]){const W=E(k,j);bands(k,j,-W+1,W-.5,3.6,12,3.9,.12,LINT,.14)}
 gate(k,1,-20,'농업생명환경대학 강의동',0xc79a86,10,5);k.door(1,20,0,{w:3.4,canopy:2,main:false});back(k,10,8);back(k,7,-6)}
// 23 실험동: ㄱ자 4층. 끝벽 위에 붉은 금속 틀, 옆에 파란 유리 연결통로
designs[23]=k=>{
 k.mass(k.p,0,15.6,{all:'salmon/wide/3.8',6:'salmon/pair/3.8',9:'salmon/sparse/3.8',4:'salmon/sparse/3.8'},{cope:0xb08a78});const c=k.edge(5);k.box(5,E(k,5)-14,.9,12,28,3.9,1.9,0xc94a52);k.box(5,E(k,5)-14,1.88,12.7,27,2.3,.1,0x6f8790,glassBox);k.box(6,-8,.5,12,5,3.9,1.1,0xc94a52)
 k.mass(k.rect(6,-10.4,10.4,9,0),0,3.6,{all:'umber/low/3.6'},{cope:0x8a5f50,roof:0xa9a59c});for(const j of [2,5,7,8]){const W=E(k,j);bands(k,j,-W+1,W-1,3.5,15,3.8,.12,LINT,.14)}
 gate(k,8,0,'농업생명환경대학',0xc9a796,11,5);k.door(5,-14,0,{w:3.6,canopy:2.2});k.door(2,-20,0,{w:3.6,canopy:2.2,main:false});back(k,7,8);k.sign(9,0,.12,13.6,'S21-5',1.4)
}
designs[24]=k=>{brk(k,7.6,'brick',[1,3],{step:3.7,face:'pair'});k.door(0,-4,0,{w:3.2,canopy:2,known:true,path:5});k.sign(0,4,.12,4,'농장관리실',.6);
 const w=E(k,2)
 k.box(2,0,.52,6.38,2*w+.55,1.25,1.26,0x9e3938)
 k.box(2,0,.59,3.22,2*w,.34,1.21,0xac4942)
 k.box(2,w-.32,.26,0,.14,7.54,.17,0x9b9a92)
}
designs[26]=k=>{k.mass(k.p,0,3.2,{all:'darkmetal/sparse/3.2'},{cope:0x5c6266});k.mass(k.rect(1,-12,4,0,-7),3.2,6.2,{all:'darkmetal/sparse/3'},{cope:0x5c6266});zigzag(k,1,8,6.2,0x6c7377,4.4,3.1,1.6);for(const s of [-8,0])k.door(1,s,0,{w:1.8,canopy:.8,known:true,path:3})}
// 27 등용관: 2026년 10월 로드뷰에서는 헐려서 주차장이다. 바닥과 주차선만 놓는다
designs[27]=k=>{k.mass(k.p,0,.08,'conc/blank',{cope:null,roof:0x6f7173});for(const j of [1,7])for(let i=0;i<6;i++)k.box(j,-E(k,j)+2+i*2.6*(E(k,j)/9),-2.6,.08,.12,.02,4.6,0xe9e8e2);platforms.push((x,z)=>inside(k.p,x,z)?k.y0+.08:undefined);k.enter(7,0,0,{known:true,path:0})}
// 28 명덕관·45 신민관·103 연결동: 화강석 기단, 노란 벽돌과 흰 벽, 가운데 발코니와 유리 계단실
const bed=(k,h,j,s,name,o=2)=>{
 k.mass(k.p,0,h,{all:[[6.8,'granite/pair/3.4'],[h,'sand/dorm/3.2']],...Object.fromEntries(k.p.map((_,i)=>[i,E(k,i)<9?[[6.8,'granite/pair/3.4'],[h,'paint/slit/3.2']]:null]).filter(q=>q[1]))},{cope:WHITE})
 for(const i of [j,o]){const W=E(k,i);bands(k,i,-W,W,6.8,h-2,6.4,.16,0xe2ddcc,.26);for(const q of [-W*.72,W*.55])strip(k,i,q-3.4,q+3.4,6.8,h+.8,'paint/dorm/3.2',.3);strip(k,i,s+3,s+7.6,.2,h+.6,'aqua/cw/3.2',.9);loggia(k,i,s,5.4,h,3.2,1.5)}
 k.door(j,s,.2,{w:3.8,h:2.9,canopy:0,known:true,path:6});k.box(j,s,2,3,6,.3,3.6,WHITE);k.sign(j,s,3.85,3.3,name,.8,'#3c4a52')
}
designs[28]=k=>{bed(k,33.6,0,4,'명덕관');back(k,2,-20)}
designs[45]=k=>{bed(k,24.4,3,4,'신민관',5);back(k,5,-14);
 strip(k,3,7.22,11.32,.12,24.8,'azure/cw/3.12',.98)
 for(const x of [6.95,11.6])k.box(3,x,1,0,.42,24.77,.38,0xdde1e2)
}
designs[103]=k=>{k.mass(k.p,0,7,{all:'smoke/cw/3.5'},{cope:WHITE});k.door(1,0,0,{w:3,canopy:1.6,path:4})}
// 29 미술과(N16-3): 줄진 회색 금속판에 넓은 창, 초록 처마
designs[29]=k=>{k.mass(k.p,0,9.6,{all:[[4.8,'brick/wide/4.8'],[9.6,'brick/band/4.8']],3:'brick/sparse/4.8'},{cope:0x3f7a64});for(const j of [0,2,6]){const W=E(k,j);bands(k,j,-W,W,1.2,9,1.6,.05,0x7f888d,.06);piers(k,j,7.8,.3,.24,9.6,0x9d3d33)}k.box(0,10,.12,4,5,.8,.1,0xb0452f);gate(k,0,12,'미술과',0x993229,8,3.6);k.door(0,-20,0,{w:4,h:3.4,canopy:0,main:false});back(k,6,3)}
// 30 미술관: 회색 5층에 긴 띠창, 붉은 캐노피
designs[30]=k=>{k.mass(k.p,0,19,{all:'gray/ribbon/3.7',1:'gray/blank',3:'gray/sparse/3.7'},{cope:0xc9cbca});for(const j of [0,2]){const W=E(k,j);piers(k,j,7.4,.8,.4,19,0xc1c4c4);bands(k,j,-W,W,3.7,18,3.7,.35,0xc9cbca,.45)}k.box(0,-3,2.4,3.2,14,1,4.8,0x9c3b34);k.columns(0,[-9,3],4.2,0,3.2,.5,0xc1c4c4,false);k.sign(0,-3,4.85,3.7,'미술관 N16-2',.7);k.door(0,-3,0,{w:5,canopy:0,known:true,path:6});back(k,2,8)}
// 31 법학관(N18): 갈색 벽돌 3층, 모서리 유리와 흰 캐노피
designs[31]=k=>{k.mass(k.p,0,12.4,{all:'salmon/wide/3.9',9:'salmon/wide/3.9',10:'salmon/blank',5:'salmon/pair/3.9'},{cope:0xb39181});strip(k,0,-4,4,4.2,12,'cblue/cwband/3.9',.15);k.box(2,-4,2.4,3.3,15,1.7,4.8,WHITE);k.box(0,0,1.2,3.3,8.2,1.7,2.6,WHITE);k.columns(2,[-10.4,2.4],4.2,0,3.3,.8,0xa9745f,false);k.sign(0,1.6,.2,11,'N18',2,'#ecebe6');k.door(2,-4,0,{w:5.4,h:3,canopy:0,known:true,path:7,steps:4});for(const j of [4,5,7,9])pipes(k,j,[-E(k,j)*.5,E(k,j)*.5],12.4,0x7b6055);k.door(5,0,0,{w:3,canopy:1.8,main:false});back(k,9,10)}
// 32 법학전문대학원(N2): 낮은 북서동과 휜 8층 본동, 동쪽 끝 막힌 탑
designs[32]=k=>{
 k.mass(k.p,0,7.6,{all:'gray/sparse/3.8',22:'silver/blank',17:'silver/blank',20:'silver/blank'},{cope:0xd2d3d1});const c=k.pick(24,25,26,0,1,2,3,4,10,11,12,13);const m=k.pick(23,24,25,26,0,1,3,4,5,6,10,11,12);k.mass(m,7.6,30.4,{all:'paint/cwband/3.8',4:'paint/sparse/3.8',5:'paint/sparse/3.8',6:'paint/slit/3.8'},{cope:0xd9d9d5})
 const t=k.rect(0,-20.6,-12,.5,-20);k.mass(t,0,34,{all:'paint/blank',0:'paint/slit/3.8'},{cope:0xd9d9d5});strip(k,0,-17.4,-14.8,2,32,'smoke/cw/3.8',.7);k.sign(0,-13.4,.62,32.2,'N2',1.5);const W=E(k,0)
 bands(k,0,-11.6,W,7.6,29,3.8,.4,0xdfdfdb,.7);k.box(4,0,3,4,13,.8,6,0xd9d9d5);k.columns(4,[-5.6,5.6],5.2,0,4,.7,0xd9d9d5);k.door(4,0,0,{w:6,h:3.2,canopy:0,known:true,path:8});k.sign(4,0,6.05,4.4,'법학전문대학원',.75);k.door(0,4,0,{w:4,canopy:2.4});k.door(14,0,0,{w:4,canopy:2.2,main:false});back(k,17,10)
}
// 33 보육교사교육원(N8): 흰 단층, 두꺼운 처마와 벽기둥
designs[33]=k=>{k.mass(k.p,0,4.4,{all:'paint/pair/4.4',1:'paint/blank',3:'paint/sparse/4.4'},{cope:null,eave:.9,eaveColor:WHITE,thick:.8});for(const j of [0,2])piers(k,j,3,.4,.5,4.2,WHITE);k.door(3,4,0,{w:2.6,canopy:0,known:true,path:4});k.door(0,-12,0,{w:2.2,canopy:0});k.sign(3,-3,.12,3.4,'보육교사교육원',.5)}
designs[34]=k=>{k.mass(k.p,0,9.4,{all:'umber/hall/9.4',4:'umber/sparse/4.6'},{cope:0x7a6154});k.mass(k.rect(5,-20,20,-2,-20),9.4,11.6,{all:'metal/ribbon/2.2'},{cope:null});k.gable(k.rect(5,-20,20,-2,-20),0,11.6,2.2,0x9aa4a8);k.door(7,0,0,{w:4,canopy:2.4,known:true,path:6});k.sign(7,0,.12,7.6,'보조체육관',1);back(k,5,-10)}
designs[35]=k=>{k.mass(k.p,0,4.6,{all:'brick/pair/4.6',2:'brick/blank',5:'brick/blank'},{cope:null,eave:.6,eaveColor:0xb7a99e});k.door(3,0,0,{w:3,canopy:1.8,known:true,path:5});k.door(4,10,0,{w:3,canopy:1.6,main:false});k.sign(3,6,.12,3.6,'본부관리동',.6)}
// 36·37 사범대: 갈색 벽돌 4층, 크림색 노출 콘크리트 필로티와 층띠
designs[36]=k=>{
 k.mass(k.p,0,15.6,{all:'salmon/ribbon/3.8',10:'salmon/blank',13:'salmon/sparse/3.8',0:'salmon/sparse/3.8',1:'salmon/sparse/3.8'},{cope:CREAM});for(const j of [12,7,5,15,11]){const W=E(k,j);bands(k,j,-W,W,3.8,15,3.8,.4,CREAM,.6);piers(k,j,7.4,.55,.45,15.4,CREAM)}
 gate(k,12,6,'사범대학 강의동',CREAM,12,5);k.door(12,-30,0,{w:3.4,canopy:2});k.door(11,0,0,{w:4,canopy:2.4});back(k,7,4);back(k,15,6);k.sign(12,-40,.5,14.2,'E1-2',1.5)
}
designs[37]=k=>{
 const s=k.rect(9,-42.5,-14,.3,-15.4);k.mass(k.pick(0,1,2,3,4,5,6,7,8,9),8.4,15.8,{all:'cream/cwband/3.7',0:'salmon/sparse/3.7',7:'cream/ribbon/3.7',6:'cream/ribbon/3.7'},{cope:CREAM,soffit:0xd6cfbb})
 k.mass(k.rect(9,-13.5,E(k,9),0,-15.6),0,8.4,{all:'salmon/wide/4.1',3:'smoke/shop/4.2'},{cope:null});k.mass(k.rect(7,-7.8,7.8,-.6,-9),0,9.2,{all:'umber/blank'},{cope:CREAM});k.mass(k.rect(5,-7,8.6,-.3,-9),0,8.4,{all:'salmon/wide/4.1'},{cope:null})
 for(const j of [3,9])for(let i=0;i<4;i++){const W=E(k,j),q=j===9?-W+1+i*8.4:W-1-i*7.6;k.box(j,q,-.6,0,.9,8.4,.9,CREAM)}k.box(9,-28,-.6,4.2,28,.7,.8,CREAM);k.open(s,k.rect(3,6,35,0,-14))
 for(const j of [3,9,6]){const W=E(k,j);bands(k,j,-W,W,8.6,16,3.6,.8,CREAM,1)}k.box(7,2,.1,0,3.4,3.2,.2,0xc4b06a);k.stairs(7,-2,6,.2,6,0xd3cdbf,.34);k.sign(6,4,.9,14.6,'E1-1 사범대학',1.7,'#e6e1d4')
 k.door(9,-13,-.4,{w:.1,canopy:0,main:false});k.door(7,2,.25,{w:3,canopy:0});k.enter(9,-6,.1,{known:true,path:9});k.door(9,-6,0,{w:5,h:3,canopy:2.8,known:true,path:9});back(k,3,-20)
}
// 38 사회과학대(N15): 어두운 붉은 벽돌, 모서리 필로티 현관과 굴뚝처럼 솟은 계단탑
designs[38]=k=>{
 brk(k,15.4,'terra',[],{step:3.7,face:'pair',lint:false,more:{1:'terra/blank',3:'terra/pair/3.7',4:'terra/blank'}});k.mass(k.rect(3,3.4,7.2,.8,-5),0,21,'terra/blank',{cope:0x9d7a6c});k.box(3,-2.4,.1,0,8,4.6,.3,0x3a3330);k.box(3,-2.4,1.6,4.6,10,1,3.4,0x9a7060);k.columns(3,[-6.8,2],2.6,0,4.6,.9,0x9a7060,false)
 for(const j of [0,5,8,7]){const W=E(k,j);bands(k,j,-W,W,3.7,14,3.7,.16,0xb08d7e,.22)}k.door(3,-2.4,.28,{w:5,h:3,canopy:0,known:true,path:7,steps:3});k.door(0,10,0,{w:3.4,canopy:2,main:false});back(k,8,6);back(k,5,10)
}
// 41 세종국가정책대학원: 창이 띄엄띄엄 난 넓은 벽돌 상자
designs[41]=k=>{k.mass(k.p,0,15.4,{all:'terra/pair/3.8',1:'terra/blank',2:'terra/sparse/3.8'},{cope:0x9d7a6c});for(const y of [4.6,8.6])for(let i=0;i<9;i++)k.box(1,-9.6+i*2.4,.08,y,1.1,1.9,.14,0x4d6a7a,glassBox);k.sign(1,-5,.16,14.22,'N15',1.71,'#f0ebdf')
 k.sign(1,-.1,.16,14.4,'사회과학대학',.96,'#f0ebdf',k.p,5.6)
 k.sign(1,-.1,.16,13.7,'COLLEGE OF SOCIAL SCIENCES',.39,'#f0ebdf',k.p,5.9)
 k.door(1,0,0,{w:4.6,h:3,canopy:3,known:true,path:7,steps:6});k.door(2,2,0,{w:3,canopy:1.8,main:false});back(k,3,8)}
// 39 산학협력관(N4)·63 인재양성원(N6)·97 형설관·93 평생교육원: 캠퍼스 북쪽 옛 흰 건물
const old=(k,h,js,step=3.7)=>{for(const j of js){const W=E(k,j);piers(k,j,6.6,.45,.28,h,WHITE);bands(k,j,-W,W,step,h-1,step,.3,WHITE,.35)}}
designs[39]=k=>{k.mass(k.p,0,16,{all:'paint/ribbon/3.8',0:'salmon/sparse/3.8',5:'salmon/pair/3.8'},{cope:WHITE});old(k,16,[1],3.8);for(const s of [-10,10])k.box(5,s,.3,0,.9,15.8,.7,WHITE);k.box(0,0,2,3.3,8.6,.8,4,WHITE);k.columns(0,[-3.6,3.6],3.4,0,3.3,.8,WHITE,false);k.door(0,0,0,{w:4,canopy:0,known:true,path:6});k.sign(0,0,4.05,3.7,'산학협력관',.7);back(k,1,-8);k.door(7,0,0,{w:3,canopy:1.6,main:false})}
designs[63]=k=>{k.mass(k.p,0,12,{all:'paint/ribbon/3.8',0:'paint/sparse/3.8',4:'paint/sparse/3.8'},{cope:WHITE});old(k,12,[1,7],3.8);k.door(1,4,0,{w:4,canopy:2.4,known:true,path:6});k.sign(0,0,.12,10.4,'N6',1.4,'#1c4f8f');k.box(7,-10,.12,1.4,3,1,.1,0xa3123f);back(k,7,4);
 for(const j of [1,7]){const w=E(k,j)
 for(const y of [1,4.8,8.6])k.box(j,0,.21,y,w*2,.18,.47,0xe3e2dc)
 k.fins(j,-w+.22,w-.22,Math.round(w/3.4)+1,0,12,.53,.67,.3,WHITE)}
}
designs[93]=k=>{
const red=0x793d30,frame=0x453f38
 k.mass(k.p,0,10.5,{all:'brick/ribbon/3.5',8:'brick/blank',9:'brick/pair/3.5'},{cope:WHITE,roof:0x69716c})
 strip(k,8,-5.1,5.1,0,10.26,'smoke/cw/3.4',.15)
 k.fins(8,-5,5,9,.15,10.1,.1,.17,.29,frame)
 for(let y=3.5;y<10.3;y+=1.12)k.box(8,0,.27,y,10.2,.085,.19,frame)
 k.mass(k.rect(8,-6.8,-2.6,2.7,-2),0,14.1,'cocoa/blank',{cope:red})
 k.sign(8,-4.7,2.79,12.5,'N5',1.42,'#ddd5b8')
 k.box(8,1.1,1.92,3.1,7.25,1.04,3.66,0xd2bea0)
 k.sign(8,1.1,3.81,3.64,'Office of International Affairs  II',.38,'#684d2f')
 k.door(8,1.1,.21,{w:5.4,h:2.9,canopy:0,path:6,approach:10,trim:0x82705c,hardware:0xb59968})
 strip(k,7,1,9,0,3.25,'smoke/shop/3.25',.2)
 k.box(7,5,.78,3.18,8.1,.35,1.48,0x147682)
 k.sign(7,5,.23,3.99,'CBNU Global Lounge',.48)
 k.door(7,5,.24,{w:3.6,canopy:0,main:false});back(k,1,6)
}
// 97 형설관(N7): 흰 틀이 부챗살처럼 둥글게 말린 3층, 창 아래 갈색 벽돌
designs[97]=k=>{
 k.mass(k.p,0,13,{all:'paint/ribbon/4',0:'umber/ribbon/4',2:'umber/ribbon/4',8:'paint/pair/4',12:'paint/pair/4'},{cope:WHITE});for(const j of [0,2]){const W=E(k,j),n=Math.round(W*2/6);for(let i=0;i<=n;i++)k.box(j,-W+.3+(W*2-.6)*i/n,.5,0,.6,13,1.1,WHITE);bands(k,j,-W,W,4,9,4,.9,WHITE,.5);k.box(j,0,.6,12.4,W*2,1.2,1.4,WHITE)
  for(let i=0;i<n;i++){const s=-W+.3+(W*2-.6)*(i+.5)/n,w=(W*2-.6)/n;for(const a of [-1,1])k.brace(j,s+a*(w/2-.2),11.4,s+a*(w/2-1.4),12.5,.75,.5,WHITE)}}
 gate(k,0,8,'형설관',WHITE,9,4.5);k.door(2,4,0,{w:3.6,canopy:2});back(k,12,6);k.sign(17,0,.1,11.4,'N7',1.3,'#1c4f8f')
}
// 40 생활과학관·78 제2본관(옛 본관): 흰 벽, 갈색 기와 지붕, 작은 격자창
const hall=(k,h,ps,js)=>{k.mass(k.p,0,h,{all:'paint/pair/3.8'},{cope:null,eave:.6,eaveColor:0xcfae86,thick:.35});for(const [p,j] of ps)k.gable(p,j,h+.1,1.9,0xb58a62,.7);for(const j of js){const W=E(k,j);bands(k,j,-W,W,4.1,5,3.8,.16,0xf0efe9,.28);pipes(k,j,[-W*.5,W*.5],h,0xe6e4dc)}}
designs[40]=k=>{hall(k,11.8,[[k.rect(4,-E(k,4),E(k,4),0,-15.4),0],[k.rect(6,-E(k,6),E(k,6),0,-15.6),0]],[4,6,12]);gate(k,4,4,'생활과학대학',WHITE,9,4.4);k.door(6,0,0,{w:3.4,canopy:2,main:false});back(k,12,6)}
designs[78]=k=>{
 hall(k,8.4,[[k.rect(12,-E(k,12),E(k,12),0,-13.4),0],[k.rect(8,-E(k,8),E(k,8),0,-13),0]],[12,8,0,4]);const f=k.rect(10,-6.6,6.6,.3,-20);k.mass(f,0,9.6,{all:'paint/pair/3.8',0:'paint/wide/3.8'},{cope:null});k.gable(f,1,9.6,3.4,0xb58a62,.4);k.pediment(0,-6.8,6.8,9.6,3.5,.5,.25,WHITE,f)
 k.box(0,0,.55,10.4,1.1,1.1,.1,0x7e97a2,cube,f);k.box(10,0,2.6,3.6,11,.9,4.8,WHITE);k.columns(10,[-4.8,-1.8,1.8,4.8],4.4,0,3.6,.6,WHITE);k.door(10,0,.35,{w:5,h:3,canopy:0,known:true,path:9,steps:2});k.sign(10,0,5.05,4.05,'제2본관',.7,'#3b4a52');back(k,0,-8);back(k,4,6)
}
// 42·43 수의대: 붉은 벽돌에 흰 가로띠, 초록 격자 유리 현관
designs[42]=k=>{
 k.mass(k.p,0,12.6,{all:'terra/pair/4',5:'terra/wide/4'},{cope:0xdedcd4});for(const j of [5,7,6]){const W=E(k,j);bands(k,j,-W,W,4.6,12,4,.18,0xdedcd4,.35);bands(k,j,-W,W,3.4,12,4,.18,0xdedcd4,.35)}strip(k,5,-26,2,4,8,'teal/cw/1.4',.2)
 k.box(5,-12,3,3.7,26,.5,6,0x9b4a40);k.columns(5,[-24,-16,-8],5.4,0,3.7,.45,0xc9c6bd);k.box(5,.6,3,0,1,5.8,6,0xc4c2ba);k.door(5,-10,.1,{w:7,h:3.1,canopy:0,known:true,path:8,steps:4});k.sign(5,-12,6.05,3.95,'수의과대학 2호관',.6);k.sign(5,20,.2,11.2,'E12-2',1.2);back(k,7,10);k.door(6,0,0,{w:3,canopy:1.8,main:false})
}
designs[43]=k=>{
 k.mass(k.p,0,16,{all:'terra/pair/3.9',2:'terra/blank',14:'terra/sparse/3.9'},{cope:0xdedcd4});for(const j of [1,3,7,13,15]){const W=E(k,j);bands(k,j,-W,W,4.4,16,3.9,.18,0xdedcd4,.35);bands(k,j,-W,W,3.3,15,3.9,.18,0xdedcd4,.3)}for(const s of [-8,22])k.box(1,s,.5,2,1,14.5,.9,0xc9cccd)
 gate(k,1,6,'수의과대학 동물의료센터',0xdedcd4,14,6);k.door(1,-28,0,{w:4,canopy:2.4});k.door(5,0,0,{w:4,canopy:2.2,main:false});back(k,13,4);k.sign(1,-14,.25,14.4,'E12-1',1.4)
}
// 44 승리관(S18): 회색 석재 2층, 가운데 뒤로 물러난 난간 복도
designs[44]=k=>{
 const inset=k.notch(2,-4,7,2)
 k.mass(k.p,0,3.75,{all:'ltile/pair/3.75',2:'ltile/bays/3.75'},{cope:null})
 k.mass(inset,3.75,7.45,{all:'ltile/pair/3.7',2:'ltile/bays/3.7',3:'ltile/blank',4:'ltile/wide/3.7',5:'ltile/blank'},{cope:0xbfc6cb})
 // 복도 양 끝과 윗보, 바닥 턱. 난간의 사각 고리와 위아래 수평대
 k.box(2,1.5,-.95,6.79,11,.66,2.1,0xc0c6ca)
 k.box(2,1.5,-.94,3.16,11,.6,2.1,0xbfc5ca)
 k.box(2,7.25,.6,0,.47,9.1,1.36,0xcdd2d6)
 for(const y of [3.8,4.86])k.box(2,1.5,-.12,y,11,.055,.07,0x7e8b95)
 for(let i=0;i<22;i++){
  const s=-3.75+i*.5
  k.box(2,s-.25,-.12,3.78,.03,1.1,.035,0x78848c)
  k.frame(2,s-.14,s+.14,4,.68,.026,.036,-.12,0xaab4bd)
 }
 k.mass(k.rect(2,-14.15,-4,.08,-3.5),7.45,8.35,'ltile/blank',{cope:0xb5bfc5,soffit:false})
 k.sign(2,-8.5,.2,7.1,'S18',2.05,'#17367c')
 for(const s of [.06,1.22])k.box(2,s,.08,1.65,1,.39,.12,0x414951)
 k.door(2,-2,0,{w:3.45,h:2.95,canopy:0,known:true,path:5,trim:0xadb2b5});back(k,0,-6)
}
// 46 신학생회관(E3): 붉은 벽돌 3~4층 넓은 상자, 1층 둥근 캐노피 식당
designs[46]=k=>{
 k.mass(k.p,0,16,{all:'brick/pair/3.9'},{cope:0x8c6457});for(const j of [0,1,2,3]){const W=E(k,j);piers(k,j,8.6,.9,.3,16,0x7f5449);bands(k,j,-W,W,4.4,16,3.9,.2,0x9c7466,.3)}strip(k,3,-28,-6,0,4,'smoke/shop/4',.2);strip(k,1,-16,16,0,4,'smoke/shop/4',.2)
 for(let i=0;i<5;i++)k.box(3,-26+i*5,2,3,4.6,.16,4,0xdfe3e2);gate(k,1,0,'신학생회관',0xc7ab9d,13,5.4);k.door(3,-14,.25,{w:5,h:3,canopy:0});k.door(0,0,0,{w:5,h:3,canopy:3});k.door(2,6,0,{w:3.6,canopy:2,main:false});k.sign(3,18,.2,14.2,'E3 학생회관',1.6)
}
// 47 실험동물연구지원센터: 흰 기단, 붉은 벽돌과 짙은 석재 틀의 유리 현관탑
designs[47]=k=>{k.mass(k.p,0,23,{all:[[7.6,'paint/pair/3.8'],[23,'brick/wide/3.8']],1:[[7.6,'paint/sparse/3.8'],[23,'brick/pair/3.8']]},{cope:0xdedcd4});const W=E(k,0);bands(k,0,-W,W,7.6,22,3.8,.25,0xdedcd4,.6);strip(k,0,-4.6,4.6,3.8,24.4,'sky/cw/3.8',.9);for(const s of [-5.6,5.6])k.box(0,s,.7,0,1.9,24.6,1.6,0x5a5357);const c=k.edge(3).at(-E(k,3)+3,-3);k.sign(0,9,.3,21.2,'E12-3',1.1,'#24409a');k.box(0,0,2.64,3.71,11.4,.23,5.28,0xb0bbbe,glassBox)
 for(const x of [-4.75,4.75]){
  k.box(0,x,2.8,3.44,.29,.36,5.55,0xbdc3c6)
  k.box(0,x,4.8,.02,.92,.35,.92,0xb2b5b4)
 }
 k.columns(0,[-4.75,4.75],4.8,0,3.65,.65,WHITE)
 k.box(0,0,5.23,3.55,11.45,.39,.22,0xd7dcda)
 k.fins(0,-5.55,5.55,11,3.73,.26,.07,5.1,2.65,0x7c878e)
 k.door(0,0,.95,{w:5,h:3,canopy:0,known:true,path:7});back(k,2,4);back(k,3,8)}
designs[48]=k=>{k.mass(k.p,0,9,{all:'orange/ribbon/4.2',3:'orange/blank'},{cope:null});for(const [j,o] of [[0,.8],[2,.8]]){const W=E(k,j);for(const y of [4,8])k.box(j,0,o,y,W*2+1,1.3,1.8,WHITE)}strip(k,2,-20,20,0,3.6,'smoke/shop/3.6',.15);k.door(2,-6,.15,{w:4.4,h:3,canopy:0,known:true,path:6});k.sign(2,-6,1.75,4.65,'CBNU STAR',1,'#a3123f');k.door(0,8,0,{w:3.6,canopy:0,main:false})}
// 49 양성재 입구동: 유리와 흰 벽의 낮은 식당동 / 83 지선관 / 104 양성재 고층동
designs[49]=k=>{k.mass(k.p,0,8,{all:'gray/pair/4',2:'aqua/cw/4',3:'gray/slit/4'},{cope:0xd4d6d4});k.box(3,0,2,3.2,8,.4,4,WHITE);k.door(3,0,0,{w:4,canopy:0,known:true,path:6});k.sign(3,2,.1,6.8,'양성재',.9);back(k,0)}
designs[83]=k=>{tower(k,k.p,43,{a:'orange',glass:[[0,4,4],[5,-4,4]]});k.box(5,-10,2.4,3.4,12,.5,4.8,WHITE);k.columns(5,[-15,-5],4.2,0,3.4,.5,WHITE);k.door(5,-10,0,{w:4.6,h:3,canopy:0,known:true,path:7});k.sign(5,-10,4.85,3.65,'지선관',.7);back(k,0,-10);
 strip(k,5,-16.8,-3.2,0,6.4,'smoke/cw/3.2',.07)
 for(const x of [-16,-13,-7,-4])k.box(5,x,.24,0,.55,6.4,.45,WHITE)
}
designs[104]=k=>{k.mass(k.p,0,7.2,{all:'granite/pair/3.6'},{cope:WHITE});const a=k.pick(2,3,4,5,6),b=k.pick(11,7,8,9,10);tower(k,k.rect(5,-10.6,10.6,-.3,-13),39,{base:7.2,a:'orange',glass:[[0,0,4]]});tower(k,k.rect(7,-14,14,-.2,-12),43,{base:7.2,a:'orange',glass:[[0,5,4]],shift:1});k.door(5,4,0,{w:4,canopy:2.6,known:true,path:6});k.door(7,-6,0,{w:4,canopy:2.4,main:false})}
// 50 양현재: 흰 석재 기단 위 붉은 벽돌 9층
designs[50]=k=>{
 k.mass(k.p,0,8,{all:'wtile/pair/4'},{cope:WHITE});k.mass(k.p,8,32,{all:'russet/dorm/3',11:'russet/slit/3',8:'russet/slit/3',3:'russet/slit/3'},{cope:0xd8d5cd});for(const [j,s,w] of [[12,0,5],[10,-5,4],[5,0,5],[9,4,4],[11,0,3]])strip(k,j,s-w/2,s+w/2,8,32.8,'ltile/dorm/3',.25)
 k.box(11,0,2.2,3.5,7,.5,4.4,WHITE);k.columns(11,[-3,3],3.8,0,3.5,.5,WHITE);k.door(11,0,0,{w:4.4,h:3,canopy:0,known:true,path:8});k.sign(11,0,4.45,3.75,'양현재',.7,'#8c2f2a');k.door(9,6,0,{w:3,canopy:1.8,main:false});back(k,12,-6);for(let i=0;i<4;i++)k.brace(12,-8+i*4,33,-5+i*4,34.6,-4,.12,0x2b4a48)
}
// 87 청운관(S17-5): 어두운 벽돌 4층, 둥근 벽돌 계단탑과 흰 발코니 끝벽
designs[87]=k=>{k.mass(k.p,0,13.6,{all:'cocoa/dorm/3.3',3:'cocoa/blank',7:'cocoa/blank'},{cope:null,eave:.9,eaveColor:0xdad8d0,thick:.35});loggia(k,3,0,5.4,13.4,3.3,1.8);k.drum(k.edge(1).at(0,.6),3,3,0,15.4,'cocoa/blank',{sides:30,cope:0x6d5a52});k.sign(3,4.2,.12,12,'S17-5',1.2);k.box(2,-10,1.8,3,6,.3,3.6,0x6d5a52);k.door(2,-10,0,{w:4,canopy:0,known:true,path:5,steps:6});back(k,6,4)}
// 51 예지관·62 인의관(양진재): 흰 기둥 필로티와 띠창 기단, 노랑·주황·흰 14층
const yang=(k,name,colors,front)=>{
 const W=E(k,0),b=[-W,-W/3,W/3,W];k.columns(0,Array.from({length:9},(_,i)=>-W+1+(W*2-2)*i/8),-.8,0,4.4,.9,WHITE);k.mass(k.rect(0,-W,W,-5,-18.6),0,4.4,{all:'gray/sparse/4.4'},{cope:null});k.open(k.rect(0,-W,W,.3,-4.8))
 k.mass(k.p,4.4,12,{all:'gray/cwband/3.8',1:'gray/slit/3.8',3:'gray/slit/3.8'},{cope:WHITE,soffit:0xd4d3cc});for(const j of [0,2]){k.box(j,0,1,8.2,E(k,j)*2,.25,2,CONC);bands(k,j,-E(k,j),E(k,j),9.2,9.3,3,3.9,0xaab0b0,.06)}
 colors.forEach((c,i)=>{const h=45-i*0,p=k.rect(0,b[i],b[i+1],i%2?-1.6:-.2,-17+(i%2?1:0));k.mass(p,12,h,{all:`${c}/dorm/3`,1:`${c}/slit/3`,3:`${c}/slit/3`},{cope:WHITE})});strip(k,0,-W/3-2,-W/3+1.6,12,45.6,'smoke/cw/3',.1);strip(k,2,-3,0,12,45.6,'smoke/cw/3',.1)
 for(let i=0;i<4;i++)k.box(0,-W/3+4+i*3,-1.4,12,1.1,5.4,.3,0xd98a4c);k.door(front,0,0,{w:5,h:3,canopy:3.4,known:true,path:7});k.sign(1,0,.12,10.6,name,1.2);back(k,2,14)
}
designs[51]=k=>yang(k,'예지관',['cyellow','paint','sand'],3)
designs[62]=k=>yang(k,'인의관',['paint','sand','paint'],1)
// 온실: 유리 벽과 유리 박공. 비닐하우스는 둥근 흰 지붕
const glasshouse=(k,j=1,wall=2.6,rise=1.7,n=1)=>{k.mass(k.p,0,wall,{all:'clear/cw/1.3'},{cope:0xd5dad8,roof:0xb9c9c6});const W=E(k,j),D2=E(k,(j+1)%4)*2;for(let i=0;i<n;i++)k.gable(k.rect(j,-W,W,-D2*i/n,-D2*(i+1)/n),0,wall,rise,0xc6d8d8,.1);k.door((j+1)%4,0,0,{w:1.8,h:2.1,canopy:0,path:2})}
const vinyl=(k,j,h=2.6)=>{const W=E(k,j),q=k.edge(j),D2=E(k,(j+1)%4)*2,N=8;let last;k.mass(k.p,0,.5,{all:'conc/blank'},{cope:null,roof:0xb0a184});for(let i=0;i<=N;i++){const a=i/N*Math.PI,o=-D2/2+Math.cos(a)*D2/2,y=.5+Math.sin(a)*(h-.5);if(last){const A=q.at(0,last[0]),B=q.at(0,o),m=new T.Mesh(new T.BoxGeometry(W*2,.06,Math.hypot(o-last[0],y-last[1])+.04),new T.MeshStandardMaterial({color:0xe4e9e6,roughness:.4,transparent:true,opacity:.86}));m.rotation.order='YXZ';m.rotation.set(Math.atan2(y-last[1],-(o-last[0]))*(q.sign<0?-1:1)*-1,q.r,0);m.position.set((A[0]+B[0])/2,k.y0+(y+last[1])/2,(A[1]+B[1])/2);model.add(m)}last=[o,y]}
 for(const e of [(j+1)%4,(j+3)%4])k.box(e,0,-.1,.5,D2*.8,h*.62,.06,0xdfe6e2);k.door((j+1)%4,0,0,{w:1.6,h:2,canopy:0,path:2})}
designs[52]=k=>glasshouse(k,1,3.4,2,3)
designs[53]=k=>{brk(k,7.6,'cocoa',[0,2],{step:3.7,face:'pair'});k.door(1,-6,0,{w:3,canopy:1.8,known:true,path:4});k.sign(1,4,.12,6.6,'S21-20 온실관리동',.8);back(k,3,8)}
designs[54]=k=>{const W=E(k,0);k.mass(k.p,0,4,{all:'umber/pair/4',0:'conc/blank'},{cope:null});for(let i=0;i<8;i++)k.box(0,0,1.4+i*.9,0,W*2-2,3.8-i*.47,.95,i%2?0xc4c1b8:0xb9b6ad);k.mass(k.rect(2,-12,12,-.4,-7),4,8,{all:'brick/ribbon/4'},{cope:0xc9c6bd});k.columns(0,[-18,-6,6,18],-7,4,6.4,.4,0xe0e2e0);k.box(0,0,-5,10.4,W*2,.3,14,0xe3e5e3);k.sign(0,0,2.1,10.5,'충북대학교 대운동장',.9,'#1c4f8f');k.door(2,0,0,{w:4,canopy:2.4,known:true,path:5})}
// 55 은하수식당: 벽돌 단층에 갈색 기와 지붕, 처마 밑 기둥 회랑
designs[55]=k=>{k.mass(k.rect(0,-20,20,-2,-14.6),0,3.6,{all:'umber/wide/3.6',0:'smoke/shop/3.6'},{cope:null});k.columns(0,[-20,-15,-10,-5,0,5,10,15,20],-.6,0,3.5,.35,0xd9cbb5,false);k.gable(k.p,0,3.6,2.6,0x7d5548,.9);k.box(0,0,.85,3.2,43.6,.3,.12,0x6d4a3e);k.open(k.rect(0,-21,21,.3,-1.8));k.enter(0,3,-2,{known:true,path:5});k.door(0,3,-1.95,{w:4,h:2.7,canopy:0,known:true,path:5});k.sign(0,3,.95,3.4,'은하수식당',.6,'#fff');back(k,2,8)}
// 56 의과대학 1호관: 짙은 벽돌 4층, 유리 연결통로와 붉은 기둥
designs[56]=k=>{brk(k,15.4,'cocoa',[0,17],{step:3.7,more:{5:'cocoa/sparse/3.7',10:'cocoa/sparse/3.7'}});k.box(2,-20,3,3.4,10,.9,6,0x4d3f3a);k.columns(2,[-24,-16],5.2,0,3.4,1,0x4d3f3a,false);k.door(2,-20,0,{w:5,h:3,canopy:0,known:true,path:7});k.sign(2,-20,6.05,3.85,'의과대학 1호관',.7);k.box(0,2,3,6.4,3.2,3.2,6,0x7f999e,glassBox);for(const s of [.8,3.2])k.box(0,s,5.4,0,.4,6.4,.4,0xc2492f);back(k,11,6);k.door(9,4,0,{w:3,canopy:1.8,main:false})}
designs[57]=k=>{brk(k,19,'brick',[3],{step:3.7,face:'pair',lint:false,more:{1:'brick/sparse/3.7',9:'brick/blank',8:'brick/slit/3.7'}});strip(k,1,-E(k,1),E(k,1),19,21.4,'brick/blank',.2);for(const j of [6,2]){const W=E(k,j);bands(k,j,-W,W,3.7,18,3.7,.2,0xa07a6c,.26)}gate(k,6,6,'의과대학 2호관',0xc2a898,10,5);k.door(6,-14,0,{w:3,canopy:1.8,main:false});back(k,2,12)}
designs[65]=k=>{k.mass(k.p,0,26.6,{all:'brick/wide/3.8',0:'brick/slit/3.8',2:'brick/slit/3.8'},{cope:GRAN});strip(k,3,-4,4,4,27.4,'brick/slit/3.8',.4);bands(k,1,-E(k,1),E(k,1),3.8,26,3.8,.2,0xcfc6bf,.3);gate(k,3,0,'임상연구동',GRAN,10,5);back(k,1,8);
 for(const x of [-15,-10,-5,5,10,15])for(let i=1;i<7;i++){
 k.box(3,x,.4,i*3.8+.34,.92,.68,.8,0xd5d1c7)
 k.box(3,x,.81,i*3.8+.44,.54,.48,.04,0x596064)
 }
}
designs[58]=k=>{k.mass(k.p,0,4.6,{all:'gray/shop/4.6',2:'gray/blank'},{cope:0x3f4447});for(const j of [0,1])k.box(j,0,.4,3.5,E(k,j)*2,1,.7,0xf2c230);k.sign(1,0,.8,4,'emart24',1,'#3a3a3a');k.door(1,4,0,{w:3,canopy:0,known:true,path:5});k.box(1,-6,2,3.2,10,.15,3.2,0x585f63);k.columns(1,[-10,-2],3.3,0,3.2,.14,0x585f63)}
// 59 인문대학(N16-1): 안뜰을 낀 어두운 벽돌 3~4층, 남쪽 끝 큰 격자 유리의 낮은 강당
designs[59]=k=>{
 k.mass(k.pick(0,1,2,3,8,9,10,11,12),0,15,{all:'brick/wide/3.7',0:'brick/sparse/3.7',4:'brick/sparse/3.7'},{cope:0x7f695f});k.mass(k.pick(3,4,5,6,7,8),0,9,{all:'brick/slit/4.4',1:'brick/blank',3:'brick/slit/4.4'},{cope:0x7f695f});strip(k,5,-6,6,1,8,'smoke/cwband/2.4',.15)
 for(const j of [2,9]){const W=E(k,j);bands(k,j,-W,W,3.5,14,3.7,.14,LINT,.16)}gate(k,2,14,'인문대학',0xab9488,11,5);k.door(3,0,0,{w:4,canopy:2.4});k.door(9,16,0,{w:3.6,canopy:2.2,main:false});k.door(6,0,0,{w:4,canopy:2.4,main:false});back(k,12,-4);k.sign(0,0,.12,13.4,'N16-1',1.4)
}
// 60 인문사회관(N14): 흰 석재판 7층 두 날개 사이 낮은 유리 현관
designs[60]=k=>{
 k.mass(k.pick(0,1,2,3,4,5,6,7,8,9),0,15,{all:'gray/wide/3.8'},{cope:0xd6d7d5});k.mass(k.rect(5,-14,14,-.2,-18.4),0,28,{all:'gray/wide/3.8',0:'gray/blank',3:'gray/slit/3.8'},{cope:0xd6d7d5});k.mass(k.rect(9,-4,24.6,-.2,-22),15,26,{all:'gray/wide/3.8'},{cope:0xd6d7d5})
 strip(k,5,-10.6,-8,1,27.6,'smoke/slit/3.8',.1);strip(k,3,14,23.6,3.6,10.4,'sky/cwband/3.4',.4);k.box(3,18.6,3,3.6,10.4,.9,6,0x5a7488);k.columns(3,[14.2,23],5.4,0,3.6,.4,0xc7cbcc);k.door(3,18.6,.1,{w:6,h:3,canopy:0,known:true,path:8});k.sign(3,8,.12,13.4,'N14 인문사회관',1.3,'#3f4a50');k.door(2,0,0,{w:4,canopy:2.4});k.door(5,6,0,{w:3.4,canopy:2,main:false});back(k,9,8)
}
designs[61]=k=>{k.mass(k.p,0,3.8,{all:'brick/pair/3.8'},{cope:null});k.gable(k.p,0,3.8,1.4,0x77675d);k.door(1,0,0,{w:2,canopy:1,known:true,path:3})}
designs[64]=k=>{k.mass(k.p,0,5,{all:'paint/pair/5'},{cope:null});k.gable(k.p,1,5,2.4,0x989894);k.door(2,0,0,{w:4,h:3.6,canopy:0,known:true,path:5});k.sign(1,0,.12,4.2,'임산가공공장',.6)}
// 66 자연과학대학 본관(S1-1): 회갈색 벽돌 4층, 넓은 돌계단과 경사로 위 현관
designs[66]=k=>{
 k.mass(k.p,0,16,{all:'umber/bays/3.8',14:'cocoa/blank',9:'cocoa/ribbon/3.8',16:'cocoa/slit/3.8',24:'cocoa/sparse/3.8'},{cope:0x8a766c});const W=E(k,19);piers(k,19,7.2,.7,.35,16,0x7c675d);pipes(k,19,[-15,2,15],16,0xb7b4aa);strip(k,21,-7,7,12.2,16.6,'cocoa/blank',.3)
 k.box(19,-4,.1,0,17,3.4,.3,0x3b3431);strip(k,19,-9,1,.1,3.2,'smoke/shop/3.2',.35);k.deck(k.rect(19,-14,8,4,0),1.35,0xb9b3a9);k.stairs(19,-13,3,4,9,0xbab5ab,.36);k.ramp(19,17,8.8,3,1.35,1.8);k.box(19,4.6,5,0,2.2,1.5,3.6,0x8a5f50);k.box(19,4.6,5,1.5,2,.7,3.4,0x5d7b3b);k.box(19,-14.4,5,0,2.2,1.5,3.6,0x8a5f50);k.box(19,-14.4,5,1.5,2,.7,3.4,0x5d7b3b)
 k.door(19,-4,.45,{w:7,h:2.9,y:1.35,canopy:0,known:true,path:9});k.sign(21,0,.4,14.4,'S1-1 자연과학대학',1.4);k.door(17,4,0,{w:3.6,canopy:2.2});back(k,7,6);back(k,3)
}
// 67·68·69 자연대 2~4호관: 회색 석재판 3층, 끝벽의 콘크리트 노출계단
const sci=(k,h,js)=>{for(const j of js){const W=E(k,j);bands(k,j,-W,W,3.9,h-1,3.9,.14,0xd0d1ce,.22)}}
designs[67]=k=>{k.mass(k.p,0,12.2,{all:'white/wide/3.9',0:'white/sparse/3.9'},{cope:0xd0d1ce});sci(k,12.2,[7,1]);zigzag(k,6,0,11.8,0xd2d0c8,7,3.9,2.8);gate(k,7,6,'자연대 2호관',0xd0d1ce,8,4);back(k,1,-4);k.sign(6,-8,.1,11,'S1-2',1.2,'#24409a');
 k.box(6,0,1.45,11.87,7.5,.12,3.74,0xcad5d9)
 for(const x of [-3.42,3.42])k.box(6,x,2.99,8.15,.12,3.83,.13,0x979fa1)
}
designs[68]=k=>{k.mass(k.p,0,12.2,{all:'wtile/bays/3.9',4:'gray/blank',2:'gray/sparse/3.9'},{cope:0xd0d1ce});sci(k,12.2,[3,5]);zigzag(k,4,2.2,11.8,0xcfc9bb,7,3.9,3);k.sign(4,-2.6,.1,11.2,'S1-3',1.9,'#24409a');gate(k,5,0,'자연대 3호관',0xd0d1ce,8,4);k.door(3,24,0,{w:3,canopy:1.8});back(k,3,-12)}
designs[69]=k=>{k.mass(k.p,0,8,{all:'cocoa/pair/3.9',1:'cocoa/blank',2:'cocoa/blank'},{cope:0x7f695f});k.mass(k.rect(0,-43,16,0,-14),8,15.6,{all:'cocoa/wide/3.8',1:'cocoa/blank'},{cope:0x7f695f});bands(k,0,-E(k,0),15,3.6,15,3.8,.14,LINT,.16);k.door(1,2,0,{w:3.6,canopy:2.2});gate(k,4,-6,'자연대 4호관',WHITE,9,4.4)
 k.mass(k.rect(4,-11.8,-.2,.19,-2),3.9,15.6,'brick/ribbon/3.9',{cope:0x74564f})
 k.box(4,-6,.37,13.84,11.6,1.85,.45,0x734639)
 k.sign(4,-8.71,.62,14.75,'S1-4',1.29,'#f7f6ef',k.p,3.4)
 k.sign(4,-4.3,.62,14.82,'자연대4호관',.69,'#f7f6ef',k.p,3.6)
 for(const x of [-12,0,7,16,25])k.box(4,x,.4,0,.16,15.2,.19,0x784938);k.door(0,-10,0,{w:3.6,canopy:2.2,main:false})}
designs[70]=k=>{brk(k,15.4,'cocoa',[1],{step:3.8,more:{19:'cocoa/sparse/3.8',12:'cocoa/sparse/3.8',9:'cocoa/slit/3.8'}});k.door(0,0,0,{w:3.6,canopy:2.2});back(k,5,-8);k.sign(19,0,.12,13.8,'S1-5',1.3);
 for(const x of [-4.1,3.8])strip(k,13,x-3.37,x+3.37,3.55,14.1,'sky/cw/1.97',.18)
 k.box(13,0,1,3.12,10,.36,2.1,0xc7cacf)
 k.door(13,.4,.05,{w:7.7,canopy:0,h:3,known:true,path:9,steps:true})
 k.sign(15,-23,.16,14.35,'S1-5',1.4)
 k.sign(15,-17.2,.15,14.36,'자연대5호관',.95,'#ecebe6',k.p,6.4)
 k.sign(15,-17.2,.15,13.69,'COLLEGE OF NATURAL SCIENCES',.36,'#ecebe6',k.p,6.8)
;
 k.enter(13,.4,.05,{known:true,path:9})
}
// 71 자연대 6호관: 연분홍 벽돌과 흰 인방 6층, 동쪽 끝 흰 발코니와 연두색 벽
designs[71]=k=>{
 k.mass(k.p,0,23.4,{all:'peach/wide/3.8',1:'peach/sparse/3.8',4:'peach/blank'},{cope:0xd9ccb9});for(const j of [5,3,0,2]){const W=E(k,j);bands(k,j,-W,W,3.8,22,3.8,.24,0xe1d9cb,.4)}loggia(k,4,4.4,6,23.2,3.8,2);strip(k,4,-E(k,4),-E(k,4)+2.4,0,24.6,'aqua/blank',.4);strip(k,0,8,13,3.8,24.4,'teal/cw/3.8',.5)
 gate(k,5,8,'자연대 6호관',0xd9ccb9,10,5);k.door(4,4.4,.1,{w:3.4,canopy:0});k.door(0,10.5,.55,{w:4,h:3,canopy:2.4});back(k,3,6)
}
designs[72]=k=>glasshouse(k,1,2.8,2)
designs[73]=k=>{
 k.mass(k.p,0,12,{all:'ltile/ribbon/3.95',1:'ltile/sparse/3.95',11:'ltile/sparse/3.95'},{cope:0xb1bac1})
 for(const j of [0,6]){
  const L=E(k,j)
  bands(k,j,-L,L,3.25,11.5,3.95,1.1,0xabb9c6,.19)
  k.fins(j,-L+.25,L-.25,Math.round(L*2/4.4)+1,0,11.9,.24,.35,.09,0xe4e6dc)
 }
 k.door(0,0,.14,{w:5.6,h:3.1,canopy:0,known:true,path:9,steps:true})
 k.sign(0,0,.34,3.84,'정보화본부',.91,'#534534',k.p,5)
 k.stairs(0,-4.7,4.7,2,0,0x9c9a91,.4)
 back(k,6,6)
}
// 74 전자정보 3관(S4-1): 회색 금속·석재 3층, 동쪽 끝 어두운 유리 상자와 황토색 옥외계단
designs[74]=k=>{
 k.mass(k.p,0,12.4,{all:'gray/ribbon/4',0:'gray/blank'},{cope:0xd0d1ce});for(const j of [12,8,1,5]){const W=E(k,j);bands(k,j,-W,W,4,11,4,.18,0xd4d5d2,.4)}const t=k.rect(6,-7.4,1.8,2.6,-6);k.mass(t,0,13.4,{all:'darkmetal/cwband/4',1:'darkmetal/blank'},{cope:0x6f6a66})
 const c=0xc08a4a;k.box(6,5,1.6,0,.5,15.6,3.4,c);k.box(6,2,3.2,0,.5,15.6,.5,c);for(let y=4;y<13;y+=4){k.box(6,3.5,1.6,y-.3,3.4,.3,3.4,c);k.box(6,3.5,3.3,y,3.4,1.1,.16,c)}for(let y=0,a=1;y<11;y+=4,a=-a)k.brace(6,3.5-a*1.4,y+.6,3.5+a*1.4,y+4.6,3.4,.8,c);k.box(6,3.5,1.6,15.4,4.2,.6,4,0x7c5f57)
 const j=10
 k.deck(k.rect(j,-4.72,4.72,5.68,-.12),.45,0xa8a8a5)
 k.stairs(j,-4.71,4.71,5.67,3)
 k.columns(j,[-4.28,4.28],5.25,0,3.7,.6,0x858888,false)
 k.box(j,0,2.84,3.63,9.94,3.02,5.76,0xbec2c7)
 for(const x of [-3.34,-1.67,0,1.67,3.34])k.box(j,x,5.732,3.63,.018,3.02,.02,0x80888b)
 k.sign(j,0,5.78,5.98,'S4-1 전자정보3관',.5,'#eff1ef',k.p,4.43)
 k.sign(j,0,5.78,5.07,'전자정보대학 소프트웨어학부',.61,'#285198',k.p,7.9)
 k.sign(j,0,5.78,4.5,'School of Computer Science',.36,'#285198',k.p,4.58)
 for(const x of [-2,2])for(const z of [2,4.5])k.box(j,x,z,3.6,.25,.04,.25,0xfffbe3)
 for(const z of [1.55,5.26])k.box(j,0,z,.464,7.5,.025,.31,0xe0b63f)
 k.box(j,-1.69,3.43,.465,.32,.028,3.7,0xe0b63f)
 strip(k,j,-3.98,3.98,.45,3.61,'smoke/cw/3.15',.24)
 k.door(j,-1.26,.31,{w:3.52,h:2.74,y:.45,canopy:0,path:7,known:true,trim:0x9ca0a0});k.door(6,-2.6,2.65,{w:3.4,canopy:0});back(k,3)
}
designs[76]=k=>{k.mass(k.p,0,8.4,{all:'brick/wide/4.1',3:'brick/pair/4.1',2:'brick/blank'},{cope:0xb39181});k.box(0,-E(k,0)+1,.3,0,.5,8.8,.8,0xc0392f);zigzag(k,0,7,8.2,WHITE,5.6,4,1.8);k.sign(0,-4,.12,7.4,'E8-4 제1공장동',.9);k.door(0,-3,0,{w:4,h:3.2,canopy:1.8,known:true,path:6});back(k,1,10);
 k.sign(2,1,.17,7.35,'E8-4   제1공장동',.92,'#f0ede7',k.p,7.29)
 k.box(2,-4,.21,0,.13,8.05,.16,0xa2a7a6)
 for(const x of [-1,3,7])strip(k,2,x-1.27,x+1.27,.71,1.91,'smoke/cw/1.2',.12)
}
designs[77]=k=>{k.mass(k.p,0,6.4,{all:'brick/wide/6.4'},{cope:0xcfcfc9});for(let i=0;i<4;i++)k.gable(k.rect(0,-E(k,0)+i*8.7,-E(k,0)+i*8.7+8.7,-1,-42),1,6.2,1.8,0x9aa3a6,.05);k.door(0,-4,0,{w:4.4,h:3.8,canopy:1.8,known:true,path:6});k.door(1,8,0,{w:4,h:3.6,canopy:0,main:false});k.sign(0,6,.12,5.4,'E8-5 제2공장동',.8);
 for(const x of [-13,3,13]){
 k.box(0,x,.24,0,.18,6.6,.18,0xc4c7c6,pole)
 k.fins(0,x+.35,x+3.05,16,3.32,1.4,.034,.064,.21,0x505658)
 }
}
// 79 제5공학관: 회색 10층, 세로로 막힌 끝벽과 파란 줄
designs[79]=k=>{k.mass(k.p,0,38.4,{all:'gray/pair/3.8',0:'gray/blank',2:'gray/blank'},{cope:0xd0d2d2});for(const j of [1,3]){const W=E(k,j);bands(k,j,-W,W,3.8,37,3.8,.18,0xd3d5d5,.35)}strip(k,3,16,20,3.8,39,'cblue/cw/3.8',.4);k.box(0,0,.3,0,1,38.4,.6,0xc9cbcb);for(const s of [-E(k,0),E(k,0)])k.box(0,s,.2,0,1.2,38.6,.8,0xd3d5d5);k.mass(k.rect(3,-8,14,-3,-14),38.4,42.4,'gray/blank',{cope:0xd0d2d2});gate(k,3,18,'제5공학관',0xd3d5d5,11,5);k.door(3,-20,0,{w:3.4,canopy:2,main:false});back(k,1,10);k.sign(0,0,.65,36.4,'E8-10',1.4,'#24409a');
 for(const x of [14.8,21.2])for(let y=7.6;y<36;y+=3.8){
 k.box(3,x,.63,y,.88,.71,.78,WHITE)
 k.box(3,x,1.04,y+.11,.53,.49,.05,0x585e64)
 }
}
// 80 중앙도서관 구관(N12): 화강석 4층, 가운데가 두 층 깊이로 패인 현관
designs[80]=k=>{
 k.mass(k.p,0,16.4,{all:'ltile/pair/4',0:'ltile/wide/4',2:'ltile/wide/4'},{cope:GRAN});for(const [j,name] of [[1,'충북대학교 중앙도서관'],[3,'중앙도서관']]){const W=E(k,j);k.mass(k.rect(j,-13,13,1.6,-6),9.4,18,{all:'granite/blank'},{cope:GRAN,soffit:0xc4c0b6});for(const s of [-11.8,11.8])k.box(j,s,.9,0,2.4,9.6,1.8,GRAN);strip(k,j,-10.6,10.6,.2,9.4,'smoke/cwband/4.4',.05);for(let i=0;i<8;i++)k.box(j,-8.4+i*2.4,1.62,11,1.1,1.7,.1,0x4d6a7a,glassBox)
  k.sign(j,0,1.68,15.6,name,1.4,'#4a463f');k.columns(j,[-5.6,5.6],1.3,0,9.4,1,GRAN);k.door(j,0,.12,{w:7,h:3.2,canopy:0,known:true,path:12,steps:4});bands(k,j,-W,-13.4,4,15,4,.05,0xa5a197,.06);bands(k,j,13.4,W,4,15,4,.05,0xa5a197,.06)}
 k.sign(0,-16,.12,14.6,'N12',2.2,'#6a655c');k.door(0,6,0,{w:4,canopy:2.4,main:false});k.box(1,20,-14,16.4,.25,11,.25,0xb7bcbe,pole)
}
// 81 중앙도서관 신관: 흰 벽에 세로로 긴 검은 창, 유리 1층, 짙은 옥상 띠
designs[81]=k=>{
 const h=24.4;k.mass(k.p,0,4.6,{all:'smoke/cw/4.6',6:'silver/blank'},{cope:null});k.mass(k.p,4.6,h,{all:'silver/blank'},{cope:0x4a4f55,soffit:0xd8d8d4});for(const j of [3,4,5]){const W=E(k,j),n=Math.round(W*2/3.1);for(let f=0;f<5;f++)for(let i=0;i<n;i++)k.box(j,-W+(i+.5)*W*2/n+(f%2?.35:-.35),.06,5.4+f*3.7,1.05,2.9,.16,0x3f4c55,glassBox);k.box(j,0,.3,h-.3,W*2+.6,1,.9,0x4a4f55);k.box(j,0,.25,4.2,W*2,.6,.8,0xcfd2d2)}
 k.mass(k.rect(4,-12,12,-4,-16),h,h+3,{all:'metal/blank'},{cope:0xb7bcbe});const a=k.edge(0);strip(k,0,-19,-13,4,17,'smoke/cw/3.6',1.4);k.door(4,-14,.1,{w:5,h:3.2,canopy:3,known:true,path:9});k.door(3,0,.1,{w:5,h:3.2,canopy:3});k.sign(3,0,.4,22.9,'중앙도서관',1.2,'#2f3a42');k.door(5,0,.1,{w:4,canopy:2.4})
}
designs[82]=k=>{k.mass(k.p,0,8,{all:'paint/ribbon/3.9',5:'paint/sparse/3.9',7:'paint/sparse/3.9'},{cope:WHITE});for(const j of [6,0])old(k,8,[j],3.9);k.door(6,4,0,{w:3.8,canopy:2.4,known:true,path:5});k.sign(6,4,.35,4.3,'중앙연구소',.7);back(k,3)}
designs[85]=k=>{k.mass(k.p,0,4.4,{all:'gray/blank',0:'dark/blank'},{cope:0xb9bbba});for(let i=0;i<4;i++){k.box(0,-9+i*6,.08,0,4.8,3.5,.12,0xb7bcbf);for(let b=0;b<6;b++)k.box(0,-9+i*6,.16,.3+b*.55,4.7,.05,.04,0x8f969a)}k.door(3,2,0,{w:2.2,canopy:1.2,known:true,path:3});k.sign(0,0,.2,3.95,'차고',.5)}
// 86 첨단바이오 연구센터(S20): 흰 틀 안 청록 유리, 붉은 벽, 북쪽 흰 돌벽 현관
designs[86]=k=>{
 k.mass(k.p,0,8.4,{all:'paint/cwband/4.1',10:'granite/blank',5:'granite/blank',8:'granite/blank',4:'granite/sparse/4.1'},{cope:WHITE});k.mass(k.rect(3,-23,20,0,-17.6),8.4,24.6,{all:'paint/blank',0:'teal/cw/3.9',2:'aquaw/slit/3.9',1:'cred/slit/3.9'},{cope:WHITE});k.mass(k.rect(15,-19,19,0,-15),8.4,20.6,{all:'paint/blank',0:'aquaw/slit/3.9',2:'teal/cw/3.9'},{cope:WHITE})
 for(const [j,a,b,h] of [[3,-23,20,24.6],[17,-28,29,24.6],[15,-19,19,20.6]]){k.frame(j,a,b,8,h-7.4,.9,1.6,.7,WHITE);k.box(j,(a+b)/2,.5,12.3,b-a,.4,1,WHITE);k.box(j,(a+b)/2,.5,16.2,b-a,.4,1,WHITE)}strip(k,17,-28,28,8.8,24,'aquaw/slit/3.9',.15);strip(k,16,-3,3,3.8,24,'teal/cw/3.9',.6);strip(k,2,-3.4,3.4,0,24.8,'cred/sparse/3.9',.3)
 for(const [j,s] of [[17,-10],[17,10],[3,0]])k.columns(j,[s-8,s,s+8],1,0,4.1,.6,WHITE,false);k.box(9,0,2,0,.8,8.6,6,GRAN);k.box(11,-4,4,4.2,18,.7,7,WHITE);k.columns(11,[-12,4],7,0,4.2,.6,WHITE);k.box(3,14,3.4,0,10,8.6,.7,GRAN);k.door(3,0,0,{w:6,h:3.2,canopy:3.4,known:true,path:9});k.door(17,0,0,{w:5,h:3,canopy:3});k.door(11,-4,0,{w:4.4,canopy:0});k.sign(3,14,3.8,6.4,'첨단바이오연구센터',1,'#4a4640')
;
 for(const [j,a,b,n] of [[3,-22.6,19.6,24],[17,-27.5,27.5,30]]){
 k.fins(j,a,b,n,8.64,15.67,.19,.67,.63,WHITE)
 k.box(j,(a+b)/2,.48,20.15,b-a,.32,.93,WHITE)
 }
}
designs[88]=k=>{k.mass(k.p,0,5,{all:'paint/sparse/5'},{cope:WHITE});const x=k.p.reduce((a,q)=>a+q[0],0)/k.p.length,z=k.p.reduce((a,q)=>a+q[1],0)/k.p.length;part(x,k.y0+3,z,7,4,7,0xdfe3e4,0,(()=>new T.SphereGeometry(.5,32,12,0,Math.PI*2,0,Math.PI/2))());k.door(0,0,0,{w:1.8,canopy:1,known:true,path:3})}
// 89 박물관(S9): 흰 석재판의 창 없는 상자, 파란 글씨
designs[89]=k=>{
 k.mass(k.p,0,13.1,{all:'wtile/blank',1:'terra/wide/4.35',4:'wtile/sparse/4.2',3:'wtile/sparse/4.2'},{cope:0xd9d8d2})
 const W=E(k,1)
 strip(k,1,W-10,W,0,13.05,'terra/blank',.14)
 for(const y of [0,3.1,7.45,11.8])k.mass(k.rect(1,-W,W,.27,-.34),y,y+(y===0?.92:1.31),'wtile/blank',{cope:null})
 strip(k,1,-W,-W+3,0,12.21,'azure/cw/2.05',.41)
 k.box(1,-W+5.28,2.26,3.68,10.51,.78,4.48,0xd9d9d4)
 k.sign(1,-W+5.28,4.55,4.05,'충북대학교 박물관',.57,'#485265',k.p,6.62)
 k.door(1,-W+5.28,.41,{w:4.85,h:3.15,canopy:0,known:true,path:8,steps:true})
 back(k,4,6)
}
designs[90]=k=>{k.mass(k.p,0,4.2,{all:'cream/wide/4.2'},{cope:null});k.hip(k.p,4.2,2.4,0xc0694a,.1,.7);for(const [i,c] of [[0,0xe0b13c],[1,0x6fae5b],[2,0x4f8fc4]])k.box(2,-3+i*3,.14,.2,.5,3.6,.1,c);k.door(2,0,0,{w:2.4,canopy:1.6,known:true,path:4});k.sign(2,0,.16,3.7,'직장어린이집',.45,'#3b4a52')}
// 91 공과대학 토목공학관(E8-6): 벽돌 4층, 서쪽 모서리 흰 계단탑
designs[91]=k=>{brk(k,15.8,'brick',[],{step:3.8,lint:false,more:{5:'brick/sparse/3.8'}});for(const j of [0,1,3,4]){const W=E(k,j);bands(k,j,-W,W,3.6,15,3.8,.14,LINT,.18)}k.mass(k.rect(5,-E(k,5)-.4,-E(k,5)+7.4,.5,-7),0,19.4,{all:'paint/blank'},{cope:WHITE});strip(k,5,-E(k,5)+1.6,-E(k,5)+6,15.6,18,'smoke/cw/2.4',.65);strip(k,2,-9.2,9.2,0,16.8,'brick/sparse/3.8',.3);k.sign(5,-5.2,.66,14.6,'토목공학관',1.1);k.door(5,2,0,{w:3.6,canopy:2.2,known:true,path:6});k.box(3,0,2.4,3.2,10,.8,4.8,WHITE);k.columns(3,[-4.4,4.4],4.2,0,3.2,.5,WHITE);k.door(3,0,0,{w:4.4,canopy:0});k.sign(3,0,4.85,3.6,'토목공학관',.65);back(k,0,10);
 for(const x of [-9,-3,4,9])k.box(5,x,.31,0,.13,15.6,.13,0x863d30,pole)
}
designs[92]=k=>{k.mass(k.p,0,6.4,{all:'brick/slit/6.4',3:'brick/blank'},{cope:0xa9a59c});for(const s of [-8,0,8])k.box(4,s,.1,.4,3.4,3,.14,0x8f979b);k.door(4,11,0,{w:2.4,canopy:1.2,known:true,path:3});for(let i=0;i<3;i++)k.box(2,-6+i*6,2.4,0,2.6,2.4,2,0x9fa8a6)}
// 94 학연산공동교육관(E10): 갈색 벽돌 6층, 남서쪽 끝 벽돌탑과 흰 발코니
designs[94]=k=>{
 k.mass(k.p,0,23,{all:'terra/ribbon/3.8',5:'russet/blank',0:'terra/slit/3.8',16:'terra/slit/3.8'},{cope:0x9d7a6c});for(const j of [2,12]){const W=E(k,j);bands(k,j,-W,W,3.8,22,3.8,.2,0xb08d7e,.3)}strip(k,14,-7,7,0,24.6,'terra/pair/3.8',.4);k.mass(k.rect(5,-6.3,1.4,.4,-8),0,25.6,'russet/blank',{cope:0x9d7a6c});loggia(k,9,0,2.2,23,3.8,1.2);loggia(k,5,4,3.8,23,3.8,1.3)
 gate(k,12,0,'학연산공동교육관',0xc7ab9d,12,5);k.door(2,-10,0,{w:4,canopy:2.4});k.door(5,4,.1,{w:2.8,canopy:0,main:false});for(let i=0;i<4;i++)k.brace(12,-14+i*6,23.6,-10+i*6,25.4,-5,.14,0x2a3d58)
;
 strip(k,5,-2.3,.6,.76,24.6,'silver/slit/3.7',.61)
}
// 95 학연산공동기술연구원(E9): 은색 판 9층, 청록 유리 모서리와 띠창
designs[95]=k=>{
 k.mass(k.p,0,34.6,{all:'silver/cwband/3.8',3:'silver/blank'},{cope:0xd2d6d6});const W=E(k,0);strip(k,0,W-16,W,8,35.4,'teal/cw/3.8',.35);strip(k,1,-E(k,1),E(k,1),8,35.4,'teal/cw/3.8',.35);k.mass(k.rect(0,-W,-W+12,.6,-22.8),0,36.4,{all:'silver/sparse/3.8',3:'silver/slit/3.8'},{cope:0xd2d6d6});for(let y=8;y<34;y+=7.6)k.box(0,W-8,.45,y,16,1,.5,0xcdd2d2)
 k.mass(k.rect(1,-8,8,7,0),0,7.6,{all:'teal/cw/3.8'},{cope:0xd2d6d6});k.box(0,-4,3,3.8,13,.7,6,0xd2d6d6);k.columns(0,[-9.6,1.6],5.2,0,3.8,.6,0xd2d6d6);k.door(0,-4,.05,{w:6,h:3.1,canopy:0,known:true,path:8});k.sign(0,-4,6.05,4.15,'학연산공동기술연구원',.7);k.sign(0,-W+6,.75,34.4,'E9',1.6,'#24409a');back(k,2,10)
}
designs[96]=k=>{k.mass(k.p,0,8.6,{all:'cocoa/blank',6:'cocoa/pair/4.2',9:'cocoa/sparse/4.2'},{cope:0x7f695f});gate(k,6,2,'합동강의실',0xab9488,9,4.4);back(k,0);k.door(5,0,0,{w:3,canopy:1.8,main:false});k.sign(5,3,.12,7.4,'E8-2',1.2)}
// ── 이름 없는 건물 ── 농장 온실과 비닐하우스는 위성사진 배열을 따른다
designs[145]=k=>{
 const w=E(k,2)
 k.mass(k.p,0,3.45,{all:'brick/blank'},{cope:CONC,autoRoof:false})
 k.box(2,0,1.88,3.04,w*2+.35,.51,4,WHITE)
 k.columns(2,[-w+.21,-w*.35,w*.35,w-.21],3.59,0,3.08,.14,0xb1b5b3,false)
 k.box(2,-3.78,.25,0,1.29,2.45,.52,0xe2dfd6)
 k.box(2,3.72,.45,.37,1.08,1.59,.84,0xcb9824)
 k.door(2,0,.03,{w:1.37,h:2.31,canopy:0,path:5})
}
designs[98]=k=>glasshouse(k,1,2.8,1.8,1)
designs[99]=k=>{k.mass(k.p,0,4.6,{all:'brick/pair/4.6'},{cope:null});k.gable(k.p,1,4.6,2.2,0x8f9a9d);k.door(1,0,0,{w:3,h:2.8,canopy:1.4,path:3})}
designs[102]=k=>{brk(k,11.8,'orange',[0,2],{step:3.8,end:'sparse'});gate(k,1,0,'농업전문창업보육센터',0xc79a86,9,4);back(k,3,6)}
for(const [i,j,text] of [[110,0,'paint/sparse/3.2'],[111,0,'paint/sparse/3.2']])designs[i]=k=>{k.mass(k.p,0,3.2,{all:text},{cope:null,eave:.4,eaveColor:0x9a9d9b});k.door(j,0,0,{w:1.8,canopy:0,path:2})}
for(const i of [109,112,113,114,115,116,117,118,119,120,121])designs[i]=k=>vinyl(k,E(k,0)>E(k,1)?0:1,2.9)
for(const i of [132,133,134,135,136,137,138,139,140,141,142])designs[i]=k=>i%3?vinyl(k,E(k,0)>E(k,1)?0:1,2.8):glasshouse(k,E(k,0)>E(k,1)?0:1,2.4,1.4)
for(const i of [122,123,124])designs[i]=k=>{k.mass(k.p,0,4.4,{all:i===124?'metal/sparse/4.4':'terra/pair/4.4'},{cope:0xc9c6bd});k.door(i===123?1:1,0,0,{w:3,h:2.8,canopy:1.4,path:3})}
designs[129]=k=>{k.mass(k.p,0,7.6,{all:'terra/pair/3.7'},{cope:LINT});k.door(0,0,0,{w:2.8,canopy:1.6,path:3})}
designs[146]=k=>{k.mass(k.p,0,4.2,{all:'smoke/shop/4.2',2:'brick/blank'},{cope:null,eave:.8,eaveColor:0x5a5f61});k.door(0,0,0,{w:3,canopy:0,path:4})}
designs[148]=k=>{k.mass(k.p,0,4.4,{all:'gray/sparse/4.4'},{cope:0xb9bbba});k.door(3,0,0,{w:3,canopy:1.6,path:3})}
designs[154]=k=>{
 k.mass(k.p,8.12,12.46,{all:'sky/cw/2.14'},{cope:0x596470,soffit:0x596470})
 for(const j of [0,1,3,4]){
  const W=E(k,j)
  for(const y of [8.12,11.79])k.box(j,0,.05,y,W*2,.78,.22,0x4e5864)
 }
 for(const s of [-10,-6,5,6])k.columns(1,[s],-.36,0,8.15,.29,0x525b64,false)
 k.columns(0,[-5,6],-.36,0,8.15,.31,0x525b64,false)
 k.open(k.p);k.enter(1,0,0,{path:0})
}
for(const [i,text] of [[100,'brick/sparse/3.4'],[101,'paint/sparse/3.4'],[105,'metal/sparse/3.4'],[106,'metal/sparse/3.4'],[107,'paint/sparse/3.4'],[108,'brick/pair/4'],[125,'metal/sparse/3.4'],[126,'metal/sparse/3.4'],[127,'paint/sparse/3.2'],[128,'redpanel/blank'],[130,'umber/sparse/3.4'],[131,'paint/sparse/3.2'],[143,'metal/sparse/3.4'],[144,'metal/sparse/3.4'],[149,'paint/sparse/3.4'],[150,'brick/sparse/3.6'],[151,'metal/sparse/4.4'],[152,'paint/sparse/3.2'],[153,'paint/sparse/3.2']])designs[i]=k=>{let j=0;k.p.forEach((_,q)=>{if(E(k,q)>E(k,j))j=q});k.mass(k.p,0,3.6,{all:text},{cope:null,eave:.45,eaveColor:0x9a9d9b});k.door(j,0,0,{w:Math.min(2.2,E(k,j)*1.2),canopy:0,path:2})}

designs[147]=k=>{
 k.mass(k.p,0,7.87,{all:'redpanel/bays/3.9',0:'redpanel/wide/3.9'},{cope:0x9f4f38})
 for(const j of [0,1,2,3])k.box(j,0,.05,3.36,2*E(k,j),.68,.16,0xf3dccb)
 strip(k,0,4.73,7.94,1.03,6.58,'wtile/cw/1.9',.18)
 k.box(0,-1.46,.81,2.73,3.25,.32,1.72,0xe9ddd0)
 k.door(0,-1.46,0,{w:1.65,canopy:0,trim:0xc2c2be,path:2.6})
 k.door(0,2.44,0,{w:2.4,canopy:0,main:false})
}
}
