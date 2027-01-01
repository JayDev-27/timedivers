// Interact entirely through the map UI. Inspect navigation and lock state
// only after a real selection, pointer request or keyboard action.
process.env.PARAM='?play'
process.env.W=1344;process.env.H=800
require('./chrome.cjs')(async({p,assert,key,snap:capture,wait})=>{
 const snap=async(name,ms)=>process.env.CAPTURE?capture(name,ms):wait(Math.min(ms,100))
 {
  const open=async()=>{await key("m");await p.waitForSelector("#map:not([hidden])")}
  const click=async s=>p.locator(s).first().click({timeout:5400})
  await open();await snap("chart",590)
  await click("#wardmap [data-place=L12]")
  await snap("bridge",377)
  await click('[data-scale=in]');await snap("zoom",250)
  await p.mouse.move(266,288);await p.mouse.down();await p.mouse.move(545,281,{steps:8});await p.mouse.up()
  await snap("pan",150)
  await click('[data-scale=reset]')
  await key('/');await p.keyboard.type("Mar");await snap('search',318)
  await key('Enter');await key('Enter')
  await wait(518)
  console.log('Market pin',await p.evaluate(()=>[game.guide.manual?.id,game.guide.route?.meters]))
  assert.equal(await p.evaluate(()=>game.guide.manual?.id),'L04')
  await snap("route",383)
  await key('b');await wait(388)
  await open();await p.locator('#caseRoute').selectOption('04')
  await snap("file",351)
  await click('.entries [data-place="L14"]')
  await snap('selected',241);await click('#visitMode');await snap("cinema",599)
  console.log(await p.evaluate(()=>[game.guide.manual,game.player.toArray(),game.ride?.speed]))
  await open()
  await p.locator('#caseRoute').selectOption('')
  for(let [width,height] of [[960,590],[748,424],[390,821],[768,1024]]){
   await p.setViewportSize({width,height})
   await snap("v"+width,425)
   const dims=await p.evaluate(()=>['.atlas','.chart','.entries','#destination','.index'].map(s=>{const r=document.querySelector(s);return [s,r.scrollHeight-r.clientHeight,r.scrollWidth-r.clientWidth]}))
   assert.ok(dims.every(([k,a,b])=>b<2&&(['#destination','.entries'].includes(k)||a<4)),JSON.stringify(dims))
  }
  await p.setViewportSize({width:1240,height:710});await wait(342)
  await click('#exitMap')
  await key('Tab');await wait(255)
  assert.equal(await p.evaluate(()=>game.mouse.locked()),true)
  await open();await wait(345)
  assert.equal(await p.evaluate(()=>game.mouse.locked()),false)
  await key('m');await wait(391)
  assert.equal(await p.evaluate(()=>game.mouse.locked()),true)
  await key('Tab');await p.waitForFunction(()=>!game.mouse.locked())
  console.log('Map, pin, travel and pointer lock checks passed.')
 }
 await p.setViewportSize({width:1344,height:800})
 {
  const $=q=>p.locator(q).first(),tab=q=>$(q).click({timeout:4200})
  const choose=async id=>{await tab('.entries [data-place="'+id+'"]')
   await p.waitForFunction(which=>document.querySelector('#destination figure img').src.endsWith(which+'.jpg'),id)}
  await key('m');await p.waitForSelector('#wardmap')
  await choose('L01');await tab('#siteMode')
  const title=async()=>p.locator('.siteDrawing svg').getAttribute('aria-label')
  await p.waitForSelector('.siteDrawing svg')
  assert.equal(await title(),'Yuguang Studio · Street')
  await snap('studio',412)
  await tab('[data-zoom=in]')
  await key('Escape')
  assert.equal(await p.locator('#map').isVisible(),true)
  assert.equal(await p.locator('#wardmap').isVisible(),true)
  await tab('#siteMode')
  const places=await p.evaluate(()=>game.data.places)
  let count=0,angles=0
  for(const {id,name} of places){
   if(id!=='L01')await choose(id)
   await p.waitForFunction(n=>document.querySelector('.siteDrawing svg')?.getAttribute('aria-label').startsWith(n),name)
   const levels=await p.evaluate(()=>[...document.querySelectorAll('.buildingGuide option')].map(n=>n.textContent))
   for(let k=0;k<(levels.length||1);k++){
    if(k)await $('.buildingGuide select').selectOption(String(k))
    const current=await title()
    assert(current.startsWith(name+' · '))
    count++
    const shots=$('[data-angles]')
    if(await shots.isVisible()){
     if(await shots.getAttribute('aria-pressed')!=='true')await tab('[data-angles]')
     assert.equal(await p.locator('.siteDrawing svg title').filter({hasText:/Photo angle/}).count(),2)
     angles++
    }
    assert.equal(await p.evaluate(()=>/NaN|undefined|Infinity/.test(document.querySelector('.siteDrawing').innerHTML)),false)
    if(['L06','L07','L12','L14','L22','L25','L26','L29'].includes(id))await snap(id+k,52)
   }
  }
  console.log({count,angles});assert.equal(count,39);assert.equal(angles,18)
  await choose('L14');await $('.buildingGuide select').selectOption('1');await tab('[data-angles]')
  for(let [width,height] of [[960,590],[748,424],[390,821],[768,1024],[1490,850]]){
   await p.setViewportSize({width,height});await snap('site'+width,290)
   const r=await p.evaluate(()=>['.atlas','.chart','.buildingGuide','.siteDrawing','#destination','.index','.routing'].map(s=>{let r=document.querySelector(s);return [s,r.scrollHeight-r.clientHeight,r.scrollWidth-r.clientWidth]}))
   console.log(width,JSON.stringify(r))
   assert.ok(r.every(([k,a,b])=>b<2&&(['#destination'].includes(k)||a<4)))
  }
  await key('m')
  assert.equal(await p.locator('#map').isVisible(),false)
  await key('m');await wait(230)
  assert.equal(await p.locator('.buildingGuide').isVisible(),false)
 }
})
