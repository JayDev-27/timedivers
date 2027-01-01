// A small magnetic hoist. Acceleration drives a damped pendulum below the trolley.
// Anchor points are shared by the floor paint, controls and physical collision.
import {T,v,pi,scene,B,C,solid,clamp,camera,sun,line,model,label,practical} from './engine.js'
import {fieldStop} from './fieldwork.js'
import {sound} from './sound.js'
import {fabricate} from './fabricate.js'
const ink=0x303d48,steel=0x9bafad,silver=0xc6cdca,rust=0x853b29,coral=0xdc5a33,blue=0x38697a,tar=0x222934,ochre=0xfab541,paper=0xefddad,green=0x5ce3c5
export const footbridge='Gantry deck'
function build(){
 const truck=fabricate(),head=fabricate(),claw=fabricate(),cargo=fabricate()
 for(let d of [-1,1]){
  truck.box(0,.298,d*.429,5.931,.476,.177,coral)
  for(let y of [.079,.559])truck.box(0,y,d*.427,5.954,.064,.274,rust)
  for(let j=-5;j<=5;j++){
   truck.box(j*.536,.316,d*.429,.069,.523,.296,rust)
   truck.box(j*.536,.301,d*.582,.037,.443,.029,silver)
  }
  truck.box(d*2.556,.017,0,.519,.244,1.48,ink)
  truck.round(d*2.888,.216,0,.298,.387,.867,coral)
  for(let k of [-1,1]){
   let x=d*2.556
   truck.rod([x-.118,-.071,k*.52],[x+.118,-.071,k*.52],.161,tar,true)
   truck.rod([x-.194,-.071,k*.52],[x+.194,-.071,k*.52],.104,silver,true)
  }
  for(let h of [.137,.347])truck.rod([-2.183,h,d*.563],[2.184,h,d*.563],.014,paper)
  head.box(0,.058,d*.361,.942,.363,.224,ink)
  head.rod([-.462,.263,d*.396],[.461,.263,d*.396],.126,blue,true)
  head.box(d*.429,.081,0,.126,.573,.694,ochre)
  head.rod([d*.228,-.232,-.214],[d*.228,-.232,.214],.166,ink,true)
  claw.box(.511*d,.186,0,.169,.307,.852,tar)
  claw.box(.545*d,.136,0,.13,.106,.976,silver)
  claw.box(0,.207,.48*d,1.175,.267,.083,ochre)
  claw.rod([.279*d,.354,0],[.279*d,.617,0],.037,tar,true)
  for(let k=-2;k<=2;k++)claw.box(k*.207,.202,.525*d,.094,.255,.023,tar,[0,0,-.399])
 }
 head.rod([-.331,-.143,0],[.328,-.143,0],.169,steel,true)
 head.box(0,.435,0,.831,.122,.837,blue)
 claw.round(0,.157,0,1.239,.316,.981,blue)
 claw.box(0,.022,0,1.091,.072,.97,ink)
 for(let i=0;i<3;i++){
   let x=(i-1)*.312
   cargo.rod([x,.236,-1.219],[x,.236,1.214],.149,steel,true)
   for(let d of [-1,1]){
    cargo.rod([x,.236,d*1.213],[x,.236,d*1.222],.132,tar,true)
    cargo.hoop(x,.236,d*1.223,.144,.009,silver)
   }
 }
 for(let k of [-1,1]){
  let t=k*.837
  cargo.box(0,.06,t,1.115,.115,.129,rust)
  cargo.box(0,.422,t,.997,.061,.131,ochre)
  cargo.box(0,.43,t*.372,1.093,.095,.116,steel)
  for(let d of [-1,1])cargo.box(d*.488,.244,t,.052,.384,.119,ochre)
 }
 const group=new T.Group(),all=[truck,head,claw,cargo].map((part,i)=>{
  const m=part.mesh(['Bridge • 02','Trolley','Electromagnet','East Rail • rolled steel'][i]);group.add(m);m.castShadow=false;return m
 })
 const ropes=[],rod=new T.CylinderGeometry(.013,.013,1,7),ropeMat=new T.MeshStandardMaterial({color:0x2d353f})
 for(let j=0;j<4;j++){let mesh=new T.Mesh(rod,ropeMat);group.add(mesh);ropes.push(mesh)}
 scene.add(group);group.name='Magnetic hoist • East Rail'
 return {group,all,ropes}
}
export function craneKit(X,H){
 const {group,all:[truck,trolley,claw,cargo],ropes}=build()
 const rail=H+6.453,ground=H+.017,lowest=ground+.473,high=H+2.816
 const stops=[{x:X+1.032,z:30.496},{x:X-1.171,z:35.785}]
 for(let [i,q] of stops.entries()){
  const paint=i===0?ochre:green
  for(let d of [-1,1]){
   B(q.x+d*.712,ground-.009,q.z,.077,.015,2.926,paint,'flat')
   B(q.x,ground-.009,q.z+d*1.482,1.493,.015,.068,paint,'flat')
   for(let s of [-1,1])B(q.x+d*.681,ground,q.z+1.41*s,.166,.025,.179,paint,'glow')
   B(q.x+d*.512,ground-.009,q.z,.034,.016,2.51,paint,'flat')
  }
  q.bounds=solid(q.x,q.z,1.113,2.431,H,lowest)
 }
 const state={active:false,from:0,x:X,z:32.1,vx:0,vz:0,dx:0,dz:0,ux:0,uz:0,y:high,
   phase:'empty',loads:0,elapsed:0,swing:0,view:0}
 const up=v(0,1,0),a=v(),b=v(),delta=v()
 function place(){
   const {x,z,y,from,phase}=state
   truck.position.set(X,rail,z);trolley.position.set(x,rail,z)
   claw.position.set(x+state.dx,y,z+state.dz)
   const i=phase==='loaded'||phase==='lift'||phase==='drop'
   let platform=stops[from]
   if(i)cargo.position.set(claw.position.x,y-.473,claw.position.z)
   else cargo.position.set(platform.x,ground,platform.z)
   for(let [j,q] of stops.entries())q.bounds[5]=j===from&&!i?lowest:H-.01
   for(let j=0;j<4;j++){
    const s=j%2===0?1:-1,d=j<2?1:-1
    a.set(x+.202*s,rail-.213,z+.142*d)
    b.set(claw.position.x+.276*s,y+.38,claw.position.z+.193*d)
    delta.subVectors(a,b);ropes[j].position.lerpVectors(a,b,.5)
    ropes[j].scale.y=delta.length();ropes[j].quaternion.setFromUnitVectors(up,delta.normalize())
   }
 }
 group.userData.detail=[X,32,124];place()

 const display=document.createElement('section')
 display.id='winch';display.hidden=true
 display.innerHTML=`<header><div><small>EAST RAIL　/　02</small><h2>Transfer the pipes</h2></div>
 <div class="loadcount"><span>Loads</span><b>00</b></div></header>
 <div class="telemetry"><span class="axis"></span><span class="drift"></span><i></i></div>
 <div class="hoistcursor"></div><div class="hoistgoal"></div>
 <div class="hoistradar"><div class="hoistbase"></div><div class="hoistdest"></div><div class="hoistpoint"></div><em>WORK AREA</em></div>
 <div class="hoistinfo"><p>Drive the magnet above the pipes</p>
 <nav><button data-key="Space">Lift　<kbd>Space</kbd></button><button data-key="KeyV">Overhead　<kbd>V</kbd></button><button data-key="KeyE">Back　<kbd>E</kbd></button></nav></div>
 <div class="hoiststick">${[['KeyW','↑'],['KeyA','←'],['KeyS','↓'],['KeyD','→']].map(([code,label])=>'<button data-hold="'+code+'" aria-label="Move '+label+'">'+label+'</button>').join('')}</div>
 <div class="hoisthelp">W A S D　/　Move the crane</div>`
 document.body.append(display)
 const $=q=>display.querySelector(q)
 const keys=new Set(),pt=v(),physical=v()
 let resume,notice='',timeout=0,oldFov=61
 const pace=(a,b,k)=>a+(b-a)*k
 const feedback=(s,period=1.63)=>{notice=s;timeout=period}
 const target=()=>stops[state.phase==='loaded'||state.phase==='lift'||state.phase==='drop'?1-state.from:state.from]
 function capture(){
   if(state.active)return
   oldFov=camera.fov;state.active=true;state.view=0;state.elapsed=0
   notice='';timeout=0;keys.clear()
   state.vx=state.vz=state.ux=state.uz=state.dx=state.dz=0
   display.hidden=false;document.body.classList.add('lifting');sound('seat')
   camera.fov=55;camera.updateProjectionMatrix()
 }
 function leave(){
  if(!state.active)return
  state.active=false;keys.clear()
  camera.up.set(0,1,0);camera.fov=oldFov;camera.updateProjectionMatrix()
  state.view=0;claw.visible=true;for(let mesh of ropes)mesh.visible=true
  // The return brake keeps unplaced pipes in the starting cradle.
  state.phase='empty';state.y=high;state.dx=state.dz=0;state.ux=state.uz=0
  place();display.hidden=true;document.body.classList.remove('lifting')
  sound('seat');resume?.();resume=null
 }
 function enter({stop,redraw}){
   stop();resume=redraw;capture();redraw()
 }
 fieldStop(265.522,H+1.133,26.127,'Operate the travelling crane',enter,2.357,footbridge)
 function closeEnough(){
  const q=target()
  return Math.hypot(q.x-state.x-state.dx,q.z-state.z-state.dz)<.494&&Math.hypot(state.vx,state.vz)<.642&&state.swing<.224
 }
 function lower(){
  if(!['empty','loaded'].includes(state.phase))return
  const q=target()
  if(!closeEnough()){
   sound('thud')
   const range=Math.hypot(q.x-state.x,q.z-state.z)
   feedback(range<.549?'Let the trolley settle.':'Move over the lit rectangle.');return
  }
  state.vx=state.vz=0
  state.phase=state.phase==='empty'?'pick':'drop'
  state.elapsed=0;state.originX=state.x;state.originZ=state.z
  timeout=0;sound('air')
 }
 function act(k){
  if(k==='KeyV'){
   state.view=1-state.view;camera.fov=state.view?61:55;camera.updateProjectionMatrix()
   sound('seat')
  }else if(k==='KeyE'||k==='Escape')leave()
  else if(k==='Space')lower()
  else if(k==='KeyR'){
   state.phase='empty';state.x=X;state.z=32.1;state.y=high
   state.vx=state.vz=state.ux=state.uz=state.dx=state.dz=0;keys.clear();feedback('Cargo back on its cradle.');place()
  }
 }
 function key(e){
  if(!state.active)return false
  if(['Space','ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault()
  keys.add(e.code);act(e.code);return true
 }
 window.addEventListener('keyup',e=>keys.delete(e.code))
 window.addEventListener('blur',()=>keys.clear())
 display.addEventListener('pointerdown',e=>{
  const q=e.target.closest('[data-hold]')
  if(!q)return
  e.preventDefault();q.setPointerCapture(e.pointerId);keys.add(q.dataset.hold)
 })
 display.addEventListener('lostpointercapture',e=>keys.delete(e.target.dataset.hold))
 display.addEventListener('click',e=>{
  const k=e.target.closest('[data-key]')?.dataset.key
  if(k){e.target.blur();act(k)}
 })
 const pressed=(key,alt)=>+(keys.has(key)||keys.has(alt))
 const ease=t=>t*t*(3-2*t)
 const project=(el,x,y,z)=>{
  pt.set(x,y,z).project(camera)
  el.hidden=pt.z>1||Math.abs(pt.x)>1.01||Math.abs(pt.y)>1.01
  el.style.left=(pt.x*.5+.5)*100+'%';el.style.top=(.5-pt.y*.5)*100+'%'
 }
 function radar(el,x,z){
  el.style.left=(.5-(x-X)/4.82)*100+'%';el.style.top=(.5-(z-32.935)/11.678)*100+'%'
 }
 function view(){
  const {view,phase,x,z,dx,dz,from}=state,q=target()
  claw.visible=!view;for(let mesh of ropes)mesh.visible=!view
  if(view){
   camera.position.set(x,rail-.476,z)
   camera.up.set(0,0,1);camera.lookAt(x,H,z)
  }else{
   camera.up.set(0,1,0)
   camera.position.set(X,H+5.479,24.486)
   camera.lookAt(X,H+.702,32.874)
  }
  camera.updateMatrixWorld()
  const ready=closeEnough(),idle=phase==='empty'||phase==='loaded'
  const label=({pick:'Engaging the magnet',lift:'Raising the pipes',drop:'Lowering onto the cradle',return:'Returning the magnet'})[phase]
  const ok=idle&&ready
  display.classList.toggle('aligned',ok)
  radar($('.hoistpoint'),x+dx,z+dz)
  radar($('.hoistbase'),stops[from].x,stops[from].z)
  radar($('.hoistdest'),stops[1-from].x,stops[1-from].z)
  project($('.hoistcursor'),x+dx,ground+.541,z+dz)
  project($('.hoistgoal'),q.x,ground+.531,q.z)
  $('.hoistgoal').hidden||=!idle
  $('.hoistbase').classList.toggle('fixed',phase!=='empty')
  $('.hoistdest').classList.toggle('fixed',phase==='empty')
  $('.loadcount b').textContent=String(state.loads).padStart(2,'0')
  $('.axis').textContent='Offset　'+Math.hypot(q.x-x-dx,q.z-z-dz).toFixed(2)+' m'
  $('.drift').textContent='Sway　'+(state.swing*100).toFixed(0)+' cm'
  $('.telemetry i').style.width=clamp(state.swing*3)*100+'%'
  $('.hoistinfo p').textContent=timeout>0?notice:label||(ready?phase==='empty'?'Magnet lined up. Lift the pipes.':'Over the cradle. Lower the pipes.':phase==='empty'?'Move the cross over the pipes.':'Carry the pipes to the empty cradle.')
  const m=$('[data-key="Space"]');m.disabled=!idle
  m.firstChild.nodeValue=(phase==='loaded'||phase==='drop'?'Lower':'Lift')+'　'
  $('[data-key="KeyV"]').firstChild.nodeValue=(state.view?'Wide':'Overhead')+'　'
 }
 function step(dt){
  const s=state,q=target(),holding=s.phase==='loaded'
  s.elapsed+=dt;timeout-=dt
  if(s.phase==='empty'||holding){
   const left=pressed('KeyA','ArrowLeft')-pressed('KeyD','ArrowRight')
   const toward=pressed('KeyW','ArrowUp')-pressed('KeyS','ArrowDown')
   const rate=holding?1.834:2.631,gain=1-Math.exp(-dt*(holding?9.813:11.83))
   let vx=pace(s.vx,left*rate*.81,gain),vz=pace(s.vz,toward*rate,gain)
   if(s.x+vx*dt<X-1.76||s.x+vx*dt>X+1.76)vx=0
   if(s.z+vz*dt<27.894||s.z+vz*dt>37.878)vz=0
   // A lateral impulse at the trolley and semi-implicit integration at the magnet.
   const load=holding?.522:.463
   s.ux-=load*(vx-s.vx);s.uz-=load*(vz-s.vz)
   s.ux-=(s.dx*18.57+s.ux*5.95)*dt;s.uz-=(s.dz*18.57+s.uz*5.95)*dt
   s.dx+=s.ux*dt;s.dz+=s.uz*dt;s.x+=vx*dt;s.z+=vz*dt;s.vx=vx;s.vz=vz
  }else{
   let lower=s.phase==='pick'||s.phase==='drop'
   const t=clamp(s.elapsed/1.137)
   s.ux=s.uz=0;s.dx*=Math.exp(-dt*8);s.dz*=Math.exp(-dt*8)
   if(lower){
    s.x=pace(s.originX,q.x,ease(t));s.z=pace(s.originZ,q.z,ease(t))
   }
   s.y=lower?pace(high,lowest,ease(t)):pace(lowest,high,ease(t))
   if(t===1){
    if(s.phase==='drop'){
     s.phase='return';s.from=1-s.from;s.loads++
     sound('load');feedback('Load '+s.loads+' secured. E to step away.',3.164)
    }else if(s.phase==='pick'){s.phase='lift';sound('load')}
    else {s.phase=s.phase==='return'?'empty':'loaded';sound('seat')}
    s.elapsed=0
   }
  }
  s.swing=Math.hypot(s.dx,s.dz)
 }
 function update(dt){
  if(!state.active)return
  for(let d=dt;d>0;d-=.01)step(Math.min(d,.01))
  place();view()
 }
 return {state,enter,key,leave,update,get active(){return state.active}}
}
