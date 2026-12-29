// 브라우저의 장면 안에서 실행한다. 테스트에서는 동일한 형식의 작은 지형과 포장 삼각형을 넣는다.
function scanRoads(input){
 const {data,ground,walk,contains,meshes}=input??{
  data:D,ground:level,walk:stepHeight,contains:(x,z)=>inside(D.edge,x,z),
  // streets()가 만든 비색인 포장만 사용한다. 차선·연석·주차장·나무 등은 제외한다.
  meshes:pavement.children.filter(m=>m.visible&&m.isMesh&&m!==pavement.curbs&&!m.geometry.index&&
   m.material!==parkingSurface.mat&&m.material.map&&[-2,-1].includes(m.material.polygonOffsetFactor))
   .map(m=>({road:m.material.polygonOffsetFactor===-2,xyz:m.geometry.attributes.position.array}))
 }
 const buckets=new Map(),cell=v=>Math.floor(v/4),key=(i,j)=>i*100000+j
 // 수직선과 삼각형의 교차점을 평면 무게중심 좌표로 구한다.
 for(const {road,xyz:a} of meshes){
  for(let i=0;i<a.length;i+=9){
   const [x,y,z,b,h,c,d,k,e]=a.subarray(i,i+9)
   const det=(b-x)*(e-z)-(c-z)*(d-x)
   if(!Number.isFinite(det+y+h+k))throw Error('포장 정점 오류')
   if(Math.abs(det)<1e-9)continue
   const tri={road,x,y,z,dx:b-x,dz:c-z,ex:d-x,ez:e-z,dh:h-y,dk:k-y,det}
   for(let u=cell(Math.min(x,b,d));u<=cell(Math.max(x,b,d));u++){
    for(let v=cell(Math.min(z,c,e));v<=cell(Math.max(z,c,e));v++){
     const id=key(u,v)
     if(!buckets.has(id))buckets.set(id,[])
     buckets.get(id).push(tri)
    }
   }
  }
 }
 function hit(x,z,road){
  let low=Infinity,high=-Infinity
  for(const t of buckets.get(key(cell(x),cell(z)))||[]){
   if(t.road!==road)continue
   const a=((x-t.x)*t.ez-(z-t.z)*t.ex)/t.det,b=((z-t.z)*t.dx-(x-t.x)*t.dz)/t.det
   if(a< -1e-6||b< -1e-6||a+b>1.000001)continue
   const y=t.y+a*t.dh+b*t.dk
   low=Math.min(low,y);high=Math.max(high,y)
  }
  return high===-Infinity?[null,null]:[low,high]
 }
 function raw(x,z){
  const grid=data.elev
  const index=(q,n)=>Math.min(n-1.000001,Math.max(0,(q/data.size+.5)*(n-1)))
  const u=index(x,grid[0].length),v=index(z,grid.length),i=Math.floor(u),j=Math.floor(v)
  const row=r=>grid[r][i]+(grid[r][i+1]-grid[r][i])*(u-i)
  return row(j)+(row(j+1)-row(j))*(v-j)
 }
 const summary={roads:0,underground:0,samples:0,missing:0,buried:0,overlap:0},profiles=[]
 for(const [id,[w,points,opt]] of data.roads.entries()){
  if(opt?.kind==='underground'){summary.underground++;continue}
  if(!Number.isFinite(w)||w<=0||points.length<2)throw Error('도로 폭·좌표 확인 '+id)
  summary.roads++
  const lanes=[['중앙',0,w>=4]]
  for(const [sign,label,sw] of [[-1,'좌',opt?.left??1.46],[1,'우',opt?.right??1.46]]){
   lanes.push([label+'측 끝',sign*w/2,w>=4])
   if(w>=4&&sw>.05)lanes.push([label+'측 인도',sign*(w+sw)/2,false])
  }
  for(const [lane,offset,road] of lanes){
   const result={id,lane,samples:0,missing:0,buried:0,overlap:0}
   let distance=0,prev=null
   for(let i=1;i<points.length;i++){
    const [a,b]=points[i-1],[c,d]=points[i],dx=c-a,dz=d-b,length=Math.hypot(dx,dz)
    if(!Number.isFinite(length+offset))throw Error('도로 좌표·보도 폭 확인 '+id)
    if(!length)continue
    const n=Math.ceil(length/.4)
    for(let j=0;j<=n;j++){
     const x=a+dx*j/n-dz*offset/length,z=b+dz*j/n+dx*offset/length
     if(!contains(x,z)){prev=null;continue}
     const groundY=ground(x,z),step=walk(x,z),elev=raw(x,z),s=distance+length*j/n
     if(!Number.isFinite(groundY+step+elev))throw Error('도로 높이 오류 '+id)
     const [bottom,surface]=hit(x,z,road)
     const point={s,x,z,elev,level:groundY,surface,step}
     result.samples++
     if(surface===null){
      result.missing++;result.firstMissing??=point
     }else{
      const gap=surface-groundY
      if(surface-bottom>.001){result.overlap++;result.firstOverlap??={...point,bottom}}
      if(gap<=0)result.buried++
      if(!result.min||gap<result.min.gap)result.min={...point,gap}
      if(!result.max||gap>result.max.gap)result.max={...point,gap}
     }
     if(prev&&s>prev.s){
      for(const k of ['elev','level','surface','step']){
       if(point[k]===null||prev[k]===null)continue
       const delta=point[k]-prev[k],ds=s-prev.s,slope=delta/ds
       const name='jump_'+k
       if(!result[name]||Math.abs(delta)>Math.abs(result[name].delta))result[name]={...point,delta,ds,slope}
       if(slope*prev['slope_'+k]<0){
        const change=Math.abs(slope-prev['slope_'+k]),turn='turn_'+k
        if(!result[turn]||change>result[turn].change)result[turn]={...point,change,at:prev.s}
       }
       point['slope_'+k]=slope
      }
     }
     prev=point
    }
    distance+=length
   }
   for(const k of ['samples','missing','buried','overlap'])summary[k]+=result[k]
   profiles.push(result)
  }
 }
 if(summary.roads&&(!summary.samples||summary.samples===summary.missing))throw Error('지상 도로의 실제 포장면 검출 실패')
 return {summary,profiles}
}
module.exports={scanRoads}
