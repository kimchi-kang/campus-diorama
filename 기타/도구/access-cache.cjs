// 같은 학교 작업에서 실제 검수 화면이 계산한 출입구만 재사용한다.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const paths=require('./build-paths.cjs'),schools=require('../자료/학교.json')
const digest=(...parts)=>parts.reduce((h,v)=>h.update(v).update('\0'),crypto.createHash('sha256')).digest('hex')
function snapshot(code,verify=false){
 const job=paths.session(code)
 if(!job)return null
 const file=paths.indexFile(code),html=fs.readFileSync(file,'utf8')
 const base=path.join(__dirname,'../../학교별',schools[code],code)
 const raw=fs.readFileSync(base+'.json','utf8'),design=fs.readFileSync(base+'.js','utf8')
 if(verify){
  const contents=require('./campus-check.cjs').sources(html)
  if(contents.get('data-'+code)!==raw||contents.get('design-'+code)!==design)
   throw Error('출입구 대조 전 atlas.mjs 재빌드 필요 '+code)
 }
 return {file:path.join(job.dir,'출입구.json'),count:JSON.parse(raw).buildings.length,key:digest('v1',code,job.token,html,raw,design)}
}
const pair=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)
function valid(s,rows){
 return Array.isArray(rows)&&rows.length===s.count&&rows.every(t=>pair(t?.door)&&pair(t?.entry))
}
function lookup(code){
 try{
  const s=snapshot(code)
  if(!s)return null
  const {rows,checksum}=JSON.parse(fs.readFileSync(s.file,'utf8'))
  if(valid(s,rows)&&checksum===digest(s.key,JSON.stringify(rows)))return rows
 }catch{}
 return null
}
function remember(code,before,values){
 if(!before)return false
 const s=snapshot(code,true)
 if(!s||before.key!==s.key)throw Error('출입구 계산 중 빌드 변경. 다시 확인하세요.')
 const rows=values.slice(0,s.count)
 if(!valid(s,rows))return false
 const tmp=s.file+'.tmp-'+process.pid
 fs.writeFileSync(tmp,JSON.stringify({rows,checksum:digest(s.key,JSON.stringify(rows))}),{flag:'wx'})
 fs.renameSync(tmp,s.file)
 return true
}
module.exports={snapshot,lookup,remember}
