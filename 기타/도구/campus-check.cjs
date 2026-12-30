// 전용 빌드에서는 다른 학교의 편집 중인 원본 대신 빌드 시점과 같은 기준본을 읽는다.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib')
const {session,appDir,state}=require('./build-paths.cjs')
const schools=require('../자료/학교.json')
const read=p=>fs.readFileSync(p,'utf8')
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const samples={pnu:17,knu:1,inu:2,pknu:3,seoultech:5,cnu:4,jnu:6,cbnu:14,kangwon:4,jbnu:22}
// 빌드에 gzip으로 들어간 자료를 풀어 id별로 돌려준다.
function sources(html){
 return new Map(Array.from(html.matchAll(/<script id="([^"]+)" type="application\/gzip">([^<]*)<\/script>/g),m=>[m[1],zlib.gunzipSync(Buffer.from(m[2],'base64')).toString('utf8')]))
}
function inventory(active,withDesign=false){
 const snapshot=active&&session(active)
 const entries=new Map()
 for(const [code,name] of Object.entries(schools)){
  const file=snapshot&&active!==code?path.join(state,'기준',code+'.json'):path.join(__dirname,'../../학교별',name,code+'.json')
  const raw=read(file),d=JSON.parse(raw)
  if(code==='gnu'&&!d.buildings.length)continue
  const sample=samples[code]??0
  check(code===d.id&&d.buildings.length>sample&&d.buildings.length===d.comparison.length,code+' 코드·건물·대조 기록 확인')
  require("../앱/precision.js").prepare(structuredClone(d))
  const titles=d.buildings.map(([title],i)=>title||'이름 미등록 건물 '+(i+1))
  const design=file.slice(0,-5)+'.js'
  entries.set(code,{sample,titles,raw,design:withDesign&&fs.existsSync(design)?read(design):undefined})
 }
 // 이전 원장에서 보장하던 최소 건물 수는 계속 검증한다.
 check(Object.keys(samples).reduce((sum,k)=>sum+(entries.get(k)?.titles.length??0),0)>=1177&&entries.get('cnue')?.titles.length>=20,'기존 원장 건물 누락')
 if(active)check(entries.has(active),'검사 대상이 목록에 없음')
 return entries
}
function cards(entries,codes){
 check(codes.length===entries.size&&new Set(codes).size===entries.size&&codes.every(k=>entries.has(k)),'캠퍼스 카드 누락·중복 또는 미등록 코드')
}
function ledger(entries,links){
 const counts=new Map()
 for(const [url,title] of links){
  const code=/^index\.html#([a-z]+)\/b\d+$/.exec(url)?.[1],i=counts.get(code)||0
  check(entries.has(code)&&url==='index.html#'+code+'/b'+i&&entries.get(code).titles[i]===title,'원장 순서·이름·링크 불일치 '+url)
  counts.set(code,i+1)
 }
 for(const [key,{titles}] of entries)check(counts.get(key)===titles.length,key+' 원장 건물 수 불일치')
}
function verify(code){
 const root=appDir(code),entries=inventory(code,true)
 const html=read(path.join(root,'index.html'))
 const list=JSON.parse(/\nconst LIST=(\[.*?\])\.sort\(/.exec(html)?.[1]??'null')
 check(Array.isArray(list),'첫 화면 목록 확인')
 cards(entries,list.map(v=>v.code))
 cards(entries,Array.from(html.matchAll(/<script id="data-([^"]+)"/g),m=>m[1]))
 const built=sources(html)
 for(const {code,count} of list){
  const {titles,raw,design}=entries.get(code)
  check(built.get('design-'+code)===design,code+' 건물 제작 코드가 원본과 다름')
  check(titles.length===count&&built.get('data-'+code)===raw,code+' 빌드 자료가 원본과 다름')
 }
 const rows=JSON.parse(/\nconst data=(\[.*\])\nfor\(const /.exec(read(path.join(root,'buildings.html')))?.[1]??'null')
 check(Array.isArray(rows),'원장 자료 확인')
 ledger(entries,rows.map(r=>[r[6],r[1]]))
 console.log('정적 대조 통과',entries.size,'캠퍼스',rows.length,'동·시설')
 return entries
}
module.exports={cards,ledger,inventory,verify,sources}
if(require.main===module)verify(process.argv[2])
