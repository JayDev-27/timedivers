// Paged edition of the field guide for Chrome's PDF renderer.
// All diagrams stay as SVG. No network sources are loaded at print time.
;(()=>{
const {locations,production,cases,evidence,reconstructions,cueSheet,total}=window.guide
const {chapters,sources}=production
const pad=n=>String(n).padStart(2,'0')
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const make=(a,f)=>a.map(f).join('')
const place=id=>locations.find(l=>l.id===id)
const still=x=>'../assets/interface/stills/'+x+'.jpg'
const shot=x=>'../output/playtest/'+x+'.jpg'
const img=(path,alt='In-game capture')=>'<img src="'+esc(path)+'" alt="'+esc(alt)+'">'
const tag=s=>'<div class="mark">'+esc(s)+'</div>'
const block=(title,text)=>'<div class="unit"><h3>'+esc(title)+'</h3><p>'+esc(text)+'</p></div>'
const voice=(name,line)=>'<div class="speech"><b>'+esc(name)+'</b><span>'+esc(line)+'</span></div>'
const h=(title,subtitle='')=>'<h2>'+esc(title)+'</h2>'+(subtitle?'<p class="lead">'+esc(subtitle)+'</p>':'')
const ref=(n,label)=>'<a href="#page-'+n+'" class="ref"><b>'+pad(n)+'</b>'+esc(label)+'</a>'
const pages=[]
function page(slug,title,body,cls=''){
 const n=pages.length+1
 const top='<header><a href="#page-2">TIMEDIVERS　　/　　'+esc(slug)+'</a><span>'+esc(title)+'</span></header>'
 const foot='<footer><a href="#page-2">Return to contents</a><span>EGRET WARD　　/　　'+pad(n)+'</span></footer>'
 pages.push('<article id="page-'+n+'" class="'+cls+'">'+(cls==='jacket'?'':top)+'<div class="body">'+body+'</div>'+(cls==='jacket'?'':foot)+'</article>')
}
function map(id,title){
 const n=pages.length+1
 pages.push('<article id="page-'+n+'" class="drawing"><h2 class="label">'+esc(title)+'</h2>'+img('maps/'+id+'.svg',title)+'<a href="#page-2" aria-label="Contents">'+pad(n)+'</a></article>')
}
const casePage=i=>17+i*6,sitePage=i=>53+i*2
const point=(n,s)=>'<a href="#page-'+n+'">'+esc(s)+'</a>'
page('','',img('../assets/interface/studio.jpg','Yuguang Studio on Salt Street')+'<div class="cover"><div>'+tag('Timedivers　 /　 Development edition')+'<h1>Egret Ward</h1><p>World design, story and production guide</p></div><div class="coverline">6 independent cases　　 /　　 30 locations　　 /　　 39 floor surveys</div></div>','jacket')
page('Field guide','Independent fan project',
 h('A street, six requests','Use the page numbers to navigate. Story pages contain the solutions and all three outcomes.')+
 '<div class="toc">'+
 '<section>'+tag('Production')+ref(3,'The three at Yuguang')+ref(4,'District map')+make(chapters,(c,i)=>ref(i+5,c.title))+ref(15,'Test a first play')+ref(16,'Build verification')+ref(113,'Research and credits')+'</section>'+
 '<section>'+tag('Case files')+make(cases,(c,i)=>ref(casePage(i),c.name))+'<aside><b>Open the game</b><p>Run python3 tools/serve.py from the project folder and open <a href="http://127.0.0.1:5173/">127.0.0.1:5173</a>. On Mac, open Play Timedivers.command.</p><b>Study the sets</b><p>Open plan/index.html for the interactive guide. Choose a room and a study ID to compare it with a game capture in the local atlas.</p></aside></section>'+
 '<section class="wide">'+tag('Locations and drawings')+'<div>'+make(locations,(l,i)=>ref(sitePage(i),l.name))+'</div></section></div>','index')
page('Overview','The studio',
 h('The three at Yuguang','One person brings the request. Another can see the photograph. Only the third can step inside.')+
 '<div class="cast"><div>'+img(still('sitting'),'Self-timer portrait in the playable lounge')+
 '<p class="note">Studio self-timer　 /　 Selected pose 02　 /　 Saved directly to the personal album</p>'+
 '<div class="instructions">At the camera on the lounge console, press E. Choose a pose with 1, 2 or 3, then take the photograph with Space. Open the album with P. No case film is used.</div></div>'+
 '<div>'+block('Qiao Ling','She meets the client at the counter. Listen for the one detail the client hesitated to mention. It usually changes the question.')+
 block('Cheng Xiaoshi','Choose an angle and a time. Back home, press Space when the two partners raise their hands. The third memory lets Cheng change an event.')+
 block('Lu Guang','K switches partners. In a dive, click a marker or use 1–3 to select a trace. Z enlarges the print. E guides Cheng there. K returns without moving him.')+
 '<div class="note">Local character studies　 /　 S102, S086 and S094<br>See source notes 03, 04 and 19.</div></div></div>','opening')
map('Egret-Ward','Egret Ward • all locations')
const visuals=[
 [shot('lu-print'),'Lu Guang examines the player’s exposure.'],
 [shot('map'),'The in-game map links each entrance to the same route graph.'],
 [shot('lounge'),'The back room in afternoon light.'],
 [shot('lounge-night'),'Lamp, glass and foliage from the same room at night.'],
 [shot('lens'),'The player’s viewfinder during fieldwork.'],
 [shot('readers'),'The handoff takes place in the same 3D room.'],
 [shot('landing'),'The landing and sightline at Basin Steps.'],
 [shot('cases'),'Each case keeps its own progress and photographs.'],
 ['../docs/assets/screenshots/night-rain.jpg','Inspect highlights and reflections during a wet street pass.'],
 [shot('answer'),'Cheng answers the reader before the handoff.']
]
for(const [i,c] of chapters.entries()){
 const [image,caption]=visuals[i]
 page('Production　 /　 '+pad(i+1),c.unit,
  h(c.title,c.lead)+
  '<div class="article-grid"><div class="sections">'+make(c.sections,([title,text])=>block(title,text))+
  '</div><div class="side">'+img(image,caption)+'<p class="note">'+esc(caption)+'</p><aside>'+tag('Acceptance check')+'<p>'+esc(c.gate)+'</p></aside>'+
  '<div class="files">'+make(c.files,f=>'<code>'+esc(f)+'</code>')+'</div>'+
  (c.sources.length?'<div class="cite">Sources　'+make(c.sources,n=>point(n<13?113:114,pad(n))+'　')+'</div>':'')+'</div></div>','chapter')
}
page('Playtest','Independent sessions',
 h('Test a first play','Start in a clean browser profile. Keep the solutions off the desk. Record anonymous timings only with the participant’s agreement.')+
 '<div class="testgrid"><div>'+tag('First pass')+
 block('Arrival','Ask the player to choose a file and find a destination. Time the first unaided action. Note confusion between taking a photo, entering one and returning to the studio.')+
 block('During investigation','Observe the first wrong time, each return to a note, how the player finds the second angle and whether the guide obscures a clue. Allow natural mistakes. Log assistance separately.')+
 block('After the ending','Ask whose situation changed, how the player knows and what the decision cost. Record total active time without pauses. Repeat with at least five new players per case before reporting duration.')+
 '<p class="note">Blank worksheet　 /　 plan/tests/session.csv</p></div>'+
 '<div>'+tag('First-run targets in minutes')+'<table><thead><tr><th>Case</th><th>Brief</th><th>Field</th><th>Clock</th><th>A</th><th>B</th><th>C</th><th>End</th><th>Total</th></tr></thead><tbody>'+
 make(cases,c=>'<tr><th>'+c.id+'</th>'+make(c.stages,t=>'<td>'+t+'</td>')+'<th>'+c.minutes+'</th></tr>')+
 '</tbody></table><aside>'+tag('How to read these figures')+'<p>The 137 minutes are a design budget. A guided solution can be much faster. If a new case falls below 15 minutes, expand investigation or testimony. If players stall, revise the cue that led them astray.</p></aside></div></div>','protocol')
page('Playtest','Build checks',
 h('Build verification','Rerun the relevant checks on every candidate and record the revision. Inspect movement separately from static coverage.')+
 '<div class="testgrid"><div>'+tag('Automated checks')+
 block('Rules and geometry','npm test checks the case logic and authored data. The route suite exercises 1,740 walking and cycling pairs. The clearance sweep checks the street graph, arrivals, camera marks and clue sightlines.')+
 block('Chrome playback','Test both angle sets. Run the saved, partial and unchanged outcomes for all six files. Inspect hand contact, movement, cut continuity, the album after reload and every altered object in the street.')+
 block('Survey refresh','For a moved obstruction or action, run survey.cjs, plans.mjs and book.mjs in that order. The current survey covers '+total.points.toLocaleString('en-US')+' position samples. Each sample tests whether a player can stand at one point on the grid.')+
 '<div class="files"><code>tools/browser.cjs</code><code>tools/walk.cjs</code><code>tools/guides.cjs</code><code>tools/portrait.cjs</code></div></div>'+
 '<div>'+tag('Keyboard and mouse')+
 make([['Move','W A S D　 /　 Shift to run　 /　 V for view'],['Interact','E　 /　 B for bicycle or scooter'],['Look','Click to capture　 /　 Tab toggles　 /　 Drag to turn'],['Case','J for file　 /　 F to focus　 /　 G for guide'],['Print','K for Lu　 /　 Z to zoom　 /　 E to guide'],['Camera','C to raise　 /　 Space for shutter　 /　 P for album'],['Travel','M for map　 /　 N for mini map　 /　 R for studio'],['Light','T for time　 /　 Y for rain　 /　 Esc for settings']],([a,b])=>voice(a,b))+
 '<aside>Frame targets and duration targets are open tests. A scripted playthrough verifies progression. Time a first play and profile hardware separately.</aside></div></div>','protocol')


const status={partial:'Partial change',saved:'Prevented',unchanged:'Unchanged'}
const addr=id=>point(sitePage(locations.indexOf(place(id))),place(id).name)
const stages=['Request','Fieldwork','Analysis','Dive A','Dive B','Dive C','Return']
for(const [i,c] of cases.entries()){
 if(casePage(i)!==pages.length+1)throw Error('Case pagination drift')
 const d=c.dialogue,r=c.routeInfo,slug='Case '+c.id+'　 /　 '+c.name
 page('Story　 /　 '+c.id,c.theme,
  '<div class="story-top">'+img(still(c.id),c.name)+'<div>'+tag('Request '+c.present+'　 /　 Incident '+c.crime)+'<h2>'+esc(c.name)+'</h2><p>'+esc(c.cn)+'　 ·　 '+esc(c.subtitle)+'</p></div></div>'+
  '<div class="story-main"><div>'+tag(d.client+'　 /　 '+d.object)+'<blockquote>'+esc(c.line)+'</blockquote><p>'+esc(c.client)+'</p>'+block('The question',c.question)+'</div>'+
  '<div>'+tag('Studio exchange')+voice('Qiao Ling',d.report)+voice('Qiao Ling',d.secret)+voice('Cheng Xiaoshi',d.reaction)+voice('Lu Guang',d.insight)+voice('Cheng Xiaoshi',d.protest)+voice('Qiao Ling',d.wish)+'</div></div>'+
  '<div class="pace">'+make(c.stages,(n,k)=>'<span>'+stages[k]+'　<b>'+n+'</b></span>')+'<b>Target　'+c.minutes+' min</b></div>','story')
 map('Case-'+c.id,c.name+' • route')
 for(const [n,f] of c.frames.entries()){
  const e=evidence[f.id],p=reconstructions[f.id],dialogue=cueSheet[f.id]
  const times=make(f.times,t=>'<span class="'+(t===f.answer?'on':'')+'">'+t+'</span>')
  const comp=make(f.views,(v,k)=>'<section>'+img('../assets/interface/angles/'+v.id+'.jpg',v.subject)+
   '<div>'+tag('Angle '+(k+1)+'　 /　 '+v.subject)+'<p>'+esc(v.compose)+'</p><p class="note">'+esc(v.arrival)+'</p></div></section>')
  const tracks=make(p.tracks,t=>'<div class="row"><b>'+esc(t.label)+'</b><div>'+make(t.values,(s,j)=>'<span class="'+(j===t.index?'on':'')+'">'+esc(s)+'</span>')+'</div></div>')
  page(slug,'Dive '+(n+1)+'　 /　 '+f.label+'　 /　 '+e.level,
   '<div class="dive-head">'+h(f.caption)+'<span>'+addr(f.at)+'　/　 '+f.id+'</span></div>'+
   '<div class="angle">'+comp+'</div>'+
   '<div class="triple"><div>'+tag('The minute'+(f.dayOffset===-1?'　 /　 Previous day':''))+
   '<p>'+esc(f.file)+'</p><div class="options">'+times+'</div><p><b>'+esc(f.explanation)+'</b></p><p>'+esc(f.reject)+'</p>'+block('Inside the print',f.scene)+'<p>'+esc(f.action)+'</p></div>'+
   '<div>'+tag('Clues and live guidance')+make(e.clues,(x,k)=>'<section><h3>'+pad(k+1)+'　'+esc(x.name)+'</h3><p><b>'+esc(x.speaker)+'</b>　'+esc(x.text)+'</p><p class="reply"><b>Lu Guang</b>　'+esc(dialogue[3+k])+'</p></section>')+'</div>'+
   '<div>'+tag('Reconstruct　 /　 '+p.title)+'<p>'+esc(p.task)+'</p>'+tracks+block('Conclusion',f.learn)+block('Sound direction',f.sound)+'</div></div>','dive')
 }
 const main=make(c.choices,o=>{
  const key=o.rank,v=d[key],who=d.endingVoice[['saved','partial','unchanged'].indexOf(key)]
  return '<div>'+tag(status[key])+'<h3>'+esc(o.line)+'</h3><p>'+esc(o.reason)+'</p><p>'+esc(c.outcomes[key])+'</p><section>'+voice('Qiao Ling',v[0])+voice('Lu Guang',v[1])+voice(who,v[2])+'</section></div>'
 })
 page(slug,'Intervention and return',
  h('What survives the change',c.truth)+'<div class="triple changes">'+main+'</div>'+
  '<div class="closing"><div>'+block('Closing image',c.payoff)+block('Lighting direction',c.arc)+'</div><div>'+block('Proposed side story',c.extra)+block('Environmental cue',c.hidden)+'</div></div>','return')
}
for(const [i,l] of locations.entries()){
 if(sitePage(i)!==pages.length+1)throw Error('Location pagination drift')
 const active=cases.filter(c=>l.id==='L01'||c.route.includes(l.id))
 const path=window.highRes?.includes(l.id)?'../output/locations/':'../assets/interface/ward/'
 page('Location　 /　 '+l.id,l.zone+'　 /　 '+l.kind,
  '<div class="dive-head">'+h(l.name)+'<span>'+esc(l.cn)+'</span></div>'+
  '<div class="location"><div>'+img(path+l.id+'.jpg',l.name+' in game')+
  '<div class="info">'+tag('Entrance　 /　 '+l.at.join(', ')+' m')+tag('Footprint　 /　 '+l.rect.slice(2).join(' × ')+' m')+'</div>'+
  '<p><b>'+esc(l.threshold)+'</b></p><p class="note">'+esc(l.levels.join('　 /　 '))+'</p>'+
  '<div class="cite">Study IDs　 '+l.references.slice(0,13).join(' · ')+(l.references.length>13?'　 +'+(l.references.length-13):'')+'</div>'+
  '<div class="files">'+make(l.kit,f=>'<code>'+esc(f)+'</code>')+'</div></div>'+
  '<div>'+block('Visual direction',l.direction)+block('Blocking',l.blocking)+block('Lighting',l.lighting)+block('Interaction',l.interaction)+block('Continuity',l.change)+
  '<aside>'+tag('Walkthrough check')+'<p>'+esc(l.acceptance)+'</p></aside>'+
  (active.length?'<div class="cite">Story　'+make(active,c=>point(casePage(+c.id-1),'Case '+c.id)+'　')+'</div>':'')+'</div></div>','room')
 map(l.id,l.name+' • floor survey')
}
for(let k=0;k<2;k++){
 page('Sources　 /　 '+pad(1+k),k?'Engine and credits':'Story, visual direction and sites',
  h(k?'Tools, material and credit':'Research and locations',k?'The source titles below are live links. The complete project register is in CREDITS.md and assets/PROVENANCE.json.':'These studies informed the production decisions. The district plan, case scripts and route measurements belong to this game.')+
  '<div class="bibliography">'+make(sources.slice(k*12,k*12+12),([title,what,url],j)=>'<a href="'+esc(url)+'"><b>'+pad(k*12+j+1)+'</b><span><strong>'+esc(title)+' ↗</strong><p>'+esc(what)+'</p><small>'+esc(new URL(url).host)+'</small></span></a>')+
  '</div><aside>'+(k?'Timedivers is an independent fan project. The local Cheng Xiaoshi model is by Qiu_Ryzu (CC BY 4.0), with runtime rigging, weighting, shading and animation. Keep local studies private. Review clearances separately before redistribution.':'The local reference atlas records creator, source URL, rights notes, dimensions and a file hash. Its comparison views use actual WebGL captures. The early concept collection is archived separately and is excluded from the map and case illustrations in this book.')+'</aside>','sources')
}
document.title='Timedivers • Egret Ward — World, story and production guide'
document.body.innerHTML=pages.join('')
})()
