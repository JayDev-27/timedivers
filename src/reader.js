// Switch the camera and the active controls to the reader while Cheng stays
// at his exact spot. The desk and the handheld photo are the real studio rigs.
import {play,finish,action,ease,shot,reduced} from './director.js'
import {scene,camera,v} from './engine.js'
import {directions} from './cues.js'
import {say,stopVoice,voiceLength,preloadVoice} from './dialogue.js'
import {lines} from './lines.js'
import {sound} from './sound.js'

const panel=document.createElement('aside')
panel.id='readPrint';panel.hidden=true
panel.setAttribute('aria-label','Lu Guang’s view')
panel.innerHTML=`
 <button class="back" data-reader="back">Back to Cheng <kbd>K</kbd></button>
 <div class="deskBar">
  <div class="readerLine"><button data-reader="listen" aria-label="Repeat guidance (L)"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8"><path d="M2 8v4m4-8v12m4-14v16m4-13v10m4-8v6"/></svg><kbd>L</kbd></button><span aria-live="polite"></span></div>
  <div class="cueRow"><div class="marks"></div><button data-reader="send">Guide Cheng <kbd>E</kbd></button></div>
 </div>
 <div class="study">
  <button class="view" data-reader="turn">View print <kbd>Space</kbd></button>
  <button class="magnify" data-reader="enlarge" aria-pressed="false">Enlarge <kbd>Z</kbd></button>
 </div>
 <div class="points"></div>`
document.body.appendChild(panel)
const marks=panel.querySelector('.marks'),focus=panel.querySelector('.view'),line=panel.querySelector('.readerLine span')

const magnify=panel.querySelector('.magnify'),points=panel.querySelector('.points')
export function readPrint({team,set,clues,frame,print,seen,relay,studio,resume,end}){
 const {lu,luView:cam}=team
 let selected=clues.findIndex((_,i)=>!seen.includes(i))
 if(selected<0)selected=2
 let out=false,send=false,move=0,opening=0,enlarged=false,skipPan=false
 const aim={x:0,y:-21,fov:43.1}
 // Normalised device coordinates -> the letterboxed region of the print.
 // An off-camera trace stays available in the strip only. Older saves
 // predate the projection data and can be read with the same controls.
 const projected=clues.map((_,i)=>{
   const p=print.marks?.[i]
   if(!Array.isArray(p)||p.length!==2||!p.every(x=>Number.isFinite(x)&&Math.abs(x)<=1))return null
   const ratio=print.width/print.height
   if(!Number.isFinite(ratio)||ratio<=0)return null
   const scale=ratio*658/1168
   return v(p[0]*99.5*Math.min(1,scale),p[1]*56*Math.min(1,1/scale),0)
 })
 const scratch=v()
 function showMarks(){
   if(out||points.hidden)return
   const used=[]
   camera.updateMatrixWorld()
   const order=Array.from(points.children).sort((a,b)=>Number(+b.dataset.reader===selected)-Number(+a.dataset.reader===selected))
   for(const el of order){
    const id=+el.dataset.reader
    lu.paper.emulsion.localToWorld(scratch.copy(projected[id])).project(camera)
    const x=innerWidth*(1+scratch.x)/2,y=innerHeight*(1-scratch.y)/2
    el.hidden=x<22||x>innerWidth-23||y<innerHeight*.092||y>innerHeight*.743||
      used.some(q=>Math.hypot(x-q[0],y-q[1])<34)
    if(!el.hidden){
     // Ignore sub-pixel sway so the target stays still under a finger.
     const gap=Math.hypot(x-el.prevX,y-el.prevY)
     if(!Number.isFinite(gap)||gap>1.85){
      el.prevX=Math.round(x);el.prevY=Math.round(y)
      el.style.transform='translate3d('+el.prevX+'px,'+el.prevY+'px,0)'
     }
     used.push([x,y])
    }
   }
 }
 function enlarge(yes){
   enlarged=yes
   magnify.firstChild.nodeValue=yes?'Fit print ':'Enlarge '
   magnify.setAttribute('aria-pressed',String(yes))
 }
 const phrase=()=>directions[frame.id][selected]
 const allowed=i=>i>=0&&i<3&&(i<2||seen.length>=2)
 function highlight(i){
   if(!allowed(i))return
   if(selected!==i){opening=0;stopVoice('desk')}
   selected=i
   line.textContent=phrase();preloadVoice('lu',phrase())
   for(const el of points.children)el.setAttribute('aria-pressed',String(i===+el.dataset.reader))
   for(let j=0;j<marks.children.length;j++)marks.children[j].setAttribute('aria-pressed',String(i===j))
 }
 function switchView(){
  out=!out;skipPan=true
  focus.firstChild.nodeValue=out?'View print ':'Look up '
  sound('page')
 }
 function act(item){
   if(item==='back')finish(true)
   else if(item==='turn')switchView()
   else if(item==='enlarge'){
    skipPan=true
    if(out)switchView()
    enlarge(!enlarged)
   }
   else if(item==='send'){send=true;finish(false)}
   else if(item==='listen'){opening=0;line.textContent=phrase();say('lu',phrase(),'desk')}
   else if(allowed(+item)){highlight(+item);sound('page')}
 }
 play({
  manual:true,title:'Lu Guang　 /　 Yuguang Studio　 ·　 '+frame.answer,
  start(){
    action();studio();scene.add(lu.root)
    team.notes={lu:{read:.9,link:1},afterPose:showMarks}
    panel.hidden=false
    marks.replaceChildren();points.replaceChildren();points.hidden=true;enlarge(false)
    clues.forEach((clue,i)=>{
      const b=document.createElement('button'),k=document.createElement('kbd')
      b.dataset.reader=String(i);b.disabled=!allowed(i)
      k.textContent=seen.includes(i)?'✓':i+1
      b.append(k,document.createTextNode(b.disabled?'Final trace locked':clue.name))
      marks.append(b)
      if(!b.disabled&&projected[i]){
       const dot=document.createElement('button')
       dot.type='button';dot.className='tracePin';dot.dataset.reader=String(i)
       const label=document.createElement('span')
       label.textContent=k.textContent
       dot.title=clue.name;dot.append(label);dot.hidden=true
       dot.setAttribute('aria-label','Locate '+clue.name+' on the print')
       points.append(dot)
      }
    })
    highlight(selected)
    line.textContent=lines.lu.team;opening=voiceLength('lu',lines.lu.team)||1.587
    focus.firstChild.nodeValue='Look up '
    panel.onclick=e=>{
     const b=e.target.closest('[data-reader]')
     if(b)act(b.dataset.reader)
    }
    sound('page')
    say('lu',lines.lu.team,'desk')
  },
  frame(s,t,dt){
    if(opening&&s>=opening){opening=0;line.textContent=phrase()}
    const k=skipPan||reduced()?1:ease(0,1.14,s)
    move=out?0:Math.min(move+dt,1.26)
    team.notes.lu={read:.751+.194*k,link:1,turn:-.048,lean:-.041,eyes:-.13}
    points.hidden=out||k<1
    if(out||k<1){
      shot(cam(-.702,1.597,1.102,0,1.415,.119,45.2),cam(-.52,1.581,1.156,.002,1.409,.118,43.4),k)
    }else{
      const point=projected[selected]
      const rate=reduced()?1:1-Math.exp(-dt*12)
      const narrow=camera.aspect<1.1
      const x=enlarged&&point?point.x*.89:0
      const y=enlarged?(point?.y||0)*.89-9:narrow?-42:-23
      aim.x+=(x-aim.x)*rate;aim.y+=(y-aim.y)*rate
      aim.fov+=((enlarged?20.3:41.4)-aim.fov)*rate
      team.seePrint(t,.49+.352*(reduced()?1:ease(.04,1.26,move)),aim)
    }
  },
  key(e){
   const key=e.code
   if(key==='KeyK')act('back')
   if(key==='KeyE')act('send')
   if(key==='KeyL')act('listen')
   if(key==='KeyZ')act('enlarge')
   if(key==='Space')act('turn')
   if(key==='Enter'){
     if(panel.contains(e.target)&&e.target.dataset.reader)act(e.target.dataset.reader)
     else act('send')
   }
   if(key.startsWith('Digit'))act(key.slice(-1)-1)
   if(key==='ArrowLeft'||key==='ArrowRight'){
    const n=seen.length<2?2:3
    highlight((selected+(key==='ArrowLeft'?-1:1)+n)%n)
   }
  },
  end(){
   panel.onclick=null;panel.hidden=true;team.notes=null
   set.add(lu.root);lu.hide(true);resume();end(send?selected:-1)
   if(send)relay(selected)
  }
 })
}
