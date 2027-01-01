import {say,stopVoice} from './dialogue.js'
import {restoreOriginals,keep,forget,emulsion,slimProof} from './sleeves.js'
import {whatRemains} from './aftermath.js'
import {test as actionFor,turn} from './traces/start.js'
import {prefs} from './preferences.js'
import {comparator,board} from './comparator.js'
import {T,camera,canvas,v,clamp,pi,occludes} from './engine.js'
import {player} from './actor.js'
import {levelName,enterLevel,clearLevel} from './portals.js'
import {compare,fresh,count,exposure,aimTime,readClue,reconnect,revisit,save,restore} from './investigation.js'
import {sound} from './sound.js'
const $=s=>document.querySelector(s)
import {choice,strip,cover,layout,study,btn,shelves,pageKeys,endingName} from './dossier.js'
const where=(a,b)=>Math.hypot(a.x-b[0],a.z-b.at(-1))
export function investigation(api){
 const {cases,evidence,proofs,places,look,go,redraw,stop,period,render,flash}=api
 const file=$('#journal'),instructions=$('#goal'),marker=$('#needle'),lensInfo=$('#lensInfo'),notice=$('#toast')
 const states=cases.map(c=>restore(c,proofs))
 const restored=restoreOriginals(states)
 let active=null,dive=null,state=null,selected=0,page='',guided=true,match=null,aim=null,toastTimer,opened=false,choosing=null
 const at=id=>places.find(p=>p.id===id)
 const frame=()=>active?.frames[state?.links.length]
 const isOpen=()=>!file.hidden
 const getView=(f)=>f.views.findIndex(v=>v.id===state.photos[f.id]?.view)
 const captured=()=>state?count(state):0
 const chosen=()=>active.frames[selected]||frame()
 function toast(msg,d=2900){
  clearTimeout(toastTimer);notice.textContent=msg;notice.hidden=false
  toastTimer=setTimeout(()=>{notice.hidden=true},d)
 }
 function persist(){if(!save(state))toast('Storage is full. This session keeps your progress in memory.')}
 function focusTarget(target){
  let x=player.x,z=player.z
  api.face(x,z,...target);api.finder.autofocus(Math.hypot(target[0]-x,target[1]-player.y,target[2]-z));redraw()
 }
 function panel(k,sub,title,body,foot='',wide=false){
  stopVoice('file');stopVoice('radio')
  if(k!=='witness')api.macro.exit()
  file.dataset.page=k
  page=k;stop();clearTimeout(toastTimer);notice.hidden=true
  file.innerHTML=layout(k,sub,title,body,foot,wide)
  file.hidden=false;file.setAttribute('aria-labelledby','fileTitle')
  file.tabIndex=-1;file.focus({preventScroll:true})
  document.body.classList.add('reading')
  sound('page')
 }
 function close(){
  stopVoice('file')
  api.macro.exit()
  file.hidden=true;document.body.classList.remove('reading')
  file.innerHTML='';page='';stop();redraw()
 }
 function catalog(){
  if(dive)return diveJournal()
  panel('catalog','Yuguang Studio　 /　余光照相馆','Case files',shelves(cases,states,active),
   '<span class="summary">'+states.filter(x=>x.ending).length+' / '+states.length+' closed</span>'+
    (active?btn('leave','Free roam')+btn('current','Current case','prime'):btn('close','Back to the street')),true)
 }
 function brief(i){
  let c=cases[i]
  panel('brief','Case '+c.id+'　 /　'+c.cn,c.name,cover(c,i,at),
   btn('catalog','All cases')+btn('scene '+i,'Watch opening')+btn('begin '+i,states[i].ending?'Read outcome':count(states[i])?'Resume':'Take the case','prime'),true)
 }
 function opening(i=0){
   close();api.lens(false)
   if(dive){api.unstage();dive=null}
   api.intake(cases[i],()=>activate(i,true))
 }
 function activate(i,field=false){
  if(dive)api.unstage()
  api.lens(false)
  active=cases[i];state=states[i];selected=Math.min(2,state.links.length);dive=null
  try{localStorage.setItem('third-print-active',active.id)}catch{}
  api.setRoute(active.id);api.onCase?.(active,state)
  if(state.ending)ending()
  else if(field){close();toast('J　·　'+active.name+'　　 C　·　Camera',4350)}
  else current()
 }
 function leave(){
  if(dive)api.unstage()
  api.lens(false)
  active=null;state=null;dive=null
  try{localStorage.removeItem('third-print-active')}catch{}
  api.setRoute('');api.onCase?.(null);close()
 }
 function current(){
  if(!active)return catalog()
  if(state.ending)return ending()
  if(dive)return diveJournal()
  const f=frame(),ready=Boolean(state.photos[f.id])
  const next=active.frames.findIndex(g=>!state.photos[g.id])
  const stop=next<0?null:active.frames[next],rank=state.links.length
  const question=ready?f.file:active.question
  const hint=ready?'Lu Guang can read the next print. Find the time the crime left its mark.':'Choose a print below to see both angles or follow the marker on foot.'
  panel('journal','Case '+active.id+'　 /　'+active.present+'　 /　'+captured()+' of 3 photos',active.name,
    '<p class="question">'+question+'</p>'+strip(state,active)+
    (rank?'<div class="record"><h3>What we know</h3>'+active.frames.slice(0,rank).map(g=>'<p><b>'+g.answer+'</b> '+g.learn+'</p>').join('')+'</div>':'<p class="note">'+hint+'</p>'),
    btn('catalog','All cases')+btn('close','Explore')+btn('frame '+rank,ready?'Study print':'Find '+at(stop.at).name,'prime'),true)
 }
 function details(i){
  if(!active)return catalog()
  selected=i
  const f=chosen(),p=at(f.at),saved=state.photos[f.id],m=evidence[f.id],site=m.level==='Street'?p.name:p.name+' · '+m.level
  if(!saved)return panel('frame','Frame 0'+(i+1)+'　 /　'+f.label,f.caption,choice(f,i,site,m),
    btn('current','Case file')+btn('pin '+i,'Set waypoint')+btn('go '+i,'Travel to '+p.name,'prime'),true)
  const body=study(f,{...saved,image:emulsion(f.id,saved)},getView(f),site,active.present)
  if(state.links.includes(f.id)){
   return panel('frame','Developed　 /　'+f.answer,f.caption,'<div class="study">'+body+'<div><p>'+f.explanation+'</p><p>'+f.learn+'</p></div></div><div class="record">'+evidence[f.id].clues.map(n=>'<p><b>'+n.speaker+'</b> '+n.text+'</p>').join('')+'</div>',btn('current','Back to case','prime'),true)
  }
  if(f!==frame())return panel('frame','Negative　 /　'+f.label,f.caption,'<div class="study">'+body+'<section><p>'+f.file+'</p><p class="note">Enter '+frame().caption+' first. Its evidence will supply the missing link.</p></section></div>',btn('current','Case file')+btn('frame '+state.links.length,'Go to '+frame().caption,'prime'),true)
  panel('time','Dive 0'+(i+1)+'　 /　'+f.label,f.caption,
   '<div class="study">'+body+'<section><h3>Choose a time to take back to the studio</h3><p>'+f.file+'</p><p class="note">'+f.proof+'</p>'+
   '<div class="times">'+f.times.map(t=>btn('time '+t,t)).join('')+'</div><div class="answer" role="status"></div></section></div>',
   btn('current','Case file')+btn('hint','Ask Lu Guang'),true)
 }
 function startDive(t){
  let f=frame(),result=aimTime(state,active,t)
  if(result!=='entered'){
   if(result==='mismatch'){
    sound('deny');$('.answer').textContent='The scene won’t hold at '+t+'. '+f.hint+' Try another time.'
    say('lu',f.hint,'file')
    persist()
   }
   return
  }
  persist()
  selected=active.frames.indexOf(f)
  const saved=state.photos[f.id],a=evidence[f.id]
  const photo={...saved,image:emulsion(f.id,saved)}
  close();api.lens(false)
  api.connect({f,photo,cancel(error){
    details(selected)
    $('.answer').textContent=error||'You’re at the studio. The print is safe. Choose the time again when you’re ready.'
  },enter(){
    dive=f
    enterLevel(a.level)
    api.stage(f,a,photo,state.visits[f.id])
    look(...photo.pose)
    flash('dive')
  }})
 }
 function diveJournal(){
  const list=evidence[dive.id].clues,found=state.visits[dive.id]
  panel('dive','IN THE PRINT　 /　'+dive.answer,dive.caption,
   '<p>'+dive.scene+'</p><p>'+dive.views[getView(dive)].arrival+'</p><p class="note">'+dive.explanation+'</p><div class="record">'+list.map((q,j)=>found.includes(j)?btn('again '+j,'<b>✓　'+q.name+'</b><span>'+q.text+'</span>','reviewTrace'):'<p>○　'+(j===2&&found.length<2?'A final trace':q.name)+'</p>').join('')+'</div><p class="note">'+dive.action+'</p>',
   btn('surface','Leave print')+btn('close','Walk')+btn('follow',found.length===3?'Make the connection':'Find next trace','prime'))
 }
 function surface(){
  if(!dive)return
  dive=null
  api.unstage();api.lens(false);api.studioHome();close();flash('surface')
 }
 let examining=-1
 function read(index){
   examining=index
   const node=evidence[dive.id].clues[index]
   focusTarget(node.target);api.macro.enter(dive,index,node)
   witness()
 }
 function witness(){
   const f=dive,index=examining,node=evidence[f.id].clues[index],task=actionFor(index)
   const old=state.visits[f.id].includes(index),accept=!task||task.open||old
   if(accept&&!old&&readClue(state,f,index)){
     persist();api.guide(state.visits[f.id])
   }
   const done=state.visits[f.id].length===3
   const action=task?(task.open?'Reverse':task.name)+'　<kbd>Space</kbd>':''
   panel('witness',f.answer+'　 /　 Evidence '+(index+1)+' of 3',node.name,
    !accept?'<h3>Lu Guang</h3><blockquote>'+task.prompt+'</blockquote>':
    '<h3>'+node.speaker+'</h3><blockquote>“'+node.text+'”</blockquote>',
    btn('close','Back　<kbd>E</kbd>')+(task?btn('touch',action,accept?'':'prime'):'')+
    (accept?btn(done?'deduce':'follow',(done?'Connect':'Next trace')+'　<kbd>F</kbd>','prime'):''))
   if(!accept)say('lu',task.prompt,'file')
   else if(node.speaker==='Lu Guang')say('lu',node.text,'file')
 }
 function touch(){
   if(page!=='witness'||!actionFor(examining))return
   turn(examining);witness()
 }
 function conclusion(){
  let f=dive
  if(!f)return current()
  if(!state.pairs?.[f.id]){
   let proof=proofs[f.id],notes=evidence[f.id].clues
   panel('comparator','RECONSTRUCTION　 /　'+f.answer,proof.title,
    '<p class="intro">'+proof.task+'</p>'+board(proof,notes,state.photos[f.id].image),
    btn('current','Review traces')+btn('close','Inspect the scene')+'<button class="prime" id="testEvidence">'+proof.verb+'</button>',true)
   comparator(f,proof,notes,()=>sound('page'),pair=>{
    let mismatch=compare(state,f,proof,pair);persist()
    if(mismatch===-1){sound('shutter');conclusion()}else sound('deny')
    return mismatch
   })
   return
  }
  if(f.id.endsWith('C')){
   return panel('decision','INTERVENTION　 /　'+f.answer,'One thing can change.',
    '<p>'+f.scene+'</p><p class="note">'+f.learn+'</p><div class="alternatives">'+active.choices.map((c,j)=>btn('decide '+j,c.line)).join('')+'</div>',btn('current','Review traces')+btn('close','Look around'))
  }
  panel('deduce','OBSERVATION　 /　'+f.answer,'A link in the chain',
   '<p class="intro">'+f.learn+'</p><div class="record">'+evidence[f.id].clues.map(q=>'<p><b>'+q.speaker+'</b>　'+q.text+'</p>').join('')+'</div>',
   btn('current','Review traces')+btn('close','Stay here')+btn('link','Return with evidence','prime'))
 }
 function finish(index){
  if(!dive||!reconnect(state,active,index))return
  persist();surface();selected=Math.min(state.links.length,2)
  if(state.ending){api.onCase?.(active,state);api.returnShot(active,state,ending)}
  else current()
 }
 function ending(){
  panel('ending',active.name+'　 /　'+active.present,endingName(state.ending),
    '<p class="intro">'+active.outcomes[state.ending]+'</p><p>'+active.choices[state.chosen].reason+'</p>'+
    (state.ending==='saved'?'<blockquote>'+active.payoff+'</blockquote>':'<p class="note">The original three prints are saved. You can revisit the final decision.</p>')+strip(state,active)+
    '<p class="note">'+new Set(state.roll.map(x=>x.ending)).size+' of 3 endings seen　·　'+state.attempts+' time selections</p>',
    btn('catalog','All cases')+btn('epilogue','Watch ending')+btn('revisit','Revisit decision')+btn('restart','Start over')+btn('leave','Free roam','prime'),true)
 }
 function quickFrame(i,j){
  let f=active.frames[i],a=evidence[f.id],v=a.views[j];selected=i
  enterLevel(a.level);close();api.lens(true);look(...v.stand,...v.target);focusTarget(v.target)
  flash('approach')
 }
 function follow(){
  if(!dive)return
  const k=evidence[dive.id].clues.findIndex((n,i)=>!state.visits[dive.id].includes(i))
  if(k===-1)return conclusion()
  relay(k)
 }
 // Lu can direct Cheng back to an earlier trace without claiming a clue.
 // A sealed third trace stays sealed even if it is targeted from the desk.
 function relay(k){
  if(!dive||!Number.isInteger(k)||k<0||k>2||k===2&&state.visits[dive.id].length<2)return
  const a=evidence[dive.id],n=a.clues[k]
  close();api.lens(false);enterLevel(a.level);look(...n.stand,...n.target);focusTarget(n.target);flash('approach')
 }
 function dispatch(action){
  const [cmd,a,b]=action.split(' '),i=Number(a)
  switch(cmd){
   case 'close':return close()
   case 'catalog':return catalog()
   case 'brief':return brief(i)
   case 'scene':return opening(i)
   case 'begin':return activate(i)
   case 'leave':return leave()
   case 'current':return current()
   case 'frame':return details(i)
   case 'hint':$('.answer').textContent=frame().hint;say('lu',frame().hint,'file');return
   case 'pin':api.lens(false);selected=i;guided=true;close();api.pin(at(active.frames[i].at));return
   case 'go':close();api.lens(false);selected=i;go(at(active.frames[i].at));flash('approach');return
   case 'aim':return quickFrame(i,Number(b))
   case 'time':return startDive(a)
   case 'follow':return follow()
   case 'touch':return touch()
   case 'again':return read(i)
   case 'surface':surface();current();return
   case 'deduce':return conclusion()
   case 'link':return finish()
   case 'decide':choosing=i;return panel('confirm','FINAL FRAME　 /　'+dive.answer,'Make the call?','<blockquote>'+active.choices[i].line+'</blockquote><p class="note">The scene will continue from this choice. Your three prints stay in the case file.</p>',btn('deduce','Go back')+btn('confirm','Change the timeline','prime'))
   case 'confirm':return finish(choosing)
   case 'epilogue':close();return api.returnShot(active,state,ending)
   case 'revisit':if(revisit(state)){persist();api.onCase?.(active,state);details(2)}return
   case 'restart':return panel('reset','FILE '+active.id,'Start this case again?','<p>This clears the three exposures for this case. Your other files are safe.</p>',btn('current','Keep progress')+btn('reset','Reset this file','prime'))
   case 'reset':{let idx=cases.indexOf(active);forget(state);state=states[idx]=fresh(active.id);persist();activate(idx);return}
  }
 }
 file.addEventListener('click',e=>{let b=e.target.closest('[data-do]');if(b)dispatch(b.dataset.do);else if(e.target===file&&page!=='witness')close()})
 const dir=v(),projected=v(),target=v()
 function candidates(){
  let arr=[]
  if(!active||state.ending)return arr
  if(dive){
   const id=dive.id,n=state.visits[id]
   evidence[id].clues.forEach((node,j)=>{if(!n.includes(j)&&(j<2||n.length===2))arr.push({node,f:dive,j,name:node.name})})
  }else{
   active.frames.forEach(f=>{if(!state.photos[f.id])evidence[f.id].views.forEach((node,j)=>arr.push({node,f,j,name:f.views[j].subject}))})
  }
  return arr
 }
 const vis=(p,limit=6.45)=>{
  const d=player.distanceTo(p)
  if(d>limit||d<.2)return false
  const n=Math.ceil(d/.094)
  for(let j=1;j<n&&j*d/n<d-.419;j++){
   let f=j/n
   if(occludes(player.x+(p.x-player.x)*f,player.z+(p.z-player.z)*f,player.y+(p.y-player.y)*f))return false
  }
  return true
 }
 function scan(){
  let list=candidates()
  for(const it of list){
   const here=evidence[it.f.id]
   it.wrong=here.level!==levelName()
   let point=it.wrong&&here.lift?[here.lift[0],at(it.f.at).at[1]+1.42,here.lift[1]]:it.node.target
   if(it.wrong&&here.level==='Street')point=[...it.node.target]
   it.point=point;target.set(...point)
   it.d=player.distanceTo(target)
   projected.copy(target).project(camera)
   it.inFrame=projected.z>0&&projected.z<1&&Math.abs(projected.x)<.815&&Math.abs(projected.y)<.774
   it.radial=Math.hypot(projected.x,projected.y)
   it.visible=!it.wrong&&vis(target,dive?3.096:5.978)
   it.score=it.d+(it.wrong?60:0)+(it.f!==chosen()&&it.d>7?506:0)+(it.inFrame?it.radial*.614:-.03)
  }
  match=list.filter(i=>i.visible&&(dive||i.inFrame)).sort((a,b)=>a.radial-b.radial)[0]
  aim=match||list.filter(i=>i.visible).sort((a,b)=>a.d-b.d)[0]||list.sort((a,b)=>a.score-b.score)[0]
 }
 function update(lens,lift){
  scan();let goal='',hint='',info=''
  marker.hidden=true
  const scope=api.finder.mounted
  if(active&&!state.ending&&!scope){
   let f=frame()
   if(dive){
    let n=state.visits[dive.id].length
    goal='<span>IN THE PRINT　'+dive.answer+'</span>'+dive.caption+'　·　'+n+'/3'
    if(n===3)hint='E　·　Make the connection'
    else if(aim?.visible)hint='E　·　Inspect '+aim.name.toLowerCase()
   }else{
    goal='<span>'+active.name+'　/　'+captured()+' OF 3</span>'
    if(state.photos[f.id])goal+='J　·　Enter '+f.caption
    else if(aim)goal+='Photograph '+at(aim.f.at).name
    if(!lens&&aim?.visible)hint='C　·　Frame '+aim.name.toLowerCase()
    if(lens)info=match?'In focus　·　'+match.name:aim?.visible?'F　·　Focus on '+aim.name.toLowerCase():'Move closer or find a clear angle'
   }
   if(aim&&guided&&(!state.photos[f?.id]||dive||lens)){
    let p=projected.set(...aim.point).project(camera)
    let clipped=p.z<0||p.z>1,dx=aim.point[0]-player.x,dz=aim.point[2]-player.z
    if(clipped){p.x=dx*Math.cos(camera.rotation.y)-dz*Math.sin(camera.rotation.y)>0?1:-1;p.y=.099}
    let a=clamp(50+p.x*50,12,88),b=clamp(50-p.y*50,23,72)
    marker.style.left=a+'%';marker.style.top=b+'%';marker.hidden=false
    marker.classList.toggle('locked',!!match)
    marker.textContent=(aim.wrong&&evidence[aim.f.id].lift?'Lift · '+evidence[aim.f.id].level:aim.d<12?aim.name:at(aim.f.at).name)+'　'+Math.max(1,Math.round(aim.d))+' m'
   }
   if(!aim&&lens)info='Open the case file to enter your prints'
  }
  if(dive&&aim&&!aim.visible&&!hint)hint='F　·　Approach '+aim.name.toLowerCase()
  if(!goal&&lens)info=scope?'Needle Bridge   ·   Album photo':'Scroll to zoom'
  if(lift)hint='E　·　Lift to '+lift.next.name
  if(goal!==instructions.innerHTML)instructions.innerHTML=goal
  instructions.hidden=!goal
  $('#act').textContent=hint
  if(lens){
   if(match)marker.hidden=true
   const spot=$('#finder')
   spot.classList.toggle('targeted',!!match)
   const left=active&&!state.ending&&!scope?captured()+' / 3':'Free'
   if($('#rollInfo').textContent!==left)$('#rollInfo').textContent=left
   $('#focusKey').hidden=scope||!active||!!state.ending
  }
  if(lensInfo.textContent!==info)lensInfo.textContent=info
  $('#shutter').disabled=Boolean(active&&!scope&&!state.ending&&(!match||dive))
 }
 function focus(){
  if(api.finder.mounted)return api.finder.autofocus(api.finder.status.want)
  scan()
  if(aim?.visible&&!dive){api.lens(true);focusTarget(aim.node.target);return}
  if(dive)return follow()
  if(active&&!state.ending)return details(active.frames.indexOf(aim?.f||frame()))
  if(api.finder.status.active)return api.finder.autofocus(api.finder.status.want)
  toast('Use the case file to start a guided investigation.')
 }
 function shoot(){
  if(isOpen())return
  if(dive)return toast('The past is for observation. Press E near a trace.')
  render();scan()
  if(!active||state.ending||api.finder.mounted){
   const image=canvas.toDataURL('image/jpeg',.947)
   api.receive?.(image,api.finder.status)
   if(prefs.download){
    const a=document.createElement('a');a.href=image
    a.download='Egret-Ward-'+Date.now()+'.jpg';a.click()
   }
   flash('exposure');sound('shutter');return
  }
  if(!match){toast('No clear subject. You still have '+(3-captured())+' exposures.');return}
  const {f,j}=match
  camera.getWorldDirection(dir);dir.multiplyScalar(4).add(player)
  const token=Date.now().toString(36)+'-'+performance.now().toString(36)
  const proof=slimProof(canvas,token,api.finder.status)
  // Save the genuine shutter projection. The field of view can still be
  // settling and may differ from the focal length displayed in the HUD.
  proof.marks=evidence[f.id].clues.map(({target})=>{
   const point=v(...target).project(camera)
   if(Math.abs(point.z)>1||Math.abs(point.x)>.997||Math.abs(point.y)>.997)return null
   return [point.x,point.y].map(q=>Math.round(q*1e5)/1e5)
  })
  if(exposure(state,f,f.views[j],{...proof,pose:[player.x,player.z,dir.x,dir.y,dir.z]})){
   keep(f.id,proof,canvas.toDataURL('image/jpeg',.945))
   flash('exposure');sound('shutter');persist()
   api.lens(false);selected=state.links.length
   toast('Saved　 /　'+f.caption+'　·　'+captured()+' of 3',1900)
  }
 }
 function interact(){
  scan()
  if(dive){
   if(state.visits[dive.id].length===3)conclusion()
   else if(aim?.visible)read(aim.j)
   else toast('Walk to the trace, or press F for the next angle.')
   return true
  }
  if(active&&!state.ending&&aim?.visible){focus();return true}
  if(player.y<3&&where(player,[-1.88,-2.45])<3.66&&player.z<.03){current();return true}
  return false
 }
 function talk(who){
  if(!who||dive||isOpen())return false
  panel('conversation',who.job,who.name,
   '<blockquote>“'+(whatRemains(who,states[who.chapter-1]?.ending)||who.text)+'”</blockquote>',
   btn('close','Back to the street')+(who.chapter?btn('brief '+(who.chapter-1),'Open '+cases[who.chapter-1].name,'prime'):btn('catalog','Browse cases','prime')))
  return true
 }
 function key(e){
  if(e.code==='KeyJ'){isOpen()?close():current();return true}
  if(isOpen()){
   if(page==='witness'&&['KeyE','Space','Enter','KeyF'].includes(e.code)){
     e.preventDefault()
     if(actionFor(examining)&&(e.code==='Space'||e.code==='Enter'||e.code==='KeyF'&&!state.visits[dive.id].includes(examining)))touch()
     else if(e.code==='KeyF')follow()
     else close()
     return true
   }
   if(e.code==='Escape'){
    e.preventDefault()
    if(['time','frame','reset'].includes(page))current()
    else if(page==='confirm')conclusion()
    else if(page==='brief')catalog()
    else close()
   }else if(e.code==='KeyF'&&dive)follow()
   else pageKeys(file,e)
   return true
  }
  if(e.code==='KeyL'&&dive){api.repeat();return true}
  if(e.code==='KeyF'){focus();return true}
  if(e.code==='KeyG'){guided=!guided;toast(guided?'Guide on':'Guide hidden');redraw();return true}
  if(dive&&['KeyM','KeyR','KeyT','KeyC'].includes(e.code)){diveJournal();return true}
  return false
 }
 function boot(id){
  cases.forEach((story,i)=>api.restoreWorld(story,states[i]))
  if(id&&cases.some(c=>c.id===id)){brief(cases.findIndex(c=>c.id===id));return}
  let key
  try{key=localStorage.getItem('third-print-active')}catch{}
  if(key){let i=cases.findIndex(c=>c.id===key);if(i>=0){active=cases[i];state=states[i];selected=Math.min(2,state.links.length);api.setRoute(active.id);api.onCase?.(active,state)}}
 }
 $('#caseKey').onclick=current;instructions.onclick=current
 $('#focusKey').onclick=focus;$('#shutter').onclick=shoot
 function prints(){
  return cases.flatMap((c,i)=>c.frames.flatMap(f=>{
   let photo=states[i].photos[f.id]
   if(!photo)return []
   return [{id:f.id+'-'+photo.image.length+'-'+photo.view,src:emulsion(f.id,photo),name:f.caption,location:c.name,settings:photo.settings}]
  }))
 }
 const navigation=()=>guided&&aim&&!dive&&!isOpen()&&aim.d>10.9?aim.f.at:null
 return {restored,brief,opening,leave,prints,navigation,relay,key,interact,talk,shoot,focus,current,catalog,isOpen,close,update,toast,boot,inDive:()=>Boolean(dive),get status(){return {case:active?.id,photos:captured(),page,dive:dive?.id,links:state?.links,ending:state?.ending,match:match?.name}}}
}
