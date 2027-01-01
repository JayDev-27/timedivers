import {isReader} from './actor.js'
import {localFile,districtBook} from './library.js'
import {loupe,metadata} from './loupe.js'
import {preparePrint,develop} from './negative.js'
import {postcardDesk,drawCard} from './postcard.js'
// Personal prints stay in IndexedDB on this origin. The case sleeves keep
// their own three-frame limit. A borrowed field plate is always credited.
import {T,scene} from './engine.js'
import {screens} from './addresses.js'
import {sound} from './sound.js'
const $=s=>document.querySelector(s)
const selection=['B000','A015','A077','B025','B082','E012','B167','B190','B203']
const captions=['Shelter at Shapowei','The old shopping walk','Between two shutters','The morning market','A line through the garden','Saturday practice','One more change','Blue hour on the water','Across the lake']
const safe=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function storage(){
 return new Promise((resolve,reject)=>{
   const req=indexedDB.open('egret-cabinet',1)
   req.onupgradeneeded=()=>req.result.createObjectStore('prints',{keyPath:'id'})
   req.onerror=()=>reject(req.error)
   req.onsuccess=()=>resolve(req.result)
 })
}
function db(get,mode='readonly'){
 return storage().then(database=>new Promise((resolve,reject)=>{
  const trans=database.transaction('prints',mode)
  const op=get(trans.objectStore('prints'))
  trans.oncomplete=()=>{database.close();resolve(op.result)}
  trans.onerror=trans.onabort=()=>{database.close();reject(trans.error)}
 }))
}
const printID='egret-hung'
const originals=new Map(),loading=new WeakMap()
function apply(target,p,done){
 let mesh=screens[target]
 if(!mesh)return
 if(target==='stall'||target==='lab'&&!p)mesh.visible=!!p
 loading.set(mesh,p)
 if(!originals.has(mesh))originals.set(mesh,mesh.material)
 if(!p){
  if(mesh.material!==originals.get(mesh)){mesh.material.map?.dispose();mesh.material.dispose()}
  mesh.material=originals.get(mesh)
  return
 }
 let src=new Image()
 src.onload=()=>{
   if(loading.get(mesh)!==p)return
   let cv=document.createElement('canvas')
   const w=target==='cinema'?1920:1080,h=target==='cinema'?850:611
   cv.width=w;cv.height=h
   const ctx=cv.getContext('2d'),scale=Math.min(w/src.width,h/src.height)
   ctx.fillStyle=target==='cinema'?'#100f18':'#e4dbc9';ctx.fillRect(0,0,w,h)
   ctx.drawImage(src,(w-src.width*scale)/2,(h-src.height*scale)/2,src.width*scale,src.height*scale)
   if(target==='stall')drawCard(cv,src,p.preset,p.note?.trim()||p.name)
   if(p.credit){
    ctx.fillStyle='#000a';ctx.fillRect(0,h-38,w,40)
    ctx.fillStyle='#fff';ctx.font='18px sans-serif';ctx.fillText(p.credit,24,h-12,w-48)
   }
   let tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
   if(mesh.material!==originals.get(mesh)){mesh.material.map.dispose();mesh.material.dispose()}
   mesh.material=new T.MeshBasicMaterial({map:tex,color:target==='cinema'?0xfff0df:0xece8df})
   if(target==='lab'){preparePrint(mesh.material);mesh.visible=true}
   done?.()
  }
  src.src=p.src
}
export function cabinet({restored,stop,redraw,toast,project,casePrints,showMount,study}){
 const album=document.createElement('section')
 album.id='album';album.setAttribute('role','dialog');album.setAttribute('aria-modal','true');album.tabIndex=-1;album.hidden=true;album.setAttribute('aria-label','Photographic album')
 document.body.append(album)
 let postmark=0,inscription=''
 let mine=[],places=false,plates=[],pinned={},choice=0,source='mine',intent=null,pending=null
 let ready=Promise.all([
  db(s=>s.getAll()).catch(()=>[]),
  localFile('plates')?fetch(localFile('plates')).then(r=>r.json()).catch(()=>[]):[],restored
 ]).then(([photos,assets])=>{
   mine=photos.sort((a,b)=>b.id-a.id)
   plates=selection.map((id,i)=>{
    let a=Array.isArray(assets)&&assets.find(f=>f.id===id)
    if(!a)return
    return {id,src:a.path,name:captions[i],location:'Field study  /  '+a.id,credit:a.creator+' · '+a.license,link:a.source}
   }).filter(Boolean)
   if(!plates.length){places=true;plates=districtBook()}
   try{let prefs=JSON.parse(localStorage.getItem(printID));if(prefs&&typeof prefs==='object')pinned=prefs}catch{}
   const latest=mine.find(o=>o.id===pinned.stall?.id)
   if(latest)apply('stall',{...latest,...pinned.stall})
   for(let target of ['lounge','cinema','ward','lab']){
    let p=mine.concat(plates,casePrints()).find(x=>x.id===pinned[target])
    if(p)apply(target,p)
   }
 })
 async function receive(src,name,where,lighting,settings){
   await ready
   let p={src,name,settings,id:Date.now(),location:where+'　 /　 '+lighting}
   mine.unshift(p)
   try{await db(s=>s.put(p),'readwrite');toast('Print saved　·　P to open the album',2300)}
   catch{toast('Print added for this session. Use Save JPEG to keep a copy.')}
 }
 const choices=()=>source==='mine'?mine:source==='sleeves'?casePrints():plates
 const get=()=>choices()[choice]
 const remember=()=>{try{localStorage.setItem(printID,JSON.stringify(pinned))}catch{}}
 const toolbar=(tag,name,n)=>'<button data-tab="'+tag+'" aria-pressed="'+(source===tag)+'">'+name+' <small>'+n+'</small></button>'
 function render(){
  const p=get(),n=choices().length
  album.focus({preventScroll:true})
  if(intent==='post')return postcardDesk({
   album,p,number:choice+1,total:n,preset:postmark,note:inscription,
   change:(msg,mark)=>{inscription=msg;postmark=mark},escapeHTML:safe,
   print(mark){
    pinned.stall=mark;remember()
    apply('stall',{...p,...mark})
   },
   done(){close();sound('shutter');toast('Your postcard is on the counter.',2050)}
  })
  album.innerHTML='<article><header><div><small>YUGUANG　/　PHOTO STUDIO</small><h1>'+(intent==='partner'?(isReader()?'Choose a print to read':'Choose a print for Lu Guang'):intent==='lab'?'Develop a print':intent==='ward'?'A view for Room 1':intent==='projector'?'Choose a slide':intent==='book'?(places?'A walk through Egret Ward':'A walk through Xiamen'):intent==='album'?'The studio wall':'Print cabinet')+'</h1></div><button data-do="back">Close　P</button></header><nav>'+
  toolbar('mine','Your prints',mine.length)+toolbar('sleeves','Case prints',casePrints().length)+toolbar('plates','Field book',plates.length)+'</nav>'+
  (!p?'<div class="noplate"><h2>No prints in this sleeve</h2><p>'+(source==='mine'?'In free roam, press C and then Space. The original resolution is kept here. Select Save JPEG for a copy.':'Photographs from each investigation appear here when exposed.')+'</p><button data-tab="plates">Browse the field book</button></div>':
   '<figure class="negative"><div class="carrier"><img src="'+safe(p.src)+'" alt="'+safe(p.name)+'" draggable="false"></div>'+(n>1?'<div class="arrows"><button data-do="left" aria-label="Previous photograph">‹</button><button data-do="right" aria-label="Next photograph">›</button></div>':'')+'<button data-do="enlarge" class="enlarge">Enlarge　Z</button></figure><section><div><small>'+String(choice+1).padStart(2,'0')+' / '+n+'　　 '+safe(p.location)+'</small><h2>'+safe(p.name)+'</h2>'+
   metadata(p.settings)+
   (p.credit?'<a target="_blank" rel="noopener" href="'+safe(p.link)+'">'+safe(p.credit)+'　↗</a>':'')+
   '</div><footer>'+(source!=='plates'?'<a href="'+safe(p.src)+'" download="Egret-'+p.id+'.jpg">Save JPEG</a>':'')+(source==='mine'?'<button data-do="remove">'+(pending===p.id?'Remove this print?':'Remove')+'</button>':'')+
   (intent==='partner'?'<button data-do="partner" class="primary">'+(isReader()?'Read this print':'Hand it to Lu Guang')+'</button>':intent==='lab'?'<button data-do="lab" class="primary">Develop this photograph</button>':intent==='ward'?'<button data-do="ward" class="primary">Leave by the bed</button>':'<button data-do="lounge" class="primary">Hang in studio</button><button data-do="cinema" class="primary">Project at cinema</button>')+'</footer></section>')+'</article>'
  if(p)loupe(album)
  sound('page')
 }
 function close(){album.hidden=true;album.innerHTML='';document.body.classList.remove('album-open');stop();redraw()}
 async function open(id){
  await ready;stop();intent=id;choice=0;pending=null
  postmark=0;inscription=''
  source=id==='post'?'mine':id==='book'?'plates':mine.length?'mine':casePrints().length?'sleeves':id?'plates':'mine'
  document.body.classList.add('album-open')
  album.hidden=false;render()
 }
 async function dispatch(action){
   let p=get()
   if(action==='enlarge')return album.querySelector('.negative')?.enlarge()
   if(action==='back')return close()
   if(!p)return
   if(action==='remove'&&source==='mine'){
    if(pending!==p.id){pending=p.id;return render()}
    try{await db(s=>s.delete(p.id),'readwrite')}catch{}
    for(let target of ['lounge','cinema','ward','lab'])if(pinned[target]===p.id){delete pinned[target];apply(target,null)}
    if(pinned.stall?.id===p.id){delete pinned.stall;apply('stall',null)}
    remember();mine.splice(choice,1);choice=Math.max(0,choice-1)
   }
   if(action==='left'||action==='right')choice=(choice+(action==='left'?-1:1)+choices().length)%choices().length
   if(action==='partner'&&intent==='partner'){close();study(p);return}
   if(action==='lab'&&intent==='lab'){
    pinned.lab=p.id;remember();sound('page')
    apply('lab',p,()=>{if(!album.hidden&&intent==='lab'){close();develop(toast)}})
    return
   }
   if(action==='lounge'||action==='cinema'||action==='ward'&&intent==='ward'){
    pinned[action]=p.id;remember();apply(action,p)
    close();sound('shutter')
    if(action==='ward'){
     const harbour=['B000','B190','E012','B203'].includes(p.id)||/sea walk|pier|harbou?r|launch|reed tea|west ferry|jetty|marina|quay|海|港|码头|滨海|渡/i.test(p.name+' '+p.location)
     toast(harbour?'The visitor smiles. “He knows this stretch of water.”':'Your photograph is in the brass frame.',3240)
     return
    }
    if(action==='cinema')project()
    else showMount()
    toast(action==='cinema'?'Tide Cinema　·　Your screening':'Your print is on the studio wall.',2350)
    return
   }
   pending=null;render()
 }
 album.onclick=e=>{
  let t=e.target.closest('[data-tab]'),b=e.target.closest('button[data-do]')
  if(b)dispatch(b.dataset.do)
  else if(t){source=t.dataset.tab;choice=0;pending=null;render()}
  else if(e.target===album)close()
 }
 function key(e){
   if(album.hidden)return false
   if(e.target?.tagName==='INPUT'&&e.code!=='Escape')return true
   if(e.code==='KeyZ'||e.code==='Escape'&&album.querySelector('.magnified')){e.preventDefault();dispatch('enlarge');return true}
   if(e.code==='Escape'||e.code==='KeyP')close()
   if(e.code==='ArrowRight')dispatch('right')
   if(e.code==='ArrowLeft')dispatch('left')
   return true
 }
 return {open,close,receive,key,get active(){return !album.hidden},get count(){return mine.length}}
}
