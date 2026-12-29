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
module.exports={launchBrowser,options,resolvePlaywright}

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
