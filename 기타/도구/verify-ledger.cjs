const fs=require('fs'),path=require('url').pathToFileURL
const {launchBrowser,closeScene}=require('./browser.cjs')
async function ledgerCheck(browser,codes){
 const page=await browser.newPage({viewport:{width:1152,height:760},locale:'ko-KR'})
 try{
 let failures=[]
 page.on('pageerror',e=>failures.push(e.message))
 page.on('console',m=>{if(m.type()==='error')failures.push(m.text().slice(-150))})
 const {appDir,session}=require('./build-paths.cjs')
 if(codes.length>1&&codes.some(session))throw Error('병렬 검사는 학교별로 따로 실행하세요.')
 const root=appDir(codes[0])+'/',shots=codes[0]&&session(codes[0])?root+'검사화면/':require('path').join(__dirname,'../검사화면/')
 fs.mkdirSync(shots,{recursive:true})
 await page.goto(path(root+'buildings.html').href)
 const {verify,ledger}=require('./campus-check.cjs')
 const entries=verify(codes[0])
 const links=await page.locator('tbody tr').evaluateAll(rows=>rows.map(row=>{
  const a=row.cells[1]?.querySelector('a')
  return [a?.getAttribute('href'),a?.textContent]
 }))
 ledger(entries,links)
 for(const id of codes.length?codes:entries.keys()){
 if(!entries.has(id))throw Error('미등록 검사 대상 '+id)
 const access=require('./access-cache.cjs'),before=access.snapshot(id,true)
 const num=entries.get(id).sample
 // 첫 학교는 원장과 주소가 다르다. 이후에는 해시만 바뀌므로 탭을 초기화한다.
 if(page.url().split('#')[0]===path(root+'index.html').href)await page.goto('about:blank')
 await page.goto(path(root+'index.html').href+'#'+id+'/b'+num,{timeout:25000})
 await page.waitForFunction(id=>window.CAMPUS?.id===id&&typeof frame==='function'&&frame.live,id,{timeout:25000});await page.waitForTimeout(420)
 if(before&&!failures.length)access.remember(id,before,await page.evaluate(()=>targets.map(t=>({door:t.door,entry:t.entry}))))
 const precision=await page.evaluate(()=>{
  const ramps=[],wrong=[]
  for(const row of measured.fixtures||[])if(row.kind==='garage'){
   const [x,z]=row.at,a=(row.angle||0)*Math.PI/180
   const samples=[]
   for(let i=0;i<=10;i++){
    const u=row.length*i/10,X=x+Math.cos(a)*u,Z=z+Math.sin(a)*u
    const expected=row.startY-row.drop*i/10
    const delta=level(X,Z)-expected
    if(!Number.isFinite(delta))throw Error('진입부 높이 오류 '+row.id)
    samples.push({x:X,z:Z,delta,walk:stepHeight(X,Z),blocked:i<10&&!free(X,Z)})
   }
   ramps.push({id:row.id,samples})
  }
  for(const [i,[w,,o]] of D.roads.entries()){
   if(campusSpec.hidden(o))continue
   if(o?.kind==='road'&&!campusSpec.vehicle(w,o)||['steps','foot','footway','cycleway','pedestrian','path','plaza'].includes(o?.kind)&&campusSpec.vehicle(w,o))wrong.push(i)
  }
  return {ramps,wrong}
 })
 if(precision.wrong.length)failures.push('길 분류 불일치 '+precision.wrong)
 if(precision.ramps.some(r=>r.samples.some(s=>s.blocked||Math.abs(s.delta)>.15)))failures.push('진입로 높이 또는 통행 재검토 '+id)
 fs.writeFileSync(shots+'precision-'+id+'.json',JSON.stringify(precision))
 const roads=await page.evaluate(require('./road-check.cjs').scanRoads,'json')
 fs.writeFileSync(shots+'roads-'+id+'.json',roads.json)
 console.log(id,'포장 실측·현장 재확인 후보',roads.summary)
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
 return codes.length?codes:[...entries.keys()]
 }finally{await closeScene(page)}
}
async function runChecks(browser,codes,mode,ledger=ledgerCheck,screen=require('./ui-check.cjs').checkScreen,measure=false){
 codes=[...new Set(codes)]
 const ids=await ledger(browser,codes)
 if(!mode)return
 // 한 기기의 실패로 다른 학교의 검사가 사라지지 않게 하되 마감은 실패로 유지한다.
 const failures=[]
 for(const code of ids){
  if(!codes.length)require('./build-paths.cjs').appDir()
  for(const kind of mode==='--with-pc'?['desk']:['desk','phone']){
   try{await screen(browser,kind,code,undefined,measure)}
   catch(e){
    failures.push(code+' '+kind+' '+e.message)
    if(browser.isConnected?.()===false)throw e
   }
  }
 }
 if(failures.length)throw Error(failures.join('\n'))
}
module.exports={runChecks}
if(require.main===module)(async()=>{
 const raw=process.argv.slice(2),args=raw.filter(v=>!v.startsWith('--'))
 const flags=raw.filter(v=>v.startsWith('--'))
 const mode=flags.find(v=>v==='--with-ui'||v==='--with-pc')
 if(flags.some(v=>![mode,'--diagnose','--profile'].includes(v))||new Set(flags).size!==flags.length)
  throw Error('학교코드 [--with-ui|--with-pc] [--diagnose] [--profile]')
 const paths=require('./build-paths.cjs'),measure=flags.includes('--profile')
 const final=!!mode&&args.length===1&&process.env.CAMPUS_REVIEW_FINAL===args[0]
 paths.inspection(args,flags.includes('--diagnose'),final)
 if(measure&&(!mode||!process.env.CAMPUS_PROFILE?.trim()||(!final&&args.some(paths.session))))
  throw Error('성능 측정은 최종 기기 검사에만 --profile과 CAMPUS_PROFILE 경로를 함께 지정하세요.')
 const browser=await launchBrowser()
 try{await runChecks(browser,args,mode,undefined,undefined,measure)}finally{await browser.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1})
