// South Precinct. Recessed centre, planted motor court and two glass stair towers.
import {T,v,pi,B,C,S,model,scene,obj,instance as I,line,solid,light,practical,label,flush,texture} from './engine.js'
import {height,floor,ramp,ink} from './quarter.js'
import {pad} from './salt.js'
import {wall,table,disk,clock,stool,plant,paper,detail,iron,steel} from './props.js'
import {deskPC,rack} from './building.js'
import {bench} from './parks.js'
import {seat} from './addresses.js'
import {addTree} from './flora.js'
import {controlPanel} from './monitorWall.js'
import {fieldStop,animateNear} from './fieldwork.js'
import {relief} from './signage.js'
import {waiting,lined,swing,fluorescents,island,caution,cupboard,bulletin,serviceGlass} from './civic.js'
import {parkBike} from './cycling.js'
import {stream} from './sprigs.js'
const r=stream(311),shell=0xc1c2b8,base=0xe0dbca,jade=0x50747a,lightblue=0xb5d5d4
const concrete=0xbbbcb5,glass=0x4a6a7a,casing=0xc6cbca,chalk=0xeee9df,gun=0x343d47,green=0x486e60
const bronze=0x817460,navy=0x274764,blue=0x334f69,walnut=0x72503d,coal=0x253747
const f=.204
function facade(x,z,w,d,y,top,rows,cols,tower=false){
 const h=top-y,center=z+d*.5
 B(x,y+h*.5,center,w,h,d,shell,'stone')
 for(let s of [-1,1]){
  const t=center+d*s*.5
  const main=s<0&&tower
  if(main)B(x,y+h*.5,t-.026,w*.82,h,.093,coal,'metal')
  for(let j=0;j<rows;j++){
   const a=y+(j+.584)*h/rows
   const paneH=.649*h/rows
   for(let i=0;i<cols;i++){
    const u=x+w*.89*((i+.5)/cols-.5),q=w*.89/cols
    B(u,a,t+.091*s,q*.874,paneH,.198,iron,'metal')
    B(u,a,t+.211*s,q*.801,paneH-.108,.055,r()>.48?0x618295:0x52697b,'bay')
    if(main||j===0){
     B(u,a+.117,t+.271*s,.046,paneH,.092,casing,'metal')
     B(u,a+.502,t+.271*s,q*.858,.043,.084,casing,'metal')
     if(i%2===0)B(u,a-.978,t+.221*s,q*.94,.084,.351,concrete,'stone')
    }
   }
   B(x,a-h/rows*.39,t+.04*s,w+.074,.194,.199,casing,'stone')
   if(main){
    const h0=a-h/rows*.502
    for(let k=-2;k<=1;k++)B(x,h0+.164*k,t-.342,w*.825,.089,.147,steel,'metal')
   }
  }
  for(let k=0;k<=cols;k++){
   const u=x+w*.89*(k/cols-.5)
   B(u,y+h*.5,t+.063*s,k===0||k===cols?.474:main?.187:.261,h,.63,base,'stone')
   if(main)B(u,y+h*.5,t-.441,.086,h,.474,0xb8b9a7,'metal')
  }
 }
 for(let s of [-1,1]){
  let a=x+w*.5*s
  const num=Math.floor(d/3.141)
  for(let k=0;k<num;k++){
   let u=z+(k+.5)*d/num
   for(let j=0;j<rows;j++)B(a+.055*s,y+h*(j+.596)/rows,u,.081,h*.583/rows,2.03,glass,'bay')
   B(a+.049*s,y+h*.5,u+1.391,.357,h,.177,trim,'stone')
  }
 }
 B(x,top+.23,center,w+.872,.472,d+.844,chalk,'stone')
 B(x,top+.491,center,w+.98,.114,d+.949,bronze,'metal')
 const dx=x+w*.141
 B(dx,top+.974,center,w*.496,1.152,d*.47,concrete,'stone')
 for(let k=0;k<3;k++){
   C(dx,top+1.829,center+(k-1)*1.957,.769,.593,iron,'metal')
   C(dx,top+2.16,center+(k-1)*1.957,.823,.167,steel,'metal')
 }
 if(!tower)return
 const a=x+w*.414
 C(a,top+3.74,center,.045,6.576,steel,'metal')
 for(let t of [1.76,4.83,5.961])B(a+.311,top+t,center,.781,.047,.041,iron,'metal')
 for(let s of [-1,1])C(a+.677,top+5.168,center+s*.022,.066,2.384,chalk)
 S(a,top+7.079,center,.131,.201,.14,0xff2412,'glow')
}
const trim=0xeee0c9
function entry(){
 // Plaza rises one shallow kerb at the entrance. The main aisle stays on grade.
 pad(108.855,-.015,19.129,41.677,14.322,0x9d9e9c,'road',.934)
 pad(108.855,f,33.228,41.68,15.829,0x879ca0,'porcelain',1.722)
 const planted=[[92.792,14.965,8.068,2.963],[125.522,14.966,6.79,3.595],[105.348,16.64,3.261,4.248],[116.957,20.237,3.854,7.714],[100.344,21.506,2.579,5.287]]
 for(let q of planted)island(q[0],-.013,q[1],q[2],q[3])
 for(let [x,z,s]of [[90.81,14.812,.849],[94.668,15.005,.93],[124.375,15.472,.848],[127.665,14.915,.964],[117.308,22.205,.79]])addTree(x,.291,z,s)
 for(let x of [97.511,114.144,121.307]){
  C(x,2.776,14.439,.061,5.624,steel,'metal')
  C(x,.465,14.44,.113,.99,gun,'metal')
  for(let s of [-1,1]){
   line([x,5.432,14.439],[x+s*.638,5.746,14.439],.041,steel,'metal')
   I('round',x+s*.864,5.759,14.439,.712,.112,.291,gun,'metal')
   B(x+s*.873,5.703,14.439,.616,.036,.229,0xe7ebff,'glow')
  }
  practical(x,5.535,14.427,0xc3d3ff,64,10.237,.74,.493)
  solid(x,14.439,.17,.17,-.04,5.963)
 }
 for(let x of [102.835,108.149,111.89,113.077]){
  C(x,.424,14.009,.096,.883,steel,'metal')
  for(let t of [.544,.708])C(x,t,14.009,.098,.058,0xd2a450,'metal')
  solid(x,14.01,.206,.205,-.016,.916)
 }
 for(let j=0;j<5;j++)caution(98.427+j*.898,-.006,15.389+.401*j)
 for(let j=0;j<15;j++)B(110.05,-.009,12.517+j*.477,3.053,.016,.273,0xe9deca,'flat')
 for(let x of [98.95,121.008]){
  let s=x>110?1:-1
  B(x,.507,12.315,s>0?2.025:1.814,1.146,.441,gun,'stone')
  B(x,1.111,12.312,2.254,.096,.567,chalk,'stone')
  label(x,.609,12.082,1.616,.693,s>0?'公共服务':'南区警务站','#e5ecf6','#203858',pi,s>0?'PUBLIC SERVICES':'SOUTH PRECINCT')
  solid(x,12.317,2,.478,-.05,1.211)
  C(x,3.302,12.262,.041,4.497,steel,'metal')
  for(let j=0;j<2;j++){
   B(x+.46*j-.118,4.384+j*.663,12.262,1.91,.603,.117,navy,'metal')
   label(x+.46*j-.118,4.384+j*.663,12.194,1.909,.598,j?'警务站  ↑':'来访登记  ↗','#ffffff','#275073',pi,j?'SOUTH PRECINCT':'VISITORS')
  }
 }
 for(let [x,z] of [[89.313,12.793],[91.471,12.794],[93.61,12.796]]){
  parkBike(x,-.014,z,x>92?0xf1e1c3:navy,pi-.147,x>92)
 }
 // Tall north-facing glazed wings leave the central hall and its awning recessed.
 for(let [x,s]of [[93.367,-1],[124.366,1]]){
  pad(x,f,21.435,10.627,7.872,0xa4a9a4,'squares',.802)
  wall(x,f,21.853,10.624,4.232,7.412,shell,'bone')
  for(let j=-2;j<=2;j++){
   let u=x+j*1.867
   B(u,2.289,18.066,1.758,3.724,.072,gun,'metal')
   B(u,2.301,18.006,1.646,3.594,.065,glass,'bay')
   B(u,2.438,17.975,1.702,.058,.073,steel,'metal')
  }
  for(let q of [x-4.687,x+4.687]){
   B(q,2.178,17.995,.543,4.511,.69,base,'stone')
   B(q,.519,17.91,.631,.786,.893,gun,'stone')
  }
  const u=x-s*5.37
  for(let j=0;j<3;j++){
   B(u,2.286,19.392+j*2.017,.161,3.621,1.924,glass,'bay')
  }
  facade(x,17.878,10.697,16.537,4.413,17.851,4,5)
  light(x,3.41,17.267,0xffd694,8.127,5)
  practical(x,3.948,17.472,0xffd895,39,7.621,.516,.592)
 }
 facade(108.875,27.994,41.676,13.049,4.54,13.085,3,17)
 facade(109.184,24.55,21.088,7.672,4.54,17.197,4,9)
 facade(109.184,23.871,11.977,13.946,4.421,23.121,6,6,true)
 for(let x of [103.431,115.132]){
  wall(x,f,24.572,1.947,4.23,2.095,base,'stone')
  B(x,.696,24.483,2.191,1.064,2.411,gun,'stone')
 }
 for(let [a,b] of [[88.038,102.582],[115.893,129.656]])wall((a+b)/2,f,25.498,b-a,4.121,.266,shell,'stone')
 wall(108.867,f,40.994,41.727,4.41,.315,base,'stone')
 for(let x of [88.153,129.539])wall(x,f,33.275,.297,4.31,15.69,base)
 B(108.836,4.394,33.169,41.709,.406,15.971,base,'stone')
 B(109.255,4.336,23.641,21.111,.468,4.377,base,'stone')
 B(109.255,4.194,21.472,21.233,.524,.283,navy,'metal')
 B(109.255,4.456,21.471,21.383,.033,.318,casing,'metal')
 B(109.277,3.817,22.907,10.376,.264,4.53,coal,'metal')
 for(let u of [104.268,114.21]){
  wall(u,-.015,21.326,.454,3.912,.454,casing,'stone')
  B(u,.472,21.326,.55,1.013,.545,navy,'stone')
  model('security_camera_02',u,3.141,21.067,.431,pi)
 }
 for(let j=0;j<6;j++){
  let u=105.244+j*1.593
  disk(u,3.647,22.782,.154,.106,0xffeaba,'glow')
  practical(u,3.428,22.732,0xffd7ac,16.523,6.33,.438,.366)
 }
 B(109.27,4.263,20.733,7.743,.956,.171,navy,'metal')
 relief(109.254,4.269,20.588,5.638,.651,.123,'南区警务站',chalk,pi,217,.654)
 for(let [x,w]of [[106.232,3.683],[112.384,3.699]]){
  serviceGlass(x,f,25.421,w,3.419)
  for(let h of [1.262,1.343])B(x,h,25.35,w,.047,.024,navy,'metal')
 }
 B(109.307,3.304,25.426,2.484,.69,.122,glass,'pane')
 B(109.307,2.962,25.418,2.617,.137,.21,coal,'metal')
 label(109.27,3.371,25.332,2.362,.523,'接 待 大 厅','#e6fcff','#285878',pi,'RECEPTION')
 for(let j=0;j<2;j++){
  const z=23.58+j*.509,y=.07+j*.069
  B(109.301,y-.096,z,7.463,.172,.518,0xc3c1b8,'edge')
  B(109.301,y-.012,z-.247,7.519,.025,.074,trim,'stone')
  ramp(105.573,z-.261,113.033,z+.261,()=>y)
 }
 pad(109.301,f,24.908,7.48,1.134,base,'stone',.289)
 // A level side approach rounds the two steps.
 for(let x of [105.098,113.506]){
  ramp(x-.483,21.611,x+.483,24.657,(_,z)=>-.015+.072*(z-21.611))
  B(x,.014,23.124,.982,.171,3.054,base,'stone',-.072)
  pad(x,f,25.173,.956,1.148,base,'stone',.299)
 }
 flush('South Precinct • north elevation',true,47)
}

function reception(){
 for(let [x1,x2]of [[88.307,92.805],[94.375,100.202],[101.968,106.281],[108.023,110.688],[112.645,116.936],[118.695,124.219],[125.949,129.413]]){
  lined((x1+x2)*.5,f,30.266,x2-x1,4.002,.173,0x92a29d,0x496065)
 }
 for(let [x,w]of [[93.59,1.57],[101.088,1.774],[117.817,1.761],[125.08,1.74]]){
  swing(x,f,30.264,w,1,0x384841,true)
  B(x,3.476,30.247,w,1.501,.171,0x93a49a,'wall')
 }
 for(let x of [107.153,111.668]){
  swing(x,f,30.277,1.779,-1,green)
  B(x,3.498,30.282,1.839,1.782,.159,0x94aea7,'wall')
 }
 // Two separate access doors carry people around the reception counter.
 for(let [x1,x2] of [[88.307,103.116],[115.31,129.41]]){
  const w=x2-x1,x=(x1+x2)*.5
  B(x,2.025,27.957,w,4.235,4.39,0x445d6e,'stone')
  solid(x,27.818,w,4.554,-.19,4.537)
  const u=x<109?x2:x1,s=x<109?1:-1
  B(u,2.241,27.867,.15,3.965,4.548,0xb2bdb0,'wall')
  B(u+.091*s,.831,27.853,.062,1.297,4.523,green,'metal')
  for(let j=0;j<4;j++)B(u+.088*s,2.192,26.255+j*1.118,.091,1.229,.94,glass,'pane')
 }
 for(let x of [103.827,114.563])waiting(x,f,27.847,5,x<109?pi/2:-pi/2)
 const x=109.379
 wall(x,f,28.457,3.806,.902,.998,0x526a7e,'metal')
 B(x,1.158,28.457,3.964,.091,1.072,base,'stone')
 B(x,.697,27.95,3.49,.633,.082,navy,'metal')
 label(x,.692,27.9,3.367,.6,'来 访 登 记','#eff8ff','#1a405a',pi,'SOUTH PRECINCT   /   RECEPTION')
 for(let u of [108.368,110.501])deskPC(u,1.211,28.417,1)
 for(let j=0;j<4;j++)paper(109.388,1.215+j*.006,28.207,r()*.174-.128)
 model('clipboard',109.627,1.22,28.425,.038,.366)
 label(x,2.448,30.118,2.462,.884,'南 区 警 务 站','#d3e4ee','#203856',pi,'EGRET WARD    /    SOUTH PRECINCT')
 for(let [u,cn,en]of [[105.883,'监控室  →','WATCH ROOM'],[112.944,'←  问询室','INTERVIEWS']]){
  B(u,3.04,28.506,2.386,.538,.113,navy,'metal')
  label(u,3.049,28.441,2.37,.516,cn,'#e0efd9','#254461',pi,en)
  for(let a of [-.912,.912])C(u+a,3.746,28.497,.011,.929,gun,'metal')
  model('potted_plant_02',u+(u<110?-.62:.555),f,29.61,1.571)
 }
 for(let u of [105.852,109.305,112.742])fluorescents(u,4.114,27.593,2.392,0,0xf8ffe3,9)
}
function corridor(){
 const wallTint=0xb8c7bb,lower=0x446466
 for(let [x1,x2]of [[88.3,94.118],[96.698,105.086],[106.733,112.42],[114.287,121.854],[123.698,129.514]]){
  lined((x1+x2)*.5,f,33.598,x2-x1,4.002,.198,wallTint,lower,1.07)
 }
 for(let [x,w,name,en] of [[95.411,2.58,'监控室','WATCH ROOM'],[105.916,1.649,'接待室','WITNESS ROOM'],[113.366,1.867,'问询室','INTERVIEWS'],[122.78,1.846,'档案室','FILES']]){
  swing(x,f,33.606,w,-1,gun)
  B(x,3.333,33.602,w,1.741,.299,wallTint,'wall')
  const u=x+w/2+.547
  B(u,1.863,33.441,.921,.448,.087,slate,'metal')
  label(u,1.864,33.387,.917,.425,name,'#dfefec','#254d66',pi,en)
  B(x,2.908,33.368,w-.062,.337,.286,gun,'metal')
  label(x,2.902,33.213,w-.097,.293,en,'#e3f2dd','#285266',pi,'','Arial')
  for(let a of [-1,1])B(x+w*.494*a,1.363,34.017,.09,2.351,.741,green,'wood')
 }
 for(let [a,b,c] of [[102.203,0x809999,gun],[109.313,shell,green],[117.708,base,jade]]){
  lined(a,f,37.264,.227,4.11,7.308,b,c)
 }
 for(let j=0;j<11;j++)fluorescents(90.131+j*3.791,3.152,31.931,1.962,pi/2,0xc8fff5,9.387)
 B(108.87,3.281,31.934,41.348,.217,3.373,0x78908d,'wall')
 for(let j=0;j<39;j++)B(88.761+j*1.054,3.169,31.847,.027,.041,3.322,steel,'metal')
 for(let d of [30.641,33.281])B(108.864,.212,d,41.017,.013,.106,jade,'metal')
 for(let x of [91.258,98.741,119.443,127.104])waiting(x,f,30.824,3)
 for(let x of [90.803,101.082,116.014,126.728])waiting(x,f,33.156,3,pi)
 for(let x of [91.1,98.607,119.473,127.17])bulletin(x,2.029,30.457,2.37,1.093,1,green)
 for(let x of [89.241,103.898,121.192,128.484])model('industrial_caged_sconce',x,2.463,33.424,.526,pi)
 for(let x of [88.346,129.352]){
  const s=x<100?1:-1
  B(x,1.832,32.03,.098,2.704,3.417,lower,'metal')
  B(x+.093*s,2.004,31.959,.167,1.806,2.108,0x939f92,'pane')
  for(let z of [31.057,31.963,32.782])B(x+.186*s,2.149,z,.035,1.963,.054,gun,'metal')
  B(x+.144*s,1.109,31.959,.467,.128,2.442,base,'stone')
 }
 for(let [u,sign] of [[102.541,'←   WATCH ROOM'],[117.862,'FILES   →']]){
  for(let s of [-1,1]){
   label(u+s*.069,2.626,31.945,1.771,.361,s>0?sign.includes('WATCH')?'WATCH ROOM   ↑':'FILES   ↓':sign.includes('WATCH')?'WATCH ROOM   ↓':'FILES   ↑','#e8efed','#27495d',s*pi/2,'','Arial')
  }
  B(u,2.63,31.945,.117,.383,1.811,blue,'metal')
  for(let side of [-1,1])C(u,2.934,31.945+side*.662,.009,.431,gun,'metal')
 }
}
const slate=0x2d4e62
function rooms(){
 // Watch room walls absorb most of the room's light. No direct sun reaches the equipment.
 for(let a of [88.334,102.055])B(a,2.23,37.254,.051,4.081,7.171,coal,'metal')
 B(95.252,2.389,40.739,13.851,4.292,.137,0x233547,'metal')
 B(95.234,4.161,37.307,13.803,.053,7.071,0x293944,'metal')
 B(95.146,f+.008,37.25,13.528,.014,7.201,0x3d5664,'porcelain')
 controlPanel(f)
 for(let [x,i]of [[105.794,0],[113.417,1]]){
  const y=f+.741
  B(x,2.421,40.724,5.735,3.619,.109,i?0x617275:0xbdb490,'wall')
  B(x,f+.043,37.158,6.617,.067,6.813,i?0x727f7b:0xae9475,'stone')
  table(x,f,37.461,i?2.206:2.484,1.153,i?0x694a37:0xa07a4e)
  waiting(x-.442,f,36.384,1,0,blue)
  waiting(x+.436,f,38.553,1,pi,i?slate:blue)
  B(x,y+.041,37.49,.254,.071,.159,gun,'metal')
  C(x,y+.069,37.506,.033,.031,iron,'metal')
  line([x,y+.076,37.477],[x,y+.381,37.663],.0066,iron,'metal')
  S(x,y+.391,37.673,.041,.086,.04,gun,'flat',.486)
  S(x,y+.377,37.665,.048,.022,.051,0xf0361f,'glow')
  paper(x+.407,y+.014,37.226,.318)
  model('binder_notebook',x-.598,y+.019,37.325,.055,-.346)
  B(x,2.072,40.578,3.796,1.673,.089,iron,'metal')
  B(x,2.088,40.491,3.522,1.471,.093,i?0x35474d:0x90988d,'pane')
  for(let t of [-1.204,-.4,.4,1.204])B(x+t,2.17,40.411,.041,1.833,.061,steel,'metal')
  B(x,1.226,40.349,3.967,.063,.693,steel,'metal')
  model('security_camera_02',x+2.379,3.094,40.312,.457,pi+.627)
  model('vintage_telephone_wall_clock',x-2.289,1.027,40.377,1.372,pi)
  for(let k=0;k<2;k++)C(x+(k?1:-1)*.573,3.755,37.403,.009,1.071,iron,'metal')
  fluorescents(x,3.226,37.428,1.682,0,i?0xf8eaac:0xcdfdd0,24)
  light(x,2.545,37.574,i?0xffe5b9:0xc5ffd9,4.352,4.01)
 }
 fieldStop(113.81,.977,37.231,'Read the interview log',({talk})=>talk({name:'Interview 6B',job:'South Precinct',text:'The witness heard the press come down twice. The first sheet was a test impression. The second went into the transport envelope. The clerk says both copies are in Public Records.',chapter:6}),2.388)
 cupboard(119.385,f,39.985,4,-1,0x596a67)
 cupboard(126.833,f,39.948,7,-1,0x6f817c)
 for(let x of [120.379,125.427]){
  table(x,f,37.081,2.836,1.307,walnut)
  deskPC(x-.422,.956,37.103,-1)
  model('classic_laptop',x+.556,.959,36.891,.335,pi+.3)
  waiting(x-.347,f,36.041,1)
  for(let i=0;i<3;i++)paper(x+.295,.961+i*.018,37.391,r()*.216)
  model('cardboard_box_01',x+.998,f,38.38,.476,.021)
  fluorescents(x,3.882,37.117,1.859,0,0xe5e7dd,16)
 }
 rack(128.459,f,36.486,4.837,2.336,.553,true,true)
 bulletin(122.366,2.281,40.567,2.341,1.583,-1)
 fieldStop(125.836,1.183,36.918,'Check the intake ledger',({talk})=>talk({name:'Evening register',job:'Evidence desk',text:'Blue sleeve, Station 4. Red sleeve, Public Records. A torn carbon sheet was logged at the bridge. The name on the last sleeve was added in pencil.',chapter:6}))
}
export function precinct(){
 entry();reception();corridor();rooms()
 detail('South Precinct • visitors, interviews, records and watch room',109,31,65)
}
