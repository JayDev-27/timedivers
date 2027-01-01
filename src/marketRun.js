// A short free-roam errand, entirely separate from the case sleeves.
import {T,v,pi,scene,camera} from './engine.js'
import {riding} from './cycling.js'
import {player} from './actor.js'
import {goods,sample} from './produce.js'
import {baskets} from './fishmarket.js'
import {sound} from './sound.js'
import {fabricate} from './fabricate.js'
const $=s=>document.querySelector(s)
const pantry='egret-market-v1',ray=v(),vec=v(),marker=v()
const fruit=id=>[0,2,3,10].includes(id),sea=id=>[6,7,11].includes(id)
const food=id=>goods[id][1].toLowerCase()
function createBag(){
 const g=fabricate()
 g.round(0,.893,.216,.282,.224,.22,0xbd7e3d)
 for(let i=0;i<4;i++){
  g.box(0,.997+i*.008,.213,.299+i*.003,.011,.237+i*.003,0xd59d5f)
 }
 for(let s of [-1,1])g.curve([[-.064,1.007,.216+s*.099],[-.059,1.117,.216+s*.129],[0,1.14,.216+s*.135],[.059,1.117,.216+s*.129],[.064,1.007,.216+s*.099]],.0047,0xe9cf93,16)
 g.box(0,.947,.329,.099,.126,.004,0xf9dda4)
 g.hoop(0,.961,.334,.035,.004,0xb54628,null,16)
 for(let i=0;i<3;i++)g.box(0,.916-.009*i,.334,.074,.004,.003,0x723423)
 return g.mesh('Paper bag • Eight Basket')
}
function mealModel(list){
 const g=fabricate(),sweet=list.every(fruit),broth=sweet?0xffd881:list.some(sea)?0xc9622e:0xe7a634
 // Bowl with a flared foot, floating scallions and three distinct toppings.
 const china=0xfef4d4,blue=0x3c7880
 const bowl=new T.LatheGeometry([[0,0],[.045,0],[.045,.007],[.059,.014],[.081,.032],[.10,.062],[.104,.077],[.1,.078],[.096,.068],[0,.067]].map(p=>new T.Vector2(...p)),38)
 g.append(bowl,0,0,0,1,1,1,china);bowl.dispose()
 for(let [r,y]of [[.046,.005],[.101,.066],[.103,.075]])g.hoop(0,y,0,r,.002,blue,[pi/2,0,0],37)
 g.rod([0,.064,0],[0,.071,0],.098,broth,true)
 if(!sweet){
  for(let i=0;i<17;i++){
   const a=i*2.4
   g.hoop(Math.cos(a)*.057,.073+.002*Math.sin(a),Math.sin(a)*.057,.028,.003,0xffdf8c,[pi/2-.051,a,.025*i],18)
   g.orb(Math.cos(a)*.081,.079,Math.sin(a)*.081,.005,.002,.003,0x4d8836)
  }
  for(let s of [-1,1])g.rod([.061,.068,.028+s*.008],[.109,.207,.054+s*.017],.003,0x683728,true)
 }else{
  g.rod([-.041,.062,.03],[-.089,.17,.061],.006,china,true)
 }
 const dish=g.mesh('Copper Spoon • today’s bowl')
 dish.frustumCulled=false;dish.castShadow=false
 for(let [j,id]of list.entries()){
  let piece=sample(id),a=j*2.094+.541
  piece.position.set(.046*Math.sin(a),.087,.046*Math.cos(a))
  piece.rotation.set(.108,a+.825,.275)
  piece.scale.setScalar(Math.min(.68,.072/(goods[id][6]*(sea(id)?2.04:id===4||id===5||id===8?2.09:1.2))))
  dish.add(piece)
 }
 return dish
}
export function marketRun({guide,toast,redraw}){
 let chosen=[],completed=[],bag,trip=null,placed
 try{
  const saved=JSON.parse(localStorage.getItem(pantry))
  if(Array.isArray(saved?.chosen))chosen=[...new Set(saved.chosen.filter(n=>Number.isInteger(n)&&goods[n]))].slice(0,3)
  if(Array.isArray(saved?.completed))completed=saved.completed.filter(s=>typeof s==='string'&&/^\d+-\d+-\d+$/.test(s))
 }catch{}
 const chip=document.createElement('aside')
 chip.id='basket';chip.hidden=true
 $('#hud').append(chip)
 const ring=document.createElement('div')
 ring.id='pickRing';ring.hidden=true;$('#hud').append(ring)
 function refresh(){
  try{localStorage.setItem(pantry,JSON.stringify({chosen,completed}))}catch{}
  chip.hidden=!chosen.length
  chip.innerHTML='<div><strong>Eight Basket</strong><span>'+chosen.length+' / 3</span></div><p>'+chosen.map(id=>'<button title="Put back '+food(id)+'" data-remove="'+id+'">'+goods[id][1]+' <span>×</span></button>').join('')+'</p><button data-where>'+(chosen.length===3?'Cook at Copper Spoon':'Choose three ingredients')+'　↗</button>'
  if(bag)bag.removeFromParent()
  bag=null
  redraw()
 }
 chip.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.hasAttribute('data-remove'))change(+b.dataset.remove)
  else{guide.pin(chosen.length===3?'L03':'L04');trip=guide.manual}
 }
 function change(id){
  if(chosen.includes(id)){
   chosen=chosen.filter(i=>i!==id);sound('page')
   if(trip&&guide.manual===trip)guide.pin(null,true)
   trip=null
  }else{
   if(chosen.length===3){toast('Your basket is full. Remove an ingredient or take it to Copper Spoon.');return}
   chosen.push(id);sound('cup')
   if(chosen.length===1)toast('Choose three things for Mei to cook. Tap an ingredient to put it back.',3100)
   if(chosen.length===3){
    if(!guide.manual||guide.manual.id==='L04'){guide.pin('L03',true);trip=guide.manual}
    toast('Take your basket east to Copper Spoon on Salt Street.',2400)
   }
  }
  refresh()
 }
 function tick(dive){
  if(riding&&chosen.length){
   if(!bag){
    bag=createBag()
    for(let [i,id]of chosen.entries()){
     const m=sample(id)
     m.position.set((i-1)*.086,1.027,.211+(i%2)*.043)
     m.scale.setScalar(Math.min(.88,.113/goods[id][6]))
     m.rotation.set(id===2||id===8||id===4||id===5||sea(id)?-1.346:.12,.045*i,-.343*(i-1))
     bag.add(m)
    }
   }
   const rack=riding.motor?riding.root:riding.handle
   if(bag.parent!==rack){
    rack.add(bag)
    if(riding.motor)bag.position.set(0,.105,-1.037)
    else bag.position.set(0,0,0)
   }
  }else if(bag?.parent)bag.removeFromParent()
  chip.hidden=!chosen.length||dive
  ring.hidden=true
 }
 function near(){
  if(player.x< -127||player.x> -84||player.z< -19.4||player.z>1.253||Math.abs(player.y-1.13)>.661)return
  camera.getWorldDirection(ray)
  let best=3.131,item
  for(let b of baskets){
   if(player.z-b.z<.34||player.z-b.z>2.814||Math.abs(player.x-b.x)>2.57)continue
   const d=vec.set(b.x,b.y,b.z).sub(player).length(),cs=vec.normalize().dot(ray)
   if(cs<.09)continue
   marker.set(b.x,b.y,b.z).project(camera)
   if(marker.z>1||marker.z<0||Math.abs(marker.x)>.91||Math.abs(marker.y)>.819)continue
   const score=d*.376+(1-cs)*.931+Math.abs(marker.x)*2.87+Math.abs(marker.y)*.36
   if(score<best){best=score;item=b}
  }
  if(!item)return
  marker.set(item.x,item.y+.063,item.z).project(camera)
  ring.style.transform='translate(-50%,-50%)'
  ring.style.left=50+50*marker.x+'%';ring.style.top=50-50*marker.y+'%';ring.hidden=false
  const verb=(chosen.includes(item.id)?'Put back ':'Pack ')+food(item.id)
  return {kind:'basket',id:item.id,verb}
 }
 function special(){
  if(chosen.length!==3)return
  const sweet=chosen.every(fruit),fish=chosen.some(sea)
  const dish=sweet?'Chilled fruit in honey':fish?'Day-boat noodles':'Market noodles'
  const recipe=[...chosen].sort((a,b)=>a-b).join('-')
  const text='Mei '+(sweet?'sets out a cold bowl':'lifts the lid')+'. “'+(completed.includes(recipe)?'I remember this one.':fish?'You got to the boats before I did.':sweet?'There’s ice left in the back.':'I’ll put the kettle on.')+'” '+goods[chosen[0]][1]+', '+food(chosen[1])+' and '+food(chosen[2])+'.'
  return [dish,text,0xc4803a]
 }
 function cook(){
   if(chosen.length!==3)return
   const item=mealModel(chosen)
   const recipe=[...chosen].sort((a,b)=>a-b).join('-')
   if(!completed.includes(recipe))completed.push(recipe)
   if(trip&&guide.manual===trip)guide.pin(null,true)
   trip=null
   chosen=[];refresh()
   if(placed){scene.remove(placed);placed.geometry.dispose()}
   placed=item.clone(true)
   placed.position.set(-37.47,.837,-3.73)
   placed.rotation.y=-.4
   placed.userData.detail=[-37,-3.7,32]
   scene.add(item,placed)
   return item
 }
 refresh()
 return {tick,near,change,special,cook,get items(){return chosen.slice()},get made(){return completed.length}}
}
