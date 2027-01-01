import {advance,planCrossing,landingZ} from './steer.js'
// A clinker launch and three public landings. Lengths in metres, bow towards +Z.
import {T,v,pi,scene,clamp,model,B,C,S,line,flush,solid,practical,label} from './engine.js'
import {fabricate} from './fabricate.js'
import {hoop,disk,iron,steel,ebony,rust,detail} from './props.js'
import {stream} from './sprigs.js'
import {sound,motorSound} from './sound.js'
import {player} from './actor.js'
const sea=-5.40
const white=0xfff1d3,wood=0x935331,trim=0xc08859,brass=0xd5a454,
green=0x236560,dark=0x182e32,canvas=0xffbf66
const $=s=>document.querySelector(s)
export const berths=[
 {x:-208,name:'West Gardens',sign:'西 园'},
 {x:1.5,name:'Sea Wall',sign:'海 堤'},
 {x:207,name:'East Point',sign:'东 角'}
]
const profile=t=>1.075-.264*(t-.1)**2-.788*t**6
const railHeight=t=>.829+.352*t**5-.068*Math.sin(pi*t)
function planking(){
 const p=[],col=[],tri=[],c=new T.Color()
 function vert(side,t,h,tint){
  const k=clamp((h+.349)/1.239)
  let x=profile(t)*(.541+.459*(1-(1-k)**1.536))
  p.push(side*x,h,(t-.5)*5.024)
  c.set(tint);col.push(c.r,c.g,c.b)
 }
 for(let s of [-1,1]){
  for(let n=0;n<9;n++){
   const start=p.length/3
   for(let i=0;i<=24;i++){
    let t=i/24
    for(let j=0;j<=1;j++){
     let k=(n+j)/9
     vert(s,t,-.347+(railHeight(t)+.347)*k,[dark,rust,green,green,white,green,green,white,wood][n])
    }
    if(i){
      const a=start+(i-1)*2
      if(s>0)tri.push(a,a+1,a+2,a+1,a+3,a+2)
      else tri.push(a,a+2,a+1,a+1,a+2,a+3)
    }
   }
  }
 }
 let geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(col,3));geometry.setIndex(tri)
 geometry.computeVertexNormals()
 const hull=new T.Mesh(geometry,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.521}))
 hull.name='Hull • enamel and mahogany';hull.receiveShadow=true
 return hull
}
function createLaunch(){
 const root=new T.Group(),g=fabricate(),wheel=fabricate()
 root.name='Cormorant • electric launch'
 root.add(planking())
 // Tapered foredeck, rubbed teak floor and a sealed stern.
 for(let i=0;i<34;i++){
   const t=(i+.5)/34,z=(t-.5)*5.024,bow=t>.795
   const y=bow?railHeight(t)-.073:.286
   g.box(0,y,z,2*profile(t)*(bow?.936:.871),.087,.143,i%2?0xb47646:0xb87d4f,bow?[-.143,0,0]:null)
 }
 g.round(0,.369,-2.476,1.937,.872,.153,green)
 g.box(0,.739,-2.508,2.097,.095,.103,white)
 for(let s of [-1,1]){
  for(let n=0;n<3;n++){
   let line=[]
   for(let i=0;i<=14;i++){
     const t=i/14
     line.push([s*profile(t)*(n===0?.961:1),railHeight(t)-n*.057,(t-.5)*5.024])
   }
   g.curve(line,n?.023:.047,n===0?trim:n===1?white:wood,32)
  }
  // Rub rails, rope, fenders, survival ring and coloured lamps.
  for(let z of [-2.147,-1.07,.46,1.46,2.11]){
    let t=z/5.024+.5,x=profile(t)*.96*s,y=railHeight(t)
    g.rod([x*.81,.297,z],[x,y,z],.035,wood)
    if(z<1.45&&z>-2){
     let u=x+s*.133
     g.rod([x,y+.035,z],[u,y-.139,z],.012,white)
     g.orb(u,y-.343,z,.097,.218,.101,white)
     g.rod([u,y-.163,z],[u,y-.129,z],.049,0x344f74,true)
    }
  }
  g.round(s*.736,.543,-1.392,.362,.123,1.478,0xd69564)
  g.round(s*.736,.622,-1.392,.382,.099,1.469,0x3f766e)
  for(let k=0;k<3;k++)g.box(s*.752,.438,-1.907+k*.518,.216,.312,.079,wood)
  g.hoop(s*1.039,.504,-1.877,.229,.051,0xd24628,[0,pi/2,0],25)
  for(let k=0;k<4;k++)g.orb(s*1.039,.504+.229*Math.cos(k*pi/2),-1.877+.229*Math.sin(k*pi/2),.055,.059,.057,white)
  g.round(s*.671,1.033,1.563,.086,.086,.213,s>0?0xb1302f:0x40ab75)
  g.rod([s*.953,.844,-2.216],[s*.956,.917,-2.213],.042,steel,true)
  g.rod([s*.948,.924,-2.304],[s*.948,.924,-2.136],.027,brass,true)
 }
 // Outboard, capstan, flag staff and the deck compass.
 g.round(0,.315,-2.719,.52,.576,.456,0x263838)
 g.round(0,.538,-2.722,.573,.319,.502,white)
 g.round(0,.461,-2.725,.578,.051,.514,green)
 g.rod([-.665,.551,-2.336],[-.665,1.687,-2.445],.026,wood,true)
 g.orb(-.665,1.711,-2.45,.054,.054,.054,brass)
 for(let j=0;j<12;j++){
   let x=j*.037
   g.box(-.665+x,1.52-x*.157,-2.453-.081*Math.sin(x*8),.043,.299,.021,j<4?white:0xc44835,[0,.57*Math.cos(x*8),-.147])
 }
 for(let s of [-1,1]){
  let path=[]
  for(let i=0;i<=10;i++){
   const t=.753+i*.0238,x=s*profile(t)*.936,z=(t-.5)*5.024,y=railHeight(t)
   path.push([x,y+.214,z])
   if(i%3===0)g.rod([x,y,z],[x,y+.214,z],.017,steel,true)
  }
  g.curve(path,.021,steel)
 }
 g.rod([0,1.013,2.316],[0,1.414,2.316],.028,steel,true)
 g.orb(0,1.439,2.316,.053,.059,.053,white)
 // Wheelhouse below eye height with a brass wheel and four instrument faces.
 g.round(0,.697,.775,1.173,.824,.438,green)
 g.round(0,1.096,.761,1.254,.073,.472,wood)
 g.round(0,1.103,.759,1.227,.041,.457,trim)
 g.box(0,.908,.544,.864,.303,.072,dark)
 for(let s of [-1,1]){
  for(let j=0;j<2;j++){
   let x=s*(.172+j*.167)
   g.rod([x,.933,.476],[x,.933,.533],.071,white,true)
   g.hoop(x,.933,.473,.073,.009,brass,null,16)
   g.rod([x,.933,.471],[x+.017*s,.983,.471],.006,dark,true)
  }
  g.rod([s*.529,1.116,.956],[s*.531,1.457,.853],.022,brass,true)
 }
 g.rod([-.531,1.457,.853],[.531,1.457,.853],.017,steel,true)
 g.orb(.361,1.111,.823,.096,.089,.096,dark)
 g.hoop(.361,1.153,.823,.088,.009,brass,[pi/2,0,0])
 g.rod([0,1.032,.646],[0,1.15,.388],.045,steel,true)
 g.round(0,.613,-.214,.523,.536,.592,white)
 g.round(0,.844,-.214,.567,.144,.596,0x444943)
 g.round(0,1.041,-.503,.59,.449,.135,green)
 wheel.hoop(0,0,0,.236,.023,0x794527)
 wheel.hoop(0,0,0,.217,.008,brass)
 for(let j=0;j<6;j++){
   let t=j*pi/3
   wheel.rod([0,0,0],[Math.cos(t)*.226,Math.sin(t)*.226,0],.009,brass)
 }
 wheel.rod([0,0,-.022],[0,0,.056],.064,brass,true)
 const helm=wheel.mesh('Steering wheel'),kit=g.mesh('Fitted deck')
 helm.position.set(0,1.151,.399)
 const shield=new T.Mesh(new T.PlaneGeometry(1.041,.35),new T.MeshStandardMaterial({color:0x91d1dc,transparent:true,opacity:.219,depthWrite:false,side:T.DoubleSide}))
 shield.rotation.x=-.285;shield.position.set(0,1.279,.902)
 root.add(kit,helm,shield);root.rotation.order='YXZ'
 kit.castShadow=helm.castShadow=false
 scene.add(root)
 return {root,helm}
}
function landing(b){
 const x=b.x,z=189.5,y=-4.454
 const signX=x+1.792
 B(x,y-.163,z,6.523,.321,2.734,wood,'wood')
 for(let i=0;i<36;i++)B(x+(i-17.5)*.18,y+.019,z,.173,.064,2.764,i%2?trim:wood,'honey')
 for(let s of [-1,1]){
   for(let j of [-1,1]){
    const u=x+s*3.074,t=z+j*1.071
    C(u,y+.012,t,.142,3.123,0x65442f,'wood')
    C(u,y+1.531,t,.159,.13,white,'metal')
    for(let k=0;k<4;k++)hoop(u,y+.422+.033*k,t,.149,0xe3d3ae,pi/2)
   }
   B(x+s*.783,-3.691,187.04,.073,1.32,2.879,green,'metal',.531)
   line([x+s*.778,-2.114,185.414],[x+s*.778,-3.498,188.652],.039,steel,'metal')
   for(let k=0;k<5;k++)C(x+s*.778,-2.576-k*.357,185.414+k*.802,.017,.885,steel,'metal')
   C(signX+s*1.033,-1.719,184.408,.055,2.674,green,'metal')
   B(signX+s*1.033,-2.802,184.408,.174,.498,.165,iron,'metal')
   solid(signX+s*1.033,184.408,.177,.179,-3.19,-.141)
 }
 for(let i=0;i<9;i++)B(x,-3.139-i*.163,185.458+i*.373,1.508,.238,.401,trim,'wood')
 B(signX,-1.122,184.408,2.405,.967,.119,green,'metal')
 label(signX,-1.123,184.342,2.298,.824,b.sign+'　水 上 巴 士','#f9eacc','#235c58',pi,b.name.toUpperCase()+'    /    WATER TAXI')
 B(signX,-.546,184.408,2.522,.096,.759,wood,'honey')
 B(signX,-.639,184.274,1.738,.053,.174,0xffda85,'glow')
 practical(signX,-.704,184.277,0xffd999,12.077,5.142,.853,.35)
 C(x-1.894,-1.773,184.574,.067,2.482,iron,'metal')
 S(x-1.894,-.519,184.574,.39,.41,.39,0xffdd9f,'glow')
 solid(x-1.894,184.574,.176,.177,-3.1,-.312)
 hoop(x-1.894,-1.763,184.462,.335,0xf25a32)
 for(let k of [-1,1])for(let i of [-1,1])S(x-1.894+.236*k,-1.763+.236*i,184.457,.142,.142,.131,white)
 model('wooden_crate_01',x+2.25,y+.047,z,.491,-.134)
 model('wicker_basket_02',x+2.341,y+.541,z,.328,.409)
 detail('Water taxi • '+b.name,x,186,97)
}

let boats=[],wake,redraw,stop,toast,aim,look,album,change,rideClock=0,hold=0
export let sailing=null
const turn=a=>Math.atan2(Math.sin(a),Math.cos(a))
export function pierNear(){
 if(player.z<180||player.z>185||sailing)return null
 return berths.find(b=>Math.hypot(b.x-player.x,184.39-player.z)<3.553)
}

function trail(){
 // A strip of pairs follows the actual stern path, widening and fading as
 // the launch turns. Two connecting foamy ridges decay over six seconds.
 const n=100,span=6.7,p=new Float32Array(n*2*3),uv=new Float32Array(n*2*2),index=[]
 for(let i=1;i<n;i++){
  let a=i*2
  index.push(a-2,a-1,a,a-1,a+1,a)
 }
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage))
 geom.setAttribute('uv',new T.BufferAttribute(uv,2).setUsage(T.DynamicDrawUsage));geom.setIndex(index)
 const mat=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,
 uniforms:{clock:{value:0},foam:{value:0}},vertexShader:`
  varying vec2 f; varying vec3 w;
  void main(){f=uv;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}
 `,fragmentShader:`
  varying vec2 f;varying vec3 w;uniform float clock,foam;
  float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*4167.432);}
  float noise(vec2 p){
   vec2 i=floor(p);vec2 a=fract(p);a=a*a*(3.-2.*a);
   return mix(mix(hash(i),hash(i+vec2(1.,0.)),a.x),
   mix(hash(i+vec2(0.,1.)),hash(i+1.),a.x),a.y);
  }
  void main(){
   float bubbles=noise(w.xz*6.+clock*.86)*.691+noise(w.xz*23.-clock*.64)*.29;
   float x=abs(f.x);
   float d=abs(x-.731+(bubbles-.5)*.244);
   float t=(1.-f.y)*(1.-f.y);
   float edge=(1.-smoothstep(.0,.231,d))*(.64+bubbles);
   float core=(1.-smoothstep(.17,.8,x))*t;
   float opacity=t*(edge+core)*smoothstep(.213,.82,bubbles);
   gl_FragColor=vec4(vec3(.79,.986,1.)*foam,min(.849,opacity));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`})
 const mesh=new T.Mesh(geom,mat);mesh.renderOrder=3;mesh.frustumCulled=false;mesh.visible=false;mesh.name='Prop wash'
 scene.add(mesh)
 let points=[],mark=-1,acc=0
 function clear(){points=[];mesh.visible=false;acc=0;mark=-1}
 function update(state,t,period){
  const {x,z,heading,speed}=state,dz=Math.cos(heading),dx=Math.sin(heading)
  if(t-mark>span/n){
   points.unshift({x:x-dx*2.12,z:z-dz*2.12,dx,dz,t,speed})
   mark=t
  }
  points.length=Math.min(points.length,n)
  if(points.length<=2)return
  let fast=0
  for(let i=0;i<points.length;i++){
    let {x,z,dx,dz,t:t0,speed:s}=points[i],age=t-t0,k=age/span
    let width=(1.027+age*1.534)*clamp(s*.421)
    fast=Math.max(fast,width)
    for(let j=0;j<2;j++){
      let u=i*2+j,q=j?1:-1
      p[u*3]=x+dz*q*width;p[u*3+1]=sea+.018;p[u*3+2]=z-dx*q*width
      uv[u*2]=q;uv[u*2+1]=clamp(k)
    }
  }
  mesh.visible=fast>.038
  geom.setDrawRange(0,(points.length-1)*6)
  geom.attributes.position.needsUpdate=geom.attributes.uv.needsUpdate=true
  mat.uniforms.clock.value=t
  mat.uniforms.foam.value=[1.21,1.27,.682,.197,.789][period]
 }
 return {update,clear}
}
function setRest(b,i){
 b.x=b.dock.x
 b.z=landingZ;b.heading=(i===2?-1:1)*1.169
 b.speed=0;b.turn=0;b.target=null
 b.root.position.set(b.x,sea,b.z)
 b.root.rotation.set(0,b.heading,0,'YXZ')
 b.helm.rotation.set(.517,0,0)
 b.root.userData.detail=[b.x,b.z,151]
}
const meter=document.createElement('div')
meter.id='helm';meter.hidden=true
meter.innerHTML='<small>WATER TAXI　/　水 上 巴 士</small><div><b id="knots">0</b> km/h　 <span id="range"></span></div><nav></nav><p>W / S　Throttle　·　A / D　Steer　·　Space　Brake　·　H　Horn</p>'
document.body.append(meter)
export function boatyard(api){
 ;({toast,redraw,stop,aim,look,change}=api)
 wake=trail()
 const master=createLaunch()
 for(let [i,dock]of berths.entries()){
   landing(dock)
   const root=i===1?master.root:master.root.clone()
   if(i!==1)scene.add(root)
   const item={root,helm:root.getObjectByName('Steering wheel'),dock,index:i,angle:0,pose:pilotPose}
   boats.push(item)
   setRest(item,i)
 }
 meter.querySelector('nav').innerHTML=berths.map((b,i)=>'<button data-sail="'+i+'">'+(i+1)+'　'+b.name+'</button>').join('')+'<button data-land>Land　E</button>'
 meter.onclick=e=>{
  const key=e.target.closest('button')
  if(!key||!sailing)return
  key.hasAttribute('data-land')?land():destination(+key.dataset.sail)
 }
}
export function embark(dock){
 if(!dock||sailing)return
 stop();sound('launch')
 const b=boats[berths.indexOf(dock)]
 sailing=b;b.time=0;delete b.root.userData.detail
 b.root.visible=true;hold=0
 change(b.heading+pi)
 aim(b.heading+pi,-.226);meter.hidden=false
 document.body.classList.add('afloat')
 toast('Pilot with WASD or select a landing for an automatic crossing.',2900)
}
export function abandon(){
 if(!sailing)return
 setRest(sailing,sailing.index)
 sailing=null;wake.clear();stop();meter.hidden=true
 document.body.classList.remove('afloat')
 motorSound(0,false)
}
function closest(b){
 return berths.reduce((a,q)=>Math.abs(q.x-b.x)<Math.abs(a.x-b.x)?q:a)
}
function land(){
 const b=sailing,dock=closest(b)
 if(Math.hypot(dock.x-b.x,b.z-landingZ)>8.19)return destination(berths.indexOf(dock))
 abandon();sound('seat')
 look(dock.x,182.604,dock.x,-1.754,152.481)
 toast('Arrived at '+dock.name)
}
function destination(i){
 const b=sailing
 if(!b||!berths[i])return
 b.target=berths[i];b.route=planCrossing(b,b.target)
 hold=0
 toast('Steering for '+b.target.name+'　·　WASD for manual control',1750);redraw()
}
function animate(b,t,moving){
 let wave=.045*Math.sin(t*1.29+b.index*2.03)+.028*Math.sin(t*2.987)
 let speed=clamp(b.speed/10)
 b.root.position.set(b.x,sea+wave+.085*speed,b.z)
 b.root.rotation.set(.013*Math.sin(t*1.711)-.044*speed,b.heading,.025*Math.sin(t*1.574+b.index)+b.turn*speed*.097,'YXZ')
 b.helm.rotation.set(.517,0,b.turn*.98)
 b.angle=b.heading
 if(moving){
   player.set(0,1.963,-.122).applyQuaternion(b.root.quaternion).add(b.root.position)
 }
}
export function boatClock(t,dt,period){
 rideClock+=dt
 for(let b of boats)if(b!==sailing&&b.root.visible)animate(b,t,false)
 if(!sailing)return
 animate(sailing,t,true);wake.update(sailing,rideClock,period)
}
export function boatKeys(e){
 if(!sailing)return false
 if(e.code==='KeyE')land()
 else if(e.code==='KeyH')sound('horn')
 else if(e.code==='Escape'){
   if(sailing.target){sailing.target=null;toast('Manual steering')}
   else destination(berths.indexOf(closest(sailing)))
 }else if(['Digit1','Digit2','Digit3'].includes(e.code))destination(+e.code.at(-1)-1)
 else if(['KeyB','KeyJ','KeyF','KeyG'].includes(e.code))toast('Land at a pier first. E steers to the nearest landing.')
 else return false
 return true
}
export function pilot(dt,f,steer,brake,boost){
 const b=sailing
 const result=advance(b,dt,f,steer,brake,boost)
 if(result==='arrived')return land()
 if(result&&!b.target&&(!b.alert||b.time-b.alert>3.365)){b.alert=b.time;toast(result,1400)}
 const d=closest(b),left=Math.round(Math.hypot(d.x-b.x,b.z-landingZ))
 for(let other of boats)if(other!==b)other.root.visible=Math.hypot(other.x-b.x,other.z-b.z)>9.3&&Math.abs(other.x-b.x)<154
 for(let btn of meter.querySelectorAll('button[data-sail]'))btn.setAttribute('aria-pressed',String(b.target===berths[+btn.dataset.sail]))
 $('#knots').textContent=Math.round(3.6*Math.abs(b.speed))
 $('#range').textContent=b.target?'To '+b.target.name+'　'+Math.round(Math.hypot(b.target.x-b.x,b.z-landingZ))+' m':d.name+'　'+left+' m'
 meter.querySelector('[data-land]').textContent=left<=8?'Land　E':'Nearest pier　E'
 motorSound(Math.abs(b.speed),true)
 return b.heading+pi
}
function pilotPose(actor,shade,b,t){
 const {group,bones}=actor
 group.position.copy(b.root.position);group.quaternion.copy(b.root.quaternion)
 group.updateMatrixWorld(true)
 shade.visible=false
 steerArms(actor,b,t)
}
import {steerArms} from './ergonomics.js'

