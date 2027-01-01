import {localFile,retryAsset} from './library.js'
import {tailor} from './windbreaker.js'
import {speaking} from './dialogue.js'
import {stride,planted} from './stride.js'
import {cutCamera,shoulder,coverage} from './boom.js'
import {animateFace,expression,positionActor} from './xiaoshi.js'
import {pedalPose,playBall} from './ergonomics.js'
// Skinning for the supplied Qiu_Ryzu mesh. Bone landmarks in meters after flattening the FBX conversion.
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {T,scene,clamp,v,pi,camera,renderer} from './engine.js'
import {attachCaster} from './caster.js'
import {floor} from './quarter.js'
// Share a dither mask across skin, hair and clothes. Each hand can be
// staged independently, even if a shoulder camera is inside the other lead.
const coverageFn=`
  if(shoulderOpacity<.999){
   float seed=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
   if(seed>shoulderOpacity)discard;
  }
  #include <opaque_fragment>`
function coatMask(group,fade){
 const seen=new Set()
 group.traverse(o=>{
  if(!o.isMesh||seen.has(o.material))return
  const m=o.material,previous=m.onBeforeCompile,key=m.customProgramCacheKey()
  seen.add(m)
  m.onBeforeCompile=function(shader,renderer){
   previous.call(m,shader,renderer)
   shader.uniforms.shoulderOpacity=fade
   shader.fragmentShader='uniform float shoulderOpacity;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',coverageFn)
  }
  m.customProgramCacheKey=()=>key+'-step'
 })
}
const mix=(a,b,t)=>a+(b-a)*t
const smooth=(a,b,x)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
function rig(source,lu=false){
 const fade={value:1}
 const group=new T.Group(),bones=[],joins=[]
 function bone(name,parent,x,y,z){
  let node=new T.Bone();node.name=name
  let idx=bones.length,join=v(x,y,z)
  joins.push(join);bones.push(node);node.position.copy(join)
  if(parent<0)group.add(node)
  else{node.position.sub(joins[parent]);bones[parent].add(node)}
  return idx
 }
 bone('Root',-1,0,.905,-.015)
 bone('Spine',0,0,1.08,-.014)
 bone('Chest',1,0,1.348,-.026)
 bone('Head',2,0,1.571,-.037)
 for(let s of [-1,1]){
  let n=s<0?'R':'L',i=bones.length
  bone('Arm'+n,2,s*.161,1.468,-.026)
  bone('Forearm'+n,i,s*.401,1.452,-.039)
  bone('Hand'+n,i+1,s*.633,1.452,-.001)
  bone('Thigh'+n,0,s*.08,.905,-.021)
  bone('Shin'+n,i+3,s*.081,.483,-.01)
  bone('Foot'+n,i+4,s*.083,.092,-.028)
 }
 group.updateMatrixWorld(true)
 const skeleton=new T.Skeleton(bones)
 if(!source){
  const face=tailor(group,bones,skeleton,lu)
  coatMask(group,fade)
  return {group,bones,face,lu,fade}
 }
 source.updateMatrixWorld(true)
 source.traverse(o=>{
  if(!o.isMesh)return
  const geo=o.geometry
  geo.applyMatrix4(o.matrixWorld);geo.scale(.4207,.4207,.4207)
  const p=geo.attributes.position
  let indices=new Uint16Array(p.count*4),weights=new Float32Array(p.count*4)
  for(let i=0;i<p.count;i++){
   let s=p.getX(i)>0?10:4,x=Math.abs(p.getX(i)),y=p.getY(i),k=i*4
   const pair=(a,b,t)=>{indices[k]=a;indices[k+1]=b;weights[k]=1-t;weights[k+1]=t}
   if(y<.978){
    if(y<.20)pair(s+5,s+4,smooth(.062,.151,y))
    else if(y<.768)pair(s+4,s+3,smooth(.395,.579,y))
    else pair(s+3,0,Math.max(smooth(.796,.977,y),1-smooth(0,.048,x)))
   }else if(y<1.279)pair(0,1,smooth(.985,1.122,y))
   else if(y>1.551&&x<.125)pair(2,3,smooth(1.551,1.611,y))
   else if(x>.114&&y>1.329&&y<1.588){
    if(x<.257)pair(2,s,smooth(.115,.217,x)*smooth(1.329,1.416,y))
    else if(x<.528)pair(s,s+1,smooth(.333,.457,x))
    else pair(s+1,s+2,smooth(.583,.66,x))
   }else pair(1,2,smooth(1.278,1.37,y))
  }
  geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4))
  geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
  const body=/Body|Piel/i.test(o.name)
  const tex=o.material.map
  tex.anisotropy=4
  const m=new T.MeshStandardMaterial({map:tex,side:T.DoubleSide,roughness:.85,alphaTest:.42})
  m.onBeforeCompile=shader=>{
    shader.uniforms.shoulderOpacity=fade
    shader.fragmentShader='uniform float shoulderOpacity;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 albedo=diffuseColor.rgb;
      vec3 lit=clamp(outgoingLight,vec3(0.),vec3(1.2));
      float silhouette=1.-smoothstep(.06,.26,abs(dot(normal,normalize(vViewPosition))));
      outgoingLight=mix(lit,albedo,.46)*vec3(.94,.98,1.09);
      outgoingLight*=1.-.24*silhouette;
      ${coverageFn}`)
    if(body)animateFace(shader)
  }
  m.customProgramCacheKey=()=>body?'skinAct':'actorInk'
  const mesh=new T.SkinnedMesh(geo,m);mesh.name=o.name
  mesh.bind(skeleton,new T.Matrix4());mesh.frustumCulled=false;mesh.receiveShadow=true
  // Foot contact is independent of the static directional shadow cache.
  group.add(mesh)
 })
 return {group,bones,lu,fade}
}
export function softShade(x,y,z,width,depth,opacity=.42,ry=0){
 const mat=new T.ShaderMaterial({uniforms:{strength:{value:opacity}},transparent:true,depthWrite:false,vertexShader:`
 varying vec2 q;
 void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 uniform float strength;
 varying vec2 q;
 void main(){float r=dot(q,q);gl_FragColor=vec4(.011,.016,.021,strength*(1.-smoothstep(.015,1.,r)));}`})
 const o=new T.Mesh(new T.PlaneGeometry(width,depth),mat)
 o.position.set(x,y+.009,z);o.rotation.set(-pi/2,ry,0,'YXZ')
 o.userData.detail=[x,z,36];scene.add(o);return o
}
export const player=v(0,1.66,0)
let actor,shade,photographer,reader,asReader=false,requested=false,intent=0,speed=0,heading=0,wantHeading=0,init=null
export const third=()=>requested
export function teleport(x,z,yaw){
 planted();cutCamera()
 player.set(x,floor(x,z)+1.66,z);camera.position.copy(player)
 heading=wantHeading=yaw+pi
 speed=0;intent=0
}
function introduce(model){
 const shadow=softShade(0,0,0,.888,.565,.61)
 delete shadow.userData.detail
 model.shade=shadow
 model.group.name=model.lu?'Lu Guang · player':'Photographer'
 scene.add(model.group)
 model.group.visible=shadow.visible=false
 return model
}
// Build both playable rigs while the loading screen is still up. Creating
// the shirt, skin weights and hair on a key press used to stall a stride.
function prepareReader(){
 return reader??=introduce(rig(null,true))
}
export async function playableCast(){
 const lu=prepareReader(),cheng=await loadPlayer()
 return [lu.group,cheng.group]
}
function activate(){
 if(!photographer)return
 if(actor)actor.group.visible=actor.shade.visible=false
 actor=asReader?prepareReader():photographer
 shade=actor.shade
 actor.fade.value=coverage.value
 attachCaster(actor)
}
export function loadPlayer(){
 if(!init){
  const path=localFile('player')
  const file=path?retryAsset(()=>new GLTFLoader().loadAsync(path)).catch(()=>null):Promise.resolve(null)
  init=file.then(g=>{
   photographer=introduce(rig(g?.scene))
   activate()
   return photographer
  })
 }
 return init
}
export const isReader=()=>asReader
export const currentRole=()=>asReader?'lu':'cheng'
export function chooseRole(lu){
 if(asReader===lu)return
 asReader=lu
 if(photographer)activate()
 else loadPlayer()
}
function faceMotion(model,t,opts={}){
 if(!model?.face)return
 const {lu}=model,s=t+(lu?.921:0)
 const blink=opts.blink??clamp(1-Math.abs((s+.241*Math.sin(.96*s))%4.28-1.333)/.118)
 model.face.express(t,{blink,smile:opts.smile??(lu?-.036:.235),talk:speaking(lu?'lu':'cheng',opts.talk||0),
  link:opts.link||0,x:(opts.turn||0)*.52+.085*Math.sin(.63*s),y:opts.eyes??-.084})
}
// The physical body is normally excluded in first person. Give the mirror
// a pass with the body visible without obscuring the view from the eyes.
export function mirrorSelf(){
 if(!actor){loadPlayer();return}
 if(actor.group.visible||document.body.classList.contains('directing'))return
 const turn=camera.rotation.y+pi
 const h=heading,w=wantHeading
 heading=wantHeading=turn
 pose(performance.now()*.001,.0001,0,0)
 actor.bones[3].rotation.x=clamp(-camera.rotation.x,-.432,.681)
 actor.group.visible=true
 heading=h;wantHeading=w
 return ()=>{actor.group.visible=false}
}
export function changeView(yaw,force){
 requested=force??!requested
 document.querySelector('#playerKey').setAttribute('aria-pressed',String(requested))
 if(requested){
  loadPlayer()
  heading=wantHeading=yaw+pi
 }
 return init
}
function pose(t,dt,dx,dz){
 let length=Math.hypot(dx,dz),velocity=length/Math.max(dt,.0001)
 if(velocity>.04)wantHeading=Math.atan2(dx,dz)
 heading+=Math.atan2(Math.sin(wantHeading-heading),Math.cos(wantHeading-heading))*(1-Math.exp(-dt*13))
 speed=mix(speed,velocity,1-Math.exp(-dt*14));intent=mix(intent,velocity>.04?1:0,1-Math.exp(-dt*20))
 shade.scale.set(1,1,1);actor.group.rotation.set(0,heading,0)
 let y=floor(player.x,player.z)
 actor.group.position.set(player.x,y-.006,player.z);actor.group.rotation.y=heading
 shade.position.set(player.x,y+.013,player.z);shade.rotation.y=heading
 stance(actor,t,speed,intent,stride.angle)
}
function stance(model,t,speed=0,intent=0,gait=0){
 const b=model.bones
 const running=smooth(2.6,5.26,speed),march=Math.cos(gait)*intent,lift=(1-Math.cos(2*gait))*.5*intent
 b[0].position.z=-.015
 b[0].position.y=.9-.042*intent+.044*lift-running*.033
 b[0].position.x=.017*Math.sin(gait)*intent+.018*(1-intent)
 b[0].rotation.set(0,-.122*march+.055*(1-intent),0)
 b[1].rotation.set(.04+.03*intent+.153*running,.105*march-.056*(1-intent),.043*Math.sin(gait)*intent+.023*(1-intent))
 b[2].rotation.set(.008*Math.sin(t*2.8)+.032*running,.142*march,-.052*Math.sin(gait)*intent)
 b[3].rotation.set(-.025-.068*running,.039*Math.sin(t*.67)-.085*march,-.019*Math.sin(t*.52))
 for(let side of [-1,1]){
   let i=side<0?4:10,angle=gait+(side<0?pi:0)
   for(let j=1;j<6;j++)b[i+j].rotation.set(0,0,0)
   const a=Math.cos(angle),swing=(.5+.5*Math.sin(angle))*intent
   b[i].rotation.set((.122+side*.019)+side*march*(.41+running*.293)+.314*running,0,-side*(1.423-.133*running-.029*Math.cos(t*1.96)),'XZY')
   b[i+1].rotation.y=-side*(.365+.056*side+.049*intent+running*.694)
   b[i+2].rotation.y=side*.119
   const knee=.022+.099*intent+Math.pow(swing,2.2)*(.616+running*.78)
   b[i+3].rotation.x=-a*intent*(.454+running*.23)-.47*knee
   b[i+3].rotation.z=side*(.021+.059*(1-intent))-.022*(1-intent)
   b[i+4].rotation.x=knee
   b[i+5].rotation.x=.44*a*intent-.38*knee+.298*swing
 }
}
// Studio scenes always put Cheng opposite Lu. Keeping the actor identities
// independent from camera control prevents double casting during a handoff.
export function placePartner(t,x,y,z,a,opts={}){
 const hero=photographer
 if(!hero){loadPlayer();return}
 hero.fade.value=1
 hero.shade.scale.set(1,1,1)
 hero.group.rotation.set(0,a,0)
 stance(hero,t)
 positionActor(hero,hero.shade,t,x,y,z,a,opts)
 faceMotion(hero,t,opts)
 return hero
}
export function stagePlayer(t,x,y,z,a,opts){
 cutCamera()
 speed=intent=0
 return placePartner(t,x,y,z,a,opts)
}
export function track(t,dt,dx,dz,yaw,pitch,lens,ride=null,hoops=null,seat=null){
 expression(t,{talk:speaking('cheng')})
 if(photographer&&photographer!==actor)photographer.group.visible=photographer.shade.visible=false
 let on=requested&&actor&&!lens
 if(!on||seat?.bus||seat?.helm)cutCamera()
 if(actor){actor.group.visible=shade.visible=Boolean(on);actor.fade.value=1}
 camera.position.copy(player)
 // Lean over the gallery rail as the eye reaches it. The feet and collision
 // capsule stay on the planks. Fade out when turning back toward the gallery.
 if(!on&&player.y>5.731&&player.y<6.25&&player.x> -17.67&&player.x<6.49&&player.z>=9.514&&player.z<10.55){
   const lean=smooth(10.538,9.83,player.z)*smooth(.05,.33,Math.cos(yaw))
   camera.position.z-=.462*lean
   camera.position.y-=.029*lean
 }
 if(on){
  faceMotion(actor,t)
  if(seat){
   if(seat.motion){
    seat.motion.startAngle??=heading
    speed=intent=0
    stance(actor,t)
    seat.pose(actor,shade,seat,t)
    heading=wantHeading=actor.group.rotation.y
   }else{seat.pose(actor,shade,seat,t);heading=wantHeading=seat.angle}
  }
  else if(ride){pedalPose(actor,shade,ride,t);heading=wantHeading=ride.heading}
  else {pose(t,dt,dx,dz);if(hoops?.active)playBall(actor,shade,hoops)}
  if(seat?.bus){
   pitch=clamp(pitch,-.846,.124)
   const radius=9.017*Math.cos(pitch)
   camera.position.copy(seat.origin)
   camera.position.x+=Math.sin(yaw)*radius
   camera.position.z+=Math.cos(yaw)*radius
   camera.position.y+=1.644-9.017*Math.sin(pitch)
   camera.rotation.set(pitch,yaw,0,'YXZ');return
  }
  if(seat?.helm){
   const r=6.265,dx=Math.sin(yaw),dz=Math.cos(yaw)
   pitch=clamp(pitch,-.996,.244)
   camera.position.x+=dx*r*Math.cos(pitch)+.447*dz
   camera.position.z+=dz*r*Math.cos(pitch)-.447*dx
   camera.position.y=Math.max(-4.79,player.y+.238-r*Math.sin(pitch))
   camera.rotation.set(pitch,yaw,0,'YXZ');return
  }
  pitch=clamp(pitch,-.989,.918)
  if(!shoulder(player,dt,dx,dz,yaw,pitch,ride,seat))actor.group.visible=shade.visible=false
  actor.fade.value=coverage.value
 }
 camera.rotation.set(pitch,yaw,0,'YXZ')
}
