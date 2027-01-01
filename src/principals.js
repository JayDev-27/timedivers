import {speaking} from './dialogue.js'
import {T,pi,mix,abs,sin,clamp,part,vector,fade} from './drawing.js'
import {portrait} from './portrait.js'
import {measurements,dress,legs} from './costume.js'
import {gripAnchor,gripFrame} from './paperHand.js'
import {printStock} from './printStock.js'
import {arm} from './gestures.js'
import {scene,texture} from './engine.js'
import {softShade} from './actor.js'
// The card is 212 mm across. Its image faces the reader, not the audience.
// The over-shoulder camera can therefore see exactly what he sees.
function print(root){
 const holder=part(root,'Contact print')
 const {emulsion,mat,pressure}=printStock(holder,texture('assets/interface/studio.jpg'))
 let index='',ticket=0,used=null
 async function change(image){
   if(!image||index===image)return
   const id=++ticket
   const picture=new Image();picture.src=image
   await picture.decode()
   if(id!==ticket)return
   const cv=document.createElement('canvas')
   cv.width=1168;cv.height=658
   const g=cv.getContext('2d'),ratio=Math.min(cv.width/picture.width,cv.height/picture.height)
   g.fillStyle='#e2dbca';g.fillRect(0,0,cv.width,cv.height)
   g.drawImage(picture,(cv.width-picture.width*ratio)*.5,(cv.height-picture.height*ratio)*.5,picture.width*ratio,picture.height*ratio)
   used?.dispose()
   const t=new T.CanvasTexture(cv)
   t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
   mat.map=used=t;index=image
 }
 return {holder,emulsion,pressure,change,get image(){return index}}
}
export function principal(ling=false){
 const m=measurements(ling)
 const root=part(scene,ling?'Qiao Ling':'Lu Guang')
 root.scale.setScalar(.001)
 const trunk=dress(root,ling)
 legs(root,ling)
 const pivot=ling?71:54
 const neck=part(trunk,'Neck',0,m.eyes-pivot-m.waist,ling?-18:-14)
 const face=portrait(neck,ling)
 face.skull.position.y=pivot
 const arms=[arm(trunk,ling,-1),arm(trunk,ling,1)],paper=ling?null:print(trunk)
 const shadow=softShade(0,0,0,.88,.476,.543)
 delete shadow.userData.detail
 const target=vector(),relax=vector(),rotation=new T.Quaternion(),still=new T.Quaternion(),euler=new T.Euler()
 const sweep=new T.Quaternion(),localY=vector(0,1,0)
 const offset=ling?2.81:.921
 root.visible=shadow.visible=false
 function place(x,y,z,a){
  root.position.set(x,y,z);root.rotation.y=a
  shadow.position.set(x,y+.024,z);shadow.rotation.y=a
 }
 function animate(t,opts={}){
  const {read=ling?0:.812,blink,link=0,smile=ling?.572:-.078,turn=.015,lean=0,eyes=-.13,talk=0,feel=0,raise=0,connect=0,peace=false,roll=0,tilt=0,fold=0}=opts
  const time=t+offset,breath=sin(time*2.48),pause=sin(time*.954)
  const seconds=(time+sin(time*.33)*.313)%4.827
  const closure=blink??Math.max(0,1-abs(seconds-1.416)/.109)
  trunk.rotation.set(.025+.006*breath+read*.027,.051*pause+.164*turn,-.011+.004*breath+roll,'YXZ')
  if(!ling)neck.position.set(0,m.eyes-pivot-m.waist+2.3*read-2*clamp(-lean*5),-13+10.2*read)
  neck.rotation.set(.039+.43*read+.011*breath+lean,turn+.016*pause,.031*pause+.018*Math.sin(time*.481)+tilt,'YXZ')
  face.express(t,{blink:closure,link,x:.59*turn+.082*pause,y:eyes-.91*read,smile,talk:speaking(ling?'qiao':'lu',talk),look:feel})
  const center=paper?.holder
  if(center){
    center.visible=read>.025
    paper.pressure.value=1-fade(0,.079,connect)
    center.position.set(-9+7*pause,mix(188,372,read)+2.7*breath,mix(278,351,read)+1.49*breath)
    center.position.x+=connect*48;center.position.y-=connect*17;center.position.z+=connect*39
    center.rotation.set(.994-read*.423-.037*connect+.021*sin(time*1.44),.063*pause+.17*connect,-.022+.12*connect+.021*sin(time*1.598),'YXZ')
  }
  for(let n=0;n<2;n++){
    const s=n?1:-1,limb=arms[n]
    const lift=n?raise:0
    relax.set(s*(m.span+36+5*sin(time*1.719+s)),m.shoulder-m.waist-m.arm-m.forearm+15+breath*3,17+5*pause)
    still.setFromEuler(euler.set(3.029,s*1.144,-s*.097,'YXZ'))
    limb.hand.scale.z=1
    if(center&&center.visible){
     gripAnchor(target,s)
     if(!n&&connect>0)target.x-=82*fade(.022,.182,connect)*(1-fade(.182,.586,connect))
     target.applyQuaternion(center.quaternion).add(center.position)
     rotation.copy(center.quaternion).multiply(still.setFromEuler(gripFrame(euler,s)))
     if(!n&&connect>0){
       const k=connect,sway=sin(k*pi)
       const inv=still.copy(trunk.quaternion).invert()
       const mark=vector(-207-74*sway,1494-21*sway,419-128*sway)
       target.lerp(mark.sub(trunk.position).applyQuaternion(inv),fade(.143,1,k))
       // Clear the edge as the thumb opens, then turn the palm outward.
       rotation.slerp(inv,fade(.146,.954,k))
       rotation.multiply(sweep.setFromAxisAngle(localY,-pi*fade(.17,.794,k)))
     }
     limb.move(target,rotation,true,.067,n?0:connect)
    }else{
     target.copy(relax)
     rotation.copy(still)
     if(lift>0){
      target.lerp(vector(s*(m.span+26),m.shoulder-m.waist+(peace?104:48),peace?166:226),lift)
      if(peace)limb.hand.scale.z=-1
      rotation.slerp(still.setFromEuler(euler.set(.022,.043,peace?-.139:.029,'YXZ')),lift)
     }
     if(fold){
      target.lerp(vector(s*(n?-31:-32),m.shoulder-m.waist-(n?257:182),n?156:195),fold)
      rotation.slerp(still.setFromEuler(euler.set(.122,-s*.61,s*1.432,'YXZ')),fold)
     }
     limb.move(target,rotation,false,.144,0,peace&&lift>.4,fold)
    }
  }
 }
 function hide(on){root.visible=shadow.visible=!on}
 return {place,animate,hide,root,trunk,neck,paper,face,arms,shadow}
}
