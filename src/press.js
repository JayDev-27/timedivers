import {newsprint} from './newsprint.js'
// The newspaper kiosk tucked into the bend on Salt Street. Runs of sheet
// metal, magazine pockets and bottle crates are batched with the stall.
import {T,pi,v,mats,model,obj,B,C,S,line,solid,flush,label,instance as I} from './engine.js'
import {screens} from './addresses.js'
import {ink,coffee,fen,cable} from './quarter.js'
import {iron,cream,steel} from './props.js'
import {climbers} from './climbers.js'
import {stream} from './sprigs.js'
const sea=0x2c6e61,pale=0xffefcd,slate=0x304047,red=0xb93c27,teal=0x569c83
const r=stream(77652),covers=newsprint()
const paints=[red,teal,0xf0b953,0x397796,0xcdb2b6,pale,0xeb6737,0x928dae]
function magazine(x,y,z,w,h,t){
 const c=paints[Math.floor(r()*paints.length)]
 const patch=(u,b,d,a,l,col)=>B(x+u,y+b,z+d,w*a,h*l,.006,col)
 B(x,y,z,w,h,.038,pale)
 patch(0,0,.02,.982,.984,c)
 patch(0,.359,.024,.838,.129,c===pale?red:pale)
 covers.print(x,y-.012,z+.026,.217,.156,0,t)
 for(let i=0;i<3;i++)patch(-.196+i*.187,-.373,.025,.163,.046,slate)
}
function pocket(x,y,z){
 B(x,y+.43,z,1.986,.761,.21,sea,'metal')
 for(let j=0;j<3;j++){
  for(let i=0;i<8;i++)magazine(x+(i-3.5)*.24,y+.195+j*.186,z+.34-.102*j,.233,.352,i+8*j)
  B(x,y+.049+j*.186,z+.265-.102*j,2,.048,.239,pale,'metal')
  B(x,y+.164+j*.186,z+.375-.102*j,2,.017,.018,iron,'metal')
 }
 for(let s of [-1,1])B(x+s*1.002,y+.44,z+.173,.033,.865,.222,iron,'metal',-.298)
}
function sideWindow(x,y,z,s,colour,guard=false){
 B(x+s*.053,y,z,.134,1.812,1.978,0x475764,'bay')
 for(const d of [-.972,-.328,.328,.972])B(x+s*.136,y,z+d,.087,1.88,.069,colour,'metal')
 for(const d of [-.911,.422,.911])B(x+s*.139,y+d,z,.087,.057,2.047,colour,'metal')
 B(x+s*.196,y-1.024,z,.479,.161,2.28,0xddcba4,'stone')
 B(x+s*.274,y+1.044,z,.779,.054,2.285,0x857266,'iron',0,0,-s*.24)
 if(!guard)return
 for(let j=-7;j<=7;j++)B(x+s*.443,y-.117,z+j*.147,.027,1.642,.023,colour,'metal')
 for(let yy of [-.91,-.584,.183,.692]){
  B(x+s*.443,y+yy,z,.043,.031,2.115,colour,'metal')
  for(let dz of [-1.034,1.034])B(x+s*.28,y+yy,z+dz,.375,.031,.038,colour,'metal')
 }
}
function backwall(vines){
 // The narrow service lane has plaster upper floors over a brick plinth.
 for(const [x,z,s,col,trim,h]of [[13.695,-6.18,1,0xcf967c,0xe2d3b8,7.65],[24.54,-6.628,-1,0xdabe95,sea,10.77]]){
  for(let i=0;i<(s===1?1:2);i++){
   for(const j of [-1,0,1])sideWindow(x,5.393+i*3.218,z+3.446*j,s,trim,i%2===0)
  }
  B(x+s*.048,1.272,z,.124,3.459,11.917,col,'brick')
  B(x+s*.126,3.559,z,.296,.177,12.024,pale,'stone')
  B(x+s*.108,3.417,z,.182,.074,12.028,trim,'stone')
  for(let j=0;j<3;j++){
   const zz=z+j*3.184-3.173
   sideWindow(x,1.87,zz,s,0x50443b,true)
  }
  for(let dz of [-5.861,5.484]){
   C(x+s*.136,h/2,z+dz,.062,h+.12,0x868479,'metal')
   for(let j=0;j<h;j+=1.79)C(x+s*.136,.31+j,z+dz,.079,.072,slate,'metal')
  }
  for(let j=0;j<3;j++){
   let d=3.03+j*.096
   cable([x+s*.289,d,z-5.91],[x+s*.239,d,z+.705],.59-j*.186,.012)
   cable([x+s*.239,d,z+.705],[x+s*.309,d,z+5.996],.19+j*.157,.014)
  }
  for(let j=0;j<4;j++){
   let zz=z+4.89-j*3.069
   B(x+s*.171,h+.32,zz,.34,.39,1.27,j%2?0x943626:coffee,'aged')
   vines.crown(x+s*.211,h+.41,zz,.33,1.3,24,.537,j%2===0)
   vines.trail(x+s*.263,h+.26,zz,.326+r()*1.782,s*.285,.29,j===1)
  }
 }
 // A tall blade sign readable from both approaches.
 for(let y of [4.73,6.567])B(24.032,y,-1.315,1.188,.084,.085,iron,'metal')
 B(23.543,5.603,-1.315,.927,2.406,.229,slate,'metal')
 for(let s of [-1,1]){
  for(let j=0;j<3;j++)label(23.543,6.34-j*.734,-1.315+s*.117,.844,.736,['旧','书','店'][j],'#234848','#eee1c4',s>0?0:pi)
 }
 model('exterior_aircon_unit',23.975,3.684,-7.863,.629,-pi/2)
 // Glazed fire door and cast aluminium weather hood.
 B(24.251,1.174,-11.059,.251,2.759,1.916,0x375952,'wood')
 B(24.107,1.731,-11.059,.044,.762,1.33,ink,'bay')
 B(24.024,1.041,-10.413,.098,.333,.036,0xe6b779,'metal')
 B(23.933,2.741,-11.059,1.24,.153,2.217,steel,'iron',0,0,.143)
}
export function press(){
 const vine=climbers('Paper shop • rooftop garden',18,-3.8,64)
 backwall(vine)
 const x=15.952,z=-1.021
 B(x,1.44,z-2.019,3.985,3.584,3.622,sea,'iron')
 solid(x,z-2.019,3.985,3.622,-.29,3.496)
 B(x,.413,z+.335,3.979,1.217,1.159,teal,'wood')
 solid(x,z+.335,4.019,1.159,-.29,1.118)
 for(let side of [-1,1]){
  B(x+side*1.934,1.634,z+.303,.154,3.292,1.127,sea,'metal')
  B(x+side*1.934,2.396,z+.373,.19,.076,1.111,pale,'metal')
  for(let j=0;j<1;j++)B(x+side*1.963,1.846,z+.31,.137,.987,.958,j===0?teal:sea,'wood')
 }
 B(x,1.996,z-.163,3.8,2.016,.124,slate,'wood')
 for(let i=0;i<4;i++){
  let h=1.068+i*.338
  B(x,h,z-.061,3.801,.046,.248,coffee,'wood')
  for(let j=0;j<19;j++){
   if(i===3&&j%3===0)continue
   B(x-1.741+j*.194,h+.142,z-.045,.177,.219,.142,paints[(i*11+j)%8])
   B(x-1.741+j*.194,h+.181,z+.033,.159,.04,.015,pale)
   covers.print(x-1.741+j*.194,h+.108,z+.044,.156,.087,0,j+i*7)
  }
 }
 B(x,1.026,z+.434,4.164,.089,1.311,0xb78e58,'wood')
 B(x,1.006,z+1.087,4.164,.13,.036,sea,'metal')
 B(x,2.567,z+.764,3.816,.043,.142,0xffdc9e,'glow')
 pocket(15.119,.106,z+.952)
 B(16.66,.534,z+.941,.965,.681,.067,0xa0754a,'wood')
 label(16.66,.534,z+.979,.897,.583,'明信片','#113e45','#ffebc2',0,'P O S T C A R D S')
 for(let i=0;i<6;i++){
  const a=i%2,dy=.489*i
  B(17.947,1.612,-4.357+dy,.118,3.213,.477,a?0x427556:0x4a8568,'metal')
 }
 for(let j=0;j<2;j++){
  const yy=1.462+j*.439
  B(18.09,yy,-3.661,.139,.409,1.146,teal,'metal')
  label(18.165,yy,-3.661,1.134,.393,j?'报 刊':'冰 饮','#f6df8e','#265d4c',pi/2)
 }
 B(x,3.055,z+.596,4.253,1.038,.917,sea,'metal')
 label(x,3.129,z+1.063,4.097,.798,'鹭 湾 报 刊 亭','#fff1bd','#347956',0,'EGRET   •   NEWS  AND  PRINTS')
 for(let j=-10;j<=10;j++){
   let xx=x+j*.207,c=j%2?0x5c9f64:0xe2db8b
   B(xx,2.532,z+1.453,.208,.045,1.486,c,'wall',.287)
   B(xx,2.218,z+2.147,.209,.232,.049,c,'wall')
   C(xx,2.115,z+2.147,.099,.046,c,'wall',pi*.5)
 }
 for(let a of [-1,1])line([x+a*1.989,1.858,z+.841],[x+a*1.989,2.323,z+2.119],.018,iron,'metal')
 B(x,3.326,z-1.87,4.153,.096,5.487,0x7c9389,'iron',.055)
 for(let j=0;j<3;j++){
  B(x-1.583+j*.456,3.512,z-1.098,.403,.354,.511,0xb26949,'aged')
  vine.crown(x-1.583+j*.456,3.708,z-1.098,.401,.384,22,.443)
 }
 // A turntable of illustrated cards, with the last printed card left on the ledge.
 C(17.453,1.821,-.302,.019,1.492,0x48444b,'metal')
 C(17.453,1.101,-.302,.224,.044,0x5c5957,'metal')
 for(let k=0;k<4;k++)for(let i=0;i<6;i++){
   const a=i*pi/3+.196,c=Math.cos(a),s=Math.sin(a)
   const pos=(d,b)=>[17.453+s*d,1.313+k*.298+b,-.302+c*d]
   B(...pos(.239,0),.238,.249,.027,pale,'flat',0,a)
   covers.print(...pos(.258,.031),.207,.144,a,i+k*6)
   B(...pos(.257,-.062),.137,.011,.01,paints[(k+i*5)%7],'flat',0,a)
   B(...pos(.276,-.068),.324,.019,.018,iron,'metal',0,a)
 }
 B(16.573,1.247,-.063,.536,.352,.077,coffee,'wood')
 label(16.573,1.249,-.019,.511,.295,'纪 念','#a5412e','#f2e2b7')
 screens.stall=obj(new T.PlaneGeometry(.521,.324),new T.MeshBasicMaterial({color:0xf2ecda}),16.573,1.242,-.011,false)
 screens.stall.visible=false
 for(let j=0;j<8;j++){
   B(14.933,1.081+j*.032,-.273,.713,.029,.482,j%2?pale:0xeddebd,'flat',0,.141*r())
 }
 C(15.705,1.183,-.249,.101,.214,teal,'metal')
 for(let i=0;i<12;i++)C(15.705+(r()-.5)*.156,1.317,-.249+(r()-.5)*.139,.013,.304,paints[i%7],'flat',r()*.424,0,(r()-.5)*.446)
 covers.finish('Newsstand • contact prints',15,-1,33)
 for(let j=0;j<4;j++){
  const u=14.618+j*.875
  B(u,1.547,-5.012,.781,1.062,.08,pale,'wood')
  B(u,1.568,-5.079,.719,.934,.104,[slate,teal,red,sea][j],'wood')
  for(let k=0;k<6;k++)B(u,1.347+k*.048,-5.141,.555,.018,.019,cream)
  label(u,1.892,-5.147,.659,.157,['海报','新闻','月刊','画册'][j],'#ffeed5','#295d54',pi)
 }
 for(let j=0;j<2;j++){
   C(14.173+j*.371,1.665,-5.035,.043,3.265,0x798b85,'metal')
   B(14.279+j*.481,1.021,-5.202,.429,.827,.241,0xa8a892,'metal')
   B(14.279+j*.481,1.215,-5.34,.218,.135,.061,slate,'pane')
 }
 vine.finish()
 flush('Newsstand • green striped awning').userData.detail=[16,-1,86]
}
