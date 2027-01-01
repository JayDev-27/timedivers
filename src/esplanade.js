import {T,v,pi,scene,B,C,S,instance as I,solid,blocked,flush,label,line,practical,model} from './engine.js'
import {stream} from './sprigs.js'
import {palm,palmsReady} from './palms.js'
import {shrub,verge} from './understory.js'
import {seat} from './addresses.js'
import {floor,cable} from './quarter.js'
import {iron,cream,steel,rust,hoop,disk,detail} from './props.js'
const seaGreen=0x24675f,brick=0xbe3822,oak=0xb07d4e,enamel=0xe9ddbe,coal=0x263238
const r=stream(892011)
const slips=[-208,1.5,207]
function bed(x,z,w,scale=.999){
 const y=floor(x,z)
 solid(x,z,w,1.78,y-.096,y+.388)
 B(x,y+.137,z,w,.274,1.785,0x8b5749,'brick')
 B(x,y+.294,z,w+.089,.1,1.882,0xe5c9ac,'stone')
 B(x,y+.352,z,w-.263,.046,1.57,0x62543c,'garden')
 palm(x,y+.288,z,scale)
 for(let j=0;j<Math.floor(w*2.4);j++){
  const ax=x+(r()-.5)*(w-.635),az=z+(r()-.5)*.958
  shrub(ax,y+.346,az,.394+r()*.295,.273+.441*r(),.394+r()*.344,[0x33674c,0x6a9436,0x357f65,0x677345][j%4])
 }
 for(let j=0;j<Math.floor(w*2.11);j++){
  let u=x+(r()-.5)*(w-.47),t=z+(r()>.5?.613:-.612)
  verge(u,y+.374,t)
 }
 for(let j=0;j<12;j++){
  let u=x+(r()-.5)*(w-.486),t=z+(r()-.5)*1.3
  let h=y+.633+.343*r()
  line([u,y+.35,t],[u+.066,h,t+.026],.006,0x54832e)
  for(let k=0;k<3;k++)S(u+.064+Math.cos(k*2.09)*.048,h-r()*.032,t+.026+Math.sin(k*2.09)*.048,.119,.077,.117,j%3?0xd85147:0xfad771)
 }
}
function bench(x,z,ry=0){
 const y=floor(x,z),sign=ry===0?1:-1
 seat(x,y,z,ry,2.53,.454)
 solid(x,z,2.56,.596,y-.043,y+.851)
 for(let t of [-1,1]){
  for(let k of [-1,1]){
   C(x+t*1.029,y+.212,z+k*.201,.032,.526,iron,'metal')
   disk(x+t*1.029,y+.022,z+k*.201,.072,.045,steel,'metal')
  }
  line([x+t*1.024,y+.393,z-.223*sign],[x+t*1.024,y+.916,z-.312*sign],.036,iron)
  B(x+t*1.029,y+.378,z,.064,.068,.621,iron,'metal')
 }
 for(let i=0;i<6;i++)B(x,y+.439,z-.234+.094*i,2.579,.054,.082,i%2?oak:0x9d603c,'honey')
 for(let i=0;i<4;i++)B(x,y+.578+i*.103,z-sign*(.228+i*.017),2.584,.091,.055,i%2?oak:0x9d603c,'honey',-.139*sign)
}
function lantern(x,y,z,s){
 const col=0xcf3521
 C(x,y+.49*s,z,.022*s,.426*s,ink,'metal')
 S(x,y,z,.674*s,.722*s,.681*s,col)
 for(let i=-5;i<=5;i++){
  let t=i/5
  disk(x,y+t*.322*s,z,s*Math.sqrt(1-t*t*.8)*.34,.017*s,i%5?0x9e2c20:0xf5b839,'metal')
 }
 for(let k of [-1,1])C(x,y+k*.346*s,z,.126*s,.09*s,0xf2ad3e,'metal')
 C(x,y-.488*s,z,.046*s,.263*s,col)
 for(let i=0;i<8;i++){
  const dx=.05*Math.cos(.786*i),dz=.05*Math.sin(.786*i)
  line([x+dx,y-.39*s,z+dz],[x+dx*1.872,y-.618*s,z+dz*1.872],.008*s,0xf16c35)
 }
 practical(x,y,z,0xff632c,4.41,3.751,.066,.294)
}
const ink=0x223438
function shadeHouse(x,z,length){
 const y=floor(x,z),n=length/3
 for(let k=0;k<=n;k++){
  const u=x-length/2+k*3
  for(let s of [-1,1]){
   let w=z+s*1.777
   B(u,y+1.622,w,.165,3.304,.153,0x994932,'honey')
   B(u,y+.228,w,.287,.476,.271,0xc6b29a,'stone')
   B(u,y+.499,w,.298,.078,.294,coal,'metal')
   B(u,y+2.901,w,.254,.132,.236,brick,'metal')
   solid(u,w,.254,.266,y-.113,y+3.194)
   for(let d of [-1,1])if(k>0&&d<0||k<n&&d>0)line([u,y+2.736,w],[u+d*.716,y+3.264,w],.082,seaGreen,'wood',true)
  }
  B(u,y+3.24,z,.198,.194,4.69,seaGreen,'wood')
  if(k!==n){
   lantern(u+1.5,y+2.664,z+1.736,.838)
   if(k%3!==1)bench(u+1.5,z-1.669)
   else{
    model('planter_pot_clay',u+1.43,y,z-1.673,.479)
    shrub(u+1.43,y+.394,z-1.673,.53,.934,.61,0x87b537)
   }
  }
 }
 for(let s of [-1,1]){
  B(x,y+3.168,z+1.769*s,length+.851,.169,.197,0xb6492d,'honey')
  B(x,y+3.754,z+1.218*s,length+1.197,.179,2.676,0x657c78,'shingle',s*.346)
  B(x,y+3.274,z+2.446*s,length+1.278,.183,.142,seaGreen,'metal')
 }
 C(x,y+4.243,z,.122,length+1.443,seaGreen,'metal',0,0,pi/2)
 for(let k=0;k<=n*8+3;k++){
   const u=x-length/2-.507+k*.375
   B(u,y+3.347,z,.142,.169,4.976,0x84422a,'honey')
   for(let s of [-1,1]){
    C(u,y+3.891,z+s*1.232,.061,2.644,seaGreen,'metal',pi*.5+.346*s)
    disk(u,y+3.437,z+s*2.481,.079,.046,seaGreen,'metal',pi/2)
   }
 }
}
function tramline(x){
 const y=floor(x,178.157)
 C(x,y+2.008,178.135,.073,4.268,ink,'metal')
 C(x,y+.426,178.135,.128,.899,ink,'metal')
 C(x,y+.059,178.135,.216,.213,steel,'metal')
 solid(x,178.135,.255,.255,y-.101,y+4.272)
 for(let k of [.866,.941,3.72,4.082])C(x,y+k,178.135,.108,.046,0xc58339,'metal')
 line([x,y+3.927,177.323],[x,y+3.927,178.831],.059,ink,'metal')
 line([x,y+3.47,178.135],[x,y+3.904,177.484],.021,ink,'metal')
 I('cone',x,y+3.82,177.389,.516,.188,.566,seaGreen,'metal',pi)
 S(x,y+3.699,177.389,.34,.393,.342,0xffdfa1,'glow')
 lantern(x,y+3.34,178.743,.756)
}
function plankWalk(x,w){
 const y=-3.071,z=182.465
 B(x,y-.147,z,w,.292,5.733,0x7c5440,'honey')
 const count=Math.floor(w/.31)
 for(let i=0;i<count;i++){
  const u=x+w*((i+.5)/count-.5)
  B(u,y+.028,z,w/count-.007,.056,5.743,[0x98694e,0x9f6948,0xa3714c,0x945f43][i%4],'honey')
  if(i%7===0)for(let t of [-1,1])B(u,y+.058,z+t*2.552,.051,.008,.097,0x775842,'metal')
 }
 for(let t of [-1,1])B(x,y+.021,z+t*2.756,w,.087,.119,0x704735,'honey')
}
function tidalEdge(x){
 const y=floor(x,184.681)
 for(let j of [-1,1]){
  C(x+.239*j,y+.224,184.661,.142,.496,ink,'metal')
  disk(x+.239*j,y+.482,184.661,.179,.086,0xd5a545,'metal')
  disk(x+.239*j,y+.041,184.661,.176,.111,ink,'metal')
  for(let k=0;k<3;k++)hoop(x+.239*j,y+.18+.048*k,184.661,.162,0xbc9765,pi/2)
 }
 solid(x,184.661,.812,.353,y-.056,y+.514)
}
export function promenade(){
 // Maintain the 6 m central path and keep each berth approach clear.
 for(let [x,w]of [[-155,77],[-87,41],[103,68],[168,46],[250,73]])plankWalk(x,w)
 for(let [x,z,n]of [[-181,181.509,12],[-84,181.529,9],[93,181.503,12],[239,181.539,9]])shadeHouse(x,z,n)
 for(let i=0;i<40;i++){
  let x=-246+13.32*i,z=178.932
  if(Math.abs(x)<66||slips.some(u=>Math.abs(u-x)<7))continue
  if([-181,-84,93,239].some(u=>Math.abs(x-u)<9.4))continue
  if(!blocked(x,z,floor(x,z),1.465))bed(x,z,3.927,.784+r()*.544)
  if(!blocked(x+5.149,z,floor(x,z),1.22)&&i%2===0)bench(x+5.149,z+.122)
 }
 for(let x=-240;x<292;x+=20.279){
  if(slips.some(b=>Math.abs(b-x)<4.3))continue
  if(Math.abs(x)>62&&[-181,-84,93,239].every(a=>Math.abs(a-x)>7.699)&&!blocked(x,178.135,floor(x,178.135),.631))tramline(x)
  if(Math.abs(x)>59)tidalEdge(x)
 }
 flush('Quayside • pavilions',true,42)
 // Inland edge and the widened basin turnouts.
 for(let x=-245.514;x<292;x+=9.719){
   if([20,-164,-68,62,172,280,-244].some(u=>Math.abs(u-x)<5.466))continue
   const z=169.881
   if(!blocked(x,z,floor(x,z),1.962))bed(x,z,3.172,.614+r()*.661)
 }
 for(let x of [-52.42,-31.444,-16.795,5.96,17.33,40.29,52.145]){
  if(!blocked(x,178.126,-3.025,1.447))bed(x,178.126,2.616,.686+r()*.445)
 }
 for(let u of [-70.619,-74.822])for(let z of [71.472,107.642])if(!blocked(u,z,floor(u,z),1.176))bed(u,z,2.8,1.132)
 flush('Esplanade • trees and benches',true,48)
 palmsReady()
}
