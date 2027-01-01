// A timber landing at the head of the basin. The promenade follows Tide
// Lane's grade. Both stair runs meet one level jetty at the sea wall.
import {B,C,S,solid,label,pi,line,flush,practical,instance as I,mats} from './engine.js'
import {seat} from './addresses.js'
import {height,foundation,floors} from './quarter.js'
import {pad} from './salt.js'
import {iron,steel,cream,ebony,hoop,disk} from './props.js'
import {stream} from './sprigs.js'
import {shrub,verge} from './understory.js'
import {fieldStop} from './fieldwork.js'
const jade=0x2b655c,brass=0xc8a35c,vermillion=0xc44c35,porcelain=0xf1e8cd,coal=0x22353d
const landing=-3.144,west=-80,east=-76.59,run=-72,top=z=>height(run,z)-.085
const tread=(x,z)=>landing+(top(z)-landing)*(x-east)/(run-east)
function stair(z0,z1){
 const n=8,m=Math.round((z1-z0)/1.414),depth=(run-east)/n,w=(z1-z0)/m
 for(let k=0;k<n;k++)for(let i=0;i<m;i++){
   const x=east+(k+.5)*depth,z=z0+(i+.5)*w
   const y=tread(east+depth*(k+1),z)
   pad(x,y,z,depth+.002,w+.003,i%2?0xb9afa2:0xccbeab,'stone',1.613)
   B(x-depth/2+.048,y+.004,z,.035,.008,w-.024,k%3?0xd0be98:0xe4c57c,'metal')
   for(let b=0;b<2;b++)B(x-depth/2+.112+b*.031,y+.003,z,.012,.008,w-.079,0x6a6760)
 }
 const middle=(z1+z0)*.5
 for(let z of [z0+.174,middle,z1-.174]){
  const post=(x,h)=>[x,tread(x,z)+h,z]
  for(let j=0;j<=4;j++){
    const x=east+.216+j*1.041,y=tread(x,z)
    C(x,y+.476,z,.025,.99,jade,'metal')
    disk(x,y+.115,z,.082,.075,iron,'metal')
    disk(x,y+.157,z,.05,.024,brass,'metal')
  }
  for(let h of [.651,.993]){
    const a=post(east+.006,h),b=post(run-.212,h)
    line(a,b,h>.9?.037:.023,h>.9?steel:jade,'metal')
    for(const [x,y,z] of [a,b])S(x,y,z,.067,.066,.066,steel,'metal')
  }
  solid((east+run)*.5,z,run-east-.259,.052,landing,top(z)+1)
 }
}
function boardwalk(){
 const r=stream(93134)
 // Ground vertices are shared at two-metre intervals. Cut the pad low
 // enough for the lowest riser, but keep the edge of the street supported.
 foundation([-80,76,6.06,28],landing-.071)
 pad(-78.29,landing-.042,90,3.461,28.011,0x664435,'brick',3.41)
 for(let k=0;k<140;k++){
  let z=76.1+k*.2
  B(-78.295,landing-.035,z,3.421,.082,.191,[0x935f40,0x956e56,0x835d44,0x9e775f][Math.floor(4*r())],'oak')
  for(let x of [-79.737,-78.184,-76.786])B(x,landing+.007,z,.024,.006,.024,0x5d5246,'metal')
 }
 floors.push([west,76,east,104,landing])
 for(let z of [76,104]){
  B(-78.312,landing+.51,z,3.537,1.026,.292,0x9a624d,'brick')
  B(-78.312,landing+1.05,z,3.649,.093,.376,0xffdbb5,'stone')
  solid(-78.312,z,3.537,.298,landing-.345,1)
 }
 for(let k=0;k<15;k++){
  const z=76+2*k
  C(-79.842,landing+.524,z,.047,1.054,jade,'metal')
  disk(-79.842,landing+.102,z,.088,.225,coal,'metal')
  disk(-79.842,landing+.205,z,.091,.042,brass,'metal')
  S(-79.842,landing+1.08,z,.12,.133,.12,brass,'metal')
  if(k===14)continue
  for(let i=1;i<12;i++)C(-79.842,landing+.487,z+i/6,.013,.695,jade,'metal')
 }
 for(let h of [.153,.823,1.032]){
  B(-79.842,landing+h,90,.064,.052,28.14,jade,'metal')
  if(h>1)B(-79.842,landing+h+.045,90,.103,.056,28.16,0xac6944,'honey')
 }
 solid(-79.874,90,.202,28,landing-.1,landing+1.076)
 for(let k=0;k<5;k++){
  let z=77.116+k*6.143
  C(-80.126,-4.612,z,.162,3.677,0x44382f,'wood')
  disk(-80.126,-2.867,z,.179,.082,0x535353,'metal')
  for(let a=0;a<6;a++)hoop(-80.126,-3.058+.032*a,z,.164,0x907756,pi*.5)
  I('tire',-80.279,-4.651,z,.909,.909,.83,0x282933,'flat',0,pi*.5)
  line([-80.152,-2.898,z],[-80.29,-4.276,z],.023,0xb4905e)
 }
}
function bench(x,z){
 seat(x,landing,z,-pi/2,2.496,.463)
 solid(x,z,.599,2.52,landing,landing+.92)
 for(let k=0;k<6;k++)B(x-.229+k*.091,landing+.435,z,.083,.066,2.515,k%2?0xa46542:0xb47746,'honey')
 for(let k=0;k<4;k++)B(x+.244+k*.019,landing+.553+.107*k,z,.061,.093,2.5,0xbb814c,'honey',0,0,-.151)
 for(let i of [-1,1]){
   let a=z+i*1.043
   for(let t of [-1,1])C(x+t*.216,landing+.196,a,.034,.403,jade,'metal')
   line([x+.192,landing+.321,a],[x+.294,landing+.931,a],.033,jade,'metal')
   B(x,landing+.387,a,.578,.052,.084,jade,'metal')
   line([x-.209,landing+.604,a],[x+.214,landing+.604,a],.027,jade,'metal')
   line([x-.209,landing+.604,a],[x-.175,landing+.405,a],.024,jade,'metal')
 }
}
function bed(a,b){
 const z=(a+b)/2,d=b-a,w=run-east,x=(east+run)/2,y=top(z),n=Math.ceil(w/.495)
 B(x,y-.42,z,w,1.564,d,0x98674e,'brick')
 B(x,y+.379,z,w+.021,.124,d+.032,0xe1cfb2,'stone')
 B(x,y+.428,z,w-.244,.066,d-.228,0x52412b,'garden')
 solid(x,z,w,d,landing-.11,y+.426)
 const r=stream(Math.round(z*73954))
 for(let k=0;k<n;k++)for(let j=0;j<Math.ceil(d*.818);j++){
   let u=east+.626+(w-1.252)*k/(n-1),v=z+(r()-.5)*(d-.563)
   shrub(u,y+.439,v,.456+r()*.194,.336+r()*.412,.41+r()*.217,[0x4e8443,0x407642,0x70a34e,0x416448][k%4])
   if(k%2===0&&k>0&&k<n-1)verge(u,y+.462,v)
   for(let q=0;q<3;q++){
     const x=u+r()*.27-.135,t=v+r()*.37-.185
     let h=y+.886+r()*.221
     line([u,y+.447,v],[x,h,t],.009,0x44803e)
     for(let g=0;g<4;g++)S(x+Math.sin(g*1.57)*.039,h-.02*r(),t+Math.cos(g*1.57)*.034,.072,.061,.082,k%3?0xdc6747:0xf7b4ab)
   }
 }
}

function scope(z){
 const x=-79.497,y=landing
 for(const [h,r,w,c]of [[.059,.23,.116,coal],[.155,.135,.139,brass],[.66,.074,.99,jade],[1.117,.141,.116,brass],[1.23,.109,.18,coal]]){
  disk(x,y+h,z,r,w,c,'metal')
 }
 solid(x,z,.249,.24,y,y+1.428)
 for(let s of [-1,1]){
  B(x,y+1.33,z+s*.201,.169,.323,.042,jade,'metal')
  disk(x,y+1.464,z+s*.231,.066,.052,brass,'metal',pi/2)
  B(x-.041,y+1.459,z+s*.092,.351,.149,.171,0x366d66,'metal')
  for(let [dx,r,w,col,mat] of [[-.239,.093,.176,steel],[-.311,.097,.041,brass],[-.335,.079,.012,0x1f4558,'glass'],[.148,.084,.065,jade],[.223,.059,.106,coal],[.278,.062,.035,ebony],[.299,.039,.011,0x153440,'glass']]){
   disk(x+dx,y+1.473,z+s*.094,r,w,col,mat||'metal',0,0,pi/2)
  }
 }
 label(x+.131,y+.909,z,.116,.153,'观景','#fbeacc','#185147',pi/2,'VIEW')
 fieldStop(x+.207,y+1.385,z,'Look through the scope',({scope})=>scope(x+.463,z),2.01)
}
function ring(z){
 const x=-79.723,y=landing+.743
 for(let i=0;i<36;i++){
  const p=a=>[x,y+.315*Math.sin(a),z+.315*Math.cos(a)]
  line(p(i*pi/18),p((i+1)*pi/18),.072,i%9<3?porcelain:vermillion)
  if(i%9===4)line([x-.039,y+.364*Math.sin(i*pi/18),z+.364*Math.cos(i*pi/18)],p(i*pi/18),.017,cream)
 }
 hoop(x,y,z,.417,0xbc9b61,0,pi/2)
}
function lamps(z){
 const x=-79.822,y=landing
 C(x,y+1.628,z,.048,3.252,jade,'metal')
 disk(x,y+1.417,z,.054,.041,brass,'metal')
 B(x,y+3.144,z,.071,.085,1.837,jade,'metal')
 B(x,y+3.231,z,.135,.099,1.983,0xa64c31,'honey')
 for(let t of [-1,1]){
  const a=z+t*.706
  line([x,y+2.647,z],[x,y+3.121,a],.024,jade,'metal')
  C(x,y+2.946,a,.015,.36,ebony)
  disk(x,y+2.775,a,.174,.061,brass,'metal')
  S(x,y+2.52,a,.469,.571,.469,0xfb7338,'paperLantern')
  for(let j=0;j<12;j++){
   let h=(j-5.5)*.041
   disk(x,y+2.516+h,a,.237*Math.sqrt(1-(h/.29)**2),.01,0xab3820,'metal')
  }
  disk(x,y+2.257,a,.143,.067,brass,'metal')
  C(x,y+2.113,a,.052,.234,vermillion,'wall')
  practical(x+.158,y+2.516,a,0xff8448,11.361,5.654,.791,.344)
 }
}
export function basin(){
 mats.paperLantern=mats.glow
 boardwalk()
 stair(78.18,87.845);stair(92.155,101.82)
 for(const [a,b] of [[76,78.18],[87.845,92.155],[101.82,104]])bed(a,b)
 for(let z of [77.365,89.99,102.655])bench(-77.06,z)
 for(let z of [78,86,94,102])lamps(z)
 for(let z of [81.45,96.61])ring(z)
 scope(87.796)
 const x=-74.337,y=top(90)
 for(let z of [88.309,91.691]){
   C(x,y+1.392,z,.066,2.161,jade,'metal')
   C(x,y+2.525,z,.092,.156,brass,'metal')
 }
 B(x,y+1.969,90,.115,1.02,3.658,0x225454,'metal')
 for(let s of [-1,1])label(x+s*.061,y+1.976,90,3.523,.901,'潮 池 石 阶','#ffdda0','#22544b',s*pi*.5,'BASIN STEPS      /      22')
 B(x,y+2.5,90,.242,.086,3.897,0xb7774f,'honey')
 // A witness can corroborate the tide even if the player has yet to start a file.
 label(-76.622,landing+1.396,88.408,.611,.393,'航次记录','#593622','#ffe6b6',-pi/2,'HARBOUR LOG')
 fieldStop(-76.701,landing+1.396,88.408,'Read the launch log',({talk})=>talk({name:'Watchkeeper',job:'Basin Steps',text:'Two bands of paint above the water. I mark the bow, not the wake. The first boat is coming home. The next one heads back out to sea.'}),1.73)
 flush('Basin Steps • tide garden and observation deck').userData.detail=[-75,90,157]
}
