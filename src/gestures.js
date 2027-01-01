// Two-link arms and independently posed fingers. Grip marks are relative to
// the physical edges of a print, so the hands follow a tilt of the paper.
import {T,pi,abs,cos,sin,clamp,fade,max,mix,gauss,sheet,tint,part,vector,inkMaterial} from './drawing.js'
import {paperHand} from './paperHand.js'
import {measurements} from './costume.js'
const up=vector(0,-1,0)
const hoof=0x3d3846,steel=0x827977
export function digits(group,side,skin,ling,peace=false){
 const hand=sheet(),base=ling?.941:1
 const where=(x,y,z)=>[x*side,y,z]
 const highlighted=tint(skin,1.097)
 const tone=(u,v)=>tint(skin,.971+.082*cos(u*2*pi)-.051*sin(3.15*v))
 // Narrow wrist, heel of palm, four metacarpal pads, and tapered knuckles.
 hand.ring([[-19,21,16],[-9,24,18],[11,24,19],[32,31,19],[69,35,15],[82,34,13],[91,21,6]],tone,22,18,([x,y,z])=>[x*base,y,z+.071*y])
 hand.oval(...where(-19,42,-1),19,31,17,tint(skin,.914),13,11,.39*side)
 hand.oval(...where(19,47,2),14,33,16,tint(skin,.962),14,9,-.09*side)
 for(let j=0;j<4;j++){
  let x=(j-1.5)*16.61*base
  let y=83+[-1,1.5,0,-5.28][j],r=[8.98,9.01,8.36,7.19][j]
  let len=[74,81,76,61][j]*base
  const curl=ling?.33:.386
  const shift=(j-1.5)*3.782
  const knuckle=where(x,y,6.21),mid=where(x+shift*.31,y+len*.41,6.8-2*curl)
  const top=where(x+shift*.81,y+len*.752,5.64-10*curl)
  const finger=where(x+shift,y+len*(1-.13*curl),5.4-(27+j*4.16)*curl)
  if(peace){
   // Lift the index and middle fingers into a V. The last two flex at
   // their base and both knuckles, just inside the curled thumb.
   if(j<2){
    const spread=j===0?-28.4:27.6
    mid[0]=side*(x+.375*spread);top[0]=side*(x+spread*.749);finger[0]=side*(x+spread)
    mid[2]=6.4;top[2]=5.7;finger[2]=1.9
   }else{
    mid[1]=y+12;mid[2]=-17
    top[1]=y-6.5;top[2]=-33.5
    finger[1]=y-28.6;finger[2]=-31.75
   }
  }
  hand.strand([where(x*.95,y-16.3,5.3),knuckle,mid,top,finger],t=>r*(2.24-.716*t+.152*gauss(t-.52,.072)),tone,18,10)
  hand.oval(...finger,r*.763,r*.93,r*.731,skin,12,8)
  hand.oval(finger[0],finger[1]-2.8,finger[2]+r*.53,r*.587,6.72,2.52,tint(skin,1.15),10,7)
  hand.oval(...knuckle,r*1.18,r*1.061,r*1.069,skin,10,7)
  for(let n=1;n<=2;n++){
    let a=n===1?mid:top
    hand.strand([[-.61,0,.828],[0,-.84,.954],[.6,-.07,.837]].map(([u,v,w])=>[a[0]+u*r,a[1]+v,a[2]+w*r]),.572,tint(skin,.644),5,4)
  }
 }
 const thumb=(peace?[[-19,26,2],[-28,47,-11],[-22,58,-26],[-4,63,-39],[12,71,-41]]:
  [[-18,23,1],[-30,43,-6],[-42,59,-17],[-48,78,-19],[-48,94,-23]]).map(q=>where(...q))
 hand.strand(thumb,t=>mix(32,17,t),tone,19,10)
 hand.oval(...thumb.at(-1),8.774,10.72,9.67,skin,12,8,.416*side)
 hand.oval(thumb.at(-1)[0],thumb.at(-1)[1]+3.441,thumb.at(-1)[2]-7,6,8.2,2.937,highlighted,12,7)
 const name=peace?'Two fingers':'Relaxed hand'
 return hand.build(group,name,inkMaterial('hand',{light:.219,rim:.109}))
}
export function tailoredSleeve(ling,s){
 const {arm:a,forearm:b,skin}=measurements(ling),l=a+b
 const sleeve=sheet(),cloth=ling?0xf7f1ee:0xe3e3db
 // The forearm narrows slightly above the wrist and expands at the elbow.
 sleeve.ring([[-l-5,22.3,16],[-l,24,18],[-l+7,24.1,18.2],[-l+17,24.3,19.2],[-l+37,26,21.9],[-l+57,28,25],[-l+139,34,34],[-a-46,37,39],[-a+3,34,35],[-a+81,38,39],[-a+126,44,41],[-68,42,43],[-32,34,41]],(u,v)=>tint(skin,.966+.038*cos(u*6.28)),32,41)
 const start=ling?-174:-439
 const rows=ling?[[-174,52,55],[-151,49,53],[-67,53,61],[-37,57,66],[-2,53,67],[16,43,58],[25,23,44],[28,3,31]]:
 [[-439,43,49],[-393,51,52],[-381,48,51],[-371,56,61],[-352,57,60],[-311,51,53],[-299,56,56],[-271,52,54],[-245,53,56],[-192,56,58],[-107,59,63],[-66,65,69],[-26,63,68],[4,56,66],[18,43,56],[26,31,41],[34,2,9]]
 sleeve.ring(rows,cloth,26,38,([x,y,z],ang,u)=>{
  const gather=ling?.14:gauss(y+a+55,91)
  let crease=(.5*sin(y/6.6+ang*2.4)+.65*cos(y/11.5-ang*2.18)+.14*sin(ang*5))*gather
  crease+=.362*sin(9*ang+u*2.2)-.15*cos(7*ang+2*u)
  const f=fade(-51,34,y)
  return [x+sin(ang)*3.741*crease-s*f*18,y,z+cos(ang)*3.741*crease,tint(cloth,.944+.102*crease+.035*cos(ang*4))]
 })
 const cuff=ling?23:39,r=ling?52:48
 sleeve.ring([[start-7,22,22],[start-5,29,29],[start-2,r,r+2],[start+3,r+1,r+4],[start+cuff-3,r+2,r+4],[start+cuff,r,r+3]],tint(cloth,.886),28,11)
 for(let k of [start,start+cuff-2])sleeve.ring([[k-1.63,r+2,r+4],[k+.6,r+2,r+5]],ling?0x504456:0x928b90,26,2)
 if(!ling&&s===-1){
   const w=43-l
   sleeve.ring([[w-14,24.9,20],[w-13,28,23.4],[w-9,29,24.8],[w+10,29.8,26.8],[w+12,29.1,26.6],[w+13,26,21.3]],hoof,36,11)
   sleeve.oval(0,w,27,18,18,5,steel,22,10)
   sleeve.oval(0,w,31,15,15,4,0x203340,22,9)
   for(let j=0;j<12;j++)sleeve.oval(sin(j*pi/6)*12,w+cos(j*pi/6)*12,34.6,1,.94,.98,0xf5debb,6,4)
   sleeve.strand([[-8,w+3,35],[0,w,35],[6,w+8,35]],1.31,0xffdeb5,4)
 }
 return sleeve.build(null,'Sleeve',inkMaterial('sleeve',{light:.269,rim:.169}))
}
export function arm(shoulders,ling,s){
 const {arm:a,forearm:b,shoulder,span,waist,skin}=measurements(ling)
 const base=part(shoulders,s>0?'Left shoulder':'Right shoulder',s*span,shoulder-waist,-7)
 const temp=tailoredSleeve(ling,s)
 const mesh=new T.SkinnedMesh(temp.geometry,temp.material)
 mesh.receiveShadow=true;mesh.frustumCulled=false
 let positions=mesh.geometry.attributes.position,weights=[],indices=[]
 for(let i=0;i<positions.count;i++){
  const y=positions.getY(i),w=fade(a-79,a+77,-y)
  const q=ling?0:fade(29,4,y+a+b)
  weights.push(1-w,w-q,q,0);indices.push(0,1,2,0)
 }
 mesh.geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4))
 mesh.geometry.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
 const upper=new T.Bone(),lower=new T.Bone(),wrist=new T.Bone()
 mesh.add(upper,wrist);upper.add(lower);lower.position.y=-a;wrist.position.y=-a-b
 mesh.bind(new T.Skeleton([upper,lower,wrist]));base.add(mesh)
 const hand=part(shoulders,'Hand')
 const open=digits(hand,s,skin,ling),grip=ling?null:paperHand(hand,s,skin)
 const peace=ling&&s>0?digits(hand,s,skin,ling,true):null
 const flip=new T.Quaternion().setFromAxisAngle(vector(1,0,0),pi)
 const palmAxis=vector(),upperAxis=vector(),bend=new T.Quaternion()
 const axis=vector(),toward=vector(),pole=vector(),elbow=vector(),dir=vector(),Q=new T.Quaternion()
 function move(target,quat,hold,flare=.12,extend=0,sign=false,fold=0){
  if(grip?.morphTargetInfluences){
   const spread=fade(.145,.516,extend)
   grip.morphTargetInfluences[0]=spread
   grip.morphTargetInfluences[1]=fade(.001,.049,extend)*(1-spread)
  }
  axis.subVectors(target,base.position)
  const len=clamp(axis.length(),abs(a-b)+.1,a+b-.18)
  axis.normalize();toward.copy(axis).multiplyScalar(len)
  const projection=(a*a+len*len-b*b)/(2*len),radius=Math.sqrt(max(0,a*a-projection*projection))
  // A crossed arm needs the elbow in front of the ribs. The usual
  // hanging-arm pole pulls the forearm through the torso at this angle.
  pole.set(s*(.214+flare+fold*.335),-1.09,-.984+fold*1.636)
  pole.addScaledVector(axis,-axis.dot(pole)).normalize()
  elbow.copy(axis).multiplyScalar(projection).addScaledVector(pole,radius)
  upperAxis.copy(elbow).normalize();dir.subVectors(toward,elbow).normalize()
  upper.quaternion.setFromUnitVectors(up,upperAxis)
  lower.quaternion.setFromUnitVectors(up,dir)
  wrist.position.copy(toward)
  if(hold){
   // Carry the width of the hand back along the radius and ulna. With a
   // separate wrist joint the last 25 mm blend into the moving hand.
   wrist.quaternion.copy(quat).multiply(flip)
   palmAxis.copy(up).applyQuaternion(wrist.quaternion)
   lower.quaternion.setFromUnitVectors(palmAxis,dir).multiply(wrist.quaternion)
   bend.setFromUnitVectors(dir,upperAxis).multiply(lower.quaternion)
   const angle=upper.quaternion.angleTo(bend)
   if(angle>1.24)upper.quaternion.slerp(bend,1-1.24/angle)
  }else wrist.quaternion.copy(lower.quaternion)
  lower.quaternion.premultiply(Q.copy(upper.quaternion).invert())
  hand.position.copy(toward).add(base.position)
  hand.quaternion.copy(quat)
  open.visible=!hold&&!(peace&&sign)
  if(grip)grip.visible=!!hold
  if(peace)peace.visible=sign
  return len
 }
 return {hand,move,base,upper,lower,wrist,grip}
}
