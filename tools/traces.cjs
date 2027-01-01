// Photograph every playable evidence position in an isolated test tab.
// node tools/traces.cjs 01A 06C
process.env.PARAM='?first'
require('./chrome.cjs')(async({p,wait,snap,assert})=>{
 const todo=process.argv.slice(2)
 const frames=await p.evaluate(async ids=>{
   const [stories,points]=await Promise.all(['cases','evidence'].map(n=>fetch('./plan/data/'+n+'.json').then(r=>r.json())))
   const [{enterLevel},{assignment},{startEcho,endEcho},{rewindClock},{turn,tickTraces}]=await Promise.all(['portals','neighbours','echo','dials','traces/start'].map(k=>import('./src/'+k+'.js')))
   const frames=stories.flatMap(c=>c.frames).filter(f=>!ids.length||ids.includes(f.id))
   window.quiet=true
   document.querySelector('#hud').hidden=true
   window.changeFrame=id=>{
     let f=frames.find(a=>a.id===id),point=points[id],hour=+f.answer.split(':')[0]
     endEcho();enterLevel(point.level)
     game.light(hour>=20||hour<4?3:hour<9?4:hour>=18?2:0,0,id[1]==='6'?id==='06C'?1:2:id[1]==='5'?2:0)
     assignment(f,point);startEcho(f,point);rewindClock(f)
     window.frameShot=i=>{
       const n=point.clues[i]
       game.macro.exit()
       game.look(...n.stand,...n.target)
       game.macro.enter(f,i,n)
       if(!window.closedTrace){turn(i,true);tickTraces(3,2.96)}
       game.macro.tick(3,1.051);game.redraw()
     }
     frameShot(0)
   }
   return frames.map(f=>f.id)
 },todo)
 assert(frames.length)
 for(let id of frames){
  await p.evaluate(id=>changeFrame(id),id)
  for(let i=0;i<3;i++){
   if(i>0)await p.evaluate(k=>frameShot(k),i)
   await snap(id+i,i===0?+process.env.PREVIEW||302:90)
  }
  console.log('inspected',id)
 }
}).catch(e=>{console.error(e);process.exit(1)})
