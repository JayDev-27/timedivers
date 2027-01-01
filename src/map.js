import {buildingGuide} from './site.js'
import {lastParked,riding} from './cycling.js'
import {player} from './actor.js'
import {camera} from './engine.js'
import {streetGraph} from './route.js'
import {chart,navigation,dots,pins} from './chart.js'
const $=s=>document.querySelector(s)
const road=(line,style)=>'<polyline points="'+dots(line)+'" class="'+style+'" />'
const compass='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="7"/><path d="M12 2v6m0 8v6M2 12h6m8 0h6"/></svg>'
export function districtMap(data,cases,evidence,closeAndVisit){
 const panel=$('#map'),guide=streetGraph(data)
 const placeIndex=new Map(data.places.map(p=>[p.id,p]))
 const keep=p=>!filter||filter.includes(p.id)
 const number=p=>p.id.slice(1)
 panel.tabIndex=-1;panel.setAttribute('aria-modal','true')
 panel.innerHTML=`
 <section class="atlas" aria-label="District guide">
  <header><div><small>Luchao　 /　鹭 巢</small><h1>Egret Ward</h1></div>
    <div id="itinerary"></div>
    <select id="caseRoute" aria-label="Preview a case route"><option value="">All locations</option>${cases.map(c=>`<option value="${c.id}">${c.id}　${c.name}</option>`).join('')}</select>
    <button id="exitMap" aria-label="Close district map">Close <kbd>M</kbd></button>
  </header>
  <div class="atlasbody">
   <div class="chart">${chart(data)}
    <div class="compass">N<i></i></div>
    <div class="mapTools">
     <button data-scale="locate" title="Find my position" aria-label="Find my position">${compass}</button>
     <button data-scale="out" aria-label="Zoom out">−</button>
     <button data-scale="in" aria-label="Zoom in">+</button>
     <button data-scale="reset" title="Show whole district (0)">Fit</button>
    </div>
    <div id="measure">25 m</div>
    <div id="placeHover" hidden></div>
    <div class="legend"><span><b>▲</b> You</span><span><i></i> Route</span><span>Drag to pan　 /　 Scroll to zoom</span></div>
   </div>
   <div class="index">
    <div id="destination">
     <figure><img alt=""><span></span></figure>
     <div class="placeInfo"><small></small><h2></h2><p></p></div>
     <nav class="routing">
      <button id="siteMode" aria-label="Show floor plan" aria-expanded="false">Plan</button><button id="routeMode">Directions</button><button id="visitMode">Travel</button>
     </nav>
    </div>
    <div class="find"><input id="mapSearch" type="search" aria-label="Find a place" placeholder="Find a place" spellcheck="false" autocomplete="off"><span id="placeCount"></span></div>
    <div class="entries">${data.places.map(p=>`<button data-place="${p.id}"><i>${number(p)}</i><strong>${p.name}</strong><span lang="zh">${p.cn}</span></button>`).join('')}
    <p id="nothing" hidden>No matching stops. Try another name or choose all locations.</p></div>
   </div>
  </div>
 </section>`
 const opts=$('#caseRoute'),svg=$('#wardmap'),tooltip=$('#placeHover')
 const search=$('#mapSearch'),tools=navigation(svg,$('#measure'))
 const rows=[...panel.querySelectorAll('.entries [data-place]')],pegs=[...svg.querySelectorAll('.pin')]
 const findNode=(p,collection=rows)=>collection[+number(p)-1]
 const getPlace=b=>placeIndex.get(b.dataset.place)
 let current,filter,first
 const site=buildingGuide(panel,cases,evidence)
 $('#siteMode').onclick=()=>site.active?site.leave():site.open(current)
 function select(p,align=false){
   if(!p)return
   current=p
   if(site.active&&site.id!==p.id)site.open(p)
   for(const b of [...rows,...pegs]){
     const chosen=b.dataset.place===p.id
     b.classList.toggle('selected',chosen);b.setAttribute('aria-pressed',String(chosen))
   }
   const selected=findNode(p)
   if(align&&!selected.hidden)selected.scrollIntoView({block:'nearest',inline:'nearest'})
   const way=guide.search(player.x,player.z,p.id,!!riding)
   const metres=Math.round(way?.meters||0)
   const along=metres<7?'Here':metres+' m'
   const caption=along+'　/　'+(riding?(way?.steps?'On foot':'Cycle'):'Walk')
   $('#destination figure img').src='assets/interface/ward/'+p.id+'.jpg'
   $('#destination figure span').textContent=p.cn
   $('#destination small').textContent=p.zone+'　·　'+caption
   $('#destination h2').textContent=p.name
   $('#destination p').textContent=p.threshold
   $('#destination p').title=p.threshold
   const line=$('#goalLine')
   line.innerHTML=way&&metres>5?road([[player.x,player.z],way.points[0]],'lead')+road(way.points,'pathOutline')+road(way.points,'toDoor'):''
   if(tools.scale>1&&align)tools.locate(...pins(p).slice(0,2))
 }
 function highlight(p,on,node){
   const row=findNode(p),pin=findNode(p,pegs)
   pin.classList.toggle('aimed',on);row.classList.toggle('aimed',on)
   if(!on){tooltip.hidden=true;return}
   const r=pin.getBoundingClientRect(),w=svg.getBoundingClientRect()
   if(!w.width||r.left<w.left||r.top<w.top||r.right>w.right||r.bottom>w.bottom)return
   tooltip.textContent=p.name
   tooltip.hidden=false
   const extra=tooltip.offsetWidth*.5+4
   tooltip.style.left=Math.max(extra,Math.min(w.width-extra,r.left+r.width/2-w.left))+'px'
   tooltip.style.top=Math.max(36,r.top-w.top-5)+'px'
 }
 function applyFilter(){
  const q=search.value.toLowerCase().trim()
  let count=0;first=null
  for(const [i,b]of rows.entries()){
   const p=getPlace(b),visible=keep(p)&&(!q||[p.name,p.id,p.cn,p.kind,p.zone].some(s=>s.toLowerCase().includes(q)))
   b.hidden=!visible;pegs[i].classList.toggle('dim',!visible)
   if(visible){count++;first??=p}
  }
  $('#placeCount').textContent=String(count).padStart(2,'0')
  $('#nothing').hidden=!!count
  if(first&&(!current||findNode(current).hidden))select(first)
 }
 function route(){
  const r=data.routes[opts.value]
  filter=r?[...r.stops,...r.optional]:null
  $('#itinerary').textContent=r?Math.round(r.meters)+' m　 /　'+r.stops.length+' stops':''
  $('#pathGroup').innerHTML=r?r.legs.map(leg=>road(leg.points,'itineraryPath')).join(''):''
  search.value='';applyFilter()
 }
 opts.onchange=()=>{route();tools.home();if(first)select(first,true)}
 search.oninput=applyFilter
 for(const item of [...rows,...pegs]){
  const p=getPlace(item)
  item.onmouseenter=item.onfocus=()=>highlight(p,true,item)
  item.onmouseleave=item.onblur=()=>highlight(p,false,item)
  item.onclick=e=>{
    if(e.shiftKey)return closeAndVisit(p,true)
    if(e.detail>1)return closeAndVisit(p,false)
    if(item.classList.contains('dim')){
     opts.value='';route()
    }
    select(p,true)
    if(item.tagName==='BUTTON'&&e.detail===0)$('#routeMode').focus({preventScroll:true})
  }
 }
 for(const btn of panel.querySelectorAll('[data-scale]'))btn.onclick=()=>{
   const op=btn.dataset.scale
   if(op==='locate')tools.locate(player.x,player.z,2.45)
   else if(op==='reset')tools.home()
   else tools.zoom(op==='out'?1/1.5:1.5)
   tooltip.hidden=true
 }
 $('#visitMode').onclick=()=>closeAndVisit(current,false)
 $('#routeMode').onclick=()=>closeAndVisit(current,true)
 $('#exitMap').onclick=()=>closeAndVisit()
 panel.addEventListener('click',e=>{if(e.target===panel)closeAndVisit()})
 panel.addEventListener('keydown',e=>{
   const input=e.target===search
   if(e.code==='Tab'){
    const interactive=[...panel.querySelectorAll('button:not([hidden]),select,input,[tabindex="0"]')].filter(b=>b.getBoundingClientRect().width)
    const i=interactive.indexOf(document.activeElement)
    const n=i<0?(e.shiftKey?interactive.length-1:0):(i+interactive.length+(e.shiftKey?-1:1))%interactive.length
    e.preventDefault();interactive[n]?.focus();return
   }
   if(e.code==='Escape'&&input&&search.value){e.preventDefault();search.value='';applyFilter();return}
   if(input&&e.code==='Enter'){e.preventDefault();select(first,true);if(first)$('#routeMode').focus();return}
   if(input&&e.code!=='ArrowDown')return
   if(site.active&&site.key(e))return
   if(e.target===opts||e.target.tagName==='SELECT')return
   if(!site.active&&tools.key(e))return
   if(e.code==='Slash'){e.preventDefault();search.focus();search.select();return}
   if(e.code==='ArrowUp'||e.code==='ArrowDown'){
     const list=rows.filter(o=>!o.hidden)
     if(!list.length)return
     const i=list.indexOf(document.activeElement)
     const j=i<0?0:(i+list.length+(e.code==='ArrowUp'?-1:1))%list.length
     e.preventDefault();list[j].focus();select(getPlace(list[j]),true)
   }
 })
 window.addEventListener('resize',()=>{if(!panel.hidden){tools.refresh();site.refresh()}})
 return (suggestion)=>{
  site.leave()
  let b=lastParked()
  $('#mapBike').setAttribute('visibility',b?'visible':'hidden')
  if(b)$('#mapBike').setAttribute('transform','translate('+b.x+' '+b.z+')')
  $('#mapUser').setAttribute('transform','translate('+player.x+' '+player.z+') rotate('+(-camera.rotation.y*180/Math.PI)+')')
  const home=data.places.find(p=>p.name===$('#name').textContent)||data.places.reduce((a,b)=>Math.hypot(b.at[0]-player.x,b.at[2]-player.z)<Math.hypot(a.at[0]-player.x,a.at[2]-player.z)?b:a)
  tooltip.hidden=true
  for(const item of [...pegs,...rows])item.classList.remove('aimed')
  current=placeIndex.get(suggestion)||home
  route();tools.home();select(current,true)
  if(current===data.places[0])$('.entries').scrollTop=0
  panel.focus({preventScroll:true})
 }
}
