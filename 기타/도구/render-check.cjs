// 브라우저는 공유하되 보행 반사·그림자·풀잎이 다음 동에 남지 않도록 장면은 동별로 분리한다.
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const {launchBrowser,closeScene}=require('./browser.cjs')
const folders=require('../자료/학교.json')
const angles=['west','south','east','north','roof']
function capturePlan(args,mode){
 const groups=new Map()
 if(!args.length)throw Error('학교와 건물 번호를 지정하세요.')
 for(const key of args){
  const [code,...ids]=key.split(':')
  if(!Object.hasOwn(folders,code)||!ids.length||ids.some(n=>!/^\d+$/.test(n)))throw Error('예시  inu:5:7')
  if(!groups.has(code))groups.set(code,new Set())
  for(const n of ids)groups.get(code).add(n)
 }
 const views=mode==='walk'?['walk']:mode==='both'?[...angles,'walk']:angles
 return {groups,views}
}
async function capture(args,mode,sharedBrowser,receive){
 const {groups,views}=capturePlan(args,mode)
 const paths=require('./build-paths.cjs')
 const inputs=[...groups].map(([code,ids])=>({code,ids,file:paths.indexFile(code)}))
 const browser=sharedBrowser||await launchBrowser()
 try{
  for(const {code,ids,file} of inputs){
   const access=require('./access-cache.cjs'),before=access.snapshot(code,true)
   for(const n of ids){
    const page=await browser.newPage({viewport:{width:900,height:596},locale:'ko-KR',reducedMotion:'reduce'})
    try{
     const errors=[]
     page.on('pageerror',e=>errors.push(e))
     await page.goto(pathToFileURL(file).href+'#'+code+'/b'+n)
     await page.waitForFunction(code=>window.CAMPUS?.id===code&&typeof frame==='function'&&frame.live,code,{timeout:55000})
     // 화면을 이미 연 상태에서 다음 조사에 필요한 출입구를 기록한다.
     if(!receive&&before&&n===ids.values().next().value&&!errors.length)access.remember(code,before,await page.evaluate(()=>targets.map(t=>({door:t.door,entry:t.entry}))))
     const base=path.join(__dirname,'../../학교별',folders[code],'대조자료')
     if(!receive)for(const dir of new Set(views.map(v=>v==='walk'?'render':'model')))fs.mkdirSync(path.join(base,dir),{recursive:true})
     for(const side of views){
      const jpg=await page.evaluate(({i,side})=>{
       if(!targets[i])throw Error('번호 확인 '+i)
       walking=false;choose(i)
       if(side==='walk')walk()
       else{
        outline(-1);scene.background=sky
        const t=targets[i];cy=t.baseY+(t.top-t.baseY)*.46;zoom=fit()/Math.max(46,t.scale*.71)
        angle={east:1.57,west:-1.25,south:.23,north:2.91,roof:-.62}[side];pitch=side==='roof'?1.12:.22
       }
       R.shadowMap.needsUpdate=true;draw();return R.domElement.toDataURL('image/jpeg',.91)
      },{i:Number(n),side})
      if(errors.length)throw errors[0]
      const dest=side==='walk'?'render/'+code+n+'.jpg':'model/'+code+n+'-'+side+'.jpg'
      if(!jpg.startsWith('data:image/jpeg;base64,'))throw Error('렌더 이미지 생성 실패 '+dest)
      const bytes=Buffer.from(jpg.split(',')[1],'base64')
      if(receive)receive(dest,bytes)
      else fs.writeFileSync(path.join(base,dest),bytes)
      console.log(code,n,side)
     }
    }finally{await closeScene(page)}
   }
  }
 }finally{if(!sharedBrowser)await browser.close()}
}
// 파일을 덮어쓰지 않고 같은 빌드의 단독 촬영과 역순 일괄 촬영을 대조한다.
async function checkOrder(args,run=capture,open=launchBrowser){
 const {groups,views}=capturePlan(args,'both')
 const keys=[...groups].flatMap(([code,ids])=>[...ids].map(n=>code+':'+n))
 if(groups.size!==1||keys.length<2)throw Error('한 캠퍼스에서 두 동 이상 지정하세요.')
 const hash=b=>require('node:crypto').createHash('sha256').update(b).digest('hex')
 const reference=new Map(),browser=await open()
 try{
  for(const key of keys)await run([key],'both',browser,(file,b)=>reference.set(file,hash(b)))
  if(reference.size!==keys.length*views.length)throw Error('개별 촬영 누락')
  await run(keys.reverse(),'both',browser,(file,b)=>{
   if(reference.get(file)!==hash(b))throw Error('촬영 순서에 따라 화면이 달라짐 '+file)
   reference.delete(file)
  })
  if(reference.size)throw Error('일괄 촬영 누락')
  console.log('개별·역순 일괄 촬영 일치',keys.length*views.length)
 }finally{await browser.close()}
}
module.exports={capture,capturePlan,checkOrder}
if(require.main===module){
 const args=process.argv.slice(2)
 const result=args[0]==='--check-order'?checkOrder(args.slice(1)):capture(args,'walk')
 result.catch(e=>{console.error(e.message);process.exitCode=1})
}
