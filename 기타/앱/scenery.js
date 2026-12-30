// 하늘, 나무, 도로 표면, 건물이 아닌 구조물
function skyTexture(){
 const W=1536,H=768,ctx=surface(W,H),img=ctx.createImageData(W,H),d=img.data
 const grid=new Float32Array(65536).map(()=>rand())
 const noise=(x,y)=>{
 const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v)
 const at=(a,b)=>grid[((b&255)<<8)|(a&255)]
 return lerp(lerp(at(i,j),at(i+1,j),u),lerp(at(i,j+1),at(i+1,j+1),u),v)
 }
 const sunDir=new T.Vector3(-1,1.45,.64).normalize(),mix3=(a,b,t)=>a.map((q,i)=>lerp(q,b[i],t))
 for(let j=0;j<H;j++){
 const lat=(.5-(j+.5)/H)*Math.PI,y=Math.sin(lat),r=Math.cos(lat)
 for(let i=0;i<W;i++){
 const lon=((i+.5)/W-.5)*2*Math.PI,x=r*Math.cos(lon),z=r*Math.sin(lon),o=(j*W+i)*4
 let c
 if(y>=0){
 c=mix3([206,221,230],[58,112,176],Math.pow(y,.52))
 const s=Math.max(0,x*sunDir.x+y*sunDir.y+z*sunDir.z)
 c=mix3(c,[255,246,226],Math.min(1,Math.pow(s,9)*.28+Math.pow(s,260)*1.2))
 const px=x/(y+.16)*1.5+40,pz=z/(y+.16)*1.5+40
 let f=0,a=.5,q=1
 for(let k=0;k<5;k++){f+=a*noise(px*q+k*13,pz*q+k*7);q*=2.13;a*=.5}
 const cover=clamp((f-.5)/.2,0,1)*clamp(y*7,0,1)
 c=mix3(c,mix3([255,255,254],[196,205,214],clamp((f-.6)*3.4,0,1)),cover*cover*(3-2*cover)*.86)
 }else c=mix3([200,208,206],[112,113,100],Math.min(1,-y*5))
 d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=255
 }
 }
 ctx.putImageData(img,0,0)
 const map=texture(ctx);map.wrapT=T.ClampToEdgeWrapping;map.mapping=T.EquirectangularReflectionMapping;return map
}

// 잎 덩어리 텍스처. 투명 영역에도 잎 색을 채워 멀리서 검은 테두리가 생기지 않게 한다.
function leafTexture(needle){
 const N=256,ctx=surface(N)
 const tones=needle?['#567a50','#648a58','#47693f','#73965f']:['#6b8646','#56733c','#7e9753','#466033','#758f4a']
 for(let i=0;i<(needle?2100:1050);i++){
 const a=rand()*6.283,r=Math.sqrt(rand())*N*.44,x=N/2+Math.cos(a)*r,y=N/2+Math.sin(a)*r
 ctx.fillStyle=pick(tones);ctx.beginPath()
 if(needle)ctx.ellipse(x,y,5.5,.85,a+(rand()-.5)*1.4,0,7);else ctx.ellipse(x,y,3+rand()*3.4,1.9+rand()*1.5,rand()*6.283,0,7)
 ctx.fill()
 }
 const img=ctx.getImageData(0,0,N,N),q=img.data,base=needle?[88,122,80]:[104,134,66]
 for(let i=0;i<q.length;i+=4)if(q[i+3]<128){q[i]=base[0];q[i+1]=base[1];q[i+2]=base[2]}
 const t=new T.DataTexture(new Uint8Array(q.buffer.slice(0)),N,N)
 t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=4;t.needsUpdate=true
 return t
}
// 높이 1인 나무. 잎 카드의 법선은 수관 중심에서 바깥을 향하게 해서 덩어리째 음영이 진다.
function crownGeometry(type){
 const xyz=[],nor=[],uv=[],shade=[],n=type==='willow'?96:type==='cone'?64:type==='bush'?30:type==='pine'?62:58
 const v=new T.Vector3(),X=new T.Vector3(),Y=new T.Vector3(),c=new T.Vector3(),e=new T.Euler()
 for(let i=0;i<n;i++){
 let size
 if(type==='cone'){
 const h=.14+.84*(i/n),r=(1-h)*.27*(.55+.45*rand())+.012,a=i*2.4
 c.set(Math.cos(a)*r,h,Math.sin(a)*r);size=.13+.17*(1-h)
 }else if(type==='willow'){
 // 버드나무: 둥근 머리에서 가지가 발처럼 늘어진다
 const a=i*2.4,k=i%6,r=k<2?.22*Math.sqrt(rand()):.2+.2*rand();c.set(Math.cos(a)*r,k<2?.78+rand()*.16:.8-k*.1+rand()*.06-(r-.2)*.4,Math.sin(a)*r);size=.24
 }else if(type==='pine'){
 // 소나무: 납작한 솔잎 뭉치가 층층이 떠 있다
 const b=i%7,ba=b*2.4+.5,br=b?.1+.17*((b*37%10)/10):0,by=[.93,.86,.8,.72,.66,.58,.76][b],a=rand()*6.283,q=Math.sqrt(rand());size=.13+rand()*.08
 c.set(Math.cos(ba)*br+Math.cos(a)*q*.15,by+(rand()-.5)*.06,Math.sin(ba)*br+Math.sin(a)*q*.15)
 }else if(type==='bush'){
 const u=rand()*1.6-.6,a=rand()*6.283,q=Math.sqrt(1-u*u*.98),k=.7+.3*rand()
 c.set(Math.cos(a)*q*.42*k,.42+u*.42*k,Math.sin(a)*q*.42*k);size=.34+rand()*.14
 }else{
 const u=rand()*2-1,a=rand()*6.283,q=Math.sqrt(1-u*u),k=.62+.38*rand()
 c.set(Math.cos(a)*q*.36*k,.66+u*(type==='wide'?.21:.29)*k,Math.sin(a)*q*.36*k);size=.21+rand()*.13
 }
 if(type==='pine')e.set(-1.57+(rand()-.5)*1.5,rand()*6.283,(rand()-.5)*.9,'YXZ');else if(type==='willow'&&i%6>1)e.set((rand()-.5)*.25,rand()*6.283,(rand()-.5)*.16);else e.set((rand()-.5)*2.2,rand()*6.283,(rand()-.5)*1.4)
 X.set(1,0,0).applyEuler(e).multiplyScalar(size/2);Y.set(0,1,0).applyEuler(e).multiplyScalar(size/2*(type==='willow'&&i%6>1?1.5:1))
 const inner_=.62+.38*Math.min(1,Math.hypot(c.x,c.z)/.3+Math.max(0,c.y-.6)*1.4)
 for(const [s,t] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
 v.copy(c).addScaledVector(X,s).addScaledVector(Y,t);xyz.push(v.x,v.y,v.z)
 v.x*=2.4;v.y=(v.y-(type==='cone'?.35:type==='bush'?.15:type==='pine'?.68:.58))*2.2;v.z*=2.4;v.normalize();nor.push(v.x,v.y,v.z)
 uv.push((s+1)/2,(t+1)/2);shade.push(inner_,inner_,inner_)
 }
 }
 const g=new T.BufferGeometry()
 for(const [k,a,m] of [['position',xyz,3],['normal',nor,3],['uv',uv,2],['color',shade,3]])g.setAttribute(k,new T.Float32BufferAttribute(a,m))
 return g
}
function plantTrees(list){
 const kinds=[['round',false],['wide',false],['cone',true],['pine',true],['willow',false]],lots=kinds.map(()=>[])
 // 같은 종이 무리 지어 자라도록 20m 격자마다 주로 심는 종을 정한다.
 for(const [x,z,fixed,manual] of list){
 if(manual?.kind==='tree'){
  lots[kinds.findIndex(([shape])=>shape===manual.shape)].push([x,z,manual.height,manual])
  continue
 }
 if(skipGenerated('tree',x,z))continue
 const zone=Math.abs(Math.sin(Math.floor(x/38)*12.9898+Math.floor(z/38)*78.233)*43758.5453)%1
 const t=zone<.18?(rand()<.8?2:3):zone<.48?(rand()<.85?3:0):zone<.75?(rand()<.85?0:1):(rand()<.8?1:0)
 if(fixed===4){lots[4].push([x,z,8+rand()*4]);continue}
 lots[t].push([x,z,t===2?8+rand()*7:t===3?7+rand()*5:t===1?5.5+rand()*4:7+rand()*5])
 }
 const trunk=new T.CylinderGeometry(.013,.024,.7,7).translate(0,.33,0)
 const pineTrunk=new T.CylinderGeometry(.011,.023,.92,7,6).translate(0,.44,0);{const q=pineTrunk.attributes.position;for(let i=0;i<q.count;i++){const y=q.getY(i);q.setX(i,q.getX(i)+Math.sin(y*6.2)*.022*Math.min(1,y*2));q.setZ(i,q.getZ(i)+Math.sin(y*4.7+1)*.016*Math.min(1,y*2))}pineTrunk.computeVertexNormals()}
 kinds.forEach(([shape,needle],t)=>{
 const items=lots[t];if(!items.length)return
 const material=new T.MeshStandardMaterial({map:leafTexture(needle),alphaTest:.42,side:T.DoubleSide,vertexColors:true,roughness:.92,envMapIntensity:.55})
 material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','1.0'))}
 matte(material)
 const crown=new T.InstancedMesh(crownGeometry(shape),material,items.length)
 const stem=new T.InstancedMesh(shape==='pine'?pineTrunk:trunk,new T.MeshStandardMaterial({color:shape==='pine'?0x7b6153:needle?0x6b5545:0x5f5246,roughness:1}),items.length)
 const color=new T.Color()
 items.forEach(([x,z,h,f],i)=>{
 if(f){
  const yaw=-(f.angle||0)*Math.PI/180,tilt=(f.lean||0)*Math.PI/180
  dummy.position.set(x,level(x,z),z)
  dummy.rotation.set(0,yaw,tilt,'YXZ')
  const g=crown.geometry
  if(!g.boundingBox)g.computeBoundingBox()
  const box=g.boundingBox,wide=f.width/Math.max(.01,box.max.x-box.min.x,box.max.z-box.min.z)
  dummy.scale.set(wide,h/box.max.y,wide);dummy.updateMatrix()
  crown.setMatrixAt(i,dummy.matrix);crown.setColorAt(i,color.set(f.color))
  dummy.scale.set(f.trunk/.048,h,f.trunk/.048);dummy.updateMatrix()
  stem.setMatrixAt(i,dummy.matrix);dummy.rotation.order='XYZ'
  return
 }
 const wide=h*(.85+rand()*.35)
 dummy.position.set(x,level(x,z)-.12,z);dummy.rotation.set(0,rand()*6.283,0);dummy.scale.set(wide,h,wide);dummy.updateMatrix()
 crown.setMatrixAt(i,dummy.matrix);stem.setMatrixAt(i,dummy.matrix)
 crown.setColorAt(i,color.setHSL(.2+rand()*.09,.16+rand()*.2,.72+rand()*.2))
 })
 for(const m of [crown,stem]){m.castShadow=m.receiveShadow=true;model.add(m)}
 })
}

// 구역의 긴 변을 기준으로 한 좌표축. 주차선과 운동장 구획선에 쓴다.
function parkingFrame(p){
 let best=0,r=0
 eachEdge(p,(x,z,a,b,len,rot)=>{if(len>best){best=len;r=rot}})
 const c=Math.cos(r),s=Math.sin(r),u=p.map(([x,z])=>x*c-z*s),v=p.map(([x,z])=>x*s+z*c)
 return {r,c,s,u0:Math.min(...u),u1:Math.max(...u),v0:Math.min(...v),v1:Math.max(...v)}
}

// 차도 위치 조회. 교차부에서 보도와 연석이 차도를 덮지 않도록 잘라낼 때 쓴다.
const lanes=new Map()
D.roads.forEach(([w,p,o],id)=>{
 if(!campusSpec.vehicle(w,o)||p.length<2)return
 for(let i=1;i<p.length;i++){
 const [a,b]=p[i-1],[c,d]=p[i],pad=(o?.widths?Math.max(o.widths[i-1],o.widths[i]):w)/2+3
 for(let x=Math.floor((Math.min(a,c)-pad)/24);x<=Math.floor((Math.max(a,c)+pad)/24);x++)for(let z=Math.floor((Math.min(b,d)-pad)/24);z<=Math.floor((Math.max(b,d)+pad)/24);z++){
 const key=x+','+z;if(!lanes.has(key))lanes.set(key,[]);lanes.get(key).push([a,b,c,d,w/2,id,i])
 }
 }
})
function laneHalf(r,i,a,b,c,d,x,z){
 if(!r[2]?.widths)return r[0]/2
 return campusSpec.width(r[0],r[2],i,Math.min(1,Math.hypot(x-a,z-b)/(Math.hypot(c-a,d-b)||1)))/2
}
function onLane(x,z,self,extra=0){
 return (lanes.get(Math.floor(x/24)+','+Math.floor(z/24))||[]).some(([a,b,c,d,w,id,i])=>{
 if(id===self)return false
 const [u,v]=closestPoint(x,z,a,b,c,d);return Math.hypot(x-u,z-v)<laneHalf(D.roads[id],i,a,b,c,d,u,v)+extra
 })
}

// 차도 위인지
function onRoad(x,z,extra=0){
 return (lanes.get(Math.floor(x/24)+','+Math.floor(z/24))||[]).some(([a,b,c,d,,id,i])=>{const r=D.roads[id];if(!r||!campusSpec.vehicle(r[0],r[2]))return false;const w=r[0];const [u,v]=closestPoint(x,z,a,b,c,d);return Math.hypot(x-u,z-v)<laneHalf(r,i,a,b,c,d,u,v)+extra})
}
// 지형 위에 다각형을 잘게 나눠 덮는다.
function drape(p,lift,step,material,uvOf){
 const geo=new T.ShapeGeometry(new T.Shape(shapePoints(p))).rotateX(-Math.PI/2).toNonIndexed(),ps=geo.attributes.position,out=[],uv=[]
 function split(a,b,c,deep){
 const ab=a.distanceTo(b),bc=b.distanceTo(c),ca=c.distanceTo(a)
 if(Math.max(ab,bc,ca)>step&&deep<14){
 if(bc>=ab&&bc>=ca)[a,b,c]=[b,c,a];else if(ca>=ab)[a,b,c]=[c,a,b]
 const m=a.clone().lerp(b,.5);split(a,m,c,deep+1);split(m,b,c,deep+1);return
 }
 for(const q of [a,b,c]){out.push(q.x,level(q.x,q.z)+lift,q.z);uv.push(...(uvOf?uvOf(q.x,q.z):[q.x/4,q.z/4]))}
 }
 for(let i=0;i<ps.count;i+=3)split(...[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(ps,i+j)),0)
 const shape=new T.BufferGeometry()
 shape.setAttribute('position',new T.Float32BufferAttribute(out,3));shape.setAttribute('uv',new T.Float32BufferAttribute(uv,2));shape.computeVertexNormals()
 const mesh=new T.Mesh(shape,material);mesh.receiveShadow=true;return mesh
}

// 건물 윤곽으로 등록됐지만 건물이 아닌 구조물
function structure(kind,p,id){
 const box=p.reduce((q,[x,z])=>[Math.min(q[0],x),Math.min(q[1],z),Math.max(q[2],x),Math.max(q[3],z)],[1e9,1e9,-1e9,-1e9])
 const cx=(box[0]+box[2])/2,cz=(box[1]+box[3])/2,ground=level(cx,cz)
 const add=mesh=>{mesh.castShadow=mesh.receiveShadow=true;mesh.userData.idx=id;model.add(mesh);pickables.push(mesh);return mesh}
 const slab=(ring,y,h,color)=>add(new T.Mesh(new T.ExtrudeGeometry(new T.Shape(shapePoints(ring)),{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2).translate(0,y,0),new T.MeshStandardMaterial({color,roughness:.85})))
 if(kind==='deck'){
 const y=Math.max(...p.map(([x,z])=>level(x,z)))+4.3
 slab(p,y,.55,0xc9c6bd)
 eachEdge(p,(x,z,a,b,len,r)=>{
 if(len<.4)return
 part((x+a)/2,y+1.55,(z+b)/2,len,.07,.07,0x5d6467,r);part((x+a)/2,y+1.05,(z+b)/2,len,.04,.04,0x5d6467,r)
 for(let j=0;j<len;j+=1.6)part(lerp(x,a,j/len),y+.55,lerp(z,b,j/len),.05,1.05,.05,0x5d6467,r)
 for(let j=4;j<len-2;j+=9){
 const s=inside(p,(x+a)/2+Math.sin(r)*.6,(z+b)/2+Math.cos(r)*.6)?1:-1,u=lerp(x,a,j/len)+Math.sin(r)*s*.9,v=lerp(z,b,j/len)+Math.cos(r)*s*.9
 part(u,level(u,v)-.2,v,.62,y-level(u,v)+.2,.62,0xb9b6ad,0,pole)
 }
 })
 return y+.55
 }
 if(kind==='statue'){
 for(const [w,h,y] of [[9,.45,0],[6.4,.45,.45],[3.6,2.4,.9]])part(cx,ground+y,cz,w,h,w*.7,0xbdb6a8)
 const blob=(x,y,z,a,b,c,rx=0)=>{dummy.position.set(cx+x,ground+3.3+y,cz+z);dummy.rotation.set(rx,0,0);dummy.scale.set(a,b,c);dummy.updateMatrix();if(!batch.has(ball))batch.set(ball,[]);batch.get(ball).push([dummy.matrix.clone(),0xf1efe8])}
 blob(0,1.75,0,.52,.6,1.3,-.12);blob(0,2.45,1.15,.27,.85,.42,.62);blob(0,3.05,1.72,.19,.24,.55,.5);blob(0,1.45,-1.4,.12,.72,.2,-.35);blob(0,2.75,.92,.07,.62,.26,.62)
 for(const s of [-1,1]){blob(s*.27,.7,-.85,.15,.85,.18,.1);blob(s*.27,.7,.85,.14,.85,.16,-.05)}
 return ground+7
 }
 if(kind==='pavilion'){
 const w=Math.max(3,Math.min(box[2]-box[0],box[3]-box[1])*.8)
 part(cx,ground-.2,cz,w+.6,.6,w+.6,0xaaa595)
 for(const a of [-1,1])for(const b of [-1,1])part(cx+a*w*.4,ground+.4,cz+b*w*.4,.24,2.7,.24,0x7c4a35,0,pole)
 const roof=add(new T.Mesh(new T.ConeGeometry(w*.92,1.7,4).rotateY(Math.PI/4),new T.MeshStandardMaterial({color:0x4a4f4e,roughness:.8,flatShading:true})))
 roof.position.set(cx,ground+3.9,cz);return ground+4.7
 }
 if(kind==='gate'){
 const long=box[2]-box[0]>box[3]-box[1],n=2,W=Math.max(box[2]-box[0],box[3]-box[1])
 for(let i=0;i<n;i++){const o=(i/(n-1)-.5)*W*.86,x=cx+(long?o:0),z=cz+(long?0:o);part(x,level(x,z)-.2,z,1.5,4.6,1.5,0xc0b9ab);part(x,level(x,z)+4.4,z,1.8,.3,1.8,0xa9a294)}
 return ground+4.7
 }
 // 온실: 투명 외피와 철골 틀
 const f=parkingFrame(p),W=f.u1-f.u0,depth=f.v1-f.v0,at=(u,v)=>[u*f.c+v*f.s,-u*f.s+v*f.c],eave=2.9,bays=Math.max(1,Math.round(depth/8)),span=depth/bays,peak=eave+span*.27
 const skin=new T.MeshStandardMaterial({color:0xdcebea,transparent:true,opacity:.34,roughness:.08,side:T.DoubleSide,depthWrite:false})
 const xyz=[],quad=(...q)=>{for(const i of [0,1,2,0,2,3])xyz.push(...q[i])},pt=(u,v,y)=>{const [x,z]=at(u,v);return [x,ground+y,z]}
 for(let b=0;b<bays;b++){
 const v=f.v0+b*span,m=v+span/2,e=v+span
 quad(pt(f.u0,v,eave),pt(f.u1,v,eave),pt(f.u1,m,peak),pt(f.u0,m,peak));quad(pt(f.u0,m,peak),pt(f.u1,m,peak),pt(f.u1,e,eave),pt(f.u0,e,eave))
 for(const u of [f.u0,f.u1]){quad(pt(u,v,0),pt(u,e,0),pt(u,e,eave),pt(u,v,eave));xyz.push(...pt(u,v,eave),...pt(u,e,eave),...pt(u,m,peak))}
 const ribs=Math.max(2,Math.round(W/3))
 for(let j=0;j<=ribs;j++){
 const u=lerp(f.u0,f.u1,j/ribs)
 for(const w of [v,e]){const [x,z]=at(u,w);part(x,ground,z,.08,eave,.08,0xa9b0b0)}
 for(const s of [-1,1]){const [x,z]=at(u,m+s*span/4);dummy.position.set(x,ground+(eave+peak)/2,z);dummy.rotation.set(s*Math.atan2(peak-eave,span/2),f.r,0,'YXZ');dummy.scale.set(.07,.07,Math.hypot(span/2,peak-eave));dummy.updateMatrix();batch.get(cube).push([dummy.matrix.clone(),0xa9b0b0])}
 }
 }
 for(const v of [f.v0,f.v1])quad(pt(f.u0,v,0),pt(f.u1,v,0),pt(f.u1,v,eave),pt(f.u0,v,eave))
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.computeVertexNormals()
 const shell=add(new T.Mesh(geo,skin));shell.castShadow=false
 return ground+peak
}

// 각도는 +X에서 +Z 쪽으로 잰 도 단위. 표지판은 글자를 읽는 사람이 있는 방향이다.
function skipGenerated(kind,x,z){
 return measured.exclude?.some(a=>a.kind===kind&&Math.hypot(x-a.at[0],z-a.at[1])<=a.radius)||
  measured.fixtures?.some(f=>f.kind===kind&&Math.hypot(x-f.at[0],z-f.at[1])<.35)
}
function fixedObjects(scope){
 const trees=[]
 for(const f of measured.fixtures||[]){
  const [x,z]=f.at,a=(f.angle||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a),h=f.height,w=f.width
  if(scope&&Math.hypot(scope.x-x,scope.z-z)>scope.extent*1.42+(f.length||0)+(w||0)*(f.count||1))continue
  const at=(u,v)=>[x+c*u-s*v,z+s*u+c*v],y=level(x,z),r=-a
  const box=(u,v,b,W,H,L,color=f.color,geo=cube)=>{
   const [X,Z]=at(u,v);part(X,b,Z,W,H,L,color,r,geo)
  }
  const label=(u,v,b,W,H,text)=>{
   const ctx=surface(512,128)
   ctx.fillStyle=f.color;ctx.fillRect(0,0,512,128)
   ctx.fillStyle='#ffffff';ctx.font='bold 78px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.fillText(text,256,64,490)
   const m=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshStandardMaterial({map:texture(ctx),side:T.DoubleSide}))
   const [X,Z]=at(u,v)
   m.position.set(X,b,Z);m.rotation.y=r+(f.kind==='garage'?-1:1)*Math.PI/2;model.add(m)
  }
  if(f.kind==='tree'){trees.push([x,z,null,f]);continue}
  if(f.kind==='lamp'){
   box(0,0,y,.16,h,.16,f.color,pole);box(0,0,y,.36,.45,.36,f.color,pole)
   for(const side of f.heads===2?[1,-1]:[1]){
    if(f.arm)box(f.arm*side/2,0,y+h-.12,f.arm,.11,.11)
    box(f.arm*side,0,y+h-.25,.66,.15,.36)
    box(f.arm*side,0,y+h-.29,.54,.04,.29,'#efe8cc')
   }
  }
  if(f.kind==='bench'){
   for(const v of [-w*.38,w*.38])box(0,v,y,.5,.42,.08,'#494c4b')
   for(const u of [-.2,0,.2])box(u,0,y+.42,.18,.065,w)
   for(const b of [.59,.76])box(-.24,0,y+b,.08,.14,w)
  }
  if(f.kind==='sign'){
   box(0,0,y,.084,h,.084,'#666b68',pole)
   label(.06,0,y+h,w,Math.min(w*.45,h*.75),f.text)
  }
  if(f.kind==='parking'){
   for(let k=0;k<=f.count;k++){
    const v=k*w
    for(let i=0;i<f.length;i++){
     const span=Math.min(1,f.length-i),u=i+span/2
     box(u,v,level(...at(u,v))+.095,span,.018,.09)
    }
    if(k<f.count)box(f.length-.5,v+w/2,level(...at(f.length-.5,v+w/2))+.1,.18,.14,w*.62,'#434343')
   }
  }
  if(f.kind==='garage'){
   const end=f.startY-f.drop
   const xyz=[]
   for(const [u,v] of [[0,-1],[0,1],[1,-1],[1,-1],[0,1],[1,1]]){
    const [X,Z]=at(u*f.length,v*w/2)
    xyz.push(X,f.startY-u*f.drop+.105,Z)
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.computeVertexNormals()
   const ramp=new T.Mesh(g,new T.MeshStandardMaterial({color:'#656662',side:T.DoubleSide}))
   ramp.receiveShadow=true;model.add(ramp)
   platforms.push((X,Z)=>{
    const u=(X-x)*c+(Z-z)*s,v=(Z-z)*c-(X-x)*s
    if(u>=0&&u<=f.length&&Math.abs(v)<=w/2)return f.startY-f.drop*u/f.length+.105
   })
   for(const side of [-1,1]){
    for(let i=0;i<f.length;i+=.5){
     const L=Math.min(.5,f.length-i),u=i+L/2,b=f.startY-f.drop*u/f.length
     box(u,side*(w/2+.14),b-.25,L,.94+f.startY-b,.28)
    }
    box(f.length,side*(w/2+.14),end,.65,h+.55,.3)
   }
   // 입구의 긴 방향은 진행 방향과 직각이다.
   box(f.length+.22,0,end,.12,h,w,'#20262a')
   box(f.length,0,end+h,.72,.54,w+.6)
   box(f.length-.8,0,end+h-.16,.11,.12,w-.16,'#eeb42e')
   label(f.length-.38,0,end+h+.26,w,.48,f.text)
  }
 }
 if(trees.length)plantTrees(trees)
}
const nearFixture=campusSpec.spatial(measured.fixtures||[],f=>{
 const [x,z]=f.at,r=1+(f.length||0)+(f.width||0)+(f.trunk||0)
 return [x-r,z-r,x+r,z+r]
})
function fixedObstacle(x,z){
 if(!measured.fixtures?.length)return false
 return nearFixture(x,z,f=>{
  const dx=x-f.at[0],dz=z-f.at[1],a=(f.angle||0)*Math.PI/180,u=dx*Math.cos(a)+dz*Math.sin(a),v=dz*Math.cos(a)-dx*Math.sin(a)
  if(f.kind==='garage')return u>=0&&u<f.length+.3&&Math.abs(v)<f.width/2+.3&&(u>=f.length-.1||Math.abs(v)>f.width/2-.1)
  if(f.kind==='bench')return Math.abs(u)<.43&&Math.abs(v)<f.width/2+.1
  if(f.kind==='parking')return false
  return dx*dx+dz*dz<((f.trunk??.17)/2+.18)**2
 })
}
