import {screens} from './addresses.js'
import {T,scene,rand,pick,pi,model,texture,instance as I,B,C,S,solid,line,flush,obj,light,label,v} from './engine.js'
import {height,ramp,ink,teal,blue,green,antique,coffee,fen,cable,frame} from './quarter.js'
import {iron,steel,porcelain,ebony,rust,cream,disk,hoop,wall,table,stool,lamps,clock,bike,plant,lunch,postbox,vase,paper,detail} from './props.js'
import {pad} from './salt.js'
import {tree,greens,leafy} from './lane.js'
import {threshold,shell,sign,railing,rack,deskPC,trackLights,sofaBench,machine,gable} from './building.js'
import {lift,stairs} from './portals.js'
const pale=0xffe8c5,sienna=0xb65a3c,ceramic=0x437971,brass=0xdca764,velvet=0x8a262d
function archive(){
 let y=-2.968
 shell(-116,138,48,26,y,7.77,-1,0,6.3,0xb58674,0x384d48,'brick',false,'deck')
 for(let x of [-128,-104])gable(x,y+7.883,151,24,26,0x6f827f,'iron',3.125)
 for(let i=0;i<11;i++){
  let x=-138.41+4.471*i
  if(i!==5){
   B(x,y+4.533,137.83,3.06,4.047,.171,0x66848d,'bay',0,pi)
   for(let j=0;j<7;j++)B(x,y+2.521+j*.661,137.694,3.05,.052,.09,iron,'metal')
   for(let s of [-1,1])B(x+s*.478,y+4.532,137.678,.044,4.041,.087,iron,'metal')
   B(x,y+2.45,137.599,3.468,.235,.497,pale,'stone')
  }
  if(i<4||i>5)B(x+2.226,y+3.991,137.835,.665,7.938,.645,0xa06346,'brick')
 }
 B(-116,y+3.253,136.986,9.331,.27,2.472,0x566764,'iron',-.148)
 sign(-116,y+4.505,137.566,7.014,1.513,'机 房 档 案 馆','#2f503d','#ffe3ac',-1,'ENGINE HALL   •   FILM ARCHIVE')
 for(let a of [-1,1])C(-116+a*3.789,y+1.581,136,.069,3.299,iron,'metal')
 for(let x of [-132,-124,-108,-100])for(let z of [144,152,160])wall(x,y,z,.328,7.82,.327,0x5b726a,'metal')
 for(let z of [143.972,152.006,160.024])B(-116,y+6.888,z,47.26,.632,.329,0x36615b,'metal')
 flush('Engine Hall')
 for(let k=0;k<4;k++)for(let j=0;j<3;j++){
  let x=-135.679+k*13.24,z=148.776+j*5.553
  for(let s of [-1,1])B(x+3.791*s,y+1.805,z,.139,3.61,.782,iron,'metal')
  for(let i=0;i<6;i++){
   B(x,y+.157+i*.606,z,7.587,.061,.784,0x9a5432,'wood')
   for(let l=0;l<12;l++){
    let dx=x-3.417+.611*l,h=y+.487+i*.606
    // Archive cans seen edge-on, with gapped bays for circulation.
    if(rand()>.154){
     B(dx,h-.087,z,.564,.36,.626,pick([0xbd9a6a,0x90987a,0x506966,0xbb825b]),'metal')
     B(dx,h-.083,z-.325,.34,.127,.026,cream)
    }
   }
  }
  solid(x,z,7.664,.746,y,y+3.66)
 }
 for(let x of [-118.561,-113.681]){
  table(x,y,143.628,3.234,1.482,0x786552,.861)
  B(x,y+.921,143.367,1.986,.133,.828,0xfff4d5,'glow')
  lamps(x,y+2.481,143.511,4.117,0x417270)
  for(let i=0;i<2;i++){
   disk(x-.409+i*.813,y+1.021,143.42,.29,.084,0x526765,'metal')
   disk(x-.409+i*.813,y+1.067,143.42,.11,.014,brass,'metal')
  }
  stool(x+.724,y,142.353)
 }
 for(let j=0;j<6;j++)lamps(-136+j*8,y+4.482,153.517,2.241,iron)
 B(-118.631,y+1.076,143.119,1.451,.01,.124,0x663427)
 for(let i=0;i<18;i++)for(let s of [-1,1])B(-119.31+.079*i,y+1.083,143.119+s*.046,.033,.012,.017,porcelain)
 B(-113.29,y+1.167,143.106,.229,.331,.311,iron,'metal')
 line([-113.291,y+1.335,143.109],[-113.225,y+1.568,142.691],.034,iron,'metal')
 model('filmstrip_projector_8mm',-112.644,y+.861,144.096,.597,pi)
 model('vintage_video_camera',-119.699,y+.862,144.107,.561,-pi*.7)
 model('wooden_crate_01',-124.34,y,142.051,.716,.061)
 sign(-116,y+2.918,144.889,3.931,.591,'19:10　19:24　19:38','#202b30','#ebe2c6',-1)
 for(let t of [-1,1])C(-116+t*1.86,y+4.687,144.884,.041,3.63,steel,'metal')
 detail('Engine Hall • film tables',-116,149,55)
}
function cinema(){
 let y=-2.948
 shell(-26,138,42,30,y,10.346,-1,2.018,5.296,0xe2c193,0x874137,'aged',true,'floorTile')
 // Stepped, illuminated street crown with two recessed ticket bays.
 for(let k=0;k<3;k++){
  B(-24,y+8.01,137.53-k*.196,12.26-k*2.691,5.767+k*2.087,.48,0xefddbb,'wall')
  for(let s of [-1,1])B(-24+s*(5.44-k*1.214),y+8.744,137.211-k*.26,.174,4.033+2.057*k,.173,brass,'metal')
 }
 for(let s of [-1,1]){
   let x=-24+s*12.327
   for(let j=0;j<4;j++){
     B(x-4.266+2.713*j,y+7.365,137.858,1.918,3.939,.177,0x64585a,'bay',0,pi)
     B(x-4.266+2.713*j,y+5.366,137.603,2.216,.193,.55,pale,'stone')
   }
   for(let j=0;j<2;j++){
    let u=-24+s*(5.014+4.197*j)
    wall(u,y,137.542,3.414,1.005,.885,velvet,'wood')
    B(u,y+1.924,137.231,3.279,1.746,.056,0x5b775e,'clear')
    for(let t of [-1,1])C(u+t*1.659,y+1.691,137.234,.085,3.127,brass,'metal')
    sign(u,y+2.987,137.209,3.224,.419,j?'今日场次':'售 票 处','#8b302a','#fff2bd',-1)
   }
 }
 B(-24,y+3.954,136.296,25.973,1.236,4.393,0x983934,'wood')
 sign(-24,y+3.976,134.026,20.92,.858,'一 场 未 完 的 电 影     ·     21:00','#ffdf9b','#662f2c',-1)
 for(let k=0;k<4;k++){
  sign(-24,y+11.533-k*1.831,136.772,1.711,1.664,'潮声影院'[k],'#993126','#ffeab9',-1)
 }
 for(let i=0;i<67;i++){
  let u=-36.431+i*.376
  S(u,y+3.265,134.025,.115,.116,.115,0xffeb98,'glow')
  S(u,y+4.542,134.025,.113,.11,.113,0xffcc6c,'glow')
 }
 for(let x of [-39.68,-9.17]){B(x,y+10.613,152.913,13.446,.535,30.481,0xb85c42,'tile')}
 B(-29.571,y+4.54,142.636,34.56,.324,9.411,0x694341,'wall')
 // Projection loft on the north side. East flight rises into a gallery overlooking the screen.
 B(-24,y+4.647,145.312,23.777,.249,5.74,0x764440,'wood')
 solid(-24,145.312,23.777,5.74,y+4.518,y+4.785)
 for(let u of [-46.14,-6]){
  for(let j=0;j<13;j++)C(u,y+4.448,149.15+j*1.434,.545,8.864,velvet,'wall')
 }
 B(-26,y+4.49,167.531,40.837,9.581,.62,0x352b32)
 B(-26,y+4.89,167.167,20.914,8.894,.17,ebony)
 const projection=new T.MeshBasicMaterial({map:texture('references/10_field_photographs/water_market_transit/B000_shapowei.jpg'),color:0xffdab2})
 const screen=obj(new T.PlaneGeometry(19.136,8.477),projection,-26,y+4.857,167.073,false)
 screen.rotation.y=pi;screens.cinema=screen
 for(let step=0;step<6;step++){
  const zz=146.963+.361*step
  pad(-26,y+.181*(step+1),zz,29.654,.364,0x844954,'wall',.19*(step+1))
  for(let x of [-40.54,-31,-21,-11.425])B(x,y+.185*(step+1),zz-.15,.247,.013,.043,0xffbe61,'glow')
 }
 for(let i=0;i<8;i++){
  let z=149.797+i*1.687,h=y+1.173-i*.143
  pad(-26,h,z,29.621,1.694,0x774458,'wall',1.365)
  for(let j=0;j<3;j++){
   let x=-36+j*10
   sofaBench(x,h,z,8.574,1,i%2===1?0x863531:0x952b37)
   for(let k=0;k<12;k++)B(x-3.891+k*.708,h+.541,z,.063,.14,.564,0x573535,'wood')
  }
 }
 for(let i=0;i<8;i++){
  let z=149.797+i*1.687
  for(let x of [-40.753,-31,-21,-11.311])B(x,y+1.182-i*.143,z,.059,.017,1.182,0xffcb61,'glow')
 }
 flush('Tide Cinema')
 for(let t of [-1,1])railing(-24+t*10.307,147.716,-24+t*2.864,147.716,y+4.78,1.28,brass)
 for(let t of [-1,1])wall(-24+t*1.839,y+4.778,147.792,2.157,2.324,.126,0x6b4634,'wood')
 B(-24,y+6.619,147.704,1.62,.889,.09,0x728389,'clear')
 B(-24,y+5.51,147.713,1.619,1.455,.089,0x452b25)
 B(-24,y+7.166,147.711,2.083,.277,.088,0x533527)
 table(-24,y+4.778,146.64,3.87,1.03,coffee,.847)
 model('filmstrip_projector_8mm',-24.263,y+5.631,146.684,.866,pi)
 model('vintage_video_camera',-22.67,y+5.631,146.78,.479,1.234)
 for(let j=0;j<2;j++){disk(-25.299,y+5.689+.121*j,146.372,.234,.111,steel,'metal')}
 table(-27.48,y+4.777,146.29,1.366,.99,0x426f6b,.815)
 for(let s of [-1,1])for(let t of [-1,1])I('tire',-27.48+s*.577,y+4.879,146.287+t*.461,.193,.196,.196,iron)
 for(let h=0;h<4;h++)disk(-27.517,y+5.648+.142*h,146.442,.292,.123,0x89665b,'metal')
 sign(-27.499,y+5.337,145.771,1.209,.31,'废 片','#65312f','#ffeece',-1)
 B(-32.497,y+2.628,143.835,1.316,.634,.156,0x243839)
 sign(-32.497,y+2.61,143.741,1.282,.515,'放映室 ↑','#28574b','#ffeece',-1)
 lift(-32.5,144.9,[{y,name:'Cinema lobby',sign:'01　大厅'},{y:y+4.778,name:'Projection booth',rect:[-35.61,142.663,23.67,4.957],sign:'02　放映室'}],-1)
 for(let i=0;i<18;i++)pad(-10.96,y+(i+1)*4.778/18,139.223+i*.431,2.337,.435,0x986c53,'wood',(i+1)*4.778/18)
 pad(-11.023,y+4.778,147.201,2.849,.913,0x785836,'wood',4.778)
 stairs([-12.329,138.952,-9.72,147.654],'Projection booth',138.97,147.165)
 solid(-9.727,143.516,.157,8.441)
 solid(-12.223,142.387,.176,6.738)
 
 line([-9.851,y+1.199,139.144],[-9.851,y+5.328,146.916],.044,brass,'metal')
 for(let i=0;i<9;i++)C(-9.851,y+.762+i*.485,139.414+i*.862,.031,1.025,brass,'metal')
 for(let x of [-39,-35,-14.6])sofaBench(x,y,143.78,3.04,-1,0x3d5a59)
 trackLights(-24,y+4.161,141,38,6,6,2)
 machine(-42.273,y,141,velvet);machine(-43.394,y,141,ceramic)
 detail('Tide Cinema • booth',-24,147,69)
}
function tea(){
 const y=-2.96
 shell(42,138,14,13,y,3.731,-1,2.03,2.04,0xf2d9af,0x386a5c,'wall',true,'squares')
 B(42,y+5.531,144.5,14,3.505,13.03,0xe8bc8d,'aged')
 for(let i=0;i<4;i++){
  let x=36.545+i*3.581
  B(x,y+5.59,137.95,2.428,1.914,.174,0x345956,'bay')
  B(x,y+4.587,137.89,2.882,.091,.474,pale,'stone')
  B(x,y+6.639,137.691,2.945,.109,.973,ceramic,'iron',-.18)
 }
 B(42,y+7.406,144.451,14.486,.312,13.861,0xb47942,'shingle')
 sign(42,y+3.439,137.729,9.941,.883,'苇　茶　铺','#234d43','#f5d8a2',-1,'REED TEA    /    LEAF AND PEEL')
 B(42,y+2.86,137.158,14.321,.086,1.938,0xda9a63,'wall',-.181)
 wall(39.631,y,137.747,5.944,1.08,.536,ceramic,'wood')
 B(39.638,y+1.093,137.53,6.069,.104,.796,antique,'wood')
 for(let j=0;j<5;j++){
  let xx=j===4?40.908:37.822+.899*j
  I('bowl',xx,y+1.247,137.443,.177,.216,.177,porcelain)
  disk(xx,y+1.247,137.443,.088,.082,0xaa8049)
  disk(xx,y+1.361,137.443,.092,.026,ceramic)
  C(xx,y+1.452,137.443,.009,.184,cream,'flat',-.198)
 }
 label(39.628,y+1.247,137.349,.118,.076,'38','#1d4739','#e8c897',pi)
 B(41.84,y+1.957,137.85,1.229,1.476,.038,0x719387,'pane',0,pi)
 flush('Reed Tea')
 for(let j=0;j<4;j++)lamps(37.26+j*3.141,y+2.429,137.113,.468,green)
 for(let u of [38.282,42.217,46.385])for(let z of [143.009,147.664]){
  table(u,y,z,2.267,1.309,antique);for(let s of [-1,1])stool(u,y,z+s*1.136)
  vase(u-.527,y+.748,z,ceramic,.24);paper(u+.339,y+.756,z,.183);lamps(u,y+2.576,z,1.215,0xa95835)
 }
 rack(35.84,y,145.31,6.745,2.324,.767,false,true)
 plant(35.632,y,137.292,1.163,.347);model('standing_chalkboard_01',45.764,y,137.221,1.127,pi+.201)
 detail('Reed Tea • tables',42,143,54)
}
function seaWalk(){
 for(let x=-60;x<=60;x+=12){
  pad(x,-3.028,177.789,12,12.785,0xbaa894,'deck')
  if(!x)continue
  C(x,-1.161,180.551,.082,3.83,iron,'metal')
  S(x,.893,180.551,.509,.586,.509,0xffedad,'glow')
  C(x,1.189,180.551,.312,.081,iron,'metal')
  model('painted_wooden_bench',x-3.52,-3.028,180.836,.842)
  if(x%24===0)tree(x,178.31,-3.022,1.136)
 }
 flush('Sea walk');{const leaves=greens();if(leaves)leaves.userData.detail=[0,174,96]}
 for(let i=0;i<6;i++){
  let x=-79.469+i*1.242
  for(let j=0;j<9;j++){
   let z=78.504+j*2.541,yy=height(x,z)-.094-(5-i)*.162
   pad(x,yy,z,1.25,2.543,0xb3a897,'stone',1.408)
  }
 }
 for(let z of [78.16,90.774,99.656])line([-79.46,height(-79.46,z)+.141,z],[-72.651,height(-72.65,z)+1.063,z],.042,iron,'metal')
 flush('Basin landing')
}
export function southBank(){archive();cinema();tea();seaWalk()}
