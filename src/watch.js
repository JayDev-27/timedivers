// Only in-game cameras. The player stays in the control room and the scene
// streams around the selected lens. Captures go into the free-roam sleeve.
import {camera,canvas,clamp,sun} from './engine.js'
import {sound} from './sound.js'
export const cameras=[
 ['Salt Street','盐街',4.65,4.37,9.179,-1.482,2.09,-0.86],
 ['Banyan Court','榕林球场',105.774,10.437,-106.482,88.957,5.763,-113.237],
 ['Bell Square','钟楼广场',-162.37,7.011,-90.63,-167.887,3.08,-101.62],
 ['Sea Walk','滨海步道',0.948,1.943,175.63,3.554,-2.335,187.959],
 ['East Line','东线',211.69,5.414,45.552,222.811,1.862,34.261],
 ['Needle Bridge','针桥',-155.181,4.648,115.65,-166.478,-1.219,96.579]
]
const pad=n=>String(n).padStart(2,'0')
export function controlRoom({redraw,stop,receive,period,toast}){
 const hud=document.createElement('section')
 hud.id='watch';hud.hidden=true;hud.setAttribute('aria-label','South Precinct camera controls')
 hud.innerHTML='<header><span>南区　 /　PUBLIC CAMERAS</span><b>LIVE</b><time></time></header><section><small></small><strong></strong></section><nav>'+cameras.map(([name],k)=>'<button data-feed="'+k+'" title="'+name+'" aria-label="'+name+'">'+pad(k+1)+'</button>').join('')+
 '<button data-cmd="save">Save frame <kbd>Space</kbd></button><button data-cmd="leave">Return <kbd>E</kbd></button></nav><aside>Drag to pan　 /　 W or S to zoom</aside>'
 document.body.appendChild(hud)
 const num=hud.querySelector('small'),title=hud.querySelector('strong'),stamp=hud.querySelector('time')
 let index=-1,rot=0,tilt=0,fov=42,elapsed=0,capture=false,frame=0,hold=new Set()
 function select(i){
  stop();hold.clear();capture=false;rot=tilt=0;fov=46;index=(i+cameras.length)%cameras.length;frame=0
  const [name,cn]=cameras[index]
  hud.querySelectorAll('[data-feed]').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===index)))
  title.textContent=name;num.textContent='CAM '+pad(index+1)+'　　 '+cn
  hud.hidden=false;document.body.classList.add('monitoring')
  sun.shadow.needsUpdate=true
  sound('request');redraw()
 }
 function leave(){
  if(index<0)return
  index=-1;hud.hidden=true;document.body.classList.remove('monitoring')
  hold.clear();capture=false;stop()
  camera.fov=61;camera.updateProjectionMatrix();sun.shadow.needsUpdate=true;redraw()
  sound('page')
 }
 function drag(dx,dy){
  rot=clamp(rot+dx*fov*.000051,-.729,.729)
  tilt=clamp(tilt+dy*fov*.000051,-.627,.493);redraw()
 }
 function update(dt){
  if(index<0)return
  const [, ,x,y,z,u,h,w]=cameras[index],s=dt*29
  let scale=Number(hold.has('KeyS')||hold.has('ArrowDown'))-Number(hold.has('KeyW')||hold.has('ArrowUp'))
  fov=clamp(fov+s*scale,13.5,60)
  elapsed+=dt
  const secs=Math.floor([16.817,12.233,18.614,21.753,6.119][period()]*3600+elapsed)
  const label=[Math.floor(secs/3600)%24,Math.floor(secs/60)%60,secs%60].map(pad).join(' ∶ ')
  if(stamp.textContent!==label)stamp.textContent=label
  camera.position.set(x,y,z)
  camera.rotation.set(clamp(Math.atan2(h-y,Math.hypot(x-u,z-w))+tilt,-1.437,.261),Math.atan2(x-u,z-w)+rot,0,'YXZ')
  if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
 }
 function save(){capture=true;redraw()}
 function after(){
  if(index<0||++frame<2||!capture)return
  capture=false
  const [name,cn]=cameras[index]
  const still=document.createElement('canvas')
  still.width=Math.min(1560,canvas.width);still.height=Math.round(still.width*canvas.height/canvas.width)
  const c=still.getContext('2d')
  c.drawImage(canvas,0,0,still.width,still.height)
  const size=Math.ceil(still.height*.032)
  c.font='bold '+size+'px monospace';c.fillStyle='#0d191ecc'
  c.fillRect(0,0,still.width,size*2.09);c.fillStyle='#ccf0e8';c.textBaseline='middle'
  c.fillText('CAM '+pad(index+1)+'    '+name,size,size*1.07)
  c.textAlign='right';c.fillText(stamp.textContent,still.width-size,size*1.07)
  receive(still.toDataURL('image/jpeg',.953),name+' · Cam '+pad(index+1),cn,stamp.textContent)
  hud.classList.remove('snap');void hud.offsetWidth;hud.classList.add('snap')
  sound('shutter')
 }
 function key(e){
  if(index<0)return false
  const k=e.code
  if(k==='Escape'||k==='KeyE')leave()
  else if(k==='KeyD'||k==='ArrowRight')select(index+1)
  else if(k==='KeyA'||k==='ArrowLeft')select(index-1)
  else if(/^Digit[1-6]$/.test(k))select(+k.at(-1)-1)
  else if(['KeyW','KeyS','ArrowUp','ArrowDown'].includes(k))hold.add(k)
  else if(k==='Space'){e.preventDefault();save()}
  return true
 }
 window.addEventListener('keyup',e=>hold.delete(e.code))
 window.addEventListener('blur',()=>hold.clear())
 hud.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.hasAttribute('data-feed'))select(+b.dataset.feed)
  else if(b.dataset.cmd==='save')save()
  else leave()
 })
 return {select,leave,drag,update,key,after,get active(){return index>=0},get index(){return index}}
}
