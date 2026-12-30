// 학교별 작업 중에는 같은 작업번호로 만든 화면만 열 수 있다.
const fs=require('node:fs'),path=require('node:path')
const {spawnSync}=require('node:child_process')
const schools=require('../자료/학교.json')
const root=path.resolve(__dirname,'../..'),state=path.join(root,'기타/병렬')
function guard(tool){
 if(process.env.CAMPUS_TOOL===tool || (tool==='atlas' && process.env.CAMPUS_PACKAGE_ROOT?.normalize()===root.normalize() && process.argv.length===2))return
 const result=spawnSync('python3',[path.join(__dirname,'work.py'),tool,...process.argv.slice(2)],{stdio:'inherit'})
 if(result.error)throw result.error
 process.exit(result.status??1)
}
function session(code){
 if(!Object.hasOwn(schools,code))throw Error('학교 코드 확인')
 const marker=path.join(state,code+'.active')
 if(!fs.existsSync(marker))return null
 const token=fs.readFileSync(marker,'utf8')
 if(!/^[a-f0-9]{16}$/.test(token))throw Error('작업번호 확인')
 return {dir:path.join(state,code),token,since:Math.floor(fs.statSync(marker).mtimeMs)}
}
function appDir(code){
 const job=code&&session(code)
 if(!job){
  if(fs.existsSync(state)&&fs.readdirSync(state).some(name=>name.endsWith('.active')))
   throw Error('작업 중에는 등록한 학교 코드로 검수하세요.')
  return path.join(root,'기타/앱')
 }
 const stamp=path.join(job.dir,'작업번호')
 if(!fs.existsSync(stamp)||fs.readFileSync(stamp,'utf8')!==job.token)
  throw Error('학교 화면을 먼저 빌드하세요. node 기타/도구/atlas.mjs '+code)
 return job.dir
}
const indexFile=code=>path.join(appDir(code),'index.html')
// 마감과 무관한 진단은 명시적으로 선택해야 한다. 잘못된 호출은 브라우저 시작 전에 중단한다.
function inspection(codes,diagnose,fromReview=false){
 if(!codes.length){appDir();return}
 for(const code of codes){
  if(session(code)&&!diagnose&&!fromReview)
   throw Error('제작 중에는 batch 또는 finish로 함께 마감하세요. 별도 진단이 필요한 경우만 --diagnose 추가')
  appDir(code)
 }
}
module.exports={guard,session,appDir,indexFile,state,inspection}
