// No network fetches. Paths are relative to the project, even under file://.
;(()=>{
const $=id=>document.getElementById(id)
function el(tag,text='',cls=''){
 const n=document.createElement(tag)
 if(cls)n.className=cls
 if(text)n.textContent=text
 return n
}
function link(text,url,cls=''){
 const a=el('a',text,cls)
 a.href=url
 return a
}
const places=window.guide.locations,photos=window.studyLibrary||[],extra=window.studyComparisons||[]
const screens=places.map(p=>({id:p.id,title:p.name,path:'assets/interface/ward/'+p.id+'.jpg',width:588,height:343,group:'Game',area:'in-game views',place:p.id,description:p.direction,note:p.lighting,creator:'Timedivers · WebGL capture',license:'See the game credits before publishing.'}))
const groups={All:photos.length?'All studies':'All locations',Supplied:'Supplied',Study:'Published studies',Field:'Field photography',Concept:'Archived concepts',Game:'In-game views'}
const url=path=>'../../'+path.split('/').map(encodeURIComponent).join('/')
const full=photos.concat(screens),byId=new Map(full.concat(extra).map(r=>[r.id,r])),site=new Map(places.map(p=>[p.id,p]))
const associated=new Map()
for(const p of places){
 for(const id of p.references.concat(p.id)){
  if(!associated.has(id))associated.set(id,[])
  associated.get(id).push(p)
 }
}
const linked=r=>associated.get(r.id)||[]
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
for(const r of full)r.words=fold([r.id,r.title,r.area,r.group,r.creator,r.category,r.description,r.feature,r.note,...linked(r).flatMap(p=>[p.id,p.name,p.cn,p.zone])].join(' '))
// Start on the physical locations, then move into episode continuity.
const front='S018 S019 J001 S023 S031 S028 S029 S040 S032 S073 J009 S059 S064 S074 S062 S060 S063 S052 S051 S049 S024 S026 S042 J005 J003 J007 J110 X407 V504 V108 J049 S020 S021 S022 XC05 XF04'.split(' ')
const priority=new Map(front.map((id,i)=>[id,i]))
const size=36,hasLibrary=photos.length>0
const wanted=new URLSearchParams(location.hash.slice(1)||location.search)
const get=k=>wanted.get(k)||''
let place=site.get(get('place')),group=Object.hasOwn(groups,get('group'))?get('group'):'All'
if(!hasLibrary)group='All'
let page=Number.parseInt(get('page'),10)||1,rows=[],current=-1,comparison=''
const gallery=$('gallery'),viewer=$('viewer'),find=$('find'),order=$('order'),shelf=$('shelf'),select=$('locations')
function options(select,items,value){
 select.replaceChildren(...items.map(([text,id])=>new Option(text,id)))
 if(items.some(pair=>pair[1]===value))select.value=value
}
function save(){
 const hash=new URLSearchParams()
 if(place)hash.set('place',place.id)
 if(group!=='All')hash.set('group',group)
 if(find.value)hash.set('q',find.value)
 if(order.value!=='curated')hash.set('sort',order.value)
 if(shelf.value)hash.set('shelf',shelf.value)
 if(page>1)hash.set('page',page)
 if(viewer.open&&rows[current]){
  hash.set('id',rows[current].id)
  if(comparison)hash.set('with',comparison)
 }
 // Only update the fragment. Changing a query on file:// needs a reload.
 history.replaceState(null,'','#'+(hash.toString()||'all'))
}
function button(text,fn,cls=''){
 const b=el('button',text,cls)
 b.type='button'
 b.onclick=fn
 return b
}
function img(r,small=false){
 const image=el('img')
 image.alt=r.title
 image.decoding='async'
 image.loading=small?'lazy':'eager'
 image.src=url(r.path)
 image.onerror=()=>{image.alt='File unavailable · '+r.id;image.classList.add('missing')}
 return image
}
const filters=[]
for(const [id,name] of Object.entries(groups)){
 if(!hasLibrary&&id!=='All')continue
 const b=button(name,()=>{
  group=id
  shelf.value=''
  draw()
 })
 const n=el('span')
 b.append(n)
 filters.push({id,b,n})
 $('groups').append(b)
}
function choose(p){
 if(viewer.open){current=-1;viewer.close()}
 place=p
 select.value=p?.id||''
 group='All'
 shelf.value=''
 find.value=''
 draw()
 $('head').scrollIntoView()
}
function draw(reset=true){
 if(reset)page=1
 const terms=fold(find.value.trim()).split(/\s+/).filter(Boolean)
 const allowed=place?new Set([...place.references,place.id]):null
 const list=full.filter(r=>(!allowed||allowed.has(r.id))&&terms.every(t=>r.words.includes(t)))
 const inGroup=(r,id)=>id==='All'?(hasLibrary?r.group!=='Game':true):r.group===id
 for(const {id,b,n} of filters){
  n.textContent=list.filter(r=>inGroup(r,id)).length
  b.setAttribute('aria-pressed',String(group===id))
 }
 rows=list.filter(r=>inGroup(r,group))
 const areas=[...new Set(rows.map(r=>r.area))].sort()
 options(shelf,[['All folders',''],...areas.map(a=>[a.charAt(0).toUpperCase()+a.slice(1),a])],shelf.value)
 if(shelf.value)rows=rows.filter(r=>r.area===shelf.value)
 if(order.value==='az')rows.sort((a,b)=>a.id.localeCompare(b.id))
 else if(order.value==='pixels')rows.sort((a,b)=>b.width*b.height-a.width*a.height)
 else if(order.value==='linked')rows.sort((a,b)=>linked(b).length-linked(a).length)
 else if(place&&group!=='Game')rows.sort((a,b)=>place.references.indexOf(a.id)-place.references.indexOf(b.id))
 else if(!place)rows.sort((a,b)=>(priority.get(a.id)??100)-(priority.get(b.id)??100))
 $('sect').textContent=place?[place.id,place.zone].join('   /   '):'Egret Ward   /   Timedivers'
 document.querySelector('h1').textContent=place?place.name:hasLibrary?'Reference atlas':'Location captures'
 $('match').hidden=$('plan').hidden=!place
 if(place){
  $('match').href='../index.html#'+place.id
  $('placeImage').src=url(byId.get(place.id).path)
  $('placeName').textContent='View location guide ↗'
  $('plan').href='../maps/'+place.id+'.svg'
 }
 $('notes').textContent=place?place.direction:hasLibrary?'Choose a location to see its framing, material and lighting studies.':'Local study files are optional. These views come from the game.'
 const pages=Math.ceil(rows.length/size)||1
 page=Math.max(1,Math.min(pages,page))
 const start=(page-1)*size
 const subset=rows.slice(start,start+size)
 $('total').textContent=rows.length?(start+1)+'–'+(start+subset.length)+' of '+rows.length+'   ·   '+groups[group]:'No matching studies'
 gallery.replaceChildren()
 if(!rows.length){
  const tip=el('section','','empty')
  tip.append(el('h2','No photographs in view'),el('p','Try a different collection, subject or location.'),button('Show everything',resetAll))
  gallery.append(tip)
 }
 subset.forEach((r,i)=>{
  const tile=button('',()=>openAt(start+i),'tile')
  const mat=el('span','','mat')
  mat.append(img(r,true),el('b',r.id))
  const caption=el('span','','caption')
  caption.append(el('strong',r.title),el('span',(r.category||r.area)+'  ·  '+r.width+' × '+r.height))
  tile.append(mat,caption)
  tile.title=r.title+(r.note?'\n'+r.note:'')
  gallery.append(tile)
 })
 $('prev').disabled=page<=1
 $('next').disabled=page>=pages
 $('page').textContent=page+' / '+pages
 save()
}
function resetAll(){order.value='curated';choose(undefined)}
function showPage(n){page=n;draw(false);$('head').scrollIntoView()}
function photograph(r){
 const f=el('figure')
 const a=link('',url(r.path))
 a.target='_blank';a.rel='noopener'
 a.title='Open at full resolution'
 a.append(img(r))
 f.append(a,el('figcaption',r.id+'   /   '+r.title))
 return f
}
function defaultMatch(r){
 if(extra.length&&(!place||place.id==='L01')){
  const suggestion={
   XC05:'lounge',J001:'lounge',J002:'night',J003:'reception',S094:'lu-print',
   S102:'qiao',S086:'team',S019:'reception',S020:'lounge',S021:'night'
  }[r.id]
  if(suggestion&&byId.has('webgl-'+suggestion))return 'webgl-'+suggestion
 }
 return place?.id||linked(r)[0]?.id||'L01'
}
function openAt(index,withId=comparison){
 if(!rows.length)return
 current=(index+rows.length)%rows.length
 const r=rows[current]
 comparison=withId!==r.id&&byId.has(withId)?withId:''
 const pics=$('images')
 pics.replaceChildren(photograph(r))
 if(comparison)pics.append(photograph(byId.get(comparison)))
 pics.classList.toggle('pair',!!comparison)
 const panel=$('detail')
 panel.replaceChildren()
 panel.scrollTop=0
 const dimensions=r.width+' × '+r.height
 panel.append(el('div',r.id+'   /   '+r.group,'eyebrow'),el('h2',r.title),el('small',dimensions+(r.bytes?'  ·  '+(r.bytes/1048576).toFixed(2)+' MB':'')+'  ·  '+r.area))
 for(const field of ['description','note'])if(r[field])panel.append(el('p',r[field]))
 const pair=el('label','Compare with','pair-label')
 const pick=el('select')
 pick.setAttribute('aria-label','Comparison image')
 pick.append(new Option('Single image',''))
 const grouped=[['Game captures',screens.concat(extra)],['Local studies',photos]]
 for(const [title,choices] of grouped){
  if(!choices.length)continue
  const g=el('optgroup')
  g.label=title
  for(const other of choices)if(other!==r)g.append(new Option(other.id+'  ·  '+other.title,other.id))
  pick.append(g)
 }
 pick.value=comparison
 pick.onchange=()=>{openAt(current,pick.value);$('detail').querySelector('select').focus()}
 pair.append(pick)
 panel.append(pair)
 if(linked(r).length){
  const tags=el('div','','tags')
  for(const l of linked(r))tags.append(button(l.id+' · '+l.name,()=>choose(l)))
  panel.append(el('div','Used for','eyebrow'),tags)
 }
 const credit=el('section','','credit')
 credit.append(el('div','Credit and usage','eyebrow'),el('p',r.creator),el('p',r.license))
 for(const [name,src] of [['Source',r.source],['License',r.terms],['Open original',url(r.path)]]){
  if(!src||!(src.startsWith('../../')||/^https?:\/\//i.test(src)))continue
  const a=link(name+' ↗',src)
  a.target='_blank';a.rel='noopener noreferrer'
  credit.append(a)
 }
 if(r.sha256){
  const more=el('details')
  more.append(el('summary','Local file and SHA-256'),el('code',r.path),el('code',r.sha256))
  credit.append(more)
 }
 panel.append(credit)
 $('number').textContent=(current+1)+' / '+rows.length
 $('back').disabled=$('forward').disabled=rows.length<2
 $('compare').hidden=false
 $('compare').textContent=comparison?'Single image':'Compare with game'
 $('compare').onclick=()=>openAt(current,comparison?'':r.group==='Game'?(r.id==='L01'?'L02':'L01'):defaultMatch(r))
 if(!viewer.open)viewer.showModal()
 save()
}
$('back').onclick=()=>openAt(current-1)
$('forward').onclick=()=>openAt(current+1)
$('prev').onclick=()=>showPage(page-1)
$('next').onclick=()=>showPage(page+1)
$('reset').onclick=resetAll
viewer.addEventListener('close',()=>{
 if(viewer.open)return
 const i=current
 comparison=''
 current=-1
 if(i<0||!rows.length){save();return}
 const n=Math.floor(i/size)+1
 if(n!==page)showPage(n)
 const card=gallery.children[i%size]
 if(card){card.focus({preventScroll:true});card.scrollIntoView({block:'nearest'})}
 save()
})
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||['INPUT','SELECT'].includes(e.target.tagName))return
 if(viewer.open){
  if(e.key==='ArrowRight')openAt(current+1)
  else if(e.key==='ArrowLeft')openAt(current-1)
  else if(e.key.toLowerCase()==='c')$('compare').click()
  else return
 }else if(e.key==='/'){find.focus();find.select()}
 else return
 e.preventDefault()
})
options(select,[['Across the ward',''],...places.map(p=>[p.id+'  ·  '+p.name,p.id])],place?.id)
select.onchange=()=>choose(site.get(select.value))
shelf.onchange=order.onchange=()=>draw()
find.oninput=()=>draw()
find.value=get('q')
if([...order.options].some(o=>o.value===get('sort')))order.value=get('sort')
const id=get('id')
if(site.has(id)&&hasLibrary)group='Game'
if(id&&byId.has(id)&&place&&!linked(byId.get(id)).includes(place)){place=undefined;select.value=''}
draw(false)
if(get('shelf')&&[...shelf.options].some(o=>o.value===get('shelf'))){shelf.value=get('shelf');draw(false)}
if(id&&rows.some(r=>r.id===id))openAt(rows.findIndex(r=>r.id===id),get('with')==='game'?defaultMatch(byId.get(id)):get('with'))
})()
