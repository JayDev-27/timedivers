import {lines} from './lines.js'
import {T,scene,solid,camera,pi,v,clamp,mix} from './engine.js'
import {principal} from './principals.js'
import {fieldStop} from './fieldwork.js'
import {play,shot,subtitle,ease,directing,reduced} from './director.js'
import {sound} from './sound.js'
import {player,loadPlayer,isReader,placePartner} from './actor.js'
import {levelName} from './portals.js'
export const positions={reader:[-3.205,.263,-13.568,1.369],desk:[-2.417,.259,-3.601,.174]}
export function partnership({journal,album,redraw}){
 const lu=principal(false),qiao=principal(true)
 const [x,y,z,a]=positions.reader,[dx,dy,dz,da]=positions.desk
 lu.place(x,y,z,a);qiao.place(dx,dy,dz,da)
 solid(x,z,.421,.431,y,y+1.738);solid(dx,dz,.361,.377,dy,dy+1.576)
 const ask=fieldStop(x,y+1.418,z,'Show Lu Guang a print',()=>album('partner'),2.81)
 fieldStop(dx,dy+1.438,dz,'Speak with Qiao Ling',()=>request(),3.397)
 let empty=false,actorNotes=null,notice=0,eye=0,lg=0,lean=0,time=0
 const focus=(x,z,a)=>{
  const angle=Math.atan2(player.x-x,player.z-z)-a
  return clamp(Math.atan2(Math.sin(angle),Math.cos(angle)),-.791,.791)
 }
 function update(t,dt){
  time=t
  const inStudio=!empty&&!journal.inDive()&&Math.abs(camera.position.x)<16.8&&camera.position.z<15&&camera.position.z> -24&&camera.position.y<4.63
  const playScene=!!(directing()&&actorNotes)
  const see=playScene||inStudio&&levelName()==='Street'
  const court=see&&(playScene||camera.position.z< -4.736)
  const reception=see&&(playScene||camera.position.z> -13.636)
  const swap=isReader()&&!playScene
  ask.verb=swap?'Study a print with Cheng Xiaoshi':'Show Lu Guang a print'
  lu.hide(!court||swap);qiao.hide(!reception)
  if(!see)return
  const k=1-Math.exp(-dt*5.36)
  if(reception){
   const talk=focus(dx,dz,da),d=Math.hypot(player.x-dx,player.z-dz)
   notice+=((d<4.7?talk:-.166)-notice)*k
   eye+=((d<4.7?.02:.661)-eye)*k
   qiao.animate(t,playScene?actorNotes.qiao:{turn:notice,lean:.212*eye,eyes:-.3*eye,smile:.524-eye*.44})
  }
  if(court){
   const d=Math.hypot(player.x-x,player.z-z)
   lg+=((d<2.985?focus(x,z,a):0)-lg)*k
   lean+=((d<2.985?.311:.815)-lean)*k
   if(swap){
    placePartner(t,x,y,z,a,{turn:lg*.588,lean:d<3.1?.069:0,pocket:.934,smile:.33})
    return
   }
   lu.animate(t,playScene?actorNotes.lu:{turn:lg*.61,read:lean,lean:d<2.985?-.083:0})
   if(playScene)actorNotes.afterPose?.()
  }
 }
 function request(){
   const cases=journal.status.case
   const line=cases?lines.qiao.open:lines.qiao.new
   play({
    title:'Yuguang Studio　 /　 Reception',duration:cases?3.9:5.84,beats:[[0,'qiao',line]],
    start(){actorNotes={};sound('page')},
    frame(s){
     shot([-1.791,1.836,-1.582,dx,1.694,dz,29],[-1.973,1.796,-2.061,dx,1.718,dz,23],ease(0,5.8,s))
     actorNotes.qiao={turn:.058,look:.27,smile:.348,talk:speech(s-.34,5.1),lean:.054-.121*ease(.26,1.11,s)}
     subtitle('Qiao Ling',line,'ling')
    },
    end(){actorNotes=null;journal.current();redraw()}
   })
 }
 function luView(lateral,h,front,u=0,up=1.517,w=.082,fov=29){
  const s=Math.sin(a),c=Math.cos(a)
  return [x+lateral*c+front*s,y+h,z-lateral*s+front*c,x+u*c+w*s,y+up,z-u*s+w*c,fov]
 }
 function seePrint(t,zoom=0,inspect=null){
   lu.root.updateMatrixWorld(true)
   const paper=lu.paper.emulsion
   const top=paper.localToWorld(v(inspect?.x??0,inspect?.y??-17.5,0))
   const p=v(inspect?129*(1-zoom)+22:100*(1-zoom)+32,1614,124).applyMatrix4(lu.root.matrixWorld)
   const fov=inspect?inspect.fov:47.35-7.13*zoom
   shot([p.x,p.y,p.z,top.x,top.y,top.z,fov])
 }
 function study(p){
  lu.paper.change(p.src).catch(()=>journal.toast('That print could not be opened.'))
  play({
    duration:7.54,beats:[[0,'lu',lines.lu.study],[5.08,'lu',lines.lu.light]],title:'Yuguang Studio　 /　 The reader',
    start(){actorNotes={};sound('page')},
    frame(s){
      const k=ease(.158,2.294,s)
      actorNotes.lu={read:.44+.496*k,lean:.037,link:ease(3.545,4.957,s),talk:speech(s-.386,2.386)}
      if(s<2.8){
        shot(luView(-.561,1.542,1.434,.012,1.478,.132,35),luView(-.442,1.686,1.379,0,1.491,.124,33.6),k)
        subtitle('Lu Guang',lines.lu.study,'guide')
      }else if(s<5.08){
        subtitle();seePrint(s,.361*ease(2.8,5.08,s))
      }else{
        actorNotes.lu.talk=speech(s-5.12,2.03)
        shot(luView(-.316,1.509,.692,0,1.573,.032,31),luView(-.339,1.52,.663,0,1.572,.032,28.1),ease(5,7.6,s))
        subtitle('Lu Guang',lines.lu.light,'guide')
      }
    },
    end(){actorNotes=null;redraw()}
  })
 }
 return {update,request,study,lu,qiao,luView,seePrint,get empty(){return empty},set empty(k){empty=k},
  set notes(k){actorNotes=k},get notes(){return actorNotes}}
}
export function speech(t,d){
 if(t<=0||t>d)return 0
 const stress=clamp(.679+.478*Math.sin(3.881*t)-.072*Math.sin(17.67*t))
 return stress*clamp(.082+.719*Math.abs(Math.sin(t*11.499))+.146*Math.sin(26.7*t))*ease(0,.093,t)*ease(d,d-.227,t)
}
