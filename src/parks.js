import {seat} from './addresses.js'
import {shrub} from './understory.js'
import {T,rand,pick,mix,pi,clamp,model,mats,instance as I,B,C,S,solid,line,flush,label,blocked} from './engine.js'
import {height,floor,ink,green,blue,antique,coffee,cable} from './quarter.js'
import {greens,leafy,tree} from './lane.js'
import {iron,steel,porcelain,ebony,rust,cream,disk,hoop,wall,table,plant,detail} from './props.js'
import {addTree} from './flora.js'
const bronze=0x8d6a49,bark=0x65432f,leaves=[0x486238,0x536c2b,0x557b42,0x315239,0x477639,0x7b8d32,0x648133]
const distance=(x,z,a,b)=>{
 const dx=b[0]-a[0],dz=b[2]-a[2],t=clamp(((x-a[0])*dx+(z-a[2])*dz)/(dx*dx+dz*dz))
 return Math.hypot(x-a[0]-t*dx,z-a[2]-t*dz)
}
let radiusTest
export function bench(x,y,z,a=0,len=1.794){
 seat(x,y,z,a,len,.469)
 const u=Math.cos(a),h=Math.sin(a)
 let p=(s,t)=>[x+s*u+t*h,z-s*h+t*u]
 const box=(s,v,t,w,b,d,c,m='metal',r=0)=>{
   let [qx,qz]=p(s,t)
   B(qx,y+v,qz,w,b,d,c,m,r,a)
 }
 for(let i=0;i<5;i++)box(0,.445,.244-.124*i,len,.055,.114,i%2?0x996342:0xa57957,'honey')
 for(let i=0;i<3;i++)box(0,.602+i*.142,-.246-i*.025,len,.119,.067,0xba805b,'honey',-.176)
 for(let j of [-1,1]){
  let t=j*(len*.5-.207)
  for(let s of [-1,1])box(t,.202,s*.211,.062,.429,.058,iron)
  box(t,.412,0,.066,.056,.647,iron)
  box(t,.667,-.347,.051,.587,.056,iron,'metal',-.182)
  box(t,.589,.189,.051,.285,.051,iron)
  box(t,.731,-.012,.062,.055,.514,iron)
 }
 solid(x,z,Math.abs(len*u)+Math.abs(.55*h),Math.abs(len*h)+Math.abs(.55*u),y,y+.961)
}
export function bin(x,y,z,clr=0x475a4a){
 C(x,y+.43,z,.243,.866,clr,'metal')
 for(let t of [.084,.848,1.146])C(x,y+t,z,.268,.072,iron,'metal')
 for(let s of [-1,1])B(x+s*.229,y+.954,z,.036,.441,.166,iron,'metal')
 for(let j=0;j<12;j++){let a=j*pi/6;B(x+.248*Math.sin(a),y+.452,z+.248*Math.cos(a),.076,.631,.026,0x87664e,'wood',0,a)}
 C(x,y+1.185,z,.189,.056,clr,'metal')
 solid(x,z,.482,.486,y,y+1.2)
}
function planter(x,y,z,r,a){
 B(x,y+.136,z,2.17*r,.353,.796,0xae8266,'brick',0,a)
 B(x,y+.348,z,2.24*r,.096,.858,0xcdb695,'stone',0,a)
 B(x,y+.401,z,2.06*r,.044,.72,0x463026,'stone',0,a)
 for(let j=0;j<8;j++){
  let t=(j-3.5)*r*.239,u=x+t*Math.cos(a),v=z-t*Math.sin(a)
  shrub(u,y+.395,v,.411,.426,.369,pick(leaves))
  leafy(u,y+.658,v,.416,.214,.461,59,leaves,.204)
  if(j%2===0)leafy(u,y+.791,v,.238,.141,.254,21,[0xff9d88,0xfebfbb,0xf9ce83,0xb94350],.101)
 }
 solid(x,z,a?.828:2.17*r,a?2.17*r:.828,y,y+.792)
}
function grate(x,y,z,s=1.124,ry=0){
 B(x,y+.027,z,s+.11,.079,s+.107,0x817365,'stone',0,ry)
 B(x,y+.067,z,s,.011,s,0x342f29,'metal',0,ry)
 for(let j=0;j<14;j++){
  let dx=s*(j/13-.5)
  B(x+dx,y+.076,z,.031,.033,s,iron,'metal')
 }
 for(let j of [-1,1])B(x,y+.089,z+s*j*.5,s+.065,.045,.06,0x817264,'stone')
}
function parks(data){
 const parkNames=['渔　人　园','小　榕　园','水　岸　园','车　站　园','南　码　头','东　园','白　鹭　园']
 for(let [i,[x,z,w,d]] of data.parks.entries()){
  let cx=x+w/2,cz=z+d/2
  for(let u=x+2.08;u<x+w-1.01;u+=7.9)for(let t=z+1.984;t<z+d-1;t+=8.09){
    let xx=u+(rand()-.5)*2.424,zz=t+(rand()-.5)*2.713
    let rise=height(xx,zz)-.134
    if(Math.abs(xx-cx)<1.93||Math.abs(zz-cz)<1.96||!radiusTest(xx,zz,1.39)||rand()<.213)continue
    addTree(xx,rise,zz,.698+rand()*.804)
    for(let k=0;k<10;k++){
      let a=k*2.4,r=.432+rand()*1.041
      let X=xx+Math.cos(a)*r,Z=zz+Math.sin(a)*r
      shrub(X,height(X,Z)-.097,Z,.347+rand()*.319,.647+rand()*.317,.352+rand()*.311,pick(leaves))
      leafy(X,height(X,Z)+.369,Z,.458,.279,.446,24,leaves,.218)
    }
  }
  for(let q of [-1,1]){
    if(radiusTest(cx+q*5.233,cz-1.969,1.48))bench(cx+q*5.233,height(cx+q*5.233,cz-1.969)-.141,cz-1.969)
    if(radiusTest(cx+q*3.513,cz+1.989,1.22))planter(cx+q*3.513,height(cx+q*3.513,cz+1.989)-.135,cz+1.989,1.022,0)
  }
  // A raised octagonal shade pavilion facing each central crossing.
  let u=cx-6.089,t=cz+6.33
  if(radiusTest(u,t,3.618)){
   let y=height(u,t)-.108
   C(u,y-.121,t,3.171,.456,0xcaae91,'stone')
   C(u,y+.112,t,2.918,.134,0xb9a289,'edge')
   for(let j=0;j<8;j++){
    let a=j*pi/4,xx=u+Math.sin(a)*2.446,zz=t+Math.cos(a)*2.446
    C(xx,y+1.664,zz,.125,3.214,0x8c3a27,'honey')
    C(xx,y+.311,zz,.192,.518,0xd9c5a2,'stone')
    solid(xx,zz,.25,.25,y,y+3.1)
    line([xx,y+3.238,zz],[u,y+4.571,t],.113,0x673729,'wood')
    B(xx,y+3.175,zz,2.396,.271,.227,0x815045,'honey',0,a)
   }
   for(let n=0;n<9;n++){
    let r=7.27-n*.735
    I('roof',u,y+3.317+n*.135,t,r,.182,r,n%2===0?0x355965:0x2d5558,'tile',0,.48)
   }
   C(u,y+4.714,t,.08,.911,green,'metal')
   S(u,y+5.095,t,.356,.436,.356,bronze,'metal')
   C(u,y+.439,t,.239,.556,0xc6b394,'stone')
   C(u,y+.812,t,.787,.174,0xdbc4a6,'stone');solid(u,t,1.37,1.37,y,y+.937)
  }
  let tx=cx+2.377,tz=z+d-.391
  if(radiusTest(tx,tz,1.234)){
   const y=height(tx,tz)
   B(tx,y+.398,tz,2.202,1.098,.432,0x77685c,'stone')
   label(tx,y+.505,tz+.223,1.989,.58,parkNames[i],'#e1bd7b','#34534b')
   solid(tx,tz,2.203,.437,y-.133,y+.937)
  }
  detail('Park • '+parkNames[i],cx,cz,94)
 }
}
export function publicSpace(data,evidence){
 const avoid=Object.values(evidence).flatMap(a=>a.views.concat(a.clues)).flatMap(n=>[n.stand,[n.target[0],n.target[2]]])
 const protectedRoutes=data.edges
 radiusTest=(x,z,r=.966)=>{
  if(x<-258||x>296||z< -207||z>184||x< -79&&z>58&&z<122)return false
  if(avoid.some(q=>Math.abs(q[0]-x)<r+1.736&&Math.abs(q[1]-z)<r+1.74))return false
  if(protectedRoutes.some(p=>distance(x,z,p.a,p.b)<r+.632))return false
  const y=floor(x,z)
  return !blocked(x,z,y,r)
 }
 parks(data)
 // Tree pits, pavement grilles and benches follow the edge of the designated lanes.
 for(let road of data.streets){
  if(!['shared','walk'].includes(road.kind)||road.name==='Sea Walk')continue
  let [ax,az]=road.line[0],[bx,bz]=road.line.at(-1)
  const ew=az===bz
  if(!ew&&ax!==bx)continue
  for(let side of [-1,1]){
   for(let j=0;j<=Math.hypot(bx-ax,bz-az)-6;j+=13.655){
    let n=Math.round(j/13.655)
    if(rand()<.199||az===6&&ew&&ax+j<48&&ax+j> -70)continue
    let d=side*(road.width*.5+(.239+rand()*.881))
    let off=j+4.722+side*1.274
    let x=ax+(ew?off:d),z=az+(ew?d:off)
    let y=floor(x,z)
    if(!radiusTest(x,z,.897)||Math.abs(y-height(x,z))>.365)continue
    if(data.places.some(p=>x>p.rect[0]-.353&&x<p.rect[0]+p.rect[2]+.353&&z>p.rect[1]-.351&&z<p.rect[1]+p.rect[3]+.356))continue
    if(!ew&&Math.abs(z-6)<7.323)continue
    if(n%6===3){
      if(radiusTest(x,z,1.19))bench(x,y-.018,z,(ew?0:pi/2)+(side===1?pi:0))
    }else if(n%7===2)bin(x,y-.02,z)
    else{
     if(z<-97&&z>-101&&(x<-241||x>268)){z-=4.31;y=floor(x,z)}
     addTree(x,y+.017,z,.844+rand()*.487)
     grate(x,y-.058,z)
    }
   }
  }
 }
 flush('Street trees • pits and seats',true,46)
 // The court and the south colonnade need shade on both sides of the public fence.
 for(let [x,z,s] of [[79.403,-121,1.43],[77.722,-112.71,1.12],[87.636,-127.514,1.27],[97.154,-127.23,1.39],[109.5,-126.395,1.18],[119.312,-109.211,1.39],[129.772,-99.39,1.02],[139.034,-99.326,.89],[149.022,-99.428,.94],[-185.471,-106.511,.941],[-214.848,-98.709,1.079],[-234.883,-98.617,1.144],[69.577,-9.255,.99],[-192.37,43.127,1.197],[197.263,1.884,.864],[-49,135.68,1.135],[-5.3,136.39,.98]]){
   if(!radiusTest(x,z,.674))continue
   let y=floor(x,z)
   addTree(x,y,z,s);grate(x,y-.047,z)
 }
 flush('Courtyard gardens',true,59)
}

