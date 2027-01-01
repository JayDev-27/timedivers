// Physical evidence that exists in a print, and the surviving marks of a changed timeline.
import {develop,clearTraces} from './traces/start.js'
import {light,sun} from './engine.js'
import {sound} from './sound.js'
import {consequence} from './traces/returns.js'
import {dispose} from './traces/kit.js'
const reveals=new Map()
let lantern,inPast=false,hideId
export function showPresent(omit){
 hideId=omit
 for(const [id,p] of reveals)p.set.visible=!inPast&&id!==omit
 sun.shadow.needsUpdate=true
}
export function startEcho(f,config){
 inPast=true;showPresent();develop(f)
 const [x,y,z]=config.clues[0].target
 lantern=light(x,y+1.068,z+.234,0xffce9f,f.id==='06C'?.76:1.795,4.1)
 document.body.classList.add('inPrint')
 sound('dive');sun.shadow.needsUpdate=true
}
export function endEcho(){
 inPast=false;showPresent();clearTraces();lantern?.removeFromParent();lantern=null
 document.body.classList.remove('inPrint');sun.shadow.needsUpdate=true
}
export function afterCase(story,state){
 if(!story)return
 const {id}=story,last=reveals.get(id)
 if(last?.ending===state?.ending)return
 if(last){dispose(last.node);reveals.delete(id)}
 if(state?.ending)reveals.set(id,consequence(id,state.ending))
 showPresent(hideId)
}
