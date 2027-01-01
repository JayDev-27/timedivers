import {gumboot} from './traces/rubber.js'
import {T,scene,rand,pick,pi,model,instance as I,B,C,S,solid,line,flush,obj,light,label,v} from './engine.js'
import {height,ramp,ink,teal,blue,green,antique,coffee,fen,cable,frame} from './quarter.js'
import {iron,steel,porcelain,ebony,rust,cream,disk,hoop,wall,table,stool,lamps,clock,bike,plant,lunch,postbox,vase,paper,detail} from './props.js'
import {pad} from './salt.js'
import {tree,greens,leafy} from './lane.js'
import {threshold,shell,sign,railing,rack,deskPC,trackLights,sofaBench,machine,gable} from './building.js'
const pale=0xffeac1,wallRed=0xb95838,ceramic=0x256d66,brass=0xd8ab65
function clockSquare(){
 let x=-170.42,z=-104.832,y=-.315
 pad(x,y,z,15.58,12.42,0xd4b094,'deck',1.35)
 for(let i=0;i<3;i++)pad(x,y+.105*(i+1),z,8.26-.48*i,7.24-.47*i,pale,'stone')
 wall(x,0,z,5.56,12.451,5.56,0xce7757,'brick')
 for(let h of [.415,3.247,3.471,8.536,8.747,12.37,12.66])B(x,h,z,6.149,.184,6.155,pale,'stone')
 for(let d of [-1,1]){
  for(let k of [-1,1]){
   let u=x+2.629*d,t=z+2.633*k
   B(u,6.326,t,.587,12.65,.597,pale,'aged')
   for(let i=0;i<8;i++)B(u,.224+i*.403,t,.634,.359,.65,0xf0ce9a,'stone')
   C(x+1.939*d,13.488,z+1.973*k,.183,1.978,porcelain,'stone')
  }
  for(let h of [5.921,10.625])for(let a of [-1,1]){
   B(x+1.576*a,h,z+2.79*d,.546,2.851,.105,iron,'bay')
   B(x+2.79*d,h,z+1.576*a,.105,2.851,.546,iron,'bay')
  }
 }
 for(let j=0;j<3;j++)B(x+1.014*(j-1),5.816,z+2.798,.701,3.876,.099,0x41605e,'bay')
 for(let j=0;j<12;j++)B(x,3.854+j*.334,z+2.935,3.474,.056,.115,pale,'stone')
 clock(x,10.532,z+2.959,1.447,6,18)
 for(let t of [-1,1])disk(x+2.854*t,10.528,z,1.281,.176,pale,'flat',0,0,pi/2)
 I('bowl',x,13.521,z,1.535,1.345,1.535,brass,'metal',pi)
 S(x,13.018,z,.342,.742,.36,iron,'metal')
 B(x,14.555,z,5.371,.239,5.383,ceramic,'metal')
 for(let j=0;j<12;j++)B(x,14.732+j*.109,z,5.26-j*.361,.147,5.26-j*.361,0x487164,'iron')
 C(x,16.242,z,.074,1.495,brass,'metal');S(x,17,z,.247,.241,.247,brass,'metal')
 sign(x,2.782,z+2.965,2.274,.596,'报 时 台','#334441','#efd4a9',1,'SIGNAL TOWER')
 B(x,1.362,z+2.784,1.497,2.024,.27,0x253b42,'metal')
 for(let j=0;j<16;j++)B(x,.487+j*.117,z+2.966,1.329,.043,.086,steel,'metal',.331)
 S(x+1.388,2.471,z+3.02,.267,.284,.293,0xffecb7,'glow')
 flush('Bell Square')
 let ax=-159.32,az=-99.334,ground=height(ax,az)-.087
 table(ax,ground,az,2.227,1.205,0xbc7851,.94)
 for(let t of [-1,1]){
  I('tire',ax+t*.785,ground+.329,az+.587,.69,.69,.69,ebony)
  for(let k=0;k<6;k++)B(ax+t*.785,ground+.329,az+.587,.589,.035,.021,iron,'metal',0,0,k*pi/6)
  C(ax+t*.989,ground+1.628,az-.38,.039,1.544,coffee)
 }
 for(let k=0;k<11;k++)B(ax-1.108+k*.222,ground+2.36,az,.221,.063,1.639,k%2===0?pale:wallRed,'wall',.125)
 for(let i=0;i<4;i++)vase(ax-.402+i*.331,ground+.947,az-.248,ceramic,.266)
 disk(ax-.644,ground+1.606,az-.129,.317,.083,brass,'metal',pi/2)
 disk(ax-.644,ground+1.606,az-.081,.28,.025,steel,'pane',pi/2)
 for(let k=0;k<4;k++)I('bowl',ax-.134+k*.266,ground+.988,az+.158,.208,.119,.208,porcelain)
 paper(ax-.623,ground+.943,az+.328,.225)
 for(let x of [-156.19,-179.514]){
  tree(x,-106,undefined,1.174)
  tree(x,-88.381,undefined,1.233)
  model('painted_wooden_bench',x-.422,height(x,-88.721),-88.88,.927,pi)
 }
 detail('Bell Square • tea cart',-165,-99,93)
}
function ferry(){
 const y=-2.181
 shell(-220.5,-102,35,17,y,5.816,1,-2.5,4.721,0xffe3b2,0x426476,'aged',true,'deck')
 B(-220.5,y+6.184,-110.252,36.234,.616,19.752,0x365264,'iron')
 B(-220.5,y+7.005,-113.216,27.734,1.485,9.516,0x477685,'pane')
 B(-220.5,y+7.886,-113.216,28.658,.173,10.081,pale,'metal')
 B(-220.5,y+4.394,-100.553,35.769,.192,3.528,0x543735,'metal')
 for(let i=0;i<8;i++){
  let x=-236.75+i*4.66
  if(Math.abs(x+223)>2.622)wall(x,y,-99.376,.176,4.307,.185,0x30606c,'metal')
  B(x,y+4.474,-100.742,.16,.27,3.784,steel,'metal')
  B(x,y+3.04,-101.984,.126,5.983,.302,pale,'metal')
 }
 sign(-220.5,y+5.318,-101.72,11.96,1.263,'鹭 巢　西 渡 口','#226073','#fff6db',1,'WEST FERRY    /    GATES 1—4')
 sign(-211.02,y+3.517,-101.627,4.729,.674,'售 票 处','#246374','#fff7df',1,'TICKETS')
 for(let k=0;k<4;k++){
  let x=-236.67+k*2.464
  B(x,y+1.982,-101.884,2.001,2.218,.059,0x50767b,'pane')
  B(x,y+1.048,-101.663,2.253,.163,.685,steel,'metal')
 }
 trackLights(-220.5,y+5.565,-110,33,15,5,3)
 flush('West Ferry')
 for(let j=0;j<4;j++){
  let x=-227.169+j*2.069
  wall(x,y,-108.634,.457,.948,2.342,0x73888d,'metal')
  B(x,y+.976,-108.631,.433,.074,2.356,iron,'metal')
  B(x,y+1.024,-107.754,.281,.054,.376,teal,'glow')
  B(x,y+.669,-108.67,1.589,.534,.088,0x4e8579,'clear')
  C(x,y+1.466,-109.413,.043,1.062,steel,'metal')
  label(x,y+1.953,-109.33,.744,.535,'0'+(j+1),'#fff3cf','#176977')
 }
 for(let j=0;j<5;j++)for(let k=0;k<2;k++)sofaBench(-214.785+5.644*k,y,-106.423-j*2.358,4.726,1,0x457783)
 for(let k=0;k<3;k++)railing(-231.731-k*1.465,-106.535,-231.731-k*1.465,-114.19,y,.935,steel)
 B(-227.073,y+2.577,-108.537,1.566,1.103,.091,steel,'metal')
 B(-227.073,y+2.574,-108.477,1.46,.981,.057,0xabbcbe,'pane')
 B(-227.073,y+3.965,-108.557,.07,3.614,.082,iron)
 paper(-225.106,y+1.019,-108.037)
 sign(-223.072,y+3.951,-108.413,5.924,.916,'05:30　离 港','#183645','#f6be4a',1,'LAST BOARDING   –   05:26')
 model('vintage_suitcase',-215.03,y,-104.947,.683,-.391)
 machine(-205.183,y,-116.601,rust)
 for(let u of [-236.44,-217.615,-205.309])plant(u,y,-103.051,1.717,.452)
 detail('West Ferry • boarding lanes',-221,-109,68)
}
function loft(){
 const y=-2.541
 shell(-212,42,32,19,y,5.319,1,0,5.115,0x985645,0x235e63,'brick',false,'stone')
 gable(-212,y+5.566,32.487,32,19,0x9e6650,'iron',2.586)
 B(-212,y+5.501,42.047,32.419,.386,.427,0x477779,'metal')
 for(let u of [-222.186,-201.817])fen(u,y+3.38,42.222,7.631,2.14,iron,true)
 for(let s of [-1,1]){
  let x=-212+4.35*s
  B(x,y+1.71,42.304,3.345,3.413,.177,0x467670,'wood')
  for(let j=0;j<8;j++)B(x-1.514+j*.433,y+1.709,42.43,.093,3.412,.077,0x794e3e,'wood')
  for(let h of [.366,3.048])B(x,y+h,42.483,3.398,.15,.065,0x486768,'metal')
  line([x-1.624,y+.391,42.497],[x+1.633,y+3.13,42.497],.051,cream,'wood',true)
 }
 B(-212,y+3.48,42.437,12.23,.133,.16,iron,'metal')
 sign(-212,y+4.477,42.426,5.484,1.014,'西 港 织 网 间','#265e5e','#f9e2b5',1,'NET LOFT    •    06')
 for(let u of [-227.427,-216.575,-207.412,-196.657])C(u,y+2.738,42.254,.136,5.33,0x506865,'metal')
 flush('Net Loft')
 B(-214.964,y+1.23,42.552,.546,.148,.082,steel,'metal')
 I('rim',-214.846,y+1.167,42.653,.219,.246,.327,0xb08342,'metal')
 B(-214.839,y+1.096,42.636,.207,.137,.149,0x735232,'metal')
 const boot=gumboot(scene,-208.651,y,42.846)
 boot.userData.detail=[-208.651,42.846,32]
 // Suspended diamond net. The spacing leaves sight lines through to the inspection rail.
 for(let j=0;j<5;j++){
  let z=39.121-j*2.977
  let x0=-225.512+(j%2)*10.19
  for(let i=0;i<47;i++){
   let x=x0+i*.286
   for(let s of [-1,1])line([x,y+3.675,z],[x+s*1.421,y+.56,z+.321],.008,0x527b75)
  }
  cable([x0,y+3.712,z],[x0+13.38,y+3.712,z],.112,.041,0x805338)
  for(let k=0;k<13;k++)S(x0+.219+k*1.029,y+3.661,z,.213,.32,.236,k%3?0xeaa533:cream)
 }
 for(let j=0;j<6;j++){
  let x=-225.32+(j%3)*1.09,z=39.205-Math.floor(j/3)*1.109
  for(let h=0;h<9;h++)hoop(x,y+.027+h*.039,z,.445,0xc4a06c,pi/2)
 }
 for(let u of [-224.171,-218.33,-212.174,-205.649,-199.566])for(let t of [26.951,33.373,39.272])lamps(u,y+3.953,t,1.519,green)
 table(-202.131,y,38.186,5.496,1.626,0x946741,.871)
 model('metal_toolbox',-203.177,y+.87,38.54,.338)
 for(let k=0;k<6;k++){paper(-201.926+k*.356,y+.879,38.48);B(-201.926+k*.356,y+.9,38.416,.063,.018,.067,ochre)}
 for(let k=0;k<4;k++)model('plastic_crate_02',-220.078+k*1.064,y,41.041,.574,.06)
 detail('Net Loft • ropes and check table',-212,33,69)
}
const ochre=0xe6a84e
export function westPier(){clockSquare();ferry();loft()}
