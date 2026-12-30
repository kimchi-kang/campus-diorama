// --walk를 더하면 모형을 다시 열지 않고 같은 건물의 보행 화면도 기존 위치에 저장한다.
const args=process.argv.slice(2),walk=args.includes('--walk')
require('./render-check.cjs').capture(args.filter(v=>v!=='--walk'),walk?'both':'angles')
 .catch(e=>{console.error(e.message);process.exitCode=1})
