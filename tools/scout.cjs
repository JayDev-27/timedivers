// Local cinematography helper. Accepts location IDs or shot,x,z,aimX,aimY,aimZ.
// Example: PARAM=?first node tools/scout.cjs L05 L08 dusk,87,181,45,15,214
require('./chrome.cjs')(async ({p,snap})=>{
 if(process.env.CLEAN)await p.addStyleTag({content:'#hud,#goal,#toast,#needle,#finder,#pulse,#touch,#navigator{display:none!important}'})
 if(process.env.EMPTY)await p.evaluate(()=>{
  if(game.team)game.team.empty=true
  for(let person of game.castList()){person.x=1600;person.z=-1600;person.flight=null}
 })
 for(const arg of process.argv.slice(2)){
  let [name,...params]=arg.split(',')
  const info=await p.evaluate(async([name,args])=>{
   const {look,go,data,home}=window.game
   const {enterLevel}=await import('./src/portals.js')
   if(/^d[0-4]/.test(name))game.light(Number(name[1]))
   name=name.replace(/^d[0-4]/,'')
   if(name.startsWith('assembly'))enterLevel('Assembly room')
   else if(name.startsWith('yard'))enterLevel('Gantry deck')
   else if(name.startsWith('gallery'))enterLevel('Salt gallery')
   else if(name.startsWith('loft'))enterLevel('Studio loft')
   else if(name.startsWith('flat'))enterLevel('Flat 502')
   else if(name.startsWith('roof'))enterLevel('Roof')
   else if(name.startsWith('booth'))enterLevel('Projection booth')
   else if(name.startsWith('high'))enterLevel('Floor 12')
   else enterLevel('Street')
   if(args.length)look(...args)
   else if(name==='home')home()
   else if(name.startsWith('L'))go(data.places.find(p=>p.id===name))
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))))
   if(/^d[0-4]/.test(name))await new Promise(r=>setTimeout(r,335))
   return {draws:game.profile.draws,tris:game.profile.triangles,cam:game.camera.position.toArray(),act:document.querySelector('#act').innerText}
  },[name,params.map(Number)])
  console.log(name+' '+JSON.stringify(info))
  await snap(name,Number(process.env.MS||130))
 }
}).catch(e=>{console.error(e);process.exit(1)})
