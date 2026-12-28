// 춘천교육대학교 석사동. 공식 캠퍼스맵 번호, OSM 윤곽, 위성지도와 거리뷰를 대조했다.
// 일반 3D에 남아 있는 옛 본관은 철거됐다. 사진에 없는 면과 입구 치수, 부재 간격, 식재 위치는 추정.
{
libraryPattern.cnue=/^도서관/
profiles.cnue=[0,-51,-112,0xe2ded6,0x537786,3.9,.7,2.1]
const {E,strip,bands,piers}=kit
const pale=0xe2dfd7,rail=0x656c6c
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
land.bloom=[0xd5a0b4,0xa54a68,0xe3c7be]
land.court={0:[0xaf6556,0xaf6556],1:[0x9d9176,0xb5a78a],3:[0x356b51,0x315d4e]}
// 남동쪽 농구장은 축구장 선 밖으로 분리한다. 북서쪽 소형 코트는 아래 sideCourts에서 그린다.
const pitch=D.areas[3]
stadium(0,3,{lanes:4,lane:1.2})
const inner=D.areas[3][1]
D.areas[3]=pitch
land.court[20]=[0x486680,0x9c5b51]
land.extra.push(()=>{
 const base=drape(inner,.065,3,new T.MeshStandardMaterial({color:0x39674e,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-1.5}))
 base.receiveShadow=true
 model.add(base)
})
land.level.push(1,2)
D.entryPads.push([18,127.4,74.2],[17,162,115])
land.forecourts.push([0,2,12,9,0],[1,0,12,9,45],[6,0,4,8,15],[5,5,6,9,70],[11,11,5,8,35],[14,2,5,9,45],[17,6,6,9,30],[19,2,6,7,25])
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
function clearBeds(test){
 for(const list of [bushes,petals])for(let i=list.length-1;i>=0;i--)if(test(...list[i]))list.splice(i,1)
}
// 주차열은 벽 쪽 기준선의 양 끝, 칸 수, 통로 방향 깊이(m) 순이다.
// 항공에서 나무나 차량에 가려진 구간은 주변 칸의 간격으로 추정했다.
const lots={
 26:[[99.53,-166.78,89.15,-170.32,2,-2.04]],
 25:[[132.91,-155.04,115.98,-161.18,3,-2.04]],
 11:[[-44.84,141.03,-30.10,150.47,7,4.4],[-56.68,149.54,-46.15,156.28,5,-4.15]],
 12:[[41.75,42.59,26.31,71.19,13,-5.05,[6,7,8,9]],[61.98,52.38,46.54,80.98,13,5],[28.77,78.32,39.77,84.25,5,-4.9]],
 4:[[106.93,44.12,112.59,52.36,4,4.61],[115.42,56.49,122.5,66.79,5,4.61],[125.05,70.5,126.46,72.56,1,4.61],[129.3,76.68,130.71,78.74,1,4.61],[132.98,82.03,147.14,102.64,10,4.61]],
 6:[[-238.19,-50.59,-248.61,-39.8,6,-4.8],[-233.94,-47.4,-224.94,-38.71,5,4.8],[-241.03,-23.79,-226.64,-9.89,8,-4.9],[-215.27,-18.72,-220.82,-12.96,3,4.7]],
 10:[[-115.68,-146.17,-106.19,-143.01,4,4.85],[-99.05,-135.95,-77.7,-128.84,9,3.85],[-112.88,-127.64,-86.79,-118.96,11,-3.85]],
 5:[[-65.87,-75.79,-77.06,-45.28,13,5],[-80.67,-35.42,-84.98,-23.69,5,5],[-73.78,-44.48,-59.7,-39.32,6,4.0]],
 21:[[-66.94,-78.82,-38.77,-68.49,12,-4.9]],
 7:[[85.61,-52.71,99.75,-47.71,6,4.6],[103.09,-46.51,136.08,-34.83,14,4.74],[98.89,-36.4,93.89,-22.26,6,-4.7],[107.78,-28.01,126.63,-21.33,8,-4.7],[107.7,-27.79,126.56,-21.11,8,4.71],[95.25,-15.4,118.82,-7.06,10,-4.75],[139.42,-26.29,135.25,-14.51,5,4.84]],
 9:[[40.39,-132.68,32.73,-111.53,9,4.42],[9.19,-119.12,25.64,-113.17,7,-4.8],[27.3,-136.89,24.74,-129.84,3,-4.27]],
 22:[[39.53,-138.83,51.93,-137.32,5,-4.72],[55.88,-136.85,70.77,-135.04,6,-4.72]],
 8:[[60.65,-194.45,55.6,-180.35,6,-4.4],[55.4,-171.3,76.6,-163.3,9,-4.13]],
 13:[[237.5,-197.75,252.55,-189.66,7,3.81]],
 23:[[117.52,-116.16,145.44,-105.19,12,-4.9]],
 24:[[169.48,-117.73,181.63,-114.8,5,4.49]],
}
land.extra.push(()=>{

 // 집현관 남쪽은 건물 설계에서 그리는 별도 주차열이다.
 const frontRow=(x,z)=>{
  const u=.9438*(x-83.4)+.3304*(z-.5),v=.9438*(z-.5)-.3304*(x-83.4)
  return u>1&&u<48&&v>4&&v<10
 }
 const aprons=[frontRow]
 land.paved.push((x,z)=>onRoad(x,z,.08)||frontRow(x,z))
 function finish(p,c,x,z,w,h,lift){
  const map=texture(c)
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  const mat=new T.MeshStandardMaterial({map,roughness:.94,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4})
  model.add(drape(p,lift,1.25,mat,(a,b)=>[(a-x)/w,1-(b-z)/h]))
 }
 for(const [id,rows] of Object.entries(lots)){
  const p=D.areas[id][1],xs=p.map(a=>a[0]),zs=p.map(a=>a[1]),x=Math.min(...xs),z=Math.min(...zs)
  const w=Math.max(...xs)-x,h=Math.max(...zs)-z,k=(id==="7"||id==="4")?(mobileGraphics?14:23):(mobileGraphics?8:14)
  const c=surface(Math.ceil(w*k),Math.ceil(h*k))
  c.scale(c.canvas.width/w,c.canvas.height/h);c.translate(-x,-z)
  c.fillStyle='#686a6a';c.fillRect(x,z,w,h)
  for(let i=0;i<w*h*6;i++){
   c.fillStyle=i%2?'#ffffff0c':'#15172217'
   c.fillRect(x+(i*.618034%1)*w,z+(i*.754878%1)*h,.1,.085)
  }
  for(const [a,b,u,v,n,d,green=[]] of rows){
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
    c.fillStyle='#f5f2e6';c.fillRect(0,d-.13,L,.13)
    for(let j=0;j<n;j++)for(const side of [-1,1]){
     const u=(j+.5)*s+side*.69
     const x=a+u*Math.cos(r)-.71*Math.sin(r),z=b+u*Math.sin(r)+.71*Math.cos(r)
     // 두 블록의 높이를 지면에 따로 맞춘다.
     part(x,level(x,z)+.105,z,.65,.161,.165,0x292928,-r)
    }
   }
   // 집현관 뒤편 벽을 향한 네 칸. 반대편에서도 똑바로 읽히도록 좌우 반전을 푼다.
   if(id==='7'&&n===10&&d<0){
    c.fillStyle='#efede8';c.font='bold 36px "Apple SD Gothic Neo",sans-serif'
    c.textAlign='center';c.textBaseline='middle'
    for(let j=n-4;j<n;j++){
     c.save();c.translate((j+.5)*s,3.18);c.scale(-.028,.039)
     c.fillText('경차',0,0,65);c.restore()
    }
   }
   for(const j of green){
    c.fillStyle='#437c68';c.fillRect(j*s,0,s,Math.abs(d))
   }
   c.strokeStyle='#f5f2e6';c.lineWidth=.14;c.beginPath()
   c.moveTo(0,0);c.lineTo(L,0)
   for(let j=0;j<=n;j++){c.moveTo(s*j,0);c.lineTo(s*j,Math.abs(d))}
   c.stroke();c.restore()
  }
  finish(p,c,x,z,w,h,.136)
  const covers=(a,b)=>a>x-.48&&a<x+w+.48&&b>z-.48&&b<z+h+.48&&(inside(p,a,b)||edgeDistance(p,a,b)<.46)
  clearBeds(covers);land.paved.push(covers);aprons.push(covers)
 }
 // 공용 차도 생성 뒤 주차열과 교차로 안쪽의 연석을 정리하고 횡단부의 턱을 낮춘다.
 // 원래의 주차면은 똑같은 순서로 생성되므로 수동 구획이 있는 곳만 가린다.
 queueMicrotask(()=>{
  const group=model.children.find(g=>g.curbs)
  if(!group)return
  // 차도와 동일한 입도의 아스팔트로 접속부를 잇는다.
  const roadSkin=group.children[0].material
  if(roadSkin.map){
   asphaltMat.color.setHex(0xffffff)
   asphaltMat.map=roadSkin.map
  }
  // 정문에서 원래의 직각 보도가 차로를 가로지르지 않도록 새 곡선 안쪽을 낮춘다.
  for(const mesh of group.children){
   if(mesh!==group.curbs&&(!mesh.material.bumpMap||mesh===group.children[0]))continue
   const a=mesh.geometry.attributes.position
   for(let i=0;i<a.count;i++){
    const x=a.getX(i),z=a.getZ(i),y=a.getY(i)
    if(inMouth(x,z)||atFork(x,z)||atUnion(x,z))a.setY(i,Math.min(y,level(x,z)+.065))
    else for(const {x:cx,z:cz,uv,w,skew} of ramps){
     if(Math.abs(x-cx)>w+3||Math.abs(z-cz)>w+3)continue
     const [u,v]=uv(x,z),dist=Math.abs(u)-w/2
     if(dist<-.45||dist>1.65)continue
     const t=clamp(Math.max((dist-.42)/1.15,Math.abs(v-skew*u)-1.45),0,1)
     if(t<1)a.setY(i,Math.min(a.getY(i),level(x,z)+.128+.102*t))
    }
   }
   a.needsUpdate=true
   mesh.geometry.computeVertexNormals()
  }
  const decks=group.children.filter(m=>m.material===parkingSurface.mat)
  let j=0
  D.areas.forEach(([kind],i)=>{if(kind==='parking'){const deck=decks[j++];if(lots[i]&&deck)deck.visible=false}})
  const geo=group.curbs.geometry,p=geo.attributes.position,keep=[]
  // streets의 비색인 스트립 한 면은 삼각형 두 개다.
  if(geo.index||p.count%6)return
  for(let i=0;i<p.count;i+=6){
   let x=0,z=0
   for(let k=i;k<i+6;k++){x+=p.getX(k);z+=p.getZ(k)}
   if(!onRoad(x/6,z/6,-.72)&&!aprons.some(test=>test(x/6,z/6)))keep.push(i,i+1,i+2,i+3,i+4,i+5)
  }
  geo.setIndex(keep)
 })
 // 공지로 교점에서 교내로 들어간 거리를 d, 오른쪽 거리를 u로 쓴다.
 const gate=gateFrame(-131.5,180.1,-.8134)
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
  return u>1&&u<57&&v< -6.5&&v> -7.7
 })
 const toGate=local(-131.5,180.1,-.8134)
 const inMouth=(x,z)=>{
  if(Math.abs(x+131.5)>35||Math.abs(z-180)>35)return false
  const [u,v]=toGate(x,z),d=-v+.118*u
  return d>4.2&&d<21.6&&Math.abs(u)<20.5
 }
 aprons.push(inMouth)
 land.paved.push(inMouth);clearBeds(inMouth)
 // 위성지도에 맞춰 넓어진 양측 회전 차로와 석주 앞 붉은 보도. 세부 반경·사선 간격은 추정.
 function patch(points,c,h,uv,step=1.1){
  const map=texture(c)
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  const mat=new T.MeshStandardMaterial({map,roughness:.94,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5})
  const m=drape(points,h,step,mat,uv)
  model.add(m)
  return m
 }
 const corner=(side,t)=>{
  const u=side*(5.91+14.4*(1-t)**2)
  return [u,6.26-.118*u+15.5*(.7*t*t+.3*t)]
 }
 const flare=side=>Array.from({length:21},(_,i)=>corner(side,i/20))
 const world=([u,d])=>gate.at(u,-d)
 const mouth=[...flare(-1).reverse(),...flare(1)].map(world)
 const uvGate=(x,z)=>{const [u,v]=toGate(x,z);return [.5+u/42,-v/27]}
 const asphalt=surface(1008,648)
 asphalt.setTransform(24,0,0,-24,504,648)
 asphalt.fillStyle='#56585c';asphalt.fillRect(-21,0,42,27)
 for(let i=0;i<17000;i++){
  asphalt.fillStyle=i%2?'#191b201a':'#d3d4d11a'
  asphalt.fillRect(41.9*(i*.754877666%1)-20.95,27*(i*.618034%1),.042,.045)
 }
 for(const side of [-1,1]){
  const edge=flare(side),outer=side<0?29:23
  const walk=[...edge,[side*5.91,outer],[side*17,outer],[side*20.3,outer-7]].map(world)
  const brick=surface(1008,648)
  brick.setTransform(24,0,0,-24,504,648)
  brick.fillStyle='#a17465';brick.fillRect(-21,-4,42,31)
  for(let i=0;i<159;i++)for(let j=0;j<50;j++){
   brick.fillStyle=['#bc8772','#b88270','#b58272'][(j+i*i)%3]
   brick.fillRect(side*(4.9+j*.32+i%2*.16),i*.18,side*.297,.16)
  }
  for(const [dist,width,col] of [[2,.32,'#d2c3ae'],[4.7,.32,'#d2c3ae'],[0,.47,'#c9c7bf']]){
   brick.beginPath()
   for(const [u,d] of edge)brick.lineTo(u+side*dist*.74,d+dist*.71)
   brick.strokeStyle=col;brick.lineWidth=width;brick.stroke()
  }
  patch(walk,brick,.216,uvGate)
  const paved=(x,z)=>Math.abs(x+131.5)<36&&Math.abs(z-180)<36&&inside(walk,x,z)
  land.paved.push(paved);clearBeds(paved)
  asphalt.save();asphalt.scale(side,1)
  asphalt.strokeStyle='#edbe48';asphalt.lineWidth=.16
  asphalt.beginPath();asphalt.moveTo(5.75,19.7)
  asphalt.quadraticCurveTo(6.1,11.4,10.65,7.8-side*1.16)
  asphalt.lineTo(5.75,7.8-side*.66);asphalt.closePath();asphalt.stroke()
  asphalt.save();asphalt.clip()
  for(let k=6;k<22;k+=1.32){
   asphalt.beginPath();asphalt.moveTo(5,k);asphalt.lineTo(11,k-3.6);asphalt.stroke()
  }
  asphalt.restore()
  asphalt.fillStyle='#e8bb3b';asphalt.fillRect(.07,7.7,.13,15)
  asphalt.fillStyle='#f3f1e9';asphalt.fillRect(2.86,12,.13,4.1)
  if(side<0)asphalt.fillRect(.2,8.6,5.45,.36)
  asphalt.strokeStyle='#e8e6dd';asphalt.lineWidth=.115;asphalt.beginPath()
  for(const [u,d] of edge)asphalt.lineTo(Math.abs(u)-.24,d-.25)
  asphalt.stroke();asphalt.restore()
  for(const [u,d] of [[5.76,19],[5.76,16.4],[5.76,13.9],[5.76,11.4],[5.76,8.9],[7.9,8.3],[9.8,8.1]]){
   const [x,z]=world([side*u,d-side*.118*u]),y=level(x,z)
   part(x,y+.12,z,.24,.055,.24,0x984a28,0,pole)
   part(x,y+.17,z,.107,.67,.107,0xdb692c,0,pole)
   for(const h of [.52,.69])part(x,y+h,z,.112,.074,.112,pale,0,pole)
  }
 }
 patch(mouth,asphalt,.121,uvGate)
 // 횡단부와 보도 끝을 같은 좌표로 낮춘다. 붉은 부분은 접근 경사, 중앙은 회색이다.
 const ramps=[]
 function crossing(x,z,angle,w,type='white',skew=0){
  const hump=type==='hump',red=type==='red',side=type==='side'||type==='diagonal',h=hump?3.5:red?8.6:side?3.1:6.6
  const g=gateFrame(x,z,angle),uv=local(x,z,angle),c=surface(384,224)
  c.scale(384/w,224/h);c.translate(w/2,h/2)
  c.fillStyle=hump?'#eae4d1':'#56595e';c.fillRect(-w/2,-h/2,w,h)
  if(hump){
   c.fillStyle='#e4b846';c.transform(1,0,-.47,1,0,0)
   for(let i=-w;i<w;i+=1.06)c.fillRect(i,-2,.53,4)
  }else{
   ramps.push({x,z,uv,w,skew})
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
  const m=patch(p,c,type==='diagonal'?.157:.124,(X,Z)=>{const [u,v]=uv(X,Z);return [.5+u/w,.5-(v-skew*u)/h]},.75)
  if(hump||red){
   const a=m.geometry.attributes.position
   for(let i=0;i<a.count;i++){
    const v=Math.abs(uv(a.getX(i),a.getZ(i))[1])
    a.setY(i,a.getY(i)+(hump?.094*Math.max(0,1-(v/1.75)**2):.077*clamp((3.27-v)/1.62,0,1)))
   }
   m.geometry.computeVertexNormals()
  }
 }
 // 정문 중심축. 거리는 공지로 교점부터의 m. 삼거리 뒤는 복선과 점선이 이어진다.
 const mainCross=[[24,'white'],[33,'hump'],[80,'red'],[131,'red'],[198,'hump']]
 for(const side of [-1,1]){
  for(let v=44;v<192;v+=8.1){
   if(mainCross.some(([d])=>Math.abs(d-v-1.9)<6.5))continue
   ribbon([gate.at(side*2.91,-v),gate.at(side*2.91,-v-3.8)],.13,.119,0xf1efe7,model,false)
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
 for(const side of [-1,1]){
  const u=side===1?5.65:-.38
  put(u,39,.08,.55,1.11,.55,0x265c9a)
  put(u,39,1.19,.62,.12,.61,steel)
  put(u,38.7,.79,.31,.22,.042,0x162635)
  put(u,38.67,.9,.15,.04,.03,0x67ca99)
  for(let i=0;i<9;i++)put(u-.38-i*.48,39,1.04,.482,.105,.1,i%2?0xb54032:0xe8e5d8)
  ribbon([gate.at(side*.43,-36),gate.at(side*5.57,-36)],.3,.126,0xf1eee0,model,false)
 }
 for(let d=41;d<=74;d+=2.1){
  put(0,d,.08,.19,.06,.19,steel,pole)
  put(0,d,.14,.112,.76,.112,0xd96a2b,pole)
  for(const y of [.58,.76])put(0,d,y,.118,.082,.118,0xf5eade,pole)
 }
 for(const u of [-5.08,-3.68]){
  put(u,36.8,.09,.36,.07,.36,0xc05e2f)
  for(let k=0;k<7;k++)put(u,36.8,.15+.085*k,.29-.026*k,.087,.29-.026*k,k===4?0xe9e6dc:0xe47731,pole)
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
  const runs=side>0?[[22,97.1],[106.3,140],[152.5,201]]:[[24,149.4],[158.8,201]]
  for(const [a,b] of runs)guide([gate.at(u,-a),gate.at(u,-b)])
  for(const k of [24,80,131]){
   guide([gate.at(side*7.1,-k),gate.at(u,-k)])
   warning(gate,side*6.85,-k)
  }
 }
 // 운동장 쪽 긴 의자와 학생지원센터 쪽 나무 둘레 좌석. 가로수 간격과 수관은 추정.
 const row=[]
 for(const side of [-1,1]){
  for(let d=47;d<143;d+=9.35){
   if(Math.abs(d-80)<3.8||Math.abs(d-131)<4||side>0&&Math.abs(d-102)<6)continue
   const u=side*6.68,[x,z]=gate.at(u,-d)
   if(onRoad(x,z,-.08)||D.buildings.some(b=>inside(b[2],x,z)))continue
   row.push([x,z])
   put(u,d,.212,1.14,.043,1.14,0x827460)
   put(u,d,.255,.94,.018,.94,0x5c4936,pole)
   if(side>0&&d>86&&d<100){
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
 const canopy=gateFrame(-15.75,89.7,-2.058)
 const arch=(i,d)=>[3.56*Math.sin(i*.12)/Math.sin(.72),-d,3.58+3.6*(Math.cos(i*.12)-Math.cos(.72))]
 for(const d of [0,4.2,8.4,12.6,16.8]){
  for(const side of [-1,1]){
   canopy.put(side*3.56,-d,0,.13,3.61,.13,0x9ba3a7,pole)
   canopy.bar([side*3.56,-d,2.85],[side*2.88,-d,3.95],.065,0xbec5c7)
  }
  for(let k=-6;k<6;k++)canopy.bar(arch(k,d),arch(k+1,d),.092,0xa9b5be)
 }
 const roof=[]
 for(let k=-6;k<6;k++){
  for(const [i,d] of [[k,0],[k+1,0],[k,16.8],[k,16.8],[k+1,0],[k+1,16.8]]){
   const [u,v,h]=arch(i,d),[x,z]=canopy.at(u,v)
   roof.push(x,canopy.y0+h,z)
  }
  canopy.bar(arch(k,0),arch(k,16.8),.047,0x8b9fab)
 }
 const panels=new T.BufferGeometry()
 panels.setAttribute('position',new T.Float32BufferAttribute(roof,3));panels.computeVertexNormals()
 const cover=new T.Mesh(panels,new T.MeshStandardMaterial({color:0x7d9bac,side:T.DoubleSide,roughness:.59}))
 cover.castShadow=cover.receiveShadow=true;model.add(cover)
 for(const [dir,d] of [[1,136.8],[-1,160.6],[1,192.9]]){
  ribbon([gate.at(dir*.2,-d),gate.at(dir*5.69,-d)],.32,.129,0xf3f0e3,model,false)
 }
 // 집현관 화단 남동쪽, 황색선을 따라 세운 짧은 분리봉
 for(const [x,z] of [[122,37.6],[124,36.76],[126,35.94],[128,35.1],[130,34.2]]){
  const y=level(x,z)
  part(x,y+.09,z,.11,.73,.11,0xcb672d,0,pole)
  for(const h of [.48,.66])part(x,y+h,z,.12,.09,.12,pale,0,pole)
 }
 crossing(-28.1,66,.785,6.57,'side')
 // 운동장 쪽으로만 벽돌 보도가 이어진다. 과학관 방향 횡단 위치는 추정.
 crossing(-122.2,-26.32,.855,5.9,'side')
 // 강의동 삼거리. 서쪽 길의 벌어지는 입구를 따라 횡단보도가 비스듬히 놓인다.
 const fork=[[11,22.65],[17,24.2],[23,24.8],[29,24.8],[35.7,23.7],[36,29],[22,38],[16.8,35],[14.4,30],[11,28.7]]
 const atFork=(x,z)=>x>10&&x<37&&z>22&&z<39&&inside(fork,x,z)
 clearBeds(atFork);land.paved.push(atFork);aprons.push(atFork)
 const asphaltMat=new T.MeshStandardMaterial({color:0x57595e,roughness:.94,side:T.DoubleSide})
 model.add(drape(fork,.113,1,asphaltMat))
 crossing(19.8,28.96,-1.89,9.28,'side',.51)
 crossing(50.92,30.6,-2.963,5.58,'side')
 crossing(55.7,23.75,-1.5,7.02,'yield')
 crossing(139.68,-9,-1.704,5.33,'side')
 const white=0xeeeadd,yellow=0xe4b33c
 const paint=(p,w=.12,col=white)=>ribbon(p,w,.133,col,model,false)
 paint([[14.3,26.66],[13.4,29.27]],.32)
 paint([[26.97,25.13],[27.86,28.1]],.32)
 paint([[21.25,36.5],[28.94,31.46],[32.82,28.85],[34.49,27.98],[36.07,27.34]],.155,yellow)
 // 2행 도색은 운전자가 강의동을 지나 동쪽으로 진행하며 읽는 방향이다.
 function stencil(x,z,r,w,h,draw){
  const c=surface(256,512),g=gateFrame(x,z,r),uv=local(x,z,r)
  c.scale(256/w,512/h);c.translate(w/2,h/2)
  c.fillStyle=c.strokeStyle='#f1eee4'
  draw(c)
  const decal=patch([g.at(-w/2,-h/2),g.at(w/2,-h/2),g.at(w/2,h/2),g.at(-w/2,h/2)],c,.141,(a,b)=>{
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
 guide([[26.7,38.61],[32.3,34.96],[37.34,32.08],[45.91,30.24],[46.83,31.94]])
 guide([[55.52,31.5],[54.96,29.6],[56.78,28.48],[60.15,28.5],[68.14,30.69]])
 guide([[77.8,33.32],[87.12,36.37]])
 guide([[96.9,29.42],[99.5,30.35],[112.23,33.99],[119.4,33.55],[128.2,29.95]])
 streetLight(33.15,33.62,1.01)
 streetLight(55.18,28.54,1.49)
 streetLight(109.7,42.45,1.85)
 // 노면의 원형 덮개와 배수 격자. 무늬·크기는 추정.
 function manhole(x,z){
  const y=level(x,z)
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
 // 도서관 계단 맞은편 완충 띠. 모서리 횡단부 앞에서 끝낸다.
 const buffer=gateFrame(144.32,-.55,-.13)
 for(const u of [-3.05,-2.03])paint([buffer.at(u,6.4),buffer.at(u,-4.9)])
 for(let v=-4.8;v<6.05;v+=1.25)paint([buffer.at(-3.05,v),buffer.at(-2.03,v+.53)],.16)

 crossing(143.1,11,-.025,6.41,'red')
 crossing(158,-46,-.408,6.46,'red')
 crossing(-75.7,-93,.955,6.18,'side')
 // 조각공원에서 과학관 주차열 남단을 향하는 긴 횡단부.
 crossing(-91.71,-21.86,-.352,12.43,'diagonal',-.193)
 manhole(-77.54,-94.08)
 const lantern=gateFrame(-76.77,-88.74,.955)
 lantern.put(0,0,0,.39,.35,.39,0x5d4737,pole)
 lantern.put(0,0,.34,.21,.56,.21,0x725039,pole)
 lantern.put(0,0,.89,.108,2.52,.108,0x73513a,pole)
 for(const y of [1,3.27,3.44,4.02])lantern.put(0,0,y,.24,.068,.24,0x543c2a,pole)
 lantern.put(0,0,3.48,.305,.51,.305,0xeee6d1)
 for(const q of [-.17,.17])for(const p of [-.17,.17])lantern.put(q,p,3.46,.036,.54,.036,0x503a2d)
 for(let i=0;i<5;i++)lantern.put(0,0,4.01+i*.054,.51-i*.094,.055,.51-i*.094,0x634133)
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
 crossing(.28,-123.8,.36,6.36,'hump')
 // 북쪽은 연속 인도가 아니다. 주차열 양옆의 판석 구간만 남긴다.
 function verge(poly,color,height=.186){
  const covers=(x,z)=>inside(poly,x,z)
  clearBeds(covers);land.paved.push(covers)
  model.add(drape(poly,height,.82,new T.MeshStandardMaterial({color,roughness:.89,side:T.DoubleSide})))
 }
 const back=gateFrame(25.7,-148.9,1.45)
 for(const [a,b] of [[.6,13.1],[46.9,57.9]]){
  verge([back.at(-3.32,a),back.at(-3.32,b),back.at(-5.19,b),back.at(-5.19,a)],0xbfbcb3,.207)
  insetTiles([back.at(-4.23,a),back.at(-4.23,b)])
  for(let d=a+.55;d<b;d+=.61){
   const pt=u=>{const [x,z]=back.at(u,d);return [x,level(x,z)+.21,z]}
   beam(pt(-3.34),pt(-5.17),.009,0x898780,.022)
  }
 }
 // 옹벽 상단과 하단의 배수 홈. 옹벽 높이와 블록 분할은 추정이다.
 function roadPoint(g,u,v,h){
  const [x,z]=g.at(u,v)
  return [x,level(x,z)+h,z]
 }
 for(let i=0;i<60;i++){
  const v=2+i*1.04,[x,z]=back.at(3.76,v),h=1.25+.37*Math.sin(Math.PI*i/60)
  part(x,level(x,z)-.29,z,.32,h+.29,1.05,0x918d82,back.r)
  for(const b of [.08,.43,.78,1.13])beam(roadPoint(back,3.593,v-.52,b),roadPoint(back,3.593,v+.52,b),.022,0x67675d)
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
 model.add(drape([split.at(-.3,-9.8),split.at(-.3,2.7),split.at(.3,2.7),split.at(.3,-9.8)],.117,.64,asphaltMat))
 paint([split.at(0,-9.9),split.at(-.54,-6.8),split.at(-.54,1.04),split.at(0,3.23),split.at(.54,1.04),split.at(.54,-6.8),split.at(0,-9.9)],.115,yellow)
 for(let i=0;i<8;i++)paint([split.at(-.53,i-6.55),split.at(.53,i-7.01)],.15,yellow)
 // 실과관 위 도로 가장자리의 회색 금속 방호울타리.
 function guard(g,u,start,end,n){
  const pitch=(end-start)/n
  for(let i=0;i<=n;i++){
   const v=start+i*pitch,[x,z]=g.at(u,v)
   part(x,level(x,z)-.08,z,.115,.87,.11,0x828887,g.r)
   if(i===n)break
   for(const [h,w,color] of [[.51,.107,0x949c9e],[.585,.078,0x7f888c],[.66,.104,0xc3c6c2]]){
    beam(roadPoint(g,u,v,h),roadPoint(g,u,v+pitch,h),.085,color,w)
   }
  }
 }
 guard(gateFrame(103,-139.27,1.415),-3.5,1.5,19.51,9)
 guard(gateFrame(127.6,-134.3,.845),-3.58,2.2,14.15,6)
 guard(gateFrame(138.2,-124.9,1.016),-3.58,.12,11.65,6)
 // 석우관 모서리에서 통로와 방지턱을 가리는 자동 식재를 비운다.
 const bendClear=(x,z)=>Math.abs(x-3)<8&&Math.abs(z+131)<8&&onRoad(x,z,1.27)
 clearBeds(bendClear);land.paved.push(bendClear)

 // 체육관 쪽 무표시 차도와 운동장 옆 황색 단선 차도의 접속부.
 const gym=gateFrame(-146,-90,-.808)
 const parkMouth=(x,z)=>x<-145&&x>-208&&Math.min(...[16,38,42].map(i=>{
  const p=D.roads[i][1][0]
  return Math.hypot(x-p[0],z-p[1])
 }))<4.8
 aprons.push(parkMouth)
 const opening=[[-168.6,-65.28],[-164.7,-66.4],[-160.65,-69.01],[-158.9,-73.1],[-159,-74.5],[-166.3,-68.21]]
 verge(opening,0x656664,.104)
 const edgeOfPark=[]
 for(let i=0;i<=12;i++){
  const v=-5.1+2.38*i
  const [x,z]=gym.at(3.52,v)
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
 // 석우관 뒤편 모서리의 보행 경계와 회색 보도의 주황색 판석.
 insetTiles([[-9,-111.55],[-3.35,-126.45]])
 const hqBend=gateFrame(5.2,-136.9,-.77)
 for(const [u,v] of [[-4.33,-.55],[-4.16,.89]]){
  const [x,z]=hqBend.at(u,v)
  if(onRoad(x,z,.28))continue
  part(x,level(x,z)+.12,z,.26,.51,.26,0x8a8783,0,pole)
  part(x,level(x,z)+.5,z,.266,.056,.266,0xe3b559,0,pole)
 }
 grate(-1.34,-128.11,-.36)
 // 학생회관 입구. 넓은 모퉁이의 차도와 횡단선을 먼저 잇고 바깥쪽만 인도로 남긴다.
 const union=gateFrame(-58.1,110.7,.66)
 const fan=[[-6.8,5.3],[-4.6,6.36],[-3.6,7.37],[-3.11,9.93],[3.11,9.93],[3.75,7.93],[4.59,6.98],[6.65,6.31],[6.8,4.5],[-6.8,4.5]].map(a=>union.at(...a))
 const atUnion=(x,z)=>x>-63&&x<-45&&z>108&&z<124&&inside(fan,x,z)
 model.add(drape(fan,.11,.66,asphaltMat))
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
 const notice=gateFrame(...union.at(-5.22,13.19),union.r-.66)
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
 const dormLane=gateFrame(89.4,31.9,.602)
 crossing(...dormLane.at(0,7.99),.602,5.46,'side',-.12)
 paint([dormLane.at(-2.6,10.1),dormLane.at(-2.6,34.3)])
 paint([dormLane.at(2.62,10.1),dormLane.at(2.62,18.7)])
 paint([dormLane.at(2.6,10.12),dormLane.at(1.77,10.12),dormLane.at(2.6,16.36)])
 for(let i=0;i<5;i++)paint([dormLane.at(1.89+i*.129,10.82+i*.97),dormLane.at(2.6,10.51+i*.97)],.09)
 // 운동 시설과 기숙사 사이의 흰 금속 울타리. 세로살 수와 끝점은 추정.
 function fenceAlong(g,u,start,end,count){
  const post=(v,h)=>{
   const [x,z]=g.at(u,v)
   return [x,level(x,z)+h,z]
  }
  const width=(end-start)/count
  for(let i=0;i<=count;i++){
   const v=start+width*i,[x,y,z]=post(v,0)
   part(x,y-.09,z,.088,1.16,.088,0xe2e4dc,g.r)
   part(x,y+1.07,z,.133,.052,.133,0xbfc3bf,g.r)
   if(i===count)continue
   for(const h of [.23,.88])beam(post(v,h),post(v+width,h),.057,0xd9deda)
   for(let k=1;k<9;k++){
    const [a,b,c]=post(v+width*k/9,.21)
    part(a,b,c,.032,.689,.032,0xdedfd8,g.r)
   }
  }
 }
 fenceAlong(dormLane,-4.49,17.2,77.3,25)
 streetLight(...dormLane.at(-3.96,37.9),.602)
 streetLight(...dormLane.at(-3.96,72.1),.602)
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
 insetTiles([[95.68,29.36],[112.27,34.38],[119.31,33.96],[128.52,30.22]])
 insetTiles([[139.05,18.29],[139.33,8.32],[140.8,-2.92]])
 insetTiles([[150.62,-15.54],[154.88,-28.59],[160.9,-42.48]])
 insetTiles([[158.19,-56.92],[176.5,-94.84]])
 // 회차부의 연석 앞 유도 블록과 계단 맞은편 빗물받이
 guide([[129.1,29.54],[132.99,26.02],[137.91,18.33],[138.15,13.18]])
 grate(140.26,4.39,.13)
 grate(155.61,-32.89,-.405)
 manhole(161.14,-51.3)
 manhole(143.4,-72.4)

 // 트랙 안 북서쪽 끝. 붉은 바닥에 가운데가 나뉜 녹색 소형 코트 세 면. 종목은 확인하지 못했다.
 const lay=(p,color,lift,po)=>{
  const m=drape(p,lift,2,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.94,polygonOffset:true,polygonOffsetFactor:po,polygonOffsetUnits:po}))
  m.receiveShadow=true;model.add(m)
 }
 lay([[-189,-16],[-172,1],[-189.5,18.8],[-206.6,2]],0xa8604f,.155,-4)
 for(let i=0;i<3;i++){
  const c=gateFrame(-183-6.25*i,-4.8+6.25*i,-Math.PI/4)
  const box=(u,v)=>[c.at(-u,-v),c.at(u,-v),c.at(u,v),c.at(-u,v)]
  lay(box(6.95,3.3),0x3f7f69,.175,-5)
  ribbon(box(6.7,3.05),.06,.2,0xeeeee6,model)
  for(const u of [-2,2])ribbon([c.at(u,-3.05),c.at(u,3.05)],.05,.2,0xeeeee6,model,false)
  for(const e of [-1,1])ribbon([c.at(e*2,0),c.at(e*6.7,0)],.05,.2,0xeeeee6,model,false)
 }
 // 인조잔디 가장자리의 흰 글씨. 트랙 바깥쪽에서 읽는 방향이다.
 {
  const g=surface(1024,150);g.clearRect(0,0,1024,150);g.fillStyle='#f1f2ec';g.font='900 138px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('춘천교육대학교',512,80,1000)
  const q=.7071,put=(a,b)=>{const x=-175.4-q*a-q*b,z=-10.4-q*a+q*b;return [x,level(x,z)+.19,z]}
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute([put(-7.6,-1.15),put(7.6,-1.15),put(7.6,1.15),put(-7.6,1.15)].flat(),3))
  geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));geo.setIndex([0,1,2,0,2,3]);geo.computeVertexNormals()
  model.add(new T.Mesh(geo,new T.MeshStandardMaterial({map:texture(g),transparent:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6})))
 }
 // 운동장 옆길 보도의 등받이 없는 나무 벤치와 붉은 블록. 간격은 추정.
 const walk=(id,off,step,start,fn)=>{
  const p=D.roads[id][1]
  let left=start
  for(let i=1;i<p.length;i++){
   const [a,b]=p[i-1],[c,d]=p[i],L=Math.hypot(c-a,d-b)
   for(;left<L;left+=step)fn(a+(c-a)*left/L-(d-b)/L*off,b+(d-b)*left/L+(c-a)/L*off,Math.atan2(-(d-b),c-a))
   left-=L
  }
 }
 walk(38,4.35,14,9,(x,z,r)=>{
  const g=gateFrame(x,z,r)
  for(const u of [-.62,.62])g.put(u,0,.2,.3,.36,.42,0xb4b1a6)
  for(const v of [-.15,0,.15])g.put(0,v,.56,1.72,.05,.12,0x94583b)
 })
 insetTiles([[-164.6,-56.6],[-139.1,-34.6],[-112,-10.8]])
 insetTiles([[-180,-49],[-200.5,-29.5]])
 // 비탈길 서쪽 보도의 붉은 블록과 입구 돌 블록, 가로등
 insetTiles([[79.6,-125.6],[72.8,-108.4],[64.8,-88.4],[57,-68.2],[51.4,-53.6],[46.4,-38.4]])
 for(const [x,z] of [[80.9,-124.2],[78.6,-118.4],[88.2,-129.6]])part(x,level(x,z)+.08,z,.46,.46,.46,0x9d9a92,.35)
 for(const [x,z] of [[77.6,-122],[66.2,-93.4],[55.4,-65.8]])streetLight(x,z,-1.2)
 // 집현관 서쪽 벽을 따라 평행주차 세 칸
 {
  const a=[77.3,-43.6],b=[70.4,-25.2],n=[-.936,-.351],at=(t,d)=>[a[0]+(b[0]-a[0])*t+n[0]*d,a[1]+(b[1]-a[1])*t+n[1]*d]
  verge([at(0,-.2),at(1,-.2),at(1,2.6),at(0,2.6)],0x6c6e70,.104)
  paint([at(0,2.4),at(1,2.4)],.11);paint([at(0,0),at(1,0)],.11)
  for(let i=0;i<4;i++)paint([at(i/3,0),at(i/3,2.4)],.11)
 }
})

// 비닐온실. 양 끝을 막은 반원형 막과 드러난 철제 뼈대. 높이와 뼈대 간격은 추정.
function greenhouse(x,z,r,L,w,h){
 const g=gateFrame(x,z,r),pos=[],idx=[],N=14,y0=Math.min(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>level(...g.at(a*L/2,b*w/2))))-.05
 const arch=(u,t)=>{const s=Math.sin(t),[a,b]=g.at(u,-Math.cos(t)*w/2);return [a,y0+h*Math.pow(s,.62),b]}
 for(const u of [-L/2,L/2])for(let i=0;i<=N;i++)pos.push(...arch(u,i*Math.PI/N))
 for(let i=0;i<N;i++)idx.push(i,i+1,N+2+i,i,N+2+i,N+1+i)
 for(const o of [0,N+1])for(let i=1;i<N;i++)idx.push(o,o+i,o+i+1)
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xe6eeee,transparent:true,opacity:.5,roughness:.32,side:T.DoubleSide,depthWrite:false}));m.castShadow=false;model.add(m)
 for(let u=-L/2;u<=L/2+.01;u+=L/Math.round(L/1.9))for(let i=0;i<N;i++)beam(arch(u,i*Math.PI/N),arch(u,(i+1)*Math.PI/N),.045,0x9aa3a4)
 for(const t of [.5,1.05,1.571,2.09,2.64])beam(arch(-L/2,t),arch(L/2,t),.04,0x9aa3a4)
 for(const e of [-1,1]){g.put(e*L/2,0,0,.07,2,.07,0x8c9596);for(const v of [-.62,.62])g.put(e*L/2,v,0,.07,2.05,.07,0x8c9596);g.put(e*L/2,0,2.02,.07,.07,1.3,0x8c9596)}
 for(const v of [-w/4,w/4])for(let u=-L/2+1;u<L/2-1;u+=.95)g.put(u,v,0,.5,.22+.16*Math.sin(u*3+v)**2,.62,[0x55753c,0x6a8746,0x4c6b38][Math.abs(Math.round(u*2))%3],ball)
 solid.push(['온실',0,[g.at(-L/2,-w/2),g.at(L/2,-w/2),g.at(L/2,w/2),g.at(-L/2,w/2)],[]])
}
const farm=[[96,-86.6],[145.6,-67.2],[139.4,-52.6],[92.4,-71]]
land.paved.push((x,z)=>inside(farm,x,z))
land.extra.push(()=>{
 clearBeds((x,z)=>inside(farm,x,z))
 greenhouse(107.4,-81.9,-.38,20.5,6.2,3.1)
 for(const [x,z] of [[132,-72.4],[130.1,-67.7],[127.6,-61.6]])greenhouse(x,z,-.38,22.6,4.7,2.9)
 paving([[118.3,-81.6],[120.7,-80.7],[114,-63.8],[111.6,-64.7]],0xb9b7ae,.1)
 // 온실 옆 두둑과 붉은 흙길
 for(let i=0;i<3;i++){
  const d=i*2.1,a=[104.4-.371*d,-76.6+.929*d],b=[113.6-.371*d,-72.9+.929*d]
  paving([a,b,[b[0]-.37,b[1]+.93],[a[0]-.37,a[1]+.93]],0x9a6547,.12)
 }
})
// 운동장 옆길과 비탈길의 가로수. 수종은 지도 구역별 자동 선택이고 간격은 추정이다.
land.trees=()=>{
 const out=[],row=(id,off,step,start,stop=1e9)=>{
  const p=D.roads[id][1];let left=start,sum=0
  for(let i=1;i<p.length;i++){
   const [a,b]=p[i-1],[c,d]=p[i],L=Math.hypot(c-a,d-b)
   for(;left<L&&sum+left<stop;left+=step)out.push([a+(c-a)*left/L-(d-b)/L*off,b+(d-b)*left/L+(c-a)/L*off])
   left-=L;sum+=L
  }
 }
 row(38,5.75,7,12);row(12,6.2,8,13,108);row(67,-5.4,9,14)
 // 비탈길 동쪽과 온실 남쪽의 빽빽한 숲. 위성사진의 숲 범위 안에 고르게 흩어 심는다.
 for(const p of [[[78,-117],[91,-113],[87,-96],[81,-74],[74,-56],[66,-46],[59,-22],[50,-19],[56,-41],[66.5,-69],[74,-92]],[[91,-67.5],[115,-60],[139,-51],[136.5,-41],[89,-57]]]){
  const xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
  for(let x=Math.min(...xs);x<Math.max(...xs);x+=5.4)for(let z=Math.min(...zs);z<Math.max(...zs);z+=5.4){
   const u=x+1.9*Math.sin(x*3.1+z*1.7),v=z+1.9*Math.cos(x*1.3-z*2.3)
   if(inside(p,u,v))out.push([u,v])
  }
 }
 return out
}

// 공지로 진입부 양쪽의 석재 기둥, 경비실과 분리봉
land.gateZones.push([-112,162,16])
land.extra.push(()=>{
 const g=gateFrame(-112,161.7,-.814)
 for(const side of [-1,1]){
  for(let i=0;i<3;i++){
   const u=side*(6.72+4.4*i),h=4.7+i*.45,v=side>0?5:0
   g.put(u,v,0,.8,h,.8,0xdad8d0)
   for(const k of [-1,1]){
    g.put(u,v+k*.407,.36,.26,h-.39,.03,0x858989)
    for(const a of [-.1,0,.1])g.put(u+a,v+k*.43,.4,.025,h-.42,.05,0xb1b7b4)
   }
   g.put(u,v,h,1.02,.25,1.02,0xbfc3bd)
   g.put(u,v,0,1.02,.42,1.02,0xb8b6aa)
  }

 }
 // 석우관 광장 원형 식재대와 둘레 포장
 const plaza=gateFrame(-32,-104,-.322)
 // 석우관의 입구 축은 원형 정원 중심에서 서쪽으로 약 26m 비껴 있다.
 plaza.apron({u:[-33,14],v:[-27,12],roads:[],side:'#c9c5ba',tile:[.8,.4],draw:({c,line})=>{
  for(let a=-32;a<=14;a+=4.8)line([a,-27],[a,12],'#b39787',.42)
  for(let b=-26;b<=12;b+=4.8)line([-33,b],[14,b],'#b39787',.42)
  for(const [r,color] of [[11,'#777e7b'],[10.65,'#d8d8cf'],[8.5,'#88918e'],[8.15,'#cfd1ca'],[5.8,'#95978f'],[5.3,'#635344']]){
   c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fillStyle=color;c.fill()
  }
  for(let i=0;i<48;i++){const t=i*Math.PI/24;line([5.6*Math.cos(t),5.6*Math.sin(t)],[11*Math.cos(t),11*Math.sin(t)],'#9b9c94',.028)}
 }})
 land.paved.push((x,z)=>{const a=x+32,b=z+104,u=.949*a+.316*b,v=-.316*a+.949*b;return u>-34&&u<15&&v>-28&&v<13})
 for(let i=0;i<60;i++){
  const t=i*Math.PI/30,[x,z]=plaza.at(5.28*Math.cos(t),5.28*Math.sin(t))
  part(x,level(x,z)+.21,z,.57,.38,.5,0xa19e95,1.571-t-.322)
 }
 for(let i=0;i<84;i++){
  const t=i*2.4,r=Math.sqrt(i)*.51,[x,z]=plaza.at(r*Math.cos(t),r*Math.sin(t))
  shrub(x,z,.74+.19*Math.cos(t),1.46)
  if(i>45)part(x,level(x,z)+.77,z,.36,.21,.32,i%2?0xb84056:0xce646b,t,ball)
 }
 for(const [u,v,h] of [[-2,-1,6],[2,1,5.5],[-16,-8,4.5],[-27,15,8.4],[-18,15,4.6],[-11,15,4.1],[8,15,6.4]]){
  const [x,z]=plaza.at(u,v)
  if(!onLane(x,z,-1,1.3))pine(x,z,h,u)
 }
 for(let v=-8;v<=8;v+=4){
  const end=-Math.sqrt(123-v*v)-.5
  for(const q of [-.84,.84]){
   const [x,z]=plaza.at((end-16)/2,v+q)
   part(x,level(x,z)+.22,z,16+end,.18,.2,0x9f9b91,-.322)
  }
  for(let u=-16;u<end;u+=.7)shrub(...plaza.at(u,v),.84,1.3)
 }
 const [x,z]=plaza.at(-21,14)
 part(x,level(x,z),z,2,.92,.94,0x878579,.18,ball)
})
// 창을 둘러싼 벽은 두께를 주고 잘라 낸다. 같은 재료를 쓰는 면은 줄눈 지도를 공유한다.
const finishes=new Map()
function cnueSkin(color,brick=true){
 const key=color+'-'+brick
 if(finishes.has(key))return finishes.get(key)
 const g=surface(512,512),cols=brick?8:4,rows=brick?24:6,w=512/cols,h=512/rows
 g.fillStyle=brick?'#d2b5a1':'#a4a39d';g.fillRect(0,0,512,512)
 for(let j=0;j<rows;j++)for(let i=-1;i<cols;i++){
  const x=(i+(brick&&j%2?.5:0))*w,y=j*h
  g.fillStyle='#'+color.toString(16).padStart(6,'0')
  g.fillRect(x,y,w-1.5,h-1.5)
  const k=Math.sin(i*34+j*17)
  g.fillStyle=k>0?'rgba(255,236,208,.063)':'rgba(21,15,15,.07)'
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
 k.mass(k.p,0,4.05,{all:[[1.2,'apricot/blank'],[2.8,'sky/cw'],[4.05,'wtile/blank']],1:'stone/blank'},{roof:0xd4d4cf,eave:.54,autoRoof:false})
 const e=k.edge(2)
 for(let i=0;i<14;i++){
  const t=(i-6.5)*.117,[x,z]=e.at(4*Math.sin(t),4*Math.cos(t)-2.8)
  const r=e.r+e.sign*t
  for(const [y,h,col] of [[0,1.08,0xc0956d],[1.08,1.7,0x496276],[2.78,.5,pale]])k.part(x,z,y,.5,h,.19,col,r)
  k.part(x,z,1.08,.032,1.72,.32,rail,r)
 }
 for(const j of [0,2])k.box(j,0,.3,2.9,9.35,.1,.72,rail)
 entry(k,0,0,'경비실',1.65,6)
 // 곡면 모서리 유리 하단의 창턱과 얇은 상부 덧창
 for(let i=0;i<14;i++){
  const t=(i-6.5)*.117,[x,z]=e.at(4.11*Math.sin(t),4.11*Math.cos(t)-2.8)
  for(const y of [1.07,2.4,2.79])k.part(x,z,y,.505,.051,.136,0xb4bdc0,e.r+e.sign*t)
 }
 for(const f of [0,1,2,3]){
  const l=E(k,f)
  k.box(f,0,.46,3.91,2*l+1.04,.17,.23,0xc8c6bb)
  k.box(f,0,.44,3.86,2*l+1.04,.056,.24,0x575650)
 }
 // 옥상의 낮은 돌출부. 치수는 사진 비례 추정.
 k.mass(k.rect(0,-2.4,2.4,-2.6,-6.2),4.05,4.9,'gray/blank',{roof:0xc4c6c3,autoRoof:false})
}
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
// 바닥 기준보다 d만큼 낮은 층을 짓는 도구. 비탈 위 건물은 기준 바닥이 뒤쪽 땅 높이라 앞쪽 층을 내려야 한다.
function lower(k,d){
 return {...k,y0:k.y0-d,
  mass:(p,lo,hi,...r)=>k.mass(p,lo-d,Array.isArray(hi)?hi.map(h=>h-d):hi-d,...r),
  box:(j,s,o,y,...r)=>k.box(j,s,o,y-d,...r),
  fins:(j,a,b,n,y,...r)=>k.fins(j,a,b,n,y-d,...r),
  louvers:(j,a,b,y,...r)=>k.louvers(j,a,b,y-d,...r)}
}
designs[0]=k=>{
 k=painted(k)
 // 석우홀. 가운데 큰 홀은 남쪽이 높은 경사지붕, 서쪽과 북쪽은 한 단 낮다.
 const wing=k.pick(0,1,2,5,6,7),hall=k.rect(0,-9,13.2,0,-36.5)
 k.mass(wing,0,9,{all:'cnHall/blank',5:'cnHall/sparse/4.5'},{roof:0x719580,autoRoof:false})
 k.mass(hall,9,[14.6,14.6,12.4,12.4],{all:'cnHall/blank',0:'silver/blank'},{roof:0xe7e6e1,autoRoof:false})
 strip(k,0,-9,13.1,3.2,14.5,'silver/blank',.4)
 k.fins(0,1.5,11.5,6,6.2,8.5,.24,.75,.75,0xcfd3d4)
 for(const j of [2,3]){
  const l=E(k,j,wing)
  strip({...k,edge:(q,poly=wing)=>k.edge(q,poly),box:(q,a,o,y,w,h,d,c,g=cube)=>k.box(q,a,o,y,w,h,d,c,g,wing)},j,-l+.2,l-.2,.2,6.3,'smoke/cw/3.1',.2)
  k.box(j,0,.35,6.3,l*2+.6,2.6,.75,0xb58a5a,cube,wing)
 }
 // 행정동. 바닥 기준은 북쪽 땅이고 층은 3.4m 아래에서 시작한다.
 const d=3.4,q=lower(k,d),j=2,W=E(k,j),R=18.05
 const top=k.pick(2,3,4,5),east=k.rect(j,-12,W,0,-R),west=k.rect(j,-W,-27,0,-R)
 q.mass(east,0,8.25,{all:'gray/bays/4.1',1:'stone/slit/4.1',3:'smoke/cw/4.1'},{roof:0x719580,autoRoof:false,cope:null})
 q.mass(west,0,8.25,{all:'gray/blank'},{roof:0x719580,autoRoof:false,cope:null})
 q.mass(top,8.2,16.4,{all:'gray/bays/4.1',1:'stone/slit/4.1',3:'gray/blank'},{roof:0x719580,autoRoof:false,cope:null})
 // 맨 위층은 앞쪽을 비우고 흰 틀만 지나간다. 동쪽 끝은 막힌 벽이다.
 q.mass(k.rect(j,-W,18,-3.6,-R),16.4,20,{all:'gray/bays/4.1',2:'gray/blank'},{roof:0x719580,autoRoof:false})
 q.mass(k.rect(j,18,W,0,-R),16.4,20.5,{all:'gray/blank',0:'wtile/blank',1:'stone/slit/4.1'},{roof:0x719580,autoRoof:false})
 q.mass(k.rect(j,-29,-22,-9.5,-R+.4),20,23.5,'gray/blank',{roof:0x719580,autoRoof:false})
 for(const s of [-W+.35,W-.35])q.box(j,s,.4,0,.85,20.4,1.2,pale)
 q.box(j,0,.4,19.66,W*2,.86,1.3,pale)
 for(let a=-25;a<19;a+=7.1){q.box(j,a,-1.7,19.7,.38,.54,3.9,pale);q.box(j,a,.35,16.4,.42,3.3,.5,pale)}
 q.box(j,-6,-3.4,19.7,47,.54,.48,pale)
 strip(q,j,18,W-.7,0,20.4,'wtile/blank',.55)
 for(let f=1;f<5;f++)for(let i=0;i<4;i++){
  q.box(j,20+i*1.66,.58,1.5+f*4.1,1.48,1.13,.11,0x354959)
  q.box(j,20+i*1.66,.67,1.43+f*4.1,1.58,.07,.24,rail)
 }
 const rows=[]
 for(const y of [8.2,12.3])rows.push([y,y+.87,1,.71],[y+.87,y+3.57,2],[y+3.57,y+4.1,2,.75])
 glazing(q,j,-29.76,17.95,rows,{pitch:1.49,o:.46,frame:0xb6c4c4,floors:[8.2,12.3],wide:.077})
 glazing(q,j,-11.6,17.95,[[1.9,3.95,0],[4.1,4.97,1,.71],[4.97,7.67,2],[7.67,8.2,2,.75]],{pitch:1.49,o:.42,frame:0xb6c4c4,floors:[4.1]})
 for(const y of [8.18,12.28,16.38]){
  q.box(j,-5.93,.62,y,47.9,.15,.45,0xc8cdcf)
  q.box(j,-5.93,.81,y-.068,47.9,.07,.12,0x505e64)
 }
 for(const s of [-11.6,-4.4,3.2])q.box(j,s,.6,0,.62,8.2,.8,pale)
 q.louvers(j,5,17,12.6,3.4,.69,.89,rail)
 const rear=E(k,4),skin=cnueSkin(0xc5c9c9,false)
 bays(q,4,-rear+.48,rear-.48,8.25,19.9,[9.39,13.48,17.3].flatMap(y=>windowRow(-rear+.84,rear-.84,18,y,2.1,.65)),skin)
 bays(q,4,-rear+.48,11.9,3.3,8.25,windowRow(-rear+.84,11.6,12,5.27,2.15,.65),skin)
 for(const y of [8.22,12.33,16.44])q.box(4,0,.39,y,rear*2,.16,.16,0xe2e4e2)
 // 앞뒤로 뚫린 필로티. 바닥은 북쪽 길과 같은 높이이고 남쪽 광장으로 큰 계단이 내려간다.
 const floor=.45,pass=k.rect(j,-27,-12,.5,-R-.2)
 k.deck(pass,floor,0xc9c7be);k.open(k.rect(j,-27,-12,2,-R-2))
 k.box(j,-19.5,-R/2,4.62,15,.16,R,0xe4e4de)
 k.columns(j,[-19.5],-1.3,floor,4.2,.85,0xe2e3df)
 k.columns(j,[-19.5],-R+1.4,floor,4.2,.85,0xe2e3df)
 slopeFlight(k,j,-19.5,14.2,.5,floor,.34,0xc8c6be)
 slopeFlight(k,4,19.5,14.2,.2,floor,.34,0xc8c6be)
 k.door(3,0,.12,{w:3.4,h:2.8,y:floor,path:0,approach:6,canopy:0},east)
 k.sign(j,-19.5,.75,5.1,'춘천교육대학교',.61,'#1d3542',k.p,7.8)
 // 계단 동쪽의 주차장 입구. 광장 높이에 맞춘다.
 const g=level(...k.edge(j).at(-8.2,2.4))-k.y0
 k.box(j,-8.2,.5,g,5.6,2.6,.3,0x22282d)
 k.box(j,-8.2,.72,g+2.6,6.2,.5,.6,0xaaa599)
 k.sign(j,-8.2,1.06,g+2.84,'주차장 입구',.36,'#233a4a')
 for(const s of [-11,-5.4])k.box(j,s,1.4,g,.42,1.1,2.6,0xaaa79d)
 for(let i=0;i<3;i++)q.box(j,-9+i*7,-13,20,5.6,1.4,3.9,0x9da59d)
 kit.back(k,4)
}
// 학술정보센터. 준공사진과 동측 건물 윤곽에서 확인한 필로티와 안마당.
// 외장 살은 평면에서 굽은 벽을 따라 돌리고 계단 양쪽 끝은 현장처럼 넓힌다.
designs[1]=k=>{
 const p=k.p,H=15.6,h=1.95,under=6.2,red=0xa5543d
 const wing=[[162,-15],[171.6,-58.2],[197.2,-47.7],[194.7,-24.1],[184.3,-24.6],[184,-15]]
 const south=[[168,7],[188,7],[200.5,-5.6],[204.8,8.1],[177.1,26.4]]
 const path=[[162,-15],[188,-15],[191,7],[168,7],[159,5],[158,-15]]
 k.mass(wing,0,under,{all:'cream/blank',0:'clear/cw',5:'teal/cw'},{autoRoof:false,cope:null})
 k.mass(south,0,under,{all:'redpanel/blank',0:'glass/cw',4:'clear/cw'},{autoRoof:false,cope:null})
 k.open(path)
 k.mass(p,under,H,{all:'granite/band/4.7',...Object.fromEntries([0,1,2,3,4,5,6,7,8,11,12].map(j=>[j,'teal/cwband/4.7']))},{roof:0xaaa99e,soffit:0xe3dccc,cope:0xb2a794,autoRoof:false})
 for(const j of [0,1,2,3,4,5,6,7,8]){
  const L=k.edge(j).L,n=Math.max(1,Math.round(L/.64))
  for(let i=0;i<n;i++){
   const s=((i+.5)/n-.5)*L
   // 테라코타 차양 사이의 수평 틈은 코너와 양 끝에서 열려 있다.
   const open=j>0&&j<6||j===0&&s>-.14*L||j===6&&s<.16*L
   for(const [bottom,top] of open?[[under-.12,11.92],[13.17,H+.12]]:[[under-.12,H+.12]]){
    k.box(j,s,.45,bottom,.167,top-bottom,.73,i%4?red:0x99462e)
    k.box(j,s,.82,bottom,.122,top-bottom,.037,0xc47751)
   }
   if(open)k.box(j,s,.19,11.92,.073,1.26,.14,0x473c35)
  }
  for(const y of [under,9.5,11.92,13.17,H-.12])k.box(j,0,.19,y,L+.08,.13,.39,0x5e5149)
 }
 // 두 동 사이 보행 통로
 for(const x of [165.5,174.5,182.5])for(const z of [-12,-3,5]){
  k.part(x,z,h,.65,under-h,.65,0xddd8cb,0,pole)
  k.part(x,z,h,.76,.19,.76,rail,0,pole)
  ;(k.posts??=[]).push([x,z,.42])
 }
 const deck=[[155.7,-18],[162,-33],[163,-31],[162,-15],[184,-15],[188,7],[168,7],[177,26],[168.8,29],[157.7,8]]
 k.deck(deck,h,0xcec4b4)
 land.paved.push((x,z)=>x>150&&x<189&&z>-30&&z<30)
 land.extra.push(()=>{
  clearBeds((x,z)=>x>149&&x<192&&z>-35&&z<30)
  for(const side of [-1,1])for(let i=0;i<15;i++){
   const x=side<0?163+i*.96:174+i*.56,z=side<0?-51+i*.95:30.5-i*.32
   if(grassy(x,z)&&!onLane(x,z,-1,.8))shrub(x,z,.64+.15*Math.cos(i),1.3)
  }
 })
 // 필로티의 판석 줄눈과 출입문 유도띠
 for(let x=158;x<=184;x+=1.5)k.part(x,-4,h+.006,.019,.011,21.7,0x9f9588)
 for(let z=-14;z<=6;z+=1.5)k.part(171,z,h+.006,26,.011,.02,0x9f9588)
 for(const z of [-10.6,-6.1])k.part(170.8,z,h+.012,25.6,.017,.24,0x988d81)
 // 안뜰의 곡선 앉음벽
 const yard=[[184,-15],[184.3,-24.6],[194.7,-24.1],[191,-10],[199,-5],[188,7]]
 k.deck(yard,h,0xbcb4a6)
 for(let i=0;i<3;i++)for(let m=0;m<24;m++){
  const a=-1.12+m*.094,r=7.6+i*1.25
  k.part(186+r*Math.cos(a),-12+r*Math.sin(a),h-.03,.54, .32*(i+1),r*.098,0xbebbb1,-a)
 }
 for(let i=0;i<13;i++){
  const q=i*.35,f=z=>[157.3+.077*z-q,z],a=-18+i*.48,b=8+i*.36
  const tread=[f(a),f(b),[169-q,29+i*.08],[168.6-q,29+i*.08], [f(b)[0]-.38,b],[f(a)[0]-.38,a]]
  const y=h-.15*i
  k.mass(tread,0,y,'redpanel/blank',{roof:i%2?0x966047:0x86503a,cope:null,autoRoof:false})
  platforms.push((x,z)=>inside(tread,x,z)?k.y0+y:undefined)
 }
 // 접근로 북측 경사판
 const ramp=[[162,-33],[156,-18],[151.5,-19.4],[158,-34.4]]
 k.mass(ramp,0,[h,h,.13,.13],'stone/blank',{autoRoof:false,cope:null,roof:0xb6b1a6})
 platforms.push((x,z)=>inside(ramp,x,z)?k.y0+.13+(h-.13)*clamp((x-.4*z-159.4)/4.1,0,1):undefined)
 k.door(5,2,.04,{w:5,y:h,h:3,path:0,canopy:0,main:false},wing)
 k.enter(0,0,0,{path:0,approach:17},[[162,-17],[162,1],[184,1],[184,-17]])
 k.sign(5,2,.54,5.4,'학술정보센터',.64,'#343b3c',wing,6)
 for(const x of [168,173,178])for(const z of [-9,-1,4])k.part(x,z,under-.08,.28,.08,.28,0xfff1c7,0,pole)
 for(let x=164;x<=184;x+=1.5)k.part(x,-4,under-.025,.025,.024,21,0x998f83)
 for(let z=-14;z<=5;z+=1.5)k.part(174,z,under-.025,20,.024,.025,0x998f83)
 k.mass([[176,-43],[190,-39],[188,-31],[175,-34]],H,H+2.7,'gray/panel',{roof:0xb6b8b3,autoRoof:false})
 for(const z of [-35,-31,-27])k.part(170,z,H,2.2,1.2,1.4,0xd4d4cb)
 // 필로티 양면 유리벽과 테두리. 계단에서 안쪽 정원까지의 통로는 비운다.
 const hall=[[h+.03,4.32,0],[4.32,5.37,0],[5.37,6.16,1,.61]]
 glazing(k,0,-20.9,20.9,hall,{o:.095,pitch:1.29,frame:0x687577},wing)
 glazing(k,0,-9.65,9.66,hall,{o:.11,pitch:1.27,frame:0x646d6d},south)
 for(const [a,b] of [[-10.93,-.74],[4.7,10.94]])glazing(k,5,a,b,hall,{o:.1,pitch:1.19,frame:0x647279},wing)
 for(const x of [165.5,174.5,182.5])for(const z of [-12,-3,5]){
  k.part(x,z,under-.14,.75,.14,.75,0xb9b3a7,0,pole)
  for(const y of [h+1.14,h+2.34,h+3.54])k.part(x,z,y,.665,.017,.665,0xa69f94,0,pole)
 }
 for(let i=0;i<13;i++){
  const z=-17.9+i*.48,b=7.88+i*.36,y=h-.15*i
  const a=[157.3+.077*z-i*.35,k.y0+y+.012,z],q=[157.3+.077*b-i*.35,k.y0+y+.012,b]
  beam(a,q,.025,0xc79981,.053)
 }
}
// 과학관 남동 모서리. 원호를 따라 바깥쪽으로 벌어지는 백색 콘크리트 지지벽.
designs[3]=k=>{
 const H=12.5,j=0,W=E(k,j),e=k.edge(j)
 k.mass(k.p,0,H,{all:'cnScience/band/4.15',0:'smoke/cw/4.15',2:'cnScience/blank'},{roof:0xd0d0c8,autoRoof:false,cope:pale})
 for(const w of [1,5,6]){
  const L=E(k,w)
  k.fins(w,-L+.24,L-.24,Math.round(L/4)+1,0,H,.39,.72,.3,pale)
  bands(k,w,-L,L,4,12.2,4.1,.45,pale,.28)
  k.box(w,0,.3,H-.62,L*2+.6,1.08,1.1,pale)
 }
 const arc=(t,r=13.25)=>e.at(Math.sin(t)*r,Math.cos(t)*r-8.95)
 for(let i=0;i<28;i++){
  const t=-.84+(i+.5)*.06,[x,z]=arc(t)
  for(const y of [4.05,8.2,H])k.part(x,z,y-.28,.84,y===H?.88:.38,1.07,0xe7e4de,e.r+t)
  if(i%2===0){k.part(x,z,H+.55,.06,.73,.06,rail);k.part(x,z,H+1.28,1.68,.06,.068,rail,e.r+t)}
 }
 for(const a of [-.63,-.21,.21,.63]){
  const poly=(half,r)=>[arc(a-half,r),arc(a+half,r),arc(a+half,r-.47),arc(a-half,r-.47)]
  const pos=[],lower=poly(.016,13.4),upper=poly(.204,13.86)
  for(let j=0;j<4;j++){
   const q=(j+1)%4
   for(const [p,y] of [[lower[j],0],[upper[j],H],[upper[q],H],[lower[j],0],[upper[q],H],[lower[q],0]])pos.push(p[0],k.y0+y,p[1])
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.computeVertexNormals()
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xedede9,side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;model.add(m)
 }
 for(const y of [4.05,8.2,H]){
  const p=[e.at(-W,-.2),e.at(W,-.2)]
  for(let i=12;i>=0;i--)p.push(arc(-.84+.14*i))
  k.mass(p,y-.32,y,'white/blank',{autoRoof:false,roof:0xd1d1c7,cope:null})
 }
 k.mass(k.rect(1,-7,3,-1,-9),H,H+2.6,'cnScience/blank',{roof:0x7a9073,autoRoof:false})
 entry(k,0,0,'과학관',3.5,12)
 // 곡면 벽 위의 얇은 반투명 처마와 방사형 뼈대
 const glass=new T.MeshStandardMaterial({color:0xa4c9d0,transparent:true,opacity:.53,side:T.DoubleSide,roughness:.21})
 const outline=[]
 for(let i=0;i<=30;i++){
  const t=-.84+i*.056
  outline.push(arc(t,14.86))
  if(i%2===0){
   const [x,z]=arc(t,13.18),[u,v]=arc(t,14.96)
   beam([x,k.y0+H+1.29,z],[u,k.y0+H+1.29,v],.076,0xb3b7b7)
  }
 }
 for(let i=30;i>=0;i--)outline.push(arc(-.84+i*.056,13.1))
 real.plate(outline,k.y0+H+1.29,.055,glass)
 for(const a of [-.63,-.21,.21,.63]){
  for(const y of [8.92,10.43]){
   const [x,z]=arc(a,13.89)
   k.part(x,z,y,.54,.48,.11,0x717c80,e.r+a)
  }
 }
 for(const side of [1,5]){
  const l=E(k,side)
  for(const y of [3.8,7.91,12.07])k.box(side,0,.55,y,l*2,.18,.69,0xe5e5df)
 }
 // 항공사진의 서쪽 큰 모듈과 북동쪽 작은 모듈. 지지대 높이와 개별 분할은 추정.
 for(const [face,center,cols,rows,depth] of [[6,-1.9,10,10,2.43],[2,0,5,3,2.55]]){
  for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
   const s=center+(col-(cols-1)/2)*1.91,o=-depth-row*1.78
   k.box(face,s,o,H+.24,1.87,.12,1.74,0x273b52)
   k.box(face,s,o,H+.36,.021,.017,1.73,0x8496a2)
  }
 }
}
// 돌을 엇갈려 놓은 경계와 계절별 관목 군락. 개별 수종과 화색은 추정.
function bed(a,b,depth=2){
 const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),r=-Math.atan2(dz,dx)
 for(let i=0;i<L;i+=.8){
  const x=a[0]+i*dx/L,z=a[1]+i*dz/L
  if(onLane(x,z,-1,.62))continue
  part(x,level(x,z)+.1,z,.43,.26+.09*Math.cos(i*5),.36,i%3<1?0x969083:0xaaa395,r,ball)
  for(let j=.75;j<depth;j+=1.05){
   const u=x+dz*j/L,v=z-dx*j/L
   if(onLane(u,v,-1,.6)||D.buildings.some(q=>inside(q[2],u,v)))continue
   const h=.55+.35*Math.sin(i*.35+j*.3)**2
   shrub(u,v,h,1.52)
   if(Math.sin(i*.48+j*.4)>.18)part(u,level(u,v)+h*.72,v,.44,.17,.38,Math.cos(i*.37)<0?0xb35365:0xd482a4,r,ball)
  }
 }
}
function paving(p,color,y=.17,map=null){
 const m=drape(p,y,1.4,new T.MeshStandardMaterial({color,map,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}))
 m.receiveShadow=true;model.add(m)
 const covers=(x,z)=>inside(p,x,z)
 const n=Math.sqrt(turf.length),xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
 for(let i=Math.floor((Math.min(...xs)/D.size+.5)*n);i<=(Math.max(...xs)/D.size+.5)*n;i++)
  for(let j=Math.floor((Math.min(...zs)/D.size+.5)*n);j<=(Math.max(...zs)/D.size+.5)*n;j++)
   if(covers(((i+.5)/n-.5)*D.size,((j+.5)/n-.5)*D.size))turf[j*n+i]=0
 clearBeds(covers);land.paved.push(covers)
}
// 연속 계단과 참, 난간의 경사를 동별 대지에 맞춘다.
function stairEntry(k,j,s,n,w,title,approach=16,tone=0xbcb7aa,depth=2){
 const y=.15*n,e=k.edge(j)
 k.deck(k.rect(j,s-w/2,s+w/2,depth,-.1),y,tone)
 k.stairs(j,s-w/2,s+w/2,depth,n,tone)
 for(const a of [s-w/2,s+w/2]){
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
 k.sign(j,s,depth*1.22,y+3.16,title,.51,'#efede6',k.p,w-.5)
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
 // 청색 포장 범위는 강의동 끝과 삼거리 사이. 구본관 터는 흙바닥으로 둔다.
 paving([[33.5,-12.6],[41.9,-11],[42.6,-4.5],[44.4,2.6],[50,11],[50.4,15.2],[38,17.6],[28,20.4],[33,2]],0x5b9cc9,.2)
 bed([79,20],[112,31],4.2)
 bed([112,31],[127,28],2.55)
 for(const [x,z,h] of [[88,21,4.5],[99,25,5.8],[112,28,4.4],[126,27.5,4.7],[65,-14,6]])if(!onLane(x,z,-1,1))pine(x,z,h,x)
 // 1층 앞 주차 및 정문 벽돌 보도
 const g=gateFrame(-112,161.7,-.814)
 clearBeds((x,z)=>Math.hypot(x+112,z-162)<13)
 g.apron({u:[-17.1,-6.08],v:[-2.8,4.8],roads:[],tile:[.28,.14],side:'#ac8874',draw:({line})=>{
  for(const b of [-1,2])line([-17,b],[-5.45,b],'#c8bdab',.33)
 }})
 g.apron({u:[6.08,18.2],v:[-4.6,7.4],roads:[],tile:[.24,.12],side:'#b78069',draw:({line})=>{
  for(const b of [-2,2,6])line([5.4,b],[18.2,b],'#d3ccbc',.28)
 }})
 // 운동장 보도 바깥으로 벤치를 빼서 통행 폭을 확보한다.
 const field=gateFrame(-169,-67.85,-.723)
 for(const u of [17,20,39,42,71,74]){
  const [x,z]=field.at(u,6.1)
  if(!onLane(x,z,-1,.6))bench(x,z,Math.PI-.723)
 }
 // 서쪽 숲과 운동장 사이에 거리뷰에서 보이는 쉼터
 for(const [x,z,r] of [[-133,-56,-.8],[-130,-53,-.8],[-119,-41,-.8],[-121,-43,-.8]]){
  if(grassy(x,z)&&!onLane(x,z,-1,1.3))bench(x,z,r)
 }
 for(const [x,z,h] of [[-136,-54,8],[-131,-49,9.5],[-123,-44,9],[-119,-38,8.2],[-113,-34,9],[-111,-26,8]])if(!onLane(x,z,-1,1.3))pine(x,z,h,z)
})
// 소정홀의 밝은 외벽과 짙은 동쪽 끝벽, 파란 외부 철골
designs[4]=k=>{
 k.mass(k.p,0,11.85,{all:'cnLecture/band/3.95',3:'cnLecture/blank',4:'basalt/blank',7:'cnLecture/blank'},{roof:0x925447,autoRoof:false})
 for(const j of [2,5]){
  const L=E(k,j)
  piers(k,j,6.8,.45,.44,11.9,0xe2d8bf)
  bands(k,j,-L,L,3.95,11.85,3.95,.46,0xefe8d8,.41)
 }
 k.mass(k.rect(5,4,15,-8,-14),11.85,14.6,'cnLecture/sparse',{roof:0x854f41,autoRoof:false})
 strip(k,5,-18,-10,0,8,'white/grid/4',.48)
 // 두 칸의 청색 V자 보강재. 3층 창 앞은 비운다.
 const frames=[-7,11]
 for(const c of frames)for(const a of [-1,1]){
  k.box(5,c+2.4*a,.84,0,.22,8.15,.38,0x235d9d)
  for(let i=0;i<2;i++)k.brace(5,c+a*2.4,i*4+4,c,i*4,.94,.23,0x286fb2)
 }
 k.box(5,0,.32,11.66,E(k,5)*2+.52,.45,.74,0xebe4ce)
 entry(k,5,3,'강의동')
 // 소정홀 전면 강재 보강부 뒤에서 층별로 끊기는 창과 수직 배수관
 const wall=cnueSkin(0xe2dac2,false)
 for(const [a,b,n] of [[-10,-3.55,3],[5.86,19.94,6]]){
  bays(k,5,a,b,.13,11.73,[.96,4.91,8.86].flatMap(h=>windowRow(a,b,n,h,2.31,.79)),wall,{o:.41,div:3})
  for(const y of [3.78,7.74,11.56])k.box(5,(a+b)/2,.52,y,b-a,.21,.31,0xd4c8b2)
 }
 for(const a of [-10.24,6.07,18.4])downpipe(k,5,a,11.74,.64,0x766456)
 for(const c of frames)for(const y of [0,3.92,7.88]){
  k.box(5,c,.86,y,5.11,.24,.4,0x235d9d)
  for(const a of [c-2.4,c+2.4]){
   k.box(5,a,1.1,y,.53,.5,.052,0x345881)
   for(const v of [-.16,.16])for(const h of [.08,.4])k.box(5,a+v,1.14,y+h,.051,.051,.064,0xaab6bf)
  }
 }
 // 북서쪽의 초록 반투명 곡면 자전거 보관대. 치수는 위성사진 비교 추정.
 land.extra.push(()=>{
  const [sx,sz]=k.edge(8).at(0,1.7),g=gateFrame(sx,sz,k.edge(8).r)
  for(let i=0;i<9;i++){const t=(i-4)/4;g.put(0,t*1.1,2.25-.45*t*t,9,.05,.32,0x5fa98a,glassBox)}
  for(const u of [-4.2,0,4.2])for(const v of [-1,1])g.put(u,v,0,.07,1.85,.07,rail,pole)
  for(let u=-3.8;u<4;u+=.62)g.put(u,0,0,.05,.72,.9,0x7d8488)
 })
}
// 집현관. 유리 코너와 세로로 가늘게 갈라진 회색 계단실, 낮은 북쪽 강당.
designs[5]=k=>{
 k=painted(k)
 const H=12.3
 k.mass(k.pick(0,1,2,10,11,12),0,7.8,{all:'white/slit/3.9',0:'white/blank'},{roof:0x829e80,autoRoof:false})
 const p=k.pick(2,3,4,5,6,7,8,9,10)
 k.mass(p,0,H,{all:'white/blank',3:'smoke/cw/4.1',4:'smoke/cw/4.1'},{roof:0x759375,autoRoof:false})
 // 모서리를 돌아가는 유리 현관부와 흰 윗벽
 for(const face of [5,6]){
  const w=E(k,face),rows=[]
  for(const y of [4.1,8.2])rows.push([y,y+.9,1,.5],[y+.9,Math.min(y+3.9,10.7),0,.72])
  glazing(k,face,-w+.14,w-.14,rows,{o:.33,pitch:1.03,frame:0x353939,floors:[4.1,8.2]})
  k.box(face,0,.36,10.7,w*2+.5,1.65,.75,0xececea)
  k.box(face,0,.3,3.75,w*2+.3,.45,.5,0xdcdcd8)
 }
 // 갈회색 계단탑과 세로 유리 띠
 k.mass(k.rect(8,-3.56,3.56,.14,-8),0,14.8,{all:'slate/blank'},{roof:0x789374,autoRoof:false})
 const dusk=cnueSkin(0x77706a,false),base=cnueSkin(0x4b4c50,false)
 bays(k,8,-3.5,3.5,.1,14.7,[[-.75,.75,1.2,13.2,[4.1,8.2]]],dusk,{o:.3,depth:.2,div:2})
 // 2025년에 바뀐 외장. 1층은 짙은 회색, 위 두 층은 갈회색 바탕에 흰 테두리를 두른다.
 for(const face of [2,4]){
  const l=E(k,face),x=i=>-l+.3+i*(2*l-.6)/12
  bays(k,face,-l+.1,l-.1,.15,4.05,windowRow(-l+.3,l-.3,12,1.2,2,.6),base,{div:3})
  bays(k,face,-l+.1,l-.1,4.05,12.2,[5.35,9.35].flatMap(h=>windowRow(-l+.3,l-.3,12,h,2,.6)),face===2?cnueSkin(0x55565a,false):dusk,{div:3})
  k.box(face,0,.43,3.95,2*l+.3,.95,.2,0xececea)
  k.box(face,0,.43,11.62,2*l+.3,.75,.2,0xececea)
  for(const s of [-l+.12,l-.12])k.box(face,s,.43,3.95,.9,8.3,.2,0xececea)
  for(const i of [3,4,8])k.box(face,x(i),.43,4.8,1.05,6.9,.2,0xececea)
  for(const i of [1,7,10])downpipe(k,face,x(i),11.7,.6,0xdcdedd)
 }
 fireStair(k,3,3,4.1,6)
 stairEntry(k,5,0,3,8.4,'집현관',10)
 for(let i=0;i<3;i++)k.box(5,0,2.29+i*.34,.442-i*.15,8.34,.013,.064,0x817568)
 // 남측 주차열은 출입 계단과 동쪽 횡단부 앞에서 끊는다.
 land.extra.push(()=>{
  const q=k.edge(4).at
  paving(k.rect(4,-22,21,7.65,1),0x747679,.154)
  for(const [a,b] of [[-20,-7.5],[-4.5,18]]){
   for(let u=a;u<b+.01;u+=2.5){
    ribbon([q(u,1.35),q(u,6.06)],.11,.196,0xe6e3d9,model,false)
    if(u+.1<b){
     const [x,z]=q(u+1.25,1.98)
     part(x,level(x,z)+.16,z,1.55,.15,.17,0x545451,k.edge(4).r)
    }
   }
   ribbon([q(a,1.35),q(b,1.35)],.115,.196,0xe5e2dd,model,false)
  }
  // 현관 앞 콘크리트 마당과 파란 광장으로 내려가는 굽은 큰 계단
  const yard=[[54,-7],[61,-13],[68.5,-15.5],[74.6,-12.4],[76.2,-4.8],[83,1.2],[80,5],[70.6,2.6],[63,1.5],[57.6,.6]]
  paving(yard,0xb9b7ae,.12)
  grandStair([[42.6,-4.5],[44.4,2.6],[50,11]],[[54.6,-7],[57.6,.4],[57,8.4]],20)
 })
}
// 아래 곡선에서 위 곡선까지 같은 수의 단으로 나눈 돌계단. 보행 판정도 같은 단을 쓴다.
function grandStair(low,high,n){
 const fine=q=>{const out=[];for(let i=0;i<=16;i++){const t=i/16,a=(1-t)**2,b=2*t*(1-t),c=t*t,m=[2*q[1][0]-(q[0][0]+q[2][0])/2,2*q[1][1]-(q[0][1]+q[2][1])/2];out.push([a*q[0][0]+b*m[0]+c*q[2][0],a*q[0][1]+b*m[1]+c*q[2][1]])}return out}
 const A=fine(low),B=fine(high),row=t=>A.map((q,i)=>[lerp(q[0],B[i][0],t),lerp(q[1],B[i][1],t)])
 const y0=Math.min(...A.map(q=>level(...q))),y1=Math.max(...B.map(q=>level(...q)))+.14,pos=[],treads=[]
 // 땅이 가운데서 볼록하므로 단 높이는 같게 두고, 각 단의 앞선을 땅보다 낮아지지 않는 자리에 놓는다.
 const N=80,ground=Array.from({length:N+1},(_,i)=>[i/N,i===N?y1:i?Math.min(y1,Math.max(...row(i/N).map(q=>level(...q)))+.08):y0]),hull=[]
 for(const g of ground){while(hull.length>1){const [u,v]=hull.slice(-2);if((v[1]-u[1])*(g[0]-u[0])<=(g[1]-u[1])*(v[0]-u[0]))hull.pop();else break}hull.push(g)}
 const at=h=>{for(let i=1;i<hull.length;i++){const [a,b]=[hull[i-1],hull[i]];if(h<=b[1]+1e-6)return b[1]-a[1]<1e-6?a[0]:lerp(a[0],b[0],(h-a[1])/(b[1]-a[1]))}return 1}
 const cut=Array.from({length:n+1},(_,i)=>i===n?1:i?at(lerp(y0,y1,i/n)):0)
 for(let i=0;i<n;i++){
  const a=row(cut[i]),b=row(cut[i+1]),y=lerp(y0,y1,(i+1)/n),old=lerp(y0,y1,i/n)-(i?.02:.8)
  for(let m=0;m<16;m++){
   const [p,q,r,w]=[a[m],a[m+1],b[m+1],b[m]],V=(c,h)=>[c[0],h,c[1]]
   pos.push(...V(p,y),...V(q,y),...V(r,y),...V(p,y),...V(r,y),...V(w,y),...V(p,old),...V(q,old),...V(q,y),...V(p,old),...V(q,y),...V(p,y))
  }
  for(const [c,e] of [[a[0],b[0]],[a[16],b[16]]])pos.push(c[0],y0-.8,c[1],e[0],y0-.8,e[1],e[0],y,e[1],c[0],y0-.8,c[1],e[0],y,e[1],c[0],y,c[1])
  treads.push([a.concat(b.slice().reverse()),y])
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.computeVertexNormals()
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xb4b0a6,side:T.DoubleSide,roughness:.94}));m.castShadow=m.receiveShadow=true;model.add(m)
 const whole=A.concat(B.slice().reverse()),cover=(x,z)=>inside(whole,x,z)
 land.paved.push(cover);clearBeds(cover)
 platforms.push((x,z)=>{if(!cover(x,z))return;for(const [q,y] of treads)if(inside(q,x,z))return y})
 for(const [p,q] of [[A[0],B[0]],[A[16],B[16]]])beam([p[0],y0+.35,p[1]],[q[0],y1+.35,q[1]],.42,0xa9a59a)
}
// 홍익관. 행정동 쪽 둥근 후면과 중정, 유리홀 앞 돌출 계단
designs[6]=k=>{
 k.mass(k.p,0,16.2,{all:'cnHongik/bays/4.05',0:[[4.05,'wtile/bays'],[16.2,'cnHongik/band/4.05']],1:'teal/cw',2:'teal/cw',8:'cnHongik/blank'},{roof:0x84a486,autoRoof:false})
 for(const j of [0,3,7,11]){
  const W=E(k,j)
  bands(k,j,-W,W,4,16.2,4.05,.34,pale,.2)
  piers(k,j,6.3,.4,.55,16.2,0xd2b5a5)
 }
 k.box(0,0,1,3.82,38,.46,2.56,pale)
 k.box(0,0,2.27,4.14,38,.17,.25,0x437f7f)
 k.mass(k.rect(2,-4,4,.31,-6),0,18.35,{all:'cnHongik/blank',0:'teal/cw/4.6'},{roof:0x929d8a,autoRoof:false})
 for(const y of [4,8,12,16])k.part(54,-122,y-3.95,6.2,3.92,6.2,0xb59080,0,pole)
 for(const y of [4,8,12,16])k.part(54,-122,y-.6,6.6,.63,6.6,0xd9cebd,0,pole)
 k.mass(k.rect(0,-17,-10,-6,-11),16.2,19.2,'cnHongik/blank',{roof:0x879c87,autoRoof:false})
 stairEntry(k,1,0,7,7.2,'홍익관',16,0x928e81,3.4)
 // 1층 회백색 외벽과 위쪽 벽돌 외벽의 창 간격을 분리한다.
 const front=E(k,0)
 bays(k,0,-front+.32,front-.32,.12,3.76,windowRow(-front+.63,front-.63,13,1.06,1.97,.58),cnueSkin(0xd5d4cc,false))
 bays(k,0,-front+.32,front-.32,4.24,16.12,[5.03,9.1,13.13].flatMap(y=>windowRow(-front+.44,front-.44,15,y,2.16,.65)),cnueSkin(0xc59d8b))
 for(const s of [-16.45,-7.5,1.49,10.63,18.77])downpipe(k,0,s,15.63,.68,0x624535)
 const glassRows=[]
 for(const b of [0,4.5,9,13.5])glassRows.push([b,b+2.79,0],[b+2.79,b+3.54,1,.64],[b+3.54,b+4.5,0])
 glazing(k,2,-3.95,3.95,glassRows,{o:.41,pitch:1.32,frame:0x97acaa})
 k.box(1,0,1.99,4.06,8.73,.53,4.16,0x36757a)
 k.box(1,0,4.1,4.52,8.74,.09,.08,0xb6cdca)
}
// 운동장 건너 체육관과 무용관. 3D에 남은 예전 벽돌 대신 최근 거리뷰의 금속 마감.
designs[7]=k=>{
 k.mass(k.p,0,11.7,{all:'gray/blank',0:'metal/hall',7:'gray/hall/5.85'},{roof:0xdedede,autoRoof:false})
 const j=1,W=E(k,j)
 k.gable(k.p,1,11.91,1.65,0xbcbfc0,.28)
 for(let a=-W+.8;a<W;a+=.98)k.box(j,a,.11,0,.038,11.65,.18,0xa7aaab)
 for(let a=-W+2;a<W;a+=4.35)k.box(j,a,.24,2.8,.48,9.2,.64,0xd3d6d5)
 for(const a of [-13,19]){
  k.box(j,a,1.04,3,9.1,.54,2.2,0x41484e)
  k.door(j,a,.24,{w:5.3,h:2.9,canopy:0,main:a===-13,path:6,approach:12})
 }
 k.sign(j,-13,2.19,3.28,'체육관',.5,'#edece6')
 // 현관 옆의 자전거 거치대
 for(let i=0;i<9;i++){
  const a=-8+i*.68
  for(const b of [1.1,2])k.box(1,a,b,0,.06,.91,.06,rail,pole)
  k.box(1,a,1.55,.88,.065,.065,.96,rail)
 }
 land.extra.push(()=>{
  paving(k.rect(1,-21,23,2.64,.08),0xb8b6b0)
  const q=k.edge(1).at
  // 체육관 동쪽 모서리. 청색 채움 없이 흰 픽토그램과 빗금 구역이 붙는다.
  const pad=k.rect(1,-27.45,-22.34,4.18,.085)
  paving(pad,0x616265,.18)
  ribbon(pad,.108,.195,0xf0eee2,model)
  for(let a=-26.96;a<-22.49;a+=.85)ribbon([q(a-.37,3.03),q(a+.13,4.09)],.093,.205,0xe8e7dd,model,false)
  ribbon([q(-27.4,3.03),q(-22.34,3.03)],.1,.205,0xe8e7dd,model,false)
  const stripe=(pts,w=.106)=>ribbon(pts.map(([a,b])=>q(-24.9+a,1.58+b)),w,.211,pale,model,false)
  const [x,z]=q(-25.22,2.33)
  part(x,level(x,z)+.208,z,.36,.023,.36,pale,0,pole)
  stripe([[-.27,.46],[-.14,-.17],[.47,-.17],[.72,-.71],[.96,-.63]],.137)
  stripe([[-.19,.1],[.26,.1]])
  stripe(Array.from({length:20},(_,i)=>[-.31+.608*Math.cos(.64+i*.255),-.19+.608*Math.sin(.64+i*.255)]))
 })
 // 체육관 긴 쪽 외장 상부 플래싱과 두 출입구 위 사각 강재 차양
 for(const f of [1,7]){
  const w=E(k,f)
  k.box(f,0,.47,11.46,2*w+.45,.42,.96,0x727678)
  k.box(f,0,.47,11.89,2*w+.54,.086,1.02,0xcbd1d1)
  for(let y=1.2;y<11.39;y+=1.23)k.box(f,0,.171,y,w*2,.019,.044,0xa5a7a7)
 }
 for(const s of [-13,19]){
  for(const u of [-4,4]){
   k.box(1,s+u,1.05,2.87,.131,.16,2.12,0x383d42)
   k.box(1,s+u,.37,.02,.37,2.91,.41,0xd1d2cb)
  }
  for(let i=-3;i<=3;i++)k.box(1,s+i*1.22,1.26,2.964,.064,.08,1.74,0x8c9295)
 }
}
designs[8]=k=>{
 // 앞쪽은 낮은 평지붕, 뒤쪽은 파란 회색 박공. 벽은 회색 석재판이다.
 const W=E(k,1),L=E(k,2)*2,rear=k.rect(1,-W,W,-5.4,-L),front=k.rect(1,-W,W,0,-5.4),stone=cnueSkin(0x97979a,false)
 k.mass(front,0,4.1,'gray/blank',{roof:0x8c9092,autoRoof:false})
 k.mass(rear,0,4.95,'gray/blank',{autoRoof:false,cope:null})
 k.gable(rear,1,4.95,1.75,0x758897,.35,0xb7babb)
 bays(k,1,-W+.05,W-.05,.08,3.95,[[-6.6,-4.9,1.15,2.75],[-4,-2.3,1.15,2.75],[2.3,4,1.15,2.75],[4.9,6.6,1.15,2.75]],stone,{div:2})
 for(const [f,a,b] of [[2,-L/2+6,L/2-.4],[0,-L/2+.4,L/2-6]])bays(k,f,a,b,.08,4.8,windowRow(a,b,6,2.6,1.2,.42),stone,{div:2})
 for(const f of [0,1,2])k.box(f,f===1?0:f===2?-L/2+2.7:L/2-2.7,.3,3.85,f===1?W*2+.8:5.7,.42,.7,0x55595d)
 // 가운데 솟은 짙은 금속 차양과 현관
 k.box(1,0,.95,3.05,4.6,1.5,2,0x4a4f53);k.box(1,0,.95,4.55,2.6,.5,1.9,0x4a4f53)
 for(const s of [-2.15,2.15])k.box(1,s,.95,0,.3,3.05,1.9,0x5a5f63)
 k.door(1,0,.02,{w:3.1,h:2.7,path:4.1,canopy:0,approach:10,steps:true})
 k.sign(1,0,1.99,3.75,'무용관',.6,'#e9ecec',k.p,3.4)
 land.extra.push(()=>{
  // 숲 입구 유리 전시대. 내용물과 각인은 식별 불가
  const x=-155,z=-90.2,y=level(x,z)
  part(x,y,z,1.38,.34,1.06,0x90918a,-.8)
  part(x,y+.34,z,1.16,1.95,.87,0x92aaaa,-.8,glassBox)
  const g=gateFrame(x,z,-.8)
  for(const a of [-.58,.58])for(const b of [-.44,.44])g.put(a,b,.32,.045,2,.045,pale)
  g.put(0,0,2.3,1.26,.085,.96,pale)
  for(const [u,v] of [[-160,-92],[-155,-97],[-157,-103]])pine(u,v,4.4,u)
 })
 for(const a of [-7.45,7.45])downpipe(k,1,a,3.8,.5,0x777d7d)
}
designs[9]=k=>{
 k=painted(k)
 // 2024년 화면부터 민트색 벽과 갈색 가로띠로 칠해져 있다.
 const H=7.2,mint=cnueSkin(0xaed8d2,false)
 k.mass(k.p,0,H,{all:'white/blank'},{roof:0x5d8266,autoRoof:false})
 k.p.forEach((_,j)=>{
  const W=E(k,j)
  if(W<2)return
  const n=Math.max(1,Math.round(W*2/3.75)),a=-W+.35,b=W-.35
  const lower=j===1?[...windowRow(-20.1,-15.6,1,1.02,2.14,.74),...windowRow(-8.34,20.02,8,1.02,2.14,.74)]:windowRow(a,b,n,1.5,1.35,j===1?.7:.5)
  bays(k,j,-W+.05,W-.05,.1,H-.1,[...lower,...windowRow(a,b,j===1?11:n,4.6,1.6,.54)],mint,{div:2})
  k.box(j,0,.52,3.55,W*2+.9,.55,.5,0x7f4338)
  k.box(j,0,.6,6.6,W*2+1.2,.66,.95,0xe3efec)
  roofRail(k,j,-W,W,H+.06)
 })
 for(const [a,b] of windowRow(-8.34,20.02,8,1.02,2.14,.74)){
  k.fins(1,a,b,10,1,2.17,.028,.034,.408,0x3f4346)
  for(const h of [1.04,2.01,3.16])k.box(1,(a+b)/2,.42,h,b-a,.04,.06,0x3f4346)
 }
 // 북서쪽 모서리 옥탑 두 칸. 서쪽 칸만 파란 금속 지붕이다.
 k.mass(k.rect(5,-6,2.8,-.3,-9),H,9.6,{all:'white/sparse/2.4'},{roof:0x5d8266,autoRoof:false})
 const blue=k.rect(5,2.8,9.4,-.3,-9)
 k.mass(blue,H,9.7,{all:'silver/sparse/2.4'},{autoRoof:false,cope:null,roof:0x6d93b4})
 k.gable(blue,0,9.7,.55,0x6d93b4,.3)
 k.porch(1,-12,0,{w:7,d:2.45,t:.58,text:'교육박물관',color:0xe3efec})
 k.door(1,-12,.07,{w:4,canopy:0,path:5,approach:11})
 for(const a of [-8.51,5.69,19.85])downpipe(k,1,a,7,.62,0x9fb5b1)
}
designs[10]=k=>{
 k.mass(k.p,0,11.7,{all:'cnSupport/slit/3.9',0:'cnSupport/grid/3.9',3:'stone/band',6:'cnSupport/grid/3.9'},{roof:0x798671,autoRoof:false})
 strip(k,6,-6.6,-3.25,0,13.2,'sky/cw',1.1)
 k.box(6,-5,1,13,4,.42,3,0xe4e6e4)
 k.porch(6,1,0,{w:7.6,d:4.5,h:3.7,t:.72,color:pale,posts:rail,text:'학생지원센터'})
 k.door(6,1,0,{w:4.4,h:3.1,path:6.6,canopy:0,approach:13})
 for(let a=-14;a<14;a+=4.3)k.box(0,a,.2,0,.24,11.7,.44,0x51413c)
 k.mass(k.rect(0,-9,3,-9,-16),11.7,14.1,'cnSupport/blank',{roof:0x9a9d93,autoRoof:false})
 land.extra.push(()=>{
  paving([[-43,120],[-35,110],[-31,114],[-37,125],[-44,127]],0xc4bfb5)
  bed([-42,109],[-38,104],1.65)
 })
 // 서쪽 세로 유리부의 청색 띠와 맨 위로 올라간 밝은 기둥
 glazing(k,6,-6.53,-3.36,[[0,3.24,2],[3.24,4.04,1],[4.04,7.4,2],[7.4,8.2,1],[8.2,11.54,2],[11.54,13.02,2]],{o:1.24,pitch:1.06,frame:0xb4c1c6})
 for(const u of [-6.74,-3.16])k.box(6,u,.76,0,.35,13.47,1.58,0xd7d7d3)
 for(const y of [4.4,8.16])k.box(6,1.32,.4,y,8.83,.21,.96,0x644f46)
 for(const face of [0,5]){
  const l=E(k,face)-.32
  bays(k,face,-l,l,.25,11.51,[1.13,4.98,8.87].flatMap(h=>windowRow(-l,l,8,h,1.74,.58)),cnueSkin(0x493b37))
 }
}
// 학생회관은 낮은 식당동 사이에 벽돌 아케이드가 들어선다.
designs[15]=k=>{
 const p=k.pick(2,3,4,9,10,11)
 k.mass(k.pick(0,1,2,3,11),0,4.35,{all:'cnUnion/blank',0:'smoke/cw',1:'smoke/cw'},{roof:0x78826c,autoRoof:false})
 k.mass(k.pick(4,5,6,7,8),0,5.55,'cnUnion/low/5.5',{roof:0x6e7e6a,autoRoof:false})
 k.mass(p,0,12.1,{all:'cnUnion/grid/4',1:'cnUnion/band/4'},{roof:0x788770,autoRoof:false})
 k.arcade(3,-14,14,7,12.24,1.1,.86,0x513738,{pier:.84,head:.99,flat:.48})
 k.arcade(0,-5.1,5.1,3,4.45,.43,.36,0x584041,{flat:.3,head:.55,pier:.52})
 k.arcade(1,-4.76,4.76,3,4.45,.4,.35,0x543939,{flat:.28,head:.52,pier:.46})
 k.mass(k.rect(3,-6,2,-9,-15),12.1,14.7,'gray/blank',{roof:0x7c896e,autoRoof:false})
 stairEntry(k,3,0,3,6.7,'학생회관',14,0xaaa496,1.9)
 land.extra.push(()=>{
  const g=gateFrame(-66,152,-.61)
  paving([g.at(-5,-3),g.at(5,-3),g.at(5,3),g.at(-5,3)],0xb89276)
  for(const a of [-2.8,2.8]){
   g.parasol(a,0,0xcaa284)
   for(const v of [-1.36,1.36])bench(...g.at(a,v),g.r+(v>0?Math.PI:0))
  }
  bed([-71,146],[-62,150],1.35)
 })
 // 학생회관은 일반 유리띠 대신 아치 뒤로 물러나는 창과 양쪽 식당동의 낮은 창을 구분한다.
 for(let i=-3;i<=3;i++){
  const x=i*4
  for(const y of [1.07,5.12,9.12]){
   if(!i&&y<4)continue
   glazing(k,3,x-1.51,x+1.51,[[y,y+1.22,0],[y+1.22,y+1.82,0]],{o:.19,pitch:.75,frame:0x66534c})
   k.box(3,x,.36,y-.09,3.16,.12,.61,0xb1a398)
  }
 }
 for(const j of [0,1]){
  const w=E(k,j)
  for(let i=-1;i<=1;i++){
   const s=i*2*w/3
   k.box(j,s,.48,.93,w*.54,.115,.47,0xd5ccbd)
   k.box(j,s,.39,2.01,w*.54,.079,.12,0x44342f)
   k.box(j,s,.36,1,.071,2.45,.14,0x453232)
  }
 }
 for(const a of [-12.07,12.08])downpipe(k,3,a,11.93,1.56,0x594339)
}
// 북동 언덕의 건물군. 단차를 따라 긴 진입 계단과 식재대를 둔다.
designs[11]=k=>{
 // 정보전산원. 남쪽으로 꺾인 연구실동과 서쪽 강의실동의 접점에 반투명 유리홀이 선다.
 const j=11,e=k.edge(j),q=e.at,H=16.55,brick=cnueSkin(0xae7660),cap=0xe1e2de
 const wing=k.p.slice()
 wing[0]=q(20.1,0);wing[1]=q(20.1,-3.3)
 wing[2]=q(20.1,-5.45);wing[3]=q(19.91,-6.27)
 const low=wing.slice()
 low[0]=q(13.5,-.05);low[1]=q(13.5,-4.9);low[2]=q(15.4,-6.1);low[3]=q(18.9,-6.45)
 k.mass(low,0,8.16,{all:'cnComputer/blank',4:'silver/blank',5:'cnComputer/bays/4.08',8:'cnComputer/grid/4.08'},{autoRoof:false,cope:null})
 k.mass(wing,8.16,H,{all:'cnComputer/blank',4:'wtile/blank',5:'cnComputer/bays/4.05',8:'cnComputer/grid/4.05'},{autoRoof:false,roof:0xd6d6d0,cope:0xc8c8c0})
 // 가는 두 줄씩 이어지는 흰 띠와 각 창 위의 어두운 금속 차양.
 const upper=[4.72,8.38,12.04]
 for(const [face,a,b,n] of [[11,-1.92,20.06,10],[10,-9.86,9.85,8],[9,-5.65,5.65,2]]){
  const holes=upper.flatMap(h=>windowRow(a,b,n,h,2.06,face===9?.208:.706))
  if(face===11)holes.push(...windowRow(-1.86,10,4,1.13,2.64,.88))
  bays(k,face,a,b,.05,H,holes,brick,{hood:true,div:face===9?1:2})
  for(const y of [1.1,3.77,4.62,6.84,8.28,10.5,11.94,14.16,H-.06]){
   k.box(face,(a+b)/2,.395,y,b-a+.21,.125,.155,cap)
  }
 }
 // 서단은 은색 원호 위로 두 층만 돌출된다.
 const end=k.edge(0,wing).L/2
 bays(k,0,-end,end,8.17,H,[8.38,12.04].flatMap(y=>windowRow(-end,end,2,y,2.06,.76)),brick,{poly:wing,hood:true})
 for(const f of [0,1,2]){
  const w=k.edge(f,wing).L
  for(const y of [8.28,10.5,11.94,14.16,H-.06])k.box(f,0,f?.055:.39,y,w+.18,.13,.16,cap,cube,wing)
 }
 for(const f of [4,5,7,8]){
  const w=E(k,f)
  for(const y of [4.62,6.84,8.28,10.5,11.94,14.16])k.box(f,0,.045,y,2*w,.136,.158,cap)
 }
 for(const s of [-6.05,-.95]){
  k.box(10,s,.42,-1.92,4.53,5.83,.13,0x444a48)
  k.louvers(10,s-2.23,s+2.23,-1.89,5.78,.168,.52,0x9eaaa7)
  k.frame(10,s-2.32,s+2.32,-1.94,5.91,.093,.18,.6,0x777d76)
 }
 for(const s of [-8.42,-3.55,2.06,7.63])downpipe(k,10,s,14.53,.59)
 for(const s of [2.5,9.17,15.74])downpipe(k,11,s,14.48,.61)
 k.box(9,-4.78,.64,0,1.58,17.45,1.12,0x9f6b58)
 k.box(9,-4.78,.64,17.44,1.78,.14,1.31,cap)
 for(const y of [4.62,6.84,8.28,10.5,11.94,14.16])k.box(9,-4.78,1.19,y,1.6,.126,.12,cap)
 // 서쪽 은색 곡면은 2층까지만 올라오고 상부 벽돌동이 뒤에서 걸친다.
 k.drum([157.45,-153.71],6.47,6.16,0,7.92,'metal/blank',{roof:0x899693,sides:42,autoRoof:false})
 for(let i=0;i<=59;i++){
  const a=.15+i*.063,x=157.45+6.51*Math.cos(a),z=-153.71+6.21*Math.sin(a)
  k.part(x,z,.1,.18,7.76,.101,0xc4cece,-a)
  for(const y of [1.1,6.89,7.92])k.part(x,z,y,.26,.12,.435,0x969e9f,-a)
 }
 // 서쪽 외부 계단. 층마다 반대 방향으로 올라가는 두 경간.
 for(let i=0;i<4;i++){
  const y=i*4.04
  k.box(4,4.1,1.1,y,6.84,.2,2.26,cap)
  for(const h of [.51,1.04])k.box(4,4.1,2.18,y+h,6.84,.055,.054,rail)
  k.fins(4,.74,7.46,9,y,.99,.05,.05,2.18,rail)
  if(i===3)break
  for(const leg of [0,1]){
   const dir=leg?-1:1,b=y+leg*2.02
   k.brace(4,4.1-dir*2.42,b,4.1+dir*2.42,b+2.02,.55+leg*1.04,.26,cap)
   k.brace(4,4.1-dir*2.42,b+.96,4.1+dir*2.42,b+2.98,1.05+leg*1.04,.06,rail)
   for(let q=0;q<13;q++)k.box(4,4.1+dir*(q-6)*.376,.57+leg*1.05,b+q*.155,.396,.17,1.02,0xb4ada4)
  }
  k.box(4,7.05,1.09,y+1.93,1.14,.23,2.15,cap)
 }
 glazing(k,6,-2.61,2.58,[[0,4],[4,8],[8,12],[12,16.54]].map(([a,b])=>[a,b,0]),{o:.22,pitch:1.27,floors:[0,4,8,12]})
 k.box(4,-4,.38,0,7.7,17.85,.62,0xe1e1d9)
 glazing(k,4,-7.25,-.62,[[3.8,6.9,0],[6.9,7.82,1],[7.82,11.15,0],[11.15,12,1],[12,14.88,0]],{pitch:1.1,o:.747})
 k.box(4,-4,1.24,11.87,7.4,.31,1.69,cap)
 // 입구 앞의 세로 콘크리트 날개와 일곱 칸 유리 스크린
 const x0=-9.86,x1=-2.02,s=-5.97
 k.box(j,-1.96,.91,0,.38,17.84,2.15,0xc2c3be)
 const rows=Array.from({length:18},(_,i)=>[4.03+i*.695,4.03+(i+1)*.695,1,.76+.12*Math.cos(i*.37)])
 glazing(k,j,x0,x1,rows,{o:.58,pitch:1.12,wide:.046,frame:0x92adad})
 k.door(j,s,.26,{w:6.66,h:2.74,y:.45,path:0,canopy:0,approach:24,trim:0x697676})
 k.box(j,s,1.92,3.32,10.12,.79,3.88,0xb8c2c2)
 k.box(j,s,2.02,3.27,10.04,.09,3.68,0x768382)
 for(let i=-3;i<=3;i++){
  k.box(j,s+i*1.36,3.87,3.35,.022,.73,.026,rail)
  if(i%2===0)k.box(j,s+i*1.36,2.95,3.235,.21,.036,.21,0xffefcb,pole)
 }
 for(const a of [s-3.58,s+3.58])k.box(j,a,2.7,0,.33,3.31,.33,0x9a9e99,pole)
 // 계단과 조경석 단은 정면 사진과 측면 거리뷰 기준. 좌우 비탈 높이에 따라 석축 하부를 묻는다.
 k.deck(k.rect(j,s-4.21,s+5.4,8.6,.02),.45,0xbcb6a9)
 slopeFlight(k,j,s,3.72,8.6,.45,.404,0xbeb7ad)
 const rock=new T.DodecahedronGeometry(.55)
 const vertex=rock.attributes.position
 for(let i=0;i<vertex.count;i++){
  const x=vertex.getX(i),y=vertex.getY(i),z=vertex.getZ(i)
  vertex.setXYZ(i,x+.08*y,.86*y+.04*Math.sin(x*8+z*7),z-.19*y)
 }
 rock.computeVertexNormals()
 for(let i=0;i<8;i++){
  const o=9.13+i*1.036,y=.45-i*.4
  for(const [a,b] of [[s-9.28,s-1.86],[s+1.86,s+13.3]]){
   k.box(j,(a+b)/2,o,y-1.65,b-a,1.47,1.12,0x685b48)
   const n=Math.ceil((b-a)/.72)
   for(let m=0;m<n;m++){
    const v=Math.sin(i*13.7+m*2.35),u=lerp(a,b,(m+.5+.136*v)/n)
    const [x,z]=q(u,o+.29+v*.09)
    const crown=Math.max(y,level(x,z)-k.y0+.47)
    if(crown>y+.12)k.box(j,u,o,y-.68,.73,crown-y+.49,1.03,0x6e644d)
    k.part(x,z,crown-.57,.86+v*.08,.63+v*.082,.76,[0x8a826e,0x847c69,0x726956,0x9b937f][(m+3*i)%4],e.r+v*.63,rock)
    if(m%3!==0)k.box(j,u,o-.023,crown-.215,.385,.18+.044*v,.285,i%3?0x627834:0x50662d,ball)
   }
  }
  const sill=Math.max(y,level(...q(s-9.57,o))-k.y0+.42)
  k.box(j,s-9.57,o,sill-1.76,.62,2.21,1.08,0x9e5744)
  k.box(j,s-9.57,o,sill+.45,.69,.065,1.08,0xab775b)
 }
 land.extra.push(()=>{
  const p=k.rect(j,-15.97,8.1,20.74,6.1)
  clearBeds((x,z)=>inside(p,x,z))
  // 24번 주차열의 북쪽 두 꼭짓점과 계단 아래 포장을 잇는다.
  const [left,right]=D.areas[24][1]
  const apron=[q(-15.08,15.6),q(7.32,15.6),q(7.32,20.9),q(4.66,23.5),left,right,q(-14.85,21.81)]
  const tile=surface(512,512)
  tile.fillStyle='#64594e';tile.fillRect(0,0,512,512)
  for(let j=0;j<32;j++)for(let i=-1;i<16;i++){
   tile.fillStyle=['#826857','#826551','#896957','#806453'][Math.floor(2+1.98*Math.cos(i*49.3+j*14.6+i*j*.73))]
   tile.fillRect(32*i+j%2*16,16*j,31,15)
  }
  paving(apron,0xffffff,.103,texture(tile))
  land.paved.push((x,z)=>inside(p,x,z))
  for(const [a,o,h] of [[1,7.1,5.84],[5.2,7,6.6],[8.45,8.1,5.2],[-15.8,13.4,4.8]])pine(...q(a,o),h,a)
  for(let i=0;i<11;i++){
   const [x,z]=q(1.1+i*.82,8.08+.29*Math.sin(i))
   part(x,level(x,z)+.43,z,.74,.6,.71,i%4?0x3c582f:0x964863,0,ball)
  }
  // 출입구가 열려 있는 낮은 벽돌 반원
  for(let i=0;i<25;i++){
   const a=-.23+i*.091,[x,z]=q(.1+6.1*Math.cos(a),17.6+4.7*Math.sin(a))
   if(onLane(x,z,-1,.6))continue
   const r=e.r+Math.atan2(4.7*Math.cos(a),-6.1*Math.sin(a))
   part(x,level(x,z)-.14,z,.61,.98,.37,0x944e3b,r)
   part(x,level(x,z)+.84,z,.61,.08,.4,0xb3765e,r)
  }
 })
 // 서쪽 지붕의 태양광과 동쪽 설비 열. 패널 장수·설비 세부는 추정.
 k.mass(k.rect(5,5.8,12.4,-1,-7.3),H,H+2.28,'cream/blank',{roof:0xc3c4bc,autoRoof:false})
 for(let i=0;i<6;i++)for(let l=0;l<12;l++){
  const u=-11.37+l*1.47,v=-8.09-i*1.56
  k.box(5,u,v,H+.29,1.43,.1,1.52,0x213952)
  k.box(5,u,v,H+.39,.020,.016,1.5,0x87979e)
 }
 for(const s of [-4.4,-2, .4,2.8,5.2]){
  k.box(8,s,-5.63,H+.1,2.15,.84,2.29,0xb3b8b5)
  for(const v of [-6.13,-5.13])k.box(8,s,v,H+.95,.83,.057,.83,0x5a6260,pole)
 }
}
designs[12]=k=>{
 k=painted(k)
 const H=12.4
 k.mass(k.p,0,H,{all:'cnMusic/band/4.2',0:'cnMusic/blank',7:'cnMusic/blank',8:'cnMusic/band/4.2'},{roof:0x80987d,autoRoof:false})
 for(const j of [1,5,8]){
  const W=E(k,j)
  if(j!==8)piers(k,j,6.3,.8,.85,H,0x765248)
  else for(const a of [-5.6,.7,7,13.3,19.4])k.box(8,a,.8,0,.8,H,.85,0x765248)
  bands(k,j,-W,W,4.2,12.6,4.2,.58,0xd9d7d1,.32)
  k.box(j,0,.43,H-.46,W*2+.7,.63,1.16,pale)
 }
 // 두 날개 사이의 유리 현관부와 북쪽 날개는 한 층 높고, 그 위에 옥탑이 있다.
 const core=k.rect(8,-20.4,-6,.5,-19),north=k.pick(2,3,4,5),crown=k.rect(8,-20,-7.6,-6.2,-17.6)
 k.mass(core,0,15.7,{all:'cnMusic/blank',0:'smoke/cw/4'},{roof:0x80987d,autoRoof:false})
 k.mass(north,H-.1,15.7,{all:'cnMusic/band/3.4'},{roof:0x80987d,autoRoof:false})
 k.mass(crown,15.7,19.2,{all:'cnMusic/sparse/3.5'},{roof:0x80987d,autoRoof:false})
 for(const y of [12.5,15.3])k.box(8,-13.2,.95,y,14.9,.5,1.35,pale)
 k.box(8,-13.2,.62,13,14.6,2.3,.8,0x7c5549)
 for(let f=0;f<4;f++){
  k.box(f,0,.2,18.9,E(k,f,crown)*2+.7,.42,.75,pale,cube,crown)
  k.box(f,0,.25,15.35,E(k,f,north)*2+.5,.45,.7,pale,cube,north)
 }
 for(const a of [-3,3])k.box(0,a,.1,16.9,1.5,1.1,.12,0x3a4448,glassBox,crown)
 // 서쪽 날개 모서리의 벽돌 아치와 흰 원기둥
 k.arcade(7,-4.3,4.3,2,11.9,.74,1.2,0x755043,{pier:.62,flat:.6})
 fireStair(k,0,3,4.17,7)
 stairEntry(k,8,-13.2,4,6.1,'음악관',13)
 land.extra.push(()=>{
  const q=k.edge(8).at
  bed(q(-.6,5),q(13.6,5),2.65)
  for(const a of [1,6,12])pine(...q(a,3.4),4.72,a)
 })
 // 음악관 유리 중앙홀의 수평 띠와 강의실 창, 옆 계단의 장방형 손스침
 const transoms=[]
 for(const h of [4.4,8.38])transoms.push([h,h+2.87,0],[h+2.87,h+3.74,1,.57])
 glazing(k,8,-19.6,-6.4,transoms,{pitch:1.25,o:.98,frame:0x887963})
 bays(k,8,-5.6,19.59,.15,11.9,[1.07,5.1,9.2].flatMap(h=>windowRow(-5.4,19.4,8,h,2.12,.75)),cnueSkin(0x845d50),{div:3,hood:true})
 for(const y of [0,4.17,8.34]){
  for(const h of [.66,1.11])k.box(0,0,2.11,y+h,7.03,.045,.059,rail)
  k.fins(0,-3.46,3.46,9,y+.12,1,.048,.05,2.11,rail)
 }
 for(const a of [-2.4,10.1,19.17])downpipe(k,8,a,11.9,.68)
}
// 바깥 처마에서 안쪽 평지붕으로 오르는 네 변의 경사 띠
function skirt(k,poly,lo,hi,over,inset,color){
 const cx=poly.reduce((a,q)=>a+q[0],0)/poly.length,cz=poly.reduce((a,q)=>a+q[1],0)/poly.length
 const u=[poly[1][0]-poly[0][0],poly[1][1]-poly[0][1]],l=Math.hypot(...u),a=[u[0]/l,u[1]/l],b=[-a[1],a[0]]
 const ring=d=>poly.map(([x,z])=>{const s=(x-cx)*a[0]+(z-cz)*a[1],t=(x-cx)*b[0]+(z-cz)*b[1],S=s+Math.sign(s)*d,T=t+Math.sign(t)*d;return [cx+S*a[0]+T*b[0],cz+S*a[1]+T*b[1]]})
 const out=ring(over),top=ring(-inset),pos=[]
 const quad=(p,q,r,w)=>pos.push(...p,...q,...r,...p,...r,...w)
 const P=([x,z],y)=>[x,k.y0+y,z]
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  quad(P(out[i],lo),P(out[j],lo),P(top[j],hi),P(top[i],hi))
  quad(P(top[i],hi),P(top[j],hi),P(top[j],hi-1.1),P(top[i],hi-1.1))
  quad(P(out[i],lo-.2),P(out[j],lo-.2),P(out[j],lo),P(out[i],lo))
  quad(P(poly[i],lo-.12),P(poly[j],lo-.12),P(out[j],lo-.12),P(out[i],lo-.12))
  const L=Math.hypot(out[j][0]-out[i][0],out[j][1]-out[i][1]),n=Math.round(L/1.1)
  for(let m=0;m<=n;m++){const f=m/n,mix=(p,q)=>[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f];beam(P(mix(out[i],out[j]),lo+.03),P(mix(top[i],top[j]),hi+.03),.05,0x33564a)}
  for(let m=1;m<5;m++){const f=m/5,mix=(p,q)=>[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f];beam(P(mix(out[i],top[i]),lo+(hi-lo)*f+.02),P(mix(out[j],top[j]),lo+(hi-lo)*f+.02),.045,0x33564a)}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.82}));m.castShadow=m.receiveShadow=true;model.add(m)
}
designs[13]=k=>{
 const W=E(k,3)
 k.mass(k.p,0,8.2,{all:'cnLab/band/4.1',0:'cnLab/blank',2:'cnLab/blank'},{roof:0xe9ece8,autoRoof:false,cope:null})
 for(const j of [1,3]){
  // 14개 창 사이의 흰 원기둥. 현관 안쪽 두 기둥은 포치와 겹치지 않게 뺀다.
  const posts=Array.from({length:15},(_,i)=>-W+.28+i*(2*W-.56)/14)
  k.columns(j,posts.filter(u=>j!==3||Math.abs(u)>3.9),.49,0,7.88,.68,0xf1eee5)
  k.box(j,0,.46,7.8,W*2+1.3,.39,1.14,0xe7e5d9)
  k.box(j,0,.47,3.93,W*2,.34,1,0xdad9cd)
 }
 // 네 변만 초록 기와 띠이고 가운데는 흰 평지붕이다. 띠의 폭과 경사는 추정.
 skirt(k,k.p,7.95,9.35,1.15,2.5,0x3f6a55)
 k.mass(k.rect(3,-W+2.2,W-2.2,-2.2,-18.3),8.1,8.8,'cream/blank',{roof:0xe9ece8,autoRoof:false,cope:null})
 // 북쪽 벽선에 붙은 옥탑도 같은 모양이다.
 const loft=k.rect(3,-3.3,8.1,-12.4,-20.3)
 k.mass(loft,8.2,11.5,'cnLab/slit',{roof:0xe9ece8,autoRoof:false,cope:null})
 skirt(k,loft,11.05,12.8,1.1,1.6,0x3f6a55)
 for(let i=0;i<3;i++)for(const v of [-13.6,-16.2])k.box(3,10+i*1.7,v,8.2,1.25,1.5,1.1,0xd3d5d1)
 k.box(1,-8.9,.55,0,1.7,11.9,1.1,0xe7e5dc)
 // 동서 끝벽의 흰 출입구와 북서쪽 컨테이너 두 동
 for(const f of [0,2]){
  for(const u of [-1.7,1.7])k.box(f,u,.2,0,.55,7.8,.45,0xf1eee5)
  k.box(f,0,.75,2.95,3.5,.3,1.5,0xe7e5d9)
  k.box(f,0,.1,.05,2.4,2.5,.14,0x4b5355)
 }
 k.mass(k.rect(1,-26.3,-14.2,3.1,.9),0,2.7,'metal/blank',{roof:0xb9a792,autoRoof:false,cope:null})
 // 은색 금속 띠를 두른 현관. 어두운 천장과 원기둥, 한 단 높은 바닥
 k.box(3,0,1.88,3.13,10.8,.14,3.5,0x4d4843)
 const steel=(u,o,w,d)=>{
  const [x,z]=k.edge(3).at(u,o),m=new T.Mesh(cube,new T.MeshStandardMaterial({color:0xd3d9dc,metalness:.45,roughness:.36}))
  m.position.set(x,k.y0+3.68,z);m.scale.set(w,1.12,d);m.rotation.y=k.edge(3).r;m.castShadow=m.receiveShadow=true;model.add(m)
 }
 steel(0,3.72,11.1,.16);for(const u of [-5.5,5.5])steel(u,1.95,.16,3.62)
 for(const u of [-3.7,0,3.7])k.box(3,u,3.815,3.12,.05,1.12,.03,0x8d9496)
 k.columns(3,[-4.6,4.6],3,.0,3.12,.62,0xf1eee5)
 k.deck(k.rect(3,-5.2,5.2,4.3,.1),.3,0xb9b5a9)
 k.stairs(3,-5.2,5.2,4.3,2,0xb9b5a9)
 k.box(3,-6.3,2.6,.35,1.5,1.05,.09,0x2c57a0)
 for(const u of [-6.9,-5.7])k.box(3,u,2.6,0,.08,1.4,.08,0x3d4346)
 k.door(3,0,.1,{w:3.28,y:.3,canopy:0,path:0,approach:13})
 land.extra.push(()=>{
  const q=k.edge(3).at
  // 온실 쪽 차도와 같은 높이의 보행 띠. 현관 앞은 선을 끊는다.
  paving(k.rect(3,-6,6,.12,3.8),0xbdbbb3)
  paving(k.rect(3,-27,27,3.8,7.43),0x646569,.097)
  // 돌 경계를 노면 쪽에 두고 관목은 건물 쪽으로 심는다.
  bed(q(24,3.58),q(7.6,3.58),1.65)
  bed(q(-8,3.58),q(-24,3.58),1.65)
  const mark=(p,w=.11)=>ribbon(p.map(([a,b])=>q(a,b)),w,.132,0xeeeede,model,false)
  for(const [a,b] of [[-26,-7],[7,26]]){
   mark([[a,4.1],[a,6.83],[b,6.83],[b,4.1]])
   mark([[a,4.1],[b,4.1]])
  }
  // 서쪽 노면 보행자 표시
  mark([[19.59,5.05],[19.88,5.38],[19.9,5.91],[20.22,6.31]],.17)
  mark([[19.9,5.86],[19.5,6.25]],.16)
  mark([[19.88,5.38],[20.14,5.41],[20.35,5.71]],.13)
  const [x,z]=q(19.91,4.96)
  part(x,level(x,z)+.128,z,.32,.012,.32,0xeeeede,0,pole)
 })
 for(const f of [1,3]){
  for(let i=0;i<14;i++){
   const u=((i+.5)/14-.5)*(2*W-.56)
   const heights=f===3&&Math.abs(u)<4?[4.45]:[.53,4.45]
   for(const y of heights){
    glazing(k,f,u-1.63,u+1.63,[[y,y+2.16,0],[y+2.16,y+2.94,0]],{o:.17,pitch:1.09,frame:0x645e57})
    k.box(f,u,.37,y-.11,3.41,.16,.76,0xaea799)
   }
  }
  k.box(f,0,.72,7.72,58.7,.12,1.5,0x8c5a3a)
 }
}
designs[16]=k=>{
 const W=E(k,0),p=k.pull(0,3.2)
 k.mass(p,0,4.1,{all:'cnArt/blank',0:'smoke/cw'},{autoRoof:false,cope:null})
 k.open(k.rect(0,-W,W,.1,-3.2))
 k.mass(k.p,4.1,12.4,{all:'cnArt/band/4.15',1:'silver/grid',3:'silver/blank'},{roof:0xc5cbc8,soffit:0xa7a39a,autoRoof:false})
 k.frame(0,-W,W,0,12.72,1.5,1.24,.3,0xbdc4c6)
 for(const y of [4.1,8.22,11.92])k.box(0,0,.33,y-.36,2*W,.61,1.01,0xbcc2c3)
 k.columns(0,[-27,-19,-11,-4,4,12,20,28],-.5,0,4.1,.48,0xb6b9b6,false)
 k.door(0,0,.04,{w:5.1,path:0,y:1.05,h:2.86,canopy:0,main:false},p)
 k.enter(0,0,0,{path:8,approach:17})
 k.deck(k.rect(0,-4,4,1.32,-3.24),1.05,0xac7765)
 slopeFlight(k,0,0,8,1.32,1.05,.34,0x9c533f)
 k.sign(0,0,.73,4.02,'미술관',.59,'#443d34')
 for(const depth of [3,6.1,9.2,12.3])solar(k,0,12.54,13,3.56,depth)
 k.mass(k.rect(0,-27,-19,-15,-19),12.4,14.8,'white/blank',{roof:0xb2aea5,autoRoof:false})
 land.extra.push(()=>{
  const q=k.edge(0).at
  for(const a of [-1,1]){
   const u=a<0?-24:5.8
   bed(q(u,7.2),q(u+18,7.2),3.4)
   for(let i=0;i<10;i++){
    const [x,z]=q(u+.8+i*1.72,8)
    part(x,level(x,z),z,.045,.66,.045,rail,0,pole)
    if(i===9)continue
    const [b,c]=q(u+.8+(i+1)*1.72,8)
    beam([x,level(x,z)+.61,z],[b,level(b,c)+.61,c],.045,rail)
   }
  }
  paving(k.rect(0,-5,5,14,.6),0xb9ac96)
 })
 // 필로티 안쪽 창과 깊게 후퇴한 상층 창
 for(const [a,b,n] of [[-29.78,-6,7],[-5.96,29.78,10]]){
  bays(k,0,a,b,4.38,11.66,[5.32,9.44].flatMap(y=>windowRow(a,b,n,y,1.74,.59)),cnueSkin(0xccb59b),{div:2})
 }
 for(const s of [-29.55,29.55])k.fins(0,s-.77,s+.77,8,4.14,8.01,.057,.24,.91,0x878f94)
 for(const s of [-8,8])glazing(k,0,s-4.81,s+4.81,[[.48,3.18,0],[3.18,3.93,0]],{o:.29,pitch:1.19,frame:0x566269},p)
}
// 골프연습장의 파란 지붕과 북쪽 그물망
designs[19]=k=>{
 k.mass(k.p,0,11.7,{all:'gray/blank'},{roof:0x566f91,autoRoof:false})
 strip(k,2,-4.1,4.1,0,12.2,'gray/blank',2.34)
 for(let i=-11;i<=11;i+=.65)k.box(2,i,-3.45,11.7,.065,.065,6.85,0x8094a3)
 k.box(2,0,2.39,0,6.8,2.86,.22,0x333b40)
 k.door(2,0,2.54,{w:3.48,canopy:.5,path:4,approach:9})
 for(const y of [4.9,8.6])for(const s of [-2,2])k.box(2,s,2.42,y,1.5,1.2,.12,0x3c4a52)
 // 북쪽 타석면 전체를 가리는 초록 그물과 뒤쪽보다 높은 난간벽, 동쪽 옥외 철계단
 k.box(0,0,.35,.1,22.7,11.9,.1,0x2f7d55)
 for(let a=-11;a<=11;a+=2.75)k.box(0,a,.45,.1,.12,12,.12,0x24583f)
 for(const y of [3.9,7.8,11.9])k.box(0,0,.45,y,22.8,.16,.16,0x24583f)
 k.box(0,0,-.2,11.7,22.8,1.3,.3,0xb4b8b8)
 fireStair(k,1,3,3.9,5)
 const q=k.edge(0).at
 land.extra.push(()=>{
  const p=[q(-10,1),q(10,1),q(10,13),q(10,25),q(-10,25),q(-10,13)]
  land.paved.push((x,z)=>edgeDistance(p,x,z)<3.6)
  paving(p,0x40775d,.12);golfNet(p,12)
  for(let a=-10;a<=10;a+=5)for(let b=1;b<25;b+=3){
   const [x,z]=q(a,b),[u,v]=q(a,b+3)
   beam([x,level(x,z)+12,z],[u,level(u,v)+12,v],.065,0x3a6658)
  }
 })
 // 연습장 동측 지붕 접합부와 타석 쪽 난간. 창 크기는 추정.
 for(const s of [-8,8]){
  glazing(k,2,s-2.6,s+2.6,[[4.9,6.1,0],[8.6,9.8,0]],{pitch:1.3,o:.16,frame:0x80919a})
 }
 for(const h of [3.9,11.55])k.box(2,0,.41,h,22.94,.19,.93,0x65798a)
 for(const s of [-11.23,11.23])downpipe(k,2,s,11.5,.51,0x718494)
}
// 목련관. 기숙실 두 날개의 맞배지붕과 중앙 로비를 나누고 뒤쪽 회랑 아래를 연다.
designs[14]=k=>{
 k=painted(k)
 const H=14.4,roof=0x4b4f55
 const west=[[-13.6,217.5],[8.6,177.7],[19,183.5],[-3.3,223.3]]
 const east=[[18,181.4],[23.9,169.4],[54.5,186.3],[48.2,197.9]]
 for(const p of [west,east]){
  const j=p===west?0:1,W=E(k,j,p)
  k.mass(p,0,H,{all:'cream/blank',[j]:'white/grid/2.86',[(j+2)%4]:'white/grid/2.86'},{roof,autoRoof:false,cope:null})
  k.gable(p,j,H,2.4,roof,.58,0xd9cdbf)
  for(const f of [j,(j+2)%4]){
   const l=E(k,f,p),openings=[]
   for(let i=0;i<5;i++){
    for(const hole of windowRow(-l+.78,l-.78,p===west?13:10,i*2.86+.8,1.5,.56)){
     if(!i&&p===west&&f===0&&Math.abs((hole[0]+hole[1])/2+2)<2.9)continue
     openings.push(hole)
    }
   }
   bays(k,f,-l+.3,l-.3,.13,H-.39,openings,cnueSkin(0xd8d7ce,false),{o:.23,depth:.19,poly:p})
   for(const a of [-l+.41,l-.41])k.box(f,a,.31,.16,.11,14.2,.13,0x776657,pole,p)

   for(let a=-W+3;a<W;a+=10){
    k.box(f,a,.21,0,1.63,H,.54,p===west?0xb9c3c9:0xc6ccd0,cube,p)
    for(let n=0;n<5;n++)k.box(f,a,.52,n*2.86+.95,.66,1.3,.106,0x4b5861,cube,p)
   }
   k.box(f,0,.47,H-.37,W*2+.9,.4,1,0x58514b,cube,p)
  }
 }
 const lobby=k.pick(4,5,6,7,8,9,10,11,12,13)
 k.mass(lobby,0,8.1,'teal/cw/4',{roof:0x3f86c4,autoRoof:false,round:true})
 k.mass(k.rect(2,6,10,-2,-9),H,H+2.6,'cream/slit',{roof:0x6a5b51,autoRoof:false})
 const yard=k.pick(0,27,26,25,24,23,22,21,20,19,18,17)
 k.open(yard)
 // 두 동 사이를 채우는 저층부. 초록 지붕, 주황색 원호 벽과 유리면. 안쪽 윤곽은 위성사진에서 잰 근사값.
 const arc=[18,19,20,21,22,23,24,25,26,27].map(i=>k.p[i]).map(([x,z])=>[25+(x-25)*.88,188+(z-188)*.88])
 const low=[...arc,[10.6,201.4],[16.4,190.6],[19.6,186],[20.6,181.5],[23.6,181.5],[27.6,187],[39.6,193]]
 k.mass(low,0,5.3,'teal/cw/3.6',{roof:0x74b893,autoRoof:false,round:true})
 solid.push(['목련관 저층부',0,low,[]])
 for(let i=0;i<low.length;i++){
  const w=k.edge(i,low).L
  k.box(i,0,.12,3.7,w+.2,1.65,.3,i<10?0xd98f63:0xe4d9cc,cube,low)
  roofRail({...k,box:(q,a,o,y,b,h,d,c,g=cube)=>k.box(q,a,o,y,b,h,d,c,g,low),fins:(q,a,b,n,y,h,t,d,o,c)=>k.fins(q,a,b,n,y,h,t,d,o,c,low)},i,-w/2,w/2,5.35)
 }
 land.extra.push(()=>{
  paving(yard,0x8c9c62,.13)
  paving([[24.8,207.6],[26.4,207.6],[27.6,213.4],[25.8,213.4]],0xb7a89c,.12)
  paving(Array.from({length:18},(_,i)=>[26.8+2.7*Math.cos(i*Math.PI/9),216+2.7*Math.sin(i*Math.PI/9)]),0xa9897b,.13)
  for(const [x,z] of [[12.4,207],[40.4,201.4],[25,221.4],[30.4,220.6]])for(let i=0;i<4;i++)shrub(x+Math.cos(i*1.7)*1,z+Math.sin(i*1.7)*1,.95,1.7)
 })
 for(let i=17;i<=27;i++){
  const e=k.edge(i),[x,z]=e.at(-e.L/2,-1.22)
  k.box(i,0,-1.15,3.48,e.L+.56,.36,2.68,0xb09682)
  k.box(i,0,-1.15,3.82,e.L+.53,.08,2.64,0x849079)
  k.part(x,z,0,.34,3.5,.34,pale,0,pole)
  ;(k.posts??=[]).push([x,z,.23])
 }
 k.porch(2,-2,0,{w:7.5,h:3.08,d:2.6,text:'목련관',color:0xdaaa83})
 k.door(2,-2,.14,{w:4,h:2.88,path:5,approach:13,canopy:0})
 land.extra.push(()=>{
  paving([[-15,159],[9,170],[13,180],[4,189],[-12,177],[-20,168]],0xbfb6a4)
  bed([-8,195],[-3,186],1.7)
 })
 // 반원형 저층 현관의 세로 창틀과 처마
 for(let j=0;j<lobby.length-1;j++){
  const w=k.edge(j,lobby).L
  k.box(j,0,.31,8,w+.29,.24,.6,0xe6e2dc,cube,lobby)
  k.box(j,0,.24,6.9,w+.2,1.1,.4,0xb0474e,cube,lobby)
  k.box(j,0,.24,3.5,w+.2,2,.4,0xb0474e,cube,lobby)
  k.fins(j,-w/2,0,2,.12,7.1,.088,.18,.13,0x807975,lobby)
 }
}
// 송백관은 서로 높이가 다른 대지에 서 있다. 공용부의 서남쪽을 도로와 나란히 둔다.
const dormCourt=()=>{
 const at=(s,o)=>[150+.61*s-.7924*o,90+.7924*s+.61*o]
 return [at(-34,5),at(35,5),at(35,-9),at(-34,-9)]
}
function tower(k,male){
 const j=male?7:3,side=male?6:2,H=male?38.3:46.8,W=E(k,j),L=E(k,side),n=male?11:15
 const foot=male?7.2:3.95,step=(H-foot)/(n-2),red=0x993747
 k.mass(k.p,0,H,{all:[[foot,'cnDorm/band/3.6'],[H,'cream/grid/3.3']],[side]:[[foot,'cnDorm/grid/3.6'],[H,'white/grid/3.3']],[j]:[[foot+step*2,'cnDorm/grid/3.5'],[H,'white/grid/3.3']]},{roof:0xc4beb5,cope:pale,autoRoof:false})
 for(const f of [j,side]){
  const B=E(k,f)
  k.fins(f,-B+.19,B-.19,1+Math.round(B*2/3.46),foot,H-foot,.23,.54,.29,0xeceaeb)
  bands(k,f,-B,B,foot,H,step,.66,0xe9e9e4,.21)
 }
 // 송백관의 앞쪽 돌출 창턱과 측벽 서비스 창. 층별 창 크기는 사진 비례에서 추정.
 const count=1+Math.round(W*2/3.46)
 const apertures=[]
 for(let i=0;i<n-2;i++){
  const h=foot+i*step
  for(let c=0;c<count-1;c++){
   const u=-W+.19+(c+.5)*(W*2-.38)/(count-1)
   if(u<-W+8.25&&i>=(male?6:9)&&i<(male?8:11))continue
   apertures.push([u-1.12,u+1.12,h+.75,h+step-.46,[h+step-1.03]])
   k.box(j,u,.59,h+.58,2.55,.16,.65,0xe4e1d6)
   k.box(j,u,.81,h+.53,2.57,.071,.13,0x999e99)
  }
 }
 bays(k,j,-W+.06,W-.06,foot+.035,H-.12,apertures,cnueSkin(0xe9e9e4,false),{o:.31,depth:.245})
 for(let i=0;i<n-2;i++){
  const h=foot+i*step
  k.box(side,L-2.37,.5,h+.72,1.23,step-1.23,.11,0x5c6c73,glassBox)
  k.box(side,L-2.37,.59,h+.62,1.41,.1,.29,pale)
 }
 // 남 9·10층, 여 12·13층 공용실 구간의 붉은 돌출창
 const y=foot+(male?6:9)*step
 strip(k,j,-W+.25,-W+7.75,y,y+2*step,'azure/cw/3.3',1.13)
 k.frame(j,-W-.06,-W+8.08,y-.29,step*2+.62,.48,1.72,.83,red)
 for(let a=-W+.6;a<-W+7.72;a+=1.47)k.box(j,a,1.24,y,.091,step*2,.16,0x53636a)
 // 공용실 창 옆 불투명 패널은 남학생동 청색, 여학생동 주황색이다.
 k.box(j,-W+1.38,1.35,y,1.92,step*2,.12,male?0x29739e:0xe28337)
 k.box(j,-W+4,1.42,y+step,7.5,.17,.18,pale)
 strip(k,side,L-4.4,L-.3,foot,H+.68,'cream/slit/3.3',.45)
 for(let i=0;i<n-2;i++){
  k.box(side,-L+1.42,.58,foot+i*step,2.95,.17,1.38,0xb4b7b3)
  for(const a of [0,1,2,2.78])k.box(side,-L+.08+a,1.24,foot+i*step,.045,.96,.045,rail)
  k.box(side,-L+1.42,1.24,foot+i*step+.95,2.88,.065,.065,rail)
 }
 // 옥탑 두 단. 높이는 3D 표면, 평면은 위성사진 비교 추정
 k.mass(k.rect(side,-4.6,4.6,-3.4,-11),H,H+(male?3.1:4.3),'cream/blank',{roof:0xb9b7ae,autoRoof:false})
 k.mass(k.rect(side,-3,3,-4.6,-9.6),H+(male?3.1:4.3),H+(male?4.7:5.5),'cream/blank',{roof:0xb9b7ae,autoRoof:false})
 for(let a=-L+2;a<L-2;a+=2.1){
  k.box(side,a,-2,H,.97,1.14,.94,0xc9c6bc)
  k.box(side,a,-2,H+1.14,.7,.07,.7,0x555756,pole)
 }
 const p=dormCourt(),s=male?27:-26
 // 생활관 공용동은 경사로 양단의 높이가 달라 각 문 기준으로 인방을 맞춘다.
 const floor=level(...k.edge(0,p).at(s,1.8))-k.y0
 for(let i=-3;i<=3;i++){
  k.box(0,s+i*1.94,1.02,floor+3.52,1.92,.78,.22,0xafb6b5,cube,p)
  k.box(0,s+i*1.94,1.15,floor+3.52,.054,.78,.09,0x838f8c,cube,p)
 }
 k.box(0,s,.97,floor+4.28,14.93,.17,.64,0xe0d9ce,cube,p)
 for(const a of [-4.92,4.92]){
  k.box(0,s+a,1.11,floor+1.42,3.02,.093,.12,pale,cube,p)
  k.box(0,s+a,1.11,floor+2.66,3.02,.07,.12,pale,cube,p)
 }
 if(male){
  const y=8.32
  k.mass(p,0,y,{all:'cnDorm/sparse/4.4',0:'cnDorm/band/4.4'},{autoRoof:false,roof:0xb78a73,cope:pale})
  solid.push(['송백관 저층부',0,p,[]])
  k.box(0,0,.28,y-1.6,69,1.75,.75,0xe6e5df,cube,p)
  // 두 기숙사 사이 테라스의 난간과 바닥 줄눈
  for(const b of [-8.7,4.7]){
   for(let a=-15;a<=21;a+=2)k.box(0,a,b-5,y,.052,1.07,.052,rail,pole,p)
   for(const h of [.32,.67,1.05])k.box(0,3,b-5,y+h,36,.05,.045,rail,cube,p)
  }
  for(let a=-15;a<22;a+=1.24)k.box(0,a,-7,y+.007,.03,.012,13.58,0xa06d54,cube,p)
  for(const a of [-26,27]){
   const low=level(...k.edge(0,p).at(a,0))-k.y0
   k.box(0,a,.48,low,13,y-low-1.54,.64,0xa3b5b6,glassBox,p)
   for(let i=-6;i<=6;i+=2)k.box(0,a+i,.82,low,.115,y-low-1.45,.17,pale,cube,p)
  }
  for(let i=-12;i<=12;i+=3)k.box(0,i,.87,0,.62,6.9,1.9,0xad644d,cube,p)
  land.extra.push(()=>{
   const q=k.edge(0,p).at
   // 앞마당 포장이 주차 블록을 덮지 않게 하고 두 현관의 진입 폭을 확보한다.
   paving([q(-34,.1),q(34,.1),q(34,6.3),q(8,6.3),q(7.6,4.86),q(-34,2.62)],0xc6b59c)
   paving(k.rect(0,-28.53,-23.94,8.03,2.6,p),0xc6b59c,.176)
   bed(q(-14,2.46),q(-3,2.8),1.14)
   for(const a of [-15,-9,-3,13,17])pine(...q(a,a<0?2.57:3.6),4.2,a)
   for(let i=1;i<=3;i++){
    const pts=Array.from({length:25},(_,n)=>q(5+Math.cos(n*Math.PI/24)*i*1.42,.16+Math.sin(n*Math.PI/24)*i*1.42))
    ribbon(pts,.65,.22,i===2?0xb7775d:0xe1c6a3,model,false)
   }
   clearBeds((x,z)=>inside(p,x,z))
   land.paved.push((x,z)=>inside(p,x,z))
  })
 }
 k.door(0,s,.82,{w:4.45,h:2.85,path:5.15,canopy:1.5,approach:10},p)
 k.sign(0,s,2.44,3.19+level(...k.edge(0,p).at(s,2))-k.y0,'송백관',.51,'#313c40',p,5)
}
designs[17]=k=>tower(k,true)
designs[18]=k=>{
 tower(k,false)
 const u=E(k,2)
 for(let i=0;i<13;i++){
  const y=3.95+3.504*i
  for(let n=0;n<5;n++)k.box(2,-u+.36+n*.52,1.27,y+.15,.036,.82,.033,rail)
 }
 for(const a of [-6.8,6.8])k.box(3,a,-.32,49.36,.37,.53,1.21,pale)
}

// 구본관 남쪽 순환 산책로. 공터 재개발 계획과 식별되지 않은 조각품은 넣지 않는다.
land.extra.push(()=>{
 const c=gateFrame(-22,33.5,0)
 const loop=(r,n=60)=>Array.from({length:n},(_,i)=>c.at(r*Math.cos(i*2*Math.PI/n),r*Math.sin(i*2*Math.PI/n)))
 clearBeds((x,z)=>Math.hypot(x+22,z-33.5)<13.25)
 land.paved.push((x,z)=>Math.hypot(x+22,z-33.5)<14.7)
 for(const r of [9.54,13.03])ribbon(loop(r),.26,.17,0xc7bfae,model)
 for(let i=0;i<52;i++){
  const t=i*Math.PI/26
  if(i%13<3)continue
  shrub(...c.at(8.26*Math.cos(t),8.26*Math.sin(t)),.56+.2*Math.sin(t*2)**2,1.5)
 }
 for(const [a,b] of [[0,2],[-4.6,-2.5],[4,-2]])pine(...c.at(a,b),a?4.5:6.2,b)
 for(const a of [.53,2.2,3.89,5.33])bench(...c.at(9.1*Math.cos(a),9.1*Math.sin(a)),Math.PI/2-a)
 // 강의동과 과학관의 입구를 기존 보행로와 잇는다.
 paving([[-46,-37],[-30,-42],[-23,-33],[-26,-23],[-36,-25],[-45,-28]],0xb7b3a7,.151)
 paving([[-9,-30],[32,-16],[31,-10],[-11,-24]],0xc5bba7,.142)
 paving([[7,-25],[13,-23],[6,-7],[1,-9]],0xc5bba7,.143)
 // 구본관 터와 청색 광장 사이에 남은 포장. 잔디가 공터를 덮지 않게 한다.
 paving(D.areas[2][1],0xc6b292,.086)
 // 주 진입로 서측 게시판
 const g=gateFrame(-87,151,-.814)
 for(const a of [-3.9,0,3.9])g.put(a,0,0,.14,2.38,.14,0x4f6558)
 g.put(0,0,.64,8,1.57,.15,0x42614f)
 g.put(0,0,2.23,8.38,.14,.64,0x637870)
 for(let i=0;i<7;i++)g.put(-3.33+i*1.11,.086,.78,1.02,1.18,.04,i%2?0xd8d4c8:0xd1d9d5)
 // 지붕 꼭대기는 건축물대장의 본부석 높이 6.9m에 맞춘다.
 // 운동장 동북쪽 관람대. 지붕 아래 하얀 경사 지지대와 양옆 노란 단
 const stands=gateFrame(-105,8,-.804)
 const p=[stands.at(-48,-3),stands.at(48,-3),stands.at(48,4),stands.at(-48,4)]
 paving(p,0xb67a64,.14)
 land.paved.push((x,z)=>edgeDistance(p,x,z)<6.4)
 clearBeds((x,z)=>edgeDistance(p,x,z)<1.55)
 for(const [a,b] of [[-47,-12],[12,47]]){
  for(let i=0;i<3;i++){
   const [x,z]=stands.at((a+b)/2,2.8-i*.88)
   part(x,level(x,z)-.28,z,b-a,.71+i*.25,.92,i===2?0xe7c56a:0xceb16b,stands.r)
  }
 }
 for(let i=0;i<5;i++)stands.put(0,2.1-i*.85,0,19,.46+i*.27,.9,0xb4a99b)
 for(const s of [-8.7,-3,3,8.7]){
  stands.bar([s,-2.8,.05],[s,-.9,6.27],.44,0xe7e2d7,.54)
  stands.bar([s,-1.56,4.3],[s,2.4,6.19],.26,0x929fa2,.26)
 }
 for(let i=0;i<15;i++){
  const [x,z]=stands.at(0,-3.8+.54*i)
  part(x,stands.y0+6.04+.58*Math.sin(i*Math.PI/14),z,20.5,.23,.59,0xe0e2de,stands.r)
 }
 for(let i=-4;i<=4;i++)for(let r=0;r<3;r++)stands.put(i*1.95,1-r*.84,.85+r*.27,1.63,.1,.5,0x6d9897)
 // 관람대 양쪽 가장자리의 낮은 녹색 좌석 열. 배치 간격은 추정.
 for(const sign of [-1,1])for(let i=0;i<10;i++){
  const [x,z]=stands.at(sign*(14+i*3.35),-1.45)
  part(x,level(x,z)+.14,z,2.48,.51,.72,0x62958a,stands.r)
 }
 // 송백관 양쪽의 붉은 포장과 원형 무늬
 for(const [x,z,r] of [[165,130,7.9],[135,44.7,6.2]]){
  const circle=a=>Array.from({length:42},(_,i)=>[x+Math.cos(i*Math.PI/21)*a,z+Math.sin(i*Math.PI/21)*a])
  paving(circle(r),0xb97d64,.173)
  for(const a of [.42,.76,.98])ribbon(circle(r*a),.37,.198,0xdec6a4,model)
 }
})
}
