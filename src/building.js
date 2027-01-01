import {seat,vending} from './addresses.js'
import {T,scene,rand,pick,pi,model,instance as I,B,C,S,solid,line,flush,obj,light,label} from './engine.js'
import {height,ink,teal,blue,green,antique,coffee,fen,cable,frame} from './quarter.js'
import {iron,steel,porcelain,ebony,rust,cream,disk,hoop,wall,table,stool,lamps,clock,bike,plant,lunch,postbox,vase,paper,detail} from './props.js'
import {pad} from './salt.js'
export function threshold(x,y,z,width,h,clr=blue,facing=1){
 for(let dir of [-1,1]){
  let u=x+dir*width/2
  wall(u,y,z,.119,h,.176,clr,'metal')
  B(u,y+.055,z,.165,.11,.193,iron,'metal')
  B(u,y+.947,z+facing*.134,.038,.448,.104,0xc1a678,'metal')
 }
 B(x,y+h,z,width+.09,.175,.226,clr,'metal')
 B(x,y+.018,z,width,.035,.427,0xa39680,'stone')
}
export function shell(x,z,w,d,y,h,front=1,door=0,opening=3,c=0xf7dfb2,paint=0x476060,m='wall',glazed=true,floorM='squares'){
 const zz=z-front*d*.5
 pad(x,y,zz,w,d,0xe1d3bd,floorM,1.36)
 for(let i of [-1,1])wall(x+i*(w/2-.11),y,zz,.22,h,d,c,m)
 wall(x,y,z-front*(d-.119),w,h,.238,c,m)
 B(x,y+h+.103,zz,w+.392,.217,d+.411,c,m)
 let left=x-w/2,right=x+w/2
 for(let [a,b]of [[left,x+door-opening/2],[x+door+opening/2,right]]){
  let dx=(a+b)/2,width=b-a
  if(width<.01)continue
  if(!glazed){wall(dx,y,z,width,h,.316,c,m);continue}
  solid(dx,z,width,.233,y,y+h)
  B(dx,y+.331,z,width,.669,.21,paint,'wood')
  B(dx,y+1.773,z,width,2.216,.07,0x9bbcc7,'clear')
  let n=Math.ceil(width/1.288)
  for(let j=0;j<=n;j++)B(a+j*width/n,y+1.746,z,.077,2.393,.149,paint,'metal')
  for(let yy of [.61,2.44,2.893])B(dx,y+yy,z,width,.085,.18,paint,'metal')
 }
 B(x,y+(h+2.926)/2,z,w,Math.max(.137,h-2.895),.363,c,m)
 threshold(x+door,y,z,opening,2.905,paint,front)
 for(let t of [-1,1])B(x+t*(w*.5-.066),y+h/2,z,.374,h,.417,c,m)
}
export function sign(x,y,z,w,h,text,bg='#235452',fg='#fae4ab',face=1,small=''){
 B(x,y,z,w+.137,h+.124,.167,0x493932,'metal')
 label(x,y,z+.09*face,w,h,text,fg,bg,face>0?0:pi,small)
}
export function gable(x,y,z,w,d,c=0x914333,m='tile',rise=1.8){
 let a=Math.atan2(rise,w/2),len=Math.hypot(rise,w/2)
 for(let s of [-1,1]){
  B(x+s*w/4,y+rise*.5,z,len+.364,.181,d+.892,c,m,0,0,-s*a)
  for(let p of [-1,1]){
   line([x,y+rise,z+p*(d*.5+.366)],[x+s*w*.521,y-.04,z+p*(d*.5+.366)],.094,iron,'metal',true)
   line([x,y+rise,z+p*(d*.5+.366)],[x+s*w*.26,y,z+p*(d*.5+.366)],.057,steel,'metal',true)
  }
 }
 B(x,y+rise+.11,z,.424,.158,d+.969,0xe3cfaf,'stone')
}
export function railing(x0,z0,x1,z1,y,h=1.08,col=iron){
 let len=Math.hypot(x1-x0,z1-z0),n=Math.ceil(len/1.62)
 for(let i=0;i<=n;i++)C(x0+i/n*(x1-x0),y+h*.5,z0+i/n*(z1-z0),.034,h,col,'metal')
 for(let t of [.151,.49,.72,1])line([x0,y+t*h,z0],[x1,y+t*h,z1],t===1?.043:.019,col,'metal')
 solid((x0+x1)/2,(z0+z1)/2,Math.abs(x1-x0)+.106,Math.abs(z1-z0)+.106,y,y+h)
}
export function rack(x,y,z,w,h,d,books=false,axis=false){
 let n=Math.floor(h/.387)
 let dirs=axis?[d,w]:[w,d]
 const part=(u,v,t,a,b,g,c,m='flat')=>B(x+(axis?t:u),y+v,z+(axis?u:t),axis?g:a,b,axis?a:g,c,m)
 solid(x,z,...dirs,y,y+h)
 for(let i of [-1,1])part(i*w*.487,h/2,0,.064,h,d,coffee,'wood')
 const palette=books?[0x514d3b,0xf9dc9c,0x683a3b,0x97aba1,0x425b62,0xd98e40]:[0xffe5b8,0x9a2920,0xe67b37,0x5b9238,0x338086,0x2b4b69]
 for(let j=0;j<n;j++){
  let v=j*h/n+.1
  part(0,v,0,w,.05,d,books?0x976342:0xc2bdae,books?'wood':'metal')
  let a=-w/2+.104
  while(a<w/2-.196){
   let q=books?.052+rand()*.096:.135+rand()*.116,r=(books?.271:.166)+rand()*.114
   let paint=pick(palette)
   part(a+q/2,v+r/2+.028,.016,q-.014,r,d*.767,paint)
   part(a+q/2,v+.108,.016,q*.857,.036,d*.777,books?cream:0xfff4e4)
   a+=q
  }
 }
}
export function deskPC(x,y,z,a=1){
 B(x,y+.263,z,.588,.331,.038,0x28363c,'metal')
 B(x,y+.263,z+.021*a,.55,.291,.012,0x647f86,'glass')
 B(x,y+.124,z,.062,.221,.067,iron,'metal')
 B(x,y+.014,z,.293,.022,.168,iron,'metal')
 B(x,y+.017,z+.301*a,.451,.029,.165,ebony,'flat',.066*a)
 for(let j=0;j<4;j++)for(let k=0;k<12;k++)B(x-.191+.034*k,y+.032,z+(.251+j*.031)*a,.029,.018,.026,0x676962)
}
export function trackLights(x,y,z,w,depth,cols,rows){
 for(let i=0;i<cols;i++){
  let u=x-w*.5+w*(i+.5)/cols
  B(u,y,z,.046,.032,depth,steel,'metal')
  for(let j=0;j<rows;j++){
   let t=z-depth*.5+depth*(j+.5)/rows
   B(u,y-.113,t,1.311,.121,.312,iron,'metal')
   for(let l of [-1,1])B(u,y-.179,t+.075*l,1.261,.037,.078,0xfff0ca,'glow')
  }
 }
}
export function sofaBench(x,y,z,w,back=1,c=0x985639){
 seat(x,y,z,back>0?0:pi,w,.537)
 solid(x,z,w,.763,y,y+.82)
 B(x,y+.266,z,w,.456,.76,c,'wood')
 B(x,y+.548,z-.342*back,w,.625,.178,c,'wood',.095*back)
 let n=Math.ceil(w/.773)
 for(let i=0;i<n;i++){
  let u=x-w*.5+(i+.5)*w/n
  B(u,y+.477,z+.051*back,w/n-.026,.121,.636,c)
  B(u,y+.713,z-.224*back,w/n-.022,.395,.143,c,'flat',.091*back)
 }
}
export function machine(x,y,z,c,key=0){
 vending.push({x,y,z:z+.502,kind:'vending',verb:'Use vending machine',radius:2.05})
 wall(x,y,z,1.021,1.903,.799,c,'metal')
 B(x,y+1.234,z+.404,.883,1.124,.052,0xfff0ce,'glow')
 for(let j=0;j<3;j++)for(let k=0;k<6;k++){
  let u=x-.345+k*.136,h=y+1.579-j*.344
  C(u,h,z+.469,.051,.19,pick([green,rust,blue,cream]),'metal')
  C(u,h+.093,z+.469,.053,.019,steel,'metal')
  B(u,h-.131,z+.466,.106,.029,.127,0x39404d,'metal')
 }
 B(x,y+.309,z+.428,.635,.172,.06,0x242636,'metal')
 B(x+.24,y+.581,z+.449,.214,.086,.049,0x2c5354,'metal')
}
