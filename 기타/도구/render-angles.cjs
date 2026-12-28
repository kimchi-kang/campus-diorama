const fs=require('fs'),path=require('url').pathToFileURL
const {chromium}=require(process.env.HOME+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=metal','--enable-gpu']})
 try{
 const page=await browser.newPage({viewport:{width:900,height:596},locale:'ko-KR',reducedMotion:'reduce'})
 page.on('pageerror',e=>{throw e})
 for(const key of process.argv.slice(2)){
 const [code,...ids]=key.split(':')
 if(!/^[a-z]+$/.test(code)||!ids.length||ids.some(n=>!/^\d+$/.test(n)))throw Error('예시: node 기타/도구/render-angles.cjs inu:5:7')
 const folder=require('../자료/학교.json')[code];if(!folder)throw Error('학교 코드 확인 '+code)
 const out=__dirname+'/../../학교별/'+folder+'/대조자료/model/';fs.mkdirSync(out,{recursive:true})
 await page.goto(path(require('./build-paths.cjs').indexFile(code)).href+'#'+code+'/b'+ids[0])
 await page.waitForFunction(()=>window.CAMPUS&&typeof frame==='function'&&frame.live,null,{timeout:55000})
 for(let n of ids)for(const side of ["west","south","roof","north"]){
 let i=parseInt(n)
 let jpg=await page.evaluate(({i,n,side})=>{
 if(!targets[i])throw Error('번호 확인 '+i)
 walking=false;choose(i);outline(-1);scene.background=sky
 const t=targets[i];cy=t.baseY+(t.top-t.baseY)*.46;zoom=fit()/Math.max(46,t.scale*.71)
 angle={west:-1.25,south:.23,north:2.91,roof:-.62}[side];pitch=side==='roof'?1.12:.22
 
 R.shadowMap.needsUpdate=true;draw();return R.domElement.toDataURL('image/jpeg',.91)
 },{i,n,side})
 fs.writeFileSync(out+code+n+'-'+side+'.jpg',Buffer.from(jpg.split(',')[1],'base64'));console.log(code,n)
 }
 }
 }finally{await browser.close()}
})()
