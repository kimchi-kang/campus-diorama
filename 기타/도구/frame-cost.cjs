// 이미 열어 둔 검사 장면만 사용한다. CPU는 브라우저 주 스레드 작업 시간, GPU는 타이머 쿼리의 렌더 시간이다.
const fs=require('node:fs'),path=require('node:path')
async function capture(page,kind,code,view){
 const session=await page.context().newCDPSession(page)
 const metrics=async()=>Object.fromEntries((await session.send('Performance.getMetrics')).metrics.map(t=>[t.name,t.value]))
 try{
  await session.send('Performance.enable')
  const before=await metrics()
  const result=await page.evaluate(async()=>{
   const gl=R.getContext(),ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
   const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
   const times=[],queries=[],N=5
   let valid=!!ext
   const pose=[camera.position.x,camera.position.y,camera.position.z,...camera.quaternion.toArray(),camera.fov].map(v=>+v.toFixed(4))
   for(let i=0;i<N;i++){
    await frame()
    const q=ext?gl.createQuery():null
    if(q)gl.beginQuery(ext.TIME_ELAPSED_EXT,q)
    const t=performance.now()
    R.render(scene,camera)
    times.push(performance.now()-t)
    if(q){gl.endQuery(ext.TIME_ELAPSED_EXT);queries.push(q)}
    if(ext&&gl.getParameter(ext.GPU_DISJOINT_EXT))valid=false
   }
   const median=a=>a.sort((a,b)=>a-b)[Math.floor(a.length/2)]
   let gpuMs=null
   if(valid&&queries.length===N){
    for(let i=0;i<12&&!gl.getQueryParameter(queries.at(-1),gl.QUERY_RESULT_AVAILABLE);i++)await frame()
    if(!gl.getParameter(ext.GPU_DISJOINT_EXT)&&queries.every(q=>gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE)))
     gpuMs=median(queries.map(q=>gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6))
   }
   for(const q of queries)gl.deleteQuery(q)
   return {pose,viewport:[gl.drawingBufferWidth,gl.drawingBufferHeight],frames:N,submitMs:median(times),gpuMs,geometries:R.info.memory.geometries,textures:R.info.memory.textures,calls:R.info.render.calls,triangles:R.info.render.triangles}
  })
  const after=await metrics()
  const row={code,kind,view,...result,heapBytes:after.JSHeapUsedSize??null,cpuMs:Number.isFinite(after.TaskDuration-before.TaskDuration)?1000*(after.TaskDuration-before.TaskDuration)/result.frames:null}
  const dest=path.resolve(process.env.CAMPUS_PROFILE)
  fs.mkdirSync(dest,{recursive:true})
  fs.writeFileSync(path.join(dest,[code,kind,view].join('-')+'.json'),JSON.stringify(row,null,2)+'\n')
  console.log('화면 부하',row)
 }finally{await session.detach()}
}
function compare(a,b){
 for(const k of ['code','kind','view','viewport','pose','frames'])if(JSON.stringify(a[k])!==JSON.stringify(b[k]))throw Error('성능 비교 조건 불일치 '+k)
 const result={}
 for(const k of ['cpuMs','submitMs','gpuMs','heapBytes','calls','triangles','geometries','textures']){
  const ok=Number.isFinite(a[k])&&Number.isFinite(b[k])
  result[k]={before:a[k],after:b[k],delta:ok?b[k]-a[k]:null}
 }
 return result
}
module.exports={capture,compare}
if(require.main===module){
 const read=f=>JSON.parse(fs.readFileSync(f,'utf8'))
 console.log(JSON.stringify(compare(read(process.argv[2]),read(process.argv[3])),null,2))
}
