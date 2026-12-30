// 지형지물: 잔디 언덕, 옹벽과 석축, 경사 계단, 화단과 관목, 풀잎, 운동장 시설, 벤치, 볼라드, 건물 표지판
// 학교별 설정은 designs/<학교>.js의 land에 적는다.
// land.rise = {건물번호: [높이 m, 'stone'|'concrete'|'grass']}: 로드뷰에서 길보다 높게 앉은 건물
// land.paver: 1 회색 판석, 2 작은 점토블록, 8 붉은 벽돌. land.court = {구역번호:[코트 색, 바깥 색]}
// land.plateau = [[구역번호, 높이, 옹벽 재질]]: 옹벽 위에 올라앉은 운동장. land.guard = 노란 차단석을 놓을 선
const land={forecourts:[],rise:{},hedge:.22,sign:null,edgeLine:false,nets:[],bloom:null,extra:[],court:{},plateau:[],guard:[],paver:0,wildlight:[],dirt:{},islet:[],lotus:[],willow:[],water:{},level:[],gateZones:[],beyond:[],paved:[]}
// 종목별 바닥 색 [코트, 바깥]
function courtColor(kind,sport,i){
 if(land.court[i])return land.court[i]
 if(kind==='track')return [0xa84f3c,0xa84f3c]
 if(/basket/.test(sport)&&!/soccer/.test(sport))return [0x4a7f6a,0x9a5442]
 if(/tennis/.test(sport))return [0x3f6f9e,0x477a5c]
 if(/volley|jokgu|badminton/.test(sport))return [0x4a7f6a,0x55806a]
 if(/baseball/.test(sport)&&!/soccer/.test(sport))return [0x7c9a5a,0x7c9a5a]
 return [0x5c8a4e,0x5c8a4e]
}
// 구역 하나를 표준 육상 트랙으로 바꾼다. 가운데 잔디밭은 축구장이 된다. field를 주면 그 구역을 잔디밭으로 쓴다.
function stadium(track,field,{lanes=8,lane=1.22,pad=0,court}={}){
 const p=D.areas[track][1],f=parkingFrame(p)
 let W=(f.u1-f.u0)/2-pad,H=(f.v1-f.v0)/2-pad;const cu=(f.u0+f.u1)/2,cv=(f.v0+f.v1)/2,tall=H>W;if(tall)[W,H]=[H,W]
 const oval=o=>{const R=H-o,a=Math.max(1,W-H);return Array.from({length:64},(_,i)=>{const side=i<32?1:-1,t=(i%32)/31*Math.PI-Math.PI/2,u=side*(a+Math.cos(t)*R),v=side*Math.sin(t)*R,[x,z]=tall?[-v,u]:[u,v];return [(cu+x)*f.c+(cv+z)*f.s,-(cu+x)*f.s+(cv+z)*f.c]})}
 const inner=oval(lanes*lane+.6);D.areas[track]=['track',oval(0),'running'];D.areas[track].lanes=Array.from({length:lanes+1},(_,i)=>oval(.3+i*lane))
 if(field===undefined)D.areas.push(['pitch',inner,'soccer']);else D.areas[field]=['pitch',inner,'soccer']
 land.level.push(track);D.areas[track].frame={cu,cv,W,H,tall,...{c:f.c,s:f.s,r:f.r}}
 return D.areas[track].frame
}
// 숲속 길은 흙길로 그린다.
const woods=D.areas.filter(a=>a[0]==='wood'||a[0]==='forest')
function onTrail(a,b){const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;return woods.some(w=>inside(w[1],x,z))}
const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
function edgeDistance(p,x,z){
 let d=1e9
 for(let i=0;i<p.length;i++){const [a,b]=p[i],[c,e]=p[(i+1)%p.length],[u,v]=closestPoint(x,z,a,b,c,e);d=Math.min(d,Math.hypot(x-u,z-v))}
 return d
}
// 지면 높이 격자. 화면의 지면 삼각형과 똑같이 보간해서 길과 잔디가 서로 뚫고 나오지 않는다.
let GN=320,heights
function elevation(x,z){
 const u=Math.min(63.999,Math.max(0,(x/D.size+.5)*64)),v=Math.min(63.999,Math.max(0,(z/D.size+.5)*64)),i=Math.floor(u),j=Math.floor(v)
 const row=k=>D.elev[k][i]+(D.elev[k][i+1]-D.elev[k][i])*(u-i)
 return row(j)+(row(j+1)-row(j))*(v-j)
}
// 확인된 지점 또는 종단선 주변만 분할한다. 선 옆의 평탄부부터 기존 지면까지 완만하게 잇는다.
let localCells=null
function makeLocalCells(){
 if(!measured.terrain?.length)return null
 const size=D.size,cell=size/GN,tiles=new Map()
 const index=v=>clamp(Math.floor((v+size/2)/cell),0,GN-1)
 for(const row of measured.terrain){
  const {radius,points,step}=row
  const n=Math.max(2,2**Math.ceil(Math.log2(cell/step)))
  for(let i=1;i<=Math.max(1,points.length-1);i++){
   const a=points[i-1],b=points[i]||a
   const range=k=>[index(Math.min(a[k],b[k])-radius),index(Math.max(a[k],b[k])+radius)]
   const [l,r]=range(0),[t,h]=range(1)
   for(let z=t;z<=h;z++)for(let x=l;x<=r;x++){
    const X=(x+.5)*cell-size/2,Z=(z+.5)*cell-size/2
    const [u,v]=closestPoint(X,Z,a[0],a[1],b[0],b[1])
    if(Math.hypot(u-X,v-Z)>radius+cell*.71)continue
    const key=z*GN+x
    if(!tiles.has(key))tiles.set(key,{x,z,n,lines:[]})
    const tile=tiles.get(key)
    tile.n=Math.max(tile.n,n)
    tile.lines.push({row,a,b})
   }
  }
 }
 let count=0
 for(const tile of tiles.values()){
  count+=(tile.n+1)**2
  if(count>2000000)throw Error('국소 지형 정점 200만 초과 · 범위와 간격을 확인하세요.')
 }
 for(const {x,z,n,lines} of tiles.values()){
  const tile=tiles.get(z*GN+x)
  tile.y=new Float32Array((n+1)**2)
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
   const X=(x+i/n)*cell-size/2,Z=(z+j/n)*cell-size/2
   let closest=Infinity,weight=0,height=0
   for(const {row,a,b} of lines){
    const dx=b[0]-a[0],dz=b[1]-a[1]
    const t=clamp(((X-a[0])*dx+(Z-a[1])*dz)/(dx*dx+dz*dz||1),0,1)
    const d=Math.hypot(X-a[0]-dx*t,Z-a[1]-dz*t)
    if(d>=row.radius||d>=closest)continue
    closest=d
    weight=1-smooth((d-(row.flat||0))/(row.radius-(row.flat||0)))
    height=lerp(a[2],b[2],t)
   }
   tile.y[j*(n+1)+i]=lerp(groundAt(X,Z),height,weight)
  }
 }
 // 분할 수가 다른 이웃의 경계는 성긴 쪽의 선형 보간을 따른다.
 for(const {x,z,n,y} of tiles.values()){
  for(const [key,start,stride] of [[x?z*GN+x-1:-1,0,n+1],[x<GN-1?z*GN+x+1:-1,n,n+1],[(z-1)*GN+x,0,1],[(z+1)*GN+x,n*(n+1),1]]){
   const gap=n/(tiles.get(key)?.n||1)
   if(gap<=1)continue
   for(let k=1;k<n;k++)if(k%gap){
    const a=start+(k-k%gap)*stride
    y[start+k*stride]=lerp(y[a],y[a+gap*stride],(k%gap)/gap)
   }
  }
  delete tiles.get(z*GN+x).lines
 }
 return tiles
}
function refineTerrain(geo,l=0,t=0,cols=GN,rows=GN){
 if(!localCells)return
 const p=geo.attributes.position,uv=geo.attributes.uv,cell=D.size/GN
 let extra=0,nidx=0
 for(const tile of localCells.values())if(tile.x>=l&&tile.x<l+cols&&tile.z>=t&&tile.z<t+rows){
  extra+=(tile.n+1)**2
  nidx+=6*(tile.n**2-1)
 }
 if(!extra)return
 const xyz=new Float32Array(3*(p.count+extra)),tex=new Float32Array(2*(p.count+extra)),idx=new Uint32Array(6*rows*cols+nidx)
 xyz.set(p.array);tex.set(uv.array)
 let offset=0,next=p.count
 function quad(a,b,c,d){idx[offset++]=a;idx[offset++]=b;idx[offset++]=d;idx[offset++]=b;idx[offset++]=c;idx[offset++]=d}
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const tile=localCells.get((j+t)*GN+i+l),base=j*(cols+1)+i
  if(!tile){quad(base,base+cols+1,base+cols+2,base+1);continue}
  const {x,z,n,y}=tile
  for(let v=0;v<=n;v++)for(let u=0;u<=n;u++){
   xyz[next*3]=(x+u/n)*cell-D.size/2;xyz[next*3+1]=y[v*(n+1)+u];xyz[next*3+2]=(z+v/n)*cell-D.size/2
   tex[next*2]=(i+u/n)/cols;tex[next*2+1]=1-(j+v/n)/rows
   if(u<n&&v<n)quad(next,next+n+1,next+n+2,next+1)
   next++
  }
 }
 geo.setAttribute('position',new T.BufferAttribute(xyz,3))
 geo.setAttribute('uv',new T.BufferAttribute(tex,2))
 geo.deleteAttribute('normal')
 geo.setIndex(new T.BufferAttribute(idx,1))
}

// 잘게 나눈 지면에서 평평한 칸을 합친다. 높이 3mm와 음영 차이를 넘는 곳은 그대로 두고, 맞닿은 칸의 점을 공유해 틈을 막는다.
function thinTerrain(geo,eps=.003,bend=.03){
 if(!localCells)return
 const P=geo.attributes.position.array,U=geo.attributes.uv.array,N=geo.attributes.normal.array,old=geo.index.array
 const used=new Set(),leaves=[],unit=5040
 // n은 5040의 약수가 아니어도 되도록 반올림한 격자 위치를 공통 열쇠로 쓴다.
 const key=(t,u,v)=>(t.x*unit+Math.round(u*unit/t.n))*(GN*unit+1)+t.z*unit+Math.round(v*unit/t.n)
 let next=(GN+1)**2
 for(let j=0;j<GN;j++)for(let i=0;i<GN;i++){
  const t=localCells.get(j*GN+i)
  if(!t)continue
  const n=t.n,at=(u,v)=>next+v*(n+1)+u
  const flat=(l,r,a,b)=>{
   const A=at(l,a),B=at(r,a),C=at(l,b),D=at(r,b)
   for(let v=a;v<=b;v++)for(let u=l;u<=r;u++){
    // 원래 격자와 같은 대각선으로 나눈 두 삼각형에서 보간한다.
    const f=(u-l)/(r-l),g=(v-a)/(b-a),low=f+g<=1,q=at(u,v)*3
    const mix=(Z,k)=>low?Z[A*3+k]*(1-f-g)+Z[B*3+k]*f+Z[C*3+k]*g:Z[D*3+k]*(f+g-1)+Z[C*3+k]*(1-f)+Z[B*3+k]*(1-g)
    if(Math.abs(P[q+1]-mix(P,1))>eps)return false
    for(let k=0;k<3;k++)if(Math.abs(N[q+k]-mix(N,k))>bend)return false
   }
   return true
  }
  const split=(l,r,a,b)=>{
   if(r-l===1&&b-a===1||flat(l,r,a,b)){
    leaves.push([t,next,l,r,a,b])
    for(const [u,v] of [[l,a],[r,a],[l,b],[r,b]])used.add(key(t,u,v))
    return
   }
   const m=r-l>1?l+r>>1:0,h=b-a>1?a+b>>1:0
   for(const [c,d] of m?[[l,m],[m,r]]:[[l,r]])for(const [e,f] of h?[[a,h],[h,b]]:[[a,b]])split(c,d,e,f)
  }
  split(0,n,0,n)
  next+=(n+1)**2
 }
 const idx=[],place=new Int32Array(P.length/3).fill(-1),keep=[]
 const point=q=>{if(place[q]<0){place[q]=keep.length;keep.push(q)}idx.push(place[q])}
 // 나누지 않은 바탕 칸은 원래 삼각형을 쓴다.
 const base=(GN+1)**2
 for(let i=0;i<old.length;i+=3)if(old[i]<base)for(let k=0;k<3;k++)point(old[i+k])
 for(const [t,start,l,r,a,b] of leaves){
  const at=(u,v)=>start+v*(t.n+1)+u
  // 꼭짓점에서 두 변을 따라 이웃이 쓰는 점을 모으고 대각선까지 지그재그로 잇는다.
  const leg=(u,v,du,dv,n)=>{const p=[];for(let k=0;k<=n;k++)if(!k||k===n||used.has(key(t,u+du*k,v+dv*k)))p.push([at(u+du*k,v+dv*k),k/n]);return p}
  for(const [p,q] of [[leg(l,a,1,0,r-l),leg(l,a,0,1,b-a)],[leg(r,b,-1,0,r-l),leg(r,b,0,-1,b-a)]]){
   let x=1,y=1
   point(p[0][0]);point(q[1][0]);point(p[1][0])
   while(x<p.length-1||y<q.length-1){
    point(p[x][0]);point(q[y][0])
    if(y===q.length-1||x<p.length-1&&p[x+1][1]<=q[y+1][1])point(p[++x][0])
    else point(q[++y][0])
   }
  }
 }
 const xyz=new Float32Array(keep.length*3),nor=new Float32Array(keep.length*3),tex=new Float32Array(keep.length*2)
 keep.forEach((q,i)=>{for(let k=0;k<3;k++){xyz[i*3+k]=P[q*3+k];nor[i*3+k]=N[q*3+k]}tex[i*2]=U[q*2];tex[i*2+1]=U[q*2+1]})
 geo.setAttribute('position',new T.BufferAttribute(xyz,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3));geo.setAttribute('uv',new T.BufferAttribute(tex,2))
 geo.setIndex(new T.BufferAttribute(new Uint32Array(idx),1))
}

function shapeGround(){
 localCells=null
 if(Object.keys(land.rise).length||land.plateau.length)GN=480
 heights=new Float32Array((GN+1)**2)
 const n=GN+1,S=D.size,cell=S/GN
 for(let j=0;j<n;j++)for(let i=0;i<n;i++)heights[j*n+i]=elevation(i*cell-S/2,j*cell-S/2)
 // 트랙이 있는 운동장은 완만한 한 평면으로 고르고 둘레 12m에서 원래 땅과 잇는다.
 for(const id of land.level){
 if(land.plateau.some(q=>q[0]===id))continue
 const p=D.areas[id][1],xs=p.map(q=>q[0]),zs=p.map(q=>q[1]),box=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)],mx=(box[0]+box[2])/2,mz=(box[1]+box[3])/2,cells=[]
 let c=0,h=0,xx=0,zz=0,xz=0,xh=0,zh=0
 for(let j=Math.max(0,Math.floor((box[1]-12+S/2)/cell));j<=Math.min(GN,(box[3]+12+S/2)/cell);j++)for(let k=Math.max(0,Math.floor((box[0]-12+S/2)/cell));k<=Math.min(GN,(box[2]+12+S/2)/cell);k++){
 const x=k*cell-S/2,z=j*cell-S/2,far=inside(p,x,z)?0:edgeDistance(p,x,z),q=j*n+k;if(far>12)continue
 cells.push([q,x-mx,z-mz,far]);if(!far){c++;h+=heights[q]}
 }
 h/=c;for(const [q,x,z,far] of cells)if(!far){xx+=x*x;zz+=z*z;xz+=x*z;xh+=x*(heights[q]-h);zh+=z*(heights[q]-h)}
 const det=xx*zz-xz*xz,A=clamp((xh*zz-zh*xz)/det,-.012,.012),B=clamp((zh*xx-xh*xz)/det,-.012,.012)
 for(const [q,x,z,far] of cells)heights[q]=lerp(h+A*x+B*z,heights[q],smooth((far-2.5)/9.5))
 }
 for(const [i,H] of land.plateau){
 const p=D.areas[i][1],mean=p.reduce((q,[x,z])=>q+elevation(x,z),0)/p.length,top=mean+H,xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
 for(let j=0;j<n;j++)for(let k=0;k<n;k++){const x=k*cell-S/2,z=j*cell-S/2;if(x<Math.min(...xs)-4||x>Math.max(...xs)+4||z<Math.min(...zs)-4||z>Math.max(...zs)+4)continue;if(inside(p,x,z)||edgeDistance(p,x,z)<2.4)heights[j*n+k]=top}
 }
 for(const [id,[H,type]] of Object.entries(land.rise)){
 const p=D.buildings[id][2],xs=p.map(q=>q[0]),zs=p.map(q=>q[1]),R=30,box=[Math.min(...xs)-R,Math.min(...zs)-R,Math.max(...xs)+R,Math.max(...zs)+R]
 const segs=[]
 for(const [w,r,o] of D.roads)if(campusSpec.vehicle(w,o))for(let i=1;i<r.length;i++){const [a,b]=r[i-1],[c,d]=r[i];if(Math.min(a,c)<box[2]+14&&Math.max(a,c)>box[0]-14&&Math.min(b,d)<box[3]+14&&Math.max(b,d)>box[1]-14)segs.push([a,b,c,d,w/2])}
 const flat=D.areas.filter(a=>['pitch','track','water','parking','sand'].includes(a[0]))
 const ramp=type==='stone'||type==='boulder'?3:type==='concrete'?6:9
 for(let j=Math.max(0,Math.floor((box[1]+S/2)/cell));j<=Math.min(GN,(box[3]+S/2)/cell);j++)for(let i=Math.max(0,Math.floor((box[0]+S/2)/cell));i<=Math.min(GN,(box[2]+S/2)/cell);i++){
 const x=i*cell-S/2,z=j*cell-S/2,near=inside(p,x,z)?0:edgeDistance(p,x,z)
 if(near>R)continue
 let road=99
 for(const [a,b,c,d,w] of segs){const [u,v]=closestPoint(x,z,a,b,c,d);road=Math.min(road,Math.hypot(x-u,z-v)-w)}
 for(const [,q] of flat)road=Math.min(road,inside(q,x,z)?0:edgeDistance(q,x,z)+3)
 const h=H*smooth((road-3.4)/ramp)*(1-smooth((near-11)/(R-11))),k=j*n+i
 heights[k]=Math.max(heights[k],elevation(x,z)+h)
 }
 }
 // 출입구 앞 국소 정지. 벽 안쪽과 계단 하부를 한 높이로 맞추고 바깥쪽은 기존 경사에 잇는다.
 for(const [id,edge,depth,margin,foundation] of land.forecourts){
 const poly=D.buildings[id][2],[x,z]=poly[edge],[u,v]=poly[(edge+1)%poly.length]
 const dx=u-x,dz=v-z,len=Math.hypot(dx,dz),mx=(x+u)/2,mz=(z+v)/2
 const target=groundAt(mx,mz)
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
 const a=i*cell-S/2-mx,b=j*cell-S/2-mz
 const dist=Math.hypot(Math.max(0,Math.abs(a*dx+b*dz)/len-len/2),Math.max(0,Math.abs(b*dx-a*dz)/len-depth))
 if(dist>=margin&&(!foundation||dist>foundation+margin))continue
 const gap=foundation?Math.min(dist,inside(poly,a+mx,b+mz)?0:edgeDistance(poly,a+mx,b+mz)):dist
 if(gap<margin)heights[j*n+i]=lerp(target,heights[j*n+i],smooth(gap/margin))
 }
 }
 // DEM 보간에서 경사가 큰 주출입구만 고른다. 계단은 유지하고 문 앞 지면을 수평에 가깝게 잇는다.
 // entryPads = [모델 번호, 문 중심에서 바깥쪽 1.2m 지점 x,z]. 인접한 문은 먼저 원래 높이를 읽는다.
 const pads=(D.entryPads||[]).map(([id,x,z,group])=>[x,z,groundAt(x,z),group])
 const inner=1.65+cell*1.1,outer=inner+8.5
 // 좁은 골목에서 마주 보는 입구는 가까운 현관과 높이를 나눠 보정 영역이 서로 덮이는 현상을 줄인다.
 for(const [x,z,base,group] of pads){
 const neighbors=pads.filter(([u,v,_,g])=>group?group===g:!g&&Math.hypot(x-u,z-v)<13.5)
 const h=neighbors.length>1?neighbors.reduce((s,q)=>s+q[2],0)/neighbors.length:base
 const cx=(x+S/2)/cell,cz=(z+S/2)/cell,r=outer/cell
 for(let j=Math.max(0,Math.ceil(cz-r));j<=Math.min(GN,cz+r);j++)
 for(let i=Math.max(0,Math.ceil(cx-r));i<=Math.min(GN,cx+r);i++){
 const dist=Math.hypot(i-cx,j-cz)*cell
 if(dist>=outer)continue
 const q=j*n+i
 heights[q]=lerp(h,heights[q],smooth((dist-inner)/(outer-inner)))
 }
 }
 digPonds()
 localCells=makeLocalCells()
}
// 연못은 바닥을 파고 수면을 평평하게 놓는다. 물가 높이 차이가 큰 하천은 지면을 따라 그린다.
function digPonds(){
 const n=GN+1,S=D.size,cell=S/GN
 for(const a of D.areas)if(a[0]==='water'){
 const p=a[1],e=p.map(([x,z])=>groundAt(x,z)),low=Math.min(...e),fixed=measured.water?.find(w=>D.areas[w.id]===a);if(!fixed&&Math.max(...e)-low>5)continue
 a.level=fixed?.level??(low-.12);const xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
 for(let j=Math.max(0,Math.floor((Math.min(...zs)+S/2)/cell));j<=Math.min(GN,(Math.max(...zs)+S/2)/cell);j++)for(let i=Math.max(0,Math.floor((Math.min(...xs)+S/2)/cell));i<=Math.min(GN,(Math.max(...xs)+S/2)/cell);i++){
 const x=i*cell-S/2,z=j*cell-S/2;if(inside(p,x,z)){let h=a.level-.25-.8*smooth(edgeDistance(p,x,z)/6);for(const [u,v,r] of land.islet){const q=Math.hypot(x-u,z-v);if(q<r+2.5)h=Math.max(h,lerp(a.level+.75,a.level-.6,smooth((q-r*.55)/(r*.45+1.2))))}heights[j*n+i]=h}}
 }
}
let ripple
function waterMaterial(baseHex=0x234c54,stream=false){
 if(!ripple){const c=surface(256,256),d=c.createImageData(256,256);for(let y=0;y<256;y++)for(let x=0;x<256;x++){let u=0,v=0;for(const [f,g,s] of [[3,5,1],[7,-4,.7],[-5,11,.5],[13,9,.35],[17,-15,.25]]){const t=(x*f+y*g)/256*6.2832+f;u+=Math.cos(t)*s*f*.05;v+=Math.cos(t)*s*g*.05}const i=(y*256+x)*4;d.data[i]=128+u*70;d.data[i+1]=128+v*70;d.data[i+2]=250;d.data[i+3]=255}c.putImageData(d,0,0);ripple=texture(c);ripple.colorSpace=T.NoColorSpace;ripple.wrapS=ripple.wrapT=T.RepeatWrapping}
 const deep=new T.Color(baseHex),shallow=deep.clone().lerp(new T.Color(0x5f8f7b),.52)
 const mat=new T.MeshStandardMaterial({color:0xffffff,roughness:.09,metalness:.14,normalMap:ripple,normalScale:new T.Vector2(.22,.22),envMapIntensity:1.45,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{uDeep:{value:deep},uShallow:{value:shallow},uSunDir:{value:new T.Vector3(-1,1.45,.64).normalize()}})
  s.vertexShader=(stream?'':'attribute float aShore;\n')+'varying float vShore;varying vec3 vWater;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvShore='+(stream?'2.8':'aShore')+';vWater=(modelMatrix*vec4(position,1.)).xyz;')
  s.fragmentShader=`varying float vShore;varying vec3 vWater;uniform vec3 uDeep,uShallow,uSunDir;
  float wh21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float wnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wh21(i),wh21(i+vec2(1,0)),f.x),mix(wh21(i+vec2(0,1)),wh21(i+vec2(1,1)),f.x),f.y);}
  `+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  {
   vec2 q=vWater.xz;
   float sh=clamp(vShore/5.8,0.,1.);
   float wave=wnoise(q*.36)*.5+wnoise(q*.95+vec2(3.1,1.7))*.35+wnoise(q*2.3)*.15;
   vec3 col=mix(uShallow,uDeep,smoothstep(0.,1.,sh));
   col*=.9+.18*wave;
   float foam=(1.-smoothstep(.02,.38,vShore))*smoothstep(.45,.85,wnoise(q*1.6+vShore*2.));
   col=mix(col,vec3(.82,.88,.87),foam*.16);
   vec3 V=normalize(cameraPosition-vWater);
   float fres=pow(1.-clamp(V.y,0.,1.),3.4);
   vec3 skyR=mix(vec3(.64,.78,.88),vec3(.26,.48,.72),clamp(V.y*1.2,0.,1.));
   col=mix(col,skyR,fres*.56);
   vec3 H=normalize(uSunDir+V);
   vec3 N=normalize(vec3((wnoise(q*1.6)-.5)*.14,1.,(wnoise(q*1.6+vec2(9.2,4.1))-.5)*.14));
   float glint=pow(max(0.,dot(N,H)),110.)*.55;
   diffuseColor.rgb*=col+vec3(1.,.96,.86)*glint;
  }`)
 }
 mat.customProgramCacheKey=()=>'lake-'+baseHex+(stream?'-s':'')
 return mat
}
function ponds(){
 const reeds=[]
 for(const a of D.areas)if(a[0]==='water'&&a.level!==undefined){
 const p=a[1],base=new T.ShapeGeometry(new T.Shape(p.map(([x,z])=>new T.Vector2(x,-z)))).rotateX(-Math.PI/2).toNonIndexed()
 const ps=base.attributes.position,xyz=[],uv=[],shore=[]
 const shoreDist=(x,z)=>{let d=edgeDistance(p,x,z);for(const [u,v,r] of land.islet)d=Math.min(d,Math.max(0,Math.hypot(x-u,z-v)-r));return d}
 function sub(A,B,C,deep){
  const ab=A.distanceTo(B),bc=B.distanceTo(C),ca=C.distanceTo(A)
  if(Math.max(ab,bc,ca)>3.6&&deep<11){
   if(bc>=ab&&bc>=ca)[A,B,C]=[B,C,A];else if(ca>=ab)[A,B,C]=[C,A,B]
   const M=A.clone().lerp(B,.5);sub(A,M,C,deep+1);sub(M,B,C,deep+1);return
  }
  for(const q of [A,B,C]){xyz.push(q.x,a.level,q.z);uv.push(q.x/8,q.z/8);shore.push(shoreDist(q.x,q.z))}
 }
 for(let i=0;i<ps.count;i+=3)sub(...[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(ps,i+j)),0)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('aShore',new T.Float32BufferAttribute(shore,1));g.computeVertexNormals()
 const m=new T.Mesh(g,waterMaterial(land.water[D.areas.indexOf(a)]||0x214c54));m.receiveShadow=true;model.add(m)
 // 물가 갈대·부들 무리와 목재 수변 데크(큰 호수)
 const area=Math.abs(T.ShapeUtils.area(shapePoints(p)))
 let deckDone=false
 for(let i=0;i<p.length;i++){
  const [x1,z1]=p[i],[x2,z2]=p[(i+1)%p.length],L=Math.hypot(x2-x1,z2-z1),r=-Math.atan2(z2-z1,x2-x1)
  const mx=(x1+x2)/2,mz=(z1+z2)/2,nx=-(z2-z1)/(L||1),nz=(x2-x1)/(L||1),inS=inside(p,mx+nx*.6,mz+nz*.6)?1:-1
  if(!deckDone&&area>1600&&L>9&&!onLane(mx-nx*inS*2,mz-nz*inS*2,-1,1.5)){
   deckDone=true
   const W=Math.min(11,L*.65),D2=3.4,y=a.level+.38
   const cx=mx+nx*inS*.7,cz=mz+nz*inS*.7
   part(cx,y,cz,W,.14,D2,0x8d6847,r)
   for(let k=-W/2+.3;k<=W/2-.3;k+=.45)part(cx+Math.cos(r)*k,y+.145,cz-Math.sin(r)*k,.36,.02,D2-.1,k%1?0x9c7652:0x825e3f,r)
   for(const a1 of [-W/2+.25,0,W/2-.25])for(const b1 of [-D2/2+.25,D2/2-.25]){const u=cx+Math.cos(r)*a1+Math.sin(r)*b1,v=cz-Math.sin(r)*a1+Math.cos(r)*b1;part(u,a.level-.9,v,.16,1.3,.16,0x5a4432,0,pole)}
   for(const a1 of [-W/2+.2,W/2-.2]){const u=cx+Math.cos(r)*a1,v=cz-Math.sin(r)*a1;for(const b1 of [-D2/2+.15,D2/2-.15])part(u+Math.sin(r)*b1,y+.14,v+Math.cos(r)*b1,.08,.95,.08,0x5d4532,0,pole)}
   const ox=nx*inS*(D2/2-.15),oz=nz*inS*(D2/2-.15)
   for(let k=0;k<=4;k++){const s=-W/2+.2+k*(W-.4)/4,u=cx+Math.cos(r)*s+ox,v=cz-Math.sin(r)*s+oz;part(u,y+.14,v,.08,.95,.08,0x5d4532,0,pole)}
   beam([cx-Math.cos(r)*(W/2-.2)+ox,y+1.06,cz+Math.sin(r)*(W/2-.2)+oz],[cx+Math.cos(r)*(W/2-.2)+ox,y+1.06,cz-Math.sin(r)*(W/2-.2)+oz],.08,0x7d5c3e)
   beam([cx-Math.cos(r)*(W/2-.2)+ox,y+.62,cz+Math.sin(r)*(W/2-.2)+oz],[cx+Math.cos(r)*(W/2-.2)+ox,y+.62,cz-Math.sin(r)*(W/2-.2)+oz],.05,0x6e5138)
  }
  for(let s=.6;s<L;s+=1.4){
   if(rand()>.32)continue
   const u=lerp(x1,x2,s/L)+nx*inS*(.2+rand()*.9),v=lerp(z1,z2,s/L)+nz*inS*(.2+rand()*.9)
   if(inside(p,u,v))reeds.push([u,a.level-.08,v,.85+rand()*.65])
  }
 }
 }
 if(reeds.length){
  const xyz=[],col=[]
  for(let i=0;i<7;i++){const a=i/7*6.283+rand()*.4,r=.04+rand()*.14,lean=.08+rand()*.16,h=.7+rand()*.5,w=.025;xyz.push(Math.cos(a)*r-w,0,Math.sin(a)*r,Math.cos(a)*r+w,0,Math.sin(a)*r,Math.cos(a)*(r+lean),h,Math.sin(a)*(r+lean));col.push(.42,.48,.26,.42,.48,.26,.68,.72,.38)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals()
  const m=new T.InstancedMesh(g,matte(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.95})),reeds.length),c=new T.Color()
  reeds.forEach(([x,y,z,h],i)=>{dummy.position.set(x,y,z);dummy.rotation.set(0,rand()*6.283,0);dummy.scale.set(1.2,h,1.2);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);m.setColorAt(i,c.setHSL(.22+rand()*.06,.28+rand()*.15,.46+rand()*.14))})
  model.add(m)
 }
}
function groundAt(x,z){
 const n=GN+1,S=D.size,u=Math.min(GN-.0001,Math.max(0,(x/S+.5)*GN)),v=Math.min(GN-.0001,Math.max(0,(z/S+.5)*GN)),i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j
 const tile=localCells?.get(j*GN+i)
 if(tile){
  const s=tile.n+1,U=f*tile.n,V=g*tile.n,k=Math.floor(U),l=Math.floor(V),q=l*s+k
  const F=U-k,G=V-l,a=tile.y[q],b=tile.y[q+s],c=tile.y[q+s+1],d=tile.y[q+1]
  return F+G<=1?a+F*(d-a)+G*(b-a):c+(1-F)*(b-c)+(1-G)*(d-c)
 }
 const a=heights[j*n+i],d=heights[j*n+i+1],b=heights[(j+1)*n+i],c=heights[(j+1)*n+i+1]
 return f+g<=1?a+f*(d-a)+g*(b-a):c+(1-f)*(b-c)+(1-g)*(d-c)
}
// 잔디로 덮인 자리인지 미리 그려 둔 지도. 관목과 풀잎이 길이나 건물 위에 올라가지 않게 한다.
let turf
const TN=2048
function mapTurf(){
 const c=surface(TN),s=TN/D.size
 c.fillStyle='#fff';c.fillRect(0,0,TN,TN);c.scale(s,s);c.translate(D.size/2,D.size/2);c.lineJoin=c.lineCap='round'
 c.strokeStyle=c.fillStyle='#000'
 const trace=p=>{c.beginPath();for(const [x,z] of p)c.lineTo(x,z)}
 for(const [w,p,o] of D.roads){if(campusSpec.hidden(o)||p.length<2)continue;const lw=o?.left??1.46,rw=o?.right??1.46;campusSpec.stroke(c,p,w,o,campusSpec.vehicle(w,o)?Math.max(lw,rw)*2+.5:.5)}
 for(const [,,p] of D.buildings){trace(p);c.closePath();c.fill();c.lineWidth=1.3;c.stroke()}
 for(const [kind,p] of D.areas)if(['pitch','track','water','parking','sand'].includes(kind)){trace(p);c.closePath();c.fill();c.lineWidth=1;c.stroke()}
 for(const t of targets)if(t.front){const wide=t.hq||t.library,[a,b]=t.door,[u,v]=wide?t.entry:t.at(0,8);c.lineCap='butt';c.lineWidth=wide?Math.max(10,t.front.W*1.4)+2:t.front.W+1;c.beginPath();c.moveTo(a,b);c.lineTo(u,v);c.stroke()}
 c.fillStyle='#fff';for(const [x,z,r] of land.islet){c.beginPath();c.arc(x,z,r*.8,0,7);c.fill()}
 const q=c.getImageData(0,0,TN,TN).data;turf=new Uint8Array(TN*TN);for(let i=0;i<turf.length;i++)turf[i]=q[i*4]>200?1:0
}
// 같은 경계를 수천 번 조회할 때 해당 높이의 변만 살핀다. 교점과 꼭짓점 판정은 inside와 같다.
function boundaryRows(points){
 const bands=new Map(),band=z=>Math.floor(z/24)
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [a,b]=points[i],[c,d]=points[j]
  if(b===d)continue
  const lo=band(Math.min(b,d)),hi=band(Math.max(b,d))
  if(!Number.isSafeInteger(lo)||!Number.isSafeInteger(hi)||hi-lo>2048)return (x,z)=>inside(points,x,z)
  const edge=[a,b,c,d]
  for(let k=lo;k<=hi;k++){
   if(!bands.has(k))bands.set(k,[])
   bands.get(k).push(edge)
  }
 }
 return (x,z)=>{
  let hit=false
  const row=bands.get(band(z))
  if(row)for(const [a,b,c,d] of row)if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit
  return hit
 }
}
let grassBoundary
function grassy(x,z){
 const i=Math.floor((x/D.size+.5)*TN),j=Math.floor((z/D.size+.5)*TN)
 return i>=0&&j>=0&&i<TN&&j<TN&&turf[j*TN+i]===1&&(grassBoundary??=boundaryRows(D.edge))(x,z)
}
// 두 점을 잇는 막대
function beam(a,b,t,color,w=t){
 const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],flat=Math.hypot(dx,dz),L=Math.hypot(flat,dy)
 dummy.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);dummy.rotation.set(0,-Math.atan2(dz,dx),Math.atan2(dy,flat),'YXZ');dummy.scale.set(L,t,w);dummy.updateMatrix();dummy.rotation.order='XYZ'
 if(!batch.has(cube))batch.set(cube,[])
 batch.get(cube).push([dummy.matrix.clone(),color])
}
const bushes=[]
// land.bloom에 색을 적으면 관목 무리마다 철쭉이 핀다
const petals=[],shrub=(x,z,h=.8,w=1.2)=>{const f=land.bloom&&.5+.5*Math.sin(x*.083+Math.cos(z*.061)*1.7)*Math.cos(z*.077-x*.031);f>.44?petals.push([x,z,h*1.15,w*1.1,land.bloom[Math.floor((x*.045+z*.037+400)*1.3)%land.bloom.length]]):bushes.push([x,z,h,w])}
function plantBushes(){bushRow(bushes);bushRow(petals,true)}
function bushRow(bushes,bloom){
 if(!bushes.length)return
 const mat=new T.MeshStandardMaterial({map:leafTexture(false),alphaTest:.42,side:T.DoubleSide,vertexColors:true,roughness:.95,envMapIntensity:.5})
 mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','1.0'))}
 if(bloom){const base=mat.onBeforeCompile;mat.onBeforeCompile=s=>{base(s);s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{float l=dot(diffuseColor.rgb,vec3(.4,.4,.2));float g=smoothstep(.05,.2,l);diffuseColor.rgb=mix(vec3(.2,.3,.12)/max(vColor.rgb,vec3(.12)),vec3(.95),g)*(.5+l*2.2);}')}}
 mat.customProgramCacheKey=()=>bloom?'bloom':'bush';matte(mat)
 const mesh=new T.InstancedMesh(crownGeometry('bush'),mat,bushes.length),color=new T.Color()
 bushes.forEach(([x,z,h,w,tint],i)=>{
 dummy.position.set(x,level(x,z)-.06,z);dummy.rotation.set(0,rand()*6.283,0);dummy.scale.set(w,h,w);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)
 mesh.setColorAt(i,tint!==undefined?color.set(tint).offsetHSL((rand()-.5)*.02,0,(rand()-.5)*.1):color.setHSL(.2+rand()*.1,.2+rand()*.2,.55+rand()*.2))
 })
 mesh.castShadow=mesh.receiveShadow=true;model.add(mesh)
}
// 걷는 사람 둘레에만 풀잎을 세운다. 격자 자리마다 모양이 정해져 있어 움직여도 흔들리지 않는다.
const meadow={max:9000}
function growGrass(){
 const xyz=[],nor=[],col=[]
 for(let i=0;i<16;i++){
 const a=rand()*6.283,r=Math.sqrt(rand())*.24,x=Math.cos(a)*r,z=Math.sin(a)*r,t=rand()*6.283,w=.008+rand()*.006,h=.05+rand()*.075,lean=.05*rand()
 xyz.push(x-Math.cos(t)*w,0,z-Math.sin(t)*w,x+Math.cos(t)*w,0,z+Math.sin(t)*w,x+Math.sin(t)*lean,h,z+Math.cos(t)*lean)
 for(let k=0;k<3;k++){nor.push(0,1,0);const q=k===2?1.12:.62;col.push(q,q,q)}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1})
 mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','1.0'))}
 mat.customProgramCacheKey=()=>'blade';matte(mat)
 const m=new T.InstancedMesh(g,mat,meadow.max);m.frustumCulled=false;m.receiveShadow=true;m.visible=false
 m.setColorAt(0,new T.Color());meadow.mesh=m;scene.add(m)
}
function moveGrass(x,z){
 if(!meadow.mesh||Math.hypot(x-meadow.x,z-meadow.z)<2.5)return
 meadow.x=x;meadow.z=z
 const m=meadow.mesh,color=new T.Color(),h=(i,j,k)=>{const v=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453;return v-Math.floor(v)};let n=0
 for(const [step,from,to,size] of [[.4,0,11,1],[.85,11,30,1.75]]){
 const R=Math.ceil(to/step),ci=Math.round(x/step),cj=Math.round(z/step)
 // 움직여도 바뀌지 않는 격자별 속성만 보관한다. 두 거리대 각각 현재 창 크기를 넘지 않는다.
 const side=2*R+1,cache=meadow[step]??=new Array(side*side)
 for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){
 const a=ci+i,b=cj+j,index=((b%side+side)%side)*side+(a%side+side)%side
 let cell=cache[index]
 if(!cell||cell.a!==a||cell.b!==b){
  const u=a*step+(h(a,b,1)-.5)*step,v=b*step+(h(a,b,2)-.5)*step
  cell=cache[index]={a,b,u,v}
 }
 const {u,v}=cell,d=Math.hypot(u-x,v-z)
 if(d<from||d>to||n>=meadow.max)continue
 if(cell.grass===undefined){
  cell.grass=grassy(u,v)
  if(cell.grass){
   cell.size=size*(.7+.6*h(a,b,3));cell.y=groundAt(u,v)
   cell.turn=h(a,b,4)*6.283;cell.color=h(a,b,5)
  }
 }
 if(!cell.grass)continue
 const s=cell.size*(to>20?1-smooth((d-22)/8):1)
 if(s<.1)continue
 dummy.position.set(u,cell.y,v);dummy.rotation.set(0,cell.turn,0);dummy.scale.set(s*1.25,s,s*1.25);dummy.updateMatrix();m.setMatrixAt(n,dummy.matrix)
 const q=cell.color;m.setColorAt(n++,color.setRGB(.22+.1*q,.3+.08*q,.1+.04*q))
 }
 }
 m.count=n;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true
}
// 큰 자연석을 겹쳐 쌓은 석축. 바위 사이로 철쭉이 덮인다.
let rock
function stone(x,y,z,w,h,d,color,r=rand()*6.28){
 dummy.position.set(x,y,z);dummy.rotation.set((rand()-.5)*.5,r,(rand()-.5)*.5);dummy.scale.set(w,h,d);dummy.updateMatrix()
 rock??=[0,1,2,3].map(rockShape);const g=pick(rock);if(!batch.has(g))batch.set(g,[]);batch.get(g).push([dummy.matrix.clone(),color])
}
// 자연석: 공을 임의의 평면들로 깎아 모난 면을 만든다. 모양 네 가지를 섞어 쓴다.
function rockShape(){
 const g=new T.IcosahedronGeometry(.62,3),p=g.attributes.position,uv=g.attributes.uv,v=new T.Vector3(),cuts=Array.from({length:17},()=>[new T.Vector3(rand()-.5,(rand()-.5)*.9,rand()-.5).normalize(),.37+rand()*.13])
 for(let i=0;i<p.count;i++){
 v.fromBufferAttribute(p,i);for(const [n,d] of cuts){const o=v.dot(n)-d;if(o>0)v.addScaledVector(n,-o)}
 const e=1+Math.sin(v.x*17+v.y*11)*Math.cos(v.z*15-v.y*7)*.022;p.setXYZ(i,v.x*e,v.y*e,v.z*e)
 }
 g.computeVertexNormals();const n=g.attributes.normal
 for(let i=0;i<p.count;i++){const a=Math.abs(n.getX(i)),b=Math.abs(n.getY(i)),c=Math.abs(n.getZ(i));if(b>a&&b>c)uv.setXY(i,p.getX(i),p.getZ(i));else if(a>c)uv.setXY(i,p.getZ(i),p.getY(i));else uv.setXY(i,p.getX(i),p.getY(i))}
 g.stone=true;return g
}
let stoneSkin
function stoneMaterial(){
 if(stoneSkin)return stoneSkin
 const c=surface(256);c.fillStyle='#e4dfd8';c.fillRect(0,0,256,256)
 for(let i=0;i<60;i++){const x=rand()*256,y=rand()*256,r=14+rand()*40;for(const u of [-256,0,256])for(const w of [-256,0,256]){const g=c.createRadialGradient(x+u,y+w,0,x+u,y+w,r);g.addColorStop(0,pick(['rgba(120,104,88,.26)','rgba(250,246,238,.3)','rgba(96,104,80,.2)','rgba(168,132,108,.24)']));g.addColorStop(1,'rgba(200,190,180,0)');c.fillStyle=g;c.fillRect(x+u-r,y+w-r,r*2,r*2)}}
 for(let i=0;i<5200;i++){c.fillStyle=pick(['rgba(70,62,56,.4)','rgba(255,252,246,.45)','rgba(130,116,102,.45)']);c.fillRect(rand()*256,rand()*256,1+rand()*1.4,1+rand())}
 for(let i=0;i<9;i++){let x=rand()*256,y=rand()*256,a=rand()*6.28;c.strokeStyle='rgba(58,50,44,.42)';c.lineWidth=.9;c.beginPath();c.moveTo(x,y);for(let k=0;k<9;k++){a+=(rand()-.5)*1.1;x+=Math.cos(a)*11;y+=Math.sin(a)*11;c.lineTo(x,y)}c.stroke()}
 const map=texture(c);map.repeat.set(1.3,1.3);return stoneSkin=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:1.6,roughness:.96})
}
function boulders(x,z,r,h){
 const tones=[0x9c8b7a,0xa8937f,0x857a6e,0xb09c86,0x93806f,0x776f66,0x9f9488],c=Math.cos(r),s=Math.sin(r),y=level(x,z)
 for(let e=-.1,row=0;e<h-.25;row++){
 const H=(.62+rand()*.5)*(row?.82:1),n=rand()<.45?1:2
 for(let i=0;i<n;i++){const o=(n===1?0:(i-.5)*.72)+(rand()-.5)*.34,W=(n===1?1.45:.86)+rand()*.4;stone(x+c*o,y+e+H*.42,z-s*o,W,H*(1.15+rand()*.3),1+rand()*.45,pick(tones),r+(rand()-.5)*.7)}
 e+=H*.74
 }
 if(rand()<.35){const o=(rand()-.5)*.8;shrub(x+c*o,z-s*o,.5+h*.45+rand()*.3,1+rand()*.5)}
}
// 노란 바탕에 검은 빗금이 있는 주차 차단석
function guards(p){
 for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[c,d]=p[i],L=Math.hypot(c-a,d-b),r=-Math.atan2(d-b,c-a),n=Math.floor(L/1.5)
 for(let k=0;k<n;k++){const t=(k+.5)/n,x=lerp(a,c,t),z=lerp(b,d,t),y=level(x,z);part(x,y+.1,z,1.15,.46,.3,0xe2b62e,r);for(const e of [-.32,.05,.42])part(x+Math.cos(r)*e,y+.115,z-Math.sin(r)*e,.17,.452,.306,0x2e2c28,r)}}
}
// 조명탑과 관람석. r은 길이 방향
function lightTower(x,z,h=18){
 const y=level(x,z);part(x,y-.3,z,.42,h,.42,0xb9c0c2,0,pole);part(x,y+h-1.6,z,3,1.9,.25,0x8d979b)
 for(let i=0;i<8;i++)part(x-1.1+(i%4)*.73,y+h-1.4+Math.floor(i/4)*.85,z,.56,.6,.42,0xf4f3e4)
}
function stands(x,z,r,L,rows=6,color=0xbdb8ac,seat=0x4d86b5){
 const c=Math.cos(r),s=Math.sin(r),y=level(x,z),put=(a,b,e,W,h,d,k)=>part(x+c*a+s*b,y+e,z-s*a+c*b,W,h,d,k,r)
 for(let i=0;i<rows;i++){put(0,i*.85,-.4,L,.8+i*.42,.86,color);const n=Math.floor(L/12);for(let q=0;q<n;q++)put((q+.5)/n*L-L/2,i*.85+.1,.4+i*.42,L/n-1.3,.09,.42,seat)}
}
// 막돌 석축 한 구간
function rubble(x,z,r,L,h){
 const tones=[0x8f8778,0xa39a88,0x7d766a,0xb0a690,0x958b7b,0x86806f,0x9b8a78],y=level(x,z)
 part(x-Math.sin(r)*0,y-.2,z,L*1.02,h+.05,.42,0x6d675d,r)
 for(let e=0;e<h-.05;){
 const H=Math.min(h-e+.06,.24+rand()*.16)
 for(let s=-L/2;s<L/2;){const w=.28+rand()*.42;stone(x+Math.cos(r)*(s+w/2),y+e+H*.42,z-Math.sin(r)*(s+w/2),w*1.22,H*1.42,.78+rand()*.14,pick(tones),r+(rand()-.5)*.24);s+=w}
 e+=H*.9
 }
}
function retaining(){
 const kind=(x,z)=>{let best,d=34;for(const [id,[H,type]] of Object.entries(land.rise)){const q=edgeDistance(D.buildings[id][2],x,z);if(q<d){d=q;best=[H,type]}}return best}
 if(!Object.keys(land.rise).length)return
 for(const [w,p,o] of D.roads){
 if(!campusSpec.vehicle(w,o)||p.length<2)continue
 let walked=0
 for(let i=1;i<p.length;i++){
 const [a,b]=p[i-1],[c,d]=p[i],L=Math.hypot(c-a,d-b),r=-Math.atan2(d-b,c-a),dx=(c-a)/L,dz=(d-b)/L
 for(let s=.6;s<L;s+=1.2)for(const side of [-1,1]){
 const o=[1.95,3.7,5.2,6.8].map(q=>w/2+q).find(q=>[.5,1.5].every(e=>grassy(a+dx*s-dz*side*(q+e),b+dz*s+dx*side*(q+e))));if(!o)continue
 const x=a+dx*s-dz*side*o,z=b+dz*s+dx*side*o,at=e=>[a+dx*s-dz*side*(o+e),b+dz*s+dx*side*(o+e)]
 if(level(...at(6))-level(x,z)<.7||!grassy(...at(.5))||!grassy(...at(1.5))||onLane(x,z,-1,1.6))continue
 const found=kind(x,z);if(!found)continue
 const [H,type]=found
 if((type==='boulder'||type==='stone')&&targets.some(t=>{if(!t.front)return false;const [u,v]=t.door,[e,f]=t.at(0,15),q=closestPoint(x,z,u,v,e,f);return Math.hypot(x-q[0],z-q[1])<t.front.W/2+1.6}))continue
 if(type==='boulder'){boulders(x,z,r,Math.min(1.7,H*.75));if(rand()<.55){const [u,v]=at(1.5);if(grassy(u,v))shrub(u,v,1.1+rand()*.4,1.7+rand()*.5)}if(rand()<.4){const [u,v]=at(3);if(grassy(u,v))shrub(u,v,.9+rand()*.4,1.8)}}
 else if(type==='stone')rubble(x,z,r,1.24,Math.min(1.1,H*.6))
 else if(type==='concrete'){part(x,level(x,z)-.2,z,1.22,1.05,.28,0xc6c4bc,r);part(x,level(x,z)+.82,z,1.24,.1,.38,0xb4b2aa,r)}
 if(rand()<(type==='grass'?.3:.72)){const [u,v]=at(type==='grass'?1.6:.95);if(grassy(u,v))shrub(u,v,type==='grass'?.7:type==='stone'?1.5:1.15,1.35)}
 }
 walked+=L
 }
 }
}
// 둥근 화단(회차로 가운데 섬). 화강석 경계석, 잔디, 둥글게 다듬은 관목과 가운데 나무
function island(x,z,r,{tree=true,n=14}={}){
 const y=Math.max(...[0,1,2,3].map(i=>level(x+Math.cos(i*1.57)*r,z+Math.sin(i*1.57)*r)))
 part(x,y-.5,z,r*2,.72,r*2,0xc6c1b6,0,pole);part(x,y-.4,z,r*2-.5,.72,r*2-.5,0x6f8f4a,0,pole)
 for(let i=0;i<n;i++){const a=i/n*6.283,q=r-1.2-(i%2)*.5;shrub(x+Math.cos(a)*q,z+Math.sin(a)*q,1.1+rand()*.3,1.5+rand()*.4)}
 if(tree)for(let i=0;i<3;i++)shrub(x+Math.cos(i*2.1)*r*.3,z+Math.sin(i*2.1)*r*.3,2+rand(),1.9)
 return y
}
// 가로수. 로드뷰에 보이는 대로 차도 옆 보도 뒤에 일정한 간격으로 심는다. 현관 앞, 교차로, 이미 나무가 있는 자리는 비운다.
// land.avenue: 간격(m). 0이면 심지 않는다.
function avenue(){
 const gap=land.avenue??9;if(!gap)return []
 const out=[],cells=new Set(D.trees.map(([x,z])=>Math.round(x/6)+','+Math.round(z/6))),busy=(x,z)=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(cells.has((Math.round(x/6)+a)+','+(Math.round(z/6)+b)))return true}
 const gates=targets.map(t=>t.entry&&t.door&&[t.door,t.entry]).filter(Boolean)
 D.roads.forEach(([w,p,o],id)=>{
 if(!campusSpec.vehicle(w,o)||w<5||p.length<2)return
 let left=gap/2
 for(let i=1;i<p.length;i++){
 const [a,b]=p[i-1],[c,d]=p[i],L=Math.hypot(c-a,d-b);if(L<.1)continue
 for(;left<L;left+=gap)for(const s of [-1,1]){
 const sw=s<0?(o?.left??1.46):(o?.right??1.46)
 const dist=(campusSpec.width(w,o,i,left/L)/2+sw+.85)*s,x=a+(c-a)*left/L-(d-b)/L*dist,z=b+(d-b)*left/L+(c-a)/L*dist
 if(out.length>620||!grassy(x,z)||onLane(x,z,id,3.4)||busy(x,z)||rand()<.12)continue
 if(D.buildings.some(q=>{const g=q[2][0];return Math.abs(g[0]-x)<120&&Math.abs(g[1]-z)<120&&edgeDistance(q[2],x,z)<4.2}))continue
 if(gates.some(([[u,v],[e,f]])=>{const t=clamp(((x-u)*(e-u)+(z-v)*(f-v))/((e-u)**2+(f-v)**2||1),0,1);return Math.hypot(x-lerp(u,e,t),z-lerp(v,f,t))<7.5}))continue
 out.push([x,z]);cells.add(Math.round(x/6)+','+Math.round(z/6))
 }
 left-=L
 }
 })
 return out
}
// 보행로가 가파른 곳에는 계단과 난간을 놓는다.
function slopeSteps(){
 for(const [w,p,o] of D.roads){
 if(campusSpec.hidden(o)||campusSpec.vehicle(w,o)||p.length<2)continue
 for(let i=1;i<p.length;i++){
 const [a,b]=p[i-1],[c,d]=p[i],L=Math.hypot(c-a,d-b);if(L<1)continue
 const r=-Math.atan2(d-b,c-a),dx=(c-a)/L,dz=(d-b)/L;let run=0
 for(let s=.18;s<L;s+=.36){
 const x=a+dx*s,z=b+dz*s,rise=level(x+dx*.6,z+dz*.6)-level(x-dx*.6,z-dz*.6),wood=onTrail(p[i-1],p[i])
 if(skipGenerated("steps",x,z)||Math.abs(rise)<.17||onLane(x,z,-1,1.5)){run=0;continue}
 const side=[-1,0,1].map(k=>level(x-dz*k*w/2,z+dx*k*w/2)),y=Math.max(...side)+.1,deep=.42+y-.1-Math.min(...side);if(wood){if(run%2===0)part(x,y-deep,z,.24,deep+Math.abs(rise)*.14,w+.2,pick([0x6f5a45,0x7b6650,0x66523f]),r)}else part(x,y-deep,z,.38,deep+Math.abs(rise)*.12,w+.5,run%2?0xb7b3a8:0xc4c0b5,r)
 if(run%4===0)for(const k of wood?[-1]:[-1,1]){
 const u=x-dz*k*(w/2+.2),v=z+dx*k*(w/2+.2);part(u,level(u,v)-.2,v,wood?.1:.05,1.2,wood?.1:.05,wood?0x7a6048:0x8b9396,r)
 beam([u,level(u,v)+.98,v],[u+dx*1.44,level(u+dx*1.44,v+dz*1.44)+.98,v+dz*1.44],.055,wood?0xb9a583:0x8b9396)
 }
 run++
 }
 }
 }
}
// 보도 가장자리의 낮은 관목띠. 무리 지어 이어지게 한다.
function hedges(){
 for(const [w,p,o] of D.roads){
 if(!campusSpec.vehicle(w,o)||p.length<2)continue
 for(let i=1;i<p.length;i++){
 const [a,b]=p[i-1],[c,d]=p[i],L=Math.hypot(c-a,d-b),dx=(c-a)/L,dz=(d-b)/L
 for(let s=.4;s<L;s+=.72)for(const side of [-1,1]){
 const sw=side<0?(o?.left??1.46):(o?.right??1.46)
 const dist=w/2+sw+1.09,x=a+dx*s-dz*side*dist,z=b+dz*s+dx*side*dist
 const patch=.5+.5*Math.sin(x*.071+Math.sin(z*.053)*2.1+side)*Math.cos(z*.067+x*.019)
 if(patch<1-land.hedge*1.6||!grassy(x,z)||level(x-dz*side*4,z+dx*side*4)-level(x,z)>.5)continue
 shrub(x,z,.62+rand()*.16,.95+rand()*.2)
 }
 }
 }
}
function bench(x,z,r){
 if(skipGenerated("bench",x,z))return
 const y=level(x,z),c=Math.cos(r),s=Math.sin(r),at=(a,b)=>[x+c*a+s*b,z-s*a+c*b]
 for(let i=0;i<4;i++){const [u,v]=at(0,-.18+i*.13);part(u,y+.43,v,1.7,.045,.11,0x9a7148,r)}
 for(let i=0;i<3;i++){const [u,v]=at(0,-.27);part(u,y+.56+i*.13,v,1.7,.1,.04,0x9a7148,r)}
 for(const k of [-.72,.72]){const [u,v]=at(k,0),[e,f]=at(k,-.25);part(u,y,v,.06,.43,.46,0x3d4346,r);part(e,y+.4,f,.06,.52,.05,0x3d4346,r)}
}
function furniture(){
 for(const [i,t] of targets.entries()){
 if(!t.front||t.kind)continue
 const W=t.front.W/2
 for(const [a,b] of [[W+1.6,6.4],[-W-1.6,6.4]]){const [x,z]=t.at(a,b);if(grassy(x,z)&&rand()<.7)bench(x,z,t.r+(a>0?-1:1)*Math.PI/2*t.sign)}
 {const [x,z]=t.at(W+1.3,3.6);if(grassy(x,z)){part(x,level(x,z),z,.42,.85,.42,0x4c5558,t.r);part(x,level(x,z)+.85,z,.48,.08,.48,0x2f3639,t.r)}}
 for(const s of [-1,1])for(let j=0;j<3;j++){const [x,z]=t.at(s*(W+1.1+j*.95),1.5);if(grassy(x,z))shrub(x,z,.7+rand()*.2,1)}
 const found=land.sign&&D.buildings[i]?.[0]?.match(/\((\d+)\)/)
 if(found){
 const spot=[[-W-3,7.5],[W+3.4,7.5],[-W-5,4.5],[W+5,5]].map(q=>t.at(...q)).find(q=>grassy(...q));if(!spot||skipGenerated("sign",...spot))continue
 const c=surface(512,256);c.fillStyle=land.sign;c.fillRect(0,0,512,256);c.fillStyle='#fff';c.font='500 30px sans-serif';c.fillText(D.buildings[i][0].replace(/\s*\(.*/,''),34,62,430);c.font='700 104px sans-serif';c.fillStyle='#f3a83b';c.fillText(+found[1],34,190);const wide=c.measureText(+found[1]).width;c.font='600 50px sans-serif';c.fillText('호관',46+wide,190)
 const face=new T.MeshStandardMaterial({map:texture(c),roughness:.4}),edge=new T.MeshStandardMaterial({color:land.sign,roughness:.5}),m=new T.Mesh(new T.BoxGeometry(2,1,.16),[edge,edge,edge,edge,face,face])
 m.position.set(spot[0],level(...spot)+.62,spot[1]);m.rotation.y=t.r;m.castShadow=m.receiveShadow=true;model.add(m);part(spot[0],level(...spot)-.1,spot[1],2.2,.26,.42,0xa9a59b,t.r)
 }
 }
 for(const [x,z,dx,dz,w] of streets.crossings||[])for(const s of [-1,1]){
 const u=x-dz*s*(w/2+.62),v=z+dx*s*(w/2+.62),r=-Math.atan2(dz,dx)
 part(u,level(u,v)+.2,v,2.6,.03,.62,0xe0b33a,r)
 for(const k of [-1.5,0,1.5]){const e=x-dz*s*(w/2+.3)+dx*k,f=z+dx*s*(w/2+.3)+dz*k;if(k===0)continue;part(e,level(e,f)+.18,f,.15,.82,.15,0x6f777a,0,pole);part(e,level(e,f)+.78,f,.16,.1,.16,0xe6c23c,0,pole)}
 }
}
// 운동장: 구획선, 골대, 농구대, 네트, 트랙 레인
function ribbon(points,w,lift,color,group,closed=true){
 const v=[],n=points.length
 for(let i=0;i<(closed?n:n-1);i++){
 const [a,b]=points[i],[c,d]=points[(i+1)%n],L=Math.hypot(c-a,d-b)||1,ox=-(d-b)/L*w/2,oz=(c-a)/L*w/2,parts=Math.ceil(L/4)
 for(let k=0;k<parts;k++){
 const P=(t,s)=>{const x=lerp(a,c,t)+ox*s,z=lerp(b,d,t)+oz*s;return [x,level(x,z)+lift,z]},s=k/parts,e=(k+1)/parts
 v.push(...P(s,-1),...P(s,1),...P(e,-1),...P(s,1),...P(e,1),...P(e,-1))
 }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.9,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));m.receiveShadow=true;group.add(m)
}
function sports(group){
 const net=color=>new T.MeshStandardMaterial({map:meshTexture(),color,transparent:true,alphaTest:.25,side:T.DoubleSide,roughness:.9})
 const turf=textures3()
 const cover=(p,lift,color,map,step=4,po=-2)=>{const m=drape(p,lift,step,new T.MeshStandardMaterial({color,map:map||null,side:T.DoubleSide,roughness:.95,polygonOffset:true,polygonOffsetFactor:po,polygonOffsetUnits:po}));m.receiveShadow=true;group.add(m)}
 for(const [id,[kind,p,sport]] of D.areas.entries()){
 if(kind==='track'){cover(p,.05,courtColor(kind,sport,id)[1],null,4,-1);for(const l of D.areas[id].lanes||[])ribbon(l,.07,.09,0xf0ece2,group)}
 if(kind==='pitch'){
 const [court,rim]=courtColor(kind,sport,id),soft=/soccer|futsal|baseball|^$|football|multi/.test(sport);const soil=land.dirt[id];cover(p,p.length>40?.15:soil?.055:.08,soil?(soil===1?0xffffff:soil):soft?0xa9c99a:rim,soil===1?soilMap():soft&&!soil?turf:null,4,p.length>40?-3:-2);if(soil>1)continue
 const f=parkingFrame(p),oval=p.length>40,once=new Set()
 for(const [cu,cv,W,H,turn] of courts(p,f,sport)){
 const at=(a,b)=>{if(turn){const [u,v]=[a-cu,b-cv];a=cu-v;b=cv+u}return [a*f.c+b*f.s,-a*f.s+b*f.c]},spin=f.r+(turn?-Math.PI/2:0),floor=(w,h)=>cover([[-w,-h],[w,-h],[w,h],[-w,h]].map(([a,b])=>at(cu+a,cv+b)),.15,court,null,2,-4)
 const line=(...q)=>ribbon(q.map(([a,b])=>at(cu+a,cv+b)),.1,.19,0xf2f1ea,group),ring=(a,b,r,from=0,to=6.283)=>ribbon(Array.from({length:33},(_,i)=>{const t=lerp(from,to,i/32);return at(cu+a+Math.cos(t)*r,cv+b+Math.sin(t)*r)}),.1,.19,0xf2f1ea,group,false)
 if(sport==='basketball'){
 const w=Math.min(W/2-.8,14),h=Math.min(H/2-.6,7.5);floor(w,h);line([-w,-h],[w,-h],[w,h],[-w,h]);line([0,-h],[0,h]);ring(0,0,1.8)
 for(const s of [-1,1]){
 line([s*w,-2.45],[s*(w-5.8),-2.45],[s*(w-5.8),2.45],[s*w,2.45]);ring(s*(w-1.6),0,6.2,s>0?Math.PI/2:-Math.PI/2,s>0?Math.PI*1.5:Math.PI/2)
 const [x,z]=at(cu+s*(w+.6),cv),[u,v]=at(cu+s*(w-1.1),cv),[a,b]=at(cu+s*(w-1.5),cv),y=level(x,z)
 part(x,y,z,.2,3.2,.2,0x33506f,spin);beam([x,y+3.1,z],[u,y+3.4,v],.14,0x33506f);part(u,y+2.9,v,.06,1.05,1.8,0xeef1f1,spin);part(a,y+3.02,b,.46,.03,.46,0xd9572b,0,pole)
 }
 }else if(sport==='tennis'){
 const w=Math.min(W/2-1,11.9),h=Math.min(H/2-1,5.5);floor(w,h);line([-w,-h],[w,-h],[w,h],[-w,h]);line([-w,-h*.75],[w,-h*.75],[w,h*.75],[-w,h*.75]);line([-6.4,-h*.75],[-6.4,h*.75]);line([6.4,-h*.75],[6.4,h*.75]);line([-6.4,0],[6.4,0])
 const a=at(cu,cv-h-.4),b=at(cu,cv+h+.4),m=new T.Mesh(new T.PlaneGeometry(h*2+.8,.95),net(0x3a3f40));m.material.map=meshTexture().clone();m.material.map.repeat.set(30,3);m.position.set((a[0]+b[0])/2,level(...at(cu,cv))+.55,(a[1]+b[1])/2);m.rotation.y=spin+Math.PI/2;model.add(m)
 part(m.position.x,m.position.y+.45,m.position.z,.05,.08,h*2+.8,0xf4f4f0,spin);for(const q of [a,b])part(q[0],level(...q),q[1],.09,1.08,.09,0x39443f,0,pole)
 if(!once.has(p)){once.add(p);fence(p,3.2,0x3d6b52)}
 }else{
 const w=Math.min(W/2-2,oval?W/2-20:52),h=Math.min(H/2-2,34);line([-w,-h],[w,-h],[w,h],[-w,h]);line([0,-h],[0,h]);ring(0,0,Math.min(9.15,h*.4))
 for(const s of [-1,1]){
 const k=Math.min(1,h/30);line([s*w,-20*k],[s*(w-16*k),-20*k],[s*(w-16*k),20*k],[s*w,20*k]);line([s*w,-9*k],[s*(w-5.5*k),-9*k],[s*(w-5.5*k),9*k],[s*w,9*k])
 const y=level(...at(cu+s*w,cv)),P=(o,q,e)=>{const [x,z]=at(cu+s*(w+o),cv+q);return [x,y+e,z]}
 for(const q of [-3.66,3.66]){beam(P(0,q,0),P(0,q,2.44),.12,0xf2f3f1);beam(P(0,q,2.44),P(1.6,q,0),.06,0xdfe2e0)}
 beam(P(0,-3.66,2.44),P(0,3.66,2.44),.12,0xf2f3f1);beam(P(1.6,-3.66,.04),P(1.6,3.66,.04),.06,0xdfe2e0)
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([P(0,-3.66,2.44),P(0,3.66,2.44),P(1.6,3.66,0),P(0,-3.66,2.44),P(1.6,3.66,0),P(1.6,-3.66,0)].flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute([0,0,24,0,24,10,0,0,24,10,0,10],2));g.computeVertexNormals();model.add(new T.Mesh(g,net(0xf4f5f3)))
 }
 }
 }
 }
 if(kind==='water')for(let i=0;i<p.length;i++){
 const [a,b]=p[i],[c,d]=p[(i+1)%p.length],L=Math.hypot(c-a,d-b)
 for(let s=0;s<L;s+=.8){const x=lerp(a,c,s/L)+(rand()-.5)*.4,z=lerp(b,d,s/L)+(rand()-.5)*.4,k=.42+rand()*.52;if(onLane(x,z,-1,1))continue;stone(x,level(x,z)+k*.1,z,k*1.15,k*.62,k*.95,pick([0x969186,0x827d75,0xa8a396,0x75726b]));if(rand()<.18)shrub(x+(rand()-.5)*2.2,z+(rand()-.5)*2.2,.95,.75)}
 }
 }
 for(const i of land.nets)golfNet(D.areas[i][1])
}
// 넓은 구역에는 표준 크기 코트를 여러 면 놓는다. [가운데 u, v, 길이, 폭, 90도 돌림]
function courts(p,f,sport){
 const W=f.u1-f.u0,H=f.v1-f.v0,cu=(f.u0+f.u1)/2,cv=(f.v0+f.v1)/2
 const size=/tennis/.test(sport)?[36,18]:sport==='basketball'?[30,17]:null
 if(!size)return [[cu,cv,W,H,false]]
 let best=[]
 for(const turn of [false,true]){
 const [a,b]=turn?[size[1],size[0]]:size,n=Math.max(1,Math.floor(W/a*1.06)),m=Math.max(1,Math.floor(H/b*1.06)),list=[]
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const u=f.u0+W*(i+.5)/n,v=f.v0+H*(j+.5)/m,w=W/n,h=H/m;if(n*m>1&&![[0,0],[.4,.4],[-.4,.4],[.4,-.4],[-.4,-.4]].every(([q,e])=>{const x=u+w*q,z=v+h*e;return inside(p,x*f.c+z*f.s,-x*f.s+z*f.c)}))continue;list.push([u,v,turn?h:w,turn?w:h,turn])}
 const fit=list.filter(q=>q[2]>size[0]*.6&&q[3]>size[1]*.6);if(fit.length>best.length)best=fit
 }
 return best.length?best:[W<H?[cu,cv,H,W,true]:[cu,cv,W,H,false]]
}
let turfMap
function textures3(){
 if(turfMap)return turfMap
 const c=surface(256);for(let i=0;i<4;i++){c.fillStyle=i%2?'#7fa15f':'#92b371';c.fillRect(0,i*64,256,64)}
 for(let i=0;i<9000;i++){c.fillStyle=pick(['#5f8246','#a5c283','#769858','#8fae6c']);c.fillRect(rand()*256,rand()*256,1,2)}
 turfMap=texture(c);return turfMap
}
// 마사토 운동장: 고운 모래흙에 밟힌 자국과 물 고였던 얼룩
let dirtMap
function soilMap(){
 if(dirtMap)return dirtMap
 const c=surface(512);c.fillStyle='#cdb78f';c.fillRect(0,0,512,512)
 for(let i=0;i<70;i++){const x=rand()*512,y=rand()*512,r=30+rand()*70;for(const u of [-512,0,512])for(const v of [-512,0,512]){const g=c.createRadialGradient(x+u,y+v,0,x+u,y+v,r);g.addColorStop(0,pick(['rgba(176,150,108,.2)','rgba(226,211,176,.22)','rgba(190,165,122,.18)']));g.addColorStop(1,'rgba(200,180,140,0)');c.fillStyle=g;c.fillRect(x+u-r,y+v-r,r*2,r*2)}}
 for(let i=0;i<16000;i++){c.fillStyle=pick(['#b99f74','#dccaa4','#c4ab80','#a88d64']);c.fillRect(rand()*512,rand()*512,1,1)}
 dirtMap=texture(c);dirtMap.repeat.set(.28,.28);return dirtMap
}
// 숲길: 가장자리 통나무, 밧줄 난간, 안내판, 쉼터 긴 의자, 낮은 돌
function trails(){
 for(const [id,[w,p,o]] of D.roads.entries()){
 if(campusSpec.hidden(o)||campusSpec.vehicle(w,o)||p.length<2)continue
 let walked=0,sign=false,lastBench=-30
 for(let i=1;i<p.length;i++){
 const [a,b]=p[i-1],[c,d]=p[i],L=Math.hypot(c-a,d-b);if(L<1||!onTrail(p[i-1],p[i])){walked+=L;continue}
 const r=-Math.atan2(d-b,c-a),dx=(c-a)/L,dz=(d-b)/L,at=(s,o)=>[a+dx*s-dz*o,b+dz*s+dx*o]
 let post=null
 for(let s=.8;s<L;s+=1.6){
 const here=walked+s
 if(onRoad(...at(s,0),.8)){post=null;continue}
 for(const k of [-1,1])if(rand()<.55){const [x,z]=at(s,k*(w/2+.12));if(grassy(...at(s,k*(w/2+.6))))part(x,level(x,z)-.06,z,1.5,.17,.16,pick([0x7a634b,0x6d5843,0x87705a]),r)}
 if(rand()<.16){const k=rand()<.5?-1:1,[x,z]=at(s,k*(w/2+.5+rand()*.8));if(grassy(x,z))stone(x,level(x,z),z,.35+rand()*.4,.25+rand()*.25,.35+rand()*.3,pick([0x8c877c,0x9d988c,0x7d796f]))}
 // 옆이 낮은 비탈이면 밧줄 난간을 두른다.
 const drop=k=>level(...at(s,0))-level(...at(s,k*(w/2+3.2))),low=drop(1)>drop(-1)?1:-1
 if(drop(low)>.75){const [x,z]=at(s,low*(w/2+.35)),y=level(x,z);if(grassy(x,z)){part(x,y-.2,z,.12,1.15,.12,0x7a6048,0,pole);if(post&&post.low===low){beam([post.x,post.y+.86,post.z],[x,y+.86,z],.035,0xc4b48f);beam([post.x,post.y+.5,post.z],[x,y+.5,z],.035,0xc4b48f)}post={x,y,z,low}}else post=null}else post=null
 if(!sign&&here>3){const [x,z]=at(s,w/2+1.1);if(grassy(x,z)){sign=true;const y=level(x,z);for(const k of [-.55,.55])part(x+dx*k,y-.2,z+dz*k,.1,1.9,.1,0x6d5843,r);part(x,y+.95,z,1.3,.75,.06,0x8a7152,r);part(x,y+.99,z,1.16,.63,.1,0xdfe0cf,r);part(x,y+1.7,z,1.6,.07,.5,0x5d4a38,r)}}
 if(here-lastBench>55){const k=rand()<.5?-1:1,[x,z]=at(s,k*(w/2+1));if(grassy(x,z)&&Math.abs(level(x+dx,z+dz)-level(x-dx,z-dz))<.35){lastBench=here;bench(x,z,r+(k>0?Math.PI:0))}}
 }
 walked+=L
 }
 }
}
// 연못의 연잎과 수련
function lilies(){
 const pads=[],blooms=[]
 for(const [x,z,r,n] of land.lotus)for(let i=0;i<n;i++){const a=rand()*6.283,q=Math.sqrt(rand())*r,u=x+Math.cos(a)*q,v=z+Math.sin(a)*q,w=D.areas.find(k=>k[0]==='water'&&k.level!==undefined&&inside(k[1],u,v));if(!w||level(u,v)>w.level-.05)continue;const up=rand()<.35?.15+rand()*.45:.03;pads.push([u,w.level+up,v,.28+rand()*.4,up>.1?.25:.02]);if(rand()<.05)blooms.push([u+.2,w.level+up+.18,v])}
 if(!pads.length)return
 const g=new T.CircleGeometry(1,12,.25,5.8).rotateX(-Math.PI/2),m=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:0xffffff,roughness:.6,side:T.DoubleSide}),pads.length),c=new T.Color()
 pads.forEach(([x,y,z,s,t],i)=>{dummy.position.set(x,y,z);dummy.rotation.set((rand()-.5)*t*2,rand()*6.283,(rand()-.5)*t*2);dummy.scale.set(s,1,s);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);m.setColorAt(i,c.set(pick([0x5d8a4b,0x6c9a54,0x4f7b45,0x7fa45c])))})
 m.receiveShadow=true;model.add(m);for(const [x,y,z] of blooms)part(x,y-.08,z,.11,.08,.11,pick([0xf0c3d2,0xf6eef0,0xe59ab8]),0,ball)
}
// 물가를 따라 버드나무를 심는다. [연못 번호, 간격, 물가에서 거리]
function willows(){
 return land.willow.flatMap(([id,gap,off])=>{const p=D.areas[id][1],out=[];let next=gap/2,run=0;for(let i=0;i<p.length;i++){const [a,b]=p[i],[c,d]=p[(i+1)%p.length],L=Math.hypot(c-a,d-b);for(;next<run+L;next+=gap*(.7+rand()*.6)){const t=(next-run)/L,x=lerp(a,c,t),z=lerp(b,d,t),q=[[-1],[1]].map(([k])=>[x-(d-b)/L*off*k,z+(c-a)/L*off*k,4]).find(q=>!inside(p,q[0],q[1]));if(q)out.push(q)}run+=L}return out})
}
// 운동장을 받치는 옹벽과 위쪽 초록 울타리
function fieldWall(p,text='conc'){
 const color=text==='rock'?0x9a8d7c:0xaeaaa0,n=p.length,c=p.reduce(([a,b],[x,z])=>[a+x/n,b+z/n],[0,0])
 const out=p.map(([x,z])=>{const L=Math.hypot(x-c[0],z-c[1]);return [x+(x-c[0])/L*2.6,z+(z-c[1])/L*2.6]}),top=level(...p[0])
 eachEdge(out,(x,z,a,b,L,r)=>{for(let k=0,m=Math.max(1,Math.round(L/2));k<m;k++){const t=(k+.5)/m,u=lerp(x,a,t),v=lerp(z,b,t),e=1.6/Math.hypot(u-c[0],v-c[1]),lo=Math.min(level(u,v),level(u+(u-c[0])*e,v+(v-c[1])*e)),h=top-lo;if(h<.5||onLane(u,v,-1,.4))continue
 part(u,lo-.6,v,L/m+.12,h+.85,.45,color,r);part(u,top+.2,v,L/m+.14,.14,.62,0xc4c1b8,r);for(let y=1.4;y<h;y+=1.4)part(u,lo+y,v,L/m+.12,.05,.5,0x8f8b81,r)}})
 fence(out,3,0x3f8f6d)
}
let meshMap
function meshTexture(){
 if(meshMap)return meshMap
 const c=surface(64);c.strokeStyle='#fff';c.lineWidth=7;c.strokeRect(0,0,64,64);meshMap=texture(c);return meshMap
}
function fence(p,h,color){
 eachEdge(p,(x,z,a,b,L,r)=>{
 const n=Math.max(1,Math.round(L/3))
 for(let i=0;i<n;i++){const u=lerp(x,a,i/n),v=lerp(z,b,i/n);part(u,level(u,v),v,.07,h,.07,color,0,pole)}
 for(const y of [.1,h])beam([x,level(x,z)+y,z],[a,level(a,b)+y,b],.05,color)
 const map=meshTexture().clone();map.repeat.set(L/.35,h/.35);map.needsUpdate=true
 const m=new T.Mesh(new T.PlaneGeometry(L,h),new T.MeshStandardMaterial({map,color,transparent:true,alphaTest:.12,side:T.DoubleSide}));m.position.set((x+a)/2,(level(x,z)+level(a,b))/2+h/2,(z+b)/2);m.rotation.y=r;model.add(m)
 })
}
// 흰 철골 트러스 기둥과 초록 그물
function golfNet(p,h=13){
 p.forEach(([x,z],i)=>{
 const [a,b]=p[(i+1)%p.length],L=Math.hypot(a-x,b-z),y=level(x,z)
 for(const [u,v] of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])part(x+u,y,z+v,.12,h,.12,0xe9ebea,0,pole)
 for(let e=0;e<h-1;e+=1.4){beam([x-.5,y+e,z-.5],[x+.5,y+e+1.4,z-.5],.06,0xe9ebea);beam([x+.5,y+e,z+.5],[x-.5,y+e+1.4,z+.5],.06,0xe9ebea);beam([x-.5,y+e,z+.5],[x-.5,y+e+1.4,z-.5],.06,0xe9ebea)}
 if(L<6)return
 for(const e of [4.2,h])beam([x,y+e,z],[a,level(a,b)+e,b],.22,0xe9ebea)
 const map=meshTexture().clone();map.repeat.set(L/.5,(h-4.2)/.5);map.needsUpdate=true
 const m=new T.Mesh(new T.PlaneGeometry(L,h-4.2),new T.MeshStandardMaterial({map,color:0x2f9a78,transparent:true,opacity:.75,alphaTest:.06,side:T.DoubleSide}));m.position.set((x+a)/2,y+4.2+(h-4.2)/2,(z+b)/2);m.rotation.y=-Math.atan2(b-z,a-x);model.add(m)
 })
}
// 콘크리트 지하주차장 출입구. r은 들어가는 방향
function portal(x,z,r,w=12,color=0xcfc0a2){
 const y=level(x,z),c=Math.cos(r),s=Math.sin(r),at=(a,b)=>[x+c*a+s*b,z-s*a+c*b],put=(a,b,e,W,H,d,k)=>{const [u,v]=at(a,b);part(u,y+e,v,W,H,d,k,r)}
 for(const k of [-1,1]){put(k*(w/2-1.1),0,-.3,2.2,3.7,7,color);put(k*(w/2+.2),6,-.3,.4,1.9,7,color)}
 put(0,0,2.7,w,.9,7,color);put(0,0,3.6,w+.3,.16,7.3,0xb3a78e);put(0,-.6,-.2,w-2,2.9,5.6,0x17191a);put(0,3.55,2.75,w-3,.5,.1,0x3b4f8a)
}
// 정문 석재 질감. 한 장이 가로 3.6m 세로 2.4m를 덮고, 돌판 줄눈·화강석 반점·거친 면을 그린다.
const masonrySkins=new Map()
function masonry(kind='ashlar',color=0xcfc5b6){
 const key=kind+color;if(masonrySkins.has(key))return masonrySkins.get(key)
 const W=768,H=512,c=surface(W);c.canvas.height=H;c.fillStyle='#f1eeea';c.fillRect(0,0,W,H)
 for(let i=0;i<9000;i++){c.fillStyle=pick(['rgba(96,88,80,.16)','rgba(255,255,255,.3)','rgba(150,132,112,.16)']);c.fillRect(rand()*W,rand()*H,1.6,1.6)}
 const rows=kind==='rough'?6:kind==='conc'?2:4,rh=H/rows
 for(let r=0;r<rows;r++){
 const n=kind==='rough'?5:kind==='conc'?2:3,cw=W/n,off=kind==='conc'?0:(r%2)*cw/2
 for(let i=-1;i<=n;i++){
 const x=i*cw+off,t=rand();for(const q of [x])  {c.fillStyle=t<.5?`rgba(84,72,60,${t*.22})`:`rgba(255,252,246,${(t-.5)*.4})`;c.fillRect(q,r*rh,cw,rh)}
 if(kind==='rough'){for(let k=0;k<26;k++){const a=x+rand()*cw,b=r*rh+rand()*rh;c.fillStyle=pick(['rgba(60,52,46,.11)','rgba(255,250,240,.26)']);c.beginPath();c.ellipse(a,b,5+rand()*17,3+rand()*7,rand()*3,0,7);c.fill()}
 c.fillStyle='rgba(255,252,246,.34)';c.fillRect(x+3,r*rh+3,cw-6,5);c.fillStyle='rgba(48,42,36,.2)';c.fillRect(x+3,(r+1)*rh-9,cw-6,6)}
 c.fillStyle=kind==='rough'?'rgba(70,64,58,.45)':'rgba(82,74,66,.62)';c.fillRect(x-1.5,r*rh,kind==='rough'?5:3,rh)
 if(kind==='conc')for(const [p,q] of [[.12,.2],[.88,.2],[.12,.8],[.88,.8]]){c.beginPath();c.arc(x+cw*p,(r+q)*rh,4,0,7);c.fillStyle='rgba(60,58,54,.5)';c.fill()}
 }
 c.fillStyle=kind==='rough'?'rgba(70,64,58,.45)':'rgba(82,74,66,.62)';c.fillRect(0,r*rh-1.5,W,kind==='rough'?5:3)
 }
 const map=texture(c);map.repeat.set(1/3.6,1/2.4)
 const m=new T.MeshStandardMaterial({color,map,bumpMap:map,bumpScale:kind==='rough'?1.1:.5,roughness:.9});masonrySkins.set(key,m);return m
}
const plainSkins=new Map()
function plain(color,rough=.6,metal=.1){const k=[color,rough,metal].join();if(!plainSkins.has(k))plainSkins.set(k,new T.MeshStandardMaterial({color,roughness:rough,metalness:metal}));return plainSkins.get(k)}
// 정문·상징문 공통 도구: 좌표계, 표지판, 경비실, 차량 차단기, 자연석 표지석, 등록
function gateFrame(x,z,r){
 const c=Math.cos(r),s=Math.sin(r),c0=c,s0=s,y0=level(x,z)
 const at=(u,v)=>[x+u*c+v*s,z-u*s+v*c]
 const put=(u,v,y,w,h,d,color,geo=cube,dr=0)=>{const [a,b]=at(u,v);const g=level(a,b),low=y<=.15?Math.min(y0+y,g-.35):y0+y;part(a,low,b,w,y<=.15?y0+y+h-low:h,d,color,r+dr,geo)}
 const bar=(a,b,t,color,w=t)=>{const [x1,z1]=at(a[0],a[1]),[x2,z2]=at(b[0],b[1]);beam([x1,y0+a[2],z1],[x2,y0+b[2],z2],t,color,w)}
 // 정면 윤곽(좌우, 높이)을 그대로 두께만큼 밀어낸다. dr=PI/2면 길과 나란한 벽이 된다.
 const shape=(pts,{u=0,v=0,y=0,depth=1,skin,holes=[],dr=0,curve=24,bevel=0}={})=>{
  const sh=pts instanceof T.Shape?pts:new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1])))
  for(const h of holes)sh.holes.push(h instanceof T.Path?h:new T.Path(h.map(p=>new T.Vector2(p[0],p[1]))))
  const geo=new T.ExtrudeGeometry(sh,{depth,curveSegments:curve,bevelEnabled:!!bevel,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2});geo.translate(0,0,-depth/2)
  const m=new T.Mesh(geo,skin),[a,b]=at(u,v);m.position.set(a,y0+y,b);m.rotation.y=r+dr;m.castShadow=m.receiveShadow=true;model.add(m);return m
 }
 // 줄눈 있는 돌기둥·돌벽. 땅이 기울어도 뜨지 않게 아래로 묻는다.
 const slab=(u,v,y,w,h,d,skin,dr=0)=>{const [a,b]=at(u,v),low=y<=.1?Math.min(0,level(a,b)-y0)-.5:y;return shape([[-w/2,low],[w/2,low],[w/2,y+h],[-w/2,y+h]],{u,v,depth:d,skin,dr})}
 // 정문 앞뒤의 차도·보도 바닥. 도로 데이터가 끊긴 큰길 쪽까지 실제 폭으로 이어 그린다. 캠퍼스 밖 부분은 걸을 때만 보인다.
 const apron=({u=[-20,20],v=[-10,16],roads=[[-7,7]],side='#b9b5ac',tile=[.6,.3],band,draw})=>{
  land.paved.push((p,q)=>{const dx=p-x,dz=q-z,a=dx*c0-dz*s0,b=dx*s0+dz*c0;return roads.some(([m,n,e=v[0],f=v[1]])=>a>m-.7&&a<n+.7&&b>e-.5&&b<f+.5)})
  const W=u[1]-u[0],L=v[1]-v[0],k=Math.min(46,(mobileGraphics?1024:2048)/Math.max(W,L)),c=surface(8);c.canvas.width=Math.round(W*k);c.canvas.height=Math.round(L*k);c.scale(k,k);c.translate(-u[0],-v[0])
  c.fillStyle=side;c.fillRect(u[0],v[0],W,L)
  for(let i=0;i<W*L*5;i++){c.fillStyle=rand()<.5?'rgba(0,0,0,.055)':'rgba(255,255,255,.075)';const a=u[0]+Math.floor(rand()*W/tile[0])*tile[0],b=v[0]+Math.floor(rand()*L/tile[1])*tile[1];c.fillRect(a,b,tile[0],tile[1])}
  c.fillStyle='rgba(40,36,32,.2)';for(let a=u[0];a<u[1];a+=tile[0])c.fillRect(a,v[0],.018,L);for(let b=v[0];b<v[1];b+=tile[1])c.fillRect(u[0],b,W,.018)
  if(band){c.fillStyle=band;for(let a=u[0]+3;a<u[1];a+=4.2)c.fillRect(a,v[0],.3,L)}
  for(const [a,b,p=v[0],q=v[1]] of roads){
   c.fillStyle='#cfccc5';c.fillRect(a-.22,p,b-a+.44,q-p);c.fillStyle='#57585a';c.fillRect(a,p,b-a,q-p)
   for(let i=0;i<(b-a)*(q-p)*26;i++){c.fillStyle=pick(['rgba(0,0,0,.09)','rgba(255,255,255,.06)','rgba(120,112,100,.08)']);c.fillRect(a+rand()*(b-a),p+rand()*(q-p),.05,.05)}
  }
  const pen={c,
   line:(a,b,color='#f1efe8',w=.14,dash)=>{c.strokeStyle=color;c.lineWidth=w;c.setLineDash(dash||[]);c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();c.setLineDash([])},
   zebra:(a,b,p,q,color='#efede6',color2)=>{for(let x=a,i=0;x<b;x+=.95,i++){c.fillStyle=i%2?color2||'transparent':color;if(i%2&&!color2)continue;c.fillRect(x,p,.5,q-p)}},
   hatch:(P,color='#e2b02c')=>{c.save();c.beginPath();P.forEach(q=>c.lineTo(...q));c.closePath();c.strokeStyle=color;c.lineWidth=.16;c.stroke();c.clip();for(let i=-60;i<60;i+=1.5){c.beginPath();c.moveTo(-40,i-28);c.lineTo(40,i+28);c.stroke()}c.restore()},
   fill:(a,b,p,q,color)=>{c.fillStyle=color;c.fillRect(a,p,b-a,q-p)},
   text:(t,x,y,h,color='#f1efe8')=>{c.save();c.translate(x,y);c.scale(.62,1.5);c.fillStyle=color;c.font=`800 ${h}px "Apple SD Gothic Neo",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(t,0,0);c.restore()}}
  draw?.(pen)
  const map=texture(c);map.wrapS=map.wrapT=T.ClampToEdgeWrapping;const skin=new T.MeshStandardMaterial({map,roughness:.95,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
  const nu=Math.ceil(W),nv=Math.ceil(L),P=[[],[]],Q=[[],[]],node=(i,j)=>{const a=u[0]+W*i/nu,b=v[0]+L*j/nv,[x,z]=at(a,b);return [x,level(x,z)+.235,z,i/nu,1-j/nv]}
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
   const t=[node(i,j),node(i,j+1),node(i+1,j+1),node(i+1,j)],o=t.every(q=>inside(D.edge,q[0],q[2]))?0:1
   for(const q of [t[0],t[1],t[2],t[0],t[2],t[3]]){P[o].push(q[0],q[1],q[2]);Q[o].push(q[3],q[4])}
  }
  P.forEach((p,o)=>{if(!p.length)return;const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(Q[o],2));geo.computeVertexNormals();const m=new T.Mesh(geo,skin);m.receiveShadow=true;if(o){m.visible=false;land.beyond.push(m)}model.add(m)})
  // 바닥이 깔린 곳의 잔디와 관목은 걷어낸다
  const TNN=Math.sqrt(turf.length);for(let a=u[0];a<=u[1];a+=.4)for(let b=v[0];b<=v[1];b+=.4){const [x,z]=at(a,b),i=Math.floor((x/D.size+.5)*TNN),j=Math.floor((z/D.size+.5)*TNN);if(i>=0&&j>=0&&i<TNN&&j<TNN)turf[j*TNN+i]=0}
  const off=q=>{const dx=q[0]-x,dz=q[1]-z,a=dx*c0-dz*s0,b=dx*s0+dz*c0;return a<u[0]-.5||a>u[1]+.5||b<v[0]-.5||b>v[1]+.5}
  for(const list of [bushes,petals]){const keep=list.filter(off);list.length=0;list.push(...keep)}
 }
 // 대나무: 가는 줄기 위로 잔 잎뭉치가 층층이 달린다
 const bamboo=(u,v)=>{const [a,b]=at(u,v);if(D.buildings.some(q=>inside(q[2],a,b)))return;const h=6.5+rand()*4,l=level(a,b);part(a,l,b,.09,h,.09,pick([0x6f8f45,0x85994f,0x5c7f3c]),0,pole);for(let k=0;k<2;k++)shrub(a+(rand()-.5)*1.3,b+(rand()-.5)*1.3,h*(.72+rand()*.32),1.5+rand()*.8,pick([0x9fc06a,0x8fb45c,0xaac776]))}
 // 파라솔
 const parasol=(u,v,color=0x2476c4)=>{put(u,v,0,.07,2.3,.07,0xd8dcde,pole);const m=new T.Mesh(new T.ConeGeometry(1.9,.65,4),plain(color,.7,0)),[a,b]=at(u,v);m.position.set(a,y0+2.55,b);m.rotation.y=r+Math.PI/4;m.castShadow=true;model.add(m)}
 // 차선 분리봉과 화분 줄
 const cones=(u0,v0,u1,v1,n)=>{for(let i=0;i<n;i++){const t=n<2?0:i/(n-1),u=lerp(u0,u1,t),v=lerp(v0,v1,t);put(u,v,0,.3,.06,.3,0x2c2c2c,pole);put(u,v,.05,.11,.75,.11,0xe4502c,pole);put(u,v,.45,.125,.1,.125,0xf4f1ea,pole)}}
 const pots=(u0,v0,u1,v1,n)=>{for(let i=0;i<n;i++){const t=n<2?0:i/(n-1),u=lerp(u0,u1,t),v=lerp(v0,v1,t),[a,b]=at(u,v);put(u,v,0,1.25,.42,1.25,0x34332f,pole);shrub(a,b,1.25,1)}}
 const label=(u,v,y,w,h,text,opt={})=>{
  const vertical=!!opt.vertical
  const mode=opt.mode||(opt.bg?'plaque':'channel')
  const aspect=w/Math.max(.2,h)
  const ph=vertical?Math.min(1536,Math.max(512,Math.round(512/Math.max(.18,aspect)))):384
  const pw=vertical?Math.min(512,Math.max(192,Math.round(ph*aspect))):Math.min(2048,Math.max(384,Math.round(ph*aspect)))
  const ff=opt.font==='serif'?'"AppleMyungjo","NanumMyeongjo","Batang",Georgia,serif':'"Apple SD Gothic Neo","Pretendard","Noto Sans KR",Helvetica,sans-serif'
  const wt=opt.weight||(opt.font==='serif'?600:700)
  const track=opt.track??(opt.font==='serif'?.18:.14)
  const drawTracked=(ctx,str,cx,cy,px,maxW,tr,fill,stroke,blur)=>{
   const chars=[...str];if(!chars.length)return
   ctx.font=`${wt} ${px}px ${ff}`
   const ws=chars.map(ch=>ctx.measureText(ch).width),gap=px*tr
   const tot=ws.reduce((a,b)=>a+b,0)+gap*Math.max(0,chars.length-1)
   const sc=tot>maxW?maxW/tot:1
   ctx.save();ctx.translate(cx,cy);ctx.scale(sc,1)
   let x=-tot/2
   ctx.textAlign='left';ctx.textBaseline='middle'
   if(blur){ctx.shadowColor=blur;ctx.shadowBlur=px*.16;ctx.shadowOffsetX=0;ctx.shadowOffsetY=px*.04}
   for(let i=0;i<chars.length;i++){
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=Math.max(1.5,px*.045);ctx.strokeText(chars[i],x,0)}
    if(fill){ctx.fillStyle=fill;ctx.fillText(chars[i],x,0)}
    x+=ws[i]+gap
   }
   ctx.restore()
  }
  const drawVertical=(ctx,str,cx,y0p,y1p,px,maxW,fill,stroke)=>{
   const chars=[...str];if(!chars.length)return
   const step=(y1p-y0p)/Math.max(1,chars.length)
   const fpx=Math.min(px,step*.84,maxW*.86)
   ctx.font=`${wt} ${fpx}px ${ff}`;ctx.textAlign='center';ctx.textBaseline='middle'
   for(let i=0;i<chars.length;i++){
    const cy=y0p+(i+.5)*step
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=Math.max(1.5,fpx*.045);ctx.strokeText(chars[i],cx,cy)}
    if(fill){ctx.fillStyle=fill;ctx.fillText(chars[i],cx,cy)}
   }
  }
  const makeFace=(tint,isShadow=false)=>{
   const cv=surface(mobileGraphics?Math.ceil(pw/2):pw,mobileGraphics?Math.ceil(ph/2):ph)
   if(mobileGraphics)cv.scale(cv.canvas.width/pw,cv.canvas.height/ph)
   const padX=pw*(opt.padX??(mode==='plaque'||mode==='led'?.11:.06))
   const maxW=pw-padX*2
   if(!isShadow&&(mode==='plaque'||mode==='led')){
    const bg=opt.bg||(mode==='led'?'#0d141e':'#2c3540')
    cv.fillStyle=bg;cv.fillRect(0,0,pw,ph)
    // 미세한 브러시드 메탈/석재 질감 또는 LED 도트 매트릭스
    if(mode==='led'){
     const gr=cv.createLinearGradient(0,0,0,ph);gr.addColorStop(0,'rgba(40,95,180,.26)');gr.addColorStop(1,'rgba(8,14,24,.35)');cv.fillStyle=gr;cv.fillRect(0,0,pw,ph)
     cv.fillStyle='rgba(0,0,0,.36)'
     for(let py=0;py<ph;py+=5)cv.fillRect(0,py,pw,1.5)
     for(let px=0;px<pw;px+=6)cv.fillRect(px,0,1.2,ph)
     cv.strokeStyle='#1d242c';cv.lineWidth=14;cv.strokeRect(7,7,pw-14,ph-14)
    }else{
     const gr=cv.createLinearGradient(0,0,pw,ph);gr.addColorStop(0,'rgba(255,255,255,.07)');gr.addColorStop(.5,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.12)');cv.fillStyle=gr;cv.fillRect(0,0,pw,ph)
     for(let i=0;i<Math.min(1800,pw*ph/90);i++){cv.fillStyle=i%2?'rgba(255,255,255,.035)':'rgba(0,0,0,.045)';cv.fillRect(rand()*pw,rand()*ph,2+rand()*6,1.2)}
     cv.strokeStyle=opt.border||'rgba(255,255,255,.18)';cv.lineWidth=Math.max(3,Math.min(pw,ph)*.014)
     const ins=Math.max(10,Math.min(pw,ph)*.045);cv.strokeRect(ins,ins,pw-ins*2,ph-ins*2)
     // 모서리 고정 볼트 4개
     cv.fillStyle='rgba(195,202,208,.55)'
     for(const bx of [ins*1.55,pw-ins*1.55])for(const by of [ins*1.55,ph-ins*1.55]){cv.beginPath();cv.arc(bx,by,Math.max(2.5,Math.min(pw,ph)*.012),0,6.283);cv.fill()}
    }
   }
   const mainCol=isShadow?'rgba(10,14,20,.65)':(tint||opt.color||'#1d242a')
   const subCol=isShadow?'rgba(10,14,20,.58)':(tint||opt.subColor||opt.color||'#3f4a52')
   const mPx=(opt.mainPx||(opt.sub?112:148))*(ph/384)*(opt.scale||1)
   const sPx=(opt.subPx||46)*(ph/384)*(opt.scale||1)
   if(isShadow){cv.filter=`blur(${Math.max(2,Math.round(ph*.018))}px)`}
   if(vertical){
    const topP=ph*.08,botP=opt.sub?ph*.68:ph*.92
    if(mode==='carved'&&!isShadow){
     drawVertical(cv,text,pw/2+2,topP+2,botP+2,mPx,maxW,'rgba(255,252,244,.32)')
     drawVertical(cv,text,pw/2-1.5,topP-1.5,botP-1.5,mPx,maxW,'rgba(12,14,16,.45)')
    }
    drawVertical(cv,text,pw/2,topP,botP,mPx,maxW,mainCol)
    if(opt.sub){
     if(!isShadow){cv.fillStyle=subCol;cv.globalAlpha=.45;cv.fillRect(pw*.28,ph*.705,pw*.44,Math.max(2,ph*.003));cv.globalAlpha=1}
     drawTracked(cv,opt.sub,pw/2,ph*.83,Math.min(sPx*1.3,pw*.34),maxW,.12,subCol)
    }
   }else{
    const cyMain=opt.sub?ph*.40:ph*.51,cySub=ph*.74
    if(mode==='carved'&&!isShadow){
     // 석재 V-컷 음각: 우하단 햇빛 림 + 좌상단 깊은 그림자 + 미세 돌결
     drawTracked(cv,text,pw/2+2.2,cyMain+2.2,mPx,maxW,track,'rgba(255,250,242,.38)')
     drawTracked(cv,text,pw/2-1.6,cyMain-1.6,mPx,maxW,track,'rgba(14,16,18,.52)')
     if(opt.sub){
      drawTracked(cv,opt.sub,pw/2+1.4,cySub+1.4,sPx,maxW,track+.08,'rgba(255,250,242,.3)')
      drawTracked(cv,opt.sub,pw/2-1.1,cySub-1.1,sPx,maxW,track+.08,'rgba(14,16,18,.42)')
     }
    }
    let faceFill=mainCol
    if(mode==='channel'&&!isShadow&&!tint){
     // 3D 금속/아크릴 채널 문자 상단 미세 하이라이트 그라데이션
     const c0=new T.Color(opt.color||'#1d242a'),cHi=c0.clone().lerp(new T.Color(0xffffff),.22),cLo=c0.clone().multiplyScalar(.84)
     const lg=cv.createLinearGradient(0,cyMain-mPx*.55,0,cyMain+mPx*.55)
     lg.addColorStop(0,'#'+cHi.getHexString());lg.addColorStop(.45,'#'+c0.getHexString());lg.addColorStop(1,'#'+cLo.getHexString())
     faceFill=lg
    }
    const glow=mode==='led'&&!isShadow?'rgba(165,210,255,.55)':null
    drawTracked(cv,text,pw/2,cyMain,mPx,maxW,track,faceFill,null,glow)
    if(opt.sub){
     if(mode==='plaque'&&!isShadow&&opt.divider){cv.fillStyle=subCol;cv.globalAlpha=.32;cv.fillRect(pw*.34,ph*.59,pw*.32,2.5);cv.globalAlpha=1}
     drawTracked(cv,opt.sub,pw/2,cySub,sPx,maxW,opt.subTrack??(track+.1),subCol,null,glow)
    }
   }
   return texture(cv)
  }
  const dir=opt.flip?-1:1,dr=opt.dr||0
  const placePlane=(dv,du,dy,map,matOpt)=>{
   const [a,b]=at(u+du*dir,v+dv*dir),m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,...matOpt}))
   m.position.set(a,y0+y+dy,b);m.rotation.y=r+dr+(opt.flip?Math.PI:0);model.add(m);return m
  }
  if(mode==='channel'){
   const depth=opt.depth??.075,cBase=new T.Color(opt.color||'#1d242a'),sideHex='#'+cBase.clone().multiplyScalar(.48).getHexString()
   // 1) 벽면 접촉 드롭 섀도우(공중 자립 채널 문자는 opt.noShadow로 생략)
   if(!opt.noShadow){
    const shMap=makeFace(null,true)
    placePlane(.006,.024,-.026,shMap,{transparent:true,depthWrite:false,roughness:1,metalness:0,opacity:.68,polygonOffset:true,polygonOffsetFactor:-1})
   }
   // 2) 3D 채널 측면 두께(입체 적층 3겹)
   const sideMap=makeFace(sideHex,false)
   for(const f of [.28,.6,.88])placePlane(depth*f,0,0,sideMap,{transparent:true,alphaTest:.32,roughness:.55,metalness:opt.metal??.42})
   // 3) 전면 광택/브러시드 메탈 문자
   const frontMap=makeFace(null,false)
   return placePlane(depth,0,0,frontMap,{transparent:true,alphaTest:.32,roughness:opt.rough??(opt.metal?.28:.32),metalness:opt.metal??.38})
  }
  if(mode==='carved'){
   const map=makeFace(null,false)
   return placePlane(.012,0,0,map,{transparent:true,alphaTest:.14,roughness:.92,metalness:.02,polygonOffset:true,polygonOffsetFactor:-2})
  }
  if(mode==='led'){
   const map=makeFace(null,false)
   return placePlane(.02,0,0,map,{roughness:.38,metalness:.15,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.45})
  }
  // mode === 'plaque' (물리 두께 베젤 + 미세 질감 현판)
  const map=makeFace(null,false)
  return placePlane(.025,0,0,map,{roughness:opt.rough??.46,metalness:opt.metal??.22})
 }
 const booth=(u,v,opt={})=>{
  const w=opt.w||3.4,d=opt.d||2.3,h=opt.h||2.85,base=opt.base??0xc6c3ba,frame=opt.frame??0x3b4248,roof=opt.roof??0x485056
  put(u,v,0,w+.35,.22,d+.35,0xa9a69d)
  put(u,v,.2,w,.85,d,base)
  put(u,v,1.05,w-.16,h-1.2,d-.16,0x7c9aa8,glassBox)
  for(const sx of [-1,1])for(const sz of [-1,1])put(u+sx*(w/2-.06),v+sz*(d/2-.06),1.05,.12,h-1.1,.12,frame)
  put(u,v,h-.12,w+.7,.28,d+.7,roof)
  put(u,v,h+.14,w+.74,.08,d+.74,opt.accent??0x8c9398)
 }
 const barrier=(u,v,dir=1,len=3.4)=>{
  put(u,v,0,.38,1.08,.36,0x373f46);put(u,v,.86,.42,.2,.38,0xd68c28)
  for(let i=0;i<6;i++)put(u+dir*(.22+(i+.5)*len/6),v,.92,len/6-.02,.08,.05,i%2?0xd9382e:0xf5f5f0)
  put(u+dir*len,v,0,.1,.92,.1,0x6d757a,pole)
 }
 const rockSign=(u,v,w,h,d,text,sub,ink='#1c242b',opt={})=>{
  const [a,b]=at(u,v),y=level(a,b)
  put(u,v,0,w+1.2,.28,d+1.1,0x9e9b93)
  stone(a,y+h*.45+.2,b,w*1.12,h*1.18,d*1.2,0xa7a197,r)
  stone(a-c*w*.34,y+h*.34+.2,b+s*w*.34,w*.48,h*.85,d*.92,0x969188,r+.3)
  stone(a+c*w*.34,y+h*.34+.2,b-s*w*.34,w*.48,h*.82,d*.88,0x9e988e,r-.25)
  // 자연석 앞뒤로 매끈하게 연마해 판 음각 석판 면(공중에 뜬 스티커 느낌 제거)
  const fw=w*.74,fh=h*.54,fy=h*.52+.18
  for(const sg of [1,-1]){
   put(u,v+sg*d*.34,fy-fh/2,fw+.16,fh+.14,.14,0x8f8a82)
   put(u,v+sg*d*.38,fy-fh/2+.04,fw,fh,.1,0xb7b2a8)
   label(u,v+sg*(d*.435),fy,fw*.92,fh*.84,text,{mode:'carved',font:'serif',sub,color:ink,subColor:ink,track:.18,mainPx:opt.mainPx||116,subPx:opt.subPx||42,flip:sg<0,...opt})
  }
 }
 const bollards=(u0,u1,v,n)=>{for(let i=0;i<n;i++){const u=lerp(u0,u1,n<2?.5:i/(n-1));put(u,v,0,.22,.78,.22,0x9a9a94,pole);put(u,v,.68,.23,.08,.23,0x3a4246,pole)}}
 // 차도를 덮지 않고 양옆 보행 광장만 깔아 도로·중앙선·횡단보도를 그대로 살린다.
 const pads=(roadHalf,outerW,depth,color=0xc6c3ba)=>{
  const pw=Math.max(2,outerW-roadHalf)
  for(const s of [-1,1])put(s*(roadHalf+pw/2),0,.04,pw,.14,depth,color)
 }
 // 정문 앞 한국형 유리 버스정류장(지붕·유리벽·노선도·벤치·BIS 도착안내 단말기)
 const busStop=(u,v,name='정문',accent=0x24489c,dr=0)=>{
  const f=gateFrame(...at(u,v),r+dr)
  f.put(0,0,.04,5.4,.12,2.4,0xb8b6ae)
  for(const sx of [-2.3,0,2.3])f.put(sx,-.82,.1,.11,2.55,.11,0x353c42)
  f.put(0,-.82,.45,4.6,2.05,.05,0x8aa8b4,glassBox)
  // 유리벽 내부 실제 노선도·시간표 라이트박스
  f.put(-1.15,-.76,1.12,1.52,1.18,.08,0x323940)
  f.label(-1.15,-.71,1.71,1.4,1.06,name,{mode:'plaque',sub:'순환 · 시내버스 노선안내',bg:'#eceae2',color:'#1e2832',subColor:'#495662',border:'rgba(30,40,50,.22)',mainPx:88,subPx:46,divider:true})
  f.put(0,-.25,2.62,5.6,.16,2.15,0x3a4249)
  f.put(0,.82,2.60,5.64,.24,.12,0x2a3138)
  f.put(0,.84,2.80,5.64,.06,.12,accent)
  f.put(.65,-.42,.46,2.4,.07,.45,0x946f4a)
  for(const sx of [-.25,1.55])f.put(sx,-.42,.1,.08,.38,.36,0x353c42)
  // BIS 실시간 버스 도착안내 LED 전광판 기둥
  f.put(3.15,.2,.1,.14,2.85,.14,0x353c42,pole)
  f.put(3.15,.2,1.62,.58,1.12,.14,0x272e34)
  f.label(3.15,.30,2.18,.48,.82,'BUS',{mode:'led',sub:'도착안내',bg:'#0b131c',color:'#f4b942',subColor:'#7ce8a4',mainPx:120,subPx:66})
  // 절제된 크기의 정류장 명패(지붕 전면 헤더 바)
  f.label(0,.90,2.71,2.2,.22,name,{mode:'channel',color:'#eef1f3',mainPx:118,track:.12,depth:.02,metal:.2})
 }
 // 국기·교기 게양대 3기
 const flags=(u,v,colors=[0xf5f5f2,0x24489c,0xc43638],gap=2.2)=>{
  colors.forEach((col,i)=>{const q=u+(i-(colors.length-1)/2)*gap;put(q,v,0,.38,.32,.38,0xa8a69e,pole);put(q,v,.3,.09,9.2,.09,0xd4d8da,pole);put(q+.68,v,7.8,1.35,.88,.04,col)})
 }
 // 정문 앞 사다리꼴/테이퍼 모노리스 기둥(충북대 등)
 const taper=(u,v,w0,w1,d0,d1,h,color,slope=0,steps=10)=>{
  for(let i=0;i<steps;i++){const t=(i+.5)/steps,y0_=i/steps*h,dh=h/steps+.04,w=lerp(w0,w1,t),d=lerp(d0,d1,t);put(u,v,y0_,w,dh,d,color)}
  if(slope)bar([u-w1/2,v,h-slope*.5],[u+w1/2,v,h+slope*.5],.28,color,d1)
 }
 const register=(title,top,approach=22)=>{
  const entry=[approach,16,28,12,34].map(q=>at(0,q)).find(([a,b])=>inside(D.edge,a,b)&&!D.buildings.some(q=>inside(q[2],a,b)))||at(0,14)
  targets.push({baseY:y0,x,z,top:y0+top,title,n:0,floors:0,maxFloor:0,hq:false,library:false,style:2,at,front:null,known:true,r,sign:1,entry,door:[x,z],scale:24,custom:true})
  places.add(new Option(title,targets.length-1))
 }
 return {x,z,r,y0,at,apron,bamboo,shape,slab,parasol,cones,pots,put,bar,label,booth,barrier,rockSign,bollards,pads,busStop,flags,taper,register}
}
function landscape(){
 ponds();growGrass();retaining();slopeSteps();trails();lilies();hedges();furniture();sports(model)
 for(const p of land.guard)guards(p)
 for(const [i,,text] of land.plateau)fieldWall(D.areas[i][1],text)
 for(const make of land.extra)make()
 plantBushes()
}
