// 경북대학교 대구캠퍼스. 카카오 로드뷰(대부분 2025년 9~10월, 차가 못 들어간 길은 2011·2013년)를 보고 적었다.
// 로드뷰에 안 나온 면은 보이는 면과 같은 재료로 추정했다.
{
land.forecourts.push([4,0,14,8,16],[68,3,7,7,0],[50,3,11,9,20],[39,2,5,7,16],[31,5,6,8,24],[5,2,16,10,0],[26,0,12,16,60],[12,1,6,5,0],[87,0,15,14,33],[88,3,12,15,20],[1,1,18,12,0])
// 계단 참과 디딤판, 보행 판정에 같은 단높이를 쓴다. 바닥 기준은 마지막 단 바깥의 지면이다.
function stoneFlight(k,j,poly,width,start,count,tread,rise=.15,color=0xc5c3bc){
 const e=k.edge(j,poly),end=start+count*tread
 const low=level(...e.at(0,end))+.1-k.y0,top=low+count*rise
 const [x,z]=e.at(0,start),a=Math.cos(e.r),b=Math.sin(e.r)
 for(let i=0;i<count;i++){
  const o=start+(i+.5)*tread,y=top-i*rise
  const bottom=Math.min(y-.25,...[-1,0,1].map(s=>level(...e.at(s*width/2,o))-k.y0-.17))
  k.box(j,0,o,bottom,width,y-bottom,tread+.006,i%2?color:color-0x050505,cube,poly)
  k.box(j,0,o+tread/2,y-.042,width,.042,.035,0xede9df,cube,poly)
 }
 platforms.push((u,v)=>{
  const s=(u-x)*a-(v-z)*b,o=((u-x)*b+(v-z)*a)*e.sign
  if(Math.abs(s)<=width/2&&o>=0&&o<end-start)return k.y0+top-Math.floor(o/tread)*rise
 })
 return top
}
// 옥상 배열의 모듈과 은색 받침은 공용 인스턴스 묶음에 넣는다.
function solarRows(k,j,s,o,y,w,rows,poly=k.p){
 const n=Math.round(w/1.15)
 for(let i=0;i<rows;i++){
  const d=o-1.67*i
  k.box(j,s,d,y,w,.12,1.63,0x919c9e,cube,poly)
  for(let m=0;m<n;m++)k.box(j,s+((m+.5)/n-.5)*w,d,y+.12,w/n-.034,.05,1.57,(m+i)%4?0x243f55:0x2c495a,cube,poly)
 }
}
// 지면을 따라가는 광장 포장. 적색 블록과 회색 블록을 구분하고 고정된 줄눈을 그린다.
function courtPaving(k,j,poly,s0,s1,o0,o1,red=true,lift=.095){
 const e=k.edge(j,poly),[x,z]=e.at(0),a=Math.cos(e.r),b=Math.sin(e.r)
 const g=surface(512),n=red?10:8,step=512/n
 g.fillStyle=red?'#895e50':'#77787a';g.fillRect(0,0,512,512)
 for(let r=0;r<n*2;r++)for(let i=-1;i<n;i++){
  const t=((i+n)%n*7+r*3)%5
  g.fillStyle=(red?['#b77965','#c7866b','#c58777','#ac735f','#ca8a72']:['#a1a0a0','#adaaad','#acaba9','#b3b0ad','#a9a7a8'])[t]
  if(red==='diamond'&&Math.abs((i+n)%n-4.5)+Math.abs(r-9.5)/2<4.4)g.fillStyle='#c4b8a7'
  g.fillRect(step*(i+(r%2)/2),r*step/2,step-1.4,step/2-1.4)
 }
 const area=k.rect(j,s0,s1,o0,o1,poly)
 model.add(drape(area,lift,1.25,new T.MeshStandardMaterial({map:texture(g),side:T.DoubleSide,roughness:.92}),(u,v)=>[((u-x)*a-(v-z)*b)/3,((u-x)*b+(v-z)*a)/3]))
 land.paved.push((u,v)=>inside(area,u,v))
 // mapTurf가 도로 외에 별도로 포장한 광장까지 잔디로 칠하지 않도록 해당 셀만 비운다.
 land.extra.push(()=>{
  const unit=D.size/TN,cell=t=>Math.floor(t/unit+TN/2)
  const xs=area.map(p=>cell(p[0])),zs=area.map(p=>cell(p[1]))
  for(let j=Math.min(...zs);j<=Math.max(...zs);j++)for(let i=Math.min(...xs);i<=Math.max(...xs);i++){
   if(inside(area,(i+.5-TN/2)*unit,(j+.5-TN/2)*unit))turf[j*TN+i]=0
  }
 })
}
const {E,strip,bands,piers,pipes}=kit
const WHITE=0xe6e6e1,CREAM=0xe0d8c4,STONE=0xcdbfa4,STEEL=0x69747b,NAVY=0x33475a,BROWN=0x6e5648
// 유리판과 창틀은 공용 묶음에 넣고 다음 동의 난수 순서를 유지한다.
function glazing(k,j,a,b,rows,o=.13,frame=STEEL,pitch=1.22,shade=.86,poly=k.p){
 const saved=seed
 real.curtain(real.frame(k.edge(j,poly),k.y0),a,b,rows,{o,frame,pitch,shade,floors:rows.map(r=>r[0])})
 seed=saved
}
function boxwood(k,j,s,o,height,width){
 const [x,z]=k.edge(j).at(s,o)
 k.part(x,z,level(x,z)-k.y0-.03,width*.55,height*.61,width*.55,Math.sin(s)>0?0x496323:0x3d5824,0,ball)
}

const GREENROOF=0x64917f
// 벽보다 조금 튀어나온 창틀과 유리. 창이 적은 끝벽과 현관부에 쓴다.
function paneWindow(k,j,s,y,w,h,n=2,o=.03){
 k.box(j,s,o+.03,y,w,h,.07,WHITE,cube,k.p,false)
 for(let i=0;i<n;i++)k.box(j,s+((i+.5)/n-.5)*(w-.1),o+.07,y+.07,(w-.1)/n-.05,h-.14,.05,0x4e6168,glassBox,k.p,false)
}
// 평지붕 둘레의 기와 띠. 꼭짓점에서 이웃 변과 맞물리게 안팎으로 같은 거리만큼 민다.
function tiledRim(k,h,out=.85,back=1.8,rise=1.5){
 const p=k.p,n=p.length,shift=d=>p.map((q,i)=>{
  const a=k.edge((i+n-1)%n),b=k.edge(i),[ax,az]=a.at(0,d),[bx,bz]=b.at(0,d)
  const ux=Math.cos(a.r),uz=-Math.sin(a.r),vx=Math.cos(b.r),vz=-Math.sin(b.r),D0=ux*vz-uz*vx
  if(Math.abs(D0)<.05)return b.at(-b.L/2,d)
  const t=((bx-ax)*vz-(bz-az)*vx)/D0
  return [ax+ux*t,az+uz*t]
 })
 const A=shift(out),B=shift(-back),v=[]
 const quad=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d),at=(q,y)=>[q[0],k.y0+y,q[1]]
 for(let i=0;i<n;i++){
  const m=(i+1)%n
  quad(at(A[i],h),at(A[m],h),at(B[m],h+rise),at(B[i],h+rise))
  quad(at(B[i],h+rise),at(B[m],h+rise),at(B[m],h-.05),at(B[i],h-.05))
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0x9b5341,side:T.DoubleSide,roughness:.85}));m.userData.idx=k.id;m.castShadow=m.receiveShadow=true;model.add(m)
}

// 벽 기둥이 위로 가면서 차양 끝까지 휘어 나오는 받침. foot은 바닥, spring은 휘기 시작하는 높이다.
function curvedBracket(k,j,s,foot,spring,top,reach,w=.44,thick=.55,color=0xe9e6dc){
 const e=k.edge(j),inner=[[.05,foot]],outer=[[.05+thick,foot]],v=[]
 for(let i=0;i<=14;i++){
  const a=i/14*Math.PI/2,c=1-Math.cos(a),h=Math.sin(a)
  inner.push([.05+(reach-.05)*c,spring+(top-spring)*h]);outer.push([.05+thick+(reach-.05-thick)*c,spring+(top-thick-spring)*h])
 }
 const at=([o,y],u)=>{const [x,z]=e.at(s+u,o);return [x,k.y0+y,z]},quad=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d)
 for(let i=1;i<inner.length;i++){
  const a=inner[i-1],b=inner[i],c=outer[i],d=outer[i-1]
  for(const u of [-w/2,w/2])quad(at(a,u),at(b,u),at(c,u),at(d,u))
  quad(at(a,-w/2),at(b,-w/2),at(b,w/2),at(a,w/2));quad(at(d,-w/2),at(c,-w/2),at(c,w/2),at(d,w/2))
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.85}));m.userData.idx=k.id;m.castShadow=m.receiveShadow=true;model.add(m)
}

// 외부 피난계단. 벽 쪽과 바깥쪽의 반 층 계단을 하나의 참에서 연결한다.
function escapeStair(k,j,s,floors,rise){
 const e=k.edge(j),base=level(...e.at(s-2.19,1.5))+.1-k.y0
 const point=(u,o,y)=>{const [x,z]=e.at(s+u,o);return [x,k.y0+y,z]}
 const landing=(u,y)=>{
  k.box(j,s+u,1.56,y-.22,1.29,.22,3.14,WHITE)
  const edge=u+Math.sign(u)*.6
  for(const o of [.11,1.46,3.04])k.box(j,s+edge,o,y,.06,1.04,.06,STEEL)
  for(const h of [.36,.68,1.04])k.box(j,s+edge,1.57,y+h,.06,.053,3.06,STEEL)
 }
 for(let n=0;n<floors*2;n++){
  const d=n%2?-1:1,o=d>0?.8:2.33,y=base+n*rise/2
  landing(-d*2.35,y)
  for(let i=0;i<13;i++){
   const x=d*((i+.5)/13-.5)*3.46,h=y+(i+1)*rise/26
   k.box(j,s+x,o,h-.18,.275,.18,1.48,0xc8c8bf)
   if(i%3===0)k.box(j,s+x,o+.71,h,.052,1.04,.052,STEEL)
  }
  beam(point(-d*1.76,o,y-.07),point(d*1.76,o,y+rise/2-.07),.22,WHITE,1.51)
  for(const h of [.52,1.05])beam(point(-d*1.76,o+.71,y+h),point(d*1.76,o+.71,y+rise/2+h),.06,STEEL)
 }
 landing(-2.35,base+floors*rise)
 for(const u of [-2.91,2.91])k.columns(j,[s+u],2.99,0,base+floors*rise,.21,WHITE,false)
}

land.hedge=.4;land.sign='#a4202c';land.paver=8
land.court={5:[0xc48e69,0xcda483],6:[0xc48e69,0xcda483]}
land.rise={1:[2,'grass'],2:[2.6,'stone'],3:[2.6,'stone'],11:[2.4,'stone'],19:[1.8,'stone'],59:[2,'grass'],83:[1.3,'stone'],50:[1.2,'grass'],37:[1.2,'stone'],33:[1,'concrete']}
{const f=stadium(1,2,{});land.extra.push(()=>{const at=(a,b)=>[(f.cu+a)*f.c+(f.cv+b)*f.s,-(f.cu+a)*f.s+(f.cv+b)*f.c];for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])lightTower(...at(a*(f.tall?f.W+1:f.H*.6),b*(f.tall?f.H*.6:f.W+1)))})}

// ---- 외곽 담장과 옹벽 ----
// 위치는 D.edge 첫 점부터 경계선을 따라 잰 거리(m)다. 경계 바로 바깥에 세워 교내 통행을 막지 않는다.
// drop은 담장 바깥 길이 안쪽 지면보다 낮은 정도, solid는 바깥 길에서 잰 벽 높이, rail은 벽 위 난간 높이다.
const outerWalls={cum:null,buckets:new Map(),drops:[]}
function rimAt(s){
 const E=D.edge,n=E.length
 if(!outerWalls.cum){outerWalls.cum=[0];for(let i=0;i<n;i++){const [x,z]=E[i],[a,b]=E[(i+1)%n];outerWalls.cum.push(outerWalls.cum[i]+Math.hypot(a-x,b-z))}}
 const C=outerWalls.cum,total=C[n];s=(s%total+total)%total
 let i=0;while(i<n-1&&C[i+1]<=s)i++
 const [x,z]=E[i],[a,b]=E[(i+1)%n],L=C[i+1]-C[i],t=(s-C[i])/L,nx=-(b-z)/L,nz=(a-x)/L
 return {x:x+(a-x)*t,z:z+(b-z)*t,nx,nz,i}
}
// 막쌓기 돌벽. 고유 난수를 써서 기존 배치의 rand 순서를 건드리지 않는다.
function rubbleSkin(color,mortar=.42){
 const N=256,c=surface(N),img=c.createImageData(N,N);let q=77;const r=()=>(q=q*16807%2147483647)/2147483647
 const G=6,P=[];for(let j=0;j<G;j++)for(let i=0;i<G;i++)P.push([(i+.15+r()*.7)*N/G,(j+.15+r()*.7)*N/G,.72+r()*.36])
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  let a=1e9,b=1e9,tone=1
  for(const [u,v,t] of P){let dx=Math.abs(x-u),dy=Math.abs(y-v);dx=Math.min(dx,N-dx);dy=Math.min(dy,N-dy);const d=Math.hypot(dx,dy*1.25);if(d<a){b=a;a=d;tone=t}else if(d<b)b=d}
  const k=(b-a<3.2?mortar:tone)*255*(.94+r()*.1),o=(y*N+x)*4;img.data[o]=img.data[o+1]=img.data[o+2]=Math.min(255,k);img.data[o+3]=255
 }
 c.putImageData(img,0,0);const map=texture(c);map.repeat.set(1/2.6,1/2.6)
 return new T.MeshStandardMaterial({color,map,bumpMap:map,bumpScale:.8,roughness:.95})
}
const wallSkins={
 rubble:()=>rubbleSkin(0x958b7d),darkstone:()=>{const m=masonry('ashlar',0x5a5652).clone();for(const k of ['map','bumpMap'])if(m[k]){m[k]=m[k].clone();m[k].repeat.multiplyScalar(2.2);m[k].needsUpdate=true}return m},
 concrete:()=>masonry('conc',0xa9a69d),white:()=>{const c=surface(128);c.fillStyle='#fff';c.fillRect(0,0,128,128);c.fillStyle='rgba(120,120,112,.16)';for(let i=0;i<4;i++)c.fillRect(i*32+4,0,2,128);const map=texture(c);map.repeat.set(1/1.6,1/1.6);return new T.MeshStandardMaterial({color:0xf3f2ee,map,roughness:.85})}
}
function wallBucket(key){
 const B=outerWalls.buckets
 if(!B.has(key))B.set(key,{v:[],uv:[]})
 return B.get(key)
}
// 두 끝의 아래·위 높이가 다른 벽 토막. 길이와 높이를 미터로 텍스처 좌표에 쓴다.
function wallPrism(key,a,b,lo0,hi0,lo1,hi1,thick,out,run=0){
 const q=wallBucket(key),L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.01)return
 const nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L
 const p=(e,o,y)=>[e[0]+nx*o,y,e[1]+nz*o],o0=out-thick/2,o1=out+thick/2
 const quad=(w,uv)=>{for(const i of [0,1,2,0,2,3]){q.v.push(...w[i]);q.uv.push(...uv[i])}}
 for(const o of [o0,o1])quad([p(a,o,lo0),p(b,o,lo1),p(b,o,hi1),p(a,o,hi0)],[[run,lo0],[run+L,lo1],[run+L,hi1],[run,hi0]])
 quad([p(a,o0,hi0),p(b,o0,hi1),p(b,o1,hi1),p(a,o1,hi0)],[[run,0],[run+L,0],[run+L,thick],[run,thick]])
 quad([p(a,o0,lo0),p(b,o0,lo1),p(b,o1,lo1),p(a,o1,lo0)],[[run,0],[run+L,0],[run+L,thick],[run,thick]])
 for(const [e,l,h] of [[a,lo0,hi0],[b,lo1,hi1]])quad([p(e,o0,l),p(e,o1,l),p(e,o1,h),p(e,o0,h)],[[0,l],[thick,l],[thick,h],[0,h]])
}
function wallRun(s0,s1,opt){
 const {drop=0,solid=0,skin='concrete',thick=.3,cap,capH=.12,rail=0,style='bars',tint=0xe6e7e4,bay=2.6,post=.26,postSkin='concrete',mural,plinth,out:OUT=.28,gaps=[]}=opt
 rimAt(0)
 if(drop>=.4)outerWalls.drops.push([s0,s1,drop,gaps])
 // 모서리와 출입구에서 끊는다.
 const cuts=[s0,s1,...outerWalls.cum.filter(c=>c>s0+.2&&c<s1-.2)]
 for(const [m,w] of gaps)for(const c of [m-w/2,m+w/2])if(c>s0&&c<s1)cuts.push(c)
 cuts.sort((a,b)=>a-b)
 const spot=(s,shift)=>{const e=rimAt(s+shift);return [e.x,e.z]}
 let index=0
 for(let c=0;c+1<cuts.length;c++){
  const from=cuts[c],to=cuts[c+1],mid=(from+to)/2
  if(to-from<.25||gaps.some(([m,w])=>Math.abs(mid-m)<w/2))continue
  const count=Math.max(1,Math.round((to-from)/bay))
  for(let i=0;i<count;i++,index++){
   const p=from+(to-from)*i/count,q=from+(to-from)*(i+1)/count,A=spot(p,1e-4),B=spot(q,-1e-4)
   // 꺾이는 모서리에서는 벽 두께만큼 늘려 틈을 메운다.
   const len=Math.hypot(B[0]-A[0],B[1]-A[1]),stretch=out=>outerWalls.cum.some(v=>Math.abs(v-out)<.01)?OUT+thick/2:0,u=(B[0]-A[0])/len,v=(B[1]-A[1])/len,ea=stretch(p),eb=stretch(q)
   const A1=[A[0]-u*ea,A[1]-v*ea],B1=[B[0]+u*eb,B[1]+v*eb]
   const ya=level(...A)-drop,yb=level(...B)-drop
   if(solid){
    // 바깥 바닥 아래까지 내려 절단면과 벽 사이가 벌어지지 않게 한다.
    const M=[(A1[0]+B1[0])/2,(A1[1]+B1[1])/2],ym=(ya+yb)/2
    const parts=mural?[[A1,M,ya,ym,'c'+mural[index*2%mural.length]],[M,B1,ym,yb,'c'+mural[(index*2+1)%mural.length]]]:[[A1,B1,ya,yb,skin]]
    for(const [a,b,h0,h1,key] of parts){
     wallPrism(plinth?plinth.skin:key,a,b,h0-1.2,h0+(plinth?plinth.h:solid),h1-1.2,h1+(plinth?plinth.h:solid),thick+(plinth?.1:0),OUT,p)
     if(plinth)wallPrism(key,a,b,h0+plinth.h,h0+solid,h1+plinth.h,h1+solid,thick,OUT,p)
    }
   }
   if(cap!==undefined)wallPrism('c'+cap,A1,B1,ya+solid,ya+solid+capH,yb+solid,yb+solid+capH,thick+.12,OUT,p)
   const base=solid+(cap!==undefined?capH:0)
   if(rail){
    const L=q-p,at=t=>[A[0]+(B[0]-A[0])*t/L,A[1]+(B[1]-A[1])*t/L],y=t=>ya+(yb-ya)*t/L+base,ink='c'+tint
    const strip=(t0,t1,h0,h1,d=.05)=>wallPrism(ink,at(t0),at(t1),y(t0)+h0,y(t0)+h1,y(t1)+h0,y(t1)+h1,d,OUT)
    if(post){const w=Math.min(post,L*.4);wallPrism(postSkin,at(0),at(w),y(0)-.02,y(0)+rail+.08,y(0)-.02,y(0)+rail+.08,post,OUT)}
    const a=post?Math.min(post,L*.4):0
    if(style==='mesh'){strip(a,L,.05,.1);strip(a,L,rail-.06,rail)
     for(let h=.4;h<rail-.2;h+=.42)strip(a,L,h,h+.02,.02)
     for(let t=a+.14;t<L;t+=.17)strip(t,t+.02,.05,rail,.02)
     strip(a,a+.07,0,rail+.05,.08)
    }else if(style==='lattice'){
     for(const h of [.04,rail*.27,rail*.5,rail*.73,rail-.07])strip(a,L,h,h+.035)
     for(let t=a+.03,k=0;t<L;t+=.24,k++){strip(t,t+.03,.04,rail*(k%2?.5:1)-.04);if(k%2)strip(t+.1,t+.13,rail*.5,rail-.04)}
    }else{
     const gap=style==='panel'?.36:style==='slat'?.13:.16,w=style==='panel'?.05:style==='slat'?.1:.032
     strip(a,L,.08,.14);strip(a,L,rail-.14,rail-.07);if(style==='panel')strip(a,L,rail*.62,rail*.62+.05)
     for(let t=a+gap/2;t<L;t+=gap)strip(t,t+w,.08,style==='picket'||style==='slat'?rail:rail-.07,Math.min(w,.05))
    }
   }
  }
 }
}
// 경계 안쪽을 따라 심은 생울타리. 낮은 경계석을 함께 둔다.
function hedgeRun(s0,s1,{h=.9,w=1.3,inset=1.1,rows=1,curb,curbSkin='concrete',gaps=[]}={}){
 const list=[]
 for(let s=s0;s<s1;s+=w*.62){
  if(gaps.some(([m,g])=>Math.abs(s-m)<g/2+.4))continue
  const e=rimAt(s)
  for(let k=0;k<rows;k++){
   const o=-(inset+k*w*.7),x=e.x+e.nx*o,z=e.z+e.nz*o
   if(D.buildings.some(b=>inside(b[2],x,z))||onRoad(x,z,.5))continue
   list.push([x,z,h*(.92+.16*Math.abs(Math.sin(s*1.7+k))),w])
  }
 }
 if(curb)wallRun(s0,s1,{solid:curb,skin:curbSkin,thick:.22,gaps})
 return list
}
function finishWalls(){
 for(const [key,{v,uv}] of outerWalls.buckets){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals()
  const m=new T.Mesh(g,wallSkins[key]?wallSkins[key]():new T.MeshStandardMaterial({color:Number(key.slice(1)),roughness:.8,side:T.DoubleSide}))
  m.material.side=T.DoubleSide;m.castShadow=m.receiveShadow=true;model.add(m)
 }
 outerWalls.buckets.clear()
 // 걷기 화면을 처음 열 때 한 번, 옹벽 바깥 땅을 실제 길 높이로 낮춘다. 보행 지면은 land.extra보다 늦게 생기므로 표시 전환 때 처리한다.
 let done=false
 land.beyond.push({set visible(on){if(on&&!done){done=true;lowerOutside()}}})
}
const LOW_BAND=20
function lowerOutside(){
 const N=Math.floor(outerWalls.cum.at(-1)),raw=new Float32Array(N)
 for(const [a,b,h,gaps] of outerWalls.drops)for(let s=Math.ceil(a);s<b;s++)if(!gaps.some(([m,w])=>Math.abs(s-m)<w/2+1.5))raw[s%N]=Math.max(raw[s%N],h)
 // 문과 구간 끝에서는 6m에 걸쳐 원래 높이로 되돌린다.
 const drop=raw.map((_,s)=>{let h=99;for(let k=-6;k<=6;k++)h=Math.min(h,raw[(s+k+N)%N]+Math.abs(k)*.42);return h})
 const grass=pavement.walkOnly.children.find(m=>m.geometry?.attributes.color&&m.material.map)
 if(!grass)return
 const c=groundCanvas();c.fillStyle='white';c.fillRect(-D.size,-D.size,D.size*2,D.size*2)
 const pos=[],uv=[],tint=[],R0=[.1,3,8,12,16,LOW_BAND+.6]
 const dropAt=s=>{const i=Math.floor(s),t=s-i;return lerp(drop[i%N],drop[(i+1)%N],t)}
 const put=(s,o,e=rimAt(s))=>{const x=e.x+e.nx*o,z=e.z+e.nz*o,h=dropAt(s),k=o<=8?1:Math.max(0,1-(o-8)/(LOW_BAND-8));pos.push(x,level(x,z)-h*k*k*(3-2*k)+.01,z);uv.push(x/D.size+.5,.5-z/D.size);tint.push(.84,.83,.74)}
 c.fillStyle='black'
 for(let s=0;s<N;s++){
  // 낮춘 구간의 앞뒤 1m는 원래 높이의 면을 덧대 가림 그림과의 실금을 막는다.
  const live=drop[s]||drop[(s+1)%N],end=s===N-1?outerWalls.cum.at(-1)-.001:s+1.001
  if(!live&&!drop[(s+2)%N]&&!drop[(s+N-1)%N])continue
  const a=rimAt(s+.001),b=rimAt(end)
  if(live){c.beginPath();c.moveTo(a.x,a.z);c.lineTo(a.x+a.nx*LOW_BAND,a.z+a.nz*LOW_BAND);c.lineTo(b.x+b.nx*LOW_BAND,b.z+b.nz*LOW_BAND);c.lineTo(b.x,b.z);c.closePath();c.fill()}
  for(let i=1;i<R0.length;i++)for(const [t,o] of [[s+.001,R0[i-1]],[end,R0[i-1]],[end,R0[i]],[s+.001,R0[i-1]],[end,R0[i]],[s+.001,R0[i]]])put(t,o)
 }
 // 볼록한 모서리는 두 면의 법선 사이를 부채꼴로 채운다.
 for(const v of outerWalls.cum.slice(0,-1)){
  if(!dropAt(v))continue
  const a=rimAt(v?v-.001:outerWalls.cum.at(-1)-.001),b=rimAt(v+.001),turn=Math.atan2(a.nx*b.nz-a.nz*b.nx,a.nx*b.nx+a.nz*b.nz)
  const ahead=rimAt(v+1),convex=(ahead.x-b.x)*a.nx+(ahead.z-b.z)*a.nz<0
  if(!convex||Math.abs(turn)<.002)continue
  const n=Math.max(1,Math.ceil(Math.abs(turn)/.12)),ray=i=>{const t=turn*i/n,C=Math.cos(t),Q=Math.sin(t);return {x:b.x,z:b.z,nx:a.nx*C-a.nz*Q,nz:a.nx*Q+a.nz*C}}
  for(let j=0;j<n;j++){
   const p=ray(j),q=ray(j+1);c.fillStyle='black';c.beginPath();c.moveTo(p.x,p.z);c.lineTo(p.x+p.nx*LOW_BAND,p.z+p.nz*LOW_BAND);c.lineTo(q.x+q.nx*LOW_BAND,q.z+q.nz*LOW_BAND);c.closePath();c.fill()
   for(let i=1;i<R0.length;i++)for(const [e,o] of [[p,R0[i-1]],[q,R0[i-1]],[q,R0[i]],[p,R0[i-1]],[q,R0[i]],[p,R0[i]]])put(v,o,e)
  }
 }
 c.fillStyle='white';line(c,D.edge);c.fill()
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(tint,3));g.computeVertexNormals()
 const mat=grass.material.clone();mat.side=T.DoubleSide;const m=new T.Mesh(g,mat);m.receiveShadow=true;pavement.walkOnly.add(m)
 grass.material.alphaMap=texture(c);grass.material.alphaTest=.5;grass.material.needsUpdate=true
}
wallSkins.block=()=>masonry('ashlar',0x5c5e60)
wallSkins.stonelow=()=>masonry('ashlar',0x9c968b)
// 옹벽이 두 단인 구간. 아래 단은 경계 바깥에 세우고 사이를 흙과 관목으로 채운다.
function terraceRun(s0,s1,{lower=1,upper=.75,step=2.2,skin='block'}={}){
 wallRun(s0,s1,{drop:upper,solid:upper+.12,skin,thick:.34})
 wallRun(s0,s1,{drop:lower+upper,solid:lower+.1,skin,thick:.36,out:step+.2})
 wallRun(s0,s1,{drop:lower+upper,solid:lower,skin:'c'+0x5b5a3c,thick:step-.3,out:step/2+.22})
 for(let s=s0+1;s<s1-.6;s+=1.5){const e=rimAt(s),q=.85+.3*Math.abs(Math.sin(s*2.3)),x=e.x+e.nx*1.2,z=e.z+e.nz*1.2
  part(x,level(e.x,e.z)-upper-.12,z,q*1.25,q*.8,q*1.25,Math.sin(s)>0?0x496323:0x3d5824,0,ball)}
}
// 구간별 근거는 이어서하기.md의 외곽 구간별 기록에 있다. 거리(m)와 높이는 사진 비례 추정이다.
land.extra.push(()=>{
 const saved=seed,MURAL=[0x1f8f62,0xe2c25c,0x7fb2d2],hedge=[]
 const WHITE_RAIL={skin:'white',postSkin:'white',cap:0xe3e2dc,capH:.07,rail:.95,style:'panel',tint:0xa9b0b2,bay:3.1,post:.34}
 // 1 서쪽 큰길: 검은 돌 기단, 흰 벽, 흰 난간
 for(const [a,b] of [[3807.5,3949.03],[0,36]])wallRun(a,b,{...WHITE_RAIL,solid:1.95,plinth:{skin:'darkstone',h:1.2},drop:.9,tint:0xeceeec,rail:.85})
 // 2 백호관 서쪽: 낮은 콘크리트 담과 기둥 사이 난간
 wallRun(141,232,{solid:.6,drop:.3,rail:1.05,style:'panel',tint:0xdfe3e2,bay:2.9,post:.32})
 // 3 학군단 서쪽: 막쌓기 돌 옹벽
 wallRun(232,336,{drop:2.5,solid:2.9,skin:'rubble',thick:.45,cap:0x9d9a92,capH:.25,rail:1,style:'panel',tint:0xe9e8e2,bay:2.9,post:.34})
 // 4 학군단 남쪽: 낮은 턱과 기둥 난간, 덩굴 관목
 wallRun(336,421,{solid:.4,rail:1.05,style:'panel',tint:0xc9cbc7,bay:2.9,post:.3,gaps:[[405,5]]})
 hedge.push(...hedgeRun(338,420,{h:1.5,w:1.7,inset:1.3,gaps:[[405,5]]}))
 // 8 교수아파트 서쪽: 흰 창살 울타리
 wallRun(676,779,{solid:.12,rail:1.35,style:'picket',tint:0xeceeea,bay:2.6,post:0})
 // 9 교수아파트 남쪽: 콘크리트 담 위 흰 창살
 wallRun(779,841,{solid:.75,drop:.4,cap:0xaaa69c,capH:.1,rail:1.1,style:'picket',tint:0xeceeea,bay:2.8,post:0})
 // 11 보람관 남동쪽 문 옆
 wallRun(938,965,{solid:.1,rail:1.35,style:'picket',tint:0xeceeea,bay:2.6,post:0})
 // 문 양옆은 낮은 콘크리트 담과 초록 망 울타리다.
 for(const [a,b] of [[965,994],[1003,1040]])wallRun(a,b,{solid:.45,drop:.3,cap:0xb5b2a8,capH:.08,rail:1.75,style:'mesh',tint:0x4fa562,bay:2.7,post:0})
 // 12 면학관 남쪽: 색칠한 벽과 초록 망 울타리, 높은 생울타리
 wallRun(1040,1128,{solid:1.15,drop:.5,mural:MURAL,cap:0xe6e2d6,capH:.14,rail:1.75,style:'mesh',tint:0x4fa562,bay:2.7,post:0})
 hedge.push(...hedgeRun(1004,1127,{h:3.1,w:2.1,inset:1.5}))
 // 13 85번 남쪽: 색칠한 벽과 격자 울타리
 wallRun(1128,1192,{solid:1.35,drop:.5,mural:MURAL,cap:0xeceae2,capH:.14,rail:1.25,style:'lattice',tint:0x34302d,bay:2.8,post:.24,postSkin:'white'})
 // 14~15 창업보육센터에서 정문까지: 색칠한 벽과 흰 난간
 wallRun(1192,1462,{solid:.95,drop:.3,mural:[0x23806c,0xd9b44c,0x2f6fa8],cap:0xeceae4,capH:.08,rail:1,style:'panel',tint:0xf0f1ef,bay:3,post:.32,postSkin:'white',gaps:[[1256,7]]})
 // 17~20 정문에서 동문까지: 담장을 허문 녹지. 낮은 경계석과 생울타리
 hedge.push(...hedgeRun(1534,1868,{h:.95,w:1.4,inset:1.2,rows:2,curb:.34,curbSkin:'block',gaps:[[1648,5]]}))
 // 22~30 동쪽 골목: 흰 벽과 회색 난간
 wallRun(1939,2041,{...WHITE_RAIL,solid:.95,drop:.2,tint:0xe6e8e6,gaps:[[2017,4]]})
 wallRun(2041,2085,{...WHITE_RAIL,solid:1.95,drop:1.1})
 wallRun(2085,2759,{...WHITE_RAIL,solid:1.05,drop:.3,gaps:[[2388,14]]})
 // 31 북동쪽 모퉁이: 낮은 석재 벽과 어두운 널 울타리
 wallRun(2759,2875,{solid:.75,drop:.2,skin:'stonelow',cap:0xaaa59a,capH:.1,rail:1.35,style:'slat',tint:0x5a554d,bay:2.8,post:0})
 // 32~33 북쪽 큰길: 생울타리
 hedge.push(...hedgeRun(2877,3034,{h:1.2,w:1.5,inset:1.2,rows:2,curb:.25,gaps:[[2982,11]]}))
 // 35 문예관~예술대학: 검은 돌쌓기 한 단
 wallRun(3088,3186,{drop:.55,solid:.7,skin:'block',thick:.36})
 // 36 예술대학 앞: 검은 돌쌓기 두 단
 terraceRun(3186,3286)
 // 39 농대3호관: 낮은 경계석과 관목
 hedge.push(...hedgeRun(3440,3530,{h:.8,w:1.4,inset:1.3,curb:.3,gaps:[[3474,4]]}))
 // 40~42 어린이집에서 국민체육센터까지: 검은 돌쌓기 옹벽
 wallRun(3548,3676,{drop:1.15,solid:1.3,skin:'block',thick:.4})
 wallRun(3684,3732,{drop:.55,solid:.7,skin:'block',thick:.36})
 wallRun(3732,3794.5,{drop:1.35,solid:1.5,skin:'block',thick:.42})
 hedge.push(...hedgeRun(3550,3794,{h:.75,w:1.3,inset:1.1,gaps:[[3680,9]]}))
 finishWalls();bushRow(hedge);seed=saved
})

// ---- 북문 광장 ----
// 경계는 네이버 위성지도에서 읽어 모형의 길에 맞춰 옮겼다(위성 원본보다 남쪽으로 약 5m). 포장과 나무는 카카오 2025-09·10 거리 사진 기준이며 치수는 추정이다.
const northPlaza={
 // 교문 밖 은행 앞 회색 돌판, 은행과 주차장 사이의 붉은 벽돌
 stone:[[-132.2,-313.8],[-124.7,-321.9],[-113.2,-334.3],[-104.3,-335.3],[-97,-333.95],[-94.6,-322],[-95,-307.9],[-90.3,-302.7],[-107,-287.9],[-109.2,-287.1],[-111.5,-288]],
 strip:[[-97,-333.95],[-91.4,-332.9],[-93.2,-325],[-94.6,-322]],
 // 교문 안 붉은 벽돌
 brick:[[-105.7,-280.4],[-103.6,-282.8],[-92.5,-292.9],[-85,-289.6],[-79.5,-283.6],[-71.9,-277.3],[-45.3,-277],[-45.3,-249.5],[-51.5,-249.5],[-51.5,-251],[-62.4,-251],[-62.4,-226.7],[-69.2,-221.9],[-78.2,-222.9],[-95.6,-262.5],[-100.8,-272.2],[-105.4,-278.2]],
 // 경계석을 두른 풀밭: 단풍나무 화단, 소나무 화단, 네모 잔디밭
 beds:[[[-90.2,-262],[-87.6,-263.4],[-83.4,-262.6],[-80.9,-260],[-81,-257],[-83.6,-255.2],[-87.4,-255.6],[-90,-258.4]],
  [[-76,-254.2],[-72,-255.2],[-64,-255],[-62.6,-253.4],[-62.6,-239.4],[-65.6,-238.6],[-72.6,-241.6],[-76.6,-245.4],[-77.8,-250]],
  [[-71,-269.6],[-52,-269.6],[-51.1,-268.7],[-51.1,-258.5],[-52,-257.6],[-71,-257.6],[-71.9,-258.5],[-71.9,-268.7]]],
 // x, z, 수형, 높이, 너비, 색, 바닥의 나무 구멍 한 변(0이면 풀밭 안)
 trees:[[-123.5,-322,'round',8,8.4,0xd8e1c0,1.8],[-118.1,-327.9,'round',8.4,9,0xd5debe,1.8],[-112.7,-331.6,'round',7.6,7.6,0xd8e1c0,1.8],
  [-115.1,-308.4,'round',14,9.6,0xdfe9c0,2.4],[-106.4,-307.7,'round',13,9,0xdde7be,2.4],[-111.2,-299,'round',12.4,8.6,0xe1ebc2,2.4],[-107.6,-292.6,'round',9,4.6,0xe3ecc1,1.8],
  [-98.6,-280.2,'round',9.6,6,0xe3e9be,1.6],[-91.4,-284.6,'round',9.2,5.8,0xdde6bd,1.6],[-86.6,-280.4,'round',9.8,6.2,0xe2eabf,1.6],[-95.4,-272.6,'round',11,6.8,0xe1eabf,1.6],[-86.6,-271.4,'round',10.4,6.4,0xdee8be,1.6],[-91.6,-265.4,'round',12,7.4,0xdde7be,1.6],[-86.2,-250.3,'round',8.8,4.8,0xe8eec3,1.6],[-81.6,-238.8,'round',12.6,8,0xcad7b8,1.8],[-78.8,-230.6,'round',10.4,7,0xcdd9ba,1.8],[-67.6,-233.2,'round',9.8,6.6,0xcfdbbc,1.6],
  [-87.4,-260.4,'wide',6.4,5.6,0xd8dcb9,0],[-83.6,-259.8,'wide',6,5.2,0xdadab9,0],[-84.8,-257.2,'wide',6.6,5.6,0xd5dbb7,0],
  [-74.4,-251.6,'pine',10.4,6,0xc2cfb7,0],[-69.4,-252.2,'pine',11.2,6.4,0xc0cdb5,0],[-65.2,-250,'pine',10.6,6,0xc3d0b8,0],[-72.6,-246.4,'pine',11,6.2,0xc2ceb6,0],[-66.8,-244.6,'pine',10.2,5.8,0xc0cdb5,0]]
}
for(const p of [northPlaza.stone,northPlaza.strip,northPlaza.brick])land.paved.push((x,z)=>inside(p,x,z))
land.extra.push(()=>{
 const saved=seed,N=northPlaza
 // 찻길 옆 자동 관목은 실제 광장 가장자리에 없다.
 for(const list of [bushes,petals]){const keep=list.filter(([x,z])=>![N.stone,N.strip,N.brick].some(p=>inside(p,x,z)||edgeDistance(p,x,z)<.7));list.length=0;list.push(...keep)}
 const cells=(w,h,cols,rows,base,tones,gap)=>{
  const g=surface(512),a=512/cols,b=512/rows;g.fillStyle=base;g.fillRect(0,0,512,512)
  for(let r=0;r<rows;r++)for(let i=-1;i<cols;i++){g.fillStyle=tones[Math.floor(Math.abs(Math.sin(((i+cols)%cols+1)*12.9898+r*78.233)*43758.5453)%1*tones.length)];g.fillRect(a*(i+(r%2)/2),r*b,a-gap,b-gap)}
  return new T.MeshStandardMaterial({map:texture(g),side:T.DoubleSide,roughness:.92})
 }
 const floor=(p,mat,span,angle,lift)=>{const a=Math.cos(angle),b=Math.sin(angle);model.add(drape(p,lift,1.25,mat,(u,v)=>[(u*a-v*b)/span,(u*b+v*a)/span]))}
 const red=cells(3,3,10,20,'#7d4a3c',['#a5695a','#b07362','#aa6e60','#9c6252','#b57a68','#a66b5a','#ad7060'],1.2)
 floor(N.stone,cells(4.8,4.8,4,8,'#7f7f7c',['#a3a29e','#adaba6','#9b9a97','#a7a6a1','#9fa09e'],2),4.8,.7,.112)
 floor(N.strip,red,3,.7,.114);floor(N.brick,red,3,0,.112)
 // mapTurf가 광장 셀까지 잔디로 칠하지 않게 비운다.
 {const unit=D.size/TN,cell=t=>Math.floor(t/unit+TN/2)
 for(const p of [N.stone,N.strip,N.brick]){const xs=p.map(q=>cell(q[0])),zs=p.map(q=>cell(q[1]))
  for(let j=Math.min(...zs);j<=Math.max(...zs);j++)for(let i=Math.min(...xs);i<=Math.max(...xs);i++)if(inside(p,(i+.5-TN/2)*unit,(j+.5-TN/2)*unit))turf[j*TN+i]=0}}
 const grass=new T.MeshStandardMaterial({color:0x5b7834,side:T.DoubleSide,roughness:1}),curb=0xc3c1ba
 const edging=(p,w,h,step)=>eachEdge(p,(x,z,a,b,len)=>{const n=Math.ceil(len/step),r=-Math.atan2(b-z,a-x);for(let i=0;i<n;i++){const t=(i+.5)/n,u=lerp(x,a,t),v=lerp(z,b,t);part(u,level(u,v)-.1,v,len/n+w*.5,h+.1,w,curb,r)}})
 for(const p of N.beds){model.add(drape(p,.19,1.5,grass));edging(p,.2,.26,2)}
 for(const [x,z,,,,,s] of N.trees)if(s){const h=s/2,q=[[x-h,z-h],[x+h,z-h],[x+h,z+h],[x-h,z+h]];model.add(drape(q,.135,1,grass));edging(q,.12,.155,s)}
 plantTrees(N.trees.map(([x,z,shape,height,width,color])=>[x,z,0,{kind:'tree',shape,height,width,color,trunk:height*.036}]))
 seed=saved
})

// ---- 도서관 옆 광장과 서쪽 가로수길 입구 ----
// 경계는 네이버 위성지도와 카카오 2025-10(도서관 옆), 네이버 2021-01·카카오 2013-01(가로수길 입구) 거리 사진에서 읽었다. 차도 위치가 모형과 최대 4m 달라 동쪽 변은 모형의 차도에 맞췄다. 치수는 추정이다.
const campusPlaza={
 red:[
  [[176,-286],[181.3,-286],[180.2,-240],[205.9,-240],[205.75,-232],[172.9,-232],[172.9,-247.3],[174.4,-247.5]], // 도서관 옆 띠와 가운데 통로
  [[200.2,-270],[202.5,-269.75],[180.25,-241.9],[180.35,-245.2]] // 모퉁이에서 도서관으로 가는 사선 띠
 ],
 tan:[
  [[181.3,-286],[185.5,-286],[189.4,-279.4],[200.2,-270],[180.35,-245.2]],
  [[202.5,-269.75],[205.4,-269.4],[206.8,-267.4],[205.9,-240],[180.2,-240],[180.25,-241.9]]
 ],
 brown:[[[172.9,-232],[205.75,-232],[206.1,-199],[203.6,-195.8],[178.4,-195.8],[173.4,-197.4],[173.4,-229],[172.9,-229.2]]],
 west:[[[-226.2,15.4],[-226.8,18.2],[-229,21],[-234,26.8],[-221.8,24],[-214.2,21.2],[-205.6,19.9],[-211,18.6],[-214.8,16.9],[-216.2,15.4]]],
 // 소나무 화단: 화강석 턱 위 관목
 planter:[[197.4,-256.6],[201.8,-257],[204.2,-255.4],[204.6,-252],[204.4,-242.6],[203,-240.7],[198.6,-240.9],[196.6,-243],[196,-249]],
 pines:[[199,-253.4,8.6,6.2],[202.4,-252.6,10.4,6.8],[200.4,-249,11,7],[202.6,-246.2,9.4,6.2],[198.8,-245,8.4,6],[201.8,-243,9.8,6.4]],
 // 느티나무: x, z, 높이, 너비
 trees:[[186.4,-281,8.6,8.4],[190.6,-275.6,8.8,8.2],[186.4,-275.4,8,7.4],[186,-269.2,7,6.2],[185.8,-263.4,6.8,6],[185.6,-257.6,6.6,5.8],[185.6,-252,6.4,5.8],
  [202.6,-261.4,9.6,9],[197.8,-255.6,6.6,6],[193.4,-249.8,6.4,6],[190.4,-244.6,6.2,5.8],
  [184,-228.6,7,7],[194.6,-228.8,6.4,5.8],[198.8,-226.6,7.2,6],[203,-228,7.4,6.2],[183.4,-221.4,7.2,7],[191,-220.8,6.6,6],[199.6,-217.8,7.8,6.6],[185,-214.8,7.4,7],[202.8,-211.4,8.6,7.6],[193.6,-211.8,7.4,6.8],[182.4,-205.4,8.6,8.4],[188.4,-207.4,8.2,7.8],[195.2,-205.2,8.8,8.2],[201.6,-204,9,8.4]]
}
const campusFloors=[...campusPlaza.red,...campusPlaza.tan,...campusPlaza.brown,...campusPlaza.west]
for(const p of campusFloors)land.paved.push((x,z)=>inside(p,x,z))
land.extra.push(()=>{
 const saved=seed,N=campusPlaza
 const brick=(base,tones)=>{
  const g=surface(512),a=51.2,b=25.6;g.fillStyle=base;g.fillRect(0,0,512,512)
  for(let r=0;r<20;r++)for(let i=-1;i<10;i++){g.fillStyle=tones[Math.floor(Math.abs(Math.sin(((i+10)%10+1)*12.9898+r*78.233)*43758.5453)%1*tones.length)];g.fillRect(a*(i+(r%2)/2),r*b,a-1.2,b-1.2)}
  return new T.MeshStandardMaterial({map:texture(g),side:T.DoubleSide,roughness:.92})
 }
 const floor=(p,mat,lift=.112)=>model.add(drape(p,lift,1.25,mat,(u,v)=>[u/3,v/3]))
 const red=brick('#7d4a3c',['#a5695a','#b07362','#aa6e60','#9c6252','#b57a68','#a66b5a','#ad7060']),tan=brick('#6e5140',['#9a7355','#936a50','#a27a5b','#8e664c','#9d7053']),brown=brick('#6b4a3e',['#94695a','#8c6152','#9c7060','#a07358','#8a6456'])
 for(const p of N.red)floor(p,red);for(const p of N.west)floor(p,red,.165);for(const p of N.tan)floor(p,tan);for(const p of N.brown)floor(p,brown)
 for(const list of [bushes,petals]){const keep=list.filter(([x,z])=>!campusFloors.some(p=>inside(p,x,z)||edgeDistance(p,x,z)<.7));list.length=0;list.push(...keep)}
 {const unit=D.size/TN,cell=t=>Math.floor(t/unit+TN/2)
 for(const p of campusFloors){const xs=p.map(q=>cell(q[0])),zs=p.map(q=>cell(q[1]))
  for(let j=Math.min(...zs);j<=Math.max(...zs);j++)for(let i=Math.min(...xs);i<=Math.max(...xs);i++)if(inside(p,(i+.5-TN/2)*unit,(j+.5-TN/2)*unit))turf[j*TN+i]=0}}
 const grass=new T.MeshStandardMaterial({color:0x5b7834,side:T.DoubleSide,roughness:1})
 const kerb=(x,z,a,b,w,h,step,color=0xc3c1ba)=>{const n=Math.ceil(Math.hypot(a-x,b-z)/step),len=Math.hypot(a-x,b-z)/n,r=-Math.atan2(b-z,a-x);for(let i=0;i<n;i++){const t=(i+.5)/n,u=lerp(x,a,t),v=lerp(z,b,t);part(u,level(u,v)-.1,v,len+w*.5,h+.1,w,color,r)}}
 const edging=(p,...s)=>eachEdge(p,(x,z,a,b)=>kerb(x,z,a,b,...s))
 model.add(drape(N.planter,.46,1.2,grass));edging(N.planter,.34,.55,1.2,0xb3afa6)
 eachEdge(N.planter,(x,z,a,b,len)=>{const n=Math.max(1,Math.round(len/1.05));for(let i=0;i<n;i++){const t=(i+.5)/n,u=lerp(x,a,t),v=lerp(z,b,t);shrub(lerp(u,200.6,.2),lerp(v,-248.8,.13),1.15,1.3)}})
 for(const [x,z] of N.trees){const h=.8,q=[[x-h,z-h],[x+h,z-h],[x+h,z+h],[x-h,z+h]];model.add(drape(q,.135,1,grass));edging(q,.12,.155,1.6)}
 // 가로수길 입구 양옆의 휜 경계석과 차도 끝 볼라드
 const w=N.west[0];for(const [i,j] of [[0,1],[1,2],[2,3],[6,7],[7,8],[8,9]])kerb(...w[i],...w[j],.16,.2,1.2)
 for(let i=0;i<7;i++){const x=-225.4+i*1.4;part(x,level(x,16.1)+.1,16.1,.42,.62,.42,0x9a978f,0,pole)}
 plantTrees([...N.trees.map(([x,z,height,width])=>[x,z,0,{kind:'tree',shape:'round',height,width,color:0xb9c6a8,trunk:height*.036}]),...N.pines.map(([x,z,height,width])=>[x,z,0,{kind:'tree',shape:'pine',height,width,color:0xc1cdb5,trunk:height*.04}])])
 seed=saved
})

land.extra.push(()=>island(458.7,160.4,7.2)) // 사회과학대 앞 회차로
// 서쪽 문(대현로 쪽, 2025.9 로드뷰): 가로 줄눈이 깊은 흰 화강석 문주 셋 위에 둥근 등, 사이는 접이식 스테인리스 문, 양옆 낮은 살 담장
land.extra.push(()=>{
 const g=gateFrame(-621.7,126.5,-1.2566),S=masonry('ashlar',0xdedcd6)
 g.apron({u:[-14,9],v:[-5,11],roads:[[-11.4,3]],side:'#b5644f',tile:[.4,.2],draw:p=>{p.line([3,-5],[3,11],'#e2b02c',.2)}})
 for(const [u,w,h] of [[-13.6,4.2,2.5],[-1.3,2.5,2.7],[4.6,3,2.9]]){
  for(let e=0;e<6;e++)g.slab(u,0,e*h/6+.02,w-(e%2?.12:0),h/6-.05,1.1-(e%2?.1:0),S);g.slab(u,0,0,w-.25,h-.05,.9,S)
  g.put(u,0,h,w+.12,.14,1.2,0xcfccc4);g.put(u,0,h+.14,.14,.4,.14,0x5a5e60,pole);g.put(u,0,h+.5,.5,.5,.5,0xf0dcae,ball)
 }
 for(const [a,b] of [[-11.4,-2.7],[.1,3]]){for(let u=a;u<=b;u+=.3){g.put(u,-.1,.12,.045,1.35,.045,0xc7cbcd,pole);g.bar([u,-.15,.2],[u+.3,.05,1.4],.035,0xb7bcbf)}g.put((a+b)/2,-.1,1.45,b-a,.05,.4,0xc7cbcd)}
 g.put(-10.8,.2,0,.8,1.5,.5,0xb9bdbe)
 for(let i=0;i<5;i++){const u=7+i*2.1;g.put(u,0,0,.32,1.5,.32,0xe9e8e3);g.put(u+1.05,0,0,1.8,.45,.25,0xe9e8e3);for(let q=0;q<6;q++)g.put(u+.3+q*.3,0,.45,.05,.9,.05,0xa9afb1,pole);g.put(u+1.05,0,1.33,1.8,.06,.08,0xa9afb1)}
 g.register('경북대학교 서쪽 문',3.6,18)
})
// 경북대학교 정문(사용자 제공 실물 사진·2025 로드뷰 대조): 진짜 곡면 ExtrudeGeometry 샴페인-건메탈 연속 리본 문주(좌측 오픈 스카이 U루프 위 자립 3D 빨간 KNU + 흰 경북대학교) + 우측 곡면 C루프 빨간 링 로고 수위실 + 원형 투각 교표 교시탑 + 팔공산 바위 표지석 + 구 석조 문주 + 버스정류장
land.gateZones.push([324.9,458,23],[-621.7,126.5,13])
land.extra.push(()=>{
 const g=gateFrame(324.9,458,.433)
 g.apron({u:[-21,20],v:[-9,20],roads:[[-8,8.4]],side:'#a65443',tile:[.4,.2],draw:p=>{for(const a of [-.25,.1])p.line([a,-9],[a,20],'#e2b02c');for(const a of [-4.2,4.4])p.line([a,3],[a,20],'#f1efe8',.14,[3,4]);for(let i=0;i<9;i++)p.fill(-7.8+i*1.8,-6.9+i*1.8,2.2,2.7,i%2?'#26282a':'#e2b02c');p.text('30',4.2,8,2);p.zebra(-7.9,8.3,14.5,18.5,'#e2b02c')}})
 const D2=2.2
 // 1) 메인 연속 곡면 리본 문주(T.Shape + absarc + ExtrudeGeometry로 실제 사진과 동일한 매끄러운 90°/180° 곡선 띠 구현)
 const addRibbon=(shape,depth,color,metal=.45,rough=.34,zOff=0)=>{
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:.06,bevelSize:.05,bevelSegments:3,curveSegments:20})
  geo.translate(0,0,-depth/2+zOff)
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,metalness:metal,roughness:rough}))
  m.position.set(g.x,g.y0,g.z);m.rotation.y=g.r;m.castShadow=true;m.receiveShadow=true;model.add(m);return m
 }
 // 외곽 연속 샴페인-실버 리본 프로파일(우측 기둥 -> 90° 곡선 -> 상부 빔 -> 좌측 180° 오픈 U루프 -> 하부 빔 -> 90° 곡선 -> 중앙 기둥)
 const buildRibbon=(pad=0)=>{
  const t=.58-pad*2,roR=1.35-pad,riR=.77+pad,uY=5.55,uRo=1.22-pad,uRi=.64+pad,cRo=1.18-pad,cRi=.6+pad
  const s=new T.Shape()
  // 바깥쪽 윤곽: 우측 기둥 바깥(u=9.2)에서 시작해 시계반대방향으로 전체 리본 추적
  s.moveTo(9.2-pad,0)
  s.lineTo(9.2-pad,6.77-roR-pad)
  s.absarc(9.2-roR-pad,6.77-roR-pad,roR,0,Math.PI/2,false)
  s.lineTo(-9.3,6.77-pad)
  s.absarc(-9.3,uY,uRo,Math.PI/2,Math.PI*1.5,false)
  s.lineTo(-1.85,uY-uRo)
  // 하부 바깥 곡선(중앙 기둥 좌측으로 90° 꺾임)
  s.absarc(-1.85,uY-uRo-cRi,cRi,Math.PI/2,0,true)
  s.lineTo(-1.85+cRi,0)
  // 중앙 기둥 안쪽(우측)에서 위로 올라가며 내부 윤곽 추적
  s.lineTo(-1.85+cRo,0)
  s.lineTo(-1.85+cRo,uY-uRo-cRi)
  s.absarc(-1.85,uY-uRo-cRi,cRo,0,Math.PI/2,false)
  s.lineTo(-9.3,uY-uRi)
  s.absarc(-9.3,uY,uRi,Math.PI*1.5,Math.PI/2,true)
  s.lineTo(9.2-roR-pad,6.77-t-pad)
  s.absarc(9.2-roR-pad,6.77-roR-pad,riR,Math.PI/2,0,true)
  s.lineTo(9.2-t-pad,0)
  s.closePath()
  return s
 }
 // 메인 샴페인-티타늄 브러시드 메탈 쉘 + 전후면 중앙 음각 다크건메탈 띠
 addRibbon(buildRibbon(0),D2,0xc7a79d,.25,.5,0)
 addRibbon(buildRibbon(.07),D2-.5,0x5b5450,.42,.42,0);for(let u=-8;u<8;u+=1.9)for(const v of [-1.16,1.16])g.put(u,v,6.2,.03,.55,.03,0x7e6a64)
 // 좌측 오픈 U루프 하단을 받치는 가느다란 원형 은색 지지 기둥 + 좌측 끝 수직 가는 기둥 포인트(실물 사진)
 g.bar([-7.7,.3,0],[-8.7,.3,7.2],.34,0xe9e8e4);g.bar([-7.5,-.5,0],[-6.6,-.5,4.4],.34,0xe9e8e4)
 g.put(-8.35,0,0,.78,.28,.78,0x686562,pole)
 // 중앙 기둥 안쪽의 슬림 주차 정산/안내 파일론(과도한 빨간 지붕 박스 제거 — 실물 사진의 단정한 회백색 정산 기둥)
 g.put(-.95,.2,0,1.7,.3,2.6,0x2f8a4f);g.put(-.95,.2,.3,1.25,2.6,1.7,0xd8d7d2);g.put(-.95,1.08,1.7,1.05,.95,.05,0xe8c33a);g.put(-.95,.2,3,1.3,.45,1.75,0x23366b)
 g.put(-.95,1.02,1.55,.95,.95,.06,0x272d34)
 g.put(-.95,.2,2.95,1.35,.16,1.72,0x4a4d50)
 // 좌측 오픈 스카이 U루프 안쪽 하부 리본 위에 자립한 3D 입체 채널 문자(뒤가 하늘로 뚫려 있음! 빨간 KNU 바로 옆 흰 경북대학교)
 g.label(-7.2,D2/2-.2,5.56,2.45,.92,'KNU',{mode:'channel',color:'#e01e2e',mainPx:265,weight:800,track:.05,depth:.18,metal:.18,rough:.22,noShadow:true})
 g.label(-4.1,D2/2-.2,5.55,4.2,.88,'경북대학교',{mode:'channel',color:'#ffffff',mainPx:230,weight:700,track:.10,depth:.16,metal:.26,rough:.24,noShadow:true})
 g.label(-4.1,-D2/2+.2,5.55,4.2,.88,'경북대학교',{mode:'channel',color:'#ffffff',mainPx:230,weight:700,track:.10,depth:.16,metal:.26,rough:.24,noShadow:true,flip:true})
 // 3) 좌측 팔공산 28톤 천연 화강암 표지석("KNU / 경북대학교")
 g.rockSign(-14.2,3.8,6.2,1.95,1.8,'KNU','경북대학교','#a82028',{subColor:'#1f2428',mainPx:134,subPx:66})
 // 4) 안쪽 광장: 사각 베이지 화강석 교시탑(높이 19.5m) + 상단 원형 투각 청동 교표(실물 사진) + 구 정문 거친 화강석 쌍문주
 g.put(-11.8,-10.5,0,3.2,.5,3.2,0xa5a299);g.put(-11.8,-10.5,.5,1.35,18.2,1.35,0xcbc4b5)
 const [tx,tz]=g.at(-11.8,-10.5)
 const tRing=new T.Mesh(new T.TorusGeometry(1.12,.19,12,36),new T.MeshStandardMaterial({color:0x4a4743,roughness:.42,metalness:.48}))
 tRing.position.set(tx,g.y0+19.45,tz);tRing.rotation.y=g.r;tRing.castShadow=true;model.add(tRing)
 const tInner=new T.Mesh(new T.TorusGeometry(.64,.11,10,28),new T.MeshStandardMaterial({color:0x9f8b68,roughness:.38,metalness:.6}))
 tInner.position.set(tx,g.y0+19.45,tz);tInner.rotation.y=g.r;model.add(tInner)
 for(let a=0;a<4;a++){
  const spoke=new T.Mesh(new T.BoxGeometry(2.05,.13,.16),new T.MeshStandardMaterial({color:0x6a645a,roughness:.45,metalness:.5}))
  spoke.position.set(tx,g.y0+19.45,tz);spoke.rotation.y=g.r;spoke.rotation.z=a*Math.PI/4;model.add(spoke)
 }
 for(const u of [-14.6,-8.8]){
  g.put(u,-5.4,0,2.2,.45,2.2,0x99968e);g.put(u,-5.4,.45,1.75,4.2,1.75,0xb9b6ad)
  for(let y=1.0;y<4.5;y+=.52)g.put(u,-5.4,y,1.79,.04,1.79,0x89867e)
  g.put(u,-5.4,4.65,2.05,.32,2.05,0xcac7be);g.put(u,-5.4+1.0,2.2,.8,1.3,.06,0x272a2d)
 }
 // 5) 차단기·볼라드·버스정류장
 g.barrier(-4.4,-1.6,1,3.2);g.barrier(5.6,-1.6,-1,3.2)
 g.bollards(-16,-6,6.8,5);g.bollards(6.5,16.5,6.8,5)
 g.busStop(-19.5,6.2,'경북대 정문',0xa4202c)
 g.register('경북대학교 정문',20.5,28)
})
// 91·92 정문 우측 곡면 C-루프 빨간 링 로고 수위실(사용자 제공 실물 사진 대조: 92=화강석 기단·유리창 본체, 91=둥근 모서리 샴페인-건메탈 C루프 쉘 + 원형 개구부 속 입체 빨간 링 KNU 로고)
designs[91]=k=>{
 // 92번과 이어진 수위실의 남쪽 절반
 k.mass(k.p,0,1.25,{all:'granite/blank'},{cope:null});k.mass(k.p,1.25,3.3,{all:'smoke/cw/1.5'},{cope:null,roof:0x8d8884})
 for(let j=0;j<4;j++){const W=E(k,j);k.box(j,0,.06,2.35,W*2,.85,.1,0xd3e6d6);for(let s=-W;s<=W+.01;s+=W/2)k.box(j,s,.1,1.25,.1,2,.12,0x57504e);k.box(j,0,.1,2.3,W*2,.1,.12,0x57504e)}
 // 지붕: 북쪽 끝은 둥글게 내밀고 남쪽 끝은 둥글게 꺾여 땅까지 내려온다
 const e=k.edge(0),D=E(k,0),a=-D-9.4,b=D+.75,H=4.25,t=.62,R=1.05,sh=new T.Shape()
 sh.moveTo(a+t/2,H-t);sh.absarc(a+t/2,H-t/2,t/2,-Math.PI/2,Math.PI/2,true);sh.lineTo(b-R,H);sh.absarc(b-R,H-R,R,Math.PI/2,0,true);sh.lineTo(b,-.3);sh.lineTo(b-t,-.3);sh.lineTo(b-t,H-R);sh.absarc(b-R,H-R,R-t,0,Math.PI/2,false);sh.closePath()
 const deep=E(k,1)*2+.9,geo=new T.ExtrudeGeometry(sh,{depth:deep,bevelEnabled:false,curveSegments:14}),[x,z]=e.at(0,.45-deep)
 const roof=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xa58e8b,metalness:.35,roughness:.45}));roof.position.set(x,k.y0,z);roof.rotation.y=e.r;roof.castShadow=roof.receiveShadow=true;model.add(roof)
 for(const s of [a+2,a+2.6])k.brace(0,s,0,a+2.3,H-t,-.6,.16,0xb9c2c8)
 k.enter(0,0,0,{path:0,known:true,approach:9})
}
designs[92]=k=>{
 // 정문 수위실(네이버 2026-06, 카카오 2025-09): 흰 돌 기단, 띠창, 연녹색 판. 금속 지붕은 91번에서 함께 그린다
 k.mass(k.p,0,1.25,{all:'granite/blank'},{cope:null});k.mass(k.p,1.25,3.3,{all:'smoke/cw/1.5'},{cope:null,roof:0x8d8884})
 for(let j=0;j<4;j++){const W=E(k,j);k.box(j,0,.06,2.35,W*2,.85,.1,0xd3e6d6);for(let s=-W;s<=W+.01;s+=W/2)k.box(j,s,.1,1.25,.1,2,.12,0x57504e);k.box(j,0,.1,2.3,W*2,.1,.12,0x57504e)}
 k.door(1,0,0,{w:1.2,h:2.2,canopy:0,known:true,path:4})
}
// IT 1호관: 흰 타일 10층 판상형. 동쪽 끝은 창 없는 벽에 계단실이 튀어나온다
designs[0]=k=>{
 const N=E(k,7);k.mass(k.pick(0,1,2,7),0,37,{all:'wtile/blank',1:'wtile/wide/3.7',3:'wtile/wide/3.7'},{cope:WHITE})
 k.mass(k.pick(3,4,5,6),0,22,{all:'wtile/blank',1:'wtile/blank'},{cope:WHITE});k.mass(k.rect(7,-N+3,-N+11,-2,-15),37,41,'wtile/blank')
 pipes(k,1,[-24,-8,8,24],37,0xc5c9ca);k.porch(7,0,0,{w:11,d:5,h:3.6,text:'IT대학 1호관'});k.door(7,0,0,{w:5,canopy:0,known:true,path:7});k.door(4,0,0,{w:2.4,canopy:1.4,main:false});k.door(1,0,0,{main:false})
 const p=k.pick(0,1,2,7)
 for(let i=0;i<10;i++){
  const y=i*3.7+1
  glazing(k,2,-1.35,1.35,[[y,y+1.83,0]],.16,0xaaa9a5,1,.74,p)
  if(i>0&&i<6)glazing(k,4,-1.13,1.13,[[y,y+1.87,0]],.15,0xb6b8ba,1.12)
 }
 for(const s of [-1.55,1.55])k.box(2,s,.14,0,.21,36.8,.35,WHITE,cube,p)
}
// IT 2호관: 중정을 둘러싼 베이지 3층, 갈색 홈통, 넓은 화강석 계단 위 현관
designs[1]=k=>{
 const W=E(k,1),c=k.mid,h=[[-15,-16],[-15,16],[15,16],[15,-16]].map(([x,z])=>[c[0]+x,c[1]+z]);k.mass(k.p,0,12.6,{all:'beige/ribbon/3.9',hole:'beige/ribbon/3.9'},{holes:[h],cope:0xe6d9bf})
 for(let j=0;j<4;j++)pipes(k,j,[-.8,-.48,-.16,.16,.48,.8].map(f=>f*E(k,j)),12.4,BROWN);bands(k,1,-W,W,12.5,12.5,1,.7,0xe6d9bf,.9)
 const y=stoneFlight(k,1,k.p,16.8,5.25,11,.38,.14,0xb9b3a8)
 courtPaving(k,1,k.p,-8.44,8.44,9.44,17.55,true,.111)
 k.deck(k.rect(1,-8.42,8.42,5.26,-.3),y)
 k.porch(1,0,0,{w:13,d:5,h:y+3.22,t:.74,color:0xdcc9a4,n:2,text:'전자공학부'})
 for(const s of [-2.6,2.6])k.door(1,s,.1,{w:4.35,y,canopy:0,known:true,path:0,main:s<0})
 for(const side of [-1,1])for(let n=0;n<6;n++)boxwood(k,1,side*(9.54+.31*Math.sin(n)),2+n*1.38,1.94+(n%3)*.32,2.26)
 // IT1호관으로 가는 연결다리(카카오 2025-10, 네이버 2026-06): 검정·황토 띠를 두른 흰 원기둥
 {const a=[97.4,201.4],b=[126.6,238],L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],at=(t,o)=>[a[0]+u[0]*t-u[1]*o,a[1]+u[1]*t+u[0]*o],q=[at(0,-1.9),at(L,-1.9),at(L,1.9),at(0,1.9)]
  k.mass(q,4.3,8.4,{all:'white/wide/4',1:'white/blank',3:'white/blank'},{cope:0xd9d6cc,soffit:0xbdb9af,autoRoof:false});k.open(q);k.posts=k.posts||[]
  for(const t of [4,12,19,36.5,43])for(const o of [-1.45,1.45]){const [x,z]=at(t,o),g=level(x,z)-k.y0;if(t>L-2)continue
   k.part(x,z,g-.2,.72,4.5-g,.72,0xe4e1d6,0,pole);k.part(x,z,g+1,.76,.22,.76,0x2f3032,0,pole);k.part(x,z,g+1.22,.76,.2,.76,0xb98a45,0,pole);k.posts.push([x,z,.7])}}
}
designs[2]=k=>{k.mass(k.p,0,16,{all:'brick/wide/3.9',9:'wtile/blank',0:'brick/ribbon/3.9',8:'brick/ribbon/3.9'},{cope:CREAM});pipes(k,8,[-26,-9,9,26],16,BROWN);k.porch(7,0,0,{w:9,d:4,h:3.2,color:CREAM});k.door(7,0,0,{w:4,canopy:0,path:5});k.door(0,0,0,{main:false});
 for(const j of [0,8]){
 const L=E(k,j)
 bands(k,j,-L,L,3.75,16,3.9,.54,WHITE,.32)
 piers(k,j,4.5,.5,.33,16,WHITE)
 k.fins(j,-L+.4,L-.4,Math.round(L*7.5),.68,2.62,.036,.06,.19,0x858b8a)
 }
 // 북쪽(네이버 2025-06): 분홍빛 회색 기둥과 1층의 크림색 콘크리트 틀
 piers(k,7,4.5,.7,.35,16,0xece2df)
 {const N=E(k,7);for(let x=-N+.6;x<N;x+=4.5)if(Math.abs(x)>5.5)k.box(7,x,.95,0,.75,3.6,.6,0xf0e6cc);for(const d of [-1,1])k.box(7,d*(N+5.3)/2,.7,3.4,N-5.3,.75,1.4,0xf0e6cc)}
}
// IT4호관 414동(카카오 2025-10, 네이버 2025-06): 흰 띠창 3층, 남쪽 양 모서리의 청동색 금속 탑과 그 사이 어두운 유리
designs[3]=k=>{
 const H=11.6,W=E(k,1),L=E(k,0);k.mass(k.p,0,H,{all:'wtile/wide/3.8',1:'wtile/blank',3:'wtile/blank'},{cope:WHITE})
 for(const j of [0,2]){for(let f=1;f<4;f++)k.box(j,0,.2,f*3.8-1,2*L,1.15,.4,0xf3f3ef);k.box(j,0,.45,H-.1,2*L,.5,.9,0xf3f3ef);piers(k,j,4.2,.35,.35,H,0xf3f3ef)}
 for(const [a,b] of [[-W-.3,-.6],[3.7,W+.3]])k.mass(k.rect(1,a,b,1.2,-5),0,H+2.6,'silver/blank',{cope:0xd8d0c8})
 k.mass(k.rect(1,-.6,3.7,.6,-3),0,H+1.2,'dark/blank',{cope:0x55585b});glazing(k,1,.1,3,[[1.2,H+.6,0]],.66,0x6c7276,1.4,.8)
 for(const y of [2.6,5.6,8.8,11.8])paneWindow(k,1,-6.4,y,1.5,1,2,1.2);k.sign(0,L-2.4,.1,H+1.5,'414',1.1,'#f4f4f0')
 k.door(1,-2.6,1.2,{main:false,w:2,canopy:1.6});k.porch(0,-10.3,0,{w:10,d:4,h:3.2,color:0xe9e8e2});k.door(0,-10.3,0,{w:3,canopy:0,path:5})
}
// IT융복합관: 은회색 금속판, 노란 창틀 띠, 서쪽은 기둥 위로 떠 있다
designs[4]=k=>{
 const W=E(k,1),V=E(k,0);k.mass(k.pick(0,1,2,3,4,5),4,19.5,{all:'ltile/pair/3.8',0:'wtile/blank',2:'ltile/blank'},{cope:0xd5dadc,soffit:0x8d9599})
 // 동쪽 끝 1층은 기둥만 있는 주차 통로(카카오 2025-10, 네이버 2026-06)
 {const q=k.p,cut=W*.36-1.9,a=k.edge(1).at(cut,0),e=[a[0],q[3][1]]
  k.mass([q[0],q[1],a,e,q[4],q[5]],0,4,{all:'ltile/wide/4',0:'wtile/blank',2:'conc/blank'},{cope:null,autoRoof:false})
  k.open(k.rect(1,cut+.3,W+.5,.8,-19));for(const o of [-1.2,-9,-17])k.columns(1,[cut+5,cut+11.5,W-1.4],o,0,4,.8,0xd8cfc2)
  courtPaving(k,1,k.p,cut+.2,W,-18.3,.2,false,.1);const m=E(k,2);for(const s of [-m*.5,m*.5])for(let f=1;f<5;f++)paneWindow(k,2,s,4.9+(f-1)*3.8,3.4,2,2,.05)
  k.box(2,0,.06,4.4,1.7,14.6,.1,0x4b5257);for(let y=4.8;y<18.8;y+=.45)k.box(2,0,.14,y,1.7,.09,.06,0x7d868b)}
 // 남쪽(네이버 2025-06, 카카오 2025-10): 흰 판 사이 미닫이창, 양 끝은 노란 세로판, 가운데는 짙은 살판. 가운데 1층은 트인 통로
 {const n=18,b=2*W/n;k.box(1,0,.06,4,2*W,15.5,.12,0xe3e7ea);for(let f=1;f<5;f++)for(let i=0;i<n;i++){const x=-W+(i+.5)*b,o=(i+f)%2?.55:-.55,y=4.75+(f-1)*3.8,mid=Math.abs(x)<W*.4
  paneWindow(k,1,x-o,y,b-1.45,2,2,.12);const c=x+Math.sign(o)*(b/2-.55);if((i+f)%3){k.box(1,c,.13,y-.25,1,2.5,.12,mid?0x4b5257:0xe3a62c);if(mid)for(let m=0;m<8;m++)k.box(1,c,.2,y-.15+m*.3,1,.06,.06,0x7d868b)}}
  k.mass(k.rect(1,-W*.36,W*.36-2,.25,-.2),0,3.7,'smoke/cw/3.7',{cope:null,autoRoof:false});k.box(1,0,.45,3.5,2*W,.7,.8,0xdfe3e5);k.columns(1,[-.36,-.18,0,.18,.36].map(v=>v*W),.6,0,3.5,.6,0xd3d6d6)}
 const g=k.rect(0,-V+4,V-14,13,.2);k.mass(g,4.4,12.6,{all:'ltile/wide/4',0:'wtile/blank',1:'wtile/blank'},{cope:0xd5dadc,soffit:0x8d9599});k.columns(0,[-V+5.2,(-V+4+V-14)/2,V-15.2],12,0,4.4,.7,0xb9bfc2,false);k.open(k.rect(0,-V+4,V-14,13,.2))
 strip(k,0,V-8,V-1,4,19.5,'metal/blank',.4);k.door(0,-2,0,{w:6,h:3.2,canopy:0,known:true,path:9});k.door(1,W-9,0,{w:3.4,canopy:0,main:false});k.sign(0,V-4.5,.5,15,'IT융복합관',1.5,'#4b5a60')
 for(const j of [0,1]){
  const m=E(k,j,g)-.75
  for(const y of [5,8.94])glazing(k,j,-m,m,[[y,y+2.77,0]],.14,0x353f4c,1.06,.74,g)
  k.fins(j,-m,m,4,4.44,8.16,.3,.51,.2,WHITE,g)
 }
 for(let f=1;f<5;f++)glazing(k,0,V-12,V-10,[[f*3.82+.74,f*3.82+2.82,0]],.17,NAVY)
 courtPaving(k,0,k.p,-V+4,V-14,.2,13.2,false)
 k.box(0,-5,6.4,4.22,V*2-18,.24,13.4,0x616669)
}
// IT융합산업빌딩: 짙은 금속 저층부, 파란 유리 고층부, 붉은 계단
designs[5]=k=>{
 const W=E(k,1),V=E(k,2);k.mass(k.p,0,11,{all:'darkmetal/blank',1:'silver/blank',3:'teal/cwband/3.7'},{cope:0x545b60});k.mass(k.pull(2,3,k.pull(0,3)),11,50,{all:'azure/cwband/3.8',0:'darkmetal/blank',1:'silver/blank',2:'azure/cw/3.8'},{cope:0x8fa3af})
 // 서쪽 면(네이버 2025-06, 카카오 2025-10)
 {const G=0x2c3f58,q=2*W;for(const [a,b,y0,y1] of [[.17,.29,4.6,46],[.38,.92,8.4,43.4]]){const l=-W+q*a,h=-W+q*b,R=[];for(let y=y0;y<y1-.5;y+=3.5)R.push([y,Math.min(y1,y+2.5),0]);glazing(k,1,l,h,R,.1,G,1.6,.95)
  k.box(1,(l+h)/2,.05,y0,h-l,y1-y0,.08,0x39506b);glazing(k,1,l,h,R,.12,G,1.6,.95);for(const v of R)k.box(1,(l+h)/2,.42,v[1],h-l+.8,.16,.95,0xdde3e6)}
  for(const t of [.335,.94])k.box(1,-W+q*t,.4,4.6,1.2,42,.9,0xd9dfe2);k.box(1,-W+q*.64,.4,43.6,q*.62,1.3,.9,0xd9dfe2)
  k.box(1,0,.3,0,14,4,.2,0x2a3440,glassBox);k.sign(1,0,.5,5.2,'IT융합산업빌딩',1,'#4d5a63')}
 k.sign(0,0,.25,46.4,'115',2,'#e8eef2')
 const e=k.rect(2,-V-1.4,-V+7,1.4,-12);k.mass(e,4.4,15,'darkmetal/blank',{cope:0x545b60,soffit:0x4c5357});k.columns(2,[-V+.2],.4,0,4.4,1,0x555c61,false)
 k.box(2,2.2,1.6,0,6.1,4.2,3.2,0x4b5054);k.box(2,2.2,3.3,.4,5.6,3.2,.12,0x2a2f33,glassBox);k.porch(1,0,0,{w:10,d:4,h:3.8,color:0x6a7278,posts:0x6a7278});k.door(1,0,0,{w:6,h:3.2,canopy:0,path:8});k.sign(2,2,.3,46,'IT융합산업빌딩',2.4,'#e8eef2')
 const s=V-1.83,q=k.rect(2,s-1.75,s+1.75,0,-2)
 const top=stoneFlight(k,0,q,3.45,1.5,19,.34,.15,0x954e43)
 k.deck(k.rect(0,-1.76,1.76,1.51,-.18,q),top,0x995749)
 k.door(2,s,.12,{y:top,canopy:0,main:false,w:2.42})
 for(const a of [-1.62,0,1.62]){
  const at=(o,y)=>{const [x,z]=k.edge(2).at(s+a,o);return [x,k.y0+y,z]}
  for(let i=0;i<19;i+=3)k.box(2,s+a,1.67+i*.34,top-i*.15,.06,1,.06,0xc3c9cb)
  for(const h of [.55,1])beam(at(1.67,top+h),at(7.79,top-2.7+h),.06,0xb8c1c5)
 }
 glazing(k,3,-W+.4,-W+18,[[4.8,7.6,2],[7.6,10.9,2]],.21,NAVY,1.4)
 k.box(3,-W+4,.28,4.4,2.48,45.6,.72,0x344756)
}
// PP구조실습실 403동(네이버 2025-06, 카카오 2025-09, 항공): 길가는 흰 띠를 두른 단층 벽돌, 동쪽은 흰 격자를 두른 높은 벽돌동
designs[6]=k=>{
 const V=E(k,0),up=k.rect(0,-V+4,V,-16,-30.4),plain={cope:WHITE}
 k.mass(k.p,0,5.4,{all:'brick/wide/5.4'},plain)
 k.box(0,0,.14,3.7,2*V,1.1,.3,WHITE);k.box(1,-7,.14,3.7,16,1.1,.3,WHITE)
 piers(k,0,6.1,.6,.3,5.3,WHITE)
 k.mass(up,5.4,13.8,{all:'brick/pair/4.2'},plain)
 for(const j of [0,2]){
  for(const y of [5.4,9.2,13])k.box(j,0,.12,y,2*V-4,.7,.26,WHITE,cube,up)
  for(let i=0;i<=6;i++)k.box(j,(i/6-.5)*(2*V-4.6),.12,5.4,.5,8.3,.26,WHITE,cube,up)
 }
 solarRows(k,0,-9,-17.4,13.85,14,7);
 // 북쪽 셔터와 길가의 녹색 유리 차양
 k.box(3,6,.08,0,4.4,3.4,.12,0x9aa1a3)
 k.box(0,-4,1.7,2.6,13,.12,3.2,0x5f9c8c);for(const s of [-10,-4,2])k.box(0,s,3.1,0,.1,2.6,.1,STEEL)
 k.door(2,0,0,{w:2.6,canopy:1.4,path:4});k.door(0,9,0,{w:2,canopy:0,main:false})
}
// 간호대학: 북쪽 절반을 기둥 위 고동색 금속 상자가 가리고, 뒤로 베이지 4층
designs[7]=k=>{
 const W=E(k,3),V=E(k,0);k.mass(k.pull(3,14),0,18.5,{all:'sand/pair/3.8',1:'wtile/blank'},{cope:0xe3d3ae});k.mass(k.rect(3,-W,W,0,-14.2),4.6,15.4,{all:'sand/pair/3.6',0:'copper/blank'},{cope:0x5b463e,soffit:0xd8d5cc})
 const w=k.rect(3,-W*.35,W+2,1.6,.2);k.mass(w,4.6,16.6,'copper/blank',{cope:0x5b463e});for(let i=1;i<8;i++)k.box(3,W/2,1.7,4.6+i*1.5,W*1.3,.06,.06,0x55413a)
 k.columns(3,[-.9,-.55,-.2,.15,.5,.85].map(f=>f*W),-1,0,4.7,.75,WHITE);k.columns(3,[-.9,-.2,.5].map(f=>f*W),-8,0,4.7,.75,WHITE);k.open(k.rect(3,-W,W,.2,-13.6));k.mass(k.rect(3,-6,6,-18,-28),18.5,23.5,'cream/ribbon/4')
 k.door(3,-1,-14,{w:7,h:3.1,canopy:0,known:true,path:9});k.door(1,0,.22,{w:6,h:3.2,main:false,canopy:0});k.sign(3,W*.3,1.75,13.6,'간호대학',1.7,'#d9cfc4')
 const a=E(k,1)-.44
 glazing(k,1,-a,a,[[.18,3.34,0],[3.34,6.95,2],[6.95,10.72,2],[10.72,14.6,2]],.16,NAVY,1.31)
 k.box(1,0,2.14,3.43,2*a,.49,4.35,WHITE)
 k.columns(1,[-a+.45,a-.45],3.58,0,3.46,.44,WHITE,false)
 for(const [l,r,y,c] of [[-a,1,6.4,0x975e45],[-a,1,13.7,0x975e45],[2,a,7.2,WHITE],[2,a,14,WHITE]])k.box(1,(l+r)/2,.7,y,r-l,1.06,1.49,c)
 for(const s of [-a+.5,.47])k.box(1,s,.7,6.4,1.04,8.3,1.49,0x975e45)
 k.fins(1,2,a,10,14.5,3.83,.39,.73,.35,WHITE)
}
// 출판부 204동(네이버 2025-06, 카카오 2025-09, 웹 전경): 회색 칠벽돌 북쪽 날개, 사암색 남쪽 날개, 사이의 유리와 기운 지붕 탑
designs[8]=k=>{
 const p=k.p,north=[p[0],p[1],p[2],p[8]],south=[p[4],p[5],p[6],[-228.7,-96]],link=[p[2],p[3],[-228.7,-96],p[7],p[8]]
 k.mass(north,0,7.4,'slate/blank',{cope:0x7d8488,autoRoof:false})
 for(const j of [1,3])for(const y of [2.7,3.9])k.box(j,0,.1,y,k.edge(j,north).L,.26,.24,0x7b8187,cube,north)
 for(let i=0;i<7;i++){
  const s=-11+i*3.65
  for(const j of [1,3]){k.box(j,s,.05,4.7,1.8,1.65,.1,0xc9ccca,cube,north);k.box(j,s,.09,4.8,1.6,1.45,.08,0x4e6168,glassBox,north);k.box(j,s,.05,1.6,1.8,.8,.1,0xc9ccca,cube,north);k.box(j,s,.09,1.68,1.6,.64,.08,0x4e6168,glassBox,north)}
 }
 for(let i=0;i<=9;i++)k.box(3,-12.6+i*2.8,-.3,7.4,.05,1.1,.05,0xb9bfc0,cube,north);k.box(3,0,-.3,8.45,25.4,.05,.05,0xb9bfc0,cube,north)
 k.mass(south,0,8.4,{all:'sand/wide/4.1',0:'sand/blank'},{cope:0xcfc8bb})
 k.mass(link,0,7.2,'azure/cw/3.6',{cope:0x9da5a8,autoRoof:false})
 const tower=k.rect(6,-4.5,1.7,.3,-6);k.mass(tower,0,[12.4,12.4,10.4,10.4],'silver/blank',{cope:null,autoRoof:false})
 k.sign(6,-1.4,.42,9.2,'204',1,'#4b555a')
 k.box(6,5.4,.8,4,6,.25,1.7,WHITE);k.door(6,5.4,0,{w:3,canopy:0})
}
// 대강당: 붉은 벽돌 3층, 흰 창 띠, 북서쪽 모서리를 파낸 석재 현관
designs[9]=k=>{
 const F=E(k,2),W=E(k,5);k.mass(k.p,0,14.5,{all:'brick/blank',2:'brick/slit/4.4',5:'brick/slit/4.4',7:'brick/slit/4.4',8:'brick/slit/4.4'},{cope:0xcdbfb2,roof:GREENROOF});for(const j of [2,5,8])for(let s=-E(k,j)+4;s<E(k,j)-2;s+=5.4)k.box(j,s,.1,1,1,12,.24,0xe4e0d6)
 k.mass(k.pick(10,11,0,1),14.5,21,'brick/blank',{cope:0xcdbfb2,autoRoof:false})
 {const c=k.edge(7).at(0,-7),w=E(k,7);k.drum(c,15.5,9.6,0,12.6,'azure/cw/4.2',{sides:64,cope:0xd9dcda,autoRoof:false});k.box(7,0,3.4,3.7,22,.3,4.6,WHITE);k.columns(7,[-9.6,-3.2,3.2,9.6],5.2,0,3.7,.34,WHITE);k.door(7,0,2.7,{w:5,h:3,canopy:0,main:false})};const X=W-9;const g=k.rect(5,X-7,X+7,2.6,-2);k.mass(g,9.4,14.9,'brick/blank',{cope:0xcdbfb2,soffit:0x9a9d98})
 for(const s of [X-6.6,X+6.6])k.box(5,s,2,0,.9,9.5,1.4,0x9a9d9c);k.box(5,X,.3,0,12.4,9.4,.5,0xaeb0ab);k.frame(5,X-3.6,X+3.6,0,7.2,.5,1,.9,0x8b8f8e);k.door(5,X,.6,{w:5,h:3.2,canopy:0,known:true,path:10,steps:true})
 k.ramp(5,X-17,X-8,2.4,.6);k.door(2,0,0,{main:false,w:3});k.sign(5,X,2.75,12.6,'대 강 당',1.6,'#efe7d8')
}
// 박물관: 붉은 벽돌 3층, 창을 감싼 흰 판, 꺾이는 곳의 유리 계단실, 앞뜰에 석조물
designs[10]=k=>{
 k.mass(k.p,0,13.5,{all:'tan/blank'},{cope:0xb46b56,roof:0xa7a69e});const skin=(j)=>{const L=E(k,j);strip(k,j,-L+.02,L-.02,0,13.5,'terra/blank',.04);for(let f=0;f<3;f++)if(L>4)strip(k,j,-L+1.2,L-1.2,.9+f*4.4,3.6+f*4.4,'wtile/'+(j===1&&f<2||(j===2||j===4)&&f?'blank':'wide/2.7'),.2)}
 for(let j=0;j<k.p.length;j++)skin(j);const L=E(k,2);strip(k,2,L-8,L-.6,0,14.4,'azure/cw/3.6',.7)
 k.box(2,L-4.3,.9,2.9,5.4,.2,2.2,0x3f5a52);k.door(2,L-4.3,.75,{w:3.4,canopy:0,main:false});k.door(14,0,0,{main:false,w:4,canopy:2.6})
 for(let i=0;i<9;i++){const [x,z]=k.edge(4).at(-14+i*3.6,5+(i*37%5));k.part(x,z,0,.9,.5,.9,0xb4aea0,i);k.part(x,z,.5,.55,.6+(i%3)*.5,.55,0xc3bdae,i,i%2?ball:cube)}
 // 남쪽 모서리 정문(네이버 2025-06): 벽돌 기둥 사이로 내민 흰 창칸과 넓은 계단
 {const y=stoneFlight(k,3,k.p,14,3.6,6,.45,.15);k.deck(k.rect(3,-7,7,3.6,-.2),y,0xcdc6ba)
 const at=k.edge(3).at,bay=[[-4.6,.3],[-2.7,2.4],[2.7,2.4],[4.6,.3],[4.6,-1],[-4.6,-1]].map(v=>at(...v));k.mass(bay,4.6,13.9,'wtile/blank',{cope:WHITE,soffit:0xe6e4de,autoRoof:false})
 for(const j of [0,1,2]){const L=E(k,j,bay)-.15;glazing(k,j,-L,L,[[6,8.3,2],[10.2,12.9,2]],.1,0xdfe0dc,1.3,.75,bay)}
 k.columns(3,[-3,-1.9,1.9,3],1.5,y,4.6-y,.5,0x9fd0c8);for(const [a,b] of [[-4.2,-2.4],[2.4,4.2]])glazing(k,3,a,b,[[y,4.5,0]],.12,0x7fb5ac,1,.6)
 for(const s of [-1,1])paneWindow(k,s<0?2:4,s<0?E(k,2)-9.6:-E(k,4)+3,5.6,2.6,2.1,2,.24),paneWindow(k,s<0?2:4,s<0?E(k,2)-9.6:-E(k,4)+3,10,2.6,2.1,2,.24)
 for(const s of [-5.4,5.4])k.mass(k.rect(3,s-1,s+1,2,-1),0,14.2,'terra/blank',{cope:0xb46b56,autoRoof:false});k.door(3,0,.25,{w:4.4,y,canopy:0,known:true,path:8})}
}
designs[11]=k=>{k.mass(k.p,0,16.5,{all:'brick/wide/3.9',0:'brick/blank',6:'brick/blank'},{cope:WHITE});for(const j of [3,7]){bands(k,j,-E(k,j),E(k,j),4,16.4,3.9,.3,WHITE,.5);piers(k,j,6.4,.45,.4,16,WHITE)}k.porch(3,0,0,{w:10,d:4.5,h:3.4,color:WHITE,text:'약학대학'});k.door(3,0,0,{w:4.4,canopy:0,path:6});k.door(7,0,0,{main:false})}
// 중앙도서관: 남쪽 흰 격자와 중앙 수평 차양, 북쪽 벽돌 기단·청색 창
designs[12]=k=>{
 const W=E(k,1),saved=seed
 const F=real.frame(k.edge(1),k.y0),bay=(2*W-1.2)/10
 const north=k.rect(5,-E(k,5),E(k,5),0,-48),south=k.rect(1,-W,W,0,-40)
 k.mass(k.p,0,4.6,{all:'smoke/cw/4.6',5:'plum/slit/4.6',4:'plum/slit/4.6'},{cope:null})
 k.mass(north,4.6,23.5,{all:'wtile/ribbon/3.8',0:'skyw/cwband/3.8',1:'skyw/cwband/3.8'},{cope:WHITE,autoRoof:false})
 k.mass(south,4.58,22,{all:'wtile/ribbon/4.3',0:'smoke/blank'},{cope:WHITE,soffit:WHITE,autoRoof:false})
 for(let i=0;i<=10;i++){
  const s=(i-5)*bay
  if(i!==5)k.box(1,s,.27,0,.78,22.15,.98,0xe3e2db)
  if(i===10)continue
  if(i===4||i===5)continue
  const a=s+.32,b=s+bay-.32
  real.curtain(F,a,b,[[4.76,8.34,2],[9,12.54,2],[13.2,16.74,2],[17.6,20.98,0]],{pitch:bay/5,o:.12,frame:0x545f67,floors:[4.76,9,13.2,17.6],shade:.76})
  for(const y of [8.16,12.36,16.56]){
   real.bar(F,(a+b)/2,.92,y,b-a,.11,1.56,0x97a6ac)
   for(const u of [a+.5,b-.5])real.bar(F,u,.92,y-.25,.11,.25,1.49,STEEL)
   real.soft(F,a,b,y,y-.76,.21,.45)
  }
  for(const y of [17.78,18.53])real.bar(F,(a+b)/2,.72,y,b-a,.05,.08,STEEL)
  for(let j=0;j<8;j++)real.bar(F,a+(j+.5)*(b-a)/8,.72,17.72,.036,.85,.04,STEEL)
 }
 for(const y of [4.04,8.34,12.54,16.74,21.1])k.box(1,0,.44,y,2*W,.72,1.12,0xe3e2dc)
 k.box(1,0,.86,4.78,bay*2-.8,12.43,.48,0x85989e)
 k.louvers(1,-bay+.37,bay-.37,4.81,12.4,.49,1.11,0xc6d0d1)
 for(const side of [-1,1])k.door(1,side*bay/2,.1,{w:4.9,h:Math.min(3.34,3.86+k.y0-level(...F.at(side*bay/2,1.3))),canopy:0,known:true,main:false})
 k.enter(1,-bay/2,.1,{path:0,known:true,approach:34})
 courtPaving(k,1,k.p,-W,W,.04,16.52,true)
 // 북쪽 구관에는 깊은 흰 외곽 틀을 두고 동쪽 날개는 띠창을 노출한다.
 const N=E(k,5)
 for(let i=0;i<=6;i++)k.box(5,-N+1+i*10.56,.32,4.55,1.05,18.97,1.03,WHITE)
 for(const y of [4.65,22.6])k.box(5,-N+32.65,.29,y,64.3,.86,1.13,WHITE)
 k.porch(4,6,0,{w:16,d:7,h:4.2,color:0xc9ccca,n:4})
 k.door(4,6,0,{w:7,h:3.1,canopy:0,main:false,steps:true})
 // 상공 사진의 어두운 패널 열과 중앙의 긴 채광부
 for(const [s,o,w,n] of [[-19,-3,22,4],[17,-3,26,4],[0,-22,54,4],[22,-13,11,4]])solarRows(k,1,s,o,22.15,w,n)
 for(const [s,o,w,n] of [[4,-5,36,7],[-33,-23,19,4],[-33,-33,19,4]])solarRows(k,5,s,o,23.65,w,n)
 k.box(1,-2,-35,22.08,40,2.28,9,0xd8d9d3)
 for(let i=-21;i<18;i+=1.9)k.box(1,i,-35,24.36,.096,.13,9,0x919d9c)
 k.box(1,27,-32,22.1,3.7,1.22,3.7,0xd1d2cb,pole)
 seed=saved
}
// 경상대학: 연분홍 콘크리트에 세로 골, 북쪽 안마당의 둥근 흰 발코니와 초록 유리 난간
designs[13]=k=>{
 k.mass(k.p,0,19.8,{all:'pink/pair/3.9',7:'brick/pair/3.9',6:'brick/pair/3.9',8:'brick/pair/3.9',0:'silver/blank',1:'pink/blank',10:'peach/slit/3.9',5:'peach/slit/3.9'},{cope:0xd9cdc5});for(const j of [5,10])piers(k,j,3.2,.5,.9,20.6,0xd2bfb5)
 strip(k,0,-.7,1.2,1,18.5,'azure/cw/3.9',.4);const c=k.edge(9).at(0,Math.max(9,Math.min(E(k,8),E(k,10))*2-7));for(let f=0;f<2;f++)k.drum(c,13,11,3.6+f*4,5+f*4,'paint/blank',{sides:36,cope:null,soffit:0xe8e8e3});k.drum(c,12,10,4.8,7.6,'smoke/cw/3',{sides:36,cope:null})
 for(let i=0;i<14;i++){const a=i/14*6.283,x=c[0]+Math.cos(a)*11.5,z=c[1]+Math.sin(a)*9.6;k.part(x,z,0,.7,3.7,.7,WHITE,0,pole);k.posts=(k.posts||[]).concat([[x,z,.7]])}
 k.drum(c,12.7,10.7,9,10.1,'aqua/cw/1.1',{sides:36,cope:null});k.sign(9,0,20.3,7.9,'경상대학',1.5,'#6a5b55');k.door(9,0,.1,{w:7,h:3,canopy:0,known:true,path:9});k.door(1,0,0,{w:4,canopy:2.6,main:false})
 const w=E(k,1),bay=(2*w-1)/12
 for(let n=0;n<12;n++){
  const s=-w+.5+n*bay
  for(let f=0;f<5;f++){
   const y=.9+f*3.9
   glazing(k,1,s+.24,s+bay-.24,[[y,y+1.66,2],[y+1.66,y+2.12,2]],.14,WHITE,1.23)
  }
 }
 k.fins(1,-w+.5,w-.5,13,0,19.7,.29,.72,.31,CREAM)
 for(let f=0;f<5;f++)k.box(1,0,.19,.71+f*3.9,w*2,.19,.49,WHITE)
 k.box(1,0,.67,19.24,w*2+1,.54,2.18,WHITE)
 for(let n=0;n<14;n++)boxwood(k,1,4+n*1.94,1.75,1.19+.5*(n%2),1.66)
 // 북쪽(네이버 2025-06): 파란 창틀
 for(let i=0;i<7;i++)glazing(k,6,-27+i*9-1.7,-27+i*9+1.7,[[.7,4.5,2],[4.9,7.6,2]],.1,0x4a86dc,1.1)
 // 걷기 시작점이 맞은편 구조물에 막히지 않게 가까이 둔다
 k.enter(9,0,.1,{known:true,path:9,approach:15})
}
designs[14]=k=>{const V=E(k,0);k.mass(k.p,0,8,{all:'pink/ribbon/3.9'},{cope:0xc9b9b0});k.mass(k.rect(0,-V,V,0,-30),8,24,{all:'pink/ribbon/3.9',0:'pink/pair/3.9'},{cope:0xc9b9b0});k.porch(1,0,0,{w:9,d:4,h:3.3,color:0xd6cec6,text:'공대 12호관'});k.door(1,0,0,{w:4,canopy:0,path:6,approach:11});k.door(4,0,0,{main:false})
 const up=k.rect(0,-V,V,0,-30);for(const j of [0,1,2,3]){const L=k.edge(j,up).L,n=Math.floor(L/6.4);for(let f=0;f<4;f++)for(let i=0;i<n;i++)if((i+f)%2)k.box(j,(i+.5-n/2)*6.4,.08,10.9+f*3.9,3.1,1.1,.16,0xeceae4,cube,up)}
 k.crown(k.rect(0,-9,9,-6,-22),24,3.4,.3,0x3f6f9e,3)
}
// 공대 1호관: 연두빛 베이지 4층, 가운데 잔창 계단탑
designs[15]=k=>{
 const N=E(k,3);k.mass(k.p,0,15,{all:'cream/wide/3.7',0:'cream/blank',2:'cream/blank'},{cope:0xd9d6b6});for(const j of [1,3])bands(k,j,-E(k,j),E(k,j),3.9,15,3.7,.24,0xd6d3b0,.5)
 for(const j of [3]){k.mass(k.rect(j,-3.6,3.6,2.2,-3),0,18.6,'cream/blank',{cope:0xd9d6b6});strip(k,j,-2.8,2.8,4.4,17.6,'smoke/tile/.8',2.3)}k.porch(3,0,2.2,{w:8,d:3.4,h:3,color:0xd9d6b6,text:'공대 1호관'});k.door(3,0,2.2,{w:3.6,canopy:0,known:true,path:5});k.door(1,0,0,{main:false})
}
// 공대 2호관: 흰 세로 기둥 사이를 붉은 벽돌로 채운 4층, 노란 현관 띠
designs[16]=k=>{
 k.mass(k.p,0,15.4,{all:'wtile/wide/3.8',0:'white/sparse/3.8',2:'white/sparse/3.8'},{cope:0xd8d5cb});for(const j of [1,3]){piers(k,j,6,.55,.7,15.4,0xdcd9cf);bands(k,j,-E(k,j),E(k,j),3.9,15.3,3.8,.36,0xdcd9cf,.42)}
 k.mass(k.rect(1,-3,3.2,1,-3),0,18.4,{all:'wtile/blank',0:'teal/blank'},{cope:0xd8d5cb});k.box(1,0,2.4,3.1,12,1.1,3.4,0x3a3e42);k.columns(1,[-5.4,5.4],3.6,0,3.1,.4,0xdcd9cf,false);k.door(1,0,1,{w:4,canopy:0,known:true,path:5});k.door(3,0,0,{main:false})
 glazing(k,1,-2.93,3.14,[[3.67,7.58,2],[7.58,11.4,2],[11.4,15.2,2],[15.2,18.12,2]],1.13,0x425968,1.47,.76)
 for(const s of [-3.05,3.27])k.box(1,s,1.17,3.7,.24,14.65,.5,WHITE)
 k.box(1,.12,1.22,17.84,6.83,.61,.82,CREAM)
 // 걷기 시작점이 맞은편 구조물에 막히지 않게 가까이 둔다
 k.enter(1,0,1,{known:true,path:5,approach:14})
}
// 공대 3호관: 노란 측벽, 흰 띠창, 옥상 태양광
designs[17]=k=>{
 k.mass(k.p,0,18.6,{all:'wtile/ribbon/3.7',0:'sand/blank',2:'sand/sparse/3.7'},{cope:0xe6dcc0});for(const j of [1,3]){bands(k,j,-E(k,j),E(k,j),4,18.4,3.7,.3,WHITE,.6);k.box(j,E(k,j)-3,.2,0,6,18.6,.5,0xe0cd98)}
 const W=E(k,1);for(let i=0;i<9;i++)for(const s of [-1,1]){const [x,z]=k.edge(1).at(-W+5+i*(W*2-10)/8,-9.5+s*4.6);k.part(x,z,20.4+s*.7,6.6,.14,4,0x24364a,k.edge(1).r)}for(let i=0;i<10;i++)k.box(1,-W+3+i*(W*2-6)/9,-3,18.6,.14,2,.14,STEEL)
 k.porch(1,0,0,{w:9,d:4,h:3.2,color:0xc77b4a,posts:0xd9d6cc,text:'공대 3호관',ink:'#fff'});k.door(1,0,0,{w:4,canopy:0,known:true,path:5});k.door(3,0,0,{main:false})
 // 걷기 시작점이 맞은편 구조물에 막히지 않게 가까이 둔다
 k.enter(1,0,0,{known:true,path:5,approach:13})
}
designs[18]=k=>{k.mass(k.p,0,18.6,{all:'white/ribbon/3.7',0:'white/blank',2:'white/blank'},{cope:0xe3dfd0,roof:GREENROOF,autoRoof:false});for(const j of [1,3])bands(k,j,-E(k,j),E(k,j),4,18.4,3.7,.3,WHITE,.5);k.deck(k.rect(1,-7.2,7.2,3,-.1),.9)
 // 양 끝벽: 층마다 얕은 발코니와 창, 양옆 세로창. 서쪽 1층은 보조 현관(카카오 1201445591·1201445621, 네이버 HhiPc_ixn7_qU7UGgs2zFQ)
 for(const j of [0,2]){
  for(let f=j?0:1;f<5;f++){
   const y=f*3.7+1.05
   paneWindow(k,j,0,y,2.2,1.65,3)
   k.box(j,0,.46,y-.62,2.75,.16,.92,WHITE);k.box(j,0,.88,y-.46,2.75,.52,.1,0xf0efea)
   for(const s of [-1.33,1.33])k.box(j,s,.46,y-.46,.1,.52,.84,0xf0efea)
  }
  for(let f=0;f<5;f++)for(const s of [-3.25,3.25])paneWindow(k,j,s,f*3.7+1.2,.5,1.45,1)
  k.box(j,0,.5,18.05,2.9,.2,1,WHITE)
 }
 k.door(0,0,.05,{w:2.2,h:2.5,canopy:0,main:false,steps:true})
 k.sign(2,-7.5,.12,3.2,'6',1.7,'#6f8798')
 solarRows(k,1,4,-2,18.95,46,3);solarRows(k,3,22,-3.4,18.95,13,3);solarRows(k,3,0,-4,18.95,17,3)
 // 410동 큰 현관은 남쪽(네이버 HhiPc 계열 2026-06, 북쪽을 보고 촬영): 두 층 높이 기둥과 넓은 차양, '공대6' 표기
 k.stairs(1,-7.2,7.2,3,6)
 k.columns(1,[-4.7,4.7],4.1,0,7.5,.72,WHITE,false)
 k.box(1,0,2.65,7.5,12.6,1.35,5.5,WHITE);k.box(1,0,2.65,7.42,12,.08,5,0x77726c)
 for(const s of [-3.7,3.7])k.box(1,s,.36,.9,.5,6.6,.6,WHITE)
 strip(k,1,-3.4,3.4,.91,3.7,'smoke/cw/3.6',.23);paneWindow(k,1,0,4.9,6.4,1.7,4,.2)
 k.sign(1,2.2,.4,4.3,'공대6',.6,'#4b4a48')
 k.door(1,0,.25,{w:5.4,y:.9,h:2.7,canopy:0,path:8,known:true})}
// 공대7호관 411동(네이버 2024-01, 카카오 2025-10, 웹 전경): 회청색 4층, 북쪽 가운데 황갈색 계단탑, 남쪽 큰 현관
designs[19]=k=>{
 k.mass(k.p,0,15,{all:'gray/wide/3.7',0:'gray/blank',2:'orange/blank'},{cope:0xcdd2d2})
 for(const j of [1,3])piers(k,j,4.5,.42,.4,15,0xa3b0b0)
 k.mass(k.rect(3,-4.6,4.6,1.5,-3),0,16.6,{all:'ochre/pair/3.7'},{cope:0xb98a5e,autoRoof:false})
 k.box(3,0,1.62,0,8,3.1,.14,0x704438);k.box(3,0,2.2,3.1,8.4,.3,1.5,0xb98a5e);k.sign(3,2.6,1.72,4,'공대7',.6,'#4a3b30')
 k.door(3,-1,1.7,{w:3.4,canopy:0,known:true,path:5})
 k.box(1,0,2.8,3.7,12,.55,5.6,0xe2e4e1);k.columns(1,[-5.2,5.2],5,0,3.7,.6,0xe2e4e1,false);k.door(1,0,0,{w:4,canopy:0,main:false,steps:true})
 solarRows(k,1,-12,-1.4,15.06,24,4);solarRows(k,1,13,-1.4,15.06,24,4)
}
// 공대 8호관: 어두운 벽돌, 유리 계단실과 흰 현관 벽
designs[20]=k=>{
 const N=E(k,3),W=E(k,1),F=3.85
 k.mass(k.p,0,15.4,{all:'brick/bays/3.8',1:[[F*3,'white/pair/3.85'],[15.4,'brick/pair/3.85']],2:'brick/blank'},{cope:0xcfc8bb,roof:GREENROOF,autoRoof:false})
 // 남쪽 정문(네이버 E6lFjpTHl6AL8cXYarfFkg, 2026-06): 가운데 4층 벽돌 현관부, 흰 세로 구간, 서쪽 끝 벽돌 구간
 strip(k,1,-W,-W+9,0,15.4,'brick/pair/3.85',.1)
 for(const d of [-1,1])strip(k,1,d<0?-7.1:4.4,d<0?-4.4:7.1,0,15.4,'white/wide/3.85',.12)
 strip(k,1,-4.4,4.4,0,15.75,'brick/blank',.95)
 k.box(1,0,.6,15.6,9.2,.26,1.1,0xd9d5ca)
 for(let f=1;f<4;f++){for(const s of [-3.15,-1.05,1.05,3.15])paneWindow(k,1,s,f*F+1,1.45,1.75,2,.98);k.box(1,0,1.02,f*F+.82,8.1,.13,.16,0xd6d0c3)}
 for(const [s0,s1] of [[7.1,W],[-W+9,-7.1]]){const n=Math.round((s1-s0)/3.5);for(let i=0;i<=n;i++)k.box(1,s0+(s1-s0)*i/n,.16,0,.42,F*3,.34,WHITE);k.box(1,(s0+s1)/2,.14,F*3-.12,s1-s0,.3,.36,0xd9d5ca)}
 k.box(1,0,2.05,3.35,9.4,.62,2.3,0xcfcbc0)
 k.door(1,0,1,{w:6.6,h:2.85,canopy:0,known:true,path:6,steps:true})
 // 아래 북쪽 면은 이번 사진에서 확인하지 못해 이전 설계를 유지한다.
 strip(k,2,-3,3,0,15.4,'teal/cw/3.8',.5);strip(k,3,-6,2,0,16.4,'smoke/cw/3.8',.6);k.mass(k.rect(3,3,11,3,-1),0,7.6,'wtile/blank');k.box(3,-2,2.4,3.2,10,.4,4.2,WHITE);k.columns(3,[-6.4],4,0,3.2,.4,WHITE);k.door(3,-2,.6,{w:4.6,canopy:0,main:false})
 solarRows(k,3,19,-4,15.75,22,4);solarRows(k,3,-14,-4,15.75,26,3)
}
// 공대 9호관: 1층 분홍 타일 기둥, 위로 흰 벽 네모창, '공대 9' 현관
// 공대9호관(네이버 2025-06, 카카오 2025-09): 분홍과 연회색 타일 5층, 남서쪽 모서리 아래는 갈색 판, 북쪽 정문 계단
designs[21]=k=>{
 const W=E(k,1),H=18.4,F=3.6,PK=0xe6cac8,GR=0xeeeae2
 k.mass(k.p,0,H,{all:'white/blank'},{cope:0xcac2b6})
 for(const j of [1,3]){const n=22;for(let i=0;i<n;i++){const x=-W+(i+.5)*2*W/n;k.box(j,x-W/n,.06,0,.95,H,.3,i%4<2?PK:GR)
  for(let f=0;f<5;f++){const y=.95+f*F;if(j===3&&Math.abs(x)<4.4)continue;if(j===1&&f===0&&x<0&&x>-12)continue;paneWindow(k,j,x,y,2.35,1.75,2,.04);k.box(j,x,.05,y+1.75,3.05,F-1.75,.12,(f===1||i%6===0)?PK:GR)}}
  pipes(k,j,[-W+8,-W*.35,W*.35,W-8],H,0x6c7076)}
 for(const j of [0,2]){k.box(j,0,.05,0,2*E(k,j),H,.12,PK)}
 // 남서쪽 모서리: 분홍 덩어리와 아래 세 층 높이의 갈색 판
 k.box(1,-W+2.2,.3,0,4.4,H+.3,.6,PK);k.box(1,-W+2.2,.34,0,4.44,8.6,.62,0xb0877b);const e0=E(k,0);k.box(0,e0-2.6,.3,0,5.2,H+.3,.6,PK);k.box(0,e0-2.6,.34,0,5.24,8.6,.62,0xb0877b)
 const a=E(k,2)
 for(const [j,l,q] of [[1,W-4.5,W],[2,-a,-a+5.35]]){glazing(k,j,l,q,[[.18,3.72,0],[3.72,7.74,2],[7.74,11.66,2],[11.66,H-.2,2]],.42,NAVY,1.52,.65);k.box(j,(q+l)/2,.46,H-.2,q-l+.54,.3,.96,WHITE)}
 k.door(1,W-2.28,.44,{w:3,h:3.1,main:false,canopy:2.46})
 k.porch(1,-6,0,{w:11,d:6,h:3.1,t:1,color:0xcfcabb,post:.7,round:true,text:'공대 9'});k.door(1,-6,0,{w:5,canopy:0,main:false,steps:true});k.ramp(1,8,1,2,.6)
 // 북쪽 정문: 가운데 넓은 창 다섯 층, 넓은 계단과 옆벽
 for(let f=1;f<5;f++)paneWindow(k,3,0,.95+f*F,5.2,1.8,4,.06)
 const q=k.rect(3,-3.6,3.6,0,-4),y=stoneFlight(k,0,q,6.6,2.2,9,.36,.15);k.deck(k.rect(3,-3.4,3.4,2.2,-.2),y,0xc4c0b6)
 k.box(3,0,1.3,y+3.1,7.6,.9,2.6,0xcfcabf);k.sign(3,0,2.65,y+3.3,'공과대학 9호관',.6,'#55585a');k.door(3,0,.05,{w:5,h:2.9,y,canopy:0,known:true,path:7})
}
designs[22]=k=>{k.mass(k.p,0,8.6,{all:'metal/blank',0:'gray/ribbon/4.2',1:'gray/ribbon/4.2'},{cope:0x9aa2a6});for(let i=0;i<46;i++)k.box(0,(i/45-.5)*E(k,0)*1.96,.25,4.2,.12,4,.4,0xa5adb1);k.box(0,0,.3,3.8,E(k,0)*2,.3,.8,0xc5cacb);k.door(2,0,0,{w:4,canopy:2.4,path:5});k.door(0,0,0,{main:false})}
// 교수아파트(카카오 2025-10, 네이버 2026-06): 필로티 위 5층, 안뜰 쪽 흰 층띠와 청록 유리 계단탑, 남쪽 큰 창
designs[23]=k=>{
 const H=18,F=3
 k.mass(k.p,3,H,{all:'terra/blank',5:'terra/pair/3',6:'terra/pair/3',9:'terra/pair/3'},{cope:0xd5d2c8,roof:GREENROOF})
 const rows=(j,ss,w,n,h=1.6)=>{for(let f=0;f<5;f++)for(const s of ss)paneWindow(k,j,s,3.85+f*F,w,h,n)}
 // 안뜰: 층마다 흰 띠, 창 폭이 엇갈리는 네 줄
 for(let f=0;f<=5;f++)k.box(2,0,.06,3+f*F-.2,2*E(k,2),.4,.2,0xd9d6cd)
 for(let f=0;f<5;f++)for(const [s,w] of f%2?[[-7,2],[-3.4,3.4],[.8,1.6]]:[[-7,2],[-3.8,2.6],[.2,3]])paneWindow(k,2,s,3.5+f*F,w,2.1,w>2.5?3:2)
 // 안뜰 두 모서리의 유리 계단탑과 그 아래 검은 차양
 glazing(k,2,4.6,9.2,[[3.2,H+.3,0]],.5,0x4d6a68,1.15,.95)
 {const e=E(k,1);glazing(k,1,e-4.4,e-.6,[[3.2,H+.3,0]],.5,0x4d6a68,.95,.9)}
 {const e=E(k,3);glazing(k,3,-e+.6,-e+4.4,[[3.2,H+.3,0]],.5,0x4d6a68,.95,.9)}
 k.box(2,6.9,1.9,2.85,6.2,.42,3.6,0x2f3133)
 // 서쪽 날개 북쪽 끝: 콘크리트 띠와 지하주차장 입·출구가 나란한 벽
 k.box(4,0,.12,2.7,2*E(k,4),.95,.3,0xb9b6b0);rows(4,[-4.6,.2,4.6],2.3,2,1.75)
 for(let f=0;f<5;f++)k.box(4,2.5,.06,3.9+f*F,.9,1.6,.12,0x9a9c9c)
 k.sign(4,-3.6,.32,2.95,'OUT',.42,'#7d3b34');k.sign(4,3.4,.32,2.95,'PARKING',.42,'#7d3b34')
 // 남쪽: 두 덩어리의 큰 창과 흰 창 아래 판
 for(const [j,ss] of [[8,[-13,-8,-3,3,8,13]],[10,[-12,-7.2,-2.4,2.4,7.2]]]){rows(j,ss,3.3,3,1.75);for(let f=0;f<5;f++)for(const s of ss)k.box(j,s,.05,3.55+f*F,3.3,.3,.1,0xe4e6e4)}
 // 1층 벽돌 기둥과 안쪽 벽
 k.mass(k.rect(10,-14,14,-3.4,-9),0,3,'terra/blank',{cope:null})
 k.mass(k.rect(2,-9.6,9.6,-2.6,-8),0,3,'terra/blank',{cope:null})
 k.mass(k.rect(4,-5,5,-5,-9),0,3,'terra/blank',{cope:null})
 for(const j of [0,1,2,3,4,6,7,8,10,11]){const e=E(k,j)-.6,n=Math.max(1,Math.round(2*e/4.8));for(let i=0;i<=n;i++)k.box(j,-e+2*e*i/n,-.45,0,1,3,.9,0xb98573)}
 k.open(k.rect(2,-9.6,9.6,.3,-2.55));k.door(2,6.9,-2.6,{w:3,canopy:0,known:true,path:9});k.door(10,0,-3.4,{main:false,canopy:0})
}
// 교육대학원 302동(네이버 2025-06, 카카오 2025-09, 웹 전경): 크림색 2층 창벽, 서쪽 끝은 박공을 얹은 갈색 벽돌동
designs[24]=k=>{
 const west=k.rect(15,-9.2,9.2,.25,-8.1),W=E(k,2),roof=0x575c60
 k.mass(k.p,0,8.4,{all:'cream/wide/4.1',3:'terra/pair/4.1',4:'terra/blank',5:'terra/pair/4.1',6:'terra/blank',7:'terra/pair/4.1'},{cope:null,eave:.8,eaveColor:0x70604f,roof})
 for(const j of [2,8]){const L=E(k,j);for(let s=-L+4;s<L;s+=4.3)k.box(j,s,.14,0,.36,8.3,.3,0xe7dfca);k.box(j,0,.1,3.7,2*L-.6,.7,.22,0xd8cdb3)}
 k.mass(west,0,9.6,'terra/slot/4.6',{cope:null,autoRoof:false});k.gable(west,0,9.6,2.7,roof,.8,0x9a7466)
 // 남쪽 박공면의 흰 현관과 동 번호
 k.box(0,0,.7,0,5,4.3,1.1,0xeeece5);k.sign(0,0,.62,6.6,'302',1.2,'#f1ede2')
 k.door(0,0,1.25,{w:3,h:2.9,canopy:1.4,known:true,path:6,steps:true});k.door(8,0,0,{main:false})
}
// 국민체육센터: 회색 금속판, 둥글게 도는 모서리, 바깥으로 기운 큰 날개
designs[25]=k=>{
 const W=E(k,1),V=E(k,2)
 k.mass(k.p,0,13,{all:'metal/blank',1:'metal/sparse/4.4',0:'skyw/cwband/4.2'},{cope:0xd3d8da})
 // 동쪽(항공사진, 네이버 2025-06): 완만하게 휜 금속 벽과 그 아래 띠창
 {const q=[];for(let i=0;i<=14;i++){const t=i/14*2-1;q.push(k.edge(2).at(t*(V-4),2.3*(1-t*t)+.05))}
 for(const t of [1,-1])q.push(k.edge(2).at(t*(V-4),-1))
 k.mass(q,0,8.2,'skyw/cwband/2.05',{cope:null,autoRoof:false});k.mass(q,8.2,14.2,'metal/blank',{cope:0xd3d8da})}
 // 북쪽(네이버 2025-06): 낮게 내민 금속 벽에 아치창 다섯 칸. 창 위는 부챗살, 아래는 격자
 {const n=k.rect(3,-V-1,4,2.6,-.5);k.mass(n,0,8.8,'metal/blank',{cope:0xd3d8da})
 const L=5+V,w=L/5
 for(let i=0;i<5;i++){const c=-V-1+w*(i+.5),R=1.45
  for(let m=0;m<9;m++){const x=(m-4)*R*2/9,t=5.1+Math.sqrt(Math.max(.1,R*R-x*x));k.box(3,c+x,2.63,1.1,R*2/9+.01,t-1.1,.08,0x4e6168,glassBox,k.p,false)}
  for(let y=1.1;y<5.2;y+=.66)k.box(3,c,2.7,y,R*2,.07,.06,0xaab1b4)
  for(let m=-3;m<=3;m++)k.box(3,c+m*R/3,2.7,1.1,.05,4,.06,0xaab1b4)
  for(const d of [-1,-.5,0,.5,1])k.brace(3,c,5.1,c+Math.sin(d*1.35)*R,5.1+Math.cos(d*1.35)*R,2.7,.09,0xaab1b4)}
 k.box(3,-V-1+L/2,2.66,7,L,.42,.06,0xe3e6e6)}
 // 남쪽 위층(카카오 2025-09, 네이버 2025-06): 바깥으로 내민 금속 벽에 큰 창 세 칸, 넓은 흰 처마
 const up=k.rect(1,-W-.6,W-16,1.7,-25);k.mass(up,8.2,16.6,'metal/blank',{cope:null,autoRoof:false,soffit:0x8f979b})
 {const L=2*W-15.4;for(let i=0;i<3;i++){const c=-W-.6+L*(i+.5)/3;glazing(k,1,c-L/6+.7,c+L/6-.7,[[9.2,12.4,2],[12.4,15.8,2]],1.84,WHITE,1.7,.7);for(const d of [-1,1])k.brace(1,c+d*(L/6-.35),8.2,c+d*(L/6-.35),16.6,2.1,.5,0xe3e6e6)}}
 k.mass(k.rect(1,-W-1.6,W-15,4.2,-26),16.6,[17.2,17.2,19,19],'paint/blank',{cope:null,soffit:0xd9dcda})
 k.door(2,4,0,{w:4,canopy:2.4,path:6});k.door(0,0,0,{main:false})
}
// 글로벌플라자: 흰 격자 유리 17층, 남쪽으로 내민 유리 저층부
designs[26]=k=>{
 // 서쪽 길을 기준으로 s는 북→남, x는 서→동. 지붕 사진과 네 방위 원경을 대조한 추정 치수(m).
 const L=E(k,0),at=(s,x)=>k.edge(0).at(s-L,-x)
 const footprint=(s,t,x,z)=>k.rect(0,s-L,t-L,-x,-z)
 const silver=0xadbac1,rail=0x687881,black=0x23303a
 // 1층을 안쪽에 두고 서쪽과 남쪽으로 이어지는 열주를 개방
 const lobby=[at(1,5),at(79,5),at(79,12),at(81,12),at(81,54),at(1,54)]
 k.mass(lobby,0,4.85,'smoke/cw/4.85',{cope:null})
 k.open(footprint(0,82,-.1,4.89),footprint(81.1,88,-.1,58))
 const podium=[at(0,0),at(79,0),at(79,11),at(88,11),at(88,54),at(57,54),at(57,58),at(2.8,58),at(2.8,44),at(0,44)]
 k.mass(podium,4.82,16.9,'azure/cw/4.03',{cope:silver,roof:0x959994,soffit:0xc4c6bf,autoRoof:false})
 for(const j of [0,2,3,5,7]){
 const l=E(k,j,podium)
 for(const y of [4.86,8.87,12.9,16.81])k.box(j,0,.065,y,2*l,.105,.18,rail,cube,podium)
 k.fins(j,-l+.12,l-.12,Math.ceil(l*2/1.62),4.86,11.99,.046,.11,.082,0x718592,podium)
 }
 const col=Array.from({length:11},(_,i)=>1.2+7.6*i-L)
 k.columns(0,col,-.94,0,4.88,.78,0xd4d4cf)
 k.columns(1,[-16.6,-8.8,-1,6.8,14.6,22.4],-1.15,0,4.88,.78,0xd4d4cf)
 // 북쪽 날개와 남쪽 날개의 서쪽 벽이 한 선상에 있지 않다.
 function wing(s,t,x,z,h){
 const q=footprint(s,t,x,z)
 k.mass(q,16.9,h,'plaza/cw/3.65',{cope:rail,roof:0x999c9b,autoRoof:false})
 for(let j=0;j<4;j++){
 const l=E(k,j,q)
 k.fins(j,-l+.07,l-.07,Math.round(2*l/1.48)+1,16.9,h-16.9,.045,.095,.034,0x556978,q)
 for(let y=20.5;y<h-.3;y+=3.65)k.box(j,0,.047,y,l*2,.074,.097,0x4d6274,cube,q)
 }
 }
 wing(1,21.4,1,39.4,68.1)
 wing(30.6,47.1,14.1,46.5,66.4)
 k.mass(footprint(21.4,30.6,19,38.4),16.9,65.9,'darkmetal/blank',{cope:black,autoRoof:false})
 for(let y=20.45;y<64;y+=3.65){
 k.box(0,26-L,-18.34,y,9.2,.51,1.37,0x10171e)
 k.box(0,26-L,-17.62,y+.09,1.08,.11,.09,0xc2c8c6)
 }
 // 수평 연결층과 높이가 다른 두 옥탑
 k.mass(footprint(15.1,43.4,14.2,37.6),66.41,74.5,'plaza/cw/3.6',{cope:rail,soffit:black,roof:0xa6a49a,autoRoof:false})
 k.mass(footprint(1.7,15.1,16.2,27.3),68.1,73.8,'plaza/cw/3.3',{cope:rail,autoRoof:false})
 k.sign(0,9.1-L,-16.05,72.09,'경북대학교',1.65,'#e6e7e2',k.p,8.7)
 for(const x of [4,8.2,12.4,30.1,34.2])for(const s of [5,11]){
 k.box(0,s-L,-x,68.19,4,1.54,3.45,0xb6b9b7)
 for(const d of [-1,1])k.box(0,s+d-L,-x,69.74,1.43,.13,1.43,0x454e55,pole)
 }
 // 동쪽 중층 연결부, 남측 녹화 지붕과 긴 채광창
 k.mass([at(46,16),at(55,19),at(55,52),at(46,47)],16.91,21.1,'smoke/cw/4.18',{cope:rail,autoRoof:false})
 k.mass(footprint(59,86.4,13.4,52.9),16.91,17.36,'metal/blank',{roof:0x586e49,cope:0xbec4bd,autoRoof:false})
 for(const s of [64,71,79])for(const x of [25,35,45]){
 k.box(0,s-L,-x,17.37,1.29,.38,5.2,silver)
 k.box(0,s-L,-x,17.76,1.16,.09,4.97,0x92a4a9,glassBox)
 }
 k.mass(footprint(63,83,10,16),16.91,19.4,'silver/blank',{cope:silver,autoRoof:false})
 // 북쪽 거리뷰의 돌출 사각틀과 어두운 개구부. 북면은 동쪽에서 서쪽으로 읽는다.
 const northFrame=k.rect(3,-22,21,1.6,-4)
 k.mass(northFrame,0,5.05,'silver/blank',{cope:null,autoRoof:false})
 const face=real.frame(k.edge(3),k.y0),saved=seed
 const center=-10.7
 for(const s of [center-7.8,center+7.8])k.box(3,s,1.55,4.95,.82,12.83,3.54,0xbcc0c2)
 for(const y of [4.96,17.03])k.box(3,center,1.56,y,16.2,.78,3.61,0xc4cacb)
 k.box(3,center,1.51,5.69,14.9,11.36,2.32,0x21384b)
 real.curtain(face,center-7.39,center+7.39,[[5.73,8.55,2],[8.55,11.37,2],[11.37,14.2,2],[14.2,17,2]],{o:2.73,pitch:1.65,frame:0x415665,shade:.77})
 for(const y of [7.31,11.36]){
  k.box(3,7,.21,y,5.64,1.33,.3,0x192733)
  k.box(3,7,.39,y-.1,5.85,.12,.68,0x798d96)
  for(const s of [4.2,9.8])k.box(3,s,.37,y,.12,1.32,.56,0x455964)
 }
 for(const s of [5.6,12.42])k.box(3,s,1.67,1.19,1.95,2.57,.18,0x334953,glassBox)
 for(let i=-20;i<=20;i+=2)k.box(3,i,1.627,.02,.023,4.97,.035,0x858f94)
 const slab=stoneFlight(k,0,northFrame,9.4,1.12,3,.38)
 k.deck(k.rect(0,-4.7,4.7,1.13,-.1,northFrame),slab,0xa6a5a3)
 k.door(0,0,.035,{w:6.16,h:3.46,y:slab,main:false,canopy:0},northFrame)
 courtPaving(k,0,northFrame,-10,10,2.15,9.65,false)
 seed=saved
 // 서쪽 보행 진입부 두 곳과 남쪽 부출입구
 for(const center of [35.4,58.2]){
 const s=center-L
 k.box(0,s,-4.62,3.63,12.8,.81,.51,0x9a2d39)
 k.box(0,s,-.2,3.56,12.78,.39,.18,0x6b767e)
 for(let a=-5;a<=5;a+=2.5)k.box(0,s+a,-1.83,3.445,.6,.055,.18,0xfff2cf)
 k.box(0,s,-4.22,.168,5.99,.025,1.43,0x404548)
 k.box(0,s,-2.57,3.52,12.8,.12,4.69,silver)
 for(let a=-6;a<=6;a+=1.5)k.box(0,s+a,-2.57,3.38,.088,.16,4.74,rail)
 k.door(0,s,-4.94,{w:6.35,h:3.24,trim:rail,canopy:0,path:12,main:center===35.4,approach:15,y:.15})
 }
 k.door(1,4,-6.88,{w:6.3,h:3.38,canopy:0,main:false})
 k.sign(0,65-L,.2,14.41,'KNU GLOBAL PLAZA',1.13,'#fafafa',k.p,17.4)
 k.sign(1,8,.2,14.5,'GLOBAL PLAZA',1.06,'#f5f5f3',k.p,12.4)

;
 // 서쪽 회랑의 단차와 외곽 배수로
 const westGap=k.y0+.15-level(...at(39.5,-4.8))-.1
 const count=Math.max(1,Math.ceil(westGap/.155))
 const stepFace=footprint(1,78,-4.4,5)
 stoneFlight(k,0,stepFace,77,0,count,.36,(k.y0+.05-level(...at(39.5,-4.4-count*.36)))/count)
 courtPaving(k,0,stepFace,-38.5,38.5,.35,7.45,false)
 k.deck(footprint(1,78,-4.4,5),.15,0xb9baba)
 for(let s=1;s<78;s+=1.35)k.box(0,s-L,.3,.151,.013,.005,9.4,0x8d9296)
 for(let x=-4;x<5;x+=.68)k.box(0,39.5-L,x,.151,77,.005,.012,0x8d9296)
 k.box(0,39.5-L,4.22,.15,77,.018,.18,0x596368)
 for(const x of [4.15,4.23,4.3])k.box(0,39.5-L,x,.169,77,.012,.021,0x979fa2)
 for(const s of [35.4,58.2])k.box(0,s-L,.48,.16,.32,.019,8.32,0xcfab52)
;
 // 중앙 음영부의 안쪽 벽과 양옆 세로 프레임, 층별 점검창
 k.box(0,26-L,-18.92,17,9.09,49.26,.14,0x111b23)
 for(const s of [21.58,30.42])k.box(0,s-L,-16.48,17,.32,49.4,4.88,0x17222b)
 for(let y=20.46;y<65;y+=3.65)k.box(0,26-L,-18.74,y+.86,1.12,.76,.17,0x8c9c9e,glassBox)
 const south=footprint(30.6,47.1,14.1,46.5),north=footprint(1,21.4,1,39.4)
 for(const [q,j] of [[south,1],[north,3],[south,0]]){
 for(const [a,f] of [[.21,6],[.68,9],[.72,11],[.36,12],[.32,7],[.85,5],[.12,10]]){
 const x=E(k,j,q)*(a*2-1)
 k.box(j,x,.133,17.3+f*3.65,1.28,.39,.1,0x24323d,cube,q)
 k.box(j,x,.23,17.68+f*3.65,1.34,.06,.34,silver,cube,q)
 }}
 const cap=footprint(15.1,43.4,14.2,37.6)
 k.sign(1,-7,.16,72.85,'경북대학교',1.36,'#e4e8ed',cap,7.3)
 k.box(1,-11.1,.16,72.23,.91,1.12,.1,0xb62639,cube,cap)
 k.box(0,3.8-L,-16.03,71.4,1.22,1.37,.16,0xb7273b)
}
// 금란정: 붉은 기둥에 기와지붕을 얹은 정자
designs[27]=k=>{const [a,b]=[E(k,0),E(k,1)];k.mass(k.p,0,.6,'granite/blank',{cope:0xb5b0a2});for(const j of [0,1,2,3])k.columns(j,[-E(k,j)+.6,0],-.5,.6,2.9,.28,0x7d3a2c);k.hip(k.p,3.3,.5,0x3f6a55,.94,1.2);k.hip(k.p,3.8,2.4,0x4a4f50,.28,1.4);k.open(k.p);k.enter(1,0,0,{path:2})}
// 농대3호관 202동(웹 전경, 카카오 2013-01): 흰 벽과 창 사이에 갈색 벽돌 기둥, 맨 위층은 갈색 아치
designs[28]=k=>{
 const H=19.5,BR=0x5f4038
 k.mass(k.p,0,H,{all:'white/wide/3.9',0:'umber/blank',2:'umber/blank'},{cope:0x6a4a41})
 for(const j of [1,3]){
  piers(k,j,6.6,1.15,.5,16,BR);piers(k,j,6.6,.24,.62,H,0xe8e8e4)
  k.arcade(j,-E(k,j),E(k,j),9,3.8,.4,.3,BR,{y:15.6,pier:1.4,flat:.9,head:.5})
 }
 k.sign(1,-E(k,1)+2,.75,18.2,'202',.9,'#e9e6df')
 k.mass(k.rect(2,-3.4,2.6,2.8,-.5),0,21,{all:'wtile/blank',0:'azure/cw/3.9'},{cope:0xc8d2d6})
 k.mass(k.rect(0,-7,7,14,.2),0,4.6,{all:'brick/bays/4.6'},{cope:0xe4e1d8})
 k.door(1,0,0,{w:4.4,canopy:3,path:6});k.door(2,-.4,2.8,{w:2.6,canopy:1.6,main:false})
}
// 농대 1호관: 흰 벽 날개, 갈색 타일 발코니가 있는 남동쪽 끝
designs[29]=k=>{
 // 서쪽 동은 3층(카카오 2013-01, 북쪽을 보고 촬영), 북쪽 동과 남쪽 정면 동은 한 층 높다
 const p=k.p,south=p.slice(1,7),north=[p[0],p[9],p[10],p[11],p[12],p[13]],west=[p[0],p[1],p[6],p[7],p[8],p[9]],o={cope:0xe2e0d8}
 k.mass(south,0,15.6,{all:'white/wide/3.8',1:'white/slot/3.8',2:'taupe/wide/3.8',3:'taupe/wide/3.8',5:'white/blank'},o)
 k.mass(north,0,15.6,{all:'white/wide/3.8',0:'umber/blank',3:'white/blank',4:'umber/wide/3.8'},{...o,autoRoof:false})
 k.mass(west,0,12.4,{all:'white/wide/3.8',0:'white/ribbon/3.9'},{...o,autoRoof:false})
 piers(k,0,4.6,.28,.2,12,0xdcdad3)
 // 안뜰 남쪽 벽(네이버 2024-01): 창 한 줄과 층마다 돌출 띠
 {const e=E(k,11);for(let f=0;f<4;f++)paneWindow(k,11,-e+8.4,f*3.8+1.3,3,1.5,4);for(let f=1;f<=4;f++){k.box(11,0,.14,f*3.8-.35,2*e,.3,.3,0xf0efea);for(let v=-e+2.5;v<e;v+=4.6)k.box(11,v,.24,f*3.8-.62,.35,.5,.5,0xf0efea)}}
 for(const j of [3,4])for(let f=1;f<4;f++)k.box(j,0,.7,f*3.8+.2,E(k,j)*1.9,1,1.3,0x7a6354)
 bands(k,2,-E(k,2),E(k,2),3.9,15.4,3.8,.2,0xe9e7e0,.3);k.porch(2,0,0,{w:11,d:5,h:3.4,color:0xdedbd1,n:4,text:'농업생명과학대학 1호관'});k.door(2,0,0,{w:5,canopy:0,path:7});k.door(0,10,0,{main:false})
 // 동쪽 큰길 쪽 정면(카카오 2025-09): 짙은 벽돌 4층과 높은 흰 기둥이 받치는 넓은 지붕 현관
 {const g=Math.max(0,level(...k.edge(12).at(5,1))-k.y0);k.columns(12,[-1.5,3,7.5,12,16.4],5,0,14,1,0xf6f3ec,false)
 k.box(12,7.4,3,13.8,22,1.9,8.4,0xf3ece0);k.box(12,7.4,3,13.7,21,.12,7.6,0x6b4c40);for(const s of [-1.5,3,7.5,12,16.4])k.box(12,s,5,12.9,1.7,.9,1.7,0xf6f3ec)
 k.box(12,13,.08,0,9.4,13.7,.12,0x7a6c64);k.box(12,5,.12,g+3.3,7,1,.1,0xc23b44)
 k.door(12,5,0,{main:false,w:5,h:3,y:g,canopy:0,known:true})}
}
// 농대 2호관: 흰 세로 기둥 3층, 갈색 타일 계단탑 둘, 흰 원기둥 여덟 개가 받친 높은 현관
designs[30]=k=>{
 const W=E(k,1);k.mass(k.p,0,13.6,{all:'white/pair/4.2',0:'white/sparse/4.2',2:'white/sparse/4.2'},{cope:0xe2e0d8});for(const j of [1,3])piers(k,j,3.4,.42,.8,14,WHITE)
 k.mass(k.rect(1,-24,-15,2,-4),0,16.6,{all:'taupe/blank',0:'taupe/sparse/4'},{cope:0x8b7766});for(let i=0;i<30;i++)k.box(1,-23.8+i*.3,2.06,0,.05,16.4,.1,0x82725f);k.mass(k.rect(1,15,24,2,-4),0,16.6,{all:'taupe/blank'},{cope:0x8b7766});strip(k,1,15.4,20.4,.6,15.8,'aqua/cw/3.8',2.2)
 k.box(1,0,3.4,9.6,20,1.6,7,0xe8e8e3);k.box(1,0,3.4,9.2,21,.5,7.8,WHITE);k.columns(1,[-9,-5.6,-2.2,2.2,5.6,9],6.2,0,9.4,.62,WHITE);k.columns(1,[-9,9],2,0,9.4,.62,WHITE);k.box(1,0,.5,3.4,7,.9,.9,0xa92f38);k.door(1,0,.1,{w:6,h:3.1,canopy:0,known:true,path:9});k.door(3,0,0,{main:false})
 k.sign(1,0,6.95,10.4,'농업생명과학대학',1.4,'#59666b');k.sign(1,-19.5,2.15,15,'203',1.2,'#e9e4da')
 escapeStair(k,2,1.64,3,4.2)
 k.box(2,1.64,1.58,13.21,6.54,.23,3.4,WHITE)
}
// 농업생명과학대학 4호관: 남색 금속판 2층이 길가에 길게, 뒤로 흰 석재 8층
designs[31]=k=>{
 const L=E(k,5),W=E(k,2);const front=k.notch(2,-2.3,6.4,3.38,k.pick(3,4,5,6,7))
 k.mass(front,0,9.6,{all:'navy/sparse/4.6',2:'navy/blank',3:'wtile/blank',4:'wtile/blank',5:'wtile/slit/3',6:'navy/blank'},{cope:NAVY})
 k.open(k.rect(5,-2.26,6.35,.12,-3.28))
 k.box(5,2.05,-1.64,6.4,8.8,3.2,3.62,NAVY)
 glazing(k,5,-2.12,6.22,[[.16,3.22,0],[3.22,6.33,2]],-3.24,STEEL);const skin=k.rect(5,-L-.5,L+.5,.7,.1);k.mass(skin,6.4,9.8,'navy/blank',{cope:NAVY});for(let i=0;i<34;i++)k.box(5,-L+i*L*2/33,.76,6.4,.08,3.4,.1,0x3d5165)
 strip(k,5,-L+1,-2,.4,6.4,'teal/cw/3.1',.2);for(let i=0;i<9;i++)k.box(5,-L+1.6+i*1.7,.7,0,.3,6.5,.9,NAVY);for(const s of [6,8.4,10.8,13.2])k.box(5,s,.5,1.4+(s*7%3),.7,3,.3,0x7f97a5,glassBox)
 k.mass(k.pick(0,1,2,3),0,33,{all:'granite/slit/4',2:'cwhite/slit/4',0:'cwhite/slit/4',3:'cwhite/blank'},{cope:0xdddcd6});k.mass(k.rect(2,-10,10,-5,-14),33,37,'wtile/blank')
 k.box(5,2,-2.22,3.27,8.38,.19,2.26,0x506575)
 // 북쪽 세로 유리띠와 옥상 태양광 처마(카카오 2025-10, 항공사진)
 glazing(k,2,W*.2,W*.36,[[1,24,0]],.16,STEEL,1.2,.75);solarRows(k,2,0,1.6,34.6,2*W-2,8)
 k.door(5,2,-3.11,{w:5.85,h:3.1,canopy:0,known:true,path:8})
 k.sign(5,2.05,.91,7.86,'농업생명과학대학 4호관',1.1,'#e9eef0');k.door(0,0,0,{main:false})
}
// 누리관: 흰·회·분홍 판이 섞인 14층 생활관. 한 동은 초록 유리 모서리, 한 동은 붉은 유리 모서리
const nuri=(k,front,corner,color,h)=>{
 const n=k.p.length,all=(m)=>[[8.4,'slate/pair/4.2'],[h,m+'/dorm/3']];k.mass(k.p,0,h,{all:all('wtile'),[front]:all('wtile')},{cope:0xd9dbd8})
 for(let j=0;j<n;j++){const L=E(k,j);if(L<8)continue;for(let f=0;f<12;f++)for(let i=0;i<Math.floor(L*2/6.6);i++){const t=(f*5+i*7+j*3)%11;if(t<4)k.box(j,-L+3.3+i*6.6+1.6,.06,9+f*3,1.5,2.7,.12,[0xc9a3a0,0xb1b6b8,0xdcc9b8,0x8f989d][t])}}
 const L=E(k,front);strip(k,front,corner<0?-L:L-5,corner<0?-L+5:L,8.4,h+1,color+'/cw/3',.5);strip(k,(front+(corner<0?n-1:1))%n,corner<0?E(k,(front+n-1)%n)-4:-E(k,(front+1)%n),corner<0?E(k,(front+n-1)%n):-E(k,(front+1)%n)+4,8.4,h+1,color+'/cw/3',.5)
}
designs[32]=k=>{nuri(k,1,-1,'teal',42);strip(k,0,-E(k,0)+.1,E(k,0)-6,8.4,42,'wtile/dorm/3',.05);k.porch(1,4,0,{w:9,d:4,h:3.6,color:0x59666d,posts:0x59666d,text:'누리관',ink:'#fff'});k.door(1,4,0,{w:4.6,canopy:0,path:6});k.sign(1,-E(k,1)+2.5,.79,36,'누리관',2.6,'#eef4f2')
 for(const [j,a,b] of [[1,-E(k,1),-E(k,1)+5],[0,E(k,0)-4,E(k,0)]]){
  k.box(j,(a+b)/2,.53,8.38,b-a,34.41,.13,0x438e7a)
  k.box(j,(a+b)/2,.61,8.38,b-a,4.15,.09,0x256c48)
  for(let n=0;n<12;n++)k.box(j,(a+b)/2,.614,9.16+n*3,b-a,.044,.085,0x91bcad)
  k.fins(j,a+.09,b-.09,4,8.42,34.41,.062,.11,.63,0x74ac9e)
  k.box(j,(a+b)/2,.34,42.61,b-a+.2,.45,.84,WHITE)
 }
 glazing(k,0,E(k,0)-3.28,E(k,0)-1.14,[[32.38,34.26,2],[35.38,37.26,2]],.73,WHITE,1.07)
}
designs[33]=k=>{nuri(k,3,-1,'cred',42);const L=E(k,3);for(let f=0;f<9;f++)k.box(3,-L+2.5,.62,12+f*3.1,4.8,.3,.12,0xe2dfda);k.porch(2,0,0,{w:9,d:4,h:3.6,color:0x59666d,posts:0x59666d});k.door(2,0,0,{w:4.6,canopy:0,path:6});for(let s=-L;s<L;s+=.45)k.box(3,s,3.4,-.2,.05,1.1,.05,0x8e9698)
 // 길가 맨 아래층(네이버 2024-01): 밝은 화강석과 큰 창
 {const M=E(k,4);k.box(4,0,.08,-4.5,2*M,8.3,.16,0xeeeae3);for(let x=-M+2.2;x<M-1;x+=3.6)paneWindow(k,4,x,1.1,1.8,2,2,.16)}
}
// 대학원동: 벽돌 아래층, 회색 판과 파란 띠가 두른 측면
// 대학원동(네이버 2025-06, 카카오 2025-10): 북쪽 길가가 정면. 적갈색 벽돌의 낱창, 현관 둘레 회색 돌판, 짙은 차양
// 남쪽 지면이 약 3m 낮아 남쪽은 5층, 북쪽은 4층으로 보인다
designs[34]=k=>{
 const W=E(k,1),H=16.4,[gx,gz]=k.edge(3).at(0,5),g=Math.max(0,level(gx,gz)-k.y0)
 k.mass(k.p,0,H,{all:'terra/wide/3.7',0:'terra/blank',3:'terra/blank',2:[[4.8,'terra/blank'],[H,'ltile/ribbon/3.9']]},{cope:0xb9c0c4})
 for(const y of [7.2,11.1])k.box(2,0,.12,y,E(k,2)*2+.3,.9,.3,0x2d6fb0)
 k.box(0,0,.2,H-.9,E(k,0)*2+.6,1.6,.6,0x744439);k.sign(0,0,.55,H-.1,'107',1.2,'#ece7de')
 for(const [j,a,b] of [[0,-2,E(k,0)-.5],[1,-W+.1,-W+6]])for(let n=0;n<4;n++){
  const y=.66+n*3.87;k.box(j,(a+b)/2,.21,y,b-a,1.04,.49,0x1956a2);glazing(k,j,a,b,[[y+1.04,y+3.86,2]],.18,0x344577,1.35)
 }
 k.box(0,-2.17,.26,.66,.54,15.2,.58,0x814f42)
 // 북쪽: 회색 돌판은 가운데 두 층과 그 위 중앙, 창마다 흰 윗인방
 k.box(3,0,.07,g-.3,19,4,.2,0x8d9296);k.box(3,0,.09,g+3.6,13,3.7,.22,0x8d9296);k.box(3,0,.08,g+7.2,5.4,H-g-7.4,.2,0x7d868b)
 glazing(k,3,-1.7,1.7,[[g+4.6,H-1.2,0]],.24,0x66757a,1.1,.8)
 const n=17;for(let f=0;f<4;f++)for(let i=0;i<n;i++){const x=-W+2.2+i*(2*W-4.4)/(n-1);if(Math.abs(x)<3.4)continue;const y=g+.95+f*3.65;if(y+1.7>H)continue;paneWindow(k,3,x,y,1.7,1.65,2,.22);k.box(3,x,.24,y+1.66,1.9,.26,.16,0xd6d5cf)}
 k.box(3,0,1.6,g+3.05,11,1.05,3.2,0x54585c);k.sign(3,0,3.25,g+3.25,'대학원동',.72,'#d8d9d6')
 k.door(3,0,0,{w:5.6,h:2.85,y:g,canopy:0,known:true,path:6});k.door(1,0,0,{main:false,w:4})
}
// 동물사육장(카카오 2025-09, 네이버 2025-06): 창이 거의 없는 붉은 벽돌 단층과 얇은 금속 지붕 끝
designs[35]=k=>{k.mass(k.p,0,4.6,'brick/blank',{cope:0xb9bcba});for(const s of [-3,3])paneWindow(k,3,s,1.3,1.4,1.2,2);k.door(3,0,0,{w:2})}
// 면학관: 분홍과 살구색 2층, 녹색 간판이 붙은 세모지붕 현관, 완만한 기와지붕
designs[36]=k=>{
 k.mass(k.p,0,7.2,{all:[[3.4,'cream/pair/3.5'],[4.2,'pink/blank'],[7.2,'cream/pair/3.4']]},{cope:null,eave:.9,eaveColor:0xcdb79c});k.gable(k.p,0,7.2,2.2,0x7d6f63,.9);k.mass(k.rect(2,-2.4,2.4,1.8,-1),0,7.2,{all:'sand/blank',0:[[3.2,'sand/blank'],[7.2,'sand/wide/3.4']]},{cope:null});k.pediment(2,-3.2,3.2,7.2,1.7,3.6,.7,0x8a6b52)
 k.box(2,0,2,3,4.6,.8,.24,0x2f6b47);k.sign(2,0,2.16,3.4,'면 학 관',.75,'#ffffff');k.door(2,0,1.8,{w:2.6,canopy:0,known:true,path:4});for(const s of [-9,-5,5,9])k.box(2,s,.7,0,.08,1,.08,0x3f8a5b)
}
// 문예관 122동(네이버 2026-04, 항공): 회색으로 칠한 단층, 골이 진 회색 모임지붕
designs[37]=k=>{
 k.mass(k.p,0,3.7,'gray/blank',{cope:0x8f9698,round:false})
 k.hip(k.p,3.7,2.2,0x8d979e,0,.75)
 const n=k.p.length;for(let j=0;j<n;j++)if(j!==0){const L=k.edge(j).L;if(L>4)paneWindow(k,j,L*.18,2.1,1.3,.8,2)}
 k.sign(0,Math.min(3,E(k,0)-1),.1,2.9,'122',.7,'#f1f1ee')
 k.door(0,0,0,{w:2.6,canopy:0,path:7})
}
// 미래창직관: 서쪽 도로에서 올라가는 개방 계단과 황금색 곡면 강당
designs[38]=k=>{
 const e=k.edge(5),c=e.at(e.L/2,-10),body=k.pick(0,1,2,3,11,12)
 k.mass(body,0,19.6,{all:'wtile/pair/3.9',0:'wtile/fins/3.9',1:'wtile/pair/3.9',5:'wtile/fins/3.9'},{cope:WHITE,autoRoof:false})
 // 북쪽·남쪽의 금색 띠와 북쪽의 내민 창 상자(네이버 2025-06, 카카오 2025-10)
 for(const j of [1,12])k.box(j,0,.12,7.6,2*E(k,j)-.4,1.5,.26,0xc99a4a)
 k.box(1,-4,.75,5.6,7.4,13.6,1.6,0xe9eaea);k.box(1,-4,1.57,7.2,5.8,11.2,.06,0x4f7ea0,glassBox)
 for(let i=1;i<4;i++)k.box(1,-6.9+i*1.45,1.62,7.2,.09,11.2,.06,WHITE);for(let i=1;i<6;i++)k.box(1,-4,1.62,7.2+i*1.87,5.8,.09,.06,WHITE)
 solarRows(k,0,-6,-4,19.68,8,17,body)
 solarRows(k,0,2,-11,19.68,6,11,body)
 k.drum(c,14.5,13.5,6.4,17.5,{all:[[9,'ochre/blank'],[12.6,'ochre/ribbon/3.6'],[17.5,'ochre/blank']]},{sides:56,cope:0xa97a3a,soffit:0x4f5458})
 k.drum(c,14.7,13.7,6,6.7,'ochre/blank',{sides:56,cope:null,soffit:0x34393d})
 const face=[[-42,204],[-42,216],[-35,216],[-35,204]]
 k.mass(face,0,6.1,'smoke/cw/3.2',{cope:null,autoRoof:false})
 k.mass([[-55,196],[-55,204],[-35,204],[-35,195]],0,6.08,'wtile/blank',{cope:null,autoRoof:false})
 for(let i=0;i<79;i++){
  const z=-13.25+i*.34,r=14.52*Math.sqrt(1-(z/13.55)**2)
  k.part(c[0],c[1]+z,5.76,2*r,.26,.057,0x8a9295)
 }
 for(const [x,z] of [[-53,197],[-55.4,205],[-53.6,213],[-47.7,213.6],[-43.2,213.6]]){
  const base=Math.min(0,level(x,z)-k.y0-.2)
  k.part(x,z,base,.79,6.14-base,.79,0xe3e4df,0,pole)
  ;(k.posts??=[]).push([x,z,.74])
 }
 const y=stoneFlight(k,0,face,11.8,7,11,.39)
 k.deck(k.rect(0,-5.9,5.9,7,0,face),y,0xc8c7c1)
 k.open(k.rect(0,-5.9,5.9,13.5,.08,face))
 k.door(0,-.7,0,{w:5.3,h:2.97,y,canopy:0,known:true,path:12,approach:18},face)
 courtPaving(k,0,face,-6.7,6.7,11.19,15.1)
 for(let i=0;i<4;i++)for(const z of [207,210,212.8])k.part(-44-i*2.8,z,5.723,.25,.05,.25,0xfff7dc,0,pole)
 const point=(i,h)=>[-49-i*.39,k.y0+y-i*.15+h,215.78]
 for(const h of [.44,.91])beam(point(0,h),point(11,h),.06,0xbcc3c2)
 for(let i=0;i<=11;i++)part(...point(i,0),.055,.92,.055,0xa4aaaa)
 k.door(12,-E(k,12)+7,0,{w:5,h:3.2,canopy:0,main:false,steps:true})
 k.door(1,0,0,{main:false})
}
// 반도체융합연구동: 회색 판, 앞으로 내민 파란 유리 상자
designs[39]=k=>{
 const N=E(k,2),V=E(k,1);const bay=k.notch(1,-V+2,V-3,4.42)
 k.mass(bay,0,4.58,'ltile/blank',{cope:null,autoRoof:false})
 k.mass(k.p,4.58,13.5,{all:'ltile/pair/4.4',0:'ltile/ribbon/4.4',1:'ltile/blank'},{cope:0xc9cfd1,soffit:0xabb3b7})
 k.open(k.rect(1,-V+2.08,V-3.08,.28,-4.33))
 k.columns(1,[-V+2.49,-3.84,3.5,V-3.34],-.41,0,4.64,.47,WHITE,false)
 glazing(k,1,-V+2,V-.4,[[5.28,9.4,2],[9.4,13.23,2]],.17,0xb5c2c5,1.65)
 k.box(1,0,.32,4.51,2*V+.65,.76,.95,WHITE)
 courtPaving(k,1,k.p,-V+2,V-3,-4.31,3.6,false);k.mass(k.rect(2,-N-1.5,N-7,3.4,-10),4.6,14.6,{all:'azure/cw/3.3',1:'metal/blank',3:'metal/blank'},{cope:0xb9c4c9,soffit:0xd5d8d6});k.columns(2,[-N,-8.2,1.4,N-8.4],2.4,0,4.6,.6,0xc9cfd1);k.open(k.rect(2,-N-1.5,N-7,3.4,.1));k.mass(k.rect(2,-N+4,0,-6,-14),14.6,18,'metal/blank');k.door(2,-4,.1,{w:5,h:3,canopy:0,known:true,path:7});k.sign(2,-4,3.55,13,'반도체융합연구동',1.5,'#ffffff')
}
// 백호관: 어두운 벽돌, 모서리의 둥근 벽돌탑과 그 아래 청록 유리 띠
designs[40]=k=>{
 k.mass(k.p,0,16,{all:[[7.6,'brick/pair/3.8'],[16,'tan/pair/3.8']],8:'brick/blank'},{cope:0xb9aca0});const c=k.edge(6).at(E(k,6)-1,-3.5);k.drum(c,6.5,6.5,4.4,14.2,'smoke/cw/3.3',{sides:40,cope:null});k.drum(c,6.7,6.7,14.2,18.6,'brick/blank',{sides:40,cope:0xb58a70});k.drum(c,7.3,7.3,2.7,4.8,'aquaw/blank',{sides:40,cope:null});k.drum(c,6.7,6.7,0,2.8,'teal/cw/2.8',{sides:40,cope:null})
 k.sign(6,E(k,6)-3,4.2,3.6,'215',1.1,'#4d6660');k.box(6,-4,1.6,3,12,.4,3.4,0x7d9a90);k.door(6,-2,0,{w:6,h:2.8,canopy:0,known:true,path:7});k.door(3,0,0,{main:false})
}
// 법과대학: 노란 4층, 창이 이어진 띠
designs[41]=k=>{k.mass(k.p,0,16,{all:'sand/wide/3.9',0:'sand/blank',2:'sand/blank'},{cope:0xead9ae});for(const j of [1,5,3])bands(k,j,-E(k,j),E(k,j),4,16,3.9,.26,0xead9ae,.5);const c=k.edge(3).at(E(k,3)-1,-5);k.drum(c,6.5,6.5,0,17,'sand/blank',{sides:32,cope:0xead9ae});k.porch(5,0,0,{w:12,d:5,h:3.4,color:0xead9ae,n:4,text:'법과대학'});k.door(5,0,0,{w:5,canopy:0,path:7});k.door(1,0,0,{main:false})
 // 북서쪽 계단탑과 파란 유리(카카오 2025-10, 네이버 2024-01)
 k.mass(k.rect(4,-2.6,2.8,.7,-4),0,19.6,'sand/blank',{cope:0xead9ae});strip(k,4,2.8,5.6,3.6,17,'azure/cw/3.9',.35)
}
// 법학전문대학원: 분홍빛 화강석 8층, 파란 유리 틈, 앞으로 나온 흰 곡면 3층과 옥상 화단
designs[42]=k=>{
 const N=E(k,5);k.mass(k.p,0,23,{all:'terra/pair/3.8',3:'cream/wide/3.8',4:'cream/sparse/3.8',2:'orange/wide/3.8',5:'terra/sparse/3.8'},{cope:0x9b7a6d});const t=k.rect(5,-N+1,N-9,-1.5,-15);k.mass(t,23,36,{all:'gray/pair/3.8'},{cope:0xb9bcbd});{const [u,v]=k.edge(0,t).at(E(k,0,t),0);k.drum([u,v],4.2,4.2,23,37.5,'azure/cw/3.8',{sides:28,cope:0xb9bcbd})};const c=k.edge(5).at(-4.4,1.4);k.drum(c,8.4,6.8,4.2,14.4,'teal/cw/3.4',{sides:44,cope:0xdfe2e0,soffit:0xd5d8d6})
 for(let i=0;i<9;i++){const a=i/9*6.283;k.part(c[0]+Math.cos(a)*7,c[1]+Math.sin(a)*5.4,0,.6,4.3,.6,WHITE,0,pole)}for(const y of [4.2,7.55,10.95,14.04])k.drum(c,8.56,6.97,y,y+(y>14?.45:1.06),'paint/blank',{sides:44,cope:null,autoRoof:false})
 courtPaving(k,5,k.p,-12,6,.18,10,true)
 k.open(Array.from({length:16},(_,i)=>[c[0]+Math.cos(i/16*6.283)*8.6,c[1]+Math.sin(i/16*6.283)*7]));k.door(5,N-3.2,.9,{w:4.4,h:3,canopy:2.4,known:true,path:8});k.door(1,0,0,{main:false})
 // 남서쪽(카카오 2025-10): 청록 유리면과 은색 차양 아래 출입문
 strip(k,2,-13,-5.1,0,15.4,'teal/cw/3.8',.5);k.box(2,-9,1.8,3.4,8.8,1.1,3.4,0x858b91);strip(k,2,-5.1,-3.5,0,15.4,'wtile/blank',.7);strip(k,2,-3.5,-.9,0,15.4,'teal/cw/3.8',.35)
 // 남서쪽(네이버 2025-06): 밝은 돌벽 사이의 깊은 출입구와 양쪽 둥근 창
 for(const [a,b] of [[-8.3,-2.7],[2.7,8.8]])strip(k,1,a,b,0,14.6,'wtile/blank',.9);strip(k,1,-2.7,2.7,3.6,14.6,'smoke/cw/3.6',.12);k.box(1,0,.5,11.6,5.4,3,.8,0xdedfdb)
 for(const s of [-5.5,6.3]){k.sign(1,s,.93,1.7,'●',2.5,'#bfc0ba');k.sign(1,s,.97,1.85,'●',1.95,'#33474c')}
 k.door(2,-9,.5,{w:5,main:false,canopy:0})
}
// 보람관: 주황 벽돌과 흰 판이 갈라 쓰는 9층 생활관, 유리 연결부
designs[43]=k=>{
 const h=30;k.mass(k.p,0,h,{all:[[4.2,'wtile/pair/4.2'],[h,'orange/dorm/3.1']],0:[[4.2,'aqua/cw/4.2'],[h,'orange/dorm/3.1']],3:[[4.2,'aqua/cw/4.2'],[h,'orange/dorm/3.1']],14:[[4.2,'wtile/pair/4.2'],[h,'wtile/dorm/3.1']],13:[[4.2,'wtile/wide/4.2'],[h,'wtile/dorm/3.1']]},{cope:0xd8cfc2});for(const j of [13]){const L=E(k,j);strip(k,j,-L,-L+7,4.2,h,'orange/blank',.1);strip(k,j,L*.2,L*.85,16.6,h,'orange/dorm/3.1',.1)}
 k.mass(k.rect(3,-9,9,5,-.3),3.4,8,'aqua/cw/3.6',{cope:0xc9d6d4});k.door(3,0,.1,{w:5,h:3,canopy:0,path:7});k.door(12,0,0,{w:4,canopy:2.4,main:false});k.sign(13,-E(k,13)+3.5,.25,26,'보람관',1.8,'#f3ece1')
 // 안마당 쪽 회색 외벽(네이버 2026-06)
 strip(k,0,-22,-6,8,h,'gray/dorm/3.1',.1);strip(k,7,-6.8,-.5,4.2,h,'gray/dorm/3.1',.1);strip(k,3,-11,-5,8,h,'gray/dorm/3.1',.1)
}
// 복지관: 짙은 벽돌 3층, 동쪽 끝 비스듬히 잘린 벽돌 원통, 유리 난간 테라스
designs[44]=k=>{
 const N=E(k,9);k.mass(k.p,0,11.4,{all:'plum/wide/3.8',9:'plum/wide/3.8',7:'plum/ribbon/3.8'},{cope:0x8f7b70});const c=k.edge(8).at(0,-5);k.drum(c,8,8,0,18.4,'plum/blank',{sides:44,cope:0x77564c});strip(k,8,-2.4,2.4,0,16.6,'teal/cw/3.7',3.4)
 k.mass(k.rect(9,-N+5,N-7,-4,-16),11.4,15,{all:'plum/blank'},{cope:0xd5d8d6});for(let i=0;i<15;i++)k.box(9,-N+4+i*(N*2-14)/14,-.4,11.4,.08,1.1,.08,0xcfd4d5);k.box(9,-1,2,3.4,14,.5,4.2,0x4d4744);k.columns(9,[-7,5],3.6,0,3.4,.5,0x4d4744,false)
 k.door(9,-1,.1,{w:7,h:3,canopy:0,known:true,path:9});k.mass(k.rect(9,N-9,N-3,2.6,.1),0,3,'teal/cw/3',{cope:0x4fa08f});k.door(1,0,0,{main:false,w:5,canopy:3});k.sign(8,0,3.8,16.8,'복지관',1.4,'#efe4d8')
 const left=-N+5,right=N-7
 k.box(9,-1,-2,11.38,right-left,.24,4.2,0xb7aaa1)
 k.box(9,-1,-1.92,14.56,right-left+.6,.51,4.5,WHITE)
 k.columns(9,Array.from({length:8},(_,i)=>left+.22+(right-left-.44)*i/7),-.34,11.5,3.1,.44,WHITE,false)
 glazing(k,9,left+.2,right-.2,[[11.7,14.47,0]],-3.86,BROWN,1.6,.55)
 k.box(9,-1,-.4,12.44,right-left,.07,.11,WHITE)
 glazing(k,9,-N+5,-5,[[.35,3.31,0]],.15,BROWN)
 k.box(9,0,.45,7.51,N*2,.19,1.06,0xcbbfb6)
 // 북서쪽(카카오 2025-10, 네이버 2025-06): 창 없는 둥근 계단탑의 세로 유리와 은행 출입구
 {const t=k.edge(0).at(0,-.8);k.drum(t,4,4,0,15.6,'plum/blank',{sides:36,cope:0x77564c});k.box(0,0,3.12,2.6,.75,12.2,.25,0x3c4a50);for(let y=3.6;y<14.6;y+=1.2)k.box(0,0,3.27,y,.8,.1,.06,0xb9b3ab)
  k.sign(0,-E(k,0)+4,.2,9.6,'305',1.1,'#e9e4da');const s=E(k,11)-6;glazing(k,11,s-4.5,s+4.5,[[.35,3,0]],.14,BROWN);k.box(11,s,.5,3.1,9.4,.9,.7,0x244f94);k.sign(11,s,.88,3.25,'신한은행',.6,'#f4f6f8')
  solarRows(k,11,-3,-3,11.9,16,3)}
 // 남쪽(카카오 2025-10): 305 모서리 기둥, 흰 보와 받침이 있는 3층 발코니, 1층 편의점
 {const L=E(k,7);k.mass(k.rect(7,-L-.1,-L+3.2,.35,-2.6),0,13.6,'plum/blank',{cope:0x77564c,autoRoof:false});k.box(6,E(k,6)-1.5,.22,0,.8,13.2,.4,0xd9d8d0);k.sign(7,-L+1.6,.42,12.1,'305',1.3,'#f3f1ea')
  k.box(7,1.6,.05,8.1,2*L-3.6,2.7,.12,0x39322f);glazing(k,7,-L+3.6,L-.3,[[8.2,10.7,0]],.12,BROWN,1.6,.55);k.box(7,1.6,.75,11,2*L-3.4,.95,.5,0xe9e8e2);k.box(7,1.6,.45,7.7,2*L-3.4,.35,1,0xd8d5cd)
  for(let i=0;i<8;i++)k.box(7,-L+4.4+i*(2*L-5.6)/7,.4,9.9,.45,1.2,.9,0xe9e8e2)
  for(const [j,s] of [[7,-L+6.4],[6,E(k,6)-6]]){k.box(j,s,.28,3,5.4,.75,.35,0x2f8f98);k.sign(j,s,.48,3.12,'GS25',.55,'#f4f6f8')}
  k.box(7,1,1.7,2.9,9,.14,2.9,0x3f8f78);k.columns(7,[-3,1,5],3,0,2.9,.12,0x2f6f5c)}
}
designs[45]=k=>{k.mass(k.p,0,12.4,{all:'granite/wide/4',0:'wtile/blank',1:'granite/blank',2:'smoke/cw/4',3:'granite/blank',4:'smoke/cw/4',5:'white/blank',6:'white/blank',7:'white/punch/3.1',8:'white/blank',9:'white/punch/3.1'},{cope:0xb9bcb9})
 k.mass(k.rect(9,-6.5,6.5,-3,-12),12.4,15.2,'umber/blank',{cope:null,autoRoof:false});solarRows(k,1,2,-2,12.46,24,5);
 // 남동쪽(네이버 2025-06, 웹 전경. 카카오 2025-09에는 공사 가림막과 붉은 골조가 있어 공사 뒤 모습은 미확인): 석재 계단탑 가운데의 세로 유리, 석재 테두리의 짙은 유리면과 205
 {const Z=E(k,1),tw=k.rect(1,Z-6.4,Z+.4,1.3,-5.2);k.mass(tw,0,15.4,'granite/blank',{cope:0xd2cdc2,autoRoof:false})
 glazing(k,0,-1.2,1.2,[[1,5,2],[5.1,9.6,2],[9.7,14.2,2]],.12,STEEL,1.2,.6,tw)}
 k.frame(4,-E(k,4),E(k,4),0,13,.9,.7,.3,0xc4bfb4);k.sign(4,E(k,4)-2,.72,11.9,'205',.9,'#f3f1ea');
k.box(4,0,1.6,3.2,9,.5,3.4,0xc9ccc9);k.door(4,0,0,{w:5,canopy:0,path:7});k.door(1,0,0,{main:false})
 for(const s of [-5,-1.4,2.2,5.8,9.4])glazing(k,0,s-.38,s+.38,[[4.7,7.35,0]],.14,0x828487,1,.68)
 glazing(k,1,-12,4,[[3.68,6.24,2],[6.24,9,2],[9,11.74,2]],.17,0x4d5c5c,1.54,.68)
 for(let n=0;n<11;n++)k.box(1,-4,.4,3.71+n*.78,16.4,.085,.5,0x737d7c)
 k.box(1,-4,.54,3.26,17,.38,1.27,WHITE)
 glazing(k,1,-12,-2.4,[[.29,3.26,0]],.13,STEEL)
}
// 본관: 1층 석축, 세 층의 유리창과 석주, 그 위 유리 회랑과 낮은 동판 돔
designs[46]=k=>{
 const W=E(k,7),q=k.pull(7,7),e=k.edge(7),saved=seed
 const stone=0xc8c6bd,trim=0x424744,h=13.75
 const f=stoneFlight(k,7,k.p,2*W-.72,.33,21,.355,.15,0xccc8c1)
 k.deck(k.rect(7,-W,W,.34,-7),f,0xc9c5bc)
 courtPaving(k,7,k.p,-10,10,7.7,17.6,false,.112)
 k.mass(q,0,h,'smoke/blank',{cope:null,roof:0x484e4b,autoRoof:false})
 for(let j=0;j<q.length;j++){
  const L=E(k,j,q),F=real.frame(k.edge(j,q),k.y0)
  const n=({4:3,5:7,7:5,9:5,11:3,12:7})[j]||Math.max(1,Math.round(2*L/3.92))
  const bay=(2*L-.72)/n
  k.box(j,0,.1,-3.55,2*L,3.55+f,.45,0x9b978e,cube,q)
  k.box(j,0,.22,f-.24,2*L,.23,.62,stone,cube,q)
  k.box(j,0,.14,h-.77,2*L,.76,.59,stone,cube,q)
  k.box(j,0,.21,h,2*L+.75,.23,1,trim,cube,q)
  for(let i=0;i<=n;i++){
   const s=-L+.36+bay*i
   real.bar(F,s,.16,f,.72,h-f-.72,.61,stone)
   for(let y=f+.76;y<h-.78;y+=.76)real.bar(F,s,.468,y,.721,.016,.016,0x807e74)
   if(i===n)break
   const x=s+bay*.5
   for(let l=0;l<3;l++){
    const y=f+l*4.1
    real.bar(F,x,.035,y,bay-.71,.8,.14,0x302f30)
    real.bar(F,x,.09,y+2.61,bay-.7,.078,.15,0x20262b)
    real.bar(F,x,.11,y+.8,.084,3.31,.18,0x24292c)
   }
   real.bar(F,x,.37,f-2.47,bay*.55,1.76,.13,0x283137)
   real.bar(F,x,.46,f-2.47,.071,1.76,.065,0x696b6a)
   real.bar(F,x,.46,f-1.36,bay*.55,.07,.065,0x696b6a)
  }
  real.curtain(F,-L+.36,L-.36,[[f+.81,f+4.1,0],[f+4.9,f+8.2,0],[f+9,h-.77,0]],{o:.059,pitch:bay/2,floors:[f,f+4.1,f+8.2],frame:0x272b30,shade:.63})
 }
 // 여섯 기둥 현관의 줄눈과 천장
 for(let i=0;i<6;i++){
  const s=(i/5-.5)*(2*W-1.03)
  for(let r=0;r<16;r++)k.box(7,s,-.64,f+.73*r,1.04,.718,1.04,r%3===0?0xbfbdb4:stone)
  k.box(7,s,-.64,f,1.058,.25,1.058,0x999589)
  if(i<5)k.box(7,s+(2*W-1.03)/10,-3.23,f+11.59,.47,.1,.47,0x706c5f,pole)
 }
 const soffit=f+11.63
 k.mass(k.rect(7,-W-.1,W+.1,.06,-7.45),soffit,14.16,'granite/blank',{cope:null,soffit:0xb0ada3,autoRoof:false})
 k.pediment(7,-W-.15,W+.15,14.16,2.7,7.6,-3.65,stone)
 for(const sign of [-1,1]){
  k.brace(7,0,16.9,sign*(W+.25),14.16,.15,.14,trim)
  // 석축 바깥으로 반원 아치의 돌 테두리와 물린 어두운 문을 붙인다.
  const arch=(u,h)=>{const [x,z]=e.at(sign*(W+.09),-3.75+u);return [x,k.y0+f+h,z]}
  k.box(7,sign*(W+.015),-3.75,f-3.52,.082,2.09,2.4,0x26282a)
  for(const u of [-1.23,1.23])beam(arch(u,-3.52),arch(u,-1.42),.19,stone)
  for(let i=0;i<20;i++){
   const a=Math.PI*i/20,b=Math.PI*(i+1)/20
   beam(arch(1.23*Math.cos(a),-1.42+1.23*Math.sin(a)),arch(1.23*Math.cos(b),-1.42+1.23*Math.sin(b)),.19,stone)
   const h=1.22*Math.sqrt(1-((i-9.5)/10)**2)
   k.box(7,sign*(W+.015),-3.75+(i-9.5)*.12,f-1.44,.081,h,.121,0x26282a)
  }
  const s=sign*(W-.1),P=(o,y)=>{const [x,z]=e.at(s,o);return [x,k.y0+y,z]}
  for(let i=0;i<21;i++)k.box(7,s,.33+(i+.5)*.355,f-4.3,.46,4.44-i*.15,.36,0xaca99f)
  beam(P(.17,f+.35),P(7.86,f-2.89),.19,stone,.49)
  const [x,z]=e.at(sign*(W+1.15),7.32),low=level(x,z)-k.y0
  k.part(x,z,low,1.46,.82,1.46,stone,e.r)
  k.part(x,z,low+.82,1.28,.54,1.28,0x544d43,0,pole)
  k.part(x,z,low+1.34,.82,.44,.82,0x45542a,0,ball)
  const [a,b]=e.at(sign*12,8.4)
  k.part(a,b,level(a,b)-k.y0,.108,16.7,.108,0xc2c4c2,0,pole)
 }
 // 박공의 오엽 교표. 작게 보이는 세부 문양은 생략한다.
 for(let i=0;i<5;i++){
  const a=i*Math.PI*.4
  k.box(7,.32*Math.sin(a),.206,14.39+.32*Math.cos(a),.24,.235,.055,0x3a4040,ball)
 }
 k.box(7,0,.245,14.39,.18,.18,.055,0x797a72,ball)
 k.open(k.rect(7,-W,W,.4,-6.89))
 for(const s of [-5.6,0,5.6])k.door(7,s,-6.83,{w:2.8,h:2.84,y:f,canopy:0,known:true,main:s===0,path:0})
 k.door(2,0,0,{main:false,canopy:2.4});k.door(16,0,0,{main:false})
 // 본채와 양 날개의 지붕마루
 for(const [a,b,o,w] of [[-42.65,3.5,-10.6,18.38],[3.5,36.4,-14.3,15.1]]){
  const roof=k.rect(7,a,b,o,o-w)
  k.pediment(1,-w/2,w/2,h+.04,1.61,b-a,-(b-a)/2,0x485149,roof)
  k.box(7,(a+b)/2,o-w/2,h+1.61,b-a,.18,.29,0x333937)
 }
 k.pediment(7,26.4,35.6,h+.05,1.4,22.4,-18.3,0x485149)
 const [x,z]=e.at(0,-19.8),rad=10.98
 k.drum([x,z],rad,rad,h,17.84,'smoke/cw/3.8',{sides:64,cope:null})
 for(const y of [15.2,16.5,17.71])k.part(x,z,y,22.19,.13,22.19,trim,0,pole)
 for(let i=0;i<56;i++){
  const a=2*Math.PI*i/56
  k.part(x+rad*Math.cos(a),z+rad*Math.sin(a),14,.092,3.93,.092,0x454949,a)
 }
 const profile=Array.from({length:19},(_,i)=>{const a=i*Math.PI/36;return new T.Vector2(11.56*Math.cos(a),4.53*Math.sin(a))})
 const dome=real.add(new T.Mesh(new T.LatheGeometry(profile,72),plain(0x758778,.62,.29)))
 dome.position.set(x,k.y0+17.83,z);dome.castShadow=dome.receiveShadow=true
 for(let i=0;i<28;i++){
  const a=2*Math.PI*i/28,v=p=>[x+p.x*Math.cos(a),k.y0+17.87+p.y,z+p.x*Math.sin(a)]
  for(let j=1;j<profile.length;j++)beam(v(profile[j-1]),v(profile[j]),.063,0x56665b)
 }
 k.drum([x,z],.38,.38,22.28,22.49,'metal/blank',{cope:null,sides:12})
 seed=saved
 // 정면 계단 양옆은 잔디 사면을 남기고 낮은 관목만 모아 심는다.
 const slope=k.rect(7,-29,29,67,5)
 land.extra.push(()=>land.paved.push((x,z)=>inside(slope,x,z)))
 for(const side of [-1,1])for(let n=0;n<9;n++)boxwood(k,7,side*(14+n*1.4),6.1+.4*Math.sin(n),.81+n%3*.12,1.64)
}
// 봉사관·진리관: 주황 벽돌 생활관, 청록 유리 계단실, 흰 발코니 모서리, 짙은 모임지붕
const dorm=(k,h,bay,name,num)=>{k.mass(k.p,0,h,{all:'orange/dorm/3.2'},{cope:null,eave:.8,eaveColor:0x6a4d42,thick:.45,roof:GREENROOF});tiledRim(k,h);const L=E(k,bay);strip(k,bay,-L*.25,L*.1,0,h,'aqua/cw/3.2',.5);if(num)k.sign(bay,L-2.4,.3,h-1.6,num,1.3,'#f1e8dc');k.porch(bay,-L*.07,0,{w:7,d:3.6,h:3,color:WHITE,round:true,text:name})}
designs[47]=k=>{dorm(k,19.6,7,'봉사관','502');const L=E(k,0);for(let f=1;f<6;f++)for(const j of [0]){k.box(j,-L+1.6,.7,f*3.2,3.4,1,1.5,WHITE)}k.columns(0,[-L+.4,-L+3],1.2,0,19,.4,WHITE);k.door(7,-E(k,7)*.07,.5,{w:3.2,canopy:0,known:true,path:5})}
designs[73]=k=>{
 // 501동(네이버 2026-06, 카카오 2025-10): 서쪽 동은 6층, 뒤쪽 동은 한 층 낮다. 붉은 기와 처마, 끝벽의 녹색 유리 줄
 const p=k.p,W=[p[0],p[1],p[2],p[9]],R=p.slice(3,9),H=19.8,CREAM=0xe6dfcf,GREEN=0x4f8d7f
 const opt={cope:null,eave:.8,eaveColor:0xd8cfbd,thick:.45,roof:GREENROOF,autoRoof:false}
 k.mass(W,0,H,{all:'orange/dorm/3.2',1:'orange/blank',3:'orange/blank'},opt);k.mass(R,0,16.6,{all:'orange/dorm/3.2'},opt)
 for(const [q,h,up] of [[W,H,2.1],[R,16.6,1.6]])tiledRim({p:q,y0:k.y0,id:k.id,edge:i=>k.edge(i,q)},h,.95,2.6,up)
 const box=(j,s,o,y,w,h,d,c)=>k.box(j,s,o,y,w,h,d,c,cube,W),e=j=>k.edge(j,W).L/2
 const pane=(j,s,y,w,h,n)=>{box(j,s,.05,y,w,h,.08,WHITE);for(let i=0;i<n;i++)k.box(j,s+((i+.5)/n-.5)*(w-.1),.1,y+.07,(w-.1)/n-.05,h-.14,.05,0x4e6168,glassBox,W)}
 // 남쪽 끝벽
 box(1,0,.1,3.1,2*e(1),.35,.25,CREAM);box(1,0,.08,16.1,2*e(1),.2,.2,CREAM)
 for(const s of [-e(1)+.4,0,e(1)-.4])box(1,s,.12,0,.55,3.2,.3,CREAM)
 for(const s of [-3.8,3.8])pane(1,s,1.1,1.7,1.4,2);for(const s of [-5.6,5.6])box(1,s,.1,3.5,.3,12.5,.2,0x9aa3a0)
 glazing(k,1,-.75,.75,[[3.5,H-.6,0]],.2,GREEN,.75,1.05,W);k.sign(1,-e(1)+1.7,.14,17.3,'501',1.25,'#f1e8dc',W)
 // 북쪽 끝벽: 맨 위층 띠창, 큰 녹색 유리, 서쪽 모서리의 층별 빈칸과 흰 기둥
 for(let i=0;i<5;i++)pane(3,-6+i*2.2,17.2,1.8,1.2,3);box(3,0,.1,3.1,2*e(3),.35,.25,CREAM)
 glazing(k,3,.8,4.4,[[3.6,15.6,0]],.2,GREEN,.9,1.05,W)
 for(let f=1;f<5;f++)for(const s of [-5.6,-2.2])pane(3,s,f*3.2+1,2.4,1.4,3)
 box(3,e(3)-1.4,.06,3.4,1.9,12.6,.08,0x4a3a35);for(let f=1;f<=5;f++)box(3,e(3)-1.4,.3,f*3.2,2.4,.45,.6,CREAM);k.box(3,e(3)-.3,.35,0,.7,16.2,.7,CREAM,pole,W);k.sign(3,e(3)-2.2,.14,17.9,'501',1.25,'#f1e8dc',W)
 // 서쪽 벽의 북쪽 모서리 유리 줄
 glazing(k,0,-e(0)+.5,-e(0)+2.3,[[1,H-.7,0]],.3,GREEN,.9,1.05)
 const s=-E(k,0)*.07;k.porch(0,s,0,{w:7,d:3.6,h:3,color:WHITE,round:true,text:'진리관'});k.door(0,s,.5,{w:3.2,canopy:0,known:true,path:5});k.enter(0,s,.5,{known:true,path:5,approach:11})
}
designs[48]=k=>{
 const j=2,W=E(k,j)
 k.mass(k.p,0,7.8,{all:'brick/pair/3.8',2:'brick/blank'},{cope:0xcac7bf})
 k.mass(k.rect(j,.42,W,.12,-12),0,10.92,'brick/blank',{cope:0xd7d7d1})
 for(const [s,y] of [[1.27,1.1],[3.82,1.1],[1.27,4.58],[3.82,4.58],[3.82,8]]){
 k.box(j,s,.21,y,1.54,1.87,.18,WHITE)
 k.box(j,s,.32,y+.07,1.35,1.66,.09,0x515e65,glassBox)
 k.box(j,s,.39,y,.059,1.78,.07,WHITE)
 k.box(j,s,.39,y+1.3,1.4,.068,.07,WHITE)
 k.box(j,s,.36,y-.04,1.63,.13,.44,WHITE)
 if(y<2)k.fins(j,s-.68,s+.68,13,y,1.8,.026,.05,.44,0xa4a49d)
 }
 k.box(j,-4.21,1.05,3.32,5.71,.22,2.32,WHITE)
 k.box(j,-4.21,1.77,3.6,5.87,.84,.48,0xa1433e)
 k.sign(j,-4.21,2.04,4,'사과연구센터',.38,'#f8f1de')
 k.sign(j,6.46,.23,9.4,'사과연구센터',.41,'#fffefa',k.p,3.31)
 k.door(j,-4.21,0,{w:3.32,h:2.75,canopy:0,path:4})
}
// 사회과학대학: 밝은 콘크리트 5층, 옥상 가까이 파란 유리
designs[49]=k=>{k.mass(k.p,0,20.5,{all:'cream/wide/4',5:'plum/sparse/4',9:'plum/sparse/4',3:'plum/sparse/4',7:'plum/sparse/4'},{cope:0x6a524c});for(const j of [2,6,0,4,8])piers(k,j,6.4,1.5,.6,20.8,0x5f4a45);strip(k,6,8,22,0,22,'teal/cw/4',.7);k.box(6,15,5.8,3.6,14.4,.9,.2,0x9b4743);k.porch(6,15,.6,{w:14,d:5,h:3.6,color:0xae8872,n:4});k.door(6,15,.7,{w:7,h:3,canopy:0,path:9});k.door(2,0,0,{main:false,w:4.4,canopy:2.6});
 k.box(6,15,5.96,3.55,14.34,1.29,.33,0x974442)
 k.sign(6,15,6.15,4.39,'사 회 과 학 대 학',.61,'#f8ede0',k.p,6.65)
 k.sign(6,15,6.15,3.91,'College of Social Sciences',.32,'#fbf0df',k.p,5.54)
 for(let z=1;z<5.55;z+=.5)k.box(6,15,z,3.52,13.94,.08,.04,0x917557)
;
 for(let y=3.6;y<20;y+=4)k.box(2,0,.28,y,E(k,2)*2,.48,.62,0xc8ae94)
}
// 생물학관: 짙은 벽돌 4층, 가운데 6층 탑, 아치 달린 벽돌 현관과 부채꼴 돌계단
designs[50]=k=>{
 const N=E(k,3);k.mass(k.p,0,15.2,{all:'brick/wide/3.7',0:'brick/blank',2:'brick/blank'},{cope:0x8f7b70});k.mass(k.rect(3,2,10,2,-6),0,21.5,{all:'brick/blank',0:'brick/pair/3.7'},{cope:0x8f7b70});pipes(k,3,[-22,-8,18,30],15,0xd9dbd8)
 // 동쪽 끝 계단탑(카카오 2025-10, 네이버 2025-06): 본체보다 높은 회색 틀과 동쪽을 향한 청록 유리
 {const M=E(k,2);k.mass(k.rect(2,M-5.4,M,3.4,-1),0,17.6,'metal/blank',{cope:0xc9ced0});glazing(k,2,M-4.95,M-.8,[[.5,17,0]],3.5,0x5f8f8c,1.05,.7)}
 const q=k.rect(3,-2,14,0,-5),y=stoneFlight(k,0,q,15,6.42,6,.4,.14)
 k.deck(k.rect(3,-1.54,13.54,6.43,1.88),y)
 k.columns(3,[.65,11.35],5.57,0,y+3.56,1.04,0x783931,false)
 k.box(3,6,4.06,y+3.23,11.87,.73,4.57,0x783931)
 k.box(3,6,6.36,y+3.48,10.48,.13,.14,0xede6d7)
 for(const side of [-1,1]){
  k.box(3,6+side*5.24,6.16,y,.14,3.12,.18,0xefe5d7)
  k.brace(3,6+side*5.24,y+3.12,6+side*4.82,y+3.53,6.23,.15,WHITE)
 }
 glazing(k,3,2.2,9.8,[[y+.06,y+3.18,0]],2.13,NAVY)
 k.door(3,6,2.24,{w:5,h:2.9,y,canopy:0,known:true,path:0})
 courtPaving(k,3,k.p,-4,16,8.85,17.5,'diamond',.12);k.sign(3,-N+4,.2,14,'217',1.3,'#eadfd4');
 // 남쪽 현관(네이버 2025-06): 아치 세 칸을 낸 벽돌 포치와 돌계단
 {const q=k.rect(1,-6.4,6.4,0,-3),y=stoneFlight(k,0,q,13,4.6,4,.4,.15);k.deck(k.rect(1,-6.4,6.4,4.6,-.2),y,0xcfcac0)
 k.arcade(1,-6.2,6.2,3,y+4.4,.6,4,0xb47f72,{pier:1,flat:.4,head:1.1});k.mass(k.rect(1,-6.4,6.4,4.3,-.2),y+4.3,y+6.2,'brick/blank',{cope:null,autoRoof:false});k.box(1,0,2.15,y+6.2,13.2,.35,4.7,0xf1ebe0)
 k.open(k.rect(1,-6.2,6.2,4.7,.1));k.door(1,0,.1,{w:4,y,canopy:0,main:false,known:true})}
}
designs[51]=k=>{k.mass(k.p,0,19.6,{all:'brick/wide/3.8',6:'brick/bays/3.8'},{cope:0xd1b8aa});for(const j of [0,3,5]){const L=E(k,j);strip(k,j,-L*.3,L*.1,3.9,19.6,'azure/cw/3.8',.4)}k.porch(3,0,0,{w:11,d:5,h:3.5,color:WHITE,n:4,text:'생활과학대학'});k.door(3,0,0,{w:5,canopy:0,path:7});k.door(1,0,0,{main:false,canopy:0,y:.45});k.box(1,0,1.27,3.54,5,.82,2.64,WHITE);k.deck(k.rect(1,-2.5,2.5,1.2,-.1),.45);k.stairs(1,-2.5,2.5,1.2,3)
 // 벽돌 기둥 사이 창 아래의 흰 판(카카오 2025-10, 네이버 2025-06)
 for(const j of [1,3,5,7]){const L=E(k,j);for(let f=0;f<3;f++)k.box(j,0,.04,f*3.8+(f?-.55:0),2*L-.5,f?1.25:.8,.1,0xf4f3ee);piers(k,j,4.4,.85,.22,19.6,0xdfbdb1)}
}
designs[52]=k=>{k.mass(k.p,0,23.4,{all:[[3.9,'wtile/wide/3.9'],[23.4,'brick/wide/3.9']],3:'brick/blank',6:'brick/blank',0:'brick/sparse/3.9'},{cope:0xcfc4b8});for(const j of [1,7])for(let f=1;f<6;f++)k.box(j,0,.08,f*3.9+.05,E(k,j)*2,.7,.22,0x96503f);k.crown(k.rect(7,-12,4,-3,-12),23.4,3,.3,0x4f6a62,6);k.porch(1,0,0,{w:10,d:4.5,h:3.4,color:0xdadbd6,text:'수의과대학'});k.door(1,0,0,{w:4.6,canopy:0,path:6});k.door(7,0,0,{main:false});
 const w=E(k,3),step=w*2/7
 for(let i=0;i<7;i++){
 const s=-w+step*(i+.5)
 k.box(3,s,.16,.05,step-.45,5.02,.32,0xedece7)
 k.box(3,s-step/2,.16,0,.47,7.7,.43,0x924d41)
 for(let f=0;f<6;f++){
  const y=.87+f*3.9
  glazing(k,3,s-step*.39,s+step*.39,[[y,y+1.89,0]],.36,0x554c48,1.48,.77)
  k.box(3,s,.34,y-.1,step*.81,.12,.38,0xc6b5a2)
 }
 }
 for(const [i,t] of [...'수의과대학'].entries())k.sign(1,-E(k,1)+2,.21,17-i*1.35,t,1.1,'#f5e7d5')
}
// 부속동물병원: 주황 벽돌 2층, 비스듬히 솟은 벽과 흰 격자 현관
designs[53]=k=>{
 const L=E(k,17);k.mass(k.p,0,8.4,{all:'orange/wide/4'},{cope:0xd7c3b2});k.mass(k.rect(17,-L+.2,L*.35,2.2,-5),0,[8.6,12,12,8.6],'orange/blank',{roof:0xb0a49a});/* 현관은 옆 건물과 겹치지 않는 남쪽에 둔다(위치 추정) */k.box(17,6.4,3.6,0,8.4,4.8,3,0xd9d5ca);k.box(17,6.4,5.12,.2,5.6,3.4,.1,0x2e3436,glassBox);bands(k,17,2.2,10.4,1.2,4.8,1.2,5.25,0xc7c2b6,.05);k.door(17,6.4,5.1,{w:4.6,h:2.9,canopy:0,known:true,path:7,steps:true})
 k.sign(17,-L*.45,2.4,8.6,'Veterinary Medical Teaching Hospital',1.8,'#f0e2c8');for(let y=1;y<8;y+=1.4)k.box(17,L*.35,2.3,y,.9,.5,.2,0xe9e2d5);k.door(0,0,0,{main:false})
}
// 어린이집 206동(카카오 2025-09, 네이버 2025-06): 회색 돌 1층, 적벽돌 두 층, 붉은 처마띠, 남동쪽 단층 별동
designs[54]=k=>{
 const F=3.6,H=11.2,RED=0xb5303a,p=k.p,cut=k.edge(5).at(.6)
 const main=[p[0],p[1],p[2],p[3],cut,p[6],p[7]],low=[p[3],p[4],p[5],cut]
 k.mass(main,0,H,{all:[[F,'granite/blank'],[H,'terra/blank']]},{cope:RED,roof:0x9a9c98,autoRoof:false})
 k.mass(low,0,4.7,{all:'taupe/blank'},{cope:RED,roof:0x5f9168,autoRoof:false})
 const up=(j,ss,w,n)=>{for(const y of [F+1,2*F+1.05])for(const s of ss)paneWindow(k,j,s,y,w,1.5,n)}
 // 놀이터 쪽: 남서 끝에 붉은 창틀과 노란 창틀, 건물 번호
 up(1,[-4.2,.4,8.2],2.7,3);up(1,[4.4],1.2,1);up(1,[-8.9],1.9,2)
 for(const [y,c] of [[F+1,0xe8bf2c],[2*F+1.05,0xc63a3a]]){for(const d of [-1.2,1.2])k.box(1,-8.9+d,.16,y-.3,.34,2.1,.36,c);for(const d of [-.3,1.5])k.box(1,-8.9,.16,y+d,2.74,.34,.36,c)}
 k.sign(1,-8.9,.14,H-1.35,'206',1,'#e9e7e1')
 for(const s of [-9,-5,-1,3,7])paneWindow(k,1,s,.9,2,1.9,2)
 // 안쪽 날개: 검은 유리와 붉은 현관
 glazing(k,2,-3.6,3.6,[[F+.5,2*F-.1,2],[2*F+.3,H-.9,2]],.12,0x3b4448,1.2,.7)
 k.box(2,0,1.5,3,9,.95,3,RED);k.sign(2,0,3.05,3.18,'경북대학교어린이집',.5,'#f6f1e8')
 k.door(2,0,0,{w:3.4,canopy:0,known:true,path:6})
 // 큰길 쪽: 양 끝 회색 금속판, 두 줄 창, 1층 띠창
 {const e=E(k,7);for(const d of [-1,1])strip(k,7,d<0?-e:e-4.2,d<0?-e+4.2:e,F,H-.3,'metal/blank',.08)
 up(7,[-10.8,-6.4,-2,2.4,6.8,11.2],1.9,2);glazing(k,7,-e+1,e-1,[[1.5,3.1,0]],.1,0x555d60,1.5,.75);for(const s of [-8.6,-.2,9])k.box(7,s,.12,.4,.13,H-.7,.13,0xd8d6d0)}
 up(0,[0],2.2,2);strip(k,0,-5.4,-2.6,F,H-.3,'metal/blank',.08)
 up(6,[-7,-2.4,2.4,7],2,2);for(const s of [-7,-2.4,2.4,7])paneWindow(k,6,s,.9,2,1.8,2)
 // 별동: 빨강·초록·파랑·노랑 판과 옥상 놀이터 난간
 for(const [j,n] of [[3,4],[4,6]]){const e=E(k,j);for(let i=0;i<n;i++)k.box(j,-e+(i+.5)*2*e/n,.07,.1,2*e/n-.04,2.5,.14,[0xc8373c,0x3f9357,0x3566ad,0xe9b92f][i%4]);for(let i=0;i<n;i+=2)paneWindow(k,j,-e+(i+.5)*2*e/n,1,1.1,1.2,1,.14)}
 for(const j of [0,1])k.box(j,0,-.35,4.7,2*E(k,j,low),1.1,.06,0xd6e0dc,glassBox,low)
 solarRows(k,7,5.5,-2.2,H+.25,18,4)
}
// 어학교육원: 연분홍 화강석, 파란 띠창과 얇은 처마, 왼쪽의 창 없는 낮은 강당
designs[55]=k=>{
 const W=E(k,0);k.mass(k.rect(0,-W+17,W,0,-E(k,1)*2),0,21,{all:'pink/ribbon/3.9',0:[[4.4,'granite/wide/4.4'],[21,'skyw/cwband/4.1']],1:'granite/ribbon/4',3:'granite/pair/4'},{cope:0xcfc3bb});k.mass(k.rect(0,-W,-W+17.2,1.6,-E(k,1)*2),0,8,'granite/blank',{cope:0xc9bdb4});k.mass(k.rect(0,-W+13,-W+21,1,-10),0,24,'granite/blank',{cope:0xcfc3bb})
 const r=k.rect(0,-W+20,W+1.6,3.2,-E(k,1)*2);k.mass(r,22.4,22.9,'paint/blank',{cope:null,soffit:0xe4e5e2});piers(k,0,60,.8,.6,22.4,0xd8d2ca);k.columns(0,[-W+23,-W+31,-W+39,-W+47].filter(s=>s<W-1),2.2,0,22.4,.5,0xdcdedb,false)
 k.box(0,-W+18.6,3,3.4,14,.9,5.6,0xd8cfc6);k.columns(0,[-W+12.4,-W+24.8],5.2,0,3.4,.6,0xcfc3bb,false);k.door(0,-W+18.6,1,{w:5.4,h:3,canopy:0,known:true,path:8});k.door(0,W-12,0,{w:5,canopy:2.4,main:false});k.sign(0,-W+18.6,5.9,3.85,'외국어교육관',1,'#7b3f45')
}
// 연구실안전관리센터 405동(네이버 2025-06): 흰 타일 상자를 붙인 2층 벽돌동과 낮은 흰 동쪽 부속. 정면은 남쪽
designs[56]=k=>{
 const W=E(k,1),D0=E(k,0),main=k.rect(1,-W,W-3.8,0,-9.7),low=k.rect(1,W-3.8,W,0,-9.7),wall=0xe9e8e2
 k.mass(main,0,8.2,{all:'brick/pair/4.1',0:'brick/blank'},{cope:wall});k.mass(low,0,5.7,'white/blank',{cope:wall})
 const Z=-W-0
 for(const y of [3.6,7.2])k.box(1,-1.9,.09,y,2*W-3.8,y>7?1:.55,.2,wall)
 k.mass(k.rect(1,Z+4,Z+9.5,.9,-.1),0,8.5,'wtile/blank',{cope:null,autoRoof:false})
 for(const s of [Z+5.3,Z+8.1]){k.box(1,s,.93,5.7,1.5,1.1,.08,0x4e6168,glassBox);k.brace(1,s-.7,5.75,s+.7,6.75,1,.16,wall)}
 k.box(1,Z+5.8,.94,0,1.8,2.1,.08,0xd5d3cb)
 k.box(1,Z+6.6,1.35,3.2,6,.18,1,0xe4e3de)
 for(const s of [Z+1,Z+2.95])paneWindow(k,1,s,5,1.3,1.1,2);paneWindow(k,1,Z+10.9,4.9,1.7,1.2,2)
 k.box(1,Z+2,.08,0,3.2,3.5,.14,0x2c3a8c);paneWindow(k,1,Z+2.2,1,1.7,1.4,2,.16)
 k.sign(1,Z+10.8,.24,7.7,'405',.8,'#8f9594')
 k.box(1,W-1.9,.06,3.7,2.7,1.5,.1,0x74483d);k.box(1,W-2.4,.3,1.5,2.4,1.5,.3,0x2f6fb0);k.box(1,W-2.4,.46,1.65,2.1,1.2,.03,0x22282c)
 k.box(1,W-2.4,.7,3.25,4.6,.16,1.3,0xd6d3ca);k.sign(1,W-2.4,1.4,3.72,'KNU 연구실안전관리센터',.42,'#a92f35')
 // 서쪽 벽의 파란 타일과 흰 창
 k.box(0,0,.08,0,2*D0-1.4,3.6,.14,0x2a62ae);paneWindow(k,0,0,1.2,5,1.3,4,.16)
 k.box(3,W-3,-1.2,8.2,1,2.6,1,0x85594f)
 k.door(1,Z+10.4,0,{w:1.5,h:2.6,canopy:0,known:true,path:4,approach:14});k.door(3,0,0,{w:1.8,canopy:1,main:false})
}
designs[57]=k=>{
 k.mass(k.p,0,3.68,{all:'russet/hall/3.65',1:'russet/blank'},{cope:null,eave:1.18,eaveColor:0xe0e3de,thick:.48})
 const L=k.edge(1).L/2
 for(const s of [-L+3,4]){
  k.box(1,s,.06,0,3.3,2.88,.14,0x9aa5a9)
  for(let i=0;i<21;i++)k.box(1,s,.15,.12+i*.13,3.26,.035,.07,0xd0d4d3)
 }
 for(const s of [-8,-4,8,11.6,15.2]){
  k.box(1,s,.05,1.65,2.12,1.24,.12,0x293a3a,glassBox)
  k.fins(1,s-.97,s+.97,11,1.64,1.26,.03,.04,.14,0x343637)
 }
 k.fins(1,-L+.7,L-.7,9,3,.33, .22,1.19,.57,0xbfc4c0)
 k.door(1,.35,0,{w:1.25,h:2.7,canopy:0,known:true,path:2.4})
 k.sign(1,-2,.13,1.5,'105',.49)
}
// 예술대학: 붉은 벽돌 3층에 흰 띠, 가운데 날개
designs[58]=k=>{k.mass(k.p,0,13,{all:[[8.4,'white/ribbon/4.1'],[13,'brick/pair/4.3']],9:'brick/blank',3:'brick/blank',6:'brick/blank'},{cope:0xcfc4b8});for(const j of [4,5,2,7])bands(k,j,-E(k,j),E(k,j),8.5,8.5,1,.5,WHITE,.6);{
  // 큰길 쪽 계단탑과 북쪽 공연동(네이버 2026-04, 항공사진): 창이 작은 벽돌 탑, 세로 유리띠, 파란 지붕
  const U=E(k,1);k.mass(k.rect(1,-U,U-1,2.6,-6),0,15.6,'brick/blank',{cope:0xe6e2da});for(let f=0;f<4;f++)paneWindow(k,1,-1.4,1.6+f*3.5,1.1,1.2,1,2.62);glazing(k,1,1.6,2.9,[[1,14.6,0]],2.66,WHITE,1.2,.8)
  const t=k.rect(9,-E(k,9)+.5,E(k,9)-.5,-.5,-20);k.mass(t,13,13.7,'paint/blank',{cope:WHITE,roof:0x3f78b4})
  solarRows(k,4,0,-2,13.6,30,6);solarRows(k,5,4,-2,13.6,28,5)
 }k.porch(5,-E(k,5)+9,0,{w:13,d:5,h:3.5,color:0xe0ddd3,n:4,text:'예술대학'});k.door(5,-E(k,5)+9,0,{w:6,canopy:0,path:8});k.door(8,0,0,{main:false})
 for(const y of [1.3,5.2,9.6])paneWindow(k,6,-1.6,y,1.2,1.5,1);k.box(6,-1.6,.05,2.9,1.2,2.2,.1,0xe9e6de)
}
designs[59]=k=>{const L=E(k,0)
 k.mass(k.notch(0,-L+1.36,L-2.35,5.15),0,3.84,'terra/blank',{cope:null})
 k.mass(k.p,3.84,15.4,{all:'terra/pair/3.8',0:'terra/wide/3.8',2:'terra/blank'},{cope:0xd1b8aa,soffit:0xa6a6a1})
 k.open(k.rect(0,-L+1.45,L-2.44,.21,-5.03))
 k.columns(0,[-9.96,-3.66,2.64,8.96],-.41,0,3.89,.54,0xb5afa7,false)
 k.box(0,-.48,.09,3.51,2*L-.6,.48,.78,0xd3c7b9)
 courtPaving(k,0,k.p,-L+1.4,L-2.4,-5.1,8.5,false)
 const approach=k.rect(0,-L-2,L,16,.1)
 land.paved.push((x,z)=>inside(approach,x,z));for(const j of [1,3])bands(k,j,-E(k,j),E(k,j),4,15.2,3.8,.18,0xc9a998,.22);k.mass(k.rect(1,-E(k,1),-E(k,1)+7,2.4,-1),0,17,{all:'terra/blank',0:'terra/slit/3.8'},{cope:0xd1b8aa});k.porch(3,0,0,{w:9,d:4,h:3.4,color:0xd8d3ca,text:'우당교육관'});k.door(3,0,0,{w:4.4,canopy:0,path:6});k.door(1,8,0,{main:false})
 // 걷기 시작점이 맞은편 구조물에 막히지 않게 가까이 둔다
 k.enter(3,0,0,{path:6,approach:13})
}
// 융합교육정보관(301): 테라코타 저층부 위에 흰 격자 7층, 북서쪽 유리 틈
designs[60]=k=>{
 const W=E(k,2),V=E(k,3);k.mass(k.p,0,9.2,{all:'orange/blank',2:'orange/blank',3:'orange/blank',4:'orange/blank'},{cope:0xd9b9a2});const t=k.rect(2,-W+1,W-2,-4,-26);k.mass(t,9.2,36,{all:'wtile/wide/3.8',1:'orange/blank'},{cope:WHITE})
 for(const j of [0,2]){const L=E(k,j,t),n=Math.round(L*2/3.4);for(let i=0;i<=n;i++)k.box(j,-L+.3+(L*2-.6)*i/n,.25,9.2,i%2?.35:.9,26.8,.6,i%2?0xc5ccd0:WHITE,cube,t);strip(k,j,-L+22,-L+27,9.2,37.4,'azure/cw/3.8',.8,t)}
 glazing(k,2,-W+2,W-6,[[4.3,8.58,2]],.16,0x6d7074,1.42)
 k.fins(2,-W+2,W-6,19,4.3,4.3,.16,.71,.42,0x997769)
 k.box(2,0,.43,8.58,2*W+.7,.55,1.12,0xc59172)
 k.box(2,0,.42,3.72,2*W+.45,.58,1.08,0xc18b70)
 k.box(2,W-2,.1,-.5,4,4.2,.32,0x79372e)
 glazing(k,2,W-6,W-4,[[.18,3.65,2]],.14,NAVY)
 // 동쪽 정문(카카오 2025-10): 넓은 돌계단, 구리색 차양의 '사범대학', 위쪽 남색 창과 회색 세로판
 {const q=k.rect(3,-11,11,0,-4),y=stoneFlight(k,0,q,20,2.6,8,.38,.15);k.deck(k.rect(3,-10,10,2.6,-.2),y,0xd9d9d4)
 k.box(3,0,.12,y,20,3.2,.1,0x2a2f33,glassBox);k.box(3,0,1.5,y+3.25,21.5,1.4,3,0xe39a62);k.sign(3,2,3.05,y+4,'사범대학',1.1,'#ffffff')
 glazing(k,3,-10.5,10.5,[[y+4.9,9,0]],.1,NAVY,1.6,.6);k.fins(3,-10.5,10.5,8,y+4.9,8.9-y-4.9,.7,.6,.3,0xdce1e5)
 for(const d of [-9.6,0,9.6])for(const h of [.5,.95]){const P=(o,v)=>{const [x,z]=k.edge(3).at(d,o);return [x,k.y0+v,z]};beam(P(2.6,y+h),P(5.5,y-1.1+h),.06,STEEL)}
 k.door(3,0,.15,{w:7,h:3,y,canopy:0,known:true,path:10})}
 // 북쪽(네이버 2024-01): 좁은 세로창 두 층, 흰 가로띠, 어두운 벽돌 1층과 주차장 입구
 {const M=E(k,4);k.box(4,0,.05,-.6,2*M,4.1,.12,0xb0acb2);for(const y of [3.5,6.3])k.box(4,0,.12,y,2*M,.4,.3,WHITE);k.box(4,-20,.1,0,11,3.3,.12,0x1b1d20)
 for(let x=-M+1.6;x<M-1;x+=1.95)for(const y of [4.15,6.95])k.box(4,x,.08,y,.72,1.95,.1,0x3a4a70,glassBox,k.p,false)}
k.door(4,0,0,{w:4,canopy:2.4,main:false});k.sign(2,W-6,.3,7.6,'301',1.7,'#f1e6da')
}
// 인문대학: 2025년 공사 가림막 속. 옛 4층 모습으로 추정
// 인문대학(네이버 2021-01, 공사 전): 북쪽이 정면. 흰 4층, 둥근 홈이 난 처마띠, 원기둥 현관, 서쪽 끝 남색 유리 탑
// 2025년 거리 사진에는 비계와 가림막이 있어 공사 뒤 외벽은 미확인
designs[61]=k=>{
 const W=E(k,3),H=15.6
 k.mass(k.p,0,H,{all:'white/wide/3.8',0:'white/blank',2:'white/blank'},{cope:null})
 for(const j of [1,3]){piers(k,j,6.2,.5,.4,H-.6,0xe6e5df);for(let f=1;f<4;f++)k.box(j,0,.3,f*3.8-.15,2*W,.5,.6,0xecebe6)}
 k.mass(k.rect(3,-W-1.1,W+1.1,1.1,-25.4),H-.5,H+1,'paint/blank',{cope:0xdedcd4,soffit:0xd4d2ca})
 for(const j of [1,3])for(let i=0;i<34;i++)k.box(j,-W+1.2+i*(2*W-2.4)/33,1.14,H-.1,1.25,.7,.1,0xa9aaa6)
 // 서쪽 끝 유리 탑: 북쪽 모서리에 붙어 본체보다 높다
 {const M=E(k,0);k.mass(k.rect(0,-M+.2,-M+9,6.4,-.5),0,19.6,{all:'darkmetal/blank',0:'darkmetal/blank'},{cope:0x59646c})
 const t=k.rect(0,-M+.2,-M+9,6.4,-.5);for(let j=0;j<4;j++){const L=E(k,j,t);glazing(k,j,-L+.2,L-.2,[[.5,19.2,0]],.08,0x2c3c55,1.5,.95,t)}}
 const c=[-10.5,-6.3,-2.1,2.1,6.3,10.5];k.columns(3,c.map(v=>v*.62),4.2,0,4.1,.75,0xecebe6);k.box(3,0,2.4,4.1,16,1,5,0xecebe6);k.box(3,0,4.9,5.1,16,.8,.12,0xdcdad2)
 k.sign(3,0,5,4.35,'인문대학',.7,'#4b4f52')
 k.door(3,0,0,{w:6,h:3,canopy:0,path:8,known:true});k.door(1,0,0,{main:false})
}
// 인문한국진흥관: 흰 세로 루버와 금색 판, 왼쪽은 기둥 위, 큰 문틀 모양 유리 현관
designs[62]=k=>{
 const W=E(k,1);k.mass(k.pull(1,6),0,4.6,{all:'granite/wide/4.4'},{cope:null});k.mass(k.p,4.6,25,{all:'granite/pair/4',1:'skyw/bays/4'},{cope:0xd9dad5,soffit:0xd9dad5});const n=Math.round(W*2/1.7);for(let i=0;i<=n;i++){const s=-W+.2+(W*2-.4)*i/n;if(s>W*.32&&s<W*.86)continue;k.box(1,s,.45,4.6,.28,20.4,1,0xd8d9d6);if(i%2)k.box(1,s+.85,.12,8.8,1.2,3.8,.24,i<n*.35?0xd9dcdb:0xb9945c)}
 for(const y of [8.6,12.6,16.6,20.6])k.box(1,0,.3,y,W*2,.24,.7,0xe2e3df);k.mass(k.rect(1,-W*.42,-W*.42+4,2.2,.1),16,25.6,{all:'dark/blank',0:'smoke/cw/4'},{cope:0x33383b})
 const a=W*.32,b=W*.88;strip(k,1,a+1.2,b-1.2,0,20.5,'azure/cw/3.7',.2);k.mass(k.rect(1,a,b,4,0),20.4,22.6,'wtile/blank',{cope:WHITE,soffit:0xe4e5e2});for(const s of [a+.6,b-.6])k.box(1,s,2,9.4,1.2,11.2,4,0xdfe1de);k.mass(k.rect(1,a,b,4,0),9,10,'wtile/blank',{cope:null,soffit:0xe4e5e2})
 k.columns(1,[-W+2,-W*.7,-W*.42,-W*.14,W*.12],-1,0,4.7,.8,0xd3d5d0);k.open(k.rect(1,-W,W*.3,.4,-5.6),k.rect(1,a,b,4,-5.6));k.box(1,-W*.05,-5.6,2.4,W*.7,1.3,.2,0x2f6fb5);k.box(1,(a+b)/2,-2.9,3.2,b-a,1.4,6,0xdfe1de);k.door(1,(a+b)/2-2,-5.9,{w:8,h:3.1,canopy:0,known:true,path:10});k.mass(k.rect(1,(a+b)/2-10,(a+b)/2+8,-8,-22),25,29,'metal/blank');k.door(10,0,0,{main:false})
 // 옥상: 양 끝이 들린 넓은 지붕판 두 장(카카오 2025-10)
 {const P=(s,y)=>{const [x,z]=k.edge(1).at(s,-12);return [x,k.y0+y,z]};beam(P(9,31),P(18.8,29.4),.45,0x59626a,20);beam(P(19.4,29.4),P(29,31),.45,0x59626a,20)}
}
// 자연과학대학(209): 노란 벽을 나눈 흰 세로 기둥 4층, 동쪽 끝 유리 계단실, 차를 대는 현관
designs[63]=k=>{
 const W=E(k,1);k.mass(k.p,0,16.4,{all:'cyellow/blank',0:'white/blank',1:'sand/ribbon/4',5:'sand/ribbon/4'},{cope:null});for(const j of [1,5]){const L=E(k,j);for(let f=0;f<4;f++)k.box(j,0,.1,f*4+(f?-.1:0),L*2,f?1.3:.9,.3,0xe0c022);piers(k,j,4.4,.42,1,16.6,0xe9e6da)}
 for(const j of [0,1,2,4,5])k.box(j,0,.3,16,E(k,j)*2+.8,1.3,1.6,0xe3dcc6);{const V=E(k,4),o={cope:0xc8d2d6,autoRoof:false};k.mass(k.rect(4,-V,-V+6.6,3.4,-.2),0,18.2,'azure/cw/4',o);k.mass(k.rect(4,-V+6.6,-V+12,3.8,-.2),0,19.4,'darkmetal/blank',o);k.mass(k.rect(4,-V+12,V,3.4,-.2),0,18.2,'silver/blank',o);k.sign(4,-V+9.3,3.9,17.8,'209',1.2,'#eef0ee')
 for(let i=0;i<9;i++)k.box(4,-V+7+i*.58,3.84,3.6,.12,13,.08,0x50565a);k.box(4,-V+5,4.6,3.1,8,.25,2.6,WHITE)};k.porch(1,-W+13,0,{w:15,d:9,h:3.7,t:.8,color:0xe3dcc6,n:4,post:.6});k.door(1,-W+13,0,{w:6,h:3,canopy:0,known:true,path:9});k.door(5,0,0,{main:false});k.sign(1,W-3,1.2,16.6,'209',1.3,'#7e8a5a')
 const a=E(k,5)-5.6,annex=k.rect(5,a-4.6,a+.42,14.68,-.06)
 k.mass(annex,0,[3.61,4.01,4.01,3.61],'paint/blank',{cope:null,roof:0x426276,autoRoof:false})
 for(const j of [1,3]){
  for(const s of [-5.4,-1.8,1.8,5.4])glazing(k,j,s-1.12,s+1.12,[[.94,2.49,0]],.11,STEEL,.76,.69,annex)
  k.box(j,0,.06,j===1?3.88:3.48,15.15,.19,.36,0x395e76,cube,annex)
 }
 k.door(0,0,.06,{w:1.45,canopy:0,main:false},annex)
 // 단층 부속동의 바닥도 보행 충돌에 포함한다.
 for(let t=1.1;t<14.6;t+=1.26)for(const s of [a-3.42,a-1.01]){
  (k.posts??=[]).push([...k.edge(5).at(s,t),1.32])
 }
}
// 종합정보센터 116동(웹 전경, 카카오·네이버 근경): 흰 상자 옆에 검푸른 유리 계단실과 창이 작은 높은 탑이 붙는다. 8층은 사진 비례 추정
designs[64]=k=>{
 const H=25.4,q=k.pull(1,3.2)
 k.mass(q,0,H,{all:'wtile/ribbon/3.5',0:'wtile/blank',1:'wtile/blank',2:'wtile/blank'},{cope:WHITE})
 k.open(k.rect(1,-3.8,3.8,.3,-3.1))
 k.columns(1,[-3.63,-.72,3.47],-.32,0,8.34,.56,WHITE,false)
 for(const y of [3.73,7.95])k.box(1,0,-1.54,y,8.2,.68,3.54,WHITE)
 // 위층: 바깥쪽은 층마다 열린 발코니, 안쪽은 간판이 붙은 막힌 벽
 k.mass(k.rect(1,-1.7,4,0,-3.55),8.6,H,'wtile/blank',{cope:WHITE,autoRoof:false})
 for(let y=8.6;y<H;y+=3.36)k.box(1,-2.85,-1.75,y,2.3,.85,3.5,WHITE)
 k.box(1,-3.85,-.25,8.6,.36,H-8.6,.5,WHITE)
 k.sign(1,1.2,.08,H-1.7,'종합정보센터',.62,'#3d6a9c')
 // 동쪽 끝 탑: 층마다 좁은 가로창
 k.mass(k.rect(2,-.9,E(k,2),.5,-6.5),0,H+3.2,'paint/blank',{cope:0xd6d5cd,autoRoof:false})
 for(let i=0;i<7;i++){k.box(2,1.6,.54,2.2+i*3.5,1.5,.62,.1,0x4b5a62);k.box(2,1.6,.58,2.85+i*3.5,1.7,.1,.16,0xd9d8d0)}
 k.sign(2,2.4,.6,H+1.7,'116',1.05,'#f2f2ee');for(let i=0;i<4;i++)k.box(2,-.2+i*1.1,-3,H+3.2,.12,3,.12,0x8b9092)
 glazing(k,2,-4.93,-.95,Array.from({length:7},(_,i)=>[.3+i*3.6,.3+(i+1)*3.6-.05,2]),.16,NAVY,1.3,.62)
 k.door(1,1.25,-3.2,{w:3.4,h:3,canopy:0,main:false})
 const arch=Array.from({length:13},(_,n)=>[n*.28,2.83+.76*Math.sin(n*Math.PI/12)])
 k.profile(1,.03,3.24,[...arch,...arch.slice().reverse().map(([o,y])=>[o,y+.09])],0x258975)
 k.columns(1,[.1,3.2],3.21,0,2.89,.092,WHITE)
 // 서쪽 정면(카카오 2025-10): 큰 틀 안의 격자창 세 층, 오른쪽 두 줄 겹창, 왼쪽 열린 계단참, 둥근 녹색 차양
 k.box(0,-4,.05,5,12.2,12.8,.1,0x6d6a66)
 for(let f=0;f<3;f++){const y=5+f*4.25;k.box(0,-4,.25,y,12.2,1.15,.4,0xddd6ca);for(let i=0;i<10;i++)paneWindow(k,0,-9.4+i*1.2,y+1.35,1.02,2.3,2,.08)}
 for(let i=0;i<=10;i++)k.box(0,-10+i*1.2,.42,5,.13,12.8,.75,0xcfc8bc);k.box(0,-4,.4,17.7,12.4,.5,.8,WHITE)
 for(let f=0;f<4;f++){k.box(0,-12.6,.04,5+f*4.25,1.7,2.9,.1,0x34393c);for(const c of [3.7,6.9]){k.box(0,c,.03,5.3+f*4.25,2.4,2.4,.08,0xd4d7d6);paneWindow(k,0,c,5.5+f*4.25,1.9,1.9,2,.05)}}
 for(const c of [-8.4,-4.2,0])k.box(0,c,.04,20.2,3.5,2.3,.1,0x9fb3c1);for(const c of [-8.6,-5.4,-2.2,5,8.4])paneWindow(k,0,c,.5,2.6,3.2,2,.03)
 k.sign(0,-14.2,.1,22.6,'116',1.3,'#aab4b8')
 k.box(0,1.5,1.7,3,4.4,.22,3.4,0x3f9a90);k.box(0,1.5,1.7,3.2,3.2,.4,3.4,0x3f9a90);k.columns(0,[-.5,3.5],3.2,0,3,.12,WHITE,false)
 k.door(0,1.5,0,{w:3.4,canopy:0,path:5})
}
// 정보화본부(110): 붉은 벽돌에 좁은 창이 촘촘한 4층, 회색 석재 아치 현관, 오른쪽 벽돌 아치 날개
designs[65]=k=>{
 const W=E(k,1),V=E(k,0),m=k.pick(0,1,2,5).slice();k.mass(k.pick(0,1,2,5),0,13.4,{all:[[4.4,'wtile/bays/4.4'],[5.4,'granite/blank'],[13.4,'brick/bays/4']],0:'brick/blank',2:'brick/blank'},{cope:0x9c6a58})
 for(const j of [1,3]){const n=Math.round(E(k,j,m)*2/3.1);for(let f=0;f<1;f++)for(let i=0;i<n;i++)k.box(j,-E(k,j,m)+(i+.5)*E(k,j,m)*2/n,.05,9.7+f*4,2,.75,.18,0xdcd5c6,cube,m);piers(k,j,3.1,.4,.5,4.6,0xc4c3bb,0,m)}
 k.mass(k.pick(2,3,4,5),0,7.6,'brick/blank',{cope:0x9c6a58});const L=E(k,2);k.arcade(2,-L+.5,L-.5,3,6.4,.5,.3,0x8f5646,{pier:1.4,flat:.8,head:1.2})
 k.arcade(1,W-26,W-4,3,5.2,1.1,5.6,0xa9abad,{pier:1.5,flat:.35,head:1.1});k.box(1,W-15,2.9,4.6,22,.7,5.8,0xb2b4b5);for(const s of [W-25.4,W-4.6])k.box(1,s,2.8,0,1.1,4.7,5.4,0xa9abad);k.box(1,W-15,3,-.3,22,.42,6.4,0xbdbbb3);k.open(k.rect(1,W-26,W-4,6,.2));k.door(1,W-15,.1,{w:8,h:3.1,canopy:0,known:true,path:9});k.door(5,0,0,{main:false,w:4,canopy:2.4});k.sign(1,-W+5,.25,12.2,'110 정보화본부',1.6,'#f0e4d8')
 // 서쪽 끝면 파란 유리 탑(카카오 2025-10). 사진의 창은 세 줄이라 3층으로 낮췄다
 k.mass(k.rect(0,-7,5,1.8,-1),0,14.2,'azure/cw/3.7',{cope:0x9aa8b0})
}
// 제1과학관: 아래가 넓은 흰 세로 기둥, 가운데 한 아치로 선 콘크리트 현관과 반달 계단, 경사로
designs[66]=k=>{
 const W=E(k,3);k.mass(k.p,0,16.8,{all:'cream/wide/4.1',0:'cream/blank',1:'ltile/blank',2:'ltile/blank',4:'cream/blank'},{cope:0xe2dccd});for(const j of [3,9,8,6]){const L=E(k,j),n=Math.round(L*2/4.5);for(let i=0;i<=n;i++){const s=-L+.5+(L*2-1)*i/n;k.box(j,s,.45,0,.7,17.2,1.1,0xe6e0d2);k.box(j,s,.9,0,.8,5.6,1,0xe0dacb);k.box(j,s,.7,5.6,.74,4.4,.9,0xe3ddcf)}}
 k.arcade(3,-6.4,6.4,1,4.1,.7,3.6,0xb4ad9e,{pier:1.1,flat:.42,head:.5});k.mass(k.rect(3,-8.6,8.6,4.6,-.2),4,4.6,'conc/blank',{cope:null,soffit:0xc3bdaf});k.mass(k.rect(3,-8.3,8.3,4.3,.2),4.6,4.95,'conc/blank',{cope:null});k.box(3,0,.4,0,13,4.1,.7,0x8f7f70)
 for(let i=0;i<5;i++){const c=k.edge(3).at(0,3.4);k.drum(c,10.5-i*.42,4.4-i*.42,-.4,.15*(i+1),'conc/blank',{sides:48,cope:null,roof:i%2?0xb3aea1:0xbcb7aa})}k.mass(k.rect(3,-7.4,7.4,4.2,.1),-.3,.75,'conc/blank',{cope:null,roof:0xbcb7aa});k.ramp(3,18,8,1.6,.75,1.6)
 k.door(3,-2.4,.8,{w:3.4,h:2.8,canopy:0,known:true,path:8,y:.75});k.door(3,2.4,.8,{w:3.4,h:2.8,canopy:0,main:false,y:.75});k.door(9,0,0,{main:false})
 // 서쪽 끝(카카오 2025-09): 크림색 벽의 큰 창, 회색 타일 탑의 세로 유리
 {const a=E(k,0),b=E(k,2);k.box(0,0,.25,7.2,2*a,.35,.6,0xcfc9ba);paneWindow(k,0,-a+4.6,3.6,1.5,1.9,2,.05);glazing(k,0,-3.4,2.6,[[9.6,12.4,2]],.12,0xe2dccd,1.2,.8)
  for(const s of [-b*.15,b-1.1])glazing(k,2,s-.8,s+.8,[[1,5.6,2],[5.6,10.2,2],[10.2,14.6,2]],.14,0x5f8a8e,.8,.7)}
}
designs[67]=k=>{k.mass(k.p,0,11.4,{all:'white/hall/5.4',1:[[4.4,'white/ribbon/4.4'],[8.5,'white/ribbon/4.1'],[11.4,'pink/blank']],2:[[5.6,'smoke/cw/4'],[8.5,'smoke/cw/2.9'],[11.4,'pink/blank']]},{cope:0xd6d4cb,autoRoof:false});for(const j of [0,3])piers(k,j,6.4,.7,.9,11.8,0xe0ddd3)
 // 동쪽(카카오 1201483799, 네이버 HNpDWal7U32dDpzGhLJYLQ): 박공지붕, 갈색 돌출 벽, 흰 중간 띠와 옥외 계단
 k.gable(k.rect(1,-E(k,1)+16,E(k,1)-.8,-5.2,-33.2),0,11.2,4.4,0xdfe1dd,.35,0x5f3d37)
 k.box(2,-1.95,-.72,13.3,1.9,1.15,.14,0xe8e6de);k.box(2,-1.95,-.63,13.42,1.6,.9,.05,0x4d5a60)
 {const V=E(k,2);k.box(2,0,.45,4.1,2*V,1.5,.9,0xece9e1);k.box(2,0,.3,8.5,2*V,2.9,.62,0xc99a8c)}
 strip(k,2,-10.2,-4.2,0,8.4,'umber/blank',1.5)
 for(let i=0;i<22;i++)k.box(2,7.2+i*.4,1.9,.15+i*.186,.42,.16,1.7,0xd8d5cc,cube,k.p,false)
 for(const o of [1,2.8])for(const h of [.35,.95])k.brace(2,7,h,15.9,h+4.1,o,.3,0xeeece6)
 k.box(2,17.4,1.9,4.08,3.2,.24,1.9,0xe4e1d8);k.columns(2,[18.7],2.6,0,4.1,.4,0xe4e1d8,false)
 k.sign(2,-16.4,.68,9.5,'제1체육관',.95,'#d8b25c')
 k.door(2,1.5,0,{w:4.6,h:2.8,canopy:0,main:false});
 // 남쪽 현관(카카오 2013-01, 네이버 2025-06): 5단 계단, 서쪽 돌벽, 차양으로 휘어 나오는 기둥 셋
 const step=stoneFlight(k,1,k.p,12.3,2.9,5,.38,.14,0xb7b1a6);const land=k.rect(1,-6.15,6.15,2.91,.02)
 k.mass(land,step-1.4,step,'granite/blank',{cope:null,roof:0x8f8a82,autoRoof:false});platforms.push((x,z)=>inside(land,x,z)?k.y0+step:undefined)
 k.door(1,0,0,{w:4,h:3,y:step,canopy:0,path:8,known:true})
 const L=k.edge(1).L/2
 k.fins(1,-L+.6,L-.6,12,0,11.4,.44,.38,.12,0xe3dfd2)
 k.box(1,0,.25,10.37,2*L,1.17,.76,0xb7978b)
 for(const s of [-L+1,-L*.45,L*.45,L-1])k.box(1,s,.41,-2.3,2.2,13.7,.9,0x494344)
 k.box(1,0,2.4,4.05,14,.6,4.8,0xe9e6dc)
 k.mass(k.rect(1,-7.15,-5.85,4.8,-.2),-2.3,5.1,'rock/blank',{cope:null,autoRoof:false})
 for(const s of [-2.25,2.25,6.6])curvedBracket(k,1,s,s>6?-2.3:step,2.1,4.2,4.75)
 k.box(1,8.6,1.6,-2.3,3.4,1.15,1.5,0xe6e3da)
 k.enter(1,0,0,{known:true,path:8})
 for(let i=0;i<=10;i++){
  const a=i*Math.PI/18
  k.box(1,-14,5.4-1.65*Math.cos(a),1.14+1.65*Math.sin(a),10.4,.29,.29,0x48887c,glassBox)
 }
 k.columns(1,[-19,-14,-9],3.8,0,1.39,.1,0x828787)
}
// 제2과학관: 흰 격자 4층, 얇고 긴 현관 지붕, 양옆 노란 표지
designs[68]=k=>{
 const W=E(k,3);k.mass(k.p,0,17.6,{all:'wtile/bays/4.1',8:'wtile/ribbon/4.1',0:'umber/blank',1:'umber/blank',2:'umber/blank',6:'umber/blank'},{cope:0xdad4c6});for(const j of [3,8]){piers(k,j,6.38,.26,.32,17.58,WHITE);bands(k,j,-E(k,j),E(k,j),4.2,17.4,4.1,.21,0xececea,.31)}
 k.box(3,0,2.6,3.5,15,.9,5.6,0x5c3b38);for(let i=0;i<30;i++)k.box(3,-7.25+i*.5,5.42,3.5,.08,.9,.06,0x4a2f2d);glazing(k,3,-3.1,3.1,[[4.5,8.3,3],[8.5,12.4,3],[12.6,16.9,3]],.42,0xd5dadb,1.03,.7);k.box(3,0,.4,0,9.4,3.5,.7,0x55473f);const y=stoneFlight(k,3,k.p,11.91,3.86,3,.42,.14)
 k.deck(k.rect(3,-6,6,3.87,.24),y)
 k.ramp(3,16,6,3,.42)
 k.door(3,0,.8,{w:6,h:2.8,canopy:0,known:true,path:0,y})
 k.box(8,0,.38,16.33,E(k,8)*2+.36,1.18,.92,0x8a969e);for(const s of [-15,14]){k.box(3,s,4,0,.1,2.6,.1,0x7b7f80);k.box(3,s,4,2.4,2.6,1.6,.12,0xe2c21f)}k.door(8,0,0,{main:false})
 // 동쪽 끝(네이버 2025-06): 짙은 갈색 골판 벽과 '210' 탑, 탑 안쪽의 갈색 유리
 {const V=E(k,6);k.mass(k.rect(6,-V-1,-V+5.4,2.6,-3),0,21.2,'umber/blank',{cope:0x4a3533,autoRoof:false});k.box(6,-V+5.9,1.2,4,1,13.4,2.4,0x4f6a70,glassBox)
 for(let i=0;i<10;i++)k.box(6,-V-.6+i*.62,2.64,.4,.07,20.4,.07,0x3c2a29);k.sign(6,-V+2.2,2.72,19.3,'210',1.2,'#e9e9e6')}
}
// 제2체육관: 은백색 금속판, 크게 내민 지붕과 세로 날개, 청록 유리 곡면, 크림색 계단 현관
designs[69]=k=>{
 const L=E(k,8);k.mass(k.p,0,16.4,{all:'ltile/blank',8:'ltile/sparse/4.6',9:'ltile/sparse/4.6',0:'ltile/wide/4.6'},{cope:0xd9dddd});const r=k.rect(8,-L-2,L+1,3.6,-44);k.mass(r,20,[20.6,20.6,23,23],'paint/blank',{cope:null,soffit:0xd7dad9,roof:0xd8dcdc});k.mass(k.rect(8,-L+1,L-1,-.6,-40),16.4,20,'smoke/bays/3.6',{cope:null})
 for(let i=0;i<20;i++)k.box(8,-L+1.4+i*(L*2-2.8)/19,1,16.2,.35,4,2.6,WHITE);const c=k.edge(8).at(-5,-15);k.drum(c,19,19,5.6,15,'aqua/cw/2.4',{sides:64,cope:0xbdd6d2})
 k.mass(k.rect(8,-13,5,11,.1),4.2,5.4,'cream/blank',{cope:0xe9e0cb,soffit:0xe3dac5});k.columns(8,[-11.6,-7.4,-1,3.4],9.8,0,4.3,.75,0xe9e0cb,false);k.open(k.rect(8,-13,5,11,.2));k.mass(k.rect(8,-6,6,10.8,10.2),5.4,9.4,'cream/blank',{cope:0xe9e0cb});for(const s of [-13.4,12])for(let i=0;i<14;i++)k.box(8,s+(s<0?-1:1)*(i*.42+.2),7.6,-.2,.44,.2+(13-i)*.33,5,0xded5c0);for(const s of [-19.6])k.box(8,s+3,10.2,0,6.8,2.2,.3,0xe9e0cb)
 k.door(8,-4.4,.6,{w:8,h:3.3,canopy:0,known:true,path:9});k.door(1,0,0,{main:false,w:4});for(const [s,y] of [[14,5],[14,10],[18.6,5],[18.6,10]])k.box(8,s,.2,y,3.6,3.6,.16,0x5a9aa0,glassBox)
 const a=E(k,5)
 glazing(k,5,-a+.33,a-.33,[[.3,4.12,0],[4.12,7.86,2],[7.86,9.51,2]],.15,0x405f66,1.36,.68)
 glazing(k,5,-a+.3,a-.3,[[11.85,13.28,2],[13.28,15,2]],.21,0x487574,1.55)
 k.box(5,0,1.44,9.41,2*a+.15,1.94,3.26,WHITE)
 k.columns(5,[-a+.46,-2.42,2.42,a-.46],2.47,0,9.59,.85,WHITE,false)
 for(const s of [-4.96,0]){
  k.door(5,s,.27,{w:3.5,h:3.33,main:false,canopy:0})
  k.box(5,s,1.74,3.58,4.31,.23,3.46,0x4b9b98)
  k.box(5,s,3.44,3.46,4.43,.2,.16,0xafe5dc)
 }
 for(const j of [4,6]){
  const h=E(k,j)
  k.fins(j,-h+.48,h-.48,j===4?6:4,0,10.72,.46,1.43,.67,WHITE)
  glazing(k,j,-h+.6,h-.6,[[1.1,3.6,0],[3.6,6.8,2]],.17,0x749191,1.72)
  k.box(j,0,.52,10.32,2*h,.39,1.53,WHITE)
 }
 courtPaving(k,5,k.p,-a,a,.08,6.72,false)
}
// 제3합동강의동(조형관): 흰 기둥과 처마 띠 사이를 붉은 벽돌로 채운 4층, 평평하게 내민 지붕
designs[70]=k=>{
 k.mass(k.p,0,16.2,{all:'brick/wide/3.9',0:'brick/blank',6:'brick/blank'},{cope:null,eave:1.5,eaveColor:0xd9d6cc,thick:.55});for(const j of [3,7,1,9]){const L=E(k,j);if(L<3)continue;piers(k,j,5.7,.34,.88,16,WHITE);bands(k,j,-L,L,4.12,15.9,3.9,.3,WHITE,.2)}
 k.porch(3,0,0,{w:10,d:4.5,h:3.4,color:0xe0ddd3,text:'제3합동강의동'});k.door(3,0,0,{w:4.6,canopy:0,path:6});k.door(7,4,0,{main:false})
 const w=E(k,3)
 for(const side of [-1,1]){
  k.box(3,side*(w-.21),.48,0,.44,16.13,1.24,WHITE)
  k.box(3,side*(w-.21),1,14.93,.45,1.2,1.2,WHITE)
 }
 for(let n=0;n<4;n++){
  k.box(3,0,.18,1+n*3.9,2*w,.16,.43,WHITE)
  glazing(k,5,-.55,.56,[[1.06+n*3.9,3.06+n*3.9,0]],.2,WHITE)
 }
}
// 제4합동강의동(304): 분홍 벽돌 5층, 파란 창 두 짝씩, 가운데 유리와 전광판 달린 현관
designs[71]=k=>{
 const W=E(k,1);k.mass(k.p,0,19.8,{all:'terra/wide/3.8',0:'terra/blank'},{cope:0xb08a7e});for(const j of [1,7,2])for(let f=1;f<5;f++)k.box(j,0,.05,f*3.8+.15,E(k,j)*2,.14,.16,0xcaa79b);piers(k,1,6.2,.26,.26,19.8,0xe0b5ab);strip(k,1,-5,1.6,3.9,18,'azure/cw/3.8',.3);k.mass(k.rect(1,2,W,.4,-E(k,2)*1.8),19.8,21.4,'terra/blank',{cope:0xb08a7e})
 k.porch(1,-1.7,0,{w:12,d:4.6,h:3.2,t:1.2,color:0x4a4543,posts:0x5b4f4b,post:.6});k.box(1,-1.7,4.7,3.3,9.6,1,.1,0x2d6b46);k.sign(1,-1.7,4.8,3.8,'제4합동강의동',.95,'#ffe9a8');k.door(1,-1.7,0,{w:6,h:2.9,canopy:0,known:true,path:7});k.door(7,0,0,{main:false});k.sign(1,-W+3,.3,18.6,'304',1.2,'#f1e2da')
 for(let n=1;n<5;n++){
  const y=.64+n*3.8
  glazing(k,0,-1.29,1.28,[[y,y+1.86,0],[y+1.86,y+2.26,0]],.16,0x504747,1.29,.73)
  k.box(0,0,.18,y-.16,2.93,.17,.53,0xc4a699)
 }
 k.box(0,0,.11,0,4.3,3.09,.28,0x594138)
 k.door(0,0,.26,{w:3.42,canopy:1.44,main:false})
 // 동쪽 모서리 유리 탑과 13번 경상대학을 잇는 2층 콘크리트 다리(카카오 2025-10, 네이버 2025-06)
 strip(k,2,4,E(k,2)-.1,0,20.6,'azure/cw/3.8',.35)
 {const a=-9.2,b=-4,m=(a+b)/2,R=9.3,C=0xeceae6
 for(const y of [4,8]){k.box(4,m,R/2,y,b-a+.3,.5,R,C);for(const s of [a,b])k.box(4,s,R/2,y+.4,.28,1.2,R,C)}
 for(const o of [.9,4.65,8.4]){k.columns(4,[a,b],o,-.4,8.2,.55,C,false);for(const s of [a,b]){k.box(4,s,o,.1,.66,1,.66,0xf2c43c);k.box(4,s,o,.45,.67,.25,.67,0x222426);for(const y of [9.5])k.box(4,s,o,y,.1,2,.1,0x4c8f80)}}
 k.box(4,m,R/2,11.4,b-a+.7,.1,R,0x4fb59c,glassBox);for(let i=0;i<=5;i++)k.box(4,m,.2+i*(R-.4)/5,11.3,b-a+.7,.12,.1,0x3f8576)}
}
// 조소동: 황토색 벽돌 곡면 벽과 그 옆 유리
// 조소동(네이버 2025-06, 카카오 2025-10, 항공사진): 적갈색 벽돌 4층, 끝벽의 가로로 튀어나온 벽돌 줄, 흰 세로 판 사이 짙은 창
designs[72]=k=>{
 const H=14.6,BR=0x8f5a49;k.mass(k.p,0,H,{all:'terra/blank'},{cope:0xb9b2a8})
 for(const j of [0,9])for(let y=1.6;y<H-.6;y+=.62)k.box(j,0,.06,y,E(k,j)*2-2.4,.2,.18,BR)
 for(const j of [3,4,5,6])for(let y=1.6;y<H-.6;y+=.62)k.box(j,0,.05,y,E(k,j)*2,.14,.12,BR)
 for(const [j,n] of [[1,4],[10,12]]){const W=E(k,j)-1;for(let i=0;i<n;i++){const c=-W+(i+.5)*2*W/n;k.box(j,c,.05,.3,3,H-1,.12,0xe9e6de);for(let f=0;f<4;f++)for(const d of [-.72,.72])paneWindow(k,j,c+d,.7+f*3.5,1.25,2.4,1,.1)}}
 strip(k,9,-2,5,0,10,'teal/cw/3.4',.3)
 solarRows(k,10,-14,-2.5,H+.5,26,5);solarRows(k,10,14,-2.5,H+.5,22,5)
 k.porch(5,0,0,{w:7,d:3.6,h:3.1,color:0xcfc9bd});k.door(5,0,0,{w:3.6,canopy:0,path:5});k.door(10,0,0,{main:false,w:4})
}
designs[74]=k=>{
 const c=k.edge(2).at(-1.4,-.35)
 k.mass(k.p,0,11.6,{all:'silver/wide/3.8',1:'silver/blank',2:'silver/blank',4:'silver/ribbon/3.8'},{cope:0x989fa0,roof:GREENROOF})
 solarRows(k,0,0,-1.6,11.66,27,4)
 k.drum(c,3.4,3.4,0,.56,'wtile/blank',{sides:40,cope:null})
 k.drum(c,3.32,3.32,.56,15.2,'teal/cw/1.85',{sides:40,cope:0x657880})
 for(const y of [3.5,7.1,10.7])k.box(2,4.4,1.14,y,4.3,1.03,2.5,0x9ba6aa)
 k.box(2,5.94,1.07,0,.75,11.6,2.23,0xc1c5c4)
 for(let y=2;y<11.5;y+=1.65)k.box(1,2,.28,y,8,.09,.59,0x646b6f)
 k.box(2,-5.33,.38,2.88,1.86,.59,.87,0x72787c)
 k.sign(2,4.2,2.42,4.03,'창업보육센터',.62,'#dcb15a',k.p,3.68)
 k.door(2,-5.33,0,{w:1.66,h:2.83,canopy:0,path:2.3,known:true})
 k.door(4,0,0,{w:3.6,canopy:1.6,main:false})
}
// 첨성관: 황토색 타일과 흰 띠의 10층 생활관, 파란 유리 휴게실, 회색 주차 기단
designs[75]=k=>{
 const h=33;k.mass(k.p,0,h,{all:[[4,'granite/wide/4'],[h,'peach/dorm/3.1']],2:[[4,'granite/blank'],[h,'teal/cw/3.1']],14:[[4,'granite/blank'],[h,'teal/cw/3.1']],6:[[4,'granite/blank'],[h,'teal/cw/3.1']],10:[[4,'granite/blank'],[h,'teal/cw/3.1']]},{cope:0xe0d8c8})
 for(const j of [17,1,15,13,5,11,3,9,7]){const L=E(k,j),n=Math.floor(L*2/6.6);for(let i=0;i<n;i++)k.box(j,-L+3.3+i*6.6,.06,4.4,2.4,h-5,.14,0xe6e2d8)}
 for(let y=6;y<h;y+=3.1)for(const j of [2,14,6,10])k.box(j,0,.2,y,E(k,j)*2,.4,.4,0xe6e2d8);k.porch(5,-2,0,{w:10,d:5,h:3.6,color:0xd8d3c8,text:'첨성관'});k.door(5,-2,0,{w:5,h:3,canopy:0,path:8});k.door(17,0,0,{main:false,w:4,canopy:2.4});k.door(11,0,0,{main:false})
 // 긴 북쪽 면(카카오 2025-10): 회청색 계단탑과 맨 위층 유리 띠
 {const L=E(k,17);strip(k,17,-L+.3,L-.3,h-3,h-.2,'azure/cw/3',.24);strip(k,17,-15.8,-3.6,3.8,h+5,'skyw/blank',1.1);k.mass(k.rect(17,-15.8,-3.6,1.1,-6),h,h+5,'skyw/blank',{cope:0xaeb9c4});glazing(k,17,-11.4,-8,Array.from({length:8},(_,i)=>[7+i*3.2,9.8+i*3.2,2]),1.16,0x46607a,1.1,.8)}
 // 안마당을 덮은 주차 데크(카카오 2025-10): 초록 바닥과 회색 처마
 {const q=k.rect(14,-14.3,14.3,.4,28.6);k.mass(q,3.3,4.4,'conc/blank',{cope:0xc9ccca,soffit:0x8c8f8e,roof:0xa9aca8});k.open(q);for(const o of [8,18,28])k.columns(14,[-13.6,-6.8,0,6.8,13.6],o,0,3.3,.5,0xb9bbb7,false)}
}
// 청룡관 214동(웹 전경, 카카오 2025-09 원경): 관중석 아래에 방이 있는 흰 콘크리트 건물. 동쪽 트랙을 본다
designs[76]=k=>{
 const SEAT=0xe3e3dc,V=E(k,7),plain={cope:null,autoRoof:false}
 // 동쪽으로 낮아지는 열 단. 통로 계단 자리는 색을 달리한다
 for(let i=0;i<10;i++){
  k.mass(k.rect(7,-V+14,V-4,-i*1.28,-(i+1)*1.28),0,1.1+i*.46,'white/blank',{...plain,roof:i%2?SEAT:0xd5d6cf})
  for(let n=0;n<7;n++)k.box(7,-V+22+n*13.4,-(i+.5)*1.28,1.1+i*.46,1.2,.23,.64,0xb9bbb5)
 }
 k.box(7,5,.12,0,2*V-18,1.25,.2,0xcfd0ca)
 k.mass(k.rect(7,-V+14,V-4,-12.8,-14.2),0,6.4,'white/blank',{...plain,roof:0xd9dad4})
 for(let s=-V+15;s<V-4;s+=2.2)k.box(7,s,-13,6.4,.06,1,.06,STEEL)
 k.box(7,5,-13,7.36,2*V-18,.06,.06,STEEL)
 // 가운데 본부석 지붕
 for(const s of [-6,0,6])for(const o of [-12.6,-8])k.box(7,s,o,o<-10?6.4:3.9,.36,o<-10?3:5.1,.36,0x5b4b4a)
 k.box(7,0,-9.4,9.1,17,.32,9.4,0x5b4b4a);for(let n=0;n<5;n++)k.box(7,-6.8+n*3.4,-9.4,9.42,2.6,.34,9,0xe4e6e4)
 // 북쪽 끝의 헬스장 입구와 비스듬한 214 벽
 const n0=E(k,0);k.mass(k.rect(0,-n0,n0,0,-13.6),0,3.7,'white/blank',{...plain,roof:0xd9dad4})
 k.box(0,-1,.2,2.75,8.6,.8,.3,0xf1f1ee);k.box(0,-1,.34,2.75,8.6,.16,.1,0x8c2f3e);k.sign(0,-1,.38,3.02,'헬스장',.5,'#7b2536')
 k.door(0,-2.2,0,{w:2.6,h:2.5,canopy:0,known:true,path:5});paneWindow(k,0,1.6,.9,2.4,1.5,3)
 for(let i=0;i<6;i++)k.box(0,n0-.4,-1-i*.9,0,.5,6.6-i*.55,.9,0xeeeeea)
 k.sign(0,n0-.5,.1,4.6,'214',.7,'#8a8c8c')
 // 남쪽 끝: 굽은 운동장 가장자리의 낮은 단
 for(const [d,h] of [[0,1.2],[-2.2,2],[-4.4,2.8]])k.mass(k.rect(6,-E(k,6),E(k,6),d,-22),0,h,'white/blank',{...plain,roof:SEAT})
 k.mass([k.p[2],k.p[3],k.p[4],k.p[5],k.edge(6).at(-E(k,6)+1,-20)],0,2.4,'white/blank',{...plain,roof:SEAT})
 // 서쪽 벽의 동아리방 문과 창
 for(let s=-38;s<40;s+=9.5){paneWindow(k,1,s,1,2.6,1.4,3);k.box(1,s+3.4,.08,0,1.1,2.2,.12,0x7a8488)}
 k.door(1,0,0,{main:false,w:2.4,canopy:1.4})
}
// 테크노빌딩(네이버 2025-06, 카카오 2025-10): 은색 판과 청록 띠창, 연노랑 판을 붙인 1층, 옥상 난간 차양
designs[77]=k=>{
 const W=E(k,2);k.mass(k.p,0,19.6,{all:'silver/ribbon/3.8',9:'silver/pair/3.8',1:'silver/pair/3.8',0:'silver/punch/3.8',2:'silver/blank',3:'silver/punch/3.8'},{cope:WHITE});bands(k,4,-E(k,4),E(k,4),4,19.4,3.8,.24,0xb9c4c9,.35)
 for(const [a,b] of [[4.7,6.6],[8.6,10.8],[12.6,14.8],[16.4,18.6]]){glazing(k,2,-W+.4,W-1.4,[[a,b,0]],.05,0x3f6f74,1.9,.8);k.box(2,0,.2,b,2*W-.6,.14,.5,0xdfe4e6)}
 k.mass(k.rect(2,-W+.3,5.5,.45,-.3),0,4.5,'paint/blank',{cope:0xcfcb9c,autoRoof:false})
 k.box(2,(-W+5.8)/2,.48,.5,W+5,3.9,.06,0xcfca98);for(let y=1.3;y<4.4;y+=.65)k.box(2,(-W+5.8)/2,.52,y,W+5,.05,.05,0xa8a478)
 for(let i=0;i<5;i++)paneWindow(k,2,-W+3.2+i*4.6,1.1,2.4,1.6,1,.54)
 for(let i=0;i<=9;i++)k.brace(2,-W+2+i*(2*W-4)/9,19.8,-W+2+i*(2*W-4)/9,21.6,-.6,.14,0x7d868b);k.box(2,0,.2,21.5,2*W-3,.16,2.6,0x8f989d)
 k.box(2,11,1.5,3.3,8.5,.3,3,0xb9c4c9);k.sign(2,11,.3,4.9,'테크노빌딩',.9,'#5b676d');k.door(2,11,0,{w:5,canopy:0,path:7});k.door(4,0,0,{main:false})
}
// 평생교육원·iM뱅크·미술관(카카오 2025-09·10, 네이버 2026-10, 웹 전경): 밝은 돌 1층, 금색 띠 사이 두 층 유리, 남서쪽 끝은 은행
// 폭은 항공사진에 맞춰 약 13m로 넓혔다
designs[78]=k=>{
 const H=12.6,B=4.3,GOLD=0xc9ae74,STONEW=0xe2e6e8,TEAL=0x20a39a,V=E(k,0),C=E(k,4)
 const n4=(v,o)=>k.edge(4).at(v,o),Q=[...k.p.slice(0,5),n4(-13,0),n4(-13,-4),n4(-8.5,-4),n4(-8.5,0),k.p[5]]
 k.mass(Q,0,H,'wtile/blank',{cope:0xb9bcbc,roof:0xc4c6c4})
 const belt=(j,a,b,y,h=.42)=>k.box(j,(a+b)/2,.22,y,b-a,h,.5,GOLD)
 const glass=(j,a,b)=>{glazing(k,j,a,b,[[B+.45,7,0],[7,8.6,2],[8.6,10.6,0],[10.6,H-.7,2]],.2,0x8f9c9d,1.6,1.05);belt(j,a,b,B);belt(j,a,b,H-.62)}
 // 큰길 쪽: 북동 유리, 가운데 금속판과 현관, 남서 유리와 은행
 glass(0,-V+.4,-7);glass(0,3.4,V)
 strip(k,0,-7,3.4,B,H-.3,'cream/blank',.28);for(let y=B+.6;y<H-.6;y+=.42)k.box(0,-1.8,.31,y,10.3,.05,.05,0xb9b7a8)
 glazing(k,0,-.4,3,[[6,10.4,2]],.36,0x59666a,.85,.8)
 for(let y=B+.9;y<H-.9;y+=.75)k.box(0,6.6,.5,y,6.2,.09,.32,0x7f8a8c)
 k.box(0,-3.6,1,5.2,.95,6.4,.28,TEAL);k.sign(0,-3.6,1.2,10.6,'iM',.5,'#ffffff')
 for(let i=0;i<9;i++)paneWindow(k,0,-V+3+i*2.7,1.1,1.7,2.1,2)
 // 현관: 돌 문틀과 계단
 {const st=stoneFlight(k,0,k.p,7,2.4,7,.32,.15,0xbdbab3),land=k.rect(0,-5.3,1.7,2.42,.02)
 k.mass(land,st-1.3,st,'granite/blank',{cope:null,roof:0xaaa79f,autoRoof:false});platforms.push((x,z)=>inside(land,x,z)?k.y0+st:undefined)
 for(const s of [-6.1,2.5])k.box(0,s,1.3,0,1.5,5.1,2.7,STONEW)
 k.box(0,-1.8,1.3,4.1,10.1,1.25,2.7,STONEW);k.sign(0,-1.8,2.72,4.45,'KNU 경북대학교 iM뱅크 문화센터',.52,'#4a4a4a')
 k.door(0,-1.8,0,{w:4.4,h:2.7,y:st,canopy:0,main:false})}
 // 미술관 돌벽과 은행 유리, 간판띠, 검은 화단
 k.box(0,12,.5,0,4.2,B+.5,1,STONEW);k.sign(0,12,1.08,3.7,'경북대미술관',.55,'#33373a')
 const bank=(j,a,b)=>{glazing(k,j,a,b,[[.5,3.3,0]],.3,0x4b5759,1.7,.7);k.box(j,(a+b)/2,.42,3.45,b-a,1.05,.5,0xf0f3f2);k.box(j,(a+b)/2,.62,3.55,b-a-.3,.85,.14,TEAL)}
 bank(0,14.4,V);k.sign(0,24,.74,3.62,'iM뱅크',.72,'#ffffff')
 k.box(0,(14.4+V)/2,2.2,-.5,V-14.4,1.5,1.3,0x33363a);for(let s=15;s<V-.4;s+=1.1)boxwood(k,0,s,2.2,1.9,1.5)
 // 남서쪽 둥근 모서리
 {const e=E(k,1);glass(1,-e,e);bank(1,-e,e);k.sign(1,0,.74,3.62,'iM뱅크',.72,'#ffffff')}
 {const e=E(k,2);glass(2,-e,-e+6);k.box(2,-e+.6,.7,0,.9,3.4,.9,0xc5372f);k.door(2,-e+4,0,{main:false,w:3,canopy:1.6})}
 // 캠퍼스 쪽(네이버 2024-01·2025-06, 카카오 2025-10): 녹색 유리와 금색 띠, 한 층 올린 현관, 흰 계단탑, 물러난 연결부, 흰 모서리의 북동쪽 동
 const green=(j,a,b,y0,y1,q)=>strip(k,j,a,b,y0,y1,'teal/cw/1.15',.16,q),e3=E(k,3)
 green(3,-5.4,e3,B+.4,H-.6);green(4,-C,-17,B+.4,H-.6);green(6,-2.2,2.2,3.4,H-.6,Q)
 belt(3,-5.4,e3,B);belt(3,-e3,e3,H-.62);belt(4,-C,-17,B);belt(4,-C,-17,H-.62);k.box(6,0,.22,H-.62,4.4,.42,.5,GOLD,cube,Q)
 strip(k,3,-e3,-5.4,0,H-.62,'metal/blank',.12);k.box(3,-7.2,.24,5.2,3.2,5.6,.16,0x46549a)
 for(const s of [-3.6,-.6])paneWindow(k,3,s,7.4,2.6,1.2,3,.2);paneWindow(k,4,-22,7.4,4,1.2,4,.2)
 // 한 층 올린 현관과 양쪽 옆계단
 {const y=3,s0=-.5,s1=8.5,deck=k.rect(3,s0,s1,5,-.05),e=k.edge(3),tread=.3
 k.mass(deck,0,y,'wtile/blank',{cope:null,roof:0xbdbab3,autoRoof:false});platforms.push((x,z)=>inside(deck,x,z)?k.y0+y:undefined)
 k.box(3,4,5.04,.1,8,2.2,.08,0x35393a);k.box(3,4,5.06,2.5,9,.5,.12,GOLD)
 const [ox,oz]=e.at(0,0),[sx,sz]=e.at(1,0),[nx,nz]=e.at(0,1)
 for(const [from,d] of [[s0,-1],[s1,1]]){
  for(let i=0;i<19;i++){const top=y-.15*(i+1),s=from+d*(i+.5)*tread;k.box(3,s,4,-.6,tread+.02,top+.6,1.9,i%2?0xc4c2bb:0xbcbab3);k.box(3,s,5,-.6,tread+.02,top+1.5,.14,STONEW)}
  platforms.push((x,z)=>{const s=(x-ox)*(sx-ox)+(z-oz)*(sz-oz),o=(x-ox)*(nx-ox)+(z-oz)*(nz-oz),v=(s-from)*d;return v>=0&&v<19*tread&&o>3&&o<4.95?k.y0+y-.15*(1+Math.floor(v/tread)):undefined})
 }
 for(const s of [s0+.4,s1-.4])k.box(3,s,4.6,0,.8,7.6,.8,STONEW)
 k.box(3,4,2.5,6.5,9.4,1.2,5.2,STONEW);k.sign(3,1.9,5.14,7.05,'평생교육원',.75,'#c4303c');k.sign(3,6.3,5.14,7.05,'경북대학교미술관',.42,'#8b9091')
 k.box(3,4,4.9,y+.95,7.4,.06,.06,0x9aa0a2);for(let v=.6;v<8;v+=1.2)k.box(3,v,4.9,y,.05,1,.05,0x9aa0a2)
 k.door(3,4,0,{w:5,h:2.7,y,canopy:0,main:false})}
 // 흰 계단탑
 k.mass(k.rect(4,-17,-13,1.3,-3),0,H+1.9,'wtile/blank',{cope:GOLD,autoRoof:false});glazing(k,4,-16.3,-13.8,[[.6,H+1.2,0]],1.45,0x54707c,1.2,1.05)
 // 북동쪽 동
 green(4,-8.5,C,8.2,H-.6);green(4,-1,C,B+.4,8.2);belt(4,-1,C,B);belt(4,-8.5,C,H-.62)
 for(const y of [1.3,5.4])paneWindow(k,4,-4.8,y,5.4,1.1,4);for(const v of [2,7,12,17,22])paneWindow(k,4,v,1.9,3.6,1,3)
 for(const v of [-6,-1.5,4,10,16,22])paneWindow(k,4,v,9.1,2.8,1.1,3,.2);for(const v of [1.4,4.4,7.4,10.4])k.box(4,v,.3,B+.4,.75,3.3,.3,GOLD)
 k.open(k.rect(4,-13,-8.5,.4,-3.95));k.door(6,0,0,{w:3,canopy:1.4,known:true,path:5},Q)
 escapeStair(k,5,0,3,3.82)
 solarRows(k,4,8,-3,H+.25,26,4)
}
designs[79]=k=>{
 k.mass(k.p,0,12.15,{all:'umber/bays/4',3:'umber/blank',7:'umber/blank'},{cope:0xdadbd5})
 k.mass(k.rect(3,-1.12,1.91,1.05,-1.85),0,13.46,'wtile/blank',{cope:null})
 strip(k,3,.72,1.74,2,11.61,'smoke/cw/1.59',1.16)
 for(const [i,t] of [...'智信勇'].entries())k.sign(3,-.19,1.12,9.27-i*1.39,t,.96,'#d5aa36')
 for(const y of [4.1,8.03]){
  strip(k,3,2.33,7.84,y+.7,y+2.87,'wtile/wide/2.17',.12)
  k.box(3,5.13,.38,y+2.88,5.94,.21,.78,0xd1d2cd)
 }
 k.box(3,5.1,.74,3.31,5.77,1.32,1.56,0xe3e4e4)
 k.sign(3,7.24,.14,11.1,'216',1.07)
 k.box(3,-4.94,.08,5.84,4.8,4.54,.12,0xe1ded4)
 k.sign(3,-4.94,.17,8.51,'ROTC',1.26,'#396d78')
 for(const s of [-7.85,-6.2,-4.55,-2.9])k.fins(3,s,s+.36,2,.7,4.69,.11,.14,.06,0x654336)
 k.door(3,6.5,0,{w:2.62,h:2.62,canopy:0,path:4,known:true,steps:true})
 k.door(4,0,0,{w:3.6,canopy:1.6,main:false})
 k.box(3,-4.9,4,0,.12,11.6,.12,0xc9cfd0,pole)
}
// 한국기초과학지원연구원: 주황 벽돌 3층, 꼭대기 짙은 루버 띠와 은색 처마, 베이지 계단탑, 파란 현관 지붕
designs[80]=k=>{
 const N=E(k,7);k.mass(k.p,0,13.4,{all:'orange/pair/3.9',2:'orange/blank',7:'orange/pair/3.9'},{cope:0xb07a62});k.mass(k.rect(7,-N+8,N-1,1.2,-.4),10.6,13.4,'dark/blank',{cope:0xb9c0c4});k.louvers(7,-N+8,N-1,10.6,2.8,.5,1.25,0x59626a);k.box(7,3.4,.9,13.4,N*2-8,.7,3,0xaab3b8)
 k.mass(k.rect(7,N-1.4,N+.2,2.2,-9),0,17,'orange/blank',{cope:0xc98a6d});strip(k,7,N-4.4,N-1.4,0,14.6,'teal/cw/3.7',.5);k.mass(k.rect(7,-N,-N+6.4,.6,-7),0,18.5,{all:'cream/blank',0:'cream/slit/4'},{cope:0xd9ceb8});k.mass(k.rect(7,-N-11,-N,-.6,-9),0,11,{all:'sand/blank'},{cope:0xd9ceb8});k.box(7,-N-5,1.6,3.2,11,.5,4.6,0x34568c);k.columns(7,[-N-9.6,-N-.6],3.4,0,3.2,.36,0xb9c0c4)
 k.box(7,-N-5,-.2,6.4,8,1.6,.2,0xe9eef2);k.box(7,-N-5,-.4,0,9,3.2,.3,0x55656c,glassBox);k.door(7,-N-5,-.4,{w:5,h:2.9,canopy:0,known:true,path:7});k.sign(7,4,1.4,14.4,'한국기초과학지원연구원',1.3,'#55636a');k.door(3,0,0,{main:false})
 const a=E(k,13)
 k.mass(k.rect(13,-a+.16,-a+4.81,2.57,-3.48),0,16.54,{all:'brick/blank',3:'brick/slit/3.9'},{cope:0xcab5a5,autoRoof:false})
 glazing(k,13,-a+4.9,-a+6.85,[[.21,4.06,0],[4.06,8.03,0],[8.03,12.24,0]],.19,BROWN)
 // 옹벽 하단은 비탈을 따라가고 상단은 안쪽 주차면을 기준으로 잇는다.
 const e=k.edge(13)
 const crest=s=>Math.max(level(...e.at(s,5.35))+.97,level(...e.at(s,1.7))+.35)-k.y0
 const point=(s,h)=>{const [x,z]=e.at(s,5.35);return [x,k.y0+crest(s)+h,z]}
 for(let n=0;n<13;n++){
  const s=-a+8.2+n*2.15,lo=level(...e.at(s,5.55))-k.y0-.31
  const left=s-1.075,right=s+1.075
  for(let j=0;j<6;j++){
   const m=left+(j+.5)*2.15/6
   k.box(13,m,5.35,lo-.43,.36,crest(m)-lo+.48,.51,n%3?0x999792:0x938f89)
  }
  beam(point(left,.06),point(right,.06),.17,0xc7c4bb,.68)
  for(const t of n===12?[left,right]:[left])k.box(13,t,5.35,crest(t)+.12,.067,.96,.067,STEEL)
  for(const h of [.61,1.06])beam(point(left,h),point(right,h),.06,STEEL)
 }
 // 서쪽(카카오 2013-01, 2025-10): 창 없는 벽돌면, 모서리 파란 유리, 짙은 차양 현관, 동쪽 끝 218 표기
 strip(k,2,4.8,E(k,2)+.2,0,13.2,'azure/cw/3.7',.35);k.box(1,E(k,1)-4,1.4,3,7,.8,2.8,0x4a4543);k.sign(1,E(k,1)-4,2.85,3.4,'한국기초과학지원연구원',.55,'#e6d6a8');k.door(1,E(k,1)-4,0,{w:3,canopy:0,main:false});k.sign(13,-a+2.5,2.65,15,'218',1.2,'#efe9dc')
 // 걷기 시작점이 맞은편 구조물에 막히지 않게 가까이 둔다
 k.enter(7,-E(k,7)-5,-.4,{known:true,path:7,approach:15})
}
// 향토관: 황토색 9층이 활처럼 휘고, 남서쪽에 흰 틀과 청록 유리의 둥근 현관 탑
designs[81]=k=>{
 const h=34.3,frame=0xe2e1da
 k.mass(k.p,0,h,{all:'orange/dorm/3.1',0:'brick/blank',8:'brick/blank'},{cope:frame})
 for(let j=1;j<14;j++){
  const L=E(k,j)
  if(L<3||j===8)continue
  for(let f=1;f<11;f++)k.box(j,0,.04,f*3.1+.02,L*2,.16,.14,frame)
 }
 const c=k.edge(4).at(0,-7.5)
 k.drum(c,9.8,9.8,0,34.6,'wtile/blank',{sides:44,cope:WHITE})
 strip(k,4,-3.4,3.4,4,33.25,'aqua/cw/3.1',2.7)
 for(let i=-3;i<=3;i++)k.box(4,i*1.1,2.79,5.8,.055,27.45,.085,0xc6cecd)
 for(let y=6.1;y<33;y+=1.55)k.box(4,0,2.8,y,6.7,.056,.08,frame)
 for(const s of [-5,5])k.box(4,s,2,0,.7,34.6,1.6,WHITE)
 for(const j of [6,2]){
  strip(k,j,-1.6,1.6,3.2,h,'aqua/cw/3.1',.3)
  for(let f=1;f<11;f++)k.box(j,0,.7,f*3.1,3.4,.73,1,WHITE)
 }
 for(const s of [-3,0,3])k.box(4,s,-2,34.6,.24,1.32,.23,0x553e30)
 k.box(4,0,-2,35.9,6.43,.19,1.16,0x77533f)
 const landing=stoneFlight(k,4,k.p,8.9,5.66,2,.36)
 k.deck(k.rect(4,-4.5,4.5,5.68,2.24),landing,0xb5b0a2)
 k.box(4,0,4.11,landing+3.26,10.7,1.35,3.93,0xc6c3bf)
 for(const s of [-4.65,4.65]){
  k.box(4,s,4.84,0,.66,landing+3.3,.83,0xcfcac4)
  k.box(4,s,4.64,0,.45,landing+.83,3.83,0xb5b1a7)
  k.box(4,s,4.64,landing+.83,.52,.085,3.9,frame)
 }
 k.door(4,0,2.6,{w:5,h:3,y:landing,canopy:0,known:true,path:8})
 k.door(11,0,0,{main:false})
 for(let s=-5;s<5;s+=.78)k.box(4,s,6.08,landing+3.27,.014,1.33,.021,0x948f89)
 // 113과 향토관(H)은 거리뷰의 흰색·녹색 돌출 획을 각각 그린다.
 const e=k.edge(4)
 function glyph(x,w,color,lines,circles=[]){
  const point=([s,v])=>{const [a,b]=e.at(x+s*w,6.154);return [a,k.y0+landing+3.59+v*w,b]}
  for(const line of lines)for(let i=1;i<line.length;i++)beam(point(line[i-1]),point(line[i]),w*.112,color,.113)
  for(const [a,b,r] of circles)for(let i=0;i<18;i++){
   const q=j=>point([a+r*Math.cos(j*Math.PI/9),b+r*Math.sin(j*Math.PI/9)])
   beam(q(i),q(i+1),w*.105,color,.115)
  }
 }
 const ink=0x265147
 for(const x of [-4.85,-4.5])glyph(x,.76,WHITE,[[[0,.78],[.23,.96],[.23,0]]])
 glyph(-4.1,.76,WHITE,[[[0,.87],[.11,.97],[.36,.97],[.47,.86],[.47,.64],[.35,.52],[.14,.52],[.36,.52],[.49,.39],[.49,.13],[.36,.02],[.09,.02],[0,.12]]])
 glyph(-1.89,.69,ink,[[[.16,.98],[.38,.98]],[[0,.82],[.57,.82]],[[.71,1],[.71,.4]],[[.71,.84],[.94,.84]],[[.71,.6],[.94,.6]]],[[.28,.62,.13],[.46,.2,.19]])
 glyph(-1.06,.69,ink,[[[.8,.92],[.1,.92],[.1,.42],[.82,.42]],[[.1,.66],[.77,.66]],[[.46,.42],[.46,.1]],[[0,.1],[.93,.1]]])
 glyph(-.21,.69,ink,[[[0,.91],[.44,.91],[.44,.55]],[[.2,.69],[.2,.43]],[[0,.43],[.64,.43]],[[.73,1],[.73,.23]],[[.73,.65],[.97,.65]],[[.16,.28],[.16,.04],[.8,.04]]])
 glyph(.6,.67,ink,[[[.2,.98],[.07,.78],[.03,.5],[.07,.2],[.2,0]],[[.37,.94],[.37,.04]],[[.37,.49],[.9,.49]],[[.9,.94],[.9,.04]],[[1.06,.98],[1.2,.77],[1.24,.5],[1.2,.22],[1.06,0]]])
 for(const s of [-4.12,4.12])for(let y=landing+4.8;y<32;y+=3.1){
  k.box(4,s,2.56,y,.96,.78,.67,0xd9d9d2)
  k.box(4,s,2.9,y+.09,.61,.59,.04,0x575a59)
  k.fins(4,s-.29,s+.29,9,y+.09,.59,.019,.041,2.94,0x999a98)
 }
 // 동쪽 보도의 자전거 거치대는 각 경간을 지면 경사에 맞춰 잇는다.
 courtPaving(k,4,k.p,-7,7,2.8,7.62)
 const tactile=(s,o,along)=>{
  const [x,z]=e.at(s,o),y=level(x,z)-k.y0+.116
  k.box(4,s,o,y,.295,.019,.295,0xd9ae4e)
  for(const d of [-.084,0,.084])k.box(4,s+(along?0:d),o+(along?d:0),y+.019,along?.22:.029,.011,along?.029:.22,0xe7c268)
 }
 for(let i=-13;i<=16;i++)tactile(i*.3,6.84,true)
 for(const s of [-3.9,0])for(const o of [6.54,7.14,7.44])tactile(s,o,false)
 const a=k.edge(5),metal=0xa7b0aa
 courtPaving(k,5,k.p,-7.6,7.6,1,6.4)
 const arc=(s,t)=>{
  const [x,z]=a.at(s,3.55+1.1*Math.cos(t)),y=level(...a.at(s,3.55))
  return [x,y+1.53+.73*Math.sin(t),z]
 }
 for(let j=0;j<=10;j++){
  const s=-7+j*1.4
  for(const side of [0,Math.PI]){
   const [x,y,z]=arc(s,side),base=level(x,z)
   part(x,base,z,.067,y-base,.067,metal,0,pole)
   if(j)for(const h of [.37,.81])beam(arc(s,side).map((v,i)=>i===1?v-h:v),arc(s-1.4,side).map((v,i)=>i===1?v-h:v),.043,metal)
  }
  for(let r=0;r<12;r++){
   const t=Math.PI*r/12,u=t+Math.PI/12
   beam(arc(s,t),arc(s,u),.048,metal)
   if(j)beam(arc(s-.7,t),arc(s-.7,u),.025,0x48867d,1.4)
  }
 }
 // 동쪽 끝벽(카카오 2025-10, 네이버 2025-06): 아래는 벽돌, 위는 푸른 회색 판, 가운데 흰 세로 틈
 k.box(8,0,.1,12,E(k,8)*2,h-12,.2,0xd3dbe6);for(let y=12;y<h;y+=1.9)k.box(8,0,.21,y,E(k,8)*2,.07,.04,0x98a3b0);for(let x=-6;x<8;x+=2)if(Math.abs(x)>.9)k.box(8,x,.21,12,.07,h-12,.04,0x98a3b0)
 k.box(8,0,.16,3,1.7,h-3,.28,0x33373b);for(let y=3;y<h-2;y+=3.1)k.box(8,0,.3,y,1.7,2.15,.1,0xf2f5f7)
}
designs[82]=k=>{
 // 화목관(카카오 2025-09, 네이버 2026-06): 연한 벽돌에 갈색 가로줄, 창마다 흰 가로대, 북쪽 가운데 좁은 유리칸
 const h=13;k.mass(k.p,0,h,{all:'terra/blank'},{cope:null,eave:.8,eaveColor:0x6a4d42});k.gable(k.p,1,h,2.6,0x6a4a40,.8)
 for(const j of [1,3]){const L=E(k,j),n=Math.round(L*2/3.1);for(let f=0;f<4;f++){k.box(j,0,.02,f*3.2+.25,2*L,.22,.06,0xa87764);k.box(j,0,.02,f*3.2+.62,2*L,.12,.06,0xa87764)
  for(let i=0;i<n;i++){const x=-L+(i+.5)*2*L/n;if(j===3&&Math.abs(x)<2)continue;paneWindow(k,j,x,f*3.2+.85,1.5,1.5,2);k.box(j,x,.06,f*3.2+2.38,1.75,.5,.12,0xf4f1ea)}}
  for(let i=0;i<=n;i+=4)k.box(j,-L+i*2*L/n,.12,0,.5,h-.4,.25,0xc99a86)}
 k.mass(k.rect(3,-1.6,1.6,1,-1),0,h+.6,{all:'terra/blank',0:'azure/cw/3.2'},{cope:0xe3d9c9})
 // 북쪽 사진에 문이 없어 현관은 안마당 쪽으로 둔다(위치 추정)
 k.porch(1,0,0,{w:7,d:3.2,h:3,color:WHITE,round:true,text:'화목관'});k.door(1,0,0,{w:3.4,canopy:0,path:5})
}
// 화학관: 크림색 띠벽과 이어진 창 5층, 서쪽 끝은 벽돌, 앞 언덕에 돌담과 히말라야시다
// 화학관 407동(네이버 2025-06·2026-06): 본동은 크림색 띠창 세 층 위에 벽돌 한 층, 동쪽 날개는 낮은 벽돌동과 번호탑
designs[83]=k=>{
 const H=15,m=k.pick(0,1,2,3,4,10,11,12),w=k.pick(4,5,6,7,8,9,10)
 const wall=[[11.1,'cream/wide/3.7'],[H,'umber/wide/3.7']]
 k.mass(m,0,H,{all:wall,0:'umber/pair/3.7',1:'umber/pair/3.7',6:'umber/blank',7:'umber/pair/3.7',4:'umber/blank'},{cope:0xe3d5b4})
 for(const j of [10,3]){for(const y of [3.7,7.4,11.1])k.box(j,0,.12,y-.75,2*E(k,j),1.1,.3,0xe8dfc4);pipes(k,j,[-18,-6,6,18],H,0xb0a89a)}
 k.mass(w,0,9.6,{all:'umber/blank'},{cope:0xd9cfb6})
 for(const j of [6,7,8]){const L=E(k,j)-1.6,n=Math.round(L/1.1);if(L<3)continue;for(let i=0;i<n;i++){const x=-L+(i+.5)*2*L/n;paneWindow(k,j,x,5,1.35,2,2,.06);k.box(j,x,.06,2.9,1.35,1.9,.1,0xe8dfc4);paneWindow(k,j,x,.9,1.35,1.7,2,.06)}}
 k.mass(k.rect(7,E(k,7)-4.4,E(k,7)-.2,2.2,-2.4),0,12.4,'umber/blank',{cope:0xd9cfb6});k.sign(7,E(k,7)-2.3,2.36,10.4,'407',1.2,'#efe9dc')
 k.box(7,1,1.6,3.2,6,.9,3.2,0xd9cfb6);k.door(7,1,0,{w:3,canopy:0,main:false})
 k.porch(10,0,0,{w:10,d:4,h:3.2,color:0xe3d5b4,text:'화 학 관'});k.door(10,0,0,{w:4.6,canopy:0,path:6});k.door(3,0,0,{main:false})
 for(const s of [-14,14]){const [x,z]=k.edge(10).at(s,13),r=k.edge(10).r;const g=level(x,z)-k.y0;for(let i=0;i<5;i++)k.part(x+Math.cos(r)*(i-2)*4,z-Math.sin(r)*(i-2)*4,g-.6,.12,2.9,.12,0x6f8a7a);k.part(x,z,g+2.2,20,.12,2.6,0x86a79a,r)}
}
designs[84]=k=>{
 // 109 도서관 휴게실(웹 사진, 촬영일 미상): 북동쪽 모서리의 녹색 유리 2층, 회색 돌벽, 내민 평지붕, 동쪽 나무 테라스
 const H=8.2,E2=E(k,2),N=E(k,3);k.mass(k.p,0,H,{all:'granite/wide/4'},{cope:null});k.mass(k.pull(2,1.1,k.pull(3,1.1)),H-.2,H+.7,'granite/blank',{cope:0xdcdad4,roof:0xc6c7c3})
 strip(k,2,-3,E2+.3,.9,H-.4,'teal/cw/3.7',.35);strip(k,3,-N-.3,-.6,.9,H-.4,'teal/cw/3.7',.35)
 k.box(3,N-.6,.6,0,1.1,H,1.2,0xe2e0da);k.box(3,2.2,.4,3.9,5,1.1,.6,0x3a4144);k.sign(3,.6,.75,4.1,'GS25',.8,'#ffffff');k.box(3,3.6,1.5,3.5,6.2,.14,2.8,0x5fa79a);k.sign(2,E2-2.6,.75,6.3,'109',1.3,'#f4f4f0')
 // 테라스와 난간
 {const y=1.3,q=k.rect(2,-4,E2-.6,4.6,.1);k.deck(q,y,0xb98d6c);for(const h of [.5,1.05])k.box(2,(E2-4.6)/2,4.5,y+h,E2+3.4,.07,.07,0x8fa9b0);for(let s=-4;s<E2-.5;s+=1.5)k.box(2,s,4.5,y,.08,1.1,.08,0x8fa9b0)}
 {const y=stoneFlight(k,3,k.p,7,2.6,5,.38,.15);k.deck(k.rect(3,-1,6.4,2.6,-.2),y,0xcfcdc6);k.door(3,2.4,.1,{w:3.4,y,canopy:0,known:true,path:6})}
}
// 510동으로 보이는 시설 창고(네이버 2026-06, 항공): 붉은 벽, 흰 기둥과 두꺼운 흰 처마, 큰 철문과 가로살 환기창
designs[85]=k=>{
 const p=k.p,low=[p[0],p[1],p[2],[102.3,342.2]],main=[[102.3,342.2],p[2],p[3],p[4],p[5],p[6],p[7]],fascia=0xe9e7e1,n=6
 k.mass(low,0,4.6,'brick/blank',{cope:fascia,roof:GREENROOF,autoRoof:false})
 k.mass(main,0,7.4,'cred/blank',{cope:null,eave:1.1,thick:1.1,eaveColor:fascia,roof:0xe4e6e4,autoRoof:false})
 const L=k.edge(n,main).L
 for(let i=0;i<7;i++){
  const w=L/7,s=-L/2+w*(i+.5)
  k.box(n,s-w/2+.25,.16,0,.55,6.6,.34,0xf6f5f0,cube,main);k.box(n,s,.1,4.3,w,.35,.2,0xf6f5f0,cube,main)
  k.box(n,s+.2,.08,4.6,w-.8,1.5,.14,0x6d7071,cube,main);for(let q=0;q<9;q++)k.box(n,s+.2+(q/8-.5)*(w-1.1),.17,4.65,.12,1.4,.06,0xd6d6cf,cube,main)
  for(const d of [-1,1])k.box(n,s+.2+d*.8,.12,0,1.55,4.1,.12,0xe2e3d6,cube,main)
 }
 // 낮은 서쪽 동의 셔터와 차양(카카오 2013-01)
 k.box(3,2,.35,3.3,5.6,1.3,.9,fascia,cube,low);k.box(3,1.2,.06,0,3,2.9,.1,0x85847e,cube,low);k.box(3,3.6,.06,0,1,2.2,.1,0x8c98a2,cube,low)
 k.box(3,0,.08,0,1.6,3.6,.1,0x7d6b59);
 k.door(7,16.2,0,{w:2.6,canopy:1.4,path:4})
}
designs[86]=k=>{
 // 실제로는 건물이 없는 주차장(네이버 2025-06, 항공사진). 번호와 윤곽만 보관하고 충돌과 지면 음영을 없앤다
 k.open(k.p);k.enter(4,0,0,{path:0})
 g.save();line(g,k.p);g.closePath();g.fillStyle=g.strokeStyle='#5d6063';g.lineWidth=3;g.fill();g.stroke();g.restore();groundTex.needsUpdate=true
}
designs[87]=k=>{
// 110번 표지가 있는 저층부. 7연 아치 바깥쪽은 주차장과 접한다.
 const w=E(k,0),brick=0x884f45
 k.mass(k.p,0,7.83,{all:'brick/blank',2:'brick/sparse/3.9'},{cope:0xc1bdac})
 const a=-w+5.7,b=w-4.7
 strip(k,0,a,b,.04,3.76,'smoke/cw/3.75',.13)
 k.arcade(0,a,b,7,4.48,.39,.31,brick,{flat:.4,pier:.48,head:.63})
 for(let i=0;i<7;i++){
 const s=a+.24+(i+.5)*(b-a-.48)/7
 k.box(0,s,.26,0,.09,3.87,.14,0x342d2b)
 k.box(0,s,.27,2.41,2.17,.091,.14,0x342d2b)
 }
 k.sign(0,-w+1.43,.23,6.96,'110',1.28,'#f3f0e7')
 for(let a=-9;a<11;a+=1.6)k.box(3,a,.052,4.6,.35,.19,.14,0x352c29)
 const s=w-1.87
 strip(k,0,s-2.48,s+2.76,0,3.97,'smoke/cw/3.9',1.64)
 k.box(0,s,2.27,3.66,7.81,1.02,4.68,0xbdbcb2)
 k.box(0,s,4.68,3.93,3.27,.33,.08,0x394349)
 k.door(0,s,1.71,{w:3.92,h:3.12,canopy:0,path:8,approach:18,steps:3})
}
designs[88]=k=>{
// 북문 옆 차고. 벽과 통과 영역이 같은 기둥 경계를 사용한다.
 const w=E(k,3),roof=0xc4cac7,d=12.2
 const arc=Array.from({length:25},(_,i)=>[-d*i/24,5.14+2.1*Math.sin(i*Math.PI/24)])
 k.profile(3,-w,w,[...arc,[-d,4.86],[0,4.86]],roof)
 for(let s=-w;s<w-.15;s+=1.32)k.profile(3,s,s+.075,[...arc,...arc.slice().reverse().map(([x,y])=>[x,y+.065])],0x8f9a99)
 k.mass(k.rect(3,-w,w,-10.7,-12),0,4.91,'cream/blank',{cope:null})
 for(const [a,b] of [[-w,-25],[-17,-3.89],[20.1,w]])k.mass(k.rect(3,a,b,0,-10.8),0,4.88,'cream/blank',{cope:null})
 for(const [a,b] of [[-25,-17],[-3.89,3.93],[3.93,11.99],[11.99,20.1]]){
  k.open(k.rect(3,a+.21,b-.21,.22,-10.57))
  k.box(3,(a+b)/2,-5.29,.032,b-a,.07,10.76,0x777777)
  for(const s of [a+.32,b-.32])k.box(3,s,-5.35,.105,.1,.015,10.6,0xdfd9be)
  k.box(3,(a+b)/2,-10.58,.23,b-a-.05,4.32,.13,0x3e4445)
  k.box(3,(a+b)/2,-4.26,4.56,b-a,.22,.56,STEEL)
 }
 for(const s of [-25,-17,-3.89,3.93,11.99,20.1]){
  k.columns(3,[s],-.11,0,4.88,.44,0xb9bdbb,false)
  k.box(3,s,.15,0,.45,.82,.1,0x656962)
 }
 courtPaving(k,3,k.p,-25,21,.05,9,false,.102)
 k.box(3,0,.28,4.62,2*w,.77,.73,0xdddacc)
 k.box(3,-7,.57,2.76,4,.17,1.3,0x989d9f)
 k.door(3,-7,0,{w:2.9,h:2.49,canopy:0,path:4})
 // 서쪽 끝 낮은 부속채와 길가 높은 창(카카오 2025-09·10)
 {const L=E(k,1),q=k.rect(1,-L+.1,L-.1,0,-7.4);k.mass(q,0,3.3,'cream/blank',{cope:0xe9e2d2,thick:.4});k.box(1,L-3,.06,.1,3,2.6,.1,0xa9b2b4);k.box(1,L-3,.13,.1,.05,2.6,.05,0x6d7577)
  for(const s of [-L+2.2,-.6])paneWindow(k,1,s,1.7,1,.95,2,.03)
  const M=E(k,5);for(let i=0;i<9;i++)paneWindow(k,5,-M+6+i*8.4,3.3,1.5,.8,2,.03)}
}
// 제1체육관 서쪽 2층 건물(네이버 2025-06): 벽돌 벽, 베이지 난간벽, 현관 위 긴 흰 발코니
designs[89]=k=>{
 const W=E(k,1),CR=0xddd6c4
 k.mass(k.p,0,6.9,{all:'brick/pair/3.4',1:'brick/blank'},{cope:null});k.mass(k.rect(1,-W-.25,W+.25,.3,-11.7),6.9,7.8,'cream/blank',{cope:CR})
 k.mass(k.rect(1,-7.6,1.6,.42,-.4),6.9,8.3,'cream/blank',{cope:CR})
 k.box(1,0,.45,3.05,2*W+.5,.75,.9,0xe9e7de);k.box(1,-3,.75,3.05,9.6,1.05,1.5,0xf0eee6)
 for(let i=0;i<14;i++)k.box(1,-7.3+i*.66,1.53,3.1,.32,.42,.12,0xcfcabd)
 for(const x of [-W+.2,-7.7,1.7,5.4,W-.2])k.box(1,x,.3,0,.32,6.9,.5,CR)
 glazing(k,1,-7.2,1.2,[[4.3,6.2,0]],.1,WHITE,1.05,.8);for(const [x,w] of [[-9.6,2.4],[3.5,2.6],[8.4,3]])paneWindow(k,1,x,4.4,w,1.5,w>2.8?3:2,.05)
 for(const [x,w] of [[-9.6,2.4],[3.5,2.4],[8.4,2.4]])paneWindow(k,1,x,1,w,1.3,2,.05)
 k.door(1,-3,0,{w:4.2,h:2.7,canopy:0,known:true,path:5})
}
designs[90]=k=>{k.mass(k.p,0,3.4,'cream/pair/3.4',{cope:null});k.gable(k.p,1,3.4,1.1,0x6b6f74,.5);/* 짙은 회색 지붕은 항공사진 기준, 벽은 추정 */k.box(1,0,1,3,E(k,1)*2,.2,2.4,0x3f7a5a);k.door(1,0,0,{w:2.4,canopy:0})}
// 91·92 정문 우측 C-루프 빨간 링 로고 수위실은 상단에 정의됨
// 미래융합과학관: 흰 콘크리트 주차 데크와 원기둥 위로 뜬 파란 유리 5층
designs[93]=k=>{
 const W=E(k,1);k.mass(k.pull(1,9),0,5.2,{all:'conc/blank',5:'smoke/cw/5.2'},{cope:null})
 // 남쪽 주차장(카카오 2025-09, 네이버 2025-06): 위아래로 트인 두 단, 회색 판 난간벽과 난간
 k.mass(k.rect(1,-W+.3,W-.3,.5,-9),2.55,2.85,'conc/blank',{cope:null});k.box(1,0,.56,2.35,W*2-.6,1.25,.16,0xb4b8b6)
 for(let i=0;i<=26;i++)k.box(1,-W+.4+i*(W*2-.8)/26,.6,2.4,.03,1.15,.18,0x8d9290)
 for(const y of [3.85,4.1,4.35])k.box(1,0,.56,y,W*2-.6,.05,.05,0x8f9698)
 k.mass(k.p,5.2,6.6,'paint/blank',{cope:WHITE,soffit:0x9a9d9a});k.mass(k.p,6.6,24,{all:'sky/cw/4.2',5:'wtile/ribbon/4.2',4:'wtile/blank',3:'sky/cwband/4.2'},{cope:0xd5dbdd});for(let i=0;i<=18;i++)k.box(1,-W+.3+i*(W*2-.6)/18,.2,6.6,.18,17.4,.5,0xd9dfe1)
 k.columns(1,[-.94,-.66,-.38,-.1,.18,.46,.74,.96].map(f=>f*W),-1.4,0,5.3,1.3,0xe2e2dd);for(const s of [-.94,-.66,-.38,-.1,.18,.46,.74,.96])k.box(1,s*W,-1.4,1.2,1.34,.7,1.34,0xe0b92c,pole);k.box(1,0,.1,-1.5,W*2,2.5,.3,0xd8d6cd);k.mass(k.rect(5,-14,14,-4,-18),24,28,'metal/blank')
 k.porch(5,0,0,{w:14,d:6,h:4,color:0xdfe1de,n:4,round:true,text:'미래융합과학관'});k.door(5,0,0,{w:8,h:3.2,canopy:0,path:10});k.door(3,0,0,{main:false,w:4})
}
}
