// Pointer lock belongs to the world. Native controls retain Tab in every menu.
// Dragging a scene pulls the picture, while mouse look turns toward the mouse.
export function bindMouse({canvas,blocked,rotate,stop,drag,toast,click}){
 const locked=()=>document.pointerLockElement===canvas
 let resume=false,waiting=false,leaving=false,failed=false
 function feedback(){
  document.body.classList.toggle('captured',locked())
  const button=document.getElementById('capture')
  if(button){
   button.setAttribute('aria-pressed',String(locked()))
   button.title=locked()?'Release pointer (Tab)':'Mouse look (Tab)'
  }
 }
 function rejected(){
  waiting=false;resume=false
  if(!failed)toast('Mouse look is unavailable here. Drag to turn or use the arrow keys.',3100)
  failed=true
 }
 function capture(){
  if(waiting||blocked()||locked())return
  failed=false;stop();waiting=true
  if(!canvas.requestPointerLock)return rejected()
  try{canvas.requestPointerLock()?.catch(rejected)}catch{rejected()}
 }
 function release(later=false){
  resume=later
  if(!locked())return
  leaving=true;document.exitPointerLock()
 }
 function toggle(){
  resume=false
  if(locked())release()
  else capture()
 }
 document.addEventListener('pointerlockchange',()=>{
  waiting=false
  if(locked()){
   if(blocked())release(true)
   else {drag();document.activeElement?.blur?.()}
  }else{
   drag()
   if(!leaving&&!blocked())resume=false // native Escape never traps the player a second time
  }
  leaving=false;feedback()
 })
 document.addEventListener('pointerlockerror',rejected)
 document.addEventListener('mousemove',e=>{
  if(locked()&&!blocked())rotate(e.movementX,e.movementY,true)
 })
 canvas.addEventListener('mousedown',e=>{
  if(!locked()||blocked())return
  if(e.button===0||e.button===2)click(e.button)
 })
 canvas.addEventListener('contextmenu',e=>{if(locked())e.preventDefault()})
 window.addEventListener('keydown',e=>{
  if(e.code!=='Tab'||e.altKey||e.ctrlKey||e.metaKey||!window.ready||blocked())return
  e.preventDefault();e.stopImmediatePropagation()
  if(!e.repeat)toggle()
 },true)
 // Opening the map, a conversation, a recipe or the album must expose the cursor
 // even if that panel was opened by an asynchronous scene event.
 function panelChange(){
  if(blocked()){if(locked()&&!leaving)release(true);return}
  if(resume&&!leaving&&!document.hidden&&document.hasFocus()){
   resume=false;capture()
  }
 }
 const observer=new MutationObserver(panelChange)
 observer.observe(document.body,{attributes:true,attributeFilter:['class']})
 observer.observe(document.getElementById('map'),{attributes:true,attributeFilter:['hidden']})
 window.addEventListener('blur',()=>release(false))
 document.addEventListener('visibilitychange',()=>{if(document.hidden)release(false)})
 const button=document.getElementById('capture')
 if(button)button.onclick=toggle
 feedback()
 return {locked,toggle,release}
}
