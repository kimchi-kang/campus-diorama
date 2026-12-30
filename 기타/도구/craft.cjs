// 읽기 전용 시작안·변경 영향·점검 도구. 실제 승인과 원본 편집은 별도 절차로 한다.
const fs=require('node:fs'),path=require('node:path'),{isDeepStrictEqual:equal}=require('node:util')
const schools=require('../자료/학교.json'),spec=require('../앱/precision.js')
const sides=['front','left','right','back','roof','entry','color']
function load(code){
 if(!Object.hasOwn(schools,code))throw Error('학교 코드 확인')
 return JSON.parse(fs.readFileSync(path.join(__dirname,'../../학교별',schools[code],code+'.json'),'utf8'))
}
function segment([x,z],[a,b],[c,d]){
 const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
 return Math.hypot(x-a-u*t,z-b-v*t)
}
function inside([x,z],p){
 let yes=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const [a,b]=p[i],[c,d]=p[j]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)yes=!yes
 }
 return yes
}
function survey(raw,detail=false){
 const D=structuredClone(raw),p=spec.prepare(D),needs=[],widthFallback=[],changed=[],gaps=[],risks=[],automatic=[]
 const records=new Map((p.reviews||[]).map(v=>[v.id,v]))
 D.buildings.forEach((b,id)=>{
  const r=records.get(id),missing=sides.filter(k=>r?.[k]?.status!=='일치')
  if(missing.length)needs.push({id,name:b[0],missing})
 })
 const routes=[]
 for(const [id,[w,line,o]] of D.roads.entries()){
  if(spec.hidden(o))continue
  if(!o?.kind||o.kind==='track')widthFallback.push(id)
  const drive=spec.vehicle(w,o)
  if(drive!==(w>=4))changed.push(id)
  routes.push({id,line,drive,w,o})
  if(drive&&w>=5)automatic.push(id)
 }
 if(detail){
  // 가까운 끝점 사이의 단절 후보만 뽑는다. 막다른 길·입체교차는 현장에서 재판정한다.
  for(const road of routes)for(const end of [0,-1]){
   const pos=road.line.at(end)
   let best=2.5,other
   for(const q of routes){
    if(q===road||q.drive!==road.drive)continue
    for(let i=1;i<q.line.length;i++){
     const a=q.line[i-1],b=q.line[i]
     if(pos[0]<Math.min(a[0],b[0])-best||pos[0]>Math.max(a[0],b[0])+best||pos[1]<Math.min(a[1],b[1])-best||pos[1]>Math.max(a[1],b[1])+best)continue
     const d=segment(pos,a,b)
     if(d<best){best=d;other=q.id}
    }
    if(best<.35)break
   }
   if(best>=.35&&other!==undefined)gaps.push({id:road.id,end,other,at:pos,metres:+best.toFixed(2)})
  }
 }
 const items=p.fixtures||[]
 for(const [i,f] of items.entries()){
  const [x,z]=f.at
  for(const g of items.slice(0,i))if(Math.hypot(g.at[0]-x,g.at[1]-z)<.55)risks.push([f.id,g.id,'시설 근접'])
  if(f.kind==='tree'&&D.trees.some(([a,b])=>Math.hypot(a-x,b-z)<1&&Math.hypot(a-x,b-z)>=.35))risks.push([f.id,'기존 나무 근접'])
  if(!inside(f.at,D.edge))risks.push([f.id,'경계 밖'])
  if(!['parking','garage'].includes(f.kind)){
   for(const q of routes)if(q.drive&&q.line.slice(1).some((b,j)=>segment(f.at,q.line[j],b)<(q.o?.widths?Math.max(q.o.widths[j],q.o.widths[j+1]):q.w)/2)){risks.push([f.id,'차도 간섭 후보',q.id]);break}
  }
  if(f.kind==='garage'&&f.drop/f.length>.2)risks.push([f.id,'진입 경사 20% 초과 · 현장 확인'])
 }
 const summary={code:D.id,buildings:D.buildings.length,fullyRecorded:D.buildings.length-needs.length,noReview:D.buildings.length-records.size,estimated:D.comparison.filter(q=>q.guess).length,roads:D.roads.length,widthFallback:widthFallback.length,kindOverrides:changed,automaticLampRoutes:automatic.length,treePoints:D.trees.length,explicitFixtures:items.length,risks:risks.length}
 if(detail)return {summary,needs,widthFallback,automaticLampRoutes:automatic,possibleGaps:gaps,risks,sourceGroups:groupSources(p)}
 return summary
}
function groupSources(p){
 const groups=new Map()
 for(const [name,items] of Object.entries(p))if(Array.isArray(items))for(const item of items){
  if(!groups.has(item.source))groups.set(item.source,[])
  groups.get(item.source).push(name+'/'+item.id)
 }
 return [...groups].filter(([,ids])=>ids.length>1)
}
function impact(old,next){
 if(old.id!==next.id)throw Error('다른 학교와 비교할 수 없습니다.')
 const a=structuredClone(old),b=structuredClone(next),left=spec.prepare(a),right=spec.prepare(b)
 const changed=new Set(),roads=new Set(),affected=new Set()
 const ignore=new Set(['precision','buildings','comparison','roads'])
 let full=[...new Set([...Object.keys(a),...Object.keys(b)])].some(k=>!ignore.has(k)&&!equal(a[k],b[k]))
 for(const key of ['terrain','water','junctions','crossings','fixtures','exclude'])if(!equal(left[key],right[key]))full=true
 for(const key of ['buildings','areas','roads'])if(a[key].length>b[key].length)throw Error(key+' 삭제 확인')
 const before=new Map((left.buildings||[]).map(v=>[v.id,v])),after=new Map((right.buildings||[]).map(v=>[v.id,v]))
 const near=(p,buf)=>{
  const x=p.map(q=>q[0]),z=p.map(q=>q[1]),l=Math.min(...x)-buf,r=Math.max(...x)+buf,t=Math.min(...z)-buf,v=Math.max(...z)+buf
  b.buildings.forEach(([,,poly],id)=>{
   if(![q=>q[0]<l,q=>q[0]>r,q=>q[1]<t,q=>q[1]>v].some(test=>poly.every(test)))affected.add(id)
  })
 }
 b.buildings.forEach((row,id)=>{
  const first=before.get(id),second=after.get(id)
  if(equal(a.buildings[id],row)&&equal(a.comparison[id],b.comparison[id])&&equal(first,second))return
  changed.add(id)
  if(!equal(a.buildings[id],row)||!equal(a.comparison[id],b.comparison[id])||!equal(first?.doors,second?.doors)||!equal(first?.height,second?.height)||!equal(first?.parts,second?.parts)){
   near(row[2],50)
   if(a.buildings[id])near(a.buildings[id][2],50)
  }
 })
 b.roads.forEach((r,id)=>{
  if(equal(r,a.roads[id]))return
  roads.add(id)
  for(const item of [r,a.roads[id]])if(item)near(item[1],50+Math.max(item[0],...item[2]?.widths||[])/2)
 })
 return {code:b.id,full,buildings:[...changed],roads:[...roads],check:full?b.buildings.map((_,i)=>i):[...new Set([...changed,...affected])].sort((a,b)=>a-b),mode:full?'full':roads.size||affected.size?'zone':changed.size?'building':'none'}
}
function template(data,i){
 const b=data.buildings[i]
 if(!b)throw Error('건물 번호 확인')
 const source='근거 ID를 입력하세요'
 return {version:1,routes:[],terrain:[],water:[],junctions:[],crossings:[],fixtures:[],exclude:[],buildings:[{id:i,mode:'replace',source,height:null,wall:{color:null,roughness:.82,metalness:0,pattern:'plain'},roof:null,faces:b[2].map((_,edge)=>({edge,windows:[]})),doors:[],parts:[]}],reviews:[{id:i,source,...Object.fromEntries(sides.map(k=>[k,{status:'미확인',note:'현장 확인 전'}]))}]}
}
// 같은 전용 빌드의 동별 현황과 학교 전체 검사를 한 번에 요청한다.
// 장면 메모리를 중복 보유하지 않도록 무거운 검사는 별도 프로세스에서 순서대로 마친다.
function preflight(code,ids){
 const d=load(code)
 if(!ids.length||ids.some(i=>!/^(0|[1-9]\d*)$/.test(i)||!d.buildings[+i]))throw Error('검사할 건물 번호 확인')
 const list=[...new Set(ids.map(Number))]
 const access=require('./access-cache.cjs'),before=access.snapshot(code,true)
 if(!before)throw Error('해당 학교 등록과 전용 빌드 필요')
 const {execFileSync}=require('node:child_process')
 const run=file=>execFileSync(process.execPath,[path.join(__dirname,file+'-check.cjs'),code],{encoding:'utf8'}).trim()
 const campus=run('campus'),geometry=JSON.parse(run('geometry')),scene=JSON.parse(run('scene'))
 const after=access.snapshot(code,true)
 if(!after||before.key!==after.key)throw Error('검사 중 전용 빌드 변경')
 const report=survey(d,true)
 return {code,targets:list.map(id=>({id,title:d.buildings[id][0]})),summary:report.summary,
  needs:report.needs.filter(v=>list.includes(v.id)),campus,geometry,scene}
}
module.exports={survey,impact,template,load,preflight}
if(require.main===module)try{
 const [action,code,arg]=process.argv.slice(2)
 const print=s=>console.log(JSON.stringify(s,null,2))
 const read=p=>JSON.parse(fs.readFileSync(p,'utf8'))
 if(action==='report'&&code==='--all'){
  for(const id of Object.keys(schools))console.log(JSON.stringify(survey(load(id))))
 }else if(action==='report')print(survey(load(code),true))
 else if(action==='preflight'){
  if(process.argv.at(-1)!=='--diagnose')throw Error('학교 전체 사전 검사는 진단이 필요할 때만 마지막에 --diagnose 추가')
  print(preflight(code,process.argv.slice(4,-1)))
 }
 else if(action==='template')print(template(load(code),Number(arg)))
 else if(action==='check'){
  const d=load(code)
  if(arg)d.precision=read(arg)
  print(survey(d,true))
 }else if(action==='diff')print(impact(read(arg),load(code)))
 else throw Error('craft.cjs report 학교코드|--all / template 코드 동번호 / check 코드 [정밀자료.json] / diff 코드 이전학교.json / preflight 코드 동번호 [동번호 ...] --diagnose')
}catch(e){console.error(e.message);process.exitCode=1}
