// 강원대학교 원주캠퍼스. 공식 사진과 지도 윤곽을 대조했다. 후면 창과 출입구 깊이, 조경은 추정.
{
libraryPattern.wonju=/도서관/
land.hedge=.38
land.paver=8
land.avenue=10
stadium(3,undefined,{lanes:4})
land.level.push(4)
land.level.push(5)
land.water[6]=0x315d53
land.willow.push([6,19,4])
land.level.push(7)
// 윤곽에서 진입로 쪽으로 고른 벽 번호. 본부와 도서관부터 지형을 고른다.
const fronts=[4, 4, 1, 1, 3, 0, 2, 3, 1, 4, 1, 4, 2, 2, 2, 7, 3, 4]
land.forecourts.push([0,fronts[0],6,11,34],[1,fronts[1],5,9,32])
campusBlocks(fronts)
// 북측 본부 앞 주차장. 원호형 강당은 본동보다 낮다.
designs[0]=k=>{
 const j=4
 k.mass(k.p,0,5.2,{all:'stone/band/5.2',4:'ochreBrick/blank'},{roof:0x47494b})
 k.mass(k.pick(2,3,4,5),5.2,18.9,'ochreBrick/band/3.45',{roof:0x44494d,eave:.9})
 k.mass(k.rect(j,-13,12,-6,-17),18.9,21.85,'gray/hall/3.4',{roof:0x434a50})
 for(let f=0;f<5;f++)k.box(j,0,.14,4.86+3.44*f,51.7,.37,.7,0xe0dac9)
 real.curtain(real.frame(k.edge(j),k.y0),-24.8,24.8,[[.6,3.9,0],[3.9,4.7,1]],{o:.18,pitch:1.56})
 k.porch(j,0,.28,{h:3.45,d:4.9,w:13,t:.43,post:.47,edge:0x758a88})
 k.door(j,0,.28,{w:5.7,approach:20,path:5.6,canopy:0})
}
designs[1]=k=>{
 const j=4
 k.mass(k.p,0,11.7,{all:'russet/grid/3.9',4:'brick/bays/3.9'},{roof:0x625660,eave:.7})
 k.gable(k.rect(j,-17,17,0,-32),0,11.67,4.1,0x56505a,.55)
 k.fins(j,-15.5,15.5,7,0,11.7,.36,.55,.22,0xd3bca7)
 k.porch(j,0,.2,{w:7.6,h:3.43,d:3.4})
 k.door(j,0,.21,{w:4.4,path:4.5,canopy:0})
}
// 과학기술대학2호관. 푸른 유리탑 양쪽 흰 띠와 돌출 지붕
designs[11]=k=>{
 const j=5,W=kit.E(k,j)
 k.mass(k.p,0,4.3,'white/shop/4.3',{roof:0x739b82})
 k.mass(k.rect(j,-W,W,0,-16),4.3,43.8,{all:'white/band/3.95',0:'sky/cwband/3.95',2:'sky/cwband/3.95'},{roof:0x849c91,eave:.8})
 for(const s of [-W+.6,W*.21,W-.6])k.box(j,s,.48,4.3,1.4,40.3,1.26,0xe2e7e6)
 k.box(j,-W*.4,.76,43.7,W*1.3,.85,3.25,0xe6ebed)
 k.door(j,0,.24,{w:4.2,path:5})
}
land.extra.push(()=>{
 const g=gateFrame(78,-169,-.07)
 for(const s of [-1,1]){
  g.put(s*7,0,0,1.65,4.25,1.75,0xd2cfc4)
  g.put(s*7,0,4.22,1.94,.27,2,0x969b93)
 }
})
}
