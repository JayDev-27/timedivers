// Create self-contained vector boards. Run node tools/survey.cjs first if
// any floor, obstruction, lift or action in the game has moved.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {floorLayer,validView} from '../src/floorplan.js'
import {pins} from '../src/pins.js'
const load=file=>JSON.parse(readFileSync('plan/data/'+file+'.json','utf8'))
const district=load('district'),places=load('locations'),cases=load('cases'),evidence=load('evidence'),{sheets}=load('survey')
const index=Object.fromEntries(places.map(p=>[p.id,p]))
const caseShot=Object.fromEntries(cases.flatMap(c=>c.frames.map(f=>[f.at,f])))
const color={ink:'#112737',paper:'#fbf6e8',blue:'#99bbc2',gold:'#ffc37d',mint:'#69e4c4',red:'#ffac86',line:'#3f5c66',deep:'#0d202f'}
const {ink,paper,blue,gold,mint,red,line,deep}=color
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const number=n=>Math.round(n*100)/100
const label=(x,y,t,s=19,c=paper,b=500,a='start',tracking=0)=>'<text x="'+number(x)+'" y="'+number(y)+'" font-size="'+s+'" font-weight="'+b+'" text-anchor="'+a+'" fill="'+c+'" letter-spacing="'+tracking+'">'+esc(t)+'</text>'
const rule=(x,y,x2,y2,c=line,w=1)=>'<path d="M'+[x,y]+'L'+[x2,y2]+'" stroke="'+c+'" stroke-width="'+w+'"/>'
const circle=(x,y,r,c,edge=c,width=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+width+'"/>'
const rect=(x,y,w,h,c)=>'<rect x="'+number(x)+'" y="'+number(y)+'" width="'+number(w)+'" height="'+number(h)+'" fill="'+c+'"/>'
const textRows=(x,y,s,cap=39,size=19,dy=27,c=paper)=>{
 const lines=['']
 for(const word of s.split(' ')){
   if(lines.at(-1).length+word.length>=cap)lines.push('')
   lines[lines.length-1]=(lines.at(-1)+' '+word).trim()
 }
 return lines.map((t,i)=>label(x,y+i*dy,t,size,c)).join('')
}
const board=(name,w,h,title,body)=>{
 const xml='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" font-family="Arial,Helvetica,sans-serif" role="img"><title>'+esc(title)+'</title>\n'+rect(0,0,w,h,ink)+body+'\n</svg>\n'
 if(/NaN|undefined|Infinity/.test(xml))throw Error(name+' contains invalid coordinates')
 mkdirSync('plan/maps',{recursive:true})
 const filename='plan/maps/'+name+'.svg'
 if(process.argv.includes('--check')){
   if(readFileSync(filename,'utf8')!==xml)throw Error('Regenerate '+filename+' with node tools/plans.mjs')
 }else writeFileSync(filename,xml)
}
const north=(x,y)=>label(x,y,'N',16,gold,700,'middle')+'<path d="M'+x+' '+(y+8)+'l9 28 -9 -6 -9 6Z" fill="'+gold+'"/>'
const scale=(x,y,m,k)=>rule(x,y,x+m*k,y,paper,1.8)+[0,m*.5,m].map(v=>rule(x+v*k,y,x+v*k,y-7,paper,2)).join('')+label(x+m*k/2,y-13,m+' m',16,paper,550,'middle')
const items=(x,y,t)=>label(x,y,t.toUpperCase(),15,gold,700,'start',2.3)
function plan(p){
 const maps=sheets[p.id]
 const f=caseShot[p.id],e=evidence[f?.id]
 const W=1540,H=994
 let out=items(52,49,'TIMEDIVERS     /     EGRET WARD     /     '+p.zone)+label(49,114,p.name,53,paper,700)
 out+=label(1067,109,p.cn,29,blue,500,'end',4)+label(1132,61,p.id,41,gold,700)+label(1132,104,p.kind,24,paper,600)
 out+=rule(52,144,1485,144)
 const charts=[[49,170,1026,685]]
 // Keep the full span on the sheet, then draw a second view of its busiest part.
 const crop={
  L08:[20,-56.7,10,12,'Upper flight'],
  L12:[-164,90,8,10,'Bridge center'],
  L16:[1.5,180,34,10,'Central pier'],
  L17:[224,39,17,7.3,'Delivery gate'],
  L02:[-21,11.87,12,5,'Pickup window']
 }[p.id]
 if(crop){
  const [u,v,w,h,title]=crop,wide=w>h
  const [a,b,c,d]=wide?[49,516,1026,339]:[435,170,640,685]
  charts[0]=wide?[49,170,1026,326]:[49,170,365,685]
  const scalePx=Math.min((c-100)/w,(d-124)/h)
  const x=a+c/2-u*scalePx,y=b+d/2+15-v*scalePx
  out+=rect(a,b,c,d,deep)+label(a+22,b+35,title,23,paper,600)+label(a+c-21,b+34,'DETAIL',16,blue,600,'end',2)
  out+=rule(a+22,b+56,a+c-22,b+56)
  out+='<defs><clipPath id="detailInset">'+rect(u-w/2,v-h/2,w,h,paper)+'</clipPath></defs>'
  out+='<g transform="translate('+x+' '+y+') scale('+scalePx+')" clip-path="url(#detailInset)">'+floorLayer(p,maps[0],{ev:e,uid:'inset',detail:true,symbol:Math.min(.36,14/scalePx)})+'</g>'
  out+=north(a+24,b+86)+scale(a+18,b+d-18,2,scalePx)
 }
 if(maps.length===2){
  if(maps[0].rect[2]>maps[0].rect[3]*1.05&&maps[1].rect[2]>maps[1].rect[3]*1.9)charts.splice(0,1,[49,170,1026,360],[49,553,1026,302])
  else charts.splice(0,1,[49,170,524,685],[589,170,486,685])
 }
 if(maps.length===3)charts.splice(0,1,[49,170,563,685],[628,170,447,334],[628,521,447,334])
 for(const [i,map]of maps.entries()){
   const [a,b,c,d]=charts[i],[u,v,w,h]=map.rect
   const fit=Math.min((c-98)/w,(d-118)/h)
   const dx=a+c/2-(u+w/2)*fit,dy=b+14+d/2-(v+h/2)*fit
   out+=rect(a,b,c,d,deep)+label(a+22,b+35,map.name,23,paper,600)+label(a+c-21,b+34,number(w)+' × '+number(h)+' m',17,blue,500,'end')
   out+=rule(a+22,b+56,a+c-22,b+56)
   out+='<g transform="translate('+[dx,dy].join(' ')+') scale('+fit+')">'+floorLayer(p,map,{ev:e,uid:'grid'+i,detail:true,symbol:Math.max(.151,Math.min(.72,10/fit))})+'</g>'
   const unit=[.5,1,2,5,10,20,50].filter(m=>m*fit<c*.23).at(-1)||.25
   out+=north(a+24,b+86)+scale(a+18,b+d-18,unit,fit)
   if(i)out+=label(a+c-17,b+d-17,'Y '+map.height[0]+' m',15,blue,550,'end')
 }
 const sx=1123
 out+=items(sx,191,'APPROACH')+textRows(sx,230,p.threshold,33,20,28)+label(sx,347,'X '+p.at[0]+'     Y '+p.at[1]+'     Z '+p.at[2],16,blue,600)
 out+=rule(sx,371,1485,371)
 if(f){
   out+=items(sx,413,'FRAME '+f.id+'    /    '+e.level)
   out+=label(sx,456,f.caption,23,paper,600)
   for(const [j,shot]of f.views.entries()){
    out+=circle(sx+12,494+j*43,12,mint)+label(sx+12,500+j*43,j+1,16,ink,700,'middle')+label(sx+38,501+j*43,shot.subject,19,paper)
   }
   out+=items(sx,619,'INSPECTION')
   e.clues.forEach((clue,j)=>{out+=label(sx,664+j*41,'+',23,red,800)+label(sx+34,663+j*41,clue.name,19,paper)})
   out+=label(sx,835,'Both angles lead to all three clues.',18,blue)
 }else{
   out+=items(sx,411,'ACTIVITY')+textRows(sx,455,p.interaction,36,19,27)
   const spots=maps.flatMap(m=>m.spots),seats=spots.filter(o=>o[2]==='seat').length
   out+=items(sx,687,'ON THE PLAN')+label(sx,728,seats+' seat positions',19,paper)+label(sx,765,spots.length-seats+' other action points',19,paper)
   out+=label(sx,828,'Survey cells   /   '+[...new Set(maps.map(m=>100*m.step))].join(' & ')+' cm',17,blue)
 }
 out+=rule(52,887,1485,887)
 let x=58
 for(const [key,text,c]of [['○','Access',paper],['■','Walking space','#66989b'],['■','Solid','#26465b'],['◆','Action',gold],['●','Seat','#98cede'],['↕','Lift',paper],['1','Photo angle',mint],['+','Evidence',red]]){
   out+=label(x,947,key,24,c,700)+label(x+31,945,text,18,paper)
   x+=key==='■'&&text==='Walking space'?211:text==='Photo angle'?186:139
 }
 out+=label(1485,944,'X east    /    Z south',17,blue,500,'end')
 board(p.id,W,H,p.name+' · movement and camera study',out)
}
places.forEach(plan)


// Overview and six routes use the same pins and turn points as the M key.
const pts=points=>points.map(a=>number(a[0])+','+number(a.at(-1))).join(' ')
function area(c){
 const r=district.routes[c?.id],s=1.831,x=548,y=553
 const W=1560,H=1060
 const header=c?'CASE '+c.id+'    /    LOCATION ROUTE':'TIMEDIVERS    /    DISTRICT SURVEY'
 let out=items(52,50,header)+label(49,115,c?.name||'Egret Ward',55,paper,700)+label(1504,59,'鹭 巢    /    余 光',27,gold,600,'end',4)
 out+=label(1504,109,c?c.minutes+' min target   ·   '+r.meters+' m on foot':'30 locations   ·   6 cases',21,blue,500,'end')+rule(51,144,1506,144)
 out+=rect(32,163,1107,783,'#1f4254')
 let g='<g transform="translate('+x+' '+y+') scale('+s+')">'
 g+='<polygon points="'+pts(district.soil)+'" fill="#264b56" stroke="#86acaf" stroke-width="1.2"/>'
 const parcels=(set,c)=>set.map(([x,z,w,h])=>rect(x,z,w,h,c)).join('')
 g+=parcels(district.parks,'#336f5f')+parcels(district.massing,'#426575')
 const road=(p,col,w,more='')=>'<polyline points="'+pts(p)+'" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke="'+col+'" stroke-width="'+w+'" '+more+'/>'
 for(let b of [0,1])for(const st of district.streets)g+=road(st.line,b?'#7f9699':'#486976',st.width+(b?-.8:1.041),st.kind==='stairs'?'stroke-dasharray="1 1"':'')
 for(const p of places){
  const hot=!c||r.stops.includes(p.id)
  g+=rect(...p.rect,hot?'#b3835b':'#826d5b')
 }
 if(c){
  for(const l of r.legs)g+=road(l.points,deep,5.4)
  for(const l of r.legs)g+=road(l.points,gold,2.56)
  if(r.accessible.meters>r.meters+.1)for(const l of r.accessible.legs)g+=road(l.points,mint,1.182,'stroke-dasharray="3 3"')
 }
 for(const [xx,zz,t] of [[-211,92,'NET BASIN'],[-188,-148,'BELL HILL'],[122,-154,'NORTH RIDGE'],[221,-44,'RAIL YARD'],[-71,-19,'SALT ST.'],[94,58,'NORTH QUAY'],[5,205,'LUCHAO HARBOR']]){
  g+=label(xx,zz,t,7.9,'#c3e1e5',600,'middle',1.19)
 }
 for(const p of [...places].sort((a,b)=>Number(r?.stops?.includes(a.id))-Number(r?.stops?.includes(b.id)))){
  const [u,v,dx,dz]=pins(p),hot=c&&r.stops.includes(p.id),alt=c&&r.optional.includes(p.id)
  const col=hot?gold:alt?mint:c?'#7899a6':paper
  g+=rule(u,v,u-dx,v-dz,col,.923)
  g+=circle(u,v,hot?11:9.83,hot?col:deep,col,hot?1.8:.821)+label(u,v+3.16,p.id.slice(1),9.47,hot?ink:col,700,'middle')
 }
 out+=g+'</g>'+north(74,210)+scale(63,927,50,s)
 const sx=1175
 if(!c){
   out+=items(sx,189,'LOCATION INDEX')
   for(const [j,p]of places.entries()){
    let y=225+j*24.25
    out+=label(sx,y,p.id.slice(1),16,gold,600)+label(sx+39,y,p.name,18,paper,500)
   }
 }else{
   out+=items(sx,189,'FIELD ORDER')
   for(const [j,id] of r.stops.entries()){
    const y=239+j*83
    out+=label(sx,y,id.slice(1),20,gold,700)+label(sx+43,y,index[id].name,21,paper,600)
    if(j<4)out+=label(sx+44,y+31,r.legs[j].meters+' m to next stop',17,blue)
   }
   out+=rule(sx,615,1500,615)+items(sx,658,'OPTIONAL STOPS')
   for(const [j,id] of r.optional.entries()){
    const y=702+j*39
    out+=label(sx,y,id.slice(1),19,mint,600)+label(sx+44,y,index[id].name,19,paper)
   }
   out+=rule(sx,825,1500,825)+items(sx,863,'AVOID STREET STEPS')+label(sx,906,r.accessible.meters+' m via streets',21,paper)
   out+=label(sx,936,'Building stairs shown on site plans.',17,blue)
 }
 out+=rule(51,970,1506,970)+label(52,1017,c?'Gold marks the case loop. Mint circles mark optional stops.':'Pins connect to their street access points. Numbers match the location plans.',19,paper)
 out+=label(1504,1016,'World metres     /     +X east     /     +Z south',18,blue,500,'end')
 board(c?'Case-'+c.id:'Egret-Ward',W,H,c?c.name+' · walking route':'Egret Ward · all locations',out)
}
area()
cases.forEach(area)
console.log((process.argv.includes('--check')?'Verified ':'Wrote ')+places.length+' location plans and '+(cases.length+1)+' district maps.')
