// 춘천교육대학교 석사동. 공식 캠퍼스맵 번호, OSM 윤곽, 위성지도와 거리뷰를 대조했다.
// 일반 3D에 남아 있는 옛 본관은 철거됐다. 사진에 없는 면과 입구 치수는 추정.
{
libraryPattern.cnue=/^도서관/
profiles.cnue=[0,-51,-112,0xe2ded6,0x537786,3.9,.7,2.1]
const {E,strip,bands,piers}=kit
const pale=0xe2dfd7,rail=0x656c6c
land.hedge=.35
land.paver=1
land.avenue=10
land.bloom=[0xd5a0b4,0xa54a68,0xe3c7be]
land.court={0:[0xaf6556,0xaf6556],1:[0x9d9176,0xb5a78a],3:[0x356b51,0x315d4e]}
// 트랙 양 끝의 농구장과 다목적 코트를 축구장 선 밖으로 분리한다.
const pitch=D.areas[3]
stadium(0,3,{lanes:4,lane:1.2})
const inner=D.areas[3][1]
D.areas[3]=pitch
land.court[20]=[0x486680,0x9c5b51]
land.court[21]=[0x9c5b51,0x9c5b51]
D.areas.push(['pitch',[[-194,12],[-170,-11],[-160,0],[-184,23]],'basketball'])
land.extra.push(()=>{
 const base=drape(inner,.065,3,new T.MeshStandardMaterial({color:0x39674e,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-1.5}))
 base.receiveShadow=true
 model.add(base)
})
land.level.push(1,2)
land.forecourts.push([0,2,12,16,55],[1,0,8,15,44],[6,0,5,9,30])
// 공지로에서 진입하는 방향. 양편의 석재 기둥과 경비실, 황색 분리봉
land.gateZones.push([-112,162,16])
land.extra.push(()=>{
 const g=gateFrame(-112,161.7,-.814)
 for(const side of [-1,1]){
  for(let i=0;i<3;i++){
   const u=side*(6.3+4.4*i),h=4.7+i*.45
   g.put(u,0,0,.8,h,.8,0xdad8d0)
   g.put(u,0,h,1.02,.25,1.02,0xbfc3bd)
   g.put(u,0,0,1.02,.42,1.02,0xb8b6aa)
  }
  for(let i=0;i<5;i++){
   const u=side*3.72,v=i*2.4
   g.put(u,v,0,.14,.8,.14,0xe28334,pole)
   g.put(u,v,.6,.145,.13,.145,pale,pole)
  }
 }
 // 석우관 광장 원형 식재대와 둘레 포장
 const plaza=gateFrame(-32,-104,-.322)
 plaza.apron({u:[-17,16],v:[-13,14],roads:[],side:'#c9c5b9',tile:[1,1]})
 for(let i=0;i<60;i++){
  const t=i*Math.PI/30
  for(const radius of [5,8,10]){
   const [x,z]=plaza.at(radius*Math.cos(t),radius*Math.sin(t))
   part(x,level(x,z)+.14,z,radius*.109,radius===5?.34:.05,radius===5?.55:.28,0x92948b,1.571-t-.322)
  }
 }
 for(let i=0;i<25;i++){
  const t=i*2.4,r=Math.sqrt(i)*.81
  plaza.put(r*Math.cos(t),r*Math.sin(t),.15,1.65,.95,1.65,i%2?0x56713a:0x678345,ball)
 }
})
// 창과 평행한 태양광 패널
function solar(k,j,y,n,w,depth=3){
 for(let i=0;i<n;i++){
  const s=(i-(n-1)/2)*(w+.2)
  k.box(j,s,-depth,y,w,.21,2.9,0x203951)
  for(let f=-1;f<=1;f++)k.box(j,s+f*w/3,-depth,y+.21,.035,.025,2.9,0x95a7ae)
  k.box(j,s,-depth,y+.21,w,.02,.04,0x95a7ae)
 }
}
function entry(k,j,s,label,w=4,approach=15){
 const width=Math.min(w,E(k,j)*1.7)
 k.door(j,s,.02,{w:width,h:2.7,path:width+1,canopy:1.9,approach,steps:true})
 k.sign(j,s,2.01,3.05,label,.53,'#163348',k.p,width+1)
}
// 석우관. 서쪽 홀과 동쪽 행정동의 높이 차, 유리벽 앞의 높은 흰 틀과 전면 계단.
designs[0]=k=>{
 const wing=k.pick(0,1,2,5,6,7)
 k.mass(wing,0,16.1,{all:'cream/punch/4',0:'silver/blank',5:'cream/blank'},{roof:0xe7e6e1})
 k.fins(0,-8,8,8,4,12,.32,.8,.32,0xbdbdb9,wing)
 k.mass(k.pick(2,3,4,5),0,20.8,{all:'gray/bays/4.1',0:'sky/cwband/4.1',1:'stone/slit/4.1'},{roof:0x719580})
 const j=2,W=E(k,j)
 for(const s of [-W+.35,W-.35])k.box(j,s,.4,0,.85,23,1.2,pale)
 k.box(j,0,.4,22.2,W*2,.86,1.3,pale)
 k.fins(j,-22,16,6,20.7,1.6,.4,.52,.45,rail)
 strip(k,j,18,W-.7,0,22.25,'wtile/band/4.4',.55)
 bands(k,j,-W,18,8.2,20.6,4.1,.56,pale,.22)
 k.louvers(j,5,17,14.5,5.9,.85,.7,rail)
 k.box(j,-14,1.6,7.85,23,.48,3.3,0xc9cdcf)
 for(const s of [-24,-14,-4])k.box(j,s,2.9,0,.72,8,.72,pale,pole)
 k.deck(k.rect(j,-19,-4,3.3,0),2.25)
 k.stairs(j,-19,-4,3.3,15,0xc8c6be)
 for(const a of [-19,-4]){
  k.brace(j,a,2.25,a,3.22,3.3,.07,rail)
  const [u,v]=k.edge(j).at(a,3.3),[x,z]=k.edge(j).at(a,8.4)
  beam([u,k.y0+3.22,v],[x,k.y0+.96,z],.075,rail)
  for(let i=0;i<=5;i++)k.box(j,a,3.3+i*1.02,2.25-.45*i,.06,.97,.06,rail,pole)
 }
 k.door(j,-11.5,.12,{w:6.3,h:3,y:2.25,path:13,approach:25,canopy:0})
 k.sign(j,-11.5,3.35,8.09,'춘천교육대학교',.61,'#1d3542',k.p,7.8)
 k.box(j,-24,.24,0,6.7,2.65,.55,0x22282d)
 k.box(j,-24,.52,2.64,7.25,.54,.7,0xaaa599)
 k.sign(j,-24,.9,2.92,'주차장 입구',.39,'#233a4a')
 for(const s of [-27.55,-20.45])k.box(j,s,2.4,0,.42,1.3,4.8,0xaaa79d)
 kit.back(k,4)
 solar(k,2,20.9,9,4,6)
}
// 도서관 남서쪽 꺾인 입면의 적갈색 차양과 기단
designs[1]=k=>{
 k.mass(k.p,0,13.8,{all:'cream/band/4.5',0:[[4.4,'clear/cw'],[13.8,'glass/cwband']],5:'clear/cw/4.5'},{roof:0x9c9e98})
 for(const j of [0,1,4,5]){
  const w=E(k,j)
  k.box(j,0,.53,4.12,w*2,.38,1.35,0xddd5c9)
  k.fins(j,-w+.18,w-.18,Math.round(w*2/.63),4.4,9.6,.18,.65,1.06,0xb36142)
  k.box(j,0,.6,13.85,w*2,.22,1.4,0xb16548)
 }
 for(let s=-24;s<26;s+=6)k.box(0,s,1,0,.39,4.15,.39,pale,pole)
 k.deck(k.rect(0,-25,-2,2.5,0),1.35)
 k.stairs(0,-25,-2,2.5,9,0x985947,.39)
 k.door(0,-14,.12,{w:5.2,h:2.58,y:1.35,path:6,canopy:0,approach:17})
 k.sign(0,-14,1.5,4.45,'도서관',.82,'#ffffff')
 for(let i=0;i<3;i++){
  k.box(4,0,1.1,3.9*i+3.5,9,.34,2.2,pale)
  for(const sign of [-1,1])k.brace(4,-3*sign,3.9*i,3*sign,3.9*i+3.6,sign>0?.72:1.65,.44,0xe1d9ce)
 }
}
const types=[
 [2,0,3.4,'gray/grid','경비실'],[3,0,12.5,'white/band','과학관'],[4,5,11.9,'russet/bays','강의동'],[5,5,13.6,'slate/grid','집현관'],[6,0,16.2,'terra/bays','홍익관'],
 [7,1,11.4,'russet/hall/5.7','체육관'],[8,1,7.4,'cream/low','무용관'],[9,1,7.7,'conc/band','교육박물관'],[10,6,10.9,'basalt/slit','학생지원센터'],
 [11,11,15.8,'russet/bays','전산교육관'],[12,8,12.5,'terra/bays','음악관'],[13,3,7.8,'cream/band','실과관'],[14,2,18.6,'white/bays/3.7','목련관'],[15,3,8,'brick/low','학생회관'],
 [16,0,12,'cream/panel','미술관'],[17,6,42,'white/grid/3.8','송백관'],[18,2,42,'white/grid/3.8','송백관'],[19,2,4.2,'metal/band','골프연습장']
]
for(const [id,j,H,face,label] of types)designs[id]=k=>{
 const W=E(k,j),roof=parseInt(D.comparison[id].roof.slice(1),16)
 const wall={all:face}
 if(id===3)wall[0]='clear/cw'
 if(id===5)wall[5]=wall[6]='smoke/cw'
 if(id===6)wall[0]=[[4.1,'wtile/bays'],[H,face]]
 if(id===7)wall[1]='cream/blank'
 if(id===11)wall[11]='teal/cw'
 if(id===16)wall[0]=[[3.8,'smoke/cw'],[H,face]]
 if(id===17||id===18)wall.all=[[7.2,'russet/band/3.6'],[H,face]]
 k.mass(k.p,0,H,wall,{roof,autoRoof:H>6&&id!==7})
 if(id===3){
  for(const sign of [-1,1])k.brace(j,sign*2.6,0,sign*W,H,.48,.92,pale)
  bands(k,j,-W,W,4,12,4,1.25,pale,.57)
  piers(k,6,4,.55,.48,H,pale)
  solar(k,6,H+.15,5,3.1,6)
 }
 if(id===5||id===6||id===11||id===12){
  bands(k,j,-W,W,4,H,4,.42,0xdcd5cc,.19)
  if(id===6)strip(k,j,W-7,W,0,H+.6,'teal/cw',.36)
  if(id===12)strip(k,j,-5,5,0,H+2.5,'tan/grid',.5)
  if(id===5||id===6)solar(k,id===5?4:0,H+.15,6,4)
 }
 if(id===7){k.gable(k.p,1,H,2.6,0xd4d5cf,.35);piers(k,1,3,.62,.51,H,0xd6d2be)}
 if(id===10||id===14)strip(k,j,-W+1,-W+5,0,H+.55,'sky/cw',.47)
 if(id===16){
  k.box(j,0,.52,H-1,W*2,1,1.2,rail)
  for(const s of [-W+1,W-1])k.box(j,s,.5,0,2,H,1.2,rail)
  solar(k,j,H+.15,9,4,8)
 }
 if(id===17||id===18){
  const s=W-4
  strip(k,j,s-4,s+4,H-10,H-3,'azure/cw',1.3)
  for(const y of [H-10,H-3])k.box(j,s,1,y,8.7,.5,1.5,0xb63d2e)
  for(const u of [s-4,s+4])k.box(j,u,1,H-10,.4,7,1.5,0xb63d2e)
  piers(k,j,4,.28,.35,H,pale,7.2)
 }
 if(id===19){
  for(const s of [-11,0,11])for(const o of [-28,-6])k.box(j,s,o,0,.17,13,.17,rail,pole)
  for(let i=0;i<12;i++)k.box(j,0,-6-i*2,13,22,.08,.11,0x386250)
 }
 entry(k,j,0,label,id===2?1.8:3.8,id===2?7:id===8?9:14)
}
}
