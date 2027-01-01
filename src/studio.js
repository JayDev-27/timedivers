import {archiveShelf} from './archiveShelf.js'
import {climbers} from './climbers.js'
import {negative} from './negative.js'
import {visitors,galleryCorner,washroom} from './reception.js'
import {courtGlass} from './wintergarden.js'
import {plateCabinet,buttonBack,oval,easyChair,patioGarden} from './parlour.js'
import {seat,screens} from './addresses.js'
// The rooms behind the street elevation. Floor heights and the steel stair are in metres.
import {T,scene,rand,pick,mix,pi,clamp,texture,model,surface,material,mats,instance as I,B,C,S,solid,line,flush,obj,light,label,v} from './engine.js'
import {height,ramp,ink,teal,blue,green,antique,coffee,frame,cable} from './quarter.js'
import {iron,steel,porcelain,ebony,rust,cream,disk,hoop,wall,table,stool,lamps,clock,bike,plant,lunch,postbox,vase,paper,detail} from './props.js'
import {rack,threshold} from './building.js'
import {leafy,greens} from './lane.js'
import {landing,stairs} from './portals.js'
import {softShade} from './actor.js'
const pale=0xe3e0cd,brass=0xb99060,sea=0x1c4542,dark=0x332524,oil=0x302832
const leather=(...args)=>I('cushion',...args)
const trim=(...args)=>I('round',...args)
function finishes(){
 surface('bone','grey_plaster_02',2.348,3.24,.142,.31)
 // Blurred reflection of the rear light in hand-glazed tiles. The reflection aligns with the
 // actual window bars as the camera moves and stays masked to the shallow optical return.
 const base=mats.bone.onBeforeCompile
 const luminous={value:1}
 mats.bone.onBeforeCompile=s=>{
  base(s)
  s.uniforms.windowLight=luminous
  s.vertexShader='varying vec3 roomP;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nroomP=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;')
  s.fragmentShader='varying vec3 roomP;uniform float windowLight;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 wdir=reflect(normalize(roomP-cameraPosition),vec3(0.,1.,0.));
   vec3 hit=roomP+wdir*((-15.82-roomP.z)/min(wdir.z,-.01));
   float gr=abs(fract(hit.x/.96+.5)-.5);
   float band=smoothstep(.0,.12,gr)*smoothstep(.02,.204,abs(hit.y-1.4));
   float aperture=smoothstep(-1.,-.29,wdir.x)*.2+.8;
   aperture*=smoothstep(.33,.59,hit.y)*(1.-smoothstep(4.43,4.82,hit.y));
   aperture*=smoothstep(-4.76,-4.33,hit.x)*(1.-smoothstep(4.35,4.76,hit.x));
   float spot=(1.-smoothstep(-11.223,-10.881,roomP.z))*aperture*(.6+.4*band)*pow(1.-wdir.y,1.75)*windowLight;
   float bounce=smoothstep(-4.77,-3.8,roomP.x)*(1.-smoothstep(3.78,4.83,roomP.x));
   bounce*=smoothstep(-15.87,-14.78,roomP.z)*(1.-smoothstep(-11.416,-10.855,roomP.z));
   outgoingLight=outgoingLight*(.54+.46*bounce)+vec3(.98,1.082,.78)*.33*spot;
   #include <opaque_fragment>`)
 }
 mats.bone.customProgramCacheKey=()=>'studio-wet-tile'
 studioLight=luminous
 // Fine grout lines, uneven ivory and cool grey squares, brass door thresholds.
 B(0,.236,-7.933,9.63,.016,15.73,0x5b6058,'stone')
 for(let j=0;j<26;j++)for(let i=0;i<16;i++){
   const x=-4.5+.6*i,z=-.509-.6*j
   B(x,.25,z,.594,.012,.594,pick([0xa8bcc2,0xb3c2ca,0xb3c1c4,0xb5c1c2,0xa8b8bc]),'bone')
 }
 for(let side of [-1,1]){
  for(let y of [.314,.42])B(side*4.725,y,-7.917,.089,.104,15.63,ink,'wood')
  B(side*4.713,2.987,-2.918,.109,.046,5.551,0x618387,'wood')
 }
 B(0,.334,-15.746,9.59,.183,.067,ink,'wood')
 B(1.271,.261,-.437,1.574,.014,.819,0x60443d,'twill')
 for(let i=-8;i<=8;i++)B(1.277+i*.083,.271,-.439,.024,.006,.72,antique,'twill')
}
let studioLight
const nearLights=[]
function welcome(){
 const baseline=.256
 // Side-lit reception. The narrow negative store opens behind the desk.
 wall(-4.299,baseline,-5.705,.989,3.464,.173,sea)
 wall(-1.519,baseline,-5.705,2.213,3.464,.173,sea)
 B(-3.211,3.147,-5.705,1.22,1.062,.172,sea,'wall')
 threshold(-3.21,baseline,-5.705,1.24,2.349,green)
 clock(-3.207,3.137,-5.531,.347,4,15)
 B(-1.518,.365,-5.564,2.231,.215,.105,green,'wood')
 galleryCorner()
 for(let n=0;n<2;n++){
  frame(-4.311,1.468+n*.929,-5.586,.586,.744,0,7+n)
  for(let j=0;j<5;j++)frame(4.683,1.447+n*.905,-.834-j*1.014,.773,.585,-pi/2,(j+n*2+1)%7)
 }
 plateCabinet()
 rack(-4.467,baseline,-1.388,1.458,1.665,.458,true,true)
 model('potted_plant_02',-4.38,1.834,-1.342,.839)
 for(let i=0;i<12;i++){
  let x=-4.195+i*.32
  B(x,.818,-2.151,.284,.717,.032,0x8f5e44,'honey')
 }
 for(let h of [.34,1.2])B(-2.416,h,-2.137,3.861,.081,.037,brass,'wood')
 B(-2.416,1.216,-2.141,3.87,.016,.071,brass,'metal')
 B(-2.441,.714,-2.137,.687,.267,.061,0x413131,'wood')
 label(-2.441,.71,-2.099,.634,.222,'余　光','#e6d9ad','#245652')
 softShade(-2.411,.255,-2.514,5.84,1.538,.38)
 model('binder_notebook',-2.641,1.309,-2.51,.024,-.107)
 model('standing_picture_frame_01',-1.032,1.308,-2.508,.288,.097)
 for(let n=0;n<3;n++)paper(-3.047+n*.034,1.31+n*.01,-2.475+n*.028,.1+n*.157)
 disk(-2.217,1.35,-2.576,.073,.087,ebony,'metal')
 for(let n=-1;n<=1;n++)C(-2.221+n*.034,1.418,-2.594,.005,.153,n?brass:rust,'flat',n*.129,0,n*.199)
 for(let n=0;n<4;n++){
  disk(-1.503+(n%2)*.058,1.344,-2.493+Math.floor(n/2)*.06,.025,.065,n%3?0xffb22f:0x20915e)
  disk(-1.503+(n%2)*.058,1.38,-2.493+Math.floor(n/2)*.06,.026,.011,ebony)
 }
 visitors()
 model('potted_plant_04',3.993,baseline,-.94,1.233)
 model('wooden_crate_01',3.521,baseline,-4.608,.57,.029)
 model('fern_02',3.49,.804,-4.636,.347)
 solid(3.521,-4.608,1.34,.671,.256,.822)
 C(2.829,.532,-.854,.158,.543,0x345559,'metal')
 for(let i=-1;i<=1;i++){
  let x=2.834+i*.092,z=-.817+i*.039
  I('bowl',x,.771,z,.123,.607,.113,[0x468996,0x963024,brass][i+1],'twill',0,0,-i*.172)
  C(x+.069*i,1.117,z,.011,.185,iron,'metal',0,0,-i*.17)
  hoop(x+.077*i,1.237,z,.059,coffee)
 }
 model('ceiling_fan',1.535,3.116,-3.445,.499,.51)
 model('GreenChair_01',-1.933,baseline,-3.593,.886,.241)
 // A dark timber curtain rod and small lace on the street glass.
 for(const [start,len] of [[-4.701,4.883],[2.349,2.236]]){
  line([start,2.658,-.211],[start+len,2.658,-.211],.014,coffee)
  for(let j=0;j<Math.ceil(len/.085);j++){
   B(start+j*.084,2.501,-.26+.018*(j%2),.086,.309+rand()*.038,.037,j%2?0xffedc8:0xe4d6bc,'twill')
  }
 }
}
function parlour(){
 const y=.256,x=-.497,z=-14.927
 seat(x,y,z+.162,0,2.32,.507)
 // Deep button seat, two broad cushions and a knitted throw over the arm.
 for(let a of [-1,1])for(let b of [-1,1])C(x+b*1.362,.329,z+.362*a,.049,.164,dark,'honey')
 trim(x,.465,z,3.043,.229,1.099,0xb08e6f,'honey')
 leather(x,.969,z-.364,3.076,1.083,.269,0xe9e9f5,'chestnut',-.067)
 buttonBack(x,z)
 for(let k of [-1,1]){
  leather(x-.655*k,.643,z+.202,1.284,.244,.913,0xf8f7e8,'chestnut')
  leather(x-k*1.402,.748,z+.069,.282,.414,1.101,0xeae0c4,'chestnut')
  leather(x-k*1.405,1.053,z+.064,.314,.173,1.125,0xede0ba,'chestnut')
  line([x-k*.034,.646,z+.656],[x-k*1.29,.646,z+.656],.0063,0xbb8259)
 }
 leather(x+1.073,.94,z-.032,.414,.407,.201,0x739579,'twill',-.173,.357,-.143)
 leather(x-1.052,1.006,z+.042,.456,.493,.206,0xe9be7e,'twill',-.29,-.32,.252)
 for(let n=0;n<12;n++){
   let t=z-.054+n*.042
   trim(x-1.408,1.173,t,.432,.083,.056,n%3?0xa49272:0x635e47,'twill')
   B(x-1.607,.931,t,.077,.518+n%3*.061,.047,n%3?0xa49272:0x635e47,'twill',0,0,.076)
 }
 solid(x,z,3.047,1.116,.256,1.419);softShade(x,.259,z+.058,4.378,1.937,.62)
 const zt=-13.221
 B(x,.264,zt+.287,3.468,.016,2.706,0x486071,'twill')
 for(let side of [-1,1]){
  for(let i=0;i<6;i++)B(x,.277,zt+.287+(1.289-.049*i)*side,3.434,.006,.018,i%2?0x9fa8a2:0xba9e79,'twill')
  for(let j=0;j<137;j++){let u=zt-1.064+j*.0197;B(x+1.785*side,.266,u,.118+rand()*.09,.012,.008,0xcac2a6,'twill',0,.22*(rand()-.5))}
 }
 oval(x,zt)
 for(let j=0;j<3;j++)paper(x-.206+.036*j,.729+.011*j,zt+.029+.046*j,-.227+.155*j-pi/2)
 for(let i=0;i<2;i++){
  let t=zt-.209+i*.412
  disk(x+.301,.74,t,.109,.019,0xd8d0a9,'bone')
  I('bowl',x+.301,.8,t,.147,.105,.147,0x416a66,'glass')
  disk(x+.301,.853,t,.069,.005,0x9e591d,'glass')
  hoop(x+.301,.805,t+.063,.036,green,0,-pi/2)
 }
 easyChair(1.521,y,-13.329,-1.328,0x99b95a,1.168)
 easyChair(-.124,y,-12.096,2.811,0xd5c0a2,.978)
 patioGarden()
 lamps(x,2.677,zt,1.934,0x364346)
 for(let [u,t,h,k]of [[-4.137,-14.996,1.429,2],[3.393,-14.777,1.218,1]]){
   model('potted_plant_0'+k,u,y,t,h)
   solid(u,t,.481,.482,y,y+.411)
 }
 // Filing shelves lie against the brick return, clear of the foot of the stairs.
 rack(4.399,y,-13.795,3.645,2.594,.522,true,true)
 for(let i=-1;i<=1;i++){
   C(4.065,2.936,-13.847+i,.069,.079,iron,'metal')
   B(4.171,3.006,-13.847+i,.274,.044,.064,brass,'metal')
   S(4.062,2.912,-13.847+i,.087,.048,.084,0xffdfa3,'glow')
 }
 screens.lounge=frame(-2.786,2.403,-11.175,2.089,1.176,pi,5)
 frame(-.998,2.296,-11.174,.819,.597,pi,3)
 model('chinese_cabinet',-4.228,y,-13.493,2.134,pi*.5)
 archiveShelf()
 for(let j=0;j<5;j++)vase(4.447,2.88,-15.427+j*.191,j%2?ink:brass,.184+rand()*.263)
 model('chinese_console_table',-2.755,y,-11.521,.883,pi)
 solid(-2.755,-11.533,1.912,.48,y,1.133)
 model('vintage_video_camera',-3.413,1.149,-11.538,.352,2.377)
 vase(-2.018,1.147,-11.473,blue,.405)
}

function loft(){
 const y=3.89
 // The upstairs footprint uses the existing depth of the front shophouse.
 B(-.905,4.233,-5.832,7.784,.964,.157,0xcfd3bf,'aged')
 B(0,y-.093,-2.94,9.664,.181,5.829,0xb69977,'wood')
 wall(-.927,y,-5.731,7.776,3.567,.149,0xfff8dc,'aged')
 wall(2.999,4.616,-8.394,.159,2.798,5.451,0xecddbb,'aged')
 B(3.929,7.298,-8.526,2.142,.236,5.611,0x8e6354,'tile')
 B(4.893,5.868,-8.477,.226,2.638,5.534,0xc9b694,'aged')
 B(3.952,5.908,-11.118,2.026,2.811,.184,0xc9b694,'aged')
 B(2.965,4.17,-7.884,.133,.961,4.039,0x43716c,'wood')
 B(3.915,6.938,-5.76,1.955,.767,.156,teal,'wood')
 // A paired steel stringer and short guardrail spread the load on the landing.
 const start=-10.184,run=4.404,rise=3.65
 for(let i=0;i<20;i++){
  const bottom=.24+(i+1)*rise/20,t=start+run*(i+.5)/20
  B(3.958,bottom-.027,t,1.58,.063,.257,iron,'metal')
  B(3.958,bottom-.015,t-.116,1.587,.052,.049,0xebbf74,'metal')
  if(i%2===0)C(3.235,bottom+.478,t,.021,.973,iron,'metal')
 }
 for(let x of [3.246,4.61]){
  line([x,.183,start],[x,3.79,-5.724],.057,iron,'metal',true)
  line([x,1.311,start],[x,4.956,-5.777],.043,coffee,'honey')
 }
 solid(3.166,-8.021,.068,4.535,.164,4.726)
 solid(4.769,-8.021,.061,4.532,.163,4.621)
 stairs([3.15,-10.184,4.743,-5.697],'Studio loft',-10.183,-5.784)
 landing('Studio loft',y,[-4.823,-5.812,9.626,5.61])
 label(2.966,2.089,-8.777,.988,.332,'楼 上　↑','#d7efc8','#284b42',-pi/2)
 wall(.831,y,-4.234,.148,3.544,2.912,0x5b736d)
 wall(.831,y,-.656,.148,3.544,.884,0x5b736d)
 B(.831,6.843,-1.957,.148,1.197,1.807,0x5b736d,'wall')
 // Facing windows carry the same order of narrow and wide lights as the facade.
 for(let [x,w] of [[-2.19,3.005],[2.19,2.31]]){
  B(x,5.542,-.251,w,2.143,.054,0xaebecb,'glow')
  for(let j=0;j<=4;j++)B(x-w/2+w*j/4,5.542,-.324,.069,2.279,.091,0x4c5b50,'wood')
  for(let h of [4.416,5.491,6.199,6.632])B(x,h,-.324,w+.157,.087,.112,0x4c5b50,'wood')
  B(x,4.369,-.431,w+.326,.117,.417,0x997e5c,'honey')
  B(x,6.921,-.498,w+.815,.045,.064,brass,'metal')
  for(let i=0;i<2;i++)for(let j=0;j<8;j++){
   let u=x+(-1+2*i)*(w/2+.193-j*.074)
   B(u,5.567,-.535+.048*(j%2),.097,2.683+rand()*.078,.095,j%2?0x82938e:0x697c74,'twill')
  }
 }
 table(2.829,y,-1.032,3.231,.925,0xa5997b,.819)
 model('desk_lamp_arm_01',3.759,4.708,-1.104,.595,pi)
 model('classic_laptop',2.832,4.713,-1.076,.326,pi)
 easyChair(2.536,y,-2.029,.099,0xabbca2,.866)
 for(let i=0;i<7;i++){
  let h=.242+rand()*.112
  B(1.613+i*.071,4.713+h/2,-1.064,.063,h,.228,pick([blue,cream,brass,green,rust]))
 }
 frame(4.728,5.859,-1.635,1.111,.842,-pi/2,5)
 plant(4.244,y,-3.119,1.492,.329)
 model('wooden_bookshelf_worn',1.269,y,-4.33,2.30,pi/2)
 solid(1.269,-4.33,.597,1.868,y,y+2.29)
 rack(-4.48,y,-1.84,2.821,2.651,.477,true,true)
 model('chinese_cabinet',-3.43,y,-5.136,1.876)
 solid(-3.43,-5.136,2.166,.743,y,y+1.81)
 for(let n=0;n<4;n++){
  for(let j=0;j<7;j++){
   let x=1.379,y0=y+.211+n*.444,z=-4.693+j*.118
   B(x,y0+.133,z,.311,.228+(j%3)*.056,.105,pick([ink,green,rust,steel,cream]))
   B(x+.157,y0+.13,z,.021,.039,.086,cream)
  }
 }
 // Metal bunks, blankets and a reading lamp.
 for(let x of [-1.984,-.721])for(let z of [-5.388,-3.131])C(x,y+1.019,z,.037,2.029,blue,'metal')
 solid(-1.355,-4.236,1.289,2.379,y,y+1.983)
 for(let h of [y+.286,y+1.602]){
  B(-1.359,h,-4.253,1.383,.143,2.281,0x34464b,'metal')
  leather(-1.359,h+.159,-4.253,1.268,.196,2.189,0xccd5cf,'twill')
  leather(-1.359,h+.353,-4.945,.934,.186,.45,0xe4d7b9,'twill',.061)
  leather(-1.346,h+.269,-3.856,1.319,.116,1.569,0x366a69,'twill')
  B(-1.344,h+.375,-4.511,1.327,.054,.232,0x5e8685,'twill')
 }
 for(let i=0;i<6;i++)B(-1.721,y+.269+i*.282,-3.053,.579,.037,.084,blue,'metal')
 C(-1.471,y+.899,-3.049,.024,1.795,blue,'metal')
 lamps(-2.591,6.751,-2.632,.652,iron)
 B(-2.426,y+.022,-2.075,2.88,.031,1.811,0x5a6969,'twill')
 frame(-.663,5.455,-.293,.407,.662,pi,9)
 model('vintage_suitcase',-3.76,y,-3.818,.601,.109)
 nearLights.push(light(2.377,5.653,-.976,0xffefc9,14.6,4.729),light(-2.129,5.549,-.889,0xffe7be,16.686,5.113))
}
function darkroom(){
 const y=.256,c=0x2f4242
 // The passage runs from the counter to the light well. Both service rooms
 // share a brick back, a teal face and a continuous transom above the doors.
 wall(-2.614,y,-8.967,4.208,3.453,.177,c,'wall')
 wall(-2.643,y,-11.056,4.333,3.481,.142,sea,'wall')
 wall(-.491,y,-7.409,.157,3.436,3.58,sea)
 wall(-.491,y,-10.744,.157,3.442,.668,sea)
 const t=-9.807
 {
  B(-.49,3.145,t,.166,1.058,1.382,sea,'wall')
  for(let d of [-1,1]){
    const a=t+d*.614
    B(-.498,1.431,a,.218,2.47,.082,coffee,'honey')
    B(-.39,1.431,a,.026,2.469,.023,brass,'metal')
  }
  B(-.488,2.612,t,.22,.089,1.314,coffee,'honey')
  label(-.389,2.873,t,1.019,.273,'洗 手 间','#faeecb','#355650',pi/2)
  B(-.47,.27,t,.243,.023,1.189,brass,'metal')
 }
 // A centre gap in the folded light trap admits a visitor.
 for(let j=0;j<4;j++)for(let s of [-1,1]){
  B(-3.206+s*(.453+j*.047),1.371,-5.845-.063*(j%2),.083,2.217,.113,j%2?0x362331:0x463045,'twill')
 }
 B(-2.538,1.434,-5.518,.121,.221,.092,0x465d5a,'metal')
 B(-2.538,1.438,-5.447,.081,.111,.038,0xb0b6ad,'metal')
 B(-3.206,2.724,-5.506,.379,.151,.114,ink,'metal')
 B(-3.206,2.721,-5.431,.327,.079,.063,0xff3126,'glow')
 washroom()
 B(-2.621,3.687,-8.36,4.437,.191,5.567,ink,'wood')
 B(-2.608,3.481,-7.316,4.293,.091,3.188,0x382d2e,'wall')
 B(-2.618,.265,-7.292,4.277,.016,3.092,0x553834,'wood')
 B(-4.753,1.769,-7.337,.128,3.038,3.173,0x39292c,'wall')
 B(-2.632,1.939,-8.87,4.283,3.318,.038,0x332d2e,'wall')
 for(let i=0;i<3;i++)frame(-4.661,1.185+i*.663,-7.271,.731,.502,pi/2,i+1)
 for(let z of [-6.244,-7.142])B(-1.168,3.127,z,.042,.492,.053,iron,'metal')

 table(-3.087,.271,-8.311,3.197,1.015,0x714032,.872)
 B(-3.069,2.483,-8.651,3.127,.061,.347,coffee,'honey')
 for(let j=0;j<3;j++){
  let x=-3.555+j*.531
  trim(x,1.194,-8.177,.451,.108,.554,[0xc9bb98,0x905647,0x707374][j],'flat')
  B(x,1.249,-8.182,.404,.011,.504,0x211929,'glass')
  if(j===1)continue
  B(x,1.258,-8.159,.251,.009,.372,0xfcd0b2,'flat',0,.112*j)
  for(let n=0;n<3;n++)B(x-.092+n*.019,1.264,-8.160,.004,.001,.297,brass,'flat',0,.112*j)
 }
 for(let i=0;i<10;i++)vase(-4.234+.269*i,2.521,-8.647,i%2?0x633323:0x513d24,.264+rand()*.182)
 for(let i=0;i<4;i++)vase(-1.711-i*.224,1.145,-8.591,0xaf4829,.237+rand()*.216)
 // Enlarger, negative carrier, safelight and timing dial.
 B(-4.175,1.171,-8.146,.559,.046,.668,ink,'metal')
 B(-4.187,1.758,-8.432,.079,1.229,.073,steel,'metal')
 B(-4.182,2.221,-8.270,.115,.09,.363,iron,'metal')
 I('cone',-4.181,2.068,-8.104,.349,.294,.349,ebony,'metal')
 for(let h of [1.83,1.908,2.196])disk(-4.182,h,-8.099,.174,.027,iron,'metal')
 for(let h of [1.629,1.667,1.707,1.749,1.789])disk(-4.180,h,-8.102,.092,.037,ebony,'metal')
 disk(-4.180,1.605,-8.096,.067,.018,0xffb29a,'glow')
 B(-4.204,1.201,-8.112,.217,.009,.31,cream)
 clock(-1.916,1.677,-8.778,.177,10,23)
 for(let i=0;i<3;i++){
  let z=-6.831-i*.661
  B(-1.218,1.77,z,.367,2.836,.077,coffee,'wood')
 }
 rack(-1.132,.268,-7.366,2.742,1.837,.435,true,true)
 for(let [z,h] of [[-8.590,2.232],[-7.133,2.793]]){
  cable([-4.663,h,z],[-1.501,h,z],.133,.006,brass)
  for(let i=0;i<7;i++){
   if(h<2.55&&i===3)continue
   let x=h<2.55?[-4.393,-3.908,-3.468,0,-2.598,-2.212,-1.82][i]:-4.426+i*.416,a=(x+4.663)/3.162,k=h-.133*4*a*(1-a)
   frame(x,k-.156,z,.317,.235,0,(i+1)%7)
   B(x,k-.036,z+.058,.025,.11,.024,pick([rust,brass,blue]),'wood')
  }
 }
 negative()
 disk(-3.130,3.179,-7.294,.242,.221,iron,'metal')
 disk(-3.130,3.019,-7.294,.197,.143,0xff2816,'glow')
 nearLights.push(light(-3.308,2.51,-7.789,0xff170b,21.8,2.194),light(-2.944,2.526,-6.909,0xff3219,7.8,1.71))
 }
let glass,motes
function glazing(){
 // Frosted light well. Two layers of foliage sit behind the wire glass.
 glass=material('lightwell',{transparent:true,color:0xd5fff8,emissive:0xfff7e2,emissiveIntensity:.571,opacity:.078,side:T.DoubleSide,depthWrite:false,roughness:.249})
 B(0,2.483,-15.799,9.694,4.427,.034,0xd4ebe0,'lightwell')
 const back=courtGlass()
 let winter=obj(new T.PlaneGeometry(9.788,4.633),back,0,2.413,-15.931,false)
 winter.name='Studio milk glass';winter.userData.detail=[0,-10,28];glass.userData.back=back
 for(let n of [0,1,3,7,16,18,19,20]){
   let x=-4.692+n*.461,z=-15.903
   line([x,.23,z],[x+.468,1.79,z-.014],.017,0x646342)
   for(let j=0;j<9;j++)leafy(x+Math.sin(j*.73+n)*.451,1.162+j*.391,z,.306,.358,.045,13,[0x77ac39,0x9abd52,0x387744,0x719736,0xedcb45],.117)
 }
 const ivy=climbers('Courtyard • creeper',0,-15,29)
 for(const [x,y,w,d] of [[-3.84,1.16,.54,.242],[-3.277,.867,-.521,.296],[-2.74,1.83,.51,.331],[-1.919,.89,-.564,.189],[-.956,.492,.36,.25],[.049,.837,-.523,.199],[.941,1.728,-.537,.293],[1.383,.957,-.353,.23],[2.931,.794,.31,.23],[3.827,2.208,-.622,.287]]){
  ivy.trail(x,.307,-16.04,-y,w,d,false,.808)
 }
 for(const [x,h,w] of [[-2.662,1.077,.666],[-1.941,1.763,-.479],[-.062,.628,-.411],[.962,1.137,.483],[3.026,1.526,-.532],[3.738,.749,.452]]){
  ivy.trail(x,4.583,-15.948,h,w,.137,false,.737)
 }
 ivy.finish()
 for(let n=-5;n<=5;n++)B(.96*n,2.419,-15.742,.067,4.596,.109,0x32564f,'metal')
 for(let h of [.469,1.434,3.661,4.547])B(0,h,-15.754,9.639,.081,.127,0x406058,'metal')
 for(let u of [-3.848,-.966,1.907,3.862]){
  line([u,3.677,-15.7],[u,4.621,-14.818],.032,sea,'metal',true)
  B(u,2.526,-15.694,.024,2.153,.042,0x8b926a,'metal')
 }
 for(let s of [-1,1]){
  B(s*4.757,2.408,-13.446,.068,4.376,4.767,0x8b9694,'brick')
  B(s*4.681,2.508,-11.071,.178,4.395,.196,ink,'metal')
 }
 // Small airborne fibres are world points with independent positions and sinusoidal advection.
 const geometry=new T.BufferGeometry(),pts=[]
 for(let j=0;j<538;j++)pts.push(-4.55+rand()*8.676,.599+rand()*3.91,-11.374-rand()*4.276)
 geometry.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 const m=new T.ShaderMaterial({uniforms:{seconds:{value:0},power:{value:1}},transparent:true,depthWrite:false,
  vertexShader:`uniform float seconds;varying float v;
   void main(){
    float s=position.y*4.+position.x*27.+seconds*.45;
    vec3 p=position+vec3(.138*sin(s),.162*cos(s*1.55),.158*cos(s));
    vec4 q=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*q;gl_PointSize=clamp(6.5/(-q.z),1.4,5.5);
    v=(.68+.31*sin(s*3.))*(1.-smoothstep(-14.3,-10.84,p.z))*smoothstep(.4,2.,-q.z);
   }`,
  fragmentShader:`uniform float power;varying float v;
   void main(){float k=1.-smoothstep(.042,.496,length(gl_PointCoord-.5));gl_FragColor=vec4(1.,.878,.636,power*.633*v*k);}`})
 motes=new T.Points(geometry,m);motes.name='Dust in the side light';motes.userData.detail=[0,-10,20];scene.add(motes)
}
export function atelier(){
 finishes();welcome();parlour();loft();darkroom();glazing()
 const group=detail('Studio • light well, darkroom and loft',0,-6,38)
 group.children.forEach(o=>{if(o.material===glass)o.castShadow=false})
}
export function sideLight(time,period,value){
 let shine=value??[.982,.937,.31,.046,.61][period]
 glass.emissiveIntensity=shine*.67
 glass.userData.back.color.setRGB(1.521*shine+.041,1.532*shine+.061,1.312*shine+.113)
 studioLight.value=shine;motes.material.uniforms.seconds.value=time;motes.material.uniforms.power.value=shine
}

