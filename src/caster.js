// A separate, tight depth pass for moving skin. The 4K map stays cached while the
// photographer runs. Only directly sunlit receivers in range lose their key light.
import {T,renderer,sun,camera,v} from './engine.js'
const depth=new T.DepthTexture(512,512,T.UnsignedIntType)
depth.compareFunction=T.LessEqualCompare
depth.minFilter=depth.magFilter=T.LinearFilter
const target=new T.WebGLRenderTarget(512,512,{depthTexture:depth,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
const cam=new T.OrthographicCamera(-1.69,1.69,1.69,-1.69,.01,13.2)
const bias=new T.Matrix4().makeScale(.5,.5,.5).setPosition(.5,.5,.5)
const mat=new T.MeshDepthMaterial({colorWrite:false,side:T.DoubleSide})
const shadowScene=new T.Scene(),center=v()
let body,coachRoot
const vehicleDepth=new T.Group()
shadowScene.add(vehicleDepth)
export function shadowCoach(root){
 coachRoot=root
 for(let o of root.children){
  if(!o.isMesh||o.material.transparent||o.material.isMeshBasicMaterial)continue
  const part=new T.Mesh(o.geometry,mat)
  part.matrixAutoUpdate=false;part.userData.transformSource=o
  vehicleDepth.add(part)
 }
}
const bodyDepth=new T.Group(),skins=new WeakMap()
shadowScene.add(bodyDepth)
export function attachCaster(actor){
 if(!actor||body===actor.group)return
 body=actor.group
 bodyDepth.clear()
 if(!skins.has(body)){
  const parts=[]
  body.traverse(skin=>{
   if(!skin.isMesh||skin.name==='Jaw line')return
   const copy=skin.isSkinnedMesh?new T.SkinnedMesh(skin.geometry,mat):new T.Mesh(skin.geometry,mat)
   if(skin.isSkinnedMesh)copy.bind(skin.skeleton,skin.bindMatrix)
   copy.frustumCulled=false;copy.matrixAutoUpdate=false
   copy.userData.transformSource=skin
   parts.push(copy)
  })
  skins.set(body,parts)
 }
 bodyDepth.add(...skins.get(body))
}
export const castUniforms={
  movingDepth:{value:depth},sunDepth:{value:null},
  casterPV:{value:new T.Matrix4()},sunPV:{value:sun.shadow.matrix},
  casterCenter:{value:center},drawCaster:{value:0}
}
export function movingDepth(){
 const q=castUniforms
 q.sunDepth.value=sun.shadow.map?.depthTexture
 const bus=coachRoot?.visible&&coachRoot.position.distanceToSquared(camera.position)<29**2
 const cyclist=bikeDepth.children.length>0
 const person=!!body?.visible
 q.drawCaster.value=(bus||person||cyclist)&&q.sunDepth.value?1:0
 q.movingDepth.value=q.drawCaster.value?depth:q.sunDepth.value
 if(!q.drawCaster.value)return
 vehicleDepth.visible=!!bus
 let span=1.69
 if(bus){
  center.copy(coachRoot.position);center.y+=1.56
  span=5.723
  if(person&&body.position.distanceToSquared(center)<8**2)span=Math.min(8.46,Math.max(span,body.position.distanceTo(center)+1.7))
 }else if(cyclist){
  center.setFromMatrixPosition(bikeDepth.children[0].userData.transformSource.parent.matrixWorld)
  center.y+=.86
  if(person){center.copy(body.position);center.y+=.87}
 }else{center.copy(body.position);center.y+=.86}
 if(cam.right!==span){
   Object.assign(cam,{left:-span,right:span,bottom:-span,top:span,far:span*6.42})
   cam.updateProjectionMatrix()
 }
 cam.position.copy(sun.position).sub(sun.target.position).normalize().multiplyScalar(span*2.48).add(center)
 cam.lookAt(center);cam.updateMatrixWorld()
 bodyDepth.visible=person
 for(const group of [bikeDepth,vehicleDepth,bodyDepth])if(group.visible){
  for(const o of group.children)o.matrix.copy(o.userData.transformSource.matrixWorld)
 }
 q.casterPV.value.multiplyMatrices(bias,cam.projectionMatrix).multiply(cam.matrixWorldInverse)
 renderer.setRenderTarget(target)
 renderer.render(shadowScene,cam)
}
export const casterFilter= /*glsl*/ `
 uniform highp sampler2DShadow movingDepth;
 uniform highp sampler2DShadow sunDepth;
 uniform mat4 casterPV, sunPV;
 uniform vec3 casterCenter;
 uniform float drawCaster;
 float movingShade(vec3 p){
  if(drawCaster<.5||max(max(abs(p.x-casterCenter.x),abs(p.z-casterCenter.z)),abs(p.y-casterCenter.y))>8.)return 0.;
  vec3 r=(casterPV*vec4(p,1.)).xyz;
  if(min(r.x,r.y)<.01||max(r.x,r.y)>.99)return 0.;
  vec3 s=(sunPV*vec4(p,1.)).xyz;
  float activeSun=texture(sunDepth,s-vec3(0.,0.,.00024));
  if(activeSun<.01)return 0.;
  float contact=0.;
  r.z-=.00189;
  for(int k=0;k<9;k++){
   float a=float(k)*2.4;
   float rad=.00075+.00061*float(k);
   contact+=1.-texture(movingDepth,r+vec3(rad*vec2(cos(a),sin(a)),0.));
  }
  return activeSun*contact/9.;
 }
`
const bikeDepth=new T.Group()
shadowScene.add(bikeDepth)
export function attachCycle(root){
 bikeDepth.clear()
 if(!root)return
 root.traverse(o=>{
  if(!o.isMesh)return
  const sample=new T.Mesh(o.geometry,mat)
  sample.matrixAutoUpdate=false;sample.userData.transformSource=o
  bikeDepth.add(sample)
 })
}
