// Bookmatched oak, brass stringing and a set of worn green leather chairs.
// Built at sitting height so that the reflection plane stays on the tabletop.
import {T,pi,v,scene,B,C,instance as I,solid,obj,mats,line,practical,label,model} from './engine.js'
import {fabricate} from './fabricate.js'
import {disk,hoop,wall,plant,paper,detail} from './props.js'
import {rack} from './building.js'
import {seat} from './addresses.js'
import {fieldStop} from './fieldwork.js'
const X=-120.571,H=11.743,Z=-148.908,top=H+.839
const brass=0xc79a54,gilt=0xd9b773,walnut=0x4f3022,leather=0x33433a,coal=0x202423,ebony=0x30251c
function highback(){
 const part=fabricate()
 for(let i=0;i<5;i++){
  const a=pi*.4*i,x=.346*Math.sin(a),z=.346*Math.cos(a)
  part.rod([0,.188,0],[x,.085,z],.027,brass)
  part.rod([x,.11,z],[x,.048,z],.024,coal)
  part.rod([x-.026,.046,z],[x+.026,.046,z],.045,coal,true)
 }
 part.rod([0,.117,0],[0,.409,0],.047,coal,true)
 part.rod([0,.269,0],[0,.411,0],.035,brass,true)
 part.round(0,.389,0,.634,.103,.608,walnut)
 part.round(0,.461,.014,.605,.116,.578,leather)
 part.round(0,.849,-.291,.608,.978,.116,walnut,[-.135])
 part.round(0,.894,-.232,.577,.846,.129,leather,[-.135])
 for(let side of [-1,1]){
   let a=.314*side
   part.curve([[a,.417,-.242],[a,.481,-.305],[a,.669,-.264],[a,.709,.114],[a,.643,.247],[a,.496,.176],[a,.421,-.021]],.029,brass,23)
   part.round(a,.708,.009,.086,.056,.389,walnut)
   part.curve([[.283*side,.453,-.146],[.289*side,.849,-.203],[.266*side,1.292,-.267],[.191*side,1.316,-.271],[0,1.323,-.273]],.008,gilt)
   part.curve([[a,.431,-.299],[a,.685,-.307],[a,1.14,-.371],[a*.881,1.307,-.392],[a*.677,1.341,-.37],[0,1.348,-.369]],.016,brass,19)
   for(let k=0;k<4;k++){
    const h=.703+k*.13
    part.orb(.121*side,h,-.146-(h-.741)*.135,.014,.014,.013,0x877448)
   }
 }
 return part.mesh('Guildhall • brass and leather chair')
}
function chairs(){
 const m=highback(),o=new T.InstancedMesh(m.geometry,m.material,12),q=new T.Object3D()
 let n=0
 const chair=(dx,dz,yaw)=>{
  let x=X+dx,z=Z+dz
  q.position.set(x,H,z);q.rotation.y=yaw;q.updateMatrix();o.setMatrixAt(n++,q.matrix)
  solid(x,z,.61,.579,H,H+.484)
  solid(x-.293*Math.sin(yaw),z-.293*Math.cos(yaw),.067+.541*Math.abs(Math.cos(yaw)),.067+.541*Math.abs(Math.sin(yaw)),H+.474,H+1.336)
  seat(x,H,z,yaw,.558,.492)
 }
 for(let side of [-1,1]){
  for(let j=-2;j<=2;j++)chair((2.256+.062*Math.cos(j*4+side))*side,1.506*j,-pi*.5*side+Math.sin(j*3.79+side)*.117)
  chair(.027*side,4.923*side,side===1?pi:0)
 }
 o.name='Assembly • 12 speaking places';o.userData.detail=[X,Z,47]
 o.castShadow=o.receiveShadow=true;o.computeBoundingSphere();scene.add(o)
}
function committeeTable(){
 function corners(w,d,c){
  return [[-w+c,-d],[w-c,-d],[w,-d+c],[w,d-c],[w-c,d],[-w+c,d],[-w,d-c],[-w,-d+c]]
 }
 function slab(w,d,chamfer,y,h,tint,mat,bevel){
  let shape=new T.Shape(corners(w,d,chamfer).map(([x,z])=>new T.Vector2(x,-z)))
  const g=new T.ExtrudeGeometry(shape,{bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2,depth:h-2*bevel})
  g.rotateX(-pi/2)
  const {position:p,uv,normal}=g.attributes
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),z=p.getZ(i)
   if(Math.abs(normal.getY(i))>.72){
    uv.setXY(i,Math.abs(x)*.463+.338,z*.337+.526)
   }else uv.setXY(i,(x+z)*.377,p.getY(i)*.527)
  }
  const m=mats[mat].clone()
  m.color.set(tint).multiplyScalar(mat==='oak'?3.161:1)
  m.roughness=.298;m.metalness=.141
  const mesh=obj(g,m,X,y+bevel,Z);mesh.name='Assembly • clipped oak';mesh.userData.detail=[X,Z,44]
 }
 slab(1.751,4.427,.656,top-.109,.109,0xdca474,'oak',.018)
 slab(1.759,4.432,.657,top-.127,.021,gilt,'metal',.004)
 slab(1.701,4.392,.653,top-.213,.083,0x75553a,'oak',.012)
 for(let [wx,wz,clip,tint,u] of [[1.709,4.391,.639,gilt,.005],[1.224,3.427,.162,ebony,.014],[1.166,3.373,.133,brass,.009],[1.089,3.296,.084,ebony,.009]]){
  const points=corners(wx,wz,clip)
  for(let i=0;i<8;i++){
   const [x,z]=points[i],[p,q]=points[(i+1)%8]
   line([X+x,top+.001,Z+z],[X+p,top+.001,Z+q],u,tint,'metal',true)
  }
 }
 solid(X,Z,3.535,7.596,H,top)
 solid(X,Z,2.235,8.88,H,top)
 for(let s of [-1,1])for(let j=0;j<3;j++){
  solid(X,Z+s*(3.91+.209*j),3.269-.405*j,.219,H,top)
 }
 for(let dz of [-3.078,0,3.078]){
  for(let t of [-1,1]){
   const x=X+.96*t,z=Z+dz
   B(x,H+.322,z,.333,.634,.45,walnut,'oak')
   for(let y of [.062,.122,.519,.549,.607])B(x,H+y,z,.387,.033,.486,y===.122||y===.549?brass:ebony,'metal')
  }
  B(X,H+.104,Z+dz,2.32,.168,.456,walnut,'oak')
 }
 // Leave most of the polished surface clear. Only the secretary's place is laid.
 const x=X+1.314,t=Z-2.967
 B(x,top+.009,t,.518,.017,.844,0x305049,'chestnut')
 paper(x-.049,top+.018,t-.137,pi*.495)
 paper(x+.023,top+.026,t-.121,pi*.489)
 disk(x+.012,top+.077,t+.172,.123,.103,0xa67d47,'metal')
 for(let y of [.03,.116,.132])disk(x+.011,top+y,t+.173,.128,.014,0xe3cf99,'metal')
 disk(x+.011,top+.144,t+.173,.062,.014,0xf0e5ce)
 line([x+.165,top+.041,t-.204],[x+.176,top+.041,t-.032],.009,ebony,'metal')
 for(let s of [-1,1]){
  const u=X-1.441,w=Z+1.539*s
  disk(u,top+.014,w,.129,.022,0xc3b79a,'metal')
  C(u,top+.079,w,.062,.126,0xdfecde)
  C(u,top+.147,w,.054,.007,0x6a3419,'metal')
  hoop(u,top+.087,w-.061,.042,0xe7e6d2,0,pi*.5)
 }
}
function sconces(x,z,s){
 const u=x-.162*s
 B(x,H+2.077,z,.37,4.144,.821,walnut,'oak')
 B(u-.013*s,H+2.43,z,.245,2.597,.559,0xf1cc83,'glow')
 for(let h of [1.011,1.157,1.341,1.561,2.29,2.513,3.225,3.48,3.65,3.828]){
  B(u-.134*s,H+h,z,.118,.054,.687,h===1.157||h===3.65?gilt:ebony,'metal')
 }
 for(let j of [-.288,-.216,0,.216,.288])B(u-.162*s,H+2.396,z+j,.091,2.638,.042,ebony,'metal')
 for(let h of [1.925,2.856]){
  for(let i of [-1,1])for(let m of [-1,1]){
   line([u-.169*s,H+h,z+.182*i],[u-.169*s,H+h+.299*m,z],.014,ebony,'metal',true)
  }
 }
 practical(u-.462*s,H+2.471,z,0xffc070,7.326,5.859,.078,.077)
}
function boards(){
 for(let s of [-1,1]){
  const x=X+7.258*s
  for(const [a,b]of [[-159.111,-144.42],[-141.349,-137.779]]){
   const z=(a+b)*.5,d=b-a
   wall(x,H,z,.214,4.212,d,0x574132,'oak')
   for(let y of [.123,.922,3.665,3.914]){
    B(x-.108*s,H+y,z,.228,.117,d,walnut,'oak')
    B(x-.193*s,H+y+.087,z,.121,.025,d,brass,'metal')
   }
  }
  for(let z of [-144.394,-141.366]){
   wall(x,H,z,.416,3.982,.285,ebony,'oak')
   for(let y of [.221,3.425])B(x,H+y,z,.547,.093,.497,gilt,'metal')
  }
  B(x,H+3.722,-142.866,.404,.875,3.289,walnut,'oak')
  label(x+s*.221,H+3.714,-142.865,2.582,.56,'议　事　厅','#e2c184','#2e2419',s*pi*.5,'THE GUILD　•　1926')
  for(let j=0;j<4;j++){
   const t=-158.228+4.26*j
   sconces(x-.134*s,t,s)
   if(j===3)break
   const u=x-.326*s,z=t+2.134
   B(u,H+.497,z,.563,.98,3.571,walnut,'oak')
   rack(u,H+1.074,z,3.632,2.166,.467,true,true)
   for(let h of [.134,.962,1.026,3.278,3.341])B(u-.066*s,H+h,z,.609,.074,3.637,h===1.026?brass:ebony,'metal')
   for(let k of [-1,0,1]){
    const zz=z+k*1.179
    B(u-.291*s,H+.563,zz,.066,.642,1.093,0x714533,'oak')
    B(u-.337*s,H+.564,zz,.021,.526,.96,0x533425,'oak')
    C(u-.379*s,H+.611,zz+.27,.037,.058,gilt,'metal',pi*.5)
    B(u-.287*s,H+2.152,zz,.042,2.206,1.141,0xb79c76,'clear')
   }
   for(let i=0;i<4;i++)B(u-.309*s,H+2.167,z+(i-1.5)*1.179,.12,2.281,.059,walnut,'oak')
  }
  sconces(x-.131*s,-139.33,s)
  const a=X+s*4.653
  for(let z of [-158.973,-137.942]){
   B(a,H+2.072,z,5.251,4.169,.121,0x39433b,'wall')
   let r=z<Z?1:-1
   for(let j of [-1,0,1]){
    let p=a+1.621*j
    B(p,H+2.29,z+r*.102,1.476,2.26,.117,walnut,'oak')
    B(p,H+2.29,z+r*.161,1.398,2.175,.025,gilt,'metal')
    B(p,H+2.29,z+r*.181,1.351,2.133,.023,0x37403b,'wall')
   }
   B(a,H+.504,z+.077*r,5.326,.993,.202,walnut,'oak')
   for(let k of [1.01,3.81,3.954])B(a,H+k,z+.147*r,5.356,.064,.167,brass,'metal')
  }
  plant(X+5.99*s,H,-138.994,1.852,.429,0x46706c)
  plant(X+5.963*s,H,-157.78,1.522,.353,0xad9262)
  const p=X+1.838*s
  wall(p,H,-138.143,.368,4.206,.516,walnut,'oak')
  for(let y of [.135,.936,3.339])B(p,H+y,-138.144,.487,.207,.674,brass,'metal')
  B(X+.797*s,H+1.641,-137.991,1.563,3.221,.287,walnut,'oak')
  for(let y of [.761,2.197])B(X+.798*s,H+y,-138.137,1.306,y<1?.995:1.728,.078,0x5c4838,'oak')
  C(X+.254*s,H+1.559,-138.301,.029,.563,brass,'metal')
  for(let y of [1.342,1.782])C(X+.254*s,H+y,-138.208,.03,.202,brass,'metal',pi*.5)
  for(let j=0;j<5;j++){
   let t=-157.1+j*4.162,u=X+8.326*s
   B(u,H+4.089,t,1.29,.114,.346,0xe3b672,'glow')
   practical(u,H+3.887,t,0xffcd8c,9.118,5.539,.772,.098)
  }
 }
 B(X,H+3.63,-137.979,3.406,.766,.278,ebony,'oak')
 label(X,H+3.633,-138.153,3.114,.518,'同　舟　共　济','#e3bd7f','#382718',pi)
}
function cove(){
 for(let j=0;j<6;j++){
  let t=-158.238+j*3.885
  B(X,H+3.992,t,14.401,.246,.328,ebony,'oak')
  B(X,H+3.856,t,14.267,.048,.294,brass,'metal')
 }
 for(let i=0;i<4;i++){
  let u=X+(i-1.5)*3.475
  B(u,H+4.015,Z,.254,.211,21.33,walnut,'oak')
  B(u,H+3.881,Z,.16,.059,21.318,brass,'metal')
 }
 for(let t of [-152.409,-148.521,-144.633]){
  B(X,H+4.024,t,2.603,.154,2.684,ebony,'oak')
  B(X,H+3.92,t,2.416,.134,2.526,0xe6c585,'glow')
  for(let k=-2;k<=2;k++){
   B(X+.501*k,H+3.844,t,.033,.046,2.554,bronze,'metal')
   B(X,H+3.841,t+k*.511,2.48,.046,.037,bronze,'metal')
  }
  practical(X,H+3.716,t,0xffcc7e,22.376,6.176,.67,.124)
 }
}
const bronze=0x61422b
export function council(level){
 for(let j=-4;j<=4;j++)for(let k=-6;k<=6;k++){
  const x=X+j*1.558,z=-148.464+k*1.612
  B(x,H+.005,z,1.543,.021,1.599,(j+k)%2===0?0x66523e:0x5c4d3c,'metal')
 }
 boards();cove();committeeTable();chairs()
 fieldStop(X+1.367,top+.145,Z-2.967,'Read the transfer ledger',({talk})=>talk({
  name:'A borrowed reel',job:'Tide Cinema   /   1981',
  text:'Two cans left this room. One print for the festival and one for safekeeping. In the margin someone has written, “Please leave space for another name.”',
  chapter:4
 }),2.109,level)
 detail('Assembly room • glazed bookcases and luminous screens',X,Z,57)
}
