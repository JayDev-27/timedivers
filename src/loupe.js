// Use the dimensions of the visible photograph (letterboxing excluded),
// then keep the point under the mouse still as the scale changes.
export function loupe(album){
 const figure=album.querySelector('figure.negative')
 const pane=figure.querySelector('.carrier'),img=pane.querySelector('img')
 const label=figure.querySelector('.enlarge')
 let z=1,x=0,y=0,drag=null
 const clamp=(a,b)=>Math.max(-b,Math.min(b,a))
 function scale(next,px=0,py=0){
  const r=pane.getBoundingClientRect()
  const w=img.naturalWidth||1,h=img.naturalHeight||1,s=Math.min(r.width/w,r.height/h)*next
  x=clamp(px+(x-px)*next/z,Math.max(0,(w*s-r.width)*.5))
  y=clamp(py+(y-py)*next/z,Math.max(0,(h*s-r.height)*.5))
  z=next
  img.style.transform='translate('+x+'px,'+y+'px) scale('+z+')'
  label.textContent=(next>1?'Fit　'+Math.round(next*100)+'%':'Enlarge')+'　Z'
  figure.classList.toggle('magnified',next>1)
 }
 function centre(e){
   const r=pane.getBoundingClientRect()
   return [e.clientX-r.left-r.width*.5,e.clientY-r.top-r.height*.5]
 }
 figure.enlarge=()=>scale(z>1?1:2)
 pane.addEventListener('wheel',e=>{
  e.preventDefault();scale(Math.min(5,Math.max(1,z*Math.exp(-e.deltaY*.00193))),...centre(e))
 },{passive:false})
 pane.onpointerdown=e=>{
  if(e.button!==0)return
  drag={id:e.pointerId,xStart:x,yStart:y,px:e.clientX,py:e.clientY,moved:false}
  pane.setPointerCapture(e.pointerId)
 }
 pane.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const dx=e.clientX-drag.px,dy=e.clientY-drag.py
  if(Math.abs(dx)+Math.abs(dy)>4)drag.moved=true
  if(z>1){x=drag.xStart+dx;y=drag.yStart+dy;scale(z)}
 }
 pane.onpointerup=e=>{
  if(!drag||drag.id!==e.pointerId)return
  if(!drag.moved)scale(z>1?1:2,...centre(e))
  else if(z===1&&Math.abs(e.clientX-drag.px)>49)figure.querySelector('[data-do='+(e.clientX<drag.px?'right':'left')+']')?.click()
  drag=null
 }
 pane.onlostpointercapture=pane.onpointercancel=()=>{drag=null}
}
export function metadata(s){
 if(!s||![s.mm,s.fstop,s.ev,s.distance].every(Number.isFinite))return ''
 const sign=s.ev>0?'+':''
 return '<div class="metered">'+Math.round(s.mm)+' mm　 ƒ/'+s.fstop.toFixed(1)+'　 '+sign+s.ev.toFixed(1)+' EV　 '+(s.lock?'MF':'AF')+'  '+(s.distance>=108?'∞':s.distance.toFixed(1)+' m')+'</div>'
}

