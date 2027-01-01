import {Water} from 'three/addons/objects/Water.js'
import {T,scene,camera,sun,rand,pick,mix,pi,clamp,model,material,mats,instance as I,B,C,S,solid,line,flush,obj,light,label,v} from './engine.js'
import {floors,height,ramp,ink,teal,blue,green,antique,coffee,fen,cable} from './quarter.js'
import {greens,leafy,tree,walls} from './lane.js'
import {iron,steel,porcelain,ebony,rust,cream,disk,hoop,wall,table,stool,lamps,clock,bike,plant,lunch,postbox,vase,paper,detail} from './props.js'
import {pad} from './salt.js'
const waterLevel=-5.4,boats=[]
let sea
function swells(){
 const size=256,normal=new Uint8Array(4*size*size)
 // Fourier modes on a periodic grid. Only integer frequencies, so the normals meet at the texture seam.
 const harmonics=Array.from({length:34},(_,k)=>[Math.round((rand()-.46)*Math.pow(k+3,1.14)),Math.floor(2+rand()*(k+4)*1.86),rand()*pi*2,.118/(1+k*.042)])
 for(let i=0;i<size;i++)for(let j=0;j<size;j++){
  let u=0,v=0
  for(let [a,b,c,d]of harmonics){
   let t=Math.sin(2*pi*(a*i+b*j)/size+c)*d/Math.sqrt(a*a+b*b)
   u+=a*t;v+=b*t
  }
  let q=1/Math.sqrt(1+u*u+v*v)
  normal.set([128+127*u*q,128+127*v*q,128+127*q,255],(i+j*size)*4)
 }
 let tex=new T.DataTexture(normal,size,size)
 tex.generateMipmaps=true;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true
 return tex
}
function water(){
 sea=new Water(new T.PlaneGeometry(1900,1900),{textureWidth:1024,textureHeight:640,waterNormals:swells(),sunDirection:sun.position.clone().normalize(),sunColor:0xffe1af,waterColor:0x188884,distortionScale:1.18,fog:true})
 sea.rotation.x=-pi/2;sea.position.y=waterLevel;sea.material.uniforms.size.value=7.3
 sea.material.fragmentShader=sea.material.fragmentShader.replace('0.02 + 0.98','0.27 + 0.73').replace('vec3 scatter = theta * waterColor;', 'vec3 scatter = (.21+.55*theta) * waterColor;').replace('vec3 outgoingLight = albedo;', 'vec3 outgoingLight = albedo + .12*waterColor;')
 scene.add(sea)
 B(0,waterLevel-.421,0,1600,.2,1600,0x518b94,'glass');flush('Outer water',false)
}
export function closeToWater(){
 let {x,z}=camera.position
 return x< -218||x>247||z>136||z< -159||(x< -49&&z>22&&z<156)
}
const waterTints=[0x147b76,0x126b78,0x594160,0x112844,0x515574]
export function tide(t,period=0,storm=false){
 let on=closeToWater();sea.visible=on
 if(!on)return
 sea.material.uniforms.waterColor.value.set(storm?period===3?0x122338:0x265163:waterTints[period])
 sea.material.uniforms.sunColor.value.copy(sun.color).multiplyScalar(storm?.28:period===3?.193:period===2?1.289:.926)
 sea.material.uniforms.distortionScale.value=storm?1.53:1.14
 sea.material.uniforms.sunDirection.value.copy(sun.position).sub(sun.target.position).normalize()
 sea.material.uniforms.time.value=t*.338
 for(let [i,b]of boats.entries()){
  b.position.y=waterLevel+.087*Math.sin(.713*t+i*2.32)
  b.rotation.z=.031*Math.sin(.83*t+i*1.25)
  b.rotation.x=.018*Math.sin(t*.65+i*2.7)
 }
}
export function needle(){
 const steelBlue=0x3d646f,trim=0xc4d4be,accent=0xca6548
 const center=-164
 // Continuous rolled deck, with a ramp at the south end and eighteen cross members.
 for(let k=0;k<42;k++){
  let z=49+k*2,h=height(center,z),angle=(height(center,z-1)-height(center,z+1))*.5
  B(center,h-.293,z,7,.587,2.003,0xc0b19a,'stone',angle)
  for(let s of [-1,1]){
   let x=center+s*3.13
   B(x,h+.086,z,.676,.172,2.003,steelBlue,'metal',angle)
   C(x,h+.689,z,.047,1.18,steelBlue,'metal')
   for(let a of [.437,.724,1.206])B(x,h+a,z,.073,.072,2.01,a===1.206?trim:steelBlue,'metal',angle)
   if(k%4===0){
    C(x,h+2.276,z,.067,4.566,steelBlue,'metal')
    C(x,h+4.613,z,.169,.081,iron,'metal');I('cone',x,h+4.937,z,.365,.573,.365,0xffdb8f,'glow')
    I('bowl',x,h+5.325,z,.601,.195,.586,steelBlue,'metal',pi)
   }
  }
 }
 for(let s of [-1,1]){
  let x=center+s*3.69
  for(let j=0;j<2;j++){
   let base=60+j*30
   const arc=k=>-2.16+6.487*Math.sin(k/10*pi)
   for(let i=0;i<10;i++){
    let z=base+i*3,h=height(center,z)
    line([x,arc(i)+.16,z],[x,arc(i+1)+.16,z+3],.171,steelBlue,'metal',true)
    line([x,arc(i)-.133,z],[x,arc(i+1)-.133,z+3],.054,trim,'metal',true)
    line([x,h,z],[x,arc(i),z],.082,steelBlue,'metal',true)
    line([x,h+.043,z],[x,arc(i+1),z+3],.046,0x719399,'metal',true)
    if(i>2&&i<8&&s===1)line([x,arc(i),z],[x-7.38,arc(i),z],.103,steelBlue,'metal',true)
    for(let k=0;k<3;k++)disk(x-s*.186,arc(i)+.103-.121*k,z,.038,.046,0xae9882,'metal',0,0,pi/2)
   }
  }
 }
 for(let z of [60,90,120]){
   B(center,-4.7,z,8.27,4.159,1.67,0x66594e,'brick')
   B(center,-2.812,z,8.89,.362,2.026,0xb09479,'stone')
 }
 solid(-167.211,90,.43,82);solid(-160.79,90,.43,82)
 C(-166.72,-1.33,87.41,.092,1.592,steelBlue,'metal')
 B(-166.72,-1.247,87.393,.354,1.585,.178,porcelain)
 for(let i=0;i<14;i++)B(-166.76,-1.905+i*.1,87.524,.188,.052,.128,i<5?0x186676:accent)
 label(-166.69,-.741,87.605,.34,.434,'02','#efe7c1','#1b5163')
 C(-161.337,-1.33,92.513,.082,1.556,iron,'metal')
 S(-161.337,-.41,92.513,.261,.353,.267,0xffb547,'glow')
 label(-161.33,-1.042,92.353,.591,.325,'验 灯','#ffe3bf','#345556',pi)
 flush('Needle Bridge')
}
function skiff(x,z,a,k,paint){
 const y=.035
 let mast=0x604437,deck=0xcb9068
 for(let i=0;i<18;i++){
  let t=i/17,u=9*(t-.5),w=(1-Math.pow(Math.abs(t-.41)/.63,2.17))*2.98+.138
  let h=.896+Math.pow(t,4)*.681
  B(u,h*.318-.17,0,.547,h,w*.87,paint,'wood')
  B(u,.636+.34*Math.pow(t,4),0,.526,.065,w,deck,'wood')
  for(let s of [-1,1]){
   B(u,h*.53,s*w*.447,.565,h*.702,.169,paint,'wood',s*.198)
   B(u,h*.916,s*w*.479,.548,.084,.188,cream,'wood')
   B(u,h*.73,s*w*.481,.554,.058,.05,0xb74a31)
  }
 }
 B(-1.352,1.581,0,2.756,1.927,2.368,0xe7d9b9,'wall')
 B(-1.392,2.579,0,3.136,.183,2.729,paint,'metal')
 for(let j=0;j<3;j++)for(let s of [-1,1])B(-2.215+.873*j,1.887,s*1.189,.734,.773,.071,0x22434e,'glass')
 for(let s of [-1,1])B(.048,1.934,s*.561,.082,.712,.979,0x1d3344,'glass')
 for(let s of [-1,1])for(let j of [-2.4,-.826,.779,1.875])I('tire',j,.612,s*(j>1?1.316:1.485),.629,.628,.599,ebony)
 C(.44,3.441,0,.049,5.657,mast,'wood')
 C(.434,5.146,0,.038,3.663,mast,'wood',0,0,pi/2)
 cable([.44,6.194,0],[4.123,1.271,0],.25,.024)
 cable([-.77,5.133,0],[-4.27,.886,0],.19,.023)
 B(.859,5.881,0,.835,.47,.056,rust,'wall')
 for(let j=0;j<7;j++)S(-3.58+rand()*.44,1.149+.166*rand(),rand()*1.474-.737,.527,.541,.527,0xdbb47a)
 let group=flush('Fishing launch');group.userData.detail=[x,z,175];group.position.set(x,waterLevel,z);group.rotation.order='YXZ';group.rotation.y=a;group.scale.setScalar(k);boats.push(group)
}
function bank(){
 for(let k=0;k<12;k++){
  let x=-252+k*14.09
  if(Math.abs(x+164)<12)continue
  let z=69+rand()*4
  skiff(x,z,rand()*.68-.4,.73+rand()*.55,pick([0x286f73,0x437893,0xab5647,0x41758b]))
 }
 for(let [x,z,a]of [[-126,95,.32],[-188,102,-.42],[-119,112,.36],[26,212,.16],[-15,225,-.66],[102,210,1.15],[-280,-76,.6]])skiff(x,z,a,1.27,0x416f89)
 for(let x of [-244,-221,-195,-145,-102]){
  for(let i=0;i<16;i++){
   let z=60.6+i*.605
   B(x,-4.296,z,3.116,.251,.577,0xbc855e,'wood')
   if(i%4===0)for(let s of [-1,1])C(x+1.388*s,-5.277,z,.125,4.211,0x774738,'wood')
  }
 }
 flush('Pontoon')
}
export function waterfront(){water();needle();bank()}
