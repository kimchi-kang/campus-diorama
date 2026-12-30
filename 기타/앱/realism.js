// 실사 부품. 그림 대신 실제 형태로 유리판, 창틀, 돌벽의 창구멍, 부드러운 구석 음영을 만든다.
// 좌표틀 F = {at(s,o), r, sign, y}: s는 벽을 따라, o는 벽 바깥쪽, 높이는 y 기준(미터).
const real={bars:[],panes:null,id:0,
 add(m){m.userData.idx=real.id;m.userData.raised=true;model.add(m);pickables.push(m);return m},
 // 볼록한 윤곽을 바깥으로 d만큼 키운다(음수면 줄인다)
 grow(p,d){
  const n=p.length,c=[0,1].map(i=>p.reduce((a,q)=>a+q[i],0)/n)
  const line=j=>{const [x,z]=p[j],[a,b]=p[(j+1)%n],l=Math.hypot(a-x,b-z);let u=(b-z)/l,v=-(a-x)/l;if(u*(x-c[0])+v*(z-c[1])<0){u=-u;v=-v}return [u,v,u*x+v*z+d]}
  return p.map((_,j)=>{const [a,b,q]=line((j+n-1)%n),[u,v,w]=line(j),k=a*v-b*u;return [(q*v-b*w)/k,(a*w-q*u)/k]})
 },
 frame:(e,y)=>({at:e.at,r:e.r,sign:e.sign,y}),
 // 두 점을 잇는 벽. hint는 건물 안쪽의 한 점
 span(P,Q,hint,y){
  const L=Math.hypot(Q[0]-P[0],Q[1]-P[1]),r=-Math.atan2(Q[1]-P[1],Q[0]-P[0]),X=(P[0]+Q[0])/2,Z=(P[1]+Q[1])/2,sign=Math.sin(r)*(hint[0]-X)+Math.cos(r)*(hint[1]-Z)>0?-1:1
  return {L,r,sign,y,at:(s,o=0)=>[X+Math.cos(r)*s+Math.sin(r)*o*sign,Z-Math.sin(r)*s+Math.cos(r)*o*sign]}
 },
 bar(F,s,o,y,w,h,d,color){const [x,z]=F.at(s,o);dummy.position.set(x,F.y+y+h/2,z);dummy.rotation.set(0,F.r,0);dummy.scale.set(w,h,d);dummy.updateMatrix();real.bars.push([dummy.matrix.clone(),color])},
 pane(F,s0,s1,y0,y1,o,type,floor,tall,shade=1,seed=0){
  const q=real.panes??={p:[],n:[],u:[],a:[],b:[]},A=F.at(s0,o),B=F.at(s1,o),n=[Math.sin(F.r)*F.sign,Math.cos(F.r)*F.sign],id=rand(),t=.012*(id-.5),v=.012*(rand()-.5),N=[n[0]+Math.cos(F.r)*t,v,n[1]-Math.sin(F.r)*t]
  const V=[[A,y0,s0],[B,y0,s1],[B,y1,s1],[A,y0,s0],[B,y1,s1],[A,y1,s0]]
  for(const [P,y,s] of F.sign>0?V:[V[0],V[2],V[1],V[3],V[5],V[4]]){q.p.push(P[0],F.y+y,P[1]);q.n.push(...N);q.u.push(s+seed*40,y-floor);q.a.push(type,id,tall,shade);q.b.push(Math.cos(F.r),-Math.sin(F.r),n[0],n[1])}
 },
 // 유리 커튼월. rows=[아래,위,종류(0 투명,1 밝은 불투명,2 푸른 투명)], floors=층 바닥 높이들
 curtain(F,s0,s1,rows,{o=0,pitch=1.16,floors=[0],shade=1,frame=0x8d9b9c,deep=.13,wide=.055,seed=0,cap=true,open=0}={}){
  const n=Math.max(1,Math.round((s1-s0)/pitch)),w=(s1-s0)/n,lo=rows[0][0],hi=rows.at(-1)[1]
  for(const [a,b,type,sh] of rows){
   const i=Math.max(0,floors.findLastIndex(f=>f<=a+.05)),fl=floors[i],tall=(floors[i+1]??hi+.4)-fl
   for(let j=0;j<n;j++){
    const x0=s0+j*w,x1=x0+w
    // 열린 환기창: 아래가 바깥으로 밀려 나온다
    if(type!==1&&open&&rand()<open&&b-a>.7){real.bar(F,(x0+x1)/2,o+.16,a+.05,w-.1,.05,.3,0x6f7b7d);real.pane(F,x0+.06,x1-.06,a+.08,b-.06,o+.2,type,fl,tall,shade*(sh??1),seed);for(const e of [x0+.06,x1-.06])real.bar(F,e,o+.12,a+.08,.05,b-a-.14,.22,0x6f7b7d)}
    else real.pane(F,x0,x1,a,b,o,type,fl,tall,shade*(sh??1),seed)
   }
   real.bar(F,(s0+s1)/2,o+.02,a-wide/2,s1-s0,wide,deep*.75,frame)
  }
  if(cap)real.bar(F,(s0+s1)/2,o+.02,hi-wide/2,s1-s0,wide,deep*.75,frame)
  for(let j=0;j<=n;j++)real.bar(F,s0+j*w,o+.03,lo,wide,hi-lo,deep,frame)
 },
 // 두께 있는 돌벽. 구멍은 진짜로 뚫리고 안쪽에 창틀과 유리가 들어간다. holes=[왼쪽,오른쪽,아래,위,가로 창틀 높이들]
 wall(F,s0,s1,y0,y1,holes,{o=0,depth=.5,skin,inset=.32,floor=4.2,sill=true}={}){
  const flip=F.sign,shape=new T.Shape([[s0,y0],[s1,y0],[s1,y1],[s0,y1]].map(q=>new T.Vector2(...q)))
  for(const [a,b,c,d] of holes)shape.holes.push(new T.Path([[a,c],[b,c],[b,d],[a,d]].map(q=>new T.Vector2(...q))))
  const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false});g.translate(0,0,-depth/2)
  const m=new T.Mesh(g,skin),[x,z]=F.at(0,o-depth/2);m.position.set(x,F.y,z);m.rotation.y=F.r;m.castShadow=m.receiveShadow=true;real.add(m)
  for(const [a,b,c,d,bars=[]] of holes){
   const O=o-inset,k=.055;real.pane(F,a,b,c,d,O,0,Math.floor(c/floor)*floor,floor,.9,a)
   for(const e of [a+k/2,b-k/2])real.bar(F,e,O+.03,c,k,d-c,.09,0x4a5255)
   for(const e of [c,d-k,...bars])real.bar(F,(a+b)/2,O+.03,e,b-a,k,.09,0x4a5255)
   if(sill)real.bar(F,(a+b)/2,o-.1,c-.06,b-a+.1,.07,.42,0xb9b7b0)
  }
  return m
 },
 // 구석 음영. 벽(세로) 또는 바닥(가로)에 진해졌다 옅어지는 그늘을 덧댄다. y0쪽 또는 o0쪽이 진하다.
 soft(F,s0,s1,a,b,at,power=.4,flat=false){
  const g=new T.BufferGeometry(),v=[],c=[],P=(s,q)=>{const [x,z]=F.at(s,flat?q:at);return [x,F.y+(flat?at:q),z]}
  const n=6;for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,q0=lerp(a,b,t0),q1=lerp(a,b,t1),k0=power*(1-t0)**2,k1=power*(1-t1)**2,A=P(s0,q0),B=P(s1,q0),C=P(s1,q1),E=P(s0,q1);v.push(...A,...B,...C,...A,...C,...E);for(const k of [k0,k0,k1,k0,k1,k1])c.push(.03,.04,.05,k)}
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(c,4))
  const m=new T.Mesh(g,real.shade??=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6}));m.renderOrder=2;model.add(m)
 },
 // 윤곽(월드 좌표)을 두께 h의 판으로. top이면 윗면 색을 따로 준다
 plate(outline,y,h,skin,holes=[]){
  const sh=new T.Shape(shapePoints(outline));for(const q of holes)sh.holes.push(new T.Path(shapePoints(q)))
  const g=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);const m=new T.Mesh(g,skin);m.position.y=y;m.castShadow=m.receiveShadow=true;return real.add(m)
 },
 // 줄눈 홈이 파인 화강석 원기둥
 column(x,z,y,h,r,step=1.15){
  const q=[[r+.09,0],[r+.09,.16],[r,.2]];for(let a=step;a<h-.3;a+=step)q.push([r,a-.02],[r-.028,a-.012],[r-.028,a+.012],[r,a+.02]);q.push([r,h])
  const m=new T.Mesh(new T.LatheGeometry(q.map(a=>new T.Vector2(...a)),32),real.granite());m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;real.add(m)
 },
 granite(color=0xc3c4c0){
  real.skins??=new Map();if(real.skins.has(color))return real.skins.get(color)
  const c=surface(256);c.fillStyle='#f0f0ee';c.fillRect(0,0,256,256);for(let i=0;i<9000;i++){c.fillStyle=pick(['rgba(70,72,74,.2)','rgba(255,255,255,.4)','rgba(130,126,120,.2)']);c.fillRect(rand()*256,rand()*256,1.5,1.5)}
  const map=texture(c);map.repeat.set(4,10);const m=new T.MeshStandardMaterial({color,map,roughness:.72});real.skins.set(color,m);return m
 },
 // 모아 둔 유리와 창틀을 한 번에 올린다
 finish(id){
  const done=m=>{m.userData.windowPart=m.isInstancedMesh?'frame':'pane';m.userData.idx=id;m.userData.raised=true;m.castShadow=m.receiveShadow=true;model.add(m);return m}
  if(real.bars.length){const m=new T.InstancedMesh(cube,real.metal??=new T.MeshStandardMaterial({roughness:.42,metalness:.35}),real.bars.length),c=new T.Color();real.bars.forEach(([q,k],i)=>{m.setMatrixAt(i,q);m.setColorAt(i,c.set(k))});done(m);real.bars=[]}
  if(real.panes){const q=real.panes,g=new T.BufferGeometry();for(const [n,v,k] of [['position',q.p,3],['normal',q.n,3],['aRoom',q.u,2],['aPane',q.a,4],['aWay',q.b,4]])g.setAttribute(n,new T.Float32BufferAttribute(v,k));pickables.push(done(new T.Mesh(g,real.glass())));real.panes=null}
 },
 glass(){
  if(real.skin)return real.skin
  const m=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.05,ior:2.05,envMapIntensity:1.05})
  m.customProgramCacheKey=()=>'pane'
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{uStreet:streetCube,uStreetMix:streetMix,uOrigin:streetOrigin})
   s.vertexShader='attribute vec2 aRoom;attribute vec4 aPane;attribute vec4 aWay;varying vec2 vRoom;varying vec4 vPane;varying vec4 vWay;varying vec3 vPlace;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRoom=aRoom;vPane=aPane;vWay=aWay;vPlace=(modelMatrix*vec4(position,1.)).xyz;')
   s.fragmentShader=`varying vec2 vRoom;varying vec4 vPane;varying vec4 vWay;varying vec3 vPlace;uniform samplerCube uStreet;uniform float uStreetMix;uniform vec3 uOrigin;vec3 paneRoom=vec3(0.);
float ph(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
`+s.fragmentShader
   .replace('#include <map_fragment>',`{
 vec3 V=isOrthographic?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(cameraPosition-vPlace);
 vec3 d=-V;float dx=dot(d,vec3(vWay.x,0.,vWay.y)),dn=max(-dot(d,vec3(vWay.z,0.,vWay.w)),.08),H=vPane.z,shade=vPane.w;
 if(vPane.x>.5&&vPane.x<1.5){
  // 뒤에 단열 패널을 댄 유리: 판마다 밝기가 조금씩 다르다
  diffuseColor.rgb=vec3(.56,.655,.63)*(.9+.2*vPane.y)*shade;
 }else{
  float bay=floor(vRoom.x/3.48),floorId=floor(vPlace.y/3.9),k=ph(vec2(bay,floorId)),far=5.+4.*ph(vec2(bay+7.,floorId));
  float tc=d.y>.001?(H-.55-vRoom.y)/d.y:99.,tf=d.y<-.001?vRoom.y/-d.y:99.,tb=far/dn,t=min(tb,min(tc,tf));
  vec2 at=vec2(vRoom.x+dx*t,dn*t);vec3 c;
  if(t==tc){c=vec3(.17,.18,.175);float lamp=step(fract(at.x/2.32),.16)*step(fract(at.y/2.4),.3);c+=lamp*step(.55,k)*vec3(.62,.6,.54);}
  else if(t==tf)c=vec3(.085,.08,.072);
  else{c=mix(vec3(.12,.125,.12),vec3(.2,.19,.17),ph(vec2(floor(at.x/3.48),floorId+3.)));float y=vRoom.y+d.y*t;c*=y<1.?.55:1.;c*=.75+.25*step(.12,fract(at.x/1.74));}
  c*=exp(-at.y*.13)*1.15;
  // 반쯤 내린 블라인드
  float drop=k<.36?0.:H*(.12+.42*fract(k*7.7)),top=H-.55;
  if(vRoom.y>top-drop&&vPane.x<.5){float w=max(fwidth(vRoom.y)*20.,.001);c=mix(c,vec3(.33,.35,.34)*(.86+.14*mix(sin(vRoom.y*125.),0.,min(w,1.))),.72);}
  vec3 tint=vPane.x>1.5?vec3(.62,.84,.98):vec3(.74,.88,.86);
  paneRoom=c*tint*shade*(vPane.x>1.5?1.5:1.);diffuseColor.rgb=vec3(.02,.028,.03);
 }
}`)
   .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=paneRoom*.8;')
   .replace('#include <lights_fragment_maps>',`#include <lights_fragment_maps>
 #if defined(RE_IndirectSpecular)
 {vec3 gap=vPlace-uOrigin;float near=(1.-smoothstep(30.,95.,length(gap)))*uStreetMix;
 if(near>.01){vec3 W=isOrthographic?vec3(0.,1.,0.):normalize(cameraPosition-vPlace),N2=inverseTransformDirection(normal,viewMatrix),ray=reflect(-W,N2);radiance=mix(radiance,textureCube(uStreet,normalize(ray+clamp(gap/46.,vec3(-.5),vec3(.5)))).rgb*.9,near*.8);}
 radiance*=mix(.35,1.,smoothstep(.45,1.,vPane.w));
 #ifdef USE_CLEARCOAT
 #endif
 }
 #endif`)
  }
  return real.skin=m
 }
}
