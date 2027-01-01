// Two points of view. The paper used here carries the player's actual frame.
import {action,finish,play,shot,subtitle,ease,reduced} from './director.js'
import {positions,speech} from './partners.js'
import {lines} from './lines.js'
import {stopVoice} from './dialogue.js'
import {levelName} from './portals.js'
import {player,loadPlayer,stagePlayer} from './actor.js'
import {sound} from './sound.js'
import {dialogue} from './cues.js'
import {optical} from './optics.js'
import {pi,v} from './engine.js'
export function receive(team,t,opts={},distance=.855){
 const [x,y,z,a]=positions.reader
 return stagePlayer(t,x+Math.sin(a)*distance,y,z+Math.cos(a)*distance,a+pi,opts)
}
// A correct timestamp gets the two leads into the studio. Only a physical
// strike with this print in the reader's other hand can release the dive.
const poised=8.197,impact=9.073,release=9.61
export const handclap={phase:'idle',contact:0,gap:null,frame:'',home:false}
const back=document.createElement('button')
back.id='clapBack';back.hidden=true;back.innerHTML='Back to print <kbd>Esc</kbd>'
document.querySelector('#sequence').append(back)
export function connect(team,{f,photo,enter,cancel}){
 const {luView:cam,lu,seePrint}=team
 const [observation,reply]=dialogue(f)
 const ending=f.id.endsWith('C'),answer=lines.lu[f.id.at(-1)]
 const schedule=[[.19,'page'],[2.32,'negative']]
 const mark=v(),palm=v(),origin=v(...positions.reader.slice(0,3))
 let queued=false,ready=false,joined=false,striking=false,clapped=false,actor
 let error='',elapsed=0,phase=''
 Object.assign(handclap,{frame:f.id,gap:null,home:false})
 function at(step){handclap.phase=phase=step}
 function prepare(){
  if(joined)return
  joined=true
  at('poised')
  action('Clap hands','Space','clapNow')
 }
 function take(){
  if(striking)return
  if(!joined){
   queued=true;schedule.length=0;stopVoice();subtitle()
   return
  }
  striking=true;at('striking');action();back.hidden=true
  sound('reach')
  subtitle('Cheng Xiaoshi',lines.cheng.dive)
 }
 // The two rigs use different units and local hand axes. Compare points
 // on the palms in metres after both inverse kinematics passes finish.
 function confirm(){
  if(!striking||clapped||phase!=='contact'||!actor)return
  const hand=actor.bones[12],other=lu.arms[0].hand
  hand.localToWorld(mark.set(.053,-.014,0))
  other.localToWorld(palm.set(0,53,-14))
  handclap.gap=mark.distanceTo(palm)
  handclap.home=levelName()==='Street'&&player.distanceToSquared(origin)<3.4**2&&
    lu.root.position.distanceToSquared(origin)<.05**2&&actor.group.position.distanceToSquared(origin)<1.12**2
  if(handclap.gap>.045||!handclap.home||!actor.group.visible||!lu.root.visible||
     lu.paper.image!==photo.image||!lu.paper.holder.visible)return
  clapped=true;handclap.contact++;at('linked')
  sound('clap')
 }
 Promise.all([loadPlayer(),lu.paper.change(photo.image)]).then(([hero])=>{
  if(!hero||lu.paper.image!==photo.image)throw new Error()
  ready=true
 }).catch(()=>{error='The studio couldn’t open this print. Your evidence is safe. Try again.'})
 play({
   manual:true,duration:release,title:'Yuguang Studio　 /　 '+f.label+'　　 '+f.answer,
   beats:[[0,'lu',observation],[3.266,'cheng',reply],[5.45,'lu',answer],[poised,'cheng',lines.cheng.dive]],
   start(){
    at('preparing');action('Skip to clap');back.hidden=false
    back.onclick=()=>{if(!striking)finish(true)}
    team.notes={afterPose:confirm}
    lu.place(...positions.reader)
   },
   key(e){
    if(['Space','KeyE','Enter'].includes(e.code))take()
   },
   canCancel:()=>!striking,
   advance(s,next,dt){
    if(!ready){
     elapsed+=dt
     if(elapsed>10)error='The studio is taking too long to load. Your print is safe. Try again.'
     return 0
    }
    if(!joined){
     if(queued||next>=poised){prepare();return poised}
     at('reading')
    }
    if(!striking)return Math.min(next,poised)
    if(!clapped&&next>=impact){
     if(phase!=='contact'){at('contact');elapsed=0}
     elapsed+=dt
     if(elapsed>1.2)error='The hands missed. Try the link again at the studio.'
     return impact
    }
    return next
   },
   frame(s,t){
    if(error){finish(true);return}
    if(clapped&&s>=release){finish(false);return}
    while(ready&&schedule.length&&schedule[0][0]<=s)sound(schedule.shift()[1])
    const tilt=ease(.13,1.34,s),up=ease(4.43,6.09,s)
    const first=ease(6.81,8.146,s),strike=ease(8.684,impact,s)
    const hand=.731*first+.269*strike
    const contact=ease(impact-.084,impact+.124,s)
    const reading=.473+.49*tilt-.675*up
    const link=ease(2.43,3.33,s)
    team.notes.lu={read:reading,lean:-.162*up,turn:-.027,smile:-.14+.248*up,
      link,connect:hand,eyes:.206*up,talk:speech(s-.248,2.79)+speech(s-5.47,2.36)}
    actor=receive(team,t,{lean:.206-.158*ease(2.81,4.115,s),turn:-.067+.093*up,
      tilt:-.073+.075*first,link:ease(6.79,8.312,s),reach:hand,
      smile:ending?-.163:.392*ease(3.41,4.55,s),talk:speech(s-3.269,1.97)})
    if(!ready){shot(cam(-1.687,1.449,.389,0,1.407,.43,39));return}
    if(s<1.692){
      shot(cam(-.831,1.642,.884,0,1.403,.134,48),cam(-.743,1.62,.955,0,1.438,.136,44),tilt)
      subtitle('Lu Guang',observation,'guide')
    }else if(s<3.266){
      seePrint(t,.188+.576*ease(1.516,3.431,s))
    }else if(s<5.45){
      shot(cam(-.213,1.551,.136,-.014,1.65,.83,33),cam(-.127,1.582,.163,-.014,1.659,.817,30),ease(3.18,5.73,s))
      subtitle('Cheng Xiaoshi',reply)
    }else if(s<6.951){
      shot(cam(-.321,1.532,.58,0,1.608,.022,24),cam(-.236,1.563,.573,0,1.614,.024,22),ease(5.3,7,s))
      subtitle('Lu Guang',answer,'guide')
    }else if(s<8.659){
      if(!striking&&s>=7.884)subtitle()
      shot(cam(-1.687,1.449,.389,0,1.407,.43,39),cam(-1.521,1.55,.406,0,1.495,.429,33.51),ease(6.866,8.65,s))
    }else{
      if(s>impact+.218)subtitle()
      shot(cam(-1.102,1.51,.416,-.167,1.569,.435,24),cam(-.945,1.573,.429,-.174,1.579,.425,20),contact,.0054)
      optical.flux.value=reduced()||!clapped?0:ease(impact,release,s)
    }
   },
   end(fast){
    team.notes=null
    optical.flux.value=0
    back.hidden=true;back.onclick=null
    at('idle')
    if(clapped&&!fast)enter()
    else cancel(error)
   }
 })
}
