// Planting beds. The trunk and soil are visible between open sprays of leaves.
// Use the same world-space wind clock as the trees.
import {T,pi,scene,v} from './engine.js'
import {foliage,stream,buffer,spray,breeze} from './sprigs.js'
const beds=[],lawns=[]
const frustum=new T.Frustum(),pv=new T.Matrix4(),sphere=new T.Sphere()
function plant(list,x,y,z,w,h,d,colour){
 const o=new T.Object3D()
 o.position.set(x,y,z);o.rotation.y=(x+z)*5.324
 o.scale.set(w,h,d);o.updateMatrix()
 list.push({matrix:o.matrix.clone(),x,y,z,c:new T.Color(colour)})
}
export const shrub=(x,y,z,w,h,d,c)=>plant(beds,x,y,z,w,h,d,c)
export function verge(x,y,z){
 const r=stream((x*224195+z*89513)**2%8054079)
 for(let i=0;i<2;i++){
  let t=r()*2*pi,l=r()*.47
  plant(lawns,x+l*Math.cos(t),y,z+l*Math.sin(t),.69+r()*.37,.61+r(),.614+r()*.387,[0x72914e,0xb1b568,0x849f54,0x84a463][Math.floor(r()*4)])
 }
}
function plantMesh(rank){
 const g=buffer(),r=stream(42147)
 for(let i=0;i<[55,22][rank];i++){
  const a=i*2.4+.117*r(),h=(i+.2)/[55,22][rank],tilt=.166+h*1.425
  const len=(.864+.35*r())*(rank?1.047:1)
  let o=v(.15*Math.cos(a),.009+h*.189,.15*Math.sin(a))
  let c=new T.Color(0xffffff).multiplyScalar(.566+.788*h+r()*.51)
  spray(g,o,a,len,tilt,r()*1.42-.71,c,Math.floor(r()*4),rank?1:2,r)
 }
 return g.build()
}
function blades(){
 const g=buffer(),r=stream(19272)
 for(let i=0;i<82;i++){
   let x=r()-.5,z=r()-.5,h=.054+r()*.164,a=r()*pi*2,w=.009+r()*.014
   let t=new T.Color(0xffffff).multiplyScalar(.647+r()*.65)
   let base=t.clone().multiplyScalar(.536)
   let co=Math.cos(a),si=Math.sin(a),n=v(-si,.779,co).normalize()
   const vert=(x,y,z,c)=>g.vertex(v(x,y,z),c,0,0,n)
   let u=vert(x-w*co,-.029,z-w*si,base)
   vert(x+w*co,-.029,z+w*si,base)
   vert(x-h*.411*si,h,z+h*.411*co,t)
   g.index.push(u,u+1,u+2)
 }
 return g.build()
}
let sets=[]
export function growBorders(){
 const grass=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 grass.onBeforeCompile=s=>{
  s.uniforms.windClock=breeze
  s.vertexShader='uniform float windClock;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec3 anchor=(instanceMatrix*vec4(position,1.)).xyz;
    transformed.x+=.217*max(position.y,0.)*sin(dot(anchor.xz,vec2(2.37,1.435))+2.38*windClock);`)
 }
 for(let [leaves,list,part,mat,lo,hi]of [
  ['Hedges',beds,plantMesh(0),foliage,0,25],
  ['Shrubs',beds,plantMesh(1),foliage,25,95],
  ['Groundcover',lawns,blades(),grass,0,32]
 ]){
  const mesh=new T.InstancedMesh(part,mat,list.length)
  mesh.name=leaves;mesh.frustumCulled=false
  mesh.castShadow=list===beds;mesh.receiveShadow=true
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(mesh);sets.push({mesh,list,lo:lo*lo,hi:hi*hi})
 }
}
export function gardenWind(camera){
 frustum.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 for(let {mesh,list,lo,hi}of sets){
  mesh.count=0
  for(let b of list){
   let dist=(camera.position.x-b.x)**2+(camera.position.z-b.z)**2
   if(dist<lo||dist>hi)continue
   if(dist>15*15){
    sphere.center.set(b.x,b.y+.328,b.z);sphere.radius=1.58
    if(!frustum.intersectsSphere(sphere))continue
   }
   mesh.setColorAt(mesh.count,b.c)
   mesh.setMatrixAt(mesh.count++,b.matrix)
  }
  mesh.visible=mesh.count>0
  if(mesh.visible){mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=true}
 }
}
