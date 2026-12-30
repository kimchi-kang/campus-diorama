'use strict'
const T=THREE,S=D.size,half=S/2,scene=new T.Scene(),model=new T.Group()
scene.add(model)
// 모바일 Safari의 GPU 메모리 한도를 고려해 렌더 버퍼와 텍스처 해상도를 제한한다.
const mobileGraphics=matchMedia('(pointer:coarse)').matches||/iPhone|iPad|iPod/.test(navigator.userAgent)
const R=new T.WebGLRenderer({alpha:true,antialias:!mobileGraphics}),el=R.domElement
document.body.append(el)
R.setPixelRatio(Math.min(devicePixelRatio,mobileGraphics?1.25:1.75))
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false
const sun=new T.DirectionalLight(0xfff1da,2.64)
sun.position.set(-S,S*1.45,S*.64);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-S*.72,right:S*.72,top:S*.72,bottom:-S*.72,near:1,far:S*4})
sun.shadow.mapSize.set(mobileGraphics?2048:4096,mobileGraphics?2048:4096);sun.shadow.normalBias=.14
const ambient=new T.HemisphereLight(0xe5f0ff,0xd6cabb,1.36)
scene.add(sun,ambient)
let seed=412
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const pick=a=>a[Math.floor(rand()*a.length)]
const clamp=(v,a,b)=>Math.min(b,Math.max(v,a))
const lerp=(a,b,t)=>a+(b-a)*t
function level(x,z){return groundAt(x,z)}
function surface(w,h=w){
 const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')
}
function texture(g){
 const t=new T.CanvasTexture(g.canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t
}
const res=mobileGraphics?2048:4096
function groundCanvas(){
 const g=surface(res);g.scale(res/S,res/S);g.translate(half,half);g.lineJoin='round';g.lineCap='round';return g
}
function line(g,p){g.beginPath();for(const [x,z] of p)g.lineTo(x,z)}
const mask=groundCanvas(),g=groundCanvas()
mask.fillStyle='white';line(mask,D.edge);mask.fill()
g.fillStyle='#879a61';g.fillRect(-half,-half,S,S)
for(let i=0;i<56000;i++){
 g.fillStyle=pick(['#3c4e2414','#b8c48816','#6e824918','#4b5f2e12'])
 g.beginPath();g.arc((rand()-.5)*S,(rand()-.5)*S,2+rand()*9,0,7);g.fill()
}
const colors={wood:'#486137',forest:'#425a32',parking:'#7b7d7c',track:'#b96f55',pitch:'#54805a',water:'#3b5e5c',farmland:'#9d8656',grass:'#7d9658',sand:'#c8ad82'}
for(const [kind,p,sport] of D.areas){
 line(g,p);g.fillStyle=kind==='pitch'||kind==='track'?'#'+courtColor(kind,sport,D.areas.findIndex(a=>a[1]===p))[1].toString(16).padStart(6,'0'):colors[kind]||'#789056';g.fill()
 if(kind==='wood'||kind==='forest'){
  g.save();g.clip()
  const xs=p.map(q=>q[0]),zs=p.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs),cnt=Math.min(2600,Math.ceil((x1-x0)*(z1-z0)/22))
  for(let i=0;i<cnt;i++){g.fillStyle=pick(['#2d412026','#5e734224','#6d5c3b1e']);g.beginPath();g.arc(lerp(x0,x1,rand()),lerp(z0,z1,rand()),1.5+rand()*4.5,0,7);g.fill()}
  g.restore()
 }
 if(kind==='water')for(const [x,z,r] of land.islet){g.beginPath();g.arc(x,z,r,0,7);g.fillStyle='#7e8c54';g.fill()}
 if(kind==='pitch'||kind==='track'){
 g.closePath();g.strokeStyle='#eadfc7';g.lineWidth=.45;g.stroke()
 }
}
// 3D 도로·보도·주차장 아래의 은은한 접지 음영만 남겨 경계 틈새를 막는다.
for(const [w,p,o] of D.roads){
 if(campusSpec.hidden(o)||p.length<2)continue
 const pad=!campusSpec.vehicle(w,o)?.5:(o?.left??1.46)+(o?.right??1.46)+.2
 g.strokeStyle=!campusSpec.vehicle(w,o)?'#9e978855':'#686a6966';campusSpec.stroke(g,p,w,o,pad)
}
for(const [,,p] of D.buildings){line(g,p);g.closePath();g.lineWidth=3.6;g.strokeStyle='#9e9c92';g.stroke();g.fillStyle='#99968c';g.fill()}
const groundTex=texture(g),cut=texture(mask)
cut.colorSpace=T.NoColorSpace
shapeGround()
const plane=new T.PlaneGeometry(S,S,GN,GN).rotateX(-Math.PI/2),pos=plane.attributes.position
for(let i=0;i<pos.count;i++)pos.setY(i,level(pos.getX(i),pos.getZ(i)))
refineTerrain(plane)
plane.computeVertexNormals()
thinTerrain(plane)
const lawnMat=new T.MeshStandardMaterial({map:groundTex,alphaMap:cut,alphaTest:.5,roughness:.98,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2})
lawnMat.onBeforeCompile=s=>{
 s.vertexShader='varying vec2 vLawn;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLawn=(modelMatrix*vec4(position,1.)).xz;')
 s.fragmentShader='varying vec2 vLawn;\nfloat lh21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 {
  float px=length(fwidth(vLawn))+1e-4,near=1.-smoothstep(.08,1.2,px);
  if(near>.01){
   float g1=lh21(floor(vLawn*2.2)),g2=lh21(floor(vLawn*6.8));
   diffuseColor.rgb*=1.+near*((g1-.5)*.085+(g2-.5)*.055);
  }
 }`)
}
lawnMat.customProgramCacheKey=()=>'lawn-detail'
const lawn=new T.Mesh(plane,matte(lawnMat))
lawn.receiveShadow=true;scene.add(lawn)
const rim=[]
function eachEdge(points,fn){
 points.forEach(([x,z],i)=>{const [a,b]=points[(i+1)%points.length];fn(x,z,a,b,Math.hypot(a-x,b-z),-Math.atan2(b-z,a-x))})
}
eachEdge(D.edge,(x,z,a,b,len)=>{
 const n=Math.ceil(len/6)
 for(let j=0;j<n;j++){
 const u=lerp(x,a,j/n),v=lerp(z,b,j/n),s=lerp(x,a,(j+1)/n),t=lerp(z,b,(j+1)/n)
 const h=level(u,v),k=level(s,t)
 rim.push(u,h,v,u,-15,v,s,k,t,s,k,t,u,-15,v,s,-15,t)
 }
})
const side=new T.BufferGeometry();side.setAttribute('position',new T.Float32BufferAttribute(rim,3));side.computeVertexNormals()
scene.add(new T.Mesh(side,new T.MeshStandardMaterial({color:0xab9880,side:T.DoubleSide})))
const cube=new T.BoxGeometry(),ball=new T.IcosahedronGeometry(1,1),pole=new T.CylinderGeometry(.5,.5,1,10)
// 행렬 객체를 부품별로 보관하지 않는다. 학교 전용 코드의 순회·추가도 지원한다.
class PartList{
 constructor(){this.blocks=[];this.colors=[]}
 get length(){return this.colors.length}
 add(m,c){
  const offset=this.length%256
  if(!offset)this.blocks.push(new Float64Array(256*16))
  m.toArray(this.blocks.at(-1),offset*16)
  return this.colors.push(c)
 }
 push([m,c]){return this.add(m,c)}
 *[Symbol.iterator](){
  for(let i=0;i<this.length;i++)yield [new T.Matrix4().fromArray(this.blocks[i>>8],(i%256)*16),this.colors[i]]
 }
 write(mesh){
  const color=new T.Color()
  for(let i=0;i<this.blocks.length;i++){
   const start=i*256
   mesh.instanceMatrix.array.set(this.blocks[i].subarray(0,(this.length-start)*16),start*16)
  }
  this.colors.forEach((c,i)=>mesh.setColorAt(i,color.set(0xffffff).set(c)))
 }
}
const batch=new Map(),dummy=new T.Object3D()
function part(x,y,z,w,h,d,color,rot=0,geo=cube){
 // 회전을 생략하고 형상만 여덟 번째에 전달하던 기존 설계도 지원한다.
 if(rot?.isBufferGeometry&&arguments.length===8){geo=rot;rot=0}
 dummy.position.set(x,y+h/2,z);dummy.scale.set(w,h,d);dummy.rotation.set(0,rot,0);dummy.updateMatrix()
 if(!batch.has(geo))batch.set(geo,new PartList())
 const items=batch.get(geo)
 if(items instanceof PartList)items.add(dummy.matrix,color)
 else items.push([dummy.matrix.clone(),color])
}
const glassBox=new T.BoxGeometry()
const glassMaterial=windowFinish()
const targets=[],pickables=[]
// 걸어서 지나갈 수 있는 구조물을 뺀 충돌 대상
const solid=D.buildings.filter((b,i)=>!['deck','gate','pavilion'].includes(D.comparison[i].kind))
const shapePoints=p=>p.map(([x,z])=>new T.Vector2(x,-z))
const roofMats=[0x939994,0xb0b1a9,0x769890,0xa1a29b,0x718e80].map(color=>new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,side:T.DoubleSide}))
function building([name,n,p,holes,wall,roof,ref],id){
 const spec=D.comparison[id]
 const recipe=measured.buildings?.find(v=>v.id===id)
 if(recipe)return blueprint(name,n,p,ref,id,k=>measuredHouse(k,recipe))
 if(designs[id])return blueprint(name,n,p,ref,id,designs[id])
 if(spec.kind)return special(name,p,id,spec.kind)
 const shape=new T.Shape(shapePoints(p))
 shape.holes=holes.filter(h=>h.length>=3).map(h=>new T.Path(shapePoints(h)))
 const geometry=new T.ShapeGeometry(shape).rotateX(-Math.PI/2)
 geometry.computeBoundingBox();const center=geometry.boundingBox.getCenter(new T.Vector3())
 const area=Math.abs(T.ShapeUtils.area(shapePoints(p)))
 const hq=isHQ(name),profile=profiles[D.id]
 const mass=volumes(id,name,spec.h||n,p)
 const floors=mass.base||(hq?({knu:3,pnu:5,pknu:8,cnu:4})[D.id]:0)||(/기숙|생활관|학사/.test(name)?9:area<130?1:area<430?2:area>1800?5:4)
 const ys=[p,...holes].flat().map(([x,z])=>level(x,z)),bottom=Math.min(...ys)-.55,base=level(center.x,center.z),top=Math.max(base+3.85*floors,Math.max(...ys)+2.9)
 const style=hq?2:spec.mat?palettes[spec.mat][1]:/글로벌플라자|테크노|국제관|컨벤션|학산도서관|INU CUBE/.test(name)?3:/다산관|박물관|인문|농업|공과/.test(name)||wall==='red'?0:/본관|본부/.test(name)?1:pick([0,1,1,2,4])
 roofVolumes(id,name,mass,top,floors,spec)
 const rp=geometry.attributes.position
 for(let i=0;i<rp.count;i++)geometry.attributes.uv.setXY(i,rp.getX(i)/S+.5,.5-rp.getZ(i)/S)
 const lid=new T.Mesh(geometry,roofMats[roof==='green'?2:id%5])
 if(spec.roof){
 const c=new T.Color(spec.roof).lerp(new T.Color(0xb9bcb6),.2)
 const tint=new Float32Array(rp.count*3)
 for(let q=0;q<rp.count;q++)c.toArray(tint,q*3)
 geometry.setAttribute('color',new T.BufferAttribute(tint,3))
 }
 lid.position.y=top;lid.receiveShadow=lid.castShadow=true;model.add(lid)
 const store=wallStore(),mapped=locateEntry(p,name)
 let longest=0,entry,widest=0
 eachEdge(p,(x,z,a,b,len)=>widest=Math.max(widest,len))
 for(const loop of [p,...holes])eachEdge(loop,(x,z,a,b,len,rot)=>{
 if(len<.03)return
 const X=(x+a)/2,Z=(z+b)/2
 if(loop===p&&len>longest){longest=len;entry=[X,Z,rot]}
 if(hq&&len>2){
 const side=inside(p,X+Math.sin(rot)*.15,Z+Math.cos(rot)*.15)?-1:1
 const [,,,stone,frame,spacing,ratio,H]=profile
 const count=Math.max(1,Math.round(len/spacing)),pitch=len/count
 const place=(q,out,y,w,h,d,c,geo=cube)=>part(x+Math.cos(rot)*q+side*Math.sin(rot)*out,y,z-Math.sin(rot)*q+side*Math.cos(rot)*out,w,h,d,c,rot,geo)
 place(len/2,.08,bottom,len,top-bottom,.2,stone)
 for(let j=1;j<=floors;j++){
 const y=top-j*3.85+(3.85-H)*.56
 for(let i=0;i<count;i++){
 const q=(i+.5)*pitch,W=pitch*ratio
 place(q,.21,y-.07,W+.13,H+.14,.11,frame)
 place(q,.275,y,W,H,.036,pick([0xc8dbe2,0x92a8b6,0x799aa8,0xa9c5ce]),glassBox)
 place(q,.31,y,.063,H,.1,frame)
 place(q,.31,y+H*.33,W,.075,.12,frame)
 place(q,.31,y-.135,W+.26,.1,.48,stone)
 if(ratio>.75)place(q-W/2,.32,y-.06,.095,H+.14,.34,frame)
 }
 place(len/2,.21,y+H+.15,len,.045,.14,0x938d82)
 }
}
 // 짧은 측면은 실제로 창이 없는 경우가 많다. 출입구가 있는 면은 항상 창을 둔다.
 const near=mapped&&closestPoint(mapped[0],mapped[1],x,z,a,b),front_=near&&Math.hypot(near[0]-mapped[0],near[1]-mapped[1])<.5
 const blank=!hq&&loop===p&&!front_&&len>4&&len<widest*.4&&Math.abs(Math.sin(id*7.13+X*.37+Z*.71))<.42
 pushWall(store,[x,z,a,b,len],bottom,top,floors,Math.abs(Math.sin(id*12.9)),blank)
 part(X,top-.22,Z,len+.16,.63,.45,0xd6d3c9,rot)
 part(X,bottom,Z,len,Math.max(.38,base-bottom+.32),.2,0x8b8881,rot)
 if(len>7&&(spec.form==='band'&&spec.mat!=='brick'||spec.form==='balcony'))for(let j=1;j<floors;j++)part(X,top-j*3.85-.08,Z,len,.13,.24,0xc0b9ac,rot)
 })
 const face=wallMesh(store,spec);model.add(face)
 for(const mesh of [lid,face]){mesh.userData.idx=id;pickables.push(mesh)}
 const title=name||ref||'이름 미등록 건물 '+(id+1)
 const [x,z,r,len,known]=mapped||[...entry,longest,false],sign=inside(p,x+Math.sin(r)*.3,z+Math.cos(r)*.3)?-1:1
 const at=(a,b)=>[x+Math.cos(r)*a+Math.sin(r)*b*sign,z-Math.sin(r)*a+Math.cos(r)*b*sign]
 const y=level(x,z)
 const door=(a,b,h,w,H,d,c,geo=cube)=>{const [u,v]=at(a,b);part(u,y+h,v,w,H,d,c,r,geo)}
 const library=libraryPattern[D.id].test(name)
 if(library)libraryFront(door,len,y,top)
 if(!library&&!hq)customFront(spec,door,len,y,top,at,r,sign)
 const pitched=!hq&&!library&&roofForm(spec,p,top,id)
 const front=len>5?addEntrance({name,door,at,y,r,sign,len,style}):null
 const bb=geometry.boundingBox
 for(let j=0;j<(mass.pieces.length||hq||pitched?0:Math.min(30,area/70));j++){
 const u=lerp(bb.min.x,bb.max.x,rand()),v=lerp(bb.min.z,bb.max.z,rand())
 if(!inside(p,u,v)||holes.some(h=>inside(h,u,v)))continue
 const w=j===0?4:1.35
 part(u,top,v,w,w*.68,w*.8,0xd1d0c9,r)
 part(u,top+w*.68,v,w*.62,.07,w*.62,0x626b6b,r,pole)
 }
 targets.push({x:center.x,z:center.z,top,title,n,floors,maxFloor:Math.max(floors,...mass.pieces.map(q=>q[0])),hq,library,style,at,front,known,r,sign,entry:((hq||library||spec.h>=5||floors>=6)?[36,31,26,21,16,11,8]:[25,20,15,10,6,3]).map(d=>at(0,d)).find(([u,v])=>inside(D.edge,u,v)&&!D.buildings.some(q=>inside(q[2],u,v)))||at(0,3),door:[x,z],scale:Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z)})
 places.add(new Option(title,id))
}
// 동상, 공중보행로처럼 건물이 아닌 구조물도 목록과 걷기 대상에는 포함한다.
function special(name,p,id,kind){
 const top=structure(kind,p,id),xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
 const x=(Math.min(...xs)+Math.max(...xs))/2,z=(Math.min(...zs)+Math.max(...zs))/2,scale=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...zs)-Math.min(...zs))
 const [a,b]=p.reduce((m,q)=>Math.hypot(q[0]-x,q[1]-z)<Math.hypot(m[0]-x,m[1]-z)?q:m)
 let entry=[a,b+8]
 search:for(const r of [10,14,7,20,28])for(let j=0;j<16;j++){
 const u=a+r*Math.cos(j*.3927+1.57),v=b+r*Math.sin(j*.3927+1.57)
 if(inside(D.edge,u,v)&&!D.buildings.some(q=>inside(q[2],u,v))){entry=[u,v];break search}
 }
 const title=name||'이름 미등록 구조물 '+(id+1)
 targets.push({x,z,top,title,entry,door:kind==='statue'||kind==='pavilion'?[x,z]:[a,b],scale,r:0,sign:1,kind})
 places.add(new Option(title,id))
}
function inside(p,x,y){
 let hit=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
 const [a,b]=p[i],[c,d]=p[j]
 if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit
 }
 return hit
}
D.buildings.forEach(building)
function monument(title,x,z,profile,color){
 const y=level(x,z),geo=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),40)
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,side:T.DoubleSide}))
 m.position.set(x,y,z);m.castShadow=true;model.add(m);m.userData.idx=targets.length;pickables.push(m)
 places.add(new Option(title,targets.length))
 targets.push({title,x,z,top:y+profile.at(-1)[1],entry:[x,z+30],door:[x,z],scale:30})
 for(let j=0;j<28;j++){
 const a=j*Math.PI/14
 const line=new T.CatmullRomCurve3(profile.map(([r,h])=>new T.Vector3(x+r*Math.sin(a),y+h,z+r*Math.cos(a))))
 const rib=new T.Mesh(new T.TubeGeometry(line,12,.072,4,false),new T.MeshStandardMaterial({color:0xbcb6a4}))
 model.add(rib)
 }
}
if(D.id==='inu')monument('24 전망타워',318.48,-113.04,[[6,0],[4.2,10],[3.6,18],[4.3,25],[5.9,34],[0,34]],0x3f3d42)
if(D.id==='knu'){
 monument('시계탑',106,46.8,[[3,0],[1.9,20],[2.7,22],[0,22]],0xdcc7a1)
 part(106,level(106,46.8)+22,46.8,6,.7,6,0x55544c,0,pole)
}
function entranceClear(x,z,forLamp=false){
 if(land.paved.some(on=>on(x,z)))return false
 if(land.gateZones.some(([gx,gz,gr])=>Math.hypot(x-gx,z-gz)<(forLamp?gr*.55:gr)))return false
 return !targets.some(b=>{
 const [u,v]=b.door,[a,c]=b.entry,t=clamp(((x-u)*(a-u)+(z-v)*(c-v))/((a-u)**2+(c-v)**2||1),0,1)
 return Math.hypot(x-lerp(u,a,t),z-lerp(v,c,t))<(forLamp?2.5:b.hq&&b.custom?17:5.5)
 })
}
mapTurf()
const playfields=D.areas.filter(a=>['pitch','track','water','parking','sand'].includes(a[0]))
landscape()
plantTrees(D.trees.concat(land.trees?land.trees():[],avenue(),willows()).filter(([x,z])=>grassy(x,z)&&(land.islet.some(q=>Math.hypot(x-q[0],z-q[1])<q[2])||!playfields.some(a=>inside(a[1],x,z)))&&!onLane(x,z,-1,.6)&&entranceClear(x,z)))
for(const [w,p,o] of D.roads){
 if(!campusSpec.vehicle(w,o)||w<5||p.length<2)continue
 let offset=12
 for(let i=1;i<p.length;i++){
 const [x,z]=p[i-1],[a,b]=p[i],l=Math.hypot(a-x,b-z)
 for(;offset<l;offset+=34){
 const u=lerp(x,a,offset/l)+(b-z)/l*(w/2+.45),v=lerp(z,b,offset/l)-(a-x)/l*(w/2+.45),y=level(u,v)
 if(skipGenerated("lamp",u,v)||!entranceClear(u,v,true))continue
 part(u,y,v,.2,.5,.2,0x394243,0,pole);part(u,y,v,.1,4.6,.1,0x394243,0,pole);part(u,y+4.55,v,.42,.1,.42,0x394243,0,pole);part(u,y+4.65,v,.34,.34,.34,0xf3efe4,0,pole)
 }
 offset-=l
 }
}
fixedObjects()
const pavement=streets(),sky=skyTexture()
const pmrem=new T.PMREMGenerator(R),daylight=pmrem.fromEquirectangular(sky).texture
pmrem.dispose()
const reflection=new T.WebGLCubeRenderTarget(256,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
const probe=new T.CubeCamera(.5,S*2,reflection)
let glassMesh
for(const [geo,items] of batch){
 const mesh=new T.InstancedMesh(geo,geo===glassBox?glassMaterial:geo===cube?masonry():geo.stone?stoneMaterial():new T.MeshStandardMaterial(),items.length)
 if(items instanceof PartList)items.write(mesh)
 else items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(c))})
 if(geo===glassBox)glassMesh=mesh
 mesh.castShadow=mesh.receiveShadow=true;model.add(mesh)
}
batch.clear()
// 캠퍼스 전체를 덮는 반복 부품을 구역별로 나눠 화면과 그림자 범위 밖의 구역은 그리지 않게 한다. 모양·색·배치는 그대로다.
// 캠퍼스 전체가 보일 때는 호출 수가 적은 원래 한 덩어리를 쓴다.
const TILE=200,tiled=[]
function splitByTile(mesh){
 const {geometry:g,material,count,instanceMatrix:im,instanceColor:ic}=mesh,cells=new Map()
 for(let i=0;i<count;i++){
 const key=Math.floor(im.array[i*16+12]/TILE)+','+Math.floor(im.array[i*16+14]/TILE)
 if(!cells.has(key))cells.set(key,[]);cells.get(key).push(i)
 }
 if(cells.size<2)return mesh
 const whole=new T.Group(),group=new T.Group()
 for(const ids of cells.values()){
 const m=new T.InstancedMesh(g,material,ids.length)
 if(ic)m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(ids.length*3),3)
 ids.forEach((i,j)=>{
 m.instanceMatrix.array.set(im.array.subarray(i*16,i*16+16),j*16)
 if(ic)m.instanceColor.array.set(ic.array.subarray(i*3,i*3+3),j*3)
 })
 m.castShadow=mesh.castShadow;m.receiveShadow=mesh.receiveShadow;m.renderOrder=mesh.renderOrder;m.visible=mesh.visible
 group.add(m)
 }
 mesh.parent.add(whole);whole.add(mesh,group);tiled.push([mesh,group])
 return whole
}
const repeated=[]
model.traverse(m=>{
 if(!m.isInstancedMesh||!m.frustumCulled||m.children.length||pickables.includes(m)||m.customDepthMaterial||Object.keys(m.userData).length)return
 if(m.count*(m.geometry.index||m.geometry.attributes.position).count/3>20000)repeated.push(m)
})
for(const m of repeated){m.updateMatrix();if(!m.matrix.equals(new T.Matrix4()))continue;const split=splitByTile(m);if(m===glassMesh)glassMesh=split}
// 넓은 지면과 포장은 원래 메시를 남겨 두고, 가까이 볼 때만 같은 정점을 100m 구역별 색인으로 나눠 화면 밖을 건너뛴다.
// 학교별 코드가 걷기 전에 고친 지면도 반영하도록 지면은 처음 보일 때, 포장은 여는 동안 나눈다.
const sheets=new Map()
function splitSheet(mesh){
 const g=mesh.geometry,P=g.attributes.position.array,I=g.index?.array,n=(I?I.length:P.length/3)/3,size=100
 // 구역 번호를 세어 한 번에 늘어놓는다. 처음 확대할 때 화면이 멈칫하지 않게 객체를 만들지 않는다.
 const ids=new Map(),cell=new Uint16Array(n),count=[],box=[]
 for(let i=0,k=0;i<n;i++,k+=3){
  const a=(I?I[k]:k)*3,b=(I?I[k+1]:k+1)*3,c=(I?I[k+2]:k+2)*3
  const key=Math.floor((P[a]+P[b]+P[c])/3/size)*4096+Math.floor((P[a+2]+P[b+2]+P[c+2])/3/size)
  let q=ids.get(key)
  if(q===undefined){ids.set(key,q=count.length);count.push(0);box.push([1e9,1e9,1e9,-1e9,-1e9,-1e9])}
  cell[i]=q;count[q]++
  const B=box[q]
  for(const v of [a,b,c])for(let d=0;d<3;d++){const h=P[v+d];if(h<B[d])B[d]=h;if(h>B[d+3])B[d+3]=h}
 }
 const start=[0];for(const c of count)start.push(start.at(-1)+c)
 const next=start.slice(),order=new Uint32Array(n*3)
 for(let i=0,k=0;i<n;i++,k+=3){const o=next[cell[i]]++*3;order[o]=I?I[k]:k;order[o+1]=I?I[k+1]:k+1;order[o+2]=I?I[k+2]:k+2}
 const index=new T.BufferAttribute(order,1),group=new T.Group()
 count.forEach((c,q)=>{
  const part=new T.BufferGeometry(),B=box[q]
  for(const [name,a] of Object.entries(g.attributes))part.setAttribute(name,a)
  part.setIndex(index);part.setDrawRange(start[q]*3,c*3)
  part.boundingBox=new T.Box3(new T.Vector3(B[0],B[1],B[2]),new T.Vector3(B[3],B[4],B[5]));part.boundingSphere=part.boundingBox.getBoundingSphere(new T.Sphere())
  const m=new T.Mesh(part,mesh.material);m.receiveShadow=mesh.receiveShadow;m.renderOrder=mesh.renderOrder;m.raycast=()=>{};group.add(m)
 })
 mesh.updateWorldMatrix(true,false);group.matrixAutoUpdate=false;group.matrix.copy(mesh.matrixWorld);group.visible=false;scene.add(group)
 return {geometry:g,group}
}
const seen=m=>{for(;m;m=m.parent)if(!m.visible)return false;return true}
function useSheets(near){
 if(typeof pavement==='undefined')return
 for(const root of [pavement,pavement.walkOnly])for(const m of root.children){
  let s=sheets.get(m)
  const show=near&&seen(m)
  if(show&&s?.geometry!==m.geometry){
   if(!m.isMesh||m.isInstancedMesh||m===pavement.curbs||m.castShadow||m.children.length||!m.frustumCulled||Array.isArray(m.material)||m.material.transparent)continue
   if((m.geometry.index||m.geometry.attributes.position).count<60000)continue
   if(s)scene.remove(s.group)
   sheets.set(m,s=splitSheet(m))
  }
  if(!s)continue
  s.group.visible=show;m.layers.mask=show?0:1
 }
}
function useTiles(near){for(const [whole,parts] of tiled){whole.visible=!near;parts.visible=near};useSheets(near)}
useSheets(true);useSheets(false)

// 고정된 현관 배치를 기준으로 검사와 보행이 같은 후보 목록을 사용한다.
entrancesAt=makeEntranceIndex(targets)
