import {T,scene,pi,v} from './engine.js'
import {fabricate} from './fabricate.js'
// A step-through roadster. Axles run along local X. The fork, brake levers,
// handlebars and wire basket share a steering pivot just behind the front hub.
const nickel=0xbabab1,steel=0x666f70,iron=0x283134,rubber=0x1b1a21,chrome=0xe6e7df
const bronze=0xaa7344,leather=0x603f31,amber=0xffb151,ivory=0xead8ad,red=0xea422f
const axle=[0,pi/2,0],grip=[0,0,pi/2]
const frameCache=new Map()
let rolling,drive,pedal
function wheel(){
 const {rod,hoop,box,mesh}=fabricate()
 hoop(0,0,0,.313,.025,rubber,axle,64)
 hoop(0,0,0,.291,.009,nickel,axle,64)
 for(let s of [-1,1]){
  hoop(.022*s,0,0,.306,.0032,ivory,axle,52)
  hoop(.013*s,0,0,.293,.0021,steel,axle,52)
 }
 rod([-.081,0,0],[.081,0,0],.031,nickel,true)
 for(let j=0;j<32;j++){
  const a=j*pi/16.,s=j%2?1:-1,t=a+(j%4<2?.47:-.47)
  rod([s*.039,.031*Math.cos(t),.031*Math.sin(t)],[0,.29*Math.cos(a),.29*Math.sin(a)],.00162,nickel)
 }
 rod([0,.272,0],[0,.301,0],.004,rubber,true)
 box(0,-.193,.079,.013,.031,.074,amber,[-.387,0,0])
 return mesh('City rim • spokes and whitewall')
}
function driveParts(){
 const g=fabricate()
 g.rod([-.111,0,0],[.111,0,0],.022,steel,true)
 for(let s of [-1,1]){
  g.rod([s*.091,0,0],[s*.103,s*.154,0],.013,chrome,true)
  g.rod([s*.102,s*.154,0],[s*.168,s*.154,0],.011,nickel,true)
  g.rod([.078,0,0],[.078,s*.092,0],.0079,nickel)
  g.rod([.078,0,0],[.078,0,s*.093],.0079,nickel)
 }
 g.hoop(.078,0,0,.092,.008,steel,axle,36)
 drive=g.mesh('Forged crank')
 const b=fabricate()
 b.round(0,0,0,.101,.034,.09,iron)
 for(let s of [-1,1])b.box(0,0,s*.045,.073,.013,.004,amber)
 pedal=b.mesh('Reflective pedal')
}
function frame(body){
 const {rod,box,round,orb,hoop,curve,mesh}=fabricate()
 const crank=[0,.303,-.027],head=[0,.794,.421]
 rod(crank,[0,.781,-.176],.024,body,true)
 rod([0,.744,-.165],[0,.884,-.21],.016,nickel,true)
 rod([0,.753,-.165],[0,.78,-.176],.028,steel,true)
 curve([crank,[0,.391,.182],[0,.524,.324],[0,.73,.448]],.038,body)
 rod([0,.592,.367],[0,.616,.381],.041,ivory)
 rod([0,.61,.38],[0,.627,.394],.041,red)
 curve([[0,.51,-.091],[0,.548,.076],[0,.658,.281],head],.0137,body)
 rod([0,.608,.461],[0,.866,.403],.027,body,true)
 rod([0,.823,.412],[0,.855,.405],.029,bronze,true)
 for(let s of [-1,1]){
  let rear=[s*.054,.338,-.54]
  rod(rear,[s*.02,.744,-.164],.012,body,true)
  rod(rear,[s*.022,.303,-.027],.012,body,true)
  rod(rear,[s*.063,.735,-.76],.0085,steel)
  rod(rear,[s*.071,.735,-.475],.0085,steel)
  rod([s*.078,.739,-.79],[s*.078,.739,-.298],.0096,body)
  rod([s*.078,.739,-.298],[s*.02,.729,-.17],.007,steel)
  rod(rear,[s*.044,.489,-.857],.0043,nickel)
  orb(s*.055,.844,-.262,.028,.034,.032,iron)
 }
 // Fitted mudguard, rack with sprung cargo clamp and chain guard.
 curve(Array.from({length:13},(_,j)=>[0,.338+.361*Math.sin(-.095+j*.245),-.54-.361*Math.cos(-.095+j*.245)]),.021,body,25)
 for(let j=0;j<9;j++)rod([-.077,.738,-.783+j*.059],[.077,.738,-.783+j*.059],.006,steel)
 curve([[-.052,.74,-.406],[-.052,.768,-.678],[0,.765,-.727],[.052,.768,-.678],[.052,.74,-.406]],.006,nickel)
 round(0,.724,-.802,.151,.072,.057,iron)
 round(0,.725,-.832,.108,.048,.018,red)
 round(0,.311,-.889,.079,.092,.044,rubber)
 hoop(.078,.338,-.54,.047,.007,iron,axle,24)
 for(let s of [-1,1])rod([.078,.338+s*.046,-.54],[.078,.303+s*.093,-.027],.0067,iron)
 round(.076,.393,-.296,.033,.041,.513,body)
 orb(0,.881,-.237,.102,.049,.122,leather)
 orb(0,.887,-.153,.052,.034,.094,leather)
 curve([[-.09,.872,-.208],[-.084,.874,-.304],[0,.871,-.349],[.084,.874,-.304],[.09,.872,-.208]],.0055,bronze)
 for(let x of [-.055,0,.055])orb(x,.89,-.325+Math.abs(x)*.317,.006,.006,.006,nickel)
 return mesh('Painted step-through frame')
}
function fork(body){
 const {rod,box,round,orb,hoop,curve,mesh}=fabricate()
 rod([0,.823,0],[0,1.052,-.044],.019,chrome,true)
 rod([0,1.052,-.044],[0,1.09,-.079],.021,nickel,true)
 rod([0,.746,.03],[0,.866,0],.031,body,true)
 curve([[0,.534,-.186],[0,.656,-.097],[0,.699,.124],[0,.657,.269],[0,.572,.424]],.021,body,22)
 rod([0,.779,.337],[0,.997,.392],.016,nickel)
 rod([0,.75,.038],[0,.751,.316],.014,steel)
 for(let s of [-1,1]){
  curve([[s*.05,.338,.129],[s*.046,.434,.078],[s*.045,.662,.027],[0,.752,.021]],.0148,body)
  rod([s*.054,.338,.131],[s*.122,.749,.29],.0065,chrome)
  curve([[0,1.09,-.079],[s*.174,1.091,-.078],[s*.225,1.108,-.116],[s*.242,1.109,-.243]],.0138,chrome)
  rod([s*.233,1.113,-.16],[s*.248,1.105,-.282],.0207,leather,true)
  rod([s*.234,1.099,-.167],[s*.285,1.068,-.247],.0063,chrome,true)
  curve([[s*.214,1.076,-.118],[s*.178,.912,.023],[s*.056,.804,-.061],[0,.701,.026]],.0037,iron)
 }
 // A lattice basket, front reflectors and a bell with a little thumb tab.
 round(0,.749,.226,.287,.016,.273,iron)
 for(let j=0;j<7;j++){
  let a=j/6,w=.142+.055*a,d=.136+.032*a,y=.756+a*.244
  for(let s of [-1,1]){
   rod([-w,y,.226+d*s],[w,y,.226+d*s],j===6?.0061:.003,iron)
   rod([w*s,y,.226-d],[w*s,y,.226+d],j===6?.0061:.003,iron)
  }
 }
 for(let i=-4;i<=4;i++)for(let s of [-1,1]){
   rod([i*.0355,.751,.226+.136*s],[i*.04925,1,.226+.168*s],.003,iron)
   rod([s*.142,.751,.226+i*.034],[s*.197,1,.226+i*.042],.003,iron)
 }
 rod([0,.906,.354],[0,.906,.392],.055,steel,true)
 rod([0,.906,.392],[0,.906,.405],.043,0xffdda2,true)
 orb(.179,1.123,-.097,.037,.032,.038,0xc5994b)
 rod([.157,1.118,-.118],[.133,1.11,-.158],.008,iron)
 return mesh('Fork • wire basket and bell')
}
export function bicycle(colour){
 if(!rolling){rolling=wheel();driveParts()}
 if(!frameCache.has(colour))frameCache.set(colour,[frame(colour),fork(colour)])
 let [base,handle]=frameCache.get(colour).map(o=>o.clone())
 let root=new T.Group(),back=rolling.clone(),front=rolling.clone(),pedals=[pedal.clone(),pedal.clone()],ax=drive.clone()
 root.name='Egret Ward • city bicycle'
 root.add(base,back,handle,ax,...pedals);handle.add(front)
 back.position.set(0,.338,-.54);handle.position.z=.421;front.position.set(0,.338,.129)
 ax.position.set(0,.303,-.027)
 scene.add(root)
 function pose(turn,spin,crank){
   back.rotation.x=front.rotation.x=spin
   handle.rotation.y=turn;ax.rotation.x=crank
   for(let [j,p]of pedals.entries()){
    let s=j?1:-1
    p.position.set(.151*s,.303+s*.154*Math.cos(crank),-.027+s*.154*Math.sin(crank))
   }
 }
 pose(0,0,1.16)
 return {root,pose,pedals,handle}
}
