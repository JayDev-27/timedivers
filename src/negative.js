// One mesh goes from the centre tray to the drying cord. It uses the
// player's actual exposure. The front curls as it comes out of the liquid.
import {T,obj,B,v,clamp,pi} from './engine.js'
import {screens} from './addresses.js'
import {fieldStop} from './fieldwork.js'
import {play,ease,shot,subtitle,reduced} from './director.js'
import {sound} from './sound.js'
const x=-3.024,z=-8.177,finishY=1.993,finishZ=-8.514
const curl={value:0},reveal={value:1},wet={value:0}
export function negative(){
 const paper=obj(new T.PlaneGeometry(.379,.225,34,15),new T.MeshBasicMaterial({color:0xf6e4c7}),x,finishY,finishZ,false)
 screens.lab=paper;paper.name='The last photograph';paper.visible=false
 for(let d of [-1,1]){
   B(x+d*.136,2.104,finishZ-.046,.019,.092,.116,0xa46843,'wood',.32)
   B(x+d*.136,2.095,finishZ+.012,.018,.068,.015,0xedc196,'wood',.014)
 }
 fieldStop(x,1.481,z+.285,'Develop a photograph',({album})=>album('lab'),2.12)
}
export function preparePrint(m){
 m.side=T.DoubleSide;m.color.set(0xfff2df)
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{reveal,wet,curl})
  s.vertexShader='uniform float curl;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   transformed.z+=curl*(.03*sin(uv.y*4.6+.4)+.005*abs(uv.x-.5));
  `)
  s.fragmentShader='uniform float reveal,wet;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   vec2 uv=vMapUv;
   vec2 at=(uv-.5)*vec2(1.068,1.124)+.5;
   vec3 dye=texture2D(map,clamp(at,vec2(.0),vec2(1.))).rgb;
   float mask=step(.0,min(min(at.x,at.y),min(1.-at.x,1.-at.y)));
   dye=mix(vec3(1.,.978,.917),dye,mask);
   float wave=.013*sin(uv.x*11.+uv.y*15.+reveal*11.)+.029*sin(uv.y*24.+2.*uv.x);
   float k=smoothstep(.014,.98,reveal*1.481-.27+.189*(uv.y-.45)+wave);
   vec3 paper=mix(vec3(.935,.882,.801),dye,k);
   float silver=clamp(dot(paper,vec3(.217,.64,.143)),.0,1.);
   vec3 light=vec3(1.285,.171,.088)*(.044+silver);
   light+=.061*pow(.5+.5*sin(25.*uv.y+9.*uv.x+reveal*14.),6.)*vec3(1.,.64,.58);
   diffuseColor.rgb*=mix(paper,light,wet);
  `)
 }
}
export function develop(toast){
 const p=screens.lab
 let stage=0
 play({
  title:'Yuguang Studio　 /　 Darkroom',duration:reduced()?3.84:7.35,
  start(){
   sound('shutter');p.position.set(x,1.265,z);p.rotation.set(-pi/2,0,0)
   p.visible=true;reveal.value=0;wet.value=1
  },
  frame(s){
   if(reduced())s*=1.912
   reveal.value=ease(.122,3.534,s)
   const lift=ease(3.287,5.422,s)
   if(!stage&&lift>.001){stage=1;sound('water')}
   if(stage===1&&lift>.99){stage=2;sound('page')}
   p.position.set(x+.084*Math.sin(lift*pi),1.265+(finishY-1.265)*lift,z+(finishZ-z)*lift+.093*Math.sin(lift*pi))
   p.rotation.set(-pi/2*(1-lift),.156*Math.sin(lift*pi),.114*Math.sin(lift*pi*2))
   wet.value=1.-ease(3.44,5.889,s);curl.value=Math.sin(lift*pi)
   const dolly=ease(0,4.6,s)
   const near=[x+.028*(1-dolly),1.954-.148*dolly,-7.959,x,1.26,z,27-.631*dolly,.048*(1-dolly)]
   const far=[x-.18+.255*ease(4.83,7.38,s),2.036,-7.534-.164*ease(5.05,7.38,s),x,1.987,finishZ,23.89,0]
   shot(near,far,ease(3.21,5.619,s))
  },
  end(){
   p.rotation.set(0,0,0);p.position.set(x,finishY,finishZ);reveal.value=1;curl.value=wet.value=0
   toast('Your print is drying above the trays.',2200)
  }
 })
}
