// Pillow and blanket on a raised and slightly reclined hospital bed.
import {T,scene,v,pi,clamp,B,C,S,instance as I,model,obj,mats,solid,label,line,practical,light} from './engine.js'
import {seat,screens} from './addresses.js'
import {wall,iron,steel,disk,hoop,detail,plant,paper} from './props.js'
import {waiting,lined,swing,fluorescents} from './civic.js'
import {fabricate} from './fabricate.js'
import {fieldStop,animateNear} from './fieldwork.js'
import {breeze} from './sprigs.js'
const f=3.768,rail=0xbcc2ba,enamel=0xe6e8db,ink=0x2c464a,letters=0x3b666b,steelblue=0x628b9d,teal=0x376877
const wood=0xc69861,panel=0xdbbd94,linen=0xfff5de,grey=0xb0bbb6,bluish=0xafcbd2,pale=0xcfddd1
let bed,duvet
const loop=new T.TorusGeometry(.058,.008,5,16)
function frame(){
 const g=fabricate(),{rod,round,box,hoop,curve,orb}=g
 round(0,.304,.035,.716,.084,1.732,grey)
 for(let s of [-1,1]){
  for(let e of [-1,1]){
   let z=e*.846,x=s*.417
   rod([x,.135,z],[x,.42,z],.029,rail,true)
   round(x,.172,z,.111,.103,.171,enamel)
   hoop(x,.09,z+.041,.069,.021,ink,[0,pi/2,0],24)
   rod([x-.035,.09,z+.041],[x+.035,.09,z+.041],.054,grey,true)
   box(x+s*.036,.175,z-.085,.069,.027,.089,teal)
  }
  const x=.426*s
  rod([.709*x,.313,.514],[.711*x,.669,-.539],.024,rail)
  rod([.709*x,.313,-.544],[.711*x,.669,.489],.024,rail)
  round(s*.49,.642,-.021,.069,.107,2.146,grey)
  for(let y of [.669,.908])curve([[x*1.251,y-.116,-.706],[x*1.251,y,-.691],[x*1.251,y,-.514],[x*1.251,y,.721],[x*1.251,y,.778],[x*1.251,y-.139,.832]],.021,rail,18)
  for(let t=0;t<6;t++)rod([x*1.253,.664,-.508+t*.248],[x*1.253,.902,-.508+t*.248],.011,rail)
  round(x*1.255,.935,.097,.073,.069,1.357,enamel)
 }
 round(0,.628,.011,1.031,.106,2.17,enamel)
 round(0,.735,.008,.988,.16,2.106,linen)
 round(0,.962,-.784,.989,.128,.844,linen,[.522,0,0])
 orb(0,1.071,-.748,.382,.097,.251,0xfffcf4,[.531,0,0])
 for(let j=0;j<2;j++){
  const z=j?1.081:-1.061,y=j?.822:1.011
  round(0,y,z,1.049,j?.491:.837,.083,enamel)
  round(0,y,z+(j?.05:-.05),.867,.199,.03,bluish)
  round(0,y+(j?.154:.269),z,.465,.068,.104,grey)
 }
 box(-.147,.839,1.147,.447,.203,.008,0xf0e6cd)
 for(let j=0;j<5;j++)box(-.147,.778+j*.027,1.155,j%2?.341:.261,.006,.007,steelblue)
 return g.mesh('Reclined ward bed')
}
function bedcover(){
 const g=new T.BufferGeometry(),p=[],n=[],tint=[]
 const a=28,h=21
 for(let k=0;k<=h;k++){
  let u=k/h,z=-.568+1.565*u
  for(let j=0;j<=a;j++){
   const v=j/a*2-1,fall=clamp((Math.abs(v)-.841)/.159),v0=fall*fall
   const x=.56*v-.039*Math.sign(v)*v0
   const rise=Math.pow(1-u,6)*.117
   const pleat=.014*Math.cos((v+u*.18)*17.+Math.sin(26*u+v*2.11))+.009*Math.sin(u*53+v*3.6)
   const y=.871+rise+.047*(1-v*v)-v0*.203+pleat+.035*(k===2)
   p.push(x,y,z+Math.cos(13*v+u*3.4)*.019)
   const c=new T.Color(k<4?linen:k===4?0x7e9b9a:bluish).multiplyScalar(.946+.051*Math.sin(v*31+u*5))
   tint.push(c.r,c.g,c.b)
   const m=p.length/3-1
   if(k*j)n.push(m-a-2,m-1,m-a-1,m-a-1,m-1,m)
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(tint,3))
 g.setIndex(n);g.computeVertexNormals()
 const o=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.859}))
 o.castShadow=o.receiveShadow=true;return o
}
function serviceRail(x,z,j){
 for(let a of [1.577,1.922]){
  const y=f+a
  B(x,y,z,3.508,.212,.137,grey,'metal')
  B(x,y,z+.054,3.425,.171,.058,linen,'flat')
  for(let k=-3;k<=3;k++){
   const u=x+.436*k
   B(u,y,z+.094,.241,.133,.033,0xfffee8,'metal')
   if((k+j)%2){
    disk(u,y,z+.122,.041,.02,k%3?letters:steelblue,'metal',pi/2)
    disk(u,y,z+.141,.022,.022,ink,'metal',pi/2)
   }else{
    for(let w of [-1,1])B(u+w*.032,y,z+.121,.012,.037,.017,ink,'metal',0,0,w*.321)
    B(u,y+.039,z+.121,.01,.031,.017,ink,'metal')
   }
  }
 }
 const a=x-.817
 C(a,f+1.447,z+.211,.066,.249,0x93babe,'clear')
 C(a,f+1.391,z+.21,.053,.121,0x9bd2d8,'flat')
 C(a,f+1.576,z+.209,.075,.067,steelblue,'metal')
 B(a,f+1.622,z+.155,.024,.089,.114,rail,'metal')
 S(a,f+1.657,z+.206,.051,.056,.059,teal,'metal')
 // The reading light and call panel are independent of the main ceiling light.
 const u=x+1.445
 B(u,f+2.154,z+.146,.147,.297,.144,steel,'metal')
 for(let side of [-1,1])line([u+.043*side,f+2.124,z+.177],[u+.023*side,f+2.327,z+.477],.017,rail,'metal')
 I('round',u,f+2.322,z+.483,.387,.083,.244,0xfff0d7,'metal')
 I('round',u,f+2.286,z+.483,.332,.029,.182,0xffebba,'glow')
 practical(u,f+2.231,z+.48,0xffd396,6.818,2.655,.93,.194)
 label(x,f+2.338,z+.116,1.46,.356,'0'+(j+1)+'　病 房','#e7f9ee','#396873',0,'RIDGE HOSPITAL')
}
function drip(x,z){
 C(x,f+.988,z,.014,1.792,rail,'metal')
 C(x,f+1.715,z,.009,1.368,rail,'metal')
 C(x,f+1.268,z,.034,.087,ink,'metal')
 for(let j=0;j<5;j++){
  let a=pi*j/2.5,t=x+.202*Math.sin(a),u=z+.201*Math.cos(a)
  line([x,f+.176,z],[t,f+.098,u],.016,rail,'metal')
  C(t,f+.067,u,.019,.074,rail,'metal')
  disk(t,f+.04,u,.041,.035,ink,'flat',pi/2)
 }
 B(x,f+2.391,z,.354,.019,.023,rail,'metal')
 I('round',x+.151,f+2.137,z,.162,.333,.074,0xb7cdcf,'flat')
 B(x+.151,f+2.154,z+.042,.139,.121,.012,linen,'flat')
 B(x+.166,f+2.141,z+.059,.079,.041,.008,teal,'flat')
 C(x+.151,f+1.953,z,.014,.064,rail,'metal')
 C(x+.151,f+1.901,z,.019,.082,0x76adcd,'clear')
 for(let i=0;i<16;i++){
  const p=t=>[x+.151-.262*t+.061*Math.sin(t*pi*2),f+1.866-t*.852,z+.011-.178*Math.sin(pi*t)]
  line(p(i/16),p((i+1)/16),.004,0xb2c6bc,'flat')
 }
}
function screen(x,z,j){
 C(x,f+3.212,z,.024,3.97,steel,'metal',pi/2)
 for(let end of [-1,1])C(x,f+3.732,z+1.913*end,.019,.996,steel,'metal')
 const m=84,n=11,pts=[],idx=[],col=[],q=new T.Color(j%2?0x709c99:0x8fabc0)
 for(let k=0;k<=m;k++)for(let i=0;i<=n;i++){
  const t=k/m,a=i/n,p=k*.929
  pts.push(Math.cos(p)*.067+.021*Math.sin(a*7.24+p),3.145-a*(2.844+.027*Math.cos(p*1.44)),t)
  const b=q.clone().multiplyScalar(.86+.172*Math.cos(p+.85)+a*.107)
  if(i===9||i===1)b.lerp(new T.Color(0xdbd6b8),.639)
  col.push(b.r,b.g,b.b)
  let g=pts.length/3-1
  if(k*i)idx.push(g-n-2,g-1,g-n-1,g-n-1,g-1,g)
 }
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 geom.setAttribute('color',new T.Float32BufferAttribute(col,3))
 geom.setIndex(idx);geom.computeVertexNormals()
 const mat=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.95})
 const cloth=obj(geom,mat,x,f,z-1.9,false)
 cloth.name='Privacy curtain • '+(j+1)
 cloth.userData.detail=[x,z,34]
 const hooks=new T.InstancedMesh(loop,mats.metal,11),hook=new T.Matrix4()
 hooks.frustumCulled=false;hooks.userData.detail=[x,z,26]
 scene.add(hooks)
 let last=-1
 let goal=j===2?1:0,t=goal
 const stop=fieldStop(x,f+1.377,z+1.684,goal?'Open privacy curtain':'Draw privacy curtain',({sound})=>{
  goal=1-goal
  stop.verb=goal?'Open privacy curtain':'Draw privacy curtain'
  sound('page')
 })
 animateNear(x,z,38,(_,dt)=>{
  t+=clamp(goal-t,-dt*1.028,dt*1.028)
  if(t===last)return
  last=t;cloth.scale.z=.888+2.924*t*t*(3-2*t)
  for(let i=0;i<11;i++)hooks.setMatrixAt(i,hook.makeTranslation(x,f+3.197,z-1.9+i*cloth.scale.z*.1))
  hooks.instanceMatrix.needsUpdate=true
 })
}

function bedstation(x,z,j){
 bed??=frame();duvet??=bedcover()
 for(let piece of [bed.clone(),duvet.clone()]){
  piece.position.set(x,f,z);scene.add(piece)
  piece.userData.detail=[x,z,51]
 }
 solid(x,z,1.134,2.243,f,f+1.204)
 serviceRail(x,z-1.43,j)
 drip(x-.922,z-.354)
 screen(x-1.597,z+.551,j)
 // Vitals cart, with a cable returning to the back rail.
 const a=x-.945,b=z-.935
 I('round',a,f+1.145,b,.487,.372,.202,rail,'metal')
 B(a,f+1.165,b+.113,.407,.281,.04,ink,'glass')
 B(a,f+.926,b,.081,.21,.113,rail,'metal')
 B(a,f+.857,b,.436,.052,.353,steelblue,'metal')
 for(let i=0;i<7;i++)B(a-.147+.047*i,f+1.028,b+.142,.02,.018,.01,i===4?0xb47849:enamel)
 for(let k=0;k<13;k++){
  const point=i=>[a-.17+.026*i,f+1.151+([0,0,.008,0,.043,-.036,0,0,.017,0,0,0,.003,0][i]),b+.151]
  line(point(k),point(k+1),.004,0x8eeea8,'glow')
 }
 B(a,f+.421,b,.503,.803,.381,rail,'metal')
 for(let h of [.165,.444,.69])B(a,f+h,b+.194,.394,.219,.034,enamel,'flat')
 for(let w of [-1,1])C(a+w*.151,f+.048,b,.031,.093,ink,'metal')
}
export function wards(cabinet){
 const edge=25.283,w=7.606,doorZ=-125.269
 for(let i=0;i<4;i++){
  let left=edge+i*w,right=left+w,mid=left+w/2,u=mid+1.209
  if(i)lined(left,f,-130.495,.186,4.161,10.319,pale,0x889fa0)
  for(let [a,b]of [[left,u-.938],[u+.939,right]]){
   lined((a+b)/2,f,doorZ,b-a,4.151,.219,linen,0x9eb9bc)
  }
  swing(u,f,doorZ,1.872,1,steelblue)
  B(u,f+3.224,doorZ,1.896,1.855,.235,linen,'wall')
  B(u+.853,f+1.17,doorZ-.654,.106,2.351,1.233,wood,'wood')
  B(u+.797,f+1.704,doorZ-.659,.023,.671,.799,steelblue,'pane')
  B(u+.705,f+1.152,doorZ-1.137,.178,.048,.114,steel,'metal')
  B(u-1.601,f+1.813,doorZ+.129,1.136,.593,.075,teal,'metal')
  label(u-1.602,f+1.812,doorZ+.182,1.104,.562,'病 房　0'+(i+1),'#f6fff4','#2c5a6b',0,'INPATIENTS')
  // Warmer wood against the blue corridor. A small washroom and a visitor bench.
  B(mid,f+2.08,-135.478,w-.21,4.124,.149,0xf6f4e8,'oak')
  for(let k=0;k<7;k++)B(mid+(k-3)*1.03,f+2.069,-135.382,.016,4.101,.021,0x554539,'flat')
  B(mid,f-.017,-130.504,w-.186,.052,10.102,0xe1d4ba,'laminate')
  B(left+1.531,f+2.103,-126.964,2.821,4.215,3.144,0xa2b8aa,'wall')
  solid(left+1.522,-126.997,2.799,3.111,f,f+4.209)
  swing(left+1.598,f,-128.573,1.017,-1,wood,true)
  label(left+1.564,f+2.644,-128.733,.788,.29,'洗手间','#ecf6f2','#2c5a74',pi,'WC')
  waiting(right-.686,f+.009,-129.307,3,-pi/2,steelblue)
  model('potted_plant_02',right-.657,f+.045,-127.39,1.356)
  const bx=mid-.385
  bedstation(bx,-133.742,i);cabinet(bx+1.135,-134.848,1)
  // A cup, a carafe and a folded patient letter.
  C(bx+1.414,f+1.087,-134.906,.078,.342,steelblue,'metal')
  C(bx+1.414,f+1.267,-134.906,.067,.043,teal,'metal')
  C(bx+1.252,f+.952,-134.737,.047,.127,linen,'metal')
  hoop(bx+1.289,f+.956,-134.706,.033,linen)
  paper(bx+1.018,f+.868,-134.76,.273)
  model('wooden_crate_01',left+.661,f+.047,-134.618,.464,.114)
  plant(left+.669,f+.518,-134.569,.747,.192,enamel)
  const wx=left+.147
  if(i)B(wx,f+2.184,-131.624,.117,2.753,4.522,teal,'metal')
  B(wx+.062,f+2.234,-131.641,.059,2.522,4.34,i?0xa1b4b3:0xd0e5ef,i?'pane':'clear')
  B(wx+.087,f+.842,-131.621,.435,.131,4.733,enamel,'stone')
  for(let j=0;j<5;j++)B(wx+.124,f+2.201,-133.772+j*1.064,.106,2.711,.076,rail,'metal')
  for(let j=0;j<2;j++)B(wx+.135,f+1.658+1.154*j,-131.66,.124,.077,4.385,enamel,'metal')
  // Light from the internal corridor, plus a warm reading light.
  fluorescents(mid,f+3.984,-131.017,1.656,0,0xffeace,6)
  practical(mid-2.994,f+2.06,-131.692,0xc0cdff,9.311,6.287,.36,.198)
  if(!i){
   light(26.533,5.917,-131.227,0xfff1d9,4.5,6.703)
   const x=bx+2.461,y=f+1.784,z=-135.306
   B(x,y,z,1.443,.899,.117,0x664027,'honey')
   B(x,y,z+.071,1.347,.802,.032,0xffefd1)
   screens.ward=label(x,y,z+.094,1.206,.683,'等一张海的照片','#595849','#f8ead1',0,'LEAVE A PRINT OF THE SEA')
   fieldStop(x,y,z+.155,'Leave a bedside photograph',({album})=>album('ward'),2.868)
   fieldStop(bx+1.017,f+.924,-134.737,'Read the folded letter',({talk})=>talk({job:'Bed one',name:'A request from the hill',text:'My father repaired boats for forty years. All he can see from here is the brick wall of the next building. Could you put a picture of the sea in that old frame? Any time of day will do.'}),1.569)
  }
 }
 detail('Ridge Hospital • patient rooms and service rails',40,-130,45)
}
