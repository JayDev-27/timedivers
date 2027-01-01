import './polish.js'
// Shared fittings for the two public buildings, in local architectural units.
import {pi,B,C,S,label,model,instance as I,solid,line,flush,practical} from './engine.js'
import {disk,iron,wall,steel} from './props.js'
import {seat} from './addresses.js'
import {shrub,verge} from './understory.js'
const alabaster=0xf1edd6,nickel=0x7d8884,gunmetal=0x384654,cork=0x996741
// Stainless public seating. Back normals and registered sitting angles agree.
export function waiting(x,y,z,n=3,a=0,tint=0x3a709a){
 const c=Math.cos(a),s=Math.sin(a),span=.603*n
 let pt=(k,h,d)=>[x+k*c+d*s,y+h,z-k*s+d*c]
 const bar=(k,h,d,w,b,l,col,r=0)=>B(...pt(k,h,d),w,b,l,col,'metal',r,a)
 for(let side of [-1,1]){
  const b=(span/2-.252)*side
  bar(b,.198,0,.049,.376,.099,steel)
  bar(b,.045,.014,.103,.048,.556,nickel)
  for(let end of [-1,1])bar(b,.02,.014+end*.212,.096,.04,.105,gunmetal)
 }
 bar(0,.337,-.027,span-.126,.076,.126,iron)
 for(let j=0;j<n;j++){
  let b=(j-(n-1)*.5)*.603
  const pad=(h,d,w,l,q,r)=>I('round',...pt(b,h,d),w,l,q,tint,'metal',r,a)
  pad(.441,.016,.559,.051,.492,.081)
  pad(.713,-.238,.559,.543,.064,-.153)
  for(let q of [-1,1]){
   bar(b+.236*q,.389,.001,.02,.052,.44,nickel,.051)
   bar(b+.236*q,.67,-.28,.028,.534,.042,nickel,-.153)
  }
  for(let t=-3;t<=3;t++)for(let k=0;k<3;k++)S(...pt(b+t*.059,.819+.041*k,-.221-.007*k),.012,.012,.012,0x21364a,'flat')
  if(j===0||j===n-1){
   let b0=b+.279*(j===0?-1:1)
   line(pt(b0,.402,.132),pt(b0,.641,.186),.019,steel,'metal')
   line(pt(b0,.641,.186),pt(b0,.636,-.171),.018,steel,'metal')
   line(pt(b0,.636,-.171),pt(b0,.422,-.202),.02,steel,'metal')
   bar(b0,.651,.018,.064,.028,.317,gunmetal)
  }
  const [u,,w]=pt(b,0,0);seat(u,y,w,a,.584,.467)
 }
 solid(x,z,Math.abs(span*c)+Math.abs(.558*s),Math.abs(span*s)+Math.abs(.558*c),y,y+1.007)
}
export function lined(x,y,z,w,h,d,c,lower,cut=1.19){
 wall(x,y,z,w,h,d,c,'wall')
 const skim=w>d?[.002,.024]:[.024,.002]
 for(let [v,r,t] of [[cut*.5,cut,lower],[cut,.048,nickel],[.081,.147,gunmetal]]){
  B(x,y+v,z,w+skim[0],r,d+skim[1],t,'flat')
 }
}
export function swing(x,y,z,w,s,colour,closed=false){
 for(let j of [-1,1]){
  const u=x+j*(w*.5-.041)
  B(u,y+1.163,z,.088,2.343,.294,colour,'metal')
  if(!closed)solid(u,z,.094,.29,y,y+2.401)
 }
 B(x,y+2.324,z,w,.102,.303,colour,'metal')
 if(!closed)return
 wall(x,y,z,w-.124,2.308,.173,colour,'wood')
 const u=x+.33*w
 B(x,y+1.683,z+.118*s,w*.568,.794,.073,iron,'metal')
 B(x,y+1.683,z+.157*s,w*.526,.717,.024,0x728c96,'pane')
 B(u,y+1.071,z+.127*s,.096,.25,.028,nickel,'metal')
 C(u,y+1.084,z+.181*s,.027,.122,steel,'metal',pi/2)
 B(u-.05,y+1.086,z+.237*s,.172,.031,.036,steel,'metal')
 B(x,y+.183,z+.098*s,w-.188,.233,.018,nickel,'metal')
}
export function fluorescents(x,y,z,w=1.811,angle=0,colour=0xd2fdff,power=9){
 B(x,y,z,w,.118,.487,gunmetal,'metal',0,angle)
 B(x,y-.059,z,w-.076,.051,.433,alabaster,'metal',0,angle)
 const c=Math.cos(angle),s=Math.sin(angle)
 for(let j of [-.112,.112]){
  const u=x+j*s,t=z+j*c
  B(u,y-.097,t,w-.153,.045,.119,colour,'glow',0,angle)
  for(let a of [-1,1])B(u+a*c*(w*.5-.085),y-.073,t-a*s*(w*.5-.085),.046,.117,.142,steel,'metal',0,angle)
 }
 practical(x,y-.147,z,colour,power,5.28,.66,.271)
}
export function island(x,y,z,w,d,shade=0x5d7844){
 B(x,y+.131,z,w,.296,d,0xb4aea3,'stone')
 B(x,y+.297,z,w-.14,.083,d-.134,0x4a4434,'garden')
 solid(x,z,w,d,y,y+.677)
 const n=Math.ceil(Math.max(w,d)*1.4)
 for(let i=0;i<n;i++){
  let t=(i+.5)/n-.5
  const u=x+(w>=d?(w-.84)*t:.237*Math.sin(i)),v=z+(w>=d?.237*Math.sin(i):(d-.84)*t)
  shrub(u,y+.334,v,.615,.538+.127*Math.sin(i*52),.636,i%3===0?0x46663f:shade)
  if(i%2)verge(u,y+.343,v)
 }
}
export function caution(x,y,z,h=.696){
 B(x,y+.031,z,h*.595,.062,h*.596,0x463e36,'flat')
 for(let j=0;j<7;j++){
  const w=h*(.474-.061*j)
  I('cone',x,y+.057+h*.144*(j+.5),z,w,h*.154,w,j===2||j===4?alabaster:0xec5325,'flat')
 }
 solid(x,z,h*.44,h*.44,y,y+h)
}
export function cupboard(x,y,z,n,s=1,colour=nickel){
 // Lockers face the corridor. Paper ID cards sit in rolled steel frames.
 const w=.583*n
 B(x,y+1.069,z,w,2.113,.567,gunmetal,'metal')
 for(let j=0;j<n;j++){
  const u=x+(j-(n-1)*.5)*.583
  for(let i=0;i<2;i++){
   const q=y+.594+i*1.009
   B(u,q,z+.284*s,.561,.993,.025,colour,'metal')
   B(u+.19,q+.087,z+.307*s,.044,.132,.028,gunmetal,'metal')
   B(u+.19,q+.087,z+.326*s,.023,.087,.025,cork,'metal')
   B(u,q+.36,z+.313*s,.223,.061,.015,alabaster,'flat')
   for(let k=0;k<4;k++)B(u,q-.247-k*.051,z+.306*s,.268,.015,.028,gunmetal,'metal')
  }
 }
 solid(x,z,w,.65,y,y+2.21)
}
export function bulletin(x,y,z,w,h,s,background=0x386a61){
 B(x,y,z,w,h,.068,nickel,'metal')
 B(x,y,z+.041*s,w-.075,h-.081,.035,background)
 const n=Math.floor(w/.42),m=Math.floor(h/.418)
 const cols=[0xebdfc3,0xc8dddc,0xfff7e4,0xf0d993]
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  const q=i+j*n
  if(q%13===1)continue
  const u=x+(i-(n-1)*.5)*(w-.133)/n,t=y+(j-(m-1)*.5)*(h-.083)/m
  const v=z+.068*s
  B(u,t,v,.279,.369,.007,cols[q%4],'flat',0,0,.077*Math.cos(4.85*q))
  S(u,t+.151,v+.009*s,.03,.03,.026,q%2?0x9f4236:0x375674,'metal')
  for(let k=0;k<7;k++)B(u,t+.09-.03*k,v+.009*s,k===0?.177:.223,k===0?.018:.007,.008,k===0?gunmetal:nickel)
 }
}
export function serviceGlass(x,y,z,w,h,s=-1){
 B(x,y+h*.5,z,w,h,.039,0xc5f1fc,'clear')
 const m=Math.ceil(w/1.254)
 for(let j=0;j<=m;j++)B(x-w*.5+j*w/m,y+h*.5,z,.058,h+.05,.096,gunmetal,'metal')
 for(let t of [.015,.784,1])B(x,y+h*t,z+s*.032,w,.077,.086,gunmetal,'metal')
 solid(x,z,w,.065,y,y+h)
}
