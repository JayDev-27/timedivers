// A continuous shoulder boom. Sweep against the solid grid at the current
// bearing, then predict obstacles on the next short arc. The player keeps
// immediate control of yaw. Only the distance to the subject is filtered.
import {camera,cameraSweep,clamp} from './engine.js'
import {floor} from './quarter.js'

const point={x:0,y:0,z:0}
const radius=.123
let range=-1,azimuth=0,elevation=0,sideways=-1,body=true
export const coverage={value:1}
export function cutCamera(){
 range=sideways=-1;body=true
 coverage.value=1
}
function spanVector(yaw,pitch,len,shift,drop){
 const sa=Math.sin(yaw),ca=Math.cos(yaw),side=len*Math.cos(pitch)
 point.x=side*sa+shift*ca
 point.z=side*ca-shift*sa
 point.y=-drop-len*Math.sin(pitch)
}
function permitted(x,y,z,terrain){
 const u=point.x,v=point.y,w=point.z
 let t=cameraSweep(x,y,z,u,v,w,radius)
 // Terrain is a height field. Bisect the first section that crosses a
 // grade or a step. Predicted poses only need the bounding boxes.
 if(terrain){
  const n=Math.max(1,Math.ceil(t*Math.hypot(u,w)*5.8))
  for(let i=1;i<=n;i++){
   const s=i*t/n
   if(y+s*v>=floor(x+s*u,z+s*w)+.161)continue
   let a=(i-1)*t/n,b=s
   for(let j=0;j<6;j++){
    const mid=(a+b)*.5
    if(y+mid*v<floor(x+mid*u,z+mid*w)+.161)b=mid
    else a=mid
   }
   t=a;break
  }
 }
 return t
}
export function shoulder(player,dt,dx,dz,yaw,pitch,ride,seat){
 const span=ride?4.485:seat?2.82:3.66
 const offset=ride?.175:seat?.273:.552,drop=seat?.294:.26
 const x=player.x,y=player.y,z=player.z
 const time=Math.max(.001,dt)
 const spin=clamp(Math.atan2(Math.sin(yaw-azimuth),Math.cos(yaw-azimuth))/time,-4.25,4.25)
 const nod=clamp((pitch-elevation)/time,-2.7,2.7)
 azimuth=yaw;elevation=pitch
 spanVector(yaw,pitch,span,offset,drop)
 const u=point.x,v=point.y,w=point.z
 const hardLimit=permitted(x,y,z,true)*span
 let target=hardLimit
 if(range>=0){
  if(Math.abs(spin)+Math.abs(nod)+Math.abs(dx)+Math.abs(dz)>.0005){
   // Smooth approaching corners without having to damp mouse rotation.
   // Never overshoot the actual sweep. Aim to retract at 9 m/s or less.
   const horizon=Math.min(ride?.49:.431,(range+.29)/8.6)
   for(let j=1;j<=14;j++){
    const t=horizon*j/14
    if(8.6*t>target)break
    spanVector(yaw+t*spin,pitch+t*nod,span,offset,drop)
    const k=Math.min(t,.22)/time
    const ahead=permitted(x+dx*k,y,z+dz*k,false)*span
    target=Math.min(target,ahead+8.6*t)
   }
  }
  const step=target-range
  if(step>0)range+=Math.min(step*(1-Math.exp(-8.75*time)),time*7.6)
  else range=Math.max(target,range-time*10.1)
  range=Math.min(hardLimit,range)
 }else range=hardLimit
 const fraction=range/span
 const lateral=Math.hypot(u,w)*fraction
 // Collapse naturally to the view from the eyes, avoiding an abrupt
 // switch to the full height of the standing camera at a metre away.
 const k=fraction*(1-.49*Math.exp(-lateral*lateral*2.49))
 camera.position.set(x+u*k,y+v*k,z+w*k)
 const d=Math.hypot(u,w)*k
 // At conversational distance the back of the photographer's head should
 // not cover the other face. Test a laterally shifted line of sight first.
 const sa=Math.sin(yaw),ca=Math.cos(yaw)
 let extra=0
 if(!seat&&!ride&&d>.5){
  const widen=clamp((d-.5)/.722)
  extra=(.395-.324*k)*widen*widen*(3-2*widen)
  if(sideways>=0)extra=Math.min(extra,sideways+time*1.93)
  if(extra>.001){
   // Bound the sideways slide from the unshifted endpoint.
   const q=camera.position
   extra*=cameraSweep(q.x,q.y,q.z,ca*extra,0,-sa*extra,radius)
   for(let i=0;i<4;i++){
    const xx=q.x+ca*extra,zz=q.z-sa*extra
    if(y+v*k>=floor(xx,zz)+.16&&cameraSweep(x,y,z,xx-x,v*k,zz-z,radius)>.99999)break
    extra*=i<3?.5:0
   }
   q.x+=ca*extra;q.z-=sa*extra
  }
 }
 sideways=extra
 // A short dissolve only during a change of view. In a tight room, hold
 // either a clean first-person scene or an opaque figure, never a ghost.
 const low=ride?.927:.764
 if(d<low)body=false
 else if(d>low+.153)body=true
 const change=time*7.9
 coverage.value=body?Math.min(1,coverage.value+change):Math.max(0,coverage.value-change)
 if(d<(ride?.61:.438))coverage.value=0
 return coverage.value>.003
}
