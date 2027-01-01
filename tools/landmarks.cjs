// The travel board uses in-engine scouting shots. SOURCE optionally requests
// larger copies for the production guide and location reviews.
const fs=require('node:fs'),path=require('node:path')
const ids=process.argv.slice(2).filter(s=>/^L\d\d$/.test(s))
const dest=process.env.OUTPUT||'assets/interface/ward'
const conditions=[
 [2,2],[0],[2],[0],[3,1],[0],[2],[4],[4],[4],
 [0],[3,1],[0],[3,2],[2],[2],[0],[2],[3,2],[4],
 [0],[2],[0],[2],[3,2],[0],[2],[2],[0],[2]
]
process.env.W=process.env.W||1488;process.env.H=process.env.H||868
process.env.PARAM='?first'
require('./chrome.cjs')(async ({p,wait})=>{
 await p.addStyleTag({content:'body>*:not(#world){visibility:hidden!important}'})
 const points=await p.evaluate(()=>game.data.places)
 for(const [i,place] of points.entries()){
   if(ids.length&&!ids.includes(place.id))continue
   const view=await p.evaluate(async ([i,period,wet])=>{
    game.light(period,0,wet||0)
    game.go(game.data.places[i])
    const frames=async()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
    await frames()
    const c=game.camera
    return {eye:c.position.toArray(),yaw:c.rotation.y,pitch:c.rotation.x,angle:c.fov}
   },[i,...conditions[i]])
   await wait(Number(process.env.MS||448))
   const [small,large]=await p.evaluate(async copy=>{
    game.redraw()
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
    const shot=document.querySelector('#world'),mini=document.createElement('canvas')
    mini.width=588;mini.height=343
    const g=mini.getContext('2d')
    g.imageSmoothingQuality='high';g.drawImage(shot,0,0,mini.width,mini.height)
    return [mini.toDataURL('image/jpeg',.901),copy?shot.toDataURL('image/jpeg',.932):null]
   },!!process.env.SOURCE)
   const save=(folder,src)=>{fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(path.join(folder,place.id+'.jpg'),Buffer.from(src.split(',')[1],'base64'))}
   save(dest,small)
   if(large)save(process.env.SOURCE,large)
   console.log(place.id,place.name,JSON.stringify(view))
 }
},{out:dest}).catch(e=>{console.error(e);process.exit(1)})
