import {mirrorSelf} from './actor.js'
import {apron} from './saltCurve.js'
import {calls} from './clockroad.js'
// Showers and residual water. Rain reads the same cover field as the wet-ground
// pass. Roofs shelter the pavement below and the open sides stay transparent.
import {T,v,clamp,scene,camera,renderer,texture,nocturne} from './engine.js'
import {stream} from './sprigs.js'
import {height} from './quarter.js'
import {ambience} from './ambience.js'
import {onAudioReady} from './mixer.js'
const wet=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:true})
const mirror=new T.PerspectiveCamera(),plane=new T.Plane(),normal=v(),point=v(),forward=v()
const lastPosition=v(1e3),lastLook=v()
const coachToLocal={value:new T.Matrix4().makeTranslation(552,0,0)}
export function shelterBus(root){
 if(!root?.visible){coachToLocal.value.makeTranslation(552,0,0);return}
 root.updateMatrix()
 coachToLocal.value.copy(root.matrix).invert()
}
let rain,mode=0,lastDraw=-1e4,ward,cover
export const weatherUniforms={
 hallReturn:{value:0},rainCover:{value:null},wetFrame:{value:wet.texture},wetPV:{value:new T.Matrix4()},
 wetNoise:{value:texture('./assets/materials/asphalt_02_normal.jpg',false)},
 shower:{value:0},rainTime:{value:0},damp:{value:0}
}
const weatherText=['Clear','Rain','After rain']
export const weather=()=>mode
export function changeWeather(i=(mode+1)%3){
 mode=i
 if(mode&&!rain)build()
 if(rain)rain.visible=i===1
 weatherUniforms.shower.value=i===1?1:0
 weatherUniforms.damp.value=[0,1,.799][i]
 lastDraw=-1e4
 let button=document.querySelector('#rainKey')
 button.setAttribute('aria-pressed',String(i>0));button.firstChild.nodeValue=(i===0?'Rain':i===1?'After rain':'Clear')+' '
 return weatherText[i]
}
export function rainBlend(damp,shower){
 weatherUniforms.shower.value=shower
 weatherUniforms.damp.value=damp
 if(rain)rain.visible=shower>.004
}
export function rainWard(data){
 ward=data
 onAudioReady(()=>{weatherUniforms.rainCover.value??=makeCover(ward)})
}
export function forceWetFrame(){lastDraw=-1e4}
// The cover field stores base pavement height, water retention, and the approximate
// height of the first solid roof over a lane. A half-metre cell resolves the arcades.
function makeCover(d){
 const W=1120,H=800
 cover=new Uint8Array(W*H*4)
 const encode=y=>clamp(Math.round((y+6)*14.9),0,255)
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  let x=-260+i*.5+.25,z=-210+j*.5+.25,y=height(x,z)-.101
  if(x>=-136&&x<=280&&z>0&&z<12.14)y=height(x,6)+apron(x,z)
  if(z>=48&&z<=132&&Math.abs(x+164)<3.5)y=height(x,z)
  let k=(i+j*W)*4
  cover[k]=encode(y)
  cover[k+1]=x< -80&&z>59.4&&z<120.6&&Math.abs(x+164)>3.02?0:247
  cover[k+2]=0;cover[k+3]=0
 }
 const rect=([x,z,w,h],limit,paved=0,park=false)=>{
  for(let j=Math.max(0,Math.floor(2*(z+210)));j<Math.min(H,Math.ceil(2*(z+h+210)));j++)
  for(let i=Math.max(0,Math.floor(2*(x+260)));i<Math.min(W,Math.ceil(2*(x+w+260)));i++){
    const k=4*(j*W+i)
    if(park&&(Math.abs(i*.5-260-x-w*.5)<1.52||Math.abs(j*.5-210-z-h*.5)<1.55))continue
    cover[k+1]=paved;cover[k+2]=Math.max(cover[k+2],Math.round(limit*3));cover[k+3]=park?255:0
  }
 }
 for(let r of d.parks)rect(r,0,9,true)
 for(let [x,z,w,h,base,t]of d.massing)rect([x,z,w,h],Math.max(4,base+t))
 for(let p of d.places){
  if(['L06','L08','L09','L12','L16','L22','L23','L25','L26','L27','L28'].includes(p.id))continue
  if(p.id==='L17')rect([190,23,69,14],6.2)
  else rect(p.rect,['L07','L20'].includes(p.id)?59:14)
 }
 for(let [x,z,w,h]of [[13.91,-5.121,4.224,5.42],[-3.55,12,14.1,10.92],[11.15,12,5.21,12],[-61.85,-13.75,5.01,13.58],[-21.565,-12.07,6.642,11.955],[36.57,-11.553,5.56,11.348]])rect([x,z,w,h],15)
 for(let [cx,w] of [[-9,7.94],[9.36,8.65],[-27,10.42],[29.55,10],[-52,9]])rect([cx-w/2,-12,w,12],14)
 for(let [a,b]of [[-13,13.75],[-32.22,-21.77],[24.55,34.55],[-56.55,-47.5],[-45,-35],[43,54]])rect([a,.031,b-a,1.261],3,54)
 for(const s of calls)rect([s.x-2.11,-96+4.835*s.d-.877,4.222,1.754],height(s.x,s.z)+2.55,51)
 rect([-144.452,-162.622,47.85,26.36],10.235)
 rect([-133.32,-160.475,25.832,23.748],22.63)
 for(let u of [-144.48,-112.319])rect([u,-176.928,15.737,12.083],12.54)
 rect([25,-136,31,28.32],25)
 rect([25,-108.497,31,4.441],8.47)
 rect([30.9,-107.464,14.49,5.699],7.87)
 rect([88,25.338,41.76,15.81],24)
 rect([98.729,21.519,21.131,4.071],4.42)
 for(let x of [88.03,119.011])rect([x,17.847,10.817,7.549],18.383)
 rect([26,10.35,9.53,1.726],3.099,46)
 rect([-17.75,9.465,24.34,2.202],4,48)
 rect([266.58,13,5.79,28.2],4.879)
 rect([264.26,22.9,2.4,4.331],7.867)
 rect([272.36,25.889,2.22,4.272],4.854)
 rect([266.499,38.534,6.149,2.267],10.921)
 rect([-47,134,42,4],3.2,33)
 const tex=new T.DataTexture(cover,W,H);tex.needsUpdate=true
 tex.magFilter=tex.minFilter=T.LinearFilter
 return tex
}
function build(){
 weatherUniforms.rainCover.value??=makeCover(ward)
 const g=new T.InstancedBufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([-1,0,0,1,0,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3])
 const n=14121,start=new Float32Array(n*4),r=stream(91532)
 for(let i=0;i<n*4;i++)start[i]=r()
 g.setAttribute('origin',new T.InstancedBufferAttribute(start,4));g.instanceCount=n
 const mat=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,uniforms:{
  rainCover:weatherUniforms.rainCover,rainTime:weatherUniforms.rainTime,showers:weatherUniforms.shower,night:nocturne,coachToLocal
 },vertexShader:`
  attribute vec4 origin;
  uniform sampler2D rainCover;
  uniform float rainTime,night,showers;
  uniform mat4 coachToLocal;
  varying float opacity;
  varying float vertical;
  void main(){
   vec3 size=vec3(38.,23.,38.);
   vec3 drift=vec3(1.991+origin.w*.438,-12.61-3.218*origin.w,-.518);
   vec3 point=cameraPosition+mod(origin.xyz*size+drift*rainTime-cameraPosition,size)-size*.5;
   vec2 loc=(point.xz+vec2(260.,210.))/vec2(560.,400.);
   vec3 mask=texture2D(rainCover,loc).rgb;
   float roof=max(mask.b*85.,mask.r*17.114)-6.;
   roof=mask.b>.001?mask.b*85.:mask.r*17.114-6.;
   point+=position.y*drift*(.0067+.015*origin.w);
   vec4 mv=viewMatrix*vec4(point,1.);
   mv.x+=position.x*(.0024+.0041*origin.w+.00046*max(-mv.z,0.));
   float d=length(point-cameraPosition);
   float vis=smoothstep(.42,2.4,d)*(1.-smoothstep(9.,19.,d));
   vec3 bus=(coachToLocal*vec4(point,1.)).xyz;
   if(point.y<roof||mv.z>0.||(abs(bus.x)<1.136&&abs(bus.z)<3.26&&bus.y<3.12))vis=0.;
   opacity=vis*showers*(.046+.079*origin.w)*(1.-.361*night);
   vertical=position.y;
   gl_Position=projectionMatrix*mv;
  }`,
  fragmentShader:`
    varying float opacity;
    varying float vertical;
    void main(){
     gl_FragColor=vec4(.649,.788,.913,opacity*(.22+.78*vertical));
    }
  `})
 rain=new T.Mesh(g,mat);rain.name='Rain • open sky';rain.frustumCulled=false;rain.renderOrder=6
 scene.add(rain)
}
export function covered(x,y,z){
 if(!cover)return false
 const offset=4*(Math.floor(2*(x+260))+Math.floor(2*(z+210))*1120)
 return cover[offset+2]>0&&cover[offset+2]/3>y
}
export function rainClock(t){
 weatherUniforms.rainTime.value=t
 let sheltered=false
 if(cover){
   const {x,y,z}=camera.position
   const loc=point.copy(camera.position).applyMatrix4(coachToLocal.value)
   sheltered=covered(x,y,z)||Math.abs(loc.x)<1.16&&Math.abs(loc.z)<3.3&&loc.y<3.11
 }
 ambience(camera.position,weatherUniforms.shower.value,nocturne.value,sheltered)
}
function pavement(x,z){
 if(x>=-136&&x<=280&&z>0&&z<12.04)return height(x,6)-.115
 if(Math.abs(x+164)<3.8&&z>=48&&z<132)return height(x,z)
 return height(x,z)-.103
}
// Reflection camera and oblique near plane follow the local slope. The source
// pass is kept in scene-linear light. No postprocessing or recursive water.
export function mirrorStreet(size){
 const p=camera.position,t=performance.now()
 // The guild uses the same mirror pass for its waxed floor and table.
 // Pick a single predominant plane, even on wet nights.
 const hall=Math.abs(p.x+120.571)<7.79&&p.z< -137.43&&p.z>-162.66
 const silver=p.x> -4.712&&p.x<-.595&&p.z> -10.76&&p.z< -9.112&&p.y<3.55
 const planeY=silver?101:hall?(p.z> -159.176&&p.y>12.648?12.582:p.y<11.51?5.361:0):0
 if(weatherUniforms.hallReturn.value!==planeY)lastDraw=-1e4
 weatherUniforms.hallReturn.value=planeY
 if(!mode&&weatherUniforms.damp.value<.001&&!planeY)return
 camera.getWorldDirection(forward)
 const w=silver?Math.min(1680,Math.round(size.x*1.123)):Math.max(224,Math.min(904,Math.round(size.x*.479))),h=Math.round(size.y*w/size.x)
 if(t-lastDraw<132&&p.distanceToSquared(lastPosition)<.001&&lastLook.dot(forward)>.99998&&wet.width===w&&wet.height===h)return
 wet.setSize(w,h);lastDraw=t;lastLook.copy(forward);lastPosition.copy(p)
 let x=p.x,z=p.z,H=pavement(x,z)
 if(p.y<H+.13)H=p.y-.314
 point.set(x,H,z)
 let sx=clamp(pavement(x+.5,z)-pavement(x-.5,z),-.057,.057)
 let sz=clamp(pavement(x,z+.5)-pavement(x,z-.5),-.071,.071)
 if(x>=-136&&x<=280&&z>0&&z<12.04)sz=0
 if(planeY){sx=sz=0;point.y=planeY}
 normal.set(-sx,1,-sz).normalize()
 if(silver){normal.set(0,0,1);point.set(-1.998,2.046,-10.8365)}
 mirror.layers.enable(1)
 mirror.position.copy(p).sub(point).reflect(normal).add(point)
 mirror.up.set(0,1,0).applyQuaternion(camera.quaternion).reflect(normal)
 mirror.lookAt(forward.reflect(normal).add(mirror.position))
 mirror.far=camera.far;mirror.projectionMatrix.copy(camera.projectionMatrix)
 mirror.updateMatrixWorld()
 weatherUniforms.wetPV.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
 plane.setFromNormalAndCoplanarPoint(normal,point.addScaledVector(normal,.041)).applyMatrix4(mirror.matrixWorldInverse)
 const clip=new T.Vector4(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant)
 const a=mirror.projectionMatrix.elements
 let pointFar=new T.Vector4(Math.sign(clip.x)/a[0],Math.sign(clip.y)/a[5],-1,(1+a[10])/a[14])
 clip.multiplyScalar(2/clip.dot(pointFar));a[2]=clip.x;a[6]=clip.y;a[10]=clip.z+1;a[14]=clip.w
 mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert()
 const hidden=[]
 for(let o of scene.children){
  if(!o.visible)continue
  if(o.isWater||o===rain||o.userData.detail&&Math.hypot(o.userData.detail[0]-x,o.userData.detail[1]-z)>17||['Groundcover','Hedges','Shrubs'].includes(o.name)){
   o.visible=false;hidden.push(o)
  }
 }
 const hideBody=silver?mirrorSelf():null
 renderer.setRenderTarget(wet)
 renderer.render(scene,mirror)
 hideBody?.()
 for(let o of hidden)o.visible=true
}

export const streetFilm=/*glsl*/`
 uniform sampler2D wetFrame,wetNoise,rainCover;
 uniform float rainTime,damp,shower;
 uniform mat4 wetPV;
 uniform float hallReturn;
 vec3 gloss(vec3 color,vec3 p,vec3 eye){
   if(hallReturn>95.){
     vec3 delta=abs(p+vec3(1.998,-2.046,10.8365));
     if(delta.z>.012||max(delta.x,delta.y)>.466)return color;
     vec4 clip=wetPV*vec4(p,1.);
     vec2 uv=clip.xy/clip.w*.5+.5;
     float edge=1.-smoothstep(.455,.467,max(delta.x,delta.y));
     float age=texture2D(wetNoise,p.xy*.41).r;
     vec3 reflected=texture2D(wetFrame,uv).rgb;
     return mix(color,reflected*vec3(.915,.976,.97)+.018*age,edge*.967);
   }
   if(abs(p.x+120.571)>7.264||p.z< -159.261||p.z> -137.561)return color;
   if(hallReturn>10.&&p.y>11.705&&p.y<15.922){
     vec2 local=abs(p.xz+vec2(120.571,148.908));
     float center=1.-smoothstep(1.84,6.58,local.x);
     if(p.y>12.54&&p.y<12.635&&local.x<1.786&&local.y<4.448){
       color*=vec3(.682,.521,.328);
     }else if(p.y<11.781){
       // Soft contact follows the chair spacing and the overhang of the table.
       float f=clamp(floor(local.y/1.506+.5),0.,2.);
       float seat=min(length(local-vec2(2.256,f*1.506)),length(local-vec2(0.,4.923)));
       float table=smoothstep(-.27,1.164,max(local.x-1.751,local.y-4.427));
       float contact=mix(.32,1.,smoothstep(.07,.681,seat))*mix(.154,1.,table);
       vec3 ray=reflect(normalize(p-eye),vec3(0.,1.,0.));
       vec2 lid=p.xz+ray.xz*(3.816/max(.01,ray.y))+vec2(120.571,148.521);
       vec2 delta=abs(lid-vec2(0.,clamp(floor(lid.y/3.888+.5),-1.,1.)*3.888));
       float panel=1.-smoothstep(.219,2.26,max(delta.x,delta.y));
       color=(color*vec3(.487,.407,.229)+vec3(.178,.112,.047)*panel)*contact;
     }else color*=vec3(.75,.78,.584)*(.683+center*.384);
   }else if(hallReturn<10.&&p.y>5.302&&p.y<11.606&&p.z> -158.931){
     color*=vec3(.784,.742,.61);
     if(p.y<5.411){
       vec2 grid=vec2(abs(abs(p.x+120.571)-4.218),abs(fract((p.z+156.851)/5.396+.5)-.5)*5.396);
       color*=mix(.23,1.,smoothstep(.266,1.208,length(grid)))*vec3(.84,.77,.615);
     }
   }
   if(abs(p.y-hallReturn)>.018||abs(p.x+120.571)>6.481)return color;
   vec4 projected=wetPV*vec4(p,1.);
   vec2 at=projected.xy/projected.w*.5+.5;
   vec2 grit=texture2D(wetNoise,p.xz*.181).rg-.5;
   vec2 edge=min(at,1.-at);
   float mask=smoothstep(.0,.04,min(edge.x,edge.y));
   float g=1.-clamp(normalize(eye-p).y,.0,1.);
   vec2 d=vec2(.00061,.0044+g*.00481);
   at+=grit*.022;
   vec3 ref=texture2D(wetFrame,at).rgb*.211;
   for(int j=1;j<=4;j++){
    vec2 q=d*vec2(sin(float(j)*3.86),float(j));
    float w=.166-.027*float(j);
    ref+=w*(texture2D(wetFrame,at+q).rgb+texture2D(wetFrame,at-q).rgb);
   }
   if(hallReturn>10.)return mix(color,ref*vec3(.802,.543,.24),(.146+.331*g*g)*mask);
   return mix(color,ref*vec3(.794,.666,.491),(.112+.387*g*g)*mask);
 }
 vec2 impact(vec2 p,float t){
   vec2 cell=floor(p+.5),q=fract(p+.5)-.5;
   float r=fract(hash(cell)*17.0+t*.92);
   float a=length(q);
   float d=(a-r*.351)*73.;
   return q/(a+.058)*cos(d)*exp(-.087*d*d)*(1.-r)*.72;
 }
 vec3 puddle(vec3 color,vec3 p,vec3 eye,float night){
   vec3 view=eye-p;
   float distanceTo=length(view);
   vec3 n=normalize(cross(dFdx(p),dFdy(p))+vec3(.0000002));
   if(distanceTo>64.||n.y<.628||p.y>10.)return color;
   vec2 uv=(p.xz+vec2(260.,210.))/vec2(560.,400.);
   vec3 mask=texture2D(rainCover,uv).rgb;
   float sy=mask.r*17.114-6.;
   float openGround=mask.g*(1.-smoothstep(.09,.249,abs(sy-p.y)))*(1.-smoothstep(26.,64.,distanceTo));
   if(openGround<.03)return color;
   vec4 projected=wetPV*vec4(p,1.);
   vec2 at=projected.xy/projected.w*.5+.5;
   vec2 grit=texture2D(wetNoise,p.xz*.254).rg-.5;
   float pat=texture2D(wetNoise,p.xz*.0119).r+texture2D(wetNoise,p.zx*.032).g;
   float water=smoothstep(.88,1.11,pat);
   vec2 rip=vec2(0.);
   if(shower>.5&&distanceTo<24.){
    rip=(impact(p.xz*2.,rainTime)+impact(p.zx*2.421+.213,rainTime*1.131));
    rip*=1.-smoothstep(8.,24.,distanceTo);
   }
   float wetness=damp*openGround*mix(.249,.994,water);
   vec2 sampleUV=at+grit*mix(.092,.026,water)+rip*.025;
   float radius=.0011+abs(grit.y)*.097+(1.-water)*.017;
   vec3 reflectColor=texture2D(wetFrame,sampleUV).rgb*.25;
   for(int j=1;j<=3;j++){
    vec2 blur=vec2(.049*grit.x,radius)*float(j)*.617;
    reflectColor+=(texture2D(wetFrame,sampleUV+blur).rgb+texture2D(wetFrame,sampleUV-blur).rgb)*.125;
   }
   float edge=smoothstep(0.,.035,min(min(at.x,at.y),min(1.-at.x,1.-at.y)));
   float fresnel=pow(1.-clamp(dot(view/distanceTo,n),0.,1.),2.7);
   reflectColor*=mix(vec3(.88,.966,1.),vec3(1.118,1.128,1.227),night);
   float shine=wetness*(.204+.563*fresnel)*edge;
   color*=1.-openGround*damp*.374;
   return mix(color,reflectColor,shine)+.076*length(rip)*wetness;
 }
`
