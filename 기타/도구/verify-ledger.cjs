const fs=require('fs'),path=require('url').pathToFileURL
const {chromium}=require(process.env.HOME+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=metal','--enable-gpu']})
 try{
 const page=await browser.newPage({viewport:{width:1152,height:760},locale:'ko-KR'});page.on('pageerror',e=>{console.log('빠른중단',e.message);process.exit(1)})
 let failures=[]
 page.on('pageerror',e=>failures.push(e.message))
 page.on('console',m=>{if(m.type()==='error')failures.push(m.text().slice(-150))})
 const {appDir,session}=require('./build-paths.cjs')
 const codes=process.argv.slice(2)
 if(codes.length>1&&codes.some(session))throw Error('병렬 검사는 학교별로 따로 실행하세요.')
 const root=appDir(codes[0])+'/',shots=codes[0]&&session(codes[0])?root+'검사화면/':require('path').join(__dirname,'../검사화면/')
 fs.mkdirSync(shots,{recursive:true})
 await page.goto(path(root+'buildings.html').href)
 const count=await page.locator('tbody tr').count()
 const cnue=await page.locator('tbody tr a[href^="index.html#cnue/b"]').count()
 const gnu=await page.locator('tbody tr a[href^="index.html#gnu/b"]').count()
 const expected=require(session(codes[0]||'gnu')&&codes[0]!=='gnu'?'../병렬/기준/gnu.json':'../../학교별/경상대/gnu.json').buildings.length
 const snapshot=codes.length&&session(codes[0])
 let added=0
 for(const code of ['gangneung','wonju','samcheok','dogye']){
  const links=await page.locator('tbody tr a[href^="index.html#'+code+'/b"]').evaluateAll(a=>a.map(n=>n.getAttribute('href')))
  const folder=require('../자료/학교.json')[code]
  const file=snapshot&&code!==codes[0]?require('path').join(__dirname,'../병렬/기준',code+'.json'):require('path').join(__dirname,'../../학교별',folder,code+'.json')
  const rows=JSON.parse(fs.readFileSync(file,'utf8')).buildings
  if(!rows.length||links.length!==rows.length||links.some((href,i)=>href!=='index.html#'+code+'/b'+i))failures.push('ledger '+code)
  added+=links.length
 }
 if(count-cnue-gnu-added!==1177||cnue!==20||gnu!==expected)failures.push('ledger '+count+' cnue '+cnue+' gnu '+gnu)
 for(let [id,num] of Object.entries({pnu:17,knu:1,inu:2,pknu:3,seoultech:5,cnu:4,jnu:6,cbnu:14,kangwon:4,jbnu:22,cnue:0,gangneung:0,wonju:0,samcheok:0,dogye:0,...(expected?{gnu:0}:{})})){
 // 학교를 인수로 주면 그 학교만 검사한다. 여러 개를 동시에 실행할 수 있다.
 if(process.argv.length>2&&!process.argv.includes(id))continue
 await page.goto(path(root+'index.html').href+'#'+id+'/b'+num,{timeout:25000})
 await page.waitForFunction(()=>window.CAMPUS&&typeof frame==='function'&&frame.live,null,{timeout:25000});await page.waitForTimeout(420)
 const result=await page.evaluate(()=>{
 const invalid=targets.filter(t=>!Number.isFinite(t.top+t.entry[0]+t.entry[1])).length
 const invalidGeo=pickables.filter(m=>!m.geometry.attributes.position.array.every(Number.isFinite)).length
 const first=walking&&R.info.render.triangles>1000
 const current=selection
 let missing=0
 for(let i=0;i<D.buildings.length;i++){
 const item=targets[i]
 if(!item||!D.comparison[i]||!item.door||!item.title)missing++
 }
 // 벽 하단이 지면보다 높으면 공중에 뜬 건물, 지붕이 지면보다 낮으면 지형 관통이다.
 let floating=0,buried=0,blocked=0
 for(const m of pickables){
 const w=m.geometry.attributes.aWall,p=m.geometry.attributes.position
 if(!w||m.userData.raised)continue
 const base=targets[m.userData.idx].top
 let low=Infinity,high=-Infinity
 for(let i=0;i<w.count;i++){if(w.getZ(i)>.01)low=Math.min(low,-w.getW(i));else high=Math.max(high,w.getW(i))}
 if(Math.abs(p.getY(0)-base)>.1&&low<0)floating++
 if(high<1.5)buried++
 }
 // 모든 건물에서 걷기를 시작했을 때 벽 안에 서지 않는지 본다.
 const real=view;view=()=>{};const wasWalking=walking
 for(let i=0;i<D.buildings.length;i++){walking=false;selection=i;choose(i);const t=targets[i];let [x,z]=t.entry,ok=free(x,z)
 for(const r of [15,8,5,24,32,44,60])for(let j=0;j<28&&!ok;j++)ok=free(t.door[0]+r*Math.cos(j*.2244),t.door[1]+r*Math.sin(j*.2244))
 if(!ok)blocked++}
 view=real
 // 도로 경사로 인해 문 좌우 땅높이가 달라지는 지점을 별도 추출한다.
 const slopes=[]
 targets.forEach((t,i)=>{
 if(!t.at||!t.front)return
 const a=level(...t.at(-1.6,1)),b=level(...t.at(1.6,1)),delta=Math.abs(a-b)
 if(delta>.26)slopes.push({i,name:t.title,delta:+delta.toFixed(2),center:t.at(0,1.2).map(x=>+x.toFixed(2))})
 })
 slopes.sort((a,b)=>b.delta-a.delta)
 return {invalid,invalidGeo,first,current,missing,floating,buried,blocked,slopes}
 })
 console.log(id,JSON.stringify(result))
 if(result.invalid||result.invalidGeo||!result.first||result.current!==num||result.missing||result.floating||result.buried||result.blocked)failures.push(id)
 await page.screenshot({path:shots+'sample-'+id+'.jpg',quality:94})
 await page.keyboard.press('Escape')
 await page.evaluate(()=>choose(-1))
 await page.waitForTimeout(280)
 }
 if(failures.length)throw Error(JSON.stringify(failures))
 }finally{await browser.close()}
})()
