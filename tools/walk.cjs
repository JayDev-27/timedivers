// Static collision and sightline checks in the actual WebGL build. Excludes
// other moving people, buses and player-parked bikes, which can yield or move.
const fs=require('node:fs')
const path=require('node:path')
require('./chrome.cjs')(async({p,assert})=>{
 const result=await p.evaluate(async()=>{
  const {data,clear,floor,go}=game
  const {occludes,obstructions}=await import('./src/engine.js')
  const {enterLevel,clearLevel}=await import('./src/portals.js')
  const files=await fetch('./plan/data/evidence.json').then(r=>r.json())
  const errors=[]
  let samples=0,spawns=0,shots=0,worst=0
  const error=(kind,x,z,extra)=>{
    let y=floor(x,z)
    let hit=obstructions.filter(([u,t,a,b,h,k])=>x+.241>u&&x-.241<a&&z+.241>t&&z-.241<b&&y+.13<k&&y+1.55>h)
    errors.push({kind,x,z,y,hit,...extra})
  }
  clearLevel()
  for(const e of data.edges){
   const n=Math.ceil(e.meters/.067)
   let last=null,bad=false
   for(let j=0;j<=n;j++){
    const x=e.a[0]+(e.b[0]-e.a[0])*j/n,z=e.a[2]+(e.b[2]-e.a[2])*j/n,y=floor(x,z)
    samples++
    const step=last!==null?Math.abs(last-y):0
    worst=Math.max(worst,step)
    if(!clear(x,z)||step>.478){if(!bad)error(data.streets[e.road].name,x,z,{step});bad=true}else bad=false
    last=y
   }
  }
  for(const p of data.places){
   go(p)
   const {x,z}=game.player
   if(!clear(x,z))error(p.id+' arrival',x,z,{})
   spawns++
  }
  for(let [k,region]of Object.entries(files)){
   enterLevel(region.level)
   for(let [j,o] of region.views.concat(region.clues).entries()){
    const [x,z]=o.stand,[u,h,w]=o.target,y=floor(x,z)+1.66
    if(!clear(x,z))error(k+' stand '+j,x,z,{})
    const d=Math.hypot(u-x,h-y,w-z)
    if(d>(j<2?5.978:3.096)||d<.2)error(k+' distance '+j,x,z,{d})
    const n=Math.ceil(d/.094)
    for(let i=1;i<n&&i*d/n<d-.419;i++){
     let t=i/n
     if(occludes(x+(u-x)*t,z+(w-z)*t,y+(h-y)*t)){error(k+' view '+j,x,z,{t});break}
    }
    shots++
   }
  }
  clearLevel()
  return {samples,spawns,shots,worst,errors}
 })
 console.log(JSON.stringify(result))
 if(process.argv.includes('--report'))fs.writeFileSync(path.resolve('plan/validation/clearance.json'),JSON.stringify(result,null,2)+'\n')
 assert.equal(result.errors.length,0)
}).catch(e=>{console.error(e);process.exitCode=1})
