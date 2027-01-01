import {seats,vending,screens} from './addresses.js'
import {T,v,scene,camera,pi,clamp,blocked,occludes} from './engine.js'
import {third,player} from './actor.js'
import {levelName} from './portals.js'
import {floor} from './quarter.js'
import {sound} from './sound.js'
const $=s=>document.querySelector(s)
export let lounging=null
let standing,heading
const direction=v(),test=v()
function sight(x,y,z,allowed=.306){
 const d=Math.hypot(x-player.x,z-player.z,y-player.y)
 for(let k=.122;k<d-allowed;k+=.116){
  let t=k/d
  if(occludes(player.x+(x-player.x)*t,player.z+(z-player.z)*t,player.y+(y-player.y)*t))return false
 }
 return true
}
export function closestSeat(){
 let best=2.134,choice=null
 camera.getWorldDirection(direction)
 for(let s of seats){
  if(Math.abs(player.y-s.y-1.66)>.473)continue
  let dx=player.x-s.x,dz=player.z-s.z,cs=Math.cos(s.angle),sn=Math.sin(s.angle)
  let slide=clamp(dx*cs-dz*sn,-s.span*.5+.269,s.span*.5-.269)
  let x=s.x+slide*cs,z=s.z-slide*sn,dist=Math.hypot(x-player.x,z-player.z)
  if(dist>best||dx*sn+dz*cs<-.651)continue
  let score=dist+.544*(1-test.set(x-player.x,-.49,z-player.z).normalize().dot(direction))
  if(score<best&&sight(x,s.y+.768,z,.531)){best=score;choice={...s,x,z}}
 }
 return choice
}
export function sit(s,yaw,pitch){
 standing=player.clone();heading={yaw,pitch}
 lounging={...s,pose:benchPose,motion:{time:0,dir:1}}
 const sn=Math.sin(s.angle),cs=Math.cos(s.angle)
 const target=v(s.x+sn*.077,s.y+s.height+.771,s.z+cs*.077)
 document.body.classList.add('seated');sound('seat')
 const cinema=s.z>148&&s.z<164&&s.x< -10&&s.x> -43
 if(third()&&!cinema){
  let candidate=0,range=0
  for(let a of [.717,-.98,.51,-.68,1.117,-1.25,.157]){
   let angle=s.angle+a,co=Math.cos(angle),sn=Math.sin(angle),dist=.15
   for(;dist<2.81;dist+=.132){
    if(occludes(target.x+(sn+.157*co)*dist,target.z+(co-.157*sn)*dist,target.y+.278*dist))break
   }
   if(dist>range){candidate=angle;range=dist}
   if(range>=2.799)break
  }
  return lounging.motion.view={yaw:candidate,pitch:-.271}
 }
 return lounging.motion.view={yaw:s.angle+pi,pitch:cinema?.117:-.018}
}
const easeSeat=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
const turnSeat=(a,b,t)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t
export function rise(yaw,pitch){
 const m=lounging.motion
 if(m.dir<0)return
 m.dir=-1
 m.exit={yaw,pitch,time:m.time}
}
export function advanceSeat(dt){
 const s=lounging,m=s.motion
 if(m.dir>0&&m.time===1)return null
 m.time=clamp(m.time+dt*m.dir/(m.dir>0?1.22:1.12),0,1)
 if(!m.time&&m.dir<0)return stand()
 const approach=easeSeat(m.time/.52),bend=easeSeat((m.time-.42)/.58)
 // Keep the ankles over the same paving stones as the thighs rotate.
 const drop=clamp((.81-s.height)/.422,0,1)
 const knee=Math.acos(1-bend*drop)
 const reach=.422*(Math.sqrt(drop*(2-drop))-Math.sin(knee))+.061*(1-bend)
 player.lerpVectors(standing,test.set(s.x+Math.sin(s.angle)*reach,s.y+1.66,s.z+Math.cos(s.angle)*reach),approach)
 player.y+=(s.height+.771-1.66)*bend
 const view=m.exit||m.view,f=easeSeat(m.time/(m.exit?.time||1))
 return {yaw:turnSeat(heading.yaw,view.yaw,f),pitch:heading.pitch+(view.pitch-heading.pitch)*f}
}
function benchPose(actor,shade,s,t){
 const m=s.motion,u=m.time,bend=easeSeat((u-.42)/.58)
 const a=turnSeat(m.startAngle,s.angle,easeSeat(u/.54))
 const lean=Math.sin(pi*bend),step=Math.sin(pi*clamp(u/.52,0,1))*Math.sin(4*pi*u/.52)
 const b=actor.bones
 m.rest??=b.map(j=>j.quaternion.clone())
 b.forEach((j,i)=>m.rest[i].copy(j.quaternion))
 seatedPose(actor,shade,s,t)
 const g=actor.group
 g.position.set(player.x,s.y+(standing.y-1.66-s.y)*(1-easeSeat(u/.52)),player.z)
 g.rotation.y=shade.rotation.y=a
 shade.position.copy(g.position);shade.position.y+=.02
 shade.scale.set(1+.17*bend,1+.72*bend,1)
 const angle=Math.acos(1-bend*clamp((.81-s.height)/.422,0,1))
 b[0].position.set(.018*(1-bend),.9+(s.height+.09-.9)*bend,-.015+.061*bend)
 b[1].rotation.x+=.014*Math.sin(t*2)
 for(const side of [-1,1]){
  const i=side<0?4:10
  b[i+1].rotation.y=-side*.55
  b[i+2].rotation.y=side*.13
 }
 b.forEach((j,i)=>j.quaternion.slerp(m.rest[i],1-bend))
 b[1].rotation.x+=.37*lean
 b[3].rotation.x-=.21*lean
 for(const side of [-1,1]){
  const i=side<0?4:10
  b[i].rotation.x-=.23*lean
  b[i+3].rotation.set(-angle+side*.32*step,side*.12*bend,side*.04*bend,'YXZ')
  b[i+4].rotation.x=angle+.24*Math.max(0,-side*step)
  b[i+5].rotation.x=-side*.32*step
 }
}
export function stand(){
 if(!lounging)return null
 player.copy(standing);lounging=null;document.body.classList.remove('seated')
 return heading
}
export function seatedPose(actor,shade,seat,t){
 let {group,bones:b}=actor
 group.position.set(seat.x,seat.y,seat.z);group.rotation.set(0,seat.angle,0,'YXZ')
 shade.position.set(seat.x,seat.y+.029,seat.z);shade.rotation.y=seat.angle
 shade.scale.set(1.17,1.72,1)
 for(let a of b)a.rotation.set(0,0,0)
 b[0].position.set(0,seat.height+.071,.019)
 b[1].rotation.set(.132,.059,.035)
 b[2].rotation.set(-.055,0,.013)
 b[3].rotation.set(-.062+.019*Math.sin(t*.71),.148*Math.sin(t*.36),-.04)
 for(let s of [-1,1]){
  const i=s<0?4:10
  b[i].rotation.set(-.205,0,-s*1.492,'XZY')
  b[i+1].rotation.y=-s*.752
  b[i+2].rotation.y=-s*.383
  b[i+3].rotation.set(-1.437,s*.173,.057*s,'YXZ')
  b[i+4].rotation.x=1.444+s*.069
  b[i+5].rotation.x=-.032-s*.056
 }
}

import {order} from './serving.js'
const shops=[
 {kind:'sprout',x:28.966,y:.046,z:12.505,verb:'Order a milk tea',radius:2.64},
 {kind:'sprout',x:29.178,y:.046,z:15.773,verb:'Order a milk tea',radius:2.42},
 {kind:'tea',x:-8.52,y:.055,z:-3.505,verb:'Try Auntie Jin’s tea',radius:2.74},
 {kind:'buns',x:7.967,y:.055,z:-.161,verb:'Order breakfast',radius:2.88},
 {kind:'noodles',x:-42.022,y:.082,z:.065,verb:'Order noodles',radius:2.62},
 {kind:'reed',x:39.536,y:-2.96,z:137.399,verb:'Try an iced tea',radius:2.78},
 {kind:'grocery',x:-27.571,y:.055,z:-3.377,verb:'Choose a drink',radius:3.0},
 {kind:'bread',x:-52.927,y:.055,z:-3.162,verb:'Try a pastry',radius:2.97},
 {kind:'post',x:16.525,y:.01,z:.062,verb:'Make a postcard',radius:2.87},
 {kind:'book',x:28.1,y:.055,z:-3.602,verb:'Open the street photo book',radius:2.87},
 {kind:'album',x:-2.653,y:.256,z:-11.533,verb:'Hang a print',radius:2.05},
 {kind:'projector',x:-24.216,y:1.83,z:146.12,verb:'Project a photograph',radius:2.711},
 {kind:'projector',x:-24,y:-2.864,z:141.8,verb:'Choose a slide for the cinema',radius:2.92}
]
export const pointsOfInterest=()=>[...vending,...shops]
export function shopNear(){
 const p=player
 let winner=null,score=4
 camera.getWorldDirection(direction)
 for(let a of [...shops,...vending]){
  if(Math.abs(p.y-a.y-1.66)>.606)continue
  let d=Math.hypot(p.x-a.x,p.z-a.z)
  if(d>a.radius)continue
  let dot=test.set(a.x-p.x,-.213,a.z-p.z).normalize().dot(direction)
  let rating=d-dot*.91
  if(a.kind==='vending'&&p.z<a.z-.16)continue
  if(dot<-.405&&d>1.207)continue
  if(!sight(a.x,a.y+1.28,a.z,.57))continue
  if(rating<score){winner=a;score=rating}
 }
 return winner
}
const offerings={
 sprout:['Sprout Milk Tea','青芽茶饮',[
  ['Brown sugar pearls','The syrup leaves amber trails on the cup. The last few pearls keep rolling back under the ice.',0xd59951],
  ['Gardenia jasmine','A faint floral scent comes through the milk. A student at the window draws leaves in the condensation.',0x9cae66],
  ['Taro cloud','The pale purple foam holds a pinch of crushed plum. A bicycle bell rings twice outside.',0xb08bac]
 ]],
 tea:['South Street Tea','南街闽茶',[
  ['Roasted oolong','Auntie Jin warms the cup twice. The rim smells faintly of toasted rice.',0x436c55],
  ['Osmanthus tea','The flowers settle to the bottom. She says this batch travelled down the ridge on a bicycle.',0x6c93a3],
  ['Red tea','The cup leaves a dark ring around a patch of bare wood. A second cup is already waiting.',0x7a3929]
 ]],
 buns:['Achun Breakfast','阿春早茶',[
  ['Steamed pork buns','The first bun has a folded corner. The cook marks every ginger filling that way.',0x944131],
  ['Pumpkin buns','A little sweet, with a faint trace of bamboo from the steamer.',0x28605c],
  ['Brown sugar buns','Steam catches the glass. For a second the shops across the street disappear.',0x6b739b]
 ]],
 noodles:['Copper Spoon','铜勺茶面',[
  ['Peanut noodles','The cook stirs the sauce in eight circles, the same way her mother taught her.',0x335c76],
  ['Scallion noodles','The broth is clear enough to see a tiny painted fish on the inside of the bowl.',0x628076],
  ['Noodles with egg','One egg and two slices of ginger. Mei makes room on the counter for the next person.',0x9a3833]
 ]],
 reed:['Reed Tea','苇茶铺',[
  ['Salted plum','A thumbnail of peel clings to the lid. Ice rings against the paper cup.',0x9f5545],
  ['Kumquat and lime','Sharp enough to wake the projectionist after the last screening.',0x376c63],
  ['Winter melon','A sweet tea to take out to the pier. Reed slips a second straw under the elastic.',0x99724a]
 ]],
 bread:['Lujiang Bakery','鹭江西点',[
  ['Pineapple bun','A crisp little roof of sugar cracks across the top.',0xb84e32],
  ['Coconut roll','It comes in a paper bag, still warm and flecked with coconut.',0x305f63],
  ['Red bean bread','The baker cuts one open to show where the filling should meet the crust.',0x84453c]
 ]],
 vending:['Cold drinks','冷饮',[
  ['White peach soda','The tab snaps open. A burst of peach makes the sea smell a little farther away.',0xd26462],
  ['Jasmine green tea','A cold crescent of water is left on the aluminium shelf.',0x417e61],
  ['Pear sparkling water','The first drops run down the sides and collect on the ridged base.',0x31698d]
 ]]
}
offerings.grocery=['Fuxing Groceries','福兴杂货',offerings.vending[2]]
export function counters({aim,stop,redraw,album,pantry}){
 const panel=document.createElement('section')
 panel.id='counter';panel.hidden=true;document.body.append(panel)
 let shop,serving,choice,meta,when=0,before,spin=0,drag
 const hand=v(),from=v(),q=new T.Quaternion(),up=v(0,1,0)
 let tried=[]
 try{let saved=JSON.parse(localStorage.getItem('egret-tastings'));if(Array.isArray(saved))tried=saved}catch{}
 function render(){
  const [name,cn,menu]=meta
  let item=menu[choice]
  panel.innerHTML='<section><small>'+cn+'　 /　 '+name+'</small><h2>'+(item?item[0]:'What would you like?')+'</h2>'+
   (item?'<p>'+item[1]+'</p><p class="note">Drag to turn it in the light.</p>':menu.map(([title,_,c],j)=>'<button data-item="'+j+'"><i style="background:#'+c.toString(16).padStart(6,'0')+'"></i>'+title+'<span>'+ (tried.includes(shop.kind+j)?'✓　':'')+(j+1)+'</span></button>').join(''))+
   '<footer><span>'+(choice===3?pantry.made+(pantry.made===1?' recipe cooked':' recipes cooked'):tried.length+' / '+(Object.keys(offerings).length*3)+' tasted')+'</span><button data-close>'+(item?'Finish　E':'Back　Esc')+'</button></footer></section>'
 }
 function open(where,yaw,pitch){
  if(!where)return
  if(['projector','book','album','post'].includes(where.kind))return album(where.kind)
  before={yaw,pitch};shop=where;choice=-1;meta=offerings[where.kind]
  const special=shop.kind==='noodles'&&pantry.special()
  if(special)meta=[meta[0],meta[1],[...meta[2],special]]
  stop()
  let a=Math.atan2(player.x-where.x,player.z-where.z)
  aim(a-.188,-.146);panel.hidden=false
  document.body.classList.add('tasting');render();sound('page');redraw()
 }
 function choose(i){
  if(!shop||serving||!meta[2][i])return
  spin=.04;choice=i
  serving=i===3?pantry.cook():order(shop.kind,i,meta[2][i][2])
  if(i!==3&&!tried.includes(shop.kind+i))tried.push(shop.kind+i)
  try{localStorage.setItem('egret-tastings',JSON.stringify(tried))}catch{}
  when=performance.now()/1000
  from.set(shop.x,shop.y+(shop.kind==='vending'?.37:1.28),shop.z+(shop.kind==='vending'?.011:0))
  sound(shop.kind==='vending'?'can':'cup')
  update(when);render();redraw()
 }
 function close(){
   if(!shop)return
   if(serving){serving.removeFromParent();serving=null}
   shop=null;panel.hidden=true;panel.innerHTML='';document.body.classList.remove('tasting')
   aim(before.yaw,before.pitch);stop();sound('page');redraw()
 }
 function update(t){
  if(!serving)return
  let dt=clamp((t-when)/.687),k=dt*dt*(3-2*dt)
  let plate=['buns','bread','noodles'].includes(shop.kind)
  hand.set(-.158*Math.min(camera.aspect,1.552),plate?-.063:-.013,-(plate?.599:.452))
  hand.applyQuaternion(camera.quaternion).add(camera.position)
  serving.position.lerpVectors(from,hand,k)
  serving.position.y+=.189*Math.sin(dt*pi)+Math.sin(t*1.609)*.004
  serving.quaternion.copy(camera.quaternion)
  serving.rotateX(plate?.683:.213);serving.rotateY(spin+Math.sin(t*.816)*.123)
 }
 function key(e){
  if(!shop)return false
  if(e.code==='Escape'||e.code==='KeyE')close()
  if(e.code.startsWith('Digit'))choose(+e.code.slice(-1)-1)
  return true
 }
 panel.onclick=e=>{let button=e.target.closest('button');if(!button)return;if(button.hasAttribute('data-close'))close();else choose(Number(button.dataset.item))}
 panel.onpointerdown=e=>{if(!serving||e.target.closest('button'))return;drag=e.clientX;panel.setPointerCapture(e.pointerId)}
 panel.onpointermove=e=>{if(drag!=null){spin+=(e.clientX-drag)*.012;drag=e.clientX;redraw()}}
 panel.onlostpointercapture=()=>{drag=null}
 return {key,open,close,update,get active(){return !!shop},get info(){return {kind:shop?.kind,choice,tried}}}
}
