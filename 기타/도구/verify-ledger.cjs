const fs=require('fs'),path=require('url').pathToFileURL
const {launchBrowser}=require('./browser.cjs')
;(async()=>{
 const browser=await launchBrowser()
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
 const {verify,ledger}=require('./campus-check.cjs')
 const entries=verify(codes[0])
 const links=await page.locator('tbody tr').evaluateAll(rows=>rows.map(row=>{
  const a=row.cells[1]?.querySelector('a')
  return [a?.getAttribute('href'),a?.textContent]
 }))
 ledger(entries,links)
 for(const id of codes.length?codes:entries.keys()){
 if(!entries.has(id))throw Error('미등록 검사 대상 '+id)
 const num=entries.get(id).sample
 await page.goto('about:blank')
 await page.goto(path(root+'index.html').href+'#'+id+'/b'+num,{timeout:25000})
 await page.waitForFunction(id=>window.CAMPUS?.id===id&&typeof frame==='function'&&frame.live,id,{timeout:25000});await page.waitForTimeout(420)
 const roads=await page.evaluate(require('./road-check.cjs').scanRoads)
 fs.writeFileSync(shots+'roads-'+id+'.json',JSON.stringify(roads))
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
 }finally{await browser.close()}
})()
