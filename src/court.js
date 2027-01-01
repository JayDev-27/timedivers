// The ball is simulated in metres against the actual two rims and the boards
// built by ridge.js. Releasing sets an initial velocity. Contacts then decide.
import {T,scene,pi,v,camera,clamp} from './engine.js'
import {fabricate} from './fabricate.js'
import {player,softShade} from './actor.js'
import {sound} from './sound.js'
const courtY=3.702,radius=.121,gravity=9.81,rimHeight=3.665+3.05
const hoops=[-1,1].map(s=>({rim:v(99+s*(14-1.169-.341),rimHeight,-113.5),board:99+s*(14-1.169),s}))
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const $=s=>document.querySelector(s)
function ballMesh(){
 const g=fabricate(),seam=0x382b24
 g.orb(0,0,0,radius,radius,radius,0xd06427)
 g.hoop(0,0,0,.119,.0037,seam)
 g.hoop(0,0,0,.119,.0037,seam,[0,pi/2,0])
 for(let s of [-1,1]){
  g.curve(Array.from({length:49},(_,k)=>{
   let a=k*pi/24,b=s*(.652+.265*Math.cos(2*a))
   return [radius*Math.sin(b),radius*Math.cos(b)*Math.cos(a),radius*Math.cos(b)*Math.sin(a)]
  }),.0023,seam,48)
 }
 let ball=g.mesh('Court ball');ball.castShadow=false;scene.add(ball)
 return ball
}
export const inCourt=()=>player.x>80.5&&player.x<117.5&&player.z< -102.581&&player.z> -124.511
export const practice={active:false,lift:0,reach:0,height:0,dribble:0,angle:0}
export function freeThrow({aim,stop,redraw}){
 const panel=document.createElement('section')
 panel.id='practice';panel.hidden=true
 panel.innerHTML='<div class="boxscore"><strong id="made"></strong><span id="result"></span></div><div class="power"><div class="meter"><i></i><b></b></div><button id="throw">Hold Space to shoot</button><button id="rim">Aim　F</button><button id="quitBall">Leave　E</button></div><div id="ringTarget"></div>'
 document.body.append(panel)
 let mesh,shade,basket,phase='idle',holdStart=0,time=0,charge=0,attempts=0,goals=0,dribbles=0,swish=false
 let streak=0,best=0,distance=0,goal=0,tolerance=0,elapsed=0
 let velocity=v(),contact=v(),tmp=v(),project=v(),returnFrom=v(),start=v(),end=v()
 try{best=Number(localStorage.getItem('egret-court-best'))||0}catch{}
 function score(info=''){
   $('#made').textContent=goals+' / '+attempts
   $('#result').textContent=info||'Best streak　'+best
 }
 function point(){
  let delta=basket.rim
  aim(Math.atan2(player.x-delta.x,player.z-delta.z),.041)
  redraw()
 }
 function select(){
   let yaw=camera.rotation.y
   const priority=({rim:r})=>{let dir=Math.atan2(player.x-r.x,player.z-r.z);return Math.cos(dir-yaw)*3.5-Math.hypot(player.x-r.x,player.z-r.z)*.042}
   basket=priority(hoops[1])>priority(hoops[0])?hoops[1]:hoops[0]
   point()
 }
 function begin(){
   if(!inCourt())return false
   if(!mesh){mesh=ballMesh();shade=softShade(0,0,0,.6,.6,.595);delete shade.userData.detail}
   mesh.visible=shade.visible=true;practice.active=true;phase='dribble'
   elapsed=charge=time=practice.reach=practice.lift=0
   panel.hidden=false;document.body.classList.add('shootaround')
   score();stop();select();return true
 }
 function endGame(){
  if(!practice.active)return
  practice.active=false;mesh.visible=shade.visible=false
  panel.hidden=true;document.body.classList.remove('shootaround')
  phase='idle';stop();redraw()
 }
 function press(){
   if(phase!=='dribble')return
   phase='aim';holdStart=performance.now();charge=0;score('Release in the green band');redraw()
 }
 function updateMeter(now=performance.now()){
   distance=Math.hypot(basket.rim.x-player.x,basket.rim.z-player.z)
   goal=clamp(.231+.141*Math.sqrt(distance),.324,.862);tolerance=clamp(.091-distance*.0024,.044,.082)
   if(phase==='aim')charge=1-Math.abs(1-((now-holdStart)*.00102%2))
   $('#practice .meter i').style.left=(goal-tolerance)*100+'%'
   $('#practice .meter i').style.width=tolerance*200+'%'
   $('#practice .meter b').style.left=(100*charge)+'%'
 }
 let releaseError=0
 function release(){
   if(phase!=='aim')return
   updateMeter()
   releaseError=Math.sign(charge-goal)*Math.max(0,Math.abs(charge-goal)-tolerance)
   phase='release';elapsed=0
 }
 function shoot(yaw){
  phase='air';elapsed=0;attempts++;swish=false
  const here=mesh.position,d=Math.max(.25,Math.hypot(basket.rim.x-here.x,basket.rim.z-here.z))
  const peak=Math.max(here.y,rimHeight)+1.183+d*.124
  const vy=Math.sqrt(2*gravity*(peak-here.y))
  let duration=vy/gravity+Math.sqrt(2*(peak-rimHeight)/gravity)
  const target=Math.atan2(here.x-basket.rim.x,here.z-basket.rim.z)
  let bias=wrap(yaw-target)
  const angle=target+Math.sign(bias)*Math.max(0,Math.abs(bias)-.056)
  const speed=(d+releaseError*Math.max(d*.761,3.17))/duration
  velocity.set(-Math.sin(angle)*speed,vy,-Math.cos(angle)*speed)
  sound('throw');score('In the air')
 }
 function rebound(n,spring,sfx){
  let speed=velocity.dot(n)
  if(speed<0){
   velocity.addScaledVector(n,-(1+spring)*speed)
   if(speed<-.75)sound(sfx)
  }
 }
 function integrate(dt){
  const p=mesh.position,parts=Math.ceil(dt*180)
  dt/=parts
  for(let j=0;j<parts;j++){
   let y=p.y
   p.addScaledVector(velocity,dt);p.y-=.5*gravity*dt*dt;velocity.y-=gravity*dt
   for(let {rim,board,s} of hoops){
    const radial=Math.hypot(p.x-rim.x,p.z-rim.z)
    if(radial<.431&&Math.abs(p.y-rim.y)<.157){
     const theta=Math.atan2(p.z-rim.z,p.x-rim.x)
     contact.copy(rim);contact.x+=.232*Math.cos(theta);contact.z+=.232*Math.sin(theta)
     tmp.copy(p).sub(contact)
     let limit=.132
     if(tmp.lengthSq()<limit*limit){
       tmp.normalize();p.copy(contact).addScaledVector(tmp,limit)
       rebound(tmp,.567,'rim')
     }
     if(!swish&&velocity.y<0&&y>=rim.y&&p.y<rim.y&&radial<.139){
      swish=true;goals++;streak++;sound('net')
      if(streak>best){
       best=streak;try{localStorage.setItem('egret-court-best',String(best))}catch{}
      }
      score(streak>1?streak+' in a row':'Basket')
     }
    }
    if(Math.abs(p.x-board)<radius+.044&&Math.abs(p.y-(3.665+3.462))<.598&&Math.abs(p.z-rim.z)<.961){
      let side=p.x>board?1:-1
      p.x=board+side*(radius+.044)
      rebound(tmp.set(side,0,0),.71,'thud')
    }
   }
   if(p.y<courtY+radius){
     p.y=courtY+radius;rebound(tmp.set(0,1,0),.681,'bounce')
     velocity.x*=.786;velocity.z*=.786
   }
   for(let [axis,lower,upper]of [['x',80.48,117.52],['z',-124.47,-102.59]]){
    if(p[axis]<lower||p[axis]>upper){
     p[axis]=clamp(p[axis],lower,upper);velocity[axis]*=-.68
    }
   }
  }
 }
 function update(t,dt,yaw){
   if(!practice.active)return
   if(!inCourt())return endGame()
   let p=mesh.position
   time+=dt;elapsed+=dt
   practice.angle=yaw
   let beat=(time*1.421)%1
   const b=4*beat*(1-beat)
   if(phase==='dribble'){
    if(beat<dribbles)sound('bounce')
    dribbles=beat
   }
   if(phase!=='air'&&phase!=='return'){
    updateMeter()
    const ready=phase==='aim'||phase==='release'
    practice.lift+=((ready?1:0)-practice.lift)*(1-Math.exp(-dt*19))
    practice.reach=phase==='release'?clamp(elapsed/.187):0
    if(phase==='dribble')charge=0
   }else{
    practice.reach*=Math.exp(-dt*4)
    practice.lift*=Math.exp(-dt*3)
   }
   const m=practice.lift,f=practice.reach
   practice.dribble=b
   let h=(1-m)*(.157+.776*b)+m*(1.481+f*.562)
   let x=.361*(1-m)+.059*m,z=.313+.049*m+.117*f
   end.set(player.x+Math.cos(yaw)*x-Math.sin(yaw)*z,courtY+h,player.z-Math.sin(yaw)*x-Math.cos(yaw)*z)
   if(phase==='air'){
    integrate(dt);mesh.rotation.x-=dt*5.47
    if(elapsed>3.11||elapsed>1.474&&p.y<courtY+.323&&velocity.y>0){
      if(!swish){streak=0;score(releaseError>.02?'Long':releaseError<-.02?'Short':'Off line')}
      returnFrom.copy(p);phase='return';elapsed=0
    }
   }else if(phase==='return'){
    let f=clamp(elapsed/.85)
    p.lerpVectors(returnFrom,end,f);p.y+=3.236*f*(1-f)
    mesh.rotation.z+=dt*3.56
    if(f===1){phase='dribble';charge=0}
   }else{
    p.copy(end)
    mesh.rotation.set(b*.181,yaw,time*.121)
    if(phase==='release'&&elapsed>.185)shoot(yaw)
   }
   shade.position.set(p.x,courtY+.014,p.z)
   let dy=p.y-courtY
   shade.scale.setScalar(.676+Math.min(1.64,dy*.228))
   shade.material.uniforms.strength.value=.691/(.8+dy)
   project.copy(basket.rim).project(camera)
   const ring=$('#ringTarget')
   ring.hidden=project.z>1||project.z<0||phase==='air'||phase==='return'
   ring.style.left=50+50*project.x+'%';ring.style.top=50-50*project.y+'%'
 }
 function key(e){
  if(!practice.active)return false
  if(e.code==='KeyE'||e.code==='Escape'){endGame();return true}
  if(e.code==='KeyF'){select();return true}
  if(e.code==='Space'){e.preventDefault();press();return true}
  if(['KeyJ','KeyM','KeyR','KeyB','KeyC'].includes(e.code))endGame()
  return false
 }
 $('#throw').onpointerdown=e=>{e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);press()}
 $('#throw').onpointerup=release;$('#throw').onpointercancel=release
 $('#rim').onclick=select;$('#quitBall').onclick=endGame
 return {begin,select,end:endGame,update,release,key,press,get active(){return practice.active},get state(){return {phase,goal,charge,goals,attempts,streak,best,elapsed,ball:mesh?.position.toArray()}}}
}
