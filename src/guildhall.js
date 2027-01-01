import {council} from './council.js'
// The Lantern Guildhall occupies a terrace above the old harbour. Both stairs
// are traversable. The doors, colonnade, balcony and roof share one centre line.
import {T,pi,v,B,C,S,instance as I,scene,model,solid,line,practical,light,obj,mats,material,flush,label,clamp,nocturne} from './engine.js'
import {height,ramp,foundation,cable,coffee,ink} from './quarter.js'
import {pad} from './salt.js'
import {iron,disk,hoop,wall,plant,paper,detail,steel} from './props.js'
import {seat} from './addresses.js'
import {bench} from './parks.js'
import {shrub,verge} from './understory.js'
import {addTree} from './flora.js'
import {climbers} from './climbers.js'
import {island} from './civic.js'
import {rack} from './building.js'
import {relief} from './signage.js'
import {landing,stairs} from './portals.js'
import {rakedRoof,gableFront} from './eaves.js'
import {lanterns,feastLight} from './paperlights.js'
import {fieldStop} from './fieldwork.js'
import {stream} from './sprigs.js'
const X=-120.571,F=4.433,Y=5.333,H=11.743,Z=-148.078
const red=0x8a3426,cherry=0x62281c,gold=0xc6904e,ash=0xddb981,brass=0xe0af61
const black=0x24282b,bronze=0x554230,coal=0x304045,cream=0xecd6ae,roof=0x41352e
const cedar=0x7b4430,inkwood=0x372824,green=0x315750,floorTile=0xb0a68a
const r=stream(7492),ry=pi*.5
export const guildLevel='Assembly room'
function grid(x,y,z,w,h,angle=0,n=3,c=bronze,clear=false){
 const a=Math.cos(angle),s=Math.sin(angle)
 const box=(u,v,t,width,height,depth,tint=c,mat='metal')=>B(x+u*a+t*s,y+v,z-u*s+t*a,width,height,depth,tint,mat,0,angle)
 box(0,0,0,w,h,.106,clear?0xebd9b1:0x6b706a,clear?'clear':'pane')
 for(let j=0;j<=n;j++){
  const k=j===0||j===n?.087:.049
  box((j/n-.5)*w,0,.067,k,h+.046,.055)
 }
 for(let j of [-.49,-.296,.296,.49])box(0,j*h,.067,w,.059,.056)
}
function fence(x,y,z,w,a,col=cedar){
 const dx=Math.cos(a),dz=-Math.sin(a),posts=Math.ceil(w/1.618)
 function q(u,h,t,width,height,depth,paint){
  B(x+u*dx-t*dz,y+h,z+u*dz+dx*t,width,height,depth,paint,'metal',0,a)
 }
 for(let h of [.095,.167,.83,.934])q(0,h,0,w+.054,h>.9?.077:.046,.082,col)
 for(let i=0;i<=posts;i++){
  const u=w*(i/posts-.5)
  q(u,.565,0,.089,1.074,.098,col)
  q(u,1.066,0,.134,.132,.121,gold)
  if(!i)continue
  for(let j=1;j<8;j++)q(u-j/8*w/posts,.502,0,.037,.682,.031,col)
  q(u-w/posts*.5,.519,0,w/posts,.041,.067,col)
 }
 solid(x,z,Math.abs(w*dx)+.074,Math.abs(w*dz)+.074,y,y+1.096)
}
function foot(x,y,z,h,w=.516){
 wall(x,y,z,w,h,w,red,'wall')
 for(let [v,l,b,c]of [[.11,.222,1.39,black],[.268,.091,1.276,gold],[.491,.431,1.179,bronze],[.73,.071,1.247,gold],[h-.326,.322,1.233,cherry],[h-.513,.053,1.18,gold],[h-.123,.165,1.463,inkwood]]){
  B(x,y+v,z,w*b,l,w*b,c,'metal')
 }
}
function bracket(x,y,z,scale=1){
 for(let i=0;i<3;i++){
  const w=(.502+.289*i)*scale
  B(x,y+i*.157*scale,z,w,.143*scale,.333*scale,i===1?green:cherry,'wood')
  for(let k of [-1,1]){
   const u=x+k*(w*.5-.118*scale)
   B(u,y+i*.17*scale,z,.127*scale,.193*scale,(.467+i*.304)*scale,red,'wood')
   B(u,y+i*.17*scale,z-(.242+i*.151)*scale,.091*scale,.113*scale,.045*scale,gold,'metal')
  }
 }
}
function courtyard(lights){
 foundation([-144.49,-177,48.038,40.752],4.317)
 pad(X,F,-156.912,47.918,39.996,floorTile,'deck',2.693)
 for(let s of [-1,1]){
  // The side terraces and gatehouses hold the slope back.
  const x=X+s*16.123,w=15.427
  wall(x,F,-170.834,w,7.654,11.721,0xb98c69,'brick')
  rakedRoof(x,F+7.541,-170.834,w+.537,12.317,1.366,.714,.194,1)
  const face=x-w*.505*s
  for(let h of [0,.654,3.727,3.945,7.228]){
   B(x,F+h,-170.834,w+.377,.139,12.07,h===0?inkwood:h===3.727?green:ash,'stone')
  }
  for(let i=0;i<5;i++){
   let z=-175.321+i*2.194
   grid(face,F+5.59,z,1.925,2.178,-s*ry,3,green)
   grid(face,F+1.978,z,1.615,1.863,-s*ry,3,cherry)
   if(i%2===1){
    B(face-s*.108,F+3.517,z,.583,.234,2.469,bronze,'wood')
    model('exterior_aircon_unit',face-s*.199,F+.13,z,.655,-s*ry)
    for(let v of [-1,1])C(face-s*.146,F+1.257,z+.56*v,.016,1.377,iron,'metal')
   }
   let u=x+(i-2)*2.806
   grid(u,F+5.59,-176.771,2.013,2.115,pi,3,green)
   grid(u,F+1.91,-176.761,1.957,1.617,pi,3,coffee)
  }
  C(face-.103*s,F+3.33,-175.897,.086,7.233,0x5e5744,'metal')
  for(let h of [2.11,4.113,6.106])C(face-.103*s,F+h,-175.897,.097,.136,0xb5b5a6,'metal')
  const x0=X+s*7.586
  wall(x0,F,-176.561,1.656,4.889,.918,0x8a7861,'stone')
  for(let y of [.217,4.625,4.996])B(x0,F+y,-176.566,1.889,.183,1.176,inkwood,'metal')
  lights.attach(x0,F+4.227,-177.186,1.121,.31)
  lights.attach(x0,F+4.464,-175.814,.955,.265)
  for(let f of [-1,1])line([x0+f*.543,F+3.972,-176.867],[x0+f*.553,F+4.738,-177.531],.037,brass,'metal')
  // Low paired masonry planters, worn edges and trees frame the court.
  island(X+s*5.745,F,-170.473,1.621,6.638,0x556b3c)
  addTree(X+s*5.74,F+.325,-173.061,.797,2)
  addTree(X+s*5.745,F+.311,-167.952,.708,1)
  bench(X+s*4.223,F,-171.146,-s*ry,2.458)
  for(let z of [-172.241,-165.371])model('planter_pot_clay',X+s*7.415,F,z,.681,.094)
  wall(X+s*17.823,F,-149.895,11.965,3.496,24.551,0xb39371,'wall')
  B(X+s*17.954,F+3.616,-149.917,12.1,.381,24.987,0x593d2c,'tile')
  // The front colonnade continues around the side wings.
  for(let j=0;j<4;j++){
   const u=X+s*(14.191+j*2.897)
   foot(u,F,-161.681,3.48,.409)
   grid(u,F+1.899,-162.193,1.623,1.945,pi,4,inkwood)
  }
  for(let k=0;k<8;k++)verge(X+s*(6.7+.14*Math.sin(k)),F,-166.273-k*1.046)
  const col=X+s*3.587
  B(col,F+.31,-175.756,.514,.637,.558,coal,'stone')
  C(col,F+.873,-175.756,.096,.518,bronze,'metal')
  disk(col,F+1.22,-175.764,.31,.077,gold,'metal')
  solid(col,-175.752,.494,.539,F,F+1.231)
  lights.attach(col,F+1.126,-175.767,.417,.081)
  // Raised side screens and granite cheek walls at the stair.
  for(let j=0;j<7;j++){
   const y=F+.238+.137*j,z=-162.38+j*.439
   for(let x of [5.411,9.162,12.491]){
    B(X+s*x,y,z,.416,.573,.461,0xc4ae8e,'stone')
    solid(X+s*x,z,.387,.423,F,y+.287)
   }
  }
 }
 // A row of brass lanterns crosses the court at three different heights.
 for(let [j,z] of [-175.852,-170.096,-164.142].entries()){
  const y=F+5.876+j*.484,run=16.965
  cable([X-run*.5,y,z],[X+run*.5,y,z],.931,.017,inkwood)
  for(let k=-5;k<=5;k++){
   const t=(k+5.91)/11.82
   lights.attach(X+run*(t-.5),y-3.724*t*(1-t),z,.829+.063*(k%2),.141,.264)
  }
 }
 for(let q of [-1,1]){
  B(X+q*2.162,F+.009,-169.613,.126,.019,14.36,0xa48358,'metal')
  B(X+q*2.338,F+.009,-169.613,.045,.019,14.36,bronze,'metal')
 }
 for(let j=0;j<7;j++){
  let y=F+.9*(j+1)/7,z=-162.344+.427*j
  B(X,y-.542,z,25.522,1.083,.442,0xcbbda5,'stone')
  B(X,y-.032,z-.202,25.531,.067,.079,0xe2ca98,'stone')
 }
 ramp(X-12.759,-162.57,X+12.759,-159.435,(_,z)=>F+.9*clamp((z+162.557)/3.003))
 pad(X,Y,-148.012,25.699,23.298,0xa8a18b,'stone',1.393)
 for(let s of [-1,1])B(X+s*6.997,F+2.429,-177.022,.081,4.506,.159,gold,'metal')
 // The keeper's brass selector. Tie it to the entire string, including the hall.
 const u=X-3.596,k=-175.754
 B(u,F+1.39,k,.707,.391,.448,bronze,'metal')
 label(u,F+1.415,k-.247,.661,.263,'灯　会','#f8d398','#76321f',pi,'LANTERNS')
 for(let s of [-1,1])C(u+s*.145,F+1.616,k,.078,.056,s>0?red:gold,'metal')
 flush('Guildhall • lantern courtyard and terraces',true,46)
}

const sx=10.375,start=-156.781,end=-144.582,sw=2.457
function flights(){
 landing(guildLevel,H,[X-12.58,-160.41,25.16,23.306],(x,z)=>{
  if(Math.abs(Math.abs(x-X)-sx)<sw*.5&&z<end+.03&&z>=start-.61)return false
  return true
 })
 const n=36,step=(end-start)/n,rise=(H-Y)/n
 for(let sign of [-1,1]){
  const x=X+sx*sign
  const foot=(u,z)=>Y+(H-Y)*clamp((z-start)/(end-start))
  stairs([x-sw*.5,start-.197,x+sw*.5,end+.077],guildLevel,start,end)
  ramp(x-sw*.5,start-.197,x+sw*.5,end+.039,foot)
  for(let j=0;j<n;j++){
   const h=Y+rise*(j+1),z=start+step*(j+.5)
   B(x,h-.139,z,sw,.266,step+.006,cedar,'oak')
   B(x,h-.031,z-.016,sw+.061,.062,step+.041,0xb58954,'oak')
   B(x,h-.037,z-step*.5-.041,sw+.086,.019,.023,brass,'metal')
   for(let s of [-1,1]){
    const u=x+s*sw*.5
    B(u,h+.416,z,.067,.889,.074,cedar,'metal')
    solid(u,z,.118,step+.021,h-.591,h+1.064)
    if(j%4===0){
     B(u,h+.478,z,.182,1.266,.207,inkwood,'oak')
     I('round',u,h+1.108,z,.212,.166,.247,brass,'metal')
    }
   }
  }
  let slope=-Math.atan2(H-Y,end-start)
  for(let s of [-1,1]){
   const u=x+s*sw*.5
   for(let [k,b]of [[-.176,.123],[.144,.036],[.874,.051],[1.019,.087]])line([u,Y+k,start],[u,H+k,end],b,k===.874?gold:cherry,'metal',true)
  }
  B(x,(Y+H)/2-.205,(start+end)/2,sw,.287,Math.hypot(end-start,H-Y)+.144,inkwood,'oak',slope)
  // Close off the space beneath the upper landing from the ground floor.
  wall(x,Y,-141.094,sw,H-Y-.213,6.826,bronze,'wood')
  for(let s of [-1,1])B(x+s*1.146,Y+.343,start,.299,.641,.327,black,'metal')
  for(let j=0;j<6;j++)practical(x,foot(x,start+step*j*6)+1.472,start+step*j*6,0xffbd68,4.387,3.387,.84,.08)
  B(x,H-.136,-158.625,sw+.113,.244,3.518,cedar,'oak')
  B(x,H-.152,-140.943,sw+.133,.303,7.262,cedar,'oak')
  for(let s of [-1,1]){
   const w=s>0?1.092:1.873
   const u=x+sign*s*(sw*.5+w/2)
   B(u,H-.154,-148.768,w+.025,.309,23.15,cedar,'oak')
   fence(u,H,-160.227,w,0)
  }
  fence(x,H,-156.986,sw,0)
  fence(x,H,-160.236,sw,0)
 }
 B(X,H-.167,-148.876,14.827,.325,22.895,0x614638,'oak')
 fence(X,H,-160.306,14.726,0)
}
function tower(lights){
 const front=-159.095
 // First floor, open doors to the main hall and two side stairs.
 for(let sign of [-1,1]){
  const x=X+6.557*sign
  for(let [a,b]of [[2.307,6.392],[6.664,9.053],[11.714,12.582]]){
   const q=X+sign*(a+b)/2
   wall(q,Y,front,b-a,H-Y-.216,.304,0x6f4534,'wall')
   grid(q,Y+2.901,front-.208,(b-a)*.913,4.716,pi,Math.ceil(b-a),inkwood)
  }
  // Daylight enters through tall recessed windows within the hall.
  for(let j=0;j<4;j++){
   let z=-154.775+j*4.049
   wall(x,Y,z,.413,.863,4.08,inkwood,'wood')
   wall(x,Y+5.292,z,.412,.982,4.11,inkwood,'wood')
   grid(x,Y+3.058,z,3.645,4.528,-sign*ry,4,bronze,true)
   solid(x,z,.221,3.854,Y,Y+5.696)
   B(x+.176*sign,Y+3.056,z,.048,4.377,3.659,0xd6a460,'pane')
   B(x-.308*sign,Y+.79,z,.189,.164,3.872,gold,'metal')
   B(x-.229*sign,Y+5.41,z,.316,.154,3.839,gold,'metal')
  }
  for(let j=0;j<5;j++)foot(x,Y,-156.861+j*4.062,H-Y-.088,.619)
  wall(x,Y,-138.719,.481,H-Y,2.455,cherry,'wood')
  const u=X+12.646*sign
  wall(u,Y,-148.13,.247,H-Y,21.959,0xc6a47e,'wall')
  for(let j=0;j<3;j++){
   const z=-153.746+j*4.26
   grid(u-sign*.168,Y+3.257,z,3.651,4.89,-sign*ry,5,cherry)
   grid(u+sign*.179,Y+3.284,z,3.652,4.914,sign*ry,5,cherry)
  }
  for(let t of [2.346,6.575,8.911,11.791]){
   const a=X+t*sign
   foot(a,Y,front-.406,5.861,.493)
   bracket(a,Y+5.369,front-.608,1.185)
   lights.attach(a,Y+5.103,front-1.286,1.054,.426)
  }
  B(X+sx*sign,Y+4.621,front,2.684,3.101,.382,cedar,'oak')
  label(X+sx*sign,Y+3.688,front-.244,2.257,.571,'议 事 厅','#e9c37c','#38261a',pi,'ASSEMBLY ROOM   ↑')
 }
 wall(X,Y,-137.635,25.113,H-Y,.323,0x83604d,'brick')
 B(X,Y+5.223,front,5.639,2.126,.373,0x4e3731,'wood')
 for(let y of [Y+4.273,Y+5.776])B(X,y,front-.329,5.379,.181,.244,gold,'metal')
 B(X,Y+4.948,front-.301,5.118,1.066,.194,inkwood,'metal')
 relief(X,Y+4.954,front-.461,4.176,.727,.132,'灯海商会',0xffd791,pi,279,.74)
 for(let y of [H-.734,H-.539,H-.331])B(X,y,-159.67,25.623,.164,.619,y===H-.539?inkwood:bronze,'wood')
 // Broad roof over the outer stairs, followed by a recessed assembly level.
 rakedRoof(X,H-.332,-148.386,29.144,25.852,1.886,.467,.559,0,false)
 for(let sign of [-1,1]){
  const u=X+12.434*sign
  wall(u,H,-148.438,.287,4.284,21.032,0xae7e57,'wall')
  fence(X+sign*12.371,H,-149.002,21.977,ry)
  for(let j=0;j<5;j++){
   const z=-156.606+j*4.109
   grid(u+sign*.178,H+2.245,z,3.88,3.346,sign*ry,6,inkwood)
   grid(u-sign*.178,H+2.122,z,3.618,3.266,-sign*ry,5,green)
  }
  for(let t of [1.976,5.547,9.213,12.39]){
   const a=X+sign*t
   foot(a,H,front-.117,4.315,.289)
   bracket(a,H+3.902,front-.054,.841)
   lights.attach(a,H+3.771,front-.676,.897,.231)
  }
  wall(X+sign*6.934,H,front- .024,9.645,4.153,.196,0xc2a079,'wall')
  for(let j=0;j<4;j++)grid(X+sign*(3.304+2.383*j),H+2.202,front-.166,2.131,3.107,pi,4,inkwood)
 }
 B(X,H+3.85,front,4.241,1.027,.273,cherry,'metal')
 B(X,H+3.881,front-.173,3.997,.571,.214,bronze,'metal')
 label(X,H+3.876,front-.291,3.863,.556,'同舟共济','#fae3b6','#3e2718',pi,'BY THE SAME TIDE')
 wall(X,H,-137.699,24.845,4.598,.394,0x875b3e,'wood')
 B(X,H+4.365,-148.312,25.564,.446,21.684,bronze,'oak')
 // Main cornice, smaller attic and timber gable above the lantern gallery.
 rakedRoof(X,H+4.252,-148.468,31.143,27.195,3.417,1.207,.911)
 B(X,H+6.302,-148.501,20.679,2.172,18.255,0xc1996c,'wall')
 for(let s of [-1,1])for(let j=-3;j<=3;j++)grid(X+j*2.755,H+6.361,-148.488+s*9.187,2.519,1.616,s<0?pi:0,5)
 rakedRoof(X,H+7.15,-148.461,23.645,20.907,2.177,.806,.498)
 gableFront(X,H+7.977,-148.645,15.185,16.576,2.722)
 flush('Lantern Guildhall • balcony, brackets and gable',true,47)
}
export function guildhall(){
 const lights=lanterns(X,-158.163)
 courtyard(lights);flights();tower(lights);lobby(lights);council(guildLevel)
 lights.finish(X-3.596,-176.092,F+1.511)
}

function voussoirs(x,y,z,r,h,b,colour,band=gold,n=38){
 const step=pi/n
 for(let j=0;j<n;j++){
  let a=(j+.5)*step
  let angle=Math.atan2(h*Math.cos(a),-r*Math.sin(a)),length=Math.hypot(h*Math.cos(a),r*Math.sin(a))*step
  let u=x+r*Math.cos(a),v=y+h*Math.sin(a)
  B(u,v,z,length+.035,b,b*.94,j%3===0?bronze:colour,'metal',0,0,angle)
  B(u,v,z,length+.021,b*.66,b+.023,colour,'metal',0,0,angle)
  B(u,v,z,length+.024,b*.173,b+.074,band,'metal',0,0,angle)
 }
}
function fixture(x,y,z,s,lights){
 // A curved bracket and openwork knot below the horizontal cantilever.
 const u=x-.718*s,h=y+.188
 B(x,y-.19,z,.211,1.226,.293,black,'metal')
 B(x-.354*s,y+.158,z,1.024,.072,.165,brass,'metal')
 B(x-.354*s,y+.097,z,.968,.051,.108,bronze,'metal')
 for(let side of [-1,1]){
  let zz=z+.129*side
  line([x-.07*s,y-.667,zz],[u,y+.092,zz],.026,brass,'metal')
  hoop(x-.227*s,y-.111,zz,.143,brass)
  hoop(x-.549*s,y-.013,zz,.062,gold)
  hoop(x-.238*s,y-.449,zz,.083,bronze)
  S(u-.091*s,y+.141,zz,.081,.085,.09,brass,'metal')
 }
 lights.attach(u-.112*s,y+.076,z,.887,.226,.906)
}
function lobby(lights){
 const z=-148.384,wallZ=-138.996
 // Narrow reflective borders read from the bronze double doors across the threshold.
 B(X,Y+.007,z,12.977,.033,20.646,0x4e4036,'flat')
 for(let j=-5;j<=5;j++)for(let k=0;k<17;k++){
  const u=X+j*1.161,t=-158.446+1.224*k
  B(u,Y+.019,t,1.153,.022,1.217,r()<.414?0x544536:0x504635,'metal')
 }
 for(let side of [-1,1]){
  for(let u of [2.164,5.569]){
   B(X+u*side,Y+.031,z,.136,.006,20.456,gold,'metal')
   B(X+(u-.149)*side,Y+.031,z,.019,.006,20.456,brass,'metal')
  }
  for(let t of [-154.776,-150.719,-146.664,-142.618]){
   // Inner translucent paper and luminous window bars.
   let x=X+6.399*side
   B(x,Y+3.055,t,.053,4.355,3.581,0xdcb378,'glow')
   for(let k=0;k<=4;k++)B(x-.065*side,Y+3.069,t+(k-2)*.894,.151,4.571,.043,bronze,'metal')
   for(let k=0;k<=5;k++)B(x-.086*side,Y+.881+.876*k,t,.142,.043,3.595,bronze,'metal')
   B(x-.189*side,Y+.815,t,.342,.153,3.74,gold,'metal')
   practical(x-.248*side,Y+2.897,t,0xffc374,11.258,5.48,.063,.172)
  }
  for(let j=0;j<4;j++){
   const t=-156.851+j*5.396,u=X+4.218*side
   foot(u,Y,t,6.131,.592)
   for(let k of [-1,1]){
    const a=u+.251*k
    B(a,Y+3.259,t-.309,.027,4.952,.03,brass,'metal')
    B(a,Y+3.266,t+.314,.029,4.937,.03,gold,'metal')
   }
   bracket(u,Y+5.381,t,1.138)
   fixture(u-.331*side,Y+3.692,t,side,lights)
   B(u,Y+.513,t-.321,.651,.58,.057,black,'metal')
   hoop(u,Y+.513,t-.368,.194,gold)
   disk(u,Y+.513,t-.362,.152,.011,bronze,'metal',pi/2)
   if(side===1)voussoirs(X,Y+3.761,t,4.162,2.114,.336,bronze,gold)
  }
  for(let t of [-154.071,-147.014])bench(X+5.711*side,Y+.026,t,-side*ry,2.496)
  // Recessed pediments around the elevator ledger wall.
  const u=X+2.011*side
  foot(u,Y,wallZ-.093,4.782,.424)
  B(u,Y+2.564,wallZ-.399,.246,3.419,.121,ash,'stone')
  fixture(u+.056*side,Y+4.271,wallZ-.714,side,lights)
  const a=X+3.176*side
  B(a,Y+2.438,wallZ-.219,.223,.881,.165,bronze,'metal')
  I('round',a,Y+2.444,wallZ-.371,.242,.563,.231,0xffda88,'glow')
  for(let k of [-1,1])disk(a,Y+2.444+k*.298,wallZ-.371,.162,.09,black,'metal')
  practical(a,Y+2.439,wallZ-.698,0xffc56c,13.36,4.6,.167,.341)
 }
 // Inlaid lift doors and a circular fanlight terminate the view.
 wall(X,Y,wallZ,12.032,6.242,.372,0xaa8c69,'brick')
 for(let a of [.218,3.777,4.457,4.632]){
  B(X,Y+a,wallZ-.237,a<3?11.964:4.939,.147,.278,black,'metal')
  B(X,Y+a+.089,wallZ-.313,a<3?11.961:4.76,.038,.196,gold,'metal')
 }
 B(X,Y+1.469,wallZ-.327,2.241,2.94,.183,inkwood,'wood')
 disk(X,Y+2.703,wallZ-.396,1.046,.111,inkwood,'metal',pi/2)
 voussoirs(X,Y+2.704,wallZ-.536,1.083,.829,.221,black)
 for(let k=-4;k<=4;k++){
  const a=k*pi/10
  line([X,Y+2.703,wallZ-.523],[X+Math.sin(a),Y+2.704+Math.cos(a)*.768,wallZ-.52],.022,gold,'metal')
 }
 for(let s of [-1,1]){
  const u=X+.494*s
  B(u,Y+1.368,wallZ-.454,.966,2.659,.108,0x78533a,'metal')
  for(let k=0;k<3;k++)B(u,Y+.575+k*.794,wallZ-.519,.738,.707,.014,bronze,'metal')
  C(u-.338*s,Y+1.44,wallZ-.593,.023,.563,brass,'metal')
  B(X+1.119*s,Y+1.362,wallZ-.444,.217,2.704,.251,gold,'metal')
 }
 B(X,Y+2.748,wallZ-.577,2.179,.119,.156,black,'metal')
 B(X+1.547,Y+1.619,wallZ-.268,.212,.376,.086,black,'metal')
 S(X+1.554,Y+1.617,wallZ-.323,.071,.072,.026,0xeecd87,'glow')
 label(X,Y+4.119,wallZ-.359,3.183,.501,'档　案　库　房','#e5d798','#312b20',pi,'ARCHIVE    /    SEALED')
 fieldStop(X+1.547,Y+1.644,wallZ-.326,'Read the plaque',({talk})=>talk({job:'Guildhall vault',name:'First transfer',text:'At the final bell the guild entrusted its films to the projectionist. Each leader carries the cutter’s mark. The brass can stays with the keeper. The film goes to Tide Cinema.',chapter:4}))
 for(let j=0;j<6;j++){
  let t=-156.719+j*3.056
  B(X,Y+5.997,t,12.638,.294,.154,cherry,'oak')
  B(X,Y+5.793,t,11.082,.063,.216,bronze,'metal')
  B(X,Y+5.753,t,11.138,.033,.224,gold,'metal')
 }
 for(let t of [-155.065,-149.146,-143.303]){
  C(X,Y+5.723,t,.013,.878,inkwood,'metal')
  I('bowl',X,Y+5.144,t,.571,.347,.571,0xf2d59b,'glow')
  for(let j of [5.354,5.298,4.947])disk(X,Y+j,t,j===4.947?.193:.321,.056,gold,'metal')
  practical(X,Y+5.087,t,0xffd083,16.21,7.08,.722,.318)
 }
 detail('Guildhall • vaulted lantern walk',X,-148.96,66)
}
