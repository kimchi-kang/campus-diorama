// 춘천교육대학교 석사동. 공식 캠퍼스맵 번호, OSM 윤곽, 위성지도와 거리뷰를 대조했다.
// 일반 3D에 남아 있는 옛 본관은 철거됐다. 사진에 없는 면과 입구 치수, 부재 간격, 식재 위치는 추정.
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
land.court[D.areas.length]=[0x9c5b51,0x9c5b51]
D.areas.push(['pitch',[[-194,12],[-170,-11],[-160,0],[-184,23]],'basketball'])
land.extra.push(()=>{
 const base=drape(inner,.065,3,new T.MeshStandardMaterial({color:0x39674e,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-1.5}))
 base.receiveShadow=true
 model.add(base)
})
land.level.push(1,2)
D.entryPads.push([18,127.4,74.2],[17,162,115])
land.forecourts.push([0,2,12,9,0],[1,0,12,9,45],[6,0,4,8,15],[5,5,6,9,25],[11,11,5,8,35],[14,2,5,9,45],[17,6,6,9,30],[19,2,6,7,25])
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
 11:[[-44.84,141.03,-25.89,153.17,9,4.4],[-56.68,149.54,-46.15,156.28,5,-4.15]],
 12:[[41.75,42.59,26.31,71.19,13,-5.05,[6,7,8,9]],[61.98,52.38,46.54,80.98,13,5],[28.77,78.32,39.77,84.25,5,-4.9]],
 4:[[106.93,44.12,112.59,52.36,4,4.8],[115.42,56.49,122.5,66.79,5,4.8],[125.05,70.5,130.71,78.74,4,4.8],[132.98,82.03,147.14,102.64,10,4.8]],
 6:[[-238.19,-50.59,-248.61,-39.8,6,-4.8],[-233.94,-47.4,-224.94,-38.71,5,4.8],[-241.03,-23.79,-226.64,-9.89,8,-4.9],[-215.27,-18.72,-220.82,-12.96,3,4.7]],
 10:[[-115.68,-146.17,-106.19,-143.01,4,4.85],[-99.05,-135.95,-77.7,-128.84,9,3.85],[-112.88,-127.64,-86.79,-118.96,11,-3.85]],
 5:[[-65.87,-75.79,-77.06,-45.28,13,5],[-80.67,-35.42,-84.98,-23.69,5,5],[-73.78,-44.48,-59.7,-39.32,6,4.0]],
 21:[[-66.94,-78.82,-38.77,-68.49,12,-4.9]],
 7:[[85.61,-52.71,99.75,-47.71,6,4.6],[103.09,-46.51,136.08,-34.83,14,4.74],[98.89,-36.4,93.89,-22.26,6,-4.7],[107.78,-28.01,126.63,-21.33,8,-4.7],[107.7,-27.79,126.56,-21.11,8,4.71],[95.25,-15.4,118.82,-7.06,10,-4.75],[139.42,-26.29,135.25,-14.51,5,4.84]],
 9:[[40.39,-132.68,32.73,-111.53,9,4.42],[9.19,-119.12,25.64,-113.17,7,-4.8],[27.3,-136.89,24.74,-129.84,3,-4.27]],
 22:[[39.53,-138.83,51.93,-137.32,5,-4.72],[55.88,-136.85,70.77,-135.04,6,-4.72]],
 8:[[60.65,-194.45,55.6,-180.35,6,-4.4],[55.4,-171.3,76.6,-163.3,9,-4.13]],
 13:[[237.14,-197.94,252.55,-189.66,7,4.18]],
 23:[[117.52,-116.16,145.44,-105.19,12,-4.9]],
 24:[[169.48,-117.73,181.63,-114.8,5,4.72]],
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
  const w=Math.max(...xs)-x,h=Math.max(...zs)-z,k=mobileGraphics?8:14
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
 // 공용 차도 생성 후 주차열과 굽은 통로 안쪽에 걸친 연석 조각만 뺀다.
 // 원래의 주차면은 똑같은 순서로 생성되므로 수동 구획이 있는 곳만 가린다.
 queueMicrotask(()=>{
  const group=model.children.find(g=>g.curbs)
  if(!group)return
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
 // 진행축에 직각으로 놓인 횡단부. 종단 경사를 따르는 바탕에 정지선과 사선을 함께 그린다.
 function crossing(x,z,angle,w,type='white'){
  const hump=type==='hump',h=hump?3.5:6.6,g=gateFrame(x,z,angle),c=surface(384,192)
  c.scale(384/w,192/h);c.translate(w/2,h/2)
  c.fillStyle=hump?'#f1e6c9':type==='red'?'#a35347':'#57595b'
  c.fillRect(-w/2,-h/2,w,h)
  if(hump){
   c.fillStyle='#e6b83d';c.transform(1,0,-.47,1,0,0)
   for(let i=-w;i<w;i+=1.06)c.fillRect(i,-2,.53,4)
  }else{
   c.fillStyle='#f5f2e7'
   const n=Math.floor(w/.87)
   for(let i=0;i<n;i++)c.fillRect((i-(n-1)/2)*.87-.23,-1.57,.46,3.14)
   for(const side of [-1,1])c.fillRect(side>0?.1:-w/2,side*2.74-.17,w/2-.1,.34)
  }
  const mat=new T.MeshStandardMaterial({map:texture(c),roughness:.94,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5})
  const p=[g.at(-w/2,-h/2),g.at(w/2,-h/2),g.at(w/2,h/2),g.at(-w/2,h/2)]
  const a=Math.cos(angle),b=Math.sin(angle)
  model.add(drape(p,.158,.78,mat,(u,v)=>[.5+((u-x)*a-(v-z)*b)/w,.5-((u-x)*b+(v-z)*a)/h]))
 }
 // 정문에서 운동장 동쪽 삼거리까지
 const gate=gateFrame(-131.5,180.1,-.8134)
 for(const side of [-1,1]){
  for(let v=10;v<149;v+=9){
   if([24,34,39,68,117,130].some(t=>Math.abs(t-v)<6))continue
   ribbon([gate.at(side*2.91,-v),gate.at(side*2.91,-v-3.8)],.13,.119,0xf1efe7,model,false)
  }
 }
 for(const [d,t] of [[24,'white'],[33,'hump'],[68,'red'],[117,'red'],[172,'white'],[198,'hump']]){
  crossing(...gate.at(0,-d),-.8134,11.24,t)
 }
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
  const v=side*7.39
  ribbon([gate.at(v,-19),gate.at(v,-68)],.32,.252,0xe2b046,model,false)
  for(const k of [24,68])ribbon([gate.at(side*6.34,-k),gate.at(v,-k)],.4,.255,0xe8b849,model,false)
  ribbon([gate.at(side*.43,-36),gate.at(side*5.57,-36)],.3,.126,0xf1eee0,model,false)
 }
 for(let d=41;d<=58;d+=2.1){
  put(0,d,.08,.19,.06,.19,steel,pole)
  put(0,d,.14,.112,.76,.112,0xd96a2b,pole)
  for(const y of [.58,.76])put(0,d,y,.118,.082,.118,0xf5eade,pole)
 }
 for(const u of [-5.08,-3.68]){
  put(u,36.8,.09,.36,.07,.36,0xc05e2f)
  for(let k=0;k<7;k++)put(u,36.8,.15+.085*k,.29-.026*k,.087,.29-.026*k,k===4?0xe9e6dc:0xe47731,pole)
 }
 // 집현관 화단 남동쪽, 황색선을 따라 세운 짧은 분리봉
 for(const [x,z] of [[122,37.6],[124,36.76],[126,35.94],[128,35.1],[130,34.2]]){
  const y=level(x,z)
  part(x,y+.09,z,.11,.73,.11,0xcb672d,0,pole)
  for(const h of [.48,.66])part(x,y+h,z,.12,.09,.12,pale,0,pole)
 }
 crossing(-28.1,66,.785,6.26)
 crossing(55.7,23.75,-1.5,6.75)
 crossing(143.1,11,.04,6.28,'red')
 crossing(158,-46,.408,6.24,'red')
 crossing(-75.7,-93,.61,5.98)
 crossing(-94.35,-23.3,.352,6.1)
 crossing(.28,-123.8,.36,6.36,'hump')
 crossing(55.32,-145.27,-1.692,6.04)
 crossing(132.85,-141.8,.6,5.12,'hump')
 crossing(21.5,36.4,-.986,6.7)
 crossing(40.5,26.2,-1.79,6.72)
 crossing(93.9,38.5,-.602,5.22)
})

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
designs[2]=k=>{
 k.mass(k.p,0,3.55,{all:[[1.2,'terra/blank'],[2.55,'sky/cw'],[3.55,'wtile/blank']],1:'stone/blank'},{roof:0xd4d4cf,eave:.54,autoRoof:false})
 const e=k.edge(2)
 for(let i=0;i<14;i++){
  const t=(i-6.5)*.117,[x,z]=e.at(4*Math.sin(t),4*Math.cos(t)-2.8)
  const r=e.r+e.sign*t
  for(const [y,h,col] of [[0,1.08,0xa0604b],[1.08,1.37,0x496276],[2.45,.32,pale]])k.part(x,z,y,.5,h,.19,col,r)
  k.part(x,z,1.08,.032,1.4,.32,rail,r)
 }
 for(const j of [0,2])k.box(j,0,.3,2.59,9.35,.1,.72,rail)
 entry(k,0,0,'경비실',1.65,6)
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
designs[0]=k=>{
 const wing=k.pick(0,1,2,5,6,7)
 k.mass(wing,0,16.1,{all:'cream/punch/4',0:'silver/blank',5:'cream/blank'},{roof:0xe7e6e1})
 for(const j of [0,5]){
  const l=E(k,j,wing)
  k.fins(j,-l+.7,l-.7,Math.round(l*1.36),3.6,12.6,.28,1.12,.4,0xc7c7bf,wing)
  k.box(j,0,.52,3.46,l*2,.3,1.13,0xb4a899,cube,wing)
 }
 k.mass(k.pick(2,3,4,5),0,20.8,{all:'gray/bays/4.1',0:'sky/cwband/4.1',1:'stone/slit/4.1'},{roof:0x719580})
 const j=2,W=E(k,j)
 for(const s of [-W+.35,W-.35])k.box(j,s,.4,0,.85,23,1.2,pale)
 k.box(j,0,.4,22.2,W*2,.86,1.3,pale)
 k.fins(j,-29,17,7,20.7,1.6,.4,.52,.45,rail)
 strip(k,j,18,W-.7,0,23,'wtile/blank',.55)
 for(let f=0;f<5;f++)for(let i=0;i<4;i++){
  k.box(j,20+i*1.66,.58,1.5+f*4.18,1.48,1.13,.11,0x354959)
  k.box(j,20+i*1.66,.67,1.43+f*4.18,1.58,.07,.24,rail)
 }
 for(const y of [4,8.2,12.3,16.4,20.6])k.box(j,-6,.47,y,47,.18,.36,0xc8cdcf)
 for(let a=-25;a<19;a+=7.1)k.box(j,a,-3,22.24,.38,.54,6.8,pale)
 k.box(j,-6,-6.2,22.24,47,.54,.48,pale)
 k.box(j,4,1.05,3.66,27,.42,2.2,0xb5b0a5)
 for(let a=-7;a<18;a+=4)k.box(j,a,.6,0,.28,3.7,1.3,pale)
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
 for(const s of [-27.55,-20.45]){
  for(let i=0;i<4;i++)k.box(j,s,1+i,1.3,.07,.87,.07,rail,pole)
  k.box(j,s,2.5,2.16,.08,.07,3.3,rail)
  for(let i=0;i<8;i++)k.box(j,s,.93,.31+i*.27,.36,.26,.08,i%2?0x22262a:0xe1ae34)
 }
 for(let s=-27;s<-21;s+=.18)k.box(j,s,1,.12,.08,.08,.42,rail)
 for(let i=0;i<3;i++)k.box(j,-9+i*7,-13,20.8,5.6,1.4,3.9,0x9da59d)
}
// 학술정보센터. 준공사진과 동측 건물 윤곽에서 확인한 필로티와 안마당.
// 외장 살은 평면에서 굽은 벽을 따라 돌리고 계단 양쪽 끝은 현장처럼 넓힌다.
designs[1]=k=>{
 const p=k.p,H=15.6,h=1.95,under=6.2,red=0xab5f42
 const wing=[[162,-15],[171.6,-58.2],[197.2,-47.7],[194.7,-24.1],[184.3,-24.6],[184,-15]]
 const south=[[168,7],[188,7],[200.5,-5.6],[204.8,8.1],[177.1,26.4]]
 const path=[[162,-15],[188,-15],[191,7],[168,7],[159,5],[158,-15]]
 k.mass(wing,0,under,{all:'cream/blank',0:'clear/cw',5:'teal/cw'},{autoRoof:false,cope:null})
 k.mass(south,0,under,{all:'redpanel/blank',0:'glass/cw',4:'clear/cw'},{autoRoof:false,cope:null})
 k.open(path)
 k.mass(p,under,H,{all:'granite/band/4.7',...Object.fromEntries([0,1,2,3,4,5,6,7,8,11,12].map(j=>[j,'teal/cwband/4.7']))},{roof:0xaaa99e,soffit:0xd2caba,cope:0xb2a794,autoRoof:false})
 for(const j of [0,1,2,3,4,5,6,7,8]){
  const L=k.edge(j).L,n=Math.max(1,Math.round(L/.64))
  for(let i=0;i<n;i++){
   const s=((i+.5)/n-.5)*L
   k.box(j,s,.45,under-.12,.17,H-under+.24,.73,i%4?red:0x99462e)
   k.box(j,s,.82,under-.12,.13,H-under+.25,.04,0xd08a62)
  }
  for(const y of [under,9.5,10.9,H-.12])k.box(j,0,.19,y,L+.08,.13,.39,0x5e5149)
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
  k.mass(tread,0,y,'redpanel/blank',{roof:i%2?0xa5674f:0x95553d,cope:null,autoRoof:false})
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
}
// 과학관 남동 모서리. 원호를 따라 바깥쪽으로 벌어지는 백색 콘크리트 지지벽.
designs[3]=k=>{
 const H=12.5,j=0,W=E(k,j),e=k.edge(j)
 k.mass(k.p,0,H,{all:'russet/band/4.15',0:'smoke/cw/4.15',2:'russet/blank'},{roof:0x688067,autoRoof:false,cope:pale})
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
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xe5e2d9,side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;model.add(m)
 }
 for(const y of [4.05,8.2,H]){
  const p=[e.at(-W,-.2),e.at(W,-.2)]
  for(let i=12;i>=0;i--)p.push(arc(-.84+.14*i))
  k.mass(p,y-.32,y,'white/blank',{autoRoof:false,roof:0xd1d1c7,cope:null})
 }
 k.mass(k.rect(1,-7,3,-1,-9),H,H+2.6,'russet/blank',{roof:0x7a9073,autoRoof:false})
 entry(k,0,0,'과학관',3.5,12)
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
function paving(p,color,y=.17){
 const m=drape(p,y,1.4,new T.MeshStandardMaterial({color,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}))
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
 paving([[43,-18],[48,-16],[45,-7],[49,4],[56,16],[36,22],[27,22],[33,3],[39,-10]],0x7498ac)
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
 // 서쪽 숲과 운동장 사이에 거리뷰에서 보이는 쉼터
 for(const [x,z,r] of [[-133,-56,-.8],[-130,-53,-.8],[-119,-41,-.8],[-121,-43,-.8]]){
  if(grassy(x,z)&&!onLane(x,z,-1,1.3))bench(x,z,r)
 }
 for(const [x,z,h] of [[-136,-54,8],[-131,-49,9.5],[-123,-44,9],[-119,-38,8.2],[-113,-34,9],[-111,-26,8]])if(!onLane(x,z,-1,1.3))pine(x,z,h,z)
})
// 소정홀 동쪽의 낮은 벽돌동과 서측의 긴 창, 파란 외부 철골
designs[4]=k=>{
 k.mass(k.p,0,11.85,{all:'tan/band/3.95',3:'cream/blank',4:'russet/blank',7:'cream/blank'},{roof:0x848279,autoRoof:false})
 for(const j of [2,5]){
  const L=E(k,j)
  piers(k,j,6.8,.45,.44,11.9,0xb2a18c)
  bands(k,j,-L,L,3.95,11.85,3.95,.46,0xc5b398,.41)
 }
 k.mass(k.rect(5,4,15,-8,-14),11.85,14.6,'tan/sparse',{roof:0x8f8778,autoRoof:false})
 strip(k,5,-18,-10,0,8,'white/grid/4',.48)
 for(const a of [-1,1]){
  k.box(5,-7+2.4*a,.84,0,.19,8.15,.38,0x295e91)
  for(let i=0;i<2;i++)k.brace(5,-7+a*2.4,i*4,-7-a*2.4,i*4+4,.94,.19,0x356696)
 }
 entry(k,5,3,'강의동')
}
// 집현관. 유리 코너와 세로로 가늘게 갈라진 회색 계단실, 낮은 북쪽 강당.
designs[5]=k=>{
 const H=13.25
 k.mass(k.pick(0,1,2,10,11,12),0,9.2,{all:'cream/slit/4.6',0:'stone/blank'},{roof:0x829e80,autoRoof:false})
 const p=k.pick(2,3,4,5,6,7,8,9,10)
 k.mass(p,0,H,{all:'granite/grid/4.4',1:'gray/blank',3:'smoke/cw/4.4',4:'smoke/cw/4.4',5:'gray/blank',6:'gray/blank'},{roof:0x759375,autoRoof:false})
 for(const j of [5,6]){
  const L=E(k,j)
  bands(k,j,-L,L,4.35,H,4.4,.61,0x47484a,.36)
  k.fins(j,-L+.12,L-.12,6,0,H,.11,.44,.28,0x444947)
 }
 k.mass(k.rect(8,-3.56,3.56,.14,-8),0,16.2,{all:'slate/blank',0:'stone/blank'},{roof:0x789374,autoRoof:false})
 for(const j of [2,4]){
  piers(k,j,4.3,.24,.38,H,0xc1bab4)
  bands(k,j,-E(k,j),E(k,j),4.3,H,4.4,.38,0xaea79e,.19)
 }
 for(let i=0;i<6;i++)k.box(8,-1+i*.36,.31,0,.16,16.2,.25,0x4d5056)
 fireStair(k,3,3,4.38,6)
 stairEntry(k,5,0,5,8.4,'집현관')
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
  paving(k.rect(5,-5,5,9.1,.23),0xbab6ab,.145)
 })
}
// 홍익관. 행정동 쪽 둥근 후면과 중정, 유리홀 앞 돌출 계단
designs[6]=k=>{
 k.mass(k.p,0,16.2,{all:'terra/bays/4.05',0:[[4.05,'wtile/bays'],[16.2,'terra/band/4.05']],1:'teal/cw',2:'teal/cw',8:'terra/blank'},{roof:0x84a486,autoRoof:false})
 for(const j of [0,3,7,11]){
  const W=E(k,j)
  bands(k,j,-W,W,4,16.2,4.05,.34,pale,.2)
  piers(k,j,6.3,.4,.55,16.2,0xbfa598)
 }
 k.box(0,0,1,3.82,38,.46,2.56,pale)
 k.box(0,0,2.27,4.14,38,.17,.25,0x608174)
 k.mass(k.rect(2,-4,4,.31,-6),0,18.35,{all:'terra/blank',0:'teal/cw/4.6'},{roof:0x929d8a,autoRoof:false})
 for(const y of [4,8,12,16])k.part(54,-122,y-3.95,6.2,3.92,6.2,0x975e52,0,pole)
 for(const y of [4,8,12,16])k.part(54,-122,y-.6,6.6,.63,6.6,0xd9cebd,0,pole)
 k.mass(k.rect(0,-17,-10,-6,-11),16.2,19.2,'terra/blank',{roof:0x879c87,autoRoof:false})
 stairEntry(k,1,0,7,7.2,'홍익관',16,0x928e81,3.4)
}
// 운동장 건너 체육관과 무용관. 3D에 남은 예전 벽돌 대신 최근 거리뷰의 금속 마감.
designs[7]=k=>{
 k.mass(k.p,0,11.7,{all:'silver/blank',0:'metal/hall',7:'gray/hall/5.85'},{roof:0xdedede,autoRoof:false})
 const j=1,W=E(k,j)
 k.gable(k.p,1,11.91,1.65,0xbcbfc0,.28)
 for(let a=-W+.8;a<W;a+=.98)k.box(j,a,.11,0,.038,11.65,.18,0xb4b6b5)
 for(let a=-W+2;a<W;a+=4.35)k.box(j,a,.24,2.8,.48,9.2,.64,0xe4e3de)
 for(const a of [-13,19]){
  k.box(j,a,1.04,3,9.1,.54,2.2,0x575b60)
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
  for(const s of [6,9.5]){
   const P=k.rect(1,s-1.6,s+1.6,3.15,.24)
   paving(P,0x697f9a,.19);ribbon(P,.11,.22,0xf0eee2,model)
   const g=gateFrame(...q(s,1.72),k.edge(1).r)
   const [x,z]=g.at(0,0)
   part(x,level(x,z)+.2,z,.29,.04,.29,pale,0,pole)
   ribbon([q(s,1.7),q(s+.42,1.7),q(s+.42,2.17)],.1,.234,pale,model,false)
   ribbon(Array.from({length:15},(_,i)=>q(s-.15+.53*Math.cos(i*.36),1.59+.53*Math.sin(i*.36))),.095,.235,pale,model,false)
  }
 })
}
designs[8]=k=>{
 k.mass(k.p,0,6.35,{all:'silver/blank',1:'metal/sparse/6.35',2:'metal/hall/6.35'},{autoRoof:false,cope:null})
 k.gable(k.p,2,6.35,1.85,0x758897,.32,0xcaccca)
 k.fins(2,-14,14,51,0,6.4,.072,.19,.08,0x949fa4)
 k.box(1,0,.48,5.65,15.6,.64,1.04,0xbdc5c7)
 entry(k,1,0,'무용관',3.1,10)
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
}
designs[9]=k=>{
 k.mass(k.p,0,7.6,{all:'white/band/3.8',2:'stone/blank',7:'cream/blank'},{roof:0x86947c,autoRoof:false})
 for(const j of [1,3,6]){
  const W=E(k,j)
  k.box(j,0,.18,3.66,W*2,.39,.66,0xa39f95)
  k.box(j,0,.28,7.37,W*2+.5,.37,.89,0xe0ddd2)
 }
 k.box(6,4,-6,7.58,7,1.75,5.6,0xb9b3a4)
 k.box(6,4,-6,9.25,7.4,.24,6,0x697d93)
 k.porch(1,-12,0,{w:7,d:2.45,t:.58,text:'교육박물관',color:0xd6d2c6})
 k.door(1,-12,.07,{w:4,canopy:0,path:5,approach:11})
}
designs[10]=k=>{
 k.mass(k.p,0,11.7,{all:'basalt/slit/3.9',0:'basalt/grid/3.9',3:'stone/band',6:'basalt/grid/3.9'},{roof:0x798671,autoRoof:false})
 strip(k,6,-6.6,-3.25,0,13.2,'sky/cw',1.1)
 k.box(6,-5,1,13,4,.42,3,0x9bafbf)
 k.porch(6,1,0,{w:7.6,d:4.5,h:3.7,t:.72,color:pale,posts:rail,text:'학생지원센터'})
 k.door(6,1,0,{w:4.4,h:3.1,path:6.6,canopy:0,approach:13})
 for(let a=-14;a<14;a+=4.3)k.box(0,a,.2,0,.24,11.7,.44,0x49494a)
 k.mass(k.rect(0,-9,3,-9,-16),11.7,14.1,'basalt/blank',{roof:0x9a9d93,autoRoof:false})
 land.extra.push(()=>{
  paving([[-43,120],[-35,110],[-31,114],[-37,125],[-44,127]],0xc4bfb5)
  bed([-42,109],[-38,104],1.65)
 })
}
// 학생회관은 낮은 식당동 사이에 벽돌 아케이드가 들어선다.
designs[15]=k=>{
 const p=k.pick(2,3,4,9,10,11)
 k.mass(k.pick(0,1,2,3,11),0,4.35,{all:'russet/blank',0:'smoke/cw',1:'smoke/cw'},{roof:0x78826c,autoRoof:false})
 k.mass(k.pick(4,5,6,7,8),0,5.55,'russet/low/5.5',{roof:0x6e7e6a,autoRoof:false})
 k.mass(p,0,12.1,{all:'russet/grid/4',1:'russet/band/4'},{roof:0x788770,autoRoof:false})
 k.arcade(3,-14,14,7,12.24,1.1,.86,0x654035,{pier:.84,head:.99,flat:.48})
 k.arcade(0,-5.1,5.1,3,4.45,.43,.36,0x72483b,{flat:.3,head:.55,pier:.52})
 k.arcade(1,-4.76,4.76,3,4.45,.4,.35,0x714338,{flat:.28,head:.52,pier:.46})
 k.mass(k.rect(3,-6,2,-9,-15),12.1,14.7,'russet/blank',{roof:0x7c896e,autoRoof:false})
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
}
// 북동 언덕의 건물군. 단차를 따라 긴 진입 계단과 식재대를 둔다.
designs[11]=k=>{
 const H=16.05,j=11,W=E(k,j)
 k.mass(k.p,0,H,{all:'russet/grid/4',9:'russet/sparse/4',11:'russet/band/4',0:'metal/blank',1:'metal/blank'},{roof:0xa6a197,autoRoof:false})
 for(const f of [5,8,9,10,11]){
  const l=E(k,f)
  bands(k,f,-l,l,4,16,4,.36,0xe3dbce,.22)
  k.box(f,0,.19,H-.36,l*2,.46,.51,0xd3cbbd)
 }
 // 두 날개 사이 접힌 청록색 유리홀
 strip(k,j,-W+.12,-W+7,0,H+1.52,'sky/cw/4.4',1.02)
 k.fins(j,-W+.22,-W+6.8,7,0,H+1.52,.094,.28,1.16,0xb1c2c3)
 k.frame(j,-W,-W+7.2,0,H+1.62,.31,.48,1.24,pale)
 k.drum([157.5,-152],7.24,5.65,0,8.2,'silver/blank',{autoRoof:false,roof:0xae9385,sides:28})
 for(let i=0;i<17;i++){
  const a=i*.178+.16
  k.part(157.5+7.3*Math.cos(a),-152+5.74*Math.sin(a),.24,.082,7.86,.09,0x9aa8a7)
 }
 k.mass(k.rect(5,-2,7,-2,-8),H,H+2.1,'russet/blank',{roof:0xa39c8f,autoRoof:false})
 stairEntry(k,11,-6.1,5,7.45,'전산교육관',23)
 land.extra.push(()=>{
  const e=k.edge(11),q=e.at
  paving(k.rect(11,-10,-2,21,.4),0xbcae9d)
  bed(q(-1,14),q(7,14),3.8)
  bed(q(-17,14),q(-11,14),4)
  for(const s of [-14,.4,6])pine(...q(s,10),4.8,s)
  for(const a of [-10.5,-1.6])for(let i=0;i<12;i++){
   const [x,z]=q(a,i+.6)
   part(x,level(x,z)-.24,z,.54,.93,1.04,0x986550,e.r)
   part(x,level(x,z)+.69,z,.68,.13,1.05,0xb2a592,e.r)
  }
 })
}
designs[12]=k=>{
 const H=12.7
 k.mass(k.p,0,H,{all:'russet/band/4.2',0:'russet/blank',7:'russet/blank',8:'russet/band/4.2'},{roof:0x80987d,autoRoof:false})
 for(const j of [1,5,8]){
  const W=E(k,j)
  piers(k,j,6.3,.8,.85,H,0x935d4f)
  bands(k,j,-W,W,4.2,12.6,4.2,.58,0xbca496,.32)
  k.box(j,0,.43,H-.46,W*2+.7,.63,1.16,pale)
 }
 k.mass(k.rect(8,-17,-4,.87,-13),0,16.3,{all:'russet/blank',0:'teal/cw/4'},{roof:0x768c74,autoRoof:false})
 for(const y of [12.9,16.1])k.box(8,-10.5,.81,y,13.5,.44,1.42,pale)
 k.arcade(8,-16.9,-4,3,12.64,.74,1.35,0x905643,{pier:.82,flat:.6})
 fireStair(k,0,3,4.17,7)
 stairEntry(k,8,-10.45,4,6.1,'음악관',13)
 land.extra.push(()=>{
  const q=k.edge(8).at
  bed(q(-.6,5),q(13.6,5),2.65)
  for(const a of [1,6,12])pine(...q(a,3.4),4.72,a)
 })
}
designs[13]=k=>{
 const W=E(k,3)
 k.mass(k.p,0,8.2,{all:'tan/band/4.1',0:'terra/blank',2:'terra/blank'},{roof:0xbba599,autoRoof:false})
 for(const j of [1,3]){
  k.fins(j,-W+.28,W-.28,15,.12,8.16,.5,.98,.46,pale)
  k.box(j,0,.51,7.78,W*2+1.3,.79,1.2,0x67594c)
  k.box(j,0,.47,3.93,W*2,.34,1,0xb5aa98)
 }
 k.mass(k.rect(3,-2,11,-8,-15),8.2,11,'tan/slit',{roof:0xb2a28d,autoRoof:false})
 k.porch(3,-2,0,{w:10,h:3.35,d:3.5,edge:0x5d9173,text:'실과관'})
 k.door(3,-2,.1,{w:3.28,canopy:0,path:7,approach:13})
 land.extra.push(()=>{
  const q=k.edge(3).at
  paving(k.rect(3,-8,4,.12,12),0xbcb6a7)
  bed(q(6,5),q(24,5),2.5)
  bed(q(-24,5),q(-10,5),2.5)
 })
}
designs[16]=k=>{
 const W=E(k,0),p=k.pull(0,3.2)
 k.mass(p,0,4.1,{all:'tan/blank',0:'smoke/cw'},{autoRoof:false,cope:null})
 k.open(k.rect(0,-W,W,.1,-3.2))
 k.mass(k.p,4.1,12.4,{all:'cream/band/4.15',1:'basalt/grid',3:'basalt/blank'},{roof:0xc5cbc8,soffit:0xa7a39a,autoRoof:false})
 k.frame(0,-W,W,0,12.72,1.5,1.24,.3,0x53575c)
 for(const y of [4.1,8.22,11.92])k.box(0,0,.33,y-.36,2*W,.54,.72,0xc7b5a0)
 k.columns(0,[-27,-19,-11,-4,4,12,20,28],-.5,0,4.1,.48,0x8d847f,false)
 k.door(0,0,.04,{w:5.1,path:0,y:1.05,h:2.86,canopy:0,main:false},p)
 k.enter(0,0,0,{path:8,approach:17})
 k.deck(k.rect(0,-4,4,1.32,-3.24),1.05,0xac7765)
 k.stairs(0,-4,4,1.32,7,0xa75a48)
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
}
// 골프연습장의 파란 지붕과 북쪽 그물망
designs[19]=k=>{
 k.mass(k.p,0,7.24,{all:'metal/band/3.6',0:'metal/blank',2:'gray/slit/3.62'},{roof:0x566f91,autoRoof:false})
 strip(k,2,-4.1,4.1,0,7.32,'gray/grid/3.66',2.34)
 for(let i=-11;i<=11;i+=.65)k.box(2,i,-3.45,7.25,.065,.065,6.85,0x8094a3)
 k.box(2,0,2.39,0,6.8,2.86,.22,0x333b40)
 k.door(2,0,2.54,{w:3.48,canopy:.5,path:4,approach:9})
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
}
// 목련관. 기숙실 두 날개의 맞배지붕과 중앙 로비를 나누고 뒤쪽 회랑 아래를 연다.
designs[14]=k=>{
 const H=16.75,roof=0x645147
 const west=[[-13.6,217.5],[8.6,177.7],[19,183.5],[-3.3,223.3]]
 const east=[[18,181.4],[23.9,169.4],[54.5,186.3],[48.2,197.9]]
 for(const p of [west,east]){
  const j=p===west?0:1,W=E(k,j,p)
  k.mass(p,0,H,{all:'cream/blank',[j]:'white/grid/3.35',[(j+2)%4]:'white/grid/3.35'},{roof,autoRoof:false,cope:null})
  k.gable(p,j,H,2.03,roof,.58,0xd9cdbf)
  for(const f of [j,(j+2)%4]){
   for(let a=-W+3;a<W;a+=10){
    k.box(f,a,.21,0,1.63,H,.54,0xb29a81,cube,p)
    for(let n=0;n<5;n++)k.box(f,a,.52,n*3.35+1.11,.66,1.39,.106,0x4b5861,cube,p)
   }
   k.box(f,0,.47,H-.37,W*2+.9,.4,1,0x756252,cube,p)
  }
 }
 const lobby=k.pick(4,5,6,7,8,9,10,11,12,13)
 k.mass(lobby,0,7.35,'teal/cw/3.7',{roof:0x957d67,autoRoof:false,round:true})
 k.mass(k.rect(2,6,10,-2,-9),H,H+3.2,'cream/slit',{roof:0x6a5b51,autoRoof:false})
 const yard=k.pick(0,27,26,25,24,23,22,21,20,19,18,17)
 k.open(yard)
 land.extra.push(()=>{
  paving(yard,0x8c9c62,.13)
  for(const [x,z] of [[23,198],[28,199],[32,195]])shrub(x,z,.86,1.82)
 })
 for(let i=17;i<=27;i++){
  const e=k.edge(i),[x,z]=e.at(-e.L/2,-1.22)
  k.box(i,0,-1.15,3.48,e.L+.56,.36,2.68,0xb09682)
  k.box(i,0,-1.15,3.82,e.L+.53,.08,2.64,0x849079)
  k.part(x,z,0,.34,3.5,.34,pale,0,pole)
  ;(k.posts??=[]).push([x,z,.23])
 }
 k.porch(2,-2,0,{w:7.5,h:3.08,d:2.6,text:'목련관',color:0xb39c82})
 k.door(2,-2,.14,{w:4,h:2.88,path:5,approach:13,canopy:0})
 land.extra.push(()=>{
  paving([[-15,159],[9,170],[13,180],[4,189],[-12,177],[-20,168]],0xbfb6a4)
  bed([-8,195],[-3,186],1.7)
 })
}
// 송백관은 서로 높이가 다른 대지에 서 있다. 공용부의 서남쪽을 도로와 나란히 둔다.
const dormCourt=()=>{
 const at=(s,o)=>[150+.61*s-.7924*o,90+.7924*s+.61*o]
 return [at(-34,5),at(35,5),at(35,-9),at(-34,-9)]
}
function tower(k,male){
 const j=male?7:3,side=male?6:2,H=male?36.9:49.5,W=E(k,j),L=E(k,side),n=male?11:15
 const foot=male?7.2:3.95,step=(H-foot)/(n-2),red=0xa34839
 k.mass(k.p,0,H,{all:[[foot,'russet/band/3.6'],[H,'cream/grid/3.3']],[side]:[[foot,'russet/grid/3.6'],[H,'white/grid/3.3']],[j]:[[foot+step*2,'russet/grid/3.5'],[H,'white/grid/3.3']]},{roof:0xc4beb5,cope:pale,autoRoof:false})
 for(const f of [j,side]){
  const B=E(k,f)
  k.fins(f,-B+.19,B-.19,1+Math.round(B*2/3.46),foot,H-foot,.23,.54,.29,0xd8d7d0)
  bands(k,f,-B,B,foot,H,step,.66,0xdeddd5,.21)
 }
 // 남 9·10층, 여 12·13층 공용실 구간의 붉은 돌출창
 const y=foot+(male?6:9)*step
 strip(k,j,-W+.25,-W+7.75,y,y+2*step,'azure/cw/3.3',1.13)
 k.frame(j,-W-.06,-W+8.08,y-.29,step*2+.62,.48,1.72,.83,red)
 for(let a=-W+.6;a<-W+7.72;a+=1.47)k.box(j,a,1.24,y,.091,step*2,.16,0x53636a)
 k.box(j,-W+4,1.24,y+step,7.5,.17,.28,pale)
 strip(k,side,L-4.4,L-.3,foot,H+.68,'tan/slit/3.3',.45)
 for(let i=0;i<n-2;i++){
  k.box(side,-L+1.42,.58,foot+i*step,2.95,.17,1.38,0xb4b7b3)
  for(const a of [0,1,2,2.78])k.box(side,-L+.08+a,1.24,foot+i*step,.045,.96,.045,rail)
  k.box(side,-L+1.42,1.24,foot+i*step+.95,2.88,.065,.065,rail)
 }
 k.mass(k.rect(side,-4,4,-5,-11),H,H+2.9,'cream/blank',{roof:0xb9b7ae,autoRoof:false})
 for(let a=-L+2;a<L-2;a+=2.1){
  k.box(side,a,-2,H,.97,1.14,.94,0xc9c6bc)
  k.box(side,a,-2,H+1.14,.7,.07,.7,0x555756,pole)
 }
 const p=dormCourt(),s=male?27:-26
 if(male){
  const y=8.32
  k.mass(p,0,y,{all:'russet/sparse/4.4',0:'terra/band/4.4'},{autoRoof:false,roof:0xb78a73,cope:pale})
  solid.push(['송백관 저층부',0,p,[]])
  k.box(0,0,.28,y-1.6,69,1.75,.75,0xdcd8cd,cube,p)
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
  for(let i=-12;i<=12;i+=3)k.box(0,i,.87,0,.62,6.9,1.9,0x9b513d,cube,p)
  land.extra.push(()=>{
   const q=k.edge(0,p).at
   paving(k.rect(0,-34,34,6.3,.1,p),0xc6b59c)
   bed(q(-15,5),q(-3,5),2.5)
   for(const a of [-15,-9,-3,13,17])pine(...q(a,3.6),4.2,a)
   for(let i=1;i<=3;i++){
    const pts=Array.from({length:25},(_,n)=>q(5+Math.cos(n*Math.PI/24)*i*1.7,.16+Math.sin(n*Math.PI/24)*i*1.7))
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
designs[18]=k=>tower(k,false)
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
  stands.bar([s,-2.8,.05],[s,-.9,4.87],.44,0xe7e2d7,.54)
  stands.bar([s,-1.56,3.16],[s,2.4,4.79],.26,0x929fa2,.26)
 }
 for(let i=0;i<15;i++){
  const [x,z]=stands.at(0,-3.8+.54*i)
  part(x,stands.y0+4.64+.58*Math.sin(i*Math.PI/14),z,20.5,.23,.59,0xe0e2de,stands.r)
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
