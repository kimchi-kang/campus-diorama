// 카메라, 조작, 화면 표시. 조감도·평면·걷기 세 가지 보기를 오간다.
const $=id=>document.getElementById(id)
const FOV=26,TAN=Math.tan(FOV*Math.PI/360)
const bird=new T.PerspectiveCamera(FOV,1,1,S*14),eye=new T.PerspectiveCamera(66,1,.12,S*3)
let camera=bird,angle=.28,pitch=.86,zoom=1,cx=0,cz=0,cy=level(0,0),walking=false,turn=false,mode=0,selection=-1,dirty=true
let glide=null,goal=null,span=S
const center=D.center,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(pointer:coarse)').matches
$('real').href='https://www.google.com/maps/@'+center[1]+','+center[0]+',17z/data=!3m1!1e3'
let noticeTimer
function message(s,stay){clearTimeout(noticeTimer);$('notice').hidden=!s;$('notice').textContent=s;if(s&&!stay)noticeTimer=setTimeout(()=>$('notice').hidden=true,5200)}

// 위성영상
const satMat=new T.MeshBasicMaterial({alphaMap:cut,alphaTest:.5})
let satellite,pending=false
async function imagery(){
 if(pending)return
 if(satellite){switchMode(mode?0:1);return}
 pending=true;message('위성영상을 불러오는 중입니다',true)
 const [lon,lat]=center,zoomLevel=S<1250?17:16,n=2**zoomLevel,x=(lon/360+.5)*n,z=(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*n/2
 const size=S/(40075016.69*Math.cos(lat*Math.PI/180))*n
 const l=x-size/2,t=z-size/2,g=surface(3072),scale=3072/size
 const jobs=[]
 for(let i=Math.floor(l);i<l+size;i++)for(let j=Math.floor(t);j<t+size;j++){
 jobs.push(async()=>{
 const tile=new Image();tile.crossOrigin='anonymous'
 tile.src='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/'+zoomLevel+'/'+j+'/'+i
 await tile.decode();g.drawImage(tile,(i-l)*scale,(j-t)*scale,scale+.6,scale+.6)
 })
 }
 try{
 await Promise.all(Array.from({length:5},async()=>{while(jobs.length)await jobs.shift()()}))
 satellite=texture(g);satMat.map=satellite;satMat.needsUpdate=true;message('');if(!walking)switchMode(1)
 }catch(error){message('위성영상을 불러오지 못했습니다. 인터넷 연결을 확인한 뒤 다시 눌러 주세요.');console.warn(error)}
 finally{pending=false}
}
const baseMat=lawn.material,roofBase=roofMats.map(m=>m.color.clone())
function switchMode(m){
 roofMats.forEach((material,i)=>{
 material.vertexColors=m!==1;material.map=m===1?satellite:null
 material.color.copy(roofBase[i]);if(m===1)material.color.set(0xfafafa)
 material.needsUpdate=true
 })
 mode=m;R.shadowMap.needsUpdate=true;baseMat.map=m===1?satellite:groundTex;baseMat.needsUpdate=true
 $('credit').textContent=m?'Imagery © Esri, Maxar, Earthstar Geographics, GIS User Community · ':''
 $('sat').setAttribute('aria-pressed',m!==0);dirty=true
}

function resize(){
 R.setSize(innerWidth,innerHeight)
 for(const c of [eye,bird]){c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix()}
 dirty=true
}
window.onresize=resize;resize()
function fit(){
 const a=Math.sin(angle),b=Math.cos(angle)
 let radius=S*.3
 for(const [x,z] of D.edge)radius=Math.max(radius,Math.abs(x*b-z*a)*innerHeight/innerWidth*1.12,Math.abs((x*a+z*b)*Math.sin(pitch)-(level(x,z)-level(0,0))*Math.cos(pitch))*1.3)
 return radius
}
function draw(){
 if(walking){
 if(Math.hypot(sun.target.position.x-cx,sun.target.position.z-cz)>45)updateSun(true)
 camera=eye;eye.position.set(cx,stepHeight(cx,cz)+1.68,cz)
 eye.rotation.set(pitch,angle,0,'YXZ');moveGrass(cx,cz)
 }else{
 camera=bird;span=fit()/zoom
 const far=span/TAN
 bird.position.set(cx+far*Math.sin(angle)*Math.cos(pitch),cy+far*Math.sin(pitch),cz+far*Math.cos(angle)*Math.cos(pitch))
 bird.rotation.set(-pitch,angle,0,'YXZ');bird.near=Math.max(1,far*.12);bird.far=far+S*3;bird.updateProjectionMatrix();bird.updateMatrixWorld()
 }
 R.render(scene,camera);dirty=false;overlay()
}
function rotate(v){turn=v;$('spin').setAttribute('aria-pressed',!!v)}
function updateSun(w){
 const size=w?72:S*.72
 sun.target.position.set(w?cx:0,w?level(cx,cz):0,w?cz:0)
 scene.add(sun.target)
 sun.position.set(-S,S*1.45,S*.64).add(sun.target.position)
 Object.assign(sun.shadow.camera,{left:-size,right:size,top:size,bottom:-size})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.normalBias=w?.025:.14
 R.shadowMap.needsUpdate=true
}
function mark(name){for(const id of ['all','plan','street'])$(id).setAttribute('aria-pressed',id===name)}
function sampleStreet(x,y,z){
 streetMix.value=0;streetCube.value=null
 probe.position.set(x,y,z)
 glassMesh.visible=false
 try{probe.update(R,scene)}finally{glassMesh.visible=true}
 streetOrigin.value.copy(probe.position)
 streetCube.value=reflection.texture;streetMix.value=1
 R.shadowMap.needsUpdate=true
}
function view(w){
 if(!w){streetMix.value=0;streetCube.value=null}
 glide=goal=null;marker.visible=false
 pavement.visible=w;lawn.visible=!w;meadow.mesh.visible=w;scene.background=w?sky:null;scene.environment=daylight
 // 하늘빛은 환경맵이 맡고, 반구광은 그늘을 조금 밝히는 정도만 쓴다.
 ambient.intensity=w?.42:.62;sun.intensity=w?3.5:3.1
 R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=w?1.02:1.12
 updateSun(w)
 rotate(false);walking=w;document.body.classList.toggle('walk',w);mark(w?'street':pitch>1.5?'plan':'all')
 scene.fog=w?new T.FogExp2(0xc6d3da,.0016):null
 if(w)hint();else $('hint').hidden=true
 outline(w?-1:selection);dirty=true
}
// 부드럽게 옮겨 가는 카메라. 검사 스크립트나 움직임 줄이기 설정에서는 바로 옮긴다.
function fly(next){
 const now={cx,cy,cz,angle,pitch,zoom}
 next={...now,...next}
 const wrap=v=>Math.atan2(Math.sin(v),Math.cos(v));next.angle=now.angle+wrap(next.angle-now.angle)
 if(calm||!frame.live){({cx,cy,cz,angle,pitch,zoom}=next);dirty=true;return}
 glide={now,next,t:0}
}
function choose(i,quick=true){
 const was=walking;view(false);selection=i;places.value=i;$('card').hidden=i<0;outline(i)
 const go=was||quick===true?q=>{({cx=cx,cy=cy,cz=cz,angle=angle,pitch=pitch,zoom=zoom}=q);dirty=true}:fly
 if(i<0){go({cx:0,cz:0,cy:level(0,0),angle:.28,pitch:.86,zoom:1});mark('all');return}
 const b=targets[i]
 go({cx:b.x,cz:b.z,cy:(b.top+level(b.x,b.z)+(b.maxFloor?3.85*(b.maxFloor-b.floors):0))/2,
 angle:Math.atan2(b.entry[0]-b.door[0],b.entry[1]-b.door[1]),pitch:.5,zoom:clamp(S/(b.scale*1.6+45+(b.maxFloor||0)*2.7),2,22)})
 mark('all')
 $('meta').textContent=b.title+(b.floors?' · '+(b.maxFloor>b.floors?b.floors+'–'+b.maxFloor:b.floors)+'층'+(b.n&&b.floors===b.n&&b.maxFloor===b.floors?' (지도)':' (추정)'):'')
 recordInfo(i)
}
const primary=targets.findIndex(b=>b.hq)
function walk(){
 if(walking){choose(selection);return}
 if(selection<0){const near=nearest(cx,cz,zoom>1.6?90:0);choose(near<0?Math.max(0,primary):near)}
 if(mode!==0)switchMode(0)
 const b=targets[selection]
 ;[cx,cz]=b.entry
 if(!free(cx,cz)){
 let done=false
 for(const radius of [15,8,5,24,32,44,60]){
 for(let j=0;j<28;j++){
 const a=b.door[0]+radius*Math.cos(j*.2244),c=b.door[1]+radius*Math.sin(j*.2244)
 if(free(a,c)){cx=a;cz=c;done=true;break}
 }
 if(done)break
 }
 }
 angle=Math.atan2(cx-b.door[0],cz-b.door[1])
 // 가까운 고층 건물에서도 출입문 발치와 앞 계단이 첫 화면에 들어오게 한다.
 const range=Math.max(1,Math.hypot(cx-b.door[0],cz-b.door[1])),height=stepHeight(cx,cz)+1.68
 const base=b.baseY??level(...b.door),low=Math.atan2(Math.min(base,level(...b.door))-height,range)
 const ideal=b.hq&&!['cbnu','pknu','jnu'].includes(D.id)?.16:clamp(Math.atan2(b.top-height,range)*.5,.08,.43)
 pitch=Math.min(ideal,Math.max(-.18,low+eye.fov*Math.PI/180*.31))
 view(true)
 sampleStreet(cx,stepHeight(cx,cz)+2.8,cz)
 glassMaterial.envMap=reflection.texture;glassMaterial.reflectivity=.21;glassMaterial.needsUpdate=true
 R.shadowMap.needsUpdate=true
 $('meta').textContent=b.title+(b.known?' · 지도 출입구':'')
 recordInfo(selection)
}
function nearest(x,z,limit){
 let best=-1,d=limit
 targets.forEach((t,i)=>{const q=Math.hypot(t.x-x,t.z-z);if(q<d){d=q;best=i}})
 return best
}
places.onchange=()=>{const stay=walking;choose(+places.value,false);if(stay&&selection>=0)walk()}
const pickPlace=i=>{places.value=i;places.onchange()}

// 선택한 건물을 바닥 테두리로 표시한다.
let ringMesh
function outline(i){
 if(ringMesh){model.remove(ringMesh);ringMesh.geometry.dispose();ringMesh=null}
 const b=D.buildings[i];if(!b)return
 const p=b[2],n=p.length,w=1.5,v=[]
 for(let j=0;j<n;j++){
 const [x,z]=p[j],[a,c]=p[(j+1)%n],L=Math.hypot(a-x,c-z);if(L<.1)continue
 const s=inside(p,(x+a)/2+(c-z)/L*.2,(z+c)/2-(a-x)/L*.2)?-1:1,ox=(c-z)/L*s,oz=-(a-x)/L*s,dx=(a-x)/L*w,dz=(c-z)/L*w
 const P=(u,q,o)=>[u+ox*o,level(u,q)+.7,q+oz*o],A=P(x-dx,z-dz,.4),B=P(a+dx,c+dz,.4),C=P(a+dx,c+dz,.4+w),E=P(x-dx,z-dz,.4+w)
 v.push(...A,...B,...C,...A,...C,...E)
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3))
 ringMesh=new T.Mesh(g,new T.MeshBasicMaterial({color:0xf5a524,side:T.DoubleSide,toneMapped:false}));model.add(ringMesh)
}
const marker=new T.Mesh(new T.RingGeometry(.34,.5,36).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xf5a524,transparent:true,opacity:.95,toneMapped:false}));marker.visible=false;scene.add(marker)

// 이동 판정. 벽에 비스듬히 부딪히면 벽을 따라 미끄러진다.
function free(a,b){return inside(D.edge,a,b)&&!solid.some(q=>inside(q[2],a,b)&&!q[3].some(h=>inside(h,a,b))&&!passages[D.buildings.indexOf(q)]?.some(h=>inside(h,a,b)))&&!blueprint.posts?.some(q=>Math.hypot(q[0]-a,q[1]-b)<q[2])}
function slide(a,b){
 if(free(a,b)){cx=a;cz=b}else if(free(a,cz))cx=a;else if(free(cx,b))cz=b;else return false
 dirty=true;return true
}
function move(x,z){return slide(cx+x*Math.cos(angle)-z*Math.sin(angle),cz-x*Math.sin(angle)-z*Math.cos(angle))}
function magnify(f,at){
 if(walking){goal=null;move(0,f>1?1.6:-1.6);return}
 glide=null
 const before=at&&groundUnder(at),z=zoom;zoom=clamp(zoom*f,.6,55)
 if(before&&z!==zoom){draw();const after=groundUnder(at);if(after){cx+=before.x-after.x;cz+=before.z-after.z}}
 dirty=true
}
const ray=new T.Raycaster(),flat=new T.Plane(new T.Vector3(0,1,0),0)
const aim=e=>ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},camera)
function groundUnder(e){aim(e);flat.constant=-cy;return ray.ray.intersectPlane(flat,new T.Vector3())}
function hitBuilding(e){aim(e);const hit=ray.intersectObjects(pickables)[0];return hit?hit.object.userData.idx:-1}

// 마우스·터치: 왼쪽 끌기 = 지도 옮기기(걷기에서는 둘러보기), 오른쪽 끌기 = 돌리기, 두 손가락 = 확대·돌리기
const fingers=new Map()
let start,moved=false,pinch=null
el.onpointerdown=e=>{
 el.focus?.();fingers.set(e.pointerId,e);el.setPointerCapture(e.pointerId);if(fingers.size===1){start=e;moved=false}pinch=null;rotate(false);glide=null;$('tip').hidden=true
}
el.onpointermove=e=>{
 const last=fingers.get(e.pointerId)
 if(!last){if(!walking&&e.pointerType==='mouse')hover(e);return}
 fingers.set(e.pointerId,e)
 if(Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)>5)moved=true
 if(fingers.size===2){
 const [a,b]=[...fingers.values()],now={d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),r:Math.atan2(b.clientY-a.clientY,b.clientX-a.clientX),y:(a.clientY+b.clientY)/2}
 if(pinch&&!walking){zoom=clamp(zoom*now.d/pinch.d,.6,55);angle+=Math.atan2(Math.sin(now.r-pinch.r),Math.cos(now.r-pinch.r));pitch=clamp(pitch+(now.y-pinch.y)*.004,.12,1.57079);dirty=true}
 pinch=now;moved=true;return
 }
 const dx=e.clientX-last.clientX,dy=e.clientY-last.clientY
 // 로드뷰처럼 화면을 잡아끄는 방향으로 움직인다.
 if(walking)look(dx*.0042,dy*.0036)
 else if(e.buttons===2||e.shiftKey||e.ctrlKey||e.metaKey||e.altKey)orbit(-dx*.005,dy*.005)
 else pan(dx,dy)
 dirty=true
}
const release=e=>{fingers.delete(e.pointerId);pinch=null}
el.oncontextmenu=e=>e.preventDefault()
el.onpointercancel=release
el.onpointerup=e=>{
 release(e);if(moved||e.button===2)return
 if(walking){
 // 바닥을 누르면 그 자리로, 건물을 누르면 그 벽 앞까지 걸어간다.
 aim(e);const ground=ray.intersectObject(lawn)[0],wall=ray.intersectObjects(pickables)[0],hit=wall&&(!ground||wall.distance<ground.distance)?wall:ground
 if(!hit||hit.distance>160)return
 const l=Math.max(.01,Math.hypot(cx-hit.point.x,cz-hit.point.z))
 for(const back of hit===wall?[2.5,4,7,11]:[0,1.5,3]){
 const x=hit.point.x+(cx-hit.point.x)/l*back,z=hit.point.z+(cz-hit.point.z)/l*back
 if(back<l&&free(x,z)){goal=[x,z];marker.position.set(x,level(x,z)+.16,z);marker.visible=true;dirty=true;break}
 }
 return
 }
 const i=hitBuilding(e);if(i>=0)choose(i,false);else if(selection>=0){selection=-1;places.value=-1;$('card').hidden=true;outline(-1);dirty=true}
}
el.ondblclick=e=>{if(!walking)magnify(1.8,e)}
// 트랙패드와 마우스 휠을 구분한다. 한 동작(관성 포함)이 끝날 때까지 판단을 바꾸지 않는다.
let padUntil=0,padKind=false,padTold=false
function isPad(e){
 const now=performance.now()
 if(now>padUntil)padKind=e.deltaMode===0&&(e.deltaX!==0||(e.wheelDeltaY===undefined?Math.abs(e.deltaY)<50:Number.isInteger(e.deltaY)&&e.wheelDeltaY===-3*e.deltaY))
 else if(e.deltaMode===0&&e.deltaX!==0&&!e.shiftKey)padKind=true
 padUntil=now+220;return padKind
}
function orbit(dx,dy){glide=null;angle+=dx;pitch=clamp(pitch+dy,.12,1.57079);mark(pitch>1.5?'plan':'all');dirty=true}
function pan(dx,dy){
 glide=null;const f=2*span/innerHeight,s=dy/Math.max(.35,Math.sin(pitch))
 cx=clamp(cx-f*(dx*Math.cos(angle)+s*Math.sin(angle)),-half,half);cz=clamp(cz+f*(dx*Math.sin(angle)-s*Math.cos(angle)),-half,half);dirty=true
}
function look(dx,dy){angle+=dx;pitch=clamp(pitch+dy,-1.45,1.45);dirty=true}
// 두 손가락 밀기: 조감도는 옮기기, 걷기는 둘러보기. 오므리기·벌리기: 확대, 걷기는 앞뒤로 이동.
addEventListener('wheel',e=>{
 const pinching=e.ctrlKey||e.metaKey
 if(e.target.closest?.('.panel,#help')){if(pinching)e.preventDefault();return}
 e.preventDefault();rotate(false);$('tip').hidden=true
 if(pinching){
 const d=clamp(e.deltaY,-40,40)
 if(walking){goal=null;marker.visible=false;move(0,-d*.09)}else magnify(Math.exp(-d*.011),e)
 return
 }
 if(!isPad(e)){magnify(Math.exp(-clamp(e.deltaY||e.deltaX,-120,120)*.0022),e);return}
 if(walking){look(-e.deltaX*.0026,-e.deltaY*.0022);return}
 if(e.altKey||e.shiftKey)orbit(e.deltaX*.004,-e.deltaY*.004)
 else pan(-e.deltaX,-e.deltaY)
 if(!padTold){padTold=true;message('두 손가락으로 밀면 이동, 벌리면 확대, Option을 누른 채 밀면 회전합니다')}
},{passive:false})
// Safari는 벌리기와 비틀기를 따로 알려 준다.
let twist=null
addEventListener('gesturestart',e=>{e.preventDefault();twist={s:e.scale,r:e.rotation}},{passive:false})
addEventListener('gesturechange',e=>{
 e.preventDefault();if(!twist||fingers.size)return
 const s=e.scale/twist.s,r=(e.rotation-twist.r)*Math.PI/180;twist={s:e.scale,r:e.rotation}
 if(walking){goal=null;move(0,(s-1)*7);look(r,0)}else{magnify(s,e);orbit(r,0)}
},{passive:false})
addEventListener('gestureend',e=>{e.preventDefault();twist=null},{passive:false})
let hoverTimer=0
function hover(e){
 const now=performance.now();if(now-hoverTimer<70)return;hoverTimer=now
 const i=hitBuilding(e),tip=$('tip');el.style.cursor=i>=0?'pointer':'grab';tip.hidden=i<0
 if(i>=0){tip.textContent=targets[i].title;tip.style.transform=`translate(${Math.min(innerWidth-220,e.clientX+14)}px,${e.clientY+16}px)`}
}
el.onpointerleave=()=>$('tip').hidden=true

// 키보드
const keys=new Set()
const typing=()=>/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName)
window.onkeydown=e=>{
 if(typing())return
 if(e.key==='Escape'){if(!$('help').hidden)$('help').hidden=true;else if(walking||selection>=0)walking?choose(selection):choose(-1,false)}
 if(e.key==='/'){e.preventDefault();$('find').focus()}
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault()
 keys.add(e.code)
}
window.onkeyup=e=>keys.delete(e.code)
window.onblur=()=>keys.clear()

// 화면 버튼
$('street').onclick=()=>{if(!walking)walk()}
$('all').onclick=()=>walking?choose(selection):choose(-1,false)
$('plan').onclick=()=>{if(walking)choose(-1);selection=-1;places.value=-1;$('card').hidden=true;outline(-1);fly({cx:0,cz:0,cy:level(0,0),pitch:1.57079,angle:0,zoom:1});mark('plan')}
$('spin').onclick=()=>rotate(!turn)
$('sat').onclick=()=>{if(walking)choose(selection);imagery()}
$('plus').onclick=()=>magnify(1.35);$('minus').onclick=()=>magnify(.74)
$('north').onclick=()=>fly({angle:0})
$('left').onclick=()=>fly({angle:angle-Math.PI/4});$('right').onclick=()=>fly({angle:angle+Math.PI/4})
$('goWalk').onclick=()=>walk()
$('closeCard').onclick=()=>choose(-1,false)
$('names').onclick=()=>{namesOn=!namesOn;$('names').setAttribute('aria-pressed',namesOn);dirty=true}
$('helpOpen').onclick=()=>{$('help').hidden=false;$('helpClose').focus()}
$('helpClose').onclick=()=>$('help').hidden=true
$('help').onclick=e=>{if(e.target===$('help'))$('help').hidden=true}

// 건물 찾기
let found=[],cursor=0
const named=targets.map((t,i)=>({i,t,text:t.title.toLowerCase().replace(/\s/g,'')})).sort((a,b)=>(b.t.hq?1:0)-(a.t.hq?1:0)||(b.t.library?1:0)-(a.t.library?1:0)||/^이름 미등록/.test(a.t.title)-/^이름 미등록/.test(b.t.title)||a.t.title.localeCompare(b.t.title,'ko'))
function search(){
 const q=$('find').value.toLowerCase().replace(/\s/g,'')
 found=named.filter(n=>q?n.text.includes(q):!/^이름미등록/.test(n.text)).slice(0,60);cursor=0
 const list=$('results');list.replaceChildren()
 found.forEach((n,j)=>{
 const b=document.createElement('button');b.type='button';b.role='option';b.id='r'+j
 const name=document.createElement('span'),info=document.createElement('small');name.textContent=n.t.title
 info.textContent=n.t.hq?'본부':n.t.library?'도서관':n.t.n?n.t.n+'층':'';b.append(name,info)
 b.onpointerdown=e=>{e.preventDefault();take(j)};list.append(b)
 })
 if(!found.length){const p=document.createElement('p');p.textContent='맞는 건물이 없습니다. 이름의 일부만 입력해 보세요.';list.append(p)}
 list.hidden=false;$('find').setAttribute('aria-expanded',true);point()
}
function point(){[...$('results').children].forEach((b,j)=>{b.setAttribute('aria-selected',j===cursor);if(j===cursor)b.scrollIntoView({block:'nearest'})});$('find').setAttribute('aria-activedescendant','r'+cursor)}
function shut(){$('results').hidden=true;$('find').setAttribute('aria-expanded',false)}
function take(j){const n=found[j];if(!n)return;$('find').value='';shut();$('find').blur();pickPlace(n.i)}
$('find').onfocus=$('find').oninput=search
$('find').onblur=()=>setTimeout(shut,120)
$('find').onkeydown=e=>{
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();cursor=(cursor+(e.key==='ArrowDown'?1:-1)+found.length)%Math.max(1,found.length);point()}
 if(e.key==='Enter'&&!e.isComposing)take(cursor)
 if(e.key==='Escape'){shut();$('find').blur()}
}

// 이름표: 겹치지 않는 만큼만, 가까이 볼수록 많이
let namesOn=true
const tags=[],ranked=targets.map((t,i)=>i).filter(i=>!/^이름 미등록/.test(targets[i].title)).sort((a,b)=>{const w=t=>(t.hq?900:0)+(t.library?600:0)+t.scale;return w(targets[b])-w(targets[a])})
const spot=new T.Vector3()
function overlay(){
 let n=0
 if(namesOn&&!walking&&!turn){
 const used=[],limit=innerWidth<720?7+zoom*2:12+zoom*5
 for(const i of selection>=0?[selection,...ranked.filter(q=>q!==selection)]:ranked){
 if(n>=Math.min(46,limit))break
 const t=targets[i];spot.set(t.x,t.top+3,t.z).project(bird)
 const x=(spot.x+1)/2*innerWidth,y=(1-spot.y)/2*innerHeight,text=t.title.replace(/\s*\(0?(\d+)\)/,' $1'),w=text.length*11.5+18
 if(x<w/2||x>innerWidth-w/2||y<74||y>innerHeight-84)continue
 if(used.some(q=>Math.abs(q[0]-x)<(q[2]+w)/2+4&&Math.abs(q[1]-y)<27))continue
 used.push([x,y,w])
 let tag=tags[n];if(!tag){tag=document.createElement('button');tag.tabIndex=-1;$('labels').append(tag);tags.push(tag)}
 if(tag.dataset.i!=i){tag.dataset.i=i;tag.textContent=text;tag.onclick=()=>choose(i,false)}
 tag.className=(i===selection?'now ':'')+(t.hq||t.library?'key':'');tag.hidden=false;tag.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`;n++
 }
 }
 for(;n<tags.length;n++)tags[n].hidden=true
 if(walking)miniMap()
 $('needle').style.transform=`rotate(${angle}rad)`
}

// 걷기용 작은 지도
const mini=$('mini').getContext('2d'),MS=2.2,atlasMap=(()=>{
 const g=surface(Math.ceil(S*MS));g.scale(MS,MS);g.translate(half,half);g.lineJoin=g.lineCap='round'
 g.fillStyle='#d9dfc8';g.fillRect(-half,-half,S,S)
 for(const [kind,p] of D.areas){line(g,p);g.fillStyle={water:'#9cc3cc',pitch:'#a9c79a',track:'#d9a48d',parking:'#cfcfc8',sand:'#e2cfa6'}[kind]||'#c6d3ae';g.fill()}
 for(const [w,p] of D.roads){line(g,p);g.lineWidth=Math.max(1.6,w);g.strokeStyle=w<4?'#efece2':'#fff';g.stroke()}
 for(const [,,p,h] of D.buildings){line(g,p);g.closePath();for(const q of h)line2(g,q);g.fillStyle='#24489c';g.fill('evenodd')}
 return g.canvas
})()
function line2(g,p){p.forEach(([x,z],i)=>i?g.lineTo(x,z):g.moveTo(x,z));g.closePath()}
const MW=184,MR=88
let placeTimer=0
function miniMap(){
 const d=2,k=MW*d/(MR*2)
 mini.setTransform(1,0,0,1,0,0);mini.clearRect(0,0,MW*d,MW*d);mini.fillStyle='#cdd4bd';mini.fillRect(0,0,MW*d,MW*d)
 mini.drawImage(atlasMap,(cx-MR+half)*MS,(cz-MR+half)*MS,MR*2*MS,MR*2*MS,0,0,MW*d,MW*d)
 if(goal){mini.fillStyle='#f5a524';mini.beginPath();mini.arc((goal[0]-cx+MR)*k,(goal[1]-cz+MR)*k,7,0,7);mini.fill()}
 mini.translate(MW,MW);mini.rotate(-angle)
 mini.fillStyle='#f5a52455';mini.beginPath();mini.moveTo(0,0);mini.arc(0,0,78,-Math.PI/2-.55,-Math.PI/2+.55);mini.fill()
 mini.fillStyle='#d92f1c';mini.strokeStyle='#fff';mini.lineWidth=4;mini.beginPath();mini.moveTo(0,-17);mini.lineTo(12,13);mini.lineTo(0,6);mini.lineTo(-12,13);mini.closePath();mini.stroke();mini.fill()
 const now=performance.now();if(now-placeTimer<250)return;placeTimer=now
 let best,b=70
 D.buildings.forEach(([,,p],i)=>{const t=targets[i];if(/^이름 미등록/.test(t.title)||Math.hypot(t.x-cx,t.z-cz)>t.scale+b)return;const q=edgeDistance(p,cx,cz);if(q<b){b=q;best=t}})
 $('where').textContent=best?best.title+(b<30?' 앞':' 근처'):'캠퍼스 길'
 const lat=center[1]-cz/111320,lon=center[0]+cx/(111320*Math.cos(center[1]*Math.PI/180))
 $('roadview').href='https://map.kakao.com/link/roadview/'+lat.toFixed(7)+','+lon.toFixed(7)
}
$('mini').onclick=e=>{
 const r=$('mini').getBoundingClientRect(),x=cx+((e.clientX-r.left)/r.width-.5)*MR*2,z=cz+((e.clientY-r.top)/r.height-.5)*MR*2
 for(const q of [0,3,6,10,16,24])for(let j=0;j<12;j++){const a=x+q*Math.cos(j*.5236),b=z+q*Math.sin(j*.5236);if(free(a,b)){cx=a;cz=b;goal=null;marker.visible=false;dirty=true;return}}
}
function hint(){
 $('hint').innerHTML=touch?'<b>왼쪽 원</b>으로 걷고, 화면을 끌어 둘러보세요':'<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> 걷기　<kbd>←</kbd><kbd>→</kbd> 돌아보기　<kbd>Shift</kbd> 달리기　두 손가락으로 밀면 둘러보기　바닥 <b>클릭</b>하면 그곳까지'
 $('hint').hidden=false;hint.left=3.5
}
// 터치 조이스틱
const stick={x:0,y:0,id:null}
$('stick').onpointerdown=e=>{stick.id=e.pointerId;$('stick').setPointerCapture(e.pointerId);goal=null}
$('stick').onpointermove=e=>{
 if(e.pointerId!==stick.id)return
 const r=$('stick').getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2),l=Math.max(1,Math.hypot(x,y))
 stick.x=x/l;stick.y=y/l;$('knob').style.transform=`translate(${stick.x*34}px,${stick.y*34}px)`
}
$('stick').onpointerup=$('stick').onpointercancel=()=>{stick.id=null;stick.x=stick.y=0;$('knob').style.transform=''}

let previous=0,speedX=0,speedZ=0
function frame(t){
 const dt=Math.min(.08,(t-previous)/1000);previous=t
 if(glide){
 glide.t=Math.min(1,glide.t+dt/.75);const k=smooth(glide.t),{now,next}=glide,mix=q=>lerp(now[q],next[q],k)
 cx=mix('cx');cy=mix('cy');cz=mix('cz');angle=mix('angle');pitch=mix('pitch');zoom=Math.exp(lerp(Math.log(now.zoom),Math.log(next.zoom),k));dirty=true
 if(glide.t===1)glide=null
 }
 if(turn){angle+=dt*.17;dirty=true}
 const down=(...a)=>a.some(k=>keys.has(k))?1:0
 if(walking){
 const fast=down('ShiftLeft','ShiftRight')?11:4.6
 const x=down('KeyD')-down('KeyA')+stick.x,z=down('KeyW','ArrowUp')-down('KeyS','ArrowDown')-stick.y,spin=down('ArrowLeft','KeyQ')-down('ArrowRight','KeyE'),l=Math.max(1,Math.hypot(x,z))
 if(spin){angle+=spin*dt*1.7;dirty=true}
 const ease=1-Math.exp(-dt*9);speedX+=(x/l*fast-speedX)*ease;speedZ+=(z/l*fast-speedZ)*ease
 if(x||z){goal=null;marker.visible=false;if(hint.left>0&&(hint.left-=dt)<=0)$('hint').hidden=true}
 if(Math.hypot(speedX,speedZ)>.05)move(speedX*dt,speedZ*dt)
 if(goal){
 const dx=goal[0]-cx,dz=goal[1]-cz,d=Math.hypot(dx,dz),s=Math.min(d,dt*Math.max(5,Math.min(16,d*.9)))
 const was=[cx,cz];if(d>.3)slide(cx+dx/d*s,cz+dz/d*s)
 if(d<=.3||Math.hypot(cx-was[0],cz-was[1])<s*.15){goal=null;marker.visible=false;dirty=true}
 }
 if(!goal&&Math.hypot(speedX,speedZ)<.05&&Math.hypot(cx-probe.position.x,cz-probe.position.z)>34){
  sampleStreet(cx,stepHeight(cx,cz)+2.8,cz);dirty=true
 }
 }else if(keys.size){
 const x=down('ArrowRight','KeyD')-down('ArrowLeft','KeyA'),z=down('ArrowDown','KeyS')-down('ArrowUp','KeyW'),r=down('KeyE')-down('KeyQ'),q=down('Equal','NumpadAdd')-down('Minus','NumpadSubtract')
 if(x||z||r||q){glide=null;const f=span*dt*1.1;cx=clamp(cx+f*(x*Math.cos(angle)+z*Math.sin(angle)),-half,half);cz=clamp(cz+f*(-x*Math.sin(angle)+z*Math.cos(angle)),-half,half);angle+=r*dt*1.4;zoom=clamp(zoom*Math.exp(q*dt*1.6),.6,55);dirty=true}
 }
 if(dirty)draw()
 requestAnimationFrame(frame)
}
R.shadowMap.needsUpdate=true
// 주소: #학교, #학교/walk, #학교/library, #학교/b건물번호
view(false);choose(-1)
const route=location.hash.split('/')[1]||''
if(/^b[0-9]+$/.test(route)){const i=+route.slice(1);if(targets[i]){choose(i);walk()}}
if(route==='walk')walk()
if(route==='library'){choose(targets.findIndex(b=>b.library));walk()}
draw();frame.live=true;requestAnimationFrame(t=>{previous=t;frame(t)})
