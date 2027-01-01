// All skies are local Poly Haven equirectangular plates. Reproject the
// photographic sun onto the actual key light so a reflection, a window flare
// and a shadow agree. Draw at far depth so near buildings reject the sky early.
import {T,scene,camera,sun,v,texture} from './engine.js'
const uniforms={
 oldSky:{value:null},oldRing:{value:new T.Vector4()},blend:{value:1},skyMap:{value:null},solar:{value:v()},ring:{value:new T.Vector4()},
 tint:{value:v()},haze:{value:v()},star:{value:v()},cloudAge:{value:0},
 night:{value:0},overcast:{value:0},warmth:{value:0}
}
const material=new T.ShaderMaterial({uniforms,side:T.BackSide,depthWrite:false,
 vertexShader:`
 varying vec3 ray;
 void main(){
  ray=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position=p.xyww;
 }`,
 fragmentShader:`
 varying vec3 ray;
 uniform sampler2D skyMap,oldSky; uniform float blend; uniform vec4 oldRing;
 uniform vec3 solar,haze,tint,star;
 uniform vec4 ring;
 uniform float cloudAge,night,overcast,warmth;
 void main(){
  vec3 D=normalize(ray);
  float diff=max(0.,dot(D,solar));
  float elev=asin(clamp(D.y,-1.,1.));
  float alt=mix(elev*ring.z/max(.08,ring.y),ring.z+(elev-ring.y)*(1.5707963-ring.z)/max(.08,1.5707963-ring.y),step(ring.y,elev));
  alt=mix(elev,alt,.95);
  vec2 uv=vec2(atan(D.z,D.x)*.159154943+ring.x,abs(alt)*.318309886+.5);
  uv.x+=.000338*cloudAge*(1.-night)*smoothstep(.001,.31,D.y)*(1.-pow(diff,23.));
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  dx.x-=floor(dx.x+.5);
  dy.x-=floor(dy.x+.5);
  vec3 tex=textureGrad(skyMap,uv,dx,dy).rgb;
  if(blend<.9999){
    float past=mix(elev*oldRing.z/max(.08,oldRing.y),oldRing.z+(elev-oldRing.y)*(1.5707963-oldRing.z)/max(.08,1.5707963-oldRing.y),step(oldRing.y,elev));
    vec2 previous=vec2(uv.x-ring.x+oldRing.x,abs(mix(elev,past,.95))*.318309886+.5);
    tex=mix(textureGrad(oldSky,previous,dx,dy).rgb,tex,blend);
  }
  float l=dot(tex,vec3(.23,.64,.13));
  vec3 c=mix(vec3(l),tex,1.17)*tint;
  float cloud=smoothstep(.34,.93,l);
  c+=cloud*vec3(.236,.198,.125)*(1.-overcast*.76)*(1.-night);
  float viewhaze=1.-smoothstep(-.087,.234,D.y);
  c=mix(c,haze,viewhaze*(.53+.15*night));
  float g=1.-overcast;
  c+=g*star*(.044*pow(diff,3.)+.157*pow(diff,26.)+.457*pow(diff,154.)+1.52*pow(diff,1078.));
  c+=star*g*5.5*smoothstep(.99988,.999938,diff);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})
const ceiling=new T.Mesh(new T.SphereGeometry(1,52,26),material)
ceiling.name='Light over the bay';ceiling.frustumCulled=false;ceiling.renderOrder=920
scene.add(ceiling)

export const aerial={sunUV:{value:new T.Vector2()},beamColour:{value:v()},beamStrength:{value:0}}
const inks=[
 ['sunflowers',.602,44,[1.07,1.21,1.475],[.629,.781,.88],[1.54,1.117,.689],.28],
 ['kloofendal_38d_partly_cloudy',.592,38,[1.029,1.247,1.529],[.646,.79,.891],[1.26,1.22,1.059],.236],
 ['industrial_sunset_02',.6,13.1,[1.657,.813,.679],[1.43,.655,.481],[2.245,.762,.373],.58],
 ['qwantani_moon_noon',.6,61,[.239,.221,.356],[.071,.108,.198],[.46,.642,1.438],.077],
 ['table_mountain_1',.635,10.5,[1.389,.924,.836],[1.115,.655,.609],[1.806,.856,.522],.433]
]
const overcast=['kloofendal_overcast',.602,23,[.591,.663,.728],[.43,.571,.658],[.53,.71,.81],.018]
const eye=v()
let power=0
export function skyLightAt(hour,rain){
 const dark=hour===3,storm=rain===1
 const [name,x,lat,tint,air,beams,k]=storm?overcast:inks[hour]
 const sunRay=uniforms.solar.value.copy(sun.position).sub(sun.target.position).normalize()
 const off=x-Math.atan2(sunRay.z,sunRay.x)/(Math.PI*2)
 const map=texture('./assets/skies/'+name+'_puresky.jpg')
 map.wrapT=T.ClampToEdgeWrapping
 uniforms.oldSky.value=map;uniforms.blend.value=1
 uniforms.skyMap.value=map
 uniforms.ring.value.set(off,Math.asin(sunRay.y),lat*Math.PI/180,0)
 uniforms.haze.value.set(...air);uniforms.star.value.set(...beams)
 uniforms.tint.value.set(...tint)
 if(storm){
  if(dark){
   uniforms.haze.value.set(.053,.074,.129);uniforms.tint.value.set(.093,.157,.261)
  }else if(hour===2||hour===4){
   uniforms.haze.value.set(.66,.383,.393);uniforms.tint.value.set(.769,.49,.513)
  }
 }
 uniforms.night.value=Number(dark);uniforms.overcast.value=Number(storm)
 aerial.beamColour.value.set(...beams)
 power=k
 return {map,off,factor:uniforms.tint.value}
}
// Each sky is projected with its own azimuth and elevation. Only the
// radiance is blended, so the horizon cannot stretch during a change.
export function skySnapshot(){
 return {map:uniforms.skyMap.value,ring:uniforms.ring.value.clone(),tint:uniforms.tint.value.clone(),
  haze:uniforms.haze.value.clone(),star:uniforms.star.value.clone(),power,night:uniforms.night.value,sky:uniforms.overcast.value}
}
export function blendSky(a,b,k){
 uniforms.oldSky.value=a.map;uniforms.oldRing.value.copy(a.ring);uniforms.blend.value=k
 for(let key of ['haze','star','tint'])uniforms[key].value.lerpVectors(a[key],b[key],k)
 uniforms.night.value=a.night+(b.night-a.night)*k
 uniforms.overcast.value=a.sky+(b.sky-a.sky)*k
 uniforms.solar.value.copy(sun.position).sub(sun.target.position).normalize()
 aerial.beamColour.value.copy(uniforms.star.value);power=a.power+(b.power-a.power)*k
 return {map:k<.51?a.map:b.map,off:k<.51?a.ring.x:b.ring.x,factor:uniforms.tint.value}
}
export function moveSky(seconds){
 uniforms.cloudAge.value=seconds
 eye.copy(uniforms.solar.value).transformDirection(camera.matrixWorldInverse)
 const tan=Math.tan(camera.fov*Math.PI/360)
 let x=.5-eye.x/(2*tan*eye.z*camera.aspect),y=.5-eye.y/(2*tan*eye.z)
 const dist=Math.max(0,-x,x-1,-y,y-1)
 aerial.sunUV.value.set(x,y)
 aerial.beamStrength.value=eye.z<-.1?power*Math.max(0,1-dist*4):0
}
export const beams=`
uniform vec3 beamColour;
uniform vec2 sunUV;
uniform float beamStrength;
float shafts(vec2 uv, float z){
 if(beamStrength<.001)return 0.;
 vec2 delta=sunUV-uv;
 vec2 unit=delta*scaleXY;
 float u=dot(unit,unit);
 if(u>.49)return 0.;
 float fade=1./(1.+u*26.);
 float amount=0.,w=1.;
 float noise=hash(gl_FragCoord.xy);
 for(int i=0;i<22;i++){
  vec2 p=uv+delta*(float(i)+noise)/22.;
  vec2 bounds=abs(p-.5);
  float depth=texture2D(depthMap,p).x;
  float alpha=smoothstep(.99984,.999996,depth)*(1.-smoothstep(.488,.501,max(bounds.x,bounds.y)));
  amount+=alpha*w;
  w*=.977;
 }
 return beamStrength*fade*(.09+.91*smoothstep(.7,25.,z))*amount*.047;
}
`

