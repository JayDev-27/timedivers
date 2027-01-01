// Open a clean profile for local playback checks. No network access is required.
const { chromium } = require('playwright')
const fs = require('node:fs'), path = require('node:path')
const assert = require('node:assert/strict')
module.exports = async function run(test,options={}) {
 const {W=1120,H=656,PARAM='',PREFIX='',BROWSER='chrome',OUTPUT='output/checks',SERVER='http://127.0.0.1:5173/'}=process.env
 const browser=await chromium.launch({channel:BROWSER==='bundled'?undefined:BROWSER,headless:true,args:['--enable-unsafe-swiftshader']})
 const failures=[],out=path.resolve(options.out||OUTPUT)
 fs.mkdirSync(out,{recursive:true})
 try{
  const p=await browser.newPage({viewport:{width:+W,height:+H}})
  p.on('console',m=>{if(m.type()==='error'||m.type()==='warning'){console.log(m.type()+' '+m.text().slice(0,1200));if(m.type()==='error')failures.push(m.text())}})
  p.on('pageerror',e=>{console.error(e.stack);failures.push(e.message)})
  // references/ is optional and absent from the public build, so its 404s are expected.
  p.on('response',r=>{if(!r.ok()&&r.status()!==304&&!r.url().includes('/references/')){console.error(r.status()+' '+r.url());failures.push(r.url())}})
  const wait=n=>p.waitForTimeout(n),key=k=>p.keyboard.press(k),hold=(k,t)=>p.keyboard.down(k).then(()=>wait(t)).then(()=>p.keyboard.up(k)),snap=async(name,t=140,settings={})=>{
   await wait(t)
   const dest=path.join(out,PREFIX+name+'.jpg')
   await p.screenshot({path:dest,quality:93,timeout:40000,...settings})
   return dest
  }
  const ready=async()=>{await p.waitForFunction(()=>window.ready&&window.completeScene,null,{timeout:55000});await wait(540)}
  await p.goto(SERVER+PARAM,{waitUntil:'domcontentloaded',timeout:90000})
  await ready()
  const ctx={p,wait,key,hold,snap,ready,out,failures,assert}
  await test(ctx)
  assert.equal(failures.length,0,JSON.stringify(failures).slice(0,880))
 }finally{await browser.close()}
}
