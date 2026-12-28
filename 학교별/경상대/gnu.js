// 경상국립대 가좌캠퍼스. 학교 안내도 번호는 건물명 끝에 병기한다.
{
libraryPattern.gnu=/^중앙도서관 /
profiles.gnu=[0,212,88,0xdedbd3,0x517889,4,.68,2.1]
// 어린이집·생활관처럼 안뜰이 좁은 곳에 내려설 때 벽 바로 앞이면
// 같은 시선으로 세 걸음 정도 내다볼 수 있게 빈 바닥을 따라 물러난다.
const groundSpot=clearSpot
clearSpot=(x,z)=>{
 const spot=groundSpot(x,z)
 if(!spot||walking)return spot
 const along=d=>[spot[0]+d*Math.sin(angle),spot[1]+d*Math.cos(angle)]
 let ahead=0,back=0
 while(ahead<3&&free(...along(-ahead-.25)))ahead+=.25
 while(back+ahead<3&&free(...along(back+.25)))back+=.25
 return along(back)
}
land.paver=8
land.avenue=10
land.hedge=.33
land.bloom=[0xd1a0a5,0xc9707a,0xe6c0ad]
land.water[59]=land.water[60]=0x36686b
land.court[8]=[0x416176,0x45605f]
land.court[9]=[0x316179,0x426958]
stadium(0,1,{lanes:8})
for(const [i,[type]] of D.areas.entries())if(type==='pitch'&&i!==1)land.level.push(i)
const fronts=[8,2,3,1,2,1,5,4,5,9,1,1,7,1,1,1,4,7,6,0,0,3,0,1,10,3,0,1,8,0,0,0,1,8,11,7,1,3,4,3,1,0,6,1,4,0,3,16,1,11,5,7,5,7,10,3,6,1,6,2,3,0,4,3,3,0,1,0,2,3,1,1,1,7,0,4,2,0,4,0,1,7,2,0,0,0,5,1,2,6,0,0,3,7,2,2,2,2,2,3,2,3,1,1,2,1,3,1,2,3,0,1,3,4,1,1,1,3,3,9,3,3,1,0,0,7,6,1]
for(const [i,b] of D.buildings.entries()){
 const p=b[2],a=p[fronts[i]]
 const span=Math.max(...p.map(t=>Math.hypot(t[0]-a[0],t[1]-a[1])))
 land.forecourts.push([i,fronts[i],i<3?6:3,8,span])
}
campusBlocks(fronts)
land.extra.push(()=>{
 const stone=new T.MeshStandardMaterial({color:0xc3b9aa,side:T.DoubleSide,roughness:.89})
 for(const p of [[[74.9,129.8],[61.8,127.5],[61.6,128.5],[49.6,192.5],[56.9,193.6],[62.6,194.9],[63.3,191.0],[68.7,162.8],[74.7,130.9]],[[129.3,158.6],[110.9,171.1],[123.6,189.8],[142.0,177.3]],[[279.3,134.9],[281.4,135.0],[311.7,186.7],[419.7,208.4],[434.6,211.4],[439.8,212.5],[438.9,220.6],[438.6,223.4],[312.3,199.8],[303.5,194.0],[297.4,186.4],[287.0,168.9],[281.4,159.5],[278.9,152.7],[276.9,147.5],[277.2,134.7]],[[193.9,-53.7],[209.3,-62.3],[224.6,-67.3],[229.6,-71.1],[233.3,-70.5],[237.2,-69.8],[241.6,-64.6],[248.8,-63.6],[256.5,-66.4],[261.9,-65.5],[278.1,-62.6],[275.9,-52.7],[283.7,-43.9],[278.3,-41.8],[272.2,-39.5],[261.6,-49.8],[250.2,-56.7],[237.6,-59.6],[223.3,-57.7],[209.2,-51.0],[201.8,-52.3]]]){
  const ground=drape(p,.125,2,stone)
  ground.receiveShadow=true
  model.add(ground)
 }
 island(293,205,9.5,{tree:false,n:32})
})
// 주동은 정면 폭 51m, 5개 층이다. 출입문 쪽에서 보는 오른쪽이 벽 좌표의 음수다.
const pearl=0xdedbd2,steel=0x465454
function glazing(k,j,w,floors,story,o=.13,base=0){
 const F=real.frame(k.edge(j),k.y0),rows=[],levels=[]
 for(let i=0;i<floors;i++){
  const y=base+i*story
  levels.push(y)
  rows.push([y+.32,y+.98,2],[y+.98,y+story-.97,0],[y+story-.97,y+story-.51,2],[y+story-.51,y+story+.32,1])
 }
 real.curtain(F,-w,w,rows,{pitch:1.03,floors:levels,o,frame:steel,seed:k.id+j,shade:.86})
}
function fan(k,j,s,o,y,r,poly){
 const F=real.frame(k.edge(j,poly),k.y0)
 for(let m=0;m<24;m++){
  const x=(2*m+1)/24-1
  real.bar(F,s+x*r,o,y,r/12+.005,r*Math.sqrt(1-x*x),.09,0x42616b)
 }
 for(let m=0;m<16;m++){
  const a=m*Math.PI/16,b=(m+1)*Math.PI/16
  k.brace(j,s+r*Math.cos(a),y+r*Math.sin(a),s+r*Math.cos(b),y+r*Math.sin(b),o+.09,.115,0xacb0a9,poly)
 }
 for(const x of [-.66,0,.66])k.brace(j,s,y,s+x*r,y+r*Math.sqrt(1-x*x),o+.1,.056,steel,poly)
}
designs[0]=k=>{
 const j=8,W=kit.E(k,j),story=4.26,H=5*story
 const body=k.rect(j,-W,W,0,-16.25)
 k.mass(body,0,H+1.25,'cream/blank',{roof:0x92a9a0,autoRoof:false,cope:pearl})
 // 남측의 좁은 돌기둥 일곱 칸씩과 중앙 창
 const face=real.frame(k.edge(j),k.y0)
 const rows=[],floors=[]
 for(let i=0;i<5;i++){
  const y=story*i
  floors.push(y)
  rows.push([y+.65,y+1.28,2],[y+1.28,y+3.1,0],[y+3.1,y+3.64,2],[y+3.64,y+4.91,1])
 }
 const holes=[]
 for(const side of [-1,1])for(let i=0;i<7;i++){
  const x=side*(4.6+i*3.12)
  holes.push([x-1.15,x+1.15,.65,21.95])
 }
 holes.push([-2.67,2.67,.65,21.95])
 for(const [a,b,y,t] of holes){
  real.curtain(face,a,b,rows,{floors,o:.15,pitch:1.18,frame:steel,seed:a})
  for(const s of [a,b])real.bar(face,s,.35,y,.09,t-y,.47,0x9e9e95)
 }
 for(const side of [-1,1]){
  for(let i=0;i<8;i++){
   const x=side*(3.04+i*3.12)
   real.bar(face,x,.42,-.4,i===0?.75:.82,22.65,.86,pearl)
  }
 }
 k.box(j,0,.33,21.91,2*W,1.32,1.07,pearl)
 k.box(j,0,.38,-.55,2*W,1.22,.84,0xb6b3a9)
 real.soft(face,-W,W,21.9,21.18,.28,.45)
 // 양쪽 박공 없는 측벽의 길쭉한 계단창
 for(const e of [1,3]){
  k.box(e,0,.09,8.1,2.42,9.3,.16,0x43656e,cube,body)
  for(let y=8.4;y<17.5;y+=1.5)k.box(e,0,.19,y,2.5,.065,.13,steel,cube,body)
  fan(k,e,0,.19,18.42,1.78,body)
 }
 // 뒷면 양측의 짙은 세로 유리와 중앙 계단탑
 const back=real.frame(k.edge(2,body),k.y0)
 for(const side of [-1,1])for(let i=0;i<5;i++){
  const x=side*(8.45+i*3.53)
  real.curtain(back,x-1.38,x+1.38,rows,{o:.12,pitch:1.33,frame:steel,floors,shade:.56,seed:x})
  real.bar(back,x-1.66*side,.26,0,.61,22,.62,pearl)
 }
 const core=k.rect(j,-6.65,6.65,-8,-19.7)
 k.mass(core,0,25.1,'cream/blank',{roof:0x9baba0,autoRoof:false})
 const rear=real.frame(k.edge(2,core),k.y0)
 real.curtain(rear,-1.86,1.86,rows,{o:.12,floors,pitch:.95,frame:steel,shade:.59})
 for(const side of [-1,1])for(let f=0;f<5;f++){
  const x=4.38*side,y=f*story+1.08
  real.curtain(rear,x-.69,x+.69,[[y,y+1.72,0]],{o:.13,pitch:.74,seed:x+f})
 }
 fan(k,2,0,.15,22.12,1.68,core)
 k.door(2,0,.23,{main:false,w:2.6,canopy:1.28},core)
 for(const wing of [k.pick(0,1,2,10,11),k.pick(3,4,5,6,7)]){
  k.mass(wing,0,8.28,{all:'white/wide/4.14',0:'white/band/4.14'},{roof:0xa3aba2,cope:pearl})
 }
 k.door(10,0,.08,{w:3.1,main:false,canopy:1.4})
 k.porch(j,0,.32,{w:6.62,d:9.4,h:3.84,t:.68,color:pearl,post:.44,round:true,posts:0x909792})
 k.box(j,0,5,4.52,5.98,.11,8.95,0x678e8b)
 k.box(j,0,9.69,3.81,6.74,.11,.23,steel)
 for(const side of [-1,1]){
  k.box(j,side*2.9,4.5,-.16,.65,.75,7.25,pearl)
  for(let v=1.6;v<8;v+=.95)shrub(...k.edge(j).at(side*2.9,v),.93,.96)
  for(let i=0;i<4;i++)shrub(...k.edge(j).at(side*(9+3.8*i),2.6),1.8,2.88)
 }
 k.door(j,0,.61,{w:4.65,h:3.2,path:0,canopy:0,known:true,approach:42})
}
// 도서관은 정문 쪽이 동쪽이다. 창과 기둥을 네 면의 칸수에 맞추고 옥상 중정은 낮은 지붕 위로 비워 둔다.
designs[1]=k=>{
 const j=2,story=4.28,H=6*story
 const court=k.rect(j,-10,10,-16,-42)
 k.mass(k.p,0,story,'brick/blank',{autoRoof:false,roof:0x9a9b98,cope:null})
 k.mass(k.p,story,H,'brick/blank',{holes:[court],autoRoof:false,roof:0xabafac})
 for(const side of [2,1,3,0]){
  const W=kit.E(k,side),F=real.frame(k.edge(side),k.y0)
  const count=side%2?4:3,bay=(W-10.6)*2/count
  // 1층 동쪽 현관 위로 반원형 인방이 있는 3열, 남북은 4열의 긴 창
  for(let n=0;n<count;n++){
   const s=(n+.5-count/2)*bay,L=bay/2-.5
   for(let f=side===j?1:0;f<6;f++){
    const y=f*story+.86
    real.curtain(F,s-L,s+L,[[y,y+1.45,0],[y+1.45,y+2.1,2]],{o:.22,pitch:1.46,frame:steel,seed:f+n})
    real.bar(F,s,.49,y-.13,L*2+.4,.16,.94,0xd2cec3)
    if(f===5){
     for(let a=-8;a<=8;a++){
      const u=a/8.5
      real.bar(F,s+L*u,.22,y+2.1,L/8.5+.01,.66*(1-u*u),.14,0x537080)
     }
    }
   }
  }
  for(const sign of [-1,1]){
   const m=sign*(W-2.14)
   real.curtain(F,m-2.08,m+2.08,[[0,3.4,2],...Array.from({length:5},(_,i)=>[3.4+i*3.73,3.4+(i+1)*3.73,0])],{o:.41,pitch:1.09,frame:0x46505a})
   k.box(side,sign*(W-5.95),.53,-.4,3.53,H+1.1,1.17,0x865746)
   k.box(side,sign*(W-4.16),.98,.05,.23,H+.48,.5,0x71493e)
   k.box(side,sign*(W-2.12),.32,22.15,4.18,3.46,.86,0x815641)
   k.mass(k.rect(side,sign*(W-8.5),sign*(W-5),-.5,-4.5),H,H+1.45,'brick/blank',{autoRoof:false,roof:0x979999})
  }
 }
 for(let n=-1;n<=1;n++){
  const s=n*9.25
  k.arcade(j,s-4.61,s+4.61,1,5,.72,1.14,0xb3ada2,{flat:.24,pier:.42,head:.48})
  if(n)real.curtain(real.frame(k.edge(j),k.y0),s-4.2,s+4.2,[[.2,3.1,0],[3.1,4.2,2]],{o:.16})
 }
 k.door(j,0,.25,{w:6.8,h:3.45,known:true,canopy:0,path:6.2,approach:40})
 // 동측 기관 마크의 글자는 판독되지 않아 원형 외곽만 둔다.
 k.box(j,0,.53,H-.35,2.8,.64,1.26,0xddd9ce)
 for(const side of [1,2,3]){
  const W=side===2?9:8
  for(let i=0;i<2*W;i++)for(let m=0;m<4;m++){
   k.box(side,(i+.5-W)*1.23,-6-m*1.47,H+.13,1.2,.18,1.42,0x354b59)
   k.box(side,(i+.5-W)*1.23,-6-m*1.47,H+.31,.035,.035,1.42,0x77858a)
  }
 }
}
// 증축부는 낮은 유리동으로 보고 서쪽 장변에 수직 차양을 세운다.
designs[5]=k=>{
 k.mass(k.p,0,12.4,{all:'silver/cw/4.12',3:'gray/blank'},{roof:0xa2aaa1,autoRoof:false})
 for(const j of [0,1,2]){
  const W=kit.E(k,j)
  glazing(k,j,W-.3,2,3.88,.16,4)
  k.fins(j,-W+.2,W-.2,Math.round(2*W/1.14),3.94,8.24,.13,.74,.52,0xb9c2c6)
  k.box(j,0,.33,12.1,W*2+.55,.54,1.35,0xe2e2da)
 }
 k.door(1,0,.14,{w:4.1,canopy:2.45})
}
// 중앙로 주변 동은 캠퍼스 단위 사진에서 보이는 입면과 지붕을 먼저 나눈다.
designs[2]=k=>{
 const j=3
 const hall=k.pick(8,9,10,11,12)
 k.mass(k.p,0,5.1,'granite/shop/5',{roof:0xa78b6d,autoRoof:false})
 const office=k.pick(0,1,2,4,12,13,14)
 k.mass(office,5.1,20.7,{all:'sand/grid/3.9',1:'silver/band/3.9'},{roof:0x999c92})
 k.mass(hall,5.1,23.6,{all:'cobalt/cw/4.62',2:'silver/blank'},{roof:0xb1b9bd,autoRoof:false})
 k.box(j,0,-2.3,4.9,42,.68,5.1,0xd0b584)
 // 동남 모서리에서 올라가는 파란 처마. 계단과 난간 길이는 추정.
 const e=k.edge(1,hall),W=e.L/2
 for(let i=0;i<36;i++){
  const q=i/35,up=3.6*(1-q)**5
  k.box(1,(-.5+q)*(e.L+3),-15.9,23.3+up,(e.L+3)/35+.08,.72,36.1,0x32538d,cube,hall)
  k.box(1,(-.5+q)*(e.L+3),-15.9,23.15+up,(e.L+3)/35+.08,.16,36.1,0x6e6558,cube,hall)
 }
 k.columns(1,[-W+1,-W+2],1.18,0,26.7,.32,0xb5c1c2,true,hall)
 k.deck(k.rect(j,4,17,2.2,-.1),4.95,0xb6af9f)
 k.stairs(j,4,17,2.2,33,0xb8b4a9,.31)
 for(const s of [4.35,16.65])k.brace(j,s,5.85,s+.01,5,2.16,.1,steel)
 k.door(j,-8,.04,{w:5.5,canopy:2.1})
}
designs[3]=k=>{
 const j=1,W=kit.E(k,j)
 k.mass(k.p,0,14.7,{all:'conc/slot/4.9',1:'darkmetal/blank',0:'granite/slit/4.9'},{roof:0xb6b8b1})
 k.box(j,0,1.66,14.19,2*W+1,1.21,4.3,0xdad7cc)
 glazing(k,j,W-.3,1,3.5)
 for(let f=0;f<24;f++)k.box(j,0,.15,4.15+f*.34,2*W-.32,.27,.32,0x62473d)
 k.columns(j,Array.from({length:15},(_,i)=>(i/14-.5)*(2*W-1.5)),2.91,0,14.24,.57,0xe1ded6,true)
 k.door(j,-W+10,.24,{w:5.7,canopy:0})
}
designs[4]=k=>{
 const j=2
 k.mass(k.p,0,12.8,{all:'white/hall/6.4',2:'white/blank'},{roof:0x515b56,autoRoof:false})
 k.gable(k.p,0,12.85,2,0x566364,.55,0xc7c8c5)
 k.box(j,0,.64,10.98,48,.87,2,0x566067)
 for(const s of [-18,0,18])k.box(j,s,1.67,11.03,3.45,.73,.25,0xbf5537)
 for(const side of [-1,1]){
  k.brace(j,side*23.3,0,side*19.35,13,1.19,2.96,0xe4e1d9)
  k.box(j,side*13.1,.12,4.3,7.4,4.75,.42,0x506770)
 }
 k.porch(j,0,0,{w:18,d:3.8,h:4.1,t:.64})
 k.door(j,0,.21,{w:7.1,canopy:0})
}
// 신축 강의동과 구관이 섞인 중심 구역
for(const i of [18,20,22,23,24,26,27,28,32,33,35,36,39,40,42,43,45,46,48,49,50,53,54,62,70,119,120]){
 const j=fronts[i],spec=D.comparison[i]
 designs[i]=k=>{
  const W=kit.E(k,j),n=spec.h,H=n*3.86
  k.mass(k.p,0,H,{all:spec.mat+'/'+spec.form+'/3.86',[j]:spec.mat+'/blank'},{roof:parseInt(spec.roof.slice(1),16)})
  const bay=i===54?3.15:4.35,N=Math.max(3,Math.round(2*W/bay))
  campusFront(k,j,n,N,parseInt(claddings[spec.mat][0].slice(1),16),{story:3.86,ratio:i===54?.51:.76,high:1.95})
  if([24,28,40,54,62].includes(i))k.fins(j,-W+.35,W-.35,N+1,0,H,.42,.83,.57,0x965946)
  if(i===54)k.box(j,0,.51,H-.1,W*2+.8,.44,2.8,0x984234)
  if(i===35||i===20||i===39){
   k.box(j,0,.6,0,7.8,H+.65,1.47,0xd4d4cd)
   for(let f=1;f<n;f++)k.box(j,0,1.38,3.86*f+.74,4.4,2.2,.15,0x486571)
  }
  const o=[35,20,39].includes(i)?1.53:.53
  k.porch(j,0,o,{w:Math.min(9,W*1.55),h:3.26,d:2.85,t:.49,color:i===26?0x8c3132:0xc1bdb2})
  k.door(j,0,o,{w:Math.min(4.6,W),canopy:0,path:4.8})
 }
}
designs[92]=k=>{
 k.mass(k.p,0,10.8,'orange/bays/3.6')
 k.mass(k.p,10.8,31.2,'azure/cw/4.08',{roof:0x989a95})
 k.columns(3,[-12,0,12],1,0,10.8,.5,0xcecbc2,true)
 k.door(3,0,0,{w:5.5,canopy:3.4})
}
for(const i of [6,7,9,10]){
 designs[i]=k=>{
  k.mass(k.p,0,16.3,'cream/dorm/3.26',{autoRoof:false,cope:null})
  k.hip(k.p,16.3,2.56,0x4c5055,.42,.67)
  k.door(fronts[i],0,.14,{w:3})
 }
}
designs[87]=k=>{
 k.mass(k.p,0,3.22,'cream/pair/3.22',{autoRoof:false,cope:null})
 k.hanok(k.rect(2,-8.1,8.1,0,-7),3.22,2.15,{over:1.04})
 for(const j of [1,5])k.hanok(k.rect(j,-7.4,7.4,0,-6.3),3.22,2.35,{over:.95})
 k.fins(2,-7.8,7.8,7,0,3.2,.25,.29,.1,0x704a34)
 k.door(2,0,.24,{w:2.2,canopy:0})
}
for(let i=0;i<D.buildings.length;i++){
 if(!D.buildings[i][0].startsWith('온실'))continue
 designs[i]=k=>{
  const j=kit.E(k,0)>kit.E(k,1)?0:1
  kit.glasshouse(k,j,2.55,1.32,Math.max(1,Math.round(kit.E(k,1-j)/3.6)))
 }
}
// 야외공연장의 부채꼴 객석과 무대
designs[19]=k=>{
 k.mass(k.p,0,.55,'conc/blank',{autoRoof:false,cope:null})
 for(let i=0;i<9;i++){
  const r=30+i*1.95
  for(let m=-14;m<=14;m++){
   const a=m*.073
   if(Math.abs(m)%7)k.part(335+Math.sin(a)*r,270+Math.cos(a)*r,-.75,r*.072,1.46+i*.42,1.85,0xc1bdb0,a)
  }
 }
 k.enter(0,0,0,{path:0})
}
designs[83]=k=>{
 k.mass(k.p,0,1,'gray/blank',{autoRoof:false})
 k.box(0,0,0,1,28,7,.48,0xe0e0dc)
 k.box(0,0,-6,8,29,.58,14,0xf0efe8)
 k.columns(0,[-13,13],-11,.9,7.2,.5,0xcacbc6)
 k.enter(0,0,0,{path:0})
}
// 정문은 개척교 축에 직각으로 놓인다. 가운데와 양옆 세 아치의 비례는 학교 정면 사진에서 추정했다.
land.gateZones.push([449.1,232.6,24],[293,205,13])
land.extra.push(()=>{
 const g=gateFrame(449.1,232.6,1.396)
 const tiles=[0xd4d1c8,0xc9c8c1,0xdad7cf,0xc0c1bd].map(color=>new T.MeshStandardMaterial({color,roughness:.75}))
 const arch=(x,w,h,n,depth)=>{
  for(const side of [-1,1]){
   const point=(t,r)=>[x+side*(w+r)*(1-t*t*.68-t*.32),(h+r)*(1.39*t-.39*t*t)-.54]
   for(let m=0;m<n;m++){
    const a=m/n,b=(m+1)/n
    g.shape([point(a,0),point(b,0),point(b,1.18),point(a,1.18)],{depth,skin:tiles[m%4]})
   }
  }
 }
 arch(0,8.65,16.5,21,1.85)
 for(const sign of [-1,1]){
  arch(sign*13.65,5.24,9.8,14,1.55)
  g.put(sign*8.96,0,-.15,1.95,.7,2.64,0x94928e)
  g.put(sign*19.35,0,-.15,1.64,.7,2.2,0x94928e)
  for(let i=2;i<=29;i+=3.1)g.put(sign*9.52,i,.03,.115,1.07,.115,0x797d7c)
  for(const z of [.5,1.05])g.bar([sign*9.52,2,z],[sign*9.52,29.9,z],.09,0x898c86)
 }
 // 본부 차양 앞과 현관 사이만 판석으로 포장해 횡단보도와 중앙선을 비운다.
 const stone=new T.MeshStandardMaterial({color:0xbcbab2,roughness:.87,side:T.DoubleSide})
 const t=targets[0]
 const pad=(a,b,c,d)=>model.add(drape([t.at(a,c),t.at(a,d),t.at(b,d),t.at(b,c)],.14,1.25,stone))
 pad(-2.69,2.69,0,9.7)
 pad(-3.16,3.16,20.1,51)
 for(const sign of [-1,1]){
  for(let i=0;i<17;i++){
   const [x,z]=t.at(sign*4.7,23+i*1.2)
   if(grassy(x,z))shrub(x,z,.72,1.45)
  }
 }
 // 학교 사진의 무문 석주와 중앙 광장의 원형 수반
 const lib=targets[1]
 for(const sign of [-1,1])for(const a of [38,49,60]){
  const [x,z]=lib.at(sign*6.7,a),y=level(x,z)
  part(x,y-.25,z,.78,5.12,.78,0xb5b4ac,0,pole)
  part(x,y+4.85,z,.94,.18,.94,0xd4d3c9,0,pole)
 }
 const x=126.5,z=174.1,y=level(x,z)
 for(const [r,h,c] of [[6.5,.23,0x9d9584],[5.93,.34,0xd8d4c6],[5.3,.39,0x577b7e],[2.22,.56,0xada999],[1.76,.61,0x68888b]])part(x,y-.37,z,r*2,h+.37,r*2,c,0,pole)
 // 대운동장 서편 계단식 관람석
 stands(397,-22,-1.75,55,5,0xbabbb6,0x78939a)
})
// 좁은 골목에서 맞은편 건물이 문을 가리지 않도록 첫 보행 시점을 가까이 옮긴다.
land.extra.push(()=>{
 for(const t of targets){
  if(!t.at)continue
  const L=Math.hypot(t.entry[0]-t.door[0],t.entry[1]-t.door[1])
  for(let d=1;d<L;d+=.6){
   const [x,z]=t.at(0,d)
   if(inside(D.edge,x,z)&&!D.buildings.some(b=>inside(b[2],x,z)))continue
   for(let a=d-2;a>2;a-=.6){
    const q=t.at(0,a)
    if(!inside(D.edge,...q)||D.buildings.some(b=>inside(b[2],...q)))continue
    t.entry=q
    break
   }
   break
  }
 }
})
}
