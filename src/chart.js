// The SVG uses the simulation's X and Z directly. Scale is a function of
// viewBox, so entrances never detach from streets when zooming or panning.
import {clamp} from './engine.js'
export const dots=arr=>arr.map(p=>p[0]+','+p.at(-1)).join(' ')
const rect=(r,cls)=>'<rect class="'+cls+'" x="'+r[0]+'" y="'+r[1]+'" width="'+r[2]+'" height="'+r[3]+'" rx=".66"/>'
import {pins} from './pins.js'
export {pins}
const text=(x,z,name,cls='')=>'<text x="'+x+'" y="'+z+'" class="'+cls+'">'+name+'</text>'
export function chart(d){
 const streets=type=>d.streets.map(s=>'<polyline points="'+dots(s.line)+'" class="road '+type+' '+s.kind+'" stroke-width="'+(s.width+(type==='edge'?.66:-1.06))+'"/>').join('')
 const parcels=(width,depth)=>d.massing.map(r=>rect([r[0]+width,r[1]+depth,r[2],r[3]],width?'side':'parcel')).join('')
 return `<svg viewBox="-293 -234 619 458" id="wardmap" tabindex="0" role="group" aria-label="Egret Ward map. Scroll to zoom. Drag to pan.">
 <defs>
  <linearGradient id="tideland" x1="0" x2=".7" y1="1" y2=".2"><stop stop-color="#294952"/><stop offset="1" stop-color="#263d4b"/></linearGradient>
  <pattern id="depthLines" width="15" height="10" patternUnits="userSpaceOnUse"><path d="M0,5 Q3.7,2.4 7.5,5 T15,5" fill="none" stroke="#89c6cf" stroke-width=".5" opacity=".13"/></pattern>
  <pattern id="meridians" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 15V17h32V15M15 0H17V32H15" fill="none" stroke="#adf3e0" stroke-width=".18" opacity=".19"/></pattern>
  <pattern id="walk" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path stroke="#9bdec6" stroke-width="1.7" d="M0 0V4"/></pattern>
 </defs>
 <rect x="-940" y="-740" width="1900" height="1580" fill="#112938"/>
 <rect x="-940" y="-740" width="1900" height="1580" fill="url(#depthLines)"/>
 <polygon points="${dots(d.soil)}" fill="#162d38" stroke="#8fbfc2" stroke-width="8" stroke-opacity=".14" stroke-linejoin="round"/>
 <polygon points="${dots(d.soil)}" fill="url(#tideland)" stroke="#649098" stroke-width="1.5"/>
 <polygon points="${dots(d.soil)}" fill="url(#meridians)"/>
 ${d.parks.map(r=>rect(r,'gardens')).join('')}
 ${parcels(1.02,2.167)}${parcels(0,0)}
 ${streets('edge')}${streets('bed')}
 ${d.places.map(p=>rect(p.rect,'place')).join('')}
 <g class="maptext">
 ${text(-179,-151,'BELL HILL')}${text(108,-158,'NORTH RIDGE')}${text(208,-52,'RAIL YARD')}
 ${text(-210,92,'Net Basin','bay')}${text(32,207,'Luchao Harbor','bay')}
 ${text(-68,-15,'SALT ST.','roadLabel')}${text(66,49,'NORTH QUAY','roadLabel')}${text(173,-107,'CLOCK RD.','roadLabel')}
 </g>
 <g id="pathGroup"></g><g id="goalLine"></g>
 ${d.places.map(p=>{
   let [x,z,u,v]=pins(p)
   return `<g data-place="${p.id}" class="pin" tabindex="-1" role="button" aria-label="${p.name}" transform="translate(${x} ${z})">
   <path d="M0 0L${-u} ${-v}" stroke="#e7ce9b" stroke-width=".76"/>
   <circle r="10.55" class="pinBack"/><circle class="halo" r="13.42"/><text y="3.29">${p.id.slice(1)}</text>
   </g>`
 }).join('')}
 <g id="mapBike" pointer-events="none"><circle r="8" fill="#315d73" stroke="#f9e4bd" stroke-width=".8"/><g stroke="#fff3ca" fill="none" stroke-width=".98"><circle cx="-3.8" cy="1.5" r="2.6"/><circle cx="3.8" cy="1.5" r="2.6"/><path d="M-3.8 1.5L-1.7 -2L0 1.5L2.7 -2H-1.7L-2.3 -3.1H-3.2M3.8 1.5L2 -4H3.3"/></g></g>
 <g id="mapUser" pointer-events="none"><circle r="10.5" fill="#53ddd8" opacity=".27"/><path d="M0 -9l5 15 -5 -3 -5 3Z" fill="#afffeb" stroke="#0d2436" stroke-width="1.3"/></g>
 </svg>`
}
export function navigation(svg,scaleLabel,base={x:16,y:-5,w:619,h:458}){
 let x=base.x,y=base.y,k=1,grab=null,swipe=false
 function refresh(){
   const w=base.w/k,h=base.h/k
   x=clamp(x,base.x+(w-base.w)*.5,base.x-(w-base.w)*.5)
   y=clamp(y,base.y+(h-base.h)*.5,base.y-(h-base.h)*.5)
   svg.setAttribute('viewBox',[x-.5*w,y-.5*h,w,h].join(' '))
   const m=base.site?[.25,.5,1,2,5,10,20].filter(n=>n<=Math.max(w,h)*.151).at(-1)||.1:k>2.5?10:25
   scaleLabel.style.width=m*Math.min(svg.clientWidth/w,svg.clientHeight/h)+'px'
   scaleLabel.textContent=m+' m'
   svg.dataset.detail=k>1.4?'fine':'whole'
 }
 function zoom(delta,u=x,v=y){
   const next=clamp(k*delta,1,4.6)
   x=u+(x-u)*k/next;y=v+(y-v)*k/next;k=next;refresh()
 }
 function home(){x=base.x;y=base.y;k=1;refresh()}
 function locate(a,b,scale){x=a;y=b;if(scale)k=scale;refresh()}
 const point=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
 svg.addEventListener('wheel',e=>{
   if(e.ctrlKey||e.metaKey)return
   e.preventDefault()
   const hit=point(e)
   zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-320,320)*.00268),hit.x,hit.y)
 },{passive:false})
 svg.addEventListener('pointerdown',e=>{
   if(e.button!==0||!e.isPrimary)return
   swipe=false
   const m=svg.getScreenCTM()
   grab={id:e.pointerId,x,y,u:e.clientX,v:e.clientY,scale:m.a}
 })
 svg.addEventListener('pointermove',e=>{
   if(!grab||e.pointerId!==grab.id)return
   const u=e.clientX-grab.u,v=e.clientY-grab.v
   if(Math.hypot(u,v)<5&&!swipe)return
   swipe=true;svg.setPointerCapture(e.pointerId)
   x=grab.x-u/grab.scale;y=grab.y-v/grab.scale;refresh()
 })
 svg.onpointercancel=svg.onpointerleave=svg.onpointerup=()=>grab=null
 svg.addEventListener('click',e=>{if(swipe){e.stopPropagation();swipe=false}},true)
 function key(e){
   const dx=Number(e.code==='ArrowRight')-Number(e.code==='ArrowLeft')
   const dy=Number(e.code==='ArrowDown')-Number(e.code==='ArrowUp')
   if(e.code==='Equal'||e.code==='NumpadAdd')zoom(1.5)
   else if(e.code==='Minus'||e.code==='NumpadSubtract')zoom(1/1.5)
   else if(e.code==='Digit0')home()
   else if(e.target===svg&&(dx||dy)){locate(x+dx*base.w*.072/k,y+dy*base.h*.084/k)}
   else return false
   e.preventDefault();return true
 }
 return {zoom,home,locate,key,refresh,get scale(){return k}}
}
