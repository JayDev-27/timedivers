import {B,solid,label,pi,scene} from './engine.js'
const points=[],connections=[]
export function landing(name,y,rect,contains){points.push({name,y,rect,contains,stairsOnly:true})}
export function stairs(rect,name,base,end){
 connections.push({rect,name,base,end})
}
function flight(x,z){return connections.find(f=>x>f.rect[0]&&x<f.rect[2]&&z>=f.rect[1]&&z<=f.rect[3])}
export function changeFloor(x,z){
 const a=flight(x,z)
 if(!a)return
 let upper=points.find(p=>p.name===a.name)
 if(Math.abs(z-a.end)<.62)level=upper
 if(Math.abs(z-a.base)<.62)level=null
}
export function levelName(){return level?.name||'Street'}
export function enterLevel(name){level=points.find(p=>p.name===name)||null}

let level=null
export const verticalFloor=(x,z)=>level&&x>level.rect[0]&&x<level.rect[0]+level.rect[2]&&z>level.rect[1]&&z<level.rect[1]+level.rect[3]&&(!level.contains||level.contains(x,z))?level.y:undefined
export function clearLevel(){level=null}
export function inside(x,z){return !level||verticalFloor(x,z)!==undefined||!!flight(x,z)}
export function lift(x,z,stops,facing=1){
 for(let index=0;index<stops.length;index++){
  const item=stops[index],y=item.y,dz=facing
  const next=stops[(index+1)%stops.length]
  points.push({...item,x,z:z+1.16*dz,dz,next,base:next===stops[0]})
  B(x,y+1.42,z,2.87,2.84,.35,0x485351,'metal')
  for(let s of [-1,1])B(x+.534*s,y+1.181,z+.203*dz,1.057,2.354,.103,0x89928f,'metal')
  B(x+1.224,y+1.368,z+.207*dz,.194,.538,.13,0x20262c,'metal')
  B(x+1.224,y+1.476,z+.277*dz,.09,.093,.036,0xffdc83,'glow')
  label(x,y+2.612,z+.211*dz,1.78,.322,item.sign,'#fff0c6','#254042',dz>0?0:pi)
  solid(x,z,2.87,.55,y,y+2.84)
 }
}
export function closestLift(p){
 for(let a of points)if(!a.stairsOnly&&Math.abs(p.y-a.y-1.66)<.41&&Math.abs(p.x-a.x)<1.853&&Math.abs(p.z-a.z)<1.488)return a
 return null
}
export function useLift(o,look){
 level=o.base?null:o.next
 look(o.x,o.z+.087*o.dz,o.x,o.next.y+1.672,o.z+o.dz*5.32)
}

// A detached snapshot for the floor survey. Excludes runtime predicates and
// references to mutable level objects. Door positions stay with the set.
export function portalSurvey(){
 return {
  floors:points.map(({name,y,x,z,rect,next})=>({name,y,x,z,rect:rect?.slice(),to:next?.name})),
  stairs:connections.map(({rect,name,base,end})=>({rect:rect.slice(),name,base,end}))
 }
}
