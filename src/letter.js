import {parkBike} from './cycling.js'
// A pair of occupied red-brick terraces opening onto a shared, sloping court.
import {pi,T,v,B,C,S,line,solid,model,label,flush,instance as I,practical,obj,mats} from './engine.js'
import {height,ramp,cable,ink,coffee,blue} from './quarter.js'
import {hoop,disk,iron,rust,steel,wall,plant,bike,lamps,detail} from './props.js'
import {shrub,verge} from './understory.js'
import {climbers} from './climbers.js'
import {laundry} from './washline.js'
import {stream} from './sprigs.js'
import {seat} from './addresses.js'
import {newsprint} from './newsprint.js'
import {softShade} from './actor.js'
const brick=0xbb8066,light=0xdec8a5,porch=0x335050,paint=0x658073,dark=0x392b25,red=0xb54131,grey=0x86847e,green=0x286453
const rampY=z=>height(-14,z)-.054
const x0=-13.831,wallA=-17.347,wallB=-10.218
const r=stream(26591)
const pick=a=>a[Math.floor(r()*a.length)]
const awning=[0x6d8076,0x8b6b57,0x676e65,0x53665a]
const lime=[0xe2c098,0xe1c8a9,0xd9c8a8,0xafa791,0xccac8c]
const wood=[0x325453,0x3d4b42,0x714231,0x354649,0x454f41]
function paving(){
 // Splayed alley widens where the two back doors face each other.
 const band=(a,b,t)=>{ramp(a,t,b,t+.5,(x,z)=>rampY(z))}
 for(let j=0;j<69;j++){
  const z=-34.5+j*.5,y=rampY(z+.25)
  const side=z>=-12.4,w=side?2.089:7.541
  band(x0-w*.5,x0+w*.5,z)
  const tilt=Math.atan((rampY(z)-rampY(z+.5))/.5)
  B(x0,y-.114,z+.25,w,.192,.51,0x786450,'stone',tilt)
  for(let k=0;k<2;k++){
   const zz=z+.128+k*.25
   for(let i=0;i<(side?5:17);i++){
    const x=x0+((side?i-2:i-8)+(k?.257:-.257))*.469
    B(x,rampY(zz)-.036,zz,.458,.067,.241,pick(lime),'stone',tilt,.009*(r()-.5))
   }
  }
  if(!side){
   for(let s of [-1,1]){
    let a=x0+s*2.788
    B(a,y+.004,z+.25,.237,.028,.488,0x93866e,'stone',tilt)
    if(j%11===0){
      B(a,y+.022,z+.25,.211,.018,.432,iron,'metal',tilt)
      for(let k=0;k<7;k++)B(a,y+.036,z+.094+k*.052,.212,.015,.023,grey,'metal',tilt)
    }
   }
  }
 }
 for(let z of [-17.44,-25.8,-30.933]){
  let x=x0+1.171*r(),y=rampY(z)
  B(x,y+.009,z,.722,.031,.792,0x565047,'metal',.04)
  for(let i=-4;i<=4;i++){
   B(x+i*.075,y+.029,z,.008,.016,.733,0x736d60,'metal',.04)
   B(x,rampY(z+i*.081)+.032,z+i*.081,.672,.016,.011,0x887c66,'metal')
  }
 }
 flush('Letter Lane • paving',false,36)
}
function arch(z,w,b){
 const y=rampY(z),x=x0
 const m=30,lo=pi/m
 // Segmental brick head, voussoirs taper toward the springing.
 for(let j=0;j<m;j++){
   let a=(j+.5)*lo
   let dx=w*.498,dy=dx*.672
   let angle=Math.atan2(dy*Math.cos(a),-dx*Math.sin(a))
   let span=Math.hypot(dy*Math.cos(a),dx*Math.sin(a))*lo
   const xx=x+dx*Math.cos(a),yy=y+2.657+dy*Math.sin(a)
   B(xx,yy,z,span+.029,.353,b,pick([0xc49173,0x965247,0xb8745c]),'brick',0,0,angle)
   B(xx,yy+.032,z,span+.022,.118,b+.051,0xdfd2b3,'stone',0,0,angle)
   const gap=y+4.219-yy
   if(gap>0)B(xx,yy+gap*.5+.118,z,span+.049,gap,b-.132,0x985443,'brick')
 }
 for(let s of [-1,1]){
  const u=x+s*w*.5
  wall(u,y-.077,z,.353,2.791,b,0xaa6d54,'brick')
  for(let k of [.275,2.596])B(u,y+k,z,.469,.141,b+.118,light,'stone')
 }
 wall(x,y+4.215,z,w+.35,.379,b,0x884331,'brick')
 B(x,y+4.398,z,w+.578,.127,b+.324,stoneColor,'stone')
 B(x,y+4.593,z,w+.782,.151,b+.455,0x865b47,'tile')
}
const stoneColor=0xcfb99c
function fanlight(x,y,z,s,c,w=1.787,h=1.862,shutters=false){
 B(x+s*.069,y,z,.142,h,w,0x345256,'bay')
 for(let f of [-.5,-.166,.166,.5])B(x+s*.148,y,z+f*w,.089,h+.101,.053,c,'wood')
 for(let f of [-.5,.03,.277,.5])B(x+s*.152,y+h*f,z,.091,.049,w+.134,c,'wood')
 B(x+s*.173,y-h*.5-.093,z,.382,.147,w+.372,light,'stone')
 B(x+s*.13,y+h*.5+.112,z,.282,.126,w+.249,light,'stone')
 if(!shutters){
  for(let j=-6;j<=6;j++)B(x+s*.347,y-.115,z+w*j/12,.023,h-.15,.027,porch,'metal')
  for(let j of [-.45,.06,.394])B(x+s*.348,y+h*j,z,.048,.038,w+.069,porch,'metal')
 }else for(let side of [-1,1]){
  const angle=-side*s*.41,u=x+s*.222,v=z+side*(w*.5+.277)
  B(u,y,v,.079,h+.177,.552,c,'wood',0,angle)
  for(let k=0;k<14;k++)B(u+s*.046,y-h*.447+k*h/14,v,.045,.063,.452,0x698576,'wood',0,angle,-.374*s)
 }
}
function rainhood(x,y,z,s,w){
 const col=pick(awning)
 const n=Math.round(w/.133)
 for(let i=0;i<n;i++){
   B(x+.475*s,y+(i%2)*.015,z+w*((i+.5)/n-.5),1.091,.033,w/n+.004,col,'iron',0,0,-.233*s)
 }
 B(x+s*.984,y-.128,z,.071,.068,w,0x60544a,'metal')
 for(let side of [-1,1]){
   let zz=z+side*w*.439
   line([x+s*.069,y-.541,zz],[x+s*.944,y-.144,zz],.019,porch,'metal')
 }
}
function entryBay(x,y,z,s,c,n){
 const f=(dx,h,d,w,b,t,col,mat='wood')=>B(x+s*dx,y+h,z+d,t,b,w,col,mat)
 f(.055,1.239,0,1.277,2.546,.118,dark)
 for(let j of [-1,1]){
  f(.13,1.174,j*.297,.57,2.366,.062,c)
  f(.146,1.236,j*.64,.121,2.57,.131,stoneColor,'stone')
  for(let t of [.486,1.283])f(.167,t,j*.296,.416,.601,.008,porch)
  for(let t of [.162,.824,.944,1.609,2.239])f(.169,t,j*.296,.495,.044,.023,c)
  f(.201,1.902,j*.296,.435,.503,.031,0x355158,'pane')
  for(let a=-1;a<=1;a++)f(.225,1.926,j*.296+a*.106,.019,.399,.018,iron,'metal')
  C(x+s*.232,y+1.117,z+j*.089,.037,.091,0x926b44,'metal')
  hoop(x+s*.248,y+1.069,z+j*.086,.061,0x977049,0,pi/2)
  if(n%4!==0){
   f(.222,1.458,j*.638,.097,1.462,.011,red,'flat')
   for(let i=0;i<5;i++)f(.233,1.009+i*.216,j*.636,.053,.096,.009,0xf5b03e,'flat')
  }
 }
 f(.135,2.481,0,1.671,.188,.281,stoneColor,'stone')
 f(.235,2.613,0,2.036,.105,.553,light,'stone')
 f(.218,.076,0,1.626,.247,.565,0xad9988,'stone')
 f(.321,.006,0,1.876,.132,.961,0xc2b2a0,'stone')
 label(x+s*.196,y+1.891,z-.974,.38,.237,'安 '+n+' 号','#f2f3da','#1d4660',s*pi/2)
 f(.155,1.892,-.974,.403,.255,.062,iron,'metal')
 f(.138,1.262,-.963,.359,.494,.236,green,'metal')
 f(.249,1.312,-.963,.263,.051,.055,0x1e2c2f)
 f(.22,1.534,-.963,.396,.061,.263,green,'metal')
 f(.28,1.304,-.963,.159,.183,.011,0xecd7a4,'flat')
 solid(x+s*.144,z-.967,.307,.366,y,1.58+y)
 rainhood(x,y+2.901,z,s,2.517)
}
function storey(x,z,s,n,deep,vines,rope){
 const y=rampY(z)-.019,h=n%3===0?9.922:7.148,w=4.53
 const c=pick(wood),angle=s*pi/2,cx=x-s*deep*.5
 const body=(u,v,p,a,b,d,color,m='wall')=>B(x+u*s,y+v,z+p,d,b,a,color,m)
 // Windows and gates turn with each lot so either end of the court reads as a home.
 wall(cx,y-.694,z,deep,h+.627,w+.013,n%4===0?0xbda58e:pick([0xd18e77,0xc38972,0xcc9273]),n%4===0?'aged':'brick')
 body(.011,.518,0,w,1.116,.122,0xbaafa0,'aged')
 for(let p of [-2.183,2.149]){
  body(.105,h/2,p,.165,h,.191,n%2?0x996957:0x9d7254,'brick')
  for(let k=0;k<6;k++)body(.199,k*.489+.373,p,.195,.072,.142,0xcbbca1,'stone')
 }
 entryBay(x,y,z+.947,s,c,n)
 fanlight(x,y+1.708,z-1.119,s,c,1.471,1.421)
 rainhood(x,y+2.664,z-1.124,s,1.992)
 for(let j=0;j<(h>9?2:1);j++){
  let h0=3.645+j*2.931
  body(.104,h0,0,w+.063,.178,.277,0xcea27a,'stone')
  body(.116,h0-.145,0,w,.073,.198,stoneColor,'stone')
  if(n%2===0&&j===0){
   fanlight(x,y+h0+1.487,z,s,c,2.099,1.758,true)
   body(.424,h0+.081,0,3.626,.176,1.059,0x94816f,'stone')
   for(let k=-10;k<=10;k++)body(.889,h0+.572,k*.164,.025,.929,.026,c,'metal')
   for(let t of [.255,.373,.822,1.061])body(.896,h0+t,0,3.477,.046,.056,c,'metal')
   for(let d of [-1.721,1.721])body(.492,h0+.65,d,.046,.83,.874,c,'metal')
   body(.691,h0+.289,.828,1.242,.297,.31,0xa87557,'wood')
   vines.crown(x+s*.731,y+h0+.322,z+.829,.261,1.16,37,.467,n%4===0)
   vines.trail(x+s*.957,y+h0+.411,z+.986,1.494,s*.286,.336,n%4===0)
  }else{
   for(let side of [-1,1])fanlight(x,y+h0+1.527,z+side*1.027,s,c,1.363,1.682)
   if(n%3!==0){
    for(let t of [-1.787,1.737])body(.634,h0+1.353,t,.055,.048,1.273,porch,'metal')
    const x1=x+s*1.174
    cable([x1,y+h0+1.406,z-1.849],[x1,y+h0+1.406,z+1.839],.109,.012)
    for(let j=0;j<4;j++)rope.clothPanel(x1,y+h0+1.382-.081*Math.sin(j*pi/3),z-1.231+.835*j,.722,.711+r()*.457,angle,j%2?'towel':'shirt')
   }
  }
 }
 // Small chimney, parapet and tile overhang.
 B(cx,y+h-.064,z,deep+.513,.229,w+.129,light,'stone')
 B(cx,y+h+.387,z,deep+.703,.175,w+.154,n%3?0xa77758:0x70635d,'tile',0,0,-s*.076)
 for(let k=-10;k<=10;k++)B(x+.127*s,y+h+.114,z+k*.22,.684,.074,.117,0x94684b,'tile',0,0,-s*.173)
 C(x+s*.176,y+h*.471,z-1.963,.059,h*.967,0x735e50,'metal')
 for(let k=0;k<h*.965;k+=1.636)C(x+s*.176,y+k+.127,z-1.963,.072,.058,porch,'metal')
 body(.226,1.617,-1.851,.351,.544,.214,n%2?0xa6aea6:grey,'metal')
 for(let k=0;k<5;k++)body(.334,1.451+.037*k,-1.851,.238,.017,.015,porch,'metal')
 body(.34,1.744,-1.852,.22,.104,.018,0x352e28,'glass')
 if(n%2===1){
  model('exterior_aircon_unit',x+s*.431,y+3.759,z-.782,.598,angle)
  line([x+s*.416,y+3.942,z-1.186],[x+s*.071,y+3.461,z-1.637],.036,0xcac7b2,'metal')
 }
 for(let k of [3.135,5.96]){
  cable([x+s*.314,y+k,z-2.221],[x+s*.203,y+k+.054,z+2.249],r()*.43+.081,.0125)
 }
 if(n%3!==0)model('industrial_caged_sconce',x+s*.319,y+2.213,z+1.849,.362,angle)
 B(x+s*.343,y+2.361,z+1.843,.103,.131,.093,0xffdeb8,'glow')
 practical(x+s*.522,y+2.251,z+1.846,0xffc279,8.647,3.913,.59,.236)
}
function wires(a){
 for(let j=0;j<5;j++){
  const z=-16.434-j*3.969,y=rampY(z)+5.756
  const d=j%2===0?1:-1
  for(let k=0;k<3;k++)cable([wallA,y+.114*k,z],[wallB,y+.36*k,z+d*2.861],.735+k*.157,.009+k*.002)
  if(j%2===1){
   for(let k=0;k<5;k++){
    const t=(k+.5)/5
    const x=wallA+(wallB-wallA)*t
    const b=z+d*2.861*t
    a.clothPanel(x,y-.735*4*t*(1-t),b,k%2===0?.901:1.31,k%2?.981:.904,-Math.atan2(d*2.861,wallB-wallA),k%2?'sheet':'shirt')
   }
  }
 }
}
function barrow(x,z){
 const y=rampY(z)
 for(let d of [-1,1]){
  I('tire',x+d*.404,y+.311,z,.574,.574,.756,0x29292a,'flat',0,pi/2)
  hoop(x+d*.409,y+.311,z,.237,steel,0,pi/2)
  for(let i=0;i<16;i++){
   let a=pi*i/8
   line([x+d*.411,y+.311,z],[x+d*.411,y+.311+.258*Math.sin(a),z+.257*Math.cos(a)],.005,steel,'metal')
  }
  B(x+.354*d,y+.583,z,.053,.113,1.734,coffee,'wood')
  line([x+.319*d,y+.563,z-.791],[x+.322*d,y+.792,z+1.592],.035,coffee,'wood',true)
  for(let i=0;i<3;i++)B(x+d*.347,y+.723+.139*i,z,.044,.096,1.542,0x9b7356,'honey')
  for(let q of [-.714,.717])B(x+d*.323,y+.493,z+q,.063,1.039,.053,0x755744,'wood')
 }
 C(x,y+.317,z,.049,.958,iron,'metal',0,0,pi/2)
 B(x,y+.587,z,.746,.046,1.525,0xa17755,'honey')
 for(let i of [-1,1])B(x,y+.769,z+.717*i,.677,.414,.041,0x795637,'wood')
 model('cardboard_box_01',x,y+.631,z-.195,.546,-.133)
 model('wicker_basket_02',x,y+.631,z+.419,.325,.28)
 solid(x,z+.162,.896,1.969,y,y+1.049)
 softShade(x,y,z,1.295,2.644,.46)
}
function stoop(x,z,s){
 const y=rampY(z)
 for(let j=-2;j<=2;j++){
  B(x+.09*j,y+.436,z,.081,.043,1.635,0xa07148,'honey')
  if(j===0)continue
  B(x-.201*s,y+.706+.132*j,z,.061,.124,1.633,0x997251,'honey')
 }
 for(let t of [-1,1]){
  B(x-.194*s,y+.479,z+.681*t,.074,1.041,.069,porch,'metal')
  B(x+.182*s,y+.173,z+.681*t,.069,.467,.074,porch,'metal')
 }
 solid(x,z,.461,1.612,y,y+.987)
 seat(x,y,z,pi/2*s,1.464,.451)
}
function backyard(vines){
 barrow(-16.363,-21.166)
 stoop(-10.812,-23.387,-1)
 for(let [x,z,s]of [[-16.684,-16.585,1],[-10.987,-17.121,-1],[-16.036,-31.644,1],[-10.759,-28.631,-1]]){
  const y=rampY(z)
  model('planter_pot_clay',x,y,z,.414,.6*r())
  solid(x,z,.446,.419,y,y+.459)
  vines.crown(x,y+.378,z,.345,.318,29,.527,true)
  shrub(x,y+.417,z,.33,.486,.39,0x568243)
  for(let j=0;j<9;j++)verge(x-.43*s,y,z+r()*1.812-.853)
 }
 for(let [x,z]of [[-16.794,-25.989],[-10.741,-31.11]]){
  bike(x,rampY(z),z,0x3c6662,1.403)
  solid(x,z,.537,1.81,rampY(z),rampY(z)+.985)
 }
 parkBike(-11.426,rampY(-20.196),-20.196,0x277f7d,-pi/2-.237,true)
 parkBike(-16.44,rampY(-29.22),-29.22,0xad3c29,pi/2-.131,true)
}
export function letter(){
 paving()
 const vines=climbers('Letter Lane • planters and rails',x0,-22.46)
 const lineDry=laundry(19132)
 for(let j=0;j<4;j++){
  const z=-15.013-j*4.533
  storey(wallA,z,1,11+j*2,11.396,vines,lineDry)
  storey(wallB,z,-1,12+j*2,4.847,vines,lineDry)
 }
 arch(-12.866,2.292,.693);arch(-32.119,4.691,.868)
 for(let s of [-1,1]){
  const x=x0+s*2.981
  wall(x,.633,-32.121,1.154,4.274,.715,brick,'brick')
  B(x,4.923,-32.113,1.287,.115,.822,light,'stone')
 }
 label(x0,4.212,-12.49,1.869,.411,'安 信 里','#574336','#d5c7a9',0,'LETTER   LANE')
 label(x0,5.081,-32.617,2.127,.433,'安 信 里','#574336','#d5c7a9',pi,'LETTER   LANE')
 label(x0,3.09,-.379,1.591,.474,'安信里　↑','#fcf9dd','#275464',0,'LETTER LANE')
 B(x0,3.095,-.467,2.078,.517,.147,green,'metal')
 for(let j=0;j<5;j++){
  const z=-1.67-2.239*j
  B(x0,3.384,z,2.117,.081,.065,porch,'metal')
  cable([x0-1.04,4.271,z],[x0+1.17,4.074,z-1.721],.524)
  if(j%2)lamps(x0,2.984,z,.406,porch)
  for(let s of [-1,1]){
   const x=s>0?-12.986:-14.89
   C(x,1.781,z,.035,3.551,0x776558,'metal')
   B(x,1.108,z+.578,.058,2.151,2.29,0xaf8b73,'brick')
   B(x,2.182,z+.578,.116,.116,2.289,0xd4ae8f,'stone')
  }
 }
 wires(lineDry);lineDry.finish('Letter Lane • linens',x0,-21.417,58)
 flush('Letter Lane • terraces',true,39)
 backyard(vines);vines.finish()
 detail('Letter Lane • steps and yard',x0,-21,52)
}
