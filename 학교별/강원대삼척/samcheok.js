// 강원대학교 삼척캠퍼스. 공식 사진과 지도 윤곽을 대조했다. 후면 창과 출입구 깊이, 조경은 추정.
{
libraryPattern.samcheok=/도서관/
land.hedge=.38
land.paver=1
land.avenue=10
stadium(0,undefined,{lanes:6})
land.level.push(1)
// 윤곽에서 진입로 쪽으로 고른 벽 번호. 본부와 도서관부터 지형을 고른다.
const fronts=[2, 4, 10, 2, 0, 4, 0, 8, 10, 0, 6, 6, 3, 0, 1, 2, 1, 1, 3, 0, 0, 1, 11, 5, 1]
land.forecourts.push([0,fronts[0],6,11,34],[1,fronts[1],5,9,32])
land.forecourts.push([2,fronts[2],4,10,25])
land.forecourts.push([20,fronts[20],4,10,25])
land.forecourts.push([23,fronts[23],4,10,25])
campusBlocks(fronts)
// 본부의 밝은 가로띠와 원호형 계단실
designs[0]=k=>{
 const j=2
 k.mass(k.p,0,12.35,{all:'granite/band/4.1',2:'stone/blank'},{roof:0xadb3b2})
 campusFront(k,j,3,10,0xd5d2c8,{story:4.12,ratio:.91,high:1.72})
 for(const y of [3.83,7.96,12.06])k.box(j,0,.44,y,39,.32,.82,0xe4e3da)
 k.drum(k.edge(j).at(-9,-.23),2.45,2.45,0,13.45,'silver/blank',{sides:18,autoRoof:false})
 k.porch(j,0,.45,{w:8.8,h:3.32,d:3.7,t:.38,post:.42})
 k.door(j,0,.5,{w:4.9,path:5,canopy:0})
}
designs[1]=k=>{
 const j=4
 k.mass(k.p,0,16.4,{all:'stone/grid/4.1',4:'stone/blank'},{roof:0xb7b9b3})
 campusFront(k,j,4,12,0xc5b7a9,{story:4.1,ratio:.73,high:2.38})
 k.fins(j,-21,21,13,.1,16.4,.5,1.1,.72,0xcac2b6)
 for(const a of [-1,1])k.box(j,a*5,1,0,1.15,17.48,2.3,0xcbbfb4)
 k.box(j,0,1,16.45,11,.98,2.3,0xcec6b9)
 k.porch(j,0,.54,{w:9.8,d:3.6,h:3.35})
 k.door(j,0,.52,{w:5.2,canopy:0,path:6})
}
designs[23]=k=>{
 k.mass(k.p,0,12.45,{all:'redpanel/blank',0:'azure/cw/4.15',2:'redpanel/band/4.15'},{roof:0xaaa8a2})
 k.mass(k.rect(0,-31,31,-1,-19),12.45,39.4,{all:'granite/slit/3.85',0:'sky/band/3.85',2:'sky/band/3.85'},{roof:0xb0b2ad,eave:1.3})
 k.door(0,0,.08,{w:5,canopy:3})
}
// 정문과 동문은 공식 사진에서 확인되는 실루엣 기준
land.gateZones.push([-86,214,16],[280,-157,14])
land.extra.push(()=>{
 const g=gateFrame(-86,214,-.09)
 for(let i=0;i<36;i++){
  const p=t=>[14*Math.cos(t*Math.PI/36),0,.06+12.6*Math.sin(t*Math.PI/36)]
  g.bar(p(i),p(i+1),.54,0xad3029,.76)
 }
 for(const a of [-1,1]){
  g.bar([0,0,-.3],[a*2.6,0,7.7],1.1,0xe1dfd6,1.55)
  g.bar([a*2.6,0,7.7],[a*11.2,0,7.95],.78,0xe4e2db,1.48)
 }
 const east=gateFrame(280,-157,-.91)
 for(const a of [-1,1]){
  east.put(8.7*a,0,0,1.6,6,1.7,0xbcb9af)
  east.bar([a*8.7,0,5.6],[0,0,8.4],1.3,0xbab8ae,1.7)
 }
 east.put(0,0,8,1.2,4.2,1.3,0xc8c6be)
})
}
