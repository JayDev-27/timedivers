// Run after changes to set dressing, collision, lift stops or street grades.
// npm start in a second terminal, then node tools/survey.cjs
const fs=require('node:fs')
const locations=require('../plan/data/locations.json')
const evidence=require('../plan/data/evidence.json')
const marks=Object.fromEntries(require('../plan/data/cases.json').flatMap(c=>c.frames.map(a=>[a.at,evidence[a.id]])))
process.env.PARAM='?first'
process.env.W=876;process.env.H=543
require('./chrome.cjs')(async ({p,assert})=>{
 const result=await p.evaluate(async ([locations,marks])=>{
  const {portalSurvey,enterLevel,inside,levelName}=await import('./src/portals.js')
  const {blocked}=await import('./src/engine.js')
  const {seats}=await import('./src/addresses.js')
  const {pointsOfInterest}=await import('./src/leisure.js')
  const {baskets}=await import('./src/fishmarket.js')
  const {calls}=await import('./src/clockroad.js')
  const {berths}=await import('./src/launch.js')
  const data=portalSurvey()
  const total={points:0,passable:0}
  const f=n=>Math.round(n*1000)/1000
  const normalize=({level,x,y,z,verb,kind})=>({level,x:f(x),z:f(z),y:f(y),verb,kind})
  const all=[
   ...seats,...game.localStops(),...pointsOfInterest(),
   ...game.fleet.map(({x,y,z,motor})=>({x,y,z,verb:motor?'Ride a scooter':'Ride a bicycle',kind:'cycle'})),
   ...calls.map(({x,sidewalk:z,d})=>({x,z,y:game.floor(x,z),verb:d>0?'Eastbound bus':'Westbound bus',kind:'bus'})),
   ...berths.map(({x})=>({x,y:-3,z:184,verb:'Board the launch',kind:'dock'})),
   ...baskets.map(({x,y,z,name})=>({x,y,z,kind:'basket',verb:name})),
   {x:99,z:-113.5,y:3.70,kind:'court',verb:'Play basketball'}
  ].map(normalize)
  // Ground plan includes the sidewalk in front of the threshold. Upper
  // plans include the entire playable landing and its approach on foot.
  const sheets={}
  for(const p of locations){
   const pads={'L16':3,'L02':1.2,'L04':2.5,'L12':.7,'L08':.5,'L14':3.8,'L29':1}
   const maps=[]
   for(const name of p.levels){
    const street=name==='Street'
    enterLevel(name)
    if(levelName()!==name)throw new Error('Unknown level '+p.id+' / '+name)
    const level=street?null:data.floors.find(a=>a.name===name)
    const [u,v,w,h]=street?p.rect:level.rect
    const stairs=data.stairs.filter(s=>street?p.levels.includes(s.name):s.name===name)
    const lifts=data.floors.filter(s=>s.x!==undefined&&(street?!s.rect&&p.levels.includes(s.to):s.name===name))
    const pad=street?pads[p.id]??(Math.max(w,h)<17?1.4:1.85):.61
    let x0=u-pad,z0=v-pad,x1=u+w+pad,z1=v+h+pad
    const mark=marks[p.id]
    if(mark?.level===name)for(const {stand:[a,b],target:[c,,d]} of [...mark.views,...mark.clues]){
     x0=Math.min(x0,a-1,c-1);x1=Math.max(x1,a+1,c+1)
     z0=Math.min(z0,b-1,d-1);z1=Math.max(z1,b+1,d+1)
    }
    for(const {rect:[a,b,c,d]} of stairs){
     x0=Math.min(x0,a-.27);x1=Math.max(x1,c+.27);z0=Math.min(z0,b-.27);z1=Math.max(z1,d+.27)
    }
    let step=Math.max(w,h)>57?.125:Math.max(w,h)>23?.1:.05
    x0=f(Math.floor(x0/step)*step);z0=f(Math.floor(z0/step)*step)
    const nx=Math.ceil((x1-x0)/step),nz=Math.ceil((z1-z0)/step)
    const rect=[x0,z0,f(nx*step),f(nz*step)]
    // 0 void, 1 solid, 2 clearance around furniture, 3 pedestrian floor.
    // Merge vertically aligned horizontal runs for small, editable vectors.
    let runs=new Map(),paths=[[],[],[],[]],ymin=Infinity,ymax=-Infinity,count=0
    for(let j=0;j<nz;j++){
     const z=z0+(j+.5)*step,next=new Map()
     let start=0,last=null
     for(let i=0;i<=nx;i++){
      const x=x0+(i+.5)*step
      let k=null
      if(i<nx){
       if(!inside(x,z)||z>185||x<-80&&z>59.4&&z<120.6&&Math.abs(x+164)>3)k=0
       else if(game.clear(x,z)){
        k=3;count++
        const y=game.floor(x,z)
        ymin=Math.min(ymin,y);ymax=Math.max(ymax,y)
       }else k=blocked(x,z,game.floor(x,z),.014)?1:2
      }
      if(k!==last){
       if(last!=null){
        const key=last+'_'+start+'_'+i
        let run=runs.get(key)
        if(run)run[3]++
        else{run=[start,j,i-start,1];paths[last].push(run)}
        next.set(key,run)
       }
       start=i;last=k
      }
     }
     runs=next
    }
    total.points+=nx*nz;total.passable+=count
    let spots=all.filter(a=>{
     if(a.x<x0||a.x>x1||a.z<z0||a.z>z1)return false
     if(a.level)return a.level===name
     const y=game.floor(a.x,a.z)
     return Math.abs(a.y-y)<(a.kind==='basket'?1.55:1.1)&&inside(a.x,a.z)
    }).map(({x,z,verb,kind})=>[x,z,kind,verb])
    const height=street?[f(ymin),f(ymax)]:[f(level.y)]
    if(count===0)throw new Error('Empty floor '+name)
    maps.push({name,rect,step,height,grid:[nx,nz],open:count,void:paths[0],walls:paths[1],margin:paths[2],spots,
      stairs:stairs.map(s=>[...s.rect.map(f),f(s.base),f(s.end),s.name]),
      lifts:lifts.map(s=>[f(s.x),f(s.z),s.to])})
   }
   sheets[p.id]=maps
  }
  enterLevel('Street')
  return {total,sheets}
 },[locations,marks])
 assert.equal(Object.keys(result.sheets).length,30)
 for(const [id,maps] of Object.entries(result.sheets))for(const m of maps)
   console.log(id,m.name,m.height,Math.round(100*m.open/m.grid[0]/m.grid[1])+'%',m.spots.length,m.lifts.length,m.stairs.length)
 fs.writeFileSync('plan/data/survey.json',JSON.stringify(result)+'\n')
 console.log(result.total)
}).catch(e=>{console.error(e);process.exitCode=1})
