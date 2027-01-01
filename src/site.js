import {floorLayer,isHere,validView} from './floorplan.js'
import {navigation} from './chart.js'
import {player} from './actor.js'
import {camera} from './engine.js'
import {levelName} from './portals.js'

const legend=(kind,text)=>'<span><i class="'+kind+'"></i>'+text+'</span>'
// The location plans are optional and fetched only on the first request.
// A generation counter prevents stale fetches reopening a plan after Escape.
export function buildingGuide(panel,cases,evidence){
 const button=panel.querySelector('#siteMode')
 const frame=panel.querySelector('.chart')
 const el=document.createElement('section')
 el.className='buildingGuide';el.hidden=true
 frame.append(el)
 const photos=new Map(cases.flatMap(c=>c.frames.map(f=>[f.at,evidence[f.id]])))
 let origin,sections,nav,pending,version=0,angles=false,idx=0
 function leave(refocus=false){
   version++;nav=null;el.hidden=true;el.innerHTML=''
   frame.classList.remove('onSite');button.setAttribute('aria-expanded','false')
   button.textContent='Plan';button.setAttribute('aria-label','Show floor plan')
   if(refocus)button.focus({preventScroll:true})
 }
 function level(i){
   idx=i
   const m=sections[i],e=photos.get(origin.id)
   const avatar={level:levelName(),x:player.x,z:player.z,angle:-camera.rotation.y*180/Math.PI}
   const here=isHere(m,avatar),preview=validView(m,e)
   const [x,z,w,h]=m.rect,base={x:x+w*.5,y:z+h*.5,w:w*1.082,h:h*1.082,site:true}
   const first=el.querySelector('select')
   if(first)first.value=i
   const body=el.querySelector('.siteDrawing')
   body.innerHTML='<svg role="img" aria-label="'+origin.name+' · '+m.name+'" tabindex="0">'+
     floorLayer(origin,m,{ev:angles?e:null,player:avatar})+'</svg>'+
     '<div class="compass" aria-hidden="true">N<i></i></div><div class="siteMeasure"></div>'
   const diagram=body.querySelector('svg')
   nav=navigation(diagram,body.querySelector('.siteMeasure'),base);nav.home()
   if(angles&&preview){
    const pts=e.views.flatMap(o=>[o.stand,[o.target[0],o.target[2]]])
    const avg=i=>pts.reduce((a,b)=>a+b[i],0)/pts.length
    const k=Math.max(1,Math.min(4.6,Math.max(w,h)/31))
    if(k>1.07)nav.locate(avg(0),avg(1),k)
   }
   const key=el.querySelector('.siteKey'),symbols=new Set(m.spots.map(a=>a[2]))
   const dots=[here&&legend('here','You'),i===0&&legend('door','Access'),legend('walkable','Walkable'),
    symbols.has('seat')&&legend('bench','Seat'),[...symbols].some(s=>s!=='seat')&&legend('activity','Interact'),
    m.lifts.length&&legend('lift','Lift'),angles&&preview&&legend('shot','Camera')]
   key.innerHTML=dots.filter(Boolean).join('')
   const shot=el.querySelector('[data-angles]')
   shot.hidden=!preview
   shot.setAttribute('aria-pressed',String(angles))
   shot.textContent=angles?'Hide angles':'Photo angles'
   el.querySelector('.siteObject').textContent=''
   function describe(node){
    const title=node?.closest('g')?.querySelector('title')?.textContent
    el.querySelector('.siteObject').textContent=title||''
   }
   diagram.onpointermove=e=>describe(e.target)
   diagram.onpointerleave=()=>describe(null)
   diagram.onclick=e=>describe(e.target)
 }
 function draw(){
   const ev=photos.get(origin.id)
   idx=sections.findIndex(m=>isHere(m,{level:levelName(),x:player.x,z:player.z}))
   if(idx<0)idx=0
   const choice=sections.length>1?'<select aria-label="Floor">'+sections.map((m,i)=>'<option value="'+i+'">'+m.name+(validView(m,ev)?'  •':'')+'</option>').join('')+'</select>':''
   el.innerHTML='<nav><button data-back>← District</button><strong>'+origin.name+'</strong>'+choice+'</nav>'+
    '<div class="siteDrawing"></div><footer><div class="siteKey"></div><button data-angles>Photo angles</button></footer>'+
    '<div class="siteObject" role="status"></div><div class="mapTools"><button data-zoom="out" aria-label="Zoom plan out">−</button><button data-zoom="in" aria-label="Zoom plan in">+</button><button data-zoom="home">Fit</button></div>'
   const select=el.querySelector('select')
   if(select)select.onchange=()=>level(+select.value)
   el.querySelector('[data-back]').onclick=()=>leave(true)
   el.querySelector('[data-angles]').onclick=()=>levelWithAngles()
   for(const btn of el.querySelectorAll('button[data-zoom]'))btn.onclick=()=>{
    const z=btn.dataset.zoom
    if(z==='home')nav.home()
    else nav.zoom(z==='in'?1.5:1/1.5)
   }
   level(idx)
 }
 function levelWithAngles(){angles=!angles;level(idx)}
 async function open(p){
   const n=++version
   origin=p;angles=false;el.hidden=false
   frame.classList.add('onSite');button.setAttribute('aria-expanded','true');button.textContent='District';button.setAttribute('aria-label','Back to district')
   el.textContent='Reading the floor plan…'
   try{
    pending??=fetch('plan/data/survey.json').then(r=>{if(!r.ok)throw new Error('Survey unavailable');return r.json()})
    const survey=await pending
    if(n!==version||panel.hidden)return
    sections=survey.sheets[p.id]
    draw()
   }catch(error){
    pending=null
    if(n===version){
     el.innerHTML='<div class="planFailure">This plan could not load. <button>Back to district</button></div>'
     el.querySelector('button').onclick=()=>leave(true)
    }
    console.warn('Floor guide',error)
   }
 }
 function key(e){
   if(e.code==='Escape'){leave(true);e.preventDefault();return true}
   if(e.target.tagName==='SELECT'||e.target.tagName==='INPUT')return false
   return nav?.key(e)
 }
 return {open,leave,key,refresh:()=>nav?.refresh(),get active(){return !el.hidden},get id(){return origin?.id}}
}
