// Rongdong terminus. In front of the exhibit a public trail follows the
// disused main line. Car one has working vestibules and a continuous aisle.
import {T,scene,v,pi,mats,model,instance as I,B,C,S,line,solid,label,flush,light,practical,obj} from './engine.js'
import {disk,hoop,detail,iron,steel,rust,cream,wall} from './props.js'
import {shrub,verge} from './understory.js'
import {stream} from './sprigs.js'
import {climbers} from './climbers.js'
import {addTree} from './flora.js'
import {height,cable,ink} from './quarter.js'
import {pad} from './salt.js'
import {sign,sofaBench} from './building.js'
import {seat} from './addresses.js'
const r=stream(3601194),pick=a=>a[Math.floor(r()*a.length)]
const dark=0x343836,rail=0x493c37,verdigris=0x527169,teal=0x396753,sage=0x669789,leather=0x993f2c,bronze=0x8c673d,sand=0xede4c4,paint=0x4f625e
const stationLevel=-.838
export function openCoach(u,y,z){
 const h=y+.737
 pad(u,h,z,18.204,2.62,0x79705b,'honey',.151)
 B(u,y+3.342,z,18.187,.186,2.823,sand,'metal')
 for(let j=0;j<7;j++){
   let x=u+(j-3)*2.548
   B(x,h+2.512,z,1.484,.103,.388,steel,'metal')
   B(x,h+2.464,z,1.312,.041,.251,0xffe2ac,'glow')
   for(let s of [-1,1])B(x,h+2.461,z+s*.089,1.524,.059,.021,iron,'metal')
   if(j%2===0)light(x,h+2.232,z,0xffdc99,4.15,3.977)
 }
 for(let k of [-1,1]){
   const at=u+k*9.016
   wall(at,h,z,.14,2.674,2.736,0x50745c,'metal')
   for(let d of [1,-1]){
    B(at+.079*d,h+1.245,z,.051,2.368,1.129,0x294d45,'metal')
    B(at+.113*d,h+1.758,z,.041,.768,.865,0x97a9aa,'bay')
    B(at+.131*d,h+1.012,z+.438,.039,.217,.04,bronze,'metal')
    label(at+.123*d,h+1.313,z,.67,.121,'请 勿 通 行','#e3e0ca','#23443c',pi*.5*d)
   }
   const end=u+k*7.85
   // Tread by tread. The two entry paths rise from the platform into the aisle.
   for(let j=0;j<3;j++){
    let zz=z+2.325-j*.387,yy=stationLevel+(j+1)*.237
    pad(end,yy,zz,1.565,j===2?.536:.388,0x776d54,'iron',.25+j*.245)
    B(end,yy+.004,zz+.169,1.542,.012,.036,0xebbf65,'metal')
   }
   for(let side of [-1,1]){
    let x=end+side*.776
    C(x,h+1.105,z+1.443,.029,2.144,steel,'metal')
    C(x,h+.239,z+2.375,.022,.926,steel,'metal')
    line([x,h+1.177,z+1.443],[x,h+.691,z+2.375],.029,steel,'metal')
    solid(x,z+1.922,.055,.865,h-.338,h+.792)
    B(x,h+1.24,z+1.332,.083,2.531,.246,teal,'metal')
   }
   B(end,h+2.373,z+1.352,1.584,.467,.138,teal,'metal')
   label(end,h+2.324,z+1.43,1.27,.289,'01   旧 车 厢','#fff4cf','#285047',0,'OPEN CARRIAGE')
   B(end,h+1.336,z-1.282,1.45,2.628,.139,0x294b41,'metal')
   for(let s of [-1,1]){
    B(end+s*.333,h+1.081,z-1.201,.648,2.134,.04,0xdad0b1,'metal')
    B(end+s*.333,h+1.429,z-1.173,.444,.689,.034,0x5e736e,'pane')
   }
 }
 for(let s of [-1,1]){
  const door=s===1,zz=z+s*1.307
  solid(u,zz,door?14.163:18.206,.143,h-.251,h+2.518)
  for(let k of [-1,1]){
   wall(u+8.821*k,h,zz,.471,2.594,.119,teal,'metal')
   B(u+8.821*k,h+1.163,zz+s*.074,.443,2.237,.096,0x628473,'metal')
  }
  B(u,h+.53,zz,14.174,1.094,.157,teal,'metal')
  B(u,h+.52,zz-s*.102,14.091,1.029,.054,0xd7b68c,'honey')
  B(u,h+2.397,zz,14.154,.392,.213,teal,'metal')
  for(let k of [1.04,2.232])B(u,h+k,zz,14.232,.077,.248,sand,'metal')
  B(u,h+.178,zz+s*.09,14.041,.077,.032,bronze,'metal')
  B(u,h+.311,zz+s*.091,14.043,.037,.041,sand,'metal')
  B(u,h+1.073,zz-s*.115,14.122,.07,.237,bronze,'honey')
  for(let j=-4;j<=4;j++){
   let x=u+j*1.57
   B(x,h+1.647,zz,1.416,1.125,.023,0x9fc3bb,'clear')
   B(x,h+1.928,zz,1.417,.036,.072,0xa8b8a7,'metal')
   for(let k of [-1,1]){
    B(x+k*.765,h+1.635,zz,.14,1.247,.183,teal,'metal')
    B(x+k*.707,h+1.635,zz,.045,1.227,.222,sand,'metal')
    for(let t=0;t<3;t++)B(x+k*(.661-t*.041),h+1.664,zz-s*(.112+.031*(t%2)),.053,1.093-r()*.044,.054,t%2?0x638078:0x80aa9c,'twill',0,0,.067*k)
   }
   B(x,h+2.338,zz-s*.131,.617,.188,.037,0x4a554b,'metal')
   for(let j=0;j<7;j++)B(x-.238+j*.079,h+2.328,zz-s*.152,.037,.106,.019,j%2?0x987c56:sand)
  }
  // Worn leather two-place banquettes, overhead rack and leather hand straps.
  const row=z+s*.876
  for(let n=-3;n<=3;n++){
   let x=u+n*1.773
   seat(x,h,row,s===1?pi:0,1.665,.468)
   B(x,h+.264,row,1.684,.322,.534,0x675948,'metal')
   for(let k of [-1,1]){
    I('round',x+k*.406,h+.439,row-s*.036,.805,.122,.547,leather,'chestnut')
    I('round',x+k*.406,h+.732,row+.257*s,.799,.655,.128,0x864333,'chestnut',.093*s)
   }
   B(x+.85,h+.664,row,.053,.084,.637,bronze,'wood')
   B(x+.85,h+.51,row-s*.255,.035,.291,.036,iron,'metal')
   for(let t of [-1,1])C(x+t*.541,h+.132,row,.028,.244,iron,'metal')
  }
  solid(u,row,12.368,.623,h,h+.954)
  for(let k=0;k<4;k++)C(u,h+2.137,z+s*(.951+k*.078),.016,13.74,steel,'metal',0,0,pi/2)
  C(u,h+2.227,z+s*.49,.018,14.133,bronze,'metal',0,0,pi/2)
  for(let i=-6;i<=6;i++){
   let x=u+i*1.01
   if(i%2===0){
    line([x,h+2.146,z+s*1.229],[x,h+2.135,z+s*.919],.021,steel,'metal')
    C(x,h+2.299,z+s*.49,.016,.229,bronze,'metal')
   }else{
    B(x,h+2.109,z+s*.49,.043,.242,.015,0x5a3d27,'honey')
    hoop(x,h+1.937,z+s*.49,.085,sand,0,pi/2)
   }
  }
 }
 label(u,h+.738,z+1.406,3.731,.401,'鹭 城　  ─　  榕 东','#4a5448','#dfd7be',0,'LUCHAO    /    RONGDONG')
 for(let s of [-1,1])label(u+8.039*s,h+1.092,z-1.154,.853,.236,'留 一 张 票','#ffebbc','#a33c29')
 model('vintage_suitcase',u-4.292,h+2.166,z-.988,.337,0)
}
function brackets(u,y){
 const z=32.433
 const rib=0x617774
 for(let s of [-1,1]){
   const post=u+s*.133
   B(post,y+2.065,z,.06,4.095,.373,rib,'metal')
   B(post,y+.418,z,.072,.741,.435,0x76442a,'aged')
   B(u,y+.147,z,.423,.294,.473,0x686460,'stone')
   for(let i=0;i<4;i++){
    B(u,y+.711+i*.962,z,.384,.096,.448,paint,'metal')
    for(let k of [-1,1])B(post,y+.713+i*.962,z+.229*k,.036,.033,.024,0xaea085,'metal')
   }
 }
 for(let side of [-1,1]){
   // A pair of rolled flanges makes a tapered arched gusset.
   const z0=z+side*4.345
   for(let k=0;k<=1;k++){
    let last
    for(let j=0;j<=13;j++){
     const t=j/13,a=1.39*t
     let q=[u,y+2.442+(1.41-.185*k)*Math.sin(a),z+side*(.139+(2.881+.16*k)*(1-Math.cos(a)))]
     if(j)line(last,q,k?.038:.063,k?paint:rib,'metal',true)
     if(j%3===2&&!k){
      let top=y+3.913+.041*Math.abs(q[2]-z)
      line(q,[u,top,q[2]],.026,paint,'metal',true)
     }
     last=q
    }
    line(last,[u,y+3.99-.109*k,z0],k?.039:.061,rib,'metal',true)
   }
   for(let j=1;j<5;j++)B(u,y+4.021+j*.028,z+side*(j*1.022),.431,.136,.095,0x493e34,'metal')
 }
}
function awning(y){
 for(let i=0;i<10;i++)brackets(192.702+i*6.874,y)
 for(let s of [-1,1]){
  for(let k=0;k<6;k++)B(224,y+4.056+.036*k,32.433+s*(.312+k*.766),67.234,.116,.104,k%2?dark:paint,'metal')
  for(let i=0;i<81;i++){
   const x=190.8+i*.831
   let hole=s<0&&((i>=34&&i<39)||i===53||i===13)||s>0&&(i===25||i===26||i===47||i===65)
   let length=hole?1.665+r()*1.744:4.394+r()*.133
   let c=pick([0xb79173,0x9f8f79,0xb7a18c,0x99806b,0x7a7971,0x93897a])
   B(x,y+4.244,32.435+s*length*.5,.838,.116,length,c,'iron',-.042*s)
   B(x-.403,y+4.318,32.431+s*length*.5,.039,.092,length,0x67594a,'metal',-.042*s)
   if(!hole)B(x,y+4.331,32.431+s*4.421,.861,.163,.128,pick([paint,rail,dark]),'iron')
   for(let j=1;j<=3;j++)B(x-.393+.2*j,y+4.157,32.433+s*length*.5,.038,.049,length,0x645042,'metal',-.042*s)
  }
  C(224,y+4.351,32.433+s*4.478,.081,67.641,0x474b47,'iron',0,0,pi/2)
 }
 cable([189.837,y+3.94,28.192],[219.357,y+3.954,28.192],.284,.017,0x323738)
 cable([219.357,y+3.954,28.192],[257.129,y+3.955,28.192],.676,.022,0x323738)
 for(let [x,num,info]of [[203,1,'鹭 城'],[217,2,'榕 东'],[244,3,'东 门']]){
  const q=29.963
  for(let s of [-1,1])C(x+s*1.39,y+3.548,q,.026,1.071,iron,'metal')
  sign(x,y+2.965,q,3.842,.732,num+'　　'+info+'　 →','#234b46','#faeacc',1,'旧 线    /    HERITAGE    WALK')
  sign(x,y+2.981,q-.191,3.842,.732,'站 台　　'+num+'　 →','#234b46','#faeacc',-1,'RONGDONG    /    PLATFORM')
 }
}

function utilitySignal(x,y,z,flip=1){
 const c=0x6b6960
 B(x,y+.202,z,.522,.464,.396,0xa29682,'stone')
 C(x,y+2.352,z,.064,4.551,c,'metal')
 I('round',x,y+4.224,z,.624,1.666,.261,dark,'metal')
 for(let j=-1;j<=1;j++){
  let yy=y+4.204+j*.451
  C(x,yy,z+flip*.17,.201,.139,0x1b2021,'metal',pi/2)
  C(x,yy,z+flip*.236,.151,.041,j===1?0xef4835:0x28343a,j===1?'glow':'glass',pi/2)
  B(x,yy+.201,z+flip*.326,.418,.062,.429,0x222727,'metal',flip*.121)
 }
 for(let s of [-1,1])C(x+s*.17,y+2.067,z-.227,.017,3.99,iron,'metal')
 for(let j=0;j<12;j++)B(x,y+.342+j*.282,z-.226,.367,.031,.035,steel,'metal')
 label(x,y+2.852,z+.074,.482,.337,'K 16','#262318','#f3e7cc')
 solid(x,z,.496,.432,y,y+5.015)
}
function weeds(y){
 const ivy=climbers('Viaduct • wild jasmine',224,32,112)
 for(let j=0;j<10;j++){
  let u=192.702+j*6.874
  if([0,2,3,5,7,9].includes(j)){
   ivy.crown(u,y+4.425,32.5,2.173,6.842,71,.847)
   let s=j%2?1:-1
   for(let t=0;t<9;t++){
     let x=u+(r()-.5)*2.78
     ivy.trail(x,y+4.415,32.423+s*4.44,.392+r()*1.393,.156+r()*.579,s*.079)
     ivy.crown(x,y+4.44,32.474+s*(4.297-r()*.899),.781,1.027,7,.587)
   }
   ivy.trail(u+.053,y+3.754,32.491,3.468,.129,.047,false,.833)
   ivy.trail(u-.15,y+2.485,32.546,2.161,.081,.093)
   ivy.crown(u,y+.084,32.433,.518,.419,16,.711)
  }
 }
 for(let i=0;i<63;i++){
   let x=185.763+i*1.212,w=.466+r()*.607,yy=y+.015
   let gap=(x>208.3&&x<211.988)||(x>230.23&&x<233.62)
   if(!gap)shrub(x,yy,21.543+r()*1.48,w,w*(.756+.321*r()),w, pick([0x5d7f4f,0x5d813d,0x7c9742,0x507543,0x97a850]))
   if(i%3===0&&!gap)addTree(x,y+.044,21.446+.51*r(),.906+r()*.531)
   if(i%3===0)ivy.crown(x,y+.056,23.734,1.714,.657,21,.47+r()*.243)
   if(x<207.399){
    for(let j=0;j<7;j++)verge(x+r(),y+.06,23.633+r()*3.769)
    if(r()>.348){
     let z=24.076+r()*2.86
     ivy.crown(x,y+.064,z,.981,.738,22,.324+r()*.371)
    }
   }
   if(i%5===0)for(let j=0;j<3;j++)verge(x+r(),yy,27.061+r()*.396)
 }
 for(let x of [191.35,206.152,243.423,256.706]){
  for(let j=0;j<8;j++){
   let t=x+(j-3.5)*.595
   shrub(t,y+.602,40.457+.457*Math.sin(2.4*j),.448,.517,.454,pick([0x467144,0x608743,0x7f963e]))
   ivy.trail(t,y+.599,41.823,r()*.417,.217,.023,false,.627)
  }
 }
 ivy.finish()
 // Final segment of the old line, ochre ballast and fastening clips at each sleeper.
 for(let i=0;i<103;i++){
   let x=185.73+i*.745
   for(let s of [-1,1]){
    let z=25.48+s*.798
    B(x,y+.114,z,.252,.041,.377,0x473731,'metal')
    for(let a of [-1,1])B(x,y+.151,z+.136*a,.081,.068,.073,0x705947,'metal')
   }
 }
 for(let j=0;j<2600;j++){
  let x=185.17+77.639*r(),z=23.956+2.921*r(),k=r()*.144+.069
  B(x,y+.021+r()*.022,z,k,.061,k*.756,pick([0x6c6254,0x6e5a45,0x898070,0x918876,0x948e88,0x6b685b]),'stone',r()*.34,r()*3,.14)
 }
 B(224,y+.023,25.484,77.858,.044,3.249,0x6d624f,'stone')
 for(let s of[-1,1])B(224,y+.161,25.48+s*.798,77.872,.047,.141,0x958675,'metal')
 for(let j=0;j<41;j++){
  let x=185.52+j*1.886
  B(x,y+.032,28.279,1.868,.045,.23,0xb88b4d,'stone')
  for(let k=0;k<3;k++)B(x,y+.053,28.223+k*.052,1.864,.021,.026,0xfed46a,'metal')
 }
}
function railwayFence(){
 let g=new T.PlaneGeometry(78,1.781)
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{dark:{value:0}},vertexShader:`
 varying vec2 f;void main(){
  f=position.xy;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
 fragmentShader:`
 varying vec2 f;
 void main(){
  vec2 v=vec2(f.x+f.y,f.x-f.y)*6.87;
  vec2 aa=clamp(fwidth(v),.009,.7);
  vec2 k=abs(fract(v)-.5);
  if(min(k.x,k.y)>.016+.361*min(.14,max(aa.x,aa.y)))discard;
  gl_FragColor=vec4(.09,.124,.086,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})
 const mesh=obj(g,m,224,stationLevel+.963,21.245,false)
 mesh.userData.detail=[224,21,58];mesh.name='Chainlink • old rail yard'
 for(let i=0;i<=23;i++)C(185+i*3.391,stationLevel+1.02,21.25,.041,2.031,paint,'metal')
 for(let k of [.049,1.857])B(224,stationLevel+k,21.25,78,.052,.069,paint,'metal')
 solid(224,21.25,78,.078,stationLevel,stationLevel+1.83)
}
export function heritage(){
 const y=stationLevel
 awning(y)
 utilitySignal(200.643,y,23.353)
 utilitySignal(254.141,y,23.148)
 let last
 for(let x of [186.31,204.421,225.27,244.179,262.311]){
   const z=23.409
   B(x,y+3.653,z,.172,7.307,.129,0x898876,'stone');solid(x,z,.165,.131,y,y+7.17)
   for(let a=0;a<11;a++)B(x,y+.419+.533*a,z+.069,.102,.288,.018,0x364546,'metal')
   B(x,y+5.626,z+1.677,.091,.088,3.419,iron,'metal')
   line([x,y+5.659,z+3.276],[x,y+6.883,z+.073],.024,iron,'metal')
   C(x,y+5.433,z+2.09,.055,.427,0x423939,'metal')
   for(let j=0;j<5;j++)C(x,y+5.291+j*.063,z+2.09,.09,.029,0x9a8363,'metal')
   if(last){
    cable([last,y+5.224,z+2.09],[x,y+5.224,z+2.09],.24,.015)
    cable([last,y+6.782,z],[x,y+6.782,z],.887,.012)
   }
   last=x
 }
 model('utility_box_01',190.66,y,35.114,1.623,-.28)
 solid(190.66,35.114,.82,.682,y,y+1.624)
 model('power_box_01',191.617,y,35.198,1.091,.188)
 solid(191.617,35.198,.91,.792,y,y+1.073)
 model('industrial_storage_cart',233.768,y,32.426,1.094,.298)
 solid(233.768,32.426,1.165,.871,y,y+1.094)
 model('wooden_crate_01',232.239,y,32.595,.531,.128)
 model('cardboard_box_01',232.351,y+.543,32.557,.481,.099)
 solid(232.239,32.595,1.211,.672,y,y+.978)
 for(let [x,z]of[[186.874,26.243],[191.35,24.497],[195.076,26.338],[203.367,24.793],[205.526,26.746],[229.484,23.606]])model('grass_bermuda_01',x,y+.038,z,.234+r()*.109,r()*.862)
 weeds(y);railwayFence()
 detail('The old line • weeds, signal and girders',224,29,105)
}

