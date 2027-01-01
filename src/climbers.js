// Bougainvillea, jasmine and the feral creeper which has taken over the railway.
// Sprouts are anchored on the individual joints of the stem. No solid mass
// fills the silhouette. Use a local seed so art changes never move a clue.
import {T,v,scene,pi,clamp,line} from './engine.js'
import {stream,buffer,spray,foliage} from './sprigs.js'

const greens=[0x4c802f,0x65903e,0x52752f,0x376749,0x71964c,0x93ae48]
const pink=[0xf64965,0xff7b94,0xdd4368,0xff9376,0xe61352]
export function climbers(tag,x,z,range=67){
 const g=buffer(),r=stream(Math.abs(Math.floor(x*98211+z*13747+52971)))
 const pick=a=>a[Math.floor(r()*a.length)]
 function shoot(o,azimuth,length,rise,clr,roll){
   spray(g,o,azimuth,length,rise,roll??((r()-.5)*2.197),new T.Color(clr).multiplyScalar(.79+r()*.61),Math.floor(r()*4),2,r)
 }
 function trail(u,h,t,fall,reach=0,depth=.155,flowers=false,density=1){
  const start=2*pi*r(),n=Math.max(5,Math.ceil(Math.hypot(fall,reach,depth)*density*7.46)),origin=v(u,h,t)
  let a=origin
  for(let j=1;j<=n;j++){
   let k=j/n,side=j%2?1:-1,point=v(u+reach*k+.089*Math.sin(start+k*7.5)*Math.sin(k*2.408),h-fall*k+.057*Math.sin(start+6*k),t+k*depth+.073*Math.sin(2.99*k))
   line(a.toArray(),point.toArray(),.0085*(1.32-.73*k),0x626230,'flat',true)
   const lg=(.335+r()*.29)*(1.063-.338*k)*density
   shoot(point,side>0?r()*.93:pi-r()*.93,lg,fall>0?-.713+r()*.951:.392+r()*.623,pick(greens),side*.832)
   if(j%3!==0)shoot(point,1.49+(r()-.5)*1.142,lg*.842,r()-.329,pick(greens))
   if(flowers&&r()<.493){
    const peak=point.clone().add(v(.061*side,.087,.155))
    for(let i=-1;i<=1;i++)shoot(peak,pi*.5+i*.753,.147+r()*.109,r()-.377,pick(pink))
   }
   a=point
  }
 }
 function crown(x,y,z,dx,dz,n,l=.49,flowers=false){
  for(let j=0;j<n;j++){
   const az=j*2.4,hr=r(),pt=v(x+(r()-.5)*dx,y+r()*.18,z+(r()-.5)*dz)
   let color=flowers&&r()<.235?pick(pink):pick(greens)
   shoot(pt,az,l*(.681+r()*.673),hr*1.885-.472,color)
  }
 }
 function finish(){
  const mesh=new T.InstancedMesh(g.build(),foliage,1)
  mesh.setMatrixAt(0,new T.Matrix4())
  mesh.name=tag;mesh.castShadow=mesh.receiveShadow=true
  mesh.userData.detail=[x,z,range];scene.add(mesh)
 }
 return {trail,crown,finish}
}

