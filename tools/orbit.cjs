// Deterministic camera sweeps in the collision grid of the rendered ward.
// Focus on wall recovery and obstruction at a fixed 90 degree/second orbit.
const fs=require('node:fs'),path=require('node:path')
process.env.W=907;process.env.H=528;process.env.PARAM='?third'
require('./chrome.cjs')(async({p,out,assert})=>{
 const results=await p.evaluate(async()=>{
  const {loadPlayer,track,player,teleport,changeView}=await import('./src/actor.js')
  const {camera,occludes}=await import('./src/engine.js')
  const {floor}=await import('./src/quarter.js')
  const actor=await loadPlayer()
  if(!actor)return []
  const rooms=[
   ['Street',4.527,8.248],['Door',1.298,.915],['Threshold',1.52,-.326],
   ['Counter',-1.829,-1.482],['Gallery',-.691,-4.562],['Lamp',2.117,-11.256],
   ['Reader',-1.975,-12.321],['Camera',-3.32,-12.446],['Bend',-2.151,-2.257],
   ['Shop',-42.29,2.386],['Arcade',-20.172,16.314]
  ]
  changeView(0,true)
  const report=[]
  for(const [name,x,z] of rooms){
   if(!game.clear(x,z))continue
   for(const pitch of [-.203,.125]){
    const distances=[],increments=[],position=camera.position.clone()
    let forward=0,back=0,collisions=0,worst=0,max=0,jumps=0
    const turns=[]
    teleport(x,z,0)
    for(let i=-64;i<240;i++){
     const a=i*Math.PI/120
     track((i+64)/60,1/60,0,0,a,pitch,false)
     const q=camera.position,d=q.distanceTo(player)
     if(i>=0){
      const change=d-(distances.at(-1)??d)
      worst=Math.max(worst,position.distanceTo(q))
      if(d>.13&&(occludes(q.x,q.z,q.y)||q.y<floor(q.x,q.z)+.049))collisions++
      max=Math.max(d,max)
      forward=Math.min(forward,change);back=Math.max(back,change)
      if(Math.abs(change)>.45){jumps++;turns.push([i,change])}
      increments.push(Math.abs(change));distances.push(d)
     }
     position.copy(q)
    }
    const fixed=n=>+n.toFixed(3)
    const p95=increments.sort((a,b)=>a-b)[227]
    report.push({name,pitch,max:fixed(max),forward:fixed(forward),back:fixed(back),p95:fixed(p95),worst:fixed(worst),jumps,collisions,turns:turns.slice(0,4)})
   }
  }
  // Move in both directions across the studio threshold, looking forward
  // and back with the camera against the opposite jamb.
  for(const [direction,yaw] of [[-1,0],[-1,Math.PI],[1,Math.PI],[1,0]]){
   const start=direction<0?6.1:-3.16
   const x=1.376,step=direction*.042
   const distances=[],increments=[]
   let prev,worst=0,collisions=0,jumps=0
   teleport(x,start,yaw)
   const at=camera.position.clone()
   for(let i=0;i<221;i++){
    player.z=start+i*step
    if(!game.clear(x,player.z))throw Error('Walk blocked at '+player.z)
    player.y+=(floor(x,player.z)+1.66-player.y)*(1-Math.exp(-21/60))
    track(i/60,1/60,0,i===0?0:step,yaw,-.088,false)
    const q=camera.position,d=q.distanceTo(player)
    if(i){
     worst=Math.max(worst,at.distanceTo(q))
     increments.push(d-prev)
     if(Math.abs(d-prev)>.45)jumps++
    }
    if(d>.13&&(occludes(q.x,q.z,q.y)||q.y<floor(q.x,q.z)+.049))collisions++
    at.copy(q);prev=d;distances.push(d)
   }
   report.push({name:'Walk '+direction+' yaw '+yaw.toFixed(3),pitch:-.088,frames:distances.length,
    max:Math.max(...distances),forward:Math.min(...increments),back:Math.max(...increments),
    p95:increments.map(Math.abs).sort((a,b)=>a-b)[208],worst,jumps,collisions})
  }
  return report
 })
 if(!results.length){console.log('No optional player mesh. Skipped third-person sweep.');return}
 const worst=key=>Math.max(...results.map(r=>Math.abs(r[key])))
 const sum=key=>results.reduce((n,r)=>n+r[key],0)
 const summary={turns:results.length-4,walks:4,frames:results.reduce((n,r)=>n+(r.frames||240),0),inward:worst('forward'),outward:worst('back'),maxP95:worst('p95'),jumps:sum('jumps'),collisions:sum('collisions')}
 console.log(summary)
 if(process.argv.includes('--report'))fs.writeFileSync(path.join(out,(process.env.PREFIX||'')+'orbit.json'),JSON.stringify({summary,results},null,2)+'\n')
 if(process.argv.includes('--measure'))return
 assert.ok(results.length>=16)
 assert.equal(summary.collisions,0)
 assert.ok(summary.outward<.24)
 assert.ok(summary.inward<.35)
 assert.equal(summary.jumps,0)
 assert.ok(summary.maxP95<=.21)
 assert.ok(results[0].max>3.5)
})
