const {chromium}=require('playwright'),assert=require('node:assert/strict')
async function run(){
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const p=await browser.newPage({viewport:{width:860,height:520}})
  const seen=new Map()
  await p.route(/(library\.json|dialogue\.json|chen_xiaoshi\.glb|13_performances\/.*\.mp3)$/,route=>{
   const url=route.request().url(),n=seen.get(url)||0
   seen.set(url,n+1)
   return n?route.continue():route.fulfill({status:503,body:''})
  })
  await p.goto((process.env.SERVER||'http://127.0.0.1:5173/')+'?play')
  await p.waitForFunction(()=>window.ready&&window.completeScene,null,{timeout:90000})
  await p.keyboard.press('k')
  await p.waitForFunction(()=>game.voiceReport.plays>0)
  for(const [url,count] of seen)assert(count>=2,url)
  assert(seen.size>=4)
  assert(await p.evaluate(async()=>!(await (await import('/src/actor.js')).loadPlayer()).face))
  assert.equal(await p.evaluate(()=>game.voiceReport.errors),0)
  console.log('Recovered catalog, voice bank, Cheng model and speech after simulated 503s')
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
