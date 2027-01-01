// The present and a print must disagree by the right amount. All the public
// dials pick up the same instant, with local offsets kept on the mechanism.
import {T,camera,scene,pi,clamp} from './engine.js'
const clocks=[],two=pi*2
let print=null,since=0,present
const minute=t=>{if(!t)return null;const [h,m]=t.split(':').map(Number);return h*60+m}
const phases=[937,720,1121,1275,358]
export function clockTime(story){present=minute(story?.present)}
export function rewindClock(f){
 print=minute(f?.answer);since=performance.now()*.001
}
let face
function clockType(){
 if(face)return face
 const c=document.createElement('canvas')
 c.width=c.height=1024
 const g=c.getContext('2d')
 g.translate(512,512);g.textAlign='center';g.fillStyle='#23353e';g.textBaseline='middle'
 for(let j=1;j<=12;j++){
   const a=j*pi/6
   g.font='bold 62px "Barlow Condensed",system-ui'
   g.fillText(j+'',354*Math.sin(a),-354*Math.cos(a))
 }
 g.font='600 29px Georgia';g.fillText('YUN   禾',0,-172)
 g.font='bold 18px system-ui';g.fillStyle='#96533b';g.fillText('Q  U  A  R  T  Z',0,213)
 const map=new T.CanvasTexture(c)
 map.anisotropy=4;map.colorSpace=T.SRGBColorSpace
 return face=new T.MeshStandardMaterial({map,alphaTest:.35,roughness:.7})
}
const dark=new T.MeshStandardMaterial({color:0x25303b}),red=new T.MeshStandardMaterial({color:0xb93c24})
const stick=new T.BoxGeometry(1,1,1)
export function clockHands(x,y,z,r,hr,min,offset){
 const pivot=new T.Group()
 pivot.position.set(x,y,z+.099);pivot.name='Quartz dial'
 pivot.userData.detail=[x,z,20+r*19]
 scene.add(pivot)
 const type=new T.Mesh(new T.PlaneGeometry(1.76*r,1.76*r),clockType())
 type.position.z=-.006;pivot.add(type)
 const hands=[]
 for(let [w,len,extra,mat]of [[.048,.481,.067,dark],[.028,.766,.106,dark],[.012,.778,.187,red]]){
   const axis=new T.Group(),hand=new T.Mesh(stick,mat)
   hand.scale.set(r*w,r*(len+extra),.0026)
   hand.position.y=(len-extra)*r/2;axis.add(hand)
   pivot.add(axis);axis.position.z=hands.length*.0037;hands.push(axis)
 }
 const entry={x,z,r,pivot,hands,rest:hr*60+min,offset}
 clocks.push(entry)
 spin(entry,entry.rest,0)
 return entry
}
function spin({hands:[hour,min,sec]},minute,seconds){
 hour.rotation.z=-two*minute/720
 min.rotation.z=-two*minute/60
 sec.rotation.z=-two*seconds/60
}
export function clockTick(t,period){
 for(let c of clocks){
   if(!c.pivot.visible)continue
   const delta=print===null?0:Math.min(4,(t-since)*2.46)
   const freeze=print===null?(present??(c.offset!==undefined?c.rest-(c.offset||0):phases[period])):print
   const time=freeze+(c.offset||0),u=clamp(delta)
   const seconds=print===null?Math.floor(t%60):Math.floor(Math.max(0,t-since))%60
   let m=time
   if(print!==null&&u<1){
    const old=(present??phases[period])+(c.offset||0)
    m=time+(old-time)*Math.pow(1-u,3)
   }
   spin(c,m,seconds)
 }
}
