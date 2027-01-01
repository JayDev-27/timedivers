import {player} from './actor.js'
import {camera,v} from './engine.js'
import {riding,cycleNear,lastParked} from './cycling.js'
import {sailing,berths} from './launch.js'
import {streetGraph} from './route.js'
const $=s=>document.querySelector(s)
const heading=v()
const point=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function baseMap(data){
 const sheet=document.createElement('canvas')
 sheet.width=1920;sheet.height=1440
 const c=sheet.getContext('2d')
 c.scale(3,3);c.translate(320,240)
 c.fillStyle='#52909a';c.fillRect(-320,-240,640,480)
 function path(a,fill,stroke='#29595d',w=.33){
  c.beginPath()
  for(const p of a)c.lineTo(p[0],p.at(-1))
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  c.lineWidth=w;c.strokeStyle=stroke;c.stroke()
 }
 path(data.soil,'#cdc7ac')
 c.fillStyle='#8ead77'
 for(let [x,z,w,h]of data.parks)c.fillRect(x,z,w,h)
 c.fillStyle='#928d79'
 for(let [x,z,w,h]of data.massing)c.fillRect(x,z,w,h)
 c.lineCap=c.lineJoin='round'
 for(let a of data.streets)path(a.line,null,'#fdeed3',a.width)
 for(let [i,b]of data.places.entries()){
  c.fillStyle='#a6734d'
  c.fillRect(...b.rect)
 }
 return sheet
}
export function streetGuide(data,journal,toggle){
 const guide=streetGraph(data),sheet=baseMap(data)
 const unit=document.createElement('section')
 unit.id='navigator';unit.hidden=true
 unit.innerHTML='<button id="radar" title="Open the district map" aria-label="Open the district map"><canvas width="392" height="392"></canvas><span>N</span></button><div id="turn"><span id="guideDistance"></span><strong></strong><small></small><button id="cancelPin" aria-label="Clear destination" hidden>×</button></div>'
 $('#hud').append(unit)
 const c=unit.querySelector('canvas').getContext('2d')
 const street=$('#turn strong'),cue=$('#turn small'),left=$('#guideDistance'),north=$('#radar span')
 const byID=id=>data.places.find(p=>p.id===id)
 let route,manual=null,auto=null,mode=0,last=-1e6,source=null,request=null,lastPosition=[1e5,1e5],angle=0
 const manualClear=$('#cancelPin')
 function pin(place,quiet=false){
  if(typeof place==='string')place=byID(place)
  manual=place||null
  route=null;auto=null;last=-1e6
  if(!quiet)journal.toast(manual?'Following streets to '+place.name:'Destination cleared')
  if(manual)mode=0
 }
 manualClear.onclick=()=>pin(null)
 $('#radar').onclick=toggle
 function rotate(){
  mode=(mode+1)%3
  journal.toast(['Map appears on a ride or a route','Mini map always on','Mini map hidden'][mode],1200)
  last=-1e6
 }
 function routeTo(pt,place){
  if(!place)return null
  if(request!==place.id||source!==!!riding||point(pt,lastPosition)>1.46||!route){
   route=guide.search(player.x,player.z,place.id,!!riding)
   request=place.id;lastPosition=pt;source=!!riding
  }
  return route
 }
 function render(seconds){
   const nav=journal.navigation()
   const dest=manual||(nav?byID(nav):null)
   const enabled=(mode===1||mode!==2&&(!!riding||!!dest||!!sailing))&&!document.body.matches('.tasting,.seated,.projecting,.shootaround')
   unit.hidden=!enabled
   if(!enabled||seconds-last<.072)return
   last=seconds
   const p=player,pt=[p.x,p.z],boat=!!sailing,line=routeTo(pt,boat?null:dest)
   const m=boat?1.354:riding?2.516:3.38
   const radius=196/m
   camera.getWorldDirection(heading)
   const t=boat?sailing.heading:riding?riding.heading:Math.atan2(heading.x,heading.z)
   const yaw=t-Math.PI
   c.clearRect(0,0,392,392)
   c.fillStyle='#4f8d98';c.fillRect(0,0,392,392)
   c.save();c.translate(196,196)
   c.rotate(yaw);c.scale(m,m);c.translate(-p.x,-p.z)
   c.drawImage(sheet,-320,-240,640,480)
   const draw=(pts,hue,w)=>{
    c.beginPath()
    for(let [x,z]of pts)c.lineTo(x,z)
    c.lineWidth=w/m;c.strokeStyle=hue;c.stroke()
   }
   c.lineJoin=c.lineCap='round'
   if(line){
    c.setLineDash([5/m,7/m]);draw([pt,line.points[0]],'#674b40',4)
    c.setLineDash([]);draw(line.points,'#526052',13);draw(line.points,'#ffb43e',8)
   }
   if(boat&&sailing.target){
    c.setLineDash([8/m,6/m]);draw([pt,...sailing.route.map(s=>[s.x,s.z])],'#ffe29d',5);c.setLineDash([])
   }
   function circle(x,z,r,clr){
    c.beginPath();c.arc(x,z,r/m,0,6.284)
    c.fillStyle=clr;c.fill();c.lineWidth=3/m;c.strokeStyle='#fff7df';c.stroke()
   }
   for(let a of data.places){
    const [x,,z]=a.at
    if(Math.abs(x-p.x)>radius||Math.abs(z-p.z)>radius)continue
    const focus=!boat&&dest===a
    circle(x,z,focus?15:7,focus?'#cc5622':'#32685e')
   }
   for(let b of berths)circle(b.x,185,10,'#146d79')
   let parked=lastParked()
   if(!boat&&parked)circle(parked.x,parked.z,10,'#3375a2')
   c.restore()
   c.save();c.translate(196,196)
   if(boat||riding){
    c.rotate(yaw-Math.atan2(-heading.x,-heading.z))
    const mask=c.createRadialGradient(0,0,14,0,0,179)
    mask.addColorStop(0,'#fffce9e0');mask.addColorStop(1,'#fffce900')
    c.beginPath();c.moveTo(0,0);c.arc(0,0,182,-2.147,-.994);c.closePath();c.fillStyle=mask;c.fill()
   }
   c.restore()
   c.beginPath();c.moveTo(196,169);c.lineTo(215,215);c.lineTo(196,205);c.lineTo(177,215);c.closePath()
   c.fillStyle='#163d43';c.fill();c.lineWidth=4;c.strokeStyle='#fffbe9';c.stroke()
   north.style.left=(50+42*Math.sin(yaw))+'%';north.style.top=(50-42*Math.cos(yaw))+'%'
   $('#turn').hidden=!line;manualClear.hidden=!manual
   if(!line)return
   const end=dest.at,near=Math.hypot(p.x-end[0],p.z-end[2]),turn=line.turn
   let text='Ahead on '+(line.leg?.name||dest.zone),distance=Math.round(line.meters)+' m'
   if(line.lead>8.63)text='Head to the highlighted street'
   else if(near<7.1||line.meters<6.79){
    text=riding?'Park with B to explore':'You’ve arrived'
    if(manual&&near<5.3){pin(null,true);journal.toast(dest.name+'　·　'+text,2300)}
   }
   else if(turn){
    const road=turn.next.kind==='entry'?'entrance':turn.next.name
    text=(turn.way==='left'?'↰  Left':'↱  Right')+' in '+Math.round(turn.meters)+' m　·　'+road
   }
   if(riding&&line.points.length>1&&near>7){
    let q=line.points.find(x=>point(pt,x)>4)
    if(q&&((q[0]-p.x)*Math.sin(t)+(q[1]-p.z)*Math.cos(t))<-.57*point(pt,q))text='↶  Turn around when clear'
   }
   if(line.steps&&riding)text='Park with B for the steps'
   left.textContent=distance;street.textContent=dest.name;cue.textContent=text
 }
 return {pin,render,rotate,get manual(){return manual},get route(){return route},get mode(){return mode}}
}

