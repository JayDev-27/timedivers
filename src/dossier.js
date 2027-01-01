import {count} from './investigation.js'
import {scenarios} from './scenarios.js'

const still=id=>'assets/interface/stills/'+id+'.jpg'
const view=(f,i=0)=>'assets/interface/angles/'+f.views[i].id+'.jpg'
const labels=['01','02','03']
export const endingName=rank=>({saved:'Prevented',partial:'A different cost',unchanged:'Unchanged'}[rank])
export const btn=(action,label,c='')=>'<button class="'+c+'" data-do="'+action+'">'+label+'</button>'
export const closeIcon='<button type="button" data-do="close" aria-label="Close case file" title="Close" class="jclose"><svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 4l14 14M4 18L18 4"/></svg></button>'
export const chevron='<svg class="goArrow" viewBox="0 0 24 14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M.5 7h21M16 1l6 6-6 6"/></svg>'
export function strip(state,story){
 const n=state.links.length
 return '<div class="filmstrip">'+story.frames.map((f,i)=>{
   const p=state.photos[f.id],done=i<n,active=i===n
   const status=done?f.answer:p?(active?'Ready to enter':'Exposed'):'Find subject'
   return btn('frame '+i,'<div class="photocell"><img alt="" src="'+(p?.image||view(f))+'"><b>'+labels[i]+'</b><i>'+status+'</i></div><small>'+f.label+'</small><strong>'+f.caption+'</strong>',[done?'finished':'',active?'pending':'',p?'taken':'unseen'].join(' '))
 }).join('')+'</div>'
}
export function shelves(cases,states,current){
 return '<div class="chapterlist">'+cases.map((c,i)=>{
  const s=states[i],active=c===current&&!s.ending
  const status=s.ending?endingName(s.ending):count(s)?count(s)+' / 3 prints':active?'In progress':''
  return btn('brief '+i,'<img src="'+still(c.id)+'" alt=""><div class="frameId"><b>'+c.id+'</b><span lang="zh">'+c.cn+'</span><time>'+c.present+'</time></div>'+
    '<div class="storyName"><strong>'+c.name+'</strong><span>'+c.subtitle+'</span></div>'+
    '<div class="fileMark">'+(status?'<em>'+status+'</em>':'')+chevron+'</div>',s.ending?'complete':active?'active':'')
 }).join('')+'</div>'
}
export function cover(c,i,at){
 return '<div class="briefing"><section class="caseStill"><img src="'+still(c.id)+'" alt=""><div><h3>'+scenarios[i].client+'　 /　'+c.present+'</h3><blockquote>'+c.line+'</blockquote></div></section>'+
  '<section class="request"><p>'+c.client+'</p><h3>Question</h3><p class="question">'+c.question+'</p>'+
  '<div class="caseRoute">'+c.frames.map((f,j)=>'<span><b>'+labels[j]+'</b>'+at(f.at).name+'</span>').join('')+'</div>'+
  '<p class="note">One photo at each stop, in any order. Read the three prints with Lu Guang. Only the last dive lets you intervene.</p></section></div>'
}
export function choice(f,i,site,config){
 const directions=config.lift?'Take the lift to '+config.level+' or choose a view below.':'Select a preview to go straight to that view.'
 return '<p class="where"><b>'+site+'</b><span>'+directions+'</span></p><div class="pair">'+f.views.map((v,j)=>btn('aim '+i+' '+j,
   '<div class="compose"><img alt="" src="'+view(f,j)+'"><small>View '+(j?'B':'A')+'</small><i></i></div><div class="angleTitle">'+
   '<strong>'+v.subject+chevron+'</strong><span>'+v.compose+'</span></div>')).join('')+
   '</div><p class="note controls"><kbd>C</kbd> Camera <i></i> <kbd>Space</kbd> Shutter <i></i> A missed shot costs no film.</p>'
}
export function study(f,photo,at,location,time){
  return '<figure class="print"><img src="'+photo.image+'" alt="Your photograph of '+f.caption+'"><figcaption><b>'+f.views[at].subject+'</b><span>'+time+'</span></figcaption><small>'+location+'</small></figure>'
}
export const layout=(k,sub,title,body,foot,wide)=>{
 const header='<div class="jtop"><span>'+sub+'</span>'+closeIcon+'</div><h1 id="fileTitle">'+title+'</h1>'
 const inside='<div class="content">'+body+'</div>'+(foot?'<footer>'+foot+'</footer>':'')
 if(k==='witness')return '<article>'+header+inside+'</article>'
 return '<article class="'+(wide?'wide':'')+'"><header>'+header+'</header>'+inside+'</article>'
}
export function pageKeys(file,e){
 const list=Array.from(file.querySelectorAll('button:not([disabled])')).filter(b=>b.offsetWidth&&b.offsetHeight)
 if(!list.length)return
 const i=list.indexOf(document.activeElement),key=e.key
 const arrows=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown']
 const target=list[i]
 if(e.defaultPrevented||(!arrows.includes(key)&&key!=='Tab'&&key!=='Enter'))return
 if(key==='Enter'&&target)return
 e.preventDefault()
 let dest=target
 if(key==='Tab'){
   dest=list[i<0?(e.shiftKey?list.length-1:0):(i+list.length+(e.shiftKey?-1:1))%list.length]
 }else if(!target){
   dest=file.querySelector('button.prime,.chapterlist button.active,.chapterlist button:not(.complete),.chapterlist button,.times button,.pair button,.alternatives button')||list.find(q=>!q.classList.contains('jclose'))||list[0]
 }else{
   const vertical=key==='ArrowUp'||key==='ArrowDown',sign=key==='ArrowLeft'||key==='ArrowUp'?-1:1
   const xy=b=>{const r=b.getBoundingClientRect();return vertical?[r.top+r.height/2,r.left+r.width/2]:[r.left+r.width/2,r.top+r.height/2]}
   const [axis,cross]=xy(target)
   let best=Infinity
   for(const b of list){
     const [a,c]=xy(b),dist=(a-axis)*sign
     if(dist<5)continue
     const score=Math.hypot(dist,2.38*(c-cross))+Math.abs(c-cross)
     if(score<best){best=score;dest=b}
   }
 }
 dest?.focus({preventScroll:true});dest?.scrollIntoView({block:'nearest',inline:'nearest'})
}

