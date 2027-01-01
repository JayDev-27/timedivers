// Pointer lock belongs to the world. Native controls retain Tab in every menu.
// Dragging a scene pulls the picture, while mouse look turns toward the mouse.
export function bindMouse({canvas,blocked,rotate,stop,drag,toast,click}){
 const locked=()=>document.pointerLockElement===canvas
 let resume=false,waiting=false,leaving=false,failed=false,press=null
 // The click that captures is never an interaction or exposure. Wait for
 // mouseup so touch and deliberate drag-to-turn still work without locking.
 canvas.addEventListener('pointerdown',e=>{
  press=e.button===0&&e.pointerType==='mouse'&&!locked()&&!blocked()&&window.ready
    ?{id:e.pointerId,x:e.clientX,y:e.clientY}:null
 })
 canvas.addEventListener('pointermove',e=>{
  if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>4)press=null
 })
 canvas.addEventListener('pointerup',e=>{
  const tap=press
  press=null
  if(tap?.id!==e.pointerId||e.button!==0||blocked()||locked()||!window.ready)return
  drag()
  if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId)
  capture()
 })
 canvas.addEventListener('pointercancel',()=>{press=null})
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
  failed=false;drag();waiting=true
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
  if(blocked()){press=null;if(locked()&&!leaving)release(true);return}
  if(resume&&!leaving&&!document.hidden&&document.hasFocus()){
   resume=false;capture()
  }
 }
 const observer=new MutationObserver(panelChange)
 observer.observe(document.body,{attributes:true,attributeFilter:['class']})
 observer.observe(document.getElementById('map'),{attributes:true,attributeFilter:['hidden']})
 window.addEventListener('blur',()=>{press=null;release(false)})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)release(false)})
 const button=document.getElementById('capture')
 if(button)button.onclick=()=>{
  // Close the quick tray inside the activation task. Deferring this until
  // the bubbling click can lose the browser's user gesture on Safari.
  if(document.body.classList.contains('quick-open'))document.getElementById('moreKey').click()
  if(!locked())capture()
  else release()
 }
 feedback()
 return {locked,toggle,release}
}
