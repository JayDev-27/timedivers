// End-to-end playback in a fresh browser profile. No game state injection.
// Requires localhost:5173 and Playwright. E.g. ALT=1 node tools/browser.cjs 02 04
const fs=require('node:fs')
const cases=require('../plan/data/cases.json'),proofs=require('../plan/data/reconstructions.json')
const wanted=process.argv.slice(2).filter(arg=>/^\d\d$/.test(arg))
const alt=Number(process.env.ALT??0),show=!!process.env.CAPTURE
process.env.PARAM='?case='+(wanted[0]||'01')+(process.env.PORTABLE?'&portable':'')
require('./chrome.cjs')(async({p,snap,key,wait,ready,assert,failures,out})=>{
 const report={browser:'Chrome / WebGL',angle:alt,mode:'guided',cases:[],traces:0,actions:0,stills:0,deductions:0,claps:0,relays:0}
 const ids=cases.map(c=>c.id).filter(id=>!wanted.length||wanted.includes(id))
 const status=()=>p.evaluate(()=>game.journal.status)
 const readyFor=k=>p.waitForFunction(k=>game.journal.status.page===k,k,{timeout:7000})
 const click=async v=>{
  const b=p.locator('#journal [data-do="'+v+'"]').first()
  await b.waitFor({state:'visible',timeout:3700})
  if(process.env.POINTER)await b.click({timeout:4000})
  else await b.evaluate(b=>b.click())
 }
 const maybeSkip=async()=>{
  const playing=p.locator('body.directing')
  for(let i=0;i<4&&await playing.count();i++){
   await wait(256)
   if(await playing.count())await key('Space')
   await wait(110)
  }
 }
 const capture=async(name,delay=231)=>{if(show)await snap(name,delay)}
 if(!process.env.VOICES)await p.evaluate(()=>{window.quiet=true})
 try{
 for(const [num,id]of ids.entries()){
   const idx=cases.findIndex(c=>c.id===id),story=cases[idx]
   if(num>0){await click('catalog');await click('brief '+idx)}
   await readyFor('brief')
   await capture('case'+id)
   await click('begin '+idx)
   await maybeSkip()
   for(const [j,f]of story.frames.entries()){
     let n=f.id
     await readyFor('journal')
     await click('frame '+j);await click('aim '+j+' '+alt)
     await p.waitForFunction(()=>game.journal.status.match&&document.body.classList.contains('shooting'),null,{timeout:8500})
     await capture('lens'+n)
     await key('Space')
     await p.waitForFunction(i=>game.journal.status.photos===i,j+1,{timeout:4400})
     report.stills++
     await key('k')
     const role=await p.evaluate(()=>game.role)
     assert.equal(role,report.stills%2?'lu':'cheng',n+' outdoor switch')
     await key('j');await click('frame '+j)
     await click('time '+f.times.find(t=>t!==f.answer))
     assert((await p.locator('#journal .answer').innerText()).length>4,n+' feedback')
     await capture('time'+n)
     const before=await p.evaluate(()=>[game.period,game.weather()])
     await click('time '+f.answer)
     await p.waitForFunction(()=>game.handclap.phase==='reading')
     await key('Space')
     await p.waitForFunction(()=>game.handclap.phase==='poised')
     assert.equal((await status()).dive,undefined,n+' must wait for the player')
     assert.equal(await p.evaluate(()=>game.handclap.contact),report.claps,n+' cannot skip the clap')
     await capture('ready'+n)
     if(process.env.POINTER)await p.locator('#fastForward.clapNow').click({timeout:5200})
     else await key('e')
     await p.waitForFunction(s=>game.journal.status.dive===s&&game.link.active,n,{timeout:16000})
     const clap=await p.evaluate(()=>game.handclap)
     assert.equal(clap.contact,++report.claps,n+' one handclap')
     assert(clap.home&&clap.gap<=.045,n+' hands met in the studio')
     assert.equal(await p.evaluate(()=>game.role),'cheng',n+' enters as Cheng')
     await p.waitForFunction(s=>game.team.lu.paper.image===game.journal.prints().find(q=>q.id.startsWith(s+'-'))?.src,n,{timeout:6300})
     await capture('enter'+n,806)
     await key('k')
     await p.waitForFunction(()=>game.role==='lu'&&game.link.consulting)
     assert(await p.locator('#readPrint [data-reader="2"]').isDisabled(),n+' third trace locked')
     await capture('desk'+n,1800)
     await key('e')
     await p.waitForFunction(()=>game.role==='cheng'&&!game.link.consulting)
     report.relays++
     for(let k=0;k<3;k++){
       await wait(102)
       await key('e');await readyFor('witness')
       const touch=p.locator('#journal [data-do=touch]')
       if(await touch.count()){
          await key('Space')
          report.actions++
          assert.equal(await p.locator('#journal [data-do=touch]').count(),1)
       }
       const name=await p.locator('#journal h1').innerText()
       assert.equal((await p.locator('#journal [data-do='+(k===2?'deduce':'follow')+']').count()),1,n+' / '+k+' / '+name)
       report.traces++
       await capture('clue'+n+k,930)
       await key('f')
     }
     await readyFor('comparator')
     const opts=proofs[n].tracks.map(t=>t.index)
     for(let i=0;i<2;i++)for(let r=0;r<opts[i];r++)await p.locator('.comparator .wheel').nth(i).locator('button').last().evaluate(b=>b.click())
     await capture('answer'+n)
     await p.locator('#testEvidence').evaluate(b=>b.click())
     report.deductions++
     if(j<2){
       await readyFor('deduce');await click('link')
     }else{
       await readyFor('decision')
       const choice=story.choices.findIndex(q=>q.rank===(process.env.ROUTE||'saved'))
       await click('decide '+choice);await click('confirm')
     }
     await maybeSkip();await wait(93)
     assert.equal((await status()).links.length,j+1)
     assert.deepEqual(await p.evaluate(()=>[game.period,game.weather()]),before,n+' restores conditions')
     assert.equal(await p.evaluate(()=>game.link.active),false)
     assert.equal(await p.evaluate(()=>game.role),role,n+' present role restored')
     console.log(n,'passed',report.traces,'traces')
   }
   await readyFor('ending')
   await capture('end'+id)
   const rank=(await status()).ending
   assert.equal(rank,process.env.ROUTE||'saved')
   if(process.env.VOICES){
     const voice=await p.evaluate(()=>game.voiceReport)
     console.log(id,voice)
     assert(voice.plays>(report.plays||0))
     assert.equal(voice.missing+voice.errors,0)
     report.plays=voice.plays
   }
   report.cases.push({id,ending:rank})
 }
 // A real reload, re-read all completed states without a case deep-link.
 await p.goto(new URL('/?play',p.url()).href);await ready()
 assert.equal((await status()).case,ids.at(-1))
 assert.equal((await status()).ending,process.env.ROUTE||'saved')
 assert.equal(await p.evaluate(()=>game.journal.prints().length),3*ids.length)
 assert.equal(failures.length,0,'browser errors')
 report.restored=true
 console.log(JSON.stringify(report))
 if(process.argv.includes('--report'))fs.writeFileSync('plan/validation/playback-'+alt+(process.env.ROUTE==='unchanged'?'-unchanged':'')+'.json',JSON.stringify(report,null,2)+'\n')
 }catch(e){
   console.log('At failure',await status(),await p.evaluate(()=>document.body.className))
   await snap('failure',100)
   throw e
 }
}).catch(e=>{console.error(e);process.exit(1)})
