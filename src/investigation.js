// Pure case rules, also exercised by tools/case-tests.mjs without WebGL.
export function fresh(id){
 return {version:1,id,pairs:{},comparisons:0,photos:{},links:[],visits:{},roll:[],ending:null,chosen:null,attempts:0}
}
export function count(state){return Object.keys(state.photos).length}
export function exposure(state,frame,view,shot){
 if(!frame||frame.id.slice(0,2)!==state.id||state.photos[frame.id]||state.ending||count(state)>=3)return false
 if(!frame.views.some(v=>v.id===view?.id)||!shot?.image||shot.pose?.length!==5)return false
 state.photos[frame.id]={...shot,view:view.id}
 return true
}
export function aimTime(state,story,time){
 const frame=story.frames[state.links.length]
 if(state.id!==story.id||state.ending||!frame||!state.photos[frame.id])return 'locked'
 if(!frame.times.includes(time))return 'invalid'
 state.attempts++
 if(time!==frame.answer)return 'mismatch'
 state.visits[frame.id]??=[]
 return 'entered'
}
export function readClue(state,frame,n){
 const list=state.visits[frame.id]
 if(!list||state.links.includes(frame.id)||!Number.isInteger(n)||n<0||n>2||list.includes(n))return false
 if(n===2&&list.length<2)return false
 list.push(n);return true
}
export function reconnect(state,story,answer){
 const frame=story.frames[state.links.length]
 if(story.id!==state.id||!frame||state.visits[frame.id]?.length!==3||!state.pairs?.[frame.id]||state.ending)return false
 if(state.links.length===2){
  if(!Number.isInteger(answer)||!story.choices[answer])return false
  state.chosen=answer;state.ending=story.choices[answer].rank
  state.roll.push({ending:state.ending,choice:answer})
 }
 state.links.push(frame.id);return true
}
export function revisit(state){
 if(!state.ending)return false
 state.links=state.links.slice(0,2)
 state.ending=null;state.chosen=null
 return true
}
export function save(state){
 try{
  localStorage.setItem('third-print-v1-'+state.id,JSON.stringify(state))
  return true
 }catch{return false}
}
export function restore(story,proofs){
 const reset=()=>fresh(story.id)
 try{
  const s=JSON.parse(localStorage.getItem('third-print-v1-'+story.id))
  if(s?.version!==1||s.id!==story.id||!Array.isArray(s.links)||!s.visits||!s.photos||!Array.isArray(s.roll)||count(s)>3)return reset()
  if(!Number.isInteger(s.attempts)||s.attempts<0)return reset()
  const validEnding=story.choices[s.chosen]?.rank
  if(s.links.length===3?(!validEnding||s.ending!==validEnding):s.ending!=null)return reset()
  if(!s.links.every((id,i)=>story.frames[i]?.id===id&&s.photos[id]))return reset()
  const validKey=id=>story.frames.some(f=>f.id===id)
  if(!Object.keys(s.photos).every(validKey)||!Object.keys(s.visits).every(validKey))return reset()
  for(const f of story.frames){
   const shot=s.photos[f.id],seen=s.visits[f.id]
   if(shot){
    if(!f.views.some(q=>q.id===shot.view)||!Array.isArray(shot.pose)||shot.pose.length!==5||!shot.pose.every(n=>Number.isFinite(n)&&Math.abs(n)<520))return reset()
    if(typeof shot.image!=='string'||!/^data:image\/jpeg;base64,[a-zA-Z0-9+/]+=*$/.test(shot.image))return reset()
   }
   if(seen&&(!shot||!Array.isArray(seen)||seen.length!==new Set(seen).size||!seen.every((k,j)=>k===0||k===1||j===2&&k===2)))return reset()
   if(s.links.includes(f.id)&&seen?.length!==3)return reset()
   if(proofs){
    s.pairs??={}
    const correct=proofs[f.id].tracks.map(t=>t.index)
    // Files completed before the matching mechanic was introduced keep their progress.
    if(s.links.includes(f.id))s.pairs[f.id]=correct
    else if(seen?.length!==3||!correct.every((item,i)=>item===s.pairs[f.id]?.[i]))delete s.pairs[f.id]
   }
  }
  return s
 }catch{return reset()}
}

export function compare(state,frame,proof,pair){
 if(!frame||frame.id.slice(0,2)!==state.id||state.links.includes(frame.id)||!proof||pair?.length!==2||state.visits[frame.id]?.length!==3||state.ending)return -2
 const which=proof.tracks.findIndex((t,i)=>t.index!==pair[i])
 state.comparisons=(state.comparisons||0)+1
 if(which===-1){state.pairs??={};state.pairs[frame.id]=pair}
 return which
}

