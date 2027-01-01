import {T,v,pi,scene,solid,practical,clamp,label,B,flush} from './engine.js'
import {fabricate} from './fabricate.js'
import {floor,height} from './quarter.js'
import {seat} from './addresses.js'
import {calls,stops} from './clockroad.js'

const mint=0x67b39a,ivory=0xf3e4bc,brass=0xc9903e,navy=0x214c4e,steel=0x8b999c,ink=0x28373a
const xp=s=>s.x+s.d*1.831
function board(s,x,y,z){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=768
 const c=canvas.getContext('2d')
 c.fillStyle='#fef2d5';c.fillRect(0,0,512,768)
 c.fillStyle='#165356';c.fillRect(0,0,512,183)
 c.fillStyle='#ffe092';c.font='bold 98px Arial';c.fillText('07',27,129)
 c.fillStyle='#fffbe6';c.font='bold 56px system-ui';c.fillText(s.cn,169,88,330)
 c.font='500 29px system-ui';c.fillText(s.name,172,134)
 c.fillStyle='#b4793c';c.fillRect(0,183,512,10)
 c.fillStyle='#37483e';c.font='bold 26px Arial'
 c.fillText(s.d>0?'EASTBOUND   →   EAST LINE':'WESTBOUND   →   WEST FERRY',38,244)
 c.fillStyle='#347166';c.fillRect(56,287,6,330)
 for(let i=0;i<7;i++){
  let j=s.d===1?i:6-i,y=298+54*i,on=j===s.id
  c.fillStyle=on?'#c25629':'#347166';c.beginPath();c.arc(59,y,on?15:10,0,2*pi);c.fill()
  c.font='bold 28px system-ui';c.fillText(stops[j][1],92,y+11)
  c.font=(on?'bold ':'')+'25px system-ui';c.fillText(stops[j][2],276,y+10,212)
 }
 c.fillStyle='#e5d6b3';c.fillRect(0,682,512,100);c.fillStyle='#264d4b'
 c.font='bold 25px system-ui';c.fillText('鹭巢公交  /  LU CHAO     •     全天服务',37,736)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const o=new T.Mesh(new T.PlaneGeometry(.597,.896),new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0x7f6d52}))
 o.userData.detail=[x,z,27];o.position.set(x,y,z);o.rotation.y=s.d===1?pi:0;o.name='Route map • '+s.name
 scene.add(o)
}
function platform(s){
 const g=fabricate(),x=s.x,d=s.d,z=-96+5.34*d,y=floor(x,z)
 const ledge=(u,h,w,a,b,c,k,rot)=>g.box(x+u*d,y+h,z+d*w,a,b,c,k,rot)
 for(let i of [-1,1]){
  const u=x+1.449*i
  g.rod([u,y-.221,z],[u,y+2.489,z],.064,navy,true)
  g.rod([u,y-.158,z],[u,y+.224,z],.116,ink,true)
  g.rod([u,y+1.862,z],[u,y+2.444,z-1.113*d],.032,navy)
  g.rod([u,y+2.434,z+.252*d],[u,y+2.438,z-1.347*d],.052,navy,true)
  solid(u,z,.18,.18,y-.213,y+2.51)
 }
 // Folded canopy and chipped enamel strip.
 ledge(0,2.526,-.505,4.23,.116,1.753,navy,[d*.036,0,0])
 for(let j=-7;j<=7;j++)ledge(j*.288,2.594,-.505,.032,.028,1.719,mint,[d*.036,0,0])
 ledge(0,2.482,-1.382,4.232,.224,.044,mint)
 ledge(0,2.41,-1.411,4.215,.042,.026,ivory)
 ledge(0,2.428,-.61,2.338,.034,.11,ivory)
 practical(x,y+2.384,z-.59*d,0xffdd9f,9.3,4.3,.61,.133)
 // Wooden bench with six slats, bolted struts and a waist-height guard.
 for(let k=0;k<6;k++)ledge(-.224,.473,-.239-k*.069,2.187,.047,.061,k%2?0x984c2b:0xbc6533)
 for(let k=0;k<3;k++)ledge(-.224,.654+k*.1,-.141,2.192,.084,.058,0x984f34)
 for(let t of [-1,1]){
  ledge(-.224+t*.876,.191,-.395,.072,.54,.24,navy)
  ledge(-.224+t*.876,.637,-.072,.063,.529,.067,navy)
 }
 solid(x-.224*d,z-.361*d,2.239,.554,y-.13,y+.938)
 seat(x-.224*d,y,z-.381*d,d>0?pi:0,2.171,.496)
 ledge(0,1.827,0,2.815,.459,.093,navy)
 label(x,y+1.834,z-.059*d,2.715,.428,s.cn,'#fff2cd','#1d5354',d>0?pi:0,s.name.toUpperCase()+'   /   07')
 const u=xp(s)
 ledge(1.831,1.175,-.36,.077,2.524,.077,navy)
 ledge(1.831,1.429,-.376,.666,.966,.073,navy)
 board(s,u,y+1.429,z-.421*d)
 solid(u,z-.368*d,.636,.147,y-.1,y+2.402)
 // Bus stop flag on the back as approached on foot.
 label(u,y+1.426,z-.322*d,.63,.716,'07','#fff6e0','#1b605b',d<0?pi:0,'BUS')
 const mesh=g.mesh('Bus stop • '+s.name);mesh.userData.detail=[x,z,102];scene.add(mesh)
 // Kerb marks at either end of the bay. The surface varies in both axes.
 for(let i=-4;i<5;i++){
  let u=x+i,w=-96+d*3.855
  B(u,height(u,w)-.074,w,.79,.012,.123,0xffbf4e,'flat',0,0,height(u+.5,w)-height(u-.5,w))
 }
}
export function halts(){
 for(let s of calls)platform(s)
 flush('Clock Road • platform bays',false,65)
}
