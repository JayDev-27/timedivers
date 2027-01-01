// The evidence remains in the scene. Lean into it from the player's side
// of the counter and stay on the same floor. No model viewer or scene reload.
import {angle} from './traces/start.js'
import {camera,clamp,pi,v} from './engine.js'
import {floor} from './quarter.js'
import {prefs} from './preferences.js'
import {setFocus} from './optics.js'
import {ease} from './director.js'
import {sound} from './sound.js'
const framing={
 '01A':[.84,.751,.794],'01B':[1.346,.943,1.135],'01C':[1.196,2.563,.969],
 '02A':[.821,.891,1.067],'02B':[1.339,4.348,1.262],'02C':[1.293,3.596,1.174],
 '03A':[1.64,1.236,.837],'03B':[.843,2.756,3.775],'03C':[1.263,2.829,1.051],
 '04A':[.745,1.281,.814],'04B':[.896,1.897,.981],'04C':[1.372,.917,1.269],
 '05A':[1.411,1.022,3.262],'05B':[.919,1.607,2.974],'05C':[1.588,1.494,.966],
 '06A':[1.938,.771,.934],'06B':[.776,.954,1.34],'06C':[1.394,2.147,1.169]
}
export function macroLens(redraw){
 const origin=v(),point=v(),offset=v(),theta=v(),goal=v()
 let preferred=0,active=false,age=0,old=61,far=0,fov=0,eyeLine=0,grab=null,desired=0,pan=0,y=0,height=0,z=1,scale=1
 const stage=document.querySelector('#journal')
 function enter(frame,i,n){
   if(active)exit()
   active=true;age=0;old=camera.fov;fov=clamp(old,36,72)
   pan=desired=y=height=0;z=scale=1
   const [x,u]=n.stand
   point.set(...n.target)
   origin.copy(camera.position)
   offset.set(x,floor(x,u)+1.66,u).sub(point)
   far=framing[frame.id][i]
   const custom=angle(i)
   preferred=0
   if(custom){
     point.set(...custom.point);offset.set(...custom.eye).sub(point)
     preferred=custom.fov;far=offset.length()
   }
   const mag=offset.length()
   const radius=Math.min(mag,far)
   offset.normalize().multiplyScalar(radius)
   // Keep object detail visible above the subtitle safe area.
   eyeLine=.136
   if(i===0&&frame.id==='01A')sound('rattle')
   if(i===1&&frame.id==='05B')sound('request')
   if(i===0&&frame.id==='03A')sound('bell')
   document.body.classList.add('looking')
 }
 function tick(t,dt){
   if(!active)return
   age+=dt
   const k=prefs.motion?ease(0,.648,age):1
   const q=1-Math.exp(-dt*15.226)
   pan+=(desired-pan)*q;height+=(y-height)*q;scale+=(z-scale)*q
   const dist=offset.length()
   theta.copy(offset)
   if(prefs.motion)theta.applyAxisAngle(camera.up,Math.sin(age*.575)*.0392)
   theta.applyAxisAngle(camera.up,pan)
   theta.y+=height*dist
   theta.setLength(dist).add(point)
   camera.position.lerpVectors(origin,theta,k)
   camera.lookAt(point)
   const width=far/(Math.max(.23,dist)*scale)
   const target=clamp(2*Math.atan((preferred?Math.tan(preferred*pi/360):.352)*width*Math.max(1,1.35/camera.aspect))*180/pi,21,84)
   camera.fov=fov+(target-fov)*k;camera.updateProjectionMatrix()
   const shift=eyeLine*camera.fov*pi/180*k
   camera.rotateX(-shift)
   const d=point.distanceTo(camera.position)*Math.cos(shift)
   setFocus(d,.018*k*clamp(d*.78,.37,1.55),.074*k)
 }
 function exit(){
   if(!active)return
   document.body.classList.remove('looking');active=false;grab=null
   setFocus()
   camera.fov=old;camera.updateProjectionMatrix();redraw()
 }
 stage.addEventListener('pointerdown',e=>{
   if(!active||e.target.closest('button,article'))return
   grab={x:e.clientX,y:e.clientY,pan:desired,dy:y}
   stage.setPointerCapture(e.pointerId)
 })
 stage.addEventListener('pointermove',e=>{
  if(!active||!grab)return
  desired=clamp(grab.pan-(e.clientX-grab.x)*.0021,-.457,.457)
  y=clamp(grab.dy+(e.clientY-grab.y)*.0024,-.253,.413)
  redraw()
 })
 for(let end of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(end,()=>{grab=null})
 stage.addEventListener('wheel',e=>{
  if(!active||e.target.closest('article'))return
  e.preventDefault()
  z=clamp(z*Math.exp(-e.deltaY*.001),.846,1.682);redraw()
 },{passive:false})
 return {tick,enter,exit,get active(){return active}}
}
