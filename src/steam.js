// Wisps drift across the stock pots, the steamer lids and the tea cart.
// Each card is generated in view space. Only the rising vapour faces the eye.
import {T,scene,nocturne} from './engine.js'
import {height} from './quarter.js'
import {stream} from './sprigs.js'
const billows=[]
const seconds={value:0}
const mat=new T.ShaderMaterial({
 uniforms:{time:seconds,night:nocturne},
 depthWrite:false,transparent:true,
 vertexShader:`
 uniform float time;
 attribute vec4 origin;
 attribute vec4 randoms;
 varying vec2 q;
 varying float strength;
 varying vec2 offset;
 void main(){
  float t=fract(randoms.x+time*(.282+.121*randoms.z));
  float scale=origin.w;
  float yaw=6.28318*randoms.y;
  vec3 p=origin.xyz;
  p.y+=(.021+t*(.846+randoms.z*.623))*scale;
  p.xz+=scale*(vec2(cos(yaw),sin(yaw))*.148*randoms.w+vec2(.051*t+.077*sin(t*7.+yaw),.082*cos(t*3.2+yaw))*t);
  vec4 mv=viewMatrix*vec4(p,1.);
  q=position.xy;
  mv.xy+=scale*position.xy*vec2(.141+.415*t,.286+.426*t);
  gl_Position=projectionMatrix*mv;
  offset=vec2(yaw+time*.05+yaw*.67,randoms.w*6.-time*.304);
  strength=smoothstep(.0,.189,t)*(1.-smoothstep(.266,1.,t))*smoothstep(.09,.46,-mv.z);
 }
 `,
 fragmentShader:`
 varying vec2 q,offset;
 varying float strength;
 uniform float night;
 float rnd(vec2 p){
  vec3 k=fract(vec3(p.xyx)*.1131);
  k+=dot(k,k.yzx+33.117);
  return fract((k.x+k.y)*k.z);
 }
 float smoke(vec2 p){
  vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
  return mix(mix(rnd(i),rnd(i+vec2(1.,0.)),a.x),mix(rnd(i+vec2(0.,1.)),rnd(i+1.),a.x),a.y);
 }
 void main(){
  vec2 uv=q*vec2(2.31,2.75)+offset;
  float w=smoke(uv);
  w=.59*w+.275*smoke(uv*2.6+w*1.162)+.135*smoke(uv*6.3);
  float radial=dot(q,q);
  float f=smoothstep(.143,.84,w)*(1.-smoothstep(.01,.231,radial));
  gl_FragColor=vec4(mix(vec3(1.32,1.158,.996),vec3(.803,.855,1.15),night),f*.204*strength);
 }
 `})
function plume(x,y,z,size,n){
 const r=stream(13871+Math.floor(x*761))
 let positions=[],jitter=[]
 for(let i=0;i<n;i++){
  positions.push(x,y,z,size)
  jitter.push((i+r()*.77)/n,r(),r(),r())
 }
 let g=new T.InstancedBufferGeometry(),card=new T.PlaneGeometry()
 g.setAttribute('position',card.attributes.position)
 g.setIndex(card.index)
 g.setAttribute('origin',new T.InstancedBufferAttribute(new Float32Array(positions),4))
 g.setAttribute('randoms',new T.InstancedBufferAttribute(new Float32Array(jitter),4))
 g.instanceCount=n
 let mesh=new T.Mesh(g,mat);mesh.frustumCulled=false;mesh.renderOrder=5
 mesh.name='Steam • open kitchen';mesh.userData.detail=[x,z,29]
 scene.add(mesh);billows.push(mesh)
}
export function kitchens(){
 for(let x of [-44.173,-43.159,-42.173])plume(x,1.425,-4.88,1.032,18)
 for(let [j,k] of [[0,3],[2,2],[3,1],[5,2],[7,1]])plume(6.012+j*.512,.922+.149*k,-.423,.74,12)
 for(let i of [0,3])plume(-159.454+i*.266,height(-159.32,-99.334)+.975,-99.176,.439,9)
 plume(-41.69,1.321,.07,.313,8)
}
export function boil(t){seconds.value=t}
