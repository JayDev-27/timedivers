// Assemble small hard-surface parts into a single indexed draw with vertex colours.
// Hinges and spinning parts stay separate. All dimensions are metres.
import {T,v,pi} from './engine.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const parts={box:new T.BoxGeometry(),round:new RoundedBoxGeometry(1,1,1,1,.118),
 cyl:new T.CylinderGeometry(1,1,1,14),rod:new T.CylinderGeometry(1,1,1,6,1,true),
 orb:new T.SphereGeometry(1,18,11)}
const temporary=new T.Object3D(),up=v(0,1,0),unit=v(1,1,1)
const hardware=new T.MeshStandardMaterial({roughness:.522,metalness:.169,vertexColors:true})
const p=v(),n=v(),normalMatrix=new T.Matrix3(),tint=new T.Color()
export function fabricate(){
 let P=[],N=[],F=[],C=[]
 function append(g,x,y,z,w,h,d,color,rot){
  const ob=temporary
  ob.position.set(x,y,z)
  if(rot?.isQuaternion)ob.quaternion.copy(rot)
  else ob.rotation.set(rot?.[0]||0,rot?.[1]||0,rot?.[2]||0,'YXZ')
  ob.scale.set(w,h,d);ob.updateMatrix();normalMatrix.getNormalMatrix(ob.matrix)
  tint.set(color)
  const start=P.length/3,{position:pt,normal:normal}=g.attributes
  for(let i=0;i<pt.count;i++){
   p.fromBufferAttribute(pt,i).applyMatrix4(ob.matrix)
   n.fromBufferAttribute(normal,i).applyNormalMatrix(normalMatrix)
   P.push(p.x,p.y,p.z);N.push(n.x,n.y,n.z);C.push(tint.r,tint.g,tint.b)
  }
  if(g.index)for(let id of g.index.array)F.push(start+id)
  else for(let i=0;i<pt.count;i++)F.push(start+i)
 }
 function rod(a,b,r,c,solid=false){
  let delta=v(b[0]-a[0],b[1]-a[1],b[2]-a[2]),len=delta.length()
  if(len<1e-5)return
  append(solid?parts.cyl:parts.rod,(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5,r,len,r,c,new T.Quaternion().setFromUnitVectors(up,delta.normalize()))
 }
 function curve(array,r,c,m=12){
  let geom=new T.TubeGeometry(new T.CatmullRomCurve3(array.map(p=>v(...p))),m,r,6)
  append(geom,0,0,0,1,1,1,c);geom.dispose()
 }
 function hoop(x,y,z,R,r,c,rot,m=48){
  let g=new T.TorusGeometry(R,r,9,m)
  append(g,x,y,z,1,1,1,c,rot);g.dispose()
 }
 function mesh(name,material=hardware){
  const g=new T.BufferGeometry()
  for(let [k,a] of [['position',P],['normal',N],['color',C]])g.setAttribute(k,new T.Float32BufferAttribute(a,3))
  g.setIndex(F);g.computeBoundingSphere();g.computeBoundingBox()
  const o=new T.Mesh(g,material);o.castShadow=o.receiveShadow=true;o.name=name
  return o
 }
 return {box:(...a)=>append(parts.box,...a),round:(...a)=>append(parts.round,...a),orb:(...a)=>append(parts.orb,...a),rod,curve,hoop,mesh,append}
}
