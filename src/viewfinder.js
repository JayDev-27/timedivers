import {camera,canvas,clamp,pi} from './engine.js'
import {profile,spotFocus} from './film.js'
import {setFocus} from './optics.js'
import {prefs} from './preferences.js'
const $=id=>document.getElementById(id)
const mm=[16,18,20,24,28,31,35,40,50,55,65,75,85,100,120,135,160,200]
const stops=[1.4,2,2.8,4,5.6,8,11,16]
const sign=x=>x>0?'+'+x:x<0?'−'+Math.abs(x):'0'
const metres=x=>x>=108?'∞':(x<2?x.toFixed(2):x<10?x.toFixed(1):x.toFixed(0))+' m'
export function lensControls({redraw,blocked}){
 const finder=$('finder')
 const macro=profile.enhanced
 let mounted=false,active=false,length=5,iris=3,exposure=0,lock=false,distance=10,want=10,fresh=true,epoch=0,spin=0
 let lastTick=0,targetFov=42,grid=0
 const inner=$('glassReadout')
 const dial=(key,label,before,after,down,up)=>'<div class="dial" data-name="'+key+'"><button data-control="'+key+'-" title="'+before+' ('+down+')" aria-label="'+before+'">−</button><div><span>'+label+'</span><b id="reading-'+key+'"></b></div><button data-control="'+key+'+" title="'+after+' ('+up+')" aria-label="'+after+'">+</button></div>'
 inner.innerHTML=dial('focal','Zoom','Wider','Closer','scroll or 1','scroll or 2')+(macro?
   dial('iris','Aperture','Open iris','Close iris','[',']')+dial('ev','Exposure','Darker','Brighter','−','=')+
   dial('plane','Distance','Focus closer','Focus farther',',','.'):'')
 const read=(id,value)=>{const node=$('reading-'+id);if(node&&node.textContent!==value)node.textContent=value}
 function refresh(){
   read('focal',mm[length]+' mm')
   if(macro){
     read('iris','ƒ '+stops[iris]);read('ev',sign(Math.round(10*exposure/3)/10)+' EV')
     read('plane',metres(distance))
   }
   $('lockFocus').textContent=lock?'MF':'AF'
   $('lockFocus').setAttribute('aria-pressed',String(lock))
   $('lockFocus').hidden=!macro
   finder.dataset.grid=grid
   targetFov=2*Math.atan(12/mm[length])*180/pi
   redraw()
 }
 function synchronize(){
   camera.fov=targetFov;camera.updateProjectionMatrix()
   if(macro)setFocus(distance,.0005*mm[length]/stops[iris],exposure/3)
 }
 function change(c){
   const p=c.endsWith('+')?1:-1
   if(c.startsWith('focal'))length=clamp(length+p,0,mm.length-1)
   else if(c==='grid')grid=(grid+1)%3
   else if(c==='reset'){length=5;iris=3;exposure=0;lock=false;grid=0;fresh=true;epoch++}
   else if(!macro)return
   else if(c.startsWith('iris'))iris=clamp(iris+p,0,stops.length-1)
   else if(c.startsWith('ev'))exposure=clamp(exposure+p,-9,9)
   else if(c.startsWith('plane')){
    lock=true;epoch++;want=distance=clamp(distance*2**(p/5),.136,112)
   }else if(c==='lock'){
    lock=!lock;epoch++;want=distance
   }else return
   refresh()
   if(prefs.motion===false)synchronize()
 }
 finder.addEventListener('click',event=>{
   const button=event.target.closest('[data-control]')
   if(!button||blocked())return
   change(button.dataset.control)
   button.blur()
 })
 function autofocus(d){
  if(!active||!macro)return
  lock=false;fresh=false;epoch++
  distance=want=clamp(d,.136,112)
  refresh();synchronize()
 }
 function enable(on){
   active=on;mounted=false;epoch++;fresh=true;spin=0
   finder.hidden=!on
   document.body.classList.toggle('shooting',on)
   if(on){
    // A new composition always starts on the wide prime. Exposure and
    // aperture may carry across a sequence of pictures in the same light.
    length=5;lock=false;grid=0;distance=want=10
    lastTick=performance.now()
    refresh();synchronize()
   }else{
    camera.fov=61;camera.updateProjectionMatrix();setFocus()
   }
 }
 function tick(t){
   if(!active)return
   const dt=clamp((t-lastTick)*.001,0,.085)
   lastTick=t
   if(macro&&!lock){
     const seen=epoch
     spotFocus(d=>{
      if(seen!==epoch||!active||lock)return
      want=clamp(d,.136,112)
      if(fresh){distance=want;fresh=false;redraw()}
     })
     // Interpolate optical power, to avoid hunting across distant skylines.
     if(Math.abs(distance-want)>.008){
       distance=1/(1/distance+(1/want-1/distance)*(prefs.motion?1-Math.exp(-dt*15):1))
       read('plane',metres(distance))
     }
   }
   if(Math.abs(camera.fov-targetFov)>.004){
    camera.fov+=(targetFov-camera.fov)*(prefs.motion?1-Math.exp(-dt*26):1)
    camera.updateProjectionMatrix();redraw()
   }
   if(macro)setFocus(distance,.0005*mm[length]/stops[iris],exposure/3)
 }
 const shortcuts={Digit1:'focal-',Digit2:'focal+',BracketLeft:'iris-',BracketRight:'iris+',Minus:'ev-',Equal:'ev+',Comma:'plane-',Period:'plane+',KeyX:'lock',KeyH:'grid',Digit0:'reset'}
 function key(e){
   if(!active||!shortcuts[e.code])return false
   e.preventDefault();change(shortcuts[e.code]);return true
 }
 canvas.addEventListener('wheel',e=>{
  if(!active||blocked()||e.metaKey||e.ctrlKey)return
  e.preventDefault()
  spin+=e.deltaY*[1,24,320][e.deltaMode]
  if(Math.abs(spin)<19)return
  change((e.shiftKey?'plane':e.altKey?'iris':'focal')+(spin<0?'+':'-'));spin=0
 },{passive:false})
 function telephoto(){
   if(!active)return
   mounted=true;length=mm.indexOf(100);refresh();synchronize()
 }
 return {enable,autofocus,key,tick,telephoto,reset:()=>change('reset'),
  get mounted(){return mounted},
  get status(){return {active,mm:mm[length],fstop:stops[iris],ev:exposure/3,distance,want,lock,grid}}}
}

