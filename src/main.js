import {cast,lines} from './lines.js'
import {say,openVoices,voiceReport} from './dialogue.js'
import {footstep,footing,footAudio} from './foley.js'
import {stride,advance,planted} from './stride.js'
import {covered} from './downpour.js'
import {openLibrary} from './library.js'
import {groupPhoto} from './groupPhoto.js'
import {lensControls} from './viewfinder.js'
import {intake,reprise} from './episodes.js'
import {tickTraces} from './traces/start.js'
import {macroLens} from './macro.js'
import {clockTick,clockTime,rewindClock} from './dials.js'
import {studioLink} from './channel.js'
import {handclap,connect} from './drama.js'
import {partnership} from './partners.js'
import {nextPeriod,timeChange,movingLight,evolve,studioBounce} from './climate.js'
import {controlsHUD} from './instruments.js'
import {prefs} from './preferences.js'
import {front} from './front.js'
import {pauseMenu} from './pause.js'
import {configureDirector,direct,directKey,directing} from './director.js'
import {bindMouse} from './mouse.js'
import {gantry,footbridge} from './gantry.js'
import {guildhall,guildLevel} from './guildhall.js'
import {hospital} from './hospital.js'
import {precinct} from './precinct.js'
import {controlRoom} from './watch.js'
import {nearObject,useObject,inMotion,localStops} from './fieldwork.js'
import {sprout} from './sprout.js'
import {letter} from './letter.js'
import {balcony,upper} from './balcony.js'
import {press as newsstand} from './press.js'
import {promenade} from './esplanade.js'
import {seaside} from './palms.js'
import {marketRun} from './marketRun.js'
import {kitchens,boil} from './steam.js'
import {windowShopping} from './produce.js'
import {transit,passenger,coach,busKey,busNear,catchBus,busView,getOff,busExit,obstructs,updateBus} from './transit.js'
import {calls} from './clockroad.js'
import {streetGuide} from './locator.js'
import {boatyard,boatClock,boatKeys,berths,sailing,pierNear,embark,abandon,pilot} from './launch.js'
import {moveSky} from './daylight.js'
import {oldtown} from './oldtown.js'
import {cabinet} from './album.js'
import {closestSeat,lounging,sit,stand,rise,advanceSeat,counters,shopNear} from './leisure.js'
import {freeThrow,inCourt,practice} from "./court.js"
import {weather,rainWard,rainClock,changeWeather,forceWetFrame} from "./downpour.js"
import {shops} from "./shopfront.js"
import {fleet,riding,park,mount,cycleNear,cycleStep,cycleBlocks,setupBikes} from './cycling.js'
import {growBorders,gardenWind} from './understory.js'
import {streetCast,publicLife,occupied,neighbour,assignment,castList} from './neighbours.js'
import {publicSpace} from './parks.js'
import {outerHarbour,horizon} from './skyline.js'
import {grow,wind} from './flora.js'
import {atelier,sideLight} from './studio.js'
import {investigation} from './journal.js'
import {startEcho,endEcho,afterCase} from './echo.js'
import {sound} from './sound.js'
import {T,scene,camera,renderer,canvas,sun,visibleSectors,streamProps,lightPool,blocked,v,clamp,pi} from './engine.js'
import {player,teleport,third,changeView,track,chooseRole,currentRole,isReader,playableCast} from './actor.js'
import {studio,ground,height,floor} from './quarter.js'
import {northBank} from './north.js'
import {eastRail} from './rail.js'
import {southBank} from './tide.js'
import {westPier} from './west.js'
import {eastRise} from './ridge.js'
import {streetLife} from './salt.js'
import {districtMap} from './map.js'
import {paths,coastline} from './roads.js'
import {closestLift,useLift,clearLevel,inside,changeFloor,enterLevel,levelName} from './portals.js'
import {waterfront,tide,closeToWater} from './harbor.js'
import {draw,profile,prepareCast} from './film.js'
import {lane} from './lane.js'
import {blocks} from './city.js'
const $=s=>document.querySelector(s)
const intro=window.opening.launch
const load=async(n,text)=>{
 window.opening.progress(n,text)
 await new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)))
}
await load(9,'Opening the case files')
const [data,cases,evidence,proofs]=await Promise.all([
 ...['district','cases','evidence','reconstructions'].map(name=>fetch('plan/data/'+name+'.json').then(r=>r.json())),
 openLibrary().then(openVoices)
])
await load(17,'Building the old town')
rainWard(data);studio();lane();blocks(data);streetLife()
await load(25,'Following the coast')
eastRise();westPier();southBank();eastRail();northBank();paths(data);coastline();waterfront()
await load(34,'Lighting the studio')
atelier();outerHarbour();horizon(0);publicSpace(data,evidence);shops();oldtown()
newsstand();balcony();letter();sprout();precinct();hospital();guildhall();const crane=gantry()
await load(43,'Planting the streets')
ground(data);promenade();grow();growBorders()
await load(52,'Meeting the neighbours')
streetCast(evidence);kitchens()
const keys=new Set(),params=new URLSearchParams(location.search)
let hud,hoops,service,photos,localAction,watch,viewing=null,scopeReturn=null
let dirty=10,yaw=0,pitch=0,drag=null,lens=false,period=0
const look=(x,z,tx,ty,tz,asThird)=>{
 crane.leave();watch?.leave()
 if(passenger)getOff()
 if(sailing)abandon()
 leavePrint()
 if(hoops?.active)hoops.end()
 if(lounging)stand()
 if(riding)park(true)
 redraw();camera.position.set(x,floor(x,z)+1.66,z)
 const p=camera.position
 yaw=Math.atan2(x-tx,z-tz);pitch=Math.atan2(ty-p.y,Math.hypot(tx-x,tz-z))
 teleport(x,z,yaw)
 if(third()&&!lens)pitch=asThird??clamp(pitch*.40-.061,-.236,.139)
}
function studioHome(){clearLevel();look(-1.975,-12.321,-3.202,1.767,-13.571)}
function home(){clearLevel();if(third())look(4.527,8.248,-1.317,2.42,0,-.052);else look(5.82,10.65,-1.386,2.95,0)}
home()
const go=place=>{
 clearLevel()
 if(place.id==='L01')return home()
 if(place.view)return look(...place.view)
 const [x,y,z]=place.at,side=place.rect[1]===z?-1:1
 look(x,z+side*7,x,y+2.37,z)
}
function chooseView(){
 leavePrint()
 let atStart=Math.abs(player.x-5.82)<.055&&Math.abs(player.z-10.65)<.062
 changeView(yaw)?.then(redraw)
 if(passenger)return busView()
 if(atStart)home()
 if(third()&&!atStart)pitch=-.093
 redraw()
}
if(params.has('third')||!params.has('first')&&!params.has('view')&&!params.has('reader')&&!params.has('desk')&&!params.has('portrait'))chooseView()
if(params.get('level')==='yard'&&params.has('view'))enterLevel(footbridge)
if(params.get('level')==='assembly'&&params.has('view'))enterLevel(guildLevel)
if(params.get('level')==='gallery'&&params.has('view'))enterLevel(upper)
if(params.has('view'))look(...params.get('view').split(',').map(Number))
if(params.has('reader'))studioHome()
if(params.has('portrait'))look(-3.32,-12.446,-3.413,1.338,-11.538)
if(params.has('desk'))look(-1.829,-1.482,-2.413,1.775,-3.603)
if(params.has('place'))go(data.places.find(p=>p.id===params.get('place'))||data.places[0])
const map=$('#map')
let guide
const refreshMap=districtMap(data,cases,evidence,(p,pin)=>{
 if(p){
  if(pin)guide.pin(p)
  else {guide.pin(null,true);go(p);arrival()}
 }
 toggle()
})
function arrival(){const el=$('#pulse');el.className='';void el.offsetWidth;el.className='approach'}
function stop(){keys.clear();planted();drag=null;canvas.style.cursor='grab'}
configureDirector(stop)
function toggle(){
 if(hoops?.active)hoops.end()
 if(journal.inDive())return journal.current()
 zoom(false);redraw();map.hidden=!map.hidden;stop();if(!map.hidden)refreshMap(guide?.manual?.id||journal.navigation())
}
function light(requested,seconds=0,wet=weather()){
 const next=typeof requested==='number'
 period=next?clamp(Math.floor(requested)||0,0,4):nextPeriod(period)
 timeChange(period,wet,next?seconds:1.84)
 hud?.changed(period,weather());redraw()
}
if(intro)changeWeather(2)
if(params.has('rain'))changeWeather(params.get('rain')==='after'?2:1)
light(intro?3:clamp(Math.floor(+params.get('light'))||0,0,4))
const finder=lensControls({redraw,blocked:inputBlocked})
function zoom(on){
 const value=typeof on==='boolean'?on:!lens
 if(value===lens)return
 if(value&&viewing)leavePrint()
 if(value&&riding)park()
 if(value&&hoops?.active)hoops.end()
 if(value&&journal.inDive())return journal.current()
 if(!value&&scopeReturn){
  const s=scopeReturn;scopeReturn=null
  yaw=s.yaw;pitch=s.pitch;teleport(s.x,s.z,yaw)
 }
 redraw();lens=value;finder.enable(lens)
}
function face(x,z,tx,ty,tz){
 yaw=Math.atan2(x-tx,z-tz);pitch=clamp(Math.atan2(ty-player.y,Math.hypot(tx-x,tz-z)),-1.47,1.47)
 track(performance.now()/1000,.016,0,0,yaw,pitch,lens);camera.updateMatrixWorld();redraw()
}
let normalTime=0,normalWeather=0,normalView=false,normalReader=false,lookHold=0
const macro=macroLens(redraw)
const journal=investigation({
 macro,finder,
 cases,evidence,proofs,places:data.places,look,go,face,redraw,stop,lens:zoom,
 receive:(src,details)=>photos.receive(src,$('#name').textContent,$('.sector').textContent,['Afternoon','Noon','Dusk','Night','Dawn'][period],details),
 pin:p=>guide.pin(p),
 setRoute:id=>{$('#caseRoute').value=id;guide?.pin(null,true)},
 intake:(story,done)=>{
   clockTime(story);home();intake(team,story,light,()=>{home();done()})
 },
 returnShot:(story,state,done)=>reprise(team,story,state,done),
 studioHome,
 connect:opts=>{studioHome();connect(team,opts)},
 guide:found=>link.announce(found),
 repeat:()=>link.repeat(),
 stage:(f,a,photo,found)=>{
  normalTime=period;normalWeather=weather();normalView=third();normalReader=isReader()
  chooseRole(false);roleHUD(true)
  changeView(yaw,false);rewindClock(f)
  const hour=+f.answer.split(':')[0]
  const wet=f.id[1]==='6'?f.id==='06C'?1:2:f.id[1]==='5'?2:0
  light(hour>=20||hour<4?3:hour<9?4:hour>=18?2:0,0,wet)
  startEcho(f,a);assignment(f,a);link.start(f,a,photo,found)
 },
 unstage:()=>{chooseRole(normalReader);roleHUD(false);rewindClock();changeView(yaw,normalView);link.stop();assignment();endEcho();light(normalTime,0,normalWeather)},
 restoreWorld:afterCase,
 onCase:(story,state)=>{clockTime(story);afterCase(story,state)}, 
 flash:k=>{let p=$('#pulse');p.className='';void p.offsetWidth;p.className=k},
 render:()=>{track(performance.now()/1000,.016,0,0,yaw,pitch,lens);draw()}
})
function leavePrint(){
 if(!viewing)return
 viewing=null;camera.fov=61;camera.updateProjectionMatrix()
 pitch=clamp(pitch*.4,-.22,.079);document.body.classList.remove('projecting');redraw()
}
function viewPrint(target,frame,tx,ty,tz){
 zoom(false);clearLevel();look(...frame,tx,ty,tz)
 viewing=target
 pitch=Math.atan2(ty-player.y,Math.hypot(tx-player.x,tz-player.z))
 camera.fov=Math.min(82,Math.max(1,1.56/camera.aspect)*(target==='cinema'?49:28))
 camera.updateProjectionMatrix();document.body.classList.add('projecting')
}
const team=partnership({journal,album:openAlbum,redraw})
const link=studioLink(team,redraw)
const identity=$('#identity')
function roleHUD(inPrint=journal.inDive()){
 const role=currentRole(),to=role==='lu'?'cheng':'lu'
 identity.dataset.role=role
 identity.querySelector('span').textContent=cast[role]
 const hint=inPrint?'Read as Lu Guang':'Play as '+cast[to]
 $('#switchKey').firstChild.nodeValue=hint+' '
 identity.setAttribute('aria-label',hint+' (K)');identity.title=hint+' (K)'
}
function switchRole(){
 if(directing()||journal.isOpen()||lens||pause.active||title.active||!map.hidden||photos.active)return
 hud?.close()
 if(journal.inDive()){
  const shadowHour=period,shadowWeather=weather()
  link.read({relay:journal.relay,
    resume:()=>light(shadowHour,0,shadowWeather),
    studio:()=>light(normalTime,0,normalWeather)})
  return
 }
 chooseRole(!isReader());roleHUD()
 const who=currentRole(),line=lines[who].switch
 say(who,line,'role');journal.toast(cast[who]+'　·　'+line,1510)
 redraw()
}
$('#switchKey').onclick=identity.onclick=switchRole
chooseRole(params.has('lu'))
roleHUD()
guide=streetGuide(data,journal,toggle)
if(params.has('to'))guide.pin(params.get('to'))
photos=cabinet({restored:journal.restored,study:team.study,stop,redraw,toast:journal.toast,casePrints:journal.prints,
 project(){viewPrint('cinema',[-30.966,151.984],-26,1.92,167.073)},
 showMount(){viewPrint('lounge',[-2.837,-14.087],-2.786,2.403,-11.175)}
})
const sitting=groupPhoto({team,receive:photos.receive,period:()=>period,redraw,toast:journal.toast})
watch=controlRoom({redraw,stop,receive:photos.receive,period:()=>period})
if(params.has('crane')){
 enterLevel(footbridge);look(265.492,24.761,265.489,5.835,26.42)
 crane.enter({stop,redraw})
}
if(params.has('monitor')){
 clearLevel();look(96.364,35.816,96.328,1.881,40.741)
 const channel=clamp(Math.round(+params.get('monitor')||1)-1,0,5);watch.select(channel)
}
function openAlbum(intent){
 if(journal.inDive())return journal.toast('Return from the photograph first.')
 if(hoops?.active)hoops.end()
 photos.open(intent)
}
$('#albumKey').onclick=()=>openAlbum()
function aim(a,b){yaw=a;pitch=b;redraw()}
function leaveSeat(){if(lounging){let q=stand();aim(q.yaw,q.pitch);stop()}}
const pantry=marketRun({guide,toast:journal.toast,redraw})
service=counters({aim,stop,redraw,album:openAlbum,pantry})
function switchWeather(){
 if(journal.inDive())return
 const next=(weather()+1)%3
 light(period,1.744,next);journal.toast(['Clearing skies','Rain approaching','Rain easing'][next],1400)
}
$('#rainKey').onclick=switchWeather
$('#putAway').onclick=()=>zoom(false)
$('#playerKey').onclick=chooseView;$('#mapKey').onclick=toggle;$('#sunKey').onclick=()=>light();$('#lensKey').onclick=()=>zoom()
function takeBike(fromRack=false,override=null){
 if(passenger)return journal.toast('Get off at a stop before riding.')
 if(sailing)return journal.toast('Land before riding. Press E to return.')
 leavePrint();leaveSeat()
 if(hoops?.active)hoops.end()
 if(lens||journal.inDive())return journal.toast('Put away the camera and return to the street to ride.')
 stop()
 if(riding){park();return redraw()}
 if(mount(yaw,fromRack,override)){
  yaw=riding.heading-pi;pitch=-.13;lookHold=0
  if(!third())changeView(yaw,true)?.then(redraw)
 }
 redraw()
}
$('#bikeKey').onclick=()=>takeBike()
hoops=freeThrow({aim:(a,b)=>{yaw=a;pitch=b},stop,redraw})
function scope(x,z){
 scopeReturn={x:player.x,z:player.z,yaw,pitch}
 stop();zoom(true);look(x,z,-164,-.018,90)
 finder.telephoto();sound('request')
}
function interact(){
 if(finder.mounted)return zoom(false)
 if(viewing)return leavePrint()
 if(service.active)return service.close()
 if(hoops.active)return hoops.end()
 if(lounging)return rise(yaw,pitch)
 if(passenger)return busExit()
 if(sailing)return boatKeys({code:'KeyE'})
 if(riding)return takeBike()
 if(!lens&&!journal.inDive()&&localAction){
   const {kind}=localAction
   if(kind==='field')return useObject(localAction,{watch,scope,album:openAlbum,toast:journal.toast,redraw,stop,talk:journal.talk,player,light,sound})
   if(kind==='basket')return pantry.change(localAction.id)
   if(kind==='bus')return catchBus(localAction.call)
   if(kind==='pier')return embark(localAction.dock)
   if(kind==='hoops')return hoops.begin()
   if(kind==='cycle')return takeBike(true)
   if(kind==='seat'){
    sit(localAction,yaw,pitch);stop();return
   }
   if(kind==='talk')return journal.talk(localAction.who)
   return service.open(localAction,yaw,pitch)
 }
 let o=closestLift(player)
 if(o)useLift(o,look)
 else if(!journal.interact()&&(lens||!journal.talk(neighbour())))journal.toast('Press J to choose a case, or C for the camera.')
}
function prompt(){
 let el=$('#act')
 localAction=null
 if(viewing){el.textContent='E　·　Step away';return}
 if(directing()||crane.active||hoops.active||riding||sailing||service.active||passenger){el.textContent='';return}
 if(lounging){el.textContent=lens?'':'E　·　Stand up';return}
 if(lens||journal.inDive()||el.textContent)return
 let n=neighbour(),a=shopNear(),seat=closestSeat(),goods=pantry.near()
 const dock=pierNear(),call=busNear(),control=nearObject(player)
 if(control)localAction=control
 else if(dock)localAction={kind:'pier',dock,verb:'Board harbor launch'}
 else if(call&&(!seat||Math.hypot(player.x-seat.x,player.z-seat.z)>.79))localAction={kind:'bus',call,verb:'Ride 07 to '+(call.d>0?'East Line':'West Ferry')}
 else if(goods)localAction=goods
 else if(a?.kind==='noodles'&&pantry.special())localAction={...a,verb:'Cook your basket at Copper Spoon'}
 else if(n)localAction={kind:'talk',who:n,verb:'Talk to '+n.name}
 else if(a)localAction=a
 else if(cycleNear(player))localAction={kind:'cycle',verb:cycleNear(player).motor?'Ride scooter':'Ride bicycle'}
 else if(seat)localAction=seat
 else if(inCourt())localAction={kind:'hoops',verb:'Shoot hoops'}
 if(localAction)el.textContent='E　·　'+localAction.verb
 else if(player.y<3&&player.z<0&&Math.hypot(player.x+1.86,player.z+2.511)<3.61)el.textContent='E　·　Open case files'
}
$('#act').onclick=interact
const pause=pauseMenu({stop,redraw,journal,home:()=>{zoom(false);home()}})
hud=controlsHUD({pause,stop});hud.changed(period,weather())
const title=front({journal,cases,stop,settings:()=>pause.open(true),free(){
 journal.leave();changeWeather(0);light(0);home()
},prologue(){journal.opening(0)}})
window.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return
 if(!window.ready||directKey(e)||pause.key(e)||title.key(e)||e.repeat)return
 if(!map.hidden){if(!e.defaultPrevented&&(e.code==='Escape'||e.code==='KeyM'&&e.target?.tagName!=='INPUT'))toggle();return}
 if(crane.key(e)||watch.key(e)||photos.key(e)||service.key(e))return
 if(!journal.isOpen()&&!lens&&busKey(e))return
 if(!journal.isOpen()&&boatKeys(e))return
 if(hoops.key(e))return
 if(!journal.isOpen()&&!lens&&hud.key(e))return
 if(!journal.isOpen()&&finder.key(e))return
 if(journal.key(e))return
 if(e.code==='Escape'&&!lens&&!viewing&&!lounging){pause.open();return}
 if(e.code==='KeyK')return switchRole()
 if(e.code==='KeyP')return openAlbum()
 if(viewing&&['KeyW','KeyS','KeyD','KeyA','ArrowUp','ArrowDown','Escape'].includes(e.code))leavePrint()
 if(lounging&&['KeyW','KeyS','KeyD','KeyA','ArrowUp','ArrowDown','Escape'].includes(e.code)&&!(lens&&e.code==='Escape'))rise(yaw,pitch)
 if(finder.mounted&&['KeyW','KeyS','KeyD','KeyA','KeyB'].includes(e.code))zoom(false)
 if(e.code==='KeyB'){takeBike();return}
 if(riding&&e.code==='KeyH'){sound(riding.motor?'moped':'bell');return}
 if((riding||sailing)&&e.code==='Space')e.preventDefault()
 keys.add(e.code)
 if(e.code==='Space'&&lens){e.preventDefault();journal.shoot();return}
 if(e.code==='KeyM')toggle()
 if(e.code==='KeyN')guide.rotate()
 if(e.code==='KeyV'&&!lens)chooseView()
 if(e.code==='KeyT')light()
 if(e.code==='KeyY')switchWeather()
 if(e.code==='KeyC'||e.code==='Escape'&&lens)zoom()
 if(e.code==='KeyR'){zoom(false);home()}
 if(e.code==='KeyE')interact()
})
window.addEventListener('keyup',e=>{keys.delete(e.code);if(e.code==='Space'&&hoops.active)hoops.release()})
window.addEventListener('blur',()=>{keys.clear();drag=null;if(hoops.active)hoops.release()})
function clearDrag(){drag=null;canvas.style.cursor='grab'}
function turn(dx,dy,captured=false){
 if(crane.active||viewing||!Number.isFinite(dx+dy))return
 if(watch.active){watch.drag(dx,dy);return}
 if(sailing||riding)lookHold=sailing?2.425:1.362
 const k=camera.fov*(captured?-.000037:.000055)*prefs.sensitivity*.01
 yaw+=dx*k;pitch=clamp(pitch+dy*k*(prefs.invert?-1:1),-1.47,1.47);redraw()
}
function inputBlocked(){
 return !map.hidden||journal.isOpen()||photos.active||service.active||
  document.body.matches('.menu-open,.quick-open,.directing,.title-open,.printing,.loading,.team-open')
}
const mouse=bindMouse({canvas,blocked:inputBlocked,rotate:turn,stop,drag:clearDrag,toast:journal.toast,
 click(button){
  if(crane.active||hoops.active||watch.active)return
  if(button===2){if(!journal.inDive())zoom();return}
  if(lens)journal.shoot()
  else if($('#act').textContent)interact()
 }})
canvas.onpointerdown=e=>{
 if(crane.active||mouse.locked()||inputBlocked()||e.button!==0)return
 drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing'
}
canvas.onpointermove=e=>{
 if(!drag||mouse.locked()||inputBlocked())return
 turn(e.clientX-drag[0],e.clientY-drag[1]);drag=[e.clientX,e.clientY]
}
canvas.onlostpointercapture=canvas.onpointercancel=clearDrag
clearDrag()
window.onresize=()=>{renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
const press=code=>Number(keys.has(code))
const clear=(x,z)=>inside(x,z)&&x>-259&&x<297&&z>-208&&z<185&&!(x< -80&&z>59.4&&z<120.6&&Math.abs(x+164)>3)&&!blocked(x,z,floor(x,z))
const canStep=(x,z,a,b,cycle=false)=>clear(a,b)&&!obstructs(a,b)&&!occupied(a,b)&&(cycle||!cycleBlocks(a,b)||cycleBlocks(x,z))&&Math.abs(floor(a,b)-floor(x,z))<=.478
transit({aim,stop,clear:(x,z)=>clear(x,z)&&!occupied(x,z)&&!cycleBlocks(x,z),toast:journal.toast,redraw})
setupBikes({data,clear,canStep,player,toast:journal.toast})
boatyard({aim,look,change:a=>{if(!third())changeView(a,true)?.then(redraw)},toast:journal.toast,stop,redraw})
if(params.has('bus')&&!params.has('boat')){
 const index=Number(params.get('bus')||5)-1
 catchBus(calls[index]||calls[4])
}
if(params.has('scooter')&&!passenger&&!params.has('boat')){
 clearLevel();look(-13.831,-27.5,-13.831,1.35,3.33)
 takeBike(false,fleet.find(b=>b.motor))
}else if(params.has('bike')&&!passenger&&!params.has('boat'))takeBike()
if(params.has('boat')){
 clearLevel()
 const dock=berths[(Number(params.get('boat'))||2)-1]||berths[1]
 look(dock.x,182.752,dock.x,-2.73,192.638)
 embark(dock)
}
function controls(dt,t){
 let f=press('KeyW')-press('KeyS')+press('ArrowUp')-press('ArrowDown'),r=press('KeyD')-press('KeyA')
 const p=player,ox=p.x,oz=p.z
 if(finder.mounted){
  yaw+=(press('ArrowLeft')-press('ArrowRight'))*dt*.414
  pitch=clamp(pitch+(press('ArrowUp')-press('ArrowDown'))*dt*.348,-1.47,1.47)
 }else if(crane.active){
  // The trolley camera is applied after the actor is hidden.
 }else if(watch.active){
  watch.update(dt)
 }else if(passenger){
  yaw+=(press('ArrowLeft')-press('ArrowRight'))*dt*1.71
 }else if(lounging||service.active){
  if(lounging){
   const view=advanceSeat(dt)
   if(view){yaw=view.yaw;pitch=view.pitch}
   else yaw+=(press('ArrowLeft')-press('ArrowRight'))*dt*1.71
  }
 }else if(sailing){
  const steering=clamp(-r+press('ArrowLeft')-press('ArrowRight'),-1,1)
  const a=pilot(dt,clamp(f,-1,1),steering,press('Space'),press('ShiftLeft')||press('ShiftRight'))
  lookHold-=dt
  if(Number.isFinite(a)&&!drag&&!lens&&lookHold<=0&&(steering||Math.abs(sailing.speed)>.06||sailing.target)){
   yaw+=Math.atan2(Math.sin(a-yaw),Math.cos(a-yaw))*(1-Math.exp(-dt*6.26))
   pitch+=((third()?-.221:-.071)-pitch)*(1-Math.exp(-dt*3.145))
  }
 }else if(riding){
  const steering=clamp(-r+press('ArrowLeft')-press('ArrowRight'),-1,1)
  let nextHeading=cycleStep(dt,clamp(f,-1,1),steering,press('Space'),press('ShiftLeft')||press('ShiftRight'))
  lookHold-=dt
  if(!drag&&lookHold<=0&&(Math.abs(riding.speed)>.071||steering)){
   let a=nextHeading-yaw
   yaw+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-dt*9.7))
   pitch+=((third()?-.149:-.077)-pitch)*(1-Math.exp(-dt*3.6))
  }
 }else{
 yaw+=(press('ArrowLeft')-press('ArrowRight'))*dt*1.85
 const k=dt*(press('ShiftLeft')||press('ShiftRight')?5.36:2.26)/Math.max(1,Math.hypot(f,r))
 const dx=(Math.cos(yaw)*r-Math.sin(yaw)*f)*k,dz=(-Math.sin(yaw)*r-Math.cos(yaw)*f)*k
 if(dx&&canStep(p.x,p.z,p.x+dx,p.z))p.x+=dx
 if(dz&&canStep(p.x,p.z,p.x,p.z+dz))p.z+=dz
 changeFloor(p.x,p.z)
 const side=advance(Math.hypot(p.x-ox,p.z-oz),dt)
 const ground=floor(p.x,p.z)
 if(side){
  const x=p.x+Math.cos(yaw)*side*.128,z=p.z-Math.sin(yaw)*side*.128
  const surface=footing(data,x,z,ground)
  const inside=surface==='wood'||surface==='carpet'||surface==='tile'
  const under=covered(x,ground+.75,z)||!weather()&&inside
  const wet=weather()===1?1:weather()===2?.498:0
  footstep(surface,side,stride.force,under,wet,inside,isReader())
 }
 p.y+=((ground+1.66+(prefs.motion?stride.bob:0))-p.y)*(1-Math.exp(-dt*22))
 }
 yaw+=updateBus(dt,journal.inDive()||lens&&!passenger&&!!journal.status.case)
 pantry.tick(journal.inDive());boatClock(t,dt,period)
 track(t,dt,p.x-ox,p.z-oz,yaw,pitch,lens||service.active||!!viewing||watch.active||crane.active,riding,practice,passenger||sailing||lounging)
 if(watch.active)watch.update(0)
 if(crane.active)crane.update(dt)
 const anchor=watch.active?camera.position:p
 if(sun.target.position.distanceToSquared(anchor)>148){
  const diff=sun.position.clone().sub(sun.target.position);sun.target.position.copy(anchor);sun.position.copy(anchor).add(diff)
  sun.shadow.needsUpdate=true
 }
}
let last=performance.now(),frames=0
export function redraw(){dirty=5}
window.addEventListener("resize",redraw)
await load(58,'Preparing the first frame')
T.DefaultLoadingManager.onProgress=(_,done,total)=>{
 window.opening.progress(61+31*done/Math.max(1,total),'Bringing the street into focus')
 redraw()
}
sun.shadow.autoUpdate=false;sun.shadow.needsUpdate=true
T.DefaultLoadingManager.onLoad=()=>{sun.shadow.needsUpdate=true;window.completeScene=true;redraw()}
prepareCast(await playableCast())
let current,seaUpdate=0
function run(t){
 const dt=clamp((t-last)*.001,.001,.081)
 if(pause.active||!map.hidden||photos.active||journal.isOpen()&&!macro.active&&frames>3)return
 if(macro.active||movingLight()||directing()||crane.active||keys.size||drag||service.active||hoops.active||sailing||passenger||riding&&Math.abs(riding.speed)>.001)dirty=14
 if(dirty--<=0&&!sun.shadow.needsUpdate&&t-seaUpdate<53)return
 last=t;seaUpdate=t
 evolve(dt)
 if(title.active||intro&&!window.ready){
  track(t*.001,dt,0,0,yaw,pitch,true)
  title.frame(t*.001)
 }else if(macro.active){
  track(t*.001,dt,0,0,yaw,pitch,true)
  macro.tick(t*.001,dt)
 }else if(directing()){
  track(t*.001,dt,0,0,yaw,pitch,true)
  direct(t*.001,dt)
  if(!directing())track(t*.001,dt,0,0,yaw,pitch,lens,riding,practice,passenger||sailing||lounging)
 }else controls(dt,t*.001)
 if(lens&&!directing())finder.tick(t)
 streamProps(watch.active||directing()||title.active?camera.position:player);windowShopping(camera.position);lightPool(camera.position);visibleSectors(camera.position)
 const lift=closestLift(player)
 for(const item of scene.children){
  let c=item.userData.detail;if(!c)continue
  item.visible=(camera.position.x-c[0])**2+(camera.position.z-c[1])**2<c[2]**2
 }
 clockTick(t*.001,period);tickTraces(t*.001,dt)
 inMotion(t*.001,dt);camera.updateMatrixWorld();moveSky(t*.001);service.update(t*.001);hoops.update(t*.001,dt,yaw);wind(t*.001,camera);gardenWind(camera);seaside(camera.position);boil(t*.001);rainClock(t*.001);sideLight(t*.001,period,studioBounce());tide(t*.001,period,weather()===1);publicLife(t*.001,dt,lens,macro.active||watch.active||directing()?camera.position:player);team.update(t*.001,dt);draw();link.draw(t*.001,dt);watch.after();sitting.after()
 journal.update(lens,lift)
 prompt();guide.render(t*.001)
 pause.counter(t)
 frames++
 if(!window.ready){
  if(frames>2&&window.completeScene||frames>5&&t>10500){
   window.readyAt=performance.now();window.ready=true;journal.boot(params.get('case'));title.ready()
   if(params.has('story')&&!intro)journal.opening(clamp(Number(params.get('story'))||1,1,6)-1)
  }else if(frames===3)window.opening.progress(84,'Lighting the first frame')
 }
 if(frames%3===0){
  const q=player
  let p=data.places.find(({rect:[x,z,w,h]})=>q.x>=x&&q.z>=z&&q.x<=x+w&&q.z<=z+h)||data.places.reduce((a,b)=>Math.hypot(b.at[0]-q.x,b.at[2]-q.z)<Math.hypot(a.at[0]-q.x,a.at[2]-q.z)?b:a)
  if(q.z>-.5&&q.z<11.277&&q.x>=-5.337&&q.x<=5.993)p=data.places[0]
  if(sailing||q.z>=170&&q.z<=185)p=data.places[15]
  if(levelName()===upper&&current!==upper){current=upper;$('#name').textContent='Salt Gallery';$('.sector').textContent='盐街影廊'}
  else if(levelName()===footbridge&&current!==footbridge){current=footbridge;$('#name').textContent=footbridge;$('.sector').textContent='东货场'}
  else if(levelName()===guildLevel&&current!==guildLevel){current=guildLevel;$('#name').textContent=guildLevel;$('.sector').textContent='议事厅'}
  else if(![upper,footbridge,guildLevel].includes(levelName())&&current!==p){$('#name').textContent=p.name;$('.sector').textContent=p.cn;current=p}
 }
}
window.game={get role(){return link.consulting?'lu':currentRole()},handclap,voiceReport,footAudio,stride,finder,macro,team,link,movingLight,get period(){return period},pause,title,mouse,crane,guide,watch,localStops,pantry,get passenger(){return passenger},get coach(){return coach},get sailing(){return sailing},service,photos,get localAction(){return localAction},get seat(){return lounging},hoops,weather,switchWeather,fleet,takeBike,get ride(){return riding},castList,journal,interact,light,zoom,clear,canStep,floor,renderer,camera,scene,look,home,data,go,run,profile,redraw,player,chooseView}
renderer.setAnimationLoop(run)
