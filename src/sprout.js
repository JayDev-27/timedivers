// A terraced tea bar with both street and parlour service.
import {T,v,pi,scene,obj,model,label,practical,B,C,S,line,solid,flush,instance as I} from './engine.js'
import {floor,cable} from './quarter.js'
import {wall,table,stool,iron,disk,lamps,steel,paper,detail,plant} from './props.js'
import {pad} from './salt.js'
import {seat} from './addresses.js'
import {parkBike} from './cycling.js'
import {bench} from './parks.js'
import {newsprint} from './newsprint.js'
import {laundry} from './washline.js'
import {climbers} from './climbers.js'
import {relief} from './signage.js'
import {stream} from './sprigs.js'
const pine=0x1c523f,fern=0x347352,leaf=0x6ca451,lime=0xa0be56,trim=0xe5cba0
const linen=0xfff1cf,base=0xe0c59c,honey=0xc68c53,roast=0x72432d,rim=0x42382d
const tea=[0xcc9146,0x83a259,0xc396ac],r=stream(4917),f=.046
const tile=[0x519167,0x5d9577,0x679d73,0x378b63,0x598a5e,0x69a46e,0x55926e]
function glazed(x,y,z,w,h,mat=pine){
 B(x,y,z,w,h,.041,mat,'metal')
 const m=Math.ceil(w/.178),n=Math.ceil(h/.163)
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){
  B(x-w*.5+(i+.5)*w/m,y-h*.5+(j+.5)*h/n,z-.027,w/m-.009,h/n-.009,.031,tile[Math.floor(r()*tile.length)],'metal')
 }
}
function apartment(flowers){
 B(31,7.168,18.993,11.994,6.674,13.975,0xf2d3a2,'wall')
 for(let y of [4.068,7.19,10.36]){
  B(31,y,11.946,11.988,.122,.35,honey,'stone')
  B(31,y+.064,12.014,12.018,.058,.565,trim,'stone')
 }
 for(let y of [5.56,8.758]){
  for(let [i,x]of [26.664,29.614,32.442,35.26].entries()){
   for(let [z,s]of [[12,-1],[25.99,1]]){
    B(x,y,z,2.094,2.02,.164,roast,'wood')
    B(x,y,z+.089*s,1.954,1.873,.038,0x79939a,'pane')
    for(let j=-1;j<=1;j++)B(x+.484*j,y,z+.131*s,.048,1.858,.103,pine,'wood')
    for(let t of [.576,-.317])B(x,y+t,z+.144*s,1.96,.065,.078,pine,'wood')
    B(x,y-1.043,z+.106*s,2.226,.126,.495,linen,'stone')
   }
   if(y<7&&(i===2||!i)||i===1&&y>7){
    B(x,y-.954,11.58,2.484,.175,1.033,0xf1d7b6,'stone')
    for(let w of [-1,1]){
     B(x+w*1.217,y-.518,11.505,.05,.947,.044,pine,'metal')
     B(x+w*1.217,y-.066,11.505,.055,.059,.841,pine,'metal')
    }
    for(let j=-7;j<=7;j++)B(x+j*.169,y-.473,11.111,.021,.879,.023,pine,'metal')
    for(let a of [-.847,-.651,-.127,-.072])B(x,y+a,11.122,2.451,.029,.058,pine,'metal')
    B(x+.35,y-.187,10.958,1.112,.225,.256,roast,'wood')
    flowers.crown(x+.35,y-.048,10.915,1,.154,43,.345,true)
    flowers.trail(x+.738,y-.076,10.824,.834,.165,.18,true)
   }
  }
  model('exterior_aircon_unit',31.016,y-.713,11.631,.539,pi)
 }
 for(let x of [25.153,36.866]){
  C(x,6.67,11.781,.063,7.63,0x657063,'metal')
  for(let j=0;j<5;j++)C(x,4.425+j*1.32,11.781,.076,.114,pine,'metal')
 }
 for(let z of [14.832,18.98,23.177])for(let y of [5.57,8.708]){
  B(24.922,y,z,.151,1.982,2.374,pine,'metal')
  B(24.842,y,z,.026,1.786,2.159,0x9faba0,'bay')
  B(24.862,y-.993,z,.393,.121,2.533,trim,'stone')
 }
 const laundryLine=laundry(279)
 cable([25.153,9.18,11.724],[31.754,9.337,11.424],.217,.012,rim)
 for(let j=0;j<6;j++){
  let x=26.002+j*.924,t=(x-25.153)/6.601
  laundryLine.clothPanel(x,9.177+t*.157-.864*t*(1-t),11.707-.293*t,.654,.69+r()*.389,pi+.04,j%2?'shirt':'towel')
 }
 laundryLine.finish('Sprout • clothes above the sign',29,13)
 B(31,10.572,18.94,12.069,.322,14.18,0x725443,'tile')
 for(let j=0;j<5;j++)B(31,10.496+.033*j,11.844-.066*j,12.019,.106,.213,roast,'tile')
 for(let x of [26.681,34.774]){
  C(x,11.253,21.14,.871,1.467,steel,'metal')
  for(let i=0;i<7;i++)C(x,10.644+i*.216,21.14,.879,.059,iron,'metal')
  C(x,12.035,21.14,.192,.126,iron,'metal')
 }
}
function front(){
 pad(31,f,18.942,11.977,13.933,0xffddb5,'floorTile',1.019)
 B(31,3.782,18.95,12,.468,13.976,trim,'bone')
 wall(31,-.73,25.79,12,4.573,.281,0xf0d6a9)
 for(let u of [25.155,36.85])wall(u,-.73,18.988,.284,4.564,13.92,trim)
 // The opening on the west side of the counter is the through door.
 for(let [x,w] of [[25.734,1.462],[29.73,.342],[31.981,.336],[36.116,1.722]]){
  wall(x,f,12.157,w,3.671,.337,fern)
  glazed(x,1.837,11.97,w,3.601)
  B(x,.158,11.924,w,.209,.097,roast,'stone')
 }
 wall(28.001,f,12.441,3.176,.938,.809,pine)
 glazed(28.001,.56,12.003,3.168,.883)
 B(28.062,1.022,12.401,3.458,.115,1.122,honey,'honey')
 B(28.072,.962,11.84,3.429,.048,.088,trim,'honey')
 for(let x of [26.542,29.531,30.006,31.706,32.182,33.695,35.174]){
  B(x,1.785,12.264,.079,3.477,.116,roast,'wood')
 }
 B(30.854,.063,12.067,1.918,.136,.393,honey,'wood')
 B(30.854,.071,11.934,1.872,.041,.466,roast,'wood')
 // Folding door is shown pushed in, leaving the doorway fully navigable.
 B(31.591,1.449,12.793,.094,2.742,1.074,roast,'wood')
 B(31.54,1.739,12.79,.028,1.93,.906,fern,'pane')
 for(let v of [.738,2.719])B(31.494,v,12.78,.063,.066,.971,trim,'metal')
 C(31.48,1.243,13.175,.024,.472,0xf6c587,'metal')
 B(33.696,1.648,12.232,3.013,2.604,.024,0xcbe8e3,'clear')
 for(let h of [.329,.984,2.393,2.728,3.165])B(33.689,h,12.246,3.124,.081,.103,roast,'wood')
 wall(33.714,f,12.249,3.091,.278,.161,pine)
 solid(33.714,12.248,3.092,.128,f,3.372)
 B(30.974,2.675,12.247,9.035,.123,.176,roast,'wood')
 B(30.984,3.132,12.235,9.093,.771,.138,pine,'pane')
 for(let x=26.64;x<35.2;x+=.493)B(x,3.145,12.104,.052,.789,.082,honey,'wood')
 // Vertical wood cladding and projecting lettering inspired by the market study.
 B(30.91,3.629,11.62,10.694,1.139,.683,rim,'wood')
 for(let j=0;j<71;j++)B(25.759+.147*j,3.642,11.265,.14,1.048,.11,r()>.44?0xffdf99:0xffdb99,'flat')
 for(let t of [3.086,4.206]){
  B(30.918,t,11.32,10.752,.066,.406,honey,'wood')
  B(30.918,t-.027,11.118,10.756,.021,.027,linen,'glow')
 }
 relief(33.049,3.627,11.128,4.91,.662,.206,'SPROUT',0x96ca49,pi,18,.847)
 relief(28.275,3.631,11.137,3.978,.739,.184,'青芽茶饮',0x96bf3d,pi,86,.84)
 for(let i=0;i<26;i++){
  const u=26.184+i*.369
  const c=i%2?linen:0xecd9b7
  B(u,2.853,11.138,.368,.046,1.852,c,'twill',-.251)
  B(u,2.537,10.256,.366,.188,.041,c,'twill')
  disk(u,2.455,10.256,.179,.048,c,'twill',pi/2)
 }
 for(let [e,t] of [[2.656,10.242],[2.501,10.311],[3.016,11.801]])B(30.792,e,t,9.62,.035,.046,forest,'metal')
 for(let x of [26.14,29.575,32.01,35.5]){
  line([x,2.042,12.044],[x,2.594,10.286],.019,pine,'metal')
  line([x,2.189,11.857],[x,2.987,11.933],.023,rim,'metal')
  practical(x,2.672,11.472,0xffc476,12.356,4.89,.72,.196)
 }
}
const forest=0x244730

function sip(x,y,z,j,cap=false){
 const c=tea[j%3]
 I('cone',x,y+.082,z,.092,.162,.092,c,'flat',pi)
 disk(x,y+.179,z,.049,.021,linen)
 disk(x,y+.148,z,.047,.015,linen)
 disk(x,y+.026,z,.04,.049,roast)
 for(let i=0;i<8;i++)S(x+.036*Math.cos(i*pi/4),y+.049,z+.036*Math.sin(i*pi/4),.018,.017,.018,rim)
 if(!cap)line([x,y+.167,z],[x+.039,y+.268,z],.006,pine)
}
function priceBoard(x,y,z,w,h,angle){
 const can=document.createElement('canvas');can.width=960;can.height=1320
 const c=can.getContext('2d')
 c.fillStyle='#fff2d6';c.fillRect(0,0,960,1320)
 c.strokeStyle='#226045';c.lineWidth=6;c.strokeRect(19,19,922,1282)
 function type(x,y,t,s,ink='#205238',font='serif',weight='bold'){
  c.fillStyle=ink;c.font=weight+' '+s+'px '+font;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y)
 }
 type(480,133,'青 芽 茶 饮',101)
 type(480,232,'S P R O U T    /    E S T .    2 0 0 2',32,'#88502f','Arial')
 for(let i=0;i<3;i++){
  const u=215+i*264,v=500+Math.abs(i-1)*33
  c.save();c.translate(u,v);c.rotate((i-1)*.169)
  c.fillStyle='#345d46';c.fillRect(-35,-169,15,96)
  c.fillStyle=['#d4914d','#9bac71','#c599be'][i]
  c.beginPath();c.moveTo(-81,-93);c.lineTo(81,-93);c.lineTo(67,112);c.lineTo(-67,112);c.closePath();c.fill()
  c.fillStyle='#e9ce98';c.fillRect(-87,-101,174,17)
  c.fillStyle='#472a29'
  for(let j=0;j<18;j++){
   c.beginPath();c.arc(-57+j%7*18+(j%2)*4,98-Math.floor(j/7)*14,8,0,2*pi);c.fill()
  }
  type(0,6,'芽',59,'#23543e')
  c.restore()
 }
 type(480,725,'现  点   ·   现  做',36)
 for(let [i,[n,a,p]] of [['黑糖珍珠','BROWN SUGAR PEARLS','12'],['栀子茉莉','GARDENIA JASMINE','14'],['香芋云朵','TARO CLOUD','16']].entries()){
  const h=840+i*126
  c.fillStyle='#dfc99d';c.fillRect(80,h+47,800,2)
  type(194,h,n,49);type(520,h+2,a,21,'#5e8261','Arial')
  type(811,h,'¥ '+p,42,'#ab592f','Arial')
 }
 type(480,1232,'08.00    —    21.30     /     SALT STREET',33,'#7a482d','Arial')
 const map=new T.CanvasTexture(can);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const o=obj(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.583,emissive:0xffead5,emissiveMap:map,emissiveIntensity:.134}),x,y,z,false)
 o.userData.detail=[x,z,44];o.rotation.y=angle;o.name='Sprout • daily board'
}
function street(flowers){
 bench(33.844,0,11.548,pi,2.045)
 plant(32.597,.004,11.504,1.169,.253,roast)
 plant(35.114,.002,11.372,.962,.219,0xce8d47)
 // A-frame menu, two small walk-up tables and a projecting tea leaf sign.
 for(let u of [35.711,36.636])for(let s of [-1,1])B(u,.758,11.231+s*.193,.057,1.584,.062,honey,'honey',-s*.24)
 B(36.169,.944,11.074,1.034,1.372,.07,roast,'honey')
 solid(36.178,11.168,1.086,.67,0,1.583)
 priceBoard(36.169,.949,11.03,.949,1.296,pi)
 for(let [x,w]of [[25.737,1.104],[28.47,1.579]]){
  table(x,0,11.352,w,.627,honey,.739)
  sip(x+.169,.739,11.412,x<27?0:2)
  paper(x-.189,.743,11.264,.156)
  stool(x-.398,0,10.739,honey);seat(x-.398,0,10.739,0,.56,.434)
 }
 for(let t of [1.465,3.81])B(25.421,t,11.312,.061,.071,1.479,roast,'metal')
 for(let s of [-1,1]){
  disk(25.427+s*.099,2.917,10.748,.576,.062,linen,'flat',0,0,pi/2)
  disk(25.427+s*.134,2.917,10.748,.54,.023,pine,'flat',0,0,pi/2)
  label(25.427+s*.148,2.932,10.748,.687,.632,'芽','#e3edb4','#204a38',s*pi/2,'S P R O U T')
 }
 C(25.427,3.556,10.748,.028,.467,rim,'metal')
 C(25.427,1.856,10.748,.028,.711,rim,'metal')
 B(25.425,2.914,10.751,.217,1.086,.069,pine,'metal')
 label(25.731,1.221,11.901,.694,.311,'盐街 38 号','#edf8ea','#236457',pi)
 for(let [x,z]of [[26.873,11.234],[36.615,11.916]]){
  model('planter_pot_clay',x,.001,z,.381)
  solid(x,z,.358,.361,-.06,.442)
  flowers.crown(x,.381,z,.342,.362,27,.448,true)
 }
 parkBike(23.645,floor(23.645,11.234),11.234,0xf4b453,pi-.196,true)
}
function counter(){
 // The inset service island has an outside and an inside pickup counter.
 wall(27.411,f,15.848,4.224,.903,.737,pine)
 B(27.386,1.016,15.875,4.482,.134,.914,trim,'stone')
 for(let i=0;i<23;i++)B(25.406+i*.182,.552,16.238,.168,.817,.035,i%3?fern:pine,'wood')
 wall(29.36,f,13.884,.352,.926,1.148,fern)
 B(29.384,.967,13.784,.466,.094,1.424,honey,'stone')
 model('CashRegister_01',27.032,1.074,12.365,.402,0)
 for(let [x,z]of [[28.931,12.061],[28.445,16.022],[33.17,13.075]]){
  let h=x>32?.802:1.09
  for(let k=0;k<3;k++)sip(x+k*.129,h,z+.052*Math.sin(k*2.4),k,k===1)
 }
 for(let j=0;j<3;j++){
  let x=26.285+j*.535
  // Brass spigots on the insulated tea urns.
  disk(x,1.407,15.907,.19,.586,j===1?pine:steel,'metal')
  for(let a of [1.153,1.67])disk(x,a,15.907,.206,.057,rim,'metal')
  disk(x,1.74,15.907,.068,.065,rim,'metal')
  C(x,1.317,16.126,.02,.131,steel,'metal',pi/2)
  B(x,1.365,16.149,.089,.016,.054,roast,'metal')
  C(x,1.284,16.191,.018,.057,rim,'metal')
 }
 for(let j=0;j<8;j++){
  let z=12.752+j*.368
  disk(25.724,1.184,z,.103,.318,tea[j%3])
  disk(25.724,1.277,z,.107,.092,linen)
  disk(25.724,1.355,z,.115,.063,pine,'metal')
 }
 B(25.682,.616,14.115,.681,.928,3.963,honey,'honey')
 solid(25.682,14.115,.681,3.963,f,1.3)
 for(let j=0;j<8;j++){
  let z=13.023+j*.275
  C(25.64,2.584,z,.097,.237,j%2?roast:pine,'metal')
  C(25.64,2.73,z,.101,.047,trim,'metal')
 }
 B(25.583,2.43,14.137,.644,.069,3.166,honey,'wood')
 B(27.851,2.669,15.796,3.764,.685,.105,pine,'metal')
 label(27.851,2.666,15.733,3.695,.637,'现 点  ·  现 做','#efefbc','#2d5e43',pi,'STEEPED TO ORDER   /   PICK UP HERE')
 label(27.851,2.666,15.856,3.686,.64,'青芽茶饮','#efefbc','#2d5e43',0,'M I L K    T E A    /    S A L T    S T R E E T')
 for(let x of [26.217,29.455])C(x,3.243,15.815,.012,.621,rim,'metal')
 priceBoard(25.328,1.858,17.884,1.181,1.625,pi/2)
 for(let x of [27.45,28.022,28.594]){
  for(let j=0;j<8;j++)I('cone',x,1.154+j*.028,12.619,.107,.127,.107,j%3?linen:leaf,'flat',pi)
 }
}
function parlour(flowers){
 B(33.738,.762,12.842,3.18,.089,.721,honey,'honey')
 solid(33.738,12.842,3.18,.721,f,.779)
 for(let i=0;i<3;i++){
  const x=32.671+i*1.065,z=13.626
  model('bar_chair_round_01',x,f,z,.87,pi)
  solid(x,z,.352,.376,f,.773);seat(x,f,z,pi,.591,.656)
  lamps(x,2.256,12.885,1.329,fern)
 }
 const prints=newsprint()
 for(let [u,col]of [[25.304,1],[36.688,-1]]){
  const sign=pi*.5*col
  B(u,1.257,20.916,.039,2.379,9.482,0xeee4c0,'bone')
  for(let h of [.192,1.138])B(u+col*.083,h,20.793,.164,.125,9.316,honey,'honey')
  for(let j=0;j<3;j++){
   const x=u+.585*col,z=18.839+j*2.489
   bench(x,f,z,sign,1.956)
   table(x+.788*col,f,z,.843,1.24,honey)
   for(let a of [-1,1]){
    const t=z+a*.394
    stool(x+1.584*col,f,t,0x598864)
    seat(x+1.584*col,f,t,-sign,.594,.432)
   }
   paper(x+.816*col,f+.75,z+.308,r())
   sip(x+.561*col,f+.75,z-.127,j)
   plant(x+.785*col,f+.75,z-.416,.319,.088,0xc97a4b)
   const t=z+.637*col
   B(u+.073*col,2.021,t,.076,1.076,1.465,roast,'honey')
   B(u+.117*col,2.021,t,.019,.982,1.384,linen)
   prints.print(u+.129*col,2.021,t,1.267,.819,sign,16+j+3*(col>0))
   lamps(x+.774*col,2.097,z,1.483,j%2?leaf:fern)
   practical(x+.778*col,2.023,z,0xffc779,12.457,4.158,.917,.298)
  }
 }
 for(let i=0;i<3;i++){
  let z=17.307+i*2.936
  B(31,3.475,z,11.596,.142,.18,roast,'wood')
  disk(31,3.385,z,.313,.051,linen,'glow')
  practical(31,3.417,z,0xffe8bf,17.53,6.486,.78,.47)
 }
 // A narrow living shelf beneath the luminous green glass at the back.
 B(31,1.866,25.548,7.744,2.53,.13,pine,'wood')
 B(31,1.91,25.473,7.506,2.31,.024,0x8aaa93,'pane')
 for(let i=-5;i<=5;i++)B(31+i*.694,1.914,25.442,.042,2.334,.157,honey,'honey')
 for(let y of [.843,1.494,2.716])B(31,y,25.306,7.727,.082,.406,honey,'wood')
 for(let i=0;i<9;i++){
  const x=27.762+i*.803
  I('bowl',x,1.006,25.213,.311,.256,.311,i%2?roast:linen,'stone')
  flowers.crown(x,1.118,25.176,.262,.27,15,.279,i%2)
 }
 prints.finish('At Sprout • photographs of regulars’ favourite places',31,19,34)
 model('potted_plant_01',36.286,f,13.231,1.746)
 model('potted_plant_02',35.914,f,25.134,1.885)
}
export function sprout(){
 const flowers=climbers('Sprout • planter boxes',31,16,54)
 apartment(flowers);front()
 flush('Sprout Milk Tea • terrace and tiled frontage')
 street(flowers);counter();parlour(flowers);dryingTable(flowers)
 flowers.finish()
 detail('Sprout • street tables, service island and dining room',31,17,53)
}

// Leaves at different stages of drying, in bamboo trays beneath a living canopy.
function dryingTable(flowers){
 table(31,f,21.256,1.483,4.292,honey,.829)
 B(31,.407,21.252,1.322,.482,3.968,roast,'wood')
 for(let z of [19.894,22.631])for(let s of [-1,1]){
  const x=31+.681*s
  C(x,2.057,z,.028,2.749,forest,'metal')
  C(x,.937,z,.057,.146,forest,'metal')
  C(x,2.88,z,.059,.391,forest,'metal')
 }
 for(let x of [30.329,31.671])B(x,2.937,21.271,.111,.087,3.671,roast,'wood')
 for(let j=0;j<8;j++)B(31,2.981,19.532+j*.492,1.77,.083,.097,honey,'honey')
 for(let [j,z]of [19.929,21.274,22.665].entries()){
  lamps(31,2.373,z,.557,roast)
  for(let s of [-1,1]){
   let x=31+.668*s
   B(x,3.077,z,.244,.235,.718,roast,'wood')
   flowers.crown(x,3.178,z,.231,.609,18,.294,true)
   flowers.trail(x+.097*s,3.248,z,.798+r()*.547,s*.122,-.084,false,.71)
  }
  disk(31,.911,z,.508,.041,base,'honey')
  for(let i=0;i<5;i++){
   I('rim',31,.939+i*.021,z,1.049,.998,1.049,honey,'wood',pi/2)
  }
  disk(31,.961,z,.476,.039,j===0?0x6d7336:j===1?0xa27639:0x5f3424,'bark')
  for(let k=0;k<93;k++){
   const a=k*2.4,rad=Math.sqrt(r())*.441
   S(31+Math.cos(a)*rad,.979+r()*.025,z+Math.sin(a)*rad,.037,.024,.097,
    [j===0?0x408044:j===1?0xe68f26:0x753a2e,j===0?0xa3ba43:j===1?0xffdaa4:0xb06d42][k%2],'flat',.28,a,.11)
  }
  B(31.603,1.01,z,.107,.287,.436,pine,'metal')
  label(31.66,1.01,z,.423,.233,['茉莉','桂花','乌龙'][j],'#f6dfad','#2e5239',pi/2,['JASMINE','OSMANTHUS','OOLONG'][j])
 }
 // Bottles and brewing instructions beside the window.
 B(36.602,1.998,15.881,.163,1.978,2.834,pine,'wood')
 for(let i=0;i<3;i++){
  const h=1.179+i*.644
  B(36.407,h,15.881,.511,.068,2.99,honey,'honey')
  for(let j=0;j<9;j++){
   const z=14.675+.292*j,height=.271+.154*r(),x=36.362+.139*r()
   C(x,h+.034+height*.5,z,.11,height,(i+j)%3?leaf:pine,'metal')
   C(x,h+.031+height,z,.113,.051,honey,'metal')
   C(x,h+.051+height*.435,z,.111,.124,linen,'flat')
   B(x-.115,h+.098+height*.334,z,.014,.077,.073,redStamp,'flat')
  }
 }
 solid(36.434,15.834,.44,2.889,f,2.541)
 model('chinese_console_table',36.282,f,15.839,.86,pi/2)
}
const redStamp=0x91432e
