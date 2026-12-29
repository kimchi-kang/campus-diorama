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
 6:[[-238.19,-50.59,-248.61,-39.8,6,-4.8],[-241.03,-23.79,-226.64,-9.89,8,-4.9],[-215.27,-18.72,-220.82,-12.96,3,4.7]],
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
    if(n===10)wheelchair(c,L-s/2,2.52,1.65)
    for(let j=0;j<=n;j++){
     c.fillStyle='#9f6a52';c.fillRect(j*s-.22,0,.44,d)
     for(let v=.17;v<d;v+=.24){c.fillStyle='#b68065';c.fillRect(j*s-.21,v,.42,.023)}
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
    if(inMouth(x,z)||atFork(x,z)||atUnion(x,z)||libraryDrive(x,z))a.setY(i,Math.min(y,level(x,z)+.065))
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
  for(let d=47;d<143;d+=side<0?8.12:9.35){
   if(Math.abs(d-80)<3.8||Math.abs(d-131)<4||side>0&&Math.abs(d-102)<6)continue
   const u=side*6.68,[x,z]=gate.at(u,-d)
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
 const canopy=gateFrame(-15.75,89.7,-2.058)
 const arch=(i,d)=>[3.56*Math.sin(i*.12)/Math.sin(.72),-d,3.58+3.6*(Math.cos(i*.12)-Math.cos(.72))]
 for(const d of [0,4.2,8.4,12.6,16.8]){
  for(const side of [-1,1]){
   canopy.put(side*3.56,-d,0,.13,3.61,.13,0x9ba3a7,pole)
   canopy.bar([side*3.56,-d,2.85],[side*2.88,-d,3.95],.065,0xbec5c7)
  }
  canopy.bar([-3.56,-d,3.49],[3.56,-d,3.49],.11,0xeae9e1)
  for(let k=-6;k<6;k++){
   canopy.bar(arch(k,d),arch(k+1,d),.108,0xe9e7de)
   const [u,v,h]=arch(k+(k%2===0?1:0),d),a=arch(k+(k%2===0?0:1),d)
   canopy.bar([u,v,h-.06],[a[0],v,3.49],.081,0xf0eee7)
  }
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
 const cover=new T.Mesh(panels,new T.MeshStandardMaterial({color:0x356798,side:T.DoubleSide,roughness:.59}))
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
 crossing(171.08,-74.75,-.45,6.46,'red')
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
  const floor=patch(p,pad,.106,(x,z)=>{const [u,v]=uv(x,z);return [(u+4.67)/2.8,1-v/22]},.42)
  const a=floor.geometry.attributes.position
  for(let i=0;i<a.count;i++)a.setY(i,top(uv(a.getX(i),a.getZ(i))[1]))
  floor.geometry.computeVertexNormals()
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
  manhole(-68.44,-128.4)
 }

 // 도서관 북쪽 평탄부. 차도에서 건물 쪽이 u+, 큰 계단 쪽이 v+다.
 const libraryLocal=local(157.58,-45.35,-.405)
 const libraryDrive=(x,z)=>{
  if(x<156||x>170||z< -54||z> -35)return false
  const [u,v]=libraryLocal(x,z)
  return u>3.14&&u<6.2&&Math.abs(v)<5.37
 }
 aprons.push(libraryDrive)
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
  const g=gateFrame(157.58,-45.35,-.405),q=g.at
  const court=[q(3.37,-11.5),[171.6,-58.2],[162.3,-14],[155.7,-18],q(3.37,15.9)]
  paving(court,0xd1c8b6,.222)
  // 2곳 모두 차량 앞쪽 끝에 멈춤턱 두 개와 식재 구멍을 둔다.
  const c=surface(900,520)
  c.scale(100,100);c.translate(4.5,0)
  c.fillStyle='#cfc6b4';c.fillRect(-4.5,0,9,5.2)
  for(const u of [-2.3,2.3]){
   c.fillStyle='#279dd2';c.fillRect(u-1.71,0,3.42,5.2)
   c.strokeStyle='white';c.lineWidth=.105;c.strokeRect(u-1.67,.05,3.34,5.1)
   wheelchair(c,u-Math.sign(u)*.49,3.27,1.58)
   const edge=u+Math.sign(u)*.61
   c.beginPath();c.moveTo(edge,0);c.lineTo(edge,5.2);c.stroke()
   for(let i=0;i<7;i++){
    c.beginPath();c.moveTo(edge,.65+i*.73);c.lineTo(edge+Math.sign(u)*1.04,.12+i*.73);c.stroke()
   }
   for(const dv of [-.7,.7]){
    const [x,z]=q(8.61,u+dv)
    part(x,level(x,z)+.239,z,.17,.126,.65,0x383939,g.r)
    part(x,level(x,z)+.366,z,.11,.012,.21,0xd7ad52,g.r)
   }
  }
  const slab=patch([q(4,-4.5),q(9.2,-4.5),q(9.2,4.5),q(4,4.5)],c,.242,(x,z)=>{
   const [u,v]=libraryLocal(x,z);return [.5+v/9,(u-4)/5.2]
  },.68)
  slab.receiveShadow=true
  for(const v of [-4.8,0]){
   const [x,z]=q(9.38,v)
   part(x,level(x,z)+.225,z,1.46,.047,1.16,0x847c58,g.r)
   bushes.push([x,z,1.25,1.47])
  }
  parkingSign(...q(6.5,0),g.r-Math.PI/2)
  const [x,z]=q(3.77,5.21),light=gateFrame(x,z,g.r+Math.PI/2)
  light.put(0,0,0,.125,5.91,.125,0x888f94,pole)
  for(const sign of [-1,1]){
   light.bar([0,0,5.53],[1.14*sign,0,5.78],.078,rail)
   light.put(1.14*sign,0,5.72,.62,.12,.39,rail)
   light.put(1.14*sign,0,5.7,.52,.02,.32,0xf3f3da)
  }
  for(let v=-7;v<=7;v++)for(let u=-2;u<=2;u++){
   const [x,z]=q(4.34+u*.082,7.37+v*.082)
   part(x,level(x,z)+.224,z,.081,.014,.081,0xc79c38,g.r)
   part(x,level(x,z)+.238,z,.034,.012,.034,0xf1c357,0,pole)
  }
  grate(...q(3.01,7.37),g.r)
  for(const v of [8.82,9.74]){
   const [x,z]=q(5.95,v)
   part(x,level(x,z)+.225,z,.62,.019,.62,0x775d46,g.r,v<9?pole:cube)
  }
 }

 // 체육관 후문. 네 봉 사이로 사람만 지나고 차도는 봉 앞에서 끝난다.
 {
  const g=gateFrame(-262.45,-10.95,-.752),q=g.at
  const pad=(a,b,c,d,color,y)=>verge([q(a,c),q(b,c),q(b,d),q(a,d)],color,y)
  pad(-2.86,2.86,-1.2,6.4,0x737373,.103)
  for(const s of [-1,1]){
   pad(s*2.86,s*7.04,-13.8,4.85,0xad7466,.181)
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
  verge(edge,0x8a8985,.114)
  const mouth=(x,z)=>x> -34&&x< -9&&z> -85&&z< -70&&(inside(edge,x,z)||edgeDistance(edge,x,z)<.8)
  aprons.push(mouth)
  verge([[-10,-82.9],[4,-83],[22,-78],[20,-75],[-6,-80]],0xbcb9b2,.162)
  const g=gateFrame(-7.3,-88,-.302)
  for(let j=0;j<16;j++){
   const [x,z]=g.at(j*1.2,0)
   if(onLane(x,z,-1,.22))continue
   part(x,level(x,z)-.09,z,1.2,.78,.4,0x964e38,g.r)
   part(x,level(x,z)+.69,z,1.24,.092,.49,0xbb8560,g.r)
   bushes.push([x,z-1,.94,1.58])
  }
  for(const [x,z] of [[-12,-72.3],[-16,-74.7],[-19.54,-67]])manhole(x,z)
  // 14번 연결로 입구의 낮은 경계와 안쪽 포장
  verge([[-94,-10],[-85,-15],[-82,-11],[-91,-7]],0x9a948a,.127)
  for(let i=0;i<9;i++)bushes.push([-72+i*1.35,-16-i*.55,.62,1.34])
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
 const extraTrees=[]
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
 // 홍익관 북쪽 굽이, 내리막 접속부와 실과관 낮은 차로
 {
  const bend=[[26.7,-152.42],[19,-150.96],[13,-147.89],[6.19,-143.14],[2.44,-139.8]]
  retainingEdge(bend,1.47,false,true)
  railRun(bend,1.05,1.49,0x838b89,true)
  along([[27,-152.84],[81,-146.2]],.95,(pt,r,len,i)=>{
   const [x,y,z]=pt(.5)
   ivy.push([x,z,.87,1.53,0x8ba362,1.23+.17*Math.cos(i*.4)])
   ivy.push([x,z+.28,.7+.35*Math.sin(i),.78,0x9eb672,.69+.29*Math.cos(i)])
  })
  greenEdge([[6,-132.9],[14,-132.4],[20,-130.03],[23,-128.5]],1.14)
  treesAt([[6,-133],[15,-132],[22.1,-129.52]])
  const lip=[[98,-122.9],[103,-127.8],[110,-128.1],[120,-125.25],[137,-118.81],[148,-114.4]]
  retainingEdge(lip,1.26,false,true)
  for(const [x,z]of [[111,-126.77],[126,-121.7],[141,-115.88]])grate(x,z,1.2)
  // 12번은 두 차로가 만나는 위쪽을 부채꼴로 넓힌다.
  const apron=[[76.2,-139.84],[96.9,-137.66],[90,-134],[87.22,-125.64],[80.76,-127.92],[81.68,-134.66]]
  clearBeds((x,z)=>inside(apron,x,z))
  land.paved.push((x,z)=>x>74&&x<98&&z< -124&&z> -143&&inside(apron,x,z))
  model.add(drape(apron,.107,.69,asphaltMat))
  aprons.push((x,z)=>x>74&&x<98&&z< -124&&z> -143&&inside(apron,x,z))
  const g=gateFrame(84,-127,-.39)
  for(let j=0;j<10;j++){
   const d=j*2.22
   paint([g.at(-3.25,d),g.at(3.2,d)],.39,0xa8a79f)
   paint([g.at(-3.25,d+.33),g.at(3.2,d+.33)],.093,white)
  }
  paint([g.at(-3.09,-3.4),g.at(-3.09,19.96)],.125)
  paint([g.at(3.09,-3.1),g.at(3.09,20.6)],.125)
  greenEdge([[89.9,-122],[92,-117],[98,-114]],1.08)
  greenEdge([[86,-90],[81,-74],[74,-54]],1.24)
  treesAt([[85,-87],[82,-79],[78,-66],[75,-57],[93,-119],[99,-112]])
  // 테니스장 남쪽 긴 지붕. 실별 용도와 문 위치는 미확인
  const roof=gateFrame(10.7,-175.65,-.324)
  const shedBase=[roof.at(-14.85,-3.56),roof.at(14.85,-3.56),roof.at(14.85,3.56),roof.at(-14.85,3.56)]
  solid.push(['테니스장 남쪽 부속동',0,shedBase,[]])
  land.paved.push((x,z)=>x> -7&&x<28&&z< -164&&z> -188&&inside(shedBase,x,z))
  for(const side of [-1,1]){
   const m=side*7.42
   roof.put(m,0,-3.9,14.84,7.76,7.12,side<0?0xc3b9a5:0xe3e0d4)
   roof.put(m,0,3.86,14.95,.31,7.54,side<0?0x839489:0xe6e7e2)
   for(let j=-7;j<=7;j++)roof.put(m+j,0,4.17,.027,.053,7.5,0xa8b1af)
  }
  // 전산교육관 동쪽 사면의 철망과 낮은 돌벽
  const upper=[[238.19,-143],[225,-117],[218,-110],[209,-105],[192,-102.21]]
  railRun(upper.slice(0,3),1.82,0,0x376d53,true)
  retainingEdge(upper.slice(2),.86,true)
  paint([[235.65,-143.1],[222,-117.61],[216.4,-112],[207.79,-107.46],[187,-103.26]])
  streetLight(230.6,-127.78,2.73)
  retainingEdge([[166.2,-119.16],[179.52,-116.15],[185.86,-114.9]],.56,true)
  greenEdge([[168.5,-122.01],[178,-120.1],[184,-117.2]],.69)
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
  for(const [x,z,r,d,len] of [[-98,-4,-.786,3.97,101],[-169,-67.85,-.723,3.34,85]]){
   const g=gateFrame(x,z,r)
   if(x===-98)guide([g.at(3,4.81),g.at(103,4.81)])
   for(let u=7;u<len;u+=8){
    const [a,b]=g.at(u,d)
    part(a,level(a,b)+.204,b,1.16,.017,.91,0x665846,r)
    treesAt([[a,b]])
    if(u%16===7)seat(...g.at(u+3.66,d),r)
   }
   if(x===-169)for(const u of [18,38,61])seat(...g.at(u,-4.29),r,4.25)
  }
  const gym=gateFrame(-173,-64,-2.356)
  for(const u of [6,9,12,23,26,29,32]){
   const [x,z]=gym.at(u,4.36)
   bushes.push([x,z,1.41,1.95])
  }
  for(let i=3;i<41;i+=1.2)ribbon([gym.at(i,-3.98),gym.at(i+.43,-3.98)],1.25,.232,0xbc7751,model,false)
  streetLight(...gym.at(13,-3.7),2.36)
  rack(...gym.at(36,4.51),gym.r,8)
  greenEdge([[-49,25],[-46,24],[-38,27]],1.24)
  greenEdge([[-42,29],[-38,31]],1.08)
  ribbon([[-27,53],[-24.2,44.5]],2.61,.211,0x716e63,model,false)
  for(const x of [-27.8,-26.2,-24.6])part(x,level(x,50.8),50.8,.32,.81,.32,0xb8b5aa,0,pole)
  // 사각 시계, 경사진 파란 받침과 금속 구. 바늘은 고정
  const g=gateFrame(-34.3,43.4,-.24)
  g.put(0,0,0,2.93,.25,2.94,0xc6c3b9)
  g.put(0,0,.25,1.15,5.59,1.15,0x9fa7ab,plain)
  g.put(0,0,4.7,1.29,1.29,1.29,0x858e92,plain)
  g.bar([.58,0,4.76],[2.82,0,2.34],.55,0x618bb9,.71)
  g.put(2.87,0,2.96,.54,.54,.54,0xbcc1c1,ball)
  const c=surface(256,256)
  c.fillStyle='#f4f2e8';c.fillRect(0,0,256,256);c.translate(128,128)
  c.fillStyle='#252e36'
  for(let i=0;i<60;i++){
   c.fillRect(i%5?-1:-3,-118,i%5?2:6,i%5?6:19);c.rotate(Math.PI/30)
  }
  c.rotate(-.94);c.fillRect(-5,-66,10,73);c.rotate(1.98);c.fillRect(-3,-96,6,101)
  const dial=new T.MeshStandardMaterial({map:texture(c)})
  for(let i=0;i<4;i++){
   const t=i*Math.PI/2,[x,z]=g.at(.65*Math.sin(t),.65*Math.cos(t))
   const face=new T.Mesh(new T.PlaneGeometry(1.13,1.13),dial)
   face.position.set(x,g.y0+5.35,z);face.rotation.y=t+g.r;model.add(face)
  }
  const b=gateFrame(-31.12,50.15,-.64)
  for(const u of [-.56,.56])b.put(u,0,0,.054,1.46,.054,0x405e52)
  b.put(0,0,.77,1.33,.66,.07,0xe8e5d7)
  part(-36.7,level(-36.7,48),48,.88,.56,.54,0x989180,.31,ball)
  for(const p of [[-39,43],[-41,41],[-43,39],[-33,51],[-35,49],[-30,41]])bushes.push([...p,1.24,1.92])
 }


 // 조각공원. 나무 사이로 보이는 투각 금속 프레임과 돌 받침, 작품의 뒷면은 추정
 {
  const edge=[[-144.4,-86.4],[-169,-62.1]]
  ribbon(edge,1.77,.175,0x967e5c,model,false)
  greenEdge([[-145,-84],[-162,-67]],.51)
  for(const [x,z,h]of [[-150,-77,7.1],[-157,-70.5,8.8],[-141,-84,5.5],[-109,-91,7.3]])pine(x,z,h,x)
  for(const p of [[[-137,-93],[-124,-100],[-117,-100]],[[-111,-98],[-91,-92],[-86,-89]],[[-132,-87],[-117,-82]],[[-108,-79],[-91,-74]],[[-129,-91],[-116,-87]]])greenEdge(p,.73,.71)
  for(const [x,z,r]of [[-131,-93,.46],[-114,-96,-.32],[-122,-78,.75],[-145,-72,-.9]]){
   const g=gateFrame(x,z,r)
   g.put(0,0,0,1.24,.23,1.12,0x9b9892)
   g.put(0,0,.23,.87,.68,.84,0xc1bdb1)
   if(x===-131||x===-122){
    g.bar([-.27,0,.86],[.16,0,1.94],.31,0x42473e,.38)
    g.put(.14,0,2.16,.31,.5,.23,0x36433e,ball)
    g.bar([-.4,0,1.76],[.49,0,1.53],.17,0x56584b)
   }else g.put(0,0,1.54,.53,.74,.41,0x9a9785,ball)
  }
  const g=gateFrame(-101,-88,-.29)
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
  land.paved.push((x,z)=>x> -144&&x< -85&&z< -68&&z> -106&&Math.abs(z+84-(x+114)*.28)<2.22)
  paving([[-154,-91],[-152,-87],[-159,-81],[-162,-85]],0xa7a396)
  clearBeds((x,z)=>x< -105&&x> -163&&z< -40&&z> -88&&Math.abs(z+67.85-(x+169)*.88)<7.6)
 }


 // 정문에서 학생지원센터 사이의 노면 문자, 게시대와 나무 둘레 의자
 stencil(...gate.at(1.52,-54),-.8134,2.65,3.7,c=>{
  c.scale(.0062,.032);c.font='bold 100px Arial';c.textAlign='center';c.textBaseline='middle'
  c.fillText('20KM',0,0,402)
 })
 function bulletin(x,z,r){
  const g=gateFrame(x,z,r)
  for(const u of [-3.6,0,3.6])g.put(u,0,0,.11,2.1,.14,0x818481)
  g.put(0,0,.58,7.29,1.36,.13,0x31624b,plain)
  g.put(0,0,1.94,7.61,.14,.57,0x717675)
  for(const u of [-3.2,-2.68,-2.16,-1.55,.61,1.17,2.6]){
   for(const v of [-.074,.074])g.put(u,v,1.08,.43,.62,.013,u<0?0xe7dfd2:0xcaded6)
  }
 }
 bulletin(-36.2,105.2,-.814)
 bulletin(-65,133.9,-.48)
 greenEdge([[-62,134],[-56,131],[-53,125],[-56,121]],.9)
 greenEdge([[-76,136],[-70,137],[-64,139]],.76)
 rack(-42,125,-.57,8)
 for(const v of [12.46,14.7,16.8])union.put(3.54,v,.11,.4,.54,.36,0xb2b2ab)
 for(const [x,z] of [[-43.3,114.1],[-42.8,121.6]]){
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
  for(const v of [-3.21,3.21])for(let u=-10;u<284;u+=7.4){
   if(Math.abs(u-229)<15||Math.abs(u)<9)continue
   paint([g.at(u,v),g.at(u+3.68,v)],.132)
  }
  for(const u of [11,212,245])crossing(...g.at(u,0),.644,12.83,'side')
  railRun([g.at(24,-10),g.at(117,-10),g.at(197,-10.42)],1.23,.02,0x4b5c52,true)
  for(const [u,v] of [[131,-7.92],[151,7.95]]){
   const b=gateFrame(...g.at(u,v),g.r+(v>0?Math.PI:0))
   for(const a of [-3,-1.5,0,1.5,3])b.put(a,-.76,.02,.092,2.72,.1,0x353a3d)
   b.put(0,-.76,.41,6,2.13,.05,0x647982,plain)
   b.put(0,0,2.68,6.54,.21,2.17,0x333e44)
   b.put(0,.98,2.52,6.47,.21,.13,0x2f4955)
   b.put(2.16,-.695,.71,.96,1.61,.1,0xdddcd7)
   seat(...b.at(-.79,-.25),b.r,3.68)
  }
  for(const [u,v] of [[209,-6.95],[246,7.13],[8,-7.1]]){
   const b=gateFrame(...g.at(u,v),g.r+(v>0?Math.PI:0))
   b.put(0,0,0,.22,6.95,.22,0x858a8e,pole)
   b.put(0,3.18,6.14,.145,.16,6.5,0x767e82)
   b.bar([0,0,6.9],[0,4.9,6.23],.046,0x7b8081)
   b.put(0,4.1,5.42,.32,.65,1.78,0x272c2e)
   for(let i=0;i<3;i++)b.put(.17,3.54+.56*i,5.75,.064,.206,.206,i===0?0xc33c32:0x434945,ball)
  }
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
  retainingEdge([[144.73,-170.52],[138.2,-157.3]],1.13,true)
  retainingEdge([[149.13,-179.35],[165.42,-213.92],[171.45,-220.73],[178,-222.92],[187,-221.18],[210.4,-209.94],[227.2,-201.18],[235.2,-195.19]],1.59,true)
  retainingEdge([[235.9,-199.36],[254.46,-189.69],[251,-182.6]],1.42,true)
  greenEdge([[248.55,-181.8],[237,-144.2]],1.23)
  const dashed=[[225.15,-200.02],[234.3,-193.46],[242.68,-187.22],[245.99,-183.99],[246.57,-181.83],[242.22,-168.52]]
  along(dashed,2.41,pt=>{
   const [x,,z]=pt(0),[a,,b]=pt(.51)
   paint([[x,z],[a,b]],.15)
  })
  const curb=[[143.12,-151.08],[154.92,-174.56],[169.78,-206.9]]
  railRun(curb.slice(0,2),1.07,.2,0x777c7c)
  railRun([[156.88,-178.83],[167.23,-201.12]],1.05,.21)
  guide([[142.12,-151.43],[153.8,-175.41],[169.42,-208.24]])
  // 39번을 가로지르는 포장 광장. 중앙부는 표고 자료의 경사를 따른다.
  const terrace=[[155,-172],[166,-194],[224,-166],[229,-149],[218,-143],[186,-160.8],[162,-173]]
  // 난간 바깥과 후면의 주차 공간까지 포장이 끊기지 않도록 한다.
  verge([[171,-214],[179,-219],[208,-205],[226,-196],[232,-184],[215,-188]],0x77797a,.104)
  land.paved.push((x,z)=>x>166&&x<237&&z< -181&&z> -221&&z-.46*x< -285)

  verge(terrace,0xbdbbb0,.203)
  for(let i=0;i<15;i++){
   const x=164+3.66*i,z=-177.38+1.71*i
   ribbon([[x,z],[x+4.84,z-10.39]],.087,.22,0x9d9586,model,false)
  }
  // 음악관 뒤 사면 쪽 주차, 숲으로 난 계단과 서쪽 포장 마당
  const rear=gateFrame(139,-181,-.585),q=rear.at
  verge([q(-15.1,-2),q(.14,-2),q(.14,-7.32),q(-15.1,-7.32)],0x747576,.109)
  for(let i=0;i<7;i++)paint([q(-2.5*i,-2.16),q(-2.5*i,-7.05)],.11)
  paint([q(-15,-7.05),q(0,-7.05)],.11)
  retainingEdge([q(0,-7.58),q(-15.3,-7.58),[118,-201.6]],.71)
  const forest=gateFrame(99,-211,-.07),p=forest.at
  verge([p(-6,-2),p(7,-2),p(7,-7.33),p(-6,-7.33)],0x777573,.112)
  for(const u of [-5.9,-2.61,.51,3.71,6.9])paint([p(u,-2.13),p(u,-7.16)])
  paint([p(-5.9,-7.16),p(6.9,-7.16)])
  parkingSign(...p(-4.25,-7.26),forest.r)
  stencil(...p(-4.25,-4.53),forest.r,2.44,2.46,c=>wheelchair(c,0,0,1.68))
  retainingEdge([p(-6,-7.68),p(7.24,-7.68)],.69)
  const stair=gateFrame(114.4,-204.6,-1.14)
  treesAt([[90,-215],[94,-221],[98,-221],[104,-222],[108,-219],[112,-218],[119,-211],[126,-207],[131,-201],[138,-197],[148,-187],[153,-202],[170,-224],[195,-222],[216,-218],[232,-205],[243,-197],[253,-182],[246,-161]])
  const approach=[stair.at(-1.32,2.84),stair.at(1.32,2.84),stair.at(1.32,-5.21),stair.at(-1.32,-5.21)]
  paving(approach,0x938c78,.152)
  aprons.push((x,z)=>x>109&&x<120&&z< -198&&z> -210&&inside(approach,x,z))
  land.paved.push((x,z)=>Math.hypot(x-114,z+204)<2.22)
  const uv=local(114.4,-204.6,stair.r)
  platforms.push((x,z)=>{
   if(x<113||x>120||z> -202||z< -210)return
   const [u,v]=uv(x,z)
   if(Math.abs(u)<.93&&v<=.17&&v>=-4.59)return stair.y0+.23+Math.round(-v/.34)*.159
  })
  for(let i=0;i<14;i++)stair.put(0,-i*.34,0,1.86,.23+i*.159,.36,0x9c9890)
  for(const u of [-.89,.89]){
   stair.bar([u,0,1.13],[u,-4.42,3.2],.064,0xc3c4bd)
   for(const i of [0,4,9,13])stair.put(u,-i*.34,i*.159,.052,1.14,.052,rail,pole)
  }
  verge([[69,-186],[84,-197],[92,-201],[89,-187],[85,-184],[89,-172],[83,-167],[67,-176]],0xc1b4a2,.074)
  verge([[74,-179],[84,-187],[89,-173],[85,-170.6],[74,-175.79]],0xc9baaa,.209)
  for(const u of [78,82])seat(u,-176+(u-78)*.46,-.43,2.78)
  paint([[69,-185],[74,-189]],.13)
  stencil(76,-190.5,-2.31,1.32,3.36,c=>{
   c.beginPath();c.moveTo(0,-1.51);c.lineTo(.56,-.19);c.lineTo(.14,-.45);c.lineTo(.14,1.53);c.lineTo(-.14,1.53);c.lineTo(-.14,-.45);c.lineTo(-.56,-.19);c.fill()
  })
 }


 // 집현관 저층동 북서쪽에서 주차 통로로 꺾이는 곳
 {
  crossing(83.2,-51,1.83,5.16,'hump')
  paint([[85.2,-53.1],[100,-47.86],[103.01,-46.83],[136.45,-35.12]],.113)
  paint([[78,-52.9],[81.8,-53.91],[85.2,-53.1]],.12)
  for(const [x,z,r] of [[76.5,-49.88,.63],[105,-30,.34],[116,-33.44,1.91]]){
   stencil(x,z,r,1.36,3.7,c=>{
    c.beginPath()
    for(const [a,b]of [[0,-1.73],[.6,-.31],[.16,-.6],[.16,1.6],[-.16,1.6],[-.16,-.6],[-.6,-.31]])c.lineTo(a,b)
    c.fill()
   })
  }
  treesAt([[71,17],[77,15],[85,16.6],[94,20.1],[102,23.7],[110,26.1],[121,31],[130,30],[64,-36],[67,-42]])
  greenEdge([[74,12.99],[90,17.99],[110,24.87]],.96)
  greenEdge([[71.64,-19],[77,-35]],.83)
  railRun([[21,76],[44,89.8],[49,83.4]],2.48,0,0x28765a,true)
  treesAt([[23,82],[29,85],[37,89],[43,92],[48,89]])
  greenEdge([[23,79],[44,90.67]],1.33)
 }
 // 박물관 뒤편 거리뷰에서 확인되는 철판 가림막과 낮은 박공지붕. 설치 기간은 미확인
 {
  const screen=[[-148.8,-109],[-144.5,-129],[-142.12,-140.52],[-135,-147.4],[-125,-143.16]]
  along(screen,1.45,(pt,r,len,i)=>{
   const [x,y,z]=pt(.5)
   part(x,y-.21,z,len+.03,2.69,.084,0xc0c5c8,r,plain)
   for(let j=0;j<5;j++){
    const [u,v,k]=pt(j/5)
    part(u,v-.12,k,.048,2.6,.116,0xa1a9ad,r,plain)
   }
   if(i%4===1)part(x,y-.05,z,.092,2.62,.188,rail,r)
  })
  const shed=gateFrame(-141.8,-149,-.34)
  shed.put(0,0,0,8.8,3.1,5.58,0xb4b5ad)
  solid.push(['박물관 뒤 창고',0,[shed.at(-4.4,-2.79),shed.at(4.4,-2.79),shed.at(4.4,2.79),shed.at(-4.4,2.79)],[]])
  for(const side of [-1,1])shed.bar([side*4.7,0,3.1],[0,0,3.91],.16,0x6b7679,6)
  ribbon([[-113.8,-127.1],[-104.3,-124],[-94.1,-120.4],[-87,-118.13]],.17,.16,yellow,model,false)
  ribbon([[-85.38,-121.9],[-83.97,-125.42],[-78.79,-123.7]],.14,.16,yellow,model,false)
  const g=gateFrame(-117,-110.49,-.243)
  const parallel=[g.at(-1,-2),g.at(18,-2),g.at(18,2.16),g.at(-1,2.36)]
  verge(parallel,0x737679,.226)
  aprons.push((x,z)=>x< -90&&x> -120&&z< -99&&z> -115&&inside(parallel,x,z))
  for(let i=0;i<4;i++)ribbon([g.at(5.85*i,-1.92),g.at(5.85*i,.81)],.113,.247,white,model,false)
  ribbon([g.at(0,-1.92),g.at(17.55,-1.92)],.113,.247,white,model,false)
 }


 // 학생회관과 목련관 사이의 짙은 포장로. 양옆은 화단과 수목이 덮는 쉼터로 남긴다.
 {
  ribbon(D.roads[22][1],3.85,.223,0x726e67,model,false)
  ribbon(D.roads[41][1],3.82,.215,0x716b64,model,false)
  land.paved.push((x,z)=>x> -17&&x< -4&&z>157&&z<191&&Math.abs(x+7.45+.016*(z-175)**2)<2.4)
  for(const side of [-1,1])ribbon([[-12.3+side*2.12,159],[-9+side*2.12,166],[-7+side*2.12,174],[-9+side*2.12,184]],.27,.23,0xa7a197,model,false)
  for(const [x,z]of [[3.55,168.4],[.14,175],[-4,182]]){
   const g=gateFrame(x,z,-.52)
   paving([g.at(-2.42,-2.52),g.at(2.42,-2.52),g.at(2.42,2.52),g.at(-2.42,2.52)],0x984e43,.238)
   seams(Array.from({length:15},(_,i)=>[g.at(-2.42,(i-7)*.33),g.at(2.42,(i-7)*.33)]),.019,.253,0xb9896e)
   // 쉼터 모서리에서 뻗은 지지팔에 매달린 살구색 그늘막
   g.put(1.89,.04,.01,.095,3.26,.095,0x78523d,pole)
   g.bar([1.89,.04,3.2],[0,0,2.87],.092,0x765441)
   const shade=new T.Mesh(new T.ConeGeometry(2.22,.71,4),new T.MeshStandardMaterial({color:0xd08f78,side:T.DoubleSide}))
   shade.position.set(x,g.y0+2.54,z);shade.rotation.y=g.r+Math.PI/4;shade.castShadow=true;model.add(shade)
   for(let i=-2;i<=2;i++)g.put(i*.76,2.18,.18,.88,.58,.79,i%2?0x58733e:0x6b863c,ball)
   for(const u of [-1.34,1.34])g.put(u,.21,.21,.38,.43,1.65,0xcac0ae)
   for(const side of [-1,1])seat(...g.at(0,side*1.36),g.r,1.81)
  }
  treesAt([[-5,162],[-1,165],[-4,173],[-3,178],[-4,187],[-14,164],[-10.21,172.55],[-18,159]])
  greenEdge([[-7,160],[-1.3,162.9],[6,166]],.74)
  greenEdge([[-2,169],[-1,173]],.63)
  greenEdge([[-2,185],[-5,189],[-10,193]],.84)
  rack(-51.8,151,-.61,10)
  streetLight(-22.16,158,1.22)
 }
 // 송백관 원형 마당의 낮은 적벽돌 벽과 밝은 두겁
 {
  const arc=Array.from({length:29},(_,i)=>{
   const t=.23+i*.085
   return [165+7.93*Math.cos(t),130+7.93*Math.sin(t)]
  })
  along(arc,1,(pt,r,len)=>{
   const [x,y,z]=pt(.5)
   if(onRoad(x,z,.57))return
   part(x,y-.13,z,len+.047,.8,.51,0x944e3c,r)
   beam(pt(0,.69),pt(1,.69),.12,0xc7ae94,.61)
  })
  treesAt([[148,129],[149,133],[159,138.6],[165,139.6],[176,138.7],[181,134]])
  greenEdge([[165,138.3],[171,139.35],[180,135]],1.28)
  railRun([[165,141],[177,140.48],[188,132.73]],1.44,0,0x42715b,true)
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
 row(12,6.2,8,13,108);row(67,-5.4,9,14)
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
   const shaft=new T.CylinderGeometry(.504,.504,1,32),cap=new T.CylinderGeometry(.552,.552,.09,32)
   for(const geometry of [shaft,cap]){
    const attr=geometry.attributes.position
    for(let m=0;m<attr.count;m++)if(geometry===cap||attr.getY(m)>0)attr.setY(m,attr.getY(m)+attr.getX(m)*side*.47/(geometry===cap?1:h))
    geometry.computeVertexNormals()
   }
   const [x,z]=g.at(u,v),y=level(x,z)
   part(x,y,z,1,h,1,0xd7d5cd,g.r,shaft)
   part(x,y+h-.04,z,1,.09,1,0x9cb5b5,g.r,cap)
   for(const t of [.34,1.72,3.21])part(x,y+t,z,1.014,.022,1.014,0x8e8e88,g.r,pole)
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
 for(const [u,v,h] of [[-2,-1,6],[2,1,5.5],[-16,-8,4.5],[-31,15,6.2],[-15,15,3.7],[-11,15,4.1],[8,15,6.4]]){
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
 part(x,level(x,z)-.12,z,.85,.39,.62,0x878579,.18,ball)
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
 k=painted(k)
 k.mass(k.p,0,4.05,{all:[[1.2,'apricot/blank'],[2.8,'sky/cw'],[4.05,'wtile/blank']],1:'stone/blank'},{roof:0xd4d4cf,eave:.54,autoRoof:false})
 // 정문 진입 방향의 원호창. 기둥과 간섭하지 않게 창대·유리·처마의 돌출량을 나눈다.
 const e=k.edge(3),N=24,delta=1.43/N
 for(let i=0;i<N;i++){
  const t=(i+.5-N/2)*delta,r=e.r+e.sign*t
  const segment=(radius,y,h,d,col)=>{
   const [x,z]=e.at((radius+.93)*Math.sin(t),(radius+.93)*Math.cos(t)-2.67)
   k.part(x,z,y,(radius+.93+d*.5)*delta+.012,h,d,col,r)
  }
  segment(2.54,0,1.05,.22,0x986945)
  segment(2.6,1.05,.12,.28,0x604231)
  for(let h=.085;h<1.04;h+=.105)segment(2.657,h,.009,.016,0xb88a6a)
  segment(2.54,1.17,1.71,.17,Math.abs(t)<.182?0x364755:0xe4e4df)
  for(const h of [1.17,1.95,2.86])segment(2.64,h,.065,.072,0x212f36)
  segment(2.42,2.92,.34,1.42,0xd6d6ce)
  segment(3.1,2.94,.06,.11,0x686c6b)
  segment(2.48,3.26,.86+.49*Math.sin(t),.24,0xc4c7c3)
  segment(2.49,4.12+.49*Math.sin(t),.095,.34,pale)
  if(i%6===3){
   const a=t-delta/2,[x,z]=e.at(3.56*Math.sin(a),3.56*Math.cos(a)-2.67)
   k.part(x,z,1.12,.058,1.79,.095,0x1e292e,e.r+e.sign*a)
  }
 }
 const cap=Array.from({length:N+1},(_,i)=>{const t=(i-N/2)*delta;return e.at(3.46*Math.sin(t),3.46*Math.cos(t)-2.67)})
 solid.push(['경비실 곡면 창구',0,cap,[]])
 k.mass(cap,3.39,cap.map((_,i)=>4.13+.49*Math.sin((i-N/2)*delta)),'gray/blank',{roof:0xc4c6c4,cope:null,autoRoof:false})
 for(const j of [0,1,2]){
  k.box(j,0,.44,3.91,2*E(k,j)+.94,.17,.23,0xc8c6bb)
  k.box(j,0,.44,3.86,2*E(k,j)+.94,.056,.24,0x575650)
 }
 // 석재 안내벽과 그 안에 비운 통로. 실제 응대 창 위에만 청색 명판이 걸린다.
 k.box(3,0,.986,1.97,1.23,.85,.086,0x23557e)
 letters(k,3,0,1.045,2.31,'경비실',.169,.24,0xffffff)
 k.box(3,0,.951,1.2,.96,.67,.108,0x30373b)
 k.box(3,0,1.014,1.25,.81,.52,.034,0x555c5d,glassBox)
 k.box(3,0,1.13,1.12,1.17,.088,.51,0x57524b)
 // 흰 판의 학교 상징. 잎과 책 윤곽만 사진 비례로 재현한다.
 const line=(a,b)=>tie(k,3,[1.16+a[0],.84,2.38+a[1]],[1.16+b[0],.84,2.38+b[1]],.017,0x354150)
 for(const t of [-1,1]){
  line([0,-.21],[t*.18,-.1]);line([t*.18,-.1],[t*.2,.06]);line([t*.2,.06],[0,-.03])
  for(let i=0;i<3;i++)line([0,.035+i*.049],[t*(.17-i*.045),.11+i*.057])
 }
 k.box(3,-1.26,.81,2.24,.31,.34,.044,0x376a93)
 k.box(3,5.14,-.86,2.86,6.18,1.59,.54,0xd7d3c9)
 k.box(3,6.51,-.86,-.13,3.44,3.05,.54,0xd7d3c9)
 k.box(3,5.18,-.86,4.45,6.32,.12,.71,0xf1eee4)
 k.box(3,6.47,-.56,.83,2.84,1.93,.076,0x25426d)
 k.box(3,6.47,-.51,1.09,2.68,1.31,.055,0x82936d)
 // 안내도는 동 배치만 표시한다.
 for(const [,,poly]of D.buildings){
  const center=i=>poly.reduce((v,p)=>v+p[i],0)/poly.length
  k.box(3,6.48-center(0)*.0045,-.47,1.71-center(1)*.0024,.175,.075,.02,0xe5ddcb)
 }
 for(let i=0;i<6;i++)k.box(3,6.46,-.582,.28+i*.75,3.46,.016,.028,0x9d9d95)
 for(const s of [2.56,3.61,4.66]){
  const [x,z]=e.at(s,-4.32)
  if(!onLane(x,z,-1,.32))k.box(3,s,-4.32,level(x,z)-k.y0,.23,.61,.23,0x999995,pole)
 }
 entry(k,0,0,'경비실',1.65,6)
 // 옥상의 낮은 돌출부. 치수는 사진 비례 추정.
 k.mass(k.rect(0,-2.4,2.4,-1.06,-3.91),4.05,4.9,'gray/blank',{roof:0xc4c6c3,autoRoof:false})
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
  도:'2171 2125 2575 4549 0999',서:'3144 4418 4467 8189 5484',
  관:'1151 5154 3335 0565 7176 7393 2729 2989',
  학:'2030 0242 7176 7393 1777 7779',생:'2134 3416 3446 6166 8186 6484',
  지:'0151 3134 3418 3467 8189',원:'0555 3537 7178 5474 2729 2989',
  센:'2133 3316 3356 4363 6166 8186 2729 2989',터:'1151 1118 1858 1454 6484 8189',
  회:'2030 0252 0757 3637 8189',경:'1141 4143 4315 7175 5272 5474',
  비:'1118 5158 1454 1858 8189',실:'2133 3315 3355 8185 1686 8687 8727 2729 2989',
  C:'8151 5123 2316 1639 3989',A:'1941 4161 6199 2676',F:'1181 1119 1464',E:'1181 1119 1464 1989'
 }
 const rings={학:[2.6,4.3,1.65,1.42],생:[5,8,2.7,1.48],원:[2.7,2.45,1.94,1.59],회:[2.7,4.3,1.65,1.4],경:[4.7,7.6,2.65,1.72]}
 for(const [i,ch] of [...text].entries()){
  const x=s+e.sign*(vertical?0:(i-(text.length-1)/2)*pitch),h=y-(vertical?i*pitch:0)
  const line=(a,b,c,d)=>{
   const [X,Z]=e.at(x+e.sign*((a+c)/2-4.5)*u,o)
   dummy.position.set(X,k.y0+h+(5-(b+d)/2)*u,Z)
   dummy.rotation.set(0,e.r,Math.atan2(b-d,e.sign*(c-a)),'YXZ')
   dummy.scale.set((Math.hypot(a-c,b-d)+.6)*u,.94*u,.92*u)
   dummy.updateMatrix();dummy.rotation.order='XYZ';real.bars.push([dummy.matrix.clone(),color])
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
function seams(lines,width,lift,color){
 const vertices=[]
 for(const [a,b] of lines){
  const dx=b[0]-a[0],dz=b[1]-a[1],d=Math.hypot(dx,dz)
  if(d<.001)continue
  const point=(t,side)=>{
   const x=a[0]+dx*t-side*width*dz/(2*d),z=a[1]+dz*t+side*width*dx/(2*d)
   return [x,level(x,z)+lift,z]
  }
  const n=Math.ceil(d/2)
  for(let i=0;i<n;i++){
   const l=point(i/n,-1),r=point(i/n,1),u=point((i+1)/n,-1),v=point((i+1)/n,1)
   vertices.push(...l,...r,...u,...r,...v,...u)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.computeVertexNormals()
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}))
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
 const top=k.pick(2,3,4,5),east=k.rect(j,-12,W,0,-R),west=k.rect(j,-W,-28.84,0,-R)
 q.mass(east,0,8.25,{all:'gray/bays/4.1',1:'stone/blank',3:'smoke/cw/4.1'},{roof:0x719580,autoRoof:false,cope:null})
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
  q.box(j,-5.93,.62,y,47.9,.32,.49,0xebedec)
  q.box(j,-5.93,.87,y-.068,47.9,.07,.12,0x505e64)
 }
 for(const s of [-11.6,-4.4,3.2])q.box(j,s,.6,0,.62,8.2,.8,pale)
 q.louvers(j,5,17,12.6,3.4,.69,.89,rail)
 const rear=E(k,4),skin=cnueSkin(0xc5c9c9,false)
 bays(q,4,-rear+.48,rear-.48,8.25,19.9,[9.39,13.48,17.3].flatMap(y=>windowRow(-rear+.84,rear-.84,18,y,2.1,.65)),skin)
 bays(q,4,-rear+.48,11.9,3.3,8.25,windowRow(-rear+.84,11.6,9,4.98,1.81,.78),skin)
 for(const y of [8.22,12.33,16.44])q.box(4,0,.39,y,rear*2,.16,.16,0xe2e4e2)
 // 앞뒤로 뚫린 필로티. 바닥은 북쪽 길과 같은 높이이고 남쪽 광장으로 큰 계단이 내려간다.
 const floor=.45,pass=k.rect(j,-27,-12,.5,-R-.2)
 // 통로 아래에는 지하차로가 지나가므로 참의 두께만 채운다.
 k.mass(pass,.19,floor,'granite/blank',{roof:0xc9c7be,soffit:0x969598,autoRoof:false,cope:null})
 platforms.push((x,z)=>inside(pass,x,z)?k.y0+floor:undefined)
 k.open(k.rect(j,-27,-12,2,-R-2))
 k.box(j,-19.5,-R/2,4.62,15,.16,R,0xe4e4de)
 k.columns(j,[-19.5],-1.3,floor,4.2,.85,0xe2e3df)
 k.columns(j,[-19.5],-R+1.4,floor,4.2,.85,0xe2e3df)
 slopeFlight(k,j,-17.78,10.96,.5,floor,.34,0xc8c6be)
 slopeFlight(k,4,19.5,14.2,.2,floor,.34,0xc8c6be)
 k.door(3,0,.12,{w:3.4,h:2.8,y:floor,path:0,approach:6,canopy:0},east)
 k.sign(j,-19.5,.75,5.1,'춘천교육대학교',.61,'#1d3542',k.p,7.8)
 // 광장 서쪽 진입로에서 직진하면 계단 왼쪽, 필로티 참 아래로 들어간다.
 const g=level(...k.edge(j).at(-26.1,2.4))-k.y0
 const portal=k.rect(j,-28.92,-23.42,3.7,-5.7)
 k.deck(portal,g+.106,0x545557)
 k.box(j,-26.2,-5.52,g-.12,5.36,3.81,.24,0x14171c)
 k.box(j,-26.2,-2.32,g+3.29,5.6,.56,6.21,0x4a4946)
 k.box(j,-26.2,.67,g+3.19,5.65,.84,.53,0xbcbcb5)
 for(let i=0;i<=6;i++)k.box(j,-28.88+i*.9,.95,g+3.19,.024,.81,.03,0x858883)
 for(const u of [-28.82,-23.56]){
  k.box(j,u,-2.28,g-.16,.41,3.58,6.35,0x656661)
  k.box(j,u,.56,g,.47,3.23,.68,0xb2b1a8)
  k.box(j,u+(u< -26?.32:-.32),-1.2,g+.12,.22,.14,7.62,0xada696)
 }
 for(const u of [-27.6,-24.8])k.box(j,u,-1.68,g+3.22,.12,.07,1.62,0xd9dece)
 for(const s of [-23.53,-12.06]){
  for(let i=0;i<28;i++){
   const o=.64+i*.34,y=Math.max(g+.04,floor-i*.15)
   k.box(j,s,o,g-.1,.46,y-g+1,.35,0xafa99e)
   k.box(j,s,o,y+.9,.53,.09,.36,0xe5e1d9)
  }
 }
 for(let u=-28.78;u< -23.44;u+=.88)k.box(j,u,.72,floor-.12,.052,1.15,.052,rail,pole)
 for(const h of [.29,.52,.75,1])k.box(j,-26.14,.73,floor+h,5.47,.045,.05,rail)
 land.extra.push(()=>{
  paving(k.rect(j,-28.78,-23.69,5.08,.3),0x5f6061,.096)
  const q=k.edge(j).at
  for(const u of [-28.57,-23.9])ribbon([q(u,5),q(u,.9)],.11,.134,0xf2f0e4,model,false)
  const p=k.rect(j,-23.4,-7.3,33,8.9)
  paving(p,0xc5b8a3,.19)
  for(const u of [-22.7,-17.9,-13.1,-8.3])ribbon([q(u,9),q(u,32.95)],.43,.21,0xb16e5b,model,false)
  for(let v=9;v<33;v+=4.8)ribbon([q(-23.35,v),q(-7.3,v)],.39,.212,0xae6f5f,model,false)
  const trees=[12.2,19.4,26.6,32].map(v=>q(-20.3,v))
  for(const [x,z]of trees)part(x,level(x,z)+.217,z,1.43,.045,1.43,0x51463e,k.edge(j).r)
  const before=seed
  plantTrees(trees)
  seed=before
 })
 // 후면 낮은 가로창과 창턱 아래의 연속 배관
 q.box(4,-8.55,.78,4.22,40,.21,.92,0x94999b)
 q.box(4,-8.55,1.18,4.11,40,.19,.11,0x6f7779)
 for(let i=0;i<12;i++)q.box(4,-28+i*3.54,.65,3.97,.095,.19,.74,0x63686b)
 for(const s of [-23.9,-10.46,7.4]){
  q.box(4,s,.57,3.62,.126,15.6,.126,0x93999a,pole)
  for(let h=4.22;h<19;h+=3)q.box(4,s,.57,h,.16,.08,.16,rail,pole)
 }
 // 동측 작은 문과 상부 단창. 넓은 통유리 대신 석재 하부를 둔다.
 const sideY=level(...k.edge(3).at(2,1.2))-k.y0+.12
 bays(k,3,-8.9,8.9,-3.92,sideY+3.53,[[.94,3.06,sideY-.03,sideY+2.64]],skin,{div:1,o:.41})
 k.door(3,2,.42,{main:false,w:1.93,h:2.51,y:sideY,path:0,canopy:0,trim:0x777268})
 bays(k,3,-8.86,8.86,sideY+3.53,12.91,[[.92,3.08,sideY+3.92,sideY+5.58],[.92,3.08,9.7,11.59]],skin,{o:.4})
 k.box(3,-3.7,1,sideY-.3,7.2,.78,1.27,0xb3ada4)
 for(let a=-6.5;a<-.4;a+=1.1)k.box(3,a,1,sideY+.48,.94,.39,.86,0x536745,ball)
 // 옥상 실외기와 낮은 덕트
 q.box(j,-3,-15.6,20,36,.26,.64,0x9ca59f)
 for(const s of [-15.4,-13.5,-11.6,9.4,11.3,13.2]){
  q.box(j,s,-14.1,20,1.75,1.02,2.14,0xbcc0b9)
  q.box(j,s,-14.1,21.02,1.28,.08,1.28,0x585e60,pole)
 }
 // 실내 방향을 바라보던 시작점만 광장으로 옮기고 실제 문 좌표는 유지한다.
 land.extra.push(()=>{targets[0].entry=k.edge(2).at(-16.6,25.8)})
 kit.back(k,4)
 // 측문 앞 보행 폭을 비워 자동 수목이 문과 겹치지 않게 한다.
 const pad=k.rect(3,-.25,4.39,5.92,.04)
 land.extra.push(()=>{
  const covers=(x,z)=>inside(pad,x,z)
  land.paved.push(covers);clearBeds(covers)
  paving(k.rect(3,.42,3.58,3.55,.04),0xaea99e,.136)
 })
 // 홀 접점의 계단탑과 지하차도 옆 섬
 const hub=k.rect(2,-34.98,-29.23,18.71,-6.25)
 q.mass(hub,0,17.21,'cnHall/blank',{roof:0x899b94,autoRoof:false})
 bays(q,0,-2.85,2.85,.1,17.16,[1.2,5.12,9.15,13.25].map(y=>[-1.41,.85,y,y+2.82,[y+1.36]]),skin,{poly:hub,o:.49})
 for(const a of [-34.83,-29.43])q.box(2,a,18.95,0,.44,17.32,1.38,0xe6e5df)
 land.extra.push(()=>{
  const e=k.edge(2)
  paving(k.rect(2,-32.1,-29.68,23.62,18.81),0x867758,.22)
  for(const a of [-32.1,-29.68])ribbon([e.at(a,18.84),e.at(a,23.62)],.19,.26,0xe1dfd8,model,false)
  for(const v of [20.23,22.75])pine(...e.at(-30.9,v),2.76,v)
 })
 // 필로티 상부 옆 좁은 전단벽과 작은 개구부
 bays(q,4,10.2,13.1,8.26,19.96,[9.61,13.68,17.48].map(y=>[11.03,12.16,y,y+1.21]),skin,{o:.98,depth:.69,div:1})
 for(let a=-26;a<-12;a+=2.7)k.box(2,a,-9,4.46,.22,.17,17.94,0xafb1ae)
 for(const h of [4.1,4.24])k.box(2,-19.5,-9,h,.92,.07,16.2,0xc4c4c2)
 for(const [a,b,y,t] of windowRow(-rear+.84,11.6,9,4.98,1.81,.78)){
  trimWindow(q,4,a,b,y,t,.47,0x838787)
  q.box(4,(a+b)/2,.19,y+.05,b-a-.14,.57,.071,0x455961)
  q.box(4,(a+b)/2,.44,6.78,b-a+.27,.22,.4,0x93928e)
 }
 for(const a of [-23.9,-10.46,7.4]){
  tie(q,4,[a,.57,4.6],[a+.4,1.15,4.08],.145,0x868888)
  q.box(4,a+.4,1.15,3.21,.14,.91,.14,rail,pole)
  q.louvers(4,a+.7,a+1.75,3.59,.45,.1,.52,rail)
 }
 k.box(3,-.46,.52,sideY+1.39,.69,.56,.15,0x244165)
 k.box(3,-4.23,1.21,sideY+3.22,8.36,1.09,1.71,0xc7cbca)
 for(const y of [4.1,8.2,12.3])q.box(j,y<5?3.18:-5.9,.56,y+.13,y<5?29.45:47.45,.63,.08,0xced8dd)
 for(const y of [5,9.1,13.2])for(let l=y<6?-11:-29;l<17;l+=1.49)q.box(j,l+.63,.512,y,1.38,2.45,.036,0x4b7495,plain)
}
// 학술정보센터. 준공사진과 동측 건물 윤곽에서 확인한 필로티와 안마당.
// 외장 살은 평면에서 굽은 벽을 따라 돌리고 계단 양쪽 끝은 현장처럼 넓힌다.
designs[1]=k=>{
 const p=k.p,H=15.6,h=1.95,under=6.2,red=0xb66c4f
 const wing=[[162,-15],[171.6,-58.2],[197.2,-47.7],[194.7,-24.1],[184.3,-24.6],[184,-15]]
 const south=[[168,7],[188,7],[200.5,-5.6],[204.8,8.1],[177.1,26.4]]
 const path=[[162,-15],[188,-15],[191,7],[168,7],[159,5],[158,-15]]
 k.mass(wing,0,under,{all:'cream/blank',0:'clear/cw',5:'teal/cw'},{autoRoof:false,cope:null})
 k.mass(south,0,under,{all:'redpanel/blank',0:'glass/cw',4:'clear/cw'},{autoRoof:false,cope:null})
 k.open(path)
 k.mass(p,under,H,{all:'granite/band/4.7',14:'gray/blank',15:'gray/blank',...Object.fromEntries([0,1,2,3,4,5,6,7,8,11,12].map(j=>[j,'teal/cwband/4.7']))},{roof:0xaaa99e,soffit:0xe3dccc,cope:0xb2a794,autoRoof:false})
 for(const j of [0,1,2,3,4,5,6,7,8]){
  const L=k.edge(j).L,n=Math.max(1,Math.round(L/.515))
  for(let i=0;i<n;i++){
   const s=((i+.5)/n-.5)*L
   // 각 모서리의 앞뒤 접선 사이에서 차양 방향을 조금씩 돌린다.
   const t=(i+.5)/n,e=k.edge(j)
   const slat=(o,y,w,h,d,c)=>{
    const a=j>0&&j<6?(t-.5)*(k.edge(j+1).r-k.edge(j-1).r)*.48:0
    const [x,z]=e.at(s,o+(j>0&&j<6?.062*4*t*(1-t):0))
    k.part(x,z,y,w,h,d,c,e.r+a)
   }
   // 테라코타 차양 사이의 수평 틈은 코너와 양 끝에서 열려 있다.
   const open=j>0&&j<6||j===0&&s>-.14*L||j===6&&s<.16*L
   for(const [bottom,top] of open?[[under-.12,11.64],[13.37,H+.12]]:[[under-.12,H+.12]]){
    slat(.392,bottom,.121,top-bottom,.64,i%4?red:0x99462e)
    slat(.727,bottom,.091,top-bottom,.032,0xc47751)
   }
   if(open)slat(.32,11.64,.065,1.73,.44,0x96563d)
  }
  for(const y of [under,9.5,11.64,13.37,H-.12])k.box(j,0,.19,y,L+.08,.082,.28,0x887564)
 }
 // 두 동 사이 보행 통로
 for(const x of [165.5,174.5,182.5])for(const z of [-12,-3,5]){
  k.part(x,z,h,.65,under-h,.65,0xddd8cb,0,pole)
  k.part(x,z,h,.76,.19,.76,rail,0,pole)
  ;(k.posts??=[]).push([x,z,.42])
 }
 const deck=[[155.7,-18],[160.8,-30],[163,-30],[162,-15],[184,-15],[188,7],[168,7],[177,26],[168.8,29],[157.7,8]]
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
  const tread=[f(a),f(b),[171.2-q,29+i*.28],[170.8-q,29+i*.28], [f(b)[0]-.38,b],[f(a)[0]-.38,a]]
  const y=h-.15*i
  k.mass(tread,0,y,'redpanel/blank',{roof:i%2?0xb88b6c:0xbda591,cope:null,autoRoof:false})
  platforms.push((x,z)=>inside(tread,x,z)?k.y0+y:undefined)
 }
 // 접근로 북측 경사판
 const ramp=[[160.8,-30],[156,-18],[151.5,-19.4],[156.8,-31.4]]
 k.mass(ramp,0,[h,h,.13,.13],'stone/blank',{autoRoof:false,cope:null,roof:0xb6b1a6})
 platforms.push((x,z)=>inside(ramp,x,z)?k.y0+.13+(h-.13)*clamp((x-.4*z-159.4)/4.1,0,1):undefined)
 k.door(5,2,.04,{w:5,y:h,h:3,path:0,canopy:0,main:false},wing)
 k.enter(0,0,0,{path:0,approach:17},[[162,-17],[162,1],[184,1],[184,-17]])
 // 북측 문 옆의 세로 표기는 아래 외벽에 함께 배치한다.
 for(const x of [168,173,178])for(const z of [-9,-1,4])k.part(x,z,under-.08,.28,.08,.28,0xfff1c7,0,pole)
 for(let x=164;x<=184;x+=1.5)k.part(x,-4,under-.025,.025,.024,21,0x998f83)
 for(let z=-14;z<=5;z+=1.5)k.part(174,z,under-.025,20,.024,.025,0x998f83)
 k.mass([[176,-43],[190,-39],[188,-31],[175,-34]],H,H+2.7,'gray/panel',{roof:0xb6b8b3,autoRoof:false})
 // 안뜰 쪽 옥탑 바로 옆의 기계실과 환기 장치
 k.box(0,0,-20,H,6.1,.22,5.9,0x656e70)
 for(const a of [-1.9,0,1.9])for(const b of [-19,-21.4]){
  k.box(0,a,b,H+.21,1.6,1.07,1.95,0xc9cdca)
  k.box(0,a,b,H+1.28,1.1,.12,1.1,0x475154,pole)
 }
 // 필로티 양면 유리벽과 테두리. 계단에서 안쪽 정원까지의 통로는 비운다.
 const hall=[[h+.03,4.32,0],[4.32,5.37,0],[5.37,6.16,1,.61]]
 glazing(k,0,-20.9,3.24,[[.2,2.9,0],[2.9,4.28,0],[4.28,6.16,1,.61]],{o:.16,pitch:1.29,frame:0x687577},wing)
 // 주차면 쪽에는 네 개의 가는 창과 낮은 유리 출입구가 이어진다.
 bays(k,0,3.24,21.98,.05,6.18,windowRow(4.1,19.9,4,.31,5.5,.25),cnueSkin(0xc6c5bf,false),{poly:wing,o:.49,div:1})
 k.door(0,-.76,.19,{main:false,w:5,h:2.58,y:.22,path:0,canopy:0},wing)
 k.box(0,-.76,.76,2.89,7.84,.32,1.58,0xf5f6f4,plain,wing)
 for(const a of [-3.3,-2.02,-.76,.5,1.78])k.box(0,a,.41,.2,.083,2.7,.122,0x989c9c,cube,wing)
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
 // 북측 출입문 옆 게시대. 게시문 글자는 사진에서 판독되지 않는다.
 k.box(0,-8.1,.54,1.01,6.54,1.32,.17,0x64696a,cube,wing)
 for(let i=0;i<7;i++)k.box(0,-10.83+i*.91,.64,1.02,.82,1.26,.05,i%3?0xd6cead:0xe3e5dc,cube,wing)
 for(const s of [-3.1,-1.91,-.76,.39,1.58])k.box(0,s,.57,.26,.061,2.44,.07,0xc7c7c1,cube,wing)
 letters(k,0,4.13,.585,4.58,'도서관',.73,1.14,0x474949,true,wing)
 for(const [a,b] of windowRow(4.1,19.9,4,.31,5.5,.25)){
  for(let i=0;i<10;i++)k.box(0,(a+b)/2,.31,1.67+.135*i,b-a,.072,.15,0x838883,plain,wing)
  for(const y of [.89,1.52,3.15])k.box(0,(a+b)/2,.34,y,b-a,.092,.12,pale,plain,wing)
 }
 for(const s of [-10.43,-8.8,-7.17,-5.54]){
  k.box(0,s,1.17,.17,.07,1.43,.07,pale,plain,wing)
  k.box(0,s,1.17,1.08,1.57,.88,.16,0x9fa8a3,glassBox,wing)
 }
 for(const y of [.94,1.96])k.box(0,-7.98,1.17,y,6.54,.072,.47,0xeeeeeb,plain,wing)
 for(let i=0;i<13;i++){
  const u=171.2-i*.35,v=29+i*.28
  k.part(u,v,h-.15*i-.26,.44,.49,.74,0xb9a996,-.45)
 }
 land.extra.push(()=>{
  const at=(s,o)=>k.edge(0,wing).at(s,o)
  const court=k.rect(0,-3.32,1.91,7,.2,wing)
  clearBeds((x,z)=>inside(court,x,z))
  for(const a of [-1.61,-1.525,-1.44,-1.355])ribbon([at(a,.97),at(a,8.22)],.059,.257,0xb99745,model,false)
  ribbon([at(-2.42,8.22),at(-.54,8.22)],.37,.263,0xd2ae55,model,false)
 })
}
// 과학관 남동 모서리. 원호를 따라 바깥쪽으로 벌어지는 백색 콘크리트 지지벽.
designs[3]=k=>{
 k=painted(k)
 const H=12.5,j=0,W=E(k,j),e=k.edge(j)
 k.mass(k.p,0,H,{all:'cnScience/band/4.15',0:'smoke/cw/4.15',2:'cnScience/blank',3:'cnScience/blank',4:'cnScience/blank',5:'cnScience/blank'},{roof:0xd0d0c8,autoRoof:false,cope:pale})
 for(const w of [1,6]){
  const L=E(k,w)
  k.fins(w,-L+.24,L-.24,Math.round(L/4)+1,0,H,.39,.72,.3,pale)
  bands(k,w,-L,L,4,12.2,4.1,.45,pale,.28)
  k.box(w,0,.3,H-.62,L*2+.6,1.08,1.1,pale)
 }
 // 광장 굽이에서 바로 보이는 북단. 세 칸의 띠창 사이로 흰 기둥이 선다.
 const north=E(k,2)
 bays(k,2,-north,north,.03,H,[1.05,5.16,9.29].flatMap(y=>windowRow(-north,north,3,y,2.07,.96)),cnueSkin(0x88523e),{div:3,o:.42})
 for(let i=0;i<=3;i++)k.box(2,-north+i*2*north/3,.54,0,.47,12.5,.84,0xe8e6e1)
 for(const y of [3.88,8.01,12.12])k.box(2,0,.53,y,north*2+.64,.22,.67,pale)
 k.box(2,0,.78,12.1,north*2+1.28,1.06,1.65,0xeae8e3)
 for(const u of [-4.8,0,4.8])k.box(2,u,.98,.05,.41,.32,.28,0x656260)
 const arc=(t,r=13.25)=>e.at(Math.sin(t)*r,Math.cos(t)*r-8.95)
 for(let i=0;i<28;i++){
  const t=-.84+(i+.5)*.06,[x,z]=arc(t)
  for(const y of [4.05,8.2,H])k.part(x,z,y-.28,.84,y===H?.88:.24,y===H?1.07:.62,0xe7e4de,e.r+t)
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
 k.mass(k.rect(1,-7,3,-1,-9),H,H+2.6,'cnScience/blank',{roof:0x626361,autoRoof:false})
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
 for(const [face,center,cols,rows,depth] of [[6,-1.9,7,8,2.43],[4,1.6,10,3,.61]]){
  for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
   const s=center+(col-(cols-1)/2)*1.91,o=-depth-row*1.78
   const lift=face===4?2.53-row*.54:.29
   for(const t of [-.76,.76])if(face===4)k.box(face,s+t,o,H,.074,lift,.11,rail)
   k.box(face,s,o,H+lift,1.87,.12,1.74,0x273b52)
   k.box(face,s,o,H+lift+.12,.021,.017,1.73,0x8496a2)
  }
 }
 // 서쪽 주차장에 면한 벽돌 끝벽. 북쪽 세 칸의 창과 별도로 흰 콘크리트 계단을 둔다.
 const w=E(k,5),c=-4.4
 k.box(5,c,.14,-.07,8.53,12.27,.31,0xe8e9e4)
 for(const s of [-w+.23,c+4.25,w-.23])k.box(5,s,.19,0,.54,H,.74,0xf2f0ea)
 k.box(5,0,.51,H-.49,2*w+1.44,.92,1.46,0xf2f0ea)
 for(let f=0;f<3;f++){
  const y=f*4.1
  glazing(k,5,c+1.49,c+3.42,[[y+1.01,y+2.3,0],[y+2.3,y+2.82,0]],{o:.34,pitch:.96})
  k.box(5,c+2.38,1.23,y-.09,3.34,.25,2.48,pale)
  if(f===2)break
  k.box(5,c-3.12,1.23,y+1.9,1.68,.27,2.52,pale)
  for(let m=0;m<2;m++){
   const a=m?-2.46:1.2,b=m?1.2:-2.46,o=m?1.85:.66,Y=y+.12+2.05*m
   for(let t=0;t<13;t++)k.box(5,c+lerp(a,b,(t+.5)/13),o,Y+t*2.05/13-.1,.32,.26,1.22,0xd5d4cc)
   // 바깥쪽 경간만 사선 벽으로 보인다. 안쪽은 참 옆 벽에 가려진다.
   if(m)k.brace(5,c+a,Y+.31,c+b,Y+2.36,o+.58,.94,0xf7f6f0)
   else k.box(5,c-.64,1.31,Y-.42,4.13,2.63,.125,0xe4e5df)
   k.brace(5,c+a,Y+.78,c+b,Y+2.83,o+.58,.096,pale)
  }
  k.box(5,c-3.27,2.43,y+2.04,1.74,.96,.19,0xf7f6f0)
  k.box(5,c+2.4,2.43,y+4.07,3.32,1,.19,0xf7f6f0)
 }
 // 북측 두 날개의 접점. 창 없는 전단벽, 검은 계단탑과 흰 구조틀
 const L=E(k,4)
 for(const y of [3.91,8.06,12.18])k.box(3,0,.29,y,E(k,3)*2,.31,.63,0xe9e7e4)
 bays(k,4,-L+3.09,L,.04,12.37,[1.11,5.25,9.38].flatMap(y=>windowRow(-L+3.27,L,6,y,2.09,.87)),cnueSkin(0x906451),{div:3})
 k.fins(4,-L+3.18,L-.18,7,0,12.53,.39,.81,.56,0xe7e5dd)
 k.box(4,1.29,.71,12.11,L*2-1.2,1.22,1.53,pale)
 k.box(4,-L+1.27,1.42,0,2.87,14.09,3.11,0x373c3e)
 for(const y of [1.28,5.43,9.58])k.box(4,-L+1.26,3,y,1.36,2.48,.066,0x243334,glassBox)
 for(let i=0;i<4;i++){
  const s=-2+i*1.22
  k.box(3,s,1.07,.14,1.12,1.46,.78,0xc7c8c6)
  k.louvers(3,s-.48,s+.48,.29,1.06,.13,1.29,rail)
 }
 for(const u of [-3.24,0,3.24])k.box(3,u,2.2,0,.09,1.86,.09,0x306348)
 for(let a=-3.15;a<3.2;a+=.145)k.box(3,a,2.19,.14,.018,1.64,.022,0x396942)
 for(let y=.15;y<1.86;y+=.18)k.box(3,0,2.2,y,6.54,.023,.035,0x305737)
 hedgeLine(k,3,-3.81,3.95,2.77)
 for(let a=4.12;a<12.4;a+=1.35){
  k.box(4,a,1.15,.05,1.28,1.19,.62,0xc6ccc5)
  k.louvers(4,a-.52,a+.52,.23,.85,.11,1.5,0x777f7c)
 }
 hedgeLine(k,4,2.6,12.56,2.44,.52)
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
 k=painted(k)
 k.mass(k.p,0,11.85,{all:'cnLecture/band/3.95',2:'cnLecture/blank',3:'cnLecture/blank',4:'basalt/blank',7:'cnLecture/blank'},{roof:0x925447,autoRoof:false})
 for(const j of [2,5]){
  const L=E(k,j)
  piers(k,j,6.8,.45,.44,11.9,0xe2d8bf)
  bands(k,j,-L,L,3.95,11.85,3.95,.46,0xefe8d8,.73)
 }
 k.mass(k.rect(5,-3,8,-9,-15),11.85,14.6,'cnLecture/sparse',{roof:0xbcbcb4,autoRoof:false})
 strip(k,5,-18,-10,0,8,'white/grid/4',.48)
 // 두 칸의 청색 V자 보강재. 3층 창 앞은 비운다.
 const frames=[-7,11]
 for(const c of frames)for(const a of [-1,1]){
  k.box(5,c+2.4*a,.84,0,.22,8.15,.38,0x235d9d)
  for(let i=0;i<2;i++)k.brace(5,c+a*2.4,i*4+4,c,i*4,.94,.23,0x286fb2)
 }
 k.box(5,0,.32,11.66,E(k,5)*2+.52,.45,.74,0xebe4ce)
 k.door(5,16.37,.48,{w:3.71,h:2.77,path:4.9,approach:12,canopy:0})
 // 소정홀 전면 강재 보강부 뒤에서 층별로 끊기는 창과 수직 배수관
 const wall=cnueSkin(0xe2dac2,false)
 for(const [a,b,n] of [[-10,-3.55,3],[-3.54,5.86,4],[5.86,13.72,4]]){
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
 // 끝벽의 짙은 수직판과 현관 안쪽 창
 for(const s of [-2.51,2.51])k.box(5,16.37+s,.59,0,.38,3.81,1.14,0xd7ccb0)
 k.box(5,16.37,1.06,3.26,5.7,.37,2.02,0xd8d4c2)
 k.box(4,0,.42,0,E(k,4)*2+.34,12.76,.98,0x404144)
 for(let y=1;y<12;y+=1.1)k.box(4,0,.92,y,5.5,.025,.04,0x737475)
 for(const c of frames)k.box(5,c,1.09,7.65,5.46,1.04,.49,0x245998)
 for(const [j,a,b,n] of [[7,-6.39,6.39,3],[2,-21.22,21.22,10],[5,13.81,20.54,2]]){
  const holes=[1.02,4.97,8.92].flatMap(y=>j===5&&y<2?[]:windowRow(a,b,n,y,2.13,.74))
  bays(k,j,a,b,.05,11.69,holes,wall,{o:.48,div:3})
  k.box(j,(a+b)/2,.58,11.48,b-a,.25,.34,0x525452)
 }
 k.box(5,-18.03,1.39,2.62,4.87,.37,2.83,0xe4b646)
 for(const u of [-20.24,-15.82])k.box(5,u,2.58,.02,.11,2.62,.11,0x997643)
 hedgeLine(k,2,-19.98,18.5,.96,.78)
}
// 집현관. 유리 코너와 세로로 가늘게 갈라진 회색 계단실, 낮은 북쪽 강당.
designs[5]=k=>{
 k=painted(k)
 const H=12.3
 k.mass(k.pick(0,1,2,10,11,12),0,7.8,{all:'white/blank'},{roof:0x86978b,autoRoof:false})
 // 실과관 쪽 끝벽은 흰색을 유지하고 후면 주차장과 서쪽 길을 향하는 창을 구분한다.
 for(const j of [1,10]){
  const w=E(k,j),long=j===1
  const slots=windowRow(-w+.56,w-.56,long?4:5,long?1.2:.54,long?1.69:2.66,long?.77:.32)
  bays(k,j,-w,w,.16,3.95,slots,cnueSkin(long?0x58635e:0x857d72,false),{div:long?4:1})
  k.box(j,0,.28,3.93,w*2,.21,.47,0xd4d4cc)
  k.box(j,0,.29,.11,w*2,.3,.3,0x49564f)
  if(long){
   k.box(j,0,.49,3.31,2*w,4.51,.49,0xe3e3df)
   glazing(k,j,-w+3.03,w-2.02,[[.38,1.29,1],[1.29,2.69,0],[2.69,3.29,0]],{o:.82,pitch:1.41,frame:0x587e61,wide:.091})
   k.box(j,0,.91,3.28,2*w,.16,.45,0x608675)
   for(const u of [-w+1.55,w-1.11])k.box(j,u,.76,.05,u<0?3.05:2.01,3.35,.57,0xd6d7cf)
   for(let u=-w+3.12;u<w-2.1;u+=2.82)k.box(j,u+.56,.93,.24,1.32,1.01,.08,0x838e80)
   for(const u of [w-1.93,w-.19])k.box(j,u,1.14,0,.94,14.23,2.54,0x665d55)
   glazing(k,j,w-1.55,w-.57,[[.53,13.95,2]],{o:1.86,pitch:1.21})
  }
  else for(const [a,b]of slots)k.box(j,(a+b)/2,.29,1.47,b-a,.074,.19,0xa8adaa)
 }
 const p=k.pick(2,3,4,5,6,7,8,9,10)
 k.mass(p,0,H,{all:'white/blank',3:'smoke/cw/4.1',4:'smoke/cw/4.1'},{roof:0x367b71,autoRoof:false})
 // 모서리를 돌아가는 유리 현관부와 흰 윗벽
 for(const face of [5,6]){
  const w=E(k,face),rows=[]
  for(const y of [4.1,8.2])rows.push([y,y+.9,1,.5],[y+.9,Math.min(y+3.9,10.7),0,.72])
  glazing(k,face,-w+.14,w-.14,rows,{o:.33,pitch:.91,frame:0x353939,floors:[4.1,8.2]})
  for(const y of [5.86,6.87,9.74])k.box(face,0,.45,y,w*2,.066,.105,0x7a8082)
  k.box(face,w-.59,.46,3.92,1.22,7.17,.3,0xe9e8e3)
  k.box(face,0,.36,10.7,w*2+.5,1.65,.75,0xececea)
  k.box(face,0,.3,3.75,w*2+.3,.45,.5,0xdcdcd8)
 }
 // 갈회색 계단탑의 막힌 끝벽
 k.mass(k.rect(8,-3.56,3.56,.14,-8),0,14.8,{all:'slate/blank'},{roof:0x789374,autoRoof:false})
 const dusk=cnueSkin(0x77706a,false),base=cnueSkin(0x4b4c50,false)
 bays(k,8,-3.5,3.5,.1,14.7,[],cnueSkin(0x655953),{o:.35,depth:.2})
 // 2025년에 바뀐 외장. 1층은 짙은 회색, 위 두 층은 갈회색 바탕에 흰 테두리를 두른다.
 for(const face of [2,4]){
  const l=E(k,face),x=i=>-l+.3+i*(2*l-.6)/12
  bays(k,face,-l+.1,l-.1,.15,4.05,windowRow(-l+.3,l-.3,12,1.21,1.89,face===4?.43:.51),base,{div:2,o:.53,depth:.48})
  bays(k,face,-l+.1,l-.1,4.05,12.2,[5.35,9.35].flatMap(h=>windowRow(-l+.3,l-.3,12,h,1.82,.47)),face===2?cnueSkin(0x695e55,false):dusk,{div:2,o:.55,depth:.49})
  k.box(face,0,.59,3.95,2*l+.3,.95,.2,0xececea)
  k.box(face,0,.59,11.62,2*l+.3,.75,.2,0xececea)
  for(const s of [-l+.12,l-.12])k.box(face,s,.59,3.95,.9,8.3,.2,0xececea)
  for(const i of [3,4,8])k.box(face,x(i),.68,4.8,1.05,6.9,.2,0xececea)
  for(const i of [1,7,10])downpipe(k,face,x(i),11.7,.6,0xdcdedd)
 }
 fireStair(k,3,3,4.1,6)
 stairEntry(k,5,0,3,8.4,'집현관',10)
 for(let i=0;i<3;i++)k.box(5,0,2.29+i*.34,.442-i*.15,8.34,.013,.064,0x817568)
 // 남측 주차열은 출입 계단과 동쪽 횡단부 앞에서 끊는다.
 land.extra.push(()=>{
  const q=k.edge(4).at
  paving(k.rect(4,-22,21,7.65,1),0x747679,.154)
  for(const u of [-19.17,-14.4,-8.7,-4.9,2.9,8.41,14.4,18.6]){
   const [x,z]=q(u,.95)
   bushes.push([x,z,1.31,1.71,0x849967])
  }
  for(const [a,b] of [[-20,-7.5],[-4.5,18]]){
   for(let u=a;u<b+.01;u+=2.5){
    ribbon([q(u,1.35),q(u,6.06)],.11,.196,0xe6e3d9,model,false)
    if(u+.1<b){
     for(const t of [-.48,.48]){
      const [m,n]=q(u+1.25+t,1.98)
      part(m,level(m,n)+.16,n,.79,.18,.19,0x343533,k.edge(4).r)
      part(m,level(m,n)+.343,n,.28,.017,.195,0xd7ae57,k.edge(4).r)
     }
    }
   }
   ribbon([q(a,1.35),q(b,1.35)],.115,.196,0xe5e2dd,model,false)
  }
  // 현관 앞 콘크리트 마당과 파란 광장으로 내려가는 굽은 큰 계단
  const yard=[[54,-7],[61,-13],[68.5,-15.5],[74.6,-12.4],[76.2,-4.8],[83,1.2],[80,5],[70.6,2.6],[63,1.5],[57.6,.6]]
  paving(yard,0xb9b7ae,.12)
  grandStair([[42.6,-4.5],[44.4,2.6],[50,11]],[[54.6,-7],[57.6,.4],[57,8.4]],20)
 })
 hedgeLine(k,4,-19.97,19.9,1.04,.99,1.06)
 for(const a of [-5.58,5.58]){
  k.box(5,a,1.14,-.23,2.46,.83,1.92,0xb9b6ad)
  hedgeLine(k,5,a-.84,a+.85,1.1,1.32)
 }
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
 k=painted(k)
 k.mass(k.p,0,16.2,{all:'cnHongik/bays/4.05',0:[[4.05,'wtile/bays'],[16.2,'cnHongik/band/4.05']],1:'teal/cw',2:'teal/cw',8:'cnHongik/blank',9:'cnHongik/blank',11:'cnHongik/blank',13:'cnHongik/blank'},{roof:0x84a486,autoRoof:false})
 for(const j of [0,3,7]){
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
 // 남쪽 긴 지붕의 패널과 안쪽 모서리에 모인 실외기
 for(const d of [3,6.16,9.32])solar(k,0,16.54,6,3.61,d,2.43)
 for(const x of [41.4,44.1,46.8])for(const z of [-107,-109.7]){
  k.part(x,z,16.22,1.93,1.21,2.1,0xc7c8c1,-.36)
  k.part(x,z,17.43,1.29,.12,1.29,0x525958,0,pole)
 }
 // 두 날개 사이 그늘진 계단실과 흰 난간벽
 for(let f=0;f<4;f++){
  const h=4.05*f
  k.box(8,0,.14,h,8.83,4.04,.27,0x27282a)
  k.box(8,0,.83,h,8.97,1.16,1.78,0xd4d3cd)
  k.box(8,0,1.68,h+1.16,8.92,.1,.2,0xe5e3db)
  k.brace(8,-3.7,h+.15,3.7,h+3.94,.51,.27,0x505353)
 }
 for(const a of [-4.39,4.39])k.box(8,a,1,0,.48,16.48,2.05,0xd6d4cc)
 k.box(8,0,1,16.16,9.66,.48,2.67,0xe2e0db)
 // 서쪽의 넓은 벽돌 끝벽. 흰 돌출부 위는 용도 미상의 작은 창으로 둔다.
 const brick=cnueSkin(0xc4987d),u=-1.65
 bays(k,13,-5.71,5.71,-.8,16.14,[5.09,9.1,13.13].map(y=>[u-1.37,u+1.37,y,y+1.92,[y+1.27]]),brick,{o:.39})
 for(const y of [3.91,7.97,12.03,15.98])k.box(13,0,.44,y,11.54,.16,.22,0xece9df)
 k.door(13,u,.46,{main:false,w:2.33,h:2.59,y:.29,canopy:0,path:0})
 k.box(13,u,1.21,3.03,3.66,1.09,2.41,0xeeede8)
 k.box(13,u,.82,-1.31,7.11,1.6,1.64,0xbdbcb6)
 const slab=k.rect(13,u-3.55,u+3.55,1.64,.17)
 platforms.push((x,z)=>inside(slab,x,z)?k.y0+.29:undefined)
 slopeFlight(k,13,u,3.26,1.64,.29,.277,0xbdbab3)
 for(const a of [-1,1]){
  const x=u+a*3.43
  k.box(13,x,.91,.26,.18,.6,1.46,0xe8e6e0)
  for(let i=0;i<8;i++)k.box(13,x,.21+i*.2,.83,.045,.53,.045,pale)
  k.box(13,x,.91,1.36,.066,.068,1.51,pale)
  k.box(13,u+a*2.54,1.57,.29,1.91,.94,.21,pale)
 }
 for(const j of [10,11]){
  const w=E(k,j),s=j===10?w-2.16:-w+1.72
  const rows=[0,4.05,8.1,12.15].flatMap(y=>[[y,y+2.98,2],[y+2.98,y+4.04,1,.58]])
  k.box(j,s,.43,-.47,4.14,16.76,.77,0x215b5c)
  glazing(k,j,s-1.96,s+1.96,rows,{pitch:.95,o:.87,frame:0xadc2bc})
  for(const y of [3.91,7.96,12.01,16.06])k.box(j,0,.73,y,2*w+.18,.17,.55,pale)
  k.box(j,s,.79,-.68,4.18,.8,1.3,0xbebfba)
 }
 const rows=[1.1,5.15,9.2,13.25].map(y=>[-1.88,-.32,y,y+1.84])
 bays(k,9,-2.95,2.95,-.46,16.1,rows,cnueSkin(0xb88477))
 for(let i=0;i<17;i++)k.box(11,-3.47+i*.41,1.52,.12,.043,.96,.043,rail)
 k.box(11,-.18,1.52,-.97,6.99,1.15,.38,0xaba9a3)
 k.box(11,-.18,1.52,1.08,6.99,.064,.067,rail)
 for(const t of [-1,1])for(const y of [.69,.91,1.13])k.box(13,u+t*2.54,1.69,y,1.87,.046,.057,rail)
 for(const j of [10,11])for(const a of [-1.82,-.92,0,.92,1.82]){
  const s=(j===10?E(k,j)-2.16:-E(k,j)+1.72)+a
  k.box(j,s,.97,.01,.049,16.2,.052,0xd0d5c9)
 }
}
// 운동장 건너 체육관과 무용관. 3D에 남은 예전 벽돌 대신 최근 거리뷰의 금속 마감.
designs[7]=k=>{
 k=painted(k)
 k.mass(k.notch(4,-3.24,3.24,1.62),0,11.7,{all:'gray/blank',0:'metal/hall',11:'gray/blank'},{roof:0xdedede,autoRoof:false})
 const j=1,W=E(k,j)
 k.gable(k.p,1,11.91,1.65,0xe2e3e0,.28)
 for(let a=-W+.8;a<W;a+=.98)k.box(j,a,.11,0,.038,11.65,.18,0xa7aaab)
 for(let a=-W+2;a<W;a+=4.35)k.box(j,a,.39,2.8,.64,9.2,1.01,0xd3d6d5)
 for(const a of [-13,19]){
  k.box(j,a,1.32,3.34,8.1,.51,2.72,0x41484e)
  k.door(j,a,.24,{y:.45,w:4.64,h:2.83,canopy:0,main:a===-13,path:6,approach:12})
 }
 for(const a of [-13,19]){
  k.deck(k.rect(1,a-3.23,a+3.23,1.61,.14),.45,0xb5b4b0)
  k.stairs(1,a-3.23,a+3.23,1.61,3,0xa8aaa9)
  k.box(1,a,2.87,.117,6.86,.039,.28,0xe7bb40)
  k.box(1,a+3.14,1.24,.06,.22,1.12,2.19,0xf0eee9)
  k.box(1,a+3.16,2.36,.65,1.68,.86,.085,0x2b5278)
 }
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
   k.box(1,s+u,1.05,3.21,.131,.16,2.12,0x383d42)
   k.box(1,s+u,.37,.02,.37,2.91,.41,0xd1d2cb)
  }
  for(let i=-3;i<=3;i++)k.box(1,s+i*1.22,1.26,3.304,.064,.08,1.74,0x8c9295)
 }
 // 후문 쪽 돌출동. 깊은 문간과 양옆의 세로창, 밝은 금속 상자 차양
 k.open(k.rect(4,-3.22,3.22,.25,-1.59))
 k.door(4,0,-1.52,{main:false,y:.45,w:5.97,h:2.89,path:0,canopy:0,trim:0xb8babb})
 glazing(k,4,-3.19,3.19,[[3.35,4.18,0]],{pitch:1.07,o:-1.45,frame:0x9a9e9f})
 // 아래의 세 창은 차양 뒤로 물리고, 상단 두 창은 두꺼운 백색 벽에 따로 낸다.
 const tile=cnueSkin(0xe3e4e1,false)
 bays(k,4,-3.21,3.21,4.16,7.57,windowRow(-3.09,3.09,3,5.32,1.97,.57),tile,{o:-.28,depth:.39})
 bays(k,4,-3.39,3.39,7.57,11.67,windowRow(-3.16,3.16,2,8.79,1.53,.56),tile,{o:.53,depth:.53})
 k.box(4,0,-.39,7.47,6.81,.16,1.87,0xd0d2d2)
 for(const s of [-1,1]){
  k.box(4,s*3.63,-.27,-.15,1.04,11.82,2.06,0xe2e3df)
  k.box(4,s*7.04,.38,-.15,.96,11.91,1.25,0x9fa4a8)
  const a=s*5.34
  bays(k,4,a-1.24,a+1.24,-.16,11.61,[[a-1.12,a+1.12,.69,3.29],[a-1.12,a+1.12,4.96,7.13],[a-1.12,a+1.12,8.84,10.38]],tile,{depth:.32,o:.48})
 }
 k.box(4,0,.35,3.78,6.45,1.31,3.91,0x646668)
 k.box(4,0,2.34,3.77,6.49,1.32,.16,0x757679)
 for(const s of [-2.54,0,2.54])k.box(4,s,1.13,3.88,1.11,.06,.38,pale)
 k.box(4,0,-1.81,11.68,15.34,.38,4.55,0xd5d7d8)
 k.deck(k.rect(4,-3.71,3.71,2.75,-1.63),.45,0xb8b6b3)
 k.stairs(4,-3.71,3.71,2.75,3,0xb4b2af)
 for(let i=0;i<3;i++)k.box(4,0,3.09+i*.34,.42-i*.15,7.41,.034,.082,0x888985)
 k.ramp(4,8.92,3.71,1.78,.45,1.62)
 k.box(4,0,4.23,.074,7.49,.039,.31,0xe2b237)
 for(let i=0;i<=26;i++){
  const y=.45*i/26
  k.box(4,8.92-.2*i,2.63,-.21,.205,.59+y,.19,0xbfbdbc)
  k.box(4,8.92-.2*i,2.63,y+.34,.039,.62,.039,0x83898b)
 }
 k.brace(4,8.92,.97,3.71,1.42,2.63,.071,0x808689)
 for(const f of [1,7]){
  const l=E(k,f)
  for(let s=-l+2;s<l;s+=4.35){
   k.box(f,s+.52,.18,6.33,.58,3.26,.11,0x374654)
   k.box(f,s+.52,.18,0,.62,6.33,.21,0x92999f)
  }
 }
 land.extra.push(()=>{
  const paths=[k.rect(4,-4.46,9.54,5,-.07),...[-13,19].map(s=>k.rect(1,s-3.68,s+3.68,7,0))]
  const covered=(x,z)=>paths.some(p=>inside(p,x,z))
  clearBeds(covered);land.paved.push(covered)
 })
 for(const [a,b]of [[-26,-21.48],[-1.7,14.49],[23,27]]){
  hedgeLine(k,1,a,b,1.14,.76)
  for(let u=a+1.2;u<b;u+=3.76){
   k.box(1,u,1.32,-.15,.16,1.57,.16,0x65452c,pole)
   k.box(1,u,1.32,1.13,1.94,1.54,1.78,0x365631,ball)
  }
 }
}
designs[8]=k=>{
 // 앞쪽은 낮은 평지붕, 뒤쪽은 파란 회색 박공. 벽은 회색 석재판이다.
 k=painted(k)
 const W=E(k,1),L=E(k,2)*2,rear=k.rect(1,-W,W,-5.4,-L),front=k.rect(1,-W,W,0,-5.4),stone=cnueSkin(0x97979a,false)
 k.mass(front,0,4.1,'gray/blank',{roof:0x8c9092,autoRoof:false})
 k.mass(rear,0,4.95,'gray/blank',{autoRoof:false,cope:null})
 k.gable(rear,1,4.95,1.75,0x829ec1,.35,0xb7babb)
 bays(k,1,-W+.05,W-.05,.08,3.95,[[-6.37,-5.09,1.24,2.63],[-3.93,-2.61,1.24,2.63],[2.61,3.93,1.24,2.63],[5.09,6.37,1.24,2.63]],stone,{div:2})
 for(const [f,a,b] of [[2,-L/2+6,L/2-.4],[0,-L/2+.4,L/2-6]])bays(k,f,a,b,.08,4.8,windowRow(a,b,6,2.6,1.2,.42),stone,{div:2})
 for(const f of [0,1,2])k.box(f,f===1?0:f===2?-L/2+2.7:L/2-2.7,.3,3.85,f===1?W*2+.8:5.7,.42,.7,0x828487)
 // 각진 석재 차양과 그 위의 금속 입체 글자
 k.box(1,0,1.24,2.89,5.57,1.08,2.66,0xb7babc)
 k.box(1,0,2.59,2.94,5.61,.08,.17,0xc0c4c5)
 k.pediment(1,-2.86,2.86,3.94,.75,2.64,1.23,0x9b9c9d)
 for(const s of [-2.61,2.61])k.box(1,s,.78,-.04,.36,3.05,1.72,0x959795)
 for(const j of [0,2]){
  const b=j===2?L/2-3.08:-L/2+3.08
  k.box(j,b,.56,.1,6.19,4.72,.45,0x7b8184)
  k.fins(j,b-3,b+3,39,.14,4.51,.038,.15,.79,0x5e6466)
 }
 k.door(1,0,.35,{w:3.42,h:2.76,path:4.1,canopy:0,approach:10,steps:true,trim:0xa9adaf})
 // 무용관 각 획. 글자 앞면과 뒤의 어두운 받침
 for(const [o,c] of [[2.61,0x655342],[2.68,0xd7b475]]){
  const sign=k.edge(1).sign
  const bar=(x,y,w,h)=>k.box(1,sign*x,o,3.46+y-h/2,w,h,.078,c)
  const ring=(x,y)=>{for(let i=0;i<16;i++){
   const t=Math.PI*i/8,u=t+Math.PI/8
   k.brace(1,sign*(x+.159*Math.cos(t)),3.46+y+.105*Math.sin(t),sign*(x+.159*Math.cos(u)),3.46+y+.105*Math.sin(u),o,.056,c)
  }}
  for(const y of [.04,.31])bar(-.9,y,.51,.065)
  for(const x of [-1.12,-.68])bar(x,.18,.067,.29)
  bar(-.9,-.11,.71,.067);bar(-.9,-.24,.07,.29)
  ring(0,.24);ring(0,-.25)
  for(const x of [-.115,.115])bar(x,.06,.06,.15)
  bar(0,-.024,.71,.063)
  bar(.79,.32,.39,.06);bar(.952,.21,.061,.23);bar(.767,.071,.059,.18)
  bar(.827,-.024,.55,.059);bar(1.125,.11,.063,.56);bar(1.201,.11,.16,.06)
  bar(.69,-.24,.061,.218);bar(.914,-.333,.504,.062)
 }
 for(const s of [-4.78,4.78]){
  k.box(1,s,.91,0,3.98,.24,1.02,0x99948b)
  for(let i=-3;i<=3;i++)k.box(1,s+.54*i,.93,.22,.64,.42,.65,0x4c6436,ball)
 }
 land.extra.push(()=>{
  // 숲 입구 유리 전시대. 내용물과 각인은 식별 불가
  const x=-153.7,z=-91.1,y=level(x,z)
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
 const H=7.2,mint=cnueSkin(0xa5c7bf,false)
 k.mass(k.p,0,H,{all:'white/blank'},{roof:0xd9ded9,autoRoof:false})
 k.p.forEach((_,j)=>{
  const W=E(k,j)
  if(W<2)return
  const n=Math.max(1,Math.round(W*2/3.75)),a=-W+.35,b=W-.35
  const lower=j===3?windowRow(a,b,3,1.31,1.24,.26):j===1?[...windowRow(-20.1,-15.6,1,1.02,2.14,.74),...windowRow(-8.34,20.02,8,1.02,2.14,.74)]:windowRow(a,b,n,j>=4?2.51:1.52,j>=4?.57:1.38,j>=4?.78:.51)
  bays(k,j,-W+.05,W-.05,.1,H-.1,[...lower,...windowRow(a,b,j===3?3:j===1?11:n,j>=4?5.63:4.6,j>=4?.56:1.6,j>=4?.79:j===3?.26:.54)],mint,{div:2})
  k.box(j,0,.52,3.55,W*2+.9,.55,.5,0x7f4338)
  k.box(j,0,.6,6.6,W*2+1.2,.66,.95,0xe3efec)
  roofRail(k,j,-W,W,H+.06)
 })
 for(const [a,b] of windowRow(-8.34,20.02,8,1.02,2.14,.74)){
  k.fins(1,a,b,14,1,2.17,.028,.034,.408,0x3f4346)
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
 for(const j of [3,5,6]){
  const w=E(k,j)
  for(const u of [-w+.61,w-.61])downpipe(k,j,u,7.05,.84,0xcfdcd9)
  for(const [a,b]of windowRow(-w+.35,w-.35,Math.max(1,Math.round(2*w/3.75)),5.63,.56,.79)){
   if(j===3)continue
   k.fins(j,a,b,9,5.63,.56,.023,.038,.428,0x484b48)
  }
 }
 k.box(6,-3.41,.31,.06,1.69,2.29,.27,0x687977)
 k.box(6,-3.41,.87,2.51,2.4,.19,1.83,0xb6b8af)
 land.extra.push(()=>{
  clearBeds((x,z)=>x< -132&&x> -148&&z< -109&&z> -141)
  paving(k.rect(6,-5.45,-1.78,.4,3.29),0xb8b8ad,.158)
 })
 // 창 아래 흰 화단과 노출 배관
 for(const s of [-8.28,5.92,19.51])downpipe(k,1,s,6.55,.89,0xf0f1e8)
 for(const [a,b] of [[-7.81,5.51],[6.48,12.69]]){
  k.box(1,(a+b)/2,.97,.04,b-a,.26,.97,0x725a44)
  for(let x=a+.28;x<b;x+=.64)k.box(1,x,.91,.32,.434,.368,.39,0x64753d,ball)
  for(let x=a;x<=b;x+=.15)k.box(1,x,1.47,.06,.125,.82,.055,0xf2f2eb)
  for(const y of [.24,.58])k.box(1,(a+b)/2,1.42,y,b-a,.064,.083,pale)
 }
 for(const j of [3,5,6]){
  const w=E(k,j),n=j===3?3:Math.round(2*w/3.75)
  k.fins(j,-w+.37,w-.37,n+1,0,6.71,.31,.59,.63,0xd7e1da)
  for(const u of [-w+.88,w-.88]){
   k.box(j,u,.91,.14,.1,6.19,.1,0x4c5551,pole)
   tie(k,j,[u,.91,6.31],[u,1.16,6.81],.109,rail)
  }
 }
 k.box(6,1.85,1.04,3.62,1.32,.77,.64,0xb9bbb2)
 for(const s of [-8.32,5.92,13.05]){
  for(const a of [s,s+.33]){
   k.box(1,a,.61,.18,.087,1.97,.087,pale,pole)
   tie(k,1,[a,.61,2.15],[a-.24,.68,2.33],.091,pale)
   k.box(1,a-.25,.52,2.33,.106,.11,.41,pale)
   for(const y of [.41,1.64,2.04])k.box(1,a,.61,y,.14,.081,.14,rail,pole)
  }
 }
 for(let i=0;i<26;i++){
  const a=-7.63+.76*i
  k.box(1,a,1.08,.55+.055*Math.sin(i),.16,.16,.14,i%2?0xe3d0be:0xa84352,ball)
  if(i%5===0)k.louvers(1,a-.32,a+.32,.54,.29,.066,.43,0x646b67)
 }
 for(let i=0;i<3;i++){
  const s=-6+7*i
  k.box(1,s,1.91,.127,.77,.043,.42,0x363c3a)
  for(let m=-5;m<=5;m++)k.box(1,s+m*.068,1.91,.171,.031,.019,.43,rail)
 }
}
designs[10]=k=>{
 k=painted(k)
 k.mass(k.p,0,11.7,{all:'cnSupport/slit/3.9',0:'cnSupport/grid/3.9',3:'stone/band',5:'cnSupport/blank',6:'cnSupport/grid/3.9'},{roof:0x925e50,autoRoof:false})
 bays(k,6,-6.9,-2.87,.02,12.28,[[-5.86,-4.18,.38,11.85]],cnueSkin(0x422c28),{div:1,o:.93,depth:.77})
 k.box(6,-4.99,.58,12.28,4.24,.18,1.31,0x736b63)
 k.porch(6,1,0,{w:7.2,d:4.92,h:3.7,t:.93,color:pale,posts:rail})
 k.box(6,1,4.982,3.69,7.21,.95,.15,0x24365c)
 k.frame(6,-2.57,4.57,3.73,.87,.035,.04,5.076,0xc4c6c4)
 letters(k,6,1,5.121,4.09,'학생지원센터',.49,1.02,0xe3decc)
 k.door(6,1,0,{w:4.4,h:3.1,path:6.6,canopy:0,approach:13})
 for(let a=-14;a<14;a+=4.3)k.box(0,a,.2,0,.24,11.7,.44,0x51413c)
 // 흰 지붕 부속동과 적갈색 주동의 경계
 k.mass(k.rect(3,-8.63,8.63,.04,-14.13),11.7,12.02,'stone/blank',{roof:0xe4e3db,autoRoof:false})
 for(const s of [-8.46,8.46])k.box(3,s,-7,12.02,.29,.32,14.2,0xd0cfc9)
 for(const s of [-10,-7,5,8])k.box(0,s,-3.41,11.78,1.84,.73,1.58,0xaca9a2)
 land.extra.push(()=>{
  paving([[-43,120],[-35,110],[-31,114],[-37,125],[-44,127]],0xc4bfb5)
  paving([[-52,115],[-42,105],[-32,111],[-41,127],[-45,126]],0xb4ae9f,.183)
 })
 // 서쪽 벽돌 기둥 사이로 물러난 녹색 유리
 glazing(k,6,-5.85,-4.19,[[.37,4.04,2],[4.04,8.2,2],[8.2,11.84,2]],{o:.33,pitch:.81,frame:0x486659})
 for(const u of [-6.39,-3.57])k.box(6,u,.71,.03,.74,12.24,1.41,0x453631)
 for(const y of [4.4,8.16])k.box(6,1.32,.4,y,8.83,.21,.96,0x644f46)
 for(const face of [0]){
  const l=E(k,face)-.32
  bays(k,face,-l,l,.25,11.51,[1.13,4.98,8.87].flatMap(h=>windowRow(-l,l,8,h,1.74,.58)),cnueSkin(0x493b37))
 }
 // 학생회관 쪽 벽돌 아치 뒤로 유리를 물리고 통로 폭을 둔다.
 const w=E(k,5)-.19
 bays(k,5,-w,w,7.83,11.65,windowRow(-w,w,8,8.86,1.8,.57),cnueSkin(0x493b37))
 bays(k,5,-w,6.19,.12,7.82,[1.16,5].flatMap(y=>windowRow(-w,5.99,6,y,1.86,.53)),cnueSkin(0x523c35))
 glazing(k,5,6.16,w,[[.14,3.26,0],[4.12,7.49,2]],{o:.09,pitch:1.68,frame:0x948f89,shade:.61})
 k.arcade(5,6.04,w,2,7.97,1.01,1.94,0x4b352f,{pier:.74,head:.69,flat:1.02})
 k.box(5,11.43,1.24,7.67,10.87,.36,2.54,0x4c362e)
 k.box(5,11.43,1.25,-.29,10.88,.42,2.6,0xada497)
 k.box(5,11.43,1.22,3.38,10.82,.95,2.41,0xdddcd6)
 k.box(5,11.45,1.21,7.96,10.88,.96,2.58,0x503632)
 letters(k,5,10.25,2.57,8.44,'학생지원센터',.76,1.74,0xb28b4e)
 k.arcade(5,2.21,5.94,1,3.21,.32,.54,0x513831,{pier:.71,head:.51,flat:1,y:4.43})
 glazing(k,5,2.91,5.22,[[4.46,5.83,0],[5.83,7.23,2]],{o:.425,pitch:.79,frame:0xf3f0e9})
 for(const [a,b,y,t] of windowRow(-w,w,8,8.86,1.8,.57))trimWindow(k,5,a,b,y,t,.51,0xe6e5e3)
 for(const y of [1.16,5])for(const [a,b] of windowRow(-w,5.99,6,y,1.86,.53))trimWindow(k,5,a,b,y,y+1.86,.51)
 hedgeLine(k,5,-16,4.89,1.26,.93)
 land.extra.push(()=>{
  const q=k.edge(5).at
  paving(k.rect(5,-16.4,16.83,5.66,.24),0xbc956f,.18)
  paving(k.rect(5,6,13.9,12.21,4.92),0xb69b80,.19)
  seams(Array.from({length:18},(_,i)=>[q(-15+i*1.17,.73),q(-15+i*1.17,5.64)]),.036,.193,0x916853)
  for(const s of [-12,-4,4,14.92])pine(...q(s,4.52),5.44,s)
  for(const s of [-13.4,-9.1,-5.2,.21,4.44,15]){
   const [x,z]=q(s,7.76)
   if(!onLane(x,z,-1,.7))bushes.push([x,z,.95,1.61,0x67763c])
  }
 })
}
// 학생회관은 낮은 식당동 사이에 벽돌 아케이드가 들어선다.
designs[15]=k=>{
 k=painted(k)
 const p=k.pick(2,3,4,9,10,11)
 k.mass(k.pick(0,1,2,3,11),0,4.35,{all:'cnUnion/blank',0:'smoke/cw',1:'cnUnion/blank'},{roof:0x78826c,autoRoof:false})
 k.mass(k.pick(4,5,6,7,8),0,5.55,'cnUnion/low/5.5',{roof:0x6e7e6a,autoRoof:false})
 k.mass(p,0,12.1,{all:'cnUnion/grid/4',1:'cnUnion/blank'},{roof:0x788770,autoRoof:false})
 k.arcade(3,-14,14,6,12.24,1.39,1.29,0x513738,{pier:.67,head:.72,flat:.49})
 // 목련관 방면 낮은 식당동의 넓은 아치 창과 벽돌 창대
 const side=E(k,6)
 k.arcade(6,-side,side,4,4.47,.49,.64,0x513736,{pier:.65,head:.62,flat:.32})
 for(let i=0;i<4;i++){
  const u=(i-1.5)*(2*side-.65)/4
  glazing(k,6,u-2.45,u+2.45,[[.91,2.55,0],[2.55,3.89,0]],{o:.35,pitch:1.13,frame:0x524843})
 }
 k.box(6,0,.54,0,side*2,1.03,.71,0x643e38)
 k.box(6,0,.72,.95,side*2,.13,.53,0xb2a995)
 k.box(6,0,.44,4.38,side*2,1.18,.94,0x573a39)
 for(const u of [-side+.21,side-.21])k.box(6,u,.41,0,.42,4.49,.95,0x583a38)
 // 현관 오른쪽, 보행 충돌 높이를 난간 아래의 경사판과 함께 변화시킨다.
 const f=k.edge(3),ramp=k.rect(3,-11.2,-3.34,3.48,1.88)
 const [X,Z]=f.at(-3.34,1)
 const low=level(...f.at(-11.2,2.68))-k.y0+.18
 const top=t=>lerp(.45,low,t)
 for(let i=0;i<32;i++){
  const u=-3.34-7.86*(i+.5)/32,y=top((i+.5)/32)
  k.box(3,u,2.68,y-.43,.25,.43,1.63,0xb6b2a9)
 }
 for(const h of [.52,.94]){
  k.brace(3,-3.34,.45+h,-11.2,low+h,3.48,.055,rail)
  for(let i=0;i<=6;i++)k.box(3,-3.34-i*1.31,3.48,top(i/6),.053,h,.053,rail,pole)
 }
 platforms.push((x,z)=>inside(ramp,x,z)?k.y0+top(((x-X)*Math.cos(f.r)-(z-Z)*Math.sin(f.r))/(-7.86)):undefined)
 k.arcade(0,-5.1,5.1,3,4.45,.43,.36,0x584041,{flat:.3,head:.55,pier:.52})
 const sideWindows=windowRow(-4.62,4.62,3,1.06,2.07,.68)
 bays(k,1,-4.72,4.72,.07,4.34,sideWindows,cnueSkin(0x553831))
 for(const [a,b,y,t]of sideWindows)trimWindow(k,1,a,b,y,t,.51,0xe3e3db)
 k.arcade(2,-1.31,1.31,1,12.13,.58,.14,0x563937,{pier:.38,head:.75,flat:1.09})

 k.mass(k.rect(3,-6,2,-9,-15),12.1,14.7,'gray/blank',{roof:0x7c896e,autoRoof:false})
 k.deck(k.rect(3,-12.55,-3.34,1.82,.13),.45,0x9f9281)
 k.deck(k.rect(3,-3.34,12.55,2.21,.13),.45,0x9f9281)
 // 경사로가 닿는 참 전체를 문턱과 같은 높이로 연장한다.
 k.deck(k.rect(3,-3.34,-1.61,3.51,2.21),.45,0x9f9281)
 k.stairs(3,-3.34,-1.61,3.51,3,0xb5afa2)
 k.stairs(3,-1.61,11.82,2.21,3,0xb5afa2)
 k.door(3,-2.28,.15,{y:.45,w:3.42,h:2.68,path:0,canopy:0,approach:14})
 letters(k,3,-2.28,.61,3.79,'학생회관',.48,1.01,0xac8852)
 k.deck(k.rect(3,2.18,3.36,3.48,1.89),.45,0xb6b2a9)
 land.extra.push(()=>paving(k.rect(3,-14,14,8.9,.25),0x86827d,.148))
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
 const pitch=(28-.67)/6
 for(let i=0;i<6;i++){
  const x=(i-2.5)*pitch
  for(const y of [.51,4.84,8.86]){
   if(i===2&&y<4)continue
   const h=y<4?2.72:2.11
   glazing(k,3,x-1.83,x+1.83,[[y,y+h*.77,0],[y+h*.77,y+h,0]],{o:.23,pitch:1.22,frame:0x999995})
   k.box(3,x,.36,y-.08,3.75,.11,.38,0xc2b5a6)
  }
 }
 for(const j of [0]){
  const w=E(k,j)
  for(let i=-1;i<=1;i++){
   const s=i*2*w/3
   k.box(j,s,.48,.93,w*.54,.115,.47,0xd5ccbd)
   k.box(j,s,.39,2.01,w*.54,.079,.12,0x44342f)
   k.box(j,s,.36,1,.071,2.45,.14,0x453232)
  }
 }
 for(const a of [-12.07,12.08])downpipe(k,3,a,11.93,1.56,0x594339)
 // 낮은 입구의 원호 차양과 반대쪽 위창
 const e=k.edge(5)
 k.door(5,1.86,.31,{main:false,w:3.81,h:2.79,path:0,canopy:0,trim:0x9c9b95})
 const porch=Array.from({length:25},(_,i)=>e.at(1.86-3.79*Math.cos(Math.PI*i/24),.08+2.88*Math.sin(Math.PI*i/24)))
 k.mass(porch,3.05,3.61,'white/blank',{roof:0xd8dbd9,cope:null,autoRoof:false})
 for(let i=0;i<24;i++){
  const [x,z]=porch[i],[u,v]=porch[i+1]
  beam([x,k.y0+3.58,z],[u,k.y0+3.58,v],.1,0xf1f1ee,.11)
 }
 // 가로창 위쪽의 돌출 금속벽과 카페 표지
 k.box(1,0,.02,4.34,9.49,7.2,.62,0x513739)
 k.box(1,-2.93,.69,4.21,2.74,8.03,1.62,0x434950)
 glazing(k,1,-.84,2.74,[[8.42,9.44,0]],{pitch:1.24,o:.49,frame:0xe0dfd9})
 trimWindow(k,1,-.84,2.74,8.42,9.44,.61)
 k.box(3,-12.72,2.42,4.03,1.81,1.54,.16,0xe6e0d1)
 letters(k,3,-12.72,2.54,4.87,'CAFE',.313,.395,0x332a26)
 // 경사로 양쪽 흰 턱과 장애인 표지
 for(const o of [1.91,3.51])for(let i=0;i<32;i++){
  const s=-3.34-(i+.5)*7.86/32,h=top((i+.5)/32)
  k.box(3,s,o,h-.29,.249,.78,.138,0xe6e3d9)
 }
 k.box(1,4.04,.66,1.4,1.31,.81,.09,0x294b85)
 land.extra.push(()=>{
  const at=k.edge(1).at,q=(a,b)=>at(2.24+a,3.11+b)
  const paint=[]
  const line=coords=>{
   for(let i=1;i<coords.length;i++)paint.push([q(...coords[i-1]),q(...coords[i])])
  }
  line([[-1.56,-2.38],[1.51,-2.38],[1.51,2.44],[-1.56,2.44],[-1.56,-2.38]])
  for(let v=-2;v<2.1;v+=.67)line([[1.51,v-.36],[2.43,v+.22]])
  line([[2.43,-2.37],[2.43,2.44]])
  line([[-.27,-.58],[-.1,.03],[.6,.06],[.77,.61],[.96,.54]])
  line(Array.from({length:21},(_,i)=>[-.21+.49*Math.cos(i*.213),.3+.49*Math.sin(i*.213)]))
  seams(paint,.103,.229,0xf4eee1)
  const [x,z]=q(-.29,-.8)
  part(x,level(x,z)+.228,z,.27,.021,.27,pale,0,pole)
 })
 // 식당동 앞 타일 단과 녹색 반원 지붕 자전거 보관대
 k.deck(k.rect(5,-5.95,5.96,3.08,.15),.21,0xbeb8ac)
 for(let a=-5.81;a<5.96;a+=.51)k.box(5,a,1.61,.212,.014,.014,2.92,0x89817a)
 for(let d=.18;d<3.08;d+=.51)k.box(5,.005,d,.213,11.89,.014,.015,0x89817a)
 k.box(5,-3.94,3.06,.12,4.38,.38,.38,0x895547)
 for(let i=0;i<18;i++){
  const angle=(i+.5)*Math.PI/18,d=4.57+1.14*Math.cos(angle)
  k.box(5,-3.95,d,1.48+.83*Math.sin(angle),4.71,.075,.211,0x35584c,glassBox)
 }
 for(const a of [-6.19,-1.74])for(const o of [3.51,5.63])k.box(5,a,o,.01,.072,1.57,.071,rail)
 for(let a=-6;a<-1.76;a+=.58)k.box(5,a,4.53,.12,.047,.62,1.36,rail)
 for(const s of [4.25,6.38,8.51]){
  k.box(3,s,-12.7,12.11,1.79,1.15,2.05,0xc7c6be)
  k.box(3,s,-12.7,13.26,1.25,.08,1.25,0x6a6b69,pole)
 }
 land.extra.push(()=>{
  const path=k.rect(5,-1.31,5.14,5.62,0)
  const covers=(x,z)=>inside(path,x,z)
  clearBeds(covers);land.paved.push(covers)
  paving(k.rect(5,-.37,4.12,4.27,0),0xaca699,.154)
 })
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
 // 계단실 옆 하부를 앞뒤로 관통시킨다. 포장 밖 경사면은 원래 높이를 유지한다.
 const back=k.edge(5).at,west=[back(-.8),q(10.8,0)],east=[back(3.83),q(5.04,0)]
 const rearWall='cnComputer/blank'
 k.mass([...low.slice(0,6),...west],0,3.53,{all:rearWall,4:'silver/blank'},{autoRoof:false,cope:null})
 k.mass([east[0],...low.slice(6),east[1]],0,3.53,{all:rearWall,3:'cnComputer/grid/4.08'},{autoRoof:false,cope:null})
 k.mass(low,3.53,8.16,{all:rearWall,4:'silver/blank',5:'cnComputer/bays/4.08',8:'cnComputer/grid/4.08'},{autoRoof:false,cope:null})
 const passage=[back(-.8,1),back(3.83,1),q(5.04,1.1),q(10.8,1.8)]
 k.open(passage)
 land.extra.push(()=>{
  clearBeds((x,z)=>inside(passage,x,z))
  paving(passage,0x8a8781,.124)
  land.paved.push((x,z)=>inside(passage,x,z))
 })
 for(const v of [2,6,10,14,18])k.box(5,1.52,-v,3.43,.26,.1,1.32,0xe2e1cf)
 for(const y of [2.58,3.52])k.box(5,8.4,.17,y,9.25,.14,.34,cap)
 glazing(k,5,4.63,10.56,[[2.72,3.51,0]],{pitch:1.18,o:.15,frame:cap})
 for(const a of [5.09,5.87]){
  k.box(5,a,.13,.03,.766,2.55,.25,0xd2ccac)
  k.box(5,a,.28,1.19,.12,.08,.08,0x757572)
 }
 for(const a of [-1.21,4.09,10.95])downpipe(k,5,a,16.54,.42,0x917560)

 k.mass(wing,8.16,H,{all:'cnComputer/blank',4:'wtile/blank',5:'cnComputer/bays/4.05',8:'cnComputer/grid/4.05'},{autoRoof:false,roof:0xd6d6d0,cope:0xc8c8c0})
 // 가는 두 줄씩 이어지는 흰 띠와 각 창 위의 어두운 금속 차양.
 const upper=[4.72,8.38,12.04]
 for(const [face,a,b,n] of [[11,-1.92,20.06,10],[10,-9.86,9.85,8],[9,-5.65,5.65,2]]){
  const holes=upper.flatMap(h=>windowRow(a,b,n,h,2.06,face===9?.208:.61))
  if(face===11){
   const windows=windowRow(-1.86,4.82,3,1.13,2.15,.82)
   bays(k,face,a,4.96,.05,3.54,windows,brick)
   bays(k,face,10.89,b,.05,3.54,[],brick)
  }
  bays(k,face,a,b,face===11?3.54:.05,H,holes,brick,{hood:false,div:face===9?1:2})
  for(const y of [3.77,4.62,6.84,8.28,10.5,11.94,14.16,H-.06]){
   k.box(face,(a+b)/2,.45,y,b-a+.21,.175,.21,0xf4f2eb,plain)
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
  k.box(10,s,.42,-1.92,4.53,4.73,.13,0x444a48)
  k.louvers(10,s-2.23,s+2.23,-1.89,4.69,.21,.52,0x9eaaa7)
  k.frame(10,s-2.32,s+2.32,-1.94,4.81,.093,.18,.6,0x777d76)
 }
 for(const s of [-8.42,-3.55,2.06,7.63])downpipe(k,10,s,14.53,.59)
 for(const s of [2.5,11.34,15.74])downpipe(k,11,s,14.48,.61)
 k.box(9,-4.78,.64,0,1.58,17.45,1.12,0x9f6b58)
 k.box(9,-4.78,.64,17.44,1.78,.14,1.31,cap)
 for(const y of [4.62,6.84,8.28,10.5,11.94,14.16])k.box(9,-4.78,1.19,y,1.6,.126,.12,cap)
 // 서쪽 은색 곡면은 2층까지만 올라오고 상부 벽돌동이 뒤에서 걸친다.
 k.drum([157.45,-153.71],5.86,5.67,0,6.41,'metal/blank',{roof:0x899693,sides:42,autoRoof:false})
 for(let i=0;i<=33;i++){
  const a=.15+i*.113,x=157.45+5.89*Math.cos(a),z=-153.71+5.69*Math.sin(a)
  k.part(x,z,.1,.065,6.34,.069,0xafbcbf,-a)
  for(const y of [.42,6.34])k.part(x,z,y,.26,.12,.704,0x969e9f,-a)
 }
 // 서쪽 외부 계단. 층마다 반대 방향으로 올라가는 두 경간.
 for(let i=0;i<4;i++){
  const y=i*4.04
  k.box(4,4.1,1.1,y,6.84,.32,2.39,0xf0efe9,plain)
  for(const h of [.51,1.04])k.box(4,4.1,2.18,y+h,6.84,.055,.054,rail)
  k.fins(4,.74,7.46,9,y,.99,.05,.05,2.18,rail)
  if(i===3)break
  for(const leg of [0,1]){
   const dir=leg?-1:1,b=y+leg*2.02
   k.brace(4,4.1-dir*2.42,b,4.1+dir*2.42,b+2.02,.55+leg*1.04,.26,cap)
   k.brace(4,4.1-dir*2.42,b+.25,4.1+dir*2.42,b+2.27,1.07+leg*1.04,.55,0xf0efe9)
   k.brace(4,4.1-dir*2.42,b+.96,4.1+dir*2.42,b+2.98,1.05+leg*1.04,.06,rail)
   for(let q=0;q<13;q++)k.box(4,4.1+dir*(q-6)*.376,.57+leg*1.05,b+q*.155,.396,.17,1.02,0xb4ada4)
  }
  k.box(4,7.05,1.09,y+1.93,1.14,.23,2.15,cap)
 }
 glazing(k,6,-2.61,2.58,[[0,4],[4,8],[8,12],[12,16.54]].map(([a,b])=>[a,b,0]),{o:.22,pitch:1.27,floors:[0,4,8,12]})
 k.box(4,-4,.38,0,7.7,17.85,.62,0xe1e1d9)
 for(const y of [4.04,8.08,12.12]){
  glazing(k,4,-6.92,-1.08,[[y,y+2.63,2]],{pitch:1.21,o:y>11?1.55:.87,frame:0xb9c8ca})
  if(y>11)k.frame(4,-7.92,-.08,y-.13,3.64,.54,2.15,1.17,0xeeeeed)
  k.box(4,-4,y>11?1.1:.76,y+2.63,7.61,1.41,y>11?1.66:.27,0xe0e2dc,plain)
 }
 for(const a of [.76,7.45])k.box(4,a,2.16,0,.39,12.52,.41,0xecebe6,plain)
 k.box(4,-4,1.24,11.87,8.25,.42,2.87,cap)
 // 입구 앞의 세로 콘크리트 날개와 일곱 칸 유리 스크린
 const x0=-9.86,x1=-2.02,s=-5.97
 k.box(j,-1.96,.91,0,.38,17.84,2.15,0xc2c3be)
 const rows=Array.from({length:18},(_,i)=>[4.03+i*.695,4.03+(i+1)*.695,2,.88+.07*Math.cos(i*.37)])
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
    if(m%3!==0)k.box(j,u,o-.023,crown-.145,.612,.39+.137*v,.49,i%3?0x627834:0x50662d,ball)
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
  for(const [a,o,h] of [[1,7.1,7.34],[4.1,7,8.6],[10.68,8.1,6.9],[-15.8,13.4,4.8]])pine(...q(a,o),h,a)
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
 for(const s of [-6.6,-3.81,-1.02,1.77]){
  k.box(8,s,-9.11,H+.04,2.1,1.28,2.24,0xc0c3bc)
  k.box(8,s,-9.11,H+1.32,1.48,.067,1.48,0x626c6d,pole)
 }
}
designs[12]=k=>{
 k=painted(k)
 const H=12.4
 k.mass(k.p,0,H,{all:'cnMusic/band/4.2',0:'cnMusic/blank',1:'cnMusic/blank',7:'cnMusic/blank',8:'cnMusic/band/4.2'},{roof:0x80987d,autoRoof:false})
 for(const j of [1,5,8]){
  const W=E(k,j)
  if(j===5)piers(k,j,6.3,.8,.85,H,0x765248)
  else if(j===8)for(const a of [-5.6,.7,7,13.3,19.4])k.box(8,a,.58,0,.48,H,.61,0x765248)
  if(j===5)bands(k,j,-W,W,4.2,12.6,4.2,.58,0xd9d7d1,.32)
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
 // 서남쪽 두 벽이 만나는 모서리를 따라 휘어지는 벽돌과 하나의 흰 원주
 const corner=k.p[7],a=gateFrame(...corner,-.46)
 a.put(0,0,0,2.35,11.87,2.35,0x7f5348,pole)
 a.put(0,0,11.63,2.91,.33,2.91,0xe3dfd4,pole)
 a.put(0,0,11.96,2.86,.77,2.86,0x8d6256,pole)
 a.put(0,0,12.71,3.15,.23,3.15,0xdadbd4,pole)
 a.put(0,2.18,0,.83,10.29+k.y0-a.y0,.83,0xecebe5,pole)
 a.put(0,2.18,10.16+k.y0-a.y0,1.01,.31,1.01,pale,pole)
 for(const [j,side]of [[6,1],[7,-1]]){
  const w=E(k,j)
  k.box(j,0,.53,11.67,2*w,.33,1.21,0xdddcd8)
  k.box(j,0,.47,12,2*w,.72,1.11,0x886056)
  k.box(j,0,.52,12.72,2*w,.19,1.29,0xe7e4db)
  let prev
  for(let i=0;i<=24;i++){
   const t=i*Math.PI/24,dist=(j===6?3.71:2.74)*(1-Math.cos(t))
   const [x,z]=k.edge(j).at(side*(w-dist),1.06)
   const [b,c]=a.at(0,2.18),q=Math.min(1,i/7)
   const v=[lerp(b,x,q),k.y0+10.29+1.56*Math.sin(t),lerp(c,z,q)]
   if(prev)beam(prev,v,.44,0xf2f1eb,.55)
   prev=v
  }
 }
 bays(k,6,-6.37,6.39,.1,11.63,[1,5.1,9.11].flatMap(y=>[[-5.24,-2.01,y,y+1.86]]),cnueSkin(0x804f43))
 for(const h of [1.1,5.17,9.27])glazing(k,7,1.63,3.91,[[h,h+1.84,0]],{o:.42,pitch:1.22,frame:0x7c7770})
 fireStair(k,0,3,4.17,7)
 // 현관에서 3번 차도까지의 계단과 47번 차도 쪽 긴 돌계단은 차도를 남기고 나눈다.
 const e=k.edge(8),center=-13.2,at=(d,u=0)=>e.at(center+u,d)
 const floor=level(...at(2.9))-k.y0+.75
 k.door(8,center,.58,{y:floor,w:5.73,h:3.09,path:0,canopy:0,approach:28})
 const landing=k.rect(8,center-4.3,center+4.3,2.95,.41)
 k.box(8,center,1.65,floor-1.42,8.61,1.42,2.61,0xb8b3a9)
 platforms.push((x,z)=>inside(landing,x,z)?k.y0+floor:undefined)
 k.box(8,center,2.65,floor+3.46,12.73,.72,4.82,0xc6b69e)
 k.box(8,center,5.08,floor+4.14,12.86,.09,.19,0xe8dbc8)
 for(const a of [-5.84,5.84])k.box(8,center+a,4.28,floor-1.39,.4,4.87,.43,0xbbb2a4)
 const flight=(start,end,high,width)=>{
  const foot=Math.min(...[-.44,0,.44].map(u=>level(...at(end,u*width))))-k.y0+.08,n=Math.ceil((high-foot)/.148),rise=(high-foot)/n,tread=(end-start)/n
  const [X,Z]=at(start)
  for(let i=0;i<n;i++){
   const v=start+(i+.5)*tread,y=high-i*rise
   const base=Math.min(y-.32,...[-1,1].map(t=>level(...at(v,t*width/2))-k.y0-.28))
   k.box(8,center,v,base,width,y-base,tread+.008,i%2?0xbcb6a9:0xb5afa4)
   k.box(8,center,v+tread/2-.047,y-.017,width,.019,.068,0x868077)
   for(const u of [-1,1])k.box(8,center+u*width/2,v,base,.32,y-base+.24,tread+.011,0xaaa79c)
  }
  platforms.push((x,z)=>{
   const d=((x-X)*Math.sin(e.r)+(z-Z)*Math.cos(e.r))*e.sign
   if(d>=0&&d<end-start&&Math.abs((x-X)*Math.cos(e.r)-(z-Z)*Math.sin(e.r))<width/2)return k.y0+high-Math.floor(d/tread)*rise
  })
 }
 flight(2.93,7.69,floor,7.26)
 flight(14.34,29.62,level(...at(14.34))-k.y0+.19,5.72)
 land.extra.push(()=>{
  const walk=k.rect(8,-16.33,-10.07,30.36,.28)
  clearBeds((x,z)=>inside(walk,x,z));land.paved.push((x,z)=>inside(walk,x,z))
  for(const v of [7.84,13.89,30.01])paving(k.rect(8,-16.35,-10.05,v+.56,v-.54),0xbab4a8,.141)
  for(const side of [-1,1])for(const v of [15.4,19.5,24.2,28.44])pine(...at(v,side*(4.49+.35*Math.sin(v))),7.63+Math.cos(v),v*side)
  const q=k.edge(8).at
  bed(q(-.6,5),q(13.6,5),2.65)
  paving(k.rect(1,-17.8,17.8,3.25,.36),0x696968,.148)
 })
 k.box(8,5.92,.95,-2.72,26.11,2.93,1.34,0xbbb9ae)
 hedgeLine(k,8,-6.3,18.76,1.39,1.06,.79)
 for(let i=-6;i<19;i++)k.box(8,i,1.82,level(...e.at(i,1.82))-k.y0-.23,1.01,.53,.21,0xdddad2)
 // 음악관 유리 중앙홀의 수평 띠와 강의실 창, 옆 계단의 장방형 손스침
 const transoms=[[floor+4.22,4.39,2]]
 for(const h of [4.4,8.38])transoms.push([h,h+2.87,2],[h+2.87,h+3.74,1,.57])
 glazing(k,8,-19.6,-6.4,transoms,{pitch:1.21,o:1.04,frame:0x3a515e})
 bays(k,8,-5.6,19.59,.15,11.9,[1.07,5.1,9.2].flatMap(h=>windowRow(-5.4,19.4,8,h,2.12,.94)),cnueSkin(0x845d50),{div:2,hood:false})
 for(const y of [0,4.17,8.34]){
  for(const h of [.66,1.11])k.box(0,0,2.11,y+h,7.03,.045,.059,rail)
  k.fins(0,-3.46,3.46,9,y+.12,1,.048,.05,2.11,rail)
 }
 for(const a of [-2.4,10.1,19.17])downpipe(k,8,a,11.9,.68)
 // 동쪽 날개 위 두 무리의 집광판. 옥탑과 배수로는 비운다.
 for(const d of [3.1,6.24,12.1,15.24])solar(k,8,H+.31,6,3.5,d,7.18)
 const w=E(k,1)-.17
 bays(k,1,-w,w,.31,11.93,[1.21,5.33,9.57].flatMap(y=>windowRow(-w,w,11,y,1.76,.62)),cnueSkin(0x835648),{div:3})
 for(const y of [1.21,5.33,9.57])for(const [a,b]of windowRow(-w,w,11,y,1.76,.62))trimWindow(k,1,a,b,y,y+1.76,.45,0xe1e1dd)
 for(const y of [1.07,5.1,9.2])for(const [a,b]of windowRow(-5.4,19.4,8,y,2.12,.94))k.box(8,(a+b)/2,.37,y+.51,b-a,.056,.13,rail)
 k.box(1,0,.48,.01,2*w,.51,1.12,0xa6a49b)
 for(const s of [-14.62,-4.88,4.88,14.62])downpipe(k,1,s,12.01,.88,0xb6b7af)
 for(const s of [-13,-11.3,-3.12,6.36,8.12,13.27]){
  const ground=level(...k.edge(1).at(s,1.41))-k.y0+.11
  k.box(1,s,1.21,ground,1.62,1.84,1.16,0xd7d7d0)
  k.box(1,s,1.79,ground+1.37,1.31,.18,.09,0x929a9c)
  for(let i=0;i<7;i++)k.box(1,s,1.81,ground+.18+i*.126,1.24,.064,.04,0x777d7b)
 }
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
 k=painted(k)
 const W=E(k,3)
 k.mass(k.p,0,8.2,{all:'cnLab/blank',0:'cnLab/blank',2:'cnLab/blank'},{roof:0xe9ece8,autoRoof:false,cope:null})
 for(const j of [1,3]){
  // 14개 창 사이의 흰 원기둥. 현관 안쪽 두 기둥은 포치와 겹치지 않게 뺀다.
  const posts=Array.from({length:15},(_,i)=>-W+.28+i*(2*W-.56)/14)
  k.columns(j,posts.filter(u=>j!==3||Math.abs(u)>3.9),.49,0,7.88,.68,0xf1eee5)
  k.box(j,0,.26,7.8,W*2+1.3,.39,1.14,0xe7e5d9)
  k.box(j,0,.14,3.93,W*2,.12,.29,0x966751)
  for(const y of [7.9,8.03,8.16])k.box(j,0,1.01-(y-7.9)*1.42,y,2*W+.96,.092,.22,0x476752)
 }
 // 네 변만 초록 기와 띠이고 가운데는 흰 평지붕이다. 띠의 폭과 경사는 추정.
 skirt(k,k.p,7.95,9.24,.87,1.83,0x3f6a55)
 k.mass(k.rect(3,-W+2.2,W-2.2,-2.2,-18.3),8.1,8.8,'cream/blank',{roof:0xe9ece8,autoRoof:false,cope:null})
 // 북쪽 벽선에 붙은 옥탑도 같은 모양이다.
 const loft=k.rect(3,-3.3,8.1,-12.4,-20.3)
 k.mass(loft,8.2,11.5,'cnLab/slit',{roof:0xe9ece8,autoRoof:false,cope:null})
 skirt(k,loft,11.05,12.8,1.1,1.6,0x3f6a55)
 for(let i=0;i<3;i++)for(const v of [-13.6,-16.2])k.box(3,10+i*1.7,v,8.2,1.25,1.5,1.1,0xd3d5d1)
 k.box(1,-8.9,.55,0,1.7,8.5,1.1,0xe7e5dc)
 // 동서 끝벽의 흰 출입구와 북서쪽 컨테이너 두 동
 for(const f of [0,2]){
  for(const u of [-1.7,1.7])k.box(f,u,.2,0,.55,7.8,.45,0xf1eee5)
  k.box(f,0,.75,2.95,3.5,.3,1.5,0xe7e5d9)
  k.box(f,0,.1,.05,2.4,2.5,.14,0x4b5355)
 }
 const store=k.rect(1,-26.3,-14.2,3.1,.9)
 k.mass(store,0,2.87,'metal/blank',{roof:0xd8d7cc,autoRoof:false,cope:null})
 solid.push(['실과관 북서쪽 부속실',0,store,[]])
 for(const u of [-23.16,-17.43]){
  k.box(1,u,3.17,.03,5.36,2.65,.15,0xdedfd9,plain)
  for(let i=0;i<17;i++)k.box(1,u,3.264,.21+.14*i,5.3,.03,.046,i===9?0xcca766:0xaeb1ad,plain)
  k.box(1,u,3.11,2.68,5.73,.22,.69,0xc6c8bd)
 }
 for(const a of [-11,-8,5,14,21]){
  k.box(1,a,.81,.07,1.21,1.12,.69,0xc7cbc7)
  k.louvers(1,a-.45,a+.45,.19,.91,.091,1.18,0x717c7b)
  downpipe(k,1,a-.71,7.77,.56,0xaea89f)
 }
 // 은색 금속 띠를 두른 현관. 어두운 천장과 원기둥, 한 단 높은 바닥
 k.box(3,0,1.88,3.13,10.8,.14,3.5,0x4d4843)
 const steel=(u,o,w,d)=>{
  const [x,z]=k.edge(3).at(u,o),m=new T.Mesh(cube,new T.MeshStandardMaterial({color:0xd3d9dc,metalness:.45,roughness:.36}))
  m.position.set(x,k.y0+3.68,z);m.scale.set(w,.89,d);m.rotation.y=k.edge(3).r;m.castShadow=m.receiveShadow=true;model.add(m)
 }
 steel(0,3.72,11.1,.16);for(const u of [-5.5,5.5])steel(u,1.95,.16,3.62)
 for(const u of [-3.7,0,3.7])k.box(3,u,3.815,3.25,.04,.88,.03,0x8d9496)
 k.columns(3,[-4.6,4.6],3,.0,3.12,.62,0xf1eee5)
 k.deck(k.rect(3,-5.2,5.2,4.3,.1),.3,0xb9b5a9)
 k.stairs(3,-5.2,5.2,4.3,2,0xb9b5a9)
 k.box(3,-6.3,2.6,.35,1.5,1.05,.09,0x2c57a0)
 for(const u of [-6.9,-5.7])k.box(3,u,2.6,0,.08,1.4,.08,0x3d4346)
 k.door(3,0,.1,{w:4.12,y:.3,h:2.72,trim:0xbec4c4,canopy:0,path:0,approach:13})
 land.extra.push(()=>{
  const q=k.edge(3).at
  for(let i=petals.length-1;i>=0;i--){
   const [x,z]=petals[i]
   if(x>89&&x<157&&z< -73&&z> -125&&edgeDistance(k.p,x,z)<7)petals.splice(i,1)
  }
  // 온실 쪽 차도와 같은 높이의 보행 띠. 현관 앞은 선을 끊는다.
  paving(k.rect(3,-6,6,.12,3.8),0xbdbbb3)
  paving(k.rect(3,-27,27,3.8,7.43),0x646569,.097)
  // 돌 경계를 노면 쪽에 두고 관목은 건물 쪽으로 심는다.
  for(const side of [-1,1]){
   const a=side*7.31,b=side*26.2
   const outside=k.rect(3,Math.min(a,b),Math.max(a,b),3.68,.73)
   clearBeds((x,z)=>inside(outside,x,z))
   for(let i=0;i<25;i++){
    const u=lerp(a,b,i/24),[x,z]=q(u,3.53)
    part(x,level(x,z)-.09,z,.797,.37,.17,0xcac4b4,k.edge(3).r)
    for(const d of [1.45,2.51])bushes.push([...q(u,d),.68+.13*Math.sin(i+d),1.23,0x9da968])
   }
  }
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
   const openings=[[u-1.52,u+1.52,5.44,7.35]]
   if(f!==3||Math.abs(u)>4)openings.push([u-1.54,u+1.54,1.02,2.89])
   bays(k,f,u-2.047,u+2.047,f===3&&Math.abs(u)<4?3.91:.15,7.68,openings,cnueSkin(0x855b49),{o:.28,depth:.22,div:3})
   for(const [a,b,y] of openings)k.box(f,u,.31,y-.1,b-a+.12,.13,.45,0xaea799)
   if(f===3&&Math.abs(u)>4){
    k.box(f,u,.34,2.31,3.11,.54,.11,0x537c6e,glassBox)
    k.box(f,u,.41,2.29,3.14,.084,.11,0x395950)
    if(i%3!==2)k.box(f,u-.99,.33,1.02,.94,1.24,.13,0xa4ae9e)
   }
  }
  k.box(f,0,.72,7.72,58.7,.12,1.5,0x8c5a3a)
 }
 // 현관 양옆 고정 유리와 안내대, 북쪽 흰 벽을 타고 옥상으로 오르는 배관
 for(const side of [-1,1]){
  const s=side*3.06
  glazing(k,3,s-.92,s+.92,[[.4,1,1],[1,2.53,0],[2.53,3.07,0]],{pitch:.92,o:.24,frame:0xb8bfc1})
  for(const a of [1.12,2.26,3.33])k.box(3,s,a,.31,.061,.94,.062,0x654c37)
  for(const h of [.53,.87,1.22])k.box(3,s,2.19,h,.079,.072,2.39,0x674930)
  k.box(3,side*5.31,2.31,.1,.47,.52,3.89,0xe9e7e1)
 }
 for(const y of [3.26,3.45,3.92,4.11])k.box(3,0,3.814,y,11.11,.032,.047,0x858d90)
 for(const a of [-9.19,-8.72]){
  k.box(1,a,1.19,.18,.079,6.84,.079,0x968e80,pole)
  tie(k,1,[a,1.19,7.02],[a+.36,1.19,7.42],.086,pale)
  k.box(1,a+.36,1.19,7.42,.076,.87,.076,pale)
 }
 k.box(1,-8.91,1.24,1.34,.96,.78,.32,0x99978f)
 for(let i=0;i<22;i++){
  const pt=t=>[-8.77+.31*Math.cos(t*.286),1.49,.96+.42*Math.sin(t*.286)]
  tie(k,1,pt(i),pt(i+1),.042,0x425f4d)
 }
 k.box(1,-5.68,.85,.76,4.66,.14,.75,0x998b7e)
 k.box(1,-9,1.04,.01,5.71,.27,1.92,0xa7a59e)
}
designs[16]=k=>{
 k=painted(k)
 const W=E(k,0),cut=11.86,p=k.rect(0,-W,cut,-3.2,-20.68),center=(W-cut)/2
 k.mass(p,0,4.1,{all:'cnArt/blank',0:'smoke/cw'},{autoRoof:false,cope:null})
 k.open(k.rect(0,-W,W,.1,-3.2),k.rect(0,cut,W+.2,0,-21))
 for(const d of [-10.28,-20.27])k.columns(0,[12.27,21.44,30.7],d,0,4.1,.93,0x915f47,false)
 // 동쪽 끝은 낮은 벽 위로 보가 드러나는 외부 공간이다.
 const upper=k.notch(2,W-7.1,W-.22,5.32)
 k.mass(upper,4.1,12.4,{all:'cnArt/band/4.15',1:'cnArt/blank',7:'silver/blank'},{roof:0xc5cbc8,soffit:0xa7a39a,autoRoof:false})
 // 1층은 통과할 수 있도록 회색 외곽 틀을 2층 바닥에서 시작한다.
 const trim=0x464b4d
 k.frame(0,-W,W,3.73,8.98,1.26,1.38,.39,trim)
 k.frame(1,-10.35,10.35,3.74,8.97,1.49,1.93,.62,trim)
 for(const j of [0,1]){
  const l=E(k,j)
  for(let u=-l;u<l;u+=.31)for(const h of [3.78,11.46])k.box(j,u,j? .714:1.094,h,.033,1.22,.054,0x52575b)
 }
 for(const u of [-28,28])k.box(0,u,.75,4,3.91,8.57,.72,trim)
 for(const side of [-1,1])for(let i=0;i<12;i++)k.box(0,side*(26.27+i*.305),1.135,4,.031,8.51,.05,0x52575b)
 glazing(k,0,19.7,25.85,[[5,7.81,0],[8.47,11.46,0]],{o:.62,pitch:1.42,frame:0xcfd4d3})
 k.box(0,0,.5,8.12,2*W,.18,.34,0xd6d7d1)
 for(const y of [4.02,8.17])k.box(2,0,.09,y,2*W,.18,.25,0xe3dbcb)
 bays(k,2,-W+.11,W-7.12,4.21,12.18,[5.13,9.23].flatMap(y=>windowRow(-W+.06,W-7.15,14,y,1.83,.61)),cnueSkin(0xb69b82))
 bays(k,2,-11.72,W-.08,.02,4.08,windowRow(W-10.02,W-.31,3,2.88,.77,.94),cnueSkin(0x986f56),{div:2})
 bays(k,2,W-7.12,W-.06,4.08,6.94,[],cnueSkin(0x966447))
 bays(k,3,-10.19,-4.84,.02,6.95,[[-9.96,-5.09,2.88,3.65]],cnueSkin(0x946449),{div:3})
 for(const j of [2,3]){
  const a=j===2?W-5.18:-7.56
  k.box(j,a,.37,3.68,j===2?10.45:5.61,.134,.56,0xe1dfd2)
 }
 for(const u of [W-8.36,W-13.42,W-18.43]){
  k.box(2,u,.57,-.13,.69,12.61,.88,0x97654e)
  downpipe(k,2,u+.14,12.39,1.1,0x433c38)
 }
 // 도로 쪽 금속 끝벽의 두 줄 긴 창과 측창
 const endWall=cnueSkin(0x5b6062,false)
 const holes=[5.48,9.36].flatMap(h=>[[-3.68,5.17,h,h+1.57,[h+1.11]],[5.81,8.42,h,h+1.57,[h+1.11]]])
 bays(k,3,-4.81,10.31,4.14,12.36,holes,endWall,{div:5,o:.44})
 for(let u=-4.78;u<10.31;u+=.46)for(const [y,h] of [[4.18,1.28],[7.08,2.25],[10.97,1.4]])k.box(3,u,.47,y,.037,h,.054,0x404447)
 for(const a of [-9.04,8.87])k.box(1,a,.64,4,2.3,8.23,1.87,trim)
 bays(k,1,-7.96,7.71,4.79,11.66,[[-6.14,-3.34,5.43,10.84,[8.07]]],cnueSkin(0x94654e),{o:.53,div:2})
 for(const a of [-7.66,-6.19,-3.24,7.39])k.box(1,a,.69,4.63,.15,6.91,.43,0x453d37)
 for(let a=-9.87;a<10.28;a+=.39)for(const y of [4.11,10.96])k.box(1,a,1.61,y,.045,1.42,.052,0x373935)
 land.extra.push(()=>{
  const at=k.edge(1).at
  paving(k.rect(1,-9.58,8.86,-1.41,-9.82),0xb5a691,.192)
  ribbon([at(-3.93,5.28),at(-3.93,-10.61)],.31,.237,0xd9aa38,model,false)
 })
 for(const a of [W-7.1,W-.21]){
  k.box(2,a,.02,6.89,.38,5.63,.44,0xf1f0e9)
  k.box(2,a,-2.57,12.13,.41,.46,5.77,0xedece7)
 }
 for(const h of [8.48,12.1])k.box(2,W-3.65,.04,h,7.58,.47,.43,0xf3f2ea)
 for(const s of [-16,-13,-10,6,9,12]){
  k.box(2,s,-3.4,12.4,2.02,1.14,2.3,0xc7c5bd)
  k.box(2,s,-3.4,13.54,1.28,.083,1.28,0x717674,pole)
 }
 for(const u of [-30.7,-21.44,-12.27,10,21.87])downpipe(k,2,u,12.32,.51,0x8b8982)
 k.columns(0,[-27,-19,-11,-4,4,12,20,28],-.5,0,4.1,.48,0xb6b9b6,false)
 k.door(0,center,.04,{w:5.1,path:0,y:1.05,h:2.86,canopy:0,main:false},p)
 k.enter(0,0,0,{path:8,approach:17})
 k.deck(k.rect(0,-4,4,1.32,-3.24),1.05,0xac7765)
 slopeFlight(k,0,0,6.2,1.32,1.05,.34,0xa35240)
 for(const side of [-1,1])slopeFlight(k,0,side*4.58,2.93,1.32,1.05,.34,0xc4bdab)
 k.sign(0,0,.73,4.02,'미술관',.59,'#443d34')
 for(const depth of [3,6.1,9.2,12.3])solar(k,0,12.54,13,3.56,depth)
 k.mass(k.rect(0,-27,-19,-15,-19),12.4,14.8,'white/blank',{roof:0xb2aea5,autoRoof:false})
 land.extra.push(()=>{
  const q=k.edge(0).at
  paving(k.rect(0,cut,W,-.8,-23.9),0x68696b,.158)
  for(let i=0;i<=8;i++){
   const u=12.11+i*2.34
   ribbon([q(u,-20.61),q(u,-15.7)],.106,.185,0xeee9d9,model,false)
  }
  ribbon([q(12.11,-20.61),q(30.83,-20.61)],.117,.185,0xeee9d9,model,false)
  for(const [a,b]of [[-29,-6.05],[6.05,31]])paving(k.rect(0,a,b,10.36,-.8),0xc9bdab,.211)
  for(const du of [-1,1]){
   for(let i=0;i<9;i++){
    const a=du*(4.52+i*2.86)
    ribbon([q(a,.21),q(a,9.99)],.049,.23,0xa99d8b,model,false)
   }
  }
 })
 // 필로티 안쪽 창과 깊게 후퇴한 상층 창
 for(const [a,b,n] of [[-29.78,-6,7],[-5.96,29.78,10]]){
  bays(k,0,a,b,4.38,11.66,[5.32,9.44].flatMap(y=>windowRow(a,b,n,y,y<8?1.56:1.98,y<8?.51:.66)),cnueSkin(0xccb59b),{div:2})
 }
 for(const s of [-29.55,29.55])k.fins(0,s-.77,s+.77,8,4.14,8.01,.057,.24,.91,0x878f94)
 for(const s of [-8,7])glazing(k,0,center+s-4.63,center+s+4.63,[[.48,3.18,0],[3.18,3.93,0]],{o:.29,pitch:1.19,frame:0x566269},p)
}
// 골프연습장의 파란 지붕과 북쪽 그물망
designs[19]=k=>{
 k=painted(k)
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
 // 금속 난간이 달린 옥외 꺾임계단. 계단참 사이에는 빈 공간이 보인다.
 for(let n=0;n<4;n++){
  const y=.31+n*1.95,sign=n%2?1:-1,o=n%2?.71:1.94
  k.box(1,-sign*2.33,1.32,y-.19,1.43,.19,2.58,0xb4b7b5)
  for(let i=0;i<13;i++){
   const s=sign*(-1.69+i*.28)
   k.box(1,s,o,y+i*.15-.125,.29,.132,1.22,0xb5b8b6)
   if(i%2===0)k.box(1,s,o+.57,y+i*.15,.041,1,.041,rail,pole)
  }
  for(const h of [-.19,.53,1])k.brace(1,-sign*1.73,y+h,sign*1.89,y+1.93+h,o+.57,h<0?.19:.055,h<0?0x888987:0xa1a39f)
 }
 k.box(1,2.38,1.3,7.92,1.45,.19,2.61,0xadb2b2)
 k.box(1,0,1.23,8.93,6.62,.25,3.14,0x326396)
 k.box(1,-.98,2.62,-.29,4.63,2.64,.39,0x929392)
 k.box(1,-.98,2.62,2.34,4.63,.16,.55,0xb1b5ae)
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
 // 도로에서 식별되는 동쪽 계단 옆 작은 창과 갈색 석축. 나무 뒤 정면은 기존 추정을 유지한다.
 glazing(k,1,-3.3,-2.56,[[5.16,6.36,0],[8.86,10.06,0]],{o:.17,pitch:.78,frame:0x9ba3a5})
 const e=k.edge(2)
 for(const [a,b] of [[-10.71,-3.04],[3.23,11.21]]){
  for(let i=0;i<10;i++){
   const s=lerp(a,b,(i+.5)/10),[x,z]=e.at(s,3.36)
   if(onLane(x,z,-1,.5))continue
   const y=level(x,z)-k.y0
   for(let m=0;m<6;m++)k.box(2,s,3.36,y-.32+.39*m,(b-a)/10-.016,.38,.65,[0x846348,0x907053,0x765841][(i+m)%3],plain)
   k.box(2,s,3.36,y+2.02,(b-a)/10,.13,.74,0xb6b1a6,plain)
   k.box(2,s,2.98,y+2.06,.83,.91+.27*Math.sin(i*2.4),.76,i%3?0x506734:0x374e2d,ball)
  }
 }
 // 1층 외부 철계단 아래로 내려오는 좁은 단
 k.deck(k.rect(1,1.61,3.09,2.41,.18),.3,0xb2b0a8)
 k.box(1,0,3.31,-.09,.29,12.19,.29,0x2c6545,pole)
 // 계단 진입 단의 양쪽으로 돌아가는 석축과 관목. 통행 폭은 비운다.
 for(const [a,b] of [[-3.37,1.4],[3.27,6.5]]){
  const n=Math.ceil((b-a)/.58)
  for(let i=0;i<n;i++){
   const s=a+(b-a)*(i+.5)/n,[x,z]=k.edge(1).at(s,3.6),y=level(x,z)-k.y0
   if(onLane(x,z,-1,.4))continue
   for(let t=0;t<7;t++)k.box(1,s,3.6,y-.17+t*.27,(b-a)/n-.012,.264,.75,[0x896749,0x805d41,0xa58060][(i+t)%3])
   k.box(1,s,3.6,y+1.7,(b-a)/n,.11,.79,0xae9780)
   k.box(1,s,3.53,y+1.58,.55,.64+.35*Math.cos(i),.78,i%2?0x536932:0x46622d,ball)
  }
 }
 slopeFlight(k,1,2.35,1.48,2.41,.3,.32,0x988e80)
 land.extra.push(()=>{
  for(const s of [-8.42,-5.8,5.42,9.66]){
   const [x,z]=e.at(s,4.71)
   if(!onLane(x,z,-1,.53))pine(x,z,5.89+.71*Math.cos(s),s)
  }
 })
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
  k.gable(p,j,H,1.26,roof,.58,0xd9cdbf)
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
 k.mass(k.notch(3,-1.61,1.61,1.28,lobby),0,3.29,'gray/blank',{autoRoof:false,cope:null})
 k.mass(lobby,3.29,8.1,'gray/blank',{roof:0x728e83,autoRoof:false,round:true})
 k.open(k.rect(3,-1.6,1.6,.61,-1.26,lobby))
 k.door(3,0,-1.21,{main:false,w:2.77,h:2.85,y:.16,trim:0x869489,path:0,canopy:0},lobby)
 k.box(3,0,-.41,3.13,3.32,.14,1.84,0xaaaaa3,plain,lobby)
 for(const [p,j,s]of [[west,0,16],[west,0,-14],[east,1,9]]){
  k.mass(k.rect(j,s-1.96,s+1.96,-1.62,-7.61,p),14.44,17.49,'white/blank',{roof:0xbec2bf,autoRoof:false})
 }
 land.extra.push(()=>{
  const entry=k.rect(3,-2.25,2.25,8,-1.18,lobby)
  paving(entry,0xb1a08f,.16);land.paved.push((x,z)=>inside(entry,x,z));clearBeds((x,z)=>inside(entry,x,z))
 })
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
  for(const [y,h] of [[3.23,2.05],[6.91,1.09]]){
   k.box(j,0,.23,y,w+.27,h,.39,0x54595b,plain,lobby)
   k.box(j,0,.45,y+h-.071,w+.3,.07,.09,0x838989,plain,lobby)
  }
  k.box(j,0,.49,6.91,w+.23,.13,.41,0xe5e7e4,plain,lobby)
  if(j!==3&&w>.8){
   k.box(j,0,.88,-.25,w+.23,1.36,1.79,0xe8e7de,plain,lobby)
   const e=k.edge(j,lobby),[x,z]=e.at(0,1.08)
   dummy.position.set(x,k.y0+2.16,z)
   dummy.rotation.set(-e.sign*Math.atan2(1.48,2.18),e.r,0,'YXZ')
   dummy.scale.set(w+.48,Math.hypot(1.48,2.18),.075)
   dummy.updateMatrix();dummy.rotation.order='XYZ'
   if(!batch.has(glassBox))batch.set(glassBox,[])
   batch.get(glassBox).push([dummy.matrix.clone(),0x719e8f])
   for(const s of [-w/2,0,w/2]){
    const point=(o,y)=>{const [x,z]=k.edge(j,lobby).at(s,o);return [x,k.y0+y,z]}
    beam(point(1.82,1.07),point(.34,3.25),.061,0xd2dad3)
   }
  }
  for(const [y,h] of [[5.28,1.63]]){
   k.box(j,0,.22,y,w+.17,h,.16,0x91b4a4,plain,lobby)
   k.box(j,0,.325,y+h*.68,w+.15,.041,.07,0x475859,plain,lobby)
   k.fins(j,-w/2,0,2,y,h,.071,.125,.36,0x475858,lobby)
  }
 }
 // 곡면 로비 옆 기숙사 벽면 배관과 실외기
 for(const [p,j,s] of [[west,0,14.81],[west,0,7.4],[west,0,-10.1],[east,1,9.73],[east,1,-10.04]]){
  k.box(j,s,.43,.03,1.51,14.31,.32,0x545c64,plain,p)
  for(const a of [s-.84,s-.61])k.box(j,a,.69,.08,.108,13.9,.109,0xc1bbb3,pole,p)
  for(const y of [1.77,4.63,7.49,10.35,13.21]){
   k.box(j,s,.86,y,1.18,.73,.52,0xf0f0ea,plain,p)
   k.box(j,s,.84,y-.09,1.29,.1,.89,0x858887,plain,p)
   for(let i=0;i<6;i++)k.box(j,s,1.14,y+.1+i*.094,.87,.045,.04,0x757a79,plain,p)
  }
 }
}
// 송백관은 서로 높이가 다른 대지에 서 있다. 공용부의 서남쪽을 도로와 나란히 둔다.
const dormCourt=()=>{
 const at=(s,o)=>[150+.61*s-.7924*o,90+.7924*s+.61*o]
 return [at(-34,5),at(35,5),at(35,-9),at(-34,-9)]
}
function tower(k,male){
 k=painted(k)
 const j=male?7:3,side=male?6:2,H=male?38.3:46.8,W=E(k,j),L=E(k,side),n=male?11:15
 const foot=male?7.2:3.95,step=(H-foot)/(n-2),red=0x993747
 k.mass(k.p,0,H,{all:[[foot,'cnDorm/band/3.6'],[H,'cream/grid/3.3']],[side]:[[foot,'cnDorm/grid/3.6'],[H,'white/grid/3.3']],[j]:[[foot+step*2,'cnDorm/grid/3.5'],[H,'white/grid/3.3']]},{roof:0xc4beb5,cope:pale,autoRoof:false})
 for(const f of [j,side]){
  const B=E(k,f)
  k.fins(f,-B+.19,B-.19,1+Math.round(B*2/3.46),foot+step*2,H-foot-step*2,.16,.42,.22,0xeceaeb)
  bands(k,f,-B,B,foot+step*2,H,step,.47,0xe9e9e4,.16)
 }
 // 송백관의 앞쪽 돌출 창턱과 측벽 서비스 창. 층별 창 크기는 사진 비례에서 추정.
 const count=1+Math.round(W*2/3.46)
 const apertures=[]
 for(let i=2;i<n-2;i++){
  const h=foot+i*step
  for(let c=0;c<count-1;c++){
   const u=-W+.19+(c+.5)*(W*2-.38)/(count-1)
   if(u<-W+8.25&&i>=(male?6:9)&&i<(male?8:11))continue
   apertures.push([u-1.12,u+1.12,h+.75,h+step-.46,[h+step-1.03]])
   k.box(j,u,.59,h+.58,2.55,.16,.65,0xe4e1d6)
   k.box(j,u,.81,h+.53,2.57,.071,.13,0x999e99)
  }
 }
 bays(k,j,-W+.06,W-.06,foot+step*2+.035,H-.12,apertures,cnueSkin(0xe9e9e4,false),{o:.31,depth:.245})
 for(let i=0;i<n-2;i++){
  const h=foot+i*step
  k.box(side,L-2.37,.5,h+.72,1.23,step-1.23,.11,0x5c6c73,glassBox)
  k.box(side,L-2.37,.59,h+.62,1.41,.1,.29,pale)
 }
 // 하층 모서리를 감싸는 적갈색 외장과 상부 막힌 흰 벽
 const baseTop=foot+2*step,oxide=cnueSkin(0x934638,false)
 const corner=(j+1)%k.p.length,C=E(k,corner)
 k.box(corner,0,.28,foot,2*C+.16,baseTop-foot,.65,0x953f32)
 k.box(corner,0,.28,baseTop,2*C+.16,H-baseTop,.65,0xe1ded3)
 for(let row=0;row<2;row++){
  glazing(k,corner,-C+.72,-C+2.28,[[foot+row*step+.72,foot+(row+1)*step-.73,0]],{pitch:.82,o:.69,frame:0xb3b2a8})
 }
 const lowerWall=[foot,foot+step].flatMap(y=>windowRow(-W+.16,W-.16,count-1,y+.73,step-1.28,.61))
 bays(k,j,-W+.03,W-.03,foot,baseTop,lowerWall,oxide,{o:.52,div:3})
 bays(k,side,L-7.7,L-.01,foot,baseTop,windowRow(L-7.41,L-.07,2,foot+.83,step-1.52,.53),oxide,{o:.66})
 k.box(side,L-2.71,.55,baseTop,5.53,H-baseTop,.52,0xdddcd7)
 for(const t of [-W+.18,W-.18])k.box(j,t,.6,foot,.42,step*2,.31,0xb76149)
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
 for(const a of (male?[-8.6,-6.42,-4.24,3.13,5.32,7.51]:[-10.65,-8.54,-6.43,5.71,7.82,9.93,12.04]).filter(a=>Math.abs(a)<L-1)){
  k.box(side,a,-2,H,.97,1.14,.94,0xc9c6bc)
  k.box(side,a,-2,H+1.14,.7,.07,.7,0x555756,pole)
 }
 const w=male?3.32:4.18,u=male?6.87:-8.17
 k.box(side,u,-6.63,H,w,male?1.67:2.24,5.08,0xc1b8aa,plain)
 k.box(side,u,-6.63,H+(male?1.67:2.24),w+.25,.19,5.34,0x999990,plain)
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
  const y=4.45
  k.mass(p,0,y,{all:'cnDorm/blank',0:'white/blank'},{autoRoof:false,roof:0xb78a73,cope:pale})
  solid.push(['송백관 저층부',0,p,[]])
  // 차도와 벽의 각도 차에 맞춰 처마를 넓히고 기둥은 주차 블록 뒤에 둔다.
  const depth=u=>4.57+.052*u
  for(let i=0;i<23;i++){
   const u=-33+3*i,d=depth(u)
   k.box(0,u,d/2-.08,y-.83,3.014,.82,d+.31,0xeeeae1,plain,p)
   k.box(0,u,d+.081,y-.83,3.013,.82,.06,0xf3f2ec,plain,p)
   k.box(0,u,d+.08,y-.05,3.024,.09,.11,0xb5bab7,plain,p)
   k.box(0,u,d-.18,y,.049,1.11,.049,rail,pole,p)
   for(const h of [.28,.56,.84,1.1])k.brace(0,u-1.52,y+h,u+1.52,y+h,d-.18,.046,rail,p)
   if(u<30&&i%2===0&&Math.abs(u+26)>2.4&&Math.abs(u-27)>2.4){
    k.columns(0,[u],d-.77,0,3.66,.51,0xebece4,true,p)
   }
   k.box(0,u,-7,y+.012,.026,.02,13.58,0xa06d54,cube,p)
  }
  // 마당 끝의 적갈색 사각 기둥 아래는 통로다.
  for(const u of [30.41,31.65,32.89,34.13]){
   const d=depth(u)-1.59
   k.box(0,u,d,0,.438,3.66,.54,0x8e4733,plain,p)
   k.box(0,u,d,0,.53,.36,.61,0xe0e1dd,plain,p)
   ;(k.posts??=[]).push([...k.edge(0,p).at(u,d),.46])
  }
  for(const y of [.41,.89])k.box(0,32.31,3.98,y,4.12,.047,.06,0x595350,plain,p)
  for(let u=30.3;u<=34.41;u+=.42)k.box(0,u,3.99,0,.037,.92,.046,rail,plain,p)
  for(const [a,b] of [[-34,-29],[-23,-14],[-9,-5],[-4,1],[3,7],[9,14],[16,24],[30,34]]){
   glazing(k,0,a,b,[[.21,1.22,1],[1.22,2.83,0],[2.83,3.52,0]],{o:.47,pitch:a===30?.77:1.38,frame:0x818885},p)
   k.box(0,a,.39,0,.42,3.55,.77,0xc0bdb6,plain,p)
  }
  for(const a of [-26,27]){
   const low=level(...k.edge(0,p).at(a,0))-k.y0
   k.box(0,a,.48,low,12.67,3.45,.64,0xa3b5b6,glassBox,p)
   for(let i=-6;i<=6;i+=2)k.box(0,a+i,.82,low,.115,3.46,.17,pale,cube,p)
  }
  for(const a of [-33.5,-29.48,-22.46,-18.32,-14.34,-8.94,-4.25,.81,3.21,8.4,13.63,16.45,20.24,23.76,30.18,33.84]){
   k.box(0,a,.83,.03,.78,3.55,.61,0xd5cfbe,plain,p)
   k.box(0,a,1.16,.02,.79,.41,.13,0x9c8e7c,plain,p)
  }
  // 회랑 중앙의 계단은 상부가 가려져 하부만 확인된다.
  for(let i=0;i<11;i++)k.box(0,-11.6,3.63-i*.29,0,2.57,.14+i*.16,.31,0xaaa49e,plain,p)
  for(const a of [-12.85,-10.35]){
   const q=k.edge(0,p).at,pt=i=>{const [x,z]=q(a,3.63-i*.29);return [x,k.y0+1.04+i*.16,z]}
   beam(pt(0),pt(10),.06,rail)
   for(const i of [0,5,10])k.box(0,a,3.63-i*.29,.14+i*.16,.05,.92,.05,rail,pole,p)
  }
  k.box(0,-11.6,.86,.17,3.43,3.33,.29,0x1c2826,plain,p)
  for(const u of [-13.62,-9.53,3.91,8.02,14.66])k.box(0,u,1.25,0,.94,3.59,1.06,0xa6a198,plain,p)
  // 계단 기울기를 따르는 옅은 녹색 덮개와 금속 테두리
  const hood=(a,o)=>{const [x,z]=k.edge(0,p).at(a,o);return [x,k.y0+3.55-.32*(o-.48),z]}
  for(const a of [-12.59,-11.6,-10.61])beam(hood(a,.48),hood(a,4.09),.088,0x719f88,1)
  for(const a of [-13.1,-10.1]){
   beam(hood(a,.48),hood(a,4.09),.136,0x416953)
   k.box(0,a,4,0,.087,2.44,.087,rail,pole,p)
  }
  for(const o of [.48,1.68,2.88,4.09])beam(hood(-13.1,o),hood(-10.1,o),.106,0x496c5d)
  for(let i=0;i<12;i++)k.box(0,-11.6,.51+i*.298,3.48-i*.095,3.02,.12,.319,0x497864,glassBox,p)
  platforms.push((x,z)=>{
   if(x<130||x>145||z<77||z>93)return
   const e=k.edge(0,p),[a,b]=e.at(-11.6,3.63),d=-e.sign*((x-a)*Math.sin(e.r)+(z-b)*Math.cos(e.r))
   if(Math.abs((x-a)*Math.cos(e.r)-(z-b)*Math.sin(e.r))<1.28&&d>=-.145&&d<3.045)return k.y0+.14+.16*Math.round(d/.29)
  })
  land.extra.push(()=>{
   const q=k.edge(0,p).at
   // 앞마당 포장이 주차 블록을 덮지 않게 하고 두 현관의 진입 폭을 확보한다.
   paving([q(-34,.1),q(34,.1),q(34,6.3),q(8,6.3),q(7.6,4.86),q(-34,2.62)],0xc6b59c)
   for(let i=0;i<19;i++){
    const t=-.88+i*.077,[x,z]=q(32.75+5.23*Math.sin(t),9.17-4.21*Math.cos(t))
    if(!onLane(x,z,-1,.42)){
     part(x,level(x,z)+.1,z,.44,.49,.31,0x8c483a,k.edge(0,p).r-t)
     part(x,level(x,z)+.59,z,.45,.09,.36,0xbd8068,k.edge(0,p).r-t)
    }
   }
   paving(k.rect(0,-28.53,-23.94,8.03,2.6,p),0xc6b59c,.176)
   paving([q(-34,0),q(34,0),q(34,6),q(-34,2.55)],0xb8b2a3,.175)
   const walk=k.rect(0,-34,34,.1,6.32,p)
   land.paved.push((x,z)=>x>116&&x<170&&z>61&&z<126&&inside(walk,x,z))
   clearBeds((x,z)=>inside(p,x,z))
   land.paved.push((x,z)=>inside(p,x,z))
  })
 }
 k.door(0,s,.82,{w:4.45,h:2.85,path:5.15,canopy:1.5,approach:10},p)
 k.sign(0,s,2.44,3.19+level(...k.edge(0,p).at(s,2))-k.y0,'송백관',.51,'#313c40',p,5)
}
designs[17]=k=>tower(k,true)
designs[18]=k=>{
 k=painted(k)
 tower(k,false)
 // 북측 원형 마당에서 들어가는 별도 출입구. 긴 창 위에 흰 패널과 네모난 환기구가 있다.
 const wing=[[117.8,54.15],[137.9,52.26],[145.36,46.91],[151.2,54.8],[128.9,64.1]]
 const y=level(127.85,53.18)-k.y0+.25,top=y+6.61
 // 주차장 쪽 계단 아래는 개방하고 윗벽과 회랑의 높이를 연결한다.
 const recess=k.notch(4,-4.63,3.85,3.16,wing)
 k.open(k.rect(4,-4.63,3.85,.41,-3.16,wing))
 k.mass(recess,0,y+2.95,{all:'white/blank',1:'cnDorm/blank',2:'cnDorm/blank'},{autoRoof:false,cope:null})
 k.mass(wing,y+2.95,top,{all:'white/blank',1:'cnDorm/blank',2:'cnDorm/blank'},{roof:0xc7c4b8,autoRoof:false,cope:0xacaba8})
 solid.push(['송백관 북측 출입부',0,recess,[]])
 const whitePanel=cnueSkin(0xe0dfda,false)
 bays(k,0,-10,10,y-.48,top-.06,[[-8.44,8.87,y-.26,y+3.55]],whitePanel,{o:.3,depth:.18,div:10,poly:wing})
 for(const u of [-7.62,-6.06,2.29,3.92,5.51,7.41]){
  k.box(0,u,.34,y+4.32,.31,.48,.07,0x828481,plain,wing)
  k.louvers(0,u-.16,u+.16,y+4.32,.46,.08,.4,0xb2b3ae,wing)
 }
 for(const h of [.73,1.24,2.91])k.box(0,.21,.4,y+h,17.38,.084,.092,0xb8c1bf,plain,wing)
 for(const u of [-2.65,2.65])k.box(0,u,1.23,y-.35,.38,3.48,.85,0xebece5,plain,wing)
 k.box(0,0,1.23,y+2.86,5.69,.34,.85,0xecece5,plain,wing)
 glazing(k,0,-2.48,2.48,[[y-.12,y+2.59,0],[y+2.59,y+2.96,0]],{o:.99,pitch:1.24,frame:0xb8b9b3},wing)
 for(const s of [-1.41,-1.08,1.08,1.41])k.box(0,s,1.33,y+.72,.062,1.07,.07,0x996438,plain,wing)
 bays(k,1,-4.46,4.46,y+.19,top+.85,windowRow(-3.65,3.94,3,y+1.56,2.39,.43),cnueSkin(0xb36448,false),{o:.44,depth:.24,poly:wing,div:1})
 const edge=k.edge(4,wing)
 glazing(k,4,-4.43,4.03,[[y-.36,y+2.1,0]],{o:.42,pitch:1.28,frame:0x909b99},wing)
 const run=6.39
 for(let i=0;i<19;i++){
  const d=5.75-i*run/19,h=level(...edge.at(5.75,1.4))-k.y0+.155*(i+1)
  k.box(4,d,1.49,h-.27,run/19+.02,.27,2.16,0xb4b2a8,plain,wing)
  if(i%3===0)for(const u of [.52,2.48])k.box(4,d,u,h,.05,.98,.05,rail,pole,wing)
 }
 const start=level(...edge.at(5.75,1.4))-k.y0
 for(const u of [.52,2.48])for(const h of [.48,.71,.98])k.brace(4,5.75,start+.155+h,5.75-18*run/19,start+2.945+h,u,.05,rail,wing)
 k.box(4,-3.21,1.49,start+2.67,5.42,.28,2.17,0xbcb9ac,plain,wing)
 for(const u of [-5.64,-1.16])k.box(4,u,2.21,-4,.26,start+6.71,.26,0xb7b6ad,plain,wing)
 for(const v of [.51,2.5])k.brace(4,5.75,start-.01,-.39,start+2.74,v,.21,0xb3b2ad,wing)
 k.box(4,-3.21,2.48,start+3.88,5.39,.058,.055,rail,plain,wing)
 for(const u of [-5.82,-4.09,-2.37,-.67])k.box(4,u,2.48,start+2.91,.05,.99,.05,rail,pole,wing)
 const [x0,z0]=edge.at(5.75,1.49)
 platforms.push((x,z)=>{
  if(x<113||x>132||z<52||z>68)return
  const d=(x0-x)*Math.cos(edge.r)-(z0-z)*Math.sin(edge.r)
  if(Math.abs((x-x0)*Math.sin(edge.r)+(z-z0)*Math.cos(edge.r))<=1.08&&d>-.166&&d<11.61)return k.y0+start+.155*(1+Math.min(18,Math.round(d*19/run)))
 })
 land.extra.push(()=>{
  paving([[111,51],[122,42],[136,44],[143,48],[137.91,52.34],[117.8,54.24],[122.3,61.9],[118.91,60.1]],0xbbaea0,.165)
  clearBeds((x,z)=>x>112&&x<147&&z>43&&z<64)
  land.paved.push((x,z)=>x>112&&x<146&&z>43&&z<65)
  // 입구 앞 벽돌 띠와 가로수
  for(let i=0;i<8;i++){
   const x=113+i*2.8
   ribbon([[x,45.4],[x+1.5,52.98]],.32,.197,0x996856,model,false)
  }
  const old=seed
  plantTrees([[114.2,47],[119.8,45.9],[124.1,45.8]])
  seed=old
 })
 const u=E(k,2)
 for(let i=0;i<13;i++){
  const y=3.95+3.504*i
  for(let n=0;n<5;n++)k.box(2,-u+.36+n*.52,1.27,y+.15,.036,.82,.033,rail)
 }
 for(const a of [-6.8,6.8])k.box(3,a,-.32,49.36,.37,.53,1.21,pale)
 // 북쪽 흰 양개문과 위창. 경사면에 맞춰 낮은 문턱을 둔다.
 for(const a of [-2.45,-1.23,0,1.23,2.45])k.box(0,a,1.14,y-.11,.067,2.97,.104,0xd3d5ce,plain,wing)
 for(const h of [.05,2.27,2.83])k.box(0,0,1.11,y+h,4.96,.069,.114,0xefefe8,plain,wing)
 for(const a of [8.06,9.19]){
  for(let i=0;i<12;i++)k.box(0,a,.63,y+1.06+.078*i,.82,.044,.11,0x686869,plain,wing)
 }
 k.box(0,9.11,.71,y+.42,1.14,.61,.31,0x888174,plain,wing)
 for(let i=0;i<4;i++){
  const a=4.29+i*.57
  for(const s of [-.12,.12])k.box(0,a+s,2.29,y-.25,.034,.76,.038,rail,plain,wing)
  k.box(0,a,2.29,y+.5,.27,.038,.04,rail,plain,wing)
 }
 // 바깥 계단참에서 주차장 회랑으로 이어지는 흰 보
 const poly=dormCourt(),beamY=targets[17]?level(149,91)+4.45-k.y0:4.45
 k.box(0,-30.93,5.71,beamY-.69,9.21,.71,3.46,0xe6e5da,plain,poly)
 for(const u of [-34.4,-31.1])k.box(0,u,6.74,beamY-4.71,.49,4.1,.49,pale,pole,poly)
}

// 구본관 남쪽 순환 산책로. 공터 재개발 계획과 식별되지 않은 조각품은 넣지 않는다.
land.extra.push(()=>{
 const c=gateFrame(-22,33.5,0)
 const loop=(r,n=60)=>Array.from({length:n},(_,i)=>c.at(r*Math.cos(i*2*Math.PI/n),r*Math.sin(i*2*Math.PI/n)))
 clearBeds((x,z)=>Math.hypot(x+22,z-33.5)<13.25)
 land.paved.push((x,z)=>Math.hypot(x+22,z-33.5)<14.7)
 ribbon(loop(11.3),3.45,.205,0x67645e,model)
 for(const r of [9.54,13.03])ribbon(loop(r),.26,.242,0xada99f,model)
 for(let i=0;i<52;i++){
  const t=i*Math.PI/26
  if(i%13<3)continue
  for(const r of [6.4,8.16])bushes.push([...c.at(r*Math.cos(t),r*Math.sin(t)),.78+.42*Math.sin(t*3+r)**2,1.97])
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
