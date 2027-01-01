import {optical,lensKernel} from './optics.js'
import {occlusion,visibilityStats} from './visibility.js'
import {headlights} from './scooter.js'
import {beams,aerial} from './daylight.js'
import {weatherUniforms,streetFilm,mirrorStreet} from "./downpour.js"
import {nightpass,illuminate} from "./lamplight.js"
import {castUniforms,movingDepth,casterFilter} from './caster.js'
import {lightWell} from './lightwell.js'
// Scene-linear lighting. Resolve four sub-samples before combining depth obscurance and glow.
import {T,renderer,camera,scene,sun} from './engine.js'
const size=new T.Vector2()
const quad=new T.Mesh(new T.PlaneGeometry(2,2)), ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
quad.frustumCulled=false
const floatTargets=renderer.extensions.has('EXT_color_buffer_float')
const enabled=floatTargets&&!(new URLSearchParams(location.search)).has('plain')
const linear=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),samples:4})
const half=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false})
const common={frame:{value:linear.texture},depthMap:{value:linear.depthTexture},stepUV:{value:new T.Vector2()},planes:{value:new T.Vector2(camera.near,camera.far)},scaleXY:{value:new T.Vector2()},eyeToWorld:{value:camera.matrixWorld},afternoon:{value:0}}
const pass=(shader,final)=>new T.ShaderMaterial({
 uniforms:{...common,...aerial,...(final?{...optical,...weatherUniforms,...headlights,...nightpass,...castUniforms,effects:{value:half.texture}}:{})},depthWrite:false,depthTest:false,toneMapped:final,
 vertexShader:`varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 uv0;
 uniform sampler2D frame,depthMap;
 uniform vec2 stepUV,planes,scaleXY;
 float viewZ(vec2 p){
  float d=texture2D(depthMap,p).x;
  return planes.x*planes.y/(planes.y-d*(planes.y-planes.x));
 }
 vec3 pos(vec2 p){p=(floor(p/stepUV)+.5)*stepUV;float z=viewZ(p);return vec3((2.*p-1.)*scaleXY*z,-z);}
 float hash(vec2 v){return fract(52.982*fract(dot(v,vec2(.06711056,.00583715))));}
 `+shader
})
const gather=pass(beams+`
 void main(){
  vec2 uv=(floor(uv0/stepUV)+.5)*stepUV;
  vec3 P=pos(uv);
  float Z=-P.z,occ=0.;
  if(Z<70.){
   vec2 x=vec2(stepUV.x,0.),y=vec2(0.,stepUV.y);
   vec3 a=pos(uv+x)-P,b=P-pos(uv-x),c=pos(uv+y)-P,d=P-pos(uv-y);
   vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
   float theta=6.28318*hash(floor(gl_FragCoord.xy));
   vec2 dir=vec2(cos(theta),sin(theta));
   float rad=clamp(.35+.038*Z,.35,1.15);
   vec2 radiusUV=.5*rad/(Z*scaleXY);
   for(int i=0;i<16;++i){
    dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
    float f=(float(i)+1.)/16.;
    vec3 delta=pos(uv+dir*max((f*f)*radiusUV,stepUV*2.))-P;
    float l=length(delta);
    float project=dot(N,delta)/max(.0001,l);
    occ+=max(0.,project-.09)*(1.-smoothstep(0.,rad,l));
   }
   occ=min(.48,occ*.122)*(1.-smoothstep(25.,70.,Z));
  }
  vec3 bloom=vec3(0.);
  for(int j=-1;j<=1;++j)for(int i=-1;i<=1;++i){
   vec3 col=texture2D(frame,uv+vec2(float(i),float(j))*stepUV*2.5).rgb;
   bloom+=min(vec3(3.),max(vec3(0.),col-.68));
  }
  gl_FragColor=vec4(bloom*.1111+beamColour*4.13*shafts(uv,Z),1.-occ);
 }
`,false)
const finish=pass(casterFilter+lightWell+streetFilm+lensKernel+`
 uniform sampler2D effects,nightLight;
 uniform float afterDark;
 uniform vec4 lampOrigin;
 uniform vec2 lampAxis;
 void main(){
  vec2 uv=uv0;
  if(flux>.0){
    vec2 dir=uv-vec2(.5,.516);
    float r=length(dir);
    // Keep radial distance monotonic all the way into the corners.
    // Folded samples would reverse the studio light normal in dark arcs.
    uv-=dir*(.398+.014*sin(46.*r-13.*flux))*flux;
  }
  vec3 col=texture2D(frame,uv).rgb;
  vec4 center=texture2D(effects,uv);
  float z=viewZ(uv);
  float circle=pupil>.00001?defocus(z):0.;
  if(abs(circle)>stepUV.y*.51)col=irisTap(uv,col,z,circle);
  float soften=smoothstep(.51,4.3,abs(circle)/stepUV.y);
  vec3 glow=center.rgb*2.;
  float ao=center.a*2.;
  float edge=0.,weights=2.;
  for(int i=0;i<8;i++){
   float a=float(i)*.7853981;
   vec2 d=vec2(cos(a),sin(a))*stepUV;
   vec4 tap=texture2D(effects,uv+d*2.25);
   float rel=abs(viewZ(uv+d*2.25)/z-1.);
   float w=1.-smoothstep(.008,.045,rel);
   ao+=tap.a*w;weights+=w;
   glow+=texture2D(effects,uv+d*(5.+float(i)*1.41)).rgb;
   edge+=smoothstep(.023,.20,abs(viewZ(uv+d*.76)/z-1.));
  }
  ao=mix(clamp(ao/weights,.5,1.),1.,soften*.79);edge*=1.-soften;
  col*=vec3(ao*ao,ao*ao,ao*mix(ao,1.,.23));
  col+=.022*glow;
  col*=1.-min(edge*.023,.115)*(1.-smoothstep(24.,90.,z));
  if(afternoon>.001 || drawCaster>.5){
    vec3 world=(eyeToWorld*vec4(pos(uv),1.)).xyz;
    if(afternoon>.001){
      // Protect a close exposure from the hot window reflection. Keep the
      // original light shaft visible on the furniture and wall beyond it.
      float closeFocus=smoothstep(.09,.17,focusMetres)*(1.-smoothstep(.423,.61,focusMetres));
      float protection=closeFocus*(1.-smoothstep(.16,.33,abs(z-focusMetres)));
      col=mix(col,westernLight(col,eyeToWorld[3].xyz,world),1.-.87*protection);
    }
    col*=1.-movingShade(world)*vec3(.694,.63,.479);
   }
  if(afterDark>.0){
    vec4 l=texture2D(nightLight,uv);
    // Cap direct lamp gain in the plane of a macro shot. This protects
    // ink and skin directly under the studio pendants without darkening
    // the defocused backgrounds or changing the street in normal play.
    float subject=pupil>.0001?1.-smoothstep(.12,.922,abs(z-focusMetres)):0.;
    vec3 rad=min(l.rgb,vec3(mix(4.29,.364,subject)));
    col+=afterDark*(col+vec3(.023,.016,.012))*rad*vec3(1.69,1.37,1.04);
    col+=afterDark*min(.53,l.a)*(1.-.69*subject)*vec3(.54,.326,.138);
    col+=afterDark*.014*glow;
    if(lampOrigin.w>.001){
      vec3 hit=(eyeToWorld*vec4(pos(uv),1.)).xyz-lampOrigin.xyz;
      float fwd=dot(hit.xz,lampAxis),side=dot(hit.xz,vec2(lampAxis.y,-lampAxis.x));
      vec2 bulb=vec2(side*1.62,(hit.y+.189*fwd)*2.384)/max(1.,fwd);
      float beam=(1.-smoothstep(.134,.74,length(bulb)))*smoothstep(.86,1.455,fwd);
      beam*=(1.-smoothstep(6.,15.57,fwd))*lampOrigin.w;
      col+=(col+vec3(.027,.021,.019))*vec3(5.2,4.1,2.87)*beam;
    }
  }
  if(hallReturn>.1){
    vec3 wp=(eyeToWorld*vec4(pos(uv),1.)).xyz;
    col=gloss(col,wp,eyeToWorld[3].xyz);
  }else if(damp>.001){
    vec3 wp=(eyeToWorld*vec4(pos(uv),1.)).xyz;
    col=puddle(col,wp,eyeToWorld[3].xyz,afterDark);
  }
  gl_FragColor=vec4(col*exposureCompensation,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  vec3 c=gl_FragColor.rgb;
  float l=dot(c,vec3(.25,.62,.13));
  c=mix(vec3(l),c,1.08);
  vec3 shadows=vec3(.017,.044,.092), hot=vec3(.049,.021,-.012);
  c+=mix(shadows,hot,smoothstep(.21,.86,l));
  c*=1.-.16*dot(uv-.5,uv-.5);
  c+=.011*(hash(gl_FragCoord.xy)-.5);
  if(flux>.0){
   vec2 dir=uv-vec2(.5,.516);
   vec3 streak=vec3(0.);
   for(int i=1;i<=12;++i){
    vec2 s=uv-dir*(flux*float(i)*.031);
    vec2 lag=dir*flux*.043;
    streak+=vec3(texture2D(frame,s+lag).r,texture2D(frame,s).g,texture2D(frame,s-lag).b);
   }
   vec3 exposed=vec3(1.)-exp(-streak*.093);
   c=mix(c,exposed,.75*flux);
   float edge=1.-smoothstep(.01,.21,length(dir)-flux*.53);
   vec3 twin=mix(vec3(.27,.811,1.),vec3(1.,.589,.295),smoothstep(-.044,.044,dir.x));
   c+=edge*flux*(twin+flux);
  }
  gl_FragColor=vec4(c,1.);
 }`,true)
// A tiny 5-by-5 spot meter. Read back 100 bytes at a time, never the frame.
// Log distance is packed to 16 bits to cover feet to distant skylines.
const spot=pass(`
 void main(){
  vec2 d=(gl_FragCoord.xy-2.5)*vec2(stepUV.x/stepUV.y,1.)*.011;
  float q=log2(1.+min(1023.,viewZ(.5+d)))*.1;
  float code=floor(65535.*q+.5);
  gl_FragColor=vec4(floor(code/256.)/255.,mod(code,256.)/255.,0.,1.);
 }`,false)
const probe=new T.WebGLRenderTarget(5,5,{depthBuffer:false})
let waiting=false,measured=0,disabled=false
const rgba=new Uint8Array(100)
export function spotFocus(callback){
 if(!enabled||disabled||waiting||performance.now()-measured<95)return
 measured=performance.now();waiting=true
 quad.material=spot
 renderer.setRenderTarget(probe);renderer.render(quad,ortho)
 renderer.setRenderTarget(null)
 renderer.readRenderTargetPixelsAsync(probe,0,0,5,5,rgba).then(()=>{
  // A single specular highlight, raindrop or fence wire should not steal focus.
  const distances=[]
  for(let j=0;j<25;j++){
   const metres=2**((rgba[j*4]*256+rgba[j*4+1])*10/65535)-1
   distances.push(metres)
   if(j===12)for(let i=0;i<4;i++)distances.push(metres)
  }
  distances.sort((a,b)=>a-b)
  callback(distances[14])
 }).catch(()=>{disabled=true}).finally(()=>{waiting=false})
}
export const profile={draws:0,triangles:0,enhanced:enabled,visibility:visibilityStats}
export function skyBand(period,k){common.eyeToWorld.value=camera.matrixWorld;daypart=k??[1,.591,.039,0,.158][period]}
let daypart=1
// Use the same scene lights, target format and tone mapping as a play
// frame. Compile only the characters, leaving the city to normal culling.
export function prepareCast(groups){
 const prior=renderer.getRenderTarget()
 if(enabled)renderer.setRenderTarget(linear)
 try{
  for(const group of groups)renderer.compile(group,camera,scene)
 }finally{renderer.setRenderTarget(prior)}
}
export function draw(){
 const q=camera.position
 const indoors=Math.max(0,Math.min(1,(7.6-Math.abs(q.x))*.397,(q.z+18.6)*.461,(4.87-q.z)*.236,(7.32-q.y)*.391))
 common.afternoon.value=indoors*daypart*(1.-.828*weatherUniforms.shower.value)
 renderer.info.autoReset=false;renderer.info.reset()
 if(enabled){
  renderer.getDrawingBufferSize(size)
  linear.setSize(size.x,size.y);half.setSize(Math.ceil(size.x/2),Math.ceil(size.y/2))
  common.stepUV.value.set(1/size.x,1/size.y)
  let y=Math.tan(camera.fov*Math.PI/360)
  common.scaleXY.value.set(camera.aspect*y,y)
  renderer.setRenderTarget(linear)
 }
 occlusion(q,sun.shadow)
 renderer.render(scene,camera)
 if(enabled){
  mirrorStreet(size);movingDepth();illuminate(linear.depthTexture,size)
  quad.material=gather;renderer.setRenderTarget(half);renderer.render(quad,ortho)
  quad.material=finish;renderer.setRenderTarget(null);renderer.render(quad,ortho)
 }
 profile.draws=renderer.info.render.calls;profile.triangles=renderer.info.render.triangles
}
