// Impact, bob and the animated legs sample one distance clock. The player
// must actually have moved on the ground to advance it.
const clamp=x=>Math.max(0,Math.min(1,x))
const {PI}=Math
export const stride={angle:-.32*PI,force:0,speed:0,bob:0,sway:0}
let start=true
export function planted(){
 start=true
 stride.angle=-.32*PI
 stride.bob=stride.sway=stride.force=stride.speed=0
}
export function advance(dist,dt){
 const k=stride,swung=dist>.0001
 const speed=dist/Math.max(.001,dt)
 k.speed+=(speed-k.speed)*(1-Math.exp(-dt*17))
 const intent=clamp((k.speed-2.48)/2.69)
 k.force=intent*intent*(3-2*intent)
 let contact=0
 if(swung){
  if(start)k.angle=Math.round(k.angle/PI)*PI-.32*PI
  start=false
  const before=Math.floor(k.angle/PI)
  // 2.28 contacts/s on the high street, 3.73 on the run.
  k.angle+=dist*2*PI/(1.982+.895*k.force)
  const after=Math.floor(k.angle/PI)
  if(before!==after)contact=after%2?1:-1
 }else if(k.speed<.07)start=true
 const weight=clamp(k.speed/1.84)
 k.bob=-Math.cos(k.angle*2-.24)*weight*(.012+.012*k.force)
 k.sway=Math.sin(k.angle)*.007*weight
 return contact
}
