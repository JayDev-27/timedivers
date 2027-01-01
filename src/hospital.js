import {wards} from './ward.js'
// Ridge Hospital. Southern light reaches the blue public benches. A lower,
// quieter passage leads to the timber and enamel fittings of the four wards.
import {T,scene,v,B,C,S,pi,instance as I,model,label,flush,solid,obj,clamp,line,practical,light,mats,material} from './engine.js'
import {height,floor,ramp,foundation} from './quarter.js'
import {pad} from './salt.js'
import {screens,seat} from './addresses.js'
import {player} from './actor.js'
import {plant,paper,disk,wall,clock,detail,iron,steel,hoop} from './props.js'
import {deskPC,rack,machine} from './building.js'
import {swing,waiting,lined,bulletin,island,serviceGlass,fluorescents,cupboard} from './civic.js'
import {van} from './serviceVan.js'
import {addTree} from './flora.js'
import {parkBike} from './cycling.js'
import {fieldStop,animateNear} from './fieldwork.js'
import {stream} from './sprigs.js'
import {relief} from './signage.js'
import {fabricate} from './fabricate.js'
const f=3.768,b=3.638,r=stream(8753)
const teal=0x217078,moss=0x337869,aqua=0xb9d6d1,stone=0xd8d5cd,white=0xe7eadd,blue=0x386ba7
const ivory=0xfff0d4,slate=0x3e565d,steelblue=0x598197,shade=0x253c4b,wood=0xc3986b,orange=0xe5744d
const enamel=0xcbd8ce,linen=0xf9efe2
function automaticDoor(x,y,z){
 const pairs=[]
 const door=fabricate()
 for(let s of [-1,1]){
  door.box(s*.748,1.554,0,.058,3.109,.074,steel)
  door.box(0,1.554+s*1.465,0,1.536,.173,.077,steel)
 }
 door.box(0,1.37,0,1.536,.086,.033,teal)
 door.box(0,1.231,0,1.536,.021,.033,teal)
 for(let s of [-1,1]){
  for(let j=0;j<2;j++)door.box(s*(.078+.073*j),1.624,0,.024,.159,.037,teal,[0,0,s*.679*(j?1:-1)])
 }
 const one=door.mesh('Ridge Hospital • sliding glass')
 for(let s of [-1,1]){
  let o=one.clone()
  const pane=new T.Mesh(new T.BoxGeometry(1.485,2.98,.024),mats.clear)
  o.add(pane);o.position.set(x+s*.768,y,z)
  o.castShadow=pane.castShadow=false;scene.add(o)
  pairs.push([o,s])
 }
 let t=0
 animateNear(x,z,66,(_,dt)=>{
  const approach=Math.abs(player.x-x)<3.134&&Math.abs(player.z-z)<4.79
  t=clamp(t+dt*(approach?1.83:-.889))
  for(let [o,s]of pairs)o.position.x=x+s*(.768+t*t*(3-2*t)*1.507)
 })
 B(x,y+3.227,z,6.299,.324,.273,slate,'metal')
 I('round',x,y+3.211,z+.141,.336,.131,.121,shade,'metal')
 S(x,y+3.217,z+.19,.041,.032,.026,0x68ea92,'glow')
}
function structure(){
 // The back of the building is set into the hill. The floor is level from
 // the glass doors to the screened beds and the entire floor is walkable.
 foundation([25,-136,31,28.134],f)
 pad(40.499,f,-121.915,30.985,28.096,0xb7c8bf,'porcelain',.513)
 pad(40.499,b,-104.974,30.987,5.968,0xc4c7ba,'edge',.285)
 B(40.497,f+4.357,-121.877,31.02,.428,28.061,white,'wall')
 lined(40.5,f,-135.783,31,4.446,.336,ivory,aqua)
 lined(55.856,f,-121.901,.282,4.273,27.918,stone,teal)
 lined(25.144,f,-118.774,.282,4.273,21.667,stone,teal)
 lined(25.144,f,-134.818,.282,4.273,2.22,stone,teal)
 wall(25.144,f,-131.643,.282,.875,4.11,teal,'metal')
 wall(25.144,f+3.455,-131.643,.282,.882,4.11,stone,'wall')
 solid(25.144,-131.643,.282,4.206,f,f+3.526)
 for(let s of [-1,1])B(25.144,f+2.2,-131.643+s*2.064,.314,2.68,.131,teal,'metal')
 addTree(22.521,height(22.521,-134.98)-.1,-134.98,.699)
 for(let [a,c] of [[25.293,36.989],[40.132,55.719]]){
  let x=(a+c)*.5,w=c-a
  serviceGlass(x,f,-107.884,w,4.076,1)
  B(x,f+.268,-107.933,w,.52,.266,white,'stone')
  for(let t of [1.358,1.44])B(x,f+t,-107.812,w,.037,.045,teal,'metal')
 }
 automaticDoor(38.56,f,-107.766)
 B(38.56,f+3.756,-107.93,3.224,.746,.112,0x82a0a8,'pane')
 pad(38.671,f,-107.177,12.79,1.414,white,'stone',.163)
 B(38.632,3.648,-106.299,10.71,.115,.375,0xb4c0bd,'edge')
 // Flush apron and tactile pips along the drop-off. No high curb cuts.
 ramp(33.1,-106.58,44.906,-106.007,(_,z)=>b+.13*clamp((-z-106.007)/.573))
 for(let k=0;k<40;k++)B(33.157+.279*k,3.68,-106.261,.277,.096,.853,k%2?0xa1aca9:0xb8b9a7,'stone',.234)
 for(let j=0;j<9;j++){
  let z=-102.379-j*.39
  B(38.635,b+.009,z,2.287,.021,.196,0xe1ddd1,'flat')
 }
 for(let x of [36.913,40.179]){
  for(let z of [-102.665,-104.64,-106.53]){
   const y=z< -106?f:b
   C(x,y+.413,z,.072,.838,steel,'metal')
   for(let t of [.542,.646])C(x,y+t,z,.074,.051,teal,'metal')
   solid(x,z,.158,.158,y,y+.857)
  }
 }
 van(29.22,b,-104.564,pi*.5)
 parkBike(51.199,b,-102.662,0xa05337,-.018,true)
 island(54.501,b,-104.827,2.183,4.966)
 addTree(54.435,b+.292,-104.743,.954)
 island(45.43,b,-105.678,2.114,3.401,0x3d6c55)
 addTree(45.556,b+.304,-105.511,.825)
 // High ward block and a projecting vertical run of shaded lift windows.
 B(40.469,16.077,-122.33,30.954,15.842,27.267,0xdde2d4,'wall')
 for(let s of [-1,1]){
  const z=-122.327+s*13.675
  for(let j=0;j<5;j++){
   const y=9.978+j*3.053
   B(40.47,y,z,30.997,2.156,.109,steelblue,'metal')
   for(let k=0;k<13;k++){
    let x=26.578+k*2.316
    B(x,y,z+.095*s,2.173,1.927,.126,r()>.641?0x7e9691:0x587980,'bay')
    for(let w of [-1,1])B(x+1.113*w,y,z+s*.21,.065,2.039,.267,white,'metal')
    B(x,y+.601,z+s*.192,2.213,.041,.047,steel,'metal')
    if((k+j)%5===2){
     B(x,y-.584,z+s*.297,1.42,.37,.328,0xaeafaa,'metal')
     for(let i=0;i<5;i++)B(x,y-.71+.065*i,z+s*.493,1.273,.028,.044,slate,'metal')
    }
   }
   B(40.478,y-1.114,z+s*.146,31.029,.142,.733,white,'stone')
   B(40.49,y-1.296,z+s*.093,31.036,.248,.314,teal,'metal')
  }
 }
 for(let x of [25.058,55.882])for(let j=0;j<5;j++){
  for(let k=0;k<6;k++){
   B(x,10.027+j*3.057,-111.637-k*4.355,.24,1.986,2.95,0x73999e,'bay')
   B(x,10.027+j*3.057,-110.07-k*4.355,.445,2.281,.213,chalk,'stone')
  }
 }
 const a=49.364
 B(a,15.723,-108.481,5.117,16.972,2.021,teal,'metal')
 for(let k=0;k<3;k++){
  B(a+(k-1)*1.418,15.912,-107.356,1.328,16.072,.242,0x4e777f,'pane')
  for(let j=0;j<9;j++)B(a+(k-1)*1.418,8.273+j*1.893,-107.212,1.425,.038,.092,steel)
  B(a+(k-1)*1.418-.665,15.884,-107.147,.076,16.094,.342,white,'metal')
 }
 B(40.472,24.158,-122.101,31.68,.371,28.37,stone,'stone')
 B(40.472,24.424,-122.101,31.94,.188,28.54,teal,'metal')
 B(38.565,25.081,-118.897,14.699,1.707,7.883,steelblue,'metal')
 B(38.565,25.146,-109.17,16.711,2.346,.092,teal,'metal')
 relief(38.526,25.286,-108.943,12.937,1.65,.371,'岭北医院',white,0,411,.783)
 for(let x of [33.004,35.627,38.528,41.584,44.059])B(x,24.825,-109.467,.121,2.414,.597,iron,'metal')
 for(let j=0;j<3;j++)C(28.825+j*2.613,25.34,-131.496,1.163,2.13,steel,'metal')
 // Broad rain canopy and backlit fascia.
 B(40.366,8.249,-106.315,31.22,.799,4.952,teal,'metal')
 B(40.366,7.866,-105.446,31.199,.157,3.217,white,'metal')
 B(38.036,7.629,-105.137,14.47,.427,6.622,white,'stone')
 B(38.036,7.604,-101.879,14.592,.349,.166,teal,'metal')
 for(let x of [33.664,43.483]){
  wall(x,b,-102.889,.534,3.997,.535,white,'stone')
  B(x,4.23,-102.881,.594,1.121,.594,teal,'metal')
  B(x,6.971,-102.897,.744,.872,.727,teal,'metal')
 }
 for(let j=0;j<5;j++){
  const x=32.63+2.759*j
  fluorescents(x,7.362,-104.588,1.551,pi/2,0xd7fce9,9.27)
 }
 B(38.577,7.623,-101.708,9.033,1.274,.171,0x246575,'metal')
 relief(38.506,7.649,-101.514,6.839,.76,.196,'岭北医院',white,0,485,.964)
 B(38.56,6.846,-107.101,3.664,.579,.242,slate,'metal')
 for(let x of [36.918,40.199])C(x,7.223,-107.137,.019,.503,slate)
 label(38.56,6.846,-106.925,3.621,.548,'门诊大厅','#eefff3','#1d646e',0,'OUTPATIENTS')
 label(28.453,8.294,-103.805,5.642,.817,'急 诊　 24 H','#fff8ed','#b64737',0,'EMERGENCY')
 label(50.51,8.294,-103.805,5.614,.823,'住 院 部','#f4fff8','#205466',0,'INPATIENTS')
 flush('Ridge Hospital • wards and vehicle court',true,41)
}
const chalk=0xf1e9db
export function hospital(){
 structure();reception();detail('Ridge Hospital • lobby',40,-113,65);wards(cabinet)
}

const oak=0xf8e4ca
function wayfinding(x,z,w,title,en,tone='#28636b',s=1,y=3.105){
 const h=f+y
 B(x,h,z,w,.496,.108,slate,'metal')
 label(x,h,z+.061*s,w-.025,.487,title,'#eefff9',tone,s===1?0:pi,en)
 for(let e of [-1,1])C(x+w*.412*e,h+(4.141-y)*.5,z,.013,4.182-y,steel,'metal')
 practical(x,h+.177,z+.072*s,0xebffff,3.51,2.84,.33,.121)
}
function cabinet(x,z,s){
 // White enamel cabinets with shallow drawers, a pull rail, and a timber top.
 const d=.672,h=.781
 B(x,f+.409,z,.788,h,d,enamel,'metal')
 B(x,f+.826,z,.816,.074,d+.059,oak,'oak')
 for(let j=0;j<3;j++){
  let y=f+.197+j*.228
  B(x,y,z+s*.346,.738,.206,.027,0xf9f4dc,'flat')
  B(x,y+.038,z+s*.37,.222,.039,.031,slate,'metal')
  B(x,y+.035,z+s*.389,.203,.027,.046,steel,'metal')
 }
 solid(x,z,.789,d,f,f+.808)
}
function dispensing(){
 // East pharmacy. Clear service gaps between the wired panels.
 const x=51.436
 wall(x,f,-116.116,8.533,1.027,.788,teal,'metal')
 B(x,f+1.081,-116.116,8.711,.09,.921,white,'stone')
 for(let j=0;j<3;j++){
  const u=x-2.779+j*2.779
  B(u,f+2.021,-116.144,2.749,1.044,.038,0xb9d0d9,'clear')
  B(u-1.344,f+1.922,-116.12,.083,1.652,.1,steel,'metal')
  B(u,f+2.496,-116.123,2.766,.066,.121,steel,'metal')
  B(u,f+2.784,-116.216,2.527,.374,.227,teal,'metal')
  label(u,f+2.778,-116.09,2.451,.365,['取药窗口　01','取药窗口　02','用药咨询　03'][j],'#ffffff','#166c68',0,j<2?'DISPENSARY':'INFORMATION')
  label(u,f+1.902,-116.104,.829,.291,'请 排 队','#2d6572','#e3efe8',0,'PLEASE QUEUE')
  deskPC(u+.803,f+1.132,-116.101,-1)
  for(let i=0;i<3;i++){
   const t=-115.99+i*.117
   B(u-.491,f+1.186,t,.198,.104,.108,i%2?white:aqua,'flat')
   B(u-.497,f+1.213,t,.2,.032,.11,i%2?orange:teal,'flat')
  }
  const shelf=-120.668
  rack(u,f,shelf,2.747,2.428,.612)
  B(u,f+2.62,shelf,2.693,.107,.699,teal,'metal')
  for(let k=0;k<4;k++)for(let q=0;q<3;q++){
   let v=u+.345*(k-1.5),height=f+2.801+.157*q
   B(v,height,shelf,.283,.147,.456,enamel,'metal')
   B(v,height+.017,shelf+.237,.294,.036,.012,teal,'metal')
  }
 }
 B(x,f+3.466,-116.141,8.596,.825,.3,white,'metal')
 relief(x,f+3.475,-115.911,2.453,.55,.109,'药房',teal,0,628)
 lined(51.548,f,-121.329,8.432,4.173,.176,white,teal)
 fieldStop(51.44,f+1.84,-115.779,'Check collection numbers',({toast,sound})=>{
   sound('request');toast('Now serving 037 at window two. Keep your paper ticket.',3800)
 })
}
function reception(){
 // The waiting room has a clear aisle from the sensor doors to the ward.
 for(let [a,c]of [[25.27,32.432],[34.728,43.088]]){
  lined((a+c)/2,f,-121.376,c-a,4.169,.208,white,aqua)
 }
 lined(43.244,f,-118.845,.251,4.169,5.341,white,aqua)
 // Registration island.
 wall(38.997,f,-116.602,7.695,.97,1.127,0x73a9ab,'wall')
 B(39.009,f+1.012,-116.592,7.933,.116,1.318,ivory,'stone')
 for(let i=0;i<49;i++){
  const x=35.256+.156*i
  B(x,f+.524,-116.008,.149,.761,.097,i%3?0x89b6b7:0x9abfbd,'metal')
 }
 B(38.983,f+.556,-115.931,3.519,.522,.059,teal,'metal')
 label(38.982,f+.554,-115.897,3.461,.488,'咨 询 服 务 台','#f4fff6','#1b6165',0,'PATIENT SERVICES')
 for(let [j,x]of [36.843,40.839].entries()){
  deskPC(x,f+1.08,-116.569,-1)
  for(let i=0;i<4;i++){
   const u=x-.673+i*.096
   B(u,f+1.177,-116.803,.072,.181,.248,i%2?steelblue:teal,'metal')
   B(u,f+1.229,-116.672,.041,.034,.025,white)
  }
  paper(x+.568,f+1.081,-116.371,.267)
  cabinet(x,-120.643,1)
 }
 clock(39.372,f+3.096,-121.144,.407,16,47)
 for(let x of [37.823,40.925])bulletin(x,f+2.106,-121.198,2.182,1.324,1,jade)
 // Red characters on the old dot-matrix call display.
 B(38.923,f+2.953,-116.944,6.934,.577,.195,shade,'metal')
 label(38.923,f+2.949,-116.836,6.819,.514,'内科 ０３７　外科 ０２５　急诊 ０１１','#f9513f','#1b2024',0,'PLEASE KEEP YOUR TICKET　　·　　16.47')
 for(let x of [35.653,42.247])C(x,f+3.73,-116.938,.024,1.006,iron,'metal')
 for(let z of [-109.747,-111.236,-113.572,-115.076]){
  waiting(29.819,f,z,7,pi,blue)
  if(z> -114){waiting(49.416,f,z,3,pi,blue);waiting(53.185,f,z,3,pi,blue)}
 }
 waiting(26.109,f,-117.663,4,pi/2,blue)
 for(let [x,z] of [[26.206,-109.171],[53.977,-109.791],[28.537,-120.373],[42.789,-115.543]]){
  model('potted_plant_04',x,f,z,1.464)
  solid(x,z,.472,.52,f,f+1.272)
 }
 for(let [a,id]of [[32.051,1],[45.829,2]]){
  const z=-114.419
  I('round',a,f+.779,z,.578,1.47,.549,stone,'metal')
  B(a,f+.687,z+.258,.525,.553,.091,teal,'metal')
  B(a,f+1.222,z+.19,.516,.423,.149,shade,'metal',-.066)
  label(a,f+1.207,z+.301,.461,.369,'取 号','#f5fcdc','#176e81',0,'QUEUE')
  B(a,f+.862,z+.329,.32,.065,.069,slate,'metal')
  B(a,f+.841,z+.424,.185,.018,.189,white,'flat',.163)
  solid(a,z,.59,.662,f,f+1.611)
  fieldStop(a,f+1.197,z+.293,'Take a visitor slip',({talk,sound})=>{
   sound('request')
   return talk({job:'Registration',name:'Visiting hours',text:'A note was left for the photographer in Room 1. Walk past the blue benches, turn into the ward and keep left. The brass frame near the first bed needs a picture of the sea.'})
  },1.888)
 }
 wayfinding(33.396,-115.141,2.492,'↑　住院部','INPATIENT WARD')
 wayfinding(45.416,-114.53,2.814,'药 房　→','PHARMACY')
 wayfinding(33.587,-121.361,2.353,'病 房　01 – 04','ROOMS 01 – 04')
 wayfinding(38.47,-110.835,4.27,'急诊  ←　　　→  门诊','EMERGENCY　　 OUTPATIENTS')
 for(let x of [28,32,36,40,44,48,52])for(let z of [-111,-115,-119,-123])fluorescents(x,f+4.008,z,1.913,0,0xeafff7,6.261)
 for(let x of [29.932,37.62,46.21]){
  B(x,f+.029,-123.596,2.127,.048,2.273,slate,'metal')
  B(x,f+.046,-123.591,2.066,.026,2.209,aqua,'metal')
  for(let i=0;i<2;i++)B(x,f+.071,-123.621,(i?1.337:.34),.021,(i?.337:1.337),teal,'metal')
 }
 dispensing()
}
const jade=0x4d7d79
