import {prepareScore,say,stopVoice} from './dialogue.js'
import {setFocus} from './optics.js'
// Camera tracks run in world space. The same lighting, the character rigs
// and the physical print stay in the playable scene between shots.
import {camera,v,clamp,pi} from './engine.js'
import {sound} from './sound.js'
let score=()=>1,current=null,age=0,previous='',before=61,clearInput
export const directing=()=>!!current
export const playhead=()=>age
export const reduced=()=>document.body.classList.contains('reduced')
const panel=document.createElement('div')
panel.id='sequence';panel.hidden=true
panel.innerHTML='<div id="letterbox"></div><div id="sceneTitle"></div><div id="caption" aria-live="polite"><b></b><span></span></div><button id="fastForward">Skip <kbd>Space</kbd></button>'
document.body.append(panel)
const title=panel.querySelector('#sceneTitle'),speech=panel.querySelector('#caption'),skip=panel.querySelector('#fastForward')
const skipMarkup=skip.innerHTML
export function action(label='',shortcut='Space',style=''){
 skip.hidden=!label
 skip.className=style
 if(!label)return
 const key=document.createElement('kbd');key.textContent=shortcut
 skip.replaceChildren(label+' ',key)
}
export function slate(value=''){if(title.textContent!==value)title.textContent=value}
export function subtitle(speaker='',line='',tone=''){
 if(line===previous)return
 previous=line;speech.className=tone;speech.hidden=!line
 speech.querySelector('b').textContent=speaker;speech.querySelector('span').textContent=line
 if(line){say(speaker,line);speech.classList.remove('on');void speech.offsetWidth;speech.classList.add('on')}
}
export function ease(a,b,s){
 const k=clamp((s-a)/(b-a));return k*k*(3-2*k)
}
export function shot(from,to=from,t=0,diameter){
 const mix=i=>from[i]+(to[i]-from[i])*t
 camera.position.set(mix(0),mix(1),mix(2))
 camera.up.set(0,1,0);camera.lookAt(mix(3),mix(4),mix(5))
 if(from[7]||to[7])camera.rotateZ((from[7]||0)*(1-t)+(to[7]||0)*t)
 camera.fov=Math.min(94,2*Math.atan(Math.tan(mix(6)*pi/360)*Math.max(1,1.53/camera.aspect))*180/pi)
 camera.updateProjectionMatrix()
 if(current){
  const distance=Math.hypot(mix(0)-mix(3),mix(1)-mix(4),mix(2)-mix(5))
  setFocus(distance,diameter??Math.min(.026,Math.max(.0001,distance-.34)*.0182))
 }
}
export function configureDirector(stop){clearInput=stop}
export function play(track){
 if(current)finish(true)
 before=camera.fov;age=0;current=track;previous=null
 stopVoice();score=prepareScore(track.beats,track.duration)
 clearInput?.();document.body.classList.add('directing')
 title.textContent=track.title||'';panel.hidden=false
 skip.hidden=false;skip.className='';skip.innerHTML=skipMarkup
 subtitle();track.start?.()
}
export function direct(t,dt){
 if(!current)return
 const scene=current
 const proposed=age+dt*score(age)
 age=scene.advance?.(age,proposed,dt)??proposed
 if(!scene.manual&&age>=scene.duration){scene.frame(scene.duration,t,dt);finish(false);return}
 scene.frame(age,t,dt)
}
export function finish(fast){
 if(!current)return
 const end=current;current=null;setFocus();stopVoice()
 camera.fov=before;camera.up.set(0,1,0);camera.updateProjectionMatrix()
 panel.hidden=true;document.body.classList.remove('directing');clearInput?.()
 end.end?.(fast)
}
export function directKey(e){
 if(!current)return false
 if(current.manual){
  if(!e.repeat&&e.code==='Escape'&&current.canCancel?.()!==false)finish(true)
  else if(!e.repeat)current.key?.(e)
  if(['Space','Enter','KeyE','Escape'].includes(e.code))e.preventDefault()
  return true
 }
 if(['Escape','Space','Enter','KeyE'].includes(e.code)){
  e.preventDefault()
  if(!e.repeat&&age>.18)finish(true)
 }
 return true
}
skip.onclick=()=>{
 if(current?.manual)current.key?.({code:'Space'})
 else if(current)finish(true)
}

