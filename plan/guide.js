// Read the same design records as the game, without a web server or a build step.
;(()=>{
const {locations:places,cases,production,total,cueSheet,evidence,reconstructions}=window.guide
const {chapters,sources}=production
const $=id=>document.getElementById(id)
const page=$('page'),here=new Map(places.map(p=>[p.id,p]))
const play=location.protocol==='file:'?'http://127.0.0.1:5173/':new URL('../',location).href
document.querySelector('.play').href=play
const img='../assets/interface/',plate=id=>img+'ward/'+id+'.jpg',still=id=>img+'stills/'+id+'.jpg'
const stageLabels=['Request','Fieldwork','Time analysis','First dive','Second dive','Third dive','Return']
const label={saved:'Prevented',partial:'Partly changed',unchanged:'Unchanged'}
const str=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pad=i=>String(i).padStart(2,'0')
const make=(list,fn)=>list.map(fn).join('')
const dot='　/　'
const tag=t=>'<div class="eyebrow">'+t+'</div>'
const a=(url,text,cls='',newTab=false)=>'<a class="'+cls+'" href="'+str(url)+'"'+(newTab?' target="_blank" rel="noopener"':'')+'>'+text+'</a>'
const openGame=(options,text)=>a(play+'?'+options,text+'　↗','cta',true)
const action=(url,text)=>a(url,text+'　→','cta')
const locationNav=id=>a('#'+id,here.get(id).name,'place')
const across=(url,text)=>a('#'+url,'←　'+text,'back')
const pic=(url,alt,cls='',priority='lazy')=>'<img class="'+cls+'" loading="'+priority+'" src="'+str(url)+'" alt="'+str(alt)+'">'
const h=(title,text='')=>'<div class="heading"><h2>'+title+'</h2>'+(text?'<p>'+text+'</p>':'')+'</div>'
const section=(title,body,klass='')=>'<section class="block '+klass+'">'+title+body+'</section>'
const pair=(title,text)=>'<div class="pair"><h3>'+title+'</h3><p>'+str(text)+'</p></div>'
const line=(voice,text)=>'<div class="line"><strong>'+str(voice)+'</strong><p>'+str(text)+'</p></div>'
const navTail=(prev,next)=>'<nav class="tail">'+a('#'+prev[0],'←　'+str(prev[1]))+a('#'+next[0],str(next[1])+'　→')+'</nav>'
const opening=(k,title,text,links='')=>'<div class="opening">'+tag(k)+'<h1>'+str(title)+'</h1><p>'+str(text)+'</p>'+links+'</div>'
function visual(url,title,cls=''){
 return a(url,pic(url,title)+'<span>Open full size　↗</span>','visual '+cls,true)
}
function banner(url,over,title,copy,actions,cls=''){
 return '<div class="banner '+cls+'">'+pic(url,'','','eager')+'<div>'+tag(over)+'<h1>'+str(title)+'</h1><p>'+str(copy)+'</p><div class="links">'+actions+'</div></div></div>'
}
function spec(items){
 return '<dl class="spec">'+make(items,([title,t])=>'<div><dt>'+str(title)+'</dt><dd>'+t+'</dd></div>')+'</dl>'
}
function storyCards(){
 return '<div class="tiles stories">'+make(cases,c=>a('#case-'+c.id,
  '<div class="image">'+pic(still(c.id),c.name)+'<b>'+c.id+'</b></div>'+
  tag(c.theme)+'<h3>'+str(c.name)+'</h3><p>'+str(c.subtitle)+'</p><span>'+c.minutes+' min target　/　'+c.routeInfo.meters+' m</span>','tile'))+'</div>'
}
function locationCards(list){
 return '<div class="tiles places">'+make(list,p=>a('#'+p.id,
  '<div class="image">'+pic(plate(p.id),p.name)+'<b>'+p.id+'</b></div>'+
  '<h3>'+str(p.name)+'</h3><span>'+str(p.zone)+'　·　'+str(p.kind)+'</span>','tile'))+'</div>'
}
function home(){
 const totalMinutes=cases.reduce((m,c)=>m+c.minutes,0)
 const cover=banner(img+'studio.jpg','Field guide'+dot+'01','Egret Ward','Three photographs, one borrowed past. Investigate a coastal district with a friend who can see beyond the edge of your print.',action('#locations','Explore the ward')+a('#stories','Read the case files　→','textlink'),'cover')
 return cover+spec([['On the map',places.length+' locations'],['Inside',places.flatMap(p=>p.floors).length+' floor plans'],['Story mode',cases.length+' independent cases'],['Planned first play',totalMinutes+' minutes']])+
 section(h('From the studio to the sea','Open a location for its measured floor plan, sightlines, activities, visual studies and a direct jump into the playable district.'),
 '<div class="split lead-map">'+visual('maps/Egret-Ward.svg','District map')+
 '<div>'+tag('Salt Street'+dot+'L01')+'<h3>Start at the green door</h3><p>Walk past the counter into the room with a glass roof. Show Lu Guang a photograph, then take the bicycle to the market. Catch the last light on Basin Steps.</p>'+
 '<div class="inline">'+action('#L01','Studio guide')+a('atlas/index.html?id=XC05&with=game','Compare the lounge　↗','plain')+'</div>'+
 '<p class="fine">The guide works offline. Game links need the local server. '+a('#test','Launch instructions')+'</p></div></div>')+
 section(h('The three at Yuguang','An ordinary object is the only thing all three of them get to see.'),'<div class="split">'+pic(still('sitting'),'The studio team in game','panel')+'<div>'+
 pair('Qiao Ling  /  The request','She brings the client’s account and knows which detail the client almost left out.')+
 pair('Cheng Xiaoshi  /  The dive','Choose an angle and a time. Back at home, press Space when both partners raise their hands. Only the third print allows a change.')+
 pair('Lu Guang  /  The reader','Press K to switch partners. In a dive, click a marker on Lu’s photo. Z enlarges the print. Press E to direct Cheng to that trace or K to return without moving.')+'</div></div>')+
 section(h('Six ways back','Every case has three dives and three possible outcomes. The production notes contain spoilers. Timing is a design target pending first-play sessions.'),storyCards())+
 section(h('How it is built'),chapterList())+section(h('Check a build'),'<div class="inline">'+action('#test','Open the playtest plan')+a('#sources','Research notes　→','plain')+a('atlas/index.html','Reference atlas　↗','plain')+'</div>')
}
function locations(){
 const zones=[...new Set(places.map(l=>l.zone))]
 return opening('World'+dot+'01','Locations','Follow the shoreline, climb the ridge or choose a room. Each site links to its floor survey, art direction, route and playtest checks.')+
 '<div class="toolbar"><input type="search" id="search" aria-label="Find a location" placeholder="Name, activity or location ID"><select id="zone" aria-label="District"><option value="">All districts</option>'+make(zones,z=>'<option>'+str(z)+'</option>')+'</select><span id="amount" role="status"></span>'+a('maps/Egret-Ward.svg','Full map　↗','plain',true)+'</div>'+
 '<div id="results"></div>'
}
function filterPlaces(){
 const filter=()=>{
  const terms=$('search').value.trim().toLowerCase().split(/\s+/)
  const list=places.filter(p=>(!$('zone').value||p.zone===$('zone').value)&&terms.every(t=>[p.id,p.name,p.cn,p.kind,p.zone,p.interaction,p.case].join(' ').toLowerCase().includes(t)))
  $('amount').textContent=list.length+' of '+places.length
  $('results').innerHTML=list.length?locationCards(list):'<p>Try the street name, a different district or a shorter phrase.</p>'
 }
 $('zone').onchange=$('search').oninput=filter
 filter()
}
function files(items){return '<div class="files">'+make(items,f=>a('../'+f,str(f),'',true))+'</div>'}
function place(p){
 const i=places.indexOf(p),j=places.length
 const chapters=cases.filter(c=>c.route.includes(p.id)||p.id==='L01')
 const referenceUrl='atlas/index.html?place='+p.id
 return across('locations','All locations')+
 '<div class="locationHero"><div>'+tag(p.id+dot+p.zone)+'<h1>'+str(p.name)+'</h1><p class="cn">'+str(p.cn)+'　/　'+str(p.kind)+'</p><p>'+str(p.direction)+'</p><div class="inline">'+openGame('place='+p.id,'Visit in game')+a(referenceUrl,p.references.length+' study links　↗','plain')+'</div></div>'+
 visual(plate(p.id),p.name+' in game')+'</div>'+
 spec([['Entrance · X, Y, Z',p.at.join('　')+' m'],['Plan envelope',p.rect.slice(2).join(' × ')+' m'],['Design height',p.height+' m'],['Levels',p.levels.length]])+
 section(h('Floor survey',p.threshold),visual('maps/'+p.id+'.svg',p.name+' floor plan')+
 '<div class="grids">'+make(p.floors,f=>'<div><b>'+str(f.name)+'</b><span>'+f.grid.join(' × ')+' samples at '+Math.round(f.step*100)+' cm</span><span>'+f.open.toLocaleString('en-US')+' walkable samples</span></div>')+
 '</div><p class="fine">Open the drawing to zoom. Shading is sampled against the game collision model. It includes approach space where a shot starts outside. Moving traffic and other players’ parked vehicles are outside the survey.</p>')+
 section(h('Building the scene'),'<div class="columns">'+pair('Blocking',p.blocking)+pair('Lighting',p.lighting)+pair('Interaction',p.interaction)+pair('Continuity',p.change)+'</div>')+
 section(h('On site'),'<div class="callout">'+tag('Acceptance check')+'<p>'+str(p.acceptance)+'</p></div>'+
 (chapters.length?'<div class="inline">'+make(chapters,c=>a('#case-'+c.id,c.id+'　'+str(c.name),'plain'))+'</div>':'')+files(p.kit))+
 section(h('Visual studies','Each link opens a matched study. The public viewer shows playable location images if the optional local collection is absent.'),
 '<div class="chips">'+make(p.references,r=>a(referenceUrl+'&id='+r+'&with=game',r))+'</div>')+
 navTail([places[(i+j-1)%j].id,places[(i+j-1)%j].name],[places[(i+1)%j].id,places[(i+1)%j].name])
}

function stories(){
 return opening('Story mode'+dot+'02','The case files','Each file stands on its own. Photograph the three stops in any order. Enter prints in sequence, and save the only change for the last one. Open a case for its detailed story plan and optional spoilers.')+storyCards()+
 section(h('The rules of a dive'),'<div class="columns">'+make(chapters[0].sections,([title,body])=>pair(title,body))+'</div>')
}
function fold(title,body,cls=''){
 return '<details class="'+cls+'"><summary>'+str(title)+'</summary><div>'+body+'</div></details>'
}
function dive(f,i){
 const e=evidence[f.id],r=reconstructions[f.id],speech=cueSheet[f.id]
 const pos=site=>site.join(', ')
 const compositions='<div class="frames">'+make(f.views,(v,j)=>
  '<div>'+visual(img+'angles/'+v.id+'.jpg',v.subject)+tag('Angle '+(j+1)+'　/　'+v.id)+
  '<h3>'+str(v.subject)+'</h3><p>'+str(v.compose)+'</p><p>'+str(v.arrival)+'</p>'+
  '<div class="fine">Stand at '+pos(e.views[j].stand)+' m<br>Aim for '+pos(e.views[j].target)+' m</div></div>')+'</div>'
 const clues='<ol class="clues">'+make(e.clues,(point,n)=>'<li>'+tag(pad(n+1)+dot+point.name)+line(point.speaker,point.text)+line('Lu Guang',speech[n+3])+
 '<p class="fine">Stand at '+pos(point.stand)+' m　 /　 Look at '+pos(point.target)+' m</p></li>')+'</ol>'
 const puzzle='<div class="callout">'+tag('Reconstruction'+dot+r.title)+'<p>'+str(r.task)+'</p>'+
  make(r.tracks,track=>'<div class="track"><b>'+str(track.label)+'</b> '+make(track.values,(value,n)=>'<span class="'+(track.index===n?'right':'')+'">'+str(value)+'</span>')+'</div><p class="fine">'+str(track.hint)+'</p>')+'</div>'
 return '<div class="dive" id="print-'+f.id+'">'+tag('Dive '+pad(i+1)+dot+f.label+'　/　'+e.level)+'<h2>'+str(f.caption)+'</h2>'+
 '<div class="inline">'+locationNav(f.at)+(e.lift?'<span>Lift at '+pos(e.lift)+' m</span>':'')+'</div>'+compositions+
 '<div class="callout">'+tag('File'+dot+'Choose the minute')+'<p>'+str(f.file)+'</p><div class="times">'+make(f.times,t=>'<b>'+str(t)+'</b>')+'</div><p class="fine">'+str(f.hint)+'</p></div>'+
 fold('Reveal the time and reasoning',pair(f.answer+(f.dayOffset===-1?' · Previous day':''),f.explanation)+pair('Corroboration',f.proof)+pair('Rejected readings',f.reject))+
 fold('Read the scene and sound direction',pair('Inside the print',f.scene)+pair('Player action',f.action)+pair('Sound and captions',f.sound)+pair('What changes our reading',f.learn))+
 fold('Open the clue script and reconstruction',line('Lu Guang',speech[0])+line('Cheng Xiaoshi',speech[1])+line('Lu Guang',speech[2])+clues+puzzle)+'</div>'
}
function story(c){
 const n=cases.indexOf(c),d=c.dialogue,r=c.routeInfo
 const next=cases[(n+1)%cases.length],prev=cases[(n+cases.length-1)%cases.length]
 const stops='<ol class="stops">'+make(r.legs,leg=>'<li>'+locationNav(leg.start)+'<span>'+leg.meters+' m　→</span></li>')+'<li>'+locationNav('L01')+'</li></ol>'
 const stages='<div class="stages">'+make(c.stages,(t,i)=>'<div style="--w:'+t+'"><b>'+t+' min</b><span>'+stageLabels[i]+'</span></div>')+'</div>'
 const endings=make(c.choices,opt=>{
  const k=opt.rank,lines=d[k],who=d.endingVoice[['saved','partial','unchanged'].indexOf(k)]
  return '<article class="choice">'+tag(label[k])+'<h3>'+str(opt.line)+'</h3><p>'+str(opt.reason)+'</p><p>'+str(c.outcomes[k])+'</p>'+line('Qiao Ling',lines[0])+line('Lu Guang',lines[1])+line(who,lines[2])+'</article>'
 })
 return across('stories','All case files')+
 banner(still(c.id),'Case '+c.id+dot+c.theme,c.name,c.subtitle,openGame('story='+c.id,'Start the request')+a('maps/Case-'+c.id+'.svg','View route　↗','textlink',true))+
 spec([['Request received',c.present],['Incident',c.crime],['Route',r.meters+' m'],['First-play target',c.minutes+' min']])+
 section(h('The request',c.client),'<blockquote>'+str(c.line)+'</blockquote>'+
 '<div class="columns">'+pair('The question',c.question)+pair('The light script',c.arc)+'</div>'+
 fold('Read the studio exchange',tag(d.client+dot+d.object)+line('Qiao Ling',d.report)+line('Qiao Ling',d.secret)+line('Cheng Xiaoshi',d.reaction)+line('Lu Guang',d.insight)+line('Cheng Xiaoshi',d.protest)+line('Qiao Ling',d.wish))+
 fold('Reveal what actually happened','<p>'+str(c.truth)+'</p>'))+
 section(h('Fieldwork',c.transport),stops+visual('maps/Case-'+c.id+'.svg','Case '+c.id+' route')+
 '<div class="columns">'+pair('Briefing direction',c.brief)+pair('Search direction',c.search)+'</div>'+
 stages+'<p class="fine">Proposed timings for a new player. The direct street walk is estimated at '+Math.floor(r.walkSeconds/60)+' min '+r.walkSeconds%60+' s before lifts, stops or investigation. Travel shortcuts can shorten a run.</p>')+
 make(c.frames,dive)+
 section(h('The intervention','Only the third print can change what happens.'),fold('Reveal all choices and returns',endings+pair('Closing image',c.payoff),'endings')+
 fold('Optional story directions',pair('Proposed errand',c.extra)+pair('Background detail',c.hidden)+'<div class="inline">'+make(r.optional,locationNav)+'</div>'))+
 navTail(['case-'+prev.id,prev.name],['case-'+next.id,next.name])
}
function chapterList(){
 return '<div class="chapters">'+make(chapters,(c,i)=>a('#production-'+(i+1),'<b>'+pad(i+1)+'</b><div><h3>'+str(c.title)+'</h3><p>'+str(c.unit)+'</p></div><span>↗</span>'))+'</div>'
}
function build(){
 return opening('Production'+dot+'03','The build plan','A desktop WebGL 2 prototype with six playable cases. The plan records how the scenes work, the next production steps and the evidence needed to judge them.')+
 chapterList()+section(h('Read the milestones'),'<div class="columns">'+
 pair('Playable now','Explore 30 named locations. Capture either angle per stop, read the clues, reconstruct events and reach all three endings of each case. The local project includes the supplied character study.')+
 pair('Design intent','Scene notes include performance, sound and incidental story details for future work. Read dialogue, live objects and tested paths as the present implementation. Treat proposed errands and cinematic direction as a script for production.')+
 pair('Before wider testing','Confirm the target device matrix, minimum frame times and case length with independent players. The guided runs check solvability. They cannot predict first-time pacing.')+
 pair('Asset clearance','Use local references for comparison. Keep the archive outside any public package. Review source rights and record clearances before putting character or series material in a release.')+'</div>')+
 '<div class="inline">'+action('#test','Playtest protocol')+a('#sources','Source register　→','plain')+'</div>'
}
function sourceLinks(numbers){
 return '<ol class="sources">'+make(numbers,n=>{const [title,body,url]=sources[n-1];return '<li><b>'+pad(n)+'</b>'+a(url,str(title)+' ↗<span>'+str(body)+'</span>','',true)+'</li>'})+'</ol>'
}
function chapter(i){
 const c=chapters[i]
 return across('build','Production plan')+opening('Unit '+pad(i+1)+dot+c.unit,c.title,c.lead)+
 '<div class="read">'+make(c.sections,([title,body])=>pair(title,body))+'</div>'+
 '<div class="callout">'+tag('Acceptance check')+'<p>'+str(c.gate)+'</p></div>'+section(h('In the project'),files(c.files))+
 (c.sources.length?section(h('Sources'),sourceLinks(c.sources)):'')+
 navTail(i?['production-'+i,chapters[i-1].title]:['build','All units'],i===chapters.length-1?['test','Playtest protocol']:['production-'+(i+2),chapters[i+1].title])
}
function references(){
 return opening('Research'+dot+'04','Source register','The art studies inform composition, scale and light. The sites are connected through an original district. Check individual creator and license records in the local atlas.')+
 '<div class="inline">'+action('atlas/index.html','Open the atlas')+a('../CREDITS.md','Credits and usage　↗','plain')+'</div>'+
 sourceLinks(sources.map((_,i)=>i+1))
}


function test(){
 const checks=[
 ['First minute','Start a story from the title. Find Qiao Ling, identify the missing object and explain why a new photograph can lead into an old one. Note the first action taken without a prompt.'],
 ['On the street','Toggle Tab twice. Open M while locked, search for a destination, inspect its plan and return. Ride into the market, brake, dismount, use an object, then change time and weather.'],
 ['One complete case','Take three exposures. Try a duplicate, a blocked line of sight and a wrong time. Enter a print, inspect clues out of order and use L. Reload before solving the pair. Check the original photo and the clues.'],
 ['Consequences','Make the decision and revisit the final scene. Ask what changed and who noticed. Replay the final choice, then open another case and confirm its roll is independent.'],
 ['Stress and recovery','Turn quickly under a tree, take a stair, shoot past glass and cross the harbor. Resize during a close-up, change quality, pause, switch tabs and return. Repeat with reduced motion, muted sound and a fresh browser profile.']
 ]
 return opening('Quality'+dot+'05','Playtest protocol','Run the game from its project folder. Use a fresh profile for a first impression. Keep the case solutions closed until after the session.')+
 '<div class="callout launch">'+tag('Local preview')+'<code>python3 tools/serve.py</code><p>Leave the terminal running and open the game in a desktop WebGL 2 browser. The field guide and its maps work directly from disk.</p><div class="inline">'+openGame('title','Title screen')+openGame('bike&to=L04','Market ride')+openGame('reader','Reader')+openGame('portrait','Group portrait')+openGame('boat&light=2','Harbor at dusk')+'</div></div>'+
 section(h('First-play checklist','Record timings with the participant’s agreement. Keep feedback local and leave out identifying information.'),
 '<div class="read">'+make(checks,([title,body],i)=>pair(pad(i+1)+'　'+title,body))+'</div>'+
 '<div class="inline">'+action('tests/session.csv','Session worksheet')+action('#production-9','Frame budget')+action('#production-10','Acceptance gates')+'</div>')+
 section(h('Keyboard reference'),'<div class="columns keys">'+make([
 ['Movement','W A S D to move. Shift to run. K to switch partners. V changes view. E interacts. Click to capture the mouse. Tab toggles capture. Drag to turn.'],
 ['Travel','B for a cycle or scooter. H for the bell or horn. Space brakes. Choose a bus stop with 1–7 or a pier with 1–3. R returns to the studio.'],
 ['Investigation','J opens the file. C raises the camera. F focuses. Space releases the shutter. G changes the evidence guide. Use L to replay a cue in a print.'],
 ['Studio and dive','Space skips to the clap. Press again for contact. K opens Lu’s view in a print. Click a marker or press 1–3. Z enlarges, L repeats the line, E guides Cheng and K returns.'],
 ['Camera','Wheel or 1 / 2 changes focal length. Brackets change aperture. Minus and plus shift exposure. Comma and period trim focus. X locks focus. H changes the display. 0 resets.'],
 ['Wayfinding','M opens the district map. Use / to search and the wheel to zoom. Choose directions, a travel point or a floor plan. N cycles the small map.'],
 ['Other controls','P opens the album. Z inspects a photograph. T changes the time. Y changes rain. Q opens shortcuts. Esc returns or pauses.']
 ],([title,body])=>pair(title,body))+'</div>')+
 section(h('Repeatable checks','Use npm test for rules and design checks. Browser checks need Playwright and the local server. Use the documented Chrome channel or BROWSER=bundled.'),
 '<pre>npm test\nnode tools/route-tests.mjs\nnode tools/walk.cjs\nnpm run test:controls\nnode tools/browser.cjs\nALT=1 ROUTE=partial node tools/browser.cjs\nROUTE=unchanged node tools/browser.cjs\nnode tools/landing.cjs\nnode tools/portrait.cjs\nnode tools/guides.cjs\nnode tools/check-atlas.cjs --decode\nnode tools/check-book.cjs</pre>'+
 '<p class="fine">The current floor survey samples '+total.points.toLocaleString('en-US')+' positions including approach space. It tests static geometry. Vehicle conflicts and whether a clue is understandable still require motion and observation.</p>')
}
function show(){
 let id=location.hash.slice(1)||'home'
 if(id==='page'){page.focus();return}
 const c=cases.find(s=>'case-'+s.id===id),n=Number.parseInt(id.split('-')[1],10)-1
 let menu=id,body
 if(here.has(id)){menu='locations';body=place(here.get(id))}
 else if(c){menu='stories';body=story(c)}
 else if(id.startsWith('production-')&&chapters[n]){menu='build';body=chapter(n)}
 else{
  const routes={locations,stories,home,build,test,sources:references}
  if(!Object.hasOwn(routes,id)){id='home';menu='home'}
  body=routes[id]()
 }
 page.innerHTML=body
 page.className=menu
 page.dataset.page=id
 document.title=page.querySelector('h1').textContent+' · Timedivers'
 for(const item of document.querySelectorAll('.top nav a')){
  if(item.hash==='#'+menu)item.setAttribute('aria-current','page')
  else item.removeAttribute('aria-current')
 }
 if(id==='locations')filterPlaces()
 scrollTo(0,0)
 page.focus({preventScroll:true})
}
window.addEventListener('hashchange',show)
show()
})()
