// 브라우저를 쓰는 명령만 실행 시점에 Playwright를 불러온다.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path')

function resolvePlaywright(env=process.env,home=os.homedir(),resolve=require.resolve){
 const candidates=env.CAMPUS_PLAYWRIGHT?[path.resolve(env.CAMPUS_PLAYWRIGHT)]:[
  'playwright',
  path.join(home,'.cache/campus-browser/node_modules/playwright'),
  path.join(home,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
 ]
 for(const name of candidates){
  try{return resolve(name)}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e}
 }
 throw Error('Playwright 설치 또는 CAMPUS_PLAYWRIGHT 확인. 설치 명령은 bash 기타/도구/setup-browser.sh')
}
function executable(file){
 try{fs.accessSync(file,fs.constants.X_OK);return fs.statSync(file).isFile()}catch{return false}
}
function options(bundled,env=process.env,platform=process.platform,exists=executable){
 const mac=platform==='darwin'
 const mode=env.CAMPUS_RENDERER||(mac?'metal':'swiftshader')
 const args={metal:['--use-angle=metal','--enable-gpu'],swiftshader:['--use-gl=angle','--use-angle=swiftshader'],auto:[]}
 if(!Object.hasOwn(args,mode)||(!mac&&mode==='metal'))throw Error('CAMPUS_RENDERER 확인. auto, swiftshader 또는 맥의 metal 사용')
 const config={headless:true,args:args[mode]}
 if(env.CAMPUS_BROWSER_PATH){
  const file=path.resolve(env.CAMPUS_BROWSER_PATH)
  if(!exists(file))throw Error('CAMPUS_BROWSER_PATH 실행 파일과 권한 확인')
  // 기본 브라우저 실행기와 Safari 경로(별칭 포함)는 자식 프로세스를 만들기 전에 거부한다.
  const resolved=fs.existsSync(file)?fs.realpathSync(file):file
  for(const candidate of [file,resolved]){
   const name=path.basename(candidate)
   if(/(?:^|\/)safari(?:\.app| technology preview(?:\.app)?)?(?:\/|$)/i.test(candidate)||
      /^(open|osascript|xdg-open|safaridriver)$/i.test(name)||
      (mac&&!/^(Google Chrome( for Testing| Beta| Dev| Canary)?|Chromium|chrome|chrome-headless-shell|headless_shell)$/i.test(name)))
    throw Error('CAMPUS_BROWSER_PATH는 Chrome·Chromium 실행 파일만 지정하세요. Safari·기본 브라우저 자동 실행 금지')
  }
  return {...config,executablePath:file}
 }
 if(mac&&exists('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'))return {...config,channel:'chrome'}
 if(exists(bundled))return {...config,channel:'chromium'}
 if(!mac){
  const file=['/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium','/usr/bin/chromium-browser'].find(exists)
  if(file)return {...config,executablePath:file}
 }
 // 헤드리스 전용 Chromium만 설치한 환경은 Playwright 기본 경로를 쓴다.
 return config
}
async function launchBrowser(){
 const {chromium}=require(resolvePlaywright())
 const config=options(chromium.executablePath())
 const env={...process.env}
 delete env.VWORLD_API_KEY
 delete env.CAMPUS_KEY_FILE
 try{return await chromium.launch({...config,env})}
 catch(cause){throw Error('브라우저 실행 실패. 설치와 시스템 라이브러리, 실행 권한을 확인하세요. bash 기타/도구/setup-browser.sh',{cause})}
}
// 도구가 직접 연 로컬 장면만 정리한다. 마지막 프레임을 읽은 뒤 GPU 자원을 반납한다.
async function closeScene(page){
 try{
  await page.evaluate(()=>{
   if(typeof R!=='undefined'&&R?.isWebGLRenderer){
    R.dispose()
    R.forceContextLoss()
   }
  })
 }finally{await page.close()}
}
module.exports={launchBrowser,options,resolvePlaywright,closeScene}

if(require.main===module){
 ;(async()=>{
  const browser=await launchBrowser()
  try{
   const page=await browser.newPage()
   const renderer=await page.evaluate(()=>{
    const gl=document.createElement('canvas').getContext('webgl2')
    if(!gl)throw Error('WebGL 2를 사용할 수 없습니다. CAMPUS_RENDERER와 브라우저 설정을 확인하세요.')
    const info=gl.getExtension('WEBGL_debug_renderer_info')
    return gl.getParameter(info?info.UNMASKED_RENDERER_WEBGL:gl.RENDERER)
   })
   console.log(process.platform,browser.version(),'WebGL 2',renderer)
  }finally{await browser.close()}
 })().catch(e=>{console.error(e.message,e.cause?.message.split('\n')[0]||'');process.exitCode=1})
}
