import {T,scene,rand,pick,pi,model,instance as I,B,C,S,solid,line,flush,obj,light,label,v} from './engine.js'
import {height,ramp,ink,teal,blue,green,antique,coffee,fen,cable,frame} from './quarter.js'
import {iron,steel,porcelain,ebony,rust,cream,disk,hoop,wall,table,stool,lamps,clock,bike,plant,lunch,postbox,vase,paper,detail} from './props.js'
import {pad} from './salt.js'
import {tree,greens,leafy} from './lane.js'
import {threshold,shell,sign,railing,rack,deskPC,trackLights,sofaBench,machine,gable} from './building.js'
import {lift} from './portals.js'
const pale=0xffe8c5,ceramic=0x437971,brass=0xdca764,navy=0x27495a
function highrise(){
 let y=2.246,h=y+42.62
 shell(-106,-102,32,28,y,6.354,1,0,4.824,0xb4c4c2,navy,'wall',true,'squares')
 B(-106,y+24.551,-116,31.982,36.102,27.963,0x273f51,'metal')
 B(-106,y+51.32,-116,31.984,7.605,27.963,0x284153,'metal')
 for(let i=0;i<4;i++){
  let wide=i%2===0,d=i<2?1:-1,n=wide?16:14
  const element=(u,v,f,w,l,t,c,m='metal')=>B(-106+(wide?u:d*(16+f)),y+v,-116+(wide?d*(14+f):u),w,l,t,c,m,0,wide?0:pi/2)
  for(let k=0;k<13;k++){
   let yy=8.206+k*3.762
   if(k===10)continue
   for(let j=0;j<n;j++){
    element((j-(n-1)*.5)*2,yy,.074,1.862,3.164,.11,pick([0x436879,0x608894,0x365365,0x446674,0x516776]),'pane')
   }
   element(0,yy-1.771,.11,n*2,.16,.479,0x7a9194)
  }
  for(let j=0;j<=n;j++)element((j-n*.5)*2,30.731,.187,.104,49.296,.326,steel)
  element(0,55.008,.08,n*2+.297,.648,.609,0x6c7778)
  element(0,45.026,.01,n*2,4.705,.041,0xd0edf2,'clear')
 }
 B(-106,y+6.252,-101.124,33.271,.498,4.41,0x536976,'metal')
 for(let i of [-1,1]){C(-106+i*5.443,y+2.97,-99.827,.248,6.067,0x667879,'metal');B(-106+i*12.115,y+2.211,-100.625,7.113,4.399,.432,navy,'pane')}
 sign(-106,y+4.89,-101.343,8.721,1.306,'海 镜 大 厦','#203642','#e7cca1',1,'GLASS HOUSE    /    NORTH BANK')
 B(-106,h-.121,-116,32,.243,28,0x899994,'squares')
 for(let i=0;i<3;i++){
  let x=-116+i*10
  for(let z of [-117.187,-125.373]){wall(x,y,z,.667,6.359,.664,0x99b5b5,'stone');wall(x,h,z,.598,4.998,.582,0xb9c4bd,'stone')}
 }
 B(-106,y+56.623,-117.11,19.86,3.122,15.811,0x637376,'iron')
 C(-106,y+61.358,-116,.108,8.204,steel,'metal')
 S(-106,y+65.565,-116,.311,.336,.31,0xff5929,'glow')
 flush('Glass House')
 const top={y:h,name:'Floor 12',rect:[-121.755,-129.697,31.498,27.383],sign:'12　设计部'}
 for(let t of [y,h]){
  wall(-106,t,-121.546,6.188,4.886,7.552,0x536967,'wall')
  trackLights(-106,t+4.552,-116,30,25,4,5)
 }
 lift(-106,-117.694,[{y,name:'Lobby',sign:'01　门厅'},top])
 for(let z of [-110.466,-124.638])for(let x of [-117.41,-95.492]){
  table(x,h,z,5.48,1.479,0xd3af81,.787)
  for(let i=0;i<3;i++){
   let u=x+(i-1)*1.751;deskPC(u,h+.788,z)
   stool(u,h,z+.989,iron)
  }
 }
 for(let i=0;i<5;i++)sofaBench(-116.86+5.181*i,y,-111.52,3.94,1,0x746251)
 for(let i=0;i<4;i++)plant(-118.892+i*8.421,y,-105.114,1.796,.467)
 wall(-96.95,y,-111.438,4.34,1.075,1.676,0x807764,'wood')
 model('classic_laptop',-96.346,y+1.082,-111.075,.412,pi)
 // South blind run. Stripes stop at alternating lengths and the seam divides the view.
 for(let i=0;i<9;i++){
  let u=-120.98+i*1.997
  for(let k=0;k<(i%2?7:21);k++)B(u,h+3.965-k*.149,-102.535,1.936,.06,.218,0xc7bfac,'metal',.426)
  for(let d of [-1,1])C(u+d*.829,h+2.463,-102.506,.008,3.123,0xe3d9cc)
 }
 B(-106.093,h+1.682,-102.512,.198,3.552,.113,navy,'metal')
 table(-105.14,h,-104.449,2.779,1.126,0x997752,.766)
 paper(-105.341,h+.77,-104.411,.08)
 B(-105.414,h+.788,-104.48,.108,.014,.095,brass)
 model('binder_notebook',-104.462,h+.778,-104.265,.079,pi*.69)
 plant(-120.542,h,-103.549,1.741,.48)
 detail('Glass House • floor twelve',-106,-115,58)
}
function records(){
 let y=3.64
 shell(-32,-102,34,22,y,4.84,1,0,4.184,pale,0x555545,'wall',true,'squares')
 B(-32,y+8.882,-113,34,7.785,22,0xeed9b4,'wall')
 for(let j=0;j<2;j++)for(let k=0;k<9;k++){
   let x=-46.786+k*3.687
   fen(x,y+6.74+j*3.782,-101.942,2.233,2.799,iron)
 }
 for(let i=0;i<10;i++){
  let x=-48.562+i*3.677
  if(Math.abs(x+32)<2.3)continue
  B(x,y+6.146,-101.42,.562,12.33,1.471,0xcac0a8,'stone')
  B(x,y+.48,-101.411,.868,.961,1.756,0x88796a,'stone')
  B(x,y+11.991,-101.32,.798,.649,1.686,0xf4d7bc,'stone')
 }
 B(-32,y+12.854,-112.082,35.81,.524,24.492,0xbc9063,'stone')
 B(-32,y+13.277,-112.172,36.174,.376,24.731,0x60605a,'metal')
 B(-32,y+4.767,-101.078,34.206,.546,4.471,0x9f865f,'stone')
 sign(-32,y+3.827,-100.998,10.732,1.078,'市 民 档 案 室','#283e39','#e2c689',1,'PUBLIC RECORDS    /    READING ROOM')
 for(let u of [-47.756,-16.377])tree(u,-99.04,y-.092,1.38)
 {const leaves=greens();if(leaves)leaves.userData.detail=[-32,-102,91]}
 flush('Reading room')
 for(let i=0;i<5;i++)for(let j=0;j<2;j++){
  let x=-46.847+i*2.485,z=-111.177-j*7.284
  rack(x,y,z,5.017,2.428,.838,true,true)
 }
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  let x=-31.778+j*5.37,z=-112.12-i*4.095
  table(x,y,z,3.852,1.536,0xab8056,.807)
  for(let d of [-1,1]){stool(x+d*.851,y,z+1.102);paper(x+d*.887,y+.811,z+.264,.191*d)}
  lamps(x,y+1.793,z,3.021,ceramic)
 }
 wall(-28.172,y,-107.718,7.633,1.018,1.116,0x72523a,'wood')
 B(-28.18,y+1.053,-107.718,7.798,.082,1.187,0xd8b180,'wood')
 deskPC(-25.834,y+1.1,-107.751,-1)
 B(-30.578,y+1.149,-107.441,.286,.091,.252,0x684036,'wood')
 disk(-30.592,y+1.221,-107.433,.092,.066,rust,'metal')
 C(-30.591,y+1.317,-107.431,.043,.168,antique,'wood')
 S(-30.586,y+1.424,-107.423,.155,.172,.149,0x683a28,'wood')
 paper(-30.121,y+1.102,-107.441,-.288)
 B(-28.157,y+1.446,-107.787,.881,.673,.416,ceramic,'metal')
 B(-28.157,y+1.507,-107.564,.616,.081,.047,ebony)
 label(-28.16,y+1.293,-107.557,.578,.191,'密 封','#fff2cf','#754331')
 clock(-32.116,y+2.422,-123.704,.493,9,31)
 model('vintage_suitcase',-19.554,y,-106.71,.518,.137)
 trackLights(-32,y+4.567,-112,30,20,5,3)
 detail('Public Records • desks',-32,-111,59)
}
export function northBank(){highrise();records()}
