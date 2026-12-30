// 첫 화면 사진(학교별/<학교>/<코드>.jpg)을 새로 찍는다. 찍은 뒤 등록한 학교 코드로 다시 빌드한다. 사용법: node 기타/도구/thumbs.cjs [학교 코드…]
require('./build-paths.cjs').guard('thumbs')
const {launchBrowser}=require('./browser.cjs')
;(async()=>{const browser=await launchBrowser()
try{
const all=Object.keys(require('../자료/학교.json')).filter(id=>process.argv.length>2||id!=='gnu'||require('../../학교별/경상대/gnu.json').buildings.length),list=process.argv.length>2?process.argv.slice(2):all
for(const id of new Set(list)){
 const page=await browser.newPage({viewport:{width:1400,height:1000}});page.on('pageerror',e=>console.log(id,e.message))
 await page.goto(require('url').pathToFileURL(require('./build-paths.cjs').indexFile(id)).href+'#'+id);await page.waitForFunction(()=>window.CAMPUS&&typeof frame==='function'&&frame.live,null,{timeout:60000})
 await page.addStyleTag({content:'body>*:not(canvas){display:none!important}'})
 // 본부를 가운데 두고 비스듬히 내려다본다.
 await page.evaluate(()=>{const b=targets[Math.max(0,primary)];view(false);cx=b.x*.8;cz=b.z*.8;cy=level(cx,cz);angle=Math.atan2(b.entry[0]-b.door[0],b.entry[1]-b.door[1])+.45;pitch=.5
 // 본관 정면과 양측 날개가 보이는 중앙광장 쪽 구도
 if(D.id==='korea'){
  angle-=.25;cx=b.x+Math.sin(angle)*13;cz=b.z+Math.cos(angle)*13;cy=b.baseY+6;pitch=.34;zoom=fit()/42
 }else zoom=D.id==='cnue'?2.05:Math.max(['gangneung','wonju','samcheok','dogye'].includes(D.id)?1.65:0,2.5*S/1500);draw()})
 await page.waitForTimeout(250);await page.screenshot({path:__dirname+'/../../학교별/'+require('../자료/학교.json')[id]+'/'+id+'.jpg',type:'jpeg',quality:74});await page.close()
}
}finally{await browser.close()}})()
