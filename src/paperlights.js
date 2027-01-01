// Washi ribs, two brass collars and the silk tassel all move around the hook.
// Light radiance, the lens halo and the gold reflections share one switch.
import {T,v,scene,B,C,pi,line,nocturne,practical,lampsAtNight} from './engine.js'
import {fabricate} from './fabricate.js'
import {fieldStop,animateNear} from './fieldwork.js'
import {breeze} from './sprigs.js'
const brass=0xd6a656,rattan=0x825126,lacquer=0x5c281d
export const feastLight={value:1}
const key='egret-lanterns-v1'
try{if(localStorage.getItem(key)==='0')feastLight.value=0}catch{}
function form(){
 const g=fabricate(),N=20
 const p=[],i=[],lat=14,ring=v()
 for(let j=0;j<=lat;j++){
  const t=j/lat,h=-.073-.721*t,w=.288*Math.pow(1-Math.pow(2*t-1,4)*.887,.25)
  for(let m=0;m<N;m++){
   let a=pi*2*m/N
   p.push(Math.cos(a)*w,h,Math.sin(a)*w)
   if(!j)continue
   const a0=(j-1)*N+m,b=(j-1)*N+(m+1)%N
   i.push(a0,b,a0+N,b,b+N,a0+N)
  }

 }
 const shell=new T.BufferGeometry()
 shell.setAttribute('position',new T.Float32BufferAttribute(p,3));shell.setIndex(i);shell.computeVertexNormals()
 g.append(shell,0,0,0,1,1,1,0xd5381c)
 for(let a of [-.066,-.804]){
  g.rod([0,a-.036,0],[0,a+.035,0],.174,lacquer,true)
  for(let t of [-.029,.03])g.rod([0,a+t-.008,0],[0,a+t+.008,0],.18,brass,true)
 }
 g.rod([0,0,0],[0,-.069,0],.029,rattan,true)
 g.rod([0,-.837,0],[0,-.938,0],.017,brass,true)
 g.orb(0,-.924,0,.046,.056,.046,0xfcb752)
 for(let j=0;j<10;j++){
  const a=j*2.4
  g.rod([.009*Math.cos(a),-.948,.009*Math.sin(a)],[.043*Math.cos(a),-1.116-.018*(j%3),.043*Math.sin(a)],.011,j%3?0xcb5920:0xfeaa37)
 }
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.677,side:T.DoubleSide})
 mat.onBeforeCompile=s=>{
  s.uniforms.power=feastLight;s.uniforms.night=nocturne
  s.vertexShader='varying vec3 silk;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsilk=position;')
  s.fragmentShader='varying vec3 silk; uniform float night,power;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    float mid=1.-smoothstep(.115,.416,abs(silk.y+.43));
    float mask=smoothstep(.19,.26,length(silk.xz));
    // Filter closely spaced silk ribs as they become subpixel.
    float line=abs(fract((silk.y+.073)/.0721+.5)-.5)*.0721;
    float fw=max(.00067,.46*fwidth(silk.y));
    float rib=(1.-smoothstep(.0038-fw,.0038+fw,line))*(1.-smoothstep(.014,.054,fw));
    float edge=min(abs(silk.y+.151),abs(silk.y+.711));
    float gilt=(1.-smoothstep(.009-fw,.009+fw,edge))*mask;
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.43,.38,.284),rib*mask);
    outgoingLight=mix(outgoingLight,vec3(.624,.288,.061),.797*gilt);
    float ribs=.994-.476*rib;
    float self=(.347+night*1.746)*power*mid*mask*ribs;
    outgoingLight+=vec3(1.4,.203,.059)*self*(.04+.91*diffuseColor.r);
    #include <opaque_fragment>`)
 }
 return g.mesh('Pleated lantern',mat)
}
export function lanterns(x,z){
 const pendants=[],sources=[]
 function attach(u,h,t,size=1,drops=.24,bright=1){
  if(drops>0)line([u,h,t],[u,h-drops,t],.01,rattan,'metal')
  pendants.push({x:u,y:h-drops,z:t,size,offset:u*.613+t*.872})
  const power=8.371*bright
  practical(u,h-drops-.492*size,t,0xff6c29,power,3.739*size+1.691,.127,.422*size)
  const source=lampsAtNight.at(-1)
  sources.push([source,power])
 }
 function finish(a,b,y){
  const q=form(),o=new T.InstancedMesh(q.geometry,q.material,pendants.length)
  o.castShadow=false;o.receiveShadow=true;o.userData.detail=[x,z,92]
  o.name='Guildhall • lantern procession'
  const point=new T.Object3D()
  const update=t=>{
   for(const [i,p] of pendants.entries()){
    const sway=.076*Math.sin(t*1.681+p.offset)*Math.cos(t*.67+p.offset*.66)+.029*Math.sin(t*3.427+p.x)
    point.position.set(p.x,p.y,p.z);point.scale.setScalar(p.size)
    point.rotation.set(.031*Math.cos(t*1.163+p.offset),p.offset,sway)
    point.updateMatrix();o.setMatrixAt(i,point.matrix)
   }
   o.instanceMatrix.needsUpdate=true
  }
  update(0);o.computeBoundingSphere();scene.add(o)
  animateNear(x,z,89,update)
  const off='Light the courtyard lanterns',on='Dim the lanterns'
  const mode=fieldStop(a,y,b,feastLight.value?on:off,({sound,redraw})=>{
   feastLight.value=1-feastLight.value
   for(let [s,power] of sources){s.power=feastLight.value*power;s.halo=feastLight.value*.39}
   mode.verb=feastLight.value?on:off
   try{localStorage.setItem(key,String(feastLight.value))}catch{}
   sound('seat');redraw()
   return feastLight.value?'The lanterns come on, all the way to the hall.':'Only the fixed lights remain on.'
  },2.247)
  if(!feastLight.value)for(let [s] of sources)s.power=s.halo=0
 }
 return {attach,finish}
}
