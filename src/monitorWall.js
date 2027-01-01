import {T,obj,texture,B,practical,light,pi,label,solid,line,model,instance as I} from './engine.js'
import {deskPC} from './building.js'
import {wall,steel,iron,paper,detail} from './props.js'
import {waiting} from './civic.js'
import {fieldStop,animateNear} from './fieldwork.js'
const steelBlue=0x5d747d,slate=0x2a3e46,coal=0x1d2a33,blue=0x264959
function bank(){
 const pts=[],uv=[],tri=[],sceneID=[],clock={value:0}
 function panel(x,y,z,w,h,n){
  B(x,y,z+.061,w+.076,h+.069,.103,coal,'metal')
  const i=pts.length/3
  for(let b of [0,1])for(let a of [0,1]){
   pts.push(x+w*(.5-a),y+h*(.5-b),z)
   uv.push(a,1-b);sceneID.push(n)
  }
  tri.push(i,i+2,i+1,i+1,i+2,i+3)
 }
 function finish(){
  const g=new T.BufferGeometry()
  for(let [name,arr,k]of [['position',pts,3],['uv',uv,2],['feed',sceneID,1]])g.setAttribute(name,new T.Float32BufferAttribute(arr,k))
  g.setIndex(tri)
  const mat=new T.ShaderMaterial({uniforms:{t:clock,ward:{value:texture('assets/runtime/precinct.jpg')}},
  vertexShader:`attribute float feed;
   varying vec2 st;varying float slot;
   void main(){st=uv;slot=feed;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`precision highp float;
   varying vec2 st;varying float slot;
   uniform float t;uniform sampler2D ward;
   void main(){
    vec2 p=st;
    float turn=floor((t+slot*1.62)/17.);
    float idx=mod(floor(slot+.5)+turn*6.,24.);
    float offset=.5-.5*cos(t*.51+1.44*slot);
    vec2 uv=(vec2(mod(idx,4.),5.-floor(idx*.25))+st*vec2(.92,.956)+vec2(.012+offset*.055,.023))/vec2(4.,6.);
    vec3 image=texture2D(ward,uv).rgb;
    float l=dot(image,vec3(.255,.65,.095));
    float sweep=smoothstep(.966,1.,fract(.18*t+p.y+slot*.041));
    vec3 c=mix(image*.42,vec3(l)*vec3(.46,1.022,1.37),.861)*1.37;
    float noise=fract(sin(dot(floor(p*vec2(296.,144.)),vec2(18.768,7.632))+floor(t*7.))*48754.3);
    c+=vec3(.008,.063,.104)*(.44+.23*noise+.73*sweep);
    c*=.924+.082*cos(st.y*496.);
    c*=1.-.77*dot(p-.5,p-.5);
    vec2 margin=min(p,1.-p);
    c+=vec3(.09,.27,.44)*(1.-smoothstep(.002,.022,min(margin.x,margin.y)));
    if(p.x<.054&&p.x>.027&&p.y>.894&&p.y<.939)c=vec3(1.,.13,.09);
    gl_FragColor=vec4(c*.682,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`})
  const mesh=obj(g,mat,0,0,0,false)
  mesh.userData.detail=[95.3,37.67,34]
  mesh.name='South Precinct • recorded channels'
  animateNear(95,38,31,t=>clock.value=t)
 }
 return {panel,finish}
}
function locker(x,y,z,s){
 wall(x,y,z,.827,2.452,1.324,0x455b68,'metal')
 const u=x+s*.428
 for(let k=0;k<11;k++){
  let h=y+.187+k*.199
  B(u,h,z,.078,.167,1.228,0x20333b,'metal')
  B(u+.042*s,h+.031,z,.027,.018,1.073,steel,'metal')
  for(let w of [-1,1]){
   B(u+.055*s,h,z+.528*w,.043,.092,.064,steelBlue,'metal')
   for(let j=0;j<3;j++)B(u+.061*s,h-.029,z+w*(.411-.052*j),.035,.029,.025,(j+k)%5?0x77b8a2:0xff9021,'glow')
  }
 }
}
export function controlPanel(f){
 const x=95.278,tx=x+.025,monitors=bank(),z=40.402
 B(x,2.459,z+.271,11.868,3.472,.343,coal,'metal')
 B(x,2.473,z+.142,11.657,3.355,.121,0x8cafbe,'metal')
 label(x,3.88,z+.043,11.361,.322,'南 区 联 合 值 班   /   城 区 影 像 记 录   ·   设 备 运 行 正 常   ·   2 4 H','#fd5354','#091d28',pi,'','sans-serif')
 let count=0
 for(let i=0;i<8;i++){
  let rows=i===3||i===4?3:4,w=rows===4?1.231:1.945
  let u=x+(i<4?-1:1)*(rows===3?.998:2.664+(Math.max(0,Math.abs(i-3.5)-1.5))*1.298)
  for(let j=0;j<rows;j++)monitors.panel(u,1.038+2.577*(j+.5)/rows,z,w,2.577/rows-.036,count++%24)
 }
 for(let u of [90.478,93.24,96.226,99.062]){
  practical(u,2.697,40.113,0x7bbaff,2.68,4.73,.324,.121)
  light(u,2.589,39.211,0x82cfff,4.7,4)
 }
 for(let a of [88.758,101.632]){
  for(let j=0;j<4;j++)locker(a,f,34.843+j*1.658,a<95?1:-1)
 }
 const desk=38.622
 for(let [i,u]of [91.959,93.486,95.072,96.667,98.265,99.68].entries()){
  B(u,1.016,desk,1.559,.108,1.062,steelBlue,'metal')
  B(u,.536,desk+.312,1.552,.86,.172,slate,'metal')
  B(u-.746,.596,desk,.092,.761,.913,steelBlue,'metal')
  B(u-.391,.567,desk,.575,.772,.885,slate,'metal')
  for(let j=0;j<3;j++){
   B(u-.391,.378+.221*j,desk-.476,.56,.2,.039,steelBlue,'metal')
   B(u-.391,.433+.22*j,desk-.504,.197,.026,.054,coal,'metal')
  }
  deskPC(u,1.069,desk+.093,-1)
  monitors.panel(u,1.344,desk+.055,.546,.304,i)
  if(i===3||i===2){
   paper(u+.431,1.076,desk-.151,-.386)
   model('binder_notebook',u-.432,1.078,desk-.105,.046,.198)
   continue
  }
  waiting(u+.19,f,desk-.986,1,0,0x3a4655)
 }
 solid(95.823,desk,9.349,1.022,f,1.565)
 const open=({watch})=>watch.select(0)
 for(let u of [92.554,94.661,96.432,98.669]){
  fieldStop(u,1.389,38.534,'View street cameras',open,2.917)
 }
 B(95.601,1.467,37.972,.457,.132,.298,coal,'metal')
 for(let j=0;j<5;j++)B(95.423+j*.082,1.547,37.973,.061,.028,.104,j===1?0x7cd4cd:steel,j===1?'glow':'metal')
 B(95.609,1.223,38.153,.052,.413,.068,steel,'metal')
 B(95.614,1.089,38.148,.427,.06,.253,coal,'metal')
 label(95.654,1.352,37.782,.689,.204,'值班监控','#d2edfc','#325675',pi,'1   /   2   /   3   /   4   /   5   /   6')
 for(let s of [-1,1]){
  let u=tx+3.828*s
  B(u,.992,34.778,2.846,.079,.777,blue,'metal')
  for(let q of [-1,1])B(u+q*1.307,.573,34.782,.112,.842,.697,gunmetal,'metal')
  solid(u,34.78,2.836,.699,f,1.077)
  for(let j=0;j<3;j++){
   let a=u+(j-1)*.846
   deskPC(a,1.038,34.668)
   B(a,1.306,34.705,.539,.281,.016,0x43768a,'pane')
  }
  waiting(u,f,35.521,3,pi,gunmetal)
  B(u,4.11,36.77,2.864,.091,.31,gunmetal,'metal')
  B(u,4.042,36.77,2.742,.034,.233,0x6c8c9b,'glow')
 }
 monitors.finish()
}
const gunmetal=0x405264
