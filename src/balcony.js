// A public photo club above the old press. The return stair belongs to the
// same collision world as the studio. The upper walk continues above Salt Arcade.
import {pi,T,scene,clamp,model,mats,obj,practical,instance as I,B,C,S,line,solid,label,flush,v} from './engine.js'
import {ramp,ink,teal,blue,green,antique,coffee,cable} from './quarter.js'
import {iron,steel,porcelain,ebony,rust,cream,disk,hoop,wall,table,lamps,plant,paper,detail} from './props.js'
import {gable,rack,threshold,sign} from './building.js'
import {pad} from './salt.js'
import {climbers} from './climbers.js'
import {landing,stairs} from './portals.js'
import {newsprint} from './newsprint.js'
import {stream} from './sprigs.js'
import {seat} from './addresses.js'
const r=stream(913852)
const plaster=0xefe0bf,porch=0x446764,eave=0x253b43,ironBlue=0x3c676f,mist=0x97aaa4,stone=0xc7b09c,vermilion=0xa94739
const left=-3.55,right=10.55,top=4.263,X=8.647,Z=12.936,end=19.765,W=1.851
export const upper='Salt gallery'
function stair(){
 const n=24,step=(end-Z)/n,h=(top-.036)/n
 const foot=(x,z)=>.036+clamp((z-Z)/(end-Z))*(top-.036)
 stairs([X-W*.5,Z-.195,X+W*.5,end+.056],upper,Z,end)
 ramp(X-W*.5,Z-.195,X+W*.5,end+.041,foot)
 landing(upper,top,[-17.771,9.41,28.259,13.435],(x,z)=>(x>left+.113||z<11.627)&&!(Math.abs(x-X)<W*.5&&z<end+.03))
 for(let j=0;j<n;j++){
  const z=Z+(j+.5)*step,y=.036+(j+1)*h
  B(X,y-.121,z,W,.239,step+.007,stone,'stone')
  B(X,y-.034,z-.016,W+.058,.066,step+.043,j%5===0?plaster:0xe2d3ba,'stone')
  B(X,y-.036,z-step*.5-.04,W+.081,.031,.016,iron,'metal')
  for(let i=0;i<2;i++)B(X,y+.0001,z-step*.5+.018+i*.021,W-.108,.004,.011,porch)
 }
 const theta=-Math.atan2(top-.036,end-Z)
 const len=Math.hypot(top-.036,end-Z)
 B(X,(top+.036)*.5-.182,(Z+end)*.5,W,.189,len+.11,plaster,'aged',theta)
 for(let s of [-1,1]){
  const x=X+s*W*.5
  for(let j=0;j<=12;j++){
   const z=Z+2*j*step,y=foot(x,z)
   C(x,y+.473,z,.027,1.179,ironBlue,'metal')
   C(x,y+.072,z,.061,.107,porch,'metal')
   if(j<12)solid(x,z+step,.102,step*2+.025,y-.219,y+1.281)
  }
  for(let k of [.168,.629,1.042])line([x,k+.036,Z],[x,top+k,end],k===1.042?.053:.023,k===1.042?coffee:ironBlue,'metal')
  for(let k of [-.212,-.069])B(x,(top+.036)*.5+k,(Z+end)*.5,.113,.142,len+.034,porch,'metal',theta)
 }
 // A cupboard closes the wedge below the stairs to walkers on the lower level.
 B(X,1.196,18.235,W+.034,2.424,3.036,porch,'wood')
 solid(X,18.235,W+.019,3.032,-.1,2.194)
 for(let j=0;j<4;j++){
  const x=X+(j-1.5)*.452
  B(x,1.168,19.785,.44,2.28,.067,0x406562,'wood')
  B(x+.149,1.354,19.836,.039,.161,.056,steel,'metal')
  label(x,1.842,19.827,.236,.148,'B'+(j+1),'#f5eacf','#324347')
 }
}
function parapet(a,b,z,height=1.034){
 const w=b-a,n=Math.ceil(w/1.521),x=(a+b)*.5
 B(x,top+.043,z,w,.121,.174,stone,'stone')
 for(let i=0;i<=n;i++){
  const u=a+w*i/n
  B(u,top+height*.53,z,.048,height,.056,ironBlue,'metal')
  B(u,top+.152,z,.103,.151,.104,iron,'metal')
 }
 for(let k of [.151,height-.139,height])B(x,top+k,z,w,k===height?.064:.032,k===height?.094:.043,porch,'metal')
 for(let i=0;i<n;i++){
  const count=Math.ceil((w/n)/.172)
  for(let j=1;j<count;j++){
   let u=a+w*(i+j/count)/n
   B(u,top+height*.51,z,.019,height-.137,.026,ironBlue,'metal')
  }
 }
 solid(x,z,w,.122,top,top+height)
}
function galleryDeck(){
 const lumber=0x906e55
 const slab=(a,b,z0,z1,c=0xc29069,m='deck')=>{
  let z=(z0+z1)/2,x=(a+b)/2
  B(x,top-.161,z,b-a,.277,z1-z0,plaster,'aged')
  B(x,top-.022,z,b-a,.044,z1-z0,c,m)
  solid(x,z,b-a,z1-z0,top-.293,top-.136)
 }
 slab(left,X-W/2,11.609,22.907)
 slab(X+W/2,right,11.609,22.907)
 slab(X-W/2,X+W/2,end,22.907)
 slab(X-W/2,X+W/2,11.609,12.603)
 parapet(6.573,10.409,11.855)
 solid(X,12.577,W+.059,.151,top,top+.956)
 slab(-17.754,left,9.467,11.653,0xd2b48a)
 slab(left,6.612,9.467,11.609,0xe6c698)
 // A single railing along the arcade and a lower glazed section at the viewfinder.
 parapet(-17.691,-2.798,9.53)
 parapet(4.485,6.56,9.53)
 B(.844,top+.432,9.53,7.29,.892,.037,mist,'clear')
 B(.844,top+.879,9.53,7.29,.046,.069,ironBlue,'metal')
 B(.844,top+.066,9.53,7.29,.168,.115,ironBlue,'metal')
 solid(.844,9.53,7.29,.108,top,top+.89)
 for(let x of [-17.694,6.555]){
   solid(x,10.626,.111,2.169,top,top+1.035)
   for(let z=9.53;z<11.69;z+=.179)B(x,top+.53,z,.023,1.032,.026,ironBlue,'metal')
   for(let y of [.138,.884,1.034])B(x,top+y,10.608,.05,.048,2.223,porch,'metal')
 }
 for(let j=0;j<=9;j++){
   const x=-17.519+j*2.625,z=x<-3.65?11.705:12.167
   line([x,3.123,z],[x,3.965,9.668],.068,ironBlue,'metal',true)
   line([x,3.957,z],[x,3.957,9.461],.072,porch,'metal',true)
 }
 for(let k=0;k<3;k++)B(-5.582,top-.31+k*.118,9.499,24.339,.094,.192,[porch,mist,ironBlue][k],'metal')
 // Fill both sides of the arcade gap with a guard at the top.
 B(-10.577,top+.473,11.653,14.111,.978,.043,eave,'metal')
 solid(-3.51,17.206,.285,10.995,top,top+3.741)
 solid(-10.577,11.671,14.111,.099,top,top+2.749)
 for(let x of [-16.457,-7.709,5.83]){
  const side=x>0?1:-1
  C(x,top+.101,9.67,.161,.07,porch,'metal')
  C(x,top+.577,9.67,.042,1.097,porch,'metal')
 }
}
function shell(){
 pad(3.496,.036,17.461,14.079,10.912,0xc1b49f,'squares',.642)
 for(const x of [-3.43,10.421]){
  wall(x,-.563,17.384,.234,8.944,11.044,plaster,'aged')
  for(let y of [1.863,5.786]){
   for(let z of [13.595,17.122,20.29]){
    B(x+Math.sign(x)*.115,y,z,.173,1.773,2.056,0x324d54,'bay')
    B(x+Math.sign(x)*.156,y-1.004,z,.423,.158,2.266,plaster,'stone')
    B(x+Math.sign(x)*.156,y+.999,z,.523,.059,2.211,coffee,'iron',0,0,-Math.sign(x)*.256)
   }
  }
 }
 wall(3.517,-.431,22.79,13.929,8.551,.242,0xe4bf93,'brick')
 for(const x of [-2.941,1.487,5.954,10.12]){
  wall(x,-.389,12.194,.384,8.414,.371,plaster,'wall')
  for(let [h,w,t,c]of [[.16,.583,.514,stone],[.479,.47,.084,coffee],[2.959,.542,.173,stone],[3.099,.687,.113,cream],[7.302,.521,.144,ironBlue]])B(x,h,12.194,w,t,w,c,'aged')
  if(x<6.01){
   for(let z of [16.155,20.253]){
    wall(x,0,z,.167,4.049,.172,porch,'wood')
    for(let a of [-1,1])line([x,3.397,z],[x+a*.672,3.957,z],.057,porch,'wood',true)
   }
  }
 }
 B(3.493,3.611,12.168,14.203,.751,.502,porch,'wood')
 B(3.464,7.764,17.436,14.654,.338,11.652,0xcaab87,'aged')
 for(let i=0;i<6;i++){
  B(3.46,7.489,12.307+2.061*i,14.039,.306,.149,coffee,'wood')
  B(-2.881+i*2.472,7.552,17.271,.169,.204,11.179,ironBlue,'wood')
 }
 for(let j=0;j<2;j++){
  let s=j*2-1
  B(3.453,8.693,17.263+s*2.891,14.683,.154,6.742,0xb88060,'tile',s*.253)
  for(let k=0;k<28;k++)B(-3.603+k*.528,8.753,17.263+s*2.891,.035,.084,6.743,0xb6845b,'iron',s*.253)
  B(3.448,7.911,17.263+s*6.078,14.803,.141,.166,porch,'wood')
 }
 B(3.45,9.589,17.263,15.026,.166,.238,cream,'stone')
 for(let h of [7.573]){
  B(3.532,h,17.29,14.44,.172,11.372,0xe9ceb4,'stone')
 }
 // Clear out the stairwell in the cornice. Only side ribbons cross the front.
 for(let s of [-1,1])B(3.54+7.018*s,3.879,17.317,.26,.263,11.133,0xd6b588,'stone')
 for(let j=0;j<3;j++){
  const x=-.714+4.414*j
  sign(x,3.492,11.913,3.884,.506,['旧 相 机','镜 头 修 理','影 廊  ↗'][j],j===2?'#a24631':'#325856','#f6e6ba',-1,['CAMERAS','REPAIRS','OPEN GALLERY     /     2F'][j])
 }
 // Paired slatted pocket doors stay open around the through route.
 for(let [x,w] of [[-2.645,.465],[.567,1.321],[2.816,2.362],[5.427,.54],[6.667,1.113],[9.894,.32]]){
  B(x,1.53,12.111,w,2.955,.102,porch,'wood');solid(x,12.111,w,.116,.035,3.013)
  let n=Math.max(2,Math.floor(w/.376))
  B(x,1.852,12.034,w-.106,1.719,.061,0x385057,'bay')
  for(let j=0;j<=n;j++){
   const u=x+(j/n-.5)*(w-.104)
   B(u,1.45,11.957,.045,2.76,.061,teal,'wood')
  }
  for(let yy of [.22,.874,1.074,2.467,2.69])B(x,yy,11.951,w,.053,.069,teal,'wood')
 }
 for(let j=0;j<4;j++){
  const x=-3.133+j*3.052
  B(x,.036,12.313,.154,.07,.688,cream,'stone')
 }
}
function equipment(){
 // A technician's bench. Parts alternate between closed lens barrels,
 // leather-bodied rangefinders and opened metal back plates.
 const y=.036
 function camera(x,b,z,s,a){
  const cs=Math.cos(a),sn=Math.sin(a)
  const spot=(u,v,w)=>[x+s*(u*cs+w*sn),b+v*s,z+s*(w*cs-u*sn)]
  const block=(u,v,w,l,h,d,c)=>I('round',...spot(u,v,w),l*s,h*s,d*s,c,'metal',0,a)
  block(0,.072,0,.19,.14,.071,ebony)
  block(0,.128,0,.197,.038,.079,steel)
  block(.013,.154,.009,.067,.027,.054,iron)
  block(.021,.15,-.035,.038,.022,.014,0x213b42)
  for(let i=0;i<6;i++)C(...spot(.009,.067,-.038-i*.015),s*(i===5?.034:i>2?.041:.05),s*.021,i===2?steel:i===5?0x47656d:ebony,'metal',pi/2,a)
  C(...spot(-.059,.152,0),s*.018,s*.023,steel,'metal')
  C(...spot(.077,.153,0),s*.012,s*.021,iron,'metal')
 }
 table(-.942,y,15.912,3.363,.836,0xbc9067,.936)
 table(3.92,y,15.912,3.013,.836,0xbc9067,.936)
 table(3.988,y,20.944,3.506,1.014,0x885632,.836)
 for(let x of [-.942,3.92]){
  B(x,.559,15.912,2.848,.724,.794,porch,'wood')
  B(x,1.227,15.919,2.956,.497,.783,0xa6cecf,'clear')
  solid(x,15.92,2.956,.826,y,1.506)
  for(let dx of [-1.46,0,1.46])for(let s of [-1,1])B(x+dx,1.242,15.919+s*.389,.028,.542,.029,steel,'metal')
  for(let h of [.981,1.506])for(let s of [-1,1])B(x,h,15.919+s*.389,2.951,.038,.033,steel,'metal')
  for(let j=0;j<6;j++){
   const u=x+(j-2.5)*.426
   camera(u,1.023,15.813,1.278+ .55*r(),(r()-.5)*.757)
   for(let t=0;t<3;t++)C(u+.084,1.076+t*.081,16.089,.058,.082,t%2?steel:iron,'metal')
   B(u,1.029,15.584,.214,.117,.018,plaster,'flat',.266)
   for(let n=0;n<2;n++)B(u,1.018+n*.023,15.571-n*.007,.127,.008,.008,ebony)
  }
  lamps(x,2.771,15.809,1.161,ironBlue)
 }
 for(let j=0;j<8;j++){
  B(-.938,.485+j*.131,22.242,3.125,.126,.569,0x9d6b47,'wood')
  for(let k of [-1,0,1])B(-.938+k*.898,.495+j*.131,21.946,.156,.023,.072,cream,'metal')
 }
 solid(-.938,22.24,3.15,.65,y,1.46)
 model('binder_notebook',3.287,.896,20.687,.071,.211)
 model('standing_picture_frame_01',5.213,.884,21.037,.452,2.91)
 model('desk_lamp_arm_01',2.912,.89,21.323,.72,-.25)
 model('vintage_video_camera',4.527,.89,20.826,.434,-.477)
 model('vintage_suitcase',-.577,1.49,22.181,.413,.124)
 model('painted_wooden_stool',3.152,.04,19.873,.548)
 model('metal_toolbox',-1.925,1.493,22.151,.274,.27)
 model('vintage_telephone_wall_clock',1.611,1.642,22.413,.771,pi)
 for(let i=0;i<3;i++){
  let x=1.768+i*1.754
  B(x,2.492,22.565,1.659,1.517,.114,coffee,'wood')
  for(let j=0;j<8;j++)B(x,1.889+.169*j,22.485,1.573,.029,.064,iron,'metal')
  for(let a=0;a<7;a++)for(let j=0;j<4;j++){
   const dx=x+.212*(a-3),yy=2.023+j*.332
   C(dx,yy+.048,22.317,.012,.227,r()>.5?steel:ebony,'metal')
   C(dx,yy-.086,22.316,.029,.151,[ink,vermilion,cream,ironBlue][Math.floor(r()*4)])
  }
 }
 B(1.537,3.81,19.367,5.41,.053,.27,steel,'metal')
 B(1.537,3.766,19.367,5.115,.045,.21,0xffe4ad,'glow')
 practical(3.627,2.643,20.177,0xffdeb7,13.23,5.766,.71)
}
function exhibition(){
 const pp=newsprint(),vines=climbers('Gallery • morning glory',-4,12,58)
 function show(x,b,z,w,h,angle,n){
  const s=Math.sin(angle),c=Math.cos(angle)
  const f=(off,a,d,k,colour,m)=>B(x+off*s,b,z+off*c,a,d,k,colour,m,0,angle)
  f(0,w,h,.066,coffee,'wood');f(.039,w-.059,h-.059,.021,0xffefcd)
  pp.print(x+.054*s,b,z+.054*c,w*.857,h*.797,angle,n)
 }
 for(let i=0;i<7;i++){
  const x=-2.184+i*1.813
  show(x,top+1.592,22.453,1.426,.992,pi,i)
  B(x,top+2.436,22.204,.414,.064,.098,iron,'metal')
  B(x,top+2.409,22.188,.361,.034,.06,0xffdc91,'glow',-.474)
  line([x,top+2.422,22.484],[x,top+2.422,22.21],.025,iron,'metal')
 }
 for(let i=0;i<5;i++){
  show(-3.222,top+1.624,13.76+i*1.785,1.47,1.088,pi/2,i+7)
  show(10.198,top+1.529,13.991+i*1.804,1.47,1.119,-pi/2,i+12)
 }
 for(let i=0;i<6;i++){
   let x=-1.177+i*.929
   let hh=top+2.338-.18*Math.sin((i+.5)*pi/6)
   show(x,hh,17.512,.691,.471,pi,18+i)
   pp.print(x,hh,17.549,.65,.433,0,18+i)
   for(let s of [-1,1]){
     let u=x+s*.257
     line([u,hh+.235,17.518],[u,7.58,17.518],.008,porch)
     B(u,hh+.214,17.471,.027,.105,.032,cream,'wood',.15)
   }
 }
 pp.finish('Salt gallery • the streets of Egret Ward',1,18,35)
 // Underneath the eave, rods, folding casements and timber rails.
 for(let x of [-2.981,1.469,5.963]){
  for(let s of [-1,1]){
   const xx=x+.221*s,yy=top+1.343,angle=Math.PI*(s<0?-.487:.487)
   B(xx,yy,12.673,.974,2.506,.033,mist,'clear',0,angle)
   for(let j of [-1,0,1])B(xx,yy,12.673+j*.488,.071,2.572,.069,porch,'wood')
   for(let j of [-1.262,-.493,.827,1.262])B(xx,yy+j,12.673,.077,.061,1.036,porch,'wood')
  }
 }
 for(let i=0;i<4;i++)lamps(.317+(i%2)*4.129,top+2.533,15.293+Math.floor(i/2)*5.352,.797,0x276350)
 for(let k=0;k<12;k++){
  const x=-2.647+k*.753
  B(x,top+3.019,12.181,.771,.539,.072,0x324a4d,'bay')
  B(x-.378,top+3.019,12.13,.069,.59,.107,porch,'wood')
 }
 B(1.524,top+2.677,12.159,9.175,.127,.199,porch,'wood')
 for(let [x,z,angle] of [[1.884,15.379,pi],[1.884,18.985,0],[-.457,18.985,0]]){
  for(let s of [-1,1])B(x+.693*s,top+.201,z,.113,.407,.471,porch,'metal')
  for(let j=-2;j<3;j++)B(x,top+.409,z+j*.097,2.218,.073,.089,0xa56846,'wood')
  solid(x,z,2.212,.457,top,top+.451)
  seat(x,top,z,angle,2.021,.446)
 }
 model('standing_chalkboard_01',7.018,.04,12.031,1.318,pi+.333)
 solid(7.018,12.031,.689,.462,.04,1.342)
 for(let x of [-16.737,-10.538,-6.321,5.894]){
   B(x,top+.175,9.691,1.092,.354,.355,0xa86445,'aged')
   B(x,top+.308,9.691,1.132,.069,.419,0xbe8656,'stone')
   solid(x,9.691,1.123,.376,top,top+.364)
   vines.crown(x,top+.339,9.691,.992,.285,28,.533,true)
   vines.trail(x,top+.364,9.458,1.515,.535,-.26,true)
   vines.trail(x-.335,top+.521,9.406,.73,.161,-.07)
 }
 model('potted_plant_04',-2.813,top,12.981,1.272,.35)
 model('potted_plant_02',5.429,top,14.381,1.422)
 model('potted_plant_01',-2.298,.04,12.985,1.279)
 label(7.103,1.821,12.013,.955,.416,'二 楼 ↑','#305352','#ebdfb7',pi,'GALLERY')
 B(7.106,1.821,12.073,.979,.433,.11,porch,'wood')
 for(let k=0;k<5;k++)vines.trail(-3.237+.158*k,7.828,11.596,1.274+r()*1.358,.046,-.281,k%3===0)
 for(let j=0;j<6;j++){
  const x=-2.353+j*1.745
  B(x,7.966,11.687,1.112,.331,.327,coffee,'wood')
  vines.crown(x,8.02,11.603,1.016,.324,28,.572)
 }
 vines.finish()
}
export function balcony(){
 shell();stair();galleryDeck()
 flush('Salt gallery • frame',true,47)
 equipment();exhibition()
 detail('Salt gallery • workbench and prints',0,13,53)
}
