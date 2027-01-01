import {lines} from './lines.js'
// Optional studio self-timer. Pose the same three rigs used by the story,
// capture the world immediately after the draw and return them to their marks.
// No case state, meter or exposure is touched.
import {fieldStop} from './fieldwork.js'
import {positions,speech} from './partners.js'
import {stagePlayer,loadPlayer} from './actor.js'
import {play,shot,subtitle,finish,reduced,ease} from './director.js'
import {canvas,camera} from './engine.js'
import {sound} from './sound.js'

const modes=['Studio portrait','Between takes','Window light']
const fixtures=[
 [-.49,1.888,-11.556,-.492,1.726,-14.064,22.6],
 [-.861,1.882,-11.779,-.542,1.765,-14.086,23.47,-.029],
 [-1.787,1.783,-11.698,-.596,1.714,-14.137,25.34]
]
const times=['Afternoon','Noon','Dusk','Night','Dawn']
export function groupPhoto({team,receive,period,redraw,toast}){
 const {qiao,lu}=team
 const tools=document.createElement('div')
 tools.id='sitting'
 tools.setAttribute('aria-label','Group portrait')
 tools.hidden=true
 tools.innerHTML='<button data-end>Leave <kbd>Esc</kbd></button><div>'+modes.map((s,i)=>'<button data-style="'+i+'"><kbd>'+(i+1)+'</kbd> '+s+'</button>').join('')+'</div><button data-shoot>Shutter <kbd>Space</kbd></button>'
 document.getElementById('sequence').appendChild(tools)
 let active=false,hasActor=false,prepared=false,mode=0,changed=0,age=0,pending=false,flash=0
 const variants=Array.from(tools.querySelectorAll('[data-style]'))
 const shutter=tools.querySelector('[data-shoot]')
 const select=i=>{
  mode=i;changed=age
  variants.forEach((v,n)=>v.setAttribute('aria-pressed',String(i===n)))
  if(active)sound('page')
  redraw()
 }
 function take(){
  if(!prepared||pending||!active)return
  pending=true;redraw()
 }
 function after(){
  if(!active||!pending)return
  pending=false
  const name=hasActor?'The three of us':'From behind the camera'
  const src=canvas.toDataURL('image/jpeg',.957)
  const distance=Math.hypot(camera.position.x+.49,camera.position.y-1.769,camera.position.z+14.066)
  const settings={mm:camera.getFocalLength(),fstop:4.0,distance,lock:true,ev:0}
  sound('shutter')
  finish(false)
  if(src.length<50)toast('This window could not save a photograph. Try again.')
  else receive(src,name,'Yuguang Studio　 /　 '+modes[mode],times[period()],settings)
 }
 variants.forEach((v,i)=>v.onclick=()=>select(i))
 shutter.onclick=take
 tools.querySelector('[data-end]').onclick=()=>finish(true)
 const remote=fieldStop(-3.413,1.338,-11.538,'Take a studio portrait',open,1.657)
 remote.alignment=.727
 function open(){
  if(active)return
  mode=0;changed=age=0;pending=prepared=hasActor=false
  const ticket=++flash
  loadPlayer().then(actor=>{
   if(!active||ticket!==flash)return
   hasActor=!!actor;prepared=true;shutter.disabled=false
   redraw()
  })
  play({
   title:'Yuguang Studio　 /　 Self-timer',manual:true,beats:[[0,'qiao',lines.qiao.pose],[3.278,'lu',lines.lu.pose]],
   start(){
    team.notes={};shutter.disabled=true
    tools.hidden=false;document.body.classList.add('posing')
    active=true;select(0)
   },
   frame(s,t){
    age=s
    const timing=reduced()?0:t
    const pulse=pending?0:Math.sin(timing*1.119)
    const tilt=mode===1?.107:mode===2?-.102:0
    const k=pending||reduced()?1:ease(changed,changed+.52,s)
    const joy=mode===1?k:0,quiet=mode===2?k:0
    const glance=s<2.91&&!pending&&!reduced()?ease(.43,1.19,s)*ease(2.91,2.07,s):0
    const blink=pending?0:undefined
    qiao.place(hasActor?-.507:-.261,.273,-13.827,tilt-.006)
    lu.place(hasActor?-.968:-.806,.274,-14.043,.239-.183*quiet)
    team.notes.qiao={blink,smile:.846+.246*joy,raise:joy,peace:true,eyes:.237,feel:.31,roll:-.027-.064*joy,tilt:.016+.149*joy-.069*quiet,turn:-.076-.28*quiet+.383*glance,lean:-.079-.012*joy,talk:pending?.158*joy:speech(s-.452,2.72)}
    team.notes.lu={blink,smile:.284+.413*joy,eyes:.056,read:quiet*.284,fold:1-quiet,roll:-.044,tilt:.012-.034*joy,turn:-.052-.394*quiet+.284*joy+.026*pulse,lean:-.031+.092*joy,talk:pending?0:speech(s-3.575,1.729)}
    if(hasActor)stagePlayer(timing,-.056-.017*joy,.276,-14.072,-.284-.21*quiet,{
     pocket:1,tilt:.051+joy*.072,turn:.091-.072*quiet-.039*joy,lean:.017+.041*joy+.012*pulse,smile:.88+.118*joy,blink,talk:.146*joy
    })
    if(pending)subtitle()
    else if(s<3.278)subtitle('Qiao Ling',hasActor?lines.qiao.pose:lines.qiao.absent,'ling')
    else if(s<5.582)subtitle('Lu Guang',hasActor?lines.lu.pose:lines.lu.absent,'guide')
    else subtitle()
    const f=fixtures[mode]
    shot(f,f,0,.008)
   },
   key(e){
    if(['Enter','KeyE','Space'].includes(e.code)){
     if(e.target.closest?.('#sitting button')&&e.code==='Enter')e.target.click()
     else take()
    }else if(/^Digit[123]$/.test(e.code))select(Number(e.code.at(-1))-1)
    else if(e.code==='ArrowRight'||e.code==='ArrowLeft')select((mode+(e.code==='ArrowRight'?1:2))%3)
   },
   end(){
    active=pending=false;flash++
    tools.hidden=true;document.body.classList.remove('posing')
    team.notes=null;qiao.place(...positions.desk);lu.place(...positions.reader)
    redraw()
   }
  })
 }
 return {after,get active(){return active}}
}
