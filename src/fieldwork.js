// Local objects offer actions only from reachable sight lines on the right floor.
import {camera,v,occludes} from './engine.js'
import {levelName} from './portals.js'
const stops=[],jobs=[],eye=v(),toward=v()
export function fieldStop(x,y,z,verb,use,reach=2.38,level='Street'){
 const p={kind:'field',x,y,z,verb,use,reach,level}
 stops.push(p);return p
}
export function animateNear(x,z,dist,fn){
 jobs.push({x,z,r2:dist*dist,fn})
}
export function inMotion(t,dt){
 for(let item of jobs){
  let {x,z,r2,fn}=item
  if((camera.position.x-x)**2+(camera.position.z-z)**2<r2)fn(t,dt)
 }
}
export function nearObject(player){
 const level=levelName()
 camera.getWorldDirection(eye)
 let best=Infinity,found
 for(let spot of stops){
  if(spot.level!==level)continue
  let {x,y,z,reach}=spot
  toward.set(x,y,z).sub(player)
  let d=toward.length()
  if(d>reach||Math.abs(y-player.y)>1.86)continue
  const face=eye.dot(toward.normalize())
  if(face<.152&&d>1.609||spot.alignment!=null&&face<spot.alignment)continue
  let through=false
  for(let k=.088;k<d-.59;k+=.101){
   if(occludes(player.x+k*toward.x,player.z+k*toward.z,player.y+k*toward.y)){through=true;break}
  }
  const score=d-.847*face
  if(!through&&score<best){best=score;found=spot}
 }
 return found
}
export function useObject(obj,ctx){
 const message=obj.use(ctx)
 if(typeof message==='string')ctx.toast(message,3400)
}
export const localStops=()=>stops
