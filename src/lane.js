import {batch} from './visibility.js'
import {wells,kerb} from './saltCurve.js'
import {addTree} from './flora.js'
import {T,scene,practical,rand,pick,mix,pi,clamp,model,material,mats,instance,B,C,S,solid,line,flush,obj,light,label,v} from './engine.js'
import {height,ink,teal,blue,green,antique,coffee,fen,cable} from './quarter.js'
const reds=[0xb8553f,0x973e2d,0xcd6751], peach=0xffe5b6, sage=0x537467
export const walls=[0xc88e73,0xffe6b8,0xf8ebc9,0xefbc8a,0xa0c6bb,0xdeaf97,0xeadbc3]
// Folded ornamental leaves. A lighter central rib catches the window light.
const g=integralLeaf(),alternate=integralLeaf(2)
function integralLeaf(count=6){
 const pts=[],idx=[],shades=[]
 for(let i=0;i<=count;i++){
  const u=i/count,w=Math.pow(Math.sin(u*pi),.803)*(.471-.24*u)+.002
  const fall=.132*Math.sin(u*pi)-.298*u*u*u
  for(let a of [-1,0,1]){
    pts.push(a*w+.069*u*u,fall+(a?0:.107*w)+a*w*(.1+.164*u),u-.456)
    let c=a<0?.736:a>0?.876:1.09
    shades.push(c,c,c*(.938+.07*u))
  }
  if(i)for(let m=0;m<2;m++){
   let k=(i-1)*3+m
   idx.push(k,k+3,k+1,k+3,k+4,k+1)
  }
 }
 const b=new T.BufferGeometry()
 b.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 b.setAttribute('color',new T.Float32BufferAttribute(shades,3))
 b.setIndex(idx);b.computeVertexNormals();return b
}
let foliage=[],tint=[],matrix=new T.Object3D(),color=new T.Color()
const leafmat=new T.MeshStandardMaterial({roughness:.66,side:T.DoubleSide,vertexColors:true})
export function leafy(x,y,z,w,h,d,n,palette,size=.17){
 for(let j=0;j<n;j++){
   let a=rand()*6.283,dy=rand()*2-1,s=Math.sqrt(1-dy*dy),r=.23+rand()*.82
   matrix.rotation.set((rand()-.45)*1.95,a,(rand()-.5)*1.8,'YXZ')
   matrix.position.set(x+r*w*s*Math.sin(a),y+h*r*dy,z+r*d*s*Math.cos(a))
   matrix.scale.setScalar(size*(.5+rand()*.85));matrix.scale.x*=.692
   matrix.updateMatrix();foliage.push(...matrix.matrix.elements);color.set(pick(palette)).multiplyScalar(.92+dy*.21);tint.push(color.r,color.g,color.b)
 }
}
export function greens(){
 if(!tint.length)return
 let mesh=new T.InstancedMesh(g,leafmat,tint.length/3)
 mesh.instanceMatrix.array.set(foliage);mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(tint),3)
 mesh.castShadow=mesh.receiveShadow=true
 mesh.name='Garden • curled leaves'
 batch(mesh,'petal','flat','Garden',alternate)
 scene.add(mesh);foliage=[];tint=[];return mesh
}
const branches=[0x47773a,0x385b35,0x769539,0x9dab44,0x678d36,0x558533,0x597e37]
export function tree(x,z,y=height(x,z),scale=1){
 addTree(x,y,z,scale)
}
function rnd(a=1){return a*(rand()*2-1)}
function front(x,z,w,h,sign,clr,shutter=false){
 let y=height(x,z)
 let paint=pick([coffee,ink,0x4d6055,0x715444]),base=pick(walls)
 const tea=x===-9,buns=x===9.36
 if(tea)base=0xc9d782
 if(buns)base=0xe1b59c
 // Upper tenement, side masonry, and deep, visitable commercial bays.
 B(x,y+(h+2.897)/2,z-6,w,h-2.897,12,base,'aged')
 B(x,y+1.35,z-9,w,3.52,6.05,base,'aged');solid(x,z-9,w,6.05)
 for(let s of [-1,1]){
  const xx=x+s*(w-.25)/2
  B(xx,y+1.515,z-2.882,.249,3.28,6.266,base,'aged')
  solid(xx,z-2.882,.253,6.266)
  B(xx,y+1.8,z+.19,.365,3.6,.38,tea?0xe1edcb:peach,'wall')
  B(xx,y+.291,z+.19,.394,.58,.395,0x907364,'stone')
  C(x+s*.453*w,y+h*.49,z+.197,.048,h*.981,0xa99683,'metal')
  for(let j=1;j<h;j+=1.417)C(x+s*.453*w,y+j,z+.197,.059,.069,0x6b6765,'metal')
 }
 if(tea){
  B(x,y+3.21,z+.254,w-.28,1.012,.326,0x5b6060,'metal')
  label(x,y+3.21,z+.419,w-.375,.949,'南街闽茶特产','#2f5059','#e3dfca',0,'S O U T H     S T R E E T      /      T E A   &   D R I E D   F R U I T')
 }else if(buns){
  B(x,y+3.348,z+.242,w-.223,1.073,.41,0x873322,'metal')
  label(x,y+3.366,z+.456,w-.461,.891,'阿 春 早 茶','#88352f','#f4cf74',0,'A C H U N     •     S T E A M E D   B U N S')
 }else{
  B(x,y+3.273,z+.21,w-.34,.936,.21,clr,'wood')
  label(x,y+3.27,z+.323,w-.41,.88,sign,'#fff1c4','#'+clr.toString(16).padStart(6,'0'))
 }
 let aw=pick([0xa04a3b,0x538a7d,0x456270,0xe59b50])
 if(!tea){
  let n=Math.ceil(w*3.6)
  for(let j=0;j<n;j++){
   let xx=x-w/2+(j+.5)*w/n,ac=buns?(j%2?0xb7272a:0xbc3330):j%2===1?aw:0xffe5c3
   B(xx,y+2.614,z+.913,w/n+.004,.051,1.451,ac,'wall',.233)
   B(xx,y+2.36,z+1.624,w/n+.004,.201,.051,ac,'wall')
  }
  B(x,y+2.245,z+1.642,w,.024,.032,buns?0xe5ae4b:coffee)
  for(let j=-1;j<=1;j+=1)line([x+j*(w/2-.16),y+1.94,z+.22],[x+j*(w/2-.16),y+2.46,z+1.63],.018,ink,'metal')
  if(buns)label(x+2.09,y+2.36,z+1.655,2.875,.193,'现　蒸　现　卖','#f9d5a8','#ac2827')
 }
 for(let i=0;i<(h-5)/3.285;i++){
  let yy=y+5.44+i*3.23
  if(yy>h+y-.82)break
  let count=Math.floor(w/3.2)
  if(tea){
   for(let j=0;j<4;j++)rand()
   for(let j=-1;j<=1;j++){
    let center=x+j*2.193
    B(center,yy,z+.053,1.263,1.853,.122,0x506766,'pane')
    for(let k=-4;k<=4;k++)B(center+k*.155,yy,z+.265,.022,1.889,.026,0x9b9781,'metal')
    for(let t of [-.91,-.38,.089,.572,.913])B(center,yy+t,z+.265,1.298,.025,.026,0x9b9781,'metal')
    for(let s of [-1,1]){
     B(center+s*.647,yy,z+.143,.069,1.886,.266,0x9e936c,'stone')
     B(center,yy+s*.951,z+.174,1.449,.071,.38,0xcfbf96,'stone')
    }
    for(let k=-6;k<=6;k++)B(center+k*.112,yy+1.014+(k%2)*.016,z+.29,.113,.035,.603,0x716058,'iron',.24)
   }
  }else if(buns){
   for(let j=0;j<4;j++)rand()
   B(x,yy,z+.065,w-1.143,1.894,.14,0x596368,'pane')
   for(let j=-4;j<=4;j++)B(x+j*(w-1.11)/8,yy,z+.16,.068,1.94,.102,0xe4ddbf,'metal')
   for(let t of [-.94,.52,.941])B(x,yy+t,z+.16,w-1.068,.064,.107,0xe4ddbf,'metal')
  }else for(let k=0;k<count;k++)fen(x-w/2+w*(k+.5)/count,yy,z+.015,w/count*.64,1.9,paint,rand()<.68)
  for(let off of [-1.53,-1.43])B(x,yy+off,z+.14,w,.073,.43,0xedcfb2,'stone')
  if(!tea&&i%2===0)model('exterior_aircon_unit',x+(buns?-.32:.30)*w,yy-1.005,z+.433,.61)
 }
 for(let j=0;j<3;j++)B(x,y+h+.1*j,z-5.83,w+.14*j,.18,12.45+.13*j,j%2?paint:peach,'aged')
 C(x+.27*w,y+h+1,z-2,.81,1.92,0xbdad98,'metal')
 for(let j=0;j<6;j++)C(x+.27*w,y+h+.45+.22*j,z-2,.842,.033,0x827567,'metal')
}
export function lane(){
 front(-9,-.087,7.94,10.58,'南 街 茶 行',0x8c4033)
 front(-27,-.45,10.42,7.44,'福 兴 杂 货',0x384f5c,true)
 front(9.36,-.12,8.65,7.64,'阿 春 早 茶',0x355963)
 front(29.55,-.496,10,10.77,'繁 花 书 屋',0x9a503b)
 front(-52,-.25,9,10.63,'鹭 江 西 点',0x9a503b)
 flush('Salt Street shops')
 for(let [x,z,k] of wells){
  tree(x,z,0,k)
  {const leaves=greens();if(leaves)leaves.userData.detail=[x,z,86]}
  for(let s of [-1,1]){ B(x+s*.66,.027,z,.13,.135,1.23,0xc1b39b,'stone');B(x,.03,z+s*.55,1.22,.13,.137,0xc1b39b,'stone')}
  B(x,.009,z,1.25,.024,1.07,0x42352f,'stone')
 }
 const pink=[0xf34977,0xf07a90,0xcf477d,0xf39cbc]
 for(let l=0;l<23;l++){
  let x=4.82-rand()*1.7,len=rand()*1.47+.86
  for(let j=0;j<11;j++){
    let y=5.55-len*j/9
    let p=[x+Math.cos((l+j*.5))*.17,y,.48+rnd(.16)]
    leafy(...p,.26,.24,.22,13,branches,.204)
    if(rand()<.4)leafy(p[0],p[1],p[2]+.18,.117,.11,.119,14,pink,.098)
  }
 }
 for(let i=0;i<16;i++)leafy(-4.5+i*.25,4.51+rnd(.125),.57,.227,.17,.166,30,branches,.158)
 for(let i=0;i<135;i++)leafy((rand()-.55)*38,.013,rand()>.51?rnd(.52)+2.14:rnd(.52)+9.91,.1,.003,.1,1,[0xaf803b,0xffc357,0x8e9549],.137)
 greens()
 let prev
 for(let x of [-81,-56,-34.45,-11.21,11.74,33,57,87]){
  const pole=Math.min(2.45,kerb(x,-1)-.365)
  let y=height(x,pole)
  C(x,y+4.23,pole,.116,8.46,0xbead93,'stone');solid(x,pole,.27,.27)
  for(let h of [5.2,6.2,7.446,8.11]){C(x,y+h,pole,.156,.084,ink,'metal');B(x,y+h,pole,.096,.11,1.334,ink,'metal')}
  for(let k=0;k<5;k++){
   let z=pole-.43+.228*k
   C(x,y+8.28,z,.053,.24,0x574944)
   if(prev)cable([prev[0],prev[1]+8.41,z+prev[2]-pole],[x,y+8.41,z],.836+rand()*.372,.0099)
  }
  if(prev)for(let j=0;j<3;j++)cable([prev[0],prev[1]+6.19,prev[2]+.48-j*.24],[x,y+6.19,pole+.48-j*.24],.682+j*.113,.0128)
  cable([x,y+5.2,pole-.42],[x+3.54,y+4.38,0],.61)
  B(x,y+5.45,pole+.73,.109,.096,1.59,ink,'metal');S(x,y+5.365,pole+1.54,.51,.235,.796,0xb5a793,'metal')
  B(x,y+5.243,pole+1.541,.341,.064,.653,0xffd68e,'glow')
  practical(x,y+5.124,pole+1.571,0xffbc7a,68,10.86,.938,.636)
  B(x,y+1.074,pole,.3,.49,.298,0xffc632)
  for(let i=0;i<3;i++)B(x,y+.94+i*.14,pole,.31,.054,.31,ink)
  prev=[x,y,pole]
 }
 model('plastic_crate_02',-6.121,.562,.653,.371,.15)
 model('wooden_crate_01',-6.154,.01,.734,.55,-.108);solid(-6.154,.734,1.319,.72,0,.566)
 model('painted_wooden_bench',-2.52,0,.564,.805)
 label(-4.865,2.038,.279,.387,.247,'17 号','#ffffff','#19476d')
 label(4.833,1.627,.276,.373,.505,'营 业','#934137','#fff3d9',0,'O P E N')
 flush('Salt Lane',true,60)
}
