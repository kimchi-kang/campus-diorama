// 화면과 조작을 실제 입력으로 시험한다. 사용법: node 기타/도구/ui-check.cjs desk|phone [학교] [캡처 폴더]
const {launchBrowser}=require('./browser.cjs')
const [kind='desk',code='inu',out]=process.argv.slice(2),phone=kind==='phone'
if(!['desk','phone'].includes(kind))throw Error('desk 또는 phone 지정')
if(code==='--all'){
 const {spawnSync}=require('node:child_process')
 const entries=require('./campus-check.cjs').verify()
 const failed=[]
 for(const id of entries.keys()){
  require('./build-paths.cjs').appDir()
  const args=[__filename,kind,id]
  if(out)args.push(require('node:path').join(out,id))
  console.log('화면 검사',kind,id)
  const result=spawnSync(process.execPath,args,{stdio:'inherit'})
  if(result.status!==0)failed.push(id)
 }
 if(failed.length)throw Error('화면 검사 실패 '+failed.join(', '))
 process.exit(0)
}
;(async()=>{
const b=await launchBrowser(),errors=[];let bad=0
const p=await b.newPage(phone?{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}:{viewport:{width:1440,height:860}})
p.on('pageerror',e=>{errors.push(e.message);console.log('오류',e.stack.slice(0,400))});p.on('console',m=>m.type()==='error'&&console.log('콘솔',m.text().slice(0,300)))
const url=require('url').pathToFileURL(require('./build-paths.cjs').indexFile(code)).href
const st=()=>p.evaluate(()=>({cx,cz,angle,pitch,zoom,walking,selection,busy:!!(transit||glide||zooming||coast)}))
const idle=async()=>{await p.waitForTimeout(60);await p.waitForFunction(()=>!(transit||glide||zooming||coast||goal)&&performance.now()>quietUntil,null,{timeout:15000});await p.waitForTimeout(80)}
const ok=(name,v,info='')=>{if(!v)bad++;console.log(v?'PASS':'FAIL',name,v?'':JSON.stringify(info))}
const shot=n=>out?p.screenshot({path:`${out}/${kind}-${n}.png`}):0
const far=(a,b)=>Math.hypot(a.cx-b.cx,a.cz-b.cz)
await p.goto(url);await p.waitForTimeout(500);await shot('home')
const cards=await p.locator('.tile').evaluateAll(nodes=>nodes.map(n=>n.dataset.code))
const registry=require('./campus-check.cjs')
registry.cards(registry.inventory(code),cards)
ok('등록된 캠퍼스별 카드 한 장',cards.includes(code))
if(phone)await p.locator(`[data-code=${code}] .enter`).tap();else await p.locator(`[data-code=${code}] .enter`).click()
await p.waitForFunction(code=>window.CAMPUS?.id===code&&typeof frame==='function'&&frame.live&&document.getElementById('load').hidden,code,{timeout:20000});await idle();await shot('sky')
let a=await st(),c
const M=p.mouse
if(!phone){
 // 전자기학 3D 실험실과 같은 양만큼 도는지 본다: 화면 높이(860px)를 끌면 한 바퀴.
 const same=(x,y)=>Math.abs(x-y)<.004,T=2*Math.PI/860
 await M.move(700,430);await M.down();await M.move(600,450,{steps:6});await M.up();await p.waitForTimeout(2200);c=await st();ok('끌면 회전, 시뮬과 같은 각도',same(c.angle-a.angle,100*T)&&same(c.pitch-a.pitch,20*T)&&far(a,c)<.01,[a,c])
 a=c;const under=()=>p.evaluate(()=>{place();const q=groundUnder({clientX:800,clientY:500});return [q.x,q.z]});let g,h
 await M.move(800,500);await M.down({button:'right'});await M.move(700,480,{steps:6});await M.up({button:'right'});await p.waitForTimeout(2200);c=await st();ok('오른쪽 끌기로 이동',far(a,c)>20&&c.angle===a.angle&&c.pitch===a.pitch,[a,c])
 a=c;await M.move(800,500);g=await under();await M.wheel(0,-240);await idle();c=await st();h=await under();ok('휠로 확대',c.zoom>a.zoom*1.2,[a.zoom,c.zoom]);ok('확대해도 커서 아래가 그대로',Math.hypot(g[0]-h[0],g[1]-h[1])<3,[g,h])
 for(let i=0;i<30&&!(await st()).walking;i++){await M.wheel(0,-240);await p.waitForTimeout(90)}
 ok('끝까지 확대하면 걷기',(await st()).walking,await st());await p.waitForTimeout(450);await shot('swoop');await idle();await shot('walk')
 a=await st();await M.wheel(0,-240);await p.waitForTimeout(700);c=await st();ok('걷기에서 휠 밀면 앞으로',c.walking&&far(a,c)>.8,[a,c])
 a=c;await M.move(700,400);await M.down();await M.move(800,410,{steps:5});await M.up();await idle();c=await st();ok('걷기에서 끌면 둘러보기',Math.abs(c.angle-a.angle)>.2&&far(a,c)<.1,[a,c])
 a=c;await p.keyboard.down('KeyS');await p.waitForTimeout(700);await p.keyboard.up('KeyS');await p.waitForTimeout(500);c=await st();ok('WASD로 걷기',far(a,c)>.8,[a,c])
 a=c;const aimed=await p.evaluate(()=>{const c=document.querySelector('body>canvas'),o={clientX:700,clientY:620,pointerId:1,pointerType:'mouse',bubbles:true},cap=el.setPointerCapture;el.setPointerCapture=()=>{};c.dispatchEvent(new PointerEvent('pointerdown',o));c.dispatchEvent(new PointerEvent('pointerup',o));el.setPointerCapture=cap;return goal})
 await p.waitForTimeout(200);await idle();c=await st();ok('바닥을 누르면 그 지점에 도착',aimed&&Math.hypot(c.cx-aimed[0],c.cz-aimed[1])<.5,[a,aimed,c])
 a=c;for(let i=0;i<8&&(await st()).walking;i++){await M.wheel(0,240);await p.waitForTimeout(90)}
 await idle();c=await st();ok('걷다가 축소하면 하늘',!c.walking&&far(a,c)<20,c);await shot('rise')
 await p.keyboard.press('Space');await p.waitForTimeout(100);await idle();ok('Space로 내려가기',(await st()).walking)
 await p.keyboard.press('Space');await p.waitForTimeout(100);await idle();ok('Space로 올라가기',!(await st()).walking)
 const box=async id=>{const r=await p.locator('#'+id).boundingBox();return [r.x+r.width/2,r.y+r.height/2,r]}
 const wide=[];for(const [id,f] of [['plan',q=>q.pitch>1.5&&!q.walking],['all',q=>q.pitch<1&&Math.abs(q.zoom-1)<.05],['near',q=>q.zoom>7],['street',q=>q.walking],['all',q=>!q.walking&&Math.abs(q.zoom-1)<.05]]){await p.click('#'+id);await p.waitForTimeout(80);await idle();const q=await st();wide.push(id);ok('높이 막대 '+id,f(q),q);if(id==='plan'||id==='near')await shot(id)}
 let [x,y]=await box('grip'),t=(await box('track'))[2];await M.move(x,y);await M.down();await M.move(x,t.y+t.height*.7,{steps:8});c=await st();ok('막대를 내리면 확대',c.zoom>4,c);await M.move(x,t.y+t.height-18,{steps:6});await M.up();await p.waitForTimeout(80);await idle();ok('막대를 바닥에 놓으면 걷기',(await st()).walking)
 await p.click('#rise');await p.waitForTimeout(80);await p.click('#all');await p.waitForTimeout(80);await idle()
 ;[x,y]=await box('person');await M.move(x,y);await M.down();await M.move(700,470,{steps:8});await p.waitForTimeout(150);await shot('carry');await M.up();await p.waitForTimeout(80);await idle();ok('사람을 끌어 놓으면 걷기',(await st()).walking);await shot('dropped')
 await p.keyboard.press('Escape');await p.waitForTimeout(80);await p.click('#all');await p.waitForTimeout(80);await idle()
 a=await st();await M.dblclick(720,560);await p.waitForTimeout(80);await idle();ok('두 번 클릭으로 내려가기',(await st()).walking,await st())
 const query=await p.evaluate(()=>targets.some(t=>t.title.includes('도서관'))?'도서관':targets.find(t=>t.title.trim())?.title.trim())
 if(!query)throw Error('검색할 건물이 없음')
 await p.keyboard.press('Slash');await p.keyboard.type(query);await p.waitForTimeout(150);await shot('search');await p.keyboard.press('Enter');await p.waitForTimeout(80);await idle();ok('검색한 건물 앞에서 걷기',await p.evaluate(q=>walking&&targets[selection]?.title.includes(q),query))
 await p.keyboard.press('Space');await p.waitForTimeout(80);await idle();await p.click('#all');await p.waitForTimeout(80);await idle()
 await p.locator('#labels .key:not([hidden])').first().click();await p.waitForTimeout(80);await idle();ok('이름표를 누르면 설명',await p.locator('#card').isVisible());await shot('card')
 await p.click('#goWalk');await p.waitForTimeout(80);await idle();ok('설명에서 바로 내려가기',(await st()).walking);await shot('front')
 // 트랙패드: 가로 성분이 있는 휠은 밀기, ctrl 휠은 벌리기
 await p.keyboard.press('Space');await p.waitForTimeout(80);await idle();a=await st();await M.move(700,430);await M.wheel(40,21);await p.waitForTimeout(300);c=await st();ok('트랙패드 밀기는 회전, 시뮬과 같은 각도',same(c.angle-a.angle,20*T)&&same(a.pitch-c.pitch,10.5*T)&&far(a,c)<.01&&a.zoom===c.zoom,[a,c])
 const pinch=d=>p.evaluate(d=>document.querySelector('body>canvas').dispatchEvent(new WheelEvent('wheel',{deltaY:d,ctrlKey:true,clientX:700,clientY:430,bubbles:true,cancelable:true})),d)
 a=c;await pinch(-20);c=await st();ok('트랙패드 벌리기는 한 번에 5%',Math.abs(c.zoom/a.zoom-1/.95)<1e-6,[a,c])
 await p.evaluate(()=>document.querySelector('body>canvas').dispatchEvent(new WheelEvent('wheel',{deltaX:30,deltaY:0,altKey:true,clientX:700,clientY:430,bubbles:true,cancelable:true})));await p.waitForTimeout(60);a=c;c=await st();ok('Option 밀기는 이동',a.angle===c.angle&&far(a,c)>.5,[a,c])
 // 손을 뗀 뒤에도 이어지는 관성 신호가 하늘과 땅을 튕기며 오가게 하면 안 된다.
 for(let i=0;i<70&&!(await st()).walking;i++){await pinch(-22);await p.waitForTimeout(16)}
 for(let i=0;i<25;i++){await pinch(-10);await p.waitForTimeout(16)}
 await idle();ok('트랙패드로 계속 벌리면 걷기에 머묾',(await st()).walking);a=await st()
 for(let i=0;i<12;i++){await p.evaluate(()=>document.querySelector('body>canvas').dispatchEvent(new WheelEvent('wheel',{deltaX:20,deltaY:3,clientX:700,clientY:430,bubbles:true,cancelable:true})));await p.waitForTimeout(16)}
 c=await st();ok('걷기에서 가로로 밀면 수평만 돈다',Math.abs(a.angle-c.angle)>.3&&a.pitch===c.pitch&&c.walking,[a,c])
 for(let i=0;i<60&&(await st()).walking;i++){await pinch(22);await p.waitForTimeout(16)}
 for(let i=0;i<20;i++){await pinch(8);await p.waitForTimeout(16)}
 await idle();ok('트랙패드로 오므리면 하늘에 머묾',!(await st()).walking)
 a=await st();await p.evaluate(()=>{const e=new WheelEvent('wheel',{deltaY:-4.000244140625,clientX:700,clientY:430,bubbles:true,cancelable:true});Object.defineProperty(e,'wheelDeltaY',{value:120});document.querySelector('body>canvas').dispatchEvent(e)});await idle();c=await st();ok('맥 마우스 휠 한 칸도 충분히 확대',c.zoom/a.zoom>1.1,[a.zoom,c.zoom])
 // 맥의 세 손가락 드래그는 왼쪽 끌기로 들어온다. 트랙패드를 쓰는 중에는 각도를 그대로 둔 채 이동해야 한다.
 {const wheel=(dx,dy)=>p.evaluate(([dx,dy])=>document.querySelector('body>canvas').dispatchEvent(new WheelEvent('wheel',{deltaX:dx,deltaY:dy,clientX:700,clientY:430,bubbles:true,cancelable:true})),[dx,dy])
 const pull=async(x,y)=>{await M.move(700,430);await M.down();await M.move(700+x,430+y,{steps:8});await M.up();await p.waitForTimeout(2200);await idle()},still=(a,c)=>Math.abs(a.angle-c.angle)<1e-6&&Math.abs(a.pitch-c.pitch)<1e-6&&a.zoom===c.zoom
 await p.click('#all');await p.waitForTimeout(80);await idle();await p.waitForTimeout(300);await wheel(7,3);await p.waitForTimeout(1500);a=await st();await pull(-120,0);c=await st();ok('트랙패드 세 손가락 쓸기는 각도 고정 이동',still(a,c)&&far(a,c)>5,[a,c])
 await p.waitForTimeout(300);await p.keyboard.press('Space');await p.waitForTimeout(80);await idle();await wheel(7,3);await p.waitForTimeout(400);a=await st();await pull(-120,0);c=await st();const side=(c.cx-a.cx)*Math.cos(a.angle)-(c.cz-a.cz)*Math.sin(a.angle);ok('걷기 세 손가락 쓸기도 각도 고정 옆걸음',c.walking&&still(a,c)&&far(a,c)>.5&&side>.4,[a,c,side])
 await p.keyboard.press('Space');await p.waitForTimeout(80);await idle();await M.move(700,430);await p.waitForTimeout(400);await p.evaluate(()=>document.querySelector('body>canvas').dispatchEvent(new WheelEvent('wheel',{deltaY:3,deltaMode:1,clientX:700,clientY:430,bubbles:true,cancelable:true})));await p.waitForTimeout(400);await idle();a=await st();await pull(-100,0);c=await st();ok('마우스를 쓰면 왼쪽 끌기는 다시 회전',Math.abs(a.angle-c.angle)>.3&&far(a,c)<.01,[a,c])}
 await p.click('#helpOpen');await shot('help');await p.keyboard.press('Escape');ok('Esc로 도움말 닫기',!(await p.locator('#help').isVisible()))
 await p.click('#menuOpen');ok('학교 목록 열기',await p.locator('#menu').isVisible());await shot('menu');await p.keyboard.press('Escape')
 await p.click('#names');await p.waitForTimeout(100);ok('이름표 끄기',await p.locator('#labels button:visible').count()===0);await p.click('#names')
}else{
 const cdp=await p.context().newCDPSession(p),touch=(type,...q)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:q.map(([x,y],id)=>({x,y,id}))})
 const drag=async(f,t,hold=0)=>{await touch('touchStart',...f);for(let i=1;i<=8;i++){await touch('touchMove',...f.map(([x,y],j)=>[x+(t[j][0]-x)*i/8,y+(t[j][1]-y)*i/8]));await p.waitForTimeout(16)}if(hold)await p.waitForTimeout(hold);if(hold)await shot('stick');await touch('touchEnd')}
 ok('가로로 넘치지 않음',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await drag([[180,600]],[[120,560]]);await p.waitForTimeout(2200);c=await st();ok('한 손가락 회전',Math.abs(c.angle-a.angle-60*2*Math.PI/844)<.01&&far(a,c)<.01,[a,c])
 a=c;await drag([[150,500],[230,500]],[[90,500],[290,500]]);await idle();c=await st();ok('두 손가락 확대',c.zoom>a.zoom*1.5,[a,c]);a=c;await drag([[120,400],[260,400]],[[180,400],[320,400]]);await idle();c=await st();ok('두 손가락 함께 끌면 회전',Math.abs(a.angle-c.angle)>.3&&Math.abs(c.zoom/a.zoom-1)<.05,[a,c])
 a=await st();await drag([[100,400],[180,420],[260,400]],[[50,400],[130,420],[210,400]]);await p.waitForTimeout(2200);c=await st();ok('세 손가락 쓸기는 각도 고정 이동',Math.abs(a.angle-c.angle)<1e-6&&Math.abs(a.pitch-c.pitch)<1e-6&&c.zoom===a.zoom&&far(a,c)>1,[a,c])
 await p.tap('#all');await p.waitForTimeout(80);await idle();await p.locator('#labels button:not([hidden])').first().tap();await p.waitForTimeout(80);await idle();ok('이름표를 누르면 설명',await p.locator('#card').isVisible());await shot('card')
 await p.tap('#goWalk');await p.waitForTimeout(80);await idle();ok('내려가기',(await st()).walking);await shot('walk')
 a=await st();await drag([[90,700]],[[90,750]],900);await p.waitForTimeout(500);c=await st();ok('왼쪽을 밀면 걷기',far(a,c)>1&&Math.abs(a.angle-c.angle)<.01,[a,c])
 a=c;await drag([[300,500]],[[230,500]]);await idle();c=await st();ok('오른쪽을 끌면 둘러보기',Math.abs(a.angle-c.angle)>.15,[a,c])
 a=await st();await drag([[90,600],[190,600],[290,600]],[[30,600],[130,600],[230,600]]);await p.waitForTimeout(300);c=await st();ok('걷기 세 손가락 쓸기는 옆걸음',c.walking&&Math.abs(a.angle-c.angle)<1e-6&&far(a,c)>.4,[a,c])
 await drag([[250,350],[370,350]],[[290,350],[320,350]]);await p.waitForTimeout(100);await idle();ok('오므리면 하늘',!(await st()).walking)
 await p.tap('#helpOpen');await shot('help');await p.tap('#helpClose')
}
ok('실행 오류 없음',!errors.length,errors);console.log('실패',bad);await b.close();process.exit(bad?1:0)
})().catch(e=>{console.log('중단',e.message.slice(0,600));process.exit(1)})
