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
 // 좌측 옥외계단과 2층 출입참
 k.box(6,-2.8,1.29,h-.3,3,.3,2.57,ash)
 for(let i=0;i<24;i++)k.box(6,-1.17+i*.29,1.25,h*(1-i/24)-.21,.32,.22,2.45,pearl)
 for(const y of [0,.96])k.brace(6,-1.3,h+y,5.72,y,2.42,y?.08:.32,ash)
 k.fins(6,-4,-1.36,5,h,.97,.07,.07,2.42,graphite)
 k.box(6,-2.7,2.42,h+.95,2.78,.07,.07,ash)
 for(let i=0;i<8;i++)k.box(6,-1.3+i,2.42,h*(1-i/7),.065,1,.065,graphite)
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
 entry(k,a,{o:.55,w:6.44,porch:{w:19,n:4,d:3.82,h:4.11,t:.52,color:pearl}})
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
 entry(k,a,{o:.54,w:3.18,canopy:1.32})
}
// 단계 19
designs[19]=k=>{
 const a=wing(k),{j,s,H}=a
 k.fins(j,-16.85,16.85,6,0,H,.36,.69,.24,0xc08768)
 glassStrip(k,k.p,j,-4.53,4.53,1,3.74,{o:.65})
 entry(k,a,{o:.83,porch:{w:8.17,t:.4,h:3.22,d:3.36,color:pearl,posts:graphite,post:.3}})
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
// 정문 남쪽 전광판. 도로를 가로지르는 옛 가상 매스는 비워 둔다.
designs[38]=k=>{
 formerSite(k)
 const board=gateFrame(360.24,-172.8,-1.43)
 board.put(0,0,0,6.48,.44,2.07,0x868783)
 for(const x of [-2.22,2.22]){
  board.put(x,0,0,.32,3.71,.49,graphite)
  board.bar([x,0,.2],[x*.53,0,3.41],.19,graphite)
 }
 board.put(0,0,3.43,7.18,5.08,.68,0x36393c)
 board.put(-1.17,.35,3.67,4.37,4.6,.05,0x4b7d86)
 board.put(2.25,.35,3.67,2.12,4.6,.05,0x993d3c)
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
}
