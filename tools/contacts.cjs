// Capture the playable sight lines for the guided composition picker.
// This visits the real viewfinder, with the actual available field of view.
const fs=require('node:fs'),path=require('node:path')
const stories=require('../plan/data/cases.json')
process.env.W=864;process.env.H=486;process.env.PARAM='?first'
const dest=process.env.OUTPUT||'assets/interface/angles'
require('./chrome.cjs')(async({p,key,snap,wait,failures,assert})=>{
 await p.addStyleTag({content:'#hud,#goal,#toast,#needle,#finder,#pulse,#touch,#navigator,#performance,#hint,#act,#winch,#watch{visibility:hidden!important}'})
 const click=async x=>p.locator('#journal [data-do="'+x+'"]').first().evaluate(b=>b.click())
 for(let [i,c] of stories.entries()){
   if(process.argv.length>2&&!process.argv.includes(c.id))continue
   await p.evaluate(i=>game.journal.brief(i),i)
   await click('begin '+i)
   // Daylight previews are independent of the player's current weather.
   // The resulting record is an aim guide, never a valid exposure.
   await p.evaluate(()=>game.light(0,0,0))
   for(let [j,f]of c.frames.entries()){
    for(let [index,v]of f.views.entries()){
      await click('frame '+j)
      await click('aim '+j+' '+index)
      await p.waitForFunction(()=>game.journal.status.match&&document.body.classList.contains('shooting'),null,{timeout:5100})
      await wait(306)
      const img=await p.evaluate(()=>{
       game.redraw()
       return new Promise(resolve=>requestAnimationFrame(()=>{
        const cell=document.createElement("canvas")
        cell.width=640;cell.height=360
        const g=cell.getContext('2d')
        g.imageSmoothingQuality='high'
        g.drawImage(document.querySelector("#world"),0,0,cell.width,cell.height)
        resolve(cell.toDataURL('image/jpeg',.878))
       }))
      })
      fs.writeFileSync(path.join(dest,v.id+'.jpg'),Buffer.from(img.split(',')[1],'base64'))
      console.log(v.id,(await p.evaluate(()=>game.journal.status.match)),v.subject)
      await key('c');await key('j')
    }
   }
 }
 assert.deepEqual(failures,[])
},{out:dest}).catch(e=>{console.error(e);process.exit(1)})

