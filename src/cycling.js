import {T,scene,sun,v,clamp,pi,blocked,occludes} from './engine.js'
import {floor} from './quarter.js'
import {levelName} from './portals.js'
import {scooter,lightsOff} from './scooter.js'
import {bicycle} from './cycleModel.js'
import {attachCycle} from './caster.js'
import {sound} from './sound.js'
export const fleet=[]
export let riding=null
let lastBike,buildings,cyclable,footpath,person,notify
const roadFurniture=()=>document.querySelector('#bikeKey')
const odometer=()=>document.querySelector('#speed')
const hint=()=>document.querySelector('#hint')
let walkHint,coast=0
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const moveToward=(a,b,ds)=>a+clamp(b-a,-ds,ds)
const indoors=new Set(['L01','L03','L04','L05','L06','L07','L08','L10','L11','L13','L14','L15','L18','L19','L20','L21','L22','L24','L25','L26','L27','L28','L29','L30'])
export function setupBikes({data,clear,canStep,player,toast}){
 buildings=data.places.filter(p=>indoors.has(p.id)).map(p=>p.rect)
 person=player;cyclable=clear;footpath=canStep;notify=toast;walkHint=hint().innerHTML
}
export function parkBike(x,y,z,colour,a,motor=false){
 const model=motor?scooter(colour):bicycle(colour),heading=a+pi*.5
 let b={...model,x,y,z,heading,spin:0,crank:1.16,turn:0,tilt:0,grade:0,speed:0,metres:0}
 model.root.rotation.order='YXZ'
 rest(b);fleet.push(b)
}
function rest(b){
 b.speed=b.turn=b.tilt=0
 b.root.position.set(b.x,b.y+.006,b.z);b.root.rotation.set(-b.grade,b.heading,.052,'YXZ')
 b.root.userData.detail=[b.x,b.z,39]
 b.root.traverse(o=>{if(o.isMesh)o.castShadow=true})
 b.pose(.095,b.spin,b.crank)
}
function open(x,z){
 if(levelName()!=='Street'||!cyclable(x,z))return false
 if(x>-3.623&&x<10.612&&z>11.965&&z<23.003)return false
 if(x>206.92&&x<225.31&&z>24.054&&z<28.06)return false
 if(z<.031&&z> -7&&[[-9,3.98],[9.36,4.34],[-27,5.23],[29.55,5.05],[-52,4.52]].some(([u,r])=>Math.abs(u-x)<r))return false
 return !buildings.some(([a,b,w,d])=>x>a-.075&&z>b-.075&&x<a+w+.075&&z<b+d+.075)
}
export function cycleNear(p){
 if(levelName()!=='Street')return
 let winner,best=2.17
 for(let b of fleet){
  let dx=p.x-b.x,dz=p.z-b.z,d=Math.hypot(dx,dz)
  if(d>=best||Math.abs(p.y-b.y-1.66)>.514)continue
  if([.25,.5,.75].some(t=>occludes(b.x+dx*t,b.z+dz*t,b.y+.916)))continue
  best=d;winner=b
 }
 return winner
}
export function cycleBlocks(x,z,skip){
 for(let b of fleet){
  if(b===skip||b===riding||Math.abs(x-b.x)>1.21||Math.abs(z-b.z)>1.21)continue
  if(Math.abs(floor(x,z)-b.y)>.5)continue
  const cs=Math.cos(b.heading),sn=Math.sin(b.heading)
  let n=(x-b.x)*cs-(z-b.z)*sn,t=(x-b.x)*sn+(z-b.z)*cs
  if(Math.abs(n)<.344&&Math.abs(t)<1.04)return true
 }
 return false
}
function safe(x,z,theta,b){
 let h=floor(x,z)
 // Three body samples and both tyre edges. Substeps prevent slipping
 // through a post when the frame time jumps on asset arrival.
 for(let t of [0,.34,-.34,.716,-.716]){
  let u=x+Math.sin(theta)*t,w=z+Math.cos(theta)*t
  if(!open(u,w)||Math.abs(floor(u,w)-h)>.20||cycleBlocks(u,w,b)||!footpath(x,z,u,w,true))return false
 }
 return true
}
export function mount(yaw,fromRack=false,override=null){
 const p=person
 if(!open(p.x,p.z)){
  notify('Roll the bike out onto an open street, the promenade or the bridge.')
  return false
 }
 const nearby=cycleNear(p),b=override||(nearby&&(fromRack||!nearby.motor)?nearby:null)||(lastBike&&!lastBike.motor?lastBike:fleet.find(q=>!q.motor))
 let heading=fromRack&&b.motor?b.heading:yaw+pi
 // Joining Salt Street from a front door should never send the player straight
 // into the opposite window. Face the road when there is little room to turn.
 if(p.z>.03&&p.z<12.24&&p.x>=-135){
  if(Math.abs(Math.sin(heading))>.401||p.z<3||p.z>9||fromRack){
   const side=Math.sin(heading)>0?1:-1
   heading=side*pi/2+(p.z<3?-side*.476:p.z>9?side*.426:0)
  }
 }
 const tests=[]
 if(!fromRack&&p.z>3&&p.z<9.19&&p.x>-125&&p.x<250){
  const deliveryLane=Math.abs(p.z-8.234)<.65?6.873:Math.abs(p.z-4.201)<.854?5.671:p.z
  if([.3,.6,.9].every(k=>open(p.x,p.z+(deliveryLane-p.z)*k)))tests.push([p.x,deliveryLane])
 }
 if(nearby&&fromRack)tests.push([b.x,b.z],[.61*p.x+.39*b.x,.61*p.z+.39*b.z])
 tests.push([p.x,p.z])
 if(nearby)tests.push([b.x,b.z])
 let found
 for(let [x,z]of tests){
  for(let turn of [0,.393,-.393,.785,-.785,pi*.5,-pi*.5]){
   if(safe(x,z,heading+turn,b)){found={x,z,heading:heading+turn};break}
  }
  if(found)break
 }
 if(!found){notify('There isn’t room to pedal here. Walk a few steps into the lane.');return false}
 riding=lastBike=b;Object.assign(b,found)
 p.x=b.x;p.z=b.z;b.y=floor(b.x,b.z);p.y=b.y+1.716
 b.grade=b.tilt=b.turn=b.speed=0
 b.root.visible=true;delete b.root.userData.detail
 b.root.traverse(o=>{if(o.isMesh)o.castShadow=false})
 attachCycle(b.root);sun.shadow.needsUpdate=true
 b.root.rotation.set(0,b.heading,0,'YXZ');b.root.position.set(b.x,b.y,b.z)
 roadFurniture().setAttribute('aria-pressed','true')
 roadFurniture().firstChild.nodeValue='Park '
 odometer().hidden=false
 hint().innerHTML=b.motor?'W throttle　 A / D steer　 S brake & reverse　 Shift boost　 H horn':'W pedal　 A / D steer　 S brake & back up　 Shift sprint　 H bell'
 document.body.classList.add('cycling')
 sound('mount')
 if(!b.metres)notify('Space to brake　·　B to park',1700)
 return true
}
export function park(silent=false){
 const b=riding,p=person
 if(!b)return
 b.y=floor(b.x,b.z)
 rest(b);lightsOff();attachCycle(null)
 riding=null
 if(!silent){
   for(let off of [-.648,.648,-.92,.92]){
    let u=b.x+Math.cos(b.heading)*off,w=b.z-Math.sin(b.heading)*off
    if(footpath(b.x,b.z,u,w)&&!cycleBlocks(u,w)){p.x=u;p.z=w;break}
   }
   // In a narrow gap leave a little more space at one end of the bike.
   if(cycleBlocks(p.x,p.z)){
    for(let offset of [1.17,-1.17]){
     const x=b.x+offset*Math.sin(b.heading),z=b.z+offset*Math.cos(b.heading)
     if(footpath(b.x,b.z,x,z)&&!cycleBlocks(x,z)){p.x=x;p.z=z;break}
    }
   }
   p.y=floor(p.x,p.z)+1.66
   sound('mount')
 }
 document.body.classList.remove('cycling')
 roadFurniture().setAttribute('aria-pressed','false')
 roadFurniture().firstChild.nodeValue='Bike '
 odometer().hidden=true;hint().innerHTML=walkHint
 sun.shadow.needsUpdate=true
}
export function cycleStep(dt,f,steer,brake,sprint){
 let b=riding,p=person
 const target=brake?0:f>0?(b.motor?(sprint?14.79:9.89):(sprint?10.74:6.33)):f<0?-1.725:0
 const opposing=f*b.speed<0,k=brake?(b.motor?12.34:10.42):opposing?7.881:f?(b.motor?(sprint?6.8:5.1):sprint?4.83:3.105):.79+.023*b.speed*b.speed
 let sp=moveToward(b.speed,target,k*dt)
 if(sp>.31&&!brake)sp-=Math.sin(b.grade)*dt*4.54
 const rate=clamp(2.372-.08*Math.abs(sp),1.41,2.073)
 let desired=steer*clamp(1.65/(Math.abs(sp)+1.037),.164,.673)
 b.turn+=(desired-b.turn)*(1-Math.exp(-dt*10.51))
 let yawRate=b.turn*(rate/(clamp(1.65/(Math.abs(sp)+1.037),.164,.673)))
 if(sp<-.15)yawRate*=-1
 let parts=Math.max(1,Math.ceil(Math.abs(sp)*dt/.118)),commit=0
 for(let j=0;j<parts;j++){
   let a=b.heading+yawRate*dt/parts,d=sp*dt/parts
   let x=b.x+d*Math.sin(a),z=b.z+d*Math.cos(a)
   if(safe(x,z,a,b)){
     b.heading=a;b.x=x;b.z=z;commit+=d
   }else if(safe(b.x,b.z,a,b)){b.heading=a;sp=0;break}
   else if(Math.abs(d)>.0001&&safe(b.x+d*Math.sin(b.heading),b.z+d*Math.cos(b.heading),b.heading,b)){
     b.x+=d*Math.sin(b.heading);b.z+=d*Math.cos(b.heading);commit+=d
   }else{sp=0;break}
 }
 b.speed=sp;b.metres+=Math.abs(commit);b.spin+=commit/(b.motor?.235:.338)
 if(!b.motor&&f&&sp*f>0)b.crank+=commit/(sprint?.863:.713)
 b.tilt+=(clamp(yawRate*sp*.038,-.321,.321)-b.tilt)*(1-Math.exp(-dt*6.983))
 const y=(t)=>floor(b.x+t*Math.sin(b.heading),b.z+t*Math.cos(b.heading))
 const reach=b.motor?.614:.545,fy=y(reach),by=y(-reach)
 b.grade+=(Math.atan2(fy-by,reach*2)-b.grade)*(1-Math.exp(-dt*17))
 b.y+=((fy+by)*.5+.012-b.y)*(1-Math.exp(-dt*23))
 p.x=b.x;p.z=b.z;p.y=b.y+1.719
 b.root.position.set(b.x,b.y,b.z)
 b.root.rotation.set(-b.grade,b.heading,-b.tilt,'YXZ')
 b.pose(b.turn,b.spin,b.crank,brake||opposing,sp)
 odometer().innerHTML='<strong>'+Math.round(Math.abs(sp)*3.6)+'</strong> km/h<span>'+Math.round(b.metres)+' m　•　B to park</span>'
 if(!b.motor)coast+=Math.abs(commit)
 if(coast>.568){coast=0;sound(f?'pedal':'coast')}
 return wrap(b.heading-pi)
}
export function lastParked(){return riding?null:lastBike}
