// Draw the plate while ES modules, district geometry and first-view textures arrive.
(()=>{
 const byId=id=>document.getElementById(id)
 const frame=byId('opening')
 const args=new URLSearchParams(location.search)
 const launch=args.has('title')||![...args].some(([name])=>!['debug','plain','fullscene','mute'].includes(name))
 let shown=0,finished=false
 const progress=(amount,label)=>{
  if(finished||amount<shown)return
  shown=amount
  byId('loadValue').textContent=String(Math.round(shown)).padStart(2,'0')
  byId('loading').style.setProperty('--finish',amount+'%')
  byId('loadStatus').textContent=label
  byId('loading').setAttribute('aria-valuenow',Math.round(shown))
 }
 const fail=(message)=>{
  finished=true
  document.body.classList.remove('title-open')
  document.body.classList.add('loading')
  frame.classList.remove('open','leaving','live');frame.hidden=false
  byId('loading').hidden=true;byId('recovery').hidden=false
  byId('failure').textContent=message
 }
 const failed=()=>{if(!finished)fail('The district could not load. Reload the local preview in a WebGL 2 browser.')}
 window.addEventListener('error',failed)
 window.addEventListener('unhandledrejection',failed)
 byId('retry').onclick=()=>location.reload()
 byId('world').addEventListener('webglcontextlost',e=>{
  e.preventDefault();fail('The graphics connection was interrupted. Reload to resume from your last saved case.')
 })
 if(location.protocol==='file:')fail('Start the local server with npm start, then open http://127.0.0.1:5173/ to play Timedivers.')
 else progress(2,'Opening the shutter')
 window.opening={
  launch,progress,fail,
  enter(){
    if(finished)return
    progress(100,'Ready');finished=true
    document.body.classList.remove('loading')
    if(launch){
     document.body.classList.add('title-open')
     frame.classList.add('open','live')
     byId('loading').hidden=true
     byId('startActions').hidden=false
    }else this.exit()
  },
  exit(){
   document.body.classList.remove('title-open')
   frame.classList.add('leaving')
   setTimeout(()=>{frame.hidden=true},document.body.classList.contains('reduced')?30:740)
  }
 }
})()
