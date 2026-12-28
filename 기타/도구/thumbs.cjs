// 첫 화면 사진(학교별/<학교>/<코드>.jpg)을 새로 찍는다. 찍은 뒤 node 기타/도구/atlas.mjs로 다시 묶는다. 사용법: node 기타/도구/thumbs.cjs [학교 코드…]
const {chromium}=require(process.env.HOME+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
;(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=metal','--enable-gpu']})
const all='knu kangwon seoultech pnu pknu cbnu jbnu jnu inu cnu cnue'.split(' '),list=process.argv.length>2?process.argv.slice(2):all
for(const id of list){
 const page=await browser.newPage({viewport:{width:1400,height:1000}});page.on('pageerror',e=>console.log(id,e.message))
 await page.goto(require('url').pathToFileURL(__dirname+'/../앱/index.html').href+'#'+id);await page.waitForFunction(()=>window.CAMPUS&&typeof frame==='function'&&frame.live,null,{timeout:60000})
 await page.addStyleTag({content:'body>*:not(canvas){display:none!important}'})
 // 본부를 가운데 두고 비스듬히 내려다본다.
 await page.evaluate(()=>{const b=targets[Math.max(0,primary)];view(false);cx=b.x*.8;cz=b.z*.8;cy=level(cx,cz);angle=Math.atan2(b.entry[0]-b.door[0],b.entry[1]-b.door[1])+.45;pitch=.5;zoom=D.id==='cnue'?2.05:2.5*S/1500;draw()})
 await page.waitForTimeout(250);await page.screenshot({path:__dirname+'/../../학교별/'+require('../자료/학교.json')[id]+'/'+id+'.jpg',type:'jpeg',quality:74});await page.close()
}
await browser.close()})()
