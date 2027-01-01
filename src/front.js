import {camera} from './engine.js'
import {sound} from './sound.js'
import {shot,reduced} from './director.js'
const $=s=>document.querySelector(s)
export function front({journal,cases,stop,free,settings,prologue}){
 const nav=$('#startActions')
 let open=false,items,index=0,begin=0
 function choose(i,focus=false){
  index=(i+items.length)%items.length
  items.forEach((b,j)=>b.classList.toggle('hot',index===j))
  if(focus)items[index].focus({preventScroll:true})
 }
 function ready(){
  if(!window.opening.launch){window.opening.enter();return}
  open=true;stop();begin=performance.now()*.001
  const saved=journal.status.case
  if(saved){
   $('#resumeCase').textContent=journal.status.ending?'Review outcome':'Continue'
   $('#resumeCase').hidden=false
   $('#storyStart').hidden=true
  }
  items=[...nav.querySelectorAll('button:not([hidden])')]
  items.forEach((button,i)=>{
   button.onpointerenter=button.onfocus=()=>choose(i)
   button.onclick=()=>{
    sound('page')
    if(button.id==='startSettings'){settings();return}
    if(!open)return
    open=false;stop();camera.fov=61;camera.updateProjectionMatrix()
    window.opening.exit()
    if(button.id==='storyStart')return prologue()
    if(button.id==='freeRoam')return free()
    if(button.id==='caseList')journal.catalog()
    if(button.id==='resumeCase')journal.current()
   }
  })
  window.opening.enter();choose(0)
 }
 function key(e){
  if(!open)return false
  if(['Tab','ArrowDown','ArrowRight','KeyS','ArrowUp','ArrowLeft','KeyW'].includes(e.code)){
   e.preventDefault()
   choose(index+(['ArrowUp','ArrowLeft','KeyW'].includes(e.code)||e.shiftKey?-1:1),true)
  }
  if(e.code==='Enter'||e.code==='Space'){e.preventDefault();items[index].click()}
  return true
 }
 function frame(t){
  const elapsed=reduced()?0:Math.max(0,t-begin)
  const side=Math.sin(elapsed*.118),drift=.5-.5*Math.cos(.127*elapsed)
  shot([7.48+.184*side,1.66+.084*drift,10.779-.171*drift,-5.595+.142*side,3.461+.129*drift,.898,61-1.849*drift])
 }
 return {ready,frame,key,get active(){return open}}
}
