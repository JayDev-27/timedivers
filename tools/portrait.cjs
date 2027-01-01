// Take the group photograph through the real shutter, then read the
// personal sleeve after a reload. Test cancellation and all three compositions.
const fs=require('node:fs'),path=require('node:path')
process.env.PARAM='?portrait&case=01'
process.env.W=process.env.W||1504
process.env.H=process.env.H||864
require('./chrome.cjs')(async({p,snap,ready,wait,key,assert,out})=>{
 const click=s=>p.locator(s).first().click({timeout:6000})
 const closeFile=async()=>{
  if(await p.locator('#journal [data-do="begin 0"]').isVisible())await click('#journal [data-do="begin 0"]')
  await key('Escape')
  await p.waitForFunction(()=>game.localAction?.verb==='Take a studio portrait')
 }
 const enter=async()=>{
  await p.waitForFunction(()=>game.localAction?.verb==='Take a studio portrait',null,{timeout:6800})
  await key('e')
  await p.waitForSelector('#sitting [data-shoot]:enabled',{timeout:8500})
 }
 const coords=()=>p.evaluate(()=>[game.team.qiao.root.position.toArray(),game.team.lu.root.position.toArray(),game.player.toArray()])
 await closeFile()
 const original=await coords()
 const checkCase=async()=>{
  const {photos,case:id}=await p.evaluate(()=>game.journal.status)
  assert.equal(id,'01');assert.equal(photos,0)
  assert.deepEqual(await coords(),original)
 }
 await enter();await key('Escape')
 await p.waitForFunction(()=>!document.body.classList.contains('directing'))
 await checkCase()
 for(let i=1;i<=3;i++){
  await enter()
  if(i===1)await key('1')
  else if(i===2)await click('#sitting [data-style="1"]')
  else await key('3')
  await p.waitForTimeout(710)
  await snap('portrait-hud'+i)
  if(i===3)await click('#sitting [data-shoot]')
  else await key('Space')
  await p.waitForFunction(()=>!document.body.classList.contains('directing'))
  await checkCase()
  await key('p')
  await p.waitForSelector('#album .carrier img')
  const img=await p.locator('#album .carrier img').evaluate(el=>el.src)
  assert.ok(img.startsWith('data:image/jpeg;base64,'))
  assert.equal(await p.innerText('#album [data-tab=mine] small'),String(i))
  fs.writeFileSync(path.join(out,'sitting-'+i+'.jpg'),Buffer.from(img.split(',')[1],'base64'))
  await key('p')
  await p.waitForFunction(()=>game.localAction?.verb==='Take a studio portrait')
 }
 await p.reload();await ready();await closeFile()
 await key('p')
 await p.waitForSelector('#album .carrier img')
 assert.equal(await p.innerText('#album [data-tab=mine] small'),'3')
 await checkCase()
 console.log('Studio portrait • cancel, three poses, three saved prints after refresh, zero case exposures used.')
})
