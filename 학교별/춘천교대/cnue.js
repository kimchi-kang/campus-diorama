// 춘천교육대학교 석사동. 공식 캠퍼스맵 번호, OSM 윤곽, 위성지도와 거리뷰를 대조했다.
// 일반 3D에 남아 있는 옛 본관은 철거됐다. 사진에 없는 면과 입구 치수, 부재 간격, 식재 위치는 추정.
{
libraryPattern.cnue=/^도서관/
profiles.cnue=[0,-51,-112,0xe2ded6,0x537786,3.9,.7,2.1]
const {E,strip,bands,piers}=kit
const pale=0xe2dfd7,rail=0x656c6c
// 석우관·집현관·홍익관·송백관은 같은 평면에 차로·계단·마당·연결교가 겹친다.
// 실물 슬래브를 만드는 자리에서 윗면과 아랫면을 함께 등록한다. 난간은 그 층에서만 막힌다.
const stacked=(()=>{
 const cells=new Map(),floors=[],baseStep=stepHeight,maxRise=.266
 const tile=v=>Math.floor(v/8),key=(x,z)=>tile(x)+128*tile(z)
 function register(p,lo,hi,deck,grade){
  const xs=p.map(v=>v[0]),zs=p.map(v=>v[1])
  const x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs)
  const row={p,lo,hi,deck,x0,x1,z0,z1,grade}
  if(deck)floors.push(row)
  for(let v=tile(z0);v<=tile(z1);v++)for(let u=tile(x0);u<=tile(x1);u++){
   const k=u+128*v
   if(!cells.has(k))cells.set(k,[])
   cells.get(k).push(row)
  }
 }
 const covers=(r,x,z)=>x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1&&inside(r.p,x,z)
 // 경사판의 높이는 시작점의 높이와 평면상 두 축의 기울기로 계산한다. 난간과 목적지 선택도 같은 평면을 쓴다.
 const rise=(r,x,z)=>r.grade?(x-r.grade.x)*r.grade.sx+(z-r.grade.z)*r.grade.sz:0
 // 정확히 현재 발밑을 물었을 때만 보행 상태를 쓴다. 다른 위치의 검사는 보행 시점과 무관하다.
 // 난간 아래를 지나는 송백관 보도와 집현·홍익관 1층 출입참은 길에서 바로 들어갈 수 있다.
 const entries=[]
 const below=(x,z)=>{
  if(onLane(x,z,-1,.002)||entries.some(p=>inside(p,x,z)))return true
  const path=D.roads[23],p=path[1]
  for(let i=1;i<p.length;i++){
   const [a,b]=p[i-1],[c,d]=p[i]
   const [u,v]=closestPoint(x,z,a,b,c,d)
   if(Math.hypot(x-u,z-v)<=laneHalf(path,i,a,b,c,d,u,v)+.002)return true
  }
  return false
 }
 let feet=null,fromSky=false
 function surface(x,z,near){
  const rows=cells.get(key(x,z))
  let y=baseStep(x,z)
  if(!rows)return y
  // 하늘에서 고르면 맨 위, 길에서 새로 걷기 시작하면 머리 위로 통과 가능한 구조물 아래를 밟는다.
  // 걷는 동안에는 방금 밟은 판의 높이가 우선한다.
  // 참과 디딤판의 이음이 몇 mm 겹쳐도 등록 순서와 무관하다. 머리 여유와 단차는 아래에서 따로 검사한다.
  const ceiling=near===undefined?Infinity:near+maxRise
  const streetStart=near===undefined&&!fromSky&&rows.some(r=>r.deck&&r.lo+rise(r,x,z)>y+1.79&&covers(r,x,z))&&below(x,z)
  for(const r of rows){
   if(!r.deck||!covers(r,x,z))continue
   const offset=rise(r,x,z)
   if(streetStart&&r.lo+offset>=y+1.79)continue
   const top=r.hi+offset
   if(top>y&&top<=ceiling)y=top
  }
  return y
 }
 // 같은 위치로 돌아갈 때 보간의 반올림 오차 때문에 바로 위층을 선택하지 않는다.
 const current=(x,z)=>feet&&Math.abs(feet.x-x)+Math.abs(feet.z-z)<1e-6?feet.y:undefined
 stepHeight=(x,z,near)=>surface(x,z,near??current(x,z))
 // 단독 제작 화면에는 보행 조작기가 없다.
 if(typeof free==='function'){
  const clear=free
  free=(x,z,y)=>{
   if(!clear(x,z))return false
   const rows=cells.get(key(x,z))
   if(!rows)return true
   y??=stepHeight(x,z)
   for(const r of rows){
    if(!covers(r,x,z))continue
    const h=y-rise(r,x,z)
    if(h<r.hi-.035&&h+1.79>r.lo)return false
   }
   return true
  }
 }
 if(typeof slide==='function'){
  const plainSlide=slide
  function advance(x,z,from){
   if(x===cx&&z===cz)return false
   const y=surface(x,z,from)
   if(Math.abs(y-from)>maxRise||!free(x,z,y))return false
   feet={x,z,y};cx=x;cz=z;dirty=true
   return true
  }
  // 한 프레임에 난간 너머로 건너뛰지 않게 한다. 큰 단차를 만나면 벽과 나란한 방향으로만 움직인다.
  slide=(a,b)=>{
   const dx=a-cx,dz=b-cz,L=Math.hypot(dx,dz)
   if(L<1&&!cells.has(key(cx,cz))&&!cells.has(key(a,b))){
    feet=null
    return plainSlide(a,b)
   }
   if(!L)return free(a,b)
   const n=Math.ceil(L/.091)
   let moved=false
   for(let i=1;i<=n;i++){
    const h=current(cx,cz)??surface(cx,cz)
    const x=cx+dx/n,z=cz+dz/n
    if(!advance(x,z,h)&&!advance(x,cz,h)&&!advance(cx,z,h))break
    moved=true
   }
   return moved
  }
 }
 if(typeof view==='function'&&typeof strollTo==='function'){
  const switchView=view,mark=showMarker,point=strollTo
  view=on=>{
   feet=on&&fromSky&&cells.has(key(cx,cz))?{x:cx,z:cz,y:surface(cx,cz)}:null
   switchView(on)
  }
  if(typeof dropAt==='function'){
   const place=dropAt
   dropAt=(x,z)=>{
    fromSky=true
    try{return place(x,z)}finally{fromSky=false}
   }
  }
  showMarker=(x,z,size)=>{
   mark(x,z,size)
   if(cells.has(key(x,z)))marker.position.y=surface(x,z,walking?stepHeight(cx,cz):undefined)+.075
  }
  // 누른 곳의 상판을 먼저 찾는다. 위층을 걷다가 그 밑의 잔디를 목적지로 고르지 않는다.
  strollTo=e=>{
   aim(e)
   const {origin,direction}=ray.ray
   let nearest=160,target
   if(direction.y<-.0001)for(const r of floors){
    const speed=direction.y-(r.grade?direction.x*r.grade.sx+direction.z*r.grade.sz:0)
    if(speed>=-.0001)continue
    const t=(r.hi+rise(r,origin.x,origin.z)-origin.y)/speed
    if(t<=0||t>=nearest)continue
    const x=origin.x+t*direction.x,z=origin.z+t*direction.z
    if(!covers(r,x,z))continue
    nearest=t;target=[x,z,r.hi+rise(r,x,z)]
   }
   if(!target)return point(e)
   const wall=ray.intersectObjects(pickables)[0],ground=ray.intersectObject(lawn)[0]
   if(wall&&wall.distance<nearest-.065||ground&&ground.distance<nearest-.065)return point(e)
   const [x,z,y]=target
   if(!free(x,z,y))return
   goal=[x,z];showMarker(x,z,1);marker.position.y=y+.075
  }
 }
 return {
  entry:p=>entries.push(p),
  deck:(poly,y,depth,grade)=>register(poly,y-depth,y,true,grade),
  wall:(poly,base,top,grade)=>register(poly,base,top,false,grade)
 }
})()

// 공용 상자는 돌벽 재질의 베이지색이 곱해진다. 칠한 벽띠와 금속 틀은 지정한 색 그대로 나오는 상자를 쓴다.
let plain
const painted=k=>{plain??=new T.BoxGeometry();return {...k,box:(j,s,o,y,w,h,d,c,g=plain,p)=>k.box(j,s,o,y,w,h,d,c,g===cube?plain:g,p)}}
// 공식 사진과 거리뷰의 외벽·창틀·유리 기준색. 일사와 촬영 시각에 따른 차이는 추정.
Object.assign(claddings,{
 cnHall:['#d2d5d5',2,'#686f76','#588199'],
 cnScience:['#8b6858',1,'#d5d6d2','#455d6d'],
 cnLecture:['#e2dac2',3,'#666768','#526c79'],
 cnHongik:['#c59d8b',1,'#e7e5df','#668086'],
 cnSupport:['#493b37',1,'#c5c7c7','#487f9e'],
 cnUnion:['#593e3e',1,'#6c6c6b','#537483'],
 cnComputer:['#ae7660',1,'#d4d5d1','#71858c'],
 cnMusic:['#845d50',1,'#d0cecb','#537d92'],
 cnLab:['#765447',1,'#e0ddd5','#536a73'],
 cnArt:['#ccb59b',1,'#747775','#586f7a'],
 cnDorm:['#b96e54',2,'#e5e4df','#5e7a83']
})
land.hedge=.35
land.paver=1
land.avenue=10
land.water[29]=0x494c28
land.bloom=[0xd5a0b4,0xa54a68,0xe3c7be]
// 운동24 내역과 준공 후 두 시기 항공의 공통 기준은 축구장의 흰 선이다.
// 0은 본부석 쪽에 더 긴 직선이 있는 주로, 3은 골 라인, 20은 양면 농구장 바깥이다.
land.court={0:[0xad625b,0xad625b],1:[0x999e72,0x386ba0],3:[0x356539,0x356539],20:[0x66889e,0x39496a]}
land.level.push(0,1,2)
// 공용 자동 구획은 이 네 면만 건너뛴다. 수변과 다른 구장의 번호·진입 순서는 유지한다.
const otherSports=sports
sports=group=>{
 const local=[0,1,3,20].map(i=>D.areas[i]),kinds=local.map(a=>a[0])
 try{
  for(const row of local)row[0]='cnue'
  otherSports(group)
 }finally{
  local.forEach((a,i)=>a[0]=kinds[i])
 }
 athletics(group)
}
D.entryPads.push([18,124.47,45.588],[17,155.36,110.38])
land.forecourts.push([0,2,12,9,0],[1,0,12,9,45],[6,0,4,8,15],[5,5,6,9,70],[11,11,5,8,35],[14,2,5,9,45],[17,6,6,9,30])
// 학교 안 여러 단의 대지가 도로에 가깝다. 출입구 표고선과 길 표고선의 최근접 경계가
// 차로를 대각선으로 자르는 경우에 한해 촬영으로 확인한 종단면을 노폭까지 이어 준다.
// 지면 정점 자체를 바꾼다. 화면·보행·포장 모두 공용 삼각형 보간을 그대로 사용한다.
// 도서관의 두 꺾임 및 계단 경계. 북쪽에서 남쪽으로 가면 바닥을 덮는 단수가 늘어난다.
// 같은 단면에서 실제 바닥과 디딤판을 산출해 계단 아래 흙이 올라오지 않도록 한다.
const libraryStair={
 top:11.343,rise:.1527,depth:.426,
 begin:i=>-26.24+1.169*i,
 end:i=>29+.164*i,
 // 1 N0의 쐐기 모양 계단. 항공의 긴 줄눈과 46번 차도 턱을 기준으로 하부 보행 폭을 남긴다.
 edge:z=>158.92+Math.max(0,z-8)*.5817
}
// 1 K0와 연못 남단 N0에 함께 보이는 필로티 북쪽 날개. 바닥·유리벽·출입참이 같은 경계를 쓴다.
const libraryWing=[[164.6,-15],[180.43,-55.84],[192.2,-49.09],[192.58,-24.2],[184.3,-24.6],[184,-15]]
// @181,-72·11·@196,-146 항공의 보강토 바깥 선. H102K·H104K와 I214K의
// 회색 줄눈이 둥글게 도는 자리부터 짧은 석축까지 이어진다. 가려진 양 끝과 갓돌 높이는 추정이다.
const pondBank=(()=>{
 const points=[[196.707,-95.398],[195.569,-97.194],[194.09,-98.582],[193.051,-99.989],[192.594,-100.592],[192.262,-101.103],[192.236,-101.441],[192.369,-101.995],[192.813,-102.487],[193.312,-102.991],[194.251,-103.414],[194.958,-103.802],[195.965,-104.111],[199.533,-104.388],[202.718,-104.798],[205.54,-105.171],[208.498,-105.81],[211.899,-106.713],[214.997,-107.799]]
 const front=[[198.75,-92.144],...points,[218.267,-108.82]]
 const back=[front.at(-1),[220.291,-102.741],[218.473,-94.698],[216.455,-87.748],[204.62,-86.919],[199.122,-88.77],front[0]]
 const footprint=front.concat(back.slice(1,-1))
 const top=(x,z)=>17.261+.0228*(x-192)+.0317*Math.max(0,x-208)
 const rows=p=>p.slice(1).map(([X,Z],i)=>{
  const [x,z]=p[i],a=X-x,b=Z-z
  return [x,z,a,b,1/(a*a+b*b)]
 })
 const border=rows(front),ends=rows(back)
 function grade(x,z,y){
  if(x<192||x>221||z< -109||z> -86||!inside(footprint,x,z))return y
  let best=999,wing=0,edge=999
  for(let k=0;k<border.length;k++){
   const [u,v,a,b,r]=border[k]
   const t=clamp(((x-u)*a+(z-v)*b)*r,0,1)
   const d=(x-u-a*t)**2+(z-v-b*t)**2
   if(d<best){best=d;wing=k===0?1-t:k===border.length-1?t:0}
  }
  // 두 단부에서만 절토선을 완화한다. 지형을 자르는 마지막 선에서 높이가 한 번에 떨어지지 않게 한다.
  for(const [u,v,a,b,r]of ends){
   const t=clamp(((x-u)*a+(z-v)*b)*r,0,1)
   edge=Math.min(edge,(x-u-a*t)**2+(z-v-b*t)**2)
  }
  const d=Math.sqrt(best)
  const near=smooth((d-.105)/(.39+2.87*smooth(wing))),far=smooth((10.71-d)/6.235)
  const tail=smooth(Math.sqrt(edge)/3.106)
  return lerp(y,Math.max(y,top(x,z)-.097+.014*d),near*far*tail)
 }
 return {points,grade,top}
})()
function libraryWall(z){
 const [a,b]=libraryWing
 return [lerp(a[0],b[0],(z-a[1])/(b[1]-a[1])),z]
}
// 홍익관 1층 후문에서 옆 계단으로 가는 낮은 포장과 다리 끝 주차장은 서로 다른 높이다.
// 홍익기계25 8~9쪽과 과수25 철거·시설물도에 공통으로 남은 기계실 모서리에서 두 축을 맞춘다.
const orchard=(()=>{
 const r=1.213803215,c=Math.cos(r),s=Math.sin(r),scale=.0869
 const at=(i,j)=>[61.89987+scale*((i-938)*c+(j-226)*s),-116.70571+scale*((j-226)*c-(i-938)*s)]
 const location=(x,z)=>[938+((x-61.89987)*c-(z+116.70571)*s)/scale,226+((z+116.70571)*c+(x-61.89987)*s)/scale]
 const ca=Math.cos(.342),sa=Math.sin(.342),cb=Math.cos(.122),sb=Math.sin(.122)
 // 과수25 시설물 배치도·포장계획도 기준점. 기계실 모서리와 1층 현관선에서 표고를 옮긴다.
 // 외부 계단과 다리는 지면을 공유하지 않는다. 박석 상면 85mm를 뺀 값이 실제 흙의 높이다.
 const main=[[60,85.97],[165,86],[205,86.174],[257,86.66],[296,87],[366,88],[395,88.57],[457,88.77],[542,89],[656,90],[768,91],[787,91.05],[876,92],[978,93],[1072,94],[1174,95],[1224,95.25]]
 const factor=(t,a,b)=>clamp((t-a)/(b-a),0,1)
 function profile(t,nodes){
  if(t<=nodes[0][0])return nodes[0][1]
  for(let k=1;k<nodes.length;k++){
   const [b,v]=nodes[k]
   if(t<=b){
    const [a,u]=nodes[k-1]
    return lerp(u,v,(t-a)/(b-a))
   }
  }
  return nodes[nodes.length-1][1]
 }
 function park(i,j,y){
  if(i<42||i>1228||j<104||j>651)return y
  const m=profile(i,main),u=i+j,d=i-j
  const low=89.45+.25*factor(i,672,942)
  let w=smooth((i-42)/55)*smooth((1228-i)/44),h=m
  if(i<620){
   // 계단 A 양쪽 난간과 보행로. 낮은 모서리에서는 등고선이 경사 도중에 사선으로 꺾인다.
   const t=smooth((i-220)/74)*smooth((385-i)/44)*smooth((u-540)/63)
   h=lerp(m,86.7+.974*clamp((d+7)/102,-.37,1.65),t)
   if(u>595&&d> -125&&d<136){
    const f=smooth((u-596)/33)*smooth((d+125)/96)*smooth((136-d)/67)
    const diagonal=factor(u,635,693.586)
    const tread=86.7+diagonal*1.8-.079*Math.sin(Math.PI*diagonal)
    h=lerp(h,lerp(tread,86.7+1.8*smooth((u-625)/62),smooth((Math.abs(d+7)-14)/52)),f)
   }
   // 하단 차도와 18단, 등받이 없는 돌좌석은 같은 높이의 참을 바라본다.
   const p=factor(i,166.5,234.395)
   const bowl=85.7+2.7*p-.103*Math.sin(Math.PI*p)+.1*factor(i,234.4,328)
   const start=Math.max(366.8,682-i)
   const side=smooth((j-365.22)/2.5)*smooth((311-i)/41)
   h=lerp(h,bowl,Math.max(side,smooth((j-start+1.57)/4.1)*smooth((371-i)/56)))
   if(u>569&&u<739&&d> -78&&d<68){
    const f=smooth((u-569)/35)*smooth((d+78)/49)*smooth((68-d)/41)*smooth((739-u)/39)
    const k=factor(u,635,693.586)
    h=lerp(h,86.7+1.8*k-.115*Math.sin(k*Math.PI),f)
   }
   if(i>221){
    const ground=88.5+1.5*factor(j,529,609)
    h=lerp(h,ground,smooth((u-677)/17)*smooth((j-262)/41)*smooth((513-i)/96)*smooth((i-221)/38))
   }
   // 2차 스탠드의 곡선과 첫 덱은 겉면 아래에만 경사를 둔다.
   const arc=Math.hypot(i-384,j-379),f=factor(arc,70,111.55)
   const ring=88.5+1.35*f-.152*Math.sin(f*Math.PI)+.15*factor(i,513,576)
   h=lerp(h,ring,smooth((i-411)/29)*smooth((j-335)/29)*smooth((i+j-704)/39))
   if(j<332)h=lerp(h,m,smooth((i-410)/72)*smooth((337-j)/27))
   const apron=88.5+.6*factor(i,398,529)
   h=lerp(h,apron,smooth((i-392)/26)*smooth((240-j)/48)*smooth((577-i)/51))
  }
  if(i>565){
   const b=lerp(90,91.5,smooth((i-657)/53))
   const c=lerp(b,93.15,smooth((i-821)/53))
   const r=factor(i,995,1032.975)
   let plaza=c+1.65*r-.086*Math.sin(Math.PI*r)
   if(i>1030)plaza=lerp(plaza,94.8-.35*factor(j,463,502),smooth((i-1108)/24))
   let s=smooth((j-358)/22)
   const right=smooth((i-746)/21)*smooth((819-i)/16)
   s=lerp(s,factor(j,360,370.357),right)
   h=lerp(h,plaza,s*smooth((i-569)/34)*smooth((1167-i)/32))
   if(j<332&&i<1149){
    const depth=lerp(317,275,smooth((i-1007)/53))
    const left=smooth((i-592)/85)
    const toe=lerp(low,m,smooth((j-274.9)/lerp(43,6.6,smooth((i-667)/18))))
    const bench=lerp(89.7,94.22,.5*(factor(i,1034,1078.88)+factor(j,226.66,271.54)*smooth((i-1062)/15)))
    const riser=lerp(89.7,bench,smooth((i-1030)/5.1))
    const landing=lerp(riser,m,smooth((j-273)/38))
    const stair=smooth((i-1017)/13)*smooth((j-188)/12)*smooth((1111-i)/8.3)
    const yp=lerp(toe,landing,stair)
    const foot=lerp(yp,m,smooth((i-1101)/24))
    h=lerp(h,foot,left*smooth((depth+54-j)/47.9))
   }
   // 원 지형의 저층 주차장·연결교 아래 표고와 산책길로 꺾이는 구간은 기존 조정선을 유지한다.
   h=lerp(h,m,smooth((i-1162)/15)*smooth((j-346)/7))
   w*=1-smooth((j-478)/77)*smooth((i-373)/72)
   w*=1-smooth((j-391)/59)*smooth((i-1149)/33)
  }
  const base=lerp(354-Math.max(0,i-143)*.642,173,smooth((i-258)/142))
  const insideEdge=i<583?base:lerp(199,103,smooth((i-930)/96))
  const margin=lerp(1,smooth((j-192)/29),smooth((i-931)/68))
  w*=smooth((j-insideEdge+68)/55)*lerp(1,margin,smooth((i-974)/52))
  const top=lerp(460,613,smooth((i-189)/77)*smooth((404-i)/61))
  w*=smooth((top+36-j)/29)
  return lerp(y,h-81.765,w)
 }
 function ground(x,z,y){
  const l=(x-15.91)*ca+(z+127.61)*sa,t=(z+127.61)*ca-(x-15.91)*sa
  const u=(x-55.312)*cb+(z+134.67)*sb,v=(z+134.67)*cb-(x-55.312)*sb
  const back=7.377+.53*smooth((l-19.871)/12.4)+.035*smooth((l-32.3)/11.5)-.0058*(t+11.834-(l-34.6)*.015)
  if(l> -9&&l<21&&t< -1.438&&t> -9.413){
   // 9번 주차열 뒤의 짧은 비탈이 첫 칸으로 넘어오지 않는다.
   const w=smooth((l+4)/3.891)*smooth((2.45-l)/1.043)*smooth((t+5.912)/.922)
   y=lerp(y,7.349+.0022*l,w)
  }
  if(l>16.71&&l<51.602&&t> -18.259&&t< -2){
   const end=t+.01499*(34.6-l)
   const w=smooth((l-16.71)/5.51)*smooth((51.602-l)/1.418)*smooth((-2-end)/6.29)*smooth((end+17.626)/3.432)
   y=lerp(y,back,w)
  }
  if(u> -18.1&&u<21.6&&v> -9&&v<6){
   // 47번 고개 종단과 정합. 보행교 입구에서만 횡구배를 줄인다.
   const landing=11.811+.041*u+.0269*Math.max(u,0)+.009*Math.max(u-5.1,0)+.0094*Math.max(u-10,0)
   const aisle=12.189+.061*u
   const grade=lerp(landing,aisle,smooth((.094-v)/9.591))
   const w=smooth((u+17.613)/2.942)*smooth((21.6-u)/6.741)*smooth((v+9)/2.26)
   const d=.126+.201*smooth((u+.5)/1.944)+.083*clamp(u/11,-1,1)
   // 축대 앞은 1층까지 열려 있어야 한다. 2층 주차장에서 흙이 다리 밑을 대각선으로 가로지르지 않는다.
   const middle=smooth((u+11.7)/2.141)*smooth((9.261-u)/4.935)
   const slope=lerp(smooth((d+3.549-v)/3.313),smooth((d+.681-v)/.518),middle)
   if(w){
    const bank=back+1.825*smooth((5.784-v)/4.768)
    const foot=lerp(y,bank,middle*smooth((6-v)/1.46))
    y=lerp(y,lerp(foot,grade,slope),w)
   }
  }
  const [i,j]=location(x,z)
  return park(i,j,y)
 }
 return {at,location,ground,r,scale}
})()
// 16 항공과 2024년 @180,-156 N0·@196,-146 N3, 2022년 619~623초.
// 30번과 떨어진 좁은 석단이다. 수관 밑에서 중앙이 서서히 동쪽으로 돌아간다.
const artStoneSteps={
 edge:t=>-2.371-.195*t-.422*t*t*t,
 v:7.841,run:6.58,top:20.507,low:17.436,count:20,half:.837
}
// 차도는 각 구간의 기존 종단을 따른다. 굽이 안팎의 가장 가까운 선분이 바뀌어도
// 양쪽 횡단면과 교차로에서 한 지면을 공유하도록 구간의 기울기를 이어 놓는다.
// 차도 밖에서도 연속 포장인 주차칸과 마당에만 적용한다. 건물의 계단과 옹벽 뒤 높이는 유지한다.
// 선형과 접속 높이는 거리뷰의 턱 위치, 차도와 출입구의 상대 높이로 보간한 값이다.
function yardGrader(cell,index){
 const half=D.size/2
 // 포장의 긴 변을 u, 안쪽을 v로 놓고 경계 밖에서는 기존 지형으로 돌린다.
 return function pad(x,z,r,left,right,start,end,blend,grade){
  const c=Math.cos(r),s=Math.sin(r),[a,b,d,e]=blend
  const us=[left-a,right+b],vs=[start-d,end+e]
  const xy=us.flatMap(u=>vs.map(v=>[x+u*c+v*s,z-u*s+v*c]))
  const xs=xy.map(p=>p[0]),zs=xy.map(p=>p[1]),cells=[]
  for(let j=index(Math.min(...zs));j<=index(Math.max(...zs));j++)for(let i=index(Math.min(...xs));i<=index(Math.max(...xs));i++){
   const X=(i+.5)*cell-half-x,Z=(j+.5)*cell-half-z,U=X*c-Z*s,V=X*s+Z*c
   if(U<us[0]-.71*cell||U>us[1]+.71*cell||V<vs[0]-.71*cell||V>vs[1]+.71*cell)continue
   const id=j*GN+i
   let t=localCells.get(id)
   if(!t){
    const n=4,y=new Float32Array((n+1)**2)
    for(let k=0;k<=n;k++)for(let l=0;l<=n;l++)y[k*(n+1)+l]=level((i+l/n)*cell-half,(j+k/n)*cell-half)
    t={x:i,z:j,n,y};localCells.set(id,t)
   }
   cells.push(t)
  }
  for(const t of cells){
   const {n,y}=t
   for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
    const X=(t.x+i/n)*cell-half-x,Z=(t.z+j/n)*cell-half-z,u=X*c-Z*s,v=X*s+Z*c
    const w=smooth((u-us[0])/a)*smooth((us[1]-u)/b)*smooth((v-vs[0])/d)*smooth((vs[1]-v)/e)
    if(!w)continue
    const k=j*(n+1)+i
    y[k]=lerp(y[k],grade(u,v,y[k]),w)
   }
  }
 }
}
function gradeYards(pad){
 // 음악관. 11 N7과 H076N의 사선 네 칸, H088·089N의 나무틀, 굽이의 두 평행 구획.
 // 산쪽 흙비탈이 주차 머리선을 넘어오지 않게 하고 검은 정지턱을 따라 작은 물매를 남긴다.
 pad(105.195,-200.1046,1.884653,-6.018,10.026,5.682,11.436,[1.84,1.603,1.339,.726],
  (u,v)=>20.309+.0271*u+.008*Math.min(0,u)-.013*Math.max(0,u-5.85)+.003*(v-5.8))
 pad(98.384,-206.7634,-2.827741,-7.976,3.419,5.816,10.588,[1.752,2.669,1.276,.643],
  (u,v)=>20.596+.001*u+.003*(v-5.5))
 pad(82.967,-196.305,-2.435447,-4.412,13.091,2.282,4.706,[1.02,1.262,1.193,.973],
  (u,v)=>20.102-.0413*u+.003*(v-2.28))
 // 동쪽 외부계단 앞. 소방차 전용 표식과 4번 사이에서 한쪽으로 꺾였던 물매를 분산한다.
 pad(133.1099,-167.7647,1.099323,-13.707,12.762,.179,8.64,[2.54,2.048,1.49,1.38],(u,v)=>{
  const high=18.765-.381*smooth((-5.39-u)/5.82)+.483*smooth((u-6.248)/5.593)
  const low=17.794+.009*Math.min(u,0)+.039*Math.max(0,u)+.031*Math.max(0,u-1.95)+.034*Math.max(0,u-6.04)
  return lerp(high,low,clamp((v-.617)/6.803,0,1))
 })
 // 석우홀 7번 면의 마당. 북쪽 비탈은 포장 바깥으로 밀고 배수구에서 완만하게 높아진다.
 pad(-120.5128,-148.0568,-.322268,14.378,19.309,-26.508,-5.349,[1.732,2.181,1.983,3.579],
  (u,v)=>3.902-.012*(u-17)-.0281*(v+5))
 // 대각선으로 지나는 공지로에서 학교 쪽으로 들어올 때 두 도로의 가장자리를 연결한다.
 pad(-131.5,180.1,-.8134,-18.938,17.325,-24.883,-4.569,[3.41,4.5,4.59,2.48],(u,v)=>{
  const inside=2.763+.0024*(v+16),d=Math.abs(u-.206),l=u<0
  const side=l?2.132+.002*Math.max(0,d-14):2.248+.008*Math.max(0,d-13)
  const join=lerp(inside,side,smooth((d-2.04)/11.137))
  const outer=lerp(inside,join,.574*smooth((d-5.189)/9.754))
  return lerp(join,outer,smooth((.124*u-v-6.356)/11.88))
 })
 // 석우관 뒤편 51번 평행 주차와 연습장 진입. 주차면 위쪽의 등고선을 51번 합류부로 잇는다.
 pad(-39.75,-135.5,-.322268,-51.295,-27.761,-34.19,-29.091,[2.353,3.26,1.65,1.644],
  (u,v)=>8.638+.0134*(u+48)-.043*(v+32))
 pad(-39.75,-135.5,-.322268,-28.811,-6.356,-31.818,-21.072,[2.081,3.58,1.027,1.48],(u,v,h)=>{
  const south=7.701-.013*(u+12),north=9.314-.027*Math.max(0,u+25)
  const target=lerp(south,north,clamp((-v-20.682)/13.476,0,1))
  return lerp(h,lerp(target,7.912-.032*(u+12),.52*smooth((u+21)/7.19)),smooth((-u-4)/3.1)*smooth((-u+v+18.739)/5.8))
 })
 // 집현관. 북쪽 평행 구획의 벽측 끝과 동쪽 주차열의 식재 경계.
 pad(85.69,-52.999,-.3456,-.063,21.64,-.354,2.259,[1.169,2.846,1.59,1.171],
  (u,v)=>8.17+.0026*u-.003*(v-2))
 pad(142.25534,-32.9853,1.392,-22.849,-3.29,-3.741,.374,[2.384,2.306,1.419,1.209],
  (u,v)=>8.278+.0004*u+.004*v)
 // 음악관과 테니스장 사이. 3번·7번이 만나는 곳에 산쪽 오르막이 남지 않게 한다.
 pad(60.409,-194.998,-.369,.251,10.636,-.278,8.293,[1.364,1.61,1.911,2.037],
  (u,v)=>19.417-.0379*v+.002*u)
 pad(66.8,-182.7,-.477,1.197,19.261,-.638,3.016,[2.883,2.871,1.392,1.938],
  (u,v)=>19.059-.012*Math.min(u,8)+.0012*u-.0064*v)
 pad(112.4304,-168.3744,-.47153,-29.416,-18.115,4.613,10.098,[1.351,1.686,1.35,1.813],
  (u,v)=>19.067+.012*(u+27)-.012*(v-5))
 // 전산교육관 주차열에서 사선 표시와 보행로가 있는 끝 구획. 아래층 출입구 앞은 제외한다.
 pad(41.4819,-144.49512,-.122,21.73,29.773,.604,7.965,[3.074,1.873,2.283,.529],
  (u,v)=>12.294+.0732*(u-18)-.0446*(v-.093))
 // 송백관 첫 구획과 미술관 북동쪽 끝. 주차선 뒤에서 녹지로 이어진다.
 pad(105.02811,44.52616,-.984,-.276,3.94,.637,5.518,[1.088,1.635,1.197,.938],
  (u,v)=>7.477+.004*u-.0061*v)
 pad(231.255,-196.83,-.436,13.128,20.16,3.752,9.385,[2.059,1.791,1.582,1.269],
  (u,v)=>21.872-.0164*u-.0022*v)
 // 테니스장 옆 남향 주차열은 25번 숲계단부터 벗어나서 낮은 벽돌 끝으로 이어진다.
 pad(57.903,-169.958,-.251,1.315,19.873,2.971,4.323,[.966,1.045,1.568,.923],
  (u,v)=>19.006-.0036*u-.0021*(v-4))
 // 실과관의 세 셔터 앞과 온실 사이. 기존 축대와 셔터 발판의 높이차를 끝 차선 앞에서 분산한다.
 pad(130.5906,-107.4905,-.3779,15.587,27.617,-9.891,-4.981,[3.758,2.967,1.537,1.633],
  (u,v)=>12.676+.019*(u-17.1)-.043*(v+5.8))
 pad(130.5906,-107.4905,-.3779,-30.717,-28.294,-2.421,5.197,[1.97,1.327,1.539,1.912],
  (u,v)=>12.612-.022*v-.238*smooth((u+31.45)/4.033)*smooth((v+3.51)/4.29))
 pad(169.94,-111.43,.31,-10.471,8.889,-9.344,.46,[2.532,1.94,1.746,1.477],
  (u,v)=>13.513+.0214*u-.0081*v)
 // 홍익관 뒤 다리 아랫길에서만 벽 밑까지 같은 구배를 둔다. 위층 마당은 별도 바닥이다.
 pad(39.7,-134.13,-.38,-.021,11.928,-.448,1.594,[.968,1.493,.834,1.275],
  (u,v)=>7.366+.0492*u-.0097*v)
 // 둥근 정원 옆 진입로와 남쪽 건물로 꺾이는 접속면.
 pad(-9,101,.17,-2.858,3.422,-4.152,4.063,[2.154,1.639,1.618,1.849],
  (u,v)=>3.188+.018*v+.248*smooth((u+3+.337*v)/6.219))
 pad(10,166,0,-2.613,2.806,-3.11,3.629,[1.47,2.163,2.317,1.657],
  (u,v)=>3.488+(.362+.027*v)*smooth((u+.483*v+2.813)/6.081))
}

function roadGrade(cell,index){
 // 급한 회전 안쪽은 바깥쪽보다 짧으므로 중심선만 평활화하면 한쪽 물매가 커진다.
 // 차도 단면 11열을 종방향 23.6cm 이하 간격으로 대조해 얻은 국소 보간 가중치다.
 // 기준 x·z, 반경(m), 서쪽부터 동쪽 순서의 0.1mm 단위 계수다. 실측 표고가 아니다.
 const pitch=2.25,corners=[
  // 3·4·47번 음악관 삼거리
  [121,-154,5.92,[
   [0,0,0,0,177,-680,-2501,0,0,0,0],
   [0,0,-19,598,-1046,1691,2873,-511,23,0,0],
   [0,105,78,-533,830,-900,-214,-590,2519,-977,0],
   [0,0,0,-732,-1517,-334,235,-1287,-171,-1287,73],
   [0,0,30,-415,1971,255,586,-366,18,-1135,80],
   [-304,234,276,1853,1278,649,-431,-1233,-157,-935,0],
   [157,932,1078,2429,924,-681,-543,696,939,23,0],
   [0,45,1292,1525,-586,158,215,-398,-237,0,0],
   [0,-989,2031,999,-358,460,706,33,8,0,0],
   [0,0,375,-1685,823,1190,128,17,-44,0,0],
   [0,0,0,514,-1000,-1635,750,-135,-62,0,0]
  ]],
  // 47·55번 실과관 뒤 합류부
  [140,-122,5.92,[
   [0,0,0,106,-726,62,0,0,0],
   [0,0,-771,1464,92,-334,-643,0,0],
   [0,474,-1420,-1541,-87,1364,346,-200,0],
   [-119,-1055,-204,-444,-1407,-969,177,6,-324],
   [1026,460,1588,669,42,-550,-385,-195,753],
   [-634,-1845,-413,737,563,754,125,-146,-716],
   [0,1709,170,-434,-1799,-797,-509,-263,0],
   [0,0,211,1068,1431,780,404,0,0],
   [0,0,0,56,114,41,0,0,0]
  ]],
  // 45·52번 집현관 앞 비탈
  [57,7,5.92,[
   [0,0,0,0,-1138,1095,0,0,0],
   [0,0,0,495,-190,-101,-905,0,0],
   [0,0,211,-266,-468,-190,979,-1006,0],
   [0,-383,86,-648,-94,402,-417,-736,-41],
   [273,-562,835,676,-254,-193,-497,561,0],
   [-141,427,1114,-790,721,127,-658,6,0],
   [0,789,-750,668,994,350,-26,-8,0],
   [0,0,140,-22,-429,-96,-7,0,0],
   [0,0,0,85,72,54,0,0,0]
  ]],
  // 47·48·51번 석우관 옆 모퉁이
  [-1,-147.75,5.92,[
   [0,0,0,-30,-134,0,45,0,0],
   [0,9,0,176,-421,-325,73,-26,0],
   [-19,34,-99,0,120,-306,65,-12,-33],
   [205,-200,-168,356,-155,729,-64,10,13],
   [255,49,-236,591,372,143,-300,38,-11],
   [0,228,-310,-63,215,-370,-154,13,0],
   [0,0,-55,-559,387,57,6,0,0],
   [0,0,0,629,-17,-66,0,0,0]
  ]]
 ]
 const fair=(x,z,h)=>{
  for(const [a,b,r,grid]of corners){
   const u=x-a,v=z-b
   if(u< -r||v< -r||u>(grid[0].length-1)*pitch+r||v>(grid.length-1)*pitch+r)continue
   for(let j=Math.max(0,Math.ceil((v-r)/pitch));j<grid.length&&j*pitch<v+r;j++){
    for(let i=Math.max(0,Math.ceil((u-r)/pitch));i<grid[j].length&&i*pitch<u+r;i++){
     const w=grid[j][i]
     if(!w)continue
     const d=(u-i*pitch)**2+(v-j*pitch)**2
     if(d>=r*r)continue
     const q=Math.sqrt(d)/r
     h+=w*.0001*(1-q)**4*(1+4*q)
    }
   }
  }
  return h
 }
 const half=D.size/2,stencils=new Map(),coverage=new Set(),locks=new Map()
 for(const [w,p,style]of D.roads){
  if(campusSpec.hidden(style)||!campusSpec.vehicle(w,style))continue
  const h=p.map(([x,z])=>level(x,z))
  for(const i of [0,p.length-1])locks.set(p[i].join(),[...p[i],h[i]])
  for(let i=1;i<p.length;i++){
   const [x,z]=p[i-1],[a,b]=p[i],ds=Math.hypot(a-x,b-z)
   if(ds<.001)continue
   const b0=campusSpec.width(w,style,i,0)*.5,b1=campusSpec.width(w,style,i,1)*.5
   const dx=(a-x)/ds,dz=(b-z)/ds,r=Math.max(b0,b1)+6.81
   const e={x,z,dx,dz,ds,b0,b1,start:i===1,end:i===p.length-1,h:h[i-1],rise:(h[i]-h[i-1])/ds}
   const bottom=Math.min(GN-1,index(Math.max(z,b)+r)),east=Math.min(GN-1,index(Math.max(x,a)+r))
   for(let j=Math.max(0,index(Math.min(z,b)-r));j<=bottom;j++)for(let k=Math.max(0,index(Math.min(x,a)-r));k<=east;k++){
    const u=(k+.5)*cell-half-x,v=(j+.5)*cell-half-z,t=clamp(u*dx+v*dz,0,ds)
    const dist=(u-t*dx)**2+(v-t*dz)**2
    if(dist>(r+.71*cell)**2)continue
    const id=j*GN+k
    if(dist<=(Math.max(b0,b1)+2.1+.71*cell)**2)coverage.add(id)
    if(!stencils.has(id))stencils.set(id,[])
    stencils.get(id).push(e)
   }
  }
 }
 // 차로 중심 표고를 먼저 저장한 뒤 주변 마당에만 별도 단면을 준다.
 const pad=yardGrader(cell,index)
 gradeYards(pad)
 // 성긴 지형만 있던 외곽의 포장도 기존 삼각형의 높이에서 시작한다.
 for(const id of coverage){
  if(localCells.has(id))continue
  const x=id%GN,z=(id-x)/GN,n=4,y=new Float32Array((n+1)**2)
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)y[j*(n+1)+i]=level((x+i/n)*cell-half,(z+j/n)*cell-half)
  localCells.set(id,{x,z,n,y})
 }
 // 양 끝의 기울기를 투영하고, 각 구간이 차지하는 길이 비율로 섞는다.
 // 차도 가장자리까진 지면을 맞추고 바깥의 계단·현관 쪽에서는 기존 지면으로 돌아간다.
 function grade(lines,X,Z,ground){
  let H=0,W=0,A=0
  for(const e of lines){
   const u=X-e.x,v=Z-e.z,s=e.dx*u+e.dz*v,t=clamp(s,0,e.ds),off=e.dx*v-e.dz*u
   const b=lerp(e.b0,e.b1,t/e.ds),d2=(s-t)**2+off*off
   if(d2>=(b+6.8)**2)continue
   const edge=Math.sqrt(d2)-b,fade=1-smooth((edge-.388)/6.412)
   const k=.5/(b+1.89)
   const span=smooth(.5+s*k)-smooth(.5+(s-e.ds)*k)
   const a=span*fade/(1+d2/(b*.85+.577)**2)**1.45
   const o=s<0&&e.start||s>e.ds&&e.end?t:s
   H+=a*(e.h+o*e.rise);W+=a;A=Math.max(A,1-smooth((edge-.415)/1.68))
  }
  return A&&W>1e-10?lerp(ground,fair(X,Z,H/W),A):ground
 }
 // 연속 차로의 양 끝과 합류점은 기존 고도에 고정한다.
 const anchors=new Map(),reach=3.86
 for(const [x,z,h]of locks.values()){
  const lines=stencils.get(index(z)*GN+index(x))
  if(!lines)continue
  const delta=h-grade(lines,x,z,h)
  if(Math.abs(delta)<.001)continue
  for(let j=index(z-reach);j<=index(z+reach);j++)for(let i=index(x-reach);i<=index(x+reach);i++){
   const key=j*GN+i
   if(!anchors.has(key))anchors.set(key,[])
   anchors.get(key).push({x,z,delta})
  }
 }
 for(const id of coverage){
  const {x,z,n,y}=localCells.get(id),lines=stencils.get(id),fixed=anchors.get(id)
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
   const X=(x+i/n)*cell-half,Z=(z+j/n)*cell-half,q=j*(n+1)+i
   let h=grade(lines,X,Z,y[q])
   if(fixed)for(const p of fixed){
    const d=((X-p.x)**2+(Z-p.z)**2)/(reach*reach)
    if(d<1)h+=p.delta*(1-d)**3
   }
   y[q]=h
  }
 }
 // 12번 동 1층 참은 높이 18.868m, 끝은 외벽에서 3.341m다.
 // 주차면을 낮추면서 계단 하부 통로에 턱을 만들지 않도록 4번 중심에 닿기 전까지 분산한다.
 pad(133.1099,-167.7647,1.099323,-2.668,2.118,.395,9.168,[5.395,5.87,.669,1.434],(u,v)=>{
  const toe=18.768-.0078*v
  const lane=17.798+.0078*Math.min(0,u)+.032*Math.max(0,u)+.034*Math.max(0,u-1.74)+.038*Math.max(0,u-5.944)
  const t=clamp((v-2.671)/7.568,0,1)
  return lerp(toe,lane,lerp(t,smooth(t),.42))
 })
 // 72번 윗참 아래의 포장과 65번 종점의 둥근 보간이 디딤판 위로 올라오지 않게 한다.
 // 66번 쪽 첫 단은 차도 끝에 남긴 짧은 보행면에서 시작한다.
 pad(78.536,-53.012,-.3306676,-1.419,1.419,-9.223,-.41,[.861,.918,.47,.237],(u,v,h)=>{
  const t=-v
  const f=t<5.43?8.292+2.057*clamp((t-.391)/3.91,0,1):10.349+1.767*clamp((t-5.43)/3.72,0,1)
  return Math.min(h,f-.111-.091*smooth((t-.53)/.446))
 })
 // 전산교육관 서쪽은 창 아래로 내려가는 계단과 보도 쪽으로 올라가는 세 단의 방향이 다르다.
 pad(158.7374,-164.239,1.1291974,-7.941,3.907,-6.161,-3.937,[.644,.628,.063,.711],(u,v,h)=>{
  const f=17.626-2.646*clamp((u+2.862)/5.372,0,1)
  return Math.min(h,f-.171-.116*smooth((u+3.36)/.698))
 })
 pad(158.7374,-164.239,1.1291974,-7.931,-5.103,-6.973,-5.861,[.508,.374,.235,.272],
  (u,v,h)=>Math.min(h,17.456+.341*clamp(-v-6.198,0,.87)))
 // 음악관 정면 31단 중간에서 한 번만 참을 두고 47번의 차도 경계까지 내린다.
 pad(112.4304,-168.3744,-.471474,-14.184,-6.81,13.969,30.343,[.718,.748,.828,.316],(u,v,h)=>{
  const pitch=(30.256-13.998-1.398)/31,t=v-13.998
  const n=clamp((t-clamp(t-15*pitch,0,1.398))/pitch,0,31)
  return Math.min(h,19.19-4.909*(n/31)-.142*smooth((t-.064)/.414))
 })
 // 홍익관 입구 정원 안에서만 돌계단 바탕을 낮춘다.
 pad(16.3655,-93.3452,-.356961,4.382,8.377,11.573,18.946,[.657,.636,.279,.231],
  (u,v,h)=>Math.min(h,7.083-2.705*clamp((v-11.702)/7.378,0,1)-.162))
 // 25번 숲계단의 굽은 구간. 양쪽 바깥으로 나오던 흙은 계단 폭까지 낮춘다.
 const p=D.roads[25][1],H=[19.107,16.054,14.341,13.904,13.171,12.771]
 for(let i=2;i<7;i++){
  const [x,z]=p[i],[a,b]=p[i+1],r=Math.atan2(a-x,b-z),len=Math.hypot(a-x,b-z)*(i===6?.766:1)
  pad(x,z,r,-.836,.836,-.084,len+.061,[.569,.569,.439,.486],(u,v,h)=>{
   const k=clamp(v/len,0,1)
   return Math.min(h,lerp(H[i-2],H[i-1],k)-.141)
  })
 }
}
// 홍익관 서쪽. 6 K0·CF03K에서 별도로 확인되는 두 흰 난간 사이의 보도와 돌계단.
// 좌표는 48번의 내리막을 v, 홍익관 안쪽을 u로 잡는다.
const westHall=(()=>{
 const r=-.352,c=Math.cos(r),s=Math.sin(r),mid=15.427,half=1.763,toe=4.867,run=2.537
 const front=v=>5.425+.083*clamp(v-17.4,0,3.907)+.047*clamp(v-21.307,0,4.459)+.141*clamp(v-25.766,0,3.347)
 function grade(x,z,y){
  const u=(x+4.373)*c-(z+110.869)*s,v=(x+4.373)*s+(z+110.869)*c
  if(u<2.621||u>9.568||v< -5.42||v>30.352)return y
  // 48번 서쪽 보도와 같은 종단. 계단 초입에서만 횡단 방향으로 평평하게 편다.
  const a=v<5.79?6.018-.04779*(v-5.79):v<13.05?6.018-.06267*(v-5.79)
   :v<23.38?5.563-.060696*(v-13.05):v<26.59?4.936-.11963*(v-23.38):4.552-.091*(v-26.59)
  const d=Math.abs(v-mid),low=lerp(a,5.419,smooth((u-3.26)/1.427)*smooth((4.416-d)/2.436))
  const tread=lerp(low,7.086,clamp((u-toe-.135)/(run-.171),0,1))
  // 38면 계단의 남쪽을 돌아 나온 뒤부터 옹벽 뒤만 올린다.
  // 지면 삼각형의 대각선이 담장 앞 보도까지 번지지 않게 급한 단차는 돌벽 두께 안부터 만든다.
  let yard=lerp(low,7.095,smooth((u-5.548)/.281)*smooth((v-5.224)/.408))
  if(v>17.083){
   const edge=front(v),bank=6.105-.50*smooth((v-20.936)/.746)-.689*smooth((v-25.388)/.752)
   const inner=7.063-.152*clamp(v-17.6,0,3.421)-.499*smooth((v-20.922)/.758)
    -.084*clamp(v-21.703,0,3.635)-.844*smooth((v-25.383)/.765)-.108*clamp(v-26.068,0,3.157)
   const soil=lerp(bank,inner,smooth((u-edge-.232)/2.271))
   yard=lerp(low,soil,smooth((u-edge-.101)/.317))
  }
  const h=lerp(yard,tread,1-smooth((d-half-.159)/.273))
  const weight=smooth((u-2.621)/.761)*smooth((9.568-u)/1.388)*smooth((v+5.42)/1.851)*smooth((30.352-v)/1.628)
  return lerp(y,h,weight)
 }
 return {r,mid,half,toe,run,grade,front}
})()
const originalGround=shapeGround
shapeGround=()=>{
 originalGround()
 if(!localCells)return
 const cell=D.size/GN,bins=new Map(),rows=[]
 const index=x=>Math.floor((x+D.size/2)/cell)
 for(const row of measured.terrain){
  if(!row.id.startsWith('접도-'))continue
  const id=rows.length
  rows.push(row)
  for(let i=1;i<row.points.length;i++){
   const [x,z,h]=row.points[i-1],[a,b,k]=row.points[i]
   const dx=a-x,dz=b-z,ds=dx*dx+dz*dz
   const entry={id,x,z,h,dx,dz,dh:k-h,ds},r=row.radius
   for(let v=index(Math.min(z,b)-r);v<=index(Math.max(z,b)+r);v++)for(let u=index(Math.min(x,a)-r);u<=index(Math.max(x,a)+r);u++){
    const key=v*GN+u
    if(!bins.has(key))bins.set(key,[])
    bins.get(key).push(entry)
   }
  }
 }
 const d2=new Float64Array(rows.length),elev=new Float64Array(rows.length)
 const slice=[]
 for(const [key,lines]of bins){
  const tile=localCells.get(key)
  if(!tile)continue
  const {x,z,n,y}=tile
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
   const X=(x+i/n)*cell-D.size/2,Z=(z+j/n)*cell-D.size/2
   slice.length=0
   for(const e of lines){
    const u=X-e.x,v=Z-e.z,t=clamp((u*e.dx+v*e.dz)/e.ds,0,1)
    const dx=u-t*e.dx,dz=v-t*e.dz,d=dx*dx+dz*dz,id=e.id
    if(d>=rows[id].radius**2||d2[id]&&d>=d2[id])continue
    if(!d2[id])slice.push(id)
    d2[id]=d||1e-17;elev[id]=e.h+t*e.dh
   }
   const l=j*(n+1)+i
   let sum=0,w=0,mix=0
   for(const id of slice){
    const d=Math.sqrt(d2[id]),{flat:width,radius}=rows[id]
    d2[id]=0
    const t=1-smooth((d-width)/(radius-width))
    const a=t*t/(.18+d*d)
    sum+=a*elev[id];w+=a;mix=Math.max(mix,t)
   }
   if(w)y[l]=lerp(y[l],sum/w,mix)
   if(X> -13&&X<7&&Z> -116&&Z< -78)y[l]=westHall.grade(X,Z,y[l])
   // 16 항공과 N3의 아래 17단 및 위 11단. 회색 참의 바탕이 붉은 디딤판 위로 새지 않게 한다.
   if(X>158&&X<189&&Z> -193&&Z< -169){
    const u=-.906834661*(X-194.2)-.421486533*(Z+179.6)
    const v=-.421486533*(X-194.2)+.906834661*(Z+179.6)
    if(u>19.33&&u<26.77&&v>6.83&&v<15.09){
     const w=smooth((3.718-Math.abs(u-23.05))/1.841)*smooth((v-6.83)/1.37)*smooth((15.09-v)/1.056)
     const y0=lerp(19.983,17.256,clamp((v-8.53)/5.27,0,1))
     y[l]=lerp(y[l],y0,w)
    }
    // 미술25 8쪽 X3 옆 DN. 윗단은 건물과 나란히 내려가고 아래 17단은 건물에 직각이다.
    if(u>6.71&&u<20.09&&v>-.793&&v<7.825){
     const w=smooth((u-6.71)/1.365)*smooth((20.09-u)/2.316)*smooth((v+.793)/1.674)*smooth((7.825-v)/1.514)
     const under=lerp(21.757,19.973,clamp((u-10.587)/3.327,0,1))
     const h=lerp(under,19.973,smooth((v-4.386)/1.143))
     y[l]=lerp(y[l],h,w)
    }
   }
   // 굽은 계단의 양 가장자리도 디딤판 단면과 같은 높이로 맞춘다.
   if(X>184&&X<201&&Z> -179&&Z< -157){
    const u=-.906834661*(X-194.2)-.421486533*(Z+179.6)
    const v=-.421486533*(X-194.2)+.906834661*(Z+179.6)
    const a=artStoneSteps,t=clamp((v-a.v)/a.run,0,1)
    const w=smooth((2.014-Math.abs(u-a.edge(t)))/.918)*smooth((v-6.648)/1.048)*smooth((15.923-v)/1.31)
    if(w)y[l]=lerp(y[l],lerp(a.top-.185,a.low-.174,t),w)
   }
   // 미술관 동쪽의 보도 폭과 12개 단을 기준으로 두 가로 경사 사이를 접속한다.
   // 화단의 전단은 보도와 같은 높이, 뒤쪽 흑색 난간은 위 마당을 따라간다.
   if(X>214&&X<245&&Z> -184&&Z< -138){
    const u=-.906834661*(X-194.2)-.421486533*(Z+179.6)
    const v=-.421486533*(X-194.2)+.906834661*(Z+179.6)
    const w=smooth((v+15.8)/4.3)*smooth((19.6-v)/5.3)
    if(u< -34.297&&u> -44.844&&w>0){
     const turns=[[-15,-45.092,21.147],[-9.62,-45.101,20.851],[-.18,-44.86,20.31],[5.36,-44.631,19.933],[11.06,-44.631,19.444],[18.43,-45.73,18.972],[21,-46.17,18.8]]
     let n=1
     while(n<6&&turns[n][0]<v)n++
     const a=turns[n-1],b=turns[n],t=(v-a[0])/(b[0]-a[0])
     const stair=1-smooth((Math.abs(v-5.43)-1.59)/1.916)
     const toe=lerp(lerp(a[1],b[1],t)+4.263,-39.704,stair)
     const floor=lerp(lerp(a[2],b[2],t),19.943,stair)
     const approach=lerp(clamp(21.606-.022*v,21.332,21.747),21.48,stair)
     const k=clamp((u-toe)/(-35.171-toe),0,1)
     const target=lerp(floor,approach,k+.069*(smooth(k)-k))
     y[l]=lerp(y[l],target,w*smooth((u-toe+1.941)/1.366)*smooth((-34.297-u)/.867))
    }
   }
   if(X>146&&X<181&&Z> -32&&Z<35){
    const {top,rise,depth,edge,begin}=libraryStair
    const count=clamp((Z-begin(0))/(begin(1)-begin(0)),0,19)
    const u=(edge(Z)-X)/depth
    const f=smooth((count+6-u)/4)*smooth((u+13)/6)*smooth((Z+32)/4)*smooth((35-Z)/3)
    if(f){
     const tread=top-rise*clamp(u-.42,0,count)
     const h=tread-lerp(.241,.112,smooth((u-count+1)*.8))
     y[l]=lerp(y[l],h,f)
    }
   }
  }
 }
 // 테니스23 4·5·7쪽의 중앙 배수 물매 0.83%를 양 끝으로 보낸다.
 // 코트의 절대고는 주차면·차양 아래와 25번 계단 상단의 기존 종단에서 추정했다.
 // 바닥 판만 따로 기울이지 않고 기존 지형의 성긴 격자와 국소 정점을 동시에 맞춘다.
 function tennisGrade(cx,cz,r,span,south){
  const c=Math.cos(r),s=Math.sin(r),half=D.size/2
  const [xmin,xmax,zmin,zmax]=span
  function shape(x,z,y){
   const u=(x-cx)*c-(z-cz)*s,v=(x-cx)*s+(z-cz)*c
   if(south){
    if(u< -23||u>21||v< -29||v>25)return y
    const edge=Math.max(-17.534+.0091*(1-v)-u,u-16.192-.0061*v)
    const west=smooth((-13.8-u)/4.2)
    const w=smooth((v+28.4)/8.3)*smooth((24.73-v)/3.87)*smooth((4.2-edge)/3.363)
    const yard=3.809-.0083*Math.abs(v-1.45)
    // 서남문 앞은 기존 59번 종단과 짧은 경사로 연결하고, 회차로 가운데까지 평탄면이 번지지 않게 한다.
    const shoulder=1-west*smooth((v-5.84)/5.76)*smooth((edge-.438)/2.581)
    return lerp(y,yard,w*shoulder)
   }
   if(u< -47||u>73||v< -25||v>28)return y
   const side=Math.max(-40.917-u-.003*v,u-40.562+.0049*v)
   const d=Math.max(side,v-18.166-.007*u,-18.307+.0069*u-v)
   const h=19.302-.0083*Math.abs(v-.2-.006*u)
   const court=lerp(y,h,smooth((5.738-d)/4.796))
   // 주차장 남쪽 흰 사선 아래까지 같은 턱을 연장한다. 25번 숲계단은 첫 디딤판부터 기존 높이를 보존한다.
   if(u<=40.36||u>=72.72||v<=-3.3||v>=25.338)return court
   const parking=19.047-.0037*(u-47.3)-.0021*(v-4.05)
   const atStair=u-44.992-Math.max(0,v-21.147)*.846
   const stair=1-smooth((v-17.94)/3.089)*(1-smooth((atStair-.941)/.481))
   const weight=smooth((u-40.36)/1.923)*smooth((72.72-u)/2.453)*smooth((v+3.289)/5.123)
   const shoulder=smooth((25.3-v-.066*(u-46.27))/3.347)
   return lerp(court,parking,weight*stair*shoulder*smooth((v-7.599)/5.744)+
    weight*smooth((49.411-u)/2.619)*(1-smooth((v-7.599)/5.744)))
  }
  for(let v=index(zmin);v<=index(zmax)+1;v++)for(let u=index(xmin);u<=index(xmax)+1;u++){
   const x=u*cell-half,z=v*cell-half,i=v*(GN+1)+u
   heights[i]=shape(x,z,heights[i])
   const id=v*GN+u,tile=localCells.get(id)
   if(!tile)continue
   const {y,n}=tile
   for(let j=0;j<=n;j++)for(let k=0;k<=n;k++){
    const i=j*(n+1)+k
    y[i]=shape(x+cell*k/n,z+cell*j/n,y[i])
   }
   if(!bins.has(id))bins.set(id,[])
  }
 }
 tennisGrade(21.6,97,-.5055,[-14,57,59,131],true)
 tennisGrade(18.025,-201,-.3131,[-37,98,-241,-150],false)
 // 한 구획에 서로 다른 해상도의 격자가 있어도 공유 정점의 높이는 같다.
 for(const [id,{x,z,n,y}]of localCells){
  const x0=x*cell-D.size/2,z0=z*cell-D.size/2
  if(x0>117||x0+cell<4||z0> -26||z0+cell< -154)continue
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
   const l=j*(n+1)+i
   y[l]=orchard.ground(x0+i*cell/n,z0+j*cell/n,y[l])
  }
  if(!bins.has(id))bins.set(id,[])
 }
 // 29번 물가의 국소 격자. 수평 물과 경사진 둑 사이의 돌 아래까지 지반이 이어진다.
 const basin=D.areas.find(a=>a[0]==='water')
 if(basin&&Number.isFinite(basin.level)){
  const [,bank]=basin
  for(const [id,{x,z,n,y}]of localCells){
   const x0=x*cell-D.size/2,z0=z*cell-D.size/2
   if(x0>193||x0+cell<171||z0> -61||z0+cell< -89)continue
   for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
    const X=x0+(i/n)*cell,Z=z0+(j/n)*cell,l=j*(n+1)+i
    const d=edgeDistance(bank,X,Z)
    if(inside(bank,X,Z))y[l]=basin.level-.043-.362*Math.min(d,1.89)
    else if(d<1.961)y[l]=lerp(basin.level-.043+Math.min(d,.858)*.459,y[l],smooth((d-.542)/1.419))
   }
   if(!bins.has(id))bins.set(id,[])
  }
 }
 // 갓돌 뒤에서만 지면을 올린다. 57번 차도와 연못 사이에 보행 바닥을 한 겹 더 만들지 않는다.
 for(let j=index(-110);j<=index(-86)+1;j++)for(let i=index(191);i<=index(222)+1;i++){
  const X=i*cell-D.size/2,Z=j*cell-D.size/2,grid=j*(GN+1)+i
  heights[grid]=pondBank.grade(X,Z,heights[grid])
  const id=j*GN+i,t=localCells.get(id)
  if(!t)continue
  for(let a=0;a<=t.n;a++)for(let b=0;b<=t.n;b++){
   const k=a*(t.n+1)+b
   t.y[k]=pondBank.grade(X+b*cell/t.n,Z+a*cell/t.n,t.y[k])
  }
  if(!bins.has(id))bins.set(id,[])
 }
 roadGrade(cell,index)
 // 교차하는 서로 다른 보정 구역에서 같은 꼭짓점을 달리 계산할 수 있다.
 // 실제 보행 위치에서 읽는 높이를 공통 모서리에 복사한 후에만 세분한 변을 보간한다.
 for(const {x,z,n,y}of localCells.values()){
  for(let i=0;i<=n;i+=n)for(let j=0;j<=n;j+=n){
   const a=x+i/n,b=z+j/n,k=b*(GN+1)+a
   const v=level(a*cell-D.size/2,b*cell-D.size/2)
   heights[k]=y[j*(n+1)+i]=v
  }
 }
 for(const [id,t]of localCells){
  for(const d of [1,GN]){
   const s=localCells.get(id+d)
   if(!s)continue
   const n=Math.min(t.n,s.n)
   for(let k=1;k<n;k++){
    const f=k/n,a=d===1?t.n+f*t.n*(t.n+1):(t.n+1)*t.n+f*t.n
    const b=d===1?f*s.n*(s.n+1):f*s.n
    t.y[a]=s.y[b]=level((s.x+(d===1?0:f))*cell-D.size/2,(s.z+(d===1?f:0))*cell-D.size/2)
   }
  }
 }
 // 서로 다른 간격으로 잘라 낸 두 지형이 만나는 가장자리에서 중간 정점이 갈라지지 않게 한다.
 for(const [id,{x,z,n,y}]of localCells){
  for(const [k,start,step]of [[id-1,0,n+1],[id+1,n,n+1],[id-GN,0,1],[id+GN,n*(n+1),1]]){
   const gap=n/(localCells.get(k)?.n||1)
   if(gap<=1)continue
   for(let i=1;i<n;i++)if(i%gap){
    const a=start+(i-i%gap)*step
    y[start+i*step]=lerp(y[a],y[a+gap*step],(i%gap)/gap)
   }
  }
 }
}

// 굽은 줄기와 비대칭 수관. 전정한 조경 소나무의 자세와 수는 추정.
function pine(x,z,h,phase=0){
 const base=level(x,z),pt=(dx,dz,y)=>[x+dx*h,base+y*h,z+dz*h]
 const a=pt(0,0,-.04),b=pt(.058,.01,.44),c=pt(-.025,.013,.72),d=pt(.04,0,.92)
 for(const [u,v,w] of [[a,b,.046],[b,c,.038],[c,d,.028]])beam(u,v,h*w,0x63493a)
 for(let i=0;i<8;i++){
  const t=phase+i*2.4,r=i===7?.04:.29-.014*i,u=Math.cos(t)*r,v=Math.sin(t)*r,y=.57+.055*i
  const end=pt(u,v,y)
  beam(i<3?b:i<7?c:d,pt(u*.72,v*.72,y-.08),.018*h,0x554234)
  beam(pt(u*.72,v*.72,y-.08),end,.013*h,0x554234)
  for(let j=0;j<4;j++){
   const [X,Y,Z]=pt(u+.077*Math.cos(j*2),v+.08*Math.sin(j*2),y+.033*j)
   part(X,Y,Z,(.16-j*.014)*h,.061*h,.135*h,[0x314e32,0x395b32,0x466737,0x526f38][j],t,ball)
  }
 }
}
// 석사동 대운동장. 길이 방향으로 u가 증가하고 v가 음수인 쪽에 본부석이 있다.
function athletics(group){
 const [a,b,c]=D.areas[3][1],mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2
 const r=-Math.atan2(b[1]-a[1],b[0]-a[0]),co=Math.cos(r),si=Math.sin(r)
 const at=(u,v)=>[mx+co*u+si*v,mz-si*u+co*v]
 const pt=(u,v,h=0)=>{
  const [x,z]=at(u,v)
  return [x,level(x,z)+.09+h,z]
 }
 const rect=(l,t,w,h)=>[at(l,t),at(l+w,t),at(l+w,t+h),at(l,t+h)]
 const tau=Math.PI*2,half=Math.PI/2
 const left=-46.102,right=45.448,turn=34.975,lane=1.22,edge=40.18,green=turn-.46
 const near=-65.395,far=69.251,run=-42.59,pit=-54.737
 // 1~3면과 바깥으로부터 물러난 네 번째 피클볼 코트. 2024-11 현장에는 이동식 지주가 세워져 있지 않다.
 const pickle=[[-63.447,-7.563],[-63.365,.525],[-63.285,8.711],[-60.486,18.33]]
 const basket=[51.645,-21.93,70.285,21.93],postU=60.965
 const redStart=-75.18,redEnd=-51.263
 // 체육시설의 모든 밑면은 같은 높이 기준으로 자른다. 트랙과 잔디가 코트 밑에 겹쳐 남지 않는다.
 const colorCache=new Map()
 function buffer(mapUV=null){
  const p=[],colors=[],uv=[],ix=[]
  function put(u,v,tint,lift=0){
   if(!colorCache.has(tint))colorCache.set(tint,new T.Color(tint))
   const t=colorCache.get(tint)
   p.push(...pt(u,v,lift));colors.push(t.r,t.g,t.b)
   if(mapUV)uv.push(...mapUV(u,v))
   else uv.push(u*.5,-v*.5)
  }
  function quad(l,t,m,b,color,h=0){
   const i=p.length/3
   for(const q of [l,t,m,b])put(q[0],q[1],color,h)
   ix.push(i,i+1,i+2,i,i+2,i+3)
  }
  function finish(name,map,offset){
   if(!p.length)return
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   if(map)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   g.setIndex(ix);g.computeVertexNormals()
   const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,map,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:offset,polygonOffsetUnits:offset})
   const m=new T.Mesh(g,material);m.name=name;m.receiveShadow=true;group.add(m)
  }
  return {put,quad,finish,ix}
 }
 // 같은 2m 조각을 반복하되 표면의 잔디·경질 타일·육상 주로마다 결의 간격과 방향이 다르다.
 function grain(kind){
  const g=surface(512)
  let code=4287
  const rng=()=>((code=Math.imul(1664525,code)+1013904223>>>0)/4294967296)
  g.fillStyle='#fbfbfa';g.fillRect(0,0,512,512)
  if(kind===0){
   for(let i=0;i<21300;i++){
    g.fillStyle=i%3?'#c9cfbc':'#98aa90'
    const u=rng()*512,v=rng()*512
    g.fillRect(u,v,1+rng()*1.75,2.11+rng()*4.52)
    g.fillStyle='#ffffff';g.fillRect(u+.82,v,1,2)
   }
  }else if(kind===1){
   for(let j=0;j<128;j++)for(let i=0;i<128;i++){
    const u=i*4,v=j*4+(i%2)*2
    g.fillStyle=rng()<.65?'#c6bbb7':'#b8aaa5';g.fillRect(u,v,2,2)
    g.fillStyle='#ffffff';g.fillRect(u,v+2,3,1)
   }
  }else{
   g.fillStyle='#91979a'
   for(let i=0;i<8;i++){
    g.fillRect(i*64,0,1.2,512);g.fillRect(0,i*64,512,1.2)
   }
   g.fillStyle='#c0c3c1'
   for(let i=0;i<128;i++)for(let j=0;j<128;j++)g.fillRect(i*4+1,j*4+1,2,2)
  }
  return texture(g)
 }
 // 2024년 운동장 내역 15~19. 안쪽 460mm 배수판의 이음은 원호 길이를 따라 유지한다.
 // 관람대 쪽 긴 직선 바깥의 추가 배수판은 모래함 옆을 피해 돌아간다. 접속부와 집수정 위치는 추정.
 const radius=turn-.23
 function channelUV(u,v){
  if(v<run+.001)return [u-near,(v-(v< -43.5?-44.135:run))/.46+1]
  const x=clamp(u,left,right),d=Math.hypot(u-x,v)
  return [x-left+radius*Math.atan2(u-x,Math.abs(v)),(d-green)/.46]
 }
 const channel=buffer(channelUV)
 function channels(){
  const g=surface(256,128)
  g.fillStyle='#989791';g.fillRect(0,0,256,128)
  g.fillStyle='#cecec7';g.fillRect(2,3,251,122)
  g.fillStyle='#f0eee4';g.fillRect(3,5,249,3);g.fillRect(3,118,249,3)
  for(let j=0;j<10;j++)for(let i=0;i<2;i++){
   const a=j*23+19,b=i*49+19
   g.fillStyle='#868885';g.fillRect(a,b,6,38)
   g.fillStyle='#585d5a';g.fillRect(a,b,4,35)
   g.fillStyle='#dcdbd3';g.fillRect(a+5,b+1,2,36)
  }
  for(const u of [9,247]){
   g.fillStyle='#7d807a';g.beginPath();g.arc(u,64,3,0,tau);g.fill()
  }
  return texture(g)
 }
 const turf=buffer(),track=buffer(),tiles=buffer(),linework=buffer()
 const grass=0x276239,rubber=0xb56559,clay=0xb65849
 const reach=(u,R)=>Math.sqrt(Math.max(0,R*R-Math.max(left-u,0,u-right)**2))
 const colour=(u,v)=>{
  const [x,z,X,Z]=basket
  if(u>=x&&u<X&&v>=z&&v<Z){
   if(Math.abs(u-postU)>7.5||Math.abs(v)>14)return [tiles,0x455478]
   const key=Math.abs(u-postU)<2.45&&Math.abs(v)>8.2
   return [tiles,key?0xb35742:0x7d9cb3]
  }
  if(u>redStart&&u<redEnd&&(v>-12.06&&v<13.41||u> -70.186&&v>=13.41&&v<23.762)){
   const court=pickle.some(([x,z])=>Math.abs(x-u)<6.705&&Math.abs(z-v)<3.05)
   return [tiles,court?0x439079:clay]
  }
  if(Math.abs(u)<47.5&&Math.abs(v)<32.45)return [turf,Math.floor((u+47.5)*24/95)%2?0x51803f:0x377341]
  return [turf,grass]
 }
 const cuts=new Set([left,right,near,far,pit,redStart,redEnd,-70.186,...basket.filter((_,i)=>!(i%2))])
 for(const u of [2.45,7.5])for(const side of [-1,1])cuts.add(postU+u*side)
 for(let j=0;j<=24;j++)cuts.add(-47.5+j*95/24)
 for(const [x] of pickle){cuts.add(x-6.705);cuts.add(x+6.705)}
 for(const R of [green,turn,edge])for(let i=0;i<=52;i++){
  const offset=R*Math.sin(i*half/52)
  cuts.add(left-offset);cuts.add(right+offset)
 }
 const longitudinal=[-32.45,32.45,-12.06,13.41,23.762,-21.93,21.93,-14,14,-8.2,8.2]
 for(const [,z]of pickle)longitudinal.push(z-3.05,z+3.05)
 longitudinal.sort((a,b)=>a-b)
 const sections=[...cuts].sort((a,b)=>a-b)
 // 19번 보도가 만나는 동쪽 원호의 실제 주로 꼭짓점을 그대로 차도·인도 구획에서 뺀다.
 const endArc=sections.filter(x=>x>right+36&&x<right+39.87).map(x=>at(x,-reach(x,edge)))
 cnueCutouts.push([at(right,0),...endArc])
 function band(bin,x,X,z,Z,t,T,tint){
  const n=Math.max(1,Math.ceil(Math.max(t-z,T-Z)/4))
  if(t-z+T-Z<1e-6)return
  const k=bin.ix
  // 변이 점이 되는 반원 시작·끝에는 삼각형 한 장만 남긴다.
  let a=z,b=Z
  for(let j=1;j<=n;j++){
   const c=lerp(z,t,j/n),d=lerp(Z,T,j/n)
   bin.quad([x,a],[x,c],[X,d],[X,b],tint)
   if(c-a<1e-7)k.splice(k.length-6,3)
   if(d-b<1e-7)k.length-=3
   a=c;b=d
  }
 }
 for(let j=1;j<sections.length;j++){
  const u=sections[j-1],U=sections[j],mid=(u+U)/2
  if(U-u<1e-7)continue
  const a=reach(u,green),b=reach(U,green),d=reach(u,turn),e=reach(U,turn),f=reach(u,edge),g=reach(U,edge)
  let z=-a,Z=-b
  for(const h of [...longitudinal,100]){
   const t=clamp(h,-a,a),T=clamp(h,-b,b)
   if(t-z+T-Z<1e-6)continue
   const [bin,color]=colour(mid,(z+t+Z+T)/4)
   band(bin,u,U,z,Z,t,T,color);z=t;Z=T
  }
  for(const sign of [-1,1]){
   const upper=sign<0,wide=upper&&mid>near&&mid<far
   band(channel,u,U,upper?-d:a,upper?-e:b,upper?-a:d,upper?-b:e,0xffffff)
   const sand=wide&&mid<pit
   const top=sand?-39.58:run
   band(track,u,U,upper?(wide?top:-f):d,upper?(wide?top:-g):e,upper?-d:f,upper?-e:g,rubber)
   if(sand)band(track,u,U,-44.135,-44.135,top,top,0xd3b784)
   if(upper&&wide){
    const outside=sand?-44.135:run
    band(channel,u,U,outside-.46,outside-.46,outside,outside,0xfaf9f5)
   }
   // 교문과 반대편 긴 직선 옆은 흰 콘크리트 경계 밖으로 밝은 마사토가 드러난다.
   if(!upper&&u>=left&&U<=right){
    const extent=x=>edge+1.476+.275*Math.sin(x*.41)+.129*Math.sin(x*.83)
    band(track,u,U,edge,edge,edge+.152,edge+.152,0xcac2b2)
    band(track,u,U,edge+.152,edge+.152,extent(u),extent(U),0xc4b394)
   }
  }
 }
 turf.finish('대운동장 인조잔디와 골라인 안 24열',grain(0),-2)
 track.finish('곡선 주로와 직선 주로·모래착지',grain(1),-2)
 channel.finish('육상 주로 안쪽 배수와 직선부 배수판',channels(),-2)
 // 460×1000 집수정 2+4곳. 줄눈과 격자판만 별도 표시하고 보행 높이는 배수로와 같다.
 for(const d of [-1,1])for(const [x,v,t]of [[(left+right)/2,d*radius,0],[left-radius*.694,d*radius*.72,d*.767],[right+radius*.694,d*radius*.72,-d*.767]]){
  const plane=(u,w)=>[x+u*Math.cos(t)-w*Math.sin(t),v+u*Math.sin(t)+w*Math.cos(t)]
  const plate=(u,w,b,h,c,height)=>linework.quad(plane(u,w),plane(u,w+h),plane(u+b,w+h),plane(u+b,w),c,height)
  plate(-.5,-.23,1,.46,0x7b807b,.006)
  plate(-.463,-.197,.926,.394,0x454b49,.009)
  for(let i=-9;i<=9;i++)plate(.048*i-.007,-.191,.014,.382,0xb4b6b1,.011)
  for(const s of [-1,1])plate(-.461,s*.068-.008,.922,.017,0x878e8c,.013)
 }
 tiles.finish('농구장·피클볼장 맞물림 포장',grain(2),-2)
 const white=0xf8f5ed
 // 운동장 선은 바닥의 정점 높이만 따라가는 얇은 도색이다. 판정용 계단이나 벽을 만들지 않는다.
 function path(points,w=.086,c=white,closed=false){
  const n=points.length
  for(let i=1;i<(closed?n+1:n);i++){
   const [a,b]=points[i-1],[x,z]=points[i%n],dx=x-a,dz=z-b,L=Math.hypot(dx,dz)
   if(L<.00001)continue
   const du=-dz*w/(L*2),dv=dx*w/(L*2),k=Math.max(1,Math.ceil(L/3))
   for(let j=0;j<k;j++){
    const u=lerp(a,x,j/k),v=lerp(b,z,j/k),U=lerp(a,x,(j+1)/k),V=lerp(b,z,(j+1)/k)
    linework.quad([u-du,v-dv],[u+du,v+dv],[U+du,V+dv],[U-du,V-dv],c,.004)
   }
  }
 }
 const stripe=(x,y,a,b,w,color)=>path([[x,y],[a,b]],w,color)
 const box=(u,v,w,h,t,color)=>path([[u-w,v-h],[u+w,v-h],[u+w,v+h],[u-w,v+h]],t,color,true)
 function arc(x,z,rad,a=0,b=tau,w=.085,c=white){
  const n=Math.max(10,Math.ceil((b-a)*Math.sqrt(rad)*8.7))
  path(Array.from({length:n+1},(_,i)=>{
   const t=lerp(a,b,i/n)
   return [x+Math.cos(t)*rad,z+Math.sin(t)*rad]
  }),w,c)
 }
 // 글자가 뒤집히지 않도록 바닥 축과 글자 윗쪽의 방향을 분리한다.
 function lettering(s,u,v,width,height,spin=0){
  const w=Math.min(1536,Math.round(160*width/height)),g=surface(w,160)
  g.clearRect(0,0,w,160);g.fillStyle='#fffcf2';g.textAlign='center';g.textBaseline='middle'
  g.font='900 151px "Apple SD Gothic Neo",Arial,sans-serif'
  g.lineWidth=s.length>1?3:1.2;g.strokeStyle=g.fillStyle;g.strokeText(s,w/2,84,w-4);g.fillText(s,w/2,84,w-4)
  const p=new T.BufferGeometry(),vertices=[],uv=[]
  for(let i=0,n=Math.ceil(width/2);i<n;i++){
   const point=(k,j)=>{
    const a=(k/n-.5)*width,b=(j-.5)*height
    vertices.push(...pt(u+a*Math.cos(spin)-b*Math.sin(spin),v+a*Math.sin(spin)+b*Math.cos(spin),.009))
    uv.push(k/n,1-j)
   }
   point(i,0);point(i,1);point(i+1,1);point(i+1,1);point(i+1,0);point(i,0)
  }
  p.setAttribute('position',new T.Float32BufferAttribute(vertices,3));p.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  p.computeVertexNormals()
  const m=new T.Mesh(p,new T.MeshStandardMaterial({map:texture(g),transparent:true,depthWrite:false,roughness:.9,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5}))
  m.receiveShadow=true;group.add(m)
 }
 // 58.0 #7·10, 59.0 #2, 항공. 반원 양쪽은 네 칸, 본부석 앞은 두 칸 더 연장한다.
 for(let i=0;i<=4;i++){
  const R=turn+i*lane
  arc(right,0,R,-half,half,.066)
  arc(left,0,R,half,3*half,.066)
  stripe(left,R,right,R,.066)
 }
 for(let i=0;i<=6;i++){
  const v=-turn-i*lane
  stripe(i<4?near:pit,v,far,v,.068)
 }
 const finish=64.02
 stripe(finish,-turn,finish,-turn-6*lane,.109)
 stripe(-49.11,-turn,-49.11,-turn-6*lane,.086)
 for(let i=0;i<6;i++){
  const v=-turn-lane*i
  lettering(String(i+1),finish-.886,v-lane/2,.873,1.385,-half)
  if(i>=4)continue
  const start=(i*lane*2*Math.PI)/(turn+(i+.5)*lane)
  const edge=d=>[right+Math.sin(start)*d,-Math.cos(start)*d]
  path([edge(-v),edge(-v+lane)],.072)
  stripe(right-1.46-2.12*i,-v,right-1.46-2.12*i,-v+lane,.065)
 }
 // 멀리뛰기 모래함과 1.22×0.30m 발구름판. 모래함 방향과 도약선 위치는 정사영상으로 추정.
 box((near+pit)/2,-41.8575,(pit-near)/2,2.2775,.127,0xb09f85)
 stripe(pit,-39.58,near,-39.58,.122,0xebe1d2)
 stripe(pit+1.434,-41.332,pit+1.434,-42.552,.3)
 stripe(pit+1.264,-41.332,pit+1.264,-42.552,.053,0x813d33)
 // 인조잔디 폭과 주로의 안쪽 폭 차이는 배수로와 어깨가 차지한다.
 const sx=47.5,sz=32.45,pk=20.15,bx=9.16
 box(0,0,sx,sz,.128)
 stripe(0,-sz,0,sz,.126)
 arc(0,0,9.15,0,tau,.123);stripe(-.093,0,.093,0,.194)
 for(const h of [-1,1]){
  const x=h*sx
  for(const [width,length] of [[pk,16.5],[bx,5.5]]){
   path([[x,-width],[x-h*length,-width],[x-h*length,width],[x,width]],.114)
  }
  const angle=Math.acos(5.5/9.15),base=h>0?Math.PI:0
  arc(x-11*h,0,9.15,base-angle,base+angle,.116)
  stripe(x-11*h-.092,0,x-11*h+.092,0,.192)
  for(const z of [-1,1]){
   const ang=h>0?(z>0?Math.PI:half):(z>0?3*half:0)
   arc(x,sz*z,1.014,ang,ang+half,.117)
   stripe(x,10.2*z,x+.32*h,10.2*z,.091)
   stripe(37.35*h,sz*z,37.35*h,(sz+.34)*z,.089)
  }
 }
 // 2024년 준공 직후 실사에 맞춰 녹색 코트 네 면에는 선만 그린다.
 for(const [x,y]of pickle){
  box(x,y,6.705,3.05,.069)
  for(const h of [-1,1]){
   stripe(x+h*2.134,y-3.05,x+h*2.134,y+3.05,.063)
   stripe(x+h*6.705,y,x+h*2.134,y,.063)
  }
  stripe(x,y-3.05,x,y+3.05,.052)
 }
 lettering('춘천교육대학교',-61.51,-18.31,14.94,2.631)
 // 21.6 #23·25. 바깥의 진청색 여유면 위에 반대편으로 읽히는 교명 약자가 한 줄씩 있다.
 const X=postU
 box(X,0,(basket[2]-basket[0])/2,21.93,.072)
 box(X,0,7.5,14,.074)
 stripe(X-7.5,0,X+7.5,0,.075)
 arc(X,0,1.8,0,tau,.074)
 for(const h of [-1,1]){
  const v=14*h,p=8.2*h
  path([[X-2.45,v],[X-2.45,p],[X+2.45,p],[X+2.45,v]],.072)
  arc(X,p,1.8,0,tau,.071)
  const theta=h>0?Math.PI:0
  arc(X,v-h*1.575,6.75,theta,theta+Math.PI,.072)
  for(const dx of [-6.75,6.75])stripe(X+dx,v,X+dx,v-h*1.575,.071)
  arc(X,v-h*1.575,1.25,theta,theta+Math.PI,.061)
  stripe(X-2.172,19.885*h,X+2.172,19.885*h,.062)
  lettering('CNUE',X+8.071*h,h*18.449,4.12,1.173,-half*h)
 }
 linework.finish('운동장 백선·경기선·멀리뛰기 도약판',null,-4)
 // 운동24 53~60행, 58.0·59.0 현장. 망은 좌우 40m씩이고 뒤쪽 지지대가 코트로 조금 물러난다.
 const upright=(u,v,h,w,d,l,color,shape=cube)=>{
  const [x,y,z]=pt(u,v,h)
  part(x,y,z,w,d,l,color,r,shape)
 }
 const tube=(a,b,t,color)=>cnueTube(pt(...a),pt(...b),t,color)
 const rail=(a,b,t,color)=>plainBeam(pt(...a),pt(...b),t,color)
 function barrier(name,u,v,x,z,w){
  const length=Math.hypot(x-u,z-v),dx=(z-v)*w/(2*length),dz=(u-x)*w/(2*length)
  const poly=[at(u-dx,v-dz),at(u+dx,v+dz),at(x+dx,z+dz),at(x-dx,z-dz)]
  solid.push([name,0,poly,[]])
 }
 // 망코를 선마다 별도 물체로 만들지 않고 실제 장력에 의한 휨만 나눈다.
 function webbing(name,color,diam){
  const pos=[],uv=[],ix=[]
  function stretch(w,h,n,m,point){
   const start=pos.length/3
   for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
    pos.push(...pt(...point(i/n,j/m)));uv.push(i*w/n,j*h/m)
    if(i<n&&j<m){
     const b=start+i*(m+1)+j
     ix.push(b,b+1,b+m+2,b+m+2,b+m+1,b)
    }
   }
  }
  function finish(){
   const surfaceMap=surface(64)
   surfaceMap.clearRect(0,0,64,64);surfaceMap.strokeStyle='#fff'
   surfaceMap.lineWidth=diam;surfaceMap.strokeRect(0,0,64,64)
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   g.setIndex(ix);g.computeVertexNormals()
   const mat=new T.MeshStandardMaterial({color,map:texture(surfaceMap),transparent:true,alphaTest:.003,depthWrite:false,roughness:.92,side:T.DoubleSide})
   mat.forceSinglePass=true
   const m=new T.Mesh(g,mat);m.name=name;m.receiveShadow=true;group.add(m)
  }
  return {stretch,finish}
 }
 const safety=webbing('양쪽 방구망 20경간',0x203431,3.76)
 const goals=webbing('축구와 풋살 골망 뒷면·윗면·양옆',0xf6f5e9,4.39)
 const dark=0x293935,light=0xf3f3e8
 for(const s of [-1,1]){
  const u=50.44*s,tail=u+.664*s
  for(let i=0;i<=10;i++){
   const v=-20+4*i
   upright(u,v,-.044,.113,6.135,.113,dark,pole)
   upright(u,v,-.012,.243,.144,.243,0x636560,pole)
   upright(tail,v,-.05,.089,5.168,.089,dark,pole)
   upright(tail,v,-.015,.199,.126,.199,0x868984,pole)
   tube([u,v,5.053],[tail,v,5.053],.067,dark)
   for(const y of [.299,3.034,5.903])upright(u,v,y,.127,.039,.127,0x52605e,pole)
   barrier('방구망 뒤 버팀대',u,v,tail,v,.164)
   if(i===10)continue
   for(const h of [.074,6.019])tube([u,v,h],[u,v+4,h],.032,dark)
   tube([u,v,5.88],[u,v+4,.173],.012,0x47534f)
   tube([u,v,.173],[u,v+4,5.88],.012,0x47534f)
   safety.stretch(33,49,4,5,(x,y)=>[u+s*.092*Math.sin(Math.PI*x)*Math.sin(Math.PI*y),v+4*x,.082+y*5.926-.04*Math.sin(Math.PI*x)])
  }
  barrier('대운동장 방구망',u,-20,u,20,.193)
 }
 // 알루미늄 프레임의 골라인 앞은 열고 망이 있는 세 면만 보행을 막는다.
 function goal(s,x,v,w,h,lip,base,diam,small=false){
  const point=(a,b,c)=>[x+s*a,v+b,c]
  const t=small?.047:.062,name=small?'풋살 골망':'축구 골망'
  const tie=(a,b,d=diam,tint=light)=>tube(point(...a),point(...b),d,tint)
  tie([0,-w,h],[0,w,h]);tie([lip,-w,h-.081],[lip,w,h-.081],.032)
  tie([base,-w,.046],[base,w,.046],t,0xb7bbb5)
  for(const side of [-1,1]){
   const z=side*w
   tie([0,z,.009],[0,z,h+.019])
   tie([0,z,h],[lip,z,h-.081],t)
   tie([lip,z,h-.081],[base,z,.05],t)
   tie([0,z,.05],[base,z,.05],t)
   tie([0,z,h-.364],[lip*.54,z,h-.048],.039)
   upright(x,v+z,.003,diam*1.62,.116,diam*1.62,0xe6e5dd,pole)
   for(const a of [base-.269,base-.14]){
    upright(x+s*a,v+z,.013,.113,.107,.092,0x383d3f,pole)
    upright(x+s*a,v+z,.119,.065,.037,.055,0xb1b6b2)
   }
   barrier(name,x,v+z,x+s*base,v+z,.166)
   goals.stretch(Math.round((base+lip)*4.5),Math.round(h*9),5,6,(i,j)=>point(i*lerp(base,lip,j),z+side*.043*Math.sin(Math.PI*i)*Math.sin(Math.PI*j),.066+(h-.066-i*.081)*j))
  }
  const nx=Math.round(w*17)
  goals.stretch(nx,Math.round(h*9),10,7,(i,j)=>point(lerp(base,lip,j)+.167*Math.sin(i*Math.PI)*Math.sin(j*Math.PI),lerp(-w,w,i),.066+(h-.147)*j-.047*Math.sin(Math.PI*i)*j))
  goals.stretch(nx,Math.round(lip*9),10,3,(i,j)=>point(lip*j,lerp(-w,w,i),h-.081*j-.047*Math.sin(Math.PI*i)*j-.052*Math.sin(j*Math.PI)))
  barrier(name,x+s*base,v-w,x+s*base,v+w,.158)
 }
 for(const s of [-1,1])goal(s,s*47.5,0,3.66,2.44,.916,1.881,.115)
 // 59.0 #9와 두 시점 항공. 작은 사각망은 주로가 아닌 남동 코트의 양쪽 끝에 세워져 있다.
 for(const s of [-1,1])goal(1,49.58,s*22.03,1.5,2,.744,1.292,.086,true)
 safety.finish();goals.finish()
 // 21.6 #23·25와 59.0 #8. 파란 보호대 위에 하나의 녹색 지주가 두 방향의 투명 백보드를 받친다.
 const glass=new T.MeshPhysicalMaterial({color:0xb7ddd8,transparent:true,opacity:.216,depthWrite:false,roughness:.25,side:T.DoubleSide})
 const acrylic=new T.BoxGeometry(1.8,1.051,.027)
 const hoop=new T.TorusGeometry(.228,.011,7,36)
 const orange=new T.MeshStandardMaterial({color:0xce391b,roughness:.55})
 const hoopNet=webbing('농구 골망 네 개',0xf0eee3,5.92)
 for(const side of [-1,1]){
  const v=side*14,u=postU
  const steel=0x168552
  upright(u,v,-.012,.442,.116,.473,0xb93727)
  upright(u,v,.103,.187,3.756,.187,steel,pole)
  upright(u,v,.119,.247,1.983,.247,0x134690,pole)
  for(const s of [-1,1]){
   upright(u+.12*s,v,.148,.012,1.92,.028,0x0d3979)
   for(const d of [-1,1])upright(u+s*.169,v+d*.181,.102,.047,.034,.047,0xc0beb8,pole)
  }
  barrier('농구 지주 보호대',u-.151,v,u+.151,v,.317)
  for(const s of [-1,1]){
   const z=v+1.215*s,pad=z-.071*s,face=z+.029*s
   const tie=(a,b,t)=>rail([u+a[0],v+a[1]*s,a[2]],[u+b[0],v+b[1]*s,b[2]],t,steel)
   for(const h of [3.11,3.412])tie([0,0,h],[0,1.173,h],.087)
   tie([0,0,2.734],[0,1.164,3.195],.069)
   tie([0,0,3.759],[0,1.177,3.919],.049)
   for(const h of [3.132,3.421])upright(u,pad,h-.028,1.076,.056,.063,steel)
   for(const d of [-1,1]){
    upright(u+d*.529,pad,2.969,.053,1.009,.071,steel)
    tie([0,.233,3.179],[d*.517,1.104,3.852],.043)
    tie([0,.194,3.212],[d*.526,1.125,3.211],.051)
   }
   const board=new T.Mesh(acrylic,glass)
   board.position.set(...pt(u,z,3.426));board.rotation.y=r;group.add(board)
   for(const color of [steel,0xf4f1dd]){
    const v=color===steel?pad:face,w=color===steel?.051:.043
    for(const d of [-1,1]){
     upright(u+d*.877,v,2.9,w,1.05,.018,color)
     upright(u,v,3.425+d*.502-w/2,1.8,w,.019,color)
    }
   }
   for(const d of [-1,1]){
    upright(u+d*.283,face,3.037,.042,.45,.018,light)
    upright(u,face,3.241+d*.21,.61,.042,.018,light)
   }
   upright(u,face+s*.086,3.012,.179,.047,.194,0xcb4121)
   const ringZ=z+s*.414,ring=new T.Mesh(hoop,orange)
   ring.position.set(...pt(u,ringZ,3.05));ring.rotation.x=half;ring.castShadow=true;group.add(ring)
   hoopNet.stretch(13,5,24,7,(a,b)=>{
    const radius=.148+.078*b*b,angle=tau*a+.1*Math.sin(b*5)
    return [u+radius*Math.cos(angle),ringZ+radius*Math.sin(angle),2.634+.411*b]
   })
   for(let j=0;j<12;j++){
    const point=(i,h,radius)=>[u+radius*Math.cos(i*tau/12),ringZ+radius*Math.sin(i*tau/12),h]
    for(const d of [-1,1])tube(point(j,3.045,.224),point(j+.5*d,2.861,.162),.0049,light)
    tube(point(j+.5,2.861,.162),point(j,2.64,.145),.0051,light)
   }
  }
 }
 hoopNet.finish()
}
function clearBeds(test){
 for(const list of [bushes,petals])for(let i=list.length-1;i>=0;i--)if(test(...list[i]))list.splice(i,1)
}
// 포장 경계는 지면에 투영하기 전에 정리한다. 같은 높이의 교차로에 겹친 둥근 끝판과 인도 밑의 차로를 남기지 않는다.
// 교량·필로티·계단 슬래브는 이 평면 분할에 포함하지 않는다. 높이별 판정은 stacked에서 별도로 처리한다.
const cnueYards=[],cnueEntries=[],cnueTiles=[],cnueCutouts=[]
const cnuePanels=[],cnueCrossings=[]
function makePavement(group,fields,flags,lower,ramps,aprons){
 const asphalt=group.children[0],walks=group.children.filter(m=>m.material?.map&&m.material.polygonOffsetFactor===-1&&m.material!==parkingSurface.mat)
 const kinds=[1,2,7,8,9]
 const layers=new Map([[0,asphalt]])
 kinds.forEach((k,i)=>layers.set(k,walks[i]))
 // 센터 남쪽과 테니스장 방향의 주황 블록은 작은 회색 블록 사이에 흩어져 있다.
 const c=surface(512)
 c.fillStyle='#878680';c.fillRect(0,0,512,512)
 for(let j=0;j<20;j++)for(let i=-1;i<20;i++){
  const s=Math.sin(12.41*((i+20)%20)+14.27*j)*1427,d=s-Math.floor(s)
  c.fillStyle=d<.117?'#bc8c71':d<.198?'#cda388':d<.475?'#b2afa7':d<.693?'#bbb8b2':d<.807?'#ccc7c0':'#a1a1a0'
  c.fillRect((i+(j%2)*.5)*25.6,j*25.6,24.86,24.86)
 }
 const mat=walks[0].material.clone()
 mat.map=mat.bumpMap=texture(c)
 const mix=new T.Mesh(new T.BufferGeometry(),mat)
 mix.receiveShadow=true;group.add(mix);layers.set(10,mix)

 // 각 띠를 볼록 다각형으로 유지한다. 큰 주차 면이나 구부러진 마당은 오목한 경우에만 나눈다.
 const eps=1e-8
 const side=(a,b,q)=>(b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0])
 function area(p){
  let t=0
  for(let i=2;i<p.length;i++)t+=side(p[0],p[i-1],p[i])
  return t
 }
 function convex(p){
  for(let i=0;i<p.length;i++)if(side(p[i],p[(i+1)%p.length],p[(i+2)%p.length])< -eps)return false
  return true
 }
 function chunks(poly){
  const p=area(poly)>0?poly:poly.slice().reverse()
  if(convex(p))return [p]
  return T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[]).map(t=>{
   const a=t.map(j=>p[j])
   return area(a)>0?a:a.reverse()
  })
 }
 // 선 위의 꼭짓점은 두 조각이 공유한다. x,z를 각각 보간할 때 생기는 구멍을 막기 위해 교점을 한 번만 계산한다.
 function split(p,A,B,C){
  const plus=[],minus=[]
  let a=p[p.length-1],u=A*a[0]+B*a[1]+C
  if(Math.abs(u)<eps)u=0
  for(let i=0;i<p.length;i++){
   const b=p[i]
   let v=A*b[0]+B*b[1]+C
   if(Math.abs(v)<eps)v=0
   if(u*v<0){
    const t=u/(u-v)
    const q=[lerp(a[0],b[0],t),lerp(a[1],b[1],t)]
    plus.push(q);minus.push(q)
   }
   if(v>=0)plus.push(b)
   if(v<=0)minus.push(b)
   a=b;u=v
  }
  return [plus,minus]
 }
 function cut(p,a,b){return split(p,a[1]-b[1],b[0]-a[0],a[0]*b[1]-a[1]*b[0])}
 function separate(p,q){
  for(let i=0,j=p.length-1;i<p.length;j=i++){
   let k=0
   while(k<q.length&&side(p[j],p[i],q[k])<=eps)k++
   if(k===q.length)return true
  }
  return false
 }
 function subtract(p,q,out){
  if(separate(q,p)||separate(p,q)){out.push(p);return}
  for(let i=0,j=q.length-1;i<q.length&&p.length>2;j=i++){
   const [within,rest]=cut(p,q[j],q[i])
   if(rest.length>2&&area(rest)>eps)out.push(rest)
   p=within
  }
 }
 function limits(p){
  let a=Infinity,b=Infinity,c=-Infinity,d=-Infinity
  for(let i=0;i<p.length;i++){
   const x=p[i][0],z=p[i][1]
   if(x<a)a=x;if(z<b)b=z;if(x>c)c=x;if(z>d)d=z
  }
  return [a,b,c,d]
 }
 const bin=x=>Math.floor(x/10),cell=(u,v)=>u+128*v
 const bank=new Map(),sheets=[]
 function insert(item){
  const [a,b,c,d]=item.box
  for(let u=bin(a);u<=bin(c);u++)for(let v=bin(b);v<=bin(d);v++){
   const key=cell(u,v)
   let list=bank.get(key)
   if(!list)bank.set(key,list=[])
   list.push(item)
  }
 }
 for(const p of cnueCutouts)for(const q of chunks(p))insert({p:q,box:limits(q),stamp:-1})
 const rim=chunks(D.edge)
 // 교문 진입 차로와 보도가 바깥 도로를 자르는 곳만 캠퍼스 선에서 자른다.
 function border(p){
  if(p.every(([x,z])=>inside(D.edge,x,z)))return [p]
  const result=[]
  for(const q of rim){
   let part=p
   for(let i=0,j=q.length-1;i<q.length&&part.length>2;j=i++)part=cut(part,q[j],q[i])[0]
   if(part.length>2&&area(part)>eps)result.push(part)
  }
  return result
 }
 let stamp=0
 function assign(p,layer,id,curb=0,finish){
  if(p.length<3)return
  const signed=area(p)
  if(Math.abs(signed)<eps)return
  if(signed<0)p.reverse()
  const box=limits(p),[a,b,c,d]=box
  let parts=border(p)
  stamp++
  for(let u=bin(a);u<=bin(c)&&parts.length;u++)for(let v=bin(b);v<=bin(d)&&parts.length;v++){
   const list=bank.get(cell(u,v))
   if(!list)continue
   for(const item of list){
    if(item.stamp===stamp)continue
    item.stamp=stamp
    const r=item.box
    if(a>=r[2]||b>=r[3]||c<=r[0]||d<=r[1])continue
    const next=[]
    for(const poly of parts)subtract(poly,item.p,next)
    parts=next
    if(!parts.length)break
   }
  }
  if(!parts.length)return
  insert({p,box,layer,id,curb,stamp})
  for(const poly of parts)sheets.push({p:poly,layer,id,curb,finish})
 }
 // 폭을 각 단면의 법선으로 잰다. 바깥 굴곡은 부채꼴, 안쪽은 앞 구간의 단면까지로 자른다.
 // 시계탑 옆 샛길은 아스팔트보다 밝은 갈색 골재 포장이다. 차도 우선순위는 그대로 유지한다.
 const gravel=walks[0].material.clone()
 gravel.map=gravel.bumpMap=asphalt.material.map
 gravel.color.setRGB(1.73,1.256,1.147)
 const garden=new T.Mesh(new T.BufferGeometry(),gravel)
 garden.receiveShadow=true;group.add(garden);layers.set(11,garden)
 // 21번은 남측 보도 전까지 어두운 골재다. 서편 34번과 같은 기존 무늬를 공유한다.
 const footStone=gravel.clone()
 footStone.color.setRGB(.853,.842,.824)
 const darkPath=new T.Mesh(new T.BufferGeometry(),footStone)
 darkPath.receiveShadow=true;group.add(darkPath);layers.set(12,darkPath)
 const lanes=[],walkways=[],trails=[],ends=[]
 D.roads.forEach(([w,p,o],id)=>{
  if(campusSpec.hidden(o)||p.length<2)return
  const car=campusSpec.vehicle(w,o),kind=id===21?12:id===34?11:id===79||id===84||id===103||id===38||id===89||id===5?10:o.paver??1
  const width=i=>(o.widths?.[i]??w)*.5+.002
  const segments=[]
  for(let i=1;i<p.length;i++){
   const [x,z]=p[i-1],[u,v]=p[i],len=Math.hypot(u-x,v-z)
   if(!len)continue
   const dx=(u-x)/len,dz=(v-z)/len,a=width(i-1),b=width(i)
   // 단면은 종·횡 방향 모두 2mm의 시공 여유를 두고, 이미 놓인 면과 만나는 부분을 잘라 낸다.
   const l=r=>[x-dz*r-dx*.002,z+dx*r-dz*.002],h=r=>[u-dz*r+dx*.002,v+dx*r+dz*.002]
   // 끝이 곡선을 따르는 판석은 직선 끝에서 연장하여 앞서 등록한 주로 경계에서 자른다.
   const end=id===19&&i===p.length-1?d=>[u-dz*d+dx*1.03,v+dx*d+dz*1.03]
    :id===34&&i===p.length-1?d=>[u-dz*d+dx*.932,v+dx*d+dz*.932]:h
   const quad=[l(-a),end(-b),end(b),l(a)]
   ;(car?lanes:trails).push([quad,car?0:kind,id,id===14||id===91?.137:0])
   segments.push({x,z,a,b,dx,dz})
   if(car)for(const sign of [-1,1]){
    const sw=sign>0?o.right:o.left
    if(sw>.05)walkways.push([[l(sign*a),h(sign*b),h(sign*(b+sw)),l(sign*(a+sw))],kind,id,o.curb??.145])
   }
  }
  for(let i=1;i<segments.length;i++){
   const prev=segments[i-1],{x,z,a,dx,dz}=segments[i]
   const turn=Math.atan2(prev.dx*dz-prev.dz*dx,prev.dx*dx+prev.dz*dz)
   if(Math.abs(turn)<1e-6)continue
   const sign=turn>0?-1:1,start=Math.atan2(prev.dx*sign,-prev.dz*sign)
   const sw=sign>0?o.right:o.left,n=Math.max(1,Math.ceil(Math.abs(turn)*5))
   const at=(k,r)=>[x+r*Math.cos(start+k*turn/n),z+r*Math.sin(start+k*turn/n)]
   const fan=[[x,z],at(0,a)]
   for(let k=1;k<=n;k++){
    fan.push(at(k,a))
    if(car&&sw>.05)walkways.push([[at(k-1,a),at(k,a),at(k,a+sw),at(k-1,a+sw)],kind,id,o.curb??.145])
   }
   ;(car?lanes:trails).push([fan,car?0:kind,id,id===14||id===91?.137:0])
  }
  if(id===19||id===21||id===34||id===12||id===93||id===71)return
  for(const i of [0,p.length-1]){
   // 65번의 평면 끝이 72번 돌계단 윗참이다. 원형 마감이 아래 세 단을 덮지 않게 한다.
   if(id===65&&i===p.length-1)continue
   const [x,z]=p[i],r=width(i),n=Math.max(16,Math.ceil(r*9))
   const disc=Array.from({length:n},(_,k)=>[x+r*Math.cos(2*Math.PI*k/n),z+r*Math.sin(2*Math.PI*k/n)])
   ;(car?ends:trails).push([disc,car?0:kind,id,id===14||id===91?.137:0])
  }
 })
 // 마당·필로티 바깥·경사로 끝과 도로를 같은 격자에 나눈다. 같은 재질은 한 메시에서 색과 줄눈만 달리한다.
 // 횡단부의 흰 줄과 감속턱은 바탕까지 그린 노면이므로 원래 차도와 보도 양쪽에서 먼저 빼야 한다.
 const palette=surface(128),solidMap=texture(palette),colors=new Map()
 solidMap.generateMipmaps=false
 solidMap.magFilter=solidMap.minFilter=T.NearestFilter
 let nextLayer=13
 const finishLayers=[new Map(),new Map()]
 function panel(item){
  const {p,color=0xffffff,map,car=false}=item
  let uv=item.uv
  if(!map){
   if(!colors.has(color)){
    const n=colors.size,x=(n%16)*8,y=(n>>4)*8
    palette.fillStyle='#'+color.toString(16).padStart(6,'0');palette.fillRect(x,y,8,8)
    colors.set(color,[(x+4)/128,1-(y+4)/128])
   }
   const pair=colors.get(color)
   uv=()=>pair
  }
  const list=finishLayers[+car],matKey=map?color:0xffffff,key=map||solidMap
  let tints=list.get(key)
  if(!tints)list.set(key,tints=new Map())
  if(!tints.has(matKey)){
   const material=new T.MeshStandardMaterial({map:key,color:matKey,roughness:.92,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:car?-2:-1,polygonOffsetUnits:car?-2:-1})
   const mesh=new T.Mesh(new T.BufferGeometry(),material),layer=nextLayer++
   mesh.receiveShadow=true;group.add(mesh);layers.set(layer,mesh);tints.set(matKey,layer)
  }
  const layer=tints.get(matKey)
  for(const poly of chunks(p))assign(poly,layer,-1,0,{uv,height:item.height,base:item.base})
 }
 for(const item of cnueCrossings)panel(item)
 for(const rows of [lanes,ends])for(const row of rows)assign(...row)
 for(const p of cnueEntries){
  const [a,b,c,d]=limits(p)
  aprons.push((x,z)=>x>=a&&x<=c&&z>=b&&z<=d&&inside(p,x,z))
  for(const poly of chunks(p))assign(poly,0,-1)
 }
 // 광장과 이어 그린 보도는 같은 위치의 기본 블록 대신 사용한다. 차도·정차면은 양쪽 모두에서 뺀다.
 function tiled({p,patches=[p],c,h,uv,roads,map}){
  const material=walks[0].material.clone(),id=nextLayer++
  material.color.setHex(0xffffff)
  material.map=material.bumpMap=map||texture(c)
  const mesh=new T.Mesh(new T.BufferGeometry(),material)
  mesh.receiveShadow=true;mesh.userData.cnueUV=uv;group.add(mesh);layers.set(id,mesh)
  if(roads){
   for(const rows of [walkways,trails])for(const row of rows)if(roads.includes(row[2]))row[1]=id
   return
  }
  for(const section of patches)for(const poly of chunks(section))assign(poly,id,-1,h)
 }
 for(const tile of cnueTiles)if(tile.first)tiled(tile)
 for(const row of walkways)assign(...row)
 for(const tile of cnueTiles)if(!tile.first)tiled(tile)
 for(const row of trails)assign(...row)
 for(const poly of flags)for(const p of chunks(poly))assign(p,1,-1)
 // 차량·보행 구분에 따른 우선순위가 끝나면 주차선이 있는 면, 그 다음 차로 사이에 남은 마당을 채운다.
 for(const {p,material,uv} of fields)if(material){
  const mesh=new T.Mesh(new T.BufferGeometry(),material),id=nextLayer++
  mesh.receiveShadow=true;model.add(mesh);layers.set(id,mesh)
  mesh.userData.cnueLot=true
  for(const poly of chunks(p))assign(poly,id,-1)
  mesh.userData.cnueUV=uv
 }
 // 흰 선·주차표시가 있는 바닥을 먼저 남긴다. 판석, 색 띠와 흙 사이의 순서도 같은 높이일 때 일관되게 유지한다.
 for(const item of cnuePanels.slice().sort((a,b)=>b.base-a.base))panel(item)
 for(const block of fields)if(!block.material)for(const poly of chunks(block.p))assign(poly,0,-1)


 // 한쪽 띠가 둘로 갈라지는 곳에서는 이웃의 긴 변에도 같은 점을 삽입한다.
 // 긴 변 하나와 짧은 변 두 개를 서로 다른 정밀도로 반올림하면 삼거리 한복판에 미세한 틈이 남는다.
 const joins=new Map()
 const jKey=(x,z)=>Math.floor(x/3)+Math.floor(z/3)*512
 for(const {p}of sheets)for(const a of p){
  const k=jKey(a[0],a[1])
  let list=joins.get(k)
  if(!list)joins.set(k,list=[])
  if(!list.some(b=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])<eps))list.push(a)
 }
 function tie(p){
  const out=[]
  for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz
   out.push(a)
   if(l<1e-12)continue
   const neighbors=[],tol=1e-7*Math.sqrt(l)
   const u=Math.floor(Math.min(a[0],b[0])/3),v=Math.floor(Math.min(a[1],b[1])/3)
   const w=Math.floor(Math.max(a[0],b[0])/3),h=Math.floor(Math.max(a[1],b[1])/3)
   for(let j=v;j<=h;j++)for(let k=u;k<=w;k++){
    const items=joins.get(k+512*j)
    if(items)for(const q of items){
     if(Math.abs(side(a,b,q))>tol)continue
     const t=(q[0]-a[0])*dx+(q[1]-a[1])*dz
     if(t>tol&&t<l-tol)neighbors.push([t,q])
    }
   }
   if(neighbors.length){
    neighbors.sort((a,b)=>a[0]-b[0])
    for(const [,q]of neighbors)out.push(q)
   }
  }
  return out
 }
 // 차로를 자르고 남은 실제 바닥으로 보행 시 잔디의 위치를 결정한다.
 // 잎사귀만 가리고 시설물과 경계의 나무는 그대로 둔다.
 for(const sheet of sheets){
  sheet.p=tie(sheet.p)
  if(!sheet.finish?.height)maskGrass(sheet.p)
 }
 joins.clear()

 // 연석 낮춤과 횡단 경사를 실제 포장과 발판 양쪽에 쓴다.
 const slopeMap=new Map()
 for(const r of ramps){
  const d=r.w+3
  for(let i=bin(r.x-d);i<=bin(r.x+d);i++)for(let j=bin(r.z-d);j<=bin(r.z+d);j++){
   const k=cell(i,j)
   if(!slopeMap.has(k))slopeMap.set(k,[])
   slopeMap.get(k).push(r)
  }
 }
 function lift(x,z,curb){
  if(!curb||lower(x,z))return .085
  let y=.085+curb
  const near=slopeMap.get(cell(bin(x),bin(z)))
  if(near)for(const {uv,w,skew} of near){
   const [u,v]=uv(x,z),dist=Math.abs(u)-w/2
   if(dist<-.45||dist>1.65)continue
   const t=clamp(Math.max((dist-.42)/1.15,Math.abs(v-skew*u)-1.45),0,1)
   if(t<1)y=Math.min(y,.105+.134*t)
  }
  return y
 }
 // 종단 보정선이 지나는 지형 타일은 같은 분할선과 대각선을 사용한다.
 // 한 평면에 놓인 국소 격자의 내부만 합친다. 경계점 높이는 원래 지면 삼각형에서 다시 읽는다.
 const tileWidth=D.size/GN,origin=-D.size/2,offset=i=>origin+i*tileWidth,index=x=>Math.floor((x-origin)/tileWidth)
 const sideTiles=new Set()
 for(const sheet of sheets)if(sheet.curb||sheet.finish?.height){
  const [a,b,c,d]=limits(sheet.p)
  for(let j=index(b);j<=index(d);j++)for(let i=index(a);i<=index(c);i++)sideTiles.add(j*GN+i)
 }
 // 굽은 부분만 더 나눈다. 원래 지면 삼각형과 1mm 안에서 같은 칸은 통째로 쓴다.
 function flatBlock({n,y},a,b,m){
  const s=n+1,u=b*s+a,h=y[u],r=y[u+m],d=y[u+m*s],e=y[u+m*s+m]
  for(let v=0;v<=m;v++)for(let w=0;w<=m;w++){
   const t=w+v<=m?h+((r-h)*w+(d-h)*v)/m:e+((d-e)*(m-w)+(r-e)*(m-v))/m
   if(Math.abs(y[u+v*s+w]-t)>.001)return false
  }
  return true
 }
 // 지형 격자선에 걸친 부분만 쪼갠다. 길고 비스듬한 대지도 빈 칸을 모두 훑지 않는다.
 function divide(p,axis,start,size,lo,hi,emit){
  if(p.length<3)return
  if(lo>=hi){emit(p,lo);return}
  const m=(lo+hi+1)>>1
  const parts=split(p,1-axis,axis,-start-m*size)
  divide(parts[1],axis,start,size,lo,m-1,emit)
  divide(parts[0],axis,start,size,m,hi,emit)
 }
 function grid(p,x,z,size,fn){
  const [x0,z0,x1,z1]=limits(p)
  divide(p,1,z,size,Math.floor((z0-z+eps)/size),Math.floor((z1-z-eps)/size),(row,j)=>{
   const [l,,r]=limits(row)
   divide(row,0,x,size,Math.floor((l-x+eps)/size),Math.floor((r-x-eps)/size),(part,i)=>fn(part,i,j))
  })
 }
 // 정점은 재질별로 한 번에 담는다. 비색인 삼각형과 공용 검사에서 쓰는 재질 구분을 유지한다.
 function buffer(){
  let size=0,p=new Float32Array(3072),uv=new Float32Array(2048)
  return {
   push(x,y,z,u,v){
    if(size*3>=p.length){
     const a=new Float32Array(2*p.length),b=new Float32Array(2*uv.length)
     a.set(p);b.set(uv);p=a;uv=b
    }
    p[size*3]=x;p[size*3+1]=y;p[size*3+2]=z;uv[size*2]=u;uv[size*2+1]=v;size++
   },
   finish(mesh){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(p.slice(0,size*3),3))
    g.setAttribute('uv',new T.BufferAttribute(uv.slice(0,size*2),2))
    g.computeVertexNormals();mesh.geometry.dispose();mesh.geometry=g
   }
  }
 }
 const bins=new Map()
 for(const key of layers.keys())bins.set(key,buffer())
 const send=({p,layer,curb,finish})=>{
  const target=bins.get(layer),uv=finish?.uv??layers.get(layer).userData.cnueUV
  const h=curb||0
  function emit(piece){
   if(piece.length<3)return
   // 직선 위에 끼운 점을 삼각형의 한 변으로 쓰도록, 같은 직선의 연속 세 점이 없는 쪽에서 부채꼴을 편다.
   if(piece.length>3){
    const n=piece.length
    let k=0
    const narrow=i=>side(piece[(i+n-1)%n],piece[i],piece[(i+1)%n])<=1e-8
    while(k<n&&(narrow((k+n-1)%n)||narrow((k+1)%n)))k++
    if(k===n){
     let x=0,z=0
     for(const q of piece){x+=q[0];z+=q[1]}
     piece=[[x/n,z/n],...piece,piece[0]]
    }else if(k)piece=[...piece.slice(k),...piece.slice(0,k)]
   }
   for(let i=0;i<piece.length;i++){
    const a=piece[i],x=Math.fround(a[0]),z=Math.fround(a[1])
    a[2]=finish?.height?finish.height(x,z):level(x,z)+(finish?.base??(h?lift(x,z,h):.085))
    if(uv){const coord=uv(x,z);a[3]=coord[0];a[4]=coord[1]}
    else{a[3]=x*.25;a[4]=z*.25}
   }
   const a=piece[0]
   for(let i=2;i<piece.length;i++){
    const b=piece[i],c=piece[i-1]
    const x=Math.fround(a[0]),z=Math.fround(a[1])
    if((Math.fround(c[0])-x)*(Math.fround(b[1])-z)-(Math.fround(c[1])-z)*(Math.fround(b[0])-x)<1e-9)continue
    target.push(a[0],a[2],a[1],a[3],a[4])
    target.push(b[0],b[2],b[1],b[3],b[4])
    target.push(c[0],c[2],c[1],c[3],c[4])
   }
  }
  grid(p,origin,origin,tileWidth,(poly,i,j)=>{
   const x=offset(i),z=offset(j),key=j*GN+i,tile=localCells?.get(key),least=sideTiles.has(key)?4:1
   const n=Math.max(tile?.n||1,least),size=tileWidth/n,fine=tile?n/tile.n:n
   function visit(q,u,v,m){
    if(q.length<3)return
    if(m===1||m<=n/least&&(m<=fine||flatBlock(tile,u/fine,v/fine,m/fine))){
     const [a,b]=split(q,1,1,-x-z-size*(m+u+v))
     emit(a);emit(b);return
    }
    const h=m/2,[right,left]=split(q,1,0,-x-size*(u+h))
    for(const [part,k] of [[left,u],[right,u+h]])if(part.length>2){
     const [down,up]=split(part,0,1,-z-size*(v+h))
     visit(up,k,v,h);visit(down,k,v+h,h)
    }
   }
   visit(poly,0,0,n)
  })
 }
 for(const sheet of sheets)send(sheet)
 for(const [kind,b]of bins){
  const mesh=layers.get(kind)
  b.finish(mesh);delete mesh.userData.cnueUV
 }

 // 인도 위 보행은 실제 삼각형의 높이를 따른다. 높이가 바뀌는 횡단부도 같은 면에서 보간한다.
 const tiles=new Map()
 const pointKey=(x,z)=>Math.floor(x/3)+Math.floor(z/3)*512
 for(const [kind,mesh] of layers){
  if(kind===0||mesh.userData.cnueLot)continue
  const a=mesh.geometry.attributes.position.array
  for(let i=0;i<a.length;i+=9){
   const x=a[i],y=a[i+1],z=a[i+2],u=a[i+3],v=a[i+5],s=a[i+6],t=a[i+8]
   if(y-level(x,z)<.091&&a[i+4]-level(u,v)<.091&&a[i+7]-level(s,t)<.091)continue
   const det=(u-x)*(t-z)-(s-x)*(v-z)
   if(!det)continue
   for(let j=Math.floor(Math.min(x,u,s)/3);j<=Math.floor(Math.max(x,u,s)/3);j++)
    for(let k=Math.floor(Math.min(z,v,t)/3);k<=Math.floor(Math.max(z,v,t)/3);k++){
     const key=j+k*512
     let row=tiles.get(key)
     if(!row)tiles.set(key,row=[])
     row.push(a,i,1/det)
    }
  }
 }
 platforms.push((x,z)=>{
  const row=tiles.get(pointKey(x,z))
  if(!row)return
  for(let j=0;j<row.length;j+=3){
   const a=row[j],i=row[j+1],inv=row[j+2],dx=x-a[i],dz=z-a[i+2]
   const u=(dx*(a[i+8]-a[i+2])-dz*(a[i+6]-a[i]))*inv
   if(u<0||u>1)continue
   const v=(dz*(a[i+3]-a[i])-dx*(a[i+5]-a[i+2]))*inv
   if(v>=0&&u+v<=1)return a[i+1]*(1-u-v)+a[i+4]*u+a[i+7]*v
  }
 })
 // 보도 턱을 낮추고 교차부와 차량이 드나드는 주차열 앞을 연다.
 const geo=group.curbs.geometry,p=geo.attributes.position,keep=[]
 for(let i=0;i<p.count;i+=6){
  let x=0,z=0
  for(let k=i;k<i+6;k++){x+=p.getX(k);z+=p.getZ(k)}
  x/=6;z/=6
  if(onRoad(x,z,-.72)||aprons.some(test=>test(x,z)))continue
  for(let k=i;k<i+6;k++){
   const u=p.getX(k),v=p.getZ(k),y=p.getY(k),h=level(u,v)
   if(y>h)p.setY(k,h+lift(u,v,y-h-.085))
   keep.push(k)
  }
 }
 geo.setIndex(keep)
 p.needsUpdate=true;geo.computeVertexNormals()
}

// 전산교육관 앞의 연한 회색 경계석. 24번의 첫 주차선부터 북쪽 틈까지를 아래 주차열과 함께 그린다.
const computerCurb=[[155.61,-119.335],[157.502,-118.44],[159.948,-117.247],[161.093,-116.724],[162.19,-116.353],[163.283,-116.137],[164.318,-116.046],[165.648,-116.01],[166.927,-116.06],D.areas[24][1][0]]
// 주차열은 원칙적으로 벽 쪽 기준선의 양 끝, 칸 수, 통로 방향 깊이(m) 순이다.
// 24번은 K2에서 뚜렷한 통로쪽 선을 먼저 두고 건물 쪽으로 그린다.
// 항공에서 나무나 차량에 가려진 구간은 주변 칸의 간격으로 추정했다.
// 18·17 항공과 18 N0·N5, 17 N6, 13 N2. 두 장애인 주차면 사이의 6.48m 폭은 보행 띠다.
const songAngle=-.968651519827,songCos=Math.cos(songAngle),songSin=Math.sin(songAngle)
const songFront=(u,v)=>[107.2188+u*songCos+v*songSin,44.3662-u*songSin+v*songCos]
const songPlace=(x,z)=>[(x-107.2188)*songCos-(z-44.3662)*songSin,(x-107.2188)*songSin+(z-44.3662)*songCos]
const parkingLip=u=>u<28.9?2.049+.01514*(u+.99):u<45.11?2.501-.006*(u-28.9):2.404-.02512*(u-45.11)
const parkingRow=(u,t,n)=>{
 const far=v=>v<45?7.156-.0052*v:7.72-.0177*v
 const d=(far(u)-parkingLip(u)+far(t)-parkingLip(t))*.5
 return [...songFront(u,parkingLip(u)),...songFront(t,parkingLip(t)),n,d]
}
const lots={
 26:[[94.063,-170.128,85.369,-174.263,2,-2.191]],
 25:[[128.96,-157.05,111.14,-165.8,4,-2.54]],
 // 홍익23 4쪽 주차 7칸이 끝나는 자리에서 항공과 Y002·004K상 3칸 더 이어진다. 통로 끝 수목 너머는 보행 진입이다.
 11:[[-42.796,142.203,-28.274,152.021,7,4.624],[-28.274,152.021,-22.09,156.227,3,4.624]],
 27:[[56.528,199.161,54.05,203.949,1,5],[54.05,203.949,40.208,230.832,12,5]],
 12:[[42.66,40.31,25.74,71.31,14,-5.05,[6,7,8,9]],[64.54,48.53,46.2,82.39,15,5],[27.71,78.08,40.56,85.15,6,-4.9]],
 4:[parkingRow(-.99,19.7,9),parkingRow(19.7,28.9,4),parkingRow(28.9,38.1,4),parkingRow(38.1,45.11,3),parkingRow(45.11,56.59,5),parkingRow(56.59,59.62,1),parkingRow(59.62,62.92,1),parkingRow(69.4,72.65,1),parkingRow(72.65,84.2,5)],
 6:[[-233.377,-45.411,-235.797,-42.882,1,5.05],[-235.797,-42.882,-246.139,-32.072,6,5.05],[-235.15,-25.149,-223.01,-12.602,7,4.78],[-213.687,-27.823,-220.967,-20.98,4,-4.78]],
 10:[[-120.924,-147.836,-107.123,-142.911,6,4.93],[-104.67332,-135.12437,-100.04651,-133.4466,2,-2.82,[],[-103.5629,-138.44988,-99.37063,-135.47075]],[-100.04651,-133.4466,-81.53927,-126.73553,8,-2.546,[],[-99.37063,-135.47075,-80.6021,-129.5422]],[-81.53927,-126.73553,-76.94533,-125.0856,2,-2.91],[-113.62741,-131.86237,-81.51132,-120.25189,14,3.021,[],[-114.87117,-128.13754,-82.18149,-118.24483]]],
 5:[[-66.34267,-76.26571,-78.14129,-43.22938,14,4.793],[-78.14129,-43.22938,-80.68062,-36.11923,3,4.793],[-80.68062,-36.11923,-82.38583,-31.34459,2,4.793],[-83.77839,-27.64758,-85.47016,-22.91062,2,4.72],[-73.23616,-44.31273,-76.47843,-35.23433,4,-5.046],[-62.97144,-40.52998,-64.02753,-37.5729,1,-5.04]],
 21:[[-62.685,-78.678,-36.943,-68.964,11,-4.94],[-36.36632,-70.57796,-34.01195,-69.73718,1,-3.253],[-34.01195,-69.73718,-24.6227,-66.38413,4,-3.253]],
 7:[[89.547,-51.26,106.483,-45.162,3,2.18],[106.96,-45.011,137.534,-34.017,13,4.9],[106.248,-28.378,127.415,-20.778,9,-5],[106.248,-28.378,127.415,-20.778,9,4.99],[101.327,-13.253,117.805,-7.329,7,-4.36],[117.805,-7.329,127.159,-3.966,4,-4.36],[140.562,-26.981,137.643,-9.837,7,4.75]],
 9:[[40.137,-133.237,33.454,-114.461,8,4.42,[6,7]],[9.127,-119.417,25.777,-113.493,7,-4.64],[27.332,-136.669,24.723,-129.518,3,-4.565],[17.449,-132.003,29.285,-127.769,5,4.57],[5.418,-120.661,8.675,-119.512,1,-4.667]],
 22:[[40.9165,-137.8455,55.7722,-136.0241,6,-4.982],[56.739,-135.9055,69.1768,-134.3805,5,-4.983]],
 8:[[57.66,-186.25,52.95,-172,6,-5.05],[57.903,-169.958,77.553,-164.91,8,4.1,[],[55.641,-166.381,75.291,-161.333]]],
 13:[[231.255,-196.83,249.46,-188.358,8,5.03]],
 23:[[125.614,-111.676,132.843,-108.774,3,-4.095,[],[128.019,-115.079,135.269,-112.308]],[135.267,-107.833,156.761,-99.342,9,-4.47,[],[137.72,-111.41,159.384,-103.293]]],
 24:[[169.94,-111.43,177.094,-113.718,3,-4.96],[178.726,-114.324,183.346,-115.801,2,-4.91]],
}
land.extra.push(()=>{

 // 항공의 합류부와 실사에서 열린 통행 폭. 자동 철쭉은 대표 폭에 심겨서 실제 폭과 교차로를 따로 대조한다.
 // 수작업 화단이나 녹지 안의 꽃을 자르지 않도록 hedges의 표본과 일치하는 중심만 대상으로 삼는다.
 {
  const generated=new Map(),other=new Set([6,8,16,49,88])
  const key=(x,z)=>Math.round(x*10000)*10000000+Math.round(z*10000)
  for(const [id,[w,p,o]]of D.roads.entries()){
   if(other.has(id)||!campusSpec.vehicle(w,o))continue
   for(let i=1;i<p.length;i++){
    const [a,b]=p[i-1],[c,d]=p[i],L=Math.hypot(c-a,d-b)
    if(!L)continue
    const dx=(c-a)/L,dz=(d-b)/L
    for(let s=.4;s<L;s+=.72)for(const k of [-1,1]){
     const side=k<0?o?.left:o?.right,offset=k*(w/2+(side??1.46)+1.09)
     const x=a+dx*s-dz*offset,z=b+dz*s+dx*offset
     if((id===3||id===4)&&x>132.4&&x<134.55&&z> -150.46&&z< -147.49)continue
     generated.set(key(x,z),id)
    }
   }
  }
  // 나란히 붙은 보도는 해당 단면에서만 넓이를 더한다. 공지로의 가로 녹지는 그대로 둔다.
  const sidewalk=new Set([0,1,4,5,45,46,73,78,79])
  const crossingTrails=[]
  for(const id of [34,36,40,85,87,91]){
   const r=D.roads[id],p=r[1],pad=Math.max(...(r[2].widths||[r[0]]))*.5+.88
   for(let i=1;i<p.length;i++){
    const [a,b]=p[i-1],[c,d]=p[i]
    crossingTrails.push([a,b,c,d,r,i,Math.min(a,c)-pad,Math.max(a,c)+pad,Math.min(b,d)-pad,Math.max(b,d)+pad])
   }
  }
  clearBeds((x,z,h,w=1)=>{
   const source=generated.get(key(x,z))
   if(source===undefined)return false
   const gap=w*.61
   for(const [a,b,c,d,,id,i]of lanes.get(Math.floor(x/24)+','+Math.floor(z/24))||[]){
    if(other.has(id))continue
    const r=D.roads[id],[u,v]=closestPoint(x,z,a,b,c,d)
    const side=sidewalk.has(id)?((x-a)*(d-b)>(z-b)*(c-a)?r[2].left:r[2].right):0
    // 동편 81번처럼 같은 차도에 평행한 띠는 잎끝만 닿는 곳을 유지하고, 교차하는 쪽은 보행 폭까지 연다.
    const reach=id===source&&!side ? .417*w : gap
    if(Math.hypot(x-u,z-v)<laneHalf(r,i,a,b,c,d,u,v)+(side||0)+reach)return true
   }
   for(const [a,b,c,d,r,i,x0,x1,z0,z1]of crossingTrails){
    if(x<x0||x>x1||z<z0||z>z1)continue
    const [u,v]=closestPoint(x,z,a,b,c,d)
    if(Math.hypot(x-u,z-v)<laneHalf(r,i,a,b,c,d,u,v)+gap)return true
   }
   return false
  })
 }

 // 집현관 남쪽은 건물 설계에서 그리는 별도 주차열이다.
 const frontRow=(x,z)=>{
  const u=.9432*(x-107.25)+.3322*(z-8.9),v=.9432*(z-8.9)-.3322*(x-107.25)
  return u> -31.062&&u<22.193&&v>3.7&&v<8.155
 }
 const aprons=[frontRow],extraTrees=[],fields=[]
 land.paved.push((x,z)=>onRoad(x,z,.08)||frontRow(x,z))
 function finish(p,c,x,z,w,h){
  const map=texture(c)
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  const mat=new T.MeshStandardMaterial({map,roughness:.94,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4})
  fields.push({p,material:mat,uv:(a,b)=>[(a-x)/w,1-(b-z)/h]})
 }
 for(const [id,rows] of Object.entries(lots)){
  const p=D.areas[id][1],xs=p.map(a=>a[0]),zs=p.map(a=>a[1]),x=Math.min(...xs),z=Math.min(...zs)
  const w=Math.max(...xs)-x,h=Math.max(...zs)-z,k=(id==="7"||id==="4"||id==="22"||id==="9"||id==="23"||id==="27"||id==="25"||id==="26")?(mobileGraphics?14:23):(mobileGraphics?8:14)
  const c=surface(Math.ceil(w*k),Math.ceil(h*k))
  c.scale(c.canvas.width/w,c.canvas.height/h);c.translate(-x,-z)
  c.fillStyle=id==='4'?'#686a6a':'#565859';c.fillRect(x,z,w,h)
  for(let i=0;i<w*h*6;i++){
   c.fillStyle=i%2?'#ffffff0c':'#15172217'
   c.fillRect(x+(i*.618034%1)*w,z+(i*.754878%1)*h,.1,.085)
  }
  for(const [a,b,u,v,n,d,green=[],far] of rows){
   // 8번은 테니스장 동쪽 6칸과 계단 옆 사선 8칸이다. 항공의 v=17.7m에서 읽은 간격에 맞춘다.
   if(id==='8'&&far){
    const q=gateFrame(18.025,-201,-.3131).at
    c.strokeStyle='#f3f1eb';c.lineWidth=.13;c.beginPath()
    c.moveTo(a,b);c.lineTo(u,v)
    for(const m of [47.35,50.05,52.53,54.85,57.33,59.95,62.43,64.83,67.30]){
     const h=17.25-(m-47.35)*1.25/19.95
     const k=m+1.05*(17.7-h)/4.1
     c.moveTo(...q(k,h));c.lineTo(...q(k-1.05,h+4.1))
    }
    c.stroke();continue
   }
   // 실과관 H115N·W80N. 벽과 주행로의 기준선 길이가 다른 사선 구획이다.
   if(far){
    const [x,z,X,Z]=far
    c.strokeStyle='#f5f2e6';c.lineWidth=.137;c.beginPath()
    c.moveTo(x,z);c.lineTo(X,Z)
    if(id==='10'){c.moveTo(a,b);c.lineTo(u,v)}
    for(let j=0;j<=n;j++){
     c.moveTo(lerp(a,u,j/n),lerp(b,v,j/n))
     c.lineTo(lerp(x,X,j/n),lerp(z,Z,j/n))
    }
    c.stroke()
    continue
   }
   const r=Math.atan2(v-b,u-a),L=Math.hypot(u-a,v-b),s=L/n
   c.save();c.translate(a,b);c.rotate(r)
   c.scale(1,Math.sign(d))
   // 송백관 현관을 비운 주차열. 통로 아스팔트와 칸 안의 투수 블록 경계를 나눈다.
   if(id==='4'){
    c.fillStyle='#a7a187';c.fillRect(0,0,L,d)
    for(let u=.095;u<L;u+=.19)for(let v=.092;v<d;v+=.19){
     c.fillStyle=Math.sin(u*12.7+v*34)>.28?'#697245':'#838052'
     c.fillRect(u-.061,v-.06,.122,.12)
    }
    if(n===1&&s>3.21)wheelchair(c,s/2,Math.min(d-1.254,3.107),2.156)
    if(n===4&&songPlace(a,b)[0]<25){
     c.strokeStyle='#efebe2';c.lineWidth=.104
     c.strokeRect(2.019*s,.247,s*.962,1.784)
    }
    for(let j=0;j<=n;j++){
     c.fillStyle='#9f6a52';c.fillRect(Math.max(0,j*s-.193),0,j===0||j===n?.193:.386,d)
     for(let v=.17;v<d;v+=.24){c.fillStyle='#b68065';c.fillRect(Math.max(0,j*s-.181),v,j===0||j===n?.181:.362,.023)}
    }
    c.fillStyle='#f5f2e6';c.fillRect(0,d-.13,L,.13)
    for(let j=0;j<n;j++)for(const side of [-1,1]){
     const u=(j+.5)*s+side*.69
     const x=a+u*Math.cos(r)-.71*Math.sin(r),z=b+u*Math.sin(r)+.71*Math.cos(r)
     // 두 블록의 높이를 지면에 따로 맞춘다.
     part(x,level(x,z)+.105,z,.65,.161,.165,0x292928,-r)
    }
   }
   // 집현관 뒤편 벽을 향한 네 칸. 반대편에서도 똑바로 읽히도록 좌우 반전을 푼다.
   if(id==='7'&&n===4&&d<0){
    c.fillStyle='#efede8';c.fillRect(0,Math.abs(d)-.093,L,.125)
    c.fillStyle='#efede8';c.font='bold 36px "Apple SD Gothic Neo",sans-serif'
    c.textAlign='center';c.textBaseline='middle'
    for(let j=0;j<n;j++){
     c.save();c.translate((j+.5)*s,3.021);c.scale(-.0256,.042)
     c.fillText('경차',0,0,65);c.restore()
    }
   }
   if(id==='5'&&n===1){
    // W129N. 한 칸 옆 빗금. 깊이 부호가 음수이므로 바닥 그림만 반전을 푼다.
    c.save();c.translate(0,Math.abs(d));c.scale(1,-1)
    wheelchair(c,L/2,2.417,1.707)
    c.strokeStyle='#eeeade';c.lineWidth=.112;c.beginPath()
    c.moveTo(L+.789,0);c.lineTo(L+.789,Math.abs(d))
    for(let j=0;j<6;j++){c.moveTo(L,j*.84);c.lineTo(L+.789,.725+j*.84)}
    c.stroke();c.restore()
   }
   if(id==='5'&&n===2&&d>4.78&&d<4.9){
    // @−26,22 K5는 횡단 바로 북편의 경차 한 면을 보여 준다.
    c.save();c.translate(L-s/2,2.339)
    c.fillStyle='#eae7df';c.font='bold 44px "Apple SD Gothic Neo",sans-serif'
    c.textAlign='center';c.textBaseline='middle'
    for(let j=0;j<2;j++){
     c.save();c.translate(0,-.882+1.664*j);c.scale(.026,.034)
     c.fillText(j?'차':'경',0,0);c.restore()
    }
    c.restore()
   }
   if(id==='21'&&n===11){
    // N0에서 녹색 펜스 서쪽의 두 칸에 검은 정지 블록이 보인다.
    for(const j of [9,10])for(const sign of [-1,1]){
     const dist=(j+.5)*s+sign*.631
     const X=a+dist*Math.cos(r)+.562*Math.sin(r),Z=b+dist*Math.sin(r)-.562*Math.cos(r)
     part(X,level(X,Z)+.087,Z,.686,.127,.155,0x323433,-r)
    }
   }
   // W15N·W23K와 북쪽 테니스 N0. 휠체어 옆 승하차 공간은 별도 칸이 아니다.
   if(id==='6'||id==='8'){
    const depth=Math.abs(d)
    c.fillStyle='#eeede4';c.fillRect(0,depth-.107,L,.115)
    if(id==='6'&&n===1||id==='8'&&n===6){
     const gym=id==='6',left=gym?L-.90:L,width=gym?.90:.98
     c.strokeStyle='#f0eee6';c.lineWidth=.122
     c.save();c.beginPath();c.rect(left,0,width,depth);c.clip()
     c.beginPath()
     for(let i=0;i<9;i++){c.moveTo(left-.048,i*.706+.15);c.lineTo(left+width+.048,i*.706-.501)}
     c.stroke();c.restore()
     c.strokeRect(left,.028,width,depth-.086)
     c.save();c.translate(gym?left/2:L-s/2,depth/2)
     if(!gym)c.scale(-1,1)
     wheelchair(c,0,0,gym?1.791:1.855)
     c.restore()
    }
   }
   if(id==='5'||id==='21'||id==='13'){c.fillStyle='#ecebe4';c.fillRect(0,Math.abs(d)-.092,L,.096)}
   if(id==='10'&&n===2){
    c.fillStyle='#f5f2e6';c.font='bold 30px sans-serif'
    c.textAlign='center';c.textBaseline='middle'
    for(const j of [0,1])for(const [i,ch]of ['경','차'].entries()){
     c.save();c.translate((j+.5)*s,-2.048+i*1.217);c.scale(.029,-.041)
     c.fillText(ch,0,0);c.restore()
    }
   }
   if(id==='10') {c.fillStyle='#eeeade';c.fillRect(0,Math.abs(d)-.102,L,.129)}
   if(id==='12'){
    c.fillStyle='#e8e7e0';c.fillRect(0,Math.abs(d)-.096,L,.102)
    for(let j=0;j<n;j++)for(const side of [-1,1]){
     const t=(j+.5)*s+side*.703,dep=Math.sign(d)*.56
     const X=a+t*Math.cos(r)-dep*Math.sin(r),Z=b+t*Math.sin(r)+dep*Math.cos(r)
     const h=level(X,Z)
     part(X,h+.083,Z,.724,.132,.168,0x333538,-r)
     part(X,h+.214,Z,.165,.018,.116,0xcaa53e,-r)
    }
   }
   if(id==='27'){
    // 차양 쪽 빗금과 실제 주차공간을 분리한다. 표지 그림의 중심은 항공의 흰색 외곽으로 읽었다.
    c.strokeStyle='#efece3';c.lineWidth=.117
    c.beginPath();c.moveTo(0,d-.051);c.lineTo(L,d-.051);c.stroke()
    if(n===1){
     const side=1.185
     c.save();c.beginPath();c.rect(0,0,side,d);c.clip()
     c.beginPath()
     for(let j=-1;j<=8;j++){c.moveTo(0,j*.751);c.lineTo(side,j*.751-.823)}
     c.stroke();c.restore()
     c.beginPath();c.moveTo(side,.018);c.lineTo(side,d);c.stroke()
     wheelchair(c,3.168,2.413,1.738)
    }
   }
   // 홍익관 뒤 위쪽 주차열. P000·001·007·008K의 줄 끝과 사선 두 줄, 중앙은 다리로 가는 통로다.
   if(id==='22'){
    const dia=n===6?.974:1.011
    c.lineWidth=.137;c.strokeStyle='#f5f2e6'
    c.strokeRect(L,0,dia,Math.abs(d))
    c.save()
    c.beginPath();c.rect(L,0,dia,Math.abs(d));c.clip()
    for(let i=0;i<8;i++){
     c.beginPath();c.moveTo(L,.837*i-.734);c.lineTo(L+dia,.837*i+.045);c.stroke()
    }
    c.restore()
   }
   if(id==='9'&&n===1){
    c.fillStyle='#1e7c93';c.fillRect(.17,.152,L-.33,4.189)
    wheelchair(c,L/2,2.532,1.82)
   }
   for(const j of green){
    c.fillStyle='#437c68';c.fillRect(j*s,0,s,Math.abs(d))
    // 항공의 녹색 충전면. 충전기 한 대가 두 면을 나누는 세부는 추정이다.
    c.save();c.translate((j+.5)*s,2.719)
    c.fillStyle='#c7e6d2';c.beginPath()
    for(const [u,v]of [[.374,-.877],[-.088,-.131],[.426,-.131],[-.356,.921],[-.031,.112],[-.451,.112]])c.lineTo(u,v)
    c.fill();c.restore()
    if(j%2===0&&id==='12'){
     const g=gateFrame(a+(j+1)*s*Math.cos(r),b+(j+1)*s*Math.sin(r),-r+Math.PI)
     // N4 적주색 두 대와 낮은 보호대. 서측 네 녹색 면의 기기 사양과 배선은 추정한다.
     g.put(0,-.254,.084,.519,.119,.431,0x999992)
     g.put(0,-.248,.196,.383,1.417,.274,0xa53e34)
     g.put(0,-.074,.697,.344,.809,.069,0x343d40)
     g.put(0,-.032,1.159,.269,.219,.032,0x699191)
     g.put(0,-.2,1.577,.444,.112,.334,0xab4736)
     for(const side of [-1,1]){
      for(const h of [-.421,.088])g.put(side*.553,h,.083,.047,.654,.047,0xa7a9a4,pole)
      g.put(side*.553,-.167,.702,.047,.048,.564,0xb3b3ac,plain)
     }
     if(j===6){
      g.put(-1.171,-.537,.082,.873,.164,.524,0x95948f)
      g.put(-1.171,-.548,.231,.763,1.054,.397,0xa3a4a0)
      g.put(-1.171,-.545,1.281,.813,.045,.453,0x7a8381)
      g.put(-1.171,-.344,.299,.688,.931,.022,0xc1c1b8)
      g.put(-.906,-.322,.661,.027,.195,.032,0x656862)
     }
     for(const side of [-1,1])for(let b=0;b<8;b++){
      const t=b/8,d=(b+1)/8
      g.bar([side*(.241+.109*Math.sin(6.28*t)),.079,1.082-.705*Math.sin(t*3.14)],[side*(.241+.109*Math.sin(6.28*d)),.079,1.082-.705*Math.sin(d*3.14)],.037,0x242b29)
     }
    }
   }
   c.strokeStyle='#f5f2e6';c.lineWidth=.14;c.beginPath()
   if(id==='5'&&n===14){
    const start=j=>j>=5&&j<=9?.135:0
    for(let j=0;j<n;j++){
     const p=Math.max(start(j),start(j+1))
     c.moveTo(s*j,p);c.lineTo(s*(j+1),p)
    }
    for(let j=0;j<=n;j++){c.moveTo(s*j,start(j));c.lineTo(s*j,d)}
   }else{
    c.moveTo(0,0);c.lineTo(L,0)
    for(let j=0;j<=n;j++){c.moveTo(s*j,0);c.lineTo(s*j,Math.abs(d))}
   }
   c.stroke();c.restore()
  }
  if(id==='23'){
   // 후문으로 가는 통로는 비우고 양쪽 주행로 끝에서 V자로 오므린다.
   c.beginPath();c.moveTo(...rows[0][7].slice(2));c.lineTo(135.405,-109.941)
   c.lineTo(...rows[1][7].slice(0,2));c.stroke()
  }
  finish(p,c,x,z,w,h)
  const covers=(a,b)=>a>x-.48&&a<x+w+.48&&b>z-.48&&b<z+h+.48&&(inside(p,a,b)||edgeDistance(p,a,b)<.46)
  clearBeds(covers);land.paved.push(covers);aprons.push(covers)
 }
 // 일체로 계산해야 할 포장 경계는 주차면과 마당이 등록된 뒤 조립한다.
 const buildStreets=streets
 streets=scope=>{
  const group=buildStreets(scope)
  if(scope)return group
  // 정류장 진입선에는 공지로의 연속 백선이 끝나고 별도 도색한 점선이 시작된다.
  const sideMark=group.children.find(m=>m.material?.polygonOffsetFactor===-4).geometry
  const edgePoints=sideMark.attributes.position,whiteLine=[]
  const streetAxis=local(-269.3,-3.6,-.927)
  // 횡단 보도와 감속 포장의 바깥에서 차선이 끝난다. 도료 아래 도로와 보행면은 유지한다.
  const stops=cnueCrossings.filter(t=>t.car).map(({p})=>{
   const X=p.map(v=>v[0]),Z=p.map(v=>v[1])
   return {p,l:Math.min(...X),r:Math.max(...X),b:Math.min(...Z),t:Math.max(...Z)}
  })
  const inPaint=(x,z)=>{
   for(const q of stops)if(x>q.l&&x<q.r&&z>q.b&&z<q.t&&inside(q.p,x,z))return true
   return false
  }
  for(let i=0;i<edgePoints.count;i+=6){
   let x=0,z=0
   for(let j=0;j<6;j++){x+=edgePoints.getX(i+j);z+=edgePoints.getZ(i+j)}
   if(inPaint(x/6,z/6))continue
   const [u,v]=streetAxis(x/6,z/6)
   if(u>117.867&&u<159.304&&v< -5.162&&v> -6.811)continue
   for(let j=0;j<6;j++)whiteLine.push(i+j)
  }
  sideMark.setIndex(whiteLine)
  // 미술관에서 내려오는 황색 단선은 소방차 구획 앞에서 끊긴다. 길 자체와 횡단부를 자르지 않는다.
  const center=group.children.filter(m=>m.material?.polygonOffsetFactor===-4)[1].geometry
  const line=center.attributes.position,keepLine=[],east=local(133.1099,-167.7647,1.099323)
  for(let i=0;i<line.count;i+=6){
   const x=(line.getX(i)+line.getX(i+4))*.5,z=(line.getZ(i)+line.getZ(i+4))*.5
   const [u,v]=east(x,z)
   if(inPaint(x,z))continue
   if(u> -14.97&&u<19.168&&v>7.62&&v<13.609)continue
   for(let j=0;j<6;j++)keepLine.push(i+j)
  }
  center.setIndex(keepLine)
  const decks=group.children.filter(m=>m.material===parkingSurface.mat)
  let j=0
  D.areas.forEach(([kind],i)=>{
   if(kind!=='parking')return
   const deck=decks[j++]
   if(lots[i]&&deck){group.remove(deck);deck.geometry.dispose()}
  })
  const lower=(x,z)=>inMouth(x,z)||atFork(x,z)||atUnion(x,z)||libraryDrive(x,z)||artNotch(x,z)||stopBay(x,z)
  const flags=[]
  function sill(n,j,begin,end,left,right,skew=0){
   const [,pts]=D.roads[n],[x,z]=pts[j],[u,v]=pts[j+1],L=Math.hypot(u-x,v-z)
   const at=(s,t)=>[x+((s+t*skew)*(u-x)-t*(v-z))/L,z+((s+t*skew)*(v-z)+t*(u-x))/L]
   flags.push([at(begin,-left),at(end,-left),at(end,right),at(begin,right)])
  }
  // 사진으로 대조한 횡단부와 계단 앞의 짧은 포장은 띠가 닿지 않는 틈에만 둔다.
  // 21번 남단의 두 연석이 끝나는 곳부터 0번의 본 보도까지 밝은 블록을 비스듬히 잇는다.
  sill(21,4,4.213,9.557,1.708,1.775,.391)
  sill(25,6,2.081,2.697,.717,.72,.041)
  sill(40,0,-.312,.443,.918,.963,-.206)
  sill(40,3,3.473,4.126,.96,1.082,.131)
  sill(42,0,1.202,1.932,1.286,1.163,.042)
  sill(43,1,-.601,.607,1.25,1.296,-.171)
  sill(72,1,.19,.863,1.246,1.242)
  sill(72,4,.064,.841,1.29,1.236,.109)
  sill(85,0,1.911,2.832,1.292,1.317,-.167)
  sill(85,7,1.711,2.496,1.271,1.254,-.057)
  for(const p of cnueYards)fields.push({p})
  makePavement(group,fields,flags,lower,ramps,aprons)
  return group
 }
 // 공지로 교점에서 교내로 들어간 거리를 d, 오른쪽 거리를 u로 쓴다.
 const gate=gateFrame(-131.5,180.1,-.8134)
 let artNotch=()=>false,stopBay=()=>false
 const local=(x,z,r)=>{
  const a=Math.cos(r),b=Math.sin(r)
  return (X,Z)=>[(X-x)*a-(Z-z)*b,(X-x)*b+(Z-z)*a]
 }
 // 실과관 남쪽 보행 띠와 차도 사이에는 연석이 없다.
 const [west,,,east]=D.buildings[13][2]
 const lab=local(east[0],east[1],-Math.atan2(west[1]-east[1],west[0]-east[0]))
 aprons.push((x,z)=>{
  if(x<94||x>153||z< -98||z> -67)return false
  const [u,v]=lab(x,z)
  return u> -2&&u<58&&v< -4.135&&v> -7.519
 })
 const toGate=local(-131.5,180.1,-.8134)
 const inMouth=(x,z)=>{
  if(Math.abs(x+131.5)>35||Math.abs(z-180)>35)return false
  const [u,v]=toGate(x,z),d=-v+.118*u
  return d>4.2&&d<7.014&&u> -18.651&&u<16.782
 }
 aprons.push((x,z)=>{
  if(Math.abs(x+131.5)>36||Math.abs(z-180)>36)return false
  const [u,v]=toGate(x,z)
  return -v+.118*u>4.218&&-v<(u<0?24.695:23.707)&&u> -18.621&&u<16.788
 })
 land.paved.push(inMouth);clearBeds(inMouth)
 // 위성지도에 맞춰 넓어진 양측 회전 차로와 석주 앞 붉은 보도. 세부 반경·사선 간격은 추정.
 function paintedMap(c){
  const m=texture(c)
  m.wrapS=m.wrapT=T.ClampToEdgeWrapping
  return m
 }
 function patch(points,c,h,uv,step=1.1){
  const map=paintedMap(c)
  const mat=new T.MeshStandardMaterial({map,roughness:.94,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5})
  const m=drape(points,h,step,mat,uv)
  model.add(m)
  return m
 }
 // 2·@-124,138 항공, E1-0 양사·H172N·E7-10N. 두 곡선, 좁아지는 바깥 사선과 별도 출구 유도선.
 // 대기공간과 실제 차로를 한 경계에서 나눈다. 색·줄눈·연석의 작은 간격은 추정이다.
 const world=([u,d])=>gate.at(u,-d)
 const gateAxis=d=>d<24?.902:d<39?.902-(d-24)*.0108:d<50?.74-(d-39)*.0243:Math.max(0,.473-(d-50)*.03594)
 const gateEdge=[
  [[-18.619,8.917],[-18.45,10.842],[-18.107,12.226],[-17.183,14.816],[-15.944,17.518],[-14.978,18.792],[-13.813,20.011],[-11.638,21.864],[-9.061,23.298],[-7.092,24.217],[-5.529,24.694],[-5.549,30.293],[-5.561,35.267],[-5.568,37.865]],
  [[16.797,4.761],[17.141,7.76],[16.701,9.42],[16.054,11.622],[14.737,15.321],[13.54,17.918],[12.098,19.843],[10.375,21.636],[8.417,23.113],[7.233,23.707],[7.149,30.21],[7.112,34.929],[7.058,37.865]]
 ]
 const mouth=[...gateEdge[0].slice().reverse(),...gateEdge[1]].map(world)
 reservePaving(mouth)
 const uvGate=(x,z)=>{const [u,v]=toGate(x,z);return [(u+24)/52,(-v-3)/41]}
 const asphalt=surface(1248,984),brick=surface(1248,984)
 for(const [c,base] of [[asphalt,'#56585c'],[brick,'#886457']]){
  c.setTransform(24,0,0,-24,576,1056)
  c.fillStyle=base;c.fillRect(-24,3,52,41)
  c.lineJoin='round'
 }
 function entryLine(c,p,w,color,loop=false){
  c.beginPath();c.moveTo(...p[0])
  for(let j=1;j<p.length;j++)c.lineTo(...p[j])
  if(loop)c.closePath()
  c.strokeStyle=color;c.lineWidth=w;c.stroke()
 }
 const entryWhite='#f0eee4',gold='#ebbb43'
 for(let i=0;i<18031;i++){
  asphalt.fillStyle=i%2?'#191b201c':'#d3d4d11b'
  asphalt.fillRect(37.9*(i*.754877666%1)-18.95,4+38*(i*.618034%1),.043,.046)
 }
 for(let i=0;i<167;i++)for(let j=-1;j<222;j++){
  const u=-24+.236*(j+i%2*.5),d=3+i*.249
  if(u> -5.4&&u<7||d<19&&u> -13&&u<12)continue
  const k=Math.abs(Math.round(Math.sin(i*123.053-j*65.117)*11977))%5
  const gray=u<0?d>35.511+.331*(u+5.318)-.016*(u+5.318)**2:d>33.712-.297*(u-7.092)-.026*(u-7.092)**2
  brick.fillStyle=gray?['#afa298','#a4978e','#a7968e','#ab9e96','#a59890'][k]:['#ac756b','#bb8172','#ad7465','#9c746b','#a46a61'][k]
  brick.fillRect(u,d,.224,.237)
 }
 const walkEdges=[
  [[-5.569,40.13],[-8.541,40.13],[-9.294,37.526],[-11.897,35.392],[-15.792,33.585],[-17.221,31.722],[-18.704,29.512],[-17.229,27.323],[-16.277,26.059],[-17.872,22.706],[-20.536,19.018],[-22.54,15.447],[-23.789,12.177],[-23.969,9.518]],
  [[6.916,42.334],[11.962,42.334],[14.731,40.422],[16.751,39.87],[18.426,36.27],[19.334,32.929],[23.965,28.994],[20.335,25.14],[21.14,23.322],[22.087,19.62],[22.411,15.596],[23.264,12.197],[25.504,9.437],[26.189,7.267],[26.212,3.526]]
 ]
 const walks=gateEdge.map((p,i)=>[...p,...walkEdges[i]].map(world))
 for(const path of walks)reservePaving(path)
 cnueTiles.push({patches:walks,c:brick,h:.143,uv:uvGate,first:true})
 for(const [i,path] of gateEdge.entries()){
  const s=i?1:-1
  entryLine(asphalt,path.map(([u,d])=>[u-s*.193,d-.074]),.114,entryWhite)
  entryLine(brick,path,.397,'#d6d3c7')
 }
 // 경비실 항공과 양쪽 N0. 운동장 쪽의 두 원호와 경비실 안팎의 두 띠가 각기 다른 지점에서 끝난다.
 // 석주 사이에 별도 직사각형을 올리면 보행 유도선과 차도까지 가려진다. 같은 벽돌면에 이어 그린다.
 const arc=(w,a,b,c,d)=>{
  brick.beginPath()
  brick.moveTo(...a)
  brick.bezierCurveTo(...b,...c,...d)
  brick.strokeStyle='#d8d2c4'
  brick.lineWidth=w
  brick.stroke()
 }
 arc(.349,[-22.341,15.028],[-16.672,23.659],[-12.071,28.983],[-5.498,31.206])
 arc(.322,[-18.863,28.214],[-15.217,31.216],[-10.212,33.672],[-5.318,35.532])
 arc(.349,[25.676,9.042],[23.615,17.714],[18.855,24.438],[13.394,28.296])
 arc(.337,[20.539,25.13],[16.398,29.196],[11.657,32.325],[7.092,33.712])
 // 2 N0의 노란 점자 띠와 H172N의 반대편 대기선. 통로가 가림벽을 관통하는 한 곳만 안내띠로 잇는다.
 const tactile=[
  [[-5.854,29.196],[-7.43,29.196],[-7.522,40.133]],
  [[7.504,29.197],[10.163,29.197],[10.163,39.116],[9.033,42.335]],
  [[10.16,33.761],[15.18,33.794],[15.957,33.87],[17.231,34.684],[17.789,35.002]]
 ]
 for(const line of tactile){
  entryLine(brick,line,.328,'#d99f33')
  for(let i=1;i<line.length;i++){
   const [a,b]=line[i-1],[x,z]=line[i],len=Math.hypot(x-a,z-b)
   for(const t of [-.095,.005,.105])entryLine(brick,[line[i-1],line[i]].map(([u,d])=>[u+t*(z-b)/len,d-t*(x-a)/len]),.033,'#f8c75e')
  }
 }
 for(const u of [-5.918,7.574]){
  brick.fillStyle='#d69d30';brick.fillRect(u-.317,28.435,.634,1.52)
  for(let i=0;i<6;i++)for(let j=0;j<15;j++){
   brick.fillStyle='#ffd373';brick.fillRect(u-.267+.099*i,28.466+.101*j,.049,.051)
  }
 }
 function entryHatch(p,dx,dy,beg,end,step){
  entryLine(asphalt,p,.153,gold,true)
  asphalt.save();asphalt.clip()
  for(let d=beg;d<end;d+=step)entryLine(asphalt,[[p[0][0],d],[p[0][0]+dx,d+dy]],.154,gold)
  asphalt.restore()
 }
 entryHatch([[-18.28,9.13],[-17.553,12.725],[-16.868,14.671],[-15.48,17.35],[-13.595,19.664],[-11.415,21.518],[-8.875,22.977],[-6.008,24.111],[-6.026,22.681]],13.21,-3.452,9,29,1.11)
 entryHatch([[-11.771,8.125],[-3.611,18.825],[-3.527,7.091]],10,-4.312,6,25,1.086)
 entryHatch([[7.41,23.081],[9.504,21.862],[11.757,19.644],[13.191,17.757],[14.418,15.271],[15.729,11.45],[16.721,7.586],[16.517,5.254],[15.145,6.383],[9.282,14.374]],11.2,-4.435,5,28,1.078)
 entryLine(asphalt,[[-3.424,7.131],[-3.424,18.921],[-3.453,21.541]],.126,gold)
 for(const s of [-1,1]){
  for(const [a,b] of [[10.886,26.504],[31.842,37.865]])entryLine(asphalt,[[gateAxis(a)+.199*s,a],[gateAxis(b)+.199*s,b]],.142,gold)
  for(const [a,b] of [[20.744,26.426],[31.867,35.821]])entryLine(asphalt,[[gateAxis(a)+s*3.161,a],[gateAxis(b)+s*3.161,b]],.115,entryWhite)
 }
 entryLine(asphalt,[[-3.108,11.422],[.616,11.422]],.328,entryWhite)
 entryLine(asphalt,[[1.153,24.058],[7.111,23.837]],.331,entryWhite)
 entryLine(asphalt,[[-5.369,35.138],[.521,35.023]],.336,entryWhite)
 // 횡단 13쌍은 평면 백색, 4.025 m 뒤의 별도 노란 사선은 높여서 변형한다.
 asphalt.fillStyle=entryWhite
 for(let i=0;i<13;i++)for(const d of [26.589,29.301])asphalt.fillRect(-4.707+i*.924,d,.448,2.449)
 for(const s of [-1,1])for(const d of [28.478,29.759]){
  asphalt.save();asphalt.translate(s<0?-5.161:6.884,d);asphalt.scale((d<29?s:-s),1)
  asphalt.beginPath();asphalt.moveTo(.204,0);asphalt.lineTo(-.094,.179);asphalt.lineTo(-.094,-.181);asphalt.fill()
  asphalt.fillRect(-.31,-.059,.271,.118);asphalt.restore()
 }
 const raised=[[-5.568,37.865],[7.058,37.865],[6.913,41.89],[-5.571,41.89]].map(world)
 asphalt.fillStyle='#ece5d2';asphalt.fillRect(-6,37.866,14,4.026)
 asphalt.save();asphalt.translate(.732,39.878);asphalt.transform(1,0,.465,1,0,0)
 asphalt.fillStyle='#e2b543'
 for(let i=-8;i<=8;i++)asphalt.fillRect(i*1.016,-2.008,.504,4.025)
 asphalt.restore()
 const gateMap=paintedMap(asphalt)
 cnueCrossings.push({p:mouth,car:true,map:gateMap,base:.096,uv:uvGate})
 cnueCrossings.push({p:raised,car:true,map:gateMap,base:.096,uv:uvGate,height:(x,z)=>level(x,z)+.096+.094*Math.max(0,1-((toGate(x,z)[1]+39.878)/2.0125)**2)})
 // 경계 곡선에서는 기존 직선 연석을 끊고, 인도 포장 바깥에만 자른 화강석을 잇는다.
 for(const [i,path] of gateEdge.entries()){
  for(let j=1;j<(i?10:11);j++){
   const [a,b]=path[j-1],[c,d]=path[j],len=Math.hypot(c-a,d-b),n=Math.ceil(len/1.008)
   for(let k=0;k<n;k++){
    const [x,z]=world([lerp(a,c,(k+.5)/n),lerp(b,d,(k+.5)/n)])
    part(x,level(x,z)+.07,z,len/n-.012,.16,.161,0xc3c1b8,gate.r+Math.atan2(d-b,c-a),plain)
   }
  }
 }
 for(const [u,d] of [[-3.448,7.753],[-3.435,11.262],[-3.424,15.413],[-3.45,18.804],...[11.547,13.862,16.111,18.436,20.712,23.155,25.474,32.443,34.071].map(t=>[gateAxis(t),t])]){
  const [x,z]=world([u,d]),y=level(x,z)
  part(x,y+.096,z,.227,.049,.227,0x984624,0,pole)
  part(x,y+.139,z,.102,.601,.102,0xd8622b,0,pole)
  for(const h of [.476,.631])part(x,y+h,z,.111,.073,.111,pale,0,pole)
 }
 // 횡단부와 보도 끝을 같은 좌표로 낮춘다. 붉은 부분은 접근 경사, 중앙은 회색이다.
 const ramps=[]
 function crossing(x,z,angle,w,type='white',skew=0){
  const hump=type==='hump',paired=type==='paired',red=type==='red'||paired,side=type==='side'||type==='diagonal'
  const h=hump?3.5:paired?8.32:red?8.6:side?3.1:6.6
  const g=gateFrame(x,z,angle),uv=local(x,z,angle),c=surface(384,224)
  c.scale(384/w,224/h);c.translate(w/2,h/2)
  c.fillStyle=hump?'#eae4d1':'#56595e';c.fillRect(-w/2,-h/2,w,h)
  if(hump){
   c.fillStyle='#e4b846';c.transform(1,0,-.47,1,0,0)
   for(let i=-w;i<w;i+=1.06)c.fillRect(i,-2,.53,4)
  }else if(paired){
   // W10·12K와 @181,-72 K0·N0, 1 N6. 중앙 틈, 양쪽의 바랜 붉은 도막과 삼각형 두 쌍.
   ramps.push({x,z,uv,w,h,skew})
   for(const d of [-1,1]){
    c.save();c.scale(d,d)
    c.fillStyle='#a9594a';c.fillRect(-w/2,2.046,w,1.992)
    c.fillStyle='#975445';c.fillRect(-w/2,1.962,w,.15)
    c.fillStyle='#747171';c.fillRect(-w/2,1.937,w,.057)
    c.fillStyle='#eeede3'
    for(const u of [w*.124,w*.351]){
     c.beginPath();c.moveTo(u-.529,3.661);c.lineTo(u+.531,3.661);c.lineTo(u,2.335);c.fill()
    }
    for(let i=0;i<8;i++)c.fillRect((i-3.5)*w/8-.224,.198,.448,1.694)
    c.restore()
   }
   c.fillStyle='rgba(166,92,77,.58)';c.fillRect(-1.784,-.198,3.6,.396)
  }else{
   ramps.push({x,z,uv,w,h,skew})
   for(const dir of [1,-1]){
    c.save();c.scale(dir,dir)
    if(type==='yield'){
     c.fillStyle='#f2f0e6'
     for(const u of [.88,2.53]){
      c.beginPath();c.moveTo(u-.44,2.49);c.lineTo(u+.44,2.49);c.lineTo(u,1.67);c.fill()
     }
    }
    if(red){
     c.fillStyle='#aa5347';c.fillRect(-w/2,1.65,w,1.62)
     c.fillStyle='#efece1'
     for(const u of (w>9?[w*.125,w*.375]:[w*.25])){
      c.beginPath();c.moveTo(u-.51,3.05);c.lineTo(u+.51,3.05);c.lineTo(u,1.91);c.fill()
     }
    }
    c.fillStyle='#f2f0e6'
    if(!side)c.fillRect(.12,h/2-.55,w/2-.12,.34)
    c.restore()
   }
   const n=Math.round(w/.88),length=side?2.67:3.04
   c.fillStyle='#f1efe6'
   for(let i=0;i<n;i++)c.fillRect((i-(n-1)/2)*w/n-.224,-length/2,.448,length)
  }
  const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>g.at(a*w/2,b*h/2+skew*a*w/2))
  const height=(X,Z)=>{
   const v=Math.abs(uv(X,Z)[1])
   return level(X,Z)+.096+(hump?.094*Math.max(0,1-(v/1.75)**2):.077*clamp(paired?(4.04-v)/1.99:(3.27-v)/1.62,0,1))
  }
  cnueCrossings.unshift({p,car:true,map:paintedMap(c),base:type==='diagonal'?.113:.096,height:hump||red?height:null,uv:(X,Z)=>{
   const [u,v]=uv(X,Z);return [.5+u/w,.5-(v-skew*u)/h]
  }})
 }
 // 정문 중심축. 거리는 공지로 교점부터의 m. 삼거리 뒤는 복선과 점선이 이어진다.
 const [crossX,crossZ]=world([.824,29.171])
 ramps.push({x:crossX,z:crossZ,uv:local(crossX,crossZ,gate.r),w:12.684,h:5.161,skew:0})
 const mainCross=[[80,'red'],[131,'red'],[198,'hump']]
 for(const side of [-1,1]){
  for(let v=52.1;v<192;v+=8.1){
   if(mainCross.some(([d])=>Math.abs(d-v-1.9)<6.5))continue
   ribbon([world([side*2.91+gateAxis(v),v]),world([side*2.91+gateAxis(v+3.8),v+3.8])],.13,.119,0xf1efe7,model,false)
  }
 }
 for(const [d,t] of mainCross)crossing(...gate.at(0,-d),-.8134,11.51,t)
 // 거리뷰에서 확인한 정문 차단기, 중앙 분리봉, 노란 보도 유도선.
 // 차단봉의 길이와 기계함 간격은 추정이다.
 const steel=0x384044
 const put=(u,d,y,w,h,l,color,geo=cube)=>{
  const [x,z]=gate.at(u,-d)
  part(x,level(x,z)+y,z,w,h,l,color,-.8134,geo)
 }
 // I143K와 I190N. 중앙 기초, 앞뒤의 검은 인식기와 별개인 파란 함체, 짧은 팔과 흰 차단봉
 // @-124,138 K0. 감속부 뒤 낮은 콘크리트 중앙댐은 옆 차로와 다른 높이를 갖는다.
 const islandAt=(u,d)=>world([gateAxis(d)+u,d])
 const curbSide=[islandAt(-.512,42.624),islandAt(-.565,49.677),islandAt(.548,49.714),islandAt(.511,42.626)]
 cnueCrossings.push({p:curbSide,car:true,color:0xc8bfaa,base:.228})
 for(const k of [-1,1])for(let t=42.928;t<=49.684;t+=.636)put(gateAxis(t)+k*.523,t,.085,.111,.167,.633,0xc6c5ba,plain)
 for(const d of [42.641,49.68]){
  put(gateAxis(d),d,.092,1.071,.151,.133,0x8b8d87,plain)
  put(gateAxis(d),d,.099,1.048,.166,.402,0xb8aba0,pole)
 }
 for(const side of [-1,1]){
  const d=side===1?47.311:43.074,u=side===1?7.104:gateAxis(d)-.261
  put(u,d,.202,.485,1.081,.428,0x17488c,plain)
  put(u,d,1.277,.535,.09,.462,0x212b39,plain)
  put(u,d-side*.224,1.026,.334,.234,.024,0x192632,plain)
  put(u,d-side*.243,1.137,.17,.034,.014,0x79b4b4,plain)
  put(u-.247,d,1.053,.13,.221,.229,0x585b5e,pole)
  for(let i=0;i<12;i++){
   put(u-.486-i*.369,d,1.125,.373,.109,.079,0xe7e5dc,plain)
   if(i%2===0)put(u-.489-i*.369,d-side*.043,1.139,.261,.077,.018,0xae3931,plain)
  }
  put(u,d-side*.231,.403,.285,.549,.022,0xd2a72f,plain)
  for(const t of [.446,.627,.813])put(u,d-side*.247,t,.215,.026,.013,0x262933,plain)
  if(side>0)standFoot(gate,u,-d,.492,.454,1.37)
  const a=side>0?45.673:44.541
  ribbon([islandAt(side*.722,a),islandAt(side*5.872,a)],.326,.126,0xf1eee0,model,false)
 }
 for(const [u,d,s] of [[7.149,46.732,1],[.863,45.809,1],[.32,44.471,-1]]){
  if(u>5)standFoot(gate,u,-d,.27,.256,1.831)
  put(u,d,.168,.266,1.261,.249,0x343e4b,plain)
  put(u,d,1.434,.175,.177,.184,0x1d2430,plain)
  put(u,d,1.61,.319,.211,.411,0x252f3e,plain)
  put(u,d-s*.189,1.624,.276,.151,.062,0x0c1724,plain)
  put(u,d-s*.244,1.779,.318,.029,.171,0x8f9291,plain)
  put(u,d-s*.224,1.684,.072,.043,.023,0x7995a2,plain)
 }
 for(const [u,d]of [[7.577,42.728],[7.494,45.024]]){
  standFoot(gate,u,-d,.514,.556,.824)
  put(u,d,.228,.509,.544,.548,0xb1afa9)
  put(u,d,.748,.455,.066,.473,0xe1c873)
 }
 for(const [u,d]of [[.755,35.684],[-4.938,50.998]]){
  const m=gateFrame(...gate.at(u,-d),gate.r)
  for(const t of [-1,1])for(const side of [-1,1])m.bar([t*.392,side*.36,.102],[t*.392,0,1.142],.04,0x8b8c87)
  m.put(0,.113,.284,.821,.88,.048,0xe6e6e1,plain)
  m.put(0,.15,.281,.831,.172,.052,0x315d88,plain)
  noticeFace(m,0,.163,.852,.567,.566,(c,w,h)=>{
   c.strokeStyle='#b93932';c.lineWidth=w*.119;c.beginPath();c.arc(w/2,h/2,w*.436,0,Math.PI*2);c.stroke()
   c.fillStyle='#222832';c.textAlign='center';c.textBaseline='middle';c.font='bold '+Math.round(w*.282)+'px sans-serif';c.fillText('P',w/2,h/2)
   c.beginPath();c.moveTo(w*.18,h*.18);c.lineTo(w*.81,h*.81);c.stroke()
  })
 }
 // 횡단 사이의 주행 방향과 마름모 표식, 안내막을 거는 프레임 및 두 갈래 보행등
 for(const u of [-1.61,1.557]){
  const d=u>0?66.76:94.235
  ribbon([[u,d-1.89],[u-.831,d],[u,d+1.89],[u+.831,d]].map(([a,b])=>gate.at(a,-b)),.136,.121,0xf0ede3,model)
 }
 for(const d of [49.407,77.293]){
  const f=gateFrame(...gate.at(d<60?7.181:6.398,-d),gate.r+Math.PI*.5)
  f.put(0,0,0,.21,.349,.213,0xa8a7a2,pole)
  f.put(0,0,.29,.113,3.842,.113,0x898e8e,pole)
  for(const s of [-1,1]){
   f.bar([0,0,4.09],[s*.369,0,4.37],.079,0x868d8b)
   f.bar([s*.355,0,4.371],[s*.751,0,4.31],.074,0x868d8b)
   f.put(s*.722,0,4.02,.381,.159,.381,0xd9d8ce,pole)
   f.put(s*.722,0,4.176,.431,.147,.431,0x757d80,pole)
  }
 }
 const archPost=gateFrame(...gate.at(7.026,-53.671),gate.r-Math.PI*.5)
 for(const u of [-3.427,3.427])archPost.put(u,0,0,.104,4.297,.108,0xb4b9b7,pole)
 for(const y of [3.655,4.269])archPost.put(0,0,y,6.928,.059,.072,0xaab1ae,plain)
 archPost.put(0,.022,3.709,6.789,.495,.043,0xd2d2c7,plain)

 for(let d=50.396;d<=74;d+=1.91){
  put(gateAxis(d),d,.08,.19,.06,.19,steel,pole)
  put(gateAxis(d),d,.14,.112,.76,.112,0xd96a2b,pole)
  for(const y of [.58,.76])put(gateAxis(d),d,y,.118,.082,.118,0xf5eade,pole)
 }
 for(const u of [-5.011,-3.772]){
  put(u,43.231,.09,.36,.07,.36,0xc05e2f,plain)
  for(let k=0;k<7;k++)put(u,43.231,.15+.085*k,.29-.026*k,.087,.29-.026*k,k===4?0xe9e6dc:0xe47731,pole)
 }
 // 유도 블록은 진입 통로에서 끊고, 횡단 대기 지점에 점형 블록을 둔다.
 function guide(p){
  ribbon(p,.31,.237,0xe0af43,model,false)
  for(let j=1;j<p.length;j++){
   const [x,z]=p[j-1],[a,b]=p[j],len=Math.hypot(a-x,b-z)
   const g=gateFrame(x,z,Math.atan2(a-x,b-z))
   for(let i=0;i<len;i+=1.5)for(const u of [-.104,-.035,.035,.104]){
    const l=Math.min(1.5,len-i),[X,Z]=g.at(u,i+l/2)
    if(l<.02)continue
    part(X,level(X,Z)+.238,Z,.026,.008,l-.012,0xefbe50,g.r)
   }
  }
 }
 function warning(g,u,v){
  for(let k=-2;k<=2;k++)for(const side of [-1,1]){
   const [x,z]=g.at(u+.15*side,v+k*.3),y=level(x,z)+.14+.09*clamp(Math.abs(u+.15*side)-6.18,0,1)
   part(x,y,z,.296,.017,.296,0xe7ae35,g.r)
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
    const [a,b]=g.at(u+.15*side+i*.085,v+k*.3+j*.085)
    part(a,y+.016,b,.038,.011,.038,0xf6cb66,0,pole)
   }
  }
 }
 for(const side of [-1,1]){
  const u=side*7.65
  const runs=side>0?[[63.18,97.1],[106.3,140],[152.5,201]]:[[63.18,149.4],[158.8,201]]
  guide((side>0?[[9.033,42.335],[8.634,47.392],[8.151,53.986],[7.65,63.18]]:[[-7.522,40.133],[-7.41,51.925],[-7.65,63.18]]).map(world))
  for(const [a,b] of runs)guide([gate.at(u,-a),gate.at(u,-b)])
  for(const k of [80,131]){
   guide([gate.at(side*7.1,-k),gate.at(u,-k)])
   warning(gate,side*6.85,-k)
  }
 }
 // 운동장 쪽 긴 의자와 학생지원센터 쪽 나무 둘레 좌석. 가로수 간격과 수관은 추정.
 const row=[]
 for(const side of [-1,1]){
  for(let d=side>0?40.934:47;d<143;d=side>0&&d<45?56.35:d+(side<0?8.12:9.35)){
   if(Math.abs(d-80)<3.8||Math.abs(d-131)<4||side>0&&Math.abs(d-102)<6)continue
   const u=d<45?8.064:side*6.68+(side>0?gateAxis(d)*1.288:gateAxis(d)*.601),[x,z]=gate.at(u,-d)
   if(onRoad(x,z,-.08)||D.buildings.some(b=>inside(b[2],x,z)))continue
   row.push([x,z])
   put(u,d,.212,1.14,.043,1.14,0x827460)
   put(u,d,.255,.94,.018,.94,0x5c4936,pole)
   if(side>0&&d>85&&d<117){
    for(let i=0;i<20;i++){
     const r=i*Math.PI/10,a=x+Math.sin(r)*.78,b=z+Math.cos(r)*.78
     part(a,level(x,z)+.62,b,.235,.092,.39,0x99673f,r)
     if(i%4===0)part(a,level(x,z)+.2,b,.09,.42,.31,rail,r)
    }
   }
  }
 }
 const promenade=(x,z)=>{
  if(x>29||z<27)return false
  const [u,v]=toGate(x,z)
  return Math.abs(u)<9.4&&-v>32&&-v<202
 }
 land.paved.push(promenade);clearBeds(promenade)
 plantTrees(row)
 for(const d of [52,61,70,89,98,108,117,126]){
  for(const end of [-1,1])put(-6.59,d+end*.88,.21,.52,.39,.22,0xb5b2a8)
  for(let i=0;i<5;i++)put(-6.79+i*.1,d,.59,.09,.066,2.19,0x92603e)
 }
 // 은색 가로등의 사선 지지대, 점검함, 차도를 향한 등기구.
 function streetLight(x,z,r){
  const g=gateFrame(x,z,r),metal=0xb2b8b8
  g.put(0,0,0,.4,.42,.4,0x898d8b,pole)
  g.put(0,0,.39,.21,3.13,.21,metal,pole)
  g.put(0,0,3.5,.151,4.1,.151,metal,pole)
  g.put(0,.135,.74,.23,.49,.12,0x8d9496)
  g.bar([0,0,7.16],[1.85,0,7.54],.12,metal)
  g.bar([0,0,6.76],[1.14,0,7.37],.069,metal)
  g.put(2.02,0,7.43,.94,.15,.41,rail)
  g.put(2.02,0,7.4,.79,.03,.35,0xf5f3da)
  land.paved.push((a,b)=>Math.abs(a-x)<3&&Math.abs(b-z)<3)
 }
 for(const [side,d] of [[1,62],[-1,85],[1,107],[-1,146],[1,164],[-1,186]]){
  streetLight(...gate.at(side*6.46,-d),-.8134+(side>0?Math.PI:0))
 }
 // 운동장 삼거리 맞은편 덮개가 있는 지선. 지붕의 깊이와 골조 간격은 추정.
 crossing(-18.82,86.54,-2.314,6.34,'side')
 const canopy=gateFrame(-16.735,87.289,-2.07629633)
 const arch=(i,d)=>[3.917*Math.sin(i*.12)/Math.sin(.72),-d,3.58+3.6*(Math.cos(i*.12)-Math.cos(.72))]
 for(const d of [0,3.891,7.782,11.673,15.564]){
  for(const side of [-1,1]){
   canopy.put(side*3.917,-d,0,.13,3.61,.13,0x9ba3a7,pole)
   canopy.bar([side*3.917,-d,2.85],[side*3.181,-d,3.95],.065,0xbec5c7)
  }
  canopy.bar([-3.917,-d,3.49],[3.917,-d,3.49],.11,0xeae9e1)
  for(let k=-6;k<6;k++){
   canopy.bar(arch(k,d),arch(k+1,d),.108,0xe9e7de)
   const [u,v,h]=arch(k+(k%2===0?1:0),d),a=arch(k+(k%2===0?0:1),d)
   canopy.bar([u,v,h-.06],[a[0],v,3.49],.081,0xf0eee7)
  }
 }
 const roof=[]
 for(let k=-6;k<6;k++){
  for(const [i,d] of [[k,0],[k+1,0],[k,15.564],[k,15.564],[k+1,0],[k+1,15.564]]){
   const [u,v,h]=arch(i,d),[x,z]=canopy.at(u,v)
   roof.push(x,canopy.y0+h,z)
  }
  canopy.bar(arch(k,0),arch(k,15.564),.047,0x8b9fab)
 }
 const panels=new T.BufferGeometry()
 panels.setAttribute('position',new T.Float32BufferAttribute(roof,3));panels.computeVertexNormals()
 const cover=new T.Mesh(panels,new T.MeshStandardMaterial({color:0x356798,side:T.DoubleSide,roughness:.59}))
 cover.castShadow=cover.receiveShadow=true;model.add(cover)
 for(const [dir,d] of [[1,136.8],[-1,160.6],[1,192.9]]){
  ribbon([gate.at(dir*.2,-d),gate.at(dir*5.69,-d)],.32,.129,0xf3f0e3,model,false)
 }
 // 1 K2·5 K2와 CF05K. 굽어 들어가는 노란 중앙선 위의 다섯 분리봉과 반사띠.
 for(const [x,z] of [[122.04,37.734],[124.107,37.12],[126.135,36.22],[128.086,35.277],[130.107,34.279]]){
  const y=level(x,z)
  part(x,y+.09,z,.224,.069,.224,0x705040,0,pole)
  part(x,y+.14,z,.094,.672,.094,0xb65f38,0,pole)
  for(const h of [.499,.674])part(x,y+h,z,.103,.078,.103,pale,0,pole)
 }
 crossing(-28.1,66,.785,6.57,'side')
 // 동일한 횡단을 양쪽에서 본 촬영점 사이에 맞췄다. 도색 간격은 추정이다.
 // @−159,−80 항공. 38번의 흰 줄 여덟 개는 은행길에서 그리므로 이곳은 양쪽 턱만 낮춘다.
 {
  const x=-126.25748,z=-22.90794
  ramps.push({x,z,uv:local(x,z,.82469),w:5.547,skew:0})
 }
 // 강의동 삼거리. 서쪽 길의 벌어지는 입구를 따라 횡단보도가 비스듬히 놓인다.
 const fork=[[11,22.65],[17,24.2],[23,24.8],[29,24.8],[35.7,23.7],[36,29],[22,38],[16.8,35],[14.4,30],[11,28.7]]
 const atFork=(x,z)=>x>10&&x<37&&z>22&&z<39&&inside(fork,x,z)
 clearBeds(atFork);land.paved.push(atFork);aprons.push(atFork)
 fields.push({p:fork})
 crossing(19.8,28.96,-1.89,9.28,'side',.51)
 crossing(50.92,30.6,-2.963,5.58,'side')
 crossing(55.7,23.75,-1.5,7.02,'yield')
 crossing(139.93,-7.617,-1.61,5.347,'side',-.13)
 const white=0xeeeadd,yellow=0xe4b33c
 const paint=(p,w=.12,col=white)=>seams(p.slice(1).map((q,i)=>[p[i],q]),w,.133,col,true)
 paint([[14.3,26.66],[13.4,29.27]],.32)
 paint([[26.97,25.13],[27.86,28.1]],.32)
 paint([[21.25,36.5],[28.94,31.46],[32.82,28.85],[34.49,27.98],[36.07,27.34]],.155,yellow)
 // 2행 도색은 운전자가 강의동을 지나 동쪽으로 진행하며 읽는 방향이다.
 function stencil(x,z,r,w,h,draw,lift=.141){
  const c=surface(256,512),g=gateFrame(x,z,r),uv=local(x,z,r)
  c.scale(256/w,512/h);c.translate(w/2,h/2)
  c.fillStyle=c.strokeStyle='#f1eee4'
  draw(c)
  const decal=patch([g.at(-w/2,-h/2),g.at(w/2,-h/2),g.at(w/2,h/2),g.at(-w/2,h/2)],c,lift,(a,b)=>{
   const [u,v]=uv(a,b);return [.5+u/w,.5-v/h]
  },.55)
  decal.material.alphaTest=.32
 }
 stencil(40.84,28.1,-1.351,2.45,6.18,c=>{
  c.font='900 80px "Apple SD Gothic Neo",sans-serif'
  c.textAlign='center';c.textBaseline='middle'
  for(const [word,v] of [['주차장',.4],['입구',2.02]]){
   c.save();c.translate(0,v);c.scale(.009,.017)
   Array.from(word).forEach((ch,i)=>c.fillText(ch,(i/(word.length-1)-.5)*165,0,78))
   c.restore()
  }
  c.lineWidth=.235;c.beginPath();c.moveTo(-.36,-.62);c.lineTo(-.36,-1.88)
  c.quadraticCurveTo(-.36,-2.36,.18,-2.36);c.lineTo(.51,-2.36);c.stroke()
  c.beginPath();c.moveTo(.36,-2.94);c.lineTo(1.11,-2.36);c.lineTo(.36,-1.8);c.fill()
 })
 // 측면 지선의 유도선은 차로 횡단부에서 끊는다.
 // @-26,22 N2·K6와 5 K3·N3. 남쪽 유도띠는 등주의 잔디 쪽으로 휘고 주차 통로에서 끊긴다.
 guide([gate.at(7.65,-201),[23.265,44.18],[25.513,41.847],[28.14,39.247],[32.277,36.353],[37.244,32.926],[41.475,30.935],[44.466,29.952],[45.734,30.198],[46.83,31.94]])
 // 10번의 자동 관목은 45번을 횡단하지 않는다. 반대편의 유도 블록과 맞은쪽 모퉁이도 비운다.
 clearBeds((x,z)=>x>22.215&&x<46.995&&z>24.654&&z<44.227||
   x>53.316&&x<56.275&&z>22.138&&z<33.015||
   x>55.45&&x<62.285&&z>15.563&&z<21.226&&onRoad(x,z,.646))
 // 차도 확폭 뒤에는 보도 바깥 잔디를 따라 생울타리를 심고 줄기와 옆길 앞은 띄운다.
 for(const [x,z,n,u,v]of [[25.132,45.382,4,.601,-.553],[28.132,41.527,3,.629,-.513],[30.085,40.038,13,.635,-.436],[38.367,34.409,5,.646,-.284]]){
  for(let i=0;i<n;i++)bushes.push([x+u*i,z+v*i,.718+.064*Math.sin(i*1.07),1.056+.058*Math.cos(i),0x849951])
 }
 for(const [x,z,h,w]of [[43.079,32.334,.872,1.149],[44.143,31.967,.938,1.191],[45.042,31.763,1.11,1.342]])bushes.push([x,z,h,w,0x759453])
 guide([[55.52,31.5],[54.96,29.6],[56.78,28.48],[60.15,28.5],[68.14,30.69]])
 guide([[77.8,33.32],[87.12,36.37]])
 // 5 K2와 @110,-12 K1. 차도·보도 경계를 따라가는 유도블록은 굽이에서 한 번만 꺾는다.
 // 횡단 쪽 끝과 모서리 점자 위치는 추정. 작은 돌 가장자리로 노란 살이 새지 않게 한다.
 {
  const strip=jipWalk(1.052)
  along(strip,1.026,(pt,r,w,i)=>{
   const [x,y,z]=pt(0),g=gateFrame(x,z,r)
   const edge=(u,v,h)=>roadPoint(g,u,v,h)
   plainBeam(edge(0,0,.236),edge(w,0,.236),.012,0xe0af43,.299)
   for(const d of [-.105,-.034,.034,.105])plainBeam(edge(.008,d,.245),edge(w-.008,d,.245),.007,0xefbe50,.022)
  })
  const a=D.roads[45][1][10],b=D.roads[45][1][11]
  const g=gateFrame(lerp(a[0],b[0],.879),lerp(a[1],b[1],.879),Math.atan2(b[0]-a[0],b[1]-a[1]))
  slopeGrille(...g.at(3.071,0),g.r)
 }
 // @-26,22 K6·N6. 주차장 진입 동쪽은 긴 팔 아래 낮은 팔이 반대쪽을 비춘다.
 {
  for(const [x,z,a,second]of [[33.78,34.382,2.107,false],[55.541,27.592,1.667,true]]){
   streetLight(x,z,a)
   const g=gateFrame(x,z,a)
   standFoot(g,0,0,.347,.347,2.25)
   if(!second)continue
   const silver=0xaab2b2
   g.put(0,0,3.58,.189,.083,.189,silver,pole)
   g.bar([0,0,3.665],[-.421,0,3.841],.065,silver)
   g.bar([-.421,0,3.841],[-1.522,0,3.88],.063,silver)
   g.bar([0,0,3.967],[-.511,0,3.824],.037,silver)
   g.put(-1.711,0,3.821,.724,.084,.334,0x515956,plain)
   g.put(-1.725,0,3.796,.612,.026,.294,0xe6e8da,plain)
   g.put(-.114,0,4.184,.193,.379,.278,0x606765,plain)
  }
 }
 // I224K·I257K, 5 N3·K3. 완만한 모퉁이의 낮은 등과 긴 녹색 게시함.
 {
  const p=gateFrame(67.554,29.507,1.286)
  p.put(0,0,.115,.234,.334,.234,0x8d928f,pole)
  p.put(0,0,.417,.119,3.59,.119,0xa4acac,pole)
  p.put(0,0,3.913,.187,.119,.187,0x777f81,pole)
  p.put(0,0,4.014,.478,.128,.478,0xf1edda,pole)
  p.put(0,0,4.136,.651,.076,.651,0x777e7d,pole)
  p.put(0,0,4.198,.352,.058,.352,0xa4a9a4,pole)
  standFoot(p,0,0,.222,.222,2.49)
  // 항공 속 밝은 짧은 지붕 바로 밑. 게시된 글씨와 글자 수는 판별되지 않는다.
  const b=gateFrame(66.879,31.96,-.189),al=0x909993
  for(const u of [-1.532,1.532]){
   b.put(u,0,.015,.21,.204,.197,0x8e8a7e)
   b.put(u,0,.169,.108,1.865,.113,al)
  }
  b.put(0,0,.692,3.197,1.304,.136,0x3c6752,plain)
  b.put(0,-.066,.772,2.93,1.12,.028,0x36795b,plain)
  b.put(0,0,1.989,3.449,.131,.602,0xb8bfbb,plain)
  b.put(0,-.067,.654,3.272,.066,.168,al)
  for(const u of [-.954,.52]){
   b.put(u,-.089,.968,.583,.751,.018,0xe5e4d5,plain)
   b.put(u,-.101,1.571,.443,.055,.011,0xb6bbb0,plain)
  }
  standFoot(b,0,0,3.255,.165,2.147)
  // 횡단보도 옆 낮은 생울타리는 모서리를 따라 꺾이고 게시함 앞에서 끊긴다.
  for(const [x,z,h,w]of [[55.921,32.432,.714,1.051],[57.001,32.087,.689,1.085],[57.218,31.116,.768,1.074],
   [57.51,30.355,.728,1.111],[58.217,30.195,.742,1.117],[59.027,30.225,.693,1.083],[59.875,30.296,.662,1.041],
   [60.698,30.432,.675,1.083],[61.532,30.623,.709,1.178],[62.367,30.825,.887,1.244],[63.641,31.214,1.073,1.38]]){
   bushes.push([x,z,h,w,h>.81?0x7b964d:0x61883a])
  }
 }
 streetLight(107.983,41.363,1.824)
 // 노면의 원형 덮개와 배수 격자. 무늬·크기는 추정.
 function manhole(x,z,offset=0){
  const y=level(x,z)+offset
  for(const [dia,h,color] of [[.79,.114,0x343530],[.71,.129,0x826e55],[.6,.14,0x554f42],[.53,.15,0x83745c]]){
   part(x,y+h,z,dia,.012,dia,color,0,pole)
  }
  for(let j=-3;j<=3;j++)part(x,y+.162,z,2*Math.sqrt(.065-(j*.07)**2),.008,.016,0x544534,.58)
 }
 function grate(x,z,r,path=false){
  const g=gateFrame(x,z,r),h=path?.238:.127
  g.put(0,0,h,.39,.024,.79,0x454541)
  for(let i=-5;i<=5;i++)g.put(0,.066*i,h+.025,.36,.012,.028,0x94948a)
  for(const u of [-.16,0,.16])g.put(u,0,h+.025,.022,.012,.76,0x82847e)
 }
 manhole(113.02,38.79)
 grate(42.37,30.64,-1.351,true)
 grate(44.05,29.45,-1.351)
 for(const d of [127,144,169,190])grate(...gate.at(5.43,-d),-.8134)
 // 1 항공·W10~11K. 계단실 옆 아스콘과 53번 진입의 흰 빗금은 집현관 끝에서 높인 횡단으로 이어진다.
 const libraryGround=gateFrame(157.58,-45.35,-.405),libraryLocal=local(157.58,-45.35,-.405)
 const [,libraryRoad,libraryOpt]=D.roads[46]
 const libraryLine=i=>{
  const a=libraryRoad[Math.max(0,i-1)],b=libraryRoad[Math.min(i+1,libraryRoad.length-1)]
  return gateFrame(...libraryRoad[i],-Math.atan2(b[0]-a[0],a[1]-b[1]))
 }
 const roadFrames=libraryRoad.map((_,i)=>libraryLine(i))
 const curb46=(i,side=1,gap=0)=>roadFrames[i].at(side*(libraryOpt.widths[i]/2+gap),0)
 {
  const west=[0,1,2,3,4,5]
  const side=west.map(i=>curb46(i,-1,libraryOpt.left+.016))
  const strip=side.concat(west.slice().reverse().map(i=>curb46(i,-1,-.19)))
  cnueEntries.push(strip)
  reservePaving(strip)
  // W08·10·12K. 난간과 옆의 낮은 경사로 바깥을 따라 꺾이는 흰 도류대이다.
  const q=gateFrame(133.8173,9.0999,-.33862).at
  const foot=[q(2.401,-6.153),q(5.218,-5.673),q(5.714,8.238),q(3.507,9.789),q(1.781,8.082),q(1.781,4.256),q(3.452,4.156),q(3.448,-4.764),q(2.407,-4.811)]
  cnueEntries.push(foot);reservePaving(foot)
  const outer=[q(4.264,-6.049),q(4.758,-4.127),q(4.48,1.325),q(4.177,4.503),q(3.785,7.696),q(3.467,9.033)]
  paint(outer)
  paint([q(3.552,-4.8),q(3.546,4.312),q(1.924,4.545),q(1.914,8.027),outer[5]])
  for(let j=0;j<10;j++){
   const v=-4.613+j*.891
   paint([q(3.549,v),q(v<1.32?4.614-.05*v:4.609-.095*v,v+.231)],.231)
  }
  for(let i=0;i<4;i++)paint([q(1.932,4.671+i*.943),q(4.128-i*.123,5.022+i*.944)],.214)
  const [x,z]=roadFrames[1].at(0,-.572)
  crossing(x,z,roadFrames[1].r,6.617,'paired')
 }
 crossing(171.33,-77.13,-.373,7.1,'paired')
 // 9 K3·N3, @−159,−80 K6·N6. 박물관 모퉁이 횡단 끝에 원형 덮개가 있다.
 crossing(-77.2,-92.72,.98,8.181,'side')
 manhole(-79.35599,-89.49294)
 manhole(-77.21,-86.91)
 manhole(-81.26,-81.59,.107)
 // 주차열을 따라 난 흰 줄 사이에서 방향을 바꾸는 과학관 횡단. 두 도막은 꺾이는 한 단면만 공유한다.
 {
  const r=-1.91381847,p=gateFrame(-65.8048,-77.4328,r).at
  crossing(...p(50.63,2.537),r-Math.PI/2,5.074,'side')
  crossing(...p(52.961,9.969),r-Math.PI/2,9.79,'diagonal',-.4762)
 }
 // 보도에 가까운 전통등은 갓의 색·크기와 점검함이 다르다.
 function parkLamp(x,z,r,h,black=false,box=false){
  const g=gateFrame(x,z,r),rod=black?0x383937:0x74503a,trim=black?0x262a28:0x4e392d
  const top=h-.805
  g.put(0,0,.061,.31,.239,.315,trim)
  g.put(0,0,.245,.201,.437,.201,rod,pole)
  g.put(0,0,.611,.109,top-.582,.109,rod,pole)
  for(const y of [.309,.683,top-.154,top-.044])g.put(0,0,y,.193,.041,.193,trim,pole)
  g.put(0,0,top,.34,.048,.34,trim)
  g.put(0,0,top+.046,.294,.435,.294,0xece3ce)
  for(const u of [-.156,.156])for(const v of [-.156,.156])g.bar([u*.804,v*.804,top+.032],[u*1.082,v*1.082,top+.479],.032,trim)
  for(let i=0;i<5;i++)g.put(0,0,top+.468+i*.05,.514-i*.092,.052,.514-i*.092,trim)
  g.put(0,0,h-.088,.074,.092,.074,rod,pole)
  if(box){
   g.put(.139,-.049,1.653,.176,.416,.167,0x868780)
   g.put(.139,.038,1.671,.163,.371,.022,0xaaa9a0)
   g.put(.17,.057,1.81,.033,.088,.022,0x4e514c)
  }
  standFoot(g,0,0,.294,.298,h)
 }
 parkLamp(-80.66,-88.49,.98,3.486,false,true)
 parkLamp(-108.9,-12.7,-.7461,3.477)
 parkLamp(-92.54,2.91,-.735,2.929,true,true)
 parkLamp(-75.5,-34.08,-1.91,3.116,true)
 const bay=gateFrame(132.85,-141.8,-.61)
 const bayLocal=local(132.85,-141.8,-.61)
 const wallEdge=(x,z)=>{
  const [u,v]=bayLocal(x,z)
  return u>2&&u<4.4&&Math.abs(v)<2.9
 }
 clearBeds(wallEdge);land.paved.push(wallEdge)
 for(const v of [-1.42,-.28,.86]){
  const [x,z]=bay.at(2.62,v),y=level(x,z)
  part(x,y,z,.56,.34,1.1,0xb5b2a7,bay.r)
  for(const k of [-1,1]){
   const [a,b]=bay.at(2.33,v+k*.29)
   part(a,y+.17,b,.024,.11,.16,0xf0c653,bay.r)
  }
 }

 // 북쪽은 연속 인도가 아니다. 주차열 양옆의 판석 구간만 남긴다.
 function verge(poly,color,height=.186){paving(poly,color,height)}
 const back=gateFrame(25.7,-148.9,1.45)
 for(const [a,b] of [[.6,13.1],[46.9,57.9]]){
  verge([back.at(-3.32,a),back.at(-3.32,b),back.at(-5.19,b),back.at(-5.19,a)],0xbfbcb3,.207)
  insetTiles([back.at(-4.23,a),back.at(-4.23,b)])
  for(let d=a+.55;d<b;d+=.61){
   const pt=u=>{const [x,z]=back.at(u,d);return [x,level(x,z)+.21,z]}
   beam(pt(-3.34),pt(-5.17),.009,0x898780,.022)
  }
 }
 // 테니스장 동쪽의 녹색 철망에서 홍익관 맞은편 철쭉 사이로 내려오는 외길.
 // 아래쪽은 디딤돌, 가운데는 난간 없는 검은 계단이다. 나뭇잎에 가린 단수는 추정.
 {
  const p=D.roads[25][1],steps=[]
  const cut=(x,z)=>x>60.411&&x<66.472&&z< -146.701&&z> -152.56
  aprons.push(cut)
  const lay=(a,b,n,w,low,high,rough)=>{
   const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),angle=-Math.atan2(dz,dx)
   const at=(t,o)=>[a[0]+t*dx-dz*o/len,a[1]+t*dz+dx*o/len]
   for(let i=0;i<n;i++){
    const before=!i?(rough?.222:a===p[4]?.147:.021):0,after=i===n-1?(rough?.327:.021):0
    const ratio=(i+.5)/n+(after-before)*.5/len,span=rough?w*(1.151+.046*Math.cos(i*2.47)):w+.068
    const [x,z]=at(ratio,0),height=lerp(low,high,(i+1)/n)
    const deep=rough?.412:.357
    part(x,height-deep,z,len/n+.011+before+after,deep,span,rough?[0x9c9589,0x968c7d,0x837c70][i%3]:[0x655849,0x6a5b50,0x625347][i%3],angle,plain)
    const [u,v]=at((i+.031)/n,0)
    part(u,height-.018,v,.065,.022,span+.036,rough?0x888076:0x453f37,angle,plain)
    const width=span/2,L=i/n-(before+.0055)/len,H=(i+1)/n+(after+.0055)/len
    steps.push([[at(L,-width),at(H,-width),at(H,width),at(L,width)],height])
    if(!rough&&i%2===1)for(const sign of [-1,1]){
     const [X,Z]=at(i/n,sign*(span*.5+.031))
     part(X,height-.484,Z,.109,.532,.076,0x5b5246,angle,plain)
    }
   }
  }
  // 굽어진 47번 외곽선부터 돌 모서리까지 간격을 둔다. 첫 세 돌의 높이와 간격은 추정이다.
  const toe=p[7].map((v,i)=>lerp(v,p[6][i],.234))
  lay(toe,p[6],3,1.326,12.771,13.171,true)
  lay(p[6],p[5],5,1.269,13.171,13.904,true)
  lay(p[5],p[4],3,1.315,13.904,14.341,true)
  lay(p[4],p[3],11,1.382,14.341,16.054,false)
  lay(p[3],p[2],19,1.445,16.054,19.107,false)
  steps.reverse()
  const lane=(x,z)=>x>52&&x<67&&z< -145&&z> -172&&steps.some(([p])=>inside(p,x,z))
  platforms.push((x,z)=>{
   if(x<52||x>67||z> -145||z< -172)return
   for(const [p,h]of steps)if(inside(p,x,z))return h
  })
  land.paved.push(lane);clearBeds(lane)
  for(let i=0;i<18;i++){
   const x=60.742+i*.533,z=-148.42+.119*(x-64)
   if(x>62.517&&x<65.35)continue
   const h=level(x,z)
   stone(x,h+.091,z,.836,.558+.08*Math.sin(i),.856,0xaea79a,.23*i)
   for(let j=0;j<3;j++){
    const u=x+Math.cos(i+j)*.291,v=z-.235-j*.41
    petals.push([u,v,.591+.227*Math.sin(i+j)**2,.913,[0xcb649a,0xd65b9a,0xb9568b][(i+j)%3]])
   }
  }
  manhole(68.657,-144.387)
  for(const [u,v]of [[49.51,-166.36],[49.029,-161.191],[63.626,-158.791],[59.323,-161.887]])treesAt([[u,v]])
 }

 // 옹벽 상단과 하단의 배수 홈. 옹벽 높이와 블록 분할은 추정이다.
 function roadPoint(g,u,v,h){
  const [x,z]=g.at(u,v)
  return [x,level(x,z)+h,z]
 }
 for(let i=0;i<60;i++){
  const v=2+i*1.04,[x,z]=back.at(3.76,v),h=1.25+.37*Math.sin(Math.PI*i/60)
  if(x>60.39&&x<71.91)continue
  part(x,level(x,z)-.29,z,.32,h+.29,1.05,0xa3a5a3,back.r)
  for(const b of [.08,.43,.78,1.13])beam(roadPoint(back,3.593,v-.52,b),roadPoint(back,3.593,v+.52,b),.022,0x727675)
  beam(roadPoint(back,3.76,v-.53,h),roadPoint(back,3.76,v+.53,h),.078,0xb3afa3,.405)
  if(i%10===4)grate(...back.at(2.87,v),back.r)
 }
 const wallClear=(x,z)=>{
  const a=x-25.7,b=z+148.9
  return a>1&&a<64&&Math.abs(b-.1214*a+3.79)<.68
 }
 clearBeds(wallClear);land.paved.push(wallClear)
 paint([back.at(2.91,1),back.at(2.91,65)],.38,0x77756e)
 // 음악관 진입부의 빗금과 짧은 단선. 꺾여 들어간 다음에는 주차선만 남는다.
 const uphill=gateFrame(127.6,-134.3,-.61)
 paint([uphill.at(0,-2.91),uphill.at(0,-15.29)],.15,yellow)
 paint([uphill.at(-2,-2.23),uphill.at(-2,-14.61)])
 paint([uphill.at(2,-2.23),uphill.at(2,-14.61)])
 crossing(132.85,-141.8,-.61,4.55,'hump')
 const split=gateFrame(123.1,-136.2,1.416)
 fields.push({p:[split.at(-.3,-9.8),split.at(-.3,2.7),split.at(.3,2.7),split.at(.3,-9.8)]})
 paint([split.at(0,-9.9),split.at(-.54,-6.8),split.at(-.54,1.04),split.at(0,3.23),split.at(.54,1.04),split.at(.54,-6.8),split.at(0,-9.9)],.115,yellow)
 for(let i=0;i<8;i++)paint([split.at(-.53,i-6.55),split.at(.53,i-7.01)],.15,yellow)
 // W49K와 @113,-122 K6·N6. 55와 47의 갈림길에서 난간은 급한 쪽을 따라 올라간다.
 // 13과 @113,-122 항공의 어두운 횡방향 띠는 황색선 양옆에서만 아스콘을 대체한다.
 {
  const [,p,{widths:w}]=D.roads[47]
  const s=[0]
  for(let i=1;i<12;i++)s.push(s[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))
  const normal=i=>[(p[i+1][1]-p[i][1])/(s[i+1]-s[i]),(p[i][0]-p[i+1][0])/(s[i+1]-s[i])]
  const knot=(i,k,v)=>{
   const a=i?normal(i-1):[0,0],b=normal(i),r=k*(w[i]*.5+v)/(1+a[0]*b[0]+a[1]*b[1])
   return [p[i][0]+r*(a[0]+b[0]),p[i][1]+r*(a[1]+b[1])]
  }
  const at=(d,k,v)=>{
   let i=0
   while(i<9&&s[i+1]<d)i++
   const t=(d-s[i])/(s[i+1]-s[i]),a=knot(i,k,v),b=knot(i+1,k,v)
   return [lerp(a[0],b[0],t),lerp(a[1],b[1],t)]
  }
  const top=d=>{
   const [x,z]=at(d,1,.279),[u,v]=at(d,1,-.077)
   return [x,Math.max(level(x,z),level(u,v))+.692,z]
  }
  // 갈림길에서는 같은 가드레일을 옆길까지 뻗지 않고 두 차로의 폭이 갈라진 뒤 시작한다.
  const stops=[6.913,...s.slice(1,9),63.702]
  let prev
  for(let j=1;j<stops.length;j++){
   const a=stops[j-1],b=stops[j],n=Math.ceil((b-a)/2.074)
   for(let i=j===1?0:1;i<=n;i++){
    const d=lerp(a,b,i/n),[x,y,z]=top(d),base=level(x,z)-.192
    part(x,base,z,.118,y-base+.078,.118,0x858d8c,0,pole)
    if(prev){
     const [q,u,h,v]=prev
     for(const [t,H,W,c] of [[-.125,.077,.117,0xb3b8b6],[-.05,.104,.077,0x717b7e],[.029,.073,.121,0xc3c8c6]]){
      plainBeam([u,h+t,v],[x,y+t,z],H,c,W)
     }
     stacked.wall([at(q,1,.208),at(d,1,.208),at(d,1,.352),at(q,1,.352)],Math.min(base,level(u,v)-.192),Math.max(h,y)+.092)
    }
    prev=[d,x,y,z]
   }
  }
  // 진입부와 고개 너머에서 관측된 띠의 중심 거리. 중앙 분기와 가로수 그림자는 제외했다.
  const centers=[4.683,8.638,12.609,16.451,20.37,24.172,27.259,31.148,35.078,51.015,55.108,59.425,63.202,67.489,71.231]
  const canvas=surface(192)
  canvas.fillStyle='#363539';canvas.fillRect(0,0,192,192)
  let state=47618
  const next=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
  for(let j=0;j<7777;j++){
   canvas.fillStyle=j%3?'#93888156':'#0c0d0ea1'
   canvas.fillRect(next()*192,next()*192,1.6,1.53)
  }
  const map=texture(canvas),uv=(x,z)=>[x*.624,z*.624]
  for(const d of centers)for(const k of [-1,1]){
   const span=d<35.1?.511:.535
   const inner=t=>{
    const [x,z]=at(t,0,0),[u,v]=at(t,k,0),ratio=.137/Math.hypot(u-x,v-z)
    return [lerp(x,u,ratio),lerp(z,v,ratio)]
   }
   const a=d-span,b=d+span
   const p=[inner(a),at(a,k,-.193),at(b,k,-.193),inner(b)]
   cnueCrossings.push({p,map,uv,car:true,base:.085})
  }
 }

 // 석우관 모서리에서 통로와 방지턱을 가리는 자동 식재를 비운다.
 const bendClear=(x,z)=>Math.abs(x-3)<8&&Math.abs(z+131)<8&&onRoad(x,z,1.27)
 clearBeds(bendClear);land.paved.push(bendClear)

 // 체육관 쪽 무표시 차도와 운동장 옆 황색 단선 차도의 접속부.
 const gym=gateFrame(-147.21,-90.934,-.808)
 const parkMouth=(x,z)=>x<-145&&x>-208&&Math.min(...[16,38,42,67].map(i=>{
  const p=D.roads[i][1][0]
  return Math.hypot(x-p[0],z-p[1])
 }))<4.8
 aprons.push(parkMouth)
 const opening=[[-174.341,-64.281],[-170.328,-62.113],[-166.743,-61.671],[-164.161,-63.799],[-165.139,-67.075],[-163.573,-71.213],[-168.784,-70.46]]
 addApron(opening)
 const edgeOfPark=[]
 for(let i=0;i<4;i++){
  const v=11.08+1.625*i
  const [x,z]=gym.at(2.192,v)
  if(onRoad(x,z,.25)||onLane(x,z,-1,.53))continue
  edgeOfPark.push([x,z])
 }
 for(const [x,z] of edgeOfPark){
  const y=level(x,z)
  part(x,y-.02,z,.31,.08,.31,0x4a4440,0,pole)
  part(x,y+.06,z,.145,.37,.145,0xd56839,0,pole)
  part(x,y+.32,z,.15,.07,.15,pale,0,pole)
 }
 // 무용관 앞 보행로와 운동장 보도에는 가로수와 자동 식재를 놓지 않는다.
 for(const id of [42,38]){
  const [w,points,opt]=D.roads[id]
  const clear=(x,z)=>x< -93&&z<0&&z> -97&&points.slice(1).some(([u,v],j)=>{
   const [a,b]=points[j],[cx,cz]=closestPoint(x,z,a,b,u,v)
   const right=(u-a)*(z-b)>(v-b)*(x-a)
   return Math.hypot(x-cx,z-cz)<w/2+(right?opt.right:opt.left)+.48
  })
  land.paved.push(clear);clearBeds(clear)
 }
 // 홍익관 북쪽 도로 K5·0 K5의 엇갈린 연회색 돌과 드문드문 박힌 주황색 돌을 한 장으로 반복한다.
 const hallMap=surface(256)
 hallMap.fillStyle='#8e8881';hallMap.fillRect(0,0,256,256)
 for(let j=0;j<16;j++)for(let i=-1;i<16;i++){
  const tone=((i+16)%16*17+j*29+j*j*11+31*i*j)%107
  hallMap.fillStyle=tone<6?'#bd8c6a':tone<24?'#a7a3a0':tone<49?'#b9b4ac':tone<73?'#c2bdb6':'#b3afac'
  hallMap.fillRect((i+.5*(j%2))*16,j*16,15.26,15.26)
 }
 const hallTexture=texture(hallMap),hallUV=local(-4.373,-110.869,-.352)
 hallTexture.wrapS=hallTexture.wrapT=T.RepeatWrapping
 function hallTiles(p,y){
  paving(p,0xffffff,y,hallTexture,(x,z)=>{
   const [u,v]=hallUV(x,z);return [u/3.232,-v/3.232]
  })
 }
 // 0 K2·K6·N2·N6, 홍익관 북쪽 K0. 벽과 길 사이는 좁은 어깨만 남는다.
 // 내리막에서는 덮개가 한쪽으로 들리지 않도록 중앙에서 지면 법선을 구해 눕힌다.
 function slopeLid(x,z,diam=.736,base=.104){
  const h=level(x,z),rx=(level(x-.28,z)-level(x+.28,z))/.56,rz=(level(x,z-.28)-level(x,z+.28))/.56
  const mid=(u,v,a)=>[x+u+rx*a,h+base+a-rx*u-rz*v,z+v+rz*a]
  for(const [f,y,c]of [[1,-.005,0x413b39],[.91,.002,0x776457],[.76,.008,0x504339],[.684,.013,0x716053]]){
   cnueTube(mid(0,0,y-.009),mid(0,0,y+.002),diam*f,c)
  }
  for(let i=-2;i<=2;i++){
   const v=i*diam*.087,w=Math.sqrt((diam*.278)**2-v*v)
   plainBeam(mid(-w,v,.017),mid(w,v,.017),.005,0x4f453b,.014)
  }
 }
 function slopeGrille(x,z,r){
  const g=gateFrame(x,z,r),pt=(u,v,h)=>roadPoint(g,u,v,h)
  for(const u of [-.126,0,.126])plainBeam(pt(u,-.344,.102),pt(u,.344,.102),.013,0x46433f,.126)
  for(let i=-5;i<=5;i++)plainBeam(pt(-.181,i*.062,.114),pt(.181,i*.062,.114),.009,0x96958e,.026)
  for(const u of [-.163,0,.163])plainBeam(pt(u,-.343,.117),pt(u,.343,.117),.01,0x85857d,.025)
 }
 {
  // 47번 굽이. 아래쪽 노란 함의 정확한 치수와 옅은 표기는 가려져 있다.
  const g=gateFrame(19.6263,-151.0818,.464907)
  const at=(u,v,y)=>roadPoint(g,u,v,y)
  const cross=(v,y,d,h,c,w=.492)=>plainBeam(at(-w,v,y),at(w,v,y),h,c,d)
  cross(0,.066,.362,.169,0x696861,.83)
  cross(0,.351,.318,.408,0x9e6e27)
  cross(0,.522,.344,.069,0x775521)
  for(const t of [-2,-1,0,1,2])cross(t*.068,.612-.013*t*t,.071,.144-.026*t*t,t<0?0xb78c3c:0xc79a44,.516)
  for(const u of [-.42,.42])plainBeam(at(u,.165,.161),at(u,.165,.532),.017,0x896023,.015)
  for(const u of [-.255,0,.255])plainBeam(at(u-.049,.162,.369),at(u+.049,.162,.369),.041,0xd7bd82,.007)
  standFoot(g,0,0,.986,.32,.735)
  // CF06K. 맨홀과 다른 사각 빗물받이는 제설함보다 높은 쪽, 옹벽 아래 측구 안에 있다.
  const lip=[[26.672,-152.451],[24.333,-152.388],[22.379,-152.184],[21.445,-151.971],[20.409,-151.631],[18.822,-150.835],[17.658,-150.319],[14.893,-148.658],[13.12,-147.681],[8.323,-144.184],[6.866,-143.228]]
  const lane=[[26.605,-151.892],[24.374,-151.883],[22.415,-151.731],[21.584,-151.566],[20.626,-151.15],[19.007,-150.423],[17.902,-149.891],[15.103,-148.289],[13.346,-147.284],[8.557,-143.861],[7.147,-142.84]]
  for(let j=1;j<lip.length;j++)paving([lip[j-1],lip[j],lane[j],lane[j-1]],0x676662,.093)
  along(lip,.876,(pt,r,w,i)=>plainBeam(pt(0,.094),pt(1,.094),.237,i%4?0x9b9993:0x8d8d84,.147))
  paint(lane,.074,0xdad6cd)
  slopeGrille(23.409,-152.061,-1.467)
  slopeLid(19.9494,-149.0805,.711)
  slopeLid(13.2224,-144.0577,.642)
  slopeGrille(19.8877,-144.0552,-1.05165)
 }
 // 0 K3와 홍익관 북쪽 K5에 보이는 측문 앞 측구. 주황색 블록은 아래에서 보도 무늬에 넣는다.
 slopeGrille(-1.113,-128.029,-.36)
 // 학생회관 입구. 넓은 모퉁이의 차도와 횡단선을 먼저 잇고 바깥쪽만 인도로 남긴다.
 const union=gateFrame(-58.1,110.7,.66)
 const fan=[[-6.8,5.3],[-4.6,6.36],[-3.6,7.37],[-3.11,9.93],[3.11,9.93],[3.75,7.93],[4.59,6.98],[6.65,6.31],[6.8,4.5],[-6.8,4.5]].map(a=>union.at(...a))
 const atUnion=(x,z)=>x>-63&&x<-45&&z>108&&z<124&&inside(fan,x,z)
 fields.push({p:fan})
 aprons.push(atUnion);land.paved.push(atUnion);clearBeds(atUnion)
 crossing(...union.at(0,8.84),.66,6.32,'side',.079)
 paint([union.at(-3.08,6.57),union.at(-.06,6.81)],.33)
 paint([union.at(.04,10.93),union.at(3.05,11.17)],.33)
 for(const v of [7.62,10.19]){
  const [x,z]=union.at(3.79,v),y=level(x,z)
  part(x,y+.075,z,.33,.51,.33,0x9f9e94,union.r)
  part(x,y+.446,z,.342,.064,.342,0xe6b553,union.r)
  part(x,y+.585,z,.337,.035,.337,0xc0bdb1,union.r)
 }
 guide([union.at(4.45,10.54),union.at(4.45,13.98)])
 grate(...union.at(2.91,12.4),union.r)
 // 학생회관 쪽 나무 아래의 녹색 게시대. 안내문은 식별되지 않는다.
 const notice=gateFrame(...union.at(-5.22,13.19),.7574)
 for(const u of [-2.03,0,2.03])notice.put(u,0,.02,.109,1.86,.13,0x385847)
 notice.put(0,0,.52,4.03,1.25,.11,0x31624b)
 notice.put(0,0,1.77,4.47,.13,.57,0x254b39)
 for(const u of [-1.63,-1.15,-.68,.52,1.01])notice.put(u,-.063,.98,.37,.53,.014,0xd4cfb9)
 // 학생지원센터 동편 주차 통로 양쪽의 T자 점자블록과 회색 보도에 섞인 주황 판석.
 guide([[46.13,31.78],[47.46,31.55]])
 guide([[54.91,31.66],[56.33,31.44]])
 insetTiles([[36.43,30.9],[45.78,28.91]])
 insetTiles([[55.27,27.17],[59.48,27.14]])
 // 덮개 아래는 한쪽 점선과 양쪽 낮은 기초, 진입부의 흰 선이 보인다.
 for(const side of [-1,1]){
  for(let i=0;i<14;i++){
   const [x,z]=canopy.at(side*3.52,-.6-i*1.2)
   part(x,level(x,z)-.08,z,.31,.39,1.208,0xb8b6a9,canopy.r)
  }
  paint([canopy.at(side*3,-.23),canopy.at(side*3,-15.94)])
 }
 for(let i=0;i<7;i++)paint([canopy.at(.48,-.24-i*2.36),canopy.at(.48,-1.52-i*2.36)],.14)
 paint([canopy.at(.53,-.24),canopy.at(3,-.24)],.19)
 // 측면 주차 통로에 들어갈 때만 보이는 짧은 흰 횡단선과 가는 도류대.
 // 송백관 두 동의 주차면은 건물 축보다 3.09° 기울었다. 길 건너 펜스가 보이는 쪽을 양수로 잡는다.
 const courtAxis=gateFrame(...songFront(0,0),songAngle),F=courtAxis.at
 const dormLane=gateFrame(...F(-11.105,9.4025),songAngle+Math.PI/2-.207)
 crossing(...dormLane.at(0,0),dormLane.r,5.542,'side',-.153)
 paint([F(-9.32,12.489),F(-6.63,13.01),F(-2.148,13.12),F(3.714,12.994)],.126)
 paint([F(-8.881,6.978),F(-6.073,7.612),F(-1.946,7.673)],.129)
 paint([F(-8.751,6.97),F(-8.862,7.852),F(-2.069,7.673)],.115)
 for(let i=0;i<5;i++)paint([F(-8.463+i*1.123,7.262+i*.073),F(-8.859+i*1.141,7.831-i*.023)],.082)
 // 17 N3, 13 N2와 18 항공. 등주 받침과 흰 울타리는 보강한 측구 밖에 놓인다.
 const lipAt=u=>12.897-.0144*u,railAt=u=>13.784-.0164*u
 const laneCut=(x,z)=>{
  if(x<90||x>161||z<35||z>128)return false
  const [u,v]=songPlace(x,z)
  return u> -1.475&&u<84.985&&v>1.792&&v<8.676||u>83.258&&u<88.591&&v>5.946&&v<12.578
 }
 aprons.push(laneCut)
 const fencePt=(u,h=0)=>{
  const [x,z]=F(u,railAt(u))
  return [x,level(x,z)+h,z]
 }
 for(let i=0;i<=36;i++){
  const a=1.384+2.268*i,b=a+2.268,[x,y,z]=fencePt(a)
  part(x,y-.08,z,.092,1.19,.092,0xe3e5dd,courtAxis.r)
  part(x,y+1.114,z,.142,.059,.148,0xd9d9d5,courtAxis.r)
  if(i===36)continue
  for(const h of [.231,.921,1.036])plainBeam(fencePt(a,h),fencePt(b,h),.047,0xe2e2da,.055)
  for(let j=1;j<12;j++){
   const [u,v,w]=fencePt(lerp(a,b,j/12),.218)
   part(u,v,w,.027,.689,.029,0xd6d9d3,courtAxis.r)
  }
  const [X,Y,Z]=fencePt(b)
  plainBeam([x,y+.041,z],[X,Y+.041,Z],.256,0xbcbab4,.313)
  const p=[F(a,railAt(a)-.072),F(b,railAt(b)-.072),F(b,railAt(b)+.072),F(a,railAt(a)+.072)]
  stacked.wall(p,Math.min(y,Y)-.117,Math.max(y,Y)+1.144)
 }
 const lip=[F(1.121,12.915),F(1.371,13.797),F(83.741,railAt(83.741)+.072),F(84.14,lipAt(84.14)-.607)]
 verge(lip,0x99988b,.129)
 ribbon([F(3.514,lipAt(3.514)+.19),F(83.807,lipAt(83.807)+.19)],.187,.147,0x655d51,model,false)
 paint([F(3.685,lipAt(3.685)),F(82.896,lipAt(82.896))],.125)
 for(const u of [5.421,20.541,37.294,50.966,68.751])grate(...F(u,lipAt(u)+.196),songAngle+Math.PI/2)
 // 나무와 안내판 사이의 포장된 삼각 섬. 도류 꺾임에서 낮아지는 연석을 따른다.
 const dormCorner=[[96.612,37.925],[104.785,40.241],[112.169,42.431],[116.676,43.275],[114.967,48.791],[111.313,49.124],[107.018,43.498],[102.697,46.099]]
 verge(dormCorner,0xaf927a,.197)
 // I226K에는 가장자리에서 가지가 갈라지는 작은 나무, B09K에는 하얀 틀을 두른 큰 나무 두 주.
 for(const [x,z,h,w,t]of [[100.581,40.539,3.618,3.436,.125],[105.855,42.174,8.151,4.34,.263],[110.196,43.148,9.317,4.684,.291]]){
  const tree=gateFrame(x,z,-.258)
  tree.put(0,0,.169,1.319,.078,1.319,0xbab6ad)
  tree.put(0,0,.246,1.184,.038,1.184,0x635541)
  for(const i of [-1,1])for(const j of [0,1])tree.put(j?i*.636:0,j?0:i*.636,.257,j?.084:1.358,.053,j?1.358:.084,0xe1dcd1)
  extraTrees.push([x,z,0,{kind:'tree',shape:h<5?'round':'wide',height:h,width:w,trunk:t,angle:x*2,lean:h<5?4.3:-1.4,color:h<5?'#c8d991':'#d1dfac'}])
 }
 const side=gateFrame(96.941,38.906,-.471)
 for(const u of [-1.096,1.096])side.put(u,.04,.134,.074,.971,.096,0x455d6c)
 side.put(0,.04,.571,2.327,.537,.144,0x47769a)
 side.put(0,-.044,.791,1.821,.127,.026,0xd1d6ca)
 const post=gateFrame(98.225,39.685,.3)
 post.put(0,0,.157,.119,3.727,.117,0x615e55,pole)
 post.put(0,0,3.764,.357,.311,.364,0xe4d5ad,pole)
 post.put(0,0,4.071,.814,.114,.814,0x5e605b,pole)
 verge([[64.906,48.265],[44.259,86.387],[44.431,86.487],[65.087,48.394]],0x9d9a89,.158)
 for(const u of [17.53,51.73,74.15])streetLight(...F(u,railAt(u)-.328),songAngle+Math.PI/2)
 // 회색 포장 속 작은 적갈색 블록. 경사에 밀착시키고 출입구에서는 끊는다.
 function insetTiles(points){
  for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],[a,b]=points[i],len=Math.hypot(a-x,b-z),g=gateFrame(x,z,Math.atan2(a-x,b-z))
   for(let d=.5;d<len-.22;d+=1.8){
    const [X,Z]=g.at(0,d)
    if(onRoad(X,Z,.21)||inside(D.areas[7][1],X,Z))continue
    beam([X-.133*Math.sin(g.r),level(...g.at(0,d-.133))+.216,Z-.133*Math.cos(g.r)],
         [X+.133*Math.sin(g.r),level(...g.at(0,d+.133))+.216,Z+.133*Math.cos(g.r)],.016,0xb88466,.269)
   }
  }
 }
 insetTiles([[61.4,27.71],[81.88,33.55]])
 insetTiles(jipWalk(1.718))
 insetTiles([5,6,7,8,9].map(i=>curb46(i,-1,.948)))
 insetTiles([9,10,11,12,13,14].map(i=>curb46(i,-1,.948)))
 // 회차부 유도 블록은 45번 굽이와 이어 그렸다. 계단 맞은편 빗물받이.
 grate(...roadFrames[3].at(-2.864,-2.496),roadFrames[3].r)
 grate(...curb46(11,-1,-.411),roadFrames[11].r)
 manhole(161.14,-51.3)
 manhole(143.4,-72.4)

 insetTiles([[-180,-49],[-200.5,-29.5]])
 // 과수원길의 예전 보도와 차단석 자리는 공원 안으로 들어갔다. 새 위치와 노면은 orchardPark에서 맞춘다.
 // 석우관 뒤의 벽면 주차 띠와 골프연습장 반대쪽 바위 사면
 {
  const g=gateFrame(-36,-161,1.20)
  const p=[g.at(-1.87,0),g.at(-1.87,22),g.at(-4.67,22),g.at(-4.67,0)]
  // 기존 격자의 횡경사가 주차장 안쪽까지 이어져서 길 가장자리 높이로 작은 단을 만든다.
  const uv=local(-36,-161,g.r)
  const top=d=>level(...g.at(-1.87,d))+.11
  const pad=surface(256,2048)
  pad.fillStyle='#5e6064';pad.fillRect(0,0,256,2048)
  pad.fillStyle='#eeeae0';pad.fillRect(1,0,11,2048)
  for(const d of [0,5.5,11,16.5,22])pad.fillRect(0,Math.min(2036,d/22*2048),256,12)
  cnuePanels.push({p,map:paintedMap(pad),base:.106,car:true,height:(x,z)=>top(uv(x,z)[1]),uv:(x,z)=>{const [u,v]=uv(x,z);return [(u+4.67)/2.8,1-v/22]}})
  const touch=(x,z)=>x> -42&&x< -10&&z> -164&&z< -145&&inside(p,x,z)
  platforms.push((x,z)=>touch(x,z)?top(uv(x,z)[1]):undefined)
  clearBeds(touch);land.paved.push(touch)
  paving([g.at(-4.66,0),g.at(-7.16,0),g.at(-6.53,22),g.at(-4.66,22)],0xb6b1a7,.149)
  for(let i=0;i<22;i++){
   const pt=v=>{const [x,z]=g.at(-4.67,v);return [x,top(v)+.11,z]}
   beam(pt(i),pt(i+1),.16,0xa7a8a6,.2)
  }
  aprons.push((x,z)=>{
   if(x< -42||x> -11||z< -165||z> -145)return false
   const [u,v]=uv(x,z);return u< -1.73&&u> -4.8&&v>-.1&&v<22.1
  })
  for(let i=0;i<44;i++){
   const d=.25+i*.5,[x,z]=g.at(-4.67,d),lo=level(x,z)-.27
   part(x,lo,z,.14,top(d)-lo,.51,0x888782,g.r)
   if(i%11===5){
    const [u,v]=g.at(-4.41,d)
    part(u,top(d),v,.16,.14,1.72,0x454948,g.r)
   }
  }
  for(const d of [0,22])for(let i=0;i<10;i++){
   const [x,z]=g.at(-2.32-.247*i,d),lo=level(x,z)-.24
   part(x,lo,z,.25,top(d)-lo,.09,0x898c87,g.r)
  }
  for(let i=0;i<26;i++){
   const [x,z]=g.at(4.3+.66*Math.sin(i),i*.93)
   part(x,level(x,z)-.4,z,.87,.87+.22*Math.cos(i),.86,0x898578,i,ball)
   bushes.push([x,z,.85+.22*Math.sin(i),1.46])
  }
  // 석우홀 진입부의 바닥 도색과 맨홀은 아래에서 같은 축으로 배치한다.
 }

 // 도서관 북쪽에는 2개 장애인 면의 입구에서만 차도 턱을 낮춘다.
 const libraryDrive=(x,z)=>{
  if(x<162||x>171||z< -59||z> -46)return false
  const [u,v]=libraryLocal(x,z)
  return u>2.74&&u<6.43&&v> -14.34&&v< -5.64
 }
 aprons.push(libraryDrive)
 // 46번 동측의 화강석은 낮은 단부터 높은 단까지 하나의 선을 쓴다. 남쪽은 나무섬 둘레만 포장한다.
 {
  const q=libraryGround.at,{begin,edge,depth}=libraryStair
  const apron=libraryRoad.slice(0,11).map((_,i)=>curb46(i,1,-.078))
  for(let i=0;i<20;i++){
   const z=begin(i)
   apron.push([edge(z)-i*depth+.012,z],[edge(z)-(i+1)*depth+.012,z])
  }
  for(const z of [8,29])apron.push([edge(z)-20*depth+.012,z])
  apron.push(q(25.82,65.5),q(24.6,62.5),q(22.69,60.21),q(20.46,58.77),q(18.91,57.76),q(17.45,56.71),q(16.3,55.35),q(15.78,59.2),q(14.19,60.6),q(13.25,66.9))
  paving(apron,0xbab3a5,.126)
  railRun([7,8,9,10,11].map(i=>curb46(i,-1,libraryOpt.left+.078)),1.036,.134,0x413f3a,true)
 }
 function wheelchair(c,x,z,size){
  c.save();c.translate(x,z);c.scale(size,size)
  c.fillStyle=c.strokeStyle='#fff';c.lineWidth=.089;c.lineCap='round';c.lineJoin='round'
  c.beginPath();c.arc(-.13,-.4,.093,0,Math.PI*2);c.fill()
  c.beginPath();c.arc(-.1,.158,.285,.14,Math.PI*1.48);c.stroke()
  c.beginPath();c.moveTo(-.132,-.24);c.lineTo(-.069,.058);c.lineTo(.196,.058);c.lineTo(.31,.327);c.lineTo(.4,.286)
  c.moveTo(-.11,-.10);c.lineTo(.14,-.10);c.stroke();c.restore()
 }
 function parkingSign(x,z,r){
  const g=gateFrame(x,z,r)
  g.put(0,0,.1,.06,1.63,.06,0x919595,pole)
  g.put(0,0,1.31,.85,.59,.055,0xe8e8e5)
  const c=surface(256,172)
  c.fillStyle='#21528d';c.fillRect(0,0,256,172)
  wheelchair(c,181,88,129)
  c.strokeStyle='white';c.lineWidth=14;c.beginPath();c.moveTo(36,143);c.lineTo(36,31);c.lineTo(72,31)
  c.bezierCurveTo(116,31,116,94,72,94);c.lineTo(36,94);c.stroke()
  const face=new T.Mesh(new T.PlaneGeometry(.8,.53),new T.MeshStandardMaterial({map:texture(c)}))
  const [a,b]=g.at(0,.032);face.position.set(a,g.y0+1.605,b);face.rotation.y=r;model.add(face)
 }
 {
  const g=libraryGround,q=g.at
  // 1 K0와 연못 남단 N0. 휠체어 도막은 양쪽 다 빗금을 북측에 두고 중간에 안내판 한 개가 있다.
  const z0=libraryStair.begin(0)
  const court=[...[10,11,12,13,14].map(i=>curb46(i,1,-.078)),
   q(4.21,-27.86),q(15.23,-27.86),libraryWing[1],libraryWall(z0),[libraryStair.edge(z0),z0]]
  paving(court,0xd1c8b6,.222)
  // 주차 진입부는 보도 경계에서 시작해 파란 도막에 닿기 전에 차이를 없앤다.
  const ramp=[q(3.11,-14.25),q(7.946,-14.25),q(7.946,-5.72),q(4.312,-5.72)]
  cnuePanels.push({p:ramp,color:0xd1c8b6,base:.223,height:(x,z)=>{
   const [u,v]=libraryLocal(x,z)
   return level(x,z)+.087+.135*smooth((u-5.341-.145*v)/2.453)
  }})
  const c=surface(820,520)
  c.scale(100,100)
  c.fillStyle='#d1c8b6';c.fillRect(0,0,8.2,5.2)
  for(const a of [0,4.7]){
   c.fillStyle='#349cca';c.fillRect(a,0,3.5,5.2)
   c.strokeStyle='white';c.lineWidth=.105;c.strokeRect(a+.054,.054,3.392,5.092)
   wheelchair(c,a+2.27,3.272,1.58)
   c.beginPath();c.moveTo(a+1.068,.054);c.lineTo(a+1.068,5.146);c.stroke()
   for(let i=0;i<7;i++){
    c.beginPath();c.moveTo(a+1.068,.646+i*.734);c.lineTo(a+.054,.116+i*.734);c.stroke()
   }
   for(const dv of [-.7,.7]){
    const [x,z]=q(12.748,-14.4+a+2.27+dv)
    part(x,level(x,z)+.241,z,.17,.126,.65,0x383939,g.r)
    part(x,level(x,z)+.367,z,.11,.012,.21,0xd7ad52,g.r)
   }
  }
  const stalls=[q(8.16,-14.4),q(13.36,-14.4),q(13.36,-6.2),q(8.16,-6.2)]
  paving(stalls,0xffffff,.242,paintedMap(c),(x,z)=>{
   const [u,v]=libraryLocal(x,z);return [(v+14.4)/8.2,(u-8.16)/5.2]
  })
  for(const v of [-15.54,-10.30,-5.46]){
   const [x,z]=q(12.56,v),y=level(x,z)+.224
   part(x,y,z,1.33,.036,1.02,0x776f53,g.r)
   // 1 K0와 H099K에서는 낮은 가지가 부채처럼 갈라진다. 여름의 잎은 @181,-72 N0에서 대조했다.
   const sapling=gateFrame(x,z,g.r)
   sapling.put(0,0,.04,.107,.968,.107,0x685344,pole)
   for(const d of [-.354,.341]){
    sapling.bar([0,0,.574],[d,.059,1.197],.052,0x665241)
    sapling.bar([d*.546,.034,.944],[d*1.08,-.314,1.219],.029,0x796450)
    sapling.put(d,-.068,1.063,1.024,.647,1.233,d<0?0x587640:0x628044,ball)
   }
   sapling.put(.037,.197,1.296,1.139,.611,1.097,0x617941,ball)
   standFoot(sapling,0,0,.144,.144,1.144)
  }
  parkingSign(...q(11.32,-10.3),g.r-Math.PI/2)
  // 05가·06가와 @181,-72 N0의 두 팔 등주. 등 뒤 보행 폭이 남도록 턱 옆에 세운다.
  // 점검함 위의 작은 부착물은 검은 몸체와 밝은 덮개만 보인다. 용도와 치수는 추정.
  const light=gateFrame(...q(4.807,-17.83),g.r+Math.PI/2)
  light.put(0,0,.122,.305,.217,.305,0x9c9e9d,pole)
  light.put(0,0,.284,.151,2.999,.151,0x868b8d,pole)
  light.put(0,0,3.247,.115,2.663,.115,0xa3a7a5,pole)
  for(const y of [.351,1.51,3.227,5.54])light.put(0,0,y,.175,.053,.175,0x757d7c,pole)
  light.put(0,.113,1.591,.123,.279,.098,0x777e82,plain)
  light.bar([0,0,3.282],[-.263,.027,3.368],.037,rail)
  light.put(-.252,.031,3.218,.123,.328,.116,0x5e6565,pole)
  light.put(-.252,.031,3.536,.189,.041,.19,0xb7b8b6,pole)
  grate(...q(4.092,-17.723),g.r+.056)
  standFoot(light,0,0,.304,.304,5.914)
  for(const sign of [-1,1]){
   light.bar([0,0,5.53],[1.14*sign,0,5.78],.078,rail)
   light.put(1.14*sign,0,5.72,.62,.12,.39,rail)
   light.put(1.14*sign,0,5.7,.52,.02,.32,0xf3f3da)
  }
  // I070~072K와 1 N0의 쌍등·배수판은 차도 쪽 턱을 따른다.
  for(const i of [3,5,8])grate(...curb46(i,1,-.394),roadFrames[i].r)
  // H099K·1 K0. 점형 블록 맞은편에는 사각 집수구, 장애인 칸 오른쪽에는 은색 기둥이 있다.
  grate(...q(5.219,5.14),g.r+.069)
  const northPost=gateFrame(...q(5.59,-2.343),g.r+Math.PI/2)
  northPost.put(0,0,.09,.318,.194,.318,0x999a96,pole)
  northPost.put(0,0,.262,.201,.081,.201,0xb8b7ab,pole)
  northPost.put(0,0,.341,.135,5.746,.135,0x929695,pole)
  northPost.put(0,.083,3.116,.202,.486,.139,0xa49e94,plain)
  northPost.put(0,.158,3.211,.162,.387,.024,0x655e51,plain)
  for(const side of [-1,1]){
   northPost.bar([0,0,5.739],[side*.838,0,6.05],.064,rail)
   northPost.put(side*.937,0,5.997,.557,.103,.298,0x787b72,plain)
   northPost.put(side*.937,0,5.978,.471,.031,.267,0xe5e5cc,plain)
  }
  standFoot(northPost,0,0,.311,.311,6.096)
  const N=gateFrame(...q(7.66,28.1),g.r+Math.PI/2)
  N.put(0,0,-.061,.18,4.523,.18,0x717573,pole)
  N.put(0,0,0,.287,.472,.285,0x6b6e6c,pole)
  for(const k of [1,-1]){
   N.bar([0,0,4.231],[k*.763,0,4.523],.062,0x90948f)
   N.put(.932*k,0,4.471,.485,.105,.255,0x686c65,plain)
   N.put(.932*k,0,4.452,.428,.034,.225,0xece7d0,plain)
  }
  standFoot(N,0,0,.286,.286,4.556)
  const strips=[]
  for(let i=0;i<=10;i++){
   const v=6.447+i*.898
   strips.push([q(6.057+.052*v,v),q(14.42,v)])
  }
  for(let i=0;i<9;i++)strips.push([q(7.166+i*.899,5.572),q(7.166+i*.899,15.481)])
  seams(strips,.013,.232,0xb4ac9e)
  const g1=gateFrame(libraryStair.edge(-17.974)+.428,-17.974,-Math.PI/2)
  const base=libraryStair.top-g1.y0
  for(const u of [-.733,.733])g1.put(u,0,base-.022,.054,1.294,.068,0x595957,plain)
  g1.put(0,0,base+.421,1.734,.883,.081,0x4a4844,plain)
  g1.put(0,.05,base+.471,1.633,.788,.018,0xe4e3db,plain)
  // H099K. 유도 띠 남쪽의 붉은 주철 덮개 두 개. 사각이 차도 쪽이다.
  for(const [u,v,d,shape] of [[7.25,7.642,.826,plain],[8.417,7.156,.716,pole]]){
   const cover=gateFrame(...q(u,v),g.r)
   cover.put(0,0,.237,d,.015,d,0x664e3b,shape)
   cover.put(0,0,.252,d-.061,.009,d-.061,0x90715a,shape)
   for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
    if(shape===pole&&a*a+b*b>5)continue
    cover.put(a*.151,b*.125,.26,.087,.008,.063,0x73533d,plain,.514)
   }
  }
 }

 // 북쪽 생태연못의 도로 쪽 잔디·화강석과 긴 의자. 2026년 현장 사진 이후 계획 시설은 넣지 않는다.
 {
  const pond=D.areas[29]
  if(pond?.[0]==='water'&&Number.isFinite(pond.level)){
   const g=gateFrame(171.41,-75.479,-.452771),q=g.at,L=pond.level
   const last=seed
   seed=18562
   const bank=pond[1]
   const uv=local(171.41,-75.479,-.452771)
   clearBeds((x,z)=>{
    if(x<165||x>195||z< -100||z> -65)return false
    const [u,v]=uv(x,z)
    return u>3.23&&u<15.43&&v> -20.986&&v<4.862
   })
   const A=(u,v,y)=>{const [x,z]=q(u,v);return [x,L+y,z]}
   const culms=[],colors=[]
   const blade=(a,b,c,C)=>{culms.push(...a,...b,...c);const color=new T.Color(C);for(let i=0;i<3;i++)colors.push(color.r,color.g,color.b)}
   // 물가의 갈대 무리는 사월과 유월의 높이 차이가 크다. 전시 계절에는 녹색과 마른 잎을 섞는다.
   for(const [u,v,len,ang,m] of [[6.474,.342,2.691,-1.52,47],[6.733,-2.58,6.317,-1.43,129],[7.267,-8.014,3.477,-1.417,91],[8.386,-12.067,2.519,-.339,42],[11.006,-12.249,2.737,.711,61],[13.363,-8.459,2.592,1.489,37]]){
    for(let i=0;i<m;i++){
     const k=rand()*len,r=u+Math.cos(ang)*k+.924*(rand()-.5),s=v+Math.sin(ang)*k+.648*(rand()-.5)
     const h=.816+rand()*1.131,c=rand()>.26?0x708038:0x9d894e
     const stalk=(d,y)=>A(r+d,s+.031*y,y)
     const off=.114*(rand()-.5)
     blade(stalk(-.018,-.163),stalk(.019,-.163),stalk(off,h),c)
     for(let j=0;j<5;j++){
      const t=j*2.4+rand(),e=.236+.24*rand(),a=.107*j,b=a+.499+.238*rand()
      const pt=(p,w,y)=>A(r+Math.cos(t)*p+Math.sin(t)*w,s+Math.sin(t)*p-Math.cos(t)*w,y)
      const left=pt(e*.37,-.043,b-.126),right=pt(e*.37,.043,b-.126)
      const k=j%3===0?0x83914b:c
      blade(pt(0,0,a),left,right,k);blade(left,pt(e,0,b),right,k)
     }
     if(rand()<.317)cnueTube(stalk(off*.868,h*.89),stalk(off,h+.064),.036,0x86613d)
    }
   }
   const reeds=new T.BufferGeometry()
   reeds.setAttribute('position',new T.Float32BufferAttribute(culms,3));reeds.setAttribute('color',new T.Float32BufferAttribute(colors,3));reeds.computeVertexNormals()
   const sedges=new T.Mesh(reeds,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.917}))
   sedges.castShadow=sedges.receiveShadow=true;model.add(sedges)
   // 수면에서 떨어지지 않은 잎. 꽃의 수와 품종은 사진으로 판독하기 어렵다.
   for(const [u,v,d,n]of [[9.078,-.573,1.526,86],[11.223,-2.469,1.846,92],[9.597,-5.683,2.25,93],[10.474,-9.638,1.543,66],[12.743,.512,1.383,52]]){
    for(let i=0;i<n;i++){
     const a=rand()*6.283,r=Math.sqrt(rand())*d,[x,z]=q(u+Math.cos(a)*r,v+Math.sin(a)*r)
     if(!inside(bank,x,z)||level(x,z)>L-.099)continue
     const w=.117+.211*rand()
     part(x,L+.014+rand()*.019,z,w,.009,w*(.66+.327*rand()),[0x707737,0x878342,0x6c813c,0x729049,0x9e973d][i%5],a,pole)
    }
   }
   for(const [u,v,w,h,a]of [[12.761,2.766,1.47,.886,1.241],[13.728,1.51,1.691,.791,2.337],[14.86,-1.79,1.47,.946,.398],[14.269,-3.509,1.852,1.09,.351],[6.778,2.017,1.23,.834,.752],[6.224,-1.178,1.382,.764,1.839],[6.241,-.769,1.67,.584,2.597],[6.984,-4.965,1.327,.923,.683],[5.799,-9.762,1.327,.566,2.336],[7.97,-12.703,1.726,.826,1.971],[11.142,-12.761,1.331,.757,.159]]){
    const [x,z]=q(u,v)
    stone(x,level(x,z)+h*.193,z,w,h,w*.745,0x948e86,a)
   }
   seed=last
   // 1 N6·H103N의 두 긴 의자는 연석과 나란하다. 옛 축의 좌표는 갈대·돌에만 쓴다.
   const alongRoad=(u,v)=>q(u-.52+.103*v,v),axis=g.r+Math.atan(.103)
   for(const [u,v]of [[4.864,-5.019],[4.902,-8.626]]){
    const b=gateFrame(...alongRoad(u,v),axis+Math.PI/2)
    for(const t of [-.854,.854]){
     for(const s of [-1,1])b.put(t,.208*s,.04,.067,.425,.067,0x453e37)
     b.put(t,0,.422,.105,.053,.59,0x4d4640)
    }
    for(let i=-2;i<=2;i++)b.put(0,.114*i,.46,2.13,.065,.101,0x9b5c38)
    standFoot(b,0,0,2.13,.588,.525)
   }
   // N0의 낮은 어두운 판과 두 자리 의자는 기존 수량을 유지한다. 판의 글과 용도는 미확인.
   const info=gateFrame(...q(5.836,1.011),-2.003)
   for(const t of [-.411,.411])info.put(t,0,.04,.037,.728,.042,0x989a8a)
   info.put(0,0,.346,.916,.473,.057,0xabaca0)
   info.put(0,.035,.36,.893,.441,.035,0x463122)
   standFoot(info,0,.016,.917,.096,.819)
   // H102K에서 분기부의 함은 쌍등 뒤에 있다. 용도와 문 수는 보이지 않는다.
   const cabinet=gateFrame(186.694,-100.079,axis+Math.PI/2)
   standFoot(cabinet,0,0,1.41,.622,1.154)
   cabinet.put(0,0,-.172,1.41,.383,.621,0x9e9b90)
   cabinet.put(0,0,.199,1.249,.894,.515,0xb1b2ac)
   cabinet.put(0,0,1.081,1.317,.068,.598,0x949790)
   for(const u of [-.304,.304]){
    cabinet.put(u,.265,.227,.574,.824,.046,0xbabab2)
    cabinet.put(u*.257,.305,.589,.036,.123,.041,0x63655e)
   }
   const post=gateFrame(...alongRoad(3.914,-25.585),axis)
   standFoot(post,0,0,.29,.29,6.57)
   // I214K의 분기부에서 보이는 등주 띠와 작은 흰 상자. 용도와 표기는 단정하지 않는다.
   for(const h of [.276,2.864,3.064])post.put(0,0,h,.202,.049,.202,0xa4adab,pole)
   post.put(-.131,0,2.681,.155,.297,.183,0xc7c8bd)
   post.bar([-.172,0,2.691],[-.077,0,2.356],.013,0x424542)
   post.put(0,0,.006,.376,.253,.376,0xa7a393,pole)
   post.put(0,0,.221,.182,2.764,.182,0x686c68,pole)
   post.put(0,0,2.975,.134,3.611,.134,0xb6b9b4,pole)
   for(const s of [-1,1]){
    post.bar([0,0,5.997],[s*1.11,0,6.452],.046,rail)
    post.bar([0,0,6.246],[s*2.056,0,6.62],.068,rail)
    post.put(2.194*s,0,6.558,.654,.13,.276,0x535654)
    post.put(2.194*s,0,6.543,.511,.032,.22,0xe6e3ce)
   }
   // 양쪽 턱은 차도 생성부에서 그린다. 물가 쪽에 보도를 덧씌우지 않는다.
   // 1 N6의 맞은편 판석은 삼거리 직전의 폭이 좁아지는 아스콘에서 끝난다.
   const notch=[alongRoad(-3.047,-18.988),alongRoad(-5.376,-18.673),alongRoad(-5.451,-30.24),alongRoad(-2.958,-30.156)]
   cnueEntries.push(notch);reservePaving(notch)
   const foot=gateFrame(...alongRoad(-6.12,-22.287),axis+Math.PI/2)
   foot.put(0,0,.03,.204,.368,.204,0x88847c,pole)
   foot.put(0,0,.247,.103,2.701,.103,0x828780,pole)
   for(const s of [1,-1]){
    foot.bar([0,0,2.698],[s*.397,0,2.872],.046,rail)
    foot.bar([s*.397,0,2.872],[s*.697,0,2.73],.041,rail)
    foot.put(s*.659,0,2.39,.361,.342,.361,0xefecdc,ball)
    foot.put(s*.659,0,2.712,.443,.058,.443,0x7c8178,pole)
   }
   seat(...alongRoad(-8.49,-21.837),axis+Math.PI/2)
   grate(...alongRoad(2.889,-6.841),axis)
   grate(...alongRoad(2.917,13.851),axis)
   // H104K와 N6. 삼거리 쪽 흰 선이 안으로 접힌 뒤 황색선과 함께 끝난다.
   paint([alongRoad(.034,-21.896),alongRoad(2.919,-20.814)],.146)
   // 1 N6·K6·@181,-72 N0. 도서관 끝벽과 물풀 사이, 전정목 세 그루와 그 옆 낮은 관목이 보인다.
   // 물가 둔덕은 그늘 쪽으로 높아진다. 보도와 포장 모서리에서는 잎 끝을 물려 둔다.
   for(const [u,v,w,h]of [[6.273,3.039,1.418,1.264],[6.516,4.101,1.937,1.391],[7.757,4.766,1.58,1.593]]){
    bushes.push([...q(u,v),h,w,u<7?0x5a7d3e:0x789444])
   }
   for(const [u,v,w,h]of [[5.492,-2.731,1.681,.692],[6.173,-13.342,1.994,1.389],[4.875,-19.917,2.032,1.142],
     [15.934,5.19,1.363,.893],[16.997,5.318,1.663,1.037],[18.115,4.854,1.71,1.018]])bushes.push([...q(u,v),h,w,0xacbd89])
   // 회색 무창벽 아래의 주차공간과 횡단보도에 이어지는 바랜 붉은 바닥. 물가 길은 없다.
   const fore=[q(3.489,4.389),q(7.421,5.848),[182.623,-62.848],[179.198,-56.498],[176.348,-53.742],[166.186,-53.12],q(3.224,10.593)]
   paving(fore,0xc2baac,.221)
   const tip=[alongRoad(3.218,-3.984),alongRoad(4.84,-3.984),alongRoad(4.996,5.204),alongRoad(3.235,5.372)]
   const red=surface(192,576)
   red.fillStyle='#c8ab99';red.fillRect(0,0,192,576)
   for(let j=0;j<37;j++)for(let i=0;i<7;i++){
    const t=Math.cos(i*113.572+j*91.774+i*j)
    red.fillStyle=t<-.466?'#af6556':t>.49?'#d0b7a3':t>0?'#c4a28d':'#b87d6c'
    red.fillRect(i*28,j*15.6,27,15.1)
   }
   const toTip=local(171.41,-75.479,-.452771)
   cnueTiles.push({p:tip,c:red,h:.123,first:true,uv:(x,z)=>{
    const [u,v]=toTip(x,z)
    return [(u-.103*v-2.698)/1.79,1-(v+3.984)/9.413]
   }})
   const paved=(x,z)=>x>162&&x<185&&z> -80&&z< -51&&(inside(fore,x,z)||inside(tip,x,z))
   clearBeds(paved);land.paved.push(paved)
  }
 }
 // 올려다본 연못 뒤 사면에는 낮은 꽃과 수풀, 야산에서 끊긴 곳에 드러난 암반이 있다.
 {
  const keep=seed
  seed=20923
  for(const [u,v,len,angle]of [[187.354,-64.13,9.413,-.965],[188.264,-84.82,11.478,-.373],[196.529,-79.422,16.478,1.112],[198.147,-81.419,11.92,-1.58],[189.771,-72.919,5.269,.512]]){
   for(let i=0;i<Math.ceil(len/.7);i++){
    const a=u+.71*i*Math.cos(angle)+rand()*.719,b=v+.71*i*Math.sin(angle)+rand()*.727
    bushes.push([a,b,1.315+.839*rand(),1.421+1.244*rand()])
    if(i%5===2)stone(a,level(a,b)+.179,b,1.356,.973,.791,0x817968,angle+.712*i)
   }
  }
  for(let j=0;j<3;j++)for(let i=0;i<9;i++){
   const x=190.934+j*.983+.36*rand(),z=-62.556-i*.764
   stone(x,level(x,z)+.257,z,.992+rand(),.766+rand()*.429,.911+rand()*.473,i%3?0x776e5c:0x998f7f,i*.196)
  }
  for(const [p,h]of [[[[143.416,-37.251],[149.871,-53.616],[157.959,-69.021]],1.161],[[[164.553,22.024],[163.816,27.822],[153.243,29.279]],.794],[[[169.338,29.713],[176.716,30.833],[182.562,32.06]],.581]])greenEdge(p,h,.983)
  for(const [x,z]of [[158.523,25.693],[160.202,24.396],[166.472,29.858],[150.148,27.083],[167.243,31.596]])for(let i=0;i<11;i++)petals.push([x+rand()*2.047,z+rand()*1.413,.712+rand()*.462,1.051,0xde9bae])
  seed=keep
 }
 // 체육관 후문. 네 봉 사이로 사람만 지나고 차도는 봉 앞에서 끝난다.
 {
  const g=gateFrame(-262.45,-10.95,-.752),q=g.at
  // TG002K·E1-6. 후문 차량용 포장의 끝은 볼라드까지, 그 너머는 붉은 보도가 이어진다.
  const end=[q(-2.862,-1.2),q(2.862,-1.2),q(2.862,.104),q(-2.862,.104)]
  cnueEntries.push(end);reservePaving(end)
  for(const s of [-1,1]){
   for(let v=-13.5;v<4.7;v+=.56){
    const [x,z]=q(s*2.96,v)
    part(x,level(x,z)-.04,z,.18,.246,.56,0xc9c6bb,g.r)
   }
   for(const v of [-6.15,-2.25]){
    const [x,z]=q(s*4.35,v),p=gateFrame(x,z,g.r)
    p.put(0,0,0,.87,3.35,.68,0xb9b8b5)
    p.put(0,0,3.35,.97,.104,.83,0xdbdcd6)
    for(let i=1;i<8;i++)p.put(0,0,i*.41,.882,.018,.69,0x848582)
   }
   for(const v of [-7,-5.32,-3.64,-1.96])paint([q(s*2.02,v),q(s*2.76,v)],.64)
   paint([q(s*2.02,-8),q(s*2.02,.12)])
  }
  for(const u of [-2.02,-.674,.674,2.02]){
   const [x,z]=q(u,0),y=level(x,z)
   for(const [a,w,h,col] of [[.09,.24,.06,0x414442],[.15,.19,.42,0xbdc2c2],[.398,.198,.068,0xe4ad32],[.527,.197,.03,0x747878]]){
    part(x,y+a,z,w,h,w,col,0,pole)
   }
  }
  paint([q(0,-20),q(0,-.74)],.128,yellow)
  grate(...q(-2.48,.16),g.r)
  const board=gateFrame(...q(5.92,-11.3),g.r-Math.PI/2)
  for(const u of [-3.2,0,3.2])board.put(u,0,0,.13,2.27,.13,0xbfc0b7)
  board.put(0,0,.67,6.46,1.51,.14,0x215745)
  board.put(0,0,2.18,6.76,.12,.55,0xc7c3bd)
  for(let i=0;i<8;i++)bushes.push([...q(5.97,-14.1+i*.84),.61,1.29])
 }

 // 과학관과 홍익관 사이. 두 진입로가 갈라지기 전까지는 넓은 회색 마당이다.
 {
  const edge=[[-35.5,-74.3],[-26.4,-74.7],[-20.2,-77.1],[-16.8,-79.13],[-13.5,-82.3],[-11.12,-85.2],[-7.8,-85.5],[1,-82.66],[8,-79.6],[6,-70.3],[-8,-65.6],[-20,-64.6],[-22.4,-65],[-34.7,-69.81]]
  asphaltPatch(edge)
  const mouth=(x,z)=>x> -34&&x< -9&&z> -85&&z< -70&&(inside(edge,x,z)||edgeDistance(edge,x,z)<.8)
  aprons.push(mouth)
  // 홍익관 앞. A32 정원과 입구를 잇는 층계와 과수원길 G60의 돌좌석은 서로 다른 곳이다.
  const H=gateFrame(16.3655,-93.3452,-.356961),q=H.at
  const rect=(s,t,a,b)=>[q(s,a),q(t,a),q(t,b),q(s,b)]
  const pt=(u,v,y)=>{const [x,z]=q(u,v);return [x,y,z]}
  const garden=[q(-17.779,6.942),q(-17.44,3.018),q(-7.714,2.716),q(13.188,2.246),q(21.096,4.936),q(27.094,1.711),orchard.at(585,210),orchard.at(604,252),orchard.at(556,272),orchard.at(524,301),orchard.at(481,261),orchard.at(395,213),orchard.at(372,224),[37.068,-73.527],q(20.563,12.007),q(8.419,12.051),q(4.508,11.282),q(-9.034,10.791),q(-17.82,9.917)]
  paving(garden,0xbfb9ae,.136)
  const joints=[]
  for(let i=-17;i<20;i+=2.153)joints.push([q(i,3.22),q(i,10.814)])
  for(const d of [4.508,6.643,8.829])joints.push([q(-17.157,d),q(19.673,d)])
  seams(joints,.018,.153,0x9f9c95)
  function stair(s,w,a,b,n,low,high){
   const t=(b-a)/n,dy=(high-low)/n,steps=[]
   for(let j=0;j<n;j++){
    const v=b-t*j,h=low+dy*(j+1)
    steps.push([rect(s-w/2,s+w/2,v-t-.006,v+.005),h])
    plainBeam(pt(s-w/2+.045,v-.044,h+.009),pt(s+w/2-.045,v-.044,h+.009),.018,0x8c8575,.056)
   }
   cutSteps({y0:0},steps,0xb9b1a2,0x8f867b)
   const keep=(x,z)=>x>11&&x<52&&z> -84&&z< -54&&inside(rect(s-w/2-.109,s+w/2+.109,a,b),x,z)
   clearBeds(keep);land.paved.push(keep)
  }
  stair(6.369,3.639,11.702,19.08,17,4.378,7.083)
  // A30·32. 정원의 두 턱 안은 흙과 잔디가 섞이고 계단 오른쪽에는 작은 침엽수가 모인다.
  for(const [l,r,a,b,c]of [[-16.24,3.621,12.418,16.259,0x968957],[-16.47,3.986,16.831,19.671,0x899257],[8.673,14.362,13.576,19.407,0x89854e],[21.148,28.127,13.791,17.847,0x78884d]])verge(rect(l,r,a,b),c,.176)
  for(const [u,v,h,w]of [[-13.924,14.55,1.557,2.71],[-8.479,15.137,1.363,2.483],[-5.324,14.883,1.614,2.094],[-3.39,14.371,1.915,3.236],[1.55,14.486,1.609,2.741],[10.482,16.383,1.439,2.662],[13.008,16.129,1.223,2.189],[23.624,16.331,1.56,2.552],[27.074,16.051,1.609,2.633]]){
   bushes.push([...q(u,v),h,w,h>1.593?0x74945f:0xbcc78b])
  }
  // 정원 낮은 벽돌 쌓기. 참이 갈라지는 자리와 전면의 붉은 단풍나무 두 주 앞을 비운다.
  const bricks=(a,b,offset,height)=>{
   const n=Math.ceil((b-a)/.841)
   for(let i=0;i<n;i++){
    const u=lerp(a,b,(i+.5)/n),[x,z]=q(u,offset)
    const h=level(x,z),w=(b-a)/n
    part(x,h-.247,z,w+.011,height+.24,.431,0xa15b40,H.r)
    for(let j=1;j<height/.119;j++)part(x,h+.113*j,z,w+.002,.017,.439,0xc49375,H.r,plain)
    part(x,h+height-.013,z,w+.019,.091,.524,0xc59775,H.r)
   }
  }
  for(const [a,b,o,h]of [[-17.756,4.345,12.089,.553],[-16.241,3.562,16.552,.923],[-16.583,4.318,19.893,1.042],[8.437,15.51,19.781,.946],[8.51,14.531,13.184,.497],[21.089,28.323,13.484,.551]])bricks(a,b,o,h)
  for(const u of [4.374,8.353]){
   plainBeam(pt(u,11.614,6.944),pt(u,19.282,4.321),.751,0x9e553e,.278)
   plainBeam(pt(u,11.614,7.336),pt(u,19.282,4.727),.081,0xbf8d70,.307)
  }
  for(const [l,r,d]of [[-16.27,3.376,18.781],[-16.21,3.09,11.739],[9.044,14.916,18.991],[20.691,28.209,14.361]]){
   const n=Math.ceil((r-l)/1.116)
   for(let i=0;i<n;i++){
    const [x,z]=q(lerp(l,r,(i+.5)/n),d+.174*Math.cos(i*3.1))
    bushes.push([x,z,1.053+.184*Math.sin(i),1.394+.133*Math.cos(i*2),i%3?0xabb984:0xb8c683])
   }
  }
  for(const [x,z,r]of [[9.432,-72.931,.383],[19.238,-69.381,.383],[36.134,-65.651,-.93]])seat(x,z,r,1.713)
  // 6 K0에서 보이는 세 줄 흰 울타리와 CF03K의 서남쪽 돌계단·단차 화단.
  // 옛 옹벽은 건물 옆 38면의 출입단과 정원으로 오르는 계단 두 곳을 관통하고 있었다.
  {
   const {r,mid,half,toe,run,front}=westHall,g=gateFrame(-4.373,-110.869,r),a=g.at
   const pt=(u,v,h)=>{const [x,z]=a(u,v);return [x,h,z]}
   const h=(u,v)=>level(...a(u,v)),edge=(l,m,t,b)=>[a(l,t),a(m,t),a(m,b),a(l,b)]
   const A=mid-half,B=mid+half,n=10,L=run/n
   const low=h(toe-.092,mid)+.226,high=h(toe+run+.318,mid)+.113
   const top=t=>lerp(low,high,t),wallH=h(7.144,11.467)+.098
   const left=A-.159,right=B+.159
   // 보도 안의 둥근 덮개와 두 칸 사각 덮개는 포장의 기울기를 따른다.
   const blockUV=(x,z)=>{const [u,v]=hallUV(x,z);return [u/3.232,-v/3.232]}
   cnueTiles.push({map:hallTexture,uv:blockUV,first:true,roads:[48]})
   hallTiles(edge(4.414,7.535,2.638,5.183),.224)
   hallTiles(edge(4.428,5.435,5.132,A+.118),.224)
   hallTiles(edge(4.423,toe+.029,A-.191,B+.228),.224)
   for(const [v,w]of [[17.131,21.307],[21.307,25.766],[25.766,29.113]]){
    const p=t=>a(4.448-.316*Math.max(t-25.766,0),t)
    hallTiles([p(v),a(front(v),v),a(front(w),w),p(w)],.224)
   }
   slopeLid(...a(4.169,9.527),.706,.236)
   for(const u of [3.679,4.199]){
    const v=11.978,o=(d,t,y)=>roadPoint(g,u+d,v+t,y)
    plainBeam(o(0,-.393,.233),o(0,.393,.233),.018,0x474747,.517)
    plainBeam(o(0,-.355,.243),o(0,.355,.243),.011,0x665d53,.442)
    for(let j=-3;j<=3;j++)plainBeam(o(-.207,.093*j,.252),o(.207,.093*j,.252),.005,0x4e4b46,.026)
   }
   const keep=edge(toe-.022,toe+run+.022,A-.281,B+.281)
   reservePaving(keep)
   paving(edge(toe+run-.022,8.168,A-.029,B+.029),0xbeb8aa,.131)
   const stone=[]
   for(let i=0;i<n;i++){
    const u=toe+i*L,y=top((i+1)/n)
    stone.push([edge(u-.001,u+L+.001,A-.013,B+.013),y])
    plainBeam(pt(u+.058,A+.027,y+.004),pt(u+.058,B-.027,y+.004),.012,0x918f86,.041)
    for(const v of [mid-.582,mid+.582])plainBeam(pt(u+.082,v,y+.004),pt(u+L-.011,v,y+.004),.008,0x9e9b93,.012)
   }
   cutSteps({y0:0},stone,0xc3c0b7,0x918d82)
   // 남쪽 네 가로판은 돌단 경사를 따라가고 북쪽 세 가로판은 기존 옹벽 상단으로 꺾인다.
   function barrier(u,v,x,z,d,y,t){
    const len=Math.hypot(x-u,z-v),du=(z-v)*d/(2*len),dv=(u-x)*d/(2*len)
    stacked.wall([a(u-du,v-dv),a(x-du,z-dv),a(x+du,z+dv),a(u+du,v+dv)],y,t)
   }
   function rail(u,v,x,z,y,t,bars=3){
    const spans=Math.max(1,Math.ceil(Math.hypot(x-u,z-v)/1.639))
    for(let j=0;j<=spans;j++){
     const k=j/spans
     part(...pt(lerp(u,x,k),lerp(v,z,k),lerp(y,t,k)),.067,1.016,.078,0x777f80,r,plain)
    }
    for(let j=0;j<bars;j++){
     const b=.189+j*.69/(bars-1)
     plainBeam(pt(u,v,y+b),pt(x,z,t+b),bars===3?.212:.147,0xe3e3dd,.076)
    }
   }
   function masonry(u,v,x,z,y,wide=.369){
    const len=Math.hypot(x-u,z-v),dr=r-Math.atan2(z-v,x-u),count=Math.ceil(len/1.179)
    const pos=(f,t)=>pt(lerp(u,x,f),lerp(v,z,f),t)
    const foot=Math.min(h(u,v),h(x,z),low)-.34
    for(let j=0;j<count;j++){
     const t=(j+.5)/count,b=Math.min(y-.143,h(lerp(u,x,t)-.32,lerp(v,z,t))-.276)
     part(...pos(t,b),len/count+.011,y-b-.062,wide,j%4?0xa19f96:0x9d9e97,dr)
     part(...pos(t,y-.088),len/count-.006,.088,wide+.042,0xc6c5ba,dr)
     for(let a=y-.439;a>b+.147;a-=.422)part(...pos(t,a),len/count,.013,wide+.009,0x848780,dr,plain)
     if(j)part(...pos(j/count,b),.015,y-b-.089,wide+.011,0x82837b,dr,plain)
    }
    barrier(u,v,x,z,wide+.04,foot,y+.988)
   }
   // 38면 입구 옆 짧은 담과 남쪽 담은 보행 통로를 사이에 두고 끝난다.
   masonry(5.43,-12.479,5.313,-3.615,7.19)
   rail(5.43,-12.479,5.313,-3.615,7.19,7.19)
   masonry(7.482,5.167,5.442,5.167,wallH)
   masonry(5.442,5.167,5.442,left,wallH)
   masonry(5.442,left,toe+run+.207,left,wallH,.314)
   rail(7.482,5.167,5.442,5.167,wallH,wallH)
   rail(5.442,5.275,5.442,left-.066,wallH,wallH)
   rail(5.442,left,toe+run+.192,left,wallH,wallH)
   for(const v of [left,right]){
    for(let j=0;j<n;j++){
     const u=toe+(j+.5)*L
     if(v===left&&u>5.442)continue
     const y=top((j+1)/n)
     part(...pt(u,v,y-.514),L+.013,.577,.314,0x8c8d85,r)
    }
    const t=v===left?(5.442-toe)/run:1,b=toe+run*t
    plainBeam(pt(toe,v,low+.143),pt(b,v,top(t)+.143),.163,0xb4b3aa,.336)
    barrier(toe,v,b,v,.327,low-.334,top(t)+1.192)
   }
   rail(toe+.047,right,toe+run,right,low+.204,high+.204,4)
   // 높이가 다른 세 개의 붉은 단. 같은 높이로 놓인 한 단 안에서 보도 쪽 노출 높이가 달라진다.
   const turns=[right,21.307,25.766,29.113]
   const inner=[7.655,7.688,9.193,8.829]
   const tops=[6.382,5.856,5.196],length=[.42,.309,.367]
   function brick(p,q,cap,base,depth){
    const [x,z]=p,[X,Z]=q,L=Math.hypot(X-x,Z-z),d=-Math.atan2(Z-z,X-x)
    const along=(k,h)=>[lerp(x,X,k),h,lerp(z,Z,k)]
    const n=Math.ceil(L/.862)
    for(let i=0;i<n;i++){
     const f=(i+.5)/n
     part(...along(f,base),L/n+.008,Math.max(.088,cap-base-.06),depth,0x9d5941,d)
     part(...along(f,cap-.085),L/n-.006,.085,depth+.058,0xc18763,d)
    }
    for(let h=cap-.151;h>base+.114;h-=.135)plainBeam(along(0,h),along(1,h),.014,0xbe8668,depth+.009)
    const du=(Z-z)*depth/(2*L),dv=(x-X)*depth/(2*L)
    stacked.wall([[x-du,z-dv],[X-du,Z-dv],[X+du,Z+dv],[x+du,z+dv]],base,cap)
   }
   for(let i=0;i<3;i++){
    const v=turns[i],w=turns[i+1],x=front(v),z=front(w),cap=tops[i]
    const floor=Math.min(h(x-.311,v),h(z-.311,w))-.247
    brick(a(x,v),a(z,w),cap,floor,length[i])
    const end=inner[i+1],height=h(end,w)+[.622,.992,1.106][i]
    const m=Math.ceil((end-z)/.729)
    for(let j=0;j<m;j++){
     const l=lerp(z,end,j/m),b=lerp(z,end,(j+1)/m)
     const base=Math.min(h(l,w+.282),h(b,w+.282),cap-.298)-.249
     brick(a(l,w),a(b,w),lerp(cap,height,(j+.5)/m),base,.417)
    }
    verge([a(x+.162,v+.131),a(inner[i],v+.131),a(end,w-.137),a(z+.162,w-.137)],i===0?0x8a895c:i===1?0x96945f:0x838a55,.144)
   }
  }
  // 홍익관 정원. G62의 기둥과 가로살, 팔각 탁자, 두 줄 걸상과 처마 안쪽 서까래.
  {
   const p=gateFrame(27.223,-74.393,.373),{y0}=p,r=Math.PI/4
   const xy=(j,R)=>p.at(Math.cos(r*j)*R,Math.sin(r*j)*R)
   const pt=(j,R,h)=>{const [x,z]=xy(j,R);return [x,y0+h,z]}
   const ring=Array.from({length:8},(_,j)=>xy(j+.5,2.476))
   const clear=(x,z)=>(x-27.223)**2+(z+74.393)**2<7.55
   land.paved.push(clear);clearBeds(clear)
   cutSteps({y0},[[ring,.127]],0xb5a38b,0x9f7962)
   const tan=0x924f26,wood=0x653219,metal=0x3b3934,pos=[],colors=[]
   function tri(a,b,c,color){
    pos.push(...a,...b,...c)
    const t=new T.Color(color);for(let i=0;i<3;i++)colors.push(t.r,t.g,t.b)
   }
   for(let j=0;j<8;j++){
    const a=j+.5,b=j+1.5,[x,z]=xy(a,2.04)
    part(x,y0-.153,z,.383,.458,.387,0xd4c9b8,.373-a*r,plain)
    part(x,y0+.272,z,.206,2.446,.206,wood,0,pole)
    part(x,y0+2.29,z,.281,.22,.281,tan,.373-a*r,plain)
    part(x,y0+.758,z,.247,.034,.247,tan,0,pole)
    if(j!==5){
     cnueTube(pt(a,2.042,.996),pt(b,2.042,.996),.104,0xa15e30)
     for(const R of [1.685,1.871,2.055])plainBeam(pt(a,R,.582),pt(b,R,.582),.088,R<1.8?0x9a5228:0xb56d35,.179)
     plainBeam(pt(a,1.82,.469),pt(b,1.82,.469),.171,wood,.125)
     for(const f of [.157,.824]){
      const q=pt(a,1.774,0),s=pt(b,1.774,0),u=lerp(q[0],s[0],f),v=lerp(q[2],s[2],f)
      part(u,y0+.119,v,.106,.394,.101,tan,.373-(j+1)*r,plain)
     }
    }
    plainBeam(pt(a,2.04,2.523),pt(b,2.04,2.523),.18,wood,.214)
    plainBeam(pt(a,2.619,2.446),pt(b,2.619,2.446),.131,0x6e3924,.129)
    tri(pt(0,0,.974),pt(a,1.023,.974),pt(b,1.023,.974),j%2?0xc17a40:0xb87136)
    plainBeam(pt(a,1.001,.919),pt(b,1.001,.919),.121,0xa05d2f,.086)
    if(j%2===0)cnueTube(pt(j,.528,.135),pt(j,.528,.939),.111,tan)
    for(const [r1,r2,h1,h2,c]of [[2.687,.801,2.557,3.335,0x545c5e],[.801,.141,3.335,3.585,0x574b3a],[.149,0,3.594,3.6,metal],[2.586,.024,2.478,3.507,tan]]){
     tri(pt(a,r1,h1),pt(b,r1,h1),pt(b,r2,h2),c);tri(pt(b,r2,h2),pt(a,r2,h2),pt(a,r1,h1),c)
    }
    for(let k=0;k<7;k++){
     const f=k/7,t=(R,h)=>{const q=pt(a,R,h),p=pt(b,R,h);return [lerp(q[0],p[0],f),q[1],lerp(q[2],p[2],f)]}
     plainBeam(t(2.594,2.409),t(.621,3.177),.116,k%2?0x6a351c:0x7d391d,.08)
     plainBeam(t(2.702,2.57),t(.676,3.398),.032,k===0?0x292a29:0x474444,k===0?.122:.038)
    }
   }
   const surface=new T.BufferGeometry()
   surface.setAttribute('position',new T.Float32BufferAttribute(pos,3));surface.setAttribute('color',new T.Float32BufferAttribute(colors,3));surface.computeVertexNormals()
   const cap=new T.Mesh(surface,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.81}))
   cap.castShadow=cap.receiveShadow=true;model.add(cap)
   p.put(0,0,3.571,.219,.22,.219,metal,pole)
   solid.push(['홍익관 정자 탁자',0,Array.from({length:8},(_,j)=>xy(j+.5,1.017)),[]])
  }
  // 54번 진입부 반사경 두 장과 쌍등, 도색은 돌아 들어오는 차량 방향을 따른다.
  addApron([[2.296,-132.833],[6.464,-131.418],[11.542,-129.982],[8.384,-121.578],[5.161,-121.704],[2.093,-123.016],[-.532,-125.859]])
  aprons.push((x,z)=>x>=35&&x<73&&z> -146.203&&z< -134.83&&inside(D.areas[22][1],x,z))
  manhole(1.932,-129.452)
  // 굽이 모서리의 짧은 회색 턱. 48번 인도와 54번 입구가 만나는 쪽은 반사경 주변까지 녹지로 남는다.
  // 경계가 나무에 가린 뒤쪽과 식재 높이는 추정이다.
  {
   const s=gateFrame(8.4,-132.8,-.344),a=s.at
   const edge=[[1.151,-2.714],[1.124,.741],[1.245,1.315],[1.521,1.678],[1.963,1.935],[2.7,2.129],[4,2.167],[6.47,2.124],[6.855,1.987],[7.179,1.641],[7.359,.945],[7.45,-1.083]].map(p=>a(...p))
   paving([...edge,a(6.486,-1.221),a(4.638,-1.501),a(3.182,-1.985),a(2.309,-2.319)],0x899052,.149)
   along(edge,1.066,(pt,r,L)=>{
    plainBeam(pt(.003,.167),pt(.997,.167),.172,0xb8b5aa,.149)
    plainBeam(pt(.003,.251),pt(.997,.251),.015,0xd1cbbe,.157)
   })
   const mirror=gateFrame(...a(1.804,.804),1.346)
   mirror.put(0,0,.089,.216,.202,.216,0x8d8c85,pole)
   mirror.put(0,0,.178,.079,2.379,.079,0xb45330,pole)
   for(const side of [-1,1]){
    const [x,z]=mirror.at(side*.473,0)
    const face=gateFrame(x,z,1.346+side*.727+Math.PI*.5),h=mirror.y0-face.y0
    mirror.bar([0,0,2.172],[side*.487,0,2.172],.065,0x8d4d3a)
    face.put(0,0,1.962+h,.421,.421,.092,0xbe5437,ball)
    face.put(0,.058,1.984+h,.377,.377,.073,0x9da8ae,ball)
   }
   standFoot(mirror,0,0,.184,.184,2.556)
   const light=gateFrame(...a(3.768,1.666),-.336)
   light.put(0,0,.097,.276,.235,.276,0x93948e,pole)
   light.put(0,0,.287,.14,4.98,.14,0x818789,pole)
   for(const h of [.477,3.831,4.956])light.put(0,0,h,.188,.069,.188,0x69726f,pole)
   for(const sign of [-1,1]){
    light.bar([0,0,4.94],[sign*.829,0,5.216],.053,0x515453)
    light.put(sign*.841,0,5.158,.248,.239,.249,0xf0ecd4,ball)
    light.put(sign*.841,0,5.49,.625,.148,.615,0x585952,pole)
   }
   standFoot(light,0,0,.248,.248,5.388)
   // 장애인면 안에 서 있던 표지 지주는 주차 후면선 밖에 두고 판이 통로를 향하게 한다.
   const west=gateFrame(...a(4.383,12.836),s.r+Math.PI)
   parkingSign(...west.at(0,0),west.r)
   standFoot(west,0,0,.092,.092,1.896)
  }
  // 6 N0·Y034N. 노랑 사선은 중앙 차로를 둘러싼 테두리다. 수목 뒤에 가려진 끝 글자는 획의 길이만 표시한다.
  {
   const m=gateFrame(15.91,-127.61,-.342),q=m.at
   const [x,z]=q(6.29,2.697)
   stencil(x,z,m.r+Math.PI/2,5.48,12.646,c=>{
    c.beginPath();c.rect(-2.703,-6.26,5.406,12.52);c.clip()
    c.fillStyle=c.strokeStyle='#deb54e';c.lineWidth=.08
    c.strokeRect(-2.678,-6.24,5.362,12.48)
    for(let b of [0,1]){
     c.save();if(b)c.rotate(Math.PI)
     for(let i=-1;i<9;i++){
      const y=-6.23+i*1.631
      c.beginPath();c.moveTo(-2.688,y);c.lineTo(-2.098,y+.754);c.lineTo(-2.098,y+1.519);c.lineTo(-2.688,y+.765);c.fill()
     }
     for(let i=-1;i<5;i++){
      const x=-2.696+i*1.643
      c.beginPath();c.moveTo(x,-6.247);c.lineTo(x+.633,-5.653);c.lineTo(x+1.368,-5.653);c.lineTo(x+.735,-6.247);c.fill()
     }
     c.restore()
    }
    c.save();c.translate(0,3.491)
    c.lineWidth=.136;c.beginPath();c.arc(0,0,1.047,0,Math.PI*2);c.stroke()
    c.beginPath();c.moveTo(-.737,.731);c.lineTo(.746,-.73);c.stroke()
    c.beginPath();c.moveTo(-.349,.492);c.lineTo(-.349,-.498);c.lineTo(.12,-.498);c.arc(.12,-.227,.271,-Math.PI/2,Math.PI/2);c.lineTo(-.349,.043);c.stroke()
    c.restore()
    c.fillStyle='#eeeadd'
    // 가려진 문구는 판독한 듯 쓰지 않고, 남아 있는 좌우 도료의 위치와 벗겨진 부분을 표시한다.
    for(const [u,v,w,h]of [[-.98,-3.94,.21,1.097],[-1,-4.01,.819,.202],[-.559,-3.89,.196,.779],[-1.043,-3.274,.891,.196],[.212,-4.11,.638,.212],[.25,-3.259,.609,.183],[.561,-3.887,.183,.535],[.972,-4.229,.208,1.309],[-1.187,-1.774,2.22,.226],[-.662,-1.466,.216,.359],[.229,-1.43,.196,.296],[-1.142,-1.043,.621,.16],[-.414,-1.024,.573,.215],[.288,-1.057,.761,.217],[-.958,-.448,1.912,.212],[-.85,-.208,.19,.499],[.704,-.223,.181,.533],[-.87,.353,1.816,.177],[-.106,-.191,.197,.414]]){
     c.fillRect(u,v,w,h)
    }
    for(let j=0;j<341;j++)c.clearRect(2.592*Math.sin(j*45.017),4.922*Math.sin(j*.742),.016+(j%5)*.013,.046)
   },.109)
  }
  grate(14.224,-124.066,-.374)
  grate(32.539,-124.318,-.374)
  const m=gateFrame(-4.373,-110.869,-.352)
  // 0 K3·K5·N5, CF01K·CF02N. 차도에서 보이는 잔디블록 구간에 구획선과 고무턱은 보이지 않는다.
  // 의자 뒤로 뻗은 보도는 소나무 앞에서 서쪽의 광장으로 돌아간다.
  {
   const q=m.at,uv=local(-4.373,-110.869,m.r)
   const front=-2.806,turn=20.6
   const side=v=>-7.717-.01553*v
   const arc=(a,r)=>q(-14.75+r*Math.cos(a),turn+r*Math.sin(a))
   const mid=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)]
   const edge=[[-3.004,front],[-3.171,5.717],[-3.246,12.978],[-3.425,23.25],[-3.616,25.866],[-4.286,27.532]].map(a=>q(...a))
   const A=Array.from({length:11},(_,i)=>arc(i*Math.PI/20,6.713))
   const B=Array.from({length:11},(_,i)=>arc(i*Math.PI/20,4.327))
   const street=[q(side(front),front),...A]
   const inner=[q(side(front)-2.386,front),...B]
   const foot=mid(A[6],A[7],.256)
   // 차도와 보도 각각 한 번만 분할한다. 휘어진 구간은 회전 안쪽부터 보도 폭을 유지한다.
   for(let j=1;j<street.length;j++)hallTiles([street[j-1],street[j],inner[j],inner[j-1]],.183)
   hallTiles([B[10],A[10],q(-19.118,27.352),q(-18.697,24.896)],.158)
   const fore=[q(-10.368,-21.159),q(-7.826,-21.028),q(-3.729,-20.814),q(-3.134,-20.424),q(-3.011,-14.61),q(-2.953,-11.161),edge[0],street[0],inner[0],q(-10.058,-11.248)]
   hallTiles(fore,.175)
   const curb=(a,b)=>along([a,b],.842,(pt,r,w,i)=>{
    const p=t=>pt(t,.123)
    plainBeam(p(0),p(1),.148,i%4?0xbebcb5:0xb1afa9,.151)
   })
   const curbFore=[q(-3.341,-20.741),q(-3.263,-14.61),q(-3.162,-11.16),q(-3.179,-3.825)]
   for(let i=1;i<curbFore.length;i++)curb(curbFore[i-1],curbFore[i])
   for(let i=1;i<street.length;i++)curb(street[i-1],street[i])
   curb(A[10],q(-18.906,27.358))
   // 0 두 시점에서 모양이 겹치는 원형 둘과 사각 하나. 격자·덮개 무늬는 주차면에 함께 그린다.
   const turf=surface(mobileGraphics?192:256,mobileGraphics?768:1024)
   const wide=8.4,length=31
   turf.scale(turf.canvas.width/wide,turf.canvas.height/length)
   turf.translate(11.2,3)
   turf.fillStyle='#918864';turf.fillRect(-11.2,-3,wide,length)
   for(let j=0;j<175;j++)for(let i=0;i<48;i++){
    const u=-11.338+.18*i+.09*(j%2),v=-3.082+.18*j
    const tone=(3261*i+47*j+53*i*j+13*j*j+29*i*i)%113
    turf.fillStyle=tone<23?'#a49a78':tone<69?'#8d905f':tone<96?'#93905a':'#b1a787'
    turf.fillRect(u,v,.168,.168)
    turf.fillStyle=['#757d46','#727141','#828349','#817c49','#979451'][tone%5]
    turf.fillRect(u+.033,v+.031,.101,.104)
   }
   const covers=[[-6.744,15.188,false],[-4.969,12.611,false],[-5.299,11.481,true]]
   for(const [u,v,square]of covers){
    turf.save();turf.translate(u,v)
    for(const [r,c]of [[.365,'#4c4337'],[.333,'#827157'],[.294,'#554635'],[.263,'#725d4d']]){
     turf.fillStyle=c
     if(square)turf.fillRect(-r,-r,2*r,2*r)
     else{turf.beginPath();turf.arc(0,0,r,0,2*Math.PI);turf.fill()}
    }
    turf.fillStyle='#564838'
    for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
     if(!square&&i*i+j*j>6)continue
     turf.fillRect(i*.083-.024,j*.083-.024,.051,.051)
    }
    turf.restore()
   }
   const grass=[...edge,q(-6.286,27.681),q(-8.473,26.481),foot,...A.slice(0,7).reverse(),street[0]]
   paving(grass,0xffffff,.118,paintedMap(turf),(x,z)=>{
    const [u,v]=uv(x,z);return [(u+11.2)/wide,1-(v+3)/length]
   })
   // 흰 도로선 바깥의 얇은 포장 경계는 높이를 낮춰 차가 넘어가는 부분으로 둔다.
   const edgeBand=[[-3.177,front],[-3.332,5.717],[-3.406,12.978],[-3.595,23.25],[-3.792,25.866],[-4.478,27.55]].map(a=>q(...a))
   along(edgeBand,.916,(pt,r,w,i)=>plainBeam(pt(0,.11),pt(1,.11),.079,i%3?0xbebdb4:0xb5b5ac,.139))
   // 등받이와 좌판은 각각 가로살, 바깥의 두 팔걸이는 밝은 금속 고리다.
   for(const v of [.386,3.552,6.875,10.067]){
    const g=gateFrame(...q(side(v)-1.958,v),m.r+Math.PI/2)
    const at=(u,v,h)=>{const [x,z]=g.at(u,v);return [x,g.y0+h,z]}
    for(const u of [-.841,.841]){
     for(const s of [-1,1]){
      const [x,z]=g.at(u,s*.199)
      cnueTube([x,level(x,z)+.114,z],at(u,s*.147,.584),.048,0x474c48)
     }
     plainBeam(at(u,-.223,.571),at(u,.243,.571),.049,0x484743,.082)
     const arm=[[-.319,.926],[-.223,.832],[.142,.817],[.232,.762],[.246,.693],[.21,.602]]
     for(let j=1;j<arm.length;j++)cnueTube(at(u,...arm[j-1]),at(u,...arm[j]),.034,0xa4a49a)
     cnueTube(at(u,-.169,.554),at(u,-.357,1.044),.041,0x626561)
    }
    for(let j=0;j<4;j++){
     g.put(0,-.165+.113*j,.604,1.794,.047,.099,j%2?0x754437:0x814735,plain)
     g.put(0,-.208-.038*j,.684+.094*j,1.756,.083,.052,j===1?0x794232:0x68372b,plain)
    }
    standFoot(g,0,-.037,1.787,.571,1.043)
   }
   // 황회색 줄기와 나무 사이의 두 갈래 등주. 뒤쪽 작은 등은 아래 광장에 있다.
   const lamp=gateFrame(...q(-10.907,10.703),m.r+Math.PI/2)
   const head=(u,h)=>{const [x,z]=lamp.at(u,0);return [x,lamp.y0+h,z]}
   lamp.put(0,0,-.048,.257,.441,.262,0x656961,pole)
   lamp.put(0,0,.351,.122,4.587,.122,0x8e908a,pole)
   for(const h of [.417,4.466,4.822])lamp.put(0,0,h,.179,.054,.179,0x727674,pole)
   for(const sign of [-1,1]){
    const arm=[[0,4.791],[.085,4.989],[.294,5.121],[.563,5.105],[.756,4.964],[.827,4.79],[.827,4.66]]
    for(let i=1;i<arm.length;i++)cnueTube(head(sign*arm[i-1][0],arm[i-1][1]),head(sign*arm[i][0],arm[i][1]),.043,0x90918b)
    lamp.put(sign*.827,0,4.553,.241,.137,.241,0x6e7369,pole)
    lamp.put(sign*.827,0,4.504,.61,.069,.61,0x787a72,pole)
    lamp.put(sign*.827,0,4.287,.19,.168,.19,0xe5e2d0,ball)
    lamp.put(sign*.827,0,4.366,.431,.024,.431,0x82817a,pole)
   }
   standFoot(lamp,0,0,.227,.223,5.013)
   for(let j=0;j<29;j++){
    const v=-2.399+j*.823,u=side(v)-2.963
    if(Math.abs(v-10.703)<.294)continue
    const [x,z]=q(u,v)
    bushes.push([x,z,.782+level(...q(u+.488,v))-level(x,z),1.139,j%3?0x53712d:0x5f772d])
   }
   for(let j=1;j<=7;j++){
    const [x,z]=arc(j*.175,3.719)
    bushes.push([x,z,.839,1.178,j%3?0x56752e:0x617934])
   }
   // 낮은 갈색 마감의 끝단은 원형 정원의 광장 연결부를 침범하지 않는다.
   const end=gateFrame(...q(-13.498,23.25),m.r+Math.PI/2+.309)
   const h=end.y0
   for(let j=0;j<7;j++){
    const a=-1.042+j*.278
    const [x,z]=end.at(a,0)
    part(x,Math.min(level(x,z)-.146,h-.111),z,.273,h+.721-Math.min(level(x,z)-.146,h-.111),.337,j%2?0xa48768:0x9f8061,end.r,plain)
   }
   end.put(-.208,0,.721,1.988,.088,.395,0xc6b399,plain)
   standFoot(end,-.208,0,1.946,.347,.805)
  }
  crossing(-.529,-121.336,-.368,6.08,'hump')

  for(const [x,z] of [[-12,-72.3],[-16,-74.7],[-19.54,-67]])manhole(x,z)
  // @−29,−64 K1 및 @−26,22 양사의 K1·N1·K5·N5. 앞뒤의 띠 모양은 따로 읽었다.
  {
   const basis=gateFrame(-102.2373,-.7049,-.735),at=basis.at
   const edge=[[-1.2,-11.84],[-.6,-10.4],[0,-8.78],[.6,-7.28],[1.2,-6.5],[1.8,-5.78],[2.4,-5.3],[3,-4.82],[3.6,-4.46],[4.2,-3.98],[4.8,-3.74],[5.4,-3.5],[6,-3.26],[6.6,-3.08],[7.2,-2.96],[7.8,-2.84],[8.31,-2.79]]
   const border=edge.map(([u,v])=>at(u,v-.501))
   const stripe=edge.map(([u,v])=>at(u,v))
   const apron=[...border,at(8.31,-.48),at(-3.55,-.48),at(-5.57,-11.84)]
   addApron(apron)
   paint(stripe,.148)
   along([...border,at(17.7,-3.282)],.966,(pt,r,len,i)=>{
    const [x,y,z]=pt(.5)
    part(x,y+.061,z,len-.007,.165,.176,i%3?0xb7b5ae:0xc6c1b8,r,plain)
   })
   clearBeds((x,z)=>x> -96&&x< -78&&z> -24&&z<7&&inside(D.areas[15][1],x,z))
   // 양끝이 잔디에 닿고 가운데가 비는 띠. 돌아가는 흰 부분의 접합 위치는 추정이다.
   const pink=new T.MeshStandardMaterial({color:0xe59b97,roughness:.536,metalness:.127})
   const back=new T.MeshStandardMaterial({color:0xb2605f,roughness:.59,metalness:.077})
   function wave(stations,v,d){
    const g=gateFrame(...at(0,v),basis.r)
    const point=([u,a,b],top)=>{
     const pos=g.at(u,0)
     return new T.Vector2(u,level(...pos)-g.y0+(top?b:a))
    }
    const lo=stations.map(q=>point(q,false)),hi=stations.map(q=>point(q,true)).reverse()
    const outline=new T.Shape()
    outline.moveTo(lo[0].x,lo[0].y-.067)
    outline.splineThru(lo.slice(1))
    outline.lineTo(hi[0].x,hi[0].y)
    outline.splineThru(hi.slice(1))
    outline.closePath()
    const m=g.shape(outline,{depth:d,skin:pink,curve:5})
    // 뒤쪽 면에만 붉은색을 넣고 테두리와 앞면은 연분홍으로 남긴다.
    const geo=m.geometry,groups=geo.groups.slice()
    const cut=groups[0].count/2
    geo.clearGroups()
    geo.addGroup(0,cut,1);geo.addGroup(cut,geo.attributes.position.count-cut,0)
    m.material=[pink,back]
    for(const i of [0,stations.length-1])standFoot(g,stations[i][0],0,.267,d,.31)
   }
   wave([[3.27,-.027,.11],[4.26,.07,.55],[4.72,.5,.94],[5.29,1.07,1.42],[6.17,.92,1.29],[7.17,.72,1.12],[7.67,.33,.70],[8.13,-.044,.2]],-9.15,.217)
   wave([[5,-.046,.07],[5.37,.04,.45],[5.93,.35,.69],[6.34,.22,.56],[6.86,-.055,.071]],-7.52,.179)
   const backLine=[[5.31,-9.247,1.131],[5.98,-9.558,1.027],[6.534,-10.301,.61],[6.9,-10.7,.026]]
   for(let i=1;i<backLine.length;i++){
    const ps=([x,z,y])=>{const [X,Z]=at(x,z);return [X,level(X,Z)+y,Z]}
    beam(ps(backLine[i-1]),ps(backLine[i]),.144,0xd2ccc1,.174)
   }
   const plaque=gateFrame(-93.9,-1.3,basis.r)
   plaque.put(0,0,.017,.197,.202,.101,0x45433b,plain)
   plaque.bar([0,-.139,.349],[0,.139,.183],.041,0x39372f,.408)
   for(let j=0;j<8;j++)bushes.push([...at(-1.562-.396*j,-12.423-1.044*j),.61+.067*Math.sin(j),1.126,0x85984d])
   for(const j of [0,2,3,5,7,10,11,13,15,16]){
    const [u,v]=edge[j]
    if(u>4.81&&u<6.4)continue
    bushes.push([...at(u+.483,v-1.148),.573+.093*Math.sin(j*3),.956,0x899d54])
   }
   for(let j=0;j<6;j++)bushes.push([...at(10.846+j*1.168,-3.986-.159*Math.cos(j)),.692+.084*Math.cos(j),1.239,0x78914b])
   // 안쪽 보도를 따라 놓인 두 돌과 낮은 생울타리.
   for(const [x,z,h,w,r] of [[-78.331,-20.973,1.463,.414,.75],[-76.917,-21.976,1.029,.479,-.27]]){
    part(x,level(x,z)+h*.135,z,w,h*.563,w*.681,0xa7957d,r,ball)
   }
   greenEdge([[-78.811,-26.53],[-79.358,-24.116],[-80.754,-20.362],[-81.787,-17.572]],.649,.728)
   greenEdge([[-79.023,-26.291],[-75.658,-24.889],[-71.766,-20.72]],.608,.764)
  }
 }

 // 1m 안팎으로 나눠 경사에 밀착시킨 돌쌓기와 콘크리트 옹벽.
 function along(path,step,fn){
  for(let j=1;j<path.length;j++){
   const [x,z]=path[j-1],[a,b]=path[j],len=Math.hypot(a-x,b-z),n=Math.ceil(len/step)
   const point=(t,h=0)=>{
    const u=lerp(x,a,t),v=lerp(z,b,t)
    return [u,level(u,v)+h,v]
   }
   for(let i=0;i<n;i++)fn((t,h)=>point((i+t)/n,h),-Math.atan2(b-z,a-x),len/n,i+j)
  }
 }
 const ivy=[]
 function retainingEdge(p,h,stone=false,vines=false){
  along(p,1.12,(pt,r,len,i)=>{
   const [x,y,z]=pt(.5)
   part(x,y-.36,z,len+.04,h+.34,.36,stone?0x686766:0x9fa4a4,r)
   const rows=Math.ceil(h/.39)
   for(let j=0;j<rows;j++){
    const [a,b,c]=pt(.5,j*h/rows)
    if(stone){
     const split=j%2?.32:.67
     for(const [f,w] of [[split/2,split],[(split+1)/2,1-split]]){
      const [u,v,k]=pt(f,j*h/rows)
      part(u,v,k,len*w-.024,h/rows-.028,.428,[0xb2afa6,0xbdbab1,0xa4a5a0,0xb2afa9][(i+j)%4],r)
     }
    }else part(a,b,c,len,.022,.37,0x767979,r)
   }
   beam(pt(0,h),pt(1,h),.105,0xc5c6bf,.47)
   if(vines){
    const high=h+.18+.28*Math.sin(i*.6)
    ivy.push([x,z,x>96?1.82:.85,x>96?1.83:1.28,0x88a064,high-.47])
    for(let j=0;j<3;j++){
     const [a,b,c]=pt(j/3)
     const d=.48+.82*Math.sin(13*i+j)**2
     ivy.push([a,c+.24,d,.55,0x94ab66,high-d])
    }
   }
  })
 }
 function railRun(p,height=1.04,base=0,color=0x80898c,mesh=false){
  along(p,1.68,(pt,r,len,i)=>{
   for(const t of [0,1])beam(pt(t,base-.12),pt(t,base+height+.04),.059,color)
   for(const y of [.16,height*.57,height])beam(pt(0,base+y),pt(1,base+y),.05,color)
   if(mesh)for(let k=1;k<12;k++)beam(pt(k/12,base+.11),pt(k/12,base+height),.015,color)
  })
 }
 function treesAt(pts){
  for(const [x,z]of pts){
   if(onRoad(x,z,.34)||D.buildings.some(b=>inside(b[2],x,z)))continue
   if(!extraTrees.some(([u,v])=>Math.hypot(x-u,z-v)<1.25))extraTrees.push([x,z])
  }
 }
 function greenEdge(p,h=.74,gap=.93){
  along(p,gap,(pt,r,len,i)=>{
   const [x,,z]=pt(.5)
   if(!onLane(x,z,-1,.44))bushes.push([x,z,h*(1+.09*Math.sin(i)),gap*1.53])
  })
 }
 function addApron(p){
   const xs=p.map(a=>a[0]),zs=p.map(a=>a[1]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs)
   const check=(x,z)=>x>=x0&&x<=x1&&z>=z0&&z<=z1&&inside(p,x,z)
   clearBeds(check);land.paved.push(check);aprons.push(check)
   fields.push({p})
  }
 // 과학관 긴 외벽 좌표에서 주차, 횡단, 통로를 한 곳씩 접속한다.
 {
  const g=gateFrame(-60.9,-41.35,-Math.atan2(9.5,26.6)),a=g.at
  const deck=(s,t,v,w)=>[a(s,v),a(t,v),a(t,w),a(s,w)]
  // 과학관 서편은 건물 쪽부터 주차열, 두 차로, 공원 쪽 보도가 이어진다.
  const p=gateFrame(-65.8048,-77.4328,-1.91381847).at
  const tv=local(-65.8048,-77.4328,-1.91381847)
  const run=(vz,w=.133,c=white)=>paint(vz.map(t=>p(...t)),w,c)
  run([[-3.341,9.837],[.125,9.836],[8.353,9.944],[16.539,9.854],[27.275,9.902],[35.135,9.818],[49.432,9.794]],.148,0xe7bc39)
  run([[56.61,10.137],[62.87,10.179],[68.1,10.254],[74.1,10.176],[77.023,9.992]],.154,0xe4b73c)
  run([[-3.824,14.922],[6.872,14.887],[30.579,14.756],[47.333,14.661],[52.591,14.653]])
  run([[57.271,14.12],[59.71,13.947],[67.773,14.108],[71.686,14.265],[74.161,14.148],[76.356,13.776]])
  run([[58.031,5.118],[62.278,5.119],[70.329,5.226],[72.918,5.224]])
  run([[62.22,5.114],[62.22,12.875]],.125,0x989990)
  run([[72.92,10.297],[72.92,13.186]],.314)
  // 주차장 끄트머리의 원호와 점형 유도 블록. 북측 공원으로는 가로막는 턱이 없다.
  const low=gateFrame(-67.4356,-79.1429,-.343).at
  paint([low(4.6,-1.18),low(3.64,-1.129),low(2.373,-1.343),low(1.534,-2.048),low(1.251,-3.287),low(1.284,-5.534)],.133)
  // 계단과 건물 사이로 길이 들어가지 않도록 계단 앞을 오려낸다.
  const band=[[1.11,.063],[1.11,-2.618],[14.649,-2.618],[14.649,.146],[22.084,.146],[22.084,-2.617],[32.413,-2.617],[32.478,-4.002],[47.684,-4.002],[48.862,-4.104],[51.335,-3.502],[50.818,.185],[48.946,.084],[47.975,.067]].map(t=>p(...t))
  const apron=[[52.826,.065],[57.842,.045],[59.151,3.547],[60.371,4.85],[61.744,4.954],[65.269,4.851],[66.778,3.496],[68.133,1.001],[69.818,-2.854],[67.411,-3.621],[62.465,-3.19],[55.249,-3.568],[52.701,-3.388]].map(t=>p(...t))
  const throat=[[47.552,-4.203],[47.547,-21.263],[53.186,-21.263],[53.188,-4.01],[51.271,-2.037],[48.034,-2.566]].map(t=>p(...t))
  // 유도선과 회색 마당은 차도와 같은 평면 분할기에 보낸다.
  // 3 항공·H136K·@−29,−64 K0. 주차면 뒤에 두 잔디밭과 회색 보도가 이어진다.
  // 이미 있는 서편 보도와 같은 포장 묶음으로 그린다. 북단은 21번 주차장 모서리와 공유한다.
  const northEnd=u=>{
   const edge=D.areas[21][1],a=edge[6],b=edge[5]
   const toLow=local(-67.4356,-79.1429,-.343),s=toLow(...a)[0],t=toLow(...b)[0]
   return a.map((v,i)=>v+(b[i]-v)*(u-s)/(t-s))
  }
  const planterWest=[[4.745,8.111],[4.741,9.384],[13.414,9.399],[13.774,10.717],[14.501,11.032],[28.833,11.069],[29.859,10.598],[30.034,8.76],[28.871,8.921],[20.684,8.922],[20.154,8.361],[17.748,8.364],[17.138,8.979],[14.494,8.947],[13.472,8.143]].map(t=>low(...t))
  const midWalk=[northEnd(17.823),northEnd(20.18),low(20.154,8.361),low(17.748,8.364)]
  const innerWalk=[northEnd(29.272),northEnd(30.423),low(30.402,7.411),low(30.034,8.76),low(28.871,8.921),low(29.269,7.321)]
  parkBlocks([band,apron,throat,planterWest,midWalk,innerWalk],tv,.137,false)
  // 기계함의 왼쪽 짧은 보도는 설비 울타리 앞에서 끝난다. 전정목은 가운데 블록의 오른편만 가장자리를 두른다.
  const westGrass=[[4.754,.057],[5.392,-.194],[17.163,-.028],[17.687,.573],[17.626,8.182],[17.031,8.763],[14.614,8.714],[13.491,8.038],[5.521,7.973],[4.874,7.415]]
  const eastGrass=[[20.277,.717],[20.861,.094],[28.142,.16],[28.734,.586],[29.148,1.338],[29.139,7.317],[28.743,8.802],[20.754,8.813],[20.275,8.208]]
  for(const p of [westGrass,eastGrass]){
   const ring=p.map(t=>low(...t))
   along([...ring,ring[0]],.942,(pt,r,len,i)=>{
    const [x,y,z]=pt(.5)
    part(x,y+.013,z,len-.006,.183,.119,i%3===0?0xb3afa4:0xaaa697,r,plain)
   })
  }
  // H136K. 구멍이 보이는 사각 덮개는 차도측, 외함 옆 흰 기둥은 안쪽의 관목 끝에 놓여 있다.
  grate(...low(23.31,-1.256),Math.PI/2-.343)
  const riser=gateFrame(...low(28.697,5.977),-.343)
  riser.put(0,0,.033,.183,.294,.187,0x85867e,pole)
  riser.put(0,0,.265,.123,4.695,.124,0xb2b9b4,pole)
  riser.put(0,-.169,4.932,.12,.109,.469,0xb2b9b4)
  riser.put(0,-.333,4.768,.116,.191,.103,0xa9afaf,pole)
  standFoot(riser,0,0,.183,.187,5.051)
  for(let i=0;i<11;i++){
   const u=5.992+i*1.054,v=.726+.093*Math.cos(i*1.337),h=.469+.144*Math.sin(1.127*i)**2
   const [x,z]=low(u,v)
   part(x,level(x,z)+.042,z,.067,h*.73,.074,0x64573e,0,pole)
   bushes.push([x,z,h,.642+.068*(i%3),i%2?0x637640:0x566d3c])
  }
  for(let i=0;i<6;i++){
   const [x,z]=low(16.98+.066*Math.sin(i),1.297+i*1.076)
   bushes.push([x,z,.462+.133*(i%2),.721+.093*(i%3),i%2?0x687846:0x617543])
  }
  // 붉어진 관목은 녹색 관목 사이에만 섞는다. 멀리서도 박스처럼 보이지 않도록 높이를 나눈다.
  for(let i=0;i<10;i++)for(let j=0;j<2;j++){
   const [x,z]=low(21.192+i*.767+.216*j,1.054+j*.789+.126*Math.sin(i))
   const h=1.006+.129*Math.cos(i*.631+j)
   const red=i<3&&j===0
   const list=red?petals:bushes
   list.push([x,z,h,1.216+.116*Math.sin(i*.781+j),red?0xac4b56:(i%2?0x617243:0x51633e)])
  }
  // 서편 모서리의 수관 아래에 비친 얇은 세발 지지대. 가려진 뒷발의 각도는 추정이다.
  for(const [u,v] of [[5.949,4.291],[8.112,2.826],[10.607,2.333]]){
   const st=gateFrame(...low(u,v),-.343)
   for(let j=0;j<3;j++){
    const x=Math.cos(j*2.094+.566),z=Math.sin(j*2.094+.566)
    st.bar([x*.637,z*.637,-.116],[x*.042,z*.042,1.543],.048,0x6e553e)
   }
   st.put(0,0,1.409,.198,.129,.196,0x55493c,pole)
  }
  guide([p(1.467,-1.303),p(13.18,-1.297),p(14.297,-.493),p(22.213,-.486),p(23.171,-1.354),p(32.641,-1.36),p(40.302,-1.219),p(50.603,-1.025)])
  guide([[-78.15,6.55],[-80.56,-.03],[-82.29,-4.73],[-83.67,-8.49],[-86.08,-15.07],[-85.17,-19.06],[-84.09,-22.44],[-82.58,-27.17],[-81.86,-29.43],p(50.534,-9.081),p(50.444,-20.844)])
  guide([p(50.603,-1.028),p(50.616,-.443)])
  for(let j=-4;j<=4;j++)for(const v of [-.381,-.088]){
   const [x,z]=p(50.628+j*.297,v)
   part(x,level(x,z)+.209,z,.294,.015,.287,0xe8b744,-1.91381847,plain)
  }
  // K5의 갈색과 흰색을 번갈아 댄 좁은 암석원. 표본 이름은 사진에서 판독되지 않는다.
  const rockBed=[[43.498,-4.332],[43.498,-20.292],[43.801,-20.901],[44.346,-21.31],[46.904,-21.31],[47.418,-20.852],[47.573,-20.202],[47.573,-4.283]].map(t=>p(...t))
  paving(rockBed,0x9a785b,.149)
  reservePaving(rockBed)
  along([...rockBed,rockBed[0]],.827,(pt,r,len,i)=>{
   const [x,y,z]=pt(.5)
   part(x,y+.071,z,len-.008,.156,.149,i%2?0xb8b4aa:0xada494,r,plain)
  })
  for(const side of [-1,1])for(let j=0;j<10;j++){
   const u=45.54+side*(1.201+.073*Math.sin(j*2)),v=-4.839-j*1.721
   const t=gateFrame(...p(u,v),-1.91381847+(side===1?Math.PI:0)),k=j%4
   const s=.269+.038*(j%3),h=.161+.087*(j%4)
   part(t.x,t.y0+.178,t.z,s,h,.286,[0x877663,0x968877,0x998e82,0xa39989][k],t.r+.39*j,ball)
   t.put(-.417,0,.137,.043,.238,.049,0x756d60,plain)
   t.put(-.417,0,.373,.241,.113,.053,0xb6b4ac,plain)
   if(j%3===1)bushes.push([...p(u-side*.578,v-.532),.436,.771,0x8f9e55])
  }
  // 14번의 남쪽 끝은 삼거리 앞 회색 보도 모서리에서 아스팔트로 열린다.
  addApron([[-80.538,8.157],[-78.084,6.522],[-76.3,8.24],[-74.18,8.22],[-73.42,7.78],[-70.781,5.933],[-67.51,9.432],[-70.759,14.767],[-75.438,18.923],[-82.76,13.97]])
  for(const [x,z] of [[-89.46,-22.06],[-77.567,6.267]]){
   const q=gateFrame(x,z,0)
   q.put(0,0,.117,.258,.419,.258,0xb1ab9d,pole)
   q.put(0,0,.535,.256,.037,.256,0x888476,pole)
   q.put(0,0,.572,.242,.073,.242,0xb9b4ab,pole)
   standFoot(q,0,0,.258,.258,.645)
  }
  for(const u of [4.382,20.927,43.398,68.05])grate(...p(u,14.642-(u>60?.668:.0052*u)),-1.91381847+Math.PI/2)
  grate(...p(46.493,.404),-1.91381847+Math.PI/2)
  grate(...a(1.94,-38.716),g.r+1.57)
  // 어두운 보행 포장의 끝은 사선으로 잘리는 연석을 따라 부채꼴로 연다.
  addApron([[-54.013,33.591],[-49.875,32.688],[-49.732,35.589],[-53.61,36.78]])
  // 21번 남쪽. 마지막 회색 보도는 주차장 너머의 본 차로와 이어진다.
  {
   const d=gateFrame(-21.531,35.536,-1.22),at=d.at
   const expansion=[at(19.872,-1.347),at(22.972,-1.475),at(24.519,1.875),at(19.917,1.974)]
   reservePaving(expansion)
   for(const s of [-1,1]){
    const edge=u=>at(u,1.163-.0417*u+s*1.634)
    along([edge(1.975),edge(19.94)],1.027,(point,r,len,i)=>{
     const [x,y,z]=point(.5)
     part(x,y+.024,z,len-.006,.118,.156,i%3?0xaba89e:0xc0bdb2,r,plain)
    })
   }
   greenEdge([at(3.956,3.472),at(9.728,3.215),at(17.669,2.967)],.607,1.037)
   greenEdge([at(4.182,-1.707),at(14.88,-2.218)],.532,.928)
  }
  addApron(deck(-17.841,-13.492,11.883,19.481))
  addApron(deck(3.002,16.323,3.414,11.259))
  addApron(deck(-16.113,-13.945,-31.517,1.89))
  addApron([[-25.647,-77.47],[-18.635,-77.578],[-11.405,-63.805],[-13.855,-58.329],[-21.694,-60.433],[-24.4,-65.686]])
  addApron([[-19.924,-61.427],[-11.522,-57.584],[-20.408,-31.68],[-21.89,-27.992],[-33.418,-28.19],[-29.795,-31.129],[-25.737,-40.68],[-22.141,-51.2]])
  addApron([[-53.443,-35.786],[-46.603,-36.525],[-32.347,-30.206],[-28.916,-26.645],[-34.609,-25.261],[-45.217,-27.65],[-55.428,-30.668]])
  // 과학관 남측 기존 사선 정지부.
  const g2=gateFrame(-64.996,1.498,-.349)
  paint([g2.at(-2.496,.42),g2.at(-.23,.42)],.274)
  paint([[-69.518,15.56],[-72.02,14.441]],.354)
  paint([[-60.648,4.751],[-38.763,12.375],[-36.597,13.113],[-36.865,14.26]],.138)
  paint([[-12.86,20.811],[3.738,26.398],[8.714,28.074],[10.501,29.327],[10.794,31.817]],.138)
  paint([[-31.53,14.594],[-16.857,19.481]],.131)
  paint([[-9.393,16.085],[5.07,21.046],[13.089,23.792]],.13)
  paint([[-54.821,6.88],[-50.533,8.303]],.119)
  for(const [x,z,r] of [[-79.28,6.457,-.79],[-50.33,48.08,-.789],[-17.43,12.974,-.328]])grate(x,z,r+1.57)
  manhole(-20.816,-55.373)
  manhole(-58.156,-20.315)
 }

 // 8번과 6번의 접점. 항공 좌표에 맞춘 석우홀 쪽 경차 두 칸과 돌출된 식재섬.
 {
  const g=gateFrame(-39.75,-135.5,-.322268),a=g.at
  const frame=(s,v)=>gateFrame(...a(s,v),g.r)
  const quad=(s,t,v,z)=>[a(s,v),a(t,v),a(t,z),a(s,z)]
  const sw=[a(-23.725,1.046),a(-23.725,11.931),a(-23.715,23.91),a(-23.766,32),a(-23.913,42.037),a(-23.922,45.66)]
  seams(sw.slice(1).map((pt,i)=>[sw[i],pt]),.184,.243,0xb8b6af)
  for(let v=1.116;v<45.6;v+=.69){
   const s=-23.716-.19*smooth((v-29)/12),[x,z]=a(s,v+.345)
   part(x,level(x,z)+.085,z,.196,.155,.692,0xb6b3ac,g.r)
  }
  // 왼쪽 백색선은 화단 앞에서 주차선 쪽으로 휘고 지하차로 입구까지 연결된다.
  const arc=(u,v,r,n)=>Array.from({length:n+1},(_,i)=>a(u+r*Math.cos(i*Math.PI*.5/n),v+r*Math.sin(i*Math.PI*.5/n)))
  const island=[a(-31.467,19.621),a(-29.751,19.621),...arc(-30.895,21.39,1.772,10),a(-31.467,23.162)]
  const cuts=[a(-29.123,2.213),...arc(-30.895,21.39,1.772,10),a(-31.467,23.162),a(-31.467,19.621)]
  paving(island,0x91845b,.253)
  paving(quad(-29.576,-29.112,2.37,19.712),0x7e764f,.215)
  paving(quad(-56.875,-35.352,17.026,18.426),0x969161,.233)
  for(const pts of [cuts,[a(-56.846,18.431),a(-35.477,18.431),a(-35.024,19.61),a(-31.426,19.61)]]){
   for(let i=1;i<pts.length;i++){
    const [x,z]=pts[i-1],[u,v]=pts[i]
    const l=Math.hypot(x-u,z-v),n=Math.ceil(l/1.36)
    for(let j=0;j<n;j++){
     const X=lerp(x,u,(j+.5)/n),Z=lerp(z,v,(j+.5)/n)
     part(X,level(X,Z)+.118,Z,l/n+.006,.172,.158,0xdad7cd,Math.atan2(z-v,u-x))
    }
   }
  }
  // 두 개의 작은 원추형 관목과 강당 벽 앞의 키 큰 한 그루
  for(const [u,v,h]of [[-30.144,20.284,1.827],[-30.223,22.13,1.65],[-37.297,17.946,2.826]]){
   const t=frame(u,v)
   t.put(0,0,.171,.103,h*.579,.103,0x68513c,pole)
   for(let i=0;i<7;i++){
    const b=h*(.749-.077*i)
    t.put(.048*Math.sin(i),.032*Math.cos(i),.493+h*.084*i,b,h*.297,b,i%2?0x536635:0x465f39,ball)
   }
  }
  addApron([...quad(-29.384,-23.673,1.03,22.06).slice(0,3),a(-23.675,43.74),a(-23.999,47.941),a(-28.694,47.831),a(-29.39,30.936)])
  addApron([a(-34.13,21.13),a(-28.135,19.532),a(-26.143,23.77),a(-31.496,25.15)])
  const lines=[[[ -28.311,1.064],[-28.424,9.174],[-28.477,15.21]], [[-24.079,1.064],[-24.026,12.37],[-24.041,22.63],[-24.152,35.589],[-24.394,44.934]]]
  for(const l of lines)ribbon(l.map(t=>a(...t)),.123,.179,0xf6f2e7,model,false)
  ribbon([a(-28.477,15.21),...arc(-30.895,21.39,2.418,13),a(-31.796,23.808),a(-31.796,22.476)],.117,.161,0xf8f5e8,model,false)
  manhole(...a(-26.19,10.681))
  manhole(...a(-26.076,3.542))
  grate(...a(-31.37,23.481),g.r-Math.PI/2)
  // 2024년 거리뷰의 짧은 유도선만 있다. 진출 전용인지 양방향인지는 미확인.
  ribbon([a(-26.18,1.316),a(-26.18,.404),a(-26.18,-1.274)],.134,.185,0xe8e4d8,model,false)
  // 기단 뒤판·차도 옆의 황색 사선 구획. 사진에 없는 세부 글자는 넣지 않는다.
  for(let u=-51.29;u<=-38;u+=1.22)ribbon([a(u,22.748),a(u,23.513)],.225,.157,0xdbb968,model,false)
  for(const u of [-51.413,-37.565])paving([a(u-.404,22.785),a(u+.414,22.784),a(u,23.841)],0xe4bd64,.154)
  addApron([a(-83.025,21.49),a(-91.42,18.741),a(-96.163,22.41),a(-93.277,26.62),a(-83.014,27.022)])
  // 51번은 연습장 앞 평지로 올라가고, 반대쪽은 석우관 벽을 따라 평행 주차한다.
  addApron([a(-28.415,-28.531),a(-27.37,-34.827),a(-20.79,-30.462),a(-14.097,-27.69),a(-13.926,-21.36),a(-28.558,-21.51)])
  addApron([a(-28.416,-26.52),a(-4.07,-26.52),a(-4.174,-20.847),a(-25.73,-20.931)])
  addApron([a(-51.229,-35.884),a(-29.794,-34.881),a(-22.051,-31.01),a(-28.59,-28.916),a(-51.172,-29.19)])
  addApron([a(15.416,-25.293),a(34.822,-23.49),a(40.877,-19.46),a(42.625,-15.285),a(37.722,-12.404),a(31.387,-18.707),a(15.404,-18.935)])
  // W103~105N. 연습장 화단 앞에는 흰색 선이 없다. 평행 주차열과 맞닿은 구간부터 그린다.
  const outer=[a(-5.486,-28.219),a(4.539,-27.739),a(17.92,-26.905),a(26.767,-26.16),a(32.678,-25.329)]
  seams(outer.slice(1).map((pt,i)=>[outer[i],pt]),.138,.15,0xe9e7df)
  const hqCorner=[a(30.255,-17.951),a(30.224,-14.313),a(38.555,-14.303),a(38.281,-15.866),a(37.462,-17.153),a(36.37,-18.192),a(35.09,-18.932),a(33.676,-19.051),a(30.149,-19.052)]
  const fore=[a(30.289,-14.56),a(38.804,-14.564),a(39.222,-8.875),a(38.135,-8.543),a(34.181,-8.883),a(30.255,-9.311)]
  hallTiles(fore,.173)
  clearBeds((x,z)=>inside(fore,x,z))
  aprons.push((x,z)=>x> -12&&x<3&&z> -146&&z< -124&&inside(fore,x,z))
  for(const v of [-13.281,-11.936,-10.601])paint([a(30.421,v),a(38.805,v)],.031,0x8c8b87)
  addApron([a(-5.55,-22.451),a(19.172,-21.809),a(29.771,-21.773),a(29.773,-18.025),a(-5.55,-18.059)])
  hallTiles(hqCorner,.191)
  seams(hqCorner.slice(2).slice(1).map((pt,i)=>[hqCorner.slice(2)[i],pt]),.16,.221,0x9d9892)
  for(const [s,v]of [[36.66,-16.712],[37.221,-15.233]]){
   const t=frame(s,v)
   t.put(0,0,.152,.331,.523,.331,0x999993,pole)
   t.put(0,0,.674,.331,.023,.331,0xc1bdb6,pole)
  }
 }

 addApron([[143.35,113.377],[146.933,111.4],[156.28,117.99],[157.822,118.548],[149.382,125.341],[143.862,117.64]])
 // 체육관과 무용관은 측문 앞에서 통로의 단이 끊긴다. 차도로 연결되는 지점까지 포장한다.
 {
  const frame=gateFrame(-192.75,-55.6,-2.3802),mh=gateFrame(-109.6,-111.6,-.292842)
  const g=(a,b)=>frame.at(a,-b),q=mh.at
  // 점형 판의 끝과 주차면에 맞춘 세 곳의 진입부
  for(const [l,r,v]of [[-28.326,-13.644,5.758],[17.734,28.91,5.856],[29.516,34.018,7.233]])addApron([g(l,.214),g(r,.214),g(r,v),g(l,v)],.131)
  // W15N·W19N·W20K·W23K. 체육관 서남쪽 측문의 짧은 마당과 정면 경사로의 발끝을 주차 통로에 맞춘다.
  {
   const G=gateFrame(-237.926,-50.316,-Math.atan2(12.223,-11.834)),P=G.at
   const ground=(u,v,h)=>roadPoint(G,u,v,h)
   addApron([P(-7.586,-30.171),P(-4.79,-32.319),P(-.617,-30.427),P(.561,-26.648),P(.047,-18.718),P(-4.676,-19.836),P(-5.272,-26.732),P(-7.664,-27.583)])
   addApron([P(-3.27,-7.74),P(.227,-7.723),P(.234,-.749),P(-.861,2.994),P(-3.871,3.334)])
   parkingSign(...P(1.734,-.962),G.r+Math.PI)
   // 하부 녹색 유리 아래의 녹지와 낮은 화강석 턱. 모서리에서 측문 통로를 막지 않는다.
   for(const [a,b]of [[[-6.948,-26.828],[-5.449,-26.828]],[[-5.449,-26.828],[-5.196,-20.473]],[[-5.196,-20.473],[-7.146,-20.381]]]){
    plainBeam(ground(...a,.136),ground(...b,.136),.132,0xc6c0b6,.159)
   }
   const lowBed=[P(-6.948,-26.828),P(-5.449,-26.828),P(-5.196,-20.473),P(-7.146,-20.381)]
   paving(lowBed,0x879054,.094)
   // 항공의 반대편 긴 주차열 뒤 밝은 경계와 녹지. 주차선 끝에서 꺾인다.
   const line=[[19.15,-.591],[19.684,-5.827],[21.229,-6.777],[23.229,-7.399]]
   for(let i=1;i<line.length;i++)plainBeam(ground(...line[i-1],.113),ground(...line[i],.113),.129,0xc2beb4,.157)
   plainBeam(ground(21.763,-19.025,.119),ground(21.915,-37.388,.119),.144,0xc2beb4,.172)
  }
  addApron([[-171.49,-77.564],[-166.894,-72.764],[-165.167,-69.961],[-168.348,-67.167],[-173.423,-71.431]])
  addApron([[-149.237,-93.83],[-144.641,-98.162],[-140.948,-95.188],[-141.049,-91.721],[-148.397,-86.784],[-150.151,-88.464]])
  addApron([[-76.014,-99.634],[-78.451,-98.622],[-77.845,-96.554],[-80.459,-94.945],[-85.714,-95.647],[-86.818,-98.446],[-80.719,-102.735],[-77.369,-102.913]])
  addApron([q(-24.912,.547),q(-19.821,.463),q(-12.163,1.74),q(-8.934,3.243),q(-12.78,7.399),q(-16.981,9.594),q(-22.319,6.995)])
  // 박물관 앞 가로수는 9 K3·N3과 항공을 대조한 정밀 식재가 있을 때 그 줄기를 우선한다.
  if(!D.precision.fixtures.some(f=>f.id==='관찰박물앞림2')){
   for(const t of [-2.884,.222,3.458,7.648]){
    const [x,z]=q(t,9.834)
    if(!onLane(x,z,-1,.405))extraTrees.push([x,z])
   }
  }
  for(let i=0;i<4;i++)bushes.push([...q(-8.86+i*.94,8.702),.497,.68])
  // 주차25 4쪽의 38번 횡단과 K6·N6 박물관 모서리다. 보도에 겹치던 흰 도막과 차로 위 두 사각석은 남기지 않는다.
  const cross=local(-126.25748,-22.90794,.82469)
  aprons.push((x,z)=>{
   if(x< -131||x> -121||z< -28||z> -18)return false
   const [u,v]=cross(x,z)
   return Math.abs(u)<3.497&&Math.abs(v)<1.474
  })
  grate(-128.989,-23.042,.82469)
  const sig=gateFrame(-131.718,-106.911,.8383)
  for(const u of [-.867,0,.867])for(const d of [-.794,.65]){
   sig.put(u,d,.142,.037,.608,.046,0x8b9391,pole)
   sig.put(u,0,.749,.042,.041,1.475,0x9b9f98)
  }
  for(let u=-.811;u<1;u+=.406)sig.put(u,-.191,.28,.031,.037,1.214,0x88918b)
  // 후문 공지로 인도만 금속봉 앞까지 이어지고 주차선은 차도까지 나오지 않는다.
  // @-203,17 N0과 7 항공. 네 칸 맞은편 잔디 끝에서 연결 포장이 육상 트랙의 바깥 원호까지 이어진다.
  {
   const rim=D.areas[6][1],a=rim[4],b=rim[5],c=rim[6],d=rim[7]
   const [m,n,o]=D.areas[3][1]
   const axis=gateFrame((m[0]+o[0])*.5,(m[1]+o[1])*.5,-Math.atan2(n[1]-m[1],n[0]-m[0]))
   const uv=local(axis.x,axis.z,axis.r)
   // athletics와 같은 꼭짓점들을 써서 곡선의 줄눈 앞에 빈 띠나 이중 도색을 남기지 않는다.
   const arc=i=>{
    const angle=i*Math.PI/104
    return axis.at(-46.102-40.18*Math.sin(angle),-40.18*Math.cos(angle))
   }
   const path=[a,b,arc(51),arc(50),arc(49),arc(48),arc(47),arc(46)]
   const tile=surface(256)
   tile.fillStyle='#948c83';tile.fillRect(0,0,256,256)
   for(let j=0;j<16;j++)for(let i=-1;i<8;i++){
    const k=Math.abs(Math.round(Math.sin(j*138.12+i*76.49)*4567))%5
    tile.fillStyle=['#ab9b90','#b1a29b','#ac9b8e','#b5a69e','#a9968c'][k]
    tile.fillRect(i*32+j%2*16,j*16,31,15)
   }
   cnueTiles.push({p:path,h:.005,c:tile,uv:(x,z)=>uv(x,z).map(t=>t/2.317)})
   reservePaving(path)
   const edge=(p,q,h,w,rise)=>{
    const length=Math.hypot(q[0]-p[0],q[1]-p[1]),count=Math.ceil(length/1.04)
    const pt=t=>{
     const x=lerp(p[0],q[0],t),z=lerp(p[1],q[1],t)
     return [x,level(x,z)+rise,z]
    }
    for(let i=0;i<count;i++)plainBeam(pt(i/count),pt((i+.994)/count),h,i%3?0xc4c1ba:0xbcb9b0,w)
   }
   edge(b,c,.194,.147,.111);edge(c,d,.194,.147,.111)
   edge(b,path[2],.082,.137,.063);edge(a,path[7],.082,.137,.063)
   // 길을 향한 낮은 구형 전정목 아래의 잔디와 두 교목 사이를 띄운다. 수종과 높이는 추정이다.
   for(const [x,z,h,w] of [[-211.655,-21.049,1.294,1.367],[-212.987,-19.514,1.277,1.579],[-214.523,-18.034,1.203,1.419],[-216.128,-16.069,1.452,1.752],[-218.088,-14.417,1.31,1.586],[-219.861,-12.767,1.223,1.324],[-223.342,-9.483,1.272,1.572]]){
    bushes.push([x,z,h,w,h>1.3?0x69843e:0x59783a])
   }
   // 긴 은색 팔 뒤편의 작은 부착물 둘, 중간 덮개와 낮은 점검함. 부착물의 정확한 사양은 불명이다.
   const g=gateFrame(-221.798,-10.036,2.357),silver=0xbec3c0
   g.put(0,0,.017,.275,.294,.275,0x929997,pole)
   g.put(0,0,.258,.189,3.236,.189,silver,pole)
   g.put(0,0,3.462,.144,4.323,.144,silver,pole)
   for(const y of [.414,1.674,3.471,7.619])g.put(0,0,y,.212,.044,.212,0x787f81,pole)
   g.put(-.175,0,1.626,.204,.481,.36,0x989994,plain)
   g.put(-.124,0,4.021,.107,.474,.283,0x777c78,plain)
   g.bar([0,0,7.71],[.575,0,7.857],.118,silver)
   g.bar([.575,0,7.857],[2.17,0,8.012],.092,silver)
   g.put(2.426,0,7.946,.919,.087,.351,0x616563,plain)
   g.put(2.439,0,7.921,.773,.028,.293,0xe7e6d4,plain)
   g.bar([0,0,7.735],[-.973,0,7.856],.092,silver)
   for(const [v,y] of [[-.169,7.715],[.169,7.889]]){
    g.bar([-.802,0,7.806],[-.95,v,y+.075],.044,silver)
    g.put(-.924,v,y,.392,.129,.177,0x494d4e,plain)
    g.put(-.935,v,y+.117,.417,.046,.199,0x717c7c,plain)
   }
   standFoot(g,0,0,.282,.282,2.352)
   // 그늘에 일부 가리는 작은 은색 기둥은 흰 반구의 윤곽만 구분된다.
   const globe=gateFrame(-226.619,-6.14,2.363)
   globe.put(0,0,-.072,.136,3.997,.136,0x828988,pole)
   globe.bar([0,0,3.841],[.481,0,3.917],.058,0xa9aca9)
   globe.put(.531,0,3.845,.379,.131,.379,0xdeddd4,pole)
   globe.put(.531,0,3.9,.357,.203,.357,0xedece2,ball)
   standFoot(globe,0,0,.139,.139,2.222)
   // 서쪽 그늘 속 등은 위 사진의 오른쪽 바깥에 있어 원래 위치를 유지한다.
   streetLight(-231.171,-10.338,2.37)
  }
 }
 // 실과관 뒤쪽 55와 앞쪽 62는 높이와 주차 방식이 다르다.
 // 아래쪽 정면·서쪽 셔터에서 만나는 곳은 연석 없이 한 면으로 이어진다.
 {
  const az=-.3779
  const rear=gateFrame(130.5906,-107.4905,az),front=gateFrame(123.9602,-90.7906,az)
  const A=(s,o)=>rear.at(s,-o),B=(s,o)=>front.at(-s,o),C=(s,o)=>front.at(-27.157-o,-8.984-s)
  const apron=(at,a,b,d,e)=>[at(a,d),at(b,d),at(b,e),at(a,e)]
  const lip=[A(-33.115,8.413),A(-27.06,9.383),A(-20.214,10.13),A(-14.797,11.26),A(-7.99,11.293),A(6.027,11.401),A(15.153,11.78),A(18.21,11.933)]
  retainingEdge(lip,.902,false,true)
  const low=[[94.721,-131.916],[100.116,-129.812],lip[0]]
  retainingEdge(low,1.047,false,true)
  for(const [a,b]of [[-29.54,8.563],[-19.711,9.242],[-11.127,10.62],[3.64,10.786],[13.728,10.931]])grate(...A(a,b),az+1.571)
  addApron([A(-28.339,.862),A(27.504,.758),A(27.613,6.988),A(17.283,8.955),A(-11.72,9.011),A(-20.72,7.484),A(-27.12,6.538)])
  addApron([C(14.139,.285),C(-12.87,.315),C(-15.996,4.899),C(-10.783,5.065),C(8.174,5.481),C(14.972,5.804)])
  // 바퀴막이는 사선 한 칸 안에서 좌우로 나뉜다. 후문 앞의 빈 칸에는 두지 않는다.
  for(const [a,b,u,v,n,,, [x,z,X,Z]]of lots[23]){
   const r=Math.atan2(b-v,u-a),dx=Math.cos(r),dz=-Math.sin(r)
   for(let j=0;j<n;j++)for(const shift of [-.685,.685]){
    const t=(j+.5)/n
    const px=lerp(lerp(a,u,t),lerp(x,X,t),.154)+shift*dx
    const pz=lerp(lerp(b,v,t),lerp(z,Z,t),.154)+shift*dz
    const y=level(px,pz)+.074
    part(px,y,pz,.562,.139,.149,0x2d3134,r,plain)
    for(const k of [-.14,.14])part(px+k*dx,y+.139,pz+k*dz,.059,.005,.128,0xb9a565,r,plain)
   }
  }
  addApron(apron(B,-29.812,31.598,4.057,8.692))
  addApron([B(-25.027,7.015),B(-27.077,2.576),B(-27.839,.361),B(-31.218,.348),B(-31.591,2.156),B(-37.701,2.447),B(-44.211,2.291),B(-45.647,7.198),B(-34,7.701),B(-29.451,8.631)])
  addApron([B(30.42,8.529),B(31.603,8.038),B(31.853,-2.296),B(27.1,-2.341),B(27.131,3.146),B(25.684,4.384),B(25.647,8.41)])
  addApron([[84.968,-135.972],[90.943,-135.049],[93.776,-131.857],[99.728,-129.243],[103.552,-127.46],[108.552,-126.361],[113.736,-124.623],[119.811,-123.21],[122.371,-120.044],[114.793,-120.668],[104.167,-122.828],[100.199,-119.942],[99.736,-124.432],[93.479,-126.988],[87.582,-129.111],[84.2,-127.744]])
  const stairP=D.roads[72][1]
  const [x,z]=stairP[4],[X,Z]=stairP[0],r=Math.atan2(x-X,z-Z)
  const base=gateFrame(x,z,r),at=(u,d)=>base.at(u,-d)
  const steps=[],corners=[]
  const stepFace=(a,b,y)=>steps.push([apron(at,-1.235,1.235,a-.003,b+.003),y])
  const flight=(start,end,h0,h1,n)=>{
   const d=(end-start)/n
   for(let i=0;i<n;i++){
    const h=lerp(h0,h1,(i+1)/n)
    stepFace(start+i*d,start+(i+1)*d,h)
    const [u,v]=at(0,start+i*d+.034)
    part(u,h+.003,v,2.468,.011,.047,0xb9b5a9,r,plain)
   }
   corners.push([start,h0+.327],[end,h1+.269])
  }
  flight(.391,4.301,8.292,10.349,13)
  stepFace(4.301,5.43,10.349)
  flight(5.43,9.15,10.349,12.116,11)
  // 위는 65번 단면에 맞춘 사선, 아래는 66번 차도 곡선 밖에서 시작한다.
  const road=D.roads[65][1],a=road.at(-2),b=road.at(-1)
  const dx=b[0]-a[0],dz=b[1]-a[1],ds=Math.hypot(dx,dz)
  const tip=u=>{
   const [s,t]=at(u,0),[c,d]=at(u,1)
   const v=((b[0]-s)*dx+(b[1]-t)*dz+.002*ds)/((c-s)*dx+(d-t)*dz)
   return at(u,v)
  }
  steps.push([[at(-1.235,9.147),at(1.235,9.147),tip(1.235),tip(-1.235)],12.116])
  cutSteps({id:5,y0:0},steps.reverse(),0xadaaa2,0x817b72)
  for(const side of [-1,1]){
   const pt=(d,h)=>{const [u,v]=at(side*1.321,d);return [u,h,v]}
   for(let i=1;i<corners.length;i++){
    const [a,h]=corners[i-1],[b,k]=corners[i]
    plainBeam(pt(a,h-.233),pt(b,k-.233),.612,0x8e8d85,.24)
    plainBeam(pt(a,h+.055),pt(b,k+.055),.071,0xc9c5bd,.293)
   }
   const [u,v]=at(side*.684,10.069)
   part(u,level(u,v)+.066,v,.074,.849,.074,0x898d8a,0,pole)
   part(u,level(u,v)+.79,v,.085,.079,.085,0xe2d282,0,pole)
  }
  grate(...at(1.838,.118),r+Math.PI/2)
  const corner=gateFrame(...at(-2.617,-.647),r-.91)
  for(const i of [-.76,.76])corner.put(i,0,.048,.275,.431,.469,0x918a80,plain)
  corner.put(0,0,.477,2.132,.151,.529,0xc0bcaf,plain)
  for(const side of [-1,1])for(let i=0;i<13;i++){
   const [u,v]=at(side*(2.254+.47*Math.sin(i)),1.344+i*.651)
   bushes.push([u,v,.6+.23*Math.sin(i)**2,.985,side>0?0xbccb97:0x93b780])
   if(i>7||side<0)petals.push([u,v,.616+.148*Math.sin(i)**2,1.244,[0xb05b91,0xc26388,0xd1819d][i%3]])
  }
  const permit=(x,z)=>{
   if(x<72||x>173||z< -134||z> -46)return false
   const [s,o]=lab(x,z)
   return s> -6&&s<60&&o< -3.588&&o> -9.773||
    s> -2&&s<57&&o>18.756&&o<26.674||
    s>54&&s<60&&o> -7.683&&o<22.01||
    x>76.34&&x<80.832&&z< -51.392&&z> -54.442
  }
  aprons.push(permit)
  for(const u of [1.17,6.387,11.733]){
   const [x,z]=C(u,7.551)
   seat(x,z,az+1.57,1.765)
  }
  for(const d of [-7.242,8.436]){
   const [x,z]=C(d,7.748)
   const g=gateFrame(x,z,az)
   g.put(0,0,.08,.106,3.919,.106,0x504e47,pole)
   g.put(0,0,3.807,.214,.204,.214,0xd7cfa9,ball)
   g.put(0,0,4.088,.592,.141,.592,0x71684f,pole)
   g.put(0,0,4.211,.105,.082,.105,0x646252,pole)
  }
  for(const [x,z]of [[91.973,-126.53],[93.078,-118.178]])part(x,level(x,z)+.081,z,.207,.341,.207,0x666159,0,pole)
  manhole(93.262,-96.814)
  for(const [s,v]of [[19.871,4.032],[-17.74,4.173]]){
   const g=gateFrame(...B(s,v),az)
   g.put(0,0,.045,.096,4.026,.096,0x746d62,pole)
   g.put(0,0,3.987,.265,.24,.265,0xe0d4a9,ball)
   g.put(0,0,4.319,.592,.068,.592,0x8e8471,pole)
  }
  parkingSign(...B(16.126,4.073),az)
  // 입구 파란 장애인 표지와 흰 바닥 표시, 양측 배수판.
  for(const u of [-22.274,2.232,15.67])grate(...B(u,6.881),az+1.57)
  for(const x of [-32,-28,-24])pine(...B(x,10.689),3.043+.34*Math.cos(x),x)
  greenEdge([B(-42.387,8.638),B(-38.207,8.047),B(-32,9.741),B(-23.91,10.958),B(-6.071,10.902)],.993)
  const h=gateFrame(158.583,-77.017,az)
  h.put(0,0,0,.293,.685,.293,0xb44330,pole)
  h.put(0,0,.649,.164,.135,.164,0xa63529,ball)
  h.put(0,0,.325,.618,.156,.179,0xc3372c,plain)
  const light=gateFrame(159.376,-78.815,az)
  light.put(0,0,.064,.109,4.243,.109,0x817a6c,pole)
  light.put(0,0,3.881,1.228,.061,.061,0x817a6c,plain)
  for(const u of [-.563,.563]){
   light.put(u,0,3.882,.08,.292,.08,0x817a6c,pole)
   light.put(u,0,4.125,.231,.251,.238,0xd2cbb4,ball)
   light.put(u,0,4.521,.55,.058,.55,0x766956,pole)
  }
  const edge=gateFrame(157.581,-75.791,-.347)
  edge.put(0,0,.099,.448,.104,.448,0xbb3e2b,pole)
  edge.put(0,0,.196,.191,.655,.191,0xd04f35,pole)
  edge.put(0,0,.808,.426,.412,.112,0xdd623c,ball)
  const warn=surface(224,224)
  warn.fillStyle='#f5e2bb';warn.beginPath();warn.arc(112,112,109,0,6.284);warn.fill()
  warn.lineWidth=15;warn.strokeStyle='#b6371b';warn.stroke()
  warn.fillStyle='#a32613';warn.textAlign='center';warn.font='900 74px "Apple SD Gothic Neo", sans-serif'
  warn.fillText('주차',112,98);warn.fillText('금지',112,171)
  const sign=new T.Mesh(new T.PlaneGeometry(.39,.39),new T.MeshStandardMaterial({map:texture(warn),alphaTest:.4}))
  const [a0,b0]=edge.at(0,.065)
  sign.position.set(a0,edge.y0+1.014,b0);sign.rotation.y=edge.r;model.add(sign)
  // 첫 번째 구형 쌍등은 실과관 모서리 화단 끝에 선다.
  const lampCorner=gateFrame(165.537,-76.743,az)
  lampCorner.put(0,0,.002,.212,.413,.212,0x74756a,pole)
  lampCorner.put(0,0,.347,.099,2.763,.099,0x767973,pole)
  for(const d of [-1,1]){
   lampCorner.bar([0,0,2.81],[.424*d,0,3.036],.044,0x81847c)
   lampCorner.bar([.424*d,0,3.036],[.637*d,0,2.726],.048,0x81847c)
   lampCorner.put(.492*d,0,2.519,.337,.309,.337,0xeae5d0,ball)
   lampCorner.put(.492*d,0,2.798,.406,.096,.406,0x696f68,pole)
  }
  greenEdge([[155.61,-78.39],[157.474,-78.582],[161.952,-78.124],[164.741,-76.422]],.734)
  // 13 N3·K3, @113,-122 K6·N6. 비상 호출주 북쪽은 길가의 낮은 활엽수와 뒤편 큰 나무 두 그루다.
  // 두 의자 앞의 작은 전정목을 가리는 자동 철쭉만 비운다.
  clearBeds((x,z)=>x>164.95&&x<166.36&&z> -81.393&&z< -78.02)
  {
   // 실제로 갈라져 보이는 가지는 줄기의 기울기를 따라 붙인다. 바닥에 두 번째 줄기를 겹쳐 세우지 않는다.
   const limb=(id,arms)=>{
    const t=D.precision.fixtures.find(f=>f.id===id)
    if(!t)return
    const [x,z]=t.at,y=level(x,z),yaw=t.angle*Math.PI/180,slope=-Math.tan(t.lean*Math.PI/180)
    const point=(h,u=0,v=0)=>[x+h*slope*Math.cos(yaw)+u,y+h,z+h*slope*Math.sin(yaw)+v]
    for(const [start,u,v,rise,d] of arms){
     const a=point(start),b=point(start+rise*.48,u*.36,v*.38),c=point(start+rise,u,v)
     cnueTube(a,b,d,0x605044);cnueTube(b,c,d*.696,0x65574b)
    }
   }
   limb('관찰실과호출1',[[.448,.265,.079,.585,.045],[1.119,-.716,.338,1.34,.109],[1.417,.236,-.771,1.199,.103],[1.865,.793,.457,1.202,.076],[1.785,-.374,-.628,1.753,.091]])
   limb('관찰실과호출2',[[1.249,-1.074,.645,2.08,.185],[1.865,.691,1.38,2.753,.182],[2.386,.644,-1.463,2.175,.133]])
   limb('관찰실과호출3',[[.774,1.042,.139,2.642,.182],[.93,-.563,-.912,2.508,.179],[1.512,-1.245,.752,2.702,.134]])
   limb('교목545',[[1.506,.759,.47,1.699,.091],[1.837,-.815,-.458,1.786,.088]])
   limb('관찰실과호출4',[[.652,.493,.509,.858,.078],[.913,-.445,-.469,.994,.064]])
   // 호출장치 곁 한 그루와 잔디 안쪽 이격한 전정목. 짧은 생울타리는 도로 모서리를 향해 꺾인다.
   for(const [x,z,h,w] of [[170.786,-93.153,.985,1.147],[168.976,-88.688,1.104,1.21],[166.461,-81.023,.958,1.019],[164.867,-78.224,.806,.976],
    [162.334,-90.461,.688,.796],[162.904,-91.856,.732,.856],[163.486,-93.103,.643,.739],[164.131,-94.572,.786,.896],[164.622,-95.93,.762,.884],[165.557,-98.86,.781,.867],
    [172.108,-97.368,1.146,1.33],[171.871,-97.864,1.071,.937],[170.814,-99.263,.933,1.066],[170.437,-99.748,.819,1.039],[169.831,-100.238,.874,1.068],[169.116,-100.588,.905,1.076],[168.387,-100.983,.864,1.124],[167.707,-101.36,.781,1.161],[167.021,-101.713,.841,.959],[166.356,-102.049,.765,.967],[165.743,-102.332,.819,1.03]]){
    bushes.push([x,z,h,w,h>.974?0x779447:0x728442])
   }
   // 북쪽 탁자 뒤는 흰 구형 갓 두 개를 감싸는 곡선 철제 띠와 가운데 가는 기둥이다.
   const g=gateFrame(171.59,-98.68,1.092),metal=0x8c9189
   g.put(0,0,.012,.263,.341,.263,0x7a7d77,pole)
   g.put(0,0,.305,.11,2.953,.11,metal,pole)
   for(const s of [-1,1]){
    const u=s*.451
    for(let i=0;i<8;i++){
     const p=j=>[u+.436*Math.cos(j*Math.PI/8),0,3.146+.431*Math.sin(j*Math.PI/8)]
     g.bar(p(i),p(i+1),.043,metal)
    }
    g.put(u,0,2.766,.466,.472,.466,0xe9e7cd,ball)
    g.put(u,0,3.064,.625,.116,.628,0x75796e,pole)
    g.put(u,0,3.176,.213,.095,.213,0x90948c,pole)
    g.bar([0,0,3.132],[s*.856,0,3.132],.04,metal)
   }
   standFoot(g,0,0,.253,.253,2.84)
  }
  seat(153.644,-84.412,1.192)
  // 13 K3·N3과 @113,-122 K6·N6. 정면 벤치 두 개와 좌우 긴 탁자를 구분한다.
  // 수관에 가린 다리와 목재 칸수, 뒤쪽 위치는 추정이다.
  for(const [x,z,r,tone] of [[159.662,-80.195,1.134,0x69523d],[168.186,-90.936,1.151,0x705e4e],[166.855,-96.881,1.242,0x845634]]){
   const g=gateFrame(x,z,r)
   for(const u of [-.664,.664]){
    g.put(u,0,.626,.084,.077,.832,0x504132,plain)
    g.put(u,0,.323,.081,.077,1.694,0x5f4733,plain)
    for(const k of [-1,1]){
     g.bar([u,k*.249,.649],[u,k*.535,-.147],.084,0x5b4631)
     g.put(u,k*.631,.34,.097,.049,.068,0x504942,plain)
    }
   }
   for(let j=-3;j<=3;j++)g.put(0,j*.106,.691,1.906,.051,.098,tone,plain)
   for(const k of [-1,1])for(let j=-1;j<=1;j++)g.put(0,k*.692+.118*j,.391,1.913,.057,.108,tone,plain)
   standFoot(g,0,0,1.897,1.715,.743)
  }
  for(const [x,z,r] of [[163.758,-86.184,1.229],[166.613,-84.137,1.237]]){
   const g=gateFrame(x,z,r)
   for(const k of [-1,1]){
    g.bar([k*.638,-.187,.371],[k*.638,-.267,.891],.046,0x393b39)
    for(const v of [-.166,.173])g.bar([k*.638,v,.403],[k*.638,v*1.48,-.109],.049,0x333332)
    g.put(k*.638,0,.347,.049,.053,.531,0x43423d,plain)
    g.bar([k*.638,-.196,.621],[k*.638,.188,.621],.043,0x353732)
    g.bar([k*.638,.187,.629],[k*.638,.169,.384],.041,0x353732)
   }
   for(let j=-2;j<=2;j++)g.put(0,j*.098,.387,1.653,.051,.088,0x75513a,plain)
   for(let j=0;j<4;j++)g.put(0,-.165-j*.021,.492+j*.099,1.64,.092,.044,0x6e4e39,plain)
   standFoot(g,0,0,1.654,.516,.869)
  }
  // 비상 호출주는 판석 끝 잔디에 세워진 청색 몸체, 돌출한 카메라와 흰 인터폰으로 나뉜다.
  const call=gateFrame(170.561,-91.986,1.221)
  const blue=0x253758
  for(const u of [-.092,.092])call.put(u,0,-.097,.032,3.197,.127,0x7e857c)
  call.put(0,0,-.073,.175,3.082,.128,blue)
  call.put(0,.066,1.102,.172,.423,.072,0xbfbcb2)
  call.put(0,.109,1.221,.067,.051,.019,0xc64335)
  for(let j=0;j<5;j++)call.put(0,.104,1.347+j*.018,.112,.009,.012,0x4b4843)
  call.put(0,.071,2.685,.162,.116,.062,0x1b2943)
  call.put(0,.113,2.722,.106,.023,.023,0xe5e4d4)
  call.put(0,0,2.984,.059,.655,.059,0x2e4059,pole)
  call.bar([0,0,3.63],[0,.347,3.63],.043,0x394044)
  call.put(0,.336,3.423,.038,.228,.038,0x5d6360,pole)
  call.put(0,.336,3.279,.122,.126,.122,0x474642,ball)
  call.put(0,.336,3.301,.249,.171,.249,0xe6e3d6,pole)
  call.put(0,.336,3.423,.121,.111,.121,0xe5e4d8,ball)
  noticeFace(call,0,.068,.568,.146,.973,(c,W,H)=>{
   c.translate(W/2,H/2);c.rotate(Math.PI/2);c.fillStyle='#eeeee6'
   c.font='700 '+W*.568+'px Arial';c.textAlign='center';c.textBaseline='middle'
   c.fillText('EMERGENCY CALL',0,0,H*.962)
  })
  standFoot(call,0,0,.216,.155,3.637)
  // 동단 갈림길 횡단은 주도로 횡단과 방향이 다르다.
  crossing(164.317,-72.414,1.912,5.374,'side')
 }

 // 홍익관 북쪽 굽이, 내리막 접속부와 실과관 낮은 차로
 {
  // 홍익관 6 항공·H123K·P018N. 차도가 갈라지는 녹지 안으로 옹벽을 돌린다.
  // 양쪽 차도 폭은 그대로 유지한다. 그늘 아래 마지막 꺾임과 덩굴 범위는 추정.
  const bend=[[26.7,-152.69],[24.313,-152.628],[22.359,-152.424],[21.366,-152.199],[20.31,-151.851],[18.723,-151.055],[17.538,-150.528],[14.773,-148.867],[13,-147.89],[8.181,-144.379],[6.724,-143.423],[6.092,-143.215],[5.699,-143.503],[5.212,-144.282],[4.507,-145.323],[3.274,-146.717]]
  clearBeds((x,z,h,w=1)=>x>1&&x<8.7&&z< -138&&z> -148&&onRoad(x,z,w*.61))
  retainingEdge(bend,1.47,false,true)
  railRun(bend,1.05,1.49,0x838b89,true)
  for(let j=1;j<bend.length;j++){
   const [x,z]=bend[j-1],[a,b]=bend[j],r=-Math.atan2(b-z,a-x),e=gateFrame(x,z,r)
   const L=Math.hypot(a-x,b-z),H=level(a,b)
   stacked.wall([e.at(0,-.18),e.at(L,-.18),e.at(L,.18),e.at(0,.18)],Math.min(e.y0,H)-.36,Math.max(e.y0,H)+2.56)
  }
  along([[27,-152.84],[81,-146.2]],.95,(pt,r,len,i)=>{
   const [x,y,z]=pt(.5)
   if(x>59.47&&x<71.88)return
   ivy.push([x,z,.87,1.53,0x8ba362,1.23+.17*Math.cos(i*.4)])
   ivy.push([x,z+.28,.7+.35*Math.sin(i),.78,0x9eb672,.69+.29*Math.cos(i)])
  })
  // H124K·127K·129K 및 6 N0. 반사경과 쌍등 사이, 턱에서 떨어진 자리의 낮은 관목.
  const corner=gateFrame(8.4,-132.8,-.344).at
  for(const [u,v,h,w]of [[2.127,-1.192,1.066,1.24],[2.358,-.376,.947,1.317],[2.832,.358,.817,1.201],[2.969,1.266,.616,.846],[3.933,-.892,1.266,1.399],[4.399,.371,1.087,1.437],[4.988,1.308,.724,.917],[5.523,-.541,1.116,1.334],[6.239,.323,.883,1.484],[6.247,1.284,.717,1.046]]){
   bushes.push([...corner(u,v),h,w,h>1.08?0x829f53:0x94ad65])
  }
  treesAt([[14.942,-132.042]])

  // 과수원길은 기존 12번 남단과 실과관 진입로 사이가 공원화되었다.
  orchardPark()
  // 테니스23 2~7쪽, 두 항공과 N0·N4·H244N·H249K·P022N을 대조했다.
  // A의 두 면은 학생지원센터 쪽, B 다섯 면은 음악관 위에 있다. 도면 치수와 현장 문 위치를 함께 쓴다.
  {
   const A=gateFrame(21.6,97,-.5055),B=gateFrame(18.025,-201,-.3131)
   const a=A.at,b=B.at,uvA=local(21.6,97,A.r),uvB=local(18.025,-201,B.r)
   const edgeA=[[-17.34,-19.15],[16.05,-19.15],[16.28,18.4],[14.2,20.4],[-14.45,20.04],[-17.68,17.03]]
   const edgeB=D.areas[1][1].map(p=>uvB(...p))
   const box=(q,u,v,w,d)=>[q(u-w/2,v-d/2),q(u+w/2,v-d/2),q(u+w/2,v+d/2),q(u-w/2,v+d/2)]
   const levelPoint=([x,z],h)=>[x,level(x,z)+h,z]
   const base=.106,metal=0xbfc5c4,cloth=0x23594b
   function courtWall(p,h){
    const hs=p.map(q=>level(...q))
    stacked.wall(p,Math.min(...hs)-.166,Math.max(...hs)+h+base)
   }
   function tennisFence([x,z],[X,Z],h,w=.168){
    const L=Math.hypot(X-x,Z-z),p=(Z-z)*w/(2*L),q=(X-x)*w/(2*L)
    courtWall([[x+p,z-q],[X+p,Z-q],[X-p,Z+q],[x-p,z+q]],h)
   }
   // 각 구장의 도색·경계 띠와 잔디 결을 하나의 표면에 그린다. 지면 분할기가 같은 표면을 보행에도 쓴다.
   function markTurf(g,uv,edge,centers,south){
    const [L,R,T0,T1]=south?[-18,17,-20,21]:[-42,42,-19,19]
    const k=mobileGraphics?15:24,w=R-L,d=T1-T0
    const c=surface(k*w,k*d)
    c.scale(k,k);c.translate(-L,-T0)
    c.fillStyle=south?'#a45747':'#34699e';c.fillRect(L,T0,w,d)
    for(const [u,v]of centers){
     c.fillStyle=south?'#878e61':'#999c70'
     c.fillRect(u-5.485,v-11.885,10.97,23.77)
    }
    for(let j=0;j<w*d*5.2;j++){
     c.fillStyle=j%2?'#fffde411':'#212b2216'
     c.fillRect(L+(j*.61803399%1)*w,T0+(j*.754877669%1)*d,.081,.132)
    }
    // 300mm 플륨관 상단과 2m 이음. 문 앞을 가로지르는 이음은 별도 뚜껑으로 추정하지 않는다.
    c.save();c.lineJoin='bevel'
    c.beginPath()
    for(const [u,v]of edge)c.lineTo(u,v)
    c.closePath()
    c.lineWidth=.61;c.strokeStyle='#858579';c.stroke()
    c.lineWidth=.519;c.strokeStyle='#a2a195';c.stroke()
    c.lineWidth=.494;c.setLineDash([.035,1.965]);c.strokeStyle='#696d69';c.stroke();c.restore()
    c.strokeStyle='#ebeae1';c.lineWidth=.068
    c.beginPath()
    const line=(x,z,X,Z)=>{c.moveTo(x,z);c.lineTo(X,Z)}
    for(const [u,v]of centers){
     c.rect(u-5.485,v-11.885,10.97,23.77)
     for(const s of [-1,1]){
      line(u+4.115*s,v-11.885,u+4.115*s,v+11.885)
      line(u-4.115,v+s*6.4,u+4.115,v+s*6.4)
      line(u,v+s*11.885,u,v+s*11.744)
     }
     line(u,v-6.4,u,v+6.4)
    }
    c.stroke()
    const p=edge.map(q=>g.at(...q))
    paving(p,0xffffff,base,paintedMap(c),(x,z)=>{
     const [u,v]=uv(x,z)
     return [(u-L)/w,1-(v-T0)/d]
    })
   }
   // 경기용 그물, 상단 철망, 하단 방풍 천은 같은 재질별로 구장마다 한 번만 모은다.
   const meshMat=new T.MeshStandardMaterial({map:meshTexture(),side:T.DoubleSide,vertexColors:true,alphaTest:.065,transparent:true,depthWrite:false,roughness:.81})
   meshMat.forceSinglePass=true
   const screenMat=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.95})
   function netSheets(material){
    const positions=[],coords=[],indices=[],colors=[]
    function add(a,b,lo,hi,end,tint,repeat=.089){
     const n=positions.length/3,c=new T.Color(tint),w=Math.hypot(a[0]-b[0],a[1]-b[1])/repeat
     positions.push(...levelPoint(a,base+lo),...levelPoint(b,base+lo),...levelPoint(b,base+end),...levelPoint(a,base+hi))
     coords.push(0,0,w,0,w,(end-lo)/repeat,0,(hi-lo)/repeat)
     indices.push(n,n+1,n+2,n,n+2,n+3)
     for(let i=0;i<4;i++)colors.push(c.r,c.g,c.b)
    }
    function finish(){
     const geo=new T.BufferGeometry()
     geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
     geo.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
     geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
     geo.setIndex(indices);geo.computeVertexNormals()
     const panel=new T.Mesh(geo,material)
     if(material===screenMat)panel.castShadow=panel.receiveShadow=true
     model.add(panel)
    }
    return {add,finish}
   }
   function enclosure(g,outer,centers,south){
    const q=g.at,net=netSheets(meshMat),screen=netSheets(screenMat)
    const mesh=0x366747,dark=south?0x28624d:0x205949
    const rail=(a,b,y,t,c)=>plainBeam(levelPoint(a,base+y),levelPoint(b,base+y),t,c)
    const post=(p,h,d=.086,c=metal)=>{
     const [x,z]=p,y=level(x,z)+base
     part(x,y-.126,z,d,h+.18,d,c,0,pole)
     part(x,y+h+.052,z,d+.012,.035,d+.012,0x7f8985,0,pole)
    }
    // 양쪽 포스트와 중간 낮은 띠. 구장 바닥과 같은 물매를 따라간다.
    for(const [u,v]of centers){
     const at=t=>q(u+12.798*(t-.5),v)
     const height=t=>.914+.156*(t*2-1)**2
     tennisFence(at(0),at(1),1.076,.137)
     for(const end of [0,1])post(at(end),1.076,.1016,0x949d9a)
     for(let j=0;j<12;j++){
      const p=at(j/12),r=at((j+1)/12),y=height(j/12),Y=height((j+1)/12)
      net.add(p,r,.041,y,Y,0x303a35,.068)
      plainBeam(levelPoint(p,base+y),levelPoint(r,base+Y),.052,0xeae8d9,.039)
     }
     rail(at(0),at(1),.044,.022,0x535750)
     const [x,z]=at(.5)
     part(x,level(x,z)+base,z,.046,.933,.038,0xdedbce,g.r,plain)
    }
    // 서남쪽 모서리의 두 사선과 동문 양쪽 문설주 사이에 다시 자동 철망이 생기지 않게 구간을 나눈다.
    function run(a,b,h=3,wind=true,last=false){
     const len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(len/3.36)
     const p=i=>[lerp(a[0],b[0],i/n),lerp(a[1],b[1],i/n)]
     tennisFence(a,b,h)
     for(let j=0;j<n;j++){
      const x=p(j),z=p(j+1),top=wind?1.874:.091
      post(x,h,wind?.092:.069)
      if(wind){
       screen.add(x,z,.074,top,top,j%3?dark:cloth)
       rail(x,z,.057,.066,0x56685e)
       rail(x,z,top,.046,0x557a68)
      }else rail(x,z,.078,.047,metal)
      net.add(x,z,top,h,h,mesh)
      rail(x,z,h,.054,metal)
     }
     if(last)post(b,h)
    }
    // N0과 H245N에서 확인한 양개문 틀이다. 양쪽 날개 각도는 보행 동선을 위해 안쪽으로 열어 둔 추정값이다.
    function gate(a,b,into,h){
     const d=Math.hypot(a[0]-b[0],a[1]-b[1])
     const swing=(d/2-.031)*.995
     for(const [p,end]of [[a,b],[b,a]]){
      const other=[p[0]+into[0]*swing+(end[0]-p[0])*.048,p[1]+into[1]*swing+(end[1]-p[1])*.048]
      post(other,h,.057)
      for(const y of [.104,h*.498,h])rail(p,other,y,.052,metal)
      net.add(p,other,.108,h,h,0x516d5f)
      tennisFence(p,other,h,.12)
     }
    }
    const dir=(u,v)=>{const [x,z]=q(u,v),[X,Z]=q(0,0);return [x-X,z-Z]}
    const walk=outer.map(p=>q(...p))
    if(south){
     const [nw,ne,se,sr,sl,sw]=walk,L=q(9.79,-19.15),R=q(12.01,-19.15)
     const P=sw,Q=q(-17.654,14.171)
     run(nw,L,3,true,true);gate(L,R,dir(0,1),2.131);run(R,ne)
     run(ne,se);run(se,sr);run(sr,sl);run(sl,P,3,true,true)
     gate(P,Q,dir(1,0),2.103);run(Q,nw)
    }else{
     const [nw,sw,se,ne]=walk,L=q(40.495,13.38),R=q(40.485,15.38)
     run(nw,sw);run(sw,se);run(se,R,3,true,true)
     gate(L,R,dir(-1,0),2.174);run(L,ne)
     // 내역상 176m인 방풍 띠는 수관에 가린 북변을 열린 철망으로 둔다. 북쪽 짧은 두 끝은 추정이다.
     const e=q(28.557,-18.113),w=q(-29.814,-18.514)
     run(ne,e);run(e,w,3,false);run(w,nw)
     const M=q(7.04,15.65),N=q(7.023,17.65)
     run(q(7.3,-18.258),M,1.50,false,true);gate(M,N,dir(-1,0),1.5);run(N,q(7.02,18.216),1.50,false)
    }
    net.finish();screen.finish()
   }
   const two=[[-8.085,1.45],[7.085,1.45]]
   const five=[-32.289,-17.374,-2.711,14.829,29.774].map(u=>[u,.20+.006*u])
   markTurf(A,uvA,edgeA,two,true);enclosure(A,edgeA,two,true)
   markTurf(B,uvB,edgeB,five,false);enclosure(B,edgeB,five,false)
   // 테니스23 내역의 빗물받이 다섯 곳과 네 곳. 뚜껑·가장자리의 실제 위치는 모서리와 주 배수 방향에서 추정했다.
   function catchBasin(g,u,v){
    const at=g.at,[x,z]=at(u,v),y=level(x,z)+base
    part(x,y-.018,z,.569,.033,.47,0xb4aea1,g.r,plain)
    part(x,y+.013,z,.51,.012,.41,0x3d4949,g.r,plain)
    for(let i=-4;i<=4;i++){
     const [a,b]=at(u+i*.054,v)
     part(a,y+.024,b,.023,.011,.389,0x8a9492,g.r,plain)
    }
    part(x,y+.03,z,.501,.009,.025,0xaeb5ad,g.r,plain)
   }
   for(const p of [[-16.79,-18.602],[15.572,-18.624],[15.664,18.09],[-.408,19.643],[-14.017,19.437]])catchBasin(A,...p)
   for(const p of [[-40.321,-18.091],[40.086,-17.494],[39.913,17.899],[-40.472,17.31]])catchBasin(B,...p)
   // 2025년 K3에서 A의 가까운 두 기는 한 줄 여섯 등, 아래 가로대는 비어 있다.
   // P022N에서 B는 원형 기둥 두 개와 사각 철골틀이 보인다. 높이와 뒤쪽 등 개수는 추정한다.
   const projector=new T.CylinderGeometry(.5,.408,1,10).rotateZ(-Math.PI/2)
   function courtLights(G,u,v,paired,directions){
    const g=gateFrame(...G.at(u,v),G.r),steel=0x929c9d
    for(const s of paired?[-.907,.907]:[0]){
     g.put(0,s,-.044,.621,.463,.589,0x9e9f96,plain)
     g.put(0,s,.411,.252,11.712,.252,steel,pole)
     g.put(0,s,.412,.359,.112,.359,0x7e8987,pole)
     courtWall(box(g.at,0,s,.629,.599),12.32)
    }
    if(paired){
     for(const y of [2.067,6.424,10.138,11.849])g.put(0,0,y,.121,.097,1.854,steel,plain)
     for(const h of [10.141,12.281])g.put(0,0,h,.502,.092,4.792,steel,plain)
     for(const s of [-1,1]){
      g.put(0,s*2.352,10.156,.087,2.155,.089,steel,plain)
      g.bar([0,s*2.353,10.156],[0,s*.907,12.276],.071,steel)
      g.bar([0,s*2.353,10.156],[0,s*.907,9.111],.071,steel)
     }
    }else g.put(0,0,9.628,.133,.108,4.687,steel,plain)
    for(const y of [10.71,11.774])for(const face of directions){
     const count=paired?5:6
     g.put(face*.191,0,y,.158,.113,4.715,steel,plain)
     for(let j=0;j<count;j++){
      const s=(j-(count-1)/2)*(paired?1.036:.819),turn=face<0?Math.PI:0
      g.put(face*.487,s,y-.249,.46,.501,.497,0x9da5a4,projector,turn)
      g.put(face*.741,s,y-.215,.069,.427,.427,0xe5e6db,projector,turn)
     }
    }
   }
   for(const [u,v]of [[-16.404,-5.16],[-16.66,8.1],[16.689,-4.90],[16.704,7.90]])courtLights(A,u,v,false,[u>0?-1:1])
   courtLights(B,-24.608,-1.745,true,[-1,1]);courtLights(B,6.465,-1.509,true,[-1,1]);courtLights(B,38.372,-1.337,true,[-1])
   // 아연관 심판대의 높이·폭·깊이는 내역의 2.5×0.95×0.95m, 위치와 발판 구성은 추정이다.
   function umpireChair(G,u,v,turn){
    const g=gateFrame(...G.at(u,v),G.r+turn)
    courtWall(box(g.at,0,0,.95,.95),2.5)
    for(const s of [-1,1]){
     g.bar([s*.446,-.442,base],[s*.321,-.288,2.55],.049,metal)
     g.bar([s*.446,.442,base],[s*.321,.242,2.263],.049,metal)
     g.bar([s*.321,-.291,2.26],[s*.321,.242,2.26],.041,metal)
     g.bar([s*.424,-.429,.245],[s*.354,.281,1.794],.036,metal)
    }
    for(let i=0;i<6;i++)g.put(0,.424-.027*i,.354+i*.266,.856-.027*i,.049,.106,metal,plain)
    g.put(0,-.07,1.955,.694,.078,.588,0x498174,plain)
    g.put(0,-.276,2.161,.678,.358,.067,0x46756d,plain)
    g.put(0,-.278,2.539,.706,.051,.082,metal,plain)
   }
   umpireChair(A,-.503,1.447,Math.PI/2)
   umpireChair(B,-10.079,.142,-Math.PI/2);umpireChair(B,22.277,.334,Math.PI/2)
   // A 서쪽의 한 기초와 두 흰 부스. 개폐 방향은 확인되지 않아 판넬 이음만 표시한다.
   {
    const f=gateFrame(...a(-16.367,1.28),A.r),floor=.197
    f.put(0,0,.083,2.2,.114,6.3,0xb7b2a8,plain)
    courtWall(box(f.at,0,0,2.163,6.3),2.548)
    for(const z of [-1.53,1.52]){
     f.put(0,z,floor,2,2.357,3,0xd5d9d2,plain)
     f.put(0,z,2.543,2.103,.129,3.039,0xf3f3ea,plain)
     for(const s of [-1,1]){
      f.put(s*1.016,z,2.43,.044,.116,2.995,0xbfc5bf,plain)
      for(let j=-1;j<=1;j++)f.put(s*1.004,z+.967*j,floor,.025,2.248,.034,0xaab3b0,plain)
      f.put(s*.993,z,2.665,.051,.041,2.998,0xe9e9df,plain)
     }
     for(let j=-3;j<=3;j++)f.put(j*.265,z,2.665,.021,.022,3.002,0xe3e6e0,plain)
    }
   }
   // B 남쪽의 지붕은 하나다. 흰색과 녹회색 경계는 항공 기준이고 대장상 125.83㎡ 샤워실과의 대응은 미확인이다.
   {
    const rear=box(b,-9.375,24.325,31.05,4.05)
    solid.push(['테니스장 남쪽 부속동',0,rear,[]])
    const roof=gateFrame(...b(-9.375,24.325),B.r)
    const front=[b(-24.898,17.999),b(6.156,18.21),b(6.156,22.325),b(-24.898,22.325)]
    const yard=[b(-38.546,17.913),b(40.375,18.449),b(40.458,20.649),b(12.46,25.775),b(5.678,27.029),b(-10.532,26.614),b(-23.215,32.992),b(-34.458,33.963),b(-37.733,29.164)]
    paving(front,0x929868,.122)
    paving(yard,0xb4a084,.091)
    for(const s of [-24.861,6.098])plainBeam(levelPoint(b(s,18.274),.104),levelPoint(b(s,22.277),.104),.15,0xbcb9af,.15)
    roof.put(0,0,-.612,31.05,4.785,4.05,0xd1d2ca,plain)
    roof.put(0,0,-.177,31.102,.504,4.081,0xaaaaa2,plain)
    for(const [a,c,tint]of [[-15.905,.855,0x99aaa3],[.855,15.545,0xe9eae6]]){
     const s=(a+c)/2,w=c-a
     roof.put(s,-.43,4.169,w,.19,6.25,tint,plain)
     for(const [v,y,c]of [[-3.509,4.061,0x8b9693],[2.638,4.009,0xadb4af]])roof.put(s,v,y,w,.183,.093,c,plain)
     for(let i=0;i<w-.195;i+=.683)roof.put(a+.171+i,-.424,4.358,.043,.042,6.19,tint,plain)
    }
    for(let j=0;j<=30;j++)for(const s of [-1,1])roof.put(-15.489+1.032*j,s*2.028,.308,.024,3.841,.035,0xa9aeaa,plain)
    // 7쪽 북변의 약 46m 옹벽 상단. 철거 표시가 있던 낮은 추가 철망은 넣지 않는다.
    const c=b(-25.7,-18.954),d=b(20,-18.643)
    plainBeam(levelPoint(c,.147),levelPoint(d,.147),.159,0xadaea7,.443)
   }
   // A 동편 담 앞의 회색·주황 블록 띠는 수관에 가리기 전까지 잇는다. 담 아래 폭과 돌아가는 위치는 추정이다.
   {
    const walk=[a(12.231,-20.226),a(19.466,-20.226),a(19.739,19.108),a(15.573,22.923),a(15.649,23.342),a(14.19,23.24),a(14.436,21.617),a(18.091,18.414),a(17.834,-18.574),a(16.055,-18.574),a(16.024,-19.18),a(12.231,-19.18)]
    const c=surface(256)
    c.fillStyle='#938e82';c.fillRect(0,0,256,256)
    for(let i=0;i<10;i++)for(let j=0;j<10;j++){
     const t=(i*11+j*17+i*j)%23
     c.fillStyle=t<3?'#c6845f':t<11?'#c7c5bd':t<17?'#b8b7b1':'#d0cebe'
     c.fillRect(25.6*i,25.6*j,24.613,24.613)
    }
    paving(walk,0xffffff,.139,texture(c),(x,z)=>uvA(x,z).map(t=>t/2.062))
    // 북측 주차장 연석은 문 앞에서 끊는다.
    for(const [L,R]of [[-8.938,9.717],[12.113,14.699]]){
     plainBeam(levelPoint(a(L,-19.272),.135),levelPoint(a(R,-19.272),.135),.147,0xa39f91,.163)
    }
    paving([a(9.719,-19.719),a(12.11,-19.728),a(12.11,-19.145),a(9.719,-19.145)],0xb86550,.099)
    paving([a(-18.904,13.952),a(-17.601,14.09),a(-17.648,17.145),a(-19.366,17.043)],0xb4afa3,.115)
    // H249K·H252N. 원뿔형 전정목은 원장 수목으로 옮기고 아래 관목과 자연석만 이곳에서 더한다.
    for(const [u,v,w]of [[-18.514,-15.312,.827],[-18.693,-12.403,.611],[-18.862,-9.46,.702],[-18.986,-6.334,.816],[-18.803,-3.254,.719],[-18.909,-.793,.717],[-19.163,2.341,.772],[-19.29,5.214,.681]]){
     const [x,z]=a(u,v),h=level(x,z)
     bushes.push([x,z,.729*w,1.23*w,0x4b693b])
     for(let i=0;i<2;i++){
      const [X,Z]=a(u-.516,v+.247+i*.482)
      part(X,h-.141,Z,.26+.089*i,.233,.348,i?0xa7a28e:0x8f8b7e,A.r+.442*i,ball)
     }
    }
   }
   // B 동문 양쪽의 낮은 턱과 잔디, 유백색 공등. 철망에서 계단까지는 지나갈 수 있게 둔다.
   {
    const gap=[b(40.479,13.216),b(42.398,13.225),b(42.338,15.481),b(40.469,15.496)]
    paving(gap,0xb4afa4,.106)
    paving([b(40.467,18.423),b(41.997,15.583),b(42.063,17.946),b(45.624,17.905),b(44.82,19.678),b(42.936,20.547),b(40.415,20.707)],0xb4a084,.101)
    for(const [v,V]of [[1.47,13.232],[15.519,17.963]]){
     const x=t=>42.042-.0063*(t-1.832)
     plainBeam(levelPoint(b(x(v),v),.131),levelPoint(b(x(V),V),.131),.159,0xb8b5ab,.145)
    }
    const bulb=gateFrame(...b(41.216,6.611),B.r)
    bulb.put(0,0,.031,.21,.312,.21,0x828876,pole)
    bulb.put(0,0,.33,.086,2.879,.086,0x7e8875,pole)
    bulb.put(0,0,3.193,.169,.167,.169,0x6c7768,pole)
    bulb.put(0,0,3.492,.239,.242,.239,0xf1efdd,ball)
    courtWall(box(bulb.at,0,0,.298,.298),3.532)
    parkingSign(...b(41.418,16.411),B.r+Math.PI/2)
    courtWall(box(b,41.418,16.411,.177,.179),1.9)
   }
  }

  // H102K·104K, I214K, @196,-146 K1/N1 및 N7. 연못에서 보이는 보강토와
  // 도로 급커브의 나지막한 돌담은 높이, 꺾이는 자리, 윗부분의 마감이 다르다.
  {
   const {points,top}=pondBank
   const keys=[]
   for(let j=0;j<points.length;j++){
    const [x,z]=points[j],[a,b]=points[Math.max(0,j-1)],[X,Z]=points[Math.min(points.length-1,j+1)]
    const L=Math.hypot(X-a,Z-b),nx=(b-Z)/L,nz=(X-a)/L
    keys.push([x,z,nx,nz,j?keys[j-1][4]+Math.hypot(x-a,z-b):0])
   }
   const end=keys.at(-1)[4]
   const position=(d,depth,h)=>{
    let j=1
    while(j<keys.length-1&&keys[j][4]<d)j++
    const a=keys[j-1],b=keys[j],t=(d-a[4])/(b[4]-a[4])
    const x=lerp(a[0],b[0],t),z=lerp(a[1],b[1],t)
    return [x+depth*lerp(a[2],b[2],t),top(x,z)+h,z+depth*lerp(a[3],b[3],t)]
   }
   const pad=(d,o)=>{const [x,,z]=position(d,o,0);return [x,z]}
   const vertices=[],uvs=[],tones=[],ids=[]
   const colors=new Map()
   const face=(a,b,c,d,tone)=>{
    if(!colors.has(tone))colors.set(tone,new T.Color(tone))
    const C=colors.get(tone),j=vertices.length/3
    for(const [s,r,h] of [a,b,c,d]){
     vertices.push(...position(s,r,h))
     uvs.push(s/3.613,(-h+.528*r)/1.749)
     tones.push(C.r,C.g,C.b)
    }
    ids.push(j,j+1,j+2,j,j+2,j+3)
   }
   // 경사 기단의 높이가 달라져도 갓돌과 교차 줄눈은 같은 호 길이에서 이어진다.
   const row=.292,span=.552,palette=[0xa8a69e,0x9f9f95,0xbbb6a8,0xaaa99f,0xb1afa4,0xb8b6ac,0xafb1a8]
   for(let j=1;j<keys.length;j++){
    const a=keys[j-1][4],b=keys[j][4]
    face([a,.022,-4.86],[b,.022,-4.86],[b,.022,-.125],[a,.022,-.125],0x72746d)
    face([a,.441,-4.86],[b,.441,-4.86],[b,.441,-.094],[a,.441,-.094],0x948e80)
    const rim=[pad(a,-.094),pad(b,-.094),pad(b,.592),pad(a,.592)]
    const [u,v]=rim[0],[x,z]=rim[1]
    stacked.wall(rim,Math.min(level(u,v),level(x,z))-.313,Math.max(top(u,v),top(x,z))+.023)
   }
   for(const s of [0,end])face([s,.021,-4.86],[s,.443,-4.86],[s,.443,-.095],[s,.021,-.095],0xa5a49a)
   for(let j=0;j<16;j++){
    const upper=-.142-j*row,lower=upper-row,shift=j%2*.5
    for(let k=-1;(k+shift)*span<end;k++){
     const a=Math.max(0,(k+shift)*span),b=Math.min(end,(k+1+shift)*span)
     if(b-a<.071)continue
     const [x,z]=pad((a+b)/2,-.064)
     if(top(x,z)+upper<level(x,z)-.264)continue
     const d=-.038-.017*Math.sin(4.31*k+9.86*j)
     const A=[a+.006,.026,lower+.006],B=[b-.006,.026,lower+.006],C=[b-.006,.026,upper-.006],F=[a+.006,.026,upper-.006]
     const e=[a+.025,d,lower+.021],f=[b-.023,d,lower+.022],g=[b-.023,d,upper-.023],h=[a+.025,d,upper-.022]
     face(A,B,f,e,0x77796f);face(B,C,g,f,0x888b81);face(C,F,h,g,0xc6c7bb);face(F,A,e,h,0x9d9d92)
     face(e,f,g,h,palette[Math.abs(k*13+j*17+5*j*k)%palette.length])
    }
   }
   const n=Math.ceil(end/.477)
   for(let j=0;j<n;j++){
    const a=j*end/n+.002,b=(j+1)*end/n-.002
    face([a,-.091,-.152],[b,-.091,-.152],[b,-.091,-.024],[a,-.091,-.024],j%3?0xb8b9ad:0xc0bfb2)
    face([a,-.091,-.024],[b,-.091,-.024],[b,-.061,0],[a,-.061,0],0xe0dfcf)
    face([a,-.061,0],[b,-.061,0],[b,.591,-.005],[a,.591,-.005],0xcac8b8)
    face([a,.591,-.005],[b,.591,-.005],[b,.591,-.198],[a,.591,-.198],0xb7b09e)
   }
   const grain=surface(512,256)
   grain.fillStyle='#efefee';grain.fillRect(0,0,512,256)
   let salt=59753
   const dot=()=>((salt=Math.imul(salt,1664525)+1013904223>>>0)/4294967296)
   for(let i=0;i<8924;i++){
    grain.fillStyle=i%3?'#77797049':'#ffffffac'
    grain.fillRect(dot()*512,dot()*256,.931+dot()*2.53,1.21+dot()*4.729)
   }
   const geo=new T.BufferGeometry(),map=texture(grain)
   geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('color',new T.Float32BufferAttribute(tones,3))
   geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));geo.setIndex(ids);geo.computeVertexNormals()
   const block=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,map,bumpMap:map,bumpScale:.061,roughness:.934,side:T.DoubleSide}))
   block.name='생태연못 북측 보강토와 둥근 갓돌';block.castShadow=block.receiveShadow=true;model.add(block)
   // 갓돌 앞의 자연석과 낮은 관목. 연못에서 벽이 보이는 띠에 별도 교목·가로등을 중복시키지 않는다.
   for(const [s,d,w,h] of [[8.17,.832,1.079,.682],[9.963,.697,1.135,.814],[11.027,1.158,.789,.453],[13.615,1.101,1.641,.985],[15.107,1.269,.94,.643],[19.385,.876,1.155,.619]]){
    const [x,z]=pad(s,-d)
    stone(x,level(x,z)+h*.218,z,w,h,w*.781,0x847e6e,s*.983)
   }
   for(let j=0;j<31;j++){
    const d=8.147+j*.589,[x,z]=pad(d,-.719-.433*Math.sin(j*3.421))
    if(onRoad(x,z,.794))continue
    bushes.push([x,z,.694+.598*dot(),1.149+.436*dot(),j%5?0x6d8f49:0x806449])
    if(j%5===2)petals.push([x,z,.604+.359*dot(),.943,0xc76291])
   }
   // H102K와 N5에서 넓은 보강토는 전면이 열려 있고 보다 동쪽의 낮은 돌담에서 녹색 철망으로 바뀐다.
   const lowEdge=[[214.997,-107.799],[215.313,-109.017],[215.286,-110.94],[215.34,-112.711],[215.913,-115.619],[216.779,-117.298],[218.348,-119.754]]
   retainingEdge(lowEdge,.884,true)
   for(const [x,z] of [[212.131,-111.465],[213.153,-112.673],[214.251,-113.886]]){
    const b=gateFrame(x,z,.205)
    b.put(0,0,.018,.087,1.461,.087,0x6b5942,pole)
    for(let j=0;j<3;j++){
     const t=j*Math.PI*2/3
     b.bar([.439*Math.sin(t),.439*Math.cos(t),-.218],[0,0,1.176],.044,0x968465)
     const [a,c]=b.at(.379*Math.sin(t),.342*Math.cos(t))
     part(a,b.y0+.896,c,.723,.429,.694,0x557542,t,ball)
    }
   }
   const meshEdge=[[218.348,-119.754],[219.519,-121.569],[220.827,-123.767],[224.658,-126.992],[227.228,-129.625],[228.673,-133.142],[230.134,-135.836],[232.11,-142.25]]
   const lattice=surface(256,256)
   lattice.clearRect(0,0,256,256)
   for(let i=0;i<16;i++){
    lattice.fillStyle='#488866';lattice.fillRect(i*16,0,2,256)
    if(i%2===0)lattice.fillRect(0,i*16,256,2)
   }
   const meshPos=[],meshUV=[],meshIndex=[]
   along(meshEdge,1.896,(pt,r,L)=>{
    const A=pt(0,-.124),B=pt(1,-.124),C=pt(1,1.716),F=pt(0,1.716)
    const j=meshPos.length/3
    meshPos.push(...A,...B,...C,...F);meshUV.push(0,0,1,0,1,1,0,1)
    meshIndex.push(j,j+1,j+2,j,j+2,j+3)
    plainBeam(A,F,.064,0x387754,.064)
    for(const h of [.094,1.584,1.716])plainBeam(pt(0,h),pt(1,h),.045,0x437e56,.039)
   })
   const fenceGeo=new T.BufferGeometry()
   fenceGeo.setAttribute('position',new T.Float32BufferAttribute(meshPos,3))
   fenceGeo.setAttribute('uv',new T.Float32BufferAttribute(meshUV,2))
   fenceGeo.setIndex(meshIndex);fenceGeo.computeVertexNormals()
   const fence=new T.Mesh(fenceGeo,new T.MeshStandardMaterial({map:texture(lattice),alphaTest:.31,side:T.DoubleSide,roughness:.86}))
   fence.name='동쪽 굽이 녹색 철망';fence.receiveShadow=true;model.add(fence)
   const [endX,endZ]=meshEdge.at(-1)
   part(endX,level(endX,endZ)-.122,endZ,.064,1.842,.064,0x387754)
   for(const [boundary,w,h] of [[lowEdge,.213,.904],[meshEdge,.046,1.746]]){
    for(let j=1;j<boundary.length;j++){
     const [x,z]=boundary[j-1],[u,v]=boundary[j],L=Math.hypot(u-x,v-z),dx=w*(v-z)/L,dz=-w*(u-x)/L
     stacked.wall([[x+dx,z+dz],[u+dx,v+dz],[u-dx,v-dz],[x-dx,z-dz]],Math.min(level(x,z),level(u,v))-.28,Math.max(level(x,z),level(u,v))+h)
    }
   }
  }
  // 11·@196,-146·@181,-72의 황색선, I214K와 N5의 좁은 길어깨와 배수 홈.
  // 57번 굽이는 공통 도로의 각 꼭짓점에서 실제 좌우 연석까지의 수직거리를 유지한다.
  {
   const [,path,data]=D.roads[57]
   const side=(j,k,offset=0)=>{
    const p=path[j],A=path[Math.max(0,j-1)],B=path[Math.min(path.length-1,j+1)]
    const unit=(a,b)=>{
     const h=Math.hypot(b[0]-a[0],b[1]-a[1])
     return h?[(b[1]-a[1])/h,(a[0]-b[0])/h]:[0,0]
    }
    const a=unit(A,p),b=unit(p,B),den=1+a[0]*b[0]+a[1]*b[1],w=k*(data.widths[j]/2+offset)/den
    return [p[0]+w*(a[0]+b[0]),p[1]+w*(a[1]+b[1])]
   }
   // 92번은 축을 건드리지 않고 남쪽에서 올라오는 연석과 57번 남측 연석의 접선으로 마무리한다.
   const tip=side(8,1),tab=[182.533,-97.687],control=[184.716,-103.672]
   const corner=Array.from({length:12},(_,j)=>{
    const u=j/11
    return tab.map((x,i)=>x*(1-u)**2+2*control[i]*u*(1-u)+tip[i]*u*u)
   })
   const bend=[...corner,path[8],path[9],D.roads[92][1][3],[179.049,-97.684]]
   // 57번을 옮기기 전부터 굽이 차선에 걸리던 낮은 관목은 돌담 쪽으로 물린다.
   for(const list of [bushes,petals])for(const t of list){
    const [x,z]=t
    if(x<184.7||x>190.2||z< -105.686||z> -102.092)continue
    if(inside(bend,x,z)||edgeDistance(bend,x,z)<.721){t[0]=x+2.627;t[1]=z+1.096}
   }
   cnueEntries.push(bend);reservePaving(bend)
   aprons.push((x,z)=>x>178.76&&x<190.17&&z> -108.473&&z< -97.703&&(inside(bend,x,z)||edgeDistance(bend,x,z)<.168))
   const rim=corner.map(([x,z],i)=>{
    const [u,v]=corner[Math.max(0,i-1)],[X,Z]=corner[Math.min(corner.length-1,i+1)]
    const s=.093/Math.hypot(X-u,Z-v)
    return [x+(v-Z)*s,z+(X-u)*s]
   })
   along(rim,.871,(pt,r,L)=>{
    const a=pt(0,.071),b=pt(1,.071)
    plainBeam(a,b,.308,0xbabbb1,.169)
   })
   // 회색 띠는 밝은 선 두 개 사이의 배수부다. 굽이 안쪽 플랜터나 주차열을 덮지 않는다.
   for(const [k,from,to]of [[1,0,8],[-1,0,7]]){
    const line=d=>path.slice(from,to+1).map((_,j)=>side(j+from,k,-d))
    paint(line(.282),.427,0x9c927d)
    paint(line(.081),.112,0xc5c3b8)
    paint(line(.51),.046,0xbdbbae)
    for(const [j,t]of (k===1?[[3,.21],[6,.379],[7,.811]]:[[1,.683],[4,.314],[6,.718]])){
     const a=side(j,k,-.309),b=side(j+1,k,-.309)
     const [x,z]=a.map((p,i)=>lerp(p,b[i],t))
     grate(x,z,Math.atan2(b[0]-a[0],b[1]-a[1]))
    }
   }
   // 세 시점에 함께 보이는 맨홀 하나, I214K의 네모·원형 덮개 한 쌍과 굽이 위쪽의 별도 맨홀.
   manhole(179.404,-97.031,-.024)
   manhole(188.883,-106.641,-.021)
   grate(189.046,-107.675,-.177)
   manhole(224.287,-136.801,-.018)
   const light=gateFrame(225.85,-128.88,2.73)
   streetLight(225.85,-128.88,2.73)
   light.bar([0,0,7.16],[-1.85,0,7.54],.12,0xb2b8b8)
   light.bar([0,0,6.76],[-1.14,0,7.37],.069,0xb2b8b8)
   light.put(-2.02,0,7.43,.94,.15,.41,rail,plain)
   light.put(-2.02,0,7.4,.79,.03,.35,0xf5f3da,plain)
   standFoot(light,0,0,.266,.266,7.56)
   const bendLight=gateFrame(213.835,-115.376,2.697)
   bendLight.put(0,0,0,.347,.314,.347,0x939388,pole)
   bendLight.put(0,0,.283,.154,6.857,.154,0x8b9698,pole)
   bendLight.bar([0,0,6.653],[1.927,0,7.139],.083,0xa2a7a7)
   bendLight.put(2.052,0,7.049,.758,.127,.351,0x566066,plain)
   bendLight.put(2.095,0,7.022,.638,.034,.295,0xf5f2db,plain)
   standFoot(bendLight,0,0,.275,.275,7.17)
  }
  // 11 항공과 @196,-146 K1·K2. 밝은 흰 선으로 끝난 다섯 면을 앞길과 동편 계단에서 떼어 낸다.
  const [,back]=D.areas[24][1]
  const approach=[...computerCurb,back,[183.828,-120.291],[186.461,-119.869],[188.339,-118.37],[188.394,-116.052],[188.93,-114.579],[189.366,-113.267],[190.56,-111.919],[192.123,-111.118],[194.416,-110.494],[196.297,-110.427],[196.907,-109.22],[187.104,-106.367],[180.753,-105.571],[171.166,-105.722],[158.51,-111.209]]
  addApron(approach)
  const P=(u,v)=>[169.94+.95249*u+.30458*v,-111.43-.30458*u+.95249*v]
  const gap=[P(7.52,-4.963),[175.7,-121.01],P(9.258,-4.991)]
  paint(gap,.115)
  // 두 주차열 사이의 좁은 삼각단은 화단이 끊기지 않도록 낮은 관목으로 잇는다.
  for(let i=0;i<4;i++)bushes.push([...P(8.375+(i%2-.5)*.256,-5.535-.497*i),.391+.077*i,.54-i*.041,0x77914a])
  // 배수구와 청동색 기둥은 N2에서 서로 다른 물체다. 주차선과 겹치지 않도록 턱 안쪽에 둔다.
  grate(157.621,-119.833,-.454,true)
  const lamp=gateFrame(157.957,-118.674,-.455)
  lamp.put(0,0,.133,.386,.076,.386,0x888274)
  lamp.put(0,0,.191,.164,.819,.164,0x544933,pole)
  lamp.put(0,0,.97,.11,2.086,.11,0x544933,pole)
  for(const y of [.229,.957,1.022,1.094,2.96])lamp.put(0,0,y,.203,.053,.203,0x978464,pole)
  lamp.put(0,0,2.979,.299,.081,.299,0x554c3b,pole)
  lamp.put(0,0,3.013,.461,.493,.461,0xede3c9,ball)
 }


 // 운동장 쪽 보도 안의 수목 구멍과 등받이 없는 나무 의자
 function seat(x,z,r,w=2.16){
  const g=gateFrame(x,z,r)
  for(const u of [-w*.39,w*.39])g.put(u,0,.07,.24,.49,.45,0x989995)
  for(let j=-2;j<=2;j++)g.put(0,j*.105,.56,w,.078,.093,0x985839,plain)
 }
 function rack(x,z,r,n){
  const g=gateFrame(x,z,r)
  for(let j=0;j<n;j++){
   const u=(j-n/2)*.55
   for(const v of [-.35,.35])g.put(u,v,.08,.042,.6,.042,0xaab0b1,pole)
   g.put(u,0,.66,.045,.045,.73,0xadb3b4)
  }
 }
 {
  // 운동장 은행길. TS001~027의 교차부와 양쪽 인도의 폭은 각 구간의 모서리와 차선 기준으로 읽었다.
  // 거리가 긴 차로를 가로지르던 중복 의자·나무 열을 한 줄의 실재 나무와 개별 긴의자로 합친다.
  const line=gateFrame(-110.205,7.756,-.8054)
  const q=line.at,v=u=>-11.642-(u<0?.05936:.07083)*u
  const a=(u,w=0)=>q(u,v(u)+w),rot=u=>line.r+Math.atan(u<0?.05936:.07083)
  const stroke=(points,w=.134,c=white)=>ribbon(points,w,.097,c,model,false)
  const run=(u,t,w=0,c=white,h=.14)=>stroke([a(u,w),a(t,w)],h,c)
  const side=(u,b,c,width=.335)=>stroke([a(u,b),a(u,c)],width)
  const yellow=0xe4b63e
  // 체육관에서 급수대에 이르는 차도에는 한 줄 노란색, 본부석 앞 삼거리 이후에 양쪽 흰 외곽선.
  run(-84.734,-6.47,0,yellow,.151)
  side(-84.734,-2.677,.01)
  side(-25.682,-2.76,-.04,.364)
  for(let j=0;j<8;j++){
   const h=-2.411+j*.676
   stroke([a(-34.357,h),a(-32.112,h)],.346)
  }
  for(const [b,c] of [[7.448,21.365],[40.133,97.63]])run(b,c,0,yellow,.151)
  for(const [u,s0] of [[7.448,-1],[21.365,1],[40.133,-1],[97.63,1]])side(u,0,2.828*s0)
  run(6.543,21.356,-2.794);run(40.126,98.977,-2.813)
  run(8.294,32.445,2.795);run(32.445,91.781,2.831)
  stroke([a(91.78,2.831),a(95.182,2.995),a(97.683,3.442),a(99.13,4.253)])
  // 조각공원 서쪽 입구. 북쪽은 한 면 주차와 맞닿고 공원 모퉁이는 노란선이 끊기기 전에 열린다.
  // 삼각정원 앞 활 모양 실선은 조형물과 함께 두고, 운동장 쪽은 급수대 옆에서 끊긴다.
  stroke([q(-6.921,-15.651),q(-6.689,-17.378),q(-7.426,-19.137)])
  const fork=[q(-8.098,-13.175),q(-6.843,-18.397),q(-.294,-18.141),q(1.368,-16.843),q(3.196,-15.663),q(6.811,-14.993),q(6.761,-12.243),q(-2.21,-9.32)]
  addApron(fork)
  const partway=D.roads[20][1],d=[...partway.slice(0,5),q(33.519,-20.67)]
  stroke(d,.149,yellow)
  for(const w of [-2.655,2.662])stroke(d.slice(0,-1).map(([x,z],j)=>{const [a,b]=d[j+1],l=Math.hypot(a-x,b-z);return [x-(b-z)*w/l,z+(a-x)*w/l]}))
  stroke([q(29.859,-23.11),q(31.662,-19.697),q(31.964,-18.151),q(31.431,-17.163),q(30.303,-16.556),a(21.356,-2.794)])
  stroke([q(34.857,-25.375),q(37.692,-18.547),q(38.434,-17.767),a(40.126,-2.813)])
  side(32.081,-1.462,-.38,.261)
  addApron([q(30.836,-18.451),q(32.05,-21.187),q(36.18,-21.529),q(39.11,-17.72),q(39.826,-15.737),q(31.332,-13.47)])
  // 가로수 쪽 인도는 u=6 부근에서 끝이 둥글게 물러난다. 돌단 뒤는 아스팔트가 계단 첫 칸에 직접 닿는다.
  const basis=local(-110.205,7.756,-.8054)
  const rounded=(x,z)=>{
   if(x< -112||x> -92||z< -11||z>11)return false
   const [u,t]=basis(x,z)
   return u> -7.366&&u<7.376&&t-v(u)>1.713
  }
  aprons.push(rounded)
  for(const [x,y]of [[7.553,49.427],[49.427,93.878]]){
   const p=[a(x,3.817),a(y,3.817)]
   ribbon(p,.319,.228,0xd8a436,model,false)
   for(let j=-1.5;j<=1.5;j++)ribbon([a(x,3.817+j*.071),a(y,3.817+j*.071)],.022,.236,0xe9be55,model,false)
  }
  // 보도 안으로 들어간 나무 구멍과 뒤편 아스팔트에 고립된 사각 틀 두 개
  // 트랙과 보도 사이의 넓은 잔디밭을 따라 일괄 생성된 꽃울타리를 해당 범위에서만 걷어 낸다.
  clearBeds((x,z)=>{
   if(x< -189||x> -17||z< -76||z>83)return false
   const [u,b]=basis(x,z)
   return u> -85.521&&u<96.581&&b-v(u)>5.775&&b-v(u)<9.051
  })
  const treeIds=['교목45','교목50','교목51','교목57','교목58','교목63','교목71','교목79','교목80','교목81','관찰급수대1','교목130','교목131','관찰급수대2','교목88','교목100','교목132','교목133','교목143','교목144','교목200','교목201','교목211','교목225','교목237','교목226','교목253']
  for(let j=0;j<treeIds.length;j++){
   const [x,z]=D.precision.fixtures.find(o=>o.id===treeIds[j]).at
   const u=basis(x,z)[0],g=gateFrame(x,z,rot(u)),bare=j===12||j===13
   const y=bare?.098:u<0?.229:.225
   const slot=(u,v,w,d,c,thick=.012)=>{const [X,Z]=g.at(u,v);part(X,g.y0+y,Z,w,thick,d,c,g.r,plain)}
   slot(0,0,1.067,1.024,bare?0x664f3e:0x564e43)
   for(const s of [-1,1]){
    const k=bare?0xc4c2b4:0x9c9e91
    slot(.574*s,0,.087,1.193,k,.039)
    slot(0,s*.553,1.068,.085,k,.038)
    if(u<7)continue
    for(let b=-4;b<=4;b++){
     const a=b*.105,h=Math.abs(a)>.31?.502:.201
     slot(a,s*(.513-h/2),.055,h,0x8d8f88,.021)
    }
   }
  }
  const bench=(u,off,r=rot(u),w=1.852)=>{
   const g=gateFrame(...a(u,off),r)
   const h=u<0?.223:.221
   for(const t of [-1,1]){
    g.put(t*(w-.264)/2,0,h,.262,.398,.506,0xaaa89e,plain)
    g.put(t*(w-.264)/2,0,h+.398,.267,.035,.521,0xc1bdb4,plain)
   }
   for(let j=-2;j<=2;j++)g.put(0,j*.094,h+.397,w-.513,.063,.085,j%2===0?0x945941:0x88533b,plain)
   standFoot(g,0,0,w,.514,h+.459)
  }
  for(const u of [-81.492,-69.54,-56.61,-43.858,-30.78,-23.6,-15.721,-7.918])bench(u,3.714)
  for(const u of [15.311,22.645,30.131,44.73,58.911,66.257,73.496,80.773,87.786,94.687])bench(u,4.967)
  // @-124,138 K4·N4와 2 K5·N5, TS033K. 농구장 뒤 보도 바깥의 낮은 울타리는 세 구간이다.
  // 두 항공에서 19번 연결 길 앞과 남쪽의 밝은 띠 주변은 비어 있다. 뒤쪽 큰 수관 둘은 별도 원장에 둔다.
  {
   const [a,b,c]=D.areas[3][1]
   const turfEdge=gateFrame((a[0]+c[0])/2,(a[1]+c[1])/2,-Math.atan2(b[1]-a[1],b[0]-a[0]))
   for(const [u,v,U,V,n]of [[93.725,-27.269,93.327,-13.873,18],[93.279,-7.906,93.037,1.651,13],[92.86,6.972,92.772,9.656,4]]){
    for(let j=0;j<n;j++){
     const k=(j+.5)/n,d=.057*Math.sin(j*1.467+v)
     const [x,z]=turfEdge.at(lerp(u,U,k)+d,lerp(v,V,k))
     bushes.push([x,z,.732+d,1.267+.092*Math.cos(j*.854+u),j%5===3?0x88a556:0x7b9e4d])
    }
   }
  }
  // TS033K·@-124,138. 89번 모퉁이 꽃띠 끝 안쪽에만 녹지가 넓어진다.
  // 두 의자 사이로 이어지는 띠의 뒤쪽은 잔디로 남긴다. 나무 그늘에 가린 식재 깊이는 추정.
  for(const [u,w,h,d]of [
   [97.712,7.673,.658,1.163],[98.549,7.771,.791,1.132],[99.426,7.789,.867,1.236],[100.281,7.693,.735,1.153],
   [98.646,8.617,.683,1.217],[99.514,8.69,.842,1.229],[100.374,8.563,.721,1.137],
   [99.459,9.553,.608,1.094],[100.232,9.623,.714,1.17],[100.337,10.431,.542,1.046]
  ])bushes.push([...a(u,w),h,d,h>.8?0x749b4a:0x86aa5c])
  // 수목의 가림이 다른 두 사진에서 확인한 두 줄 디딤돌. 녹지 사이를 가르던 긴 연속 포장은 없다.
  for(let i=0;i<38;i++)for(let j=0;j<2;j++){
   const t=i/37,off=(j-.5)*.533
   const u=lerp(71.615,55.468,t)+off*.712,v=lerp(-10.591,8.559,t)+off*.654
   const g=gateFrame(...q(u,v),line.r-2.271)
   g.put(0,0,.018,.514,.087,.459,0xbcb9a9,plain)
  }
  // 58.0 #12·TS012·015·028·029K. 3등과 2등을 겹쳐 세운 투광기, 분전함과 옆 확성기 지주
  function lights(u,w){
   const g=gateFrame(...a(u,w),rot(u))
   const end=(u,v,h)=>{const [x,z]=g.at(u,v);return [x,g.y0+h,z]}
   const put=(...v)=>g.put(...v)
   const metal=0xbfc2bc
   put(0,0,0,.335,.296,.335,0x91948b,plain)
   put(0,0,.285,.134,6.436,.134,metal,pole)
   put(0,0,6.687,.099,2.723,.099,metal,pole)
   put(0,0,9.383,.138,.049,.138,0x858882,pole)
   for(const b of [-1,1])for(const j of [-1,1])put(b*.138,j*.134,.294,.037,.058,.037,0x747b77,pole)
   put(0,-.182,1.12,.413,.562,.264,0x96968d,plain)
   put(0,-.32,1.139,.391,.526,.027,0xb0b2a9,plain)
   put(.139,-.336,1.371,.022,.067,.021,rail,plain)
   for(const b of [1.177,1.582])put(0,0,b,.147,.056,.147,0x767b76,pole)
   cnueCurve([[.072,-.201,1.118],[.136,-.126,.882],[.081,.017,.968],[.056,.024,1.182]].map(x=>end(...x)),.012,0x424341,12,5)
   for(const [y,n]of [[8.622,3],[8.037,2]]){
    put(0,.243,y,.091,.078,.578,rail,plain)
    put(0,.548,y,n*.498,.064,.078,0x858c88,plain)
    for(let j=0;j<n;j++){
     const t=(j-(n-1)/2)*.498
     for(const dx of [-.18,.18])put(t+dx,.552,y+.02,.026,.22,.036,0x707672,plain)
     const from=(v,h,b,c)=>plainBeam(end(t,v-.079,h-.135),end(t,v+.079,h+.135),b,c,.331)
     from(.566,y+.224,.137,0x373e3f)
     from(.636,y+.185,.042,0x666d6a)
     plainBeam(end(t,.591,y+.053),end(t,.737,y+.286),.018,0xeeeede,.277)
     for(let i=-3;i<=3;i++)plainBeam(end(t+.041*i,.428,y+.133),end(t+.041*i,.572,y+.394),.065,0x232a2b,.015)
    }
   }
   put(.238,.426,.014,.088,4.908,.088,metal,pole)
   put(.238,.426,4.838,.62,.079,.105,0x77817b,plain)
   for(const d of [-1,1]){
    const horn=(r,h=4.842)=>end(.238+d*(.085+r*.71),.426+r*.7,h-.106*r)
    for(let j=0;j<6;j++)cnueTube(horn(.073*j),horn(.073*(j+1)),.16+.253*(j/5)**1.97,0x888d85)
    cnueTube(horn(.438),horn(.452),.398,0x606863)
    cnueTube(horn(.452),horn(.457),.353,0x8b8e84)
    cnueTube(horn(.457),horn(.461),.132,0x4e5552)
   }
   standFoot(g,0,-.052,.4,.566,1.683)
   standFoot(g,.24,.418,.183,.198,1.79)
  }
  lights(-28.589,4.677);lights(23.94,5.47)
  // 58.0 #14 안내판. 시기에 따라 바뀔 수 있는 시간·대여 조건은 글자 형태와 행의 구분만 그린다.
  const sign=gateFrame(...a(89.683,6.647),rot(91)-.092)
  for(const b of [-1,1]){
   sign.put(.858*b,0,0,.082,1.862,.082,0x868b89,pole)
   sign.put(.858*b,0,1.849,.084,.051,.084,0xb7bab5,pole)
  }
  sign.put(0,0,.702,1.667,1.156,.051,0xe4d5a0,plain)
  noticeFace(sign,0,-.031,1.28,1.634,1.114,(c,w,h)=>{
   c.scale(w/640,h/452)
   c.fillStyle='#f0e4b6';c.fillRect(0,0,640,452)
   c.strokeStyle='#75694b';c.lineWidth=1.9;c.strokeRect(4,4,632,444)
   c.beginPath();c.roundRect(148,16,344,37,18);c.fillStyle='#263261';c.fill()
   c.fillStyle='#fff';c.font='bold 23px "Apple SD Gothic Neo",sans-serif';c.textAlign='center'
   c.fillText('운 동 장  이 용  안 내',320,43)
   c.fillStyle='#2f3851';c.font='bold 19px "Apple SD Gothic Neo",sans-serif';c.fillText('운동장도 수업공간입니다. 이용수칙을 지켜주세요!',320,76)
   c.fillStyle='#dd8b36';c.fillRect(39,88,559,43)
   for(const [y,s]of [[150,'운동장 개방시간'],[277,'이용자 준수사항']]){
    c.fillStyle='#303959';c.textAlign='left';c.font='bold 17px "Apple SD Gothic Neo",sans-serif';c.fillText('◆ '+s,41,y)
   }
   c.fillStyle='#a3b4c7';c.fillRect(44,158,550,21)
   c.fillStyle='#dfd9c4';c.fillRect(44,179,550,44);c.strokeStyle='#5c6472'
   for(const y of [158,179,201])for(const [a,b] of [[45,95],[140,247],[387,207]])c.strokeRect(a,y,b,22)
   for(const y of [100,115,171,191,211,241,291,308,325,342,359,376,393]){
    for(let i=0;i<45-(y*19)%9;i++){
     if(i%9===5)continue
     c.fillStyle=i>9&&i<17?'#985842':'#70675c';c.fillRect(56+11.6*i,y,8.36,5.46)
    }
   }
   c.fillStyle='#403732';c.textAlign='center';c.font='bold 19px "Apple SD Gothic Neo",sans-serif';c.fillText('춘 천 교 육 대 학 교   총 장',320,431)
  },Math.PI)
  standFoot(sign,0,0,1.8,.135,1.876)
  const gym=gateFrame(-173,-64,-2.356)
  // 67번 차도의 실제 각 단면에서 운동장 쪽 보도 중앙을 잡는다.
  // 건물 쪽 전정목 10주와 아래 관목 17주는 7번 입면에서 만든다. 겹치던 다섯 점은 W18N의 수관 가장자리에 맞춘다.
  {
   const f=gateFrame(-192.75,-55.6,-Math.atan2(38.6,-40.5))
   for(const [s,o,w]of [[-9.67,2.686,.604],[-6.715,2.894,.665],[-.862,2.818,.593],[6.066,2.693,.541],[14.864,2.816,.556]]){
    const [x,z]=f.at(s,-o)
    if(!onRoad(x,z,.17))bushes.push([x,z,w*.94,w*1.17])
   }
   // 7 K0·W19N. 38번의 자동 철쭉 띠가 반대쪽 보도와 67번 차도까지 이어지지 않게 한다.
   // 이 교차부는 운동장 쪽에만 인도가 있어 67번의 차도와 인도를 따로 더한다.
   const face=local(-192.75,-55.6,f.r)
   clearBeds((x,z,h,w=1)=>{
    if(x< -184||x> -168||z< -68||z> -53)return false
    const [s,v]=face(x,z)
    return s> -22.1&&s< -12.1&&v< -4.33&&-v<11.712+w*.56
   })
   const [,axis,opt]=D.roads[67]
   const at=(n,t,d,h)=>{
    const [x,z]=axis[n-1],[X,Z]=axis[n],dx=X-x,dz=Z-z,m=Math.hypot(dx,dz)
    const off=.5*lerp(opt.widths[n-1],opt.widths[n],t)+d
    const a=lerp(x,X,t)+dz*off/m,b=lerp(z,Z,t)-dx*off/m
    return [a,level(a,b)+h,b]
   }
   let start=0,mark=2.74
   for(let i=1;i<axis.length;i++){
    const m=Math.hypot(axis[i][0]-axis[i-1][0],axis[i][1]-axis[i-1][1])
    for(;mark<start+m&&mark<41.05;mark+=1.212){
     const t=(mark-start)/m
     plainBeam(at(i,t,.389,.231),at(i,t,1.624,.231),.011,0xbc7751,.409)
    }
    // 7 K0, @-159,-80 K3·K7, H160K. 등주는 운동장 쪽 연석 가까이에 서고 가운데만 반대 방향 부착물이 있다.
    for(const [s,camera]of [[12.522,false],[29.833,true],[48.774,false]]){
     if(start>=s||s>start+m)continue
     const t=(s-start)/m,[x,,z]=at(i,t,.493,0),[a,,b]=at(i,t,-1.15,0)
     const g=gateFrame(x,z,Math.atan2(z-b,a-x)),silver=0xb6bfc4
     g.put(0,0,.079,.272,.214,.271,0x949b9b,pole)
     g.put(0,0,.214,.178,2.908,.178,silver,pole)
     g.put(0,0,3.103,.127,2.825,.127,silver,pole)
     for(const h of [.314,2.989,3.155,5.457])g.put(0,0,h,.189,.044,.189,0x949e9e,pole)
     g.put(0,.112,1.1,.199,.385,.118,0x8f9797,plain)
     g.put(0,.174,1.141,.166,.312,.025,0xb4b8b6,plain)
     g.bar([0,0,5.842],[1.949,0,5.977],.095,silver)
     g.bar([0,0,5.691],[.671,0,5.887],.049,silver)
     g.put(2.048,0,5.926,.748,.104,.327,0x657174,plain)
     g.put(2.097,0,5.906,.592,.024,.272,0xf7f5e8,plain)
     // 두 갈래 부착함은 윤곽만 확인되며 렌즈의 상세 위치는 추정이다.
     if(camera){
      g.bar([0,0,5.854],[-.936,0,5.964],.073,silver)
      for(const [j,z]of [-.287,.287].entries()){
       const y=5.918+j*.121
       g.bar([-.754,0,5.929],[-.873,z,y+.11],.047,0x7e8889)
       g.put(-.879,z,y,.298,.127,.173,0x9b9c98,plain)
       g.put(-.879,z,y+.113,.346,.037,.184,0xd1d3c7,plain)
       g.put(-1.034,z,y+.013,.028,.089,.126,0x323b3e,plain)
      }
     }
     standFoot(g,0,0,.271,.271,5.933)
    }
    start+=m
   }
   for(const [i,t]of [[4,.362],[8,.531]]){const [x,,z]=at(i,t,-.293,0);grate(x,z,gym.r+Math.PI/2)}
   // 7 K0·K3와 답사 40 #5·6. 트랙까지 이어지는 잔디에 드문 낮은 무리가 따로 보인다.
   const lawn=local(-192.75,-55.6,f.r)
   clearBeds((x,z)=>{
    if(x< -210||x> -162||z< -62||z> -18)return false
    const [s,v]=lawn(x,z)
    return s> -14.78&&s<29.43&&v< -12.34&&v> -13.443
   })
   for(const [s,v,h,w]of [
    [-13.633,13.625,.786,1.264],[-12.627,13.561,.933,1.516],[-11.408,13.799,.817,1.389],
    [-8.38,13.474,.71,1.363],[-5.957,13.876,.774,1.301],[-3.552,13.613,.671,1.075],
    [-1.949,13.714,.706,1.189],[1.624,13.967,.791,1.439],[2.91,13.952,.908,1.563],
    [4.034,13.825,.856,1.287],[6.763,13.779,.921,1.493],[7.813,13.947,.799,1.414],
    [10.332,13.869,.816,1.349],[11.534,13.741,.69,1.208],[13.253,13.779,.74,1.258],
    [14.528,13.817,.951,1.576],[16.294,13.879,.876,1.591],[18.935,13.912,.893,1.439],
    [20.126,13.792,.787,1.237],[22.363,13.837,.922,1.373],[23.537,13.656,.782,1.563],
    [25.659,13.788,.938,1.589],[28.153,13.805,.886,1.593],[29.326,13.919,.713,1.249]
   ])bushes.push([...f.at(s,-v),h,w,h>.85?0x7c9d55:0x85a752])

  }
  // 체육관 측문에 직접 맞춘 은색 거치대는 건물 부속으로 관리한다.
  // M020K·H184N. 정원 쪽 쇄석 포장에는 양 끝에 원주 하나씩, 운동장 차도 쪽에는 사각 집수구 둘이 있다.
  {
   const R=gateFrame(-57.16196,35.90842,.38661),path=R.at
   const station=local(-57.16196,35.90842,R.r)
   aprons.push((x,z)=>{
    if(x< -61||x> -35||z<24||z>40)return false
    const [u,v]=station(x,z)
    return ((u> -1.717&&u<1.473)||(u>19.321&&u<22.266))&&Math.abs(v)<1.742
   })
   const rim=(s,t)=>{const [x,z]=path(s,t);return [x,level(x,z)+.078,z]}
   for(const d of [-1,1]){
    const end=d<0?21.41:20.792,low=d<0?-.708:.814,t=d*1.644
    const n=Math.round((end-low)/.994)
    for(let i=0;i<n;i++){
     const u=low+(end-low)*i/n
     beam(rim(u,t),rim(u+(end-low)/n-.007,t),.201,i%3?0xaaa9a4:0xb8b8b1,.161)
    }
   }
   for(const u of [1.32,20.35]){
    const g=gateFrame(...path(u,0),R.r)
    g.put(0,0,.057,.262,.471,.262,0x99978e,pole)
    for(const [h,w,k,c] of [[.51,.264,.027,0x73756b],[.537,.259,.053,0xaba99f],[.59,.237,.014,0xbdbbb1]])g.put(0,0,h,w,k,w,c,pole)
    standFoot(g,0,0,.252,.252,.604)
   }
   for(const [x,z] of [[-57.65,35],[-56.24,36.25]]){
    const g=gateFrame(x,z,-.7346)
    g.put(0,0,.063,.631,.039,.388,0x393b36,plain)
    for(let i=-6;i<=6;i++)g.put(.048*i,0,.101,.018,.012,.369,0x898c87,plain)
    for(let j=-1;j<=1;j++)g.put(0,j*.181,.102,.626,.012,.012,0x818583,plain)
   }
   greenEdge([path(3.057,-3.133),path(9.083,-2.74),path(19.216,-2.704)],.754,.812)
   greenEdge([path(4.638,2.751),path(8.316,2.822),path(17.479,2.858)],.631,1.051)
   const sign=gateFrame(...path(5.928,4.968),-1.249)
   sign.put(0,0,.01,.057,.869,.065,0x414f41,pole)
   sign.put(0,0,.671,.506,.343,.033,0xdedfcc,plain)
   sign.put(0,.018,.672,.491,.057,.016,0x78945d,plain)
   for(let j=0;j<3;j++)sign.put(0,.02,.805+j*.047,.291+j*.036,.013,.008,0x565b50,plain)
   // 왼편 수목 앞에 드러난 낮은 자연석. 명문은 판독되지 않는다.
   for(const [u,t,w,h,r] of [[5.296,-6.783,.995,.46,-.172],[11.997,-9.431,1.427,.617,.431]]){
    const [x,z]=path(u,t)
    part(x,level(x,z)-.103,z,w,h,.632,0x8e8277,r,ball)
   }
  }
  for(const [x,z] of [[-15.546,56.421],[-14.326,55.975],[-13.105,55.528] ]){
   part(x,level(x,z)+.051,z,.258,.895,.258,0xa5a49b,0,pole)
   part(x,level(x,z)+.946,z,.261,.035,.261,0x77766f,0,pole)
   standFoot(gateFrame(x,z,0),0,0,.247,.247,.981)
  }
  // E32·I256K·I234N. 남서쪽에서 보이는 각진 사선 팔과 반대편의 수평 판.
  // H182K·186K, @−26,22 K0. 가로수와 벤치를 기준으로 본 시계와 짧은 암석의 위치는 약 ±2m다.
  const g=gateFrame(-36.81,44.6,-.247)
  standFoot(g,0,0,3.454,2.578,.272)
  g.put(0,0,.028,3.491,.244,2.611,0xc6c3b9)
  g.put(0,0,.272,1.209,.107,1.223,0xa19e92,plain)
  const metal=new T.MeshStandardMaterial({color:0xb6b5ae,metalness:.712,roughness:.322})
  const steel=(a,b,y,w,h,d,skin=metal)=>{
   const [x,z]=g.at(a,b),m=new T.Mesh(new T.BoxGeometry(w,h,d),skin)
   m.position.set(x,g.y0+y+h/2,z);m.rotation.y=g.r;m.castShadow=m.receiveShadow=true;model.add(m)
  }
  steel(0,0,.377,.948,5.644,.961)
  for(const x of [-.467,.467])for(const z of [-.475,.475])g.put(x,z,.364,.043,5.63,.043,0x838888,plain)
  g.put(0,0,4.886,1.067,1.031,1.066,0x757775,plain)
  const rim=new T.MeshStandardMaterial({color:0xacc2d5,metalness:.447,roughness:.392})
  g.shape([[.364,4.783],[.817,4.783],[2.168,2.91],[3.057,2.91],[3.057,2.223],[2.047,2.223],[.732,4.086],[.364,4.086]],{depth:.357,skin:rim})
  g.shape([[-.354,4.804],[-1.831,4.804],[-1.831,4.047],[-.354,4.047]],{depth:.362,skin:rim})
  for(const u of [.611,-.591])g.put(u,0,4.091,.219,.706,.516,0x565d63,plain)
  steel(2.561,0,2.904,.189,.045,.189)
  const silver=new T.Mesh(new T.SphereGeometry(.346,40,24),new T.MeshStandardMaterial({metalness:.891,roughness:.166,color:0xe1e1e0}))
  const [sx,sz]=g.at(2.561,0)
  silver.position.set(sx,g.y0+3.272,sz);silver.castShadow=silver.receiveShadow=true;model.add(silver)
  const c=surface(384,384)
  c.fillStyle='#f7f3e5';c.fillRect(0,0,384,384);c.translate(192,192)
  c.fillStyle='#3e3e39'
  c.font='bold 66px serif';c.textAlign='center';c.textBaseline='middle'
  for(let i=0;i<12;i++){
   if(i%3!==0)c.fillRect(-8,-167,16,42)
   c.rotate(Math.PI/6)
  }
  for(const [a,x,y]of [['12',0,-135],['3',144,2],['6',0,141],['9',-145,2]])c.fillText(a,x,y)
  c.fillStyle='#222326'
  c.fillRect(-5,-149,10,186)
  c.fillRect(-42,-8,149,16)
  c.beginPath();c.arc(0,0,15,0,Math.PI*2);c.fill()
  const dial=new T.MeshStandardMaterial({map:texture(c),roughness:.389})
  for(let i=0;i<4;i++){
   const t=i*Math.PI/2,[x,z]=g.at(.569*Math.sin(t),.569*Math.cos(t))
   const h=gateFrame(x,z,t+g.r),face=new T.Mesh(new T.PlaneGeometry(.834,.835),dial)
   face.position.set(x,g.y0+5.396,z);face.rotation.y=t+g.r;model.add(face)
   for(const sign of [-1,1]){
    const y=g.y0+5.396-h.y0
    h.put(.448*sign,0,y-.475,.062,.952,.091,0xd8d5c7,plain)
    h.put(0,0,y+.448*sign-.031,.834,.062,.091,0xd3cfc1,plain)
   }
  }
  const b=gateFrame(-31.12,50.15,-.642)
  for(const u of [-.462,.462])b.put(u,0,0,.047,1.217,.048,0x405e52,plain)
  b.put(0,0,.584,1.087,.647,.052,0xe8e5d7,plain)
  for(let i=0;i<6;i++)b.put(0,.031,.691+.073*i,i===5?.915:.754,.011,.014,i===5?0x604343:0x7f7f72,plain)
  // 답사 54#7~9, 84#10 및 120#5. 받침 위 한가운데가 얕게 파이고 오른쪽 끝은 갈라져 더 두껍다.
  const mon=gateFrame(-42.862,40.431,-.773)
  mon.put(0,0,.023,2.937,.117,1.093,0x858278)
  mon.put(0,0,.138,2.753,.152,.944,0xaaa398)
  const skin=new T.MeshStandardMaterial({color:0xb9b1a3,roughness:.873})
  const slab=new T.Shape()
  slab.moveTo(-1.384,.286)
  slab.lineTo(-1.47,1.603);slab.lineTo(-1.4,1.998)
  slab.bezierCurveTo(-.864,2.128,-.643,2.023,-.275,1.961)
  slab.bezierCurveTo(-.03,1.897,.221,1.938,.518,2.009)
  slab.quadraticCurveTo(.832,2.086,1.122,2.038)
  for(const [u,h] of [[1.043,1.639],[1.135,1.367],[1.007,1.005],[1.089,.757],[1.027,.285]])slab.lineTo(u,h)
  slab.closePath()
  mon.shape(slab,{depth:.684,skin,curve:7,bevel:.013})
  mon.shape([[1.088,.287],[1.132,.747],[1.058,.998],[1.182,1.364],[1.087,1.643],[1.169,2.046],[1.412,2.018],[1.507,1.364],[1.436,.289]],{v:-.021,depth:.847,skin,bevel:.012})
  standFoot(mon,0,0,2.924,1.071,2.068)
  noticeFace(mon,-.147,.359,1.138,2.172,1.087,(c,w,h)=>{
   c.fillStyle='#3a342f';c.textAlign='center';c.textBaseline='middle'
   c.font='bold '+Math.round(h*.402)+'px serif'
   for(const [i,ch]of [...'致一行學'].entries())c.fillText(ch,w*(.137+.242*i),h*.545)
  })
  // 실제 제문은 글자 수와 줄 끝을 구별할 수 없어 제목만 새기고 아래는 명암으로 나타낸다.
  noticeFace(mon,-.15,-.36,1.134,2.041,1.122,(c,w,h)=>{
   c.fillStyle='#49433a';c.textAlign='center';c.textBaseline='middle'
   c.font='bold '+Math.round(h*.144)+'px serif'
   c.fillText('교훈비',w*.5,h*.172)
   c.fillStyle='#797365'
   for(let j=0;j<6;j++)c.fillRect(w*.145,h*(.328+.082*j),w*(j===5?.421:.695),Math.max(1,h*.0147))
  },Math.PI)
  // 위에서 짧아지는 짙은 돌과 낮은 전정목. 교훈비 글자와 시계 면 앞은 비운다.
  part(-40.5,level(-40.5,45.23)-.077,45.23,.798,.453,.402,0x534c45,.326,ball)
  standFoot(gateFrame(-40.5,45.23,.326),0,0,1.345,.708,.519)
  const south=gateFrame(-102.2373,-.7049,-.735)
  for(const [u,v,h,w] of [[74.92,-4.5,.815,1.56],[77.03,-4.44,.823,1.489],[79.27,-4.43,.776,1.483],[81.86,-4.151,.83,1.504],[83.835,-4.157,.808,1.384],[85.783,-4.189,.724,1.339],[87.608,-4.172,.751,1.426],[89.451,-4.162,.829,1.491],[91.28,-4.181,.746,1.423],[93.944,-4.106,.826,1.617],[95.83,-4.167,.793,1.451]]){
   const [x,z]=south.at(u,v)
   bushes.push([x,z,h,w,0x92ab54])
  }
  for(const p of [[-39.35,42.113],[-41.85,39.131],[-44.253,38.478],[-34.392,50.756],[-36.916,47.511],[-30.477,41.286],[-31.196,52.13]])bushes.push([...p,1.294,1.966])
  const light=gateFrame(...south.at(92.671,-4.379),south.r)
  light.put(0,0,.042,.232,.29,.232,0x383831,pole)
  light.put(0,0,.324,.114,1.973,.114,0x34342f,pole)
  light.put(0,0,2.293,.268,.377,.268,0xe4dec9)
  for(const s of [-1,1])for(const d of [-1,1])light.put(s*.147,d*.147,2.277,.031,.41,.031,0x272825)
  for(let i=0;i<5;i++)light.put(0,0,2.666+i*.043,.495-i*.085,.046,.495-i*.085,0x33342e)
  standFoot(light,0,0,.215,.215,2.89)

 }


 // 점토블록 철거 이후의 색 배합과 굴림은 추정이다. 두 마당은 작은 반복 무늬만 저장한다.
 function parkBlocks(patches,from,h,warm){
  const c=surface(384,384),n=24
  const palette=warm?['#b0917b','#b79a84','#bb9c80','#b18e78','#ac8875','#c3ae96','#ac8373']:['#b3b0a9','#bab5ab','#aaa89e','#c8c3ba','#aaa89f','#a4a09d','#bf917c']
  c.fillStyle=warm?'#816e61':'#837f76';c.fillRect(0,0,384,384)
  for(let j=0;j<n;j++)for(let i=-1;i<n;i++){
   const k=Math.abs(Math.round(9321*Math.sin(((i+n)%n)*17.913+j*64.823)))
   c.fillStyle=palette[k%palette.length]
   c.fillRect((i+(j%2)*.5)*16,j*16,15.32,15.244)
  }
  const period=n*(warm?.214:.238)
  const uv=(x,z)=>{const [u,v]=from(x,z);return [u/period,-v/period]}
  for(const p of patches)reservePaving(p)
  cnueTiles.push({patches,c,h,uv,first:true})
 }
 // 주차25 4쪽과 56~67번. 공원 쪽 17석과 지름 1.8m의 나무틀 세 곳은 운동장 쪽과 별개다.
 {
  const g=gateFrame(-102.2373,-.7049,-.746106),a=g.at
  const pg=gateFrame(-65.8048,-77.4328,-1.91381847),b=pg.at
  const plaza=[a(-53.18,-2.754),a(-53.07,-6.34),a(-45.31,-6.34),a(-45.31,-11.82),a(-28.06,-11.92),
   a(-19.64,-24.61),b(53.651,14.793),b(57.371,14.364),a(-17.05,-22.02),a(-26.38,-8.02),
   a(-11.32,-8.17),a(-10.171,-7.551),a(-9.578,-6.747),a(-9.34,-5.63),a(-9.64,-4.258),a(-10.313,-3.294),a(-11.42,-2.769)]
  parkBlocks([plaza],local(g.x,g.z,g.r),.133,true)
  const kerb=(path,y=.234)=>{
   along(path,.998,(pt,r,len,i)=>{
    const [x,b,z]=pt(.5)
    part(x,b+.082,z,len-.007,y-.082,.151,i%4?0xbcb8aa:0xc4bfb3,r,plain)
   })
  }
  kerb(plaza.slice(0,6));kerb(plaza.slice(8))
  kerb([a(-53.157,-2.87),a(-35.472,-2.882),a(-34.125,-2.879)])
  kerb([a(-30.184,-2.897),a(-12.823,-2.931),a(-11.42,-2.899)])
  // 나무마다 단위석 38개로 끊고 안쪽 원형의 거친 흙은 한 장으로 둔다.
  for(const id of ['교목117','교목62','교목64']){
   const [x,z]=D.precision.fixtures.find(q=>q.id===id).at
   const t=gateFrame(x,z,g.r)
   part(x,t.y0+.203,z,1.654,.035,1.654,0x76624f,g.r,pole)
   for(let j=0;j<38;j++){
    const r=2*Math.PI*j/38,[u,v]=t.at(.9*Math.sin(r),.9*Math.cos(r))
    part(u,level(u,v)+.098,v,.145,.151,.151,j%3?0xaba89d:0xbdb9aa,g.r+r,plain)
   }
  }
  const seats=[[-50.44,-4.47],[-47.04,-4.47],[-43.59,-4.47],[-40.14,-4.47],[-36.69,-4.47],[-43.74,-8.32],[-42.06,-10.2],[-38.66,-10.2],[-35.16,-10.2],[-31.76,-10.2],[-24.56,-7.1],[-21.11,-7.1],[-25.32,-4.62],[-22.63,-4.62],[-19.94,-4.62],[-17.25,-4.62],[-14.61,-4.62]]
  for(const [j,[u,v]] of seats.entries()){
   // N1의 앞 세 개는 둥근 팔걸이·받침과 나무 등판이 있다. 나머지는 설계 평의자 기준이다.
   const t=gateFrame(...a(u,v),g.r+(j===5?-Math.PI/2:0)),back=j>=14
   const frame=0x48463f
   for(const s of [-1,1]){
    const q=s*.745
    for(const d of [-1,1])t.bar([q,d*.207,.197],[q,d*.169,.594],.062,frame)
    t.put(q,0,.541,.071,.069,.544,frame,plain)
    t.put(q,0,.193,.083,.041,.499,frame,plain)
    if(!back)continue
    t.bar([q,-.153,.562],[q,-.31,1.063],.051,frame)
    const curve=[[-.204,.757],[-.158,.862],[.101,.862],[.201,.831],[.247,.754],[.236,.661],[.177,.593]]
    for(let i=1;i<curve.length;i++)t.bar([q,...curve[i-1]],[q,...curve[i]],.043,frame)
   }
   for(let i=-2;i<=2;i++)t.put(0,i*.1,.604,1.961,.06,.089,i%2?0xa06847:0x93563b,plain)
   if(back)for(let i=0;i<4;i++)t.put(0,-.186-i*.027,.705+i*.098,1.962,.09,.051,i%2?0x975b40:0xa5694b,plain)
   standFoot(t,0,0,1.95,.526,back?1.083:.669)
  }
  // 대각 접근부 끝의 짧은 원주와 그 옆 타원 표찰.
  const post=gateFrame(...b(55.19,17.066),pg.r)
  post.put(0,0,.082,.221,.532,.221,0x9b9c99,pole)
  post.put(0,0,.514,.224,.045,.224,0x8b857a,pole)
  post.put(0,0,.612,.204,.032,.204,0xbdbdb4,pole)
  standFoot(post,0,0,.221,.221,.644)
  const sign=gateFrame(-108.25,-31.2,.317)
  sign.put(0,0,.024,.051,.816,.051,0x68675b,pole)
  sign.put(0,0,.704,.292,.219,.039,0xbebab0,ball)
  sign.put(0,.021,.737,.266,.175,.027,0xe4e1cf,ball)
  for(let j=0;j<3;j++)sign.put(0,.051,.777+j*.043,.302-j*.027,.012,.016,0x858778,plain)
  // 장날 뒤 갈색 원주형 외등은 다각 유리등과 별도로 서 있다.
  const lamp=gateFrame(-97.65,-41.43,pg.r)
  for(const [y,d,h,c] of [[.141,.291,.173,0x714931],[.296,.139,2.959,0x704731],[3.217,.221,.071,0x623c2b],[3.282,.347,.102,0xe4dfc9],[3.373,.673,.054,0x6e4633],[3.418,.342,.042,0x754e38]])lamp.put(0,0,y,d,h,d,c,pole)
  standFoot(lamp,0,0,.261,.261,3.461)
 }

 // 조각공원. 나무 뒤는 추정. T06·D10·15~19·F6·10~20의 형태를 보존한다.
 {
  const edge=[[-144.4,-86.4],[-169,-62.1]]
  ribbon(edge,1.61,.085,0x967e5c,model,false)
  greenEdge([[-145,-84],[-162,-67]],.51)
  for(const [x,z,h]of [[-150,-77,7.1],[-157,-70.5,8.8],[-141,-84,5.5],[-109,-91,7.3]])pine(x,z,h,x)
  // 두 흙길이 교차하는 곳과 가로등 자리에서는 관목열을 끊는다.
  // D10·15~19와 F6·10~20. 받침의 수평 기준만 맞추고, 청동상의 닿는 면과 각 형상은 보이는 윤곽에서 추정했다.
  const bronze=0x554f41,shade=0x42443a
  const ellipsoid=new T.SphereGeometry(1,16,10),cone=new T.CylinderGeometry(.51,.105,1,10)
  function work(x,z,r){
   const g=gateFrame(x,z,r),pt=([u,y,v=0])=>{const [X,Z]=g.at(u,v);return [X,g.y0+y,Z]}
   const tube=(a,b,w,c=bronze,geo)=>cnueTube(pt(a),pt(b),w,c,geo)
   const stem=(a,b,w,c=bronze)=>tube(a,b,w,c,cone)
   const dot=([u,y,v=0],w,h,d,c=bronze,angle=0)=>{
    const [X,Z]=g.at(u,v)
    part(X,g.y0+y-h*.5,Z,w,h,d,c,r+angle,ellipsoid)
   }
   const path=(p,w,c=bronze)=>cnueCurve(p.map(pt),w/2,c,Math.max(9,p.length*3),9)
   const plaque=(u,v,label)=>{
    const a=gateFrame(...g.at(u,v),g.r)
    a.put(0,0,.026,.399,.102,.414,0xb4afa7,pole)
    a.put(0,0,.124,.351,.024,.36,0xdbd7c5,pole)
    if(label){
     const text=surface(212,212)
     text.clearRect(0,0,212,212);text.fillStyle='#514c42';text.font='bold 43px sans-serif';text.textAlign='center'
     text.fillText(label,105,118,176)
     const m=new T.Mesh(new T.PlaneGeometry(.314,.314),new T.MeshStandardMaterial({map:texture(text),alphaTest:.42}))
     const [x,z]=a.at(0,0);m.position.set(x,a.y0+.151,z);m.rotation.set(-Math.PI*.5,g.r,0,'YXZ');model.add(m)
    }
   }
   clearBeds((x1,z1)=>Math.hypot(x1-x,z1-z)<1.54)
   return {...g,pt,tube,stem,dot,path,plaque}
  }
  // 9 K3·N3, H147N 및 9 항공. 길과 길이 만나는 지점에서는 양쪽 전정선을 따로 끊는다.
  // 9 K3·N3·W32N과 @−159,−80 및 3 항공. 교차하는 두 길의 보도까지 포함해 자동 꽃줄을 끊는다.
  // 16번 양쪽의 손질한 낮은 울타리는 이 접속부를 비운 뒤 배치한다.
  const inLink=(x,z,n,margin)=>{
   const [width,line,opt]=D.roads[n]
   for(let i=1;i<line.length;i++){
    const [a,b]=line[i-1],dx=line[i][0]-a,dz=line[i][1]-b
    const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
    const side=dx*(z-b)>dz*(x-a)?opt.right:opt.left
    const strip=opt.widths?opt.widths[i-1]*(1-t)+opt.widths[i]*t:width
    if(Math.hypot(x-a-t*dx,z-b-t*dz)<strip*.5+(side||0)+margin)return true
   }
   return false
  }
  const museumAxis=local(-109.6,-111.6,-.292842)
  clearBeds((x,z,h,w=1)=>{
   if(x< -147||x> -66||z< -109||z> -82)return false
   if(x< -138&&z> -101&&z< -88)return inLink(x,z,49,w*.61)||inLink(x,z,6,w*.61)||inLink(x,z,16,w*.61)
   if(x> -85&&z< -83&&z> -103)return inLink(x,z,88,w*.61)||inLink(x,z,5,w*.61)
   if(x< -120&&x> -130&&z< -102){
    const [u,v]=museumAxis(x,z)
    return (u> -15.677&&u< -13.826&&v>11.536&&v<12.914)||inLink(x,z,49,w*.61)
   }
   return false
  })
  const east=gateFrame(-138.1365,-91.0519,-.299).at
  const slant=gateFrame(-120.412,-100.139,-1.001).at
  const border=gateFrame(-65.8048,-77.4328,-1.91381847).at
  const hedge=(points,top=.637)=>{
   along(points,1.072,(pt,r,len,i)=>{
    const [x,y,z]=pt(.5)
    if(onLane(x,z,-1,.447))return
    const h=top+.018*Math.sin(13.13*i+x)
    part(x,y-.019,z,len+.018,h-.067,.697,i%3?0x536f35:0x597338,r,plain)
    bushes.push([x,z,h,1.197+.04*Math.cos(i),i%3?0x90ae61:0x9cb867])
   })
  }
  for(const sign of [-1,1]){
   const line=u=>east(u,-1.061+.0048*u+sign*1.721)
   const row=u=>slant(u,-2.121+.0495*u+sign*1.624)
   const gap=sign>0?2.091:-2.091
   for(const [s,t] of [[-2.504,27.89+gap],[34.714+gap,53.765]])hedge([line(s),line(t)],.647)
   for(const [s,t] of [[1.022,17.859-gap],[24.813-gap,51.289]])hedge([row(s),row(t)],.629)
  }
  for(const [s,t] of [[-4.818,6.516],[9.941,27.516],[30.982,53.01]])hedge([border(s,18.789-.005*s),border(t,18.753-.005*t)],s<0?.516:.629)
  for(const p of [[east(6.035,-15.368),east(11.938,-16.941)],[east(15.942,-16.642),east(40.429,-16.435),east(47.403,-15.501)]])hedge(p,.607)
  for(let i=0;i<7;i++)bushes.push([...border(46.092+i*1.135,19.582+.204*Math.cos(i)),.894+.113*Math.sin(i),1.384,0x93ac61])
  // 9 K3·N6. 앉아 마주 보는 돌 두 형상의 아랫부분을 비워 둔다.
  {
   const pair=work(-86.06,-83.14,-.871),limestone=0xbcbab0
   for(const sign of [-1,1]){
    pair.dot([.337*sign,1.443,.036*sign],.239,.282,.216,0xc9c8bb)
    pair.path([[.581*sign,.053,0],[.652*sign,.491,.036],[.538*sign,.927],[.373*sign,1.193,.046]],.359,limestone)
    pair.path([[.107*sign,.067,.043],[.161*sign,.512,.042],[.336*sign,.658,.034],[.592*sign,.691]],.241,limestone)
    pair.path([[.523*sign,1.127],[.271*sign,.928,.08],[.058*sign,1.017,.132]],.186,0xc6c5bb)
    pair.dot([.441*sign,.885,.013],.276,.284,.249,limestone)
   }
   standFoot(pair,0,0,1.492,.502,1.706)
  }
  // 9 K3의 절단면이 비스듬한 세 원통. 시선상 중심은 36번 위여서 같은 잔디 쪽으로 약 3m 물렸다.
  {
   const g=work(-102.918,-67.714,-.627)
   g.put(0,0,.014,1.171,.238,.876,0x989890)
   g.put(0,0,.251,1.049,.049,.783,0xb1afa4,plain)
   const metal=new T.MeshStandardMaterial({color:0xd2d2c8,roughness:.286,metalness:.59})
   for(const [u,v,h,k,l] of [[-.328,.123,2.045,.431,.255],[-.021,-.149,2.487,-.165,.619],[.321,.119,1.793,-.428,-.182]]){
    const [x,z]=g.at(u,v),geo=new T.CylinderGeometry(.143,.143,h,14)
    const pos=geo.attributes.position
    for(let j=0;j<pos.count;j++)if(pos.getY(j)>0)pos.setY(j,h*.5+k*pos.getX(j)+l*pos.getZ(j))
    geo.computeVertexNormals()
    const m=new T.Mesh(geo,metal)
    m.position.set(x,g.y0+.296+h*.5,z);m.castShadow=m.receiveShadow=true;model.add(m)
   }
   standFoot(g,0,0,1.17,.869,2.832)
  }
  // 왼쪽 잔디띠에 놓인 서로 등을 진 금속상과 기단, 길 양쪽의 낮은 생울타리
  const pedestals=[[-131.46,-97.67,-.37],[-122.07,-94.58,-.638],[-116.901,-89.441,-.529]]
  for(const [i,[x,z,r]]of pedestals.entries()){
   const g=work(x,z,r)
   g.put(0,0,0,1.132,.29,1.021,0x908b81)
   g.put(0,0,.282,.857,.636,.768,0xa9a89d)
   if(i===1){
    g.dot([0,1.345],.323,.524,.248,0x9f9e92)
    g.dot([.11,1.788],.209,.335,.22,0x989688)
   }else{
    for(const s of [-1,1]){
     g.stem([s*.159,.92],[s*.132,1.455],.162,shade)
     g.tube([s*.132,1.455],[s*.068,1.858],.126,shade)
    }
    g.dot([.03,1.795],.245,.334,.165,shade)
    g.dot([.068,2.239,.059],.117,.161,.126,bronze)
    g.path([[-.191,1.954],[-.328,1.579,.094],[-.076,1.493,.165],[.322,1.62,.082],[.192,1.938]],.086,shade)
   }
  }
  // T06 오른쪽 두 단의 서로 감긴 고리
  {
   const g=work(-134.39,-83.294,-.677)
   for(const k of [0,.965]){
    const u=k?-.081:0
    g.path([[u-1.065,.021+k],[u-1.631,.613+k],[u-1.423,.984+k],[u-.961,.852+k],[u-.76,.498+k],[u+.949,.498+k],[u+1.568,.697+k],[u+1.431,1.207+k],[u+1.009,1.058+k],[u+.893,.689+k],[u+1.061,.015+k]],.401,0x373b3a)
   }
  }
  // 길게 늘어진 목과 납작한 등판
  {
   const g=work(-108.8,-20.59,-.325)
   standFoot(g,-.128,0,3.213,.588,1.603)
   g.dot([.312,1.323],1.138,.349,.383,shade)
   g.dot([.672,1.377],.839,.348,.382,0x4a473e)
   g.dot([-.478,1.346],.465,.398,.381,bronze)
   g.path([[.039,1.422],[-.689,1.459],[-1.283,1.471],[-1.783,1.391]],.259,bronze)
   g.path([[-1.712,1.405],[-1.759,1.159],[-1.635,.868],[-1.503,.58]],.218,shade)
   g.dot([-1.509,.576],.122,.141,.146,shade)
   for(const s of [-1,1]){
    g.stem([-1.825,1.563,s*.259],[-1.749,1.397,s*.119],.121)
    g.dot([-1.807,1.306,s*.107],.031,.036,.025,0x342f28)
    for(const u of [-.554,1.287]){
     const a=u+s*.082
     const low=level(...g.at(a,s*.244))-g.y0-.013
     g.stem([a,low,s*.244],[u,.921,s*.211],.081,shade)
     g.stem([a,.768,s*.239],[u,1.39,s*.211],.248)
    }
   }
   g.plaque(1.4,.624)
  }
  // 모자와 지게가 보이는 인물, 그 뒤의 동물 네 마리
  {
   const g=work(-103.3,-40.8,-1.23)
   standFoot(g,-1.376,0,4.1,.764,1.763)
   for(const s of [-1,1]){
    const a=.201*s
    g.dot([a,.08,s*.076],.16,.087,.099)
    g.tube([a+.035,.137,s*.076],[.021*s,.548,s*.098],.157)
    g.stem([.015*s,.387,s*.099],[.089*s,.869,s*.083],.231)
    g.path([[.175,1.295,s*.202],[-.09,1.074,s*.24],[-.179,.892,s*.174]],.101)
    g.tube([-.292,.695,s*.263],[.09,1.432,s*.214],.043,shade)
   }
   g.stem([-.026,.712],[.144,1.23],.476)
   g.dot([.109,1.269],.236,.261,.241)
   g.dot([.267,1.534],.144,.184,.139,0x686051)
   g.dot([.38,1.516],.078,.072,.094)
   g.dot([.22,1.672],.324,.046,.317)
   g.dot([.192,1.743],.173,.106,.176)
   g.tube([.782,.024,.342],[.32,1.185,.229],.025,shade)
   g.tube([-.281,.999,.14],[-.764,.376,.083],.012)
   for(const [u,v,f]of [[-.969,.113,1],[-1.846,-.316,.744],[-2.503,.099,.682],[-3.243,-.252,.586]]){
    const a=(x,y,z=0)=>[u+x*f,y*f,v+z*f]
    g.dot(a(0,.392),.304*f,.161*f,.128*f,shade)
    for(const h of [-1,1])for(const d of [-1,1]){
     const low=a(.193*h+.027*d,0,.085*d)
     low[1]=level(...g.at(low[0],low[2]))-g.y0-.006
     g.stem(low,a(.174*h,.354,.082*d),.061*f)
    }
    g.tube(a(.153,.413),a(.274,.671),.109*f)
    g.dot(a(.331,.651),.103*f,.083*f,.078*f)
    for(const h of [-1,1])g.stem(a(.159,.785,.059*h),a(.282,.693,.035*h),.038*f)
    g.tube(a(-.263,.427),a(-.328,.518),.042*f)
   }
   g.plaque(.513,.931,'장 날')
  }
  // 양팔을 높이 든 상과 기울어진 돌
  {
   const g=work(-141.412,-76.233,-.71)
   g.put(0,0,0,1.154,.758,1.212,0xc3bca9)
   g.put(0,0,.758,1.021,.189,1.059,0x736f63)
   g.put(-.114,0,.947,.594,.237,.85,0x9a9382)
   g.dot([.066,1.503],.219,.341,.186,shade)
   g.stem([-.22,1.128],[.071,1.558],.309,shade)
   g.tube([.071,1.507],[.303,1.891],.227,shade)
   g.dot([.316,1.944],.193,.239,.214,shade)
   g.dot([.36,2.239],.11,.149,.113,bronze)
   for(const s of [-1,1]){
    g.path([[.312,2.05,s*.128],[.36+s*.11,2.315,s*.127],[.38+s*.083,2.588,s*.041],[.456+s*.092,2.793,0]],.081,shade)
    g.dot([.455+s*.097,2.818],.041,.086,.047,shade)
   }
   g.plaque(.826,.258)
  }
  // 잔디에 놓인 긴 손, 살짝 올라간 네 손끝과 주사위
  {
   const g=work(-122.011,-56.367,-.196),alloy=0x696a61
   g.put(0,0,.021,3.328,.22,1.287,0xc5c5b7)
   g.tube([-1.371,.552,0],[-.534,.499],.532,alloy)
   g.dot([-.169,.498],.636,.209,.451,alloy)
   for(let j=0;j<4;j++){
    const v=(j-1.5)*.211,to=[1.198,1.34,1.28,1.131][j]
    g.path([[.124,.491,v],[.697,.557,v*1.154],[to-.198,.747,v*1.572],[to,.806,v*1.655]],.172,alloy)
    g.dot([to,.806,v*1.655],.082,.084,.084,alloy)
   }
   g.path([[-.428,.499,.231],[-.239,.648,.511],[.071,.786,.572]],.206,alloy)
   g.dot([.075,.782,.572],.096,.098,.096,alloy)
   const q=new T.Quaternion().setFromEuler(new T.Euler(-.122,g.r+.316,-.449,'YXZ'))
   const o=new T.Vector3(...g.pt([.291,.959,.013]))
   const obj=new T.Mesh(new T.BoxGeometry(.535,.535,.535),new T.MeshStandardMaterial({color:0x4b4a41}))
   obj.position.copy(o);obj.quaternion.copy(q);obj.castShadow=true;model.add(obj)
   for(const [a,b,c] of [[.14,.14,.268],[-.14,-.14,.268],[0,0,.268],[.268,-.14,.14],[.268,.14,-.14],[0,.268,0]]){
    const h=new T.Vector3(a,b,c).applyQuaternion(q).add(o)
    part(h.x,h.y-.019,h.z,.041,.041,.041,0x282523,0,ball)
   }
  }
  // 수목 아래 평석에 앉아 고개 숙인 인물
  {
   const g=work(-142.346,-62.033,.75)
   g.put(0,0,0,1.323,.649,.696,0xb9b5aa)
   g.dot([0,.769],.226,.176,.179)
   g.tube([0,.713],[0,1.193,-.111],.319)
   g.dot([0,1.331,.052],.138,.182,.139)
   for(const s of [-1,1]){
    g.tube([s*.09,.769,.062],[s*.125,.68,.462],.162)
    g.tube([s*.123,.651,.463],[s*.137,.123,.405],.117)
    g.dot([s*.137,.108,.488],.064,.084,.139)
    g.tube([s*.167,1.181,-.057],[s*.312,.711,-.036],.081)
   }
  }
  // 야외 석재와 표찰, 소나무 아래의 목재 탁자
  {
   const g=work(-145.293,-54.013,-.627)
   // F16~20. 받침과 윗판을 별도 자연석으로 두고 지면에 받침이 박히게 한다.
   const saved=seed
   for(const u of [-.845,.728]){
    const [x,z]=g.at(u,0)
    stone(x,g.y0+.207,z,.817,.853,.712,0x9b907f,g.r+u*.31)
   }
   stone(g.x,g.y0+.694,g.z,3.526,.695,1.741,0x9e9382,g.r)
   seed=saved
   const h=gateFrame(...g.at(.168,1.928),g.r)
   h.put(0,0,0,.088,.817,.088,0x484843)
   h.put(0,0,.714,.664,.389,.064,0x898b87)
   h.put(0,.038,.755,.582,.306,.025,0xc2c5bf)
   for(let i=0;i<5;i++)h.put(0,.053,.811+i*.035,.513,.009,.012,0x838577)
  }
  for(const [x,z,r]of [[-147,-59,-.792],[-142.637,-54.67,-.796],[-138.47,-50.017,-.808],[-135.39,-45.721,-.819],[-132.701,-48.324,-.805],[-143.494,-57.943,-.807],[-111.906,-22.361,-.747],[-108.90278,-23.98223,-.747]]){
   const g=gateFrame(x,z,r)
   for(const s of [-1,1]){
    for(const h of [-1,1])g.bar([.761*s,.927*h,.015],[.761*s,-.24*h,.786],.104,0x503d2a)
    g.put(.761*s,0,.422,.112,.121,2.051,0x694933)
    for(const w of [.713,.866,1.012])g.put(0,w*s,.542,2.342,.073,.144,0x98634b,plain)
   }
   for(let i=-3;i<=3;i++)g.put(0,i*.146,.829,2.219,.081,.138,0x94593c,plain)
   if(x> -120)standFoot(g,0,0,2.326,2.089,.908)
  }

  const g=gateFrame(-100.637,-89.128,-.29)
  for(const u of [-1.4,1.4])g.put(u,0,0,.43,2.45,.34,0x607778)
  g.put(0,0,.05,2.8,.56,.34,0x697977)
  for(let i=0;i<10;i++){
   const u=-1.14+i*.254
   g.put(u,0,.59,.035,1.82,.215,0x748785)
   g.put(u,0,2.01+.17*Math.cos(i*.72),.258,.5-.17*Math.cos(i*.72),.32,0x758681)
  }
  for(let i=petals.length-1;i>=0;i--){
   const [x,z]=petals[i]
   if(x> -163&&x< -86&&z> -103&&z< -68)petals.splice(i,1)
  }
  // 16번 길 바깥의 잔디까지 빠지던 예전 가림 범위를 관목 안쪽의 실제 폭으로 줄인다.
  land.paved.push((x,z)=>x> -144&&x< -85&&z< -72&&z> -96&&Math.abs(z+92.075-(x+137.821)*.313)<1.219)
  // 화단 가장자리는 판석이 아닌 연석으로만 경계가 이어진다.
  clearBeds((x,z)=>x< -105&&x> -163&&z< -40&&z> -88&&Math.abs(z+67.85-(x+169)*.88)<7.6)
 }


 // 정문에서 학생지원센터 사이의 노면 문자, 게시대와 나무 둘레 의자
 stencil(...gate.at(1.52,-54),-.8134,2.65,3.7,c=>{
  c.scale(.0062,.032);c.font='bold 100px Arial';c.textAlign='center';c.textBaseline='middle'
  c.fillText('20KM',0,0,402)
 })
 function bulletin(x,z,r){
  const g=gateFrame(x,z,r)
  for(const u of [-3.6,0,3.6])g.put(u,0,0,.11,1.978,.14,0x818481)
  g.put(0,0,.58,7.29,1.36,.13,0x288064,plain)
  g.put(0,0,1.94,7.61,.14,.57,0x717675)
  for(const u of [-3.2,-2.68,-2.16,-1.55,.61,1.17,2.6]){
   for(const v of [-.074,.074])g.put(u,v,1.08,.43,.62,.013,u<0?0xe7dfd2:0xcaded6)
  }
 }
 bulletin(-34.687,105.101,-2.389)
 // H192K 및 @-124,138·@-19,126 항공. 밝은 모서리를 따라 네 칸의 긴 게시대가 나무 세 그루 뒤에 선다.
 {
  const at=(u,d)=>gate.at(u,-d),r=gate.r-Math.PI/2
  const path=[[8.334,69.761],[9.211,69.761],[12.037,71.527],[12.256,75.181],[12.226,91.351],[12.077,96.787],[8.334,97.038]].map(world)
  parkBlocks([path],toGate,.137,false)
  const g=gateFrame(...at(12.046,83.075),r),silver=0xb9beb7,dark=0x61686a
  const posts=[-7.417,-3.514,.33,3.97,7.417]
  for(const u of posts){
   g.put(u,0,.036,.144,2.129,.161,0x757c7a,plain)
   g.put(u,0,.16,.197,.227,.216,0x626766,plain)
   g.put(u,.087,.816,.053,1.236,.017,silver,plain)
  }
  for(let i=1;i<posts.length;i++){
   const u=(posts[i-1]+posts[i])*.5,w=posts[i]-posts[i-1]-.139
   g.put(u,0,.826,w,1.224,.104,0x31816b,plain)
   g.put(u,.062,.887,w-.108,1.099,.021,i%2?0x378771:0x367e69,plain)
   g.put(u,0,.751,w+.023,.113,.219,silver,plain)
   g.put(u,0,2.004,w+.023,.086,.17,silver,plain)
  }
  g.put(0,0,2.086,15.104,.133,.592,dark,plain)
  g.put(0,.294,2.1,15.103,.042,.037,0xd1d0c6,plain)
  for(const u of [-1.517,-1.172]){
   g.put(u,.083,1.192,.318,.502,.014,u< -1.3?0xd99094:0xe1e1db,plain)
   g.put(u,.092,1.547,.269,.072,.009,u< -1.3?0xac4759:0xb4bbaa,plain)
  }
  standFoot(g,0,0,14.98,.197,2.219)
  // 차도 쪽의 가는 은색 등. 휘어진 외팔과 기둥 중간의 마주보는 얇은 판만 판독된다.
  const lamp=gateFrame(...at(6.541,96.116),gate.r)
  lamp.put(0,0,.084,.166,.346,.166,0xb3b8b6,pole)
  lamp.put(0,0,.358,.104,3.811,.104,silver,pole)
  for(const v of [-.103,.103])lamp.put(0,v,2.421,.092,.295,.079,dark)
  const bend=[[0,0,4.117],[.034,0,4.421],[.166,0,4.714],[.442,0,4.962],[.822,0,5.123]]
  for(let j=1;j<bend.length;j++)lamp.bar(bend[j-1],bend[j],.066,silver)
  lamp.put(1.006,0,5.072,.663,.142,.345,0x858b88,ball)
  lamp.put(1.024,0,5.044,.567,.085,.282,0xe7e5d7,ball)
  standFoot(lamp,0,0,.184,.184,2.88)
  // 끝 기둥 뒤 짧은 흰 돌 좌석과 화단 바깥의 나무 의자. 길과 맞닿은 높이만큼 받침을 묻는다.
  const stone=gateFrame(...at(12.648,77.617),r)
  for(const u of [-.853,.853])stone.put(u,0,.01,.231,.444,.514,0xbebbb1,plain)
  stone.put(0,0,.424,2.293,.149,.584,0xd1cfc6,plain)
  standFoot(stone,0,0,2.293,.584,.573)
  const seat=gateFrame(...at(10.718,72.923),r)
  for(const u of [-.693,.693]){
   seat.put(u,0,.09,.078,.532,.478,dark,plain)
   seat.put(u,-.218,.533,.069,.533,.068,dark,plain)
  }
  for(let j=0;j<4;j++)seat.put(0,.191-j*.124,.594,1.918,.069,.112,0x92745a,plain)
  for(let j=0;j<2;j++)seat.put(0,-.173,.808+j*.141,1.882,.117,.053,0x8b6950,plain)
  standFoot(seat,0,0,1.92,.512,1.067)
  greenEdge([at(14.273,82.171),at(13.034,87.235),at(12.946,91.429),at(17.975,91.827)],.78)
  greenEdge([at(11.518,66.877),at(12.866,71.583),at(13.405,75.441),at(14.267,77.501)],.76)
 }
 rack(-42,125,-.57,8)
 for(const v of [12.46,14.7,16.8])union.put(3.54,v,.11,.4,.54,.36,0xb2b2ab)
 for(const [x,z] of [[-42.4938, 111.4751], [-42.8, 121.6]]){
  treesAt([[x,z]])
  const g=gateFrame(x,z,0)
  for(let i=0;i<24;i++){
   const r=i*Math.PI/12,u=.85*Math.sin(r),v=.85*Math.cos(r)
   g.put(u,v,.54,.217,.089,.42,0x96633f,plain,r)
   if(i%4===0)g.put(u,v,.07,.085,.48,.32,0x515657,plain,r)
  }
 }


 // 공지로 맞은편. 캠퍼스 바깥의 건물은 보행 배경으로만 보인다.
 const backdrop=[]
 function streetBlock(x,z,r,w,floors,color,band,multi=false){
  const g=gateFrame(x,z,r)
  const box=(u,v,y,a,b,d,c)=>{
   const [X,Z]=g.at(u,v)
   backdrop.push([X,g.y0+y+b*.5,Z,r,a,b,d,c])
  }
  box(0,5,-4,w,4+floors*3.67,10,color)
  box(0,5,floors*3.67,w+.32,.29,10.3,0x87837a)
  const count=Math.floor(w/2.3),span=w/count
  for(let j=0;j<floors;j++){
   const y=j*3.67
   for(let i=0;i<count;i++){
    const u=-w/2+(i+.5)*span
    box(u,-.12,y+(j?.88:.22),span*.81,j?1.84:2.4,.25,0x516270)
    box(u,-.26,y+(j?.88:.22),.073,j?1.84:2.4,.09,0xa4abaa)
    if(multi)box(u,-.15,y+2.8,span,.81,.35,[0xe2b255,0xd68761,0x819d91,0x97abbe][(i+j)%4])
   }
   if(!multi)box(0,-.32,y+2.75,w,.86,.68,j?color:band)
  }
 }
 {
  const g=gateFrame(-269.3,-3.6,-.927)
  for(const [u,w,f,col,trim] of [[-4,27,2,0x9a816f,0x415662],[20,15,3,0xd3c7b0,0x853e3b],[59,24,2,0xb8ae9e,0x54718e],[94,30,1,0xa2a5a2,0x7f614f],[134,17,3,0x956857,0x4a525a],[157,25,2,0xc8b9a6,0x496888],[180,18,1,0xb39580,0xd1a143],[199,16,2,0x7a706b,0x375291],[225,14,3,0x885b4a,0xd2d1cd],[250,21,2,0xa09b94,0x585854]]){
   streetBlock(...g.at(u,13.5+Math.sin(u)*1.7),g.r,w,f,col,trim)
  }
  // E2-1 양사, H179K·2 K3/K4·2 N4와 @-124,138 K3/N3. 후문의 두 마름모와
  // 신호가 있는 서쪽 횡단은 별개다. 공지로축 좌표로 세 곳의 횡단 길이와 신호 위치를 맞춘다.
  const zebraSites=[[-34.755,-.438,6.595,13.059], [181.312,-.577,6.557,13.069], [254.598,.189,6.637,13.095]]
  const zebraMap=surface(384,384)
  zebraMap.fillStyle='#595b5e';zebraMap.fillRect(0,0,384,384)
  zebraMap.fillStyle='#f2efe7'
  for(let i=0;i<14;i++){
   const y=(i+.5)*384/14-6.493
   zebraMap.fillRect(5,y,178.1,13.06)
   zebraMap.fillRect(200.5,y,178.6,13.06)
  }
  const bars=paintedMap(zebraMap)
  for(const [u,v,h,w] of zebraSites){
   const [x,z]=g.at(u,v),uv=local(x,z,g.r)
   const p=[[u-h/2,v-w/2],[u+h/2,v-w/2],[u+h/2,v+w/2],[u-h/2,v+w/2]].map(a=>g.at(...a))
   cnueCrossings.push({p,car:true,map:bars,base:.098,uv:(a,b)=>{const [s,t]=uv(a,b);return [.5+s/h,.5-t/w]}})
   ramps.push({x,z,uv:local(x,z,g.r+Math.PI*.5),w,h,skew:0})
  }
  // 외부 동쪽 횡단에서는 건너편 두 차로의 바탕만 붉다. 가려진 노면 문구는 판독하지 않았다.
  const redRoad=[[246.437,.481],[275.156,.702],[275.108,6.621],[246.402,6.424]].map(a=>g.at(...a))
  cnueCrossings.push({p:redRoad,car:true,color:0x9d594f,base:.093})
  for(const v of [-1,1])for(let u=-46.987;u<280;u+=7.4){
   const s=u+1.84
   if(s>205&&s<239||Math.abs(s)<7||zebraSites.some(([h])=>Math.abs(h-s)<5.272))continue
   const mid=s< -22?-.463:s<157?.172:s<211?-.51:.184
   paint([g.at(u,3.21*v+mid),g.at(u+3.68,3.21*v+mid)],.132)
  }
  for(const [u,a,b] of [[-41.226,.072,5.76],[-28.514,-6.34,-.702],[174.991,-.271,5.632],[188.142,-6.736,-.939],[205.387,.121,5.94],[236.353,-6.243,-.236],[248.257,.524,6.286],[260.944,-6.024,-.192]]){
   paint([g.at(u,a),g.at(u,b)],.339)
  }
  for(const v of [-1.544,-4.603]){
   const ring=[[12.224,v],[14.403,v-.548],[16.537,v],[14.403,v+.548],[12.224,v]]
   paint(ring.map(a=>g.at(...a)),.134)
  }
  paint([g.at(246.607,6.476),g.at(260.043,6.603),g.at(275.279,6.799)],.137,0xe3b841)
  // @-124,138 K3의 검은 보차 분리난간. 양쪽 횡단 대기 지점과 차량 진입부는 열어둔다.
  for(const [u,end,v] of [[260.971,269.479,-6.927],[270.781,282.513,-6.841],[260.167,273.036,7.184],[276.474,282.143,7.224]]){
   const n=Math.round((end-u)/2.1),w=(end-u)/n
   const shade=0x3f4140
   for(let k=0;k<=n;k++){
    const x=u+w*k,[X,Z]=g.at(x,v),y=level(X,Z)
    part(X,y+.177,Z,.083,1.108,.075,shade,g.r,plain)
    part(X,y+1.273,Z,.106,.068,.098,0x484846,g.r,plain)
    if(k===n)continue
    const [A,B]=g.at(x+w,v),Y=level(A,B)
    for(const h of [.372,1.13,1.218])plainBeam([X,y+h,Z],[A,Y+h,B],.043,shade,.042)
    for(let j=1;j<=11;j++)part(lerp(X,A,j/12),lerp(y,Y,j/12)+.37,lerp(Z,B,j/12),.024,.764,.027,shade,g.r,plain)
    if(k%4===1)part((X+A)/2,(y+Y)/2+.647,(Z+B)/2,.602,.239,.062,0xd49a3b,g.r,plain)
   }
   const rim=[[u,v-.05],[u,v+.05],[end,v+.05],[end,v-.05]].map(a=>g.at(...a))
   const levels=rim.map(pt=>level(...pt))
   stacked.wall(rim,Math.min(...levels)+.121,Math.max(...levels)+1.321)
  }
  // H179K 양 신호 지주, E2-1 양사 횡단과 접근부의 짧은 보행신호. 동쪽 보조 신호의 편위는 추정.
  for(const [u,v] of [[-38.664,-7.466],[-30.705,6.631],[177.285,-7.815],[185.168,6.678],[250.44,-7.014],[258.879,7.118]]){
   const b=gateFrame(...g.at(u,v),g.r+(v>0?Math.PI:0)),metal=0x858a8e
   b.put(0,0,.019,.274,.621,.274,0x676b6b,pole)
   b.put(0,0,.539,.197,6.411,.197,metal,pole)
   b.put(0,3.18,6.14,.133,.143,6.5,0x767e82,plain)
   b.bar([0,0,6.9],[0,4.9,6.23],.046,0x7b8081)
   b.put(0,4.684,5.46,.337,.653,1.798,0x272c2e,plain)
   b.put(0,1.912,5.871,.259,.327,1.381,0x373d3e,plain)
   for(const t of [4.053,5.293])b.put(0,t,6.087,.065,.204,.073,0x272c2e,plain)
   for(let i=0;i<3;i++){
    b.put(.171,4.121+.56*i,5.637,.064,.17,.17,i===0?0xc33c32:0x434945,ball)
    b.put(.244,4.121+.56*i,5.96,.236,.034,.421,0x363837,plain)
   }
   b.put(0,.174,2.597,.341,.822,.228,0x353b3b,plain)
   for(const y of [2.802,3.176])b.put(0,.297,y-.106,.106,.106,.027,y<3?0x456760:0xa53d35,ball)
   standFoot(b,0,0,.243,.244,6.94)
  }
  // 공지로 교내 쪽. E1-3 양사와 E64~71에서 보인 차도 안쪽의 정차 공간, 유리 대기실과 별도 택시 표지.
  const bayPoly=[[117.82,-5.984],[127.7,-9.504],[151.215,-9.429],[159.653,-6.376],[160.011,-4.926],[117.14,-5.072]].map(q=>g.at(...q))
  const bayOpen=(x,z)=>x< -164&&z>80&&z<134&&inside(bayPoly,x,z)
  stopBay=bayOpen
  cnueEntries.push(bayPoly);reservePaving(bayPoly)
  for(let u=120;u<156.85;u+=3.428)paint([g.at(u,-6.017),g.at(u+1.584,-6.012)],.132)
  paint([g.at(118.458,-5.946),g.at(127.66,-9.254),g.at(151.145,-9.184),g.at(158.932,-6.317)],.142,0xd7a643)
  // TG002~011K·E1-3~6N. 공지로 쪽 벽돌길은 후문에서 버스 승강장 뒤까지 이어진다.
  // 가로수·정류장 쪽 연석의 모양과 다른 색의 가로 띠는 항공과 대조했다. 부재 간격은 추정이다.
  const A=g.at,G=local(-269.3,-3.6,g.r),rear=gateFrame(-262.45,-10.95,-.752).at
  const poly=vs=>vs.map(a=>A(...a))
  const tiles=(patches,c,h,uv,first=false)=>{
   for(const p of patches)reservePaving(p)
   cnueTiles.push({patches,c,h,uv,first})
  }
  const paver=surface(1024,512),step=.236
  paver.scale(1024/(step*96),512/(step*48))
  paver.fillStyle='#745c52';paver.fillRect(0,0,step*96,step*48)
  const clay=['#ae7566','#ab6e60','#ae7161','#ac7569','#916053','#a0655a','#aa6d5e','#ad7767','#955f56','#a47667']
  function brick(c,i,j,colors){
   c.fillStyle=colors[Math.abs(Math.round(Math.sin(i*123.053-j*65.117)*11977))%colors.length]
   c.fillRect((i+(j%2)*.5)*step,j*step,.226,.224)
  }
  for(let j=0;j<48;j++)for(let i=-1;i<96;i++)brick(paver,i,j,clay)
  const tilePos=(x,z)=>{
   const [u,v]=G(x,z);return [u/(step*96),-v/(step*48)]
  }
  const center=surface(1536,768)
  center.scale(1536/(step*192),768/(step*96))
  center.fillStyle='#926759';center.fillRect(0,0,step*192,step*96)
  const red=['#bc8d78','#be8b77','#b57d69','#b78777','#c08e78','#b5856f','#b27d69']
  const strip=['#7c594c','#845a51','#895e51','#885952','#85614b']
  for(let j=0;j<96;j++)for(let i=-1;i<192;i++){
   const u=117+i*step,b=-27+j*step
   const along=b> -13.14&&b< -12.57||b> -18.831&&b< -18.38
   const cross=[128.94,137.899,145.041,153.251].some(x=>Math.abs(u-x)<.217)
   brick(center,i,j,b> -12.54?clay:along||cross?strip:red)
  }
  const plaza=poly([[117.829,-6.039],[159.99,-5.46],[162.437,-13.18],[161.313,-19.629],[158.271,-20.143],[152.725,-22.67],[148.417,-24.616],[144.115,-25.673],[140.722,-25.587],[136.781,-24.725],[131.351,-22.318],[127.915,-20.358],[129.262,-17.669],[128.711,-15.151],[126.982,-13.664],[124.982,-13.118],[121.497,-13.173]])
  tiles([plaza],center,.128,(x,z)=>{const [u,v]=G(x,z);return [(u-117)/(step*192),1-(v+27)/(step*96)]},true)
  const sidewalk=poly([[-46.981,-6.763],[121.154,-5.763],[131.31,-12.846],[29.527,-12.315],[10.157,-12.893],[6.891,-14.432],[3.322,-18.694],[-6.825,-18.961],[-9.517,-13.315],[-12.761,-12.182],[-28.243,-12.397],[-40.297,-12.62],[-46.94,-12.687]])
  const east=poly([[156.18,-5.949],[208.875,-6.728],[208.032,-13.153],[160.143,-12.988],[152.846,-15.987]])
  const lips=[-1,1].map(s=>[rear(s*2.842,-13.814),rear(s*7.046,-13.814),rear(s*7.046,4.78),rear(s*2.842,4.78)])
  tiles([sidewalk,east,...lips],paver,.143,tilePos,true)
  // 대기실 앞 보도가 좁아지는 구간의 회색 테두리와 양쪽으로 휘어지는 정차선
  for(let i=1;i<=3;i++){
   const [a,b]=bayPoly[i-1],[x,z]=bayPoly[i],run=Math.hypot(x-a,z-b),n=Math.ceil(run/.881)
   for(let k=0;k<n;k++){
    const u=lerp(a,x,(k+.5)/n),v=lerp(b,z,(k+.5)/n)
    part(u,level(u,v)+.071,v,run/n-.008,.138,.149,0xb8b6a9,-Math.atan2(z-b,x-a),plain)
   }
  }
  // 12.1 #2·3·22·24, 18.1 #11, 32.3 #39. 후문에서 굽어지는 두 줄의 디딤돌과 운동장을 바라본 의자.
  // 공지로 TG003~006K에서 보이는 열린 구간은 울타리 대신 세 단의 진입로다. 돌의 개수·발판 간격은 추정이다.
  const grove=(u,v,dr=0)=>gateFrame(...A(u,v),g.r+dr)
  const hedge=(points,h,gap=.68)=>greenEdge(poly(points),h,gap)
  const path=pts=>{
   const p=[],r=[]
   for(let i=0;i<pts.length;i++){
    const [u,v,w]=pts[i],[a,b]=pts[Math.max(0,i-1)],[x,z]=pts[Math.min(pts.length-1,i+1)]
    const k=w/(2*Math.hypot(x-a,z-b)),du=(b-z)*k,dv=(x-a)*k
    p.push(A(u+du,v+dv));r.push(A(u-du,v-dv))
   }
   return p.concat(r.reverse())
  }
  const earth=surface(256)
  earth.fillStyle='#998467';earth.fillRect(0,0,256,256)
  let noise=4288597
  const randPoint=()=>{noise=(Math.imul(noise,1664525)+1013904223)>>>0;return noise/16777216}
  for(let i=1;i<=4850;i++){
   earth.fillStyle=['#b5a47e','#89795e','#a08b72','#94815f','#afa186'][i%5]
   earth.fillRect(randPoint(),randPoint(),1+i%4,2+i%3)
  }
  const stream=[
   [4.167,-14.127,1.434],[8.833,-14.708,1.637],[12.817,-15.713,1.483],
   [17.753,-15.722,1.546],[21.59,-15.272,1.586],[25.88,-15.265,1.59],[30.334,-16.281,1.375],
   [34.589,-16.921,1.484],[38.991,-17.426,1.682],[42.431,-18.7,1.206],
   [46.481,-19.323,1.556],[50.452,-19.557,1.736],[54.356,-19.214,1.713],
   [57.316,-18.424,1.417],[59.665,-17.318,1.429]
  ]
  const rise=[[63.996,-14.172,2.19],[64.02,-17.247,2.063],[64.215,-19.235,1.916],[65.541,-22.675,1.611],[66.345,-24.564,1.476]]
  const trail=[[57.281,-18.447,1.275],[60.618,-19.379,1.414],[64.239,-19.482,1.655],[70.45,-19.642,1.46],[76.724,-19.551,1.561],[85,-19.988,1.723],[91.736,-20.239,1.804],[97.165,-20.506,1.817]]
  const [tx,tz]=D.precision.fixtures.find(r=>r.id==='교목21').at
  const ring=gateFrame(tx,tz,g.r)
  const landing=Array.from({length:22},(_,i)=>ring.at(2.344*Math.cos(i*Math.PI/11),2.122*Math.sin(i*Math.PI/11)))
  tiles([path(stream),path(rise),path(trail),landing],earth,0,(x,z)=>[x*.369,z*.369])
  // 진회색의 얇은 판석 4종. 모서리가 뾰족한 윗면과 좀 더 넓은 중간면을 한 몸으로 묶는다.
  const discs=Array.from({length:4},(_,j)=>{
   const geo=new T.CylinderGeometry(.467,.501,1,j+7,1)
   const p=geo.attributes.position
   for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getZ(i),s=1+.076*Math.sin(a*12+b*11+j*.84)+.041*Math.cos(b*13+1.98*j)
    p.setXYZ(i,a*s,p.getY(i),b*s)
   }
   geo.computeVertexNormals();return geo
  })
  let offset=.231,n=0
  for(let j=1;j<stream.length;j++){
   const [a,b]=stream[j-1],[u,v]=stream[j],dist=Math.hypot(u-a,v-b),dx=(u-a)/dist,dz=(v-b)/dist
   for(;offset<dist;offset+=.652+.024*Math.sin(n*.79),n++){
    const both=n%21!==12&&n%21!==13&&n%33!==5
    for(const sign of both?[-1,1]:[0]){
     const off=(.344+.033*Math.sin(n*.475))*sign,d=offset+sign*.044
     const [x,z]=A(a+dx*d-dz*off,b+dz*d+dx*off),seed=n*2+(sign>0?1:0)
     const w=.571+.039*Math.cos(seed*.826),h=.507+.066*Math.sin(seed*.935)
     part(x,level(x,z)-.033,z,w,.158,h,[0x867c6b,0x837e77,0x787773,0x948779,0x948984][seed%5],g.r+Math.sin(seed*.55),discs[seed%4])
    }
   }
   offset-=dist
  }
  function timber(u,v,w,back=true,dr=0){
   const b=grove(u,v,dr),h=back?.084:.214,base=h+.397,steel=0x333336
   for(const s of [-1,1]){
    const x=s*(w/2-.13)
    b.bar([x,-.247,h-.025],[x,-.163,base],.053,steel,.049)
    b.bar([x,.264,h-.025],[x,.154,base],.053,steel,.049)
    b.put(x,0,base-.056,.066,.056,.463,steel,plain)
    if(back)b.bar([x,.136,base-.054],[x,.285,base+.389],.049,steel,.044)
   }
   for(let i=0;i<4;i++)b.put(0,(i-1.5)*.111,base,w,.048,.102,i===1?0x875738:0x8f5231,plain)
   if(back){
    b.bar([0,.204,base+.219],[0,.252,base+.388],.042,0x764226,w-.144)
    for(const x of [-1,1])b.put(x*(w/2-.131),.253,base+.295,.021,.022,.042,0x99968b,plain)
   }
   standFoot(b,0,0,w,.484,base+(back?.389:.046))
  }
  timber(43.749,-17.479,1.842,true,.122)
  timber(49.135,-18.191,1.84,true,.067)
  timber(72.113,-18.397,1.832,true,-.016)
  timber(79.752,-18.484,1.845,true,-.07)
  for(let i=0;i<44;i++){
   const r=i*Math.PI/22,s=Math.sin(r),c=Math.cos(r)
   ring.put(1.322*s,1.322*c,.462,.151,.071,.572,i%3===1?0x815032:0x915836,plain,r)
   if(i%4===0){
    ring.put(1.3*s,1.3*c,.042,.107,.381,.108,0x484544,plain,r)
    ring.put(1.322*s,1.322*c,.407,.124,.063,.556,0x353634,plain,r)
   }
   ring.put(1.379*s,1.379*c,.393,.211,.065,.068,0x443c34,plain,r)
  }
  stacked.wall(Array.from({length:22},(_,i)=>ring.at(1.619*Math.cos(i*Math.PI/11),1.619*Math.sin(i*Math.PI/11))),ring.y0-.24,ring.y0+.536)
  const entry=grove(64,-13.351)
  for(let k=0;k<3;k++){
   const lo=.842-k*.556,hi=lo-.556,h=2.564+k*.091
   entry.put(0,(lo+hi)/2,h-.362-entry.y0,2.218,.362,.556,k===1?0x99948a:0xa9a49a,plain)
   entry.put(0,lo-.054,h-.019-entry.y0,2.219,.021,.108,0xc2bab0,plain)
   stacked.deck([entry.at(-1.109,hi),entry.at(1.109,hi),entry.at(1.109,lo),entry.at(-1.109,lo)],h,.386)
  }
  // 항공의 길 옆 가느다란 검은 선은 돌단과 분리한 낮은 생울타리다.
  // 정류장 뒤 호형 화단은 광장 쪽으로 굽고, 교명 쪽의 둥근 터 앞에서 끝난다.
  const pavement=surface(512)
  pavement.fillStyle='#77756b';pavement.fillRect(0,0,512,512)
  for(let j=0;j<24;j++)for(let i=0;i<24;i++){
   const k=Math.abs(Math.floor(Math.sin(i*34.147+j*71.345)*6187))
   pavement.fillStyle=['#aaa498','#acaa9d','#918c82','#b7b1a4','#969181'][k%5]
   pavement.fillRect(i*512/24,j*512/24,20.58,20.58)
  }
  const corridor=[[94.565,-20.259,1.721],[102.72,-19.718,1.769],[119.927,-19.461,1.839],[124.94,-19.447,1.868],[129.696,-21.446,1.83]]
  const stripBack=[[96.734,-24.754,2.238],[106.517,-25.787,2.23],[123.378,-27.55,2.254],[133.823,-28.244,2.415],[147.123,-29.263,2.522],[155.517,-29.433,2.598],[166.537,-29.264,2.438],[173.996,-31.057,2.488],[180.128,-36.752,2.437]]
  const round=Array.from({length:30},(_,i)=>A(163.447+4.3*Math.sin(i*Math.PI/15),-26.644+4.174*Math.cos(i*Math.PI/15)))
  const parkWay=[[155.473,-21.725,1.904],[162.938,-20.117,2.14],[169.327,-20.981,2.16],[173.848,-23.287,2.181],[177.226,-27.125,2.36],[180.283,-34.316,2.504]]
  tiles([path(stripBack),path(corridor),path(parkWay),round,path([[96.94,-20.507,1.756],[96.988,-25.162,1.738]]),path([[126.327,-20.514,2.082],[128.115,-27.961,2.114]]),path([[164.088,-20.412,1.696],[164.215,-24.526,1.645]])],pavement,.028,(x,z)=>{
   const [u,v]=G(x,z);return [u/6.12,-v/6.12]
  })
  hedge([[85.67,-21.665],[95.504,-22.481]],.677)
  hedge([[98.326,-22.262],[107.124,-21.913],[120.685,-21.893],[125.013,-22.351]],.758)
  hedge([[128.45,-23.673],[134.371,-26.063],[140.392,-27.191],[144.131,-27.016],[148.253,-26.302],[156.307,-22.493],[159.922,-21.69]],.843)
  hedge([[166.626,-21.767],[171.363,-23.142],[174.611,-25.817],[176.431,-29.116]],.702)
  for(const [a,b,d,h]of [[9.7,27.374,-13.639,.617],[28.172,37.845,-13.175,.643],[42.387,59.215,-13.214,.596],[59.351,62.346,-13.244,.644],[65.738,81.151,-13.657,.657],[82.19,93.149,-13.562,.735],[96.525,111.693,-13.855,.726],[111.819,120.225,-13.794,.691],[134.21,136.673,-17.589,.617],[148.31,150.414,-17.701,.708]]){
   hedge([[a,d],[b,d]],h,.614)
  }
  for(const [u,v] of [[61.99,-13.783],[66.197,-14.311],[120.946,-14.212],[126.997,-15.547],[127.659,-17.511],[159.865,-19.296]])bushes.push([...A(u,v),1.193,2.083])
  // 08.1 #12 버스 대기실 뒤의 평의자. 자전거 거치대는 긴 연결대가 있는 두 조다.
  timber(135.998,-16.533,2.103,false)
  timber(142.417,-16.793,2.184,false)
  timber(151.88,-16.31,2.167,false)
  for(const u of [145.859,149.929]){
   const b=grove(u,-14.251),c=0x717678
   for(const v of [-.208,.208])b.put(0,v,.229,1.734,.061,.056,c,plain)
   for(let i=-1;i<=1;i++)for(const t of [-1,1]){
    const x=i*.542+t*.062
    b.put(x,0,.653,.038,.035,.417,c,plain)
    for(const v of [-.198,.198])b.put(x,v,.248,.035,.421,.034,c,pole)
   }
   standFoot(b,0,0,1.73,.457,.68)
  }
  apronShelter()
  function apronShelter(){
   const B=gateFrame(...g.at(137.931,-11.334),g.r),shell=0x4c5151,edge=0x333536
   const glazing=new T.MeshStandardMaterial({color:0x2c4146,roughness:.248,metalness:.168,transparent:true,opacity:.742,side:T.DoubleSide})
   const glass=(a,b,y,w,h,r=0)=>{
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),glazing)
    const [x,z]=B.at(a,b);mesh.rotation.y=B.r+r;mesh.position.set(x,B.y0+y+h/2,z);model.add(mesh)
   }
   // 36.0 #5. 택시 표지와 별개인 136 표찰, 반대편의 두 카메라, 유리문과 바깥 실외기.
   // S-버스 양쪽 자동문이 열린 상태로 두었다. 긴 면의 고정유리와 좌판을 통과할 수 없다.
   const floor=.309,door=.703
   B.put(0,0,.06,6.824,floor-.06,2.743,0x807e77,plain)
   B.put(0,0,floor-.022,6.442,.0225,2.383,0x967046,plain)
   const outline=(a,b)=>[B.at(-a,-b),B.at(a,-b),B.at(a,b),B.at(-a,b)]
   stacked.deck(outline(3.412,1.372),B.y0+floor,.25)
   for(const u of [-3.238,-1.774,0,1.774,3.238])for(const v of [-1.214,1.214]){
    B.put(u,v,.269,Math.abs(u)>3?.244:.076,2.68,.143,shell,plain)
    B.put(u,v,.262,.246,.117,.198,edge,plain)
   }
   for(const s of [-1,1]){
    B.put(0,s*1.211,.307,6.659,.112,.135,shell,plain)
    B.put(0,s*1.211,2.32,6.527,.112,.157,edge,plain)
    B.put(0,s*1.211,2.52,6.533,.053,.159,0xb3b4a3,plain)
    glass(0,s*1.213,.384,6.284,2.237)
    standFoot(B,0,s*1.209,6.632,.165,2.686)
    for(const d of [-1,1]){
     B.put(s*3.245,d*1.108,.31,.223,2.568,.098,edge,plain)
     B.put(s*3.266,d*door,.321,.085,2.051,.033,edge,plain)
     B.put(s*3.291,d*.911,.32,.093,.057,.417,shell,plain)
     glass(s*3.268,d*.911,.374,.417,1.995,Math.PI*.5)
     standFoot(B,s*3.236,d*.946,.228,.518,2.441)
    }
    B.put(s*3.238,0,2.348,.315,.493,2.481,shell,plain)
    B.put(s*3.244,0,2.547,.317,.025,2.475,edge,plain)
    const turn=s*Math.PI/2
    B.put(s*3.311,0,2.768,.215,.326,2.627,0x363739,plain)
    B.put(s*3.436,0,2.801,.053,.248,1.319,0xe2b330,plain)
    plaque(B,s*3.467,0,2.927,1.246,.192,'교육대학교 버스정류장','#302d24','#ffdd61',turn)
    B.put(s*3.41,.805,2.453,.081,.327,.238,0x26345e,plain)
    plaque(B,s*3.456,.805,2.626,.226,.154,'136','#f9f8f2','#23355b',turn)
    B.put(s*3.452,.805,2.478,.014,.049,.222,0xffae3d,plain)
    B.put(s*3.473,-.853,2.112,.035,.231,.234,0xf4d84c,plain)
    plaque(B,s*3.497,-.853,2.264,.228,.109,'S-버스','#155c63','#ffe873',turn)
    plaque(B,s*3.497,-.853,2.167,.228,.108,'정류장','#155c63','#ffe873',turn)
    B.put(s*3.333,0,.272,.227,.041,2.181,0xbcb8b1,plain)
    B.put(s*3.552,0,.034,.429,.231,1.124,0xb4b3ac,plain)
    for(let j=1;j<7;j++)B.put(s*(3.421+j*.047),0,.263,.018,.007,1.12,0x898988,plain)
   }
   B.put(0,0,2.771,6.734,.286,2.612,edge,plain)
   B.put(0,0,3.047,6.9,.097,2.799,0x767c7e,plain)
   for(const u of [-2.776,-.666,1.413])B.put(u,.293,2.746,.964,.027,.184,0xf4dfa9,plain)
   B.put(3.361,1.357,2.822,.249,.312,.267,0x2b3034,plain)
   B.put(3.514,1.389,2.869,.13,.239,.444,0x292c30,plain,.394)
   for(const u of [2.606,1.049]){
    B.put(u,-1.352,2.491,.119,.134,.243,0xe1dfd9,plain)
    B.put(u,-1.451,2.418,.128,.114,.125,0x27292b,ball)
   }
   B.put(-2.544,1.281,.412,1.204,1.805,.043,0xc7b898,plain)
   B.put(-2.544,1.311,1.948,1.172,.209,.028,0x578293,plain)
   for(let i=0;i<9;i++)B.put(-2.54,1.332,1.814-i*.114,i%2?.78:.953,.019,.021,0x837b6c,plain)
   for(const u of [-2.277,0,2.277])B.put(u,-.861,floor,.155,.403,.414,edge)
   for(let i=0;i<4;i++)B.put(0,-1.033+i*.127,floor+.402,5.117,.069,.114,0x926747,plain)
   standFoot(B,0,-.844,5.121,.508,.786)
   B.put(2.632,-1.637,.168,1.018,.232,.614,0xadaa9e,plain)
   B.put(2.632,-1.646,.396,.974,1.145,.53,0xc1c1bd,plain)
   for(let i=0;i<11;i++){
    B.put(2.632,-1.914,.463+.093*i,.87,.058,.031,0x6c6b68,plain)
    for(const v of [-1.736,-1.549])B.put(3.126,v,.473+.093*i,.022,.071,.147,0x555554,plain)
   }
   standFoot(B,2.632,-1.649,1.021,.629,1.548)
   const t=gateFrame(...g.at(148.885,-9.931),g.r+Math.PI/2)
   t.put(0,0,0,.102,3.435,.102,0x989e9f,pole)
   t.put(.387,0,2.264,.714,1.069,.081,0x117889,plain)
   plaque(t,.387,.05,2.433,.643,.258,'TAXI','#f4d67c','#147684')
   plaque(t,.387,.05,2.649,.683,.168,'택시승강장','#f1eddb','#147684')
   t.put(.387,.051,2.965,.396,.148,.021,0xf3f0df,plain)
   t.put(.387,.052,3.097,.261,.089,.021,0xf3f0df,plain)
   for(const u of [.247,.526])t.put(u,.052,2.918,.065,.086,.023,0xe8e7e3,plain)
   t.put(0,0,1.779,.317,.417,.086,0x294465,plain)
   plaque(t,0,.053,2.011,.294,.198,'134')
   grate(...g.at(153.816,-8.191),g.r+1.57)
   manhole(...g.at(131.55,-4.284))
  }
  // E1-1~3. 승강장 위로 지나가는 전선과 학교 쪽 전주. 부속물 수와 전선의 높이, 처짐은 추정한다.
  const posts=[[24.337,-8.491,9.516],[67.797,-8.617,9.665],[91.473,-8.611,9.517],[122.451,-10.764,9.826],[163.143,-8.645,10.094],[194.952,-8.474,9.985],[241.731,-9.261,9.472]]
  const wires=[]
  for(const [u,v,h]of posts){
   const [x,z]=g.at(u,v),b=gateFrame(x,z,g.r)
   b.put(0,0,-.181,.292,h+.184,.292,0x9f9a90,pole)
   b.put(0,0,.126,.324,.214,.324,0x8d8b82,pole)
   for(const y of [.417,.703,.989,1.275,1.561])for(let i=0;i<2;i++)b.put(0,0,y+i*.143,.298,.144,.298,i?0x2f3233:0xc79c40,pole)
   for(const y of [h-.099,h-2.31,h-2.48,h-2.62,h-3.427,h-4.217])b.put(0,0,y,.317,.081,.317,0x645f57,pole)
   b.put(0,0,h-.243,.093,.095,1.671,0x77776e,plain)
   for(const v of [-.679,0,.679])b.put(0,v,h-.157,.084,.201,.084,0xc2bebb,pole)
   wires.push([u,v,b.y0+h])
  }
  for(let k=1;k<wires.length;k++){
   const [a,b,H]=wires[k-1],[c,d,G]=wires[k]
   for(const [o,v,s]of [[-.679,0,.673],[.679,0,.731],[0,0,.663],[.153,-2.321,.892],[.156,-2.467,.835],[-.167,-3.433,1.064]]){
    const pt=t=>{
     const [x,z]=g.at(lerp(a,c,t),lerp(b,d,t)+o)
     return [x,lerp(H,G,t)+v-4*s*t*(1-t),z]
    }
    for(let j=0;j<10;j++)plainBeam(pt(j/10),pt((j+1)/10),v<0?.036:.021,0x33383a)
   }
  }
  for(const u of [132.471,143.753,152.49]){
   const v=u<140?-11.536:u<150?-12.052:-10.739
   const t=gateFrame(...g.at(u,v),g.r)
   t.put(0,0,.187,1.391,.067,1.389,0x544940)
   for(const dir of [-1,1]){
    t.put(dir*.723,0,.219,.103,.089,1.549,0xb3a99d)
    t.put(0,dir*.723,.219,1.549,.089,.103,0xb3a99d)
   }
  }
  for(const [a,b,d,h]of [[155.45,160.43,-14.73,.694],[163.425,179.469,-13.173,.841],[181.783,197.291,-13.534,.672],[181.387,196.782,-16.967,1.176]]){
   greenEdge([g.at(a,d),g.at(b,d)],h,.714)
  }
  // @-124,138 N0. 공지로의 생울타리가 문주 방향으로 직진하지 않고 붉은 보도의 잔디 경계에서 안쪽으로 휜다.
  greenEdge([g.at(199.228,-17.197),g.at(204.811,-17.197),...[[-21.728,20.361],[-20.003,22.7],[-18.45,24.554],[-17.391,26.058]].map(world)],.826,.714)
  // TG002~011K, E1-2~6N. 도로 쪽 식재는 횡단부·정차면을 비워 둔다. 사진에서 보이는 둥근 장식의 등주.
  for(const [a,b,v] of [[16.86,26.46,-7.49],[27.297,39.202,-7.345],[42.749,54.86,-7.282],[68.908,83.683,-7.262],[94.954,113.515,-7.185],[114.236,119.127,-7.317],[157.403,174.614,-7.866],[184.26,196.489,-8.186]]){
   for(let u=a+.32;u<b;u+=.547)bushes.push([...A(u,v),.528+.044*Math.sin(u*9.36),.916])
   for(const t of [-1,1]){
    const n=Math.ceil((b-a)/.789)
    for(let j=0;j<n;j++){
     const [U,V]=A(lerp(a,b,(j+.5)/n),v+t*.574)
     part(U,level(U,V)+.187,V,(b-a)/n-.008,.104,.098,0xc8bfb3,g.r,plain)
    }
   }
  }
  for(const u of [22.867,69.691,123.497,165.261]){
   const h=grove(u,u<119?-8.085:u<156?-10.262:-8.701,-Math.PI/2),c=0x838587
   h.put(0,0,0,.224,.633,.224,c,pole)
   h.put(0,0,.625,.131,6.724,.131,c,pole)
   h.bar([0,0,6.514],[1.423,0,7.218],.075,c)
   h.bar([0,0,7.311],[2.683,0,7.489],.086,c)
   h.put(2.663,0,7.334,.837,.138,.375,0x75797a,plain)
   h.put(2.731,0,7.313,.688,.051,.313,0xf4efde,plain)
   for(let j=0;j<22;j++){
    const p=i=>[.597+.42*Math.cos(i*Math.PI/11),0,6.994+.42*Math.sin(i*Math.PI/11)]
    h.bar(p(j),p(j+1),.036,c)
   }
  }
  for(const [u,v,n] of [[174.626,-8.687,50],[123.496,-10.262,0]]){
   const s=grove(u,v,n?-Math.PI/2:-1.777)
   if(n)s.put(0,0,.105,.084,3.637,.084,0x999998,pole)
   s.put(0,.053,2.826,.768,.762,.073,0xb4b1a0,ball)
   noticeFace(s,0,.117,3.205,.738,.738,(c,W,H)=>{
    c.fillStyle='#c43132';c.beginPath();c.arc(W/2,H/2,W*.498,0,2*Math.PI);c.fill()
    c.fillStyle=n?'#fcfaf5':'#334777';c.beginPath();c.arc(W/2,H/2,W*.397,0,2*Math.PI);c.fill()
    if(n){
     c.fillStyle='#2a2929';c.textAlign='center';c.textBaseline='middle'
     c.font='800 '+Math.floor(H*.5)+'px sans-serif'
     c.fillText('50',W*.5,H*.535,W*.653)
    }else{
     c.strokeStyle='#c43132';c.lineWidth=W*.08;c.beginPath();c.moveTo(W*.211,H*.211);c.lineTo(W*.789,H*.789);c.stroke()
    }
   })
   if(!n)s.put(0,.087,2.595,.734,.254,.096,0xebebe4,plain)
  }
  // 유리 앞 세 그루 이외의 은행도 가로수 보호틀 안에서 시작한다.
  for(const id of ['교목16','교목22',...([1,2,8,9,13,14,15].map(i=>'공지로교목'+i)),'관찰정문은행1','관찰정문은행5','관찰정문은행6','관찰정문은행7','관찰정문은행8']){
   const [x,z]=D.precision.fixtures.find(f=>f.id===id).at,t=gateFrame(x,z,g.r)
   t.put(0,0,.181,1.182,.064,1.123,0x64523f,plain)
   for(const d of [-1,1]){
    t.put(d*.605,0,.19,.092,.104,1.298,0xb2ac9f,plain)
    t.put(0,d*.603,.19,1.174,.104,.091,0xb2ac9f,plain)
   }
  }
  // 소나무 앞 독립된 금속 문자는 블록 옹벽 너머에서 도로를 바라본다.
  const sign=gateFrame(...g.at(189.266,-13.956),g.r)
  for(const u of [-4.356,0,4.356])sign.put(u,0,0,.112,1.807,.09,0x666e70,plain)
  sign.put(0,0,.751,10.749,.112,.141,0x8c908d,plain)
  fieldName(sign,1.574,1.331,1.482,0xa9adb0)
  fieldName(sign,1.592,1.314,1.482,0xe0dfd8,.166)
  for(const [u,width] of [[158.319,6.941],[166.826,9.981],[176.418,8.729]]){
   const q=gateFrame(...g.at(u,-11.232),g.r)
   for(const s of [-1,1])q.put(s*width/2,0,.024,.096,1.623,.107,0x4a504c,plain)
   q.put(0,0,1.623,width+.108,.071,.114,0x4c514f,plain)
   q.put(0,0,.428,width-.046,1.157,.035,u<160?0x659eaf:0xd8dad2,plain)
   q.put(0,.021,.494,width-.057,.133,.021,0x608da4,plain)
  }
  const post=gateFrame(...g.at(199.29,-8.749),g.r)
  post.put(0,0,0,.135,3.748,.135,0x9ca5a5,pole)
  post.put(.849,0,2.661,1.792,.763,.13,0x2f5270,plain)
  plaque(post,.849,.07,3.116,1.749,.396,'춘천교육대학교')
  plaque(post,.849,.07,2.806,1.749,.186,'Chuncheon National University of Education')
  for(const u of [197.386,198.222]){
   const f=gateFrame(...g.at(u,-8.19),g.r)
   f.put(0,0,.157,.166,.63,.166,0xb94331,pole)
   f.put(0,0,.671,.375,.106,.139,0xa93729)
   f.put(0,0,.773,.192,.094,.192,0x973529,pole)
   f.put(0,0,.867,.113,.086,.113,0xb79d68,pole)
  }
  for(const [u,v] of [[151,7.95]]){
   const b=gateFrame(...g.at(u,v),g.r+(v>0?Math.PI:0))
   for(const a of [-3,-1.5,0,1.5,3])b.put(a,-.76,.02,.092,2.72,.1,0x353a3d)
   b.put(0,-.76,.41,6,2.13,.05,0x647982,plain)
   b.put(0,0,2.68,6.54,.21,2.17,0x333e44)
   b.put(0,.98,2.52,6.47,.21,.13,0x2f4955)
   b.put(2.16,-.695,.71,.96,1.61,.1,0xdddcd7)
   seat(...b.at(-.79,-.25),b.r,3.68)
  }
  // 신호는 각 횡단 패널과 같은 공지로 좌표계에서 생성했다.
 }
 // 송백관 도로 건너편의 다색 외장. 학교 소속 및 내부 용도는 미확인
 streetBlock(87,61,-.967,29,2,0xdad7ce,0xbcbcbc,true)
 streetBlock(104,88,-.967,28,2,0xd8d6c8,0xada9a5,true)
 const blocks=new T.InstancedMesh(plain,new T.MeshStandardMaterial({roughness:.88}),backdrop.length)
 const pose=new T.Object3D()
 backdrop.forEach(([x,y,z,r,w,h,d,c],i)=>{
  pose.position.set(x,y,z);pose.rotation.y=r;pose.scale.set(w,h,d);pose.updateMatrix()
  blocks.setMatrixAt(i,pose.matrix);blocks.setColorAt(i,new T.Color(c))
 })
 blocks.visible=false;land.beyond.push(blocks);model.add(blocks)


 // 미술관에서 음악관으로 내려오는 굽이. 동쪽 점자블록과 서쪽 석축은 7번 갈림에서 끊긴다.
 {
  // 서쪽 보도와 뒤의 아스팔트는 필로티 기둥 앞에서 서로 다른 방향으로 꺾인다.
  // 좌표 첫째 값이 서단, 둘째 값이 전산교육관 쪽이다.
  const M=(u,v)=>[194.2-.906834661*u-.421486533*v,-179.6-.421486533*u+.906834661*v]
  const axes=(x,z)=>[-.906834661*(x-194.2)-.421486533*(z+179.6),-.421486533*(x-194.2)+.906834661*(z+179.6)]
  const rect=(a,b,v,w)=>[M(a,v),M(b,v),M(b,w),M(a,w)]
  const angle=-.4351
  // 전산교육관 계단으로 들어가는 틈, 미술관 필로티·후면 문과 주차열은 턱을 끊는다.
  const gaps=(x,z)=>{
   if(x<132||x>248||z> -142||z< -222)return false
   const [u,v]=axes(x,z)
   if(u>32.19&&u<34.29&&((v>32.68&&v<36.32)||(v> -13.38&&v<-.53)))return true
   if(u>39.84&&u<41.75&&v>25.87&&v<47.93)return true
   if(v<-21.78&&v>-25.04&&u<30.6&&u> -32.3)return true
   if(u< -25.27&&u> -47.311&&v> -31.245&&v< -21.16)return true
   return artNotch(x,z)
  }
  artNotch=(x,z)=>{
   if(x<225||x>232||z> -154||z< -162)return false
   const [u,v]=axes(x,z)
   return u< -39.184&&u> -42.141&&v>3.857&&v<6.989
  }
  aprons.push(gaps)
  const openWest=x=>x>32.513&&x<36.784
  const aroundArt=(x,z)=>{
   if(x<138||x>240||z> -147||z< -219)return false
   const [u,v]=axes(x,z)
   return u>29.221&&u<35.42&&v>22.746&&v<39.73||openWest(u)&&v<36.79&&v> -16.3||v< -19.6&&v> -25&&u> -35&&u<32||
    u> -35.693&&u< -30.3&&v> -20.8&&v<4.5||u>5.5&&u<31.56&&v> -19.82&&v<9.72||
    u> -8.2&&u<6.6&&v< -.83&&v> -4.873
  }
  land.paved.push(aroundArt);clearBeds(aroundArt)
  // 16 항공과 N3. 7번 입구 앞에서 돌벽을 안쪽으로 돌려 끝낸다. 노란 전용구획 쪽은 연다.
  // 12 H079N·W78N. 계단의 오른쪽 흙막이는 낮은 돌로 시작해 4번의 기존 높은 벽에 닿는다.
  const hillside=gateFrame(145.81215,-185.37164,-.454)
  const hillAxis=local(hillside.x,hillside.z,hillside.r)
  const blocks=[[1.272,-.481,.684],[1.711,-.421,.809],[2.202,-.482,.988],[2.721,-.667,1.176],[3.138,-1.013,1.342],[3.392,-1.584,1.479],[3.515,-2.309,1.588],[3.542,-3.493,1.714],[3.534,-4.711,1.862]]
  const toe=blocks.map(([u,v])=>hillside.at(u,v))
  toe.push(M(42.664,9.143))
  clearBeds((x,z)=>{
   if(x<145||x>154||z< -192||z> -178)return false
   const [u,v]=hillAxis(x,z)
   return u>2.672&&u<4.582&&v> -6.393&&v<5.081
  })
  for(let i=1;i<toe.length;i++){
   const [x,z]=toe[i-1],[a,b]=toe[i],r=Math.atan2(z-b,a-x),d=Math.hypot(x-a,z-b)
   const base=level(x,z),end=level(a,b),y=base+blocks[i-1][2],h=end+(blocks[i]?.[2]??1.948)
   const w=gateFrame(x,z,r),rows=Math.max(2,Math.round((y+h-base-end)/.631))
   const foot=Math.min(base,end)-.291
   part((x+a)/2,foot,(z+b)/2,d+.012,(y+h)*.5-foot,.304,0x787971,r,plain)
   for(let j=0;j<rows;j++){
    const height=((y+h)*.5-foot)/rows,n=d<.64?1:2
    for(let k=0;k<n;k++){
     const first=k===0?0:d*(j%2?.388:.619),last=k===n-1?d:d*(j%2?.388:.619)
     const [u,v]=w.at((first+last)/2,0)
     part(u,foot+j*height+.015,v,last-first-.018,height-.023,.364,[0xafa99d,0xb5b3a9,0xa5a49d][(j+k+i)%3],r,plain)
    }
   }
   beam([x,y,z],[a,h,b],.111,0xc6c4b9,.433)
   stacked.wall([w.at(0,-.186),w.at(d,-.186),w.at(d,.186),w.at(0,.186)],foot,Math.max(y,h)+.061)
  }
  const footway=[[1.027,.21],[1.078,-.213],[1.769,-.235],[2.243,-.285],[2.824,-.473],[3.32,-.894],[3.61,-1.478],[3.723,-2.309],[3.751,-3.493],[3.744,-4.711],[3.739,-6.085],[4.654,-6.081],[4.71,5.193],[2.028,5.482],[1.966,.239]]
  asphaltPatch(footway.map(t=>hillside.at(...t)))
  retainingEdge([M(42.664,9.143),M(42.258,2.271),M(41.633,-13.46),M(41.654,-18.154),M(41.371,-20.805),M(39.534,-25.073),M(36.54,-27.714),M(32.547,-29.289),M(26.631,-29.419),M(-21.946,-29.574),M(-25.364,-31.71)],1.948,true)
  retainingEdge([M(-25.364,-31.71),M(-25.87,-31.703),M(-46.947,-31.641)],1.41,true)
  addApron([M(-2.91,-29.241),M(-21.754,-29.342),M(-25.581,-31.438),M(-26.239,-31.443),M(-26.258,-25.938),M(-28.932,-22.508),M(-3.812,-24.868)])
  // 바깥 여덟 칸을 모두 지면에 맞추되 새로 구분한 끝 칸의 스토퍼 수는 가려져 있다.
  // 후면 주차와 벽 사이에는 차가 다니는 폭만 남는다. 제설함 쪽으로 내려가는 측구와 반대쪽의 얇은 점선.
  for(let i=0;i<7;i++){
   const u=-27.592-i*2.51
   for(const k of [-.739,.739]){
    const [x,z]=M(u+k,-30.572)
    part(x,level(x,z)+.105,z,.616,.164,.163,0x353636,angle,plain)
   }
  }
  const lane=[M(-2.94,-28.92),M(-21.326,-28.929),M(-25.834,-31.172)]
  // 16 항공·H064N. 흰선은 뒤편 수로와 떨어지며 주차 끝에서 황색 중심선을 향해 휜다.
  paint([M(-25.485,-23.067),M(-33.193,-23.045),M(-36.162,-22.842)],.113)
  for(const [u,v,x,z] of [[-36.684,-22.837,-37.753,-22.816],[-38.255,-22.756,-39.391,-22.535],[-39.877,-22.372,-40.957,-21.878],[-41.406,-21.576,-42.252,-20.883],[-42.711,-20.476,-43.348,-19.554],[-43.675,-18.956,-44.24,-17.973],[-44.535,-17.264,-44.889,-16.107],[-44.956,-15.548,-45.092,-14.474]])paint([M(u,v),M(x,z)],.124)
  paint(lane,.26,0x888981)
  for(let i=0;i<13;i++)paint([M(22.63-i*2.584,-24.936),M(21.512-i*2.584,-24.936)],.123)
  paint([M(-12.62,-24.936),M(-18.467,-24.936),M(-21.368,-24.167),M(-23.37,-23.259),M(-25.485,-23.067)],.117)
  paint([M(36.914,-20.235),M(35.948,-22.469),M(34.116,-24.081),M(31.939,-25.165),M(28.667,-25.511),M(22.851,-25.518)],.145,yellow)
  for(const [u,v,ang]of [[41.597,15.118,angle],[41.189,-5.109,angle],[-18.992,-28.721,angle+1.571],[-42.349,4.827,angle],[-42.883,15.236,angle]])grate(...M(u,v),ang)
  // 16 항공과 H064N. 여덟 칸의 전면선을 따라 회차 차로까지 연속 포장이다.
  addApron([M(-25.915,-26.382),M(-46.626,-26.364),M(-46.491,-22.067),M(-45.664,-19.739),M(-43.743,-18.465),M(-40.462,-21.058),M(-37.99,-22.386),M(-33.981,-23.491),M(-25.91,-23.663)])
  addApron(rect(-34.78,-27.993,-23.994,-20.142))
  fields.push({p:[M(30.99,-25.2),M(26.041,-25.2),M(-33.042,-24.167),M(-33.042,-20.872),M(5.873,-20.872),M(6.092,-19.873),M(22.536,-19.873),M(22.536,-18.81),M(30.938,-18.81)]})
  railRun([M(33.437,46.903),M(33.337,37.341)],.97,.207,0x777c7c)
  railRun([M(33.342,15.744),M(33.304,13.191),M(33.333,1.451),M(33.333,-1.114)],.957,.192,0x4b504a)
  // 고리는 4번의 점자길과 전산교육관 서문을 비워 두고 지하계단 바깥 끝에서 멎는다.
  const coil=(v,h)=>{
   const [x,z]=M(33.319,v)
   return [x,level(x,z)+.184+h,z]
  }
  const startLoop=15.741,endLoop=24.941,loops=44
  for(let i=0;i<loops;i++){
   const a=lerp(startLoop,endLoop,i/loops),b=lerp(startLoop,endLoop,(i+1)/loops)
   const at=(t,h)=>coil(lerp(a,b,t),h)
   const points=[at(0,0),at(.035,.392),at(.162,.464),at(.5,.502),at(.838,.464),at(.965,.392),at(1,0)]
   for(let k=1;k<points.length;k++)plainBeam(points[k-1],points[k],.019,0xe6e4d9)
   if(i%4===0)plainBeam(coil(a,.108),coil(lerp(startLoop,endLoop,(i+4)/loops),.108),.025,0xe1dece)
  }
  for(const [a,b,h] of [[-1.114,startLoop,1.176],[startLoop,endLoop,.718],[37.341,46.903,1.204]]){
   const n=Math.ceil((b-a)/2.812)
   for(let j=0;j<n;j++){
    const v=lerp(a,b,j/n),w=lerp(a,b,(j+1)/n)
    const x=level(...M(33.34,v)),z=level(...M(33.34,w))
    stacked.wall(rect(33.241,33.437,v,w),Math.min(x,z)-.056,Math.max(x,z)+h)
   }
  }
  guide([M(34.171,46.89),M(34.163,35.247),M(34.267,20.549),M(34.328,4.335),M(34.308,-6.631),M(34.051,-7.214),M(33.526,-7.638),M(32.561,-7.638)])
  // N3·Y047N. 맨홀은 항공의 원형 중심을 우선했다. 배수 위치와 등 기구 폭은 사진 비례 추정.
  manhole(...M(34.763,19.947),.106)
  for(const [u,v]of [[36.722,18.81],[36.694,24.49],[36.754,29.97]])grate(...M(u,v),angle)
  const westLamp=gateFrame(...M(36.117,16.56),angle)
  westLamp.put(0,0,.071,.354,.248,.354,0x72694f,pole)
  westLamp.put(0,0,.278,.127,4.91,.127,0x827963,pole)
  for(const s of [-1,1]){
   westLamp.bar([0,0,4.979],[0,s*.949,5.125],.067,0x646255)
   westLamp.put(0,s*.976,5.058,.297,.096,.594,0x4a504d)
   westLamp.put(0,s*.976,5.034,.233,.024,.493,0xe1e2d6)
  }
  // 미술관 2025년 증축 배치도에서 장애인 주차면은 유리 계단실 옆 한 칸이다.
  parkingSign(...M(23.925,-15.08),angle+Math.PI)
  stencil(...M(24.512,-17.936),angle,3.477,4.927,c=>{
   c.fillStyle='#72a4bb';c.fillRect(-1.697,-2.422,3.394,4.844)
   wheelchair(c,.026,-.119,1.761)
  },.157)
  // 교내 영상 10분 25~31초의 명판과 긴 벽을 따라 놓인 목재 의자 세 개, 사각 등 두 개
  const cornerPost=gateFrame(...M(28.582,-19.643),angle)
  cornerPost.put(0,0,.112,.173,5.095,.173,0x4c4c3b,pole)
  for(const s of [-1,1]){
   cornerPost.bar([0,0,4.717],[s*.891,0,5.112],.082,0x595949)
   cornerPost.put(s*.937,0,5.033,.593,.122,.41,0x454842,plain)
   for(const t of [-.109,.109])for(const l of [-.07,.07])cornerPost.put(s*.937+t,l,5.024,.174,.025,.113,0xdddabb,plain)
  }
  for(const u of [27.836,29.043,29.957])for(const v of [-18.979,-20.238])bushes.push([...M(u,v),.687,.922])
  const namepost=gateFrame(...M(-11.917,-.202),angle)
  for(const u of [-.776,.776])namepost.put(u,0,0,.415,1.493,.166,0x1e2959,plain)
  namepost.put(0,.084,.306,1.628,1.057,.091,0xbdb6a8,plain)
  plaque(namepost,0,.14,.927,1.081,.273,'미 술 관','#242633','#bdb6a8')
  for(const u of [-18.312,-22.291,-26.384]){
   const g=gateFrame(...M(u,2.912),angle)
   for(const s of [-.873,.873]){
    g.put(s,0,.104,.093,.508,.553,0x342d2a,plain)
    g.bar([s,-.196,.514],[s,-.32,1.074],.069,0x2c2727)
    g.bar([s,-.197,.755],[s,.251,.755],.061,0x332a24)
    g.put(s,.24,.555,.061,.211,.065,0x42372b)
   }
   for(let i=0;i<4;i++)g.put(0,-.163+i*.127,.55,1.947,.058,.104,0x935131)
   for(let i=0;i<3;i++)g.put(0,-.24-i*.035,.676+i*.137,1.953,.125,.048,i===1?0x995c3a:0x905634)
  }
  for(let u=-29.524;u< -8.65;u+=.707){
   const [x,z]=M(u,-1.506+.09*Math.sin(u))
   bushes.push([x,z,.396+.163*Math.cos(u*5)**2,.663])
  }
  const twin=gateFrame(...M(-20.436,2.194),angle)
  twin.put(0,0,.03,.276,.403,.276,0xb9b5a9,pole)
  twin.put(0,0,.339,.125,4.876,.125,0x49494b,pole)
  for(const s of [-1,1]){
   twin.bar([0,0,4.768],[s*.893,0,5.063],.083,0x3a3939)
   twin.put(s*.924,0,5.054,.545,.132,.347,0x3b3c3e,plain)
   twin.put(s*.924,0,5.021,.491,.04,.308,0xdedbbf,plain)
  }
  guide([M(34.163,35.247),M(32.834,35.247)])
  // 반대편 계단 쪽 실버 격자블록. 굽이를 통과하는 황색 중심선은 뒤쪽 벽면 주차 전에 멎는다.
  const tiles=surface(256,256)
  tiles.fillStyle='#8b8983';tiles.fillRect(0,0,256,256)
  for(let j=0;j<12;j++)for(let i=0;i<12;i++){
   const index=(j*37+i*23)%5
   tiles.fillStyle=i%4===1&&j%4===1?'#edece4':['#bfbdb4','#b5b3ad','#c1beb3','#bcbab2','#c7c4ba'][index]
   tiles.fillRect(i*256/12+.48,j*256/12+.48,20.613,20.613)
  }
  const grid=texture(tiles)
  const gridUV=(x,z)=>{const [u,v]=axes(x,z);return [u/3.625,v/3.625]}
  // N3·N6·N8·Y047N. 차도에 덧칠하지 않고 기존 인도 격자와 동쪽 마당에 같은 줄눈을 맞춘다.
  cnueTiles.push({map:grid,uv:gridUV,first:true,roads:[4,69,70]})
  function plaza(p,h=.141){
   paving(p,0xffffff,h,grid,gridUV)
  }
  plaza(rect(-34.659,-30.496,-20.719,3.897),.145)
  // 항공에서 격자 무늬가 멎는 남쪽 경계. 난간을 같은 선으로 임의 이동하지 않는다.
  plaza([M(-35.017,3.176),M(-35.017,15.746),M(-17.813,15.119),M(-15.621,14.747),M(-14.432,12.764),M(-12.304,10.209),M(-9.173,7.913),M(-8.751,6.874),M(-5.697,3.59),M(-3.09,-.919),M(-3.163,-3.105),M(-10.58,-3.105),M(-10.58,.463),M(-21.546,.463),M(-21.546,3.176)],.137)
  plaza([M(-9.376,7.867),M(6.942,7.821),M(6.942,4.235),M(-7.724,4.212)],.137)
  plaza(rect(-35.32,-34.798,3.777,7.057),.135)
  addApron(rect(-42.106,-39.637,3.861,6.978))
  // H060~063N. 아랫보도 쪽의 두 짧은 흰 테두리와 측면 도랑 위 사각 철판.
  for(const v of [4.047,6.801])paint([M(-41.906,v),M(-39.622,v)],.129,0xf5f2e9)
  {
   const [x,z]=M(-34.256,-14.085),y=level(x,z)+.146
   part(x,y,z,.477,.018,.786,0x444944,angle,plain)
   for(let j=-5;j<=5;j++){
    const [X,Z]=M(-34.256,-14.085+.068*j)
    part(X,level(X,Z)+.165,Z,.444,.014,.025,0x99998f,angle,plain)
   }
  }
  verge(rect(-34.755,-30.851,-20.812,-19.952),0xbab8ab,.164)
  for(let j=0;j<2;j++)for(let k=0;k<4;k++){
   const u=-38.369+k*.827,v=-12.143-j*1.034
   const [x,z]=M(u,v)
   stone(x,level(x,z)-.023,z,.653,.396,.654,0xc0b59e,angle)
   bushes.push([x+.155,z-.079,.346+.138*Math.sin(j+3*k)**2,.683])
  }
  for(let u=-33.72;u< -13.04;u+=3.604)for(let v=4.027;v<11.87;v+=3.51){
   if(v>8&&u> -15.93)continue
   const [x,z]=M(u,v)
   part(x,level(x,z)+.131,z,.314,.028,.319,0x777b77,angle,plain)
  }
  // 사면과 기단의 단차. 아래 통로와 계단 사이를 가로지르던 옛 넓은 얇은 판은 실제 세 마당으로 나눴다.
  // 붉은 윗단의 남쪽에는 단을 따라 높이가 변하는 돌 화단을 남긴다.
  plaza([M(6.862,4.406),M(7.976,4.406),M(7.976,5.555),M(14.129,5.555),M(14.129,1.113),M(18.478,1.113),M(18.478,4.406),M(29.691,4.406),M(29.691,8.529),M(6.862,8.529)],.131)
  // 39번의 폭을 산 전체로 늘리지 않고 30번 아래 바닥에 닿는 회색 보행부만 보완한다.
  plaza([M(.611,14.226),M(18.54,13.81),M(21.411,13.747),M(21.573,13.8),M(24.535,13.8),M(24.721,13.78),M(27.996,13.749),M(28.037,16.798),M(.615,17.153)],.127)
  // 좁은 회색 석단이 39번과 만나는 아랫참, 위쪽 격자와 70번 사이의 빈 곳.
  plaza([M(-4.035,14.391),M(-1.993,14.39),M(-1.446,15.227),M(.614,14.273),M(.667,17.144),M(-4.176,18.442)],.105)
  plaza([M(-7.573,4.475),M(-6.902,1.894),M(-4.687,1.186),M(-3.037,4.387)],.131)
  verge(rect(.447,8.134,.448,4.249),0xb99e83,.124)
  for(let i=0;i<32;i++){
   const u=.572+i*.646
   for(let j=0;j<8;j++){
    const t=(j+.427)/8,v=lerp(9.017,14.064-.023*u,t)
    const [x,z]=M(u+.134*Math.cos(i+j*7),v)
    const a=level(x,z),m=.551+.104*Math.sin(i*83+j*51)
    stone(x,a+.067,z,m*1.453,.596+.071*Math.sin(i*37-j),m*1.358,[0x9a978b,0xb1ab96,0x727771,0xa19d91,0xa49c87][(i+3*j)%5],angle+i*.32)
   }
  }
  for(let i=0;i<13;i++){
   const u=1.427+i*1.562,[x,z]=M(u,9.116)
   part(x,level(x,z)+.093,z,1.586,.275,.533,0x557141,angle,ball)
  }
  for(let i=0;i<3;i++){
   const [x,z]=M(28.802+i*.932,1.211)
   pine(x,z,3.781+.24*i,.391+i)
  }
  for(const [u,v]of [[27.63,11.84],[10.62,11.19],[3.738,11.712],[-4.721,12.368]])pine(...M(u,v),3.78,1.91+u)
  // 마당을 향한 낮은 화단과 짙은 기둥 조명, 차로 쪽의 황색 제설함.
  // W10N·Z29N. 첫 단과 검은 난간 사이만 두 줄로 돌을 놓는다.
  for(const [a,b]of [[-11.48,3.414],[7.565,12.583]]){
   const n=Math.round((b-a)/.675)
   for(let i=0;i<n;i++)for(let j=0;j<3;j++){
    const v=lerp(a,b,(i+.21+.176*j)/n),u=-38.46+j*1.059-.0374*v+.096*Math.sin(3*i+j)
    const [x,z]=M(u,v),[xx,zz]=M(u+.321,v+.066)
    const boulder=.263+.116*Math.sin(i*1.79+j*4.66)**2
    stone(x,level(x,z)+.044,z,boulder*1.28,.168,boulder,0xc4ba9f,.947*i+j)
    ivy.push([xx,zz,.39+.178*Math.sin(61*i+j)**2,.715+.192*Math.cos(13*j-i),[0xb3c891,0xbdcb95,0xadc497][(j*7+i)%3],.072])
   }
  }
  const salt=gateFrame(...M(-38.936,3.218),angle)
  salt.put(0,0,.089,.624,.578,1.126,0xe6aa21,plain)
  salt.put(0,0,.65,.694,.093,1.183,0xf6bc32,plain)
  salt.put(.322,0,.355,.018,.173,.571,0xd08d22,plain)
  // 동부 마당 턱의 작고 낮은 검은 줄난간. 상부 끝은 계단 통로를 비운다.
  for(const [a,b] of [[-34.9,-31.276],[-29.4,-16.696]]){
   const n=Math.ceil((b-a)/1.779)
   let prev
   for(let i=0;i<=n;i++){
    const [x,z]=M(lerp(a,b,i/n),12.038),y=level(x,z)+.142
    part(x,y-.078,z,.071,.733,.071,0x393a38,angle,pole)
    part(x,y+.633,z,.086,.067,.086,0x4e4e4a,angle,ball)
    const q=[x,y+.55,z]
    if(prev){
     const mid=q.map((k,j)=>(k+prev[j])*.5);mid[1]-=.121
     plainBeam(prev,mid,.026,0x323435)
     plainBeam(mid,q,.026,0x323435)
    }
    prev=q
   }
  }
  for(const [u,v] of [[-39.153,1.618]]){
   const post=gateFrame(...M(u,v),angle)
   post.put(0,0,.12,.26,.52,.26,0x474949,pole)
   post.put(0,0,.583,.136,4.658,.136,0x383b3c,pole)
   post.bar([0,0,5.216],[.913,0,5.24],.097,0x444443)
   post.put(.994,0,5.183,.61,.108,.305,0x545558,plain)
   post.put(.986,0,5.156,.471,.029,.235,0xf4edd5,plain)
  }
  // 조각정원으로 이어지는 경사면과 운동장 반대편의 수림 가장자리
  for(const p of [[[154.851,-145.908],[155.321,-139.982],[159.957,-131.118]],[[160.949,-126.818],[167.081,-128.284],[173.349,-131.631]],[[203.886,-124.571],[207.886,-122.618],[210.024,-123.717],[212.165,-127.928],[216.89,-135.258],[218.436,-137.178]],[[243.121,-165.871],[239.925,-159.775],[235.443,-146.772]],[[141.646,-195.528],[152.176,-191.814],[157.347,-200.461]]])greenEdge(p,1.33,1.347)
  for(const [s,o]of [[236.1,-155.372],[230.763,-144.178],[162.245,-133.033],[152.033,-140.375]])for(let j=0;j<13;j++){
   const t=6.283*j/13
   if(!onRoad(s+Math.sin(t),o+Math.cos(t),.48))bushes.push([s+1.319*Math.sin(t),o+1.116*Math.cos(t),.941+.644*Math.sin(t+.49)**2,1.62])
  }
  // 교외 농지 방향 펜스 끝과 교육관 옆 낮은 식재.
  greenEdge([M(-48.139,-12.671),M(-48.79,4.32),M(-49.966,17.982)],.85)
  manhole(...M(-45.024,19.114));manhole(...M(-46.468,18.239))

  // 음악관 뒤. 북쪽 날개를 돌아 서쪽 마당까지 이어지는 포장이다.
  // 북쪽 큰길 반대편 주차가 끝나면 벽체 쪽이 좁아진다. 이용 허가와 진행 방향은 미상이다.
  const rear=gateFrame(123.6653,-183.9912,-.47153)
  const Q=(s,t)=>rear.at(-s,-t)
  const qxy=local(123.6653,-183.9912,-.47153)
  const around=(x,z)=>{
   if(x<64||x>150||z>-149||z<-220)return false
   const [s,t]=qxy(x,z)
   return s> -16.75&&s<20.584&&t> -11.92&&t<.12||
    x>87&&x<115&&z< -191.55&&z> -215.67||
    x>131&&x<144.3&&z> -180.36&&z< -153.42&&x+.5099*z<58.03
  }
  const approach12=(x,z)=>{
   if(x<57||x>151||z> -142||z< -221)return false
   const [s,t]=qxy(x,z)
   if(z< -178&&x>116&&s> -9&&s<20.43&&t> -8.43&&t< -2.272)return true
   if(x>90&&x<116&&z< -194)return true
   if(x>77&&x<139&&z< -148&&z> -179&&t>12.42&&t<31.375)return true
   if(x>130&&x<144.8&&z> -180&&z< -153.38&&x+.5099*z<58.08)return true
   return x<89.83&&x>60.19&&z> -190&&z< -167
  }
  clearBeds(around);land.paved.push(around);aprons.push(approach12)
  const bays=(path,start,n,w,base,depth,head=1)=>{
   const end=start+w*n,far=base+head*depth
   const p=[path(start,base),path(end,base),path(end,far),path(start,far)]
   addApron(p)
   const whiteLines=[[path(start,base+.059*head),path(end,base+.059*head)]]
   for(let j=0;j<=n;j++){
    const a=start+w*j
    whiteLines.push([path(a,base),path(a,far)])
    if(j===n||path===Q&&start<0&&j===0)continue
    for(const h of [.222,.781]){
     const [x,z]=path(a+w*h,far-.79*head),[u,v]=path(a+w*h+.56,far-.79*head)
     const r=-Math.atan2(v-z,u-x)
     part(x,level(x,z)+.117,z,.587,.143,.16,0x333435,r,plain)
     part(x,level(x,z)+.262,z,.102,.009,.139,0xd0a344,r,plain)
    }
   }
   seams(whiteLines,.104,.153,white)
  }
  bays(Q,-17.339,7,2.499,6.907,4.803)
  bays(Q,.614,2,2.503,6.854,4.882)
  // 주차표지와 주물 등주가 턱에 파묻히지 않도록 벽은 기둥 뒤에 붙인다.
  const hillsideRear=[Q(-17.804,12.074),Q(-17.354,12.381),Q(-1.114,12.363),Q(6.731,12.267),Q(9.686,11.639)]
  retainingEdge(hillsideRear,.698)
  for(let i=1;i<hillsideRear.length;i++){
   const [x,z]=hillsideRear[i-1],[u,v]=hillsideRear[i],p=gateFrame(x,z,Math.atan2(z-v,u-x))
   const n=Math.ceil(Math.hypot(u-x,v-z)/1.722),d=Math.hypot(u-x,v-z)/n
   for(let j=0;j<n;j++){
    const y=level(...p.at(j*d,0)),h=level(...p.at(j*d+d,0))
    stacked.wall([p.at(j*d,-.18),p.at(j*d+d,-.18),p.at(j*d+d,.18),p.at(j*d,.18)],Math.min(y,h)-.323,Math.max(y,h)+.726)
   }
  }
  addApron([Q(-20.713,7.249),Q(-19.056,.136),Q(-10.372,.143),Q(16.893,.103),Q(15.689,5.533),Q(9.32,6.273),Q(-12.432,7.229)])
  const side=(u,v)=>[105.195-.30873*u+.951154*v,-200.1046-.951154*u-.30873*v]
  // 11 N7·H076N. 모서리에서 바라보면 주차 머리선과 검은 정지턱이 계단식으로 어긋난다.
  // 흰선 모서리 넷을 기준으로 그린다. 그늘 안의 각도와 길이, 바깥 끝점은 추정이다.
  const narrowWall=(line,rise)=>{
   retainingEdge(line,rise)
   for(let i=1;i<line.length;i++){
    const [x,z]=line[i-1],[a,b]=line[i]
    const wall=gateFrame(x,z,Math.atan2(z-b,a-x))
    const n=Math.ceil(Math.hypot(x-a,z-b)/1.652),d=Math.hypot(x-a,z-b)/n
    for(let j=0;j<n;j++){
     const h=level(...wall.at(d*j,0)),k=level(...wall.at(d*j+d,0))
     stacked.wall([wall.at(d*j,-.184),wall.at(d*j+d,-.184),wall.at(d*j+d,.184),wall.at(d*j,.184)],Math.min(h,k)-.283,Math.max(h,k)+rise+.033)
    }
   }
  }
  addApron([side(-9.32,.671),side(9.446,.513),side(10.696,4.607),side(9.676,8.114),side(9.064,11.024),side(-4.626,11.099),side(-5.919,8.397),side(-8.391,5.674)])
  {
   const c=Math.cos(.534),s=Math.sin(.534),width=2.463,depth=4.687
   const gap=width/c,lines=[]
   for(let j=0;j<4;j++){
    const u=5.97-j*gap
    const slot=(a,b)=>side(u-c*a+s*b,5.797+s*a+c*b)
    lines.push([slot(0,depth),slot(0,0)],[slot(0,0),slot(width,0)])
    if(j===3)lines.push([slot(width,0),slot(width,depth)])
    for(const t of [.222,.781]){
     const [x,z]=slot(width*t,depth-.743)
     part(x,level(x,z)+.119,z,.603,.137,.154,0x363636,1.88469+.534,plain)
    }
   }
   seams(lines,.104,.153,white)
  }
  for(const s of [2.514,7.671])grate(...side(s,1.217),-.318)
  narrowWall([side(-4.995,11.439),side(6.15,11.422),side(9.429,11.373),side(9.894,9.256)],.63)
  // 끝 주차칸 밖의 녹지 경계와 주물 등. 흰 기둥의 용도는 확인되지 않는다.
  {
   const lamp=gateFrame(...side(-5.341,10.575),1.88469)
   lamp.put(0,0,.031,.245,.457,.245,0x554034,pole)
   lamp.put(0,0,.436,.113,3.634,.113,0x503b30,pole)
   for(const y of [.418,.474,3.581,4.051])lamp.put(0,0,y,.16,.049,.16,0x624d3d,pole)
   lamp.bar([-.123,0,4.016],[.541,0,4.016],.063,0x554135)
   lamp.bar([.523,0,4.038],[.523,0,3.852],.067,0x4e4438)
   lamp.put(.523,0,3.829,.247,.072,.247,0x483933,pole)
   lamp.put(.523,0,3.486,.358,.357,.358,0xe4d6ba,ball)
   standFoot(lamp,0,0,.245,.245,4.234)
  }
  const tip=(s,v)=>[98.384-.95117*s-.30873*v,-206.7634+.30873*s-.95117*v]
  addApron([tip(-8.473,.616),tip(6.393,.493),tip(8.766,4.053),tip(8.328,6.277),tip(-8.231,6.012)])
  // H089N·H088N. 나무틀 사이의 흰 선 두 개와 독립된 정지턱 두 개. 나무 바깥은 일부 선만 보인다.
  addApron([tip(-7.661,5.774),tip(2.791,5.818),tip(2.789,10.262),tip(-7.652,10.221)])
  bays(tip,-5.082,1,2.58,5.786,4.373)
  paint([tip(-6.937,5.782),tip(-6.937,9.897)],.101)
  grate(...tip(-3.336,.187),.314)
  const parking=(u,v)=>[82.967-u*.761-v*.649,-196.305+u*.649-v*.761]
  const northCurb=[tip(-3.362,10.558),tip(2.917,10.577),tip(6.871,9.502),[86.691,-204.631],parking(-4.943,4.766),parking(3.366,4.831),parking(12.997,4.697),parking(14.596,3.842)]
  // 흙에 묻히는 옹벽 끝은 반대편 나무에 못 미친다.
  for(let i=0;i<4;i++)narrowWall([tip(-4.934+.393*i,10.478+.02*i),tip(-4.541+.393*i,10.498+.02*i)],.119+i*.119)
  narrowWall(northCurb,.587)
  const stoneBox=(x,z,r,w,d)=>{
   const a=gateFrame(x,z,r)
   a.put(0,0,.026,w-.174,.136,d-.133,0x756b53,plain)
   for(const side of [-1,1]){
    a.put(side*(w-.132)/2,0,.056,.132,.178,d,0xaba99c,plain)
    a.put(0,side*(d-.141)/2,.056,w-.267,.178,.141,0x969583,plain)
   }
   standFoot(a,0,0,w,d,.247)
   standFoot(a,0,0,.292,.292,3.912)
  }
  for(const id of ['관찰음악후면1','교목437']){
   const tree=D.precision.fixtures.find(f=>f.id===id)
   stoneBox(...tree.at,.314,1.408,1.344)
  }
  // 노란 반사 띠는 나무 사이 멈춤턱에 붙인다. 주차장의 도막과 벽은 그 너머에 그리지 않는다.
  for(const u of [-4.50924,-3.06702]){
   const [x,z]=tip(u,9.369)
   part(x,level(x,z)+.264,z,.477,.011,.059,0xe7bd50,.314,plain)
  }
  // 서북쪽 두 평행 주차 구획의 돌틀과 정지턱. 바깥 벽은 돌틀과 주차선을 완전히 지난 뒤 굽어진다.
  addApron([parking(-4.39,.95),parking(2.041,2.114),parking(12.733,1.941),parking(12.733,4.453),parking(-4.39,4.453)])
  for(const [u,v] of [[-4.173,1.606],[4.426,10.814]]){
   paint([parking(u,4.292),parking(u,2.308),parking(v,2.308),parking(v,4.292)])
   for(const d of [.493,1.376]){
    const [x,z]=parking(v-.61,2.31+d)
    part(x,level(x,z)+.121,z,.161,.131,.661,0x393836,.708,plain)
    part(x,level(x,z)+.253,z,.134,.012,.331,0xcdad56,.708,plain)
   }
  }
  for(const u of [2.901,11.951]){
   const [x,z]=parking(u,3.672)
   stoneBox(x,z,.706,1.578,1.313)
   plantTrees([[x,z]])
  }
  // 동쪽 아스팔트 마당의 가장자리가 흰 외부계단 앞까지 이어진다.
  // 외부계단의 남단은 한 칸, 북단은 두 칸이다. 참·경사판 아래와 꺾이는 통로에 주차선을 넣지 않는다.
  const A12=gateFrame(133.1099,-167.7647,1.099323).at
  addApron([A12(-10.379,.189),A12(11.806,.189),A12(12.807,5.026),A12(12.313,11.396),A12(-14.503,12.147),A12(-15.776,5.345),A12(-13.436,1.973)])
  for(const [l,r,n] of [[-8.684,-6.193,1],[7.217,12.148,2]]){
   paint([A12(l,1.091),A12(r,1.091)],.104)
   for(let i=0;i<=n;i++){
    const u=lerp(l,r,i/n)
    paint([A12(u,1.091),A12(u,5.028)],.104)
   }
  }
  // Y047N·Y048N과 항공. 계단 옆은 황색 사선으로 둘러싼 소방차 전용 구역이다.
  stencil(...A12(9.186,8.436),-.471473,5.924,11.828,c=>{
   const w=2.942,h=5.895,ochre='#deb650'
   c.fillStyle=ochre
   function hatch(x,y,length,depth,n,rotation){
    c.save();c.translate(x,y);c.rotate(rotation)
    c.beginPath();c.rect(-length/2,-depth/2,length,depth);c.clip()
    for(let i=-1;i<=n;i++){
     const u=(i/n-.5)*length,t=length/(2*n),v=depth/2
     c.beginPath();c.moveTo(u-v,-v);c.lineTo(u-v+t,-v);c.lineTo(u+v+t,v);c.lineTo(u+v,v);c.fill()
    }
    c.restore()
   }
   for(const s of [-1,1]){
    hatch(s*(w-.313),0,2*h,.624,10,Math.PI/2)
    hatch(0,s*(h-.295),2*w-1.242,.589,3,0)
   }
   c.textAlign='center';c.textBaseline='middle'
   for(const s of [-1,1]){
    c.save();c.translate(0,s*3.673);c.rotate(s>0?Math.PI:0)
    c.strokeStyle=ochre;c.lineWidth=.104
    c.beginPath();c.arc(0,0,.907,0,2*Math.PI);c.stroke()
    c.beginPath();c.moveTo(-.646,-.628);c.lineTo(.64,.628);c.stroke()
    c.font='bold 90px sans-serif';c.scale(.014,.015);c.fillText('P',0,3)
    c.restore()
   }
   c.fillStyle='#f1f0e3';c.font='900 84px "Apple SD Gothic Neo",sans-serif'
   for(const [txt,v]of [['소방차',-.881],['전용',.895]]){
    c.save();c.translate(0,v);c.scale(.0157,.019)
    for(let j=0;j<txt.length;j++)c.fillText(txt[j],(j-(txt.length-1)/2)*88,6,83)
    c.restore()
   }
  },.14)
  manhole(...A12(8.592,6.694),.04)
  // 12 K0와 12 항공. 3·4번이 꺾인 차도 가운데 남는 짧은 자동 철쭉 두 줄만 걷는다.
  clearBeds((x,z)=>x>132.4&&x<134.72&&z> -150.47&&z< -147.33)
  const foyer=gateFrame(112.4304,-168.3744,-.47153),F=foyer.at
  addApron([F(-5.316,1.72),F(18.498,1.72),F(19.67,1.372),F(21.83,.543),F(23.204,2.679),F(27.673,5.424),F(27.139,7.42),F(1.035,8.395),F(-6.003,9.371)])
  addApron([F(-16.39,5.124),F(-3.106,5.13),F(-3.484,8.98),F(-12.24,11.36),F(-19.649,11.876)])
  addApron([F(-19.271,4.811),F(-28.836,4.926),F(-29.192,11.939),F(-17.677,11.944),F(-16.387,5.127)])
  for(const [j,t] of [[-21.713,9.611],[-3.52,4.611],[6.23,2.312],[17.649,2.183]])grate(...F(j,t),1.103)
  // 흰 계단의 맞은편 산 쪽 층계는 장애인 주차 옆에서 시작된다.
  const accessible=Q(-16.108,9.455)
  stencil(...accessible,-.476,2.372,2.381,c=>wheelchair(c,0,0,1.65))
  parkingSign(...Q(-17.186,11.921),-.473)
  standFoot(gateFrame(...Q(-17.186,11.921),-.473),0,0,.078,.078,1.898)
  const stair=hillside
  const accessStair=[stair.at(-1.087,4.641),stair.at(1.087,4.641),stair.at(1.087,-4.781),stair.at(-1.087,-4.781)]
  const stairZone=(x,z)=>x>140&&x<152&&z<-179&&z> -193&&inside(accessStair,x,z)
  aprons.push(stairZone);land.paved.push(stairZone);clearBeds(stairZone)
  addApron([stair.at(-1.088,4.791),stair.at(1.089,4.791),stair.at(1.089,-.073),stair.at(-1.088,-.073)])
  const flight=[]
  for(let i=0;i<14;i++){
   const v=.178-i*.338
   flight.push([[-.954,.954].flatMap((u,j)=>j?[stair.at(u,v-.359),stair.at(u,v)]:[stair.at(u,v),stair.at(u,v-.359)]),stair.y0+.226+i*.156])
  }
  // H079N. 아래 세 단의 앞면은 옅은 가로 결이 있고 아랫단은 어둡다. 윗단은 흙과 횡목이다.
  // 아래 마감의 재질과 숲으로 가려지는 지점, 위쪽 단수는 추정이다.
  cutSteps({id:12,y0:0},flight.slice(0,3),0xaca99e,0x979287)
  cutSteps({id:12,y0:0},flight.slice(3),0x897761,0x654930)
  for(let i=0;i<3;i++){
   const v=.178-i*.338,h=.226+i*.156
   for(let j=0;j<3;j++)stair.put(0,v+.001,h-.12+j*.034,1.863,.009,.009,i===0?0x686056:0x928b7d,plain)
  }
  for(let i=3;i<flight.length;i++){
   const v=.178-i*.338,h=.226+i*.156
   stair.put(0,v-.049,h-.131,1.906,.137,.103,i%2?0x654a35:0x79523c)
   for(const u of [-.763,.763])stair.put(u,v-.05,h+.006,.028,.008,.028,0x403f38,pole)
  }
  for(const u of [-.893,.893]){
   // 짧은 로프는 기둥 사이에서 조금씩 처진다. 아래쪽 회색 단의 기존 높이는 유지한다.
   for(const h of [.629,1.034])for(const [a,b] of [[0,4],[4,9],[9,13]]){
    const point=t=>[u,-lerp(a,b,t)*.34,h+lerp(a,b,t)*.156-.057*Math.sin(Math.PI*t)]
    for(let j=0;j<3;j++)stair.bar(point(j/3),point((j+1)/3),.037,0xbdb9a7)
   }
   for(const i of [0,4,9,13])stacked.wall([stair.at(u-.029,-i*.34-.031),stair.at(u+.029,-i*.34-.031),stair.at(u+.029,-i*.34+.031),stair.at(u-.029,-i*.34+.031)],stair.y0+i*.156,stair.y0+i*.156+1.169)
   for(const i of [0,4,9,13]){
    stair.put(u,-i*.34,i*.156,.103,1.169,.103,0x604d41,pole)
    stair.put(u,-i*.34,i*.156+1.167,.112,.024,.112,0x53443a,pole)
   }
  }
  for(const t of [[-14.562,11.902],[-4.164,11.905]]){
   const [x,z]=Q(...t)
   if(t[0]<-10){
    const lamp=gateFrame(x,z,-.47),bronze=0x473832
    lamp.put(0,0,.031,.233,.464,.233,bronze,pole)
    lamp.put(0,0,.451,.116,3.828,.116,bronze,pole)
    for(const y of [.376,.446,3.56,4.027])lamp.put(0,0,y,.168,.061,.168,0x675243,pole)
    lamp.bar([-.106,0,4.002],[.592,0,4.002],.052,bronze)
    lamp.bar([.569,0,4.064],[.569,0,3.845],.058,bronze)
    lamp.put(.569,0,3.801,.247,.072,.247,bronze,pole)
    lamp.put(.569,0,3.475,.358,.357,.358,0xe7daba,ball)
    lamp.put(.569,0,3.448,.114,.052,.114,0x443330,pole)
    standFoot(lamp,0,0,.233,.233,4.307)
   }
   else{
    const y=level(x,z)
    part(x,y,z,.22,3.23,.22,0x4f4840,0,pole)
    part(x,y+3.216,z,.362,.336,.362,0xe3d6ac,0,ball)
    standFoot(gateFrame(x,z,-.47),0,0,.22,.22,3.534)
   }
  }
  addApron([Q(-16.023,6.106),Q(-21.278,5.881),Q(-21.368,11.153),Q(-18.328,11.216),Q(-16.192,11.814)])
  for(let j=0;j<27;j++){
   const s=-17.34+j*.725
   bushes.push([...Q(s,13.123+.107*Math.sin(j)),.924+.283*Math.sin(j*.53),1.537,0x527235])
   if(j%2===0)bushes.push([...Q(s,13.766),1.453+.212*Math.sin(j*.37),1.85,0x435f24])
  }
  for(let j=0;j<9;j++){
   const t=1.062+.464*j
   for(const side of [-1,1])bushes.push([...stair.at(side*(1.904+.137*Math.sin(j)),-t),.799+.179*Math.cos(j),1.103,0x5d7736])
  }
  // 번호를 가진 교목과 포개지던 북쪽 숲의 자동 수목은 인근의 빈 수관으로 옮긴다.
  treesAt([[87.136,-213.416],[94,-221],[106.714,-219.48],[111.34,-213.553],[114.912,-217.886],[120.353,-209.251],[125.426,-209.643],[133.711,-204.179],[138.417,-198.623],[148.277,-198.299],[153.872,-200.577],[168.438,-220.156],[195,-222],[219.234,-213.226],[232,-205],[243,-197],[254.547,-182.227],[247.04,-165.315]])
  // 서편의 둥근 휴게마당은 붉은 보행 포장, 그 아래 곡선부는 무표시 차로.
  plaza([[79.124,-191.893],[83.161,-195.129],[84.74,-191.07],[90.812,-190.263],[91.562,-187.238],[84.982,-184.263],[87.657,-175.499],[84.319,-175.011],[79.866,-183.803]],.184)
  verge([[82.347,-181.441],[85.362,-181.947],[87.977,-174.163],[84.996,-173.672]],0xbf927a,.199)
  addApron([[88.826,-174.454],[84.25,-172.824],[77.1,-173.552],[70,-180.586],[67.77,-179.383],[75.732,-170.875],[86.745,-167.133]])
  for(const v of [-184.085,-180.212])seat(82.887+(v+184)*.348,v,1.267,2.179)
  for(const v of [-183.151,-179.474]){
   const g=gateFrame(84.476+.32*(v+183),v,.31)
   g.put(0,0,.161,.598,.89,.598,0x624832,pole)
   for(let i=0;i<9;i++)g.put(.286*Math.cos(i*.698),.286*Math.sin(i*.698),.235,.04,.795,.042,0x9b7550)
   g.put(0,0,1.047,.648,.062,.648,0x423d31,pole)
  }
  paint([[67.915,-183.594],[70.159,-185.522]],.121)
  stencil(76.538,-190.742,-2.31,1.32,3.36,c=>{
   c.beginPath();c.moveTo(0,-1.51);c.lineTo(.56,-.19);c.lineTo(.14,-.45);c.lineTo(.14,1.53);c.lineTo(-.14,1.53);c.lineTo(-.14,-.45);c.lineTo(-.56,-.19);c.fill()
  })
 }


 // Z03~06K, I211N, C30, G75. 흰 울타리 끝과 과수원길 보도 사이, 주차장의 맨 마지막 칸에 이웃한다.
 {
  const g=gateFrame(73.578,-135.112,1.442),q=g.at,angle=-.129
  const park=[q(-1.996,-2.132),q(-2.006,5.061),q(-1.386,6.434),q(-.847,6.991),q(.341,7.344),q(4.395,7.469),q(8.377,7.097),q(8.049,4.334),q(1.989,3.229),q(1.994,-1.239)]
  const dec=(x,z)=>x>68&&x<84&&z> -142&&z< -122&&inside(park,x,z)
  clearBeds(dec);land.paved.push(dec)
  const c=surface(256,256)
  c.fillStyle='#999086';c.fillRect(0,0,256,256)
  for(let i=0;i<9;i++)for(let j=0;j<9;j++){
   c.fillStyle=(2*i+3*j)%9===2?'#bb8d73':['#b8b3aa','#b0aaa5','#b1b0ac','#bfbab0'][(i*7+j*5)%4]
   c.fillRect(.43+i*256/9,.43+j*256/9,27.7,27.7)
  }
  const tiles=texture(c);tiles.wrapS=tiles.wrapT=T.RepeatWrapping
  paving(park,0xffffff,.147,tiles,(x,z)=>[(x+.129*z)/2.78,(z-.129*x)/2.78])
  const grass=[q(-1.595,-.961),q(-1.595,.958),q(1.595,.958),q(1.595,-.961)]
  paving(grass,0x949458,.171)
  for(let i=0;i<4;i++){
   const [x,z]=grass[i],[u,v]=grass[(i+1)%4]
   plainBeam([x,level(x,z)+.195,z],[u,level(u,v)+.195,v],.136,0xd0cbbf,.131)
  }
  for(const sign of [-1,1])for(const side of [-1,1]){
   const [x,z]=q(1.45*sign,side*.898)
   for(let j=0;j<7;j++){
    const a=j*2.397,t=.322*Math.sqrt(j/6),X=x+t*Math.sin(a),Z=z+t*Math.cos(a)
    ivy.push([X,Z,.654+.237*Math.sin(j*4.75)**2,.768,[0xa7b87d,0xbbcf8e,0xc0c780][j%3],.229])
   }
  }
  // 거친 돌 마구리와 얇은 금속 명판. 표제 외에 악보·가사·약력 세부는 비운다.
  g.put(0,0,-.085,2.138,.516,.551,0x938f85)
  g.put(0,0,.399,2.106,1.707,.389,0xb9b4ac)
  for(let i=0;i<23;i++){
   const l=.019+.024*Math.sin(i*.695)**2
   g.put((i-11)*.0913,.002,2.083,.108,l,.409,i%3?0xbbb7b1:0xaaa8a3)
   for(const s of [-1,1])g.put(1.035*s,.006,.393+i*.0747,l+.019,.086,.397,i%4?0xa9a49c:0x98968e)
  }
  g.put(-.317,.198,.512,1.113,1.301,.034,0xc6beb2,plain)
  g.put(.611,.211,.532,.546,.541,.05,0x9e8d71,plain)
  g.put(.611,.212,1.194,.549,.617,.053,0x4e4439,plain)
  for(let i=0;i<12;i++)g.put(.611,.237,.606+i*.0364,.412,.007,.007,0x77674f,plain)
  g.put(.611,.234,1.488,.115,.141,.044,0x6c5c49,ball)
  g.put(.611,.24,1.293,.194,.076,.033,0x635240,ball)
  plaque(g,0,.1993,1.946,1.885,.19,'琴農 金公善 과수원길 노래碑','#40382f','#b9b4ac')
  plaque(g,-.317,.219,1.667,.639,.153,'과수원 길','#4c463d','#c6beb2')
  solid.push(['과수원길 노래비',0,grass,[]])
  // 천장 없는 보행교에 이르는 두 줄 주차장. 연결교 축이 턱과 직교하지 않아 양편을 따로 끊는다.
  const lip=gateFrame(55.312,-134.67,-.122),P=lip.at
  for(const [u,v,a,b]of [[1.664,.292,20.548,.376],[-3.615,.113,-11.247,.204]]){
   const n=Math.round(Math.abs(u-a)/1.92)
   for(let i=0;i<=n;i++){
    const pt=(i,h=0)=>{const [x,z]=P(lerp(u,a,i/n),lerp(v,b,i/n));return [x,level(x,z)+h,z]}
    const [x,y,z]=pt(i)
    part(x,y-.235,z,.104,1.535,.113,0x878d8b,angle,pole)
    part(x,y+1.285,z,.123,.049,.127,0xcbd0cb,angle,pole)
    if(i<n){
     const edge=gateFrame(x,z,lip.r+(u>a?Math.PI:0))
     const A=pt(i),B=pt(i+1),L=Math.hypot(B[0]-x,B[2]-z)
     // P007K의 동편은 넓은 흰 살이다. 서편은 P020N에서 수풀 사이의 어두운 선만 보여 색과 두께는 추정했다.
     const west=u>a
     for(const h of [.311,.578,.837,1.096]){
      plainBeam(pt(i,h),pt(i+1,h),west?.069:.193,west?0x646c65:0xd7dbd8,.081)
      plainBeam(pt(i,h+(west?.036:.099)),pt(i+1,h+(west?.036:.099)),.021,west?0x919892:0xf0f0e9,.086)
     }
     plainBeam(pt(i,.048),pt(i+1,.048),.334,0xa4a59e,.262)
     standFoot(edge,L/2,0,L+.014,.136,1.336)
    }
   }
  }
  // 교대 앞 턱과 보행교 사이를 회색 석재로 마무리하고 아래쪽 통로를 남긴다.
  for(const [a,b]of [[-14.858,-3.615],[1.644,14.8]]){
   const n=Math.ceil((b-a)/1.6)
   for(let i=0;i<n;i++){
    const u=a+(b-a)*(i+.5)/n,[x,z]=P(u,-1.272)
    part(x,level(x,z)+.043,z,(b-a)/n-.009,.167,.242,0xb4b5b0,lip.r,plain)
   }
  }
  // P020·021N. 서쪽 주차열 뒤의 관목은 두 교목 밑에 있고 교대 앞에서는 끊긴다.
  greenEdge([P(-14.571,-.421),P(-10.948,-.454),P(-6.824,-.429),P(-5.485,-.406)],1.226,.585)
  // P007·008K. 동쪽 흰 울타리 앞의 보행 띠와 100번 계단 윗참은 남기고 그 뒤의 낮은 풀만 놓는다.
  greenEdge([P(3.379,1.334),P(6.631,1.536),P(9.144,1.373)],1.175,.772)
  greenEdge([P(12.717,1.462),P(15.129,1.681)],1.14,.711)
  // 2층 보행교 밑 교대는 통로의 흙을 뚫고 나온 짧은 기둥 대신 주차장 쪽에 세운다.
  for(let j=0;j<21;j++){
   const L=-10.446+j*.959,R=L+.948,at=u=>P(u,.513+.071*smooth((u+.5)/1.944))
   const [x,z]=at((L+R)*.5),h=level(...P((L+R)*.5,-.031))
   const pos=(u,height)=>{const [a,b]=at(u);return [a,level(...P(u,-.031))+height,b]}
   const a=pos(L,-1.636),b=pos(R,-1.636)
   plainBeam(a,b,3.339,j%3===1?0x999892:0xa4a39b,.192)
   plainBeam(pos(L,.027),pos(R,.027),.132,0xb9b8b1,.252)
   stacked.wall([P(L,.421),P(R,.421),P(R,.684),P(L,.684)],h-3.174,h+.092)
  }
  const board=[P(-24.933,-7.562),P(-14.893,-7.431),P(-14.923,-4.805),P(-24.093,-4.872),P(-25.632,-5.097)]
  const blocks=surface(192)
  blocks.fillStyle='#9e988f';blocks.fillRect(0,0,192,192)
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   blocks.fillStyle=(j*11+i*3)%17<2?'#c5876d':(j*5+i)%3?'#b6b1aa':'#c1bdb6'
   blocks.fillRect(i*24+.41,j*24+.41,23.2,23.2)
  }
  const walkUV=local(55.312,-134.67,lip.r)
  paving(board,0xffffff,.193,texture(blocks),(x,z)=>walkUV(x,z).map(t=>t/2.57))
  const edging=[board[0],board[1],board[2]]
  along(edging,1.017,pt=>beam(pt(0,.114),pt(.994,.114),.198,0xc0bbb1,.181))
  greenEdge([P(-24.056,-4.001),P(-18.447,-3.903),P(-15.412,-3.336)],.951,.663)
  // P020·021N. 격자 보도와 서편 첫 주차구획이 만나는 모퉁이의 은색 등주. 팔의 각도와 높이는 추정.
  {
   const lamp=gateFrame(...P(-15.374,-4.163),lip.r+1.223),silver=0xa7aeab
   lamp.put(0,0,.031,.286,.216,.286,0x989893,pole)
   lamp.put(0,0,.238,.138,2.421,.138,silver,pole)
   lamp.put(0,0,2.641,.093,1.646,.093,0xc2c7c4,pole)
   for(const h of [.271,2.616,4.089])lamp.put(0,0,h,.157,.068,.157,0x7d898b,pole)
   for(const side of [-1,1]){
    const x=.614*side
    lamp.bar([0,0,4.133],[x,0,4.197],.059,silver)
    lamp.bar([0,0,3.932],[x*.691,0,4.171],.033,silver)
    lamp.put(x,0,4.053,.072,.146,.072,silver,pole)
    lamp.put(x,0,3.935,.397,.138,.397,0x717c81,pole)
    lamp.put(x,0,3.655,.194,.191,.194,0xe6e9df,ball)
   }
   standFoot(lamp,0,0,.286,.286,4.286)
   along([board[2],P(-14.94,-1.379)],1.101,pt=>plainBeam(pt(.007,.111),pt(.991,.111),.198,0xb7b6af,.149))
  }
  // 격자 보도에서 계단 방향으로 이어지는 점형 유도 블록.
  for(let i=0;i<6;i++)for(let j=0;j<2;j++){
   const [x,z]=q(-.372+j*.293,3.829+i*.298)
   part(x,level(x,z)+.149,z,.289,.022,.291,0xd7a638,g.r,plain)
   for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)part(x+a*.076,level(x,z)+.168,z+b*.076,.038,.014,.038,0xeac05a,0,pole)
  }
 }
 // 서쪽 휴게마당과 3번 길에 세워진 어두운 주물 등. 카카오 정면의 바퀴 달린 물건은 이동식이다.
 {
  const W=(x,z,r)=>{
   const g=gateFrame(x,z,r),iron=0x464037
   g.put(0,0,-.124,.42,.634,.42,0x5f5345,pole)
   g.put(0,0,.469,.154,3.993,.154,iron,pole)
   for(const y of [.588,1.953,3.472,3.574,4.237,4.506])g.put(0,0,y,y>3.4?.296:.204,.089,y>3.4?.296:.204,iron,pole)
   g.put(.417,0,4.22,1.628,.094,.089,iron,plain)
   g.bar([.083,0,3.637],[.778,0,4.231],.043,iron)
   for(const [u,y,d]of [[.338,3.968,.231],[.597,4.086,.137],[.873,4.122,.102]]){
    for(let i=0;i<12;i++){
     const p=j=>[u+d*Math.cos(j*.523599),0,y+d*Math.sin(j*.523599)]
     g.bar(p(i),p(i+1),.021,iron)
    }
   }
   g.put(1.027,0,3.988,.069,.239,.07,iron,pole)
   g.put(1.027,0,3.891,.484,.106,.484,0x785e42,pole)
   g.put(1.027,0,3.586,.234,.217,.234,0xecdcb4,ball)
   g.put(1.027,0,3.473,.338,.071,.338,0x675b48,pole)
  }
  W(85.107,-189.656,-.312)
  W(108.492,-158.008,1.905)
  // B08N의 촬영 지점은 음악관 뒤의 두 주차열 사이. 흰 굽은 통기관과 세 개의 원형 덮개를 둔다.
  W(113.532,-199.447,-.379)
  const x=115.843,z=-198.977,y=level(x,z)
  cnueTube([x,y-.121,z],[x,y+1.523,z],.139,0xdfded7)
  cnueCurve([[x,y+1.492,z],[x,y+1.561,z],[x-.04,y+1.634,z+.044],[x-.117,y+1.653,z+.089],[x-.224,y+1.633,z+.123],[x-.277,y+1.557,z+.141],[x-.278,y+1.483,z+.144]],.069,0xe4e3de,24)
  for(const [a,b,d]of [[114.483,-198.452,.648],[115.789,-198.053,.593],[116.822,-196.809,.655]]){
   const l=level(a,b)
   part(a,l-.132,b,d,.234,d,0x5f5446,0,pole)
   part(a,l+.099,b,d-.072,.017,d-.072,0x454341,0,pole)
   for(let i=-2;i<3;i++)part(a,l+.119,b+i*.081,.418-.033*Math.abs(i),.009,.012,0x77746d,.294,plain)
  }
 }

 // 집현관 저층동 북서쪽에서 주차 통로로 꺾이는 곳
 {
  crossing(84.043,-49.678,1.91,4.772,'hump')
  const exit=(x,z)=>x>132&&x<141&&z>8.937&&z<16.287
  clearBeds(exit);land.paved.push(exit)
  verge([[134.52,11.071],[138.67,12.3],[138.212,15.057],[133.379,13.51]],0xaaa595,.114)
  // 53번 주차열 앞에서 흰 유도선이 꺾이는 곳. 남단 한 줄 중 끝 네 칸은 경차 전용이다.
  const corner=[[132.179,-5.927],[138.536,-4.908],[138.331,-1.287],[136.634,.011],[132.273,-1.529]]
  addApron(corner)
  const driveway=(x,z)=>x>131&&x<139&&z> -6&&z<1&&inside(corner,x,z)
  clearBeds(driveway);land.paved.push(driveway);aprons.push(driveway)
  for(const p of [[[131.045,-11.183],[131.759,-10.097],[132.488,-8.712],[132.869,-7.451]],[[134.191,-.748],[136.781,.203],[137.342,.744],[137.387,1.22],[136.927,2.804]]])paint(p,.112)
  grate(132.175,-1.265,-.341)
  manhole(124.815,-12.936)
  addApron([[132.39,-11.807],[137.71,-10.558],[140.273,-10.466],[140.208,-4.831],[136.338,-3.471],[134.482,-3.752],[133.049,-4.51]])
  aprons.push((x,z)=>x>57.905&&x<69.162&&z> -15.07&&z< -4.229)
  const g=gateFrame(78.8,-30.65,1.231)
  // 12번 남쪽 철망과 문짝은 A의 여섯 모서리 좌표로 그린다.
  const W=(s,d)=>g.at(s,-d)
  addApron([W(-9.882,2.929),W(11.836,2.929),W(11.836,7.217),W(-9.882,7.491)])
  for(const d of [3.243,5.614])paint([W(-9.017,d),W(11.68,d)],.123)
  for(let i=0;i<=4;i++){
   const s=lerp(-9.017,11.68,i/4)
   paint([W(s,3.243),W(s,5.614)],.117)
  }
  const bed=[W(-9.519,.388),W(11.979,.388),W(11.979,2.966),W(-9.519,2.966)]
  verge(bed,0x706748,.119)
  for(let i=0;i<24;i++){
   const [x,z]=W(-9.173+i*.892,2.963)
   part(x,level(x,z)+.033,z,.891,.203,.166,0xbdbeb3,g.r)
   if(i%4===2)bushes.push([...W(-9.173+i*.892,1.592),1.165+.117*Math.cos(i),1.8+.165*Math.sin(i),0x526834])
  }
  // 서쪽 흰 난간 바깥의 휠체어 주차 칸과 사선 여유 폭. 앞쪽 마당에 빈 길을 남긴다.
  const wall=gateFrame(108.253,9.254,-.3386345),a=gateFrame(...wall.at(-44.687,-8.142),wall.r),q=a.at
  streetLight(29.221,20.917,-1.846)
  for(let j=0;j<3;j++){
   const g=gateFrame(...q(-1.631+j*.891,-3.051),a.r)
   for(const [w,z,h,c]of [[.216,.045,.132,0x4d4340],[.094,.178,.662,0xb8542b],[.101,.452,.073,0xeae1cd],[.101,.657,.075,0xeae1cd]])g.put(0,0,z,w,h,w,c,pole)
   standFoot(g,0,0,.14,.14,.838)
  }
  addApron([q(-2.417,-2.91),q(1.865,-2.91),q(1.865,3.515),q(-2.417,3.552)])
  for(const u of [-1.832,-.776,1.796])paint([q(u,-2.473),q(u,2.487)],.12)
  for(const v of [-2.473,2.487])paint([q(-1.83,v),q(1.796,v)],.12)
  for(let i=0;i<7;i++)paint([q(-1.832,-1.885+i*.701),q(-.78,-2.468+i*.701)],.111)
  stencil(...q(.431,.063),a.r,2.281,2.296,c=>wheelchair(c,0,0,1.735))
  stencil(...q(.316,2.487),a.r,.556,.549,c=>{
   c.fillRect(-.278,-.261,.556,.529)
   c.fillStyle='#43464b';c.fillRect(-.226,-.206,.451,.411)
   wheelchair(c,0,0,.372)
  })
  // 장애인면의 앞뒤 경계는 선과 같은 높이의 아스팔트다.
  grate(...q(1.941,-2.017),a.r)
  // 노출된 배기통은 마주 보는 두 열의 서쪽 막음 끝에 있다. 외통과 덮개, 나선 방향의 좁은 빗살.
  const [vx,vz]=[105.46,-28.6],vy=level(vx,vz),vw=.427
  part(vx,vy+.027,vz,.926,.134,.926,0x757978,0,pole)
  part(vx,vy+.151,vz,.795,1.192,.795,0x888e8d,0,pole)
  for(let i=0;i<9;i++)part(vx,vy+.168+i*.144,vz,.866,.052,.866,i%3?0xb2b4b0:0x9ca3a4,0,pole)
  for(let i=0;i<24;i++){
   const loc=t=>[vx+vw*Math.sin(i*Math.PI/12+.365*t),vy+1.313+t*.364,vz+vw*Math.cos(i*Math.PI/12+.365*t)]
   plainBeam(loc(0),loc(1),.049,0x9ca6a8,.077)
  }
  part(vx,vy+1.301,vz,.783,.347,.783,0x6d7170,0,pole)
  part(vx,vy+1.665,vz,.84,.093,.84,0xacaeac,0,pole)
  part(vx,vy+1.758,vz,.528,.039,.528,0xbec1bb,0,pole)
  solid.push(['집현관 주차장 원통',0,Array.from({length:14},(_,i)=>[vx+.452*Math.sin(Math.PI*i/7),vz+.452*Math.cos(Math.PI*i/7)]),[]])
  addApron([[73.258,-48.847],[77.675,-52.808],[81.991,-53.093],[87.098,-51.226],[102.641,-46.039],[107.571,-40.372],[105.941,-35.392],[101.144,-41.03],[82.056,-47.61],[76.519,-45.324]])
  paint([[76.216,-51.681],[78.463,-52.653],[81.21,-52.767],[84.562,-51.804]],.115)
  paint([[83.481,-47.621],[90.346,-45.195],[96.875,-42.907],[99.612,-41.874]],.117)
  // 53번 후면 순환로에서 확인한 두 방향 화살표
  for(const [x,z,r] of [[107.741,-34.789,2.694],[127.143,-27.915,1.229]]){

   stencil(x,z,r,1.36,3.7,c=>{
    c.beginPath()
    for(const [a,b]of [[0,-1.73],[.6,-.31],[.16,-.6],[.16,1.6],[-.16,1.6],[-.16,-.6],[-.6,-.31]])c.lineTo(a,b)
    c.fill()
   })
  }
  // 유리현관 건너 사면의 교목들은 집현관 남동쪽 원장에 따로 기록한다.
  treesAt([[65.754,-36.054],[67,-42]])
  greenEdge([[63.417,-21.662],[67.003,-30.61],[70.716,-41.668]],.714)
  // N0에서 북쪽 망 바로 앞은 주차 구획이다. H249K·H252N의 관목은 서측 원뿔형 수목과 차도 사이에 있다.
  const tennisGarden=gateFrame(21.6,97,-.5055).at
  greenEdge([tennisGarden(-22.96,-15.682),tennisGarden(-22.761,-7.317),tennisGarden(-23.061,.931)],.681,.812)
  for(const [u,v,w,h]of [[-28.929,-.846,2.473,3.098],[-24.681,-7.767,2.583,3.571],[-25.052,-17.043,2.863,3.862],[-18.135,-21.377,2.546,3.118],[-13.183,-21.803,3.099,3.446]]){
   const [x,z]=tennisGarden(u,v)
   if(!onLane(x,z,-1,.49))extraTrees.push([x,z,0,{kind:'tree',shape:'round',height:h,width:w,trunk:.128,angle:v*3,lean:1,color:'#aeb67b'}])
  }
 }
 // 9 항공·W34N·W38N. 박물관 뒤 가림판은 창고 앞에서 한 번 끊긴다.
 // 얕은 박공과 아치 덮개의 바닥을 구분한다. 가림판의 존치 기간과 안쪽 용도는 미확인.
 {
  const panels=[
   [[-148.8,-109],[-144.5,-129],[-142.12,-140.52],[-138.65,-144.743],[-135.27,-145.989],[-129.934,-145.193]],
   [[-126.7,-145.02],[-125.34,-149.26],[-122.86,-150.33],[-118.73,-149.58],[-113.5,-147.47]]
  ]
  for(const screen of panels){
   along(screen,1.45,(pt,r,len,i)=>{
    const [x,y,z]=pt(.5)
    part(x,y-.21,z,len+.014,2.69,.084,0xc0c5c8,r,plain)
    for(let j=0;j<5;j++){
     const [u,v,k]=pt(j/5)
     part(u,v-.12,k,.048,2.6,.116,0xa1a9ad,r,plain)
    }
    if(i%4===1)part(x,y-.05,z,.092,2.62,.188,rail,r)
   })
   for(let i=1;i<screen.length;i++){
    const [x,z]=screen[i-1],[a,b]=screen[i],m=gateFrame(x,z,Math.atan2(z-b,a-x))
    const d=Math.hypot(a-x,b-z),low=level(x,z),high=level(a,b)
    stacked.wall([m.at(0,-.061),m.at(d,-.061),m.at(d,.061),m.at(0,.061)],Math.min(low,high)-.31,Math.max(low,high)+2.48)
   }
  }
  // 창고의 소박한 세로 골과 맞배 자락. 아래 공간은 보이지 않아 개방하지 않는다.
  const shed=gateFrame(-131.945,-149.76,.212),box=[shed.at(-4.246,-2.235),shed.at(4.246,-2.235),shed.at(4.246,2.235),shed.at(-4.246,2.235)]
  const H=Math.max(...box.map(([x,z])=>level(x,z)-shed.y0))+3.014
  const low=Math.min(...box.map(([x,z])=>level(x,z)-shed.y0))-.271
  shed.put(0,0,low,8.492,H-low,4.47,0xc7c5ba,plain)
  solid.push(['박물관 뒤 창고',0,box,[]])
  const peaks=new T.ExtrudeGeometry(new T.Shape([new T.Vector2(-.5,-.5),new T.Vector2(.5,-.5),new T.Vector2(0,.5)]),{depth:1,bevelEnabled:false})
  peaks.translate(0,0,-.5)
  shed.put(0,0,H-.03,4.468,.69,8.489,0xd2d2c7,peaks,Math.PI/2)
  for(const side of [-1,1]){
   shed.bar([0,side*2.39,H-.043],[0,0,H+.694],.097,0x5e8391,8.872)
   shed.bar([side*4.415,2.39,H-.048],[side*4.415,0,H+.7],.086,0x607079)
   shed.bar([side*4.415,-2.39,H-.048],[side*4.415,0,H+.7],.086,0x607079)
  }
  shed.put(0,0,H+.701,8.913,.046,.128,0x7c9ca5,plain)
  for(let i=-12;i<=12;i++)shed.put(i*.338,2.248,.082,.042,H-.094,.051,0xb3b2a8,plain)
  // W34N의 정면에 보이는 밝은 기둥과 둥근 청회색 지붕. 나무 뒤편과 안쪽 칸 수는 추정.
  const canopy=gateFrame(-121.13,-153.3,-.322268)
  const top=3.289+Math.max(...[-1,1].flatMap(d=>[-1,1].map(s=>level(...canopy.at(2.592*d,2.337*s))-canopy.y0)))
  const arc=(u,j,h=0)=>[u,2.679*Math.sin(j*.185)/Math.sin(.74),top+2.74*(Math.cos(j*.185)-Math.cos(.74))+h]
  for(let i=-4;i<4;i++)canopy.bar(arc(0,i),arc(0,i+1),.068,0x738793,5.612)
  for(const u of [-2.592,-1.296,0,1.296,2.592]){
   for(let i=-4;i<4;i++)canopy.bar(arc(u,i,.049),arc(u,i+1,.049),.053,0xacaea7)
   if(Math.abs(u)===1.296)continue
   for(const v of [-2.337,2.337]){
    canopy.put(u,v,-.536,.085,top+.687,.085,0xa9acaa,plain)
    standFoot(canopy,u,v,.094,.094,top+.105)
   }
  }
  for(const v of [-2.337,2.337])canopy.put(0,v,top+.144,5.328,.083,.072,0x9c9e9b,plain)
  const canopyBase=[canopy.at(-2.851,-2.561),canopy.at(2.851,-2.561),canopy.at(2.851,2.561),canopy.at(-2.851,2.561)]
  const curb=D.areas[10][1],startAt=curb[0],endAt=curb[curb.length-1]
  const yard=[[-129.866,-145.101],[-128.349,-146.862],[-126.464,-147.395],startAt,startAt.map((v,i)=>v+(endAt[i]-v)*.492),[-130.066,-144.523]]
  const bare=(x,z)=>x< -125&&x> -139&&z< -145&&z> -155&&inside(box,x,z)
  clearBeds(bare);land.paved.push(bare)
  asphaltPatch(yard)
  paving(canopyBase,0x858888,.115)
  // 9 항공, W37N. 뒤 주차선의 긴 변은 벽에서 1.4~1.6m 떨어진 좁은 녹지를 따라간다.
  const rear=gateFrame(-120.5128,-148.0568,-.322268).at
  const green=[rear(10.734,17.322),rear(42.256,16.407),rear(42.256,17.668),rear(10.734,18.629)]
  verge(green,0x8f925b,.158)
  const boundary=[rear(11.29,17.251),rear(42.237,16.35),rear(45.846,16.309),rear(46.568,16.113)]
  along(boundary,.972,(pt,r,len,i)=>{
   const [x,h,z]=pt(.5)
   part(x,h+.039,z,len-.008,.139,.136,i%3?0xb6b3a9:0xaaa598,r,plain)
  })
  // 양쪽 짧은 황색선은 양옆의 흰 실선과 가로지르지 않게 열 끝에서 꺾는다.
  paint([rear(10.955,15.431),rear(10.955,13.429),rear(10.51,13.13),rear(8.71,12.843)],.13,yellow)
  paint([rear(46.281,15.708),rear(46.281,14.141),rear(46.851,13.706),rear(50.762,13.642)],.14,yellow)
  // 석우홀 7번면 앞. 항공에 보이는 폭까지만 마당을 올리고 북쪽 차량 통행은 설정하지 않는다.
  addApron([rear(14.672,-26.132),rear(19.214,-26.132),rear(18.915,-11.611),rear(17.923,-11.407),rear(17.945,-2.331),rear(18.841,-1.799),rear(19.049,5.789),rear(14.655,5.783)])
  addApron([rear(18.948,3.672),rear(23.482,3.649),rear(23.464,4.827),rear(27.284,4.847),rear(27.514,5.371),rear(19.058,5.408)])
  grate(...rear(18.595,3.915),-.322268)
  grate(...rear(46.556,15.362),-.322268)
  const g=gateFrame(-109.6,-111.6,-.292842)
  const q=g.at
  // 정면 목책과 반대편에만 평행 주차. 밝은 곳에서 축제용 차단판처럼 보이던 중앙 연석을 없앤다.
  const pad=[q(-6.651,5.846),q(18.851,5.853),q(18.82,8.467),q(-6.642,8.457)]
  asphaltPatch(pad)
  aprons.push((x,z)=>x< -90&&x> -129&&z< -95&&z> -116&&inside([q(-7.42,5.421),q(20,5.428),q(19.773,8.81),q(-7.84,8.676)],x,z))
  // 박물03·W32N. 49번 측구 바깥의 네 면. 안쪽 입구와 가까운 쪽 표식 위치는 수관에 가려 추정이다.
  for(let i=0;i<=4;i++)ribbon([q(-6.52+6.29*i,6.268),q(-6.52+6.29*i,8.392)],.129,.126,white,model,false)
  ribbon([q(-6.52,6.268),q(18.64,6.268)],.127,.126,white,model,false)
  stencil(...q(-3.375,7.341),g.r-Math.PI/2,1.897,1.873,c=>wheelchair(c,0,0,1.536),.132)
  manhole(...q(-12.684,6.658))
  grate(...q(-7.518,6.652),g.r+Math.PI/2)
  for(const s of [-7.34,19.84])streetLight(...q(s,8.661),g.r)
  // W35~37N. 제어함 두 개는 동측 벽에 붙어 있다. 계단 앞 잔디와 후면 주차열 쪽에는 둥근 쌍등이 선다.
  for(const [x,z,r,h]of [[-85.912,-102.613,1.279,5.239],[-94.43123,-121.2566,-.29284,4.722]]){
   const a=gateFrame(x,z,r),metal=0x777571
   a.put(0,0,.012,.236,.198,.236,0x99968e,pole)
   a.put(0,0,.187,.168,.513,.168,0x858682,pole)
   a.put(0,0,.567,.104,h-.514,.104,metal,pole)
   standFoot(a,0,0,.303,.303,h)
   if(x> -90){
    a.put(.119,0,1.527,.167,.319,.202,0x9d9c95,plain)
    a.put(.204,0,1.544,.013,.279,.162,0x838787,plain)
   }
   for(const side of [-1,1]){
    const top=x> -90&&side<0?h-.432:h
    for(let j=0;j<7;j++){
     const p=i=>[side*(.554-.521*Math.cos(i*Math.PI/14)),0,top-.341+.487*Math.sin(i*Math.PI/14)]
     a.bar(p(j),p(j+1),.036,metal)
    }
    const u=side*.554
    a.put(u,0,top+.023,.042,.133,.046,metal,pole)
    a.put(u,0,top-.009,.533,.057,.525,0x62665f,pole)
    a.put(u,0,top+.038,.437,.049,.438,0x777872,pole)
    a.put(u,0,top-.263,.206,.176,.205,0xe0dac1,ball)
   }
  }
  // 동측 잔디에서 확인되는 작은 전정목. 앞 열은 보행로에서 떨어지고 뒤 열은 계단 양쪽에 있다.
  const east=gateFrame(-87.85,-111.75,1.2786)
  for(const [u,v,h]of [[-7.335,.341,.779],[-7.013,5.407,.552],[-3.531,5.49,.553],[.361,5.713,.518],[4.159,5.612,1.288],[6.374,6.351,.814]]){
   const [x,z]=east.at(u,v)
   part(x,level(x,z)+h*.283,z,h*.742,h*.524,h*.731,0x607237,0,ball)
  }
  // B07N. 입구 왼쪽 생울타리 바깥의 바퀴 고정용 삼각틀
  const rack=gateFrame(-132.183,-110.129,1.271)
  for(let j=-2;j<=2;j++){
   const t=.598*j
   rack.bar([t,-.457,.696],[t,.389,.354],.039,0x525951)
   rack.put(t,.389,.01,.042,.366,.042,0x525951)
   rack.put(t,-.457,.008,.042,.691,.042,0x525951)
   rack.bar([t,-.457,.146],[t,.391,.12],.035,0x525951)
  }
  for(const h of [.29,.701])rack.put(0,-.454,h,2.461,.039,.043,0x555e59)
  greenEdge([[-132.973,-109.042],[-132.094,-111.621]],.633)
  for(let i=0;i<8;i++)petals.push([...q(15.811+i*.514,8.941),.821,1.367,0xd94a79])
  // W34N·39N과 @−65,−138 K0. 흰 화살표는 박물관 뒤에서 서쪽으로 향한다.
  paint([rear(8.701,10.105),rear(4.321,9.511)],.239)
  for(const b of [-1,1])paint([rear(5.683,9.693+b*.711),rear(4.321,9.511)],.231)

 }


 // 학생회관과 목련관 사이의 짙은 포장로. 양옆은 화단과 수목이 덮는 쉼터로 남긴다.
 {
  const az=-Math.PI*28.1/180,H=gateFrame(20.76,181.19,az).at
  const U=gateFrame(-38.65,166.95,-.57352),A=(u,v)=>U.at(u,-v)
  const B=gateFrame(-23.9815,131.1616,2.64393),S=(u,v)=>B.at(u,-v)
  // 목련관 정면 주차칸과 동쪽 회전 구간을 잇고 서쪽 연결로의 석주와 턱을 분리한다.
  addApron([H(-19.05,-17.62),H(-6.173,-18.083),H(1.247,-18.812),H(1.162,-10.479),H(-5.817,-9.441),H(-11.368,-2.445),H(-17.526,-1.221),H(-17.468,-7.733),H(-19.78,-9.563)])
  addApron([H(28.74,-20.931),H(35.982,-20.872),H(38.349,-15.441),H(38.474,-6.984),H(36.531,-1.347),H(32.377,-1.636),H(32.073,-14.366),H(28.288,-16.552)])
  addApron([H(31.776,-5.156),H(39.216,-4.717),H(40.985,-1.845),H(40.953,34.793),H(35.281,34.904),H(29.84,36.543),H(29.161,4.384),H(29.291,-3.055),H(31.776,-3.061)])
  addApron([[39.007,217.888],[37.654,227.312],[33.092,233.623],[26.66,231.855],[23.711,227.949],[26.911,225.177],[30.271,223.161],[33.483,219.119]])
  addApron([[-34.062,3.594],[-35.17,2.966],[-38.957,2.926],[-42.383,2.772],[-41.67,7.015],[-39.594,8.189],[-37.089,10.039],[-34.467,9.16],[-32.072,6.376]].map(p=>S(...p)))
  const small=[H(-18.347,-5.764),H(-13.494,-5.777),H(-13.523,-.937),H(-18.332,-.936)]
  paving(small,0x706f6d,.191)
  for(const p of [[small[0],small[3]],[small[1],small[2]],[small[0],small[1]],[small[2],small[3]],[H(-15.927,-5.774),H(-15.94,-.937)]])ribbon(p,.12,.219,0xedeae2,model,false)
  // Y012K. 초등학교 옆문에서 세 개의 어두운 원기둥 사이를 통과한다.
  for(const u of [-35.279,-36.613,-38.019]){
   const [x,z]=S(u,.641),h=level(x,z)
   part(x,h-.093,z,.317,.604,.317,0x767574,B.r,pole)
   part(x,h+.51,z,.319,.039,.319,0x96958f,B.r,pole)
   stacked.wall(Array.from({length:12},(_,i)=>S(u+.166*Math.cos(i*Math.PI/6),.641+.166*Math.sin(i*Math.PI/6))),h-.1,h+.553)
  }
  grate(...S(-39.312,4.031),B.r+Math.PI/2)
  // Y010·012·052K. 별관 모서리에서 세 석주를 지나면 오른편에 닫힌 학교 옆문이 있다.
  {
   const C=gateFrame(...S(-41.951,1.327),B.r-Math.PI/2),gate=C.at
   const flanks=[[-2.282,.664,1.836],[2.253,1.106,2.067]]
   for(const [u,w,h]of flanks){
    C.put(u,0,-.148,w,h+.148,.791,0xb7b6ae)
    C.put(u,0,h-.137,w+.125,.188,.913,0xaaa99d)
    C.put(u,0,h+.032,w+.041,.073,.827,0xbfbeb2)
    for(let i=1;i<h/.344;i++)C.put(u,0,i*.344,w+.007,.017,.816,0x908f87)
    if(u>0)C.put(u,-.411,1.148,w*.735,.332,.049,0x525354)
   }
   const dark=0x34473e
   for(const u of [-1.817,-.103,1.603])C.put(u,0,.026,.088,1.654,.109,dark)
   for(let i=0;i<28;i++)C.put(-1.777+.124*i,0,.203,.028,1.397,.042,0x47634d)
   for(const y of [.148,.732,1.592])C.put(-.106,0,y,3.454,.076,.096,dark)
   stacked.wall([gate(-2.61,-.228),gate(2.743,-.228),gate(2.743,.228),gate(-2.61,.228)],C.y0-.251,C.y0+1.817)
   const apron=[S(-42.027,-1.232),S(-38.673,-.419),S(-37.355,1.182),S(-36.942,5.384),S(-41.927,4.394)]
   const c=surface(256)
   c.fillStyle='#847d71';c.fillRect(0,0,256,256)
   for(let i=0;i<16;i++)for(let j=0;j<16;j++){
    c.fillStyle=(i*17+j*3)%19<2?'#b89179':(i*31+j*45)%11<5?'#9c9a92':'#a9a8a1'
    c.fillRect(i*16,j*16,15.693,15.671)
   }
   const uv=local(...gate(0,0),C.r)
   cnueTiles.push({p:apron,c,h:.059,first:true,uv:(x,z)=>uv(x,z).map(v=>v/4.294)})
   reservePaving(apron)
   for(let j=0;j<7;j++){
    const [x,z]=S(-39.236-.419*Math.sin(j*.529),-1.178-j*.693)
    petals.push([x,z,.732+.228*Math.sin(j),1.136,0xb75f99])
   }
   railRun([S(-41.963,-1.128),S(-43.466,-1.548),S(-46.08,-3.221)],1.724,.043,dark,true)
   const light=gateFrame(...S(-39.027,-.512),B.r)
   light.put(0,0,0,.097,3.187,.097,0x815438,pole)
   light.put(0,0,3.119,.294,.095,.294,0x544535,pole)
   light.put(0,0,3.321,.157,.181,.157,0xe5cf99,ball)
  }
  // 회관 앞 정면 아케이드에는 주차선을 긋지 않는다. 서쪽 카페와 반대편에만 직각 주차면이 있다.
  addApron([A(-30.548,14.513),A(-25.301,15.927),A(-21.651,14.529),A(-20.742,4.415),A(-25.608,.253),A(-30.442,.058)])
  // Y001·002K, W52K와 항공. 꺾인 창 앞 사선 두 칸은 카페 모서리에서 직각으로 꺾인다.
  const cuts=[[[-25.572,1.976],[-28.236,5.969]],[[-23.542,3.387],[-26.198,7.386]],[[-21.508,4.803],[-24.172,8.814]],[[-28.236,5.969],[-24.172,8.814]],[[-21.5,4.803],[-21.522,9.893]],[[-19.157,4.871],[-19.184,9.923]],[[-21.522,9.893],[-16.746,9.948]]]
  seams(cuts.map(line=>line.map(p=>A(...p))),.098,.187,0xefece2)
  stencil(...A(-15.136,7.691),U.r+Math.PI,2.833,2.921,c=>wheelchair(c,0,0,1.882),.241)
  addApron([[-25.266,13.525],[-17.054,13.839],[8.026,13.237],[8.073,17.92],[10.345,18.788],[12.264,18.135],[14.455,17.956],[14.411,13.632],[10.931,9.135],[-.544,5.813],[-14.119,6.831],[-21.518,4.798]].map(p=>A(...p)))
  // Y003·006·007K. 탄력 있는 사각 턱과 낮은 구형 관목이 끝나는 곳은 길을 비운다.
  const edge=[[11.998,18.763],[13.315,18.379],[15.691,18.338],[19.242,18.237],[21.934,18.22],[25.469,17.903],[26.224,17.992]].map(p=>A(...p))
  for(let i=1;i<edge.length;i++){
   const v=([x,z])=>[x,level(x,z)+.163,z]
   plainBeam(v(edge[i-1]),v(edge[i]),.159,0xbdb7a9,.152)
  }
  for(const [u,v,h]of [[-3.523,19.734,.981],[2.881,19.361,.831],[7.115,19.061,.956],[12.717,19.638,.861],[14.977,19.074,.718],[17.129,19.057,.803],[19.194,19.132,.699],[21.648,18.964,.814],[24.122,18.841,.823]])
   bushes.push([...A(u,v),h,1.338,0x90a85d])
  manhole(...A(9.757,12.733),.058)
  addApron([A(24.547,18.013),A(30.112,18.812),A(30.518,10.859),A(26.981,8.917),A(26.672,12.511),A(24.441,13.086)])
  addApron([A(22.534,-11.308),A(27.467,-11.014),A(30.541,-13.086),A(29.394,-16.115),A(22.107,-17.187),A(18.776,-16.781),A(18.739,-11.164)])
  // 별관과 본관 사이의 화단은 접근 포장 양쪽으로 끊긴다.
  addApron([[-48.846,121.582],[-45.438,122.181],[-41.104,124.055],[-38.217,127.31],[-40.068,129.981],[-44.581,129.245],[-46.915,130.843],[-48.604,128.937]])
  addApron([[-17.131,91.128],[-3.152,98.876],[-3.787,107.706],[-10.178,105.641],[-15.764,107.872],[-19.667,106.017],[-18.785,101.013],[-13.694,95.352]])
  addApron([[-25.913,83.466],[-22.696,78.548],[-19.116,82.653],[-15.108,86.446],[-16.749,90.627],[-21.451,88.748]])
  // 삼거리 차양은 정차 면과 옆 차로를 구분한다.
  const aw=gateFrame(-15.75,89.7,-2.058)
  for(const u of [-3.213,3.181])grate(...aw.at(u,-2.99),aw.r)
  grate(-48.193,130.946,-.46)
  // 홍익23 4쪽의 네 나무틀과 W107·109·110K에서 이어지는 서쪽 수목열. 옛 나무는 벤치 뒤의 관목과 분리한다.
  const treeLine=[[-28.854,8.598],[-24.012,8.679],[-19.075,8.776],[-14.944,8.85],[-8.073,8.834],[-3.016,8.889],[2.542,9.037],[8.036,9.178],[13.694,9.246]]
  for(const [i,[s,v]]of treeLine.entries()){
   const [x,z]=S(s,v),t=gateFrame(x,z,B.r-.015)
   t.put(0,0,.192,.961,.028,.961,0x6a634d)
   for(const a of [-.487,.487]){
    t.put(a,0,.198,.084,.047,1.058,0xb1afa1)
    t.put(0,a,.198,.893,.047,.084,0xb1afa1)
   }
   for(let r=-4;r<=4;r++)t.put(r*.096,0,.221,.013,.012,.879,0x585548)
   const h=[11.164,12.879,11.938,12.198,10.428,11.816,11.133,10.764,10.101][i]
   extraTrees.push([x,z,0,{kind:'tree',shape:'round',height:h,width:4.633+.697*Math.cos(i),trunk:.274+.047*Math.sin(2*i),angle:76+5*i,lean:1.524*Math.sin(i),color:'#caddab'}])
  }

  // I047K·M08K·Z17·Z18. 벽돌 바닥은 통로 한쪽에만 깐다. 석재 의자는 양편 경사가 다르다.
  function campusShade(x,z,r,lite=false){
   const g=gateFrame(x,z,r),a=g.at,w=lite?2.02:2.396,d=lite?2.129:2.31
   const P=[a(-w,-d),a(w,-d),a(w,d),a(-w,d)]
   paving(P,0x9e5b4b,.197)
   const grid=[]
   for(let i=-6;i<=6;i++)grid.push([a(-w,d*i/7),a(w,d*i/7)])
   for(let i=-7;i<=7;i++)grid.push([a(i*w/8,-d),a(i*w/8,d)])
   seams(grid,.012,.208,0xb37c63)
   for(const u of [-.5,0,.5])for(const v of [-.5714,0,.5714]){
    const b=w*u,h=d*v
    paving([a(b-.15,h-.161),a(b+.15,h-.161),a(b+.15,h+.161),a(b-.15,h+.161)],(u||v)?0xd4b594:0x775145,.214)
   }
   const h=g.y0,pt=(u,v,b)=>{const [a,z]=g.at(u,v);return [a,h+b,z]}
   const post=w-.219
   g.put(post,0,-.485,.092,3.593,.095,0x62432e,pole)
   g.put(post,0,.231,.188,.194,.194,0x62503d,pole)
   cnueCurve([pt(post,0,3),pt(post-.016,0,3.163),pt(post-.14,0,3.268),pt(post-.309,0,3.298),pt(.218,0,3.313),pt(0,0,3.192),pt(0,0,3.028)],.045,0x563727,28,10)
   g.put(0,0,3.017,.139,.14,.139,0x664738,pole)
   const p=[]
   for(let i=0;i<8;i++){
    const e=(j,t)=>{
     const b=j*Math.PI/4,scale=(lite?1.849:1.966)*t*(1-.061*Math.sin(4*b)**2)
     return pt(scale*Math.cos(b),scale*Math.sin(b),3.061-.578*t-.163*Math.sin(t*2.72)-.106*Math.sin(Math.PI*j)**2*t)
    }
    for(let k=0;k<5;k++)for(let t=0;t<4;t++){
     const a=i+k/5,b=a+.2,l=t/4
     p.push(...e(a,l),...e(a,l+.25),...e(b,l+.25))
     if(t)p.push(...e(a,l),...e(b,l+.25),...e(b,l))
    }
    for(let j=0;j<4;j++)cnueTube(e(i,j/4),e(i,(j+1)/4),.021,0x735444)
   }
   const mesh=new T.BufferGeometry()
   mesh.setAttribute('position',new T.Float32BufferAttribute(p,3));mesh.computeVertexNormals()
   const shade=new T.Mesh(mesh,new T.MeshStandardMaterial({color:lite?0xb86250:0xd58468,side:T.DoubleSide,roughness:.89}))
   shade.castShadow=shade.receiveShadow=true;model.add(shade)
   for(const side of [-1,1]){
    const [X,Z]=a(0,side*1.574),t=gateFrame(X,Z,r)
    t.put(0,0,.564,1.88,.166,.441,0xc3bbab)
    for(const u of [-.681,.681])t.put(u,0,.168,.25,.404,.372,0xbcb6ac)
    for(const u of [-.914,.914])t.put(u,0,.571,.041,.152,.454,0xb4ada2)
   }
   if(lite)for(const [w,t,y,col]of [[.643,.096,.204,0x978c7b],[.271,.567,.287,0xaba08e],[1.012,.109,.837,0xb4ab98]])g.put(0,0,y,w,t,w,col,pole)
   for(const s of [-1,1])greenEdge([a(-w*.784,s*(d+.127)),a(w*.76,s*(d+.127))],.544,.692)
  }
  // Y049·050K. 목련관 앞의 차양은 화단 한쪽 지주에서 팔이 굽어 나온 사각 지붕이다.
  // 맞은편 쉼터와 개수가 다르다. 뒤쪽 적갈색 지붕의 골조는 보이지 않아 앞쪽을 참고했다.
  function magnoliaShade(u,v,front){
   const g=gateFrame(...H(u,v),az),q=g.at,h=g.y0
   const a=front?2.519:1.973,b=front?2.365:1.883
   const pt=(s,t,y)=>{const [x,z]=q(s,t);return [x,h+y,z]}
   const ground=surface(512)
   ground.fillStyle='#8c5a48';ground.fillRect(0,0,512,512)
   for(let j=0;j<24;j++)for(let i=0;i<24;i++){
    const x=i*512/24,y=j*512/24
    const d=(Math.cos(i*178.7+j*389.42)+1)*.5
    ground.fillStyle=(j+2)%6===0&&i%6===0?'#d09b79':(i+j*2)%53===0?'#864838':d<.32?'#984c3a':d>.6?'#ac5d4c':'#a35542'
    ground.fillRect(x+.453,y+.412,20.67,20.701)
   }
   const P=[q(-a-.392,-b-.469),q(a+.244,-b-.469),q(a+.244,b+.476),q(-a-.721,b+.476)]
   const uv=local(g.at(0,0)[0],g.at(0,0)[1],az)
   cnueTiles.push({p:P,c:ground,h:.068,first:true,uv:(x,z)=>{const [s,t]=uv(x,z);return [s/5.186,t/5.186]}})
   reservePaving(P)
   const y=front?3.248:3.055,post= -a+.268,steel=0x624434,red=0xb35f4a
   g.put(post,0,-.053,.098,y+.182,.098,steel,pole)
   g.put(post,0,.162,.184,.177,.184,steel,pole)
   cnueCurve([pt(post,0,y-.127),pt(post+.009,0,y+.103),pt(post+.121,0,y+.226),pt(post+.376,0,y+.241),pt(-.361,0,y+.241),pt(-.112,0,y+.201),pt(0,0,y+.042),pt(0,0,y)],.047,steel,18,7)
   const verts=[],rod=(x,z)=>pt(a*x,b*z,y-.626*Math.max(Math.abs(x),Math.abs(z))-.124*Math.abs(x*z))
   // 네 면을 천막 살대에 맞춰 휘고 모서리는 따로 당긴다.
   for(let i=0;i<4;i++){
    const corners=[[-1,-1],[1,-1],[1,1],[-1,1]],p=corners[i],q=corners[(i+1)%4]
    const at=(x,t)=>rod(t*lerp(p[0],q[0],x),t*lerp(p[1],q[1],x))
    for(let j=0;j<8;j++){
     verts.push(...at(0,0),...at(j/8,1),...at((j+1)/8,1))
     g.bar([a*lerp(p[0],q[0],j/8),b*lerp(p[1],q[1],j/8),at(j/8,1)[1]-h-.019],[a*lerp(p[0],q[0],(j+1)/8),b*lerp(p[1],q[1],(j+1)/8),at((j+1)/8,1)[1]-h-.019],.048,red,.031)
    }
    for(const t of [0,.5])beam(pt(0,0,y-.025),at(t,1),.031,steel)
   }
   const cover=new T.BufferGeometry()
   cover.setAttribute('position',new T.Float32BufferAttribute(verts,3));cover.computeVertexNormals()
   const mesh=new T.Mesh(cover,new T.MeshStandardMaterial({color:0xd68167,roughness:.98,side:T.DoubleSide}))
   mesh.receiveShadow=mesh.castShadow=true;model.add(mesh)
   const block=(u,v,w,d,y0)=>{
    const [X,Z]=q(u,v),h=level(X,Z)
    part(X,h+.108,Z,w,y0,d,0xaca89e,az,plain)
    part(X,h+y0+.103,Z,w+.022,.038,d+.022,0xc0bcb0,az,plain)
    stacked.wall([q(u-w/2,v-d/2),q(u+w/2,v-d/2),q(u+w/2,v+d/2),q(u-w/2,v+d/2)],h,h+y0+.141)
   }
   for(const s of [-1,1])block(-.025,s*(b-.364),1.743,.481,.448)
   if(front){
    block(1.889,-1.245,.464,1.321,.452)
    block(-2.981,.635,.434,.441,.421)
   }
   const [x,z]=q(post,0)
   stacked.wall([q(post-.079,-.079),q(post+.079,-.079),q(post+.079,.079),q(post-.079,.079)],level(x,z),h+y)
  }
  magnoliaShade(-22.469,-6.248,true)
  magnoliaShade(-21.278,31.866,false)
  for(const [s,t]of [[-22.961,15.216],[-2.434,14.548]])campusShade(...S(s,t),-.521,true)
  // W86N·Y051N. 보도 위의 둥근 수목틀과 황갈색 띠를 같은 표면에 둔다.
  const plaza14=[[-24.326,.417],[-21.369,.059],[-19.869,.035],[-18.794,-.27],[-18.276,24.889],[-18.702,34.886],[-21.819,36.277],[-24.123,32.651]].map(p=>H(...p))
  const pattern=surface(512),inv=local(20.76,181.19,az)
  pattern.fillStyle='#98806e';pattern.fillRect(0,0,512,512)
  for(let i=0;i<24;i++)for(let j=0;j<24;j++){
   const b=Math.cos(i*16.61+j*19.42)
   pattern.fillStyle=i%12<2||j%12<2?(b>0?'#b08066':'#b7907c'):b<-.6?'#c7b7a1':b>.4?'#c7b292':'#cdbda6'
   pattern.fillRect(i*512/24,j*512/24,20.721,20.728)
  }
  reservePaving(plaza14)
  cnueTiles.push({p:plaza14,c:pattern,h:.063,first:true,uv:(x,z)=>inv(x,z).map(q=>q/5.172)})
  for(const id of [17,20,18,19,13,14]){
   const [x,z]=D.precision.fixtures.find(v=>v.id==='관찰목련쉼터'+id).at
   const radius=id===17||id===20?.616:.723
   const knob=t=>[x+radius*Math.cos(t),z+radius*Math.sin(t)]
   const p=Array.from({length:24},(_,j)=>knob(Math.PI*j/12))
   cnueCrossings.push({p,color:0x63543c,base:.157})
   for(let j=0;j<24;j++){
    const a=p[j],b=p[(j+1)%24]
    plainBeam([a[0],level(...a)+.192,a[1]],[b[0],level(...b)+.192,b[1]],.116,0xa09a8d,.116)
   }
  }
  for(const [u,v]of [[-18.651,3.229],[-19.396,14.377],[-19.332,25.781]]){
   const pole14=gateFrame(...H(u,v),az)
   pole14.put(0,0,.088,.239,.356,.239,0x494541,pole)
   pole14.put(0,0,.412,.117,3.471,.117,0x484340,pole)
   pole14.put(0,0,3.682,.376,.177,.376,0x484340,pole)
   pole14.put(0,0,3.899,.21,.218,.21,0xece2c5,ball)
   const [x,z]=pole14.at(0,0)
   stacked.wall([H(u-.066,v-.066),H(u+.066,v-.066),H(u+.066,v+.066),H(u-.066,v+.066)],level(x,z),level(x,z)+3.87)
  }
  for(const [m,n] of [[-13.711,-9.037],[-3.355,2.618],[5.993,14.759],[15.34,25.238],[25.29,29.932]]){
   const start=-24.234-.083*m,finish=-24.234-.083*n
   greenEdge([H(start,m),H(finish,n)],.792,.679)
   const k=Math.ceil((n-m)/.619)
   for(let j=0;j<k;j++)petals.push([...H(lerp(start,finish,j/k)-.441,lerp(m,n,j/k)),.719+.043*Math.cos(j),1.037,[0xb24974,0xd578a6,0xbb5279][j%3]])
  }
  // 낮은 석재 말뚝과 학생회관 쪽의 화단. 긴 가로수 길에서 쉼터로 갈라진다.
  for(const [x,z]of [[...H(-19.832,-8.188)],[...H(-19.814,-4.598)],[-19.62,147.656],[-16.93,147.269]]){
   const g=gateFrame(x,z,-.536)
   g.put(0,0,.049,.278,.464,.279,0x9e9587)
   g.put(0,0,.501,.284,.068,.285,0xc4bfb7)
  }
  // 수목과 낮은 관목을 사이에 둔 회관 쪽 산책로. 두 석재 말뚝 사이로 좁은 길이 이어진다.
  const foot=[[16.625,11.473],[14.061,10.134],[8.025,10.198],[4.585,11.362],[.858,11.672],[-6.072,11.583],[-10.851,11.035],[-12.482,10.958],[-14.685,11.427],[-16.929,12.879],[-19.643,13.701],[-25.391,13.605],[-29.568,12.431],[-34.563,10.028],[-34.47,12.23],[-30.292,14.625],[-24.554,15.972],[-19.358,16.03],[-15.985,14.921],[-12.575,13.123],[-8.616,13.493],[-5.285,13.811],[.277,14.071],[4.484,13.574],[8.366,12.321],[13.898,12.191],[15.554,13.079]].map(q=>S(...q))
  paving(foot,0xb6937e,.144)
  clearBeds((x,z)=>inside(foot,x,z));land.paved.push((x,z)=>x<3&&x>-48&&z>127&&z<161&&inside(foot,x,z))
  for(const [s,v]of [[12.769,11.987],[7.671,12.268],[2.176,13.536],[-17.713,13.507],[-27.528,13.408]]){
   const g=gateFrame(...S(s,v),-.51)
   g.put(0,0,.56,1.923,.188,.488,0xc4bba6)
   for(const u of [-.697,.697])g.put(u,0,-.116,.219,.677,.411,0xb8ab97)
   stacked.wall([g.at(-.956,-.233),g.at(.956,-.233),g.at(.956,.233),g.at(-.956,.233)],g.y0-.06,g.y0+.741)
  }
  for(const [a,b]of [[[15.306,10.531],[7.973,10.838]],[[7.933,10.845],[3.577,11.815]],[[3.392,11.771],[-3.182,11.643]],[[-3.259,11.603],[-10.314,10.719]],[[-14.587,10.392],[-18.114,10.137]],[[-18.133,10.151],[-28.054,9.949]]])greenEdge([S(...a),S(...b)],.824,.66)
  // 경계의 얕은 화단과 평철 망. 초등학교 유리 계단실은 교외 건물이라 포함하지 않는다.
  // 학교 쪽 경계는 별관 뒤에서 테니스장 보도를 따라간다. 수관 아래의 굴곡과 뒤쪽 끝은 추정이다.
  const courtSide=gateFrame(21.6,97,-.5055).at
  const fence=[[18.047,150.329],[20.536,146.509],[22.712,140.918],[25.11,135.359],
   courtSide(22.19,22.113),courtSide(22.224,8.063),courtSide(21.831,-4.751),courtSide(21.663,-18.943)]
  for(let j=1;j<fence.length;j++){
   const [x,z]=fence[j-1],[a,b]=fence[j],d=Math.hypot(a-x,b-z),u=(z-b)*.053/d,v=(a-x)*.053/d
   stacked.wall([[x-u,z-v],[a-u,b-v],[a+u,b+v],[x+u,z+v]],Math.min(level(x,z),level(a,b))-.216,Math.max(level(x,z),level(a,b))+1.993)
  }
  greenEdge([courtSide(21.063,28.544),courtSide(21.172,14.774),courtSide(21.026,1.324)],.693,.814)
  railRun(fence,1.926,.058,0x446652,true)
  railRun([[18.047,150.329],[26.113,154.871],[35.168,159.554],[47.776,166.022],[57.244,171.118]],1.238,.038,0x476254,true)
  greenEdge([[18.706,151.435],[46.224,165.826],[56.338,171.916]],.878)
  // H228~230K·W109K의 배수구와 동쪽 선홈통 옆 측구. 화단 속 둥근 덮개와 아스팔트의 덮개를 구별한다.
  for(const [u,v]of [[-8.379,1.842],[-26.524,1.843]])manhole(...S(u,v),.068)
  for(const [u,v]of [[-20.24,.681],[-32.531,.702]])grate(...S(u,v),B.r+Math.PI/2,true)
  for(const [u,v]of [[-31.384,3.744],[-2.35,4.103],[-17.235,7.074],[9.819,4.175]])grate(...S(u,v),B.r+Math.PI/2)
  grate(...S(-8.686,7.241),B.r)
  for(const [u,v]of [[-5.592,2.611],[-20.474,1.273],[18.548,3.066]]){
   const g=gateFrame(...S(u,v),B.r)
   for(const [y,h,w,c]of [[0,.343,.21,0x864e32],[.32,2.198,.084,0x985a39],[2.492,.12,.171,0x67402f],[2.589,.254,.211,0xefe2c6],[2.826,.086,.292,0x8b5741],[2.917,.115,.15,0x774932],[3.013,.15,.056,0xa7774b]])g.put(0,0,y,w,h,w,c,pole)
   for(const s of [-.095,.095])g.put(s,0,2.593,.014,.264,.028,0x704431)
  }
  // 화단이 옛 산책로를 계속 따라가지 않도록 원형 나무틀과 차양, 석주 사이를 비운다.
  for(const [a,b,h] of [[H(-23.44,-10.345),H(-20.482,-10.412),.631],[H(-17.485,1.552),H(-14.72,1.509),.712],[H(-17.534,7.432),H(-14.71,7.741),.674],[H(-17.674,15.687),H(-14.818,15.837),.766],[S(-38.633,-2.873),S(-38.973,-16.417),.772],[H(-25.234,22.231),H(-25.897,30.122),.681]]){
   greenEdge([a,b],h,.497)
   for(let i=0;i<10;i++){
    const x=lerp(a[0],b[0],i/10),z=lerp(a[1],b[1],i/10)
    if(!onLane(x,z,-1,.393))petals.push([x,z+.119,h+.082+.133*Math.cos(i),.882,[0xb34e8d,0xc05a9b,0xda7bac][i%3]])
   }
  }
  for(const [u,v,h] of [[-17.198,6.389,.955],[-21.29,-2.249,.821],[-21.414,-10.477,1.121],[-17.775,20.413,1.35],[-17.327,20.917,1.238]]){
   const [x,z]=H(u,v)
   bushes.push([x,z,h,h*1.251,0x89a75d])
  }
  clearBeds((x,z)=>{
   if(x< -19||z<130||x>17||z>204)return false
   const [u,v]=inv(x,z)
   if(u> -25.476&&u< -19.553&&v> -9.221&&v< -3.381)return true
   if(u> -23.849&&u< -18.503&&v>28.925&&v<34.586)return true
   if(u> -24.192&&u< -18.294&&v>1.454&&v<28.949)return true
   const dx=x+23.9815,dz=z-131.1616,s=dx*Math.cos(B.r)-dz*Math.sin(B.r),t=dx*Math.sin(B.r)+dz*Math.cos(B.r)
   return s> -42.012&&s< -34.522&&t> -5.238&&t<.301
  })
  // 후면 곡면의 안뜰. 아스팔트와 벽 사이 얕은 식재, 낮은 경계석
  const rim=[[12.91,204.23],[17.273,206.519],[22.212,208.117],[27.617,207.898],[33.298,205.912],[37.95,202.347],[41.428,197.616],[43.889,193.264]]
  greenEdge(rim,.691,.817)
  for(let i=1;i<rim.length;i++){
   const a=rim[i-1],b=rim[i]
   const e=([x,z])=>[x,level(x,z)+.163,z]
   plainBeam(e(a),e(b),.152,0xb9b4a5,.143)
  }
  // Y049·050K와 W86N. 차양을 지나는 옛 화단 끝을 좌석 옆과 포장 동편에 잇는다.
  greenEdge([H(-25.641,-16.489),H(-25.321,-12.657),H(-25.372,-9.613)],.74)
  greenEdge([H(-17.824,2.317),H(-17.882,5.96)],.63)
  greenEdge([H(-17.827,16.446),H(-17.684,19.923),H(-17.995,24.491)],.84)
  // 거치대는 학생회관의 동쪽 날개 앞에 녹색 지붕과 함께 배치한다.
  streetLight(-21.412,156.351,-1.788)
  // 목련관 앞 두 개의 구부러진 등대. 찻길 쪽은 둥근 유백 덮개이다.
  for(const [x,z]of [[13.717,165.409],[-4.552,188.531]]){
   const g=gateFrame(x,z,-.537)
   g.put(0,0,.022,.237,.381,.237,0x737a7a,pole)
   g.put(0,0,.37,.109,3.633,.109,0x555957,pole)
   const q=(u,y)=>[g.at(u,0)[0],g.y0+y,g.at(u,0)[1]]
   cnueCurve([q(0,3.851),q(-.041,4.091),q(-.201,4.198),q(-.778,4.194),q(-.908,4.082),q(-.919,3.937)],.047,0x555957)
   g.put(-.919,0,3.849,.361,.127,.361,0x4e524d,pole)
   g.put(-.919,0,3.558,.218,.205,.218,0xe8e3d5,ball)
  }
  parkingSign(58.43,198.31,-1.109)
  for(const p of [[[6.441,147.469],[8.369,144.041],[14.533,133.239]],[[2.008,146.806],[-5.903,142.272]],[[19.601,167.012],[27.736,169.15],[30.734,170.274]]])greenEdge(p,.623,.755)
 }
 // 남학생동 앞 낮은 벽. 포장 무늬 중심과 담 바깥쪽 통로가 일치하는 반원이다.
 {
  const at=(i,d=10.714)=>{
   const t=(178-i*2.788)*Math.PI/180
   return [160.244+d*Math.cos(t),124.568+d*Math.sin(t)]
  }
  const vec=([x,z],y)=>[x,y,z]
  const arc=Array.from({length:47},(_,i)=>at(i))
  const F=songFront
  // SB01N·SB02N. 마지막 녹색 주차칸 옆 낮은 담부터 보행로 건너편의 높은 등받이까지 이어진다.
  const start=[[84.485,1.245],[84.499,5.465],[84.651,6.086],[85.227,6.438],[85.774,6.912],[86.596,7.943],[87.685,8.983],[88.846,9.93]].map(a=>F(...a))
  const edge=[...start,...arc],top=7.683
  const deck=[...edge,F(104.281,-3.996),F(98.761,-2.881),F(92.397,-1.731),F(90.422,.566)]
  // 맨 위 한 겹만 벽돌로 깐다. 동심원은 줄눈이 원호 방향을 따른다.
  const bond=surface(512),tints=['#bc7d5f','#ad6a52','#c38465','#af7152','#bc745c']
  bond.fillStyle='#976b56';bond.fillRect(0,0,512,512)
  for(let j=0;j<16;j++)for(let i=-1;i<8;i++){
   bond.fillStyle=tints[(i*17+j*j+3*i*j+405)%5]
   bond.fillRect(64*i+32*(j%2)+.91,32*j+.95,62.31,30.11)
  }
  const blockTexture=texture(bond)
  cutSteps({y0:0},[[deck,top]],0xffffff,0x955d49,blockTexture)
  const outer=[F(84.049,9.174),F(85.469,11.619),...Array.from({length:47},(_,i)=>at(i,14.226)),[177.037,127.678],[169.746,124.057],F(94.547,-3.871),F(90.422,.267),F(84.463,1.071),F(84.443,6.179)]
  // 바깥 벽돌길과 차양 아래 줄눈을 보행 43번과 같은 높이로 깐다.
  const court=(x,z)=>x>143&&x<179&&z>110&&z<142&&inside(outer,x,z)
  clearBeds(court);land.paved.push(court)
  const wall=(A,B,high)=>{
   const dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz)
   const at=(k,d,h)=>[A[0]+dx*k-dz*d/L,h,A[1]+dz*k+dx*d/L]
   const band=(d,h,t,w,c)=>plainBeam(at(0,d,h),at(1,d,h),t,c,w)
   const up=high?top+.516:top+.016,w=high?.341:.182
   const base=Math.min(level(...A),level(...B))-.141
   band(0,(up+base)*.5,up-base,w,0x94553e)
   band(0,up+.025,.053,w+.068,0xbd8766)
   const n=Math.round(L/.227)
   for(let h=up-.079,j=0;h>base+.17;h-=.079,j++){
    band(0,h,.007,w+.012,0xc09477)
    for(let i=0;i<n;i++){
     const k=(i+(j%2?.5:0))/n
     const [x,y,z]=at(k,0,h)
     part(x,y+.003,z,.007,.073,w+.01,0xb38769,-Math.atan2(dz,dx))
    }
   }
   const p=[at(0,-w/2-.021,0),at(1,-w/2-.021,0),at(1,w/2+.021,0),at(0,w/2+.021,0)]
   stacked.wall(p.map(([x,,z])=>[x,z]),base,up+.053)
  }
  for(let i=0;i<start.length+40;i++)wall(edge[i],edge[i+1],i>=start.length+13)
  for(let i=0;i<46;i++){
   for(const [d,w,c]of [[3.879,.181,0x976048],[4.216,.362,0xca946f],[6.911,.693,0xd1ad87],[9.959,.136,0xe1bc95]]){
    const a=at(i,d),b=at(i+1,d)
    plainBeam(vec(a,top+.008),vec(b,top+.008),.016,c,w)
   }
  }
  // 돌담이 끊긴 곳에서 두 낮은 단을 지나 마당으로 들어간다. 원호 안쪽과 바깥쪽은 같은 접점을 쓴다.
  const steps=[]
  for(let i=0;i<2;i++){
   const d=10.71+i*.394
   const section=[...Array.from({length:7},(_,k)=>at(40+k,d)),...Array.from({length:7},(_,k)=>at(46-k,d+.399))]
   steps.push([section,top-.142*(i+1)])
  }
  cutSteps({y0:0},steps,0xc49a7c,0xa6603f)
  addApron([F(83.708,6.254),F(84.392,6.225),...start.slice(2),arc[0],F(89.98,11.696),F(85.909,11.979),F(83.687,11.572)])
  const g=gateFrame(167.883,136.021,.438)
  const floor=[g.at(-5.557,-1.91),g.at(5.557,-1.91),g.at(5.557,2.07),g.at(-5.557,2.07)]
  const strip=[F(80.962,-.382),F(91.598,-.73),F(91.589,.964),F(84.399,1.281),F(80.965,1.38)]
  const slab=[F(94.871,-6.337),F(104.222,-6.764),F(107.477,-4.891),F(107.199,1.417),F(95.223,2.479)]
  const patches=[outer,floor,strip,slab]
  cnueTiles.push({patches,h:0,map:blockTexture,uv:(x,z)=>[(x-147.1)/2.217,(z-118.037)/2.217],first:true})
  for(const part of [floor,slab,strip])reservePaving(part)
  // 사진에서 세 봉우리가 서로 연결된다. 처마와 중앙부의 오목한 흰 천을 거치대 위까지 늘인다.
  const f=(u,v,h)=>vec(g.at(u,v),g.y0+h)
  const pos=[]
  for(let k=0;k<3;k++){
   const C=3.266*(k-1),W=1.633
   const pt=(u,v)=>{
    const t=Math.max(Math.abs(u),Math.abs(v)),diagonal=Math.min(Math.abs(u),Math.abs(v))
    return f(C+W*u,1.698*v,2.668+1.295*(1-t)**1.608+.241*diagonal**2)
   }
   for(let i=-5;i<5;i++)for(let j=-5;j<5;j++){
    const a=pt(i/5,j/5),b=pt((i+1)/5,j/5),c=pt(i/5,(j+1)/5),d=pt((i+1)/5,(j+1)/5)
    pos.push(...a,...b,...d,...a,...d,...c)
   }
   for(const s of [-1,1]){
    for(const edge of k?[1]:[-1,1]){
     const x=C+edge*W
     plainBeam(f(x,1.698*s,.048),f(x,1.698*s,3.248),.073,0xe4e4dc)
     plainBeam(f(x,1.698*s,2.169),f(x,1.037*s,2.769),.047,0xbcbfbb)
    }
    for(let j=0;j<10;j++)plainBeam(pt(j/5-1,s),pt(j/5-.8,s),.053,0xe6e4db)
   }
   const [x,z]=g.at(C,0)
   part(x,g.y0+3.9,z,.047,.277,.047,0xb3b7b4,0,pole)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.computeVertexNormals()
  const membrane=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xece9dc,roughness:.81,side:T.DoubleSide}))
  membrane.castShadow=membrane.receiveShadow=true;model.add(membrane)
  // H030N·SB03N. 덮개 아래 바깥쪽 긴 나무 좌판, 수량과 판재 간격은 가림에 따른 추정이다.
  for(const u of [-3.266,0,3.266]){
   for(const s of [-.867,.867]){
    g.put(u+s,1.277,.126,.076,.491,.483,0x413a34)
    g.put(u+s,1.277,.56,.089,.092,.561,0x4e4235)
   }
   for(let i=-2;i<=2;i++)g.put(u,1.277+i*.107,.628,2.177,.068,.098,[0x844d35,0x875136,0x754533][(i+2)%3])
   standFoot(g,u,1.277,2.183,.528,.684)
  }
  for(const u of [-4.899,-1.633,1.633,4.899])for(const v of [-1.698,1.698])standFoot(g,u,v,.086,.086,3.248)
  // 같은 구도에 보이는 낮은 돌과 원통 받침 위 회색 석조물은 별개다. 가려진 뒷면·작품명·정확한 치수는 미확인.
  {
   const g=gateFrame(...F(84.403,11.973),songAngle)
   g.put(0,0,.044,.589,.464,.56,0xbcb6a7)
   g.put(0,0,.508,.554,.019,.534,0xc9c4b6)
   standFoot(g,0,0,.592,.568,.533)
  }
  {
   const g=gateFrame(...F(84.581,13.688),songAngle-Math.PI/2-.282)
   g.put(0,0,-.082,.837,1.026,.837,0x928b81,pole)
   g.put(0,0,.893,.969,.106,.969,0x877d73,pole)
   const ellipse=(x,y,w,h,r,n)=>Array.from({length:n},(_,i)=>{
    const a=Math.PI*2*i/n,X=w*Math.cos(a),Y=h*Math.sin(a)
    return [x+X*Math.cos(r)-Y*Math.sin(r),y+X*Math.sin(r)+Y*Math.cos(r)]
   })
   const holes=[ellipse(-.278,1.728,.308,.272,.514,25),ellipse(.324,1.635,.134,.319,-.637,22)]
   g.shape(ellipse(0,1.591,.932,.646,.161,38),{holes,depth:.493,skin:new T.MeshStandardMaterial({color:0x867c70,roughness:.88}),bevel:.079})
   standFoot(g,0,0,1.792,.666,2.244)
  }
  // 흰 철망 주변 나무 여섯 주는 수관별로 등록했다. 사진에서 유난히 키가 낮은 울타리는 교목 안쪽이다.
  greenEdge([[152.472,137.328],[156.311,140.294],[162.114,141.668]],.731,.911)
  for(const [a,b,h]of [[180.941,123.88,.577],[178.537,126.708,.619],[174.93,132.227,.816],[176.567,135.261,.771]]){
   for(let j=0;j<5;j++)bushes.push([a+.904*Math.cos(j*1.4),b+.691*Math.sin(j*1.4),h+.073*Math.sin(j),1.145,0x92ad72])
  }
  // SB03N의 흰 울타리를 따라 식재한다. 원형 벽돌길이 휘는 곳은 낮은 가지도 포장 밖에 남긴다.
  greenEdge([[143.132,119.717],[145.352,128.311],[148.554,133.114],[150.29,134.937],[153.418,137.109],[155.772,138.638]],1.07)
  // 17과 @157,91 항공, E6-8~10 양사와 H024·033·035K, H029N.
  // 외솔길19번길의 굽은 콘크리트와 안쪽 짧은 통로를 한 겹으로 연결한다.
  {
   const road=[[201.991,116.991],[197.879,116.613],[193.287,117.567],[188.579,118.498],[182.141,124.871],[179.588,127.666],[178.371,136.863],[177.217,143.896],[176.119,149.878],[175.21,155.104],[173.763,155.508],[170.375,155.937],[169.418,155.832],[170.095,156.469],[174.591,158.629],[175.758,161.343],[176.645,164.492],[180.649,163.775],[179.599,157.921],[180.077,154.884],[182.119,143.048],[184.081,129.561],[187.685,125.882],[189.618,126.55],[190.353,123.929],[192.402,121.537],[194.63,119.888],[201.815,118.951]]
   const spur=[[169.418,155.832],[167.714,154.124],[165.462,148.818],[163.345,143.936],[165.272,143.191],[167.266,147.777],[169.167,149.946],[173.067,149.296],[174.76,154.883],[173.763,155.508],[170.375,155.937]]
   const westRail=[[145.213,134.104],[150.697,140.832],[163.345,143.936],[165.462,148.818],[167.714,154.124],[169.418,155.832],[170.375,155.937]]
   const eastRail=[[173.763,155.508],[175.21,155.104],[176.119,149.878],[177.217,143.896],[178.371,136.863],[179.588,127.666],[182.141,124.871],[188.579,118.498],[193.287,117.567],[197.879,116.613]]
   const aggregate=surface(256)
   aggregate.fillStyle='#c2bbaa';aggregate.fillRect(0,0,256,256)
   let seed17=817
   const pick=()=>((seed17=Math.imul(seed17,1664525)+1013904223>>>0)/4294967296)
   for(let i=0;i<9172;i++){
    aggregate.fillStyle=i%2?'#8a817959':'#f5f2ec79'
    aggregate.fillRect(pick()*256,pick()*256,.717+2.21*pick(),1.34+1.83*pick())
   }
   const map=texture(aggregate),uv=(x,z)=>[x/3.72,z/3.72]
   for(const p of [road,spur])paving(p,0xffffff,.087,map,uv)
   // 흰 격자는 얇은 철선의 개별 박스를 늘리지 않고, 경간별 철주와 두 경간짜리 아치만 입체로 남긴다.
   const lattice=surface(384,256)
   lattice.clearRect(0,0,384,256)
   lattice.fillStyle='#f6f5eb'
   for(let j=0;j<=14;j++)lattice.fillRect(j*384/14-1.18,0,2.61,256)
   for(let j=0;j<=8;j++)lattice.fillRect(0,32*j-1.31,384,2.81)
   const mesh=[],index=[],coords=[]
   for(const wire of [westRail,eastRail]){
    let across=0
    for(let j=1;j<wire.length;j++){
     const [x,z]=wire[j-1],[a,b]=wire[j],len=Math.hypot(x-a,z-b),n=Math.max(1,Math.round(len/1.924))
     const dx=(b-z)*.094/len,dz=(x-a)*.094/len
     for(let i=0;i<n;i++,across++){
      const point=(t,h=0)=>{
       const X=lerp(x,a,(i+t)/n),Z=lerp(z,b,(i+t)/n)
       return [X,level(X,Z)+h,Z]
      }
      const [X,y,Z]=point(0),[U,Y,V]=point(1)
      plainBeam(point(0,.064),point(1,.064),.409,0x78766b,.184)
      plainBeam(point(0,.241),point(1,.241),.073,0x858479,.203)
      for(const t of j===wire.length-1&&i===n-1?[0,1]:[0]){
       const [x,y,z]=point(t)
       part(x,y+.264,z,.086,1.138,.086,0xe8e9e4)
       part(x,y+.247,z,.148,.057,.143,0xdadbd5)
       part(x,y+1.395,z,.107,.044,.107,0xf7f7ef)
       part(x,y+1.438,z,.083,.016,.083,0xdedfd8)
      }
      for(const h of [.341,1.331])plainBeam(point(0,h),point(1,h),.028,0xebeee7)
      const arc=t=>point(t,.456+.506*Math.sin(((across%2+t)*.5)*Math.PI))
      for(let k=0;k<7;k++)plainBeam(arc(k/7),arc((k+1)/7),.052,0xf0f1ec,.037)
      const first=mesh.length/3
      mesh.push(...point(0,.34),...point(1,.34),...point(1,1.33),...point(0,1.33))
      coords.push(0,0,1,0,1,1,0,1)
      index.push(first,first+1,first+2,first,first+2,first+3)
      stacked.wall([[X+dx,Z+dz],[U+dx,V+dz],[U-dx,V-dz],[X-dx,Z-dz]],Math.min(y,Y)-.211,Math.max(y,Y)+1.431)
     }
    }
   }
   const sheet=new T.BufferGeometry()
   sheet.setAttribute('position',new T.Float32BufferAttribute(mesh,3));sheet.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
   sheet.setIndex(index);sheet.computeVertexNormals()
   const steel=new T.Mesh(sheet,new T.MeshStandardMaterial({map:texture(lattice),roughness:.754,side:T.DoubleSide,alphaTest:.307}))
   steel.name='외솔길19번길의 백색 격자 철망';steel.receiveShadow=true;model.add(steel)
   // 기단 모서리 두 나무 옆 관목과 계단 바깥쪽 낮은 관목. 높은 자갈 바닥은 17동에서 만든다.
   for(const [x,z,h,w]of [[185.548,119.046,.644,1.414],[186.332,119.385,.796,1.293],[187.716,117.169,.564,1.104],[187.829,118.353,.636,1.218],[187.893,116.225,.763,1.371],[181.896,123.876,.467,.669],[181.317,124.569,.426,.676],[178.535,127.117,.543,.927]]){
    bushes.push([x,z,h,w,0x77934e])
   }
   // 정면 굽이와 남쪽 전주의 위치는 도로·담장 이격을 우선해 맞췄다. 전선 처짐과 함 치수는 추정이다.
   const mains=[]
   for(const [x,z,r,box] of [[185.929,120.524,.779,true],[177.697,136.857,1.429,false]]){
    const g=gateFrame(x,z,r)
    g.put(0,0,-.136,.243,9.271,.243,0x888981,pole)
    g.put(0,0,9.124,.183,.567,.183,0x737571,pole)
    for(const h of [6.671,7.322,8.861]){
     g.put(0,0,h,.269,.097,.269,0x4e5354,pole)
     g.put(0,0,h+.038,1.164,.075,.058,0x6c7473,plain)
     for(const u of [-.487,.487])g.put(u,0,h+.109,.079,.099,.079,0x848986,pole)
    }
    if(box){
     g.put(0,.168,2.725,.334,.569,.214,0xc8bf9f)
     g.put(0,.271,2.761,.294,.492,.034,0xcdcaad)
     for(const h of [2.617,3.395])g.put(0,0,h,.261,.028,.261,0x696a61,pole)
    }else{
     for(let j=0;j<8;j++)g.put(0,0,.566+j*.134,.254,.134,.254,j%2?0x4b4b3d:0xe0c035,pole)
    }
    standFoot(g,0,0,.269,.269,9.612)
    mains.push(g)
   }
   for(const [u,h]of [[-.487,9.062],[.487,9.062],[.487,7.525]]){
    const line=mains.map(g=>{const [x,z]=g.at(u,0);return [x,g.y0+h,z]})
    const pt=t=>line[0].map((v,i)=>lerp(v,line[1][i],t)-(i===1?1.312*t*(1-t):0))
    for(let i=0;i<9;i++)plainBeam(pt(i/9),pt((i+1)/9),.018,0x393834)
   }
   // @157,91 N3 및 H029N. 아동센터 모서리 한 곳과 청색 지붕 남쪽 작은 덮개 둘.
   manhole(189.464,119.758,-.017)
   for(const [x,z]of [[176.39,160.743],[177.048,160.677]]){
    const y=level(x,z)
    part(x,y+.092,z,.468,.021,.468,0x605d53,0,pole)
    part(x,y+.113,z,.397,.016,.397,0x8c8575,0,pole)
    for(let i=-2;i<=2;i++)part(x,y+.131,z,.314-.041*Math.abs(i),.008,.017,0x615f54,.177,plain)
   }
   grate(176.98,155.651,-.156)
   // 청색 비가림은 흰 막구조와 별개다. 항공의 청색 외곽과 E6-8K·17 K5의 격자판을 기준으로 둔다.
   const cover=gateFrame(171.853,152.411,.238)
   const P=(u,v,h)=>{const [x,z]=cover.at(u,v);return [x,cover.y0+h,z]}
   const base=[[-1.767,-2.264],[1.767,-2.264],[1.767,2.264],[-1.767,2.264]].map(q=>cover.at(...q))
   // 중앙은 양쪽이 트여 있다. 목재 격자판과 양 끝 및 가운데 기둥만 보행을 막는다.
   paving(base,0xffffff,.087,map,uv)
   const ridge=t=>2.183+.39*(1-(t/2.337)**2)
   for(const k of [-1,1]){
    standFoot(cover,0,k*2.251,3.567,.107,ridge(2.251))
    standFoot(cover,k*1.747,0,.093,.086,ridge(0))
    for(const i of [-1,0,1]){
     const v=i*2.251
     cover.put(k*1.747,v,-.393,.091,ridge(v)+.384,.087,0xacafaa)
     cover.put(k*1.747,v,ridge(v)-.126,.129,.105,.14,0x828981)
    }
    cover.put(0,k*2.251,2.111,3.539,.087,.087,0x9ca39d)
    for(let i=0;i<23;i++)cover.put((i-11)*.147,k*2.251,.163,.133,.921,.067,0x885336)
    for(const i of [-2,-1,0,1,2])cover.put(i*.861,k*2.251,.121,.064,2.124,.085,0xc1c8c6)
    for(const h of [.127,1.072,2.032])cover.put(0,k*2.251,h,3.508,.067,.079,0xc1c6c0)
    for(let i=0;i<4;i++)for(let j=-4;j<=4;j++)for(const dir of [-1,1]){
     const u=(i-1.5)*.861+j*.198
     const lo=Math.max(-.413,-.423-j*.198),hi=Math.min(.413,.423-j*.198)
     if(hi>lo)plainBeam(P(u+lo,k*2.251,1.578+dir*lo),P(u+hi,k*2.251,1.578+dir*hi),.041,0x885034,.047)
    }
   }
   for(let i=0;i<14;i++){
    const a=-2.337+4.674*i/14,b=-2.337+4.674*(i+1)/14
    cover.bar([0,a,ridge(a)],[0,b,ridge(b)],.046,0x53749b,3.728)
    for(const u of [-1.838,-.617,.617,1.838])cover.bar([u,a,ridge(a)+.025],[u,b,ridge(b)+.025],.071,0xb5bdc4)
   }
  }


  // 18 N5와 17 N6. 장애인 주차 안내판은 왼쪽의 두 흰 원주 사이에 한 개가 보인다.
  {
   const t=gateFrame(...songFront(63.515,1.984),songAngle)
   t.put(0,0,.124,.057,1.268,.059,0x777c7d,pole)
   t.put(0,0,1.207,.814,.486,.056,0xc2ccc8)
   noticeFace(t,0,.031,1.447,.784,.454,(c,w,h)=>{
    c.fillStyle='#365781';c.fillRect(0,0,w,h)
    c.fillStyle='#f7f6f3';c.font='bold '+Math.round(h*.164)+'px sans-serif'
    c.textAlign='center';c.textBaseline='middle';c.fillText('장애인전용주차구역',w*.5,h*.143)
    c.font='bold '+Math.round(h*.46)+'px sans-serif';c.fillText('P',w*.316,h*.533)
    wheelchair(c,w*.676,h*.539,h*.561)
    c.fillStyle='#edeeee';c.fillRect(w*.06,h*.872,w*.88,h*.021)
   })
  }
 }

 // 옹벽 덩굴은 지면 식생과 같은 잎을 쓰되 뿌리를 벽면의 높이에 놓는다.
 if(ivy.length){
  const before=seed
  const mat=new T.MeshStandardMaterial({map:leafTexture(false),alphaTest:.42,side:T.DoubleSide,vertexColors:true,roughness:.96})
  const leaves=new T.InstancedMesh(crownGeometry('bush'),mat,ivy.length)
  ivy.forEach(([x,z,h,w,color,lift],i)=>{
   pose.position.set(x,level(x,z)+lift,z);pose.rotation.y=i*2.4;pose.scale.set(w,h,w);pose.updateMatrix()
   leaves.setMatrixAt(i,pose.matrix);leaves.setColorAt(i,new T.Color(color))
  })
  leaves.receiveShadow=true;model.add(leaves)
  seed=before
 }


 const savedTreeSeed=seed
 plantTrees(extraTrees)
 seed=savedTreeSeed

 // 집현관 서면은 H109K의 네 면만 위쪽 화단 경계와 같은 축으로 그린다.
})

// I096K·I097K·I098N·Y03K와 A25. 서쪽 큰 온실 한 동과 육묘동 세 동.
// 경사면을 가로지르는 부재의 두 끝을 같은 y로 놓으면 반대편 출입틀이 지면에서 들뜬다.
function greenhouse(x,z,r,L,w,h,front,idx){
 const g=gateFrame(x,z,r),pos=[],ix=[],N=22,ribs=Math.round(L/1.243),edge=w*.5
 const base=(a,b)=>level(...g.at(a,b))
 const point=(u,v,y)=>{const [x,z]=g.at(u,v);return [x,level(x,z)+y,z]}
 const y0=base(-L/2,0),y1=base(L/2,0)
 const at=(u,v,y)=>{const [X,Z]=g.at(u,v);return [X,lerp(y0,y1,u/L+.5)+y,Z]}
 const arch=(u,i)=>{
  if(i===0||i===N)return point(u,i===0?-edge:edge,-.128)
  const t=(i-1)*Math.PI/(N-2),s=Math.sin(t)
  return at(u,-Math.cos(t)*edge,1.053+(h-1.053)*s**.886)
 }
 const rod=(a,b,diam=.038,c=0x909a99)=>cnueTube(a,b,diam,c)
 const sample=(u,i)=>{
  const q=arch(u,i)
  if((i===0||i===N)&&q[1]>arch(u,i===0?1:N-1)[1])q[1]=base(u,0)-.218
  return q
 }
 for(let k=0;k<=ribs;k++){
  const u=L*(k/ribs-.5)
  for(let i=0;i<=N;i++){
   const a=sample(u,i)
   pos.push(...a)
   if(i<N)rod(a,sample(u,i+1),k===0||k===ribs?.064:.043,k%2?0x86918f:0x9da7a4)
   if(k>0&&i<N){
    const p=k*(N+1)+i
    ix.push(p-N-1,p-N,p+1,p-N-1,p+1,p)
   }
  }
 }
 const metal=0x767e78
 for(const t of [1,4,7,11,15,18,21])rod(arch(-L/2,t),arch(L/2,t),.041)
 for(const v of [-edge,edge]){
  for(const y of [.379,.764,1.12])rod(at(-L/2,v,y),at(L/2,v,y),.041,metal)
  for(let j=0;j<ribs;j++){
   const a=L*(j/ribs-.5),b=a+L/ribs
   plainBeam(point(a,v,.084),point(b,v,.084),.241,idx>0?0x494f4f:0x6a7066,.062)
   if((j+idx)%4===0)rod(at(a,v,.166),at(b,v,1.085),.037)
  }
 }
 for(const side of [-1,1]){
  const u=side*L/2,main=front===side
  const center=pos.length/3
  // 13 K0. 큰 온실 정면의 두 짝을 옆으로 밀어 둔 상태다. 비닐 면에서 문 폭을 실제로 도려낸다.
  const opened=main&&idx===0
  if(opened){
   const ring=Array.from({length:N+1},(_,i)=>{
    const p=sample(u,i)
    const v=i===0?-edge:i===N?edge:-Math.cos((i-1)*Math.PI/(N-2))*edge
    return [v,p]
   })
   ring.push([.81,point(u,.81,-.128)],[.81,at(u,.81,2.051)],[-.81,at(u,-.81,2.051)],[-.81,point(u,-.81,-.128)])
   const t=T.ShapeUtils.triangulateShape(ring.map(([v,p])=>new T.Vector2(v,p[1])),[])
   for(const [,p]of ring)pos.push(...p)
   for(const a of t)for(const j of a)ix.push(center+j)
  }else{
   pos.push(...at(u,0,.902))
   for(let i=0;i<=N;i++){
    pos.push(...sample(u,i))
    if(i<N)ix.push(center,center+i+1,center+i+2)
   }
   ix.push(center,center+N+1,center+1)
  }
  for(const v of [-.849,.849,-1.586,1.586]){
   const top=1.053+(h-1.053)*Math.sqrt(1-(v/edge)**2)**.886
   rod(point(u,v,-.171),at(u,v,top),.059)
  }
  for(const y of [1.069,1.945]){
   const a=Math.sqrt(1-((y-1.053)/(h-1.053))**(2/.886))*edge
   if(opened){for(const d of [-1,1])rod(at(u,d*.813,y),at(u,d*a,y),.043)}
   else rod(at(u,-a,y),at(u,a,y),.043)
  }
  if(!main)continue
  const face=u+side*.049
  if(!opened){
   for(const v of [-.798,.027,.798])rod(point(face,v,-.103),at(face,v,2.147),.063,metal)
   for(const y of [.231,.944,1.338,2.113])rod(at(face,-.857,y),at(face,.857,y),.065)
   for(const v of [-.122,.151])rod(at(face+side*.065,v,.879),at(face+side*.065,v,1.142),.025,metal)
   continue
  }
  // 문틀과 두 짝의 가로살, 손잡이, 상부 네모 환기구. 하우스 속에는 문으로 보이는 선반 열만 둔다.
  for(const v of [-1.616,-.809,.809,1.616])rod(point(face,v,-.106),at(face,v,2.079),.055,metal)
  for(const y of [.212,.913,1.374,2.049]){
   for(const d of [-1,1])rod(at(face,.803*d,y),at(face,1.632*d,y),.047)
  }
  for(const d of [-1,1]){
   rod(at(face+.079,.924*d,.817),at(face+.079,.924*d,1.196),.025,metal)
   rod(at(face,d*.78,2.793),at(face,d*.78,2.051),.038,metal)
  }
  rod(at(face,-1.657,2.088),at(face,1.666,2.088),.077,metal)
  for(let i=0;i<9;i++)plainBeam(at(face,-.286,2.464+i*.054),at(face,.286,2.464+i*.054),.049,0x626a67,.063)
  for(const s of [-.292,.292])rod(at(face,s,2.43),at(face,s,2.937),.055,0xaeb2ad)
  for(const v of [-1.323,1.331])for(const y of [.413,1.134]){
   const p=at(face-1.814,v,y)
   part(...p,3.455,.082,.798,0x704933,r,plain)
   for(let j=0;j<6;j++)part(...at(face-.421-.542*j,v,y+.082),.496,.182,.624,j%3?0x367042:0x965a3c,r,plain)
  }
  for(let i=0;i<4;i++){
   const v=-1.226-i*.403,[X,Z]=g.at(face+.388+(i%2)*.073,v)
   const y=level(X,Z),h=.341+.039*Math.sin(2*i),color=i===3?0x8e533e:0xa85d40
   part(X,y-.029,Z,.294,h,.294,color,r,pole)
   part(X,y+h-.045,Z,.352,.062,.352,0xbb704b,r,pole)
   part(X,y+h+.017,Z,.311,.009,.311,0x674931,r,pole)
   for(let j=0;j<4;j++){
    const t=j*1.57+i*.483,dx=.139*Math.cos(t),dz=.134*Math.sin(t)
    rod([X,y+h,Z],[X+dx,y+h+.454,Z+dz],.011,0x536231)
    part(X+dx,y+h+.288,Z+dz,.097,.166,.11,j%2?0x506631:0x648141,t,ball)
   }
  }
  // 좌측 남색 저장통, 바깥 수위관과 짧은 배수관
  const tank=gateFrame(...g.at(face-1.001,edge+.981),r)
  for(const [y,d,b,c]of [[-.163,1.448,.245,0x8a8c84],[.081,1.381,1.457,0x293a51],[1.538,1.301,.149,0x273748],[1.687,1.085,.074,0x344762],[1.761,.66,.124,0x233248]]){
   tank.put(0,0,y,d,b,d,c,pole)
  }
  for(const h of [.231,.297,1.408,1.477])tank.put(0,0,h,1.412,.044,1.412,0x3d5070,pole)
  tank.put(.712,0,.107,.066,1.471,.066,0xd1d4ca,pole)
  tank.bar([.55,0,1.52],[.769,0,1.52],.068,0xc2c8bc)
  tank.bar([.61,0,.192],[.921,0,.192],.069,0xc6c9bf)
  tank.put(.953,0,.118,.067,.106,.067,0xacb0a5,pole)
  standFoot(tank,0,0,1.343,1.343,1.872)
  for(const [v,d,h,c]of [[2.596,.383,.468,0xdddacf],[2.014,.263,.307,0x719359]]){
   const [x,z]=g.at(face+.235,v)
   part(x,level(x,z)+.024,z,d,h,d,c,r,pole)
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(ix);geo.computeVertexNormals()
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:[0xf3f4ed,0xc4cdca,0xc6d1ce,0xcad1cc][idx],transparent:true,opacity:idx?.619:.683,roughness:.42,metalness:.04,side:T.DoubleSide,depthWrite:false}))
 m.name='실과관 실습 온실 '+(idx+1);m.castShadow=false;model.add(m)
 // 걸을 때 반투명 피복 너머의 건물이 목적지로 잡히지 않게 한다. 열린 문은 실제 개구부를 따른다.
 m.userData.idx=13;pickables.push(m)
 const bed=[g.at(-L/2,-edge),g.at(L/2,-edge),g.at(L/2,edge),g.at(-L/2,edge)]
 paving(bed,0x736048,.075)
 for(const v of [-w/4,w/4]){
  for(let j=0;j<ribs;j++){
   const u=L*((j+.5)/ribs-.5),[X,Z]=g.at(u,v)
   part(X,base(u,v)+.123,Z,.592,.225+.077*Math.sin(u*3+v)**2,.422,[0x536334,0x71844b,0x4c6437][(j+idx)%3],j,ball)
  }
 }
 solid.push(['온실',0,bed,[]])
}
const farm=[[96.125,-88.72],[146.746,-68.603],[140.547,-51.871],[90.809,-70.945]]
land.paved.push((x,z)=>inside(farm,x,z))
land.extra.push(()=>{
 clearBeds((x,z)=>inside(farm,x,z))
 greenhouse(107.411,-82.371,-.378,19.919,5.839,3.367,1,0)
 for(const [x,z,L,w,h,i]of [[131.947,-72.818,22.423,4.303,2.85,1],[130.027,-67.979,22.375,4.572,2.812,2],[127.349,-61.583,22.32,4.285,2.704,3]])greenhouse(x,z,-.378,L,w,h,-1,i)
 const row=gateFrame(119.968,-81.005,-.378),R=row.at
 const walk=[R(-1.366,-.379),R(1.149,-.379),R(1.111,17.788),R(-1.333,17.791)]
 // 13 K0의 회색·벽돌색 사각 포장과 안으로 꺾이는 문턱 판석
 const tiles=surface(512),gray=['#988d83','#9c9991','#a5a29a','#968882','#93887e','#988f84']
 tiles.fillStyle='#716d64';tiles.fillRect(0,0,512,512)
 for(let j=0;j<16;j++)for(let i=0;i<16;i++){
  tiles.fillStyle=(i===2||i===13||j===4||j===13)?(i+j)%4?'#a57b68':'#ab8372':gray[(i*i+3*i+j*5+i*j)%6]
  tiles.fillRect(i*32+.61,j*32+.62,30.84,30.84)
 }
 const mat=texture(tiles),uv=(x,z)=>{
  const a=x-119.968,b=z+81.005,c=Math.cos(row.r),s=Math.sin(row.r)
  return [((a*c-b*s)+1.49)/2.811,(a*s+b*c)/2.811]
 }
 paving(walk,0xffffff,.134,mat,uv)
 paving([R(-2.313,2.513),R(-1.257,2.513),R(-1.257,4.237),R(-2.314,4.237)],0xffffff,.123,mat,uv)
 for(const [l,h]of [[-22.332,-1.414],[1.211,22.451]]){
  const n=Math.ceil((h-l)/.897)
  for(let i=0;i<n;i++){
   const a=lerp(l,h,i/n),b=lerp(l,h,(i+1)/n)
   const p=u=>{const [x,z]=R(u,-.051);return [x,level(x,z)+.125,z]}
   plainBeam(p(a),p(b),.184,0xaaa89b,.148)
   if(i%3!==1||Math.abs(a)<3.363)continue
   const [x,z]=R(a+.416,l>0?.478:.269)
   bushes.push([x,z,.59,.724,0x628049])
   for(let m=0;m<5;m++){
    const [X,Z]=R(a+.433+.19*Math.cos(m*2.1),.212+(l>0?.237:0)+.087*Math.sin(m*3.2))
    part(X,level(X,Z)+.477+.124*Math.sin(i+m),Z,.126,.103,.137,[0xca4782,0xe77bac,0xd4569a][m%3],i+m,ball)
   }
  }
 }
 // 도로와 화단 사이의 배수구 두 장은 넓은 면을 낮은 쪽에 놓는다.
 for(const u of [-.471,.412]){
  const [x,z]=R(u,-.38),y=level(x,z)+.087
  part(x,y,z,.876,.048,.383,0x464844,row.r,plain)
  for(let i=-6;i<=6;i++){
   const [a,b]=R(u+i*.065,-.381)
   part(a,y+.048,b,.032,.021,.34,0x999c94,row.r,plain)
  }
  for(const o of [-.16,0,.16]){
   const [a,b]=R(u,-.381+o)
   part(a,y+.065,b,.869,.008,.022,0x9fa298,row.r,plain)
  }
 }
 // 전면의 낮은 꽃과 온실 뒤 비탈의 연속된 관목 띠
 for(const [a,b,v]of [[-22.62,-4.71,.295],[2.076,20.383,.497],[-22.481,-13.346,6.843],[2.059,20.368,17.619]]){
  for(let i=0;i<(b-a)/.643;i++){
   const [x,z]=R(a+i*.643,v+.159*Math.cos(i*2.54))
   if(onLane(x,z,-1,.204))continue
   if(i%6<=3)bushes.push([x,z,.616+.163*Math.sin(i)**2,1.178])
   else petals.push([x,z,.619+.241*Math.sin(i)**2,1.093,0xd97c9d])
  }
 }
 // 입구 남쪽의 노출 두둑과 철골 사이의 좁은 길
 for(let i=0;i<3;i++){
  const v=8.497+i*1.523
  paving([R(-11.47,v),R(-1.556,v),R(-1.55,v+1.123),R(-11.473,v+1.123)],0x976346,.115)
  for(const o of [.155,1.015])ribbon([R(-11.49,v+o),R(-1.52,v+o)],.096,.148,0x714735,model,false)
 }
 paving([R(1.114,10.649),R(23.54,10.647),R(23.54,12.262),R(1.108,12.267)],0x975c40,.098)
})
// I187K·I204K·E32~42. 촬영된 열을 따라 줄기 간격이 좁아지는 곳과 수관이 벌어지는 곳을 구분한다.
land.trees=()=>{
 const out=[],row=(id,off,trees)=>{
  const p=D.roads[id][1]
  let sum=0,j=0
  for(let i=1;i<p.length&&j<trees.length;i++){
   const [a,b]=p[i-1],[c,d]=p[i],L=Math.hypot(c-a,d-b)
   while(j<trees.length&&trees[j][0]<=sum+L){
    const [dist,offset,height,width,shape]=trees[j++],o=off+offset
    const x=a+(c-a)*(dist-sum)/L-(d-b)/L*o,z=b+(d-b)*(dist-sum)/L+(c-a)/L*o
    if(!skipGenerated('tree',x,z))out.push([x,z,0,{kind:'tree',shape,height,width,trunk:height*.0291+.041,angle:37*j,lean:2.41*Math.sin(j*7),color:'#aac2a5'}])
   }
   sum+=L
  }
 }
 // 실과관 호출주 앞 한 그루와 뒤쪽 두 그루는 별도 고정 식재에서 관리한다.
 // 12번 옆 등간격 가로수는 과수원길 식재계획의 이식 대상 및 신설 화단으로 옮겼다.
 // 7 K0와 @-159,-80 K3·K7. 운동장 쪽 높은 네 그루는 실측 수목 원장에 둔다. 보도 안쪽의 낮은 둥근 전정목은 그 사이를 잇는다.
 row(67,-7.268,[[14.237,.041,1.18,1.577,'round'],[20.029,-.192,1.102,1.537,'round'],[34.029,-1.089,1.325,1.593,'round'],[37.381,-.224,1.131,1.748,'round'],[46.09,.075,1.286,1.533,'round']])
 // 비탈길 동쪽과 온실 남쪽의 빽빽한 숲. 위성사진의 숲 범위 안에 고르게 흩어 심는다.
 for(const p of [[[78,-117],[91,-113],[87,-96],[81,-74],[74,-56],[66,-46],[59,-22],[50,-19],[56,-41],[66.5,-69],[74,-92]],[[91,-67.5],[115,-60],[139,-51],[136.5,-41],[89,-57]]]){
  const xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
  for(let x=Math.min(...xs);x<Math.max(...xs);x+=5.4)for(let z=Math.min(...zs);z<Math.max(...zs);z+=5.4){
   const u=x+1.9*Math.sin(x*3.1+z*1.7),v=z+1.9*Math.cos(x*1.3-z*2.3)
   if(inside(p,u,v)){
    const [i,j]=orchard.location(u,v)
    if(i>85&&i<1173&&j<477&&j>284||i>245&&i<371&&j<642&&j>342)continue
    out.push([u,v])
   }
  }
 }
 return out
}

// 원형 단면의 지지대와 설비 배관. 나선형으로 꼬이지 않도록 각 봉의 위쪽 축을 두 끝점 방향에 맞춘다.
function cnueTube(A,B,d,c,geo=pole){
 const a=new T.Vector3(...A),b=new T.Vector3(...B),axis=b.clone().sub(a),l=axis.length()
 if(l<.0001)return
 dummy.position.copy(a.lerp(b,.5))
 dummy.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize())
 dummy.scale.set(d,l,d);dummy.updateMatrix()
 if(!batch.has(geo))batch.set(geo,new PartList())
 const list=batch.get(geo)
 if(list instanceof PartList)list.add(dummy.matrix,c)
 else list.push([dummy.matrix.clone(),c])
}
function cnueCurve(points,r,color,n=28,sides=10){
 const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
 const m=new T.Mesh(new T.TubeGeometry(curve,n,r,sides,false),new T.MeshStandardMaterial({color,roughness:.58,metalness:.17}))
 m.castShadow=m.receiveShadow=true;model.add(m)
}
// 안내석, 기념비, 유리함처럼 지면에 고정된 물체는 받침대의 실제 폭까지 막는다.
function standFoot(g,u,v,w,d,h){
 const outline=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>g.at(u+a*w/2,v+b*d/2))
 stacked.wall(outline,g.y0-.257,g.y0+h)
}
// 출입 안내와 승강장 표찰. 글씨는 사진에서 읽은 부분만 새긴다.
function noticeFace(g,u,v,y,w,h,draw,turn=0){
 const W=Math.min(1536,Math.max(256,Math.round(w*235))),H=Math.min(1024,Math.max(128,Math.round(h*235)))
 const c=surface(W,H)
 c.clearRect(0,0,W,H)
 draw(c,W,H)
 const tex=texture(c)
 tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex,roughness:.54,alphaTest:.42}))
 const [x,z]=g.at(u,v)
 m.rotation.y=g.r+turn;m.position.set(x,g.y0+y,z);model.add(m)
}
function plaque(g,u,v,y,w,h,text,ink='#eeeae3',paper='#244c6c',turn=0){
 noticeFace(g,u,v,y,w,h,(c,W,H)=>{
  c.fillStyle=paper;c.fillRect(0,0,W,H)
  c.fillStyle=ink;c.textBaseline='middle';c.textAlign='center'
  c.font='800 '+Math.round(H*.737)+'px "Apple SD Gothic Neo",sans-serif'
  c.fillText(text,W*.5,H*.54,W*.927)
 },turn)
}
function fieldName(g,y,size,step,ink,face=.062){
 const a={...g,sign:1}
 letters({outside:true,y0:g.y0,edge:()=>a},0,0,face,y,'춘천교육대학교',size,step,ink)
}

// 공지로 진입부 양쪽의 석재 기둥, 경비실과 분리봉
land.gateZones.push([-112,162,16])
land.extra.push(()=>{
 // E1-0N·E7-10N·H172N·2 K0/N0. 횡단 대기선 바깥에 낮은 석주, 바깥쪽은 양쪽 곡선을 따라 세운다.
 const front=gateFrame(-131.5,180.1,-.8134)
 const shaft=new T.CylinderGeometry(.5,.5,1,36),cap=new T.CylinderGeometry(.5,.5,1,36)
 for(const geo of [shaft,cap]){
  const a=geo.attributes.position
  for(let i=0;i<a.count;i++)if(a.getY(i)>0||geo===cap)a.setY(i,a.getY(i)+a.getX(i)*(geo===cap?4:.088))
  geo.computeVertexNormals()
 }
 const pillars=[
  [-34.72,14.342,2.67,.793],[-30.061,13.698,3.196,.868],[-25.572,12.741,3.71,.963],
  [-19.457,11.374,4.318,1.083],[-16.54,18.7,4.511,1.086],[-11.84,22.95,4.614,1.116],
  [-7.783,25.327,4.882,1.12],[-6.133,31.458,3.653,.724],[-6.171,35.415,3.076,.672],
  [7.752,37.207,3.062,.673],[7.819,32.29,3.659,.727],[9.627,24.249,4.793,1.094],
  [11.996,21.15,4.568,1.063],[16.47,16.7,4.199,1.016],[18.402,10.65,3.716,.954]
 ]
 for(const [u,d,h,w] of pillars){
  const [x,z]=front.at(u,-d),y=level(x,z)+.219
  const r=front.r+(u>0?Math.PI:0)-clamp((Math.abs(u)-6.5)*.082,0,1.47)*Math.sign(u)
  const local=gateFrame(x,z,r),crown=(h+.122)*.088*(w+.054)/w/4
  part(x,y-.122,z,w,h+.122,w,0xd4d3cb,r,shaft)
  part(x,y+h-.001,z,w+.054,crown,w+.054,0x91adaa,r,cap)
  part(x,y-.072,z,w+.114,.109,w+.114,0x908f88,r,pole)
  for(let j=1;j<h-.45;j+=.994)part(x,y+j,z,w+.004,.017,w+.004,0x858783,r,pole)
  for(const t of [.24,1.963,3.385,5.105]){
   const [a,b]=local.at(Math.sin(t)*(w/2+.003),Math.cos(t)*(w/2+.003))
   const top=h+(h+.122)*Math.sin(t)*.044
   part(a,y,b,.027,top,.016,0x9b9c97,r+t,plain)
  }
  // 사선 청록 뚜껑 아래의 세로 홈과 밝은 삽입재. 기둥 뒤의 열린 보도는 막지 않는다.
  const t=front.r-r,top=h+(h+.122)*Math.sin(t)*.044
  const stripe=(radius,bottom,width,height,depth,color)=>{
   const [a,b]=local.at(Math.sin(t)*radius,Math.cos(t)*radius)
   part(a,y+bottom,b,width,height,depth,color,front.r,plain)
  }
  stripe(w*.5,.08,w*.207,top-.322,.037,0x838785)
  stripe(w*.5+.017,.125,w*.149,top-.429,.024,0xc4d4cf)
  stripe(w*.5+.029,.14,w*.071,top-.465,.009,0xd6e2da)
  stacked.wall(Array.from({length:12},(_,i)=>local.at((w+.073)*.5*Math.sin(i*Math.PI/6),(w+.073)*.5*Math.cos(i*Math.PI/6))),y-.252,y+h)
 }
 for(const [u,d,r] of [[-15.505,28.013,-.313],[-12.071,30.172,-.342]]){
  const q=gateFrame(...front.at(u,-d),front.r+r)
  q.put(0,0,.15,2.974,.42,.592,0xb7b6ae)
  q.put(0,0,.57,3.041,.097,.641,0xd8d5c7)
  stacked.wall([q.at(-1.486,-.305),q.at(1.486,-.305),q.at(1.486,.305),q.at(-1.486,.305)],q.y0+.047,q.y0+.67)
 }

})
// 창을 둘러싼 벽은 두께를 주고 잘라 낸다. 같은 재료를 쓰는 면은 줄눈 지도를 공유한다.
const finishes=new Map()
function cnueSkin(color,brick=true,even=false){
 const key=color+'-'+brick+'-'+even
 if(finishes.has(key))return finishes.get(key)
 const g=surface(512,512),cols=brick?8:4,rows=brick?24:6,w=512/cols,h=512/rows
 g.fillStyle=brick?'#d2b5a1':'#a4a39d';g.fillRect(0,0,512,512)
 for(let j=0;j<rows;j++)for(let i=-1;i<cols;i++){
  const x=(i+(brick&&j%2?.5:0))*w,y=j*h
  g.fillStyle='#'+color.toString(16).padStart(6,'0')
  g.fillRect(x,y,w-1.5,h-1.5)
  const k=Math.sin(i*34+j*17)
  g.fillStyle=even?(k>0?'rgba(242,238,229,.018)':'rgba(31,26,23,.016)'):brick==='잔결'?(Math.sin(i*23.516+j*93.836+i*j*.647)>0?'rgba(255,236,208,.024)':'rgba(21,15,15,.031)'):(k>0?'rgba(255,236,208,.063)':'rgba(21,15,15,.07)')
  g.fillRect(x,y,w-1.5,h-1.5)
 }
 const map=texture(g)
 map.repeat.set(1/(brick?1.68:4.8),1/(brick?1.8:3.6))
 const skin=new T.MeshStandardMaterial({map,roughness:.9,bumpMap:map,bumpScale:brick?.015:.007})
 finishes.set(key,skin)
 return skin
}
// 입면별로 [창 시작, 끝, 창턱, 인방]을 전달한다. 창 안쪽의 수평 분할과 외부 물끊기는 실측 전 추정.
function bays(k,j,a,b,lo,hi,openings,skin,{o=.39,depth=.32,div=2,hood=false,poly=k.p}={}){
 const f=real.frame(k.edge(j,poly),k.y0)
 const before=seed
 real.wall(f,a,b,lo,hi,openings,{o,depth,inset:depth-.055,skin})
 seed=before
 for(const [u,v,h,top] of openings){
  for(let i=1;i<div;i++)real.bar(f,u+(v-u)*i/div,o-depth+.09,h,.056,top-h,.086,0x475558)
  if(hood){
   real.bar(f,(u+v)/2,o+.14,top+.01,v-u+.22,.095,.41,0x909995)
   real.bar(f,(u+v)/2,o+.32,top-.12,v-u+.23,.16,.075,0x455252)
  }
 }
}
function windowRow(a,b,n,bottom,h,ratio=.68){
 const pitch=(b-a)/n,w=pitch*ratio/2
 return Array.from({length:n},(_,i)=>{
  const s=a+(i+.5)*pitch
  return [s-w,s+w,bottom,bottom+h,[bottom+h*.79]]
 })
}
function glazing(k,j,a,b,rows,options={},poly=k.p){
 const before=seed
 real.curtain(real.frame(k.edge(j,poly),k.y0),a,b,rows,options)
 seed=before
}
function downpipe(k,j,s,top,offset=.48,color=0x654134){
 k.box(j,s,offset,0,.136,top,.136,color,pole)
 for(let y=.52;y<top;y+=2.1)k.box(j,s,offset,y,.18,.08,.18,0x757575,pole)
 k.box(j,s,offset,top-.25,.24,.35,.24,color)
}
function roofRail(k,j,a,b,y,o=-.21){
 const n=Math.ceil((b-a)/1.8)
 k.fins(j,a,b,n+1,y,.87,.052,.051,o,rail)
 for(const h of [.38,.84])k.box(j,(a+b)/2,o,y+h,b-a,.05,.06,rail)
}
// 좌우 지면 높이가 다른 계단. 가장 낮은 모서리가 묻힐 때까지 연장하고 보행 판정도 같은 단을 쓴다.
function slopeFlight(k,j,s,width,depth,top,tread,color){
 const e=k.edge(j),[X,Z]=e.at(s,depth),c=Math.cos(e.r),r=Math.sin(e.r)
 const ground=d=>Math.min(...[-.5,0,.5].map(t=>level(...e.at(s+t*width,depth+d))-k.y0))
 let n=0
 for(;n<48;n++){
  const y=top-.15*n,d=tread*n
  const low=Math.min(ground(d),ground(d+tread))
  if(y<low+.035)break
  k.box(j,s,depth+d+tread/2,low-.13,width,y-low+.13,tread,n%2?color:color-0x050505)
  k.box(j,s,depth+d+tread-.034,y-.019,width,.021,.065,0x998d7b)
 }
 platforms.push((x,z)=>{
  const d=((x-X)*r+(z-Z)*c)*e.sign
  if(d>=0&&d<n*tread&&Math.abs((x-X)*c-(z-Z)*r)<=width/2)return k.y0+top-.15*Math.floor(d/tread)
 })
 for(const u of [s-width/2+.07,s+width/2-.07]){
  let last
  for(let i=0;i<n;i++){
   const d=depth+i*tread,y=top-i*.15,[x,z]=e.at(u,d)
   if(y<level(x,z)-k.y0-.05)break
   if(i%3&&i<n-1&&y-.15>=level(...e.at(u,d+tread))-k.y0-.05)continue
   k.box(j,u,d,y-.08,.054,.97,.054,rail,pole)
   const a=[x,k.y0+y+.87,z]
   if(last)beam(last,a,.06,rail)
   last=a
  }
 }
}

designs[2]=k=>{
 k=painted(k)
 // 응대 창은 교내 차로와 공지로 쪽으로 돌아간다. 부속실은 곧은 벽을 쓴다.
 const x0=-99.31,z0=170.62,P=k.p,stone=0xd8d5cd,steel=0xabaeab,black=0x22282d
 const radial=(a,r)=>[x0-r*Math.cos(a),z0+r*Math.sin(a)]
 const polar=(a,r,y,w,h,d,color,geo=plain)=>{
  const [x,z]=radial(a,r)
  k.part(x,z,y,w,h,d,color,a-Math.PI/2,geo)
 }
 const rad=n=>n*Math.PI/180
 const wall=cnueSkin(0xdad7cf,false,true)
 // 비스듬한 석벽까지 포함한 뒷부분은 원호와 별개다.
 const rear=[P[10],...P.slice(11),P[0]]
 k.mass(P,0,3.13,'gray/blank',{roof:0x849e97,autoRoof:false,cope:null})
 k.mass(rear,3.1,4.41,'gray/blank',{roof:0x839c94,autoRoof:false,cope:stone})
 for(const j of [12,13,14,15,16]){
  const l=E(k,j)
  bays(k,j,-l,l,.05,4.36,[],wall,{o:.111,depth:.105,div:1})
  k.box(j,0,.034,4.35,2*l+.109,.124,.429,0xe1e0d8)
 }
 // 공지로에서 본 돌벽의 짧은 창. H170K·H173K에서 곡면이 끝난 뒤에도 작은 창과 갈색 가로살이 보인다.
 const flank=(u,y,w,h,c,o=.239,d=.064)=>k.box(16,u,o,y,w,h,d,c)
 const t=.867
 flank(t,.185,1.852,2.695,0xbab9af,.209,.147)
 flank(t,.235,1.607,2.451,black,.297,.057)
 for(const f of [-1,1]){
  flank(t+f*.828,.197,.099,2.608,0xdad8ce,.354,.128)
  flank(t+f*.377,1.364,.71,.427,0x535959,.332,.047)
  flank(t+f*.377,1.392,.548,.318,0xe3e5de,.372,.031)
 }
 for(let n=0;n<12;n++)flank(t,.268+n*.088,1.499,.075,n%3===1?0x936039:0x865937,.357,.051)
 flank(t,1.897,1.495,.732,0xf3f1ee,.333)
 for(const y of [.184,1.293,2.71])flank(t,y,1.845,.088,stone,.403,.154)
 // 하단 벽돌은 16단, 윗창은 긴 호를 따라 열 칸으로 나뉜다.
 const brick=cnueSkin(0xb8805e,true)
 for(let j=0;j<10;j++){
  const e=k.edge(j),l=e.L/2
  bays(k,j,-l-.021,l+.021,-.084,1.32,[],brick,{o:.148,depth:.17,div:1})
  const board=j===3||j===6||j===9
  k.box(j,0,.113,1.28,e.L+.07,.096,.31,0x5e4940)
  k.box(j,0,.106,1.362,e.L+.012,.544,.128,board||j===8||j===0?0x233641:0xf0f0ed)
  k.box(j,0,.107,1.924,e.L+.012,.92,.128,board?0x16518b:0xeaeaea)
  for(const y of [1.332,1.878,2.804])k.box(j,0,.186,y,e.L+.052,.051,.086,black)
  k.box(j,-l,.181,1.35,.048,1.49,.09,black)
  if(board){
   for(const [label,y,size,width]of [['춘천교육대학교',2.476,.151,.986],['상 황 실',2.218,.169,.647]])k.sign(j,0,.185,y,label,size,'#ffffff',P,width)
   k.box(j,0,.182,1.421,.84,.405,.062,0x162330)
   for(const side of [-1,1]){
    const s=side*.224
    k.box(j,s,.222,1.434,.404,.366,.051,side===1?0x505454:0x121b22)
    k.frame(j,s-.203,s+.203,1.426,.405,.024,.04,.251,0x5b5c5e)
    if(j===3)k.box(j,s,.281,1.458,.301,.268,.022,0xe8e9e3)
   }
   k.box(j,.027,.285,1.544,.026,.136,.055,0x999c99)
  }else if(j===4||j===7){
   // 흰 패널 위 원 안의 책과 잎.
   const draw=(a,b)=>tie(k,j,[a[0],.187,2.376+a[1]],[b[0],.187,2.376+b[1]],.017,0x384c60)
   const circ=t=>[.226*Math.sin(t),.226*Math.cos(t)]
   for(let i=0;i<22;i++)draw(circ(i*Math.PI/11),circ((i+1)*Math.PI/11))
   for(const side of [-1,1]){
    draw([0,-.147],[side*.123,-.08]);draw([side*.123,-.08],[side*.14,.02]);draw([side*.14,.02],[0,-.023])
    for(let n=0;n<3;n++)draw([0,.002+n*.034],[side*(.125-n*.035),.054+n*.048])
   }
  }else if([0,2,5,8].includes(j)){
   for(const y of j===0||j===8?[1.61,2.37]:[2.37]){
    const w=y>2?.37:.252
    for(let n=0;n<6;n++)k.box(j,0,.177+n*.001,y-w*(.5-.055*n),w*(.45+.11*n),w*(1-.11*n),.026,0x16487d)
    k.sign(j,0,.2,y,'ADT',w*.44,'#ffffff',P,w*.87)
   }
  }
 }
 // 원호 처마는 전면 패널보다 더 내민다. 이음마다 짙은 세로 줄눈과 얇은 금속 물끊기가 있다.
 const first=rad(100.25),step=rad(-225/44)
 const arc=(r)=>Array.from({length:45},(_,i)=>radial(first+i*step,r))
 k.mass(arc(3.25),2.871,3.148,'silver/blank',{roof:0xc4c7c4,soffit:0xd7d5ce,autoRoof:false,cope:null})
 k.mass(arc(2.966),3.143,4.053,'gray/blank',{roof:0x7c9e96,autoRoof:false,cope:null})
 for(let i=0;i<44;i++){
  const a=first+step*(i+.5)
  polar(a,3.249,2.864,.299,.279,.065,i%4?steel:0xa1a4a2)
  polar(a,3.265,2.853,.301,.033,.07,0x6c7271)
  polar(a,2.969,3.145,.282,.827,.066,i%3?0xc5c6c3:0xccccc9)
  polar(a,2.981,3.979,.293,.122,.143,stone)
  if(i%2===0){
   polar(a-step*.5,2.995,3.152,.016,.836,.023,0x81837f)
   polar(a-step*.5,3.282,2.86,.016,.275,.023,0x717575)
  }
  if(i%9===4)polar(a,3.058,2.834,.116,.053,.116,0xf4f0d9,pole)
 }
 // 중간의 기운 석재 벽과 배면 끝 벽. 높이 7.2m의 산정 부분이 판독되지 않아 막힌 방의 높이로 쓰지 않는다.
 const spine=[[-99.595,167.608],[-97.82,177.53],[-98.26,177.55],[-100.041,167.64]]
 // 앞쪽 4m에서 높이를 낮추고 둥근 처마의 위쪽까지 판을 연장한다.
 const ends=[spine[0],spine[3]].map(([x,z],i)=>{
  const [u,v]=spine[1+i]
  return [x+.411*(u-x),z+.411*(v-z)]
 })
 const slope=[spine[0],ends[0],ends[1],spine[3]],flatEnd=[ends[0],spine[1],spine[2],ends[1]]
 k.mass(slope,0,[4.985,4.435,4.435,4.985],'wtile/blank',{autoRoof:false,cope:null,roof:0xccc9c1})
 k.mass(flatEnd,0,4.431,'wtile/blank',{autoRoof:false,cope:null,roof:0xccc9c1})
 const edge=k.edge(3,spine)
 k.box(3,0,.063,0,edge.L,4.984,.17,stone,plain,spine)
 k.box(3,0,.059,4.942,edge.L+.205,.122,.407,0xdad9d2,plain,spine)
 for(const [panel,a,b] of [[slope,4.991,4.438],[flatEnd,4.438,4.438]]){
  for(const j of [0,2]){
   const end=k.edge(j,panel),p=(u,y)=>{const [x,z]=end.at(u,.014);return [x,k.y0+y,z]}
   beam(p(-end.L/2-.067,j?b:a),p(end.L/2+.067,j?a:b),.113,0xd6d3c9,.182)
  }
 }
 for(let y=.36;y<4.88;y+=.557)k.box(3,0,.156,y,edge.L+.018,.013,.031,0x93928e,plain,spine)
 k.box(3,0,.163,1.57,.157,.202,.043,0x214b81,plain,spine)
 k.box(3,0,.187,1.583,.13,.163,.011,0xe3ecf3,plain,spine)
 for(const [i,h,w,c] of [[4.415,.254,.151,0x727d73],[4.574,2.581,.045,0xadafb0],[7.107,.082,.104,0x4e555b]]){
  k.part(-98.14,170.7,i,w,h,w,c,0,pole)
 }
 solid.push(['경비실 앞 석판',0,k.rect(3,-.264,.264,.198,-.31,spine),[]])
 // 출입문의 왼쪽에는 열린 보행통로가 있고 그 옆에 안내도가 놓인다.
 const panel=[[-97.61,168.86],[-91.99,163.64],[-91.54,164.11],[-97.18,169.29]],L=E(k,0,panel)
 const box=(s,o,h,w,H,d,c)=>k.box(0,s,o,h,w,H,d,c,plain,panel)
 const hole=[-L+.31,-L+2.58],stop=hole[1]
 k.mass(panel,2.795,4.599,'wtile/blank',{autoRoof:false,cope:null,roof:stone})
 k.mass(k.rect(0,stop,L,.011,-.645,panel),0,2.81,'wtile/blank',{autoRoof:false,cope:null})
 k.mass(k.rect(0,-L,hole[0],.011,-.645,panel),0,2.81,'wtile/blank',{autoRoof:false,cope:null})
 solid.push(['경비실 안내도',0,k.rect(0,stop,L,.208,-.67,panel),[]],
  ['경비실 문기둥',0,k.rect(0,-L,hole[0],.079,-.671,panel),[]])
 for(const u of [stop,hole[0]]){
  box(u,-.303,.063,.08,2.707,.723,0xb7b7ae)
  box(u,.04,.038,.173,.246,.14,0xaaa99f)
 }
 box((stop+hole[0])/2,-.264,2.73,stop-hole[0],.114,.762,0xbfc0b8)
 for(const u of [stop+.096,stop+.82,stop+2.08,stop+3.37,stop+4.605,-L+.173]){
  box(u,.023,u<stop?2.793:.07,.014,u<stop?1.738:4.455,.025,0xaaa9a4)
 }
 const center=(L+stop)/2
 box(0,-.251,4.56,2*L+.14,.13,.79,0xe1ded6)
 for(let dy=.25;dy<4.51;dy+=.55){
  if(dy>=2.8)box(0,.024,dy,2*L,.012,.025,0x9d9e9b)
  else box(center,.029,dy,L-stop,.012,.023,0x9d9e9b)
 }
 box(center,.082,.89,3.67,1.923,.134,0x24375f)
 box(center,.159,1.16,3.36,1.406,.035,0x677456)
 k.sign(0,center,.173,2.687,'캠퍼스 안내도',.137,'#eeead6',panel,1.739)
 // 화면 속 배치도도 실제로 쓰는 평면과 도로만 그린다.
 const graph=surface(820,342),gw=graph.canvas.width,gh=graph.canvas.height
 graph.fillStyle='#64795c';graph.fillRect(0,0,gw,gh)
 const draw=(p,tone,w=0)=>{
  graph.beginPath()
  for(const [x,z]of p)graph.lineTo(gw*.505+x*1.58,gh*.53+z*.762)
  if(w){graph.strokeStyle=tone;graph.lineWidth=w;graph.stroke()}
  else{graph.closePath();graph.fillStyle=tone;graph.fill()}
 }
 for(const [kind,v] of D.areas)draw(v,kind==='track'?'#ae7c63':kind==='parking'?'#8b938d':kind==='water'?'#6394a5':'#88966b')
 for(const [w,v,opt]of D.roads)if(opt?.kind!=='underground')draw(v,'#dedac9',w*1.19)
 for(const [,,p] of D.buildings){
  draw(p.map(([x,z])=>[x+2,z+5]),'#3f473d')
  draw(p,'#e8e2d1')
 }
 const print=new T.Mesh(new T.PlaneGeometry(3.34,1.39),new T.MeshStandardMaterial({map:texture(graph),roughness:.67}))
 const plane=k.edge(0,panel),[gx,gz]=plane.at(center,.191)
 print.position.set(gx,k.y0+1.86,gz);print.rotation.y=plane.r+(plane.sign<0?Math.PI:0);model.add(print)
 box(stop+.294,.12,1.08,.424,.34,.063,0xb8cac8)
 k.door(11,0,-.128,{main:false,w:1.106,h:2.21,path:0,canopy:0,trim:0x656560})
 solid.push(['경비실 문틀',0,k.rect(11,-.684,.684,.286,-.026),[]],
  ['경비실 옆창',0,k.rect(16,t-.927,t+.927,.461,-.024),[]])
 for(let j=0;j<10;j++){
  const a=E(k,j)
  solid.push(['경비실 창대',0,k.rect(j,-a-.05,a+.05,.273,-.036),[]])
 }
 // 창구는 바깥에서 볼 수 있는 출입 기준이다.
 k.enter(6,0,.277,{path:0,approach:1.538})
 land.extra.push(()=>{
  // 안내도 밑 통로와 경비실 앞마당은 외곽 곡선과 같은 포장을 쓴다.
  // N0의 작은 붉은 점검구와 H173K의 측구는 차로·문턱을 가로지르지 않는다.
  const f=gateFrame(-131.5,180.1,-.8134)
  for(const [u,d] of [[12.336,35.393],[11.932,37.127]]){
   const [x,z]=f.at(u,-d)
   part(x,level(x,z)+.227,z,.57,.015,.51,0x8e6355,f.r,plain)
   part(x,level(x,z)+.242,z,.43,.007,.369,0xb28c78,f.r,plain)
  }
  for(const [u,d] of [[6.925,25.786],[-5.347,30.471]]){
   const [x,z]=f.at(u,-d)
   part(x,level(x,z)+.097,z,.294,.012,.624,0x484b46,f.r,plain)
   for(let j=-4;j<=4;j++){
    const [a,b]=f.at(u,-d+j*.066)
    part(a,level(a,b)+.109,b,.269,.012,.024,0x82837b,f.r,plain)
   }
  }
  for(const j of [3,6,9])k.box(j,0,.45,.095,1.012,.19,.295,0xa9a89f)
  targets[2].entry=[-102.424,167.349]
 })
}
// 창과 평행한 태양광 패널
function solar(k,j,y,n,w,depth=3,center=0){
 for(let i=0;i<n;i++){
  const s=center+(i-(n-1)/2)*(w+.2)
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
// 바닥 기준보다 d만큼 낮은 층을 짓는 도구. 비탈 위 건물은 기준 바닥이 뒤쪽 땅 높이라 앞쪽 층을 내려야 한다.
function lower(k,d){
 return {...k,y0:k.y0-d,
  mass:(p,lo,hi,...r)=>k.mass(p,lo-d,Array.isArray(hi)?hi.map(h=>h-d):hi-d,...r),
  box:(j,s,o,y,...r)=>k.box(j,s,o,y-d,...r),
  fins:(j,a,b,n,y,...r)=>k.fins(j,a,b,n,y-d,...r),
  louvers:(j,a,b,y,...r)=>k.louvers(j,a,b,y-d,...r)}
}
// 현장 간판의 자소별 획. 정면에서 본 10×10 격자를 벽의 방향으로 돌려 금속 획을 합친다.
function letters(k,j,s,o,y,text,size,pitch,color,vertical=false,poly=k.p){
 const e=k.edge(j,poly),u=size/10
 const glyph={
  춘:'4041 1272 4344 4435 4455 0595 5557 1719 1989',천:'2122 0242 2334 3315 3345 7176 5474 2729 2989',
  교:'1171 7178 3638 5658 0898',육:'0595 3536 6566 1777 7779',대:'0131 0118 1838 5159 5484 8189',
  도:'2171 2125 2575 4549 0999',서:'3144 4418 4467 8189 5484',
  관:'1151 5154 3335 0565 7176 7393 2729 2989',
  학:'2030 0242 7176 7393 1777 7779',생:'2134 3416 3446 6166 8186 6484',
  지:'0151 3134 3418 3467 8189',원:'0555 3537 7178 5474 2729 2989',
  센:'2133 3316 3356 4363 6166 8186 2729 2989',터:'1151 1118 1858 1454 6484 8189',
  회:'2030 0252 0757 3637 8189',경:'1141 4143 4315 7175 5272 5474',
  비:'1118 5158 1454 1858 8189',실:'2133 3315 3355 8185 1686 8687 8727 2729 2989',
  C:'8151 5123 2316 1639 3989',A:'1941 4161 6199 2676',F:'1181 1119 1464',E:'1181 1119 1464 1989'
 }
 const rings={육:[4.5,2.25,2.746,1.54],학:[2.6,4.3,1.65,1.42],생:[5,8,2.7,1.48],원:[2.7,2.45,1.94,1.59],회:[2.7,4.3,1.65,1.4],경:[4.7,7.6,2.65,1.72]}
 for(const [i,ch] of [...text].entries()){
  const x=s+e.sign*(vertical?0:(i-(text.length-1)/2)*pitch),h=y-(vertical?i*pitch:0)
  const line=(a,b,c,d)=>{
   const [X,Z]=e.at(x+e.sign*((a+c)/2-4.5)*u,o)
   dummy.position.set(X,k.y0+h+(5-(b+d)/2)*u,Z)
   dummy.rotation.set(0,e.r,Math.atan2(b-d,e.sign*(c-a)),'YXZ')
   dummy.scale.set((Math.hypot(a-c,b-d)+.6)*u,.94*u,.92*u)
   dummy.updateMatrix();dummy.rotation.order='XYZ'
   if(k.outside){
    if(!batch.has(plain))batch.set(plain,new PartList())
    const list=batch.get(plain)
    if(list instanceof PartList)list.add(dummy.matrix,color)
    else list.push([dummy.matrix.clone(),color])
   }else real.bars.push([dummy.matrix.clone(),color])
  }
  for(const q of glyph[ch].split(' '))line(...[...q].map(Number))
  if(rings[ch]){
   const [cx,cy,w,h]=rings[ch],pt=t=>[cx+w*Math.cos(t*Math.PI/9),cy+h*Math.sin(t*Math.PI/9)]
   for(let a=0;a<18;a++)line(...pt(a),...pt(a+1))
  }
 }
}
// 건물 좌표계로 놓은 바닥의 이음선, 외벽 배관과 금속 난간
function tie(k,j,a,b,w,c){
 const pt=([s,o,h])=>{const [x,z]=k.edge(j).at(s,o);return [x,k.y0+h,z]}
 beam(pt(a),pt(b),w,c)
}
function trimWindow(k,j,a,b,h,t,o,c=pale){
 for(const y of [h-.092,t])k.box(j,(a+b)/2,o,y,b-a+.21,.095,.28,c)
 for(const u of [a,b])k.box(j,u,o-.09,h,.071,t-h,.12,c)
}
// 같은 재질의 바닥 줄눈을 구역별로 한 번에 그린다.
function seams(lines,width,lift,color,painted=false){
 const vertices=[]
 for(const [a,b] of lines){
  const dx=b[0]-a[0],dz=b[1]-a[1],d=Math.hypot(dx,dz)
  if(d<.001)continue
  const point=(t,side)=>{
   const x=a[0]+dx*t-side*width*dz/(2*d),z=a[1]+dz*t+side*width*dx/(2*d)
   return [x,level(x,z)+lift,z]
  }
  // 바닥의 굽이에서 선을 길게 건너뛰면 한 칸 중간에 도막이 묻힌다.
  const n=Math.ceil(d/(painted||width>=.052?.314:2))
  for(let i=0;i<n;i++){
   const l=point(i/n,-1),r=point(i/n,1),u=point((i+1)/n,-1),v=point((i+1)/n,1)
   vertices.push(...l,...r,...u,...r,...v,...u)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.computeVertexNormals()
 const offset=painted?-5:-3
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:painted?.9:1,polygonOffset:true,polygonOffsetFactor:offset,polygonOffsetUnits:offset}))
 m.receiveShadow=true
 model.add(m)
}
function hedgeLine(k,j,a,b,o,h=.7,step=.86){
 const e=k.edge(j)
 for(let i=0;a+i*step<=b;i++){
  const u=a+i*step,[x,z]=e.at(u,o)
  k.box(j,u,o,level(x,z)-k.y0+.03,step*.77,h*(.7+.095*Math.sin(i)),.52,[0x486337,0x5d773d,0x405937][i%3],ball)
 }
}
// 석우25 2층 평면과 H001N. 오른쪽은 비스듬하게 벌어지고 두 계단 사이에 수평참이 있다.
function seokwooSteps(k,j,top){
 const e=k.edge(j),left=-23.53,start=.486,landing=2.12,t=.332
 const mid=landing+11*t,lower=mid+1.77,end=lower+11*t
 const right=v=>-14.018+.346*(v-start)
 const ground=level(...e.at(-17.4,end))+.19-k.y0,inc=(top-ground)/24
 const rows=[],at=(s,v,h)=>{const [x,z]=e.at(s,v);return [x,k.y0+h,z]}
 function tread(a,b,i){
  const h=top-inc*i
  const edge=v=>right(v)-.214
  rows.push([[e.at(left+.208,a),e.at(edge(a),a),e.at(edge(b),b),e.at(left+.208,b)],h])
  if(i){
   const x=left+.247,r=edge(b)-.038
   plainBeam(at(x,b-.037,h+.004),at(r,b-.037,h+.004),.016,0x999589,.057)
  }
  // 포천석 세로 이음은 매 단 반 장씩 엇갈린다.
  for(let s=left+.86+(i%2)*.697;s<edge(a)-.097;s+=1.394){
   k.box(j,s,(a+b)*.5,h-.007,.012,.011,b-a-.014,0x98958c)
  }
 }
 tread(start,landing,0)
 for(let i=0;i<11;i++){
  tread(landing+i*t,landing+(i+1)*t,i+1)
  tread(lower+i*t,lower+(i+1)*t,i+13)
 }
 tread(mid,lower,12)
 cutSteps(k,rows,0xc3bdb4,0xb1aca3)
 // 2단 석재 난간과 흰 덮개도 같은 꺾임·참을 사용한다.
 for(const side of [()=>left,right]){
  const path=[[start,top],[landing,top],[mid,top-12*inc],[lower,top-12*inc],[end,ground]]
  for(let i=1;i<path.length;i++){
   const [a,h]=path[i-1],[b,y]=path[i],n=Math.ceil((b-a)/.716)
   plainBeam(at(side(a),a,h+1.006),at(side(b),b,y+1.006),.167,0xe6e4dd,.545)
   const bounds=[e.at(side(a)-.258,a),e.at(side(b)-.258,b),e.at(side(b)+.258,b),e.at(side(a)+.258,a)]
   solid.push(['석우관 계단 측벽',0,bounds,[]])
   for(let m=0;m<n;m++){
    const v0=lerp(a,b,m/n),v1=lerp(a,b,(m+1)/n),v=(v0+v1)*.5
    const u=side(v),z=lerp(h,y,m/n)+.93
    const poly=[e.at(side(v0)-.226,v0),e.at(side(v1)-.226,v1),e.at(side(v1)+.226,v1),e.at(side(v0)+.226,v0)]
    k.mass(poly,ground-.36,[z,z+(y-h)/n,z+(y-h)/n,z],'granite/blank',{autoRoof:false,cope:null,roof:0xc1bdb5})
    for(let f=ground+.648;f<z+(y-h)/n-.105;f+=.744)plainBeam(at(side(v0),v0,f),at(side(v1),v1,f),.018,0x827c74,.477)
    k.box(j,u-.5*(side(v1)-side(v0)),v0,ground-.148,.463,z-ground+.158,.019,0x948d84)
   }
  }
 }
 return {end}
}
// W01~03·19번 N6·N10 및 석우25의 서측면. 강당의 경사지붕과 양옆의 낮은 부속실을 분리한다.
function seokwooHall(k,q){
 const W=E(k,7),face=k.edge(0),flank=k.edge(7),roof=16.2
 const wing=[face.at(-9.423),k.p[1],k.p[2],k.p[5],k.p[6],k.edge(6).at(10.299)]
 const hall=k.rect(0,-9.214,12.434,.19,-36.43)
 q.mass(wing,0,11.989,'cnHall/blank',{roof:0x739583,autoRoof:false,cope:null})
 q.mass(hall,11.992,[roof,roof,15.51,15.51],{all:'cnHall/blank',0:'silver/blank'},{roof:0xe7e6e1,autoRoof:false,cope:null})
 strip(q,0,-9.194,12.467,4.356,roof,'silver/blank',.43)
 q.fins(0,-4.2,8.15,7,6.314,9.908,.245,1.06,.78,0xcdd1d3)
 for(let i=0;i<5;i++){
  q.box(0,-6.65+i*4.09,.18,2.023,.38,.34,.41,0x939496)
  q.box(0,-6.65+i*4.09,.24,2.36,.64,.1,.48,0xcacaca)
 }
 for(let y=4.443;y<16.14;y+=1.448)q.box(0,1.64,.449,y,21.659,.029,.026,0x848d96)
 for(let u=-7.029;u<12.36;u+=2.158)q.box(0,u,.456,4.349,.023,11.819,.031,0x8c9297)
 // 서쪽 창고동은 폭 4m다. 낮은 두 줄의 작은 창 뒤로 회색 막벽과 쌍으로 난 가로 환기구가 보인다.
 const room=k.rect(7,10.36,20.469,.123,-4.274)
 q.mass(room,0,9.044,'granite/blank',{roof:0x87a590,autoRoof:false,cope:null})
 const hole=[]
 for(const h of [2.478,5.98])for(const a of [12.793,15.365,17.919])hole.push([a-.313,a+.313,h,h+1.098])
 const stone=cnueSkin(0xd3ccc8,false,true)
 bays(q,7,10.327,20.486,.03,9.122,hole,stone,{o:.45,depth:.282,div:1})
 q.box(7,15.406,-1.827,9.103,10.368,.145,4.639,0xd7d6d3)
 q.box(7,15.406,-1.827,9.243,9.977,.044,4.298,0x90a793)
 for(const a of [10.419,20.451])q.box(7,a,.421,.083,.186,9.126,.121,0xd1ceca)
 for(const a of [-2.524,3.018,15.826])for(const b of [-.753,.753]){
  q.box(7,a+b,-4.146,13.192,.726,.203,.209,0x4f5556)
  for(const h of [13.214,13.301])q.box(7,a+b,-4.036,h,.766,.027,.047,0x9ca29f)
 }
 for(let t=-10;t<18;t+=4.028){
  q.box(7,t,-4.117,13.916,.174,.43,.215,0x8a9291)
  q.box(7,t,-4.005,14.145,.164,.164,.038,0xced3c9)
 }
 const back=k.rect(7,-W-.183,-15.283,.053,-4.17)
 q.mass(back,0,9.144,'granite/blank',{roof:0x739683,autoRoof:false,cope:0xd3d1c8})
 // 북면 유리 로비의 연속 띠와 서쪽의 낮은 광창. 경사 때문에 북단 창은 일부만 드러난다.
 const port=[[-.976,.709],[3.036,4.416],[7.091,8.945]]
 const low=[]
 for(const [s,y]of port)for(const x of [s,y]){
  const lo=s<0?2.675:s<5?2.091:1.627
  low.push([x-.285,x+.285,lo,3.427])
 }
 bays(q,7,-15.339,10.46,.031,3.996,low,stone,{o:-3.585,depth:.232,div:1})
 glazing(q,7,-15.552,10.5,[[3.924,6.06,2,.58],[6.06,8.409,2,.56]],{o:-3.622,pitch:1.398,frame:0x697577})
 q.box(7,-2.527,-3.749,8.379,26.181,.344,1.102,0x9da3a2)
 // 서측 좁은 보행로의 비탈과 세로창 사이. 지하 진출입 여부는 낮은 곳까지 판독되지 않는다.
 k.open(k.rect(7,-15.169,10.174,.88,-3.418))
 k.open(k.rect(7,20.827,23.279,.623,-2.8))
 const white=0xe2e2de,metal=0x999c9c
 q.box(0,-9.167,-1.006,4.21,.671,9.035,2.425,white)
 q.box(0,-8.844,-.807,4.241,.15,8.675,1.753,0xa0a3a3)
 bays(q,0,-10.18,-8.997,4.147,12.104,[[-9.951,-9.237,5.142,11.42,[7.641,9.36]]],stone,{o:-.569,depth:.31,div:1})
 // 서남쪽으로 내려오는 좁은 금속 난간 계단과 수평참. 왼쪽은 머물 수 있는 좁은 노대다.
 const t=.298,a0=-1.119,lo=-13.331,hi=-9.732,s=-11.04,half=.913
 const entry=level(...face.at(s,a0+8*t))+.132-k.y0+1.244
 const rows=[[k.rect(0,lo,hi,a0+.012,-2.676),entry]]
 rows.push([k.rect(0,lo,s-half,a0+8*t,-1.108),entry])
 for(let i=0;i<8;i++){
  const a=a0+t*i,b=a+t
  const h=entry-(i+1)*.1555
  rows.push([k.rect(0,s-half,hi,b,a),h])
  k.box(0,s+.197,b-.027,h-.013,2.192,.019,.072,0x888689)
 }
 cutSteps(k,rows,0xbab7af,0xe3e2dc)
 q.box(0,-11.391,-.84,4.672,4.443,.295,3.695,0xc6c8c7)
 q.box(0,-11.391,1.006,4.935,4.481,.096,.095,0xe4e3da)
 k.door(1,.539,.22,{main:false,w:1.587,h:2.62,y:entry,path:0,canopy:0,trim:0x72787a},room)
 const at=(u,o,h)=>{const [x,z]=face.at(u,o);return [x,k.y0+h,z]}
 function guard(u,b,v,c,h,y){
  const count=Math.ceil(Math.hypot(u-v,b-c)/.412)
  const dir=Math.hypot(u-v,b-c)
  for(let i=0;i<=count;i++){
   const r=i/count
   k.box(0,lerp(u,v,r),lerp(b,c,r),lerp(h,y,r)-.06,.046,.981,.046,metal,pole)
  }
  for(const m of [.12,.9])beam(at(u,b,h+m),at(v,c,y+m),.052,metal)
  const X=(c-b)/dir*.097,Z=(u-v)/dir*.097
  solid.push(['석우홀 서측 난간',0,[face.at(u-X,b-Z),face.at(u+X,b+Z),face.at(v+X,c+Z),face.at(v-X,c-Z)],[]])
 }
 const end=a0+8*t
 guard(lo,-2.562,lo,end,entry,entry)
 guard(lo,end,s-half,end,entry,entry)
 for(const u of [s-half,hi])guard(u,a0,u,end,entry,entry-1.212)
 guard(hi,-2.443,hi,a0,entry,entry)
 q.box(7,19.91,-3.967,9.071,.113,6.594,.113,metal,pole)
 for(const y of [10.1,12.2,14.3])q.box(7,19.91,-3.961,y,.22,.107,.206,0x838b8c)
 // 로비 북서쪽의 낮은 흰 방과 뒷길을 향하는 유리벽. 서측 박공지붕은 여기까지 오지 않는다.
 const wash=k.rect(6,4.693,12.423,2.8,-2.908)
 q.mass(wash,0,9.123,'granite/blank',{autoRoof:false,roof:0x92a69b})
 q.box(6,8.561,2.87,8.664,7.94,.25,.34,0xada7a1)
 const high=[[-20.099,-18.941,10.138,11.288],[-15.688,-14.537,10.138,11.288],[-11.641,-10.481,10.138,11.288]]
 const elevated=k.rect(7,-19.976,-6.93,-3.732,-14.879)
 q.mass(elevated,8.513,15.579,'cnHall/blank',{roof:0xb8b9b8,autoRoof:false,cope:null})
 bays(q,7,-20.022,-6.833,8.557,15.537,high.map(([a,b,h,t])=>[a+.591,b+.591,h,t]),cnueSkin(0xc8c8c4,false),{div:1,o:-3.377,depth:.324})
 // 북쪽 황갈색 머리띠가 양 끝에서 꺾인다. 면마다 은색 원기둥 수가 다르다.
 for(const j of [2,3,4]){
  const l=E(k,j,wing)
  const sub={...k,edge:(i,p=wing)=>k.edge(i,p),box:(i,a,o,y,w,h,d,c,g=cube)=>k.box(i,a,o,y,w,h,d,c,g,wing)}
  glazing(k,j,-l+.124,l-.124,[[.37,3.021,2,.52],[3.021,4.482,2,.47],[4.482,6.384,2,.44]],{o:.263,pitch:1.561,frame:0x788184},wing)
  sub.box(j,0,.368,6.358,l*2+.611,2.62,.727,0xb58a5a)
  if(j===4)for(const s of [-l+.649,-3.863,4.018]){
   k.columns(j,[s],.614,.155,6.243,.643,0x9fa7a6,true,wing)
   for(const y of [1.79,3.489,5.203])sub.box(j,s,.614,y,.665,.049,.665,0x667171,pole)
  }
 }
}
designs[0]=k=>{
 k=painted(k)
 const d=3.45,q=lower(k,d),j=2,W=E(k,j),R=18.05
 seokwooHall(k,q)
 // 북쪽 도로에서 강당으로 바로 드는 문. 후면의 연갈색 띠가 유리벽을 감싼다.
 const north=k.edge(5),entry=level(...north.at(.8,1.42))-k.y0+.11
 glazing(k,5,-5.43,5.43,[[entry,entry+2.7,0],[entry+2.7,entry+3.32,1],[entry+3.32,6.28,2]],{o:.43,pitch:1.42,frame:0x587080})
 k.door(5,.8,.52,{main:false,w:5.4,h:2.82,y:entry,path:0,canopy:0,trim:0x958162})
 k.box(5,.8,2.03,entry+3.02,7.79,.34,3.69,0xd1d3d2)
 for(const a of [-2.85,-1.05,.85,2.75,4.51])k.box(5,a,2.02,entry+2.93,.076,.1,3.52,0xb3b5b4)
 k.box(5,0,.79,6.3,11.32,2.61,.247,0xb39578)
 // 석우25 2·3·5·9·15쪽. 건물 기준은 북쪽 지면이다. 필로티 돌판은 2층, 아래가 주차장 층이다.
 const body=26.63,cut=-13.52,top=k.rect(j,-W,body,0,-R)
 const east=k.rect(j,cut,body,0,-R),west=k.rect(j,-W,-28.84,0,-R)
 const pane=0x456e90,white=0xe1e4e2,skin=cnueSkin(0xc6c4bd,false,true)
 const crown=24,head=12.3,rise=3.9,roof=head+2*rise
 q.mass(east,0,head,{all:'gray/blank',3:'smoke/blank'},{autoRoof:false,cope:null})
 q.mass(west,0,head,'gray/blank',{autoRoof:false,cope:null})
 q.mass(top,head,roof,'gray/blank',{roof:0x7c968c,soffit:0xcdc9be,autoRoof:false,cope:null})
 // 항공에서 보이는 구멍 일곱 칸과 녹색으로 방수한 가장자리. 창 없는 계단실은 북쪽으로 물러난다.
 const grid=[-W+.34,-21.55,cut,-5.49,2.54,10.57,18.6,body]
 const cap=(s,o,w,b,h=.82)=>{
  q.box(j,s,o,crown-h,w,h,b,white)
  q.box(j,s,o,crown,w-.137,.017,b-.147,0x96b39e)
 }
 cap((body-W)/2,.33,W+body+.76,2.32)
 cap((body-W)/2,-7.29,W+body+.52,.41,.48)
 for(let i=0;i<grid.length;i++){
  const a=grid[i],end=!i||i===grid.length-1
  cap(a,-4.067,end?1.04:.38,6.48,end?.82:.49)
  q.box(j,a,.3,roof,end?.81:.57,crown-roof-.81,1.13,white)
  if(i===grid.length-1)continue
  const length=grid[i+1]-a
  if(i<6){
   for(const h of [.31,.68,1.03])q.box(j,a+.5*length,-.14,roof+h,length-.44,.057,.08,rail)
   for(let m=1;m<4;m++)q.box(j,a+length*m/4,-.14,roof,.046,1.09,.053,rail)
  }
 }
 q.box(j,(-W+18.6)/2,-.32,roof,W+18.6,.27,.67,0xc9c8c6)
 for(const a of [-13.52,-5.49,2.54,10.57,18.6]){
  q.box(j,a,-6.947,roof,.323,crown-roof-.286,.366,0xc9c9c6)
  q.box(j,a,-6.947,roof,.597,.219,.619,0x9d9a94)
 }
 q.box(j,-W+.31,.49,0,.82,roof,1.44,white)
 q.box(j,body,-7.13,roof,.49,crown-roof-.79,.44,white)
 q.mass(k.rect(j,cut,-5.49,-10.31,-R-.09),roof,crown,'gray/blank',{roof:0x99b39c,autoRoof:false})
 for(const x of [cut+.39,-5.88])q.box(j,x,-14.18,crown,.386,.115,7.58,0x92ab96)
 // K3 측면에서 흰 판벽과 계단탑은 별개로 보인다. 창 한 칸 다음에 셋으로 나눈 가로창이 놓인다.
 const slit=[]
 for(const y of [9.51,13.41,17.31]){
  slit.push([18.01,19.33,y,y+1.154],[19.78,24.51,y,y+1.154])
  for(const u of [21.328,22.968])q.box(j,u,.463,y,.089,1.154,.17,0x929ea1)
 }
 const sheet=cnueSkin(0xe7e6e2,false,true)
 bays(q,j,15.97,body+.41,8.25,crown-.071,slit,sheet,{o:.765,depth:.49,div:1})
 for(const [a,b,y,t] of slit){
  q.box(j,a+.082,.338,y,.078,t-y,.108,0x52606a)
  q.box(j,b-.082,.338,y,.078,t-y,.108,0x52606a)
 }
 bays(q,3,-9.7,-1.82,8.25,roof+.28,[],sheet,{o:-3.276,depth:.44,div:1})
 q.box(3,-7.91,-3.49,roof+.28,3.57,3.58,.44,white)
 // 동쪽 계단 사이의 유리 연결부와 북쪽 계단탑. 위 구멍은 벽을 통째로 막지 않고 상하 인방만 둔다.
 const tower=k.rect(3,.38,7.716,-.96,-3.86)
 q.mass(tower,0,crown-.07,'wtile/blank',{roof:0x96b499,autoRoof:false,cope:null})
 q.box(3,4.046,-1.706,0,7.34,3.74,3.534,0xb4b0a7)
 for(const a of [.458,7.651])q.box(3,a,-1.806,3.74,.242,crown-3.762,3.965,0xdfdfda)
 const glassRows=[]
 for(let h=3.9;h<roof-.1;h+=1.35)glassRows.push([h,Math.min(roof,h+1.35),2,.54])
 glazing(q,3,-1.93,.57,glassRows,{o:-2.91,pitch:1.21,frame:0x53606b,wide:.057})
 for(const u of [-1.82,.34])q.box(3,u,-3.11,3.92,.18,roof-3.92,.62,0xa9b1b5)
 // 중간참 세 곳에 폭이 다른 두 짝 창이 있다.
 const slot=[9.54,13.44,17.34].map(y=>[1.4,3.683,y,y+1.573])
 bays(q,3,.393,7.68,7.64,21.18,slot,skin,{o:.23,depth:.391,div:1})
 for(const [a,b,y,t]of slot)q.box(3,a+.777,-.055,y,.093,t-y,.161,0x777f83)
 for(const [a,b]of [[.39,1.4],[3.68,7.696]])q.box(3,(a+b)*.5,-.37,21.18,b-a,2.122,1.208,0xd5d6d1)
 q.box(3,4.04,-.37,23.302,7.292,.636,1.208,0xd5d6d1)
 q.box(3,4.042,-1.781,crown-.126,7.565,.127,4.058,0xd3d6d2)
 q.box(3,4.042,-1.775,crown,7.12,.017,3.656,0x95b39d)
 // 동측문은 판벽 안쪽으로 들어간 자리다. 계단의 세 디딤판과 벽체 사이 틈도 통행 판정에 반영한다.
 const sideY=.45,doorS=2.541,plinth=level(...k.edge(3).at(doorS,.785))+.127-k.y0
 for(const [a,b]of [[.39,1.386],[3.694,7.7]])q.box(3,(a+b)*.5,-.36,3.714,b-a,3.926,1.191,0xd3d2cc)
 q.box(3,2.54,-.36,7.084,2.327,.57,1.191,0xd3d2cc)
 k.open(k.rect(3,1.46,3.604,.78,-.635))
 k.door(3,doorS,-.74,{main:false,w:2.19,h:3.1,y:sideY,path:0,canopy:0,trim:0x777268})
 for(let n=0;n<3;n++){
  const y=lerp(sideY,plinth,n/3),b=-.681+n*.392
  k.box(3,doorS,b+.198,plinth-.48,2.309,y-plinth+.48,.396,0xb7b2a8)
  k.box(3,doorS,b+.372,y-.01,2.291,.014,.037,0x706c66)
  stacked.deck(k.rect(3,1.388,3.695,b+.394,b),k.y0+y,.13)
 }
 k.box(3,.914,.329,sideY+.766,.648,.498,.074,0xd7d6d4)
 k.box(3,.914,.371,sideY+.79,.637,.229,.014,0x253a77)
 k.box(3,doorS,.852,plinth-.036,1.96,.043,.646,0x454d4b)
 // 동쪽의 잔디 화단은 보도 쪽에서 낮고 광장 쪽에서는 한 층 높다. 판석 앞에 배수 공을 둔다.
 q.box(3,-4.23,.2,.13,9.239,4.121,1.36,0xcfcbc1)
 q.box(3,-4.23,.226,4.239,9.31,.127,1.438,0xbdbab2)
 q.box(3,-4.23,-1.84,3.994,9.16,.237,3.569,0x66793c)
 for(const u of [-8.115,-4.57,-.881]){
  q.box(3,u,.916,3.32,.154,.371,.088,0x847c72)
  q.box(3,u,.962,3.546,.113,.121,.066,0x545250)
 }
 solid.push(['석우관 동측 화단',0,k.rect(3,-8.953,.37,1.006,-.14),[]])
 for(const [a,h,c]of [[-7.63,1.23,0x9a4252],[-6.58,.84,0xb6697e],[-4.46,1.25,0x836956],[-1.48,1.49,0x555c39]]){
  q.box(3,a,-1,4.17,.095,h*.76,.095,0x635440,pole)
  for(const i of [-1,0,1])q.box(3,a+i*.363,-1+.29*i,4.17+h*.39,.992,h*(i?.517:.674),.994,i?c:c+0x080805,ball)
 }
 // 2층의 회색 유리 여섯 칸은 흰 띠 아래, 1층은 더 안쪽에 자리한다.
 const sideBay=windowRow(2.347,26.63,6,5.108,1.91,.817).map(([a,b,y,t])=>[a,b,y,t,[y+.548]])
 bays(q,j,2.35,body+.306,3.916,8.267,sideBay,skin,{o:.493,depth:.327,div:2})
 q.box(j,14.464,.778,7.401,24.945,.931,1.243,white)
 q.box(j,14.455,1.399,7.39,24.953,.092,.066,0xb3aca0)
 q.box(j,14.423,.84,3.795,24.833,.417,1.107,0xd4d2cd)
 const lowWindows=windowRow(4.04,20.076,4,.89,1.917,.841)
 bays(q,j,3.53,body-.02,.051,3.856,[...lowWindows,[20.471,23.824,.129,3.084]],skin,{o:.344,depth:.292})
 // 광장 쪽 지상층의 두 출입 부분과 그 사이 낮은 띠창.
 k.door(j,22.15,.59,{w:3.17,h:2.78,y:gPlaza(),path:0,canopy:0,main:false,trim:0x727877})
 function gPlaza(){return level(...k.edge(j).at(22.15,1.22))-k.y0+.145}
 k.door(j,1.16,.49,{w:4.9,h:2.74,y:level(...k.edge(j).at(1.16,1.87))-k.y0+.14,path:0,canopy:0,main:false})
 // 중앙 청색 판과 서쪽 은색 띠, 교차로에서 보이는 세 단의 수평 일사 차단판.
 function blueWall(a,b,levels,offset,side=false){
  const rows=[]
  for(const y of levels)rows.push([y,y+1.03,1,.64],[y+1.03,y+1.65,0],[y+1.65,y+rise,2])
  glazing(q,j,a,b,rows,{pitch:1.52,o:offset,frame:0xb6c4c4,wide:.082})
  const count=Math.round((b-a)/1.52),step=(b-a)/count
  for(const y of levels){
   for(let i=0;i<count;i++){
    const c=a+(i+.5)*step
    for(const [z,h]of [[1.065,.532],[1.696,rise-1.739]])q.box(j,c,offset+.06,y+z,step-.109,h,.031,z<1.3?0x324d60:i%4===1?0x456984:pane)
    q.box(j,c,offset+.049,y+.054,step-.078,.89,.029,side?0xd0d6d9:0x3c6284)
   }
   for(const h of [0,1.02,1.64])q.box(j,(a+b)/2,offset+.11,y+h,b-a,.078,.127,0xb6c0c0)
   // 남쪽 중앙의 좁은 환기창에는 하부 개폐틀이 한 줄 더 있다.
   for(let i=0;i<count;i++){
    const c=a+(i+.5)*step
    q.box(j,c,offset+.082,y+1.543,step-.087,.037,.036,0x687b86)
    q.box(j,c+step*.37,offset+.083,y+1.092,.037,.441,.035,0x707e84)
   }
  }
 }
 blueWall(-29.72,-21.55,[head,head+rise],.23,true)
 blueWall(-21.55,16,[head,head+rise],.53)
 blueWall(cut+.086,15.962,[8.4],.422)
 blueWall(cut+.086,2.432,[3.9],.415)
 for(let i=0;i<5;i++)q.box(j,9.226+i*1.481,.498,8.505,1.399,.794,.08,0xd2d6d8)
 glazing(q,j,cut+.095,3.56,[[.1,2.73,0],[2.73,3.905,1]],{pitch:1.493,o:.327,frame:rail})
 for(const s of [cut+.227,-5.49,2.54])q.box(j,s,.61,.059,.582,8.289,.88,white)
 for(const y of [2.84,3.5])q.box(j,-5.092,.64,y,16.831,.64,.53,0xc4bfb7)
 for(const y of [16.6,17.76,18.95]){
  q.box(j,8.541,1.07,y,14.863,.18,1.61,0xcccbc6)
  q.box(j,8.541,1.85,y-.05,14.863,.23,.092,white)
 }
 // 북쪽 긴 벽은 6개의 넓은 열과 2개의 좁은 열이다. 계단실은 5단 중 가운데 3단만 긴 창이다.
 const rear=E(k,4),gridY=[4.975,9.455,13.355,17.255],rearWindows=[],stairWindows=[]
 for(let i=0;i<4;i++){
  const y=gridY[i],h=i?1.745:1.9
  for(let col=0;col<8;col++){
   const u=-23.818+col*4.016,b=col<6?1.334:.881
   rearWindows.push([u-b,u+b,y,y+h,[y+(i?.712:.753)]])
  }
 }
 for(const [y,h]of [[5.02,1.89],[8.51,2.835],[12.41,2.835],[16.31,2.835],[20.21,1.856]]){
  const bars=h>2?[y+.963,y+1.851]:[y+.937]
  stairWindows.push([6.791,8.54,y,y+h,bars])
 }
 const northTop=14.304
 bays(q,4,-25.968,6.254,3.25,20.199,rearWindows,skin,{o:.52})
 bays(q,4,6.254,northTop,3.37,crown-.086,stairWindows,skin,{o:.724,depth:.424,div:1})
 for(const [a,b,y,t,c]of stairWindows)q.box(4,7.661,.432,c[0],.072,(c[1]??t)-c[0],.081,0x727c80)
 const upper=[]
 for(const y of [13.355,17.255]){
  upper.push([14.559,17.705,y-1.023,y+1.751,[y-.103,y+.72]])
  for(const u of [19.984,24.006,27.955])upper.push([u-1.322,u+1.322,y,y+1.746,[y+.66]])
 }
 bays(q,4,northTop,rear+.581,head,20.15,upper,skin,{o:.449})
 for(const [a,b,y,t,c]of [...rearWindows,...stairWindows,...upper]){
  const off=a>6&&a<10?.778:.565
  trimWindow(q,4,a,b,y,t,off,0x8c8982)
  q.box(4,(a+b)/2,off+.112,t,b-a+.399,.139,.462,0x918c84)
  q.box(4,(a+b)/2,off+.091,y-.132,b-a+.301,.128,.422,0x938d84)
  for(const h of c)q.box(4,(a+b)/2,off-.163,h,b-a,.048,.098,0x929a9b)
  if(b-a>3)for(const x of [a+.855,b-.855])q.box(4,x,.272,y,.047,t-y,.066,0x8e9ca6)
 }
 for(const u of [9.748,11.497,13.261])for(const h of [5.13,9.02]){
  q.box(4,u,.824,h,.193,.546,.221,0x666b68)
  q.box(4,u,.944,h+.064,.128,.379,.032,0xb5b2aa)
 }
 // 북쪽 끝의 무창벽은 열린 필로티의 뒷부분까지 감싼다.
 bays(k,3,-8.96,-1.652,.453,8.86,[],skin,{o:.159,depth:.154,poly:east})
 // 북쪽 평지에서 바로 이어지는 돌판과 2층 높이의 필로티. 통로 가운데만 유리 난간의 연결교가 지난다.
 const floor=.45,pass=k.rect(j,-28.82,cut,.5,-R-.4),ceiling=head-d
 k.mass(pass,.19,floor,'granite/blank',{roof:0xc8c6bf,soffit:0x969598,autoRoof:false,cope:null})
 stacked.deck(pass,k.y0+floor,.26)
 // 대계단 상단부터 북쪽까지 끊기지 않는 두 색 판석과 금속 덮개.
 for(let v=-17.901;v<.401;v+=.891)k.box(j,-21.176,v,floor+.003,15.249,.008,.021,0x989694)
 for(let s=-28.157;s<cut;s+=.892)k.box(j,s,-8.945,floor+.002,.018,.009,18.833,0x999897)
 for(const v of [-18.307,-13.623,-3.42,.37])k.box(j,-21.16,v,floor+.003,14.964,.011,.118,0x9aa09f)
 // 계단 아래는 흙과 기초, 서쪽에만 보가 있는 차로가 드러난다.
 stacked.wall(k.rect(j,-23.523,cut,.5,-16.98),k.y0-5.1,k.y0+.19)
 stacked.wall(k.rect(j,-28.86,-23.523,-12.36,-17),k.y0-5.3,k.y0+.19)
 k.open(k.rect(j,-28.68,cut-.19,2,-R-2))
 k.box(j,-21.175,-R/2,ceiling-.11,15.321,.12,R+.1,0xd0ccc0)
 for(let a=-28.66;a<cut;a+=1.12)k.box(j,a,-9,ceiling-.126,.025,.016,17.94,0x948e85)
 for(let o=-.3;o>-18;o-=1.12)k.box(j,-21.175,o,ceiling-.132,15.301,.017,.021,0xa6a19a)
 for(const o of [-.16,-8.44,-R+.95]){
  k.columns(j,[-21.55],o,floor,ceiling-floor,.926,0xc6cdcf)
  for(let y=.58;y<ceiling;y+=1.28)k.box(j,-21.55,o,y,.939,.036,.939,0x7e878a,pole)
 }
 const bridgeY=floor+4.5
 k.box(j,-21.175,-8.44,bridgeY-.76,15.322,.76,3.51,0xb1b4b4)
 stacked.deck(k.rect(j,-28.84,cut,-6.685,-10.195),k.y0+bridgeY,.76)
 for(const o of [-6.68,-10.2]){
  const sign=o>-9?1:-1
  stacked.wall(k.rect(j,-28.87,cut+.02,o+.156,o-.156),k.y0+bridgeY-.75,k.y0+bridgeY+1.09)
  for(let i=0;i<12;i++){
   const u=-28.792+i*1.267
   k.box(j,u+.634,o+.025*sign,bridgeY-.72,1.251,.66,.049,0xd3d4cf)
   k.box(j,u+.634,o,bridgeY,1.217,.928,.055,0x3e647d,plain)
   k.box(j,u+.634,o+.045*sign,bridgeY+.109,1.22,.027,.04,0x7c9499)
   k.box(j,u,o,bridgeY-.02,.075,1,.072,0xadb5b6)
  }
  for(const h of [0,.95])k.box(j,-21.175,o,bridgeY+h,15.313,.066,.082,0xc9cdcb)
 }
 // 대계단 상부 현관 양옆은 유리벽이다.
 const sideRows=[[floor,3.25,2,.63],[3.25,bridgeY,2,.52],[bridgeY,7.6,2,.67],[7.6,ceiling-.11,2,.57]]
 for(const [wall,i]of [[west,1],[east,3]])glazing(k,i,i===3?-1.68:-8.92,8.92,sideRows,{pitch:1.5,o:.091,frame:0xa4adae},wall)
 const stair=seokwooSteps(k,j,floor)
 k.box(3,.005,.261,floor-.011,3.872,.033,.617,0x6e746f,plain,east)
 k.door(3,0,.27,{w:3.4,h:2.8,y:floor,path:0,approach:6,canopy:0},east)
 // N0에서 필로티 오른쪽 문과 차양은 북쪽 홀 입구에 붙어 있다. 안쪽에는 긴 의자가 놓인다.
 for(const offset of [-13.46,-11.035]){
  for(const u of [-28.644,-28.538,-28.432,-28.326])k.box(j,u,offset,floor+.416,.088,.063,1.932,0x8e6250)
  for(const y of [.592,.719,.846])k.box(j,-28.71,offset,floor+y,.056,.098,1.932,0x7a4934)
  for(const v of [offset-.742,offset+.742]){
   k.box(j,-28.71,v,floor,.058,.969,.067,0x535657)
   k.box(j,-28.349,v,floor,.06,.417,.064,0x535657)
   k.box(j,-28.528,v,floor+.351,.476,.066,.062,0x535657)
  }
  stacked.wall(k.rect(j,-28.789,-28.242,offset+.985,offset-.984),k.y0+floor-.016,k.y0+floor+.986)
 }
 // 가운데 기둥 아랫부분에 둘러진 낮은 평상은 필로티 층에서만 막힌다.
 for(let n=0;n<16;n++){
  const a=(n+.5)*Math.PI/8,[x,z]=k.edge(j).at(-21.55,-8.44)
  const u=x+Math.cos(a)*.878,v=z+Math.sin(a)*.878
  part(u,k.y0+floor+.405,v,.621,.084,.342,0x825440,-a,plain)
  if(n%2)part(u,k.y0+floor,v,.046,.404,.09,0x3f4140,-a)
 }
 const ring=Array.from({length:16},(_,i)=>k.edge(j).at(-21.55+Math.cos(i*Math.PI/8)*1.217,-8.44+Math.sin(i*Math.PI/8)*1.217))
 stacked.wall(ring,k.y0+floor,k.y0+floor+.486)
 // 지하 입구. 아래 차로와 윗참의 경계를 분리한다. 주차장 내부의 분기와 차단기는 사진 밖이다.
 const g=floor-3.9
 // 안쪽의 실내 배치는 미상이다. 사진에 드러난 범위까지만 어두운 주차 바닥과 구조 깊이를 둔다.
 for(let i=0;i<4;i++){
  const v=-10.296-i*.586
  k.box(j,-26.193,v,g-2.216,5.384,.68,.596,0x434445-i*0x050505)
  k.box(j,-26.193,v,g+2.969,5.59,.467,.59,0x414543-i*0x070707)
  for(const u of [-28.76,-23.615])k.box(j,u,v,g-1.618,.35,4.67,.606,0x4b4c48-i*0x060605)
 }
 k.box(j,-26.19,-12.64,g-2.089,5.87,5.232,.29,0x2b2e31)
 k.box(j,-26.2,-4.93,g+3.137,5.6,.484,11.46,0x50504e)
 k.box(j,-26.2,.67,g+3.043,5.65,.757,.53,0xc8c5bf)
 k.box(j,-26.2,.79,g+3.8,5.74,.097,.45,0xdedbd3)
 for(let v=-.43;v> -10.3;v-=2.18){
  k.box(j,-26.191,v,g+3.046,5.21,.099,.217,0x4e4e4c)
  if(v< -3)for(const s of [-28.554,-23.827])k.box(j,s,v,g-1.637,.296,4.761,.386,0x60615d)
 }
 for(let i=0;i<=6;i++)k.box(j,-28.88+i*.9,.95,g+3.19,.024,.81,.03,0x858883)
 for(const u of [-28.82,-23.56]){
  // 지하차로 벽체와 입구의 굵은 석재 마감, 안쪽 콘크리트 기둥은 각각 실제 두께만큼만 막는다.
  stacked.wall(k.rect(j,u-.205,u+.205,.8,-12.661),k.y0+g-2.39,k.y0+floor-.196)
  stacked.wall(k.rect(j,u-.235,u+.235,.9,.22),k.y0+g-.327,k.y0+g+3.135)
  const column=u< -26?-28.554:-23.827
  for(let v=-4.79;v> -10.3;v-=2.18)
   stacked.wall(k.rect(j,column-.148,column+.148,v+.193,v-.193),k.y0+g-1.637,k.y0+g+3.124)
  k.box(j,u,-4.93,g-2.12,.41,5.6,11.46,0x706f6a)
  k.box(j,u,.56,g-.327,.47,3.462,.68,0xb2b1a8)
  for(const h of [.991,2.27])k.box(j,u+(u<-26?.21:-.21),-4.93,g+h,.056,.05,11.29,0x45494a)
 }
 for(const u of [-27.6,-24.8])for(const v of [-1.68,-6.23])k.box(j,u,v,g+3.022,.154,.099,1.62,0xbfc1b4)
 // 수평 난간은 위층의 발밑부터 막는다. 아래쪽은 차로가 뒤판에서 끝난다.
 stacked.wall(k.rect(j,-29.32,-23.38,.885,.231),k.y0+floor-.101,k.y0+floor+1.131)
 stacked.wall(k.rect(j,-29.21,-23.12,-12.244,-12.997),k.y0+g-2.241,k.y0+floor-.196)
 for(let u=-28.78;u<-23.44;u+=.88)k.box(j,u,.72,floor-.12,.052,1.15,.052,rail,pole)
 for(const h of [.29,.52,.75,1])k.box(j,-26.14,.73,floor+h,5.47,.045,.05,0x9b9c99)
 land.extra.push(()=>{
  const q=k.edge(j).at
  // 입구 옆의 수직 배관, 도로와 뒤쪽 석재 진입판의 접점
  for(const u of [-29.13,-28.97]){
   for(const v of [3.46,5.72]){
    k.box(j,u,v,g+.13,.076,3.54,.076,0xb2b4b2,pole)
    k.box(j,u,v,g+1.05,.158,.43,.21,0x888c8e)
   }
   k.box(j,u,4.59,g+3.59,.077,.077,2.39,0xb2b4b2)
  }
  // 좌측 흰 배관의 두 꺾임과 벽에 붙은 함체와 그 옆 작은 검정 부속. 용도는 미확인.
  for(const u of [-29.071,-28.881]){
   for(const v of [2.13,3.464]){
    tie(k,j,[u,v,g+3.07],[u+.107,v,g+3.332],.091,0xd3d4ce)
    k.box(j,u,v,g+.319,.092,2.792,.092,0xd3d4ce,pole)
    for(const h of [.501,1.762,3.017])k.box(j,u,v,g+h,.128,.052,.128,0x797e7c,pole)
   }
   k.box(j,u+.11,2.791,g+3.281,.089,.094,1.416,0xd3d4ce)
   k.box(j,u+.139,2.153,g+1.166,.293,.742,.413,0x848983)
   k.box(j,u+.287,2.153,g+1.483,.028,.202,.331,0xb3b4ad)
  }
  k.box(j,-28.434,.98,g+2.773,.264,.164,.521,0x858c89)
  k.box(j,-28.432,1.241,g+2.793,.142,.127,.061,0x3d4346,pole)
  cnueYards.push(k.rect(j,-28.564,-23.806,1.059,-12.235))
  paving(k.rect(j,-28.76,-11.93,-18.36,-22.12),0xb9b8b3,.119)
  for(const p of [k.rect(j,-28.64,-8.7,-22.12,-26),k.rect(j,-28.67,-20.4,-25.96,-31.47)]){
   cnueEntries.push(p);reservePaving(p)
  }
  const curve=(s,a,b)=>Array.from({length:Math.ceil(4*(b-a))+1},(_,i)=>q(s,a+i*.25))
  for(let u=-28.441;u< -23.893;u+=.086){
   const [x,z]=q(u,-.118)
   part(x,level(x,z)+.149,z,.037,.017,.272,0x676762,k.edge(j).r)
  }
  for(const v of [-.272,.012])ribbon([q(-28.459,v),q(-23.927,v)],.037,.168,0x777a77,model,false)
  ribbon([q(-28.459,-.132),q(-23.927,-.132)],.275,.137,0x343733,model,false)
  for(const u of [-28.34,-24.03]){
   ribbon(curve(u,-10.5,1.125),.11,.18,0xede9e2,model,false)
   ribbon(curve(u+(u<-26?-.17:.17),-10.5,.75),.168,.198,0xada696,model,false)
  }
  // W117~118N과 양사 항공. 대계단 옆 은행나무부터 원형 정원의 세 테두리까지 같은 보도면을 쓴다.
  // 중앙 화단을 지나는 안쪽 반경과 사각 블록 치수·꽃 수는 추정이다.
  const first=stair.end-.016,axis=k.edge(j).r,cos=Math.cos(axis),sin=Math.sin(axis)
  const [originX,originZ]=q(0,0),u0=12.223,v0=26.972
  const points=[[-24.04,first],[-10.184,first],[-13.949,.429],[29.636,.422],[29.628,5.289],[27.587,6.923],[24.8,7.295],[20.496,7.321],[18.649,8.514],[18.323,12.021],[20.013,16.193],[21.453,18.622],[23.247,21.498],[23.914,23.528],[23.768,25.672],[21.786,27.343],[20.537,29.47],[20.573,32.18],[21.691,34.33],[22.251,37.112],[21.844,39.308],[19.73,42.679],[18.331,43.674],[3.417,43.639],[1.216,42.545],[-6.756,42.849],[-12.891,42.173],[-14.019,43.178],[-14.107,48.138],[-20.84,48.422],[-23.029,47.13],[-24.517,45.418],[-24.792,38.147]]
  const p=points.map(a=>q(...a))
  const width=mobileGraphics?1536:2048,flooring=surface(width),factor=width/56
  flooring.scale(factor,factor);flooring.translate(25,2)
  flooring.fillStyle='#887b6d';flooring.fillRect(-25,-2,56,56)
  const clay=['#ad7764','#ac705f','#b77660','#a36756','#bb8972','#b67660']
  const neutral=['#c8beb0','#c7bca9','#c2b9a9','#b7afa2','#c4bbae','#c4bbae','#d3caba']
  // 열마다 절반씩 어긋난 보도블록. 차로 옆 한 줄만 안쪽을 넓은 적색 사각으로 채운다.
  for(let b=-12;b<269;b++){
   const v=1.785+.201*b
   for(let a=-129;a<157;a++){
    const u=.185+a*.201+.1*(b%2)
    const seed=Math.abs(Math.round(Math.sin(13.71*a+16.271*b)*53947))
    const x=Math.abs(u-4.02*Math.round((u-.185)/4.02)-.185)
    const z=Math.abs(v-4.02*Math.round((v-1.785)/4.02)-1.785)
    const red=x<.198||z<.198||u< -16.076&&u> -20.157&&x>.922&&z>.944
    const colors=red?clay:neutral
    flooring.fillStyle=colors[seed%colors.length]
    flooring.fillRect(u-.101,v-.101,.19,.189)
   }
  }
  const tau=Math.PI*2
  flooring.save();flooring.translate(u0,v0)
  function ring(r,color){
   flooring.fillStyle=color
   flooring.beginPath();flooring.arc(0,0,r,0,tau);flooring.fill()
  }
  ring(12.38,'#c9c5b9')
  // 같은 중심을 갖는 화강석 줄눈과 더 짙은 회색 경계 세 줄을 판석 안에 새긴다.
  for(let i=0;i<16;i++){
   const r=12.349-i*.511,n=Math.ceil(r*tau/.837),a=i%2*.039
   for(let j=0;j<n;j++){
    const q=j*tau/n+a,b=(j+1)*tau/n+a
    flooring.beginPath();flooring.arc(0,0,r,q,b)
    flooring.arc(0,0,r-.511,b,q,true);flooring.closePath()
    flooring.fillStyle=['#cfcec2','#d2cfc3','#ccc9be','#c6c5bb'][(j*17+i)%4]
    flooring.fill();flooring.lineWidth=.018;flooring.strokeStyle='#a19e94';flooring.stroke()
   }
  }
  for(const radius of [6.267,10.112,12.118]){
   flooring.strokeStyle='#777c74';flooring.lineWidth=.243
   flooring.beginPath();flooring.arc(0,0,radius,0,tau);flooring.stroke()
  }
  ring(4.157,'#655645');flooring.restore()
  const flowers=[[-8.091,20.661],[-6.936,24.661],[-5.885,28.704],[-4.914,32.71],[-3.752,36.713]]
  for(const [a,b]of flowers){
   const z=Math.abs(b-v0),end=u0-Math.sqrt(12.53**2-z*z)
   flooring.fillStyle='#665043';flooring.fillRect(a,b-.67,end-a,1.34)
  }
  reservePaving(p)
  cnueTiles.push({p,h:.105,c:flooring,uv:(x,z)=>[(25+(x-originX)*cos-(z-originZ)*sin)/56,1-(2+(x-originX)*sin+(z-originZ)*cos)/56]})
  const disc=[]
  for(let i=0;i<52;i++){
   const t=i*tau/52,[x,z]=q(u0+4.141*Math.cos(t),v0+4.141*Math.sin(t))
   part(x,level(x,z)+.136,z,.493,.316,.336,0xafa89b,axis+Math.PI/2-t,plain)
   disc.push(q(u0+4.271*Math.cos(t),v0+4.271*Math.sin(t)))
  }
  stacked.wall(disc,level(...q(u0,v0))-.163,level(...q(u0,v0))+.612)
  for(let i=0;i<81;i++){
   const t=i*2.399963,r=Math.sqrt(i)*.411
   const [x,z]=q(u0+Math.cos(t)*r,v0+Math.sin(t)*r)
   bushes.push([x,z,.937+.151*Math.sin(t),1.532,0x7c9844])
   if(i>28)petals.push([x,z,.884+.18*Math.cos(t*3),1.384,i%3===1?0xae2b4c:0xc04567])
  }
  for(const [a,b]of flowers){
   const end=u0-Math.sqrt(12.53**2-(b-v0)**2)
   const n=Math.ceil((end-a)/.646)
   const box=(u,v,w,d)=>{const [x,z]=q(u,v);part(x,level(x,z)+.14,z,w,.179,d,0xa6a092,axis,plain)}
   for(const s of [-1,1])box(s<0?a:end,b,.123,1.419)
   for(let i=0;i<n;i++){
    const u=lerp(a,end,(i+.5)/n)
    for(const s of [-1,1])box(u,b+s*.669,(end-a)/n-.011,.135)
    bushes.push([...q(u,b),.805+.136*Math.cos(i),1.347,0x789e5c])
   }
   if(b>22&&b<35)bushes.push([...q(a+.147,b),1.465,1.917,0x83a14d])
  }
  for(const [u,v,h] of [[-11.871,45.718,5.811],[-7.991,45.682,4.575],[4.478,46.062,4.3],[23.23,29.724,7.538],[26.19,32.955,7.718]]){
   if(!onLane(...q(u,v),-1,1.33))pine(...q(u,v),h,u)
  }
  // W117N 사각 나무틀 안쪽의 검은 주물판은 가운데 구멍에서 바깥으로 벌어지는 살 형태다.
  const trees=[14.267,18.542,22.986,27.364,31.821,36.299,40.871].map(v=>q(-21.434,v))
  for(const [x,z]of trees){
   const h=level(x,z),b=gateFrame(x,z,axis)
   part(x,h+.184,z,1.431,.044,1.431,0x584d3d,axis,plain)
   for(const d of [-.665,.665])for(const sign of [-1,1]){
    const [X,Z]=b.at(sign>0?d:0,sign>0?0:d)
    part(X,level(X,Z)+.191,Z,sign>0?.091:1.421,.063,sign>0?1.421:.091,0xd1cbbb,axis,plain)
   }
   for(let i=0;i<48;i++){
    const r=i*tau/48,c=Math.cos(r),s=Math.sin(r),L=.647/Math.max(Math.abs(c),Math.abs(s))
    const M=(L+.222)*.5,[a,d]=b.at(M*c,M*s)
    part(a,h+.222,d,L-.222,.014,.022,0x5d5c4c,axis-r,plain)
   }
   standFoot(b,0,0,.583,.581,.979)
  }
  const lamp=gateFrame(...q(-21.443,16.382),axis)
  lamp.put(0,0,.158,.291,.281,.293,0x77736c,plain)
  lamp.put(0,0,.44,.145,4.731,.145,0x828486,pole)
  lamp.put(0,0,5.108,.511,.112,.512,0x525554,pole)
  lamp.put(0,0,5.217,.438,.398,.438,0xe4e3d9,ball)
  lamp.put(0,0,5.551,.582,.161,.582,0x474d4d,pole)
  standFoot(lamp,0,0,.25,.245,5.712)
  const before=seed
  plantTrees(trees.map(([x,z],i)=>[x,z,0,{kind:'tree',shape:'wide',height:[8.11,8.5,8.78,8.35,9.17,8.905,8.63][i],width:[4.611,4.883,4.907,5.073,5.139,4.751,4.698][i],trunk:[.241,.247,.257,.232,.251,.261,.277][i],angle:37*i,lean:(i-3)*.72,color:i%2?'#dceba9':'#e1e4ae'}]))
  seed=before
 })
 // 얇은 판석 위의 검은 띠와 바닥 뚜껑. 보행 중심에는 석주를 두지 않는다.
 for(const [a,v]of [[-19.5,-15.54],[-25.65,-15.54],[-25.65,-12.9],[-19.5,-4.21],[-15.493,-14.82],[-15.493,-10.073]]){
  k.box(j,a,v,floor,1.62,.017,1.62,0x716f6c)
  k.box(j,a,v,floor+.016,1.32,.015,1.32,0xbab9b4)
 }
 for(const a of [-28.27,-24.8,-14.041]){
  k.box(j,a,-18.38,floor-.09,.4,.56,.4,0xc6c5be)
  solid.push(['석우관 북쪽 사각 석주',0,k.rect(j,a-.199,a+.199,-18.18,-18.58),[]])
 }
 // 후면 낮은 환기구와 끊기는 수평 빗물받이. 전단벽 옆 선홈통은 지면까지 내려온다.
 for(const [a,b]of [[-25.87,-18.36],[-14.308,-10.833],[-6.983,.263],[.573,2.684]]){
  q.box(4,(a+b)/2,.848,4.222,b-a,.206,1.016,0x9c9e9d)
  q.box(4,(a+b)/2,1.31,4.137,b-a,.207,.094,0x6f7779)
  for(let u=a+.26;u<b;u+=1.847)q.box(4,u,.938,3.97,.095,.19,.74,0x63686b)
 }
 for(const a of [-23.95,-19.906,-11.804,-3.862,.17]){
  q.box(4,a,.711,3.804,2.319,.435,.172,0x595959)
  q.louvers(4,a-1.143,a+1.143,3.842,.389,.103,.797,0x999795)
 }
 for(const s of [-25.689,-9.76,-1.68,6.197,13.888]){
  const o=s>5?.924:.703
  q.box(4,s,o,3.62,.126,16.562,.126,0x93999a,pole)
  for(let h=4.22;h<20;h+=3)q.box(4,s,o,h,.16,.08,.16,rail,pole)
  tie(q,4,[s,o,4.6],[s+.302,o+.414,4.133],.135,0x868888)
  q.box(4,s+.302,o+.414,3.296,.148,.879,.148,rail,pole)
 }
 // 공사 내역에서 확인되는 5세트와 항공의 긴 설비 열. 기존 6개 외함의 수는 추정으로 유지한다.
 for(const v of [-17.446,-16.271])q.box(j,6.49,v,roof+.079,21.76,.142,.18,0x9ca59f)
 for(const [m,s]of [-2.362,.758,3.877,7.183,10.301,13.421].entries()){
  q.box(j,s,-16.87,roof,.164,.296,2.42,0x646d70)
  for(const x of [s-.92,s+.92])q.box(j,x,-16.87,roof,.183,.293,2.017,0x737779)
  q.box(j,s,-16.87,roof+.259,2.555,1.062,1.355,0xbcc0b9)
  for(const u of [s-.611,s+.611]){
   q.box(j,u,-16.87,roof+1.32,1.058,.056,1.058,0x454f4f,pole)
   q.box(j,u,-16.87,roof+1.372,.263,.072,.263,0x919b9a,pole)
   for(let i=-2;i<=2;i++)q.box(j,u+.176*i,-16.87,roof+1.374,.034,.031,1.047-.071*i*i,0x95a09e)
   q.box(j,u,-16.186,roof+.396,1.109,.76,.042,0x657479)
   for(let h=.483;h<1.175;h+=.109)q.box(j,u,-16.145,roof+h,1.099,.038,.044,0x9ca4a1)
  }
  for(const x of [s-.56,s+.56]){
   q.box(j,x,-16.071,roof+.076,.079,.3,.079,0xa2b2b5,pole)
   q.box(j,x,-15.687,roof+.069,.075,.086,.84,0xa4b5b5)
  }
  if(m===0||m===5)q.box(j,s,-16.893,roof+.342,2.64,.109,.093,0x7f8d8f)
 }
 for(const x of [-4.947,16.035])q.box(j,x,-15.277,roof,.447,.276,1.166,0xafb4b3)
 q.box(j,5.186,-15.249,roof+.068,21.851,.171,.414,0xa6aeb0)
 for(const s of [-13.526,-5.49,26.628])q.box(j,s,-17.97,roof,.232,.462,.17,0xbbb5ad)
 // 실내 방향을 바라보던 시작점만 광장으로 옮기고 실제 문 좌표는 유지한다.
 land.extra.push(()=>{targets[0].entry=k.edge(2).at(-16.6,25.8)})
 // 측문 앞 보행 폭을 비워 자동 수목이 문과 겹치지 않게 한다.
 const pad=k.rect(3,-.25,4.39,5.92,.04)
 land.extra.push(()=>{
  const covers=(x,z)=>inside(pad,x,z)
  land.paved.push(covers);clearBeds(covers)
  paving(k.rect(3,.42,3.58,3.55,.04),0xaea99e,.136)
 })
 // 홀 접점의 계단탑과 지하차도 옆 섬
 const hub=k.rect(2,-34.98,-29.23,18.71,-6.25)
 solid.push(['석우홀 동측 계단탑',0,hub,[]])
 q.mass(hub,0,17.21,'cnHall/blank',{roof:0x899b94,autoRoof:false})
 bays(q,0,-2.85,2.85,.1,17.16,[1.2,5.12,9.15,13.25].map(y=>[-1.41,.85,y,y+2.82,[y+1.36]]),skin,{poly:hub,o:.49})
 for(const a of [-34.83,-29.43])q.box(2,a,18.95,0,.44,17.32,1.38,0xe6e5df)
 // 동측문의 방향판과 문설주 밑 경계.
 k.box(3,.915,.388,sideY+1.118,.249,.042,.019,0x384455)
 k.box(3,.816,.389,sideY+1.096,.093,.089,.017,0x384455)
}
// 외부 계단의 발판과 참에는 보행 중 풀잎이 솟지 않아야 한다. 지면에 놓인 판만 잔디 지도에 옮긴다.
// 교목·관목의 배치가 끝난 뒤 한 번 처리하므로 수목 생성 순서와 고가 통로 밑 녹지는 그대로 남는다.
const stairGround=[]
queueMicrotask(()=>{
 if(typeof turf==='undefined'||!turf)return
 const n=Math.sqrt(turf.length),d=D.size/n
 const at=x=>Math.floor(x/d+n/2)
 for(const [poly,h]of stairGround){
  const xs=poly.map(p=>p[0]),zs=poly.map(p=>p[1])
  const x0=Math.max(0,at(Math.min(...xs)-.389)),x1=Math.min(n-1,at(Math.max(...xs)+.389))
  const z0=Math.max(0,at(Math.min(...zs)-.389)),z1=Math.min(n-1,at(Math.max(...zs)+.389))
  for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){
   if(!turf[j*n+i])continue
   const x=(i+.5-n/2)*d,z=(j+.5-n/2)*d
   if((inside(poly,x,z)||edgeDistance(poly,x,z)<.353)&&Math.abs(h-level(x,z))<.874)turf[j*n+i]=0
  }
 }
 stairGround.length=0
})
// 길의 경사를 따라 한쪽 끝이 짧아지는 돌 계단. 보행과 화면에서 같은 디딤판을 쓴다.
function cutSteps(k,rows,finish=0xc1b6a8,face=0x975c43,map=null){
 const verts=[],colors=[],plans=[]
 function tri(a,b,c,tint){
  const tone=new T.Color(tint)
  verts.push(...a,...b,...c)
  for(let i=0;i<3;i++)colors.push(tone.r,tone.g,tone.b)
 }
 for(const [p,h] of rows){
  const y=k.y0+h
  const points=p.map(([x,z])=>[x,y,z])
  for(const [i,j,m] of T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])){
   tri(points[i],points[m],points[j],finish)
  }
  for(let i=0;i<p.length;i++){
   const a=points[i],b=points[(i+1)%p.length]
   const c=[a[0],Math.min(y-.28,level(...p[i])-.15),a[2]]
   const d=[b[0],Math.min(y-.28,level(...p[(i+1)%p.length])-.15),b[2]]
   const e=[a[0],y-.043,a[2]],f=[b[0],y-.043,b[2]]
   tri(a,e,f,finish);tri(f,b,a,finish)
   tri(e,c,d,face);tri(d,f,e,face)
  }
  plans.push([p,y])
 }
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 geom.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 if(map){
  const uv=new Float32Array(verts.length/3*2)
  for(let i=0,j=0;i<verts.length;i+=3){
   uv[j++]=verts[i]/1.873;uv[j++]=(verts[i+2]+verts[i+1])/1.873
  }
  geom.setAttribute('uv',new T.BufferAttribute(uv,2))
 }
 geom.computeVertexNormals()
 const mesh=new T.Mesh(geom,new T.MeshStandardMaterial({map,vertexColors:true,side:T.DoubleSide,roughness:.91}))
 mesh.castShadow=mesh.receiveShadow=true
 mesh.userData.idx=k.id;mesh.userData.raised=true
 model.add(mesh);pickables.push(mesh)
 stairGround.push(...plans)
 const all=plans.flatMap(([p])=>p),xs=all.map(q=>q[0]),zs=all.map(q=>q[1])
 const x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs)
 platforms.push((x,z)=>{
  if(x<x0||x>x1||z<z0||z>z1)return
  for(const [p,y]of plans)if(inside(p,x,z))return y
 })
}
// 2026 실과관 외 3동 내역과 R26TB01955171의 차양 2종. 제품 치수와 물량은 대조, 배분 방향과 색은 추정.
function libraryCover(k,top){
 const j=12,e=k.edge(j),metal=0x8e9799,white=0xdadbd5
 const pt=(s,v,h)=>{const [x,z]=e.at(s,v);return [x,k.y0+top+h,z]}
 const wall=k.y0+top
 // 80㎡ 포천석 바닥의 둘레 구배를 받는 9m 배수 덮개, 기둥 밑 보호관.
 for(let r=1;r<14;r++){
  const v=.588*r
  const end=v<5.802?5:Math.max(1.51,5.09-1.46*(v-5.8))
  k.box(j,(-4.968+end)*.5,v,top+.003,end+4.968,.006,.016,0x8c8984,plain)
 }
 for(let i=1;i<17;i++){
  const u=-5.08+i*.596,depth=u<1.62?7.984:u<3?7.56:u<4.1?7.013:6.004
  k.box(j,u,depth*.5,top+.003,.014,.007,depth,0x8d8b85,plain)
 }
 k.box(j,.013,.663,top+.011,9,.023,.156,0x717578,plain)
 for(let i=0;i<81;i++)k.box(j,-4.417+i*.11,.66,top+.031,.033,.009,.138,0x454a46,plain)
 const leg=(s,v,h)=>{
  k.box(j,s,v,top,.269,.088,.273,metal,plain)
  k.box(j,s,v,top+.062,.105,h-.051,.105,0x878887,pole)
  k.box(j,s,v,top+.078,.138,1.5,.138,0x764834,pole)
  for(const y of [.08,1.517,h-.17])k.box(j,s,v,top+y,.154,.068,.154,metal,pole)
  stacked.wall(k.rect(j,s-.182,s+.182,v+.182,v-.182),wall,wall+h)
 }
 // 두 지붕은 다른 높이로 맞물린다. 첫 번째는 양끝 같은 높이의 아치, 두 번째는 벽에서 바깥으로 낮아진다.
 const arc=x=>2.589+Math.sqrt(19.19-(x-2.62)**2)-3.508
 const shed=x=>3.257-.043*x-.00636*x*x
 const seam=8.736,one=46/seam,two=54/seam
 const x0=-5.024,x1=x0+one,x2=x1+two
 const ribs=(a,b,fun,along=false)=>{
  const nodes=(s,t,y=0)=>along?pt(t,s,fun(s)+y):pt(s,t,fun(s-a)+y)
  const low=along?.315:a,high=along?seam+.315:b
  const left=along?a:.315,right=along?b:seam+.315
  // 12단 원호를 따라 횡부재와 차양막의 이음부를 한 망으로 붙인다.
  const n=12,m=along?6:8,verts=[],colors=[]
  for(let i=0;i<n;i++){
   const u=lerp(low,high,i/n),v=lerp(low,high,(i+1)/n)
   for(let r=0;r<m;r++){
    const c=new T.Color(r%2?0xe4e1d6:0xb77c64)
    const t=lerp(left,right,r/m),s=lerp(left,right,(r+1)/m)
    for(const [x,z] of [[u,t],[u,s],[v,t],[u,s],[v,s],[v,t]]){
     verts.push(...nodes(x,z));colors.push(c.r,c.g,c.b)
    }
   }
   for(let r=0;r<=m;r++){
    const t=lerp(left,right,r/m),heavy=r%2===0
    plainBeam(nodes(u,t,-.046),nodes(v,t,-.046),heavy?.071:.032,heavy?metal:white)
    if(heavy){
     const p=-.241
     plainBeam(nodes(u,t,p),nodes(v,t,p),.039,metal)
     plainBeam(nodes(u,t,i%2?p:-.067),nodes(v,t,i%2?-.067:p),.024,metal)
    }
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.computeVertexNormals()
  const cover=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.642}))
  cover.castShadow=cover.receiveShadow=true
  cover.userData.idx=k.id;model.add(cover)
  for(const t of [low,high])plainBeam(nodes(t,left,-.112),nodes(t,right,-.112),.127,metal,.118)
 }
 ribs(x0,x1,arc)
 ribs(x1,x2,shed,true)
 for(const x of [-4.494,-.171])for(const v of [.917,4.235,7.646])leg(x,v,arc(x-x0)-.11)
 for(const v of [.973,5.546]){
  leg(4.594,v,shed(v)-.127)
  plainBeam(pt(4.594,v,shed(v)-.695),pt(4.594,v+.671,shed(v+.671)-.154),.063,metal)
  k.box(j,4.594,v,top+shed(v)-.234,.334,.163,.206,0x687577,plain)
 }
 for(let i=0;i<12;i++){
  const v=.315+seam*i/12,w=v+seam/12
  plainBeam(pt(4.594,v,shed(v)-.128),pt(4.594,w,shed(w)-.128),.122,metal,.121)
 }
 // 세 줄의 긴 도리와 접합 금속판을 지붕 아랫면에 맞춘다.
 for(const s of [-4.494,-.171]){
  const y=arc(s-x0)
  plainBeam(pt(s,.32,y-.153),pt(s,seam+.314,y-.153),.103,metal,.127)
  for(const v of [.917,4.235,7.646])k.box(j,s,v,top+y-.269,.273,.163,.24,0x697679,plain)
  for(const v of [.932,4.22]){
   plainBeam(pt(s,v,y-.674),pt(s,v+.589,y-.144),.063,metal)
  }
 }
}
// 도서관 안뜰. 정림건축 동쪽 사진의 바닥 경계와 항공의 세 줄을 따라 굽이마다 중심을 달리한다.
function libraryCourt(k,h,under){
 const bend=[[194.13,-15.976],[194.396,-14.463],[193.875,-12.182],[193.941,-10.459],[194.71,-8.604],[194.689,-7.099],[193.731,-5.52],[193.328,-4.047],[193.667,-2.378],[193.48,-1.117],[192.635,.192],[191.043,1.279]]
 const curve=new T.CatmullRomCurve3(bend.map(([x,z])=>new T.Vector3(x,0,z)))
 const line=(u,r)=>{const m=curve.getPoint(u);return [m.x+r*(1-.09*Math.sin(4*Math.PI*u)),m.z+r*(.421*u-.133)]}
 const edge=(r,a=0,b=1)=>Array.from({length:51},(_,i)=>line(lerp(a,b,i/50),r))
 const yard=[[184,-15],[184.3,-24.6],[194.7,-24.1],...edge(.344),[188.05,6.956],[183.426,6.891]]
 k.deck(yard,h,0xb9b7b1)
 k.open([[184.18,-14.98],[184.57,-24.08],[194.39,-23.95],[194.422,-10],[195.75,-5.8],[190.29,1.334],[187.88,6.514]])
 // 가운데 통로가 끊어지지 않도록 잔디턱과 배수판은 안뜰 밖의 곡면 위에만 둔다.
 const metal=0x777b76,strips=[]
 for(let i=0;i<50;i++){
  const a=i/50,b=(i+1)/50,c=line(a,-.14),d=line(b,-.14)
  plainBeam([c[0],k.y0+h+.012,c[1]],[d[0],k.y0+h+.012,d[1]],.022,0x45494a,.313)
  for(let j=0;j<4;j++){
   const t=lerp(a,b,(j+.5)/4)
   const [x,z]=line(t,-.281),[v,w]=line(t,.012)
   plainBeam([x,k.y0+h+.031,z],[v,k.y0+h+.031,w],.017,metal,.029)
  }
 }
 for(let j=0;j<3;j++){
  const a=.017+j*.026,b=.983-j*.021,r=.37+j*1.27,y=h+.353+.37*j
  const outer=edge(r+.288,a,b),inner=edge(r-.242,a,b)
  const bed=[...edge(r+.213,a,b),...edge(r+1.092,a,b).reverse()]
  const p=inner.concat(outer.slice().reverse())
  strips.push([p,y],[bed,y-.065])
  solid.push(['도서관 동쪽 앉음벽',0,p,[]])
  for(let m=0;m<50;m+=3){
   const [x,z]=inner[m],[X,Z]=outer[m]
   plainBeam([x,k.y0+y+.003,z],[X,k.y0+y+.003,Z],.008,0x797771,.015)
  }
 }
 cutSteps(k,strips.filter((v,i)=>!(i%2)),0xc7c4bf,0x928f86)
 cutSteps(k,strips.filter((v,i)=>i%2),0x778052,0x646445)
 for(const [x,z]of [[190.551,-9.119],[187.596,-2.611]]){
  k.part(x,z,h+.008,.496,.026,.496,0x5c5751,0,pole)
  k.part(x,z,h+.033,.379,.013,.379,metal,0,pole)
 }
 for(let j=0;j<4;j++)k.part(190.526,-9.218+.068*j,h+.046,.299,.007,.022,0x404440,0,plain)
 // 2층 외부 데크 아래의 유리실. 바깥쪽 두 모서리가 차례대로 꺾여 잔디 사면 앞에서 끝난다.
 const at=k.edge(12).at
 const terrace=[[-5.09,-.09],[5.09,-.04],[5.09,5.94],[4.61,6.823],[3.195,7.475],[1.646,8.032],[-4.97,8.17]].map(q=>at(...q))
 const top=under+.394,skin=cnueSkin(0xb7b7b1,false,true)
 k.mass(terrace,0,under,{all:'teal/blank'},{cope:null,autoRoof:false})
 const rows=[[h+.124,h+1.017,2,.62],[h+1.017,h+2.53,0],[h+2.53,under-.429,2],[under-.429,under,1,.52]]
 for(let j=1;j<6;j++){
  const l=E(k,j,terrace)
  glazing(k,j,-l,l,rows,{o:.118,pitch:1.195,frame:0x55616a,wide:.053},terrace)
  for(const y of [h+.117,h+2.53,under-.447])k.box(j,0,.196,y,l*2,.056,.087,0x5b6669,plain,terrace)
 }
 k.mass(terrace,under,top,'granite/blank',{soffit:0x8f9995,roof:0xbdbcb7,cope:null,autoRoof:false})
 k.open(terrace)
 stacked.wall(terrace,k.y0+h-2.184,k.y0+under+.017)
 stacked.deck(terrace,k.y0+top,top-under)
 for(let j=1;j<6;j++){
  const a=E(k,j,terrace),n=Math.max(1,Math.ceil(2*a/1.124))
  for(let i=0;i<n;i++)k.box(j,-a+2*a*i/n,.038,top,.049,1.148,.049,0x676c6f,pole,terrace)
  for(const y of [0,.37,.732,1.101])k.box(j,0,.037,top+y,2*a,.055,.063,0x646a6a,plain,terrace)
  k.box(j,0,.107,under+.217,2*a,.127,.177,0x878b8b,plain,terrace)
  stacked.wall(k.rect(j,-a,a,.197,-.164,terrace),k.y0+under,k.y0+top+1.154)
 }
 // 후면의 엇갈린 두 창과 계단실 하부 환기구. 수직 통로와 난간은 데크와 같은 층에서만 맞닿는다.
 const width=E(k,12)
 bays(k,12,-width,width,under,top+3.22,[[1.773,4.834,top+.226,top+2.654]],skin,{o:.42})
 k.door(12,.391,.52,{main:false,y:top,w:2.241,h:2.681,canopy:0,path:0,trim:0x575c62})
 bays(k,11,-6.661,3.226,under,top+3.203,[[-6.25,-3.948,top+.382,top+2.732],[-3.687,-.899,top+.387,top+2.732]],skin,{o:.382,div:2})
 libraryCover(k,top)
}
// 동쪽 돌출 열람실. 동남쪽 정원에서 보이는 긴 단창과 위쪽의 환기창은 서로 다른 면에 있다.
function libraryPlant(k,h,under,H,zinc){
 const garden=E(k,13),j=13,front=-garden+.066,side=3.18
 const core=k.rect(j,front,side,.363,-10.898)
 const pit=k.rect(j,front,-4.076,.365,-10.909)
 const room=k.rect(j,-4.097,side,.364,-10.899)
 k.mass(core,h+6.107,H+.602,'gray/blank',{roof:0x818781,soffit:0x8a8f8d,cope:null,autoRoof:false})
 k.mass(room,H+.596,H+2.18,'gray/blank',{roof:0x96a498,autoRoof:false,cope:0xb4b9b6})
 k.mass(k.rect(j,front+.451,side,-.251,-3.798),0,h+6.171,'gray/blank',{autoRoof:false,cope:null})
 const high=h+9.026
 bays(k,j,front,side,h+6.21,H+.673,[[front+1.875,side-1.009,high,high+2.781,[high+.794]]],zinc,{o:.816,depth:.373,div:10})
 const service=windowRow(front+.935,side-.65,4,h+4.861,.49,.76)
 bays(k,j,front+.516,side-.188,h+.04,h+6.158,service,zinc,{o:.041,depth:.256,div:3})
 for(const y of [h+6.114,h+12.739,H+.491])k.box(j,(front+side)/2,.84,y,side-front+.042,.083,.148,0x737c7f,plain)
 for(const s of [front+1.035,side-.716]){
  k.box(j,s,.937,h+5.794,.123,H-h-5.162,.123,0x929694,pole)
  for(let y=h+6.443;y<H;y+=1.914)k.box(j,s,.942,y,.145,.112,.164,0x575d5b,pole)
 }
 const L=E(k,12)
 bays(k,12,-L-.482,L+.553,h+8.826,H+.679,[[-L+.384,L-1.412,H-2.418,H-1.327]],zinc,{o:.92,depth:.419,div:10})
 for(const y of [H-2.495,H-1.34])k.box(12,-.46,.993,y,8.892,.111,.215,0x838f94,plain)
 // 숲 쪽 끝은 기둥 사이로 비탈이 보인다. 판 아래의 낮은 부분과 콘크리트 벽은 따로 막는다.
 const rear=side+.018
 glazing(k,j,rear,garden-.187,[[under+.21,under+1.321,2,.63],[under+1.321,under+3.948,2],[under+3.948,under+4.814,1,.68],[under+4.814,H-2.018,2,.82],[H-2.018,H-.219,1,.65]],{o:.188,pitch:1.334,frame:0x677375},k.p)
 for(const y of [under+.19,under+4.767,H-.21])k.box(j,(rear+garden)*.5,.316,y,garden-rear,.081,.244,0x939a9c,plain)
 k.open(k.rect(j,side+.353,garden-3.75,.863,-2.693))
 k.columns(j,[side+2.62],-.912,h,under-h,.754,0xc2c0bb)
 k.box(j,side+2.62,-.912,h,.887,.273,.887,0x8b9091,pole)
 // 상부는 반이 밝은 옥탑, 나머지 반이 낮은 설비 정원이다.
 for(const f of [0,1,2,3]){
  const l=E(k,f,pit)
  k.box(f,0,-.131,H+.588,l*2,.992,.296,0xb9c1bf,plain,pit)
  k.box(f,0,-.118,H+1.572,l*2+.071,.078,.378,0xd0d0cd,plain,pit)
 }
 for(let i=0;i<12;i++)k.box(3,1.128,.096,H+.813+i*.087,5.297,.048,.161,0x7c8785,plain,room)
 for(const x of [-3.851,-2.431,-.927,.797,2.143,3.684])for(const v of [-.868,1.081]){
  k.box(3,x,v-3.881,H+.629,1.223,.147,1.648,0x606c6e,plain,pit)
  k.box(3,x,v-3.881,H+.764,1.121,.896,1.561,0xc9cdca,plain,pit)
  for(const t of [-.328,.328]){
   k.box(3,x,v-3.881+t,H+1.657,.613,.068,.614,0x475154,pole,pit)
   k.box(3,x,v-3.881+t,H+1.724,.12,.045,.12,0x97a5a5,pole,pit)
  }
 }
 for(const s of [-4.16,-1.898,.05,2.024,4.07])k.box(3,s,-3.84,H+.631,.108,.101,6.829,0x828d86,plain,pit)
 // 항공에서 작은 청남색 사각 두 구획으로 보인다. 유리와 집열판의 구분은 확정되지 않았다.
 const unit=k.rect(j,3.498,8.59,-1.514,-6.38)
 k.mass(unit,H+.003,H+.387,'gray/blank',{roof:0x384558,autoRoof:false,cope:0xc9c6bf})
 for(let i=0;i<2;i++)k.box(0,1.217-i*2.447,-2.434,H+.386,2.373,.034,4.703,0x283b4d,plain,unit)
 for(const y of [-4.774,-2.354,-.069])k.box(0,0,y,H+.421,4.904,.042,.064,0xaab5bd,plain,unit)
 k.box(0,0,-2.435,H+.428,.098,.051,4.771,0x848c8e,plain,unit)
 k.box(0,2.539,-5.1,H+.072,.287,.227,.816,0x81878c,plain,room)
 const box=k.rect(14,-4.127,.61,-2.46,-6.183)
 k.mass(box,H+.016,H+.332,'gray/blank',{roof:0x6b7474,autoRoof:false,cope:0x9ca297})
 for(const s of [-1.211,.938]){
  k.box(0,s,-1.86,H+.33,1.619,.499,1.818,0xa7afab,plain,box)
  k.box(0,s,-1.86,H+.823,1.191,.118,1.192,0x475654,pole,box)
 }
}
// 학술정보센터. 준공사진과 동측 건물 윤곽에서 확인한 필로티와 안마당.
// 외장 살은 평면에서 굽은 벽을 따라 돌리고 계단 양쪽 끝은 현장처럼 넓힌다.
designs[1]=k=>{
 // 주차마당의 문과 필로티는 같은 바닥이다. 남서쪽 길이 내려가며 외부 계단이 생긴다.
 plain??=new T.BoxGeometry()
 const p=k.p,h=libraryStair.top-k.y0,H=h+15.9,under=h+4.7,red=0xb86b4b
 const wing=libraryWing
 const south=[[168,7],[188,7],[200.5,-5.6],[204.8,8.1],[177.1,26.4]]
 const path=[wing[0],[188.5,-15],[190.96,6.5],[168.1,6.69],[159,5],[157.4,-14.7]]
 const westHalf=E(k,0,wing),hallHalf=E(k,5,wing)
 k.mass(wing,0,under,{all:'gray/blank',0:'clear/blank',5:'teal/cw'},{autoRoof:false,cope:null})
 k.mass(south,0,under,{all:'redpanel/blank',0:'glass/cw',4:'clear/cw'},{autoRoof:false,cope:null})
 // 지붕 윤곽 안에서도 주차 쪽 처마 밑과 1층 유리문 앞까지 걸어갈 수 있다.
 k.open(path,k.rect(0,-westHalf-.16,westHalf+.72,2.86,.012,wing))
 k.mass(p,under,H,{all:'silver/blank',9:'smoke/blank',10:'smoke/blank',11:'gray/blank',12:'gray/blank'},{roof:0x889790,soffit:0xe4ded2,cope:0xa7aaab,autoRoof:false})
 // 서측 둥근 모서리의 안벽. 2층은 가운데, 3층은 양 끝으로 띠창이 갈라진다.
 const zinc=cnueSkin(0xcdd0cb,false,true)
 for(const j of [0,1,2,3,4,5,6,7,8]){
  const e=k.edge(j),L=e.L,n=Math.max(1,Math.round(L/.454)),l=L/2
  const glass=(a,b,y,t,col)=>{
   if(b-a<.25)return
   const cuts=Math.max(1,Math.round((b-a)/1.33)),width=(b-a)/cuts
   k.box(j,(a+b)/2,.055,y-.112,b-a,t-y+.224,.109,0x383c3d,plain)
   for(let i=0;i<cuts;i++){
    const s=a+(i+.5)*width
    k.box(j,s,.134,y,width-.074,t-y,.075,i%5===0?col-0x070707:col,plain)
    k.box(j,s-width/2,.174,y,.064,t-y,.12,0x556161,plain)
   }
   for(const h of [y-.088,t])k.box(j,(a+b)/2,.144,h,b-a,.085,.17,0x858782,plain)
  }
  if(j===0){
   glass(-l+.15,-.042*L,H-3.73,H-2.26,0x313b3c)
   glass(-.045*L,l,under+1.91,under+4.2,0x68818e)
   glass(.285*L,l,H-3.73,H-2.25,0x40484a)
  }else if(j<=6){
   glass(-l,j===6?-.06*L:l,under+1.91,under+4.2,0x6a8491)
   glass(-l,j===6?-.13*L:l,H-3.73,H-2.25,0x353c3a)
  }else if(j===7){
   glass(-l+.29,l*.76,H-3.7,H-2.28,0x516e78)
  }
  // 가로 고정대와 방위별로 다른 차양 간격
  for(const y of [under+.45,under+1.54,under+4.68,H-4.15,H-1.7,H-.25]){
   k.box(j,0,.276,y,L+.035,.057,.17,0x716b60,plain)
  }
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,s=(t-.5)*L
   const curve=j>0&&j<6
   const r=e.r+(curve?(t-.5)*(k.edge(j+1).r-k.edge(j-1).r)*.45:0)
   const bar=(o,y,w,h,d,c)=>{
    const [x,z]=e.at(s,o+(curve?.081*4*t*(1-t):0))
    k.part(x,z,y,w,h,d,c,r,plain)
   }
   const cut=curve||j===0&&s>.291*L||j===6&&s<-.139*L
   const tone=i%9<2?0x9a5038:i%9===4?0xb1694a:0xad5e42
   const start=under-.061
   const open2=curve||j===0&&s>-.032*L||j===6&&s<-.073*L
   const bands=open2?[[start,under+1.87],[under+4.23,cut?H-3.82:H+.107]]:[[start,cut?H-3.82:H+.107]]
   if(cut)bands.push([H-2.16,H+.107])
   for(const [y,top] of bands){
    bar(.528,y,.107,top-y,.55,tone)
    bar(.812,y,.085,top-y,.037,i%7===5?0xb16d4c:red)
   }
   if(open2){
    // 2층 가로창 앞만 차양 깊이가 줄어든다. 위·아래 이음을 고정판과 볼트 두 개가 물고 있다.
    bar(.561,under+1.87,.106,2.36,.215,tone)
    for(const y of [under+1.821,under+4.166]){
     bar(.762,y,.136,.128,.185,0x777c7b)
     for(const x of [.018,.083])bar(.856,y+x,.049,.032,.011,0xcdccbf)
    }
   }
   // 회랑 아래쪽의 짧은 핀과 난간 접점
   if(cut){
    bar(.574,H-3.82,.083,.49,.374,tone)
    bar(.31,H-3.31,.103,.044,.18,0x777975)
   }
   if(cut){
    bar(.343,H-3.82,.052,1.66,.199,0x655e56)
    bar(.675,H-3.343,.108,1.203,.268,tone)
    bar(.838,H-2.251,.074,.176,.047,0x6b7370)
   }
   if(j===0&&s<-.042*L){
    bar(.829,H-2.417,.071,.221,.049,0x606964)
    bar(.837,H-3.753,.066,.186,.052,0x636963)
   }
   // 각 고정촉은 어두운 가로 지지대와 앞 핀을 잇는다.
   for(const y of [under+1.54,under+4.68,H-1.7])bar(.44,y,.152,.073,.381,0x87837c)
   if(j===6&&s>-.31*L||j===7&&s<-l+4.62)bar(.49,h+.03,.12,under-h,.48,tone)
  }
  k.box(j,0,.345,under-.178,L+.049,.12,1.04,0xd6d1c4,plain)
 }
 // 연못에서 보이는 북단은 밝은 막힌 벽 아래로 사선의 밑면이 드러난다.
 const north=E(k,14),tip=E(k,15)
 bays(k,14,-north,north,under,H,[[-north+.84,.39,H-4.57,H-2.95]],zinc,{o:.37,depth:.35,div:10})
 bays(k,15,-tip,tip,under,H,[[tip-1.29,tip-.16,H-3.88,H-.61]],zinc,{o:.34,div:1})
 for(const j of [14,15]){
  const L=k.edge(j).L
  for(const y of [under+.29,H-4.89,H-.44])k.box(j,0,.413,y,L,.082,.076,0x8f9393,plain)
 }
 // 연못 옆에서 보이는 좁은 가로창과 끝의 세로망 뒤에는 두 겹의 무광 금속틀이 있다.
 for(const y of [H-4.626,H-2.943])k.box(14,(-north+1.23)/2,.42,y,north-.238,.065,.142,0x525c63,plain)
 for(let v=0;v<9;v++)k.box(15,tip-1.246+v*.13,.422,H-3.956,.029,3.442,.084,0x778387,plain)
 for(let i=0;i<14;i++)k.box(15,tip-.72,.454,H-3.864+i*.229,1.166,.031,.065,0x88908f,plain)
 // 일층보다 튀어나온 긴 끝벽과 사선으로 잘려 올라가는 밑면
 const edge=k.edge(14),overlap=[edge.at(-north,.12),edge.at(north,.12),edge.at(north,-1.6),edge.at(-north,-2.36)]
 // 사선 하부는 벽체를 내리지 않고 지지실에서 돌출된 슬래브만 채운다.
 k.mass(overlap,under-.29,under-.016,'gray/blank',{autoRoof:false,cope:null,soffit:0xbec1bc})
 k.mass(k.rect(14,-north+.09,north-.72,-1.69,-4.18),0,[under-.18,under-.18,under-.19,under-.18],'gray/blank',{autoRoof:false,cope:null})
 const endPlate=k.rect(14,-north+.2,north-1.14,-.13,-1.89)
 const fold=[]
 for(const [a,b]of [[0,1],[1,2],[2,3],[3,0]]){
  const v=(i,low)=>[endPlate[i][0],k.y0+under-(low?(i<2?.281:1.35):.22),endPlate[i][1]]
  fold.push(...v(a,0),...v(b,0),...v(b,1),...v(a,0),...v(b,1),...v(a,1))
  if(a===0||a===2)fold.push(...v(a,1),...v(b,1),...v((a+2)%4,1))
 }
 const sheet=new T.BufferGeometry()
 sheet.setAttribute('position',new T.Float32BufferAttribute(fold,3));sheet.computeVertexNormals()
 const folded=new T.Mesh(sheet,new T.MeshStandardMaterial({side:T.DoubleSide,color:0xa7a7a3}))
 folded.receiveShadow=true;folded.castShadow=true;model.add(folded)
 // 숲으로 난 배면과 중정 안쪽의 서로 다른 창턱
 libraryPlant(k,h,under,H,zinc)
 for(const j of [9,10,11]){
  const l=E(k,j)
  glazing(k,j,-l+.14,l-.14,[[under+.2,under+1.12,2,.59],[under+1.12,under+4.41,2],[under+4.41,H-3.71,2,.59],[H-3.71,H-.39,2]],{o:.21,pitch:1.38,frame:0x606765})
  for(const y of [under,under+4.45,H-.42])k.box(j,0,.43,y,l*2,.37,.65,0xbec2c0,plain)
 }
 // 두 동 사이 보행 통로
 for(const x of [165.5,174.5,182.5])for(const z of [-12,-3,5]){
  k.part(x,z,h,.65,under-h,.65,0xddd8cb,0,pole)
  k.part(x,z,h,.76,.19,.76,rail,0,pole)
  ;(k.posts??=[]).push([x,z,.42])
 }
 const side=z=>[libraryStair.edge(z),z]
 const deck=[side(-18),libraryWall(-18),wing[0],wing[5],south[1],south[0],south[4],side(29),side(8)]
 k.deck(deck,h,0xd0c8b7)
 land.paved.push((x,z)=>x>150&&x<189&&z>-30&&z<30)
 land.extra.push(()=>{
  clearBeds((x,z)=>x>149&&x<192&&z>-35&&z<30)
  // 1 K0·N0. 게시대와 북측 현관 앞의 판석은 열어 둔다. 벽 안에 남던 세 그루는 연못 남단 숲과 잇는다.
  for(let i=0;i<15;i++){
   const x=174+i*.56,z=30.5-i*.32
   if(grassy(x,z)&&!onLane(x,z,-1,.8))shrub(x,z,.64+.15*Math.cos(i),1.3)
  }
 })
 // 필로티의 판석 줄눈과 출입문 유도띠
 for(let x=159.5;x<=184;x+=1.5)k.part(x,-4,h+.006,.013,.009,21.7,0xadaba4)
 for(let z=-14;z<=6;z+=1.5)k.part(171.5,z,h+.006,25,.009,.014,0xadaba4)
 for(const z of [-10.6,-6.1])k.part(171.3,z,h+.012,24.6,.016,.093,0xb1a69c)
 libraryCourt(k,h,under)
 // 길 북단에서 같은 높이로 붙고, 남쪽으로 갈수록 더 많은 단이 보이는 부채형 계단.
 const stairs=[]
 // 집현관 출차부에서 올려다본 약 스무 단과 북쪽 무단차 진입을 함께 맞춘다.
 for(let i=0;i<20;i++){
  const edge=(q,z)=>[libraryStair.edge(z)-libraryStair.depth*q,z]
  const lo=libraryStair.begin(i),hi=libraryStair.end(i)
  const p=[edge(i,lo),edge(i,8),edge(i,hi),edge(i+1.018,hi),edge(i+1.018,8),edge(i+1.018,lo)]
  stairs.push([p,h-i*libraryStair.rise])
 }
 const start=libraryStair.begin(0)
 stairs.push([[side(start),libraryWall(start),libraryWall(-18),side(-18)],h])
 cutSteps(k,stairs,0xc0b5a4,0x986044)
 // 유리 현관은 원기둥 안쪽의 북쪽 벽에 있다. 정면 계단을 올라 좌측으로 돌아 들어간다.
 // 필로티 문 중앙은 원주 사이의 x171에 두고 차로가 아닌 계단 아래 보행 띠에서 접근한다.
 const entry=wing[5][0]-hallHalf-171
 k.door(5,entry,.345,{w:5,y:h,h:3,path:0,canopy:0,approach:7.9},wing)
 land.extra.push(()=>{targets[1].entry=[149.64,-1.926]})
 k.door(0,.3,.18,{w:3.31,y:h,h:2.86,path:0,canopy:0,main:false},south)
 // 북측 문 옆의 세로 표기는 아래 외벽에 함께 배치한다.
 for(const x of [168,173,178])for(const z of [-9,-1,4])k.part(x,z,under-.08,.28,.08,.28,0xfff1c7,0,pole)
 for(let x=164;x<=184;x+=1.5)k.part(x,-4,under-.025,.025,.024,21,0x998f83)
 for(let z=-14;z<=5;z+=1.5)k.part(174,z,under-.025,20,.024,.025,0x998f83)
 for(let j=0;j<p.length;j++){
  const d=k.edge(j).L
  k.box(j,0,-.28,H+.08,d,.28,.36,0xb7beb8,plain)
 }
 // 북단과 중앙의 지붕 사이에 낮은 턱과 직선 배관이 보인다.
 for(const [a,b]of [[[174.72,-42.364],[185.77,-39.088]],[[167.627,-25.398],[184.09,-24.494]],[[174.977,-41.931],[168.009,-25.679]]]){
  const x=k.y0+H+.1
  plainBeam([a[0],x,a[1]],[b[0],x,b[1]],.187,0xa5b4b1,.191)
  plainBeam([a[0],x+.112,a[1]],[b[0],x+.112,b[1]],.035,0xcbd1c8,.21)
 }
 // 필로티 양면 유리벽과 테두리. 계단에서 안쪽 정원까지의 통로는 비운다.
 const hall=[[h+.03,h+2.71,0],[h+2.71,under-.82,0],[under-.82,under-.055,2,.54]]
 glazing(k,0,-westHalf+.068,3.24,hall,{o:.16,pitch:1.29,frame:0x687577},wing)
 // 주차면 쪽은 블라인드가 있는 네 개의 깊은 세로창, 게시대 옆의 낮은 유리문으로 나뉜다.
 const slits=windowRow(4.35,18.51,4,h+.08,under-h-.26,.251)
 bays(k,0,3.24,westHalf-.018,h-.26,under,slits,cnueSkin(0xc9c9c5,false),{poly:wing,o:.49,div:1})
 k.door(0,-.76,.19,{main:false,w:5,h:2.58,y:h,path:0,canopy:0},wing)
 k.box(0,-.76,1.11,h+2.71,7.84,.274,2.19,0xf5f6f4,plain,wing)
 for(const a of [-3.3,-2.02,-.76,.5,1.78])k.box(0,a,.41,h,.083,2.7,.122,0x989c9c,cube,wing)
 glazing(k,0,-9.65,9.66,hall,{o:.11,pitch:1.27,frame:0x646d6d},south)
 for(const [a,b] of [[-hallHalf+.07,entry-2.74],[entry+2.7,hallHalf-.06]])glazing(k,5,a,b,hall,{o:.1,pitch:1.19,frame:0x647279},wing)
 for(const x of [165.5,174.5,182.5])for(const z of [-12,-3,5]){
  k.part(x,z,under-.14,.75,.14,.75,0xb9b3a7,0,pole)
  for(const y of [h+1.14,h+2.34,h+3.54])k.part(x,z,y,.665,.017,.665,0xa69f94,0,pole)
 }
 // 북쪽부터 안뜰까지 이어지는 외부 천장의 금속판과 복도 조명
 for(let z=-13;z<5.8;z+=1.48)k.part(163.45,z,under-.038,3.64,.032,.031,0x91918d,0,plain)
 for(const i of [0,1,2,3]){
  const [x,z]=k.edge(0,wing).at(-13.62+i*1.78,.445)
  k.part(x,z,h+1.621,1.649,1.487,.063,0x9c8058,k.edge(0,wing).r,plain)
  for(let m=0;m<11;m++)k.box(0,-13.62+i*1.78,.487,h+1.698+m*.129,1.647,.023,.053,0x705943,plain,wing)
 }

 // 북측 출입문 옆 게시대. 게시문 글자는 사진에서 판독되지 않는다.
 k.box(0,-8.1,.54,h+.959,6.47,.843,.17,0x64696a,cube,wing)
 for(let i=0;i<7;i++)k.box(0,-10.83+i*.91,.64,h+1.011,.818,.74,.05,i%3?0xb6ab96:0xdbd6c6,cube,wing)
 for(const s of [-3.1,-1.91,-.76,.39,1.58])k.box(0,s,.57,h+.26,.061,2.44,.07,0xc7c7c1,cube,wing)
 letters(k,0,4.19,.582,h+3.477,'도서관',.562,.994,0x3c3f3f,true,wing)
 for(const [a,b] of slits){
  for(let i=0;i<10;i++)k.box(0,(a+b)/2,.31,h+1.67+.135*i,b-a,.072,.15,0x838883,plain,wing)
  for(const y of [.89,1.52,3.15])k.box(0,(a+b)/2,.34,h+y,b-a,.092,.12,pale,plain,wing)
 }
 for(const s of [-10.43,-8.8,-7.17,-5.54]){
  k.box(0,s,1.17,h,.07,1.43,.07,pale,plain,wing)
  k.box(0,s,1.17,h+.91,1.57,.88,.16,0x9fa8a3,glassBox,wing)
 }
 for(const y of [.94,1.96])k.box(0,-7.98,1.17,h+y-.17,6.54,.072,.47,0xeeeeeb,plain,wing)
 // 계단 단부와 길 쪽의 밝은 전정
 land.extra.push(()=>{
  // 위쪽 참은 서쪽 1층 벽과 일치한다. 하부 판석은 도로 쪽에서 나무섬을 피해 이어 그린다.
  const edge=libraryStair.edge(29)
  paving([[edge-20*libraryStair.depth,29],[edge,29],[165.44,32.56],[157.7,24.41]],0xc5bdad,.119)
  // 계단이 끝나는 잔디 비탈은 길 쪽에서 차례대로 드러나는 긴 화강암 단으로 막는다.
  for(let i=0;i<10;i++){
   const v=32.321-i*.292,x=163.471+i*.919
   const h=level(x,v)-.426
   for(let j=0;j<3;j++){
    const u=x+.238*j,z=v+.928*j
    part(u,h-.162,z,.902,.775,.982,i%2?0xada48f:0xb8a990,.239)
    part(u,h+.611,z,.925,.089,1.056,0xd1c3af,.239,plain)
   }
  }
  // 계단 끝이 길에 닿는 자리의 짧고 넓은 돌판. 앞쪽 측구는 길과 나란히 둔다.
  for(let i=0;i<6;i++){
   const z=1.86*i-1.39,x=148.767+.071*z
   const y=level(x,z)
   beam([x,y+.14,z],[x-.125,level(x-.125,z+1.82)+.14,z+1.82],.166,0xd0cdc6,1.65)
  }
 })
 land.extra.push(()=>{
  const {at,r}=k.edge(0,wing),stop=11.27
  const court=k.rect(0,-3.32,1.91,stop+.31,.2,wing)
  clearBeds((x,z)=>inside(court,x,z))
  for(const a of [-1.61,-1.525,-1.44,-1.355])ribbon([at(a,.97),at(a,stop)],.059,.257,0xb99745,model,false)
  ribbon([at(-2.42,stop),at(-.54,stop)],.37,.263,0xd2ae55,model,false)
  // H099K. 노란 띠가 끝나는 T자 점형 블록은 차도 턱에서 물려 놓는다.
  for(let i=-7;i<=7;i++)for(let j=-2;j<=2;j++){
   const [x,z]=at(-1.48+i*.082,stop+j*.082),y=level(x,z)
   part(x,y+.266,z,.081,.014,.081,0xc79c38,r)
   part(x,y+.28,z,.034,.012,.034,0xf1c357,0,pole)
  }
 })
}
// 경사진 집열판. 양 끝 높이 차를 지지대와 가로대에도 적용한다.
// 도장한 경사 부재와 패널은 축에 맞게 돌리고 석재 무늬를 입히지 않는다.
function plainBeam(a,b,t,color,w=t){
 const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],flat=Math.hypot(dx,dz)
 dummy.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2)
 dummy.rotation.set(0,-Math.atan2(dz,dx),Math.atan2(dy,flat),'YXZ')
 dummy.scale.set(Math.hypot(flat,dy),t,w)
 dummy.updateMatrix()
 dummy.rotation.order='XYZ'
 plain??=new T.BoxGeometry()
 if(!batch.has(plain))batch.set(plain,new PartList())
 const list=batch.get(plain)
 if(list instanceof PartList)list.add(dummy.matrix,color)
 else list.push([dummy.matrix.clone(),color])
}
// 항공사진에서 긴 줄과 짧은 줄의 간격을 따로 읽었다.
// 지붕 축의 부호가 동마다 다르므로 낮은 끝과 높은 끝을 같은 축의 두 좌표로 전달한다.
let cellGlass,cellBack
function solarFinish(){
 if(!cellGlass){
  const glass=surface(640,384)
  glass.fillStyle='#64788a';glass.fillRect(0,0,640,384)
  for(let row=0;row<6;row++)for(let col=0;col<10;col++){
   const x=64*col,y=64*row
   glass.fillStyle=['#243e5b','#28425e','#294362','#213a56','#2a4361'][(col*7+row*3)%5]
   glass.fillRect(x+.72,y+.79,62.52,62.42)
   glass.fillStyle='#506477'
   for(const y0 of [11,32,53])glass.fillRect(x+1.17,y+y0,61.39,.87)
   glass.fillStyle='#bac2c7'
   for(const t of [0,63])glass.fillRect(x+t-.87,y-.63,2.72,2.83)
  }
  cellGlass=new T.MeshStandardMaterial({map:texture(glass),roughness:.462,metalness:.135})
  cellBack=new T.MeshStandardMaterial({side:T.BackSide,color:0xb8b9b5,roughness:.81})
 }
}
function tiltedArray(k,edge,center,south,north,cols,rows,pitch,low,high,roof,poly=k.p){
 const q=k.edge(edge,poly).at,span=north-south
 const left=center-cols*pitch/2,right=center+cols*pitch/2
 const step=span/rows,dir=Math.sign(step),slope=(high-low)/span
 const at=(s,v,h)=>{const [x,z]=q(s,v);return [x,k.y0+h,z]}
 const h=v=>low+(v-south)*slope
 const on=(u,v,offset=0)=>at(u,v,h(v)+offset)
 const bar=(a,b,width,tint,depth=width)=>plainBeam(a,b,width,tint,depth)
 const steel=0x9da6a4,edgeTint=0xbcbdba
 solarFinish()
 const pos=[],uv=[],idx=[]
 const [x,z]=q(0,south),[a,b]=q(1,south),[X,Z]=q(0,north)
 const up=(b-z)*(X-x)>(a-x)*(Z-z)
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
  const x=left+i*pitch,z=south+j*step
  const a=x+.019,b=x+pitch-.019,c=z+.019*dir,d=z+step-.019*dir
  const n=pos.length/3
  pos.push(...on(a,c),...on(b,c),...on(b,d),...on(a,d))
  if(pitch>Math.abs(step))uv.push(0,0,1,0,1,1,0,1)
  else uv.push(0,1,0,0,1,0,1,1)
  if(up)idx.push(n,n+1,n+2,n,n+2,n+3)
  else idx.push(n,n+2,n+1,n,n+3,n+2)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(idx);geo.computeVertexNormals()
 const cell=new T.Mesh(geo,cellGlass)
 cell.castShadow=cell.receiveShadow=true;cell.name=D.buildings[k.id][0]+' 태양광 '+cols+'열 '+rows+'행'
 cell.userData.idx=k.id;model.add(cell);pickables.push(cell)
 // 상면과 같은 좌표를 쓰되 65mm 아래에서 아래쪽으로만 보이는 뒷판을 둔다.
 // 수직 항공 시점에서 하부 철판이 모듈을 덮지 않도록 위를 향하는 중복 면을 만들지 않는다.
 const back=new T.Mesh(geo,cellBack)
 back.position.y=-.065;back.castShadow=back.receiveShadow=true;back.userData.idx=k.id
 model.add(back);pickables.push(back)
 for(let i=0;i<=cols;i++){
  const s=left+i*pitch
  bar(on(s,south,-.028),on(s,north,-.028),.082,edgeTint,.039)
 }
 for(let j=0;j<=rows;j++){
  const z=south+j*step
  bar(on(left,z,-.027),on(right,z,-.027),.079,edgeTint,.039)
  bar(on(left+.036,z,-.097),on(right-.036,z,-.097),.069,steel,.093)
  if(j<rows)bar(on(left+.047,z+step/2,-.095),on(right-.047,z+step/2,-.095),.047,0x879391,.036)
 }
 // 지붕이 두 높이로 꺾이는 미술관은 발판별로 바로 아래의 옥상면을 찾는다.
 const getBase=(s,v)=>typeof roof==='function'?roof(s,v):roof
 const runs=Math.max(2,Math.ceil((Math.abs(span)-1)/4.049))
 const rails=Array.from({length:runs+1},(_,i)=>lerp(south+.488*dir,north-.514*dir,i/runs))
 const count=Math.ceil(cols/2)
 const beamX=i=>left+pitch*cols*i/count+(i===0?.322:i===count?-.322:0)
 for(let i=0;i<=count;i++){
  const s=beamX(i)
  bar(on(s,south,-.181),on(s,north,-.181),.107,0x818988,.103)
  for(let j=0;j<rails.length;j++){
   const v=rails[j],H=getBase(s,v),post=h(v)-H-.223
   // 받침은 슬래브와 21mm 물리고 상단의 얇은 연결판은 경사보 하부에 닿는다.
   const put=(w,y,t,l,c,offset=0,d=0,g=plain)=>k.box(edge,s+offset,v+d,y,w,t,l,c,g,poly)
   put(.489,H-.021,.125,.451,0xb3b1ab)
   put(.274,H+.101,.027,.251,steel)
   put(.104,H+.124,post-.124,.112,0x838989)
   put(.188,H+post-.021,.037,.179,steel)
   for(const a of [-.099,.099])for(const b of [-.093,.093])put(.022,H+.125,.024,.022,0x636969,a,b,pole)
   if(!j)continue
   bar(at(s,v,H+.167),on(s,v-dir*1.553,-.219),.057,steel)
   if(!i)continue
   const t=beamX(i-1)
   bar(on(t,v,-.241),on(s,v,-.241),.076,0x899092)
   if(i===1||i===count||i===Math.ceil(count/2)){
    bar(at(t,v,getBase(t,v)+.155),on(s,v,-.251),.042,0x909692)
    bar(at(s,v,H+.155),on(t,v,-.251),.042,0x909692)
   }
  }
 }
}
// 과학관 남동 모서리. 원호를 따라 바깥쪽으로 벌어지는 백색 콘크리트 지지벽.
designs[3]=k=>{
 k.posts??=[]
 k=painted(k)
 const H=12.93,j=0,W=E(k,j),e=k.edge(j),stone=0xf1efeb,pitch=4.15
 k.mass(k.p,0,H,{all:'cnScience/blank',0:'smoke/blank'},{roof:0xd6d5ce,autoRoof:false,cope:stone})
 // 커튼월 안이 비치는 정면과 달리 긴 날개들은 짙은 적갈 벽돌과 독립 기둥이다.
 const brick=cnueSkin(0x83543e,'잔결'),post=0xecebe5,frame=0x485052
 function flank(w,a,b,n,panels,round=false){
  const span=(b-a)/n,openings=[],screen=[]
  for(let m=0;m<n;m++){
   const middle=a+span*(m+.5)
   for(let f=0;f<3;f++){
    const y=.92+pitch*f
    if(panels.includes(m)){
     const u=middle-span*.5+.21,v=middle+span*.5-.21
     screen.push([u,v,y-.02,y+2.18])
    }else openings.push([middle-span/2+.247,middle+span/2-.247,y,y+2.106,[y+.65]])
   }
  }
  bays(k,w,a,b,-.07,12.74,openings,brick,{div:3,o:.282,depth:.253})
  for(const [u,v,lo,hi] of openings){
   k.box(w,(u+v)/2,.4,lo-.088,v-u+.32,.092,.384,stone)
   k.box(w,(u+v)/2,.284,hi,v-u+.24,.14,.242,stone)
   for(let n=0;n<3;n++){
    const s=u+(n+.5)*(v-u)/3
    k.box(w,s,.132,lo+.697,(v-u)/3-.109,1.38,.048,0x3b4851)
    k.box(w,s,.129,lo+.033,(v-u)/3-.107,.547,.046,0x303e48)
   }
   k.box(w,(v+u)/2,.203,lo+.611,v-u,.078,.095,0x969c9a)
   for(let i=1;i<=2;i++)k.box(w,lerp(u,v,i/3),.173,lo,.065,hi-lo,.105,0xa0a5a3)
   // 하단의 일부 환기창은 아래가 조금 벌어진다.
   if((Math.round((u-a)/span)+(lo<3?1:2))%3===0){
    const c=(v+u)/2
    for(let n=0;n<5;n++)k.box(w,c,.17+.036*(4-n),lo+.134*n,(v-u)/3-.094,.14,.068,0x26323a)
    k.box(w,c,.36,lo-.017,(v-u)/3,.043,.073,frame)
   }
  }
  for(const [u,v,y,t]of screen){
   const mid=(u+v)/2
   k.box(w,mid,.348,y,v-u,t-y,.186,0xd6d5cf)
   for(let i=1;i<3;i++)k.box(w,lerp(u,v,i/3),.451,y,.019,t-y,.021,0x949792)
   for(let i=1;i<=2;i++)k.box(w,mid,.454,lerp(y,t,i/3),v-u,.023,.025,0xa6a8a5)
   for(const z of [u+.547,v-.547]){
    k.box(w,z,.458,y+.066,.734,.589,.081,0x455056)
    k.frame(w,z-.402,z+.402,y+.032,.653,.042,.11,.51,0xbfc1bb)
   }
   k.box(w,mid,.474,y-.12,v-u+.15,.132,.29,stone)
  }
  for(let i=0;i<=n;i++){
   const u=a+i*span
   k.box(w,u,.521,0,round?.558:.429,12.48,round?.666:.713,post,round?pole:plain)
   if(round)k.box(w,u,.531,-.12,.585,.25,.723,0xd5d6d0,pole)
   solid.push(['과학관 열주',0,k.rect(w,u-.257,u+.257,.884,-.013),[]])
  }
  for(const y of [3.917,8.065])for(let i=0;i<n;i++)k.box(w,a+(i+.5)*span,.301,y,span-.379,.014,.036,0x71584b)
  k.box(w,(a+b)/2,.53,12.32,b-a+1.74,1.59,1.794,stone)
  k.box(w,(a+b)/2,1.394,13.83,b-a+1.8,.157,.164,0xd9dad6)
 }
 const north=E(k,2),L=E(k,4)
 flank(2,-north+.097,north-.092,3,[],true)
 flank(6,-E(k,6)+.163,E(k,6)-.15,7,[1,4],true)
 flank(1,-E(k,1)+.09,E(k,1)-.08,5,[1],true)
 flank(4,-L+3.13,L-.26,6,[4],false)
 // W06N에서 남측 두 번째 흰 판 옆으로 올라가는 갈색 관과 짧은 흰 고정대.
 const pipe=(s,v,y,t,u,h,c=0x743829)=>tie(k,6,[s,v,y],[t,u,h],.073,c)
 pipe(-13.533,.598,.61,5.956,.598,.61)
 pipe(5.953,.604,.61,5.953,.604,3.435)
 pipe(5.953,.604,3.436,11.312,.604,3.436)
 pipe(11.311,.602,3.435,11.311,.36,3.435)
 for(const t of [-9.968,-5.984,-1.991,1.98,5.968,9.925]){
  const z=t<8?.61:3.436
  pipe(t-.373,.586,z,t-.373,.973,z)
  pipe(t-.373,.975,z,t+.373,.975,z,0xe4e2da)
  pipe(t+.373,.973,z,t+.373,.586,z)
  k.box(6,t,.934,z-.04,.776,.088,.095,0xe5e4de)
 }
 for(const u of [6.177,9.73])for(const h of [4.942,5.075])pipe(u,.447,h,u+1.394,.447,h)
 k.box(6,11.223,.43,3.301,.278,.477,.225,0xc2c3bf)
 k.box(6,11.234,.555,3.428,.226,.255,.073,0xe1e1da)
 for(const t of [-2.39,2.348]){
  k.box(2,t,.967,3.297,.877,.069,.094,0xcfcfcb)
  k.box(2,t,.659,3.247,.809,.063,.49,0xc2c3bc)
 }
 k.box(2,-.182,.479,3.327,13.704,.065,.081,0x66392b)
 for(const y of [3.784,7.934,12.084])for(let i=0;i<7;i++){
  const u=-11.87+3.97*i
  k.box(6,u,.339,y,.077,.073,.206,0xc2c1bc,pole)
 }
 for(const y of [.37,3.86,8.01,12.16])k.box(3,0,.309,y,E(k,3)*2,.39,.593,stone)
 k.box(3,0,.54,12.3,E(k,3)*2+1.17,1.6,1.713,stone)
 // 남동 원호. W04N·W05N, 2020 정면과 2023 측면에서 중앙의 너른 삼각판과 양끝 날개 사이가 열린다.
 const R=8.517,delta=.99,sweep=1.452
 const arc=(t,r=R)=>e.at(Math.sin(t)*r,Math.cos(t)*r-delta)
 const row=(r,a=-sweep,b=sweep,n=52)=>Array.from({length:n+1},(_,i)=>arc(lerp(a,b,i/n),r))
 const ring=(low,high,a,b,n=52)=>[...row(high,a,b,n),...row(low,a,b,n).reverse()]
 const beamPoint=(t,r,y)=>{const [x,z]=arc(t,r);return [x,k.y0+y,z]}
 const point=(s,v,y)=>{const [x,z]=e.at(s,v);return [x,k.y0+y,z]}
 const cream=0xf2f1ec,cap=0xd6d4cb
 // 원주·비스듬한 벽·천장 마감이 맞닿는다. 사각 구멍 안쪽에도 벽 두께가 남도록 곡면을 나눠 짠다.
 const verts=[]
 const quad=(a,b,c,d)=>verts.push(...a,...b,...c,...a,...c,...d)
 for(const side of [-1,0,1]){
  const a=side*1.037
  const cut=[-1.195,1.195]
  const radius=y=>8.393+.144*clamp((y-.592)/12.88,0,1)
  const at=(u,y,z=0)=>beamPoint(a+u/8.734,radius(y)+z,y)
  const span=y=>Math.min(4.125,.274+Math.max(0,(y-1.246))*.324)
  const sides=y=>{
   const u=span(y)
   return [Math.max(-u,(-sweep-a)*8.734),Math.min(u,(sweep-a)*8.734)]
  }
  const ys=[.673,1.246,3.817,4.859,7.57,9.127,9.733,11.448,12.054,13.119,13.986,14.04]
  if(side)ys.push((sweep-Math.abs(a))*8.734/.324+1.246-.274/.324)
  ys.sort((a,b)=>a-b)
  for(let i=1;i<ys.length;i++){
   const y=ys[i-1],t=ys[i]
   const open=y===9.127||y===11.448
   const [u0,u1]=sides(y),[v0,v1]=sides(t)
   const pieces=(lo,hi)=>[lo,...(open?cut.flatMap(k=>[k-.316,k+.316]):[]),hi]
   const low=pieces(u0,u1),high=pieces(v0,v1)
   for(let m=0;m<low.length-1;m+=2){
    const A=low[m],B=low[m+1],C=high[m],F=high[m+1]
    const n=Math.max(1,Math.ceil(Math.max(B-A,F-C)/.437))
    for(let r=0;r<n;r++){
     const l=lerp(A,B,r/n),h=lerp(A,B,(r+1)/n),p=lerp(C,F,r/n),q=lerp(C,F,(r+1)/n)
     quad(at(l,y,.392),at(h,y,.392),at(q,t,.392),at(p,t,.392))
     quad(at(p,t),at(q,t),at(h,y),at(l,y))
     if(i===ys.length-1)quad(at(p,t),at(p,t,.392),at(q,t,.392),at(q,t))
    }
    for(const [u,v]of [[A,C],[B,F]])quad(at(u,y),at(v,t),at(v,t,.392),at(u,y,.392))
   }
   if(open)for(const u of cut)for(const h of [y,t])quad(at(u-.316,h),at(u+.316,h),at(u+.316,h,.392),at(u-.316,h,.392))
  }
  const [x,z]=arc(a,8.574)
  k.part(x,z,.569,1.047,1.22,1.047,0xe6e6e2,0,pole)
  k.part(x,z,1.747,1.063,.043,1.063,0xdadbd5,0,pole)
  k.posts.push([x,z,.604])
  const [xx,zz]=arc(a,8.874)
  k.part(xx,zz,2.812,.137,.27,.151,0x616561,e.r+a,plain)
  k.part(xx,zz,3.056,.322,.224,.292,0xfff8e6,e.r+a,ball)
 }
 const curved=new T.BufferGeometry()
 curved.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 curved.computeVertexNormals()
 const sheet=new T.Mesh(curved,new T.MeshStandardMaterial({color:cream,side:T.DoubleSide,roughness:.862}))
 sheet.castShadow=sheet.receiveShadow=true;sheet.userData.idx=3;sheet.userData.raised=true;model.add(sheet);pickables.push(sheet)
 // 아랫단은 원형으로 비운 전실 천장, 위쪽은 외곽 난간 너머로 사선보와 안쪽 창이 보인다.
 const finish={autoRoof:false,roof:0xccc9be,soffit:0xe5e3df,cope:null}
 const back=(r,d)=>[e.at(-W,-.17),e.at(W,-.17),...row(r,-d,d).reverse()]
 const well=Array.from({length:44},(_,i)=>e.at(3.58*Math.sin(Math.PI*i/22),2.068+1.687*Math.cos(Math.PI*i/22)))
 k.mass(back(8.536,sweep),3.78,4.161,'white/blank',{...finish,holes:[well]})
 k.mass(ring(7.894,8.532,-sweep,sweep),7.966,8.27,'white/blank',finish)
 k.mass(ring(7.509,8.73,-sweep,sweep),12.454,12.911,'white/blank',finish)
 for(const [h,t]of [[4.146,4.984],[8.249,9.037]]){
  k.mass(ring(8.367,8.632,-sweep,sweep),h,t,'white/blank',finish)
  k.mass(ring(8.336,8.684,-sweep,sweep),t-.014,t+.043,'white/blank',finish)
 }
 // 1층 유리 전실을 마주보는 빛 우물과 알루미늄 둘레틀
 for(let i=0;i<well.length;i++){
  const p=well[i],q=well[(i+1)%well.length]
  beam([p[0],k.y0+3.764,p[1]],[q[0],k.y0+3.764,q[1]],.084,0x70716c)
 }
 const glass=new T.MeshStandardMaterial({color:0x9fb6b8,transparent:true,opacity:.43,side:T.DoubleSide,roughness:.28})
 real.plate(well,k.y0+4.13,.058,glass)
 for(const y of [4.141,8.17,12.162])k.box(0,0,.344,y-.347,2*W-.327,.483,.571,stone)
 glazing(k,j,-W+.109,W-.109,[[.599,2.74,0],[2.74,3.86,1],[4.222,5.66,2],[5.66,7.83,2],[8.258,9.77,2],[9.77,12.281,2]],{pitch:.928,o:.156,frame})
 for(const s of [-6.58,0,6.58]){
  k.box(0,s,.47,4.091,.338,8.293,.427,stone)
  for(const a of [-1,1])for(const h of [8.139,12.228]){
   plainBeam(point(s,.427,h-.961),point(s+a*1.4,.427,h),.187,cream,.251)
   plainBeam(point(s,.407,h-1.058),point(s+a*.579,.409,h),.143,cream,.16)
  }
 }
 for(const t of [-1.251,-1.031,-.691,-.281,0,.281,.691,1.031,1.251]){
  const at=delta/Math.cos(t)
  for(const h of [8.136,12.39]){
   if(Math.abs(t)>.46||t===0)plainBeam(beamPoint(t,at,h-.187),beamPoint(t,8.442,h-.187),.362,0xe0dfda,.278)
  }
  if(Math.abs(t)>.46)plainBeam(beamPoint(t,at,3.677),beamPoint(t,8.336,3.677),.258,cream,.293)
 }
 // 세로 홈 두 곳을 따라 지붕 금속 덮개가 돌출되며 아랫면은 밝은 아이보리다.
 k.mass(ring(8.378,8.72,-sweep,sweep),12.857,14.076,'white/blank',finish)
 k.mass(ring(7.61,9.843,-1.465,1.465),14.026,14.153,'silver/blank',{...finish,roof:0xd7d8d1,soffit:0xe3e0d4})
 for(let i=0;i<=30;i++){
  const t=-1.465+i*2.93/30
  plainBeam(beamPoint(t,7.675,14.004),beamPoint(t,9.867,14.004),.074,0xaeb0ad,.046)
 }
 for(let i=0;i<52;i++){
  const t=-1.465+i*2.93/52
  plainBeam(beamPoint(t,9.855,14.137),beamPoint(t+2.93/52,9.855,14.137),.111,0xc2c6c2,.082)
 }
 for(const side of [-1,1]){
  // 곡면을 양끝에 고정한 짧은 벽체와 원주. 유리벽의 수평보 끝이 노출되지 않는다.
  const heel=side*9.276
  k.box(0,heel,.479,.58,.745,11.901,.733,cream,pole)
  k.box(0,heel,.479,.573,.909,1.226,.884,0xe2e1dc,pole)
  k.posts.push([...e.at(heel,.479),.482])
  k.box(0,heel,.226,11.961,1.125,1.998,.784,cream)
  for(const y of [3.761,7.837,12.103]){
   k.box(0,side*8.982,.303,y,1.466,.695,1.106,cream)
  }
  plainBeam(point(side*9.36,.664,1.042),point(side*8.301,.911,13.819),.29,cream,.48)
  const t=side*.5185
  plainBeam(beamPoint(t,8.741,12.54),beamPoint(t,8.741,14.033),.169,0x9a9f9b,.286)
 }
 // 항공사진에서 원호 안쪽은 투명 덮개와 나란한 가로살, 작은 두 사각부로 나뉜다.
 const ceiling=[e.at(-7.627,.216),e.at(7.627,.216),...row(7.7,-1.408,1.408).reverse()]
 real.plate(ceiling,k.y0+13.786,.089,glass)
 for(let i=1;i<7;i++){
  const v=.091+i*.905,w=Math.sqrt(7.708**2-(delta+v)**2)
  k.box(0,0,v,13.642,w*2,.136,.093,0xb5b9b8)
 }
 for(let i=-7;i<=7;i++){
  const end=Math.sqrt(7.71**2-i*i)-delta
  k.box(0,i,end/2,13.728,.042,.069,end,0xbfc2bf)
 }
 for(const s of [-1.835,1.835]){
  k.box(0,s,1.97,13.808,.918,.075,.941,0x7e8a84)
  for(const p of [-1,1])k.box(0,s+p*.464,1.97,13.833,.037,.067,.956,0xbdbfb9)
 }
 // 원형 홀 앞의 얇은 스테인리스 유리실. 중앙 받침을 피한 동쪽 여닫이 쌍문을 주 진입 기준으로 잡는다.
 const front=k.rect(0,-2.811,2.811,2.613,.132)
 k.mass(front,.588,3.746,'smoke/cw/3.17',{...finish,roof:0xb9bdb9})
 for(const p of [1,3])glazing(k,p,-1.212,1.212,[[.629,1.499,0],[1.499,2.883,0],[2.883,3.704,0]],{pitch:.774,o:.092,frame:0x939692},front)
 for(const s of [-1.311,1.311])k.door(0,s,.052,{w:2.491,y:.592,h:2.914,main:s>0,approach:11.79,canopy:0,path:0,trim:0x91908b},front)
 solid.push(['과학관 현관 전실',0,front,[]])
 for(const u of [-8.005,-7.414,-6.823,-6.232,-5.641]){
  k.box(0,u,.681,.592,.577,.879,.784,0x979993)
  k.box(0,u,.729,1.471,.6,.068,.872,0xb7bab7)
  k.box(0,u,1.075,1.215,.458,.18,.063,0x383833)
 }
 solid.push(['과학관 측벽 수거함',0,k.rect(0,-8.306,-5.344,1.162,.303),[]])
 // 단면은 4단. 기둥 앞 참의 바깥선을 곡면에 맞춰 한 단씩 늘린다.
 const topRing=10.847,limit=1.227
 const landing=[e.at(-W,-.042),e.at(W,-.042),...row(topRing,-limit,limit).reverse(),k.edge(6).at(14.475,2.405),k.edge(6).at(14.352,.837)]
 const treads=[[landing,.592]]
 for(let i=1;i<4;i++)treads.push([ring(topRing+(i-1)*.346-.004,topRing+i*.346,-limit,limit),.592-i*.148])
 cutSteps(k,treads,0xcac5b8,0x999183)
 // 과학관 반원 아래는 90번 차로까지 평탄한 아스팔트다. 기단에서 52개의 부채꼴로 닫는다.
 const foot=topRing+3*.346,outer=13.692
 const insideArc=row(foot,-limit,limit),outsideArc=row(outer,-limit,limit)
 for(let i=1;i<insideArc.length;i++)cnueYards.push([insideArc[i-1],insideArc[i],outsideArc[i],outsideArc[i-1]])
 land.extra.push(()=>{
  // 화단과 구분되는 석재 계단 위에는 길가의 자동 관목이 남지 않게 한다.
  reservePaving([...outsideArc,e.at(0,-delta)])
  const [cx,cz]=e.at(0,-delta)
  clearBeds((x,z)=>x> -52&&x< -23&&z> -45&&z< -25&&Math.hypot(x-cx,z-cz)<12.543)
 })
 // 눈높이에서 보이는 참의 석재 모서리. 맨 바깥 구간은 원호에 맞춰 끊는다.
 for(let i=-16;i<=16;i++){
  const s=i*.566
  const near=Math.abs(i)<6?2.813:.431,end=Math.sqrt((topRing-.03)**2-s*s)-delta
  k.box(0,s,(near+end)/2,.593,.009,.004,end-near,0xada798)
 }
 for(let i=0;i<=16;i++){
  const v=.423+.564*i,w=Math.min(9.086,Math.sqrt((topRing-.026)**2-(v+delta)**2))
  for(const a of [-1,1]){
   const core=v<2.72?2.847:0
   k.box(0,a*(w+core)/2,v,.592,w-core,.004,.011,0xa39e90)
  }
 }
 for(let i=1;i<4;i++){
  for(let n=1;n<26;n++){
   const a=-limit+limit*n/13
   plainBeam(beamPoint(a,topRing+(i-1)*.346,.596-i*.148),beamPoint(a,topRing+i*.346,.596-i*.148),.009,0x8d877b,.013)
  }
 }
 for(const u of [-1.3,1.3])for(let i=-2;i<=2;i++){
  const s=u+i*.299
  k.box(0,s,3.392,.594,.297,.016,.298,0xe3b85e)
  for(const t of [-.089,0,.089])k.box(0,s+t,3.39,.611,.044,.009,.205,0xd19b50)
 }
 // W06N과 2023년 현장 사진. 화단과 벽 사이로 손잡이가 올라가며 안내판은 남쪽 보도를 향한다.
 const g=k.edge(6),a0=5.152,a1=13.172
 const grd=level(...g.at(a0,1.659))+.096-k.y0,hi=.592
 const rampPoint=(s,v,h=0)=>{
  const [x,z]=g.at(s,v)
  return [x,k.y0+lerp(grd,hi,clamp((s-a0)/(a1-a0),0,1))+h,z]
 }
 const path=k.rect(6,a0,a1+.004,2.402,.825)
 k.mass(path,-.079,[grd,hi,hi,grd],'white/blank',{...finish,roof:0xcfc9bb})
 const capPath=k.rect(6,a1,14.574,2.405,.817)
 k.mass(capPath,-.019,hi,'white/blank',{...finish,roof:0xcec8bb})
 const dx=Math.cos(g.r),dz=-Math.sin(g.r),[px,pz]=g.at(0)
 platforms.push((x,z)=>{
  if(x<-59||x>-44||z<-43||z>-30)return
  if(inside(capPath,x,z))return k.y0+hi
  if(inside(path,x,z))return k.y0+lerp(grd,hi,clamp(((x-px)*dx+(z-pz)*dz-a0)/(a1-a0),0,1))
 })
 for(const v of [.91,2.323]){
  for(let i=0;i<6;i++){
   const s=lerp(a0+.143,a1+.508,i/5)
   const [x,y,z]=rampPoint(s,v)
   k.part(x,z,y-k.y0,.043,.889,.043,0xbcbfbc,0,pole)
  }
  for(const h of [.623,.89]){
   beam(rampPoint(a0-.12,v,h),rampPoint(a1,v,h),.048,0xb5b9b6)
   beam(rampPoint(a1,v,h),rampPoint(a1+.53,v,h),.048,0xb5b9b6)
  }
  solid.push(['과학관 경사로 손잡이',0,k.rect(6,a0+.093,a1+.574,v+.061,v-.061),[]])
 }
 k.box(6,10.655,2.832,.029,6.159,.608,.809,0xe1dfd5)
 k.box(6,10.655,2.832,.641,6.117,.051,.742,0x685347)
 for(let i=0;i<14;i++){
  const s=7.855+i*.427,h=.218+.093*Math.cos(i)
  k.box(6,s,2.831,.651,.524,h,.58,i%2?0x6a8039:0x839143,ball)
  for(let f=-2;f<=2;f++){
   const v=2.837+Math.sin(f*2+i)*.21,l=h+.18+.091*Math.sin(i+f)
   tie(k,6,[s,v,.671],[s+f*.087,v+.088,.67+l],.014,0x586d2f)
   k.box(6,s+f*.087,v+.088,.682+l,.046,.058,.04,f===2?0xcccb7b:0x749233,ball)
  }
  for(const n of [-1,1])k.box(6,s+n*.092,2.885+.131*n,.701+h*.26,.109,h*.55,.11,n<0?0x92a454:0x677b3b,ball)
 }
 solid.push(['과학관 진입 화단',0,k.rect(6,7.555,13.741,3.235,2.414),[]])
 for(let i=0;i<3;i++){
  const u=12.588+i*.488
  for(const d of [-.128,.128]){
   k.box(6,u+d,3.48,.122,.056,.582,.176,0x4a4945)
   k.box(6,u+d,3.483,.704,.066,.055,.224,0xf1d776)
   k.box(6,u+d,3.571,.587,.055,.125,.043,0x92794d)
  }
  k.box(6,u,3.472,.703,.291,.061,.049,0xe6c36c)
 }
 for(const s of [9.678,11.488])k.box(6,s,2.894,.681,.173,1.113,.209,0x335484)
 k.box(6,10.583,2.971,.779,1.832,.935,.131,0xebeae5)
 k.sign(6,10.084,3.049,1.326,'과학관',.223,'#303b43',k.p,.709)
 for(let i=0;i<6;i++)k.box(6,10.971,3.048,1.428-i*.093,i%2?.629:.697,.024,.015,0x65645a)
 k.box(6,8.315,.82,.449,.595,.532,.054,0xf1f0ea)
 k.box(6,8.315,.856,.452,.593,.266,.045,0x243f84)
 k.sign(6,8.315,.889,.864,'→',.196,'#172956',k.p,.289)
 k.sign(6,8.315,.89,.571,'♿',.211,'#eeeeec',k.p,.287)
 // 항공 윤곽의 ㄱ자 옥탑은 모듈 아래로 밀고 들어가지 않는다. 긴 면에서 본 격자 10열과 동편 5열.
 const plant=[[10.852,-20.06],[23.314,-20.06],[23.314,-10.226],[15.394,-10.226],[15.394,-12.829],[10.852,-12.829]].map(q=>g.at(...q))
 k.mass(plant,H,16.493,'cnScience/blank',{...finish,roof:0x515255,cope:0xdddcd5})
 tiltedArray(k,4,.953,-20.275,-1.902,10,18,1.977,H+.395,16.348,H)
 tiltedArray(k,2,-1.343,-7.078,-.97,5,6,2.043,H+.398,H+1.476,H)

 // 서쪽 주차장에 면한 벽돌 끝벽. 북쪽 세 칸의 창과 별도로 흰 콘크리트 계단을 둔다.
 const w=E(k,5),c=-3.418
 const off=1.374,outside=2.624

 for(const s of [-w+.24,c-3.87,c+3.72,w-.26])k.box(5,s,.285,0,.549,H,.722,0xeae9e4)
 for(const y of [.08,3.82,7.97,12.12])k.box(5,0,.255,y,2*w,.588,.447,stone)
 k.box(5,0,.563,12.3,2*w+1.56,1.59,1.77,stone)
 const tall=[]
 for(let f=0;f<3;f++){
  const y=f*pitch
  tall.push([c+1.02,c+3.37,y+.56,y+3.67,[y+2.19]])
 }
 bays(k,5,c-3.83,c+3.73,.03,12.41,tall,cnueSkin(0xf0efeb,false),{div:2,o:.456,depth:.303})
 for(const [a,b,y,t,h]of tall){
  const s=(a+b)/2
  k.box(5,s,.311,y+.047,b-a-.082,t-y-.096,.051,0x43535a)
  k.box(5,s,.376,y,.071,t-y,.091,0xb3b5b0)
  k.box(5,s,.367,h[0],b-a,.078,.101,0xb4b6b1)
  k.box(5,s,.412,y-.119,b-a+.251,.127,.253,0xcdcdc6)
 }
 const stairEdge=k.edge(5)
 const pt=(s,d,y)=>{const [x,z]=stairEdge.at(s,d);return [x,k.y0+y,z]}
 // 반원으로 돌아나오는 서쪽 계단참. 계단의 아랫면과 바깥 난간벽은 따로 기울인다.
 function turn(right,y,h=.899){
  const u=c+(right?2.56:-2.42),side=right?1:-1
  const end=Array.from({length:17},(_,i)=>{const a=i*Math.PI/16;return [u+side*Math.sin(a)*1.19,off+1.25*Math.cos(a)]})
  const pad=[[u-.65*side,2.624],...end,[u-.65*side,.124]]
  k.mass(pad.map(([s,d])=>stairEdge.at(s,d)),y-.21,y+.041,'white/blank',{autoRoof:false,roof:0xcdcdc9,soffit:0xe0dfdb,cope:null})
  for(let i=0;i<13;i++){
   const [sa,da]=pad[i],[sb,db]=pad[i+1],L=Math.hypot(sb-sa,db-da)
   const [ax,az]=stairEdge.at(sa,da),[bx,bz]=stairEdge.at(sb,db)
   k.part((ax+bx)/2,(az+bz)/2,y-.16,L+.051,h+.17,.172,0xf6f4ef,-Math.atan2(bz-az,bx-ax),plain)
  }
 }
 for(let f=0;f<3;f++){
  const y=f*pitch+.164
  if(f>0){
   turn(true,y)
   k.box(5,c+1.69,.907,y-.333,1.55,.365,1.351,0xe4e5df)
  }
  if(f===2)break
  turn(false,y+pitch/2)
  if(!f)k.door(5,c-2.78,1.603,{main:false,w:1.041,y:.165,h:2.03,canopy:0,path:0,trim:0xb2b0a6})
  for(let m=0;m<2;m++){
   const a=c+(m?-1.927:1.153),b=c+(m?1.92:-1.927),o=m?2.026:.877,Y=y+pitch*m/2
   for(let t=0;t<13;t++)k.box(5,lerp(a,b,(t+.5)/13),o,Y+t*pitch/26-.13,.316,.283,1.142,0xd2d2cd)
   plainBeam(pt(a,o,Y-.126),pt(b,o,Y+pitch/2-.126),.268,0xefeee9,1.192)
   // 외부에서 보이는 반환 경간은 얇은 판형 난간벽이다.
   const v=m?outside:1.432
   if(!m)continue
   plainBeam(pt(a-.109,v,Y+.298),pt(b+.109,v,Y+pitch/2+.398),1.061,0xfaf9f5,.195)
   plainBeam(pt(a-.109,v,Y+.875),pt(b+.109,v,Y+pitch/2+.975),.092,0xe4e3dd,.238)
  }
 }
 k.box(5,c,off,12.286,4.982,2.014,2.676,stone)
 for(const a of [c-2.42,c+2.56]){
  k.box(5,a,off,12.286,2.45,2.014,2.606,stone,pole)
  k.box(5,a,off,14.271,2.547,.083,2.718,0xb6b6b0,pole)
  k.box(5,a,off,12.231,.208,.086,.208,0xffffeb,pole)
 }
 k.box(5,c,off,14.274,5.016,.085,2.753,0xb9bab7)
 k.box(5,c-1.373,1.539,.011,4.929,12.481,.128,0xeeeee9)
 for(const y of [2.36,4.424,6.463,8.553,12.228])for(const s of [c-2.67,c+2.666]){
  if(s<c&&(y===4.424||y===8.553)||s>c&&(y===2.36||y===6.463))continue
  k.box(5,s,2.058,y-.238,.211,.061,.211,0xecebd6,pole)
 }
 for(const h of [1.092,5.28,9.392])k.box(5,c+2.098,.481,h,2.29,.054,.132,0xbbbbb6)
 k.box(5,c+1.242,1.301,.018,.148,2.329,.819,0xdddcd5)
 k.box(5,c+1.263,1.779,0,.092,2.211,.301,0xc4c3bf)
 k.box(5,c+2.461,1.548,.011,2.743,1.089,.111,stone)
 k.box(5,c+2.43,1.56,1.1,2.696,.073,.173,0xdfdfdc)
 solid.push(['과학관 외부 계단',0,k.rect(5,c-3.491,c+3.714,2.66,.44),[]])
 downpipe(k,5,w-.725,12.243,.586,0x8c7b6a)
 // 북측 두 날개의 접점. 창 없는 전단벽, 검은 계단탑과 흰 구조틀
 const tower=k.rect(4,-L+.236,-L+3.12,3.28,-2.85)
 k.mass(tower,0,15.27,'smoke/blank',{roof:0x404446,autoRoof:false,cope:0x4b4c4b})
 for(let i=0;i<2;i++){
  const l=E(k,i,tower)
  for(let a=-l+.085;a<l;a+=.168)k.box(i,a,.038,0,.142,15.245,.118,0x33383b,plain,tower)
 }
 k.box(4,-L+2.37,.898,H,.367,3.29,.367,0x72777a,pole)
 k.box(4,-L+2.37,.898,H+3.252,.686,.221,.686,0x44494b,pole)
 solid.push(['과학관 북측 설비탑',0,tower,[]])
 // H136K와 강의동 쪽 시점. 두 대의 키 큰 외함 위로 보이는 작은 한 대, 화단 너머 대형 셋과 낮은 하나.
 const unit=(w,s,v,low,width=1.602,h=2.183,d=1.132)=>{
  k.box(w,s,v,low,width,h,d,0xc9cec9)
  k.box(w,s,v,low-.168,width+.067,.171,d+.09,0x696c68)
  k.box(w,s,v,low+h,width-.092,.051,d-.153,0x636865)
  const u=v+d*.5,from=low+h*.369
  k.box(w,s,u+.014,from,width-.201,h*.581,.072,0x4d5958)
  for(let i=0;i<12;i++)k.box(w,s,u+.059,from+.079+i*h*.044,width-.202,.022,.037,0x858e89)
  for(const m of [-.32,0,.32])k.box(w,s+width*m,u+.073,from,.024,h*.581,.018,0x747c77)
  for(const m of [-1,1])k.box(w,s+m*width*.5,v,from,.027,h*.574,d*.748,0x515c5a)
  k.box(w,s-width*.199,u+.051,low+.295,width*.218,.092,.057,0x8e9d91)
  if(low<.77)solid.push(['과학관 기계함',0,k.rect(w,s-width*.515,s+width*.515,u+.089,v-d*.541),[]])
 }
 for(const u of [-1.824,-.091])unit(3,u,1.58,.273)
 unit(3,-.319,1.019,2.681,1.129,.792,.664)
 k.box(3,-.318,1.369,2.928,.564,.078,.544,0x515852,pole)
 for(const s of [-.736,.109])k.box(3,s,1.087,2.446,.071,.124,1.304,0x757976)
 for(const u of [-3.669,1.384])k.box(3,u,2.658,.104,.069,1.289,.069,0x4d8363)
 for(let a=-3.628;a<1.39;a+=.122)k.box(3,a,2.672,.169,.012,1.169,.018,0x5c8469)
 for(let y=.199;y<1.4;y+=.224)k.box(3,-1.142,2.677,y,5.18,.026,.027,0x4d775a)
 solid.push(['과학관 서쪽 펜스',0,k.rect(3,-3.708,1.432,2.719,2.597),[]])
 for(const s of [8.548,10.293,12.039])unit(4,s,1.624,.251)
 unit(4,7.047,1.574,.221,1.084,1.281,.791)
 for(const s of [6.282,9.806,13.409])k.box(4,s,2.661,.082,.054,1.174,.054,0x4e785b,pole)
 for(let y=.135;y<1.3;y+=.162)k.box(4,9.847,2.669,y,7.197,.019,.027,0x508565)
 for(let a=6.27;a<13.37;a+=.132)k.box(4,a,2.678,.148,.016,1.102,.019,0x679479)
 solid.push(['과학관 북쪽 펜스',0,k.rect(4,6.206,13.471,2.747,2.605),[]])
 for(const [s,h] of [[11.415,2.331],[12.373,2.048]]){
  k.box(4,s,-.264,13.792,.038,h,.038,0xc2c3c0,pole)
  k.box(4,s,-.264,13.635+h,.574,.043,.048,0xaaaead)
  k.box(4,s,-.264,13.619+h,.054,.063,.622,0xabaeaa)
 }
 // H136K의 흰 기둥은 동측 보도와 관목 사이에 있다. 상부 용도는 확정하지 않는다.
 // 북창의 짧은 노출관은 기계함 내부를 관통하지 않도록 외함 상단까지만 그린다.
 k.box(4,9.526,1.026,2.482,.095,2.185,.095,0x677369,pole)
 k.box(4,9.526,.677,4.547,.087,.117,.813,0x676d65)
 k.box(4,9.526,.681,2.491,.098,.111,.813,0x72766e)
 for(const s of [7.28,9.453,11.46])k.box(4,s,2.443,.103,1.556,.12,.106,0x565e5b)
}
// 45번 차로의 굽어진 바깥선을 기준으로 집현관 쪽 보도의 안쪽 교점을 찾는다.
function jipWalk(depth){
 const [,road,o]=D.roads[45]
 const corner=i=>{
  const [x,z]=road[i],unit=(a,b)=>{
   const dx=b[0]-a[0],dz=b[1]-a[1],h=Math.hypot(dx,dz)
   return [dz/h,-dx/h]
  }
  const [ax,az]=unit(road[i-1],road[i]),[bx,bz]=unit(road[i],road[i+1])
  const h=(o.widths[i]/2+depth)/(1+ax*bx+az*bz)
  return [x+(ax+bx)*h,z+(az+bz)*h]
 }
 const joint=(i,t)=>{const a=corner(i),b=corner(i+1);return a.map((q,j)=>lerp(q,b[j],t))}
 return [joint(8,.461),...Array.from({length:11},(_,i)=>corner(i+9)),joint(19,.319)]
}
// 집현관 비탈. 5 K2·CF05K·@110,-12 K1. 서쪽은 분홍·홍갈색 관목, 동쪽은 잔디가 드러난다.
// 배경 나무가 가리는 수종과 포기 수, 판석 하나하나의 간격은 추정이다.
function jipSlope(){
 const f=gateFrame(108.25265,9.25425,-.338635),at=f.at,C=Math.cos(f.r),S=Math.sin(f.r)
 const rocks=new T.DodecahedronGeometry(.531,0)
 const border=jipWalk(2.495)
 let k=0
 for(let i=1;i<border.length;i++){
  const [x,z]=border[i-1],[X,Z]=border[i],L=Math.hypot(X-x,Z-z),n=Math.ceil(L/.696)
  const g=gateFrame(x,z,Math.atan2(z-Z,X-x))
  for(let j=0;j<n;j++,k++){
   const [a,b]=g.at(L*(j+.47)/n,-.036*Math.cos(k*3.57))
   const u=(a-108.25265)*C-(b-9.25425)*S
   if(onLane(a,b,-1,.451))continue
   const y=level(a,b)
   part(a,y-.091,b,L/n+.041,.403+.088*Math.sin(k*7.51),.454, [0x999584,0xb2ac9f,0x969283,0x888178][k%4],g.r+.193*Math.cos(k),rocks)
   if(u> -16.439&&u<5.113&&k%5!==2){
    const [A,B]=g.at(L*(j+.812)/n,-.398)
    part(A,level(A,B)-.058,B,.582,.343,.422,k%2?0x867e73:0xada492,g.r+.136*Math.sin(k),rocks)
   }
   if(u<8.73||u>23.227){
    const [a1,b1]=g.at(L*(j+.439)/n,-.824-.227*Math.sin(k*.76))
    if(!onLane(a1,b1,-1,.771))petals.push([a1,b1,.553+.165*Math.sin(k*2.2),1.098+.235*Math.sin(k*1.76),k%4===0?0xab4c69:0xd784ae])
   }
  }
 }
 // 동쪽 큰 나무 아래에는 낮은 한 포기만 남는다.
 petals.push([...at(16.339,18.862),.503,.772,0xcf6594])
 const patch=(a,b,s,t,n,h,w,c,list=bushes)=>{
  for(let j=0;j<n;j++){
   const u=lerp(a,s,(j+.5)/n),v=lerp(b,t,(j+.5)/n)+.234*Math.sin(j*4.41)
   const [x,z]=at(u,v)
   if(!onLane(x,z,-1,w*.551))list.push([x,z,h+.093*Math.sin(j*3.82),w+.126*Math.cos(j*2.23),c])
  }
 }
 patch(-30.32,20.883,-22.811,20.542,9,.815,1.493,0xdc91ab,petals)
 patch(-28.621,19.328,-21.972,18.736,6,1.045,1.951,0xbb7c8b,petals)
 patch(-21.753,18.944,-10.711,18.891,10,1.031,1.817,0x9b4235,petals)
 patch(-15.836,17.564,-9.564,18.079,6,.999,1.882,0xb54853,petals)
 patch(-8.313,18.453,-.452,17.97,7,1.119,2.119,0x70852f)
 patch(-2.17,17.158,7.053,16.247,8,.964,1.92,0x796433)
 patch(3.511,18.302,7.724,17.466,4,.794,1.357,0x73903a)
 patch(-23.16,13.804,-7.924,13.216,9,1.462,1.905,0x52652d)
 patch(-7.311,13.161,.38,13.762,5,1.131,1.72,0x476b31)
 for(const [u,v,h,phase]of [[-32.62,18.524,7.143,5],[-29.587,16.222,6.474,9],[-26.701,15.613,6.81,13]])pine(...at(u,v),h,phase)
}
// 단색·무늬 포장 모두 도로와 함께 한 번만 분할한다. 같은 평면에서 바탕 타일을 덮는 작은 색 띠를 먼저 놓는다.
function paving(p,color,y=.17,map=null,uv=null){
 cnuePanels.push({p,color,map,uv,base:y})
 reservePaving(p)
}
// 2025 과수원길 공원화 시설물·포장 계획 13~16·24~37쪽과 준공 뒤 2026년 G60·G69~75.
// 계단과 광장을 포장 분할기에 넣는다. 경사로 바닥이 돌좌석 밑으로 지나가지 않는다.
function orchardPark(){
 const {at:q,location,r,scale}=orchard
 const poly=rows=>rows.map(a=>q(...a))
 const rect=(i,a,j,b)=>poly([[i,j],[a,j],[a,b],[i,b]])
 const Y=h=>h-81.68
 const point=([x,z],y)=>[x,y,z],box=(g,u,v,y,w,h,d,t,geo=plain)=>part(...point(g.at(u,v),y),w,h,d,t,g.r,geo)
 const platform=(p,y,c)=>cnueCrossings.push({p,height:()=>y,color:c,base:.085})
 const fenceColor=0x989893,railColor=0x787b7a
 function grade(a,b){
  const [x,z]=a,[xx,zz]=b,d=Math.hypot(xx-x,zz-z)
  return [gateFrame(x,z,Math.atan2(z-zz,xx-x)),d]
 }
 function barrier(a,b,w,y,h){
  const [f,d]=grade(a,b),s=w/2
  stacked.wall([f.at(0,-s),f.at(d,-s),f.at(d,s),f.at(0,s)],y,h)
 }
 function beamAt(a,b,ya,yb,h,w,c){
  plainBeam(point(a,ya),point(b,yb),h,c,w)
 }
 // 한 줄의 디딤판과 실제 보행 높이, 양 측면 막음판을 같은 가로 단면에서 얻는다.
 function flight(i,j,angle,width,low,high,lengths,rails=[],stone=0xcac3b5,seat=false){
  const f=gateFrame(...q(i,j),r-angle),a=f.at,w=width*.5,d=lengths.reduce((s,v)=>s+v,0)
  const z=Y(low),h=Y(high),dy=(h-z)/lengths.length
  const band=(u,v)=>[a(u,-w),a(v,-w),a(v,w),a(u,w)]
  reservePaving(band(0,d))
  let x=0
  for(let n=0;n<lengths.length;n++){
   const l=lengths[n],y=z+dy*(n+1)
   platform(band(n?x:x-.009,x+l),y,seat&&n%2?0xb5aa96:stone)
   box(f,x+.024-(n?0:.009),0,y-dy-.078,.048,dy+.077,width,seat?0x978b77:0xa99f91)
   box(f,x+.034,0,y-.045,.072,.042,width+.001,seat?0xd3c8b7:0xbfb5a6)
   if(seat){
    for(let p=-w+.779;p<w-.1;p+=.787)box(f,x-.002,p,y-dy+.004,.009,dy-.05,.009,0x686660)
   }else box(f,x+.046,0,y+.0006,.022,.004,width-.067,n%3?0x928e83:0x797875)
   for(const s of [-1,1]){
    const e=s*(w-.024)
    const foot=Math.min(y-dy-.28,level(...a(x,e))-.056,level(...a(x+l,e))-.056)
    box(f,x+l*.5,e,foot,l+.0005,y-foot-.002,.046,0xa79e8c)
   }
   x+=l
  }
  for(const s of rails){
   const v=(w+.093)*s,o=seat?.18:.067,n=Math.ceil(Math.hypot(h-z,d)/1.501)
   const step=(h-z)/d
   for(let k=0;k<=n;k++){
    const u=lerp(o,d-o,k/n)
    box(f,u,v,z+step*u-.094,.055,1.063,.055,railColor,pole)
    box(f,u,v,z+step*u+.119,.098,.032,.098,0xaaa9a1,pole)
   }
   for(const t of [.61,.958]){
    const p=point(a(-.086,v),z+t),l=point(a(d+.086,v),h+t)
    cnueTube(p,l,.047,fenceColor)
    if(t>.8)for(const pt of [p,l])cnueTube(pt,[pt[0],pt[1]-.192,pt[2]],.047,fenceColor)
   }
   barrier(a(0,v),a(d,v),.137,z-.44,h+1.04)
  }
 }
 const fill=(n,d=.3)=>Array(n).fill(d)
 flight(166.5,376.65,0,1.5,85.7,88.4,[...Array(5).fill([.4,.3,.3]).flat(),.3,.3,.3],[-1])
 flight(172.254,417.34,0,5.572,85.7,88.4,fill(6,.9),[],0xbcb09d,true)
 flight(314,321,Math.PI/4,2,86.7,88.5,fill(12),[-1,1])
 flight(452,396,.217407,1.51,88.5,89.85,[.3,.3,.846,.3,.3,.666,.3,.3,.3])
 flight(787,360,Math.PI/2,1.5,91.05,91.5,fill(3))
 flight(995,443,0,1.5,93.15,94.8,fill(11),[-1])
 // 기존 계단은 평면 모양과 상·하부가 확실하다. 가려진 중간의 단수는 보행 높이에 맞춰 나눈 값이다.
 flight(1034,215,0,2,89.7,91.96,fill(13),[-1])
 flight(1091,226.66,Math.PI/2,2,91.96,94.22,fill(13),[1])
 flight(331,529,Math.PI/2,1.922,88.5,90,fill(10,.6946),[-1])
 platform(rect(1078.88,1102.51,203.49,226.66),Y(91.96),0xbab6b0)
 platform(rect(1079.493,1102.51,271.54,283.64),Y(94.22),0xbab6b0)
 // 곡선 스탠드 B. 세 단이 원형 광장을 바라보며 중앙의 아홉 계단 양쪽에서 끝난다.
 const arc=(a,t)=>q(384+a*Math.cos(t),379+a*Math.sin(t))
 const radial=(radius,start,end,y,n=9)=>{
  const pts=Array.from({length:n+1},(_,i)=>arc(radius,lerp(start,end,i/n)))
  for(let i=1;i<=n;i++){
   beamAt(pts[i-1],pts[i],y-.259,y-.259,.513,.055,0x988573)
   beamAt(pts[i-1],pts[i],y-.039,y-.039,.073,.095,0xc3b7a6)
  }
  return pts
 }
 for(let k=0;k<3;k++){
  const a=75.44+11.941*k,b=a+11.941,y=Y(88.95+.45*k)
  for(const [m,e] of [[-.391,.217407],[.217407,.66]]){
   const p=[...radial(a,m,e,y),...Array.from({length:10},(_,i)=>arc(b,lerp(e,m,i/9)))]
   platform(p,y,k%2?0xb4a58f:0xb8ae9b)
  }
 }
 // 세 원호 앉음벽과 맨 아래 6단의 틈을 구별한다. 바깥 일자 턱은 차도와 같은 방향이다.
 for(const [a,l,u]of [[69.9,2.83,3.34],[87.52,2.715,3.292],[105.62,2.921,3.259]]){
  const n=Math.ceil((u-l)*a*scale/.674)
  for(let k=0;k<n;k++){
   const p=arc(a,lerp(l,u,k/n)),b=arc(a,lerp(l,u,(k+1)/n))
   const z=Y(88.5)
   beamAt(p,b,z+.145,z+.145,.438,.39,0xa09480)
   beamAt(p,b,z+.373,z+.373,.063,.413,0xd0c5b4)
   barrier(p,b,.388,z-.138,z+.403)
  }
 }
 const nose=q(99,447.86),end=q(169.22,447.86)
 beamAt(nose,end,Y(86.122),Y(86.156),.882,.269,0xb1a99f)
 beamAt(nose,end,Y(86.591),Y(86.62),.064,.314,0xd6cabb)
 barrier(nose,end,.264,Y(85.45),Y(86.68))
 const bin=gateFrame(...q(163.58,442.396),r)
 for(const [h,d,t,c]of [[0,.47,.27,0xa92d28],[.27,.49,.12,0xe3ded1],[.39,.486,.157,0xc04433],[.547,.508,.049,0x932f29],[.596,.457,.025,0xb23d2a]])box(bin,0,0,Y(85.7)+h,d,t,d,c,pole)
 standFoot(bin,0,0,.468,.468,.662)
 // G60·72 회색 투수블록과 중간중간 이어지는 살굿빛 무늬. 줄눈, 화강석 원의 두 색, 합성목 리브.
 const walk=surface(512),slab=surface(512),wood=surface(256),ring=surface(1024)
 const solid=(g,t)=>{g.fillStyle=t;g.fillRect(0,0,g.canvas.width,g.canvas.height)}
 const hash=(a,b)=>((Math.imul(11797,a+31)^Math.imul(51071,b+77)^Math.imul(11069,a*b))>>>1)%157
 solid(walk,'#92938f');solid(slab,'#989693');solid(wood,'#785943');solid(ring,'#99948c')
 for(let j=0;j<32;j++)for(let i=0;i<32;i++){
  const h=hash(i,j),m=(i*5+j*3)%14
  const orange=(j+4)%16<3&&m<8||h<7
  walk.fillStyle=orange?['#ce947b','#d79a76','#dfa286'][h%3]:['#bbc0bf','#c9c7c1','#c3c6c5','#b8baba','#cacbc9'][h%5]
  walk.fillRect(i*16+.28,j*16+.28,15.46,15.46)
 }
 for(let j=0;j<32;j++)for(let i=-1;i<17;i++){
  const h=hash(i,j)
  slab.fillStyle=['#a7a5a3','#b8b6b2','#c6c6c3','#aaa8a4','#bebfbc','#b3b2b0','#d0ceca'][h%7]
  slab.fillRect(i*32+(j%2)*16+.32,j*16+.28,31.36,15.44)
 }
 for(let i=0;i<16;i++){
  wood.fillStyle=['#aa8266','#b38865','#bb967a','#ae8768'][hash(i,11)%4]
  wood.fillRect(i*16+.45,0,15.15,256)
  wood.fillStyle='#ddbd9d91'
  for(let d=2;d<15;d+=2.8)wood.fillRect(i*16+d,0,.56,256)
 }
 ring.scale(1024/320,1024/320);ring.translate(-224,-219)
 const circle=(x,z,a)=>{
  ring.beginPath();ring.arc(x,z,a,0,Math.PI*2);ring.closePath()
 }
 for(let j=0;j<140;j++)for(let i=0;i<140;i++){
  const h=hash(i,j)
  ring.fillStyle=['#b1aea9','#bcbab7','#b6b4af','#a9a7a1'][h%4]
  ring.fillRect(224+i*2.3,219+j*2.3,2.216,2.216)
 }
 for(const [x,z,a,b,color]of [[384,379,144,134,0],[384,379,113,98,0],[384,379,78,55,0],[384,379,56,0,1],[408,394,22.36,0,2]]){
  ring.save();circle(x,z,a);ring.clip()
  if(b){circle(x,z,b);ring.rect(223,218,322,322);ring.clip('evenodd')}
  solid(ring,'#74716e')
  const step=color?4.6:2.3
  for(let j=0;j<320/step;j++)for(let i=0;i<320/step;i++){
   const h=hash(i,j)
   ring.fillStyle=color===0?['#767779','#80807f','#79797a'][h%3]:color===1?['#c7c4bc','#cecbc3','#d1cfc8'][h%3]:['#505052','#565555','#515154'][h%3]
   ring.fillRect(224+i*step,219+j*step,step-.102,step-.102)
  }
  ring.restore()
  if(color){
   circle(x,z,a);ring.lineWidth=1.167;ring.strokeStyle='#494847';ring.stroke()
   ring.setLineDash([1.184,1.89]);ring.strokeStyle='#f0eee7';ring.stroke();ring.setLineDash([])
  }
 }
 function tile(c,patches,transform){
  const series=patches.map(poly)
  cnueTiles.push({c,patches:series,h:0,first:true,uv:(x,z)=>transform(...location(x,z))})
  for(const p of series)reservePaving(p)
 }
 // 사방의 통행을 잇는 판석과 화강석 포장. 원형 가운데 작은 원은 중심이 약 2.45m 어긋나 있다.
 tile(ring,[[[234,367],[325.492,367],[334.912,358.4],[352.44,341.817],[433,276],[465,308],[440,334],[458,352],[484,374],[478,429],[461,451],[371,451],[357,457],[348,469],[344,493],[344,529],[265,529],[265,491],[260,466],[246,458],[234,451]]],(i,j)=>[(i-224)/320,1-(j-219)/320])
 tile(wood,[[[564,402],[564,394],[568,386],[574,382],[585,381],[614,381],[614,392],[630,392],[630,357],[655,357],[655,417],[652,426],[646,434],[639,438],[564,438],[564,419],[571,419],[571,402]]],(i,j)=>[i*scale/2.24,-j*scale/2.24])
 tile(slab,[
  [[714,377],[777,377],[777,360],[816,360],[816,438],[734,438],[725,436],[718,431],[714,421]],
  [[879,437],[879,401],[883,392],[891,384],[901,382],[953,382],[953,396],[968,396],[968,360],[993,360],[993,432],[995,432],[995,454],[894,454],[885,450]],
  [[1033,433],[1049,433],[1049,379],[1105,379],[1131,392],[1148,360],[1169,360],[1151,398],[1150,441],[1114,441],[1114,461],[1072,461],[1072,454],[1033,454]],
  [[492,383],[536,383],[536,401],[571,401],[571,420],[533,420],[533,435],[487,429]],
  [[633,277],[671,277],[671,321],[631,321]],[[1079,280],[1103,280],[1103,323],[1079,323]],[[303,326],[314,314],[343.37,338.27],[359.42,354.18],[344,368],[327,350]],
  [[1034,203],[1103,203],[1103,279],[1078,279],[1078,227],[1034,227]]
 ],(i,j)=>[i*scale/6.4,-j*scale/6.4])
 tile(walk,[[[61,351],[94,318],[225,318],[245,311],[261,306],[300,270],[397,178],[542,320],[698,320],[715,306],[792,306],[812,322],[1056,324],[1079,322],[1124,320],[1208,320],[1222,326],[1205,349],[1185,359],[1166,362],[542,357],[524,353],[507,345],[422,268],[411,263],[397,261],[383,264],[372,269],[267,365],[150,366],[98,366],[68,383]]],(i,j)=>[i*scale/6.4,-j*scale/6.4])
 asphaltPatch(poly([[108,371],[164,367],[166.6,367],[166.6,385],[172.3,385],[172.3,447],[150,447],[103,437]]))
 asphaltPatch(poly([[265,529],[320,529],[320,608],[343,608],[342,685],[275,672],[265,642]]))
 const service=poly([[621,225],[938,225],[975,203],[1034,203],[1034,274],[631,274],[620,261]])
 cnueEntries.push(service);reservePaving(service)
 asphaltPatch(poly([[1171,358],[1202,343],[1226,324],[1277,338],[1315,415],[1310,467],[1247,459],[1218,465],[1171,478],[1167,398]]))
 // 과수25 13~16·29·38~56쪽 옹벽, 경관 플랜터, 1.2m 안전난간. 경계의 두 지면을 따로 읽는다.
 const sand=surface(512,256)
 solid(sand,'#8f816b')
 for(let j=0;j<6;j++)for(let i=-1;i<6;i++){
  const a=i*102.4+j%2*51.2,b=j*256/6,h=hash(i+17,j+4)
  sand.fillStyle=['#c8af89','#c2ac8d','#ccb89c','#bea98b','#bca47f','#d0b594'][h%6]
  sand.fillRect(a+.69,b+.65,101.1,41.44)
  sand.fillStyle='#e1d0b8';sand.fillRect(a+1,b+1,100.1,1.49)
 }
 for(let n=0;n<12160;n++){
  const a=(Math.sin(n*137.38)*.5+.5)*512,b=(Math.sin(n*647.79)*.5+.5)*256
  sand.fillStyle=n%2?'#7b654526':'#fff5cc40';sand.fillRect(a,b,n%3+1.5,1.17)
 }
 const wallPoints=[],wallCoords=[]
 function strip(a,b,c,d,offset,width,h,k){
  for(const [v,u,w]of [[a,0,0],[b,width,0],[c,width,k],[a,0,0],[c,width,k],[d,0,h]]){
   wallPoints.push(...v);wallCoords.push((u+offset)/2.03,(w+2.31)/1.041)
  }
 }
 function stone(rows,{w=.3,cover=.099,iron=false,stop=true,trim=0xd4c5ac,bottom=1.07}={}){
  let offset=0
  for(let v=1;v<rows.length;v++){
   const [i,j,fl]=rows[v-1],[m,n,top]=rows[v],a=q(i,j),b=q(m,n)
   const [g,l]=grade(a,b),t=Math.max(1,Math.round(l/1.97))
   const A=fl?Y(fl):level(...a)+.186,B=top?Y(top):level(...b)+.186
   const H=u=>lerp(A,B,u/l)
   const center=u=>g.at(u,0)
   const depth=u=>Math.min(H(u)-.185,level(...g.at(u,.32))-.178,level(...g.at(u,-.32))-.178,H(u)-bottom)
   const count=Math.ceil(l/.99)
   for(let f=0;f<count;f++){
    const x=f*l/count,z=(f+1)*l/count,y=H(x),h=H(z),ya=depth(x),yb=depth(z)
    for(const s of [-1,1]){
     const p=g.at(x,s*w/2),r=g.at(z,s*w/2)
     strip(point(p,y-.03),point(r,h-.03),point(r,yb),point(p,ya),offset+x,z-x,ya-y+.03,yb-h+.03)
    }
    beamAt(center(x+.002),center(z-.002),y-cover*.5,h-cover*.5,cover,w+.037,trim)
    if(stop)barrier(center(x),center(z),w-.017,Math.min(ya,yb),Math.max(y,h)+(iron?1.21:.01))
   }
   for(const u of [0,l]){
    const c=g.at(u,-w/2),d=g.at(u,w/2),z=H(u)-.024,h=depth(u)
    strip(point(c,z),point(d,z),point(d,h),point(c,h),0,w,h-z,h-z)
   }
   if(iron){
    const rail=(u,h)=>point(center(u),H(u)+h)
    for(let f=0;f<t;f++){
     const x=f*l/t,z=(f+1)*l/t
     box(g,x,0,H(x)-.01,.054,1.21,.054,0x767d7b)
     box(g,x,0,H(x)+.004,.109,.04,.107,0x888a88)
     for(const h of [.148,1.047,1.197])plainBeam(rail(x,h),rail(z,h),h>1.15?.051:.035,0x8c8f8c,h>1.15?.061:.039)
     const bars=Math.max(1,Math.round((z-x)/.125))
     for(let k=1;k<bars;k++){
      const u=lerp(x,z,k/bars)
      box(g,u,0,H(u)+.158,.017,.883,.018,f%2?0xa8acaa:0x999d9a)
     }
    }
    if(v===rows.length-1)box(g,l,0,B-.01,.054,1.208,.054,0x767d7b)
   }
   offset+=l
  }
 }
 // A 계단 오른쪽의 옹벽은 도로의 짧은 담에서 이어지고, 반대편은 보행 경사로로 낮아진다.
 stone([[166,366.2,85.917],[235,366.2,88.614],[265,366.2,88.633],[285,347,88.706],[301,332,88.719]],{bottom:2.95})
 stone([[169,450.34,86.69],[177,450.34,86.86],[228,450.34,88.689],[247,457,88.944],[258,468,88.959],[265,493,88.964],[265,530,88.979],[265,610,90.22]],{iron:true,bottom:1.461})
 stone([[342.97,610,90.191],[342.97,529,88.904],[343,494,88.905],[347,474,88.961],[358,460,89],[379,452,89.076],[431,452,89.17],[466,452,89.671],[491,452,90.218],[552,452,90.441],[645,454,90.45],[680,454,90.938],[720,454,91.938],[761,456,91.946],[821,461,92.095],[880,466,93.553],[971,474,93.664],[995,475,93.845],[1033,478,95.153],[1102,482,95.191],[1116,484,95.1]],{iron:true})
 // 공원 상단의 몸통은 되메우기 위의 경관 블록, 건물 쪽은 더 낮은 1층 후면 마당의 축대다.
 stone([[672,277.13,90.293],[785,277.55,91.21],[889,277.97,92.363],[999,278.38,93.581],[1034,278.55,93.931]],{w:.365,iron:true,bottom:4.48})
 stone([[1036.02,277.21,93.944],[1036.02,233.77,92.291]],{bottom:4.09,iron:true})
 stone([[1035,195,92.31],[1035,155,92.025],[1035,128,91.96]],{bottom:2.78,iron:true})
 stone([[168.1,312.4],[221,313],[253,303],[281,288],[396,176],[537,317],[625,317]],{w:.154,cover:.119,trim:0xc9c4b9,stop:false,bottom:.31})
 stone([[672,319],[698,319],[715,304],[792,304],[812,320],[1064,321],[1103,319],[1148,318]],{w:.151,cover:.121,trim:0xb9b8b2,stop:false,bottom:.32})
 stone([[410,261.95,88.72],[424,265.86,88.771],[458,297.17,88.982],[507,344.29,89.35],[525,354.37,89.383],[542,358.53,89.413],[608,359.61,90.18],[626,359.71,90.19]])
 stone([[658,360.38,90.54],[697,360.84,91.668],[743,361.12,91.798],[775,361.46,91.802]],{iron:true})
 stone([[799,361.15,91.879],[835,361.52,92.66],[877,361.91,93.537],[928,362.3,93.601],[965,362.37,93.625]],{iron:true,bottom:1.814})
 stone([[996,363,93.798],[1033,363.18,95.118],[1091,363.55,95.149],[1141,363.69,95.158]],{iron:true,bottom:1.935})
 stone([[529,383,90.196],[535,383,90.199],[535,398.24,90.261],[562,398.24,90.396],[562,386,90.434],[567,381,90.44],[580,379,90.44],[616,379,90.44],[616,389,90.431],[628,389,90.416],[628,361.52,90.414]])
 stone([[533,435,90.288],[533,422.2,90.279],[561,422.2,90.421],[561,439,90.426],[636,439,90.431],[645,436,90.443],[652,429,90.447],[657,416,90.449],[657,362,90.527]])
 stone([[776,364,91.898],[776,374,91.893],[712,374,91.899],[712,418,91.896],[715,430,91.887],[726,438,91.904],[735,440,91.903],[818,440,91.921],[818,365,91.956]])
 stone([[965,394,93.58],[956,394,93.58],[956,379,93.571],[901,379,93.556],[891,381,93.552],[881,391,93.525],[877,404,93.537],[877,431,93.532],[880,445,93.56],[890,454,93.564],[903,456,93.561],[995,456,93.584]])
 stone([[995,365,93.617],[995,430,93.612],[1033,430,95.212],[1047,430,95.216],[1047,377,95.213],[1105,377,95.205],[1129,389,95.188]])
 stone([[995,456,93.606],[1033,457,95.221],[1071,457,95.228],[1071,463,95.226],[1116,463,95.237],[1116,444,95.241],[1127,444,95.201]])
 const wall=new T.BufferGeometry()
 wall.setAttribute('position',new T.Float32BufferAttribute(wallPoints,3));wall.setAttribute('uv',new T.Float32BufferAttribute(wallCoords,2))
 wall.computeVertexNormals()
 const masonry=new T.Mesh(wall,new T.MeshStandardMaterial({map:texture(sand),side:T.DoubleSide,roughness:.961}))
 masonry.castShadow=masonry.receiveShadow=true;model.add(masonry)
 // 26쪽 등받이 의자. G73에 남은 짙은 주물 옆판과 얇은 가로 목재를 분리한다.
 const frameColor=0x454340
 function bench(i,j,reverse){
  const f=gateFrame(...q(i,j),r+(reverse?Math.PI:0)),p=f.at,y=f.y0+.086
  for(const u of [-.759,.759]){
   box(f,u,.188,y-.071,.055,.453,.051,frameColor)
   beamAt(p(u,-.186),p(u,-.267),y-.047,y+.737,.048,.05,frameColor)
   box(f,u,.009,y+.346,.059,.059,.462,frameColor)
  }
  for(let k=0;k<5;k++)box(f,0,-.157+k*.087,y+.396,1.478,.03,.076,k%2?0xcb9767:0xb58357)
  for(let k=0;k<3;k++)box(f,0,-.211-.012*k,y+.49+.083*k,1.462,.073,.033,k===2?0xb5845c:0xc39062)
  standFoot(f,0,0,1.556,.457,.764)
 }
 bench(738,383,false);bench(768.34,383,false);bench(916,449,true);bench(949,449,true)
 // G69~73. 두 그네에는 지붕, 비스듬한 두 다리, 고리와 좌판 아래의 긴 띠가 따로 보인다.
 function swing(i,j,dir){
  const f=gateFrame(...q(i,j),r+dir),p=f.at,y=f.y0+.086
  const t=0x4b392e
  for(const u of [-.873,.873]){
   for(const v of [-.567,.567]){
    beamAt(p(u,v),p(u,0),y-.016,y+1.863,.079,.081,t)
    box(f,u,v,y-.031,.133,.073,.117,0x403b36)
   }
   box(f,u,0,y+.192,.061,.058,.981,0x654a36)
   box(f,u,0,y+1.808,.093,.096,1.438,t)
   const v=u*.842
   for(const a of [-.191,.192]){
    cnueTube(point(p(v,a),y+.412),point(p(v,0),y+1.803),.014,0x716755)
    box(f,v,a,y+.358,.041,.076,.045,0x5a4f3f,pole)
   }
   box(f,v*.913,.028,y+.464,.04,.138,.04,0x564437)
   box(f,v*.913,-.006,y+.6,.056,.032,.433,0x5b4431)
  }
  box(f,0,0,y+1.745,1.993,.125,.137,t)
  for(let k=0;k<15;k++){
   const v=(k-7)*.091
   box(f,0,v,y+1.913-Math.abs(v)*.114,2.099,.055,.099,k%3?0x684e37:0x59412e)
  }
  for(let k=0;k<6;k++)box(f,0,-.209+.086*k,y+.414,1.476,.035,.079,k%2?0xb78a60:0x9d7656)
  box(f,0,.173,y+.359,1.522,.061,.088,t)
  for(let k=0;k<5;k++)box(f,0,-.234-k*.012,y+.47+.079*k,1.46,.072,.033,k%2?0x956d47:0xbd9062)
  standFoot(f,0,0,1.839,1.037,1.889)
 }
 swing(582.36,428.11,Math.PI);swing(891.6,414,Math.PI/2)
 // 시설물 배치도 확대 14쪽의 포토존 지시선은 연결 통로를 지나 덱 뒤쪽의 흰 직사각형에 닿는다.
 // 28쪽의 집 모양 금속 프레임, 앉는 면, 오른쪽 레이저 절단 꽃가지. 도장 색은 추정이다.
 {
  const f=gateFrame(...q(599.83,386.62),r),p=f.at,y=f.y0+.088,t=0x7b5440,d=0xc69869
  box(f,0,0,y-.047,1.6,.373,.615,t)
  for(let i=0;i<17;i++)box(f,(i-8)*.144,0,y+.333,.139,.058,.775,0xb68253)
  box(f,0,0,y+.302,2.451,.117,.799,d)
  const twig=(a,b,radius,c=t)=>cnueTube(point(p(a[0],.376),y+a[1]),point(p(b[0],.376),y+b[1]),radius,c)
  for(const z of [-1,1]){
   box(f,z*1.169,0,y+.303,.112,1.386,.799,d)
   beamAt(p(z*1.193,0),p(0,0),y+1.648,y+2.126,.116,.8,d)
   for(const v of [-.398,.398]){
    box(f,z*1.215,v,y+.299,.018,1.391,.012,t)
    beamAt(p(z*1.222,v),p(0,v),y+1.69,y+2.173,.016,.014,t)
   }
  }
  const branch=[[.423,.413],[.774,.675],[1.076,1.061],[.707,1.407],[.483,1.851]]
  for(let i=1;i<branch.length;i++){
   const [s,h]=branch[i-1],[u,b]=branch[i]
   twig([s,h],[u,b],.019)
   for(let k=1;k<4;k++){
    const x=lerp(s,u,k/4),z=lerp(h,b,k/4),m=k%2?1:-1
    const a=x+m*.104,t=z+.089
    twig([x,z],[a,t],.013)
    for(let l=0;l<4;l++){
     const angle=l*Math.PI*.5+i*.39
     beamAt(p(a,.369),p(a+.083*Math.cos(angle),.369),y+t,y+t+.084*Math.sin(angle),.038,.012,0x664736)
    }
    box(f,a,.382,y+t-.02,.046,.046,.019,0xeac88a,pole)
   }
  }
  standFoot(f,0,0,2.442,.791,2.198)
 }
 // 27쪽 4.02×3.00m 구조 외곽과 2.50m 보 밑 높이를 따른다. 내역의 일체형 규격과는 차이가 있다.
 {
  const f=gateFrame(...q(1074,402),r),p=f.at,y=f.y0+.087,t=0x5e584e
  for(const u of [-1.96,-.91,.91,1.96]){
   for(const v of [-1.45,1.45]){
    box(f,u,v,y-.104,.108,2.633,.106,t)
    box(f,u,v,y-.008,.173,.056,.183,0x766e63)
    standFoot(f,u,v,.169,.176,2.551)
   }
   box(f,u,0,y+2.414,.1,.101,3.002,t)
  }
  for(const v of [-1.45,1.45]){
   box(f,0,v,y+2.424,4.019,.102,.101,t)
   for(const u of [-1.43,1.43]){
    for(let l=0;l<11;l++)box(f,u+(l-5)*.081,v,y+.098,.046,2.312,.039,l%3?0x986e4b:0xae865d)
    for(const h of [.078,1.173,2.298])box(f,u,v,y+h,1,.067,.077,t)
    for(let l=0;l<13;l++)box(f,u+(l-6)*.079,v*.588,y+.369,.068,.054,1.093,0xaa7f54)
    box(f,u,v*.588,y+.307,1.07,.066,1.068,t)
    for(const s of [-.356,.356])for(const a of [.466,1.237])box(f,u+s,a*Math.sign(v),y-.008,.062,.316,.061,t)
    standFoot(f,u,v*.588,1.055,1.067,.487)
   }
  }
  for(const v of [-.479,.479])box(f,0,v,y+2.442,4.017,.06,.05,t)
  box(f,0,0,y+2.394,.059,.126,2.981,t)
  for(let i=0;i<22;i++)box(f,(i-10.5)*.078,0,y+2.473,.06,.04,2.826,0xaa825b)
  for(const s of [-1,1])box(f,1.469*s,0,y+2.514,1.056,.017,2.977,0xc6c9bf)
 }
 // G74와 철거도에 남은 ‘12회졸업기념비’의 받침. G75에 나온 노래비와 별개다.
 {
  const g=gateFrame(...q(1004.6,305.5),r)
  const stone=(color,roughness)=>new T.MeshStandardMaterial({color,roughness})
  const stoneGray=stone(0x73736e,.832),gray=stone(0x464544,.46),black=stone(0x373837,.332)
  const outer=new T.Shape()
  outer.moveTo(-.626,.864)
  outer.bezierCurveTo(-.989,.861,-1.073,1.104,-.979,1.394)
  outer.bezierCurveTo(-.907,1.668,-.666,1.689,-.334,1.824)
  outer.lineTo(-.216,1.855);outer.lineTo(-.031,1.839);outer.lineTo(.096,1.811);outer.lineTo(.227,1.832)
  outer.bezierCurveTo(.506,1.833,.624,1.691,.843,1.459)
  outer.bezierCurveTo(1.036,1.259,1.071,.885,.641,.858)
  outer.lineTo(-.626,.864)
  const face=new T.Shape()
  face.moveTo(-.571,.914);face.bezierCurveTo(-.978,.921,-1.003,1.463,-.707,1.577)
  face.lineTo(-.279,1.753);face.quadraticCurveTo(-.182,1.795,.056,1.739)
  face.lineTo(.325,1.733);face.quadraticCurveTo(.466,1.716,.75,1.448)
  face.bezierCurveTo(.996,1.213,.922,.917,.582,.909);face.lineTo(-.571,.914)
  g.put(0,0,-.341,2.114,.592,.944,0xb2aa9b,plain)
  g.put(0,0,.23,1.763,.051,.744,0x827d74,plain)
  g.shape([[-.702,.284],[-.68,.586],[-.612,.762],[-.521,.827],[-.411,.847],[.428,.849],[.559,.82],[.647,.71],[.685,.557],[.708,.284]],{depth:.478,skin:gray,bevel:.02})
  g.shape(outer,{depth:.342,skin:stoneGray,curve:9,bevel:.028})
  g.shape(face,{v:.194,depth:.011,skin:black,curve:10,bevel:.006})
  // 장문의 시 본문은 옮기지 않고 실제 각자 영역과 행의 길이만 구분한다.
  noticeFace(g,0,.209,1.257,1.534,.601,(c,w,h)=>{
   c.fillStyle='#d0c8b9'
   for(const [i,n]of [[1,14],[2,14],[3,4],[6,6],[7,8],[8,5],[9,4],[10,5],[11,6],[12,6],[15,13],[16,10],[17,6],[18,5],[21,9],[23,3]]){
    for(let j=0;j<n;j++){
     const x=i*w/24,y=h*(j+.55)/15
     c.fillRect(x,y,w*(.008+.009*Math.sin(i+j)**2),h*.023)
     if((i+j)%3)c.fillRect(x+w*.006,y+h*.03,w*.013,h*.012)
    }
   }
  })
  noticeFace(g,0,.267,.564,1.128,.342,(c,w,h)=>{
   c.textAlign='center';c.textBaseline='middle';c.fillStyle='#d3c8b7'
   c.font='500 '+Math.round(h*.142)+'px "Apple SD Gothic Neo",sans-serif';c.fillText('춘천교대 제12회 졸업',w*.5,h*.224)
   c.font='600 '+Math.round(h*.232)+'px serif';c.fillText('호암  성덕제  시조비',w*.5,h*.663)
  })
  standFoot(g,0,0,2.12,.958,1.868)
 }
 // 계단의 점형 경고 블록. 표고가 다른 두 참에서 점돌의 바닥은 턱과 단차를 이루지 않는다.
 function warning(i,j,dir,count,y,cols=1){
  const f=gateFrame(...q(i,j),r+dir),t=Y(y)+.002
  for(let k=0;k<count;k++)for(let l=0;l<cols;l++){
   const u=(k+.5-count/2)*.3,v=l*.3
   const h=Math.max(t,level(...f.at(u,v))+.087)
   box(f,u,v,h,.298,.018,.298,0xccac60)
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)box(f,u+a*.079,v+b*.079,h+.018,.046,.009,.046,0xebca7b,pole)
  }
 }
 warning(161.71,376.65,Math.PI/2,5,85.7)
 warning(238.48,376.65,Math.PI/2,5,88.4)
 warning(167.36,416.55,Math.PI/2,15,85.7)
 warning(310.71,317.71,Math.PI/4,6,86.7)
 warning(346,353.22,Math.PI/4,6,88.5)
 warning(787,355.43,0,4,91.05)
 warning(787,374.43,0,4,91.5)
 warning(990.5,443,Math.PI/2,5,93.15)
 warning(1037.32,443,Math.PI/2,5,94.8)
 // 상단 진입부. 공사 전 길을 막던 돌은 시설내역의 이설 수량을 남기고 경사로 입구 옆으로 옮긴다.
 for(const [i,j,w,h,t]of [[1187.5,361.7,.491,.471,plain],[1213,355.21,.49,.476,plain],[1223.3,334,.493,.487,plain],[1170.5,373.7,.204,.602,pole]]){
  const g=gateFrame(...q(i,j),r-.495)
  g.put(0,0,-.014,w,h+.095,w,0x989792,t)
  g.put(0,0,h+.054,w+.006,.029,w+.006,0xb5b4ad,t)
  standFoot(g,0,0,w,w,h+.092)
 }
 // G71·72의 얇은 원반형 가로등과 플랜터 끝의 낮은 구형 조명·기울어진 작은 집광판.
 for(const [i,j]of [[245,301],[356,307],[547,372],[679,380],[838,377],[1012,376],[1123,466]]){
  const f=gateFrame(...q(i,j),r)
  f.put(0,0,-.072,.237,.371,.234,0x666863,pole)
  f.put(0,0,.17,.104,3.21,.104,0x555a55,pole)
  f.put(0,0,3.301,.187,.098,.187,0x6e726f,pole)
  f.put(0,0,3.394,.331,.075,.331,0xe3dec8,pole)
  f.put(0,0,3.448,.763,.083,.763,0x878988,pole)
  f.put(0,0,3.512,.559,.021,.559,0xb3b4b0,pole)
  standFoot(f,0,0,.214,.214,3.5)
 }
 for(const [i,j]of [[453,328],[590,371],[699,372],[827,368],[945,372],[1004,421],[1097,371]]){
  const f=gateFrame(...q(i,j),r)
  f.put(0,0,.011,.067,.956,.067,0x585753,pole)
  f.put(0,0,.938,.172,.102,.172,0x6d6b60,pole)
  f.put(0,0,1.022,.294,.289,.294,0xece9dc,ball)
  const a=f.at(.284,-.06),b=f.at(.284,.069)
  beamAt(a,b,f.y0+1.218,f.y0+1.135,.023,.186,0xbfc2bc)
  beamAt(a,b,f.y0+1.231,f.y0+1.149,.012,.157,0x374d65)
  f.put(.284,0,.009,.032,1.159,.032,0x555852,pole)
 }
 // 18쪽 집수정과 계단 입구. 기존 사각 덮개에서 흙이 보이는 부분과 쇠살 방향을 분리한다.
 for(const [i,j]of [[256,322],[264,328],[342,301],[599,321],[973,322],[302,373],[389,363],[671,325],[727,392],[891,398],[1064,400]]){
  const f=gateFrame(...q(i,j),r),y=f.y0+.089
  box(f,0,0,y,.448,.012,.442,0x565b58)
  for(let k=-4;k<=4;k++)box(f,k*.049,0,y+.013,.017,.008,.426,0x999d94)
  for(let k=-1;k<=1;k++)box(f,0,k*.187,y+.015,.434,.008,.027,0x848881)
 }
 // 과수25 식재도 p9~10. 길가의 낮은 군식은 잎과 꽃을 묶고 벤치와 난간 바닥을 비운다.
 const bushLine=(a,b,n,d,h,petal=0)=>{
  for(let k=0;k<n;k++){
   const f=(k+.5)/n,i=lerp(a[0],b[0],f),j=lerp(a[1],b[1],f)
   const [x,z]=q(i+.79*Math.sin(k*5.42),j+1.023*Math.cos(k*4.63))
   const u=h*(.91+.17*Math.cos(39.46*k)**2),w=d*(.87+.19*Math.sin(26.17*k)**2)
   if(petal&&k%5!==2)petals.push([x,z,u,w,petal])
   else bushes.push([x,z,u,w,k%3===1?0xaabb78:0x99b76c])
  }
 }
 for(const a of [
  [[113,294],[220,299],19,1.01,.67,0xb05876],[[229,300],[291,247],15,.98,.59],[[283,359],[300,341],8,.68,.42,0xc65c83],
  [[311,359],[292,354],7,.63,.36,0xda6386],[[348,307],[384,275],13,.613,.411],[[363,307],[403,280],12,.702,.507,0xbe6e75],
  [[458,331],[489,359],9,.83,.49,0xc3537d],[[477,337],[509,375],11,.67,.68],[[488,371],[556,371],13,.841,.453,0xa7516e],
  [[544,387],[554,386],5,.712,.77],[[563,370],[620,371],14,.842,.57],[[670,374],[689,422],12,.938,.641,0xca8695],
  [[676,434],[699,408],9,.724,.532],[[686,425],[697,446],6,.868,.78,0xad6c83],[[711,369],[770,370],14,.685,.572,0xb95a77],
  [[828,378],[832,448],16,.758,.847],[[846,399],[863,375],9,.748,.51,0xc65f71],[[867,389],[849,441],14,.689,.383,0xb2527c],
  [[898,372],[951,372],13,.714,.528,0xb14e6d],[[902,466],[981,462],18,.716,.49],[[1008,426],[1008,372],14,.683,.664],
  [[1021,372],[1039,411],10,.923,.646,0xc38088],[[1047,371],[1125,370],17,.641,.483,0xbd5a77],[[1111,473],[1098,471],5,.713,.581],
  // 100번 계단의 윗참과 산책로 사이를 비운다. 수량을 유지한 채 군식 간격만 안쪽에서 조절한다.
  [[1054,296],[854,286],25,1.496,.9],[[894,292],[1070,299],26,1.202,.64,0xb45a7d],[[847,307],[726,306],16,1.104,.46],
  [[348,470],[459,461],17,1.28,.493],[[524,439],[448,445],17,.66,.415],[[236,471],[188,464],9,.817,.581,0xb65976],
  [[632,452],[508,444],16,1.06,.681],[[689,473],[858,476],21,1.212,.714],[[784,484],[947,492],16,1.37,.584]
 ])bushLine(...a)
}
function asphaltPatch(p){
 cnueYards.push(p)
 reservePaving(p)
}
function maskGrass(p){
 const n=Math.sqrt(turf.length),xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
 for(let i=Math.floor((Math.min(...xs)/D.size+.5)*n);i<=(Math.max(...xs)/D.size+.5)*n;i++)
  for(let j=Math.floor((Math.min(...zs)/D.size+.5)*n);j<=(Math.max(...zs)/D.size+.5)*n;j++)
   if(turf[j*n+i]&&inside(p,((i+.5)/n-.5)*D.size,((j+.5)/n-.5)*D.size))turf[j*n+i]=0
}
function reservePaving(p){
 maskGrass(p)
 const covers=(x,z)=>inside(p,x,z)
 clearBeds(covers);land.paved.push(covers)
}
// 연속 계단과 참, 난간의 경사를 동별 대지에 맞춘다.
function stairEntry(k,j,s,n,w,title,approach=16,tone=0xbcb7aa,depth=2,rampWidth=0){
 const y=.15*n,e=k.edge(j)
 k.deck(k.rect(j,s-w/2,s+w/2,depth,-.1),y,tone)
 k.stairs(j,s-w/2,s+w/2-rampWidth,depth,n,tone)
 for(const a of rampWidth?[s-w/2]:[s-w/2,s+w/2]){
  const low=level(...e.at(a,depth+n*.34))-k.y0
  const count=Math.max(1,n-Math.round(low/.15))
  let prev
  for(let i=0;i<=count;i++){
   const d=depth+i*.34,b=y-.15*i,[x,z]=e.at(a,d)
   if(i%3===0||i===count)k.box(j,a,d,b,.065,.96,.065,rail,pole)
   const pt=[x,k.y0+b+.92,z]
   if(prev)beam(prev,pt,.06,rail)
   prev=pt
  }
 }
 k.door(j,s,.09,{y,w:Math.min(5,w-.8),path:w,h:2.7,canopy:0,approach})
 k.box(j,s,depth*.58,y+2.96,w,.29,depth*1.22,rail)
 if(title)k.sign(j,s,depth*1.22,y+3.16,title,.51,'#efede6',k.p,w-.5)
}
function fireStair(k,j,count,h,w=5){
 const e=k.edge(j)
 for(let f=0;f<count;f++){
  k.box(j,0,1,f*h,w+.25,.24,2.15,pale)
  for(let i=0;f<count-1&&i<24;i++){
   const side=i<12?1:-1,s=side*((i%12+.5)/12-.5)*w
   k.box(j,s,side===1?1.6:.55,f*h+(i+1)/24*h-.12,w/12+.02,.23,1.08,pale)
  }
  if(f<count-1)k.brace(j,-w/2,f*h+.4,w/2,f*h+h/2+.4,2.14,.61,pale)
  for(const a of [-w/2,w/2])k.box(j,a,1,f*h,.16,h,2.16,pale)
 }
}
land.extra.push(()=>{
 jipSlope()
 if(!onLane(65,-14,-1,1))pine(65,-14,6,65)
 // 정문 보도와 띠는 석주 앞의 곡선 경계를 공유한다.
 clearBeds((x,z)=>Math.hypot(x+112,z-162)<13)
 // 서쪽 숲과 운동장 사이에 거리뷰에서 보이는 쉼터
 for(const [x,z,r] of [[-133,-56,-.8],[-130,-53,-.8],[-119,-41,-.8],[-121,-43,-.8]]){
  if(grassy(x,z)&&!onLane(x,z,-1,1.3))bench(x,z,r)
 }
 for(const [x,z,h] of [[-136,-54,8],[-131,-49,9.5],[-123,-44,9],[-119,-38,8.2],[-113,-34,9],[-111.174,-30.73,8]])if(!onLane(x,z,-1,1.3))pine(x,z,h,z)
})
// 판넬 외장의 얇은 이음매. 벽돌이나 큼직한 석재와 달리 한 장 안의 명도 차가 작다.
function facingPanels(color,w,h,joint=0xaaa9a3){
 const key=[color,w,h,joint].join('/')
 if(finishes.has(key))return finishes.get(key)
 const c=surface(512,512),hex=t=>'#'+t.toString(16).padStart(6,'0')
 c.fillStyle=hex(joint)
 c.fillRect(0,0,512,512)
 c.fillStyle=hex(color)
 c.fillRect(1.5,2.5,509,507)
 c.fillStyle='rgba(255,255,255,.27)'
 c.fillRect(1.5,2.5,509,2.5)
 const map=texture(c)
 map.repeat.set(1/w,1/h)
 const m=new T.MeshStandardMaterial({map,roughness:.811,bumpMap:map,bumpScale:.008})
 finishes.set(key,m)
 return m
}
// 소정홀의 밝은 외벽과 짙은 동쪽 끝벽, 파란 외부 철골
designs[4]=k=>{
 k=painted(k)
 // 2023-22호 2~5쪽의 벽 중심과 2024-11호 창 규격. 학교 지도에서 외벽으로 읽히던 외곽은 처마 끝에 가깝다.
 // 10.8×24.3과 39.6×17.7을 합한 963.36㎡가 대장의 본체 면적이다. 동편 계단과 승강기, 돌출 현관은 따로 잰다.
 const front=8,e=k.edge(front),H=11.917,pitch=3.625,cream=0xedeae0,buff=0xd9bf8f
 const limestone=facingPanels(0xedeade,1.237,.737,0xbfbcae),frame=0x383e42
 const top=(s,o,y)=>{const [x,z]=e.at(s,o);return [x,k.y0+y,z]}
 const rect=(u,v,a,b)=>k.rect(front,u,v,a,b)
 const cover={roof:0xc8c4b7,soffit:0xd9d6cc,autoRoof:false,cope:null}
 // 안쪽으로 물린 서쪽 전실과 계단 아래 동쪽 탑의 별도 출입구
 const inset=k.notch(8,14.074,19.506,1.569)
 k.mass(inset,0,H,'cnLecture/blank',cover)
 k.mass(rect(14.057,19.516,.117,-1.579),3.449,H,'cnLecture/blank',cover)
 k.open(rect(14.128,19.469,.462,-1.56))
 // 남쪽과 뒤쪽의 창을 폭 3.80m로, 소정홀의 창을 3.20m로 맞춘다. 양쪽 작은 개구는 층별 실사를 우선한다.
 function elevation(j,holes,lo=-E(k,j),hi=E(k,j),top=11.77,low=-.113){
  bays(k,j,lo,hi,low,top,holes,limestone,{o:.32,depth:.289,div:1})
  for(const [a,b,bot,t,[transom]]of holes){
   const length=b-a,m=(a+b)/2,n=length>4.84?3:length<1.72?1:2
   const span=length/n
   for(let i=0;i<n;i++){
    const mid=a+(i+.5)*span
    k.box(j,mid,.168,bot+.042,span-.07,transom-bot-.055,.041,0x354650)
    k.box(j,mid,.151,transom+.051,span-.09,t-transom-.094,.027,0x455967)
    if(span>1.312)k.box(j,mid,.214,bot+.012,.047,transom-bot,.075,0x656d70)
    if(i)k.box(j,mid-span/2,.199,bot,.066,t-bot,.111,frame)
    if((j===8||j===11)&&i===(j===8?0:1)&&length>=3){
     const edge=mid-.482*span
     k.box(j,edge+.232*span,.231,bot+.051,.433*span,transom-bot-.101,.028,0x2f414c)
     k.frame(j,edge,edge+span*.465,bot+.036,transom-bot-.047,.038,.057,.246,0x50575a)
     k.box(j,edge+.216*span,.279,bot+.115,.109,.023,.035,0x9e9f9e)
    }
   }
   k.frame(j,a-.033,b+.033,bot-.018,t-bot+.062,.062,.116,.225,frame)
   k.box(j,m,.196,transom,length,.076,.102,frame)
   k.box(j,m,.364,bot-.083,length+.153,.078,.254,0xcac7c0)
   k.box(j,m,.291,t,length+.084,.048,.167,0xe1decd)
  }
 }
 const windowAt=(x,w,f,h=1.96,raise=0)=>{
  const y=1.029+pitch*f+raise
  return [x-w/2,x+w/2,y,y+h,[y+Math.min(.761,h*.41)]]
 }
 const lights=(rows,levels=[0,1,2])=>levels.flatMap(f=>rows.map(([s,w])=>windowAt(s,w,f)))
 const span=4.2,left=13.8,center=i=>left-span*(i+.5)
 const regular=Array.from({length:8},(_,i)=>[center(i),3.8])
 elevation(front,lights(regular),-19.953,14.052)
 elevation(front,lights([[16.8,5.4]],[1,2]),14.052,19.816,11.77,3.431)
 elevation(10,lights([[-3.6,3.2],[0,3.2],[3.6,3.2]]),-5.57,5.599)
 for(const u of [left,left-span,left-span*4,left-span*8]){
  k.box(front,u,.422,0,.383,10.747,.61,0xf0eddf)
  k.box(front,u,1.013,10.172,.394,.318,1.436,0xe4e2d9)
 }
 for(const s of [9.592,-2.966,-19.471])downpipe(k,front,s,10.797,.824,0xb2a58d)
 downpipe(k,10,-1.819,10.794,.504,0xb4aa94)
 for(const s of [-12.036,-8.516,-4.926,-1.346,1.35,4.95,8.55,12.088]){
  k.box(11,s,.457,7.778,.429,2.853,.739,0xebe8db)
  k.box(11,s,.981,10.211,.448,.342,1.213,0xe1decf)
 }
 k.box(0,.166,1.106,.141,1.333,1.405,.786,0xbfbdaf)
 k.louvers(0,-.369,.76,.344,.984,.132,1.56,0x767775)
 downpipe(k,0,5.042,10.481,.597,0x96978c)
 solid.push(['강의동 북측 설비',0,k.rect(0,-.617,.921,1.723,.186),[]])
 // 두 개 보강틀에는 V자 웨브 위에 격자 덮개판이 놓인다. 3층 전체를 가리는 철골은 없다.
 function reinforcement(c){
  const blue=0x2d68ab,metal=0x487fbb,rim=0x6797cf,R=1.947
  const q=(u,d,y)=>{const [x,z]=e.at(c+u,d);return [x,k.y0+y,z]}
  for(const side of [-1,1]){
   const s=c+side*R
   k.box(front,s,.886,.017,.225,8.229,.414,blue)
   for(const d of [.671,1.086])k.box(front,s,d,.086,.366,8.13,.046,metal)
   k.box(front,s,.874,0,.617,.305,.767,0xbbb9ad)
   for(let f=0;f<2;f++){
    const floor=f*pitch
    for(const d of [.77,1.071])plainBeam(q(side*.201,d,floor+.468),q(side*1.847,d,floor+3.192),.273,metal,.055)
    plainBeam(q(side*.201,.915,floor+.468),q(side*1.847,.915,floor+3.192),.161,blue,.286)
    k.box(front,c+side*.269,.96,floor+.399,.529,.34,.287,blue)
   }
  }
  for(const [lo,h]of [[.16,.618],[2.879,1.55],[6.503,1.571]]){
   const r=2.093
   k.box(front,c,.876,lo,r*2,h,.536,blue)
   k.box(front,c,1.147,lo+.061,4.008,h-.122,.066,0x3976b4)
   for(let i=-2;i<=2;i++)k.box(front,c+i*.987,1.195,lo,.05,h,.06,rim)
   for(let i=0;i<=(h>1?2:1);i++)k.box(front,c,1.201,lo+i*(h-.048)/(h>1?2:1),4.098,.052,.055,rim)
   for(const d of [-1,1]){
    k.box(front,c+d*R,1.218,lo,.192,h,.081,metal)
    for(let i=0;i<4;i++)k.box(front,c+d*R,1.286,lo+.076+(h-.158)*i/3,.043,.043,.069,0xb2c9de)
   }
  }
  solid.push(['강의동 철골',0,k.rect(front,c-2.141,c+2.141,1.33,.153),[]])
 }
 for(const n of [2,6])reinforcement(center(n))
 function fascia(j,x,l,o,d,y,h){
  k.box(j,x,o,y,l,h,d,buff)
  k.box(j,x,o,y+h,l+.12,.077,d+.16,0xf0e6c9)
  k.box(j,x,o,y-.071,l+.04,.081,d+.077,0xe5d2ae)
  k.box(j,x,o,y-.118,l-.18,.046,d-.054,0xc5bbaa)
  const n=Math.ceil(l/1.136)
  for(let i=1;i<n;i++)k.box(j,x+l*(i/n-.5),o+d/2+.006,y,.014,h,.015,0xb6a17c)
 }
 fascia(front,.195,41.276,.798,1.739,10.427,1.603)
 fascia(10,0,14.071,.736,1.956,10.509,1.637)
 fascia(11,0,27.743,.731,1.982,10.509,1.637)
 fascia(0,0,14.067,.736,1.956,10.509,1.637)
 fascia(2,.145,41.329,.728,1.81,10.427,1.603)
 fascia(1,.194,5.774,.631,1.945,10.526,1.599)
 // 문지방과 판석 참, 손잡이는 같은 높이 함수를 쓴다. 짧은 쪽 경사로를 지나 계단 위에서 방향을 돌릴 수 있다.
 const platform=.549,run=.363
 function stairs(u,v,out,width,n=3,y=platform){
  const h=(y-.092)/n
  const row=Array.from({length:n},(_,i)=>[rect(u,v,out+i*run,out+(i?i*run-run-.003:-width)),y-i*h])
  cutSteps(k,row,0xbab6ac,0x928a7c)
  for(let i=0;i<n;i++)k.box(front,(u+v)/2,out+i*run-.069,y-i*h+.001,v-u,.009,.061,0x828077)
 }
 function inclined(toWorld,len,width){
  const at=(s,d)=>toWorld(s,d)
  const ref=level(...at(0,0))+.096-k.y0
  const high=t=>lerp(ref,platform,clamp(t/len,0,1))
  const xyz=(s,d,h)=>{const [x,z]=at(s,d);return [x,k.y0+high(s)+h,z]}
  const W=width*.5,p=[at(0,-W),at(len,-W),at(len,W),at(0,W)]
  k.mass(p,-.162,[ref,platform,platform,ref],'white/blank',{...cover,roof:0xbab6ab})
  const [x,z]=at(0,0),[X,Z]=at(len,0),a=(X-x)/len,b=(Z-z)/len
  platforms.push((u,v)=>{
   const l=(u-x)*a+(v-z)*b
   if(l>=-.003&&l<=len+.003&&Math.abs((u-x)*b-(v-z)*a)<=W)return k.y0+high(l)
  })
  for(const sign of [-1,1]){
   const t=(W-.059)*sign
   const h=[at(0,t-.069),at(len,t-.069),at(len,t+.069),at(0,t+.069)]
   k.mass(h,-.025,[ref+.378,platform+.378,platform+.378,ref+.378],'white/blank',{...cover,roof:0xede7da})
   solid.push(['강의동 경사로 벽',0,h,[]])
   for(let i=0;i<=6;i++){
    const s=.09+(len-.18)*i/6
    beam(xyz(s,t,.371),xyz(s,t,.857),.046,0xa8a596)
   }
   for(const y of [.596,.851])beam(xyz(0,t,y),xyz(len,t,y),.047,0xb3ad9d)
  }
 }
 function tactile(s,v,w){
  for(let i=-w;i<=w;i++){
   const a=s+i*.3
   k.box(front,a,v,platform+.002,.297,.015,.299,0xe9ba4e)
   for(const d of [-.091,0,.091])k.box(front,a+d,v,platform+.016,.031,.014,.217,0xb89030)
  }
 }
 // 남서 주현관. 전실을 통과하기 직전에 보이는 유리문·양 옆 틀과 계단 전면의 꺾이는 경사로
 k.door(front,16.799,-1.503,{w:4.732,y:platform,h:2.766,pairs:2,trim:0x535553,path:0,approach:13.648,canopy:0})
 k.box(front,16.801,-.51,3.379,5.561,.157,2.167,0xdbdad2)
 fascia(front,16.789,6.544,1.167,2.786,3.301,1.081)
 for(const s of [13.855,19.668]){
  k.box(front,s,.219,.025,.427,3.373,.677,cream)
  k.box(front,s,.904,3.168,.43,.231,2.117,cream)
  solid.push(['강의동 전실 기둥',0,rect(s-.217,s+.217,.583,-.256),[]])
 }
 for(const s of [14.812,16.801,18.813])k.box(front,s,1.884,3.098,.179,.118,.178,0xfff9de,pole)
 stairs(13.73,19.682,2.647,4.324)
 inclined((s,d)=>e.at(6.824+s,1.825+d),6.915,1.515)
 tactile(16.793,-.492,4)
 k.box(front,13.614,.787,1.659,.52,.664,.07,0xf0f1e2)
 k.box(front,13.614,.835,1.66,.498,.365,.061,0x233858)
 k.sign(front,13.614,.871,2.167,'→',.18,'#1f3152',k.p,.273)
 k.sign(front,13.614,.872,1.846,'♿',.22,'#edece5',k.p,.306)
 // 동쪽 사잇길. 날개가 물러난 곳에 출입문과 게시판·의자가 있고 그 옆으로 경사로가 들어간다.
 k.door(6,0,.209,{main:false,w:3.522,y:platform,h:2.644,trim:0x5f6464,canopy:0,path:0})
 fascia(6,.109,5.239,1.121,2.68,3.387,1.166)
 fascia(5,7.794,3.825,.423,1.296,3.395,1.163)
 k.box(front,-23.711,-2.874,.061,.489,3.466,1.366,0xe6e2d9)
 solid.push(['강의동 동쪽 현관기둥',0,rect(-23.997,-23.472,-2.148,-3.511),[]])
 stairs(-25.483,-21.335,-1.617,1.994)
 cutSteps(k,[[rect(-21.341,-19.811,-1.617,-3.611),platform]],0xbab6ac,0x928a7c)
 inclined((s,d)=>e.at(-20.631+d,3.155-s),4.779,1.414)
 const sideSteps=Array.from({length:3},(_,i)=>[rect(-25.483-(i+1)*run,-25.476-i*run,-1.612,-3.514),platform-.153*(i+1)])
 cutSteps(k,sideSteps,0xb8b5ab,0x928c82)
 for(let i=0;i<3;i++)k.box(front,-25.779-i*run,-2.561,platform-.153*(i+1)+.004,.064,.009,1.901,0x77786f)
 tactile(-21.745,-2.329,3)
 for(const s of [-20.648,-22.381,-23.369])k.box(front,s,-1.672,3.202,.161,.098,.153,0xf3edcd,pole)
 k.box(7,0,.39,1.467,2.825,1.27,.127,0x214e44)
 k.frame(7,-1.427,1.427,1.462,1.297,.058,.044,.472,0x94886b)
 for(const u of [-.917,-.495,.715])k.box(7,u,.462,1.76,.317,.451,.015,u>0?0xc8d2b7:0xd9d6c5)
 for(const u of [-.447,0,.447]){
  k.box(5,7.994+u,.329,.979,.418,.101,.463,0xa29c81)
  k.box(5,7.994+u,.157,1.073,.412,.38,.091,0x9c977f)
 }
 for(const u of [7.622,8.334])k.box(5,u,.35,.549,.073,.439,.238,0x50524d)
 k.box(5,6.774,.355,.592,.867,1.761,.098,0xe0dccd)
 k.box(5,6.774,.41,1.891,.785,.342,.032,0x869e9f)
 for(const h of [1.249,1.407,1.561])k.box(5,6.738,.412,h,.629,.069,.047,0x9ca8ab)
 solid.push(['강의동 동측 의자',0,k.rect(5,7.356,8.664,.569,.067),[]])
 k.box(front,13.726,.616,1.731,.112,1.17,.341,0x74756d)
 k.box(front,-19.441,.389,1.464,.676,.622,.118,0xf5f2e2)
 k.box(front,-19.441,.457,1.465,.667,.34,.043,0x163060)
 k.sign(front,-19.441,.493,1.919,'→',.216,'#27354c',k.p,.321)
 k.sign(front,-19.441,.493,1.631,'♿',.228,'#fffbed',k.p,.299)
 // 2023년 승강기. 예전 동측 복도의 창은 2025년 현장에 짙은 탑으로 바뀌었다.
 const core=k.rect(5,.027,3.798,2.529,-.197)
 k.mass(core,.005,13.498,'basalt/blank',{roof:0x52545a,cope:null,autoRoof:false})
 for(const j of [0,1,3]){
  const w=E(k,j,core)
  k.box(j,0,.042,.022,2*w+.052,13.434,.137,0x363b42,plain,core)
  for(let y=.552;y<13.33;y+=1.077)k.box(j,0,.119,y,w*2,.021,.033,0x555a61,plain,core)
  for(let d=-w+.751;d<w;d+=.795)k.box(j,d,.12,.01,.015,13.434,.024,0x52555b,plain,core)
  k.box(j,0,.088,13.433,w*2+.23,.128,.36,0x36383a,plain,core)
  k.box(j,0,.064,.069,w*2+.09,.142,.229,0x252930,plain,core)
 }
 solid.push(['강의동 동쪽 승강기',0,core,[]])
 k.mass(k.rect(5,-7.266,7.287,.164,-4.443),H-.32,12.562,'cnLecture/blank',{roof:0xbfc0be,cope:0xd4d0c3,autoRoof:false})
 for(const j of [3,4,5,7,9]){
  const w=E(k,j)
  k.box(j,0,.142,-.077,2*w+.16,j===9?12.076:12.448,.306,0xe4e0d3)
  for(let y=.727;y<11.81;y+=.773)k.box(j,0,.298,y,w*2,.013,.016,0xc7c1af)
  for(let x=-w+1.231;x<w;x+=1.219)k.box(j,x,.299,.034,.015,12.036,.019,0xd0cbba)
 }
 elevation(6,lights([[0,1.86]],[1,2]),-2.207,2.133,12.411,3.351)
 downpipe(k,5,6.693,3.186,.394,0xb4b1a2)
 // 북면은 서측 계단실, 작은 창 두 구간, 교실 6열 순이다. 2023년 도면과 2024년 알루미늄 창 규격을 함께 적용한다.
 elevation(0,[],-5.523,5.614)
 elevation(1,[])
 const rear=Array.from({length:6},(_,i)=>[-3.3+4.2*i,3.8])
 const small=[[-12.729,1.86],[-6.493,1.86]]
 const landings=[windowAt(-16.8,5.4,0,1.96,1.065),windowAt(-16.8,5.4,1,1.96,1.064),windowAt(-16.8,5.4,2,1.4,.326)]
 elevation(2,[...lights(rear),...lights(small),...landings])
 for(const x of [-13.821,-5.395,3.027,11.372,19.652]){
  k.box(2,x,.416,.04,.377,10.328,.54,0xeeeadd)
  k.box(2,x,1.049,10.238,.429,.313,1.253,cream)
 }
 for(const a of [-13.834,-5.386,11.406,19.443])downpipe(k,2,a,10.509,.808,0xa5a396)
 for(const s of [-15.272,-8.142,6.487]){
  k.box(2,s,.437,.069,1.437,.683,.258,0xb9b9b3)
  k.louvers(2,s-.581,s+.581,.126,.485,.091,.553,0x757976)
 }
 // H140K와 항공에서 2024년 6월에 있던 녹색 자전거 덮개 대신 측문과 노출된 창대가 확인된다.
 const xw=[-10.35,-6.75,-3.15,3.15,6.75,10.35]
 const western=xw.map(x=>[x,3.2])
 elevation(11,[...lights(western,[1,2]),...lights(western.slice(1,-1),[0]),...lights([[0,2.28]],[1,2])],-12.257,12.25)
 k.door(11,0,.205,{main:false,w:2.103,y:.466,h:2.456,trim:0x9b9b90,path:0,canopy:0})
 fascia(11,0,3.557,.819,1.751,2.994,.913)
 cutSteps(k,Array.from({length:3},(_,i)=>[k.rect(11,-1.805,1.805,1.257+.303*i,i?1.251+.303*(i-1):.157),.466-.131*i]),0xb1aea3,0x898579)
 for(const u of [-8.559,1.374,8.561])downpipe(k,11,u,10.534,.762,0xafa993)
 k.box(11,-1.532,.358,1.297,.274,.38,.019,0x235281)
 k.box(11,.054,1.337,2.784,.773,.124,.217,0xfff9e7)
 // 항공의 긴 용마루와 날개 골, 금속 접합선을 같은 두 경사로 맞춘다. 골 안쪽은 중복 판을 두지 않는다.
 const red=0x924d42,fold=0x793e37,low=12.169,high=13.417
 const west=32.115,east=-19.882,bend=18.283,crown=25.199
 const north=-19.222,south=1.643,ridge=(north+south)/2,end=-22.638,start=4.971
 const roof=(points,tint=red)=>k.mass(points.map(([s,v])=>e.at(s,v)),H-.08,points.map(([s,v,y])=>y),'cnLecture/blank',{roof:tint,autoRoof:false,cope:null})
 roof([[west,start,low],[west,end,low],[crown,end,high],[crown,start,high]])
 roof([[bend,end,low],[bend,north,low],[crown,ridge,high],[crown,end,high]],0x9d5144)
 roof([[bend,south,low],[bend,start,low],[crown,start,high],[crown,ridge,high]],0x9d5144)
 for(const v of [south,north]){
  roof([[east,v,low],[bend,v,low],[crown,ridge,high],[east,ridge,high]],v===south?0x9e5448:0x944c40)
  plainBeam(top(east,v,low),top(east,ridge,high),.116,fold)
  plainBeam(top(bend,v,low+.032),top(crown,ridge,high+.043),.167,0xbfc0b9,.268)
  for(let s=east+.113;s<crown;s+=.522){
   const t=Math.max(0,(s-bend)/(crown-bend))
   if(v===north&&s>-4.83&&s<7.056)continue
   plainBeam(top(s,lerp(v,ridge,t),lerp(low,high,t)+.012),top(s,ridge,high+.012),.031,fold,.039)
  }
 }
 for(let v=end+.09;v<start;v+=.522){
  plainBeam(top(west,v,low+.012),top(crown,v,high+.012),.031,fold,.039)
  const t=Math.max(0,1-Math.abs(v-ridge)/(south-ridge))
  plainBeam(top(lerp(bend,crown,t),v,lerp(low,high,t)+.012),top(crown,v,high+.012),.031,fold,.039)
 }
 for(const v of [end,start])for(const b of [west,bend])plainBeam(top(b,v,low+.016),top(crown,v,high+.016),.12,fold)
 plainBeam(top(crown,end,high+.025),top(crown,start,high+.025),.129,fold,.223)
 plainBeam(top(east,ridge,high+.025),top(crown,ridge,high+.025),.138,fold,.234)
 const tower=rect(-4.83,7.056,-10.65,-18.895)
 k.mass(tower,H-.107,14.82,'cnLecture/blank',{roof:0xb1b2ae,autoRoof:false,cope:null})
 for(const x of [-3.864,-.053,3.768]){
  k.box(2,x,.049,12.882,3.075,1.13,.096,0x384449,plain,tower)
  for(let i=-1;i<=1;i++)k.box(2,x+i*.758,.103,12.872,.057,1.178,.061,0x9c9e9c,plain,tower)
  k.box(2,x,.142,13.322,3.084,.053,.091,0x929394,plain,tower)
 }
 for(const j of [0,1,2,3])k.box(j,0,.092,14.679,E(k,j,tower)*2+.456,.231,.322,0x727576,plain,tower)
 // 강의23 도면의 한 조 두 외함과 항공의 세 줄을 구별한다. 나머지 장비의 분할·높이는 추정이다.
 for(const [u,v,n,h]of [[-3.322,-11.512,6,1.648],[2.018,-14.421,2,1.543],[.718,-17.78,4,1.489]]){
  const m=u+.863*(n-1)
  for(const side of [-.346,.346])k.box(front,m,v+side,14.82,1.726*n+.102,.147,.129,0x797b76)
  for(let i=0;i<n;i++){
   const s=u+1.726*i
   k.box(front,s,v,14.952,1.604,h,.91,0xd1d1c6)
   k.box(front,s,v+.458,15.273,1.464,h-.449,.032,0x757b73)
   for(let j=0;j<8;j++)k.box(front,s,v+.478,15.345+j*(h-.516)/8,1.511,.031,.038,0xa2a59b)
   for(const a of [-.377,.377]){
    k.box(front,s+a,v,14.942+h,.692,.045,.692,0x555b57,pole)
    k.box(front,s+a,v,14.983+h,.193,.033,.193,0x969890,pole)
   }
  }
 }
 for(const [p,q]of [[[-3.733,-12.324],[6.027,-12.324]],[[6.027,-12.324],[6.027,-16.905]],[[.581,-16.905],[6.027,-16.905]],[[1.746,-15.263],[6.027,-15.263]]]){
  plainBeam(top(...p,14.991),top(...q,14.991),.133,0x80867d,.285)
  plainBeam(top(...p,15.079),top(...q,15.079),.092,0xcecec0,.254)
 }
 land.extra.push(()=>{
  paving(rect(-25.305,-19.722,3.393,-3.532),0xb5b1a8,.118)
  paving(k.rect(11,-11.927,5.824,3.714,-.121),0xaaa69e,.113)
  const edge=k.edge(11)
  for(let i=0;i<19;i++){
   const u=-11.334+i*.938,[x,z]=edge.at(u,3.546),y=level(x,z)-k.y0+.123
   k.box(11,u,3.546,y,.924,.027,.257,0x5e6261)
   for(let j=-3;j<=3;j++)k.box(11,u+j*.128,3.55,y+.025,.052,.012,.247,0x91928d)
  }
 })
 hedgeLine(k,2,-19.04,18.578,1.157,.769)
 hedgeLine(k,11,6.512,11.477,1.219,.802)
}
// 집현관. 유리 코너와 세로로 가늘게 갈라진 회색 계단실, 낮은 북쪽 강당.

// 집현관 대계단은 아래가 더 넓고 끝으로 갈수록 보행 방향이 틀어진다.
// 포장 높이와 충돌용 단은 같은 곡선을 쓴다. 계단 폭과 단수는 K1·K3, 답사 14·15에서 비례 추정했다.
function grandStair(k){
 const low=[[42.612, -5.44], [44.414, 2.531], [50.007, 11.086]],high=[[56.463, -9.925], [59.873, -2.494], [63.811, 5.864]],bottom=3.961,top=8.272
 const point=(q,u)=>q[0].map((a,i)=>a*(1-u)**2+u*(1-u)*(4*q[1][i]-a-q[2][i])+u*u*q[2][i])
 const at=(t,u)=>point(low,u).map((a,i)=>lerp(a,point(high,u)[i],t))
 const n=28,progress=i=>(i+(i>=10?2.91:0)+(i>=19?3.618:0))/(n+2.91+3.618)
 const positions=Array.from({length:33},(_,i)=>i/32)
 const row=t=>positions.map(u=>at(t,u))
 const h=i=>lerp(bottom,top,i/n),vec=([x,z],y)=>[x,y,z],treads=[]
 for(let i=0;i<n;i++){
  const a=progress(i),b=progress(i+1),y=h(i+1)
  treads.push([[...row(a),...row(b).reverse()],y-k.y0])
  for(let j=0;j<16;j++){
   const u=(j+.5*(i%2))/16
   const left=vec(at(a,u),y+.002),right=vec(at(b,u),y+.002)
   plainBeam(left,right,.006,0x958e81,.016)
  }
  for(const u of [0,1]){
   const y1=(i===9||i===18)?y-.02:h(i)
   const p=vec(at(a,u),y1+.124),q=vec(at(b,u),y+.124)
   plainBeam(p,q,.412,0xa79e90,.356)
   plainBeam(vec(at(a,u),p[1]+.221),vec(at(b,u),q[1]+.221),.061,0xdad5cc,.387)
   if(i===9||i===18)k.part(p[0],p[2],h(i)-k.y0-.112,.43,.593,.43,0xbdb6aa,0,plain)
  }
  if(i!==9&&i!==18)continue
  for(const j of [1,2,3]){
   const part=row(lerp(a,b,j/4))
   for(let m=0;m<32;m++)plainBeam(vec(part[m],y+.004),vec(part[m+1],y+.004),.009,0x918f89,.02)
  }
 }
 cutSteps(k,treads,0xc6c0b5,0x938e86)
 const area=row(0).concat(row(1).reverse()),cover=(x,z)=>inside(area,x,z)
 const foot=[...row(-.137),...row(0).reverse()]
 platforms.push((x,z)=>x>39&&x<51&&z>-7&&z<13&&inside(foot,x,z)?bottom:undefined)
 land.paved.push(cover)
 land.extra.push(()=>{
  clearBeds(cover)
  // 5 K3·N3·H139K, Y036~041K와 항공 4·5. 강의동 모서리부터 돌계단을 돌아 큰길까지 이어진 도막 포장.
  const plaza=[[33.207,-13.805],[44.531,-11.96],[44.27,-8.553],[43.167,-6.314],...row(.001),[50.842,12.144],[51.369,16.52],[52.708,20.151],[37.817,23.83],[28.71,26.329],[18.934,22.916],[12.876,21.116],[20.72,19.874],[25.076,16.705],[26.94,13.715],[31.638,-.321],[34.644,-9.421]]
  const wash=surface(768),L=768
  wash.fillStyle='#587d94';wash.fillRect(0,0,L,L)
  // 마모로 밝아진 가장자리와 차량·보행 방향을 따른 명도 차이. 보수 전 그림은 현재 유무가 불명확하다.
  let v=1817
  const noise=()=>((v=Math.imul(16807,v)>>>0)/4294967296)
  for(let i=0;i<1750;i++){
   const a=noise()*L,b=noise()*L,r=2+noise()*36
   const q=wash.createRadialGradient(a,b,0,a,b,r)
   q.addColorStop(0,i%3?'#c4b79e21':'#2a5d771f');q.addColorStop(1,'#97a3a200')
   wash.fillStyle=q;wash.fillRect(a-r,b-r,2*r,2*r)
  }
  for(let i=0;i<37200;i++){
   wash.fillStyle=i%3?'#f1e7d62e':'#3242473b'
   wash.fillRect(noise()*L,noise()*L,.58+noise()*2.11,.44+noise()*1.112)
  }
  const puv=(x,z)=>[(x-22.321)/30.744,(24.09-z)/39.873]
  const draw=(line,w,c)=>{
   wash.strokeStyle=c;wash.lineWidth=w;wash.beginPath()
   for(const [x,z] of line){const [u,v]=puv(x,z);wash.lineTo(u*L,(1-v)*L)}
   wash.stroke()
  }
  draw([[36.735,-11.761],[32.774,.643],[29.397,10.642],[27.246,17.005],[25.953,19.283]],2.38,'#cbcaca')
  draw([[40.691,-11.428],[36.105,2.923],[30.624,18.71]],14,'#8e929053')
  draw([[42.994,-10.508],[38.681,3.172],[33.01,18.615]],17,'#8590915f')
  draw([[33.73,-9.26],[31.481,-2.098],[26.189,13.581],[23.477,18.805]],21,'#c4b6a3a5')
  draw(row(0),6.1,'#aaa89f')
  // 광장 북쪽 도막은 차도 위에서 시작한다. 지나갈 때 잔디가 보이는 틈을 막고 돌계단 하단에서만 높아진다.
  const [a,b]=D.roads[12][1].slice(-2),len=Math.hypot(b[0]-a[0],b[1]-a[1])
  const height=(x,z)=>{
   const s=((x-b[0])*(b[0]-a[0])+(z-b[1])*(b[1]-a[1]))/len
   return level(x,z)+.085+.104*clamp(s/4.037,0,1)
  }
  cnuePanels.push({p:plaza,base:.189,height,map:texture(wash),uv:puv})
  reservePaving(plaza)
  // 준공 사진 속 가설 담에서 강의동 남쪽 화단으로 이어지는 길과 동편 회차부
  const court=[[-17.428,-28.58],[-9.352,-26.353],[21.624,-18.16],[29.581,-17.662],[34.241,-16.764],[35.971,-20.476],[37.41,-26.422],[40.485,-32.75],[44.061,-34.558],[45.702,-24.276],[41.296,-10.587],[36.238,-8.535],[31.641,-.172],[26.388,-1.585],[-22.648,-17.955]]
  asphaltPatch(court)
  const f=gateFrame(28.514,-13.187,-.326)
  for(const v of [-1.243,1.241])seams([[f.at(-2.714,v),f.at(2.701,v)]],.116,.098,0xeae6dc)
  seams([-2.714,2.701].map(s=>[f.at(s,-1.243),f.at(s,1.241)]),.116,.098,0xeae6dc)
  // 도로 건너 가로등을 바라보는 은행나무. 원형 보호틀은 기울어진 포장 위에 놓인다.
  const [gx,gz]=D.precision.fixtures.find(a=>a.id==='집현광장0').at,root=level(gx,gz)+.2
  const ring=(r,n)=>[gx+r*Math.cos(n*Math.PI/18),gz+r*Math.sin(n*Math.PI/18)]
  for(const [s,col] of [[1.357,0x858179],[1.217,0x676652],[.422,0x5d4e3d]]){
   const line=Array.from({length:37},(_,i)=>ring(s,i))
   seams(line.slice(1).map((p,i)=>[line[i],p]),.054,.219,col)
  }
  paving(Array.from({length:36},(_,i)=>ring(1.346,i)),0x756c56,.206)
  seams(Array.from({length:60},(_,i)=>[ring(.475,i*.6),ring(1.196,i*.6)]),.032,.221,0x9b9177)
  part(gx,root-.17,gz,.576,.322,.576,0x66503a,0,pole)
  // CF04K. 붉은 표지는 보호틀 안의 줄기 오른편에 서 있다. 문구는 판독되지 않는다.
  const mark=gateFrame(gx+.628,gz-.681,.817)
  mark.put(0,0,.047,.036,.961,.036,0x613f37,pole)
  mark.put(0,0,.917,.344,.226,.046,0x7f3b38,plain)
  mark.put(0,.028,.948,.295,.159,.013,0x9b4d44,plain)
  mark.put(0,0,1.143,.377,.019,.063,0x654e40,plain)
  standFoot(mark,0,0,.062,.062,1.169)
  // 주차25 3쪽의 집현관 서편 아스콘은 윗참에서 52번까지 이어진다.
  const end=row(1)
  const yard=[[56.463,-9.925],[60.203,-15.732],[64.692,-21.831],[72.413,-17.564],[75.122,-12.994],[76.367,-5.121],[84.327,.157],[85.401,1.393],[84.045,8.737],[74.271,9.184],[69.717,6.619],[65.317,5.654],...end.slice(1).reverse()]
  asphaltPatch(yard)
  // 12번 옹벽과 강의동 앞 사이의 짧은 적갈 도막·보행자 표시
  const f2=gateFrame(44.481,-21.763,1.232)
  const pp=[f2.at(-1.363,-1.023),f2.at(2.115,-1.023),f2.at(2.115,1.026),f2.at(-1.363,1.026)]
  const pmark=surface(384,256)
  pmark.fillStyle='#934f45';pmark.fillRect(0,0,384,256)
  pmark.fillStyle='#79a38d';pmark.fillRect(63,15,239,222)
  pmark.fillStyle=pmark.strokeStyle='#eceae1'
  pmark.beginPath();pmark.arc(137,61,16,0,Math.PI*2);pmark.fill()
  pmark.lineWidth=12;pmark.beginPath()
  for(const path of [[[88,125],[136,92],[178,119],[215,113]],[[139,81],[157,132],[195,177],[253,194]],[[162,139],[113,188],[65,195]]]){
   pmark.moveTo(...path[0]);for(const a of path.slice(1))pmark.lineTo(...a)
  }
  pmark.stroke()
  const pc=Math.cos(f2.r),ps=Math.sin(f2.r)
  cnueCrossings.push({p:pp,car:true,base:.096,map:texture(pmark),uv:(x,z)=>{
   const a=x-44.481,b=z+21.763
   return [(a*pc-b*ps+1.363)/3.478,(1.026-a*ps-b*pc)/2.049]
  }})
  const rim=(t,z)=>[...row(t),...row(z).reverse()]
  paving(rim(1,1.056),0xb2ab9d,.119)
  const joints=[]
  for(let i=1;i<27;i++)joints.push([at(1,i/27),at(1.056,i/27)])
  for(const s of [1.014,1.042])for(let i=0;i<32;i++)joints.push([at(s,i/32),at(s,(i+1)/32)])
  seams(joints,.018,.126,0x898477)
  // 두 개의 돌기둥은 차만 막는다. 가운데와 좌우의 빗겨 걷는 공간을 따로 비운다.
  for(const s of [.009,.337,.655,.994]){
   const [x,z]=at(1.063,s),[X,Z]=at(1.063,s+.003),a=Math.atan2(z-Z,X-x)
   const g=gateFrame(x,z,a),w=s<.02||s>.98?.735:.571
   part(x,g.y0-.093,z,w,.663,w,0xa39d93,a,plain)
   part(x,g.y0+.57,z,w-.021,.023,w-.021,0xbeb8ad,a,plain)
   standFoot(g,0,0,w,w,.594)
  }
  // Y038·040·044~046K. 소나무와 화단 사이에 갈색 구형등 한 기, 어깨 높이 안내판과 노출석
  const lamp=gateFrame(57.67,-11.657,-.4)
  for(const [d,v,h,c]of [[.351,0,.214,0x634434],[.21,.203,.122,0x744f37],[.135,.308,2.655,0x77503e],[.224,2.847,.128,0x634432],[.318,2.982,.083,0x805438],[.093,3.481,.339,0x5e4236]])lamp.put(0,0,v,d,h,d,c,pole)
  lamp.put(0,0,3.003,.409,.538,.409,0xe3dab5,ball)
  standFoot(lamp,0,0,.246,.246,3.646)
  const bank=[[58.33,-11.03],[59.099,-13.831],[61.261,-18.297],[63.491,-23.165],[66.173,-30.41]]
  // 5 항공·주차25 3쪽. 52번이 통과하는 폭에서는 남쪽 경계석과 노출석·관목을 같이 끊는다.
  const south=[[63.981,6.131],[66.583,6.417],[68.5585,8.0415]]
  const southEnd=[[72.469,11.512],[75.379,12.566],[78.461,13.372]]
  const rock=new T.DodecahedronGeometry(.56,0)
  for(const path of [bank,south,southEnd])for(let j=1;j<path.length;j++){
   const [x,z]=path[j-1],[X,Z]=path[j],d=Math.hypot(x-X,z-Z),r=Math.atan2(z-Z,X-x)
   const n=Math.ceil(d/.935),g=gateFrame(x,z,r)
   const proj=(t,u,y)=>{const [a,b]=g.at(t,u);return [a,level(a,b)+y,b]}
   for(let i=0;i<n;i++){
    const u=d*(i+.5)/n,v=path===bank?-.694:.732
    plainBeam(proj(i*d/n,0,.111),proj((i+1)*d/n,0,.111),.244,0xaca79e,.145)
    if(i%3===0)bushes.push([...g.at(u,v),.727,1.12,0x547039])
    else if(path===bank||i%2===1)part(...proj(u,v,-.221),.813+.188*Math.sin(u),.629,.736,i===2?0x9c937e:0x807b70,i*2.4,rock)
   }
  }
  const sign=gateFrame(63.473,6.695,-2.96)
  for(const u of [-.739,.739])sign.put(u,0,0,.151,2.019,.166,0x2e5165)
  sign.put(0,0,.642,1.538,1.276,.116,0x356380)
  sign.put(0,.064,.712,1.206,1.063,.052,0xc9c5b5)
  for(let i=0;i<5;i++)sign.put(.047,.099,.908+.142*i,1.042,.023,.011,0x848786)
  standFoot(sign,0,0,1.586,.242,1.953)
 })
}
designs[5]=k=>{
 k=painted(k)
 // 집현24 5~8쪽. 도면의 17등분 축과 주차면·계단 디딤판 간격으로 환산했다.
 // 뒤 강당의 사선 모서리와 두 턱, 남서의 유리 전실 및 외부 계단의 벽은 본체의 외곽과 구별한다.
 const H=13.119,white=0xeeeae1,edge=0xb5b6b0,doorY=.901
 const rear=k.pick(2,13,14,15,16,17,18,19,0,1),main=k.pick(2,3,4,5,6,7,8,9,10,11,12)
 const at=k.edge(4).at,p=(...rows)=>rows.map(q=>at(...q))
 const cap={autoRoof:false,cope:null,roof:0x3e8175,soffit:0xb8b7af}
 k.mass(rear,0,7.895,'white/blank',{...cap,roof:0x858f83,cope:0xd5d5ce,parapet:.246})
 k.mass(main,0,H,{all:'white/blank',1:'slate/blank',4:'smoke/blank',5:'smoke/blank',7:'slate/blank'},{...cap,cope:0xe4e1d9,parapet:.367})
 // 밝은 남면, 그늘진 북면과 낮은 벽은 같은 가는 가로 결을 쓴다.
 function liner(tone){
  const g=surface(512,512)
  g.fillStyle='#ded6c6'
  g.fillRect(0,0,512,512)
  for(let i=0;i<24;i++){
   g.fillStyle=i%3?'#fbfaf9':'#f8f6f4'
   g.fillRect(0,512*i/24,512,512/24-2.1)
   g.fillStyle='#e0d6cf'
   for(let j=0;j<6;j++)g.fillRect(512*(j+(i%2)*.5)/6,i*512/24,1.511,512/24)
  }
  const map=texture(g)
  map.repeat.set(.742,.716)
  return new T.MeshStandardMaterial({map,color:tone,bumpMap:map,bumpScale:.011,roughness:.918})
 }
 const warm=liner(0x87786b),smoke=liner(0x635c56),base=liner(0x776b60)
 // 북면은 화장실 창과 세로 벽까지 합쳐 12구간이다. H106K에서 이 중 11열이 흰 띠 안에 보인다.
 // 남면은 연구실 12칸을 가로지르는 턱 아래로 반지하 창과 작은 환기구가 남는다.
 function classes(j,s0,s1,north){
  const count=north?11:12,step=(s1-s0)/count,s=i=>s0+i*step,open=[]
  const smalls=north?[0,3,7]:[3,8]
  for(const [f,y]of [1.701,5.515,9.411].entries()){
   for(let i=0;i<count;i++){
    const small=north&&i===0,lo=y+(small?.101:0),v=s(i+.5)
    const half=small?.796:smalls.includes(i)?1.011:i===count-1&&!north?1.143:1.226
    const a=v-half,b=v+half,top=lo+(small?1.525:f?1.816:1.671)
    open.push([a,b,lo,top])
    const parts=small?[.488]:(north?i===3||!f&&[4,5,6,9].includes(i):i===3||i===8||!f&&i===9)?[.213,.5,.787]:[.241,.759]
    const m=(a+b)/2
    k.box(j,m,.211,lo+.018,b-a-.045,top-lo-.072,.048,north?0x6a787c:0x818989,glassBox)
    for(const t of [0,...parts,1])k.box(j,lerp(a,b,t),.252,lo,.058,top-lo,.094,0xd0d1c8)
    for(const h of [lo+.011,top-.065])k.box(j,m,.254,h,b-a+.033,.062,.108,0xd2d0c6)
    k.box(j,m,.38,lo-.077,b-a+.129,.064,.241,0x9c988e)
    k.box(j,m,.349,top,b-a+.092,.041,.281,0x514c48)
    // 작은 여닫이의 손잡이와 모서리 감싸는 틀
    k.box(j,b-.241*(b-a)-.069,.312,lo+.65,.027,.128,.041,0xb6b7b0)
    if(small)k.box(j,m,.493,top+.274,.226,.089,.128,0xd5d2c8)
   }
  }
  const fill=north?smoke:warm
  bays(k,j,s0,s1,-.112,3.931,open.slice(0,count),north?smoke:base,{o:.436,depth:.38,div:1})
  bays(k,j,s0,s1,3.923,H,open.slice(count),fill,{o:.436,depth:.38,div:1})
  const line=(a,b,y,t)=>k.box(j,(a+b)/2,.548,y,b-a,t-y,.254,white)
  line(s0-.172,s1+.167,3.827,5.031)
  line(s0-.171,s1+.173,11.698,H+.063)
  for(const i of north?[0,3,4,7,8,11]:[0,3,4,8,9,12]){
   const w=i===0||i===count?.59:.625
   line(s(i)-(i===0?.166:w),s(i)+(i===count?.168:w),5.031,11.698)
  }
  for(const i of north?[2,5,9]:[3,6,9]){
   const u=s(i)
   if(north)downpipe(k,j,u,11.884,.694,0xb3b4ac)
   else k.box(j,u,.688,5.078,.091,6.31,.074,0xb3ada1)
   k.box(j,u,.724,11.521,.363,.258,.169,0xe2dfd7)
  }
  k.box(j,(s0+s1)/2,.317,-.128,s1-s0,.392,.432,0x504e4b)
  if(!north)for(const i of [1.51,3.53,5.56,8.51,10.5,11.501]){
   const u=s(i)
   k.box(j,u,.49,.166,1.247,.556,.152,0x393837)
   k.frame(j,u-.645,u+.645,.149,.591,.055,.142,.574,0x8c8982)
   if(i<10)for(let q=-2;q<=2;q++)k.box(j,u+.205*q,.578,.187,.028,.483,.046,0x808584)
   else k.louvers(j,u-.587,u+.587,.194,.471,.073,.442,0x94918a)
  }
 }
 const n=E(k,2),s=E(k,4)
 classes(2,-n+4.002,n+.034,true)
 classes(4,-s-.041,s+.035,false)
 for(const [j,a,b]of [[5,-1.612,1.697],[8,-1.699,1.601]]){
  k.box(j,(a+b)/2,.217,.013,b-a,H-.018,.592,white)
  k.box(j,(a+b)/2,.281,.01,b-a,1.144,.566,0xe3dfd4)
 }
 // H105~107의 외함은 9개로 나뉘지만 도면에 있는 장비 5조와 개별 개수를 같게 보지 않는다.
 const turning=E(k,1)
 k.box(1,0,.209,3.375,turning*2+.114,4.443,.584,0xeae9e6)
 k.box(1,0,.234,.01,20.682,3.37,.632,0x30353a)
 for(let i=0;i<10;i++){
  k.box(1,-9.194+i*2.053,.533,.05,.294,3.347,.295,0x77716b)
  k.box(1,-9.194+i*2.053,.618,3.251,.379,.238,.524,0xe9e7de)
 }
 function condenser(j,u,d,w,h){
  k.box(j,u,d,.075,w,.159,1.134,0x92938b)
  k.box(j,u,d,.201,w,h-.181,.847,0xdbdbd2)
  k.box(j,u,d+.438,h*.424,w-.134,h*.538,.048,0x454d4e)
  for(let y=.464*h;y<h*.941;y+=.079)k.box(j,u,d+.485,y,w-.152,.023,.056,0x848984)
  k.box(j,u,d+.436,.39,w-.072,.026,.028,0x86877f)
  k.box(j,u,d+.438,h*.379,.318,.067,.042,0x525957)
  for(const t of [-.411,.411])k.box(j,u+t,d,h+.02,.671,.029,.671,0x646866,pole)
 }
 for(let i=0;i<9;i++)condenser(1,-8.532+i*2.047,1.89,1.845,2.734)
 for(let i=0;i<=9;i++)k.box(1,-9.546+i*2.047,2.946,.06,.075,1.891,.083,0x27704c)
 for(let x=-9.546;x<8.91;x+=.157)k.box(1,x,2.946,.11,.013,1.688,.031,0x368155)
 for(let y=.119;y<1.876;y+=.173)k.box(1,-.319,2.943,y,18.532,.022,.025,0x247247)
 k.box(1,-.313,1.923,.024,18.646,.14,2.47,0x858a84)
 for(const u of [-9.546,8.877]){
  for(let o=.719;o<2.913;o+=.15)k.box(1,u,o,.09,.027,1.754,.017,0x368155)
  for(let y=.12;y<1.873;y+=.173)k.box(1,u,1.786,y,.038,.026,2.307,0x27704c)
 }
 solid.push(['집현관 후면 실외기실',0,k.rect(1,-9.63,8.967,2.992,.113),[]])
 // 집현24 8쪽의 창고와 펌프실. 꺾이는 모서리까지 같은 옥탑으로 동쪽 너비 2.5경간을 더 얹는다.
 const ridge=p([43.938,-17.276],[19.957,-17.276],[19.957,-11.282],[42.43,-11.282],[43.938,-12.778])
 k.mass(ridge,H-.152,14.552,'slate/blank',{...cap,roof:0x4f8874,cope:0x5c5d54,parapet:.157})
 for(const j of [0,1,2,3,4]){
  const w=E(k,j,ridge)
  k.box(j,0,.066,H-.056,2*w+.091,1.431,.174,0x5f584e,plain,ridge)
 }
 for(const x of [20.914,23.668]){
  k.box(4,x,-17.714,13.052,1.321,1.586,1.025,0x5c524b)
  k.box(4,x,-17.714,14.633,1.381,.065,1.096,0x463c38)
 }
 for(const x of [25.189,28.666,31.302,34.136]){
  k.box(4,x,-11.157,13.475,1.277,.759,.133,0x344344)
  k.frame(4,x-.664,x+.664,13.448,.82,.059,.064,-11.059,0x6d716e)
  k.box(4,x,-11.037,13.469,.043,.744,.073,0x898885)
 }
 k.box(2,-21.971,.226,.001,4.131,H,.694,0x50483f)
 k.box(2,-32.021,-.044,7.746,16.141,5.58,.611,0x60584e)
 for(const u of [-23.681,-21.033]){
  k.box(2,u,.951,-.137,1.338,14.817,2.294,0x514940)
  k.box(2,u,2.021,14.623,1.449,.147,.23,0x635d58)
 }
 for(let f=0;f<3;f++){
  const y=.884+f*4.152
  k.box(2,-22.356,.681,y,1.366,1.927,.193,0x273439)
  k.frame(2,-23.016,-21.701,y,1.966,.051,.106,.795,0xa1a6a3)
  k.box(2,-22.356,.81,y,.067,1.925,.076,0x888e8d)
 }
 solid.push(['집현관 북편 벽',0,k.rect(2,-24.02,-20.017,2.088,-.043),[]])
 for(const u of [-18.863,-16.823])condenser(2,u,1.346,1.909,1.373)
 for(const u of [-15.054,-13.78]){
  k.box(2,u,1.214,.04,1.176,.814,.634,0xc9c7be)
  k.box(2,u,1.554,.094,.692,.692,.082,0x515451,ball)
  for(let j=0;j<7;j++)k.box(2,u,1.608,.154+j*.094,.611,.021,.076,0x9aa09e)
 }
 solid.push(['집현관 소형 실외기',0,k.rect(2,-19.816,-13.141,1.95,.291),[]])
 // 강당의 서쪽 하부에는 좁은 세로 창이 다섯 개 있다. 위쪽 장식 없는 흰 벽과 북단 돌출부를 분리한다.
 const w=E(k,13)
 const vents=windowRow(-w+.429,w-.324,5,.446,3.115,.278)
 bays(k,13,-w,w,-.109,3.838,vents,base,{div:1,o:.388,depth:.314})
 for(const [u,v]of vents){
  k.box(13,(u+v)/2,.171,.445,v-u,3.102,.075,0x272a2d)
  k.box(13,(u+v)/2,.251,1.141,v-u,.062,.136,0x6c706d)
 }
 k.box(13,0,.167,3.701,w*2+.185,4.169,.546,0xeeeeeb)
 const hallSkin=liner(0xf1f0eb)
 for(const j of [0,14,15,16,17,18,19]){
  const h=E(k,j)
  bays(k,j,-h-.117,h+.121,-.116,8.202,[],hallSkin,{o:.217,depth:.246,div:1})
  k.box(j,0,.144,8.206,h*2+.167,.13,.367,0xadaca6)
 }
 k.box(17,-7.576,.262,.397,1.092,3.553,.18,0x272e30)
 k.box(17,-7.576,.391,.415,.046,3.466,.094,0x8c908a)
 k.box(17,-7.462,.394,1.55,.97,.042,.102,0x858780)
 k.box(17,-6.319,-2.748,7.633,4.147,.631,6.119,0x92978d)
 k.box(17,-1.326,-3.424,7.633,1.067,.324,.96,0x838d7e)
 k.box(17,-1.326,-3.424,7.957,.767,.051,.66,0xa9aba2)
 // W14K. 적갈색 계단실의 꺾임, 좁고 깊은 창, 위아래로 번갈아 보이는 난간과 창틀
 for(const j of [9,10,11,12]){
  const u=E(k,j)
  const holes=j===9?[[.298,1.843,1.251,12.974]]:[]
  bays(k,j,-u-.164,u+.151,-.146,14.527,holes,base,{div:1,o:.381,depth:.367})
 }
 const tall=[[1.27,2.28,1],[2.28,4.812,0],[4.812,5.583,1],[5.583,7.421,0],[7.421,8.811,1],[8.811,10.341,0],[10.341,10.79,1],[10.79,12.929,0]]
 glazing(k,9,.349,1.791,tall,{o:.202,pitch:1.483,frame:0x414241,shade:.76,wide:.069,floors:[1.27,5.583,8.811]})
 k.frame(9,.282,1.852,1.201,11.832,.067,.103,.256,0x343736)
 k.frame(9,.416,1.73,10.361,.421,.043,.079,.283,0x868a88)
 // H111K의 남쪽 유리 7열과 대각 입구. 투명부 한 층마다 위아래의 불투명 띠와 열리는 가로 창이 다르다.
 const joint=0x54595a
 for(const face of [6,7]){
  const u=E(k,face),a=-u-.092,b=u+.104,cols=face===6?7:6
  const rows=[[.821,2.061,0],[2.061,2.621,0],[2.621,3.828,0],[3.828,4.968,1],[4.968,6.171,0],[6.171,6.726,0],[6.726,7.935,0],[7.935,8.936,1],[8.936,10.17,0],[10.17,10.718,0],[10.718,11.649,1]]
  glazing(k,face,a,b,rows,{o:.221,pitch:(b-a)/cols,frame:joint,floors:[.819,4.968,8.936],deep:.115,wide:.051})
  for(const y of [2.068,6.189,10.196]){
   for(let i=0;i<cols;i++)if(i%2===1||face===7&&i===0){
    const center=a+(i+.5)*(b-a)/cols
    if(face===7&&y<3)continue
    k.frame(face,center-.507,center+.507,y+.011,.482,.044,.073,.303,0xa1a6a5)
    k.box(face,center,.353,y+.065,.181,.032,.059,0xaab1b0)
   }
  }
  k.box(face,(a+b)/2,.454,11.681,b-a+.89,1.504,1.248,white)
  k.box(face,(a+b)/2,.457,11.557,b-a+.924,.129,1.273,0xb3afa6)
  k.box(face,(a+b)/2,.114,0,b-a+.125,.917,.396,0x959280)
  for(const y of [3.843,7.943]){
   k.box(face,(a+b)/2,.246,y,b-a,1.044,.039,0x757977)
   for(let i=0;i<=cols;i++)k.box(face,lerp(a,b,i/cols),.313,y,.061,1.059,.082,0x444a4b)
  }
 }
 k.box(7,-3.55,.324,.803,.149,10.787,.158,0x545554)
 // 도면의 이중문 사이 전실을 외부로 내민다. W13K에서 위쪽의 짙은 차양과 바깥쪽 문틀이 확인된다.
 k.door(7,-.037,1.821,{w:4.472,pairs:2,y:doorY,h:2.66,path:0,canopy:0,approach:9.713,hardware:0xc6c8c9,trim:0xc9cbc9})
 for(const sign of [-1,1]){
  const c=sign*2.407-.042
  k.box(7,c,.995,doorY,.086,2.776,1.803,0x88a1a5,glassBox)
  for(const v of [.295,1.135,1.988])k.box(7,c,v,doorY,.094,2.801,.1,0xced0ca)
  for(const h of [doorY+.037,3.112,3.598])k.box(7,c,1.065,h,.159,.079,1.976,0xdadcd1)
  solid.push(['집현관 유리전실 옆벽',0,k.rect(7,c-.066,c+.066,1.98,.143),[]])
 }
 k.box(7,-.055,1.416,3.688,6.211,.858,3.045,0x535456)
 k.box(7,-.055,1.429,4.55,6.317,.088,3.128,0x343537)
 k.box(7,-.055,1.415,3.613,6.201,.076,3.035,0x3b3c3b)
 for(let i=-7;i<=7;i++)k.box(7,i*.413-.055,2.939,3.694,.023,.844,.031,0x373739)
 for(const u of [-3.163,3.053]){
  for(let i=0;i<7;i++)k.box(7,u,.249+i*.39,3.694,.024,.844,.027,0x38393a)
  for(const v of [.714,2.53])k.box(7,u*.846,v,3.555,.157,.067,.157,0xfff9e7,pole)
 }
 const ledge=p([24.031,-3.173],[24.031,-1.196],[35.523,-1.196],[38.98,-4.654],[41.15,-4.654],[41.15,-6.352],[37.444,-6.352],[37.444,-8.18],[32.366,-3.118])
 const rows=[[ledge,doorY]]
 const tread=i=>[[24.031,-1.196+i*.299],[35.523+i*.1235,-1.196+i*.299],[38.98+i*.2115,-4.654+i*.2115]]
 for(let i=1;i<=4;i++)rows.push([p(...tread(i),...tread(i-1).reverse()),doorY-i*.152])
 cutSteps(k,rows,0xc6bfb4,0xa39a8e)
 for(let i=0;i<5;i++){
  const q=tread(i)
  for(let a=0;a<2;a++){
   const vertex=j=>{const [x,z]=at(...q[j]);return [x,k.y0+doorY-i*.152+.002,z]}
   plainBeam(vertex(a),vertex(a+1),.009,0x958c80,.049)
  }
 }
 // 바깥쪽으로 한 번 꺾여 되돌아오는 완경사로. 직선판, 반환참, 손잡이의 높이를 일치시킨다.
 const baseY=level(...at(42.048,-4.693))-k.y0+.141,middle=lerp(baseY,doorY,.588)
 const rampRun=(s,v0,v1,y0,y1)=>{
  const r=at(s,v0),t=at(s,v1)
  k.mass(p([s-.814,v0],[s-.814,v1],[s+.814,v1],[s+.814,v0]),-.19,[y0,y1,y1,y0],'white/blank',{...cap,roof:0xbcb9b3})
  const dx=t[0]-r[0],dz=t[1]-r[1],sq=dx*dx+dz*dz
  platforms.push((x,z)=>{
   const a=x-r[0],b=z-r[1],t=(dx*a+dz*b)/sq
   if(t>=-.001&&t<=1.001&&Math.abs(dx*b-dz*a)<.818*Math.sqrt(sq))return k.y0+lerp(y0,y1,t)
  })
 }
 rampRun(41.97,-4.657,-9.496,baseY,middle)
 rampRun(40.345,-9.496,-6.348,middle,doorY)
 cutSteps(k,[[k.rect(4,39.528,42.784,-9.493,-11.033),middle]],0xbcb9b3,0x9d9993)
 const barrier=(s,v,a,b,y,t,h=.608)=>{
  const P=(l,z,d=0)=>{const [x,u]=at(lerp(s,a,l),lerp(v,b,l));return [x,lerp(y,t,l)+k.y0+z+d,u]}
  const L=Math.hypot(a-s,b-v),n=Math.ceil(L/.829),u=(a-s)*.079/L,w=(b-v)*.079/L
  const r=p([s+w,v-u],[a+w,b-u],[a-w,b+u],[s-w,v+u])
  if(h)k.mass(r,-.134,[y+h,t+h,t+h,y+h],'white/blank',{...cap,roof:0xe8e7df})
  for(let i=0;i<=n;i++)plainBeam(P(i/n,h),P(i/n,.909),.037,0x8b8c87)
  plainBeam(P(0,.909),P(1,.909),.045,0x868a85)
  stacked.wall(r,k.y0+Math.min(y,t)-.139,k.y0+Math.max(y,t)+.949)
 }
 barrier(42.713,-4.657,42.713,-9.496,baseY,middle,.643)
 barrier(42.713,-9.496,42.713,-11.019,middle,middle)
 barrier(42.72,-11.024,39.58,-11.024,middle,middle)
 barrier(41.153,-9.511,41.153,-6.351,middle,doorY)
 barrier(41.153,-6.351,41.153,-4.688,doorY,doorY)
 barrier(39.59,-9.51,39.59,-6.358,middle,doorY)
 barrier(39.59,-9.51,39.59,-11.034,middle,middle)
 barrier(39.59,-6.374,37.81,-6.374,doorY,doorY)
 barrier(41.151,-4.737,39.023,-4.737,doorY,doorY,.107)
 barrier(39.018,-4.68,39.879,-3.814,doorY,doorY-.638,0)
 // 동쪽 대피 계단. 집현24 5~8쪽과 W07~12. 가운데 짙은 벽 뒤로 돌아오른다.
 // 3층 상부에는 덮개만 보이고 실외 계단은 3층 문 앞에서 끝난다.
 const end=k.edge(3).at,pt=(u,v,y)=>{const [x,z]=end(u,v);return [x,k.y0+y,z]}
 const de=E(k,3),a=.552,b=-3.341,L=-4.734,R=3.157,mid=1.754,outer=3.458
 const rr=(u,v,x,z)=>k.rect(3,Math.min(u,v),Math.max(u,v),Math.max(x,z),Math.min(x,z))
 const lower=.879,floor=4.063
 const slab=(u,v,c,d,y,thickness,color)=>{
  k.box(3,(u+v)*.5,(c+d)*.5,y-thickness,Math.abs(v-u),thickness,Math.abs(d-c),color)
  stacked.deck(rr(u,v,c,d),k.y0+y,thickness)
 }
 const block=(u,v,c,d,y,h,color)=>{
  k.box(3,(u+v)*.5,(c+d)*.5,y,Math.abs(v-u),h,Math.abs(d-c),color)
  stacked.wall(rr(u,v,c,d),k.y0+y,k.y0+y+h)
 }
 const guard=(x,z,y,u,v,h,t=.889)=>{
  // 경사면 윗턱은 판의 끝 높이까지 이어진다. 난간 충돌도 같은 높이대만 사용한다.
  // 경사 방향에 수직으로 끊은 보를 쓰면 참과 만나는 곳에 세모난 틈이 남는다.
  // 디딤판의 바깥쪽을 가리되 난간 양 끝은 수직으로 잘라서 아래 보와 연결한다.
  const g=new T.BoxGeometry(),pos=g.attributes.position
  for(let i=0;i<pos.count;i++){
   const f=pos.getX(i)+.5,m=pos.getZ(i)*.184
   pos.setXYZ(i,...pt(lerp(x,u,f),lerp(z,v,f)+m,lerp(y,h,f)+(pos.getY(i)>.0?t+.023:-.245)))
  }
  g.computeVertexNormals()
  const panel=new T.Mesh(g,new T.MeshStandardMaterial({color:white,roughness:.814,side:T.DoubleSide}))
  panel.castShadow=panel.receiveShadow=true
  model.add(panel)
  plainBeam(pt(x,z,y+t),pt(u,v,h+t),.054,0xe0dfd9,.202)
  const k0=.097
  stacked.wall(rr(Math.min(x,u)-k0,Math.max(x,u)+k0,Math.min(z,v)-k0,Math.max(z,v)+k0),k.y0+Math.min(y,h)-.126,k.y0+Math.max(y,h)+t+.044)
 }
 k.box(3,0,.122,-.129,2*de+.035,H+.193,.321,0xeeeae5)
 bays(k,3,-de-.216,de+.262,-.106,3.943,[[1.011,2.946,lower,3.457]],smoke,{o:.377,depth:.35,div:1})
 k.box(3,-1.696,.276,3.935,5.491,9.174,.334,0x625952)
 // 북쪽 하부는 계단 아래 창고 칸과 출입문, 회색 디딤판이며 바깥으로 내민 참 밑은 비운다.
 block(b+.012,a-.009,mid-.191,mid+.15,.006,12.664,0x574f47)
 block(b-.073,b+.045,.16,mid-.127,.006,2.798,0x6e675f)
 block(a-.095,a+.043,.171,mid-.157,.006,2.83,0x574e46)
 for(let i=0;i<9;i++)k.box(3,(a+b)/2,mid+.157,1.389+i*1.287,a-b-.031,.012,.018,0x453e38)
 k.door(3,-4.072,.379,{w:.976,h:2.093,y:.151,main:false,path:0,canopy:0,trim:0x525356})
 for(let f=0;f<3;f++){
  const y=lower+f*floor
  k.door(3,1.882,.404,{w:1.772,h:2.472,y,main:false,path:0,canopy:0,trim:0x474844})
  k.box(3,1.879,.772,y+2.678,.261,.143,.138,0xd9d3b8)
  if(f){
   slab(a-.006,R,.337,outer,y,.269,0xdedbd2)
   block(a-.014,R,outer-.169,outer+.016,y-.205,1.174,white)
   block(R-.166,R+.011,.237,outer-.08,y-.209,1.168,white)
   k.box(3,a+.285,1.87,y-.422,.393,.208,3.102,0xc9c4b9)
  }
  if(f===2)break
  for(const first of [true,false]){
   const c=first?mid+.143:.341,d=first?outer:mid-.183
   const start=first?a:b,finish=first?b:a,base=y+(first?0:floor/2),steps=13
   const u=i=>lerp(start,finish,i/steps),top=i=>base+floor/2*(i/steps)
   for(let i=0;i<steps;i++){
    const l=u(i),r=u(i+1),h=top(i+1)
    slab(Math.min(l,r)-.002,Math.max(l,r)+.002,c,d,h,.213,0xbab6ad)
    k.box(3,lerp(l,r,.188),(c+d)*.5,h+.002,.028,.009,d-c-.057,0x89867f)
   }
   plainBeam(pt(start,(c+d)*.5,base-.171),pt(finish,(c+d)*.5,base+floor/2-.171),.196,0xccc8bf,d-c)
   if(first){
    const half=base+floor/2
    // 밝은 바깥벽과 하부 보. 경사판 밑쪽은 디딤판과 같은 구간에서만 머리 공간을 제한한다.
    guard(a,outer-.086,y,b,outer-.086,half,.946)
    k.box(3,b+.044,outer-.088,half-.245,.108,.215,.184,white)
    slab(L,b+.008,.365,outer,half,.236,0xd4d1c6)
    block(L,b+.06,outer-.168,outer,half-.21,1.151,white)
    block(L,L+.159,.332,outer-.103,half-.196,1.147,white)
    k.box(3,b-.13,1.846,half-.366,.246,.145,2.873,0xd6d3ca)
    stacked.wall(rr(b-.257,b,.394,3.31),k.y0+half-.366,k.y0+half-.221)
   }
  }
 }
 k.box(3,-.784,1.935,H-.693,8.332,.745,3.757,white)
 k.box(3,-.722,3.792,H-.029,8.449,.12,.105,0xd8d4cb)
 for(const x of [a+.318,b-.196])k.box(3,x,1.902,H-.931,.437,.253,3.471,0xdfddd5)
 // 계단의 첫 참. 도로변 사선에서 짧은 돌계단으로, 남쪽 주차면에서는 옆 완경사로로 오른다.
 const rY=level(...end(6.821,.953))-k.y0+.123,turn=3.064,start=8.161
 const stair=[[rr(a-.008,turn,.359,outer),lower]]
 stacked.entry(stair[0][0])
 const rise=(lower-(level(...end(turn+1.223,2.445))-k.y0+.097))/5
 for(let i=0;i<4;i++){
  const c=turn+i*.303,d=c+.303
  stair.push([rr(c-.004,d,1.728,outer-.054),lower-rise*(i+1)])
  k.box(3,d-.058,2.474,lower-rise*(i+1)+.003,.037,.01,1.394,0x898882)
 }
 cutSteps(k,stair,0xb9b5ac,0xada79b)
 guard(a,outer-.087,lower,turn,outer-.087,lower,.943)
 guard(turn,outer-.087,lower,turn+1.215,outer-.087,lower-5*rise,.943)
 block(a,turn,outer-.17,outer,.009,lower+.128,white)
 block(turn,turn+1.212,outer-.171,outer,.011,.506,white)
 k.mass([end(turn,.348),end(start,.348),end(start,1.734),end(turn,1.734)],-.116,[lower,rY,rY,lower],'white/blank',{...cap,roof:0xbab8b1})
 const edge3=k.edge(3),origin=end(0,0),cos=Math.cos(edge3.r),sin=Math.sin(edge3.r)
 platforms.push((x,z)=>{
  const u=(x-origin[0])*cos-(z-origin[1])*sin
  const v=((x-origin[0])*sin+(z-origin[1])*cos)*edge3.sign
  if(u>=turn-.003&&u<=start+.001&&v>=.345&&v<=1.74)return k.y0+lerp(lower,rY,(u-turn)/(start-turn))
 })
 k.mass([end(turn,1.622),end(start,1.622),end(start,1.787),end(turn,1.787)],-.129,[lower+.558,rY+.531,rY+.531,lower+.558],'white/blank',{...cap,roof:0xe2e1dc})
 for(let i=0;i<=9;i++){
  const u=lerp(turn,start,i/9),y=lerp(lower,rY,i/9)
  plainBeam(pt(u,1.694,y+.526),pt(u,1.694,y+.903),.038,0x8a8d88)
 }
 plainBeam(pt(turn,1.694,lower+.903),pt(start,1.694,rY+.903),.039,0x92938c)
 solid.push(['집현관 동쪽 경사로 난간',0,rr(turn,start,1.623,1.786),[]])
 // H111~113. 남쪽 일렬 주차선은 차도와 화단 사이, 전실 앞 가로 5면은 계단 끝에서 시작한다.
 land.extra.push(()=>{
  const q=k.edge(4).at
  asphaltPatch(k.rect(4,-23.471,36.759,6.641,3.063))
  const marks=[]
  for(const d of [3.305,5.685])marks.push([q(-18.48,d),q(21.13,d)])
  for(let i=0;i<=7;i++)marks.push([q(lerp(-18.48,21.13,i/7),3.305),q(lerp(-18.48,21.13,i/7),5.685)])
  for(let i=0;i<=5;i++)marks.push([q(24.282+i*2.478,.247),q(24.282+i*2.478,5.298)])
  for(const d of [.247,5.298])marks.push([q(24.282,d),q(36.672,d)])
  asphaltPatch(k.rect(4,24.126,36.768,5.324,.093))
  seams(marks,.111,.102,0xe9e6de)
  {
   const a=-23.579,b=23.981
   const m=(a+b)/2,curb=k.rect(4,a,b,3.122,.431)
   real.plate(curb,k.y0+.029,.133,new T.MeshStandardMaterial({color:0x64704a,roughness:1}))
   for(const x of [a,b])k.box(4,x,1.763,.011,.185,.235,2.811,0xb7b3ac)
   k.box(4,m,3.125,.014,b-a,.236,.181,0xbebbb1)
   for(let i=0;i<23;i++){
    const s=lerp(a+.972,b-.885,i/22),h=.88+.23*Math.cos(i*1.492)+(i%4===2?.713:0)
    const [x,z]=q(s,1.817+.253*Math.cos(i))
    bushes.push([x,z,h,1.72+.227*Math.sin(i*.8),[0x587336,0x5a772e,0x446230][i%3]])
   }
  }
 })
 grandStair(k)
}

// 홍익관. 행정동 쪽 둥근 후면과 중정, 유리홀 앞 돌출 계단
// 노면과 층별 출입문이 만나는 경사로·보행교. 높이는 양쪽 완성면 기준이다.
function walkSpan(a,b,width,rails=[-1,1],wall=.251,color=0xbebbb2,overpass=false){
 const [x,z,h]=a,[u,v,t]=b,dx=u-x,dz=v-z,d=Math.hypot(dx,dz)
 const point=(s,o,y=0)=>[lerp(x,u,s)-dz*o/d,lerp(h,t,s)+y,lerp(z,v,s)+dx*o/d]
 plainBeam(point(0,0,-.11),point(1,0,-.11),.22,color,width)
 const n=Math.ceil(d/1.139)
 const grade={x,z,sx:(t-h)*dx/(d*d),sz:(t-h)*dz/(d*d)}
 const outline=(l,r)=>[[x-dz*l/d,z+dx*l/d],[u-dz*l/d,v+dx*l/d],[u-dz*r/d,v+dx*r/d],[x-dz*r/d,z+dx*r/d]]
 for(const side of rails){
  const o=side*(width/2-.069)
  if(overpass)stacked.wall(outline(o-.109,o+.109),h-.253,h+.99,grade)
  plainBeam(point(0,o,wall/2-.131),point(1,o,wall/2-.131),wall+.256,0xd4d2c9,.168)
  for(const y of [wall+.057,.701,.939])plainBeam(point(0,o,y),point(1,o,y),.051,0x919894,.069)
  for(let i=0;i<=n;i++){
   const [x,h,z]=point(i/n,o,wall)
   part(x,h,z,.051,.977-wall,.051,0x818885,0,pole)
  }
 }
 if(overpass){
  stacked.deck(outline(-width/2,width/2),h,.228,grade)
  return
 }
 platforms.push((X,Z)=>{
  const l=((X-x)*dx+(Z-z)*dz)/d
  if(l<0||l>d||Math.abs((X-x)*dz-(Z-z)*dx)>width*d*.5)return
  return lerp(h,t,l/d)
 })
}
designs[6]=k=>{
 k=painted(k)
 // 홍익기계25 8~11쪽의 기둥 축. 앞줄 4×9m에서 2~4층 벽은 3m, 일지홀 후면 옥상에서 4층 벽은 9.6m 물러난다.
 const floor=8.083-k.y0,levels=[0,4.2,8.1,12,15.9].map(y=>y+floor),[,second,third,fourth,roof]=levels
 const H=roof+1.273,low=fourth+1.075
 const stone=0xe9e7de,green=0xa1b6ac,brick=cnueSkin(0xb9856e,'잔결'),shaded=cnueSkin(0xaf7e68,'잔결')
 const A=k.edge(0).at,rect=(s,t,v,w)=>k.rect(0,s,t,v,w),path=(...args)=>args.map(p=>A(...p))
 const cap={roof:0x81a787,soffit:0xd7d6ca,autoRoof:false,cope:null},coping={...cap,cope:stone,parapet:.39}
 const turn=k.pick(6,7,8,9),tail=k.p.slice(31),front=path([-18,-3],[18,-3],[18,-4.35],[26.7,-4.35])
 const inner=[...front,...turn,...path([32.7,-12.6],[34.5,-12.6],[34.5,-37.8])]
 const lower=[...inner,...path([23.4,-37.8],[23.4,-42.3],[10.8,-42.3]),...tail]
 const upper=[...inner,...path([20.4,-37.8],[20.4,-21.15],[10.8,-21.15]),...tail]
 const blank='cnHongik/blank'
 k.mass(k.p,0,second,{all:blank,0:'white/blank',2:'smoke/blank',3:'smoke/blank',4:'smoke/blank'},{...cap,roof:0xa4a59a})
 k.mass(lower,second,fourth,{all:blank,2:'smoke/blank'},cap)
 k.mass(upper,fourth,H,{all:blank,2:'smoke/blank'},coping)
 // 3층 북서쪽 지붕은 낮은 턱으로만 닫아 높은 강의실의 창을 가리지 않는다.
 for(const j of [11,12,13]){
  const e=k.edge(j,lower),w=j===13?21.15:e.L,s=(w-e.L)/2
  k.box(j,s,-.105,fourth-.028,w+.062,1.107,.213,0xb28471,plain,lower)
  k.box(j,s,-.104,low,w+.133,.081,.35,stone,plain,lower)
 }
 function course(j,ys,poly=k.p,o=.365,w=E(k,j,poly)*2+.1,u=0){
  for(const y of ys)k.box(j,u,o,y,w,.121,.21,stone,plain,poly)
 }
 const stripes=[second,third,fourth,roof].map(y=>y-.16)
 function sash(j,hole,poly=k.p,{cols=2,sun=true,o=.17}={}){
  const [a,b,y,t]=hole,c=(a+b)/2,w=b-a,h=t-y
  const put=(s,z,v,d,l,th,color)=>k.box(j,s,z,v,d,l,th,color,plain,poly)
  for(const u of [a,b])put(u,o,y,.069,h,.121,green)
  for(const v of [y,t])put(c,o,v,w+.094,.072,.114,green)
  for(let i=1;i<cols;i++)put(lerp(a,b,i/cols),o,y,.047,h-.051,.084,0xaab7ab)
  if(sun){
   put(c,o+.017,t-.484,w,.46,.118,0x99a499)
   put(c,o+.066,t-.542,w+.02,.074,.066,0xc6d0c4)
   put(c,o+.181,t+.112,w+.534,.122,.542,stone)
  }
 }
 function openings(j,l,r,bot,top,slots,poly=k.p,skin=brick,options={}){
  bays(k,j,l,r,bot,top,slots,skin,{poly,o:.348,depth:.312,div:1})
  for(const slot of slots)sash(j,slot,poly,options)
 }
 // 9m 한 경간 안의 네 창은 두 쌍이다. 2026 창호표 1.48×2.28 및 1.48×1.98.
 const slot=(s,i,w=1.48)=>[s-w/2,s+w/2,levels[i]+(i?.871:.832),levels[i]+(i?2.851:3.112)]
 const centers=Array.from({length:16},(_,i)=>-18+Math.floor(i/2)*4.5+(i%2?3.3:1.2))
 const baseRow=centers.map(x=>slot(x,0))
 openings(0,-18.15,18.14,floor-1.59,second-.077,baseRow,k.p,facingPanels(0xe2dfd8,1.104,.603),{cols:1,sun:false})
 for(const [i,[a,b,y,t]]of baseRow.entries()){
  k.box(0,(a+b)/2,.205,y+.509,b-a,.105,.104,green)
  k.box(0,(a+b)/2,.231,y,.083,.54,.107,green)
  k.box(0,(a+b)/2,.444,t+.04,b-a+.301,.183,.323,stone)
  k.box(0,(a+b)/2,.439,y-.152,b-a+.266,.137,.317,stone)
  if([1,6,10,12].includes(i))k.box(0,a+.366,.355,y+.059,.589,.371,.377,0x5d766e)
 }
 k.box(0,0,.234,second-.279,36.521,.283,.672,0xd4d4ce)
 k.box(0,0,.513,second+.018,36.572,.082,.176,0xb1b7b4)
 openings(0,-18.04,18.04,second-.01,H-.017,[1,2,3].flatMap(i=>centers.map(x=>slot(x,i))),upper)
 course(0,stripes.slice(1),upper)
 for(const x of [-17.987,-9,0,9,17.98]){
  k.box(0,x,-2.567,second,.119,roof-second+.291,.119,0x503c33,pole)
  k.box(0,x,-2.574,roof-.369,.263,.227,.319,0x45352d)
  if(x<17)k.box(0,x+4.5,-2.61,H-.976,.581,.647,.102,0xb3a999)
 }
 for(const u of [-6.549,4.595])downpipe(k,0,u,second-.163,.49,0xa1998e)
 // 위는 건물 축에 맞춘 여덟 칸 유리, 아래는 45도 튀어나온 2중문이다.
 function curtain(j,poly,a,b,n,from,to,o=.184){
  const rows=[]
  for(let i=0;i<4;i++){
   const y=Math.max(from,levels[i]),t=Math.min(to,levels[i+1])
   if(t-y<.1)continue
   for(const [l,r,kind]of [[y,y+.852,2],[y+.852,y+2.217,0],[y+2.217,y+2.894,2],[y+2.894,t,0]]){
    if(Math.min(t,r)-l>.023)rows.push([l,Math.min(t,r),kind,kind?.855:.929])
   }
  }
  glazing(k,j,a,b,rows,{o,pitch:(b-a)/n,wide:.076,deep:.139,frame:green,floors:levels,open:0},poly)
  for(const y of levels.slice(1,4))if(y>from&&y<to)k.box(j,(a+b)/2,o+.08,y-.04,b-a+.113,.111,.12,stone,plain,poly)
 }
 curtain(2,upper,-4.158,4.158,8,second,roof-.16)
 for(const x of [-4.154,4.154])k.box(2,x,.175,second,.319,roof-second,.313,0xc7d3c2,pole,upper)
 course(2,[second-.124,roof-.226],upper,.149,8.66)
 k.box(2,.066,.397,H-.939,.595,.52,.171,0xc9b8a2,plain,upper)
 for(const j of [2,3,4])curtain(j,k.p,-E(k,j),E(k,j),j===3?6:2,floor,second-.21)
 k.door(3,0,.153,{w:5.978,pairs:2,h:3.004,head:2.257,y:floor,approach:14.26,canopy:0,path:0,trim:0x638379})
 // 모서리 띠의 안쪽 면은 실제 벽에 붙인다. 열린 노대 앞을 잘라 가로지르지 않는다.
 for(const j of [5,6,7,8,9,10]){
  const w=E(k,j)
  if(j<=8)openings(j,-w-.014,w+.011,floor-.646,H,[],k.p,brick)
  course(j,j>8?[stripes[0]]:stripes,k.p,j>8?.083:.341)
 }
 openings(1,-2.128,2.127,floor-.962,second,[],k.p,shaded)
 k.door(1,-.515,.265,{main:false,w:1.286,h:2.675,y:floor,canopy:0,path:0})
 openings(2,-4.348,4.334,roof-.21,H,[],upper,brick)
 openings(1,-.751,.751,second-.122,H,[],upper,brick)
 course(1,stripes.slice(1),upper)
 for(const j of [3,4,5])k.box(j,0,.192,H-.055,2*E(k,j,upper)+.313,.123,.527,stone,plain,upper)
 // 계단실 두 면은 길쭉한 유리다. 옆의 세 노대와 벽돌 탑 끝에서 따로 꺾인다.
 const stair=rect(30.574,32.972,-7.386,-12.538)
 k.mass(stair,floor+.65,roof+.158,'smoke/blank',cap)
 for(const j of [0,1]){
  const a=E(k,j,stair)
  curtain(j,stair,-a,a,j===0?3:4,floor+.717,roof+.076,.079)
  course(j,[floor+.674,roof+.09],stair,.085)
 }
 for(let i=1;i<4;i++){
  const y=levels[i]
  k.box(0,33.615,-11.284,y-.182,1.956,.214,2.712,0xc4beb2)
  k.box(0,33.588,-12.552,y+.209,1.747,2.461,.268,0x688287,glassBox)
  for(const x of [32.779,33.613,34.434])k.box(0,x,-12.397,y+.216,.069,2.458,.139,green)
  k.box(0,33.608,-12.407,y+2.243,1.682,.068,.168,green)
  for(const [j,s,o,w]of [[0,33.611,-9.889,1.988],[11,-12.585,.03,2.707]]){
   k.box(j,s,o,y-.102,w,.959,.214,0xb68471)
   k.box(j,s,o,y-.195,w+.106,.135,.31,stone)
   for(const t of [.839,1.014,1.253])k.box(j,s,o,y+t,w,.053,.062,0xe0dfd6)
  }
  k.box(0,34.51,-9.914,y+.788,.066,.511,.066,rail)
 }
 k.box(0,33.665,-11.124,roof-.241,2.015,.22,3.123,stone)
 k.box(0,33.637,-9.7,roof-.028,2.041,1.217,.278,0xb8836b)
 k.box(0,34.51,-11.166,roof-.029,.281,1.223,3.07,0xb8836b)
 // 전실의 바깥면에서 하늘색 띠가 중앙의 얕은 원호를 따라 이어진다. 평판으로 처마 밑을 막지 않는다.
 const face=k.edge(3),B=face.at,pt=(s,o,y)=>{const [x,z]=B(s,o);return [x,k.y0+y,z]}
 const arch=(w,h)=>[[-5.283,h],...Array.from({length:25},(_,i)=>{
  const a=(i-12)*.0818
  return [w*Math.sin(a)/Math.sin(.9816),h+w*(Math.cos(a)-Math.cos(.9816))/Math.sin(.9816)]
 }),[5.283,h]]
 const topArch=arch(1.889,floor+3.827),under=arch(1.541,floor+3.092)
 const shape=new T.Shape([...topArch,...under.slice().reverse()].map(([s,y])=>new T.Vector2(s,y)))
 const hood=real.add(new T.Mesh(new T.ExtrudeGeometry(shape,{depth:4.856,bevelEnabled:false}),new T.MeshStandardMaterial({color:0x187378,roughness:.598})))
 const anchor=B(0,-2.728)
 hood.rotation.y=face.r;hood.position.set(anchor[0],k.y0,anchor[1]);hood.castShadow=hood.receiveShadow=true
 for(let i=1;i<26;i+=3){
  const [u,y]=under[i],[v,t]=topArch[i]
  plainBeam(pt(u,2.136,y),pt(v,2.136,t),.02,0x1c5154)
  plainBeam(pt(v,2.131,t+.011),pt(v,-2.727,t+.011),.02,0x3b8481)
 }
 for(const side of [-1,1]){
  for(let i=0;i<4;i++)k.box(3,side*(2.534+i*.719),2.143,floor+3.092,.019,.735,.023,0x215758)
  for(let i=0;i<6;i++)k.box(3,side*5.287,1.944-i*.822,floor+3.092,.019,.735,.023,0x215758)
  const u=side*3.027
  k.box(3,u,.374,floor,.39,3.134,.39,0x176d72,pole)
  k.box(3,u,.374,floor,.493,.206,.493,0x4b7979,pole)
  stacked.wall(k.rect(3,u-.216,u+.216,.588,.161),8.053,11.219)
 }
 for(const u of [-4.2,-3.18,-.015,3.18,4.2])for(const d of [1.574,-.862]){
  const y=floor+(Math.abs(u)<.1?3.899:3.09)
  k.box(3,u,d,y-.062,.255,.068,.255,0x577371,pole)
  k.box(3,u,d,y-.077,.199,.022,.199,0xfff2ce,pole)
 }
 // 6.223m 계단 중앙과 사선으로 달린 양 끝, 벽에 나란한 두 줄 반환 경사로
 const landing=path([18.053,0],[22.35,0],[24.01,1.66],[28.36,-2.69],[26.7,-4.35],[26.7,-5.08],[29.25,-5.08],[29.25,-2.19],[24.49,2.57],[22.167,2.57],[20.603,1.495],[18.053,1.495])
 const steps=[[landing,floor]]
 const edgeRing=d=>path([20.603-d*.707,1.495+d*.707],[22.167-d*.314,2.57+d],[24.49+d*.4142,2.57+d],[29.25+d,-2.19+d*.4142],[29.25+d,-5.08])
 for(let i=1;i<=5;i++){
  const outer=edgeRing(i*.328),inner=edgeRing((i-1)*.328)
  steps.push([[...outer,...inner.reverse()],floor-.16*i])
 }
 cutSteps(k,steps,0xc8c1b5,0x958e80)
 const via=(s,d,y)=>[...A(s,d),y]
 const base=level(...A(18.072,2.566))+.107
 const mid=(base+8.083)/2
 const ramp=(a,b)=>walkSpan(a,b,1.503,[-1,1],.162,0xc9c6bf,true)
 ramp(via(18.104,2.347,base),via(12.049,2.347,mid))
 ramp(via(12.049,.846,mid),via(18.098,.846,8.083))
 cutSteps(k,[[rect(10.546,12.067,3.112,.095),mid-k.y0]],0xbeb9b2,0xd3cfc9)
 for(const [s,o,l,w]of [[10.579,1.597,.141,3.146],[11.296,.103,1.471,.163],[11.302,3.082,1.469,.166]]){
  k.box(0,s,o,mid-k.y0-.768,l,.987,w,0xc4c0b9)
  k.box(0,s,o,mid-k.y0+.838,l,.067,w,0x969894)
  stacked.wall(rect(s-l/2,s+l/2,o+w/2,o-w/2),mid-.726,mid+.91)
 }
 for(const u of [10.594,12.024])for(const v of [.102,3.076])k.box(0,u,v,mid-k.y0+.15,.072,.7,.078,0x858887,pole)
 for(const [s,o]of [[12.43,.84],[15.44,.84],[17.758,.84],[14.93,2.343]]){
  const h=lerp(mid,o>1?base:8.083,(s-12.049)/6.049),g=level(...A(s,o))
  k.box(0,s,o,g-k.y0-.07,.474,Math.max(.027,h-g-.152),1.48,0xb7b4aa)
 }
 // 서쪽 짧은 복도창과 아래 이중문. 흰색 세 가로판과 벽 밑의 검은 띠는 단을 따라 내려온다.
 const W=38,u=-4.949,w=E(k,W),C=k.edge(W).at
 openings(W,-w,w,floor-1.5,H-.129,[1,2,3].map(i=>slot(u,i,2.17)),k.p,brick,{sun:false})
 course(W,stripes)
 k.door(W,u,.371,{main:false,w:2.201,h:2.734,y:floor,canopy:0,path:0})
 k.box(W,u,1.348,second-.917,3.347,.918,2.56,0xeae9e3)
 const end=level(...C(-.185,1.462))+.128
 const access=[[k.rect(W,-w-.18,-3.192,3.031,.122),floor]]
 for(let i=1;i<10;i++)access.push([k.rect(W,-3.192+.323*(i-1),-3.192+.323*i,3.029,.168),lerp(floor,end-k.y0,i/10)])
 cutSteps(k,access,0xc6c0b5,0x908982)
 function slats(a,b,h,t){
  const pt=(s,y)=>{const [x,z]=C(s,3.037);return [x,y,z]}
  for(let i=0;i<=4;i++)k.box(W,lerp(a,b,i/4),3.035,lerp(h,t,i/4)-k.y0,.069,1.044,.075,0x787d7d)
  for(const y of [.235,.551,.869])plainBeam(pt(a,h+y),pt(b,t+y),.229,0xecebe4,.065)
  stacked.wall(k.rect(W,a,b,3.121,2.942),Math.min(h,t)-.26,Math.max(h,t)+1.038)
 }
 slats(-w-.18,-3.192,8.083,8.083)
 slats(-3.192,-.244,8.083,end)
 // 서편 작은 강의실의 두 창과 삼면 유리 계단실
 const pairs=levels.slice(0,4).flatMap((_,i)=>[-3.674,3.665].map(x=>slot(x,i,2.418)))
 openings(33,-6.819,6.736,floor-1.74,H,pairs,k.p,shaded,{sun:false,cols:4})
 openings(32,-3.4,3.406,floor-1.275,H,[0,1,2,3].map(i=>slot(-2.278,i,1.68)),k.p,shaded,{sun:false})
 for(const j of [32,33])course(j,stripes)
 for(const j of [34,35,36]){
  const a=E(k,j)
  k.box(j,0,.153,floor-.92,2*a+.109,1.317,.495,0x9d9288)
  curtain(j,k.p,-a-.055,a+.048,Math.round(2*a),floor+.38,roof+.667,.261)
  course(j,[roof+.674],k.p,.23)
 }
 for(const u of [-6.651,0,6.653])downpipe(k,33,u,H-.461,.472,0x593d31)
 // 안마당 쪽 긴 날개는 1~3층 열 개의 창과 화장실 고창, 동쪽으로 물러난 4층 창과 남은 두 칸을 구분한다.
 const cols=Array.from({length:10},(_,i)=>1.35+4.5*Math.floor(i/2)+2.1*(i%2))
 const longSlots=[0,1,2].flatMap(i=>cols.map(v=>slot(v-14.85,i)))
 openings(30,-14.86,14.848,floor-1.069,low,longSlots)
 course(30,stripes.slice(0,3))
 for(const v of [-14.73,-10.35,-5.85,-1.35,3.15,7.65])downpipe(k,30,v,low-.155,.493,0x5a3b32)
 const rearSlots=cols.slice(2,8).map(x=>slot(x-4.5-8.325,3))
 openings(11,-8.33,8.33,fourth,H,rearSlots,upper,brick,{sun:true})
 course(11,[roof-.16],upper)
 openings(13,-4.283,4.289,fourth,H,[slot(-2.916,3),slot(-.816,3)],upper)
 course(13,[roof-.16],upper)
 // 세 층 노대는 유리 현관 위로 안쪽 벽에서 1.8m만 내민다.
 const G=31
 const gallery=E(k,G)
 glazing(k,G,-gallery+.038,gallery-.034,[[floor+.132,floor+2.272,2],[floor+2.272,second-.292,2]],{o:.191,pitch:1.276,frame:0x4e5958})
 k.door(G,-3.497,.216,{main:false,w:1.47,h:2.719,y:floor,path:0,canopy:0})
 for(let i=1;i<4;i++){
  const y=levels[i]
  for(const x of [-2.268,2.241]){
   const a=x-1.237,b=x+1.237
   k.box(G,x,.133,y+.838,2.532,2.139,.211,0x455055)
   glazing(k,G,a,b,[[y+.887,y+2.479,0],[y+2.479,y+2.919,2]],{o:.244,pitch:.622,frame:0x989e92})
  }
  k.box(G,0,1.022,y-.192,10.81,.237,2.07,0xb8b3ab)
  k.box(G,0,1.959,y-.245,10.77,1.181,.219,0xe7e2db)
  for(let i=-5;i<=5;i++)k.box(G,i*1.062,1.947,y+.916,.05,.472,.05,rail)
  for(const v of [1.114,1.368])k.box(G,0,1.952,y+v,10.707,.049,.065,rail)
 }
 k.box(G,0,1.051,roof-.282,10.79,.29,2.186,0xb9b7ae)
 k.box(G,0,2.019,roof-.254,10.819,1.521,.239,0xe7e4dc)
 // 1층 후문과 그 위 복도에서 위쪽 주차장으로 내려가는 폭 2.7m 다리. 아래의 길과 교량은 겹친 위치에서 각각 걸을 수 있다.
 land.extra.push(()=>{
  // 같은 지점의 위쪽 주차열과 구별되는 하부 아스팔트. 홍익기계25 평면의 회전 공간과 기계실 옆 통로.
  const field=gateFrame(15.91,-127.61,-.342)
  const L=field.at,q=orchard.at
  const north=[L(20.221,-14.124),L(23.418,-14.332),q(1034,202.316),q(1034,275),q(938,275),q(938,225.991),q(938,151.972),q(960,145.22),q(977.6,132.515),q(987.346,114.716),q(990.575,98.29),L(23.339,-9.93),L(20.517,-9.971)]
  asphaltPatch(north)
  // 양 끝은 녹지와 주차장, 긴 뒤쪽 벽에는 쇠살 빗물받이와 짧은 관목 띠가 있다.
  const drain=(u,v)=>{
   const [x,z]=L(u,v),y=level(x,z)
   part(x,y+.074,z,.497,.021,.328,0x424748,field.r,plain)
   for(let i=-5;i<=5;i++){
    const [a,b]=L(u+i*.044,v)
    part(a,y+.094,b,.019,.018,.312,0x959991,field.r,plain)
   }
  }
  for(const u of [22.147,30.191,38.182,45.065])drain(u,-13.678+(u-34.6)*.015)
  for(let i=0;i<26;i++){
   const p=u=>{const [x,z]=L(u,-14.213+.015*(u-34.6));return [x,level(x,z)+.078,z]}
   const a=20.877+i*.947
   beam(p(a),p(a+.94),.223,i%3?0xafafac:0xa6a7a4,.159)
  }
  for(let j=0;j<20;j++){
   const [x,z]=L(23.126+j*1.018,-15.021+.2*Math.sin(j*2.74))
   if(j===8||j===9||j===10||j===11||j===12)continue
   bushes.push([x,z,.577+.287*Math.cos(j*.951)**2,1.384,0x9db773])
  }
 })
 const R=29,D=k.edge(R).at,center=-4.95,top=k.y0+second
 const upperEnd=level(...D(center,10.031))+.135
 k.door(R,center,.306,{main:false,w:1.837,h:2.659,y:second,canopy:0,path:0})
 const lobby=k.rect(R,center-1.44,center+1.44,1.038,-.013)
 k.mass(lobby,floor-.398,second-.267,blank,cap)
 k.door(R,center,1.069,{main:false,w:1.765,h:2.693,y:floor,canopy:0,path:0})
 stacked.wall(lobby,7.331,top-.26)
 const rearStep=k.rect(R,-6.159,-3.733,2.434,.871)
 stacked.entry(rearStep)
 cutSteps(k,[[rearStep,floor]],0xbbb7ae,0x907263)
 walkSpan([...D(center,.058),top],[...D(center,10.031),upperEnd],2.7,[-1,1],.547,0xbcb2a8,true)
 for(const u of [center-1.26,center+1.26]){
  const a=D(u,.137),b=D(u,10.019)
  plainBeam([a[0],top-.228,a[1]],[b[0],upperEnd-.223,b[1]],.234,0xaaa899,.213)
  const stop=level(...D(u,9.63)),h=upperEnd-stop
  if(h>0){
   k.box(R,u,9.63,stop-k.y0-.231,.337,h+.156,.343,0xb1aba1)
   stacked.wall(k.rect(R,u-.16,u+.16,9.82,9.441),stop-.244,upperEnd-.093)
  }
 }
 k.box(R,-5.03,.359,third+.427,3.129,2.809,.117,0x40595a)
 glazing(k,R,-6.577,-3.485,[[third+.453,third+1.626,0],[third+1.626,third+2.572,2],[third+2.572,third+3.183,0]],{pitch:.812,o:.427,frame:green})
 openings(R,-6.32,6.31,floor-.519,low,[],k.p,shaded)
 for(const y of stripes.slice(0,3))k.box(R,.012,.372,y,12.751,.137,.3,stone)
 // 북쪽 4층이 남는 쪽의 긴 빈 벽과, 그 앞으로 나온 3층의 낮은 끝 벽
 openings(12,-3.381,3.44,floor-1.22,second-.061,[],k.p,shaded)
 course(12,[second-.157])
 openings(10,-5.588,5.566,second-.12,fourth,[],lower,brick)
 openings(10,-7.051,7.37,fourth-.007,H,[],upper,brick)
 course(10,[second-.149,third-.148,fourth-.146],lower)
 course(10,[roof-.146],upper)
 openings(11,-2.377,2.331,second+.03,fourth+1.134,[],lower,brick)
 course(11,[third-.152,fourth-.153],lower)
 // 3층 노대의 바깥 둥근 면과 옥상 처마. 안쪽 2층은 두꺼운 흰 벽 대신 철제 난간만 둔다.
 const arc=(radius,offset=0)=>Array.from({length:25},(_,i)=>[23.4+radius*Math.cos(i*Math.PI/48),-37.8-offset-radius*Math.sin(i*Math.PI/48)])
 const point=([s,v],y)=>{const [x,z]=A(s,v);return [x,k.y0+y,z]}
 function bend(line,y,height,depth,color){
  for(let i=1;i<line.length;i++)plainBeam(point(line[i-1],y),point(line[i],y),height,color,depth)
 }
 for(const f of [1,2,3]){
  const y=levels[f],outside=arc(4.592,f===2?.939:0)
  const line=f===2?[[27.992,-37.808],...outside,[20.206,-43.331],[20.206,-42.246]]:outside
  const plane=path(...line,[23.375,-37.783])
  k.mass(plane,y-.209,y+.012,'white/blank',{...cap,roof:f===3?0x88a184:0xbcb5aa})
  if(f===3){
   bend(line,y+.314,.965,.205,stone)
   bend(line,y+.815,.087,.417,0xcecec2)
   continue
  }
  if(f===2)bend(line,y+.521,1.392,.17,0xe5e5df)
  for(const h of [.198,.718,1.034,1.281])bend(outside,y+h,.057,.051,0x9a9c93)
  for(let i=0;i<=24;i+=4){
   const [s,v]=outside[i]
   k.box(0,s,v,y,.048,1.299,.049,0x8b9184,pole)
  }
 }
 // 일지홀 동면 1층의 앞쪽 짧은 폭과 열한 개 창, 상층의 좌우 네 칸과 준비실 앞 활 모양 난간
 const east=11
 const hallCenters=[...Array.from({length:10},(_,i)=>1.35+Math.floor(i/2)*4.5+2.1*(i%2)),24.24]
 const curtainLine=[0,1,2,3,6,7,8,9]
 const eastSlots=hallCenters.map(v=>slot(13.95-v,0))
 for(let i=1;i<4;i++)for(const j of curtainLine)eastSlots.push(slot(13.95-hallCenters[j],i))
 for(const j of [4,5])eastSlots.push(slot(13.95-hallCenters[j],3))
 openings(east,-13.962,13.972,floor-1.491,H,eastSlots,k.p,brick,{sun:false})
 course(east,stripes)
 for(const u of [-8.647,.281,9.421,13.906])downpipe(k,east,u,H-.23,.494,0x623f30)
 const arcLine=Array.from({length:29},(_,i)=>[34.569+1.21*(1-((i-14)/14)**2),-20.194-i*13.148/28])
 for(const y of [second,third,fourth]){
  const slab=path(...arcLine)
  k.mass(slab,y-.212,y+.021,'white/blank',{...cap,roof:0xb3ada0})
  bend(arcLine,y+.209,.853,.137,stone)
  if(y===fourth)continue
  for(const h of [.709,.937,1.109])bend(arcLine,y+h,.043,.057,0xb3b3ac)
  for(let i=0;i<=28;i+=2){
   const [s,v]=arcLine[i]
   k.box(0,s,v,y+.633,.053,.533,.057,0x999c94,pole)
  }
  glazing(k,east,1.251,5.89,[[y+.718,y+2.435,0],[y+2.435,y+2.904,2]],{o:.405,pitch:.749,frame:green})
 }
 // 도면의 두 옥탑과 물탱크실, 항공에서 구별되는 집열판과 두 묶음의 기기
 const plant=path([23.4,-5.44],[29.25,-5.44],[29.25,-7.65],[32.7,-7.65],[32.7,-12.6],[23.4,-12.6])
 const west=rect(-16.5,-13.5,-9.866,-17.5),tank=rect(10.8,15.037,-16.184,-19.793)
 for(const p of [plant,west,tank]){
  k.mass(p,H-.456,roof+3.539,blank,{...cap,cope:stone})
  const [x,z]=p[0]
  k.part(x,z,H-.061,.132,2.338,.133,0x6f625a,0,pole)
 }
 k.door(0,0,.092,{main:false,w:1.427,h:1.933,y:H-.373,canopy:0,path:0},west)
 k.door(5,-1.947,.063,{main:false,w:1.519,h:1.922,y:H-.376,canopy:0,path:0},plant)
 k.door(0,1.16,.082,{main:false,w:.975,h:1.829,y:H-.37,canopy:0,path:0},tank)
 for(const s of [24.414,25.228,26.123]){
  k.box(0,s,-9.256,roof+3.549,.094,2.412,.094,rail,pole)
  k.box(0,s,-9.249,roof+4.491,.213,1.397,.216,0xd6d4c8)
 }
 k.box(0,25.25,-9.252,roof+4.519,2.116,.094,.083,rail)
 k.box(0,31.712,-11.667,roof+3.56,.074,3.202,.079,0x959996,pole)
 // 정사영상의 격자선은 24열 다섯 줄이다. 이 면은 정면이 남쪽이므로 마당 쪽보다 뒤가 높다.
 tiltedArray(k,0,2.446,-3.854,-11.746,24,5,1.006,H+.197,H+1.269,H-coping.parapet)
 for(const s of [17.938,22.583,24.929])for(const v of [-16.182,-18.284,-20.395]){
  k.box(0,s,v,H-.372,1.808,1.15,1.81,0xc5c7c0)
  k.box(0,s,v,H+.777,1.309,.108,1.308,0x525958,pole)
  for(const d of [-.59,.59])k.box(0,s+d,v,H-.406,.15,.127,1.886,0x727b7a)
 }
}
// 운동장 건너 체육관과 무용관. 개보수 후 양사 사진으로 밝은 판재와 회색 석재를 구별한다.
designs[7]=k=>{
 k=painted(k)
 const white=0xe0e1e2,grey=0x86878c,stone=facingPanels(white,1.089,.606,0xb8baba)
 const granite=facingPanels(grey,1.147,.755,0x706f72),end=0xebeae6,trim=0xc3c7c7
 const opt={autoRoof:false,cope:null}
 // 체육관 표제부 16.7 m. 서남쪽 사무실 부분만 3층, 가운데는 긴 경기장, 무용관 쪽 끝은 평지붕.
 const cap=k.rect(1,-27.98,-21.65,.018,-30.073)
 k.mass(cap,0,12.078,'white/blank',{...opt,roof:0x899485,cope:0xd5d6d5,parapet:.32})
 const hall=k.rect(1,-21.72,22.736,-.033,-30.033)
 k.mass(hall,0,13.19,'cnHall/blank',{...opt,roof:0xbac1c2})
 k.gable(hall,0,13.297,1.955,0xe0e2df,.79,0xc1c4c4)
 k.box(1,.504,-15.033,15.234,46.02,.094,.525,0xd2d3d1)
 for(let i=0;i<59;i++){
  for(const side of [-1,1])tie(k,1,[-22.03+i*.774,-15.033,15.254],[-22.03+i*.774,-15.033+side*15.786,13.215],.036,0xc6c9c9)
 }
 const wing=[k.edge(1).at(22.59),...k.pick(2,3,4,5,6,7),k.edge(7).at(-21.368)]
 k.mass(k.notch(3,-4.06,4.06,2.361,wing),0,15.693,'cnHall/blank',{...opt,roof:0xdfe1dc})
 k.mass(k.rect(4,-7.473,7.478,-.002,-9.299),10.485,16.704,'white/blank',{...opt,roof:0xe9e8e3})
 k.open(k.rect(4,-4.024,4.024,.48,-2.31))
 const f=4
 // 중앙 출입구는 유리문, 두 단의 고창과 돌출 차양, 뒤로 물린 세로 세 창. 윗층에는 별도의 창 두 개.
 for(const [a,b]of [[-7.514,-4.019],[4.019,7.513]]){
  bays(k,f,a,b,-.27,10.603,[],stone,{o:.309,depth:.453})
  k.box(f,(a+b)/2,-1.022,-.18,b-a,10.683,2.621,end)
 }
 bays(k,f,-7.518,7.519,10.603,16.72,[[-3.979,-1.432,11.974,13.897,[12.805]],[1.432,3.979,11.974,13.897,[12.805]]],stone,{o:.309,depth:.286})
 bays(k,f,-4.04,4.04,4.516,10.576,windowRow(-3.932,3.932,3,6.983,2.386,.521),stone,{o:-2.021,depth:.305})
 k.box(f,0,-1.024,10.396,8.098,.251,2.668,end)
 k.box(f,0,.135,16.646,15.186,.117,.539,0xd1d2ce)
 k.door(f,0,-2.264,{y:.874,w:6.851,h:2.923,pairs:2,trim:0x868e90,canopy:0,path:0,approach:17.4})
 glazing(k,f,-3.476,3.476,[[3.81,4.626,0]],{pitch:1.165,o:-1.969,frame:0x838888})
 k.box(f,0,-.553,4.549,8.18,1.742,3.521,0x78797b)
 for(let i=0;i<10;i++)for(let h=0;h<2;h++)k.box(f,(i-4.5)*.813,1.218,4.575+h*.856,.803,.846,.084,0x828484)
 for(const s of [-3.718,3.718])k.box(f,s,-.534,4.418,.182,.199,3.471,0x4e5557)
 for(const s of [-2.687,-.907,.907,2.687])k.box(f,s,-.087,4.492,.191,.089,.191,0xf1efe8,pole)
 for(const j of [2,6]){
  const limit=j===2?-4.141:4.115
  const lo=j===2?-1.153:-4.069,hi=j===2?4.09:1.273
  bays(k,j,Math.min(limit,j===2?lo:hi),Math.max(limit,j===2?lo:hi),-.341,15.742,[],granite,{o:.395,depth:.44})
  const holes=[[lo+.192,hi-.19,1.233,4.944,[2.071]],[lo+.191,hi-.19,7.142,9.161,[7.913]],
    [lo+.196,(lo+hi)/2-.34,11.712,13.621,[12.493]],[(lo+hi)/2+.34,hi-.196,11.712,13.621,[12.493]]]
  bays(k,j,lo,hi,-.319,14.017,holes,stone,{o:.395,depth:.344})
  bays(k,j,lo,hi,14.017,15.738,[],granite,{o:.395,depth:.354})
  for(const [u,v,g,h,[t]] of holes){
   const lower=g<1.8
   glazing(k,j,u,v,[[g,t,lower?1:0]],{pitch:lower?1.184:1.217,shade:lower?.821:1,o:.151,frame:0xd1d4d6})
   glazing(k,j,u,v,[[t,h,lower?1:0]],{pitch:lower?2.4:2.317,shade:lower?.815:1,o:.152,frame:0xd7d9d9})
  }
  k.box(j,0,.153,15.686,8.226,.109,.659,0xd0d1ce)
 }
 for(const j of [3,5])bays(k,j,-E(k,j)-.153,E(k,j)+.161,-.22,15.731,[],stone,{o:.113,depth:.122})
 // 높은 회색 측벽에는 상부 한 칸. 운동장 쪽은 낮은 측문이 접한다.
 for(const [j,lo,hi] of [[1,22.63,28.311],[7,-28.924,-21.242]]){
  const hole=j===1?[[22.717,24.582,7.321,10.307,[8.629]]]:[[-22.879,-21.614,11.258,13.412,[12.473]]]
  if(j===1){
   bays(k,j,lo,hi,3.637,15.712,hole,granite,{o:.427,depth:.336,div:1})
   bays(k,j,24.686,hi,-.371,3.638,[],granite,{o:.427,depth:.336})
   k.box(j,23.626,.238,7.321,.064,1.306,.137,0x8d9293)
   k.box(j,22.574,.649,.171,.123,12.862,.133,0xa7a7a7,pole)
  }else bays(k,j,lo,hi,-.371,15.712,hole,granite,{o:.427,depth:.336})
  k.box(j,(lo+hi)/2,.216,15.649,hi-lo+.12,.137,.618,0xc6c8ca)
 }
 const approach=[ [k.rect(f,-3.977,4.493,.874,-2.355),.874],[k.rect(f,3.059,5.226,2.741,.842),.874] ]
 for(let i=0;i<5;i++){
  approach.push([k.rect(f,-3.875,3.081,1.253+i*.374,.869+i*.374),.72-.154*i])
  k.box(f,-.371,1.207+i*.374,.707-.154*i,6.852,.019,.046,0xb9b6a6)
 }
 cutSteps(k,approach,0xd2cfc6,0xb6b5af)
 const ramp=(s,t)=>[...k.edge(4).at(s,1.794),k.y0+t]
 // 서남 경사로 하단은 실물 아스팔트와 만나며 난간 끝까지 한 경사를 유지한다.
 const toe=level(...k.edge(4).at(14.85,1.794))-k.y0+.089
 walkSpan(ramp(14.85,toe),ramp(5.212,.875),1.846,[-1,1],.118,0xc2c0bb,true)
 for(let i=0;i<=27;i++){
  const s=5.251+i*.35,h=lerp(.875,toe,(s-5.212)/9.638)
  k.box(f,s,2.632,-.277,.354,h+.297,.116,0xbfbdb8)
  k.box(f,s,2.625,h+.138,.035,.791,.035,0x858b8d)
 }
 for(let i=0;i<=8;i++)k.box(f,3.092+i*.269,2.639,.867,.043,.972,.044,0x858b8d)
 k.box(f,4.154,2.639,1.798,2.178,.061,.06,0x939b9d)
 stacked.wall(k.rect(f,3.032,5.31,2.719,2.554),k.y0+.329,k.y0+1.869)
 for(const [u,v]of [[-3.89,-1.613],[-1.25,1.25],[1.613,3.89]]){
  k.box(f,(u+v)/2,-1.999,6.871,v-u,.056,.491,0xcccccb)
 }
 for(const s of [-3.977,-1.421,1.421,3.978])k.box(f,s,.244,11.887,.109,2.109,.163,0xbabebc)
 for(const side of [-1,1])k.box(f,side*2.716,.196,12.732,.069,1.144,.169,0xb3b9b7)
 for(let i=0;i<6;i++){
  const s=(i-2.5)*1.121
  k.box(f,s,-1.935,.949,1.034,1.106,.019,i===0||i===5?0x87a599:0x668c83)
  k.box(f,s,-1.916,2.053,1.039,.034,.026,0xa3b9b4)
 }
 // 운동장 쪽. W19K·W20K의 서남 단일 쌍문과 W17K의 두 쌍문을 분리한다.
 const nearHall=-16.252,sideDoor=23.661
 const set=(s,o,y)=>[...k.edge(1).at(s,o),k.y0+y]
 function locker(s,o,h,w){
  k.box(1,s,o,h,w,.825,.242,0xbfc2c0)
  k.box(1,s,o+.131,h+.072,w-.137,.685,.054,0x353a3d)
  for(let i=0;i<8;i++)k.box(1,s,o+.177,h+.112+.079*i,w-.14,.043,.093,0x848785)
 }
 // 기둥마다 돌출된 판석과 후퇴한 창턱. 서남 세 줄 아래쪽은 루버가 달린 환기구다.
 const slot=.386,slotStone=facingPanels(0xb7b9bb,1.033,.584,0x969996)
 for(const [j,left,right] of [[1,-21.721,22.626],[7,-21.286,22.411]]){
  const count=11,w=(right-left)/(count+1),mid=(left+right)/2
  const slots=Array.from({length:count},(_,i)=>left+(i+1)*w)
  const holes=[]
  for(const [i,s] of slots.entries()){
   const court=j===1
   if(!court||i<7||i===10)holes.push([s-slot,s+slot,7.285,10.348,[8.111]])
   if(court&&i>=2&&(i<7||i===10))holes.push([s-slot,s+slot,1.893,3.558,[2.811]])
   if(court&&i>=7&&i<10)locker(s,.405,.106,1.134)
  }
  bays(k,j,left,right,-.32,13.167,holes,slotStone,{o:.295,depth:.244,div:1})
  for(const [a,b,y,t,[q]]of holes){
   const u=(a+b)/2
   k.box(j,u,.178,q-.031,b-a,.061,.066,0x797f85)
   k.box(j,u,.211,y-.087,b-a+.081,.071,.251,0x999a95)
   k.box(j,u,.223,t,b-a+.006,.054,.218,0x575a5d)
  }
  for(let i=0;i<=count;i++){
   const a=i?slots[i-1]+.375:left,b=i<count?slots[i]-.375:right
   let runs=[[a,b,-.318,13.094]]
   if(j===1){
    // 기둥과 개구부 경계를 따로 잡아 문짝과 경사로가 돌벽 속으로 묻히지 않게 한다.
    const u=nearHall-2.397,v=nearHall+2.397
    if(a<v&&b>u){
     runs=[[Math.max(a,u),Math.min(b,v),3.64,13.094]]
     if(a<u)runs.push([a,u,-.32,13.094])
     if(b>v)runs.push([v,b,-.32,13.094])
    }
   }
   for(const [x,z,y,h]of runs)if(z-x>.033)bays(k,j,x,z,y,h,[],stone,{o:.823,depth:.616})
   if(j===7&&i%3===1&&i<count)downpipe(k,j,(a+b)/2-.291,13.058,.916,0xc6c9ca)
  }
  k.box(j,mid,.403,12.934,right-left+.462,.523,1.017,0xa7a9ae)
  for(let i=0;i<95;i++){
   const u=left+.213+i*(right-left)/95
   k.box(j,u,.954,12.925,.038,.508,.103,0x69717a)
   k.box(j,u,.487,12.895,.019,.049,.864,0x737678)
  }
  k.box(j,mid,.574,13.416,right-left+.587,.116,.988,0xb3b8bc)
  k.box(j,mid,.944,12.886,right-left+.525,.075,.213,0x62656a)
  // 얇은 지붕 끝을 돌아가는 반원형 물받이와 접은 세로 이음.
  for(let i=0;i<4;i++){
   const a=Math.PI*(i+.5)/4
   k.box(j,mid,1.024+.103*Math.cos(a),13.391-.105*Math.sin(a),right-left+.533,.065,.084,0xb7b9b9)
  }
 }
 const drain=(s,low=false)=>{
  const light=0xb9bec2
  k.box(1,s,.925,.562,.133,12.769,.133,light,pole)
  for(let i=0;i<6;i++)k.box(1,s,.928,.978+i*2.037,.153,.061,.154,0x82888d,pole)
  tie(k,1,[s,.928,.602],[s,1.082,.337],.133,light)
  k.box(1,s,1.122,.272,.147,.143,.198,0x979c9f)
  k.box(1,s,1.218,.293,.091,.098,.017,0x404643)
  k.box(1,s,.931,12.663,.234,.265,.184,0xb1b5bd)
  if(low){
   k.box(1,s+.161,.917,-.121,.144,4.76,.178,0xbbc0c3)
   k.box(1,s+.138,.973,4.459,.211,.209,.173,0xc3c9c6)
  }
 }
 for(const u of [-20.142,-12.496,-5.091,5.992,13.376,20.996])drain(u,u===5.992||u===20.996)
 for(const s of [-13.892,21.431]){
  k.box(1,s,.941,.53,.335,.157,.311,0xb4b6b3)
  k.box(1,s,1.1,.519,.232,.09,.071,0x4a5053)
 }
 for(const [j,lo,hi]of [[1,-28.27,-21.712],[7,22.424,28.91]]){
  bays(k,j,lo,hi,-.347,12.047,[],stone,{o:.31,depth:.287})
 }
 // 무용관 너머로 보이는 평지붕 단부의 창. 나무에 가려진 서북부는 개구부의 수를 늘리지 않는다.
 const high=[[-14.016,-12.049,1.17,3.788,[2.329]],[3.041,6.987,6.815,9.782,[7.89]],[8.137,9.625,4.131,9.782,[6.643,7.89]],[12.239,13.958,4.162,9.782,[6.643,7.89]]]
 bays(k,0,-15.262,15.271,-.265,12.068,high,stone,{o:.367,depth:.329,div:1})
 for(const x of [4.303,5.653])k.box(0,x,.161,6.815,.054,2.967,.12,0x637073)
 for(const x of [-11.117,1.101,14.371])downpipe(k,0,x,11.277,.432,0xa7adb0)
 // 동쪽은 외쪽 표지석, 네 짝 유리와 우측 무단차 동선, 서쪽은 고창 아래 단독 출입구다.
 for(const east of [true,false]){
  const a=east?nearHall:sideDoor,top=east?.705:.795
  const width=east?4.66:1.873,cover=east?9.47:5.969,depth=east?3.142:2.733
  const center=east?a:a+.403
  k.box(1,center,depth*.503,3.684,cover,.736,depth+.062,0x484649)
  k.box(1,center,depth+.066,3.661,cover+.022,.797,.107,0x3b3a3b)
  k.box(1,center,depth*.508,3.647,cover-.198,.052,depth-.089,0xb3b0a4)
  const n=east?11:7
  for(let i=1;i<n;i++)k.box(1,center+cover*(i/n-.5),depth+.126,3.682,.024,.75,.031,0x646569)
  for(const t of [-.316,0,.316])k.box(1,center+t*cover,depth*.68,3.626,.218,.049,.22,0xf0ead6,pole)
  const edge=center-cover/2+.346
  k.box(1,edge,depth-.142,3.526,.135,.162,.171,0x343731)
  for(const s of [-.154,.154]){
   tie(k,1,[edge,depth-.1,3.587],[edge+s,depth+.029,3.453],.038,0x383836)
   k.box(1,edge+s,depth+.085,3.362,.097,.094,.221,0x33332f)
  }
  const off=east?.358:.121
  k.door(1,a,off,{y:top,w:width,h:2.862,head:2.197,trim:0x96948c,pairs:east?2:1,canopy:0,main:false,path:0})
  k.box(1,a,off+.387,top+2.186,width+.055,.067,.101,0xb4afa2)
  for(const side of [-1,1]){
   k.box(1,a+side*width*.253,off+.361,top+2.248,.077,.604,.113,0xaaa99e)
   k.box(1,a+side*width*.478,.982,3.304,.132,.202,.346,0xc3bdae)
  }
  const x0=a-(east?3.349:2.05),x1=a+(east?3.028:1.985),d=east?1.734:1.652
  const stair=[[k.rect(1,x0,x1,d,.317),top]]
  const g=level(...k.edge(1).at(a,d+1.382))-k.y0+.139
  for(let i=1;i<=4;i++){
   const y=lerp(top,g,i/5)
   stair.push([k.rect(1,x0,x1,d+i*.344,d+(i-1)*.344),y])
   k.box(1,(x0+x1)/2,d+i*.344-.034,y+.004,x1-x0-.147,.009,.058,0x88837d)
  }
  cutSteps(k,stair,0xb1a79b,0x8e857b)
  k.box(1,a,.986,top+.002,width*.876,.022,.665,0x434948)
  const side=east?1:-1,s=side>0?x1+.55:x0-.54
  k.box(1,s,1.876,-.254,1.103,1.159,2.554,0xd3d2cd)
  k.box(1,s,1.872,.911,.937,.038,2.326,east?0x474e3c:0x665f51)
  stacked.wall(k.rect(1,s-.534,s+.534,3.133,.617),k.y0-.291,k.y0+.92)
  if(!east)continue
  k.box(1,s,2.657,.934,1.437,.931,.347,0x253454)
  k.box(1,s,2.85,1.008,1.176,.783,.071,0xe0dfd9)
  k.sign(1,s+.225,2.891,1.432,'체육관',.182,'#26375c',k.p,.627)
  k.box(1,s-.029,2.897,1.219,.855,.017,.008,0x8c9191)
  for(const u of [-.127,-.203,-.294,-.37])k.box(1,s+u,2.896,1.484,.019,.137,.008,0x777e89)
  const v=1.624,l=x0-4.061,h=level(...k.edge(1).at(l,v))-k.y0+.133
  // 2024.06과 2025.04에 모두 보이는 높이 차. 왼쪽에서 오른쪽으로 내려가 거치대 뒤를 지난다.
  cutSteps(k,[[k.rect(1,x0-.11,x0+.021,2.295,.857),top],[k.rect(1,x0,x0+.636,2.295,1.727),top]],0xb8afa3,0xb0a699)
  walkSpan(set(l,v,h),set(x0-.089,v,top),1.356,[-1,1],.103,0xc1bcb5,true)
  for(let i=0;i<9;i++){
   const u=lerp(l,x0-.09,i/8),y=lerp(h,top,i/8)
   k.box(1,u,2.278,-.174,.497,y+.261,.153,0xc9c9c5)
   k.box(1,u,2.277,y+.081,.042,.844,.041,0x777e7c)
  }
  k.box(1,l-.214,.53,.951,.651,.378,.045,0x324471)
  k.box(1,l-.214,.569,.997,.613,.314,.031,0xd1d4d1)
  k.box(1,l-.214,.53,.043,.036,.93,.051,rail)
  k.box(1,l-.763,.516,.037,.111,.811,.111,0x828282,pole)
  k.box(1,l-.763,.517,.853,.186,.071,.184,0xa1a29e,pole)
  for(let j=0;j<18;j++)k.box(1,lerp(x0+.503,x1-.506,j/17),1.509,top+.003,.277,.019,.271,0xcaa34b)
 }
 // 경사로 앞 바퀴 고정 고리. 차량이나 이동식 자전거는 넣지 않는다.
 for(let i=0;i<7;i++){
  const a=-20.356-i*.539
  for(const b of [2.734,3.284])k.box(1,a,b,0,.048,.756,.048,0x615d53,pole)
  k.box(1,a,3.009,.735,.048,.049,.586,0x77746b)
  k.box(1,a,3.009,.164,.132,.046,.612,0x716754)
 }
 for(const v of [2.733,3.27])k.box(1,-21.963,v,.11,3.442,.096,.09,0x847b66)
 stacked.wall(k.rect(1,-23.667,-20.265,3.298,2.692),k.y0-.248,k.y0+.822)
 const bushesAt=[[-11.334,2.197,1.73],[-8.916,2.047,1.92],[-5.998,1.782,1.631],[-2.334,2.239,1.753],[.378,1.851,1.924],[4.041,1.676,1.916],[7.693,2.152,1.648],[10.904,1.742,2.077],[14.49,2.123,1.83],[17.534,1.888,1.969]]
 // 7 N0·W18N·W20N. 줄기와 바깥 잎은 좌표별 수목 원장에 둔다. 안쪽은 짙고 낮은 가지가 조금씩 갈라진다.
 for(const [s,y,w]of bushesAt){
  const h=y+1.517,r=w*.467,base=level(...k.edge(1).at(s,1.972))-k.y0
  k.box(1,s,1.972,base+h*.617-r*.51,r,r*1.023,r*.942,0x345132,ball)
  for(let i=0;i<4;i++){
   const t=i*Math.PI/2+s
   k.box(1,s+Math.sin(t)*r*.593,1.972+Math.cos(t)*r*.614,base+h*.546-r*.206+.151*Math.sin(i*3.612),r*.542,r*.49,r*.509,i%2?0x3d6038:0x48603d,ball)
  }
 }
 land.extra.push(()=>{
  // 7·8 K2와 7 N2. 교외 주차장과 학교 사이에 수목 아래의 덤불이 보인다.
  // 옹벽 외부 단면은 학교 경계 밖이어서 교내 수림까지만 그린다.
  const rear=k.edge(1).at
  for(const [a,b,n,v]of [[-43.887,-37.518,4,34.224],[-33.634,-27.086,4,34.962],[-22.381,-17.582,3,35.688],[-13.207,-4.167,6,36.148],[-1.197,4.633,4,36.649],[8.213,20.438,7,36.852],[24.511,27.915,3,37.239]]){
   for(let j=0;j<n;j++){
    const t=lerp(a,b,j/(n-1)),d=v+.297*Math.sin(t*1.753)
    bushes.push([...rear(t,-d),1.23+.666*Math.cos(t)**2,1.96+.488*Math.sin(t*.934)**2,j%2?0x769861:0x7f995f])
   }
  }
  // W15N과 W23K에서 전면 경사로 양쪽에 남는 녹지 띠를 주차 마당과 나눈다.
  const paths=[k.rect(4,-7.238,15.891,5.493,-.071),k.rect(1,-28.092,-13.827,5.171,.03),k.rect(1,17.844,28.5,6.002,.041)]
  const covered=(x,z)=>paths.some(p=>inside(p,x,z))
  clearBeds(covered);land.paved.push(covered)
  for(const p of paths)asphaltPatch(p)
  // 전정한 나무 사이의 마른 흙과 길 쪽으로 둥근 관목. 잎 끝을 차도 경계 안으로 들인다.
  const face=k.edge(1).at
  for(const [s,L]of [[-9.713,2.216],[-6.512,2.014],[-.431,2.946],[5.49,2.578],[13.149,3.355]]){
   const bare=[[0,.676],[.28,.386],[.837,.495],[1,.873],[.789,1.424],[.518,1.318],[.27,1.654]]
   paving(bare.map(([a,b])=>face(s+L*(a-.5),b)),0x887655,.033)
  }
  for(const [s,r]of [[-11.942,.516],[-10.403,.43],[-8.989,.576],[-7.644,.392],[-5.941,.713],[-3.548,.478],[-1.287,.587],[.057,.498],[2.172,.452],[4.264,.481],[6.72,.638],[8.685,.504],[10.46,.527],[12.54,.642],[14.739,.59],[15.957,.422],[17.047,.637]]){
   const d=3.158+.045*Math.cos(s),[x,z]=face(s,d),g=level(x,z)
   part(x,g+r*.253,z,r*.884,r*.903,r*.867,s<1?0x455b37:0x4f6538,k.edge(1).r,ball)
   bushes.push([x,z,r*1.762,r*1.769,s<1?0x6b914c:0x75964c])
  }
  for(const [j,s,o,w]of [[1,nearHall,3.366,6.053],[4,-.367,3.017,6.792]]){
   const row=k.edge(j)
   ribbon([row.at(s-w/2,o),row.at(s+w/2,o)],.309,.186,0xdab650,model,false)
   for(let u=s-w/2;u<s+w/2;u+=.303)ribbon([row.at(u,o-.154),row.at(u,o+.154)],.017,.194,0xbb943a,model,false)
  }
  const q=k.edge(1).at
  // 체육관 동쪽 모서리. 청색 채움 없이 흰 픽토그램과 빗금 구역이 붙는다.
  const pad=k.rect(1,-27.887,-24.317,4.388,.29)
  paving(pad,0x616265,.18)
  ribbon(pad,.108,.195,0xf0eee2,model)
  for(let v=.46;v<4.12;v+=.588)ribbon([q(-25.345,v),q(-24.349,v+.283)],.091,.204,0xe8e7dd,model,false)
  ribbon([q(-25.345,.286),q(-25.345,4.384)],.092,.208,0xe8e7dd,model,false)
  const stripe=(pts,w=.106)=>ribbon(pts.map(([a,b])=>q(-26.511+a,2.249+b)),w,.211,pale,model,false)
  const [x,z]=q(-26.79,1.516)
  part(x,level(x,z)+.205,z,.329,.022,.329,pale,0,pole)
  stripe([[-.265,-.503],[-.114,.192],[.403,.192],[.708,.736],[.907,.655]],.136)
  stripe([[-.192,-.09],[.265,-.09]])
  stripe(Array.from({length:20},(_,i)=>[-.201+.612*Math.cos(.611+i*.246),.343+.612*Math.sin(.611+i*.246)]))
 })
}
designs[8]=k=>{
 k=painted(k)
 const W=E(k,1),L=2*E(k,2),edge=L/2-4.747
 const slab=facingPanels(0x989798,1.121,.531,0x686767),zinc=facingPanels(0x9fa6aa,.367,5.24,0x7d8589)
 const front=k.rect(1,-W,W,0,-4.754),hall=k.rect(1,-W,W,-4.749,-L)
 // 남동 전면에 문은 없고 낮은 석재 면과 연속 식재대가 이어진다. 지붕 상단은 7.2m.
 k.mass(front,0,4.371,'gray/blank',{roof:0x928f86,parapet:.106,autoRoof:false,cope:null})
 k.mass(hall,0,4.882,'cnHall/blank',{roof:0xc6cbd1,autoRoof:false,cope:null})
 k.gable(hall,1,4.924,2.275,0xe2e4e4,.355,0xc6cbca)
 k.box(1,0,-(L+4.749)*.5,7.158,.397,.095,L-4.126,0xe3e3e3)
 for(let i=0;i<40;i++){
  const o=-4.483-i*.621
  for(const side of [-1,1])tie(k,1,[0,o,7.201],[side*(W+.367),o,4.801],.04,0xb2b9bd)
 }
 // 뒤쪽 흰 세로 골강판과 두 쪽 처마 끝 덮개
 bays(k,3,-W-.172,W+.175,-.198,4.914,[],zinc,{o:.153,depth:.151})
 for(let i=0;i<18;i++){
  const s=-6.496+i*.763
  k.box(3,s,.173,-.155,.047,7.25-Math.abs(s)*.329,.068,0x9ca2a6)
 }
 for(const j of [1,3]){
  const o=j===1?-4.356:.32
  for(const side of [-1,1])k.brace(j,0,7.086,side*7.19,4.733,o,.244,0xc8cecf)
  k.box(j,0,o,6.942,.34,.269,.268,0xc8cecf)
 }
 // 06.3의 정면과 W24~27. 석판 아래 세 켜 반, 양끝에 쌍창 두 개씩, 중앙은 폭이 서로 다른 세 칸.
 const openings=[[-5.659,-4.339,1.763,3.058],[-3.669,-2.366,1.763,3.058],[-1.447,1.447,1.769,3.196],[2.366,3.669,1.763,3.058],[4.339,5.659,1.763,3.058]]
 bays(k,1,-W-.182,W+.18,-.298,4.328,openings,slab,{o:.282,depth:.258,div:1})
 for(const [a,b,lo,hi]of openings){
  const mid=(a+b)*.5
  const strips=mid?[a+.039,mid,b-.039]:[a+.039,-.686,.686,b-.039]
  for(let i=1;i<strips.length;i++){
   const main=!mid&&i===2,depth=main?.141:i%2?.091:.124
   glazing(k,1,strips[i-1],strips[i],[[lo+.043,hi-.049,0]],{o:depth,shade:main?.681:.427,frame:0x2b2c2f,pitch:2.012,wide:.066,deep:.077})
  }
  k.box(1,mid,.199,lo-.026,b-a+.074,.059,.223,0x868485)
  k.box(1,mid,.192,hi-.051,b-a+.062,.063,.221,0x3a3a3b)
 }
 k.box(1,0,.069,4.246,W*2+.496,.153,.577,0x383e40)
 for(let i=-6;i<=6;i++)k.box(1,1.079*i,.364,4.255,.015,.142,.042,0x252729)
 for(const [j,dir]of [[0,1],[2,-1]]){
  const u=dir>0?-L/2:-edge,v=dir>0?edge:L/2
  const ss=dir*(edge+2.367)
  bays(k,j,ss-2.415,ss+2.407,-.289,4.296,[],slab,{o:.183,depth:.165})
  k.box(j,ss,.035,4.287,4.967,.127,.479,0x343b40)
  // W27K와 H151~152K의 전단, 18.5의 27·29번 사진에서 덧댄 벽 뒤 창 두 곳이 이어진다.
  const holes=j===0?[[2.446,4.16,1.327,3.221]]:[[-8.872,-6.842,1.372,3.209],[6.632,8.624,1.376,3.213],[10.784,12.794,1.374,3.211]]
  bays(k,j,u,v,-.294,4.83,holes,zinc,{o:.166,depth:.139,div:1})
  for(const [a,b,lo,hi]of holes){
   const h=lo+.473*(hi-lo)
   glazing(k,j,a+.035,b-.035,[[lo+.035,h,0],[h,hi-.035,0,.817]],{o:.102,shade:.44,frame:0x41454a,pitch:2.107,wide:.051,deep:.079})
   k.box(j,(a+b)/2,.179,lo-.039,b-a+.147,.048,.168,0x767b7e)
  }
  for(let s=u+.157;s<v;s+=.386){
   if(holes.some(([a,b])=>s>=a-.025&&s<=b+.025)||j===0&&s>5.174&&s<8.652)continue
   k.box(j,s,.201,-.159,.047,4.824,.082,0x858d93)
  }
  k.box(j,(u+v)/2,.142,4.487,v-u+.797,.347,.529,0xa8aeb1)
  k.box(j,(u+v)/2,.172,4.456,v-u+.81,.053,.47,0x73787e)
  for(const a of [edge-.17,-L/2+.379])downpipe(k,j,a*dir,4.668,.325,0x858b8a)
 }
 // H151~152K, W21N. 본체의 박공과 처마 아래로 물매를 낮춘 덧지붕을 따로 접는다.
 const side=k.rect(2,-5.326,5.454,2.083,.022)
 k.mass(side,0,3.481,'cnHall/blank',{autoRoof:false,roof:0x858b8c,cope:null})
 solid.push(['무용관 공원 쪽 돌출부',0,side,[]])
 k.profile(2,-5.413,5.541,[[.082,3.424],[2.128,3.424],[2.128,3.516],[.082,3.954]],0x858a8d)
 k.profile(2,-5.507,5.635,[[.119,3.921],[2.335,3.454],[2.335,3.582],[.119,4.044]],0xb0b7ba)
 for(const j of [0,1,3]){
  const e=k.edge(j,side),n=Math.round(e.L/.399)
  k.box(j,0,.031,-.174,e.L+.073,3.631,.126,0x91979a,plain,side)
  for(let i=0;i<=n;i++){
   const s=e.L*(i/n-.5),h=j===0?3.493:3.717+.225*(j===1?1:-1)*(2*i/n-1)
   k.box(j,s,.121,-.118,.071,h+.079,.087,0xb2b6b8,plain,side)
  }
 }
 for(const s of [-5.449,5.566])tie(k,2,[s,.106,3.966],[s,2.341,3.493],.137,0x646b70)
 k.box(2,.064,2.289,3.396,11.213,.175,.116,0x777f82)
 for(let i=0;i<21;i++){
  const u=-5.426+.546*i
  tie(k,2,[u,.143,4.048],[u,2.317,3.591],.034,0x989ea7)
 }
 // 4월 역광에서도 보이는 금속 세로 이음과 짙은 받침, 은색 손잡이 한 쌍.
 const joint=-3.189
 for(const u of [-1.031,0,1.031])k.box(2,joint+u,2.253,-.053,.039,3.335,.032,0x494e51)
 k.box(2,joint,2.255,3.226,2.126,.051,.048,0x555b5c)
 for(const du of [-.196,.196]){
  k.box(2,joint+du,2.281,2.546,.104,.148,.078,0x45484b)
  k.box(2,joint+du,2.347,2.582,.11,.066,.099,0xc8c9c5)
 }
 downpipe(k,2,-6.026,4.619,.304,0x919899)
 tie(k,2,[-6.026,.304,.258],[-6.026,.535,.037],.139,0x879092)
 // 체육관 사이 보행로에서 들어가는 낮은 옆문과 인방
 const door=6.934,ground=level(...k.edge(0).at(door,.56))-k.y0
 k.door(0,door,.197,{y:ground+.165,w:2.767,h:2.702,canopy:0,trim:0x4c5252,path:0,approach:2.149})
 k.box(0,door,.406,ground+2.918,3.346,.232,.679,0x40454a)
 downpipe(k,0,5.124,4.597,.295,0x767a7c)
 k.box(0,door,.627,ground+2.91,3.338,.037,.246,0x272b30)
 for(const u of [-1.474,1.474])k.box(0,door+u,.274,-.204,.147,ground+3.273,.336,0x566165)
 // 짙은 회색 절판 지붕과 금색 명판
 for(const side of [-1,1]){
  const u=side*1.853
  k.box(1,u,.584,-.246,.835,3.704,.756,0x3c3d3d)
  for(let i=0;i<6;i++)k.box(1,u,.949,-.034+i*.558,.826,.548,.077,0x4e5050)
 }
 k.box(1,0,.67,3.339,5.974,.672,1.836,0x383c3c)
 for(let i=0;i<6;i++)k.box(1,(i-2.5)*.992,1.587,3.344,.983,.684,.127,0x515558)
 for(let i=0;i<12;i++)k.box(1,0,.308+.11*i,3.316,5.93,.032,.099,0x44484a)
 const plate=[[-2.168,3.981],[0,4.527],[2.168,3.981],[2.168,4.864],[0,5.511],[-2.168,4.864]]
 k.profile(0,L/2-1.493,L/2+1.249,plate.map(([s,y])=>[-W+s,y]),0x525759)
 for(const s of [-1.446,-.723,0,.723,1.446])k.box(1,s,1.253,4.548-.253*Math.abs(s),.017,.945-.043*Math.abs(s),.022,0x2f3336)
 // 학교 등록명은 무용관, 출입로에서 읽히는 금속 글자는 무용실이다.
 for(const [o,c] of [[1.661,0x433226],[1.701,0xecd094]]){
  const sign=k.edge(1).sign
  const bar=(x,y,w,h)=>k.box(1,sign*x*.609,o,3.687+y*.53-h*.27,w*.536,h*.539,.051,c)
  const ring=(x,y)=>{for(let i=0;i<16;i++){
   const t=Math.PI*i/8,u=t+Math.PI/8
   k.brace(1,sign*(x+.155*Math.cos(t)),3.687+y*.53+.097*Math.sin(t),sign*(x+.155*Math.cos(u)),3.687+y*.53+.097*Math.sin(u),o,.032,c)
  }}
  for(const y of [.04,.31])bar(-.9,y,.51,.065)
  for(const x of [-1.12,-.68])bar(x,.18,.067,.29)
  bar(-.9,-.11,.71,.067);bar(-.9,-.24,.07,.29)
  ring(0,.271);ring(0,-.27)
  for(const x of [-.115,.115])bar(x,.06,.06,.15)
  bar(0,-.024,.71,.063)

  const stroke=(x,y,a,b)=>k.brace(1,sign*x*.609,3.687+y*.53,sign*a*.609,3.687+b*.53,o,.038,c)
  stroke(.812,.354,.623,.028);stroke(.809,.247,1.028,.039)
  bar(1.15,.177,.065,.444)
  bar(.944,-.089,.486,.056);bar(1.151,-.16,.057,.191)
  bar(.933,-.216,.485,.057);bar(.711,-.314,.059,.218);bar(.934,-.389,.49,.055)
 }
 const at=k.edge(0).at
 land.extra.push(()=>{
  const way=k.rect(0,-12.788,18.382,2.966,.024),strip=k.rect(1,-W-.221,W+.22,2.372,.02)
  const clear=(x,z)=>inside(way,x,z)||inside(strip,x,z)
  clearBeds(clear);land.paved.push(clear)
  paving(way,0xbebcb7,.144)
  for(let s=-12.458;s<18.295;s+=.716)ribbon([at(s,.05),at(s,2.949)],.019,.151,0x969592,model,false)
  for(let d=.752;d<2.96;d+=.742)ribbon([at(-12.735,d),at(18.365,d)],.018,.152,0x969592,model,false)
  ribbon([at(4.991,2.856),at(18.17,2.856)],.087,.161,0xd4b239,model,false)
  // W22K와 W27K. 수직 돌막이 양쪽에 통과 폭이 남고, 건물에 붙은 쪽에는 관목이 있다.
  const [bx,bz]=at(17.869,1.144),bottom=level(bx,bz)
  part(bx,bottom+.083,bz,.373,.487,.325,0x868888,k.edge(0).r,plain)
  part(bx,bottom+.546,bz,.391,.042,.341,0xb8b7b3,k.edge(0).r,plain)
  stacked.wall(k.rect(0,17.588,18.15,1.39,.898),bottom-.026,bottom+.588)
  stacked.wall(k.rect(1,-W-.142,W+.142,2.341,-.037),k.y0-1.114,k.y0+.818)
  const [ax,az]=at(12.411,1.375)
  part(ax,level(ax,az)+.157,az,.558,.013,.558,0x747677,0,pole)
  part(ax,level(ax,az)+.17,az,.484,.016,.484,0x898989,0,pole)
  for(let i=0;i<12;i++){
   const r=i*Math.PI/6,[u,v]=at(12.411+.168*Math.cos(r),1.375+.168*Math.sin(r))
   part(u,level(ax,az)+.186,v,.064,.006,.024,0x4c5051,k.edge(0).r+Math.PI*.5-r,plain)
  }
  const line=k.edge(1).at
  paving(strip,0x655f51,.137)
  ribbon([line(-W-.184,.109),line(-W-.17,2.313),line(W-.169,2.313),line(W+.173,2.015),line(W+.176,.068)],.151,.209,0xc8c7bd,model,false)
  for(let i=0;i<34;i++){
   const x=-W+.235+i*.396
   for(const [j,o]of [.793,1.278,1.747].entries()){
    const [u,v]=line(x,o+.041*Math.sin(i*9+j))
    bushes.push([u,v,.456+.147*Math.sin(i*2.116+j)**2,.822+j*.023,[0xadb884,0xb8c283,0xa9b577][(i+j)%3]])
   }
  }
 })
 land.extra.push(()=>{
  // I030·Z11~12K. 금속틀 안에 세 개의 어두운 물체가 얇은 줄로 매달려 있다.
  const x=-153.231,z=-92.097,y=level(x,z),g=gateFrame(x,z,.6564)
  standFoot(g,0,0,1.252,.913,2.336)
  g.put(0,0,-.256,1.252,.622,.913,0x797c7a)
  g.put(0,0,.36,1.258,.047,.924,0xb3afa2)
  g.put(0,0,.408,1.116,.018,.81,0xbeb8a7)
  const glass=new T.Mesh(new T.BoxGeometry(1.152,1.889,.853),new T.MeshStandardMaterial({color:0x93b8ab,transparent:true,opacity:.184,metalness:.217,roughness:.158,depthWrite:false}))
  glass.position.set(x,y+1.362,z)
  glass.rotation.y=g.r;model.add(glass)
  for(const u of [-.58,.58])for(const v of [-.431,.431]){
   g.put(u,v,.396,.033,1.93,.033,0xb7bcaf)
   g.put(u*.835,v*.727,.417,.039,1.899,.047,0x5f5144)
   for(let i=0;i<10;i++)g.put(u*.835,v*.727,.442+i*.191,.063,.029,.061,0x7c7361)
  }
  for(const h of [2.292,.396])g.put(0,0,h,1.228,.044,.918,0xbebfb0)
  for(let i=0;i<9;i++)g.bar([-.497,.127,.521+.193*i],[.497,.127,.527+.193*i],.007,0x766858)
  const keep=seed
  for(const [i,h]of [.727,1.312,1.891].entries()){
   const u=.072-.029*i
   const [a,b]=g.at(u,.026)
   stone(a,y+h,b,.325,.248,.285,[0x75624f,0x514b47,0x514137][i],i*1.21)
   g.bar([u-.13,.029,h-.036],[u+.127,.029,h-.038],.018,0x413c34)
  }
  g.put(.988,-.073,.017,.093,.193,.092,0x6c736e,pole)
  g.put(.988,-.073,.207,.161,.039,.161,0xb7b5ac,pole)
  // 펼쳐 놓은 책의 두 면은 회색 돌이다. 판독되지 않은 문구는 새기지 않는다.
  const book=gateFrame(-154.569,-105.173,.811)
  standFoot(book,0,0,2.624,1.529,1.95)
  for(const [w,h,d,low,c]of [[2.624,.362,1.529,-.093,0x696866],[2.437,.184,1.391,.265,0xb5b3aa],[2.381,.074,1.246,.441,0x878780],[2.063,.096,1.088,.512,0xb3afa9]])book.put(0,0,low,w,h,d,c)
  for(const dir of [-1,1]){
   book.put(.521*dir,-.097,.584,1.058,1.349,.376,0x91918c,plain,dir*.116)
   book.put(.511*dir,.071,.608,1.016,1.312,.185,0xb5b5b0,plain,dir*.116)
   book.put(.512*dir,.162,.61,.975,1.267,.028,0xbdbdb7,plain,dir*.116)
   for(let n=0;n<4;n++)book.put(dir*(.981+n*.014),-.115+.046*n,.667,.071,1.201,.039,0x999b99)
   for(let i=0;i<3;i++)petals.push([...book.at(dir*1.657,-.723+i*.666),.784+i*.076,1.61,[0xe762a3,0xe682ae,0xe760a4][i]])
  }
  book.put(0,.225,.602,.056,1.294,.063,0x77736e)
  book.put(0,.697,.31,1.032,.136,.04,0x5c5950)
  // C63·Z10~12K·Z26N. 굴뚝 위치는 항공 영상에서 숲 사이의 작은 상단을 기준으로 잡았다.
  // 상·하부 폭과 높이, 교목 뒤 가려진 두 면의 이음은 추정이다.
  const tower=gateFrame(-170.419,-108.476,-.7912),base=tower.y0
  const mat=mixedBrick('옛굴뚝',['#8c563f','#744533','#985d41','#9c6850','#93593e','#a46b48','#82533d','#ac754f','#886048','#7f4f36'],'#af9683')
  const points=[],uv=[]
  for(let i=0;i<4;i++){
   const r=i*Math.PI/2,c=Math.cos(r),s=Math.sin(r)
   const pt=(u,h,b)=>{const [x,z]=tower.at(c*u*b+s*b,c*b-s*u*b);return [x,base+h,z]}
   for(const [a,b,l,h]of [[1.109,.751,-.641,13.874],[.751,.86,13.874,13.973],[.86,.86,13.973,14.347]]){
    const A=pt(-1,l,a),B=pt(1,l,a),C=pt(1,h,b),D=pt(-1,h,b)
    points.push(...A,...B,...C,...A,...C,...D)
    uv.push(-a,l,a,l,b,h,-a,l,b,h,-b,h)
   }
  }
  const gr=new T.BufferGeometry()
  gr.setAttribute('position',new T.Float32BufferAttribute(points,3));gr.setAttribute('uv',new T.Float32BufferAttribute(uv,2));gr.computeVertexNormals()
  const brick=new T.Mesh(gr,mat)
  brick.castShadow=brick.receiveShadow=true;model.add(brick)
  solid.push(['무용관 뒤 굴뚝',0,[tower.at(-1.095,-1.095),tower.at(1.095,-1.095),tower.at(1.095,1.095),tower.at(-1.095,1.095)],[]])
  tower.put(0,0,14.249,1.623,.068,1.627,0x32291f)
  for(const k of [-1,1]){
   tower.put(.791*k,0,14.312,.214,.104,1.792,0x6d5445)
   tower.put(0,.791*k,14.312,1.403,.104,.214,0x735543)
  }
  for(let i=0;i<6;i++)tower.put((i-2.5)*.209,0,14.314,.018,.019,1.413,0x3c3730)
  const plate=gateFrame(-168.697,-107.271,.912)
  standFoot(plate,0,0,1.991,1.302,1.124)
  stone(-168.697,plate.y0+.478,-107.271,2.422,1.355,1.433,0x817769,.885)
  plate.put(.348,.611,.594,.479,.371,.336,0x505252)
  // 두 답사 사진에서 확인되는 앞부분이다. 조경석의 실제 뒷면 형상은 확인되지 않는다.
  noticeFace(plate,.348,.782,.779,.465,.359,(c,W,H)=>{
   c.fillStyle='#484f54';c.fillRect(0,0,W,H)
   c.fillStyle='#c3b699';c.textBaseline='middle';c.textAlign='left'
   c.font='500 '+Math.round(H*.092)+'px "Apple SD Gothic Neo",sans-serif'
   c.fillText('이 굴뚝은 춘천사범학교',W*.157,H*.146,W*.764)
   c.fillText('기숙사 식당에 있었던 것이',W*.09,H*.252,W*.834)
   c.fillText('다.',W*.09,H*.359)
   c.fillStyle='#968d80'
   for(let i=2;i<8;i++){
    for(let j=i===2?2:0;j<(i===7?5:12);j++){
     c.fillRect(W*(.094+.069*j),H*(.351+(i-2)*.106),W*.047,H*.014)
    }
   }
  })
  seed=keep
  // 유리함 뒤 폭이 좁은 침엽수와 책 옆 가는 활엽수는 서로 다른 자리다.
  pine(-159.523,-90.776,3.149,1.17)
  for(let i=0;i<3;i++){
   const t=.735+i*2.094
   const x=-156.145,z=-99.203
   const a=x+1.161*Math.cos(t),b=z+1.161*Math.sin(t)
   cnueTube([a,level(a,b)-.036,b],[x+.116*Math.cos(t),level(x,z)+1.748,z+.116*Math.sin(t)],.064,0xb29361)
  }
  for(let i=0;i<14;i++)bushes.push([-151.159+.168*i,-90.644-.621*i,.502+.068*Math.cos(i),1.023,0xb4ca8b])
 })

}
designs[9]=k=>{
 k=painted(k)
 // 2026년 10월 해체폐기물 과업지시서는 철거 완료 자료가 아니다. 사진이 있는 마지막 상태를 보존한다.
 const H=7.26,green=0xb0dad6,sill=0xb8dcda,band=0x8d4938,steel=0x615e5c
 const mint=facingPanels(0xaed9d5,1.84,.681,0x94c3be)
 k.mass(k.p,0,H-.09,'white/blank',{roof:0xe0e2dd,autoRoof:false,cope:null})
 // 모서리 유리문 오른쪽의 남향 창은 위아래 너비가 다르다. 1층은 촘촘한 방범창, 2층은 두 짝의 어두운 창.
 const grille=(j,a,b,lo,hi,n=Math.round((b-a)/.205))=>{
  for(let i=0;i<=n;i++)k.box(j,lerp(a,b,i/n),.359,lo,.027,hi-lo,.044,0x545452)
  for(const y of hi-lo>1.44?[lo,lo+(hi-lo)*.309,lo+(hi-lo)*.693,hi-.027]:[lo,hi-.027])k.box(j,(a+b)*.5,.371,y,b-a,.035,.046,0x635e58)
 }
 const downstairs=[[-14.169,-12.195],[-11.684,-8.331],[-6.968,-3.602],[-3.157,.188],[1.664,4.982],[5.481,8.852],[10.182,13.572],[14.021,17.413],[18.081,20.182]]
 const upstairs=[[-14.137,-12.143],[-11.657,-9.528],[-5.738,-3.571],[-3.147,-.948],[2.808,5.009],[5.463,7.627],[11.329,13.565],[14.041,16.194],[18.211,20.166]]
 const south=[...downstairs.map(([a,b])=>[a,b,1.052,3.106,[2.432]]),...upstairs.map(([a,b])=>[a,b,4.916,6.414])]
 bays(k,1,-20.761,20.949,-.32,7.024,south,mint,{o:.327,depth:.281})
 for(const [a,b]of downstairs){
  grille(1,a,b,1.054,3.107)
  k.box(1,(a+b)/2,.351,1.018,b-a+.045,.045,.172,0x76807e)
 }
 for(const [a,b]of upstairs){
  glazing(k,1,a+.04,b-.04,[[4.95,6.374,0]],{shade:.582,pitch:(b-a)/2,o:.154,frame:0x313437})
 }
 // 서측 날개의 옆면은 셔터와 높은 가로창, 남쪽 끝은 가로창과 실외기만 남는다.
 const westNarrow={
  0:[[-2.916,-.149,5.739,6.333],[.248,2.146,5.74,6.333],[.719,2.876,2.244,2.839]],
  // W30N과 H145N에서 같은 두 환기구와 기둥을 잇고, 좌측의 짧은 하부 창 다음에는 쌍문을 남긴다.
  6:[[-10.24,-9.112,2.361,2.931],[-4.122,-2.994,2.347,2.926],[-2.514,.147,2.338,2.945],[1.976,4.689,2.331,2.946],[5.731,8.441,2.337,2.94],
   [-10.321,-8.888,5.673,6.411],[-8.103,-6.546,5.763,6.363],[-4.119,-2.992,5.748,6.348],[-2.518,.166,5.757,6.351],[1.971,4.693,5.751,6.358],[5.725,8.422,5.739,6.352]],
  7:[[-2.386,2.903,5.702,6.359],[-2.39,2.717,2.332,2.92]]
 }
 for(const j of [0,6,7]){
  const w=E(k,j)
  bays(k,j,-w-.152,w+.172,-.305,7.081,westNarrow[j],mint,{o:.314,depth:.265,div:1})
  for(const [a,b,lo,hi] of westNarrow[j]){
   if(lo>4||j===7)grille(j,a,b,lo,hi)
   else glazing(k,j,a+.024,b-.024,[[lo+.019,hi-.025,0]],{o:.171,shade:.354,frame:0x322e2a,pitch:.847,wide:.041})
  }
 }
 for(const t of [-11.361,-8.815,-6.341,-2.778,1.274,5.217,10.876])k.box(6,t,.486,-.297,.306,7.298,.419,green)
 for(const x of [-9.114,-3.531,-.112,4.273]){
  k.box(6,x,.191,5.871,.371,.376,.071,0x747774,plain)
  k.box(6,x,.244,5.899,.301,.312,.041,0x4c4d49,plain)
  for(let i=-2;i<=2;i++)k.box(6,x,.269,6.036+.053*i,.309,.024,.021,0x99968a)
 }
 for(const y of [4.336,4.408])k.box(6,1.959,.421,y,12.074,.027,.043,0x97968e)
 for(const a of [-1.723,3.171])k.box(6,a,.379,4.609,.071,.072,.058,0x4b4842,ball)
 for(const t of [-11.882,-3.419,5.242,13.821,20.344])k.box(1,t,.435,4.033,.432,2.886,.347,green)
 k.box(1,20.503,.654,3.247,.625,.831,.887,green)
 for(const u of [-19.292,-10.174,-1.483,7.331,16.069]){
  k.box(1,u,.344,4.268,.109,.096,.142,0x6e7271)
  k.box(1,u,.411,4.294,.063,.064,.053,0x353737,ball)
 }
 k.box(0,-.001,.412,4.003,.32,2.931,.337,green)
 for(const u of [-4.31,3.823])k.box(7,u,.442,-.131,.364,7.069,.467,green)
 const recess=-1.289
 k.box(0,recess,.384,-.147,2.654,2.833,.127,0x727675)
 k.box(0,recess,.457,.12,2.491,2.511,.067,0xccc8c2)
 for(let i=0;i<29;i++)k.box(0,recess,.491,.138+i*.085,2.47,.015,.021,0xa5a3a2)
 // 북쪽 주차열에 면한 긴 무창 구간과 떨어진 세 줄
 const north=[]
 for(const [a,w]of [[-11.878,2.52],[-1.175,2.548],[14.038,1.529]]){
  north.push([a-w/2,a+w/2,1.082,2.687,[2.096]],[a-w/2,a+w/2,4.879,6.32])
 }
 bays(k,3,-E(k,3)-.232,E(k,3)+.166,-.228,7.011,north,mint,{o:.297,depth:.261})
 for(const u of [-15.362,-9.045,-3.082,3.042,9.041])k.box(3,u,.356,-.146,.312,7.189,.198,green)
 for(const [a,b,lo,hi] of north)glazing(k,3,a+.057,b-.057,[[lo+.055,hi-.061,0]],{o:.131,pitch:(b-a)/2,wide:.062,frame:0x333737,shade:.514})
 for(const u of [-8.947,-2.789,8.572])downpipe(k,3,u,7.016,.477,0x716764)
 bays(k,4,-2.384,2.31,-.355,7.038,[],mint,{o:.233,depth:.189})
 // 북쪽 짧은 날개는 동쪽 끝 두 줄의 세로창, 중앙 계단참과 상하 환기창이 다른 높이에 놓인다.
 const back=[]
 for(const s of [-8.871,-6.833]){
  back.push([s-.391,s+.391,1.272,2.997],[s-.391,s+.391,4.817,6.514])
 }
 back.push([-5.312,-3.277,3.405,5.037,[4.428]],[-5.53,-4.95,1.009,1.84],[-3.811,-3.23,1.009,1.84])
 for(const q of [-.741,2.078,5.016])back.push([q-.872,q+.872,2.351,2.911],[q-.872,q+.872,5.697,6.322])
 bays(k,5,-9.81,9.908,-.311,7.066,back,mint,{o:.327,depth:.271,div:1})
 for(const row of back)if(row[3]-row[2]<.73)grille(5,...row)
 // 옥상과 하얀 띠, 낮은 난간 기둥 및 간살. 옥탑은 항공에서 보이는 회색 단일 박공이다.
 for(const j of [0,1,2,3,4,5,6,7]){
  const w=E(k,j),extra=[3,4,5,6,7].includes(j)?.61:.427
  k.box(j,0,.319,6.896,w*2+extra*2,.417,.995,sill)
  const n=Math.ceil(2*w/2.027),step=(2*w+1.018)/n
  for(let i=0;i<=n;i++){
   const a=i*step-w-.509
   k.box(j,a,.496,7.303,.056,.866,.061,steel)
   if(i<n)for(let h=1;h<=8;h++)k.box(j,a+step*h/9,.496,7.372,.021,.561,.021,0x7b7a75)
  }
  for(const h of [7.363,7.921,8.133])k.box(j,0,.496,h,2*w+1.086,.052,.059,0x74746f)
 }
 for(const j of [0,1,3,6,7]){
  const w=E(k,j),o=j===1||j===0?.802:.656
  k.box(j,0,o*.492,3.495,w*2+1.006,.514,o+.398,band)
  k.box(j,0,o+.199,3.471,w*2+1.16,.584,.093,band)
  k.box(j,0,o+.174,3.446,w*2+1.164,.037,.179,0x793d32)
 }
 const house=k.rect(5,-9.083,1.193,-.341,-9.277)
 k.mass(house,H-.139,9.712,'cnHall/blank',{roof:0xb6b8b8,cope:null,autoRoof:false})
 k.gable(house,1,9.756,.998,0x8d9192,.237,0xb8bcb9)
 for(const s of [-1,1])k.brace(5,-3.952,10.712,-3.952+s*5.313,9.689,-.116,.134,0x605b54)
 for(const x of [-7.857,-6.674,-5.395])k.box(5,x,-.278,7.957,.928,.687,.116,0x394146)
 downpipe(k,5,-9.101,9.637,.467,0x796865)
 downpipe(k,5,-3.009,7.003,.539,0x72645e)
 // 왼쪽 구석에 붙어 있는 현관과 맨 위의 가느다란 캔틸레버
 const c=-18.245,g=.343
 k.door(1,c,.304,{w:4.176,h:3.046,y:g,canopy:0,trim:0x959b9b,approach:11.258,path:0})
 for(const u of [-1.642,1.642])k.box(1,c+u,.668,1.245,.982,.065,.121,0xb5c3bf)
 k.box(1,c,1.274,3.438,5.508,.117,2.433,0xc4dddd)
 k.box(1,c,.915,3.539,5.418,.53,1.228,band)
 for(const a of [-2.305,2.305])k.box(1,c+a,1.697,3.398,.082,.116,1.554,0xb6bdbb)
 const floor=[[k.rect(1,c-2.198,c+2.352,1.691,.245),g],[k.rect(1,c-2.222,c+2.438,2.063,1.677),.205]]
 cutSteps(k,floor,0xc0bbb3,0x988d79)
 for(const s of [-2.207,2.35])k.box(1,c+s,1.247,-.139,.128,.493,1.602,0xc0bbb3)
 const entry=k.rect(1,c-2.696,c+2.742,6.942,.124)
 // 양쪽의 수직 배관, 계량기·제어함, 실외기와 창 아래 흰 목책
 for(const s of [-11.886,-3.414,5.231,13.811,20.338])downpipe(k,1,s,6.962,.557,0x90958c)
 for(const s of [-7.584,1.026,9.483]){
  // W29N. 2개의 관이 윗부분에서 서로 반대 방향으로 꺾이고, 창 밑에서 수평관과 원형 배출구를 지난다.
  for(const side of [-1,1]){
   const a=s-.036+side*.191
   const pipe=0xc3d4cf
   tie(k,1,[a,.453,2.102],[a+side*.331,.453,2.103],.048,pipe)
   tie(k,1,[a+side*.331,.453,2.103],[a+side*.331,.453,.856],.031,pipe)
   k.box(1,a+side*.819,.432,.838,.998,.042,.051,pipe)
   const u=a+side*1.372
   k.box(1,u,.403,.798,.087,.088,.074,0x80796c,ball)
   k.box(1,u,.469,.806,.051,.052,.019,0x383b39,ball)
   k.box(1,a,.44,.113,.073,1.911,.073,0xdce4df,pole)
   tie(k,1,[a,.44,2.031],[a+.038,.511,2.139],.085,0xcfd5d2)
   k.box(1,a+.038,.379,2.126,.084,.079,.318,0xd9e4de)
   k.box(1,a,.441,1.488,.123,.162,.136,0xd3d8d0)
   for(const y of [.557,1.825])k.box(1,a,.441,y,.127,.053,.137,0xa0a49d,pole)
  }
 }
 for(const [j,s,y]of [[1,-12.687,.289],[1,8.971,.246],[1,15.265,.253],[6,-7.428,4.057],[7,2.211,4.142]]){
  k.box(j,s,.783,y,1.031,.708,.519,0xdcded9)
  k.box(j,s-.054,1.055,y+.03,.627,.626,.056,0x6f716e)
  for(let i=0;i<=10;i++)k.box(j,s-.059,1.089,y+.048+i*.057,.602,.022,.029,0xbfc6c0)
  for(const u of [-.364,.364])k.box(j,s+u,.73,y-.053,.075,.066,.71,0x555759)
 }
 // 같은 목책의 뾰족한 끝 196개는 단면 하나를 공유한다.
 const point=new T.ExtrudeGeometry(new T.Shape([[-.5,-.5],[.5,-.5],[0,.5]].map(q=>new T.Vector2(...q))),{depth:1,bevelEnabled:false})
 point.translate(0,0,-.5)
 for(let i=0;i<=195;i++){
  const a=-13.486+.173*i
  k.box(1,a,1.431,.061,.157,.74,.054,0xefeeea)
  k.box(1,a,1.431,.798,.157,.082,.055,0xf0f0ea,point)
 }
 for(const y of [.222,.661])k.box(1,3.386,1.387,y,33.911,.076,.063,0xd4d5d2)
 k.box(1,3.386,.886,-.211,33.9,.436,1.012,0x664e37)
 for(let i=0;i<33;i++){
  const a=-12.291+i*.977
  if(Math.abs(a+12.687)<.84||Math.abs(a-8.971)<.87||Math.abs(a-15.265)<.83)continue
  k.box(1,a,1.092,.359,.374,.377,.354,0x496336,ball)
  for(const u of [-.174,.077,.175])k.box(1,a+u,1.194,.673+.139*Math.sin(i+u*13),.074,.072,.071,i%4?0x943d48:0xb6535b,ball)
 }
 k.box(1,-13.718,1.644,.198,1.273,1.078,.159,0x304467)
 k.box(1,-13.713,1.738,.309,1.043,.913,.041,0xe8e6e3)
 k.sign(1,-13.713,1.762,.8,'교육박물관',.143,'#27384a',k.p,.922)
 // 쌍문은 서쪽 긴 벽의 북단, 바깥 계단은 그 반대인 동쪽 단부다.
 const s=-7.336
 k.box(6,s,.414,-.146,1.624,2.463,.143,0x6c7172)
 for(const dir of [-1,1]){
  k.box(6,s+dir*.386,.504,.107,.764,2.162,.055,0x858487)
  k.box(6,s+dir*.105,.565,1.117,.067,.054,.129,0x3c403f)
 }
 k.box(6,-8.267,.445,1.225,.079,.204,.101,0x303532)
 k.box(6,-5.644,.524,1.318,.706,.711,.404,0x777370)
 for(const a of [-.191,.168])k.box(6,-5.644+a,.729,1.388,.314,.575,.024,0x878482)
 tie(k,6,[-5.634,.49,2.018],[-5.634,.49,2.728],.049,0xced5ce)
 tie(k,6,[-5.634,.49,2.728],[-6.432,.724,2.982],.056,0xc3cdc5)
 for(const u of [-10.853,-6.274,1.268,10.435]){
  downpipe(k,6,u,6.909,.811,0x716962)
  tie(k,6,[u,.811,.168],[u,1.034,.045],.109,0x645e5a)
 }
 // W30N·38N. 벽에 붙은 어두운 붉은 원통과 연결부. 뒤로 흐르는 배관은 기존 위치에 둔다.
 k.box(6,-10.616,.524,.018,.067,.947,.074,0x687273,pole)
 k.box(6,-10.616,.528,.774,.232,.248,.212,0x982e30,pole)
 k.box(6,-10.616,.529,1.001,.164,.116,.161,0x4e4f55,pole)
 k.box(6,-10.616,.667,.824,.113,.127,.109,0xb33f33)
 k.box(6,-10.616,.739,.846,.079,.085,.042,0x4d4c49)
 stacked.wall(k.rect(1,-14.314,20.437,1.603,.299),k.y0-.321,k.y0+.893)
 // 29.3의 38번·32.3의 30번. 동쪽 계단은 벽 쪽에서 올라 바깥쪽으로 돌아간다.
 // 계단 아래 출입구는 별도 보행면이다. 중간참의 밑면과 두 계단참, 가로살을 높이별로 등록한다.
 const e=k.edge(2),door2=-1.015,door1=4.385,frame=0x435453,metal=0xa3b4af
 const second=3.967,landing=2.348,start=-.061,end=3.823,half=5.528
 const wall=k.rect(2,-6.498,6.483,.28,.039)
 bays(k,2,-6.576,6.577,-.293,6.926,[],mint,{o:.259,depth:.215})
 k.box(2,door2,.304,second-.033,1.083,2.194,.153,frame)
 k.box(2,door2,.401,second+.035,.948,2.038,.074,0x888a89)
 k.box(2,door2-.362,.481,second+.998,.116,.046,.087,0x434544)
 k.box(2,door2,.451,second+1.461,.179,.124,.031,0x514d40)
 k.box(2,door1,.365,-.054,1.826,2.123,.264,0x335c5a)
 glazing(k,2,door1-.826,door1+.826,[[.141,.423,1],[.423,1.952,0]],{o:.519,pitch:.826,wide:.071,frame:0x265756,shade:.434})
 for(const a of [-.088,.088])k.box(2,door1+a,.628,.82,.035,.475,.067,metal)
 k.box(2,door1,.867,.061,1.969,.121,1.253,0x948e85)
 k.box(2,5.51,.446,-.134,.334,2.501,.601,green)
 for(const side of [-1,1]){
  k.box(2,side*6.331,.611,6.531,.493,.527,.689,green)
  k.box(2,side*6.378,.679,3.451,.397,.583,.746,green)
 }
 stacked.wall(wall,k.y0-.458,k.y0+6.87)
 // 금속 상자 아래 기단과 굵은 관, 옥상에서 내려와 두 번 꺾이는 가는 배관.
 k.box(2,-4.224,.814,-.286,1.864,.663,.981,0x90918a)
 k.box(2,-4.238,.855,.351,1.739,1.382,.748,0x756f68)
 for(const side of [-1,1]){
  k.box(2,-4.238+side*.419,1.254,.422,.811,1.249,.042,0x8a8277)
  k.box(2,-4.238+side*.084,1.299,1.029,.071,.104,.053,0x353534)
  for(let i=0;i<9;i++)k.box(2,-4.238+side*.587,1.285,1.367+.027*i,.247,.011,.018,0x615b53)
 }
 k.box(2,-3.099,.603,1.409,.699,.824,.574,0x716b5e)
 for(const u of [-3.244,-2.966]){
  k.box(2,u,.514,2.168,.062,.263,.062,0x748577,pole)
  k.box(2,u,.427,2.404,.078,.074,.278,0xa9b7ae)
 }
 downpipe(k,2,-5.897,6.834,.517,0x847e78)
 for(const [a,b] of [[[-6.556,.804,4.152],[-6.556,.804,.809]],[[-6.556,.804,.809],[-5.52,.804,.801]],[[-5.52,.804,.801],[-5.52,.804,.373]]])tie(k,2,a,b,.066,0xb6d9d4)
 for(const s of [-6.045,-5.258])for(const o of [.524,1.391])k.box(2,s,o,.031,.047,.546,.048,0x86938e)
 k.box(2,-5.645,.958,.554,.988,.057,.951,0x818381)
 k.box(2,-5.128,.386,3.447,.096,.184,.193,0x454845)
 stacked.wall(k.rect(2,-6.133,-3.246,1.412,.281),k.y0-.084,k.y0+1.765)
 // 한 단씩 분리해 경사 밑으로 걸어갈 때 바로 위 단으로 올라가지 않게 한다.
 function tread(a,b,o,p,y,t=.187){
  k.box(2,(a+b)/2,(o+p)/2,y-t,b-a+.006,t,p-o+.006,0xb5b5ad,plain)
  k.box(2,(a+b)/2,(o+p)/2,y-.022,b-a+.006,.024,p-o+.008,0xc0c1ba,plain)
  stacked.deck(k.rect(2,a-.003,b+.003,p+.003,o-.003),k.y0+y,t+.089)
 }
 const vector=(a,d,y)=>{const [x,z]=e.at(a,d);return [x,k.y0+y,z]}
 function bars(a,o,h,b,p,t){
  const m=vector(a,o,h),n=vector(b,p,t),dx=n[0]-m[0],dz=n[2]-m[2],len2=dx*dx+dz*dz
  const grade={x:m[0],z:m[2],sx:dx*(t-h)/len2,sz:dz*(t-h)/len2}
  stacked.wall(k.rect(2,Math.min(a,b)-.064,Math.max(a,b)+.064,Math.max(o,p)+.071,Math.min(o,p)-.071),k.y0+h-.122,k.y0+h+1.079,grade)
  for(let i=0;i<5;i++){
   const u=.118+i*.213
   plainBeam(vector(a,o,h+u),vector(b,p,t+u),.144,0xe4e5df,.059)
  }
  plainBeam(vector(a,o,h+1.041),vector(b,p,t+1.041),.037,0x687170,.092)
  const steps=Math.ceil(Math.sqrt(len2)/1.213)
  for(let i=0;i<=steps;i++)k.box(2,lerp(a,b,i/steps),lerp(o,p,i/steps),lerp(h,t,i/steps)-.084,.051,1.134,.064,0x7c8281)
 }
 const startY=.098
 for(const [a,b,low,high,o,n] of [[start,end,startY,landing,.298,13],[end,start,landing,second,1.769,11]]){
  for(let i=0;i<n;i++){
   const q=lerp(a,b,i/n),z=lerp(a,b,(i+1)/n)
   tread(Math.min(q,z),Math.max(q,z),o,o+1.421,lerp(low,high,(i+1)/n))
  }
  plainBeam(vector(a,o+.709,low-.096),vector(b,o+.709,high-.096),.169,0xa0c8c3,1.41)
  for(const v of [o+.059,o+1.371])bars(a,v,low,b,v,high)
 }
 tread(end,half,.267,3.195,landing,.212)
 tread(-2.008,start,.284,3.195,second,.235)
 for(const [s,h] of [[half-.097,landing],[-1.889,second]]){
  k.box(2,s,1.609,h-.394,.312,.192,2.731,green,plain)
  bars(s,.334,h,s,3.141,h)
 }
 bars(end,3.141,landing,half-.097,3.141,landing)
 bars(-1.889,3.141,second,start,3.141,second)
 bars(start,.333,second,start,1.83,second)
 land.extra.push(()=>{
  const foot=k.rect(6,-8.734,-6.393,3.264,.296),porch=k.rect(0,-2.932,.111,3.417,.199)
  const fence=k.rect(1,-16.247,21.162,3.135,.309)
  const east=k.rect(2,-6.681,6.635,3.624,.182)
  const path=(x,z)=>inside(entry,x,z)||inside(foot,x,z)||inside(porch,x,z)||inside(fence,x,z)||inside(east,x,z)
  paving(east,0x875f4c,.112)
  for(let j=0;j<11;j++)ribbon([e.at(-6.577,.341+j*.303),e.at(6.508,.341+j*.303)],.013,.122,0x7c5a4e,model,false)
  for(let j=0;j<23;j++)ribbon([e.at(-6.406+j*.586,.256),e.at(-6.406+j*.586,3.612)],.016,.124,0x735043,model,false)
  // 9 항공·W38N. 얕은 잔디 안에는 시멘트 판과 빗물받이가 있고 담장 앞쪽에만 나무가 있다.
  const grass=k.rect(6,-12.779,12.017,3.488,-.53)
  clearBeds((x,z)=>path(x,z)||inside(grass,x,z));land.paved.push(path)
  const westSide=k.edge(6)
  const post=gateFrame(...westSide.at(-11.922,2.142),westSide.r)
  post.put(0,0,.086,.201,.083,.212,0x5a5c64,plain)
  post.put(0,0,.113,.157,2.611,.156,0x253446,plain)
  for(const y of [.744,1.229,1.897])post.put(0,.089,y,.126,.219,.019,0xd1cfbf,plain)
  post.put(0,0,2.663,.208,.097,.211,0x494f58,plain)
  post.put(0,0,2.756,.116,.136,.124,0xd7d6cc,ball)
  standFoot(post,0,0,.201,.212,2.813)
  const basin=gateFrame(...westSide.at(-10.044,2.541),westSide.r)
  basin.put(0,0,.04,.713,.049,.988,0x5a5a4d,plain)
  for(const s of [-1,1]){
   basin.put(s*.362,0,.031,.082,.147,1.136,0xb1a994,plain)
   basin.put(0,s*.522,.031,.659,.147,.091,0xc4b698,plain)
  }
  basin.put(-.227,-.329,.041,.032,.626,.032,0xd3d2c4,pole)
  basin.bar([-.227,-.329,.668],[-.152,-.279,.729],.028,0xd3d2c4)
  basin.bar([-.152,-.279,.729],[-.101,-.176,.691],.028,0xbbbbaf)
  basin.put(-.101,-.176,.616,.03,.071,.03,0xb7b8af,pole)
  standFoot(basin,-.227,-.329,.085,.079,.714)
  // 서쪽 화단 아래 작은 덮개와 우수관 말단. 사진에 보이는 잔디까지 보도로 채우지 않는다.
  paving(k.rect(6,1.647,2.498,2.967,1.214),0x9c9687,.051)
  for(const a of [-10.853,-6.274,1.268,10.435]){
   const [x,z]=k.edge(6).at(a,1.051)
   part(x,level(x,z)+.048,z,.311,.036,.443,0x606469,k.edge(6).r,plain)
  }
  const link=k.rect(1,-21.334,-12.68,8.684,1.591)
  land.paved.push((x,z)=>inside(link,x,z));clearBeds((x,z)=>inside(link,x,z))
  asphaltPatch(link)
  for(const poly of [entry,porch])asphaltPatch(poly)
  paving(foot,0xb5b1a8,.138)
  for(const s of [-9.171,1.882,12.12]){
   const [x,z]=k.edge(1).at(s,1.864)
   part(x,level(x,z)+.137,z,.791,.024,.426,0x343638,k.edge(1).r,plain)
   for(let i=-5;i<=5;i++){
    const [a,b]=k.edge(1).at(s+i*.064,1.864)
    part(a,level(a,b)+.162,b,.026,.017,.431,rail,k.edge(1).r,plain)
   }
  }
 })
}
// 석사동의 갈색 혼합벽돌. 같은 면에서도 소성색이 다르고 아치 돌림은 별도 방향을 따른다.
function mixedBrick(key,colors,mortar){
 if(finishes.has(key))return finishes.get(key)
 const c=surface(1024,1024),w=64,h=1024/44
 c.fillStyle=mortar;c.fillRect(0,0,1024,1024)
 for(let j=0;j<44;j++)for(let i=-1;i<16;i++){
  const a=(i+(j%2)*.5)*w,b=h*j,n=Math.sin(((i+16)%16+23.13)*57.724+j*81.36)*7529.763
  c.fillStyle=colors[Math.floor((n-Math.floor(n))*colors.length)]
  c.fillRect(a,b,w-2.713,h-2.286)
  c.fillStyle='rgba(12,8,6,.24)';c.fillRect(a,b+h-4.157,w-2.684,1.859)
 }
 const map=texture(c)
 map.repeat.set(1/3.344,1/3.343)
 const m=new T.MeshStandardMaterial({map,roughness:.927,bumpMap:map,bumpScale:.009})
 finishes.set(key,m)
 return m
}
// 아치의 비어 있는 부분과 몰딩을 같은 곡선에서 만든다. holes의 넷째 값은 반원 높이.
function brickArch(k,j,a,b,low,top,holes,o,d,skin,stone,rim=.191,poly=k.p){
 const e=k.edge(j,poly),[x,z]=e.at(0,o-d/2)
 const frame=new T.Shape([[a,low],[b,low],[b,top],[a,top]].map(p=>new T.Vector2(...p)))
 for(const [left,right,spring,rise,bottom=low+.015]of holes){
  const r=(right-left)/2,m=left+r
  const hole=new T.Path()
  hole.moveTo(left,bottom);hole.lineTo(right,bottom)
  const at=(t,h,g)=>[m+Math.cos(t)*(r+g),spring+Math.sin(t)*(rise+g),h]
  for(let i=0;i<=42;i++)hole.lineTo(...at(i*Math.PI/42,0,0).slice(0,2))
  frame.holes.push(hole)
  const count=Math.ceil(Math.PI*(r+rise)/.266)
  for(let i=0;i<count;i++){
   const [u,h]=at(i*Math.PI/count,0,rim*.5),[v,t]=at((i+1)*Math.PI/count,0,rim*.5)
   const [X,Z]=e.at(u,o+.013),[Y,W]=e.at(v,o+.013)
   plainBeam([X,k.y0+h,Z],[Y,k.y0+t,W],rim,i%4?stone:stone+0x090708,.063)
  }
  for(const [s,dir]of [[left,-1],[right,1]])k.box(j,s+dir*.054,o+.022,bottom,.096,spring-bottom,.051,stone,plain,poly)
 }
 const g=new T.ExtrudeGeometry(frame,{depth:d,bevelEnabled:false})
 g.translate(0,0,-d/2)
 const m=new T.Mesh(g,skin)
 m.position.set(x,k.y0,z);m.rotation.y=e.r
 m.castShadow=m.receiveShadow=true;real.add(m)
}
designs[10]=k=>{
 k=painted(k)
 const H=12.323,lime=0xe9e7df,trim=0xedece6,bronze=0xc8a059
 const dark=mixedBrick('센터', ['#965d4a','#825444','#754d40','#5a4641','#845b45','#674639','#735045','#654541','#996753'],'#b59a83')
 const ash=facingPanels(0xcfcac0,1.163,.706,0x979691)
 const o={autoRoof:false,cope:null}
 // 항공의 주홍 지붕, 구 학군단의 흰 지붕과 두 곳의 깊은 후퇴부
 const at=(s,t)=>k.edge(0).at(s+3.2,t+4.56)
 const rect=(a,b,c,d)=>[at(a,c),at(b,c),at(b,d),at(a,d)]
 const south=10,west=11
 const body=rect(-23.43,7.6,-4.56,-21.84)
 const main=[body[0],body[1],body[2],at(-13.755,-21.84),at(-13.755,-17.21),at(-23.43,-17.21)]
 k.mass(main,0,8.347,'cnSupport/blank',{...o,roof:0x61504a})
 k.mass(body,8.344,H,'cnSupport/blank',{...o,roof:0x7c5a4e,soffit:0xd8d3c7})
 k.gable(body,0,H+.048,.976,0xc2755d,.144,0x714336)
 for(let i=0;i<58;i++){
  const s=-15.386+i*.538
  for(const t of [.135,-17.414])tie(k,south,[s,-8.64,13.348],[s,t,12.358],.029,0x995a45)
 }
 k.box(south,0,-8.634,13.296,31.366,.115,.437,0xb2694d)
 const annex=k.pick(2,3,4,5,6,7,8,9)
 k.mass(annex,0,12.001,'stone/blank',{...o,roof:0xe6e4de,cope:0xd0ceca,parapet:.243})
 const wing=k.pick(12,13,14,15,16,17,18,19,0)
 k.mass(wing,0,13.014,'cnSupport/blank',{...o,roof:0x8b6d61})
 // 회관23 6·7쪽. 북쪽 계단은 3.7m, 서쪽 승강기는 2.6m가량 외벽 밖으로 나온다.
 const core=k.rect(west,2.655,5.644,2.65,-.109)
 k.mass(core,-.019,14.043,'cnSupport/blank',{...o,roof:0x81786c})
 stacked.wall(core,k.y0-.417,k.y0+14.047)
 for(const j of [0,1,3]){
  const w=E(k,j,core)
  bays(k,j,-w-.023,w+.029,-.287,14.049,[],dark,{o:.142,depth:.119,poly:core})
  k.box(j,0,.079,14.034,2*w+.24,.113,.226,0x675450,plain,core)
 }
 const head=rect(-18.438,-14.073,-.784,-7.347)
 k.mass(head,12.816,14.701,'white/blank',{...o,roof:0xe7e3dc})
 for(let j=0;j<4;j++)k.box(j,0,.037,14.636,E(k,j,head)*2+.248,.085,.189,0xb4b1ac,plain,head)
 for(const j of [12,13,14,15]){
  const w=E(k,j)
  bays(k,j,-w-.025,w+.063,-.317,13.014,[],dark,{o:.235,depth:.217})
 }
 // 위생실 벽과 계단실은 뒤쪽으로 조금씩 꺾인다. 계단창은 중간참에 놓인다.
 const vents=[1.242,5.229,9.181].flatMap(h=>[-1.208,1.112].map(t=>[t-.449,t+.449,h+.642,h+1.415]))
 bays(k,16,-2.269,2.275,-.233,12.992,vents,dark,{o:.281,depth:.236,div:1})
 for(const [x,u,y,h]of vents){
  for(const e of [x,u])k.box(16,e,.254,y,.061,h-y,.152,trim)
  for(const t of [y-.078,h])k.box(16,(x+u)/2,.262,t,u-x+.141,.071,.212,trim)
  for(let i=0;i<4;i++)k.box(16,(x+u)/2,.241,y+.126+i*.146,u-x,.041,.064,0x879694)
 }
 for(const j of [17,19]){
  const w=E(k,j)
  bays(k,j,-w-.044,w+.079,-.149,12.983,[],dark,{o:.257,depth:.213})
  k.box(j,0,.149,12.939,w*2+.251,.114,.364,0x604c48)
 }
 const windows=[1.689,5.629,9.698].map(y=>[-.914,.914,y,y+1.516,[y+.955]])
 bays(k,18,-2.291,2.319,-.176,12.977,windows,dark,{o:.26,depth:.219,div:2})
 for(const [l,r,y,h]of windows){
  for(const t of [l,r])k.box(18,t,.219,y,.071,h-y,.136,trim)
  for(const z of [y-.084,h])k.box(18,0,.256,z,1.998,.085,.247,trim)
 }
 k.box(18,0,.15,12.94,4.964,.113,.365,0x604c48)
 // 앞창의 흰 세로틀, 윗고정창과 아래창이 층마다 다르다.
 function windowWall(j,a,b,lo,top,holes,skin=dark,white=trim,depth=.318,poly=k.p){
  bays(k,j,a,b,lo,top,holes.map(q=>q.slice(0,4)),skin,{div:1,o:depth+.038,depth,poly})
  for(const [u,v,y,h,div=1]of holes){
   const front=j===south&&v-u>2
   const t=div===1?y+(h-y)*.723:y
   for(const x of [u+.039,v-.039])k.box(j,x,.194,y,.083,h-y,.179,white,plain,poly)
   if(v-u>1.45){
    for(const x of div===1||front?[u+(v-u)*.234,v-(v-u)*.234]:[(u+v)/2])k.box(j,x,.179,y,.069,h-y,.152,white,plain,poly)
    if(front&&y>8)k.box(j,(u+v)/2,.16,y,.041,t-y,.089,0xc7c7c4,plain,poly)
    if(front&&div===1){
     for(const x of [u+(v-u)*.264,v-(v-u)*.264])k.box(j,x,.146,y,.03,t-y,.091,0xcac7bf,plain,poly)
     k.box(j,(u+v)/2,.148,t-.059,(v-u)*.506,.046,.088,0xc7c6bb,plain,poly)
    }
   }
   for(const h0 of div===1?[y,h-.076,t]:[y,h-.076])k.box(j,(u+v)/2,.195,h0,v-u,.067,.154,white,plain,poly)
   k.box(j,(u+v)/2,depth+.02,y-.076,v-u+.173,.079,.329,0x554d47,plain,poly)
  }
 }
 const tileRows=(centers,rows,w=2.285)=>rows.flatMap(([base,top,d])=>centers.map(c=>[c-w/2,c+w/2,base,top,d]))
 const rows=[[1.017,3.021,1],[4.783,6.81,2],[8.943,10.971,1]]
 // 두 개의 정면 아치와 진입로 방향으로 접힌 한 칸. 회랑 안의 바닥은 통과 가능하다.
 const span1=[[6.587,10.276,5.702,1.844],[11.169,14.912,5.684,1.872]]
 brickArch(k,south,5.835,15.842,-.229,8.338,span1,.369,.807,dark,0x503431,.162)
 brickArch(k,west,-7.221,-2.175,-.224,8.34,[[-6.264,-2.949,5.966,1.666]],.37,.745,dark,0x503431,.161)
 k.open(k.rect(10,5.904,15.948,.456,-4.569))
 for(const [a,b]of [[5.819,6.587],[10.276,11.169],[14.912,15.865]])solid.push(['학생지원센터 아치 기둥',0,k.rect(10,a,b,.39,-.502),[]])
 solid.push(['서쪽 회랑',0,k.rect(west,-2.943,-2.184,.398,-.394),[]])
 const eastern=[-13.576,-9.234,-4.842,-.524],small=3.571
 // 2024년 거리뷰와 이듬해 로드뷰에 모두 남은 1층 두 번째 막음판
 windowWall(south,-15.639,1.581,-.234,8.34,tileRows(eastern,rows.slice(0,2)).filter(([u,v,y])=>y>4||Math.abs((u+v)/2+9.234)>.2))
 k.box(south,-9.234,.391,1.014,2.35,2.01,.126,0x83766a)
 for(const y of [.973,3.009])k.box(10,-9.234,.429,y,2.49,.071,.169,0x6a5a50)
 for(const x of [-.748,0,.748])k.box(south,-9.234+x,.461,1.057,.742,1.919,.029,0xdad8c8)
 windowWall(south,-15.628,15.848,8.34,12.35,tileRows([...eastern,small,8.437,13.04],rows.slice(2),2.261))
 windowWall(south,1.581,5.835,-.234,4.444,[[2.293,4.858,1.037,3.113,1]])
 k.box(south,3.746,.431,3.137,4.347,1.311,.211,0xe7e4d9)
 brickArch(k,south,1.581,5.835,4.444,8.34,[[2.185,4.991,5.528,1.408,4.964]],.354,.32,dark,0x533832,.137)
 glazing(k,south,2.132,5.059,[[4.881,5.537,0],[5.537,7.028,0]],{o:.137,pitch:1.463,frame:trim,wide:.083})
 k.box(south,small,.302,4.872,2.871,.137,.205,lime)
 for(const s of [2.823,4.322])k.box(10,s,.213,4.968,.074,1.698,.089,trim)
 // 두 아치 안에서는 왼쪽이 좁은 세로창, 오른쪽은 2층 정방형 창과 아래 출입문이다.
 bays(k,south,5.911,15.524,.45,8.336,[[6.958,9.981,4.596,7.252],[12.458,13.442,1.111,3.04],[12.458,13.442,4.841,6.938]],dark,{o:-4.328,depth:.226,div:1})
 glazing(k,south,6.993,9.945,[[4.642,5.499,0],[5.499,6.356,0],[6.356,7.206,0]],{o:-4.432,pitch:.997,frame:0xdedbd1,wide:.072,deep:.131,shade:.704,floors:[4.171]})
 for(const [a,b]of [[1.137,3.002],[4.878,6.901]]){
  glazing(k,south,12.491,13.414,[[a,b-.428,0],[b-.428,b,0]],{o:-4.423,pitch:1.01,frame:0xc3bfb6,shade:.54})
  k.box(south,12.95,-4.258,a-.109,1.193,.094,.284,0xddd9ce)
 }
 k.box(south,10.722,-4.141,3.364,9.664,1.065,.836,0xe0dfd9)
 k.box(south,10.66,-3.592,3.212,9.721,.212,1.519,0x47675d)
 for(let i=0;i<21;i++)k.box(south,6.012+i*.459,-3.618,3.417,.036,.031,1.45,0x324c44)
 k.door(south,8.523,-4.267,{y:.531,w:3.058,h:2.671,main:false,canopy:0,path:0})
 glazing(k,south,10.237,11.729,[[1.092,2.681,0],[2.681,3.032,0]],{o:-4.246,pitch:.758,shade:.686,frame:0xb5b1a4})
 k.box(south,10.983,-4.177,1.007,1.639,.087,.319,0xcdc5b9)
 for(const [a,z]of [[6.524,-1.314],[7.1,-3.912]])k.box(south,a,z,6.942,.424,.099,.391,0xddd9c9)
 letters(k,south,8.34,.468,8.177,'학생지원센터',.735,1.936,bronze)
 for(const a of [15.291,1.476,-7.138,-15.21])downpipe(k,south,a,12.059,.49,0xc3c0b6)
 // 2열 아치 상부 회랑·주출입부
 windowWall(west,-7.03,.86,8.342,12.346,[[-5.822,-3.725,8.981,10.972,1],[-1.924,.171,8.993,10.99,1]])
 windowWall(west,-2.169,.856,4.521,8.342,[[-1.831,.176,5.092,7.081,2]])
 // 탑 옆 푸른 유리와 흰 테두리. 단독 전면 등 위쪽은 외벽 모서리를 넘기지 않는다.
 bays(k,west,.913,2.779,-.236,14.697,[[1.118,2.528,.539,11.984]],ash,{o:.744,depth:.216,div:1})
 glazing(k,west,1.136,2.503,[[.613,3.891,2],[3.891,7.746,2],[7.746,11.932,2]],{o:.635,frame:0x36667b,shade:1.058,pitch:1.401})
 bays(k,west,5.603,6.996,-.269,13.042,[],dark,{o:.357,depth:.318})
 k.box(west,1.812,-1.791,12.37,1.862,2.382,4.995,0xe2e1dc)
 k.box(west,1.413,.041,5.421,.323,.6,.611,0x86898a)
 for(const y of [5.688,9.574])k.box(west,2.551,.807,y,.174,.283,.133,0x52585b)
 k.box(west,1.019,-.229,3.913,.243,10.787,1.459,0xe5e1d7)
 stacked.wall(k.rect(west,.904,2.686,.775,-.02),k.y0-.13,k.y0+14.698)
 const d=-.73
 k.door(west,d,.161,{w:3.171,y:.531,h:2.92,path:0,canopy:0,approach:13.807})
 // 현관 앞쪽은 남색 바탕의 흰 금속 문자, 좌측 돌출부는 수직 유리
 k.box(west,-2.818,2.613,3.561,7.621,1.16,5.499,0xd9d9d5)
 k.box(west,-2.818,5.394,3.583,7.61,1.128,.115,0x293866)
 k.frame(west,-6.523,.885,3.673,.946,.038,.042,5.471,0xd5d3c8)
 letters(k,west,-2.814,5.526,4.094,'학생지원센터',.585,1.139,0xf3eee1)
 for(const s of [-5.872,.442]){
  const p=k.rect(west,s-.297,s+.297,5.063,4.467)
  k.mass(p,0,3.593,'cnSupport/blank',{...o})
  solid.push(['학생지원센터 전면 기둥',0,p,[]])
 }
 // 회랑과 서문이 같은 단 위에 있다. 서쪽에서 본 파란 자동화기기는 회랑 옆 벽에 붙어 있다.
 const kiosk=-3.188,blue=0x225899
 k.box(west,kiosk,1.079,.531,1.501,2.589,1.576,0xdbdedc)
 k.box(west,kiosk,1.785,.607,1.252,2.282,.241,0x23476d)
 k.box(west,kiosk,1.959,.56,1.171,.811,.431,0x9baebb)
 k.box(west,kiosk,2.049,1.371,1.024,.171,.375,0x35424b)
 k.box(west,kiosk,1.933,1.542,1.116,.653,.136,0xb3c2c8)
 k.box(west,kiosk+.107,2.016,1.649,.604,.408,.061,0x182838)
 k.box(west,kiosk-.375,2.024,1.81,.206,.044,.071,0x343c49)
 k.box(west,kiosk,1.189,2.963,1.575,.358,1.955,blue)
 k.box(west,kiosk,2.183,3.047,1.332,.172,.057,0xd4dede)
 k.box(west,kiosk,2.196,.604,1.016,.631,.046,0x8fa1ab)
 for(const u of [-.39,-.295,-.2,-.105,-.01])k.box(west,kiosk+u,2.225,.756,.043,.256,.026,0x55616a)
 for(let a=0;a<4;a++)for(let i=0;i<3;i++)k.box(west,kiosk-.271+.082*i,2.107,1.537,.061,.014,.034,0x646d74)
 k.box(west,kiosk+.213,2.204,1.445,.366,.051,.067,0x2d3d42)
 for(const h of [1.71,1.84,1.97])k.box(west,kiosk+.071,2.052,h,.361,.044,.017,0x72899a)
 for(const u of [-.641,.641])k.box(west,kiosk+u,2.091,2.939,.061,.029,.179,0xe3e6e7)
 for(const s of [kiosk-.737,kiosk+.737]){
  k.box(west,s,2.011,.55,.112,2.428,.239,blue)
  k.box(west,s,1.226,1.597,.074,.966,1.332,0x466472,glassBox)
  k.box(west,s,1.226,1.542,.087,.053,1.343,0x526b85)
  k.box(west,s,.343,.544,.122,2.448,.141,blue)
 }
 stacked.wall(k.rect(west,kiosk-.803,kiosk+.803,2.228,.196),k.y0+.52,k.y0+3.365)
 const deck=[
  [k.rect(west,-5.979,.799,2.607,.143),.531],
  [k.rect(west,-6.039,.828,2.991,2.607),.369],
  [k.rect(west,-6.088,.857,3.392,2.991),.207],
  [k.rect(south,6.06,15.658,.448,-4.569),.531],
  [k.rect(south,6.713,8.667,2.033,.448),.531],
  [k.rect(south,8.667,14.949,.858,.448),.369],
  [k.rect(south,8.667,14.975,1.282,.858),.207]
 ]
 cutSteps(k,deck,0xc8bca9,0x9e8d78)
 // 흰 옆벽 끝에서 남쪽 문을 향해 한 번 돌아간다. 난간을 가로지르는 이동은 막는다.
 const ramp=s=>[...k.edge(10).at(s,1.247),k.y0+lerp(.163,.531,(s-.223)/6.49)]
 walkSpan(ramp(.223),ramp(6.713),1.557,[-1],.409,0xcbc7bf,true)
 for(let i=0;i<26;i++){
  const s=.223+(i+.5)*6.49/26
  k.box(south,s,1.247,-.173,.25,ramp(s)[2]-k.y0+.122,1.512,0xc7c5bf)
 }
 const corner=(s,v,y)=>{const [x,z]=k.edge(10).at(s,v);return [x,k.y0+y,z]}
 for(let i=0;i<8;i++){
  const pt=(i,h)=>corner(6.706+1.018*Math.sin(Math.PI*i/16),.941+1.018*Math.cos(Math.PI*i/16),h)
  for(const y of [1.001,1.237,1.469])cnueTube(pt(i,y),pt(i+1,y),.052,rail)
  plainBeam(pt(i,.604),pt(i+1,.604),.661,0xd4d2c9,.159)
  if(i%4===3)cnueTube(pt(i+1,.921),pt(i+1,1.486),.051,rail)
  const outline=v=>[6.706+1.018*Math.sin(Math.PI*v/16),.941+1.018*Math.cos(Math.PI*v/16)]
  const [x,z]=outline(i),[x1,z1]=outline(i+1)
  stacked.wall(k.rect(south,x-.081,x1+.081,z+.085,z1-.085),k.y0+.407,k.y0+1.482)
 }
 // I074·078K. 센터 아치 서쪽 자전거 거치대. 계단을 비우고 코너에서 끝난다.
 for(const u of [13.66,16.19,18.72]){
  const h=level(...k.edge(10).at(u,1.916))+.137-k.y0
  k.box(10,u,1.921,h,.078,2.259,.069,0x767c7c)
  k.box(10,u,1.984,h+2.24,.093,.074,1.486,0x788382)
 }
 const rod=(u,v,h)=>{const [x,z]=k.edge(10).at(u,v);return [x,k.y0+h,z]}
 for(let i=0;i<18;i++){
  const pt=(u,j)=>rod(u,1.989+.748*Math.cos(Math.PI*j/18),2.247+.517*Math.sin(Math.PI*j/18))
  plainBeam(pt(16.182,i),pt(16.182,i+1),.036,0x415f56,5.291)
  for(const u of [13.612,14.901,16.19,17.479,18.768])cnueTube(pt(u,i),pt(u,i+1),.051,0xbfc2ba)
 }
 for(let i=0;i<9;i++){
  const u=13.914+i*.556
  for(const s of [-.053,.053]){
   cnueTube(rod(u+s,1.861,.074),rod(u+s,2.022,.683),.029,0x9d9d98)
   cnueTube(rod(u+s,2.022,.683),rod(u+s,2.618,.158),.028,0x999e9c)
  }
 }
 stacked.wall(k.rect(10,13.544,18.824,2.631,1.811),k.y0-.132,k.y0+.726)
 // 회관23의 종합전시실 옆 서고와 중간 계단. 북쪽은 3층 큰 창이 한 줄이고, 그 아래 작은 창은 세 줄이다.
 const back=[]
 for(const x of [-9.012,-.415,3.874]){
  back.push([x-1.172,x+1.172,8.942,10.946,1])
  if(x< -5){
   for(const y of [1.127,4.944])back.push([x-1.172,x+1.172,y,y+1.722,1])
  }else{
   for(const y of [.721,3.453,6.142])back.push([x-1.167,x+1.167,y,y+1.182,2])
  }
 }
 windowWall(0,-10.832,10.852,-.301,12.383,back)
 for(const x of [-.415,3.874])for(const y of [.719,3.452,6.139]){
  for(const u of [-.887,.887])k.box(0,x+u,.163,y+.034,.411,1.104,.034,0x697269)
 }
 for(const s of [-6.884,6.051])downpipe(k,0,s,11.958,.437,0xbdb8b2)
 for(const t of [-6.889,6.046])k.box(0,t,.482,.052,.451,.107,.463,0x4c4641)
 k.box(0,-6.716,.366,10.902,.111,1.114,.129,0x85817e)
 // 단부의 적색 천막은 승강기 뒤에서 게시대 끝까지 이어진다.
 for(const j of [12,13])k.box(j,0,.638,2.617,E(k,j)*2+.192,.232,1.073,0x932e37)
 k.box(13,0,.29,-.101,3.597,2.638,.115,0x533d36)
 for(const a of [-.834,.841]){
  k.box(13,a,.381,1.637,1.044,.778,.136,trim)
  k.box(13,a,.461,1.694,.942,.642,.049,0x414b50)
  k.box(13,a,.508,1.681,.061,.684,.056,0xc8c0b6)
 }
 for(let i=0;i<12;i++)k.box(13,-1.762+.318*i,1.177,2.568,.319,.263,.059,i%2?0x9f3844:0xa73e47)
 // 동편 별관. 2024-11호 창호 내역서의 2.40×1.80, 1.20×1.20, 7.50×8.83m.
 // 별관 정면 세 열, 공사 전 측면 네 열과 막은 첫 칸. 나머지 물량의 북쪽 배분은 추정이다.
 const metal=facingPanels(0xbabbbd,1.16,.862,0x87888b),al=0xc5c9c8
 const wingRows=[[1.111,2.911],[5.012,6.812],[8.947,10.747]]
 function panes(j,spots,small=false){
  const hw=small?.6:1.2
  const list=[]
  for(const [r,[lo,hi]]of wingRows.entries()){
   for(const u of spots){
    if(r===0&&(j===5&&u< -6||j===4&&u===0))continue
    list.push([u-hw,u+hw,lo+(small?.397:0),hi-(small?.203:0),r])
   }
  }
  bays(k,j,-E(k,j)-.249,E(k,j)+.254,-.25,11.968,list.map(q=>q.slice(0,4)),metal,{o:.351,depth:.309,div:1})
  for(const [a,b,y,h,r]of list){
   const s=(a+b)*.5,t=y+(small?.531:.827)
   glazing(k,j,a+.039,b-.039,[[y+.038,t,2],[t,h-.044,2]],{o:.143,pitch:1.183,wide:.066,deep:.091,shade:.632,frame:al,floors:[.143,4.094,8.036]})
   k.box(j,s,.284,y-.036,b-a+.09,.049,.308,al)
   if(j===6&&s>4&&r===1){
    // 아랫짝만 앞으로 열려 있는 프로젝트창
    const pane=(u,z,h)=>{const [x,v]=k.edge(j).at(u,z);return [x,k.y0+h,v]}
    const a=s+.037,b=s+1.145
    for(const u of [a,b])cnueTube(pane(u,.414,y+.099),pane(u,.204,t),.064,al,plain)
    const back=pane((a+b)/2,.204,t),toe=pane((a+b)/2,.414,y+.099)
    plainBeam(back,toe,.043,0x345364,b-a-.037)
    k.box(j,(a+b)/2,.414,y+.076,b-a,.058,.091,al)
   }
  }
 }
 panes(6,[-4.645,0,4.645])
 panes(5,[-6.489,-2.162,2.141,6.447])
 panes(4,[-2.916,0,2.916])
 panes(3,[.017],true)
 // 아래쪽의 회색 셔터와 뒤쪽의 넓은 채광창
 k.box(5,-6.489,.386,.073,2.542,2.988,.082,0x676e73)
 for(let i=0;i<24;i++)k.box(5,-6.489,.442,.134+.118*i,2.389,.112,.053,0xa7adb1)
 bays(k,2,-4.758,4.743,-.226,11.969,[[-3.75,3.75,1.914,10.744]],metal,{o:.351,depth:.309,div:1})
 glazing(k,2,-3.71,3.71,[[1.951,3.126,2],[3.126,4.327,1],[4.327,5.413,2],[5.413,6.823,2],[6.823,8.04,1],[8.04,9.37,2],[9.37,10.708,2]],{o:.197,pitch:1.258,wide:.082,deep:.135,frame:al,shade:.71,floors:[0,4.147,8.046]})
 for(const j of [1,7])bays(k,j,-E(k,j)-.184,E(k,j)+.225,-.231,11.987,[],j===1?ash:metal,{o:.33,depth:.303})
 for(const j of [2,3,4,5,6,7])k.box(j,0,.221,11.911,E(k,j)*2+.827,.127,.414,0xa6abad)
 for(const [j,s]of [[6,-6.322],[6,6.302],[5,-4.351],[2,-4.053],[4,4.064]]){
  const point=(v,h)=>{const [x,z]=k.edge(j).at(s,v);return [x,k.y0+h,z]}
  const line=[[.599,.148],[.473,.32],[.473,11.319],[.589,11.524],[.569,11.767],[.373,11.939]]
  for(let n=0;n<line.length-1;n++)cnueTube(point(...line[n]),point(...line[n+1]),.148,0x93999b)
  for(let y=.521;y<11.492;y+=1.969){
   k.box(j,s,.468,y,.174,.068,.174,0x727879,pole)
   k.box(j,s,.382,y,.088,.062,.174,0x787d7e)
  }
  k.box(j,s,.512,11.665,.315,.263,.334,0x989e9f)
  k.box(j,s,.502,11.901,.386,.048,.394,0x868e90)
  k.box(j,s,.625,.112,.408,.078,.378,0x454849)
  for(let m=-3;m<=3;m++)k.box(j,s+.049*m,.622,.19,.024,.013,.34,0x898d8d)
 }
 bays(k,9,-E(k,9)-.086,E(k,9)+.091,-.221,12.278,[],dark,{o:.216,depth:.153})
 k.box(9,-1.063,.241,1.211,2.108,1.937,.112,0xdbd8c9)
 // 1층 문, 2층 열린 복도 앞 낮은 난간벽, 3층 앞으로 내민 창의 후퇴선은 서로 다르다.
 const paleGreen=facingPanels(0xc8dbbb,.948,.856,0x95ab99)
 const bay=(v,y,h)=>bays(k,8,-1.881,1.928,y,h,[],paleGreen,{o:v,depth:.172})
 bay(.224,.029,3.711)
 k.door(8,-.034,.173,{y:.171,w:2.615,h:2.866,canopy:0,path:0,main:false,trim:0x666c60})
 k.box(8,-1.562,.42,1.423,.349,1.512,.182,0x65432a)
 for(let m=0;m<6;m++)k.box(8,-1.562,.516,2.018+.128*m,.171,.041,.019,0xc3a765)
 bays(k,8,-1.896,1.894,3.707,7.34,[[-1.237,1.276,4.541,6.891]],paleGreen,{o:.349,depth:.282,div:1})
 glazing(k,8,-1.207,1.246,[[4.587,6.851,0]],{o:.163,pitch:.82,wide:.071,frame:al})
 bay(.919,3.164,4.991)
 k.box(8,0,.527,3.187,3.63,.312,.824,0xcdd6c1)
 k.box(8,0,.83,4.978,3.635,.073,.233,0xdfe0d8)
 k.box(8,0,.592,7.295,3.638,4.659,1.137,0xd6dfc8)
 bays(k,8,-1.896,1.922,7.267,11.975,[[-1.213,1.274,8.379,10.584]],paleGreen,{o:1.347,depth:.26,div:1})
 glazing(k,8,-1.179,1.234,[[8.415,10.547,0]],{o:1.184,pitch:2.41,wide:.061,frame:al,floors:[8.038]})
 for(const u of [-.633,.684])k.box(8,u,1.24,8.393,.066,2.179,.099,al)
 k.box(8,.029,1.237,9.963,1.321,.064,.097,al)
 for(let i=0;i<8;i++)k.box(8,(i-3.5)*.432,.737,7.232,.024,.041,1.183,0xb8c7ae)
 // 투명한 청록색 반원 덮개. 각 곡선보가 평평한 판을 뚫지 않게 같은 원호에서 점을 구한다.
 const canopy=(i,v)=>{
  const t=Math.PI*i/24,u=1.911*Math.cos(t)
  const [x,z]=k.edge(8).at(u,v)
  return [x,k.y0+11.932+1.063*Math.sin(t),z]
 }
 const shell=[],index=[]
 for(let i=0;i<=24;i++){
  for(const v of [-.328,6.681])shell.push(...canopy(i,v))
  const a=i*2
  if(i)index.push(a-2,a-1,a,a-1,a+1,a)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(shell,3))
 g.setIndex(index);g.computeVertexNormals()
 const roof=new T.Mesh(g,new T.MeshStandardMaterial({color:0x5aa4aa,roughness:.271,metalness:.074,transparent:true,opacity:.526,depthWrite:false,side:T.DoubleSide}))
 real.add(roof)
 for(let i=0;i<=8;i++){
  const v=-.311+.873*i
  for(let n=0;n<24;n++)cnueTube(canopy(n,v),canopy(n+1,v),i===8?.071:.043,0x6b8990)
 }
 for(const n of [0,6,12,18,24])cnueTube(canopy(n,-.347),canopy(n,6.721),n%24?.051:.108,0x5b8185)
 for(const [u,v]of [[4.81,-1.963],[4.81,-4.203],[4.81,-7.046],[4.81,-9.482],[2.701,-2.351],[2.701,-5.142],[2.701,-7.381]]){
  k.box(6,u,v,11.792,1.181,.874,1.631,0xc0c2c0)
  for(const off of [-.414,.414])k.box(6,u,v+off,12.666,.681,.037,.681,0x767976,pole)
 }
 land.extra.push(()=>{
  const q=k.edge(10).at
  const fore=k.rect(west,-7.414,7.374,10.629,.018),side=k.rect(south,.124,15.524,3.163,.151)
  const corner=k.rect(west,-10.166,-7.414,9.028,.018)
  for(const [i,p]of [fore,side,corner].entries())paving(p,[0xb8b3a9,0xaba699,0xb7b1a3][i],.137+i*.003)
  // 안쪽의 연녹색 바닥, 낮은 문지방과 밝은 콘크리트. 도로까지 이어지는 잘록한 입구.
  const line=k.edge(8).at
  paving(k.rect(8,-1.829,1.791,2.911,.121),0x88ab97,.158)
  paving([line(-1.829,2.911),line(1.791,2.911),line(1.791,9.136),line(2.045,9.776),line(-2.153,9.776),line(-1.829,9.247)],0xd3d1cb,.158)
  for(let i=0;i<8;i++){
   const d=3.088+i*.827
   ribbon([line(-1.754,d),line(1.717,d)],.017,.172,0x979690,model,false)
  }
  const garden=(p,color)=>{
   paving(p,color,.149)
   ribbon(p.slice(1),.143,.213,0xb5afa1,model,false)
   stacked.wall(p,k.y0-.262,k.y0+.648)
  }
  const east=[q(-15.383,.376),q(-15.383,2.969),q(-15.028,3.311),q(-.618,3.454),q(.226,3.156),q(.054,2.022),q(-.977,1.401),q(-.937,.376)]
  const westBed=[q(-19.788,.393),q(-19.788,2.932),q(-20.252,3.248),q(-33.316,3.298),q(-34.164,3.014),q(-34.572,2.463),q(-34.572,.412)]
  garden(east,0x7c8154);garden(westBed,0x707657)
  for(let i=0;i<19;i++){
   const s=-20.633-i*.703
   if(i===8||i===9)continue
   bushes.push([...q(s,1.183),.839+.097*Math.sin(i),1.126,0x9bac71])
   bushes.push([...q(s-.169,2.63),.631+.11*Math.cos(i),1.163,0x97ab73])
  }
  for(let i=0;i<21;i++){
   const s=-.426-i*.685
   bushes.push([...q(s,2.805-.069*Math.cos(i)),.658+.138*Math.sin(i*5),1.128,0x9aa865])
   if(i%4===1&&i<17)bushes.push([...q(s,1.703),1.154+i*.038,1.714,0x9dad71])
  }
  // 4월의 별관 앞 사진에서는 회양목 사이로 분홍색 철쭉이 두 구간에 피어 있다.
  for(let i=0;i<25;i++){
   const u=-20.32-i*.51
   if(i>8&&i<15)continue
   petals.push([...q(u,2.721),.727+.066*Math.sin(i),.729,[0xc2599f,0xbd458a,0xd672b0][i%3]])
  }
  for(const [s,v,h,w]of [[-12.111,1.831,3.209,2.074],[-.651,2.348,2.487,1.535],[-2.044,1.52,2.246,1.496]])bushes.push([...q(s,v),h,w,0x799555])
 })
}
// 학생회관은 낮은 식당동 사이에 벽돌 아케이드가 들어선다.
designs[15]=k=>{
 k=painted(k)
 const a=32.86*Math.PI/180,c=Math.cos(a),s=Math.sin(a)
 const q=(x,o)=>[-38.65+c*x+s*o,166.95+s*x-c*o]
 const rect=(x,u,o,v)=>[q(x,o),q(u,o),q(u,v),q(x,v)]
 const plane=rect(-20,20,0,-20),at=(x,o,y)=>[...q(x,o),k.y0+y]
 const put=(x,o,y,w,h,d,C,g=plain)=>k.part(...q(x,o),y,w,h,d,C,-a,g)
 const post=(x,o,y)=>{const [u,v]=q(x,o);return [u,k.y0+y,v]}
 const dark=mixedBrick('학생회관',['#543937','#4b3531','#5c3e38','#61413e','#553631','#513638','#64433e','#4a3738','#553e3b','#72483a'],'#978279')
 const stone=0x593b37,white=0xe3e3dc,ivory=0xd2d1c8,alu=0x9da39f,black=0x373636
 const flat={roof:0x8a9784,autoRoof:false,cope:null},H=12.486
 // 2023 학생회관 일·이층 평면도, 2025년 현장. 축간 4.2m, 상층은 휴게실 뒤쪽으로 깊게 물러난다.
 const main=rect(-12.6,16.863,-.958,-15.586)
 const west=rect(-16.864,-12.6,-7.07,-15.586)
 const east=rect(12.6,25.332,9.287,-13.175)
 const cafe=[...k.pick(0,1,2,3),q(-12.6,-7.07)]
 const block=(a,b,c,d,lo=-.41,hi=3.12)=>stacked.wall(rect(a,b,c,d),k.y0+lo,k.y0+hi)
 function body(p,h,lo=0,cover=flat){
  k.mass(p,lo,h,'cnUnion/blank',cover)
  for(let j=0;j<p.length;j++){
   const w=E(k,j,p)
   k.box(j,0,.032,h-.064,w*2+.201,.111,.319,0x655957,plain,p)
  }
 }
 function windowWall(p,j,left,right,lo,top,openings,depth=.31){
  bays(k,j,left,right,lo,top,openings,dark,{o:depth,depth:depth-.043,div:1,poly:p})
  for(const [l,r,y,h,_,n=2,trim=white]of openings){
   for(const t of [l,r])k.box(j,t,depth-.089,y,.101,h-y,.133,trim,plain,p)
   for(const t of [y-.064,h-.021])k.box(j,(l+r)/2,depth-.05,t,r-l+.138,.095,.233,trim,plain,p)
   for(let i=1;i<n;i++)k.box(j,lerp(l,r,i/n),.181,y,.046,h-y,.089,0x443e3e,plain,p)
  }
 }
 body(main,H);body(west,H-.163)
 body(east,5.054);body(cafe,4.681)
 // 여섯 개의 높은 아치 뒤에는 유리창 두 층과 1층 출입구가 별도의 벽으로 이어진다.
 const pitch=4.2,axes=[-2.5,-1.5,-.5,.5,1.5,2.5].map(n=>n*pitch)
 const front=axes.map(x=>[x-1.765,x+1.765,9.921,1.2,.442])
 brickArch(k,0,-12.927,12.927,.41,H,front,2.238,.651,dark,0x654540,.158,plane)
 brickArch(k,0,-12.924,12.924,.426,H-.192,front.map(([l,r,y,h,b])=>[l+.039,r-.039,y-.01,h-.048,b]),1.599,.138,dark,stone,.096,plane)
 put(0,2.023,H-.08,25.991,.112,.689,0x5d514c)
 for(let i=0;i<=6;i++){
  const x=(i-3)*pitch
  block(x-.353,x+.353,2.301,1.395,-.123,H)
  put(x,1.85,.069,.64,.41,.819,stone)
  put(x,1.854,.432,.675,.193,.869,0x69504b)
 }
 // 창 위의 벽돌은 실제 곡선을 따라 방사형으로 쌓인다. 상단은 사진처럼 수평으로 마감한다.
 for(let j=0;j<3;j++)put(0,2.255,12.143+.087*j,25.781,.023,.065,0x644540)
 const crown=rect(-12.873,12.875,1.54,-.959)
 k.mass(crown,11.309,H-.042,'cnUnion/blank',{...flat,soffit:0x4c3734})
 const cheek=rect(12.36,12.858,1.683,-.994)
 k.mass(cheek,5.05,H-.02,'cnUnion/blank',flat)
 // 배경의 물린 폭을 유지한다. 밑면은 별도의 원호 벽돌 한 단을 둔다.
 for(const x of axes){
  const v=k.edge(0,plane),pt=t=>{
   const [u,z]=v.at(x+1.765*Math.cos(t*Math.PI/24),2.304)
   return [u,k.y0+9.912+1.216*Math.sin(t*Math.PI/24),z]
  }
  for(let i=0;i<24;i++)plainBeam(pt(i),pt(i+1),.074,i%3?0x795243:0x896455,.153)
 }
 const narrow=rect(-12.888,-12.331,2.117,-3.046)
 brickArch(k,3,-2.58,2.58,4.52,H,[[.106,1.927,9.914,1.022,4.536]],.032,.54,dark,0x694c41,.143,narrow)
 // 2층은 반사창, 3층은 작은 개폐창과 녹색 블라인드가 있다.
 const outer=axes.flatMap((u,i)=>{
  const x=u-2.1315,w=i===0||i===5?1.44:1.704
  return [[x-w,x+w,5.026,6.911,[5.871],i===0||i===5?3:4],[x-w,x+w,8.706,10.348,[9.145],4]]
 })

 windowWall(main,0,-14.731,14.731,3.532,H-.064,outer)
 for(const x of axes){
  const w=Math.abs(x)>9?1.398:1.643
  for(let l=0;l<9;l++)put(x,-.761,9.23+l*.116,w*2,.071,.014,0x466861)
  for(const side of [-1,1]){
   const T=x+side*w*.751
   plainBeam(post(T,-.401,8.711),post(T,-.785,9.122),.031,0x7e8380,w*.442)
  }
 }
 // 돌출한 회랑 처마와 두 끝벽 때문에 안쪽으로 갈수록 어두워진다.
 const shadow=real.frame(k.edge(0,plane),k.y0)
 real.soft(shadow,-12.279,12.203,11.364,4.781,-.169,.661)
 real.soft(shadow,-12.279,12.203,-.377,2.02,.482,.489,true)
 const ground=axes.filter((_,i)=>i!==3)
 for(const x of ground){
  const open=x< -10
  glazing(k,0,x-1.797,x+1.797,[[.461,2.783,0],[2.783,3.436,0]],{o:-.748,pitch:1.206,frame:0x4c4744,open:0},plane)
  if(open){
   for(let i=0;i<17;i++)put(x,-.31,.53+i*.135,3.439,.128,.143,0x663f32)
   put(x,-.279,.471,2.992,.372,.137,0x393834)
   put(x,-.028,1.363,2.363,.095,.491,0xa6a8a6)
   block(x-1.202,x+1.202,-.82,.227)
  }
 }
 for(let i=-3;i<=3;i++)bays(k,0,i*pitch-.286,i*pitch+.286,.268,3.539,[],dark,{o:-.38,depth:.226,poly:plane})
 const floor=.462,entry=pitch/2
 block(-12.6,12.6,-.967,-.625)
 block(-12.614,-12.275,-.666,4.596)
 k.door(0,entry,-.613,{w:3.247,h:2.963,y:floor,path:0,canopy:0,trim:0x747875,known:true,approach:16},plane)
 letters(k,0,entry,-.279,4.219,'학생회관',.421,.962,0xb69253,false,plane)
 for(const [u,w]of [[-12.6,-8.4],[-8.4,-4.2],[-4.2,0]]){
  const bulb=t=>post(lerp(u,w,t),1.351,3.663-.316*Math.sin(t*Math.PI))
  for(let i=0;i<18;i++){
   plainBeam(bulb(i/18),bulb((i+1)/18),.018,0x3a3530)
   const [x,y,z]=bulb(i/18)
   k.part(x,z,y-k.y0-.093,.041,.055,.041,0xffe8ae,0,ball)
  }
 }
 // 공지로120번길 쪽. 평면도에서는 큰 방 4칸과 돌출계단, 작은 밝은 창을 확인했다.
 // 골목에서 보이는 네 줄 외의 창 높이는 동아리실 위치와 층간 3.6m 기준으로 추정한다.
 const tank=rect(-.875,9.539,-7.805,-15.582)
 body(tank,14.58,12.44,{...flat,roof:0x779283})
 const back=rect(-16.864,16.863,-7.683,-15.586)
 const windows=[]
 for(const x of [-14.611,-10.477,-6.269,-2.622]){
  const u=-.0005-x,w=x> -3?1.205:1.43
  for(let i=0;i<3;i++){
   const y=1.123+3.6*i
   windows.push([u-w,u+w,y,y+1.974,[y+.829],3])
   for(let j=-1;j<=1;j++){
    if(i>0&&j===0&&x<-3)continue
    const t=x+j*2*w/3
    const open=x> -3&&i===2&&j<=0
    if(open)plainBeam(post(t,-16.289,y+.093),post(t,-15.899,y+.78),.048,0xc9c2b9,w*.61)
    for(const o of [y+.071,y+.817])put(t,-15.771,o,w*.655,.039,.054,black)
   }
  }
 }
 for(const x of [6.931,11.195,15.002]){
  const u=-.0005-x,w=x<8?1.221:1.369
  for(let i=0;i<4;i++){
   const y=.926+i*3.346
   windows.push([u-w,u+w,y,y+.719,[],2])
   put(x,-15.974,y+.738,w*2+.192,.09,.292,white)
  }
 }
 windowWall(back,2,-16.854,16.854,-.182,H-.093,windows,.286)
 block(-16.856,16.851,-15.575,-15.926)
 for(const x of [-12.654,-4.211,16.563]){
  put(x,-15.992,-.076,.127,12.167,.128,0x564948,pole)
  put(x,-15.992,12.026,.238,.222,.245,0xaa9e91)
  for(let i=1;i<6;i++)put(x,-15.997,i*2.014,.154,.068,.154,0xb3afaa,pole)
 }
 const tower=k.pick(...Array.from({length:25},(_,i)=>12+i),37,11)
 body(tower,14.65,0,{...flat,roof:0x789182})
 const towerRows=[[1.611,5.943,0x37343a],[5.943,6.627,0x797681],[6.627,8.877,0x675e6c],
  [8.877,9.852,0x736c7c],[9.852,10.543,0x88818d],[10.543,12.938,0x766c80],[12.938,14.024,0x756d81]]
 for(let j=0;j<24;j++){
  const w=E(k,j,tower),window=j>=8&&j<16
  const strip=(o,y,h,d,C)=>k.box(j,0,o,y,w*2+.017,h,d,C,plain,tower)
  bays(k,j,-w-.003,w+.003,-.116,window?1.51:14.571,[],dark,{o:.247,depth:.226,poly:tower})
  if(!window)continue
  bays(k,j,-w-.003,w+.003,14.047,14.587,[],dark,{o:.247,depth:.226,poly:tower})
  strip(.246,1.431,.174,.476,ivory)
  strip(.243,13.973,.171,.474,white)
  // 건물을 바라본 골목에서 왼쪽부터 번호를 매긴다. 위는 1·3, 아래는 가운데 두 짝이 벌어진다.
  const lane=Math.floor((15-j)/2)
  for(const [low,top,C]of towerRows){
   strip(.118,low,top-low,.135,C)
   strip(.203,low,.033,.062,0x38363d)
   if(low===9.852&&(lane===0||lane===2)||low===5.943&&(lane===1||lane===2)){
    const point=(o,y)=>{const [x,z]=k.edge(j,tower).at(0,o);return [x,k.y0+y,z]}
    strip(.213,low,top-low,.072,0x27272a)
    plainBeam(point(.452,low+.067),point(.225,top-.032),.05,0xd2cace,2*w+.007)
    strip(.449,low+.059,.048,.063,ivory)
   }
   if(low===6.627&&lane===2)strip(.184,low,.733,.031,0x342f37)
  }
  if(j%2===0)k.box(j,-w,.186,1.563,j===8?.089:.041,12.449,.099,j===8?ivory:black,plain,tower)
  if(j===15)k.box(j,w,.206,1.581,.089,12.461,.122,ivory,plain,tower)
 }
 put(3.17,-13.74,14.58,.065,1.098,.065,alu,pole)
 for(let j=0;j<5;j++){
  const v=-8.026-1.287*j
  put(11.082,v,12.491,1.047,.798,1.121,0xc8c7bf)
  put(11.082,v,13.282,.809,.076,.809,0x545453,pole)
  for(let i=0;i<6;i++)put(11.617,v+.063,12.617+i*.095,.052,.044,.816,0x8a8e85)
 }
 // 카페와 휴게실 사이 꺾이는 벽, 계단 옆으로 덧댄 승강기. 출입구 쪽은 불투명한 회색 판이다.
 const core=k.pick(39,40,41,42)
 k.mass(core,0,13.265,'gray/blank',{...flat,roof:0x727980})
 const skin=facingPanels(0x646b70,3.34,.847,0x41484c)
 for(let j=0;j<4;j++){
  const w=E(k,j,core),holes=j===1?[[-.28,.371,8.494,9.942,[]]]:[]
  bays(k,j,-w,w,-.146,13.265,holes,skin,{o:.205,depth:.177,div:1,poly:core})
  k.box(j,0,.086,13.259,w*2+.435,.081,.349,0x717876,plain,core)
 }
 windowWall(west,0,-2.124,2.124,4.688,H-.334,[[-1.606,1.116,5.283,6.248,[],3],[-1.606,1.116,8.881,9.841,[],3]])
 windowWall(west,3,-4.176,.368,-.051,H-.327,[[ -3.631,-1.129,1.016,3.083,[1.934],3],[-3.631,-1.129,4.771,6.726,[5.584],3],[-3.631,-1.129,8.393,10.341,[9.225],3]])
 for(const x of [-16.444,-12.744])put(x,-6.681,4.62,.111,7.623,.105,0xb7ac98,pole)
 windowWall(cafe,0,-4.121,4.127,-.143,4.597,[[-1.606,1.253,.972,3.191,[1.691],3]])
 windowWall(cafe,1,-2.549,2.549,-.143,4.597,[[-1.385,1.521,.897,3.365,[1.695],2]])
 windowWall(cafe,2,-4.276,4.276,-.143,4.597,[[-3.541,-.779,.894,3.367,[1.694],2],[.536,2.175,.893,3.366,[1.695],2]])
 for(const [j,n,r]of [[1,.068,1.453],[2,-2.16,1.381],[2,1.356,.819]]){
  for(const y of [.769,3.348])k.box(j,n,.344,y,r*2+.226,.139,.412,white,plain,cafe)
  for(let i=0;i<11;i++)k.box(j,n,.144,1.927+i*.126,r*2-.122,.031,.018,0x515e60,plain,cafe)
  // 사진에서 아래 두 짝이 들려 있다. 축은 상단 가로틀에 붙는다.
  const e=k.edge(j,cafe)
  for(const t of [-.5,.5]){
   const pt=(u,o,y)=>{const [x,z]=e.at(n+t*r+u,o);return [x,k.y0+y,z]}
   plainBeam(pt(0,.589,.958),pt(0,.195,1.67),.048,0x65777b,r-.05)
   for(const u of [-1,1])plainBeam(pt(u*r*.48,.603,.936),pt(u*r*.48,.207,1.691),.043,black,.042)
   k.box(j,n+t*r,.608,.934,r,.057,.069,black,plain,cafe)
  }
 }
 // 도면의 단부 후퇴와 사진의 수직 벽돌 세 줄, 카페 표지와 양면 주차 안내판.
 const nib=rect(-26.223,-25.326,-5.413,-7.055)
 body(nib,4.677)
 block(-26.227,-25.234,-5.41,-7.069)
 block(-21.217,-12.603,4.574,4.202)
 block(-25.669,-25.168,1.282,-7.048)
 const pilaster=rect(-14.221,-12.587,4.854,4.145)
 body(pilaster,4.807)
 block(-14.241,-12.561,4.883,4.121)
 for(const t of [2.437,2.756,3.075]){
  k.box(2,t,.446,-.085,.219,4.751,.327,0x573a37,plain,cafe)
  k.box(2,t,.607,-.085,.075,4.751,.047,0x49302d,plain,cafe)
  k.box(2,t,.446,4.649,.247,.083,.378,0x6d625d,plain,cafe)
 }
 const sign=rect(-14.201,-12.611,4.764,4.311),mid=-13.406
 put(mid,4.913,3.391,1.525,1.192,.109,0xe3e0d9)
 letters(k,0,0,.248,4.062,'CAFE',.355,.337,0x332e2e,false,sign)
 put(mid-.296,4.989,3.717,.649,.154,.028,0x383232)
 for(let i=0;i<3;i++){
  const x=mid-.183-i*.201
  for(const u of [0,.079,.158]){
   plainBeam(post(x+u,5.011,3.746),post(x+u-.027,5.011,3.838),.02,ivory)
   if(u>.01)plainBeam(post(x+u-.027,5.011,3.838),post(x+u-.072,5.011,3.828),.022,ivory)
  }
 }
 put(mid,4.884,1.192,.912,.871,.074,0x24568a)
 const notice=gateFrame(...q(mid,4.929),Math.PI-a)
 const accessMark=(ctx,W,H,arrow)=>{
  ctx.fillStyle='#24518a';ctx.fillRect(0,0,W,H)
  ctx.strokeStyle='#fff';ctx.lineWidth=H*.018;ctx.strokeRect(.023*W,.025*H,.954*W,.95*H)
  ctx.fillStyle='#fff'
  const line=(x,y,X,Y)=>{ctx.beginPath();ctx.moveTo(x*W,y*H);ctx.lineTo(X*W,Y*H);ctx.stroke()}
  if(arrow){
   ctx.fillRect(.029*W,.031*H,.942*W,.387*H)
   ctx.strokeStyle='#204179';ctx.lineWidth=H*.057
   line(.711,.221,.337,.221);line(.337,.221,.484,.117);line(.337,.221,.484,.325)
   ctx.beginPath();ctx.moveTo(W*.441,H*.924);ctx.lineTo(W*.942,H*.492);ctx.lineTo(W*.942,H*.924);ctx.fill()
  }else{
   ctx.textAlign='center';ctx.font='bold '+Math.round(H*.107)+'px sans-serif'
   ctx.fillText('장애인 전용 주차구역',W*.5,H*.174,W*.886)
   ctx.font='bold '+Math.round(H*.49)+'px sans-serif';ctx.fillText('P',W*.276,H*.647)
   ctx.lineWidth=H*.024
   for(let i=0;i<3;i++)line(.102,.747+i*.066,.888-i*.037,.747+i*.066)
  }
  ctx.save()
  ctx.translate(W*(arrow?.078:.481),H*(arrow?.473:.241))
  ctx.scale(.476,.486);ctx.lineWidth=H*.058;ctx.strokeStyle='#fff';ctx.lineCap='round'
  ctx.beginPath();ctx.arc(W*.331,H*.094,H*.079,0,Math.PI*2);ctx.fill()
  ctx.beginPath();ctx.arc(W*.31,H*.607,H*.262,.222,4.521);ctx.stroke()
  line(.33,.227,.387,.576);line(.387,.576,.687,.576);line(.687,.576,.806,.838);line(.806,.838,.92,.791);line(.364,.34,.562,.34)
  ctx.restore()
 }
 noticeFace(notice,0,0,k.y0+1.628-notice.y0,.912,.869,(ctx,W,H)=>accessMark(ctx,W,H,false))
 const sideNotice=gateFrame(...q(-12.534,4.107),Math.PI*.5-a)
 put(-12.56,4.107,1.128,.041,.861,.962,ivory)
 noticeFace(sideNotice,0,0,k.y0+1.562-sideNotice.y0,.964,.86,(ctx,W,H)=>accessMark(ctx,W,H,true))
 put(-12.529,2.868,.788,.063,3.004,.061,alu,pole)
 put(-12.538,2.868,3.774,.152,.242,.232,0x787878)
 plainBeam(post(-12.529,2.868,.803),post(-12.529,3.769,.271),.076,alu)
 put(-12.331,3.105,.129,.414,.384,2.977,0x745442)
 put(-12.353,3.105,.496,.404,.221,2.924,0x49602c)
 for(let i=0;i<12;i++)put(-12.342,1.855+i*.215,.614,.341,.292+(i%3)*.084,.428,[0x4a652e,0x3e572b,0x4c6e32][i%3],ball)
 const root=post(-12.365,2.692,.674),fork=post(-12.353,2.648,1.371)
 cnueTube(root,fork,.044,0x604833)
 for(let i=0;i<7;i++){
  const pt=(o,h)=>post(-12.355+.132*Math.sin(i*2.63),2.65+o,h)
  const n=(i-3)*.161,h=2.214-Math.abs(n)*.57
  cnueTube(fork,pt(n,h),.021,0x6b5248)
  cnueTube(pt(n,h),pt(n+.086,h+.123),.013,0x744b35)
  cnueTube(pt(n,h),pt(n-.069,h+.199),.014,0x846652)
 }
 block(-12.62,-12.131,4.668,1.529)
 // 낮에는 점등하지 않은 전구 줄. 아치 사이 늘어지는 높이는 사진 추정이다.
 for(let i=0;i<6;i++){
  const pt=t=>post(-12.6+(i+t)*pitch,2.475,3.733-.364*(1-(2*t-1)**2))
  for(let j=0;j<12;j++){
   const b=pt(j/12)
   cnueTube(b,pt((j+1)/12),.019,0x362920)
   put(-12.6+(i+j/12)*pitch,2.475,b[1]-k.y0-.122,.067,.118,.066,0x302922,pole)
   put(-12.6+(i+j/12)*pitch,2.475,b[1]-k.y0-.19,.049,.053,.049,0xffe6bb,ball)
  }
 }
 // 목련관 쪽 세 개의 아치창. 2023 평면의 측문은 2024·2025 사진에 남지 않아 같은 벽의 창을 따른다.
 const spans=[[-10.628,-4.248],[-3.218,3.218],[4.248,10.628]]
 brickArch(k,1,-11.226,11.226,-.143,4.998,spans.map(([l,r])=>[l,r,2.963,.784,1.014]),.456,.363,dark,0x634039,.147,east)
 for(const [l,r]of spans){
  const u=(l+r)/2,w=(r-l)/2
  const line=(t,y)=>{const [x,z]=k.edge(1,east).at(t,.401);return [x,k.y0+y,z]}
  glazing(k,1,l,r,[[1.027,1.978,0],[1.978,3.77,0]],{pitch:1.608,frame:0x3f3937,o:.19,open:0},east)
  for(let i=0;i<24;i++){
   const point=t=>line(u+w*Math.cos(t*Math.PI/24),2.962+.784*Math.sin(t*Math.PI/24))
   plainBeam(point(i),point(i+1),.117,white,.143)
  }
  k.box(1,u,.394,.952,r-l+.086,.125,.351,white,plain,east)
  for(const t of [l,r])k.box(1,t,.396,1.005,.122,2.004,.147,white,plain,east)
  for(let i=-3;i<=3;i++)k.box(1,u+i*w/4,.353,1.01,.053,.963,.069,black,plain,east)
  for(let i=0;i<7;i++)k.box(1,u,.241,2.011+i*.138,2*w,.071,.017,0x427169,plain,east)
 }
 for(const u of [-10.941,10.941]){
  k.box(1,u,.55,.629,.107,3.509,.103,0xbabbb6,pole,east)
  k.box(1,u,.55,4.128,.25,.295,.256,0x767573,plain,east)
  const pt=(o,h)=>{const [x,z]=k.edge(1,east).at(u,o);return [x,k.y0+h,z]}
  plainBeam(pt(.546,.653),pt(.843,.392),.099,alu,.119)
 }
 bays(k,1,-11.207,11.207,-.091,.474,[],dark,{o:1.209,depth:.97,poly:east})
 k.box(1,0,.866,.423,22.396,.073,.594,0x687546,plain,east)
 for(const h of [-11.036,11.036])k.box(1,h,.771,-.161,.402,.677,.979,ivory,plain,east)
 block(25.296,26.581,9.302,-13.216,-.411,.952)
 // 상층 귀퉁이와 옥상 출입구. 2021 거리뷰의 세로창 두 칸 사이에 폭이 큰 창 한 틀이 있다.
 const endGlazing=[[1.497,2.462,8.406,10.476,[9.994],1],[-3.258,-.199,8.411,10.481,[9.976],3],
  [-3.269,-.202,5.091,6.886,[6.392],3]]
 windowWall(main,1,-7.307,7.307,5.065,H-.091,endGlazing)
 const eastJoint=rect(12.6,16.863,1.586,-.961)
 k.mass(eastJoint,5.012,H-.021,'cnUnion/blank',flat)
 windowWall(eastJoint,1,-1.266,1.266,5.061,H-.112,[[-.621,.314,5.201,6.743,[],2],[-.621,.314,8.793,10.386,[],2]])
 windowWall(eastJoint,0,-2.123,2.123,5.064,H-.113,[[-1.485,1.858,5.466,6.473,[],3],[-1.485,1.858,9.074,10.082,[],3]])
 k.box(0,2.012,.348,5.017,.091,6.782,.092,0xbebbb4,pole,eastJoint)
 k.box(0,2.012,.348,11.671,.218,.257,.245,0xbebbb4,plain,eastJoint)
 k.box(1,.236,.356,5.038,1.303,2.229,.147,0x746a63,plain,main)
 for(const t of [-.428,.899])k.box(1,t,.433,5.038,.074,2.262,.11,ivory,plain,main)
 k.box(1,.234,.479,7.269,1.568,.083,.51,ivory,plain,main)
 k.box(1,.711,.481,5.876,.042,.277,.042,alu,pole,main)
 // 뒤편 1층 두 세로창과 단독 출입문, 양쪽으로 젖혀진 작은 환기창.
 const eastMid=18.966,side=eastMid-19.991
 windowWall(east,2,-6.356,2.087,-.172,4.985,[[-5.659,-5.033,.908,3.245,[],1],[-4.562,-3.945,.908,3.245,[],1],[.066,1.714,1.29,2.68,[1.745],2]])
 k.door(2,side,.112,{main:false,y:.477,w:1.016,h:2.324,path:0,canopy:0,trim:0x493f3d},east)
 cutSteps(k,[[k.rect(2,side-1.133,side+1.124,.973,.241,east),.477],[k.rect(2,side-1.143,side+1.131,1.266,.973,east),.342],[k.rect(2,side-1.166,side+1.172,1.569,1.266,east),.215]],0xb9a8a2,0x754942)
 k.box(2,side,.932,2.997,1.535,.127,1.471,white,plain,east)
 for(const t of [-5.349,-4.251,.891])k.box(2,t,.402,t>0?2.72:3.26,t>0?1.952:.887,.132,.641,white,plain,east)
 for(const t of [.474,1.303]){
  const point=(o,y)=>{const [x,z]=k.edge(2,east).at(t,o);return [x,k.y0+y,z]}
  plainBeam(point(.532,1.309),point(.196,1.769),.059,0x8f9699,.743)
 }
 k.box(2,-6.203,.361,-.105,.098,5.071,.106,0x654a43,pole,east)
 block(16.827,25.357,-13.144,-13.49)
 // 전면의 좁은 창과 반원형 흰 차양. 안쪽에서 검은 문틀 두 짝이 보인다.
 const door=23.218,inners=[14.383,16.269,18.155,20.041]
 windowWall(east,0,-6.358,6.358,-.094,4.967,inners.map(t=>[t-eastMid-.568,t-eastMid+.568,1.132,3.23,[],1]))
 for(const t of inners){
  for(const h of [1.012,3.241])put(t,9.655,h,1.387,.141,.433,white)
  for(let i=0;i<15;i++)put(t,9.473,1.203+i*.131,1.02,.071,.05,0x527579)
 }
 block(12.59,25.391,9.611,9.253)
 k.door(0,door,9.409,{main:false,y:floor,w:2.163,h:2.521,path:0,canopy:0,trim:alu,head:2.022},plane)
 const arc=Array.from({length:25},(_,i)=>q(door-1.48*Math.cos(Math.PI*i/24),9.497+1.474*Math.sin(Math.PI*i/24)))
 k.mass(arc,3.149,4.012,'white/blank',{...flat,roof:0xe4e4dd,round:true})
 for(let i=0;i<24;i++){
  const w=E(k,i,arc)
  k.box(i,0,.039,3.162,w*2+.04,.85,.108,white,plain,arc)
 }
 for(const t of [21.504,25.067]){
  put(t,9.734,.129,.072,4.257,.072,0xc1bdb3,pole)
  put(t,9.734,4.211,.263,.263,.181,0x828580)
 }
 put(25.034,10.056,3.242,.077,.099,.631,alu)
 put(25.034,10.38,3.178,.237,.202,.223,ivory,ball)
 const shelter=rect(20.102,22.313,-5.142,-7.354)
 body(shelter,5.826,5.025,{...flat,roof:0xd2d2c9})
 for(let i=0;i<4;i++){
  const v=-8.479+i*.971
  put(17.993,v,5.078,1.183,.842,.783,0xc5c4bb)
  cnueTube(post(18.56,v,5.501),post(18.647,v,5.501),.514,0x7c8183)
  put(17.649,v,5.082,.677,.122,.824,0x525554)
 }
 put(21.126,-12.934,4.966,8.471,.141,.402,0x665b49)
 // 아케이드 바닥과 낮은 세 단. 경사로는 사진처럼 카페 앞에서 바깥 마당으로 곧장 내려간다.
 const apron=[q(-12.533,-.902),q(12.578,-.902),q(12.578,9.256),q(25.505,9.256),q(25.505,11.321),q(10.496,11.321),q(10.496,2.493),q(-12.533,2.493)]
 cutSteps(k,[[apron,floor],[rect(-10.524,10.496,2.839,2.493),.329],[rect(-10.524,10.496,3.188,2.839),.211],[rect(21.061,24.791,11.671,11.321),.33],[rect(21.061,24.791,12.036,11.671),.21]],0xbeb7ac,0x817970)
 for(let i=-23;i<=21;i++)put(i*.492,.934,floor+.002,.016,.009,3.123,0x989288)
 for(let i=0;i<6;i++)put(-.321,-.181+i*.491,floor+.001,23.416,.009,.017,0x998f87)
 for(let i=0;i<30;i++)put(10.774+i*.49,10.287,floor+.007,.014,.008,2.045,0x978f86)
 for(let i=0;i<4;i++)put(17.981,9.689+i*.452,floor+.001,14.942,.012,.012,0x958f85)
 for(let i=0;i<4;i++)put(10.748+i*.493,5.893,floor+.002,.014,.009,6.793,0x989288)
 for(let i=0;i<14;i++)put(11.555,2.716+i*.493,floor+.006,2.091,.009,.014,0x989288)
 put(entry,.728,floor+.016,1.94,.032,1.047,0x31473f)
 const ramp=-11.414,rampEnd=level(...q(ramp,6.94))-k.y0+.162
 walkSpan(at(ramp,2.471,floor),at(ramp,6.944,rampEnd),1.691,[-1,1],.493,0xbab2a9,true)
 for(const d of [-.774,.774])for(let i=1;i<12;i+=2){
  const x=ramp+d,t=i/12,v=lerp(2.471,6.944,t),h=lerp(floor,rampEnd,t)
  put(x,v,h+.495,.028,.417,.028,0xa5a9a8,pole)
 }
 // 세 기둥은 경사로 옆에 일렬로 놓여 있다. 옆면과 바닥판만 막고 접근 폭을 남긴다.
 for(const v of [3.663,4.642,5.621]){
  const x=-10.297,y=level(...q(x,v))-k.y0+.159
  put(x,v,y,.366,.078,.378,0x373533)
  put(x,v,y+.061,.289,.837,.317,0x342e28)
  put(x,v,y+.893,.286,.042,.304,0xab8138)
  for(const d of [-.148,.148]){
   put(x+d,v,y+.161,.018,.469,.051,0x99753f)
   put(x+d,v,y+.668,.022,.147,.143,ivory)
  }
  block(x-.211,x+.211,v+.195,v-.195,-.17,y+1.046)
 }
 put(25.164,10.927,.088,.708,.541,2.433,white)
 put(25.164,10.927,.622,.629,.074,2.343,0x5b7844)
 block(24.802,25.544,12.142,9.733,-.113,.983)
 // 녹색 반원 지붕은 네 개 창 앞에 걸치고, 옆 출입 계단을 비운다.
 const bike=16.217
 block(12.442,19.961,13.513,11.375,-.111,1.732)
 put(bike,11.41,.078,7.594,.435,.298,stone)
 for(let i=0;i<22;i++){
  const point=j=>post(bike,12.591+1.019*Math.cos(Math.PI*j/22),1.696+.702*Math.sin(Math.PI*j/22))
  plainBeam(point(i),point(i+1),.031,0x355b53,7.336)
  for(const x of [12.611,14.417,16.219,18.028,19.813]){
   const point=j=>post(x,12.591+1.023*Math.cos(Math.PI*j/22),1.718+.699*Math.sin(Math.PI*j/22))
   plainBeam(point(i),point(i+1),.044,alu)
  }
 }
 for(const t of [12.608,19.818]){
  put(t,11.683,.051,.077,1.71,.067,alu,pole)
  put(t,13.382,.063,.079,1.924,.064,alu,pole)
 }
 for(let t=12.823;t<19.687;t+=.57){
  for(const o of [12.022,12.811])put(t,o,.065,.054,.574,.055,alu,pole)
  put(t,12.421,.582,.055,.057,.817,alu)
 }
 put(bike,12.084,1.215,7.132,.409,.091,0xd0c8ac)
 k.sign(0,bike,12.148,1.415,'자전거 보관소',.249,'#14352b',plane,3.024)
 land.extra.push(()=>{
  const yard=[q(-25.096,1.31),q(-28.376,5.982),q(-24.502,12.725),q(7.848,12.58),q(11.582,14.825),q(26.651,14.63),q(26.921,9.017),q(12.182,8.873),q(11.983,1.313),q(-11.064,1.289),q(-12.028,4.013),q(-20.69,4.041)]
  cnueYards.push(yard)
  clearBeds((x,z)=>inside(yard,x,z))
  land.paved.push((x,z)=>inside(yard,x,z))
  const paint=[]
  const line=p=>p.forEach(([x,y],i)=>{if(i)paint.push([q(...p[i-1]),q(x,y)])})
  line([[-16.746,4.924],[-16.746,9.948],[-13.531,9.948],[-13.531,4.924],[-16.746,4.924]])
  line([[-13.531,9.948],[-12.744,9.948],[-12.744,4.924],[-13.531,4.924]])
  for(let i=0;i<7;i++)line([[-13.514,5.012+i*.682],[-12.774,5.531+i*.682]])

  seams(paint,.093,.236,white)
 })
}
// 북동 언덕의 건물군. 단차를 따라 긴 진입 계단과 식재대를 둔다.
// 외부에서 실제 계단이 비치는 판유리. 내측 난간은 면 뒤에 두고 모서리 두 면을 따로 닫는다.
function clearStair(k,j){
 const e=k.edge(j),at=e.at,mats=new Map()
 function pt(s,o,y){
  const [x,z]=at(s,o)
  return [x,k.y0+y,z]
 }
 const panel=(s1,o1,s2,o2,b,t,alpha=.234,tone=0x448294)=>{
  const token=tone+'-'+alpha
  if(!mats.has(token))mats.set(token,[])
  const group=mats.get(token)
  const lo=pt(s1,o1,b),hi=pt(s2,o2,t)
  group.push(...lo,...pt(s2,o2,b),...hi,...lo,...hi,...pt(s1,o1,t))
 }
 const finish=()=>{
  for(const [key,p]of mats){
   const [tone,alpha]=key.split('-').map(Number)
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(p,3))
   g.computeVertexNormals()
   const m=new T.Mesh(g,new T.MeshStandardMaterial({color:tone,transparent:true,opacity:alpha,metalness:.214,roughness:.24,side:T.DoubleSide,depthWrite:false}))
   m.userData.idx=k.id;m.userData.raised=true;model.add(m)
  }
 }
 // 경사 부재와 디딤판 높이를 같은 기준점에 맞춘다.
 const flight=(a,b,o,base,h,n,d,stone=0xdbded8,bar=0xabb2af,skirt=true,slab=.197)=>{
  const u=(b-a)/n,v=h/n
  const along=(x,z,y,t,g,c,w)=>plainBeam(pt(a,x,base+y),pt(b,z,base+y+t),g,c,w)
  along(o,o,.0245-slab/2,h,slab,stone,d)
  for(let l=0;l<n;l++)k.box(j,a+u*(l+.5),o,base+v*l-.079,Math.abs(u)+.004,v+.083,d,stone)
  for(const sign of [-1,1]){
   const x=o+sign*(d-.099)/2
   along(x,x,1.04,h,.053,bar,.055)
   if(skirt)along(x,x,-.03,h,.328,stone,.108)
   for(let l=0;l<=n;l++)k.box(j,a+l*u,x,base+v*l,.028,1.021,.029,bar)
  }
 }
 return {panel,flight,finish,pt}
}
designs[11]=k=>{
 k=painted(k)
 // 전산교육관 창호교체 설계도 12~16·20쪽. 창호 위치는 평면도, 높이·분할은 창호 일람표를 따른다.
 // 서측 계단실과 북쪽 뒷문 사이의 실과 복도는 열지 않는다. 사선동의 세미나실 앞 후퇴부만 외부 통로다.
 const j=11,e=k.edge(j),q=e.at,H=16.71,cap=0xe1e2de
 const brick=mixedBrick('전산',['#a96142','#b86f50','#9e5e40','#ac6649','#98553e','#a7644c','#ab6952','#b86c52'],'#c79779')
 const white=0xeceeea,ink=0x46575a
 const X=u=>(523-u)*.0735,Y=v=>(v-503)*.0735
 const plan=points=>points.map(([u,v])=>q(X(u),Y(v)))
 const core=[[202,235],[523,235],[523,307],[570,307],[570,271],[651,271],[651,317],[672,338],[693,317],[942,566],[826,682],[647,503]]
 const ground=plan([...core,[202,503]])
 const floor3=plan([...core,[267,503],[267,388],[202,388]])
 const blank='cnComputer/blank'
 const shell={autoRoof:false,cope:null,surfaces:{all:blank}}
 // 설계도 12쪽 세미나실 2 앞의 두 화살표와 배수구. 13쪽 위층 창은 원래 벽선에 있다.
 const edge8=k.edge(8),eastAt=(u,v)=>edge8.at(u-edge8.L*.5,v)
 const rearA=7.246-edge8.L*.5,rearB=16.261-edge8.L*.5,depth8=2.646,head8=2.846
 const returns=k.notch(8,rearA,rearB,depth8),recess8=k.pull(8,depth8)
 k.mass(k.notch(8,rearA,rearB,depth8,ground),0,head8-.007,blank,shell)
 k.mass(ground,head8,7.846,blank,{...shell,soffit:0xd7d5ca})
 // 벽돌과 창턱까지 남긴 뒤 원래 건물 경계 안의 외부 바닥만 통행에 포함한다.
 k.open(k.rect(8,rearA+.187,rearB-.187,.548,.617-depth8))
 k.mass(floor3,7.846,11.743,blank,{...shell,soffit:0xe0ded7})
 k.mass(ground,11.743,H,blank,{...shell,roof:0xe0e1dc,cope:0xdddcd6,soffit:0xe4e1d8})
 // 도면에서 사선부로 접히는 귀퉁이와 엘리베이터 옆 돌출 계단실을 평면에 그대로 반영한다.
 stacked.wall(plan([[569,270],[652,270],[652,323],[569,323]]),k.y0-.261,k.y0+H)
 const backX=u=>(u-362.5)*.0735
 const upper=[4.784,8.683,12.572],sills=[.943,...upper]
 const ten=Array.from({length:10},(_,i)=>220.871+i*31.402)
 const east=Array.from({length:8},(_,i)=>-4.648+i*2.297)
 const diagonal=Array.from({length:8},(_,i)=>-8.045+i*2.293)
 // 1/AW 104개와 환기구 포함 1-1/AW 한 개. 2/AW는 이웃 바닥보다 1.5m 낮은 시청각실 쪽이다.
 function stripe(face,a,b,low,o=.437,poly=k.p){
  for(const y of [-3.063,-1.261,.804,2.847,4.646,6.691,8.544,10.593,12.434,14.484,H-.11])
   if(y>=low)k.box(face,(a+b)/2,o,y,b-a+.11,.131,.155,white,plain,poly)
 }
 const lite=(s,y,w=1.53,h=1.88,kind=1)=>[s-w/2,s+w/2,y,y+h,kind]
 const row=(cols,ys)=>ys.flatMap(y=>cols.map(s=>lite(s,y)))
 const paneRows=(lo,hi,kind)=>{
  if(kind===10||kind===11)return [lo,lo+.635,lo+1.736,lo+2.595,lo+3.266,lo+3.938,lo+4.535,hi]
  if(kind===2)return [lo,lo+.75,lo+2.05,hi]
  if(kind===5||kind>=7&&kind<10)return [lo,hi]
  return [lo,lo+(kind===6?.705:.75),hi]
 }
 function windows(face,a,b,base,top,list,o=.397,poly=k.p){
  const outer=list.map(a=>a.slice(0,4))
  bays(k,face,a,b,base,top,outer,brick,{o,div:1,depth:o-.046,poly})
  for(const [l,r,lo,hi,kind] of list){
   const center=(l+r)/2,w=r-l,multi=kind===10||kind===11
   const levels=paneRows(lo,hi,kind),glass=multi?0x8f9f9e:ink
   const grid=levels.slice(1).map((t,n)=>[n?levels[n]:lo+.032,t===hi?hi-.033:t,multi?2:0])
   const cols=multi||kind===3||kind===4?3:kind===5||kind===8.1?2:1
   glazing(k,face,l+.037,r-.037,grid,{o:.162,pitch:w/cols,wide:multi?.072:.057,frame:glass,deep:.112,floors:[.435,4.32,8.227,12.081],shade:multi?1.08:.874},poly)
   // 일람표 20쪽. 8번 한 개와 9번 네 개에만 280 환기구가 있고 8-1은 같은 폭 두 짝이다.
   if(kind===6||kind===7||kind===1.1||kind===8||kind===9||kind===9.1){
    const s=kind>=8?l+.313:l+.202
    k.box(face,s,.191,lo+.026,.046,hi-lo-.043,.092,glass,plain,poly)
    if(kind===9||kind===9.1){
     const t=kind===9?(r+s)*.5:r-.536
     k.box(face,t,.197,lo+.035,.056,hi-lo-.064,.097,glass,plain,poly)
     if(kind===9.1){
      k.box(face,t+.254,.217,lo+.043,.45,.4,.073,0x424c4b,plain,poly)
      for(let m=0;m<5;m++)k.box(face,t+.254,.268,lo+.097+.071*m,.434,.035,.047,0x7b8581,plain,poly)
     }
    }
    k.box(face,(s+l)/2,.204,hi-.327,s-l,.314,.063,0x647074,plain,poly)
    k.box(face,(s+l)/2,.252,hi-.298,.176,.188,.071,0x273137,pole,poly)
    if(kind===8){
     k.box(face,(s+l)*.5,.213,lo+.038,s-l-.017,.569,.058,0x9caaa8,plain,poly)
     k.box(face,(s+l)*.5,.258,lo+.176,.118,.118,.071,0x5a6866,pole,poly)
    }
   }
   // 각 창 위 물끊기는 가로띠보다 돌출된다. 장식용 막대가 개구부를 가리지 않도록 한다.
   if(!multi&&kind!==5&&kind<6){
    k.box(face,center,o+.044,hi-.066,w+.178,.112,.442,0x747a78,plain,poly)
    k.box(face,center,o+.252,hi-.143,w+.174,.094,.083,0x3c4443,plain,poly)
    k.box(face,center,o+.214,hi+.028,w+.221,.077,.216,0xc3c7c0,plain,poly)
   }
   for(let t=0;t<cols;t++){
    const x=l+w*(t+.5)/cols
    k.box(face,x,.217,lo+.091,w/cols-.166,.043,.048,glass,plain,poly)
    if(multi&&t===1)for(const h of [lo+.064,lo+3.969]){
     const d=w/3-.127
     k.box(face,x,.526,h,d,.061,.094,0xb6bfbc,plain,poly)
     for(const s of [x-d/2,x+d/2])tie(k,face,[s,.196,h+.582],[s,.532,h],.056,0xb3b9b5)
    }
   }
  }
 }
 const end=E(k,5)
 // 북쪽 강의실동 4개 층 10열의 행과 두 줄씩 이어지는 흰 띠.
 windows(5,-end-.296,end+.287,-.157,H,row(ten.map(backX),sills))
 stripe(5,-end-.317,end+.296,.62)
 for(const u of [-6.947,-.029,6.9]){
  downpipe(k,5,u,15.827,.609,0x552f26)
  k.box(5,u,.578,15.616,.352,.35,.324,0x683528)
  k.box(5,u,.597,15.931,.391,.081,.373,0x462c21)
 }
 // W54·57N. 1층 하부에만 보이는 가는 방범창과 모서리 금속관
 for(const s of ten.map(backX)){
  for(let n=-4;n<=4;n++)k.box(5,s+n*.159,.276,.992,.025,1.764,.023,0x63665e)
  for(const y of [1.213,2.455])k.box(5,s,.293,y,1.425,.027,.024,rail)
 }
 k.box(5,-end+.755,.456,-.084,.048,16.772,.062,0x574139,pole)
 const front=ten.map(X)
 const regular=[lite(X(238),.943,3.34,1.88,3),lite(X(301),.943,3.48,1.88,4),lite(X(364),.943,3.48,1.88,4)]
 const pair=[lite(X(426),.859,3.38,5.8,10),lite(X(489.5),.859,3.68,5.8,11)]
 windows(11,-.129,X(202)+.213,-.414,7.845,[...regular,...pair])
 windows(11,-.129,X(267)+.273,7.846,11.739,row(front.slice(2),[upper[1]]))
 windows(11,-.129,X(202)+.183,11.742,H,row(front,[upper[2]]))
 stripe(11,-.139,X(202)+.187,12.03)
 for(const h of [8.544,10.593])k.box(11,X(395),.461,h,19.331,.131,.151,white)
 for(const h of [2.845,4.646])k.box(11,X(300.8),.443,h,14.903,.131,.153,white)
 k.box(11,X(363),.453,6.691,23.737,.131,.177,white)
 // 지붕 아래 마지막 층만 앞까지 닫혀 있고, 그 아래 한 층 모서리는 기둥과 후퇴벽이다.
 const recess=k.edge(12,floor3).L/2
 bays(k,12,-recess-.182,recess+.173,7.843,11.734,[],brick,{poly:floor3})
 const alcove=k.edge(13,floor3).L/2
 glazing(k,13,-alcove+.299,alcove-.242,[[7.972,8.991,2],[8.991,10.479,0],[10.479,11.392,2]],{pitch:1.097,o:.319,frame:ink},floor3)
 k.box(j,X(236),Y(388)+.283,7.831,4.857,.597,.28,0xbec0b8)
 k.box(j,X(206),.043,6.621,.518,5.113,.678,0x9c573f)
 k.box(j,X(234),-.126,11.615,4.875,.126,1.319,cap)
 k.box(j,X(234),.436,11.645,4.875,.133,.242,white)
 // 기계실 상부 창과 좁은 두 개 높은 창, 2층 뒤 강의실의 높이 차이.
 const end9=E(k,9),end10=E(k,10),end8=E(k,8)
 windows(9,-end9-.265,end9+.265,-4.069,H,row([-2.881,2.072],upper.slice(1)))
 windows(10,-end10-.299,end10+.228,-4.071,H,[...row(diagonal,upper),lite(5.937,1.823,1.53,1.05,5),lite(8.018,1.823,1.53,1.05,5)])
 stripe(10,-end10-.345,end10+.111,-3.506);stripe(9,-end9-.326,end9+.339,-3.521)
 const wideBack=east.flatMap((s,i)=>[
  lite(s,i>3?1.797:1.502,1.55,.95,i===0?8:i<4?8.1:i===4?9.1:9),
  i<3?lite(s,4.784,1.53,1.88,i===0?1.1:1):lite(s,3.304,1.53,3.36,2)
 ])
 const highBack=sills.flatMap(h=>[-10.944,-7.428].map(s=>lite(s,h+.65,1.08,1.18,6)))
 const low8=wideBack.filter(a=>a[2]<head8)
 windows(8,-end8-.177,end8+.257,head8,H,[...row(east,upper.slice(1)),...wideBack.filter(a=>a[2]>head8),...highBack.slice(2)],.443)
 windows(8,-end8-.177,rearA,-3.873,head8,highBack.slice(0,2),.443)
 windows(8,rearB,end8+.257,-3.873,head8,low8.slice(4),.443)
 windows(8,rearA,rearB,-3.873,head8,low8.slice(0,4),.443,recess8)
 for(const face of [9,11]){
  const a=depth8*.5+.436,b=depth8*.5-.298
  bays(k,face,face===9?-a:-b,face===9?b:a,-.748,head8,[],brick,{o:.132,depth:.204,poly:returns})
 }
 // 617.5초 밝은 창대 아래 적갈 벽돌과 흰 띠. 후퇴부 양쪽의 짧은 반환벽에서도 띠를 잇는다.
 stripe(8,-end8-.264,end8+.293,6.562,.509)
 for(const [l,r,v]of [[-end8-.239,rearA+.176,.493],[rearB-.176,end8+.181,.493],[rearA,rearB,.493-depth8]]){
  k.box(8,(l+r)*.5,v,.804,r-l,.131,.179,white)
 }
 for(const face of [9,11])k.box(face,face===9?-.49:.49,.139,.804,depth8+.021,.131,.144,white,plain,returns)
 for(const h of [2.847,4.646]){
  const right=h>4?1.528:end8+.181
  k.box(8,(right-end8-.239)/2,.493,h,right+end8+.239,.131,.179,white)
 }
 for(const v of [-6.037,7.954])downpipe(k,8,v,15.869,.671,0x674136)
 // 중앙 세로관의 실제 하단은 그늘에 가려 있다. 통행 높이를 남겨 보 밑에서 후퇴 벽 쪽으로 꺾는다.
 const gutter=-1.181
 k.box(8,gutter,.671,2.675,.136,13.194,.136,0x674136,pole)
 k.box(8,gutter,.671,15.619,.24,.35,.24,0x674136)
 k.box(8,gutter,.671-depth8*.5,2.673,.136,.136,depth8+.127,0x674136)
 k.box(8,gutter,.671-depth8,.179,.136,2.546,.136,0x674136,pole)
 for(let h=.52;h<15.869;h+=2.1)k.box(8,gutter,h<2.67?.671-depth8:.671,h,.18,.08,.18,0x757575,pole)
 for(const [l,r,v,w]of [[-end8-.177,rearA+.175,.534,-.175],[rearB-.175,end8+.257,.534,-.175],[gutter-.096,gutter+.096,.771-depth8,.502-depth8]]){
  stacked.wall(k.rect(8,l,r,v,w),k.y0-.863,k.y0+head8)
 }
 for(const v of [-6.037,7.954])stacked.wall(k.rect(8,v-.09,v+.09,.763,.51),k.y0-.12,k.y0+3.32)
 for(const a of [1,2,3,5,6,7]){
  const w=k.edge(a,ground).L/2
  stripe(a,-w,w,.04,.086,ground)
 }
 stripe(4,-9.84,9.83,.06,.091)
 downpipe(k,4,7.909,16.628,.197,0x754132)
 for(const [u,y,w]of [[-7.159,-2.958,3.731],[-3.01,-.859,3.781]]){
  k.box(10,u,.467,y,w,2.799-y,.109,0x393e3a)
  k.louvers(10,u-w*.49,u+w*.49,y+.026,2.749-y,.137,.627,0x969e9d)
  k.frame(10,u-w*.5,u+w*.5,y,2.83-y,.099,.164,.647,0x5b625f)
  for(const x of [u-w*.5,u+w*.5])k.box(10,x,.623,y,.089,2.838-y,.266,0xa3a7a4)
 }
 for(const v of [-5.064,4.956])downpipe(k,10,v,15.249,.698,0x654039)
 for(const v of [4.762,18.582])downpipe(k,11,v,15.153,.618,0x663d2e)
 const chimney=-5.401
 k.box(9,chimney,.64,-3.42,1.527,20.92,1.134,0x9e5740)
 k.box(9,chimney,.64,17.49,1.709,.14,1.311,cap)
 stripe(9,-6.151,-4.631,-3.42,1.224)
 stacked.wall(k.rect(9,chimney-.779,chimney+.779,1.305,.005),k.y0-3.42,k.y0+17.497)
 for(const [y,w,h,tint] of [[17.625,.59,.236,0x6b6660],[17.86,.856,.093,0x434344],[17.95,.75,.063,0x747776]])k.box(9,chimney,.684,y,w,h,w,tint,pole)
 // 다목적실은 단일 원통이 아니라 긴 쪽이 휘어진 곡면이다. 2층 평면도의 기둥 둘과 외곽점을 따라 간다.
 const curve=new T.CatmullRomCurve3([[201,479],[190,519],[197,553],[220,580],[252,590],[286,589],[327,578],[368,552],[400,503]].map(([x,z])=>new T.Vector3(x,0,z)))
 const arc=curve.getSpacedPoints(113)
 const hull=arc.slice().reverse().map(p=>[p.x,p.z])
 const arcWall=plan([...hull,[203,444],[371,428]])
 k.mass(arcWall,.104,7.342,'smoke/cw/2.43',{roof:0xb2b8b8,round:true,autoRoof:false,cope:0xe1e5de})
 stacked.wall(arcWall,k.y0-.384,k.y0+7.337)
 for(const [u,v] of [[271,585],[332,567]])k.box(j,X(u),Y(v),-.641,.594,8.012,.592,0xd5d8d2,pole)
 const rim=(i,y,dist=.32)=>{
  const a=arc[i],d=curve.getTangentAt(i/113)
  const [x,z]=q(X(a.x)+dist*d.z,Y(a.z)+dist*d.x)
  return [x,y+k.y0,z]
 }
 for(let i=0;i<=113;i++){
  const [x,,z]=rim(i,0,.231),[u,,v]=rim(i,0,.101)
  const r=-Math.atan2(z-v,x-u)
  k.part(x,z,-.042,.523,7.267,.074,i%5?0xb3c4c7:0xbacbce,r,plain)
  if([18,19,42,43,74,75,96,97].includes(i)){
   const [u,,v]=rim(i,0,.382)
   k.part(u,v,2.382,.193,2.292,.099,0x4d6466,r,plain)
  }
  if(i%5===0)k.part(x,z,7.192,.064,.426,.061,0x94a5a3,r,plain)
  if(i<113)for(const y of [.162,2.416,4.733,7.192,7.591]){
   const rail=y>7.58
   plainBeam(rim(i,y),rim(i+1,y),rail?.081:.104,y<7?0x87969a:0xd9e0e0,rail?.074:.507)
  }
 }
 k.box(4,-8.958,1.76,-.322,2.183,7.428,3.445,0xa05d4b)
 for(const u of [-9.507,-8.893,-8.264]){
  k.box(4,u,3.507,3.182,.117,.918,.13,0x674332)
  k.box(4,u,3.534,4.058,.233,.2,.167,0x564c48)
 }
 k.box(4,-7.191,2.94,3.736,3.462,.749,5.72,0xdcdacf)
 k.box(4,-7.191,5.855,3.745,3.463,.746,.15,0xe5e5e3)
 // N0·I124N의 서쪽 계단실. 세로판은 옥상 위까지 뻗고 맨 위 유리참만 한 칸 더 내민다.
 const {flight,panel,finish,pt}=clearStair(k,4)
 const frame=0x98a5a7,stone=0xd2d0c8,A=-5.133,B=3.323,O=3.596
 const wall=(s,o,y,w,h,d,color=stone)=>k.box(4,s,o,y,w,h,d,color)
 wall(-1.16,.171,-1.21,8.96,17.792,.298,0x37424a)
 wall(-5.201,2.588,-1.155,.346,19.431,5.578,0xd3d2ca)
 for(let a=0;a<10;a++)wall(-5.201,2.598,a*1.878,.371,.033,5.592,0x848586)
 for(const r of [.731,2.655,4.582])wall(-5.201,r,.071,.362,18.2,.024,0x938d85)
 // 서측 하단 참의 두 방향과 세 계단의 중간참
 for(let i=0;i<4;i++){
  const h=.477+i*3.924
  wall(-3.908,1.892,h-.212,2.233,.213,3.312)
  if(i===3)break
  flight(-2.83,1.083,1.226,h,1.962,12,1.454)
  flight(1.083,-2.83,2.768,h+1.962,1.962,12,1.454)
  wall(2.118,1.89,h+1.725,2.081,.239,3.313)
  for(const y of [h+2.287,h+2.94])wall(2.067,3.243,y,2.037,.066,.049,0xaeb9b5)
  for(let l=0;l<13;l++)wall(1.09+l*.158,3.243,h+1.974,.025,.976,.034,0xbfc3b8)
 }
 const levels=[.374,1.478,2.06,3.43,4.346,5.65,6.24,7.493,8.347,9.265,9.906,11.085,12.205,13.361,13.937,15.348,16.022]
 const grid=[A,-3.64,-2.149,-.668,.821,2.302,B]
 panel(A,O,B,O,.374,12.205,.273)
 panel(-3.643,O,B,O,12.205,16.022,.273)
 panel(A,O+1.323,-3.643,O+1.323,12.205,16.022,.29)
 panel(-3.643,O,-3.643,O+1.323,12.205,16.022,.316)
 panel(B,.193,B,O,3.881,16.022,.317)
 for(const h of levels){
  const hi=h>=12.205,x=hi?-3.643:A
  wall((x+B)/2,O,h-.027,B-x,.063,.133,frame)
  if(h>=3.874)wall(B,1.894,h-.027,.116,.062,3.407,frame)
  if(hi){
   wall(-4.389,O+1.326,h-.027,1.491,.064,.128,frame)
   wall(-3.641,O+.663,h-.027,.133,.064,1.378,frame)
  }
 }
 for(const v of grid)wall(v,O,.331,.073,v===A?11.993:15.761,.134,frame)
 for(const v of [A,-3.643])wall(v,O+1.334,12.162,.079,3.854,.13,frame)
 for(const o of [.369,1.873])wall(B,o,3.836,.123,12.269,.074,frame)
 wall(B,1.894,3.667,.273,.231,3.527,cap)
 plainBeam(pt(B,.376,2.117),pt(B,2.587,3.739),.358,0xd1d0c9,.243)
 wall(B+.013,3.496,-.175,.139,16.351,.141,0x9da39f)
 for(const h of [5.65,13.361])for(const v of [.331,1.974]){
  wall(B+.17,v+.684,h,.244,.054,1.398,0xa5b3b5)
  for(const t of [v+.042,v+1.348])plainBeam(pt(B+.317,t,h),pt(B+.063,t,h+.567),.045,0xadb6b4)
  wall(B+.133,v+.676,h+.09,.113,.382,1.297,0x3e5456)
 }
 wall(-4.389,O+.658,12.013,1.62,.228,1.371,cap)
 wall(-4.389,O+.658,15.974,1.66,.24,1.568,cap)
 wall(-.857,1.964,16.011,8.713,.261,3.712)
 wall(-1.423,3.559,16.222,7.614,.796,.326)
 wall(-1.444,3.848,15.855,7.442,.383,.656,0x92999d)
 wall(1.798,3.789,-1.63,1.033,18.694,.423)
 for(const x of [1.299,1.809,2.308])wall(x,4.008,-1.5,.019,18.56,.032,0x838682)
 for(let i=0;i<10;i++)wall(1.803,4.01,i*1.793,1.038,.026,.026,0x93948a)
 for(const h of [4.17,12.029]){
  plainBeam(pt(1.302,O+.148,h-1.972),pt(-1.928,O+.148,h+.166),.236,0xcbc9c2,.212)
  wall(-3.514,O+.15,h+.046,3.29,.224,.236,0xc9c8c2)
 }
 for(const [v,h,x] of [[-.668,1.478,0],[-2.15,1.478,0],[-.668,5.65,0],[-2.15,9.265,0],[2.309,9.265,0],[-3.641,13.361,0],[-4.95,13.361,1.329]]){
  const w=v>2?.99:v< -4?1.308:1.472
  wall(v+w*.5,O+x+.216,h,w,.066,.239,0xa5b3b5)
  for(const u of [v+.038,v+w-.039])plainBeam(pt(u,O+x+.289,h),pt(u,O+x+.077,h+.587),.049,0xa1aeb1)
  wall(v+w*.5,O+x+.128,h+.106,w-.087,.325,.061,0x3d5357)
 }
 finish()
 // 4번 길 보도와 두 단 차이인 서문, 곁의 지하계단. 아랫문 위치는 앞쪽 벽 뒤로 가려져 추정.
 const to=(s,o,y)=>[k.rect(4,s,o,6.011,4.081),y]
 wall(-6.633,1.876,-.47,2.873,4.571,3.799,0x645c50)
 wall(-6.633,3.795,3.274,2.86,.833,.124,0x424846)
 wall(-6.633,1.851,4.482,2.913,3.674,3.799,0x8f4d37)
 wall(-6.633,3.76,4.843,2.373,3.187,.224,0x3a4040)
 const entry=.461,lowFloor=14.98-k.y0
 const side=[to(-7.86,-2.86,entry),to(2.509,3.891,lowFloor)]
 for(let i=0;i<17;i++)side.push(to(-2.862+.316*i,-2.538+.316*i,lerp(entry,lowFloor,(i+1)/17)))
 cutSteps(k,side,0xc4c2bb,0x999790)
 wall(-.602,3.903,-2.455,8.827,4.151,.198)
 wall(-.602,3.902,1.696,8.937,.079,.319,0xdcdad2)
 wall(3.876,5.091,-2.47,.196,4.187,2.303)
 wall(-.122,6.124,-2.698,7.917,3.472,.197)
 wall(3.708,5.111,lowFloor, .155,2.264,1.536,0x272c31)
 k.door(4,-6.397,3.791,{y:entry,w:2.175,h:2.71,main:false,canopy:0,path:0,trim:0x687171})
 for(const [a,b,o]of [[-3.184,3.865,6.276]]){
  for(const y of [.836,1.819])wall((a+b)/2,o,y,b-a,.071,.071,rail)
  const n=Math.round((b-a)/.209)
  for(let i=0;i<=n;i++)wall(lerp(a,b,i/n),o,.689,i%7?.027:.074,1.118,i%7?.027:.074,rail)
 }

 const steps=[[-7.83,-5.197,6.284,6.005,.461],[-7.83,-5.197,6.641,6.268,.592],[-7.83,-5.197,7.018,6.627,.729]]
 cutSteps(k,steps.map(([a,b,c,d,y])=>[k.rect(4,a,b,c,d),y]))
 land.extra.push(()=>{
  paving(k.rect(4,-8.497,-4.911,9.084,7.017),0xbcb7ae,.123)
  paving([[-5.162,6.435],[3.863,6.435],[3.863,7.911],[-4.911,8.833],[-4.911,7.011],[-5.162,7.011]].map(([u,v])=>k.edge(4).at(u,v)),0xb9b4aa,.134)
  const q=k.edge(4).at
  for(const u of [-7.841,-7.154,-6.467,-5.78,-5.093])ribbon([q(u,7.089),q(u,9.058)],.017,.147,0x928e82,model,false)
  for(const v of [7.629,8.332,8.983])ribbon([q(-8.497,v),q(-4.911,v)],.021,.147,0x928e82,model,false)
 })
 for(const p of [k.rect(4,-5.46,3.591,3.925,.013),k.rect(4,-3.126,3.948,6.459,6.114)])solid.push(['전산관 서계단 벽',0,p,[]])
 // 부출입구 옆 표지와 벽등. 문에서 외부 복도로 이어지는 선을 지하 계단 난간과 분리한다.
 wall(-3.429,6.267,1.013,1.034,.686,.062,0xe0dfd8)
 wall(-3.429,6.32,1.053,.956,.281,.081,0x364b78)
 wall(-3.428,6.367,1.191,.514,.044,.023,0xeceae2)
 for(let i=0;i<4;i++)wall(-3.517+1.86*i,4.038,.876,.351,.058,.16,0x85878a)
 for(const u of [-7.991,-5.182])stacked.wall(k.rect(4,u-.149,u+.149,3.874,.021),k.y0-.554,k.y0+4.17)
 for(const [a,b,o,d]of [[3.731,4.015,6.278,3.843],[-4.86,3.9,4.025,3.753],[-7.944,-7.796,6.728,3.837]]){
  stacked.wall(k.rect(4,a,b,o,d),k.y0-2.47,k.y0+1.811)
 }
 // 시청각실 뒤 계단은 건물의 짧은 오목부 안쪽에 있다. 외부 출입문과 뒤의 유리참을 분리했다.
 const stair=backX(610.5),under=-2.646
 const A1=backX(570),B1=backX(651)
 k.door(5,stair,under+.13,{w:2.156,h:2.698,y:.452,path:0,main:false,canopy:0,trim:0x556262})
 for(const x of [A1+.084,B1-.084])k.box(5,x,under+.159,-.184,.333,16.862,.421,0xb8b9af)
 glazing(k,5,A1+.208,B1-.208,[[3.005,3.875,1],[3.875,4.456,2],[4.456,5.857,2],[5.857,6.687,0],[6.687,7.839,1],[7.839,9.303,0],[9.303,10.568,0],[10.568,11.763,1],[11.763,13.115,0],[13.115,14.507,0],[14.507,16.547,1]],{o:under+.175,pitch:1.354,wide:.078,frame:0x9ba8a4,shade:.77,floors:[.438,4.347,8.209,12.103]})
 // 계단탑 후면의 밝은 중앙판은 두 측면의 가느다란 유리를 남긴다.
 k.box(5,stair,under+.324,3.379,3.509,9.608,.138,0xbbbeb9)
 for(const u of [-1.058,.049,1.158])k.box(5,stair+u,under+.404,3.409,.024,9.521,.032,0x868883)
 for(let i=1;i<=5;i++)k.box(5,stair,under+.402,3.382+1.894*i,3.505,.027,.026,0x7f8583)
 k.box(5,stair,under+.949,3.177,2.943,.239,1.844,0xd0cdc6)
 for(const u of [A1+.697,B1-.698])k.box(5,u,under+.012,-.211,1.05,3.44,.141,0x95624d)
 cutSteps(k,[[k.rect(5,A1+.244,B1-.244,-.911,under+.005),.452],[k.rect(5,A1+.221,B1-.221,-.481,-.912),.337]],0xc1c0b6,0xa6a298)
 land.extra.push(()=>paving(k.rect(5,A1+.164,B1-.144,1.577,-.479),0xb7aa9e,.125))
 // 창호가 없는 벽돌 접합부의 큼직한 틈을 마감한다.
 for(const[s,v]of [[backX(523),-4.915],[A1,-4.884],[B1,-3.214]])k.box(5,s,v,-.208,.384,16.814,.388,0x9a553b)
 // 유리벽은 여섯 폭 가운데 왼쪽 한 폭에 세로틀이 더 있다. 높고 얇은 콘크리트 날개는 지붕 위까지 솟는다.
 const x0=-9.098,x1=-.173,s=X(581)
 k.box(j,-.096,.917,0,.366,17.917,2.134,0xc7c7c1)
 const rows=Array.from({length:19},(_,i)=>[4.031+i*.664,4.031+(i+1)*.664,2,1.067-i*.007])
 glazing(k,j,x0,x1,rows,{o:.513,pitch:1.488,wide:.063,deep:.153,frame:0xa8b9b4,floors:[.443,4.32,8.147,12.105]})
 k.box(j,x1-.776,.551,4.042,.057,12.609,.132,0x96a6a2)
 for(let i=0;i<=9;i++)k.box(j,-.094,.914,i*1.976,.379,.022,2.156,0x918e84)
 for(const o of [.261,1.105])k.box(j,-.091,o,.08,.389,17.831,.022,0x979792)
 for(const x of [x0,x1])k.box(j,x,.549,3.93,.114,12.84,.194,0xbcbeb5)
 k.door(j,s,.191,{w:6.389,h:2.803,y:.45,path:0,canopy:0,approach:24,trim:0x82948d,pairs:2})
 k.box(j,s,1.682,3.322,10.481,.709,3.346,0xb6beba)
 k.box(j,s,1.773,3.279,10.392,.093,3.049,0x788582)
 for(let i=-3;i<=3;i++){
  k.box(j,s+i*1.492,3.365,3.327,.022,.689,.026,0x65716c)
  if(i%2===0)k.box(j,s+i*1.247,2.772,3.245,.229,.037,.229,0xffefcb,pole)
 }
 for(const x of [s+4.147,s-3.893]){
  k.box(j,x,1.151,.374,.638,2.998,1.691,0xb3b4af)
  for(let i=0;i<4;i++)k.box(j,x,1.151,.483+.683*i,.647,.023,1.702,0x81867f)
  stacked.wall(k.rect(j,x-.338,x+.338,2.014,.261),k.y0+.284,k.y0+3.414)
 }
 // 계단과 조경석 단은 정면 사진과 측면 거리뷰 기준. 좌우 비탈 높이에 따라 석축 하부를 묻는다.
 const deck=[q(-14.866,8.611),q(5.235,8.611),q(5.235,.061),q(-9.036,.061),q(-14.866,5.935)]
 cutSteps(k,[[deck,.45]],0xbeb7ae,0x9f5941)
 const lower=13.82-k.y0,run=9.342
 for(const [a,w,n] of [[s,3.272,25],[-14.091,1.314,25]]){
  const rows=Array.from({length:n},(_,i)=>[k.rect(j,a-w/2,a+w/2,8.601+(i+1)*run/n,8.589+i*run/n),lerp(.45,lower,(i+1)/n)])
  cutSteps(k,rows,0xbbb4a7,0xa89e8c)
  if(a===s){
   const d=(.45-lower)/run
   stacked.wall(k.rect(j,s-.053,s+.053,17.936,8.594),k.y0+.234,k.y0+1.46,{x:q(s,8.596)[0],z:q(s,8.596)[1],sx:-d*(q(s,1)[0]-q(s,0)[0]),sz:-d*(q(s,1)[1]-q(s,0)[1])})
   for(let i=0;i<=5;i++)k.box(j,s,8.691+1.814*i,.347-(.45-lower)*.194*i,.046,.946,.046,0x8f9995,pole)
   const top=(o,y)=>{const [x,z]=q(s,o);return [x,y+k.y0,z]}
   for(const y of [.514,1.326])plainBeam(top(8.596,y),top(17.942,y+lower-.45),.047,0xadb8b5)
  }
 }

 const rock=new T.DodecahedronGeometry(.55,1)
 const vertex=rock.attributes.position
 for(let i=0;i<vertex.count;i++){
  const x=vertex.getX(i),y=vertex.getY(i),z=vertex.getZ(i)
  vertex.setXYZ(i,x+.08*y+.043*Math.cos(z*13+y*9),.822*y+.066*Math.sin(x*8+z*7),z-.19*y+.067*Math.cos(y*11+x*7))
 }
 rock.computeVertexNormals()
 // 대계단 우측은 벽돌 턱 하나 너머로 좁은 계단을 하나 더 둔다.
 for(let i=0;i<9;i++){
  const o=9.109+i*1.033,y=lerp(.39,lower,(i+.5)/9)
  for(const [a,b] of [[-12.842,s-1.638],[s+1.638,s+13.14]]){
   k.box(j,(a+b)/2,o,y-.839,b-a,.787,1.046,0x635c40)
   const n=Math.ceil((b-a)/.789)
   for(let m=0;m<n;m++){
    const v=Math.sin(i*13.7+m*2.35),u=lerp(a,b,(m+.5+.075*v)/n)
    const [x,z]=q(u,o+.383+v*.039)
    k.part(x,z,y-.656,.884+v*.09,.573+v*.083,.746,[0x98917d,0xb7a890,0x968a73,0xb2a790,0xb1ae9b][(m+3*i)%5],e.r+v*.71,rock)
    if(m%4!==1)k.box(j,u,o-.098,y-.169,.327,.132+.031*v,.238,(m+i)%4?0x6d7539:0x55602d,ball)
   }
  }
  // 돌단 가장자리에서 계단으로 가로지르지 않게 한다.
  for(const [a,b]of [[-13.402,s-1.648],[s+1.648,s+13.111]])stacked.wall(k.rect(j,a,b,o+.523,o-.523),k.y0+y-.923,k.y0+y+.719)
  const cheek=k.rect(j,-13.412,-12.867,o+.517,o-.517)
  k.box(j,-13.14,o,y-1.4,.537,1.931,1.03,0x99503b)
  for(const f of [0,1,3]){
   const w=k.edge(f,cheek).L/2
   bays(k,f,-w-.007,w+.006,y-.468,y+.531,[],brick,{o:.023,depth:.027,poly:cheek})
  }
  k.box(j,-13.14,o,y+.531,.613,.067,1.04,0xb67052)
 }
 for(let i=0;i<5;i++){
  const o=8.613+i*1.87,y=lerp(.45,lower,i/5)
  // 전산관 옆 좁은 등단은 아래 두 화단 바깥을 비스듬히 지난다. 4·5번째 경계도 그 방향에서 물린다.
  const b=i<3?-8.858-o*.945:i===3?-20.371:-18.486
  const a=-14.761
  if(a-b<.12)continue
  stacked.wall(k.rect(j,b,a,o+1.884,o-.008),k.y0+y-1.536,k.y0+y+.412)
  const curb=k.rect(j,b,a,o+1.889,o-.016)
  for(const f of [0,1,3]){
   const w=k.edge(f,curb).L/2
   bays(k,f,-w-.014,w+.013,y-1.473,y+.163,[],brick,{o:.068,depth:.071,poly:curb})
  }
  k.box(j,(a+b)*.5,o+.939,y-1.473,a-b,1.616,1.895,0x94543d)
  k.box(j,(a+b)*.5,o+.939,y+.132,a-b+.144,.093,2.038,0xa0604a)
  k.box(j,(a+b)*.5,o+.938,y+.214,a-b-.259,.021,1.613,0x655c3d)
  const count=Math.ceil((a-b-.342)/.515)
  for(let m=0;m<count;m++){
   const u=lerp(a-.159,b+.165,(m+.5)/count)
   for(const v of [1.368,.882,.428]){
    const t=Math.sin(11*m+17*v+2.78*i)
    k.box(j,u+.047*t,o+v+.071*t,y+.137,.332+.044*t,.245+.05*t,.336-.039*t,t<0?0x5a7530:0x607133,ball)
   }
  }
 }

 land.extra.push(()=>{
  const p=k.rect(j,-14.27,9.825,20.74,6.1)
  clearBeds((x,z)=>inside(p,x,z))
  // K2·N2와 항공. 양쪽 벽돌 곡면이 열리는 입구를 회색 연석 밖으로 늘리지 않는다.
  const [,right]=D.areas[24][1]
  const arc=(a,r=10.331)=>[165.728+r*Math.cos(a),-128.605+r*Math.sin(a)]
  const insideEdge=Array.from({length:11},(_,i)=>arc(lerp(3.282,2.438,i/10),10.526))
  const split=t=>D.areas[24][1][0].map((a,j)=>lerp(a,right[j],t))
  const entryBand=[split(.527),[175.7,-121.01],split(.647)]
  const apron=[q(-17.126,17.912),q(9.022,17.912),...insideEdge,[155.61,-119.335],...computerCurb.slice(1),...entryBand,right,[183.828,-120.291]]
  const tile=surface(512,512)
  tile.fillStyle='#64594e';tile.fillRect(0,0,512,512)
  for(let j=0;j<32;j++)for(let i=-1;i<16;i++){
   tile.fillStyle=['#826857','#826551','#896957','#806453'][Math.floor(2+1.98*Math.cos(i*49.3+j*14.6+i*j*.73))]
   tile.fillRect(32*i+j%2*16,16*j,31,15)
  }
  const field=texture(tile)
  const pattern=(x,z)=>[(x*.903+z*.428)/3.29,(z*.903-x*.428)/3.29]
  paving(apron,0xffffff,.184,field,pattern)
  for(let i=1;i<computerCurb.length;i++){
   const at=([x,z])=>[x,level(x,z)+.149,z]
   plainBeam(at(computerCurb[i-1]),at(computerCurb[i]),.127,0xb9b9b2,.161)
  }
  // 610~617초와 12쪽의 99.20 표고. 루버 오른쪽의 하단과 뒤편 사이를 나무 밑의 참으로 잇는다.
  // 아래는 밝은 돌, 위는 짙은 침목과 양옆의 자연석이다. 단수와 굴뚝을 도는 모서리는 추정이다.
  const slope=(u,v)=>[189.2+.94145*u+.33715*v,-121.1-.33715*u+.94145*v]
  const slab=(a,b,u,v)=>[slope(a,u),slope(b,u),slope(b,v),slope(a,v)]
  const run=8.635,n=24,rise=.15175,z0=13.874,yBase=k.y0
  const stair=(a,b)=>Array.from({length:b-a},(_,index)=>{
   const j=a+index
   return [slab(j*run/n,(j+1)*run/n+.001,-.813,.813),z0+rise*(j+1)-yBase]
  })
  cutSteps(k,stair(0,4),0xbab5a6,0x9f9b91)
  cutSteps(k,stair(4,n),0x807d72,0x615f59)
  cutSteps(k,[[slab(run,run+.722,-.814,.815),z0+n*rise-yBase]],0x93907f,0x656353)
  const lead=[right,[183.828,-120.291],[186.461,-119.869],slope(0,-.813),slope(0,.813),[188.339,-118.37],[186.459,-118.623]]
  paving(lead,0xffffff,.132,field,pattern)
  for(const s of [-1,1]){
   const a=slope(0,s*1.027),pitch=n*rise/run
   stacked.wall(slab(0,run+.251,s*.84,s*1.24),z0-.387,z0+.428,{x:a[0],z:a[1],sx:.94145*pitch,sz:-.33715*pitch})
   for(let i=0;i<15;i++){
    const d=(i+.5)*run/15,[x,z]=slope(d,s*(1.113+.051*Math.sin(i+s)))
    k.part(x,z,z0+pitch*d-yBase-.215,.63+.077*Math.sin(i*17),.481+.102*Math.sin(i+s),.505,[0x948875,0xb0a488,0x85837b,0x9e9786][i%4],.42+i*.575,rock)
   }
  }
  for(let i=4;i<n;i++){
   const d=run*i/n+.053,a=slope(d,-.799),b=slope(d,.799),h=z0+rise*(i+1)+.002
   plainBeam([a[0],h,a[1]],[b[0],h,b[1]],.011,0x594c40,.089)
  }
  // 계단 윗참에서 굴뚝을 비켜 뒤편으로 간다. 39번 부출입문으로 돌아가는 부분은 수관 가림으로 추정했다.
  const passage=[
   [-8.65,.031],[-7.565,1.014],[-6.097,2.126],[-4.87,2.989],[-4.427,3.047],[-4.111,2.888],
   [-2.113,1.011],[-1.367,.411],[-.746,.175],[7.292,.175],[7.292,-2.325],[16.218,-2.325],
   [16.218,.175],[25.906,.175],[26.384,.244],[26.957,.287],[27.254,.154],[27.254,-4.735],
   [28.88,-4.735],[28.88,.221],[28.608,1.184],[27.746,1.995],[-.431,1.995],
   [-3.838,5.166],[-4.297,5.291],[-5.228,5.185],[-6.901,4.135],[-8.397,2.851],[-9.906,1.085]
  ].map(([u,v])=>eastAt(u,v))
  paving(passage,0xffffff,.093,field,pattern)
  // 창호교체 도면의 SLOPE 두 개 사이에 있는 사각 배수구는 보도와 같은 높이다.
  const drain=11.759-end8,grateY=level(...eastAt(11.759,-.312))+.093-k.y0
  k.box(8,drain,-.312,grateY-.048,.655,.056,.828,0x565653,plain)
  k.box(8,drain,-.312,grateY+.006,.558,.009,.749,0x343937,plain)
  for(let i=-3;i<=3;i++)k.box(8,drain+i*.073,-.312,grateY+.014,.022,.009,.741,0x999a92,plain)
  // 616~618초. 뒤편 낮은 회색 벽의 꺾임은 12쪽 두 줄에 맞추고, 끝의 높이는 포장 높이에서 잰다.
  const border8=[[-4.072,5.745],[-.347,2.276],[6.529,2.276],[15.737,2.276],[24.561,2.276],[29.156,2.276]]
  const along=(u,v,h)=>{const [x,z]=eastAt(u,v);return [x,h,z]}
  const lowBank=(a,b,top)=>{
   const s=along(...a,17.476),t=along(...b,17.476)
   const L=Math.hypot(t[0]-s[0],t[2]-s[2]),dx=(t[2]-s[2])/L,dz=(s[0]-t[0])/L
   const wing=(p,v)=>[p[0]+dx*v,p[2]+dz*v]
   stacked.wall([wing(s,.308),wing(t,.308),wing(t,-.308),wing(s,-.308)],16.517,17.476+top)
   const beam=(y,h,c,w)=>plainBeam([s[0],y,s[2]],[t[0],y,t[2]],h,c,w)
   beam(17.476+top-.873,1.604,0x96938a,.581)
   beam(17.476+top-.041,.085,0xbcb9af,.609)
  }
  for(let i=1;i<border8.length;i++)lowBank(border8[i-1],border8[i],.867)
  // 낮은 담 밖 소나무 옆의 사각 기둥, 상부 띠와 구형 등. 기둥 간격과 색은 추정이다.
  for(const u of [28.919,25.157]){
   for(const [y,w,h,t]of [[16.684,.751,1.532,0x978f82],[18.215,.827,.094,0x756e62],[18.304,.743,.256,0xb7ad97],[18.557,.874,.127,0xcac3af]]){
    k.box(8,u-end8,2.276,y-k.y0,w,h,w,t,plain)
   }
   for(const s of [-.194,.194])k.box(8,u-end8+s,1.898,18.345-k.y0,.151,.154,.016,0x867f70,plain)
  }
  const bulbX=1.683-end8
  for(const [y,w,h,t,g]of [[17.938,.338,.649,0x817967,plain],[18.583,.159,.259,0x504d40,pole],[18.816,.092,1.459,0x4e5148,pole],[20.255,.207,.092,0x695f48,pole],[20.329,.376,.388,0xe5e1c9,ball]]){
   k.box(8,bulbX,2.279,y-k.y0,w,h,w,t,g)
  }
  land.paved.push((x,z)=>inside(p,x,z))
  for(const [a,o,h] of [[2.273,7.1,7.34],[5.8,7,8.6],[12.39,8.1,6.9],[-16.882,14.576,4.753]])pine(...q(a,o),h,a)
  for(let i=0;i<11;i++){
   const [x,z]=q(2.415+i*.82,8.08+.29*Math.sin(i))
   part(x,level(x,z)+.43,z,.74,.6,.71,i%4?0x3c582f:0x964863,0,ball)
  }
  // 높이가 달라지는 석축 위 화단 철책은 중앙 계단 쪽에서 끝난다.
  stacked.wall(k.rect(j,-2.39,7.681,8.089,7.934),k.y0+.158,k.y0+1.084)
  for(const [u,v] of [[-2.346,8.019],[.084,8.019],[2.294,8.019],[4.681,8.019],[7.643,8.019]]){
   const [x,z]=q(u,v)
   part(x,k.y0+.317,z,.052,.742,.052,0xafb7b6,0,pole)
  }
  for(const h of [.754,.911,1.046]){
   const a=q(-2.346,8.019),b=q(7.643,8.019)
   plainBeam([a[0],k.y0+h,a[1]],[b[0],k.y0+h,b[1]],.034,0xc6c6bc)
  }
  // 항공의 적갈색 선과 회색 연석 사이에 한 사람이 돌아갈 폭을 남겼다.
  // 두 곡선의 바깥·안쪽과 끝은 하나의 벽돌 메시로 묶고 줄눈도 길이를 따라 이어 준다.
  const vertices=[],uv=[]
  const face=(a,b,c,d)=>{
   for(const p of [a,b,c,a,c,d]){
    vertices.push(p[0],p[1],p[2])
    uv.push(p[3],p[4])
   }
  }
  for(const [from,to,n]of [[.801,1.85,18],[2.438,3.282,14]]){
   const line=(i,r,extra=0)=>{
    const a=lerp(from,to,i/n),[x,z]=arc(a,r)
    const Y=level(...arc(a))
    return {base:Y,pt:h=>[x,Y+h,z,(a-from)*10.331+extra,h]}
   }
   for(let i=0;i<n;i++){
    const A=line(i,10.492),B=line(i+1,10.492),C=line(i+1,10.17),E=line(i,10.17)
    const side=(a,b)=>face(a.pt(-.112),a.pt(.991),b.pt(.991),b.pt(-.112))
    side(A,B);side(C,E)
    if(!i)side(line(i,10.17,-.322),A)
    if(i===n-1)side(B,line(i+1,10.17,.322))
    const top=j=>line(j,10.331).pt(1.002).slice(0,3)
    plainBeam(top(i),top(i+1),.081,0xa85f45,.358)
    const outline=[A,B,C,E].map(row=>{const p=row.pt(0);return [p[0],p[2]]})
    stacked.wall(outline,Math.min(A.base,B.base)-.176,Math.max(A.base,B.base)+1.046)
   }
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geometry.computeVertexNormals()
  const curved=new T.Mesh(geometry,brick)
  curved.name='전산교육관 마당 벽돌담'
  curved.userData.idx=k.id;curved.userData.raised=true
  curved.castShadow=curved.receiveShadow=true
  model.add(curved);pickables.push(curved)
 })
 // 계단실과 엘리베이터 기계실은 한 몸, 왼편 배기탑은 사선으로 분리된다.
 const roofBlock=plan([[518,306],[570,306],[570,270],[651,270],[651,389],[518,389]])
 k.mass(roofBlock,H,19.95,'cnComputer/blank',{roof:0xc3c4bc,autoRoof:false})
 k.box(5,backX(602),-4.098,18.026,.664,.543,.664,0x3b4040,pole)
 k.box(5,backX(602),-4.098,18.541,.936,.083,.936,0x5a615b,pole)
 for(const s0 of [1.241,3.212]){
  glazing(k,5,s0-.542,s0+.542,[[17.784,18.102,0],[18.102,18.762,0]],{o:.146,frame:ink,pitch:1.084,wide:.066},roofBlock)
 }
 k.mass(plan([[651,317],[671,337],[693,317],[755,379],[692,443],[651,404]]),H,18.991,'cnComputer/blank',{roof:0xc9c8be,autoRoof:false})
 k.box(5,backX(608),-3.137,17.229,2.446,.878,1.512,0xbbbdba)
 k.box(5,backX(608),-3.161,18.109,2.572,.131,1.658,0xa8aaa7)
 for(let i=0;i<8;i++)k.box(5,backX(608),-2.332,17.272+i*.096,2.061,.061,.129,0x565e5a)
 // 항공에서 확인한 남향 경사판과 지붕 출입구 사이의 빈 점검로.
 // 정사영상의 가로 12칸과 세로 8칸. 앞 벽에서 안쪽으로 2.087m를 띄운다.
 // W56N에서 전면의 낮은 모서리만 보여 지지 높이와 경사는 추정했다.
 tiltedArray(k,5,-.558,-19.698+2.087,-9.499,12,8,1.578,H+.436,H+1.522,H)
 const mast=X(614)
 k.box(j,mast,-2.046,H,.104,3.91,.104,0x9ea3a5,pole)
 k.box(j,mast,-2.046,H+3.808,.056,2.224,.056,0x9ea3a5,pole)
 for(const x of [-3.7,3.7])tie(k,j,[mast,-2.046,H+4.381],[mast+x,-2.718,H+.078],.021,0x808480)
 for(const s of [-4.4,-2, .4,2.8,5.2]){
  k.box(8,s,-5.63,H+.1,2.15,.84,2.29,0xb3b8b5)
  for(const v of [-6.13,-5.13])k.box(8,s,v,H+.95,.83,.057,.83,0x5a6260,pole)
 }
 for(const s of [-6.6,-3.81,-1.02,1.77]){
  k.box(8,s,-9.11,H+.04,2.1,1.28,2.24,0xc0c3bc)
  k.box(8,s,-9.11,H+1.32,1.48,.067,1.48,0x626c6d,pole)
 }
}
// 물끊기와 난간을 위해 둥근 모서리에도 일정 폭의 띠를 두른다.
function musicCoping(k,p,roof,y,h,brick,c=0xe6e3dc,w=.59,rr=.82,metal=true){
 const stone=new T.MeshStandardMaterial({color:c,roughness:.857})
 const finish=new T.MeshStandardMaterial({color:roof,roughness:.982})
 function outline(out){
  const poly=real.grow(p,out)
  return poly.flatMap(([x,z],i)=>{
   const [u,v]=poly[(i+poly.length-1)%poly.length],[a,b]=poly[(i+1)%poly.length]
   const d1=Math.hypot(u-x,v-z),d2=Math.hypot(a-x,b-z),R=Math.min(d1*.44,d2*.44,rr+out)
   const turn=(u-x)*(b-z)-(v-z)*(a-x)
   if(turn<0)return [[x,z]]
   return Array.from({length:12},(_,j)=>{
    const t=Math.PI*j/22,l=(1-Math.sin(t))*R/d1,r=(1-Math.cos(t))*R/d2
    return [x+(u-x)*l+(a-x)*r,z+(v-z)*l+(b-z)*r]
   })
  })
 }
 const trace=outline(w-.112)
 const cap=(p,b,t,s)=>real.plate(p,k.y0+b,t,s)
 cap(outline(w-.12),y,.174,stone)
 cap(outline(w),y+.17,.139,stone)
 cap(trace,y+.307,h-.394,brick)
 cap(outline(w-.031),y+h-.099,.098,stone)
 cap(outline(.044),y+h-.002,.023,finish)
 if(metal)for(let j=0;j<trace.length;j++){
  const [x,z]=trace[j],[a,b]=trace[(j+1)%trace.length],top=k.y0+y+h
  const n=Math.ceil(Math.hypot(x-a,z-b)/.297)
  for(let i=0;i<n;i++)part(lerp(x,a,i/n),top-.016,lerp(z,b,i/n),.022,.708,.022,0x999f9d,0,plain)
  plainBeam([x,top+.682,z],[a,top+.682,b],.048,0x909795)
 }
}
designs[12]=k=>{
 k=painted(k)
 // 미술관 증축 설계에 첨부된 음악관 A31-104. Y0~Y8은 10.4+6×4m, X0~X4는 17.7m이다.
 // k.p는 기둥 중심축 9점을 유지한다. 홀과 아치 사선 안쪽은 실제 외벽선에서 비운다.
 const F=19.741-k.y0,H=F+12.514,high=F+16.05,top=high+2.916
 const red=mixedBrick('음악관', ['#60392f','#785045','#814b3d','#6a3f36','#5d3930','#634137','#68433a','#744439','#694237'],'#ad9787')
 const border=0xe8e7e2,soffit=0xf4f3ef,metal=0x838887,roof=0x87a890
 const a=k.edge(8).at,m=k.edge(6).at,r=k.edge(7).at
 const hall=-10.5,L=-15.7,R=-5.3
 const opt={roof,autoRoof:false,cope:null}
 const W=r(.12132,0),tip=a(L,-3)
 const notch=[m(1.214,.94),m(5.906,1.106),r(.101,1.069),r(.098,.311),m(1.219,.306)]
 k.open(notch,[tip,a(R,-3),a(R,1.2),a(L-4.2,1.2)])
 const shell=[...k.pick(0,1,2,3,4,5,6),m(1.2,0),W,tip,a(R,-3),a(R,0)]
 k.mass(shell,0,H-.822,'cnMusic/blank',opt)
 const east=k.rect(8,R,18.7,.012,-17.701),north=k.pick(2,3,4,5)
 const core=k.rect(8,L,R,-3,-17.7),crown=k.rect(8,L+.002,R-.002,-7.5,-17.7)
 const west=[k.p[5],k.p[6],k.p[7],tip,a(L,-9.49)]
 k.mass(north,H-.854,high-.873,'cnMusic/blank',opt)
 k.mass(core,H-.864,high-.975,'cnMusic/blank',opt)
 k.mass(crown,high,top-.47,'cnMusic/blank',opt)
 musicCoping(k,east,roof,H-1.269,1.269,red,border,.763,.87)
 musicCoping(k,west,roof,H-1.349,1.349,red,border,.837,.823)
 musicCoping(k,north,roof,high-1.139,1.139,red,border,.592,.622)
 musicCoping(k,core,roof,high-1.289,1.289,red,border,.649,.612)
 musicCoping(k,crown,roof,top-.687,.687,red,border,.632,.621,false)
 // 채광홀과 연습동 사이의 짧은 복도와 승강기. 서면 창 3쌍 다음은 독립된 적색 코어이다.
 const elevator=k.rect(4,3.968,7.476,3.607,-.214)
 const tower=mixedBrick('음악관 승강기',['#8f433b','#96463b','#984a40','#914137','#984436'],'#a45b4f')
 k.mass(elevator,0,high+.271,'cnMusic/blank',opt)
 for(let j=0;j<4;j++){
  const w=k.edge(j,elevator).L/2
  bays(k,j,-w-.048,w+.048,F-1.308,high+.288,[],tower,{poly:elevator,o:.046,depth:.18})
  k.box(j,0,.057,high+.22,w*2+.184,.125,.157,0x605753,plain,elevator)
 }
 stacked.wall(elevator,k.y0+F-1.31,k.y0+high+.34)
 real.plate(real.grow(elevator,.085),k.y0+high+.296,.073,new T.MeshStandardMaterial({color:0x93928c}))
 const rows=[F+1.061,F+4.98,F+8.858]
 function wall(j,lo,hi,low,head,items,div=2,o=.416,poly=k.p){
  bays(k,j,lo,hi,low,head,items,red,{div,poly,o,depth:.337})
  for(const [u,v,y,t] of items){
   const x=(u+v)/2
   k.box(j,x,o+.074,y-.086,v-u+.164,.102,.296,border,plain,poly)
   k.box(j,x,o+.036,t-.043,v-u+.097,.153,.232,0xd7d6cc,plain,poly)
  }
 }
 // 각 교실의 하단 밀어내기 창과 줄기둥 안쪽 배관은 교실마다 위치가 다르다.
 const pier=(j,x,bot,h,w=.581,d=.893)=>{
  k.box(j,x,.474,bot,w,h-bot,d,0x6b4135)
  for(const t of [-1,1])k.box(j,x+t*(w/2-.045),.49,bot,.088,h-bot,d+.077,0x765047)
 }
 const col=4,b=R
 const open=[]
 // 사진마다 열림 각도가 다른 하부 창짝. 고정된 흰 창턱과 다른 각도로 아래가 더 튀어나온다.
 function pushOut(j,x,y,w,h,o=.205,poly=k.p){
  const e=k.edge(j,poly)
  const pt=(s,v,t)=>{const [a,b]=e.at(s,v);return [a,k.y0+t,b]}
  for(const side of [-1,1]){
   const u=x+side*(w/2-.021)
   plainBeam(pt(u,o,y+h),pt(u,o+.302,y+.089),.048,0x323938)
  }
  k.box(j,x,o+.312,y+.063,w,.061,.067,0x272f34,plain,poly)
  plainBeam(pt(x,o,y+h-.032),pt(x,o+.307,y+.111),.042,0x384c54,w-.073)
 }
 rows.forEach((y,f)=>{
  for(let i=0;i<6;i++){
   const l=b+i*col+.39
   const u=l+(i===3?1.435:0),v=l+col-.78-(i===2&&f>0?1.424:0)
   const y0=y+(f===2?.247:0),y1=y+2.104
   open.push([u,v,y0,y1,[y0+(f===2?.766:.644)]])
   const x=(u+v)/2,half=x-u
   k.box(8,x,.243,y0,.071,y1-y0,.094,0x292e30)
   if(half<1)continue
   for(const dir of [-1,1]){
    const ctr=x+dir*half*.5
    k.box(8,ctr,.266,y0,.046,f===2?.753:.624,.075,0x272a2b)
    if(f===0&&i===5||f===1&&i===4||f===0&&i===0&&dir<0)pushOut(8,ctr+dir*half*.25,y0,half*.5-.052,.624)
   }
  }
 })
 wall(8,R-.012,18.774,F-2.043,H-1.109,open,1)
 for(let i=0;i<=6;i++)pier(8,b+i*col,F-1.5,H-1.119,i===6?.304:.55)
 for(const v of [b+col,b+5*col,b+6*col]){
  k.box(8,v+.116,.933,F-1.267,.104,12.704,.117,0x726255,pole)
  for(let i=0;i<6;i++)k.box(8,v+.116,.934,F-.733+i*2.103,.137,.066,.139,0x82756a,pole)
 }
 // 3층 음악실의 45도 면 앞에 기둥 한 개와 직각인 두 아치가 선다.
 const westWindows=(u,v,n)=>rows.flatMap((y,i)=>windowRow(u,v,n,y-.117,i===2?1.925:2.129,.815).map(([a,b,h,t])=>[a,b,h,t,[h+(i===0?1.663:.818)]]))
 wall(6,-5.239,1.286,F-1.725,H-1.126,westWindows(-4.95,-1.769,1))
 wall(7,.067,8.165,F-1.725,H-1.12,westWindows(.216,8.08,2))
 for(const x of [.176,4.149,8.051])pier(7,x,F-.944,H-1.102,.347,.64)
 wall(7,-2.882,2.881,F-1.725,H-1.098,[],1,.322,shell)
 wall(10,-1.54,1.54,F-1.725,H-1.056,[],1,.397,shell)
 const C=m(5.239,.063)
 const spring=F+9.654
 const base=level(...C)+.031-k.y0
 for(let i=0;i<3;i++){
  const y=lerp(base,spring,i/3)
  k.part(...C,y,.721,(spring-base)/3,.721,border,0,pole)
  k.part(...C,y-.019,.742,.042,.742,0xb8b9b4,0,pole)
 }
 k.part(...C,spring-.172,1.089,.258,1.089,soffit,0,pole)
 for(const [j,u,v]of [[6,1.177,5.211],[7,-3.883,.187]]){
  const w=(u+v)/2
  const frame=new T.Shape()
  frame.moveTo(u-.122,H-1.14)
  frame.lineTo(u-.122,spring-.085)
  frame.lineTo(u+.09,spring-.085)
  const e=k.edge(j)
  let last
  for(let i=0;i<=42;i++){
   const phi=Math.PI*i/42,x=w-(v-u-.18)*.5*Math.cos(phi),h=spring+1.411*Math.sin(phi)
   frame.lineTo(x,h)
   const [xx,zz]=e.at(x,.462),now=[xx,h+k.y0+.037,zz]
   if(last)plainBeam(last,now,.146,border,.17)
   last=now
  }
  frame.lineTo(v-.09,spring-.085)
  frame.lineTo(v+.142,spring-.085)
  frame.lineTo(v+.142,H-1.14)
  frame.closePath()
  const g=new T.ExtrudeGeometry(frame,{depth:.618,bevelEnabled:false})
  const mesh=new T.Mesh(g,red),[x,z]=e.at(0,e.sign>0?-.191:.427)
  mesh.position.set(x,k.y0,z);mesh.rotation.y=e.r
  mesh.receiveShadow=mesh.castShadow=true;real.add(mesh)
  for(const x of [u,v])k.box(j,x,.331,spring-.092,.704,.164,.865,soffit)
  k.box(j,w,.088,H-1.315,v-u,.098,.753,border)
 }
 stacked.wall(k.rect(6,4.883,5.617,.426,-.304),k.y0+base-.061,k.y0+spring)
 const paired=(a,b,n,levels,h,w=.74)=>levels.flatMap(y=>windowRow(a,b,n,y,h,w).map(([u,v,h,t])=>[u,v,h,t,[h+.658]]))
 wall(5,-7.54,7.525,F-1.73,H-1.089,paired(-.492,3.532,1,rows,2.071,.824))
 for(const x of [-.51,3.516,7.446])pier(5,x,F-.647,H-1.111,.376,.791)
 for(let n=0;n<3;n++)for(const t of [-1,1]){
  k.box(5,1.52+t*.831,.247,rows[n],.048,.683,.089,0x393936)
  for(const i of [1,2])k.box(7,(i-.5)*3.952+.198+t*.802,.24,rows[n]-.115,.041,n===0?1.612:.829,.085,0x363632)
 }
 const four=[F+1.653,F+5.792,F+9.577,F+13.186]
 for(const [j,n] of [[2,8],[4,6]]){
  const items=paired(-8,-8+n*2,n,four,1.55,.764)
  wall(j,-8.059,8.085,F-1.449,high-.951,items)
  for(let i=0;i<=n/2;i++)pier(j,-8+4*i,F-1.212,high-1.105,.302,.765)
  for(let i=0;i<n/2;i++){
   const s=-6+4*i
   for(const y of four)k.box(j,s,.478,y+1.539,.695,.127,.246,0xdad4c6)
   const u=s+1.789
   if(i===1||j===2&&i===0)downpipe(k,j,u,high-1.083,.873,0x674237)
  }
  for(let i=0;i<n;i++){
   const x=-7+2*i
   if(i>1)k.box(j,x,.211,four[0]+.058,1.412,.562,.024,i===3||i===5?0x9da8ab:0xbcc2c0)
   if(i<2)k.box(j,x,.211,four[1]+.061,1.412,.567,.024,0xb7bdbb)
   if((j===4&&[0,2,3,4].includes(i))||(j===2&&i<5&&i!==3)){
    for(const d of [-1,1])pushOut(j,x+d*.36,four[2],.691,.646)
   }
  }
 }
 // 북쪽 끝 연습실 복도 끝. 두꺼운 창턱 사이 한 열만 뚫려 있다.
 const endRows=four.map((y,i)=>[-.982,.989,y-(i===0?.18:.023),y+(i===0?2.462:1.522),[y+(i===0?.74:.656)]])
 wall(3,-3.844,3.788,F-.86,high-.964,endRows)
 for(const t of [-1,1])pushOut(3,t*.474,four[1],.902,.658)
 // 11 N7·H088N. 푸른 보안판 아래를 돌아 나가는 붉은 관과 반대쪽 모서리의 선홈통.
 k.box(3,-3.324,.614,F+1.574,.426,.344,.057,0xd5d8d9)
 k.box(3,-3.324,.648,F+1.589,.405,.316,.024,0x39648b)
 k.box(3,-3.324,.666,F+1.631,.297,.123,.015,0x9ab2cf)
 const cornerPipe=k.edge(3)
 const ptRed=(u,v,h)=>{const [x,z]=cornerPipe.at(u,v);return [x,k.y0+F+h,z]}
 for(const [a,b] of [[[-4.536,-.654],[-4.536,.624]],[[-4.536,.624],[-4.421,.725]],[[-4.421,.725],[-2.381,.725]]])
  plainBeam(ptRed(...a,1.378),ptRed(...b,1.378),.056,0x783836)
 for(const s of [-3.708,-2.604])k.box(3,s,.691,F+1.329,.044,.096,.096,0x633333)
 downpipe(k,3,3.462,high-1.142,.713,0x793c38)
 for(const i of [0,1,2,3]){
  const w=k.edge(i,crown).L/2
  wall(i,-w-.013,w+.01,high+.016,top-.677,paired(-w+.738,w-.739,i%2?3:2,[high+.957],1.231,.4),2,.393,crown)
 }
 // W69·73·74, 창 두 개 사이를 짧은 적벽돌로 메운 구간도 흰 인방과 창대는 하나로 이어진다.
 const rearRows=[F+.996,F+4.881,F+8.808]
 const band=[]
 for(const [i,y]of rearRows.entries()){
  for(let j=0;j<6;j++){
   const x=-15.2+4*j
   const u=x-1.766+(j===3?1.643:0),v=x+1.766-(j===2?1.624:0),t=y+2.109
   band.push([u,v,y,t,[y+(i===0?1.662:.675)]])
   if(j===2||j===3){
    for(const h of [y-.086,t-.043])k.box(1,x,.478,h,3.693,.13,.258,border)
    if(i===1&&j===2)pushOut(1,(u+v)*.5+.44,y,.828,.669)
   }else for(const d of [-1,1])k.box(1,x+d*.865,.224,y,.068,i===0?1.637:.691,.085,0x454748)
   if(i===0){
    k.box(1,x-1.137,.453,y-.554,.119,.118,.065,0xbab7a5)
    k.box(1,x-1.137,.493,y-.532,.068,.068,.048,0x343632)
   }
  }
 }
 wall(1,-17.285,6.813,F-1.49,H-1.083,band)
 for(const i of [-17.2,-9.2,-1.2,6.8])pier(1,i,F-.78,H-1.126,.224,.562)
 // 3층 설비공간, 바깥 배관과 환기창이 있는 수직 돌출부
 const shaft=[F+1.773,F+4.431,F+7.094,F+9.739,F+12.388]
 const narrow=shaft.flatMap(y=>[[7.043,8.216,y,y+.887],[10.496,11.919,y,y+.879],[13.494,15.643,y,y+1.315]])
 wall(1,6.811,17.252,F-1.079,high-1.15,narrow,2,.574)
 const duct=k.rect(1,8.372,10.246,1.619,-.191)
 k.mass(duct,0,high-.697,'cnMusic/blank',opt)
 for(let j=0;j<3;j++){
  const d=k.edge(j,duct).L/2
  wall(j,-d-.05,d+.03,F-1.469,high-.622,[],1,.076,duct)
 }
 stacked.wall(duct,k.y0+F-1.45,k.y0+high-.621)
 for(const x of [6.832,17.08])pier(1,x,F-.976,high-.86,.395,1.541)
 for(const x of [-16.931,-9.231,-1.152,16.364])downpipe(k,1,x,H-1.303,.881,0x655353)
 const rear=k.edge(1).at
 for(const [x,w,d]of [[5.227,3.22,1.613],[7.548,1.27,1.323],[11.239,1.871,1.557],[15.044,2.951,1.28]]){
  const y=level(...rear(x,1.784))-k.y0,h=x<6?1.98:1.361,o=.44+d
  k.box(1,x,o-d/2,y-.262,w,h+.215,d,0xa4a5a0)
  k.box(1,x,o,y+.021,w-.218,h-.231,.071,0x25282a)
  k.fins(1,x-w/2+.14,x+w/2-.14,Math.ceil(w/.155),y+.037,h-.24,.045,.06,o+.059,0x686761)
  for(let i=1;i<3;i++)k.box(1,x,o+.081,y+(h-.22)*i/3,w-.219,.047,.05,0x82867c)
  const pt=(o,h)=>{const [u,v]=rear(x,o);return [u,k.y0+y+h,v]}
  plainBeam(pt(o+.013,h-.044),pt(.638,x<6?h+.713:h+.104),.178,0xb3b1ac,w+.112)
  stacked.wall(k.rect(1,x-.5*w,x+.5*w,o+.143,.26),k.y0+y-.346,k.y0+y+h+.181)
  if(x<6){
   const s=x-w/2-.046
   k.box(1,s,o-d/2,y+.057,.108,1.723,1.025,0x7e8586)
   for(const u of [-1,1])k.box(1,s-.063,o-d/2,y+.822+u*.579,.031,.19,.573,0x505d61)
  }
 }
 for(const [j,u,v,o,y] of [[2,-8.064,-.169,1.023,3.86],[1,10.314,17.132,1.014,3.473],[4,-7.912,4.126,.982,3.782],[5,-.422,7.462,.949,1.312],[1,11.93,16.891,.991,1.281]]){
  k.box(j,(u+v)/2,o,F+y,v-u,.086,.093,0x823e37)
  k.box(j,u,o,F-.744,.086,y+.776,.103,0x813a34)
  for(let x=u;x<v;x+=1.707)k.box(j,x,o-.17,F+y-.02,.064,.136,.423,0x897767)
 }
 // 동쪽 계단은 1층 → 중간참 → 2층 → 중간참 → 3층이다. 그 위로는 계단 대신 평판 덮개만 보인다.
 // 바깥 돌출 3m, 8.8m 길이와 복도축은 A31-104, 단수와 반층 높이는 W46K·W78N·답사 01.5/27 기준 추정.
 const e=k.edge(0),stair=clearStair(k,0)
 const tint=0xefeeea,steel=0x777b78
 const eastBase=18.868-k.y0,levels=[eastBase,F+3.846,F+7.734]
 wall(0,-8.864,8.946,F-2.26,H-1.059,[])
 const floorPlate=(u,v,o,p,y,t)=>{
  k.box(0,(u+v)/2,(o+p)/2,y-t,v-u,t,p-o,tint)
  stacked.deck(k.rect(0,u-.004,v+.004,p+.003,o-.003),k.y0+y,t)
 }
 const stop=(u,v,o,p,h,t)=>stacked.wall(k.rect(0,u,v,p,o),k.y0+h,k.y0+t)
 const railEdge=(u,v,o,q,y,high=.647)=>{
  const n=Math.ceil(Math.hypot(u-v,o-q)/.176)
  for(let i=0;i<=n;i++)k.box(0,lerp(u,v,i/n),lerp(o,q,i/n),y,.034,high,.034,steel)
  plainBeam(stair.pt(u,o,y+high-.018),stair.pt(v,q,y+high-.018),.047,steel)
 }
 const parapet=(u,v,o,p,y)=>{
  k.box(0,(u+v)/2,(o+p)/2,y-.308,v-u,.871,p-o,tint)
  const s=(u+v)/2,x=(o+p)/2
  if(v-u>p-o)railEdge(u,v,x,x,y+.55)
  else railEdge(s,s,o,p,y+.55)
  stop(u,v,o,p,y-.299,y+1.219)
 }
 const A=1.235,B=4.831,lower=-2.011,upper=6.814
 const near=.364,far=3.341,inner=1.037,outer=2.563
 // 1층의 출입문은 사면을 향한다. 바닥 단을 차도와 맞추고 지붕 바로 아래에만 문 앞 난간을 닫는다.
 cutSteps(k,[[k.rect(0,lower,A+.005,far,near),eastBase]],0xacaa9f,0x969587)
 for(let i=0;i<levels.length;i++){
  const h=levels[i]
  k.door(0,-.31,.452,{y:h,w:2.011,h:2.546,main:false,trim:0x63676a,path:0,canopy:0})
  if(i>0){
   floorPlate(lower,A,near,far,h,.316)
   parapet(lower,A,far-.147,far+.043,h)
   parapet(lower-.029,lower+.142,near,far,h)
   k.box(0,-.427,2.094,h-.362,.253,.051,.251,0xe9e4c9,pole)
  }
  if(i===2){
   railEdge(A-.029,A-.029,near,1.786,h,1.09)
   stop(A-.097,A+.008,near,1.786,h-.137,h+1.173)
   break
  }
  const d=(levels[i+1]-h)/2,middle=h+d,n=i===0?14:12
  floorPlate(B,upper,near,far,middle,.305)
  parapet(B,upper,far-.147,far+.043,middle)
  parapet(upper-.131,upper+.028,near,far,middle)
  const flight=(a,b,x,y,w)=>{
   stair.flight(a,b,x,y,d,n,w,tint,steel,true,.298)
   const incr=(b-a)/n
   for(let j=0;j<n;j++){
    const start=a+j*incr,end=start+incr
    stacked.deck(k.rect(0,Math.min(start,end)-.002,Math.max(start,end)+.002,x+w/2,x-w/2),k.y0+y+d*(j+1)/n+.004,.474)
   }
   // 경사 부재와 같은 평면에 난간을 고정한다. 계단참의 회전부는 비워 둔다.
   const [rx,rz]=e.at(a),slope=d/(b-a)
   const g={x:rx,z:rz,sx:slope*Math.cos(e.r),sz:-slope*Math.sin(e.r)}
   for(const v of [x-(w-.099)/2,x+(w-.099)/2]){
    stacked.wall(k.rect(0,A-.018,B+.018,v+.064,v-.064),k.y0+y-.194,k.y0+y+1.15,g)
   }
  }
  flight(A,B,inner,h,1.352)
  flight(B,A,outer,middle,1.359)
  plainBeam(stair.pt(B+.151,far-.03,middle+.119),stair.pt(A-.167,far-.03,h+2*d+.126),.751,tint,.196)
  for(let j=0;j<=23;j++)k.box(0,lerp(B,A,j/23),far-.033,middle+.504+d*j/23,.03,.647,.033,steel)
  plainBeam(stair.pt(B,far-.033,middle+1.134),stair.pt(A,far-.033,h+2*d+1.134),.05,steel)
 }
 // 중간 지지벽은 안쪽 계단과 바깥 계단 사이에 있어야 한다.
 for(const [a,b]of [[A-.143,A+1.425],[B-1.423,B+.112]]){
  k.box(0,(a+b)/2,1.803,eastBase-.314,b-a,H-eastBase+.204,.178,tint)
  stop(a,b,1.698,1.897,eastBase-.337,H)
 }
 k.box(0,2.404,1.851,H-.969,9.168,.85,3.371,tint)
 stacked.wall(k.rect(0,-2.183,6.991,3.543,.142),k.y0+H-.969,k.y0+H+.662)
 railEdge(-2.135,6.939,3.46,3.46,H-.116)
 for(const x of [-2.135,6.939])railEdge(x,x,.25,3.46,H-.119)
 for(const x of [-.788,2.571,5.791])k.box(0,x,2.183,H-1.02,.267,.053,.27,0xe7debe,pole)
 // 중앙 홀은 양옆 강의실에서 3m 물러선다. 차양은 아래가 열린 판이고, 유리를 통과하는 벽을 두지 않는다.
 const white=0xdfddd5
 for(const x of [L+.052,R-.043])k.box(8,x,-2.687,F-.911,.307,high-F-.251,.696,0x693e34)
 const trans=[F+.114,F+2.928,F+3.892,F+5.406,F+6.903,F+8.391,F+9.884,F+11.389,F+12.887,F+14.312,high-1.277]
 glazing(k,8,L+.057,R-.065,trans.slice(1).map((v,i)=>[trans[i],v,2,1.065]),{pitch:1.038,o:-2.641,wide:.068,frame:0x313f49,floors:[F,F+3.846,F+7.734,F+11.61]})
 k.door(8,hall,-2.511,{y:F,w:5.401,h:2.928,path:0,canopy:0,approach:35.036,trim:0x88847d})
 k.box(8,hall,-.344,F+3.184,12.79,.751,4.627,0x8c8379)
 k.box(8,hall,-.336,F+3.09,12.67,.097,4.464,0x615950)
 k.box(8,hall,1.982,F+3.884,12.841,.109,.122,0xb0a697)
 for(let j=0;j<=8;j++)k.box(8,hall+1.576*(j-4),1.984,F+3.295,.021,.569,.048,0x585447)
 k.box(8,hall,1.986,F+3.373,12.83,.025,.058,0x544d46)
 k.box(8,L+.079,.956,F-.779,.713,3.896,.713,white,pole)
 k.box(8,R+.06,-.309,F-1.047,.82,4.253,4.638,0x694031)
 stacked.wall(k.rect(8,L-.28,L+.426,1.307,.608),k.y0+F-.755,k.y0+F+3.179)
 stacked.wall(k.rect(8,R-.351,R+.477,1.996,-2.657),k.y0+F-1.066,k.y0+F+3.183)
 for(let i=-2;i<=2;i++)k.box(8,hall+i*2.218,.613,F+3.048,.242,.045,.242,0xe7debe,pole)
 const planter=k.rect(8,L-.188,L+1.087,2.552,.654)
 for(const v of [.733,2.514])k.box(8,L+.446,v,F-.519,1.318,.996,.141,0xdbd6c9)
 for(const x of [L-.173,L+1.058])k.box(8,x,1.602,F-.513,.124,.986,1.872,0xe2ddd6)
 stacked.wall(planter,k.y0+F-.771,k.y0+F+.535)
 for(let i=0;i<6;i++)k.box(8,L+.493+.281*Math.cos(i*7.81),.947+.25*i,F+.189,.322,.373+.144*Math.sin(i),.31,0x406327,ball)
 // 3번 차도를 사이에 두고 유리문 앞 낮은 돌단과 47번으로 내려가는 긴 계단을 구분한다.
 const landing=k.rect(8,L-.11,R+.172,2.707,-2.693),deck=[[landing,F]]
 for(let i=0;i<3;i++)deck.push([k.rect(8,L-.105-i*.082,R+.173+i*.066,3.124+.377*i,2.695+.377*i),F-.132*(i+1)])
 cutSteps(k,deck,0xc2bdb4,0x968d82)
 for(let i=0;i<=2;i++){
  const y=F-.132*(i+1)
  k.box(8,hall,3.065+.377*i,y-.02,10.629+.141*i,.022,.073,0xa69e93)
 }
 const on=19.19-k.y0,off=14.281-k.y0,first=13.998,last=30.256,tread=(last-first-1.398)/31
 const stairSteps=[]
 let x=first
 for(let i=0;i<=31;i++){
  const v=x+(i===15?tread+1.398:i===31?.31:tread),h=lerp(on,off,i/31)
  stairSteps.push([k.rect(8,hall-3.515,hall+3.515,v+.001,x-.012),h])
  k.box(8,hall,v-.041,h-.012,7.005,.013,.087,i%2?0x8e8880:0x958e84)
  for(const dir of [-1,1]){
   const u=hall+dir*3.572
   k.box(8,u,(x+v)*.5,h-1.095,.291,1.257,v-x+.003,0x9f9b91)
   k.box(8,u,(x+v)*.5,h+.162,.302,.077,v-x+.013,0xbebbb1)
  }
  x=v
 }
 cutSteps(k,stairSteps,0xb7aea2,0x888073)
 for(const i of [0,1]){
  const o=-2.134-i*8.326
  // W62N의 남쪽 낮은 모서리, 항공에서 포장 사이로 구분되는 세로 3행짜리 두 묶음.
  tiltedArray(k,1,-5.492,o-6.194,o,21,3,1.034,H+.412,H+1.287,H+.021)
 }
 // 폭이 다른 전면 턱과 1층 하단 창의 기단
 for(let i=0;i<26;i++){
  const x=-4.766+.888*i,y=level(...a(x,1.641))-k.y0
  k.box(8,x,1.723,y-.131,.888,.682,.197,0xe8e4e2)
  k.box(8,x,1.11,y-.088,.888,.561,1.021,0x695441)
  const v=.325+.13*Math.cos(1.33*i)
  if(i%4!==1)k.box(8,x,1.161,y+.351,.476,.237+v*.473,.373,i%3===1?0x3e5a24:0x525f31,ball)
  if(i===24||i===25)k.box(8,x,1.178,y+.761,.434,.514+v*.446,.351,0x4b6732,ball)
 }
 for(const [s,dir]of [[-5.21,-1],[17.878,1]]){
  const y=level(...a(s,1.427))-k.y0
  const curve=t=>[s+dir*.761*Math.sin(t),.962+.761*Math.cos(t)]
  for(let i=0;i<14;i++){
   const [u,v]=curve(Math.PI*(i+.5)/28)
   k.part(...a(u,v),y-.212,.094,.764,.201,0xe8e4e2,k.edge(8).r+dir*Math.PI*(i+.5)/28,plain)
  }
  k.box(8,s+dir*.76,.649,y-.219,.188,.769,.66,0xe8e4e2)
  k.box(8,s+dir*.237,.931,y-.148,.683,.621,.801,0x695441)
 }
 stacked.wall(k.rect(8,-6.052,18.753,1.84,.326),k.y0+F-1.796,k.y0+F+.654)
 land.extra.push(()=>{
  const p=k.rect(8,-17.119,-4.058,31.1,-2.641)
  clearBeds((x,z)=>inside(p,x,z));land.paved.push((x,z)=>inside(p,x,z))
  for(const [l,h]of [[12.207,14.034],[30.826,32.325]])paving(k.rect(8,hall-3.776,hall+3.776,h,l),0xb8b2a6,.124)
  const salt=gateFrame(...a(hall+4.592,29.58),-.472)
  salt.put(0,0,.034,1.06,.642,.662,0xc08d1b,plain)
  standFoot(salt,0,0,1.084,.684,.785)
  salt.put(0,0,.676,1.132,.094,.71,0xe7b332,plain)
  for(const side of [-1,1]){
   const u=hall+side*3.839
   seams([[a(u,31.197),a(u,32.367)]],.257,.145,0xf6f2e4)
  }
  for(let i=0;i<=8;i++){
   const t=.325+1.267*i
   const [x,z]=a(-16.174+t,6.107)
   part(x,level(x,z)+.109,z,.834,.016,.118,0xe9e6dd,-.472,plain)
  }
  for(const side of [-1,1])for(const v of (side<0?[17.47,22.1,28.28]:[15.861,24.849]))pine(...a(hall+side*(5.74+.373*Math.sin(v)),v+.514),(v===28.28?9.693:6.924)+Math.cos(v),v*side)
  paving(k.rect(8,-16.341,-5.325,5.961,3.686),0x928e8b,.092)
  paving(k.rect(4,-8.315,3.997,1.873,.224),0xbca99d,.135)
  paving(k.rect(5,-4.716,7.764,1.517,.15),0xb9a29a,.145)
  asphaltPatch(k.rect(1,-17.8,17.8,3.318,.272))
  asphaltPatch(k.rect(0,-9.644,9.765,8.657,.334))
 })
}
// 바깥 처마에서 안쪽 평지붕으로 오르는 네 변의 경사 띠
// 실과관 남쪽·북쪽의 낮은 녹색 처마. 세 줄의 가로 단차와 각 줄 안의 물결을 실제 단면으로 그린다.
function labRoof(k,poly,foot,top,over,depth){
 const mesh=[],edge=real.grow(poly,over),crest=real.grow(poly,-depth)
 const along=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)]
 const at=(a,y)=>[a[0],k.y0+y,a[1]]
 const slate=(a,b,c,d)=>mesh.push(...a,...b,...c,...c,...d,...a)
 for(let j=0;j<4;j++){
  const n=(j+1)%4
  const L=Math.hypot(edge[j][0]-edge[n][0],edge[j][1]-edge[n][1])
  const pt=(t,p,y=0)=>at(along(along(edge[j],crest[j],t),along(edge[n],crest[n],t),p),lerp(foot,top,t)+y)
  const count=Math.ceil(L/.214)*5
  for(let row=0;row<3;row++){
   const begin=row/3,end=(row+1)/3
   let first,last
   for(let i=0;i<=count;i++){
    const h=(1-Math.cos(i*Math.PI*.4))*.015
    const a=pt(begin,i/count,h+.041),b=pt(end,i/count,h-.018)
    if(i){
     slate(first,last,b,a)
     slate(pt(begin,(i-1)/count,-.057),first,a,pt(begin,i/count,-.057))
    }
    first=a;last=b
   }
  }
  plainBeam(pt(0,0,.096),pt(1,0,.096),.168,0x3f573e,.165)
  plainBeam(pt(1,0,.059),pt(1,1,.059),.144,0x354c39,.148)
  plainBeam(pt(0,0,-.081),pt(0,1,-.081),.18,0x30543f,.153)
  plainBeam(pt(0,0,-.218),pt(0,1,-.218),.105,0xc4c6af,.145)
  const width=k.edge(j,poly).L+over*2-.071
  // 용마루 아래는 평지붕이고, 돌출 처마의 밑면은 흰 기둥 위 갈색 목재다.
  k.box(j,0,-depth,foot-.246,width-2*(over+depth),top-foot+.277,.105,0x44634e,plain,poly)
  const N=Math.round(width/.164)
  for(let i=0;i<N;i++){
   const u=width*((i+.5)/N-.5)
   k.box(j,u,over*.5,foot-.252,width/N-.011,.109,over+.227,[0x926441,0x8d5d39,0x9a673e,0x8d5836,0x885838][i%5],plain,poly)
  }
 }
 const sheet=new T.BufferGeometry()
 sheet.setAttribute('position',new T.Float32BufferAttribute(mesh,3))
 sheet.computeVertexNormals()
 const m=new T.Mesh(sheet,new T.MeshStandardMaterial({color:0x426045,side:T.DoubleSide,roughness:.776}))
 m.castShadow=m.receiveShadow=true;real.add(m)
}
designs[13]=k=>{
 k=painted(k)
 const a=k.edge(3).at,W=E(k,3)
 const main=12.862-k.y0,white=0xf0f0eb,iron=0xb1b2ac,glass=0x455b61
 const H=8.262
 const brick=mixedBrick('실과관',['#644740','#624039','#6e473e','#643f32','#70433a','#69433d','#533d37','#7b493d','#69433b','#674239','#764738','#5b4542'],'#c3ac96')
 const blank={roof:0xebebe8,autoRoof:false,cope:null}
 k.mass(k.p,0,H-.142,'cnLab/blank',blank)
 labRoof(k,k.p,H,9.418,1.814,1.224)
 k.mass(k.rect(3,-W+1.245,W-1.245,-1.251,-16.692),H-.178,8.711,'cream/blank',blank)
 // 긴 단면 위에는 대장 옥탑 물탱크실(88㎡)에 대응하는 부분과 그 옆의 높게 올라온 흰색 벽이 있다.
 const loft=k.rect(3,-4.628,6.692,-10.111,-17.884)
 k.mass(loft,8.411,11.764,'cnLab/blank',blank)
 labRoof(k,loft,11.924,12.9,1.218,.817)
 for(let j=0;j<4;j++){
  const u=E(k,j,loft)
  const cols=j%2?1:j===2?2:3
  const face=j===2?windowRow(-2.492,5.597,cols,9.762,1.471,.788):windowRow(-u+.78,u-.78,cols,9.812,1.372,.597)
  bays(k,j,-u,u,8.684,11.761,face,brick,{o:.379,div:3,poly:loft})
 }
 for(const u of [-2.732,1.29,5.223])k.box(1,u,.881,8.716,.676,2.992,.676,white,pole)
 for(let i=0;i<3;i++)for(const v of [-12.564,-15.432]){
  const u=7.984+i*1.827
  k.box(3,u,v,8.692,1.457,1.283,1.248,0xcbccc7)
  k.box(3,u,v,9.962,.952,.076,.951,0x495051,pole)
  for(let q=0;q<7;q++)k.box(3,u,v-.627,8.911+.116*q,1.244,.044,.048,0x6e7771)
 }
 // 동측 수직탑은 오래된 흰 문 사진 이후 검은 금속판으로 바뀌었다. 방향별 수직 골과 가운데 수평 접합.
 const thick=3.923,tw=1.659,tower=11.374
 const shaft=k.rect(2,-tw,tw,thick,-1.318)
 k.mass(shaft,0,tower,'smoke/blank',{...blank,roof:0x424649})
 solid.push(['실과관 동단 증축부',0,shaft,[]])
 for(const j of [0,1,3]){
  const half=E(k,j,shaft),color=j?0x383739:0x303034
  k.box(j,0,.067,-.273,half*2+.048,tower+.264,.162,color,plain,shaft)
  k.fins(j,-half+.011,half-.011,Math.ceil(2*half/.309),-.28,tower+.28,.047,.079,.182,j?0x4e4d50:0x424348,shaft)
  for(const h of [.238,5.834,tower-.034])k.box(j,0,.159,h,half*2+.181,.071,.129,0x535254,plain,shaft)
 }
 bays(k,2,-9.031,9.026,-.692,H-.161,[],brick,{o:.335,depth:.285})
 for(const u of [-1.956,1.956])k.box(2,u,.567,-.136,.721,H-.078,.729,white,pole)
 // 전후의 14칸. 흰 원형 기둥은 유리면보다 앞으로 내밀고 중간 띠를 두르지 않는다.
 const pitch=(2*W-.637)/14
 for(const f of [1,3]){
  const back=f===1,open=[]
  for(let i=0;i<=14;i++){
   const u=(i-7)*pitch
   if(back&&i===5)continue
   const wrap=!back&&i===7
   k.box(f,u,.612,-.148,.832,H-.088,.832,white,pole)
   solid.push(['실과관 원주',0,k.rect(f,u-.321,u+.321,.977,.237),[]])
   if(wrap){
    const [x,z]=a(0,.612)
    const m=new T.Mesh(new T.CylinderGeometry(.429,.429,2.853,32),new T.MeshStandardMaterial({color:0xbbbcb4,metalness:.44,roughness:.365}))
    m.position.set(x,k.y0+main+1.4265,z);real.add(m)
    for(const h of [.056,2.751])k.box(3,0,.612,main+h,.875,.042,.874,0x747574,pole)
   }
   if(i===0||i===14||!back&&Math.abs(i-7)<=1)continue
   k.box(f,u,.592,.008,.847,.21,.847,0xd9d9d1,pole)
  }
  for(let i=0;i<14;i++){
   const u=(i-6.5)*pitch,lo=back&&i===5?-6.352:u-pitch*.5+.323,hi=back&&i===4?-8.937:u+pitch*.5-.323
   const span=hi-lo,y=back?5.516:5.483
   open.push([lo,hi,y,y+1.845,[y+1.304]])
   for(const v of [lo+span*.25,hi-span*.25])k.box(f,v,.218,y,.069,1.317,.088,0x646769)
   k.box(f,u,.34,y-.063,span+.102,.097,.296,0x88837a)
   if(!back&&[6,7].includes(i)||back&&i===7)continue
   const sill=back&&i===6?.424:1.127
   const mid=back&&i===6?1.907:2.358
   open.push([lo,hi,sill,3.028,[mid]])
   k.box(f,u,.417,sill-.121,span+.095,.117,.248,0xa29283)
   for(let q=0;q<23;q++)k.box(f,lerp(lo,hi,(q+.5)/23),.473,sill-.139,.086,.126,.093,q%2?0x604334:0x755241)
   k.box(f,u,.384,2.361,span,.674,.081,0x4b706d,glassBox)
   for(const h of [sill,mid,2.975])k.box(f,u,.414,h,span,.077,.077,glass)
   k.box(f,u,.414,mid,.078,3.024-mid,.073,glass)
   for(let v=0;v<4;v++){
    const x=lo+(v+.5)*span/4,plate=(v+(i===0||i===12?1:0))%2===0
    if(plate&&(f===3||i%4!==2)){
     k.box(f,x,.373,sill+.034,span*.25-.042,mid-sill-.024,.064,i%3===0?0xada99f:0xb1afa6)
     k.box(f,x,.412,sill+.092,span*.25-.11,mid-sill-.147,.031,i%3===0?0xa6a59e:0x9d9c92)
    }
    for(const dir of [-1,1])k.box(f,x+dir*(span*.125-.028),.427,sill,.056,mid-sill,.058,0x737772)
   }
   if(!back&&[4,5,9].includes(i)){
    k.fins(f,lo,hi,24,sill,3.067-sill,.021,.028,.492,0x848982)
    for(const h of [sill+.086,1.978,2.889])k.box(f,u,.493,h,span,.037,.031,0x949389)
   }
  }
  bays(k,f,-W,W,-.299,H-.208,open,brick,{o:.383,depth:.319})
 }
 // 서쪽 원기둥 사이의 통로와 가로 줄무늬 셔터 두 개, 분리된 세 번째 셔터
 bays(k,0,-8.989,8.991,-.454,H-.147,[[-1.336,1.336,5.44,7.377,[6.839]]],brick,{div:4,o:.384})
 for(const u of [-1.527,1.527])k.box(0,u,.492,-.09,.665,H-.183,.69,white,pole)
 k.box(0,0,1.038,3.245,3.926,.748,2.068,white)
 k.door(0,0,.469,{w:2.17,y:main-.051,h:2.628,main:false,canopy:0,path:0,trim:iron})
 const steps=[]
 for(let i=0;i<3;i++)steps.push([k.rect(0,-1.23,1.23,1.611+.349*i,i?1.249+.349*i:.366),main-.051-.144*i])
 cutSteps(k,steps,0xaba595,0x969285)
 for(const [lo,hi]of [[1.689,8.759],[-5.514,-1.67]]){
  const room=k.rect(0,lo,hi,2.241,.186)
  k.mass(room,0,2.656,'cream/blank',{...blank,roof:0xd8d7ce})
  solid.push(['실과관 서쪽 부속실',0,room,[]])
  k.box(0,(lo+hi)*.5,1.277,2.611,hi-lo+.233,.154,2.381,0xc8c7b9)
 }
 for(const u of [6.89,3.597,-3.659]){
  k.box(0,u,2.277,.081,3.136,2.416,.161,0x90918a)
  for(let i=0;i<23;i++){
   k.box(0,u,2.39,.096+.103*i,3.044,.097,.076,i%7===4?0xedbc75:i%7===1?0xa7b5c8:0xeeeeeb)
  }
  for(const x of [-1.553,1.553])k.box(0,u+x,2.353,.064,.073,2.495,.158,0xc2c0ae)
 }
 // 셔터 실의 원형 환기구와 짧은 돌출관
 const tube=new T.CylinderGeometry(.5,.5,1,26).rotateZ(Math.PI*.5)
 for(const [u,w,d,c]of [[9.049,.693,.58,0xb4b9b8],[9.243,.365,.613,0x747b79],[9.385,.126,.508,0x323a3b]])k.box(0,u,1.421,2.26-d*.5,w,d,d,c,tube)

 // 북측 후문과 기단 환기부. I045N·I099N에는 지하로 자동차가 들어갈 개구는 보이지 않는다.
 // 2024년 거리뷰에서 배관벽 양쪽 창 위에는 둥근 환기구가 있다.
 // 2026 기계공사 공내역 5~6·265~271의 벽부 250mm 네 곳과 스테인리스 100mm 네 곳. 개별 배분은 추정.
 const fx=-7.63,back=k.edge(1)
 const point=(s,o,y)=>{const [x,z]=back.at(s,o);return [x,k.y0+y,z]}
 const pipe=(x,o,y,u,v,h,d,c)=>cnueTube(point(x,o,y),point(u,v,h),d,c)
 k.box(1,fx,.823,-.601,2.426,13.501,.934,0xe1e0da)
 k.box(1,fx,1.176,8.027,2.425,4.878,1.951,0xeff0ec)
 k.box(1,fx,1.199,12.849,2.541,.086,2.052,0xa8aaa5)
 for(const h of [1.378,2.756,4.127,7.331,9.273,10.57])k.box(1,fx,h>8?2.157:1.303,h,2.426,.014,.021,0xa5a6a2)
 stacked.wall(k.rect(1,fx-1.216,fx+1.217,1.32,.201),k.y0-.627,k.y0+8.1)
 for(const v of [-.941,.438]){
  const u=fx+v
  k.box(1,u,1.388,-.129,.079,v>0?2.475:8.148,.083,0x888987,pole)
  for(let i=0;i<(v>0?5:16);i++)k.box(1,u,1.389,.261+i*.486,.116,.063,.117,0x87817c,pole)
 }
 k.box(1,fx+.427,1.422,-.162,.228,.831,.221,0xc4c5bf)
 for(const z of [1.933,2.334])pipe(fx-.884,1.384,z,fx+.461,1.384,z,.047,0x7c7d78)
 pipe(fx+.463,1.384,2.329,fx+.463,1.375,2.606,.054,0x696c68)
 pipe(fx+.192,1.373,2.594,fx+.484,1.371,2.594,.072,0x4a4c47)
 k.box(1,fx-.646,1.555,1.015,.532,.672,.436,0x9a968d)
 k.box(1,fx-.646,1.793,1.096,.441,.515,.045,0x908d85)
 k.box(1,fx-.496,1.818,1.337,.048,.07,.023,0x494d49)
 stacked.wall(k.rect(1,fx-.922,fx-.375,1.846,1.25),k.y0+1.015,k.y0+1.737)
 for(const [x,u]of [[-10.907,-10.552],[-4.418,-4.803]]){
  for(const y of [2.846,7.145]){
   k.box(1,x,.491,y-.187,.342,.373,.106,0x4a5352)
   pipe(x,.53,y,x,.56,y,.285,0x84898a)
   pipe(x,.556,y,x,.584,y,.25,0x343e40)
   for(let i=0;i<4;i++){
    const a=i*Math.PI*.5
    pipe(x,.584,y,x+.093*Math.cos(a),.59,y+.09*Math.sin(a),.048,0xaeb4ae)
   }
   pipe(x,.581,y,x,.606,y,.079,0xacaba8)
   pipe(u,.421,y-.413,u,.536,y-.423,.115,0xbebcb4)
   pipe(u,.531,y-.423,u,.549,y-.426,.085,0x515753)
  }
 }
 for(const [u,d]of [[-10.054,2.344],[-5.192,2.334],[-1.775,3.146],[5.698,2.927]]){
  const y=level(...back.at(u,1.76))-k.y0
  k.box(1,u,1.206,y-.163,d,.821,1.289,0xaaa9a0)
  k.box(1,u,1.844,y+.039,d-.095,.574,.07,0x484d4e)
  k.louvers(1,u-d*.5+.092,u+d*.5-.087,y+.024,.572,.065,1.914,0xb2b6b4)
  for(let i=-1;i<=1;i++)k.box(1,u+i*.707,1.963,y+.011,.048,.623,.055,0xb0b5b4)
  k.box(1,u,1.267,y+.618,d+.139,.117,1.544,0xd1cfc5)
  stacked.wall(k.rect(1,u-d/2-.06,u+d/2+.06,2.055,.319),k.y0+y-.185,k.y0+y+.757)
 }
 k.box(1,2.15,1.247,2.627,2.462,.189,1.968,0xc6c3b7)
 k.door(1,2.15,.471,{w:1.541,y:main-.028,h:2.307,main:false,canopy:0,path:0,trim:0x585853})
 cutSteps(k,[[k.rect(1,1.172,3.249,1.422,.326),main-.028],[k.rect(1,1.172,3.249,1.794,1.403),main-.164]],0xc1bfb1,0x938974)
 // W81N과 W83N. 임시 적재함은 각 동에 창 두 개, 서쪽 끝에는 폭좁은 여닫이문 두 짝.
 for(const x of [-22.564,-16.604]){
  const u=back.at(x,2.447),y=level(...u)-k.y0
  k.box(1,x,2.405,y+.174,5.83,2.449,2.092,0xcdc9b8)
  for(const t of [-1,1]){
   k.box(1,x+t*2.861,2.403,y+.078,.126,2.557,2.209,0xaaa492)
   for(const o of [1.291,3.517]){
    k.box(1,x+t*2.865,o,y+.11,.129,2.596,.101,0xb7ad98)
    k.box(1,x+t*2.881,o+.012,y+.088,.103,.375,.117,0x8e553b)
   }
   k.box(1,x+t*2.618,2.441,y-.317,.34,.492,1.914,0x6e665c)
  }
  k.box(1,x,2.395,y+2.613,5.926,.124,2.323,0xb9b7a9)
  k.box(1,x,3.52,y+.082,5.894,.133,.109,0x97826d)
  k.box(1,x,3.53,y+2.539,5.906,.093,.12,0xbba788)
  const panes=[x-1.258,x+1.258]
  for(let i=0;i<=32;i++){
   const s=x-2.793+i*.1745
   const c=i%4===0?0xafa99c:0xc2bdac
   for(const [lo,hi]of panes.some(v=>Math.abs(v-s)<.643)?[[.194,.952],[1.968,2.56]]:[[.194,2.56]])k.box(1,s,3.479,y+lo,.062,hi-lo,.058,c)
   if(i%7===1)k.box(1,s+.047,3.509,y+2.123,.018,.403,.014,0x986344)
  }
  for(const s of panes){
   k.box(1,s,3.503,y+.945,1.173,1.017,.094,0xaca18a)
   k.box(1,s,3.563,y+1.071,1.029,.781,.037,0x505655,glassBox)
   for(const a of [-1,1])k.box(1,s+a*.232,3.595,y+1.078,.363,.716,.021,0x686a5e)
   for(let j=-3;j<=3;j++)k.box(1,s+j*.166,3.627,y+1.051,.027,.815,.035,0x9e9f92)
   for(const h of [1.046,1.83,1.958])k.box(1,s,3.626,y+h,1.252,.063,.126,0x978469)
  }
  if(x< -20)for(const v of [1.973,2.829]){
   k.box(1,x-2.962,v,y+.188,.108,2.069,.812,0xc4bfac)
   k.box(1,x-3.056,v,y+1.069,.104,.13,.057,0x625a52)
   k.box(1,x-2.982,v,y+2.252,.235,.119,.861,0x8e8473)
  }
  stacked.wall(k.rect(1,x-3.066,x+2.943,3.692,1.227),k.y0+y-.37,k.y0+y+2.751)
 }
 // 녹색 차양 밑에 은색 금속 띠가 별도로 돌출한다. 중심 기둥의 왼쪽이 문, 오른쪽이 그네 자리다.
 const low=main+2.818
 k.box(3,0,2.469,low,10.967,.229,4.669,0x393536)
 k.box(3,0,2.457,low+.221,10.893,.675,4.537,0x728f82)
 const metal=new T.MeshStandardMaterial({color:0xd7d9d8,roughness:.324,metalness:.316})
 const steel=(u,o,w,d,h=low+.062,H=.958)=>{
  const [x,z]=a(u,o),m=new T.Mesh(plain,metal)
  m.position.set(x,k.y0+h+H*.5,z);m.scale.set(w,H,d);m.rotation.y=k.edge(3).r
  m.castShadow=m.receiveShadow=true;real.add(m)
 }
 steel(0,4.799,11.053,.139)
 for(const v of [-5.481,5.481])steel(v,2.395,.147,4.848)
 for(const v of [-5.152,-2.576,0,2.576,5.152])k.box(3,v,4.877,low+.219,.029,.684,.021,0x838485)
 for(const y of [low+.201,low+.917])k.box(3,0,4.88,y,11.088,.033,.035,0x777975)
 for(let i=0;i<58;i++)k.box(3,(i-28.5)*.187,2.365,low-.033,.022,.038,4.687,0x514a44)
 for(const x of [-4.443,-2.173,0,2.173,4.443])for(const v of [1.427,3.72])k.box(3,x,v,low-.071,.177,.047,.177,0xf6ebd5,pole)
 k.box(3,0,.919,7.15,.101,.254,.513,0x393d3b)
 k.box(3,0,1.194,7.172,.086,.121,.035,0x232426)
 glazing(k,3,-3.506,-.441,[[main+.118,main+1.126,0],[main+1.126,2.711,0],[2.711,low-.047,0]],{pitch:1.012,o:.43,frame:iron})
 k.door(3,1.946,.476,{w:2.98,y:main,h:2.669,pairs:1,head:2.156,trim:0xbec2bd,canopy:0,path:0,approach:9.087})
 const deck=[[k.rect(3,-5.271,5.593,4.232,.093),main]]
 for(let i=2;i>=0;i--){
  const h=main-(3-i)*.123
  deck.push([k.rect(3,-5.268,4.595,4.621+(2-i)*.383,4.221+(2-i)*.383),h])
  for(let j=0;j<7;j++)k.box(3,-4.146+j*1.326,4.432+(2-i)*.383,h,.018,.008,.341,0x8c877d)
 }
 cutSteps(k,deck,0xb7b1a7,0x9f998c)
 k.box(3,1.943,3.095,main+.002,2.74,.017,1.451,0x253f30)
 for(let i=0;i<29;i++)k.box(3,.654+i*.092,3.095,main+.019,.041,.013,1.437,0x305643)
 for(let i=0;i<11;i++)k.box(3,.661+i*.247,1.419,main+.008,.231,.026,.261,0xc4a64e)
 // 그네 쪽으로 노출된 경사로를 화단, 문 앞 단과 분리한다. 두 손잡이 위치에 맞춰 통행 폭도 좁힌다.
 const x1=5.556,x2=11.036
 walkSpan([...a(x1,1.986),k.y0+main],[...a(x2,1.986),12.425],1.757,[-1,1],.139,0xbebbb2,true)
 cutSteps(k,[[k.rect(3,10.979,12.889,4.126,1.082),12.424-k.y0]],0xaea99c,0xa4a095)
 // 두 목제 그네의 좌판, 가로대와 체인. 서 있는 기둥 사이에 여유를 둔다.
 function swing(x,o,width){
  const brown=0x643b23
  for(const dir of [-1,1]){
   const u=x+dir*(width-.142)/2
   for(const side of [-1,1]){
    tie(k,3,[u,o+side*.517,main],[u,o,main+1.821],.104,brown)
    tie(k,3,[u-dir*.189,o+side*.227,main+.49],[u-dir*.189,o,main+1.817],.02,0x9a958b)
   }
   k.box(3,u,o,main+.44,.075,.104,1.007,brown)
   k.box(3,u-dir*.141,o,main+.657,.091,.067,.646,0x744828)
  }
  k.box(3,x,o,main+1.761,width+.147,.13,.136,0x6f4224)
  for(let i=0;i<6;i++)k.box(3,x,o-.251+i*.102,main+.456,width-.366,.053,.09,0x86542e)
  for(const y of [.477,1.042])k.box(3,x,o-.278,main+y,width-.292,.081,.089,0x6b4329)
  for(let i=0;i<15;i++)k.box(3,lerp(x-width*.5+.221,x+width*.5-.221,i/14),o-.292,main+.524,.078,.529,.057,0x77472c)
  solid.push(['실과관 목제 그네',0,k.rect(3,x-width*.5,x+width*.5,o+.531,o-.557),[]])
 }
 swing(-1.034,2.313,2.072);swing(-3.533,2.373,2.309)
 for(let i=0;i<2;i++){
  const x=-4.563-.471*i
  k.box(3,x,5.611,.034,.171,.854,.354,0x413931)
  k.box(3,x,5.691,.887,.102,.073,.441,0xd8a852)
  k.box(3,x,5.834,.704,.083,.091,.091,0xe9e5dc)
  k.box(3,x+.183,5.686,.339,.268,.047,.066,0x4c4943)
  stacked.wall(k.rect(3,x-.124,x+.221,5.875,5.389),k.y0-.162,k.y0+1.012)
 }
 k.box(3,-5.578,2.163,main+.174,.142,.847,1.564,0x294575)
 k.box(3,-5.478,2.162,main+.224,.064,.734,1.438,0xd7d6d1)
 const drain=level(...a(1.824,5.602))-k.y0+.15
 k.box(3,1.824,5.602,drain,1.476,.025,.417,0x55534d)
 for(let i=0;i<24;i++)k.box(3,1.146+i*.059,5.604,drain+.026,.031,.012,.369,0x85847c)
 for(const [lo,hi]of [[-26.948,-5.484],[5.571,10.952],[12.96,27.106]]){
  stacked.wall(k.rect(3,lo,hi,4.381,lo===5.571?2.944:1.046),k.y0-.647,k.y0+.817)
 }
 for(const u of [-6.27,5.166])stacked.wall(k.rect(3,u-.57,u+.57,5.236,2.909),k.y0-.482,k.y0+1.11)
 // 그네의 벤치 양쪽 현수줄, 왼쪽 상부 보강대와 그늘판을 문 앞 유효폭 밖에 둔다.
 for(const x of [-1.034,-3.533]){
  for(const d of [-1,1])for(const v of [-.158,.158]){
   const s=x+(x===-1.034?.806:.924)*d
   tie(k,3,[s,2.328+v,main+.679],[s,2.325,main+1.794],.021,0x898a83)
  }
 }
 for(const u of [-4.868,-.321])k.box(3,u,3.973,main+.013,.026,.007,.414,0x8e867c)

 land.extra.push(()=>{
  for(let i=petals.length-1;i>=0;i--){
   const [x,z]=petals[i]
   if(x>89&&x<157&&z< -73&&z> -125&&edgeDistance(k.p,x,z)<7)petals.splice(i,1)
  }
  const p=k.rect(3,-29.556,29.423,8.789,.17)
  clearBeds((x,z)=>inside(p,x,z))
  land.paved.push((x,z)=>inside(p,x,z))
  paving(k.rect(3,-5.422,5.691,4.158,.129),0xbdbbb3,.103)
  // 전·후면 포장은 각각 62번과 55번 길에서 그린다.
  for(const [l,h,v,z]of [[-26.948,-5.484,1.119,4.254],[5.571,10.952,3.01,4.228],[12.96,27.106,1.127,4.213]]){
   const n=Math.ceil((h-l)/.776)
   for(let i=0;i<n;i++){
    const u=lerp(l,h,(i+.5)/n),[x,z0]=a(u,z)
    const y=level(x,z0)-k.y0
    k.box(3,u,z,y-.132,(h-l)/n+.008,.439,.211,0x6a4837)
    k.box(3,u,z,y+.301,(h-l)/n+.008,.078,.241,0xd5cdc1)
    k.box(3,u,(v+z)/2,y-.044,(h-l)/n+.009,.312,z-v,0x795c40)
    for(let d=v+.231;d<z-.104;d+=.774){
     const [X,Z]=a(u,d)
     const k0=.469+.161*Math.sin(i*2.113+d),c=[0x4d672d,0x5b7237,0x56662c,0x586f34][(i+Math.floor(2*d))%4]
     part(X+.098*Math.cos(i*1.5),level(X,Z)+.214,Z+.085*Math.sin(i),.494,k0*.63+.052,.481,c,.328*i,ball)
     part(X+.1*Math.cos(i+d),level(X,Z)+.354,Z-.113,.423,k0*.528,.408,c,.31*i,ball)
    }
   }
   for(const u of [l,h])k.box(3,u,(v+z)*.5,.025,.166,.395,z-v+.235,0xb4aaa0)
  }
  for(const u of [-6.27,5.166]){
   k.box(3,u,4.072,-.178,1.139,.672,2.325,0xe6e5dd)
   k.box(3,u,4.072,.496,1.011,.042,2.187,0x644939)
   // 흰 화분 안의 기둥과 작은 가지가 드러나는 수형. 기초 높이에서 맞춘다.
   for(const v of [3.576,4.501]){
    const [x,z]=a(u,v),y=k.y0+.502
    part(x,y,z,.109,.839,.109,0x625135,0,pole)
    for(let i=0;i<7;i++){
     const t=6.283185*i/7,s=.372+.089*Math.cos(t*3+v)
     const pt=a(u+Math.cos(t)*s,v+Math.sin(t)*s)
     const h=y+.737+.327*Math.cos(4.682*t+v)**2
     cnueTube([x,y+.322,z],[pt[0],h,pt[1]],.048,0x695233)
     part(pt[0],h-.177,pt[1],.317+.111*Math.cos(t+u)**2,.347,.348,i%3===1?0x6c7b29:i%3===2?0x5a7426:0x486027,t,ball)
    }
    part(x,y+.773,z,.523,.431,.528,0x617d2b,.366,ball)
   }
  }
  // 현관 좌우 흰 구분선은 주차면과 보행자 그림이 공존한다.
  const mark=(p,w=.109)=>ribbon(p.map(([u,o])=>a(u,o)),w,.099,0xeeeede,model,false)
  for(const [b,d] of [[-25.98,-8.012],[9.591,25.92]]){
   mark([[b,4.464],[b,6.412],[d,6.412],[d,4.464]])
   mark([[b,4.464],[d,4.464]])
   for(let i=1;i<3;i++)mark([[lerp(b,d,i/3),4.469],[lerp(b,d,i/3),6.411]])
  }
  mark([[19.59,5.05],[19.88,5.38],[19.9,5.91],[20.22,6.31]],.17)
  mark([[19.9,5.86],[19.5,6.25]],.16)
  mark([[19.88,5.38],[20.14,5.41],[20.35,5.71]],.13)
  const [x,z]=a(19.91,4.89)
  part(x,level(x,z)+.095,z,.292,.008,.292,0xeeeede,0,pole)
 })
}
designs[16]=k=>{
 k.posts??=[]
 k=painted(k)
 // 서쪽 도로 방향이 양수. 도로 반대쪽은 본동 중심에서 약 3m 더 후퇴한다.
 const e=k.edge(0),q=(x,o)=>e.at(x,o+2.81),r=e.r
 const rect=(a,b,t,d)=>[q(a,t),q(b,t),q(b,d),q(a,d)]
 const plane=rect(-32,32,0,-22)
 const box=(x,o,y,w,h,d,C,g=plain)=>k.part(...q(x,o),y,w,h,d,C,r,g)
 const pt=(x,o,y)=>{const [u,v]=q(x,o);return [u,y+k.y0,v]}
 const brick=mixedBrick('미술관',['#c79678','#d7af91','#c49b80','#c59b7d','#cc9f84','#c0977f','#d3a584','#b88e74'],'#dcc5ad')
 const walls=facingPanels(0x676e71,.438,3.936,0x40474a),metal=0x626a70,groove=0x485057
 const white=0xe8e7dc,bar=0xa6adab,trim=0x727979,glass=0x718a8e
 const deck=22.03-k.y0,ceil=deck+3,H=deck+13.5,upper=deck+8.2
 const base={autoRoof:false,cope:null,roof:0xbbbdb7,soffit:0xb8b8ae}
 function wall(p,j,l,t,b,h,holes=[],material=brick,o=.315,n=2){
  bays(k,j,l,t,b,h,holes,material,{o,depth:o-.04,div:n,poly:p})
  for(const [a,f,y,z] of holes){
   for(const Y of [y-.071,z])k.box(j,(a+f)/2,o-.017,Y,f-a+.148,.078,.264,ivory,plain,p)
   for(const x of [a,f])k.box(j,x,.178,y,.063,z-y,.091,bar,plain,p)
  }
 }
 const ivory=0xd9d8cc
 // 미술25 A-101·301 및 A-407. X1부터 서쪽에서 동쪽으로 8.1m 한 칸과 7.5m 일곱 칸.
 // 1층은 남쪽 기둥열과 로비의 유리문 사이, 서측 계단실 옆과 북쪽 주차장 사이를 걸을 수 있다.
 const X1=30.3,X2=22.2,X3=14.7,X4=7.2,X5=-.3,X6=-7.8,Y1=-2.758,Y2=-10.558,Y3=-20.758
 const school=rect(-30.68,X6,-3.069,-20.43)
 const portal=rect(X6,7.061,-6.638,-14.604)
 const notchBack=[q(-1.91,-20.43),q(-1.91,-17.059),q(-6.31,-17.059),q(-6.31,-20.43)]
 const center=[q(X6,-6.638),q(7.069,-6.638),q(7.069,-20.43),...notchBack,q(X6,-20.43)]
 const block=(l,t,v,d,h=3.522)=>stacked.wall(rect(l,t,v,d),k.y0-.52,k.y0+h)
 k.mass(school,-.143,ceil,'cnArt/blank',base)
 k.mass(center,-.161,ceil,'cnArt/blank',base)
 k.open(rect(-7.806,31.64,1.033,-6.606),rect(7.025,31.653,-5.821,-21.267))
 block(-30.74,X6,-2.649,-20.755)
 block(X6,7.117,-6.225,-20.756)
 // 증축된 자료실과 연구실은 X3~4 사이. 정면 쪽창과 주차장 쪽의 높은 환기창은 다른 규격이다.
 const rooms=rect(7.576,14.793,-6.851,-14.453),midRoom=(7.576+14.793)/2
 k.mass(rooms,-.157,ceil,'cnArt/blank',base)
 block(7.058,15.077,-6.541,-14.728)
 const glassH=deck+2.7
 for(const j of [0,2]){
  const centers=j===2?[9.677,13.218]:[9.519,13.057]
  const sill=deck+(j===2?1.8:1.2)
  const slots=centers.map(u=>(u-midRoom)*(j===2?-1:1))
  wall(rooms,j,-3.596,3.596,-.141,ceil,slots.map(s=>[s-.9,s+.9,sill,glassH,[]]),brick,.264,2)
  for(const x of slots){
   for(const h of [sill+.054,glassH-.045])k.box(j,x,.18,h,1.752,.047,.083,trim,plain,rooms)
   for(const t of [-1,1])k.box(j,x+.066*t,.22,sill+.279,.022,.205,.047,metal,plain,rooms)
  }
 }
 wall(rooms,1,-3.783,3.777,-.137,ceil,[],brick,.239)
 for(const t of [-2.831,2.856]){
  k.box(1,t,.221,.352,.112,ceil-.358,.076,ivory,plain,rooms)
  k.box(1,t,.239,2.413,.156,.296,.107,0x8c8985,plain,rooms)
 }
 // 기둥과 기단에만 벽을 두고 옆의 통로를 비워 둔다.
 function column(x,o,w,d){
  const col=rect(x-w/2,x+w/2,o+d/2,o-d/2)
  k.mass(col,0,ceil+.025,'cnArt/blank',base)
  for(let j=0;j<4;j++)wall(col,j,-E(k,j,col),E(k,j,col),-.39,ceil+.016,[],brick,.091)
  stacked.wall(rect(x-w/2-.104,x+w/2+.104,o+d/2+.101,o-d/2-.101),k.y0-.331,k.y0+ceil+.023)
  box(x,o,deck-.166,w+.224,.235,d+.224,0x94887b)
 }
 for(const x of [X1,X2,X3,X4,X5])column(x,Y1,.619,.632)
 for(const x of [X2,X3]){
  column(x,Y3+.087,.587,.676)
  box(x-.464,Y3-.027,-.183,.104,ceil+.257,.104,trim,pole)
  for(const h of [.84,2.623])box(x-.464,Y3-.027,h,.132,.075,.138,bar,pole)
 }
 column(X2,Y2,.546,.621)
 column(X3,Y2,.616,.631)
 // 6.45m의 현관 유리면은 여닫이문 두 쌍과 그 사이 고정창 한 칸이다. 외부 영상 10분 29초.
 const doors=[-2.68,-5.494],threshold=-6.328
 glazing(k,0,.146,7.254,[[deck+.011,deck+2.4,0],[deck+2.4,ceil-.019,0]],{floors:[deck,ceil+.159],o:-6.419,frame:bar,pitch:1.201,open:0},plane)
 glazing(k,0,-7.421,-.718,[[deck+.011,deck+2.4,0],[deck+2.4,ceil-.019,0]],{floors:[deck,ceil+.159],o:-6.42,frame:bar,pitch:.947,open:0},plane)
 for(const [i,x]of doors.entries()){
  k.door(0,x,threshold-.207,{w:1.879,h:2.376,y:deck,path:0,known:true,canopy:0,main:i===0,trim:0x949997,head:2.344,approach:5.48},plane)
  box(x,-5.823,deck+.005,1.856,.026,.742,i?0x465449:0x716d62)
  for(const d of [-.458,.458]){
   box(x+d,-6.189,deck+1.171,.349,.091,.031,0xcac1c0)
   box(x+d,-6.165,deck+1.216,.254,.018,.016,0x5e5460)
  }
 }
 for(let i=0;i<7;i++){
  box(-7.322+i*1.081,-6.251,deck+2.408,.057,.599,.106,0xa7aaad)
  box(-7.282+i*1.19,-6.42,deck+2.982,1.164,.314,.074,0xd8ddd8)
 }
 // 서단 계단실과 앞 경사로. 1층과 2층 사이의 내부 계단은 유리 너머 보이는 두 단으로 나눈다.
 const stairTower=rect(27.273,30.587,-10.854,-18.301)
 const westGlass=clearStair(k,1)
 const turn=3.572
 for(const [i,h]of [deck,deck+4.2].entries()){
  const rise=i?2:2.1
  westGlass.flight(turn-1.682,turn+1.682,-2.513,h,rise,12,1.318,0xd0cdb8,trim)
  westGlass.flight(turn+1.682,turn-1.682,-.974,h+rise,rise,12,1.339,0xccc8be,trim)
  for(const [v,y]of [[-11.878,h],[-17.117,h+rise]])box(28.932,v,y-.163,3.004,.16,1.891,0xcdcbbd)
 }
 for(const v of [-11.09,-12.942,-14.751,-16.56,-18.231]){
  box(30.704,v,-.207,.111,12.682,.089,bar)
  box(27.187,v,.051,.13,12.445,.114,bar)
 }
 westGlass.panel(.142,.048,7.474,.048,.109,12.488,.574,0x588695)
 westGlass.panel(.142,-3.501,7.474,-3.501,.109,12.488,.448,0x6995a2)
 westGlass.panel(7.448,-3.469,7.445,.063,.123,12.474,.592,0x548697)
 for(let i=0;i<=9;i++){
  const h=deck+i*1.352
  for(const x of [27.178,30.726])box(x,-14.669,h,.104,.079,7.42,bar)
  box(28.945,-18.354,h,3.649,.086,.113,bar)
 }
 westGlass.finish()
 const landing=deck-.15
 k.door(0,0,.03,{y:landing,w:1.252,h:2.486,main:false,path:0,canopy:0,trim:0x56646b},stairTower)
 for(const t of [-1.242,1.242])box(28.932+t,-10.705,landing,.785,2.762,.137,glass,glassBox)
 box(28.93,-14.558,12.463,3.663,.286,7.829,metal)
 block(27.079,30.851,-10.464,-18.443)
 // 외부 원문에서 보이는 미색 벽돌과 가로 고정창. 옆 1층 띠는 처마에서부터 내려오는 흰 줄로 나눈다.
 const loFace=rect(-32,32,-3.069,-20.49)
 const southBand=[[-29.764,-27.152],[-26.765,-23.076],[-22.612,-19.227],[-18.931,-16.025],[-15.072,-12.017],[-10.984,-8.131]]
 const band=southBand.map(([l,t],i)=>[l,t,i===5?deck+.771:deck+2.346,ceil-.082,i===5?[deck+2.347]:[]])
 wall(loFace,0,-30.665,-7.817,-.159,ceil,band,brick,.281,2)
 for(const [l,t,h] of band)if(t-l>3)for(const s of [l+.749,t-.749])box(s,-2.874,h,.061,ceil-h-.094,.107,bar)
 for(const x of [-30.44,-15.311,-7.951])box(x,-2.679,-.122,.19,ceil+.111,.369,white)
 const endLow=rect(-30.68,-20.406,-3.069,-20.43)
 wall(endLow,3,-8.667,8.66,-.254,ceil-.038,[[-5.909,6.96,deck+2.25,ceil-.062,[]]],brick,.317,10)
 // 두 날개의 높이와 동쪽 뒤 ㄱ자 빈 곳
 const main=rect(-30.68,21.974,-4.123,-20.43)
 const upperWest=rect(21.902,27.099,-13.131,-18.75)
 const core=rect(-30.671,-23.483,-14.973,-20.464)
 k.mass(upperWest,ceil,12.513,'cnArt/blank',base)
 const highBack=[main[1],main[2],...notchBack,q(-23.458,-20.43),q(-23.458,-14.899),q(-30.68,-14.899)]
 k.mass([main[0],q(-9.314,-4.123),q(-9.314,-7.74),q(-1.293,-7.74),q(-1.293,-4.123),...highBack],ceil,upper,'cnArt/blank',base)
 k.mass([main[0],...highBack],upper,12.717,'cnArt/blank',base)
 k.mass(core,ceil,6.993,'cnArt/blank',base)
 // 남쪽 2층 테라스는 앞벽을 두지 않고 전면 상자가 가리는 부분만 판과 기둥으로 만든다.
 // 개방부 뒤로 물린 벽 앞에 고정창과 난간
 for(const o of [-4.284,-4.115])box(-5.293,o,5.039,7.874,.113,.652,white)
 for(let i=0;i<=10;i++)box(-9.12+i*.772,-3.813,5.152,.032,.881,.036,bar)
 box(-5.26,-3.813,6.016,7.831,.045,.06,bar)
 const front=rect(-32,32,-4.123,-20.43)
 const lightRow=(y,h,sizes)=>sizes.map((x,i)=>[x-.793,x+.793,y,y+h,[y+h-.438]])
 const X=Array.from({length:11},(_,i)=>X2-1.875-3.75*i)
 for(const [l,t,lo,hi,windows]of [
  [-19.122,21.916,upper,12.692,lightRow(deck+9,1.9,X)],
  [-1.28,21.916,ceil,upper,lightRow(deck+5,1.9,X.slice(0,6))],
  [-19.122,-9.351,ceil,upper,lightRow(deck+5,1.9,X.slice(8))]
 ]){
  wall(front,0,l,t,lo,hi,windows,brick,.358)
  for(const y of (lo===upper?[deck+8.871,deck+10.91]:[deck+4.871,deck+6.91]))box((t+l)/2,-3.718,y,t-l,.127,.263,white)
 }
 wall(rect(-9.31,-1.293,-7.739,-10.031),0,-3.987,3.987,5.012,upper-.093,[],brick,.21)
 const westEnd=rect(-30.68,21.974,-4.123,-20.43)
 wall(westEnd,1,-8.119,.778,ceil+.01,12.632,[])
 for(const y of [5.192,7.294,9.062,11.178])k.box(1,-3.782,.363,y,8.817,.116,.261,white,plain,westEnd)
 for(const x of [-9.489,-1.238,21.87])box(x,-3.706,5.211,.122,2.163,.329,white)
 // 2층 중앙의 빈 곳, 서쪽 계단실과 양끝을 감싸는 아연판. 낮은 창줄과 높은 창줄이 다르다.
 const pc=rect(-30.688,30.688,-2.79,-18.706)
 function seamWall(p,j,l,t,b,h,windows=[],div=2){
  wall(p,j,l,t,b,h,windows,walls,.36,div)
  for(let x=l+.102;x<t;x+=.434){
   let a=b
   for(const [u,v,m,n]of windows.filter(([u,v])=>x>u-.095&&x<v+.095).sort((a,b)=>a[2]-b[2])){
    if(m-a>.168)k.box(j,x,.383,a,.029,m-a-.134,.053,groove,plain,p)
    a=n+.126
   }
   if(h-a>.085)k.box(j,x,.383,a,.028,h-a,.052,groove,plain,p)
  }
 }
 for(const [b,h] of [[ceil,deck+4.908],[deck+10.964,H]]){
  seamWall(pc,0,-19.007,29.222,b,h)
  box(5.05,-3.539,b,48.41,h-b,1.513,metal)
 }
 const frontHoles=[[5.674,7.337],[9.361,11.096]].flatMap(([y,z],i)=>i?
  [[-29.431,-25.482,y,z,[z-.401]],[-23.778,-22.393,y,z,[z-.414]]]:
  [[-29.443,-27.854,y,z,[z-.414]],[-26.154,-24.735,y,z,[z-.414]],[-22.815,-21.382,y,z,[z-.414]]])
 seamWall(pc,0,-30.71,-19,ceil,H,frontHoles)
 for(const x of [-28.12,-26.804])box(x,-2.579,9.362,.057,1.707,.109,bar)
 // 동쪽 끝은 긴 여섯 칸 창 옆에 짧은 창이 따로 붙는다.
 const fac=rect(-30.682,-19.002,-2.785,-14.62)
 const ends=[[5.611,7.48],[9.451,11.251]].flatMap(([y,z])=>[[-5.02,-3.443,y,z,[z-.439]],[-2.253,4.69,y,z,[z-.439]]])
 seamWall(fac,3,-5.911,5.913,ceil,H,ends,2)
 for(const [l,u,y,h]of ends)if(u-l>4)for(let i=1;i<6;i++)k.box(3,l+(u-l)*i/6,.212,y,.058,h-y,.093,bar,plain,fac)
 k.mass(fac,12.701,13.098,'gray/blank',base)
 k.mass(rect(-30.68,-19.002,-2.786,-4.417),ceil,12.702,{all:'gray/blank',0:null,3:null},base)
 box(-30.362,-8.692,ceil-.078,.815,.142,12.051,metal)
 for(const x of [-30.554,-23.558]){
  box(x,-19.506,6.914,.361,5.966,.448,white)
  box(x,-17.321,12.603,.391,.413,6.064,white)
 }
 for(const y of [8.473,12.581]){
  box(-27.076,-19.427,y,7.373,.416,.397,white)
  box(-30.57,-16.977,y,.385,.436,4.936,white)
 }
 box(-27.031,-19.08,6.834,7.314,.162,.9,white)
 // 서단은 하늘이 보이는 테라스와 난간, 뒤쪽 짧은 유리면으로 나눈다.
 seamWall(pc,0,29.219,30.735,ceil,H)
 const end=rect(22.09,30.68,-2.791,-16.986)
 for(const [b,h]of [[ceil,5.191],[11.248,H]])seamWall(end,1,-7.092,7.095,b,h)
 for(const [l,t]of [[-7.092,-2.544],[3.221,7.093]])seamWall(end,1,l,t,5.186,11.249)
 for(const [v,d]of [[-4.978,4.479],[-15.056,3.882]])box(30.034,v,ceil,1.31,H-ceil,d,metal)
 for(const [v,d]of [[-9.894,14.332]]){
  box(30.01,v,ceil,1.407,5.156-ceil,d,metal)
  box(30.01,v,11.237,1.407,H-11.237,d,metal)
 }
 const recess=rect(25.831,28.536,-9.748,-13.507)
 k.mass(recess,5.022,11.77,'cnArt/blank',base)
 for(const j of [0,1]){
  const w=E(k,j,recess)
  wall(recess,j,-w,w,5.019,11.742,[])
  for(const h of [5.142,7.291,9.012,11.127])k.box(j,0,.36,h,w*2+.072,.126,.221,white,plain,recess)
 }
 const patio=rect(21.543,30.68,-2.814,-13.32)
 k.mass(patio,ceil,5.018,'gray/blank',{...base,roof:0xb8b2ab})
 k.mass(rect(21.543,30.68,-2.814,-4.099),11.267,13.126,'gray/blank',base)
 for(let i=0;i<=8;i++)box(22.237+i*.906,-3.506,5.018,.046,.997,.049,0x626567)
 box(25.818,-3.515,5.995,7.289,.061,.053,0x535558)
 for(let i=0;i<=10;i++)box(29.506,-3.554-i*.861,5.018,.046,.976,.046,0x58595b)
 box(29.506,-7.81,5.994,.053,.047,8.594,0x616366)
 glazing(k,0,-2.522,2.549,[[5.061,6.341,0],[6.341,7.851,0],[7.851,8.699,1],[8.699,10.054,0],[10.054,11.317,0]],{floors:[5.018,8.699,12.061],o:.237,pitch:1.279,frame:bar,open:.123},upperWest)
 for(const y of [5.191,7.298,9.07,11.17])box(29.362,-13.018,y,2.686,.123,.269,white)
 box(26.293,-13.749,11.329,8.771,1.579,1.361,metal)
 box(26.274,-12.395,5.031,8.491,.093,.338,white)
 // 독립 유리실 옥상 모서리와 난간 끝을 잇는 수평판
 box(28.89,-13.229,12.706,3.913,.254,1.324,metal)
 real.soft(real.frame(k.edge(0,plane),k.y0),-9.257,-1.297,8.222,5.087,-7.453,.86)
 real.soft(real.frame(k.edge(0,portal),k.y0),-7.011,6.998,ceil-.036,deck,.322,.569)
 // 뒤쪽 계단 유리 너머로 두 번 접히는 디딤판과 계단참, 상부 등기구가 보인다.
 const stairs=clearStair(k,4),axis=14.605
 const rear=rect(-32,32,-10,-20.43)
 k.mass(rect(-6.365,-1.914,-16.481,-17.334),0,13.395,'white/blank',base)
 for(const [l,t]of [[-8.761,-6.344],[-1.938,-1.018]]){
  const side=rect(l,t,-16.812,-21.363)
  k.mass(side,0,13.704,'cnArt/blank',base)
  for(const j of [1,2,3])wall(side,j,-E(k,j,side),E(k,j,side),-.312,13.618,[])
 }
 const sbox=(x,o,y,w,h,d,C,g=plain)=>k.box(4,x+axis,o,y,w,h,d,C,g)
 for(let i=0;i<3;i++){
  const y=deck+[0,4.2,8.2][i],rise=i===0?2.1:2
  stairs.flight(axis-1.548,axis+1.548,-.287,y,rise,12,1.358,0xddd9c8,trim)
  stairs.flight(axis+1.548,axis-1.548,-1.844,y+rise,rise,12,1.354,0xe0ddd1,trim)
  sbox(-1.771,-1.104,y-.162,.827,.152,3.012,0xbdc2bc)
  sbox(1.761,-1.104,y+rise-.165,.804,.171,3.148,0xbdc2bc)
  sbox(0,-2.412,y+2*rise-.297,1.316,.051,.267,0xfff0c3)
 }
 for(const x of [-2.174,2.174])sbox(x,1.118,-.239,.266,14.072,.448,white)
 for(const x of [-2.062,-1.223,.408,2.006])sbox(x,1.149,.182,.071,13.337,.124,bar)
 for(const y of [.163,1.002,1.811,2.316,3.32,4.308,5.113,6.038,6.742,7.886,8.573,9.496,10.471,11.456,12.424,13.396])sbox(0,1.172,y,4.229,.068,.122,0xa5aba9)
 stairs.panel(axis-2.101,1.148,axis+2.107,1.148,.209,13.483,.433,0x5a839c)
 stairs.panel(axis-2.109,.981,axis+2.093,.981,8.003,13.485,.32,0x60789f)
 stairs.finish()
 sbox(0,.95,13.418,4.75,.365,1.614,white)
 // 북측 상부는 16 N0·N3의 층별 두 줄 창. 서쪽은 넓은 여섯 칸과 동쪽은 양 끝의 작은 여닫이창을 분리한다.
 const northRows=[[-21.991,1.035,[-.287,3.422,7.066,10.791,14.447,18.224]],[8.752,23.402,[-9.441,-12.711,-16.297,-19.997,-22.514]]]
 for(const [l,t,list]of northRows){
  const holes=[]
  for(const x of list){
   const w=x< -21.1||x< -8.9&&x> -10?.425:.768
   for(const y of [deck+5,deck+9])holes.push([-x-w,-x+w,y,y+1.9,[y+1.472]])
  }
  wall(rear,2,l,t,ceil-.011,deck+12.2,holes)
  for(const h of [ceil-.024,deck+4.879,deck+6.914,deck+8.874,deck+10.913,deck+12.101])box(-(l+t)/2,-20.746,h,t-l,.113,.276,white)
  for(const x of list){
   for(const y of [deck+5,deck+9]){
    if(x===-9.441||x===-22.514)plainBeam(pt(x,-21.149,y+.047),pt(x,-20.668,y+.753),.071,0x565f65,.685)
    else for(const l of [-.075,.075])box(x+l,-20.665,y+.57,.023,.181,.074,trim)
   }
  }
  box(-(l+t)/2,-20.412,deck+12.2,t-l,1.307,.412,0xc7ac97)
  box(-(l+t)/2,-20.423,H,t-l+.087,.067,.514,white)
 }
 // N3에서 계단실 뒤로 꺾인 상부 벽은 창 없이 밝은 수평띠가 이어진다.
 wall(upperWest,2,-2.553,2.556,ceil,12.474,[],brick,.21)
 const offsetRear=rect(21.044,21.975,-18.752,-20.443)
 wall(offsetRear,1,-.846,.846,ceil,12.493,[],brick,.127)
 for(const h of [ceil-.037,deck+4.879,deck+6.914,deck+8.874,deck+10.913,deck+12.109]){
  box(24.579,-18.969,h,5.297,.121,.226,white)
  box(22.146,-19.794,h,.237,.121,1.759,white)
 }
 box(27.176,-18.461,-.167,.135,12.848,.158,white)
 box(30.695,-18.461,-.167,.135,12.848,.158,white)
 box(28.05,-18.427,.064,.073,12.377,.125,bar)
 for(const y of [deck+2.831,deck+8.309]){
  plainBeam(pt(27.656,-18.856,y),pt(27.656,-18.474,y+.536),.054,0x525f65,.715)
  plainBeam(pt(27.656,-18.801,y+.051),pt(27.656,-18.505,y+.495),.056,0x566f78,.586)
 }
 box(28.936,-14.494,-.287,3.63,landing+.276,7.622,0xbfbfb6)
 // 필로티 기계실 외벽 앞과 북향 연구실의 벽끝, 흰색 인방은 주차면 위에서만 보인다.
 const roomSide=rect(2.4,7.094,-14.69,-20.513)
 wall(roomSide,1,-2.911,2.911,-.224,ceil,[],brick,.167)
 for(const [x,v,l,t]of [[14.755,-15.014,.485,11.127],[22.095,-15.503,.481,10.069],[18.467,-20.388,7.57,.594]]){
  box(x,v,ceil-.213,l,.215,t,0xe3ded0)
 }
 for(const x of [9.34,13.032,16.71,20.715,23.783]){
  const v=x>22?-14.218:-17.832
  box(x,v,ceil-.147,1.628,.149,.31,0xa9aaa2)
  box(x,v,ceil-.157,1.486,.02,.243,0xf1efdd)
 }
 // 북면 유리 계단 서쪽은 기계실, 동쪽 두 칸은 가로 채광창 끝마다 흰 문이 있다.
 const rearSill=deck+2.249,high=ceil-.091
 wall(rear,2,-7.072,1.113,-.129,ceil-.031,[[-4.312,-1.051,rearSill,high,[]]],brick,.327,4)
 wall(rear,2,8.759,23.441,-.146,ceil-.023,[[10.292,10.984,.827,2.241,[1.516]],[15.647,16.689,rearSill,high],[16.951,21.268,rearSill,high]],brick,.294,2)
 const rearEnd=rect(-30.681,-23.435,-15.061,-20.431)
 wall(rearEnd,2,-3.606,3.608,-.136,6.761,[[-2.532,2.449,rearSill,high]],brick,.328,4)
 // 1층 창은 플라스틱이나 금속 보관함 위에서도 연속해 보인다.
 for(const u of [-20.182,-18.036])box(u,-20.731,rearSill,.056,high-rearSill,.079,bar)
 for(const [l,t] of [[-30.659,-24.894],[-23.916,-17.441],[-15.602,-8.917],[-1.048,4.057],[6.083,7.01]]){
  for(const y of [rearSill-.095,high-.006])box((l+t)/2,-20.796,y,t-l,.115,.283,white)
 }
 for(const [x,w]of [[-24.944,.932],[-17.129,1.731],[5.158,1.761]]){
  const baseY=level(...q(x,-21.544))-k.y0+.151
  box(x,-20.789,baseY,w+.123,2.352,.121,trim)
  const pair=w>1.46
  for(const t of pair?[-w/4,w/4]:[0]){
   const u=pair?w*.5:w
   box(x+t,-20.861,baseY+.017,u-.037,2.287,.076,0xdddacd)
   const a=x+t+(pair?-Math.sign(t):1)*(u/2-.153)
   box(a,-20.927,baseY+.965,.069,.185,.076,0x413f3e)
   box(a+.05,-20.992,baseY+1.003,.218,.037,.061,0x514f49)
   box(x+t,-20.925,baseY+2.341,u,.051,.099,bar)
   box(x+t,-20.852,baseY-.047,u,.048,.301,0x777771)
  }
  block(x-w*.56,x+w*.56,-20.466,-20.913)
 }
 // 검은 수직 배기관과 그 옆으로 나란히 붙은 두 줄 배수관, 박스의 지지대.
 for(const x of [21.439,14.159,6.601,.683,-7.613,-11.481,-18.265,-23.428,-30.427]){
  const v=x< -24?-20.963:x< -6&&x> -8?-21.832:-20.934,y=x< -24?6.874:12.722
  box(x,v,-.262,.112,y+.273,.117,0x716e61,pole)
  for(let z=.686;z<y;z+=2.08)box(x,v,z,.152,.045,.154,trim,pole)
  box(x,v,y-.332,.245,.27,.259,0x757569)
 }
 for(const [x,v]of [[-22.858,-21.348],[-18.713,-21.152]]){
  const bend=x< -20?1:-1
  const pipe=[pt(x+bend*1.486,-20.77,2.581),pt(x+bend*.192,v,2.581),pt(x,v,2.859),pt(x,v,13.167)]
  for(let i=0;i<3;i++)cnueTube(pipe[i],pipe[i+1],.261,0x393637)
  for(let i=0;i<5;i++){
   const h=3.623+i*2.107
   box(x,v,h,.292,.072,.294,0x8c8d87,pole)
   box(x,(v-20.527)*.5,h,.065,.047,-20.448-v,0x8c8d87)
  }
  box(x,v,13.083,.381,.217,.389,0x4e4945,pole)
 }
 // H058N의 함 여섯 개는 측문 바로 앞을 비운다.
 for(let i=0;i<6;i++){
  const x=-29.616+i*.697,v=-21.146,y=level(...q(x,v))-k.y0+.16,C=i===0||i===2?0x557388:0x6a3a3e
  box(x,v,y,.539,.651,.531,C,pole)
  box(x,v,y+.657,.596,.069,.592,C+0x090609,pole)
  box(x,v,y+.717,.195,.053,.061,0x545057)
  block(x-.267,x+.267,v+.274,v-.274,y+.72)
 }
 // 흰 ㄱ자 옥탑과 설비 세 묶음. 항공 격자에서 긴 패널은 남쪽이 낮고 북쪽이 높다.
 const roof=[q(-1.142,-13.331),q(-5.921,-13.331),q(-5.921,-16.63),q(-8.537,-16.63),q(-8.537,-21.382),q(-1.142,-21.382)]
 k.mass(roof,12.617,16.25,'white/blank',{...base,roof:0xd7d8ce,cope:null})
 for(let i=0;i<roof.length;i++)k.box(i,0,.034,16.118,2*E(k,i,roof)+.227,.153,.314,white,plain,roof)
 for(const [x,v] of [[-9.801,-18.748],[-11.19,-18.748],[-12.57,-18.748],[-13.95,-18.748],[-14.611,-17.139],[-14.611,-15.487],[-9.611,-15.533]]){
  box(x,v,12.733,1.162,1.041,1.358,0xc3c6c3)
  box(x,v,13.764,.928,.066,.929,0x727a7a,pole)
 }
 for(const x of [-16.221,-23.737,-27.441])box(x,-17.214,12.721,.202,.953,5.906,white)
 for(const v of [-15.288,-16.808,-18.446])box(23.892,v,12.69,4.278,.604,.914,0x726b65)
 box(27.628,-16.43,12.597,3.276,.666,3.42,0xcacac0)
 // 경사판의 아래 평철과 받침을 지붕 위에서 연결한다.
 // 16 N2·H055N. 짙은 동단 상자 위는 다른 쪽보다 38.1cm 높다.
 // 보정 전에는 높은 쪽 받침이 상자에 묻히고 낮은 쪽은 공중에 떠 있었다.
 tiltedArray(k,0,-5.829,-4.696,-13.001,29,9,1.674,13.654,15.827,
  s=>s< -19.002?13.098:12.717,plane)
 // 공식 사진의 위 마당은 붉은 계단 열한 단 아래의 마당에서 다시 돌담으로 떨어진다.
 const first=20.161-k.y0,second=17.434-k.y0
 // 설계 A-101의 103.95와 서쪽·정문 103.80, 북측 주차면 103.60을 같은 좌표계로 옮긴다.
 const park=deck-.35,porch=0xc2c0b9
 const yards=[
  [rect(-7.823,-.312,-2.585,-6.55),deck],
  [rect(-.312,27.132,-1.073,-6.55),deck],
  [rect(15.037,27.132,-6.55,-10.591),deck],
  [rect(15.037,24.734,-10.591,-12.326),deck],
  [rect(15.037,24.734,-12.326,-12.745),deck-.175],
  [rect(27.132,30.822,-2.649,-4.891),deck],
  [rect(27.132,30.822,-4.891,-5.308),landing],
  [rect(30.82,32.562,-5.298,-10.583),landing],
  [rect(8.119,14.191,1.117,-1.073),deck],
  [rect(8.119,10.588,4.125,1.117),deck],
  [rect(6.7,29.71,8.531,5.541),first],
  [rect(14.191,29.71,5.541,4.374),first],
  [rect(14.191,18.481,4.374,1.117),first],
  [rect(13.913,14.191,5.541,1.117),first],
  // 차례로 만나는 두 참의 모서리. 맨 아랫단이 직접 흙으로 내려서지 않도록 한다.
  [rect(21.569,24.531,14.716,13.8),second]
 ]
 // 남측 입구 경사, 서쪽 주차장에서 계단실 옆을 따라 올라오는 폭 2.4m의 경사.
 const ramp=(x,v,y,u,d,h,w)=>walkSpan([...q(x,v),k.y0+y],[...q(u,d),k.y0+h],w,[],.14,porch)
 ramp(-4.067,.723,landing,-4.067,-2.589,deck,7.51)
 ramp(25.933,-15.17,park,25.933,-10.584,deck,2.399)
 ramp(30.815,-7.884,landing,27.127,-7.884,deck,5.148)
 for(const x of [24.766,27.097]){
  plainBeam(pt(x,-15.168,park+.037),pt(x,-10.58,deck+.037),.147,0xd3d0c7,.097)
  for(const h of [.656,.939])plainBeam(pt(x,-15.166,park+h),pt(x,-10.587,deck+h),.052,0x858885)
  for(let i=0;i<=4;i++)box(x,lerp(-15.15,-10.6,i/4),lerp(park,deck,i/4),.059,.958,.059,trim,pole)
  block(x-.093,x+.093,-10.582,-15.171,deck+.979)
 }
 // 정면 기둥선에서 문 위의 유리 하인방까지 뜬 구간 없이 맞닿는 천장
 box(-5.31,-5.272,ceil-.011,8.043,.148,4.982,0xd5d4cc)
 box(4.647,-3.291,ceil-.034,46.175,.042,1.729,0xd5d3ca)
 // 1층 기둥을 돌아 서단 문으로 진입하는 모서리와 필로티 배수구
 for(const [x,v,w,h] of [[-4.064,-2.609,7.52,deck],[19.88,-12.683,9.692,deck-.175],[28.973,-4.823,3.65,deck]]){
  box(x,v,h+.002,w,.007,.087,0x706f63)
  for(const d of [-.023,.023])box(x,v+d,h+.009,w,.005,.009,bar)
 }
 const risers=(u,w,v,d,y,h,n)=>{
  const list=[]
  for(let i=0;i<n;i++){
   const t=lerp(v,d,i/n),z=lerp(v,d,(i+1)/n)
   const level=lerp(y,h,i/n)
   list.push([rect(u-w*.5,u+w*.5,z+.0002,t),level])
   box(u,z-.04,level+.002,w,.01,.055,0x884432)
  }
  cutSteps(k,list,0xb1614d,0x884032)
 }
 cutSteps(k,yards,0xc1bdaf,0xc4a988)
 // @180,-156 N0·@196,-146 N3. X3 바로 오른쪽 열한 단의 단면선은 모두 건물에 수직이다.
 const upperFlight=[]
 for(let i=0;i<11;i++){
  const a=10.587+3.327*i/11,b=10.587+3.327*(i+1)/11,y=lerp(deck,first,i/11)
  upperFlight.push([rect(a,b+.0003,4.125,1.117),y])
  box(b-.036,2.621,y+.002,.056,.009,3.003,0x874332)
  for(const v of [1.011,4.227]){
   box((a+b)*.5,v,y-.214,b-a+.001,.285,.183,0xb9b1a2)
   box((a+b)*.5,v,y+.068,b-a+.003,.057,.198,0xd2c8b6)
  }
 }
 cutSteps(k,upperFlight,0xb1614d,0x884032)
 for(const v of [1.011,4.227]){
  const [x,z]=q(10.587,v),[a,b]=q(13.914,v)
  const pitch=(first-deck)/(3.327*3.327)
  stacked.wall(rect(10.588,13.913,v+.097,v-.097),k.y0+deck-.176,k.y0+deck+.289,{x,z,sx:(a-x)*pitch,sz:(b-z)*pitch})
 }
 // 북쪽 돌 테두리와 벽돌 턱, 남쪽 검은 줄난간은 옆에만 서고 양쪽 참을 막지 않는다.
 // 두 면에 이어진 벽돌의 바깥면이 실제 참 모서리보다 조금 앞으로 나오게 한다.
 const faceBed=rect(10.586,14.139,1.021,-.915)
 k.mass(faceBed,first-.366,deck-.089,'cnArt/blank',{...base,roof:ivory})
 wall(faceBed,0,-1.782,1.882,first-.391,deck-.069,[],brick,.109)
 wall(faceBed,1,-1.069,.907,first-.391,deck-.069,[],brick,.11)
 box(14.193,.157,deck-.085,.145,.088,1.972,0xc6baa5)
 box(12.414,1.07,deck-.085,3.674,.088,.144,0xc6baa5)
 for(const u of [10.741,11.338,11.943,12.551,13.159,13.757])box(u,.946,deck,.591,.051,.166,0xc5bbaa)
 stacked.wall(rect(14.092,14.246,1.111,-.886),k.y0+first-.367,k.y0+deck)
 for(const [l,t,v]of [[8.109,10.526,4.148]]){
  const n=Math.ceil((t-l)/1.438)
  for(let i=0;i<=n;i++)box(lerp(l,t,i/n),v,deck-.252,.059,1.037,.059,0x393932,pole)
  for(let i=0;i<n;i++){
   const a=lerp(l,t,i/n),b=lerp(l,t,(i+1)/n)
   for(const h of [.387,.71]){
    const p=pt((a+b)*.5,v,deck+h-.078)
    plainBeam(pt(a,v,deck+h),p,.022,0x585952)
    plainBeam(p,pt(b,v,deck+h),.022,0x585952)
   }
  }
  stacked.wall(rect(l,t,v+.047,v-.047),k.y0+first-.24,k.y0+deck+.812)
 }
 // 항공의 폭 2.94m 양끝이 좌표 반올림 때문에 발판 밖 지면을 밟지 않게 디딤면을 측석 바로 밑까지 잇는다.
 risers(23.05,2.954,8.53,13.8,first,second,17)
 for(const u of [21.474,24.626]){
  for(let i=0;i<17;i++){
   const v=8.53+5.27*(i+.5)/17,h=lerp(first,second,i/17)
   box(u,v,h-.263,.194,.367,.319,0xc8bba8)
   box(u,v,h+.083,.203,.038,.313,0xd8d1c3)
  }
  const [x,z]=q(u,8.53),[a,b]=q(u,13.8)
  const pitch=(second-first)/(5.27*5.27)
  stacked.wall(rect(u-.089,u+.089,13.798,8.531),k.y0+first-.292,k.y0+first+.251,{x,z,sx:(a-x)*pitch,sz:(b-z)*pitch})
 }
 // 전산교육관 부출입문에서 미술관 앞마당으로 오르는 별도의 석단. 30번 붉은 계단은 서쪽에 남는다.
 {
  const {v,run,top,low,count,edge,half}=artStoneSteps
  const slab=(a,b,l,t)=>[q(edge(a)+l,v+a*run),q(edge(a)+t,v+a*run),q(edge(b)+t,v+b*run),q(edge(b)+l,v+b*run)]
  const stairPoint=(t,s,h)=>pt(edge(t)+s,v+t*run,lerp(top,low,t)+h-k.y0)
  const rows=[]
  for(let i=0;i<count;i++){
   const a=i/count,b=(i+1)/count,h=lerp(top,low,a)-k.y0
   rows.push([slab(a,b+.000064,-half,half),h])
   plainBeam(stairPoint(b,-.834,.162),stairPoint(b,.834,.162),.02,0xa19b8b,.036)
   for(const s of [-1,1]){
    const u=edge((a+b)*.5)+s*.943
    box(u,v+run*(a+b)*.5,h-.208,.196,.288,.347,i%3?0x877d6b:0x716a5d)
    if(!(i%2))box(u,v+run*b-.055,h-.16,.137,.296,.119,0x625848)
    const d=(u-edge((a+b)*.5))*.995
    const tread=s<0?.326:.167
    plainBeam(stairPoint(a,d,tread-.238),stairPoint(b,d,tread-.238),.562,0x8c8270,.202)
   }
  }
  cutSteps(k,rows,0xa29987,0x716659)
  // 최하단 회색 참과 위쪽 마지막 석재 줄을 각각 한 장으로 연결한다.
  cutSteps(k,[[rect(edge(1)-half,edge(1)+half,v+run+.856,v+run+.0004),low-k.y0]],0xb0aa9c,0x877e70)
  const pitch=(low-top)/run
  for(const s of [-1,1]){
   for(let j=0;j<5;j++){
    const a=j/5,b=(j+1)/5
    const [x,z]=q(edge(a),v+a*run)
    const y=lerp(top,low,a)
    stacked.wall(slab(a,b,s*.849,s*1.054),y-.411,y+(s<0?.441:.972),{x,z,sx:-.421486533*pitch,sz:.906834661*pitch})
   }
  }
  // 2024년 사진의 어두운 기둥 사이로 얕게 처지는 은회색 줄과 반대쪽 비탈의 짧은 경사 측벽.
  for(let j=0;j<=5;j++){
   const a=j/5,b=(j+1)/5
   box(edge(a)+.939,v+run*a,lerp(top,low,a)-k.y0-.133,.069,1.082,.069,0x504d42,pole)
   if(j<5){
    const m=stairPoint((a+b)*.5,.939,.788)
    plainBeam(stairPoint(a,.939,.918),m,.031,0x9a9b93)
    plainBeam(m,stairPoint(b,.939,.918),.031,0x9a9b93)
    plainBeam(stairPoint(a,-.936,.402),stairPoint(b,-.936,.402),.102,0xb1a897,.232)
   }
  }
 }
 // 619~623초와 @180,-156 N0. 39번 밝은 블록에서 돌을 등진 목재 의자 셋과 짙은 금속 받침.
 for(const u of [4.121,11.787,19.321]){
  const b=14.844-.023*u,h=level(...q(u,b))+.117-k.y0
  for(const d of [-.788,.788]){
   for(const t of [-.213,.19])box(u+d,b+t,h-.055,.053,.459,.067,0x37352c)
   plainBeam(pt(u+d,b-.199,h+.36),pt(u+d,b-.295,h+.906),.063,0x3b3229)
   plainBeam(pt(u+d,b-.222,h+.612),pt(u+d,b+.146,h+.612),.036,0x3d342d)
   plainBeam(pt(u+d,b+.146,h+.612),pt(u+d,b+.187,h+.414),.042,0x3d342d)
   box(u+d,b,h+.355,.072,.055,.511,0x39342c)
  }
  for(let j=0;j<4;j++)box(u,b-.172+.121*j,h+.408,1.847,.052,.108,j%2?0x85533d:0x83563e)
  for(let j=0;j<2;j++)box(u,b-.241-.032*j,h+.577+.147*j,1.817,.133,.049,j?0x8f5032:0x875036)
  stacked.wall(rect(u-.925,u+.925,b+.234,b-.307),k.y0+h-.04,k.y0+h+.932)
 }
 const eastSteps=[]
 for(let i=0;i<12;i++){
  const t=lerp(-39.7,-35.249,i/12),b=t+4.451/12
  eastSteps.push([rect(t,b+.002,6.735,4.117),20.206+i*.132-k.y0])
 }
 cutSteps(k,eastSteps,0xb76855,0x995746)
 const dark=0x363936
 for(const [a,b]of [[-12.22,4.043],[6.832,12.348]]){
  // 양쪽 검은 줄난간은 계단 폭을 가로지르지 않는다.
  stacked.wall(rect(-35.168,-35.036,b,a),20.584,22.688)
  const n=Math.round((b-a)/1.885)
  for(let i=0;i<=n;i++){
   const v=lerp(a,b,i/n),x=-35.102,y=level(...q(x,v))-k.y0
   box(x,v,y-.25,.081,1.202,.084,dark)
   box(x,v,y+.922,.098,.048,.099,0x303335)
   if(i<n){
    const V=lerp(a,b,(i+1)/n),Y=level(...q(x,V))-k.y0
    for(const h of [.529,.829]){
     const m=pt(x,(v+V)/2,(y+Y)/2+h-.05)
     plainBeam(pt(x,v,y+h),m,.023,0x686d69)
     plainBeam(m,pt(x,V,Y+h),.023,0x686d69)
    }
   }
  }
 }
 // N0·N3의 어긋나게 놓인 자연석 사이로 얕은 풀과 관목이 비친다.
 // 돌마다 구를 비좁게 변형하지 않고 낮고 모가 난 한 형상을 모든 돌에 공유한다.
 const bankRock=new T.DodecahedronGeometry(.543,0)
 const palette=[0x81796c,0x989182,0x887f72,0xaaa08a,0x8e8a7f,0x787c70]
 function rockBank(l,t,v,d,rows,cols){
  for(let i=0;i<rows;i++){
   const n=cols+[0,2,-1,1][i%4],w=(t-l)/n
   for(let j=0;j<n;j++){
    const phase=13.123*j-17.438*i+l*9.37
    const u=l+(j+.514+.079*Math.sin(phase))*w,b=lerp(v,d,(i+.49+.115*Math.cos(phase))/rows)
    const [x,z]=q(u,b),h=level(x,z)-k.y0
    const rise=.31+.131*Math.sin(phase*.6)**2
    const depth=(d-v)/rows
    const c=palette[(i*41+j*19+Math.floor(l*7))%palette.length]
    k.part(x,z,h-.176,w*(1.064+.087*Math.cos(phase)),rise,depth*1.181,c,r+.274*Math.sin(phase),bankRock)
    if((i*19+j*23)%4<2){
     const [a,b1]=q(u+.215*w,b-.223*depth)
     const dy=level(a,b1)-k.y0
     k.part(a,b1,dy+.069,.166+.088*Math.sin(phase*.41)**2,.145,.187,j%2?0x738245:0x607c36,r,ball)
    }
   }
  }
 }
 rockBank(8.082,13.927,4.361,5.534,4,9)
 rockBank(24.765,28.31,8.547,13.776,8,5)
 for(const [l,t]of [[.43,8.083],[14.231,30.48]]){
  const p=rect(l,t,-.878,-1.23),w=(t-l)/2
  stacked.wall(p,k.y0+first-1.169,k.y0+deck+1.053)
  k.mass(p,first-1.094,deck,'cnArt/blank',{...base,roof:ivory})
  wall(p,0,-w,w,first-.518,deck-.061,[],brick,.145)
  const n=Math.ceil((t-l)/1.472)
  for(let i=0;i<=n;i++)box(lerp(l,t,i/n),-1.093,deck,.051,1.074,.056,trim)
  for(const y of [.496,.724,1.034])box((t+l)/2,-1.093,deck+y,t-l,.054,.069,trim)
 }
 // 유리문 앞 줄눈과 촬영 영상에서 확인한 필로티의 흰 조명. 증축부 벽을 지나지 않는다.
 function joint(x,u,v,d,h=deck){
  for(let i=x+.921;i<u;i+=.921)box(i,(v+d)/2,h+.001,.012,.006,v-d,0x98948b)
  for(let i=v-.926;i>d;i-=.926)box((x+u)/2,i,h+.001,u-x,.006,.013,0x98978f)
 }
 joint(8.119,14.19,1.117,-1.073)
 joint(8.119,10.587,4.121,1.117)
 joint(6.741,29.71,8.53,5.541,first)
 joint(14.19,29.71,5.541,4.374,first)
 joint(14.19,18.481,4.374,1.117,first)
 joint(-7.8,27.114,-2.591,-6.496)
 joint(15.08,27.123,-6.499,-10.584)
 joint(15.08,24.7,-10.586,-12.325)
 for(const [v,l,t]of [[-2.89,-7.207,30.55],[-5.995,-7.211,30.488],[-10.106,15.206,27.173],[-12.943,15.174,21.817]]){
  box((l+t)/2,v,ceil-.09,t-l,.107,.104,0x99978a)
  for(let x=l+1.503;x<t-.839;x+=3.701){
   box(x,v,ceil-.109,1.271,.089,.356,0xdbdbce)
   box(x,v,ceil-.132,1.17,.028,.281,0xf5f2dc)
  }
 }
 for(let i=0;i<=43;i++){
  const x=-7.387+i*.869,d=x<7.18?-6.401:x<14.98?-6.618:x<21.96?-13.175:x<27.066?-13.169:-10.62
  box(x,(d-2.172)/2,ceil-.027,.019,.036,-2.172-d,0x989993)
 }
 // 서쪽에서 들어온 유도블록은 X2의 안쪽을 지나 X3 앞에서 비스듬히 꺾여 동쪽 유리문에 닿는다.
 const guidePath=[[32.561,-7.638,landing],[30.812,-7.638,landing],[27.128,-7.638,deck],[21.929,-7.638,deck],[15.403,-3.813,deck],[-5.494,-3.813,deck],[-5.494,-5.365,deck]]
 for(let i=1;i<guidePath.length;i++){
  const [x,v,h]=guidePath[i-1],[u,d,y]=guidePath[i],len=Math.hypot(u-x,d-v)
  function along(t,l,b){return pt(lerp(x,u,t)-(d-v)*l/len,lerp(v,d,t)+(u-x)*l/len,lerp(h,y,t)+b)}
  plainBeam(along(0,0,.013),along(1,0,.013),.018,0xd8aa43,.311)
  for(const l of [-.108,-.036,.036,.108])plainBeam(along(0,l,.024),along(1,l,.024),.007,0xe4b954,.03)
 }
 for(const x of doors)for(const d of [-.299,0,.299]){
  box(x+d,-5.233,deck+.017,.287,.011,.298,0xdaab41)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)box(x+d+i*.079,-5.233+j*.079,deck+.026,.037,.009,.037,0xeabd64,pole)
 }
 land.extra.push(()=>{
  const lot=[q(7.097,-14.574),q(15.031,-14.574),q(15.031,-12.737),q(24.738,-12.737),q(24.738,-15.089),q(27.169,-15.089),q(27.169,-18.491),q(30.833,-18.491),q(30.833,-23.34),q(7.097,-23.34)]
  const court=rect(30.832,35.296,-1.445,-18.802)
  // H058·064N. 뒤쪽 수거함 앞은 차로를 넓히는 부분에서 가늘어지고 턱 아래로 바탕이 드러나지 않는다.
  const lip=x=>-21.479-.693*clamp((x+25.811)/4.682,0,1)
  const behind=[q(-31.127,-20.828),q(7.092,-20.828),...[7.092,-21.129,-25.811,-31.127].map(x=>q(x,lip(x)))]
  const rim=(x,v)=>{
   const [X,Z]=q(x,v)
   return [X,level(X,Z)+.079,Z]
  }
  for(const [a,b] of [[-31.127,-25.811],[-25.811,-21.129],[-21.129,7.092]]){
   const n=Math.ceil((b-a)/.94)
   for(let i=0;i<n;i++){
    const x=lerp(a,b,i/n),u=lerp(a,b,(i+1)/n)
    plainBeam(rim(x,lip(x)+.021),rim(u,lip(u)+.021),.168,0xacaa9f,.052)
   }
  }
  plainBeam(rim(-31.099,-20.826),rim(-31.099,lip(-31.099)),.167,0xacaa9f,.058)
  asphaltPatch(lot)
  paving(court,0xc6bfb3,.165)
  paving(behind,0xc2c0b7,.164)
  // 차도와 접하는 세 면의 높이는 makePavement에서 잘라 낸 실제 바닥으로 계산한다.
  const lines=[]
  for(const [x,w,n] of [[8.574,2.5,2],[16.076,2.5,2],[22.766,3.5,1]]){
   for(let j=0;j<=n;j++)lines.push([q(x+j*w,-15.427),q(x+j*w,-20.431)])
   for(const d of [-15.43,-20.432])lines.push([q(x,d),q(x+w*n,d)])
   for(let j=0;j<n;j++)for(const l of [-.746,.746]){
    const u=x+w*(j+.5)+l
    const [X,Z]=q(u,-16.156),y=level(X,Z)
    part(X,y+.128,Z,.601,.153,.154,0x403b38,r,plain)
    part(X,y+.246,Z,.166,.037,.164,0xc3a26a,r,plain)
   }
  }
  seams(lines,.103,.164,0xf3efe6)
  const grid=[]
  for(let x=-30.846;x<7.076;x+=.914)grid.push([q(x,-20.871),q(x,lip(x)+.013)])
  for(const d of [-21.284,-21.744])grid.push([q(d> -21.5?-31.055:-23.904,d),q(7.05,d)])
  seams(grid,.017,.177,0x8c9088)
 })
}
// 골프연습장. 대장 일반철골 2층 13.75m, 공간정보의 돌출부와 항공의 흰 지붕, 네이버 2024.6.
// 남쪽 기단과 동쪽 열린 계단은 보수 당시 형상이다. 보수 후 창 수·실제 문 위치는 추정이다.
designs[19]=k=>{
 k.posts??=[]
 k=painted(k)
 const e=k.edge(0),M=-.915,back=-6.848,foot=10.884-k.y0
 const q=(s,o)=>e.at(M-s,back-o)
 const P=(s,o,h)=>{const [x,z]=q(s,o);return [x,k.y0+h,z]}
 const put=(s,o,h,w,H,d,c,g=plain)=>k.box(0,M-s,back-o,h,w,H,d,c,g)
 const tie=(A,B,w,c,d=w)=>plainBeam(P(...A),P(...B),w,c,d)
 // 2024-10호 건축 시방 1장. 하부 소층 30.54㎡ 위에 두 타석층(각 175.8㎡)이 올라간다.
 // 건축물대장의 높이 13.75m와 두 타석층을 유지하고 하부의 기단과 옹벽을 따로 표현한다.
 const cap=13.75,landing=foot+4.183,roof=foot+8.443
 const block={autoRoof:false,cope:null,roof:0xb6bbc0}
 const inset=k.notch(0,-11.25,11.25,4.176)
 k.mass(k.p,0,landing-.237,'gray/blank',block)
 k.mass(inset,landing-.237,cap-.186,{all:'gray/blank',1:'smoke/blank',2:'smoke/blank',3:'smoke/blank'},block)
 golfTee(k,q,put,tie,M,back,landing,roof,cap)
 // W103N·H014N의 작은 아래창과 공사 문서의 PW1~6 창호표. 하부는 PW6, 긴 서쪽은 PW1로 추정.
 const cladding=facingPanels(0xb5bac1,7.771,.643,0x737985)
 const west=facingPanels(0x9099a4,2.961,.674,0x565f6a)
 const front=-.804,frame=0xd6d8d2
 function panes(j,a,b,patterns,skin,o=.242){
  const cuts=patterns.map(([u,h,w,H])=>[u-w/2,u+w/2,h,h+H])
  bays(k,j,a,b,foot+.347,cap-.174,cuts,skin,{o,depth:.144,div:1})
  for(const [u,h,w,H,n]of patterns){
   const off=o+.016
   for(let i=0;i<=n;i++){
    const x=u-w/2+i*w/n
    k.box(j,x,off,h-.014,i&&i<n?.059:.068,H+.034,.083,frame)
    if(i&&i<n)k.box(j,x-.038,off-.022,h,.018,H,.046,0x717578)
   }
   for(const y of [h-.026,h+H-.018])k.box(j,u,off,y,w+.085,.057,.094,frame)
   k.box(j,u,off+.019,h-.074,w+.126,.044,.262,0xc4c3b8)
   if(H>2)for(const y of [h+.582,h+1.966])k.box(j,u,off,y,w,.052,.082,frame)
   for(const x of [u-w/2-.023,u+w/2+.023])k.box(j,x,off-.064,h-.106,.028,H+.143,.199,0x7a8289)
  }
 }
 const windows=[]
 for(const u of [-1.996,1.924]){
  windows.push([u,foot+1.987,.9,.9,2],[u,landing+1.583,2.4,1,2])
 }
 windows.push([-1.996,roof+1.748,2.1,1,2])
 panes(4,-3.742,3.747,windows,cladding,.295)
 panes(6,-3.931,3.912,[[.197,landing+1.463,5.4,1,6],[.197,roof+1.528,5.4,1,6]],west)
 panes(1,-3.37,3.373,[[.896,landing+1.46,2.4,1,2],[.937,roof+1.413,2.4,1,2]],west)
 panes(7,-3.365,3.39,[[.854,landing+1.838,2.1,.55,3]],west)
 for(const j of [3,5])panes(j,-1.35,1.35,[[.127,j===3?roof+.626:landing+.689,.9,2.7,1]],cladding,.166)
 // 모서리 합판과 일곱 줄의 수평 이음부. 오른쪽 작은 통풍구와 흰 실리콘 테두리.
 for(let i=0;i<20;i++){
  const h=foot+.387+.643*i
  const spans=[[-3.69,3.69]]
  for(const [s,y,w,H]of windows)if(h>=y-.075&&h<y+H+.058){
   const t=spans.findIndex(([a,b])=>s>a&&s<b),[a,b]=spans[t]
   spans.splice(t,1,[a,s-w/2-.022],[s+w/2+.022,b])
  }
  for(const [a,b]of spans)k.box(4,(a+b)/2,.305,h,b-a,.025,.02,0x71747b)
 }
 for(const u of [-2.826,2.787]){
  const h=foot+2.603
  k.box(4,u,.325,h,.281,.246,.069,0x383b39)
  for(let i=0;i<4;i++)k.box(4,u,.373,h+.041+i*.045,.225,.018,.036,0x545b5b)
  for(const s of [u-.147,u+.147])k.box(4,s,.364,h-.029,.043,.314,.085,0xd2d4d2)
  for(const y of [h-.012,h+.249])k.box(4,u,.372,y,.314,.031,.087,0xd2d4d2)
 }
 for(const j of [1,2,3,4,5,6,7]){
  const L=E(k,j),o=j===4?.174:.088
  k.box(j,0,o,foot-.561,L*2+.051,.919,.248,0xc8c8bf)
  k.box(j,0,o+.091,foot+.327,L*2+.06,.044,.181,0xdfdfd6)
  for(const v of [-1,1])k.box(j,v*(L-.044),o+.126,foot+.343,.093,cap-foot-.471,.103,0x899098)
 }
 // 내역 41㎡의 세로골 금속판. 수목으로 가리는 서쪽 면의 문양 범위는 추정.
 for(let i=0;i<56;i++){
  const x=-3.299+i*.118
  k.box(7,x,.261,foot+.392,.06,5.903,.031,i%4===1?0x7b8492:0x838c97)
 }
 // 동측 출입문의 위치는 기존 자료의 가정이다. 층참의 2개 철문과 구분한다.
 k.door(1,1.716,.319,{w:1.789,h:2.466,y:foot+.044,approach:3.529,canopy:.72,path:0,trim:0x657178})
 k.box(1,1.716,.781,foot+.009,2.493,.064,1.188,0xaea998)
 // 금속 지붕과 돌출부. 상판 100mm, 뒤쪽 22.5m의 캐노피와 처마 홈통.
 put(M,-3.485,cap-.189,23.543,.102,7.276,0xd6d7d6)
 put(front,1.348,cap-.156,7.753,.107,2.602,0xc9cbca)
 for(let i=0;i<=39;i++)put(-12.592+.598*i,-3.516,cap-.093,.043,.076,7.195,0xacb3b5)
 for(let i=0;i<=12;i++)put(-4.389+.597*i,1.358,cap-.056,.054,.051,2.631,0xb1b7b8)
 for(const s of [-12.604,10.803])put(s,-3.483,cap-.397,.15,.397,7.338,0x8e979c)
 put(M,back-.283,cap-.367,23.551,.293,.169,0x9da4a1)
 put(M,-.027,cap-.331,23.425,.294,.179,0xbdc3c1)
 // 사다리 폭 400, 선홈통 100과 상자홈통 250각 여섯 곳. 실제 종단과 사다리 위치는 추정.
 for(const u of [9.861,10.261]){
  put(u,.366,foot-.369,.052,14,.052,0x697575)
  for(let i=0;i<8;i++)put(u,.305,foot+.107+1.867*i,.074,.054,.174,0xadb2ae)
 }
 for(let i=0;i<=44;i++)put(10.061,.367,foot+.019+i*.306,.422,.037,.041,0x8d999c)
 for(const [u,v,top] of [[-4.464,2.976,cap-.164],[2.866,2.98,cap-.164],[-12.883,-6.361,cap-.461],[11.066,-6.362,cap-.431],[10.575,.246,cap-.217],[-12.829,-.326,cap-.217]]){
  const h=top-foot
  put(u,v,foot-.086,.102,h,.102,0x899398,pole)
  for(let i=0;i<6;i++)put(u,v,foot+.338+2.364*i,.151,.046,.151,0x626a72,pole)
  put(u,v,top-.247,.25,.25,.25,0x969e9f)
  put(u,v,top-.037,.293,.052,.293,0x747d83)
  put(u,v,foot-.096,.173,.197,.176,0x515955,pole)
 }
 bays(k,2,-4.022,4.024,foot+.233,cap-.165,[],facingPanels(0xbebfbe,3.875,.673,0x82898b),{o:.196,depth:.109})
 // H014N·W103N. 파란 상부 보와 콘크리트 보, 앞쪽 오름과 뒤쪽 되돌이가 한 칸 안에 있다.
 // 하부는 아래 긴 오름 한 줄과 앞쪽 통로, 상부는 오름과 되돌이 두 줄이다.
 golfStair(k,q,put,tie,foot,landing,roof,cap)
 // 타석 건물과 독립된 녹색 각형 트러스와 북쪽 그물
 rangeNet(k,q,put,tie)
 golfAccess(k,q,put,tie,foot)
}
// 춘교지리 06.3/12·13의 낮은 칸막이와 반사경, 공 바구니. 타석 수·거리와 현재 장비는 추정.
function golfTee(k,q,put,tie,center,back,landing,roof,cap){
 const steel=0x526562,green=0x246040,gutter=0x728589
 const w=22.5,pitch=w/6,first=center-w/2,last=center+w/2,d=183/(2*w)
 const half=back+d/2
 const sills=[landing,roof]
 for(const y of sills){
  put(center,half,y-.242,w+.095,.23,d+.195,0xb9bfb5)
  put(center,half,y-.012,w,.012,d,green)
  put(center,back-.087,y-.361,w+.095,.31,.212,steel)
  for(const side of [-.071,.07])put(center,back-.089+side,y-.072,w+.098,.082,.026,gutter)
  // 트렌치 폭 300. 타석 앞 집수와 배수 홈은 아래층 바닥에 둔다.
  if(y===landing){
   put(center,back-.274,y-.186,22.6,.15,.3,0x485452)
   for(const v of [-.14,.135])put(center,back-.274+v,y-.064,22.604,.046,.031,0x8a9291)
   for(let i=0;i<=225;i++)put(center-11.24+i*.1,back-.274,y-.047,.025,.024,.259,0x888e8b)
  }
  for(let i=0;i<6;i++){
   const x=first+(i+.5)*pitch
   put(x,back+1.643,y+.002,2.751,.026,2.471,0x2f7852)
   put(x+.926,back+1.643,y+.028,.709,.014,2.413,0x338559)
   put(x+.923,back+1.827,y+.038,.038,.051,.038,0x374538,pole)
   put(x+.923,back+1.827,y+.09,.021,.021,.021,0xeeeedd,ball)
   put(x,back+4.145,y+.143,pitch-.067,.166,.114,0x4c5d5b)
   put(x,back+4.088,y+.893,.226,.158,.057,0xdddcd5)
   for(const j of [-.05,.05])put(x+j,back+4.052,y+.914,.054,.063,.015,0x596060)
   const a=x-1.69,v=back+1.096
   put(a,v,y+.007,.141,.619,1.963,0xedeee7)
   for(const t of [0,.6])put(a,v,y+.029+t,.168,.043,2.022,steel)
   for(const t of [-.979,-.137,.984])put(a,v+t,y+.022,.162,.64,.045,steel)
   // 2개의 둥근 반사경. 타석 안쪽과 바깥쪽을 향한 스테인리스 거치대.
   for(const t of [-.498,.609]){
    put(a,v+t,y+.603,.037,.415,.042,steel)
    put(a,v+t,y+.99,.046,.307,.307,0x354040,ball)
    put(a+.016,v+t,y+1.006,.041,.274,.273,t>0?0xa9b9bc:0x6c8183,ball)
   }
   const sx=a+.381,bz=v+.181
   put(sx,bz,y+.074,.365,.41,.814,0xd1d2c6)
   put(sx,bz,y+.485,.386,.043,.862,0x3d4949)
   for(const t of [-.334,.334]){
    put(sx,bz+t,y+.022,.324,.066,.113,0x3b4648)
    put(sx,bz+t,y+.071,.389,.279,.14,0x556262)
   }
   for(let j=0;j<5;j++)put(sx+.186,bz,y+.126+.029*j,.016,.012,.535,0x405050)
   for(let j=0;j<11;j++)for(let r=0;r<3;r++)put(sx+(r-1)*.066,bz+(j-5)*.069,y+.537+(j%3)*.004,.022,.022,.022,0xf2f3ed,ball)
   // 35W 직부등 6개, 배전함은 각 층 끝. 조명의 방향과 간격은 추정.
   if(i%2===0){
    const ceiling=(y===landing?roof-.24:cap-.203)
    put(x,half,ceiling-.076,.367,.092,.368,0x9daba9,pole)
    put(x,half,ceiling-.126,.304,.069,.306,0xf1efe0,pole)
   }
  }
  put(last-.641,back+4.019,y+.891,.592,.801,.281,0xb7bebb)
  put(last-.468,back+3.862,y+1.141,.054,.189,.041,steel)
 }
 for(let i=0;i<=6;i++){
  const x=first+pitch*i
  put(x,back+.025,landing-.189,.113,cap-landing-.079,.156,0x4a6062)
  for(const u of [-.103,.103])put(x+u,back+.025,landing-.19,.033,cap-landing-.079,.242,0x546767)
  for(const h of sills){
   put(x,back+.023,h,.34,.156,.329,0x778b88)
   put(x,half,(h===landing?roof:cap)-.398,.174,.172,d,0x526268)
  }
  tie([x,back+.029,cap-1.011],[x,back-1.151,cap-.345],.061,0x849693)
 }
 // 너비 1200의 캐노피와 북면을 향한 250W 이하 투광등.
 put(center,back-.602,cap-.219,w,.107,1.2,0xc3cfca)
 put(center,back-1.174,cap-.369,w+.018,.25,.074,0x8b9997)
 put(center,back-1.247,cap-.451,23,.128,.167,gutter)
 for(let i=0;i<6;i++){
  const x=first+pitch*(i+.5)
  put(x,back-1.018,cap-.685,.087,.514,.075,steel)
  tie([x-.241,back-1.073,cap-.718],[x+.241,back-1.073,cap-.718],.333,0x485960,.231)
  put(x,back-1.201,cap-.856,.423,.256,.051,0xced8d6)
  for(let j=0;j<4;j++)put(x-.139+.092*j,back-1.236,cap-.823,.071,.186,.021,0xf7f2d4)
 }
}
// 상부 문 두 곳은 2024 보수 내역의 SD1. 문 중심과 층고, 중간 참의 길이는 거리 사진을 기준으로 추정.
function golfStair(k,q,put,tie,foot,landing,roof,cap){
 const concrete=0xbdbab3,blue=0x245689,steel=0xb6b7aa
 const rect=(l,r,s,t)=>[q(l,s),q(r,s),q(r,t),q(l,t)]
 const barrier=(l,r,s,t,h,high,grade)=>stacked.wall(rect(l,r,s,t),k.y0+h,k.y0+high,grade)
 const east=-12.329,mid=-10.687,west=-6.529,end=-4.51,back=.107,front=2.553
 function deck(l,r,s,t,h,depth,tint=concrete){
  put((l+r)/2,(s+t)/2,h-depth,r-l,depth,t-s,tint)
  stacked.deck(rect(l-.0004,r+.0004,s-.0004,t+.0004),k.y0+h,depth)
 }
 deck(-12.569,end,back-.13,front+.091,foot,.465)
 // 출입구 밖의 기단과 배수관. 사진에 보이는 짧은 관은 긴 선홈통과 별도다.
 put(-8.444,2.645,foot-.639,7.938,1.125,.207,0xd9d9ce)
 put(-8.443,2.646,foot+.485,7.975,.047,.236,0xbdbdb5)
 barrier(-12.479,end,2.504,2.796,foot-.639,foot+.532)
 put(-9.029,2.814,foot-.238,.073,.592,.074,0x626567,pole)
 put(-9.029,2.785,foot+.291,.099,.088,.178,0x4d5553)
 for(const u of [-12.298,-6.018]){
  put(u,2.663,foot-.372,.268,landing-foot+.323,.262,0xbcb9ad)
  put(u,2.666,landing-.051,.177,roof-landing+.066,.198,blue)
  // 위층의 차양을 받치는 청색 각관과 삼각 보강재
  put(u,2.667,roof,.179,cap-roof-.338,.195,blue)
  tie([u,2.614,cap-1.434],[u,1.738,cap-.707],.071,0x597890)
  put(u,1.289,cap-.649,.237,.198,3.138,blue)
  barrier(u-.154,u+.154,2.482,2.781,foot-.231,cap-.291)
 }
 put(-5.278,2.617,foot+.252,1.51,landing-foot-.553,.256,0xb5b7bf)
 for(let i=0;i<5;i++)put(-5.278,2.756,foot+.445+i*.643,1.511,.027,.038,0x777981)
 barrier(-6.071,end,2.47,2.793,foot+.243,landing)
 for(const y of [landing,roof]){
  const u=-5.662,top=y===roof
  // 1.4×2.1m 철문. 턱을 포함해 참을 지나는 보행 높이와 맞춘다.
  put(u,.184,y+.012,1.4,2.1,.095,0x696f71)
  for(const s of [-1,1]){
   put(u+s*.35,.242,y+.031,.674,2.058,.039,0xa7abaa)
   put(u+s*.72,.236,y,.071,2.151,.175,0x898d8b)
   put(u+s*.105,.288,y+.893,.054,.239,.053,0x4a5354)
   put(u+s*.105,.327,y+.951,.034,.173,.035,0xc7cdcb)
   for(const h of [.507,1.707])put(u+s*.69,.305,y+h,.037,.138,.058,0x666a68)
  }
  put(u,.232,y+2.103,1.512,.076,.169,0x858786)
  put(u,.29,y+.003,1.49,.034,.275,0x999a8f)
  barrier(west,end,back-.19,.262,y,y+2.22)
  put(-8.45,2.685,y-.403,7.996,.381,.266,top?blue:0xb3b0a6)
  put(-8.45,2.69,y-.028,8.034,.044,.289,top?0x4878a1:0xd3d1bf)
  if(top){
   deck(west,end,back,front,y,.228,0xabb7bd)
   deck(east,west,1.334,front,y,.191,0xabb7bd)
   put(-8.42,1.962,y-.251,7.837,.069,1.274,blue)
   for(let i=0;i<14;i++)put(east+.537*i,1.962,y-.273,.043,.044,1.262,0x63829a)
  }else{
   deck(west,end,back,front,y,.217)
   // N0 확대. 낮은 천장 앞의 긴 수평보 뒤로 난간이 한 방향으로 내려간다.
   deck(east,west,1.364,front,y,.197)
   for(let i=0;i<19;i++)put(-12.225+i*.299,1.957,y-.218,.013,.025,1.164,0x8e8d82)
   for(let i=0;i<5;i++)put(-9.417,1.381+i*.281,y-.218,5.792,.021,.014,0x8b8d87)
   // 계단 아랫쪽의 은회색 판재와 긴 이음부. 상단은 계단 기울기까지 올리고 앞쪽 통로를 남긴다.
   const side=-7.571,wall=-4.568,endH=u=>Math.min(y-.227,foot+(landing-foot)*(u+11.894)/(west+11.894)-.179)
   for(let j=0;j<18;j++){
    const l=lerp(side,wall,j/18),r=lerp(side,wall,(j+1)/18)
    put((l+r)/2,.739,foot-.026,r-l,endH(l)-foot+.047,1.155,0xafb1b1)
    barrier(l,r,.153,1.339,foot-.026,endH(l)+.021)
   }
   for(let i=1;i<=5;i++){
    const h=foot+i*.666,l=Math.max(side,-11.894+(h-foot+.248)*(west+11.894)/(landing-foot))
    put((l+wall)/2,1.324,h,wall-l,.026,.037,0x7e807c)
   }
  }
 }
 // 최상층 계단 위 반투명 지붕. 골판의 줄과 실제 구조를 따로 둔다.
 put(-8.546,1.362,cap-.473,7.931,.117,3.012,0xd9e0db)
 put(-8.546,2.842,cap-.597,8.042,.204,.189,blue)
 for(let i=0;i<16;i++)put(-12.351+i*.503,1.367,cap-.547,.048,.082,2.845,0x84959a)
 const bars=[.217,.453,.685,.921]
 function hand(a,b,v,h,t){
  const [x,z]=q(a,v),[X,Z]=q(b,v),m=(t-h)/(b-a)**2
  barrier(Math.min(a,b)-.02,Math.max(a,b)+.02,v-.068,v+.068,h-.218,h+.973,{x,z,sx:(X-x)*m,sz:(Z-z)*m})
  const count=Math.ceil(Math.abs(b-a)/1.181)
  for(let i=0;i<=count;i++)put(lerp(a,b,i/count),v,lerp(h,t,i/count)-.143,.044,1.088,.045,steel)
  for(const y of bars)tie([a,v,h+y],[b,v,t+y],y===bars[3]?.047:.032,steel)
 }
 function turn(h){
  deck(east,mid,back,front,h,.186)
  hand(east+.05,mid,front-.05,h,h)
  for(const v of [back+.05,1.322,front-.05])put(east+.052,v,h,.045,.937,.044,steel)
  for(const y of bars)tie([east+.052,back,h+y],[east+.052,front-.044,h+y],.04,steel)
  barrier(east-.024,east+.138,back,front,h-.054,h+.956)
 }
 // 19 N0와 W103N의 하단은 동쪽에서 바로 올라오는 긴 한 줄이다.
 // 위층에서만 앞·뒤 두 줄이 포개진다. 보행층과 난간, 허리보를 같이 기울인다.
 const half=(landing+roof)*.5
 turn(half)
 for(const [lo,hi,n,start,to,v]of [
  [foot,landing,22,-11.894,west,.712],
  [landing,half,14,west,mid,1.945],
  [half,roof,14,mid,west,.707]
 ]){
  const step=(to-start)/n,dy=(hi-lo)/n
  for(let j=0;j<n;j++){
   const a=start+j*step,b=a+step,h=lo+(j+1)*dy
   deck(Math.min(a,b),Math.max(a,b),v-.61,v+.61,h,.188)
   put(a+.13*step,v,h-.027,.065,.029,1.207,0xd9d5c6)
   put(a+.28*step,v,h+.001,.018,.006,1.2,0x918f83)
  }
  tie([start,v,lo-.122],[to,v,hi-.122],.157,0xa6a497,1.214)
  for(const side of [-.575,.575])hand(start,to,v+side,lo+dy*.66,hi)
 }
 hand(west,end-.097,front-.042,landing,landing)
 hand(east+.078,mid,front-.042,landing,landing)
 for(const z of [1.409,front-.042])put(east+.073,z,landing,.045,.94,.047,steel)
 for(const h of bars)tie([east+.073,1.407,landing+h],[east+.073,front-.04,landing+h],.039,steel)
 barrier(east-.033,east+.142,1.372,front,landing-.04,landing+.956)
 hand(east+.041,end-.079,front-.042,roof,roof)
 hand(east+.041,west,1.394,roof,roof)
 for(const v of [1.379,front-.042])put(east+.043,v,roof,.042,.932,.042,steel)
 for(const h of bars)tie([east+.043,1.379,roof+h],[east+.043,front-.04,roof+h],.038,steel)
 barrier(east-.022,east+.127,1.326,front,roof-.054,roof+.954)
}
// 외곽에서 희미하게 식별되는 윗선과 I068N의 기둥, 항공의 가로 4줄. 역광에 가린 안쪽 처짐은 추정.
function rangeNet(k,q,put,tie){
 const lo=-13.038,hi=11.19,near=-6.967,far=-31.755,steel=0x32754e
 const line=[near,-12.779,-18.246,-23.138,-26.982,far]
 // 06.3/12·13의 평탄한 첫 타석 앞과 수목 사이의 회색 낮은 옹벽.
 // 타석 잔디 183㎡와 외부 잔디 310㎡를 구분하고 기울어진 뒷숲은 그대로 남긴다.
 const mid=(lo+hi)/2,insideW=22.5,edge=near-.351,last=edge-310/insideW
 const y0=15.067-k.y0,base=v=>y0-.194+.019*(edge-v)
 // H017N·W105N 두 방향에서 같은 지붕 모서리와 첫 두 철관의 머리를 대조했다.
 // 동쪽 맨 앞 철관은 지붕보다 약 2.5m 높다. 자재 면적에는 상부와 여유분도 있어 높이로 환산하지 않는다.
 const peak=v=>26.823-k.y0+.046*(near-v)
 const ground=(u,v)=>level(...q(u,v))-k.y0
 const fence=(a,b,c,d)=>[q(a,c),q(b,c),q(b,d),q(a,d)]
 const field=fence(lo-.066,hi+.066,near+.009,far-.021)
 // 06.3/12 측면 콘크리트 띠와 옹벽. 타석 뒤 언덕의 실제 굴곡은 추정.
 const sides=[lo+.089,hi-.089],len=near-far
 for(const s of sides){
  for(let i=0;i<19;i++){
   const a=lerp(near,far,i/19),b=lerp(near,far,(i+1)/19),v=(a+b)/2
   const low=Math.min(ground(s,a),ground(s,b),base(v))-.304
   put(s,v,low,.292,base(v)+.312-low,a-b+.006,0xa2a99e)
   tie([s,a,base(a)+.334],[s,b,base(b)+.334],.116,0xb7bcb7,.363)
   if(i%2===0)put(s+(s<0?-.165:.165),v,base(v)-.121,.047,.096,.138,0x707770)
  }
 }
 const floor=[q(lo,near),q(hi,near),q(hi,far),q(lo,far)]
 const [fx,fz]=q(mid,near),[tx,tz]=q(mid,far),rise=(base(far)-base(near))/len**2
 stacked.deck(floor,k.y0+base(near),.165,{x:fx,z:fz,sx:(tx-fx)*rise,sz:(tz-fz)*rise})
 const turfFrom=(u,w,a,b,t,c)=>tie([u,a,base(a)-t/2],[u,b,base(b)-t/2],t,c,w)
 tie([mid,near,base(near)-.166],[mid,far,base(far)-.166],.278,0x425f51,hi-lo-.074)
 const strip=insideW/15
 for(let i=0;i<15;i++){
  const u=mid-insideW/2+(i+.5)*strip
  turfFrom(u,strip+.0002,edge,last,.021,i%2?0x367d5a:0x357856)
 }
 turfFrom(mid,insideW,last,far+.114,.025,0x38634e)
 for(const u of [mid-insideW/2,mid+insideW/2])tie([u,edge,base(edge)+.019],[u,far,base(far)+.019],.044,0x688776,.061)
 // 중앙 기둥이 없는 철망. 녹색 관 4본씩 한 묶음인 각 트러스를 세운다.
 for(const [s,cor] of [[lo,-1],[hi,1]]){
  for(const z of [near+.353,line[2],far+.03]){
   const u=s+.584*cor,v=z>near?-5.931:z,bot=ground(u,v),H=peak(v)+.196
   const quad=[[u-.619,v-.66],[u+.619,v-.66],[u+.619,v+.66],[u-.619,v+.66]]
   for(const [a,b]of quad){
    const low=ground(a,b)
    put(a,b,low-.272,.203,H-low+.272,.203,steel,pole)
    put(a,b,low-.311,.373,.422,.369,0x7b8a78)
    put(a,b,H-.306,.257,.114,.257,0x4b8163,pole)
    k.posts.push([...q(a,b),.187])
   }
   const n=Math.ceil((H-bot)/1.519)
   for(let i=0;i<n;i++)for(let k=0;k<4;k++){
    const a=quad[k],b=quad[(k+1)%4],h=lerp(bot,H,i/n),t=lerp(bot,H,(i+1)/n)
    tie([...(i%2?a:b),h],[...(i%2?b:a),t],.055,0x5e876d)
    if(i===0||i%3===2||i===n-1)tie([...a,t],[...b,t],.052,0x477254)
   }
  }
  for(const h of [0,-.7]){
   tie([s,near,peak(near)+h],[s,far,peak(far)+h],.147,steel)
  }
  for(let i=0;i<28;i++){
   const a=lerp(near,far,i/28),b=lerp(near,far,(i+1)/28)
   tie([s,a,peak(a)-(i%2?.69:0)],[s,b,peak(b)-(i%2?0:.69)],.063,0x507d69)
  }
  solid.push(['연습장 옆 그물',0,fence(s-.131,s+.131,near+.137,far-.294),[]])
 }
 solid.push(['연습장 끝 그물',0,fence(lo-.14,hi+.147,far+.117,far-.121),[]])
 const pos=[],uv=[],ix=[]
 function sheet(width,height,nu,nv,fn){
  const start=pos.length/3
  for(let a=0;a<=nu;a++)for(let b=0;b<=nv;b++){
   const s=a/nu,t=b/nv,[u,v,h]=fn(s,t),[x,z]=q(u,v)
   pos.push(x,k.y0+h,z);uv.push(s*width/.124,t*height/.124)
   if(!a||!b)continue
   const i=start+a*(nv+1)+b
   ix.push(i-2-nv,i-1,i,i,i-1-nv,i-2-nv)
  }
 }
 const drop=(s,t)=>.404*4*s*(1-s)+.136*4*t*(1-t)
 for(let i=1;i<line.length;i++){
  const a=line[i-1],b=line[i]
  sheet(hi-lo,a-b,24,7,(s,t)=>{
   const v=lerp(a,b,t)
   return [lerp(lo,hi,s),v,peak(v)-drop(s,t)]
  })
  for(const [s,sign]of [[lo,-1],[hi,1]]){
   sheet(a-b,12.28,9,14,(l,h)=>{
    const v=lerp(a,b,l)
    return [s+sign*.322*4*h*(1-h)*4*l*(1-l),v,lerp(base(v)+.207,peak(v)-drop(0,l),h)]
   })
   tie([s,a,ground(s,a)-.111],[s,a,peak(a)],.078,0x498265)
   for(const h of [2.1,5.933,9.178,11.391])tie([s,a,peak(a)-h],[s,b,peak(b)-h],.045,0x2f725f)
  }
 }
 // 4줄 보강선 중 중간은 두 겹이다. 폭 방향의 실제 처짐을 천장 그물과 공유한다.
 for(const z of line)for(let i=0;i<16;i++){
  const dot=(t,h)=>[lerp(lo,hi,t),z,peak(z)-drop(t,0)+h]
  tie(dot(i/16,0),dot((i+1)/16,0),.103,0x487961)
  if(z===line[2])tie(dot(i/16,-.289),dot((i+1)/16,-.289),.107,0x659280)
 }
 for(const u of [.255,.516,.768]){
  const s=lerp(lo,hi,u)
  for(let i=1;i<line.length;i++){
   const a=line[i-1],b=line[i]
   tie([s,a,peak(a)-drop(u,0)],[s,b,peak(b)-drop(u,0)],.044,0x588776)
  }
 }
 // 지붕 처마와 상부 사이의 짧은 틈도 위 그물의 처짐에 이어 붙인다.
 sheet(hi-lo,2.264,24,4,(u,v)=>{
  const s=lerp(lo,hi,u)
  return [s,near+.108*v,lerp(13.584,peak(near)-drop(u,0),v)]
 })
 // 공종별 내역의 전면 이중망. 과녁 쪽 전면에서 4칸 커튼을 한 겹 더 내려 측면망과 구분한다.
 const areaH=peak(far)-base(far)
 for(const delta of [-.266,.064])sheet(hi-lo,areaH,32,17,(u,t)=>{
  const s=lerp(lo,hi,u)
  return [s,far+delta-.349*4*t*(1-t),lerp(base(far)-.041,peak(far)-drop(u,0),t)]
 })
 const along=far+1.119
 for(let i=0;i<4;i++){
  const left=lerp(lo,hi,i/4),right=lerp(lo,hi,(i+1)/4)
  const panel=(s,h)=>{
   const u=lerp(left,right,s)
   const v=along-.467*4*h*(1-h)+.116*Math.cos(6*Math.PI*s)
   return [u,v,lerp(base(v)+.136+Math.sin(s*Math.PI)*.128,peak(v)-drop((i+s)/4,.249)-.373,h)]
  }
  sheet(right-left,areaH-.467,18,19,panel)
  for(const h of [0,1])for(let j=0;j<18;j++)tie(panel(j/18,h),panel((j+1)/18,h),.051,0x497f6d)
  for(let j=0;j<14;j++)tie(panel(0,j/14),panel(0,(j+1)/14),.037,0x467462)
 }
 // 223㎡ 바닥망. 뒤쪽이 2겹인 전면망과 이어진다.
 const z0=far+223/insideW
 sheet(insideW,z0-far,32,17,(s,t)=>{
  const z=lerp(z0,far,t)
  return [mid+(s-.5)*insideW,z,base(z)+.136-.081*4*t*(1-t)]
 })
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.setIndex(ix)
 geometry.computeVertexNormals()
 // 멀리서는 망이 한꺼번에 사라지지 않도록 같은 그물코를 밉맵으로 줄인다.
 const mat=new T.MeshStandardMaterial({map:meshTexture(),color:0x276e55,transparent:true,opacity:.91,side:T.DoubleSide,depthWrite:false,roughness:.946})
 const net=new T.Mesh(geometry,mat)
 net.name='골프연습장 양옆·상부·전면 이중망·네 칸 커튼·바닥망'
 net.userData.idx=k.id;model.add(net);pickables.push(net)
 land.extra.push(()=>{
  const noTree=(x,z)=>x> -83&&x< -34&&z> -230&&z< -181&&(inside(field,x,z)||edgeDistance(field,x,z)<.69)
  clearBeds(noTree);land.paved.push(noTree)
 })
}
// 51번 차로에서 옆문으로. 꺾인 계단과 작은 배수 그레이팅, 갈색 벽돌과 둥근 모서리.
function golfAccess(k,q,put,tie,y){
 const edge=5.851,center=-14.37,width=2.25,left=center-width/2,right=center+width/2
 const start=level(...q(center,edge))-k.y0+.091,N=12,tread=.3,high=y+.015,inc=(high-start)/N
 const slab=(a,b,c,d)=>[q(a,c),q(b,c),q(b,d),q(a,d)]
 const top=edge-N*tread,steps=[]
 for(let i=0;i<N;i++){
  const v=edge-i*tread,h=start+inc*(i+1)
  steps.push([slab(left,right,v+.0003,v-tread-.0003),h])
  put(center,v-.023,h-.031,width,.025,.061,0x9e8b78)
  for(let r=0;r<6;r++){
   const s=left+r*.4+(i%2?.17:.238)
   if(s>right-.042)continue
   put(s,v-.15,h+.001,.013,.006,.3,0x756555)
   put(s,v+.006,h-inc,.013,inc,.011,0x76604f)
  }
 }
 // 굽은 외곽은 항공, 20cm 정사각 투수블록은 설계내역 221번. 측문과 계단 아래의 틈을 닫는다.
 const apron=[[-16.982,-12.466,top,-3.111],[-16.982,-15.428,-3.111,-7.062]]
 for(const [a,b,c,d]of apron){
  steps.push([slab(a,b,c,d),high])
  for(let s=a+.2;s<b;s+=.2)put(s,(c+d)/2,high+.001,.008,.004,c-d,0x927e6f)
  for(let v=c-.2;v>d;v-=.2)put((a+b)/2,v,high+.001,b-a,.004,.007,0x9d8d7e)
 }
 cutSteps(k,steps,0xb7a68e,0x9e8e76)
 for(const u of [left-.078,right+.078]){
  const wall=u>center
  for(let i=0;i<N;i++){
   const o=edge-tread*(i+.5),h=start+inc*(i+1)
   const bottom=Math.min(level(...q(u,o))-k.y0-.413,h-.525)
   const h1=h+(wall?.106:.084)
   put(u,o,bottom,.15,h1-bottom,.3,wall?0xc8c8bc:0x8a6a49)
   put(u,o,h1-.052,.161,.069,.296,wall?0xb8afa2:0xb29269)
  }
  stacked.wall(slab(u-.069,u+.069,edge,top),k.y0+start-.331,k.y0+high+.127)
 }
 // 거리뷰에 보이는 화단은 안쪽으로 파인 반원이다. 바깥의 차로는 51번에서 이어진다.
 const bed=[[-15.632,6.003],[-17.522,6.28],[-19.597,6.918]]
 const arc=(t,r=1.821)=>[-21.88+r*(.678*Math.cos(t)-.735*Math.sin(t)),8.252-r*(.735*Math.cos(t)+.678*Math.sin(t))]
 for(let i=0;i<=20;i++)bed.push(arc(Math.PI*i/20))
 bed.push([-24.421,10.781],[-25.746,11.917])
 for(let i=1;i<bed.length;i++){
  const A=bed[i-1],B=bed[i],n=Math.ceil(Math.hypot(A[0]-B[0],A[1]-B[1])/.397)
  const along=(u,h)=>{
   const s=lerp(A[0],B[0],u),v=lerp(A[1],B[1],u)
   return [s,v,level(...q(s,v))-k.y0+h]
  }
  const L=Math.hypot(A[0]-B[0],A[1]-B[1]),dx=.184*(A[1]-B[1])/L,dv=.184*(B[0]-A[0])/L
  const outline=[A,B].map(([u,v])=>q(u+dx,v+dv)).concat([B,A].map(([u,v])=>q(u-dx,v-dv)))
  stacked.wall(outline,k.y0+Math.min(along(0,-.39)[2],along(1,-.39)[2]),k.y0+Math.max(along(0,.819)[2],along(1,.819)[2]))
  tie(along(0,.314),along(1,.314),.836,0x79634e,.326)
  for(let j=0;j<n;j++){
   for(let r=0;r<8;r++){
    const from=(j+(r%2?.46:0))/n,to=Math.min(1,from+.956/n)
    const h=.065+.086*r
    tie(along(from,h),along(to,h),.074,[0xa8805f,0x9b7852,0xb38b65,0x936847][(r*3+j)%4],.367)
    if(!j&&r%2)tie(along(0,h),along(.41/n,h),.074,0xaa855b,.367)
   }
   tie(along(j/n,.787),along((j+.967)/n,.787),.117,0xb99771,.427)
  }
 }
 // 2024년 6월 @-35,-198 N0. 우측 흰 입식 표지판과 둥근 갈색 항아리.
 const sign=q(-22.738,9.021),g=gateFrame(...sign,-1.143)
 const [px,pz]=q(-21.791,7.137),Y=level(px,pz)
 const pot=new T.LatheGeometry([[.021,0],[.171,0],[.192,.029],[.197,.099],[.248,.35],[.223,.458],[.154,.577],[.157,.618],[.177,.625],[.176,.651],[.143,.654],[.133,.631],[.133,.572],[.16,.47],[.015,.396]].map(p=>new T.Vector2(...p)),24)
 const urn=new T.Mesh(pot,new T.MeshStandardMaterial({color:0x643622,roughness:.419,side:T.DoubleSide}))
 urn.position.set(px,Y+.119,pz);urn.receiveShadow=urn.castShadow=true;model.add(urn)
 for(const [y,r,c]of [[.154,.223,0x442317],[.498,.203,0x452c20],[.639,.184,0x331f16]]){
  const ring=new T.Mesh(new T.TorusGeometry(r,.009,6,28),new T.MeshStandardMaterial({color:c,roughness:.38}))
  ring.position.set(px,Y+.119+y,pz);ring.rotation.x=Math.PI*.5;model.add(ring)
 }
 k.posts.push([px,pz,.263])
 g.put(0,0,.065,.809,.123,.35,0xc7c7be,plain)
 for(const x of [-.237,.237])g.put(x,0,.179,.041,1.146,.041,0xaca99e,plain)
 g.put(0,.053,.952,.84,.56,.064,0xeaeae4,plain)
 standFoot(g,0,0,.88,.317,1.526)
 noticeFace(g,0,.09,1.232,.836,.551,(ctx,W,H)=>{
  ctx.scale(W/350,H/230)
  ctx.fillStyle='#f8f8f1';ctx.fillRect(0,0,350,230)
  ctx.fillStyle='#285590';ctx.fillRect(0,156,350,74)
  ctx.lineWidth=7;ctx.strokeStyle='#407b65';ctx.beginPath();ctx.arc(67,78,46,0,Math.PI*2);ctx.stroke()
  ctx.fillStyle='#34444e';ctx.fillRect(35,87,59,10)
  ctx.fillStyle='#b38857';ctx.fillRect(35,87,13,10)
  ctx.lineWidth=3;ctx.strokeStyle='#747a7b';ctx.beginPath();ctx.moveTo(94,84);ctx.lineTo(93,66);ctx.lineTo(69,60);ctx.lineTo(72,46);ctx.stroke()
  ctx.fillStyle='#1f354f';ctx.textAlign='center'
  ctx.font='bold 47px "Apple SD Gothic Neo",sans-serif';ctx.fillText('흡연구역',230,81,215)
  ctx.font='23px sans-serif';ctx.fillText('Smoking Area',230,120)
 })
 // 입구 옆 가로등은 한쪽에 등이 두 개인 구형 등주다.
 const u=-11.893,v=4.296,base=level(...q(u,v))-k.y0
 put(u,v,base-.097,.111,3.495,.111,0x737672,pole)
 put(u,v,base-.132,.347,.438,.346,0x858679)
 for(const sign of [-1,1]){
  const t=u+.496*sign
  for(let i=0;i<7;i++){
   const dot=i=>[t+.443*Math.cos(Math.PI*i/7),v,base+3.375+.286*Math.sin(Math.PI*i/7)]
   tie(dot(i),dot(i+1),.051,0x686961)
  }
  put(t,v,base+3.119,.218,.201,.218,0xe2dab5,ball)
  put(t,v,base+3.411,.461,.112,.466,0x5d635e,pole)
 }
 k.posts.push([...q(u,v),.245])
 // 내역의 1m각 집수정 2개. W103N에서 한 줄로 맞붙어 보이는 어두운 격자.
 for(const s of [-.505,.505]){
  const u=center+s,v=6.39,h=level(...q(u,v))-k.y0+.149
  put(u,v,h-.051,1,.039,1,0x353934)
  for(let i=0;i<16;i++)put(u-.472+i*.063,v,h-.022,.017,.027,.97,0x747972)
  for(const d of [-.482,-.154,.154,.482])put(u,v+d,h-.019,.993,.024,.029,0x8b8e89)
  for(const d of [-.491,.491])put(u+d,v,h-.025,.027,.033,1,0x9b9b91)
 }
 // I067N과 I068N. 갈색 등주 아래 세워 둔 파란 접이식 판. 사용 목적은 확인되지 않았다.
 // W121N. 51번 실제 단면 안으로 튀어나왔던 판의 두 발을 등주 앞 포장 안쪽에 놓는다.
 const screen=-11.688,skin=level(...q(screen,5.392))-k.y0
 for(const s of [screen-1.036,screen+1.036]){
  const rear=level(...q(s,4.757))-k.y0,front=level(...q(s,5.723))-k.y0
  tie([s,5.723,front+.104],[s,5.061,skin+1.156],.061,0xabb0ae)
  tie([s,5.061,skin+1.156],[s,4.757,rear+.082],.041,0x949a97)
  put(s,5.652,front+.066,.104,.131,.161,0x4e5152)
 }
 for(let i=0;i<10;i++){
  const d=i*.096
  put(screen,5.664-.648*d,skin+.181+d,1.981,.115,.124,i%2?0x4176bf:0x4983d0)
 }
 for(const h of [.242,.719,1.173])put(screen,5.804-.662*(h-.096),skin+h,2.105,.034,.047,0xc0c3ca)
 stacked.wall(slab(screen-1.087,screen+1.087,5.762,4.731),k.y0+skin-.197,k.y0+skin+1.194)
 land.extra.push(()=>{
  const walk=slab(-17.236,-12.386,6.987,-7.328)
  const strip=slab(-12.397,10.981,2.674,-.092)
  const noGrass=(x,z)=>x>-82&&x<-46&&z>-200&&z<-169&&(inside(walk,x,z)||inside(strip,x,z))
  clearBeds(noGrass);land.paved.push(noGrass)
  const link=slab(-15.714,-12.814,7.075,5.833)
  cnueEntries.push(link);reservePaving(link)
  paving(slab(-16.964,-15.431,-7.061,-7.329),0xb9b8af,.158)
  // W119~122N. 벽돌 화단의 안쪽 독과 입식 안내판 발밑까지 51번 차도와 같은 아스팔트가 이어진다.
  const mouth=[...bed.map(p=>q(...p)),q(-26.948,15.839),q(-25.136,16.186),q(-19.143,12.114),q(-16.523,10.015),q(-12.06,9.15),q(-10.533,8.123),q(-10.877,6.552),q(-12.821,6.051)]
  cnueEntries.push(mouth);reservePaving(mouth)
  const feet=slab(-12.829,-10.465,6.214,4.036)
  cnueEntries.push(feet);reservePaving(feet)
  // 19 N0·W103N. 그늘진 사면에는 밝은 흙이 듬성듬성 드러나고 계단의 밝은 벽 옆은 비어 있다.
  // 배수구나 항아리 앞쪽에 걸치지 않게 둥근 벽돌선 안에서 끊는다.
  clearBeds((x,z)=>x> -51&&x< -41&&z> -180&&z< -166&&edgeDistance(mouth,x,z)<.731)
  for(const [tone,poly]of [
   [0x907950,[[-12.641,3.119],[-11.75,2.97],[-10.916,3.261],[-9.423,2.457],[-7.673,2.965],[-8.658,3.39],[-9.143,4.378],[-10.252,4.215],[-10.838,3.819],[-11.41,3.944],[-12.056,3.576]]],
   [0x98805b,[[-23.428,3.391],[-22.724,2.905],[-22.201,3.517],[-21.764,3.302],[-21.343,4.385],[-20.493,4.541],[-20.126,5.337],[-21.007,5.781],[-21.634,6.277],[-22.318,6.223],[-22.948,6.437],[-23.457,6.693],[-23.769,5.739],[-23.413,5.177],[-23.729,4.624]]],
   [0x8e794f,[[-17.548,2.391],[-16.979,2.699],[-16.588,2.548],[-15.83,3.09],[-15.877,4.744],[-16.187,5.483],[-16.707,5.862],[-17.076,4.987],[-16.792,4.482],[-17.39,3.192]]]
  ])paving(poly.map(p=>q(...p)),tone,.038)
  // 왼쪽 저층부 아래의 듬성한 관목. 등주·파란 판의 뒤편으로 두 그루를 물린다.
  for(let i=0;i<23;i++){
   const u=-11.19+i*.969,v=i<2?3.122+.236*i:4.557-.033*u+.118*Math.sin(i*1.74)
   if(i===5||i===4||i===12)continue
   bushes.push([...q(u,v),.633+.28*Math.cos(i)**2,1.426+.214*Math.sin(i)])
  }
  // @-35,-198 N0. 벽 안으로 파인 호의 한가운데와 독 뒤쪽은 비어 있고 두 옆에 녹지가 올라온다.
  for(const [u,v,w,h]of [
   [-16.794,3.514,1.431,1.079],[-17.238,4.758,1.856,1.302],[-18.253,3.329,2.113,1.547],
   [-18.458,5.034,1.83,1.417],[-19.375,4.215,2.082,1.837],[-20.168,5.292,1.948,1.609],
   [-20.769,4.371,1.967,1.467],[-24.329,6.09,1.765,1.58],[-24.993,7.659,1.879,1.413],
   [-25.188,8.915,1.541,1.193],[-25.982,9.622,1.431,1.201],[-26.558,10.247,1.402,1.103],[-27.218,10.564,1.352,1.012]
  ])bushes.push([...q(u,v),h,w,u< -22?0x86aa63:0x8cb76c])
 })
}
// 목련관. 기숙실 두 날개의 맞배지붕과 중앙 로비를 나누고 뒤쪽 회랑 아래를 연다.
designs[14]=k=>{
 k=painted(k)
 const a=28.1*Math.PI/180,c=Math.cos(a),s=Math.sin(a),q=(u,v)=>[20.76+c*u-s*v,181.19+s*u+c*v]
 const white=0xebe9e3,slate=0x535b65,cap=0x4a4b4e,alu=0xb8bdbb,lead=0x4c5056,ice=0xe5e6df
 const paleWall=facingPanels(white,1.15,3.05,0xc3c0ba),darkWall=facingPanels(slate,1.15,3.05,0x313d48)
 const blank={autoRoof:false,cope:null,roof:cap}
 // 목련관 창호 교체 설계(2025.8.)의 층별 위치와 창호 일람. 경사지붕이 낮은 두 끝에서는 5층이 계단실 축에서 끝난다.
 // 높이는 현관과 뜨락의 단차 및 건축물대장에 맞춘 추정이다. 방 사이 욕실에는 작은 창을 2개씩 둔다.
 const heights=[1.118,4.052,6.942,9.842,12.742],hall=4.052
 const pad=(u,v,x,z)=>[q(u,v),q(x,v),q(x,z),q(u,z)]
 const guard=(p,y,h)=>stacked.wall(p,k.y0+y,k.y0+h)
 const putDeck=(u,v,w,d,h,H,C)=>k.part(...q(u,v),h,w,H,d,C,-a,plain)
 const topOf=(x,z,y)=>[x,y+k.y0,z]
 function blade(p,j,u,v,o,y,h,w,col){
  const e=k.edge(j,p)
  plainBeam(topOf(...e.at(u,o),y),topOf(...e.at(v,o),h),w,col)
 }
 function air(p,j,t,h,offset){
  const put=(ss,y,o,w,z,d,col)=>k.box(j,t+ss,o+offset-.45,h+y,w,z,d,col,plain,p)
  put(0,0,.646,.961,.078,.581,0x767c7b)
  put(0,.077,.658,.828,.554,.403,0xe9e7df)
  put(.08,.123,.874,.563,.433,.035,0x646661)
  for(let i=1;i<=6;i++)put(.08,.123+i*.062,.897,.572,.025,.04,0xbec1bc)
  put(-.319,.413,.874,.104,.043,.032,0xa04e42)
  for(const x of [-.31,.31])put(x,-.21,.497,.052,.24,.225,0x686c68)
 }
 function sashVent(p,j,x,o,y,w,h){
  for(const d of [-1,1])blade(p,j,x+d*(w*.5-.042),x,o,y+.026,y+h-.037,.021,alu)
 }
 // 1·2번 외창, 식당의 4·5·6번 창. 큰 창은 아래 650mm만 열리며 상단 유리는 한 장이다.
 function sash(p,j,u,w,base,h,holes,o,split=true){
  const bar=(x,y,W,H,col=ice)=>k.box(j,x,o-.104,y,W,H,.094,col,plain,p)
  const low=w<1?0:.65
  holes.push([u-w/2,u+w/2,base,base+h,low?[base+low-.027]:[]])
  for(const x of [u-w/2+.019,u+w/2-.019])bar(x,base,.075,h)
  for(const v of [base,base+h-.061])bar(u,v,w,.061)
  if(low){
   bar(u,base+low-.035,w,.067)
   bar(u,base,.062,split?low:h)
   for(const sign of [-1,1])sashVent(p,j,u+sign*w*.25,o-.04,base,w*.5,low)
  }else sashVent(p,j,u,o-.04,base,w,h)
 }
 function rooms(west,end,towers){
  const count=west?3:2,start=1.08,pitch=(end-start)/count
  const A=start+pitch/2,B=end-pitch/2,full=15.67,low=12.62
  const outside=west?-12.56:-12.91,inside=west?-2.24:-3.08
  const at=(x,d)=>west?q(d,x):q(x,d)
  const block=(u,v,d=outside,b=inside)=>[at(u,d),at(v,d),at(v,b),at(u,b)]
  const cuts=Array.from({length:count},(_,i)=>[0,64,127,209,272,336].map(q=>start+(i+q/336)*pitch))
  // 1층은 장변의 세탁실 앞과 단변의 주출입구 두 곳에서 뒤로 물러난다. 상층 방 바닥 아래만 통로다.
  const recess=west?-4.58:-5.367,innerA=west?26.12:13.516,innerB=west?36.89:27.15
  for(const [l,r,d] of [[start,innerA,inside],[innerA,innerB,recess],[innerB,end,inside]]){
   const base=block(l,r,outside+.613,d)
   k.mass(base,0,hall,'white/blank',blank)
   guard(base,-2,hall)
  }
  k.open(block(innerA-.07,innerB+.08,recess-.16,inside+2.7))
  for(const [l,r,H]of [[start,A,low],[A,B,full],[B,end,low]]){
   const side=block(l,r)
   k.mass(block(l,r,outside+.613),hall-.27,H,'white/blank',{...blank,soffit:0xd3d1ca})
   guard(side,hall-.27,H)
   k.gable(side,0,H,1.36,cap,.625,white)
   for(const j of [0,2]){
    k.box(j,0,.059,H-.216,r-l+1.263,.114,1.162,lead,plain,side)
    k.box(j,0,.593,H-.153,r-l+1.275,.102,.108,0x696a66,plain,side)
   }
   for(const j of [1,3]){
    const e=k.edge(j,side),w=e.L/2,y=(j===1?r===end:l===start)?-.21:low
    k.box(j,0,.084,y,2*w,H-y,.195,white,plain,side)
    for(let t=-w+.18;t<w;t+=.195)k.box(j,t,.19,y,.029,H-y,.028,0xd4d3ce,plain,side)
    for(const h of heights)if(h>y)k.box(j,0,.195,h,2*w,.028,.027,0xc3c5c0,plain,side)
    const C=(x,y)=>{const [u,v]=e.at(x,.594);return [u,k.y0+y,v]}
    for(const sign of [-1,1])plainBeam(C(0,H+1.325),C(sign*(w+.64),H-.171),.125,lead,.16)
   }
  }
  for(const [i,cut] of cuts.entries())for(let m=0;m<5;m++){
   const l=cut[m],r=cut[m+1],W=r-l
   const near=i===0&&m<2,far=i===count-1&&m>2
   const core=m===2,pair=m===1||m===3,H=near||far?low:full
   const holes=[],o=!pair&&!core?.281:1.137
   // 백색으로 돌출한 3칸, 그 양옆은 방마다 높이가 같은 창과 실외기로 마무리한다.
   const dark=m===0&&i===0||m===4&&i===count-1
   const f=block(l,r,outside+.613),half=core&&(i===0||i===count-1)
   for(let b=0;b<5;b++){
    if(b===4&&(near||far))continue
    const y=heights[b]
    if(core||b===0&&m===0&&i===0){
     let list=core?[-W*.232,W*.232]:west?[-.601,.601]:[0]
     if(!b&&core&&!west&&!i)list=[1.328]
     if(b===4&&core&&(!i||i===count-1))list=[i?-.901:.901]
     for(const d of list)sash(f,0,d,.88,y+1.312,.98,holes,o)
     if(!b&&core&&!west&&!i){
      holes.push([-1.817,.833,y+1.367,y+2.217])
      k.box(0,-.492,o-.103,y+1.367,.063,.85,.11,alu,plain,f)
     }
    }else{
     sash(f,0,0,1.78,y+.974,1.28,holes,o)
     if(b)air(f,0,(m===3?-.179:.179),y+.247,o)
    }
   }
   const skin=dark?darkWall:paleWall,outer={o,depth:.231,div:1,poly:f}
   if(pair){
    const side=m===1?-1:1
    k.box(0,side*(W-.071)*.5,.501,-.116,.085,H+.006,.999,white,plain,f)
   }
   if(half)k.box(0,0,.547,low-.118,.082,H-low+.016,1.055,white,plain,f)
   if(half){
    bays(k,0,-W/2,W/2,-.21,low-.128,holes.slice(0,-1),skin,outer)
    bays(k,0,i?-W/2:0,i?0:W/2,low-.13,H-.128,holes.slice(-1),skin,outer)
    k.box(0,i?W/4:-W/4,.577,low-.182,W/2+.018,.154,1.202,lead,plain,f)
   }else bays(k,0,-W/2,W/2,-.21,H-.128,holes,skin,outer)
   if(pair||core)k.box(0,half?(i?-W:W)*.25:0,.577,H-.182,(half?W/2:W)+.018,.154,1.202,lead,plain,f)
   if(pair&&m===1){
    k.box(0,-W/2-.093,.442,-.08,.105,H-.114,.105,0x858989,pole,f)
    for(const y of heights)if(y<H)k.box(0,-W/2-.093,.435,y,.147,.073,.149,alu,pole,f)
   }
   guard(block(l,r,outside+.604-o,outside+.63),-.94,H)
   const inner=block(l,r),D=core?1.057:pair?.418:dark?.563:.425
   const put=(u,v,y,w,h,d,C)=>k.box(2,u,v,y,w,h,d,C,plain,inner)
   const panes=[]
   if(core){
    // 5곳 중 장변 끝쪽 계단은 11·12번이 위아래로 연결된다.
    const farWest=west&&i===2
    const rows=farWest?[[2.684,2.6,[1.04]],[5.624,6.95,[0,2.73,5.32]]]:[[6.932,5.2,[1.04,3.64]]]
    for(const [lo,h,bands] of rows){
     const bars=[]
     for(const offset of bands){
      const y=lo+offset
      if(offset)bars.push(y-.03)
      bars.push(y+.57)
      put(0,D-.071,y,.063,.6,.1,alu)
      for(const u of [-.375,.375])sashVent(inner,2,u,D-.009,y,.75,.6)
     }
     if(h!==2.6)bars.push(lo+(farWest?1.69:2.6)-.03)
     if(farWest&&h>3)bars.push(lo+4.37-.03)
     panes.push([-.75,.75,lo,lo+h,bars])
     for(const u of [-.783,.783])put(u,D-.025,lo,.105,h,.154,0x7b4c43)
     for(const y of [lo,lo+h-.059,...bars])put(0,D-.028,y,1.575,.076,.143,0x93534c)
    }
    const y0=farWest?.262:hall-.29
    bays(k,2,-W/2,W/2,y0,H-.136,panes,darkWall,{o:D,depth:.218,div:1,poly:inner})
    for(const u of [-W/2+.103,W/2-.103])put(u,D/2,y0,.207,H-y0-.14,D+.104,slate)
    put(0,D/2,H-.233,W+.17,.202,D+.27,lead)
    put(0,D/2,farWest?5.39:6.64,W+.218,.158,D+1.052,0x363941)
    if(!farWest){
     put(0,D-.046,hall+.076,1.69,2.397,.131,0x394649)
     for(const u of [-.826,-.232,.232,.826])put(u,D+.035,hall+.079,.074,2.382,.081,alu)
     put(0,D+.046,hall+2.192,1.72,.076,.104,alu)
     put(0,D+.052,hall+.051,2.856,.147,1.064,0x9ea09c)
    }
    if(farWest||west&&i===1||!west&&i===1){
     const u=farWest?2.656:hall-.284
     put(0,.45,-.12,W,u+.12,.907,slate)
     put(0,.919,1.487,farWest?1.31:1.48,farWest?.755:.88,.079,0x475858)
     k.frame(2,farWest?-.655:-.74,farWest?.655:.74,1.487,farWest?.755:.88,.061,.097,.981,alu,inner)
     if(!farWest){
      put(0,.726,2.664,W,u-2.663,.636,slate)
      guard(block(l,r,inside-.191,inside+1.051),-.32,hall)
     }else guard(block(l,r,recess,inside+1.057),-.32,hall)
    }
    guard(block(l,r,inside-.071,inside+D),hall-.3,H)
    continue
   }
   const endRoom=i===count-1&&m===4
   const showGround=endRoom||pair&&m===3&&i===count-1
   for(let b=showGround?0:1;b<(near||far?4:5);b++){
    const y=heights[b]
    if(pair){
     const w=W-.218
     panes.push([-w/2,w/2,y+.14,y+2.517,[y+1.048]])
     put(0,.38,y-.022,W+.011,.161,1.163,0xd8d8cf)
     const d=m===1?1:-1
     put(d*w*.321,.209,y+.166,w*.343,2.289,.09,0x487066)
     put(d*w*.32,.385,y+.105,w*.356,.827,.172,white)
     for(const t of [-w/2,-.166*w,.166*w,w/2])put(t,.228,y+.134,.07,2.465,.104,ice)
     for(const t of [y+.134,y+2.477])put(0,.19,t,w,.073,.13,ice)
     const u=-d*w*.163
     for(const t of [y+.238,y+1.041]){
      put(u,.876,t,w*.664,.06,.071,0x373a39)
      for(const side of [-1,1])put(u+side*w*.329,.653,t,.065,.061,.464,0x434744)
     }
     for(let z=0;z<=10;z++)put(u+(z-5)*w*.0657,.876,y+.147,.035,.911,.042,0x393c3f)
     if(!b)put(0,.093,.375,W-.385,.424,.209,0x4e6663)
    }else{
     sash(inner,2,0,1.78,y+.974,1.28,panes,D)
     if(b)air(inner,2,.176,y+.237,D)
     if(!b)for(let n=-4;n<=4;n++)put(n*.185,D+.035,y+1,.024,1.24,.051,0x787d77)
    }
   }
   const y0=showGround?-.16:hall-.274
   bays(k,2,-W/2,W/2,y0,H-.135,panes,dark?darkWall:paleWall,{o:D,depth:pair?.313:.224,div:1,poly:inner})
   if(showGround)guard(block(l,r,inside-.024,inside+(pair?.919:D)),0,hall)
   if(!pair)put(W/2-.042,D+.042,y0,.069,H-y0-.161,.077,alu)
  }
  for(const [t,length,high] of towers){
   const lift=block(t-length/2,t+length/2,outside+.36,inside-4.33)
   k.mass(lift,full-.18,high,'white/blank',{...blank,roof:0x646463})
   for(const j of [0,1,2,3]){
    const w=E(k,j,lift)
    k.box(j,0,.073,high-.131,2*w+.53,.162,.4,lead,plain,lift)
    k.box(j,0,.086,high-.223,2*w+.27,.092,.27,alu,plain,lift)
    if(j===3)k.box(j,1.32,.041,high-.844,.362,.281,.086,0x434640,plain,lift)
   }
   const [x,z]=at(t+.4,outside+3.33)
   for(const [h,w,d,C] of [[0,.374,.434,ice],[.405,.593,.12,lead],[.527,.287,.173,alu]])k.part(x,z,high+h,w,d,w,C,0,pole)
  }
  for(const x of [A+2.17,(A+B)/2,B-2.67]){
   const [u,v]=at(x,inside-1.49)
   k.part(u,v,15.77,.411,.84,.411,alu,0,pole)
   k.part(u,v,16.58,.686,.21,.686,cap,0,pole)
  }
 }
 rooms(true,47.47,[[10.31,4.527,18.85],[29.54,3.81,17.94]])
 rooms(false,31.72,[[10.625,4.039,18.49]])
 // 북서 양쪽 박공 사이의 2층 로비. 계단과 풍제실, 사선 유리벽을 서로 다른 깊이로 만든다.
 const front=(u,v)=>q((u-v)*Math.SQRT1_2,(-u-v)*Math.SQRT1_2)
 const port=[front(-6.15,5.65),front(6.15,5.65),q(1.44,-.59),q(1.44,2.51),q(-3.57,2.51)]
 // 7번 창은 길이 9.56m로 13칸이다. 원호 끝의 막힌 벽과 창이 있는 부분은 각각의 현을 쓴다.
 const bend=t=>front(9.83*Math.sin(t/9.83),1.24+9.83*Math.cos(t/9.83))
 const cuts=[-4.78]
 for(const pitch of [.8,...Array(10).fill(.72),.76,.8])cuts.push(cuts.at(-1)+pitch)
 const arc=[-6.771,-5.77,...cuts,5.77,6.771].map(bend)
 const lobby=[q(-11.69,1.34),...arc,q(1.34,-11.69),q(1.34,2.61),q(-3.57,2.61)]
 k.mass(port,0,4.04,'white/blank',blank)
 k.mass(lobby,4.04,9.5,'gray/blank',{...blank,roof:0x6b9caf,soffit:0xb5b6b0,round:true})
 for(let j=0;j<=arc.length;j++){
  const e=k.edge(j,lobby),w=e.L,win=j>=3&&j<16
  const line=(o,y,h,d,C)=>k.box(j,0,o,y,w+.056,h,d,C,plain,lobby)
  line(.071,4.045,win?1.944:5.415,.165,slate)
  if(win){
   line(.057,5.989,1.38,.121,j%2?0x72948c:0x789b92)
   for(let i=0;i<10;i++)line(.136,6.06+.128*i,.034,.036,0xabc1b5)
   k.box(j,w*.5,.165,5.973,.056,1.409,.119,0x354440,plain,lobby)
   if(j===3)k.box(j,-w*.5,.165,5.973,.056,1.409,.119,0x354440,plain,lobby)
   if(j%2)for(const u of [-w*.446,w*.446])k.box(j,u,.188,6.018,.038,1.304,.077,0x48635e,plain,lobby)
   line(.116,5.924,.082,.139,lead)
   line(.238,7.337,.183,.515,ice)
   line(.077,7.519,1.946,.172,slate)
  }
  line(.067,9.46,.108,.27,alu)
  if(j===1){
   for(const h of [.137,2.143,4.198,6.355])k.box(j,-w*.49,.224,h,.162,.05,.156,alu,plain,lobby)
   k.box(j,-w*.49,.23,.078,.1,7.5,.1,0x884c3d,pole,lobby)
   k.box(j,-w*.49,.239,7.572,.25,.25,.25,0x7b716b,plain,lobby)
  }
 }
 for(const d of [-1,1]){
  const [x,z]=front(d*2.16,4.683)
  k.part(x,z,9.446,.781,1.289,.819,white,.7854-a,plain)
  if(d>0){
   k.part(x,z,10.735,.525,.341,.533,0xb7af94,0,pole)
   k.part(x,z,11.071,.702,.118,.713,lead,0,pole)
  }
 }
 const put=(x,v,y,w,h,d,C,g=plain)=>k.box(0,x,v-5.65,y,w,h,d,C,g,port)
 const pt=(x,v,y)=>{const [u,z]=front(x,v);return[u,y+k.y0,z]}
 k.door(0,0,.082,{w:3.291,h:2.741,trim:0xbfc5bc,path:0,canopy:0,y:1.118,known:true,approach:15},port)
 const steps=[[k.rect(0,-2.148,2.148,2.862,-.35,port),1.118],[k.rect(0,-2.129,2.129,5.461,4.642,port),.189]]
 for(let i=0;i<5;i++){
  const b=2.862+i*.356,top=.958-i*.16
  steps.push([k.rect(0,-2.112,2.112,b+.3562,b,port),top])
  put(0,b+5.949,top,4.215,.011,.047,0x817a6e)
 }
 cutSteps(k,steps,0xc4aca2,0xa1877e)
 put(0,10.684,.209,4.223,.019,.756,0x296356)
 k.open(k.rect(0,-2.13,2.13,8.63,-.39,port))
 for(const d of [-1,1]){
  put(d*2.27,8.24,.379,.44,3.67,.44,ice,pole)
  put(d*2.18,7.32,.04,.196,1.91,2.056,ice)
  plainBeam(pt(d*2.18,8.28,1.937),pt(d*2.18,10.46,.963),.138,ice,.215)
  for(let i=0;i<=8;i++)put(d*2.18,8.411+i*.241,.039,.188,1.847-.107*i,.244,white)
  const w=d<0?1.78:1.285,u=d*2.645
  put(u,5.69,1.745,w,1.28,.177,0x425454)
  for(const t of [-w/2,w/2])put(u+t,5.821,1.742,.062,1.303,.119,alu)
  put(u,5.821,1.749,.062,.65,.119,alu)
  for(const y of [1.743,2.394,3.011])put(u,5.821,y,w,.053,.096,alu)
  guard([front(d*2.085,6.428),front(d*2.412,6.428),front(d*2.412,10.468),front(d*2.085,10.468)],-.078,2.22)
  // 두 유리실은 계단 바깥에서 박공 쪽으로 비스듬히 벌어진다.
  const infill=[front(d*5.49,7.28),front(d*7.94,9.08),front(d*9.231,7.503),front(d*8.288,2.11),front(d*4.914,.64),front(d*4.436,5.731)]
  k.mass(infill,0,4.069,'white/blank',blank)
  const cells=[front(d*2.399,9.391),front(d*5.994,10.71),front(d*7.5,7.53),front(d*5.26,4.09),front(d*2.39,5.15)]
  solid.push(['목련관 옆 유리실',0,cells,[]])
  k.mass(cells,0,1.182,'white/blank',{...blank,roof:alu})
  k.mass(cells,1.181,2.941,'white/blank',{...blank,roof:0x4e6f65})
  const center=front(d*4.659,7.576)
  for(let j=0;j<cells.length;j++){
   const p=cells[j],w=cells[(j+1)%cells.length]
   const triangle=[p,w,center].map(([x,z],i)=>[x,k.y0+(i===2?4.72:2.916),z])
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(triangle.flat(),3))
   g.computeVertexNormals()
   const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0x527d71,side:T.DoubleSide,roughness:.39}))
   m.castShadow=true;model.add(m)
   plainBeam(triangle[0],triangle[2],.068,0x7d958e)
  }
  for(const j of [0,1,4]){
   const e=k.edge(j,cells),w=e.L/2,n=Math.max(2,Math.round(2*w/1.12))
   k.box(j,0,.061,1.159,2*w,1.794,.141,0x477168,plain,cells)
   for(const y of [1.169,2.449,2.89])k.box(j,0,.163,y,2*w+.14,.056,.095,0x809994,plain,cells)
   const point=(t,o,y)=>{const [x,z]=e.at(t,o);return [x,y+k.y0,z]}
   for(let i=0;i<=n;i++){
    const t=w*(i*2/n-1)
    k.box(j,t,.162,1.144,.059,1.816,.095,0x93a9a3,plain,cells)
    plainBeam(point(t,.159,2.92),point(t*.673,-1.11,4.067),.065,0x95afa6)
    if(i<n)plainBeam(point(t+w/n,.129,2.91),point((t+w/n)*.673,-1.107,4.042),.051,0x679283,2*w/n+.026)
   }
  }
  const panel=[front(d*6.026,10.71),front(d*7.54,7.53),front(d*7.41,4.06),front(d*6.14,4.06)]
  const pipe=k.edge(1,panel)
  for(const t of [-1.24,1.43])k.box(1,t,.17,-.19,.106,1.86,.109,0xbb9037,pole,panel)
  k.box(1,.1,.17,1.573,2.82,.092,.094,0xbb9037,plain,panel)
  const [x,z]=pipe.at(.32,.361)
  k.part(x,z,.154,.591,.612,.463,0x9a8f6c,pipe.r,plain)
 }
 for(const x of [-1.545,0,1.545])for(const v of [6.31,7.637,8.931])put(x,v,4.005,.189,.041,.19,0xfff4d7,pole)
 // 식당의 곡면 유리와 상부 뜨락은 동심이다. 도면의 9번 창(R16m·66도)은 막힌 양쪽 12도와 분리한다.
 const curve=(r,t)=>q(6.31+r*Math.cos(t),6.69+r*Math.sin(t))
 const tilt=12*Math.PI/180,arcCuts=[tilt]
 for(const width of [1.05,...Array(16).fill(1.02),1.06])arcCuts.push(arcCuts.at(-1)+width/16)
 const radial=[0,tilt/2,...arcCuts,Math.PI*.5-tilt/2,Math.PI*.5]
 const low=[q(-2.27,-3.12),q(9.794,-3.12),q(9.794,3.449),q(19.58,3.449),...radial.map(t=>curve(16,t)),q(3.257,19.546),q(-2.27,19.546)]
 const forward=4,bevel=forward+radial.length-1
 const terrace=[q(25.28,-3.184),...Array.from({length:31},(_,i)=>curve(18.97,i*Math.PI/60)),q(-2.32,25.66),q(-2.32,-3.184)]
 const deck=4.158,soffit=3.729
 k.open(pad(-2.313,-3.18,23.776,23.787))
 guard(low,-1,soffit)
 guard(lobby,4.04,9.55)
 k.mass(low,0,soffit,'white/blank',{...blank,round:true})
 k.mass(terrace,soffit,deck,'cream/blank',{...blank,round:true,roof:0x7eae92,soffit:0xd4d3cc})
 stacked.deck(terrace,k.y0+deck,deck-soffit)
 // 1층 문에서 식당 유리벽을 따라 들어오는 통로와 그 위 뜨락을 구별한다.
 stacked.entry(pad(9.794,-3.12,25.28,3.449))
 for(let i=forward;i<bevel;i++){
  const w=k.edge(i,low).L,W=w*.5,light=i>=forward+2&&i<bevel-2
  const line=(o,y,h,d,C)=>k.box(i,0,o,y,w+.037,h,d,C,plain,low)
  line(.055,-.19,.622,.153,0xc1b7aa)
  line(.101,.419,.102,.263,0x413d39)
  if(!light){
   line(.066,.505,soffit-.506,.168,white)
   continue
  }
  const y=.642+.5
  line(.069,.51,y-.512,.17,0xd4d2c9)
  line(.06,y+2.38,soffit-y-2.38,.153,0xeae7df)
  const frame=real.frame(k.edge(i,low),k.y0),shade=[.62,.73,.83,.73][i%4]
  const before=seed
  real.pane(frame,-W,W,y,y+2.38,.145,2,.642,3.1,shade,i)
  seed=before
  for(const d of [-W,W])k.box(i,d,.186,y,.036,2.392,.102,0x2f4144,plain,low)
  for(const b of [0,.6,1.25,2.38])line(.194,y+b-.025,.054,.118,0x35484a)
  if(i%2===0){
   for(const d of [-W+.039,W-.039])k.box(i,d,.231,y+.617,.044,.629,.078,0x627475,plain,low)
   sashVent(low,i,0,.245,y+.612,w,.626)
  }
 }
 // 창고 앞 주출입구와 식당 옆문. 뒤의 원호 띠가 출입구 위를 덮으나 벽은 안쪽에서 끝난다.
 const rear=(i,t,width,depth,landing,y,n,railSide)=>{
  const e=k.edge(i,low),h=2.46
  const box=(u,d,b,w,s,C,z=.11)=>k.box(i,u,d,b,w,s,z,C,plain,low)
  box(t,.071,y,width,h,0x415657,.177)
  for(const u of [t-width/2,t,t+width/2]){
   box(u,.207,y,.082,h,alu)
   if(u===t)for(const d of [-1,1])box(t+d*.106,.288,y+.827,.034,.542,ice,.082)
  }
  for(const H of [y,y+2.101,y+h])box(t,.213,H,width,.07,alu)
  for(const sign of [-1,1])box(t+sign*width*.5,.16,y-.15,.128,h+.267,white,.318)
  box(t,.384,y+h+.052,width+.55,.144,slate,.761)
  const w=depth/2,step=.326,start=.189
  const path=[[k.rect(i,t-w,t+w,-.085,landing,low),y]]
  for(let j=0;j<n;j++){
   const d=landing+j*step,u=y-(j+1)*(y-start)/n
   path.push([k.rect(i,t-w,t+w,d-.002,d+step+.002,low),u])
   box(t,d+step-.042,u,depth-.029,.012,0x867b6c,.062)
  }
  cutSteps(k,path,0xbcbab1,0x97897e)
  const point=(u,d,h)=>topOf(...e.at(u,d),h)
  for(const sign of railSide){
   const x=t+sign*(w-.036),end=landing+n*step
   for(const [d,b] of [[.132,y],[landing-.031,y],[end-step*.5,start]])box(x,d,b,.069,1.011,alu,.072)
   for(const h of [.493,.957]){
    plainBeam(point(x,.11,y+h),point(x,landing,y+h),.064,alu)
    plainBeam(point(x,landing,y+h),point(x,end,start+h),.064,alu)
   }
   guard(k.rect(i,x-.084,x+.084,-.02,end,low),-.1,y+1)
  }
 }
 const a1=k.edge(1,low).L/2
 rear(1,3.851-a1,2.268,4.085,3.51,1.118,6,[1])
 const a2=k.edge(2,low).L/2,backLights=[]
 for(const [x,w] of [[10.909,2.28],[13.802,2.38],[16.793,2.7]]){
  sash(low,2,x+.183-9.794-a2,w,1.618,1.98,backLights,.257,false)
 }
 bays(k,2,-a2,a2,.081,soffit-.015,backLights,paleWall,{o:.257,depth:.182,div:1,poly:low})
 const service=pad(9.631,-3.196,13.059,-1.346)
 k.mass(service,0,soffit,'white/blank',blank)
 guard(service,-1,soffit)
 const under=[]
 sash(service,2,.047,1.78,1.891,1.28,under,.244)
 bays(k,2,-1.683,1.682,.1,3.687,under,paleWall,{o:.244,depth:.185,div:1,poly:service})
 rear(bevel,-.097,1.628,2.286,1.06,.89,5,[-1,1])
 // 9.27m 알루미늄 차양. 기존 틀의 9구간과 1.05m 원호를 각각 분리한다.
 for(let i=0;i<=9;i++){
  const x=13.643+i*1.03
  for(let j=0;j<6;j++){
   const side=(x,m)=>{const t=m*Math.PI/12;return topOf(...q(x,-3.173+.956*Math.sin(t)),2.71+1.048*Math.cos(t))}
   plainBeam(side(x,j),side(x,j+1),.061,alu,.056)
   if(i===9)continue
   plainBeam(side(x+.515,j),side(x+.515,j+1),.042,0x819493,1.027)
  }
 }
 for(const [v,h] of [[-3.173,3.762],[-2.211,2.716]])putDeck(18.278,v,9.386,.088,h,.081,lead)
 // 장변의 드나드는 골과 단변의 서비스 띠 끝. 새 입구를 가정하지 않고 사진에서 보인 막음·바탕벽을 모델링한다.
 for(const [x,z,n] of [[-4.561,31.637,4],[-5.351,18.744,3]]){
  const west=x>-5,place=(t,d,y,w,h,l,col)=>west?putDeck(x+d,z+t,l,w,y,h,col):putDeck(z+t,x+d,w,l,y,h,col)
  place(0,.049,.148,n*2.42,.685,.114,0x898880)
  for(let j=0;j<n;j++){
   const u=(j-(n-1)/2)*2.417
   place(u,.097,1.123,2.21,2.121,.151,0x466059)
   for(const b of [1.09,1.839,3.23])place(u,.216,b,2.31,.077,.118,ice)
   for(const d of [-1,0,1])place(u+1.082*d,.211,1.093,.076,2.213,.111,ice)
   place(u,.283,.71,.879,.487,.436,ice)
   for(let j=0;j<5;j++)place(u+.092,.515,.783+.077*j,.469,.028,.041,0x717874)
  }
 }
 // 회청색 판넬 띠와 흰 원주. 바깥쪽에 돌출한 원주만 아래층에서 통행을 막는다.
 for(let i=0;i<=31;i++){
  const e=k.edge(i,terrace),w=e.L
  const strip=(v,b,h,d,C)=>k.box(i,0,v,b,w+.048,h,d,C,plain,terrace)
  strip(-.067,soffit,5.575-soffit,.271,slate)
  strip(-.069,5.569,.084,.347,0xc8c8c3)
  strip(-.081,soffit-.055,.099,.315,0x3f4548)
  strip(-.212,deck,.139,.158,0xadaaa2)
  k.box(i,-w*.5,.075,soffit,.027,1.844,.025,0x404954,plain,terrace)
  guard(k.rect(i,-w*.5-.068,w*.5+.069,-.263,.124,terrace),soffit,5.652)
 }
 const columns=[q(25.28,3.14),...Array.from({length:6},(_,i)=>curve(19.163,(7.45+15*i)*Math.PI/180)),q(3.38,25.74)]
 for(const [x,z] of columns){
  const below=level(x,z)-k.y0-.144
  k.part(x,z,below,.896,5.102-below,.896,0xcccac4,0,pole)
  for(const h of [.531,1.64,2.751,3.861,4.964])k.part(x,z,h,.916,.022,.916,0x939693,0,pole)
  k.part(x,z,5.102,.919,.118,.919,0xb9bbb8,0,pole)
  guard(Array.from({length:16},(_,i)=>[x+.485*Math.cos(i*Math.PI/8),z+.485*Math.sin(i*Math.PI/8)]),below,5.227)
 }
 // 2층 지붕 안쪽은 녹색 바닥으로 남고 낮은 화단과 목재 띠가 곡선을 따른다.
 for(let i=0;i<18;i++){
  const t=(i+.5)*Math.PI/36
  const pos=(r,y,w,h,d,C)=>k.part(...curve(r,t),y,w,h,d,C,Math.PI*.5-a-t,plain)
  pos(16.962,deck,1.494,.093,2.843,i%2?0x705e55:0x766259)
  pos(15.551,deck+.094,1.377,.138,.114,0xc8c0b0)
  pos(18.395,deck+.094,1.641,.138,.114,0xc8c0b0)
  pos(16.96,deck+.096,1.444,.066,2.699,0x644c3e)
  if(i%4===2)continue
  for(const [r,u,h] of [[16.349,0,.62],[17.489,.019,.849]]){
   const [x,z]=curve(r,t+u)
   k.part(x,z,deck+.209,.647,h,.694,0x77865a,0,ball)
   if(i%3===0){
    k.part(x,z,deck+.148,.118,1.941,.122,0x695142,0,pole)
    for(const [b,w] of [[1.102,.747],[1.753,.591],[2.241,.423]])k.part(x,z,deck+b,w,.635,w,0x49634c,0,ball)
   }
  }
  const flower=[curve(15.49,t-.044),curve(18.473,t-.044),curve(18.473,t+.045),curve(15.49,t+.045)]
  guard(flower,deck,deck+.424)
 }
 for(const [x,w,C] of [[10.959,3.848,0x695953],[14.114,2.404,0x887970],[16.034,1.358,0x4e6866],[17.469,1.435,0x867f78],[20.371,4.312,0x514d4b]]){
  putDeck(x,-.76,w,4.679,deck,.106,C)
  putDeck(x,1.574,w,.125,deck+.09,.097,0xbebfaf)
  putDeck(x+w*.5,-.822,.084,4.832,deck+.09,.102,0xb8baaa)
 }
 putDeck(-.027,12.041,4.447,19.751,deck,.085,0x639680)
 putDeck(2.222,10.446,.11,16.354,deck+.082,.082,0xbfc3b5)
 putDeck(4.119,21.537,4.341,.083,deck+.081,.105,0xc9c2ae)
 putDeck(4.119,20.18,4.341,2.844,deck,.087,0x665b55)
 putDeck(23.537,2.894,2.78,4.981,deck,.088,0x574d47)
 for(const [x,z]of [[9.61,16.34],[11.47,16.63],[13.28,15.831],[19.82,8.62],[20.02,10.11]]){
  putDeck(x,z,.788,1.961,deck,.147,0xa88368)
  for(const u of [-.321,.321])putDeck(x+u,z,.068,1.963,deck+.147,.058,0xceaa77)
 }
 const vent=q(.168,.41)
 k.drum(vent,1.66,1.66,hall,9.47,'white/blank',{...blank,sides:22,roof:0xabab9a})
 k.part(vent[0],vent[1],9.478,3.426,.148,3.426,0xb3b5ae,0,pole)
 const curb=pad(-.832,-.59,1.168,1.41)
 putDeck(.168,.41,2.124,2.124,9.626,.203,lead)
 const peak=topOf(...vent,10.827),glass=[]
 for(let i=0;i<4;i++){
  const A=topOf(...curb[i],9.827),B=topOf(...curb[(i+1)%4],9.827)
  glass.push(...A,...B,...peak)
  plainBeam(A,peak,.065,alu)
  plainBeam(A,B,.063,alu)
 }
 const roofGlass=new T.BufferGeometry()
 roofGlass.setAttribute('position',new T.Float32BufferAttribute(glass,3));roofGlass.computeVertexNormals()
 real.add(new T.Mesh(roofGlass,new T.MeshStandardMaterial({color:0x729a92,roughness:.295,side:T.DoubleSide})))
 // 둥근 공연장 주변의 분리된 목재 의자, 흰 구형 등과 자연석. 좌표는 항공·학교 사진에 맞춘 근사치다.
 const yard=q(21.23,28.47)
 for(const [x,z]of [[12.19,210.24],[18.61,210.16],[22.37,211.59],[28.79,211.14],[32.62,210.89],[30.48,215.38],[23.34,219.64],[19.16,216.74]]){
  const g=gateFrame(x,z,Math.atan2(yard[0]-x,yard[1]-z))
  for(const u of [-.719,.719]){
   g.put(u,0,.13,.088,.426,.22,0x4d4840,plain)
   g.put(u,-.201,.481,.056,.512,.068,0x51463f,plain)
  }
  for(let j=-2;j<=2;j++)g.put(0,j*.1,.558,1.899,.059,.091,0x865a37,plain)
  for(let j=0;j<4;j++)g.put(0,-.194-j*.014,.674+j*.118,1.899,.097,.061,0x865a37,plain)
 }
 for(const [x,z]of [[15.64,209.342],[26.81,210.86],[35.56,207.586],[19.48,219.77]]){
  const g=gateFrame(x,z,0)
  g.put(0,0,0,.094,2.841,.094,0x564535,pole)
  g.put(0,0,.147,.238,.342,.238,0x79624b,pole)
  g.put(0,0,2.728,.214,.187,.214,0x685441,pole)
  g.put(0,0,2.96,.228,.228,.228,0xfff2db,ball)
 }
 for(const [x,z,r]of [[16.12,213.36,.94],[16.96,213.61,.51],[18.95,214.81,.58],[21.29,210.54,.77],[28.74,210.12,.59],[30.17,214.88,.58],[32.71,212.53,.732],[33.68,212.46,.415],[19.17,218.38,.75],[27.94,219.82,.66]]){
  const keep=seed
  stone(x,level(x,z)+r*.212,z,r*1.996,r*.962,r*1.532,0xafa597,x)
  seed=keep
 }
 for(const [x,z]of [q(4.921,27.548),q(28.055,7.593)]){
  const g=gateFrame(x,z,-a)
  g.put(0,0,.018,.095,2.76,.095,0x695747,pole)
  g.put(0,0,.799,1.22,.095,1.22,0x7c6243,pole)
  guard(Array.from({length:12},(_,i)=>g.at(.627*Math.cos(i*Math.PI/6),.627*Math.sin(i*Math.PI/6))),g.y0-k.y0-.2,g.y0-k.y0+2.59)
  for(let i=0;i<8;i++)g.bar([0,0,2.883],[1.646*Math.cos(i*Math.PI/4),1.646*Math.sin(i*Math.PI/4),2.278],.037,0x6f5550)
  const top=new T.Mesh(new T.ConeGeometry(1.68,.624,8),new T.MeshStandardMaterial({color:0xc36e6a,side:T.DoubleSide}))
  top.position.set(x,g.y0+2.602,z);top.castShadow=true;model.add(top)
 }
 land.extra.push(()=>{
  const fore=[front(-10.47,7.039),front(-10.7,14.42),[11.88,161.06],[22.11,158.37],front(12.45,14.67),front(10.37,7.42),front(3.62,6.1),front(-3.21,5.93)]
  asphaltPatch(fore)
  const disc=r=>Array.from({length:36},(_,i)=>[yard[0]+r*Math.cos(i*Math.PI/18),yard[1]+r*Math.sin(i*Math.PI/18)])
  // 학교16. 낮은 조경석 오른쪽 뜨락은 완만한 곡선이면서 마당과 문 사이에는 통로가 남는다.
  const lowHedge=[[15.87,219.118],[18.43,220.242],[21.987,221.546],[25.479,222.416],[29.717,222.688]]
  for(let j=1;j<lowHedge.length;j++){
   const [x,z]=lowHedge[j-1],[a,b]=lowHedge[j]
   for(let u=0;u<1;u+=.152){
    const x0=lerp(x,a,u),z0=lerp(z,b,u)
    if(!onLane(x0,z0,-1,.458))bushes.push([x0,z0,.683+.095*Math.cos(j*7+u*13),.954,0x919e5d])
   }
  }
  for(const [x,z]of [[16.49,213.25],[20.736,212.151],[28.81,210.318],[30.56,214.77],[33.43,212.384],[19.472,218.821]]){
   for(const k of [-1,0,1])bushes.push([x+.297*k,z-.363+.117*k,.396+.089*Math.sin(x+k),.719,0x9fb36c])
  }
  const way=[[23.673,206.74],[25.841,206.14],[27.84,215.431],[25.78,215.932]]
  paving(way,0xbca995,.205)
  paving(disc(3.405),0x968976,.213)
  paving(disc(3.064),0xb18a78,.22)
  for(const p of [way,disc(3.405)])land.paved.push((x,z)=>inside(p,x,z))
  // 안뜰의 굽은 보도와 두 개의 계단 아래 폭이 넓어지는 포장. 기둥 사이 틈까지 한 장으로 붙인다.
  const apron=[q(9.637,-3.16),q(20.786,-5.382),q(25.658,-5.377),q(25.731,-3.16),
   q(32.187,-3.16),q(32.108,1.49),q(27.423,1.782),q(26.31,3.052),
   ...Array.from({length:31},(_,i)=>curve(19.951,i*Math.PI/60)),
   q(3.626,26.887),q(2.124,28.713),q(2.202,36.971),q(-1.139,37.991),q(-3.063,36.782),
   q(-4.581,36.681),q(-4.589,26.062),q(-2.493,25.819),q(-2.393,19.27),q(3.341,19.279),
   ...radial.map(t=>curve(15.854,t)).reverse(),q(19.542,3.516),q(9.639,3.519)]
  paving(apron,0x918e87,.138)
  for(let i=0;i<30;i++){
   const x=i*Math.PI/60,t=x+Math.PI/60
   plainBeam(topOf(...curve(19.924,x),.159),topOf(...curve(19.924,t),.159),.099,0xb3b1a9,.116)
  }
 })
}
// 학교 사진 17·18, 생활원 층별 안내, 교외 골목 두 방향과 주차장 쪽 사진을 함께 참조했다.
// 공용부와 테라스는 주차면 쪽의 1층을 기준으로 잇는다. 52m는 두 동 중 높은 쪽의 대장 높이다.
const dormCourt=()=>{
 const at=(s,o)=>[150+.61*s-.7924*o,90+.7924*s+.61*o]
 return [at(-34,5),at(35,5),at(35,-9),at(-34,-9)]
}
function songFacade(k,male){
 const foot=14.82-k.y0,story=3.045,n=male?9:13,H=foot+n*story
 const red=male?0xb45d4f:0x9c5149,white=0xecebe5,cream=0xe1d4bf,st=0x9ea2a0
 const base=facingPanels(red,1.14,.756,0x8a4338),upper=facingPanels(0xe7e6de,2.41,1.521,0xbdbdb6)
 const beige=facingPanels(cream,4.68,1.53,0xb3a692)
 // 3층부터 시작하는 기숙사. 하부 세 줄과 한 줄의 경계가 서로 다르다.
 function rooms(j,a,b,count,rows,grid,skip=()=>false){
  const width=(b-a)/count,bound=foot+rows*story,opens=[[],[]]
  for(let i=0;i<n;i++){
   const low=i<rows,y=foot+story*i
   for(let t=0;t<count;t++){
    if(skip(i,t))continue
    const u=a+width*(t+.5),w=Math.min(2.11,width*(low?.61:.62))
    const h=y+(low?.81:.758)
    opens[low?0:1].push([u-w/2,u+w/2,h,y+2.397,[h+1.117]])
    k.box(j,u,.411,h-.064,w+.147,.077,.251,low?0x9b5b4e:0xd0cfc7)
    k.box(j,u,.244,h+1.105,w,.051,.073,0xb6b7b2)
    // 창 이중 레일과 환기창 상부. 아래 적색층의 환기창과 흰 격자 안 난간은 높이가 다르다.
    for(const dx of [-.115,.042])k.box(j,u+dx,.276,h+.035,.025,1.013,.061,0x868b8c)
    if(grid&&!low){
     for(const z of [.194,.384,.573])k.box(j,u,.514,h+z,w+.094,.022,.033,0xb2b3ac)
     for(const dx of [w/2-.058,-w/2+.058])k.box(j,u+dx,.499,h,.044,.611,.064,0xa8aaa5)
    }
    k.box(j,u-.065,.217,h,w*.022,1.115,.077,0x969893)
   }
  }
  const lowSkin=male&&j===6?facingPanels(0xd77b68,1.14,.756,0x9d524b):base
  bays(k,j,a,b,foot-.18,bound,opens[0],lowSkin,{o:.367,depth:.29})
  bays(k,j,a,b,bound,H+.368,opens[1],upper,{o:.344,depth:.26})
  k.box(j,(a+b)/2,.416,bound-.132,b-a+.096,.137,.568,0x8b7161)
  if(grid){
   const corner=j===7?(male?1:2):0,low=foot+(male?6:9)*story
   for(let t=0;t<=count;t++){
    if(t<corner){
     k.box(j,a+t*width,.731,bound-.04,.238,low-bound,1.061,white)
     k.box(j,a+t*width,.731,low+story*2+.177,.238,H-low-2*story+.264,1.061,white)
    }else k.box(j,a+t*width,.731,bound-.04,.238,H-bound+.48,1.061,white)
   }
   for(let t=rows;t<=n;t++){
    const edge=t>=(male?6:9)&&t<=(male?6:9)+2?a+corner*width:a
    k.box(j,(edge+b)/2,.741,foot+t*story-.05,b-edge+.224,t===n?.54:.25,1.058,white)
   }
   const face=real.frame(k.edge(j),k.y0)
   for(let t=rows;t<n;t++){
    const edge=foot+(t+1)*story-.074
    real.soft(face,a,b,edge,edge-1.022,.394,.378)
   }
  }else{
   for(let t=rows+1;t<n;t++)k.box(j,(a+b)/2,.35,foot+t*story,b-a,.035,.034,0xa79c8d)
  }
 }
 // 불투명한 세로벽을 도는 연속 창과 공용실의 양면 돌출창. 안쪽 붉은 벽은 유리 뒤로 물렸다.
 function lounge(j,a,b,floor){
  const y=foot+(floor-3)*story,h=2*story,scarlet=0x9e3b50,s=b-1.16
  bays(k,j,a,b,foot-.26,foot+story,[],male?facingPanels(0xd77b68,1.14,.756,0x9d524b):base,{o:.464,depth:.4})
  bays(k,j,a,b,foot+story,H+.48,[],beige,{o:.426,depth:.356})
  k.box(j,s,.461,foot+.45,1.27,H-foot-.57,.09,0x36494f)
  for(let t=0;t<n;t++){
   const f=foot+story*t
   glazing(k,j,s-.552,s+.552,[[f+.51,f+2.78,0]],{pitch:1.25,o:.538,frame:st})
   for(const e of [.14,.47,1.86,2.83])k.box(j,s,.626,f+e,1.13,.05,.066,st)
  }
  for(const u of [s-.65,s+.65])k.box(j,u,.565,foot+.41,.089,H-foot-.41,.139,0x696f6c)
  const left=a-1.572,right=b+1.534,c=(left+right)/2,w=right-left
  for(const h0 of [y-.27,y+h-.19]){
   k.box(j,c,.129,h0,w,.49,4.18,scarlet)
   k.box(j,c,2.244,h0,w,.486,.099,0xb85264)
   k.box(j,right,-1.938,h0,.06,.486,.143,0xb86a79)
  }
  k.box(j,(a+b)/2,1.11,y,b-a,h,1.861,0x5c444c)
  k.box(j,a-.478,.39,y,1.77,h,3.73,scarlet)
  k.box(j,left+.271,.174,y,.546,h,4.091,scarlet)
  k.box(j,c,-1.84,y,w,h,.284,0x8c3b4d)
  k.box(j,right-.265,2.033,y,.53,h,.426,scarlet)
  k.box(j,a+.144,.806,y,.237,h,2.68,0xac485a)
  const p=right-.52,t=p-1.9
  k.box(j,p-.947,2.089,y,1.929,h,.16,male?0x337aa8:0xd4763c)
  glazing(k,j,left+.51,t,[[y+.18,y+story-.25,0],[y+story-.25,y+story+.22,1],[y+story+.22,y+h-.15,0]],{o:2.131,pitch:1.132,frame:0x5e6265})
  for(const l of [y+1.16,y+story+1.21])k.box(j,(t+left+.51)*.5,2.24,l,t-left-.51,.054,.062,0x737773)
  k.box(j,right-.997,-.806,y,1.901,h,1.794,0x92314b)
  k.box(j,right-.181,-1.86,y,.454,h,.446,0xa44157)
  k.box(j,c,2.249,y-.322,w+.06,.065,.13,0xc37b89)
  k.box(j,left+.258,.127,y-.212,.572,h+.476,4.142,0x963d53)
 }
 function balcony(j,a,b,depth,h0=foot){
  const c=(a+b)/2,w=b-a
  for(let y=h0;y<H-.51;y+=story){
   k.box(j,c,(depth+.19)/2,y-.157,w,.213,depth+.164,0xdad7cb)
   glazing(k,j,c-.65,c+.65,[[y+.12,y+2.32,0]],{pitch:.74,frame:0x706f6a,o:.291})
   for(const u of [a+.06,c,b-.06])k.box(j,u,depth,y,.052,1.02,.052,0x7f8481)
   for(const h of [.294,.54,.783,1.02]){
    k.box(j,c,depth,y+h,w,.044,.051,st)
    for(const u of [a+.063,b-.063])k.box(j,u,depth/2,y+h,.046,.051,depth,st)
   }
  }
 }
 return {rooms,lounge,balcony,foot,H,story,red,cream,base,upper,beige,white}
}
designs[17]=k=>{
 k.posts??=[]
 k=painted(k)
 const {rooms,lounge,balcony,foot,H,story,red,base,upper,beige,white}=songFacade(k,true)
 const j=6,e=k.edge(j),B=11.61-k.y0,A=7.305-k.y0
 const slab=(a,b,x,z,y,h,c)=>k.box(j,(a+b)/2,(x+z)/2,y,b-a,h,x-z,c)
 const tile=facingPanels(0xd4b6ac,1.038,.764,0x8b796f)
 k.mass(k.p,foot-.14,H,{all:[[foot+story,'cnDorm/blank'],[H,'white/blank']]},{roof:0xada79a,cope:null,autoRoof:false})
 // 남동쪽은 네 칸, 서남쪽은 판석 두 칸과 깊은 네 칸, 북서쪽의 막힌 벽 뒤에는 좁은 계단창이 있다.
 rooms(7,-9.784,2.888,4,1,true,(i,t)=>t===0&&(i===6||i===7))
 rooms(7,2.888,9.775,2,3,false)
 rooms(j,-7.668,6.19,4,1,true)
 lounge(j,6.19,12.513,9)
 k.box(7,2.98,.729,foot,.397,H-foot+.49,1.369,white)
 k.box(7,-3.851,.499,foot,.275,story,.461,0x9e4a39)
 k.box(j,.063,.465,foot-.231,.366,story+.24,.592,white)
 bays(k,0,-4.57,.25,foot-.35,foot+3*story,[],base)
 bays(k,0,-4.57,.25,foot+3*story,H+.45,[],beige)
 bays(k,0,.25,4.25,foot-.25,H+.317,[],upper)
 k.box(0,1.092,.4,foot,1.64,H-foot-.87,.189,0x3a4844)
 for(let i=0;i<9;i++){
  const y=foot+story*i
  glazing(k,0,.39,1.79,[[y+.22,y+2.88,0]],{pitch:.76,o:.532,frame:0x838e8d})
  k.box(0,1.081,.623,y+.97,1.43,.071,.07,0xb6c1bd)
 }
 balcony(1,-3.12,-.552,1.77)
 rooms(2,-3.81,3.8,2,2,false)
 rooms(4,-4.26,4.34,2,1,false)
 rooms(5,-4.48,4.52,3,1,false)
 bays(k,3,-2.13,2.13,foot,H+.38,[],upper)
 bays(k,j,-12.38,-7.668,foot-.21,H+.47,[],upper)
 balcony(j,-12.32,-9.571,1.138,foot-story)
 k.box(j,-8.72,.086,B,1.63,H-B+.52,.46,white)
 for(const i of [1,2,3,4,5,6,7,8,9]){
  const y=foot+(i-1)*story
  glazing(k,j,-9.15,-8.31,[[y+.555,y+2.636,0]],{pitch:1.01,o:.418})
 }
 // 옥상은 ㄱ자 계단실 옆 기계실과 짧은 부속실, 얇은 외곽턱이 보인다.
 const roof=(a,b,c,d,y,h,t=0xb0aca3)=>k.mass(k.rect(j,a,b,c,d),y,y+h,'cream/blank',{roof:t,autoRoof:false,cope:0xddd7c9})
 roof(-1.76,1.69,-3.81,-15.132,H,2.72)
 roof(-7.34,-.97,-3.81,-6.48,H,2.69)
 roof(-4.51,-1.08,-6.61,-10.772,H,4.066,0x9a9992)
 roof(6.377,10.48,-1.34,-7.02,H,1.439)
 slab(5.665,5.95,-1.5,-9.16,H,4.412,0xd6cdbf)
 for(const u of [-7.7,-6.178,-4.656,-3.134,-1.612,.08]){
  k.box(j,u,-1.91,H,.976,.984,1.069,0xcccac0)
  k.box(j,u,-1.91,H+.987,.7,.041,.699,0x515154,pole)
 }
 for(const i of [0,1,2,3,4,5,6,7]){
  const L=E(k,i)
  k.box(i,0,.016,H-.081,2*L+.31,.581,.384,0xdeddd8)
  k.box(i,0,.178,H+.49,2*L+.5,.073,.47,0xd1d0c8)
 }
 // 동남쪽. 두 층 높이 빈칸 가운데의 흰 기둥은 배관과 떨어진 별개 부재다.
 // 뒤 벽은 환기창 두 칸까지만 돌아간다. 그 오른쪽으로 반대편 숲과 건물이 보인다.
 const Y=8.797-k.y0,crown=foot-.343
 const wall=(a,b,front,back,lower,upper,tone,block=true)=>{
  slab(a,b,front,back,lower,upper-lower,tone)
  if(block)stacked.wall(k.rect(j,a,b,front,back),k.y0+lower,k.y0+upper)
 }
 k.open(k.rect(j,-7.622,6.858,1,-14.2),k.rect(j,-4.88,-1.245,-6.8,-19.6))
 wall(6.546,12.3,.119,-7.41,A-.52,foot,0xc3735e)
 wall(4.719,12.3,-7.377,-19.549,B-.168,foot,0xb15c49)
 slab(.403,6.53,-7.298,-7.477,Y-.054,crown-Y,0xc7a99a)
 wall(.437,5.03,-7.303,-13.2,A-.48,foot,0xbea39c)
 wall(-9.57,-7.3,.341,-8.956,A-.64,foot,0xc9725d)
 wall(-12.3,-9.56,-.026,-8.95,A-.7,foot-.067,0xbec2be)
 wall(-7.3,-4.782,-6.93,-8.95,A-.49,foot,0xc1aba3)
 wall(-.177,.49,-6.344,-13.104,A-.571,crown,0xe1d3c4)
 wall(-.321,.147,.428,-1.15,Y-.25,foot,0xf1eee6)
 wall(-.651,-.322,.197,-.797,Y-.236,foot,0xe9e7e2)
 wall(-6.158,-5.694,-5.671,-8.554,Y-.23,crown,0xb29b90)
 for(const u of [-.12,6.454]){
  k.box(j,u,.508,Y,.147,H-Y-1.1,.147,0xd4d3c7,pole)
  for(let y=Y+.6;y<H-1.1;y+=2.7)k.box(j,u,.52,y,.187,.045,.187,0x777a71,pole)
 }
 // W59~62K·17 N0. 적색 판 사이 흰 기둥 양옆에 서로 다른 두께의 관이 이어진다.
 for(const u of [-.413,-.199]){
  const w=u<-.3?.094:.069
  k.box(j,u,.636,Y+.027,w,foot+story-Y+.073,w,0x938c82,pole)
  for(const h of [Y+.326,Y+2.323,Y+4.386,foot-.101,foot+1.99])k.box(j,u,.632,h,w+.05,.039,w+.049,0x746e67,pole)
  plainBeam([e.at(u,.633)[0],k.y0+foot+story+.082,e.at(u,.633)[1]],[e.at(u,.114)[0],k.y0+foot+story+.226,e.at(u,.114)[1]],w,0xb8ae98)
 }
 // 두 층 높이의 적색 판 마감에 바탕 이음이 보이도록 옆면까지 이어 붙인다.
 const redSkin=facingPanels(0xc96d56,1.174,.806,0x8d4e3f)
 bays(k,j,-9.555,-7.285,Y-.179,foot+.008,[],redSkin,{o:.421,depth:.132})
 bays(k,j,6.528,7.764,B+.1,foot+.01,[],redSkin,{o:.232,depth:.16})
 bays(k,j,8.469,12.304,B+.008,foot+.031,[],redSkin,{o:.199,depth:.117})
 for(const [u,h]of [[-7.294,Y-.144],[6.51,Y+.141]]){
  k.box(j,u,-3.372,h,.055,foot-h,6.816,0xae5d4d)
  for(let i=1;h+i*.811<foot;i++)k.box(j,u+(u>0?-.032:.031),-3.372,h+i*.811,.013,.019,6.816,0x914937)
 }
 // 세로 판의 ㄱ자 모서리와 층별 금속 배수관, 노대 아랫면의 얇은 물끊기
 for(const u of [-9.442,-7.739,6.364]){
  const width=u===-7.739?.071:.105
  k.box(j,u,.6,Y+.095,width,H-Y+.256,width,0xc8c6bb,pole)
  for(let z=foot+.202;z<H;z+=story)k.box(j,u,.603,z,width+.026,.067,width+.029,0x969489,pole)
 }
 for(let i=0;i<=9;i++){
  const level=foot+(i-1)*story
  k.box(j,-10.969,1.077,level-.191,2.731,.058,.163,0xc4c2b8)
  k.box(j,-9.753,.421,level+.113,.139,2.409,.165,0xada697)
  k.box(j,-11.029,.391,level+.265,1.449,.083,.061,0xc2c0b9)
 }
 slab(-7.342,6.602,.211,-8.957,crown,.282,0xdfd8ca)
 slab(-3.812,.528,-8.918,-13.205,crown,.273,0xd9d2c6)
 slab(-7.65,6.681,.284,-.53,crown-.12,.357,0xc9725d)
 for(let u=-6.889;u<6.51;u+=.69)k.box(j,u,-4.321,crown-.011,.017,.013,8.95,0x9a938a)
 for(let i=0;i<6;i++)k.box(j,-.36,-1.114-i*1.42,crown-.012,13.78,.017,.015,0xa69e92)
 const inner=[[1.282,2.244,Y+3.891,Y+5.614],[3.482,4.444,Y+3.891,Y+5.614]]
 bays(k,j,.448,6.515,Y-.013,crown,inner,tile,{o:-6.967,depth:.285,div:1})
 real.soft(real.frame(e,k.y0),.447,6.478,crown,Y+2.568,-6.951,.571)
 for(const [u,v,y]of inner){
  for(const h of [.446,.687,.896])k.box(j,.5*(u+v),-7.137,y+h,.933,.054,.07,0x726c62)
  k.box(j,.5*(u+v),-7.006,y-.049,1.001,.071,.147,0xc2c0b6)
 }
 for(let i=0;i<14;i++)k.box(j,6.476,-4.767,Y+4.035+i*.098,.075,.068,1.418,0x483e37)
 for(const u of [1.635,3.138]){
  for(let p=0;p<3;p++)k.box(j,u,-6.524,Y+.278*p,1.294,.246,.595,p===1?0xb67828:0xdb9f37)
 }
 // 흰색 옹벽 위에는 자갈 면과 좁은 통로가 따로 있다. 옆 9단은 아래 산책면까지 내려간다.
 const plinth=k.rect(j,-7.428,6.194,.965,-7.394)
 const ledge=k.rect(j,-.352,6.071,3.247,.945)
 const steps=[[plinth,Y],[ledge,Y],[k.rect(j,6.069,7.491,1.111,.125),Y],[k.rect(j,6.091,6.546,.281,-.147),Y]]
 for(let i=0;i<9;i++){
  const h=Y-(i+1)*(Y-A)/10,o=1.111+i*.292
  steps.push([k.rect(j,6.071,7.491,o+.292,o),h])
  k.box(j,6.781,o+.277,h-.043,1.422,.057,.059,0x5d5c56)
 }
 cutSteps(k,steps,0xb0a898,0xdeddd4)
 slab(-.271,6.019,3.188,1.16,Y+.003,.026,0xa58b64)
 for(const u of [-.335,6.042])k.box(j,u,2.08,Y-.047,.153,.152,2.389,0xc4bfb6)
 for(const [a,b,o] of [[-.348,6.061,3.24],[-7.468,-.361,.94]]){
  k.box(j,(a+b)/2,o,Y-.151,b-a,.241,.179,0x99948b)
 }
 // 자갈 위 원반형 옥외등
 for(const [z,h,w,c]of [[0,.327,.239,0x838984],[.247,2.967,.108,0x999e9a],[3.148,.165,.387,0x80827c],[3.291,.221,.482,0xe4e2d6],[3.506,.059,.736,0x989892],[3.559,.089,.468,0xa2a49d]])k.box(j,1.12,2.46,Y+.026+z,w,h,w,c,pole)
 const metal=0xd8d9d5
 for(const [a,b] of [[-7.291,-.473],[.293,6.006]]){
  stacked.wall(k.rect(j,a,b,.871,.712),k.y0+Y-.172,k.y0+Y+1.019)
  for(const h of [.173,.38,.58,.79,.995])k.box(j,(a+b)/2,.802,Y+h,b-a,.041,.048,metal)
  for(let i=0;i<=5;i++)k.box(j,a+(b-a)*i/5,.804,Y,.048,1.019,.047,metal)
 }
 for(const u of [6.063,7.471]){
  stacked.wall(k.rect(j,u-.081,u+.081,3.813,1.077),k.y0+A-.262,k.y0+Y+1.042)
  const top=Y+.94,bot=A+1.061
  const dot=(o,h)=>{const [x,z]=e.at(u,o);return [x,k.y0+h,z]}
  for(const h of [-.493,-.229,0])plainBeam(dot(1.051,top+h),dot(3.784,bot+h),.049,0x8f9090)
  for(const i of [0,4.5,9])k.box(j,u,1.034+i*.295,Y-i*(Y-A)/10,.063,.954,.063,0x999a98)
 }
 // 좁은 세로창과 옆 창, 옹벽 좌측으로 돌아가는 낮은 흰 칸
 slab(7.771,12.674,.385,-5.397,A-.433,B-A+.423,0xd8d7d1)
 bays(k,j,7.758,12.732,A-.153,B,[[8.08,8.938,A+.687,B-.492],[10.557,11.415,A+.687,B-.492]],upper,{o:.646,depth:.243,div:1})
 for(const x of [8.51,10.983])k.box(j,x,.511,A+1.841,.853,.124,.086,0xbcbfb9)
 slab(6.889,12.945,1.132,-.2,B-.277,.36,0xdfded8)
 for(const a of [7.01,9.861,12.869])k.box(j,a,.993,B,.05,.981,.05,rail)
 for(const y of [.44,.977])k.box(j,9.93,.992,B+y,5.92,.054,.06,rail)
 glazing(k,j,7.27,8.334,[[B+.17,foot-.419,0]],{floors:[B,foot],pitch:.59,o:.218})
 // 노대 아래 두꺼운 흰 판, 안쪽 회색 하부벽과 계단 위의 배수 호퍼
 slab(7.211,12.625,.991,-.608,B-.792,.553,0xe3e3da)
 k.box(j,8.527,.986,B-.702,.337,.289,.267,0x9f9f96)
 k.box(j,7.773,.511,A-.206,.179,B-A-.456,.194,0xc5c7c3,pole)
 for(let u=7.292;u<12.936;u+=1.122)k.box(j,u,1.01,B-.792,.015,.498,.029,0xa8a8a0)
 // 자갈과 기단의 줄눈, 돌마감이 끝나는 벽. 안쪽 난간 바로 뒤 경계까지 폭을 남긴다.
 for(const [a,b,off] of [[-.348,6.052,3.25],[-7.431,-.367,.975]]){
  for(let i=0;i<4;i++)k.box(j,(a+b)/2,off,Y-.318-.367*i,b-a,.019,.028,0xb6b4ac)
  for(let u=a+.421;u<b;u+=.822)k.box(j,u,off,Y-1.48,.012,1.362,.027,0xb8b5ab)
 }
 for(let i=0;i<=10;i++)k.box(j,6.16-i*1.296,-3.703,Y+.002,.013,.006,8.158,0x857e73)
 for(let i=0;i<6;i++)k.box(j,-.653,.131-1.312*i,Y+.001,13.301,.006,.013,0x817e75)
 for(const u of [1.635,3.138]){
  stacked.wall(k.rect(j,u-.656,u+.656,-6.204,-6.871),k.y0+Y,k.y0+Y+.889)
  k.box(j,u,-6.521,Y+.82,1.335,.054,.627,0xe6b033)
  k.box(j,u,-6.19,Y+.481,.277,.06,.039,0x625d56)
  for(const t of [-.546,.546])k.box(j,u+t,-6.211,Y+.041,.048,.753,.035,0xb47c2e)
 }
 // 2층 안뜰의 바닥에서 천장까지. 창면은 출입구 양 옆을 비우고 문에 걸치지 않는다.
 const fore=real.frame(k.edge(0),k.y0)
 k.box(0,-.394,.022,B-.068,7.631,foot-B+.112,.159,0x9c5543)
 k.door(0,-.859,.394,{w:3.24,h:2.527,y:B+.021,approach:6.54,path:0,canopy:.892,trim:0x82817b})
 for(const u of [-3.264,1.643]){
  glazing(k,0,u-.565,u+.565,[[B+.31,B+1.033,1],[B+1.033,B+2.552,0]],{floors:[B,foot],pitch:.657,o:.34},k.p)
  k.box(0,u,.464,B+.202,1.229,.126,.307,0xd5d0c8)
 }
 real.soft(fore,-3.993,2.24,B+2.848,B+.056,.491,.36)
 k.box(0,-.859,1.299,B+2.747,4.845,.418,.102,0xdddcd7)
 k.sign(0,-.86,1.358,B+2.957,'송백관',.329,'#503c30',k.p,3.748)
 k.box(0,-.858,1.354,B+.024,2.786,.016,.887,0x535a4a)
 for(const u of [-2.63,.919])k.box(0,u,1.016,B+2.539,.212,.05,.244,0xe9e4ce)
 songCourt(k,B)
}
// 저층 공용부. 중앙에 서로 다른 방향의 틈과 계단이 있어 1층 전체를 벽으로 막지 않는다.
function songCourt(k,y){
 const p=dormCourt(),e=k.edge(0,p),q=e.at
 // 주차 위 인방은 이중 기둥 옆 한 번 꺾이고 두 동 입구 높이는 그대로 이어진다.
 const depth=u=>u<.6?6.392+.016*u:u<21.4?6.38+.036*u:7.1504-.0625*(u-21.4)
 const put=(s,v,h,w,H,d,c,g=plain)=>k.box(0,s,v,h,w,H,d,c,g,p)
 const y0=(s,v)=>level(...q(s,v))-k.y0
 const pt=(s,v,h)=>{const [x,z]=q(s,v);return [x,k.y0+h,z]}
 const floor=s=>y0(s,.74)+.171
 const space=(a,b,f,d,h)=>k.mass(k.rect(0,a,b,f,d,p),0,h,'white/blank',{autoRoof:false,cope:null})
 // 17 N6·18 N5·@157,91 N0. 후면 벽과 같은 방향의 사선 계단이다. 26단과 정확한 폭은 추정이다.
 const stair=10.107,v0=5.176,v1=-2.474,run=2.571,cut=.788,n=26
 const L=Math.hypot(run,v0-v1),cs=(v0-v1)/L,sn=run/L,side=(a,t)=>[stair+cs*a-sn*t,v0-sn*a-cs*t]
 const mouth=4.245,across=(a,v)=>stair+(a+sn*(v-v0))/cs
 const U=(x,z)=>{
  const dx=x-e.at(0,0)[0],dz=z-e.at(0,0)[1]
  return [dx*Math.cos(e.r)-dz*Math.sin(e.r),dx*Math.sin(e.r)+dz*Math.cos(e.r)]
 }
 const front=(u,v)=>U(...songFront(u,v))
 // 학생생활원 층별 안내와 N0·N5. 지하가 아닌 지상 주차면과 1층 식당, 2층 출입 마당이 같은 자리에서 겹친다.
 const path=(...points)=>points.map(t=>q(...t))
 const rect=(a,b,v,d)=>k.rect(0,a,b,v,d,p)
 const top=y+.022,underside=y-.318,absolute=k.y0+top
 const barrier=(a,b,f,d,lo,hi)=>stacked.wall(rect(a,b,f,d),k.y0+lo,k.y0+hi)
 const post=(s,v,w,b,t)=>stacked.wall(Array.from({length:12},(_,i)=>q(s+w*Math.cos(i*Math.PI/6),v+w*Math.sin(i*Math.PI/6))),k.y0+b,k.y0+t)
 // 아래 통로는 편의점 안쪽 유리문과 남학생동 보조 출입구 사이에서 이어진다.
 for(const [a,b,d] of [[18.254,34.436,-6.887],[-34.2,-3.535,-9.797]]){
  space(a,b,.09,d,y-.27)
  barrier(a,b,.544,d,-1.124,underside+.051)
 }
 const room=(a,b,v,deep,hue,right=false)=>{
  const pts=right?[front(a,v),front(b,v),[18.434,-6.91],[18.434,deep],[6.586,deep],[6.586,-2.667],side(cut+.016,L)]:
   [front(a,v),front(b,v),[-3.535,-1.496],[-17.707,-1.496]]
  const face=path(...pts)
  k.mass(face,-.322,underside+.056,'conc/blank',{autoRoof:false,cope:null,roof:hue})
  stacked.wall(face,k.y0-.671,k.y0+underside+.056)
  const edge=k.edge(0,face),W=edge.L/2
  const low=level(...edge.at(0,.13))+.145-k.y0
  const solid=(u,o,h,w,t,d,c,g=plain)=>k.box(0,u,o,h,w,t,d,c,g,face)
  solid(0,.002,low-.245,2*W,.224+underside-low,.043,hue)
  const starts=right?[[.61,2.996],[4.201,6.411]]:[[.458,2.343],[2.699,4.974],[5.628,7.949],[8.838,11.074],[11.653,13.794]]
  for(const [l,t] of starts){
   const x=l-W,z=t-W
   glazing(k,0,x,z,[[low+.12,low+1.046,1],[low+1.046,low+1.616,0],[low+1.616,y-.929,0],[y-.929,y-.483,1]],{pitch:1.34,o:.052,frame:0x90998e,wide:.067},face)
   for(const h of [.168,1.061,1.575])solid((x+z)/2,.123,low+h,z-x,.049,.051,0xadb2aa)
   solid((x+z)/2,.115,low-.114,z-x+.122,.237,.194,0x9d9d96)
   for(let j=0;j<5;j++)solid((x+z)/2,.097,y-.864+.074*j,z-x-.078,.036,.063,0x7a817d)
  }
  const gaps=right?[.277,3.274,3.908,6.751]:[.278,2.552,5.18,5.448,8.082,8.672,11.357,13.988]
  for(const g of gaps)for(let j=0;j<5;j++)solid(g-W,.042,low+.29+j*.783,.032,.036,.019,0x777670)
  for(let j=1;j<=3;j++)solid(0,.027,low+j*.983,2*W,.009,.005,0x97938a)
  const x=(right?3.593:8.372)-W
  solid(x,.06,low+1.733,.386,.229,.074,0x3f5674,pole)
  solid(x,.1,low+1.786,.223,.026,.029,0xe6e3da)
  return face
 }
 room(45.117,59.242,-.956,-9.797,0xb7b5ab)
 room(73.822,81.081,-.194,-9.147,0xb4aea2,true)
 const plate=(poly,t=.34,tone=0xb37759)=>{
  k.mass(poly,top-t,top,'white/blank',{autoRoof:false,cope:null,roof:tone,soffit:0xe1dfd4})
  stacked.deck(poly,absolute,t)
 }
 // 차양과 외계단 위에는 슬래브를 내려놓지 않는다. 사선 절단면은 발판과 난간이 공유한다.
 const lip=-3.071,leftBack=side(-cut-.024,L),rightBack=side(cut+.024,L),edgeTop=across(cut+.024,mouth)
 const contour=[-34.489,.6,21.4,34.5]
 plate(path(...contour.map(u=>[u,depth(u)]),[34.5,mouth],[-34.489,mouth]))
 plate(path([-34.489,mouth],[lip,mouth],[lip,-10.7],[-17.411,-10.7],[-17.411,-3.149],[-34.489,-3.149]),.34,0x97634f)
 plate(path([lip,leftBack[1]],leftBack,rightBack,[edgeTop,mouth],[34.5,mouth],[34.5,-1.541],[22.29,-1.541],[22.29,-10.7],[lip,-10.7]),.34,0x916450)
 plate(rect(34.5,40.983,4.123,-1.542),.34)
 // 두 건물에 물리는 쪽의 양 끝. 입구와 벽 사이가 보행 가능 범위다.
 barrier(21.972,22.455,-1.484,-10.172,top-.113,top+3.272)
 barrier(-17.794,-17.069,-3.098,-10.692,top-.115,top+3.17)
 // 주차장 위 코너의 후퇴부와 상부 흰 인방
 const fence=(a,v,b,d,height=1.112)=>{
  const L=Math.hypot(b-a,d-v),n=Math.ceil(L/1.472)
  const ux=(d-v)/L*.094,uz=(a-b)/L*.094
  stacked.wall(path([a-ux,v-uz],[b-ux,d-uz],[b+ux,d+uz],[a+ux,v+uz]),absolute-.184,absolute+height)
  for(const h of [.277,.541,.813,height])plainBeam(pt(a,v,top+h),pt(b,d,top+h),h===height?.054:.039,0x848b8c)
  for(let i=0;i<=n;i++)put(lerp(a,b,i/n),lerp(v,d,i/n),top-.031,.055,height+.046,.056,0x797f7d)
 }
 for(const [a,b]of [[-34.401,.6],[.6,21.4],[21.4,34.387]])fence(a,depth(a)-.141,b,depth(b)-.141)
 fence(34.387,depth(34.387)-.141,34.387,4.027)
 fence(34.387,4.027,40.868,4.027)
 fence(40.868,4.027,40.868,-1.536)
 fence(-17.206,-10.591,22.198,-10.591)
 fence(22.198,-10.591,22.198,-10.146)
 fence(lip-.089,mouth+.107,edgeTop+.107,mouth+.107)
 fence(lip-.089,mouth+.107,lip-.089,leftBack[1]-.123)
 fence(lip-.089,leftBack[1]-.123,leftBack[0]-.071,leftBack[1]-.123)
 fence(edgeTop+.107,mouth+.107,rightBack[0]+.088,rightBack[1]+.026)
 // 계단 입구 위로 실제 보가 지나간다. 돌출 하단과 디딤판 사이의 여유를 검사한다.
 for(const [a,b] of [[-34.489,-17.673],[-17.673,.6],[.6,21.4],[21.4,34.5]]){
  const beam=(u,h,o)=>pt(u,depth(u)+o,h)
  plainBeam(beam(a,y-.353,-.319),beam(b,y-.353,-.319),.775,0xe8e8e2,.784)
  plainBeam(beam(a,y+.008,.11),beam(b,y+.008,.11),.141,0xe0e0db,.095)
  if(a> -34)put(a,depth(a)+.126,y-.765,.113,.869,.106,0x959693)
 }
 for(let i=0;i<46;i++){
  const u=-33.75+1.5*i,d=depth(u)
  put(u,d-.325,y-.781,.018,.031,.736,0xbebbb5)
  if(i%2===0){
   put(u,d-1.374,underside-.032,.324,.037,.324,0xb3b3ab,pole)
   put(u,d-1.374,underside-.036,.213,.005,.213,0xebe6d6,pole)
  }
 }
 // 2층과 원주 아래 판 줄눈은 열린 부분에서 수직으로 멎는다.
 for(let i=0;i<46;i++){
  const u=-33.813+i*1.49,d=depth(u)-.316
  const near=u<lip||u>edgeTop?.082:mouth+.012
  put(u,(d+near)/2,top+.002,.019,.013,d-near,0x935239)
  put(u,(d+near)/2,underside-.013,.014,.016,d-near,0xb0ada4)
 }
 for(let i=0;i<8;i++){
  const v=.127+i*.724
  for(const [a,b]of (v>mouth?[[-34.418,34.414]]:[[-34.418,lip],[across(cut+.024,v),34.414]])){
   put((a+b)/2,v,top+.004,b-a,.011,.022,0x92543d)
   put((a+b)/2,v,underside-.011,b-a,.012,.016,0xb1aea3)
  }
 }
 // 1 N2·13 N2·18 N0와 17 N6·18 N5. 낮은 유리 앞의 두 열과 차양 양쪽의 이중·단일 지지.
 const pillar=(u,v,w,ring=false)=>{
  const [s,d]=front(u,v),h=y0(s,d)-.109
  put(s,d,h,w,underside-h+.016,w,ring?0xe1dfd9:0xeeeee8,pole)
  put(s,d,h,w+.014,.296,w+.014,0xbebcb3,pole)
  if(ring)for(const r of [1.52,2.933])put(s,d,h+r,w+.014,.042,w+.014,0x8d8c85,pole)
  post(s,d,w/2+.016,h,underside)
 }
 for(const a of [[28.831,2.337,.534],[31.07,1.808,.562,true],[31.07,.022,.597,true],[37.94,1.804,.573,true],[37.94,.035,.588,true],[44.4,1.852,.544,true],[63.23,1.65,.468],[63.8,1.65,.492],[69.04,1.65,.512],[63.82,-.62,.502],[69.04,-.62,.521]])pillar(...a)
 for(const [a,b]of [[-33.757,-30.182],[-29.59,-25.811],[-24.638,-22.893],[-19.707,-17.782],[28.716,34.29]]){
  const low=floor((a+b)/2)
  glazing(k,0,a,b,[[low,low+.864,1],[low+.864,low+1.418,0],[low+1.418,y-.791,0],[y-.791,y-.304,1]],{pitch:1.559,o:.422,frame:0x939994},p)
  for(const h of [.432,.886,1.339])put((a+b)/2,.534,low+h,b-a,.051,.077,0xadb5af)
  put((a+b)/2,.433,low-.245,b-a,.258,.266,0xabaca6)
 }
 for(const [a,b] of [[-34.236,-33.76],[-30.223,-29.548],[-25.841,-24.614],[-22.913,-22.678],[-19.791,-19.464],[-17.825,-17.668],[28.19,28.742],[34.26,34.559]]){
  const low=floor(a)-.232
  put((a+b)/2,.34,low,b-a,y-low-.249,.714,0xb9b4a8)
  if(b-a>.714)for(const h of [.49,1.465,2.48,3.415]){
   put((a+b)/2,.704,low+h,b-a,.021,.024,0x918f88)
   for(const u of [a+.162,b-.162])put(u,.711,low+h+.177,.037,.039,.023,0x74716f)
  }
 }
 // 1층의 편의점은 남자 기숙사 출입문과 분리된 곳이다.
 const shop=floor(-21.249)
 k.door(0,-21.249,.458,{w:2.963,h:2.459,main:false,path:0,canopy:0,y:shop},p)
 put(-21.208,.843,shop+2.491,4.718,.466,.198,0x85b737)
 put(-21.338,.988,shop+2.438,1.181,.628,.183,0x48366e)
 k.sign(0,-21.338,1.091,shop+2.773,'CU',.485,'#fffef7',p,1.067)
 for(const [u,v]of [[30.47,2.138],[37.87,2.454],[44.4,2.491]]){
  const [s,d]=front(u,v),low=y0(s,d)+.118
  for(const [l,w,h,c]of [[0,.562,.092,0x393a38],[.089,.484,.635,0xba4326],[.356,.5,.161,0xf3eee7],[.719,.51,.054,0xb9361d],[.773,.197,.055,0xa6402a]])put(s,d,low+l,w,h,w,c,pole)
  post(s,d,.255,low-.067,low+.824)
 }
 // 편의점 인방 아래 흰 박스에서 옆으로 벌어지는 두 기기. 용도와 세부 각도는 미확인이다.
 {
  const [a,b]=front(35.65,2.723)
  put(a,b,y-1.151,.214,.27,.199,0xd8d6cc)
  for(const s of [-1,1]){
   plainBeam(pt(a,b,y-1.098),pt(a+.309*s,b+.102,y-1.171),.038,0x625e59)
   plainBeam(pt(a+.309*s,b+.094,y-1.151),pt(a+.368*s,b+.277,y-1.204),.088,0x333632,.131)
  }
 }
 // 편의점 앞 돌출 보를 주차선 각도에 맞추고 두 원주 사이의 진입폭을 남긴다.
 for(let i=0;i<16;i++){
  const u=-33.457+i*1.228,d=depth(u)
  put(u,d-.276,y-.903,1.237,.332,1.135,0xc6c4bd)
  put(u,d+.279,y-.937,1.231,.308,.119,0xd4d1c7)
  put(u-.613,d+.338,y-.936,.03,.309,.026,0x898b8a)
  if(i%3===0)put(u,d-.573,y-.975,.159,.078,.157,0x777874,pole)
 }
 real.soft(real.frame(e,k.y0),-34.203,-17.835,y-.347,floor(-17)-.128,.592,.605)
 real.soft(real.frame(e,k.y0),28.436,34.506,y-.351,floor(22)+.619,.551,.507)
 // 18 N5에서 보이는 덮개 뒤 낮은 수목 띠는 안쪽 통로를 비운다.
 for(const [a,b] of [[-2.16,2.464],[2.747,5.877]]){
  const low=y0((a+b)/2,-1.267)+.121
  put((a+b)/2,-1.282,low-.094,b-a,.362,1.029,0xa99f8d)
  put((a+b)/2,-1.282,low+.263,b-a+.074,.063,1.077,0xc8c2b2)
  for(let i=0;i<(b-a)/.591;i++){
   const u=a+.176+i*.591
   put(u,-1.275,low+.308,.792,.407+.236*Math.cos(3.872*i)**2,.942,[0x476331,0x527041,0x587345,0x37522a][i%4],ball)
  }
  barrier(a,b,-.739,-1.824,low-.14,low+.791)
 }
 // H038N·H039N·SB01N. 큰 창 두 칸의 오른쪽에서 짧은 유리 한 칸, 벽돌 사이 세로로 긴 창과 하부 흰 띠가 이어진다.
 const recess=path(front(81.04,-.198),front(91.567,-.474),front(91.227,-6.471),front(81.158,-5.666))
 k.mass(recess,-.425,underside+.029,'conc/blank',{autoRoof:false,cope:null})
 stacked.wall(recess,k.y0-.628,k.y0+underside+.029)
 const windowEdge=k.edge(0,recess),offset=windowEdge.L*.5
 const detail=(a,v,h,w,H,d,c)=>k.box(0,a-offset,v,h,w,H,d,c,plain,recess)
 const sill=level(...windowEdge.at(0,.1))+.174-k.y0
 for(const [l,r]of [[.34,1.225],[2.563,3.803],[4.456,5.762],[6.44,7.707],[8.413,10.164]]){
  glazing(k,0,l-offset,r-offset,[[sill+.171,sill+1.088,1],[sill+1.088,sill+1.768,0],[sill+1.768,y-.709,0],[y-.709,y-.413,1]],{pitch:1.904,o:.088,frame:0x93988f},recess)
  for(const h of [.198,1.125,1.769])detail((l+r)/2,.141,sill+h,r-l,.055,.066,0xa2a9a9)
  if(l>4&&l<6||l>8){
   const p=(l+r)/2-offset
   k.box(0,p,.383,sill+1.466,r-l-.014,.049,.511,0x84979c,plain,recess)
   k.box(0,p,.596,sill+1.494,r-l,.037,.038,0xaab0aa,plain,recess)
  }
 }
 for(const u of [2.217,4.132,6.101,8.054]){
  detail(u,.215,sill-.275,.642,underside-sill+.271,.508,0x813e31)
  for(let i=0;i<42;i++)detail(u,.474,sill+.094+i*.091,.641,.007,.011,0x653324)
 }
 const railing=gateFrame(...songFront(87.331,.961),songAngle+.076)
 railing.put(0,0,.036,6.461,.447,.243,0xe5e4df)
 railing.put(0,0,.483,6.478,.066,.297,0xf0efea)
 railing.put(0,0,.867,6.427,.04,.036,0x6f7471)
 for(let i=-5;i<=5;i++)railing.put(i*.628,0,.532,.024,.338,.029,0x82867e)
 standFoot(railing,0,0,6.477,.301,.898)
 barrier(34.345,41.053,.346,-.986,y-5,underside)
 const low=floor(30.92)
 put(37.756,-.338,y-4.656,6.826,4.411,1.262,0xb6b5ae)
 glazing(k,0,35.477,39.243,[[low+.936,low+2.411,0],[low+2.411,y-.7,0]],{pitch:.928,o:.384},p)
 put(37.682,3.808,y-.577,6.62,.581,.697,0xebece7)
 for(const u of [34.4,40.61]){
  const h=y0(u,3.528)-.13
  put(u,3.528,h,.373,y-h-.171,.424,0xdddcd3)
  barrier(u-.234,u+.234,3.77,3.293,h,underside)
 }
 // 아래쪽에서 계단을 올려다보면 오른쪽은 콘크리트 벽, 왼쪽은 가는 금속 난간이다.
 const lowStep=y0(stair,v0)+.165,inc=(top-lowStep)/n,t=L/n,angle=e.r+Math.atan2(sn,cs)
 const ST=(a,d,h)=>pt(...side(a,d),h)
 const deckPart=(a,d,h,w,H,D,color,g=plain)=>k.part(...q(...side(a,d)),h,w,H,D,color,angle,g)
 for(let i=0;i<n;i++){
  const d=i*t,b=(i+1)*t,h=lowStep+inc*(i+1)
  const tread=path(side(-cut,d-.0003),side(cut,d-.0003),side(cut,b+.0003),side(-cut,b+.0003))
  stacked.deck(tread,k.y0+h,.237)
  deckPart(0,d+t*.5,h-.237,cut*2,.237,t+.0004,0xc4bcb1)
  deckPart(0,d+.032,h-.022,cut*2,.024,.064,0x81786f)
  for(const m of [.018,.065])deckPart(0,d+m,h+.001,cut*2-.161,.004,.006,0xcec6bd)
 }
 for(const a of [-cut+.056,cut-.023]){
  const [x,z]=q(...side(a,0)),[u,v]=q(...side(a,L)),m=(top-lowStep)/(L*L)
  const grade={x,z,sx:(u-x)*m,sz:(v-z)*m}
  const contour=path(side(a-.067,0),side(a+.067,0),side(a+.067,L),side(a-.067,L))
  stacked.wall(contour,k.y0+lowStep-.279,k.y0+lowStep+(a<0?1.096:1.245),grade)
  plainBeam(ST(a,0,lowStep-.156),ST(a,L,top-.209),.267,0xb4ae9d,.114)
  if(a>0){
   // 낮은 부분의 벽은 2층 마당 모서리까지 막힌다.
   for(let i=0;i<6;i++){
    const d=L*(i+.5)/6
    deckPart(cut+.071,d,lowStep-.22,.146,top-lowStep+.218,L/6+.005,0xadaba2)
    for(let j=1;j<5;j++)deckPart(cut-.002,d,lowStep+.588+.771*j,.021,.029,.028,0x838177)
   }
   continue
  }
  for(const h of [.374,.623,.948])plainBeam(ST(a,.024,lowStep+.091+h),ST(a,L,top+.029+h),h>.9?.054:.031,0x848987)
  for(let i=0;i<=n;i+=2)deckPart(a,t*i+.023,lowStep+inc*i-.107,.034,1.136,.034,0x838984,pole)
 }
 // 14분 32~38초 생활원 영상. 유리문 사이의 포장, 양쪽 원주·돌의자와 진입 유도블록.
 const lane=-4.691
 for(const s of [-3.561,6.525]){
  const g=gateFrame(...q(s,lane),e.r+(s<0?Math.PI/2:-Math.PI/2))
  const h=g.y0+.161
  for(const a of [-1.01,0,1.01])g.put(a,.031,.132,.068,2.805,.105,0xb7bbb9)
  for(const a of [-.497,.497]){
   g.put(a,.026,.189,.942,2.31,.071,0x48565a)
   g.put(a,.067,.32,.913,2.13,.018,0x536168)
   g.put(a,.095,1.529,.929,.102,.061,0xc0c3bf)
   g.put(a,.169,1.109,.049,1.103,.042,0xb4b5ae)
   g.put(a,.159,1.064,.057,.102,.054,0x767874)
  }
  g.put(0,.053,2.606,1.974,.364,.094,0x617073)
  for(const v of [.157,2.51,2.941])g.put(0,.059,v,2.117,.079,.109,0xa4aaa9)
  g.put(0,.165,.135,2.131,.065,.249,0xb7b4aa)
  g.put(-1.232,.121,1.267,.186,.321,.133,0x383735)
  g.put(-1.232,.191,1.383,.137,.093,.014,0x8098aa)
  stacked.wall(path(...[-1,1].flatMap(t=>(t===1?[.144,-.014]:[-.014,.144]).map(d=>[s+Math.sign(-s)*d,lane+1.091*t]))),h-.16,h+2.984)
 }
 for(const a of [-2.364,1.441,5.158])for(const v of [-6.434,-2.814]){
  const b=y0(a,v)
  put(a,v,b-.165,.538,underside-b+.176,.538,0xe7e8e3,pole)
  post(a,v,.278,b-.183,underside)
 }
 for(const a of [-1.211,.268,2.174,3.702,4.796]){
  const b=y0(a,-6.364)
  put(a,-6.364,b+.116,.651,.416,.589,0xacaa9d)
  put(a,-6.364,b+.525,.692,.079,.634,0xd8d3c6)
  barrier(a-.349,a+.349,-6.044,-6.687,b+.046,b+.604)
 }
 for(const [u,v,c]of [[5.919,-3.328,0x8e928c],[5.917,-2.86,0x92989b],[5.913,-2.404,0xa64334]]){
  const b=y0(u,v)+.134
  put(u,v,b,.341,.636,.341,c,pole)
  put(u,v,b+.597,.367,.056,.368,0x74756c,pole)
  post(u,v,.194,b-.05,b+.652)
 }
 // 늦게까지 볕이 드는 안뜰의 낮은 담과 줄무늬. 열린 부분 밖에만 타일을 놓는다.
 for(const [a,b,v]of [[-17.167,4.242,-9.82],[4.396,19.225,-9.811],[-16.225,-3.63,-2.161]]){
  const n=Math.floor((b-a)/.984)
  for(let i=0;i<n;i++){
   const p=a+i*.984
   plainBeam(pt(p,v,top+.009),pt(p+.502,v+.54,top+.009),.014,0xbca391,.126)
   plainBeam(pt(p+.502,v+.54,top+.009),pt(p+.984,v,top+.009),.014,0xbca391,.126)
  }
 }
 // 상층 화단의 관목은 아래 주차장 높이로 떨어지지 않는다.
 const bed=rect(-2.464,4.441,-2.471,-7.665)
 k.mass(bed,top+.002,top+.37,'gray/blank',{autoRoof:false,roof:0x574939,cope:null})
 stacked.wall(bed,absolute,absolute+.516)
 for(let i=0;i<4;i++)k.box(i,0,.009,top+.339,k.edge(i,bed).L+.147,.084,.211,0xc3b9ae,plain,bed)
 for(let i=0;i<8;i++)for(let j=0;j<5;j++){
  const a=-2.034+.797*i,v=-3.122-.934*j+.205*Math.cos(i),h=.482+.375*Math.sin(6*i+j*8)**2
  put(a,v,top+.358,h+.728,h,h+.861,[0x426037,0x506334,0x3e6337,0x55704a][(i*7+j)%4],ball)
 }
 for(const [s,v,h]of [[3.003,-3.684,3.014],[-1.306,-5.733,2.798],[1.518,-5.621,3.965],[-.302,-3.327,3.357]]){
  put(s,v,top+.392,.162,h,.166,0x574633,pole)
  for(let i=0;i<4;i++){
   const x=s+.546*Math.sin(i*2.974+s),z=v+.563*Math.cos(1.488*i),y=top+h-1.356+i*.498
   plainBeam(pt(s,v,top+h*.5),pt(x,z,y+.5),.096,0x5d5138)
   put(x,z,y,2.075-i*.171,1.608,2.206-i*.16,[0x436538,0x35532e,0x4c693e,0x3a5b34][i],ball)
  }
 }
 // 17 N6·18 N5·H040~043N. 비가림은 도로 쪽이 높고 안뜰로 기울어진다.
 const hood=(a,v)=>{
  const [u,d]=front(60.1+8.65*a+.132*v,-.72-.15*a-3.09*v)
  return pt(u,d,lerp(underside-.036,y0(u,d)+2.378,v))
 }
 const panel=[]
 for(let i=0;i<=8;i++){
  const t=i/8,A=hood(t,0),B=hood(t,1)
  if(i<8){
   const C=hood(t+.125,1),D=hood(t+.125,0)
   panel.push(...A,...B,...C,...C,...D,...A)
  }
  plainBeam(A,B,.079,0x45645d,.063)
 }
 for(let j=0;j<=5;j++)plainBeam(hood(0,j/5),hood(1,j/5),j===5?.126:.067,0x446859)
 const skin=new T.BufferGeometry()
 skin.setAttribute('position',new T.Float32BufferAttribute(panel,3));skin.computeVertexNormals()
 const cover=new T.Mesh(skin,new T.MeshStandardMaterial({color:0x408775,transparent:true,opacity:.792,side:T.DoubleSide,roughness:.521,depthWrite:false}))
 cover.receiveShadow=true;cover.castShadow=true;cover.userData.idx=k.id;model.add(cover);pickables.push(cover)
 for(const a of [.013,.375,.71,.988]){
  const [u,d]=front(60.1+8.65*a+.066,-2.442-.15*a),low=y0(u,d)
  const base=pt(u,d,low+.142)
  for(const v of [0,1]){
   const end=hood(a,v)
   plainBeam(base,end,.084,0xabab9e)
   // 실제 가새의 경사를 따라 판정한다. 발 사이와 아래 통로의 높이를 합치지 않는다.
   for(let j=0;j<8;j++){
    const p=j/8,k=(j+1)/8
    const x=lerp(base[0],end[0],p),z=lerp(base[2],end[2],p),X=lerp(base[0],end[0],k),Z=lerp(base[2],end[2],k)
    const rim=[[x-.069,z-.049],[x+.069,z+.049],[X+.069,Z+.049],[X-.069,Z-.049]]
    stacked.wall(rim,lerp(base[1],end[1],p)-.043,lerp(base[1],end[1],k)+.043)
   }
  }
  post(u,d,.119,low,low+.267)
 }
 // 거치대 세 줄의 삼각 고리. 개인 이동수단을 추가하지 않는다.
 for(const s of [61.828,64.869,67.498]){
  const g=gateFrame(...songFront(s,-3.274),songAngle)
  const w=s===67.498?2.221:2.794
  for(const d of [-.421,.421])g.put(0,d,.161,w,.061,.072,0x707472)
  for(let j=0;j<Math.round(w/.458);j++){
   const x=.231+j*.458-w/2
   for(const l of [-.066,.066]){
    g.bar([x+l,-.421,.214],[x+l,-.174,.649],.038,0xa6aeac)
    g.bar([x+l,-.174,.649],[x+l,.421,.214],.037,0xbabeba)
   }
  }
  standFoot(g,0,0,w,.941,.683)
 }
 // 낮은 유리실의 개폐턱과 환기구
 for(const u of [29.532,30.913,32.287,33.65]){
  const lo=floor(u)
  put(u,.543,y-.686,.977,.349,.074,0x82857e)
  for(let i=0;i<6;i++)put(u,.592,y-.661+.05*i,.964,.024,.047,0xb2b4af)
  for(const h of [.907,1.301])put(u,.551,lo+h,.949,.056,.065,0xc8ccca)
 }
 put(28.453,.732,floor(28)+1.742,.226,.217,.046,0x43577e)
 put(28.453,.768,floor(28)+1.791,.162,.047,.043,0xeeeeea)
 // 오른쪽 열람실 앞의 낮은 흰 담 위에 가로봉과 작은 반원형 난간이 보인다.
 {
  const [u,v]=front(74.404,1.246),[a,b]=front(84.121,.979)
  const g=gateFrame(...q((a+u)*.5,(b+v)*.5),songAngle+.0266)
  g.put(0,0,.05,9.761,.379,.347,0xecece5)
  g.put(0,0,.408,9.83,.053,.375,0xd5d7cd)
  for(let i=0;i<=8;i++){
   const x=-4.773+i*1.19325
   g.put(x,0,.438,.043,.411,.051,0x909392,pole)
   if(i===8)continue
   g.bar([x,0,.846],[x+1.19325,0,.846],.046,0x7f8683)
   for(let j=0;j<7;j++){
    const p=t=>[x+.596625-.269*Math.cos(t*Math.PI/7),0,.453+.269*Math.sin(t*Math.PI/7)]
    g.bar(p(j),p(j+1),.024,0xa9aaa4)
   }
  }
  standFoot(g,0,0,9.837,.389,.876)
 }
 // 전면 바닥과 원주 사이 보행 띠는 주차열에서 시작한다. 상판은 해당 높이의 보행으로만 선택한다.
 land.extra.push(()=>{
  const F=songFront
  const pavers=(x,z)=>{const [a,b]=songPlace(x,z);return [(a-62.92)/6.48,1-(b-.01)/6.48]}
  const patio=surface(768)
  patio.fillStyle='#6d6a62';patio.fillRect(0,0,768,768)
  for(let i=0;i<54;i++)for(let j=0;j<27;j++){
   const x=i*768/54,y=j*768/27,v=Math.floor(j/7),u=Math.floor(i/13.51)
   const shade=['#a26958','#b57762','#ae705f','#b47462','#ae7359'],sand=['#978d7d','#a5947f','#aca08d','#aa9f8a','#a49583'],gray=['#887d71','#93918a','#84857c','#928879','#928e83']
   patio.fillStyle=(v===2?u%2?gray:shade:u%2?shade:sand)[(j*7+i*23+i*j)%5]
   patio.fillRect(x+.41,y+.45,13.399,27.531)
  }
  const walk=[F(28.278,2.57),F(45.109,2.485),F(62.92,1.922),F(62.92,6.862),F(69.4,6.746),F(69.4,1.784),F(84.297,1.341),F(84.451,-.741),F(81.109,-.649),F(72.651,-.71),F(69.109,-3.92),F(59.672,-3.872),F(59.199,-1.199),F(45.044,-1.131),q(-17.619,.039),q(-34.316,.097)]
  const inset=rect(-3.542,6.655,1.211,-8.707)
  const stairBed=path([6.438,4.781],side(cut,0),side(cut,L),[6.433,-2.141])
  // SB04N. 녹색 주차칸에서 북측 외부계단에 닿는 네모 포장.
  const north=[F(-1.198,2.072),F(28.91,2.543),F(29.184,-3.48),F(18.344,-3.445),F(14.061,-2.956),F(-1.198,-2.284)]
  const links=[walk,inset,stairBed,north]
  const insideWalk=(x,z)=>x>101&&x<171&&z>38&&z<127&&links.some(poly=>inside(poly,x,z))
  stacked.entry(inset);stacked.entry(walk)
  cnueTiles.push({patches:links,h:.073,c:patio,uv:pavers,first:true})
  // 주차열 앞 보도는 차도와 나누고 남은 판석에서만 보행 높이가 올라간다.
  const reserve=(x,z)=>insideWalk(x,z)||x>114&&x<178&&z>58&&z<129&&inside(p,x,z)
  clearBeds(reserve);land.paved.push(reserve)
  for(let i=0;i<34;i++){
   const s=-3.416+i*.291
   const b=y0(s,lane)+.158
   put(s,lane,b+.001,.285,.013,.284,0xdfac49)
   for(const d of [-.089,-.03,.03,.089])put(s,lane+d,b+.013,.263,.012,.024,0xe3b24e)
  }
 })
}

designs[18]=k=>{
 k.posts??=[]
 k=painted(k)
 const {rooms,lounge,balcony,foot,H,story,red,cream,base,upper,beige,white}=songFacade(k,false)
 const j=6,SW=7,NW=8,y=11.61-k.y0,top=59.47-k.y0
 const e=k.edge(6),front=k.edge(7),dark=0x515c61,metal=0xb2b6b4
 k.mass(k.p,foot-.22,H,{all:'white/blank',7:[[foot+story,'cnDorm/blank'],[H,'white/blank']]},{autoRoof:false,cope:null,roof:0xb1a895})
 // 주차장 쪽 네 칸만 앞으로 내민 격자이다. 계단 쪽의 두 칸은 6층까지 붉은 돌이다.
 rooms(SW,-9.68,2.86,4,1,true,(i,t)=>t<2&&(i===9||i===10))
 rooms(SW,2.86,9.706,2,4,false)
 rooms(j,-14.839,8.41,7,1,true)
 lounge(j,8.41,14.835,12)
 const sky=foot+9*story
 // 최근 남서쪽 사진에서는 붉은 틀의 옆면에도 공용실 두 층을 가로지른 유리벽이 보인다.
 k.box(SW,-7.641,1.327,sky,7.259,2*story,.246,0x4f5253)
 glazing(k,SW,-10.938,-4.123,[[sky+.127,sky+2.75,0],[sky+2.75,sky+3.159,1],[sky+3.159,sky+5.929,0]],{o:1.576,pitch:1.321,frame:0x645f5a})
 for(const x of [-11.194,-3.793])k.box(SW,x,1.562,sky-.213,.537,2*story+.486,1.121,0x9d3b50)
 for(const h of [sky-.245,sky+story*2-.171])k.box(SW,-7.464,1.554,h,7.958,.517,1.367,0xa43b52)
 for(const h of [sky+1.414,sky+story+1.37])k.box(SW,-7.464,1.731,h,6.809,.051,.065,0x6d706a)
 // 도서관에서 본 오목한 안벽의 세로창과 서로 다른 두 줄의 발코니
 rooms(NW,1.036,8.091,2,5,false)
 bays(k,NW,-8.11,-4.448,foot-.238,foot+4*story,[],base,{o:.474})
 bays(k,NW,-8.11,-4.448,foot+4*story,H+.618,[],beige,{o:.462})
 bays(k,NW,-4.448,.999,foot-.231,H+.43,[],upper)
 balcony(NW,-4.546,-1.327,2.57)
 k.box(NW,-1.173,1.343,foot-.218,.372,H-foot+.978,2.93,0xd7d3ca)
 k.box(NW,-.093,2.604,foot-.243,2.493,H-foot+1.058,.461,0xddd9cf)
 for(let r=0;r<13;r++){
  const z=foot+story*r
  k.box(NW,-.105,2.843,z+.312,2.448,.022,.037,0x998e7b)
  k.box(NW,-1.173,1.408,z+.312,.381,.04,2.82,0xa39e92)
 }
 k.box(NW,-.131,1.523,H+.798,2.678,.119,3.035,0xb6afa3)
 k.box(NW,-3.029,1.454,H-.078,3.497,.291,2.708,0xcfc9ba)
 // 서향 사진의 중간 세로 샤프트, 북단의 엇갈린 단창과 뒤쪽 작은 돌출부
 bays(k,0,-6.131,-4.238,foot-.221,H+.612,[],upper)
 rooms(0,-4.238,2.185,2,0,false)
 balcony(0,2.217,5.741,2.11)
 k.box(0,5.912,1.058,foot-.233,.381,H-foot+.876,2.341,0xdcdad1)
 k.box(0,4.14,1.14,H-story*2,3.85,2*story+.53,2.257,0xd7d5ce)
 for(const r of [11,12])glazing(k,0,3.062,4.697,[[foot+story*r+.926,foot+story*r+2.376,0]],{floors:[foot+story*r,foot+story*(r+1)],pitch:.87,o:2.322})
 for(const [m,u,v,d] of [[0,-6.819,-4.871,.433],[9,-3.427,-2.086,.338]]){
  k.box(m,(u+v)/2,d-.142,foot-.266,v-u,H-foot+.107,.291,0x37434b)
  for(let i=0;i<13;i++){
   const h=foot+story*i
   glazing(k,m,u,v,[[h+.108,h+1.328,0],[h+1.328,h+2.544,0],[h+2.544,h+story,1]],{floors:[h,h+story],pitch:1.12,o:d+.052,frame:0x748086})
  }
 }
 rooms(9,-2.077,3.501,2,2,false)
 for(const f of [1,2,3,4,5]){
  const L=E(k,f)
  if(f===1){
   bays(k,f,-L,L,foot-.218,H+.38,[],upper)
   for(let r=0;r<13;r++)glazing(k,f,-1.415,-.324,[[foot+story*r+.704,foot+story*r+2.427,0]],{floors:[foot+story*r,foot+story*(r+1)],pitch:1.21,o:.581})
  }else if(f===3||f===5)rooms(f,-L,L,1,1,false)
  else bays(k,f,-L,L,foot-.223,H+.386,[],upper)
 }
 k.box(3,0,.462,foot-.056,.176,H-foot,.186,0x939998,pole)
 // 동측은 성토된 지면, 서쪽은 테라스 밑의 1층이다. 공용부와 같은 높이에서 위층에 들어간다.
 k.mass(k.p,0,foot-.215,{all:'cnDorm/blank',0:'cream/blank',1:'cream/blank'},{autoRoof:false,cope:null})
 bays(k,7,-9.678,9.679,y-.01,foot-.186,[],base,{o:.389})
 bays(k,j,-14.815,14.836,y-.361,foot-.181,[],base,{o:.263})
 const entry=11.361
 k.door(j,entry,.381,{y:y+.015,h:2.504,w:3.724,canopy:1.157,main:false,path:0})
 for(const s of [7.863,14.039])glazing(k,j,s-.666,s+.666,[[y+.229,foot-.714,0]],{pitch:.695,o:.483})
 k.box(j,entry,1.608,y+2.541,4.477,.544,.156,0xddd8cd)
 k.box(j,entry,1.689,y+3.066,4.498,.045,.146,0x8f7f6e)
 k.sign(j,entry,1.74,y+2.813,'송백관',.331,'#594634',k.p,3.794)
 for(const t of [-1,1]){
  k.box(j,entry+t*1.34,.533,y+.267,.872,1.721,.018,0x526769)
  k.box(j,entry+t*.514,.563,y+1.075,.477,.156,.041,0x7c8e8b)
  k.box(j,entry+t*1.858,.504,y+.013,.106,2.517,.15,0x92978f)
 }
 // 옥상. 도서관 쪽의 수직 판벽과 남서쪽에서 떠 보이는 얇은 지붕, 금색 입체 교명
 for(const i of [0,1,2,3,4,5,6,7,8,9]){
  const L=E(k,i),h=i===7?1.237:.56
  k.box(i,0,.123,H-.066,L*2+.386,h,.361,0xddd9cd)
  k.box(i,0,.167,H+h-.073,L*2+.469,.093,.439,0xd2cfc7)
 }
 k.box(SW,-4.171,.601,H-.086,11.318,1.374,.99,0xe9e4d9)
 for(const [o,c]of [[1.236,0x744220],[1.368,0xcb924d],[1.486,0xe5b566]])letters(k,SW,-4.11,o,H+.763,'춘천교육대학교',1.283,1.353,c)
 const roof=(a,b,c,d,y,h,t=0xbdbab1)=>k.mass(k.rect(j,a,b,c,d),y,y+h,'cream/blank',{roof:t,cope:null,autoRoof:false})
 roof(-4.15,6.91,-6.634,-10.885,H,3.62)
 roof(.142,6.613,-8.028,-14.149,H,3.974,0xb5b1a6)
 roof(-10.639,-4.534,-2.494,-11.994,H,1.315,0xc1c5c1)
 for(const u of [-8.775,-5.011])k.box(j,u,-6.78,H+1.327,1.852,.137,3.596,0x757f84)
 k.box(SW,2.73,-6.847,H+2.686,15.52,.29,11.18,0xbfbbae)
 k.box(SW,2.73,-1.268,H+2.856,15.717,.098,.17,0xe5e3d8)
 for(const s of [-4.568,3.105,10.046]){
  for(const v of [-1.784,-11.858])k.box(SW,s,v,H,.172,2.707,.172,0xb3b2ac,pole)
 }
 for(let r=0;r<12;r++){
  const a=-12.872+r*1.111
  k.box(j,a,-1.738,H,.92,1.17,.922,0xdfded4)
  k.box(j,a,-1.738,H+1.17,.64,.071,.638,0x636767,pole)
 }
 for(const v of [-7.37,-13.126]){
  k.box(SW,-.306,v,H+3.943,.104,top-H-3.951,.105,metal,pole)
  if(v===-7.37)for(let i=0;i<3;i++)k.box(SW,-.306,v,H+4.186+.214*i,1.269-i*.197,.046,.054,0x7b7f7e)
 }
 songNorth(k,y)
}
// 북쪽의 식당 등 공용부. 현관은 도서관 길에서 보도 높이로, 외부 계단은 도로변 주차장 쪽에서 접근한다.
function songNorth(k,deckY){
 const p=dormCourt(),e=k.edge(0,p),d=e.at
 const wing=[d(-49.607,-2.141),d(-49.607,-32.161),d(-35.57,-32.161),d(-35.57,-2.141)]
 const north=k.edge(0,wing),west=k.edge(3,wing)
 const a=north.at,side=west.at
 const front=-5.674,base=8.082-k.y0,cap=base+6.117,y=deckY
 const put=(s,o,h,w,t,L,c,g=plain)=>k.box(0,s,o,h,w,t,L,c,g,wing)
 const sideBox=(s,o,h,w,t,L,c,g=plain)=>k.box(3,s,o,h,w,t,L,c,g,wing)
 const stone=facingPanels(0xece8e2,1.38,.774,0xb6b2aa)
 const rust=facingPanels(0xdb916f,1.524,.772,0x93543b)
 // 북서쪽은 온전한 보행 공간으로 열고 깊이가 있는 유리벽과 좌우로 다른 문설주를 만든다.
 const recess=k.notch(0,-12.251,3.24,.834,wing)
 k.mass(recess,base-.857,base+3.467,'white/blank',{autoRoof:false,cope:null})
 k.mass(wing,base+3.467,cap,{all:'white/blank',1:'cnDorm/blank'},{autoRoof:false,cope:null,roof:0xb6876c})
 solid.push(['송백관 북쪽 현관',0,recess,[]])
 bays(k,0,-15.112,6.065,base+3.39,cap,[],stone,{poly:wing,o:.491,depth:.432})
 bays(k,0,-15.111,-12.237,base-1.515,base+3.396,[],stone,{poly:wing,o:.49,depth:.387})
 bays(k,0,3.223,15.179,base-.984,base+3.401,[],rust,{poly:wing,o:.271,depth:.215})
 bays(k,0,6.065,15.18,base+3.389,cap,[],rust,{poly:wing,o:.26,depth:.191})
 put(0,.092,cap-.01,30.367,.171,.843,0xc7bdb5)
 for(let i=0;i<11;i++)put(.1+i*.62,-7.092,cap+.013,.03,.016,13.984,0x987767)
 for(const u of [-10.554,-8.619,-2.306,-.725,.974,2.8]){
  put(u,.501,base+3.99,.273,.527,.057,0x605e5a)
  for(let i=0;i<8;i++)put(u,.561,base+4.006+i*.061,.29,.026,.06,0xb5b3af)
 }
 // H047K·W64K. 끝의 고정창은 가림살이 없고 나머지 세 칸은 상부만 환기창이다.
 for(const u of [5.544,8.132,10.72,13.308]){
  const fixed=u>13,bottom=base+.457,top=base+(fixed?2.898:2.821)
  put(u,.304,bottom-.019,1.312,top-bottom+.017,.079,0x534d4c)
  put(u,.352,bottom+.029,1.182,top-bottom-.107,.024,fixed?0x95acac:0x576e74)
  put(u,.369,bottom+.036,1.173,.643,.023,0x71868a)
  for(const t of [-1,1])put(u+t*.611,.361,bottom,.051,top-bottom,.102,0x84776d)
  for(const h of [bottom,bottom+.713,top-.055])put(u,.383,h,1.231,.054,.058,0x948b82)
  put(u,.412,bottom-.073,1.381,.069,.198,0xc9b9a7)
  if(!fixed){
   put(u,.377,base+1.529,1.212,1.254,.036,0x645c57)
   for(let i=0;i<16;i++)put(u,.412,base+1.564+i*.078,1.186,.054,.074,0xb5afaa)
  }
 }
 // 금속 양문함, 배관과 바닥의 점검구.
 put(3.978,.538,base+.714,1.717,1.192,.557,0x685e55)
 for(const s of [3.556,4.398])put(s,.823,base+.731,.825,1.157,.046,0x837c73)
 for(const [s,h]of [[3.887,1.206],[4.06,1.216],[3.881,1.673]])put(s,.861,base+h,.043,.14,.053,0x514c45)
 put(3.978,.526,base+1.888,1.77,.051,.672,0x9e978c)
 for(const [u,b,t]of [[3.524,-.114,.719],[4.816,-.135,3.39],[14.882,-.183,6.178]]){
  put(u,.428,base+b,.09,t-b,.093,0x8e857e,pole)
  for(let r=.265;r<t;r+=1.56)put(u,.428,base+r,.133,.056,.139,0x605950,pole)
 }
 put(14.715,.406,base-.243,.089,6.371,.101,0x675a50,pole)
 for(const s of [3.21,15.083])put(s,.711,level(...a(s,.711))+.138-k.y0,.58,.035,.369,0x7b7165)
 for(const [u,v] of [[-12.245,-8.139],[-3.254,3.23]]){
  glazing(k,0,u,v,[[base-.334,base+.723,1],[base+.723,base+1.344,0],[base+1.344,base+3.382,0]],{pitch:1.348,o:-.612,frame:0x919692,wide:.081,open:0},wing)
  put((u+v)/2,-.443,base+1.267,v-u,.049,.107,0xbbc3c0)
  put((u+v)/2,-.418,base+1.065,v-u,.079,.092,0x61686a)
 }
 for(const u of [front-2.469,front+2.469]){
  put(u,.092,base-.411,.334,3.635,1.687,0xf0ede9)
  put(u,.947,base-.08,.149,3.297,.104,0xc4c8c3)
  for(const t of [-1,1])put(u+t*.14,.991,base-.11,.072,3.351,.124,0xf6f5ed)
 }
 put(front,.091,base+2.962,5.285,.299,1.676,0xf0f0eb)
 put(-4.504,.132,base+3.315,15.697,.109,1.173,0xd0cdc6)
 real.soft(real.frame(north,k.y0),-12.235,3.223,base+3.315,base+1.158,-.394,.459)
 put(front,-.464,base-.08,4.791,3.121,.369,0x2e383d)
 k.door(0,front,-.154,{w:4.432,h:2.882,y:base,approach:7.126,path:0,canopy:0,trim:0x999e9a,pairs:2,hardware:0xb07c40},wing)
 // 현수막은 게시 시기별로 내용이 바뀌므로 틀과 바탕색만 표현한다.
 put(front,.531,base+2.428,4.057,.617,.052,0xc0d7d9)
 put(front,.568,base+2.418,4.067,.093,.051,0x81af64)
 put(front+1.68,.57,base+2.441,.682,.494,.041,0x6c9dba)
 for(const u of [-2.08,-.79,.52,1.79])put(front+u,.23,base+1.31,.173,.215,.038,0xdddddf)
 for(const u of [front-1.22,front+1.22])for(const v of [-.097,.097])put(u+v,.288,base+.682,.054,.913,.06,0xb88a48)
 // 유리면과 문설주를 보행 경계로 쓴다. 파인 입면의 배경까지 들어가지 않는다.
 const wall=(u,v,o,l,h=base+3.374)=>stacked.wall(k.rect(0,u,v,o,l,wing),k.y0+base-.461,k.y0+h)
 wall(-12.299,3.269,-.512,-.906)
 wall(front-2.457,front+2.457,-.019,-.643)
 for(const s of [front-2.469,front+2.469])wall(s-.215,s+.215,1.048,-.62)
 wall(3.195,4.853,.861,.056)
 wall(-15.095,-12.221,.481,-.117)
 wall(3.211,15.144,.336,-.083)
 for(const [u,v]of [[-12.19,-8.209],[-2.983,3.164]]){
  const n=Math.round((v-u)/1.36),w=(v-u)/n
  for(let i=0;i<=n;i++)put(u+i*w,-.446,base-.221,.127,3.557,.09,0x8d9996)
  for(let i=0;i<n;i++){
   const x=u+w*(i+.5)
   put(x,-.493,base-.216,w-.101,.887,.027,0x637c80)
   put(x,-.481,base+.762,w-.104,.479,.026,0x678082)
   put(x,-.474,base+1.765,w-.11,1.564,.024,0x647576)
   put(x,-.451,base+1.726,w-.112,.044,.023,0xa9b0aa)
   put(x,-.493,base+1.304,w-.092,.349,.029,0x354449)
  }
 }
 put(-12.78,.526,base+1.127,.751,.564,.078,0xe6e4dc)
 put(-12.78,.578,base+1.131,.752,.294,.039,0x364c86)
 put(-12.762,.609,base+1.247,.521,.037,.036,0xf2f3ee)
 for(const t of [-1,1]){
  const arrow=(s,h)=>{const [x,z]=a(s,.611);return [x,k.y0+base+h,z]}
  plainBeam(arrow(-12.523,1.256),arrow(-12.67,1.256+t*.11),.046,0xf3f5ee)
 }
 // H049K·H050K. 정면 유리 쪽 고리 세 개. 반대쪽에는 벽에 기댄 자전거만 보인다.
 const rack=-.957
 const hb=level(...a(rack,.618))+.154-k.y0
 put(rack,.711,hb-.092,2.868,.094,1.293,0x995645)
 for(const u of [rack-.765,rack,rack+.765]){
  for(const x of [u-.12,u+.12]){
   const tube=(v,y)=>{const [X,Z]=a(x,v);return [X,k.y0+hb+y,Z]}
   cnueTube(tube(1.103,.025),tube(.936,.664),.048,0x393c3b)
   cnueTube(tube(.936,.664),tube(.377,.044),.042,0x474741)
   put(x,.948,hb+.618,.083,.128,.086,0xc7a561,pole)
  }
  put(u,.932,hb+.65,.254,.061,.066,0xa08358)
  put(u,1.107,hb,.421,.033,.11,0x45423c)
 }
 wall(rack-1.034,rack+1.037,1.143,.147,hb+.71)
 for(const v of [.489,.59])put(rack,v,hb,.042+2.69,.035,.037,0x585750)
 const drain=-10.753,hg=level(...a(drain,.463))+.147-k.y0
 put(drain,.463,hg-.046,2.963,.045,.281,0x4d4842)
 for(let i=0;i<44;i++)put(drain-1.449+i*.067,.463,hg,.026,.012,.282,0x8a8a7d)
 // 어긋난 마름모 모양 현관석. 삼각형 정점과 발 높이를 같은 식으로 맞춘다.
 const path=[a(front-3.116,-.31),a(front+3.054,-.31),a(front+3.768,2.438),a(front+.617,4.995),a(front-2.673,4.624)]
 const h0=k.y0+base+.133
 const [x0,z0]=a(front,0),[u0,v0]=a(front,1)
 const grad=(x,z)=>(x-x0)*(u0-x0)+(z-z0)*(v0-z0)
 const yAt=(x,z)=>h0-.0283*grad(x,z)
 const slope=path.map(([x,z])=>yAt(x,z)-k.y0)
 const points=path.map(([x,z])=>new T.Vector2(x,z)),vertices=[]
 const vertex=i=>[path[i][0],k.y0+slope[i],path[i][1]]
 for(const [i,j,l]of T.ShapeUtils.triangulateShape(points,[]))vertices.push(...vertex(i),...vertex(l),...vertex(j))
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.computeVertexNormals()
 const slabs=surface(512)
 slabs.fillStyle='#8a7a6e';slabs.fillRect(0,0,512,512)
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
  slabs.fillStyle=['#b6a694','#bdad9a','#c1b09e','#bcaa9a','#b3a698'][(i*3+j*j)%5]
  slabs.fillRect(512*i/6,512*j/6,84,84)
 }
 const uv=[]
 for(let i=0;i<vertices.length;i+=3){
  const x=vertices[i],z=vertices[i+2]
  uv.push(((x-x0)*(z0-v0)+(z-z0)*(u0-x0))/3.859,grad(x,z)/3.859)
 }
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 const floor=new T.Mesh(geo,new T.MeshStandardMaterial({map:texture(slabs),side:T.DoubleSide}))
 floor.receiveShadow=true;model.add(floor);pickables.push(floor)
 for(let i=0;i<path.length;i++){
  const A=vertex(i),B=vertex((i+1)%path.length)
  plainBeam([A[0],A[1]-.095,A[2]],[B[0],B[1]-.095,B[2]],.197,0xaaa393,.069)
 }
 platforms.push((x,z)=>x>114&&x<133&&z>35&&z<54&&inside(path,x,z)?yAt(x,z):undefined)
 // W100N·H045N. 주차장 방향 정면에서 하단과 상단 경사 사이 수평 참이 보인다.
 // 보도 위에서 시작해 원주 뒤로 끝나는 실제 계단 폭을 두고 난간과 다리 아래를 분리한다.
 const step0=6.895,n1=10,n2=14,tread=.298,w=3.154,off=2.014
 const low=level(...side(step0,off))-k.y0+.151,top=y+.022,rise=(top-low)/(n1+n2)
 const mid=step0-tread*n1,next=mid-1.268,left=next-tread*n2,landing=low+n1*rise,end=-4.154
 // 항공의 작은 원은 낮은 부속동 옥상 위에 있다. 길 중심으로 사용하지 않는다.
 const circle=(R,h,col)=>{
  const [x,z]=a(7.854,-5.879)
  k.part(x,z,h,2*R,.026,2*R,col,0,pole)
 }
 for(const [i,c]of [0xbd836c,0xd7ab94,0xaa735c,0xc89475,0xa26d5c].entries())circle(4.706-i*.911,cap+.019+i*.027,c)
 const sideTop=cap+.006
 bays(k,3,-7.049,7.072,low-.481,sideTop,[[-3.169,3.526,low+.732,low+3.876]],stone,{o:.421,depth:.281,poly:wing,div:4})
 for(const h of [1.839,2.904])sideBox(.173,.326,low+h,6.716,.079,.124,0x9eaaaa,plain)
 for(let i=0;i<5;i++)sideBox(-3.149+1.666*i,.361,low+.714,.093,3.202,.157,0xb1b9b3)
 sideBox(6.411,.468,low+.799,.656,1.026,.063,0xe2e3df)
 for(const [b,t]of [[1.607,.49],[1.343,.27],[1.101,.39]])sideBox(6.402,.514,low+b,t,.027,.032,0x63798c)
 const step=(s,v,h)=>{const [x,z]=side(s,v);return [x,k.y0+h,z]}
 const sRect=(a,b,c,d)=>k.rect(3,a,b,c,d,wing)
 function partOfStair(s,u,h,depth){
  const plan=sRect(u-.0001,s+.0001,off+w/2,off-w/2)
  stacked.deck(plan,k.y0+h,depth)
  sideBox((s+u)/2,off,h-depth,s-u,depth,w,0xc1bcb4)
 }
 function hand(a,b,u,h,t){
  const run=a-b,[x,z]=side(a,u),[X,Z]=side(b,u)
  const grade={x,z,sx:(X-x)*(t-h)/(run*run),sz:(Z-z)*(t-h)/(run*run)}
  stacked.wall(sRect(b-.007,a+.007,u+.096,u-.096),k.y0+h-.399,k.y0+h+1.065,grade)
  for(const height of [-.31,.297,.556,.792,1.043]){
   plainBeam(step(a,u,h+height),step(b,u,t+height),height<0?.25:.047,height<0?0xb9b4ae:0x909992,height<0?.137:.053)
  }
  const n=Math.ceil((a-b)/1.379)
  for(let i=0;i<n;i++){
   sideBox(lerp(a,b,i/n),u,lerp(h,t,i/n)-.079,.057,1.145,.061,0x838786)
  }
 }
 for(const [start,count,h]of [[step0,n1,low],[next,n2,landing]]){
  for(let i=0;i<count;i++){
   const s=start-i*tread,l=h+rise*(i+1)
   partOfStair(s,s-tread,l,.226)
   sideBox(s-.052,off,l-.019,.091,.021,w-.013,0x7a7770)
   sideBox(s-.136,off,l+.001,.016,.006,w-.033,0x928f86)
   for(let j=0;j<4;j++)sideBox(s-.144,off-1.063+j*.712,l+.001,.012,.005,.277,0x9d968a)
  }
 }
 partOfStair(mid,next,landing,.256)
 partOfStair(left,end,top,.316)
 for(const u of [off-w/2+.08,off+w/2-.083]){
  hand(step0,mid,u,low+rise,landing)
  hand(mid,next,u,landing,landing)
  hand(next,left,u,landing+rise,top)
  hand(left,end,u,top,top)
  sideBox(end,u,top-.059,.061,1.124,.065,0x828988)
 }
 // 흰 처마 밑의 보와 사선 지지. 맞은편 기둥이 윗길을 막지 않도록 하부 높이로 한정한다.
 const q=(a,b,c,f)=>k.rect(0,a,b,c,f,p),bridge=(s,b,h,W,t,D,c,g=plain)=>k.box(0,s,b,h,W,t,D,c,g,p)
 const pt=(u,v,h)=>{const [x,z]=d(u,v);return [x,k.y0+h,z]}
 function join(a,b,front,back){
  const plan=q(a,b,front,back)
  stacked.deck(plan,k.y0+top,.377)
  bridge((a+b)/2,(front+back)/2,top-.377,b-a,.374,front-back,0xe4e1d8)
  bridge((a+b)/2,(front+back)/2,top-.034,b-a,.034,front-back,0xb37759)
 }
 const turn=-42.5885-end
 join(turn,-35.577,4.312,off-w/2-2.141)
 join(-35.577,-34.488,4.312,-2.999)
 function guard(x,z,X,Z){
  const l=Math.hypot(X-x,Z-z),n=Math.ceil(l/1.284),a=.082*(Z-z)/l,b=.082*(x-X)/l
  stacked.wall([d(x-a,z-b),d(X-a,Z-b),d(X+a,Z+b),d(x+a,z+b)],k.y0+top-.17,k.y0+top+1.133)
  for(const h of [.268,.547,.819,1.098])plainBeam(pt(x,z,top+h),pt(X,Z,top+h),.05,0x888e86)
  for(let i=0;i<=n;i++)bridge(lerp(x,X,i/n),lerp(z,Z,i/n),top-.019,.062,1.137,.067,0x777d7c)
  plainBeam(pt(x,z,top-.328),pt(X,Z,top-.328),.751,0xe5e3dd,.277)
 }
 guard(turn+.093,1.367,turn+.093,4.183)
 guard(turn+.093,4.183,-34.371,4.183)
 guard(-34.371,4.183,-34.371,2.657)
 guard(-35.478,-1.597,-35.478,-2.916)
 guard(-35.478,-2.916,-34.389,-2.916)
 for(const [u,v,w,l]of [[-37.991,3.817,.751,.824],[-34.218,3.827,.562,.557],[-38.148,.23,.459,.469]]){
  const h=level(...d(u,v))-k.y0-.176
  bridge(u,v,h,w,top-h-.251,l,0xe2e2dc,u===-34.218?pole:plain)
  stacked.wall(q(u-w*.57,u+w*.57,v+l*.57,v-l*.57),k.y0+h,k.y0+top-.228)
  if(w>.7)for(let i=0;i<4;i++)bridge(u,v,h+.448+i*.946,w+.014,.022,l+.012,0xb2b1ae)
 }
 for(const t of [-1,1])plainBeam(pt(-38.096,3.716,top-2.409),pt(-38.198,3.66+t*1.491,top-.452),.173,0xd4d3cb,.247)
 // H047K. 골목 끝은 낮은 처마 밑의 회색 양문과 옆창이다. 후면 연장 깊이는 추정.
 const lo=15.01,hi=19.194,back=-6.422,rim=hi+.281,grade=base+.59
 const annex=k.rect(0,lo,hi,back,-14.039,wing)
 k.mass(annex,base-.264,cap-.213,'cnDorm/blank',{autoRoof:false,cope:null,roof:0xb29683})
 wall(lo,hi,back+.074,-14.041,cap)
 wall(hi,rim+.053,.667,-14.27,cap)
 // 양옆 적갈색 판석 줄눈을 외벽과 잇는다.
 bays(k,0,lo,hi,base-.109,cap-.213,[],rust,{poly:wing,o:back+.074,depth:.069})
 bays(k,1,-7.053,7.032,base-.137,cap,[],rust,{poly:wing,o:.06,depth:.06})
 put((lo+hi)/2,back-.164,cap-.217,hi-lo+.12,.096,.536,0xc4b7a5)
 const door=16.161
 put(door,back+.164,grade-.041,1.837,2.232,.143,0x584d45)
 for(const t of [-1,1]){
  put(door+t*.421,back+.261,grade,.822,2.13,.085,0x93908e)
  put(door+t*.137,back+.34,grade+.967,.184,.05,.087,0x5a5249)
  put(door+t*.179,back+.391,grade+.992,.129,.036,.066,0xc3bcb3)
  for(const h of [.289,1.727])put(door+t*.803,back+.312,grade+h,.03,.162,.057,0x716d67)
  put(door+t*.8,back+.452,grade+2.117,.068,.136,.795,0x545052)
 }
 put(door,back+.563,grade+2.206,2.176,.115,1.029,0xd3ccc0)
 put(door,back+1.046,grade+2.121,2.221,.114,.109,0x78786f)
 put(door,back+.359,grade-.184,2.091,.185,.811,0xbdb4a6)
 stacked.deck(k.rect(0,15.115,17.207,back+.756,back+.085,wing),k.y0+grade,.171)
 put(18.021,back+.109,grade+1.284,1.254,1.062,.087,0x4b5353)
 for(const u of [17.438,17.803,18.198,18.614])put(u,back+.174,grade+1.291,.061,1.055,.092,0xaba7a3)
 for(const h of [1.265,2.316])put(18.021,back+.181,grade+h,1.282,.062,.117,0xc7c6be)
 for(const u of [15.306,17.267]){
  put(u,back+.19,grade,.095,cap-grade-.242,.087,0xb7b5af,pole)
  for(let i=0;i<3;i++)put(u,back+.181,grade+.322+i*1.562,.113,.045,.118,0x776f63,pole)
 }
 const wc=(hi+rim)*.5
 const pin=(v,h)=>{const [x,z]=a(wc,v);return [x,k.y0+base+h,z]}
 for(const [v,z,m,n]of [[.687,-.771,2.193,2.311],[-.771,-6.512,2.311,5.891],[-6.512,-14.165,5.891,5.912]]){
  const g=new T.BoxGeometry(.294,1,v-z)
  const pos=g.attributes.position
  for(let i=0;i<pos.count;i++){
   const high=pos.getY(i)>0,o=pos.getZ(i)*north.sign+(z+v)/2
   const [x,Z]=a(wc+pos.getX(i),o)
   pos.setXYZ(i,x,k.y0+base+(high?lerp(m,n,(o-v)/(z-v)):-.391),Z)
  }
  g.computeVertexNormals()
  const mesh=new T.Mesh(g,new T.MeshStandardMaterial({color:0xebe8df,side:T.DoubleSide}))
  mesh.receiveShadow=mesh.castShadow=true
  model.add(mesh);pickables.push(mesh)
  plainBeam(pin(v,m),pin(z,n),.193,0xcfcac2,.348)
 }
 for(let j=0;j<9;j++)put(wc-.15,-.529-j*1.291,base-.174,.018,Math.min(5.911,2.436+j*.774),.016,0xbbb9af)
 // 경계석과 보도. 임시 적치물은 두지 않는다.
 for(let j=0;j<17;j++){
  const v=.736-j*.42
  put(18.927,v,level(...a(18.927,v))+.113-k.y0,.416,.173,.42,0xb7ac9f)
 }
 for(let j=0;j<6;j++){
  put(15.082,.358+j*.405,base+.198,.108,.165,.404,j%2?0xebe3d1:0x9b4d42)
 }
 // H047K·H050K. 윗판이 넓은 은색 보행등은 차도용 긴 등주와 구분된다.
 for(const [s,o]of [[13.974,3.853],[1.796,4.106]]){
  const base=level(...a(s,o))-k.y0+.196
  put(s,o,base,.287,.079,.287,0xb1b0a8)
  put(s,o,base+.043,.116,4.187,.116,0x858483,pole)
  put(s,o,base+.045,.172,.706,.172,0x969189,pole)
  put(s,o+.048,base+.864,.116,.336,.052,0x4f4d4a)
  for(const [t,w,h,c]of [[3.871,.253,.138,0x747674],[4.005,.381,.292,0xe5e4dd],[4.104,.498,.033,0x797e7f],[4.244,.541,.03,0x8a8986],[4.383,.741,.063,0x686866],[4.443,.508,.068,0x969597]])put(s,o,base+t,w,h,w,c,pole)
  for(const r of [-.164,.164])put(s+r,o,base+4.027,.025,.36,.024,0x65686a)
  stacked.wall(k.rect(0,s-.153,s+.153,o+.152,o-.152,wing),k.y0+base-.168,k.y0+base+4.321)
 }
 land.extra.push(()=>{
  const square=[d(-54.71,-31.916),d(-53.46,-18.58),d(-55.315,-10.488),d(-60.08,1.082),d(-35.108,2.419),d(-35.108,-2.159),d(-49.463,-2.159),d(-49.463,-31.916)]
  const bed=k.rect(0,14.061,19.857,4.279,-6.542,wing)
  // 보도에서 옆문으로 들어가는 길에 자동으로 생긴 관목은 흰 옹벽 너머 관목띠에 잇는다.
  let bushesMoved=0
  for(const shrubs of [bushes,petals])for(const item of shrubs)if(inside(bed,item[0],item[1])){
   const j=bushesMoved++
   const [x,z]=a(20.314+(j%3)*.778,-.437-Math.floor(j/3)*.824-j%3*.483)
   item[0]=x;item[1]=z
  }
  const service=[a(14.765,4.462),a(19.214,5.769),a(19.236,-6.538),a(14.765,-6.538)]
  const covers=(x,z)=>inside(square,x,z)||inside(wing,x,z)||inside(service,x,z)||inside(annex,x,z)
  clearBeds((x,z)=>covers(x,z)||x>120&&x<129&&z>42&&z<52)
  land.paved.push(covers)
  const brick=surface(512),tints=['#a99b8e','#afa196','#a09183','#b3a399','#b8ac9d','#a2988c','#b2a395']
  brick.fillStyle='#72665e';brick.fillRect(0,0,512,512)
  for(let i=-1;i<16;i++)for(let j=0;j<32;j++){
   brick.fillStyle=tints[(49+i*i+j*j*3+5*i*j+j)%7]
   brick.fillRect(i*32+16*(j%2),j*16,31,15)
  }
  const map=texture(brick)
  map.center.set(.5,.5);map.rotation=north.r
  paving(service,0xe7e6de,.154,map)
  paving(square,0xfffaf5,.146,map)
  for(let j=0;j<3;j++){
   const v=1.09+.967*j
   paving([a(14.706,v),a(19.195,v+.117),a(19.195,v+.369),a(14.706,v+.268)],0xc09183,.17,map)
  }
  for(const s of [-.896,1.69,4.226,6.841,9.496,12.365]){
   const o=1.01+Math.abs(s-5.896)*.014
   paving([a(s,o),a(s+.951,o),a(s+.973,o+2.789),a(s,o+2.789)],0xce948a,.171,map)
  }
  for(let i=0;i<9;i++){
   const u=-58.914+2.388*i
   paving([d(u,-2.68),d(u+.966,-2.68),d(u+.966,.721+(u+60)*.052),d(u,.721+(u+60)*.052)],0x9e6752,.182)
  }
  for(let i=0;i<5;i++){
   const o=1.139+i*.672
   paving([a(-14.48,o),a(-10.256,o),a(-10.256,o+.091),a(-14.48,o+.091)],0x825745,.177)
  }
 })
}

// 행정본관 개축 현장. A13은 가설문, E32·G11은 2026년 10월 말 사진의 차폐판 위쪽만 근거로 쓴다.
// 가려진 뒷벽·지붕과 높이는 임시 외피다. 구본관 입면이나 조감도의 완공 문·차량 램프를 쓰지 않는다.
land.extra.push(()=>{
 const g=gateFrame(-10.061,-.991,-.3205),p=g.at,top=g.y0
 const site=[[-40.036,-12.303],[40.109,-12.303],[40.109,3.041],[30.621,12.231],[-40.036,12.231]]
 const bound=site.map(a=>p(...a))
 clearBeds((x,z)=>inside(bound,x,z))
 land.paved.push((x,z)=>inside(bound,x,z))
 solid.push(['행정본관 개축 가림막',0,bound,[]])
 const point=(u,v,y)=>{const [x,z]=p(u,v);return [x,top+y,z]}
 const dark=0x696e71,edge=0xb9bfc0,copper=0xb46241,stone=0xc8b69c
 const corrugation=surface(384,256)
 for(let i=0;i<16;i++){
  const v=i*24
  corrugation.fillStyle=i%4?'#b9c1c4':'#b6bec0';corrugation.fillRect(v,0,24,256)
  corrugation.fillStyle='#848e92';corrugation.fillRect(v+3,0,6,256)
  corrugation.fillStyle='#cbd1d1';corrugation.fillRect(v+15,0,6,256)
 }
 const m=new T.MeshStandardMaterial({map:texture(corrugation),metalness:.146,roughness:.695,side:T.DoubleSide})
 function hoarding(a,b){
  const [x,z]=p(...a),[u,v]=p(...b),span=Math.hypot(u-x,v-z),n=Math.ceil(span/2.623),az=-Math.atan2(v-z,u-x)
  const pt=(t,h)=>{
   const X=lerp(x,u,t),Z=lerp(z,v,t)
   return [X,level(X,Z)+h,Z]
  }
  for(let i=0;i<=n;i++){
   const [X,y,Z]=pt(i/n,0)
   if(i<n)for(const h of [.212,1.537,3.115])plainBeam(pt(i/n,h),pt((i+1)/n,h),.047,dark,.075)
   part(X,y-.16,Z,.086,3.359,.092,0x869499,az,plain)
  }
  const sheet=new T.PlaneGeometry(span,3.401,n*3,1),q=sheet.attributes.position,A=sheet.attributes.uv
  for(let i=0;i<q.count;i++){
   const t=q.getX(i)/span+.5,X=lerp(x,u,t),Z=lerp(z,v,t)
   q.setXYZ(i,X,level(X,Z)+(q.getY(i)>0?3.121:-.28),Z)
   A.setX(i,t*span/2.385)
  }
  sheet.computeVertexNormals()
  const mesh=new T.Mesh(sheet,m);mesh.castShadow=mesh.receiveShadow=true;model.add(mesh)
 }
 for(const j of [0,1,3,4])hoarding(site[j],site[(j+1)%5])
 const a=site[2],b=site[3],loc=t=>a.map((v,i)=>lerp(v,b[i],t))
 hoarding(a,loc(.183));hoarding(loc(.819),b)
 const A=point(...loc(.182),4.783),B=point(...loc(.82),4.783)
 for(const end of [loc(.182),loc(.82)]){
  const t=point(...end,4.783)
  plainBeam(point(...end,-.132),t,.169,0x5a5f61)
  plainBeam(point(...end,4.761),point(...end,5.184),.086,0x969b9a)
 }
 for(const h of [0,.366])plainBeam([A[0],A[1]+h,A[2]],[B[0],B[1]+h,B[2]],.075,0x6d7475)
 for(let i=0;i<12;i++)plainBeam(point(...loc(.182+i*.0532),4.786+.363*(i%2)),point(...loc(.182+(i+1)*.0532),4.786+.363*(1-i%2)),.035,0x687071)
 // 새 건물의 남쪽 유리 띠와 한 단 높은 적갈색 상부. 가림막 안쪽의 현황을 넘겨짚지 않도록 바닥 접점은 불투명하게 둔다.
 const center=-4.24,sill=3.015,head=10.433
 g.put(-2.237,-.288,-.617,57.632,13.557,15.78,0xb7ac9e,plain)
 g.put(-2.237,-.29,12.933,57.714,.195,15.781,0xb6b3ac,plain)
 g.put(-2.24,-.5,13.129,57.539,.079,15.474,0xaca9a2,plain)
 function front(a,b,v,h,H,n,isStone=false){
  const mid=(a+b)/2,L=b-a,dx=L/n
  g.put(mid,v-.127,.046,L,h-.042,.38,0xada79d,plain)
  g.put(mid,v-.055,h,L,head-h,.165,isStone?stone:0x42535a,plain)
  for(let i=0;i<n;i++){
   const u=a+(i+.5)*dx
   g.put(u,v+.153,head,dx-.019,H-head,.314,i%4===1?0xb06446:copper,plain)
   if(isStone)continue
   for(const [k,[lo,hi]]of [[h,5.373],[5.373,6.457],[6.457,8.486],[8.486,9.127],[9.127,head]].entries()){
    g.put(u,v+.094,lo+.027,dx-.046,hi-lo-.053,.108,[0x527d84,0x587a83,0x6e9aa3,0x90a8ae,0x82a8b2][k],plain)
    g.put(u,v+.171,lo,dx,.046,.059,0x3e5157,plain)
   }
   g.put(u-dx*.5,v+.184,h,.054,head-h,.088,0x4a5351,plain)
  }
  for(let j=1;j<4;j++)g.put(mid,v+.312,lerp(head,H,j/4),L,.017,.017,0x934d33,plain)
  g.put(mid,v+.064,H,L+.097,.092,.608,0xbeb5aa,plain)
  g.put(mid,v-.912,12.921,L,.214,2.097,0xa8a49e,plain)
  if(H>13.154)g.put(mid,v-1.113,13.133,L,H-13.13,2.24,0x995f44,plain)
 }
 front(-31.053,-23.963,7.831,sill,13.264,4,true)
 front(-23.963,-15.084,7.831,sill,13.264,5)
 front(-15.084,-11.86,7.831,sill,13.264,2,true)
 front(-11.86,3.38,8.932,sill,13.809,9)
 front(3.38,6.819,7.836,sill,13.253,2,true)
 front(6.819,18.293,7.836,sill,13.253,7)
 front(18.293,26.579,7.836,sill,13.253,5,true)
 for(const u of [-11.83,3.341])g.put(u,8.326,0,.216,13.796,1.468,0x995b40,plain)
 // 동쪽 접근로에서 보이는 밝은 기둥과 위층 창
 for(let i=0;i<7;i++){
  const v=-7.832+i*2.148
  g.put(26.732,v+1.074,2.958,.306,7.599,2.155,0x465a62,plain)
  for(let k=0;k<2;k++)g.put(26.908,v+1.074,3.019+3.761*k,.129,3.552,1.546,k?0x538089:0x5d888d,plain)
  g.put(27.013,v,-.154,.483,11.157,.491,0xd9c6aa,plain)
  g.put(26.968,v+1.074,10.668,.398,2.556,2.122,copper,plain)
 }
 g.put(27.014,7.19,0,.476,10.699,.507,0xd3c0a7,plain)
 g.put(27.021,-.331,13.229,.621,.112,15.807,0xbdb7aa)
 // 화상에서 보이는 윗단 사다리와 황금색 마크 윤곽
 for(const u of [center-1.299,center-.768])g.put(u,9.271,13.14,.054,1.272,.048,0x90908d,plain)
 for(let i=0;i<4;i++)g.put(center-1.034,9.275,13.296+i*.321,.593,.046,.053,0x999693,plain)
 const emblem=[[-.731,.127],[-.379,.127],[-.511,.337],[-.329,.418],[-.039,.124],[-.119,.358],[.026,.492],[.162,.411],[.21,.142],[.65,.262],[.378,.064],[.061,.043],[.317,-.165],[.096,-.499]]
 for(const v of [9.278,9.319])for(let j=1;j<emblem.length;j++){
  const a=([u,h])=>point(center+2.613+u,v,11.978+h)
  plainBeam(a(emblem[j-1]),a(emblem[j]),v<9.3?.135:.072,v<9.3?0x734021:0xf4c263,.054)
 }
})

// 옛 본관 남쪽 원형과 강의동·과학관 앞 포장
land.extra.push(()=>{
 // @−26,22 A·N0. 원형 정원의 초록 경계는 길 중심에서 안쪽으로 반폭 물린다.
 const c=gateFrame(-25.846,25.02,0),at=c.at
 clearBeds((x,z)=>Math.hypot(x+25.846,z-25.02)<10.56)
 const point=(a,r)=>at(r*Math.cos(a),r*Math.sin(a))
 // 2번과 닿는 북측은 공사 중 남은 차로 안쪽 선에서 먼저 자른다.
 const radius=t=>Math.min(8.481,7.897/Math.max(.05,.314*Math.cos(t)-.949*Math.sin(t)))
 const ring=Array.from({length:72},(_,j)=>{
  const t=(j*5-170)*Math.PI/180
  return point(t,radius(t))
 })
 const road=D.roads[32][1]
 const north=[...road.slice(0,4).reverse(),D.roads[2][1][7],...road.slice(28).reverse(),...ring.slice(0,34).reverse()]
 cnueEntries.push(north)
 reservePaving(north)
 for(let i=0;i<ring.length;i++){
  const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length],a=(x+u)*.5,b=(z+v)*.5
  const d=Math.hypot(x-u,z-v),r=-Math.atan2(v-z,u-x)
  part(a,level(a,b)+.021,b,d-.006,.141,.155,i%4?0xb8b5a8:0xb0ad9e,r,plain)
 }
 // 가운데는 낮게 분지한 한 나무다. 수관은 정밀 원장에 두고 지면에서 보이는 곁가지만 더한다.
 for(const r of [.28,1.95,3.12,4.34,5.569]){
  const x=Math.cos(r),z=Math.sin(r)
  c.bar([.08*x,.08*z,.224],[.396*x,.396*z,1.277],.099,0x624c35)
  c.bar([.396*x,.396*z,1.277],[1.153*x,1.153*z,2.418],.074,0x695038)
 }
 // 사진 속 바깥 고리의 끊김과 안쪽 둥근 전정목이다. 가지 아래의 틈과 길이는 추정이다.
 const breaks=[-166,-137,-109,-71,-39,6,55,82,136,163,194]
 for(let i=1;i<breaks.length;i++){
  const a=breaks[i-1]+2.811,b=breaks[i]-2.811
  const n=Math.max(1,Math.ceil((b-a)/9.384))
  for(let j=0;j<n;j++){
   const t=(a+(b-a)*(j+.5)/n)*Math.PI/180
   const h=.769+.077*Math.cos(2*t),r=radius(t)-1.142
   for(const delta of [0,-.902]){
    const [x,z]=point(t,r+delta)
    bushes.push([x,z,h+.063*Math.sin(i+j),1.503+.108*Math.cos(j),delta?0x95ac63:0x96ad61])
   }
  }
 }
 for(let i=0;i<16;i++){
  const t=(i+.333)*Math.PI/8
  const [x,z]=point(t,3.768+.178*Math.sin(3*t))
  bushes.push([x,z,.858+.213*Math.cos(t*2),1.866,i%3?0x8eaa57:0x849b4e])
 }
 // 강의동 남측. 낮게 다듬은 수관 사이 현관으로 비껴 들어가는 보행 공간을 비운다.
 for(const [x,z,h,w]of [[2.694,-23.712,.597,1.244],[3.65,-23.443,.61,1.317],[5.944,-22.641,.762,1.532],[8.923,-21.547,.711,1.411],[10.162,-21.116,.751,1.395],[15.803,-19.242,.647,1.483],[18.584,-18.179,.752,1.313],[19.681,-17.731,.771,1.352],[21.091,-17.288,.742,1.409]])bushes.push([x,z,h,w,h>.72?0x83a066:0x9cae6e])
 // 강의동과 과학관의 입구를 기존 보행로와 잇는다.
 paving([[-24.13,-35.945],[-18.551,-35.937],[-19.47,-31.63],[22.8,-16.339],[20.276,-11.723],[-17.56,-24.266],[-27.261,-28.073]],0xa9a59c,.132)
 paving([[-7.61,-27.58],[1.311,-24.476],[-1.774,-15.104],[-10.448,-18.116]],0xb7b2a9,.153)
 // 가림막 밑면의 흙이 잔디로 덮이지 않게 한다.
 paving(D.areas[2][1],0xc6b292,.086)
 // 주 진입로 서측 게시판
 const g=gateFrame(-86.746,151.616,-2.384)
 for(const a of [-3.9,0,3.9])g.put(a,0,0,.14,2.38,.14,0x4f6558)
 g.put(0,0,.64,8,1.57,.15,0x42614f)
 g.put(0,0,2.23,8.38,.14,.64,0x637870)
 for(let i=0;i<7;i++)g.put(-3.33+i*1.11,.086,.78,1.02,1.18,.04,i%2?0xd8d4c8:0xd1d9d5)
 // 10월 30일 E33~37·41·42·51~52. 운동장과 도로 사이의 영구 본부석의 천장과 양쪽 지주를 연속된 아치에 연결한다.
 // 항공 촬영 때 트랙을 덮은 노란 단과 청백색 천막은 이 사진과 양사 사진에 없어 상시 시설에서 제외했다.
 const s=gateFrame(-110.205,7.756,-.8054),p=s.at,off=(u,v,y)=>{const [x,z]=p(u,v);return [x,s.y0+y,z]}
 const base=[p(-19.169,-2.914),p(-18.962,-8.987),p(12.563,-8.987),p(12.345,-4.684),p(11.991,-3.796),p(11.991,5.416),p(-12.022,5.416),p(-12.022,-2.698)]
 const apron=[p(-6.959,-16.445),p(6.952,-16.445),p(6.952,-9.657),p(6.546,-9.557),p(6.113,-9.107),p(5.971,-8.416),p(5.953,-4.132),p(-5.924,-4.132),p(-5.947,-8.418),p(-6.114,-8.979),p(-6.488,-9.422),p(-6.959,-9.616)]
 // 정차 공간 안쪽은 점자블록과 연석이 끊긴다. 차도와 보도, 돌단 앞 블록은 중복 면 없이 붙인다.
 for(const q of [base,apron])reservePaving(q)
 cnueEntries.push(apron)
 const patio=surface(1024)
 patio.scale(32,32);patio.translate(19.25,9.06)
 patio.fillStyle='#928e81';patio.fillRect(-19.25,-9.06,32,32)
 const palette=['#b8b4aa','#b4b0a7','#b7b4ac','#8e8a83','#c6b9aa','#cbc9c2','#b4a49a','#bd9880','#c99777','#ccc1b4','#a9a597','#a7a397']
 for(let j=-30;j<18;j++)for(let i=-62;i<41;i++){
  const seed=Math.abs(Math.floor(238127*Math.sin(i*13.17+j*4.893)))%26
  patio.fillStyle=palette[seed<12?seed:seed%3]
  patio.fillRect(i*.316,j*.315,.302,.3)
 }
 // 21.6 #2 흰 점무늬·앞쪽 잔디블록. Y018K 계단 뒤 보차 경계가 직선에서 원호로 바뀐다.
 patio.fillStyle='#ded9cb'
 for(let i=-10;i<=10;i++)patio.fillRect(i*.948,4.725,.311,.307)
 for(let i=-41;i< -30;i++)for(let j=-10;j<17;j++){
  patio.fillStyle='#aaa488';patio.fillRect(i*.30,j*.312,.29,.30)
  patio.fillStyle='#87835c';patio.fillRect(i*.30+.037,j*.312+.033,.211,.228)
 }
 patio.fillStyle='#8f887c';patio.fillRect(-8.36,-4.19,16.72,7.458)
 for(const d of [-1,1]){
  const a=d<0?-18.994:6.045,L=d<0?12.97:6.29
  patio.fillStyle='#ce9c35';patio.fillRect(a,-7.995,L,.316)
  patio.fillStyle='#e5b948';for(let i=0;i<4;i++)patio.fillRect(a,-7.949+i*.074,L,.028)
 }
 cnueTiles.push({p:base,h:.038,c:patio,uv:(x,z)=>[((x+110.205)*Math.cos(s.r)-(z-7.756)*Math.sin(s.r)+19.25)/32,1-((x+110.205)*Math.sin(s.r)+(z-7.756)*Math.cos(s.r)+9.06)/32]})
 for(const d of [-1,1]){
  const a=d*5.994
  ribbon([p(a,-4.127),p(a,-8.321),p(a*1.04,-9.022),p(a*1.118,-9.597)],.143,.15,0xc9c8be,model,false)
 }
 // Y016~19K·21.5 #26,30·21.6 #2,18. 돌단의 경기장 쪽은 막힌 긴 면이고 보도 쪽 중앙에서만 단을 세 번 오른다.
 // 사진마다 벗겨 두기도 하는 바닥 매트는 일반 개방 중인 4월 로드뷰를 따른다. 횡단 치수는 사진 비율 추정이다.
 const front=3.294,rear=-4.141,cut=-3.387,half=8.061,gap=2.214
 const block=(a,b,l,h,y,t,c)=>s.put((a+b)/2,(l+h)/2,y,b-a,t,h-l,c,plain)
 const podium=(a,b,l,h,y,pad)=>{
  block(a+.016,b-.016,l+.014,h-.014,-.15,y+.08,0xaaa69d)
  block(a,b,l,h,y-.07,.07,0xcac6ba)
  if(pad)block(a+.024,b-.024,l+.024,h-.024,y,.025,0x9e493c)
  stacked.deck([p(a,l),p(b,l),p(b,h),p(a,h)],s.y0+y+(pad?.025:0),1)
 }
 podium(-half,half,cut,front,.553,true)
 for(const d of [-1,1]){
  const [a,b]=d<0?[-half,-gap]:[gap,half]
  podium(a,b,rear,cut,.553,true)
  // 하부 점검판과 세로 줄눈
  for(let i=1;i<6;i++)s.put(a+(b-a)*i/6,rear+.013,.173,.013,.313,.008,0x847f74,plain)
  s.put(d*4.149,rear+.008,.194,.37,.212,.018,0x858580,plain)
  s.put(d*4.149,rear-.003,.203,.349,.192,.009,0xa9a79f,plain)
  for(let i=0;i<8;i++)s.put(d*(half-.012),front-.7-i*.918,.153,.012,.333,.012,0x847f74,plain)
 }
 for(let i=1;i<11;i++)s.put(half*(i/5.5-1),front-.012,.156,.013,.33,.014,0x8a8479,plain)
 s.put(0,front-.003,.169,.483,.269,.027,0x8f8c81,plain)
 s.put(0,front+.012,.185,.457,.241,.009,0xa4a297,plain)
 s.put(-.172,front+.018,.261,.017,.063,.008,0x565951,plain)
 for(let j=0;j<2;j++){
  const v=rear+j*(cut-rear)/2
  podium(-gap,gap,v,v+(cut-rear)/2,.254+j*.149,false)
  for(let i=-1;i<=1;i++)s.put(i*1.21,v+.006,.234+j*.149,.011,.021,.019,0x958f83,plain)
 }
 const matTop=front-.776,matBack=cut+.057
 block(-7.235,7.235,matBack,matTop,.578,.009,0x434b64)
 // 접합형 표면의 얇은 홈은 매트 기단 위에서만 이어진다.
 for(let i=-17;i<=17;i++)s.put(i*.401,(matBack+matTop)/2,.587,.011,.007,matTop-matBack,0x666a7d,plain)
 for(let i=1;i<15;i++)s.put(0,matBack+i*.394,.587,14.47,.007,.012,0x707384,plain)
 for(let i=-19;i<=19;i++){
  const u=i*.403
  for(const [v,d] of [[(matTop+front)/2,.711],[-3.728,Math.abs(u)<gap?0:.703]])if(d)s.put(u,v,.578,.01,.005,d,0xb1624a,plain)
 }
 // 08.1 #15·58.0 #1·Y017K. 앞의 두 기초에서 하나의 흰 아치가 지붕 너머로 기울어 올라가며
 // 뒷기둥 두 개가 아치에 닿는다. 전면 유리의 내민 프레임과 상부의 쌍 인장재를 분리했다.
 const W=19.531,back=-5.143,lip=3.352,end=5.361
 const slope=v=>4.278+.144*v,high=v=>slope(v)+.547
 const frameLine=(u,v,z,t,w,color)=>plainBeam(off(u,v,slope(v)+z),off(u,lip,slope(lip)+z),t,color,w)
 frameLine(0,back,.272,.542,W,0xa9adab)
 for(let i=0;i<=20;i++){
  const u=W*(i/20-.5)
  for(const h of [-.004,.551])frameLine(u,back,h,.015,.021,h>0?0x8b908d:0x747879)
  for(const v of [back-.032,lip+.029])s.put(u,v,slope(v)+.003,.018,.547,.024,0x696e6f,plain)
 }
 for(let i=0;i<=9;i++){
  const v=back+i*(lip-back)/9
  s.put(0,v,slope(v)-.015,W,.024,.022,0x757979,plain)
  s.put(0,v,high(v),W,.014,.02,0x969996,plain)
  for(const d of [-1,1])s.put(d*(W/2+.009),v,slope(v),.027,.534,.019,0x747b7a,plain)
 }
 for(const v of [back-.028,lip+.036])for(const h of [-.019,.517])s.put(0,v,slope(v)+h,W+.046,.049,.087,0x9b9f9d,plain)
 // 유리판과 지지 캔틸레버
 const pane=new T.Mesh(new T.BoxGeometry(W+.103,.028,Math.hypot(end-lip,.144*(end-lip))),new T.MeshStandardMaterial({
  color:0xb6d9d5,transparent:true,opacity:.37,depthWrite:false,roughness:.214,metalness:.09
 }))
 const mid=(lip+end)/2
 pane.position.set(...off(0,mid,high(mid)+.051))
 pane.rotation.set(-Math.atan(.144),s.r,0,'YXZ')
 pane.receiveShadow=true;model.add(pane)
 const awning=(v,h,w,t,c)=>s.put(0,v,high(v)+h,w,t,.034,c,plain)
 awning(end,.043,W+.085,.044,0x809792)
 for(let i=-9;i<=9;i++){
  const u=i*1.075
  const along=(a,b,y,t,d,c)=>plainBeam(off(u,a,high(a)+y),off(u,b,high(b)+y),t,c,d)
  along(lip-.107,end-.139,-.067,.141,.087,0x757974)
  along(lip-.084,end-.135,.013,.036,.149,0xaaaca4)
  along(lip-.088,end-.124,-.142,.032,.148,0x999d9a)
  along(lip+.068,end,.048,.023,.02,0x8a9b96)
  for(const v of [lip+.208,end-.254])for(const d of [-1,1]){
   s.put(u+d*.08,v,high(v)-.013,.094,.071,.06,0x63696a,plain)
   cnueTube(off(u+d*.108,v,high(v)+.016),off(u+d*.108,v,high(v)+.077),.058,0x6e7875)
  }
 }
 // 최상단과 기초를 잇는 곡선의 좌우 폭을 같은 매개변수로 맞춘다.
 const arch=a=>{
  const b=Math.sqrt(Math.max(0,1-a*a)),h=.775+6.797*b
  return [10.665*a,4.882-b*(8.97+.55*b),h]
 }
 cnueCurve(Array.from({length:43},(_,i)=>off(...arch(Math.sin((i/42-.5)*Math.PI)))),.315,0xe1e0d8,83,22)
 const skin=new T.MeshStandardMaterial({color:0xbab7ac,roughness:.86})
 for(const dir of [-1,1]){
  const foot=(u,v)=>gateFrame(...p(u,v),s.r-Math.PI/2)
  const X=10.665*dir,U=9.059*dir
  const frontBase=foot(X,4.882),rearBase=foot(U,-4.215)
  frontBase.shape([[-1.32,-.36],[-1.32,.225],[.296,1.292],[1.581,.14],[1.581,-.36]],{skin,depth:1.586,y:s.y0-frontBase.y0})
  rearBase.shape([[-.84,-.347],[-.84,.505],[.601,1.045],[.966,-.347]],{skin,depth:1.445,y:s.y0-rearBase.y0})
  standFoot(s,X,4.963,1.761,2.83,1.363)
  standFoot(s,U,-4.131,1.567,1.858,1.193)
  cnueCurve([[U,-4.215,.794],[dir*9.174,-4.061,2.51],[dir*9.206,-3.598,3.276],[dir*9.257,-3.135,3.757],[dir*9.206,-2.314,4.017],arch(.864*dir)].map(a=>off(...a)),.281,0xdfdfd7,28,16)
  // 기초 위 철판·볼트와 머리를 부딪힐 수 있는 아랫부분
  for(const [u,v,h,k] of [[X,4.736,.958,.659],[U,-4.23,.825,.375]]){
   plainBeam(off(u,v-.508,h-k*.508),off(u,v+.508,h+k*.508),.07,0x878988,.992)
   for(const dx of [-.405,.405])for(const b of [-.388,.388]){
    const a=off(u+dx,v+b,h+k*b+.032)
    cnueTube(a,[a[0],a[1]+.096,a[2]],.088,0x656c6e)
   }
  }
  for(let i=0;i<6;i++){
   const [a,b,y]=arch(dir*Math.cos(.018+i*.047))
   standFoot(s,a,b,.823,.733,y+.309)
  }
 }
 for(let i=-5;i<=5;i++){
  const a=i*.113
  for(const d of [-1,1]){
   const [u,v,h]=arch(a+d*.004)
   const x=i*1.648+d*.054
   const q=off(x,lip-.165,high(lip-.165)+.063)
   cnueTube(off(u,v,h-.152),q,.033,0x868e92)
   s.put(x,lip-.165,high(lip-.165),.067,.098,.187,0x62686b,plain)
  }
 }
 // 21.6 #2와 21.5 #26. 앞끝의 검은 등과 아래 정사각 매입등 두 줄
 for(const dir of [-1,1])for(const u of [1.333,4.046,6.782])for(const v of [-2.204,.625]){
  const mount=(y,t,w,c)=>plainBeam(off(dir*u,v-.302,slope(v-.302)-y),off(dir*u,v+.302,slope(v+.302)-y),t,c,w)
  mount(.023,.063,.682,0x898982)
  mount(.063,.026,.592,0xe8e4cf)
 }
 s.put(0,2.874,4.214,18.294,.558,.376,0x777c7b,plain)
 for(let i=-4;i<=4;i++){
  const u=i*1.831
  s.put(u,3.091,4.125,.384,.424,.257,0x353a3a,plain)
  s.put(u,3.223,4.166,.311,.332,.018,0x848a85,plain)
  s.put(u,3.237,4.195,.271,.286,.018,0xdbd9ce,plain)
 }
 // 서쪽 끝의 반원 급수대. 낮은 물받이 위로 수도꼭지와 개별 받침판이 돌아간다.
 {
  const g=gateFrame(...p(-16.29,-2.009),s.r)
  const circle=Array.from({length:36},(_,i)=>g.at(3.136*Math.cos(i*Math.PI/18),2.714*Math.sin(i*Math.PI/18)))
  paving(circle,0xb2aa9a,.141)
  land.paved.push((x,z)=>inside(circle,x,z))
  clearBeds((x,z)=>inside(circle,x,z))
  const arc=(r,t,y)=>{const [x,z]=g.at(Math.sin(t)*r,Math.cos(t)*r);return [x,g.y0+y,z]}
  const face=(rad,h,y,d,c)=>{
   for(let i=-16;i<16;i++){
    const a=i*Math.PI/32,b=(i+1)*Math.PI/32
    plainBeam(arc(rad,a,h+y/2),arc(rad,b,h+y/2),y,i%3?c:c-0x050505,d)
   }
  }
  face(1.172,.063,1.784,.223,0xbfbdb2)
  face(1.799,.125,.517,.129,0xbfbab1)
  face(1.796,.627,.056,.149,0xdbd7ca)
  face(1.201,1.836,.066,.209,0xd0cfc0)
  face(1.516,.475,.037,.461,0x827e74)
  g.put(0,-.033,.113,2.568,1.744,.15,0xaca99e)
  g.put(0,-.132,.629,1.837,.993,.085,0xb9b6ac)
  for(const t of [-1.188,-.571,0,.571,1.188]){
   const a=arc(1.246,t,1.235),b=arc(1.433,t,1.235),c=arc(1.433,t,1.167)
   cnueTube(a,b,.054,0x707978);cnueTube(b,c,.052,0x71787a)
   cnueTube(arc(1.344,t,1.244),arc(1.344,t,1.299),.029,0x626967)
   cnueTube(arc(1.309,t,1.298),arc(1.399,t,1.298),.035,0xa1a8a5)
   const [x,y,z]=arc(1.491,t,.518)
   part(x,y,z,.132,.017,.132,0x4d5352,0,pole)
  }
  for(const u of [-1,1])g.put(u*1.381,.073,.143,.231,.494,.486,0xbcb7ab)
  solid.push(['운동장 급수대',0,[g.at(-1.241,-.067),g.at(1.241,-.067),g.at(1.167,1.039),g.at(.53,1.577),g.at(-.5,1.577),g.at(-1.163,1.051)],[]])
 }

})
// 춘천교대의 고정된 판석·줄눈·벽체를 소구역 또는 동별로 함께 그린다.
// 정점, 삼각형 순서, 법선과 UV는 보존한다. 투명·동적 재질, 교체되는 주차장 재질,
// 별도 셰이더·창 내부·타일 인스턴스는 원래의 후처리 경로에 남긴다.
land.extra.push(()=>{
 const groups=new Map(),selectable=new Set(pickables)
 const identity=new T.Matrix4(),plainHook=T.Material.prototype.onBeforeCompile
 for(const m of model.children){
  if(!m.isMesh||m.isInstancedMesh||!m.visible||m.children.length||!m.frustumCulled||m.customDepthMaterial||m.name||land.beyond.includes(m))continue
  const a=m.material,g=m.geometry,id=m.userData.idx,pick=selectable.has(m)
  if(!a?.isMeshStandardMaterial||a.isMeshPhysicalMaterial||a.transparent||a.alphaTest||a.opacity!==1||!a.visible||a.vertexColors||a.onBeforeCompile!==plainHook)continue
  if(a.wireframe||a.alphaMap||a.envMap||a.normalMap||a.emissiveMap||a.roughnessMap||a.metalnessMap||a.displacementMap||a.aoMap||a.lightMap||a.flatShading||a.emissive.getHex()||a.blending!==T.NormalBlending)continue
  if(g.index||!g.attributes.normal||!g.attributes.position||g.drawRange.start||g.drawRange.count!==Infinity||g.attributes.position.count>24576)continue
  if(Object.keys(g.attributes).some(k=>!['position','normal','uv'].includes(k))||Object.keys(g.morphAttributes).length)continue
  if(pick!==Number.isInteger(id)||Object.keys(m.userData).some(k=>k!=='idx'&&k!=='raised'))continue
  m.updateMatrix()
  const same=m.matrix.equals(identity)
  if(!same&&(!pick||m.matrix.determinant()<=0))continue
  if(!g.boundingBox)g.computeBoundingBox()
  const mid=g.boundingBox.getCenter(new T.Vector3())
  // 텍스처가 있으면 동일 재질 객체만 허용한다. 단색은 원래 선형 RGB를 각 정점에 둔다.
  const painted=!a.map&&!a.bumpMap&&!a.userData.cnueRoad
  const key=[pick?'동'+id:'구역'+Math.floor(mid.x/72)+','+Math.floor(mid.z/72),!!m.userData.raised,m.renderOrder,m.castShadow,m.receiveShadow,m.layers.mask,!!g.attributes.uv,
   painted?'색':a.id,a.roughness,a.metalness,a.side,a.depthTest,a.depthWrite,a.depthFunc,a.colorWrite,a.polygonOffset,a.polygonOffsetFactor,a.polygonOffsetUnits,a.fog,a.toneMapped,a.dithering].join('/')
  let group=groups.get(key)
  if(!group)groups.set(key,group={items:[],count:0,pick,painted})
  group.items.push([m,same]);group.count+=g.attributes.position.count
 }
 const removed=new Set(),replacement=new Map()
 for(const {items,count,pick,painted}of groups.values()){
  if(items.length<2)continue
  const base=items[0][0],g=new T.BufferGeometry()
  for(const [k,a]of Object.entries(base.geometry.attributes))g.setAttribute(k,new T.BufferAttribute(new Float32Array(a.itemSize*count),a.itemSize))
  const colors=painted?new Float32Array(count*3):null
  let offset=0
  for(const [m,same]of items){
   const attrs=m.geometry.attributes,n=attrs.position.count
   for(const [k,a]of Object.entries(attrs)){
    const source=same||k==='uv'?a:k==='position'?a.clone().applyMatrix4(m.matrix):a.clone().applyNormalMatrix(new T.Matrix3().getNormalMatrix(m.matrix))
    g.attributes[k].array.set(source.array,offset*a.itemSize)
   }
   if(colors){
    const {r,g:green,b}=m.material.color
    for(let i=offset*3;i<(offset+n)*3;i+=3){colors[i]=r;colors[i+1]=green;colors[i+2]=b}
   }
   offset+=n;removed.add(m)
  }
  const a=painted?base.material.clone():base.material
  if(colors){a.color.setHex(0xffffff);a.vertexColors=true;g.setAttribute('color',new T.BufferAttribute(colors,3))}
  const next=new T.Mesh(g,a)
  next.castShadow=base.castShadow;next.receiveShadow=base.receiveShadow;next.renderOrder=base.renderOrder
  next.layers.mask=base.layers.mask;next.userData={...base.userData}
  model.add(next)
  if(pick)replacement.set(base,next)
 }
 // 같은 동의 선택용 삼각형은 한 번씩만 남기고 다른 동과 합치지 않는다.
 let n=0
 for(const m of pickables)if(!removed.has(m)||replacement.has(m))pickables[n++]=replacement.get(m)||m
 pickables.length=n
 for(const m of removed)model.remove(m)
})
// 캠퍼스 반대편의 난간·창틀까지 매번 그리지 않도록 같은 형상의 부재를 위치별로 묶는다.
land.extra.push(()=>{
 for(const geo of [cube,plain,pole,ball]){
  const parts=batch.get(geo)
  if(!parts?.length)continue
  const groups=new Map()
  for(const item of parts){
   const e=item[0].elements,key=Math.floor(e[12]/92)+','+Math.floor(e[14]/92)
   if(!groups.has(key))groups.set(key,[])
   groups.get(key).push(item)
  }
  const mat=geo===cube?masonry():new T.MeshStandardMaterial()
  for(const list of groups.values()){
   const mesh=new T.InstancedMesh(geo,mat,list.length)
   list.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(c))})
   mesh.castShadow=mesh.receiveShadow=true;model.add(mesh)
  }
  batch.delete(geo)
 }
})
}
