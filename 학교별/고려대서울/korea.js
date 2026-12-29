// 고려대학교 서울캠퍼스. 개별 조사 기록과 사진 판정은 이어서하기 및 작업별 검토를 참조한다.
{

// 본관 장축(u, 북동)과 정문 방향(v, 남동)은 교내 공용 좌표를 회전해 쓴다.
const theta=.853,co=Math.cos(theta),si=Math.sin(theta)
const point=(u,v)=>[293+co*u+si*v,-55-si*u+co*v]
const local=(x,z)=>[(x-293)*co-(z+55)*si,(x-293)*si+(z+55)*co]
const pair=[-1,1]
const noise=(a,b)=>{const v=Math.sin(a*41.31+b*19.27)*32461.552;return v-Math.floor(v)}
let smoothBox
function put(u,v,y,w,h,d,color,angle=0,geo){
 const [x,z]=point(u,v)
 part(x,y,z,w,h,d,color,theta+angle,geo||(smoothBox??=new T.BoxGeometry()))
}
// 실물 사진을 붙이지 않고 석재의 가로 줄눈과 결, 슬레이트 겹침을 그린다.
function masonryMap(slate){
 const g=surface(1024),spacing=slate?32:64
 g.fillStyle=slate?'#494e55':'#8b8275';g.fillRect(0,0,1024,1024)
 for(let y=0;y<1024;y+=spacing){
  let x=y/spacing%2?-spacing:0
  while(x<1024){
   const w=slate?48:spacing*(.8+noise(x,y)*1.97),q=noise(y+.1,x+.35)
   const t=(slate?145:189)+Math.floor(q*(slate?39:38))
   g.fillStyle='rgb('+t+','+(t-1)+','+(t-4)+')'
   g.fillRect(x+1,y+1,w-2,spacing-2)
   g.fillStyle='#fff5';g.fillRect(x+2,y+1,w-3,2)
   g.fillStyle='#17130e44';g.fillRect(x,y+spacing-3,w-1,2)
   if(!slate){
    const size=14+Math.floor(noise(y,x)*17)
    for(let i=0;i<size;i++){
     const s=x+noise(y+i,x)*(.72*w)+3,t=y+3+noise(x+i,y)*(.72*spacing)
     g.fillStyle=i%2?'#54483b22':'#fffffe36'
     g.beginPath();g.moveTo(s,t);g.lineTo(s+5+noise(i,x)*w*.2,t+2);g.lineTo(s+2,t+7);g.fill()
    }
   }
   x+=w
  }
 }
 const raster=g.getImageData(0,0,1024,1024)
 for(let n=0;n<raster.data.length;n+=4){
  const x=n/4%1024,y=n/4096|0,delta=(noise(x,y)-.5)*46+(noise(x>>2,y>>2)-.5)*19+(noise(x>>3,y>>3)-.5)*8
  for(let j=0;j<3;j++)raster.data[n+j]+=delta
 }
 g.putImageData(raster,0,0)
 return texture(g)
}
const finishes={}
function atelier(k){
 const layer=new Map(),base=k.y0
 const meshFor=type=>{
  if(!layer.has(type))layer.set(type,{p:[],uv:[],c:[]})
  return layer.get(type)
 }
 function polygon(type,points,tint,holes=[]){
  const flat=points.concat(...holes)
  const shape=ring=>ring.map(p=>new T.Vector2(p[3],p[4]))
  const triangles=T.ShapeUtils.triangulateShape(shape(points),holes.map(shape))
  const {p,uv,c}=meshFor(type),col=new T.Color(tint)
  const lo=type==='glass'?Math.min(...flat.map(a=>a[4])):0
  const hi=type==='glass'?Math.max(...flat.map(a=>a[4])):1
  for(const tri of triangles)for(const n of tri){
   const [u,v,y,s,t]=flat[n],q=point(u,v)
   p.push(q[0],base+y,q[1]);uv.push(s/5.6,t/5.6);const f=type==='glass'?.54+1.26*(t-lo)/(hi-lo):1
   c.push(col.r*f,col.g*f,col.b*f)
  }
 }
 const slab=(u,v,y,w,h,d,c,angle=0,geo)=>put(u,v,base+y,w,h,d,c,angle,geo)
 function roof(points,col=0x9a9fa6,type='slate'){
  const [a,b,h]=points[0],[x,z]=points[1],l=Math.hypot(x-a,z-b)||1
  polygon(type,points.map(([u,v,y])=>[u,v,y,((u-a)*(x-a)+(v-b)*(z-b))/l,Math.hypot(((v-b)*(x-a)-(u-a)*(z-b))/l,y-h)]),col)
 }
 function wall(u,v,angle,width,bottom,top,stone,peak=0,span=width,clad='stone'){
  const dx=Math.cos(angle),dz=-Math.sin(angle)
  const at=(s,y,o=0)=>[u+s*dx-o*dz,v+s*dz+o*dx,y,s,y]
  const box=(s,o,y,w,h,d,c,geo)=>{const [a,b]=at(s,y,o);slab(a,b,y,w,h,d,c,angle,geo)}
  const face=(path,o,col,type='plain')=>polygon(type,path.map(([s,y])=>at(s,y,o)),col)
  const holes=[],half=width/2
  const outer=[[-half,bottom],[half,bottom],[half,top],...(peak?(span<width?[[span/2,top],[0,top+peak],[-span/2,top]]:[[0,top+peak]]):[]),[-half,top]]
  const frame=0x363735,trim=0xcfc8b7
  function stroke(a,b,o,t,d,c){
   const [x,y]=a,[X,Y]=b,l=Math.hypot(X-x,Y-y),sx=(Y-y)*t/l/2,sy=(x-X)*t/l/2
   const poly=[[x-sx,y-sy],[X-sx,Y-sy],[X+sx,Y+sy],[x+sx,y+sy]]
   face(poly,o,c)
   for(const side of [0,2]){
    const m=poly[side],n=poly[side+1]
    polygon('plain',[[m,o],[n,o],[n,o-d],[m,o-d]].map(([[a,h],q],i)=>[...at(a,h,q).slice(0,3),i===0||i===3?0:l,q]),c)
   }
  }
  function opening(s,y,w,h,arch=0,options={}){
   const {bars=2,rows=5,door=false,depth=.24,sill=true,trimWidth=.095,round=false,iron=false,blind=true,glass,edge=trim}=options
   const left=s-w/2,right=s+w/2,head=y+h-arch
   const cap=t=>round?head+arch*Math.sqrt(Math.max(0,1-t*t)):head+arch*Math.sqrt(Math.max(0,(1-Math.abs(t))*(1+Math.abs(t)*.48)))
   const count=arch?12:1
   const crest=Array.from({length:count+1},(_,i)=>[left+w*i/count,cap(i*2/count-1)])
   const shape=[[left,y],[right,y],...crest.slice().reverse()]
   holes.push(shape.map(([x,h])=>at(x,h)))
   face(shape,-depth,door?0x22201b:glass??[0x485761,0x546473,0x64737b,0x455159][Math.floor(noise(u+s,v+y)*4)],'glass')
   shape.forEach(([a,b],i)=>{
    const [x,t]=shape[(i+1)%shape.length],l=Math.hypot(a-x,b-t)
    polygon('plain',[[a,b,0,0],[x,t,0,l],[x,t,-depth,l],[a,b,-depth,0]].map(([p,y,d,k])=>[...at(p,y,d).slice(0,3),k,d]),i===0?0xafa695:i===1?0x867f73:0x736b5e)
   })
   for(const x of [left,right]){
    if(!door){
     const side=Math.sign(x-s)
     face([[x,y],[x-side*.052,y],[x-side*.052,head],[x,head]],-depth+.01,0x262625)
    }
    box(x,-depth+.02,y,.066,head-y,.075,frame)
    box(x+Math.sign(x-s)*trimWidth/2,.018,y,trimWidth,head-y,.095,edge)
   }
   for(let j=1;j<=count;j++){
    const a=crest[j-1],b=crest[j]
    stroke(a,b,-depth+.04,.066,.06,frame)
    stroke(a,b,.065,trimWidth*1.55,.085,edge)
   }
   for(let i=1;i<bars;i++){
    const x=left+i*w/bars
    box(x,-depth+.045,y,door?.085:.03,cap(2*i/bars-1)-y,.047,frame)
   }
   for(let j=1;j<=rows;j++)box(s,-depth+.046,y+(head-y)*j/rows-.02,w,j===rows||j===Math.ceil(rows/2)?.06:.029,.046,frame)
   if(sill){
    box(s,.045,y-.086,w+.26,.115,.23,edge)
    face([[left-.08,y-.09],[right+.11,y-.09],[right+.067,y-.137],[left-.09,y-.137]],.007,0x847f74)
   }
   if(iron){
    for(let q=1;q<=7;q++)box(left+q*w/8,-.055,y,.025,h,.023,0x757873)
    for(let a of [.16,.8])box(s,-.05,y+h*a,w,.033,.04,0x878983)
   }
   if(!door&&blind){
    const t=noise(u+s*5,y+v)
    if(t>.57){
     const b=(head-y)*(.08+(t-.57)*.75)
     face([[left,head-b],[right,head-b],[right,head-.04],[left,head-.04]],-depth+.006,t>.8?0xa9aba3:0x87908d)
     for(let a=.1;a<b;a+=.09)face([[left,head-a],[right,head-a],[right,head-a+.014],[left,head-a+.014]],-depth+.008,0x666c68)
    }
   }
   if(door)for(const side of pair)box(s+side*.16,-depth+.14,y+.75,.035,.62,.08,0x987d50)
  }
  function close(){polygon(clad,outer.map(([a,b])=>at(a,b)),stone,holes)}
  return {box,face,opening,close,stroke}
 }
 function finish(){
  for(const [type,arrays] of layer){
   const g=new T.BufferGeometry()
   for(const [attr,data,size] of [['position',arrays.p,3],['uv',arrays.uv,2],['color',arrays.c,3]])g.setAttribute(attr,new T.Float32BufferAttribute(data,size))
   g.computeVertexNormals()
   if(!finishes[type]){
    const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:type==='glass'?.27:.85,metalness:type==='glass'?.25:0})
    if(type==='stone'||type==='slate'){
     mat.map=masonryMap(type==='slate')
     mat.bumpMap=mat.map;mat.bumpScale=type==='stone'?.074:.021
    }
    finishes[type]=mat
   }
   const mesh=new T.Mesh(g,finishes[type])
   mesh.castShadow=mesh.receiveShadow=true
   mesh.userData={raised:true,finish:type}
   if(Number.isInteger(k.id)&&k.id>=0){mesh.userData.idx=k.id;pickables.push(mesh)}
   model.add(mesh)
  }
 }
 // 계단과 포디움은 보행 높이도 동일한 단면을 쓴다.
 function deck(u,v,y,w,d,c,depth=.56,angle=0){
  slab(u,v,y-depth,w,depth,d,c,angle)
  const a=Math.cos(angle),b=Math.sin(angle),[mx,mz]=point(u,v)
  platforms.push((x,z)=>{
   if(Math.abs(x-mx)+Math.abs(z-mz)>w+d)return
   const [q,r]=local(x,z),du=q-u,dv=r-v
   if(Math.abs(du*a-dv*b)<=w/2&&Math.abs(du*b+dv*a)<=d/2)return base+y
  })
 }
 return {slab,wall,roof,finish,deck}
}

// 표고는 격자 안 상대 기준면(참고값 19.97m)을 뺀다. 길이 만나는 지점은 하나의 높이로 연결한다.
libraryPattern.korea=/^중앙도서관$/
land.avenue=0
land.hedge=0
land.paver=1
// 교문 쪽 쌍등과 보행 포장, 본관 진입부는 전용 설계에서 위치를 정한다.
land.paved.push((x,z)=>{
 const [u,v]=local(x,z)
 return v>76&&v<233&&u>-164&&u<140||u>166&&u<257&&v>0&&v<86
})
const grid=elevation
const profile=(s,list)=>{
 for(let i=1;i<list.length;i++)if(s<=list[i][0]){
  const [l,a]=list[i-1],[r,b]=list[i]
  return a+(b-a)*Math.max(0,(s-l)/(r-l))
 }
 return list.at(-1)[1]
}
const lawnSlope=[[-14,34.93],[8,34.93],[14,34.43],[26,33.94],[44,33.48],[58,31.63],[70,30.04],[74,29.53],[77,29.24],[88,29.17],[99,28.32],[126,26.52],[152,25.21],[182,24.32],[215,23.36]]
const avenueSlope=[[-74,31.6],[-43,29.68],[-25,29.24],[37,29.24],[70,30.1],[130,35.1],[158,37.2],[164,37.42],[171,38.05],[181,38.05]]
const plazaSlope=[[78,29.24],[85,29.21],[87.8,29.15],[92.4,28.413],[97.8,28.32],[126,26.52],[146.5,25.42],[153.38,25.21],[181,24.31],[189.4,24.11],[202,23.91],[210,23.45],[215,23.36],[219,23.21],[230,22.07],[236,21.59]]
const gateSlope=[[-126,25.84],[-95,25.44],[-73,24.75],[-49,24.13],[-24,24.075],[27,24.075],[47,24.12],[78,24.18],[94,24.41],[114,24.88],[130,25.23]]
const librarySlope=[[50,41.08],[59,40.96],[80,38.24],[84,38.05]]
elevation=(x,z)=>{
 let y=grid(x,z)
 const [u,v]=local(x,z)
 if(u< -236||u>280||v< -70||v>250)return y
 const mix=(h,gap,width)=>{y+=(h-19.97-y)*(1-smooth(Math.max(0,gap)/width))}
 mix(profile(v,lawnSlope),Math.max(-22-v,v-213,Math.abs(u-2)-(v<47?47:v<80?47-(v-47)*.26:38)),10)
 mix(profile(u,avenueSlope),Math.max(77-v,v-89,-80-u,u-187),12-6*smooth((40-Math.abs(u-2))/9))
 if(v>77&&v<247&&u<157){
  const central=profile(v,plazaSlope)
  const rise=profile(u,gateSlope)-24.075
  const run=profile(u,avenueSlope)-29.24
  const away=smooth((v-136)/43)
  const top=run*smooth((142-v)/56)*smooth((Math.abs(u-2)-21)/58)
  const gate=rise*away
  mix(central+gate+top,Math.max(87-v,v-235,Math.abs(u-2)-(v<155?75:75+smooth((v-155)/28)*10)),9)
  mix(central+gate,Math.max(183-v,v-197,-121-u,u-135),11)
  // 양쪽 진입부의 경사 시작은 교차 보도 다음이다. 사면 위 화단은 도로보다 조금 높다.
  if(v>191&&Math.abs(u)>77){
   const s=smooth((v-195.9)/8.783)
   const h=profile(u,gateSlope)+.022-(Math.min(199,v)-188)*.022+s*(.351+smooth((122-Math.abs(u))/20)*.415)
   mix(h,Math.max(195-v,v-216,-130-u,u-135,85-Math.abs(u)),9.51)
  }
  // 석축 뒤 숲이 차도 가장자리보다 높게 남는다. 주차장 개구부와 안암로 쪽 보도를 비운다.
  if(v>197&&v<236){
   const d=Math.abs(u),reach=u>0?232.54-d*.019:233.4+d*.022
   const width=24.41+Math.max(0,217-v)*.694+Math.max(0,v-221)*.734
   const back=smooth((d-width)/7.71)*smooth((reach-v)/7.51)
   y+=back*smooth((v-197)/6.91)*smooth((91-d)/14)*(1.39+noise(Math.floor(u/25),6)*.33)
  }
 }
 mix(41.08,Math.max(170-u,u-264,-36-v,v-63),13)
 mix(profile(v,librarySlope),Math.max(171-u,u-191,-34-v,v-84),9)
 // SK미래관의 아치 아래에서 대강당 쪽 높은 보행로까지의 단차. 정문 차로와 종단을 잇는다.
 if(u< -65&&v>63&&v<212){
  const h=profile(v,[[70,33.65],[88,32.75],[106,31.5],[128,27.36],[146,25.93],[166,25.64],[181,25.55],[190,25.4],[205,25.26]])
  const offset=profile(u,[[-166,.48],[-146,.21],[-123,.045],[-114,0],[-101,-.014],[-87,-.387],[-70,-.89]])
  mix(h+offset*smooth((v-143)/42),Math.max(-166-u,u+79,77-v,v-195.3),10)
 }
 if(u< -110&&v>104&&v<239){
  const ramp=profile(v,[[106,28.64],[123,27.84],[143,26.347],[151,26.03],[162,25.95],[178,25.872],[190,25.784],[197,25.747],[231,25.516]])
  mix(ramp,Math.max(-207-u,u+165,126.36-v,v-211),11)
  mix(25.883+(154-v)*.014,Math.max(-179-u,u+155,145-v,v-164),6.1)
  mix(25.72+(189-v)*.0115,Math.max(-177-u,u+153,165-v,v-195),7.04)
  // 방지턱은 포장 형상에서 별도로 올린다. 얕은 배수 구배는 인도 밖에서 고르게 잇는다.
  mix(25.602,Math.max(-160-u,u+121.36,198.2-v,v-229.13),5.501)
 }
 // 연못을 파기 전 수변 양쪽을 정리한다. 숲길은 수면 위에서 정문 쪽으로 완만히 내려간다.
 if(u< -18&&u> -130&&v>193&&v<247){
  const strip=profile(u,[[-119,25.62],[-100,25.479],[-84.3,25.45],[-73.4,24.959],[-68,24.746],[-54,24.343],[-43,24.111],[-36,24.007],[-29,23.859]])
  mix(strip,Math.max(-117.3-u,u+30,226.45-v,v-233.87),7.663)
  mix(25.42,Math.max(-111.6-u,u+83.2,218.6-v,v-231.59),5.768)
  const z=profile(u,[[-125,25.62],[-110,26.054],[-89,25.736],[-80.244,25.541],[-73,25.244],[-67,25.143],[-58,24.853],[-49.37,24.654],[-44.8,24.544],[-37.41,24.323],[-32.41,24.201],[-29,24.091]])
  mix(z,Math.max(-84-u,u+29,202.732-v,v-(u< -51?204:204+11.26*smooth((u+51)/20))),6.976)
 }
 // 백주년기념삼성관. 정문 쪽 회랑의 양끝은 같은 단 위에 놓고 윗길을 향해 올라간다.
 if(u>68&&u<185&&v>81&&v<204){
  const a=(u-122.36)*.999662-(v-180.141)*.025997,b=(u-122.36)*.025997+(v-180.141)*.999662
  const west=profile(b,[[-98,31.73],[-88,30.967],[-82,30.476],[-74,29.727],[-60,28.969],[-48,28.712],[-39,26.336],[-32.1,25.561],[-20,25.327],[-9,25.134],[0,25.017],[12,24.882]])
  const east=profile(b,[[-98,36.47],[-84,35.73],[-76,35.405],[-63,35.318],[-53,34.79],[-42,33.58],[-33,32.171],[-18,29.371],[-8,26.954],[-3,25.485],[2,25.131],[11,24.99]])
  const height=lerp(west,east,smooth((a+21.29)/44.301))
  mix(height,Math.max(-37.902-a,a-31.404,-87.2-b,b-5.731),7.49)
  mix(25.097+.005*clamp(a,-23,25),Math.max(-27-a,a-28.623,-1.541-b,b-4.931),6.932)
 }
 return y
}

// 본관. 두 끝의 교차 박공과 양쪽 각 세 개씩의 앞·뒤 지붕창, 출입문 네 곳을 따로 짓는다.
designs[0]=k=>{
 const {slab,wall,roof,finish,deck}=atelier(k)
 const stone=0xeee4cc,dress=0xc7bfae,trim=0xd9d1bc,cap=0x51555a,pipe=0x343d3b
 const floor=[1.17,5.86,10.39],winH=[2.81,2.85,2.32],e=13.92,h=17.94
 const gable=(f,w,rise)=>{
  for(const s of pair){
   f.stroke([s*w/2,e],[0,e+rise],.105,.22,.36,dress)
   f.box(s*(w/2-.17),.035,e-.15,.42,.38,.45,dress)
  }
 }
 function band(f,w,y,width=.17,depth=.2,color=trim){
  f.box(0,.04,y,w+.05,width,depth,color)
 }
 function drain(f,s){
  f.box(s,.14,-.22,.128,e+.25,.128,pipe,pole)
  for(const y of [1.1,4.7,8.6,12.5])f.box(s,.12,y,.154,.07,.23,0x525954)
 }
 function lamp(f,x,y){
  f.box(x,.09,y,.11,.24,.18,pipe)
  f.box(x,.24,y+.05,.04,.27,.07,pipe)
  f.box(x,.24,y+.31,.19,.24,.19,0xd1c7a2,pole)
  for(const p of [.29,.55])f.box(x,.24,y+p,.246,.058,.246,pipe,pole)
  for(const s of pair)f.box(x+s*.074,.29,y+.34,.025,.22,.025,pipe)
 }
 function portal(f,x,w,bottom,H,depth){
  f.opening(x,bottom,w,H,w*.57,{door:true,depth,bars:2,rows:0,sill:false,trimWidth:.18})
  const Y=bottom+H-w*.57
  for(const s of pair){
   f.box(x+s*(w/2+.18),.055,bottom,.095,Y-bottom,.135,dress)
   f.box(x+s*(w/2+.07),.095,bottom,.13,.69,.19,dress)
   f.box(x+s*(w/2-.055),-depth+.06,bottom,.115,Y-bottom,.09,0x292a27)
   for(let j=0;j<2;j++){
    const a=x+s*w*(.14+j*.218)
    f.box(a,-depth+.06,bottom+.77,w*.185,Y-bottom-.88,.028,0x8396a1,glassBox)
    f.box(a,-depth+.07,bottom+.095,w*.186,.565,.043,0x39332f)
   }
   for(let i=0;i<14;i++){
    const arc=j=>{const t=1-j/14;return [x+s*(w/2+.16)*t,Y+(w*.57+.19)*Math.sqrt((1-t)*(1+t*.48))]}
    f.stroke(arc(i),arc(i+1),.125,.108,.099,dress)
   }
  }
  f.box(x,-depth+.093,Y-.075,w,.12,.11,0x242523)
 }
 // 두 날개 사이 긴 벽. 뒤쪽은 모서리까지 창이 모두 네모이고 아래층에 창살이 있다.
 for(const a of pair){
  const u=2+a*14.85
  for(const side of pair){
   const fore=side>0,v=fore?3.8:-7.8,r=fore?0:Math.PI
   const f=wall(u,v,r,18.9,-1.2,e,stone)
   const bay=fore?[-8.04,-5.64,-4.31,-1.3,0,1.3,4.31,5.64,8.04]:[-7.65,-5.89,-4.18,-.99,.99,4.18,5.89,7.65]
   for(const x of bay)for(let j=0;j<3;j++)
    f.opening(x,floor[j],1.01,winH[j],fore&&j===1?.64:0,{bars:3,rows:j===2?5:7,iron:!fore&&!j,trimWidth:fore?.095:.045})
   for(const [y,d,c] of [[.95,.24,dress],[4.81,.09,dress],[9.64,.12,dress],[13.58,.17,dress],[13.8,.12,pipe]])band(f,18.9,y,d,.27,c)
   for(const s of pair)drain(f,s*9.18)
   f.close()
   const left=u-9.53,right=u+9.53,V=v+side*.19
   roof([[left,V,e-.1],[right,V,e-.1],[right,-2,h],[left,-2,h]])
   // 어두운 금속 테두리와 맞배 지붕창을 슬레이트 면 안쪽까지 잇는다.
   for(const off of [-5.04,0,5.04]){
    const X=u+off,z=v-side*1.04,b=14.6,y=15.94,mid=y+.48
    const dorm=wall(X,z,r,2.03,b,y,0x76777a,.48)
    for(const s of pair){
     dorm.opening(s*.448,b+.13,.76,1.09,0,{bars:2,rows:3,sill:false,depth:.115,trimWidth:.044,edge:cap})
     const x=X+s*1.065,front=z+side*.145
     dorm.stroke([0,mid],[s*1.06,y],.148,.13,.2,cap)
     roof([[x,front,y],[x,z-side*2.6,y],[X,z-side*2.6,mid],[X,front,mid]],0x757d84)
     dorm.face([[s*.892,b-.05],[s*1.015,b-.05],[s*1.015,y],[s*.892,y]],.011,cap)
     const flank=wall(X+s*1.015,z-side*1.23,s*Math.PI/2,2.46,b-.14,y,0x767b81)
     flank.close()
    }
    dorm.box(0,.023,b,2.1,.107,.205,cap)
    dorm.close()
   }
  }
  slab(u,-2,h-.062,18.97,.135,.24,cap)
  // 양 끝의 큰 박공과 안으로 돌아가는 짧은 벽
  const mid=2+a*29.7
  for(const side of pair){
   const fore=side>0,v=fore?8.25:-12.45,f=wall(mid,v,fore?0:Math.PI,10.8,-1.2,e,stone,h-e)
   const row=(n,y,w,height,dx,iron=false)=>{
    for(let j=0;j<n;j++)f.opening((j-(n-1)/2)*dx,y,w,height,0,{bars:w>.9?3:2,rows:height>2?6:3,iron})
   }
   if(fore){
    row(5,1.17,1.09,2.87,1.34)
    for(const s of pair)f.opening(s*3.77,5.86,.83,2.62,0,{bars:2,rows:7})
    for(const s of [-1,0,1])f.opening(s*1.42,5.86,1.14,s?2.73:3.01,.67,{bars:3,rows:6})
    row(4,10.34,1.1,2.38,1.4)
   }else{
    for(const y of floor)for(const x of [-2.43,0,2.43])f.opening(x,y,.99,y>10?2.4:2.7,0,{iron:y<3})
   }
   row(3,14.19,.76,1.29,.975)
   band(f,10.8,.92,.18,.29,dress)
   gable(f,10.8,h-e)
   f.close()
   const length=fore?4.45:4.65
   const g=wall(2+a*24.3,v-side*length/2,-a*Math.PI/2,length,-1.2,e,stone)
   for(let j=0;j<3;j++)g.opening(0,floor[j],1.01,winH[j],0,{iron:!fore&&!j})
   band(g,length,.94);band(g,length,13.79,.14,.28,pipe);g.close()
  }
  const edge=2+a*35.1
  const f=wall(edge,-2.1,a*Math.PI/2,20.7,-1.2,e,stone,h-e,10.8)
  for(let j=0;j<3;j++){
   for(const x of [-1.32,0,1.32])f.opening(x,floor[j],1.072,winH[j],0,{bars:3,rows:6})
   for(const x of [-8.57,-5.01,8.57])f.opening(x*a,floor[j],.86,winH[j],0,{bars:2,rows:6,iron:!j&&x>0,trimWidth:.056})
   f.opening(a*4.94,6+j*2.76,.92,1.34,0,{rows:3,trimWidth:.052})
   f.opening((j-1)*.943,14.24,.724,1.14,0,{rows:3})
  }
  for(const s of pair){
   drain(f,s*9.66)
   f.box(s*7.85,.035,13.76,5,.145,.26,pipe)
  }
  gable(f,10.8,h-e)
  portal(f,a*4.94,1.89,.405,3.06,.68)
  lamp(f,a*4.94,3.82)
  f.box(-a*3.14,.035,.96,14.4,.18,.23,dress)
  f.box(a*8.26,.035,.96,4.12,.18,.23,dress)
  f.close()
  deck(edge+a*.164,-7.04,.405,2.25,.54,trim,.67,a*Math.PI/2)
  deck(edge+a*.603,-7.04,.264,2.51,.35,dress,.55,a*Math.PI/2)
  deck(edge+a*.947,-7.04,.128,2.78,.35,trim,.51,a*Math.PI/2)
  // 십자 용마루 두 개의 골을 겹쳐 잇는다.
  for(const s of pair){
   const l=mid+s*5.54
   roof([[l,-12.49,e-.09],[l,8.29,e-.09],[mid,8.29,h],[mid,-12.49,h]])
   const v=-2.1+s*5.45
   roof([[mid-5.44,v,e-.055],[mid+5.44,v,e-.055],[mid+5.44,-2.1,h],[mid-5.44,-2.1,h]])
  }
  slab(mid,-2.1,h-.04,.21,.126,20.82,cap)
  slab(mid,-2.1,h-.045,10.83,.12,.22,cap)
 }
 // 가운데 탑. 정면은 네 쌍의 2연창을 세로로 쌓고 좌우 버팀기둥을 위로 좁힌다.
 const towerHeight=20.83
 const rect=(u,v,w,d)=>[[u-w/2,v+d/2],[u+w/2,v+d/2],[u+w/2,v-d/2],[u-w/2,v-d/2]].map(([a,b])=>point(a,b))
 k.mass(rect(2,-2.05,10.8,12.9),0,21.85,{all:null},{cope:null,autoRoof:false,parapet:1.02,roof:0x67877a})
 function battlement(f,width,n){
  band(f,width,20.32,.19,.29,dress)
  band(f,width,20.54,.114,.46,trim)
  f.box(0,-.146,towerHeight-.045,width,.52,.374,dress)
  const unit=width/n
  for(let i=0;i<n;i++){
   const x=(i+.5)*unit-width/2
   f.box(x,-.146,21.24,unit*.7,.53,.38,dress)
   f.box(x,-.146,21.755,unit*.7+.07,.095,.42,trim)
  }
 }
 function buttress(f,x){
  for(const [a,b,w] of [[-.65,5.1,1.03],[5.1,10.75,.88],[10.75,15.65,.76],[15.65,19.55,.63]]){
   const d=w*.56
   f.box(x,.114,a,w,b-a,d,0xaea596)
   f.face([[x-w/2,a],[x+w/2,a],[x+w/2,b],[x-w/2,b]],.115+d/2,stone,'stone')
   f.box(x,.127,b-.113,w+.09,.122,d+.123,trim)
   if(a>0)for(const s of pair)f.stroke([x+s*w*.5,b],[x,b+.33],.166+d/2,.092,.176,dress)
  }
 }
 const front=wall(2,4.4,0,10.8,-1.3,towerHeight,stone)
 portal(front,0,2.56,.673,4.017,1.434)
 for(const s of pair){
  front.opening(s*2.745,2.01,.725,1.91,0,{rows:5,trimWidth:.054})
  lamp(front,s*1.817,4.34)
  buttress(front,s*4.66)
  for(const [j,y] of [6.13,10.27,14.23,17.4].entries()){
   for(const m of pair)front.opening(s*2.055+m*.628,y,1.02,[2.95,2.64,1.92,1.86][j],j%2?.627:0,{bars:3,rows:j>1?4:6,depth:.29,trimWidth:.142})
   front.box(s*2.055,.041,y-.076,2.695,.125,.26,trim)
   if(j===3)for(const m of pair){
    const arc=t=>[s*2.055+m*1.36*t,18.63+1.19*Math.sqrt((1-t)*(1+.53*t))]
    for(let a=0;a<12;a++)front.stroke(arc(a/12),arc((a+1)/12),.135,.145,.14,trim)
   }
  }
  for(const x of [s*.685,s*3.394]){
   front.box(x,.07,5.97,.22,13.95,.246,dress)
   front.box(x,.209,5.94,.066,14.06,.057,trim)
  }
  front.box(s*.254,.071,5.96,.197,14.05,.27,dress)
  for(const y of [10.1,14.12,17.16])front.stroke([s*.452,y-.175],[0,y+.27],.29,.134,.13,trim)
  for(const y of [9.19,13.01,16.26]){
   front.box(s*2.055,.014,y,2.53,.85,.112,dress)
   for(const j of [-1,0,1]){
    const u=s*2.055+j*.79
    front.face([[u-.25,y+.15],[u+.25,y+.15],[u+.25,y+.53],[u,y+.74],[u-.25,y+.53]],.077,0xa7a095)
    for(const m of pair)front.stroke([u+.25*m,y+.526],[u,y+.754],.134,.072,.065,trim)
   }
  }
 }
 for(const y of [5.01,5.78])band(front,8.965,y,.155,.33,trim)
 for(let i=-9;i<=9;i++){
  const x=i*.457
  front.face([[x-.136,5.16],[x+.136,5.16],[x+.136,5.54],[x,5.7],[x-.136,5.54]],.013,0x968b7c)
  for(const s of pair)front.stroke([x+s*.16,5.55],[x,5.707],.103,.097,.123,trim)
 }
 battlement(front,10.8,6)
 front.close()
 const rear=wall(2,-8.5,Math.PI,10.8,-1.3,towerHeight,stone)
 portal(rear,0,1.92,.682,3.09,.43)
 lamp(rear,0,3.87)
 band(rear,10.8,4.72,.18,.24,trim)
 for(const s of pair){
  buttress(rear,4.93*s)
  rear.opening(s*2.44,1.08,.81,2.84,0,{iron:true})
  for(const j of pair)rear.opening(2.5*s+.634*j,5.23,1.016,2.79)
  for(const y of [8.67,12.56,16.28])rear.opening(s*.61,y,.935,2.12)
  for(const y of [10.38,14.08])rear.opening(s*2.97,y,1.09,2.16)
  rear.opening(s*2.52,19.12,.48,.68,0,{bars:1,rows:1,sill:false})
 }
 rear.opening(0,19.47,.34,.32,0,{bars:1,rows:1,sill:false})
 battlement(rear,10.8,6)
 rear.close()
 for(const s of pair){
  const f=wall(2+s*5.4,-2.05,s*Math.PI/2,12.9,13.69,towerHeight,stone)
  for(let m=-2;m<=2;m++)f.opening(m*2.162,19.24,.33,.568,0,{rows:1,bars:1,sill:false})
  for(const j of pair)f.opening(j*5.02,16.09,.475,1.84,0,{bars:1,rows:4})
  battlement(f,12.9,7)
  f.close()
  for(const j of pair){
   const u=2+s*5.11,v=-2.05+j*6.17
   slab(u,v,20.75,.59,1.04,.57,dress)
   slab(u,v,21.76,.62,.09,.64,trim)
  }
  for(const j of pair)slab(2+s*5.103,-2.05+j*6.11,-.89,.614,14.94,.685,dress)
 }
 // 탑 위 국기와 교기. 원단의 처짐과 두 깃대의 간격은 정면 사진에 맞춘 근사치다.
 for(const flag of pair){
  const u=2+2.28*flag,v=-.935
  slab(u,v,20.82,.092,4.43,.092,0xcec9bc,0,pole)
  slab(u,v,25.135,.095,.094,.095,0xb3974e,0,ball)
  const c=surface(384,256)
  c.fillStyle=flag<0?'#fcfcf7':'#8b1237';c.fillRect(0,0,384,256)
  if(flag<0){
   c.translate(192,128);c.rotate(Math.atan2(2,3))
   c.fillStyle='#c42b42';c.beginPath();c.arc(0,0,64,0,Math.PI*2);c.fill()
   c.beginPath();c.arc(0,0,64,0,Math.PI);c.arc(-32,0,32,Math.PI,0,true);c.arc(32,0,32,Math.PI,0);c.fillStyle='#124aaa';c.fill()
   c.resetTransform()
   for(const x of pair)for(const z of pair){
    c.save();c.translate(192,128);c.rotate(Math.atan2(2*z,3*x))
    c.fillStyle='#202023'
    const bits=x<0?(z<0?0:2):(z<0?5:7)
    for(let i=0;i<3;i++)if((bits>>i)&1)for(const t of pair)c.fillRect(96+16*i,t<0?-32:3,10,29)
    else c.fillRect(96+16*i,-32,10,64)
    c.restore()
   }
  }else{
   c.strokeStyle='#e5ceac';c.lineWidth=6
   c.beginPath();c.moveTo(130,62);c.lineTo(254,62);c.quadraticCurveTo(258,156,192,190);c.quadraticCurveTo(126,156,130,62);c.stroke()
  }
  const tex=texture(c),geo=new T.PlaneGeometry(2.024,1.349,14,6),pos=geo.attributes.position
  for(let i=0;i<pos.count;i++){
   const d=pos.getX(i)+1.012,t=pos.getY(i),[x,z]=point(u+d*.95,v+.151*Math.sin(5*d+t)*d)
   pos.setXYZ(i,x,k.y0+24.244+t-.106*d,z)
  }
  geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({map:tex,side:T.DoubleSide,roughness:.95}))
  mesh.userData.idx=k.id;mesh.castShadow=true;model.add(mesh);pickables.push(mesh)
 }
 // 계단·전정의 바닥은 각각 보행 높이도 맞춘다.
 deck(2,3.82,.674,2.53,1.43,dress,1.1)
 deck(2,-9.33,.682,2.65,1.88,dress,.89)
 for(let i=0;i<4;i++){
  deck(2,4.662+i*.345,.671-i*.145,2.66+i*.183,.35,i%2?trim:dress,.77)
  deck(2,-10.415-i*.32,.68-i*.148,2.58,.337,i%2?dress:trim,.78)
 }
 for(const s of pair){
  slab(2+s*1.421,-9.95,-.5,.236,1.451,3.12,dress)
  slab(2+s*1.421,-9.95,.93,.285,.097,3.16,trim)
  slab(2+s*1.608,6.32,.071,.46,.53,.46,0xa76a47,0,pole)
  slab(2+s*1.608,6.32,.549,.528,.115,.528,0xb5784c,0,pole)
  for(let j=0;j<3;j++)slab(2+s*1.608,6.32,.55+j*.276,.248-j*.064,.478,.254-j*.066,0x375225,0,ball)
 }
 finish()
 k.enter(4,0,0,{known:true,path:0,approach:39.1})
}

// 중앙도서관 신관. 도서관 소개와 사진실 K.P 683의 전경, 법학연구원 쪽과 정면 두 현관의 거리 사진을 대조했다.
designs[1]=k=>{
 const {slab,wall,finish,deck}=atelier(k)
 const rough=0xddd7ca,stone=0xc1b8a8,led=0xada79b,pale=0xc9c3b5,dark=0x363436
 const e=19.85,top=23.55
 const base=[1.03,6.64,10.88,15.12],height=[3.14,1.98,1.98,2.03]
 const open=(f,s,y,w,h,arch=0,wide=false)=>f.opening(s,y,w,h,arch,{depth:.239,bars:wide?3:2,rows:h>2.4?3:2,round:true,sill:false,edge:0x858075,trimWidth:.043})
 const panel=(f,x,y,w,h,o,tint=rough)=>{
  f.box(x,o*.5-.011,y,w,h,o+.018,0xa09990)
  f.face([[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]],o+.005,tint,'stone')
 }
 const flat=(x,v,r,w,y0,y1,c)=>wall(x,v,r,w,y0,y1,c,0,w,'plain')
 function bank(f,len,n,end,arches=false,small=-1){
  const unit=(len-2*end)/n,positions=[]
  // 양끝은 폭이 좁은 반원창이 들어간다. 1층 보조문은 다섯 번째 칸이다.
  const ratios=Array.from({length:n},(_,j)=>arches&&(!j||j===n-1)?.793:1)
  const step=(unit*n)/ratios.reduce((v,b)=>v+b,0)
  let p=-len/2+end
  for(let j=0;j<n;j++){
   const bay=ratios[j]*step,s=p+bay/2,arch=ratios[j]<1,w=bay-(arch?1.38:1.48)
   positions.push(s)
   for(let i=0;i<4;i++){
    if(!i&&j===small)continue
    open(f,s,base[i],w,height[i],arch?w*.44:0,!arch&&arches)
    if(!i)f.box(s,.038,.9,w+.075,.149,.243,pale)
    if(!arch&&i>0){
     for(let h=0;h<2;h++)f.box(s,.012,base[i]-.72-h*.73,w,.014,.018,led)
     for(const t of pair)f.box(s+t*w*.171,.012,base[i]-1.94,.017,1.92,.018,led)
    }
   }
   if(j===small){
    f.opening(s,.308,2.41,3.63,1.26,{door:true,sill:false,rows:0,depth:1.07,trimWidth:.143})
    f.box(s,.033,4.486,3.1,.147,.208,pale)
    deck(232.475+s,38.03,.312,2.69,.64,pale,.8)
    deck(232.475+s,38.519,.17,2.85,.34,led,.8)
   }
   if(j>0)panel(f,p,-.925,1.41,18.45,.43)
   p+=bay
  }
  const thick=end+(.685),offset=len/2-thick/2
  for(const s of pair)panel(f,offset*s,-1.26,thick,18.8,.43)
  panel(f,0,17.39,len,2.46,.434)
  f.box(0,.245,19.726,len+.07,.124,.532,pale)
  f.box(0,.384,17.397,len,.087,.203,led)
  for(const s of positions){
   if(s===positions[small])continue
   f.box(s,.127,-1.07,unit,1.919,.31,stone)
  }
  f.close()
  return positions
 }
 const front=(a,b,c,small)=>bank(flat((a+b)/2,37.8,0,b-a,-1.4,e,stone),b-a,c,.68,true,small)
 front(187.2,203.55,4)
 front(216.45,248.5,8,4)
 for(const a of pair){
  const u=a<0?187.2:248.5
  bank(flat(u,22.26,a*Math.PI/2,31.08,-1.37,e,stone),31.08,8,.76)
  slab(u+a*.204,38.005,-1.01,.435,e+1,.438,0xa49e92)
 }
 // 현관의 주탑 두 개는 외벽보다 앞으로 나와 아래 아치와 긴 상부 창을 감싼다.
 const frontDoor=flat(210,39,0,7.4,-1,23.17,pale)
 frontDoor.opening(0,.527,4.02,4.31,2.038,{sill:false,door:true,bars:4,rows:0,depth:.76,trimWidth:.16})
 for(const s of pair){
  const x=210+s*5.075
  const f=wall(x,41.15,0,2.75,-1,23.1,rough)
  f.box(0,.034,.14,2.91,1.127,.148,led)
  f.box(0,.064,1.26,2.95,.232,.274,pale)
  f.close()
  for(const side of pair){
   const out=side===s,z=out?37.8:39
   wall(x+side*1.375,(z+41.15)/2,side*Math.PI/2,41.15-z,-.92,23.1,rough).close()
   if(out)wall(x+side*1.375,29.92,side*Math.PI/2,15.76,e-.2,23.1,rough).close()
  }
  for(let i=0;i<3;i++)slab(x+(i-1)*.99,40.913,23.09,.638,.46,.47,led)
  for(let j=0;j<8;j++)slab(x+1.14*s,23.32+2.16*j,23.09,.47,.46,1.43,led)
  for(let j=0;j<13;j++){
   const arc=q=>[s*2.21*(q/13),2.8+2.25*Math.sqrt((1-q/13)*(1+.48*q/13))]
   frontDoor.stroke(arc(j),arc(j+1),.184,.121,.116,led)
  }
  for(const d of [1,3]){
   const x=d*s*.48
   frontDoor.box(x,-.632,.613,.879,2.08,.048,0x6f8891,glassBox)
   frontDoor.box(x+s*.451,-.561,.57,.076,2.267,.115,dark)
   frontDoor.box(x-s*.319,-.428,1.202,.047,.787,.042,0xc9ccbc)
   for(const h of [.656,2.71])frontDoor.box(x,-.57,h,.964,.106,.126,dark)
  }
  // 현장에 보이는 양쪽 날개 모양 석재 부조. 솟은 깃과 아래 구름 띠만 단순화했다.
  for(let j=0;j<7;j++){
   frontDoor.stroke([s*(2.32+j*.072),3.94],[s*(2.66+j*.148),5.06-j*.083],.105,.079,.082,0xaea48f)
   frontDoor.stroke([s*2.34,3.79],[s*3.46,3.23+j*.081],.088,.066,.073,0xb0a692)
  }
  frontDoor.stroke([s*2.39,3.82],[s*1.77,4.47],.146,.136,.114,0xa49a86)
 }
 for(let j=0;j<5;j++)for(const [i,y] of [6.78,11.02,15.26,19.41].entries())open(frontDoor,(j-2)*1.41,y,1.202,2.444,i===3?.602:0)
 for(let j=0;j<=5;j++)frontDoor.box((j-2.5)*1.41,.153,6.29,.145,17.26,.419,0xbcb39d)
 for(const h of [5.43,6.23])frontDoor.box(0,.116,h,7.448,.179,.45,led)
 for(let j=0;j<36;j++){
  const at=i=>[(i-18)*.2,5.93+.144*Math.cos(i*Math.PI/2)]
  frontDoor.stroke(at(j),at(j+1),.129,.094,.081,0x9b937f)
 }
 frontDoor.close()
 const outline=(x0,v0,x1,v1)=>[[x0,v1],[x1,v1],[x1,v0],[x0,v0]].map(([a,b])=>point(a,b))
 // 주탑 뒤 물림과 상부는 참고치. 옥탑 바닥 면적 197.72㎡와 대조했다.
 k.mass(outline(203.55,22.04,216.45,39),0,top,{all:null},{cope:null,parapet:.86,autoRoof:false,roof:0x748983})
 for(const s of pair){
  slab(210+5.075*s,40.075,22.67,2.75,.43,2.15,0x918f84)
  slab(210+6.29*s,30.52,22.66,.32,.44,17.08,led)
 }
 wall(210,22.04,Math.PI,12.9,e-.12,23.1,rough).close()
 slab(210,22.13,22.62,12.86,.481,.25,led)
 // 안뜰. 중앙도서관에서 법학연구원 쪽을 보는 방향 기준 왼쪽 세 번째에 후문이 있다.
 const rear=wall(204.6,6.72,Math.PI,34.8,-.98,e,rough)
 for(let j=0;j<8;j++)for(let i=0;i<4;i++){
  const x=(j-3.5)*4.087
  if(!i&&j===2){
   rear.opening(x,.491,1.802,2.95,0,{door:true,rows:0,depth:.224,sill:false})
   for(let k=0;k<3;k++)deck(204.6-x,6.508-.324*k,.491-.139*k,2.08+.156*k,.345,k%2?led:stone)
  }else open(rear,x,base[i],1.688,height[i])
 }
 rear.box(0,.051,-.56,34.8,1.06,.14,pale);rear.close()
 // 북쪽은 외관 위주의 설계. 흰 벽의 작은 7줄 창은 안뜰에서 직접 확인되는 부분이다.
 const white=0xd1cfc5
 const archive=flat(222,-8.39,-Math.PI/2,30.22,-1.02,e,white)
 for(let j=0;j<6;j++)for(let i=0;i<7;i++)open(archive,-10.6+j*2.32,1.06+i*2.628,.675,1.011)
 for(let i=0;i<4;i++)open(archive,8.79,base[i],11.63,height[i]-.28)
 archive.box(2.36,.091,0,.099,19.54,.11,dark,pole)
 archive.close()
 for(let j=0;j<4;j++)for(let n=1;n<10;n++)archive.box(2.975+n*1.163,-.126,base[j],.047,height[j]-.28,.11,dark)
 // 북동면의 7줄 서고와 연구원 연결 경계가 보이지 않는 부분은 중립색 면으로 닫는다.
 flat(248.5,-8.39,Math.PI/2,30.22,-1.08,e,white).close()
 for(const [a,b] of [[222,233.56],[242.75,248.5]])flat((a+b)/2,-23.5,Math.PI,b-a,-1.07,e,white).close()
 flat(238.155,-26.7,Math.PI,9.19,-1.06,e,white).close()
 for(const s of pair)flat(238.155+s*4.595,-25.1,s*Math.PI/2,3.2,-1.21,e,white).close()
 k.mass(k.p,0,e,{all:null},{cope:null,autoRoof:false,parapet:.43,roof:0x719483})
 // 옥상 위로 드러나는 낮은 벽과 흰 배기구. 안 보이는 영역은 기계를 자동 생성하지 않는다.
 for(const [u,v,w,d] of [[195.5,37.62,16.35,.35],[232.51,37.62,32.11,.35],[187.36,22.26,.34,31.08],[248.34,7.15,.34,61.31],[204.6,6.9,34.8,.36],[222.17,-8.4,.34,30.2],[235.25,-23.32,26.5,.36]]){
  slab(u,v,19.411,w,.44,d,led)
  slab(u,v,19.83,w+.094,.094,d+.094,pale)
 }
 slab(235.28,7.9,19.415,20.9,1.256,5.57,0xbec5bb)
 slab(235.28,7.9,20.661,21.23,.113,5.89,0x87948c)
 for(let a=0;a<4;a++){
  const x=227.28+3.51*a
  slab(x,6.74,20.748,2.1,.972,1.55,0xb6b9b3)
  slab(x,6.74,21.69,1.09,.131,1.09,0x454f50,0,pole)
 }
 slab(238,9.9,20.648,.81,1.43,.81,0x9eaaae,0,pole)
 slab(238,9.9,22.072,.981,.118,.981,0x62686b,0,pole)
 // 현관 계단과 옆으로 돌아가는 낮은 경사로
 deck(210,40.677,.527,7.39,4.89,stone,.83)
 for(let i=0;i<3;i++)deck(210.87,43.301+i*.356,.518-i*.141,4.256+.052*i,.367,i%2?led:pale)
 const start=200.38,end=206.305
 for(let i=0;i<24;i++){
  const h=.097+.43*(i+1)/24
  deck(start+(i+.5)*(end-start)/24,42.32,h,(end-start)/24+.008,1.372,pale)
 }
 for(const q of pair)for(let j=0;j<15;j++){
  const x=lerp(start,end,(j+.5)/15),y=.084+.43*(j+.5)/15,v=42.32+q*.79
  slab(x,v,y-.14,.405,.452,.25,0x9f998d)
  slab(x,v,y+.284,.404,.074,.281,pale)
 }
 slab(207.484,43.055,.52,2.364,.328,.251,led)
 slab(207.484,43.055,.817,2.397,.077,.274,pale)
 for(let i=0;i<12;i++)slab(210,39.33+i*.32,.528,7.31,.004,.011,0x918879)
 k.enter(4,0,0,{path:0,known:true,approach:19.4})
 finish()
}

// 도로와 주차안내에 보이는 굵고 각진 고딕체. 열은 사진의 글자별 너비와 가로·세로 획 비례로 보정한다.
// 좌상단을 0,0으로 보고 100칸 단위에서 각 획 중심을 잡았다. 로고와 글자 모양은 실사 대조 추정이다.
const signStrokes={
 미:'M13 15H56V78H13ZM83 4V96',
 래:'M7 15H41V43H8V75Q26 75 47 72M62 7V91M62 43H86M86 4V96',
 관:'M9 10H52Q52 31 48 40M29 30V51M5 52Q37 52 65 49M75 4V69M75 32H96M24 64V90H83',
 입:'M12 27a21 18 0 1 0 42 0a21 18 0 1 0-42 0M80 4V50M24 55V91H80V55M24 72H80',
 구:'M13 13H81L79 48M5 51H94M49 51V96',
 출:'M50 3V12M15 13H85M48 14Q44 29 10 33M47 17L88 32M3 44H97M49 45V56M18 60H82V75H18V91H86',
 높:'M20 4V26H85M50 27V42M5 43H95M15 59H85M29 59V91M71 59V91M13 91H87',
 이:'M10 46a23 31 0 1 0 46 0a23 31 0 1 0-46 0M83 4V96',
 제:'M7 19H48M28 20V32Q27 62 5 78M24 46L45 72M44 43H63M63 7V91M88 4V96',
 한:'M32 3V14M6 17H59M14 40a18 14 0 1 0 36 0a18 14 0 1 0-36 0M77 5V66M78 34H96M23 64V90H84',
 나:'M13 13V72Q40 72 60 68M76 4V96M76 42H97',
 오:'M20 33a30 24 0 1 0 60 0a30 24 0 1 0-60 0M50 58V83M5 84H95',
 는:'M20 5V32H84M4 49H96M20 64V90H85',
 곳:'M16 11H79L77 43M47 26V48M4 49H96M50 59Q49 80 13 93M47 71L87 93',
 진:'M7 14H58M33 14Q33 44 6 55M30 33L56 56M79 4V69M22 66V91H84',
 금:'M16 10H81L78 39M5 43H95M20 60H80V91H20Z',
 지:'M9 17H60M34 17V30Q34 60 6 80M31 45L59 75M82 4V96',
 정:'M7 13H57M33 14Q33 39 7 52M29 31L56 50M53 31H80M81 4V55M24 76a28 16 0 1 0 56 0a28 16 0 1 0-56 0',
 기:'M9 17H54Q54 66 10 83M82 4V96',
 차:'M34 6V22M8 23H62M35 24V36Q34 62 6 80M31 49L60 77M77 4V96M77 42H96',
 량:'M8 10H50V29H9V49H55M75 4V56M75 17H95M75 38H95M22 76a28 16 0 1 0 56 0a28 16 0 1 0-56 0',
 일:'M12 25a21 17 0 1 0 42 0a21 17 0 1 0-42 0M80 3V47M22 54H80V72H22V92H85',
 반:'M10 6V52H51V6M11 28H51M76 4V68M77 33H96M22 67V91H84',
 방:'M10 6V49H51V6M11 28H51M76 4V56M77 31H96M22 76a28 16 0 1 0 56 0a28 16 0 1 0-56 0',
 통:'M81 8H19V39H83M20 23H80M50 40V53M4 54H96M19 80a31 13 0 1 0 62 0a31 13 0 1 0-62 0',
 행:'M26 3V15M4 17H48M10 39a16 13 0 1 0 32 0a16 13 0 1 0-32 0M61 6V58M61 30H84M86 4V61M23 79a29 14 0 1 0 58 0a29 14 0 1 0-58 0',
 주:'M15 13H85M50 14Q46 36 11 45M47 24L88 44M5 60H95M50 60V96',
 장:'M7 13H58M32 14Q32 42 6 54M30 31L56 51M77 4V55M77 29H96M22 76a28 16 0 1 0 56 0a28 16 0 1 0-56 0',
 F:'M14 96V9H89M14 47H76',L:'M12 4V92H90',M:'M9 96V8L50 67L91 8V96',
 W:'M3 5L26 93H30L50 24L71 93H75L97 5',H:'M12 4V96M88 4V96M12 49H88',
 E:'M87 8H14V92H88M15 49H80',N:'M13 98V8H17L83 92H87V2',T:'M3 8H97M50 9V98',
 R:'M13 98V9H60C99 9 98 52 60 52H14M55 52L91 97',
 A:'M7 97L46 9H54L93 97M22 69H77',C:'M89 32C82-3 9-5 9 50C9 105 82 104 90 67',
 I:'M50 3V97',X:'M8 4L92 96M92 4L8 96',P:'M14 98V8H59C101 8 101 56 59 56H14',
 O:'M9 50C9-7 91-7 91 50C91 107 9 107 9 50Z',U:'M12 3V58C12 104 88 104 88 58V3',
 K:'M13 3V97M90 4L15 62M46 40L94 96',V:'M8 4L48 91H52L92 4',S:'M87 30C82-3 11 0 14 28C12 51 90 45 87 70C90 101 17 103 10 70',
 Y:'M8 4L50 51L92 4M50 51V96','2':'M13 35C17-5 88 2 86 31C86 56 17 66 14 91H90',
 '3':'M15 28C22-2 87 2 85 26Q86 49 39 48C105 48 96 91 53 91Q17 91 12 69',
 D:'M11 8V92H38C105 92 105 8 38 8Z',
 '0':'M14 50C14-8 86-8 86 50C86 108 14 108 14 50Z',
 '6':'M77 16C56-8 14 12 14 58C14 106 86 106 86 64C86 33 31 29 15 57',
 o:'M13 66C13 22 87 22 87 66C87 108 13 108 13 66Z',
 b:'M14 4V98M14 65C14 22 87 22 87 65C87 108 14 108 14 65Z',
 i:'M50 34V99M50 5V17',l:'M50 3V99',
 e:'M12 62H87C87 23 12 20 12 65C12 104 66 100 83 83',
 m:'M11 100V36M11 52C24 24 51 26 51 52V100M51 52C63 24 88 25 88 52V100',
 '.':'M50 79V94','|':'M50 9V91',' ':''
}
const outlines=new Map()
function roadType(c,word,x,y,h,col,w,thick=11){
 const widths=Array.from(word,k=>k===' '?.32:k==='.'||k==='|'?.245:/[Iil]/.test(k)?.281:k==='m'?.953:/[A-Z0-9]/.test(k)?.787:/[obe]/.test(k)?.672:1)
 const sum=widths.reduce((a,b)=>a+b,0)
 let u=x-w/2
 c.save();c.strokeStyle=col;c.lineCap='butt';c.lineJoin='miter';c.miterLimit=5
 for(let i=0;i<word.length;i++){
  const ch=word[i],part=w*widths[i]/sum,latin=/[A-Z0-9mobile]/.test(ch)
  if(!(ch in signStrokes))throw Error('표지 획을 확인하세요. '+ch)
  if(!outlines.has(ch))outlines.set(ch,new Path2D(signStrokes[ch]))
  const size=widths[i]<.4?.72:widths[i]
  c.save()
  c.translate(u+part/2,y);c.scale(size*w/sum*.00892,h*.01);c.translate(-50,-50)
  c.lineWidth=thick*(latin?1.419:1)
  c.stroke(outlines.get(ch))
  c.restore()
  u+=part
 }
 c.restore()
}

// 외부 포장은 지면 삼각형을 따라 잘게 나눈다. 같은 재료의 면, 수관, 시설은 한 번씩 묶는다.
const ground=(u,v)=>level(...point(u,v))
const xyz=(u,v,y)=>{const [x,z]=point(u,v);return [x,y,z]}
const place=(u,v,off,...part)=>put(u,v,ground(u,v)+off,...part)
const stick=(a,b,w,c,d=w)=>beam(xyz(...a),xyz(...b),w,c,d)
const patches=new Map(),beds=[],crowns=new Map(),canopy=new Map()
const quad=(u,v,w,d,r=0)=>{
 const c=Math.cos(r),s=Math.sin(r)
 return [[-1,-1],[-1,1],[1,1],[1,-1]].map(([a,b])=>[u+c*a*w*.5+s*b*d*.5,v-s*a*w*.5+c*b*d*.5])
}
const rotate=(u,v,r)=>(a,b)=>[u+Math.cos(r)*a+Math.sin(r)*b,v-Math.sin(r)*a+Math.cos(r)*b]
const radial=(u,v,r,n=48)=>Array.from({length:n},(_,j)=>[u+r*Math.cos(Math.PI*2*j/n),v+r*Math.sin(Math.PI*2*j/n)])
function cover(path,kind,tint=0xffffff,rise=.089,sample=1.4,trim=true,cross=0){
 if(!patches.has(kind))patches.set(kind,{p:[],c:[],uv:[]})
 const {p,c,uv}=patches.get(kind),color=new T.Color(tint)
 const dist=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2
 const lift=typeof rise==='function'?rise:(u,v)=>ground(u,v)+rise
 function tri(a,b,d,depth){
  const ab=dist(a,b),ad=dist(a,d),bd=dist(b,d)
  if(depth<18&&Math.max(ab,ad,bd)>sample**2){
   if(ad>ab&&ad>=bd)[a,b,d]=[d,a,b]
   else if(bd>ab&&bd>=ad)[a,b,d]=[b,d,a]
   const m=[(a[0]+b[0])/2,(a[1]+b[1])/2]
   tri(a,m,d,depth+1);tri(m,b,d,depth+1)
   return
  }
  for(const [u,v] of [a,b,d]){
   p.push(...xyz(u,v,lift(u,v)))
   c.push(color.r,color.g,color.b);uv.push(u/4,-v/4)
  }
 }
 const face=points=>{for(const [a,b,d] of T.ShapeUtils.triangulateShape(points.map(([u,v])=>new T.Vector2(u,-v)),[]))tri(points[a],points[b],points[d],0)}
 // 긴 네모를 먼저 쪼개서 직선 띠를 비스듬히 가로지르는 가느다란 삼각형을 줄인다.
 if(path.length===4){
  let [a,b,d,e]=path
  if(!cross&&dist(a,b)<dist(a,e))[a,b,d,e]=[e,a,b,d]
  const n=Math.max(1,Math.ceil(Math.sqrt(Math.max(dist(a,b),dist(d,e)))/sample))
  const n2=cross||Math.max(1,Math.ceil(Math.sqrt(Math.max(dist(a,e),dist(b,d)))/sample))
  const p2=(i,j)=>[0,1].map(k=>lerp(lerp(a[k],b[k],i/n),lerp(e[k],d[k],i/n),j/n2))
  for(let i=0;i<n;i++)for(let j=0;j<n2;j++){
   const q=p2(i,j),r=p2(i+1,j),s=p2(i+1,j+1),t=p2(i,j+1)
   if((r[0]-q[0])*(s[1]-q[1])>(s[0]-q[0])*(r[1]-q[1])){tri(q,s,r,18);tri(q,t,s,18)}
   else{tri(q,r,s,18);tri(q,s,t,18)}
  }
 }else face(path)
 if(trim)beds.push(path.map(([u,v])=>point(u,v)))
}
const pave=(u,v,w,d,kind,tint,rise,r=0,sample=1.4,trim=true)=>cover(quad(u,v,w,d,r),kind,tint,rise,sample,trim)
function paint(a,b,width,c=0xe8e7d7,h=.116){
 const dx=b[0]-a[0],dz=b[1]-a[1]
 pave((a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(dx,dz),width,'선',c,h,-Math.atan2(dz,dx),.68,false)
}
function outdoorTile(name){
 const ctx=surface(512)
 if(name.startsWith('노면 ')){
  const word=name.slice(3)
  roadType(ctx,word,256,256,452,'#f4efdf',484,12.3)
  return texture(ctx)
 }
 const turfJoint=name==='잔디줄눈',herring=name==='빗살벽돌',lawn=name==='화단',dot=name==='점자',brick=name==='적벽돌',granite=name==='석판',lime=name==='석재',pebble=name==='모래',asph=name==='포장'||name==='차도접합'
 if(name==='적색포장'){
  ctx.fillStyle='#a54942';ctx.fillRect(0,0,512,512)
 }else if(herring){
  ctx.fillStyle='#6a6058';ctx.fillRect(0,0,512,512)
  const step=12.8
  for(let j=-2;j<=40;j++)for(let i=-2;i<=40;i++){
   const a=(i-j+44)%4
   if(a!==0&&a!==3)continue
   const r=23*noise((i+40)%40,(j+40)%40)|0
   ctx.fillStyle='rgb('+(134+r)+','+(102+r)+','+(91+r)+')'
   ctx.fillRect(i*step+.69,j*step+.69,(a===0?2:1)*step-1.38,(a===0?1:2)*step-1.38)
  }
 }
 else{
 ctx.fillStyle=turfJoint?'#697541':lawn?'#82965b':asph?'#777674':pebble?'#a79678':brick?'#7a675b':'#827e77';ctx.fillRect(0,0,512,512)
 if(!asph&&!pebble&&!lawn){
  const n=turfJoint?5:granite?5:lime?7:brick?20:dot?12:10,m=turfJoint?9:granite?9:lime?10:brick?40:dot?12:10
  const w=512/n,h=512/m
  for(let j=0;j<m;j++)for(let i=-1;i<n;i++){
   const x=(i+(brick||granite||lime||turfJoint?(j%2)*.5:0))*w,z=j*h,q=Math.floor(26*noise((i+n)%n,j)),g=turfJoint?8.1:brick?1.1:granite?1.7:1.2
   const col=brick?[140+q,98+q,78+q]:dot?[218+q,172+q,39+q]:lime?[170+q,169+q,160+q]:[179+q,179+q,175+q]
   ctx.fillStyle='rgb('+col.join(',')+')';ctx.fillRect(x+g/2,z+g/2,w-g,h-g)
   ctx.fillStyle='#ffffff55';ctx.fillRect(x+g/2,z+g/2,w-g,g*.81)
   if(dot)for(let k=0;k<4;k++)for(let l=0;l<4;l++){
    const u=x+(k+.5)*w/4,v=z+(l+.5)*h/4
    ctx.fillStyle='#563411a0';ctx.beginPath();ctx.arc(u,v,2.5,0,7);ctx.fill()
    ctx.fillStyle='#efd469';ctx.beginPath();ctx.arc(u-.41,v-.62,2.4,0,7);ctx.fill()
   }
  }
 }
 }
 const pix=ctx.getImageData(0,0,512,512)
 for(let i=0;i<pix.data.length;i+=4){
  const k=(noise((i/4)%512,i>>11)-.5)*(asph||pebble?68:38)
  for(let j=0;j<3;j++)pix.data[i+j]+=k
 }
 ctx.putImageData(pix,0,0)
 return texture(ctx)
}
function finishGround(){
 for(const [name,a] of patches){
  const geometry=new T.BufferGeometry()
  for(const [key,q,n] of [['position',a.p,3],['uv',a.uv,2],['color',a.c,3]])geometry.setAttribute(key,new T.Float32BufferAttribute(q,n))
  geometry.computeVertexNormals()
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
  if(name!=='선'&&name!=='덮개하부'){
   mat.map=outdoorTile(name==='접속보도 적색'?'빗살벽돌':name==='접속보도 회색'?'방형':name)
   if(name.startsWith('노면 ')){mat.alphaTest=.345;mat.metalness=0}
   else{mat.bumpMap=mat.map;mat.bumpScale=name==='점자'?.033:.017}
  }
  const mesh=new T.Mesh(geometry,mat)
  mesh.userData.포장=name
  mesh.receiveShadow=true
  // 자체 형상을 쓰는 분기 포장도 차도 메시·미니맵·보행면을 함께 만든다.
  if(name==='차도접합'||name.startsWith('접속보도'))queueMicrotask(()=>pavement.add(mesh))
  else model.add(mesh)
 }
 patches.clear()
 // 공용 잔디 지도의 기본 포장에 더해 실제로 만든 광장과 건물 앞 바닥을 풀잎 생성에서 뺀다.
 const mask=surface(TN)
 mask.scale(TN/D.size,TN/D.size);mask.translate(D.size/2,D.size/2)
 mask.fillStyle=mask.strokeStyle='#fff';mask.lineWidth=.32;mask.lineJoin='round'
 for(const p of beds){line(mask,p);mask.closePath();mask.fill();mask.stroke()}
 const pixels=mask.getImageData(0,0,TN,TN).data
 for(let i=0;i<turf.length;i++)if(pixels[i*4+3]>55)turf[i]=0
 beds.length=0
}
function tuft(u,v,y,w,h,d,tone,kind='bush'){
 if(!crowns.has(kind))crowns.set(kind,[])
 crowns.get(kind).push([u,v,y,w,h,d,tone])
}
function leafFinish(){
 const oldSeed=seed
 seed=751
 for(const [kind,list] of crowns){
  const needle=kind==='pine'||kind==='cone'
  if(!canopy.has(needle)){
   const m=new T.MeshStandardMaterial({map:leafTexture(needle),alphaTest:.43,side:T.DoubleSide,vertexColors:true,roughness:.9,envMapIntensity:.56})
   m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','1.0'))}
   canopy.set(needle,matte(m))
  }
  const mesh=new T.InstancedMesh(crownGeometry(kind),canopy.get(needle),list.length)
  list.forEach(([u,v,y,w,h,d,c],i)=>{
   const [x,z]=point(u,v)
   dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(0,theta+noise(u,v)*Math.PI*2,0)
   dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,new T.Color(c))
  })
  mesh.castShadow=mesh.receiveShadow=true;model.add(mesh)
 }
 seed=oldSeed
 crowns.clear()
}
function shaft(a,b,w,c,thin=1){
 const start=new T.Vector3(...xyz(...a)),finish=new T.Vector3(...xyz(...b)),delta=finish.sub(start)
 const g=thin===1?pole:(tapered??=new T.CylinderGeometry(.32,.5,1,8))
 dummy.position.copy(start).addScaledVector(delta,.5);dummy.scale.set(w,delta.length(),w)
 dummy.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());dummy.updateMatrix()
 if(!batch.has(g))batch.set(g,[])
 batch.get(g).push([dummy.matrix.clone(),c])
}
let tapered
// 줄기와 큰 가지는 입체로 두고 잎은 수종별로 묶는다.
function shadeTree(u,v,h,w,kind='round',start=ground(u,v),tint=0xd9e9ba){
 const q=noise(u,v),c=q<.5?0x615042:0x62564b
 const c0=[u,v,start-.11],a=[u+(q-.5)*h*.068,v+(noise(v,u)-.5)*.31,start+h*.365],b=[u+(q-.5)*h*.126,v-.046*h,start+h*.68]
 shaft(c0,a,h*.041,c,.64);shaft(a,b,h*.031,c,.64)
 for(let j=0;j<5;j++){
  const t=q*6.283+j*2.42,d=w*(.138+.132*noise(j,u)),f=[u+Math.cos(t)*d,v+Math.sin(t)*d,start+h*(.506+.043*j)]
  shaft(a.map((p,k)=>lerp(p,b[k],(j%3)*.21)),f,h*.017,c,.64)
 }
 tuft(u,v,start,w,h,w,tint,kind)
 if(h>6&&kind!=='pine'){
  for(let i=0;i<3;i++){
   const a=2.095*i+u,bx=u+w*Math.cos(a)*.165,bv=v+w*Math.sin(a)*.165
   tuft(bx,bv,start+.39*h,w*.48,h*.536,w*.5,tint,kind)
  }
 }
}
function pruned(u,v,h,w,y=ground(u,v),pine=false){
 const c=0x5a4535,q=noise(u,v)
 const a=[u,v,y-.07],b=[u-w*.087,v+w*.046,y+h*.39],t=[u+w*(q-.5)*.38,v,y+h*.79]
 shaft(a,b,h*.051,c,.63);shaft(b,t,h*.032,c,.62)
 const count=pine?8:10
 for(let i=0;i<count;i++){
  const turn=i*2.4+q*3,r=i===count-1?0:w*(.26+.071*noise(i,v)),z=pine?.619+i*.043:.219+.069*i
  const x=u+r*Math.cos(turn),d=v+r*Math.sin(turn)
  const start=z>.48?t.map((a,j)=>lerp(b[j],a,(z-.45)*1.53)):b
  const tip=[x,d,y+h*z],k=.338+noise(i,u)*.206
  shaft(start,[x,d,y+h*z-.083*h],h*.023,c,.64)
  shaft([x,d,y+h*z-.083*h],tip,h*.014,c)
  tuft(x,d,tip[2]-h*.054,w*k,h*(pine?.128:.177),w*k,noise(v,i)>.6?0xabbf94:0x849a83)
 }
 tuft(t[0],t[1],y+h*.775,w*.634,h*.216,w*.6,0xc1d4aa)
}
function low(u,v,w,h,y=ground(u,v)){
 tuft(u,v,y-.06,w,h,w,noise(u,v)<.42?0x9eb07b:0xb4c583)
}
function seat(u,v,r=0,rock=false,w=1.88,y=ground(u,v)+.087){
 const at=rotate(u,v,r)
 if(rock)put(u,v,y+.343,w,.114,.51,0xb7b5aa,r)
 else for(let i=0;i<5;i++)put(...at(0,(i-2)*.104),y+.394,w,.065,.094,i%2?0x895b3a:0x805639,r)
 for(const a of pair){
  const q=at((w/2-.24)*a,0)
  if(rock)put(...q,y-.056,.204,.417,.458,0xaaa9a0,r)
  else{
   put(...q,y+.319,.095,.088,.478,0x333534,r)
   for(const b of pair){
    shaft([...at((w/2-.24)*a,.172*b),y-.046],[...at((w/2-.24)*a,.121*b),y+.37],.07,0x363737)
    put(...at((w/2-.24)*a,.17*b),y-.01,.164,.031,.114,0x333332,r)
   }
  }
 }
}
function grate(u,v,w,r=0,y=ground(u,v)+.119){
 const at=rotate(u,v,r),metal=0x565957,n=Math.ceil(w/.068)
 put(u,v,y-.034,w,.034,.231,0x292d2b,r)
 for(const s of pair)put(...at(0,s*.115),y-.019,w,.036,.033,metal,r)
 for(let i=0;i<n;i++)put(...at((i+.5)*w/n-w/2,0),y-.017,.027,.034,.21,metal,r)
}
function cord(a,b,spacing=3.3){
 const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/spacing)
 let p
 for(let j=0;j<=n;j++){
  const x=lerp(a[0],b[0],j/n),v=lerp(a[1],b[1],j/n),y=ground(x,v),end=[x,v,y+.361]
  put(x,v,y-.048,.029,.471,.029,0xa4a9a0,0,pole)
  put(x,v,y+.388,.041,.038,.041,0xbfc2ba,0,ball)
  if(p){
   const mid=p.map((z,k)=>(z+end[k])/2-(k===2?.072:0))
   stick(p,mid,.018,0xddd9b3);stick(mid,end,.018,0xddd9b3)
  }
  p=end
 }
}
function coolers(u,v,rows=1,r=0,y=ground(u,v)+.086){
 const at=rotate(u,v,r)
 for(let j=0;j<rows;j++){
  const x=j*1.06
  put(...at(x,0),y,.946,1.245,.44,0xb2b3ac,r)
  put(...at(x,0),y+1.231,.982,.047,.495,0xd0d1c8,r)
  put(...at(x,.227),y+.134,.779,.93,.02,0x494f52,r)
  for(let k=0;k<=12;k++)put(...at(x,.251),y+.117+k*.079,.813,.024,.026,0xa4a8a5,r)
 }
}

// 요철과 판석 횡단의 최고점은 길 가장자리 연석보다 낮춘다.
// 차로와 나란한 축이 v이고 회전은 본관의 u,v 기준이다.
function laneLocal(u,v,r){
 const c=Math.cos(r),s=Math.sin(r)
 return (a,b)=>[(a-u)*c-(b-v)*s,(a-u)*s+(b-v)*c]
}
function roadMark(u,v,r=0,w=1,d=1,style='직진'){
 const p=rotate(u,v,r)
 const stroke=(pts,delta=0,color=0xf2f0dc)=>cover(pts.map(([s,t])=>p(w*s,d*t)),'선',color,.126+delta,.43,false)
 if(style==='직진')stroke([[0,-1.962],[.816,-.387],[.149,-.715],[.149,1.976],[-.149,1.976],[-.149,-.715],[-.816,-.387]])
 if(style==='양보'){
  const q=[[0,-1.374],[-.975,1.224],[.975,1.224],[0,-1.374]]
  for(let i=1;i<4;i++)paint(p(...q[i-1]),p(...q[i]),.153)
 }
}
function dotTile(u,v,r,l,off=.226){
 pave(u,v,l,.337,'점자',0xf8eab3,off,r,.37,false)
}
function speedTable(u,v,r,w,d=3.152,delta=.083){
 const at=rotate(u,v,r),uv=laneLocal(u,v,r),n=Math.round(w/.698),strip=(w-.255)/n
 const roll=(a,b)=>delta*Math.min(1,Math.max(0,(d/2-Math.abs(uv(a,b)[1]))/(d*.36)))
 const lift=h=>(a,b)=>ground(a,b)+.095+h+roll(a,b)
 pave(u,v,w,d,'선',0xe9e5d8,lift(0),r,.233,false)
 for(let i=0;i<n;i++){
  const x=-w/2+.13+strip*(i+.25)
  const slide=Math.min(d*.48,.96)
  const shape=[[x-slide*.5,-d*.494],[x+strip*.505-slide*.5,-d*.494],[x+strip*.505+slide*.5,d*.494],[x+slide*.5,d*.494]]
  // 사선이 연석 밖으로 나오지 않게 양옆만 자른다.
  for(const s of pair){
   const end=w/2-.019
   const inside=p=>s*p[0]<end
   const clip=[]
   for(let j=0;j<shape.length;j++){
    const a=shape[j],b=shape[(j+1)%shape.length]
    if(inside(a))clip.push(a)
    if(inside(a)!==inside(b))clip.push([s*end,lerp(a[1],b[1],(s*end-a[0])/(b[0]-a[0]))])
   }
   shape.splice(0,shape.length,...clip)
  }
  if(shape.length>=3)cover(shape.map(a=>at(...a)),'선',0xedb72f,lift(.006),.234,false)
 }
 platforms.push((x,z)=>{
  const dx=x-293,dz=z+55,a=co*dx-si*dz,b=si*dx+co*dz
  if(Math.abs(a-u)>w+d||Math.abs(b-v)>w+d)return
  const [h,k]=uv(a,b)
  if(Math.abs(h)<w/2&&Math.abs(k)<d/2)return ground(a,b)+.1+roll(a,b)
 })
}
function libraryStreets(){
 // 법학연구원 단차와 보도는 양쪽이 밝은 회색이다. 건물 쪽 접점과 도서관 계단을 비운다.
 const u=180.357
 pave(u,6.21,6.16,4.2,'방형',0xe7e6dd,.119)
 for(let j=-3;j<=3;j++)pave(u+j*.899,6.209,.42,4.19,'방형',0xffffff,.13)
 speedTable(u,3.074,0,6.152,2.04,.098)
 speedTable(u,9.284,Math.PI,6.157,1.99,.094)
 for(const a of pair){
  const k=u+a*2.81
  paint([k,10.373],[k,48.964],.117,0xeceade,.126)
  dotTile(u+a*4.406,6.103,0,1.831)
  pave(u+a*3.547,6.079,.348,3.092,'점자',0xf4e5a3,.234)
  grate(u+a*2.947,3.267,.627,Math.PI/2)
 }
 pave(176.048,20.714,.328,29.311,'점자',0xf1daa1,.229)
 pave(176.037,-5.685,.337,22.867,'점자',0xf1dcaf,.229)
 roadMark(180.332,17.77,Math.PI,.798,.792)
 speedTable(189.602,-1.606,Math.PI/2,4.732,2.02,.07)
}

// 본관 전정의 사선길 끝, 보행로 양쪽과 기단은 최근 거리 사진을 우선했다.
function marker(){
 const u=2,v=47.29,y=ground(u,v),z=y+3.371
 const stone=0xc9c5b9,alloy=0x4d655a,black=0x33473f
 for(const [offset,w,h,c] of [[-.22,3.31,.49,0xa6a699],[.27,2.63,.17,0xbebcaf],[.435,1.521,.22,0x8b897d],[.649,1.45,2.489,0x827f76],[3.144,1.629,.17,stone],[3.314,1.293,.064,black]])put(u,v,y+offset,w,h,w,c)
 for(let j=0;j<6;j++)for(let i=0;i<2;i++){
  const q=(i-.5)*.765,s=y+.655+j*.416
  for(const sign of pair){
   put(u+q,v+sign*.727,s,.752,.41,.091,stone)
   put(u+sign*.727,v+q,s,.091,.41,.755,stone)
  }
 }
 put(u,v+.792,y+1.72,.229,1.02,.046,0x53645a)
 put(u,v-.792,y+1.39,.582,.712,.042,0x534f48)
 const p=(x,d,h,w,H,l,c=alloy,shape=ball)=>put(u+x,v+d,z+h,w,H,l,c,0,shape)
 // 정면과 후면의 두 실루엣으로 복식과 양팔의 서로 다른 동작을 잡고 얼굴은 생략했다.
 for(const a of pair){
  p(a*.246,.043,.04,.137,.092,.249,black)
  shaft([u+a*.255,v,z+.099],[u+a*.182,v,z+1.56],.266,alloy)
  shaft([u+a*.181,v,z+1.55],[u+a*.265,v,z+.14],.315,alloy,1.5)
  for(let i=0;i<8;i++)p(a*(.34+i*.009),.022,1.384+i*.155,.14,.17,.2)
  shaft([u+a*.266,v+.211,z+2.57],[u+a*.093,v+.233,z+1.907],.064,0x628074)
 }
 p(0,0,1.779,.414,.632,.239)
 p(0,0,2.164,.512,.377,.277)
 p(0,0,2.483,.155,.387,.161,black,pole)
 p(0,.206,1.769,.06,.718,.068,black,pole)
 p(0,0,2.867,.204,.252,.213)
 p(0,-.028,3.036,.211,.146,.218,black)
 shaft([u-.466,v,z+2.462],[u-.546,v+.086,z+1.908],.223,alloy)
 shaft([u-.546,v+.086,z+1.908],[u-.324,v+.306,z+2.051],.207,alloy)
 shaft([u+.433,v,z+2.484],[u+.52,v+.033,z+1.544],.231,alloy)
 p(-.294,.304,1.984,.123,.108,.108,0x64786a);p(.53,.046,1.396,.099,.126,.117)
 for(const a of pair){
  pruned(2+a*5.4,46.43,4.41,3.33,ground(2+a*5.4,46.43))
  for(let j=0;j<4;j++)low(2+a*(3.3+j*.972),46.881,1.47,1.24)
 }
}
land.extra.push(()=>{
 const y=targets[0].baseY
 // 현관 앞 돌 포장과 뒤쪽 출입구. 계단 단면은 본관에서 지정한다.
 pave(2,8.45,4.72,6.66,'석판',0xf0ebdc,.107,0,.62)
 for(const a of pair){
  paint([2+a*2.29,5.14],[2+a*2.29,11.77],.105,0x8c8a81,.126)
  const x=2+18.47*a,w=32.18
  // 정면 양단의 박공까지 돌담이 이어지고 중앙에서 사람 폭만큼 열려 있다.
  const base=y-.118
  for(let i=0;i<32;i++){
   const c=x-.5*w+(i+.5)*w/32
   for(let j=0;j<3;j++){
    const q=c+(j%2?.28:0)
    put(q,11.467,base-.329+j*.18,w/32-.014,.171,.3,noise(i,j)>.45?0xa9a697:0xb4ad9f)
   }
   put(c,11.47,base+.21,w/32-.01,.091,.38,0xcfc9ba)
  }
  cover([[2+a*2.38,7.66],[2+a*2.38,11.387],[2+a*34.55,11.387],[2+a*34.55,7.66]],'화단',0xd5dfb0,(q,v)=>Math.max(ground(q,v)+.012,lerp(y-.04,y+.111,(v-7.66)/3.727)),1.26)
  for(const [i,h,w] of [[5.98,4.77,3.59],[11.39,5.662,3.516],[17.25,6.63,5.96],[21.06,6.25,5.48],[26.9,2.974,2.506],[32.13,2.662,2.856]]){
   const u=2+a*i
   pruned(u,(i>22?9.815:i<16?7.12:7.964)+.412*noise(a,i),h,w,y+.059,i>16&&i<25)
  }
  for(const [i,l] of [[3.46,.67],[8.588,.839],[12,1.1],[13.44,.68],[18.91,1.047],[21.32,.679],[23.44,.794],[24.11,.823],[27.66,.972],[29.57,.786],[31.3,1.168],[33.76,.714]])low(2+a*i,9.703,l*1.565,l,y+.056)
  for(const i of [4.2,9.5,15,25]){
   const u=2+i*a
   for(let j=0;j<9;j++){
    const q=j*2.41,w=.29+.09*noise(i,j)
    stick([u,10.443,y+.096],[u+Math.sin(q)*w,10.443+Math.cos(q)*w,y+.42+.132*noise(q,i)],.036,0x759047,.062)
   }
   put(u+a*.62,10.594,y+.124,.297,.17,.265,0x696e6e)
   put(u+a*.62,10.58,y+.281,.249,.031,.228,0xd2d2be)
  }
  for(const i of [3.38,7.39,13.275]){
   const x=2+a*i
   tuft(x,8.01,y,.92,.735,.891,0xa6ad7f)
   for(let j=0;j<14;j++){
    const p=noise(i,j),q=x+Math.cos(j*2)*p*.447,r=8.06+Math.sin(j*2)*p*.423,h=y+.385+.692*noise(j,i)
    shaft([x,8.01,y+.21],[q,r,h],.012,0x52703b)
    put(q,r,h-.026,.056,.051,.068,j%4?0xac2b35:0xda6670,0,ball)
   }
  }
  const side=2+a*35.1
  pave(side+a*1.712,-7.04,3.39,4.19,'포장',0xd6d4cb,.081)
  grate(side+a*1.538,-8.375,1.65,Math.PI/2)
  for(const i of [-4.463,-3.16,1.92,3.7,5.24,6.58])low(side+a*.88,i,1.487,.716+noise(a,i)*.632)
 }
 pave(2,-12.505,48.19,3.029,'포장',0xf4f2e8,.084,0,.87)
 for(const a of pair){
  pave(2+12.02*a,-9.504,20.24,3.125,'포장',0xe8e7e0,.083)
  pave(2+29.68*a,-13.311,10.81,1.695,'포장',0xdedcd5,.082)
 }
 pave(2,-10.456,4.041,4.51,'방형',0xe5e5e1,.105)
 coolers(-2.05,-9.011,1,Math.PI)
 for(const a of [-1,1])grate(2+a*3.61,-13.745,1.137)
 for(let i=0;i<3;i++)paint([25.1+3.2*i,-12.53],[25.1+3.2*i,-14.14],.087,0xe1e0d6)
 // 삼각 잔디의 낮은 줄과 배수로
 for(const [a,b] of [[[1.21,18.569],[-22.645,42.02]],[[5.376,18.64],[27.872,42.007]],[[-22.311,41.977],[27.711,41.977]],[[-25.56,45.55],[-17.57,74.79]],[[30.08,45.55],[21.776,74.56]]])cord(a,b)
 for(const a of pair){
  const u=2+23.43*a
  shadeTree(u,43.614,9.4,7.728,'round')
  pave(u,43.56,2.05,1.95,'모래',0x897968,.096)
  for(const s of pair){
   place(u+s*1.041,43.56,.067,.092,.072,2.083,0xb6b1a6)
   place(u,43.56+s*.976,.067,2.12,.072,.092,0xb6b1a6)
  }
  for(const j of [9.43,13.41,18.29])seat(2+a*j,43.173,0,j>16)
  const k=a<0?-28.46:32.981
  grate(k,45.16,4.14,a<0?.262:-.265)
  for(const n of [1,-1])paint([2+5.91*a,44.57+n*.032],[2+22.14*a,44.57+n*.032],.093,0xcac3af,.087)
 }
 marker()
})

// 중앙도서관 앞 주차 구획. 중간 두 통로는 주출입구와 작은 아치형 문에 맞춘다.
function accessibility(u,v,angle=0){
 const off=rotate(u,v,angle),white=0xf9f8e8
 const line=(a,b,w=.089)=>paint(off(...a),off(...b),w,white,.145)
 for(let j=0;j<21;j++){
  const pos=i=>[.479*Math.cos((i-3)*Math.PI/13)-.16,.479*Math.sin((i-3)*Math.PI/13)+.167]
  line(pos(j),pos(j+1),.096)
 }
 cover(radial(...off(-.212,-.701),.147,14),'선',white,.144,1,false)
 line([-.197,-.614],[-.142,.134],.139)
 line([-.219,-.323],[.261,-.323])
 line([-.171,.054],[.316,.054],.112)
 line([.26,.041],[.513,.552],.106)
 line([.449,.551],[.671,.441])
}
function blueBays(u,v,n,s=1,w=3.37){
 const half=n*w*.5,y=ground(u,v)
 pave(u,v,w*n,5.106,'선',0x3f77a2,.121)
 for(let i=0;i<=n;i++){
  const x=u-half+w*i
  paint([x,v-2.562],[x,v+2.562],.105,0xe7e7dc,.138)
  if(i<n){
   accessibility(x+w*.472,v+s*.353,s===1?0:Math.PI)
   const m=x+w-.752
   for(let j=0;j<8;j++)paint([m,v-s*2.48+s*j*.59],[m+.706,v-s*1.813+s*j*.59],.068,0xedd674,.141)
   paint([m,v-2.552],[m,v+2.552],.083,0xebd577,.138)
   for(const a of pair){
    const q=x+w*.415+a*.698,z=v-s*2.048
    put(q,z,y+.128,.616,.118,.153,0x303638)
    for(const b of pair)put(q+.141*b,z,y+.21,.086,.043,.164,0xddac38)
   }
  }
 }
 for(const t of pair)paint([u-half,v+t*2.551],[u+half,v+t*2.551],.093,0xe6e8de,.14)
}
function cycleStand(u,v,w,r=0){
 const p=rotate(u,v,r),y=ground(u,v),gray=0x8f9795,light=0xabbcba
 for(let j=0;j<2;j++){
  const z=j*.573
  put(...p(0,z),y+.09,w,.081,.062,gray,r)
  put(...p(0,z),y+1.957,w,.095,.071,gray,r)
 }
 for(const s of [-.48,0,.48])put(...p(s*w,.12),y+.09,.082,2.132,.086,gray,r)
 for(let j=0;j<7;j++){
  const a=j*.257
  put(...p(0,.23+a-.25),y+2.214-.231*(a-.387)**2,w,.091,.276,j%2?0x718f8a:0x829f99,r)
 }
 for(let i=0;i<w/.637;i++){
  const x=i*.637-w/2+.25
  for(const a of pair){
   const p0=[...p(x+a*.067,.064),y+.13],p1=[...p(x+a*.067,.338),y+.662]
   shaft(p0,p1,.026,light)
   shaft(p1,[...p(x+a*.067,.526),y+.113],.026,light)
  }
 }
}
land.extra.push(()=>{
 const y=targets[1].baseY
 libraryStreets()
 pave(217.868,46.922,67.7,5.167,'포장',0xe4e2dc,.098)
 pave(217.893,41.089,67.75,6.545,'방형',0xecebe2,.092)
 pave(210.289,44.294,5.498,5.005,'석판',0xf4efe4,.107)
 for(const u of [194.06,222.848,242.661])blueBays(u,46.819,3)
 for(const a of pair)paint([210.7+a*2.272,44.845],[210.7+a*2.272,49.469],.129,0xd0cdbc,.128)
 for(let j=0;j<5;j++){
  pave(210.92,44.827+j*.352,.349,.331,'점자',0xe4dfbd,.134)
 }
 for(const [u,w] of [[193.256,11.3],[224.776,13.924],[242.705,11.091]]){
  for(const s of pair)put(u,40.095+1.231*s,y+.087,w,.148,.134,0xc5c2b9)
  for(const s of pair)put(u+s*(w-.12)/2,40.095,y+.086,.124,.149,2.334,0xc1bdaa)
  pave(u,40.095,w-.248,2.354,'화단',0xcfd6b7,.172)
  const n=Math.floor(w/2.32)
  for(let j=0;j<n;j++){
   const x=u-w/2+w*(j+.511)/n
   if(j===n-1&&w>12)pruned(x,40.086,2.565,2.014,y+.158)
   else low(x,40.056,2.218,.737+noise(u,j)*.367,y+.166)
  }
 }
 for(let i=0;i<10;i++){
  const z=9.689+i*2.933
  pruned(186.37,z,2.436+.519*noise(i,z),1.72,y)
 }
 coolers(186.19,7.58,1,-Math.PI/2)
 // 현관 맞은편 길의 나무와 등받이 없는 좌석. 보도 안쪽을 비운다.
 for(let i=0;i<8;i++){
  const u=190.117+i*7.983
  shadeTree(u,60.657,7.12+noise(i,u)*3.299,6.88,'round')
  seat(u+2.301,58.615,Math.PI,false,1.878,y+.212)
 }
 // 북서 안뜰의 물림은 2008년 사진과 현재 보이는 끝점을 맞춰 추정했다.
 pave(204.334,3.805,34.74,5.924,'포장',0xe0dddc,.084)
 pave(204.452,5.723,34.755,2.057,'방형',0xccc8bf,.099)
 pave(220.344,-1.521,3.363,4.915,'포장',0xe6e4de,.092)
 cycleStand(220.88,1.574,6.694,-Math.PI/2)
 // 서쪽 도로에서 꺾이는 남서 모퉁이부터 후문 바로 앞을 비운다.
 // 최근 사진에서 파란 띠의 양끝은 확인되지만 차선 수는 불확실하다.
 pave(197.651,3.267,20.737,5.061,'선',0x496e91,.116)
 for(let j=0;j<=6;j++)paint([187.283+3.456*j,.734],[187.283+3.456*j,5.797],.111,0xebece0,.139)
 for(const v of [.734,5.797])paint([187.283,v],[208.019,v],.099,0xeae8df,.141)
 // 안뜰 꺾임의 작은 안내판. 글씨는 현장에서 식별되지 않으므로 쓰지 않는다.
 put(187.959,5.706,y+.098,.053,1.661,.053,0x686d71,0,pole)
 put(187.959,5.706,y+1.304,.668,.409,.067,0x425371,Math.PI/6)
 for(const x of [-.182,0,.182])put(187.94+x*.866,5.672-x*.5,y+1.482,.071,.073,.024,0xd6d5cc,Math.PI/6)
 // 흰색 주차선이나 가림막은 예전 배치가 그대로 남았는지 확인되지 않는다.
 // 북동면 실외기 옆 통로와 차량 제한봉
 pave(249.813,25.784,2.796,26.169,'포장',0xedebe2,.095)
 for(let j=0;j<3;j++)coolers(249.24,15.02+1.021*j,1,Math.PI/2)
 paint([251.565,12.994],[251.595,39.043],.13)
 paint([255.356,12.763],[255.392,39.017],.122)
 for(const u of [251.55,253.477,255.443]){
  place(u,10.66,.083,.139,.866,.139,0xb14a2c,0,pole)
  for(const z of [.637,.819])place(u,10.66,z,.141,.083,.141,0xdecfa8,0,pole)
 }
})

// 정문 좌우의 문주와 걸어서 통과하는 두 홍예. 보행 공간에 막힌 면을 두지 않는다.
const obstacles=(u,v,r)=>{(blueprint.posts??=[]).push([...point(u,v),r])}
function mainGate(){
 const u0=1.36,v=214.21,base=ground(u0,v)+.118
 const {wall,slab,finish,roof}=atelier({y0:base})
 const rock=0xe4dbd0,ash=0xb8aea1,lime=0xc6bcac,light=0xd6cbbb,seam=0x7e766d
 // 정방형 문주 네 면에 줄눈을 잇고 각 면 양끝의 부벽을 세 단으로 좁혀 올린다.
 function pier(u,h,w){
  const inset=w*.33,high=h-.97,ledge=h*.377
  slab(u,v,-.39,w+.72,.973,w+.72,ash)
  slab(u,v,.55,w+.77,.082,w+.77,light)
  slab(u,v,.632,w+.63,.085,w+.63,lime)
  slab(u,v,h-.28,w+.054,.23,w+.054,seam)
  slab(u,v,h-.111,w+.16,.113,w+.16,light)
  for(let k=0;k<4;k++){
   const a=Math.PI/2*k,f=wall(...rotate(u,v,a)(0,w/2),a,w,.65,h-.274,rock)
   f.close()
   for(let j=0;j<6;j++){
    const s=w*((j+.5)/6-.5)
    f.box(s,.044,h-.346,w/6-.034,.207,.125,j%3?lime:ash)
    f.box(s,.05,h-.135,w/6-.019,.154,.166,light)
   }
   f.box(0,.014,h-.407,w,.051,.078,ash)
   f.box(0,.06,.67,.265,high-1.116,.193,ash)
   for(const q of pair){
    const m=inset*q
    f.box(q*.078,.169,.75,.055,high-1.309,.062,light,pole)
    f.box(q*.078,.175,ledge+.72,.072,.142,.096,lime)
    f.box(q*.078,.175,1.74,.073,.111,.082,lime)
    const segments=[[.7,ledge,.49,.304],[ledge+.27,high-1.387,.41,.238],[high-1.16,high-.168,.343,.199]]
    for(let i=0;i<3;i++){
     const [y,t,width,d]=segments[i]
     f.box(m,d*.49,y-.04,width,t-y+.05,d,ash)
     f.face([[m-width/2,y],[m+width/2,y],[m+width/2,t],[m-width/2,t]],d+.006,rock,'stone')
     for(const l of pair){
      f.box(m+l*(width/2-.034),d+.008,y,.032,t-y,.034,lime)
      if(i===2)f.box(m+l*.088,d+.038,y,.04,t-y,.043,light,pole)
     }
     f.box(m,d*.55,t-.05,width+.056,.074,d+.034,lime)
     if(i===2){
      f.face([[m-width*.58,t],[m+width*.58,t],[m,t+.197]],d+.042,light)
      for(const q of pair)f.stroke([m+q*width*.618,t],[m,t+.214],d+.087,.055,d+.058,light)
     }else{
      const top=segments[i+1][0],next=segments[i+1][3]
      const ramp=(q,off,b)=>[...rotate(u,v,a)(m+q*(width/2+.031),w/2+off),b]
      roof([ramp(-1,d+.069,t),ramp(1,d+.069,t),ramp(1,next-.023,top+.021),ramp(-1,next-.023,top+.021)],light,'plain')
      f.box(m,next*.496,t,width+.014,top-t,next-.003,ash)
     }
    }
   }
   for(const y of [1.71,ledge+.665,high-.593]){
    f.box(0,.177,y,.277,.072,.118,light)
    for(const q of pair)f.stroke([q*.146,y+.034],[0,y+.168],.237,.052,.113,lime)
   }
  }
  obstacles(u,v,w*.55+.34)
  for(const a of pair)for(const b of pair)obstacles(u+a*(w*.5-.067),v+b*(w*.5-.067),.507)
 }
 function span(u){
  const rise=1.47,sill=3.308,top=5.802,width=3.56,t=.67
  const arc=(k,w)=>[k*w,sill+rise*Math.sqrt(Math.max(0,1-Math.abs(k)**1.656))]
  const steps=Array.from({length:25},(_,i)=>arc(i/12-1,1.37))
  // 인방 아래 양면을 연결하는 궁륭과 띠돌. 안쪽과 바깥쪽에 돌출된 쐐기돌을 둔다.
  for(let i=1;i<steps.length;i++){
   const p=steps[i-1],q=steps[i]
   roof([[u+p[0],v-t,p[1]],[u+p[0],v+t,p[1]],[u+q[0],v+t,q[1]],[u+q[0],v-t,q[1]]],i%3?0xa1988c:0x8b857c,'plain')
  }
  slab(u,v,top-.064,width,.138,2*t+.19,lime)
  slab(u,v,top-.534,width,.095,2*t+.141,ash)
  for(const dir of pair){
   const f=wall(u,v+t*dir,dir===1?0:Math.PI,width,sill,top,rock)
   f.face([[-width/2,sill],...steps,[width/2,sill],[width/2,top],[-width/2,top]],0,rock,'stone')
   for(let i=1;i<steps.length;i++){
    const p=steps[i-1],q=steps[i]
    f.stroke(p,q,.057,.103,.147,ash)
    const delta=([a,b])=>[a*1.128,b+(b-sill)*.131]
    f.stroke(delta(p),delta(q),.092,.105,.137,light)
    if(i%2===0)f.stroke(p,delta(p),.098,.018,.06,seam)
   }
   for(const s of pair){
    f.box(s*1.41,0,.12,.117,sill-.035,.21,lime)
    f.box(s*1.374,.03,sill-.156,.161,.201,.223,light)
   }
   f.face([[-.154,4.731],[.154,4.731],[.224,5.189],[-.224,5.189]],.157,light)
   f.box(0,.214,4.755,.161,.164,.158,ash,ball)
   for(const s of pair)f.box(.099*s,.271,4.867,.051,.071,.055,lime,ball)
   f.box(0,.363,4.741,.086,.078,.048,light,ball)
   for(let j=-4;j<=4;j++){
    f.box(j*.352,.026,top-.251,.267,.144,.144,j%2?ash:lime)
    f.box(j*.352,.042,top-.597,.108,.078,.142,lime)
   }
  }
 }
 const iron=0x3b615e,edge=0x60847d
 function leaf(u,b,d,h){
  const a=Math.PI/2,l=u
  for(const side of pair){
   slab(u,b+side*(d-.092)/2,.057,.147,h,.147,iron)
   for(const t of [.234,h-.423])slab(u,b+side*(d-.092)/2,t,.198,.099,.197,edge)
  }
  const bars=Math.ceil(d/.183)
  for(let i=1;i<bars;i++){
   const s=b+(i/bars-.5)*d
   slab(l,s,.192,.054,h-.156,.066,iron)
   slab(l,s,h-.034,.055,.093,.055,edge,Math.PI/4)
   slab(l,s,h+.056,.039,.071,.039,iron,a,ball)
   for(const y of [.34,h-.651])slab(l,s,y,.085,.063,.077,edge)
  }
  for(const y of [.097,.506,.737,h*.54,h-.782,h-.461,h-.126]){
   slab(l,b,y,d,y===h*.54?.178:.132,.111,iron,a)
   slab(l,b,y+.124,d,.022,.123,edge,a)
  }
  for(let j=0;j<Math.ceil(d/.47);j++)obstacles(l,b+.211+j*.46-d/2,.339)
 }
 for(const side of pair){
  pier(u0+side*4.083,8.572,1.789)
  pier(u0+side*8.772,7.464,1.53)
  span(u0+side*6.425)
  leaf(u0+side*2.817,v-1.712,2.884,3.843)
  leaf(u0+side*5.427,v-.848,1.417,2.41)
 }
 finish()
}
land.extra.push(mainGate)

// 포장 면에서 보행·미니맵을 함께 만든다. 지형보다 낮은 계단과 차로 경사부는 전용 단면으로 처리한다.
const onMini=[],walkTiles=new Map()
function mapped(q,color){
 onMini.push([q.map(([u,v])=>point(u,v)),color])
}
function walkArea(path,lift){
 const q=path.map(([u,v])=>point(u,v))
 const cells=j=>q.map(a=>Math.floor(a[j]/16)),xs=cells(0),zs=cells(1)
 for(let i=Math.min(...xs);i<=Math.max(...xs);i++)for(let j=Math.min(...zs);j<=Math.max(...zs);j++){
  const k=i*4096+j
  if(!walkTiles.has(k))walkTiles.set(k,[])
  walkTiles.get(k).push([q,lift])
 }
}
function gardenPath(path,kind='석판',rise=.113,color=0xffffff,tint,sample=1.45){
 cover(path,kind,color,rise,sample)
 mapped(path,tint||(kind==='적벽돌'?'#d4b4a4':'#f3efe9'))
 walkArea(path,rise)
}
const panel=(u,v,w,d,...args)=>gardenPath(quad(u,v,w,d),...args)
land.extra.push(()=>{
 platforms.push((x,z)=>{
  const plates=walkTiles.get(Math.floor(x/16)*4096+Math.floor(z/16))
  if(!plates)return
  let h
  for(const [q,f] of plates)if(inside(q,x,z)){
   const y=typeof f==='function'?f(...local(x,z)):level(x,z)+f
   h=h===undefined?y:Math.max(h,y)
  }
  return h
 })
})
queueMicrotask(()=>{
 const c=atlasMap.getContext('2d')
 c.save()
 for(const [q,t] of onMini){line(c,q);c.closePath();c.fillStyle=t;c.fill()}
 c.restore()
})
const between=(a,b,t)=>a.map((x,k)=>lerp(x,b[k],t))
function follow(path,gap){
 const norm=(a,b)=>{
  const l=Math.hypot(b[0]-a[0],b[1]-a[1])
  return [(a[1]-b[1])/l,(b[0]-a[0])/l]
 }
 return path.map(([x,z],j)=>{
  const a=norm(path[Math.max(0,j-1)],path[Math.max(1,j)]),b=norm(path[Math.min(j,path.length-2)],path[Math.min(j+1,path.length-1)])
  const n=(typeof gap==='function'?gap(j):gap)/Math.max(.96,1+a[0]*b[0]+a[1]*b[1])
  return [x+(a[0]+b[0])*n,z+(a[1]+b[1])*n]
 })
}
function edging(path,w=.144,top=.177,color=0xbebab1,depth=.241){
 const at=([x,z])=>[x,z,ground(x,z)+top-depth/2]
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/1.64)
  for(let j=0;j<n;j++)stick(at(between(a,b,j/n)),at(between(a,b,(j+1)/n)),depth,color,w)
 }
}
function pavingStrip(a,b,kind,color,height,mapTint){
 for(let i=1;i<a.length;i++){
  const q=[a[i-1],a[i],b[i],b[i-1]]
  gardenPath(q,kind,height,color,mapTint,.79)
 }
}
function gatePaths(){
 const ramp=[[ -45.44,181],[-39.3,183.27],[-31.2,187.91],[-25.51,193.32],[-21.24,198.3],[-17.85,202.42],[-14.56,207.47],[-11.85,212.91],[-10.12,219.6],[-10.527,222.574],[-10.04,225.56],[-8.323,227.75],[-5.712,229.177],[-2.455,230.19],[.267,230.37],[3.121,229.97],[6.91,228.91],[9.21,226.8],[11.093,224.08],[11.424,221.46],[10.74,217.8],[12.05,213.62],[14.663,208.26],[18.311,203.366],[22.509,198.12],[26.713,193.53],[33.63,187.142],[40.173,183.27],[48.25,181]]
 // 양옆 보도와 교통섬 사이의 부채꼴은 차도 폭과 연석을 따라 자른다.
 gardenPath(ramp,'빗살벽돌',.152,0xfff4f3,'#d9b8ae',1.05)
 edging(ramp.slice(9,21),.192,.193)
 for(const side of pair){
  const east=side===1,id=east?12:15
  let mid=D.roads[id][1].map(p=>local(...p))
  if(!east)mid.reverse()
  const half=D.roads[id][0]*.5
  const insideCurb=follow(mid,-side*(half+.079))
  const outsideCurb=follow(mid,side*(half+.068))
  const stripe=follow(mid,-side*(half-.207))
  for(let i=1;i<stripe.length;i++){
   if(i<3||i>4)paint(stripe[i-1],stripe[i],.128,0xeead34,.117)
   if(i>4)paint(outsideCurb[i-1],outsideCurb[i],.075,0xf3ecd7,.114)
  }
  // 12·13, 14·15는 차도와 양쪽 보도가 함께 좁아진다. 자동 교차부에서 빠지는 두 띠를 잇는다.
  const other=D.roads[east?13:14],part=other[1].map(p=>local(...p))
  if(!east)part.reverse()
  const q=[...mid.slice(-4,-1),...part.slice(1,6)]
  const widths=[half,half,half,half-.35,other[0]/2,other[0]/2,other[0]/2,other[0]/2]
  for(const sign of pair){
   const p=follow(q,j=>sign*widths[j]),end=follow(q,j=>sign*(widths[j]+(sign===-side?2.79:2.638)))
   pavingStrip(p,end,'방형',0xf3f3f3,.201)
   edging(p,.16,.232,0xcac6b8)
  }
  const end=mid.length-1
  const inner=insideCurb.slice(1,end).filter(p=>p[1]<223.24)
  const p=inner.map(([u,v],i)=>[u-side*(i>inner.length-4?6.11:3.91),v-(i>inner.length-4?3.7:.13)])
  pavingStrip(inner,p,'빗살벽돌',0xfff4f3,.192,'#d3b2a4')
 }
}
land.extra.push(gatePaths)

// 2025년 교체된 중앙광장. 윗잔디 중앙을 종단하던 옛 길은 없다.
const squareAxis=1.489
function terraceSteps(u,w,entry,extension){
 const v0=87.87,flight=4.829,n=6,end=v0+flight,y0=ground(u,v0)+.214
 const top=ground(u,end)+.138
 const at=atelier({y0})
 panel(u,(entry+v0)*.5,w,v0-entry+.023,'빗살벽돌',.231,0xfff8f4,'#d7bdb0',.62)
 const tread=flight/n,drop=(y0-top)/n
 mapped(quad(u,v0+flight/2,w+.4,flight),'#cfc6b6')
 for(let j=0;j<n;j++){
  const t=v0+(j+.5)*tread
  at.deck(u,t,-drop*j,w,tread+.005,j%2?0xc5bfb0:0xd1cbbf,.494)
  at.slab(u,t+tread*.5-.057,-drop*j-.008,w,.02,.104,0xe1ded1)
  at.slab(u,t+tread*.5,-drop*j-.059,w,.049,.023,0x9f9789)
  for(let i=1;i<Math.round(w/1.31);i++)at.slab(u+w*(i/Math.round(w/1.31)-.5),t,-drop*j-.009,.014,.012,tread,0x8c877c)
 }
 if(extension)panel(u,end+(extension-end)/2,w,extension-end+.03,'빗살벽돌',.143,0xfff8f4,'#d8bcaf',.69)
 for(const sign of pair){
  const q=u+(w/2+.129)*sign
  const start=[q,v0-.43,y0+.126],finish=[q,end+.294,top+.142]
  stick(start,finish,.534,0xbeb9ab,.27)
  stick([q,start[1],start[2]+.289],[q,finish[1],finish[2]+.289],.076,0xd8d5c9,.332)
  for(const p of [start,finish]){
   put(p[0],p[1],p[2]-.58,.345,.97,.55,0xbcb8ac)
   put(p[0],p[1],p[2]+.37,.364,.06,.564,0xcbcabf)
  }
 }
}
function tieredPark(){
 const c=squareAxis
 // 횡단 보행띠와 줄눈에 풀이 자라는 판석, 중앙과 양옆의 층계.
 for(const side of pair){
  const u=c+side*10.532
  panel(u,86.918,15.372,4.49,'잔디줄눈',.23,0xfdfbf2,'#dcdacc',.69)
  panel(u,87.13,15.37,1.244,'석판',.247,0xfffbf1,'#eee9dc',.75)
 }
 terraceSteps(c,5.75,84.69,0)
 for(const [s,x] of [[-1,-19.59],[1,23.59]]){
  const stone=c+s*25.203
  panel(stone,86.26,13.911,3.19,'석판',.224,0xf9f8f6,'#e5e0d7',.68)
  terraceSteps(x,4.9,84.7,97.573)
  const u=c+s*18.77
  // 벽돌길, 좌석과 어린 나무가 있는 가로 띠, 바깥쪽 통로
  panel(u+s*2.593,121.211,5.188,47.312,'빗살벽돌',.139,0xfff7e9,'#d2b7a8')
  panel(u+s*9.081,121.207,7.803,47.343,'석재',.106,0xfbf4e8,'#e5dfd0')
  panel(u+s*14.996,119.553,4.041,50.66,'빗살벽돌',.134,0xfff4ea,'#d7bca9')
  panel(u+s*8.96,95.02,7.818,5.079,'석재',.14,0xfff4e5,'#e6e0d2')
  panel(u+s*2.612,167.44,5.233,27.077,'빗살벽돌',.132,0xffeee3,'#d0b3a0')
  panel(u+s*8.737,167.57,7.037,26.924,'석판',.124,0xfff5eb,'#e7dece')
  panel(u+s*14.851,167.463,5.236,27.12,'빗살벽돌',.123,0xfbf2e8,'#d7bca9')
  // 두 선큰의 원호 바깥은 계단에 접하는 포장으로 따로 메운다.
  for(const [a,b] of [[97.969,144.76],[154.302,180.974]]){
   edging([[u,a-.44],[u,b]],.125,.165)
   cord([u-s*.34,a],[u-s*.34,b-.29],3.246)
  }
 }
 panel(c,149.49,71.68,9.26,'석판',.126,0xfffffb,'#f1efe7')
 for(const v of [145.143,153.791]){
  panel(c,v,71.66,.51,'방형',.142,0xbbb7b0,'#c8c4b8',.65)
  cord([c-18.28,v+(v<150?-.64:.58)],[c+18.28,v+(v<150?-.64:.58)],3.153)
 }
 // 아래 잔디 안에는 흰 원형 바닥과 가는 동심원 이음만 확인된다.
 const cx=1.093,cv=170.577
 gardenPath(radial(cx,cv,9.194,64),'선',.115,0xbbbab0,'#d4d4cd',.89)
 gardenPath(radial(cx,cv,8.921,64),'석판',.128,0xffffff,'#f7f6ed',.93)
 gardenPath(radial(cx,cv,7.877,64),'선',.14,0xc7c6bd,'#e5e5df',.92)
 gardenPath(radial(cx,cv,7.611,64),'방형',.155,0xffffff,'#f3f3ed',.87)
 for(const t of [.524,2.094,3.665,5.236])paint([cx+Math.cos(t)*7.633,cv+Math.sin(t)*7.633],[cx+Math.cos(t)*9.13,cv+Math.sin(t)*9.13],.068,0xaea99f,.146)
 for(const s of pair){
  const width=s>0?29.15:28.21
  cover([[c+s*.136,181.057],[c+s*width,181.057],[c+s*(width-2.01),182.192],[c+s*.136,182.192]],'석판',0xc6c6c2,.182,.887,false)
  for(const j of [9.8,17.1])paint([c+s*j,181.28],[c+s*j,188.712],.874,0x969693,.183)
 }
}
land.extra.push(tieredPark)

// 좌판과 돌받침, 사각 식수대 및 세 갈래 버팀목을 광장의 경사에 맞춘다.
function givingBench(u,v,r,span){
 const at=rotate(u,v,r),y=ground(u,v)+.105
 const dark=0x76513a,oak=0x956548
 const foot=(a,b,dy,w,h,d,c)=>put(...at(a,b),y+dy,w,h,d,c,r)
 foot(0,0,-.16,span,.521,.623,0xc3bba6)
 const p=span*.26
 for(const side of pair){
  foot(side*(span-p)/2,0,.326,p,.139,.645,0xd1c7ac)
  foot(side*(span-p)/2,.318,.195,.206,.083,.012,0x807867)
 }
 for(let i=0;i<6;i++)foot(0,(i-2.5)*.103,.369,span-2*p-.01,.101,.094,i%3===1?oak:dark)
}
function sapling(u,v,n){
 const h=6.2+noise(u,v)*2.53,w=3.84+noise(v,u)*1.85,soil=ground(u,v)+.106
 pave(u,v,2.229,2.081,'화단',0x9b875b,.139)
 edging([...quad(u,v,2.298,2.16),quad(u,v,2.298,2.16)[0]],.093,.166,0xa19889,.182)
 shadeTree(u,v,h,w,'round',soil,[0xb1ce70,0xf4ed9a,0xb4ce7c,0xc9d784,0xc1d884][n%5])
 for(let k=0;k<3;k++){
  const a=2.094*k+.61
  const q=[u+.91*Math.sin(a),v+.91*Math.cos(a)]
  shaft([...q,ground(...q)+.1],[u+.055*Math.sin(a),v+.055*Math.cos(a),soil+2.055],.083,0x867159)
  put(...q,ground(...q)+.101,.096,.381,.096,0x635441,0,pole)
 }
 put(u,v,soil+1.815,.281,.179,.281,0x584d3b,0,pole)
 for(let i=0;i<4;i++){
  const a=i*1.57
  low(u+.49*Math.cos(a),v+.49*Math.sin(a),.526,.292,soil)
 }
}
function terraceGreen(){
 for(const side of pair){
  const c=squareAxis+side*18.77
  for(const [a,b,n] of [[97.9,144.76,7],[154.384,180.835,4]]){
   const d=(b-a)/n
   for(let i=0;i<n;i++){
    const v=a+(i+.5)*d
    sapling(c+side*8.8,v,i+(a<110?0:7))
    for(const t of pair)givingBench(c+side*8.82,v+t*2.333,0,4.166)
    for(const t of pair){
     const u=c+side*(8.8+t*2.34)
     paint([u,v-1.966],[u,v+1.966],.088,0x9f978a,.138)
    }
   }
  }
 }
 // 광장 남단과 보도 사이 남는 작은 부채꼴도 같은 포장을 쓴다.
 const q1=[[-46.25,180.77],[-27.79,181.016],[-25.118,193.046],[-29.63,189.438],[-33.708,186.994],[-38.719,184.99],[-46.553,183.551]]
 const q2=[[28.44,181],[49.65,180.843],[49.687,183.63],[43.15,184.13],[38.36,185.103],[33.12,187.564],[28.579,190.273],[25.745,193.416]]
 for(const q of [q1,q2])gardenPath(q,'빗살벽돌',.174,0xfff4f3,'#d9b8ae',.738)
 for(const side of pair){
  for(const y of [96.26,142.7,156.065,179.69]){
   const u=squareAxis+side*23.41
   grate(u,y,.584,0,ground(u,y)+.158)
  }
  for(const y of [88.6,144.822,154.182,180.826]){
   const u=squareAxis+side*18.23
   place(u,y,.07,.102,.404,.102,0x88877f,0,pole)
   place(u,y,.466,.131,.048,.131,0xcfcbc1,0,pole)
  }
 }
 for(const a of pair)cord([squareAxis+a*3.328,89.439],[squareAxis+a*16.92,89.445],3.436)
 grate(1.323,84.313,.684,0,ground(1.323,84.313)+.116)
}
land.extra.push(terraceGreen)

// 정문 차도 양옆의 쌍등과 세 줄 방호울타리. 철문·방호울타리·담 위 철책은 높이와 도색이 다르다.
let lampShade,baseMold,potShell
function pairLamps(u,v,a=0,h=5.807){
 const iron=0x252d2a,steel=0x37403b,cap=0x414844,glass=0xdce1cf
 const y=ground(u,v)+.19
 const p=rotate(u,v,a)
 const stand=(x,b,r,d,c,g=pole)=>put(...p(x,0),y+b,r,d,r,c,a,g)
 stand(0,-.215,.363,.301,iron)
 stand(0,.046,.289,.572,iron)
 for(const t of [.095,.47,.539,.698,h-.321,h-.242])stand(0,t,t<1?.303:.205,.043,cap)
 stand(0,.59,.223,.163,steel,baseMold??=new T.CylinderGeometry(.33,.5,1,12))
 stand(0,.73,.126,h-.655,iron)
 stand(0,h+.04,.158,.089,cap)
 stand(0,h+.14,.086,.093,iron,ball)
 for(const side of pair){
  const k=side*.682
  const connect=(s,t,j,l,r)=>shaft([...p(side*s,0),y+h+t],[...p(side*j,0),y+h+l],r,iron)
  connect(0,-.04,.838,-.04,.073)
  connect(.07,-.275,.303,-.119,.048)
  connect(.303,-.119,.63,-.052,.047)
  connect(.682,.083,.682,-.209,.067)
  stand(k,h-.308,.322,.13,steel,baseMold)
  stand(k,h-.419,.564,.123,iron,lampShade??=new T.CylinderGeometry(.305,.52,1,8))
  stand(k,h-.453,.58,.048,iron)
  stand(k,h-.829,.439,.403,glass,potShell??=new T.CylinderGeometry(.5,.376,1,12))
  for(let i=0;i<6;i++){
   const theta=i*Math.PI/3,x=Math.cos(theta),z=Math.sin(theta)
   shaft([...p(k+.221*x,.221*z),y+h-.436],[...p(k+.167*x,.167*z),y+h-.842],.025,steel)
  }
  stand(k,h-.894,.37,.071,iron)
  stand(k,h-.93,.212,.042,steel)
 }
}
function trafficFence(path,spacing=2.085,base=.221){
 let prev
 const left=follow(path,.084),right=follow(path,-.084)
 for(let i=1;i<path.length;i++)blockPolygon([left[i-1],left[i],right[i],right[i-1]])
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/spacing)
  for(let j=i===1?0:1;j<=n;j++){
   const p=between(a,b,j/n),y=ground(...p)+base
   put(...p,y-.093,.091,1.138,.091,0x46524a,0,pole)
   put(...p,y+1.007,.103,.033,.103,0xc8b26b,0,pole)
   put(...p,y+1.052,.056,.037,.056,0x343d38,0,ball)
   put(...p,y-.062,.13,.161,.13,0x2d3931)
   if(prev)for(const h of [.272,.59,.928]){
    shaft([...prev.p,prev.y+h],[...p,y+h],.042,0x535e57)
   }
   prev={p,y}
  }
 }
}
function potTree(u,v,r=.682,h=1.383,off=.132,round=false){
 const y=ground(u,v)+off
 const pot=round?0xd3cec4:0xa67758
 put(u,v,y-.037,r*1.138,r*.704,r*1.138,pot,0,potShell??=new T.CylinderGeometry(.5,.376,1,12))
 put(u,v,y+r*.618,r*1.212,r*.106,r*1.212,round?0xc4c1b4:0xba8965,0,pole)
 put(u,v,y+r*.702,r*1.09,.028,r*1.09,0x5a5144,0,pole)
 put(u,v,y+.104,.085,r+.18,.085,0x4a392b,0,pole)
 tuft(u,v,y+r*.675,r*1.53,h-r*.594,r*1.53,round?0x789858:0xa6b76d)
 for(let i=0;i<4;i++)tuft(u+r*.242*Math.cos(i*1.569),v+r*.242*Math.sin(i*1.569),y+r*.779,r,Math.max(.34,h-r*.867),r,round?0x82a260:0xa1af6c)
}
function conePost(u,v){
 const y=ground(u,v)+.153
 put(u,v,y-.052,.394,.073,.395,0xa73323)
 const taper=(r,h,b,color)=>put(u,v,y+b,r,h,r,color,0,baseMold??=new T.CylinderGeometry(.33,.5,1,12))
 taper(.319,.242,0,0xc6392b);taper(.219,.119,.24,0xf9f2e3);taper(.171,.207,.356,0xcb332b)
 taper(.105,.066,.558,0xedeedc);taper(.087,.084,.622,0xbe3625)
}
function zebra(u,v,a,w,d,red=true,doubled=false){
 const at=rotate(u,v,a)
 dropAtCrossing(u,v,a,w,d)
 if(red)pave(u,v,w,d,'적색포장',0xffffff,.136,a,.342,false)
 // 위의 아스팔트 바탕색에 선명한 적색을 겹친 길이다.
 const count=Math.floor((w-.53)/.809),dx=(w-.556)/count
 for(let i=0;i<count;i++){
  const s=dx*(i+.5-count*.5)
  if(doubled){
   for(const q of pair)pave(...at(s,d*.239*q),dx*.518,d*.373,'선',0xefece0,.159,a,.327,false)
  }else pave(...at(s,0),dx*.532,d*.73,'선',0xebe9dc,.158,a,.32,false)
 }
 for(const s of pair){
  const x=s*(w/2+.537)
  dotTile(...at(x+s*.56,0),a,1.453,.246)
  pave(...at(x,0),.338,d*.79,'점자',0xfff1c7,.243,a,.28,false)
 }
}

// 글씨는 확인된 일방통행 차로에 진행 방향으로 투영한다.
function laneWord(u,v,r,w,d,word){
 const name='노면 '+word,xz=laneLocal(u,v,r)
 const begin=patches.get(name)?.uv.length||0
 pave(u,v,w,d,name,0xffffff,.142,r,.244,false)
 const m=patches.get(name)
 for(let j=begin;j<m.uv.length;j+=2){
  const [a,b]=xz(m.uv[j]*4,-m.uv[j+1]*4)
  m.uv[j]=.5+a/w;m.uv[j+1]=.5-b/d
 }
}
function gateSignals(){
 zebra(17.47,221.009,.013,8.366,5.273,true,true)
 zebra(-16.781,220.7,Math.PI-.13,8.022,5.16,true,true)
 for(const [u,v,r,width] of [[24.656,204.735,-.689,8.37],[-23.62,203.26,Math.PI+.675,8.04]]){
  const p=rotate(u,v,r)
  zebra(u,v,r,width,4.037)
  paint(p(-width*.493,2.452),p(width*.493,2.452),.365,0xf4f1e0,.136)
  for(const s of pair){
   for(const offset of [-1.01,1.15])potTree(...p(s*(width*.5+.624),offset),.636,1.422,.235)
   conePost(...p(s*(width*.5+.279),2.01))
   const a=p(s*(width/2-.814),1.684)
   cover([p(s*(width/2-.23),1.698),p(s*(width/2-.23),.992),a],'선',0xeee8dc,.158,.349,false)
  }
 }
 for(const sign of pair){
  laneWord(...rotate(20.121,211.116,-.439)(sign*1.934,0),-.439,2.821,1.376,'일방통행')
  roadMark(...rotate(19.539,226.821,.497)(sign*1.775,0),.497,.721,.672)
  roadMark(...rotate(-19.385,226.113,Math.PI-.477)(sign*1.848,0),Math.PI-.477,.701,.742)
 }
 laneWord(21.121,229.558,.582,2.373,1.071,'입구')
 for(const [u,v] of [[12.898,223.751],[12.871,218.638],[-12.102,217.975],[-12.323,222.94]])conePost(u,v)
 roadMark(-31.89,195.591,Math.PI+.863,.776,.741,'양보')
 for(const p of [[[17.841,216.593],[18.653,214.381]],[[19.407,212.639],[21.231,208.756]],[[-16.66,217],[-17.09,214.894]],[[-17.925,212.506],[-19.58,209.117]]])paint(...p,.127)
 // 차로와 직교하는 철문 홈과 배수 덮개
 for(const [u,v,r] of [[18.622,214.267,-.335],[-17.41,214.269,.308]]){
  const p=rotate(u,v,r)
  for(const t of pair)paint(p(-4.135,t*.172),p(4.135,t*.172),.059,0x44423f,.137)
  for(let j=-3;j<=3;j++){
   const x=j*1.113
   pave(...p(x,0),1.097,.29,'선',0x988d7b,.13,r,.315,false)
  }
 }
 // 양측 경계에서 차도를 따라 꺾이는 방호울타리
 for(const path of [
  [[13.686,214.768],[14.387,212.17],[16.164,208.389],[18.422,205.166]],
  [[-12.827,214.112],[-13.101,213.109],[-14.818,208.088],[-17.868,203.519]],
  [[22.536,217.084],[23.054,215.416],[24.262,212.925],[26.388,209.971],[27.028,209.196]],
  [[-21.214,217.115],[-21.534,215.545],[-22.779,212.008],[-25.131,208.667],[-25.778,207.82]],
  [[22.93,199.734],[24.192,198.272],[28.078,194.357],[31.701,191.377],[34.193,190.335],[37.599,188.623],[41.509,187.015],[45.616,186.214],[48.719,186.013]],
  [[-22.112,197.942],[-24.462,195.296],[-28.052,192.786],[-30.651,191.202],[-32.443,190.159],[-36.946,188.238],[-42.219,186.811],[-48.866,185.911]]
 ])trafficFence(path)
 for(const [x,z,a] of [[-21.724,197.918,.766],[22.734,199.797,-.748],[-45.135,186.274,-.112],[46.41,185.627,.164],[25.471,221.394,1.58],[-23.783,221.309,1.31]])pairLamps(x,z,a)
 for(let j=0;j<4;j++){
  const u=1.36+(j-1.5)*1.626,v=209.09
  potTree(u,v,.914,1.623,.171,true)
  obstacles(u,v,.524)
 }
 for(const [x,z] of [[10.132,214.21],[-7.412,214.21],[-2.723,214.21],[5.443,214.21]])mapped(quad(x,z,1.862,1.983),'#776e5a')
 // 사선지대는 출차 직전 보도 쪽에 몰려 있다.
 const zone=[[-49.26,186.51],[-43.886,187.09],[-38.741,188.06],[-33.112,190.898],[-27.721,193.927],[-23.637,197.685]]
 const right=follow(zone,1.239)
 for(let i=1;i<zone.length;i++){
  paint(right[i-1],right[i],.108,0xe7e6dd,.14)
  for(const t of [0,.4,.8])paint(between(zone[i-1],zone[i],t),between(right[i-1],right[i],t+.178),.098,0xf1f1e7,.14)
 }
 for(const [u,v,r] of [[-21.219,197.439,.747],[23.032,200.082,-.747],[13.398,217.602,-.168],[-12.197,217.8,.168]])grate(u,v,.587,r,ground(u,v)+.213)
}
land.extra.push(gateSignals)

// 안암로 경계의 낮은 거친 돌 벽과 완만하게 높아졌다 낮아지는 철책
function fenceWall(path){
 const lime=0xbfb9ac,steel=0x3c5346
 const left=follow(path,-.237),right=follow(path,.237)
 for(let i=1;i<path.length;i++)blockPolygon([left[i-1],left[i],right[i],right[i-1]])
 const {wall,finish}=atelier({y0:0})
 const ledge=(u,v)=>ground(u,v)+.54+.29*smooth((v-217.1)/10)+.346*smooth((Math.abs(u)-30)/11)
 const bar=(p,h)=>[...p,ledge(...p)+h]
 let run=0
 for(let i=1;i<path.length;i++){
  const p=path[i-1],q=path[i],dx=q[0]-p[0],dz=q[1]-p[1],w=Math.hypot(dx,dz),n=Math.ceil(w/2.85),r=-Math.atan2(dz,dx)
  for(let j=0;j<n;j++){
   const a=between(p,q,j/n),b=between(p,q,(j+1)/n),L=w/n,lo=ledge(...a),hi=ledge(...b)
   const center=between(a,b,.5),mid=rotate(...center,r)
   for(const s of pair){
    const f=wall(...mid(0,s*.219),r,L,Math.min(lo,hi)-2.08,Math.max(lo,hi),0xe8e3d6)
    f.face([[-L/2,lo-1.746],[L/2,hi-1.746],[L/2,hi],[-L/2,lo]],0,0xece4d8,'stone')
   }
   stick(bar(a,-.059),bar(b,-.059),.145,lime,.524)
   stick(bar(a,.017),bar(b,.017),.049,0xd3cec2,.486)
   const cnt=Math.ceil(L/.175)
   for(let t=0;t<cnt;t++){
    const u=t/cnt,d=between(a,b,u),y=ledge(...d)
    const h=1.204+Math.pow(Math.sin(Math.PI*(run+u)*.5),2)*.305
    put(...d,y-.03,t===0?.072:.029,h,t===0?.065:.041,steel,r)
    if(t===0){
     put(...d,y+h-.058,.095,.076,.095,steel,r)
     put(...d,y+h+.014,.061,.056,.061,steel,r,ball)
    }
   }
   for(const t of [.265,.984])stick(bar(a,t),bar(b,t),.043,steel,.039)
   run++
  }
 }
 for(const u of [path[0],path.at(-1)])put(...u,ground(...u)-.19,.479,ledge(...u)-ground(...u)+.18,.451,lime)
 finish()
}
function frontWoods(){
 const fenceA=[[33.679,211.66],[30.108,213.81],[27.624,216.427],[26.255,218.951],[26.096,222.287],[27.258,225.633],[29.56,228.19],[32.34,230.182],[35.569,231.142],[47.554,231.777],[85.88,231.13],[125.515,230.57]]
 const fenceB=[[-29.112,209.742],[-26.649,212.483],[-24.586,216.662],[-24.179,220.553],[-25.354,224.586],[-27.071,227.413],[-29.282,230.829],[-31.671,232.357],[-34.943,233.303],[-50.66,233.77],[-80.182,234.517],[-120.61,235.951]]
 fenceWall(fenceA);fenceWall(fenceB)
 for(const side of pair){
  const east=side===1,path=east?fenceA:fenceB
  const after=follow(path,side*-.74)
  // 아래 맨 바깥 줄은 담과 나란히, 안쪽은 주차장 접점과 선큰을 비워 둔다.
  for(let i=1;i<after.length;i++){
   const p=after[i-1],q=after[i]
   const n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/1.343)
   for(let j=0;j<n;j++){
    const [u,v]=between(p,q,j/n)
    low(u,v,1.83,1.329+noise(u,v)*.69)
   }
  }
  const edge=path.slice(3),sidewalk=follow(edge,side*1.92)
  pavingStrip(edge,sidewalk,'방형',0xf1e5d7,.153,'#e4e0d7')
  for(let i=0;i<=10;i++){
   const u=side*(36.35+i*7.715),v=(east?229.37-i*.117:231.168+i*.173)-noise(u,8)*1.927
   if(inTrail(u,v,1.204))continue
   const h=9.81+noise(i*side,34)*6.8
   if(i%3===2)shadeTree(u,v,h,7.62,'wide',ground(u,v),0x9fb57b)
   else pruned(u,v,h,7.2+noise(v,i)*2.71,ground(u,v),true)
  }
  for(let i=0;i<20;i++){
   const u=(34+i%7*7.17+noise(i,side)*4)*side,v=200.362+Math.floor(i/7)*8.25+noise(side,i)*4.51
   if(inTrail(u,v,1.192)||!inside(D.areas[east?5:4][1],...point(u,v))||Math.abs(u)<37.65&&v<205.3)continue
   shadeTree(u,v,9.9+noise(v,u)*6.409,7.42+noise(i,u)*3.326,i%4===0?'pine':'round',ground(u,v),i%5===0?0x9da771:0x91ab72)
   for(let j=0;j<3;j++){
    const x=u+Math.sin(i+j*2)*1.846,z=v+Math.cos(i+j*2)*1.846
    if(!inTrail(x,z,1.657))low(x,z,3.16,1.616+noise(i,j))
   }
  }
 }
}
land.extra.push(frontWoods)

// 측면 분기에서 보도·연석이 가로막은 부분만 절단한다. 원본 길의 폭과 번호는 그대로 둔다.
const branchCuts=[]
function sideOpening(ring){
 const q=ring.map(([u,v])=>point(u,v))
 const xs=q.map(a=>a[0]),zs=q.map(a=>a[1])
 const sign=Math.sign(q.reduce((sum,[x,z],i)=>sum+x*q[(i+1)%q.length][1]-z*q[(i+1)%q.length][0],0))
 branchCuts.push({q,sign,x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs)})
}
function openBranches(mesh){
 const g=mesh.geometry
 if(g.index||!g.attributes.uv||g.attributes.color)return
 const p=g.attributes.position,uv=g.attributes.uv,pp=[],tt=[]
 function slice(poly,{q,sign},extras){
  for(let i=0;i<q.length&&poly.length>2;i++){
   const [x,z]=q[i],[a,b]=q[(i+1)%q.length]
   const d=v=>sign*((a-x)*(v[2]-z)-(b-z)*(v[0]-x))
   const outside=[],inside=[]
   let src=poly.at(-1),s=d(src)
   for(const v of poly){
    const t=d(v)
    if((s<0)!==(t<0)){
     const m=src.map((x,k)=>lerp(x,v[k],s/(s-t)))
     inside.push(m);outside.push(m)
    }
    if(t<0)outside.push(v)
    else inside.push(v)
    src=v;s=t
   }
   if(outside.length>2)extras.push(outside)
   poly=inside
  }
 }
 const vertex=i=>[p.getX(i),p.getY(i),p.getZ(i),uv.getX(i),uv.getY(i)]
 const emit=([x,y,z,a,b])=>{pp.push(x,y,z);tt.push(a,b)}
 let start=0
 function pass(n){
  for(let i=start*3;i<n*3;i++)pp.push(p.array[i])
  for(let i=start*2;i<n*2;i++)tt.push(uv.array[i])
 }
 for(let i=0;i<p.count;i+=3){
  const x0=Math.min(p.getX(i),p.getX(i+1),p.getX(i+2)),x1=Math.max(p.getX(i),p.getX(i+1),p.getX(i+2))
  const z0=Math.min(p.getZ(i),p.getZ(i+1),p.getZ(i+2)),z1=Math.max(p.getZ(i),p.getZ(i+1),p.getZ(i+2))
  let parts
  for(const hole of branchCuts){
   if(x0>hole.x1||x1<hole.x0||z0>hole.z1||z1<hole.z0)continue
   const keep=[]
   for(const poly of parts||[[vertex(i),vertex(i+1),vertex(i+2)]])slice(poly,hole,keep)
   parts=keep
  }
  if(!parts)continue
  pass(i);start=i+3
  for(const poly of parts)for(let k=2;k<poly.length;k++){
   const a=poly[0],b=poly[k-1],c=poly[k]
   const cross=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).cross(new T.Vector3(c[0]-a[0],c[1]-a[1],c[2]-a[2]))
   if(cross.lengthSq()<1e-13)continue
   emit(a);emit(b);emit(c)
  }
 }
 if(!start)return
 pass(p.count)
 g.setAttribute('position',new T.Float32BufferAttribute(pp,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(tt,2))
 g.deleteAttribute('normal');g.computeVertexNormals();g.computeBoundingSphere()
}
queueMicrotask(()=>{
 // 차도 자체가 깔린 첫 아스팔트 묶음은 유지한다.
 for(const mesh of pavement.children.slice(1))if(mesh.isMesh)openBranches(mesh)
})

// 분기 끝단과 교통섬 옆 직진 차로는 경계에서 사선으로 잘린다.
// 교외 안암로 쪽 포장은 만들지 않는다.
function endOfGate(){
 const limit=u=>234.948-.0189*u
 const edge=u=>[u,limit(u)]
 const move=q=>q.map(p=>local(...p))
 const bed=[[-19.96,222.68],[20.12,222.68],edge(22.21),edge(-21.964)]
 cover(bed,'차도접합',0xb7c2c5,.079,.389)
 // 바깥 차도와 안쪽 차도가 갈라진다. 자동 보도가 그 사이로 이어져서는 안 된다.
 sideOpening([[10.844,223.46],[14.475,223.46],[22.256,234.643],[11.593,234.643]])
 sideOpening([[-14.081,223.43],[-10.421,223.43],[-10.36,235.302],[-21.55,235.302]])
 for(const side of pair){
  const east=side>0,[w,points,opts]=D.roads[east?12:15]
  const q=move(points)
  if(!east)q.reverse()
  const rim=(dh,len=0)=>{const p=follow(q,dh)
   const [a,b]=p,dx=a[0]-b[0],dz=a[1]-b[1]
   if(!len)return a
   return edge(a[0]+dx*(limit(a[0])-a[1])/(dz+.0189*dx))
  }
  // 경계 모서리에서 자동 원형 끝단을 넘겨 실제 진행 방향으로 잇는다.
  const l=-w/2,r=w/2
  const road=[rim(l),rim(l,1),rim(r,1),rim(r)]
  gardenPath(road,'차도접합',.099,0xbbc3c7,'#b2b2b0',.373)
  const front=side*w/2,outside=front+side*2.57
  const fare=[rim(front),rim(front,1),rim(outside,1),rim(outside)]
  gardenPath(fare,'방형',.211,0xf0f0ed,'#dedad2',.476)
  edging(fare.slice(0,2),.174,.229)
  // 섬 옆으로 난 직진 통로가 좌우 회전 차로와 합쳐진다.
  const branch=east?
   [[12.214,223.177],[15.339,224.728],[12.154,230.578],edge(8.88),edge(3.778),[7.893,229.183],[10.921,225.939]]:
   [[-10.766,223.931],[-14.616,225.793],[-14.034,229.514],edge(-10.645),edge(-6.06),[-7.856,230.311],[-9.716,227.735]]
  gardenPath(branch,'차도접합',.105,0xbbc3c6,'#b1b1b0',.436)
  const inside=rim(-front,1)
  const core=east?[[15.48,225.931],[12.498,230.467],edge(9.467),inside,rim(-front)]:[[-14.783,226.202],[-13.528,230.18],edge(-10.741),inside,rim(-front)]
  gardenPath(core,'화단',.139,0xc3ce98,'#b5bd88',.41)
  edging([...core,core[0]],.199,.249)
  paint(core[1],between(core[2],core[1],.071),.093,0xe7b049,.159)
  paint(core[0],core[4],.107,0xe7b049,.148)
  for(const a of [.377,.632,.833]){
   const p=between(between(core[1],core[4],.52),between(core[2],core[3],.5),a)
   low(...p,1.849,.702)
  }
 }
 gardenPath([[10.496,224.78],[7.693,228.419],edge(3.8),edge(-6.155),[-7.96,230.253],[-10.18,225.795],[-8.386,227.517],[-5.603,229.12],[-2.45,230.16],[.286,230.25],[3.13,229.84],[7.11,228.768]],'차도접합',.103,0xbac0c7,'#b2b3b2',.436)
}
// 경계석·인도 상부·점자블록을 같은 위치에서 내려 횡단 앞을 평탄하게 잇는다.
const curbCuts=[]
function dropAtCrossing(u,v,a,w,d){
 curbCuts.push({u,v,uv:laneLocal(u,v,a),h:w/2,r:d/2})
}
function crossingRatio(u,v){
 let f=0
 for(const p of curbCuts){
  if(Math.abs(p.u-u)>p.h+p.r+3||Math.abs(p.v-v)>p.h+p.r+3)continue
  const [a,b]=p.uv(u,v),t=Math.abs(a)-p.h
  const side=smooth((2.026-t)/1.595)
  const along=smooth((p.r+.783-Math.abs(b))/.877)
  f=Math.max(f,side*along)
 }
 return f
}
function lowerCurbs(){
 for(const obj of [...pavement.children,...model.children.filter(q=>['점자','방형','빗살벽돌'].includes(q.userData.포장))]){
  const pos=obj.geometry?.attributes?.position
  if(!pos||obj.geometry.index)continue
  let moved=false
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),z=pos.getZ(i),y=pos.getY(i)
   const [u,v]=local(x,z),f=crossingRatio(u,v)
   if(!f)continue
   const base=level(x,z),h=y-base
   if(h<.18||h>.269)continue
   pos.setY(i,y-f*(h-.149)*.86)
   moved=true
  }
  if(moved){pos.needsUpdate=true;obj.geometry.computeVertexNormals()}
 }
 const prev=stepHeight
 stepHeight=(x,z)=>{
  const floor=prev(x,z)
  const [u,v]=local(x,z),scale=crossingRatio(u,v)
  if(scale===0)return floor
  const base=level(x,z)
  if(floor>base+.31)return floor
  return lerp(floor,base+.153,scale)
 }
}
land.extra.push(endOfGate)
queueMicrotask(lowerCurbs)

// 차도·보도·도색을 지형 격자선과 대각선에서 자른다. 꼭짓점별 포장 두께와 무늬 좌표는 유지한다.
// 급경사에 평면을 걸쳐서 놓으면 중앙부가 잔디 아래로 들어가거나 턱이 공중에 뜬다.
queueMicrotask(()=>{
 const unit=D.size/GN,eps=.000021
 function clip(poly,axis,cut){
  const plus=[],minus=[]
  let a=poly[poly.length-1],v=a[axis]-cut
  for(const b of poly){
   const u=b[axis]-cut
   if(v>eps&&u< -eps||v< -eps&&u>eps){
    const t=v/(v-u)
    const c=a.map((x,j)=>x+t*(b[j]-x))
    minus.push(c);plus.push(c)
   }
   if(u<=eps)minus.push(b)
   if(u>=-eps)plus.push(b)
   a=b;v=u
  }
  return [minus,plus]
 }
 const onGrid=(tri,cell)=>{
  let list=[tri]
  for(let axis=0;axis<3;axis++){
   const min=Math.min(tri[0][axis],tri[1][axis],tri[2][axis]),max=Math.max(tri[0][axis],tri[1][axis],tri[2][axis])
   for(let line=Math.floor((min+eps)/cell)+1;line*cell<max-eps;line++){
    const cut=line*cell,next=[]
    for(const p of list){
     let lo=false,hi=false
     for(const q of p){lo=lo||q[axis]<cut-eps;hi=hi||q[axis]>cut+eps}
     if(lo&&hi)next.push(...clip(p,axis,cut))
     else next.push(p)
    }
    list=next
   }
  }
  return list
 }
 for(const m of pavement.children){
  if(!m.isMesh||m.geometry.index||!m.material.map||m.material===parkingSurface.mat)continue
  const geo=m.geometry,p=geo.attributes.position,uv=geo.attributes.uv
  if(!p||!uv||!p.count||Object.keys(geo.attributes).length!==3)continue
  const xyz=[],tex=[]
  const read=i=>{
   const x=p.getX(i),z=p.getZ(i)
   return [x,z,x+z,p.getY(i)-level(x,z),uv.getX(i),uv.getY(i)]
  }
  const write=([x,z,_,dy,u,v])=>{xyz.push(x,level(x,z)+dy,z);tex.push(u,v)}
  for(let i=0;i<p.count;i+=3){
   const tri=[read(i),read(i+1),read(i+2)]
   let pieces=onGrid(tri,unit)
   for(const poly of pieces)for(let j=2;j<poly.length;j++){
    write(poly[0]);write(poly[j-1]);write(poly[j])
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
  g.computeVertexNormals();g.computeBoundingSphere()
  m.geometry=g;geo.dispose()
 }
})

// 원래 생성된 인도의 실제 상부 삼각형을 밟게 한다. 굽이의 낮춘 턱과 각 변의 높이를 그대로 따른다.
// 전용 경사로 최하단에서는 개구부의 보행 높이가 우선하므로 이 절차는 그보다 앞서 실행한다.
queueMicrotask(()=>{
 const tiles=new Map()
 const slot=(x,z)=>Math.floor(x/3)*2048+Math.floor(z/3)
 for(const m of pavement.children){
  const p=m.geometry?.attributes?.position
  if(!m.isMesh||!p||m.geometry.index)continue
  for(let i=0;i<p.count;i+=3){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
   if(y-level(x,z)<.12)continue
   const q=p.getX(i+1),r=p.getZ(i+1),a=p.getX(i+2),b=p.getZ(i+2)
   const dx=q-x,dz=r-z,ex=a-x,ez=b-z,cross=dx*ez-dz*ex
   if(Math.abs(cross)<.00001)continue
   const t=[x,z,y,dx,dz,p.getY(i+1)-y,ex,ez,p.getY(i+2)-y,1/cross]
   for(let s=Math.floor(Math.min(x,q,a)/3);s<=Math.floor(Math.max(x,q,a)/3);s++){
    for(let k=Math.floor(Math.min(z,r,b)/3);k<=Math.floor(Math.max(z,r,b)/3);k++){
     const cell=s*2048+k
     if(!tiles.has(cell))tiles.set(cell,[])
     tiles.get(cell).push(t)
    }
   }
  }
 }
 const old=stepHeight
 stepHeight=(x,z)=>{
  let y=old(x,z)
  const list=tiles.get(slot(x,z))
  if(!list)return y
  for(const [u,v,h,dx,dz,dy,ex,ez,ey,f] of list){
   const s=((x-u)*ez-(z-v)*ex)*f
   if(s<0||s>1)continue
   const t=((z-v)*dx-(x-u)*dz)*f
   if(t<0||t>1-s)continue
   y=Math.max(y,h+s*dy+t*ey)
  }
  return y
 }
})

// 선큰과 주차 경사로가 노출되는 범위만 잘라낸다. 지표와 보행용 잔디가 같은 절단선을 쓴다.
const excavations=[]
function cutGround(outline,walk){
 const q=outline.map(([u,v])=>point(u,v))
 const xs=q.map(p=>p[0]),zs=q.map(p=>p[1])
 excavations.push({q,walk,x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs)})
 beds.push(q)
}
function cutField(mesh,openings){
 const g=mesh.geometry,old=g.index,pos=g.attributes.position
 if(!old||!pos||!openings.length)return
 const count=pos.count,extra=[],newFaces=[]
 const X=i=>i<count?pos.getX(i):extra[i-count][3]
 const Z=i=>i<count?pos.getZ(i):extra[i-count][4]
 function divide(a,b,t){
  if(t<1e-6)return a
  if(t>.999999)return b
  const k=count+extra.length
  extra.push([a,b,t,lerp(X(a),X(b),t),lerp(Z(a),Z(b),t)])
  return k
 }
 // 남은 지면을 평면 반공간으로 나눠 볼록한 개구부의 바깥 조각만 적층한다.
 function subtract(piece,q,result){
  let poly=piece
  const sign=Math.sign(q.reduce((s,[x,z],i)=>s+x*q[(i+1)%q.length][1]-z*q[(i+1)%q.length][0],0))
  for(let i=0;i<q.length&&poly.length>=3;i++){
   const [x,z]=q[i],[u,v]=q[(i+1)%q.length]
   const gap=j=>sign*((u-x)*(Z(j)-z)-(v-z)*(X(j)-x))
   const inner=[],outer=[]
   let a=poly.at(-1),m=gap(a)
   for(const b of poly){
    const n=gap(b)
    if((m<0)!==(n<0)){
     const c=divide(a,b,m/(m-n))
     inner.push(c);outer.push(c)
    }
    if(n<0)outer.push(b)
    else inner.push(b)
    a=b;m=n
   }
   if(outer.length>=3)result.push(outer)
   poly=inner
  }
 }
 // 격자 전체를 한 개구부마다 다시 자르지 않도록 영향을 받는 셀의 원래 면만 찾는다.
 const near=new Map(),cell=S/GN
 for(const hole of openings){
  const col=v=>Math.max(0,Math.min(GN-1,Math.floor((v+S/2)/cell)))
  for(let i=col(hole.x0);i<=col(hole.x1);i++)for(let j=col(hole.z0);j<=col(hole.z1);j++){
   const k=i+j*GN
   if(!near.has(k))near.set(k,[])
   near.get(k).push(hole)
  }
 }
 let start=0
 for(const k of [...near.keys()].sort((a,b)=>a-b)){
  const offset=k*6
  for(let i=start;i<offset;i++)newFaces.push(old.array[i])
  const list=near.get(k)
  for(let j=offset;j<offset+6;j+=3){
   let pieces=[[old.array[j],old.array[j+1],old.array[j+2]]]
   for(const {q} of list){
    const keep=[]
    for(const p of pieces)subtract(p,q,keep)
    pieces=keep
   }
   for(const p of pieces)for(let i=2;i<p.length;i++){
    const [a,b,c]=[p[0],p[i-1],p[i]]
    if(Math.abs((X(b)-X(a))*(Z(c)-Z(a))-(Z(b)-Z(a))*(X(c)-X(a)))>1e-7)newFaces.push(a,b,c)
   }
  }
  start=offset+6
 }
 for(let i=start;i<old.count;i++)newFaces.push(old.array[i])
 for(const name of Object.keys(g.attributes)){
  const attr=g.attributes[name],n=attr.itemSize
  const data=new Float32Array((count+extra.length)*n)
  data.set(attr.array)
  extra.forEach(([a,b,t],i)=>{
   for(let j=0;j<n;j++)data[(count+i)*n+j]=lerp(data[a*n+j],data[b*n+j],t)
  })
  g.setAttribute(name,new T.BufferAttribute(data,n))
 }
 g.setIndex(newFaces)
}
queueMicrotask(()=>{
 if(!excavations.length)return
 cutField(lawn,excavations)
 const field=pavement.walkOnly.children.find(m=>m.geometry?.attributes?.position?.count===(GN+1)**2&&m.geometry?.index?.count===GN*GN*6)
 if(!field)throw new Error('보행 지면을 찾지 못했습니다.')
 cutField(field,excavations)
 // 경사로와 계단 속은 기존 지표가 천장 쪽에 있어 전용 보행면을 그대로 사용한다.
 const openWalk=stepHeight
 stepHeight=(x,z)=>{
  for(const h of excavations){
   if(x<h.x0||x>h.x1||z<h.z0||z>h.z1||!inside(h.q,x,z))continue
   const y=h.walk(...local(x,z))
   if(Number.isFinite(y))return y
  }
  return openWalk(x,z)
 }
})

// 지하주차장 G1·G2. 차로와 접속부의 방향은 서로 반대다.
// 막힌 구역은 본관 기준 다각형으로 기록한다. 지하로 내려가는 길은 가운데가 항상 열려 있다.
const fixedBarriers=[]
function blockPolygon(q){
 const a=q.map(([u,v])=>point(u,v)),X=a.map(p=>p[0]),Z=a.map(p=>p[1])
 fixedBarriers.push({a,x0:Math.min(...X),x1:Math.max(...X),z0:Math.min(...Z),z1:Math.max(...Z)})
}
queueMicrotask(()=>{
 const isOpen=free
 free=(x,z)=>isOpen(x,z)&&!fixedBarriers.some(f=>x>=f.x0&&x<=f.x1&&z>=f.z0&&z<=f.z1&&inside(f.a,x,z))
})
// 서로 다른 안내판을 한 장의 캔버스에 모은다. 화살표와 글씨는 사진에서 읽힌 것만 적는다.
const boardData=[],boardW=2048,boardH=2048
let boardX=0,boardY=0,rowH=0,boardCanvas
function board(u,v,y,r,w,h,dw,dh,draw){
 if(!boardCanvas)boardCanvas=surface(boardW,boardH)
 const c=boardCanvas
 if(boardX+dw+4>boardW){boardX=0;boardY+=rowH;rowH=0}
 if(dw+4>boardW||dh+4>boardH)throw Error('표지 한 장의 그림 크기를 초과했습니다.')
 if(boardY+dh+4>boardH){
  boardFinish()
  boardX=boardY=rowH=0;boardCanvas=null
  return board(u,v,y,r,w,h,dw,dh,draw)
 }
 const x=boardX+2,z=boardY+2
 c.save();c.beginPath();c.rect(x,z,dw,dh);c.clip()
 c.translate(x,z)
 c.textBaseline='middle';c.textAlign='center'
 draw(c,dw,dh)
 c.restore();boardX+=dw+4;rowH=Math.max(dh+4,rowH)
 const at=rotate(u,v,r)
 for(const [a,b] of [[0,0],[0,1],[1,0],[1,0],[0,1],[1,1]]){
  boardData.push([...xyz(...at((a-.5)*w,0),y+(.5-b)*h),(x+a*dw)/boardW,1-(z+b*dh)/boardH])
 }
}
function boardFinish(){
 if(!boardData.length)return
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(boardData.flatMap(t=>t.slice(0,3)),3))
 g.setAttribute('uv',new T.Float32BufferAttribute(boardData.flatMap(t=>t.slice(3)),2))
 g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshStandardMaterial({map:texture(boardCanvas),roughness:.75,alphaTest:.58}))
 m.receiveShadow=true;model.add(m)
 boardData.length=0
}
function letters(c,word,x,y,size,color='#f7f5e9',wide=1,weight=750){
 const n=Array.from(word).reduce((s,k)=>s+(k===' '?.32:k==='.'||k==='|'?.245:/[Iil]/.test(k)?.281:k==='m'?.953:/[A-Z0-9]/.test(k)?.787:/[obe]/.test(k)?.672:1),0)
 roadType(c,word,x,y,size,color,size*wide*n,weight<700?8.2:11.46)
}
function parkingPlate(entry){
 return (c,w,h)=>{
  const rust=entry?'#783441':'#632c34',white='#faf7f1'
  c.fillStyle=rust;c.fillRect(0,0,w,h)
  c.fillStyle=white
  c.beginPath()
  for(const [x,y] of [[.406,0],[.594,0],[.674,1],[.326,1]])c.lineTo(w*x,h*y)
  c.closePath();c.fill()
  for(const side of pair){
   const dot=(x,y)=>w*(.5+side*(x+.08*y))
   for(let j=0;j<3;j++){
    const x=.103+j*.018
    c.beginPath();c.lineTo(dot(x,0),0);c.lineTo(dot(x+.009,0),0);c.lineTo(dot(x+.009,1),h);c.lineTo(dot(x,1),h);c.closePath();c.fill()
   }
   const a=w*(.5+side*.355)
   letters(c,entry?'높이제한 2.3m':'나오는곳 | 진입금지',a,h*.252,h*.175,white,1.019,600)
   letters(c,entry?'IN':'OUT',a-side*w*.019,h*.688,h*.528,white,1.04)
   const cx=a+side*w*(entry?.042:.064),cy=h*.667
   c.lineWidth=h*.047;c.strokeStyle=white
   c.beginPath()
   if(entry){
    c.moveTo(cx,cy-h*.208);c.lineTo(cx,cy+h*.171)
    c.moveTo(cx-h*.155,cy+h*.019);c.lineTo(cx,cy+h*.178);c.lineTo(cx+h*.155,cy+h*.019)
   }else{
    c.arc(cx,cy,h*.193,0,Math.PI*2);c.moveTo(cx-h*.18,cy);c.lineTo(cx+h*.18,cy)
   }
   c.stroke()
  }
  letters(c,entry?'입구':'출구',w*.5,h*.411,h*.454,rust,1.13)
  letters(c,entry?'ENTRANCE':'EXIT',w*.5,h*.818,h*.196,rust,1,650)
 }
}
function rampGate(start,half,entry,base){
 const {x,z,r}=start,p=rotate(x,z,r)
 const tube=0xbdb5a8,metal=0x636367,yellow=0xe9b839
 const h=entry?3.179:3.122
 const width=2*half-.144
 for(const side of pair){
  const a=side*(width/2+.035)
  put(...p(a,.091),base-.098,.119,h+.72,.119,tube,0,pole)
  put(...p(a,.091),base-.078,.207,.303,.203,metal,r)
  obstacles(...p(a,.091),.154)
 }
 put(...p(0,.114),base+h,width,.617,.143,0x6b3439,r)
 for(const t of [0,.607])put(...p(0,.106),base+h+t,width,.037,.193,tube,r)
 board(...p(0,.031),base+h+.315,r+Math.PI,width,.576,1472,128,parkingPlate(entry))
 // 횡단 보도에서 보면 출구 쪽만 긴 황색 경고판이다.
 for(const k of entry?pair:[0]){
  const a=k*(width*.232),w=width*(entry?.423:.513),b=entry?2.312:2.426
  for(const side of pair){
   const t=a+w*.387*side
   put(...p(t,.136),base+b,.013,h-b,.013,metal,0,pole)
  }
  const count=entry?25:21
  for(let i=0;i<count;i++){
   const xx=a+w*((i+.5)/count-.5)
   const dark=i%2===1&&(entry||i<5||i>count-6)
   put(...p(xx,.135),base+b,w/count+.002,entry?.055:.169,.067,dark?0x393937:yellow,r)
  }
 }
 if(entry){
  const s=half+.867
  put(...p(s,-.768),base-.08,.088,2.542,.084,0xc9522d,0,pole)
  put(...p(s,-.768),base+1.59,.439,.424,.107,0xc6502d,r,ball)
  put(...p(s,-.843),base+1.596,.408,.406,.106,0xb2b9b6,r,ball)
  put(...p(s,-.785),base+.758,.609,.767,.088,0x484449,r)
  board(...p(s,-.838),base+1.127,r+Math.PI,.593,.673,139,154,(c,w,h)=>{
   c.strokeStyle='#e9e9e8';c.lineWidth=6;c.beginPath();c.arc(w/2,h/2,55,0,Math.PI*2);c.stroke()
   letters(c,'P',w/2,h/2,80)
  })
  obstacles(...p(s,-.758),.167)
 }
}
// 지상의 차로·횡단·양측 보도를 접속시킨 뒤 회전하는 단면으로 바닥을 내린다.
function rampStations(entry){
 const x=entry?127.913:-116.871,z=entry?196.51:196.653,r=entry?-.032:.139
 const len=entry?5.1:5.427,R=entry?10.131:11.148,s=entry?-1:1
 const [u,v]=rotate(x,z,r)(0,len)
 const tmax=entry?1.737:1.551,arc=R*tmax,tail=entry?4.673:3.95
 const last=len+arc+tail,ps=[]
 // 앞쪽 5m에서 완만하게 내려가고 회전 후 수관과 지표가 겹치는 시야 끝에서 마친다.
 const sample=t=>{
  const angle=r+s*Math.min(tmax,Math.max(0,t-len)/R),end=Math.max(0,t-len-arc)
  if(t<len)return {x:x+Math.sin(r)*t,z:z+Math.cos(r)*t,r,t}
  return {x:u+s*R*(Math.cos(r)-Math.cos(angle))+Math.sin(angle)*end,z:v+s*R*(Math.sin(angle)-Math.sin(r))+Math.cos(angle)*end,r:angle,t}
 }
 for(let j=0;j<5;j++)ps.push(sample(j*len/5))
 for(let j=0;j<=15;j++)ps.push(sample(len+j*arc/15))
 for(let j=1;j<=4;j++)ps.push(sample(len+arc+j*tail/4))
 return {ps,last,sample}
}
function rampJunction(entry,head,half){
 const x=head.x,z=head.z,a=head.r,p=rotate(x,z,a)
 const side=entry?1:-1,mid=entry?189.45:189.6,edge=mid+D.roads[entry?13:14][0]/2
 const lo=x-half,hi=x+half
 // 언덕 쪽 보도는 교차부를 가로질러 도로 안으로 들어가지 않도록 연석까지 끊는다.
 const end=entry?x+half+1.38:x-half-1.28
 sideOpening([[lo-2.568,edge-.286],[hi+2.561,edge-.286],[hi+2.319,z+1.39],[lo-2.273,z+1.39]])
 const joint=[p(-half,0),p(half,0),[hi+2.792,edge+.22],[hi+1.36,edge-.082],[hi+.973,mid-1.318],[lo-.768,mid-1.274],[lo-1.68,edge],[lo-2.939,edge+.15]]
 gardenPath(joint,'차도접합',.102,0xb9bfc1,'#b7b6b0',.337)
 const whole=entry?[[x-.12,mid-3.43],[end,mid-3.43],[end,edge-.017],[x-.15,edge-.017]]:
  [[x+.09,mid-3.71],[end,mid-3.71],[end,edge-.017],[x+.12,edge-.017]]
 gardenPath(whole,'차도접합',.107,0xb2b6bf,'#b7b6b0',.392)
 const walkTop=entry?mid-3.43:mid-3.71
 gardenPath([[x-side*.672,walkTop],[end,walkTop],[end,walkTop-(entry?3.21:2.39)],[x-side*.642,walkTop-(entry?3.21:2.39)]],entry?'적벽돌':'방형',.209,0xffffff)
 edging([[x,walkTop],[end,walkTop]],.153,.231)
 for(const dir of pair){
  const corner=[p(dir*half,-.027),p(dir*(half+.267),-1.621),[x+dir*(half+1.164),edge+.621],[x+dir*(half+2.796),edge+.042]]
  const q=corner.concat([[x+dir*(half+3.15),edge+2.892],p(dir*(half+3.04),.092)])
  // 교차부 바깥 면은 기존 인도와 같은 망으로 이어지며 중앙은 차도 접속부로 측정한다.
  gardenPath(q,entry?'접속보도 적색':'접속보도 회색',.199,0xf5f0e9,entry?'#c3b0a1':'#e6dfd7',.552)
  edging(corner,.148,.189)
 }
 const r=entry?.001:.055
 const q=rotate(entry?127.948:-116.972,z-1.92,r)
 const w=entry?7.013:7.185,depth=3.191
 dropAtCrossing(...q(0,0),r,w,depth)
 if(!entry){
  cover([p(-half+.036,.028),p(half-.01,.017),[x+half+.79,edge-.053],[x-half-1.291,edge-.053]],'적색포장',0xffffff,.134,.321,false)
  for(const i of pair)cover([q(i*2.835,-1.005),q(i*3.27,-.112),q(i*2.4,-.117)],'선',0xede9db,.152,.29,false)
 }
 for(let j=-3;j<=3;j++)pave(...q(j*.902,0),.467,entry?2.876:2.63,'선',0xefece3,.161,r,.25,false)
 for(const i of pair){
  const a=q(i*(half+.869),.19)
  dotTile(...a,r+Math.PI/2,2.467,.231)
  dotTile(...q(i*(half+1.862),-.228),r,2.153,.236)
 }
 // 세 방향 이음. 양측 안전 울타리 끝은 횡단을 벗어나도록 놓는다.
 if(entry){
  const q=rotate(x+side*(half+.898),mid-2.058,-Math.PI/2)
  paint(q(-1.44,-.081),q(1.47,-.081),.253,0xe6e5d8,.126)
 }
}
function rampSection(entry){
 const {ps,last}=rampStations(entry),head=ps[0],half=entry?3.746:3.527
 const base=ground(head.x,head.z)+.113
 rampJunction(entry,head,half)
 rampGate(head,half,entry,base)
 const {wall,finish}=atelier({y0:0})
 const yellow=0xdaaa34,dark=0x2d3132
 const depth=t=>t*.026+(entry?.113:.109)*(t<6?t*t/12:t-3)
 const pos=(p,d)=>[p.x+d*Math.cos(p.r),p.z-d*Math.sin(p.r)]
 const along=(p,u,v)=>(u-p.x)*Math.sin(p.r)+(v-p.z)*Math.cos(p.r)
 const cross=(p,u,v)=>(u-p.x)*Math.cos(p.r)-(v-p.z)*Math.sin(p.r)
 const grade=(p,d)=>base-depth(p.t)+d*(entry?.017:-.012)*(1-smooth(p.t/8))
 const sequence={}
 const high=(p,d)=>{
  const [x,z]=pos(p,d),s=p.t
  const h=entry?.973:d>0?.445+.637*smooth((s-3.577)/.271):.282+.853*smooth((s-4.956)/4.58)
  return Math.max(base+h,ground(x,z)+.094)-.07*smooth((s-12)/8)
 }
 for(let i=1;i<ps.length;i++){
  const a=ps[i-1],b=ps[i]
  const rise=(u,v)=>{
   const l=along(a,u,v),m=along(b,u,v),s=Math.min(1,Math.max(0,l/(l-m)))
   return lerp(grade(a,cross(a,u,v)),grade(b,cross(b,u,v)),s)
  }
  const region=(l,h)=>[pos(a,l),pos(a,h),pos(b,h),pos(b,l)]
  const section=region(-half,half)
  cutGround(section,rise)
  cover(region(-half-.054,half+.054),'포장',i<=5?0xe4dcca:0xa9abae,rise,.573)
  mapped(section,'#b2aeaa')
  if(i<=5){
   // 첫 구간 노면의 간격이 있는 미끄럼 방지 홈과 좌우 바퀴 자국
   for(let j=-3;j<=3;j++)for(let n=0;n<5;n++){
    const d=j*.924,t=(n+.5)/5
    const p=f=>{const pt=between(pos(a,d+f),pos(b,d+f),t);return [...pt,rise(...pt)+.011]}
    stick(p(-.307),p(.307),.017,0x746e63,.029)
   }
  }
  if(i===1||i===6){
   const pt=d=>[...pos(a,d),grade(a,d)+.01]
   stick(pt(-half+.19),pt(half-.19),.025,0x554e43,.157)
   for(let j=-38;j<=38;j++){
    const p=pos(a,j*.085)
    put(...p,rise(...p)+.018,.042,.016,.156,0x918d82,a.r)
   }
  }
  for(const side of pair){
   const d=side*half,inset=d-side*.139
   const P=pos(a,d),Q=pos(b,d),L=Math.hypot(P[0]-Q[0],P[1]-Q[1]),angle=-Math.atan2(Q[1]-P[1],Q[0]-P[0])
   const y=grade(a,d),Y=grade(b,d),top=high(a,d),end=high(b,d)
   const center=between(P,Q,.5)
   const f=wall(...center,angle,L,Math.min(y,Y)-.201,Math.max(top,end),0xccc8c1)
   f.face([[-L/2,y-.19],[L/2,Y-.19],[L/2,end],[-L/2,top]],0,i%2===1?0xd0ccc4:0xcbc8c1)
   const out=d+side*.169
   const u=pos(a,out),v=pos(b,out)
   const ha=ground(...u)-.396,hb=ground(...v)-.396
   const face=wall(...between(u,v,.5),angle,L+.1,Math.min(ha,hb),Math.max(top,end),0xbdb9af)
   face.face([[-L/2-.037,ha],[L/2+.037,hb],[L/2+.037,end],[-L/2-.037,top]],0,0xbbb8b1)
   stick([...pos(a,d+side*.083),top],[...pos(b,d+side*.083),end],.104,0xb5b1a8,.298)
   put(...pos(a,d-side*.007),y,.022,top-y,.027,0x8d8981,a.r)
   if(i===1||!entry&&i===4&&side===1)put(...pos(a,d+side*.079),y-.029,.204,top-y+.044,.134,0xcac7be,a.r)
   // 경계석은 노면과 같은 기울기로 내려간다. 출구에는 방호관이 추가된다.
   const n=Math.max(1,Math.round(L/.557))
   if(i===1)sequence[side]=0
   for(let j=0;j<n;j++){
    const at=t=>[...between(pos(a,inset),pos(b,inset),t),lerp(y,Y,t)+.084]
    stick(at(j/n),at((j+1)/n),.213,sequence[side]++%2?dark:yellow,.303)
   }
   if(!entry&&a.t>4.1){
    const l=side*(half-.352)
    if(i%2===0){
     const x=pos(a,l),z=pos(b,l),mid=between(x,z,.46)
     const h=rise(...mid)+.387
     for(const p of [x,z])put(...p,rise(...p)-.042,.089,h-rise(...p)+.036,.089,dark,0,pole)
     for(let j=0;j<5;j++)shaft([...between(x,z,j/5),h],[...between(x,z,(j+1)/5),h],.094,j%2?yellow:dark)
    }
   }
   blockPolygon(region(side*(half-.259),side*(half+.197)))
  }
 }
 const p=ps.at(-1)
 // 시야 끝단에서 지표의 단면만 잇는다. 지하 주차층 내부는 만들지 않는다.
 const get=d=>ground(...pos(p,d))
 const ceil=Math.min(get(-half),get(0),get(half))
 const soffit=Math.max(grade(p,0)+2.47,ceil-.337)
 const top=ps.at(-3)
 const open=rotate(p.x,p.z,p.r)
 cover([pos(top,half),pos(top,-half),pos(p,-half),pos(p,half)],'덮개하부',0x817d75,()=>soffit,.721)
 const lip=last-top.t
 put(...open(0,-lip*.5+.025),soffit,2*half+.263,Math.max(.115,Math.max(get(-half),get(0),get(half))+.056-soffit),lip+.14,0x99978b,p.r)
 // 절단 단면 너머로 반대편 하늘이 비치지 않도록 지표 밑 그늘을 둥글게 잇는다.
 // 이 부분은 화면에서 가려진 경계 처리이며 통행할 수 있는 지하층을 만들지 않는다.
 const end=grade(p,0),tunnelEdge=(s,h)=>{
  const t=Math.max(0,Math.min(1,s/3.32))
  return [s,Math.min(soffit-.003,lerp(end-.065-.077*s,soffit,h)),t]
 }
 const P=[],C=[]
 const sample=(a,b,s,f)=>{
  const [t,y,shadow]=tunnelEdge(s,b)
  const xy=open(a,t),soil=new T.Color(f)
  const fade=.85*(.028+.972*(1-shadow)**3)
  P.push(...xyz(...xy,y))
  C.push(soil.r*fade,soil.g*fade,soil.b*fade)
 }
 const w=half+.016
 for(let j=0;j<11;j++){
  const a=j*.283-.038,b=a+.283
  for(const [x,y,l,n,tint] of [[-w,0,w,0,0x777575],[-w,1,w,1,0x5c5d5f],[-w,0,-w,1,0xafa89f],[w,0,w,1,0xafa89f]]){
   for(const [u,h,k] of [[x,y,a],[l,n,a],[l,n,b],[l,n,b],[x,y,b],[x,y,a]])sample(u,h,k,tint)
  }
 }
 // 지표 아래 오목한 그늘로 소실시킨다. 포장이나 문틀에 검은 면을 덧붙이지 않는다.
 for(let j=0;j<23;j++){
  const stop=x=>[w*Math.cos(x*Math.PI/23),3.04+Math.sin(x*Math.PI/23)*1.904]
  for(const [n,h] of [[j,0],[j,1],[j+1,1],[j,0],[j+1,0],[j+1,1]]){
   const [x,s]=stop(n)
   sample(x,h,s,h?0x454950:0x6a645b)
  }
  for(const h of [0,1])for(const [x,s] of [[0,3.018],stop(j),stop(j+1)])sample(x,h,s,0x565755)
 }
 const shell=new T.BufferGeometry()
 shell.setAttribute('position',new T.Float32BufferAttribute(P,3))
 shell.setAttribute('color',new T.Float32BufferAttribute(C,3))
 shell.computeVertexNormals()
 const shade=new T.Mesh(shell,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:1}))
 shade.receiveShadow=true;model.add(shade)
 blockPolygon([open(-half,-.091),open(half,-.091),open(half,.073),open(-half,.073)])
 finish()
}
land.extra.push(()=>{rampSection(true);rampSection(false)})

// 안암로 쪽 수림에서 경사로로 이어지는 전정수 행과 시설. 통행하는 입구와 떨어진 곳에만 심는다.
function throatWoods(entry){
 const {ps,sample,last}=rampStations(entry),half=entry?3.746:3.527
 const pos=(t,d)=>{
  const p=sample(t)
  return rotate(p.x,p.z,p.r)(d,0)
 }
 // 굽이 내측의 낮은 생울타리는 주차장 벽 위를 따라간다.
 const inSide=entry?-1:1
 const n=entry?16:14
 for(let i=0;i<n;i++){
  const d=entry?-.033:3.464
  const p=pos(d+i*.888,(half+1.033)*inSide)
  low(...p,1.835+noise(i,d)*.474,1.331+noise(i,half)*.359)
 }
 for(const [t,gap,h,w,kind] of entry?[
  [2.91,-7.275,9.12,6.48,0],[6.21,-9.49,11.92,7.09,1],
  [3.27,7.12,13.157,7.99,1],[6.67,11.126,10.62,6.74,0],
  [8.263,5.975,11.64,8.37,1],[11.982,9.173,15.557,8.973,1],
  [14.275,6.817,10.039,7.88,0],[16.717,11.171,12.412,7.342,0],
  [19.488,7.718,12.359,9.17,1],[23.761,10.357,13.58,8.032,0],
  [26.994,6.13,10.645,6.971,1],[28.772,-7.078,14.942,8.97,0]
 ]:[
  [3.961,8.879,11.36,7.44,1],[7.894,9.071,12.11,7.943,0],
  [1.917,15.139,11.928,7.25,1],
  // 출차로 바깥쪽 수목은 코트 뒤 보도와 수변을 함께 보고 배치한다.
  [27.887,7.844,12.495,8.68,1]
 ]){
  const p=pos(t,gap)
  if(kind)pruned(...p,h,w,ground(...p),true)
  else shadeTree(...p,h,w,'wide',ground(...p),0xb5c487)
  for(let i=0;i<4;i++)low(p[0]+Math.sin(1.57*i)*1.419,p[1]+Math.cos(1.57*i)*1.317,1.74+noise(h,i),1.292+noise(t,i)*.724)
 }
 // 옹벽 뒤 좁은 띠에는 낮은 수풀과 금속 난간을 붙인다.
 let prev
 for(let i=0;i<=18;i++){
  const t=entry?2.784+i*1.27:7.331+i*1.036
  const p=pos(t,-inSide*(half+.54)),h=ground(...p)+1.147
  if(!entry&&t<16.27){
   put(...p,h-1.216,.068,1.483,.069,0x525852,0,pole)
   if(prev)for(const f of [.004,.197])shaft([...prev.p,prev.h+f],[...p,h+f],.055,0x5b6258)
   prev={p,h}
  }
  if(entry||t>11&&!inTrail(...pos(t,-inSide*(half+1.487)),.987))low(...pos(t,-inSide*(half+1.487)),1.74,1.493+noise(i,half)*.313)
 }
 const edge=ps.at(-1),a=rotate(edge.x,edge.z,edge.r)
 for(let i=-3;i<=3;i++){
  const p=a(i*1.318,.829+noise(i,11)*.282)
  low(...p,2.284,1.698+noise(i,16))
 }
 for(const [x,z] of [[-2.132,4.995],[1.638,4.19],[4.685,2.864]]){
  const p=a(x,z)
  if(inTrail(...p,1.16))continue
  shadeTree(...p,9.759+noise(x,z)*5,6.315+noise(z,x)*2.48,'round',ground(...p),0x86a970)
 }
}
function gateHouse(u,v,r,width,depth,base,style){
 const pos=rotate(u,v,r),chrome=style===2?0x403e3b:0x504c47
 const w=width/2,d=depth/2
 const plate=(a,b,s,x,h,z,col)=>put(...pos(a,b),base+s,x,h,z,col,r)
 const glass=style===2?0x517777:style===1?0x30484b:0x364043
 plate(0,0,-.082,width+.13,.113,depth+.123,0x848077)
 plate(0,0,.023,width-.054,style===2?.328:.715,depth-.03,style===2?0x45514f:0x595650)
 const {wall,finish}=atelier({y0:base})
 for(let i=0;i<4;i++){
  const turn=r+i*Math.PI/2
  const L=i%2?depth:width
  const center=rotate(u,v,turn)(0,i%2?w:d)
  const face=wall(...center,turn,L,0,2.337,glass)
  const lo=style===2?.146:.71
  face.face([[-L/2,lo],[L/2,lo],[L/2,2.221],[-L/2,2.221]],-.041,glass,'glass')
  for(const h of [lo,2.191])face.box(0,-.012,h,L,.069,.067,chrome)
  for(const t of pair)face.box(t*(L/2-.019),-.013,.024,.048,2.26,.066,chrome)
  if(i%2===1||style!==2){
   face.box(0,-.024,lo,.033,2.197-lo,.057,chrome)
   face.box(0,-.005,1.842,L,.044,.043,chrome)
  }
  if(i===0&&style===2)face.box(.383,.052,1.171,.022,.474,.041,0xb4bcb8)
 }
 finish()
 plate(0,0,2.199,width+.07,.171,depth+.075,chrome)
 const R=w+.132,sag=style===2?.257:.171
 // 유리 곡면 차양을 짧은 가로 지붕판으로 나눈다.
 const loc=(i,t)=>{
  const s=i/6
  return [...pos(R*s,t),base+2.363+sag*(1-s*s)]
 }
 for(let i=-6;i<6;i++){
  const clr=style===2?0x545451:style===0?0x397998:0x486f69
  stick(loc(i,0),loc(i+1,0),.049,clr,depth+.448)
  for(const t of [-d-.204,0,d+.204])stick(loc(i,t),loc(i+1,t),.073,0x525a59,.057)
 }
 for(const sign of pair)plate(sign*R,0,2.322,.052,.096,depth+.472,0x373e3c)
 plate(0,d+.046,2.074,.166,.096,.087,0xfdf5d8)
 blockPolygon(quad(u,v,width+.041,depth+.041,r))
}
function controlBarrier(x,z,r,open,base,side){
 const p=rotate(x,z,r),ivory=0xe0ddcf,ink=0x54493d
 put(x,z,base-.071,.372,1.128,.423,ivory,r)
 put(x,z,base+1.045,.393,.101,.431,0xf3f2ea,r)
 put(...p(.041,.221),base+.916,.211,.078,.012,0x33443c,r)
 put(...p(0,.231),base+.203,.093,.347,.075,ink,r)
 const tip=open?[...p(side*(open===2?1.843:.216),0),base+(open===2?2.931:3.544)]:[...p(2.723*side,0),base+.893]
 const start=[...p(0,0),base+.893]
 stick(start,tip,.085,0xe7e4db,.063)
 for(let j=0;j<6;j++)stick(between(start,tip,(j+.31)/6),between(start,tip,(j+.69)/6),.086,0xb4463f,.067)
 obstacles(x,z,.233)
}
function parkingHouses(){
 // 서쪽 출구 부스는 회색 보도에, 입차 부스는 나무 사이 차로 양옆에 붙는다.
 gateHouse(-121.244,197.605,Math.PI+.038,1.288,1.624,ground(-121.244,197.605)+.183,2)
 const p=rotate(-52.976,189.915,-1.603)
 const islandY=ground(...p(0,0))+.241
 // 출구 쪽 과금 장치와 두 차로 사이 명암 교대 안전섬
 const island=[[-.327,-4.63],[.327,-4.63],[.647,-4.37],[.683,-3.761],[.683,3.73],[.512,4.31],[.187,4.536],[-.202,4.536],[-.544,4.323],[-.683,3.735],[-.683,-3.93],[-.533,-4.398]].map(q=>p(...q))
 cover(island,'선',0xe3b241,()=>islandY,.656)
 mapped(island,'#d5ab49')
 blockPolygon(island)
 for(let j=-8;j<=8;j++){
  const t=j*.491
  const w=Math.abs(j)===8?1.012:1.346
  put(...p(0,t),islandY-.396,w,.429,.49,j%2===0?0x383633:0xebb738,-1.603)
 }
 for(const s of pair)put(...p(0,s*4.086),islandY-.333,.937,.328,.916,0xe9b43e,0,pole)
 gateHouse(...p(0,.1),1.538,1.206,2.427,islandY+.028,0)
 controlBarrier(...p(-.407,2.155),1.538,false,islandY,1)
 controlBarrier(...p(.411,-1.937),1.538,2,islandY,-1)
 const hood=rotate(...p(0,.063),1.538)
 const top=islandY+2.622
 const roof=(x,d)=>[...hood(x,d),top+.494-.116*x*x]
 for(let i=-9;i<9;i++){
  const s=i*.174
  stick(roof(s,0),roof(s+.175,0),.037,0x427898,3.523)
  for(const t of [-1.722,-.642,.519,1.725])stick(roof(s,t),roof(s+.175,t),.068,0x385257,.047)
 }
 for(const t of [-1.04,1.04])for(const a of pair){
  shaft([...hood(a*.491,t),top-.486],roof(a*.491,t),.07,0x455353)
  shaft([...hood(a*.491,t),top-.146],roof(a*1.47,t),.051,0x465154)
 }
 for(const end of pair)board(...hood(0,1.795*end),islandY+2.517,1.538+(end>0?0:Math.PI),1.168,1.411,384,468,(c,w,h)=>{
  c.fillStyle='#841935';c.fillRect(0,0,w,142)
  c.fillStyle='#f3f0e9';c.beginPath();c.moveTo(0,132);c.lineTo(w,132);c.bezierCurveTo(w,322,343,405,192,464);c.bezierCurveTo(38,407,0,330,0,132);c.fill()
  roadType(c,'KOREA',192,51,65,'#fdf9f3',342,9.5);roadType(c,'UNIVERSITY',192,108,25,'#fdf9f3',338,8.8)
  c.fillStyle='#841935'
  for(const path of ['M63 293L116 219L99 173L136 179L148 209L236 166L300 182L252 190L291 213L235 204L270 237L215 220L190 244L218 266L188 264L199 284L166 275L126 305L153 261L93 301L133 249Z','M167 199L189 159L230 158L203 184Z','M124 303L186 282L207 300L170 313L197 328L130 323L149 311Z','M273 235L332 267L278 264L310 310L261 279L285 335L250 314L234 353L225 280L243 296Z','M208 307L217 322L205 361L173 374L161 360L191 357Z','M152 334L178 335L158 355Z'])c.fill(new Path2D(path))
 })
 // 입차는 정문 전용 차선과 소나무 쪽 역주행 방지 표지의 방향이 다르다.
 const pay=rotate(56.936,189.402,.013)
 gateHouse(...pay(-.318,-3.767),-Math.PI/2+.013,1.119,1.454,ground(...pay(-.318,-3.767))+.238,1)
 // 두 가늘고 긴 정지 섬과 보호쇠. 횡단선 중심은 비워 둔다.
 for(const a of [0,-3.224]){
  const t=pay(a?-1.437:1.272,a)
  controlBarrier(...t,-Math.PI/2+.013,true,ground(...t)+.203,a?1:-1)
  for(let j=-4;j<=4;j++){
   const k=pay(j*.574,a)
   place(...k,.087,.573,.122,.458,j%2?0xe7ad29:0x353536,.013)
  }
  blockPolygon(quad(...pay(0,a),5.153,.462,.013))
  for(const s of pair){
   const q=pay(s*2.205,a),h=ground(...q)+.147
   for(const k of pair)put(...pay(s*2.205+k*.244,a),h,.049,.36,.049,0x706952,0,pole)
   put(...q,h+.348,.54,.048,.046,0x77786f,.013)
  }
 }
 // 차로 앞에서만 보이는 진입금지 표지와 검정·노란 지주
 const at=pay(1.907,.041),y=ground(...at)+.183
 put(...at,y,.062,1.807,.076,0x48463a,.013)
 for(let j=0;j<7;j++)put(...at,y+.134+j*.164,.075,.085,.084,0xecb043)
 put(...at,y+1.303,.763,.968,.085,0x632e34,Math.PI/2+.013)
 board(...rotate(...at,Math.PI/2+.013)(0,.051),y+1.789,Math.PI/2+.013,.726,.939,172,224,(c,w,h)=>{
  c.fillStyle='#ebe9e0';c.fillRect(0,0,w,h)
  c.strokeStyle='#ad3028';c.lineWidth=15;c.beginPath();c.arc(w*.5,h*.39,53,0,Math.PI*2);c.stroke()
  c.fillStyle='#aa3732';c.fillRect(41,81,90,13)
  letters(c,'진입금지',w/2,h*.82,31,'#3c3935')
 })
 obstacles(...at,.133)
}
land.extra.push(()=>{throatWoods(false);throatWoods(true);parkingHouses()})

// 정문 안쪽 동서 차도는 중앙 대기열, 신호가 없는 횡단, 주차장 쪽으로 꺾이는 화살표가 서로 다르다.
function rubberPost(u,v){
 const y=ground(u,v)+.099
 put(u,v,y-.027,.165,.067,.166,0xb4472d,0,pole)
 put(u,v,y+.026,.083,.732,.083,0xd6452a,0,pole)
 for(const f of [.412,.515,.636])put(u,v,y+f,.086,.046,.086,0xedead5,0,pole)
}
function slowBump(u,v,r){
 // 주차 정산 전에 한 차로씩 걸린 짧은 조립식 요철이다.
 const p=rotate(u,v,r),to=laneLocal(u,v,r)
 const curve=t=>.073*Math.max(0,1-(t/.307)**2)
 for(let j=-3;j<=3;j++){
  for(let i=0;i<6;i++){
   const a=(i-3)*.102,b=a+.102
   const at=t=>{const pt=p(j*.387,t);return [...pt,ground(...pt)+.11+curve(t)]}
   stick(at(a),at(b),.037,j%2===0?0x272829:0xeab936,.389)
  }
  for(const z of [-.209,.209])place(...p(j*.387,z),.16,.034,.019,.034,0xb0a993,0,pole)
 }
 walkArea(quad(u,v,2.737,.618,r),(x,z)=>ground(x,z)+.129+curve(to(x,z)[1]))
}
function medianBox(u,v,w,h){
 const y=ground(u,v)+.115
 put(u,v,y-.053,w*1.132,.526,w*.938,0x895336)
 put(u,v,y+.474,w*1.083,.031,w*.88,0x483f32)
 for(const s of pair){
  for(let i=-3;i<=3;i++)put(u+w*.154*i,v+w*.48*s,y,w*.14,.48,.053,i%2?0x9a6843:0x845436)
  put(u+s*w*.56,v,y,.05,.472,w*.963,0x8c6246)
 }
 for(let j=-1;j<2;j++)tuft(u+.103*j,v+.063*j,y+.368,w*(j===0?1.376:1.18),h*(j===0?1:.84),w*1.242,j===0?0x94a85e:0x99bd62)
 blockPolygon(quad(u,v,w*1.146,w*.991))
}
function laneLegend(u,v,r,chars,gap=1.674){
 const p=rotate(u,v,r)
 Array.from(chars).forEach((ch,i)=>laneWord(...p(0,(i-(chars.length-1)/2)*gap),r,.863,1.478,ch))
}
function gateRoads(){
 const east=D.roads[13][1].map(p=>local(...p)),west=D.roads[14][1].map(p=>local(...p))
 const toV=(p,x)=>profile(x,p)
 const line=(x,a,b)=>toV(x,a)+b
 const ahead=-Math.PI/2
 for(const s of pair){
  const a=follow(west,s*3.495),b=follow(east,s*3.246)
  for(let i=1;i<a.length-3;i++)paint(a[i-1],a[i],.136,0xebe8d6,.132)
  for(let i=4;i<b.length;i++)paint(b[i-1],b[i],.113,0xecebdc,.131)
 }
 // 정기·일반은 정문 쪽을 향하고 백주년기념삼성관 쪽은 중앙 화분을 경계로 갈린다.
 laneLegend(-93.036,187.817,ahead,'정기차량')
 laneLegend(-93.214,191.407,ahead,'일반차량')
 for(const k of [-89.373,-79.913,-45.744])for(const s of pair)roadMark(k,line(west,k,s*1.827),ahead-(k>-49?.131:0),.836,.787)
 for(const [a,b] of [[-115.79,-112.67],[-110.12,-107.161],[-104.474,-101.34],[-98.862,-95.632],[-93.272,-90.213],[-81.618,-78.348],[-75.712,-73.368],[-67.233,-63.948],[-61.58,-58.739]]){
  paint([a,toV(west,a)],[b,toV(west,b)],.145)
 }
 for(const x of [-114.52,-112.673,-110.81,-108.559,-106.452,-104.417,-101.37,-99.33,-97.379,-95.572,-67.78])rubberPost(x,toV(west,x))
 for(const z of [187.813,191.371])paint([-87.622,z-1.649],[-87.622,z+1.604],.276)
 zebra(-84.896,189.617,-1.554,7.341,4.69)
 zebra(-70.577,189.619,-1.611,7.358,4.182)
 slowBump(-65.78,187.821,ahead)
 slowBump(-63.06,191.618,ahead)
 conePost(-57.782,193.151)
 for(let x=-117.324;x<-75.61;x+=2.54){
  const oz=toV(west,x)
  if(x< -87.44||x> -82.6)dotTile(x+1.219,oz-4.944,0,2.451,.248)
 }
 for(const [a,b] of [[-111.38,-87.94],[-82.441,-73.112],[-67.362,-51.926],[-47.161,-39.521]]){
  const z=x=>toV(west,x)+5.237
  const at=x=>[x,toV(west,x)+3.985]
  trafficFence([at(a),at((a+b)/2),at(b)])
  const n=Math.ceil((b-a)/2.24)
  for(let j=0;j<n;j++){
   const x=lerp(a,b,(j+.5)/n)
   dotTile(x,z(x),a> -50?-.139:0,(b-a)/n-.01,.241)
  }
 }
 for(const [a,b] of [[-68.084,-50.017],[-44.069,-39.456]])trafficFence([[a,toV(west,a)-4.023],[b,toV(west,b)-4.023]])
 // 정산섬 끝의 흰 쐐기와 차단기 바로 앞 정지선
 const bill=rotate(-52.976,189.915,-1.603)
 for(const s of pair){
  const end=bill(0,7.245*s)
  for(const off of pair){
   paint(bill(.868*off,3.701*s),end,.114,0xeee9d9,.133)
   paint(bill(.868*off,3.701*s),bill(.846*off,0),.11,0xedeadd,.133)
  }
  paint(bill(1.051*s,2.996*s),bill(3.461*s,2.996*s),.296,0xf0ecdc,.14)
 }
 // 북동쪽 중앙 화분의 나무통과 바닥의 흰 선
 const midU=[34.986,38.174,41.603,44.793,48.21,51.643,60.543,64.84,69.03,73.37,77.69,82.057,86.285,90.704,95.196,99.65,104.5,109.111,113.642,118.35]
 for(const x of midU)medianBox(x,toV(east,x),.642+noise(x,9)*.117,1.094+noise(8,x)*.417)
 for(let i=1;i<east.length;i++)paint(east[i-1],east[i],.096,0xe3ddca,.121)
 for(const [a,b] of [[41.496,53.134],[59.632,85.71],[90.331,120.876]]){
  const pts=[a,...east.filter(([x])=>x>a&&x<b).map(([x])=>x),b]
  trafficFence(pts.map(x=>[x,toV(east,x)+3.69]),2.317)
  if(a>57&&a<61)trafficFence(pts.map(x=>[x,toV(east,x)-3.779]),2.166)
 }
 for(const x of [66.521,97.613,113.277]){
  roadMark(x,line(east,x,1.773),ahead,.837,.799)
  roadMark(x+2.542,line(east,x+2.542,-1.673),-ahead,.797,.819)
 }
 laneLegend(106.317,line(east,106.317,1.702),ahead,'주차장')
 const turn=rotate(120.841,line(east,120.841,1.801),ahead)
 cover([[-.173,2.313],[-.173,-.839],[.941,-.839],[.823,-1.292],[1.715,-.712],[.821,-.035],[.939,-.507],[.168,-.507],[.168,2.313]].map(q=>turn(...q)),'선',0xefeada,.13,.357,false)
 paint([55.431,189.751],[55.431,192.342],.331)
 paint([58.182,186.32],[58.182,189.129],.312)
 for(const [x,z,r] of [[-113.228,195.499,0],[-91.664,195.371,0],[-69.122,195.292,.121],[-51.928,195.873,-.059],[-36.715,197.514,-.22],[48.349,194.972,.18],[68.621,194.796,0],[89.641,194.748,0],[108.107,194.824,0],[123.443,195.522,.083]])pairLamps(x,z,r)
 for(const [x,z] of [[-100.885,193.27],[-78.626,193.269],[-59.1,193.294],[-46.886,194.096],[47.956,193.145],[63.723,192.634],[87.909,192.694],[109.387,192.533],[121.374,192.618]])grate(x,z,.621,0,ground(x,z)+.16)
 // 앞쪽 수림의 보도 경계. 안쪽 샛길 입구는 식재를 두지 않는다.
 for(const [s,rows] of [[-1,[42.547,54.56,61.728,65.156,76.625,86.616,93.633,100.249,106.836]],[1,[47.952,61.157,68.465,74.823,82.364,92.34,98.651,104.778,110.045,116.19]]]){
  for(const x of rows){
   const v=toV(s>0?east:west,s*x)+8.674+noise(x,s)*1.17
   const p=[s*x,v],h=9.281+noise(x,4)*4.172,w=7.397+noise(s,x)*2.517
   if(inTrail(...p,.665))continue
   if(x===86.616||x===104.778||x===116.19)shadeTree(...p,h,w,'wide',ground(...p),0x9fad75)
   else pruned(...p,h,w,ground(...p),true)
   for(const offset of [-1.705,0,1.664]){
    const q=[p[0]+offset,p[1]-.421+noise(p[0],offset)*.657]
    if(!inTrail(...q,1.383))low(...q,2.991,.916+noise(offset,x)*.79)
   }
  }
 }
}
land.extra.push(gateRoads)

// 회전부의 작은 유리 초소와 숲으로 오르는 세 단이다. 높이·각도는 횡단보도와의 비례로 추정했다.
function patrolCorner(){
 const p=rotate(24.656,204.735,-.689),r=-.689-Math.PI/2
 const base=4.354,center=p(8.654,.518)
 const q=rotate(...center,r)
 gateHouse(...center,r,2.416,1.695,base,1)
 put(...center,base-.691,2.587,.699,1.852,0x88847b,r)
 // 실사에서 차로 쪽으로 기울어진 적색 차양과 짧은 끝자락
 const ridge=[...q(0,.904),base+2.216],eave=[...q(0,1.767),base+1.987]
 stick(ridge,eave,.071,0xae2d2f,2.638)
 put(...q(0,1.749),base+1.867,2.633,.117,.045,0xb52a2d,r)
 for(const side of pair){
  shaft([...q(side*1.144,.864),base+1.614],[...q(side*1.144,1.724),base+1.935],.032,0x4a4b45)
  put(...q(side*1.176,.891),base+.667,.042,1.556,.041,0xd1ccc0,r)
 }
 for(const h of [.194,.451])put(...q(0,.856),base+h,2.307,.017,.013,0x393932,r)
 for(const t of [-1.967,-.719,.719,1.967]){
  const pt=p(5.012,t),y=ground(...pt)+.176
  put(...pt,y-.067,.105,.799,.105,0x5c6365,0,pole)
  for(const dz of [.539,.645])put(...pt,y+dz,.116,.065,.119,0xede9d4,0,pole)
  put(...pt,y+.73,.119,.021,.116,0xc9c8c2,0,pole)
 }
 const step=(a,b,y,c)=>{
  const m=p((a+b)/2,-2.274)
  put(...m,y-.384,1.746,.384,b-a+.012,c,r)
  walkArea(quad(...m,1.749,b-a+.015,r),()=>y)
  mapped(quad(...m,1.742,b-a,r),'#d8ccbb')
 }
 for(let i=0;i<3;i++){
  const a=6.973+i*.397,y=4.402+i*.118
  step(a,a+.397,y,i%2?0xb7afa2:0xc3bfb0)
  put(...p(a+.049,-2.274),y-.007,1.739,.013,.087,0xe7e1cb,r)
 }
 step(8.164,9.881,4.639,0xbdb9ad)
 for(const t of [-3.227,-1.321]){
  const a=[...p(6.956,t),4.391],b=[...p(8.19,t),4.721]
  stick(a,b,.283,0xadab9f,.174)
  put(...p(9.031,t),4.279,.174,.574,1.737,0xb7b6ac,r)
 }
 for(const t of [2.356,2.918,3.695])low(...p(8.771,t),1.784,1.04)
 conePost(...p(4.438,-2.385))
}
land.extra.push(patrolCorner)

// 중앙광장 지하층 노출부. 양쪽 측면에서 내려온 계단은 길 쪽 원호를 돌아 만난다.
// 사진의 넓은 계단참과 약 15cm씩의 단차를 기준으로 보간했다. 아래층 상가 안쪽은 재현하지 않는다.
const openCourts=[
 {east:true,x0:37.716,x1:80.716,a:46.964,b:71.427,z:162.372,y:2.259,front:180.768,n:17},
 {east:false,x0:-70.953,x1:-34.732,a:-61.176,b:-42.174,z:163.249,y:2.561,front:180.715,n:16}
]
function stairCourt(c){
 const {east,x0,x1,a,b,z,y,front,n}=c
 const bend=173.41,corner=1.41,segments=10
 const s0=a+corner,s1=b-corner
 // 두 곡선의 중심을 고정해 원호가 만나는 부분에서도 단마다 실제 디딤 폭을 유지한다.
 function ring(t){
  const left=lerp(a,x0,t),right=lerp(b,x1,t),end=lerp(bend+corner,front,t)
  const v=[[left,z]]
  for(let j=0;j<=segments;j++){
   const th=j*Math.PI/(2*segments)
   v.push([s0-(s0-left)*Math.cos(th),bend+(end-bend)*Math.sin(th)])
  }
  for(let j=segments;j>=0;j--){
   const th=j*Math.PI/(2*segments)
   v.push([s1+(right-s1)*Math.cos(th),bend+(end-bend)*Math.sin(th)])
  }
  v.push([right,z])
  return v
 }
 const landing=Math.ceil(n/2)
 const fraction=j=>(j+(j>=landing?2.03:0))/(n+2.03)
 const rings=Array.from({length:n+1},(_,j)=>ring(fraction(j)))
 const rim=rings[n],floor=rings[0]
 // 보도와 만나는 바깥 단은 경사에 맞춘다. 안쪽으로 갈수록 지하 마당의 평면에 가까워진다.
 function upper(u,v){
  const t=smooth((v-bend)/6.84)
  const side=u<(a+b)*.5?x0:x1
  const h=ground(side,Math.min(v,bend))+.138
  const h1=ground(u,front)+.164
  const sideWeight=smooth(Math.max(a-u,u-b,0)/6.481)
  return lerp(h1,h,sideWeight*(1-.725*t))
 }
 const at=(u,v,j)=>lerp(y,upper(u,v),j/n)
 cutGround(rim,(u,v)=>{
  let lo=0,hi=n
  while(lo<hi){
   const k=(lo+hi)>>1
   if(inside(rings[k],u,v))hi=k
   else lo=k+1
  }
  return at(u,v,lo)
 })
 mapped(rim,'#dad5ca')
 mapped(floor,'#cdb9a9')
 cover(floor,'석판',0xede1ce,()=>y,1.74,false)
 // 포장 줄눈, 문 앞 배수구와 단 끝 모서리. 광장 쪽에 넓은 휴식참이 있다.
 const span=b-a,mid=(a+b)/2
 pave(mid,z+2.104,span-.423,3.598,'방형',0xd5d3cc,()=>y+.009,0,1.24,false)
 pave(mid,z+4.017,span-.472,.11,'선',0x625f56,()=>y+.015,0,1.64,false)
 for(const q of [-.045,.019])pave(mid,z+4.017+q,span-.472,.013,'선',0xaca99e,()=>y+.02,0,2.19,false)
 const wallP=[],wallC=[]
 // 수직면과 디딤판 경계를 따로 만들어 측면과 보행 시 틈이 보이지 않게 한다.
 const riser=(A,B,j,col)=>{
  const count=Math.ceil(Math.hypot(A[0]-B[0],A[1]-B[1])/1.32)
  const color=new T.Color(col)
  for(let k=0;k<count;k++){
   const p=between(A,B,k/count),q=between(A,B,(k+1)/count)
   const pt=(w,r)=>xyz(...w,at(...w,r)+(r===j?.002:-.034))
   const a=pt(p,j-1),b=pt(q,j-1),c=pt(q,j),d=pt(p,j)
   wallP.push(...a,...c,...b,...c,...a,...d)
   for(let t=0;t<6;t++)wallC.push(color.r,color.g,color.b)
  }
 }
 for(let j=1;j<=n;j++){
  const low=rings[j-1],high=rings[j]
  const top=(u,v)=>at(u,v,j)
  for(let k=1;k<low.length;k++){
   const A=low[k-1],B=low[k],C=high[k],D=high[k-1]
   cover([A,B,C,D],j===landing?'방형':'석판',j===landing?0xd5d1c3:(j%2?0xe3dfd4:0xd9d6cc),top,1.28,false)
   riser(A,B,j,j%2?0xa9a59a:0xa29e92)
   const narrow=(p,q)=>between(p,q,(j===landing?.048:.15))
   cover([A,B,narrow(B,C),narrow(A,D)],'선',j===landing?0xaaa08c:0xcfccc1,(u,v)=>top(u,v)+.009,1.41,false)
   if(k===1||k===low.length-1||k===segments+2){
    const count=Math.round(Math.hypot(A[0]-B[0],A[1]-B[1])/1.2)
    for(let t=1;t<count;t++){
     const r=t/count
     const f=between(A,B,r),g=between(D,C,r)
     stick([...f,top(...f)+.004],[...g,top(...g)+.004],.006,0x908c80,.01)
    }
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(wallP,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(wallC,3))
 geo.computeVertexNormals()
 const m=new T.Mesh(geo,finishes.plain||new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}))
 m.castShadow=m.receiveShadow=true
 model.add(m)
 // 접속 포장만 모서리 바깥으로 잇고 아래로 들어가는 공간에는 기존 광장 포장을 남기지 않는다.
 const shoulder=(path,side)=>{
  const v=[...path,[path.at(-1)[0],181.059],[side,181.059]]
  gardenPath(v,'빗살벽돌',.148,0xf7ede7,'#d5b8a7',.662)
 }
 shoulder(rim.slice(1,segments+2),x0)
 shoulder(rim.slice(segments+2,-1).reverse(),x1)
 panel(mid,(front+181.062)/2,s1-s0,181.071-front,'석판',.169,0xfaf5ec,'#dfd9cd',.576)
 // 외부 계단 윗단에서 두 건물 쪽 진입로로 이어지는 포장
 const side=east?x1:x0,width=east?4.618:3.248
 const edge=side+width*(east?1:-1)
 const strip=(low,high,tint)=>panel((side+edge)/2,(low+high)/2,width+.014,high-low,'빗살벽돌',.135,tint,'#d8bbaf',.726)
 strip(151.979,181.057,0xfff5e9)
 strip(181.057,east?183.457:183.713,0xf8f1e9)
 const l=east?49.603:x0-.138,r=east?x1+.246:-46.209
 const z1=east?183.946:184.125
 panel((l+r)/2,(z1+180.926)/2,r-l,z1-180.926,'석판',.163,0xe2ddd0,'#d4cbbe',.732)
}
// 노출된 지하층의 긴 수평창, 거칠게 다듬은 기둥과 유리문. 실내와 확인되지 않은 간판 글자는 비운다.
let temperedFence
function balustrade(u0,u1,v,y,h,clr=0x616664){
 const n=Math.ceil((u1-u0)/1.537),w=(u1-u0)/n
 if(!temperedFence)temperedFence={p:[]}
 const {p}=temperedFence
 for(let i=0;i<=n;i++){
  const u=u0+w*i
  put(u,v,y-.07,.048,h+.093,.043,clr)
  put(u,v,y-.009,.103,.047,.117,clr)
  if(i<n){
   const l=u+.039,r=u+w-.039,lo=y+.083,hi=y+h-.044
   const a=xyz(l,v,lo),b=xyz(r,v,lo),c=xyz(r,v,hi),d=xyz(l,v,hi)
   p.push(...a,...b,...c,...a,...c,...d)
  }
 }
 put((u0+u1)*.5,v,y+h-.007,u1-u0+.064,.043,.052,clr)
}
function closeBalustrade(){
 if(!temperedFence)return
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(temperedFence.p,3))
 g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0x88a8a6,metalness:.13,roughness:.23,opacity:.272,transparent:true,side:T.DoubleSide,depthWrite:false}))
 model.add(m);temperedFence=null
}
function terraceFront(c){
 const {east,x0,x1,a,b,z,y,front}=c
 const span=b-a,mid=(a+b)/2,total=x1-x0,tt=(x0+x1)/2
 const shelf=3.706,stone=0xb4aea3,bright=0xd3ccc0,salt=0xbcb8ab,iron=0x303835
 const {wall,slab,finish}=atelier({y0:y})
 const outer=wall(tt,z,0,total,-.847,shelf,0xe7e4db,0,total,'plain')
 const recess=(left,right)=>{
  const mid=(left+right)*.5-tt
  const W=right-left
  outer.opening(mid,1.566,W,1.016,0,{bars:Math.max(3,Math.round(W/1.71)),rows:1,depth:.164,sill:false,trimWidth:.036,glass:0x303c3a,edge:stone,blind:false})
 }
 // 3열의 유리면 뒤로 출입문이 들어가고 그 위에 작은 조명 홈이 놓인다.
 const bay=(span-.671)/3
 for(let j=0;j<3;j++){
  const s=mid+(j-1)*bay-tt,w=bay-.526
  outer.opening(s,.043,w,2.607,0,{bars:6,rows:1,depth:.458,sill:false,trimWidth:.067,glass:j===1?0x273738:0x354241,edge:stone,blind:false})
  outer.box(s,-.418,2.139,w,.058,.09,iron)
  outer.box(s,-.421,.055,w,.059,.098,iron)
  for(let t=1;t<6;t++)outer.box(s+(t/6-.5)*w,-.391,.051,.063,2.063,.084,iron)
  if(j===1||(!east&&j===0)){
   for(const sign of pair){
    outer.box(s+sign*.143,-.33,.746,.033,.841,.035,0xbebeb5)
    for(const k of [.812,1.451])outer.box(s+sign*.143,-.37,k,.05,.039,.138,0x969890)
   }
   outer.box(s,-.085,.003,w/3+.061,.021,.712,0xa69d8c)
  }
  outer.box(s,-.094,2.567,w,.063,.743,0xbdb7ab)
  outer.box(s,-.133,2.542,w*.263,.021,.079,0xeee1bf)
  for(const sign of pair)outer.box(s+sign*w*.42,.015,2.989,.232,.195,.07,0x5d5f59)
 }
 recess(x0+.54,a-.573)
 recess(b+.574,x1-.54)
 outer.close()
 for(let i=0;i<4;i++){
  const u=mid+(i-1.5)*bay
  slab(u,z+.026,-.136,i===0||i===3?.558:.438,2.84,.548,salt)
  slab(u,z+.026,.012,i===0||i===3?.591:.491,.193,.57,0x959183)
  if(i>0&&i<3)slab(u,z+.307,.948,.132,.236,.019,0x526467)
 }
 for(let j=0;j<2;j++){
  const level=j?3.157:2.673
  slab(tt,z+.028,level,total+.019,.469,.221,j?0xbfb9ae:0xc8c3b8)
 }
 for(let i=1;i<Math.round(total/1.504);i++)slab(x0+total*i/Math.round(total/1.504),z+.144,2.682,.013,.959,.017,0x918b81)
 slab(tt,z-.062,3.633,total+.119,.084,.475,bright)
 slab(tt,z-.219,2.718,total,.71,.39,stone)
 // 노출부 위에는 난간과 뒤쪽의 좁은 녹지를 잇는다.
 const bedHeight=y+shelf-.594
 const sill=(u)=>Math.max(.08,bedHeight-ground(u,z-1.254))
 for(let i=0;i<Math.ceil(total);i++){
  const du=total/Math.ceil(total),u=x0+du*(i+.5),h=sill(u)
  put(u,z-.941,bedHeight-h-.392,du+.008,h+.972,1.621,stone)
 }
 const beds=[[x0,z-.373],[x1,z-.373],[x1,z-4.491],[x0,z-4.491]]
 const top=(u,v)=>lerp(ground(u,v)+.121,bedHeight,smooth((v-z+4.49)/3.945))
 gardenPath(beds,'화단',top,0xd4dcb4,'#a6b377',.773)
 for(const u of [x0,x1]){
  const theta=u===x0?-Math.PI/2:Math.PI/2
  const end=wall(u,z-2.172,theta,4.343,.789,shelf,0xc3bcae,0,4.343,'plain')
  end.close()
  slab(u,z-2.182,shelf-.054,.292,.076,4.442,0xd1cbbf)
 }
 blockPolygon([[x0-.104,z+.213],[x1+.104,z+.213],[x1+.104,z-4.612],[x0-.104,z-4.612]])
 balustrade(x0+.102,x1-.102,z-.178,y+shelf,.907)
 for(let i=0;i<Math.round(total/1.269);i++){
  const a=x0+1.22+i*(total-2.31)/(Math.round(total/1.269)-1),v=z-2.416-.459*noise(a,z)
  low(a,v,1.668+noise(a,3)*.854,.651+noise(v,5)*.586,top(a,v))
 }
 finish()
}
let canopyCanvas
function terraceTable(u,v,y,parasol,seed){
 const r=noise(u,v)*1.431,p=rotate(u,v,r)
 const metal=0x514d44,paint=0xe0ded1
 put(u,v,y,.384,.049,.384,metal,0,pole)
 put(u,v,y+.018,.081,.683,.081,metal,0,pole)
 put(u,v,y+.673,.846,.058,.846,parasol?paint:0xad8560,r,pole)
 for(let i=0;i<4;i++){
  if(i===3&&seed%2===0)continue
  const angle=r+i*Math.PI*.5,chair=rotate(u,v,angle),d=.772+noise(i,seed)*.107
  const style=(i+seed)%3===1?0xb99364:paint
  put(...chair(0,d),y+.372,.403,.052,.382,style,angle)
  put(...chair(0,d+.186),y+.604,.425,.188,.037,style,angle)
  for(const side of pair){
   for(const e of pair)shaft([...chair(side*.165,d+e*.165),y+.004],[...chair(side*.144,d+e*.127),y+.385],.022,metal)
   put(...chair(side*.174,d+.173),y+.39,.025,.31,.03,metal,angle)
  }
 }
 obstacles(u,v,.872)
 if(!parasol)return
 put(u,v,y+.692,.049,1.864,.049,0x978b76,r,pole)
 canopyCanvas??=new T.CylinderGeometry(.023,.5,1,8,1,false)
 put(u,v,y+2.102,2.776,.503,2.776,0xece9d6,r,canopyCanvas)
 for(let j=0;j<8;j++){
  const x=Math.sin(j*Math.PI/4),z=Math.cos(j*Math.PI/4)
  stick([...p(0,0),y+2.544],[...p(1.378*x,1.378*z),y+2.088],.023,0xb3aca0)
 }
 put(u,v,y+2.594,.08,.105,.08,0x7d7766,r,pole)
}
function lowerPatio(c){
 const {east,x0,x1,a,b,z,y}=c
 if(east){
  // 눈에 보이는 낮은 호형 경계
  const seatpoint=i=>[65.181+(i-6)*.613,166.121+.031*(i-6)**2]
  for(let i=0;i<12;i++){
   const p=seatpoint(i),q=seatpoint(i+1)
   stick([...p,y+.179],[...q,y+.179],.391,0xabaa9e,.424)
   stick([...p,y+.392],[...q,y+.392],.047,0xccc8b7,.485)
   obstacles(...between(p,q,.5),.441)
  }
  for(const [i,[u,v]] of [[62.93,172.607],[65.681,172.443],[68.28,172.521],[66.938,169.598],[69.607,169.406]].entries())terraceTable(u,v,y+.009,false,i)
  // 좌측의 급배기함과 낮은 차양. 글씨나 매장 이름은 확정하지 않았다.
  for(let i=0;i<3;i++){
   const u=48.446+i*.918
   put(u,173.531,y,.856,1.093,.659,i===1?0xa0a192:0x8d9089)
   put(u,173.531,y+1.084,.876,.079,.717,0x5c655f)
   put(u,173.167,y+.721,.45,.163,.023,0x383f3b)
  }
  put(49.401,173.433,y+2.143,3.868,.127,1.723,0x85817b)
  for(const u of [47.764,50.991])put(u,173.771,y,.094,2.142,.089,0x565e5d)
  blockPolygon(quad(49.401,173.513,3.589,1.294))
 }else{
  for(const [j,[u,v]] of [[-58.881,167.972],[-55.48,167.81],[-59.179,171.539],[-55.887,171.332],[-52.586,172.207]].entries())terraceTable(u,v,y+.011,true,j)
 }
 const row=east?[[48.626,182.243],[67.642,182.074]]:[[-63.166,182.38],[-46.998,182.425]]
 for(const [u,v] of row){
  const level=ground(u,v)+.195
  pave(u,v,1.847,1.747,'선',0x52544e,.189,0,.277,false)
  for(let i=-6;i<=6;i++)put(u+.137*i,v,level+.011,.04,.021,1.762,0x373e38)
  shadeTree(u,v,10.684+noise(u,v)*1.792,7.926+noise(v,u)*1.432,'wide',level,0xadc385)
  obstacles(u,v,.297)
 }
}
land.extra.push(()=>{
 for(const court of openCourts){stairCourt(court);terraceFront(court);lowerPatio(court)}
 closeBalustrade()
})

// SK미래관. 정문 쪽 1층이 기준이다. 대강당으로 오르는 길의 지표와 1개 층 넘게 차이가 난다.
designs[2]=k=>{
 const x=-114.3,z=182.22,base=ground(x,183.2)+.212,e=18.57
 const {slab,wall,roof,deck,finish}=atelier({id:k.id,y0:base})
 const stone=0xf4f1ec,light=0xd6d2cb,cap=0xc8c4be,shadow=0x959189,dark=0x393d41,top=0xa1a6a4
 const at=(u,v,w,d,r=0)=>quad(u,v,w,d,r).map(p=>point(...p))
 const tile=(s,y,w,h)=>[[s-w/2,y],[s+w/2,y],[s+w/2,y+h],[s-w/2,y+h]]
 const patch=(f,s,y,w,h,depth,c=stone)=>{
  f.box(s,depth/2-.011,y,w,h,depth+.02,0xb0aca5)
  f.face(tile(s,y,w,h),depth+.008,c,'stone')
 }
 const g=(f,s,y,w,h,arch=0,rows=3,depth=.267,bars=1,tint)=>{
  const glass=tint??[0x536c87,0x49607c,0x526a81,0x5d7287][Math.floor(4*noise(s,h+y))]
  f.opening(s,y,w,h,arch,{glass,bars,rows,depth,trimWidth:.079,blind:false,edge:light,sill:false})
 }
 // 첨두아치의 안팎 선. 양쪽 곡선이 중심에서 뾰족하게 만난다.
 const arc=(s,y,w,h,n=8)=>Array.from({length:2*n+1},(_,j)=>{
  const a=(j-n)/n
  return [s+w*a/2,y+h*Math.sqrt(Math.max(0,1-.535*Math.abs(a)-.465*a*a))]
 })
 function curve(f,points,o,t,d,c){
  for(let i=1;i<points.length;i++)f.stroke(points[i-1],points[i],o,t,d,c)
 }
 function hood(f,s,y,w,h,o){
  for(const j of pair){
   const a=[s+j*w*.54,y-.029],b=[s,y+h]
   f.stroke(a,b,o,.082,.175,shadow)
   f.stroke([a[0]+.012*j,y+.021],[s,y+h+.069],o+.023,.096,.152,light)
  }
  f.face([[s-w/2,y],[s+w/2,y],[s,y+h]],o-.094,cap)
 }
 function parapet(f,L,n,high=e){
  f.box(0,.063,high-1.04,L,.082,.206,shadow)
  f.box(0,.09,high-.96,L,.139,.221,cap)
  f.box(0,-.09,high-.11,L,.135,.396,light)
  const b=L/n
  for(let j=0;j<n;j++){
   const s=(j-(n-1)/2)*b
   f.box(s,-.083,high-.032,b*.596,.298,.342,cap)
   f.box(s,-.063,high+.262,b*.68,.073,.421,light)
  }
 }
 function turret(u,v,r,h,spire,slits){
  const w=2*r*Math.tan(Math.PI/8),upper=spire?h-1.31:h-.46
  const coords=[]
  for(let j=0;j<8;j++){
   const a=j*Math.PI/4,b=rotate(u,v,a),f=wall(...b(0,r),a,w,-.96,upper,stone)
   if(slits.includes(j))for(const [y,l] of [[1.32,2.53],[7.27,2.52],[14.91,3.39]]){
    g(f,0,y,w*.38,l,0,l>3?5:3,.173)
    f.box(0,.025,y-.11,w*.55,.109,.125,cap)
   }
   f.close()
   for(const y of [5.76,11.12,14.28,upper-.237]){
    f.box(0,.026,y-.084,w+.059,.073,.087,shadow)
    f.box(0,.041,y,w+.085,.154,.119,light)
   }
   if(!spire){
    f.box(0,-.11,upper-.02,w*.691,.435,.318,cap)
    f.box(0,-.103,upper+.38,w*.753,.081,.39,light)
   }
   coords.push([...b(w/2,r),upper])
  }
  roof(coords,shadow,'plain')
  if(spire){
   slab(u,v,upper-.144,1.05*r,.914,1.05*r,cap)
   slab(u,v,upper+.723,.63*r,.422,.63*r,light)
   for(const j of pair)hood(wall(u,v+j*r*.319,j===1?0:Math.PI,r,0,1,stone),0,upper+1.055,r*.635,.25,.084)
  }
 }
 function pier(f,s,bottom=-1,low=true){
  if(low){
   patch(f,s,bottom,.663,6.658-bottom,.683)
   f.box(s,.322,5.103,.756,.128,.825,shadow)
   f.box(s,.343,5.233,.79,.203,.858,light)
   f.box(s,.673,5.422,.473,1.002,.12,cap)
   hood(f,s,6.451,.739,.401,.806)
  }
  patch(f,s,5.536,.537,13.234,.374)
  for(const side of pair)f.box(s+side*.257,.35,6.722,.046,11.62,.134,light)
  for(const y of [9.396,15.392,18.418]){
   f.box(s,.205,y-.041,.599,.073,.444,shadow)
   f.box(s,.19,y+.019,.655,.114,.51,light)
  }
  f.box(s,.154,18.48,.566,.317,.49,cap)
  hood(f,s,18.731,.713,.382,.491)
 }
 function carved(f,s,y,w,h,o=.12){
  f.box(s,o*.5,y,w,h,o,cap)
  for(let j=0;j<3;j++){
   const a=s+(j-1)*w/3,b=w/3-.087
   f.face(tile(a,y+.044,b,h-.088),o+.006,0xbcb8b1)
   f.face(tile(a,y+.084,b-.083,h-.166),o+.013,light)
   for(const i of pair)f.stroke([a+i*b*.388,y+h*.697],[a,y+h*.897],o+.038,.042,.027,0xede7db)
  }
 }
 function lancets(f,s,w,single=false,straight=false){
  const space=single?0:1.237,a=single?.927:1.049
  const width=space+a
  for(const b of single?[0]:pair){
   const d=s+b*space/2
   g(f,d,6.424,a,2.525,0,3)
   g(f,d,10.157,a,6.341,(single||straight)?0:.731,8,.28)
   if(!single&&!straight)curve(f,arc(d,15.762,a+.187,.913,6),.163,.11,.145,light)
  }
  for(const [y,t] of [[6.244,.139],[8.98,.102],[9.924,.138]]){
   f.box(s,.068,y-.047,width+.394,.06,.195,shadow)
   f.box(s,.079,y,width+.392,t,.252,light)
  }
  for(const j of pair){
   const x=s+j*(width+.31)*.5
   f.box(x,.051,6.31,.127,straight?10.337:9.469,.153,light)
   f.box(x-j*.084,.109,6.34,.055,9.427,.083,cap)
  }
  carved(f,s,9.126,width+.248,.747)
  if(!single&&!straight){
   const q=arc(s,15.758,width+.378,1.431,7)
   curve(f,q,.148,.223,.15,0xb6b4b0)
   curve(f,q,.18,.141,.198,light)
   const a=16.369
   f.face([[s-.216,a],[s,a+.278],[s+.216,a],[s,a-.263]],.025,shadow)
   f.face([[s-.158,a],[s,a+.202],[s+.158,a],[s,a-.207]],.078,light)
  }else f.box(s,.049,16.567,width+.457,.164,.198,light)
 }
 function gallery(u,v,r,L,n,single=-1,straight=false){
  const a=rotate(u,v,r),step=L/n
  const f=wall(u,v,r,L,5.258,e,stone)
  const back=wall(...a(0,-1.97),r,L,-1,5.307,stone)
  for(let j=0;j<n;j++){
   const s=(j+.5)*step-L/2
   lancets(f,s,step,j===single,straight)
   g(back,s,.141,step-.741,4.705,0,3,.24,3,0x293946)
   const w=step-.649
   f.box(s,-.994,5.169,step,.148,2.091,0x796955)
   for(let l=0;l<9;l++)f.box(s,-.121-l*.203,5.115,w,.061,.079,0x9a8168)
  }
  for(let j=0;j<=n;j++){
   const s=j*step-L/2
   if(j>0&&j<n) pier(f,s)
   f.box(s,-1,-.93,.674,6.151,2.01,0xbbb7b1)
   if(j===0||j===n)patch(f,s,-1,.674,6.339,.139)
  }
  f.box(0,.013,5.274,L,.136,.322,shadow)
  f.box(0,.154,5.406,L,.119,.449,light)
  f.box(0,.134,5.919,L,.114,.35,shadow)
  f.box(0,.179,6.014,L,.211,.529,light)
  parapet(f,L,3*n);f.close();back.close()
 }
 for(const side of pair){
  gallery(x+side*16.18,181.8,0,19.575,5)
  turret(x+side*26.287,181.369,.813,19.99,true,[])
  turret(x+side*5.352,181.925,1.323,22.682,false,[0,side===1?1:7])
 }
 // 정면은 아치 자체를 뚫고 안으로 물러난 유리문까지 바닥과 천장, 벽을 닫는다.
 const m=wall(x,z,0,10.242,6.993,20.674,stone),gate=arc(0,2.633,5.81,2.66,12)
 m.face([[-5.121,-.94],[-2.905,-.94],...gate,[2.905,-.94],[5.121,-.94],[5.121,7],[-5.121,7]],0,cap)
 m.face([[-5.115,-.923],[-4.196,-.923],[-4.196,7],[-5.115,7]],.021,stone,'stone')
 m.face([[5.115,-.923],[4.196,-.923],[4.196,7],[5.115,7]],.021,stone,'stone')
 for(const s of pair){
  slab(x+s*3.932,z-1.98,-.801,2.065,6.271,3.94,0x6a6763)
  for(let j=0;j<7;j++){
   const y=j*.802,w=4.161-(y<2.65?3.247:3.15*Math.sqrt(Math.max(0,1-((y-2.65)/2.891)**2)))
   m.box(s*(4.164-w/2),.005,y,w,.017,.012,shadow)
  }
  m.box(s*4.145,.051,0,.16,7.041,.174,light)
 }
 curve(m,gate,-.064,.251,3.871,0x86817b)
 for(const [w,h,o,t,c] of [[5.424,2.391,-.583,.195,0xacaaa6],[5.552,2.509,-.396,.118,shadow],[5.73,2.63,-.243,.199,light],[5.865,2.673,-.042,.195,shadow],[6.09,2.799,.083,.185,light],[6.33,2.915,.143,.095,0xe5ded4]]){
  curve(m,arc(0,2.633,w,h,12),o,t,.269,c)
  for(const j of pair)m.box(j*w/2,o-.135,-.2,t,2.839,.272,c)
 }
 for(const i of [2,5,8,12,16,19,22]){
  m.stroke(arc(0,2.63,6.37,2.93,12)[i],arc(0,2.63,8.263,3.825,12)[i].map((a,j)=>j?Math.min(a,5.886):a),.016,.019,.018,shadow)
 }
 const door=wall(x,z-3.891,0,5.865,-.31,6.04,0x494644)
 for(const i of [-1,0,1]){
  door.opening(i*1.755,.064,1.69,2.794,0,{door:true,edge:0x333633,trimWidth:.039,depth:.1,sill:false,rows:1,bars:2})
  g(door,i*1.755,3.026,1.67,2.14,0,2,.16,2,0x1f2f3f)
 }
 door.close()
 deck(x,180.174,.017,5.829,4.09,0x979794,.396)
 k.open(at(x,180.536,5.34,4.085))
 k.enter(2,0,0,{path:0,known:true,approach:9.36})
 for(let j=0;j<6;j++){
  const s=(j-2.5)*1.013+(j<3?-.076:.076)
  g(m,s,7.559,.743,2.831,0,3,.279)
  g(m,s,11.523,.743,6.406,.548,9,.297)
  carved(m,s,10.55,.978,.814,.118)
  for(const b of pair)m.box(s+b*.454,.076,7.435,.11,10.317,.179,light)
  m.box(s,.092,7.413,.942,.139,.206,light)
  m.box(s,.051,18.097,.947,.119,.13,light)
 }
 for(const j of pair){
  m.box(j*3.205,.09,7.34,.195,11.013,.329,light)
  m.box(j*3.504,.065,7.315,.38,11.095,.182,cap)
  m.box(j*3.755,.089,7.357,.119,11.053,.258,light)
 }
 for(const [y,a,w] of [[5.732,.156,8.55],[7.062,.151,8.84],[7.22,.087,8.62],[18.297,.146,6.517],[18.584,.193,7.032],[19.523,.125,9.91]]){
  m.box(0,.029,y-.057,w,.078,.188,shadow)
  m.box(0,.118,y,w,a,.41,light)
 }
 for(let j=0;j<6;j++){
  const s=(j-2.5)*1.179
  m.box(s,.061,5.938,1.113,1.062,.21,light)
  m.box(s,.172,5.97,1.022,.996,.032,0xdfdcd5)
  m.box(s-.579,.125,5.933,.059,1.109,.184,shadow)
 }
 // 2026년 9월 사진에서 읽힌 낱자와 작은 방패. 미세 문양의 세부는 생략한다.
 board(x,z+.216,base+6.475,0,7.074,1.02,1080,156,(c,w,h)=>{
  c.strokeStyle='#827d78';c.lineWidth=4
  c.beginPath();c.moveTo(55,37);c.lineTo(125,37);c.lineTo(123,79);c.quadraticCurveTo(122,99,90,117)
  c.quadraticCurveTo(58,99,57,79);c.closePath();c.stroke()
  letters(c,'K',90,71,44,'#958d82',.97,590)
  for(let j=0;j<5;j++){
   const u=270+j*180
   letters(c,'SK미래관'[j],u+2,80,57,'#faf8ef',1.01,620)
   letters(c,'SK미래관'[j],u,78,57,'#898480',1.01,610)
  }
 })
 m.close();parapet(m,10.242,12,20.671)
 slab(x,180.866,18.431,9.316,2.239,2.674,cap)
 for(let j=0;j<11;j++)m.box((j-5)*.764,.127,19.58,.094,1.142,.176,light)
 // 옥상으로 연결되는 높은 뒷벽과 피뢰침
 for(const j of pair){
  slab(x+j*5.35,181.91,22.14,.048,1.503,.048,0x868787)
  slab(x+j*5.35,181.91,23.642,.022,.38,.022,cap)
 }

 // 광장을 바라보는 돌출부. 모서리 한 줄은 아치가 없는 긴 직사각형이다.
 const right=Math.PI/2
 const east=wall(-87.5,174.101,right,15.398,-.84,e,stone)
 for(const [s,one] of [[-5.914,true],[-2.949,false],[1.056,false],[5.061,false]]){
  lancets(east,s,3.965,one)
  g(east,s,.407,one?.966:2.759,4.468,0,3,.386,one?1:3)
 }
 for(const a of [-4.91,-.951,3.059,7.13])pier(east,a)
 east.close();parapet(east,15.398,13)
 for(const y of [5.289,6.045])east.box(0,.131,y,15.398,.175,.375,light)
 const plum=wall(-87.5,163.2,right,6.42,-.84,20.672,stone)
 plum.close();parapet(plum,6.42,9,20.67)
 plum.box(0,.312,4.519,5.37,13.215,.118,0x751e38)
 plum.box(0,.382,4.452,5.56,.084,.101,0x9d8d78)
 plum.box(0,.382,17.698,5.65,.075,.076,light)
 for(const v of [159.927,166.4])turret(-87.571,v,1.031,22.299,false,[2])
 // 서쪽의 다각형 창과 부벽, 비스듬히 꺾이는 양쪽 창
 const west=wall(-141.1,170.9,-right,21.8,-1,e,stone)
 for(const s of [-7.43,7.43]){
  lancets(west,s,4,false,true)
  g(west,s,.49,2.396,4.627,0,4,.32,3)
 }
 for(const s of [-5.113,5.113])turret(-141.196,170.9+s,.758,19.975,true,[])
 west.close();parapet(west,21.8,18)
 for(let j=-1;j<=1;j++)gWest(j)
 function gWest(j){
  const f=wall(-141.21,170.9+j*1.212,-right,1.208,15.991,17.451,stone)
  g(f,0,16.086,.902,1.056,0,1,.069);f.close()
 }
 const bounds=[[-141.123,166.887],[-142.401,168.225],[-142.401,173.575],[-141.123,174.913]]
 for(let j=0;j<3;j++){
  const [a,b]=bounds[j],[c,d]=bounds[j+1],L=Math.hypot(a-c,b-d),f=wall((a+c)/2,(b+d)/2,-Math.atan2(d-b,c-a),L,-.96,15.585,light,0,L,'plain')
  const n=j===1?3:1
  for(let l=0;l<n;l++)g(f,(l-(n-1)/2)*L/n,6.812,1.405,7.22,.896,8,.28)
  if(j===1)g(f,0,.629,4.5,4.718,0,2,.313,5)
  f.close();parapet(f,L,n*2,15.586)
  f.box(0,.042,6.359,L,.243,.33,cap)
  for(let t=0;t<2*n;t++)f.box((t-n+.5)*L/(n*2),.022,6.024,.431,.213,.107,shadow)
 }
 slab(-141.708,170.9,15.347,1.421,.151,5.443,0x888c87)
 // 고지 쪽 뒤편은 경사로에 따라 1층이 가려진다.
 function wing(u,v,r,L,n){
  const f=wall(u,v,r,L,-1,e,stone)
  for(let j=0;j<n;j++){
   const s=(j+.5)*L/n-L/2
   lancets(f,s,L/n)
   g(f,s,.61,2.378,4.207,0,3,.214,2)
   if(j)pier(f,s-L/(2*n))
  }
  f.close();parapet(f,L,n*3)
  f.box(0,.117,6.025,L,.164,.392,light)
 }
 wing(-78.2,117.95,right,58.1,13)
 wing(-83.23,147,0,10.06,2)
 wing(-141.1,150.2,-right,19.6,4)
 // 상단 동서 차로에 면한 4쌍의 아치와 그 양옆 좁은 창, 턱에 둘러싸인 마당
 {
  const f=wall(-96,88.9,Math.PI,35.6,-1,e,stone)
  for(let i=0;i<4;i++){
   const s=(i-1.5)*4.016
   lancets(f,s,4.016)
   if(i!==0)pier(f,s-2.008,5.53,false)
  }
  for(const side of pair){
   for(const q of [10.35,14.68])lancets(f,side*q,3.81,true)
   for(const q of [8.176,12.516])pier(f,side*q,5.53,false)
   turret(-96+side*17.302,89.21,.998,20.913,false,[4])
  }
  f.box(0,.164,9.509,35.34,.173,.471,light)
  f.box(0,.146,17.686,35.32,.122,.475,light)
  parapet(f,35.6,28)
  f.close()
 }
 // 광장 쪽 모서리의 공지, 벽이 꺾여 뒤로 물러나는 곳의 통유리
 const lobby=wall(-92,153.5,right,13,-1,e,stone)
 for(let j=-2;j<=2;j++){
  g(lobby,j*2.377,.187,2.248,5.233,0,2,.191,2,0x344751)
  g(lobby,j*2.377,5.792,2.248,11.259,0,7,.162,2,0x455e70)
 }
 lobby.close()
 for(const y of [5.502,9.16,13.276,17.241])lobby.box(0,.292,y,13.32,.156,.692,cap)
 for(const [u,v,r,L] of [[-89.75,160,Math.PI,4.5],[-90.174,147,0,3.652],[-113.8,96.2,-right,14.6],[-126.05,103.5,Math.PI,24.5],[-138.3,121.95,-right,36.9],[-139.7,140.4,Math.PI,2.8]]){
  const f=wall(u,v,r,L,-1,e,stone)
  if(v===147||v===160)lancets(f,0,L)
  if(v===96.2)for(let i=-1;i<=1;i++)lancets(f,i*4.061,4.06)
  f.close()
 }
 // 대강당에 면한 서측 출입부. 은회색으로 길게 내민 처마, 하부 유리와 보행 마당을 별도 제작
 {
  const terrace=ground(-156,150.38)+.201-base
  slab(-148.468,149.675,terrace-.862,15.624,.857,17.969,0x99948d)
  const darkGlass=0x364853,alum=0xc6c7c6
  for(const [a,b,r,L] of [[-155.804,149.64,-right,16.97],[-148.445,158.125,0,14.74],[-148.445,141.155,Math.PI,14.74]]){
   const w=wall(a,b,r,L,terrace-.416,terrace+5.578,0x86888a,0,L,'plain')
   const N=r===-right?12:10
   const pitch=L/N
   for(let j=0;j<N;j++){
    const s=(j+.5)*pitch-L/2
    const door=r===-right&&(j===5||j===6)
    if(door)w.opening(s,terrace+.05,pitch-.057,2.884,0,{door:true,rows:1,bars:1,trimWidth:.026,sill:false,edge:alum,depth:.162})
    g(w,s,door?terrace+3.078:terrace+.191,pitch-.108,door?2.306:5.198,0,door?1:2,.25,1,darkGlass)
    w.box(s-pitch/2,.024,terrace,.073,5.573,.122,alum)
   }
   w.box(0,.061,terrace+5.536,L,.156,.316,0xb4b7b6)
   w.close()
  }
  const crest=terrace+6.213
  slab(-149.786,149.679,crest-.873,17.885,.848,19.072,0x999fa2)
  slab(-149.869,149.679,crest-.028,18.058,.125,19.267,0xd4d5d3)
  slab(-149.87,149.679,crest+.099,17.15,.04,18.434,0xa3a49e)
  for(const x of [-158.816,-141.722]){
   slab(x,149.662,crest-.774,.048,.724,18.89,0x989ea0)
   for(let i=0;i<30;i++)slab(x-.031,140.836+i*.593,crest-.739,.025,.653,.015,0x7e8385)
  }
  // 두 개의 수직부와 한 줄 현판을 두른 외부 유리문
  for(const s of pair){
   slab(-156.456,149.64+s*2.271,terrace-.119,1.459,3.643,.524,light)
   blockPolygon(quad(-156.465,149.64+s*2.271,1.445,.48))
   slab(-157.217,149.64+s*1.92,terrace+.973,.124,.092,.13,0x534d48)
  }
  slab(-156.463,149.636,terrace+3.019,1.495,.781,5.049,light)
  slab(-156.474,149.636,terrace+3.007,1.53,.065,4.074,shadow)
  board(-157.235,149.64,base+terrace+3.391,-right,3.814,.385,580,58,(c,w,h)=>{
   roadType(c,'SK FUTURE HALL',w/2,h/2,31,'#484b4b',467,9)
  })
  // 위쪽 단의 화단과 세로살 난간
  const k=crest+.126
  for(const [u,v,L,r] of [[-158.406,149.698,18.013,-right],[-149.949,158.721,16.971,0]]){
   const p=rotate(u,v,r)
   for(const h of [.113,1.109])slab(u,v,k+h,L,.064,.053,dark,r)
   const n=Math.ceil(L/.149)
   for(let i=0;i<=n;i++)slab(...p((i/n-.5)*L,0),k-.116,i%8===0?.052:.019,1.224,.026,dark,r)
  }
  slab(-155.662,151.136,k-.051,3.872,.415,11.607,0x959383)
  slab(-155.662,151.136,k+.355,3.682,.021,11.401,0x6f8043)
  for(const v of [147.8,154.79])shadeTree(-155.756,v,3.948,3.378,'wide',base+k+.366,0x9bab76)
  // 큰 테라스 왼편 사선부와 얇은 난간. 아래쪽 어두운 긴 띠는 석재 벽과 만난다.
  const side=wall(-158.706,138.14,-right,13.186,-1,k+.17,0xb6b6b2)
  side.face([[-6.593,-.513],[6.593,-.513],[6.593,k-.21],[.74,k-.21],[-6.593,k-3.167]],0,0xb5b6b4,'stone')
  side.stroke([-6.593,k-3.167],[.74,k-.21],.053,.161,.175,cap)
  side.stroke([.74,k-.21],[6.593,k-.21],.053,.161,.175,cap)
  roof([[-158.701,131.547,k-3.167],[-158.701,138.88,k-.21],[-141.132,138.88,k-.21],[-141.132,131.547,k-3.167]],0xa9afae,'plain')
  slab(-150.142,139.643,k-.548,17.25,.326,1.551,0xadb1ac)
  slab(-150.112,143.896,terrace-.638,17.214,3.386,1.297,0x8a8b87)
  blockPolygon(quad(-150.028,138.084,17.331,13.195))

  // 평면 윤곽보다 낮고 넓게 튀어나온 부분은 출입문 바깥만 디딜 수 있다.
  blockPolygon(quad(-148.462,149.628,14.664,16.992))
  panel(-158.194,149.632,4.825,19.744,'석판',.207,0xe6e6e0)
  panel(-150.671,166.44,18.812,15.369,'석판',.212,0xe1e1d8)
  panel(-146.037,179.521,9.913,10.9,'석판',.212,0xf0eee4)
  cycleStand(-149.885,172.692,6.87,-Math.PI/2)
 }
 // 현수막은 양쪽 긴 봉, 하단 그림자와 읽을 수 있는 부분만 반영한다.
 for(const b of pair)plum.box(b*2.655,.372,4.57,.053,13.146,.03,0x9d4259)
 for(let i=0;i<7;i++)plum.box(-2.154+i*.715,.385,5.164,.029,11.874,.026,i%2?0x741e38:0x791f3a)
 board(-87.081,163.2,base+16.476,right,4.612,.888,474,88,(c,w,h)=>{
  roadType(c,'WE ARE THE',w/2,29,41,'#f3dddc',364,10)
  roadType(c,'KOREA UNIVERSITY',w/2,68,15,'#ead1ce',309,8)
 })
 slab(-90.72,163.139,18.473,6.479,2.067,6.759,0xafaba3)
 slab(-90.758,163.128,20.512,6.426,.139,6.768,cap)
 for(let j=0;j<11;j++)plum.box((j-5)*.54,.076,17.798,.075,2.527,.301,light)


 k.mass(k.p,0,base+e-k.y0,{all:null},{cope:null,autoRoof:false,parapet:.31,roof:top})
 k.mass(at(-104.29,162.71,6.152,5.76),0,base+24.03-k.y0,{all:null},{cope:null,autoRoof:false,parapet:.197,roof:0x858f8e})
 slab(-104.29,162.71,e-.15,6.152,24.162-e,5.76,cap)
 // 넓은 천창은 금속 가로틀에 끼우고 유리와 지지대의 높이를 구분한다.
 const up=e+.033
 const silver=0xb7bcba,steel=0x646e73,paint=0x8b9493
 const edgeBox=(u,v,w,d,h,col=0xbcbeb9)=>{
  for(const a of pair){
   slab(u+a*w/2,v,up-.08,.117,h+.08,d+.118,col)
   slab(u,v+a*d/2,up-.08,w,h+.08,.114,col)
  }
 }
 const rail=(u,v,r,L,high=1.178)=>{
  const step=L/Math.ceil(L/1.426),a=rotate(u,v,r)
  for(const dy of [.277,.868,high])slab(u,v,up+dy,L+.033,.049,.037,steel,r)
  for(let s=-L/2;s<=L*.5+.001;s+=step)slab(...a(s,0),up-.054,.044,high+.064,.049,steel,r)
 }
 for(const [u,v,w,d] of [[-122.704,123.612,30.05,35.942],[-103.62,122.54,7.36,38.026],[-86.909,117.936,13.089,53.564],[-114.296,174.539,48.374,9.221],[-122.633,149.74,29.845,6.413]])edgeBox(u,v,w,d,.476)
 for(let j=0;j<10;j++){
  const v=107.486+j*3.575
  for(const side of pair){
   const a=v+side*1.614
   roof([[-137.41,a,up+.299],[-108.006,a,up+.299],[-108.006,v,up+.717],[-137.41,v,up+.717]],j%3===1?0x52717d:0x5c7982,'plain')
   slab(-122.71,a,up+.198,29.513,.116,.241,silver)
   if(side>0)slab(-122.71,v,up+.668,29.507,.072,.178,silver)
   for(let i=0;i<=15;i++){
    const u=-137.389+1.957*i
    stick([u,a,base+up+.315],[u,v,base+up+.738],.068,steel,.063)
   }
  }
 }
 for(let j=0;j<=10;j++)slab(-122.71,105.699+j*3.575,up-.031,29.793,.328,.253,0x868d87)
 // 짙은 배수 띠, 사각 환기 설비와 연결관
 function unit(u,v,r){
  const p=rotate(u,v,r)
  slab(u,v,up-.038,1.902,.241,2.912,0x636760,r)
  slab(u,v,up+.185,1.807,.871,2.824,paint,r)
  slab(u,v,up+1.039,1.864,.114,2.862,silver,r)
  for(const j of pair){
   const q=p(0,j*.663)
   slab(...q,up+1.151,1.156,.093,1.156,0x484f51,0,pole)
   for(let i=-2;i<=2;i++)slab(...p(i*.187,j*.663),up+1.242,.018,.028,1.048,0x919c9d,r)
  }
 }
 for(let j=0;j<8;j++)for(const i of pair)unit(-103.619+i*1.693,106.969+j*4.459,0)
 for(let j=0;j<7;j++)unit(-135.163+j*4.158,149.866,right)
 for(const j of pair){
  slab(-103.62+j*.218,122.919,up+.041,.225,.326,34.527,silver)
  slab(-122.477,149.711+j*1.424,up+.058,27.039,.319,.26,silver)
  rail(-122.712,123.563+j*17.93,0,29.978)
 }
 slab(-86.909,117.923,up-.039,12.874,.155,53.399,0x8b9157)
 slab(-86.85,117.972,up+.119,1.503,.028,52.852,0xabad96)
 slab(-114.297,174.521,up-.031,48.217,.161,9.064,0x8a9053)
 for(const a of [-91.52,-82.536]){
  for(let j=0;j<27;j++){
   const v=93.038+j*1.963
   slab(a,v,up+.114,3.438,.039,1.952,noise(v,a)<.51?0x858b4e:0x8f9357)
  }
 }
 // 청회색 동선 덮개, 계단실, 지붕 난간
 slab(-119.03,163.127,up,22.862,3.461,6.058,0x7e9091)
 for(let i=0;i<15;i++){
  const u=-129.545+i*1.501
  slab(u,163.127,up+3.452,1.416,.11,5.924,0x41657a)
  for(const j of pair){
   slab(u,163.127+j*3.076,up+.389,1.411,2.811,.094,0x3f5e71)
   slab(u,163.127+j*3.131,up+1.464,1.436,.072,.044,silver)
   slab(u-.725,163.127+j*3.128,up+.184,.063,3.225,.075,silver)
  }
 }
 slab(-104.286,162.71,23.939,6.428,.134,6.057,light)
 for(const j of pair){
  slab(-104.286,162.71+j*2.896,e,2.372,2.464,.072,steel)
  for(let i=0;i<12;i++)slab(-104.286,162.71+j*2.964,e+.208+i*.159,2.296,.043,.066,paint)
 }
 rail(-108.268,123.512,right,35.763)
 rail(-115.706,169.455,0,44.132)
 rail(-93.857,116.635,right,50.027)
 for(let i=0;i<5;i++)coolers(-101.659+i*2.263,152.286,2,0,base+up-.036)
 for(let i=0;i<3;i++)coolers(-136.778,160.915+i*2.289,2,0,base+up-.033)


 finish()
}
land.extra.push(()=>{
 const x=-114.3
 panel(x,183.773,54.848,4.125,'방형',.208,0xe1ddd7,undefined,.619)
 panel(x,181.236,7.73,4.873,'방형',.218,0xd6d4cb,undefined,.374)
 dotTile(x,182.123,Math.PI/2,6.637,.239)
 dotTile(x-24.807,185.121,0,49.664,.252)
 for(const j of pair){
  const u=x+j*15.444
  pave(u,182.473,23.044,1.743,'화단',0x736547,.407)
  for(let i=0;i<12;i++){
   const a=u+(i-5.5)*1.921
   place(a,183.311,.166,1.923,.284,.146,0xb6b0aa)
   place(a,183.312,.436,1.925,.061,.18,0xd9d4c9)
   for(const q of pair){
    const t=a+q*.484,h=.462+noise(a,t)*.281
    tuft(t,182.86,ground(t,182.86)+.391,1.322,h,.726,i%4===0?0xf4d580:0xd1d497)
   }
  }
  for(let i=0;i<5;i++){
   const s=x+j*(8.365+i*3.915)
   shadeTree(s,182.536,4.14+noise(s,i)*1.256,3.356,'round',ground(s,182.536)+.351,0xf0eb9a)
  }
  blockPolygon(quad(u,182.514,23.026,1.698))
 }
 // 입구 화단 끝의 붉은 반사경. 보도와 차량이 만나는 쪽을 본다.
 const a=-117.861,b=184.947,t=.729
 const y=ground(a,b)+.222
 put(a,b,y-.109,.066,1.745,.066,0xa6412d,0,pole)
 put(a,b,y-.013,.196,.13,.196,0x5f544e,0,pole)
 obstacles(a,b,.132)
 const m=rotate(a,b,t)
 const {wall,finish}=atelier({y0:y})
 const mirror=wall(a,b,t,.813,0,2.129,0xb44028)
 const disc=(r,h,o,c)=>mirror.face(radial(0,h,r,40),o,c)
 disc(.417,1.791,-.103,0x7d3824)
 disc(.431,1.791,.036,0xc44722)
 disc(.385,1.791,.042,0x5b6973)
 disc(.372,1.791,.047,0x909c9f)
 for(let i=0;i<26;i++){
  const pt=n=>[...m(.426*Math.sin(n*.24166),-.039),y+1.791+.426*Math.cos(n*.24166)]
  stick(pt(i),pt(i+1),.032,0xc84a29,.162)
 }
 finish()
 for(const p of [[x+.474,184.34],[x+.863,185.158]]){
  const d=ground(...p)+.231
  put(...p,d-.044,.479,.057,.479,0x756759,0,pole)
  put(...p,d+.011,.416,.012,.416,0x5b534a,0,pole)
  for(let j=-2;j<=2;j++)put(p[0]+j*.058,p[1],d+.022,.016,.014,.291,0x978878,.069)
 }
 for(const side of pair){
  const u=x+side*4.102
  pruned(u,182.796,2.675,1.323,ground(u,182.796)+.37,true)
  for(let i=0;i<18;i++){
   const q=x+side*(4.379+i*1.216)
   low(q,182.521,1.429,.619,ground(q,182.521)+.393)
  }
 }
 // 정면 점자 유도선은 서쪽 횡단에서 현관 내부와 측면 보도로 연결된다.
 dotTile(-100.961,185.028,0,19.814,.25)
 for(const u of [-125.831,-133.392,-141.2])grate(u,185.909,.571,0,ground(u,185.909)+.167)


 speedTable(-149.2,189.85,Math.PI/2-.009,7.201,2.824)
})

// 민주광장과 4.18기념관 앞의 굽이. 직진용 흰 점선은 서쪽 모서리에서 끝난다.
land.court[6]=[0x517b9c,0x628cad]
land.water[7]=0x3b5242
land.paved.push((x,z)=>{
 const [u,v]=local(x,z)
 return u< -119.7&&u> -179.4&&v<226.58&&v>142.5
})
function studentCorner(){
 const p=D.roads[17][1].map(q=>local(...q)),flat=D.roads[16][1].map(q=>local(...q))
 const gate=p.concat(flat.slice(1))
 const L=follow(gate,-3.521),R=follow(gate,3.521)
 const at=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)]
 for(const chain of [L,R])for(let i=1;i<chain.length;i++){
  if(i>1&&i<5)continue
  paint(chain[i-1],chain[i],.127,0xf4f0da,.121)
 }
 const mid=[...p.slice(5),...flat.slice(1)]
 let tally=0
 for(let i=1;i<mid.length;i++){
  const a=mid[i-1],b=mid[i],len=Math.hypot(b[0]-a[0],b[1]-a[1])
  for(let z=-tally;z<len;z+=5.93)if(z+2.881>0){
   const f=at(a,b,Math.max(0,z/len)),t=at(a,b,Math.min(1,(z+2.881)/len))
   if(t[0]< -128.94&&(t[0]< -151.4||f[0]> -147))paint(f,t,.131,0xf7f5df,.129)
  }
  tally=(tally+len)%5.93
 }
 for(const v of [187.214,189.704,192.096])medianBox(-129.209,v,.931,1.042)
 for(const u of [-130.635,-142.77,-157.866,-164.466])grate(u,185.989,.696,0,ground(u,185.989)+.142)
 for(let i=0;i<3;i++)grate(-188.05,135.62+i*6.188,.721,1.571,ground(-188.05,135.62+i*6.188)+.154)
 // 서쪽 가지와의 접점, 보도 턱과 붉은 횡단면
 sideOpening([[-192.442,158.345],[-187.387,158.147],[-187.219,165.335],[-192.442,164.878]])
 const crossing=[[-189.039,153.224],[-181.107,153.229],[-180.85,160.512],[-180.23,168.999],[-187.671,169.916],[-188.519,166.263],[-193.764,165.117],[-193.941,158.102],[-188.668,157.411]]
 gardenPath(crossing,'적색포장',.134,0xefe5e1,'#c88374',.379)
 zebra(-184.871,155.531,-.009,7.291,4.676,false)
 zebra(-190.815,161.67,-1.629,6.328,4.223,false)
 zebra(-184.154,168.108,.099,7.218,4.653,false)
 for(const [a,b,r,w] of [[-184.916,152.115,-.013,7.127],[-183.59,171.261,.14,7.174],[-193.911,161.481,-1.635,5.962]]){
  const o=rotate(a,b,r)
  paint(o(-w/2,0),o(w/2,0),.244,0xf9f4de,.179)
 }
 // 보행 마당의 계단 부근은 점자선에서 유리문까지 열린다.
 const yard=[[-181.478,142.37],[-174.465,142.655],[-170.232,140.149],[-157.281,139.881],[-157.326,158.566],[-141.277,158.602],[-141.282,181.952],[-157.75,182.613],[-164.803,181.349],[-170.39,178.927],[-174.982,174.189],[-178.98,166.121],[-181.361,165.226]]
 gardenPath(yard,'방형',.202,0xe9e9e7,'#dcdedb',.736)
 const patch=[[-179.913,166.13],[-176.306,165.97],[-170.14,174.167],[-164.764,176.471],[-155.76,176.454],[-145.357,174.755],[-141.336,175.534],[-141.348,185.896],[-162.919,186.123],[-168.466,184.572],[-173.61,181.075],[-177.011,176.311]]
 gardenPath(patch,'방형',.197,0xe2e2d9,'#e0e0da',.863)
 dotTile(-167.093,149.682,0,19.389,.236)
 dotTile(-176.614,143.24,Math.PI/2,13.213,.237)
 dotTile(-178.921,136.81,0,4.956,.247)
 for(let j=0;j<7;j++){
  const v=143.993+2.708*j,u=-179.41+Math.max(0,v-156)*.109
  if(j===2||j===4)continue
  const at=rotate(u,v,.014)
  for(const [w,y,h,c] of [[.434,.198,.652,0xbebbb8],[.427,.81,.036,0xd5d4ca]])place(...at(0,0),y,w,h,w,c,0,pole)
  place(u,v,.837,.213,.168,.213,0xbdbbb9,0,ball);obstacles(u,v,.266)
 }
 for(let n=0;n<2;n++){
  const center=[-161.883+n*6.67,178.28-n*.652]
  const q=[[-4.444,.55],[-3.55,-1.075],[-1.481,-2.276],[1.58,-2.018],[3.691,-1.014],[3.221,1.281],[-1.56,1.491]].map(([u,v])=>[u+center[0],v+center[1]])
  paveBed(q)
  if(n===1)pruned(...center,3.633,5.298,ground(...center)+.279)
 }
 function paveBed(path){
  cover(path,'화단',0x91a75a,.249,.57);mapped(path,'#789455');edging([...path,path[0]],.134,.291,0xc2bfb6)
 }
 // 광장 쪽 화단과 출입구 경계
 const q=[[-179.4,135.6],[-162.72,136.05],[-161.18,142.775],[-166.43,143.968],[-172.85,143.33],[-175.31,141.88],[-179.4,141.613]]
 paveBed(q)
 for(const [u,v,h] of [[-166.16,139.46,4.721],[-173.741,139.761,4.112],[-162.569,138.362,5.286]])shadeTree(u,v,h,h*.77,'round',ground(u,v)+.2,0xced883)
 for(let j=0;j<12;j++)low(-173.865+j*.887,142.063+Math.sin(j*.349),1.145,.736,ground(-173.865+j*.887,142.22)+.206)
 for(const [u,v,r] of [[-180.027,154.021,1.571],[-165.74,185.294,.191],[-148.929,185.226,.021],[-126.683,185.309,0]])pairLamps(u,v,r,5.203)
}
land.extra.push(studentCorner)
// 굽이를 비추는 볼록거울과 좌회전 금지판. 실제 반사 시야는 질감과 밝기만 근사한다.
function bendMirror(){
 const u=-179.741,v=164.974,y=ground(u,v)+.209,r=Math.PI+.423
 const at=rotate(u,v,r),q=at(.422,.251)
 put(u,v,y-.152,.087,2.986,.087,0xae4a35,r,pole)
 put(...q,y-.168,.067,2.35,.067,0x867e6c,r,pole)
 const shape=new T.CylinderGeometry(.5,.5,1,36).rotateX(Math.PI/2)
 put(...at(0,.061),y+2.278,.967,.967,.119,0xc25839,r,shape)
 put(...at(0,.115),y+2.296,.892,.892,.107,0x9e9e94,r,shape)
 const mirror=new T.Mesh(new T.SphereGeometry(.458,24,16,0,Math.PI),new T.MeshStandardMaterial({color:0xccd3d5,roughness:.26,metalness:.84,envMapIntensity:.667}))
 mirror.position.set(...xyz(...at(0,.166),y+2.746));mirror.rotation.y=theta+r;mirror.scale.z=.259
 model.add(mirror)
 put(...q,y+1.614,.621,.621,.04,0xb91e1f,r,shape)
 board(...at(.422,.285),y+1.925,r,.616,.616,136,136,(c,w,h)=>{
  const circle=(rr,color)=>{c.fillStyle=color;c.beginPath();c.arc(w/2,h/2,rr,0,Math.PI*2);c.fill()}
  circle(67,'#c51e22');circle(53,'#fff9ef')
  c.fillStyle='#282725';c.beginPath()
  for(const [a,b] of [[75,106],[75,65],[58,65],[58,81],[28,55],[58,27],[58,45],[93,45],[93,106]])c.lineTo(a,b)
  c.closePath();c.fill()
  c.lineWidth=11;c.strokeStyle='#c51e22';c.beginPath();c.moveTo(28,27);c.lineTo(108,109);c.stroke()
 })
 obstacles(u,v,.16);obstacles(...q,.149)
 // 쌍등 아래의 회백색 박스와 작은 띠
 const p=rotate(-165.74,185.294,.191),h=ground(...p(0,0))+3.648
 put(...p(.231,.08),h,.16,.505,.15,0x88867d,.191)
 stick([...p(.132,.08),h-.022],[...p(.356,.08),h+.683],.167,0xd0d0c6,.279)
 for(const k of [.1,.25])shaft([...p(0,0),h+k],[...p(.22,.07),h+k],.037,0x686960)
}
land.extra.push(bendMirror)

// SK미래관 앞 풀코트 한 면과 독립된 반코트 두 면. 공용 운동장에는 푸른 외곽 색만 쓰고 경기 선과 농구대는 항공사진의 축으로 다시 놓는다.
land.dirt[6]=land.court[6][1]
let rimShape
function basket(u,v,r,reach){
 const at=rotate(u,v,r),base=ground(u,v)+.154,blue=0x284f96,steel=0x444a4e,white=0xf5f0e3,red=0xd45332
 const bar=(a,b,y,w,h,d,c)=>put(...at(a,b),base+y,w,h,d,c,r)
 const q=(a,b,h)=>[...at(a,b),base+h]
 bar(0,-.027,-.067,1.228,.189,.786,0x4f5158)
 bar(0,0,.114,.192,3.432,.134,steel)
 bar(0,-.095,.116,.782,1.855,.429,blue)
 for(const s of pair){
  bar(s*.378,-.096,.147,.088,1.739,.478,0x3159a4)
  bar(.485*s,-.078,.121,.072,.072,.641,steel)
  stick(q(s*.524,.067,.157),q(s*.139,-.008,2.387),.067,0x36558b)
  stick(q(0,.048,2.436),q(s*.447,reach-.146,3.315),.073,steel)
  stick(q(s*.048,.024,3.456),q(s*.66,reach-.095,3.687),.072,steel)
 }
 stick(q(0,.045,3.331),q(0,reach,3.336),.121,steel,.135)
 bar(0,reach-.042,2.911,1.816,1.088,.087,0xdbdfdb)
 for(const s of pair){
  bar(s*.865,reach+.006,2.911,.064,1.088,.036,white)
  bar(s*.297,reach+.013,3.062,.043,.451,.019,0x953f32)
  bar(0,reach+.008,3.433+s*.513,1.815,.054,.027,white)
  bar(0,reach+.018,3.278+.215*s,.638,.042,.026,0x983a2d)
  bar(0,reach-.132,3.419+s*.435,1.811,.052,.09,steel)
 }
 bar(0,reach-.018,2.884,1.842,.112,.156,blue)
 bar(0,reach+.086,3.019,.148,.065,.181,red)
 // 농구 골대의 테는 수평이고 아랫끝은 좁다. 흰 줄을 두 방향으로 엇갈리게 묶는다.
 if(!rimShape)rimShape=new T.TorusGeometry(.229,.014,6,28).rotateX(Math.PI*.5)
 put(...at(0,reach+.376),base+2.553,1,1,1,red,0,rimShape)
 const pt=(j,k)=>{
  const a=(j+k*.5)*Math.PI/6,d=[.228,.193,.141,.129,.135][k]
  return q(Math.sin(a)*d,reach+.376+d*Math.cos(a),3.049-k*.103)
 }
 for(let j=0;j<12;j++){
  for(let k=0;k<4;k++)for(let m=0;m<2;m++)stick(pt(j,k),pt(j-m,k+1),.008,white)
  stick(pt(j,4),pt(j+1,4),.009,white)
 }
 blockPolygon(quad(...at(0,-.047),1.195,.759,r))
}
function basketball(){
 const blue=0x517899,edge=0x6491a8,cream=0x82928c,line=0xe5e7dc
 // 틀의 장축 양끝을 기준으로 그린다. 중앙선 양쪽의 3점선은 백보드부터 수직으로 이어진다.
 const full=rotate(-140.76,212.578,.008)
 gardenPath(quad(-140.76,212.578,17.22,31.427,.008),'선',.123,edge,'#6a92a5',1.436)
 gardenPath(quad(-140.76,212.578,14.722,26.71,.008),'선',.151,blue,'#587e9b',1.021)
 const paintRun=(path,w=.079,col=line,off=.186)=>{
  for(let i=1;i<path.length;i++)paint(path[i-1],path[i],w,col,off)
 }
 const arc=(p,x,z,r,a,b,n)=>paintRun(Array.from({length:n+1},(_,j)=>p(x+r*Math.cos(a+(b-a)*j/n),z+r*Math.sin(a+(b-a)*j/n))))
 function key(u,v,r,half,reach){
  const p=rotate(u,v,r),w=half?6.924:7.345
  const lineAt=(...xy)=>paintRun(xy.map(x=>p(...x)))
  const key=quad(...p(0,2.781),4.284,5.562,r)
  cover(key,'선',cream,.172,.866,false)
  lineAt([-w,half?10.315:13.344],[-w,0],[w,0],[w,half?10.315:13.344])
  lineAt([-2.146,0],[-2.146,5.561],[2.146,5.561],[2.146,0])
  arc(p,0,5.565,1.77,0,Math.PI*2,38)
  arc(p,0,1.493,6.34,0,Math.PI,46)
  for(const s of pair){
   lineAt([s*6.344,0],[s*6.344,1.493])
   for(const t of [1.807,2.778,3.601,4.579])lineAt([s*2.147,t],[s*2.369,t])
  }
  if(half)lineAt([-w,10.315],[w,10.315])
  basket(...p(0,-reach+.974),r,reach)
 }
 for(const s of pair)key(...full(0,13.343*s),s===1?.008+Math.PI:.008,false,1.996)
 paintRun([full(-7.369,0),full(7.369,0)])
 arc(full,0,0,1.786,0,6.283,40)
 // 반코트의 지주 뒤쪽에 출차로 옹벽이 휘어 나온다. 통로가 가장 좁은 지점은 첫째 골대 뒤다.
 const apron=[[-132.947,196.996],[-123.412,196.907],[-122.362,199.785],[-121.124,203.391],[-120.814,206.097],[-119.875,208.975],[-119.911,228.669],[-132.887,228.54]]
 gardenPath(apron,'선',.13,edge,'#6a92a5',1.274)
 for(const [u,v] of [[-121.407,205.287],[-121.595,221.319]]){
  const r=-1.583,p=rotate(u,v,r)
  gardenPath(quad(...p(0,5.942),13.926,10.365,r),'선',.154,blue,'#587e9b',1.042)
  key(...p(0,.793),r,true,1.767)
 }
 // 두 면 사이 붉은색 그늘막. 지붕은 짧은 양쪽 사면과 마루가 있는 천막이다.
 const mid=rotate(-121.467,213.955,1.569),y=ground(-121.467,213.955)+.163
 for(const s of pair){
  for(const f of pair)put(...mid(2.754*s,1.094*f),y-.126,.065,2.485,.069,0x777e74,1.569)
  for(let j=0;j<7;j++){
    stick([...mid(j*.87-2.61,1.391*s),y+2.391],[...mid(j*.87-2.61,0),y+2.956],.056,j%2?0xb63a32:0xc14435,.873)
   put(...mid(j*.87-2.61,.706*s),y+2.349,.04,.053,1.456,0x9e4336,1.569)
  }
  put(...mid(0,1.384*s),y+2.124,6.112,.266,.044,0xb12e2d,1.569)
  put(...mid(3.03*s,0),y+2.139,.056,.26,2.754,0xa43932,1.569)
  seat(...mid(s*1.449,.471),1.569,false,2.55,y)
 }
}

land.extra.push(basketball)
// 녹색의 가는 철사망은 실제로 틈이 남도록 그린다.
const wireFaces=[]
function greenGuard(path,height=1.35,green=0x456449){
 const p=([u,v],h)=>[u,v,ground(u,v)+.148+h]
 const solid=(a,b,w=.127)=>{
  const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)
  blockPolygon(quad(...between(a,b,.5),l+.011,w,-Math.atan2(dz,dx)))
 }
 let dx=0
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],len=Math.hypot(a[0]-b[0],a[1]-b[1]),n=Math.max(1,Math.ceil(len/2.19))
  for(let j=0;j<n;j++){
   const x=between(a,b,j/n),z=between(a,b,(j+1)/n)
   for(const y of j===n-1&&i===path.length-1?[x,z]:[x]){
    place(...y,-.076,.076,height+.312,.076,green,0,pole)
    place(...y,height+.218,.094,.037,.094,green,0,pole)
   }
   for(const h of [.112,height*.528,height])stick(p(x,h),p(z,h),.024,green)
   const k=len/n
   for(const [q,u,v] of [[x,0,.096],[x,0,height],[z,k,height],[z,k,height],[z,k,.096],[x,0,.096]]){
    wireFaces.push([...xyz(...p(q,v)),(dx+u)*13,v*9.3])
   }
   dx+=k
   solid(x,z)
  }
 }
}
function joinWires(){
 if(!wireFaces.length)return
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(wireFaces.flatMap(t=>t.slice(0,3)),3))
 g.setAttribute('uv',new T.Float32BufferAttribute(wireFaces.flatMap(t=>t.slice(3)),2))
 g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshStandardMaterial({map:meshTexture(),color:0x537c4c,transparent:true,alphaTest:.075,side:T.DoubleSide,roughness:.9,depthWrite:false}))
 m.receiveShadow=true;model.add(m);wireFaces.length=0
}
// 보도에서 보이는 세 틀의 가로 현수막. 9월 거리 사진에서 읽히는 부분과 선의 굵기, 글줄 높이만 옮긴다.
function bannerArt(n){
 const maroon='#8f2b45',yellow='#fcdb68',cream='#fff5df',ink='#372834'
 const backgrounds=[['#912948','#f5ebde','#f2eced','#faefe8','#eee6ed'],['#9e324a','#972944','#922640','#742539','#1e2022'],['#29365f','#eee9e6','#f9f4eb','#f4cf41','#722f46']]
 const textRows=[
  [['경영학'],['KU-AI 비즈니스 모델 경진대회 및 데모데이'],['고려대학교'],[],['신입사원 채용']],
  [['2026년 공인회계사 (CPA) 역대 최다 합격','11년 연속 독보적 1위'],['고려대학교, QS 세계 52위 · 3년 연속 역대 최고 순위 경신!','Korea University Breaks Its Own Record'],['고려대학교, 역대 최고 성과 달성','THE 세계대학 영향력평가 12위'],['2026년도 4단계 BK21 대학원혁신지원사업 연차평가 1위','역대 최고 점수 달성!!'],['커리어의 정답']],
  [[],['질서 이후의 질서'],['신입생 모집'],['이마트 신입사원 채용 설명회'],['Special Lecture and Cultural Exchange']]
 ]
 return (c,w,h)=>{
  const dy=h/5
  for(let j=0;j<5;j++){
   const y=j*dy,cloth=backgrounds[n][j],light=n===1||n===0&&j===0||n===2&&!(j>0&&j<4)
   c.fillStyle=cloth;c.fillRect(0,y,w,dy-4)
   c.fillStyle=light?'#ffffff17':'#96103210'
   c.beginPath();c.moveTo(w*.17,y);c.lineTo(w*.216,y+dy-5);c.lineTo(w*.039,y+dy-5);c.fill()
   c.fillStyle=light?'#f3e7bb62':'#7e234c55'
   c.fillRect(0,y+dy-8,w,1.6);c.fillRect(0,y+1,w,1.3)
   if(n===2&&j===0){
    letters(c,'AI TECH DAY',w*.386,y+dy*.396,dy*.402,cream,1.11)
    letters(c,'2026',w*.707,y+dy*.396,dy*.402,yellow,1.03)
   }else if(n===0&&j===3){
    letters(c,'KU',w*.291,y+dy*.407,dy*.424,ink,1.156)
    letters(c,'Mobile',w*.467,y+dy*.413,dy*.428,maroon,1.236)
   }else{
    const lines=textRows[n][j]
    for(let k=0;k<lines.length;k++){
     const sz=lines.length===1?dy*.388:k===1&&j===0?dy*.37:dy*.282
     c.save()
     c.fillStyle=light?k===0&&j===0?yellow:cream:j%2?ink:maroon
     c.font=(k===1?900:800)+' '+sz+'px "Apple SD Gothic Neo","Malgun Gothic",sans-serif'
     c.translate(w*.51,y+dy*(lines.length===1?.434:k===0?.244:.618))
     c.scale(1.11,.99);c.letterSpacing='-0.28px'
     c.fillText(lines[k],0,0,w*.687);c.restore()
    }
   }
   if(n===1||j===4){
    c.fillStyle=light?'#fffcdeae':'#8725389c'
    c.beginPath()
    for(const [x,z] of [[0,0],[.045,0],[.042,.315],[.022,.47],[.005,.315]])c.lineTo((x+.041)*w,y+(.203+z)*dy)
    c.closePath();c.fill()
    letters(c,'K',w*.064,y+.379*dy,.23*dy,cloth,1)
   }
   const rnd=noise(j,n)
   c.fillStyle=light?'#ffffff67':'#47214181'
   for(let k=0;k<4;k++)c.fillRect(.809*w,y+dy*(.22+k*.111),w*(.064+rnd*.049),1.532)
   for(let k=0;k<8;k++)c.fillRect(w*(.279+k*.044),y+dy*.77,(.021+.016*noise(j,k))*w,1.4)
  }
 }
}
function courtBoards(){
 const metal=0x9b9d96
 for(let n=0;n<3;n++){
  const u=-144.66+n*7.19,v=196.851-n*.095,r=Math.PI+.011
  const mid=rotate(u,v,r),y=ground(u,v)+.126,top=4.174+(n===0?.511:0)
  for(const s of pair){
   for(const offset of [-.114,.112]){
    put(...mid(s*3.184+offset,0),y-.141,.049,top+.141,.049,metal,r,pole)
    put(...mid(s*3.184+offset,0),y+top-.01,.088,.046,.088,metal,r,ball)
   }
   for(let j=0;j<15;j++)put(...mid(s*3.184,0),y+.118+j*.274,.253,.034,.037,metal,r)
  }
  for(const h of [.232,top])put(u,v,y+h,6.624,.059,.054,metal,r)
  if(!n){
   put(...mid(0,.012),y+3.965,6.64,.047,.054,metal,r)
   for(const s of pair)stick([...mid(.579*s,.017),y+top],[...mid(0,.017),y+top-.413],.034,metal)
  }
  for(let j=0;j<5;j++){
   for(const s of pair)put(...mid(s*2.967,0),y+.474+j*.715,.034,.686,.062,metal,r)
   put(...mid(0,-.018),y+.47+j*.715,5.965,.658,.039,n===1?j===4?0x27272b:0x9b3751:0xdcd6cb,r)
   for(const s of pair)for(const k of [0,.648])stick([...mid(2.953*s,.03),y+.488+k+j*.715],[...mid(3.16*s,0),y+.462+k+j*.715],.019,0xbebdae)
  }
  board(...mid(0,.031),y+2.267,r,5.958,3.575,609,370,bannerArt(n))
  blockPolygon(quad(u,v,6.601,.112,r))
 }
 greenGuard([[-150.035,197.343],[-137.89,197.254],[-126.324,197.107]],1.364)
 for(let i=0;i<16;i++){
  const u=-149.177+i*1.475
  low(u,197.012+.082*noise(i,2),1.591,.34+noise(1,i)*.224)
 }
 dotTile(-140.794,194.951,.009,36.008,.253)
}
land.extra.push(courtBoards)
// 보도와 4.18기념관 방향 마당의 경계. 큰 나무에 검은 줄기 보호대가 감긴다.
function roadsideTrees(){
 const area=[[-178.424,191.316],[-172.652,194.81],[-169.334,195.972],[-161.751,196.172],[-152.94,196.077],[-149.13,196.415],[-148.78,211.13],[-153.233,212.863],[-178.378,212.126]]
 gardenPath(area,'방형',.151,0xeee9df,'#dbdbd1',.829)
 panel(-150.517,205.867,3.448,20.399,'방형',.154,0xe6e9e5,'#dcddd6',.856)
 panel(-124.348,197.441,4.31,3.857,'방형',.112,0xe3e2e1,'#e0dbda',.768)
 const edge=[[-158.658,196.611],[-154.019,196.471],[-152.246,197.861],[-151.247,200.857],[-151.449,205.033],[-152.734,206.853],[-157.449,207.229],[-158.764,205.217],[-159.429,200.839]]
 cover(edge,'화단',0x9d9d78,.186,.73)
 const oldSeed=seed
 seed=834
 for(let j=0;j<edge.length;j++){
  const a=edge[j],b=edge[(j+1)%edge.length]
  const m=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.337)
  for(let i=0;i<m;i++){
   const [u,v]=between(a,b,(i+.452)/m)
   const [x,z]=point(u,v)
   stone(x,ground(u,v)+.451,z,1.464,.938+noise(i,j)*.37,1.054,noise(j,i)>.55?0x77736b:0x918d8a,theta-Math.atan2(b[1]-a[1],b[0]-a[0]))
   low(u,v+.421,1.426,.525)
  }
 }
 seed=oldSeed
 blockPolygon(edge)
 for(const [u,v,h,w] of [[-154.778,198.874,16.087,12.18],[-155.122,204.132,15.056,11.784]]){
  const y=ground(u,v)+.174
  shadeTree(u,v,h,w,'wide',y,0xb2c889)
  put(u,v,y,.983,.893,1.026,0x413b37,0,pole)
  for(const a of [.133,.567,.734])put(u,v,y+a,.996,.036,1.037,0x222627,0,pole)
 }
 // 차도 경계에 박은 ㄷ자형 말뚝과 기념관 앞 흰색·적색 펜스
 for(const u of [-157.869,-159.332,-160.813,-162.309]){
  const v=193.978+(u+158)*.008,h=ground(u,v)+.232
  for(const s of pair){
   put(u+s*.459,v,h-.119,.058,.527,.059,0x979994,0,pole)
   put(u+s*.459,v,h+.206,.069,.102,.069,0xf5bd42,0,pole)
   shaft([u+s*.459,v,h+.407],[u+s*.378,v,h+.512],.057,0x969691)
  }
  shaft([u-.393,v,h+.512],[u+.393,v,h+.512],.057,0x949999)
  blockPolygon(quad(u,v,.998,.128))
 }
 for(let j=0;j<6;j++){
  const u=-163.199,v=197.591+1.676*j,y=ground(u,v)+.187
  put(u,v,y+.102,.463,.534,1.629,j%2===1?0xe6ddcf:0xc94937)
  put(u,v,y-.035,.56,.197,1.647,j%2===1?0xf5eee1:0xc54531)
  put(u,v,y+.629,.257,.201,1.609,j%2===1?0xdbd8ca:0xc5412e)
  for(const s of pair)put(u+s*.244,v,y+.404,.029,.086,1.253,0xe8dfc7)
  blockPolygon(quad(u,v,.524,1.686))
 }
 // 코트 아래까지 연결되는 담장과 바깥쪽 보행 띠
 const wall=[[-120.61,235.951],[-129.844,236.369],[-150.452,236.994],[-163.861,237.101]]
 fenceWall(wall)
 pavingStrip(wall,follow(wall,-1.92),'방형',0xf1e5d7,.153,'#e4e0d7')
 for(let j=0;j<29;j++){
  const u=-121.224-j*1.487,v=235.18+Math.sin(j*.06)*1.152
  low(u,v,2.088,1.391+noise(j,v)*.731)
  if(j%3===0)shadeTree(u,v-1.287-noise(v,j),9.889+noise(4,u)*5.007,7.984+noise(j,v)*3.802,j%2?'round':'wide',ground(u,v),j%2?0x9fba79:0xa1b28a)
 }
 for(let i=0;i<7;i++){
  const u=-143.03-i*2.089,v=230.383-Math.sin(i*.37)*2.691
  if(i!==3)pruned(u,v,8.816+noise(i,v)*4.712,8.995,ground(u,v),true)
  low(u+.89,v,3.63,1.482+noise(2,i))
 }
}
land.extra.push(roadsideTrees)

// 정문 남서쪽 호랑이길. 폭은 양쪽 경계석이 보이는 진입부에서 재고 숲속은 추정한다.
// 수변 남쪽을 지나는 길 끝은 석축 안쪽에 남겨 둔다.
const tigerTrails=[
 [[-123.576,195.721],[-123.409,197.607],[-122.524,199.506],[-121.463,201.419],[-120.939,202.926],[-120.54,204.544],[-120.212,206.027],[-119.832,207.362],[-119.066,209.041],[-118.34,210.847],[-117.582,213.787],[-117.594,218.03],[-117.846,226.186],[-117.703,228.791],[-116.863,230.631],[-115.38,231.537],[-112.767,231.867],[-96.29,232.039],[-87.009,231.513],[-82.214,230.884],[-77.489,229.53],[-72.534,227.071],[-70.211,226.457],[-67.187,226.441],[-54.869,228.132],[-45.201,228.587],[-37.386,228.565],[-35.507,228.226],[-33.107,226.995],[-31.003,224.979],[-30.09,222.949],[-29.984,220.994],[-30.879,215.691],[-30.56,214.026],[-30.93,211.536],[-30.949,209.614],[-30.386,208.334],[-29.263,207.841],[-28.202,206.886]],
 [[-49.763,194.783],[-49.089,196.28],[-47.958,198.549],[-45.252,201.444],[-41.484,203.404],[-37.924,204.728],[-35.363,205.81],[-33.52,207.175],[-32.327,209.313],[-31.691,212.297],[-30.879,215.691]],
 [[-70.562,193.459],[-71.058,196.094],[-71.746,198.354],[-71.711,199.809],[-71.039,201.651],[-69.274,202.919],[-65.034,203.087],[-53.195,202.773],[-51.077,203.515],[-41.319,212.29],[-37.449,214.062],[-30.879,215.691]],
 [[-85.384,195.371],[-84.788,197.318],[-84.226,199.524],[-83.231,201.737],[-81.306,203.151],[-78.626,203.636],[-74.721,203.917],[-71.966,203.574],[-69.274,202.919]]
]
function trailRadius(n,j){
 if(n===0)return [1.143,1.126,1.076,.77,.629,.545,.621,.708,.829,1.031][j]??(j>32?.932:1.166)
 if(n===3)return [1.817,1.306,1.245,1.192][j]??1.165
 if(n===2)return j<3?1.438:1.096
 return j<2?1.354:1.074
}
function inTrail(u,v,extra){
 if(u> -17||v<188||v>240||u< -132)return false
 for(const [n,path] of tigerTrails.entries())for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],a=path[i][0]-x,b=path[i][1]-z,r=extra+Math.max(trailRadius(n,i-1),trailRadius(n,i))
  if(Math.abs(x-u)>Math.abs(a)+r||Math.abs(z-v)>Math.abs(b)+r)continue
  const k=Math.max(0,Math.min(1,((u-x)*a+(v-z)*b)/(a*a+b*b)))
  if((x+k*a-u)**2+(z+k*b-v)**2<r*r)return true
 }
 return false
}
function tigerWalk(){
 for(const [n,path] of tigerTrails.entries()){
  const left=follow(path,j=>trailRadius(n,j)),right=follow(path,j=>-trailRadius(n,j))
  // 폭이 바뀌는 굽이마다 양쪽 끝점을 공유한다. 옆 조각도 같은 6칸으로 나눠 틈이 없게 한다.
  for(let i=1;i<path.length;i++){
   const q=[left[i-1],left[i],right[i],right[i-1]],h=.158+n*.007
   cover(q,'방형',[0xbcbcb5,0xb4b7b1,0xc3beba,0x999b9a][n],h,.738,true,6)
   mapped(q,'#b5b1a8');walkArea(q,h)
  }
  // 교차하는 길로 가는 면에는 긴 턱을 두지 않는다.
  for(const q of [left,right]){
   if(!n){edging(q.slice(2,31),.111,.177,0xbdb9a7);edging(q.slice(33),.119,.171)}
   else edging(q.slice(1,-1),.114,.187,0xbebcb7)
  }
 }
 const [a,,c]=tigerTrails
 for(const [p,q] of [[a,32],[c,5]]){
  const t=radial(...p[q],1.47,15)
  gardenPath(t,'방형',.189,0xc4c5c1,'#c0bbb5',.64)
 }
 // 9월 보도에서 보이는 양쪽 등, 세로 초록 철망과 네모 돌 의자.
 greenGuard([[-86.625,199.448],[-86.217,201.638],[-85.346,203.233]],1.409,0x548436)
 for(const [u,v,r,h] of [[-82.736,197.464,-.155,4.195],[-70.698,205.259,.086,4.536],[-40.758,205.961,-.584,4.418]])pairLamps(u,v,r,h)
 for(const [u,v,r,len] of [[-85.027,202.355,1.981,1.794],[-81.23,201.122,-.294,1.776],[-74.674,205.899,-.13,1.846],[-54.414,200.744,.037,1.85]]){
  const y=ground(u,v)+.113
  put(u,v,y-.217,len,.652,.568,0xb7b29f,r)
  put(u,v,y+.425,len+.017,.032,.586,0xc6c1ad,r)
  blockPolygon(quad(u,v,len,.627,r))
 }
 for(const [u,v,h,w] of [[-87.822,197.787,5.883,5.144],[-89.427,201.349,7.605,7.248],[-81.773,198.079,6.187,5.399],[-78.145,200.618,6.423,5.761]]){
  pruned(u,v,h,w,ground(u,v),true)
  obstacles(u,v,.219)
 }
}
function pondBank(){
 const water=D.areas[7],bank=water[1].map(a=>local(...a)),y=water.level
 if(!Number.isFinite(y))throw Error('생태연못 수위 확인 필요')
 blockPolygon(bank)
 // 이 작은 수면은 큰 나무와 석축 아래 가린 부분이 넓어 푸른 하늘의 반사를 줄인다.
 for(const m of model.children)if(m.geometry?.attributes?.aShore){
  const p=m.geometry.attributes.position
  if(Math.abs(p.getY(0)-y)>.001||edgeDistance(water[1],p.getX(0),p.getZ(0))>33)continue
  m.material.color.setHex(0x839576)
  m.material.envMapIntensity=.468
  m.material.roughness=.34
  m.material.normalScale.set(.081,.081)
 }
 // 수면의 흙과 지면의 얇은 틈을 메우고 안쪽으로 내려간다. 잔석은 공용 호안, 큰 바위만 실사와 대조해 따로 놓는다.
 const ring=[bank.at(-1),...bank,bank[0]]
 const outer=follow(ring,-1.292).slice(1,-1),inner=follow(ring,.441).slice(1,-1)
 const lip=(u,v)=>{
  const [x,z]=point(u,v),d=edgeDistance(water[1],x,z),h=ground(u,v)
  if(inside(water[1],x,z))return lerp(y+.105,y-.401,Math.min(1,d/.41))
  return lerp(Math.max(h+.009,y+.139),h-.076,smooth(d/1.146))
 }
 for(let i=0;i<bank.length;i++){
  const k=(i+1)%bank.length
  const q=[outer[i],outer[k],inner[k],inner[i]]
  cover(q,'화단',0xbcb68a,lip,.244)
  walkArea(q,lip)
 }
 const oldSeed=seed
 seed=905
 for(const j of [0,1,3,5,6,8,9,10,13,14,15,17,19,20,21]){
  const [u,v]=between(bank[j],outer[j],.244),[x,z]=point(u,v)
  const d=1.025+noise(j,u)*.643
  stone(x,Math.max(y+.216,ground(u,v)+.033),z,d*1.443,.717+noise(j,v)*.843,d,noise(v,u)>.542?0xa8a097:0x817b71,theta+.562*noise(u,v))
  const p=between(bank[j],outer[j],.796)
  if(!inTrail(...p,.6))tuft(...p,Math.max(ground(...p),y)-.017,d,d*.67,d,0x91a478)
  const center=between(bank[j],inner[j],.782)
  for(let k=0;k<6;k++){
   const x=center[0]+noise(k,j)*.592,v=center[1]+noise(j,k)*.356
   shaft([x,v,y-.233],[x-.081+noise(k,v)*.167,v+.057,y+.149+noise(j,k)*.451],.021,0x648043,.66)
  }
 }
 seed=oldSeed
 for(const [u,v,h,w] of [[-116.266,218.607,10.62,7.868],[-115.163,225.968,13.513,9.256],[-110.73,218.219,11.394,8.45],[-105.385,216.203,12.398,9.857],[-101.47,217.489,14.194,9.248],[-95.743,216.098,13.273,9.872],[-90.712,216.895,11.084,9.519],[-83.244,219.168,9.617,7.797],[-81.332,225.879,13.174,10.35],[-86.72,233.407,11.197,8.821],[-98,233.874,11.371,8.323],[-110.153,234.305,12.319,9.09]]){
  if(inTrail(u,v,.45))continue
  if(u> -100)shadeTree(u,v,h,w,'wide',ground(u,v),0xacc780)
  else pruned(u,v,h,w,ground(u,v),true)
  for(let i=0;i<4;i++){
   const q=[u+Math.cos(i*1.572)*1.451,v+Math.sin(i*1.572)*1.419]
   if(!inTrail(...q,1.081)&&!inside(water[1],...point(...q)))low(...q,1.991,1.174+noise(i,v))
  }
 }
}
land.extra.push(tigerWalk,pondBank)

// 전역을 먼저 확인하는 독립 체험용. 기존 설계 네 동 뒤에만 추가하고 조사 번호로 구분한다.
// 높이 후보의 기준은 정면 출입구. 산지에 걸리는 후면은 최고 지면 위에 처마를 둔다.
const ext=D.supplement
const surveyId=h=>D.comparison.findIndex(row=>row.survey===h)
const estimateDesign=(k)=>{
 const rec=D.comparison[k.id],{front:j,offset:s,h:n,survey:h,form,mat,small}=rec
 const e=k.edge(j),root=level(...e.at(s,1.2))-k.y0
 const y=Math.max(root+rec.height,Math.max(...k.p.map(pt=>level(...pt)))-k.y0+(small?1.8:3.3))
 const story=rec.height/n,doorWidth=Math.max(.78,Math.min(small?1.34:n<3?3.21:4.66,e.L-Math.abs(s)*2-.82))
 const color=Number.parseInt(rec.roof.slice(1),16),side=mat+'/'+form+'/'+story.toFixed(3)
 const granite=0xc8c4bc,trim=0xa5abad,wh=0xe2e0da,ink=0x485259,glass=0x557180
 const stone=[0,14,17,18,19,20,21,23,29,31,37,38,40,56,65,74,77,78,83,84,93,112].includes(h)
 const unit=[58,59,60,61,62,63,82,97,98].includes(h)
 const shiny=[13,24,27,32,34,35,41,42,44,55,66,69,72,73,80,85,101,127].includes(h)
 const simple=[15,22,25,26,87,88,116].includes(h)
 const skylight=[87,88,116].includes(h)
 const faces={all:side}
 if(n>=3&&e.L>10&&h!==26&&!unit&&h!==113)faces[j]=[[Math.max(root+3.61,y-(n-1)*story),'granite/shop/'+story.toFixed(2)],[y,side]]
 if(!small&&!unit&&!stone&&n>2&&shiny)k.p.forEach((p,a)=>{
  const w=k.edge(a).L
  if(a!==j&&w>7&&w<22&&((a+h)%2===0||h===69))faces[a]=h===32?'smoke/cw/3.45':'azure/cw/'+story
 })
 k.mass(k.p,0,y,faces,{roof:color,cope:skylight?0xd0dbdb:stone?0xc4c0b6:0xb4bab9,parapet:skylight?0:.16,autoRoof:!simple&&!small&&h!==113,round:h===1||h===15||h===22})
 const entryCap=Math.min(3.28,rec.approach*.32),P=Math.min(e.L/2-Math.abs(s)-.3,doorWidth*.5+1.83)
 if(!small){
  for(let a=0;a<k.p.length;a++){
   const E=k.edge(a),W=E.L/2
   if(E.L<5.1)continue
   const low=Math.min(root-.3,...[-W,0,W].map(x=>level(...E.at(x,.25))-k.y0-.21))
   if(stone){
    // 벽마다 현관 기둥과 창 아래 띠의 길이를 따로 맞춘다.
    k.box(a,0,.047,y-.81,E.L+.12,.18,.34,granite)
    k.box(a,0,.057,y-.52,E.L+.16,.086,.4,wh)
    if(n>1&&y-story>low+1.2)k.box(a,0,.053,y-(n-1)*story-.14,E.L,.225,.34,granite)
    if(E.L>10){
     const count=Math.ceil(E.L/(h===74?6.7:8.8))
     for(let cell=0;cell<=count;cell++){
      const t=-W+.32+(E.L-.64)*cell/count
      if(a===j&&Math.abs(t-s)<doorWidth/2+.63)continue
      const end=cell===0||cell===count,off=end?.22:.1,w=end?.64:.41
      k.box(a,t,off,low,w,y-low+.32,off*2+.17,cell%2?0xb4afa8:0xc3beb5)
      k.box(a,t,off,y+.16,w+.15,.19,off*2+.42,wh)
     }
    }
   }else if(shiny&&E.L>9){
    if([32,34,41,42,55,72,73,127].includes(h)){
     const gap=h===72?2.52:4.95,N=Math.floor(E.L/gap)
     for(let m=0;m<N;m++){
      const t=-W+(m+.5)*E.L/N
      k.box(a,t,.21,y-story*(n-1),h===72?.165:.285,(n-1)*story+.28,.58,h===32?0x88827b:h===72?0xabb4b8:wh)
     }
    }
    if(h!==72&&h!==32)for(let m=1;m<n;m++)k.box(a,0,.106,y-story*m-.06,E.L+.185,.17,.36,m%3===0?wh:trim)
    k.box(a,0,.18,y-.48,E.L+.61,.55,.74,wh)
   }else if(unit&&E.L>9){
    for(let m=1;m<n;m++)k.box(a,0,.06,y-story*m-.155,E.L,.28,.48,0xd2d1c9)
    for(const sg of pair)k.box(a,sg*(W-.53),.055,low,.85,y-low,.3,0xddd7cc)
    if([61,82,98].includes(h))for(let m=1;m<n;m++){
     k.box(a,0,.32,y-story*m+.96,E.L,.087,.083,ink)
     k.box(a,0,.32,y-story*m+.49,E.L,.052,.067,trim)
    }
   }else if(h===26){
    for(let m=1;m<n;m++){
     k.box(a,0,.08,y-story*m-.31,E.L,.47,.61,0xb7bbb7)
     k.box(a,0,.207,y-story*m+.54,E.L,.41,.3,0x5f6b70)
    }
    k.fins(a,-W+.48,W-.48,Math.ceil(W/3.7)+1,low,y-low,.49,.66,.18,0xc9cbc8)
   }else if(skylight){
    k.fins(a,-W+.1,W-.1,1+Math.round(E.L/2.7),low,y-low,.122,.16,.09,0xc9d6d5)
    k.box(a,0,.043,y/2,E.L,.18,.15,0xc5cdd0)
   }else if(!simple&&E.L>10&&n>=2){
    k.box(a,0,.085,y-.44,E.L,.33,.45,0xb4b1ab)
    if(![7,57,76].includes(h))for(let m=1;m<n;m++)k.box(a,0,.041,y-story*m-.05,E.L,.137,.234,0xc8c8c1)
   }
  }
  if(P>doorWidth/2+.4&&n>1&&h!==113&&h!==26){
   const top=stone?4.43:Math.min(n*story-.34,shiny?Math.max(4.68,story*2):4)
   const tone=stone?granite:shiny?ink:trim
   const bays=[]
   for(let lo=.11;lo<top-.1;lo+=3.72)bays.push([root+lo,root+Math.min(lo+3.66,top),0])
   real.curtain(real.frame(e,k.y0),s-P,s+P,bays,{o:.15,pitch:1.35,seed:h})
   for(const sg of pair){
    k.box(j,s+sg*P,.33,root-.25,.38,top+.47,.9,tone)
    if(stone)k.box(j,s+sg*P,.45,root+top-.56,.53,.28,1.21,wh)
   }
   k.box(j,s,.367,root+top,2*P+.54,.33,1.09,tone)
   if(stone&&rec.approach>5){
    k.box(j,s,1.33,root+3.55,2*P+.71,.31,2.76,granite)
    for(const sg of pair)k.box(j,s+(P-.14)*sg,2.23,root-.32,.54,3.93,.54,granite)
   }
  }
 }
 if(small&&k.p.length===4&&e.L>2.6)k.gable(k.p,j,y,Math.min(1.2,e.L*.15),0x74828a,.28)
 k.door(j,s,.231,{w:doorWidth,h:small?2.19:2.79,canopy:small?.59:h===26?0:stone?1.67:entryCap,known:rec.marked,path:Math.max(1.5,doorWidth+.42),approach:rec.approach})
}
D.comparison.forEach((rec,i)=>{if(i>=4)designs[i]=estimateDesign})
stadium(ext.트랙,ext.내야,{lanes:6,lane:1.064})
for(const [idx,[kind,p]] of D.areas.entries())if(idx>=8&&kind==='pitch'&&idx!==ext.내야)land.level.push(idx)


// 독립 사본의 구역 이동과 대조 상태. 명칭과 원장 번호는 그대로 두고 구분표를 덧붙인다.
queueMicrotask(()=>{
 const style=document.createElement('style')
 style.textContent=`
 #looks #ku-open{display:flex;gap:7px;align-items:center;background:#881331;color:#fff;padding:0 14px;margin-right:3px}
 #looks #ku-open:hover,#looks #ku-open[aria-expanded=true]{background:#661029}
 #ku-open svg{width:14px;height:14px;stroke:currentColor;stroke-width:2.2;fill:none}
 #ku-nav{position:fixed;z-index:8;top:78px;right:16px;width:min(344px,calc(100vw - 24px));padding:12px;overflow:auto;max-height:calc(100dvh - 102px);overscroll-behavior:contain;text-align:left}
 #ku-nav strong{display:block;font-size:18px;line-height:1.35;padding:5px 7px 7px;letter-spacing:-.03em}
 #ku-nav .legend{color:#51585c;font-size:13px;line-height:1.66;margin:0 7px 8px}
 #ku-nav .legend b{white-space:nowrap;margin-right:10px;font-weight:700}
 #ku-nav .legend small{display:block;color:#53585b;font-size:12px}
 #ku-nav .ku-rows{border-top:1px solid #e7e5e3;padding-top:6px}
 #ku-nav .ku-rows button{width:100%;min-height:43px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 7px;text-align:left;border-radius:7px;font-size:15px;font-weight:700}
 #ku-nav button:hover,#ku-nav button:focus-visible{background:#f8eff0;color:#821332}
 #ku-nav .ku-rows small{font-size:12px;color:#636768;font-weight:500}
 #ku-nav .fast{display:flex;flex-wrap:wrap;gap:5px;border-top:1px solid #e7e5e3;padding:12px 3px 3px;margin-top:6px}
 #ku-nav .fast button{font-size:13px;font-weight:600;padding:8px 9px;border-radius:7px;background:#f3f2ef}
 #labels button:before,#ku-nav .legend b:before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;margin:0 5px 2px 0;background:#c07a20}
 #labels button:is([data-i="0"],[data-i="1"],[data-i="2"],[data-i="3"]):before,#ku-nav .legend b:first-child:before{background:#27a090}
 #labels button{padding-left:6px;padding-right:7px}
 #labels button.key:before{background:#88d7c3}
 #results small.ku-est{color:#945410}#results small.ku-part{color:#116e5a}
 #results button{gap:7px}#results button small{font-size:12px}
 @media(max-width:930px) and (min-width:821px){#bar{width:390px}#looks button{padding:0 10px}}
 @media(max-width:820px){#ku-nav{top:120px;left:10px;right:auto;max-height:calc(100dvh - 140px)}#looks #ku-open{padding:0 10px;gap:4px}#ku-open svg{width:11px}body.walk #ku-open{display:none!important}#results button{padding-left:6px;padding-right:6px}}
 @media(max-width:370px){#looks button{padding:0 8px}#results button span{font-size:14px}#results button small{font-size:11px}}
 `
 document.head.append(style)
 const nav=document.createElement('section'),open=document.createElement('button')
 open.type='button';open.id='ku-open';open.setAttribute('aria-controls','ku-nav');open.setAttribute('aria-expanded','false')
 open.innerHTML='구역 이동<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 6L9 12L15 6"/></svg>'
 nav.id='ku-nav';nav.className='panel';nav.hidden=true;nav.setAttribute('aria-label','서울캠퍼스 구역 이동')
 nav.innerHTML='<strong>서울캠퍼스 둘러보기</strong><div class="legend"><b>부분 대조 4개</b><b>미검수 '+(targets.length-4)+'개</b><small>미검수 건물과 주변 시설은 위치와 외관을 추정했습니다.</small></div>'
 const rows=document.createElement('div'),fast=document.createElement('div')
 rows.className='ku-rows';fast.className='fast';nav.append(rows,fast)
 const show=visible=>{nav.hidden=!visible;open.setAttribute('aria-expanded',String(visible))}
 open.onclick=()=>{show(nav.hidden);if(!nav.hidden){shut();$('menu').hidden=true;$('menuOpen').setAttribute('aria-expanded','false')}}
 const inFrame=(x,z,radius,a,p)=>{
  let r=Math.min(innerWidth/innerHeight,1.25)
  const h=level(x,z)+7
  const A=Math.sin(a),B=Math.cos(a)
  let size=D.size*.3
  for(const [u,v]of D.edge)size=Math.max(size,Math.abs(u*B-v*A)*innerHeight/innerWidth*1.12,Math.abs((u*A+v*B)*Math.sin(p)-(level(u,v)-level(0,0))*Math.cos(p))*1.3)
  const span=radius*Math.max(1,1.14/r)
  return {cx:x,cz:z,cy:h,angle:a,pitch:p,zoom:clamp(size/span,.8,22)}
 }
 const all=()=>{
  const mobile=innerWidth<innerHeight
  // 두 교지 사이 빈 공간을 피해서 막대 끝과 사람 놓기가 지면에 닿도록 한다.
  return {cx:-66,cz:91,cy:level(-66,91),zoom:1,angle:mobile?-.39:-.51,pitch:mobile?1.1:.86}
 }
 const move=fn=>{show(false);shut();rotate(false);zooming=null;coast=null;dirty=true;fn()}
 const jump=(label,sub,fn)=>{
  const b=document.createElement('button'),s=document.createElement('small')
  b.type='button';b.textContent=label;s.textContent=sub;b.append(s);b.onclick=()=>move(fn);rows.append(b)
 }
 jump('캠퍼스 전체','서울 안암',()=>overview(all()))
 const zones=[
  ['중앙광장','정문 · 본관 · SK미래관',...point(1,91),126,.88,.54],
  ['인문사회','문과대학 · 정경관 · 국제관',240,118,184,.76,.68],
  ['도서관과 경영대학','법학관 · 사범대학 · 경영관',458,-179,175,.88,.69],
  ['자연계','하나스퀘어 · 공학관',-228,542,239,.48,.72],
  ['의생명','안암병원 · 의과대학',-190,137,190,-.28,.62],
  ['안암학사','프런티어관 · 국제학사',-53,-298,163,.15,.69],
  ['녹지운동장','화정체육관 · 아이스링크',-303,-347,196,.86,.76]
 ]
 for(const [title,sub,...args]of zones)jump(title,sub,()=>overview(inFrame(...args)))
 for(const i of [0,1,2,3]){
  const b=document.createElement('button');b.type='button';b.textContent=targets[i].title;b.onclick=()=>move(()=>pickPlace(i));fast.append(b)
 }
 $('looks').prepend(open);$('campus').append(nav)
 document.addEventListener('pointerdown',e=>{if(!nav.hidden&&!nav.contains(e.target)&&!open.contains(e.target))show(false)},true)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.hidden){show(false);open.focus()}},true)
 nav.onkeydown=e=>{if(e.key!=='Escape')e.stopPropagation()}
 for(const rec of named){
  const d=D.comparison[rec.i]
  rec.text+=' '+d.zone+' '+rec.text.replace(/[·.\-]/g,'')+(d.survey===31?' 4.18기념관 사일팔기념관':'')+(d.survey===30?' 박물관 백주년 100주년 삼성관':'')+(d.survey===81?' 에스케이 미래관':'')
 }
 new MutationObserver(()=>{
  const buttons=$('results').querySelectorAll('button')
  for(let j=0;j<buttons.length;j++){
   const idx=found[j]?.i
   if(idx===undefined)continue
   const status=buttons[j].querySelector('small'),review=idx<4
   status.className=review?'ku-part':'ku-est'
   status.textContent=(review?'부분 대조':'미검수')+(targets[idx].floors?' · '+targets[idx].floors+'층':'')
   buttons[j].title=D.comparison[idx].zone+' · '+D.comparison[idx].state
  }
 }).observe($('results'),{childList:true})
 $('all').onclick=()=>move(()=>overview(all()))
 if(new URLSearchParams(location.search).get('tour')==='all'&&!walking&&selection===-1){
  ;({cx,cy,cz,angle,pitch,zoom}=all());dirty=true
 }
})

// 백주년기념삼성관. 1층 평면의 전면선으로부터 정문 앞 경사로를 기준으로 삼는다.
// 측벽은 광장 쪽 12칸과 5칸 사이 타워, 반대쪽은 뒤로 갈수록 아래 두 층을 지면이 가린다.
designs[3]=k=>{
 const R=.026,at=rotate(122.36,180.141,R),H=22.2,P=Math.PI
 const base=ground(...at(0,2))+.69,ref=base-k.y0
 const {wall,slab,deck,roof,finish}=atelier({id:3,y0:base})
 const g=(a,b)=>ground(...at(a,b))-base
 const box=(a,b,y,w,h,d,c,t=0,geo)=>slab(...at(a,b),y,w,h,d,c,R+t,geo)
 const pad=(a,b,y,w,d,col,h=.58,t=0)=>deck(...at(a,b),y,w,d,col,h,R+t)
 const shape=(a,b,w,d)=>quad(...at(a,b),w,d,R).map(z=>point(...z))
 const stone=0xe7e4de,trim=0xd8d4c8,frame=0x383b3d,light=0xebe9df,dark=0x8c8e8d,grey=0xafa99f
 const blue=0x465e82
 const mk=(x,z,t,w,b=-1.4,y=H,c=stone)=>wall(...at(x,z),R+t,w,b,y,c)
 const rect=(s,b,w,h)=>[[s-w/2,b],[s+w/2,b],[s+w/2,b+h],[s-w/2,b+h]]
 const stoneBlock=(f,x,o,y,w,h,c=stone)=>{
  f.box(x,o/2-.016,y,w,h,o+.02,0xafa9a0);f.face(rect(x,y,w,h),o+.006,c,'stone')
 }
 const arch=(f,x,y,w,h,dep,col,thick)=>{
  const pts=Array.from({length:13},(_,i)=>{const x0=i/6-1;return [x+x0*w/2,y+h*Math.sqrt(Math.max(0,(1-Math.abs(x0))*(1+.48*Math.abs(x0))))]})
  for(let j=0;j<12;j++)f.stroke(pts[j],pts[j+1],dep,thick,.109,col)
 }
 function tracery(f,s,w,b,ht,glass=blue){
  const rise=Math.min(w*.43,1.27)
  f.opening(s,b,w,ht,rise,{bars:2,rows:4,depth:.336,blind:false,trimWidth:.117,edge:trim,glass})
  const y=b+ht-rise
  f.box(s,-.123,b,.112,ht-rise,.235,frame)
  for(const v of pair){
   arch(f,s+v*w*.251,y,w*.501,rise*.625,-.029,trim,.151)
   f.box(s+v*w*.499,.085,b-.055,.101,ht-rise+.22,.188,trim)
   f.box(s+v*w*.499,.073,y-.09,.232,.192,.34,light)
  }
  f.box(s,-.09,y+w*.245,.157,.155,.064,0xa59c90,ball)
  f.box(s,-.017,y+w*.245,.096,.094,.053,frame,ball)
  arch(f,s,y,w+.27,rise+.182,.108,trim,.103)
 }
 function crown(f,W,n,y=H){
  const pitch=W/n
  f.box(0,.006,y-.24,W+.17,.24,.48,trim)
  f.box(0,.071,y-.615,W,.098,.34,grey)
  for(let i=0;i<n;i++){
   const s=(i+.5)*pitch-W/2
   f.box(s,-.041,y-.08,pitch*.63,.49,.37,0xc5c0b7)
   f.box(s,-.043,y+.39,pitch*.66,.09,.413,trim)
  }
 }
 function lantern(f,s,o,y){
  f.box(s,o-.072,y-.16,.219,.402,.182,frame)
  f.box(s,o+.038,y-.207,.213,.478,.202,0xf7edcc)
  for(let j=0;j<5;j++)f.box(s,o+.038,y-.212+.112*j,.232,.027,.227,0x555756)
 }
 // 두 날개의 아래층 회랑은 기둥과 유리 사이를 실제로 걸을 수 있다.
 function wallBays(x,z,t,W,n,terrace=false,loading=false,back=false){
  const step=W/n,f=mk(x,z,t,W,terrace?5.317:-1.6)
  const q=rotate(...at(x,z),R+t)
  let glass
  if(terrace){
   glass=wall(...q(0,-2.895),R+t,W,-1.35,5.761,0xbebbb3)
   slab(...q(0,-1.46),5.217,W,.256,2.994,0xbab6ad,R+t)
   deck(...q(0,-1.255),-.062,W,3.713,0xbaafa0,.945,R+t)
   k.open(quad(...q(0,-1.161),W-.07,3.421,R+t).map(p=>point(...p)))
  }
  const bottom=terrace?5.264:-1.19
  for(let j=0;j<=n;j++){
   const s=-W/2+j*step
   if(!(loading&&j===18)){
    stoneBlock(f,s,.169,bottom,back?.437:.398,H-bottom-.694)
    f.box(s,.125,H-1.09,.623,.226,.57,trim)
    f.box(s,.103,H-.881,.431,.57,.343,trim)
   }
   if(terrace){
    f.box(s,-.33,-.612,.924,6.55,1.248,0xc4bcb1)
    for(let l=0;l<10;l++)f.box(s,.312,l*.491-.04,.913,.458,.118,0xd0c9bc)
    f.box(s,.08,4.513,1.014,1.207,.647,trim)
    f.box(s,.116,5.701,1.168,.194,.749,light)
    lantern(f,s,.496,3.487)
    for(const sg of pair){
     f.box(s+sg*.765,-.759,4.7,.492,.586,1.384,0xb6afa2)
     f.box(s+sg*1.179,-.91,4.925,.416,.363,1.54,trim)
    }
    if(j>0&&j<n)blockPolygon(quad(...q(s,-.259),1.024,1.378,R+t))
   }
  }
  for(let j=0;j<n;j++){
   const s=(j+.5)*step-W/2,w=step*.568
   const y=ground(...q(s,.114))-base
   if(terrace){
    glass.opening(s,.12,step-.373,4.425,0,{bars:3,rows:3,trimWidth:.051,sill:false,depth:.094,glass:0x384956,blind:false})
    f.box(s,.026,4.384,step-1.095,1.21,.273,0xd8d2c5)
    f.box(s,.19,4.363,step-1.119,.13,.177,trim)
    for(let l=-2;l<=2;l++)f.box(s+l*.42,.184,5.24,.171,.25,.189,0xe5ded0)
    f.box(s,.174,4.715,.26,.65,.174,trim)
   }else if(y<3.74){
    f.opening(s,.263,step*.681,4.158,0,{depth:.291,bars:2,rows:4,glass:0x58656b,blind:false,edge:trim})
   }
   for(const yy of [6.256,11.238]){
    if(loading&&(j===17||j===18))continue
    if(y>yy+2.885)continue
    f.opening(s,yy,w,3.398,0,{bars:2,rows:4,depth:.316,trimWidth:.117,glass:noise(x+s,z+yy)>.6?0x586986:0x495e79,edge:trim})
    f.box(s,-.226,yy,.116,3.395,.123,frame)
    f.box(s,.034,yy+3.518,w+.46,.192,.239,0xd3cdbf)
    f.box(s,.035,yy+3.459,w+.18,.066,.19,grey)
   }
   tracery(f,s,w,16.046,4.297)
  }
  for(const y of [5.888,15.264,20.995])f.box(0,.041,y,W,.15,.219,trim)
  if(loading){
   const s=18*step-W/2
   f.box(s,.064,9.03,step*1.91,6.49,.246,0x797a77)
   for(let m=0;m<49;m++)f.box(s,.196,9.22+.123*m,step*1.79,.116,.08,m%3?0xacb0b1:0xa7abad)
   f.box(s,.281,15.19,step*1.92,.151,.52,trim)
   const z0=z-s
   for(const da of [-2.5,0,2.5]){
    const u=x+4.95,v=z0-da,y=g(u,v)+.146
    box(u,v,y+.281,.654,.684,.142,0x433d3b,P/2)
    for(const t of pair)box(u,v+.279*t,y,.078,1.032,.5,frame,P/2)
    box(u+.085,v,y+.453,.516,.06,.02,0xcebaa2,P/2)
   }
  }
  crown(f,W,2*n)
  f.close();if(terrace)glass.close()
 }
 k.mass(k.p,0,ref+H,{all:null},{cope:null,autoRoof:false,parapet:.266,roof:0x999a94})
 for(const sign of pair){
  wallBays(sign*18.3185,0,0,17.063,4,true)
  const jamb=mk(sign*26.744,-1.43,-sign*P/2,2.947,-.71,5.27,0xc6bfb1);jamb.close()
 }
 wallBays(26.85,-42.35,P/2,84.7,22,false,true)
 wallBays(-26.85,-9.675,-P/2,19.35,5)
 wallBays(-26.85,-59.525,-P/2,50.35,12)
 wallBays(0,-84.7,P,53.7,13,false,false,true)
 // 정문 양옆 모서리를 깎아 낸 탑은 평면이 꺾이는 곳마다 별도의 벽을 둔다.
 for(const sign of pair){
  const plan=[[5.164,.299],[5.164,.883],[6.196,1.873],[8.808,1.873],[9.787,.892],[9.787,-2.95]]
  const high=25.714
  for(let i=0;i<5;i++){
   const [u,b]=plan[i],[v,d]=plan[i+1],w=Math.hypot(v-u,d-b),dir=-sign*Math.atan2(d-b,v-u)
   const f=mk(sign*(u+v)/2,(b+d)/2,dir,w,-1.036,high)
   if(i===2){
    for(const [y,ht] of [[.15,4.45],[6.14,3.304],[11.319,3.091],[16.197,3.311],[21.689,2.298]])
     f.opening(0,y,1.205,ht,0,{depth:.208,trimWidth:.08,bars:2,rows:4,glass:0x526783,edge:grey,sill:false,blind:false})
   }
   for(const y of [5.303,20.98,24.21]){
    f.box(0,.01,y,w+.18,.225,.439,trim)
    f.box(0,.077,y+.241,w+.191,.117,.511,light)
   }
   f.box(0,.015,high-.236,w+.141,.253,.512,trim)
   f.close()
  }
  box(7.473*sign,-.63,21.944,4.447,3.68,3.11,0xbcb9b2)
  box(7.473*sign,-.698,25.566,4.579,.212,3.267,0x93948e)
  box(7.473*sign,.613,25.551,2.909,.187,2.454,0x93948e)
 }

 // 정문과 광장 출입부의 세로 여섯 장 유리와 돌출한 밝은 석재 선을 분리한다.
 function lanternTower(a,b,t,w,y1,y2,offset,glassColor){
  const f=mk(a,b,t,w,y1-.28,y2+.98,0xe5e2dd),pitch=(w-.67)/3
  for(let j=-1;j<=1;j++){
   const x=j*pitch
   for(const sg of pair){
    const cen=x+sg*pitch/4
    f.opening(cen,y1,pitch/2-.164,y2-y1,.798,{bars:1,rows:10,depth:.278,trimWidth:.064,blind:false,edge:trim,glass:glassColor,sill:false})
    arch(f,cen,y2-.764,pitch/2-.135,.847,.064,light,.094)
   }
   for(let belt of [1,2]){
    const y=y1+belt*(y2-y1)/3
    f.box(x,-.106,y-.09,pitch-.196,.244,.292,0x232b36)
   }
   f.box(x,-.113,y1,.085,y2-y1-.74,.195,0xb9b6ac)
  }
  for(let i=0;i<=3;i++){
   const s=(i-1.5)*pitch
   f.box(s,.113,y1-.172,.271,y2-y1+1.142,.518,light)
   f.box(s,.138,y2+.611,.426,.453,.691,trim)
   f.box(s,.188,y2+1.032,.511,.165,.791,light)
   f.box(s,.109,y2-.087,.413,.461,.652,trim)
  }
  f.box(0,.084,y1-.26,w+.1,.277,.442,trim)
  f.box(0,.142,y2+.31,w+.14,.234,.491,light)
  crown(f,w,7,y2+.978)
  f.close()
  const u=rotate(...at(a,b),R+t)
  slab(...u(0,-offset/2-.359),H-.61,w-.154,y2-H+1.442,offset,0xbebcb6,R+t)
  slab(...u(0,-offset/2-.29),y2+.812,w,.131,offset+.188,0x747b7e,R+t)
 }
 lanternTower(0,.299,0,10.337,6.493,24.764,4.32,0x3b5477)
 // 인방의 호랑이 부조와 홈. 유리문은 벽에서 물러나고 문 앞에 계단과 난간이 있다.
 const entry=mk(0,.299,0,10.33,3.936,6.285,0xd4cdc1)
 entry.box(0,.228,3.908,8.323,.388,.926,trim)
 entry.box(0,.18,4.289,8.107,.233,.619,light)
 entry.box(0,.084,4.494,7.975,1.496,.406,0xd2cbbd)
 for(const sign of pair){
  for(let j=0;j<6;j++){
   entry.box(sign*2.334,.334,4.624+j*.21,1.946,.046,.094,0x928d83)
   entry.box(sign*2.334,.384,4.572+j*.21,1.946,.061,.117,0xe5ded1)
  }
  entry.box(sign*3.953,.249,4.27,.205,1.83,.64,light)
  entry.box(sign*1.037,.195,4.4,.12,1.7,.509,trim)
  entry.box(sign*4.64,-.766,-.45,1.057,5.44,2.37,0xbab6ac)
  for(let j=0;j<11;j++)stoneBlock(entry,sign*4.674,.464,-.312+j*.431,1.062,.41)
 }
 const crest=0x766c5b
 entry.box(0,.492,5.215,.484,.542,.316,crest,ball)
 entry.box(0,.763,5.031,.272,.214,.135,0xa39985,ball)
 for(const side of pair){
  entry.box(.361*side,.571,5.491,.152,.169,.122,0x867c67,ball)
  entry.box(.196*side,.827,5.299,.089,.043,.051,0x292821,ball)
  for(let i=0;i<3;i++)entry.stroke([side*.092,5.449-.122*i],[side*(.392-.04*i),5.567-.11*i],.824,.047,.09,0x474038)
  entry.stroke([side*.046,5.296],[side*.26,5.417],.856,.051,.081,0xab9d85)
 }
 entry.box(0,.936,5.091,.136,.078,.077,0x3a342b,ball)
 entry.box(0,.898,4.891,.173,.065,.043,0x443627,ball)
 entry.close()
 board(...at(0,1.008),base+4.128,R,5.812,.364,1130,80,(c,w,h)=>{
  roadType(c,'CENTENNIAL MEMORIAL ILMIN MUSEUM',w/2+1,h/2+2,39,'#f5eee1',1030,7.6)
  roadType(c,'CENTENNIAL MEMORIAL ILMIN MUSEUM',w/2,h/2,39,'#454039',1030,7.6)
 })
 const door=mk(0,-1.842,0,8.364,-.62,4.113,0x454749)
 for(let j=-1;j<=1;j++){
  door.opening(j*2.58,.035,2.489,2.78,0,{depth:.142,bars:2,rows:1,door:true,sill:false,edge:0x5c6161,trimWidth:.052})
  door.opening(j*2.58,2.926,2.51,.813,0,{depth:.122,rows:1,bars:2,blind:false,glass:0x465665,sill:false,edge:frame,trimWidth:.038})
 }
 door.close()
 box(0,-.912,3.862,8.634,.335,2.806,0xa39f96)
 for(const sg of pair)box(sg*4.049,-.934,-.113,.362,4.327,2.538,0xc4bcad)
 k.open(shape(0,-.724,7.836,2.534))
 pad(0,-.298,0,8.168,3.443,0xb7b0a6,1.037)
 for(let n=0;n<4;n++)pad(0,1.604+n*.371,-n*.144,8.371+n*.372,.427,n%2?0xbdb9b0:0xcac4ba,.757)
 for(const sg of pair){
  for(let i=0;i<2;i++)box(sg*3.561,1.364+1.58*i,-.66,.066,1.504-.532*i,.066,0x706c65,0,pole)
  stick([...at(sg*3.561,1.364),base+.864],[...at(sg*3.561,2.944),base+.319],.066,0x766f62)
 }
 k.enter(6,0,0,{path:0,known:true,approach:8.763})
 // 광장 쪽에 솟은 출입탑과 복도. 대지 높이가 달라서 주출입부보다 첫 단을 높인다.
 const ywest=g(-31.5,-26.85)+.48
 const flank=mk(-30.734,-26.85,-P/2,15,-1,6.22,0xc6c1b7)
 flank.opening(0,ywest,8.815,4.13,0,{bars:6,rows:2,depth:1.787,door:true,edge:grey,trimWidth:.158,sill:false})
 flank.box(0,.31,ywest+4.14,12.464,.448,1.269,trim)
 flank.box(0,.366,ywest+4.533,12.625,.174,1.41,light)
 for(const side of pair){
  const s=side*6.028
  flank.box(s,.084,ywest-.826,2.052,6.42,.615,0xd9d6cb)
  lantern(flank,s,.43,ywest+2.796)
  const sideWall=mk(-28.792,-26.85+side*7.5,side===1?0:P,3.884,-.723,24.623)
  for(const y of [6.311,11.413,16.145,20.524])sideWall.opening(0,y,1.673,2.878,0,{rows:3,blind:false,glass:blue})
  sideWall.close()
 }
 flank.close()
 lanternTower(-30.734,-26.85,-P/2,11.347,5.919,25.181,4.37,0x40597e)
 for(const side of pair){
  const p=mk(-30.732,-26.85+side*6.585,-P/2,1.863,5.897,25.337)
  p.box(0,.09,24.985,1.998,.356,.641,trim)
  p.close()
 }
 pad(-30.581,-26.85,ywest,3.778,9.983,0xb1aba2,.771)
 k.open(shape(-30.141,-26.85,2.042,8.774))
 for(let j=0;j<3;j++)pad(-32.502-j*.432,-26.85,ywest-j*.144,.488,10.325+j*.361,trim,.791)
 // 원형 채광창은 바깥 띠와 안쪽 두 단, 방사선 이음매와 유리 격자로 나눈다.
 const center=[3.05,-38.99],disc=new T.CylinderGeometry(.5,.5,1,64)
 const ring=(r,y,h,c)=>box(...center,y,2*r,h,2*r,c,0,disc)
 ring(14.76,H-.34,1.387,0x858b8f)
 ring(14.8,H+1.014,.158,0xd3d4ca)
 ring(9.19,H+1.169,.44,0x585e61)
 ring(8.594,H+1.598,.254,0x3c515e)
 ring(8.334,H+1.854,.106,0x658696)
 for(let j=-6;j<=6;j++){
  const d=j*1.274,w=2*Math.sqrt(8.332**2-d*d)
  for(const side of pair)box(center[0]+(side<0?d:0),center[1]+(side>0?d:0),H+1.954,w,.135,.098,0xb8c6c8,side<0?P/2:0)
 }
 for(let j=0;j<36;j++){
  const t=j*P/18
  box(center[0]+11.973*Math.cos(t),center[1]-11.973*Math.sin(t),H+1.17,5.457,.039,.045,0x929a97,t)
 }
 box(.4,-10.36,H-.301,26.7,.38,15.23,0x817e79)
 box(.4,-10.36,H+.051,26.2,.105,14.7,0x927e6c)
 for(const s of pair){
  box(18.84*s,-10.99,H-.317,9.78,.294,18.482,0xa0846e)
  for(let i=0;i<6;i++)box(18.84*s,-17.952+i*2.804,H-.023,9.8,.058,.079,0xa99a89)
 }
 const roofHouse=shape(-3.061,-72.06,34.363,18.941)
 k.mass(roofHouse,ref+H-.29,ref+H+4.954,'granite/low/4.9',{autoRoof:false,parapet:.24,roof:0x868983})
 for(let j=0;j<8;j++){
  for(let m=0;m<4;m++){
   const u=j*3.921-16.748,v=-78.239+m*4.203
   box(u,v,H+4.846,3.77,.17,3.943,0x4d5c65)
   box(u,v,H+5.015,.055,.019,3.943,0x899396)
  }
 }
 for(let j=0;j<6;j++)for(let l=0;l<3;l++){
  const u=16.791+l*2.637,v=-81.023+j*2.911
  box(u,v,H-.32,2.221,1.397,2.551,0xd1d2cb)
  box(u,v,H+1.061,1.373,.091,1.373,0x464e4e,0,pole)
  box(u,v,H+1.141,1.694,.066,.051,grey)
 }
 finish()
}
land.extra.push(()=>{
 const r=.026,p=rotate(122.36,180.141,r)
 const groundStrip=(x,z,w,d,material='방형',lift=.147,tint=0xf1e9df)=>{
  gardenPath(quad(...p(x,z),w,d,r),material,lift,tint,'#e1d5c7',.769)
 }
 groundStrip(0,3.851,54.168,5.795,'적벽돌',.136)
 groundStrip(0,4.19,10.712,4.961)
 for(const s of pair)groundStrip(17.88*s,1.261,18.665,3.684)
 groundStrip(-34.923,-26.85,8.994,13.95,'방형',.151)
 groundStrip(-29.423,-60.32,4.123,50.41,'석판',.141)
 groundStrip(35.411,-69.31,17.461,7.59,'방형',.147)
 for(const z of [-73.487,-65.218]){
  const line=[p(27.1,z),p(36.7,z),p(38.7,z+(z<-70?-1:1)*2)]
  edging(line,.46,.857,0xbcb6a9,1.311)
  for(const [u,v]of line)place(u,v,-.12,.62,1.246,.62,0xb5b0a9,r)
 }
})


land.extra.push(()=>{finishGround();leafFinish();boardFinish();joinWires()})
// 최초 진입은 제작한 정면과 마당에서 시작한다. 전체 보기 버튼은 학교 전체를 유지한다.
queueMicrotask(()=>{
 document.getElementById('more').textContent=' · 고도 브이월드 · 전 구역 미리보기 · 미검수 외관·높이·시설은 추정'
 // 캠퍼스 좌표 원점은 교지 바깥이다. 전체 보기에서는 교내에 지면 중심을 둔다.
 const insidePoint={cx:-78,cz:127,cy:level(-78,127)}
 document.getElementById('plan').onclick=()=>overview({...insidePoint,pitch:1.57079,angle:0})
 if(location.hash==='#korea'&&!walking&&selection===-1&&!location.search.includes('tour=all')){
  ;[cx,cz]=point(3,31);cy=level(cx,cz)+5;angle=theta-.18;pitch=.48
  zoom=Math.min(9.3,fit()/(touch?131:84))
  dirty=true
 }
})
}
