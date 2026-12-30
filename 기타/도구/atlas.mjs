import spec from '../앱/precision.js'
import {readFileSync as read,writeFileSync,existsSync,renameSync,mkdirSync} from 'node:fs'
import paths from './build-paths.cjs'
import {join} from 'node:path'
import {gzipSync,gunzipSync} from 'node:zlib'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../..',import.meta.url)))
paths.guard('atlas')
const target=process.argv[2],job=target&&paths.session(target)
if(target&&!job)throw Error('등록되지 않은 학교')
const output=job?job.dir:'기타/앱'
const write=(name,text)=>{
 const dest=join(output,name),temp=dest+'.tmp-'+process.pid
 if(name!=='작업번호'&&existsSync(dest)&&read(dest,'utf8')===text)return
 writeFileSync(temp,text,{flag:'wx'})
 renameSync(temp,dest)
}
// 학교 코드와 폴더 이름은 기타/자료/학교.json에 있다.
// 첫 화면에 보이는 버전. 릴리즈할 때 기타/자료/버전.json만 고친다.
const release=JSON.parse(read('기타/자료/버전.json','utf8'))
if(!/^\d+\.\d+\.\d+$/.test(release.version)||!/^\d{4}-\d{2}-\d{2}$/.test(release.date))throw Error('버전.json 형식 확인')
const folders=JSON.parse(read('기타/자료/학교.json','utf8')),app='기타/앱/',own=(code,ext)=>
 job&&target!==code?join(paths.state,'기준',code+'.'+ext):`학교별/${folders[code]}/${code}.${ext}`
const schools=[
['kangwon','강원대학교','춘천'],
['gangneung','강원대학교','강릉'],['wonju','강원대학교','원주'],['samcheok','강원대학교','삼척'],['dogye','강원대학교','도계'],
['knu','경북대학교','대구'],['korea','고려대학교','서울'],['seoultech','서울과학기술대학교','서울'],['pnu','부산대학교','부산'],['pknu','국립부경대학교','대연'],['cbnu','충북대학교','개신'],['jbnu','전북대학교','전주'],['jnu','전남대학교','용봉'],['inu','인천대학교','송도'],['cnu','충남대학교','대덕'],['cnue','춘천교육대학교','석사동'],['gnu','경상국립대학교','가좌']]
// 화면(app.html)에 엔진 코드와 모든 학교의 자료를 모두 넣어 index.html 하나로 만든다.
// 글자 자료는 무손실 gzip으로 줄여 넣고, 화면을 열 때 고른 학교 것만 푼다.
// 학교 전용 연속 빌드만 이전 압축 블록을 재사용한다. 수정 시각 대신 풀어낸 내용으로 검증한다.
const previous=new Map(),index=join(output,'index.html')
let reused=0,compressed=0
if(job&&existsSync(index)){
 const html=read(index,'utf8')
 for(const [,id,encoded] of html.matchAll(/<script id="([\w-]+)" type="application\/gzip">([a-zA-Z0-9+/=]+)<\/script>/g))previous.set(id,encoded)
}
function block(id,text){
 let encoded=previous.get(id)
 if(encoded){
  try{
   const bytes=Buffer.from(text)
   if(!gunzipSync(Buffer.from(encoded,'base64'),{maxOutputLength:bytes.length+1}).equals(bytes))encoded=null
  }catch{encoded=null}
 }
 if(encoded)reused++
 else{encoded=gzipSync(text,{level:9}).toString('base64');compressed++}
 return '<script id="'+id+'" type="application/gzip">'+encoded+'</script>\n'
}
const engine=['precision','detail','material','facade','scenery','landscape','realism','blueprint'].map(f=>read(app+f+'.js','utf8')).join('\n')
let sources=block('lib-three',read(app+'three.min.js','utf8'))+block('engine','const D=window.CAMPUS;\n'+engine+'\n/*DESIGNS*/\n'+read(app+'world.js','utf8')+'\n'+read(app+'controls.js','utf8'))
const list=[],rows=[]
if(schools.length!==Object.keys(folders).length||new Set(schools.map(([id])=>id)).size!==schools.length||schools.some(([id])=>!Object.hasOwn(folders,id)))throw Error('캠퍼스 목록과 폴더 등록 확인')
if(job){
 mkdirSync(output,{recursive:true})
 // 빌드가 실패하면 이전 화면을 새 결과로 검수하지 못하게 한다.
 write('작업번호','')
 execFileSync(process.execPath,['--check',own(target,'js')],{stdio:'inherit'})
}
for(const [code,name,campus] of schools){
 const data=read(own(code,'json'),'utf8'),design=own(code,'js'),thumb=own(code,'jpg')
 const d=JSON.parse(data)
 spec.prepare(d)
 if(code==='gnu'&&!d.buildings.length)continue
 if((!job&&!d.buildings.length)||d.buildings.length!==d.comparison.length)throw Error(code+' 건물과 대조 자료 확인')
 if(d.id!==code)throw Error(code+' 자료의 학교 코드 불일치')
 sources+=block('data-'+code,data)
 if(existsSync(design))sources+=block('design-'+code,read(design,'utf8'))
 list.push({code,name,campus,count:d.buildings.length,image:existsSync(thumb)?'data:image/jpeg;base64,'+read(thumb).toString('base64'):''})
 d.buildings.forEach(([title,n],i)=>{
 const ref=d.comparison[i]
 rows.push([schools.some(([id,title])=>id!==code&&title===name)?name+' '+campus:name,title||'이름 미등록 건물 '+(i+1),n||'',ref.state,ref.roof,ref.src,'index.html#'+code+'/b'+i,ref.angles||[]])
 })
}
write('index.html',read(app+'app.html','utf8').replaceAll('/*VERSION*/',release.version).replaceAll('/*DATE*/',release.date).replace('<!--SOURCES-->',()=>sources).replace('/*LIST*/[]',()=>JSON.stringify(list)))
write('buildings.html',`<!DOCTYPE html><html lang="ko"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>건물별 대조 기록</title><style>
body{max-width:1120px;margin:4vw auto;font:15px system-ui;color:#14223d;padding:16px;background:#f8faf9}a{color:#24489c}h1{font-size:30px}p{line-height:1.7}input,select{padding:12px;max-width:90%;font:inherit;border:1px solid #ccc;border-radius:7px;margin:4px 6px 8px 0}table{width:100%;border-collapse:collapse;background:white}td,th{text-align:left;padding:12px;border-bottom:1px solid #dbe5e2}th{position:sticky;top:0;background:#24489c;color:white}i{display:inline-block;width:22px;height:16px;border-radius:3px;vertical-align:middle}section{overflow:auto;max-height:68vh}small{font-size:13px;color:#3f6a61}</style>
<a href="index.html">← 캠퍼스 디오라마</a><h1>건물별 대조 기록</h1>
<p>건물 이름을 선택하면 입구 주변의 3D 모형이 열립니다. 지붕 색은 위성영상 표본 또는 사진에 따른 추정입니다. 사진과 로드뷰는 촬영 당시의 모습이며, 일부 주변 건물과 수목도 포함됩니다.</p>
<p><small>로드뷰 육안 참고, 네이버 거리뷰 참고, 공식 사진 참고, 외관 사진 참고는 사진을 직접 보고 재질과 입면을 정한 건물입니다. 로드뷰 가림과 지붕 색 표본은 외벽을 확인하지 못해 가까운 확인 건물의 재질로 추정했습니다. 고려대 서울캠퍼스 미검수 건물은 지도와 추정 층수를 포함합니다. 다른 캠퍼스의 층수는 지도·공식 안내·주소 건물 자료와 대조한 값입니다. 윤곽 대조는 외관을 추정한 건물입니다. 추가 자료는 사진에서 확인 가능한 면에 한해 기록했습니다. 공식 사진의 촬영일은 불명입니다.</small></p>
<select id="uni" aria-label="대학교"><option value="">전체 대학</option></select><select id="statusFilter" aria-label="참고 자료"><option value="">전체 자료</option></select>
<input type="search" id="term" placeholder="건물 이름 검색"><b id="amount"></b>
<section><table><thead><tr><th>대학</th><th>건물 · 걷기</th><th>지도 층수</th><th>지붕</th><th>대조 상태</th><th>자료</th></tr></thead><tbody id="items"></tbody></table></section>
<script>
const data=${JSON.stringify(rows).replaceAll('<','\\u003c')}
for(const [select,i] of [[uni,0],[statusFilter,3]])for(const s of new Set(data.map(row=>row[i])))select.add(new Option(s,s))
function refresh(){
 items.replaceChildren()
 for(const [school,name,n,state,color,url,link,angles] of data){
 if(uni.value&&uni.value!==school||statusFilter.value&&state!==statusFilter.value||!name.toLowerCase().includes(term.value.trim().toLowerCase()))continue
 const tr=items.insertRow()
 tr.insertCell().textContent=school
 const a=document.createElement('a');a.href=link;a.textContent=name;tr.insertCell().append(a)
 tr.insertCell().textContent=n?n+'층':'—'
 const swatch=document.createElement('i');swatch.style.background=color;swatch.title=color;tr.insertCell().append(swatch)
 tr.insertCell().textContent=state
 const ref=tr.insertCell()
 if(url){const source=document.createElement('a');source.href=url;source.target='_blank';source.rel='noopener';source.textContent=url.includes('kakao')?'카카오 ↗':'사진 ↗';ref.append(source)}
 for(const angle of angles){
 const src=document.createElement('a');src.target='_blank';src.href=angle.url;src.rel='noopener';src.textContent=angle.source+' ↗';src.title=angle.note
 const note=document.createElement('small');note.textContent=angle.note;note.style.cssText='display:block;white-space:normal;max-width:24em;line-height:1.4'
 ref.append(document.createElement('br'),src,note)
 }
 }
 amount.textContent=items.rows.length+'동'
}
uni.onchange=statusFilter.onchange=term.oninput=refresh;refresh()
</script></html>`)
if(job){
 write('작업번호',job.token)
 console.log('압축 재사용',reused,'새 압축',compressed)
 console.log(join(output,'index.html')+'#'+target)
}
