import {openCoach,heritage} from './heritage.js'
import {T,scene,rand,pick,pi,model,instance as I,B,C,S,solid,line,flush,obj,light,label,v} from './engine.js'
import {height,ramp,ink,teal,blue,green,antique,coffee,fen,cable,frame} from './quarter.js'
import {iron,steel,porcelain,ebony,rust,cream,disk,hoop,wall,table,stool,lamps,clock,bike,plant,lunch,postbox,vase,paper,detail} from './props.js'
import {pad} from './salt.js'
import {tree,greens,leafy} from './lane.js'
import {threshold,shell,sign,railing,rack,deskPC,trackLights,sofaBench,machine,gable} from './building.js'
import {lift,stairs} from './portals.js'
const pale=0xffe8c5,sienna=0xbb5832,ceramic=0x437971,brass=0xdca764,railRed=0xa43728,ochre=0xf59230
function train(x,y,z){
 const spearmint=0x4a806f
 for(let i=0;i<3;i++){
  let u=x+(i-1)*18.544
  B(u,y+.581,z,18.468,.334,2.79,iron,'metal')
  if(!i)openCoach(u,y,z)
  else B(u,y+2.011,z,18.151,2.799,2.713,spearmint,'metal')
  B(u,y+3.47,z,18.279,.187,2.949,0xd9c9af,'iron')
  B(u,y+3.661,z,18.215,.226,2.193,0xb6bdb7,'metal')
  for(let s of [-1,1]){
   if(i)for(let j=0;j<11;j++){
    let q=u-7.85+j*1.571
    if(j===0||j===10){
     B(q,y+1.937,z+s*1.377,1.233,2.484,.089,0x215953,'metal')
     B(q,y+2.535,z+s*1.431,.826,1.026,.043,0x9bb1b5,'pane')
     B(q+.442,y+1.738,z+s*1.471,.054,.235,.047,brass,'metal')
    }else{
     B(q,y+2.472,z+s*1.367,1.294,1.217,.093,pale,'metal')
     B(q,y+2.472,z+s*1.43,1.152,1.079,.058,0x526468,'bay')
    }
   }
   if(i)for(let k of [1.237,1.413,3.215])B(u,y+k,z+s*1.405,18.114,.07,.07,k===1.237?0xe4a144:cream)
   for(let d of [-1,1])for(let q of [-1,1]){
    let n=u+d*6.83+q*.674
    disk(n,y+.294,z+s*1.181,.349,.255,0x242832,'metal',pi/2)
    disk(n,y+.294,z+s*1.317,.163,.037,steel,'metal',pi/2)
   }
  }
  if(i)solid(u,z,18.743,2.924)
 }
}
function oldStation(){
 const y=-.838
 pad(224,y,31.506,78,21.14,0xccb89d,'deck',1.466)
 for(let k=0;k<103;k++)B(185.73+k*.745,y+.044,25.478,.284,.094,2.829,coffee,'wood')
 for(let j of [-1,1]){B(224,y+.124,25.48+j*.798,77.912,.112,.105,steel,'metal');B(224,y+.029,28.122+j*.174,77.813,.044,.13,ochre)}
 train(234.652,y+.193,25.478)
 for(let i=0;i<10;i++){
  let u=192.702+i*6.874
  wall(u,y,32.433,.241,4.23,.277,0x435758,'metal')

  if(i%2===0)sofaBench(u,y,33.493,3.621,1,0xb9744a)
  lamps(u,y+3.164,35.763,1.066,green)
 }

 B(224,y+4.284,32.44,67.391,.159,.349,iron,'metal')
 sign(224,y+3.299,36.825,4.842,.963,'榕 东　旧 站','#f0e1c0','#1c4544',1,'RONGDONG    /    HERITAGE LINE')
 for(let d of [-1,1])C(224+2.17*d,y+3.999,36.743,.044,.969,iron)
 for(let u of [191.35,206.152,243.423,256.706]){
  wall(u,y,40.578,5.643,.52,2.493,0xaf6541,'brick')
  B(u,y+.569,40.578,5.777,.134,2.568,0x62763a,'garden')
  tree(u,40.574,y+.591,1.337)
 }
 {const leaves=greens();if(leaves)leaves.userData.detail=[224,37,113]}
 flush('Old Platform')
 for(let i=0;i<2;i++){
  let u=221.881+i*4.22
  C(u,y+.748,41.189,.136,1.498,0x525960,'metal')
  C(u,y+1.531,41.186,.17,.121,ochre)
 }
 line([221.928,y+1.184,41.194],[222.614,y+.914,41.045],.047,ivory,'metal')
 line([222.614,y+.914,41.045],[223.278,y+.906,40.689],.047,railRed,'metal')
 for(let i=0;i<5;i++)line([222.018+.21*i,y+1.137-i*.05,41.185-i*.046],[222.098+.21*i,y+.385,40.838-i*.044],.024,steel,'metal')
 solid(222.51,41.105,1.36,.364)
 wall(229.833,y,39.744,4.21,.944,2.828,ceramic,'wood')
 B(229.833,y+2.695,39.744,4.883,.231,3.369,0xbd6236,'iron')
 for(let s of [-1,1])for(let j of [-1,1])C(229.833+s*1.874,y+1.713,39.744+j*1.267,.054,1.996,iron)
 B(229.833,y+1.73,39.744,3.762,1.486,2.533,0xd1e1e2,'clear')
 sign(227.419,y+1.862,41.698,2.841,.712,'←　站 台','#224f53','#ffdea4',1,'PARK    /    WALK ONLY')
 sign(227.419,y+1.027,41.698,2.841,.712,'货 车　→','#6c3729','#ffdea4',1,'DELIVERIES    /    EAST GATE')
 C(227.418,y+1.078,41.539,.051,2.199,iron)
 for(let u of [226.477,227.195])S(u,y+2.409,41.742,.218,.22,.216,0xffc047,'glow')
 B(228.878,y+1.651,41.172,.266,.584,.272,railRed,'metal')
 disk(228.876,y+1.669,41.32,.091,.064,0xffce63,'flat',pi/2)
 bike(219.261,y,39.61,ceramic,-.511)
 model('vintage_suitcase',210.64,y,34.211,.717,.192)
 detail('Old Platform • marshal',224,36,61)
 heritage()
}
const ivory=0xeae5cf
export function van(x,y,z,spare=true){
 wall(x,y+.312,z,4.725,1.072,1.91,ivory,'metal')
 B(x-.832,y+1.562,z,3.05,1.177,1.927,porcelain,'metal')
 B(x+.802,y+1.572,z,1.134,.97,1.844,0x546974,'pane')
 B(x+.723,y+2.062,z,1.309,.127,1.884,ivory,'metal')
 B(x+1.526,y+1.531,z,.105,1.044,1.763,0x598490,'pane',0,0,.443)
 for(let t of [-1,1]){
  for(let j of [-1,1]){
   let xx=x+t*1.491,zz=z+j*.883
   I('tire',xx,y+.399,zz,.762,.762,2.431,0x232327)
   disk(xx,y+.399,zz,.349,.218,0x26282c,'metal',pi/2);disk(xx,y+.399,zz+j*.124,.212,.081,steel,'metal',pi/2)
   disk(xx,y+.399,zz+j*.18,.124,.079,iron,'metal',pi/2)
   B(x+t*2.372,y+.908,z+j*.656,.077,.193,.44,t>0?0xffefb7:0xff3f2c,'glow')
  }
  B(x,y+.962,z+t*.977,4.68,.182,.035,ochre,'metal')
  B(x+1.062,y+.97,z+t*.995,.363,.187,.028,spare?ochre:ivory,'metal')
  B(x-1.014,y+1.653,z+t*.967,1.39,.614,.026,0x3a7d78,'metal')
  B(x+.183,y+1.026,z+t*.965,.057,1.948,.045,steel)
  B(x+1.292,y+1.523,z+t*1.051,.249,.144,.231,iron,'metal')
 }
 for(let j=0;j<5;j++)B(x+2.369,y+.568+j*.07,z,.057,.04,.759,iron,'metal')
 B(x+2.44,y+.39,z,.223,.174,1.93,steel,'metal')
 label(x-1.008,y+1.652,z+.995,1.371,.583,'RD   17','#fff3dd','#365b61')
}
function courier(){
 const y=.069
 shell(205,0,26,16,y,5.116,1,-.008,4.221,0xd1c0ad,0x336168,'iron',false,'stone')
 B(205,y+5.597,-8,26.765,.654,16.927,0x44867f,'iron')
 B(205,y+3.169,.771,26,.189,2.043,0xf4a64c,'metal')
 sign(205,y+4.214,.272,11.582,1.432,'榕 东 寄 件 处','#245850','#fff0cb',1,'RONGDONG　/　SORTING AND RETURNS')
 for(let u of [197,213.063])B(u,y+1.973,.185,5.558,1.583,.147,0x3b5f65,'bay')
 for(let i=0;i<4;i++)rack(194.174+i*2.67,y,-11.648,5.663,2.796,1.06,false,true)
 van(213.18,y,-5.256,false);van(213.304,y,-11.42,true)
 trackLights(205,y+4.96,-7.86,23,14,4,4)
 flush('Courier Bay')
 for(let i=0;i<5;i++){
  let x=196.664+i*1.074
  wall(x,y,.487,1.047,2.321,.727,i===2?0xc57943:0x2f6367,'metal')
  for(let j=0;j<4;j++){
   B(x,y+.316+.572*j,.876,1.009,.547,.051,i===2?0xe19b42:0x629e99,'metal')
   B(x+.369,y+.373+.572*j,.91,.091,.051,.013,iron)
   if(i!==2||j!==1)B(x-.293,y+.323+.571*j,.904,.24,.116,.021,ivory)
  }
 }
 label(198.814,y+.881,.925,.574,.225,'R － 2','#2f4138','#edd59a')
 table(202.582,y,-2.073,3.674,1.283,0x566c68,.963)
 deskPC(201.171,y+.963,-2.25,-1);paper(202.054,y+.968,-1.812)
 B(203.148,y+1.691,-2.524,1.464,1.348,.102,0x365463,'wood')
 for(let i=0;i<4;i++){B(202.759+i*.27,y+1.615,-2.461,.221,.423,.035,cream);C(202.762+i*.27,y+1.921,-2.418,.035,.097,brass,'metal',pi/2)}
 label(203.142,y+2.211,-2.464,1.38,.264,'充 电 记 录','#ffedba','#275c5c')
 for(let i=0;i<17;i++){
   let x=193.641+(i%5)*1.116,z=-4.521-Math.floor(i/5)*.876
   B(x,y+.456,z,1.004,.891,.784,0xbf8f5c,'wood');B(x,y+.46,z,.104,.904,.799,0xd9c09d)
 }
 model('metal_toolbox',208.187,y,-1.033,.398,.212)
 model('classic_laptop',203.498,y+.969,-1.871,.333,pi-.284)
 detail('Sorting counter',205,-5,48)
}
function station(){
 let y=3.67
 shell(239,-102,54,24,y,5.137,1,-1,7.124,0xe4ddd0,0x394a5b,'aged',true,'squares')
 B(239,y+5.46,-112.76,55,.487,27.015,railRed,'iron')
 B(238,y+4.046,-99.817,16.446,.408,4.544,0x9e3022,'metal')
 sign(238,y+4.642,-97.496,16.44,1.02,'榕 东 站　·　出 口  B','#9b352d','#eff7fa',1,'EAST LINE    /    RONGDONG    /    EXIT B')
 for(let i=0;i<5;i++){
  let u=217.568+i*10.766
  for(let z of [-104.477,-111.51,-119.248]){
   wall(u,y,z,.67,5.122,.68,0xa18b76,'stone')
   B(u,y+4.976,z,1.447,.239,1.417,steel,'metal')
  }
 }
 for(let d of [-1,1])C(238+7.225*d,y+2.015,-98.578,.129,4.139,steel,'metal')
 for(let i=0;i<7;i++)B(239,y+4.907,-103.66-i*3.365,53.384,.142,.235,0xfdffe4,'glow')
 for(let i=0;i<14;i++){
  let u=214.783+3.711*i
  B(u,y+1.537,-125.611,3.641,3.076,.269,0x2e434f,'metal')
  B(u,y+1.562,-125.421,3.448,2.514,.116,0x63929e,'pane')
  B(u,y+1.495,-125.343,.077,2.518,.086,steel,'metal')
  B(u,y+2.811,-125.342,3.66,.155,.085,railRed)
 }
 B(239,y+.017,-123.945,53.45,.028,.356,ochre)
 sign(237.71,y+3.53,-105.185,7.788,.899,'←  A   　出 口　   B  →','#111d2d','#fff2ce',1,'NORTH EXIT        •        LAST TRAIN  23:53')
 for(let s of [-1,1])C(237.71+s*3.21,y+4.348,-105.279,.042,1.501,iron,'metal')
 flush('East Line')
 for(let j=0;j<9;j++){
  let u=230.131+j*1.976
  wall(u,y,-108.672,.426,.978,2.029,steel,'metal')
  B(u,y+1.006,-108.666,.428,.063,2.043,iron,'metal')
  B(u,y+1.053,-107.991,.319,.049,.356,0x397e80,'metal')
  disk(u,y+1.081,-107.944,.103,.02,0x8af6c2,'glow')
  B(u,y+.733,-107.606,.161,.068,.043,0x54ffc9,'glow')
 }
 wall(241.44,y,-103.841,1.491,.674,.211,0x346367,'metal')
 B(241.44,y+1.621,-103.836,1.498,1.891,.159,0x639394,'pane')
 for(let t of [-1,1])B(241.44+t*.774,y+1.329,-103.819,.118,2.662,.211,steel,'metal')
 label(241.44,y+1.847,-103.73,.825,.932,'B','#f0f3e0','#99392e')
 for(let t of [-1,1])B(241.44+t*.074,y+1.122,-103.731,.064,.283,.072,0xfef2cc,'glow')
 for(let j=0;j<5;j++)machine(217.117+j*1.54,y,-115.517,steel)
 for(let i=0;i<3;i++){let u=219.203+i*19.413;sofaBench(u,y,-120.189,6.117,-1,0x558087)}
 // Raised transfer gallery and a matched elevator.
 B(253.812,y+2.635,-115.274,17.224,.258,10.25,0xd9d9d0,'deck')
 for(let i=0;i<14;i++){
  let z=-104.894-i*.394,h=(i+1)*.19742
  pad(253.915,y+h,z,4.595,.395,0xbbbbb4,'deck',h)
 }
 for(let s of [-1,1])line([253.915+2.24*s,y+1.171,-104.632],[253.915+2.24*s,y+3.892,-110.116],.044,iron,'metal')
 stairs([251.593,-110.561,256.249,-104.486],'Transfer gallery',-104.486,-110.324)
 lift(259.216,-117.254,[{y,name:'Exit hall',sign:'01　出口'},{y:y+2.764,rect:[245.44,-120.199,16.678,10.322],name:'Transfer gallery',sign:'02　换乘'}])
 for(let s of [-1,1])railing(253.915+s*2.486,-110.164,253.915+s*8.076,-110.164,y+2.764,1.1,steel)
 detail('East Line • gates',238,-112,85)
}
export function eastRail(){oldStation();courier();station()}
