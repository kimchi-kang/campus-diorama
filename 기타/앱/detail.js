const measured=campusSpec.prepare(D)
// Local metre coordinates on the mapped perimeter, observed façade palette and bay spacing.
const profiles={
 knu:[3,116,-86,0xd5c8af,0x383e40,3.6,.78,3.35],
 kangwon:[1,-8,-150,0xd4c9b9,0x343a41,3.2,.55,2.15],
 seoultech:[3,92,74,0xd9d5c8,0x214847,3.5,.88,2.8],
 inu:[0,230,-218,0xd2d5cf,0x445865,3.9,.94,3.6],
 cbnu:[0,-176,-225,0xc7c1b8,0x253541,3.55,.66,1.75],
 pnu:[10,337,162,0xe4dac3,0x302e2b,3.15,.71,2.08],
 pknu:[5,-173,-28,0xc4c1b6,0x39544d,3.25,.7,1.85],
 cnu:[0,27,-7,0xe0dcd2,0x53646b,4.1,.48,1.97],
 jbnu:[1,-192,353,0xe0e0da,0x708487,2.7,.62,2.62],
 jnu:[1,253,43,0xd1bdab,0x555853,3.4,.69,2.25]
}
const isHQ=name=>/^(강원대학교 )?대학본부( |$)|^본관$|^충남대학교 본부$/.test(name)&&!name.includes('별관')
function closestPoint(x,z,a,b,u,v){
 const f=clamp(((x-a)*(u-a)+(z-b)*(v-b))/((u-a)**2+(v-b)**2||1),0,1)
 return [lerp(a,u,f),lerp(b,v,f)]
}
function locateEntry(p,name){
 let best=Infinity,choice
 const hq=isHQ(name),prof=profiles[D.id]
 eachEdge(p,(x,z,a,b,len,r)=>{
 if(len<3.2)return
 const X=(x+a)/2,Z=(z+b)/2,sign=inside(p,X+Math.sin(r)*.2,Z+Math.cos(r)*.2)?-1:1
 const options=hq?[[prof[1],prof[2],'main']]:D.entrances
 for(const [u,v,t] of options){
 const [i,j]=closestPoint(u,v,x,z,a,b),d=Math.hypot(u-i,v-j)
 if(!hq&&d>1.3)continue
 const score=d+(t==='main'?0:2)
 if(score<best){best=score;choice=[i,j,r,len,!hq]}
 }
 if(best<5||hq) return
 const tx=X+Math.sin(r)*sign*9,tz=Z+Math.cos(r)*sign*9
 let dist=40
 for(const [w,path,o] of D.roads){
 if(campusSpec.hidden(o)||path.length<2)continue
 for(let k=1;k<path.length;k++){
 const [u,v]=closestPoint(tx,tz,...path[k-1],...path[k])
 dist=Math.min(dist,Math.hypot(tx-u,tz-v))
 }}
 const score=50+dist-Math.min(30,len)*.28+(inside(p,tx,tz)?45:0)
 if(score<best){best=score;choice=[X,Z,r,len,false]}
 })
 return choice
}
function addEntrance({name,door,at,y,r,sign,len,style}){
 const hq=isHQ(name),k=hq?D.id:'',stone=hq?profiles[k][3]:[0x945742,0xcdc6b6,0xc7c5bc,0xabbac3,0xe0ddd6][style]
 const metal=hq?profiles[k][4]:0x445054
 const steps=({knu:16,inu:6,pnu:5,pknu:4,kangwon:4,jnu:3})[k]||2
 const rise=steps*.15,W=k==="knu"?18:hq?Math.min(17,Math.max(8,len*.45)):Math.min(7,len*.8)
 const depth=hq?4:2.3
 for(let j=0;j<steps;j++){
 const d=depth+(steps-j)*.34
 door(0,d/2,-.55,W,.55+.15*(j+1),d,0xaaa99f)
 door(0,d-.02,(j+1)*.15-.025,W,.027,.055,0xe3dfcf)
 }
 const bay=hq?3:2,sw=bay*1.64
 door(0,.28,rise,sw+.85,3.26,.72,0x192f34)
 for(let i=-2;i<=2;i++)door(i*.81,1.15,rise+3.055,.21,.035,.21,0xffedc9,pole)
 door(0,.86,rise+.014,sw+.25,.032,1.26,0x454747)
 for(let i=0;i<14;i++)door(0,.8+i*.05,rise+.05,sw,.01,.013,0x98968a)
 for(const s of [-1,1]){
 door(s*(sw/2+.31),.68,rise+1.3,.24,.46,.09,0x414a4c)
 door(s*(sw/2+.31),.74,rise+1.56,.16,.046,.02,0x62c699)
 }
 
 for(let i=0;i<=bay*2;i++){
 const a=i*.82-sw/2
 door(a,.68,rise,.055,3.16,.12,metal)
 if(i===bay*2)continue
 door(a+.41,.67,rise+.05,.756,2.25,.045,0x426371,glassBox)
 door(a+.41,.705,rise+1.19,.76,.076,.015,0xd1d5c9)
 door(a+(i%2?.13:.69),.76,rise+.74,.038,.76,.052,0xb6bebb)
 }
 for(const j of [.09,2.33,3.08])door(0,.72,rise+j,sw,.086,.085,metal)
 const canopy=k==='pnu'?0x763f3e:k==='jnu'?0x858984:stone
 const width=hq?Math.min(W,len):sw+1
 door(0,depth/2,rise+3.1,width,.36,depth,canopy)
 door(0,depth-.06,rise+3.1,width,.12,.14,metal)
 if(hq){
 const widthPath=Math.min(W/2+1,6)
 for(const s of [-1,1]){
 for(let j=0;j<4;j++){
 const [u,v]=at(s*(widthPath+1.2),depth+steps*.34+j*2+.7)
 const h=level(u,v)
 part(u,h,v,.83,.53,.83,0x625e59,0,pole)
 part(u,h+.51,v,.95,.11,.95,0x918a80,0,pole)
 part(u,h+.45,v,.6,.59,.6,0x4e732b,0,ball)
 }
 }
 }
 
 for(const s of [-1,1]){
 door(s*(width/2-.32),depth-.55,rise,.39,3.11,.4,stone,k==='pnu'?pole:cube)
 for(let j=0;j<=steps;j+=Math.max(1,Math.ceil(steps/3)))door(s*(W/2-.31),depth+j*.34,rise-j*.15,.055,.91,.055,0x808881)
 const [u,v]=at(s*(W/2-.31),depth+steps*.17)
 dummy.position.set(u,y+rise*.5+.9,v);dummy.rotation.set(sign*Math.atan(.15/.34),r,0,'YXZ')
 dummy.scale.set(.078,.078,steps*.372);dummy.updateMatrix();batch.get(cube).push([dummy.matrix.clone(),0x777c7b])
 }
 if(hq){
 const columns=(count,span,height,d,diameter,round=false)=>{
 for(let i=0;i<count;i++)door(span*(i/(count-1)-.5),d,rise,diameter,height,diameter,stone,round?pole:cube)
 door(0,d/2,rise+height,span+diameter+.6,.48,d+.86,stone)
 }
 function glazed(a,w,h,b,offset){
 door(a,b,offset,w,h,.34,0x9eafb8,glassBox)
 const n=Math.ceil(w/1.32)
 for(let j=0;j<=n;j++)door(a+w*(j/n-.5),b+.2,offset,.08,h,.12,metal)
 for(let j=0;j<=h;j+=1.84)door(a,b+.2,offset+j,w,.09,.1,metal)
 }
 if(k==='knu'||k==='pknu'){
 const span=k==='knu'?17:12,h=k==='knu'?10.5:7.6
 if(k==='knu')columns(6,span,h,3.1,.83)
 else columns(4,10,3.2,2.6,.52)
 const roofY=k==='knu'?rise+h+.4:30.4
 if(k==='pknu'){
 door(0,-12.6,26,13.7,4.5,3,stone)
 for(let j=-2;j<=2;j++)door(j*2,-10.98,27,1.25,2.4,.24,0x334a57,glassBox)
 }
 const tri=new T.Shape();tri.moveTo(-span*.57,0);tri.lineTo(0,3.3);tri.lineTo(span*.57,0)
 const ped=new T.Mesh(new T.ExtrudeGeometry(tri,{depth:3.75,bevelEnabled:false}),new T.MeshStandardMaterial({color:stone}))
 const setback=k==='knu'?0:-14.2,[pu,pv]=at(0,setback)
 ped.position.set(pu,y+roofY,pv);ped.rotation.y=r+(sign<0?Math.PI:0);ped.castShadow=true;model.add(ped)
 if(k==='pknu'){
 glazed(0,10,21.8,-11.76,4)
 for(let i=-3;i<=3;i++)door(i*1.88,-11.16,4,.31,22,.6,stone)
 for(let i=1;i<7;i++)door(0,-11.32,4+i*3.55,12,.64,.7,stone)
 }
 const [su,sv]=at(0,setback+3.83)
 const seal=new T.Mesh(new T.CircleGeometry(.72,32),new T.MeshStandardMaterial({color:0x475d65,side:T.DoubleSide}))
 seal.rotation.y=r;seal.position.set(su,y+roofY+1.3,sv);model.add(seal)
 const surround=new T.Mesh(new T.TorusGeometry(.76,.095,8,32),new T.MeshStandardMaterial({color:0xb49b63}))
 surround.position.copy(seal.position);surround.rotation.y=r;model.add(surround)
 door(0,setback+3.8,roofY-.14,span*1.16,.2,.4,0xbfb6a3)
 
 if(k==='knu')glazed(0,16,9,.36,rise+.8)
 }
 if(k==='inu'){
 columns(14,57,10.7,3.5,.92,true)
 glazed(0,56,10,.3,rise+.3);glazed(0,58,7.4,3.8,12.2)
 door(0,1.8,19.55,60,.46,5.4,stone)
 for(let i=0;i<20;i++){
 const q=(i-9.5)*.098,[u,v]=at(Math.sin(q)*7,Math.cos(q)*7+.3)
 part(u,y+12.2,v,.72,8,.21,0x9db7bb,r+q*sign,glassBox)
 part(u,y+20.2,v,.78,.46,.55,stone,r+q*sign)
 }
 }
 if(k==='seoultech'){glazed(0,25,14.3,.31,.42);columns(7,24,14.8,3,.64,true)}
 if(k==='cnu'){glazed(5,5,15,.55,.2);door(5,.55,15.2,5.6,.3,1.9,stone)}
 if(k==='cbnu'){glazed(0,15,6.6,1,3.7);columns(4,14,6.7,2.3,.55)}
 if(k==='kangwon'){
 glazed(0,10,15,.41,3.85)
 for(let j=-2;j<=2;j++)door(j*2.3,.81,3.85,.5,15.4,.84,stone)
 for(let i of [-1,1])for(let j=0;j<3;j++){
 const [u,v]=at(i*(9+j*6.2),.3)
 const arch=new T.Mesh(new T.TorusGeometry(2,.26,8,30,Math.PI),new T.MeshStandardMaterial({color:stone}))
 arch.rotation.y=r;arch.position.set(u,y+5.1,v);model.add(arch)
 for(const s of [-1,1])door(i*(9+j*6.2)+s*2,.3,0,.52,5.1,.52,stone)
 }
 }
 if(k==='jbnu'){glazed(0,18,6.2,1,4);columns(4,19,10.4,1.5,.72)}
 if(k==='jnu'){
 glazed(0,17,6.1,.36,.4)
 for(let j=-4;j<=4;j++)door(j*3,1,0,.43,11.7,1.42,stone)
 for(let j=1;j<=3;j++)door(0,1,j*3.85,25,.43,1.42,stone)
 }
 if(k==='inu'){
 for(let i=0;i<=20;i++){
 const q=(i-10)*.098,[a,b]=at(Math.sin(q)*7.2,Math.cos(q)*7.2+.3)
 part(a,y+12.2,b,.08,8,.09,metal,r+q*sign)
 for(let f=1;f<=3;f++)part(a,y+12.2+f*1.92,b,.76,.09,.15,metal,r+q*sign)
 }
 }
 if(k==='pnu'){door(0,2,4.19,13,.83,4.4,canopy);columns(4,10,3.4,3.4,.58,true)}
 }
 if(name){
 const label=surface(1024,128);label.fillStyle=k==='pnu'?'#6c3530':'#263842';label.fillRect(0,0,1024,128)
 label.fillStyle='white';label.font='600 58px sans-serif';label.textAlign='center';label.fillText(name,512,84,980)
 const board=new T.Mesh(new T.PlaneGeometry(4.3,.54),new T.MeshBasicMaterial({map:texture(label)}))
 const [u,v]=at(0,depth+.17);board.position.set(u,y+rise+3.38,v);board.rotation.y=r+(sign<0?Math.PI:0);model.add(board)
 }
 return {steps,W,depth}
}

// Pavement cross sections follow the elevation grid. Distances are metres.
function streets(scope=null){
 const group=new T.Group(),walkGround=new T.Group()
 const textures=[]
 const offsets=[-2,-1,-1,0,-2,-4,-4,-1,-1,-1]
 for(let kind=0;kind<10;kind++){
 const ctx=surface(512)
 ctx.fillStyle=['#555758','#beb7ab','#bd927d','#667a44','#9b9a92','#f2f1eb','#e2ae26','#a28a64','#a9644e','#b95a4c'][kind];ctx.fillRect(0,0,512,512)
 if(kind===0||kind===9){
  // 아스팔트 골재와 미세 주행 흔적(kind 9: 적색 자전거도로·완충대 포장)
  for(let i=0;i<18000;i++){ctx.fillStyle=kind===9?pick(['#9d483c38','#cf6c5d30','#8a3e3438','#d87d6e22']):pick(['#3e404238','#6c6f7230','#4a4c4e44','#7b7d7f22']);const q=1+rand()*2.2;ctx.fillRect(rand()*512,rand()*512,q,q)}
  if(kind===0){ctx.fillStyle='#3d3f4118';ctx.fillRect(96,0,84,512);ctx.fillRect(332,0,84,512)}
 }
 if(kind===1||kind===2){
 const sx=kind===1?64:26,sy=kind===1?32:13
 ctx.fillStyle=kind===1?'#848179':'#8b7063';ctx.fillRect(0,0,512,512)
 for(let j=0;j<512;j+=sy)for(let i=-sx;i<512;i+=sx){
 ctx.fillStyle=pick(kind===1?['#c4c0b4','#b9b5a9','#d2cbc1','#aeaba1','#c8c4bc']:['#ab816f','#a58170','#ad8978','#9c7464','#a67c6b'])
 ctx.fillRect(i+j/sy%2*sx/2,j,sx-2,sy-2)
 }}
 if(kind===4){
 // 화강석 경계석 줄눈(약 1m 간격)
 ctx.fillStyle='#787670';for(let j=0;j<512;j+=128)ctx.fillRect(0,j,512,3)
 for(let i=0;i<6000;i++){ctx.fillStyle=pick(['#b5b3aa33','#76756f33','#d6d4cc28']);ctx.fillRect(rand()*512,rand()*512,2,2)}
 }
 if(kind===7){
 for(let i=0;i<12000;i++){ctx.fillStyle=pick(['#8b7654','#b8a17a','#7d6a4c','#c6b28c','#6d5d43']);const q=1+rand()*3;ctx.fillRect(rand()*512,rand()*512,q,q)}
 ctx.fillStyle='#c9b69222';ctx.fillRect(156,0,200,512)
 }
 if(kind===8){ctx.fillStyle='#867064';ctx.fillRect(0,0,512,512);for(let j=0;j<512;j+=13)for(let i=-26;i<512;i+=26){ctx.fillStyle=pick(['#ab715e','#a36a58','#b07965','#9b6452','#aa7361']);ctx.fillRect(i+j/13%2*13,j,24,11)}}
 if(kind===3)for(let i=0;i<24000;i++){
 ctx.fillStyle=pick(['#46572a','#5f7236','#8f9c58','#7c8a45','#546830']);ctx.fillRect(rand()*512,rand()*512,1,4)
 }
 const data=ctx.getImageData(0,0,512,512)
 for(let i=0;i<data.data.length;i+=4){
 const f=(rand()+rand()-1)*(kind===0?44:kind===5||kind===6?14:24)
 for(let c=0;c<3;c++)data.data[i+c]=clamp(data.data[i+c]+f,0,255)
 }
 ctx.putImageData(data,0,0)
 const tex=texture(ctx)
 const po=offsets[kind]
 const matOpt={map:tex,side:T.DoubleSide,roughness:kind===5||kind===6?.82:.9,polygonOffset:po!==0,polygonOffsetFactor:po,polygonOffsetUnits:po}
 if(kind===0||kind===1||kind===2||kind===8){matOpt.bumpMap=tex;matOpt.bumpScale=.024}
 textures.push(matte(new T.MeshStandardMaterial(matOpt)))
 }
 // 도로를 생성하는 동안 정점마다 JS 숫자 배열을 키우지 않는다. 최종 속성과 같은 정밀도다.
 function channel(width){
  const size=4096*width,blocks=[]
  let length=0,block
  return {
   get length(){return length},
   push(x,y,z){
    const k=length%size
    if(!k){block=new Float32Array(size);blocks.push(block)}
    block[k]=x;block[k+1]=y
    if(width===3)block[k+2]=z
    length+=width
   },
   finish(){
    const data=new Float32Array(length)
    for(let i=0;i<blocks.length;i++)data.set(blocks[i].subarray(0,length-i*size),i*size)
    blocks.length=0;block=null
    return new T.BufferAttribute(data,width)
   }
  }
 }
 const strips=Array.from({length:10},()=>({xyz:channel(3),uv:channel(2)}))
 // skip(x,z)가 참이거나 캠퍼스 경계 바깥인 구간은 만들지 않는다. 넓은 면은 2m 폭으로 나눠 지형을 따라가게 한다.
 function strip(a,b,w1,w2,h1,h2,kind,dist=0,skip=null){
 const [x,z]=a,[u,v]=b,L=Math.hypot(x-u,z-v)
 if(L<.01)return
 const count=Math.ceil(L/(skip?1.8:GN>400?2.4:3.2)),dx=(z-v)/L,dz=(u-x)/L,cols=Math.max(1,Math.ceil(Math.abs(w2-w1)/2.6))
 const {xyz,uv}=strips[kind]
 const point=(i,w,h)=>{
 const q=lerp(x,u,i/count)+w*dx,r=lerp(z,v,i/count)+w*dz
 xyz.push(q,level(q,r)+h,r);uv.push((w+h)/4,(dist+i*L/count)/4)
 }
 for(let i=0;i<count;i++){
 const m=(w1+w2)/2,t=(i+.5)/count,mx=lerp(x,u,t)+m*dx,mz=lerp(z,v,t)+m*dz
 if(!inside(D.edge,mx,mz))continue
 if(skip&&skip(mx,mz))continue
 for(let c=0;c<cols;c++){
 const p=lerp(w1,w2,c/cols),q=lerp(w1,w2,(c+1)/cols),e=lerp(h1,h2,c/cols),f=lerp(h1,h2,(c+1)/cols)
 point(i,p,e);point(i,q,f);point(i+1,p,e)
 point(i,q,f);point(i+1,q,f);point(i+1,p,e)
 }
 }}
 // 본부와 도서관 앞 광장 안에서는 연석과 보도를 만들지 않는다.
 const plazas=targets.filter(t=>t.front&&(t.hq||t.library)).map(t=>({t,w:t.library?5:Math.max(8,t.front.W*.68),l:Math.hypot(t.entry[0]-t.door[0],t.entry[1]-t.door[1])+4}))
 const inPlaza=(x,z)=>plazas.some(({t,w,l})=>{
 const a=x-t.door[0],b=z-t.door[1],d=(a*Math.sin(t.r)+b*Math.cos(t.r))*t.sign
 return d>-1&&d<l+.4&&Math.abs(a*Math.cos(t.r)-b*Math.sin(t.r))<w+.4
 })
 // 다른 차도와 겹치는지만 판정 — 보행로·산책로끼리 서로 지우거나 보도·중앙선에 구멍을 내지 않는다.
 const onOtherRoad=(x,z,self,extra=0)=>(lanes.get(Math.floor(x/24)+','+Math.floor(z/24))||[]).some(([a,b,c,d,,j,segment])=>{
  if(j===self)return false
  const r=D.roads[j];if(!r||!campusSpec.vehicle(r[0],r[2]))return false
  const [u,v]=closestPoint(x,z,a,b,c,d);return Math.hypot(x-u,z-v)<laneHalf(r,segment,a,b,c,d,u,v)+extra
 })
 const hitBldg=(x,z)=>D.buildings.some(q=>inside(q[2],x,z))
 // OSM에서 보행로·산책로 끝점이 인접 도로·길과 0.3~4.5m 미세하게 끊긴 경우 자연스럽게 이어준다.
 function bridgeEnd(pt,id,maxGap){
  let best=maxGap,target=null
  const gx=Math.floor(pt[0]/24),gz=Math.floor(pt[1]/24)
  for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
   for(const [a,b,c,d,hw,j] of (lanes.get((gx+dx)+','+(gz+dz))||[])){
    if(j===id)continue
    const [u,v]=closestPoint(pt[0],pt[1],a,b,c,d),dist=Math.hypot(pt[0]-u,pt[1]-v)
    if(dist<best){best=dist;target=[u,v,hw,D.roads[j][0]]}
   }
  }
  if(!target||best<.25)return null
  let [tx,tz,hw,rw]=target
  // 차도에 닿는 보행로는 차도 보도 가장자리 안쪽까지 자연스럽게 연결
  if(best>hw){
   const k=(best-(hw+.15))/best
   tx=lerp(pt[0],tx,Math.max(0,k));tz=lerp(pt[1],tz,Math.max(0,k))
  }
  const mx=(pt[0]+tx)/2,mz=(pt[1]+tz)/2
  if(!inside(D.edge,tx,tz)||hitBldg(mx,mz)||hitBldg(tx,tz))return null
  return [tx,tz]
 }
 // 각진 폴리라인 꼭짓점을 2차 베지어 필렛 곡선으로 부드럽게 라운딩(끝점 유지해 교차로 연결 보존)
 function smoothPath(raw,w,foot){
  const pts=[]
  for(const q of raw)if(!pts.length||Math.hypot(q[0]-pts[pts.length-1][0],q[1]-pts[pts.length-1][1])>.35)pts.push(q)
  if(pts.length<3)return pts
  const out=[pts[0]],maxR=foot?3.2:Math.max(4.2,w*.95)
  for(let i=1;i<pts.length-1;i++){
   const a=pts[i-1],b=pts[i],c=pts[i+1]
   const l1=Math.hypot(b[0]-a[0],b[1]-a[1]),l2=Math.hypot(c[0]-b[0],c[1]-b[1])
   if(l1<.6||l2<.6){out.push(b);continue}
   const u1x=(b[0]-a[0])/l1,u1z=(b[1]-a[1])/l1,u2x=(c[0]-b[0])/l2,u2z=(c[1]-b[1])/l2
   const dot=clamp(u1x*u2x+u1z*u2z,-1,1),ang=Math.acos(dot)
   if(ang<.08||ang>2.65){out.push(b);continue}
   const rad=Math.min(l1*.36,l2*.36,maxR)
   const p0=[b[0]-u1x*rad,b[1]-u1z*rad],p2=[b[0]+u2x*rad,b[1]+u2z*rad]
   const segs=ang>.9?5:ang>.4?4:3
   for(let k=0;k<=segs;k++){
    const t=k/segs,mt=1-t
    out.push([mt*mt*p0[0]+2*mt*t*b[0]+t*t*p2[0],mt*mt*p0[1]+2*mt*t*b[1]+t*t*p2[1]])
   }
  }
  out.push(pts[pts.length-1])
  return out
 }
 // 연속 마이터 리본: 세그먼트 사이 V자 틈 없이 곡선·연석·보도·중앙선·산책로를 한 덩어리로 잇는다.
 function ribbon(pts,w1,w2,h1,h2,kind,skip=null,widths=null,base=0,side=0){
  if(pts.length<2)return
  let step=skip?1.05:(GN>400?2.2:2.8),across=2.6
  if(localCells){
   for(let i=1;i<pts.length;i++){
    const [x,z]=pts[i-1],[u,v]=pts[i]
    for(const {points,radius,step:spacing} of measured.terrain){
     const pad=Math.max(Math.abs(w1),Math.abs(w2))+radius
     for(let k=0;k<points.length;k++){
      const [a,b]=points[k],[c,d]=points[k+1]||points[k]
      if(Math.max(x,u)+pad<Math.min(a,c)||Math.min(x,u)-pad>Math.max(a,c)||Math.max(z,v)+pad<Math.min(b,d)||Math.min(z,v)-pad>Math.max(b,d))continue
      step=Math.min(step,spacing);across=Math.min(across,spacing)
     }
    }
   }
  }
  const sp=[pts[0]],sd=[0],delta=widths?[(widths[0]-base)/2]:null
  for(let i=1;i<pts.length;i++){
   const a=pts[i-1],b=pts[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])
   if(l<.04)continue
   const n=Math.max(1,Math.ceil(l/step)),d0=sd[sd.length-1]
   for(let k=1;k<=n;k++){sp.push([lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n)]);sd.push(d0+l*k/n);if(widths)delta.push((lerp(widths[i-1],widths[i],k/n)-base)/2)}
  }
  const m=sp.length;if(m<2)return
  // 각 꼭짓점의 단위 좌측 법선(마이터 클램프 적용)
  const nx=new Float32Array(m),nz=new Float32Array(m)
  for(let i=0;i<m;i++){
   const a=sp[Math.max(0,i-1)],b=sp[Math.min(m-1,i+1)]
   let tx=b[0]-a[0],tz=b[1]-a[1],tl=Math.hypot(tx,tz)||1
   tx/=tl;tz/=tl
   let lx=-tz,lz=tx
   if(i>0&&i<m-1){
    const p0=sp[i-1],p1=sp[i],p2=sp[i+1]
    const l1=Math.hypot(p1[0]-p0[0],p1[1]-p0[1])||1,l2=Math.hypot(p2[0]-p1[0],p2[1]-p1[1])||1
    const n1x=-(p1[1]-p0[1])/l1,n1z=(p1[0]-p0[0])/l1
    const n2x=-(p2[1]-p1[1])/l2,n2z=(p2[0]-p1[0])/l2
    let mx=n1x+n2x,mz=n1z+n2z,ml=Math.hypot(mx,mz)
    if(ml>.05){mx/=ml;mz/=ml;const sc=1/Math.max(.68,mx*n2x+mz*n2z);lx=mx*sc;lz=mz*sc}
   }
   nx[i]=lx;nz[i]=lz
  }
  const cols=Math.max(1,Math.ceil(Math.abs(w2-w1)/across)),{xyz,uv}=strips[kind],midW=(w1+w2)/2
  const shift=(i,w)=>!widths?w:w+delta[i]*(side||2*w/base)
  const emit=(i,w,h)=>{w=shift(i,w);const q=sp[i][0]+w*nx[i],r=sp[i][1]+w*nz[i];xyz.push(q,level(q,r)+h,r);uv.push((w+h)/4,sd[i]/4)}
  for(let i=0;i<m-1;i++){
   const mx=(sp[i][0]+sp[i+1][0])/2+shift(i,midW)*(nx[i]+nx[i+1])/2
   const mz=(sp[i][1]+sp[i+1][1])/2+shift(i,midW)*(nz[i]+nz[i+1])/2
   if(!inside(D.edge,mx,mz))continue
   if(skip&&skip(mx,mz))continue
   for(let c=0;c<cols;c++){
    const pw=lerp(w1,w2,c/cols),qw=lerp(w1,w2,(c+1)/cols),eh=lerp(h1,h2,c/cols),fh=lerp(h1,h2,(c+1)/cols)
    emit(i,pw,eh);emit(i,qw,fh);emit(i+1,pw,eh)
    emit(i,qw,fh);emit(i+1,qw,fh);emit(i+1,pw,eh)
   }
  }
 }
 const capDisc=(x,z,rad,h,kind)=>{
  if(!inside(D.edge,x,z))return
  const {xyz,uv}=strips[kind]
  for(let k=0;k<12;k++){
   const q=[0,1].map(o=>[x+rad*Math.cos((k+o)*Math.PI/6),z+rad*Math.sin((k+o)*Math.PI/6)])
   for(const [u,v] of [[x,z],q[1],q[0]]){xyz.push(u,level(u,v)+h,v);uv.push(u/4,v/4)}
  }
 }
 D.roads.forEach(([w,rawP,opt],id)=>{
  if(scope&&!scope.roads.has(id))return
  if(campusSpec.hidden(opt)||!rawP||rawP.length<2)return
  const foot=!campusSpec.vehicle(w,opt),half=w*.5,curb=opt?.curb??.145,sideHeight=opt?.curb===undefined?.21:.085+curb
  let p=rawP.slice()
  if(foot&&!opt?.widths&&!opt?.noBridge&&p.length>=2){
   const b0=bridgeEnd(p[0],id,4.6);if(b0)p.unshift(b0)
   const b1=bridgeEnd(p[p.length-1],id,4.6);if(b1)p.push(b1)
  }
  const sp=opt?.widths?p:smoothPath(p,w,foot)
  if(sp.length<2)return
  const far=sp.reduce((s,q,i)=>s+(i?Math.hypot(q[0]-sp[i-1][0],q[1]-sp[i-1][1]):0),0)>70
  if(foot){
   // 보행로·산책로: 선택 항목 paver가 있으면 그 포장을 우선 적용
   const skipFoot=(x,z)=>onRoad(x,z,-.05)||inPlaza(x,z)
   const kindOf=(a,b)=>opt?.paver??(onTrail(a,b)?7:(land.paver||1))
   let run=[sp[0]],runKind=kindOf(sp[0],sp[1]||sp[0])
   for(let i=1;i<sp.length;i++){
    const k=kindOf(sp[i-1],sp[i])
    if(!opt?.widths&&k!==runKind&&run.length>=2){ribbon(run,-half,half,.068,.068,runKind,skipFoot,opt?.widths,w);run=[sp[i-1],sp[i]];runKind=k}
    else run.push(sp[i])
   }
   if(run.length>=2)ribbon(run,-half,half,.068,.068,runKind,skipFoot,opt?.widths,w)
   for(const [ex,ez] of [sp[0],sp[sp.length-1]])if(!skipFoot(ex,ez))capDisc(ex,ez,opt?.widths?opt.widths[ex===sp[0][0]&&ez===sp[0][1]?0:sp.length-1]/2:half,.067,kindOf([ex,ez],[ex,ez]))
  }else{
   const busySide=(x,z)=>onOtherRoad(x,z,id,.14)||inPlaza(x,z)
   const busyLine=(x,z)=>onOtherRoad(x,z,id,.42)||inPlaza(x,z)
   const paverKind=opt?.paver??(land.paver||(D.id==='jnu'||D.id==='inu'?2:1))
   const bikeW=opt?.bike||0
   ribbon(sp,-half,half,.085,.085,0,null,opt?.widths,w)
   for(const sign of [-1,1]){
    // sign=-1: 진행 방향 왼쪽(left), sign=+1: 진행 방향 오른쪽(right)
    const sw=sign<0?(opt?.left??1.46):(opt?.right??1.46)
    const edge=half*sign
    if(sw>.05){
     const t=sign*(half+sw),lo=Math.min(edge,t),hi=Math.max(edge,t)
     ribbon(sp,lo,hi,.08,.08,0,(x,z)=>!onOtherRoad(x,z,id,1.7),opt?.widths,w,sign)
     if(bikeW>0&&sw>bikeW+.35){
      const mid=edge+sign*bikeW
      ribbon(sp,Math.min(edge,mid),Math.max(edge,mid),sideHeight+.002,sideHeight+.002,9,busySide,opt?.widths,w,sign)
      ribbon(sp,mid-.05,mid+.05,sideHeight+.008,sideHeight+.008,5,busySide,opt?.widths,w,sign)
      ribbon(sp,Math.min(mid,t),Math.max(mid,t),sideHeight,sideHeight,paverKind,busySide,opt?.widths,w,sign)
     }else{
      ribbon(sp,lo,hi,sideHeight,sideHeight,paverKind,busySide,opt?.widths,w,sign)
     }
     if(curb>0)ribbon(sp,edge,edge,-.1,.085+curb,4,busySide,opt?.widths,w,sign)
     if(curb>0)ribbon(sp,edge,edge+.18*sign,.085+curb,.085+curb,4,busySide,opt?.widths,w,sign)
     ribbon(sp,t,t,-.1,sideHeight,4,busySide,opt?.widths,w,sign)
    }else{
     // 보도 없는 구간: 화강석 경계석만 깔끔하게 세움
     if(curb>0)ribbon(sp,edge,edge,-.1,.085+curb,4,busySide,opt?.widths,w,sign)
     if(curb>0)ribbon(sp,edge,edge+.18*sign,.085+curb,.085+curb,4,busySide,opt?.widths,w,sign)
    }
   }
   // 중앙선·길가장자리선: opt.line / opt.edge가 있으면 우선 적용
   const lineMode=opt?.line??(w>=7?'double':w>=5&&far?'single':'none')
   if(lineMode==='double'){
    ribbon(sp,-.2,-.07,.108,.108,6,busyLine)
    ribbon(sp,.07,.2,.108,.108,6,busyLine)
   }else if(lineMode==='single'){
    ribbon(sp,-.08,.08,.108,.108,6,busyLine)
   }
   const edgeMode=opt?.edge??(w>=7?(land.edgeLine?'yellow':'white'):(w>=5&&far&&land.edgeLine?'yellow':'none'))
   if(edgeMode==='double-yellow'){
    for(const sign of [-1,1]){
     ribbon(sp,sign*(half-.24)-.055,sign*(half-.24)+.055,.106,.106,6,busyLine,opt?.widths,w,sign)
     ribbon(sp,sign*(half-.44)-.055,sign*(half-.44)+.055,.106,.106,6,busyLine,opt?.widths,w,sign)
    }
   }else if(edgeMode==='yellow'||edgeMode==='white'){
    const ek=edgeMode==='yellow'?6:5
    for(const sign of [-1,1])ribbon(sp,sign*(half-.28)-.06,sign*(half-.28)+.06,.106,.106,ek,busyLine,opt?.widths,w,sign)
   }
   // 도로 시점·종점 T자 교차로 이음매 원형 캡
   capDisc(sp[0][0],sp[0][1],opt?.widths?opt.widths[0]/2:half,.083,0)
   capDisc(sp[sp.length-1][0],sp[sp.length-1][1],opt?.widths?opt.widths.at(-1)/2:half,.083,0)
  }
 })
 const crossings=[]
 const manualRoads=new Set()
 for(const {road,at:[x,z],angle,width,length} of measured.crossings||[]){
  manualRoads.add(D.roads[road])
  if(scope&&!scope.roads.has(road))continue
  const a=angle*Math.PI/180,u=Math.cos(a),v=Math.sin(a)
  crossings.push([x,z,v,-u,length])
  for(let k=-length/2;k<length/2;k+=.92)strip([x+u*k,z+v*k],[x+u*Math.min(k+.48,length/2),z+v*Math.min(k+.48,length/2)],-width/2,width/2,.115,.115,5)
 }
 for(const {road,polygon} of measured.junctions||[]){
  if(scope&&!scope.roads.has(road))continue
  for(const tri of T.ShapeUtils.triangulateShape(polygon.map(([x,z])=>new T.Vector2(x,z)),[])){
   for(const i of tri){const [x,z]=polygon[i];strips[0].xyz.push(x,level(x,z)+.086,z);strips[0].uv.push(x/4,z/4)}
  }
 }
 for(const [idx,[w,p,o]] of D.roads.entries()){
 if(scope&&!scope.roads.has(idx))continue
 if(campusSpec.hidden(o)||campusSpec.vehicle(w,o)||p.length<2)continue
 for(let i=1;i<p.length;i++)for(const route of D.roads){
 const [rw,q,ro]=route
 if(ro?.automaticCrossing===false||manualRoads.has(route))continue
 if(!campusSpec.vehicle(rw,ro)||rw<5||q.length<2)continue
 for(let j=1;j<q.length;j++){
 const [a,b]=p[i-1],[c,d]=p[i],[e,f]=q[j-1],[g,h]=q[j],den=(c-a)*(h-f)-(d-b)*(g-e)
 if(Math.abs(den)<1e-6)continue
 const t=((e-a)*(h-f)-(f-b)*(g-e))/den,s=((e-a)*(d-b)-(f-b)*(c-a))/den,l=Math.hypot(g-e,h-f)
 if(t<-.06||t>1.06||s<0||s>1||l<2.6)continue
 const x=lerp(a,c,clamp(t,0,1)),z=lerp(b,d,clamp(t,0,1)),ux=(g-e)/l,uz=(h-f)/l,dx=ux*1.7,dz=uz*1.7
 if(!inside(D.edge,x,z)||crossings.some(k=>Math.hypot(k[0]-x,k[1]-z)<13))continue
 crossings.push([x,z,ux,uz,rw])
 // 횡단보도 흰 줄무늬
 for(let o=-rw/2+.35;o<rw/2-.4;o+=.92)strip([x-dx,z-dz],[x+dx,z+dz],o,o+.48,.115,.115,5)
 // 양쪽 정지선(진입 차로 앞)
 for(const dir of [-1,1]){
  const sx=x+ux*dir*2.75,sz=z+uz*dir*2.75
  if(Math.hypot(sx-e,sz-f)>1&&Math.hypot(sx-g,sz-h)>1&&!onLane(sx,sz,-1,-rw*.3)){
   strip([sx-ux*.2,sz-uz*.2],[sx+ux*.2,sz+uz*.2],-rw/2+.35,rw/2-.35,.113,.113,5)
  }
 }
 // 캠퍼스 주요 횡단보도 앞 과속방지턱(노랑-검정 사선)
 if(rw>=7&&l>16&&s>.22&&s<.78){
  const bx=x-ux*5.6,bz=z-uz*5.6
  for(let o=-rw/2+.4,k=0;o<rw/2-.4;o+=.7,k++)strip([bx-ux*.55,bz-uz*.55],[bx+ux*.55,bz+uz*.55],o,Math.min(o+.7,rw/2-.4),.135,.135,k%2?0:6)
 }
 }}}
 streets.crossings=crossings
 for(const target of targets){
 if(!target.front)continue
 const {at,front,hq}=target,w=target.library?5:hq?Math.max(8,front.W*.68):front.W/2
 let length=(hq||target.library)?Math.hypot(target.entry[0]-target.door[0],target.entry[1]-target.door[1])+4:8
 if(!hq&&!target.library)for(let q=1.5;q<length;q+=.5)if(onRoad(...at(0,q)))length=q
 const a=at(0,0),b=at(0,length)
 for(let j=-w;j<w;j+=2)strip(a,b,j,Math.min(j+2,w),.072,.072,1,0)
 if(hq){
 for(const side of [-1,1]){
 const x=w*side
 strip(a,b,x,x+side*.24,.17,.17,4)
 strip(a,b,x,x,.02,.17,4)
 for(let j=6;j<length-2;j+=.62){
 const [u,v]=at(x+side*.71,j),y=level(u,v)
 if(inside(D.edge,u,v)&&!D.buildings.some(q=>inside(q[2],u,v))){
 shrub(u,v,.95+rand()*.12,1.05)
 }
 }
 }
 }
 }
 strips.forEach(({xyz,uv},i)=>{
 if(!xyz.length)return
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',xyz.finish());geo.setAttribute('uv',uv.finish());geo.computeVertexNormals()
 const mesh=new T.Mesh(geo,textures[i]);mesh.receiveShadow=true;mesh.castShadow=false;if(i===4)group.curbs=mesh;group.add(mesh)
 })
 // 캠퍼스 경계 밖도 같은 지형으로 이어 지면이 끊겨 보이지 않게 한다(걷기 전용).
 const grassMap=textures[3].map.clone();grassMap.repeat.set(S/4,S/4);grassMap.needsUpdate=true
 // 지형은 높이와 법선 계산이 끝났다. 보행용 잔디는 같은 지형에 색만 별도로 둔다.
 // 부분 화면은 지형만 남긴 채 잔디를 폐기할 수 있어 GPU 속성의 수명을 분리한다.
 const field=new T.BufferGeometry()
 const shared=a=>scope?new T.BufferAttribute(a.array,a.itemSize,a.normalized):a
 field.setIndex(shared(plane.index))
 for(const [k,a] of Object.entries(plane.attributes))field.setAttribute(k,shared(a))
 const tint=new Float32Array(field.attributes.position.count*3)
 for(let i=0;i<tint.length/3;i++){
 const x=field.attributes.position.getX(i),z=field.attributes.position.getZ(i),n=.5+.25*Math.sin(x*.043+Math.sin(z*.031)*2)+.25*Math.sin(z*.057+Math.sin(x*.023)*2.4)
 tint[i*3]=.74+.2*n;tint[i*3+1]=.78+.1*n;tint[i*3+2]=.7+.08*n
 }
 field.setAttribute('color',new T.BufferAttribute(tint,3))
 const grass=new T.Mesh(field,matte(new T.MeshStandardMaterial({map:grassMap,roughness:1,vertexColors:true,envMapIntensity:.8,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2})))
 grass.position.y=.004;grass.receiveShadow=true;walkGround.add(grass)
 const rimHeight=(level(-half,-half)+level(half,-half)+level(half,half)+level(-half,half))/4
 const beyond=new T.Mesh(new T.PlaneGeometry(S*7,S*7),matte(new T.MeshStandardMaterial({color:0x7f8b66,roughness:1})))
 beyond.rotation.x=-Math.PI/2;beyond.position.y=Math.min(rimHeight,...D.elev.flat())-1.5;walkGround.add(beyond)
 for(const [idx,[kind,p]] of D.areas.entries()){
 if(scope&&!scope.areas.has(idx))continue
 if(!['pitch','track','water','parking','sand'].includes(kind))continue
 if(kind==='parking'){parkingSurface(p,group);continue}
 if(kind==='pitch'||kind==='track'||kind==='water'&&D.areas.some(a=>a[1]===p&&a.level!==undefined))continue
 group.add(drape(p,({sand:.045})[kind]||.07,4,kind==='water'?waterMaterial(0x28585c,true):new T.MeshStandardMaterial({color:colors[kind],side:T.DoubleSide,roughness:.95,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})))
 }
 walkGround.visible=false;model.add(walkGround)
 group.walkOnly=walkGround
 group.visible=true;model.add(group)
 return group
}
const libraryPattern={inu:/학산도서관/,cnu:/중앙도서관/,knu:/중앙도서관/,kangwon:/^중앙도서관/,pnu:/^중앙도서관/,pknu:/학술정보관/,seoultech:/도서관\/정보/,jbnu:/^중앙도서관/,jnu:/^중앙도서관/,cbnu:/중앙도서관 신관/}
function libraryFront(door,len,y,top){
 const k=D.id,H=Math.max(3.6,top-y),W=Math.min(38,len*.91)
 const frame=k==='jbnu'||k==='kangwon'?0xc8b794:k==='inu'?0xaaa8a4:0xc8c6bc
 const cols=['jnu','seoultech','pnu','inu','kangwon'].includes(k)
 const pane=['cnu','knu','pknu','jnu','pnu','inu'].includes(k)
 const width=pane?W*.9:W*.55
 if(k==='inu'){
 for(let i=-7;i<=7;i++)door(i*2.8,1,-2,.35,6.1,.7,0xb26445)
 door(0,.9,3.9,42,.46,2,0xa3543a)
 }
 if(k==='cnu'){
 for(let i=-18;i<=18;i++){
 const b=1.7-.003*i*i
 door(i,b,3.9,.99,H-5,.24,0x5b7c91,glassBox)
 door(i+.49,b+.14,3.9,.075,H-5,.07,0x45535b)
 }
 for(let j=5;j<H-1;j+=2)for(let i=-18;i<=18;i++)door(i,1.85-.003*i*i,j,1.04,.07,.1,0x53575a)
 door(0,1.1,H-1.4,39,1.56,2.25,0xb6a693)
 }
 
 if(pane&&H>6){
 door(0,.4,3.7,width,H-5,.42,0x4d6c80,glassBox)
 const bays=Math.ceil(width/1.55)
 for(let j=0;j<=bays;j++)door(width*(j/bays-.5),.72,3.7,.095,H-5,.25,0x7e8689)
 for(let j=5;j<H-1;j+=1.75)door(0,.74,j,width,.075,.14,0x868d91)
 }
 if(cols){
 const count=k==='jnu'?12:k==='kangwon'?4:6
 for(let j=0;j<count;j++)door((j/(count-1)-.5)*W,2,-3,.72,H+3,.72,frame)
 door(0,1.4,H-.56,W+1,.68,4.2,frame)
 }
 if(k==='cnu'||k==='knu'||k==='pknu'){
 for(const s of [-1,1])door(s*width/2,.94,-3,1.6,H+3,1.8,frame)
 door(0,.9,H-1.65,width+1.6,1.8,1.9,frame)
 }
 if(k==='jbnu'){
 door(0,1,3.8,9,4,1.6,frame)
 for(const s of [-1,1])door(s*4,1,0,.95,8,2,frame)
 }
 if(k==='cbnu')for(let i=0;i<5;i++)door(0,.6,3.8+i*.21,width,.16,2.6,0x9f9f98)
}
// 현관과 계단의 전체 폭·길이를 포함하는 격자를 만든다. 실제 높이 판정은 아래의 원래 계산식을 쓴다.
function makeEntranceIndex(list){
 const cells=new Map(),empty=[],cell=v=>Math.floor(v/16)
 for(const t of list){
  if(!t.front)continue
  const [x,z]=t.door
  const radius=Math.hypot(t.front.W/2,t.front.depth+t.front.steps*.34)+1e-6
  // 범위를 확정할 수 없는 설계는 전체 목록으로 검사한다.
  if(!Number.isFinite(x+z+radius)||radius>256||Math.abs(t.sign)!==1||!Number.isFinite(t.r))return ()=>list
  for(let i=cell(x-radius);i<=cell(x+radius);i++){
   if(!cells.has(i))cells.set(i,new Map())
   const row=cells.get(i)
   for(let j=cell(z-radius);j<=cell(z+radius);j++){
    if(!row.has(j))row.set(j,[])
    row.get(j).push(t)
   }
  }
 }
 const count=list.length
 return (x,z)=>list.length===count?(cells.get(cell(x))?.get(cell(z))??empty):list
}
let entrancesAt
function stepHeight(x,z){
 const natural=level(x,z)
 let h=natural+.09
 for(const t of entrancesAt?entrancesAt(x,z):targets){
 if(!t.front)continue
 const a=x-t.door[0],b=z-t.door[1],d=(a*Math.sin(t.r)+b*Math.cos(t.r))*t.sign
 if(d<0||d>t.front.depth+t.front.steps*.34||Math.abs(a*Math.cos(t.r)-b*Math.sin(t.r))>t.front.W/2)continue
 h=Math.max(h,level(...t.door)+.15*(t.front.steps-Math.ceil(Math.max(0,d-t.front.depth)/.34)))
 }
 for(const f of platforms){const v=f(x,z);if(v!==undefined)h=Math.max(h,v)}
 return h
}
// Height-bearing building parts are retained separately from the ground footprint.
function volumes(id,name,n,p){
 let pieces=D.parts.filter(v=>v[0]===id&&+v[2]>0).map(v=>[+v[2],v[1]])
 let base=n
 if(pieces.length){
 base=Math.min(...pieces.map(q=>q[0]),n||Infinity)
 if(D.id==='pknu'&&name.includes('대학극장'))base=1
 }
 if(D.id==='knu'&&name==='글로벌플라자'){
 base=4;pieces=[[17,[[10,-299],[10,-265],[65,-264],[66,-298]]]]
 }
 if(D.id==='inu'&&name.includes('학산도서관')){
 base=1
 const u=(x,y)=>[177+x*.797-y*.604,2+x*.604+y*.797]
 const ring=(w,d,offset=0)=>[u(-w/2+offset,-d/2),u(w/2+offset,-d/2),u(w/2+offset,d/2),u(-w/2+offset,d/2)]
 pieces=[[4,ring(63,58),[ring(16,16)]],[2,ring(18,43,41)]]
 }
 if(D.id==='jnu'&&isHQ(name)){
 base=3
 pieces=[[8,[[242,28],[289,15],[294,32],[247,45]]]]
 }
 if(D.id==='knu'&&isHQ(name))base=3
 if(D.id==='seoultech'&&name.includes('도서관/정보')){
 base=3;pieces=[[4,[[-239,-102],[-244,-87],[-179,-68],[-174,-83]]]]
 }
 return {base,pieces:pieces.filter(item=>item[0]>base)}
}
function roofVolumes(id,name,volumes,top,baseFloors,spec){
 for(const [levels,p,holes=[]] of volumes.pieces){
 const height=(levels-baseFloors)*3.85,shape=new T.Shape(shapePoints(p))
 shape.holes=holes.map(q=>new T.Path(shapePoints(q)))
 const capGeo=new T.ShapeGeometry(shape).rotateX(-Math.PI/2)
 const cap=new T.Mesh(capGeo,new T.MeshStandardMaterial({color:0x959e9b,side:T.DoubleSide}))
 cap.position.y=top+height;cap.castShadow=cap.receiveShadow=true;model.add(cap)
 const store=wallStore()
 for(const loop of [p,...holes])eachEdge(loop,(x,z,a,b,len,r)=>{
 if(len<.03)return
 const centerX=(x+a)/2,centerZ=(z+b)/2,high=top+height
 pushWall(store,[x,z,a,b,len],top-.05,high,levels-baseFloors,Math.abs(Math.sin(id*12.9)),false)
 part(centerX,high-.09,centerZ,len,.58,.4,0xc4c5c2,r)
 if(spec.form==='band'&&spec.mat!=='brick')for(let y=top+3.8;y<high-.1;y+=3.85)part(centerX,y,centerZ,len,.13,.24,0xb6b4ad,r)
 })
 const side=wallMesh(store,spec);model.add(side)
 for(const obj of [cap,side]){obj.userData.idx=id;pickables.push(obj)}
 }
 function dome(x,z,r,h,c){
 part(x,top,z,r*2,.63,r*2,0xd1cdbe,0,pole)
 const geo=new T.SphereGeometry(1,36,12,0,Math.PI*2,0,Math.PI*.5)
 const cover=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.56}))
 cover.scale.set(r,h,r);cover.position.set(x,top+.61,z);cover.castShadow=true;cover.userData.idx=id;pickables.push(cover);model.add(cover)
 for(let j=0;j<20;j++){
 const arc=new T.Mesh(new T.TorusGeometry(1,.009,4,24,Math.PI*.5),new T.MeshStandardMaterial({color:0x596967}))
 arc.position.copy(cover.position);arc.scale.copy(cover.scale);arc.rotation.y=j*Math.PI/10;model.add(arc)
 }
 }
 if(D.id==='knu'&&isHQ(name))dome(95,-100,10.2,4.9,0x507e73)
 if(D.id==='jnu'&&isHQ(name))dome(206,37,14,1.7,0xe2dfd6)
 if(D.id==='inu'&&name.includes('강당 및 공연장'))dome(17,-393,14,2.3,0xbdc3c6)
}
function windowFinish(){
 const f=surface(1024)
 const gradient=f.createLinearGradient(0,0,0,1024)
 gradient.addColorStop(0,'#33444c');gradient.addColorStop(.25,'#9baeb2');gradient.addColorStop(.68,'#68818d');gradient.addColorStop(1,'#344243')
 f.fillStyle=gradient;f.fillRect(0,0,1024,1024)
 for(let i=0;i<4;i++){
 const x=i*256
 f.fillStyle='#192931';f.fillRect(x,0,9,1024);f.fillRect(x,692,256,11)
 f.fillStyle='#bac6c7';f.fillRect(x+8,0,5,1024);f.fillRect(x,704,256,4)
 f.fillStyle='#29353799';f.fillRect(x+14,9,240,30)
 for(let y=30;y<[330,144,540,96][i];y+=13){
 f.fillStyle='#d2cdc3c7';f.fillRect(x+17,y,234,8)
 f.fillStyle='#4a545baa';f.fillRect(x+17,y+8,234,4)
 }
 for(let y=95;y<1024;y+=178){
 f.fillStyle='#fff4d452';f.fillRect(x+50,y,126,6)
 }
 }
 const t=texture(f)
 return new T.MeshPhongMaterial({map:t,color:0xffffff,shininess:84,combine:T.MixOperation,reflectivity:.22})
}
function masonry(){
 const mat=new T.MeshStandardMaterial({roughness:.83})
 mat.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 vBlock;\nvarying vec3 vFace;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vec3 spans=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 vBlock=position*spans;
 vFace=abs(normal);
 `)
 shader.fragmentShader='varying vec3 vBlock;\nvarying vec3 vFace;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 st=vec2(vBlock.x+vBlock.z,vBlock.y);
 if(vFace.y>.8)st=vec2(vBlock.x,vBlock.z);
 vec2 tile=st*vec2(.91,1.72);
 vec2 joint=abs(fract(tile)-.5);
 float edge=max(joint.x,joint.y);
 float grain=fract(sin(dot(floor(st*86.),vec2(12.9898,78.233)))*43758.54);
 float mottling=fract(sin(dot(floor(tile),vec2(22.56,6.21)))*5337.2);
 float zoom=1.-smoothstep(35.,95.,length(vViewPosition));
 diffuseColor.rgb*=mix(1.,.92+.095*mottling+.053*grain-.22*smoothstep(.465,.5,edge),zoom);
 `)
 }
 return mat
}
function parkingSurface(p,group){
 if(!parkingSurface.mat){
 const c=surface(128,512)
 c.fillStyle='#6d6f6f';c.fillRect(0,0,128,512);c.fillStyle='#edeae2';c.fillRect(0,0,5,234);c.fillRect(0,0,128,5)
 const pix=c.getImageData(0,0,128,512)
 for(let i=0;i<pix.data.length;i+=4){const a=rand()*28-14;for(let j=0;j<3;j++)pix.data[i+j]+=a}
 c.putImageData(pix,0,0)
 const map=texture(c);map.flipY=false
 parkingSurface.mat=matte(new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.92,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))
 }
 const f=parkingFrame(p)
 group.add(drape(p,.07,5,parkingSurface.mat,(x,z)=>[(x*f.c-z*f.s-f.u0)/2.7,(x*f.s+z*f.c-f.v0)/11]))
}
