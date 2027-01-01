import {lines as scoreLines} from './lines.js'
import {emulsion} from './sleeves.js'
import {returnViews} from './traces/returns.js'
import {showPresent} from './echo.js'
// Intake and return to the present. Both are staged on the playable sets.
import {play,shot,slate,subtitle,ease} from './director.js'
import {scenarios} from './scenarios.js'
import {loadPlayer,stagePlayer} from './actor.js'
import {sound} from './sound.js'
import {speech} from './partners.js'
import {receive} from './drama.js'
import {packet} from './packet.js'
import {pi} from './engine.js'
function desk(t,notes){stagePlayer(t,-1.927,.262,-1.382,pi+.241,notes)}
function track(from,to,k,w=.013){shot(from,to,k,w)}
function sister(k){
 track([-2.181,1.79,-1.887,-2.424,1.678,-3.569,29],[-2.082,1.784,-2.169,-2.407,1.713,-3.529,25.7],k,.018)
}
function evidence(k){
 track([-3.416,1.937,-2.064,-3.514,1.315,-2.417,37.3],[-3.509,1.875,-2.102,-3.515,1.318,-2.423,32],k,.005)
}
function reverse(k){
 track([-2.409,1.823,-2.767,-1.922,1.855,-1.422,28],[-2.208,1.896,-2.636,-1.929,1.901,-1.404,25.7],k,.014)
}
function getReader(team,k){
 const cam=team.luView
 track(cam(-.597,1.496,.891,0,1.552,.071,33),cam(-.39,1.559,.739,0,1.598,.058,28.1),k,.013)
}
function duo(team,k){
 const cam=team.luView
 track(cam(-1.839,1.625,.215,.052,1.423,.396,39.72),cam(-1.722,1.594,.569,.041,1.495,.407,33),k,.013)
}
export function intake(team,story,light,done){
 const a=scenarios[Number(story.id)-1],first=story.id==='01'
 const {lu}=team
 const promise=first?scoreLines.lu.first:scoreLines.lu.last
 let item,stamp=-1
 loadPlayer()
 lu.paper.change('assets/interface/stills/'+story.id+'.jpg').catch(()=>{})
 const setting='Case '+story.id+'　　 '+story.name
 play({
   title:setting+'　　 '+story.present,duration:32.18,
   beats:[[6.496,'qiao',a.report],[11.79,'qiao',a.secret],[14.571,'cheng',a.reaction],
    [17.213,'lu',a.insight],[22.284,'cheng',a.protest],[24.709,'lu',promise],[28.622,'qiao',a.wish]],
   start(){
     showPresent(story.id);item=packet(story);team.notes={};sound('load')
     light(a.night[0],0,a.night[1])
   },
   frame(s,t){
    const k=(start,end)=>ease(start,end,s)
    const say=(start,end)=>speech(s-start,end-start)
    const q=team.notes.qiao={lean:.119-.171*k(6.17,7.034),eyes:-.11,smile:-.159,turn:.101,
      talk:say(6.74,11.559)+say(11.987,14.34)+say(28.716,31.389)}
    const read=team.notes.lu={read:.722-.589*k(18.746,20.618),turn:-.039,lean:-.066,
      smile:-.072,talk:say(17.35,22.121)+say(24.844,28.465)}
    if(s<3.56){
      const [x,y,z,...rest]=a.room
      track(a.room,[x+.342,y-.086,z-.163,...rest],k(.08,3.912),.031)
      if(s>.691)subtitle(a.client,story.line)
    }else if(s<6.496){
      if(stamp<0){sound('negative');stamp=0}
      const [x,y,z,tx,ty,tz,fov]=a.close
      track(a.close,[x+.029,y+.035,z,tx,ty,tz,fov*.916],k(3.506,6.592),.009)
    }else if(s<17.213){
      if(stamp<1){sound('page');stamp=1;slate('Yuguang Studio　 /　 Request '+story.id)}
      desk(t,{lean:.083+.111*k(11.633,12.67)-.209*k(14.416,15.713),turn:-.067,
        talk:say(14.726,16.96),smile:-.151})
      if(s<11.79){
        sister(k(6.15,12.41));subtitle('Qiao Ling',a.report,'ling')
      }else if(s<14.571){
        evidence(k(11.67,14.74));subtitle('Qiao Ling',a.secret,'ling')
      }else{
        reverse(k(14.33,17.327));subtitle('Cheng Xiaoshi',a.reaction)
      }
    }else if(s<28.622){
      const c=team.luView
      receive(team,t,{lean:.086,turn:-.007,tilt:-.052,smile:.097,talk:say(22.304,24.491)})
      if(s<22.284){
        if(stamp<2){stamp=2;sound('page');slate('Yuguang Studio　 /　 The reader')}
        getReader(team,k(16.82,22.416))
        subtitle('Lu Guang',a.insight,'guide')
      }else if(s<24.709){
        track(c(-.268,1.508,.157,.012,1.627,.792,32),c(-.206,1.558,.143,0,1.654,.799,29),k(22.2,24.826),.006)
        subtitle('Cheng Xiaoshi',a.protest)
      }else{
        read.smile=.249*k(25.631,26.84)
        duo(team,k(24.47,28.88))
        subtitle('Lu Guang',promise,'guide')
      }
    }else{
      if(stamp<3){stamp=3;sound('shutter');slate(setting)}
      q.lean=-.06+.137*k(29.825,32);q.smile=.206
      track([-2.612,1.691,-2.515,-2.41,1.739,-3.562,23],[-2.47,1.761,-2.548,-2.404,1.726,-3.584,24],k(28.449,32.456))
      subtitle('Qiao Ling',a.wish,'ling')
    }
   },
   end(){
    showPresent();item.exit();team.notes=null;done()
   }
 })
}
export function reprise(team,story,state,done){
 const a=scenarios[Number(story.id)-1],end=state.ending
 const lines=a[end],changed=end==='saved'
 const id=story.frames[2].id,image=emulsion(id,state.photos[id])
 const who=a.endingVoice[['saved','partial','unchanged'].indexOf(end)]
 let stamp=-1
 team.lu.paper.change(image).catch(()=>{})
 loadPlayer()
 play({
   duration:14.833,
   beats:[[0,'qiao',lines[0]],[4.539,'lu',lines[1]],[9.014,who,lines[2]]],title:'Return　 /　 '+story.name+'　　 '+story.present,
   start(){team.notes={};sound('negative')},
   frame(s,t){
    const k=(a,b)=>ease(a,b,s)
    team.notes.qiao={lean:.124-.153*k(.23,1.368),eyes:-.11,turn:-.021,smile:changed?.44:-.091,talk:speech(s-.463,3.711)}
    team.notes.lu={read:.57-.414*k(5.866,7.369),turn:.021,lean:-.081,smile:changed?.26:-.171,talk:speech(s-4.836,3.711)}
    if(s<4.539){
     sister(k(0,4.792))
     subtitle('Qiao Ling',lines[0],'ling')
    }else if(s<9.014){
     receive(team,t,{lean:.124,smile:changed?.473:-.218,tilt:.082-.087*k(7.46,8.913)})
     if(s<6.274)getReader(team,k(4.291,6.778))
     else duo(team,k(6.099,9.03))
     subtitle('Lu Guang',lines[1],'guide')
    }else{
     if(stamp<0){stamp=1;sound(changed?'request':'page');slate(story.cn+'　 /　 '+story.present)}
     if(s<11.022)shot(story.id==='05'?a.close:a.room)
     else{
       const final=returnViews[Number(story.id)-1]
       const [x,y,z,u,v,w,fov]=final
       track(final,[x,y+.074,z,u,v,w,fov*.88],k(11,15),.009)
     }
     subtitle(who,lines[2])
    }
   },
   end(){team.notes=null;done()}
 })
}
