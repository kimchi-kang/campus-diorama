// 건물별 전용 설계 도구. designs/<학교>.js가 실제 사진을 보고 적은 설계를 이 도구로 짓는다.
// 단위는 미터. 높이는 건물 앞 지면 기준이고, 벽 번호 j는 지도 윤곽의 j번째 점에서 시작하는 변이다.
// 벽 좌표: s = 변 가운데에서 옆으로(+는 다음 점 쪽), o = 벽에서 바깥으로(-는 안쪽).
const designs={},passages={},platforms=[]
function parseSpec(text){const [mat,form,floor]=text.split('/');return {mat,form,floor:+floor||undefined}}
function blueprint(name,n,p,ref,id,make){
 const xs=p.map(q=>q[0]),zs=p.map(q=>q[1]),title=name||ref||'이름 미등록 건물 '+(id+1)
 const mid=[(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...zs)+Math.max(...zs))/2]
 const grounds=p.map(([x,z])=>level(x,z)),y0=Math.max(level(...mid),Math.min(...grounds)+.6*(Math.max(...grounds)-Math.min(...grounds))),deep=Math.min(...grounds)-y0-.6
 let top=0,main=null,front=null
 const roofs=[],volumes_=[]
 const stores=new Map()
 const edgeOf=(poly,j)=>{
 const [x,z]=poly[j],[a,b]=poly[(j+1)%poly.length],L=Math.hypot(a-x,b-z),r=-Math.atan2(b-z,a-x),X=(x+a)/2,Z=(z+b)/2
 const sign=inside(poly,X+Math.sin(r)*.12,Z+Math.cos(r)*.12)?-1:1
 return {L,r,sign,at:(s,o=0)=>[X+Math.cos(r)*s+Math.sin(r)*o*sign,Z-Math.sin(r)*s+Math.cos(r)*o*sign]}
 }
 const register=m=>{m.userData.idx=id;m.userData.raised=true;m.castShadow=m.receiveShadow=true;model.add(m);pickables.push(m);return m}
 const k={
 id,p,mid,y0,
 windows:(j,w)=>measuredWindows(k,j,w),
 edge:(j,poly=p)=>edgeOf(poly,j),
 // 벽 j에 붙은 직사각형. o0이 바깥쪽, o1이 안쪽
 rect(j,s0,s1,o0,o1,poly=p){const e=edgeOf(poly,j);return [e.at(s0,o0),e.at(s1,o0),e.at(s1,o1),e.at(s0,o1)]},
 pick:(...ids)=>ids.map(i=>p[i]),
 // 벽 j를 안쪽으로 d만큼 밀어 넣은 윤곽
 pull(j,d,poly=p){const e=edgeOf(poly,j),q=poly.slice(),i=(j+1)%poly.length;q[j]=e.at(-e.L/2,-d);q[i]=e.at(e.L/2,-d);return q},
 // 벽 j의 s0~s1 구간을 깊이 d만큼 파낸 윤곽
 notch(j,s0,s1,d,poly=p){const e=edgeOf(poly,j),q=poly.slice();q.splice(j+1,0,e.at(s0),e.at(s0,-d),e.at(s1,-d),e.at(s1));return q},
 // 다각형 매스. faces는 '재질/입면/층고' 또는 {all, 벽번호:값}, 값이 배열이면 [[높이,'재질/입면'],…]로 층을 나눈다.
 // hi가 배열이면 꼭짓점마다 다른 지붕 높이(경사지붕)
 mass(poly,lo,hi,faces,opt={}){
 const count=poly.length,H=Array.isArray(hi)?hi:poly.map(()=>hi),peak=Math.max(...H),around=opt.round&&poly.reduce((a,q,j)=>a+Math.hypot(q[0]-poly[(j+1)%count][0],q[1]-poly[(j+1)%count][1]),0),spec=typeof faces==='object'&&!Array.isArray(faces)?faces:{all:faces}
 let walked=0
 for(let j=0;j<count;j++){
 const [x,z]=poly[j],[a,b]=poly[(j+1)%count],len=Math.hypot(a-x,b-z)
 if(len<.05)continue
 let from=lo<=0?deep:lo
 const value=spec[j]??spec.all
 if(value===null)continue
 const layers=Array.isArray(value)?value:[[peak,value]]
 for(const [until,text] of layers){
 const last=until>=Math.min(H[j],H[(j+1)%count])-.01,t0=last?H[j]:until,t1=last?H[(j+1)%count]:until
 const key=opt.surfaces?.[j]??opt.surfaces?.all??text
 if(!stores.has(key))stores.set(key,wallStore())
 pushFace(stores.get(key),[x,z,a,b,len],y0+from,y0+t0,y0+t1,parseSpec(text),id*3.7+(around?0:j*1.31),around?[walked,around]:undefined)
 from=until;if(last)break
 }
 walked+=len
 if(opt.cope!==null&&H[j]===H[(j+1)%count])part((x+a)/2,y0+H[j]-.16,(z+b)/2,len+.2,opt.eave?.3:.56,.34,opt.cope??0xc9cac6,-Math.atan2(b-z,a-x))
 if(!opt.surfaces&&lo<=0&&H[j]>6&&len>9&&!opt.round&&claddings[parseSpec(Array.isArray(value)?value.at(-1)[1]:value).mat]?.[1]<5.5&&(id*7+j*5)%3<2){const e=edgeOf(poly,j),[u,v]=e.at(-len/2+.45,.1);if(!inside(p,...e.at(-len/2+.45,1)))part(u,y0+deep,v,.12,H[j]-deep-.2,.12,0xaeb1af,0,pole)}
 if(opt.eave){const e=edgeOf(poly,j),[u,v]=e.at(0,opt.eave/2-.3);part(u,y0+H[j]-.05,v,len+opt.eave*1.6,opt.thick||.32,opt.eave+.6,opt.eaveColor??0xb9bbb8,e.r)}
 }
 const holes=opt.holes||[]
 for(const h of holes)h.forEach(([x,z],j)=>{
 const [a,b]=h[(j+1)%h.length],len=Math.hypot(a-x,b-z),value=spec.hole??spec.all;if(len<.05)return
 let from=lo<=0?deep:lo
 for(const [until,text] of Array.isArray(value)?value:[[peak,value]]){
 const last=until>=peak-.01,t=last?peak:until
 if(!stores.has(text))stores.set(text,wallStore())
 pushFace(stores.get(text),[x,z,a,b,len],y0+from,y0+t,y0+t,parseSpec(text),id*3.7+j*2.17);from=until;if(last)break
 }
 if(opt.cope!==null)part((x+a)/2,y0+peak-.16,(z+b)/2,len+.2,.3,.34,opt.cope??0xc9cac6,-Math.atan2(b-z,a-x))
 })
 const flat=[...poly,...holes.flat()]
 const lids=T.ShapeUtils.triangulateShape(poly.map(([x,z])=>new T.Vector2(x,z)),holes.map(h=>h.map(([x,z])=>new T.Vector2(x,z))))
 const cap=(ys,color)=>{
 const v=[];for(const t of lids)for(const i of t)v.push(flat[i][0],y0+(ys[i]??ys[0]),flat[i][1])
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals()
 return register(new T.Mesh(g,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.9})))
 }
 // 윗면은 그림자를 받기만 한다. 벽이 이미 그림자를 만들고, 겹치면 지붕에 줄무늬가 생긴다
 cap(H.map(h=>h-(opt.parapet||0)),opt.roof??0xa6a69c).castShadow=false;if(lo>0)cap(H.map(()=>lo),opt.soffit??0x8d908e)
 if(opt.autoRoof!==false&&!Array.isArray(hi)&&!opt.round&&peak>5)roofs.push([poly,peak,holes,!!opt.eave]);volumes_.push([poly,lo,peak])
 top=Math.max(top,peak);return poly
 },
 // 벽 j 기준 상자
 box(j,s,o,y,w,h,d,color,geo=cube,poly=p,foot=geo===pole||h>3.5&&w<1.6&&d<2){const e=edgeOf(poly,j),[u,v]=e.at(s,o)
 // 바닥에 닿는 기둥은 경사지에서도 지면까지 내린다.
 if(foot&&Math.abs(y)<.3){const low=Math.min(y,level(u,v)-y0-.1);h+=y-low;y=low}
 part(u,y0+y,v,w,h,d,color,e.r,geo);top=Math.max(top,geo===cube&&w*d>12?y+h:0)},
 fins(j,s0,s1,count,y,h,w,d,o,color,poly=p){for(let i=0;i<count;i++)k.box(j,lerp(s0,s1,count<2?.5:i/(count-1)),o,y,w,h,d,color,cube,poly)},
 louvers(j,s0,s1,y,h,step,o,color,poly=p){for(let a=step/2;a<h;a+=step)k.box(j,(s0+s1)/2,o,y+a,Math.abs(s1-s0),step*.34,.42,color,cube,poly)},
 // 비스듬한 부재. 벽 j에서 (s0,y0)~(s1,y1)를 잇는다
 brace(j,a,h0,b,h1,o,t,color,poly=p){
 const e=edgeOf(poly,j),L=Math.hypot(b-a,h1-h0),[u,v]=e.at((a+b)/2,o),m=new T.Mesh(new T.BoxGeometry(L,t,t),new T.MeshStandardMaterial({color,roughness:.6}))
 m.rotation.order='YXZ';m.rotation.set(0,e.r,Math.atan2(h1-h0,b-a));m.position.set(u,y0+(h0+h1)/2,v);register(m)
 },
 // 벽을 따라 일정한 단면을 밀어 만든 금속 지붕과 곡면 차양. 단면은 [돌출,높이] 순서.
 profile(j,a,b,points,color){
 const e=edgeOf(p,j),shape=new T.Shape(points.map(([o,y])=>new T.Vector2(o,y)))
 const g=new T.ExtrudeGeometry(shape,{depth:b-a,bevelEnabled:false}),v=g.attributes.position
 for(let i=0;i<v.count;i++){
 const [x,z]=e.at(a+v.getZ(i),v.getX(i))
 v.setXYZ(i,x,y0+v.getY(i),z)
 }
 g.computeVertexNormals()
 register(new T.Mesh(g,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.56,metalness:.24})))
 top=Math.max(top,...points.map(q=>q[1]))
 },
 // 모임지붕. shrink는 꼭대기에 남는 크기 비율(0이면 한 점으로 모인다), over는 처마 길이
 hip(poly,y,h,color,shrink=0,over=.8){
 volumes_.push([poly,y,y+h])
 const cx=poly.reduce((a,q)=>a+q[0],0)/poly.length,cz=poly.reduce((a,q)=>a+q[1],0)/poly.length,v=[],n=poly.length
 const low=poly.map(([x,z])=>{const d=Math.hypot(x-cx,z-cz),f=1+over/d;return [cx+(x-cx)*f,y0+y,cz+(z-cz)*f]}),high=poly.map(([x,z])=>[cx+(x-cx)*shrink,y0+y+h,cz+(z-cz)*shrink])
 for(let i=0;i<n;i++){const q=(i+1)%n;v.push(...low[i],...low[q],...high[q]);if(shrink)v.push(...low[i],...high[q],...high[i],cx,y0+y+h,cz,...high[i],...high[q])}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals()
 const finish=c=>new T.MeshStandardMaterial({color:c,side:T.DoubleSide,roughness:.85})
 register(new T.Mesh(g,finish(color)))
 top=Math.max(top,y+h)
 },
 // 한옥 팔작지붕: 휘어진 기왓골, 들린 추녀, 합각벽, 용마루. poly의 가장 긴 변을 용마루 방향으로 잡는다
 hanok(poly,y,h,{over=1.7,gable=.5,lift=.75,color='#4d5254',hip=false}={}){
 volumes_.push([poly,y,y+h])
 const n=poly.length;let J=0;for(let j=0;j<n;j++)if(edgeOf(poly,j).L>edgeOf(poly,J).L)J=j
 const r=edgeOf(poly,J).r,C=Math.cos(r),S=Math.sin(r),us=poly.map(q=>q[0]*C-q[1]*S),vs=poly.map(q=>q[0]*S+q[1]*C),mu=(Math.min(...us)+Math.max(...us))/2,mv=(Math.min(...vs)+Math.max(...vs))/2
 const W=(Math.max(...us)-Math.min(...us))/2+over,D_=(Math.max(...vs)-Math.min(...vs))/2+over,g=hip?1:gable,G=W-D_*g,at=(u,v)=>[(mu+u)*C+(mv+v)*S,-(mu+u)*S+(mv+v)*C]
 const H=(u,v,out)=>{let t=1-Math.abs(v)/D_;if(out)t=Math.min(t,(W-Math.abs(u))/D_);return y+h*(.52*t+.48*t*t)+lift*Math.pow(Math.abs(u)/W,7)*Math.pow(Math.abs(v)/D_,3)+lift*.35*Math.pow(Math.abs(v)/D_,6)*Math.pow(Math.abs(u)/W,2)}
 const cu=[],cv=Array.from({length:13},(_,i)=>-D_+i*D_/6),m1=5,m2=8;for(let i=0;i<=m1;i++)cu.push([lerp(-W,-G,i/m1),1]);for(let i=0;i<=m2;i++)cu.push([lerp(-G,G,i/m2),0]);for(let i=0;i<=m1;i++)cu.push([lerp(G,W,i/m1),1])
 const pos=[],uv=[],P=(a,b)=>{const [x,z]=at(a[0],b);return [x,y0+H(a[0],b,a[1]),z]},put=(a,b,side)=>{pos.push(...P(a,b));uv.push(...(side?[b/.36,a[0]/2]:[a[0]/.36,b/2]))}
 for(let i=0;i<cu.length-1;i++)for(let q=0;q<12;q++){const a=cu[i],b=cu[i+1],c=cv[q],d=cv[q+1],side=(a[1]&&b[1])&&(W-Math.abs((a[0]+b[0])/2))/D_<1-Math.abs((c+d)/2)/D_;for(const [e,f2] of [[a,c],[a,d],[b,d],[a,c],[b,d],[b,c]])put(e,f2,side)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals()
 const c=surface(64);const gr=c.createLinearGradient(0,0,64,0);gr.addColorStop(0,'#2d3133');gr.addColorStop(.28,color);gr.addColorStop(.5,'#7b8183');gr.addColorStop(.72,color);gr.addColorStop(1,'#2d3133');c.fillStyle=gr;c.fillRect(0,0,64,64);c.fillStyle='#00000040';for(const q of [0,16,32,48])c.fillRect(0,q,64,2)
 register(new T.Mesh(geo,new T.MeshStandardMaterial({map:texture(c),side:T.DoubleSide,roughness:.9})))
 const under=geo.clone().translate(0,-.34,0),wood=new T.MeshStandardMaterial({color:0x7a4c34,side:T.DoubleSide,roughness:.9});register(new T.Mesh(under,wood))
 const rim=[],ring=[];for(const a of cu)ring.push([a,-D_]);for(const b of cv.slice(1))ring.push([[W,1],b]);for(const a of cu.slice().reverse())ring.push([a,D_]);for(const b of cv.slice(0,-1).reverse())ring.push([[-W,1],b])
 for(let i=0;i<ring.length;i++){const A=P(...ring[i]),B=P(...ring[(i+1)%ring.length]);rim.push(...A,...B,B[0],B[1]-.34,B[2],...A,B[0],B[1]-.34,B[2],A[0],A[1]-.34,A[2])}
 const edge=new T.BufferGeometry();edge.setAttribute('position',new T.Float32BufferAttribute(rim,3));edge.computeVertexNormals();register(new T.Mesh(edge,new T.MeshStandardMaterial({color:0x8d8a80,side:T.DoubleSide,roughness:.9})))
 // 용마루와 내림마루, 추녀마루
 const top_=y0+y+h,R=G+.25;{const [x,z]=at(0,0);part(x,top_-.12,z,R*2,.42,.4,0xcfccc2,r);part(x,top_+.28,z,R*2+.3,.16,.52,0x3b4042,r);for(const s of [-1,1]){const [a,b]=at(s*R,0);part(a,top_+.1,b,.4,.75,.5,0x3b4042,r)}}
 for(const s of [-1,1])for(const t of [-1,1]){if(!hip){const v=D_*g*0+D_*(1-g);let last;for(let i=0;i<=4;i++){const q=at(s*G,t*(D_-D_*g)*i/4),w=[q[0],y0+H(s*G,(D_-D_*g)*i/4,0)+.08,q[1]];if(last)beam(last,w,.26,0x43484a);last=w}}
 let last;for(let i=0;i<=5;i++){const e=i/5,u=lerp(G,W-.05,e),v=lerp(D_*(1-g),D_-.05,e),q=at(s*u,t*v),w=[q[0],y0+H(u,v,1)+.08,q[1]];if(last)beam(last,w,.26,0x43484a);last=w}}
 top=Math.max(top,y+h+.5)
 },
 // 긴 네모 평면의 박공지붕(변 j가 처마). 처마 over
 gable(poly,j,y,h,color,over=.7,endColor=color){
 volumes_.push([poly,y,y+h])
 const e=edgeOf(poly,j),D2=Math.max(...poly.map(q=>{const c=e.at(0,0);return Math.abs((q[0]-c[0])*Math.sin(e.r)+(q[1]-c[1])*Math.cos(e.r))})),W=e.L/2+over
 const P=(s,o,b)=>{const [u,w]=e.at(s,o);return [u,y0+b,w]},drop=h*over/(D2/2),A=P(-W,over,y-drop),B=P(W,over,y-drop),C=P(W,-D2/2,y+h),D1=P(-W,-D2/2,y+h),E=P(-W,-D2-over,y-drop),F=P(W,-D2-over,y-drop)
 const g=new T.BufferGeometry(),a=e.L/2;g.setAttribute('position',new T.Float32BufferAttribute([A,B,C,A,C,D1,E,D1,C,E,C,F,P(-a,0,y),P(-a,-D2/2,y+h),P(-a,-D2,y),P(a,0,y),P(a,-D2,y),P(a,-D2/2,y+h)].flat(),3));g.computeVertexNormals()
 const finish=c=>new T.MeshStandardMaterial({color:c,side:T.DoubleSide,roughness:.85})
 if(color!==endColor){
  g.addGroup(0,12,0);g.addGroup(12,6,1)
  register(new T.Mesh(g,[finish(color),finish(endColor)]))
 }else register(new T.Mesh(g,finish(color)))
 top=Math.max(top,y+h)
 },
 // 네모 테두리
 frame(j,s0,s1,y,h,t,d,o,color,poly=p){
 for(const s of [s0+t/2,s1-t/2])k.box(j,s,o,y,t,h,d,color,cube,poly)
 for(const a of [y,y+h-t])k.box(j,(s0+s1)/2,o,a,s1-s0,t,d,color,cube,poly)
 },
 columns(j,list,o,y,h,size,color,round=true,poly=p){for(const s of list)k.box(j,s,o,y,size,h,size,color,round?pole:cube,poly,true);k.posts=(k.posts||[]).concat(list.map(s=>[...edgeOf(poly,j).at(s,o),size/2+.35]))},
 // 옥상 개방 골조
 crown(poly,y,h,t,color,posts=2){
 poly.forEach((_,j)=>{const e=edgeOf(poly,j);k.box(j,0,-t/2,y+h-t,e.L,t,t,color,cube,poly)
 for(let i=0;i<posts;i++)k.box(j,lerp(-e.L/2+t/2,e.L/2-t/2,i/Math.max(1,posts-1)),-t/2,y,t,h,t,color,cube,poly)})
 top=Math.max(top,y+h)
 },
 // 원기둥 유리 매스. from~to는 라디안 구간
 drum(center,rx,rz,lo,hi,text,opt={}){
 const m=opt.sides||40,poly=Array.from({length:m},(_,i)=>{const a=i/m*Math.PI*2,u=Math.cos(a)*rx,v=Math.sin(a)*rz,c=Math.cos(opt.turn||0),s=Math.sin(opt.turn||0);return [center[0]+u*c-v*s,center[1]+u*s+v*c]})
 return k.mass(poly,lo,hi,text,{round:true,...opt})
 },
 // 유리문과 캐노피. 주 출입구면 opt.main
 door(j,s,o=0,opt={},poly=p){
 const e=edgeOf(poly,j),w=opt.w||3.6,h=opt.h||2.7,trim=opt.trim??0x434b4f
 // 문은 앞 지면 높이에 맞춘다. 지면이 조금(75cm 이내) 낮거나 opt.steps를 주면 계단을 놓는다.
 const gap=level(...e.at(s,o+1.2))-y0,step=!opt.y&&gap<-.17&&(gap>-.75||opt.steps),y=opt.y||(gap>.04||!step&&gap<-.17?gap:0)
 if(step){
 const n=Math.min(14,Math.ceil(-gap/.15)),W=w+1.6
 k.box(j,s,o+.75,gap-.4,W,-gap+.4,1.5,0xb9b6ab,cube,poly)
 for(let i=1;i<n;i++)k.box(j,s,o+1.5+(i-.5)*.34,gap-.4,W,.4-gap-i*.15,.36,i%2?0xc2beb3:0xb4b0a5,cube,poly)
 for(const a of [-1,1])for(const q of [0,n]){const [u,v]=e.at(s+a*W/2,o+1.4+q*.34);part(u,y0+(q?gap:0),v,.05,.95,.05,0x868e90)}
 for(const a of [-1,1]){const q=e.at(s+a*W/2,o+1.4),z=e.at(s+a*W/2,o+1.4+n*.34);beam([q[0],y0+.93,q[1]],[z[0],y0+gap+.93,z[1]],.055,0x868e90)}
 const [mx,mz]=e.at(s,o);platforms.push((x,z)=>{const a=x-mx,b=z-mz,q=a*Math.cos(e.r)-b*Math.sin(e.r),d=(a*Math.sin(e.r)+b*Math.cos(e.r))*e.sign;if(Math.abs(q)>W/2||d<0||d>1.5+n*.34)return;return y0-Math.max(0,Math.ceil((d-1.5)/.34))*.15})
 }else if(!opt.y)k.box(j,s,o+1.15,y+.1,w,.03,1.5,0x3f4444,cube,poly)
 // 현관 좌표는 완성 바닥 위, 출입구 가운데 기준. 문틀 안쪽에 유리를 물리고 앞면 손잡이는 띄운다.
 const put=(x,z,b,W,H,D,c,geo=cube)=>k.box(j,s+x,o+z,y+b,W,H,D,c,geo,poly,false)
 const mainDoor=opt.main!==false&&!main,rail=opt.hardware??0xb9bdbb
 const pairs=opt.pairs??(w>6.8?3:w>4.6?2:1),single=w<1.55,leaf=Math.min(1.18,(w-.1)/(single?1:pairs*2))
 const head=Math.min(h-.06,opt.head||2.23),side=(w-leaf*(single?1:2*pairs))/2
 put(0,.102,0,w+.26,h+.16,.31,0x242a2f)
 put(0,.239,.055,w,h-.055,.089,0x90a9ae,glassBox)
 put(0,.34,.006,w+.36,.055,.53,rail)
 for(const a of [-1,1]){
  put(a*(w/2+.036),.303,0,.113,h+.123,.16,trim)
  if(side>.15){
   put(a*(w/2-side),.316,0,.074,h,.121,trim)
   if(side>1.35)put(a*(w/2-side*.5),.31,0,.058,h,.095,trim)
  }
 }
 put(0,.306,h-.039,w+.1,.141,.167,trim)
 put(0,.315,head,w,.096,.13,trim)
 put(0,.321,.06,w,.135,.126,trim)
 for(let n=0;n<pairs;n++){
  const x=single?0:(2*n+1-pairs)*leaf
  if(!single)put(x,.312,.05,.065,head-.04,.132,trim)
  if(n>0)put(x-leaf,.321,.02,.103,h,.14,trim)
  for(const a of single?[1]:[-1,1]){
   const u=single?leaf*.34:x+a*.145
   put(u,.512,.73,.035,.79,.035,rail)
   for(const Y of [.76,1.49])put(u,.407,Y,.046,.045,.21,rail)
   if(mainDoor){
    put(single?0:x+a*.5*leaf,.295,1.32,leaf*.94,.045,.012,0xd6dad3)
    put(single?0:x+a*.53*leaf,.371,head-.083,.34,.07,.089,0x8f9696)
   }
  }
 }
 if(mainDoor){
  put(0,.302,.064,w-.05,.075,.023,rail)
  put(w/2+.23,.225,1.23,.155,.31,.093,0x343b3f)
  put(w/2+.23,.278,1.43,.091,.035,.02,0x81a9a5)
  if(h-head>.38)put(0,.41,head+.098,.36,.089,.15,0x252b2e)
  for(const a of [-1,1]){
   put(a*(w/2+.48),.146,2.03,.17,.35,.22,0x6e7476)
   put(a*(w/2+.48),.273,2.08,.132,.24,.047,0xf2eadd)
  }
 }
 if(opt.canopy!==0){
  const d=opt.canopy||1.8,c=opt.color??0xb9bcba
  put(0,d/2,h+.3,w+1.6,.235,d,c)
  put(0,d,h+.29,w+1.64,.065,.073,0x777f85)
  if(mainDoor){
   for(const a of [-1,1]){
    put(a*(w/2+.45),d/2,h+.156,.129,.15,d-.08,0x747d83)
    put(a*w*.27,d*.6,h+.269,.6,.037,.145,0xf1eadb)
   }
  }
 }
 if(opt.main!==false&&!main)k.enter(j,s,o,opt,poly)
 },
 enter(j,s,o=0,opt={},poly=p){const e=edgeOf(poly,j);main={at:(a,b)=>e.at(s+a,o+b),approach:opt.approach,r:e.r,sign:e.sign,known:opt.known||false};front={steps:0,W:opt.path||5,depth:0};if(opt.path===0)front=null},
 // 아치가 n개 뚫린 벽. 현관 앞 아케이드와 아치 캐노피에 쓴다. flat은 아치 높이 비율(1이면 반원)
 arcade(j,s0,s1,n,h,d,o,color,opt={},poly=p){
 const y=opt.y||0,pier=opt.pier||.7,flat=opt.flat??.5,W=(s1-s0-pier)/n,g=new T.Shape([[s0,0],[s1,0],[s1,h],[s0,h]].map(q=>new T.Vector2(...q))),low=y?0:deep
 for(let i=0;i<n;i++){const a=s0+pier+i*W,b=a+W-pier,c=(a+b)/2,q=(b-a)/2,top=h-(opt.head||.8),k0=top-q*flat,H=new T.Path();H.moveTo(a,.02);H.lineTo(b,.02);H.lineTo(b,k0);for(let t=1;t<16;t++)H.lineTo(c+q*Math.cos(t/16*Math.PI),k0+q*flat*Math.sin(t/16*Math.PI));H.lineTo(a,k0);g.holes.push(H)}
 const e=edgeOf(poly,j),m=new T.Mesh(new T.ExtrudeGeometry(g,{depth:d,bevelEnabled:false}).translate(0,0,-d/2),new T.MeshStandardMaterial({color,roughness:.85})),[u,v]=e.at(0,o)
 m.rotation.y=e.r;m.position.set(u,y0+y,v);register(m);top=Math.max(top,y+h)
 },
 // 세모 박공(현관 지붕, 페디먼트)
 pediment(j,s0,s1,y,h,d,o,color,poly=p){
 const c=(s0+s1)/2,g=new T.Shape([[s0,0],[s1,0],[c,h]].map(q=>new T.Vector2(...q))),e=edgeOf(poly,j),m=new T.Mesh(new T.ExtrudeGeometry(g,{depth:d,bevelEnabled:false}).translate(0,0,-d/2),new T.MeshStandardMaterial({color,roughness:.85})),[u,v]=e.at(0,o)
 m.rotation.y=e.r;m.position.set(u,y0+y,v);register(m);top=Math.max(top,y+h)
 },
 // 휠체어 경사로. s0(바닥)에서 s1(높이 h)까지 벽을 따라 오르고 양쪽에 난간이 선다
 ramp(j,s0,s1,o,h,w=1.5,color=0xbdbab0,poly=p){
 const e=edgeOf(poly,j),L=Math.abs(s1-s0),n=Math.max(2,Math.round(L/1.6)),at=(s,q)=>e.at(s,o+q)
 {const [a,b]=[at(s0,0),at(s1,0)];beam([a[0],y0+.02,a[1]],[b[0],y0+h-.08,b[1]],.2,color,w)}
 for(const q of [-w/2+.06,w/2-.06]){const [a,b]=[at(s0,q),at(s1,q)];for(const t of [.5,.92])beam([a[0],y0+t,a[1]],[b[0],y0+h+t,b[1]],.05,0x9aa2a4);for(let i=0;i<=n;i++){const [u,v]=at(lerp(s0,s1,i/n),q);part(u,y0+h*i/n,v,.05,.95,.05,0x9aa2a4)}}
 const [mx,mz]=e.at(0,o);platforms.push((x,z)=>{const a=x-mx,b=z-mz,s=a*Math.cos(e.r)-b*Math.sin(e.r),d=(a*Math.sin(e.r)+b*Math.cos(e.r))*e.sign,t=(s-s0)/(s1-s0);if(t<0||t>1||Math.abs(d)>w/2)return;return y0+h*t})
 },
 // 기둥으로 받친 평지붕 현관(포치)
 porch(j,s,o,opt={},poly=p){
 const {w=9,d=4.5,h=3.4,t=.7,color=0xd6d3c8,post=.5,n=2,round=false}=opt
 k.box(j,s,o+d/2,h,w,t,d,color,cube,poly);if(opt.edge)k.box(j,s,o+d,h+t*.25,w+.06,t*.5,.08,opt.edge,cube,poly)
 k.columns(j,Array.from({length:n},(_,i)=>s+(n<2?0:(i/(n-1)-.5)*(w-post*2.2))),o+d-post,0,h,post,opt.posts??color,round,poly)
 for(const a of [-1,1]){
  k.box(j,s+a*w*.26,o+d*.56,h-.043,.89,.052,.19,0xe6e3d7,cube,poly)
  k.box(j,s+a*(w*.5-post),o+d*.5,h-.14,.19,.15,d-.04,color,cube,poly)
 }
 if(opt.text)k.sign(j,s,o+d+.085,h+t/2,opt.text,t*1.05,opt.ink||'#3d4448',poly,Math.min(w*.88,Math.max(t*2.1,[...opt.text].length*t*.86)))
 },
 // 바깥으로 내려가는 계단. o0은 맨 윗단 끝, 단높이 .15
 stairs(j,s0,s1,o0,steps,color=0xb9b7b0,tread=.34,poly=p){
 const e=edgeOf(poly,j),high=steps;{const m=o=>level(...e.at((s0+s1)/2,o0+o))-y0;while(steps<high+26&&.15*(high-steps)>m(steps*tread)+.1)steps++;while(steps>1&&.15*(high-steps+1)<m(steps*tread)-.05)steps--}
 for(let i=0;i<steps;i++){const y=.15*(high-i),low=Math.min(y-.5,...[-1,1].map(q=>level(...e.at((s0+s1)/2+q*Math.abs(s1-s0)/2,o0+i*tread))-y0-.3));k.box(j,(s0+s1)/2,o0+(i+.5)*tread-.1,low,Math.abs(s1-s0),y-low,tread+.2,i%2?color:color-0x050505,cube,poly)}
 const inv=(x,z)=>{const [u,v]=e.at((s0+s1)/2,o0),a=x-u,b=z-v;return [a*Math.cos(e.r)-b*Math.sin(e.r),(a*Math.sin(e.r)+b*Math.cos(e.r))*e.sign]}
 platforms.push((x,z)=>{const [s,o]=inv(x,z);if(Math.abs(s)>Math.abs(s1-s0)/2||o<0||o>steps*tread)return;return y0+.15*(high-Math.floor(o/tread))})
 },
 deck(poly,h,color=0xb5b2ab){k.mass(poly,0,h,'granite/blank',{cope:null,roof:color});platforms.push((x,z)=>inside(poly,x,z)?y0+h:undefined)},
 // 건물 아래 걸어서 지나갈 수 있는 곳
 open(...polys){(passages[id]??=[]).push(...polys)},
 sign(j,s,o,y,text,size=2,color='#f3f1e8',poly=p,width=size*clamp([...text].length*.74,2,5.8)){
 const pixels=Math.min(2048,Math.round(256*width/size)),c=surface(mobileGraphics?Math.ceil(pixels/2):pixels,mobileGraphics?128:256)
 if(mobileGraphics)c.scale(c.canvas.width/pixels,.5)
 c.fillStyle=color;c.font='600 190px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(text,pixels/2,136,pixels-12)
 const e=edgeOf(poly,j),m=new T.Mesh(new T.PlaneGeometry(width,size),new T.MeshStandardMaterial({map:texture(c),transparent:true,alphaTest:.3,roughness:.5})),[u,v]=e.at(s,o)
 m.position.set(u,y0+y,v);m.rotation.y=e.r+(e.sign<0?Math.PI:0);model.add(m)
 },
 // 두 점을 잇는 유리 연결통로. 청록색 아치 지붕
 bridge(a,b,w,y,h=3.4,color=0x4fa793){
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),r=-Math.atan2(b[1]-a[1],b[0]-a[0]),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,nx=Math.sin(r),nz=Math.cos(r)
 part(x,y0+y,z,L,1.25,w,0xb9bdbc,r);part(x,y0+y+1.2,z,L,h-1.5,w-.5,0x9fc4bd,r,glassBox)
 for(const s of [-1,1]){part(x+nx*s*w/2,y0+y+1.2,z+nz*s*w/2,L,.1,.1,0x8d9693,r);for(let i=0;i<=L/1.6;i++){const f=i/Math.max(1,Math.floor(L/1.6));part(lerp(a[0],b[0],f)+nx*s*w/2,y0+y+1.2,lerp(a[1],b[1],f)+nz*s*w/2,.08,h-1.4,.08,0x8d9693,r)}}
 const arc=new T.CylinderGeometry(w*.62,w*.62,L,18,1,true,-Math.PI*.3+Math.PI/2,Math.PI*.6).rotateZ(Math.PI/2)
 const m=new T.Mesh(arc,new T.MeshStandardMaterial({color,transparent:true,opacity:.78,side:T.DoubleSide,roughness:.25}));m.rotation.y=r;m.position.set(x,y0+y+h-w*.36,z);register(m);top=Math.max(top,y+h)
 },
 // 지하주차장 입구: 옹벽과 반투명 아치 지붕. (x,z)는 가운데, r은 길 방향
 garage(x,z,r,w=9,L=13){
 for(const s of [-1,1])part(x+Math.sin(r)*s*w/2,y0-.3,z+Math.cos(r)*s*w/2,L,1.5,.35,0xc9cbc6,r)
 for(let i=0;i<=5;i++)for(const s of [-1,1])part(x+Math.cos(r)*(i/5-.5)*L+Math.sin(r)*s*w/2,y0+1.2,z-Math.sin(r)*(i/5-.5)*L+Math.cos(r)*s*w/2,.12,1.6,.12,0x6f7d79,r)
 const R=w*.62,arc=new T.CylinderGeometry(R,R,L+1.4,24,1,true,-Math.PI*.3+Math.PI/2,Math.PI*.6).rotateZ(Math.PI/2)
 const m=new T.Mesh(arc,new T.MeshStandardMaterial({color:0x3f9d84,transparent:true,opacity:.8,side:T.DoubleSide,roughness:.3}));m.rotation.y=r;m.position.set(x,y0+2.8-R*Math.cos(Math.PI*.3),z);register(m)
 },
 // 출입구를 따로 적지 않은 건물: 지도에 등록된 출입구, 없으면 길에 가장 가까운 긴 벽
 auto(opt={}){
 const found=[]
 for(const [x,z,type] of D.entrances)for(let j=0;j<p.length;j++){
 const e=edgeOf(p,j),[u,v]=e.at(0,0),s=(x-u)*Math.cos(e.r)-(z-v)*Math.sin(e.r),o=(x-u)*Math.sin(e.r)+(z-v)*Math.cos(e.r)
 if(e.L>3&&Math.abs(s)<e.L/2&&Math.abs(o)<1.6){found.push([type==='main'?0:1,j,Math.max(-e.L/2+1.6,Math.min(e.L/2-1.6,s))]);break}
 }
 found.sort((a,b)=>a[0]-b[0])
 if(found.length){for(const [,j,s] of found.slice(0,6))k.door(j,s,0,{w:Math.min(3.2,edgeOf(p,j).L-1),known:true,...opt});return}
 let best=-1e9,at=0
 const spots=D.roads.filter(r=>!campusSpec.hidden(r[2])).flatMap(r=>r[1])
 p.forEach((_,j)=>{const e=edgeOf(p,j);if(e.L<5)return;const [u,v]=e.at(0,6);let d=60;for(const [x,z] of spots)d=Math.min(d,Math.hypot(x-u,z-v));const score=Math.min(e.L,45)-d;if(score>best){best=score;at=j}})
 k.door(at,0,0,{w:Math.min(3.2,edgeOf(p,at).L-1),...opt})
 },
 part:(x,z,y,w,h,d,color,r=0,geo=cube)=>part(x,y0+y,z,w,h,d,color,r,geo)
 }
 real.id=id;make(k);real.finish(id)
 if(!main)k.auto()
 // 옥상: 계단실, 실외기, 환기구, 배관. 위성영상에 보이는 정도의 밀도로 놓은 추정 배치
 for(const [poly,h,holes,eave] of roofs){
 const area=Math.abs(T.ShapeUtils.area(shapePoints(poly)));if(area<140||eave&&area<400)continue
 const e=poly.map((_,j)=>edgeOf(poly,j)).sort((a,b)=>b.L-a.L)[0],bx=poly.map(q=>q[0]),bz=poly.map(q=>q[1])
 const clear=(x,z,r)=>[[0,0],[r,0],[-r,0],[0,r],[0,-r]].every(([a,b])=>inside(poly,x+a,z+b)&&!holes.some(q=>inside(q,x+a,z+b))&&!volumes_.some(([q,l,t])=>t>h+.3&&inside(q,x+a,z+b)))
 let n=Math.min(26,Math.round(area/75)),tries=n*5,room=area>420?Math.min(3,Math.ceil(area/1400)):0
 while(n>0&&tries-->0){
 const x=lerp(Math.min(...bx),Math.max(...bx),rand()),z=lerp(Math.min(...bz),Math.max(...bz),rand())
 if(room&&clear(x,z,4.5)){part(x,y0+h,z,5.4,2.9,4,0xc3c4bf,e.r);part(x,y0+h+2.9,z,5.8,.22,4.4,0x9ea19d,e.r);part(x+Math.sin(e.r)*2.02,y0+h,z+Math.cos(e.r)*2.02,1,2.1,.08,0x6d7679,e.r);room--;n--;continue}
 if(!clear(x,z,2.2))continue
 n--;const t=rand()
 if(t<.55)for(let i=0;i<3;i++){const u=x+Math.cos(e.r)*(i-1)*1.15,v=z-Math.sin(e.r)*(i-1)*1.15;part(u,y0+h+.15,v,.95,1.35,.8,0xd8d9d3,e.r);part(u,y0+h+1.5,v,.66,.06,.66,0x4e5657,0,pole)}
 else if(t<.75){part(x,y0+h,z,.5,.9,.5,0xb9bfbf,0,pole);part(x,y0+h+.9,z,.8,.3,.8,0xa7aeae,0,pole)}
 else if(t<.92){part(x,y0+h+.25,z,5,.45,.55,0xb7bcbb,e.r);for(const s of [-2,2])part(x+Math.cos(e.r)*s,y0+h,z-Math.sin(e.r)*s,.1,.3,.6,0x7e8686,e.r)}
 else{part(x,y0+h,z,1.9,.4,1.9,0x9ea29f);part(x,y0+h+.4,z,1.7,1.7,1.7,0xe0c36a,0,pole)}
 }
 }
 for(const [text,store] of stores)register(typeof text==='object'?measuredWall(store,text):wallMesh(store,parseSpec(text)))
 if(k.posts)(blueprint.posts??=[]).push(...k.posts)
 if(!main){let best=0,e;p.forEach((_,j)=>{const q=edgeOf(p,j);if(q.L>best){best=q.L;e=q}});main={at:e.at,r:e.r,sign:e.sign,known:false}}
 const door=main.at(0,0),span=top>18?[36,31,26,21,16,11,8]:[25,20,15,10,6,3]
 if(main.approach)span.unshift(main.approach)
 const entry=span.map(d=>main.at(0,d)).find(([u,v])=>inside(D.edge,u,v)&&!D.buildings.some(q=>inside(q[2],u,v)))||main.at(0,3)
 targets.push({baseY:y0,x:mid[0],z:mid[1],top:y0+top,title,n,floors:n||Math.max(1,Math.round(top/3.9)),maxFloor:0,hq:isHQ(name),library:libraryPattern[D.id].test(name),style:2,at:main.at,front,known:main.known,r:main.r,sign:main.sign,entry,door,scale:Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...zs)-Math.min(...zs)),custom:true})
 places.add(new Option(title,id))
}
// 학교별 설계 파일이 함께 쓰는 작은 도구
const kit={
 E:(k,j,poly)=>k.edge(j,poly).L/2,
 holes:k=>({holes:D.buildings[k.id][3]||[]}),
 strip:(k,j,s0,s1,y0,y1,text,out=.18,poly)=>k.mass(k.rect(j,s0,s1,out,-.4,poly),y0,y1,text,{cope:null}),
 bands:(k,j,s0,s1,y0,y1,step,d,color,t=.3,poly)=>{for(let y=y0;y<=y1+.01;y+=step)k.box(j,(s0+s1)/2,d/2-.05,y-t/2,Math.abs(s1-s0),t,d,color,cube,poly)},
 piers:(k,j,step,w,d,h,color,y=0,poly)=>{const W=kit.E(k,j,poly),n=Math.max(1,Math.round(W*2/step));for(let i=0;i<=n;i++)k.box(j,-W+w/2+(W*2-w)*i/n,d/2-.05,y,w,h-y,d,color,cube,poly)},
 pipes:(k,j,list,h,color)=>{for(const s of list)k.box(j,s,.14,0,.14,h,.14,color,pole)},
 // 1층이 뒤로 물러나고 기둥이 받치는 필로티
 stilts:(k,j,h,back,n,color,text='smoke/cw/4',size=.7)=>{const W=kit.E(k,j);k.columns(j,Array.from({length:n},(_,i)=>-W+1+(W*2-2)*i/(n-1)),-.9,0,h,size,color);k.open(k.rect(j,-W,W,.3,-back+.2));return k.pull(j,back)}
}

// 여러 학교가 같이 쓰는 부품: 현관, 뒷문, 발코니 계단실, 표준 동, 온실, 창고
Object.assign(kit,{
 put:(x,y,z,g,color,r=0,o={})=>{const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:.6,...o}));m.position.set(x,y,z);m.rotation.y=r;m.castShadow=m.receiveShadow=true;model.add(m);return m},
 gate:(k,j,s,name,color=0xcbc8c0,w=9,d=4.5,h=3.5)=>{k.porch(j,s,0,{w,d,h,color,text:name});k.door(j,s,0,{w:Math.min(5,w-2.4),h:2.9,canopy:0,known:true,path:6})},
 back:(k,j,s=0)=>k.door(j,s,0,{w:3,canopy:1.8,main:false}),
 loggia:(k,j,s,w,h,step=3.6,d=1.6,color=0xe8e7e2)=>{k.box(j,s,.06,0,w,h,.2,0x54524e);for(let y=step;y<h-1;y+=step){k.box(j,s,d/2,y-.25,w,.25,d,0xbdbab1);k.box(j,s,d,y-.25,w,1.35,.16,color)}for(const a of [-1,1])k.box(j,s+a*w/2,d/2,0,.24,h,d,color)},
 std:(k,h,mat,{face='wide',step=3.8,end='sparse',more={},cope=0xcbc8c0,band,pier,eave,short=26,poly=k.p,holes}={})=>{
  const f={all:`${mat}/${face}/${step}`};poly.forEach((_,j)=>{if(kit.E(k,j,poly)*2<short)f[j]=`${mat}/${end}/${step}`});k.mass(poly,0,h,{...f,...more},{cope:eave?null:cope,...(eave?{eave,eaveColor:cope,thick:.7}:{}),...(holes?{holes}:{})})
  poly.forEach((_,j)=>{const W=kit.E(k,j,poly);if(W*2<short)return;if(band!==undefined)kit.bands(k,j,-W,W,step,h-1,step,.16,band,.3,poly);if(pier)kit.piers(k,j,pier[0],pier[1],pier[2],h,pier[3],0,poly)})},
 shrink:(p,f=.86)=>{const c=[0,1].map(i=>p.reduce((a,q)=>a+q[i],0)/p.length);return p.map(q=>[c[0]+(q[0]-c[0])*f,c[1]+(q[1]-c[1])*f])},
 glasshouse:(k,j=1,wall=2.6,rise=1.7,n=1)=>{k.mass(k.p,0,wall,{all:'clear/cw/1.3'},{cope:0xd5dad8,roof:0xb9c9c6});const W=kit.E(k,j),D2=kit.E(k,(j+1)%4)*2;for(let i=0;i<n;i++)k.gable(k.rect(j,-W,W,-D2*i/n,-D2*(i+1)/n),0,wall,rise,0xc6d8d8,.1);k.door((j+1)%4,0,0,{w:1.8,h:2.1,canopy:0,path:2})},
 vinyl:(k,j,h=2.6)=>{const W=kit.E(k,j),q=k.edge(j),D2=kit.E(k,(j+1)%4)*2,N=8;let last;k.mass(k.p,0,.5,{all:'conc/blank'},{cope:null,roof:0xb0a184});for(let i=0;i<=N;i++){const a=i/N*Math.PI,o=-D2/2+Math.cos(a)*D2/2,y=.5+Math.sin(a)*(h-.5);if(last){const A=q.at(0,last[0]),B=q.at(0,o),m=new T.Mesh(new T.BoxGeometry(W*2,.06,Math.hypot(o-last[0],y-last[1])+.04),new T.MeshStandardMaterial({color:0xe4e9e6,roughness:.4,transparent:true,opacity:.86}));m.rotation.order='YXZ';m.rotation.set(Math.atan2(y-last[1],-(o-last[0]))*(q.sign<0?-1:1)*-1,q.r,0);m.position.set((A[0]+B[0])/2,k.y0+(y+last[1])/2,(A[1]+B[1])/2);model.add(m)}last=[o,y]}
  for(const e of [(j+1)%4,(j+3)%4])k.box(e,0,-.1,.5,D2*.8,h*.62,.06,0xdfe6e2);k.door((j+1)%4,0,0,{w:1.6,h:2,canopy:0,path:2})},
 shed:(mat='metal',h=4,roof=0x7f8f9a,j=0,rise)=>k=>{const J=kit.E(k,0)>kit.E(k,1)?0:1;k.mass(k.p,0,h,{all:`${mat}/sparse/${h}`},{cope:null});if(k.p.length===4)k.gable(k.p,J,h,rise||Math.min(2.6,kit.E(k,1-J)*.36),roof,.4);k.door(J,0,0,{w:3,h:Math.min(3,h-.6),canopy:0,known:false,path:3})},
 // 콘크리트 급수탑: 위로 벌어진 버섯 모양
 watertower:(k,H=24,R=9)=>{const [x,z]=k.mid,pts=[[2.4,0],[2.2,H*.45],[2.5,H*.55],[4,H*.66],[R*.8,H*.8],[R,H*.86],[R,H*.94],[R*.5,H],[0,H+.4]].map(q=>new T.Vector2(q[0],q[1]));k.mass(kit.shrink(k.p,.34),0,3,'conc/blank',{cope:null});kit.put(x,k.y0-.3,z,new T.LatheGeometry(pts,32),0xc9c5ba);for(let i=0;i<32;i++){const a=i/32*Math.PI*2;beam([x+Math.cos(a)*2.6,k.y0+H*.56,z+Math.sin(a)*2.6],[x+Math.cos(a)*R*.99,k.y0+H*.85,z+Math.sin(a)*R*.99],.09,0xaaa69b)}k.enter(0,0,0,{path:2})}
})

// 캠퍼스별로 고른 출입면과 사진 대조표로 기본 동을 짓는다.
// 본부와 도서관 등은 학교별 설계에서 다시 지정한다.
function campusBlocks(fronts){
 const stone=0xd2d1cb
 fronts.forEach((j,i)=>{
  const spec=D.comparison[i]
  designs[i]=k=>{
   const {mat,form,h:n}=spec,roof=parseInt(spec.roof.slice(1),16)
   const story=form==='hall'?5.8:form==='dorm'||form==='balcony'?3.24:3.86
   const height=n*story,W=kit.E(k,j)
   const faces={all:mat+'/'+form+'/'+story}
   if(n>2&&W>12&&form!=='cwband')faces[j]=[[story,'granite/shop/'+story],[height,faces.all]]
   k.mass(k.p,0,height,faces,{roof,holes:D.buildings[i][3]})
   if(W>9&&n>1){
    const width=Math.min(5,W*.42)
    real.curtain(real.frame(k.edge(j),k.y0),-width,width,[[.1,2.8,0],[2.8,story,2]],{o:.13,pitch:1.23,seed:i})
    real.soft(real.frame(k.edge(j),k.y0),-width,width,3.25,2.68,.23,.36)
    if(n>2&&form==='band')for(let f=1;f<n;f++)k.box(j,0,.05,f*story-.15,2*W,.22,.45,stone)
   }
   k.door(j,0,.08,{w:Math.min(3.7,W*1.45),canopy:W>6?2.4:1.2,path:3.3})
  }
 })
}
// 주요 입면은 석재판에 창을 파고 안쪽 유리와 창틀을 따로 둔다.
function campusFront(k,j,n,columns,skin,{story=3.95,ratio=.68,sill=.95,high=2.1}={}){
 const e=k.edge(j),W=e.L*.5,F=real.frame(e,k.y0),holes=[],bay=(e.L-.86)/columns
 for(let f=0;f<n;f++)for(let i=0;i<columns;i++){
  const m=-W+.43+bay*(i+.5),a=f*story+sill
  if(f===0&&Math.abs(m)<3.1)continue
  holes.push([m-bay*ratio/2,m+bay*ratio/2,a,a+high,[a+high*.69]])
 }
 real.wall(F,-W,W,-.6,n*story,holes,{o:.43,depth:.46,skin:real.granite(skin),floor:story})
 for(const [a,b,y,t]of holes)real.bar(F,(a+b)/2,.19,y,.065,t-y,.13,0x535e62)
 real.soft(F,-W,W,.05,.65,.46,.38)
}

// 같은 층의 창을 반복하되 가려진 칸과 문은 배열에서 명시적으로 제외한다.
function measuredWindows(k,j,w){
 const omitted=new Set(w.omit),frame=w.frame??'#696968',glass=w.glass??'#688995'
 const panes=w.panes??2,t=Math.min(.075,w.width/(panes*4),w.height/5),depth=.09+(w.inset??.08)
 for(let r=0;r<(w.rows??1);r++)for(let i=0;i<w.count;i++){
  if(omitted.has(r*w.count+i))continue
  const x=w.s+i*w.pitch,y=w.y+r*(w.rise??0)
  const box=(s,h,W,H)=>k.box(j,s,depth/2,h,W,H,depth,frame,cube,k.p,false)
  k.box(j,x,.025,y,w.width,w.height,.05,glass,glassBox,k.p,false)
  for(const h of [y,y+w.height-t])box(x,h,w.width,t)
  for(let n=0;n<=panes;n++)box(x+(n/panes-.5)*(w.width-t),y+t,t,w.height-2*t)
  k.box(j,x,depth*.65,y-.06,w.width+.11,.06,depth*1.45,frame)
 }
}
function measuredHouse(k,b){
 const surfaces={all:b.wall}
 for(const f of b.faces)if(f.finish)surfaces[f.edge]=f.finish
 k.mass(k.p,0,b.height,'stone/blank/3.5',{roof:b.roof,holes:kit.holes(k).holes,autoRoof:false,cope:null,surfaces})
 for(const face of b.faces)for(const w of face.windows)measuredWindows(k,face.edge,w)
 b.doors.forEach((d,i)=>k.door(d.edge,d.s,0,{main:!i,w:d.width,h:d.height,canopy:d.canopy??0,known:true}))
 for(const a of b.parts||[])for(let i=0;i<(a.count??1);i++){
  const x=a.s+i*(a.pitch||0),[w,h,d]=a.size
  if(a.kind==='sign')k.sign(a.edge,x,a.out,a.y,a.text,h,a.color,k.p,w)
  else k.box(a.edge,x,a.out,a.y,w,h,d,a.color,a.kind==='pipe'||a.kind==='column'?pole:cube,k.p,false)
 }
}
// 2m 단위 표면의 줄눈을 그린다. 색상 입력과 지붕·창틀은 따로 유지한다.
function measuredWall(store,finish){
 const geo=new T.BufferGeometry(),uv=[]
 for(let i=0;i<store.wall.length;i+=4)uv.push(store.wall[i]/2,store.xyz[i/4*3+1]/2)
 geo.setAttribute('position',new T.Float32BufferAttribute(store.xyz,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.computeVertexNormals()
 const material=new T.MeshStandardMaterial({color:finish.color,roughness:finish.roughness??.82,metalness:finish.metalness??0,side:T.DoubleSide})
 if(finish.pattern&&finish.pattern!=='plain'){
  const c=surface(256),brick=finish.pattern==='brick',w=brick?32:finish.pattern==='stone'?64:128,h=brick?8:finish.pattern==='stone'?32:128
  c.fillStyle='#fff';c.fillRect(0,0,256,256);c.fillStyle='#bdbdbd'
  for(let y=0;y<256;y+=h){
   c.fillRect(0,y,256,1)
   for(let x=brick&&y/h%2?w/2:0;x<256;x+=w)c.fillRect(x,y,1,h)
  }
  material.map=texture(c);material.bumpMap=material.map;material.bumpScale=.018
 }
 return new T.Mesh(geo,material)
}
