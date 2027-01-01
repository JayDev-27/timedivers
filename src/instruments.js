// All shortcuts are still real buttons. The extra row opens with Q and
// pointer lock is released while it needs the cursor.
const $=s=>document.querySelector(s)
const paths={
 switchKey:'M3 7h17l-4-4m5 14H4l4 4M6 4v3m12 10v3',
 bikeKey:'M5.5 12a4.5 4.5 0 1 0 0 9 4.5 4.5 0 1 0 0-9m13 0a4.5 4.5 0 1 0 0 9 4.5 4.5 0 1 0 0-9M5.5 16.5l4.1-8H16l-4 8H5.5m6.5 0L8 5H6m1 0h3m8.5 11.5L15 4h4v2',
 caseKey:'M2.4 7V5a1 1 0 0 1 1-1H10l2 2h8.5a1 1 0 0 1 1 1v12.5H2.4V7m0 2.5h19m-11 4h4m-2 0V16',
 playerKey:'M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Zm7.5 0a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0',
 mapKey:'M2.5 5.5 9 3l6 2.5L21.5 3v15.5L15 21l-6-2.5L2.5 21zM9 3v15.5m6-13V21M5.6 11h.1m6.3 1h.1m6.3-2h.1',
 lensKey:'M3 6.6h4l1.7-2.8h6.6L17 6.6h4a1.4 1.4 0 0 1 1.4 1.4v11a1.4 1.4 0 0 1-1.4 1.4H3A1.4 1.4 0 0 1 1.6 19V8A1.4 1.4 0 0 1 3 6.6ZM7.6 13a4.4 4.4 0 1 0 8.8 0 4.4 4.4 0 1 0-8.8 0M18.5 9h.5',
 sunKey:'M6.5 12A5.5 5.5 0 1 0 17.5 12 5.5 5.5 0 1 0 6.5 12M1 12h2.3m17.4 0H23M12 1v2.3M12 21v2M4 4l1.9 1.9M4 20l1.9-1.9M20 4l-1.9 1.9M20 20l-1.9-1.9',
 rainKey:'M5 15a3.7 3.7 0 0 1 0-7.4A6.3 6.3 0 0 1 17 7a4.2 4.2 0 1 1 1.5 8.1M9 14l-2 5m6-3-2 6m6-7-2 5',
 albumKey:'m5.4 7.5 16-2.4L23 19l-15.8 2.2zm1.5 10 5-6 4.4 3.4 2.4-2.6 4.1 3.9M3.7 16.8H2V3h15.3v2M17 9.2h.2',
 moreKey:'M5 4h4v4H5zM15 4h4v4h-4zM5 15h4v4H5zM15 15h4v4h-4z',
 capture:'M4 9V5a2 2 0 0 1 2-2h3M15 3h3a2 2 0 0 1 2 2v4M4 15v4a2 2 0 0 0 2 2h3m6 0h3a2 2 0 0 0 2-2v-4M8 12h8m-4-4v8',
 settingsKey:'M3 5h13m3 0h2M3 12h3m3 0h12M3 19h10m3 0h5M16 3v4M9 10v4m4 3v4'
}
export const glyph=id=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.69" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[id]+'"/></svg>'
const periods=['Afternoon','Noon','Dusk','Night','Dawn']
export function controlsHUD({pause,stop}){
 const extra=$('#extra'),more=$('#moreKey'),hint=$('#hint')
 let helpTimer=0
 for(let id in paths){
  const b=$('#'+id),text=b.firstChild
  const tip=()=>b.setAttribute('aria-label',text.nodeValue.trim()+' ('+b.querySelector('kbd').textContent+')')
  tip()
  if(id==='bikeKey'||id==='rainKey'||id==='switchKey')new MutationObserver(tip).observe(text,{characterData:true})
  b.insertAdjacentHTML('beforeend',glyph(id))
 }
 function show(yes){
  extra.hidden=!yes;more.setAttribute('aria-expanded',String(yes))
  document.body.classList.toggle('quick-open',yes)
  if(yes)stop()
 }
 more.onclick=()=>show(extra.hidden)
 $('#settingsKey').onclick=()=>pause.open()
 $('.tools').addEventListener('click',e=>{if(e.target.closest('button')!==more)show(false)})
 document.addEventListener('pointerdown',e=>{
  if(!extra.hidden&&!e.target.closest('.tools'))show(false)
 },true)
 function key(e){
  if(e.code==='KeyQ'){show(extra.hidden);return true}
  if(extra.hidden)return false
  if(e.code==='Escape'){show(false);return true}
  if(['Enter','Space','Tab'].includes(e.code))return true
  show(false);return false
 }
 function changed(period,weather){
  const el=$('#localTime')
  el.textContent=[periods[period],['','Rain','After rain'][weather]].filter(Boolean).join('　·　')
 }
 function remember(){
  clearTimeout(helpTimer)
  hint.classList.remove('used')
  helpTimer=setTimeout(()=>hint.classList.add('used'),9000)
 }
 new MutationObserver(remember).observe(hint,{childList:true})
 let before=false
 new MutationObserver(()=>{
   const now=!document.body.matches('.title-open,.loading,.menu-open')
   if(!before&&now)remember()
   before=now
 }).observe(document.body,{attributes:true,attributeFilter:['class']})
 const title=$('#name')
 new MutationObserver(()=>{
  if(!document.body.classList.contains('reduced'))title.animate([{opacity:.15,transform:'translateX(-.4em)'},{opacity:1,transform:'none'}],{duration:310,easing:'ease-out'})
 }).observe(title,{childList:true})
 return {changed,key,close:()=>show(false)}
}
