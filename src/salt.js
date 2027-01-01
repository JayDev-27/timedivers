import {kitchen} from './traces/suppers.js'
import {stall,marketDetails} from './fishmarket.js'
import {T,scene,rand,pick,mix,pi,clamp,model,material,mats,instance as I,B,C,S,solid,line,flush,obj,light,label,v} from './engine.js'
import {floors,height,ink,teal,blue,green,antique,coffee,fen,cable,frame} from './quarter.js'
import {greens,leafy,tree} from './lane.js'
import {iron,steel,porcelain,ebony,rust,cream,disk,hoop,wall,table,stool,lamps,clock,bike,plant,lunch,postbox,vase,paper,detail} from './props.js'
const mint=0x609784,ivory=0xfff1d1,tile=0x9c4b36

export function pad(x,y,z,w,d,c=0xe8d7b6,m='stone',thick=.28){
 floors.push([x-w/2,z-d/2,x+w/2,z+d/2,y]);B(x,y-thick/2,z,w,thick,d,c,m)
}
function diner(){
 pad(-40,.082,-5.43,10,11.2,0xc7ae8b)
 wall(-40,.082,-10.87,10,3.721,.21,0x884331,'brick')
 for(let x of [-44.89,-35.11])wall(x,.082,-5.49,.22,3.7,11,0xe4c295,'wall')
 B(-40,5.576,-5.52,10,3.95,11.055,ivory,'wall')
 for(let x of [-43.115,-40,-36.885])fen(x,5.45,.071,2.15,2.01,coffee,true)
 for(let yy of [3.81,7.43])B(-40,yy,.118,10.14,.132,.419,cream,'stone')
 B(-40,7.744,-5.27,10.41,.253,11.41,0xe18865,'tile')
 B(-40,7.77,-.22,10.48,.178,2.11,0xe18865,'tile',.24)
 for(let i=0;i<26;i++)B(-40,7.535+(i%2)*.022,.072-i*.268,10.33,.048,.274,0xc96c4a,'tile')
 for(let x of [-44.764,-39.322,-37.414,-35.226])wall(x,.08,0,.284,3.61,.28,0x804132,'wood')
 wall(-42.093,.08,-.15,5.41,1.065,.357,tile,'wood')
 B(-42.06,1.178,-.11,5.56,.097,.82,antique,'wood')
 wall(-36.3,.08,-.134,2.12,.98,.301,tile,'wood')
 B(-36.331,1.888,-.084,2.022,1.698,.039,0xdbe1d9,'clear')
 for(let x of [-37.172,-36.59,-36.028,-35.474])B(x,1.94,.005,.065,1.855,.081,coffee,'wood')
 B(-40,3.35,.021,10.07,.909,.386,tile,'wood')
 label(-40,3.379,.224,8.72,.833,'铜 勺 沙 茶 面','#ffdfae','#a94030',0,'COPPER SPOON    •    EST. 1984')
 B(-40,2.94,.888,10.23,.052,1.706,0xa74a34,'wall',.18)
 for(let j=0;j<24;j++){
  let x=-44.888+j*.426
  B(x,2.58,1.716,.414,.391,.039,j%4===0?0xffdfa1:0xbd5944,'wall')
  if(j%5===0)line([x,2.131,.114],[x,2.798,1.67],.024,coffee,'metal')
 }
 for(let x of [-44.318,-36.32]){
  C(x,2.582,1.305,.013,.476,ink)
  S(x,2.118,1.305,.569,.718,.56,0xcc3c2e)
  for(let j=-2;j<=2;j++)disk(x,2.118+j*.125,1.305,.292-.031*j*j,.021,0xceb567)
  C(x,1.672,1.305,.02,.242,0xb34523)
 }
 for(let k=0;k<8;k++)B(-44.719+k*.29,.81,-.01,.038,.871,.039,0x713f2e)
 flush('Copper Spoon • shell')
 // The two tins and the six-minute kitchen clock are left in reach from the street.
 clock(-43.18,2.159,-.01,.369,7,6,-6)
 B(-43.18,2.569,-.025,.044,.547,.04,steel,'metal')
 lunch(-41.688,1.23,.082,true);lunch(-42.444,1.23,-.07)
 kitchen()
 for(let x of [-44.129,-43.795])vase(x,1.232,-.06)
 for(let i=0;i<3;i++)stool(-43.475+i*1.308,.006,.946)
 for(let x of [-43.248,-40.335,-37.228])for(let z of [-2.623,-5.448,-8.715])lamps(x,2.665,z,.968,0xa03321)
 for(let z of [-3.722,-6.345,-8.943]){
  table(-37.09,.082,z,1.547,.994,0xca784e)
  for(let s of [-1,1]){stool(-37.04,.082,z+s*.831);lunch(-37.063,.835,z+.242*s)}
  for(let j=0;j<2;j++)vase(-36.48,.831,z-.06+j*.151,0x783c21,.245)
 }
 // Open kitchen, tiles, backsplash, shelves of crockery.
 wall(-42.98,.082,-4.88,3.72,.882,.86,0x835942,'wood')
 wall(-44.264,.082,-7.972,1.047,.87,4.98,0x99664a,'wood')
 for(let x of [-44.173,-43.159,-42.173]){
  disk(x,1.18,-4.88,.344,.409,steel,'metal');disk(x,1.406,-4.88,.357,.036,iron,'metal');disk(x,1.417,-4.88,.32,.017,0xc88745)
  line([x,1.396,-4.774],[x+.213,1.895,-4.817],.019,coffee)
  S(x+.215,1.906,-4.821,.064,.075,.064,0x353735)
 }
 for(let k=0;k<3;k++){
  let y=.684+k*.627
  B(-42.08,y,-10.427,5.34,.065,.525,coffee,'wood')
  for(let i=0;i<17;i++){
   let x=-44.542+i*.307
   if(i%4>1)for(let l=0;l<4;l++)I('bowl',x,y+.093+l*.05,-10.458,.276,.123,.276,ivory)
   else vase(x,y+.039,-10.444,pick([green,rust,0xac732b]))
  }
 }
 for(let j=0;j<7;j++){
   let x=-44.33+j*.604
   B(x,2.602,-5.279,.57,.97,.048,ivory,'wood')
   label(x,2.609,-5.248,.51,.903,['面','汤','饭','虾','肉','鱼','茶'][j],'#8c3020','#fff1ce',0,String([12,9,8,15,18,16,4][j])+' 元')
 }
 plant(-35.59,.004,.776,1.465,.327)
 detail('Copper Spoon • inside',-40,-3,53)
}
function arch(x,y,z,w,h,depth,col,mat='wall'){
 const a=new T.Shape(),r=w/2
 a.moveTo(-r,0);a.lineTo(-r,h);a.lineTo(r,h);a.lineTo(r,0);a.absellipse(0,0,r,h-.176,0,pi,false);a.closePath()
 const geo=new T.ExtrudeGeometry(a,{depth,bevelEnabled:false,curveSegments:15})
 const m=mats[mat].clone();m.color.multiply(new T.Color(col));m.onBeforeCompile=mats[mat].onBeforeCompile;m.customProgramCacheKey=mats[mat].customProgramCacheKey
 return obj(geo,m,x,y,z)
}
function arcade(){
 let y=-.072
 pad(-18,y,15.5,26,7,0xd4bb9a)
 B(-18,5.909,15.5,26.05,4.363,7.09,0xe8b684,'aged')
 wall(-18,y,18.88,26,3.9,.24,0xb67153,'brick')
 for(let j=0;j<=6;j++){
  let x=-30.743+j*4.24
  wall(x,y,12.62,.524,3.87,.684,ivory,'wall')
  for(let [yy,w,h]of [[.153,.752,.332],[.34,.646,.092],[2.503,.604,.124],[2.636,.744,.151]])B(x,yy,12.62,w,h,w+.146,0xd7c5a8,'stone')
  B(x,5.99,11.924,.308,4.267,.29,ivory,'aged')
  if(j===6)continue
  let q=x+2.12
  arch(q,2.65,12.288,3.794,1.105,.654,ivory)
  B(q,5.604,11.931,3.278,2.592,.174,porcelain,'wall')
  for(let a of [-1,1]){
   B(q+.72*a,5.565,11.817,1.201,2.216,.126,0x455b60,'glass')
   for(let b of [-.53,0,.53])B(q+.72*a+b,5.561,11.736,.06,2.26,.06,ivory,'wood')
  }
  for(let t of [4.48,5.4,6.284,6.674])B(q,t,11.726,2.84,.064,.063,ivory,'wood')
  B(q,4.421,11.557,3.638,.124,.672,ivory,'stone')
  for(let j=0;j<11;j++){
   let dx=q-1.55+j*.31
   C(dx,4.774,11.295,.054,.714,cream,'stone');S(dx,4.736,11.295,.224,.42,.224,ivory,'wall')
  }
  B(q,5.161,11.295,3.33,.104,.122,ivory)
  wall(q,y,18.611,4.24,3.726,.283,pick([0x875845,0x695241,0x945f4b]),'wood')
  B(q,1.346,18.378,3.781,2.763,.281,j===2?0x65756d:0x3b5050,'metal')
  for(let i=0;i<29;i++)B(q,.049+i*.094,18.232,3.856,.064,.074,j===2?0x637478:0x3d5959,'metal')
  label(q,3.175,18.191,3.814,.715,['旧书','手艺','交接处','玲珑金饰','蟹黄包','明记'][j],'#edd4ab','#782f25',pi)
  lamps(q,2.891,15.298,.884)
  if(j!==2){plant(q+.924,y,17.363,1.17,.23);stool(q-.973,y,17.414)}
 }
 for(let yy of [3.726,3.965,7.41,7.66,8.089])B(-18,yy,11.957,26.31,.16,.572,ivory,'wall')
 flush('Salt Arcade')
 lamps(-21.416,2.467,12.986,1.28,0x467c65)
 for(let j=0;j<15;j++)B(-22.26,.15+rand()*1.906,12.266,.463-rand()*.149,.161,.033,pick([0xbda584,0xd0c3a0,0x966551]),'stone')
 label(-22.247,1.87,12.241,.344,.472,'03','#ffffff','#235562',pi)
 bike(-21.04,-.066,13.662,0x326188,.379)
 for(let x of [-28.31,-16.22,-12.4,-8.94])bike(x,y,13.692,pick([teal,rust,0xe0a032]),-.44)
 for(let i=0;i<16;i++){B(-30+i*1.6,y+.005,14.663,1.55,.009,.061,0xeec77a)}
 table(-20.148,y,17.46,2.026,.845,0x638270)
 paper(-20.604,y+.748,17.4);paper(-19.692,y+.75,17.569,.205)
 detail('Salt Arcade • queue',-18,14,49)
}
export function streetLife(){
 bike(3.353,.003,1.566,0x4d8996,-.169)
 bike(-6.71,-.004,2.345,0xc69745,.42)
 bike(9.016,.003,1.92,0xa23f30,.666)
 postbox(-5.284,.003,2.352,0x377760)
 for(let i=0;i<3;i++)plant(-1.232+i*.405,.002,.414,[.77,1.031,.562][i],.17,[0xa25739,0x88795f,0xb67b55][i])
 for(let x of [-14.53,-10.61,6.626,12.341])plant(x,.007,.696,.89+rand()*.55,.23)
 label(-10.928,2.719,2.45,.738,.321,'盐 街','#fff7df','#265e78',pi*.5,'SALT STREET')
 B(-10.928,2.719,2.435,.081,.337,.763,blue,'metal')
 label(-10.884,2.719,2.435,.738,.321,'盐 街','#fff7df','#265e78',pi*.5,'SALT STREET')
 detail('Studio • street life',-1,3,50)
 diner();arcade();market()
}

function market(){
 const y=-.53
 pad(-106,y,-11.45,44,23.44,0xaeb2a8,'deck',1.2)
 for(let x=-128;x<-83.9;x+=11){
  for(let z=-.8;z>=-23;z-=5.4){
   wall(x,y,z,.248,5.54,.246,0x993e2b,'metal')
   for(let j of [-1,1])line([x,y+3.72,z],[x+j*1.376,y+5.365,z],.094,iron,'metal',true)
  }
  B(x,y+5.4,-11.285,.17,.31,23.49,iron,'metal')
 }
 for(let i=0;i<4;i++){
  let x=-122.5+i*11
  for(let s of [-1,1]){
   B(x+s*2.886,y+5.936,-11.275,5.635,.114,24.365,s===-1?0x41696f:0x3b5a66,'metal',0,0,-s*.207)
   for(let j=0;j<18;j++)B(x+s*(.264+j*.313),y+6.525-.066*j,-11.22,.036,.061,24.471,0x849499,'metal',0,0,-s*.207)
   for(let j=0;j<5;j++){
    let z=-.874-j*5.39
    line([x,y+6.475,z],[x+5.5*s,y+5.31,z],.072,0x963b2d,'metal',true)
    line([x,y+5.136,z],[x+5.5*s,y+5.136,z],.076,0xa34133,'metal',true)
    line([x,y+6.475,z],[x+2.784*s,y+5.136,z],.061,0xa34133,'metal',true)
   }
  }
  B(x,y+6.475,-11.28,.321,.044,24.32,0xccd6e3,'clear')
  if(i!==2)B(x,y+3.845,-.1,10.53,1.16,.223,0x852f2f,'wood')
  for(let k=0;k<8;k++){
   let j=-127.6+i*11+1.456*k
   B(j,y+3.003,.574,1.432,.063,1.538,(i+k)%2===0?0xb54931:0xf7e1aa,'wall',.284)
   B(j,y+2.673,1.295,1.438,.237,.07,(i+k)%2===0?0xb54931:0xf7e1aa,'wall')
  }
 }
 wall(-106,y,-22.91,43.943,3.48,.235,0xbaab93,'wall')
 for(let i of [-1,1])wall(-106+i*21.87,y,-11.78,.233,3.477,22.4,0x984128,'brick')
 B(-106,y+4.012,.134,12.65,1.605,.224,0x26595a,'wood')
 label(-106,y+4.012,.248,12.38,1.49,'八 篓 市 集','#fae8b1','#21645a',0,'EIGHT BASKET MARKET      •      SOUTH ENTRANCE')
 for(let x of [-113.32,-98.68]){B(x,y+4.2,.101,.19,2.422,.449,iron,'metal');lamps(x,y+3.827,1.39,1.139,rust)}
 flush('Market • iron roof')
 for(let i=0;i<7;i++)for(let k=0;k<3;k++){
  if(i===3||i===2&&k===0||i===4&&k===0)continue
  stall(-123.122+i*5.72,-2.225-k*6.74)
  // Keep the original random sequence for the buildings after this block.
  for(let n=0;n<567;n++)rand()
 }
 marketDetails()
 detail('Market • aisles',-106,-9,76)
 table(-109.04,y,-1.196,2.861,1.25,0x777d61,.93)
 for(let s of [-1,1])B(-109.062+s*1.38,y+1.756,-1.692,.069,2.174,.085,iron,'metal')
 B(-109.062,y+1.97,-1.692,2.928,1.596,.092,0x816643,'wood')
 label(-109.051,y+2.383,-1.627,2.787,.501,'出 发 登 记','#ffebc6','#375756',0,'DISPATCH')
 for(let i=0;i<6;i++){
  let x=-110.158+i*.437
  C(x,y+1.895,-1.571,.026,.147,steel,'metal',pi/2)
  if(i!==3)label(x,y+1.637,-1.525,.321,.421,String(i+44),'#5c351e','#fce6bd')
 }
 paper(-108.95,y+.934,-.928);paper(-108.158,y+.936,-1.202,.188)
 lamps(-109.937,y+2.896,-.732,1.846,green)
 for(let i=0;i<6;i++){
  let x=-103.446+i*.682
  bike(x,y,-1.434-i*.033,pick([blue,teal,0xe7b543,rust]),-pi*.391)
 }
 B(-102.311,y+.64,-2.45,4.61,.091,.081,iron,'metal')
 label(-103.461,y+1.471,-1.866,.58,.4,'47','#fbe9bc','#245557')
 C(-103.461,y+.98,-1.918,.041,1.42,iron)
 for(let j of [-111.534,-105.91,-100.394])for(let z of [-4.81,-11.61,-17.39])lamps(j,y+3.376,z,2.128,0x984335)
 for(let x of [-108,-115.4,-101.4,-119.23,-94.52])model('plastic_crate_02',x,y,-7.229,.544,.134)
 for(let i=0;i<3;i++)model('wooden_crate_01',-111.432,y+i*.586,-1.31,.587,.474)
 detail('Market • dispatch',-106,-3,46)
}

