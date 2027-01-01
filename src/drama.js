// Two points of view. The paper used here carries the player's actual frame.
import {play,shot,subtitle,ease,reduced} from './director.js'
import {positions,speech} from './partners.js'
import {loadPlayer,stagePlayer} from './actor.js'
import {sound} from './sound.js'
import {dialogue} from './cues.js'
import {optical} from './optics.js'
import {pi,clamp} from './engine.js'
export function receive(team,t,opts={},distance=.855){
 const [x,y,z,a]=positions.reader
 return stagePlayer(t,x+Math.sin(a)*distance,y,z+Math.cos(a)*distance,a+pi,opts)
}
const once=(s,cue,schedule)=>{
 while(schedule.length&&schedule[0][0]<=s)cue(schedule.shift()[1])
}
export function connect(team,{f,photo,enter}){
 const {luView:cam,lu,seePrint}=team
 const [observation,reply]=dialogue(f)
 const ending=f.id.endsWith('C')
 const answer=ending?'One change, Cheng Xiaoshi. You choose.':f.id.endsWith('A')?'I’ll stay with the print. You just watch.':'Same rule. Look, listen, come straight back.'
 const schedule=[[.19,'page'],[2.32,'negative'],[6.69,'rise'],[8.669,'clap']]
 loadPlayer();lu.paper.change(photo.image).catch(()=>{})
 play({
   duration:9.182,title:'Yuguang　 /　 '+f.label+'　　 '+f.answer,
   start(){team.notes={}},
   frame(s,t,dt){
    once(s,sound,schedule)
    const tilt=ease(.13,1.34,s),up=ease(4.43,6.09,s)
    const first=ease(6.81,8.146,s),strike=ease(8.231,8.69,s)
    const hand=.731*first+.269*strike
    const contact=ease(8.605,8.813,s)
    const reading=.473+.49*tilt-.675*up
    const link=ease(2.43,3.33,s)
    team.notes.lu={read:reading,lean:-.162*up,turn:-.027,smile:-.14+.248*up,
      link,connect:hand,eyes:.206*up,talk:speech(s-.248,2.79)+speech(s-5.47,2.36)}
    receive(team,t,{lean:.206-.158*ease(2.81,4.115,s),turn:-.067+.093*up,
      tilt:-.073+.075*first,link:ease(6.79,8.312,s),reach:hand,
      smile:ending?-.163:.392*ease(3.41,4.55,s),talk:speech(s-3.269,1.97)})
    if(s<1.692){
      shot(cam(-.756,1.59,.731,0,1.465,.151,41),cam(-.684,1.632,.761,0,1.518,.131,37),tilt)
      subtitle('Lu Guang',observation,'guide')
    }else if(s<3.266){
      seePrint(t,.188+.576*ease(1.516,3.431,s))
    }else if(s<5.45){
      shot(cam(-.213,1.551,.136,-.014,1.65,.83,33),cam(-.127,1.582,.163,-.014,1.659,.817,30),ease(3.18,5.73,s))
      subtitle('Cheng Xiaoshi',reply)
    }else if(s<6.951){
      shot(cam(-.321,1.532,.58,0,1.608,.022,24),cam(-.236,1.563,.573,0,1.614,.024,22),ease(5.3,7,s))
      subtitle('Lu Guang',answer,'guide')
    }else if(s<8.282){
      shot(cam(-1.687,1.449,.389,0,1.407,.43,39),cam(-1.521,1.55,.406,0,1.495,.429,33.51),ease(6.866,8.65,s))
    }else{
      subtitle()
      shot(cam(-1.102,1.51,.416,-.167,1.569,.435,24),cam(-.945,1.573,.429,-.174,1.579,.425,20),contact,.0054)
      optical.flux.value=reduced()?0:ease(8.644,9.17,s)
    }
   },
   end(fast){
    team.notes=null
    optical.flux.value=0
    if(fast)sound('clap')
    enter(fast)
   }
 })
}
