import {lastParked} from './cycling.js'
import {player} from './actor.js'
import {camera} from './engine.js'
const $=sel=>document.querySelector(sel)
const dist=(place)=>Math.hypot(player.x-place.at[0],player.z-place.at[2])
const routeColors=['#bb4d32','#2e6170','#4d7956','#8c5366','#59587b','#9c712d']
const points=arr=>arr.map(p=>p[0]+','+p.at(-1)).join(' ')
const rect=(r,cls)=>'<rect class="'+cls+'" x="'+r[0]+'" y="'+r[1]+'" width="'+r[2]+'" height="'+r[3]+'" rx="1.1"/>'
const svg=(d)=>`
<svg viewBox="-292 -235 620 458" id="wardmap" role="group" aria-label="District map. Choose numbered stops to visit.">
<defs>
<pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#92a7a4" stroke-width=".5" opacity=".38"/></pattern>
<pattern id="ripples" width="16" height="6" patternUnits="userSpaceOnUse"><path d="M0 3 Q4 1 8 3T16 3" stroke="#9dc4c2" stroke-width=".55" fill="none"/></pattern>
</defs>
<rect width="620" height="458" x="-292" y="-235" fill="#88afb2"/>
<rect width="620" height="458" x="-292" y="-235" fill="url(#ripples)"/>
<polygon points="${points(d.soil)}" fill="#f3ead4" stroke="#587b78" stroke-width="2"/>
<polygon points="${points(d.soil)}" fill="url(#grid)"/>
${d.parks.map(r=>rect(r,'gardens')).join('')}
${d.massing.map(r=>rect(r,'parcel')).join('')}
${d.streets.map(s=>`<polyline points="${points(s.line)}" class="street ${s.kind}" stroke-width="${s.width}" />`).join('')}
${d.places.map(p=>rect(p.rect,'place')).join('')}
<g class="maptext">
<text x="-166" y="-162">BELL  HILL</text><text x="49" y="-160">NORTH  RIDGE</text>
<text x="221" y="-66">RAIL  YARD</text><text x="-221" y="94" class="bay">Net Basin</text><text x="12" y="213" class="bay">LUCHAO  HARBOR</text>
<text x="116" y="-3">Salt Street</text><text x="-55" y="42">North Quay</text><text x="116" y="-103">Clock Road</text>
<path d="M-277 -184l5 -24 5 24 -5 -5z" fill="#223f41"/><text x="-272" y="-212">N</text>
<path d="M198 196v5h50v-5m-25 0v5" fill="none" stroke="#244c52" stroke-width="1.8"/><text x="263" y="202">50 m</text></g>
<g id="pathGroup"></g>
${d.places.map((p,i)=>{
 const offsets=[[6,-13],[1,14],[-6,-12],[0,-11],[0,-10],[0,-5],[0,-4],[0,0],[0,-6],[0,-7],[0,-5],[0,0],[0,7],[0,6],[0,6],[0,0],[0,-6],[0,-11],[0,-5],[0,-5],[0,-7],[0,0]]
 const [u,v]=p.offset||offsets[i]||[0,0]
 let x=p.at[0]+u,z=p.at[2]+v
 return `<g data-place="${p.id}" class="pin" tabindex="0" role="button" aria-label="Visit ${p.name}" transform="translate(${x} ${z})">
 <title>${p.name}</title><path d="M0 0L${-u} ${-v}" stroke="#194a48" stroke-width="1.6"/>
 <circle r="10.6" fill="${routeColors[Number(p.case)-1]||'#173e40'}" stroke="#f9f1df" stroke-width="1.25"/>
 <text y="3.2">${p.id.slice(1)}</text></g>`
}).join('')}
<g id="mapBike" pointer-events="none" visibility="hidden"><circle r="9" fill="#164a49" stroke="#fbf2df" stroke-width="1"/><g fill="none" stroke="#fffce9" stroke-width=".82"><circle cx="-3.8" cy="1.5" r="2.6"/><circle cx="3.8" cy="1.5" r="2.6"/><path d="M-3.8 1.5L-1.7 -2L0 1.5L2.7 -2H-1.7L-2.3 -3.1H-3.2M3.8 1.5L2 -4H3.3"/></g></g>
<g id="mapUser" pointer-events="none"><path d="M0 -10l5 16 -5 -3 -5 3Z" fill="#fbaf24" stroke="#183c41" stroke-width="1.3"/></g>
</svg>`
export function districtMap(data,cases,closeAndVisit){
 const panel=$('#map')
 panel.innerHTML=`
 <section class="atlas" aria-label="District guide">
 <header><div><small>LUCHAO　/　鹭 巢</small><h1>Egret Ward</h1></div><div id="placeHover">Select a pin to travel</div><nav class="routing"><button id="visitMode" aria-pressed="true">Travel</button><button id="routeMode" aria-pressed="false">Directions</button></nav><button id="exitMap"  aria-label="Close district map">Close &nbsp; M</button></header>
 <div class="atlasbody"><div class="chart">${svg(data)}<div class="legend"><span><b>▲</b> Your position</span><span id="itinerary">Free exploration</span></div></div>
 <div class="index"><select id="caseRoute" aria-label="Preview a case route"><option value="">All locations</option>${cases.map(c=>`<option value="${c.id}">${c.id}　${c.name}</option>`).join('')}</select>
 <div class="entries">${data.places.map((p,i)=>`<button data-place="${p.id}"><i style="background:${routeColors[Number(p.case)-1]||'#173e40'}">${p.id.slice(1)}</i><strong>${p.name}</strong><span>${p.cn}</span></button>`).join('')}</div></div>
 </div></section>`
 let pinning=false
 function travelMode(active){
  pinning=active
  $('#visitMode').setAttribute('aria-pressed',String(!active))
  $('#routeMode').setAttribute('aria-pressed',String(active))
  $('#placeHover').textContent=active?'Pick a walking or cycling destination':'Select a pin to travel'
 }
 $('#visitMode').onclick=()=>travelMode(false)
 $('#routeMode').onclick=()=>travelMode(true)
 const options=$('#caseRoute')
 options.onchange=()=>{
  const r=data.routes[options.value]
  $('#itinerary').textContent=r?Math.round(r.meters)+' m route  ·  '+r.stops.length+' stops':'Free exploration'
  $('#pathGroup').innerHTML=r?r.legs.map((l,i)=>`<polyline points="${points(l.points)}" fill="none" stroke="${routeColors[+options.value-1]}" stroke-width="3" stroke-dasharray="5 2" stroke-linejoin="round"/>`).join(''):''
  for(const node of panel.querySelectorAll('[data-place]')){
   let active=!r||r.stops.includes(node.dataset.place)||r.optional.includes(node.dataset.place)
   node.classList.toggle('dim',!active);if(node.tagName==='BUTTON')node.hidden=!active
  }
 }
 for(const node of panel.querySelectorAll('[data-place]')){
  const p=data.places.find(p=>p.id===node.dataset.place)
  node.onmouseenter=node.onfocus=()=>{
   $('#placeHover').textContent=p.name+'　·　'+Math.round(dist(p))+' m'
   for(const n of panel.querySelectorAll('[data-place]'))n.classList.toggle('hilite',n.dataset.place===p.id)
  }
  node.onclick=e=>closeAndVisit(p,pinning||e.shiftKey)
  if(node.tagName!=='BUTTON')node.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();closeAndVisit(p,pinning||e.shiftKey)}}
 }
 $('#exitMap').onclick=()=>closeAndVisit()
 panel.addEventListener('click',e=>{if(e.target===panel)closeAndVisit()})
 return ()=>{
  let b=lastParked();$('#mapBike').setAttribute('visibility',b?'visible':'hidden')
  if(b)$('#mapBike').setAttribute('transform','translate('+b.x+' '+b.z+')')
  $('#mapUser').setAttribute('transform','translate('+player.x+' '+player.z+') rotate('+(-camera.rotation.y*180/Math.PI)+')')
  travelMode(false)
  options.onchange()
 }
}
