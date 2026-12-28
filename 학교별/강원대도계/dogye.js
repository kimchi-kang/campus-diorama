// 강원대학교 도계캠퍼스. 공식 사진과 지도 윤곽을 대조했다. 후면 창과 출입구 깊이, 조경은 추정.
{
libraryPattern.dogye=/도서관/
land.hedge=.38
land.paver=8
land.avenue=13
stadium(0,undefined,{lanes:4})
land.level.push(1)
land.level.push(2)
land.level.push(3)
land.level.push(6)
// 윤곽에서 진입로 쪽으로 고른 벽 번호. 본부와 도서관부터 지형을 고른다.
const fronts=[0, 1, 12, 18, 0, 2, 1, 0, 5]
land.forecourts.push([0,fronts[0],6,11,34],[1,fronts[1],5,9,32])
land.forecourts.push([2,fronts[2],4,10,25])
land.forecourts.push([4,fronts[4],4,10,25])
land.forecourts.push([8,fronts[8],4,10,25])
campusBlocks(fronts)
// 본관 곡면 벽과 얇게 내민 지붕. 서쪽 주차장으로 연결
designs[0]=k=>{
 const j=0
 k.mass(k.p,0,15.7,'brick/strip/3.92',{roof:0x739888})
 k.drum([-2,139],13.1,12.6,0,16.15,'brick/strip/4.04',{sides:36,eave:1.45,eaveColor:0xd4d0c4,roof:0x739987})
 k.porch(j,0,0,{w:8,d:3.5,h:3.45,color:0xbdb8a9})
 k.door(j,0,.08,{w:4.6,approach:18,path:5,canopy:0})
}
// 도서관 중앙의 후퇴한 출입구와 양쪽 유리벽
land.forecourts.push([1,1,18,14,35])
designs[1]=k=>{
 const j=1
 k.mass(k.p,0,12.9,{all:'gray/grid/4.3',1:'teal/cwband/4.3'},{roof:0xbcbcb4})
 for(const x of [-12,12]){
  k.mass(k.rect(j,x-8,x+8,2.1,-.45),0,12.95,[[4.3,'granite/blank'],[12.95,'sky/cw/4.32']],{roof:0xc0c4c0,autoRoof:false})
  k.box(j,x,2.27,8.25,16.4,.44,.47,0xbcc2c5)
 }
 k.door(j,0,.15,{w:5.4,approach:18,canopy:3,path:6})
}
land.forecourts.push([6,1,17,13,32])
designs[6]=k=>{
 const j=1,W=kit.E(k,j)
 k.mass(k.p,0,10.2,{all:'gray/hall/5.1',1:'teal/cw/5.1'},{roof:0xb9b9b1,autoRoof:false})
 const arch=t=>[W*Math.cos(t),9.9+6.9*Math.sin(t)]
 for(let i=0;i<24;i++){
  const [x,a]=arch(i*Math.PI/24),[u,b]=arch((i+1)*Math.PI/24)

  const q=k.rect(j,u,x,.38,-45)
  k.mass(q,9.78,[b,a,a,b],{all:'teal/cw/3.5',1:null,3:null},{cope:null,roof:0xc4c6c6,autoRoof:false})
 }
 k.door(j,0,.46,{w:5.5,approach:16,path:5.3})
}
for(const i of [2,3]){
 const original=designs[i]
 designs[i]=k=>{
  original(k)
  const j=fronts[i],s=kit.E(k,j)*.6,h=D.comparison[i].h*3.86
  k.mass(k.rect(j,s-2,s+2,1.2,-2),0,h+2.1,'teal/cw/3.86',{roof:0x87a595,autoRoof:false})
 }
}
}
