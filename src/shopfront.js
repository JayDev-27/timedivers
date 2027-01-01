// Salt Street, ground floor. All counters and wall bays have physical depth.
// Shops share a tenement shell. Each has a different frontage, entrance and trade.
import {T,scene,practical,pi,v,rand,pick,model,material,mats,instance as I,B,C,S,solid,line,flush,obj,light,label} from './engine.js'
import {ink,teal,green,antique,coffee,blue,frame,cable} from './quarter.js'
import {spray,stream,foliage,buffer} from './sprigs.js'
import {shrub} from './understory.js'
import {iron,steel,porcelain,ebony,rust,cream,disk,hoop,wall,table,stool,lamps,clock,bike,plant,lunch,vase,paper,detail} from './props.js'
import {rack,threshold,sign} from './building.js'
import {pad} from './salt.js'
const dark=0x453332,pale=0xffedc6,tan=0xd7a062,celadon=0x4b826d,pearl=0xebdbc1,vermilion=0x9f2922,brass=0xb28b57
const paperColors=[0xf5b963,0xd94f43,0x7ba6a3,0x48795d,0x8c5c3f,0xb89d61,0xbc5548,0xeecc8b,0x4995b9]
const tray=(x,y,z,w,d)=>{B(x,y+.024,z,w,.043,d,dark,'honey');for(let s of [-1,1]){B(x+s*w*.5,y+.038,z,.023,.076,d,dark);B(x,y+.038,z+s*d*.5,w,.077,.027,dark)}}
function room(x,z,w,panel,floorM='squares'){
 const y=.055
 pad(x,y,z-2.936,w-.055,6.174,pearl,floorM,.46)
 B(x,y+2.784,z-2.867,w-.362,.109,6.268,pale,'wall')
 B(x,1.502,z-5.911,w-.398,2.938,.144,panel,'wall')
 for(let s of [-1,1]){
   B(x+s*(w/2-.281),y+.493,z-2.894,.109,.99,5.811,panel,'wood')
   B(x+s*(w/2-.277),y+1.064,z-2.894,.142,.065,5.898,dark,'honey')
 }
 for(let u of [-1,1]){
  let q=x+w*.202*u
  lamps(q,2.407,z-1.737,.429,panel)
  lamps(q,2.393,z-4.511,.448,panel)
 }
 B(x,.067,z+.141,w-.48,.043,.264,0xc7bfb0,'stone')
 B(x,2.634,z+.047,w-.453,.374,.115,ink,'wood')
 for(let i=0;i<8;i++)B(x+w*(i-3.5)*.111,2.644,z+.108,w*.103,.264,.02,0x44615d,'pane')
 for(let yy of [.064,2.442,2.796])B(x,yy,z+.08,w-.54,.071,.236,panel,'honey')
 for(let s of [-1,1]){
  let xx=x+s*(w*.5-.499)
  B(xx,1.366,z+.143,.182,2.627,.137,panel,'wood')
  B(xx,1.206,z+.196,.085,.243,.075,brass,'metal')
  solid(xx,z+.145,.201,.187,y,2.744)
 }
 light(x,2.285,z-2.957,0xffd898,13.84,5.141)
}
function paperLantern(x,y,z,h=.579,c=vermilion){
 practical(x,y,z,0xff6332,2.685,2.444,.1,.442)
 let w=.684*h
 C(x,y+h*.676,z,.01,h*.47,iron)
 S(x,y,z,w,h,w,c)
 for(let i=-4;i<=4;i++){
  let k=i/9,r=w*.501*Math.sqrt(1-k*k*4)
  C(x,y+k*h,z,r,.009,0x61291c,'wood')
 }
 for(let s of [-1,1])C(x,y+s*.461*h,z,w*.37,.048,brass,'metal')
 C(x,y-.607*h,z,.019,.139,0xe7b765)
 for(let j=-2;j<=2;j++)C(x+j*.01,y-.804*h,z,.004,h*.284,vermilion)
}
function teaTin(x,y,z,r,h,c,flat=false){
 C(x,y+h/2,z,r,h,c,flat?'honey':'metal')
 C(x,y+h*.956,z,r+.006,.035,brass,'metal')
 C(x,y+.009,z,r+.002,.015,brass,'metal')
 B(x,y+h*.533,z+r+.001,r*1.036,h*.62,.007,0xf2cea2)
 B(x,y+h*.789,z+r+.007,r*.793,.009,.005,vermilion)
 for(let j=0;j<3;j++)B(x+r*(j-1)*.174,y+h*.491,z+r+.006,.007,h*.314,.004,ink)
}
function counter(x,z,w,h,c){
 wall(x,.069,z,w,h-.087,.697,c,'honey')
 B(x,h-.004,z,w+.139,.072,.799,0xaa7853,'honey')
 for(let j of [.14,h-.123])B(x,j,z+.359,w,.059,.071,dark,'honey')
 const n=Math.ceil(w/.812)
 for(let j=0;j<n;j++){
  const u=x+w*((j+.5)/n-.5)
  B(u,h*.523,z+.357,w/n-.055,h-.34,.035,c,'wood')
  B(u,h*.523,z+.371,w/n-.12,h-.418,.025,coffee,'wood')
 }
}

function tea(){
 room(-9,-.087,7.94,celadon)
 // The shop's glazed display is set back, leaving a pocket under the sign.
 for(let x of [-12.412,-8.532,-6.888,-5.618]){
  wall(x,.049,-.568,.117,2.531,.127,0x538271,'honey')
  B(x,.33,-.562,.136,.579,.175,dark,'honey')
 }
 for(let [x,w]of [[-10.467,3.822],[-6.261,1.162]]){
  B(x,1.346,-.562,w,2.219,.02,0xb0c595,'clear')
  for(let j=1;j<Math.ceil(w/.984);j++)B(x+w*(j/Math.ceil(w/.984)-.5),1.301,-.497,.036,2.373,.052,celadon,'metal',0,0,0)
  B(x,2.148,-.511,w,.061,.073,celadon)
  solid(x,-.561,w,.103,0,2.5)
 }
 counter(-10.551,-1.046,3.809,.846,celadon)
 let colours=[0x356c64,0x9a352b,0xb28447,0x586e4f,0x233e50]
 for(let i=0;i<7;i++){
  let x=-12.073+i*.507
  tray(x,.892,-1.08,.457,.506)
  for(let j of [-1,1])teaTin(x+j*.096,.935,-1.212,.084,.239+.018*(i%3),colours[i%5])
  B(x,1.016,-.823,.332,.115,.014,pale,'flat',-.216)
  B(x,1.016,-.811,.19,.025,.004,0x77382b,'flat',-.216)
 }
 // Loops of dried fruit strung like the strands on the supplied exterior plate.
 for(let x of [-12.089,-11.755,-11.42,-10.186,-9.811,-9.361,-9.061,-6.588,-6.211,-5.905]){
   const stop=1.351+.352*rand(),d=-.285+rand()*.162
   C(x,(2.713+stop)*.5,d,.005,2.713-stop,brass,'metal')
   for(let j=0;j<9;j++){
    let h=2.392-j*.123
    if(h<stop)break
    let off=Math.sin(j*4)*.029
    S(x+off,h,d,.126,.148,.091,pick([0x84291d,0xb13a27,0x9c311d,0xc9412d]),'flat',-.124,rand(),off*13)
    C(x+off,h+.061,d,.027,.027,0xb48a45)
   }
   B(x,2.254,d+.046,.139,.139,.013,0xe2bb72,'flat',0,0,pi/4)
   B(x,2.254,d+.056,.073,.073,.011,0x9e241a,'flat',0,0,pi/4)
 }
 paperLantern(-8.474,2.079,.28,.627)
 label(-6.17,1.174,-.479,.448,1.164,'茶','#e3c17e','#803427',0,'U-CHA')
 label(-10.706,1.968,-.447,.813,.397,'新 茶','#522d24','#efd394')
 const x=-9.97,z=-5.538
 for(let j=0;j<=4;j++)B(x, .673+j*.464,z,4.641,.045,.48,0x886449,'honey')
 for(let j=-2;j<=2;j++)B(x+1.153*j,1.276,z,.058,2.486,.453,coffee,'honey')
 for(let j=0;j<4;j++)for(let k=0;k<16;k++){
  const q=x+(k-7.5)*.288
  teaTin(q,.699+j*.464,z+.083,.108,.334,colours[Math.floor(k/4)+j%2])
 }
 for(let s of [-1,1])B(x+1.16*s,.364,z,2.256,.575,.452,dark,'honey')
 solid(x,z,4.644,.482,0,2.628)
 counter(-9.548,-3.749,4.236,.953,0x806045)
 let cx=-8.227
 tray(cx,.99,-3.662,1.125,.581)
 for(let u of [-.36,-.139,.082]){
  let x=cx+u
  I('bowl',x,1.092,-3.539,.163,.115,.165,porcelain)
  disk(x,1.152,-3.539,.073,.009,0x79432b)
  hoop(x,1.139,-3.539,.082,0x5b887f,pi/2)
 }
 S(cx+.239,1.153,-3.798,.298,.233,.309,0x8b5339)
 C(cx+.239,1.245,-3.798,.133,.021,dark);S(cx+.239,1.276,-3.798,.045,.04,.045,dark)
 hoop(cx+.414,1.152,-3.803,.078,0x955e40)
 line([cx+.119,1.171,-3.799],[cx+.009,1.236,-3.799],.024,0x8b5339)
 model('CashRegister_01',-11.1,.993,-3.726,.446)
 model('vintage_telephone_wall_clock',-6.397,1.34,-5.629,.924)
 model('chinese_cabinet',-5.674,.066,-2.063,2.049,-pi/2)
 solid(-5.674,-2.063,.508,.997,0,2.14)
 vase(-10.343,.99,-3.732,0x55846b,.364);paper(-9.926,.991,-3.686,.106)
 label(-9.92,2.681,-5.81,2.396,.238,'好　茶　慢　泡','#e1c590','#553722')
 light(-8.316,2.406,-1.428,0xffcb82,7.159,4.46)
 detail('Auntie Jin • tasting room',-9,-1.14,42)
}
function steamer(x,y,z,levels=3){
 for(let j=0;j<levels;j++){
   disk(x,y+.067+j*.149,z,.229,.139,0xb87743,'honey')
   for(let k of [.019,.119])disk(x,y+k+j*.149,z,.231,.021,tan,'honey')
 }
 const yy=y+levels*.149
 disk(x,yy-.003,z,.212,.015,0x724227,'honey')
 for(let i=0;i<6;i++){
   let a=pi*i/3
   S(x+.132*Math.cos(a),yy+.041,z+.132*Math.sin(a),.137,.116,.135,0xffe0b3)
   C(x+.132*Math.cos(a),yy+.095,z+.132*Math.sin(a),.019,.018,0xe9c99c)
 }
 S(x,yy+.046,z,.144,.124,.144,0xffe2b5)
}
function buns(){
 room(9.36,-.12,8.65,0xa8392b,'floorTile')
 const yellow=0xf2c97d,cream=0xffefcb
 for(let x of [5.727,7.792,9.89,11.441,12.943]){
  wall(x,.066,-.06,.075,2.426,.127,rust,'metal')
  B(x,.566,.01,.091,.728,.138,0xcfad71,'metal')
 }
 counter(7.803,-.478,4.231,.858,rust)
 for(let j=0;j<8;j++)steamer(6.012+j*.512,.896,-.423,[3,2,2,1,3,2,1,1][j])
 for(let j of [1.312,1.717,1.983])B(7.823,j,-.089,4.281,.04,.056,steel,'metal')
 B(7.81,1.432,-.098,4.173,1.127,.019,0xced1d2,'clear')
 for(let j=0;j<7;j++){
  const x=6.022+.585*j
  const text=['鲜肉包','糖三角','虾　饺','烧　卖','萝卜糕','糯米鸡','豆　浆'][j]
  label(x,2.202,.014,.508,.308,text,'#782a1d','#fff1c8',0,['¥ 5','¥ 4','¥ 9','¥ 8','¥ 6','¥ 12','¥ 3'][j])
 }
 for(let x of [6.009,9.733,12.954])paperLantern(x,2.035,.992,.668)
 for(let i=0;i<5;i++){
  let x=11.592+.258*i
  B(x,1.223,-.306,.217,2.328,.049,pick([0xa84e39,0x9a352c]),'wood')
  for(let t of [-.071,.071])B(x+t,1.217,-.268,.011,2.332,.017,0xe0b982)
 }
 label(12.197,1.65,-.228,.715,.814,'点 心','#edb552','#842622',0,'M O R N I N G')
 solid(12.201,-.288,1.42,.166,0,2.61)
 for(let t of [-1,1])B(9.346,1.259+t*.882,-5.912,8.027,.106,.085,coffee,'honey')
 for(let j=0;j<4;j++){
  const x=6.63+j*.98
  wall(x,.058,-5.354,.96,.892,.673,0x8e9386,'metal')
  B(x,.967,-5.332,.977,.067,.738,steel,'metal')
  for(let i of [-1,1])B(x+i*.231,.569,-5.005,.401,.659,.029,0xada695,'metal')
  steamer(x+.161,1,-5.325,j%2===0?2:4)
 }
 for(let y of [1.814,1.946,2.087])B(7.938,y,-5.626,3.981,.05,.34,steel,'metal')
 for(let j=0;j<14;j++){
   let x=6.154+j*.258
   if(j<7){
     for(let i=0;i<4;i++)I('bowl',x,2.124+i*.042,-5.514,.219,.104,.217,j%3?cream:0x95bbc6)
   }else teaTin(x,2.111,-5.544,.093,.315,pick([0x96312a,0xf4c761,0x58776f]))
 }
 for(let z of [-2.197,-4.373]){
  table(11.918,.069,z,1.51,.894,0xa76141)
  for(let k of [-1,1]){
   stool(11.618,.074,z+.74*k,rust)
   lunch(11.916+k*.417,.816,z)
  }
  vase(11.977,.817,z,celadon,.222)
 }
 clock(11.704,2.079,-5.872,.328,9,16)
 model('potted_plant_02',12.987,.072,-1.265,.95)
 model('plastic_crate_02',6.102,.075,-2.733,.447,.135)
 model('hanging_industrial_lamp',7.234,1.841,-3.625,.961)
 light(8,2.288,-.696,0xffb972,6.75,4.512)
 detail('Achun breakfast • trays and tea',9.36,-2.141,41)
}

function vendors(x,z,w,kind){
 const isBooks=kind==='books',bread=kind==='bread'
 const paint=isBooks?0x6c4e36:bread?0xc4aca3:celadon
 room(x,z,w,paint,bread?'floorTile':'squares')
 const width=w*.611,u=x-w*.5+.537+width*.5
 for(let dx of [x-w/2+.504,u+width/2,x+w/2-.511])B(dx,1.31,z+.063,.099,2.552,.146,paint,'wood')
 counter(u,z-.351,width,.821,paint)
 B(u,1.609,z,width,1.562,.019,cream,'clear')
 for(let yy of [1.288,1.883,2.301])B(u,yy,z+.053,width,.058,.086,paint,'metal')
 for(let j=0;j<6;j++)B(u+(j-2.5)*width/5,1.514,z+.047,.05,1.829,.108,paint,'metal')
 for(let j=0;j<4;j++)rack(x+(j-1.5)*((w-1.071)*.25),.061,z-5.51,(w-1.114)*.25,2.596,.524,isBooks)
 rack(x+w/2-.643,.061,z-3.195,3.492,1.62,.641,isBooks,true)
 for(let yy of [.862,1.381]){
   if(yy>1)B(u,yy-.048,z-.339,width,.046,.562,tan,'honey')
   let n=Math.floor(width/.349)
   for(let j=0;j<n;j++){
    let xx=u+width*((j+.5)/n-.5)
    if(isBooks){
     let c=pick(paperColors)
     B(xx,yy+.194,z-.221,.269,.373,.038,c,'flat',-.18)
     B(xx,yy+.165,z-.195,.174,.115,.007,cream,'flat',-.18)
     B(xx,yy+.262,z-.213,.197,.015,.006,ink,'flat',-.18)
    }else if(bread){
     tray(xx,yy,z-.338,.308,.477)
     for(let k of [-1,0,1]){
      let zz=z-.336+k*.142
      S(xx,yy+.114,zz,.261,.167,.138,pick([0xb46a32,0xedbd7d,0xdb9743]))
      for(let s of [-1,1])S(xx+s*.038,yy+.185,zz,.021,.023,.089,cream,'flat',0,.315)
     }
    }else teaTin(xx,yy,z-.226,.129,.338,pick(paperColors))
   }
 }
 table(x-1.117,.071,z-3.107,3.415,1.127,paint)
 if(isBooks){
  for(let j=0;j<9;j++){
    let x0=x-2.482+.521*(j%5),z0=z-3.329+.526*Math.floor(j/5)
    for(let k=0;k<=j%4;k++){
     B(x0,.839+k*.05,z0,.293,.049,.41,pick(paperColors),'flat',0,rand()*.178)
     B(x0,.836+k*.05,z0,.296,.037,.39,pale)
    }
  }
  model('painted_wooden_stool',x+.914,.051,z-2.802,.487)
  model('binder_notebook',x+.029,.82,z-3.096,.027,.561)
 }else{
  model('CashRegister_01',x-.073,.823,z-3,.426)
  model('wicker_basket_02',x-1.26,.828,z-3.067,.397)
  model('cardboard_box_01',x-2.287,.829,z-3.127,.507)
  paper(x+.354,.827,z-2.818)
 }
 plant(x+w*.5-.685,.06,z+.512,1.37,.254)
 light(u,1.976,z-.429,0xffdab4,4.322,4.223)
 detail(kind+' • shop stock',x,z,37)
}
export function shops(){
 for(let [x,z,y,col]of [[-41.05,.086,2.38,0xffad58],[-38.051,.421,2.04,0xff9961],[9.452,.084,2.139,0xff8841],[-8.491,-.148,2.216,0xffc681],[-3.239,.2,2.238,0xffbf74],[1.363,.188,2.427,0xffd681],[3.481,.176,2.314,0xabe9d1],[-23.35,14,2.66,0xffb055],[-13.32,15.09,2.86,0xfec36a],[47,1.04,2.798,0x84ecf6],[51,1.041,2.797,0xffc871],[29.33,.3,2.24,0xffb944],[-51,.256,2.323,0xffbb76],[-26.47,.23,2.16,0xb0d9fe]]){
  practical(x,y,z,col,13.5,4.9,.58,.024)
 }
 tea();buns()
 vendors(29.55,-.496,10,'books')
 vendors(-52,-.25,9,'bread')
 vendors(-27,-.45,10.42,'groceries')
}
