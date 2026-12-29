const fs=require('fs'),path=require('url').pathToFileURL
const {launchBrowser}=require('./browser.cjs')
;(async()=>{
 const browser=await launchBrowser()
 try{
 const page=await browser.newPage({viewport:{width:900,height:596},locale:'ko-KR',reducedMotion:'reduce'})
 page.on('pageerror',e=>{throw e})
 for(const key of process.argv.slice(2)){
 const [code,...ids]=key.split(':')
 if(!/^[a-z]+$/.test(code)||!ids.length||ids.some(n=>!/^\d+$/.test(n)))throw Error('예시: node 기타/도구/render-check.cjs inu:5:7')
 const folder=require('../자료/학교.json')[code];if(!folder)throw Error('학교 코드 확인 '+code)
 const out=__dirname+'/../../학교별/'+folder+'/대조자료/render/';fs.mkdirSync(out,{recursive:true})
 await page.goto(path(require('./build-paths.cjs').indexFile(code)).href+'#'+code+'/b'+ids[0])
 await page.waitForFunction(code=>window.CAMPUS?.id===code&&typeof frame==='function'&&frame.live,code,{timeout:55000})
 for(let n of ids){
 let i=parseInt(n)
 let jpg=await page.evaluate(({i,n})=>{
 if(!targets[i])throw Error('번호 확인 '+i)
 walking=false;choose(i);walk()
 R.shadowMap.needsUpdate=true;draw();return R.domElement.toDataURL('image/jpeg',.91)
 },{i,n})
 fs.writeFileSync(out+code+n+'.jpg',Buffer.from(jpg.split(',')[1],'base64'));console.log(code,n)
 }
 }
 }finally{await browser.close()}
})()
