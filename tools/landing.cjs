// Walk the shore, then use the observation scope in free roam and on a job.
process.env.PARAM='?first&light=2'
require('./chrome.cjs')(async({p,snap,key,wait,assert})=>{
const seek=async(a,b,u,y,w)=>{await p.evaluate(args=>game.look(...args),[a,b,u,y,w]);await wait(515)}
assert.deepEqual(await p.evaluate(()=>{
 let bad=[]
 for(let z of [79.02,81.54,85.12,87.013,93.671,98.74,100.52]){
  for(let x=-69;x>-78.76;x-=.108)if(!game.canStep(x,z,x-.108,z))bad.push([x,z,'west'])
 }
 for(let z=76.61;z<103.42;z+=.086)if(!game.canStep(-78.752,z,-78.752,z+.086))bad.push([-78.752,z,'walk'])
 return [bad.length,bad.slice(0,10)]
}),[0,[]])
for(let k=0;k<2;k++){
 if(k)await p.evaluate(()=>game.journal.opening(0))
 if(k){
  await p.locator('#fastForward').waitFor({state:'visible'})
  await p.locator('#fastForward').click()
  await p.waitForFunction(()=>game.journal.status.case==='01'&&!document.body.classList.contains('directing'))
 }
 await seek(-78.262,87.719,-79.498,-1.649,87.78)
 const now=()=>p.evaluate(()=>[game.photos.count,game.player.toArray(),game.localAction?.verb,game.journal.status,game.finder.status])
 const status=await now()
 assert.equal(status[2],'Look through the scope')
 assert.equal(status[3].case,k?'01':undefined)
 await key('e')
 await snap('scope'+k,850)
 assert.equal((await now())[4].mm,100)
 await key('Space');await wait(416);await key('c');await wait(443)
 const result=await now()
 assert.equal(result[4].active,false)
 assert.equal(result[0],k+1)
 assert.deepEqual(result[1],status[1])
 assert.equal(result[3].photos,0)
 console.log('Scope and album passed',k?'during the case':'in free roam')
}

}).catch(e=>{console.error(e);process.exitCode=1})
