// Two-link arms and independently posed fingers. Grip marks are relative to
// the physical edges of a print, so the hands follow a tilt of the paper.
import {T,pi,abs,cos,sin,pow,clamp,fade,min,max,mix,gauss,sheet,tint,part,vector,curve,inkMaterial} from './drawing.js'
import {measurements} from './costume.js'
const up=vector(0,-1,0)
const hoof=0x3d3846,steel=0x827977
function digits(group,side,skin,ling,hold){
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
  let curl=hold?.53:ling?.33:.386
  let shift=hold?-11+6.31*(j-1.75):(j-1.5)*3.782
  const knuckle=where(x,y,6.21),mid=where(x+shift*.31,y+len*.41,6.8-2*curl)
  const top=where(x+shift*.81,y+len*.752,5.64-10*curl)
  const finger=where(x+shift,y+len*(1-.13*curl),5.4-(hold?20.9:27+j*4.16)*curl)
  hand.strand([where(x*.95,y-16.3,5.3),knuckle,mid,top,finger],t=>r*(2.24-.716*t+.152*gauss(t-.52,.072)),tone,18,10)
  hand.oval(...finger,r*.763,r*.93,r*.731,skin,12,8)
  hand.oval(finger[0],finger[1]-2.8,finger[2]+r*.53,r*.587,6.72,2.52,tint(skin,1.15),10,7)
  hand.oval(...knuckle,r*1.18,r*1.061,r*1.069,skin,10,7)
  for(let n=1;n<=2;n++){
    let a=n===1?mid:top
    hand.strand([[-.61,0,.828],[0,-.84,.954],[.6,-.07,.837]].map(([u,v,w])=>[a[0]+u*r,a[1]+v,a[2]+w*r]),.572,tint(skin,.644),5,4)
  }
 }
 const thumb=(hold?[[-17,26,1],[-21,37,-15],[-17,63,-28],[-14,85,-28],[-29,106,-26]]:
  [[-18,23,1],[-30,43,-6],[-42,59,-17],[-48,78,-19],[-48,94,-23]]).map(q=>where(...q))
 hand.strand(thumb,t=>mix(32,17,t),tone,19,10)
 hand.oval(...thumb.at(-1),8.774,10.72,9.67,skin,12,8,.416*side)
 hand.oval(thumb.at(-1)[0],thumb.at(-1)[1]+3.441,thumb.at(-1)[2]-7,6,8.2,2.937,highlighted,12,7)
 const name=hold?'Print grip':'Relaxed hand'
 const mesh=hand.build(group,name,inkMaterial('hand',{light:.219,rim:.109}))
 // Uncurl from the joints as the reader releases the print. Keep a shallow
 // arch across the knuckles as his fingertips line up on a single plane.
 if(!hold&&!ling&&side<0){
   const p=mesh.geometry.attributes.position,d=p.clone()
   for(let i=0;i<d.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const f=fade(77,158,y),t=fade(25,42,x)*fade(26,63,y)*fade(118,94,y)
    d.setXYZ(i,x+f*x*.168+t*14.74,y+f*3.2,z-f*13.2+t*6.27)
   }
   mesh.geometry.morphAttributes.position=[d]
   mesh.updateMorphTargets()
 }
 return mesh
}
export function arm(shoulders,ling,s){
 const {arm:a,forearm:b,shoulder,span,waist,skin}=measurements(ling),l=a+b
 const base=part(shoulders,s>0?'Left shoulder':'Right shoulder',s*span,shoulder-waist,-7)
 const sleeve=sheet(),cloth=ling?0xf7f1ee:0xe3e3db
 // The forearm narrows slightly above the wrist and expands at the elbow.
 sleeve.ring([[-l-5,24,18],[-l+14,24,19],[-l+57,28,25],[-l+139,34,34],[-a-46,37,39],[-a+3,34,35],[-a+81,38,39],[-a+126,44,41],[-68,42,43],[-32,34,41]],(u,v)=>tint(skin,.972+.082*cos(u*6.28)),22)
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
   sleeve.ring([[w-14,26,25],[w-12,31,29],[w+9,31,29],[w+14,28,25]],hoof,26,7)
   sleeve.oval(0,w,27,18,18,5,steel,22,10)
   sleeve.oval(0,w,31,15,15,4,0x203340,22,9)
   for(let j=0;j<12;j++)sleeve.oval(sin(j*pi/6)*12,w+cos(j*pi/6)*12,34.6,1,.94,.98,0xf5debb,6,4)
   sleeve.strand([[-8,w+3,35],[0,w,35],[6,w+8,35]],1.31,0xffdeb5,4)
 }
 const temp=sleeve.build(null,'Sleeve',inkMaterial('sleeve',{light:.269,rim:.169}))
 const mesh=new T.SkinnedMesh(temp.geometry,temp.material)
 mesh.receiveShadow=true;mesh.frustumCulled=false
 let positions=mesh.geometry.attributes.position,weights=[],indices=[]
 for(let i=0;i<positions.count;i++){
  const w=fade(a-79,a+77,-positions.getY(i))
  weights.push(1-w,w,0,0);indices.push(0,1,0,0)
 }
 mesh.geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4))
 mesh.geometry.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
 const upper=new T.Bone(),lower=new T.Bone()
 mesh.add(upper);upper.add(lower);lower.position.y=-a
 mesh.bind(new T.Skeleton([upper,lower]));base.add(mesh)
 const hand=part(shoulders,'Hand')
 const open=digits(hand,s,skin,ling,false),grip=digits(hand,s,skin,ling,true)
 const axis=vector(),toward=vector(),pole=vector(),elbow=vector(),dir=vector(),Q=new T.Quaternion()
 function move(target,quat,hold,flare=.12,extend=0){
  if(open.morphTargetInfluences)open.morphTargetInfluences[0]=extend
  axis.subVectors(target,base.position)
  const len=clamp(axis.length(),abs(a-b)+.1,a+b-.18)
  axis.normalize();toward.copy(axis).multiplyScalar(len)
  const projection=(a*a+len*len-b*b)/(2*len),radius=Math.sqrt(max(0,a*a-projection*projection))
  pole.set(s*(.214+flare),-1.09,-.984)
  pole.addScaledVector(axis,-axis.dot(pole)).normalize()
  elbow.copy(axis).multiplyScalar(projection).addScaledVector(pole,radius)
  upper.quaternion.setFromUnitVectors(up,dir.copy(elbow).normalize())
  lower.quaternion.setFromUnitVectors(up,dir.subVectors(toward,elbow).normalize())
  lower.quaternion.premultiply(Q.copy(upper.quaternion).invert())
  hand.position.copy(toward).add(base.position)
  hand.quaternion.copy(quat)
  open.visible=!hold;grip.visible=!!hold
  return len
 }
 return {hand,move,base,upper,lower}
}
