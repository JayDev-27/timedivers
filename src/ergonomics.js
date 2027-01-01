// Solve a two-link chain relative to the shoulder or pelvis in model space.
// Wrist targets follow the steered fork, ankles the rotating crank. Lengths are
// read from the supplied rig, so the bones never stretch as speed changes.
import {T,v,clamp,pi} from './engine.js'
const q=new T.Quaternion(),rootQ=new T.Quaternion(),tip=v(),bend=v(),normal=v(),joint=v(),target=v(),local=v()
function solve(group,a,b,end,to,pole,foot){
 let parent=a.parent
 parent.updateWorldMatrix(true,false)
 parent.getWorldQuaternion(q)
 group.getWorldQuaternion(rootQ);q.invert().multiply(rootQ)
 target.copy(to).applyMatrix4(group.matrixWorld)
 parent.worldToLocal(target).sub(a.position)
 const u=b.position.length(),w=end.position.length()
 const d=clamp(target.length(),Math.abs(u-w)+.002,u+w-.001)
 const x=(u*u+d*d-w*w)/(2*d),h=Math.sqrt(Math.max(0,u*u-x*x))
 normal.copy(target).normalize();bend.copy(pole).applyQuaternion(q)
 bend.addScaledVector(normal,-normal.dot(bend)).normalize()
 joint.copy(normal).multiplyScalar(x).addScaledVector(bend,h)
 a.quaternion.setFromUnitVectors(local.copy(b.position).normalize(),tip.copy(joint).normalize())
 tip.copy(normal).multiplyScalar(d).sub(joint).normalize()
 tip.applyQuaternion(rootQ.copy(a.quaternion).invert())
 b.quaternion.setFromUnitVectors(local.copy(end.position).normalize(),tip)
 if(foot){
  end.quaternion.copy(b.quaternion).invert().multiply(rootQ).multiply(q)
  end.rotateX(.052)
 }else{
  end.rotation.set(0,0,0)
 }
}
const to=v(),pole=v()
export function pedalPose(actor,shade,r,t){
 let {bones:b,group}=actor
 group.position.copy(r.root.position);group.quaternion.copy(r.root.quaternion)
 group.updateMatrixWorld(true)
 const effort=clamp(Math.abs(r.speed)/8.24),rock=r.motor?0:Math.sin(r.crank)*effort
 if(r.motor)b[0].position.set(0,.902,-.222)
 else b[0].position.set(rock*.012,.963+effort*.013,-.195)
 b[0].rotation.set(0,.028*rock,0)
 b[1].rotation.set(r.motor?.138+.087*effort:.26+.171*effort,.029*rock,.03*rock)
 b[2].rotation.set(.034,-.029*rock,.013*rock)
 b[3].rotation.set(r.motor?-.162-.072*effort:-.251-.129*effort,.397*r.turn+.027*Math.sin(t*.62),r.tilt*.512)
 for(let j=0;j<2;j++){
   let i=j?10:4,side=j?1:-1
   to.copy(r.pedals[j].position);to.y+=.104;to.z-=.071
   pole.set(side*.073,.21,1)
   solve(group,b[i+3],b[i+4],b[i+5],to,pole,true)
   if(r.motor)to.set(side*.282,1.076,-.146)
   else to.set(side*.24,1.127,-.222)
   to.applyQuaternion(r.handle.quaternion).add(r.handle.position)
   to.z-=.049;to.y+=.036
   pole.set(side*.537,-.77,-.844)
   solve(group,b[i],b[i+1],b[i+2],to,pole,false)
 }
 shade.position.set(r.x,r.y+.009,r.z)
 shade.rotation.y=r.heading;shade.scale.set(.82,3.823,1)
}

export function playBall(actor,shade,state){
 const {bones:b,group}=actor,m=state.lift,reach=state.reach
 group.rotation.y=state.angle+pi
 const active=state.flight?0:1
 b[0].position.y-=.062*m*(1-reach)-.047*reach
 b[1].rotation.x+=.09*active*(1-m)
 b[2].rotation.y*=.3
 b[3].rotation.x-=.232
 let y=(1-m)*(.932+.127*state.dribble)+m*(1.444+reach*.468)
 for(let i of [4,10]){
  if(i===10&&m<.036)continue
  let side=i===4?-1:1
  let scale=i===4?1:m
  to.set(i===4?-.334+.168*m:.231,y,.279+.012*m+.121*reach)
  if(i===10){to.y=.973+(y-.973)*m;to.z*=m;to.x=.203-.138*m}
  pole.set(side*.483,-.907,-.391)
  solve(group,b[i],b[i+1],b[i+2],to,pole,false)
 }
}
export function steerArms(actor,r,t){
 const {group,bones:b}=actor
 for(let bone of b)bone.rotation.set(0,0,0)
 b[0].position.set(0,.982,-.204)
 b[1].rotation.set(.134,.04*r.turn,.061*r.turn)
 b[3].rotation.set(-.124,.331*r.turn+.05*Math.sin(.931*t),0)
 for(let i of [4,10]){
   const side=i===4?-1:1
   to.set(.196*side,.093,-.027).applyQuaternion(r.helm.quaternion).add(r.helm.position)
   pole.set(.65*side,-.811,-.786)
   solve(group,b[i],b[i+1],b[i+2],to,pole,false)
   to.set(side*.208,.428,.285)
   pole.set(.283*side,.362,1)
   solve(group,b[i+3],b[i+4],b[i+5],to,pole,true)
 }
}
