import {readPrint} from './reader.js'
import {say,stopVoice,preloadVoice} from './dialogue.js'
import {dialogue,directions} from './cues.js'
// An independent, live camera looks into the reader's half of the link.
// Scissoring the destination keeps a single WebGL context and avoids a
// per-frame transfer from the GPU. No portrait is baked into the player's shot.
import {T,scene,renderer,canvas,clamp,pi} from './engine.js'
import {guideCue} from './cues.js'
import {speech} from './partners.js'
import {sound} from './sound.js'
const fields='<i></i>'.repeat(13)
export function studioLink(team,redraw){
 const {lu,luView}=team
 const view=new T.PerspectiveCamera(33,1,.031,7)
 const set=new T.Scene(),sky=new T.HemisphereLight(0xbad3e8,0x977872,2.53)
 const windowLight=new T.DirectionalLight(0xffcda2,2.284)
 windowLight.position.set(-.413,3.2,2.25)
 set.background=new T.Color(0x113142)
 set.add(sky,windowLight)
 // Abstract the glass panes behind him while holding focus on his face.
 const studio=new T.Group()
 studio.position.copy(lu.root.position);studio.rotation.copy(lu.root.rotation);set.add(studio)
 const pane=(x,y,z,w,h,col)=>{
   const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:col,toneMapped:false}))
   m.position.set(x,y,z);studio.add(m)
 }
 pane(0,1,-1.01,7.4,3.6,0x396064)
 for(let i=-5;i<5;i++)for(let j=0;j<3;j++){
   const col=[0x73928d,0x456a6d,0xb6b6a6][j]
   pane(i*.493,.648+j*.74,-.89,.465,.711,col)
 }
 for(let j=0;j<8;j++)pane(-1.17,2.55-.162*j,-.62,.814,.102,0x212e3b)
 const box=document.createElement('aside')
 box.id='transmission';box.hidden=true
 box.innerHTML='<div class="feed"></div><div class="channelText"><header>Lu Guang <span class="levels">'+fields+'</span></header><p aria-live="polite"></p><button class="repeat" title="Repeat guidance (L)"><kbd>L</kbd> <span>Replay</span></button></div>'
 document.body.appendChild(box)
 const feed=box.querySelector('.feed'),text=box.querySelector('p'),button=box.querySelector('button')
 let consulting=false,seen=[],print=null
 let active=false,bounds=null,age=0,length=0,linger=0,cue,clues,frame,needsCue=false
 const invalidate=()=>{bounds=null}
 new ResizeObserver(invalidate).observe(feed)
 window.addEventListener('resize',invalidate)
 function repeat(delay=.04,quiet=false){
  needsCue=true;age=-delay;length=clamp(cue.line.length*.054,2.761,5.948)
  linger=length+3.22
  if(!quiet)sound('negative')
  text.textContent=cue.line
  box.classList.add('speaking')
  button.querySelector('span').textContent='Repeat'
  box.hidden=false
  invalidate();redraw()
 }
 button.addEventListener('click',()=>repeat())
 function announce(found,delay=.22){
   seen=found
   cue=guideCue(frame,found,clues);repeat(delay,true)
 }
 function start(f,a,photo,found){
  active=true;frame=f;clues=a.clues;print=photo
  for(const line of dialogue(f).slice(2))preloadVoice('lu',line)
  set.add(lu.root)
  lu.paper.change(photo.image).catch(()=>{})
  announce(found,.677)
 }
 function read(opts){
   if(!active||consulting)return
   consulting=true;needsCue=false
   readPrint({team,set,frame,print,clues,seen,...opts,end(index){
     consulting=false
     if(index>=0){
       cue={line:directions[frame.id][index],next:clues[index].name,complete:false}
       repeat(.136,true)
     }
     else {age=linger;redraw()}
   }})
 }
 function stop(){
   if(!active)return
   stopVoice('radio');needsCue=false;active=false;box.hidden=true;scene.add(lu.root);lu.hide(true);frame=null;print=null
   redraw()
 }
 const original=new T.Vector4(),rect=new T.Vector4()
 function draw(t,dt){
  if(!active||box.hidden||document.body.classList.contains('reading')||document.body.classList.contains('directing'))return
  age+=dt
  if(needsCue&&age>=0){
   needsCue=false;length=say('lu',cue.line,'radio')||length
   linger=length+3.22
  }
  if(age>=linger&&box.classList.contains('speaking')){
    box.classList.remove('speaking')
    text.textContent=cue.next
    button.querySelector('span').textContent='Hear again'
    invalidate()
  }
  if(!bounds){
    const b=feed.getBoundingClientRect()
    if(!b.width)return
    const c=canvas.getBoundingClientRect()
    bounds={x:b.x-c.x,y:c.bottom-b.bottom,w:b.width,h:b.height}
  }
  const {x,y,w,h}=bounds
  const speaking=speech(age,length)
  const wide=box.classList.contains('speaking'),read=wide?.597:.22
  const q=luView(-.281,1.457,.963,-.008,wide?1.449:1.597,.079,wide?43.3:23.4)
  view.position.set(q[0],q[1],q[2]);view.lookAt(q[3],q[4],q[5])
  view.fov=q[6];view.aspect=w/h;view.updateProjectionMatrix()
  const focus=.154*Math.sin(age*1.711)+.103*Math.cos(t*.81)
  lu.root.visible=true
  lu.animate(t,{read:read+focus*.477,lean:-.12,turn:-.128+focus*.311,smile:.012,link:.898,talk:speaking})
  renderer.getViewport(original)
  renderer.getScissor(rect)
  const prior=renderer.getScissorTest()
  renderer.setScissor(x,y,w,h);renderer.setViewport(x,y,w,h)
  renderer.setScissorTest(true)
  try{renderer.render(set,view)}
  finally{
    lu.root.visible=false
    renderer.setScissorTest(prior);renderer.setViewport(original);renderer.setScissor(rect)
  }
 }
 return {start,stop,announce,draw,repeat,read,get consulting(){return consulting},get active(){return active},get cue(){return cue}}
}
