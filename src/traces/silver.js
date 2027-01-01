// A cropped planar reflection. The mirror fills the off-axis camera's
// frustum, so one small target can resolve details like the edge of a pass.
import {T,scene,camera,renderer,pi,v} from '../engine.js'
export function silver(parent,x,y,z,w,h,ry=0,round=false){
 const target=new T.WebGLRenderTarget(512,Math.max(128,Math.round(512*h/w)),{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType})
 const geo=round?new T.CircleGeometry(w/2,80):new T.PlaneGeometry(w,h)
 const material=new T.ShaderMaterial({
  uniforms:{im:{value:target.texture}},
  vertexShader:`varying vec2 q;
    void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 q;uniform sampler2D im;
    void main(){
      vec3 c=texture2D(im,vec2(1.-q.x,q.y)).rgb;
      float shine=smoothstep(.48,.493,sin((q.x+q.y*.41)*7.3)*.5);
      c=c*vec3(.818,.914,.963)+vec3(.044,.064,.092)+.038*shine;
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 })
 const mesh=new T.Mesh(geo,material)
 mesh.userData.owns=true;mesh.position.set(x,y,z);mesh.rotation.y=ry
 mesh.name='Witness glass';parent.add(mesh)
 const cam=new T.PerspectiveCamera(),eye=v(),q=new T.Quaternion(),turn=new T.Quaternion().setFromAxisAngle(v(0,1,0),pi)
 let since=-4
 function draw(t){
   mesh.updateWorldMatrix(true,false)
   mesh.worldToLocal(eye.copy(camera.position))
   if(eye.z<.09||eye.lengthSq()>118||t-since<.017)return
   since=t
   const {x,y,z}=eye
   eye.z=-z;cam.position.copy(eye.applyMatrix4(mesh.matrixWorld))
   cam.quaternion.copy(mesh.getWorldQuaternion(q)).multiply(turn)
   cam.near=z+.0022;cam.far=201;cam.layers.enable(1);cam.layers.enable(7)
   const s=cam.near/z
   cam.projectionMatrix.makePerspective((x-w*.5)*s,(x+w*.5)*s,(h*.5-y)*s,(-y-h*.5)*s,cam.near,cam.far)
   cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
   cam.updateMatrixWorld()
   const old=renderer.getRenderTarget()
   mesh.visible=false
   const pool=renderer.shadowMap,keep=pool.needsUpdate
   try{
    pool.needsUpdate=false
    renderer.setRenderTarget(target);renderer.render(scene,cam)
   }finally{
    renderer.setRenderTarget(old);pool.needsUpdate=keep;mesh.visible=true
   }
 }
 return {draw,mesh,exit:()=>target.dispose()}
}
