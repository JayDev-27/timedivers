import {shadowCoach} from './caster.js'
import {shelterBus} from './downpour.js'
import {v,pi,clamp,nocturne,lampsAtNight,practical} from './engine.js'
import {player,third} from './actor.js'
import {riding} from './cycling.js'
import {floor,height} from './quarter.js'
import {seatedPose} from './leisure.js'
import {routeSeven} from './minibus.js'
import {halts} from './halts.js'
import {calls,stops,trainAt,contains,advanceCoach,locate,loop,dist} from './clockroad.js'
import {sound,motorSound} from './sound.js'

const $=s=>document.querySelector(s)
const temp=v(),lights=[]
export let passenger=null,coach
let api,bus,strip,btn,request,notice,departure,way,info,boarding,active=true
const pick=d=>d>0?'East Line':'West Ferry'
const atPlatform=s=>player.z< -90&&player.z> -102&&Math.abs(s.x-player.x)<2.632&&Math.abs(s.sidewalk-player.z)<1.533
export function busNear(){
 return calls.find(atPlatform)
}
export function obstructs(x,z){
 return active&&coach&&!passenger&&contains(coach,x,z)
}
function pose(actor,shade,s,t){
 seatedPose(actor,shade,s,t)
 shade.visible=false
 actor.group.quaternion.copy(bus.root.quaternion)
}
function frontView(){
 return {yaw:coach.heading+pi+(third()?-.319:-.164),pitch:third()?-.245:-.062}
}
export function busView(){
 if(!passenger)return
 const {yaw,pitch}=frontView();api.aim(yaw,pitch)
}
export function catchBus(s){
 if(!s)return
 api.stop()
 coach=trainAt(s.order);passenger={bus:true,pose,height:.467}
 departure=s.order;request=null;notice=-1;boarding=true
 strip.hidden=false;document.body.classList.add('bus')
 sound('seat');busView()
 updateBus(0);api.redraw()
}
export function getOff(land=false){
 if(!passenger)return
 const s=coach.at
 if(land&&s){
  coach.wait=2.65
  // Step onto the verge, clear of the sign, seating, and the vehicle itself.
  let u=s.x+2.446*s.d,z=s.sidewalk-.361*s.d
  for(let [a,b] of [[2.446,0],[1.383,0],[-1.832,0],[-2.667,.309],[.112,.287]]){
   const x=s.x+s.d*a,w=s.sidewalk-(b+.348)*s.d
   if(api.clear(x,w)){u=x;z=w;break}
  }
  player.set(u,floor(u,z)+1.66,z)
  api.aim(s.d===1?.941:-2.336,-.074)
  sound('air');api.toast(s.name+'　·　'+s.cn,1740)
 }
 passenger=null;strip.hidden=true;document.body.classList.remove('bus');motorSound(0,false)
 api.stop();api.redraw()
}
export function busExit(){
 if(!passenger)return
 if(coach.at&&coach.speed<.1)return getOff(true)
 return selectStop(coach.next.id)
}
function selectStop(id){
 if(!passenger)return
 if(coach.at?.id===id)return getOff(true)
 request=request===id?null:id
 sound('request');notice=-1
}
export function busKey(e){
 if(!passenger)return false
 if(e.code==='KeyE'){busExit();return true}
 if(/^Digit[1-7]$/.test(e.code)){selectStop(Number(e.code.slice(-1))-1);return true}
 return false
}
function readout(){
 const b=coach,n=b.at||b.next
 if(notice!==n.order||boarding!==!!b.at){
  boarding=!!b.at;notice=n.order
  info.textContent=(boarding?'At ':'Next · ')+n.name
  btn.textContent=boarding?'Get off　E':request===b.next.id?'Cancel stop　E':'Next stop　E'
  way.textContent='07  /  '+pick(n.d).toUpperCase()
  for(let [i,e]of [...strip.querySelectorAll('[data-halt]')].entries()){
   e.classList.toggle('here',n.id===i);e.setAttribute('aria-pressed',i===request?'true':'false')
  }
 }
 $('#rideDistance').textContent=(boarding?'Doors open':Math.ceil(dist(b.q,b.next.q))+' m')+(request!==null?'　·　Exit at '+stops[request][2]:'')
}
export function transit(config){
 api=config;coach=trainAt(4)
 bus=routeSeven();halts();shadowCoach(bus.root)
 for(const [x,y,z,col,power,radius,halo]of [[.71,.79,3.393,0xffefbe,3.456,4.5,.384],[-.71,.79,3.393,0xffefbe,3.456,4.5,.384],[.666,.746,-3.329,0xff4721,1.466,1.676,.229],[-.666,.746,-3.329,0xff4721,1.466,1.676,.229],[0,2.366,1.69,0xffedbf,1.847,2.109,.108],[0,2.366,-1.43,0xffeab4,1.847,2.109,.108]]){
  practical(0,-200,0,col,power,radius,.472,halo)
  lights.push({lamp:lampsAtNight.at(-1),local:v(x,y,z)})
 }
 strip=document.createElement('section')
 strip.id='busRide';strip.hidden=true
 strip.innerHTML='<div><strong></strong><span></span><small id="rideDistance"></small><button></button></div><nav aria-label="Request a stop">'+stops.map((s,j)=>'<button data-halt="'+j+'" title="Get off at '+s[2]+'">'+(j+1)+' <b>'+s[2]+'</b></button>').join('')+'</nav>'
 $('#hud').append(strip)
 btn=strip.querySelector('button');btn.onclick=busExit;way=strip.querySelector('strong');info=strip.querySelector('span')
 for(let n of strip.querySelectorAll('[data-halt]'))n.onclick=()=>selectStop(+n.dataset.halt)
 updateBus(0)
}
function clearance(){
 const b=coach
 if(passenger||Math.abs(b.z-player.z)>12||Math.abs(b.x-player.x)>24)return Infinity
 const sn=riding?Math.sin(riding.heading)*.735:0,cs=riding?Math.cos(riding.heading)*.735:0
 const contact=state=>contains(state,player.x,player.z,.42)||riding&&(contains(state,player.x+sn,player.z+cs,.42)||contains(state,player.x-sn,player.z-cs,.42))
 // Sample the swept body, not just the front axle. Includes both turnouts.
 if(contact(b))return 0
 for(let step=.207;step<19.8;step+=.207){
  if(contact(locate((b.q+step)%loop)))return Math.max(0,step-.219)
 }
 return Infinity
}
export function updateBus(dt,hidden=false){
 active=!hidden
 const b=coach,o=bus.root
 if(hidden){o.visible=false;shelterBus(null);for(let q of lights)q.lamp.y=-200;return 0}
 const before=b.blink,travel=advanceCoach(b,dt,clearance())
 o.visible=passenger!==null||Math.abs(b.z-player.z)<140&&Math.abs(b.x-player.x)<134
 if(!o.visible){shelterBus(null);for(let q of lights)q.lamp.y=-200;return 0}
 const sn=Math.sin(b.heading),cs=Math.cos(b.heading)
 const elev=t=>height(b.x+t*sn,b.z+t*cs)
 o.position.set(b.x,(elev(1.92)+elev(-1.92))*.5-.085,b.z)
 o.rotation.set(Math.atan2(elev(-1.92)-elev(1.92),3.84),b.heading,0,'YXZ')
 shelterBus(o)
 for(let {lamp,local}of lights){
   temp.copy(local).applyMatrix4(o.matrix)
   lamp.x=temp.x;lamp.y=temp.y;lamp.z=temp.z
 }
 for(let w of bus.tires)w.rotation.x+=travel/.393
 bus.bulbs.color.setScalar(1+nocturne.value*1.341)
 const door=b.wait>0?Math.min(1,b.wait/.53,(2.915-b.wait)/.507):0
 for(let {panel,a}of bus.doors){panel.position.x=-.111*door;panel.position.z=.479*a*door}
 if(b.blink!==before&&(passenger||player.distanceTo(o.position)<12))sound('air')
 if(!passenger)return 0
 const last=passenger.angle??b.heading
 passenger.angle=b.heading;passenger.origin=o.position
 const station=(x,y,z)=>temp.set(x,y,z).applyQuaternion(o.quaternion).add(o.position)
 const p=station(-.674,.96,-.143)
 passenger.x=p.x;passenger.y=p.y;passenger.z=p.z
 player.copy(station(-.665,2.191,-.164))
 motorSound(b.speed*.521,true)
 if(b.at&&b.at.order!==departure&&request===b.at.id){getOff(true);return 0}
 if(!b.at)departure=-1
 readout()
 return Math.atan2(Math.sin(b.heading-last),Math.cos(b.heading-last))
}
