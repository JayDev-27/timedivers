// Long-wheelbase medical or commercial van. Local front +Z. Retain real
// road clearance at the bumpers, a stepped sill and an inset wheel well.
import {T,pi,scene,solid,label,nocturne,practical,texture,light} from './engine.js'
import {fabricate} from './fabricate.js'
import {softShade} from './actor.js'
import {animateNear} from './fieldwork.js'
const ink=0x20292f,mud=0x1b2026,border=0x36464f,chrome=0xc4c9c9,glass=0x476175
const pearl=0xe4eadd,amber=0xf18223,red=0xb71d25
let wheelform=null
function roadWheel(){
 const g=fabricate(),axle=[0,pi*.5,0]
 g.hoop(0,0,0,.251,.099,mud,axle)
 g.rod([-.085,0,0],[.085,0,0],.213,0x343843,true)
 for(let s of [-1,1]){
  g.hoop(s*.081,0,0,.212,.013,chrome,axle)
  g.hoop(s*.101,0,0,.268,.004,0x343539,axle,38)
  g.rod([s*.081,0,0],[s*.109,0,0],.171,0x85929b,true)
  g.rod([s*.109,0,0],[s*.117,0,0],.076,chrome,true)
  for(let j=0;j<8;j++){
   const a=j*pi*.25
   g.orb(s*.109,.124*Math.cos(a),.124*Math.sin(a),.01,.023,.035,border,[a,0,0])
   g.orb(s*.119,.051*Math.cos(a),.051*Math.sin(a),.008,.01,.01,ink)
  }
 }
 for(let k=0;k<40;k++){
  let a=pi*k/20
  g.box(0,.347*Math.cos(a),.347*Math.sin(a),.148,.008,.019,0x12161b,[a,0,0])
 }
 return g.mesh('Service wheel')
}
const models=new Map()
function coachwork(col,med){
 const key=String(col)+med
 if(models.has(key))return models.get(key)
 const g=fabricate(),{round,box,curve,rod,orb}=g
 const body=med?pearl:0xece4d8
 round(0,.348,0,1.485,.224,4.973,ink)
 round(0,.966,-.069,1.896,.752,5.179,body)
 round(0,1.578,-.979,1.936,1.604,3.448,body)
 round(0,1.264,1.062,1.924,.327,1.229,body)
 round(0,2.179,.773,1.905,.242,1.399,body,[-.004,0,0])
 round(0,2.339,-.645,1.753,.136,3.716,body)
 for(let i of [-1,1])box(i*.642,2.409,-.617,.034,.025,3.467,chrome)
 for(let a of [-1,1]){
  // Axle relief rings, rear and front splash guards.
  for(let z of [-1.671,1.649]){
   const aa=[]
   for(let j=0;j<=18;j++){
    const w=-.072+j*.183
    aa.push([a*.934,.329+Math.sin(w)*.456,z+.447*Math.cos(w)])
   }
   curve(aa,.026,border,20)
   rod([a*.969,.317,z],[a*.984,.317,z],.415,0x10161c,true)
   box(a*.858,.253,z-.393,.151,.29,.048,mud)
  }
  for(let [z,d] of [[-2.288,.491],[0,2.418],[2.236,.348]])round(a*.868,.541,z,.164,.372,d,body)
  round(a*.884,.378,-.018,.211,.122,2.263,border)
  box(a*.978,.959,-.438,.027,.17,4.262,col)
  box(a*.973,.847,-.427,.027,.025,4.337,col)
  box(a*.951,.656,-.348,.033,.063,3.405,ink)
  box(a*.973,1.138,.428,.024,.067,.207,border)
  box(a*.987,1.149,.444,.014,.034,.184,chrome)
  // Inset cabin window and black rubbers.
  round(a*.911,1.677,1.007,.062,.768,.994,ink)
  round(a*.941,1.682,1.043,.017,.665,.833,glass)
  box(a*.919,1.634,1.691,.068,.734,.524,glass,[.303,0,0])
  rod([a*.879,1.293,2.09],[a*.861,2.142,1.382],.065,body,true)
  box(a*.922,1.69,1.573,.092,.811,.058,ink)
  round(a*.964,1.037,2.246,.026,.147,.198,amber)
  box(a*.965,1.702,-1.089,.033,.691,2.72,med?ink:body)
  if(med){
   for(let j=0;j<2;j++){
    round(a*.989,1.698,-1.748+j*1.304,.021,.575,1.263,glass)
    box(a*1.002,1.612,-1.754+j*1.307,.006,.362,1.262,0x9ab3bc)
   }
  }
  for(let v of [-2.332,-1.192,.279,.61])box(a*.977,1.461,v,.012,1.429,.012,0x809193)
  for(let j=0;j<4;j++)box(a*.966,1.349+.099*j,-2.514,.013,.045,.117,ink)
  for(let j=0;j<2;j++)box(a*.975,1.342+j*.038,-1.196,.016,.019,2.841,chrome)
  round(a*.916,1.293,1.08,.152,.093,.727,body)
  curve([[a*.924,1.174,1.721],[a*1.149,1.155,1.741],[a*1.171,1.368,1.758]],.026,border)
  round(a*1.16,1.398,1.752,.174,.331,.128,ink,[0,a*.214,0])
  round(a*1.166,1.401,1.731,.147,.276,.11,0x889dad,[0,a*.214,0])
  // Swing-out rear doors.
  round(a*.429,1.389,-2.646,.817,1.722,.061,body)
  round(a*.421,1.718,-2.683,.67,.605,.034,ink)
  round(a*.422,1.718,-2.703,.607,.547,.013,glass)
  box(a*.422,.919,-2.687,.81,.197,.031,col)
  round(a*.866,1.249,-2.647,.142,.67,.049,red)
  box(a*.866,1.34,-2.673,.117,.154,.025,amber)
  box(a*.866,1.061,-2.672,.116,.117,.026,pearl)
  round(a*.674,1.083,2.462,.444,.221,.163,chrome)
  for(let t of [.539,.735])orb(a*t,1.118,2.544,.075,.063,.017,0xf4f5d7)
  round(a*.79,.717,2.512,.134,.087,.051,0xf1dfae)
 }
 // Raked split windshield and wipers.
 round(0,1.713,1.734,1.761,1.094,.112,ink,[-.687,0,0])
 round(0,1.701,1.817,1.642,1.002,.036,0x506b7e,[-.687,0,0])
 box(0,2.003,1.589,1.637,.134,.03,border,[-.687,0,0])
 for(let x of [-.691,.069]){
  rod([x,1.318,2.18],[x+.374,1.426,2.081],.014,mud,true)
  rod([x+.097,1.411,2.096],[x+.713,1.439,2.077],.013,mud,true)
 }
 round(0,1.255,2.163,1.886,.178,.804,body,[.116,0,0])
 round(0,.824,2.514,1.856,.197,.211,border)
 round(0,.523,2.489,1.807,.188,.249,border)
 round(0,1.031,2.551,.852,.364,.128,ink)
 for(let i=0;i<4;i++)box(0,.926+i*.069,2.619,.773,.014,.018,chrome)
 box(0,.681,2.608,.697,.167,.029,0x2a527c)
 for(let i=-3;i<=3;i++)box(i*.078,.675,2.629,.038,.085,.024,pearl)
 round(0,.48,-2.62,1.912,.208,.322,border)
 round(.139,1.182,-2.701,.156,.076,.046,mud)
 if(med){
  round(0,2.398,.945,1.293,.142,.228,steel)
  round(0,2.461,.956,1.261,.149,.218,red)
  round(-.318,2.471,.956,.61,.154,.221,0x27669b)
  round(0,2.482,.956,.314,.151,.231,pearl)
  round(0,2.487,-.757,.836,.28,1.229,pearl)
  for(let i=0;i<9;i++)box(0,2.629,-1.201+.069*i,.64,.012,.026,border)
 }
 const shell=g.mesh(med?'Ridge • ambulance':'Neighbourhood delivery van')
 models.set(key,shell)
 return shell
}
const steel=0x878f98
export function van(x,y,z,yaw,med=true,colour=0x226d85){
 const main=new T.Group();main.position.set(x,y,z);main.rotation.y=yaw
 main.add(coachwork(colour,med).clone());scene.add(main)
 wheelform??=roadWheel()
 for(let a of [-1,1])for(let w of [-1,1]){
  let o=wheelform.clone();o.position.set(.969*a,.348,w>0?1.649:-1.671)
  main.add(o)
 }
 for(let s of [-1,1])label(x+s*Math.cos(yaw)*1.006-.533*Math.sin(yaw),y+1.164,z-s*Math.sin(yaw)*1.006-.533*Math.cos(yaw),1.97,.232,med?'急 救   1 2 0':'鹭 湾   快 递',med?'#1c5668':'#7a3a24','#e5ede0',yaw+s*pi*.5,'','Arial')
 main.userData.detail=[x,z,109]
 softShade(x,y+.031,z,3.449,7.022,.512).rotation.y=yaw
 const w=Math.abs(Math.sin(yaw)),d=Math.abs(Math.cos(yaw))
 solid(x,z,2.119*d+w*5.171,2.119*w+d*5.171,y,y+2.381)
 return main
}
