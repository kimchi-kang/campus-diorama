// 강원대학교 강릉캠퍼스. 공식 사진과 지도 윤곽을 대조했다. 후면 창과 출입구 깊이, 조경은 추정.
{
libraryPattern.gangneung=/도서관/
land.hedge=.38
land.paver=1
land.avenue=10
stadium(8,undefined,{lanes:6})
land.level.push(9)
land.level.push(10)
land.level.push(11)
land.water[13]=0x315d53
land.willow.push([13,19,4])
land.level.push(18)
land.level.push(26)
land.level.push(27)
// 윤곽에서 진입로 쪽으로 고른 벽 번호. 본부와 도서관부터 지형을 고른다.
const fronts=[2, 7, 7, 0, 3, 3, 8, 4, 7, 3, 1, 15, 0, 2, 4, 1, 0, 7, 4, 2, 7, 7, 2, 2, 6, 2, 1, 1, 1, 3, 0, 0, 0, 0, 1, 1, 3, 8, 1, 3, 24, 2, 5, 1, 1, 1, 1]
land.forecourts.push([0,fronts[0],6,11,34],[1,fronts[1],5,9,32])
land.forecourts.push([45,fronts[45],4,10,25])
// 강릉캠퍼스에서만 쓰는 입면 부품. 창 너비·층고·후면은 사진과 평면 비율로 추정했다.
const pearl=0xe1e1dc, ash=0xb1b6b6, graphite=0x455257
function stoneBays(k,p,j,n,slots,{story=3.94,color=pearl,start=0,omit=()=>false,low=.83,high=2.25,vent=.64,split=false,top=n*story+.42}={}){
 const e=k.edge(j,p),F=real.frame(e,k.y0),W=e.L/2,holes=[]
 for(let f=start;f<n;f++)for(const [s,w] of slots){
  if(omit(s,f))continue
  const y=f*story+low,a=s-w/2,b=s+w/2
  holes.push([a,b,y,y+high,[y+vent]])
  real.bar(F,s,.19,y,.06,split?high:vent,.1,graphite)
  real.bar(F,s,.37,y+high,w+.09,.075,.21,0xb0ac9e)
 }
 real.wall(F,-W,W,start?start*story:-.8,top,holes,{o:.4,depth:.44,inset:.26,skin:real.granite(color),floor:story})
 // 세로 줄눈과 창 위의 석재 인방
 for(let y=start*story+.36;y<top;y+=story/4){
  let x=-W
  for(const [a,b,c,h] of holes.filter(q=>y>q[2]&&y<q[3]).sort((a,b)=>a[0]-b[0])){
   if(a>x)real.bar(F,(x+a)/2,.401,y,a-x,.012,.008,ash)
   x=b
  }
  real.bar(F,(x+W)/2,.401,y,W-x,.012,.008,ash)
 }
 for(const [s,w] of slots)for(const a of [-1,1])real.bar(F,s+a*(w/2+.08),.403,start*story,.015,top-start*story,.01,ash)
 real.soft(F,-W,W,start*story,start*story+.54,.42,.29)
}
function rowSlots(n,span,w,center=0){
 return Array.from({length:n},(_,i)=>[center+span*((i+.5)/n-.5),w])
}
function roofRoom(k,x,z,y,w,d,h,color=0xb8bdb8,roof=0x829d90,r=0){
 k.part(x,z,y,w,h,d,color,r)
 k.part(x,z,y+h,w+.42,.19,d+.42,roof,r)
}
function roofArray(k,x,z,y,cols,rows,r=0,w=1.1,d=1.79){
 const put=(a,b,h,W,H,L,c)=>k.part(x+a*Math.cos(r)+b*Math.sin(r),z-a*Math.sin(r)+b*Math.cos(r),y+h,W,H,L,c,r)
 const W=cols*w,L=rows*d
 put(0,0,.19,W,.11,L,0x1c344a)
 for(let i=0;i<=cols;i++)put(i*w-W/2,0,.3,.035,.025,L,ash)
 for(let i=0;i<=rows;i++)put(0,i*d-L/2,.3,W,.028,.04,ash)
 for(const v of [-.38,.38])put(0,L*v,0,W,.2,.092,graphite)
}
// 유리판과 불투명 스팬드럴을 각 층에서 구분한다.
function glassStrip(k,p,j,a,b,n,h,{o=.16,begin=0,step=1.37,frame=0x667b7f,shade=.88,sill=.76}={}){
 const F=real.frame(k.edge(j,p),k.y0),rows=[],floors=[]
 for(let f=begin;f<n;f++){
  const y=f*h
  floors.push(y)
  rows.push([y+.04,y+sill,1,.48],[y+sill,y+h-.92,2],[y+h-.92,y+h-.39,0],[y+h-.39,y+h+.04,1,.48])
 }
 floors.push(n*h)
 real.curtain(F,a,b,rows,{floors,o,pitch:step,shade,frame,deep:.14,seed:k.id+j})
}

// C6 대학본부. 남단에서 북쪽으로 다섯 칸, 시계벽, 여섯 칸. 동쪽의 낮은 날개와 주동은 분리한다.
designs[0]=k=>{
 const p=k.p,j=2,s=1.5,H=16.18,roof=0x75957e
 const high=[p[0],[-42.2,-180],p[12],p[13],...p.slice(14)]
 const low=[p[1],...p.slice(2,12),[-42.2,-180]]
 k.mass(high,0,H,{all:'gray/bays/3.94',0:'white/blank',1:'white/blank',4:'white/grid/3.94',12:'white/blank',13:'white/blank'},{roof,autoRoof:false})
 k.mass(low,0,8.28,{all:'white/blank'},{roof:0x89a788,autoRoof:false})
 const main=[[-22.1,1.55],[-18.8,2.72],[-14.9,2.72],[-11,2.72],[-7.1,2.72],...rowSlots(5,18.7,2.72,11.9),[22.8,1.6]]
 stoneBays(k,high,0,4,main,{omit:(x,f)=>f<2&&x>-10.7})
 stoneBays(k,high,high.length-1,4,rowSlots(3,10.9,2.04))
 stoneBays(k,low,0,2,rowSlots(3,10,2.16))
 stoneBays(k,low,1,2,[[-4.3,2.34],[-1,2.28],[2.4,2.26],[5.2,1.55]],{omit:(x,f)=>!f&&x> -1.5})
 stoneBays(k,low,3,2,rowSlots(7,23.9,2.35),{omit:(x,f)=>!f&&Math.abs(x-3.42)<.5})
 k.door(4,3.42,.42,{y:.45,main:false,w:2.54,canopy:0})
 k.sign(0,-25.22,.45,14.83,'C6',1.26,'#233954',high,2.05)
 // 시계벽은 유리 홀보다 높게 올라온다.
 const F=real.frame(k.edge(0,high),k.y0),axis=-3.25
 real.curtain(F,axis-2.25,axis+2.25,[[8.29,10.48,2],[10.48,11.2,1],[11.2,13.2,2],[13.2,14.89,2]],{floors:[7.88,11.82,15.76],o:.56,pitch:1.45,frame:0x73948b})
 for(const a of [-1,1])real.bar(F,axis+a*2.94,.44,8.29,1.31,7.89,.73,pearl)
 real.bar(F,axis,.35,14.86,7.32,1.38,.82,pearl)
 k.mass(k.rect(0,axis-3.6,axis+3.6,.75,-3.45,high),16.16,17.85,'white/blank',{roof,autoRoof:false})
 const pt=(a,r)=>{const [x,z]=F.at(axis+r*Math.sin(a),.86);return [x,k.y0+16.31+r*Math.cos(a),z]}
 for(let i=0;i<12;i++)beam(pt(i*Math.PI/6,.83),pt(i*Math.PI/6,1.14),.107,graphite)
 for(const a of [-1.04,1.2])beam(pt(0,0),pt(a,a<0?.62:.83),.082,0x292e2f)
 // 동측 차양, 열린 사각 천창 위의 유리 피라미드와 금속 살
 const E=k.edge(j),P=(u,o,y)=>{const [x,z]=E.at(s+u,o);return [x,k.y0+y,z]}
 const deck=k.rect(j,s-5.72,s+5.72,9.45,.26),hole=k.rect(j,s-2.29,s+2.29,6.8,2.22)
 k.mass(deck,4.04,4.79,'white/blank',{holes:[hole],soffit:0xcccac1,roof:0xbebdb6,cope:null,autoRoof:false})
 k.columns(j,[s-3.48,s+3.48],8.16,.6,3.44,.69,pearl,false)
 for(const a of [-1,1]){
  k.box(j,s+a*3.48,8.515,1.37,.34,1.79,.038,0x789c9a)
  k.box(j,s+a*3.48,4.34,3.86,.37,.19,8,pearl)
  k.box(j,s+a*5.6,4.87,4.74,.3,.12,9.25,ash)
 }
 const peak=P(0,4.51,7.02),v=[]
 for(let i=0;i<4;i++){
  const [x,z]=hole[i],[u,w]=hole[(i+1)%4]
  v.push(x,k.y0+4.77,z,u,k.y0+4.77,w,...peak)
  for(const f of [0,.333,.667])beam([lerp(x,u,f),k.y0+4.8,lerp(z,w,f)],peak,.083,ash)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals()
 real.add(new T.Mesh(g,new T.MeshStandardMaterial({color:0x59939a,side:T.DoubleSide,roughness:.22,transparent:true,opacity:.8})))
 k.deck(k.rect(j,s-6.21,s+6.21,9.32,.16),.6,0xb4b2ab)
 k.stairs(j,s-6.21,s+6.21,9.32,4,0xc3c1ba,.34)
 k.door(j,s,.42,{y:.6,w:5.7,h:2.93,canopy:0,path:7.2,approach:22,known:true})
 k.box(j,s,1.03,.61,5.48,.033,.93,0x833d35)
 for(const side of [-1,1]){
  const [x,z]=E.at(s+side*5.12,8.68)
  k.part(x,z,.6,.44,.28,.44,0x817a70,0,pole)
  k.part(x,z,.88,1.18,.22,1.18,0xa6a294,0,pole)
  k.part(x,z,1.10,1.05,.024,1.05,0x534134,0,pole)
 }
 k.ramp(j,s-13.9,s-6.19,6.15,.6,1.65)
 k.box(j,s+4.63,9.45,4.11,1.93,.57,.04,0xc5cbd0)
 k.box(j,s-1.08,9.46,4.11,9.12,.57,.04,0xb2b9c1)
 // 북쪽 보조문도 얕은 계단과 양쪽 석재 턱으로 잇는다.
 k.deck(k.rect(4,2.03,4.81,1.32,.32),.45)
 k.stairs(4,2.03,4.81,1.32,3)
 for(const a of [1.91,4.93])k.box(4,a,1.32,-.32,.21,1.1,2,pearl)
 // 항공에서 보이는 서쪽 계단실과 옥상 돌출부
 roofRoom(k,-55.3,-150.45,H,9.9,11.24,2.69,0xb7bdb8,0x698c79)
 roofRoom(k,-59.35,-151,H+2.88,4.1,5.2,.85,ash,0x779580)
 for(let i=0;i<3;i++)k.part(-58.4+i*1.28,-147,H+2.9,1.03,.78,1.14,0xc7c7bc)
}
land.extra.push(()=>{
 const clear=(x,z)=>x>-32&&x< -19&&z> -172.7&&z< -135.5
 for(const list of [bushes,petals])for(let i=list.length-1;i>=0;i--)if(clear(...list[i]))list.splice(i,1)
 land.paved.push(clear)
 for(const z of [-157.4,-159.7,-162,-164.3,-166.6,-172.3,-174.6,-176.9]){
  shrub(-24.7,z,.63,1.88);shrub(-24.7,z,1.41,1.39)
 }
})

// C5 학술정보지원센터. 광장 열주 안쪽 유리와 해람지 쪽 수평창은 다른 모듈이다.
designs[1]=k=>{
 const j=7,p=k.p,H=17.2,h=4.2,roof=0xacafad
 const wall=k.pull(j,3.14)
 k.mass(wall,0,H,{all:'wtile/wide/4.2',0:'wtile/band/4.2',1:'white/blank',3:'wtile/lab/4.2',5:'white/blank',6:'white/blank',7:'white/blank'},{roof,autoRoof:false})
 const pier=(a,b,d=4.7)=>k.mass(k.rect(j,a,b,.11,-d),0,17.74,'wtile/blank',{roof,autoRoof:false})
 pier(-39.98,-33,9.4);pier(33,40.02,8.25)
 glassStrip(k,p,j,-33.01,33.01,4,h,{o:-2.96,step:1.34,frame:0x4e6d6a,shade:.76})
 // 기둥 사이 열세 칸과 깊은 상부 보
 k.box(j,0,-1.54,16.65,67.3,.75,3.63,pearl)
 for(let i=0;i<=13;i++){
  const s=-26+i*4
  k.box(j,s,-.54,0,.65,16.74,1.45,pearl)
  k.box(j,s,-1.7,16.38,.56,.37,3.1,ash)
  k.box(j,s,-.53,-.28,.91,.82,1.62,0xa8aaa5)
  for(let f=1;f<4;f++)k.box(j,s,.185,f*h,.66,.037,.035,ash)
 }
 for(const s of [-29.5,29.5])k.box(j,s,-1.28,12.19,7.1,.59,3.01,pearl)
 k.sign(j,36.5,.16,16.06,'C5',1.32,'#283b51')
 real.soft(real.frame(k.edge(j),k.y0),-33,33,16.5,14.7,-2.79,.39)
 k.open(k.rect(j,-33,33,.13,-3.14))
 k.deck(k.rect(j,-33,33,.4,-3.13),0,0xb9babb)
 k.stairs(j,-4.8,4.8,.4,0,0xb7b9b7,.33)
 k.door(j,0,-2.75,{w:3.25,h:3.1,y:.001,canopy:0,path:3.6,approach:24})
 // 해람지 방향의 낮은 가로 띠와 상층 작은 창
 const m=6
 glassStrip(k,p,m,-32.8,31.5,3,h,{step:1.49,frame:0x416964})
 glassStrip(k,p,m,-20,31.5,4,h,{step:1.49,frame:0x526e73,begin:3})
 for(let f=1;f<=3;f++){
  k.box(m,-.68,.19,f*h-.52,64.47,.17,.47,0x6e8b8b)
  k.box(m,-.68,.2,f*h+.31,64.47,.09,.49,0x759195)
 }
 k.box(m,-.6,.22,12.24,65,.9,.59,pearl)
 k.box(m,-.61,.31,16.6,65.3,.58,1.02,pearl)
 k.box(m,-25.93,.22,12.55,12.6,4.39,.44,pearl)
 for(let a=0;a<6;a++)k.box(m,-31+a*1.88,.455,13.92,1.12,1.62,.06,0x435c60,glassBox)
 for(const s of [-35,32.11]){
  k.box(m,s,.15,0,3.98,17.32,.9,pearl)
  k.box(m,s,.627,2.08,1.24,12.18,.16,graphite)
 }
 k.door(m,26,.38,{main:false,w:4.55,h:2.94,canopy:1.17})
 stoneBays(k,p,5,4,rowSlots(3,16.3,3.85),{story:h,color:pearl,high:1.84,split:true})
 // 항공에서 보이는 옥탑과 두 줄의 설비. 개수와 높이는 추정.
 roofRoom(k,48.77,-100.25,H,9.1,11.9,2.37)
 roofRoom(k,77,-127,H,8.36,7,1.85)
 roofRoom(k,69,-67,H,11.67,6.8,2.6)
 for(let r=0;r<2;r++)for(let i=0;i<9;i++){
  const z=-82.45-i*3.63,x=65+r*2.61
  k.part(x,z,H,2.05,1.12,2.42,0x929997)
  k.part(x,z,H+1.12,1.65,.1,1.65,graphite,0,pole)
 }
 for(let i=0;i<6;i++)k.part(12.21+i*5.53,-57.31,16.77,.16,.21,1.05,ash)
}

// 벽 중심에서 현관까지의 편차(m). 도로를 향한 면과 실제 출입면이 다른 곳은 현관을 따른다.
const doorOffsets={"16":17.0,"21":4.0,"20":-3.0,"17":9.0,"18":-10.0,"13":-1.0,"2":-14.0,"7":-13.0,"8":-17.0,"9":-19.0,"10":-8.0,"37":-6.0,"23":4.0,"26":10.0,"42":6.0}
const oxide=0xb55034, indigo=0x34597a, ivory=0xe7e5db
function wing(k,{story=3.86,faces={},cope,base,form,mat,n,cap=true}={}){
 const spec=D.comparison[k.id],j=fronts[k.id],s=doorOffsets[k.id]||0
 n=n??spec.h
 const roof=parseInt(spec.roof.slice(1),16),H=n*story,W=k.edge(j).L/2
 const skin=(mat||spec.mat)+'/'+(form||spec.form)+'/'+story
 k.mass(k.p,0,H,{all:base?[[base[0],base[1]],[H,skin]]:skin,...faces},
  {roof,holes:D.buildings[k.id][3],autoRoof:false,cope:cap?cope:null})
 return {j,s,H,W,n,h:story,roof}
}
function entry(k,{j,s,W},{w=3.8,o=.34,porch,canopy=2.1,...opt}={}){
 const gap=level(...k.edge(j).at(s,o+1.2))-k.y0
 k.door(j,s,o,{w:Math.min(w,2*(W-Math.abs(s))-.55),path:3.4,steps:gap> -1.55,canopy:porch?0:canopy,...opt})
 if(porch)k.porch(j,s,o,porch)
}
function belts(k,j,n,h,color=pearl,t=.24,d=.42,first=1){
 const width=k.edge(j).L
 for(let f=first;f<=n;f++)k.box(j,0,d*.32,h*f-t,width+.15,t,d,color)
}
function glassCore(k,{j,n,h},s,w,{o=.32,color=ash,top=0,start=0}={}){
 glassStrip(k,k.p,j,s-w/2,s+w/2,n,h,{o,begin:start,step:1.18,sill:.36})
 for(const a of [-1,1])k.box(j,s+a*w/2,o*.46,h*start,.36,h*(n-start)+top,o+.37,color)
 k.box(j,s,o*.45,n*h-.16,w+.45,.23+top,o+.5,color)
}
function roundStair(k,{j,h,H,roof},s,r,d,mat='teal',extra=.68){
 const c=k.edge(j).at(s,-d)
 k.drum(c,r,r,0,H+extra,mat+'/cwband/'+h,{roof,autoRoof:false,cope:null,sides:28})
 for(let y=h;y<=H+.05;y+=h)k.part(...c,y-.26,2*r+.23,.24,2*r+.23,ash,0,pole)
 k.part(...c,H+extra,2*r+.25,.26,2*r+.25,pearl,0,pole)
}
// 단계 16
designs[16]=k=>{
 const a=wing(k,{faces:{7:'wtile/slit',1:'teal/cwband'}}),{j,s,H,h}=a
 for(const wall of [0,3,6])belts(k,wall,5,h,0xb9ada1,.18)
 glassCore(k,a,s,5.2,{color:0x81584e,top:1.2})
 k.fins(3,-21,21,8,0,H,.47,.63,.14,0x96695a)
 entry(k,a,{o:.55,canopy:3.05,color:pearl})
 roofArray(k,317,-98,H,12,13)
 roofRoom(k,318,-78,H,8,6,2.6)
}
// 단계 40
designs[40]=k=>{
 const a=wing(k,{faces:{24:'wtile/blank',hole:'silver/wide'}}),{H,h,j,W}=a
 stoneBays(k,k.p,j,4,rowSlots(14,W*2-1.1,2.68),{story:h,omit:(s,f)=>f<2&&Math.abs(s)<9.5,top:H})
 glassStrip(k,k.p,j,-9.1,9.1,2,h,{o:.48})
 k.fins(j,-8.55,8.55,6,0,h*2,.61,1.12,.71,ash)
 for(const t of [-1,1]){
  k.box(j,t*23,.63,0,4.6,H+1.15,1.04,pearl)
  k.box(j,t*22,1.18,2.5,.62,H-3,.16,graphite)
  roofRoom(k,248+t*22,37,H,6.5,10,1.13,pearl,ash)
 }
 k.box(j,0,.8,h*2,43,.88,1.8,pearl)
 entry(k,a,{o:.64,w:4.9,canopy:0})
 roofArray(k,249,-6,H,28,5)
}
// 단계 21
designs[21]=k=>{
 const a=wing(k,{form:'band',faces:{6:'wtile/ribbon',8:'silver/panel'}}),{j,h,H}=a
 for(const wall of [6,7,8])belts(k,wall,4,h,pearl,.55,.57)
 glassStrip(k,k.p,j,-9.3,6.35,2,h,{o:.54})
 k.fins(j,-9.28,6.4,3,0,2*h,.68,1.1,.49,ash)
 k.sign(j,7.8,.09,H-.68,'C3',1.04,'#334865')
 entry(k,a,{o:.74,canopy:1.54})
 roofRoom(k,157,-6,H,8,6,3.2,pearl,ash,-.77)
 // r214·267. 위아래 12단과 중간참, 계단 위쪽 옆으로 1층 통행 공간을 남긴다.
 const e=k.edge(6),top=k.y0+h,bottom=level(...e.at(5.72,1.32))+.09
 const rise=(top-bottom)/24,run=.29,first=-2.74,mid=first+12*run,last=mid+1.5
 const stair=u=>top-rise*(clamp(Math.floor((u-first)/run),0,12)+clamp(Math.floor((u-last)/run),0,12))
 const width=4.5
 k.box(6,-5.37,width/2,h-.35,5.26,.35,width,ash)
 k.box(6,mid+.75,width/2,h-12*rise-.27,1.5,.27,width,pearl)
 for(const u of [-7.82,-3.27])k.box(6,u,width-.2,-.18,.35,h,.37,pearl)
 for(const start of [first,last])for(let i=0;i<12;i++){
  const u=start+(i+.5)*run,y=stair(u)-k.y0
  k.box(6,u,width/2,y-.23,run,.23,width,pearl)
  k.box(6,u+.103,width/2,y,.043,.011,width-.06,graphite)
 }
 for(const v of [.13,width-.13]){
  for(const [a,b,i,j] of [[-8,first,0,0],[first,mid,0,12],[mid,last,12,12],[last,5.72,12,24]]){
   for(const y of [-.13,.23,.92])k.brace(6,a,h-i*rise+y,b,h-j*rise+y,v,y===.92?.075:.38,y===.92?zinc:ash)
   for(let n=0;n<4;n++)k.box(6,lerp(a,b,n/4),v,h-lerp(i,j,n/4)*rise+.38,.061,.55,.061,graphite)
  }
 }
 const [x,z]=e.at(0,0)
 platforms.push((a,b)=>{
  const u=(a-x)*Math.cos(e.r)-(b-z)*Math.sin(e.r),v=((a-x)*Math.sin(e.r)+(b-z)*Math.cos(e.r))*e.sign
  if(u>=-3.44&&u<=5.72&&v>=0&&v<=width)return stair(u)
 })
}
// 단계 20
designs[20]=k=>{
 const a=wing(k,{faces:{1:'wtile/slit',5:'wtile/wide',6:'sky/cw',7:'wtile/blank'}}),{j,s,W,h,H}=a
 glassStrip(k,k.p,j,-W+.34,W-.34,5,h,{o:.23,frame:0x547b94})
 for(const t of [-1,1])k.box(j,t*(W-.41),.46,0,.83,H,1.15,ivory)
 k.box(j,0,.46,H-.82,2*W,.82,1.15,ivory)
 for(const dx of [-18,-6,6,18])k.box(j,s+dx,.49,0,.76,H,1.05,pearl)
 k.box(j,s,.94,2*h,12.63,.69,2,ivory)
 entry(k,a,{o:.51,w:5.3,porch:{w:11.46,h:3.82,t:.49,d:3.63,post:.62,color:pearl}})
 roofArray(k,8,61,H,14,4,.51)
 roofArray(k,25,52,H,14,4,.51)
}
// 단계 17
designs[17]=k=>{
 const a=wing(k,{faces:{6:'terra/blank'}}),{j,h,H,W}=a
 roundStair(k,a,-W+5,5.35,3.15,'terra',.12)
 const c=k.edge(j).at(-W+5,-3.15)
 for(let f=0;f<3;f++)k.drum(c,5.43,5.43,f*h+1.17,f*h+2.95,'teal/cw/1.78',{cope:null,autoRoof:false,sides:28})
 glassStrip(k,k.p,j,-7,4,1,h)
 k.porch(j,-1.45,0,{w:12.7,d:2.55,t:.65,h:3.52,n:4,color:ivory})
 glassCore(k,a,9,4.65,{color:0x995f4f})
 k.sign(j,W-1.65,.08,H-.66,'C11',1.12,'#254077')
 entry(k,a,{o:.51,canopy:1.65})
 roofRoom(k,-43,-35,H,7,9,2,pearl,a.roof)
}
// 단계 18
designs[18]=k=>{
 const a=wing(k,{faces:{5:'wtile/pair',9:'vorange/strip'}}),{j,h,H,s}=a
 for(const wall of [0,2,4,6,8,10])belts(k,wall,3,h,0xd67537,.46,.29)
 glassCore(k,a,s,5.86,{color:oxide,top:1,o:.55})
 for(const t of [-1,1])k.brace(j,s+t*3,0,s+t*4.34,H+1,.84,.64,oxide)
 entry(k,a,{o:.73,porch:{w:8,d:2.8,color:pearl,edge:oxide}})
 roofRoom(k,-120,55,H,6,5,2.4,pearl,ash,.51)
}
// 단계 13
designs[13]=k=>{
 const a=wing(k,{story:4.7,faces:{1:'wtile/slit',2:'aquaw/blank'}}),{j,H,h,W}=a
 k.mass([[144,-246],[144,-220],[180,-220],[180,-246]],H,H+5.3,'wtile/blank',{roof:a.roof,autoRoof:false})
 glassStrip(k,k.p,j,-W+1,W-3,2,h,{sill:1.1,step:1.65})
 k.box(j,0,.59,h-.44,2*W,.87,1.62,ivory)
 k.box(j,0,.62,H-.53,2*W,.64,1.5,ivory)
 roundStair(k,a,W-3,3.25,2.18,'aqua',.07)
 k.fins(1,-23,23,12,0,H,.62,.9,.37,pearl)
 k.frame(1,-6,5,0,H+.4,.55,.65,.76,oxide)
 entry(k,a,{o:.43,porch:{w:13.4,n:4,h:3.92,t:.44,d:4.7,color:pearl}})
}
// 단계 6
designs[6]=k=>{
 const a=wing(k,{cope:indigo}),{j,s,h,H,W}=a
 for(const wall of [1,2,8,9]){
  const L=k.edge(wall).L
  belts(k,wall,3,h,indigo,.57,.33)
  k.fins(wall,1-L/2,L/2-1,Math.round(L/3.7),h,2*h,.19,.84,.29,ivory)
 }
 glassCore(k,a,s,6.35,{color:pearl,top:.86})
 entry(k,a,{o:.54,w:5,canopy:3.15,color:pearl})
 roofRoom(k,-86,-214,H,6.5,6.5,2,pearl,a.roof,.89)
}
// 단계 5
designs[5]=k=>{
 const a=wing(k,{faces:{0:'white/slit',2:'white/blank'}}),{j,H,h,W}=a
 glassCore(k,a,0,4.33,{color:0x855241})
 // 아치형 현관의 굽은 금속 덮개
 const arc=Array.from({length:13},(_,i)=>[1.48-1.78*Math.cos(i*Math.PI/12),3.2+1.05*Math.sin(i*Math.PI/12)])
 k.profile(j,-3,3,[...arc,...arc.slice().reverse().map(([o,y])=>[o,y-.15])],0x784738)
 entry(k,a,{o:.53,canopy:0})
 for(const x of [-1,1])k.box(j,x*(W-.71),.16,0,1.4,H,.45,pearl)
 roofRoom(k,-184,-200,H,5,6,1.85,0x9f7260,a.roof)
}
// 단계 3
designs[3]=k=>{
 const a=wing(k,{base:[3.86,'brick/bays'],faces:{1:'wtile/slit',3:'wtile/slit'}}),{j,H,h,W}=a
 for(const wall of [0,2]){
  k.box(wall,0,.11,h-.12,k.edge(wall).L,.43,.48,ash)
  k.fins(wall,-W+2,W-2,11,h,3*h,.17,.42,.09,ash)
 }
 glassCore(k,a,0,5.24,{color:indigo,top:.51,o:.57})
 k.pediment(j,-3.2,3.2,H+.28,1.77,1.24,.41,indigo)
 for(const x of [-1,1])k.brace(j,x*3.35,H+.21,0,H+2.18,1.08,.23,pearl)
 entry(k,a,{o:.73,canopy:3.52,color:ash})
 for(const x of [-1,1])roofRoom(k,-241,-234+x*26,H,7,6,2.41,pearl,ash)
}
// 단계 2
designs[2]=k=>{
 const a=wing(k,{cope:0x8e6a59}),{j,s,H,h}=a
 for(const wall of [1,2,6,7,8]){
  belts(k,wall,5,h,0xc1a18a,.23,.48)
  k.box(wall,0,.38,H-.44,k.edge(wall).L+1,.54,1.17,0xad846e)
 }
 glassCore(k,a,s,7.44,{o:.67,color:0x9e715d,top:1})
 entry(k,a,{o:.83,w:5,canopy:2.45})
 roofRoom(k,-307,-214,H,6.5,8,2.21,0xac8072,a.roof)
}
// 단계 4
designs[4]=k=>{
 const a=wing(k,{faces:{3:'skyw/shop',2:'white/blank'}}),{j,s,H,h,W}=a
 k.profile(j,-W-.28,W+.28,[[1.42,H+1.68],[-8,H],[-8,H-.38],[1.42,H+1.13]],ivory)
 k.brace(j,-W+1.6,0,-W+6,H+1.25,1.1,.59,oxide)
 glassCore(k,a,0,6.84,{o:.52})
 entry(k,a,{o:.68,canopy:1.85})
}
// 단계 7
designs[7]=k=>{
 const a=wing(k,{faces:{5:'white/slit'}}),{j,s,H,h}=a
 roundStair(k,a,s,3.35,2.16,'teal',1.46)
 for(const wall of [3,4])belts(k,wall,5,h,0xb38c77,.19)
 entry(k,a,{o:1.36,w:4.56,canopy:2.33,color:ash})
 for(let f=1;f<5;f++){
  k.box(5,4,.83,h*f-.23,6,.28,2.05,pearl)
  k.box(5,4,1.82,h*f+.93,6,.075,.075,graphite)
  k.fins(5,1,7,9,h*f,.93,.047,.06,1.82,graphite)
 }
}
// 단계 8
designs[8]=k=>{
 const a=wing(k,{faces:{6:'terra/bays'}}),{j,s,h,H}=a
 glassCore(k,a,s,6.47,{o:.72,top:1.6,color:ash})
 k.frame(j,s-3.61,s+3.61,-.37,H+1.19,.25,.52,.93,0x836557)
 for(let f=1;f<=3;f++)for(let i=0;i<4;i++){
  k.box(j,i*5,.34,h*f+.1,1.04,.63,.52,pearl)
  k.box(j,i*5,.63,h*f+.18,.63,.46,.05,graphite)
 }
 entry(k,a,{o:.86,canopy:2.9})
 k.gable(k.rect(j,s-3.46,s+3.46,3.9,.93),1,3.19,.78,0x757d7d,.18,pearl)
 roofRoom(k,-116,-356,H,8,6,2,ash,a.roof)
}
// 단계 9
designs[9]=k=>{
 const a=wing(k,{base:[7.72,'terra/hall/7.72']}),{j,s,h,H,W}=a
 for(const wall of [1,3]){
  const L=k.edge(wall).L,N=Math.round(L/6)
  for(const [x] of rowSlots(N,L)){
   const F=real.frame(k.edge(wall),k.y0)
   real.curtain(F,x-1.81,x+1.81,[[.72,3.55,2],[3.55,4.17,1],[4.17,6.62,2]],{o:.22,pitch:1.2})
   k.frame(wall,x-2,x+2,.55,6.19,.21,.32,.33,0xb18b79)
  }
 }
 glassCore(k,a,s,6.31,{o:.66,top:.5})
 entry(k,a,{o:.89,w:5.26,porch:{d:3.74,h:4.46,w:9.35,n:2,post:.76,color:0xc9b8a7}})
 roofArray(k,15,-335,H,27,5,-.11)
}
// 단계 10
designs[10]=k=>{
 const j=1,W=k.edge(j).L/2,h=3.83,H=9*h,b=4*h
 // 전면 오른쪽 네 개 층은 기둥 사이를 지나갈 수 있도록 뒤로 물린다.
 const p=k.notch(j,-1.27,W-4.45,6.6)
 k.mass(p,0,b,{all:'aquaw/band/3.83',2:'silver/blank',3:'teal/cwband/3.83'},{autoRoof:false,cope:null})
 k.open(k.rect(j,-1.26,W-4.46,.25,-6.48))
 k.columns(j,[.1,9.43,18.72],-1.3,0,b,.97,0xd0cdc3)
 for(let f=1;f<4;f++)k.box(j,9.44,-5.62,f*h-.12,20.9,.44,2.02,ash)
 k.mass(k.p,b,H,{all:'aquaw/band/3.83',0:'wtile/pair',2:'wtile/slit'},{roof:0x789c80,autoRoof:false})
 for(let i=1;i<=9;i++){
  const w=i<4?W-1.27:2*W
  k.box(j,w/2-W,.27,i*h-.35,w,.45,.74,pearl)
  k.box(j,w/2-W,.15,(i-1)*h+.78,w,.15,.41,ash)
 }
 const a={j,W,H,h,n:9,s:-8}
 glassCore(k,a,W-2.28,4.21,{o:1.16,color:0x80a4a4,top:1.67})
 glassStrip(k,k.p,j,-12,-3.46,2,h,{o:.58})
 k.box(j,-7.88,.37,6*h,3.6,3*h,.83,pearl)
 entry(k,a,{o:.86,w:5.6,canopy:3.35})
 roofArray(k,66,-294,H,32,5,-.032)
 roofRoom(k,90,-296,H,6.5,9,3,ash,pearl)
}
// 단계 11
designs[11]=k=>{
 const a=wing(k,{story:4.05}),{j,H,h}=a
 glassCore(k,a,-4.75,12.85,{color:0x925245,o:.56})
 k.frame(j,-11.31,1.86,0,H,.32,.74,.55,0x8e5247)
 k.fins(j,4,18.8,4,.15,H-.22,.42,.58,.21,0x985e4e)
 entry(k,a,{o:.77,w:3.37,canopy:1.82})
}
// 단계 33
designs[33]=k=>{
 const a=wing(k,{n:4,story:4.12,base:[8.24,'aquaw/wide/4.12']}),{j,H,h,W}=a
 const p=k.rect(2,-23,11,-2.8,-22)
 k.mass(p,H,H+2*h,'wtile/wide/4.12',{roof:0xcbcfcb,autoRoof:false})
 roofRoom(k,-11,393,H+2*h,9,6,2,pearl,ash,.31)
 glassStrip(k,k.p,2,-13,16,2,h,{o:.39,step:1.58})
 k.porch(2,1,.34,{w:25,h:4.4,d:4.27,n:4,post:.66,round:true,color:ash,edge:indigo})
 k.door(2,1,.59,{main:false,w:6.25,canopy:0})
 for(const wall of [0,2])belts(k,wall,4,h,ivory,.31,.43)
 k.box(j,0,.39,2*h,2*W,.73,.93,pearl)
 glassStrip(k,k.p,j,-6.8,6.8,2,h,{o:.44})
 entry(k,a,{w:5.6,o:.63,porch:{w:13,d:4.1,h:3.73,post:.55,round:true,color:0x53998e,posts:pearl}})
 k.box(2,17.55,-12,H+.16,11.1,.13,19,0x547eac)
}
// 단계 34
designs[34]=k=>{
 const a=wing(k),{j,h,H}=a
 for(const wall of [1,12])belts(k,wall,4,h,pearl,.31,.53)
 for(const [y,t,color] of [[H, .51,ash],[H-h,.45,pearl],[h*2,.64,0xae6e52]]){
  // 얕은 원호의 처마를 짧은 구간별로 잇는다.
  for(let i=-6;i<=6;i++){
   const v=i*.059,[x,z]=k.edge(j).at(25*Math.sin(v),25*Math.cos(v)-23.2)
   k.part(x,z,y,1.56,t,1.5,color,k.edge(j).r+v*k.edge(j).sign)
  }
 }
 glassStrip(k,k.p,j,-6.55,6.55,3,h,{o:.73})
 k.columns(j,[-5.63,5.63],2.23,0,2*h,.83,ivory)
 k.box(j,0,1.24,2*h,14.85,.44,2.45,0x9a654d)
 entry(k,a,{o:.98,w:5,canopy:2.19})
}
// 단계 37
designs[37]=k=>{
 const a=wing(k),{j,s,h,H}=a
 glassCore(k,a,s,7.42,{o:.87,top:.4,color:0xb27461})
 for(const wall of [2,4,8])belts(k,wall,5,h,0xbe8971,.21)
 k.fins(j,1.1,18.61,4,0,H,.43,.93,.27,0xa5725e)
 entry(k,a,{o:1.02,porch:{w:9.7,d:3,h:3.58,t:.41,color:graphite,post:.26}})
 roofRoom(k,35,347,H,7.2,6.6,2.7,0xaf7b6f,a.roof,-.065)
}
// 단계 14
designs[14]=k=>{
 const a=wing(k,{story:5.52,faces:{4:'white/band/5.52'}}),{j,W,H,h}=a
 // 대공간 상부의 얕은 곡면 금속 지붕과 양쪽 처마
 const arc=Array.from({length:21},(_,i)=>[.5-(W+.5)*i/10,H+3.5*(1-(i/10-1)**2)])
 k.profile(5,-22.76,22.76,[...arc,[-2*W-.5,H-.32],[.5,H-.32]],0xe0e1dc)
 for(let i=-20;i<=20;i+=5)k.profile(5,i-.048,i+.048,[...arc.map(([o,y])=>[o,y+.12]),...arc.slice().reverse()],ash)
 for(const wall of [3,4,5])belts(k,wall,2,h,0x78a495,.62,.45)
 k.fins(j,-W+1,W-1,13,h,5.48,.32,.84,.32,ivory)
 glassStrip(k,k.p,j,-9,9,1,4.34,{o:.37})
 entry(k,a,{o:.55,y:1.09,w:6.44,porch:{w:19,n:4,d:3.82,h:4.11,t:.52,color:pearl}})
}
// 단계 15
designs[15]=k=>{
 const a=wing(k,{story:6.1,form:'hall',cap:false}),{j,W,H}=a
 k.gable(k.p,0,H,1.68,0xa85835,.51,ivory)
 for(const wall of [0,1,2,3]){
  const w=k.edge(wall).L/2
  k.fins(wall,-w+.16,w-.16,wall%2?4:6,0,H,.31,.48,.21,oxide)
  belts(k,wall,2,H/2,oxide,.25,.45)
 }
 for(const t of [-1,1])k.brace(j,0,H+1.7,t*(W+.42),H-.12,.46,.26,oxide)
 k.sign(j,0,.49,H+.27,'N7',1.13,'#214474')
 entry(k,a,{o:.54,y:.83,w:3.18,canopy:1.32})
}
// 단계 19
designs[19]=k=>{
 const a=wing(k),{j,s,H}=a
 k.fins(j,-16.85,16.85,6,0,H,.36,.69,.24,0xc08768)
 glassStrip(k,k.p,j,-4.53,4.53,1,3.74,{o:.65})
 entry(k,a,{o:.83,y:.84,porch:{w:8.17,t:.4,h:3.22,d:3.36,color:pearl,posts:graphite,post:.3}})
 roofRoom(k,-98,203,H,8,5.3,2.1,pearl,ash,1.17)
}
// 단계 22
designs[22]=k=>{
 const a=wing(k,{form:'pair',faces:{3:'sky/cwband'}})
 k.fins(2,-11.8,11.8,6,0,a.H,.24,.34,.11,pearl)
 glassCore(k,a,0,4.74,{o:.46,color:pearl})
 entry(k,a,{o:.69,canopy:1.6})
}
// 단계 23
designs[23]=k=>{
 const a=wing(k),{j,H,h}=a
 belts(k,j,2,h,pearl,.44,.74)
 glassStrip(k,k.p,j,-1.44,9.44,1,h,{o:.39})
 entry(k,a,{o:.6,w:4.65,canopy:2.82})
 roofArray(k,127,28,H,25,4)
}
// 단계 39
designs[39]=k=>{
 const a=wing(k,{story:3.2,base:[3.2,'silver/shop/3.2'],faces:{1:'russet/dorm/3.2',4:'peach/sparse/3.2'}}),{j,H,h}=a
 k.fins(j,-14.6,14.6,9,h,H-h,.38,.49,.16,pearl)
 k.columns(j,[-13.6,-6.54,6.54,13.6],.72,0,h,.65,ash,false)
 k.box(j,0,.49,h,32.75,.52,1.58,pearl)
 for(const [wall,s,w,t,color] of [[1,-4,20,4,0xd8b965],[3,6.81,7.3,5,indigo]]){
  k.mass(k.rect(wall,s-w/2,s+w/2,.66,-.22),H-t*h,H,'silver/punch/3.2',{autoRoof:false,roof:ash,cope:null})
  k.frame(wall,s-w/2,s+w/2,H-t*h,t*h,.37,.37,.79,color)
 }
 glassStrip(k,k.p,j,-5,5,1,h,{o:.34})
 entry(k,a,{o:.49,w:4.64,canopy:1.93,h:2.59})
}
// 단계 25
designs[25]=k=>{
 const j=2,h=3.15,H=11*h,W=k.edge(j).L/2
 const q=k.notch(j,-4.38,4.38,1.51)
 k.mass(q,0,H,{all:[[h*2,'russet/pair/3.15'],[H,'peach/dorm/3.15']],3:'slate/balcony/3.15'},{autoRoof:false,cope:0xb59a84})
 k.hip(k.p,H,1.28,0x51565a,.72,.82)
 for(let i=2;i<=11;i++){
  k.box(j,0,.03,h*i-.22,W*2+.34,.26,.45,0xb38f75)
  k.box(j,0,-.67,h*i-.31,8.92,.32,1.92,0xc9b199)
  k.box(j,0,.25,h*i+.87,8.83,.071,.09,graphite)
  k.fins(j,-4.26,4.26,12,h*i,.88,.057,.072,.25,graphite)
 }
 glassStrip(k,k.p,j,-4.26,4.26,2,h,{o:.18})
 entry(k,{j,s:0,W},{w:5.52,canopy:1.82,h:2.58,color:graphite})
}
// 단계 26
designs[26]=k=>{
 const a=wing(k,{story:3.36,mat:'orange'}),{j,s,h,H,W}=a
 for(const wall of [1,8]){
  const L=k.edge(wall).L
  belts(k,wall,5,h,0x9b4435,.29,.57)
  k.fins(wall,.17-L/2,L/2-.17,6,0,H,.27,.53,.24,0xb65641)
 }
 glassCore(k,a,s,6.5,{color:graphite,o:.86,top:.5})
 k.frame(j,s-3.65,s+3.65,-.39,H+.39,.32,.74,.97,graphite)
 k.sign(j,-W+1.78,.61,H-1.44,'D6',1.41,'#1e3552')
 entry(k,a,{o:1.07,canopy:1.36,color:graphite})
 roofRoom(k,260,206,H,6,8,3.24,0xc58770,a.roof,.78)
 roofArray(k,278,191,H,11,4,.78)
}
// 두 고층동의 슬래브가 바깥으로 나오고 난간 안으로 창이 물러난다.
function dormTerraces(k,j,s0,s1,n,h,bays){
 const w=s1-s0,s=(s1+s0)/2
 for(let f=2;f<=n;f++){
  const y=f*h
  k.box(j,s,.64,y-.2,w,.24,1.58,0xcaa98b)
  if(f===n)break
  k.box(j,s,1.4,y,w,.63,.14,0xcbaf95)
  k.box(j,s,1.4,y+.96,w,.085,.12,graphite)
  k.fins(j,s0,s1,bays*2+1,y+.64,.33,.052,.06,1.4,graphite)
 }
 k.fins(j,s0,s1,bays+1,2*h,(n-2)*h,.27,1.59,.66,0xbb9377)
}
// 단계 27
designs[27]=k=>{
 const j=1,h=3.12,W=k.edge(j).L/2,H=12*h
 k.mass(k.p,0,2*h,{all:'terra/wide/3.12',1:'teal/cwband/3.12'},{roof:0xcccfca,autoRoof:false})
 const q=k.rect(j,-27,6,-.12,-15.45)
 k.mass(q,2*h,H,{all:'peach/dorm/3.12',0:'peach/balcony/3.12',1:'peach/slit/3.12'},{roof:0xcccfca,autoRoof:false})
 dormTerraces(k,j,-26.85,5.7,12,h,8)
 k.mass(k.rect(j,-29,-26.3,1.84,-9.83),2*h,H+.47,'terra/slit/3.12',{autoRoof:false})
 entry(k,{j,W,s:0},{w:4.42,canopy:2.71,h:2.55})
}
// 단계 28
designs[28]=k=>{
 const a=wing(k,{story:3.12,base:[6.24,'terra/wide/3.12'],faces:{2:'peach/blank',0:'peach/slit/3.12'}}),{j,h,H,W}=a
 dormTerraces(k,j,-W+.51,W-3.4,12,h,8)
 k.box(j,W-1.64,.33,0,3.32,H,.82,0xb2846b)
 for(let i=2;i<12;i++)k.box(j,W-1.65,1.16,i*h,3.43,.25,1.85,0xd9c4af)
 glassStrip(k,k.p,j,-5,5,2,h)
 entry(k,a,{o:.42,w:4.5,canopy:3.15,h:2.56})
}
// 단계 29
// 철거 전 번호와 경계만 보관한다. 지면의 건물 음영과 충돌도 없앤다.
function formerSite(k){
 k.open(k.p)
 k.enter(fronts[k.id],0,0,{path:0})
 g.save()
 line(g,k.p);g.closePath()
 g.fillStyle=g.strokeStyle='#879a61';g.lineWidth=4.15
 g.fill();g.stroke();g.clip()
 // 기존 잔디와 같은 농도의 색 변화로 철거 전 윤곽을 지운다.
 for(let i=0;i<125;i++){
  g.fillStyle=i%2?'#3c4e2414':'#b8c48816'
  g.beginPath()
  g.arc(k.mid[0]+42*Math.sin(i*7.31),k.mid[1]+35*Math.cos(i*2.89),2+i%9,0,7)
  g.fill()
 }
 g.restore()
 groundTex.needsUpdate=true
}
designs[29]=formerSite
// 단계 31
designs[31]=k=>{
 const j=0,h=3.11,H=h*12,b=2*h,W=k.edge(j).L/2
 // 북동쪽 진입로를 향한 회색 기단, 후퇴한 숙소동과 두 개의 수직부
 k.mass(k.p,0,b,{all:'slate/wide/3.11',0:'basalt/blank'},{autoRoof:false,roof:ash})
 const p=k.pull(j,2.75)
 k.mass(p,b,H,{all:'wtile/dorm/3.11',1:'wtile/punch/3.11',3:'wtile/slit/3.11'},{autoRoof:false,roof:0xc7c9c7})
 for(const [s,w,top,o,m] of [[-16,9,H+1.56,.87,'wtile'],[13.55,6.72,H+3.43,1.25,'redpanel']]){
  const q=k.rect(j,s-w/2,s+w/2,o,-4.1)
  k.mass(q,b,top,m+'/blank',{autoRoof:false,roof:ash,cope:0xc4bdb5})
  const x=s+(s<0?1.36:-.7)
  for(let f=2;f<12;f++){
   k.box(j,x,o+.07,f*h+.32,1.53,2.36,.22,indigo)
   k.box(j,x,o+.23,f*h+1.97,1.58,.086,.13,graphite)
   k.box(j,x,o+.23,f*h+.32,.063,2.36,.13,graphite)
  }
  k.box(j,s-w/2+.24,o+.06,b,.43,top-b,.19,s<0?ash:0xb3644b)
 }
 k.box(j,7.76,-2.67,H-7.64,5.02,4.08,.44,0x805344)
 for(const x of [-18,18]){
  k.box(j,x,.19,1.7,20.3,.93,.36,0x2b414e)
  k.fins(j,x-9.95,x+9.95,14,1.7,.96,.082,.13,.38,ash)
  k.box(j,x,.22,2.75,20.32,.11,.39,ash)
 }
 glassStrip(k,k.p,j,-6.06,6.06,2,h,{o:.53,frame:graphite,sill:.35})
 entry(k,{j,W,s:0},{o:1.1,w:5.71,h:2.65,path:6.1,porch:{w:9.67,t:.63,d:3.06,h:3.1,color:oxide,post:.46}})
 const e=k.edge(j),[x,z]=e.at(0,-11.32)
 roofArray(k,x,z,H,44,3,e.r)
 // 현관의 적갈색 포장 띠가 저층부 사이를 지나 북동쪽 교내 도로 앞까지 이어진다.
 const at=(u,v)=>e.at(u,v+1.1)
 const pave=(lo,hi,from,to,color)=>{
  const pos=[]
  for(let v=from;v<to;v+=.6){
   const b=Math.min(v+.6,to)
   for(const [u,t] of [[lo,v],[lo,b],[hi,b],[lo,v],[hi,b],[hi,v]]){
    const [x,z]=at(u,t)
    pos.push(x,level(x,z)+.098,z)
   }
  }
  const geom=new T.BufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));geom.computeVertexNormals()
  real.add(new T.Mesh(geom,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.91})))
 }
 pave(-1.1,1.1,.43,27.4,0xb87965)
 for(const t of [-1,1]){
  pave(1.1*t,2.82*t,.43,27.4,0xcfcac0)
  pave(2.82*t,5.43*t,.43,5.3,0xbdbab2)
 }
 const paved=(x,z)=>{
  const [a,b]=at(0,0),v=(x-a-z+b)*Math.SQRT1_2,u=Math.abs(x-a+z-b)*Math.SQRT1_2
  return v>0&&v<28.1&&u<(v<5.6?5.6:3.52)
 }
 land.paved.push(paved)
 land.extra.push(()=>{
  for(const list of [bushes,petals])for(let i=list.length-1;i>=0;i--)if(paved(...list[i]))list.splice(i,1)
 })
}
// 단계 32
// 원래 정진관의 번호를 신축 해송관의 저층부에 사용한다.
designs[32]=k=>{
 const a=wing(k,{story:3.25,base:[3.25,'slate/panel/3.25'],faces:{0:'wtile/blank'}}),{j,h,W,H}=a
 glassStrip(k,k.p,j,-W+.76,W-.76,2,h,{o:.21,step:1.03})
 for(const t of [-1,1])k.box(j,t*(W-.36),.38,0,.73,H,.84,0xd2cdc0)
 k.box(j,0,.38,H-.71,2*W,.71,.84,0xd2cdc0)
 k.fins(j,-W+1,W-1,7,h,H-h,.14,.75,.39,ash)
 entry(k,a,{o:.44,w:2.91,h:2.47,canopy:1.32})
}
// 단계 42
designs[42]=k=>{
 const a=wing(k,{story:3.38,mat:'russet',cope:0x5d5149}),{j,s,h,H,W}=a
 const c=k.edge(j).at(s,-.94)
 // 적벽돌 사이를 감아 도는 두 줄의 계단실 창
 for(const [y,t,face] of [[0,3.46,'brick/blank'],[3.46,4.89,'teal/cw/1.43'],[4.89,6.98,'russet/blank'],[6.98,8.41,'teal/cw/1.43'],[8.41,11.17,'russet/blank']]){
  k.drum(c,2.67,2.67,y,t,face,{sides:28,autoRoof:false,cope:null,roof:0x63564a})
  k.part(...c,t,5.59,.11,5.59,0x5b5048,0,pole)
 }
 for(const wall of [5,7])k.box(wall,0,.36,H-.32,k.edge(wall).L+.36,.32,1.35,0x5d534a)
 k.part(...c,2.84,8.65,.86,8.65,0x605249,0,pole)
 k.sign(j,s,3.47,3.21,'글 로 컬 관',.54,'#eee9dc',k.p,3.2)
 k.sign(j,-W+1.48,.08,H-.94,'D7',1.06,'#253a57')
 entry(k,a,{o:1.79,w:4.21,h:2.55,canopy:0})
}
// 단계 12
designs[12]=k=>{
 const a=wing(k,{story:6.38,form:'blank'}),{j,W,H}=a
 for(const wall of [0,2]){
  k.fins(wall,-W+1,W-1,9,0,H,.46,.46,.09,graphite)
  k.louvers(wall,-W+.57,W-.57,H-1.58,1.31,.21,.29,graphite)
 }
 for(const x of [-10.8,10.8]){
  k.box(j,x,.38,0,5.62,4.27,.21,ash)
  k.frame(j,x-2.93,x+2.93,0,4.36,.19,.33,.49,graphite)
  for(let i=1;i<12;i++)k.box(j,x,.51,.35*i,5.49,.038,.041,graphite)
 }
 entry(k,a,{w:2.15,canopy:1.24})
}
// 단계 41
designs[41]=k=>{
 const a=wing(k,{faces:{3:'sky/cwband/3.86'}}),{j,h,H}=a
 k.fins(j,-6.65,6.65,6,0,H,.47,.53,.12,pearl)
 glassStrip(k,k.p,j,-2,2,1,h,{o:.42})
 entry(k,a,{o:.6,w:3.07,canopy:1.26})
}
// 단계 43
designs[43]=k=>{
 const a=wing(k,{story:5.14,mat:'metal',cope:indigo}),{j,h,W}=a
 k.gable(k.rect(j,-W,W,0,-9.8),0,h+.1,1.1,0xab654b,.36,ash)
 k.fins(j,-W+.46,W-.46,6,0,h,.23,.43,.15,indigo)
 entry(k,a,{w:4.2,h:3.51,canopy:.85})
}
// 단계 46
designs[46]=k=>{
 const a=wing(k,{faces:{0:'wtile/slit',1:'wtile/blank'}})
 k.fins(0,-10,10,5,0,a.H,.29,.35,.14,ash)
 k.frame(1,-2.05,2.05,-.43,3.86,.33,.75,.24,graphite)
 entry(k,a,{o:.42,w:3.15,canopy:1.22})
}
// 단계 45
designs[45]=k=>{
 const a=wing(k,{faces:{1:'vorange/blank',2:'white/pair'}})
 glassCore(k,a,0,5.08,{o:.82,color:0xd36835,top:.63})
 k.frame(1,-3.51,3.51,-.83,a.H+1.55,.72,1.25,.62,0xca6231)
 entry(k,a,{o:1.04,w:3.1,canopy:.93})
}
// 단계 44
designs[44]=k=>{
 const a=wing(k,{faces:{2:'white/slit'}}),{j,H,h}=a
 belts(k,j,3,h,ash,.29,.45)
 k.frame(j,-3.97,3.97,-.67,H+.67,.54,1.38,.66,0xd36c31)
 glassCore(k,a,0,6.57,{o:.73,color:0xd36c31})
 entry(k,a,{o:.96,canopy:1.3})
}
// 단계 38
// 정문은 도로를 비우고 전광판과 대기실을 함께 배치한다.
designs[38]=k=>{
 formerSite(k)
}
// 단계 24
designs[24]=k=>{
 const a=wing(k,{story:3.66,faces:{4:'silver/blank',6:'sky/cwband/3.66'}})
 belts(k,6,2,a.h,ivory,.47,.43)
 k.enter(6,0,.1,{path:0})
}
// 단계 30
designs[30]=formerSite
// 단계 35
designs[35]=k=>{
 wing(k,{story:4.07,form:'ribbon',cope:0x758888})
 k.box(1,0,.17,.64,23.88,.33,.48,ash)
 k.enter(1,0,0,{path:0})
}
// 단계 36
designs[36]=k=>{
 wing(k,{story:4.05,faces:{3:'teal/cwband/4.05'}})
 k.box(3,0,.19,3.68,12.67,.35,.56,0x778b8e)
 k.enter(3,0,0,{path:0})
}

// 교내 외부 시설. 각도는 +x 방향에서 북쪽으로 회전하고 높이는 설치면을 기준으로 한다.
const zinc=0x909b9e, ink=0x343f46, ochre=0xe6ae36, timber=0x865638, chalk=0xe4e5df, red=0xd45b38
const halfTurn=Math.PI/2
const nearDoor=(x,z,r)=>targets.some(t=>{
 const [a,b]=closestPoint(x,z,...t.door,...t.entry)
 return Math.hypot(a-x,b-z)<r
})
// 넓은 구조물은 가로수와 풀을 비우고 기둥에만 충돌 반경을 둔다.
function reserve(x,z,w,d,r=0){
 const c=Math.cos(r),s=Math.sin(r),R=Math.hypot(w,d)/2+1
 const has=(a,b)=>Math.abs((a-x)*c-(b-z)*s)<w/2&&Math.abs((a-x)*s+(b-z)*c)<d/2
 land.paved.push(has)
 // 먼저 생긴 자동 관목이 계단, 지붕 또는 주차 구획을 관통하지 않게 한다.
 for(let i=bushes.length-1;i>=0;i--){
  const [u,v]=bushes[i]
  if(Math.abs(u-x)<R&&Math.abs(v-z)<R&&has(u,v))bushes.splice(i,1)
 }
 for(let j=Math.floor(((z-R)/D.size+.5)*TN);j<((z+R)/D.size+.5)*TN;j++)
 for(let i=Math.floor(((x-R)/D.size+.5)*TN);i<((x+R)/D.size+.5)*TN;i++)
 if(has((i+.5)*D.size/TN-D.size/2,(j+.5)*D.size/TN-D.size/2))turf[j*TN+i]=0
}
function fixture(x,z,r=.31){
 if(!nearDoor(x,z,r+.8))(blueprint.posts??=[]).push([x,z,r])
}
function row(x,z,a,b,gap,fn){
 const n=Math.max(1,Math.round(Math.hypot(a-x,b-z)/gap)),r=-Math.atan2(b-z,a-x)
 for(let i=0;i<=n;i++)fn(lerp(x,a,i/n),lerp(z,b,i/n),r,i)
}
function hedge(x,z,a,b,h=.65){
 row(x,z,a,b,1.06,(u,v)=>{if(!onLane(u,v,-1,1.58)&&!nearDoor(u,v,2.25))shrub(u,v,h,1.34)})
}
function rail(x,z,a,b,h=1.04,color=ink,mesh=false){
 let last
 row(x,z,a,b,mesh?2.85:2.07,(u,v,r,i)=>{
  const y=level(u,v)
  part(u,y-.16,v,.085,h+.21,.085,color,r)
  if(last){
   const [X,Y,Z]=last
   for(const f of mesh?[.05,.5,1]:[.24,.62,1])beam([X,Y+h*f,Z],[u,y+h*f,v],f===1?.056:.034,color)
   if(mesh)for(let j=1;j<12;j++)part(lerp(X,u,j/12),lerp(Y,y,j/12),lerp(Z,v,j/12),.022,h,.022,color,r)
  }
  last=[u,y,v]
 })
}
function lamp(x,z,r=0,twin=false){
 if(onLane(x,z,-1,.14)||nearDoor(x,z,1.35))return
 const f=gateFrame(x,z,r),h=twin?4.3:7.4,c=twin?0x758287:ink
 f.put(0,0,0,.31,.38,.31,c,pole)
 f.put(0,0,.3,.14,h-.1,.14,c,pole)
 f.put(0,.071,.55,.103,.4,.018,zinc)
 if(twin)for(const s of [-1,1]){
  f.bar([0,0,h-.36],[.52*s,0,h],.052,c)
  f.bar([.52*s,0,h],[s*.96,0,h-.13],.052,c)
  f.put(s*.96,0,h-.2,.53,.1,.53,c,pole)
  f.put(s*.96,0,h-.38,.19,.095,.19,0xfff0c4,ball)
 }else{
  f.bar([-.29,0,h-.36],[1.86,0,h-.19],.082,c)
  f.put(1.89,0,h-.25,.82,.125,.32,c)
  f.put(1.89,0,h-.28,.68,.035,.25,chalk)
 }
 fixture(x,z,.21)
}
function bollard(x,z,c=0x445977){
 const f=gateFrame(x,z,0)
 f.put(0,0,0,.19,.89,.19,c,pole)
 for(const h of [.59,.75])f.put(0,0,h,.195,.065,.195,ochre,pole)
 f.put(0,0,.89,.17,.035,.17,zinc,pole)
 fixture(x,z,.19)
}
function notice(x,z,r,wide=false){
 // 자홍색 외곽과 흰 안내면. 글자와 지도는 판독할 수 없어 비운다.
 const f=gateFrame(x,z,r),w=wide?1.96:1.28
 f.put(0,0,0,w+.18,.19,.44,ash)
 f.put(0,0,.18,w,2.16,.18,wide?ink:0xa4325d)
 f.put(-.05,.098,.36,w-.15,1.71,.027,0xf0f1eb)
 f.put(-.05,.115,1.96,w-.15,.085,.02,wide?0x54797b:0xd6c6cc)
 for(const s of [-.35,.35])fixture(...f.at(s*w,0),.36)
}
function seat(x,z,r=0){
 const f=gateFrame(x,z,r)
 for(const a of [-.71,.71]){
  f.put(a,0,0,.09,.45,.49,ink)
  f.bar([a,-.21,.39],[a,-.31,.88],.055,ink)
 }
 for(let i=0;i<5;i++)f.put(0,i*.105-.21,.43,1.83,.052,.092,timber)
 for(let i=0;i<3;i++)f.put(0,-.25-i*.029,.55+.123*i,1.83,.103,.05,timber)
 fixture(x,z,.47)
}
function mirror(x,z,r){
 const f=gateFrame(x,z,r)
 f.put(0,0,0,.075,2.65,.075,red,pole)
 disc(f,0,0,2.57,.445,red);disc(f,0,.067,2.57,.39,0xb0c5cf)
 fixture(x,z,.19)
}
// 세로로 놓인 얇은 원판
function disc(f,u,v,y,r,c){
 const mat=new T.MeshStandardMaterial({color:c,metalness:.28,roughness:.38})
 const [x,z]=f.at(u,v),m=new T.Mesh(new T.CylinderGeometry(r,r,.06,28).rotateX(Math.PI/2),mat)
 m.position.set(x,f.y0+y,z);m.rotation.y=f.r;model.add(m)
}
function panel(f,u,v,y,w,h,d){
 const g=new T.BoxGeometry(w,h,d)
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0x45616a,transparent:true,opacity:.58,roughness:.2,metalness:.25}))
 const [x,z]=f.at(u,v);m.position.set(x,f.y0+y+h/2,z);m.rotation.y=f.r;model.add(m)
}
// 강릉 야외 포장. 재질별로 정점과 UV를 모아 광장, 점자블록, 노면표시를 합쳐 그린다.
const paving=new Map()
function tiles(style){
 const c=surface(512)
 c.fillStyle='#877d72';c.fillRect(0,0,512,512)
 const n=style==='체크'?9:16
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const k=(i*19+j*23+i*j*17)%5
  c.fillStyle=style==='체크'?(i%3===1&&j%3===1?'#924c41':k<2?'#d4b884':'#ded3c0'):
   style==='적벽돌'?['#b46954','#bd7462','#b66850','#ad6150','#b36857'][k]:
   style==='보행로'?['#b79b88','#c7b9a8','#cab69f','#c7ac98','#b99783'][k]:
   style==='격자'?(i%2===j%2?'#dad5c9':'#777e84'):
   ['#b6ada1','#bcb5a9','#c9c2b9','#b0aca6','#c2bcb2'][k]
  c.fillRect(i*512/n,j*512/n,512/n-1,512/n-1)
 }
 if(style==='점형'||style==='선형'){
  c.fillStyle='#c38518';c.fillRect(0,0,512,512);c.fillStyle='#e9b538';c.fillRect(4,4,504,504)
  for(let i=0;i<4;i++)for(let j=0;j<(style==='점형'?4:1);j++){
   const x=64+128*i,y=64+128*j
   for(const [o,col] of [[7,'#ac7119'],[0,'#ffcf58']]){
    c.fillStyle=col;c.beginPath()
    if(style==='점형')c.arc(x+o,y+o,34,0,Math.PI*2)
    else c.roundRect(x-28+o,28+o,56,456,22)
    c.fill()
   }
  }
 }
 return texture(c)
}
function apronFace(p,kind,h=.11,uv,step=1.28){
 if(!paving.has(kind)){
  const opt=typeof kind==='string'?{map:tiles(kind)}:{color:kind}
  const mat=matte(new T.MeshStandardMaterial({...opt,roughness:.91,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))
  paving.set(kind,{mat,xyz:[],tex:[]})
 }
 const {mat,xyz,tex}=paving.get(kind)
 const custom=typeof h==='function'
 const g=drape(p,custom?0:h,step,mat,uv).geometry
 if(custom){
  const a=g.attributes.position.array
  for(let i=0;i<a.length;i+=3)a[i+1]=h(a[i],a[i+2])
 }
 for(const v of g.attributes.position.array)xyz.push(v)
 for(const v of g.attributes.uv.array)tex.push(v)
 g.dispose()
}
function pad(x,z,w,d,r,kind,h=.11,clear=true){
 const f=gateFrame(x,z,r)
 if(clear)reserve(x,z,w,d,r)
 const p=[f.at(-w/2,-d/2),f.at(w/2,-d/2),f.at(w/2,d/2),f.at(-w/2,d/2)]
 const size=kind==='점형'||kind==='선형'?.3:kind==='체크'?3.6:4
 apronFace(p,kind,h,(a,b)=>[((a-x)*Math.cos(r)-(b-z)*Math.sin(r)+w/2)/size,((a-x)*Math.sin(r)+(b-z)*Math.cos(r)+d/2)/size])
}
function band(x,z,a,b,w,kind,h=.11,clear=true){
 pad((x+a)/2,(z+b)/2,w,Math.hypot(a-x,b-z),Math.atan2(a-x,b-z),kind,h,clear)
}
function pavingPath(pts,w,kind,h=.11){
 for(let i=1;i<pts.length;i++)band(...pts[i-1],...pts[i],w,kind,h)
}
function tactile(x,z,a,b,h=.245){
 const r=Math.atan2(a-x,b-z)
 band(x,z,a,b,.3,'선형',h,false)
 for(const [u,v] of [[x,z],[a,b]])pad(u,v,.9,.6,r,'점형',h+.013,false)
}
function crossing(x,z,r,w=6.4,scarlet=true){
 const f=gateFrame(x,z,r),n=Math.round(w/.91)
 if(scarlet)pad(x,z,4.5,w,r,0xa64840,.132,false)
 for(let i=0;i<n;i++)pad(...f.at(0,(i+.5-n/2)*w/n),3.25,.43,r,0xf4f1e7,.151,false)
 for(const s of [-1,1]){
  pad(...f.at(-s*3.42,w*.25*s),.29,w*.44,r,chalk,.132,false)
  pad(...f.at(0,s*(w/2+.51)),2.4,.6,r,'점형',.244,false)
 }
}
function speedBump(x,z,r,w){
 const f=gateFrame(x,z,r)
 pad(x,z,2.35,w,r,ochre,.137,false)
 for(let v=-w/2+.78;v<w/2-.2;v+=1.18)band(...f.at(-1.12,v-.53),...f.at(1.12,v+.33),.5,chalk,.16,false)
}
function curve(points,width,color,y=.11,n=15){
 const path=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)))
 const line=path.getPoints(n).map(q=>[q.x,q.z])
 for(let i=1;i<=n;i++){
  const [a,b]=line[i-1],[x,z]=line[i],p=line[Math.max(0,i-2)],q=line[Math.min(i+1,n)]
  const edge=(x,z,u,v)=>{const s=width/2/Math.hypot(u,v);return [[x-v*s,z+u*s],[x+v*s,z-u*s]]}
  const [A,B]=edge(a,b,x-p[0],z-p[1]),[C,D]=edge(x,z,q[0]-a,q[1]-b)
  apronFace([A,B,D,C],color,y)
  reserve(x,z,width+.2,width+.2)
 }
}
function flushPaving(){
 for(const {mat,xyz,tex} of paving.values()){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(tex,2));g.computeVertexNormals()
  const m=new T.Mesh(g,mat);m.receiveShadow=true;model.add(m)
 }
 paving.clear()
}
// 노면 숫자의 가늘고 긴 획을 직접 그린다.
function speed30(x,z,r){
 const f=gateFrame(x,z,r)
 for(const [dx,pts] of [[-.53,[[-.38,-1.54],[.16,-1.54],[.38,-1.32],[.38,-.36],[.17,0],[-.14,0],[.17,0],[.38,.36],[.38,1.32],[.16,1.54],[-.38,1.54]]],
 [.53,[[-.36,-1.2],[-.18,-1.54],[.18,-1.54],[.36,-1.2],[.36,1.2],[.18,1.54],[-.18,1.54],[-.36,1.2],[-.36,-1.2]]]]){
  for(let i=1;i<pts.length;i++){
   const at=([u,v])=>f.at(dx+u,v)
   band(...at(pts[i-1]),...at(pts[i]),.185,0xf4f1e7,.14,false)
  }
 }
}
function warning(x,z,r){
 const f=gateFrame(x,z,r)
 f.put(0,0,0,.076,2.42,.076,zinc,pole)
 for(const [s,v,c] of [[1,0,red],[.78,.044,0xf7c446]]){
  f.shape([[-.61*s,0],[.61*s,0],[0,s]],{v,y:1.9+(1-s)*.34,depth:.047,skin:new T.MeshStandardMaterial({color:c})})
 }
 f.shape([[-.32,0],[-.18,.12],[.18,.12],[.32,0]],{v:.085,y:2.12,depth:.02,skin:new T.MeshStandardMaterial({color:ink})})
 fixture(x,z,.18)
}

const planted=[]
function avenueRow(x,z,a,b,gap=8.6){
 row(x,z,a,b,gap,(u,v)=>{
  if(!grassy(u,v)||onLane(u,v,-1,1.8)||nearDoor(u,v,4)||D.trees.some(([X,Z])=>Math.hypot(X-u,Z-v)<3.9))return
  planted.push([u,v])
 })
}
land.trees=()=>planted
land.extra.push(()=>{
 // 정문 전광판의 역삼각 받침과 남쪽의 유리 정류장. 바깥쪽은 잔디섬이다.
 const f=gateFrame(361,-166,1.46)
 reserve(361,-166,18,7,1.46)
 f.put(0,0,0,15,.2,5.1,0xbab8b1)
 f.put(0,0,3.51,14.3,.57,4.2,ink)
 f.put(-6.79,0,0,.72,3.71,4.2,graphite)
 f.put(-6.98,0,0,1.02,4.02,4.11,graphite,pole)
 for(const v of [-1.54,1.52])for(const s of [-1,1])f.bar([4.14,v,.08],[4.14+s*2,v,3.61],.29,ink,.34)
 f.put(2.41,1.2,4.06,9.35,5.75,1.46,0xbabfc4)
 f.put(2.41,1.99,4.11,9.27,5.63,.16,ink)
 f.put(.89,2.084,4.23,5.93,5.38,.035,0x337584)
 f.put(5.36,2.084,4.23,2.97,5.38,.035,0x99413d)
 for(let i=0;i<=10;i++)f.put(-2.15+i*.91,.45,4.12,.035,5.62,.055,zinc)
 for(const u of [1.53,3.21,4.89]){
  f.put(u,-.05,4.08,1.16,.79,.7,pearl)
  disc(f,u,-.43,4.47,.305,zinc)
 }
 for(const v of [-1.78,1.78]){
  panel(f,-3.61,v,.19,5.54,3.31,.05)
  for(let j=0;j<=4;j++)f.put(-6.39+j*1.39,v,.17,.072,3.4,.08,ink)
  for(const h of [.22,1.1,3.32])f.put(-3.61,v,h,5.61,.072,.08,ink)
 }
 f.put(-3.56,-1.22,.56,5.31,.09,.55,timber)
 for(const u of [-5.8,-3.55,-1.31])f.put(u,-1.22,.15,.095,.45,.47,ink)
 for(const u of [-6.8,-5.5,-4.1,-2.7,-1.3,4.14])for(const v of [-1.72,1.72])fixture(...f.at(u,v),.45)
 const plaza=[[355.7,-176],[363,-176],[372,-157],[368,-151],[353,-153]]
 model.add(drape(plaza,.105,1.8,new T.MeshStandardMaterial({color:0xbbb4a5,roughness:.94,side:T.DoubleSide})))
 reserve(362.5,-163,16,23)
 seat(365,-157,.2);seat(368,-157,.2)
 const stop=gateFrame(370,-156,-1)
 stop.put(0,0,0,.11,3.12,.11,zinc,pole);stop.put(0,0,2.25,.58,.87,.12,graphite)
 stop.put(0,.07,2.36,.48,.54,.025,pearl)
 hedge(364.5,-173,365,-166,.45)
 notice(343,-170,1.6,true)
 // 주 진입로 양쪽 외팔등과 지주를 댄 가로수, 현수막 틀
 land.paved.push((x,z)=>x>138&&x<355&&Math.abs(z+182.8)<4)
 for(const s of [-1,1]){
  for(const x of [150,181,220,251,283,315,340])lamp(x,x<236?-182.6+s*5.45:-183+s*8.41,s*halfTurn)
  avenueRow(144,-182.6+s*6.95,231,-182.6+s*6.95)
  avenueRow(244,-183+s*9.95,340,-183+s*9.95,8.7)
 }
 for(const x of [267,282,297,312]){
  const F=gateFrame(x,-171.72,Math.PI)
  for(const u of [-7,7])F.put(u,0,0,.08,1.57,.08,graphite,pole)
  F.put(0,0,.47,14,.86,.048,0xe8e7de)
  F.put(0,.03,.46,14,.08,.02,indigo)
 }
 for(const [x,z] of planted){
  const F=gateFrame(x,z,0)
  for(const a of [-1,1])F.bar([a*.78,0,0],[0,0,1.68],.07,timber)
 }
 // 트랙 북서편 청색 대기석
 shelter(241.8,-341,halfTurn,true)
 const table=gateFrame(249,-222,0)
 table.put(0,0,.74,1.8,.09,.77,timber)
 for(const s of [-1,1]){
  table.put(0,s*.68,.44,1.86,.08,.32,timber)
  table.put(s*.67,0,0,.12,.75,.7,timber)
  table.put(s*.67,0,.32,.1,.11,1.54,timber)
 }
 // 대운동장 서쪽 골조와 얕게 꺾인 지붕, 전면 관람석
 const stand=gateFrame(248,-302,halfTurn)
 reserve(248,-302,37,9,halfTurn)
 for(let i=0;i<=8;i++){
  const u=i*4.2-16.8
  stand.put(u,0,0,.64,3.98,2.55,pearl)
  for(const s of [-1,1])stand.bar([u,s*.97,3.28],[u,s*1.92,4.1],.28,pearl,.64)
  for(const v of [-.85,0,.85])fixture(...stand.at(u,v),.5)
  if(i%2===0){
   stand.put(u,0,4,.077,1.28,.077,zinc,pole)
   stand.put(u,.05,5.22,.69,.36,.24,graphite)
   stand.put(u,.19,5.25,.62,.29,.04,chalk)
  }
 }
 for(const s of [-1,1]){
  stand.bar([0,0,4.43],[0,s*3.44,4.06],.21,0xd2dbdc,35.4)
  stand.put(0,s*3.44,3.93,35.55,.29,.17,chalk)
  for(let i=-17;i<=17;i++)stand.bar([i,0,4.56],[i,s*3.44,4.18],.046,zinc)
 }
 for(let i=0;i<5;i++){
  const x=251.55+i*.82,y=level(x,-302)
  part(x,y-.56,-302,.84,.78,34,ash)
 }
 rail(255.65,-319,255.65,-285,.91)
 for(const [a,b] of [[-354,-321],[-283,-258]])row(245,a,245,b,2.65,(x,z,r)=>{
  const F=gateFrame(x,z,r)
  for(const s of [-.68,.68]){F.put(s,0,0,.09,.64,.09,0x713e46,pole);F.put(s,0,.32,.094,.12,.094,chalk,pole)}
  F.put(0,0,.57,1.41,.093,.09,0x713e46)
 })
 for(const z of [-347,-264]){
  const F=gateFrame(253,z,halfTurn)
  F.put(0,0,0,.17,9,.17,zinc,pole)
  F.put(0,0,8.89,2.64,.13,.14,zinc)
  for(const u of [-1,-.34,.34,1]){F.put(u,0,9,.56,.62,.35,graphite);F.put(u,.19,9.07,.5,.49,.04,chalk)}
 }
 for(const x of [321,358])rail(x,-477,x,-426,3.6,0x487c66,true)
 for(const z of [-477,-426])rail(321,z,358,z,3.6,0x487c66,true)
 rail(366,-382,366,-243,3.15,0x466e5a,true)
})

// 휘어진 지붕의 대기석과 보관대
function shelter(x,z,r,blue=false){
 const f=gateFrame(x,z,r),w=blue?6.3:7.8,c=blue?0x3d6688:0x467b68
 reserve(x,z,w+.4,2.4,r)
 for(const u of [-w/2,0,w/2]){
  f.put(u,-.84,0,.075,2,.075,zinc,pole);fixture(...f.at(u,-.84),.16)
 }
 for(let i=0;i<10;i++){
  const pt=t=>[0,.09-Math.cos(t)*.96,1.94+Math.sin(t)*.67]
  const a=pt(Math.PI*i/10),b=pt(Math.PI*(i+1)/10)
  f.bar(a,b,.052,c,w)
  for(const u of [-w/2,w/2])f.bar([u,...a.slice(1)],[u,...b.slice(1)],.078,zinc)
 }
 if(blue){
  panel(f,0,-.82,.29,w,1.64,.05)
  for(let i=-4;i<=4;i++){
   f.put(i*.64,0,.46,.57,.083,.55,0x4089c4)
   f.put(i*.64,-.24,.51,.57,.56,.084,0x327fb6)
   f.put(i*.64,0,0,.1,.46,.37,zinc)
  }
 }else{
  for(let u=-3.4;u<3.5;u+=.46){
   f.put(u,0,0,.045,.64,.045,zinc)
   f.bar([u,0,.64],[u,.45,.09],.04,zinc)
  }
  f.put(0,.44,0,w,.12,.08,graphite)
 }
}
function pergola(x,z,r=0,w=4.8){
 const f=gateFrame(x,z,r)
 reserve(x,z,w+.4,3.8,r)
 for(const a of [-1,1]){
  for(const b of [-1,1]){
   const u=a*(w/2-.35),v=b*1.27
   f.put(u,v,0,.26,.28,.26,ash);f.put(u,v,.28,.15,2.28,.15,0x644536)
   f.bar([u,v,2.02],[u-a*.47,v,2.47],.096,timber);fixture(...f.at(u,v))
  }
  f.put(0,a*1.28,2.43,w,.17,.14,timber)
  seat(...f.at(0,a*.94),r+(a>0?Math.PI:0))
 }
 for(let u=-w/2;u<=w/2;u+=.29)f.put(u,0,2.58,.12,.15,3.33,timber)
}
// 넓은 계단의 안쪽 참에서 지형까지 잇는다. 발판과 보행 높이를 같은 단으로 계산한다.
function flight(x,z,r,w,n,depth=1.3,wall=true,baseHeight){
 const f=gateFrame(x,z,r),t=.34,L=depth+n*t,b=baseHeight??level(...f.at(0,L))+.09,top=b+n*.15
 const ct=Math.cos(r),st=Math.sin(r)
 reserve(...f.at(0,L/2),w+.4,L,r)
 for(let i=0;i<=n;i++){
  const u=i?depth+(i-.5)*t:depth/2,h=i?top-.15*(i-1):top,d=i?t:depth
  const [a,c]=f.at(0,u),base=Math.min(h-.2,level(...f.at(-w/2,u))-.23,level(...f.at(w/2,u))-.23)
  part(a,base,c,w,h-base,d+.002,i%2?0xc8c6be:0xbfbcb3,r)
  if(i){const [px,pz]=f.at(0,u+.119);part(px,h+.004,pz,w-.08,.013,.045,0x797a76,r)}
 }
 for(const u of [-w/2,w/2]){
  if(wall)f.bar([u,depth,top-f.y0+.16],[u,L,b-f.y0+.16],.32,ash,.26)
  else{
   for(let j=0;j<=2;j++)f.put(u,lerp(depth,L,j/2),lerp(top,b,j/2)-f.y0-.06,.058,1,.058,zinc)
   for(const y of [.53,.91])f.bar([u,depth,top-f.y0+y],[u,L,b-f.y0+y],.051,zinc)
  }
 }
 platforms.push((a,c)=>{
  const v=(a-x)*st+(c-z)*ct
  if(v>=0&&v<L&&Math.abs((a-x)*ct-(c-z)*st)<w/2)return top-.15*Math.max(0,Math.floor((v-depth)/t))
 })
 return top
}
land.extra.push(()=>{
 // 해람문화관. 광장의 색 경계는 r201과 수직 사진 r294를 함께 보고 잡았다.
 const top=flight(192,-219,halfTurn,19.6,7,2.7)
 const wall=z=>z< -220.3?189.65-(z+220.3)*2.47/13.77:189.65-(z+220.3)*5.75/12.74
 const ht=(x,z)=>lerp(level(x,z)+.11,top,clamp((x-wall(z))/(192-wall(z)),0,1))
 for(let i=189;i<192;i++)beam([i,ht(i,-219)-.81,-219],[i+1,ht(i+1,-219)-.81,-219],1.59,0xc1bbb1,19.6)
 platforms.push((x,z)=>x>=wall(z)&&x<192&&Math.abs(z+219)<9.8?ht(x,z):undefined)
 const landing=[[192,-228.8],[192,-209.2],[wall(-209.2),-209.2],[189.65,-220.3],[wall(-228.8),-228.8]]
 apronFace(landing,'판석',ht,undefined,.52)
 reserve(189,-219,6,19.6)
 pad(215.15,-219,32.9,30,0,0xd8aa55,.122)
 pad(231.78,-219,2.18,40,0,'체크',.234)
 // 계단 하단과 경사진 광장이 만나는 부분을 완만하게 잇는다.
 const foot=(x,z)=>lerp(Math.max(top-1.05,level(x,z)+.124),level(x,z)+.124,clamp((x-197.08)/1.62,0,1))
 pad(197.89,-219,1.62,19.6,0,0xd8aa55,foot)
 platforms.push((x,z)=>x>=197.08&&x<=198.7&&Math.abs(z+219)<9.8?foot(x,z):undefined)
 // 반원형 띠와 낮은 곡면 화단
 const arc=(a,r)=>[230.6-r*Math.cos(a),-219-4.53*clamp((15-r)/10.8,0,1)+r*Math.sin(a)]
 for(let i=0;i<36;i++){
  const a=(i-18)*.079,b=a+.079
  for(const [r,R,c,h] of [[8,15,0x529fa2,.139],[4.2,8,0xaf5349,.14],[.05,4.2,0x698345,.15]]){
   apronFace([arc(a,r),arc(a,R),arc(b,R),arc(b,r)],c,h)
  }
  const [x,z]=arc(a,4.23),[X,Z]=arc(b,4.23)
  for(let j=0;j<3;j++)beam([x,level(x,z)+.16+j*.135,z],[X,level(X,Z)+.16+j*.135,Z],.129,j===2?pearl:ash,.31)
 }
 // 측면으로 넓어지는 층리와 짧은 받침, 앞쪽 투광등
 const boulder=gateFrame(224.3,-224.7,halfTurn)
 boulder.put(0,0,0,2.31,.56,1.37,0x777872)
 boulder.put(0,0,.54,2.49,.11,1.55,ash)
 const layers=[]
 for(let i=0;i<12;i++){
  const t=i/12,w=.9+1.05*Math.sin(1.88*t)+.16*Math.cos(i*3.3),x=t*.58-.28
  const skin=layers[i%4]??=new T.MeshStandardMaterial({color:[0x77777b,0x929294,0x8c8a8d,0x888587][i%4],roughness:.94,flatShading:true})
  boulder.shape([[x-w,0],[x+w*.71,.09],[x+w,.26],[x+.16,.21],[x-w*.68,.23]],{v:.08*Math.sin(i),y:.63+i*.143,depth:.92+.63*Math.sin(t*3.38),skin,bevel:.027})
 }
 boulder.put(1.14,1.27,0,.078,.52,.078,ink,pole)
 boulder.put(1.14,1.27,.5,.32,.17,.26,ink)
 boulder.put(1.14,1.13,.53,.25,.12,.028,pearl)
 fixture(224.3,-224.7,1.32)
 // 좌측 소나무 화단은 안내판과 계단 사이에 둔다.
 pad(224.5,-206.54,11.7,7.35,0,0x648141,.41)
 for(const [x,z,a,b] of [[218.65,-210.2,230.35,-210.2],[230.35,-210.2,230.35,-202.88],[218.65,-210.2,218.65,-202.88]]){
  row(x,z,a,b,.37,(u,v,r,i)=>{
   for(let j=0;j<3;j++)part(u,level(u,v)+.055+.155*j,v,.357,.15,.26,i%2?0xbba98c:0xcdb998,r)
  })
 }
 for(const [x,z] of [[225.6,-207.9],[221.2,-205.9]]){
  const f=gateFrame(x,z,.55)
  f.put(0,0,0,.32,5.37,.32,0x584634,pole)
  for(let i=0;i<10;i++){
   const r=i*2.41,d=2.47-.19*i,u=d*Math.cos(r),v=d*Math.sin(r),y=2.26+i*.348
   f.bar([0,0,y-.64],[u,v,y],.105,0x584634)
   for(const s of [0,1])f.put(u-.37*s,v+.36*s,y-.14+.28*s,1.62-.052*i,.425,1.02,s?0x416838:0x274c2e,ball,r)
  }
  fixture(x,z,.37)
 }
 for(const z of [-226,-224.3,-222.9,-221.2])for(const x of [228.2,229.45])part(x,level(x,z)+.47,z,1.04,.51,1.13,0x486737,0,ball)
 for(const x of [220,222,224,226,228])part(x,level(x,-209)+.49,-209,1.33,.51,.81,0x456534,0,ball)
 notice(229,-211,halfTurn)
 boxBin(230,-229,halfTurn)
 for(const z of [-235,-203])hedge(198,z,228,z,.76)
 for(const z of [-231,-207])for(const x of [202,207,212])shrub(x,z,.83,2)
 tactile(231.55,-233,231.55,-204,.251)
 pad(198,-219,12,.6,halfTurn,'점형',(x,z)=>foot(x,z)+.015,false)
 hedge(143,-254,186,-254)
 for(const p of [[175,-285],[201,-268.1],[162,-255],[127,-223],[236,-83],[288,-59],[225,-42],[291,-17],[230,-25]])lamp(...p,0,true)
 notice(126,-200,1.4);notice(191,-68,1.59,true)
 // 체육관 남쪽 계단, 인문관 북측 2단 테라스와 자전거 보관대
 flight(194.86,-273.13,.0043,11.2,6,.91)
 for(const x of [183,206])hedge(x-4,-271.6,x+4,-271.6)
 const mid=flight(260,-30.95,Math.PI,19.2,3,1.15)
 flight(260,-27.39,Math.PI,18.4,4,2.2,true,mid)
 shelter(282.4,-34,Math.PI)
 pad(282.4,-33.7,9.2,3.71,0,'판석',.127)
 band(277.9,-33.6,275,-33.25,2.8,'판석',.121)
 mirror(339,-30,-2.32)
 for(const x of [215,218,221]){
  const f=gateFrame(x,-84,0)
  f.put(0,0,0,.91,.52,.91,0x787b78,pole)
  f.put(0,0,.51,1.07,.12,1.07,ash,pole)
  for(let i=0;i<4;i++)part(x,f.y0+.66+.25*i,-84,.43-i*.09,.24,.43-i*.09,0x427037,0,ball)
 }
 safeRail(266,90,300,89,.99,zinc)
 safeRail(300,89,327,63,.99,zinc)
 hedge(233,-116,233,-99)
 avenueRow(213,-156,213,-94);avenueRow(298,-50,339,-44)
})


// 분수 운전 모습은 학교 전경과 항공의 물보라 범위에서 추정했다.
// 같은 수면의 물방울과 물결은 각각 한 번씩 그린다.
function spray(jets){
 const pos=[],colors=[],rings=[]
 for(const [x,z,y,r,h,count] of jets){
  for(let i=0;i<count;i++){
   const a=i*2.39996,reach=r*(.74+.26*Math.sin(61*a)),peak=h*(.77+.23*Math.cos(43*a))
   for(let j=0;j<40;j++){
    const t=(j+.5+.34*Math.sin(47*i+36*j))/40,d=(.11+.89*t)*reach
    pos.push(x+Math.cos(a)*d,y+4*peak*t*(1-t)+.04,z+Math.sin(a)*d)
    colors.push(.64+.31*t,.88,.98)
   }
  }
  const rim=(i,t)=>[x+r*t*Math.cos(i*Math.PI/24),y+.038,z+r*t*Math.sin(i*Math.PI/24)]
  for(let i=0;i<48;i++){
   const a=rim(i,1),b=rim(i,.89),c=rim(i+1,.89),d=rim(i+1,1)
   rings.push(...a,...b,...c,...c,...d,...a)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 model.add(new T.Points(g,new T.PointsMaterial({size:.075,transparent:true,opacity:.62,vertexColors:true,depthWrite:false})))
 const ripples=new T.BufferGeometry()
 ripples.setAttribute('position',new T.Float32BufferAttribute(rings,3))
 model.add(new T.Mesh(ripples,new T.MeshBasicMaterial({color:0xc5e4de,transparent:true,opacity:.33})))
}
function roundBed(x,z,r){
 const f=gateFrame(x,z,0)
 f.put(0,0,0,r*2,.29,r*2,0xaca99e,pole)
 f.put(0,0,.28,r*1.92,.05,r*1.92,0x685441,pole)
 for(let i=0;i<16;i++){
  const a=i*.3927
  shrub(x+Math.cos(a)*r*.82,z+Math.sin(a)*r*.82,.86,r*.49)
 }
 fixture(x,z,r)
}
land.extra.push(()=>{
 // 중앙 잔디광장은 가장자리에만 수목이 있다.
 land.paved.push((x,z)=>x>114&&x<191&&z> -164&&z< -83)
 const x=158,z=-111,y=level(x,z)+.87
 reserve(x,z,24,29)
 for(const [w,d,up,c] of [[23.6,28.2,0,0x96948b],[22.6,27,.17,0xd2cfc3],[21.3,25.6,.2,0x708c8b]]){
  const m=new T.Mesh(new T.CylinderGeometry(.5,.5,1,64),new T.MeshStandardMaterial({color:c,roughness:up===.2?.18:.77,metalness:up===.2?.29:0}))
  m.scale.set(w,1.56+up,d);m.position.set(x,y+up/2-.78,z);m.receiveShadow=m.castShadow=true;model.add(m)
 }
 fixture(x,z,12)
 for(let i=0;i<45;i++){
  const a=i*2*Math.PI/45
  fixture(x+11.3*Math.cos(a),z+13.62*Math.sin(a),.96)
 }
 part(x,y+.21,z,6.9,.49,6.9,0x636865,0,pole)
 for(const s of [-1,1]){
  const u=x+1.94*s
  part(u,y+.7,z,1.49,13.7,1.49,0xc5c3b9)
  for(let i=1;i<12;i++)part(u,y+.7+i*1.14,z,1.51,.036,1.51,0x91918a)
  part(u,y+14.4,z,1.54,.15,1.54,pearl)
  part(u-s*.753,y+.8,z,.04,13.55,.91,graphite)
 }
 const jets=[]
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6
  jets.push([x+Math.cos(a)*7.1,z+Math.sin(a)*8.6,y+.22,1.03,i%2?1.3:2.4,10])
 }
 spray(jets)
 // 광장 북동쪽 비정형 표지석과 주변의 작은 바위
 const rock=gateFrame(188,-162,2.35)
 const skin=new T.MeshStandardMaterial({color:0x645954,roughness:.97})
 rock.shape([[-2.31,0],[-2.59,1.01],[-2.17,2.22],[-.75,3.27],[.38,3.53],[2.2,2.55],[2.39,.22],[1.1,0]],{depth:1.68,skin,bevel:.18})
 rock.put(0,0,0,5.6,.24,2.38,0x706a60)
 reserve(188,-162,7,4,2.35);fixture(188,-162,2.28)
 for(const i of [-3,2,3,4]){
  const [a,b]=rock.at(i*1.7,.04)
  part(a,level(a,b)-.17,b,.78,.58,.68,0x827b6d,i,ball)
 }
 hedge(118,-166,178,-166);hedge(193,-157,193,-104)
 for(const b of [-151,-136,-119,-88])seat(105,b,halfTurn)
 // 해람지의 두 수중 분수, 주황빛 아치형 그늘과 석등
 const waterY=D.areas[13].level
 spray([[17,-21,waterY,6.45,3.75,106],[40,-34,waterY,2.85,1.69,64]])
 const sun=gateFrame(32,-9,.51)
 reserve(32,-9,11,4,.51)
 for(const u of [-5,-2.5,0,2.5,5]){
  const at=a=>[u,1.57*Math.cos(a),2.72*Math.sin(a)]
  for(let i=0;i<16;i++)sun.bar(at(i*Math.PI/16),at((i+1)*Math.PI/16),.083,0xd7ad48)
  for(const v of [-1.57,1.57]){
   sun.put(u,v,-.29,.13,.74,.13,0xd7ad48,pole)
   fixture(...sun.at(u,v),.21)
  }
 }
 for(let i=2;i<11;i++){
  const a=i*Math.PI/12
  sun.put(0,1.57*Math.cos(a),2.72*Math.sin(a),10.23,.062,.065,0xa59358)
 }
 for(const u of [-3.72,-1.24,1.24,3.72])seat(...sun.at(u,-.77),.51)
 // 등나무 가지는 아치의 곡률을 따라 올리고 벤치 쪽은 시야를 남긴다.
 for(let j=0;j<5;j++){
  let prev
  for(let i=0;i<=20;i++){
   const a=i*Math.PI/20,u=(j-2)*2.45+.14*Math.sin(i*1.7+j),v=1.61*Math.cos(a),h=2.81*Math.sin(a)
   if(prev)sun.bar(prev,[u,v,h],.056,0x694525)
   prev=[u,v,h]
   if(i<3||i>17)continue
   for(const s of [-1,1])sun.put(u+s*.47,v,h-.09+.14*Math.sin(j+i),.87,.22+.083*Math.cos(i*j),.51,[0x6c863e,0x416537,0x557837][(i+j+s)%3],ball,i*.25)
  }
 }
 const stone=gateFrame(40,-11,0)
 for(const [base,w,h] of [[0,1.23,.23],[.23,.68,.25],[.48,.4,.62],[1.1,.95,.16],[1.26,.67,.48],[1.74,1.13,.14],[1.88,.8,.12],[2,.46,.13],[2.13,.2,.23]])stone.put(0,0,base,w,h,w,0xbfb7a8,pole)
 stone.put(0,.29,1.37,.3,.245,.08,graphite)
 fixture(40,-11,.57)
 rail(44,-13,62,-22,1,0x487362,true)
 roundBed(65,3,3.27)
 for(const p of [[24,.55,.5],[51,-12,.49],[76,26,.22],[-19,16,.6],[25,30,.4],[190,1,1.57]])lamp(...p,true)
 notice(82,19,-1.84);notice(96,-55,1.63,true)
 for(const [u,v] of [[72,5],[59,9],[48,11],[55,-6]]){
  const F=gateFrame(u,v,.5)
  F.put(0,0,0,1.73,.14,1.73,0x83a65e)
  for(let i=-3;i<=3;i++)F.put(i*.21,0,.145,.038,.02,1.54,0x536a49)
 }
 for(const [u,v] of [[25,2.86],[27,1.55],[68,-23],[69.7,-24.1]])gateFrame(u,v,.5).put(0,0,0,.93,.45,.48,ash)
 // 학생복지동 남측 화단과 난간
 rail(106,39,123,39.3,.98,zinc);rail(134,39.6,143,39.8,.98,zinc)
 for(let i=0;i<24;i++){
  const u=106+1.53*i
  if(Math.abs(u-128)<5)continue
  part(u,level(u,41)-.32,41,.76+.18*Math.sin(i),.43+.21*Math.cos(i),.63,i%2?0x89857b:0xa59d8d,i,ball)
 }
 safeRail(116,56.2,136,56.2,1)
 shelter(48,40, .5)
 for(const p of [[99,-37],[102,-39],[178,-23],[181,-23],[-22,11],[-19,10]])bollard(...p)
 hedge(149,-24,171,-24)
})

// 가로 시설의 위치는 기존 도로의 시작점에서 진행 방향으로 잰다.
function roadside(id,from,to,side,build){
 const [w,p,o]=D.roads[id],dist=side*(w*.5+(side>0?o.right:o.left)+.37)
 let run=0
 for(let i=1;i<p.length;i++){
  const [x,z]=p[i-1],[a,b]=p[i],L=Math.hypot(a-x,b-z)
  if(L<.1)continue
  const at=t=>[x+(a-x)*t/L-dist*(b-z)/L,z+(b-z)*t/L+dist*(a-x)/L]
  if(run<to&&run+L>from)build(...at(Math.max(0,from-run)),...at(Math.min(L,to-run)))
  run+=L
 }
}
function boxBin(x,z,r,c=ochre){
 const f=gateFrame(x,z,r)
 f.put(0,0,0,1.16,.69,.65,c)
 f.put(0,0,.69,1.23,.08,.71,graphite)
 f.put(0,.33,.53,.23,.055,.035,ink)
 fixture(x,z,.42)
}
function grate(x,z,r){
 const f=gateFrame(x,z,r)
 f.put(0,0,.161,.46,.035,.58,graphite)
 for(let i=-3;i<=3;i++)f.put(i*.059,0,.196,.025,.012,.53,zinc)
}
function flagstaff(x,z,h,flag){
 const f=gateFrame(x,z,-.36)
 f.put(0,0,0,.47,.29,.47,ash,pole)
 f.put(0,0,.28,.105,h,.105,zinc,pole)
 f.put(0,0,h+.23,.116,.105,.116,ochre,ball)
 fixture(x,z,.22)
 if(!flag)return
 const c=surface(480,320)
 c.fillStyle='white';c.fillRect(0,0,480,320);c.translate(240,160);c.rotate(Math.atan2(2,3))
 const circle=(x,r,a,b,clr)=>{c.beginPath();c.arc(x,0,r,a,b);c.fillStyle=clr;c.fill()}
 circle(0,80,0,2*Math.PI,'#0047a0');circle(0,80,Math.PI,2*Math.PI,'#cd2e3a')
 circle(-40,40,0,2*Math.PI,'#cd2e3a');circle(40,40,0,2*Math.PI,'#0047a0')
 c.fillStyle='#191919'
 for(const [s,mask] of [[-1,0],[1,7],[-1,2],[1,5]]){
  if(s<0&&mask===2)c.rotate(-2*Math.atan2(2,3))
  for(let i=0;i<3;i++){
   const u=s*(127+20*i)-6.66
   if(mask&(1<<i)){c.fillRect(u,-40,13.33,36.67);c.fillRect(u,3.33,13.33,36.67)}
   else c.fillRect(u,-40,13.33,80)
  }
 }
 const g=new T.PlaneGeometry(1.98,1.32,18,4),p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const u=p.getX(i)+.99
  p.setXYZ(i,u,p.getY(i)-.08*u,.12*Math.sin(u*5)*u)
 }
 g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshStandardMaterial({map:texture(c),side:T.DoubleSide,roughness:.86}))
 m.position.set(x,f.y0+h-.64,z);m.rotation.y=f.r;model.add(m)
}
land.extra.push(()=>{
 // 대학본부 동쪽 네 단, 석재 턱과 게양대
 const t=targets[0]
 for(let j=0;j<4;j++){
  const [x,z]=t.at(0,9.32-.42+.34*(j+1)-.052)
  part(x,t.baseY+.6-j*.15+.005,z,12.23,.011,.047,0x777b79,t.r)
 }
 for(const s of [-1,1]){
  const [x,z]=t.at(s*6.36,7.45)
  part(x,t.baseY-.5,z,.29,1.42,4.67,ash,t.r)
 }
 for(const i of [-1,0,1])flagstaff(-23,-134.8+i*2.86,i?9.4:10.4,!i)
 pergola(-70,-125,.05,6.4)
 notice(-34,-122,1.7,true);notice(-129,-155.5,1.44)
 for(const p of [[-13,-123],[-41,-119],[-75,-122],[-97,-150],[-161,-189],[-193,-182],[-269,-216],[-256,-354],[-90,-311],[-38,-300],[105,-273]])lamp(...p,0,true)
 for(const [u,v] of [[-12,-161],[-12,-166],[-33,-133],[-66,-124],[-55,-123],[-44,-124],[-24,-126]])shrub(u,v,.92,1.8)
 hedge(-27,-155,-22,-155);hedge(-28,-143,-23,-143)
 hedge(-89,-91,-89,-109)
 boxBin(76.5,-173,.25);boxBin(6,-131,-1.7)
 // 생명과학관. 계단 위 보행면은 서쪽 비탈에서 석축 상단으로 이어진다.
 reserve(-274.6,-223,4.8,8.3)
 band(-274,-223,-272,-223,4.7,'판석',.118)
 const top=flight(-278,-223,halfTurn,4.6,7,1.6,false)
 const cap=z=>top+level(-274,z)-level(-274,-223)
 const terrace=(x,z)=>Math.max(level(x,z)+.1,lerp(level(x,z)+.1,cap(z),clamp((x+294)/16,0,1)))
 pad(-286.9,-223,17.8,9.8,0,'적벽돌',terrace)
 platforms.push((x,z)=>x>=-295.8&&x< -278&&Math.abs(z+223)<4.9?terrace(x,z):undefined)
 for(const [a,b] of [[-246,-225.34],[-220.66,-213],[-203,-198]]){
  const n=Math.round((b-a)/.51),d=(b-a)/n
  const p=(i,h)=>[-274.32,cap(a+i*d)+h,a+i*d]
  pad(-276.2,(a+b)*.5,3.6,b-a,0,'판석',(x,z)=>cap(z))
  platforms.push((x,z)=>x>=-278&&x< -274.34&&z>=a&&z<=b?cap(z):undefined)
  for(let i=0;i<n;i++){
   const z=a+(i+.5)*d,y=cap(z)
   part(-274.42,y-1.77,z,.44,1.72,d+.004,graphite)
   for(let j=0;j<4;j++)part(-274.21,y-1.55+j*.36,z+(j%2)*d*.31,.081,.343,d-.018,[0x8d8b86,0x777978,0x989a97][(i+j)%3])
   for(const h of [-.08,.16,.77,1.03])beam(p(i,h),p(i+1,h),h<0?.145:.04,h<0?ash:zinc,h<0?.6:.04)
   beam(p(i,.01),p(i,1.04),i%4?.032:.071,zinc)
   for(const side of [-1,1]){
    const q=t=>p(i+.5+side*.5*Math.sin(t*Math.PI/2),.15+.35*t)
    for(let j=0;j<4;j++)beam(q(j/4),q((j+1)/4),.03,zinc)
    beam(q(1),p(i+.5,.78),.03,zinc)
   }
  }
  beam(p(n,0),p(n,1.03),.069,zinc)
 }
 for(const z of [-228.5,-217.5]){
  planted.push([-281,z])
  hedge(-292,z,-285,z,.53)
  grate(-273.72,z,halfTurn)
 }
 notice(-274,-213,halfTurn);boxBin(-275,-201,1.57,0x486754)
 seat(-282,-228,halfTurn);seat(-282,-218,halfTurn)
 rail(-311,-306,-308,-279,1.53,0x599368,true)
 rail(-326,-240,-323,-190,1.4,0x559566,true)
 rail(-263,-266,-262,-233,.8,zinc)
 safeRail(-245,-165,-169,-160,.83,zinc)
 // 자연과학관과 공학관 사이 휴게 정원
 pergola(-107,-262,.04,6.2)
 for(const z of [-256,-251])seat(-106,z,halfTurn)
 for(let i=0;i<3;i++){
  const f=gateFrame(-114,-260+i*3,.1)
  f.put(0,0,0,.115,1.62,.115,0x598578,pole)
  f.put(0,0,1.54,1.12,.064,.071,zinc)
  for(const u of [-.46,.46]){
   f.bar([u,0,1.56],[u,.26,.26],.06,0x72958c)
   f.put(u,.3,.21,.29,.083,.58,graphite)
  }
 }
 notice(-250,-363,.07,true);notice(-154.5,-273,1.7)
 roundBed(-235,-350,3.53)
 for(const u of [-255,-252,-243,-240])shrub(u,-366,.67,1.34)
 seat(-252,-369,0);seat(-240,-369,0)
 boxBin(-92,-311,-.5,0x815885)
 hedge(-71,-301,-29,-294);hedge(-170,-207,-202,-208)
 for(const u of [-125,-113])row(u,-338,u,-315,3.4,(x,z)=>{if(grassy(x,z))shrub(x,z,.85,1.36)})
 seat(37,-271,.04)
 for(const p of [[-262,-276,-164,-272],[-145,-273,-116,-290],[-62,-289,28,-241],[41,-235,102,-203],[-210,-150,-172,-151],[-146,-157,-120,-151]])avenueRow(...p)
 // 체육관 옆 무도관, 파란 기단 등주
 flight(222.68,-325.52,.04,4.65,5,1.02)
 lamp(226,-319,Math.PI);part(226,level(226,-319),-319,.25,1.55,.25,0x255187,0,pole)
})

// 경사로와 만나는 분기점은 가로 난간을 끊는다.
function safeRail(x,z,a,b,h=.98,c=ink){
 let start,last
 function flush(){
  if(start&&start!==last)rail(...start,...last,h,c)
  start=null
 }
 row(x,z,a,b,.92,(u,v)=>{
  if(onRoad(u,v,1.54)||nearDoor(u,v,2)||D.roads.some(([w,p])=>w<4&&p.slice(1).some(([X,Z],i)=>{
   const q=closestPoint(u,v,...p[i],X,Z)
   return Math.hypot(u-q[0],v-q[1])<w/2+.36
  })))flush()
  else{last=[u,v];start??=last}
 })
 flush()
}
function gateArm(x,z,r,length){
 const f=gateFrame(x,z,r)
 f.put(0,0,0,.39,1.09,.43,pearl)
 f.put(0,0,1.08,.41,.16,.46,ink)
 f.put(0,.23,.89,.31,.12,.02,0x446b70)
 f.put(length/2,0,1.09,length,.095,.08,chalk)
 for(let u=.46;u<length;u+=.64)f.put(u,0,1.09,.31,.103,.087,red)
 fixture(x,z,.36)
}
function divider(x,z,r){
 const f=gateFrame(x,z,r)
 f.put(0,0,0,.21,.22,.21,0x465155,pole)
 f.put(0,0,.18,.11,.72,.11,red,pole)
 for(const h of [.61,.78])f.put(0,0,h,.119,.075,.119,chalk,pole)
}
function recycling(x,z,r){
 const f=gateFrame(x,z,r)
 reserve(x,z,5.5,2.38,r)
 for(const u of [-2.5,2.5])for(const v of [-.9,.9]){
  f.put(u,v,0,.12,2.45,.12,ochre);fixture(...f.at(u,v))
 }
 f.put(0,0,2.37,5.38,.18,2.24,graphite)
 f.put(0,-.89,0,5,2.4,.08,ink)
 for(const a of [-1,1])f.put(2.43*a,0,0,.095,2.38,1.85,graphite)
 for(let i=0;i<4;i++){
  const u=i*1.17-1.75
  f.put(u,0,0,1.06,1.55,.92,i%2?0x69857c:0x627877)
  f.put(u,.474,1.14,.86,.19,.04,ink)
  f.put(u,.48,.45,.68,.54,.02,pearl)
 }
}
land.extra.push(()=>{
 // 예술관 가로수와 체육시설
 for(const p of [[-25,46,-115,106],[-17,29,-53,54],[-70,75,-130,116],[84,56,81,95],[95,57,90,113],[179,48,123,46],[115,110,135,173]])avenueRow(...p,7.45)
 roadside(159,98,195,-1,hedge)
 for(const p of [[-126,32],[-113,34],[-17,44],[-10,14],[95,62],[-108,85],[-153,107]])lamp(...p,0,true)
 // 예술1호관 주황색 연결부의 측면 진입축
 const apron=gateFrame(-104.15,60.37,.678)
 const h=flight(...apron.at(0,5.23),.678,4.9,3,1.16,false)
 const deck=(x,z)=>lerp(level(x,z)+.098,h,clamp(((x+104.15)*Math.sin(.678)+(z-60.37)*Math.cos(.678))/5.23,0,1))
 pad(...apron.at(0,2.6),5.2,5.26,.678,'판석',deck)
 platforms.push((x,z)=>{
  const a=x+104.15,b=z-60.37,u=a*Math.cos(.678)-b*Math.sin(.678),v=a*Math.sin(.678)+b*Math.cos(.678)
  if(Math.abs(u)<2.45&&v>0&&v<5.23)return deck(x,z)
 })
 pad(...apron.at(0,9.62),6.8,4.44,.678,'판석',.122)
 for(const u of [-1.62,0,1.62])bollard(...apron.at(u,9.27))
 for(const s of [-1,1])hedge(...apron.at(3.19*s,1.42),...apron.at(3.19*s,8.17),.79)
 notice(-23,55,1.7);notice(104,73,-.29)
 boxBin(-28.5,16.5,.58,0x437957)
 mirror(-4.5,84.5,-2.64)
 const court=D.areas[26][1]
 court.forEach(([x,z],i)=>{
  const [u,v]=court[(i+1)%court.length]
  if(i!==1)rail(x,z,u,v,4.2,0x397656,true)
  else for(const t of [0,.56])rail(lerp(x,u,t),lerp(z,v,t),lerp(x,u,t+.44),lerp(z,v,t+.44),4.2,0x397656,true)
 })
 roadside(59,98,177,1,safeRail)
 flight(-90.85,202.8,1.49,3.67,5,1.38)
 // 생활관 일대. 가로수와 옛 기숙사 터의 잔디가 만나는 길에는 낮은 유도봉만 둔다.
 roadside(8,143,210,-1,safeRail);roadside(8,267,365,-1,safeRail)
 roadside(96,78,146,1,safeRail)
 mirror(41,213,-2.6)
 notice(66,171,-1.9)
 const rock=gateFrame(62,164,-1.97)
 rock.put(0,0,0,3.6,.38,1.12,0x807f76)
 rock.put(0,0,.38,3.28,1.13,.84,0x656b67)
 for(const p of [[46,203,3.14],[40,229,3.14],[173,206,.62],[120,236,1.3],[226,179,1.3],[207,338,0],[195,381,1.57]])lamp(...p)
 pergola(115,211,.76,5.2);pergola(241.5,146,.8,3.1)
 shelter(111,237,-.77)
 recycling(262,245,1.98)
 for(const p of [[119,223],[121,221],[123,219],[126,234],[129,232],[131,230]])bollard(...p)
 for(const p of [[130,238],[132,240],[150,251],[152,252.3],[154,253.6]])divider(...p,0)
 hedge(188,212,176,225);hedge(214,178,235,156)
 for(const p of [[162,226,187,201],[217,176,247,147],[221,191,253,220],[164,259,197,282],[198,328,198,379],[209,323,209,342]])avenueRow(...p,7.9)
 safeRail(132,236,153,215,.86,zinc)
 const field=D.areas[27][1]
 field.forEach(([x,z],i)=>{
  const [u,v]=field[(i+1)%4]
  if(i!==3)rail(x,z,u,v,2.68,0x75a780,true)
  else for(const t of [0,.56])rail(lerp(x,u,t),lerp(z,v,t),lerp(x,u,t+.44),lerp(z,v,t+.44),2.68,0x75a780,true)
 })
 // 치과병원 뒤 난간, 대기 벤치와 앞 주차장 진입 설비
 mirror(115,399,-1.6)
 for(const p of [[-26,386,.3],[-16,420,.31],[14.5,409.62,.32],[29.5,403.5,-.05],[81,415,-.06]])seat(...p)
 hedge(-26,422,-18,419);hedge(37,417,69,419)
 for(const p of [[-22,384],[1,419],[34,419],[84,419],[113,422],[74,463],[12,472]])lamp(...p,0,true)
 for(const p of [[-11,446,37,430],[41,435,98,438],[43,463,96,466],[-8,461,31,446]])avenueRow(...p,9)
 // 두 진입 차단기 사이의 보행 여유를 남긴다.
 gateArm(103,450,-halfTurn,3.73)
 gateArm(103,459,halfTurn,3.64)
 hedge(87,461,100,462)
 row(4,438,29,430,2.58,(x,z)=>bollard(x,z,0x778c8f))
 hedge(18,304,28,297)
 for(const u of [147,159,173,181])shrub(u,434,.86,1.7)
 for(const p of [[61,174],[195,48],[289,-173],[204,-152],[18,14],[-11,32],[-145,-174],[42,378],[182,281]]){
  const [x,z]=p
  if(onRoad(x,z)){
   const f=gateFrame(x,z,.45)
   f.put(0,0,.124,.67,.027,.67,0x595957,pole)
   for(let i=-2;i<=2;i++)f.put(i*.095,0,.152,.031,.009,.43,0x818078)
  }
 }
 for(const p of [[165,-179.6,0],[184,-185.98,0],[155,-54,.02],[83.2,36,-1.23],[-66,-115,.03],[199,334,halfTurn]])grate(...p)
})

// 주차장. 공용 반복 무늬 대신 각 통로를 따라 줄을 지정한다.
// 선과 색면은 지형을 따라 분할해 한 번에 그린다. 주차장 번호는 원장의 면 번호다.
land.extra.push(()=>{
 const asphalt=matte(new T.MeshStandardMaterial({color:0x727577,roughness:.92,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))
 parkingSurface.mat=asphalt
 const xyz=[],rgb=[],cells=[],summary={}
 const white=0xeeeae2
 // 구획이 원장 면 바깥인 곳은 구획 전면과 실제 통로 사이도 주차장 바닥으로 잇는다.
 for(const [x,z,w,d,r] of [
  [226.2,-316,12,10,0],[227.3,-294,12.4,34,0],
  [-25,-140,8,5,0],[65,-274,40,14,0],[-33,17,7,9,.56],
  [44,92,11,8,-.384],[236,214,12,8,-.67],[231.4,311.4,9,7.6,0],
  [153.4,436.7,13,9,.04],[-13,430.7,13,5.8,.313]
 ]){
  const f=gateFrame(x,z,r)
  reserve(x,z,w,d,r)
  const p=[f.at(-w/2,-d/2),f.at(w/2,-d/2),f.at(w/2,d/2),f.at(-w/2,d/2)]
  model.add(drape(p,.078,1.34,asphalt))
 }
 function paint(at,u,v,w,d,color,lift=.11){
  const col=new T.Color(color),n=Math.max(1,Math.ceil(d/1.16)),m=Math.max(1,Math.ceil(w/1.16))
  function pt(i,j){
   const [x,z]=at(u+w*(i/m-.5),v+d*(j/n-.5))
   xyz.push(x,level(x,z)+lift,z);rgb.push(col.r,col.g,col.b)
  }
  for(let i=0;i<m;i++)for(let j=0;j<n;j++){
   pt(i,j);pt(i,j+1);pt(i+1,j+1);pt(i,j);pt(i+1,j+1);pt(i+1,j)
  }
 }
 function stencil(at){
  // 파란 바탕 위 휠체어 도형. 문자와 약어는 넣지 않는다.
  const line=(x,z,a,b,t=.105)=>{
   const L=Math.hypot(a-x,b-z),p=(u,v)=>at(x+((a-x)*u-(b-z)*v)/L,z+((b-z)*u+(a-x)*v)/L)
   paint(p,L/2,0,L+.035,t,white,.143)
  }
  for(let i=0;i<22;i++){
   const p=j=>[-.19+.49*Math.cos(j*.218+.24),.26+.49*Math.sin(j*.218+.24)]
   line(...p(i),...p(i+1),.09)
  }
  line(-.28,-.57,-.15,.13,.14);line(-.17,.11,.39,.11);line(.36,.12,.56,.6);line(.55,.6,.74,.53)
  line(-.24,-.24,.27,-.24,.095);line(-.31,-.84,-.29,-.75,.26)
 }
 function bays(id,x,z,a,b,side,width=2.56,kind='',open=false){
  const L=Math.hypot(a-x,b-z),c=(a-x)/L,s=(b-z)/L,r=-Math.atan2(s,c)
  const point=(u,v)=>[x+u*c-v*s*side,z+u*s+v*c*side]
  const n=Math.floor(L/width),d=4.64
  if(!n)return
  const w=L/n
  for(let i=0;i<n;i++){
   const at=(u,v)=>point(u+(i+.5)*w,v),[X,Z]=at(0,0)
   const corners=[at(-w*.46,-2.22),at(w*.46,-2.22),at(-w*.46,2.22),at(w*.46,2.22)]
   if(!open&&!inside(D.areas[id][1],X,Z))continue
   if(corners.concat([[X,Z]]).some(([u,v])=>onRoad(u,v,.04)||nearDoor(u,v,1.23)||!inside(D.edge,u,v)||D.buildings.some(q=>inside(q[2],u,v))))continue
   if(cells.some(([u,v])=>Math.hypot(u-X,v-Z)<2.38))continue
   if(blueprint.posts.some(([u,v,R])=>Math.abs((u-X)*c+(v-Z)*s)<w/2+R&&Math.abs((v-Z)*c-(u-X)*s)<d/2+R))continue
   if(D.roads.some(([W,p])=>W<4&&p.slice(1).some(([U,V],i)=>{
    const [px,pz]=closestPoint(X,Z,...p[i],U,V)
    return Math.hypot(X-px,Z-pz)<W/2+1.85
   })))continue
   cells.push([X,Z]);summary[id]=(summary[id]||0)+1
   if(open||corners.some(([u,v])=>!inside(D.areas[id][1],u,v))){
    reserve(X,Z,w+.45,d+.55,r)
    paint(at,0,0,w+.016,d+.09,0x797b7b,.086)
   }
   if(kind){
    paint(at,0,0,w,d,kind==='전기차'?0x408b76:0x448fbc,.102)
    if(kind==='장애인')stencil(at)
   }
   for(const k of [-1,1])paint(at,k*(w/2-.025),0,.059,d,white,.126)
   paint(at,0,d/2-.052,w-.09,.093,white,.126)
   if(kind)paint(at,0,-d/2+.04,w,.081,white,.126)
   const [u,v]=at(0,2.15)
   const [u1,v1]=at(-.84,1.66),[u2,v2]=at(.84,1.66)
   beam([u1,level(u1,v1)+.151,v1],[u2,level(u2,v2)+.151,v2],.144,0x383c40,.173)
   for(const k of [-.57,.57]){
    const [P,Q]=at(k-.105,1.66),[U,V]=at(k+.105,1.66)
    beam([P,lerp(level(u1,v1),level(u2,v2),(k+.735)/1.68)+.226,Q],[U,lerp(level(u1,v1),level(u2,v2),(k+.945)/1.68)+.226,V],.012,ochre,.18)
   }
   if(kind==='전기차'){
    const f=gateFrame(u,v,r)
    f.put(0,0,0,.17,1.15,.16,zinc)
    f.put(0,0,.98,.48,.67,.27,ink)
    f.put(0,0,1.31,.33,.18,.31,0x7ec7bd)
    for(const k of [-1,1])f.bar([k*.19,0,1.12],[k*.26,0,.56],.032,ink)
    f.put(0,0,.55,.55,.034,.04,ink)
   }
  }
 }
 const extra=(tag,x,z,a,b,s,w=2.57,k='')=>bays(tag,x,z,a,b,s,w,k,true)
 // r267의 청색 평행주차 구획은 횡단보도 양옆에 놓인다.
 for(const s of [-1,1]){
  const f=gateFrame(185.81-s*.242,4+s*6.12,-1.61)
  paint(f.at,0,0,6.04,2.72,0x448fbc,.134)
  for(const side of [-1,1]){
   paint(f.at,side*2.98,0,.081,2.72,white,.157)
   paint(f.at,0,side*1.315,6.04,.081,white,.157)
  }
  for(let i=0;i<6;i++)band(...f.at(-2.85+i*.96,.55),...f.at(-2.15+i*.96,1.27),.095,white,.16,false)
  stencil((u,v)=>f.at(u,v-.3))
 }
 summary['학생회관']=2
 extra('교육지원',40,89.1,47,91.93,-1,3.25,'장애인')
 // 북서 온실과 자연과학관. 2번은 항공과 로드뷰 모두 공사 중으로 비운다.
 for(const x of [-298,-292,-283,-278])bays(0,x-1.1,-305,x+.96,-285,x===-298||x===-283?-1:1)
 bays(1,-207,-182,-168,-179,-1)
 bays(1,-206,-170,-173,-167,1)
 bays(4,-137,-308,-124,-332,-1);bays(4,-128,-303,-116,-325,1)
 bays(5,-91,-335,-78,-335,-1);bays(5,-91,-329,-79,-329,1)
 bays(5,-92,-318,-80,-318,-1)
 for(const [z,s] of [[-336,-1],[-326,1],[-321,-1],[-311,1]])bays(5,-71,z,-25,z+6.1,s)
 for(const [z,s] of [[-306,-1],[-301,1],[-291,-1],[-286,1],[-277,-1],[-272,1]])bays(6,-1,z,29,z+3.9,s)
 // 대학본부 남쪽. 중앙 산책로와 교차부를 남긴다.
 for(const [x,s] of [[-109,1],[-99,-1],[-93,1],[-82,-1],[-77,1],[-66,-1],[-62,1],[-52,-1],[-44,1],[-33,-1],[-27,1],[-17,-1]])bays(7,x,-112,x-.47,-89,s)
 // 사회과학관과 인문관
 bays(12,228,-141,228,-94,-1)
 for(const [z,s] of [[-137,-1],[-128,1],[-117,-1],[-112,1],[-103,-1],[-94,1]])bays(12,233,z,244,z+.32,s)
 bays(12,254,-113,286,-112,-1);bays(12,254,-93,285,-92,1)
 bays(17,310,-29,310,21,1)
 for(const [z,s] of [[-31,-1],[-19,1],[-13,-1],[-1,1],[5,-1],[15,1]])bays(17,320,z,z>0?332:341,z-.45,s)
 // 예술관과 학군단
 bays(14,-184,105,-156,87,-1);bays(14,-176,116,-149,98,1)
 bays(15,-106,225,-106,239,1);bays(15,-95,226,-95,240,-1)
 // 교육지원센터와 학생복지동
 bays(16,-9,82,19,95,1);bays(16,4,78,66,102,-1)
 bays(16,24,96,67,114,1);bays(16,18,104,64,123,1)
 for(const [x,z,s] of [[119,58,-1],[118,69,1],[114,81,1],[110,94,1],[107,99,-1]])bays(19,x,z,135,z-.44,s)
 // 생활관, 치학동, 병원
 bays(20,118,222,130,212,-1);bays(20,125,229,137,219,1)
 bays(21,184,350,185,378,1);bays(21,195,350,196,378,-1)
 for(const [z,s] of [[440,-1],[450,1],[460,-1],[470,1]])bays(22,43,z,105,z+4.45,s)
 for(const [z,s] of [[457,-1],[468,1],[475,-1]])bays(22,-8,z,35,z-14,s)
 bays(23,38,367.7,72,369.1,-1);bays(23,38,377.85,72,379.3,1)
 bays(24,12,302,35,285,-1);bays(24,19,310,42,293,1)
 // 원장 면 밖에 사진으로 따로 확인한 구획
 extra('본부',-24.1,-141.6,-24.1,-138,1,3.3,'장애인')
 extra('산학',50,-279,60.4,-279,-1,3.25,'장애인')
 extra('산학',66,-279,84,-279,-1)
 extra('무도관',224,-319,231,-319,-1,3.05,'전기차')
 extra('체육관',229,-314,229,-279,1)
 extra('예술2호관',-33,17.2,-30,19.8,1,3.3,'장애인')
 extra('국제교류',233,209,240.2,214.6,-1,3.28,'장애인')
 extra('사임당관',228,310,235.3,310,-1,3.35,'장애인')
 extra('글로컬관',148.4,435,152.2,435,-1,3.36,'장애인')
 extra('병원',-19,432,-8,428.45,-1,3.25,'장애인')
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals()
 const lines=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))
 lines.receiveShadow=true;model.add(lines)
 land.parkingCounts=summary
})

land.extra.push(()=>{
 // 정문 r58~63·239. 교차로부터 속도 표시와 횡단보도까지 진행 방향을 따른다.
 for(const s of [-1,1]){
  for(let x=247;x<346;x+=6){
   if(Math.abs(x-277)<4||Math.abs(x-320)<5)continue
   pad(x,-183.12+.0017*(x-236)+s*3.2,3.26,.13,0,chalk,.122,false)
  }
  for(const d of [1.6,4.8])speed30(277,-183.07+d*s,-s*halfTurn)
 }
 crossing(320,-183,0,12.8,false)
 crossing(236.5,-197.4,halfTurn,7.2,false)
 speedBump(185,-182.63,0,6.8)
 speedBump(349.5,-149.8,1.45,6.4)
 for(let i=0;i<6;i++)divider(342+i*3.7,-182.96,0)
 for(const x of [352,359])pad(x,-182.96,6.8,.17,0,ochre,.132,false)
 warning(342.8,-149,3.03);warning(354,-153,3.03)
 for(const z of [-184.85,-180.35])band(147,z,199,z-.16,.18,0x4185ac,.13,false)
 // 10번 도로 연석부터 관람석 기둥, 트랙 방호대까지 아스팔트를 잇는다.
 pad(244,-301,9.6,102,0,0x727576,.101)
 pad(244.1,-243.3,8.1,13.8,0,0x727576,.103)
 for(const z of [-319,-285])grate(239.58,z,halfTurn)
})

// 도서관 동쪽에서 농구장 서편으로 이어지는 보행광장
land.extra.push(()=>{
 pad(95,-160,6.2,41,0,'보행로')
 band(99,-151,107,-151,4,'보행로',.111)
 pad(99.9,-100.7,20.8,81,0,'보행로')
 pad(55,-54.2,68.8,5.8,0,'보행로')
 apronFace([[65,-56.9],[88,-56.9],[88,-65.7],[119,-73],[199,-73],[199,-46],[116,-46],[99,-34],[80,-23],[72,-27],[65,-35]],'보행로',.118)
 reserve(144,-59,110,25);reserve(85,-45,36,25)
 band(79,-31,110,-50,13,'보행로',.125)
 band(89,-63,199,-63,1.26,'적벽돌',.143)
 tactile(92,-136,92,-63,.148);tactile(92,-63,199,-63,.163)
 roundBed(104,-42,4.52)
 plantTrees([115,126,138,153,177].map(x=>[x,-55]))
 for(const z of [-151,-136,-119,-88])pad(105,z,11.2,5,0,'판석',.132)
 for(const x of [115,126,138,153,177])pad(x,-55,1.36,1.36,0,0x849861,.142,false)
 // 분수 가장자리 생울타리는 각 모서리의 보행 진입부에서 끊는다.
 hedge(118,-158,118,-96,.48);hedge(125,-86,184,-86,.49)
 // 농구장 쪽 포장과 이동식 지지틀. 골판과 기둥은 공용 구장과 공유한다.
 pad(163.9,-45.25,36,1.33,0,'적벽돌',.128)
 pad(163.9,-27.12,36,3.96,0,'보행로',.117)
 for(const s of [-1,1]){
  pad(164+s*16.45,-37.2,4.78,15.9,0,'보행로',.126)
  const f=gateFrame(164+s*13.83,-37+.15*s,s>0?0:Math.PI)
  f.put(.68,0,.172,1.83,.31,1.21,pearl)
  f.put(.8,0,.474,1.44,.36,1.01,0x386d78)
  for(const v of [-.5,.5]){
   for(const u of [-.04,1.33])f.put(u,v,.134,.23,.23,.23,ink,ball)
   f.bar([1.35,v,.6],[-.17,v,2.9],.085,pearl)
   f.bar([-.17,v,2.9],[-1.71,v,3.36],.086,pearl)
   f.bar([-.17,v,2.9],[0,v,.47],.082,pearl)
  }
 }
 apronFace([[181,-46],[200,-46],[189,-31],[181,-31]],'보행로',.127)
 reserve(185,-39,8,15)
 crossing(205.25,-50,1.385)
 tactile(135,-62.7,135,-46,.157)
 tactile(135,-46,199.5,-49.8,.157)
 band(209.4,-50.1,232,-52.1,3.9,'판석',.113)
 band(260,-34,260,-46.5,18.9,'판석',.115)
 pad(260,-34.6,13,.6,0,'점형',.139)
 // 해람지 물가에서 진입로 모서리까지 넓어지는 포장
 const edge=[[3,-4],[13,-2.9],[21,-4.1],[38,-14.4],[61,-26.5],[65,-32]]
 apronFace([...edge,[72,-26.6],[30,.6],[9,14],[2,8]],'보행로',.117)
 reserve(16,1.6,23,8,.3);reserve(45,-13,48,7,.53)
 curve([[3,-3],[14,-1.6],[21,-3],[39,-13.7],[61,-25],[66,-31]],1.35,'적벽돌',.146,32)
 for(let i=1;i<4;i++)rail(...edge[i-1],...edge[i],1.06,0x487362,true)
 for(const [x,z] of [[18,5.7],[29,-.18],[43,-7.5],[57,-16.5]])grate(x,z,.54)
 for(const [x,z] of [[22,4.8],[45,-9.5],[61,-19]])divider(x,z,.54)
})

land.extra.push(()=>{
 // 학생회관 남서쪽 통로와 동쪽 주차 구획
 apronFace([[147,-2],[166,15],[180,.4],[184,-5],[183,13],[168,22],[143,3]],'적벽돌',.118)
 reserve(158,11,29,8,-.73)
 crossing(187.64,4,1.531,6.4,false)
 tactile(182.7,-6,182,12,.24)
 pad(183.66,4,1.64,3.15,-.04,'판석',.226)
 // 복지동 석축의 계단은 회관 2층 계단과 별개다.
 const y=flight(128.31,39.35,0,6.9,4,.86,false)
 pad(128.33,38,6.89,2.71,0,'판석',(x,z)=>lerp(level(x,z)+.1,y,clamp((z-36.65)/2.7,0,1)))
 platforms.push((x,z)=>Math.abs(x-128.33)<3.43&&z>=36.65&&z<=39.36?lerp(level(x,z)+.09,y,(z-36.65)/2.7):undefined)
 for(const [a,b] of [[105,124.65],[132,144]]){
  row(a,40.47,b,40.47,.78,(x,z,r,i)=>{
   const h=level(x,z)
   for(let j=0;j<3;j++)part(x+.19*(j%2),h-.1+j*.26,z,.76,.25,.76,[0x92887d,0xaca79e,0x817d75][(i+j)%3],0)
   part(x,h+.68,z,.79,.115,.88,ash)
  })
 }
 band(105,43.43,144,43.43,3.73,'보행로',.119)
 tactile(106,43.28,143,43.28,.151);tactile(128.3,42,128.3,43.28,.152)
})

land.extra.push(()=>{
 // 본부 앞 포장과 양쪽 석재 화분
 pad(-12.48,-150.48,4.62,14,0,'판석',.114)
 tactile(-14.27,-150.4,-11.45,-150.4,.142)
 boxBin(-22.1,-157.5,halfTurn)
 for(const z of [-156.4,-144]){
  for(const x of [-20.6,-23.1]){
   const f=gateFrame(x,z,0)
   f.put(0,0,0,.75,.54,.75,ash,pole)
   f.put(0,0,.53,1.13,.16,1.13,0x918478,pole)
   f.put(0,0,.81,.75,.4,.75,0x506630,ball)
  }
  hedge(-13.61,z,-11.32,z,.5)
 }
 // 자연과학관 정원의 산책로와 녹색 지붕
 curve([[-119,-272],[-117,-266],[-109,-264],[-102,-259],[-101,-253],[-107,-247],[-114,-244]],1.66,'판석',.123,30)
 curve([[-111,-264],[-117,-258],[-115,-250],[-107,-247]],1.35,'판석',.129,20)
 pad(-107,-262,6.6,3.76,.04,'판석',.137)
 const f=gateFrame(-107,-262,.04)
 f.put(0,0,2.74,6.45,.14,3.55,0x4e7853)
 for(let i=0;i<=20;i++)f.put(-3.14+.314*i,0,2.88,.045,.043,3.58,0x395b43)
 for(const s of [-1,1]){
  const u=s*2.75
  for(let j=0;j<=9;j++)f.put(u,-1.14+j*.253,.41,.073,1.82,.05,timber)
  for(const h of [.45,.85,1.25,1.65,2.16])f.put(u,0,h,.083,.051,2.55,timber)
 }
 const bin=gateFrame(-103.38,-260.1,.04)
 bin.put(0,0,0,.53,.85,.53,pearl,pole)
 bin.put(0,0,.85,.51,.19,.51,ink,pole);bin.put(0,0,1.04,.61,.09,.61,pearl,pole)
 fixture(-103.38,-260.1)
 // 공학관 중정, 산학협력관 전면. 주차차막이 뒤로 관목을 끊어 심는다.
 band(-119,-345,-118.76,-317,6.9,'적벽돌',.114)
 notice(-114.8,-339.8,-1.29,true)
 band(45.6,-284,93.2,-282.5,2.89,'보행로',.12)
 band(61.18,-284,60.4,-264,4.16,'보행로',.121)
 tactile(61.2,-282.75,60.57,-266,.144)
 for(const [a,b] of [[46,49],[64,65],[85,92]])hedge(a,-279,b,-279,.69)
})

// 경사로의 윗면, 양쪽 턱과 보행 높이를 같은 단면으로 계산한다.
function accessRamp(x,z,a,b,w,rise){
 const L=Math.hypot(a-x,b-z),r=Math.atan2(a-x,b-z),f=gateFrame(x,z,r)
 const pos=(u,v)=>[(u-x)*Math.cos(r)-(v-z)*Math.sin(r),(u-x)*Math.sin(r)+(v-z)*Math.cos(r)]
 const height=(x,z)=>{
  const d=pos(x,z)[1]
  return level(x,z)+.12+rise*clamp(Math.min(d/(L-3.5),(L-d)/2.1),0,1)
 }
 pad(...f.at(0,L/2),w,L,r,'판석',height)
 platforms.push((a,b)=>{
  const [u,v]=pos(a,b)
  if(Math.abs(u)<w/2&&v>=0&&v<=L)return height(a,b)
 })
 for(const s of [-1,1]){
  let prev
  for(let i=0;i<=10;i++){
   const d=(L-2.1)*i/10,[u,v]=f.at(s*w/2,d),h=height(u,v)
   part(u,h-.09,v,.054,1,.054,zinc,r)
   if(prev){
    const [X,Y,Z]=prev
    for(const y of [.52,.9])beam([X,Y+y,Z],[u,h+y,v],.048,zinc)
    beam([X,Y-.31,Z],[u,h-.31,v],.82,ash,.18)
   }
   prev=[u,h,v]
  }
 }
}
land.extra.push(()=>{
 // 교육지원센터. 동쪽 별관 앞에서 주차장 여유 폭과 보도로 이어지는 경사로
 accessRamp(56.12,86.88,55.59,68.84,2.35,.46)
 band(38.2,85.25,55.4,86.72,2.57,'보행로',.113)
 band(47.81,89.8,49.47,86.09,1.43,'판석',.124)
 tactile(47.81,89.8,49.47,86.09,.145)
 tactile(42.72,85.66,54.8,86.68,.132)
 pad(47.51,92.13,1.08,4.68,-.384,0x448fbc,.12)
 const hatch=gateFrame(47.51,92.13,-.384)
 for(let j=0;j<7;j++)band(...hatch.at(-.51,-2.2+j*.61),...hatch.at(.51,-1.49+j*.61),.107,chalk,.151,false)
 // 학군단 비탈의 망은 계단과 차도 사이에서 끊는다.
 rail(-74.8,144,-87.18,169.4,4.6,0x387456,true)
 rail(-87.18,169.4,-89.65,187.4,4.6,0x387456,true)
 for(const z of [195,199.2,206.8,210])for(const x of [-89.5,-88.1])shrub(x,z,.83,1.65)
 // 해송관 전면의 적갈색 곡선 띠와 숲 쪽 쉼터
 const walk=[[90,249],[94,241],[99,236],[103,235],[109,237],[112,242],[112,248],[108,254]]
 curve(walk,5,'판석',.118,24)
 curve(walk,2.08,'적벽돌',.139,24)
 for(const [a,b] of [[0,1],[1,2],[5,6],[6,7]])rail(...walk[a].map(q=>q+(a>3?2:-2)),...walk[b].map(q=>q+(a>3?2:-2)),.97,graphite)
 pad(104,240,5.25,3.45,-.7,'보행로',.129)
 hedge(99,243,102,241.2,.58)
 roundBed(100.4,240.1,1.14)
 tactile(97.6,253.4,113.6,237.4,.164)
 band(115.9,254.4,124.1,246.3,3.4,'보행로',.117)
 tactile(116.8,253.6,123.68,246.8,.14)
 mirror(137.1,256,-2.6)
 crossing(131.63,245.44,-.75)
 for(let j=0;j<4;j++)divider(139+j*2.3,250.97+j*1.4,.5)
 // 율곡관 앞 벽돌·회색 교차 포장
 band(196.4,187.57,224,206.1,2.55,'격자',.236)
 tactile(196.4,187.57,224,206.1,.255)
 safeRail(193,183,223,203,1.02,zinc)
})

// 치과병원. 접근 방향에 맞춰 차단봉 끝 받침과 카메라를 서로 반대로 세운다.
land.extra.push(()=>{
 for(const [z,r,l] of [[450,-halfTurn,3.73],[459,halfTurn,3.64]]){
  const f=gateFrame(103,z,r)
  f.put(l,0,0,.24,.24,.24,ink,pole)
  for(let i=0;i<5;i++)f.put(l,0,.23+.167*i,.105,.17,.105,i%2?ochre:ink,pole)
  f.put(l,0,1.04,.19,.042,.24,ink)
  for(const v of [-.114,.114])f.put(l,v,1.06,.17,.175,.033,ink)
  f.put(0,1.32,0,.26,.32,.26,ash)
  f.put(0,1.32,.31,.098,1.41,.098,zinc,pole)
  f.put(0,1.4,1.56,.31,.23,.54,pearl)
  f.put(0,1.69,1.59,.24,.17,.056,ink)
  f.put(0,1.73,1.62,.091,.094,.053,0x45617b)
  for(const u of [-.36,.36])f.put(u,1.39,0,.073,.75,.073,ochre,pole)
  f.put(0,1.39,.72,.79,.075,.075,ochre)
 }
 crossing(109.27,460.35,halfTurn)
 crossing(66.5,447.18,-.073,6.4,false)
 for(const z of [440,442.2,444.4,446.6,448.8,458,460,462,464])divider(112.19,z,0)
 for(const x of [97,99.2,101.4])divider(x,454.51,0)
 // 남동쪽 진입 캐노피 옆, 뒤편 측문까지 이어지는 난간은 문 앞에서 끊긴다.
 band(-25,421.58,21,405.92,5.48,'체크',.12)
 accessRamp(16.78,406.2,1.87,411.27,1.92,.49)
 for(const [x,z,a,b] of [[-37.9,387,-18.8,381],[-8.4,377.5,8.44,372.2]]){
  band(x,z,a,b,2.47,'적벽돌',.122)
  rail(x,z,a,b,1.11,graphite)
  row(x,z,a,b,.21,(u,v)=>part(u,level(u,v)+.14,v,.03,.94,.03,zinc))
 }
})

land.extra.push(flushPaving)
}
