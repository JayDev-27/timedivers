import {T,pi,mix,abs,sin,cos,clamp,part,sheet,inkMaterial,vector,fade} from './drawing.js'
import {portrait} from './portrait.js'
import {measurements,dress,legs} from './costume.js'
import {arm} from './gestures.js'
import {scene,texture} from './engine.js'
import {softShade} from './actor.js'
// The card is 212 mm across. Its image faces the reader, not the audience.
// The over-shoulder camera can therefore see exactly what he sees.
function print(root){
 const holder=part(root,'Contact print')
 const stock=sheet()
 stock.patch(22,9,(u,v)=>[(u-.5)*212,(v-.5)*137,0],0xeadfc8,true)
 for(let [length,y]of [[45,21],[63,16],[52,11]]){
  stock.strand([[-83,y,1],[-83+length,y,1]],1.44,0xb7a697,1,4)
 }
 stock.strand([[1,-53,.6],[1,53,.6]],.795,0x94896f,1,4)
 const back=stock.build(holder,'Fibre paper',inkMaterial('paper'))
 const mat=new T.MeshBasicMaterial({map:texture('assets/interface/studio.jpg'),color:0xfcefd8})
 const emulsion=new T.Mesh(new T.PlaneGeometry(199,112),mat)
 emulsion.position.set(0,3,-.68);emulsion.rotation.y=pi
 holder.add(emulsion)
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
 return {holder,emulsion,change,get image(){return index}}
}
export function principal(ling=false){
 const m=measurements(ling)
 const root=part(scene,ling?'Qiao Ling':'Lu Guang')
 root.scale.setScalar(.001)
 const trunk=dress(root,ling)
 legs(root,ling)
 const neck=part(trunk,'Neck',0,m.eyes-71-m.waist,-18)
 const face=portrait(neck,ling)
 face.skull.position.y=71
 const arms=[arm(trunk,ling,-1),arm(trunk,ling,1)],paper=ling?null:print(trunk)
 const shadow=softShade(0,0,0,.88,.476,.543)
 delete shadow.userData.detail
 const target=vector(),relax=vector(),rotation=new T.Quaternion(),still=new T.Quaternion(),euler=new T.Euler()
 const offset=ling?2.81:.921
 root.visible=shadow.visible=false
 function place(x,y,z,a){
  root.position.set(x,y,z);root.rotation.y=a
  shadow.position.set(x,y+.024,z);shadow.rotation.y=a
 }
 function animate(t,opts={}){
  const {read=ling?0:.812,blink,link=0,smile=ling?.572:-.078,turn=.015,lean=0,eyes=-.13,talk=0,feel=0,raise=0,connect=0}=opts
  const time=t+offset,breath=sin(time*2.48),pause=sin(time*.954)
  const seconds=(time+sin(time*.33)*.313)%4.827
  const closure=blink??Math.max(0,1-abs(seconds-1.416)/.109)
  trunk.rotation.set(.025+.006*breath+read*.027,.051*pause+.164*turn,-.011+.004*breath,'YXZ')
  neck.rotation.set(.039+.43*read+.011*breath+lean,turn+.016*pause,.031*pause+.018*Math.sin(time*.481),'YXZ')
  face.express(t,{blink:closure,link,x:.59*turn+.082*pause,y:eyes-.91*read,smile,talk,look:feel})
  const center=paper?.holder
  if(center){
    center.visible=read>.025
    center.position.set(-9+7*pause,mix(188,372,read)+2.7*breath,mix(278,351,read)+1.49*breath)
    center.position.x+=connect*89;center.position.y-=connect*72
    center.rotation.set(.994-read*.423+.021*sin(time*1.44),.063*pause+.17*connect,-.022-.29*connect+.021*sin(time*1.598),'YXZ')
  }
  for(let n=0;n<2;n++){
    const s=n?1:-1,limb=arms[n]
    const lift=n?raise:0
    relax.set(s*(m.span+36+5*sin(time*1.719+s)),m.shoulder-m.waist-m.arm-m.forearm+15+breath*3,17+5*pause)
    still.setFromEuler(euler.set(3.029,s*1.144,-s*.097,'YXZ'))
    limb.hand.scale.z=1
    if(center&&center.visible){
     target.set(144*s,-123,16).applyQuaternion(center.quaternion).add(center.position)
     rotation.copy(center.quaternion).multiply(still.setFromEuler(euler.set(0,0,s*(.435+(n?.079:-.048)))))
     if(!n&&connect>0){
       const k=connect,sway=Math.sin(k*pi)
       const inv=still.copy(trunk.quaternion).invert()
       const mark=vector(-193-38*sway,1513-21*sway,423-135*sway)
       target.lerp(mark.sub(trunk.position).applyQuaternion(inv),k)
       rotation.slerp(inv,Math.min(1,k*1.54))
       // Face the palm away from the reader, keeping the thumb inward.
       if(k>.077)limb.hand.scale.z=-1
     }
     limb.move(target,rotation,n||connect<.076,.067,connect)
    }else{
     target.copy(relax)
     rotation.copy(still)
     if(lift>0){
      target.lerp(vector(s*(m.span+19),m.shoulder-m.waist+48,266),lift)
      rotation.slerp(still.setFromEuler(euler.set(.022,.043,.029,'YXZ')),lift)
     }
     limb.move(target,rotation,false,.144)
    }
  }
 }
 function hide(on){root.visible=shadow.visible=!on}
 return {place,animate,hide,root,trunk,neck,paper,face,arms,shadow}
}
