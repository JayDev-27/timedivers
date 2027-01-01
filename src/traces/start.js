import {scene,group,dispose,clamp,ease} from './kit.js'
import {suppers} from './suppers.js'
import {filmcase} from './filmcase.js'
import {last} from './last.js'
import {waterline} from './waterline.js'
import {quay} from './quay.js'
import {sky} from './sky.js'
import {sound} from '../sound.js'
// Physical interactions are reversible while studying the record. They
// reveal details without changing the world during the first two dives.
let play=null
const makers={...suppers,...sky,...quay,...filmcase,...last,...waterline}
export function develop(f){
 clearTraces()
 const make=makers[f.id]
 if(!make)return false
 const root=group(scene)
 root.name='Trace / '+f.caption
 const actions=[],views=[]
 const action=(index,name,prompt,audio='page',duration=.64)=>{
   actions[index]={name,prompt,audio,duration,u:0,open:false}
 }
 const frame=(i,eye,point,fov=38)=>{views[i]={eye,point,fov}}
 const props=make({root,action,frame})
 play={root,actions,views,props,id:f.id}
 tickTraces(0,0)
 return true
}
export function clearTraces(){
 if(!play)return
 play.props?.exit?.();dispose(play.root);play=null
}
export function test(i){return play?.actions[i]}
export function angle(i){return play?.views[i]}
export function turn(i,k){
 const action=test(i)
 if(!action)return false
 action.open=k??!action.open
 if(action.open)sound(action.audio)
 else sound('page')
 return action.open
}
const p=[0,0,0]
export function tickTraces(t,dt){
 if(!play)return
 for(let i=0;i<3;i++){
   const a=play.actions[i]
   if(!a){p[i]=0;continue}
   a.u=clamp(a.u+(a.open?1:-1)*dt/a.duration)
   p[i]=ease(0,1,a.u)
 }
 play.props?.tick?.(p,t,dt)
}
