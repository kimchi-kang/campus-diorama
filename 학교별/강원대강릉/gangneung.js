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
const fronts=[6, 7, 0, 0, 3, 3, 8, 0, 7, 3, 0, 15, 0, 2, 3, 2, 0, 7, 4, 2, 6, 7, 0, 2, 6, 2, 1, 0, 1, 3, 0, 4, 5, 0, 12, 1, 3, 8, 1, 3, 24, 2, 5, 1, 1, 1, 1]
land.forecourts.push([0,fronts[0],6,11,34],[1,fronts[1],5,9,32])
land.forecourts.push([45,fronts[45],4,10,25])
campusBlocks(fronts)
// 본부 서측 4층 주동과 동측 2층 현관, 피라미드형 채광창
designs[0]=k=>{
 const j=6
 k.mass(k.p,0,7.9,{all:'white/grid/3.95',6:'white/blank'},{roof:0x699889})
 k.mass(k.pick(0,1,13,14,15,16),7.9,15.8,'granite/bays/3.95',{roof:0x799e8e})
 k.mass(k.rect(j,-8,8,-7.7,-21),7.9,15.65,'white/bays/3.9',{roof:0x76a08a})
 campusFront(k,j,2,6,0xe3e3db)
 k.porch(j,0,.42,{w:10,d:5,h:3.62,t:.49,post:.64})
 k.door(j,0,.44,{w:5.6,canopy:0,path:6})
 const F=real.frame(k.edge(j),k.y0)
 real.curtain(F,-2.9,2.9,[[4.15,7.8,0],[7.8,8.28,1],[8.28,11.4,0],[11.4,11.9,1],[11.9,15.6,0]],{o:-7.55})
 k.gable(k.rect(j,-3.3,3.3,5.25,.48),0,4.12,2.15,0x579697,.07)
 for(const a of [-1,1])k.brace(j,0,6.28,a*3.33,4.12,5.33,.12,0xe2dfd4)
}
// 학술정보지원센터의 잔디광장 쪽 수직 기둥과 녹색 유리
designs[1]=k=>{
 const j=7,W=kit.E(k,j)
 k.mass(k.p,0,16.2,{all:'white/wide/4',7:'teal/cwband/4'},{roof:0x7da694})
 for(const side of [-1,1])k.fins(j,side*4.9,side*(W-2),7,0,16.5,.62,.95,.41,0xdde2de)
 k.box(j,0,.41,4.25,.62,12.25,.95,0xdde2de)
 k.box(j,0,.52,15.96,W*2,.62,1.44,0xe1e3dc)
 k.porch(j,0,0,{w:12,h:3.6,d:4.1})
 k.door(j,0,.22,{w:6,approach:22,path:6,canopy:0})
}
land.extra.push(()=>{
 const g=gateFrame(352,-183,Math.PI/2)
 for(const side of [-1,1]){
  g.put(side*6.7,0,0,.65,7,.92,0xcccac1)
  g.bar([side*6.7,0,7],[side*3,0,9.7],.35,0xebebe7)
 }
})
}
