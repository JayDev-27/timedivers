// A public footbridge built around a retired overhead travelling crane.
// The loading deck stands beside the old passenger siding on a sloping quay.
import {T,pi,scene,clamp,v,B,C,S,line,instance as I,solid,practical,model,label,flush} from './engine.js'
import {pad} from './salt.js'
import {footbridge,craneKit} from './hoist.js'
import {height,foundation,cable,ramp} from './quarter.js'
import {wall,disk,hoop,detail,iron,steel} from './props.js'
import {landing,stairs} from './portals.js'
import {seat} from './addresses.js'
import {fieldStop} from './fieldwork.js'
import {verge} from './understory.js'
const X=269.44,H=4.765,W=266.617,E=272.36,A=13.017,L=41.163
const red=0xe96232,green=0x457673,teal=0x4b828e,navy=0x334a56,bolt=0xbdc5b9,base=0x9a9583,oxide=0x7c3a2d,yellow=0xf2ad44,cream=0xe7deb8,tar=0x263238
const paint=0xa2bec3,river=0x5d7382,beam=0x839f9f,gray=0x98a49e,steelBlue=0x587380
const ground=-.223
export {footbridge}
function angleRail(ax,az,bx,bz,y=H,open=false){
 const length=Math.hypot(bx-ax,bz-az)
 if(length<.04)return
 const n=Math.ceil(length/1.792),dx=bx-ax,dz=bz-az
 for(let h of [.098,.407,.967,1.021]){
  const size=h<.3?.043:h<.8?.019:h<1?.028:.044
  line([ax,y+h,az],[bx,y+h,bz],size,h<.3?steelBlue:h<.8?iron:gray,h<.3?'plate':'metal',h<.3)
 }
 for(let i=0;i<=n;i++){
  let t=i/n,u=ax+dx*t,z=az+dz*t
  C(u,y+.519,z,.034,1.033,steelBlue,'metal')
  B(u,y+.035,z,.147,.074,.158,oxide,'metal')
  if(i&&(!open||i%2)){
   const s=i%2===1?.5:-.5
   let a=i%2?u:u-dx/n,b=i%2?z:z-dz/n
   line([a,y+.127,b],[a-dx*s*2/n,y+.904,b-dz*s*2/n],.022,steel,'metal')
  }
 }
 solid((ax+bx)*.5,(az+bz)*.5,Math.abs(dx)+.094,Math.abs(dz)+.094,y,y+1.08)
}
const data=[
 [265.473,13.413,22.857,ground,27],
 [273.463,40.644,30.128,-.791,30]
]
const width=2.163
function steps(x,start,end,lo,n){
 const sign=Math.sign(end-start),length=Math.abs(end-start),rise=H-lo
 const treadHeight=(u,z)=>lo+rise*clamp((z-start)/(end-start))
 const t0=Math.min(start-sign*.16,end+sign*.095),t1=Math.max(start-sign*.16,end+sign*.095)
 ramp(x-width/2,t0,x+width/2,t1,treadHeight)
 stairs([x-width/2,t0,x+width/2,t1],footbridge,start,end)
 for(let j=0;j<n;j++){
  const h=lo+(j+1)*rise/n,z=start+(j+.5)*(end-start)/n
  B(x,h-.058,z,width,.114,length/n+.016,0x99b4c0,'plate')
  B(x,h-.021,z-sign*.162,width,.043,.047,j%4===0?yellow:bolt,'metal')
  for(let d of [-1,1]){
   let u=x+d*(width/2-.053)
   B(u,h-.083,z,.14,.302,.421,navy,'metal')
   solid(u,z,.103,.422,h-.547,h+1.045)
   if(j%3===0||j===n-1){
    C(u,h+.438,z,.032,1.166,steelBlue,'metal')
    C(u,h+.029,z,.06,.12,oxide,'metal')
   }
   // Reflectors are attached to every fourth riser, never left floating over a tread.
   if(j%4===0)B(u-d*.051,h+.048,z,.056,.071,.146,0xf3923f,'glow')
  }
 }
 for(let s of [-1,1]){
  let u=x+s*(width/2-.053)
  for(let [h,r]of [[-.267,.119],[.496,.026],[1.069,.041]]){
   line([u,lo+h,start],[u,H+h,end],r,h<0?navy:h>.9?yellow:bolt,h>0?'metal':'plate',h<0)
  }
  for(let i=1;i<=3;i++){
   const z=start+(end-start)*i/4,base=treadHeight(x,z)
   B(u,(base+lo)/2-.316,z,.122,base-lo+.325,.151,teal,'metal')
  }
 }
 const z=(start+end)*.5
 B(x,(lo+H)*.5-.179,z,width,.16,Math.hypot(rise,length),steelBlue,'plate',-Math.atan(rise/(end-start)))
}
function access(){
 landing(footbridge,H,[264.311,A,10.268,L-A],(x,z)=>{
   if(x<W)return z>22.856&&z<27.364
   if(x>E)return z>25.872&&z<30.129
   return true
 })
 for(let d of data)steps(...d)
 for(let [x,z,w,d]of [[X,(L+A)*.5,E-W,L-A],[265.481,25.1,2.307,4.495],[273.431,27.995,2.253,4.282]]){
  B(x,H-.163,z,w,.323,d,paint,'plate')
  B(x,H-.337,z,w+.027,.163,d+.037,iron,'metal')
 }
 for(let [x,a,b]of [[W,A,22.851],[W,27.312,L],[E,A,25.89],[E,30.133,L],[264.39,22.812,27.297],[274.503,25.881,30.141]])angleRail(x,a,x,b)
 for(let [a,b,z]of [[W,E,A+.04],[W,E,L-.029],[264.392,W,27.304],[E,274.511,25.913]])angleRail(a,z,b,z)
 for(let s of [-1,1]){
  B(X+s*2.47,H+.004,27.104,.131,.009,27.983,0xd19a46,'metal')
  B(X+s*2.343,H+.005,27.104,.031,.012,27.986,cream,'metal')
  B(X+s*1.317,H+.008,27.104,.062,.028,27.987,iron,'metal')
 }
 for(let k=0;k<=12;k++){
  let z=13.324+2.267*k
  B(X,H+.004,z,5.639,.013,.017,0x454441,'metal')
  for(let d of [-1,1])for(let t of [1.434,2.267])disk(X+d*t,H+.011,z,.019,.012,steel,'metal')
 }
 // The lean-to shades arrivals at the top where the operators worked.
 for(let s of [-1,1]){
  const u=265.473+.914*s
  for(let z of [23.322,26.762])B(u,H+1.494,z,.149,3.017,.142,green,'oxide')
  for(let z of [23.322,26.762])solid(u,z,.141,.145,H,H+3.03)
  B(u,H+2.958,25.041,.165,.178,4.187,navy,'metal')
 }
 B(265.465,H+3.142,25.051,2.787,.162,4.168,cream,'boxcar',0,0,.092)
 B(265.459,H+2.881,25.147,.236,.089,1.404,0xffefd1,'glow')
 practical(265.461,H+2.804,25.157,0xffce83,17.364,5.174,.698,.098)
 wall(265.522,H,26.397,1.521,.89,.547,navy,'oxide')
 B(265.522,H+.963,26.394,1.588,.183,.627,gray,'metal',.196)
 for(let s of [-1,1])for(let j=0;j<3;j++){
  let x=265.522+s*(.134+.204*j)
  C(x,H+1.092,26.394,.062,.063,j===2?red:j===1?yellow:green,'metal')
  B(x,H+1.151,26.559,.115,.085,.117,j===0?cream:tar,j===0?'glow':'metal')
 }
 B(265.46,H+1.792,26.764,1.699,.626,.117,tar,'metal')
 label(265.46,H+1.799,26.686,1.566,.507,'行 车 操 作 台','#ffdf83','#223437',pi,'OVERHEAD CRANE   /   02')
}

function upright(x,y,z,h,c){
 const b=.41
 B(x,y+h*.5,z,.163,h,b,c,'plate')
 for(let k of [-1,1]){
  B(x,y+h*.5,z+k*.188,.443,h,.056,c,'plate')
  B(x,y+h*.5,z+k*.22,.117,h,.034,oxide,'metal')
  for(let t of [.264,h-.297])for(let j of [-1,1]){
   disk(x+.132*j,y+t,z+k*.234,.039,.061,bolt,'metal',pi/2)
  }
 }
}
function hazard(x,y,z,w=1.2,rot=0){
 B(x,y,z,w,.222,.032,tar,'metal',0,rot)
 const c=Math.cos(rot),s=Math.sin(rot)
 for(let i=0;i<Math.floor(w/.273);i++){
   const a=(i+.5)*.273-w/2
   B(x+a*c+.029*s,y,z-a*s+.029*c,.145,.232,.029,yellow,'metal',0,rot,-.447)
 }
}
function undercroft(){
 const y=ground
 foundation([266.546,12.523,5.875,27.761],y-.201)
 pad(X,y,26.36,5.849,27.624,0xb6af96,'stone',1.267)
 // The stepped toe on the back edge joins the falling towpath.
 for(let j=0;j<4;j++){
  const z=40.314+j*.311
  B(X,y-.483-.145*(j+1),z,5.87,.957,.327,0x91a09a,'stone')
 }
 ramp(266.512,40.123,272.363,41.616,(_,z)=>y-.721*clamp((z-40.123)/1.429))
 for(let [i,z] of [13.618,21.221,28.731,35.611,39.785].entries()){
  B(X,H-.531,z,6.15,.51,.197,cream,'plate')
  for(let j of [H-.76,H-.307])B(X,j,z,6.185,.076,.494,0x81372a,'metal')
  B(X,H-.867,z,1.876,.132,.206,0xffdc97,'glow')
  practical(X,H-.981,z,0xffba62,16.751,6.175,.933,.113)
  for(let d of [-1,1]){
   const x=X+d*2.574
   wall(x,y,z,.717,.558,.765,0xc3b399,'stone')
   B(x,y+.583,z,.671,.069,.722,iron,'metal')
   for(let s of [-1,1])for(let q of [-1,1])C(x+s*.277,y+.621,z+.278*q,.041,.228,steel,'metal')
   upright(x,y+.584,z,H-.568-y,cream)
   solid(x,z,.487,.476,y,H-.331)
   line([x,H-1.786,z],[x-1.297*d,H-.534,z],.096,oxide,'metal',true)
   B(x,y+1.074,z,.468,.491,.481,0xc58e33,'metal')
   hazard(x,y+1.084,z-.266,.477,pi)
  }
 }
 // Long diagonal lattice under the deck, with open access to the freight tunnel.
 for(let d of [-1,1]){
  const x=X+d*2.55
  for(let h of [-.927,-.341])B(x,H+h,27.071,.263,.112,28.16,0x81372a,'metal')
  for(let j=0;j<32;j++)line([x,H-(j%2?.889:.42),13.064+j*.876],[x,H-(j%2?.42:.889),13.064+(j+1)*.876],.061,0x7a5c49,'metal',true)
  for(const [z0,z1]of (d>0?[[13.74,21.02],[29.008,35.466]]:[[21.427,28.481],[35.843,39.584]])){
   let z=(z1+z0)/2
   for(let [a,b]of [[z0,z1],[z1,z0]])line([x,y+.622,a],[x,H-.935,b],.102,oxide,'metal',true)
   solid(x,z,.194,z1-z0,y,H-.874)
  }
  for(let s of [1.61,1.926]){
   const u=X+d*s
   C(u,H-1.019,26.913,.082,27.104,steel,'plate',pi*.5)
   for(let i=0;i<13;i++)C(u,H-1.019,14.875+i*2.038,.102,.089,tar,'metal',pi*.5)
  }
  wall(X+d*2.893,y,32.483,.184,.274,15.304,base,'stone')
 }
 B(X,H-.582,13.311,4.874,.963,.129,0x266371,'metal')
 label(X,H-.562,13.232,4.767,.912,'东 货 场  /  二 号 吊 架','#ffecbc','#245567',pi,'EAST RAIL     •     FREIGHT GANTRY     02')
 for(let i=0;i<2;i++){
  let x=X-2.156+4.183*i
  B(x,H-.14,12.926,.412,.233,.318,iron,'metal')
  line([x,H-.001,13.331],[x,H-.192,12.931],.033,tar,'metal')
  B(x,H-.275,12.932,.303,.059,.216,0xffeaaa,'glow')
 }
 for(let z of [15.739,18.716,31.936,34.022,38.073]){
   let x=z>30?267.673:271.203
   const n=z===18.716?1:2
   for(let j=0;j<n;j++){
    B(x,y+.096+j*.896,z,1.137,.188,1.367,0xa07d5f,'wood')
    model('wooden_crate_01',x,y+.169+j*.896,z,.774,.031*j)
   }
   solid(x,z,1.136,1.354,y,y+n*.911)
 }
 for(let z of [24.666,25.415,26.25]){
  const x=267.519
  disk(x,y+.515,z,.347,.997,teal,'oxide')
  for(let h of [.045,.313,.767,.998])disk(x,y+h,z,.362,.032,gray,'metal')
  disk(x-.198,y+1.034,z,.051,.03,tar,'metal')
  solid(x,z,.637,.633,y,y+1.014)
 }
 model('industrial_storage_cart',271.09,y,36.948,1.235,1.386)
 solid(271.115,36.941,.912,1.664,y,y+1.28)
 model('metal_toolbox',271.294,y,32.547,.294,-.315)
 for(let j=0;j<2;j++){
  const u=271.971,z=13.115+j*.071
  B(u,y+2.346,z,.98,1.033,.066,j===0?tar:cream,'metal')
 }
 label(271.968,y+2.349,13.03,.922,.968,'上　层','#304344','#ecc13f',pi,'CRANE WALK   →')
 for(let j=0;j<6;j++)verge(264.425+.062*Math.cos(j),height(264.4,27.98+j*.955)-.089,27.98+j*.955)
}
function elevator(){
 const y=H
 // The massive portal at the far end, high crane tracks and a corrugated headhouse.
 for(let d of [-1,1]){
  const x=X+d*2.556
  for(let z of [26.642,39.588]){
   upright(x,H,z,5.623,0xe28661)
   solid(x,z,.463,.421,H,H+5.625)
   B(x,H+.117,z,.688,.217,.772,0x635c4e,'plate')
   for(let s of [-1,1])for(let q of [-1,1])C(x+.273*s,H+.22,z+.29*q,.038,.124,bolt,'metal')
   for(let h of [.351,4.526,5.469])B(x,H+h,z,.571,.167,.579,tar,'metal')
   if(z>36)line([x,H+4.019,z],[X+d*1.574,H+5.473,z],.115,red,'plate',true)
  }
  for(let h of [5.609,6.164])B(x,H+h,33.031,.466,.138,14.927,0x8e4031,'metal')
  B(x,H+5.865,33.027,.226,.61,14.924,0xe79d76,'plate')
  B(x,H+6.234,33.036,.137,.114,14.626,bolt,'metal')
  for(let k=0;k<12;k++){
   let z=26.72+1.142*k
   B(x,H+5.887,z,.428,.494,.057,oxide,'metal')
   B(x,H+5.585,z,.311,.043,.175,k%2===0?gray:yellow,'metal')
  }
  for(let q of [-1,1]){
   let z=q<0?26.687:39.602
   line([x,H+3.804,z],[x,H+5.786,z-q*1.828],.124,0xee854a,'plate',true)
   B(x,H+6.455,z,.542,.362,.371,tar,'metal')
   C(x,H+6.684,z,.103,.23,0xed5224,'glow')
  }
  for(let h of [4.874,5.129])cable([x-d*.087,H+h,26.681],[x-d*.087,H+h,39.689],.648,.017,tar)
  line([x,H+.547,39.623],[x,H+5.412,37.14],.134,0xb15e3a,'metal',true)
  line([x,H+.547,39.623],[x,H+2.439,37.59],.098,oxide,'metal',true)
  solid(x,38.898,.344,1.855,H,H+4.762)
 }
 B(X,H+4.885,39.69,5.891,1.551,1.865,cream,'boxcar')
 for(let a of [-1,1]){
  B(X,H+4.899,39.68+a*.96,5.772,1.443,.129,cream,'boxcar')
  B(X,H+3.947,39.698+a*1.026,5.886,.257,.25,oxide,'metal')
  for(let i=-2;i<=2;i++){
   let u=X+1.133*i
   B(u,H+4.946,39.679+a*1.066,.967,.891,.097,iron,'metal')
   B(u,H+4.947,39.679+a*1.122,.873,.786,.088,0x87a5ae,'pane')
   B(u,H+4.951,39.679+a*1.189,.046,.856,.064,gray,'metal')
  }
  C(X+a*2.157,H+3.695,39.698,.107,.297,0xffc574,'glow')
  practical(X+a*2.149,H+3.516,39.479,0xffc678,26.627,7.853,.776,.223)
 }
 B(X,H+5.826,39.691,6.297,.205,2.576,steel,'plate')
 B(X,H+5.951,39.669,6.173,.084,2.518,0x492f2a,'metal')
 hazard(X,H+3.9,38.487,5.696,pi)
 label(X,H+3.484,38.607,2.616,.53,'安 全 第 一','#d74b32','#e2cf9a',pi)
 B(X,H+3.493,38.669,2.786,.681,.103,oxide,'metal')
 // Ladder, white conduit and bolted service panel beside the southern stair.
 for(let s of [-1,1])C(272.323,H+2.453,39.307+s*.263,.039,4.879,yellow,'metal')
 for(let i=0;i<14;i++)line([272.321,H+.366+i*.315,39.041],[272.321,H+.366+i*.315,39.587],.023,bolt,'metal')
}
function bundle(x,z,amount=4,long=3.87){
 let r=.184
 for(let j=0;j<2;j++)for(let i=0;i<amount-j;i++){
  const u=x+(i-(amount-j-1)*.5)*r*2.014,h=H+.358+j*.319
  const t=z+Math.cos(i*4.74+j)*.053
  disk(u,h,t,r,long,0x849395,'plate',pi*.5)
  for(let s of [-1,1]){
   const k=t+s*long*.5
   disk(u,h,k,r*.898,.019,0x171f29,'metal',pi*.5)
   hoop(u,h,k+.009*s,.172,gray)
  }
 }
 for(let t of [z-long*.344,z+long*.344]){
  B(x,H+.117,t,.192+amount*r*2,.184,.216,0x976636,'wood')
  for(let d of [-1,1])line([x+amount*r*d,H+.212,t],[x+amount*r*.684*d,H+.862,t],.021,tar,'metal',true)
  B(x,H+.871,t,amount*r*1.45,.029,.057,tar,'metal')
 }
 solid(x,z,amount*r*2+.106,long+.14,H,H+.896)
}
export function gantry(){
 undercroft();access();elevator()
 bundle(271.018,19.977,4,4.331)
 bundle(267.717,16.604,3,2.519)
 bundle(271.006,23.816,3,2.586)
 B(267.589,H+.397,20.773,.536,.799,1.958,0x547772,'oxide')
 B(267.589,H+.838,20.773,.574,.088,2.034,gray,'metal')
 solid(267.589,20.773,.623,2.053,H,H+.917)
 fieldStop(267.933,H+.915,20.361,'Read the dispatch note',({talk})=>talk({job:'Old Platform   /   Dispatch',name:'The empty run',text:'Driver’s log, last shift. The van was still parked under the hoist at the second whistle. Someone had already signed the delivery sheet.',chapter:5}),2.171,footbridge)
 for(let j=0;j<4;j++)B(267.617,H+.894+.014*j,20.47,.309,.013,.386,j===0?tar:cream,'flat',0,.21*Math.sin(j))
 model('metal_toolbox',267.583,H+.878,21.243,.315,pi*.33)
 const kit=craneKit(X,H)
 flush('East Rail • freight gantry and steel deck',true,36)
 return kit
}
