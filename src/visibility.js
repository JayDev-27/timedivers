// Conservative CPU occlusion. Project *only* opaque, axis-aligned boxes onto
// the four vertical cube faces. A bin counts as blocked only where a complete
// tile lies inside the face. The draw bound must fit behind every covered bin.
// This is independent of eye orientation. A stationary player can pan freely.
import * as T from 'three'
const opts=new URLSearchParams(location.search),enabled=!opts.has('fullscene')
const N=80,range=2.38,K=N/(range*2),O=N/2,L=N*N
const depth=new Float32Array(4*L),walls=new Map(),fixed=[],models=[]
const eye=new T.Vector3(1e4,1e4,1e4),cursor=new T.Vector3()
const low={
 cyl:new T.CylinderGeometry(.5,.5,1,6),disc:new T.CylinderGeometry(.5,.5,1,12),
 cone:new T.CylinderGeometry(.434,.5,1,9),bowl:new T.CylinderGeometry(.5,.277,1,10),
 ball:new T.SphereGeometry(.5,7,4),round:new T.BoxGeometry(),
 rim:new T.TorusGeometry(.478,.022,4,16),tire:new T.TorusGeometry(.46,.04,5,22)
}
const cell=32,key=(x,z)=>x*1024+z
let recent=[],ix=1e5,iz=1e5,dirty=true
export const visibilityStats={enabled,shells:0,skipped:0,lod:0,casters:0}
function wall(mesh,x,y,z,w,h,d){
 if(!enabled||h<1.26||h*Math.max(w,d)<2.21||Math.min(w,d)<.029||Math.max(w,d)>102)return
 let id=key(Math.floor(x/cell),Math.floor(z/cell))
 if(!walls.has(id))walls.set(id,[])
 walls.get(id).push({mesh,x,y,z,w:w*.5,h:h*.5,d:d*.5});dirty=true
}
function staticBox(frustum){
 const W=this.matrixWorld.elements
 if(!W[12]&&!W[13]&&!W[14]&&W[0]===1&&W[5]===1&&W[10]===1&&frustum.intersectsBox){
  return frustum.intersectsBox(this.boundingBox)
 }
 return frustum.intersectsObject(this)
}
const point=new T.Vector3()
export function batch(mesh,shape,mat,tag,alternate){
 if(!enabled||tag.startsWith('Time print ')||tag.startsWith('Timeline •'))return
 const a=mesh.instanceMatrix.array,bb=new T.Box3(),opaque=shape==='box'&&mat!=='clear'&&!mesh.material.transparent
 // RoundedBoxGeometry, box, spheres and our normalized torus stock all fit
 // the unit cube. The procedural item transforms are in world coordinates.
 for(let i=0;i<a.length;i+=16){
  const x=a[i+12],y=a[i+13],z=a[i+14]
  const w=Math.abs(a[i])+Math.abs(a[i+4])+Math.abs(a[i+8])
  const h=Math.abs(a[i+1])+Math.abs(a[i+5])+Math.abs(a[i+9])
  const d=Math.abs(a[i+2])+Math.abs(a[i+6])+Math.abs(a[i+10])
  bb.expandByPoint(point.set(x-w*.5,y-h*.5,z-d*.5))
  bb.expandByPoint(point.set(x+w*.5,y+h*.5,z+d*.5))
  if(!opaque||Math.abs(a[i+1])+Math.abs(a[i+9])>1e-6||Math.min(Math.abs(a[i]),Math.abs(a[i+2]))>1e-6)continue
  wall(mesh,x,y,z,w,h,d)
 }
 bb.expandByScalar(alternate?.196:.018)
 mesh.boundingBox=bb;mesh.intersectsFrustum=staticBox
 const max=shape==='rim'||shape==='ball'||shape==='disc'||shape==='tire'?104:shape==='cyl'?151:Infinity
 const cutoff=alternate?15:shape==='disc'||shape==='cyl'?28:shape==='ball'?24:shape==='round'?33:21
 fixed.push({mesh,bb,near:mesh.geometry,far:alternate||low[shape],cutoff,max:tag==='Harbour beyond the wall'?Infinity:max})
}
export function prop(model){
 if(!enabled)return
 model.updateMatrixWorld(true)
 const bb=new T.Box3().setFromObject(model).expandByScalar(.045),parts=[]
 model.traverse(o=>{if(o.isMesh)parts.push(o)})
 models.push({model,bb,parts})
}
function paint(base,D,X,W,Y,H){
 if(D<.095||D>52)return
 const scale=K/D
 const x0=Math.max(0,Math.ceil(O+(X-W+.006)*scale)),x1=Math.min(N,Math.floor(O+(X+W-.006)*scale))
 if(x0>=x1)return
 const y0=Math.max(0,Math.ceil(O+(Y-H+.006)*scale)),y1=Math.min(N,Math.floor(O+(Y+H-.006)*scale))
 if(y0>=y1)return
 for(let row=base+N*y0,stop=base+N*y1;row<stop;row+=N){
  for(let j=row+x0,j1=row+x1;j<j1;j++)if(depth[j]>D)depth[j]=D
 }
}
function updateDepth(p){
 if(!dirty&&eye.distanceToSquared(p)<1e-10)return
 eye.copy(p);depth.fill(Infinity)
 let x=Math.floor(p.x/cell),z=Math.floor(p.z/cell)
 if(x!==ix||z!==iz||dirty){
   ix=x;iz=z;recent.length=0;dirty=false
   for(let u=x-2;u<=x+2;u++)for(let t=z-2;t<=z+2;t++){
     let group=walls.get(key(u,t));if(group)recent.push(...group)
   }
 }
 visibilityStats.casters=recent.length
 for(let o of recent){
  if(!o.mesh.visible||!o.mesh.parent?.visible)continue
  const dx=o.x-p.x,dy=o.y-p.y,dz=o.z-p.z
  if(Math.abs(dx)>53+o.w||Math.abs(dz)>53+o.d)continue
  paint(dx>0?0:L,Math.abs(dx)-o.w,dz,o.d,dy,o.h)
  paint(dz>0?2*L:3*L,Math.abs(dz)-o.d,dx,o.w,dy,o.h)
 }
}
function occluded(base,front,back,left,right,bottom,top){
 if(front<.132)return false
 const x0=Math.floor(O+left*K/(left<0?front:back)),x1=Math.ceil(O+right*K/(right>0?front:back))
 if(x0<0||x1>N)return false
 const y0=Math.floor(O+bottom*K/(bottom<0?front:back)),y1=Math.ceil(O+top*K/(top>0?front:back))
 if(y0<0||y1>N||y1<=y0||x1<=x0)return false
 for(let row=base+N*y0,stop=base+N*y1;row<stop;row+=N){
  for(let j=row+x0,j1=row+x1;j<j1;j++)if(depth[j]+.054>front)return false
 }
 return true
}
function behind(bb){
 const x=bb.min.x-eye.x,u=bb.max.x-eye.x,z=bb.min.z-eye.z,t=bb.max.z-eye.z,y=bb.min.y-eye.y,h=bb.max.y-eye.y
 if(x>.13&&occluded(0,x,u,z,t,y,h))return true
 if(u<-.13&&occluded(L,-u,-x,z,t,y,h))return true
 if(z>.13&&occluded(2*L,z,t,x,u,y,h))return true
 if(t<-.13&&occluded(3*L,-t,-z,x,u,y,h))return true
 return false
}
export function occlusion(p,shadow){
 if(!enabled)return
 // Layer 1 still casts into the cached sun texture and the reflection pass.
 shadow.camera.layers.enable(1)
 updateDepth(p)
 let total=0,culled=0,coarse=0
 for(const b of fixed){
  const {mesh,bb,max,near,far,cutoff}=b
  if(!mesh.visible||!mesh.parent?.visible)continue
  total++
  const d=bb.clampPoint(p,cursor).distanceToSquared(p)
  const skip=d>max*max||behind(bb)
  mesh.layers.mask=skip?2:1
  if(skip)culled++
  const use=far&&d>cutoff*cutoff
  if(use)coarse++
  mesh.geometry=use?far:near
 }
 for(let {model,bb,parts}of models)if(model.visible){
  const skip=behind(bb)
  for(let o of parts)o.layers.mask=skip?2:1
  total++;if(skip)culled++
 }
 Object.assign(visibilityStats,{shells:total,skipped:culled,lod:coarse})
}
