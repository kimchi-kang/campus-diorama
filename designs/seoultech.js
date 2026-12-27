// 서울과학기술대학교. 카카오 로드뷰(2025~2026년 6월)와 지도 윤곽을 보고 적었다.
// 나무에 가려 보이지 않은 건물은 각 줄에 '가림'이라고 적었다. 사진에 안 나온 면은 보이는 면과 같은 재료로 추정했다.
{
const E=(k,j,poly)=>k.edge(j,poly).L/2
const strip=(k,j,s0,s1,y0,y1,text,out=.18,poly)=>k.mass(k.rect(j,s0,s1,out,-.4,poly),y0,y1,text,{cope:null})
const WHITE=0xe4e6e3,STEEL=0x69747b
// 대운동장: 붉은 육상 트랙 안의 인조잔디 축구장
D.areas[4][0]='grass';D.areas.push(['pitch',[[-80,-48],[80,-48],[80,48],[-80,48]].map(([a,b])=>[-79-a*.222+b*.975,322+a*.975+b*.222]),'running']);stadium(D.areas.length-1,8,{lanes:6})
// 서울과학기술대학교 정문(실물 사진 대조): 밝은 회색 화강석 대칭 4문주 포스트앤린텔 + 중앙 네모 천창 탑 + 중앙 원형 계단 화단 + 외측 보행 석주·펜스 + 버스정류장
land.gateZones.push([-192,226,22])
land.extra.push(()=>{
 const g=gateFrame(-192,226,-.92)
 const ST=0xd2d0c8,ST2=0xc3c1b9,GR=0x9c9a92
 // 중앙 2단 원형 화강석 기단(진출입 차로 분리대)
 g.put(0,0,0,7.8,.28,5.8,0xb8b6ae,pole);g.put(0,0,.28,6.8,.26,4.8,0xc9c7bf,pole)
 // 4개의 대칭 사각 화강석 문주(안쪽 2개 11.4m 탑신, 바깥쪽 2개 7.6m)
 for(const s of [-1,1]){
  // 안쪽 중앙 탑 기둥(11.4m)
  g.put(s*2.9,0,.5,1.65,10.9,1.85,ST)
  for(let y=1.3;y<11.2;y+=1.1)g.put(s*2.9,0,y,1.69,.04,1.89,GR)
  // 바깥쪽 차도 문주(7.6m)
  g.put(s*11.4,0,0,1.65,7.6,1.85,ST)
  for(let y=1.1;y<7.5;y+=1.1)g.put(s*11.4,0,y,1.69,.04,1.89,GR)
  // 좌·우 차도 상부 수평 화강석 린텔 빔
  g.put(s*7.15,0,5.95,8.6,1.65,1.72,ST)
  g.put(s*7.15,0,6.15,8.66,.12,1.8,ST2);g.put(s*7.15,0,7.45,8.66,.14,1.8,ST2)
  // 안쪽 기둥 전면 짙은 청록 석재 세로 현판(실제 세로 배치 금박 각인)
  g.put(s*2.9,.95,2.4,.52,2.9,.07,0x1f453e)
  g.label(s*2.9,1.0,3.85,.44,2.65,s<0?'서울과학기술대':'SEOULTECH',{mode:'channel',vertical:true,font:s<0?'serif':'sans',color:'#dfd29d',mainPx:88,depth:.03,metal:.72})
  // 외측 보행로 독립 석주 2기씩 + 낮은 화강석 담장·금속 난간
  for(const u of [s*14.4,s*17.6]){
   g.put(u,0,0,1.05,3.5,1.05,ST);g.put(u,0,3.5,1.22,.22,1.22,ST2)
  }
  g.put(s*16.0,0,0,3.2,.65,.42,ST2)
  for(let k=-1.2;k<=1.2;k+=.3)g.put(s*16.0+k,0,.65,.05,1.25,.05,0x3f464a)
  g.put(s*16.0,0,1.85,3.2,.06,.08,0x3f464a)
 }
 // 중앙 린텔 + 상부 천창 프레임(하늘이 뚫린 네모 개구부)
 g.put(0,0,5.95,5.9,1.65,1.72,ST);g.put(0,0,10.1,7.5,1.3,1.85,ST)
 // 중앙 기둥 사이 화강석 석판 표지(실물 사진: 밝은 베이지 석재 비석 + 절제된 청동 입체 교명)
 g.put(0,0,.55,3.8,4.6,.46,0xd6d1c6)
 g.put(0,0,.55,4.0,.28,.62,0xbcb7ac);g.put(0,0,5.15,3.95,.18,.56,0xc2bdb2)
 g.label(0,.25,3.0,3.2,2.2,'서울과학기술대학교',{mode:'carved',font:'serif',sub:'SEOULTECH',color:'#2e343a',subColor:'#6e5c34',mainPx:84,subPx:46,track:.16})
 g.label(0,-.25,3.0,3.2,2.2,'서울과학기술대학교',{mode:'carved',font:'serif',sub:'SEOULTECH',color:'#2e343a',subColor:'#6e5c34',mainPx:84,subPx:46,track:.16,flip:true})
 // 차량 차단기, 화분 행렬, 버스정류장
 g.barrier(-9.8,-1.8,1,3.4);g.barrier(9.8,-1.8,-1,3.4)
 for(let i=-3;i<=3;i++)if(i){g.put(i*2.2,4.4,0,.7,.52,.7,0x4a4c4e,pole);g.put(i*2.2,4.4,.5,.62,.36,.62,i%2?0xd94b38:0xe6b635,ball)}
 g.busStop(16.8,5.6,'서울과기대 정문',0x1f6b47)
 g.register('서울과학기술대학교 정문',11.8,28)
})

// 100주년기념관. 북쪽 석재 기단과 환기 루버, 상부 유리
designs[0]=k=>{
 k.mass(k.p,0,12,{all:'azure/cw/4',0:'silver/ribbon/4',1:'silver/ribbon/4',2:'silver/ribbon/4'})
 k.mass(k.rect(1,-24,22,-6,-30),12,17,'cobalt/cw/4.6')
;
 for(const j of [3,7]){
  const w=E(k,j)
  strip(k,j,-w,w,0,3.5,'ltile/blank',.18)
  k.louvers(j,-w+.5,w-.5,2.12,1.01,.096,.32,0x767772)
  k.fins(j,-w+.49,w-.49,Math.round(w/1.2)+1,2.09,1.09,.09,.21,.46,0xdfded6)
  k.box(j,0,.45,3.23,w*2,.35,.72,0xbec2bf)
 }
 k.door(5,0,.09,{w:5,canopy:1.71,path:6})
}
// KB학사: 흰 고층동 + 기둥으로 띄운 격자 발코니 저층
designs[1]=k=>{
 const W=E(k,0)
 k.mass(k.pull(0,2.6),0,4.6,'teal/cw/4.6',{cope:null})
 k.mass(k.p,4.6,38,{all:'wtile/punch/3.1',0:'wtile/pair/3.1'})
 for(const s of [-W*.86,-W*.62])for(let h=7.6;h<36;h+=3.1){k.box(0,s,.65,h-1.2,3.4,.18,1.3,WHITE);k.box(0,s,1.25,h-1,3.4,1,.08,0x9cc3c2,glassBox)}
 const wing=k.rect(0,W*.02,W*.82,5.4,-.2);k.mass(wing,8.2,15.6,{all:'wtile/wide/3.7',0:'wtile/grid/3.7'},{soffit:0xd4d8d6})
 k.frame(0,-W*.4,W*.4,8.2,7.4,.35,.9,.45,WHITE,wing)
 for(let i=0;i<=8;i++)k.box(0,(i/8-.5)*W*.8,.42,8.4,.22,7,.8,WHITE,cube,wing)
 k.box(0,0,.42,11.8,W*.8,.3,.8,WHITE,cube,wing);k.box(0,0,.5,15.6,W*.8,1,.1,0x9aa5a8,cube,wing)
 k.columns(0,[-.86,-.7,-.54,-.38,-.22].map(f=>f*W),-.5,0,4.7,.8,WHITE);k.columns(0,[.08,.32,.56,.78].map(f=>f*W),4.6,0,8.3,.8,WHITE)
 k.open(k.rect(0,-W,W,.2,-2.4));k.door(0,W*.3,-2.6,{w:5,canopy:0,path:6})
}
// SeoulTech인재원: 청색 틀과 회색 판재, 왼쪽은 유리 계단실
designs[2]=k=>{
 // 47번 인재원. 개원 사진의 청색 사각틀과 실외기, 옆 유리 코어
 const j=1,W=E(k,j),blue=0x236098
 k.mass(k.p,0,11.86,{all:'wtile/pair/3.9',1:'wtile/blank',0:'tan/pair/3.9'},{cope:WHITE})
 strip(k,j,-W,-W+3.15,.12,12.76,'smoke/cw/3.12',.42)
 k.box(j,-W+3.2,.5,0,.38,12.77,.71,WHITE)
 k.frame(j,-7.72,5.14,3.52,9.25,.49,.68,.71,blue)
 k.frame(j,5.1,W-.12,3.52,8.63,.31,.47,.35,0x626d78)
 k.sign(j,-.39,.35,11.09,'SEOULTECH 인재원',.72,'#253b54',k.p,7.68)
 k.sign(j,4.91,1.11,12.51,'47',.86,'#ffffff')
 for(const x of [-5.66,-1.65,2.36,6.83,9.55])for(const y of [5.16,8.67]){
 const w=x>5?1.72:2.28
 k.box(j,x,.11,y,w,1.58,.26,0x48555b)
 k.box(j,x,.25,y+.065,w-.12,1.46,.06,0x70898d,glassBox)
 k.box(j,x,.3,y,.055,1.58,.061,0xcbd1d1)
 k.box(j,x-.76,.52,y-.81,.99,.74,.83,0xdedbd0)
 k.box(j,x-.76,.96,y-.74,.65,.59,.07,0x5d6668)
 k.fins(j,x-1.08,x-.44,9,y-.74,.59,.022,.054,.99,0xc1c3bd)
 }
 strip(k,j,-4,4,0,3.32,'smoke/cw/3.32',.21)
 k.door(j,0,.24,{w:4.4,h:2.95,canopy:0,path:6})
}
// 국제관: 흰 타일 5층, 1층은 어두운 유리 필로티, 도로 쪽은 흰 난간 발코니
designs[3]=k=>{
 const W=E(k,0);k.mass(k.pull(0,2.4),0,4.4,'smoke/cw/4.4',{cope:null})
 k.mass(k.p,4.4,20.4,{all:'wtile/pair/4',0:'wtile/wide/4'})
 for(let h=4.4;h<20;h+=4){k.box(0,0,.8,h-.1,W*2,.3,1.7,WHITE);for(const a of [.45,.8,1.15])k.box(0,0,1.6,h+a,W*2,.09,.07,WHITE)}
 k.columns(0,[-.95,-.6,-.25,.1,.45,.8].map(f=>f*W),-.6,0,4.5,.7,0xd7d9d6,false)
 strip(k,8,-6,6,1,19,'cobalt/cw/4');k.open(k.rect(0,-W,W,.2,-2.2));k.door(0,0,-2.4,{canopy:0,w:4});k.door(7,0,0,{main:false,color:WHITE})
}
// 누리학사: 분홍빛 붉은 판, 흰 창틀, 동마다 다른 높이
designs[4]=k=>{
 k.mass(k.p,0,27,{all:[[3.4,'granite/wide/3.4'],[27,'pink/pair/3.1']]})
 k.mass(k.rect(3,-E(k,3)+4,8,-2,-14),27,33,'pink/pair/3.1');k.mass(k.rect(15,-7,7,-1,-15),27,33.2,'pink/pair/3.1')
 for(const [j,s] of [[14,0],[9,0],[4,0]])strip(k,j,s-1.6,s+1.6,3.4,28,'wtile/cwband/3.1')
}
// 다빈치관: 흰 타일 기단, 파란 유리, 굵은 원기둥과 돌출 처마
designs[5]=k=>{
 const W=E(k,0),back=k.pull(0,5)
 k.mass(k.p,0,5.6,{all:'wtile/wide/5.6',0:'wtile/strip/5.6'},{cope:WHITE})
 k.mass(k.pull(0,3),5.6,13.4,{all:'wtile/pair/3.9',0:'cobalt/cwband/3.9'},{cope:null})
 k.mass(back,13.4,28,{all:'wtile/pair/3.65',0:'cobalt/cwband/3.65'})
 for(const s of [-1,1])k.mass(k.rect(0,s>0?W-9:-W,s>0?W:-W+9,.05,-12),5.6,24,'wtile/pair/3.65')
 k.box(0,0,-.8,13.2,W*2-18,.5,5.4,WHITE);for(let i=0;i<5;i++)k.box(0,0,1.5+i*.45,13.3,W*2-18,.1,.16,0xb8c2c6)
 k.columns(0,[-.68,-.42,-.16,.16,.42,.68].map(f=>f*W),-.9,5.6,7.8,1.15,0xdfe1df)
 k.columns(0,[-6.6,6.6],1.4,0,13.2,1.3,0xdfe1df);k.box(0,0,2.6,5.3,15.5,.5,6.4,0xd6dcdc);k.sign(0,0,5.9,5.8,'ART & DESIGN',1.1,'#7d898e')
 k.door(0,0,.1,{w:9,h:4,canopy:0,known:true,path:10})
}
// 다산관: 밝은 회베이지 미장 3층, 좁은 창이 두 개씩, 가운데 중정
designs[6]=k=>{
 k.mass(k.p,0,12.2,{all:'cream/slit/3.9',hole:'cream/bays/3.9'},{holes:D.buildings[6][3],cope:0xe3dfd5})
 k.door(4,0,0,{w:4.4,canopy:3,known:true,path:7});k.columns(4,[-3,3],2.6,0,3,.45,0xd8d4c9,false)
}
// 대륙관: 베이지 2층 본관, 붉은 회색 지붕, 가운데 돌출 현관
designs[7]=k=>{
 k.mass(k.p,0,8.4,{all:'beige/grid/4.1'},{eave:.6,eaveColor:0xb39a93,roof:0xa98983})
 k.hip(k.pick(0,1,2,23),8.5,2,0xa98983,.4);k.hip(k.pick(13,14,15,16),8.5,2,0xa98983,.4)
 k.fins(5,-9,9,6,0,8,.5,.5,.2,0xddd0b4);k.fins(9,-9,9,6,0,8,.5,.5,.2,0xddd0b4)
 k.mass(k.rect(7,-4.5,4.5,3,-1),4,8.8,'beige/grid/4.4');k.columns(7,[-4,4],2.6,0,4,.6,0xddd0b4,false);k.door(7,0,0,{canopy:0,w:3.6,known:true,path:7})
}
// 대학본부: 서쪽 흰 타일 동과 옥상 테라스, 유리 아트리움, 뒤쪽 높은 탑, 남쪽 벽 위 철제 차양
designs[8]=k=>{
 const W=E(k,3),w=E(k,2)
 k.mass(k.p,0,15.6,{all:'wtile/ribbon/3.9',3:'wtile/pair/3.9',9:'teal/cw/3.9',7:'teal/cw/3.9'})
 const west=k.rect(2,-w-.1,w+.1,.3,-12);k.mass(west,0,12,{all:'wtile/ribbon/3.9',0:'teal/cwband/3.9'},{roof:0xb9b7ae})
 for(const h of [3.9,7.8])k.box(0,0,.6,h,w*2-3,.12,1.2,STEEL,cube,west)
 k.crown(west,12,4,.4,WHITE,3);k.box(0,0,.9,15.9,w*2+1,.16,2.6,STEEL,cube,west)
 k.mass(k.rect(14,-10.5,11,.1,-13),0,28,{all:'wtile/pair/3.9'});k.mass(k.rect(14,-6,2,-3,-10),28,31,'wtile/blank')
 k.mass(k.rect(3,-W+11.5,-W+23,.5,-9),0,18,{all:'teal/cw/3.9'},{roof:0x9fb4b6});k.fins(3,-W+11.5,-W+23,5,0,18,.12,.3,.7,0x4e6d74)
 for(let i=0;i<14;i++)k.box(3,-W+24+i*2.4,1.6,16.4,.16,.3,5.4,STEEL);for(const o of [-.6,1.4,3.6])k.box(3,8,o,16.7,W*2-23,.16,.2,STEEL)
 k.fins(3,-W+25,W-1,8,0,16.2,.5,1.4,.6,0xe8e9e6)
 k.door(3,-W+17,.5,{w:4.4,h:3,canopy:3.4,color:0x8fa3a6,known:true,path:9})
}
// 도서관 별관: 붉은 벽돌 2층, 흰 세로 벽, 곡면 유리 캐노피
designs[9]=k=>{
 k.mass(k.p,0,8.8,{all:'orange/bays/4.2',5:'orange/ribbon/4.2'},{cope:0xd9d6cc})
 for(const j of [4,2,0])for(let s=-E(k,j)+1;s<E(k,j);s+=6.4)k.box(j,s,.35,0,.55,9,.9,0xe6e4dc)
 k.mass(k.rect(0,-7,7,.4,-6),0,9.6,'paint/strip/4.6');k.door(2,0,0,{w:4,canopy:3.4,color:0xaec9cc})
}
// 도서관·정보전산원: 2026년 6월 로드뷰 기준 개축 공사 중. 철골 골조와 흰 가림벽
designs[10]=k=>{
 const RUST=0x7c4637,W=E(k,1),H=E(k,0)
 k.mass(k.p,0,4.6,'paint/blank',{roof:0xa9a59a,cope:0xd4d6d4})
 const inner=k.rect(1,-W+7,W-7,-6,-2*H+6)
 for(let f=1;f<=4;f++){const y=4.6+f*4;for(let j=0;j<4;j++){const e=k.edge(j,inner);k.box(j,0,0,y-.4,e.L,.45,.4,RUST,cube,inner);k.box(j,0,.12,y-3.4,e.L,2.4,.06,0x3f8f74,glassBox,inner)}
 k.mass(inner,y-.3,y,'dark/blank',{cope:null,roof:0x8f9290,soffit:0x7a7d7c})}
 for(let j=0;j<4;j++)k.fins(j,-E(k,j,inner)+.3,E(k,j,inner)-.3,j%2?8:5,4.4,16.4,.42,.42,0,RUST,inner)
 for(let j=0;j<4;j++)for(let i=0;i<2;i++)k.brace(j,-E(k,j,inner)+i*8,4.6+i*4,-E(k,j,inner)+8+i*8,8.6+i*4,.1,.22,RUST,inner)
 k.enter(2,0,.2,{path:0})
}
// 도예관. 남측 나무 사이로 보이는 적벽돌과 아래층 큰 창
designs[11]=k=>{
 k.mass(k.p,0,8.17,{all:[[4.4,'brick/wide/4.4'],[8.17,'brick/punch/3.77']],1:'brick/blank',3:'brick/blank'},{cope:0x765647})
 k.door(0,-12,0,{w:3.2,h:3,canopy:1.1,path:4})
 k.door(7,0,0,{w:2.3,canopy:0,main:false})
}
// 동아리실: 운동장 옆 낮은 띠 건물, 지붕이 보행로 높이
designs[12]=k=>{k.mass(k.p,0,3.5,'beige/band/3.4',{roof:0xb1aea3,cope:0xd8d3c4});for(const a of [.5,1])k.box(3,0,-.2,3.4+a,E(k,3)*2,.06,.06,0xaeb5b6)}
// 무궁관: 밝은 회색 판과 파란 창 9층, 어두운 저층 유리, 북서 모서리 발코니
const mugung=(k,front,n)=>{
 const W=E(k,front),top=5+n*3.3
 k.mass(k.p,0,5,{all:'dark/cw/5',[front]:'smoke/cw/5'},{cope:null});k.box(front,0,.7,4.7,W*2,.5,2.4,0x575d61)
 k.mass(k.p,5,top,{all:'ltile/wide/3.3',1:'ltile/pair/3.3',3:'ltile/pair/3.3'})
 return top
}
designs[13]=k=>{
 const W=E(k,2),top=mugung(k,2,8);strip(k,2,W-13,W-1,8,top+.8,'cobalt/cwband/3.3',.35);k.columns(2,[-.8,-.5,-.2,.1,.4,.7].map(f=>f*W),1.6,0,4.8,.7,0x9aa1a4,false)
 const w=E(k,3);k.box(3,-w+1.2,.9,0,.6,top,1.8,WHITE);for(let h=8.3;h<top;h+=3.3){k.box(3,-w+3.4,.9,h-.2,4,.25,1.8,WHITE);k.box(3,-w+3.4,1.7,h,4,1.05,.08,0xa9b8bd)}
 k.door(2,W*.3,0,{w:4.4,canopy:3,known:true,path:7});k.door(0,0,0,{main:false})
}
designs[14]=k=>{
 const W=E(k,1),top=mugung(k,1,7);strip(k,1,-W+1,-W+9,5,top+1,'cobalt/cwband/3.3',.35)
 k.mass(k.rect(1,W-13,W+.2,4.6,-.5),0,4.6,'smoke/cw/4.6',{roof:0x6e7476,cope:0x3f4649});k.columns(1,[W-12.4,W-.6],4.2,0,4.6,.5,0x51595d,false);k.door(1,W-6.5,4.6,{w:4,canopy:1.8,known:true,path:6});k.door(3,0,0,{main:false})
}
// 미래관: 밝은 화강석, 청록 커튼월, 기둥으로 띄운 흰 상자
designs[15]=k=>{
 const W=E(k,19),Q=E(k,17)
 k.mass(k.p,0,19.5,{all:'granite/wide/3.9',7:'teal/cwband/3.9',5:'azure/cw/3.9',6:'azure/cw/3.9'})
 strip(k,19,-W+1,W-13,8,18.6,'cobalt/cw/3.6',.4);strip(k,19,-W+1,-W+15,0,8,'teal/cw/4',.3);for(const s of [-W+5,-W+11])k.box(19,s,.9,0,.8,8,.8,0xd5d8d5,pole)
 k.mass(k.rect(17,Q-11,Q+.2,4,-1),7.6,17.6,{all:'paint/blank',0:'paint/ribbon/3.9'},{soffit:0xc9cdca});k.columns(17,[Q-10,Q-1],3.3,0,7.7,.8,WHITE)
 k.door(19,-W+8,.3,{w:4.4,canopy:3,known:true,path:6});k.auto({main:false})
}
// 불암학사: 붉은 벽돌 4층, 갈색 처마, 모서리 흰 곡면 발코니
designs[16]=k=>{
 k.mass(k.p,0,13.8,{all:'rosy/bays/3.4'},{eave:.9,eaveColor:0x5f4335,roof:0x6d5140,thick:.45})
 const c=k.edge(4).at(E(k,4)-.2,.2);for(let h=3.3;h<13;h+=3.4)k.drum(c,1.7,1.7,h,h+1.05,'paint/blank',{sides:18,cope:null,roof:0xcfd0ca})
 k.box(4,E(k,4)-1.4,.2,0,2.6,13.6,.3,0xdedcd4);k.door(5,-3,0,{w:3,canopy:2.4,known:true,path:4})
}
// 상상관: 연회색 판에 짝지은 작은 창, 3층 높이의 어두운 개방 테라스
designs[17]=k=>{
 const W=E(k,0);k.mass(k.p,0,7.6,{all:'granite/ribbon/3.8',4:'azure/cw/3.8'},{roof:0x8f8c80})
 let q=k.pull(0,3);k.mass(q,7.6,10.8,'smoke/cw/3.2',{cope:null});k.mass(k.p,10.8,39.5,{all:'ltile/pair/3.6',4:'ltile/slit/3.6'},{soffit:0xcdd1d0})
 k.columns(0,[-.9,-.55,-.2,.15,.5,.85].map(f=>f*W),-.6,7.6,3.3,.7,0xc6cbcb,false);k.box(0,0,-.1,7.5,W*2,1,.2,0x92989a);k.auto({w:4})
}
// 어린이집(30): 밝은 화강석 3층, 세로 창 하나와 네모 창
designs[18]=k=>{
 k.mass(k.p,0,11.2,{all:[[1.4,'basalt/blank'],[11.2,'ltile/sparse/3.4']],3:[[1.4,'basalt/blank'],[11.2,'ltile/panel/3.4']]})
 strip(k,2,-1.4,-.5,2,8.6,'smoke/cw/3.4');strip(k,2,1.4,3.6,7.4,9.6,'cobalt/cw/2.2');k.sign(2,3.4,.3,10.4,'30',.9,'#59646a');k.sign(2,-1.6,.3,9.8,'SeoulTech 어린이집',1.1,'#4a5a63');k.door(3,0,0,{color:WHITE})
}
// 서울테크노파크 두 동: 짙은 파란 유리 13층과 흰 세로 핀, 유리 로비와 긴 유리 캐노피
const techno=(k,fronts)=>{
 k.mass(k.p,0,5.4,{all:'ltile/ribbon/5.4',1:'clear/cw/5.4'},{cope:null});k.mass(k.p,5.4,53,'azure/cwband/3.65',{cope:0xdfe4e6})
 for(const j of fronts)k.fins(j,-E(k,j)+.4,E(k,j)-.4,Math.round(E(k,j)*2/3.4),5.4,47.8,.18,.55,.3,0xe2e7e9)
 k.mass(k.rect(1,-E(k,1)+6,E(k,1)-6,-6,-20),53,56.5,'metal/blank')
}
designs[19]=k=>{
 techno(k,[0,1,2,3]);const W=E(k,1),lobby=k.rect(1,-W-6,-W+22,8,-.2)
 k.mass(lobby,0,11.4,'clear/cw/3.8',{roof:0xb8c2c5});k.sign(1,-W+14,8.3,10,'서울테크노파크',2,'#3d4a52')
 k.box(0,2,3.2,4.4,21,.22,6.4,0xb6cdd2,glassBox,lobby);for(let i=0;i<6;i++)k.box(0,-7.5+i*3.8,3.2,4.65,.18,.35,6.6,0xd5dcde,cube,lobby)
 k.columns(1,[-W-2,-W+7,-W+16],13.6,0,4.5,.35,0xd5dcde);k.enter(1,-W+8,8,{known:true,path:12});k.door(0,1,0,{w:9,h:3.2,canopy:0,main:false},lobby)
}
designs[20]=k=>{techno(k,[0,1,2,3]);k.door(1,0,0,{w:5,canopy:3,color:0xb6cdd2,known:true})}
// 테크노파크 어린이집: 파란 상자와 주황 상자
designs[21]=k=>{
 const W=E(k,0),D1=E(k,1)*2
 k.mass(k.rect(0,-W,1,0,-D1),0,18,{all:'vblue/sparse/3.6'},{cope:0x2a5f9c});k.mass(k.rect(0,.6,W,2.4,-D1),4.2,15,{all:'vorange/sparse/3.6'},{cope:0xc9502a,soffit:0xd8d2c6});k.mass(k.rect(0,.6,W,-1,-D1),0,4.2,'paint/shop/4.2',{cope:null})
 for(const [s,h] of [[-6,12.6],[-3.4,8.6],[-6.2,5.2]])strip(k,0,s-.7,s+.7,h,h+1.4,'smoke/cw/1.4',.2);k.columns(0,[W-.6],2,0,4.3,.6,0xe8e2d5,false)
 k.box(0,4,3,3.9,6,.2,2.6,0xf0e6c8);k.door(0,4,-1,{w:3.4,canopy:0,known:true})
}
// 성림학사: 황토 벽돌, 콘크리트 세로 기둥, 베이지 저층
designs[22]=k=>{
 k.mass(k.p,0,28.6,{all:[[4,'cream/wide/4'],[28.6,'tan/pair/3.1']]},{cope:0xd9ceb6})
 for(const j of [9,0,7,8]){const n=Math.max(2,Math.round(E(k,j)*2/7));k.fins(j,-E(k,j)+.4,E(k,j)-.4,n,0,28.8,.55,.6,.25,0xb58c66)}
 k.box(9,0,.5,3.8,E(k,9)*2,.3,1.2,0xe2dac6);k.box(0,0,.5,3.8,E(k,0)*2,.3,1.2,0xe2dac6);k.auto({color:0xe2dac6})
}
designs[23]=k=>{
 const W=E(k,0);k.mass(k.pull(0,5),0,4.8,{all:'cream/wide/4.6',0:'smoke/cw/4.6'},{cope:null});k.mass(k.p,4.8,21,{all:'tan/bays/3.3',2:'tan/pair/3.3'},{cope:0xd9ceb6,soffit:0xd9d0bb})
 for(let h=8;h<21;h+=3.3)k.box(0,0,.12,h,W*2,.35,.3,0xe2d6bc)
 k.columns(0,[-.96,-.66,-.36,-.06,.24,.54,.84].map(f=>f*W),-.6,0,4.9,.85,0xd8cdb5,false);k.box(0,0,-.1,.9,W*2,.08,.1,0xaeb5b6);for(let i=0;i<7;i++)k.box(0,(i/6-.5)*W*1.9,.25,4.8,.16,16,.16,0x9c9388,pole)
 k.open(k.rect(0,-W,W,.2,-4.8));k.auto()
}
// 아름관: 베이지 석재 4층, 모서리가 꺾인 벽
designs[24]=k=>{k.mass(k.p,0,15.8,{all:'cream/wide/3.9',8:'cream/slit/3.9',12:'cream/sparse/3.9',26:'cream/sparse/3.9',19:'azure/cw/3.9',18:'azure/cw/3.9',22:'azure/cw/3.9',21:'azure/cw/3.9'});k.auto({w:4})}
// 어의관: 흰 타일 6층, 청록 창, 1층 유리 상점가
designs[25]=k=>{
 const W=E(k,0);k.mass(k.p,0,24,{all:[[4.2,'teal/cw/4.2'],[24,'wtile/panel/3.9']],1:[[24,'wtile/sparse/3.9']]},{cope:WHITE})
 k.box(0,0,.7,4,W*2,.35,1.5,WHITE);k.mass(k.rect(0,W-34,W-17,1.4,-.4),4.2,23,{all:'wtile/strip/3.9'},{cope:WHITE});k.columns(0,Array.from({length:14},(_,i)=>(i/13-.5)*W*1.96),1.1,0,4,.45,0xdfe1de,false)
 k.auto({w:4,color:WHITE})
}
// 제1창업보육센터: 붉은 벽돌, 화강석 가로 띠, 넓은 창
designs[26]=k=>{
 k.mass(k.p,0,15,'brick/ribbon/3.7',{cope:0xd1c2b0})
 for(const j of [5,1])for(let f=0;f<4;f++)for(const a of [.85,3])k.box(j,0,.05,f*3.7+a-.12,E(k,j)*2,.24,.16,0xcbb7a3)
 for(const s of [-6,6])k.box(5,s,.12,0,1.5,15,.3,0xcbb7a3);strip(k,1,-3,3,0,15.6,'brick/blank',.5);k.door(5,2,0,{w:3,color:0xcbb7a3,known:true})
}
// 제1파워플랜트: 담쟁이로 덮인 흰 단층
designs[27]=k=>{
 k.mass(k.p,0,5.4,{all:'paint/low/5'},{cope:0xd8d8d0});strip(k,5,-9,10,0,5.7,'ivy/blank',.3);strip(k,0,-15,5,0,5.6,'ivy/blank',.3);k.mass(k.rect(4,-8,4,-3,-9),5.4,7.6,'metal/blank');k.louvers(4,-8,4,5.6,2.4,.5,-2.6,0x8c9496);k.door(0,10,0,{canopy:1.4})
}
// 제1학생회관(37): 짙은 회색 비늘판 상자를 벽돌 1층 위에 걸친 모양, 지붕 끝이 기울었다
designs[28]=k=>{
 const W=E(k,0),L=E(k,5);k.mass(k.p,0,9.2,{all:'terra/wide/4.4',3:'azure/cw/4.4'},{cope:0x6e7478})
 k.mass(k.rect(5,L-22,L+.6,1.4,-2*W-.6),4.3,12.6,{all:'slate/blank',0:'slate/sparse/4'},{cope:0x575d62,soffit:0x5c6165});k.box(5,L-10.8,-W,12.6,24,.3,2*W+3,0x7d858a)
 k.sign(0,-W+3.6,.95,11,'37',1.4,'#e8eaea');strip(k,5,L-12,L-10.8,.4,4.2,'smoke/cw/4',.2);k.auto()
}
// 제2창업보육센터: 황토 벽돌 탑과 흰 가로창 동
designs[29]=k=>{
 k.mass(k.p,0,14.6,'wtile/ribbon/3.6',{cope:WHITE});k.mass(k.rect(0,-4.3,4.3,.3,-13),0,17.2,{all:'tan/blank',0:'tan/wide/3.7'},{cope:0x8f7458});k.box(1,E(k,1),.4,0,.7,18,.7,0xcfa878);k.door(2,1,0,{w:2.6})
}
// 제2파워플랜트: 하늘색 판 단층 기계동
designs[30]=k=>{k.mass(k.p,0,6,{all:'wtile/sparse/5.4'},{cope:0xb9cdd6});k.box(3,0,-6,6,16,2,6,0xb7c3c8);k.louvers(3,-8,8,6.2,1.8,.4,-2.8,0x93a0a5);k.door(3,-6,0,{w:3,canopy:1.2})}
// 제2학생회관(52): 구릿빛 골판 박공벽, 회색 철골 X자 가새, 유리 저층
designs[31]=k=>{
 const W=E(k,1),N=E(k,2);k.mass(k.p,0,12,{all:[[5,'smoke/cw/5'],[12,'copper/ribbon/4']],0:[[12,'azure/cw/4']]},{cope:0x8d9498,roof:0x82513f})
 const peak=k.rect(2,-N,N,.35,-24);k.mass(peak,4.6,[12.4,16.4,16.4,12.4],{all:'copper/blank',0:[[8.4,'smoke/cwband/3.8'],[16.4,'copper/blank']]},{roof:0x7d4a3c})
 for(const [j,H,L] of [[2,8.4,N],[1,8.4,W]]){const n=j===2?2:5,w=L*2/n;for(let i=0;i<n;i++){const a=-L+i*w;k.brace(j,a,.6,a+w,H,.75,.42,0xb9c1c4);k.brace(j,a,H,a+w,.6,.75,.42,0xb9c1c4);k.box(j,a+.2,.75,0,.42,H+.3,.42,0xb9c1c4)}k.box(j,0,.75,H,L*2,.5,.5,0xb9c1c4);k.box(j,0,.75,.4,L*2,.35,.45,0xb9c1c4)}
 k.sign(2,-N+3,.75,12,'52',1.5,'#eceeec');k.auto()
}
// 창조관: 붉은 벽돌 5층, 창 없는 끝벽과 파란 세로 유리, 굵은 벽돌 기둥
designs[32]=k=>{
 k.mass(k.p,0,18.6,{all:'rosy/bays/3.7',0:'rosy/blank',6:'rosy/blank'},{cope:0x9d8a7c});strip(k,0,-4.6,-3,2.4,18.4,'cobalt/cw/3.7',.2)
 k.box(0,E(k,0)-3,.5,0,.8,20,1.2,0x9a7160);k.box(0,1,.5,0,.8,20,1.2,0x9a7160);k.mass(k.rect(3,-4,4,.2,-9),18.6,21,'rosy/blank');k.door(0,2.8,0,{w:2.4,canopy:1.6});k.auto({main:false})
}
// 창학관. 벽돌과 쌍창, 남쪽 3칸 현관, 가운데 중정
designs[33]=k=>{
 const W=E(k,1)
 k.mass(k.p,0,12.6,{all:'ochreBrick/twins/4.1',hole:'paint/pair/4.1'},{holes:D.buildings[33][3],cope:0xe3d8bc})
 for(const j of [0,1,2,3])k.box(j,0,.12,.1,E(k,j)*2,.8,.24,0xb7b1a3)
 // 중정은 기존 측량 윤곽을 유지. 남쪽 중앙 현관의 세 칸과 양쪽 석재 창
 strip(k,1,-10,10,0,12.06,'ltile/twins/4.02',.25)
 strip(k,1,-5.34,5.34,0,11.87,'smoke/cw/3.96',.39)
 for(const x of [-5.31,-1.77,1.77,5.31])k.box(1,x,1.03,0,.85,12.36,1.57,0xddd9ce)
 k.box(1,0,1.02,11.96,20.3,.57,2.21,0xcbb89a)
 k.box(1,0,2.17,3.36,12.1,.58,4.38,0x7c878b)
 k.box(1,0,4.38,3.88,12.18,.067,.09,0xe8e6e2)
 for(const x of [0,-3.54,3.54])k.door(1,x,.48,{w:2.61,h:3.06,canopy:0,path:13,main:x===0,known:true,y:.9,trim:0x817867})
 k.stairs(1,-7,7,.46,6,0xc3bbae,.37)
 k.door(3,0,.08,{w:4,canopy:1.8,main:false})
}
// 청운관: 흰 벽과 파란 띠창 4층, 모서리 높은 계단탑, 중정
designs[34]=k=>{
 k.mass(k.p,0,15.8,{all:'wtile/ribbon/3.7',hole:'wtile/ribbon/3.7'},{holes:D.buildings[34][3],cope:WHITE});k.mass(k.rect(4,E(k,4)-9,E(k,4),.4,-9),0,20,{all:'wtile/blank'},{cope:WHITE});strip(k,4,E(k,4)-6,E(k,4)-3.6,3,18.6,'cobalt/cw/3.7',.6);k.auto({w:4})
}
// 체육관: 팔각형 붉은 벽돌, 흰 사각 기둥과 처마보, 낮은 회색 모임지붕
designs[35]=k=>{
 k.mass(k.p,0,8.2,{all:'rosy/bays/4.1',7:'azure/cw/4.1'},{cope:null});for(let j=0;j<8;j++){k.box(j,0,.5,7.9,E(k,j)*2+1.6,1.5,2.2,0xd9d9d3);for(const s of [-1,1])k.box(j,s*(E(k,j)-1.2),1,0,1,8,1,0xe2e2dc);k.box(j,0,.9,3.9,E(k,j)*2,.3,1.6,0xcfccc3)}
 k.hip(k.p,9.4,5.6,0x9da1a0,.12,1.8);for(const s of [-7.5,7.5])k.mass(k.rect(7,s-2.6,s+2.6,.3,-.4),0,7.9,'rosy/blank',{cope:null})
 k.door(7,0,.2,{w:7,h:3,canopy:3,color:0xd9d9d3,known:true,path:10})
}
// 테크노큐브: 떠 있는 가로 상자(유리+흰 세로 루버)와 엇갈린 세로창 고층동
designs[36]=k=>{
 const W=E(k,3);k.mass(k.pull(3,2.6),0,4.2,{all:'slate/strip/4.2',3:'smoke/cw/4.2'},{cope:null})
 k.mass(k.p,4.2,15.4,{all:'slate/strip/3.7',3:'azure/cwband/3.7'},{cope:0x6e767b,soffit:0x7d8488});k.frame(3,-W,W,4.2,11.4,.9,1.4,.6,0x6b7378)
 for(const h of [5.4,9.1,12.8])k.fins(3,-W+1.4,W-1.4,40,h,1.5,.3,.3,.7,0xe0e4e5)
 const tower=k.rect(3,-W+2,W-7,-4,-31);k.mass(tower,15.4,18,'smoke/cw/2.6',{cope:null});k.mass(tower,18,53,'ltile/slit/3.6',{soffit:0x8a9195,cope:0xc3c9cc})
 for(let j=0;j<4;j++)for(let f=0;f<9;f++)k.fins(j,-E(k,j,tower)+1.2+(f%2)*1.1,E(k,j,tower)-1.4+(f%2)*.6,Math.round(E(k,j,tower)*2/2.8),18.3+f*3.8,2.9,.3,.4,.2,0xe3e6e6,tower)
 k.open(k.rect(3,-W,W,.2,-2.4));k.door(3,2,-2.6,{w:6,canopy:0,known:true,path:8});k.door(3,W-6,-2.6,{main:false,canopy:0})
}
// 프론티어관: 파란 유리 10층동과 기둥으로 띄운 흰 타일 저층동
designs[37]=k=>{
 const N=E(k,0),S=E(k,1),wing=k.rect(0,-N,N-20,0,-18)
 k.mass(k.rect(1,-S,S,0,-20),0,38,{all:'cobalt/cwband/3.8',0:'ltile/pair/3.8',1:'ltile/sparse/3.8'},{cope:WHITE});k.mass(k.rect(1,S-9,S,.3,-20.3),0,40,'ltile/blank',{cope:WHITE})
 k.mass(wing,5,20.6,{all:'ltile/sparse/3.9',2:'ltile/blank',1:'ltile/blank'},{cope:WHITE,soffit:0xc9cfd0});k.mass(k.rect(0,2,N-20,-1.5,-16.5),0,5,'smoke/cw/5',{cope:null})
 k.columns(0,[-N+1.5,-N+9,-N+17,-N+25],-1.2,0,5.1,.8,0xd3d8d8,false);k.columns(2,[-11,-3,5,12],-1.2,0,5.1,.8,0xd3d8d8,false,wing);strip(k,2,8,10.4,13.4,15.4,'cobalt/cw/2',.2,wing)
 k.open(k.rect(0,-N,1.6,.2,-18.2));k.door(3,8,0,{w:4.6,canopy:3,known:true,path:7});k.auto({main:false})
}
// 혜성관: 흰 타일, 깊은 발코니 층, 금속 난간, 곡면 현관 캐노피
designs[38]=k=>{
 k.mass(k.p,0,17.2,{all:'wtile/ribbon/4',3:'smoke/cw/4'},{cope:WHITE});const W=E(k,3)
 for(let f=1;f<=4;f++){k.box(3,0,1.1,f*4-.25,W*2+1.4,.4,2.4,WHITE);k.box(3,0,2.2,f*4+.1,W*2+1.4,1,.1,0x8d999d);k.fins(3,-W,W,24,f*4+.1,1.1,.05,.06,2.28,0xb9c2c4)}
 for(const s of [-W,-W/3,W/3,W])k.box(3,s,1.9,0,.6,16.8,.8,WHITE);k.box(3,0,2.2,16.6,W*2+2,.8,4.6,0xc6ccce)
 k.box(3,-1,4.4,4.2,17,1.5,4,0xa9b1b4);k.louvers(3,-9.4,7.4,4.2,1.5,.3,6.45,0x7f898d);k.columns(3,[-8,6],5.6,0,4.3,.5,0xb9c1c3);k.door(3,-1,.1,{w:6,canopy:0,known:true,path:9});k.auto({main:false})
}
// 이름 없는 문 모양 구조물: 가운데가 크게 뚫린 베이지 벽과 안쪽 철제 상자
designs[39]=k=>{
 const W=E(k,1);k.mass(k.rect(1,-W,-W+3.4,0,-19.6),0,14.6,'beige/blank',{cope:0xe2d3b4});k.mass(k.rect(1,W-6,W,0,-19.6),0,14.6,'beige/blank',{cope:0xe2d3b4});k.mass(k.rect(1,-W+3.4,W-6,0,-2.4),11.6,14.6,'beige/blank',{cope:0xe2d3b4,soffit:0xd3c4a4})
 k.mass(k.rect(1,-W+3.4,W-6,-4,-19),0,8.6,'slate/ribbon/4.2');k.box(1,0,-1,0,1.2,9.6,1.2,0x66707a);k.door(1,-1,-4,{w:3,canopy:1.4})
 k.open(k.rect(1,-W+3.6,W-6.2,.3,-3.6))
}
}
