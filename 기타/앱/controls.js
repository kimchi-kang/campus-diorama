// 카메라, 조작, 화면 표시. 지도에서 땅까지 높이 하나로 이어진다: 끝까지 확대하면 걷기, 걷다가 축소하면 하늘.
const $=id=>document.getElementById(id)
const FOV=26,TAN=Math.tan(FOV*Math.PI/360)
const bird=new T.PerspectiveCamera(FOV,1,1,S*14),eye=new T.PerspectiveCamera(66,1,.12,S*3)
let camera=bird,angle=.28,pitch=.86,zoom=1,cx=0,cz=0,cy=level(0,0),walking=false,turn=false,selection=-1,dirty=true
let glide=null,goal=null,span=S
// transit: 하늘과 땅 사이를 오르내리는 짧은 이동, zooming: 부드러운 확대, coast: 손을 뗀 뒤의 관성, drift: 휠로 걸을 남은 거리
let transit=null,zooming=null,coast=null,drift=0,push=0,pushAt=0,quietUntil=0
const ZMIN=.8,ZMAX=26,swoop=new T.PerspectiveCamera(FOV,1,.12,S*20)
const center=D.center,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(pointer:coarse)').matches
$('real').href='https://www.google.com/maps/@'+center[1]+','+center[0]+',17z'
let noticeTimer
function message(s,stay){clearTimeout(noticeTimer);$('notice').hidden=!s;$('notice').textContent=s;if(s&&!stay)noticeTimer=setTimeout(()=>$('notice').hidden=true,5200)}

function resize(){
 R.setSize(innerWidth,innerHeight)
 for(const c of [eye,bird,swoop]){c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix()}
 dirty=true
}
window.onresize=resize;resize()
function fit(){
 const a=Math.sin(angle),b=Math.cos(angle)
 let radius=S*.3
 for(const [x,z] of D.edge)radius=Math.max(radius,Math.abs(x*b-z*a)*innerHeight/innerWidth*1.12,Math.abs((x*a+z*b)*Math.sin(pitch)-(level(x,z)-level(0,0))*Math.cos(pitch))*1.3)
 return radius
}
function place(){
 if(walking){
 camera=eye;eye.position.set(cx,stepHeight(cx,cz)+1.68,cz)
 eye.rotation.set(pitch,angle,0,'YXZ');eye.updateMatrixWorld()
 }else{
 camera=bird;span=fit()/zoom
 const far=span/TAN
 bird.position.set(cx+far*Math.sin(angle)*Math.cos(pitch),cy+far*Math.sin(pitch),cz+far*Math.cos(angle)*Math.cos(pitch))
 bird.rotation.set(-pitch,angle,0,'YXZ');bird.near=Math.max(1,far*.12);bird.far=far+S*3;bird.updateProjectionMatrix();bird.updateMatrixWorld()
 }
}
let lastSun=null
function draw(){
 if(walking&&Math.hypot(sun.target.position.x-cx,sun.target.position.z-cz)>45)updateSun(true)
 useTiles(walking||zoom>2.2)
 place();if(walking)moveGrass(cx,cz)
 else{
  const moving=frame.live&&(transit||glide||zooming||coast||fingers.size||Math.hypot(...lag.orbit)>.2||Math.hypot(...lag.pan)>.2)
  if(!moving){
   const want=zoom>2.2?Math.min(S*.72,Math.max(90,span*1.7)):S*.72
   if(!lastSun||Math.abs(want-lastSun.size)/lastSun.size>.3||(want<S*.65&&Math.hypot(cx-lastSun.x,cz-lastSun.z)>want*.28))updateSun(false,want)
  }
 }
 if(transit){
 // 출발 자리의 카메라에서 도착 자리의 카메라로 곡선을 그리며 옮겨 간다.
 const k=smooth(transit.t),to=camera;swoop.position.lerpVectors(transit.p,to.position,k);swoop.quaternion.slerpQuaternions(transit.q,to.quaternion,k)
 swoop.fov=lerp(transit.fov,to.fov,k);swoop.near=clamp((swoop.position.y-level(cx,cz))*.1,.12,60);swoop.updateProjectionMatrix();swoop.updateMatrixWorld();camera=swoop
 }
 if(scene.fog)scene.fog.density=.0016*(transit?transit.t**4:1)
 R.render(scene,camera);dirty=false;overlay()
}
// 지금 화면의 카메라를 기억한다. 검사 스크립트와 움직임 줄이기 설정에서는 바로 옮긴다.
function snap(){if(calm||!frame.live)return null;place();const c=transit?swoop:camera;return {p:c.position.clone(),q:c.quaternion.clone(),fov:c.fov,t:0}}
function rotate(v){turn=v;$('spin').setAttribute('aria-pressed',!!v)}
function updateSun(w,customSize){
 const size=w?72:(customSize||S*.72)
 const tight=w||size<S*.65
 sun.target.position.set(tight?cx:0,tight?level(cx,cz):0,tight?cz:0)
 scene.add(sun.target)
 sun.position.set(-S,S*1.45,S*.64).add(sun.target.position)
 Object.assign(sun.shadow.camera,{left:-size,right:size,top:size,bottom:-size})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.normalBias=w?.025:lerp(.035,.14,clamp((size-85)/420,0,1))
 lastSun={x:sun.target.position.x,z:sun.target.position.z,size}
 R.shadowMap.needsUpdate=true
}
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
 pavement.visible=true;pavement.walkOnly.visible=w;for(const m of land.beyond)m.visible=w;if(pavement.curbs)pavement.curbs.castShadow=w;lawn.visible=!w;meadow.mesh.visible=w;scene.background=w?sky:null;scene.environment=daylight
 // 하늘빛은 환경맵이 맡고, 반구광은 그늘을 조금 밝히는 정도만 쓴다.
 ambient.intensity=w?.42:.62;sun.intensity=w?3.5:3.1
 R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=w?1.02:1.12
 updateSun(w);useTiles(w)
 rotate(false);walking=w;still();transit=zooming=coast=null;drift=0;$('tip').hidden=true;document.body.classList.toggle('walk',w)
 scene.fog=w?new T.FogExp2(0xc6d3da,.0016):null
 hint(w)
 outline(w?-1:selection);dirty=true
}
// 부드럽게 옮겨 가는 카메라. 검사 스크립트나 움직임 줄이기 설정에서는 바로 옮긴다.
function fly(next){
 zooming=coast=null;still()
 const now={cx,cy,cz,angle,pitch,zoom}
 next={...now,...next}
 const wrap=v=>Math.atan2(Math.sin(v),Math.cos(v));next.angle=now.angle+wrap(next.angle-now.angle)
 if(calm||!frame.live){({cx,cy,cz,angle,pitch,zoom}=next);dirty=true;return}
 glide={now,next,t:0}
}
function choose(i,quick=true){
 const was=walking;view(false);selection=i;places.value=i;$('card').hidden=i<0;document.body.classList.toggle('picked',i>=0);outline(i)
 const go=was||quick===true?q=>{({cx=cx,cy=cy,cz=cz,angle=angle,pitch=pitch,zoom=zoom}=q);dirty=true}:fly
 if(i<0){go({cx:0,cz:0,cy:level(0,0),angle:.28,pitch:.86,zoom:1});return}
 const b=targets[i]
 go({cx:b.x,cz:b.z,cy:(b.top+level(b.x,b.z)+(b.maxFloor?3.85*(b.maxFloor-b.floors):0))/2,
 angle:Math.atan2(b.entry[0]-b.door[0],b.entry[1]-b.door[1]),pitch:.5,zoom:clamp(S/(b.scale*1.6+45+(b.maxFloor||0)*2.7),2,22)})
 $('meta').textContent=b.title+(b.floors?' · '+(b.maxFloor>b.floors?b.floors+'–'+b.maxFloor:b.floors)+'층'+(b.n&&b.floors===b.n&&b.maxFloor===b.floors?' (지도)':' (추정)'):'')
 recordInfo(i)
}
const primary=targets.findIndex(b=>b.hq)
function walk(){
 if(walking){choose(selection);return}
 const from=snap()
 if(selection<0){const near=nearest(cx,cz,zoom>1.6?90:0);choose(near<0?Math.max(0,primary):near)}
 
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
 touchDown(from)
 $('meta').textContent=b.title+(b.known?' · 지도 출입구':'')
 recordInfo(selection)
}
function touchDown(from){
 view(true)
 sampleStreet(cx,stepHeight(cx,cz)+2.8,cz)
 glassMaterial.envMap=reflection.texture;glassMaterial.reflectivity=.21;glassMaterial.needsUpdate=true
 R.shadowMap.needsUpdate=true;transit=from;quietUntil=performance.now()+1300
}
function clearSpot(x,z){for(const q of [0,3,6,10,16,24])for(let j=0;j<12;j++){const a=x+q*Math.cos(j*.5236),b=z+q*Math.sin(j*.5236);if(free(a,b))return [a,b]}}
// 고른 자리에 내려앉는다.
function dropAt(x,z){
 const spot=clearSpot(x,z);if(!spot){message('캠퍼스 안쪽의 빈 땅을 골라 주세요');return}
 const from=snap();
 unpick();[cx,cz]=spot;cy=level(cx,cz);pitch=.05;touchDown(from)
}
// 걷던 자리 위로 떠오른다.
function up(z=9){
 if(!walking)return
 const from=snap();unpick();pitch=.6;zoom=z;cy=level(cx,cz);view(false);transit=from;quietUntil=performance.now()+1100
}
function descend(){if(walking)return;if(selection>=0||zoom<2)walk();else dropAt(cx,cz)}
function unpick(){selection=-1;places.value=-1;$('card').hidden=true;document.body.classList.remove('picked');outline(-1)}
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
 ringMesh=new T.Mesh(g,new T.MeshBasicMaterial({color:0xd91f5e,side:T.DoubleSide,toneMapped:false}));model.add(ringMesh)
}
const marker=new T.Mesh(new T.RingGeometry(.34,.5,36).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xd91f5e,transparent:true,opacity:.95,toneMapped:false}));marker.visible=false;scene.add(marker)

// 이동 판정. 벽에 비스듬히 부딪히면 벽을 따라 미끄러진다.
// 보행 중에는 현재 칸에 걸친 윤곽만 검사한다. 열린 통로와 안뜰은 그대로 대조한다.
const walkBoundary=boundaryRows(D.edge)
const nearbyWall=campusSpec.spatial(solid,q=>{
 const x=q[2].map(p=>p[0]),z=q[2].map(p=>p[1])
 return [Math.min(...x),Math.min(...z),Math.max(...x),Math.max(...z)]
})
function free(a,b){return walkBoundary(a,b)&&!fixedObstacle(a,b)&&!nearbyWall(a,b,q=>inside(q[2],a,b)&&!q[3].some(h=>inside(h,a,b))&&!passages[D.buildings.indexOf(q)]?.some(h=>inside(h,a,b)))&&!blueprint.posts?.some(q=>Math.hypot(q[0]-a,q[1]-b)<q[2])}
function slide(a,b){
 if(free(a,b)){cx=a;cz=b}else if(free(a,cz))cx=a;else if(free(cx,b))cz=b;else return false
 dirty=true;return true
}
function move(x,z){return slide(cx+x*Math.cos(angle)-z*Math.sin(angle),cz-x*Math.sin(angle)-z*Math.cos(angle))}
// 화면 가운데가 캠퍼스를 벗어나 허공만 보이는 일이 없게 한다.
function keep(){
 if(inside(D.edge,cx,cz))return
 let best=Infinity,x=cx,z=cz;const e=D.edge
 e.forEach(([a,b],i)=>{const [c,d]=e[(i+1)%e.length],u=c-a,v=d-b,t=clamp(((cx-a)*u+(cz-b)*v)/(u*u+v*v||1),0,1),q=Math.hypot(a+u*t-cx,b+v*t-cz);if(q<best){best=q;x=a+u*t;z=b+v*t}})
 const slack=Math.min(span*.3,60);if(best>slack){cx=x+(cx-x)/best*slack;cz=z+(cz-z)/best*slack}
}
function zoomAt(z,at){
 const before=at&&groundUnder(at),was=zoom;zoom=clamp(z,ZMIN,ZMAX)
 if(before&&was!==zoom){place();const after=groundUnder(at);if(after){cx=clamp(cx+before.x-after.x,-half,half);cz=clamp(cz+before.z-after.z,-half,half);keep()}}
 dirty=true
}
// f배 확대한다. 가장 가까운 데서 더 밀면 땅에 내려가고, 걷다가 당기면 하늘로 올라간다.
function magnify(f,at,soft){
 const now=performance.now();if(now<quietUntil)return
 if(now-pushAt>500)push=0;pushAt=now
 const step=Math.log(f)
 if(walking){
 goal=null;marker.visible=false
 if(step>0){push=0;drift=Math.min(14,drift+step*(soft?11:4))}else if((push-=step)>(soft?.3:.5)){push=0;up()}
 dirty=true;return
 }
 glide=coast=null
 const base=zooming?zooming.z:zoom,want=base*f
 if(want>ZMAX&&step>0){push+=Math.log(want/ZMAX);if(push>(soft?.3:.6)){push=0;zooming=null;const p=at&&groundUnder(at)||{x:cx,z:cz}
 // 가장자리 바깥이면 캠퍼스 안쪽으로 당겨서 내려앉는다.
 for(let q=0;q<=1;q+=.02){const x=lerp(p.x,0,q),z=lerp(p.z,0,q);if(inside(D.edge,x,z)&&clearSpot(x,z)){dropAt(x,z);break}}return}}
 if(soft&&!calm)zooming={z:clamp(want,ZMIN,ZMAX),at:at&&{clientX:at.clientX,clientY:at.clientY}};else{zooming=null;zoomAt(want,at)}
}
const ray=new T.Raycaster(),flat=new T.Plane(new T.Vector3(0,1,0),0)
const aim=e=>ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},camera)
function groundUnder(e){aim(e);flat.constant=-cy;return ray.ray.intersectPlane(flat,new T.Vector3())}
function hitBuilding(e){aim(e);const hit=ray.intersectObjects(pickables)[0];return hit?hit.object.userData.idx:-1}

// 손짓은 전자기학 3D 실험실(OrbitControls)과 같다.
// 마우스: 왼쪽 끌기 = 돌리기, 오른쪽 끌기(또는 Shift·Ctrl·Cmd + 끌기) = 옮기기, 가운데 버튼 끌기 = 확대
// 터치: 한 손가락 = 돌리기, 두 손가락 벌리기 = 확대, 두 손가락 함께 끌기 = 돌리기
// 끈 양은 lag에 쌓고 프레임마다 5%씩(60fps 기준) 옮겨 부드럽게 따라오게 한다. 걷기에서는 둘러보기다.
const DAMP=.05,WHEEL_TURN=.5,STEP=.95,lag={orbit:[0,0],pan:[0,0]}
function settle(dt){
 const k=calm?1:1-(1-DAMP)**(dt*60)
 for(const [kind,act] of [['orbit',orbit],['pan',pan]]){const q=lag[kind];if(!q[0]&&!q[1])continue
  if(Math.hypot(...q)<.15){act(...q);q[0]=q[1]=0}else{act(q[0]*k,q[1]*k);q[0]*=1-k;q[1]*=1-k}}
}
const still=()=>{for(const q of Object.values(lag))q[0]=q[1]=0}
const fingers=new Map()
// 세 손가락으로 쓸기: 보는 방향은 그대로 두고 옆으로 옮겨 간다.
// 맥 트랙패드의 세 손가락 드래그는 왼쪽 버튼 끌기로 들어오므로, 트랙패드를 쓰는 중이면 왼쪽 끌기를 이동으로 본다.
let triple=false,onPad=false;try{onPad=localStorage.getItem('campus-pad')==='1'}catch{}
const sweeping=e=>e.pointerType==='mouse'&&e.buttons===1&&!e.shiftKey&&(device==='pad'||device==='auto'&&onPad)
const middle=()=>{const q=[...fingers.values()];return {clientX:q.reduce((a,e)=>a+e.clientX,0)/q.length,clientY:q.reduce((a,e)=>a+e.clientY,0)/q.length}}
function sweep(dx,dy){
 goal=null;marker.visible=false
 if(!walking){glide=null;const q=lag.pan;q[0]+=dx;q[1]+=dy;dirty=true;return}
 const n=Math.ceil(Math.hypot(dx,dy)/12)||1;for(let i=0;i<n;i++)move(-dx*.02/n,dy*.02/n)
}
let start,moved=false,pinch=null,trail=null,tapped=null,tagged=-1 // tagged: 누른 이름표의 건물. 이름표 위에서도 지도를 끌 수 있다.
const shifting=e=>e.buttons===2||e.shiftKey||e.ctrlKey||e.metaKey
const span2=()=>{const [a,b]=[...fingers.values()];return {d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2}}
el.tabIndex=-1
el.onpointerdown=e=>{
 tagged=-1
 el.focus({preventScroll:true});rotate(false);glide=zooming=coast=trail=null;drift=0;$('tip').hidden=true
 // 조이스틱으로 잡힌 손가락도 세 손가락 쓸기에 넣는다
 if(stick.id!==null&&!stick.moved&&fingers.size===1&&e.pointerType!=='mouse'){const q=stick.from;stickEnd();fingers.set(q.pointerId,q)}
 // 걷기에서 화면 왼쪽 아래를 누른 손가락은 그 자리를 중심으로 한 조이스틱이 된다.
 if(walking&&e.pointerType!=='mouse'&&stick.id===null&&fingers.size<2&&e.clientX<innerWidth*.45&&e.clientY>innerHeight*.35){stick.id=e.pointerId;stick.from=e;stick.moved=false;el.setPointerCapture(e.pointerId);stickHome(e.clientX,e.clientY);return}
 fingers.set(e.pointerId,e);el.setPointerCapture(e.pointerId);if(fingers.size===1){start=e;moved=false}pinch=fingers.size===2&&!triple?span2():null;if(fingers.size===3)triple=true
}
el.onpointermove=e=>{
 if(e.pointerId===stick.id){steer(e);return}
 const last=fingers.get(e.pointerId)
 if(!last){if(e.pointerType==='mouse')hover(e);return}
 const from=triple&&middle()
 fingers.set(e.pointerId,e)
 if(triple){moved=true;trail=null;if(fingers.size===3){const to=middle();sweep(to.clientX-from.clientX,to.clientY-from.clientY)}return}
 if(!moved&&Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)>5){moved=true;document.body.classList.add('drag');if(!walking)$('hint').hidden=true}
 if(fingers.size===2){
 const now=span2()
 if(pinch){magnify(now.d/pinch.d,now);if(!walking&&!transit)orbit(now.clientX-pinch.clientX,now.clientY-pinch.clientY)}
 pinch=now;moved=true;trail=null;return
 }
 if(!moved)return
 const dx=e.clientX-last.clientX,dy=e.clientY-last.clientY
 if(sweeping(e)){trail=null;sweep(dx,dy);return}
 if(!walking){
 if(e.buttons===4){if(dy)magnify(dy<0?1/STEP:STEP)}else{const q=lag[shifting(e)?'pan':'orbit'];q[0]+=dx;q[1]+=dy}
 glide=null;dirty=true;return
 }
 const kind='look'
 steerView(kind,dx,dy)
 const dt=Math.max(4,e.timeStamp-last.timeStamp),f=trail&&trail.kind===kind?.6:1
 trail={kind,x:lerp(trail?.x||0,dx/dt*1000,f),y:lerp(trail?.y||0,dy/dt*1000,f),t:performance.now()}
}
function steerView(kind,dx,dy){
 look(dx*.0042,dy*.0036)
}
const release=e=>{
 fingers.delete(e.pointerId);pinch=null;if(!fingers.size)triple=false;if(!fingers.size)document.body.classList.remove('drag')
 if(!calm&&trail&&performance.now()-trail.t<60&&Math.hypot(trail.x,trail.y)>90)coast=trail
 trail=null
}
el.oncontextmenu=e=>e.preventDefault()
el.onpointercancel=e=>{if(e.pointerId===stick.id)stickEnd();else{release(e);coast=null}}
el.onpointerup=e=>{
 if(e.pointerId===stick.id){const tap=!stick.moved;stickEnd();if(tap)strollTo(e);return}
 release(e);if(moved||e.button===2||transit)return
 if(walking){strollTo(e);return}
 const i=tagged>=0?tagged:hitBuilding(e),p=groundUnder(e);tapped={i,p,t:performance.now()}
 if(i>=0){if(i!==selection)choose(i,false)}else if(selection>=0){unpick();dirty=true}
}
// 바닥을 누르면 그 자리로, 건물을 누르면 그 벽 앞까지 걸어간다.
function strollTo(e){
 aim(e);const ground=ray.intersectObject(lawn)[0],wall=ray.intersectObjects(pickables)[0],hit=wall&&(!ground||wall.distance<ground.distance)?wall:ground
 if(!hit||hit.distance>160)return
 const l=Math.max(.01,Math.hypot(cx-hit.point.x,cz-hit.point.z))
 for(const back of hit===wall?[2.5,4,7,11]:[0,1.5,3]){
 const x=hit.point.x+(cx-hit.point.x)/l*back,z=hit.point.z+(cz-hit.point.z)/l*back
 if(back<l&&free(x,z)){goal=[x,z];showMarker(x,z,1);return}
 }
}
function showMarker(x,z,size){marker.position.set(x,level(x,z)+.16,z);marker.scale.setScalar(size);marker.material.depthTest=size===1;marker.renderOrder=size===1?0:9;marker.visible=true;dirty=true}
// 두 번 누르면 처음 누른 자리에 내려앉는다. 건물이면 그 정문 앞이다.
el.ondblclick=()=>{
 if(walking||transit||!tapped||performance.now()-tapped.t>900)return
 if(tapped.i>=0){if(selection!==tapped.i)choose(tapped.i);walk()}else if(tapped.p)dropAt(tapped.p.x,tapped.p.z)
}
// 트랙패드와 마우스 휠을 구분한다. 한 동작(관성 포함)이 끝날 때까지 판단을 바꾸지 않는다.
let padUntil=0,padKind=false
// 자동 판별이 맞지 않는 기기를 위해 조작법 창에서 직접 고를 수 있다: auto, pad, mouse
let device='auto';try{device=localStorage.getItem('campus-device')||'auto'}catch{}
// 맥은 휠 첫 칸을 아주 작은 값으로 보내므로 한 칸의 최소 크기를 보장한다.
function notch(e){const d=(e.deltaY||e.deltaX)*(e.deltaMode===1?33:e.deltaMode===2?120:1);return Math.sign(d)*clamp(Math.abs(d),45,130)}
// 거의 가로나 세로로 민 손짓에서는 다른 축의 떨림을 버린다.
function straight(x,y){return Math.abs(x)>Math.abs(y)*2.2?[x,0]:Math.abs(y)>Math.abs(x)*2.2?[0,y]:[x,y]}
function isPad(e){
 if(device!=='auto')return device==='pad'
 // 시뮬처럼 픽셀 단위 밀기는 회전이 기본이고, 마우스 휠이 분명할 때만 확대로 본다.
 // 화면 배율이 100%가 아니거나 사파리면 트랙패드 값도 소수라서, 소수라는 이유로 휠로 보면 안 된다.
 const now=performance.now(),line=e.deltaMode!==0,dy=e.deltaY,wd=e.wheelDeltaY,tick=dy/4.000244140625
 const wheel=line||e.deltaX===0&&!(Number.isInteger(dy)&&wd===-3*dy)&&(wd!==0&&wd%120===0||!Number.isInteger(dy)&&Math.abs(tick-Math.round(tick))<1e-6)
 if(now>padUntil)padKind=!wheel
 else if(!line&&e.deltaX!==0&&!e.shiftKey)padKind=true
 padUntil=now+220;return padKind
}
// 돌리기. 전자기학 3D 실험실과 같은 수치다: 화면 높이만큼 끌면 한 바퀴, 화면 가운데가 축이다.
const TURN=()=>2*Math.PI/innerHeight
function orbit(dx,dy){glide=null;angle-=dx*TURN();pitch=clamp(pitch+dy*TURN(),.12,1.57079);dirty=true}
function pan(dx,dy){
 glide=null;const f=2*span/innerHeight,s=dy/Math.max(.35,Math.sin(pitch))
 cx=clamp(cx-f*(dx*Math.cos(angle)+s*Math.sin(angle)),-half,half);cz=clamp(cz+f*(dx*Math.sin(angle)-s*Math.cos(angle)),-half,half);keep();dirty=true
}
function look(dx,dy){angle+=dx;pitch=clamp(pitch+dy,-1.45,1.45);dirty=true}
// 두 손가락 밀기: 하늘에서는 돌리기, 걷기에서는 둘러보기. 오므리기·벌리기: 확대, 걷기는 앞뒤로 이동.
addEventListener('wheel',e=>{
 const pinching=e.ctrlKey||e.metaKey
 if(e.target.closest?.('.panel,#help,#home')){if(pinching)e.preventDefault();return}
 e.preventDefault();rotate(false);coast=null;$('tip').hidden=true;if(!walking)$('hint').hidden=true
 if(performance.now()<quietUntil){quietUntil=Math.max(quietUntil,Math.min(performance.now()+160,quietUntil+160));return}
 if(pinching){
 const d=e.deltaY
 if(d)magnify(d<0?1/STEP:STEP,e)
 return
 }
 const pad=isPad(e);if(pad!==onPad){onPad=pad;try{localStorage.setItem('campus-pad',pad?'1':'0')}catch{}}
 if(!pad){magnify(Math.exp(-notch(e)*.0028),e,true);return}
 if(walking){const [x,y]=straight(e.deltaX,e.deltaY);look(-x*WHEEL_TURN*TURN(),-y*WHEEL_TURN*TURN());return}
 if(e.altKey||e.shiftKey)pan(-e.deltaX,-e.deltaY)
 else orbit(-e.deltaX*WHEEL_TURN,-e.deltaY*WHEEL_TURN)
 let told=true;try{told=localStorage.getItem('campus-told');localStorage.setItem('campus-told','1')}catch{}
 if(!told)message('두 손가락으로 밀면 회전, 벌리면 확대, 세 손가락으로 쓸면 이동합니다')
},{passive:false})
// Safari는 벌리기를 따로 알려 준다.
let twist=null
addEventListener('gesturestart',e=>{e.preventDefault();twist=e.scale},{passive:false})
addEventListener('gesturechange',e=>{
 e.preventDefault();if(!twist||fingers.size)return
 const s=e.scale/twist;twist=e.scale;magnify(s,e)
},{passive:false})
addEventListener('gestureend',e=>{e.preventDefault();twist=null},{passive:false})
let hoverTimer=0
function hover(e){
 const now=performance.now();if(now-hoverTimer<(walking?130:70))return;hoverTimer=now
 const i=hitBuilding(e),tip=$('tip');el.style.cursor=i>=0?'pointer':'';tip.hidden=i<0
 if(i>=0){tip.textContent=targets[i].title;tip.style.transform=`translate(${Math.min(innerWidth-220,e.clientX+14)}px,${e.clientY+16}px)`}
}
el.onpointerleave=()=>$('tip').hidden=true

// 키보드
const keys=new Set()
const typing=()=>/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName)
window.onkeydown=e=>{
 if(typing())return
 if(e.key==='Escape'){if(!$('help').hidden)$('help').hidden=true;else if(walking)up();else if(selection>=0)choose(-1,false)}
 if(e.key==='/'){e.preventDefault();$('find').focus()}
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(document.activeElement===$('track')&&e.code.startsWith('Arrow'))return
 if(e.code==='Space'){if(document.activeElement?.tagName==='BUTTON')return;e.preventDefault();if(!e.repeat&&!transit)walking?up():descend();return}
 if(e.code.startsWith('Arrow'))e.preventDefault()
 if(!walking)$('hint').hidden=true
 keys.add(e.code)
}
window.onkeyup=e=>keys.delete(e.code)
window.onblur=()=>keys.clear()

// 화면 버튼
const overview=q=>{unpick();const next={cx:0,cz:0,cy:level(0,0),zoom:1,...q};if(walking){const from=snap();({cx,cy,cz,zoom,pitch,angle}={angle,...next});view(false);transit=from}else fly(next)}
$('street').onclick=descend
$('all').onclick=()=>overview({pitch:.86})
$('plan').onclick=()=>overview({pitch:1.57079,angle:0})
$('near').onclick=()=>{if(walking){up(8);return}const b=targets[selection>=0?selection:Math.max(0,primary)],far=zoom<2;fly({zoom:8,pitch:.55,...(far?{cx:b.x,cz:b.z}:{}),cy:level(far?b.x:cx,far?b.z:cz)})}
$('rise').onclick=()=>up()
$('spin').onclick=()=>{if(walking)up(3);rotate(!turn)}

$('north').onclick=()=>{if(!walking){fly({angle:0});return}angle=0;dirty=true}

// 높이 막대. 1은 지도, 0은 걷기이고 그 사이는 확대 정도다.
const LOW=.16,TOP=.82,RATIO=Math.log(ZMAX/ZMIN)
const heightNow=()=>walking?0:pitch>1.5&&zoom<1.4?1:LOW+(TOP-LOW)*(1-Math.log(zoom/ZMIN)/RATIO)
const railY=v=>`calc(20px + (100% - 40px)*${(1-v).toFixed(4)})`
for(const [id,v] of [['plan',1],['all',LOW+(TOP-LOW)*(1-Math.log(1/ZMIN)/RATIO)],['near',LOW+(TOP-LOW)*(1-Math.log(8/ZMIN)/RATIO)],['street',0]]){$(id).style.top=railY(v);$(id).dataset.v=v}
let sliding=null
function setHeight(v){
 v=clamp(v,0,1);glide=zooming=coast=null;still()
 if(walking){if(v<.1)return;up(ZMAX);transit=null}
 const t=clamp((v-LOW)/(TOP-LOW),0,1);zoom=ZMIN*Math.exp((1-t)*RATIO);pitch=v>.9?1.57079:lerp(.42,.86,t);if(v>.9)zoom=1
 dirty=true
}
const railValue=e=>{const b=$('track').getBoundingClientRect();return 1-(e.clientY-b.top-20)/(b.height-40)}
$('track').onpointerdown=e=>{sliding={y:e.clientY,on:false}}
addEventListener('pointermove',e=>{
 if(!sliding)return
 if(!sliding.on&&Math.abs(e.clientY-sliding.y)<5)return
 if(!sliding.on){sliding.on=true;$('track').setPointerCapture(e.pointerId);$('hint').hidden=true}
 sliding.v=clamp(railValue(e),0,1);if(sliding.v>=.1||!walking)setHeight(Math.max(sliding.v,.1));dirty=true
})
addEventListener('pointerup',()=>{if(!sliding)return;const q=sliding;sliding=null;if(q.on){slidAt=performance.now();if(q.v<.1&&!walking)selection>=0?walk():dropAt(cx,cz);dirty=true}})
addEventListener('pointercancel',()=>sliding=null)
let slidAt=0
$('track').addEventListener('click',e=>{if(performance.now()-slidAt<80)e.stopPropagation()},true)
$('track').onkeydown=e=>{
 const d=e.key==='ArrowUp'?1:e.key==='ArrowDown'?-1:0;if(!d)return
 e.preventDefault();const v=heightNow()+d*.06;if(d<0&&v<LOW-.01)descend();else if(walking)up();else setHeight(v)
}

// 사람을 끌어다 지도에 놓으면 그 자리에서 걷기 시작한다.
let carry=null
$('person').onpointerdown=e=>{carry={x:e.clientX,y:e.clientY,on:false};$('person').setPointerCapture(e.pointerId)}
$('person').onpointermove=e=>{
 if(!carry)return
 if(!carry.on&&Math.hypot(e.clientX-carry.x,e.clientY-carry.y)<6)return
 carry.on=true;$('hint').hidden=true;$('ghost').removeAttribute('hidden');$('ghost').style.transform=`translate(${e.clientX}px,${e.clientY}px)`
 aim(e);const p=ray.intersectObject(lawn)[0]?.point;carry.p=p&&inside(D.edge,p.x,p.z)?p:null;if(carry.p)showMarker(p.x,p.z,Math.max(3,span*.07));else{marker.visible=false;dirty=true}
}
$('person').onpointerup=()=>{const c=carry;carry=null;$('ghost').setAttribute('hidden','');marker.visible=false;dirty=true;if(c?.on){carried=performance.now();if(c.p)dropAt(c.p.x,c.p.z);else message('캠퍼스 땅 위에 내려놓아 주세요')}}
$('person').onpointercancel=()=>{carry=null;$('ghost').setAttribute('hidden','');marker.visible=false;dirty=true}
let carried=0
$('person').onclick=()=>{if(performance.now()-carried>80)descend()}
$('goWalk').onclick=()=>walk()
$('closeCard').onclick=()=>choose(-1,false)
$('names').onclick=()=>{namesOn=!namesOn;$('names').setAttribute('aria-pressed',namesOn);dirty=true}
$('helpOpen').onclick=()=>{$('help').hidden=false;$('helpClose').focus()}
document.querySelectorAll('#device button').forEach(b=>{
 const show=()=>document.querySelectorAll('#device button').forEach(q=>q.setAttribute('aria-pressed',q.value===device))
 b.onclick=()=>{device=b.value;padUntil=0;try{localStorage.setItem('campus-device',device)}catch{}show()};show()
})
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
 if(namesOn&&!walking&&!turn&&!transit){
 const used=[],blocks=['bar','looks','rail'].map(id=>$(id).getBoundingClientRect()),limit=innerWidth<720?7+zoom*2:12+zoom*5
 for(const i of ranked){
 if(i===selection)continue
 if(n>=Math.min(46,limit))break
 const t=targets[i];spot.set(t.x,t.top+3,t.z).project(bird)
 const x=(spot.x+1)/2*innerWidth,y=(1-spot.y)/2*innerHeight,text=t.title.replace(/\s*\(0?(\d+)\)/,' $1'),w=text.length*11.5+18
 if(x<w/2+8||x>innerWidth-w/2-8||y<40||y>innerHeight-40||blocks.some(q=>x+w/2>q.left-6&&x-w/2<q.right+6&&y>q.top-6&&y-38<q.bottom+6))continue
 if(used.some(q=>Math.abs(q[0]-x)<(q[2]+w)/2+4&&Math.abs(q[1]-y)<27))continue
 used.push([x,y,w])
 let tag=tags[n];if(!tag){tag=document.createElement('button');tag.tabIndex=-1;tag.onpointerdown=e=>{e.preventDefault();el.onpointerdown(e);tagged=+e.currentTarget.dataset.i};$('labels').append(tag);tags.push(tag)}
 if(tag.dataset.i!=i){tag.dataset.i=i;tag.textContent=text;}
 tag.className=t.hq||t.library?'key':'';tag.hidden=false;tag.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,calc(-100% - 9px))`;n++
 }
 }
 for(;n<tags.length;n++)tags[n].hidden=true
 if(walking)miniMap()
 $('needle').style.transform=`rotate(${angle}rad)`
 const v=sliding?.on?sliding.v:heightNow();$('grip').style.top=railY(v);$('track').setAttribute('aria-valuenow',Math.round(v*100))
 let near=null;for(const id of ['plan','all','near','street'])if(!near||Math.abs($(id).dataset.v-v)<Math.abs($(near).dataset.v-v))near=id
 for(const id of ['plan','all','near','street'])$(id).setAttribute('aria-pressed',id===near)
 $('track').setAttribute('aria-valuetext',$(near).textContent)
 if(selection>=0&&!walking)pinCard()
}

// 고른 건물 옆에 설명을 붙인다. 좁은 화면에서는 CSS가 아래쪽에 고정한다.
function pinCard(){
 const c=$('card');if(innerWidth<821)return
 const t=targets[selection];spot.set(t.x,(t.top+level(t.x,t.z))/2,t.z).project(bird)
 const x=(spot.x+1)/2*innerWidth,y=(1-spot.y)/2*innerHeight,w=c.offsetWidth,h=c.offsetHeight
 const reach=clamp(t.scale/span*innerHeight*.3,50,innerWidth*.24),right=x+reach+w<innerWidth-120
 c.style.transform=`translate(${clamp(right?x+reach:x-reach-w,16,innerWidth-w-120).toFixed(1)}px,${clamp(y-h/2,84,innerHeight-h-44).toFixed(1)}px)`
}

// 걷기용 작은 지도
const mini=$('mini').getContext('2d'),MS=2.2
const mapPixels=Math.ceil(S*MS),mapWindow=Math.min(1024,mapPixels)
let mapLeft=0,mapTop=0,mapCanvas=null
// 전역 캔버스에 직접 그리는 학교 설계는 동일한 좌표계와 전체 캔버스를 유지한다.
function paintMiniBase(size,left,top){
 const g=surface(size)
 g.translate(-left,-top);g.scale(MS,MS);g.translate(half,half);g.lineJoin=g.lineCap='round'
 g.fillStyle='#d9dfc8';g.fillRect(-half,-half,S,S)
 for(const [kind,p] of D.areas){line(g,p);g.fillStyle={water:'#9cc3cc',pitch:'#a9c79a',track:'#d9a48d',parking:'#cfcfc8',sand:'#e2cfa6'}[kind]||'#c6d3ae';g.fill()}
 for(const [w,p,o] of D.roads){if(campusSpec.hidden(o)||p.length<2)continue;g.strokeStyle=!campusSpec.vehicle(w,o)?'#efece2':'#fff';campusSpec.stroke(g,p,w,o,0,1.6)}
 for(const [,,p,h] of D.buildings){line(g,p);g.closePath();for(const q of h)line2(g,q);g.fillStyle='#5a6360';g.fill('evenodd')}
 return g.canvas
}
// 전용 설계가 getContext로 추가 도형을 그리면 첫 접근 때 전체 지도를 준비한다.
const atlasMap={
 getContext(...args){
  if(!mapCanvas||mapCanvas.width!==mapPixels){
   mapCanvas=paintMiniBase(mapPixels,0,0);mapLeft=mapTop=0
  }
  return mapCanvas.getContext(...args)
 }
}
function miniRegion(x,y,width){
 if(mapCanvas?.width===mapPixels)return mapCanvas
 const last=mapPixels-mapWindow
 const outside=(p,start)=>(p<start+2&&start>0)||(p+width>start+mapWindow-2&&start<last)
 if(!mapCanvas||outside(x,mapLeft)||outside(y,mapTop)){
  const origin=p=>Math.max(0,Math.min(last,Math.floor(p+(width-mapWindow)/2)))
  mapLeft=origin(x);mapTop=origin(y)
  mapCanvas=paintMiniBase(mapWindow,mapLeft,mapTop)
 }
 return mapCanvas
}
function line2(g,p){p.forEach(([x,z],i)=>i?g.lineTo(x,z):g.moveTo(x,z));g.closePath()}
const MW=200,MR=88
let placeTimer=0
function miniMap(){
 const d=2,k=MW*d/(MR*2)
 mini.setTransform(1,0,0,1,0,0);mini.clearRect(0,0,MW*d,MW*d);mini.fillStyle='#cdd4bd';mini.fillRect(0,0,MW*d,MW*d)
 const x0=(cx-MR+half)*MS,y0=(cz-MR+half)*MS,size=MR*2*MS
 const localMap=miniRegion(x0,y0,size)
 mini.drawImage(localMap,x0-mapLeft,y0-mapTop,size,size,0,0,MW*d,MW*d)
 if(goal){mini.fillStyle='#d91f5e';mini.beginPath();mini.arc((goal[0]-cx+MR)*k,(goal[1]-cz+MR)*k,7,0,7);mini.fill()}
 mini.translate(MW,MW);mini.rotate(-angle)
 mini.fillStyle='#d91f5e40';mini.beginPath();mini.moveTo(0,0);mini.arc(0,0,78,-Math.PI/2-.55,-Math.PI/2+.55);mini.fill()
 mini.fillStyle='#d91f5e';mini.strokeStyle='#fff';mini.lineWidth=4;mini.beginPath();mini.moveTo(0,-17);mini.lineTo(12,13);mini.lineTo(0,6);mini.lineTo(-12,13);mini.closePath();mini.stroke();mini.fill()
 const now=performance.now();if(now-placeTimer<250)return;placeTimer=now
 let best,b=70
 D.buildings.forEach(([,,p],i)=>{const t=targets[i];if(/^이름 미등록/.test(t.title)||Math.hypot(t.x-cx,t.z-cz)>t.scale+b)return;const q=edgeDistance(p,cx,cz);if(q<b){b=q;best=t}})
 $('where').textContent=best?best.title+(b<30?' 앞':' 근처'):'캠퍼스 길'
 const lat=center[1]-cz/111320,lon=center[0]+cx/(111320*Math.cos(center[1]*Math.PI/180))
 $('roadview').href='https://map.kakao.com/link/roadview/'+lat.toFixed(7)+','+lon.toFixed(7)
}
$('mini').onclick=e=>{
 const r=$('mini').getBoundingClientRect(),x=cx+((e.clientX-r.left)/r.width-.5)*MR*2,z=cz+((e.clientY-r.top)/r.height-.5)*MR*2
 const p=clearSpot(x,z);if(p){[cx,cz]=p;goal=null;marker.visible=false;dirty=true}
}
function hint(w){
 const tip=(a,b)=>`<span><b>${a}</b> ${b}</span>`
 $('hint').innerHTML=w?touch?tip('왼쪽을 누른 채 밀어','걷기')+tip('오른쪽을 끌어','둘러보기')
 :tip('W A S D','걷기')+tip('끌기','둘러보기')+tip('바닥 클릭','그곳까지')+tip('Space','하늘로')
 :touch?tip('끌기','회전')+tip('두 손가락 벌리기','확대')+tip('두 번 톡','내려가기')
 :tip('끌기','회전')+tip('오른쪽 끌기','이동')+tip('휠, 벌리기','확대')+tip('땅 두 번 클릭','그 자리에서 걷기')
 if(w)hint.left=3.5
 $('hint').hidden=!w&&hint.done;if(w)hint.done=true
}
// 터치 조이스틱: 누른 자리가 중심이 된다.
const stick={x:0,y:0,id:null}
function stickHome(x=82,y=innerHeight-96){$('stick').style.transform=`translate(${x}px,${y}px)`}
function steer(e){
 const x=(e.clientX-stick.from.clientX)/46,y=(e.clientY-stick.from.clientY)/46,l=Math.max(1,Math.hypot(x,y));if(Math.hypot(x,y)>.15)stick.moved=true
 if(!stick.moved)return
 goal=null;stick.x=x/l;stick.y=y/l;$('knob').style.transform=`translate(${stick.x*36}px,${stick.y*36}px)`
}
function stickEnd(){stick.id=null;stick.x=stick.y=0;$('knob').style.transform='';stickHome()}
stickHome();addEventListener('resize',()=>stickHome())

let previous=0,speedX=0,speedZ=0
// 정지 시 입력에 즉시 깨어난다. 학교 전용 후처리의 지연 갱신도 놓치지 않는다.
let frameId=0,restTimer=0
function requestDraw(){
 if(restTimer)previous=performance.now()-16
 clearTimeout(restTimer);restTimer=0
 if(!frameId&&!document.hidden)frameId=requestAnimationFrame(t=>{frameId=0;frame(t)})
}
for(const name of ['pointerdown','pointermove','pointerup','keydown','keyup','wheel','resize','click','input','touchmove']){
 addEventListener(name,e=>{if(name!=='pointermove'||e.buttons||walking)requestDraw()},{capture:true,passive:true})
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){clearTimeout(restTimer);cancelAnimationFrame(frameId);frameId=0}
 else{previous=performance.now();dirty=true;requestDraw()}
})
function frame(t){
 const dt=Math.min(.08,(t-previous)/1000);previous=t
 if(glide){
 glide.t=Math.min(1,glide.t+dt/.75);const k=smooth(glide.t),{now,next}=glide,mix=q=>lerp(now[q],next[q],k)
 cx=mix('cx');cy=mix('cy');cz=mix('cz');angle=mix('angle');pitch=mix('pitch');zoom=Math.exp(lerp(Math.log(now.zoom),Math.log(next.zoom),k));dirty=true
 if(glide.t===1)glide=null
 }
 if(transit){transit.t=Math.min(1,transit.t+dt/1.05);dirty=true;if(transit.t===1)transit=null}
 if(zooming){const z=zooming,k=1-Math.exp(-dt*13);zoomAt(zoom*(z.z/zoom)**k,z.at);if(Math.abs(Math.log(z.z/zoom))<.002)zooming=null}
 if(coast){const c=coast,k=Math.exp(-dt*5.5);steerView(c.kind,c.x*dt,c.y*dt);c.x*=k;c.y*=k;coast=Math.hypot(c.x,c.y)<12?null:c}
 if(!walking)settle(dt)
 if(turn){angle+=dt*.17;dirty=true}
 const down=(...a)=>a.some(k=>keys.has(k))?1:0
 if(walking){
 const fast=down('ShiftLeft','ShiftRight')?11:4.6
 const x=down('KeyD')-down('KeyA')+stick.x,z=down('KeyW','ArrowUp')-down('KeyS','ArrowDown')-stick.y,spin=down('ArrowLeft','KeyQ')-down('ArrowRight','KeyE'),l=Math.max(1,Math.hypot(x,z))
 if(spin){angle+=spin*dt*1.7;dirty=true}
 const ease=1-Math.exp(-dt*9);speedX+=(x/l*fast-speedX)*ease;speedZ+=(z/l*fast-speedZ)*ease
 if(x||z){goal=null;marker.visible=false;if(hint.left>0&&(hint.left-=dt)<=0)$('hint').hidden=true}
 if(Math.hypot(speedX,speedZ)>.05)move(speedX*dt,speedZ*dt)
 if(drift>.02){const q=drift*(1-Math.exp(-dt*7));drift-=q;if(!move(0,q))drift=0}
 if(goal){
 const dx=goal[0]-cx,dz=goal[1]-cz,d=Math.hypot(dx,dz),s=Math.min(d,dt*Math.max(5,Math.min(16,d*.9)))
 const was=[cx,cz];if(d>.3)slide(cx+dx/d*s,cz+dz/d*s)
 if(d<=.3||Math.hypot(cx-was[0],cz-was[1])<s*.15){goal=null;marker.visible=false;dirty=true}
 }
 if(!goal&&!transit&&drift<.05&&Math.hypot(speedX,speedZ)<.05&&Math.hypot(cx-probe.position.x,cz-probe.position.z)>34){
  sampleStreet(cx,stepHeight(cx,cz)+2.8,cz);dirty=true
 }
 }else if(keys.size){
 const x=down('ArrowRight','KeyD')-down('ArrowLeft','KeyA'),z=down('ArrowDown','KeyS')-down('ArrowUp','KeyW'),r=down('KeyE')-down('KeyQ'),q=down('Equal','NumpadAdd')-down('Minus','NumpadSubtract')
 if(x||z||r||q){glide=null;const f=span*dt*1.1;cx=clamp(cx+f*(x*Math.cos(angle)+z*Math.sin(angle)),-half,half);cz=clamp(cz+f*(-x*Math.sin(angle)+z*Math.cos(angle)),-half,half);angle+=r*dt*1.4;zoom=clamp(zoom*Math.exp(q*dt*1.6),ZMIN,ZMAX);dirty=true}
 }
 const active=dirty||turn||glide||transit||coast||zooming||keys.size||fingers.size||walking&&(goal||drift>.02||stick.id!==null||Math.hypot(speedX,speedZ)>.05)
 if(dirty)draw()
 if(active)requestDraw()
 else if(!document.hidden)restTimer=setTimeout(requestDraw,160)
}
R.shadowMap.needsUpdate=true
// 주소: #학교, #학교/walk, #학교/library, #학교/b건물번호
view(false);choose(-1)
const route=location.hash.split('/')[1]||''
if(/^b[0-9]+$/.test(route)){const i=+route.slice(1);if(targets[i]){choose(i);walk()}}
if(route==='walk')walk()
if(route==='library'){choose(targets.findIndex(b=>b.library));walk()}
draw();frame.live=true;previous=performance.now();requestDraw()
