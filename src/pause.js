import {prefs,updatePrefs,profileNames,scaleForScreen} from './preferences.js'
import {renderer,camera,canvas,sun,clamp} from './engine.js'
import {sound,mixLevel,duck} from './sound.js'
import {profile} from './film.js'
const $=s=>document.querySelector(s)
const shortcuts=[
 ['Explore',[['W A S D','Walk or steer'],['Shift','Run or pedal faster'],['Click / Tab','Capture the pointer'],['Tab','Release the pointer'],['E','Use, talk or stand up'],['V','First or third person'],['K','Switch Cheng and Lu'],['B','Ride or park a bicycle'],['R','Return to the studio']]],
 ['Investigate',[['J','Open case file'],['C','Raise or lower camera'],['Space','Take a photograph'],['F','Focus on a subject'],['G','Toggle evidence guide'],['P','Open photo album']]],
 ['Navigate',[['M','District map'],['N','Cycle mini map'],['Q','More actions'],['T','Change time of day'],['Y','Rain and wet streets'],['Esc','Back or pause']]],
 ['Camera',[['Wheel or 1 2','Zoom'],['[ ]','Aperture'],['− +','Exposure'],[', .','Manual focus'],['X','Focus lock'],['H','Cycle display'],['0','Reset camera']]],
 ['In the print',[['Space','Clap hands at the studio'],['K','Read the print as Lu'],['1–3 / ← →','Select a trace as Lu'],['Z','Enlarge or fit the print'],['Space','Look up or view print'],['E','Guide Cheng'],['L','Repeat guidance'],['J','Review or leave a print']]],
 ['On wheels',[['A D','Steer'],['W S','Pedal or reverse'],['Space','Brake'],['H','Bell or horn'],['E','Dismount or request stop'],['1 – 7','Choose a bus stop'],['1 – 3','Navigate to a pier']]]
]
const range=(key,label,min=0,max=100,step=1)=>'<label class="slider"><span>'+label+'</span><div><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" data-pref="'+key+'" value="'+prefs[key]+'"><output>'+prefs[key]+'%</output></div></label>'
const check=(key,label)=>'<label class="check"><span>'+label+'</span><input type="checkbox" data-pref="'+key+'" '+(prefs[key]?'checked':'')+'><i></i></label>'
const action=(k,text)=>'<button data-option="'+k+'">'+text+'</button>'
function screen(){
 renderer.setPixelRatio(scaleForScreen())
 renderer.setSize(innerWidth,innerHeight,false)
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
}
export function pauseMenu({stop,redraw,journal,home}){
 const el=$('#pause'),stats=$('#performance')
 let fromTitle=false,tab=0,last=0,frames=0,elapsed=0,worst=0,frameTime=0,focus
 const statsOn=()=>prefs.stats||new URLSearchParams(location.search).has('debug')
 function apply(resize=false){
  document.body.classList.toggle('reduced',!prefs.motion)
  document.body.classList.toggle('no-help',!prefs.tips)
  document.body.classList.toggle('no-reticle',!prefs.reticle)
  stats.hidden=!statsOn()
  document.documentElement.style.setProperty('--subtitle',String(prefs.subtitles))
  mixLevel(prefs.gain*.01,prefs.ambience*.01,prefs.steps*.01,prefs.dialogue*.01)
  if(resize)screen()
  redraw()
 }
 apply()
 window.addEventListener('resize',()=>{screen();if(!el.hidden)dimensions()})
 function dimensions(){
  const display=$('#dimensions')
  if(display)display.textContent=canvas.width+' × '+canvas.height+(profile.enhanced?'　/　HDR lighting':'　/　Direct lighting')
  const full=$('[data-option="fullscreen"]')
  if(full)full.textContent=document.fullscreenElement?'Exit full screen':'Full screen'
 }
 document.addEventListener('fullscreenchange',dimensions)
 function counter(t){
  if(!statsOn())return
  const dt=last?t-last:0
  last=t
  if(dt>990||!dt)return
  elapsed+=dt;frames++;worst=Math.max(worst,dt)
  if(elapsed>520){
   const fps=frames*1000/elapsed
   frameTime=elapsed/frames
   stats.textContent=Math.round(fps)+' FPS　'+frameTime.toFixed(1)+' ms　'+canvas.width+' × '+canvas.height
   frames=0;worst=elapsed=0
  }
 }
 function options(){
  if(tab===1)return '<div id="keylist">'+shortcuts.map(([name,items])=>'<div><h3>'+name+'</h3>'+items.map(([k,text])=>'<p><kbd>'+k+'</kbd>'+text+'</p>').join('')+'</div>').join('')+'</div>'
  if(tab===2)return '<div id="about"><h3>Timedivers</h3><p>Six original mysteries set in Egret Ward. This independent fan project uses the supplied Link Click studies. It has no official affiliation.</p><p>Progress and photographs stay in this browser profile. Each case has a separate save. A change of address, including the port, opens a different set of saves.</p><h3>Art &amp; production</h3><p>Cheng Xiaoshi mesh by Qiu_Ryzu, adapted for the game with custom animation and shading. Photographic skies, materials and props from Poly Haven. The complete attribution register is available below.</p><a href="./CREDITS.md" target="_blank" rel="noopener">Source credits　↗</a></div>'
  return '<div class="preferences"><div><h3>Picture</h3><div class="modes" role="group" aria-label="Render resolution">'+
   profileNames.map((p,i)=>'<button data-quality="'+i+'" aria-pressed="'+(prefs.render===i)+'">'+p+'</button>').join('')+'</div>'+
   '<small id="dimensions"></small>'+check('motion','Camera motion & transitions')+check('stats','Frame rate')+
   (document.fullscreenEnabled?action('fullscreen','Full screen'):'')+
   '<h3>Sound</h3>'+range('gain','Master')+range('dialogue','Dialogue')+range('steps','Footsteps')+range('ambience','Ambience')+'</div>'+
   '<div><h3>Controls</h3>'+range('sensitivity','Look sensitivity',25,200,5)+check('invert','Invert vertical look')+check('reticle','Mouse look reticle')+
   '<h3>Interface</h3>'+check('tips','Control hints')+check('download','Download each free photo')+
   '<label class="slider"><span>Subtitle size</span><select data-pref="subtitles">'+[.88,1,1.24].map((k,i)=>'<option value="'+k+'" '+(prefs.subtitles===k?'selected':'')+'>'+['Small','Standard','Large'][i]+'</option>').join('')+'</select></label>'+
   action('reset','Restore defaults')+'</div></div>'
 }
 function render(){
  el.innerHTML='<article><header><div><small>TIMEDIVERS</small><h1>'+(fromTitle?'Settings':'Paused')+'</h1></div><button id="backPlay" data-option="resume">'+(fromTitle?'Back':'Resume')+' <kbd>Esc</kbd></button></header>'+
   '<nav>'+['Settings','Controls','Credits'].map((text,k)=>'<button data-tab="'+k+'" aria-pressed="'+(tab===k)+'">'+text+'</button>').join('')+'</nav>'+
   '<section>'+options()+'</section>'+
   (!fromTitle?'<footer><span>'+(journal.status.case?'Case '+journal.status.case+'　/　'+journal.status.photos+' of 3 prints':'Free roam')+'</span>'+
    (journal.inDive()?'':action('home','Return to studio'))+action('title','Main menu')+'</footer>':'')+'</article>'
  dimensions()
 }
 function open(title=false,section=0){
  if(!el.hidden)return
  focus=document.activeElement;tab=section;fromTitle=title
  stop();document.body.classList.add('menu-open')
  el.hidden=false;render();$('#backPlay').focus({preventScroll:true})
  sound('page');duck(true)
 }
 function close(){
  el.hidden=true;el.innerHTML='';document.body.classList.remove('menu-open')
  stop();last=0;redraw();duck(false)
  if(fromTitle)$('#startSettings').focus({preventScroll:true})
  else if(focus?.isConnected&&focus!==document.body)focus.blur()
 }
 function key(e){
  if(el.hidden)return false
  if(e.code==='Escape'){e.preventDefault();if(!e.repeat)close();return true}
  if(e.code==='Tab'){
    const items=[...el.querySelectorAll('button,a,input,select')].filter(o=>!o.disabled)
    if((e.shiftKey&&document.activeElement===items[0])||(!e.shiftKey&&document.activeElement===items.at(-1))){
     e.preventDefault();items[e.shiftKey?items.length-1:0].focus()
    }
  }
  return true
 }
 el.onclick=async e=>{
   const b=e.target.closest('button')
   if(!b){if(e.target===el)close();return}
   const {tab:page,quality,option}=b.dataset
   sound('page')
   if(page!==undefined){
    tab=Number(page);render();el.querySelector('[data-tab="'+tab+'"]').focus({preventScroll:true})
   }else if(quality!==undefined){
    updatePrefs('render',Number(quality))
    el.querySelectorAll('[data-quality]').forEach(o=>o.setAttribute('aria-pressed',String(o===b)))
    apply(true);dimensions()
   }else if(option==='resume')close()
   else if(option==='reset'){updatePrefs('reset');apply(true);render()}
   else if(option==='fullscreen'){
     try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}
     catch{b.textContent='Full screen unavailable'}
   }else if(option==='home'){close();home()}
   else if(option==='title')location.assign(location.pathname+'?title')
 }
 el.oninput=e=>{
   const n=e.target,k=n.dataset.pref;if(!k)return
   updatePrefs(k,n.type==='checkbox'?n.checked:Number(n.value))
   if(n.type==='range')n.nextElementSibling.textContent=n.value+'%'
   apply()
 }
 el.onchange=()=>sound('page')
 document.addEventListener('visibilitychange',()=>duck(document.hidden||!el.hidden))
 return {open,close,key,counter,get active(){return !el.hidden},get frameMS(){return frameTime}}
}
