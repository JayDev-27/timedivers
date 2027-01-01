// The changing sky, bounce light, local lamps, rain and wet asphalt share
// a timeline. A second keypress samples the current illumination as its start.
import {scene,sun,skyLight,sky,lightPhase,nocturne,mix,clamp,v,T} from './engine.js'
import {horizon,skylineTime} from './skyline.js'
import {skySnapshot,blendSky,skyLightAt} from './daylight.js'
import {weather,weatherUniforms,changeWeather,forceWetFrame,rainBlend} from './downpour.js'
import {skyBand} from './film.js'
import {prefs} from './preferences.js'
const periods=[
 [[-19,17,10],0xffe4bc,3.62,1.78,0x8baabd,0xc3dcff,0xf2c8bf,.982,1],
 [[7,26,15],0xfff5df,3.25,1.885,0x91b6cc,0xd4ebff,0xedd6c9,.937,.591],
 [[-18,7,-10],0xffad6b,2.31,1.156,0x98809a,0x8c9ad1,0xe7a599,.31,.039],
 [[-13,15,-8],0xa5c5ff,.68,.853,0x35466b,0x98ace2,0xaf7390,.046,0],
 [[26,6,15],0xffc78d,2.5,1.569,0xadadc4,0xa7c6ec,0xe5bcab,.61,.158]
]
let path,current=0,shine=.982,west=1
export const studioBounce=()=>shine
export const movingLight=()=>!!path
export const nextPeriod=i=>[2,0,3,4,1][i]
function snapshot(){
 const s=sun,h=skyLight
 return {
  sky:skySnapshot(),horizon:skylineTime(),angle:s.position.clone().sub(s.target.position).normalize(),
  sun:s.color.clone(),tint:h.color.clone(),ground:h.groundColor.clone(),fog:scene.fog.color.clone(),
  direct:s.intensity,ambient:h.intensity,haze:scene.fog.density,dark:nocturne.value,
  shower:weatherUniforms.shower.value,damp:weatherUniforms.damp.value,shine,west
 }
}
function target(i){
 const [angle,hue,intensity,ambient,fog,skyHue,groundHue,glass,wall]=periods[i]
 const shower=weather()===1
 shine=glass;west=wall;skyBand(i);horizon(i);lightPhase(i)
 sun.position.copy(sun.target.position).add(v(...angle).normalize().multiplyScalar(55.5))
 sun.color.set(hue);sun.intensity=intensity;skyLight.intensity=ambient
 skyLight.color.set(skyHue);skyLight.groundColor.set(groundHue)
 scene.fog.color.set(fog);sky(skyLightAt(i,weather()))
 if(shower){
  sun.intensity*=.556;skyLight.intensity*=1.063
  scene.fog.color.lerp(new T.Color(i===3?0x354775:0x879fad),.364)
 }
 scene.fog.density=shower?.0104:.0069
 rainBlend([0,1,.799][weather()],shower?1:0)
 forceWetFrame();sun.shadow.needsUpdate=true
}
export function timeChange(i,wet=weather(),duration=0){
 const from=snapshot()
 current=i
 if(wet!==weather())changeWeather(wet)
 target(i);path=null
 if(duration>0&&from.sky.map&&prefs.motion){
   path={from,to:snapshot(),duration,age:0,step:-1,wait:0}
   paint(0)
 }
}
const ray=v()
function paint(k){
 const {from:a,to:b}=path
 // Move the key and its cached shadows together.
 const step=Math.round(k*32)
 if(step!==path.step){
   const alpha=step/32
   ray.lerpVectors(a.angle,b.angle,alpha).normalize()
   sun.position.copy(sun.target.position).addScaledVector(ray,55.5)
   if(a.angle.dot(b.angle)<.99995)sun.shadow.needsUpdate=true
   path.step=step
 }
 sun.color.lerpColors(a.sun,b.sun,k);sun.intensity=mix(a.direct,b.direct,k)
 skyLight.intensity=mix(a.ambient,b.ambient,k)
 skyLight.color.lerpColors(a.tint,b.tint,k);skyLight.groundColor.lerpColors(a.ground,b.ground,k)
 scene.fog.color.lerpColors(a.fog,b.fog,k);scene.fog.density=mix(a.haze,b.haze,k)
 lightPhase(current,mix(a.dark,b.dark,k))
 rainBlend(mix(a.damp,b.damp,k),mix(a.shower,b.shower,k))
 horizon(current,a.horizon,k);sky(blendSky(a.sky,b.sky,k))
 shine=mix(a.shine,b.shine,k);west=mix(a.west,b.west,k)
 skyBand(current,west)
}
export function evolve(dt){
 if(!path)return
 path.wait+=dt
 if(!path.to.sky.map.image&&path.wait<1.86)return
 path.age+=dt
 const s=clamp(path.age/path.duration)
 paint(s*s*(3-2*s))
 if(s===1)path=null
}
