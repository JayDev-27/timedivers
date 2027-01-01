import {T,scene,rand,pick,pi,model,instance as I,B,C,S,solid,line,flush,obj,light,label,v} from './engine.js'
import {height,ramp,ink,teal,blue,green,antique,coffee,fen,cable,frame} from './quarter.js'
import {iron,steel,porcelain,ebony,rust,cream,disk,hoop,wall,table,stool,lamps,clock,bike,plant,lunch,postbox,vase,paper,detail} from './props.js'
import {pad} from './salt.js'
import {tree,greens,leafy} from './lane.js'
import {threshold,shell,sign,railing,rack,deskPC,trackLights,sofaBench,machine} from './building.js'
import {lift} from './portals.js'
const jade=0x397a72,ochre=0xe69f4d,yellow=0xfcc455,pale=0xffecd1,verd=0x518865
function blueHour(){
 let y=.063
 shell(48.5,0,11,11,y,3.75,1,1.57,2.205,0xd4e4df,0x335871,'wall',true,'floorTile')
 B(48.5,7.19,-5.5,10.98,6.52,10.979,0xb7cdd0,'aged')
 for(let j=0;j<2;j++){
  for(let k=0;k<3;k++)fen(45.04+3.483*k,5.564+j*3.119,.02,2.056,1.992,0x2c596b,true)
  B(48.5,7.031+3.231*j,-5.403,11.22,.193,11.34,pale,'wall')
 }
 B(48.5,3.377,.622,11.436,.976,1.383,0x254e7a,'metal')
 B(48.5,3.021,1.333,11.442,.096,.088,0x57bab6,'glow')
 B(48.5,3.755,1.329,11.442,.083,.073,0xfcaf42,'glow')
 sign(48.51,3.39,1.363,6.313,.781,'暮 蓝 便 利 店','#22517b','#feffe8',1,'BLUE HOUR    •    24 H')
 for(let x of [44,46,52.6]){B(x,2.882,1.006,1.204,.042,.244,0xffefc4,'glow');B(x,1.015,.04,1.254,.176,.056,jade)}
 machine(53.274,y,.621,0x8e3624);postbox(44.31,.003,1.844,0xc94732)
 bike(51.451,.01,2.054,jade,-.151)
 flush('Blue Hour')
 wall(46.558,y,-2.636,5.478,.963,.786,0x967355,'wood')
 B(46.558,y+.978,-2.636,5.609,.076,.951,pale,'stone')
 model('CashRegister_01',47.141,1.082,-2.55,.521,pi)
 model('security_camera_02',44.256,2.288,-.873,.402,pi*.659)
 for(let i=0;i<3;i++)rack(46.826,y,-5.268-i*1.989,4.885,1.616,.738)
 rack(53.286,y,-6,7.734,2.344,.59,false,true)
 for(let x of [50.27,51.471,52.672]){machine(x,y,-10.116,0xcee7d8)}
 wall(44.349,y,-1.267,1.287,1.051,.905,0xb0b9b7,'metal')
 for(let i=0;i<3;i++)B(44.35,y+.251+i*.22,-.809,1.01,.197,.049,porcelain)
 B(44.36,1.14,-1.263,1.116,.087,.834,0x283841,'glass')
 B(44.36,1.442,-1.478,1.128,.055,.823,porcelain,'flat',-.789)
 B(44.363,1.203,-1.632,1.224,.122,.161,iron,'metal')
 paper(44.31,1.184,-1.207,.118)
 B(44.427,1.203,-1.179,.08,.041,.046,0xff841f)
 disk(45.65,1.119,-2.471,.096,.049,iron,'metal');C(45.65,1.235,-2.471,.011,.303,steel,'metal')
 for(let i=0;i<8;i++)B(45.65,1.155+.016*i,-2.471,.133,.01,.157,0xf8eac4,'flat',0,rand()*.548)
 trackLights(48.5,3.612,-5.47,10,10,3,4);clock(46.28,2.583,-4.474,.232,6,4)
 B(46.28,3.147,-4.503,.047,1.039,.061,steel)
 sign(46.258,2.013,-.616,1.489,.453,'复 印　0.5','#faf1d5','#283963')
 model('standing_chalkboard_01',48,.003,.594,.993,-.35)
 detail('Copy shop',48,-4,47)
}
function chain(x,y,z,w,h,spin=0){
 let canvas=document.createElement('canvas');canvas.width=canvas.height=128
 const c=canvas.getContext('2d')
 c.strokeStyle='#2d4b47';c.lineWidth=8;c.beginPath();c.moveTo(0,0);c.lineTo(128,128);c.moveTo(0,128);c.lineTo(128,0);c.stroke()
 const t=new T.CanvasTexture(canvas);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w*6.25,h*6.25);t.anisotropy=4
 let mat=new T.MeshStandardMaterial({map:t,side:T.DoubleSide,transparent:true,opacity:.84,depthWrite:false,alphaTest:.041})
 let o=obj(new T.PlaneGeometry(w,h),mat,x,y+h*.5,z,false);o.rotation.y=spin;o.userData.detail=[x,z,47]
 const n=Math.ceil(w/2.56)
 for(let i=0;i<=n;i++){
  let xx=x+(i/n-.5)*w*Math.cos(spin),zz=z-(i/n-.5)*w*Math.sin(spin)
  C(xx,y+h*.5,zz,.04,h,jade,'metal')
 }
 for(let t of [.052,h*.493,h])B(x,y+t,z,w,.078,.08,jade,'metal',0,spin)
 solid(x,z,Math.abs(Math.cos(spin)*w)+.134,Math.abs(Math.sin(spin)*w)+.134)
}
function court(){
 const y=3.665
 pad(99,y,-113.5,38,23,0x668569,'stone',1.763)
 B(99,y-.001,-113.499,28,.016,15,0xc67755,'stone')
 for(let s of [-1,1]){
  B(99+s*13.955,y+.017,-113.5,.073,.009,15,porcelain)
  B(99,y+.017,-113.5+s*7.475,28,.009,.069,porcelain)
  let x=99+s*14
  B(x-s*2.852,y+.012,-113.5,5.655,.01,4.861,0x448e8a,'stone')
  for(let i of [-1,1])B(x-s*2.852,y+.029,-113.5+i*2.415,5.655,.009,.069,pale)
  B(x-s*5.723,y+.021,-113.5,.091,.016,4.91,pale)
  hoop(x-s*5.723,y+.033,-113.5,1.792,porcelain,pi/2)
  for(let j=0;j<42;j++){
   let a=-pi*.462+j*pi*.924/42,b=a+pi*.924/42
   line([x-s*(1.58+6.75*Math.cos(a)),y+.039,-113.5+6.75*Math.sin(a)],[x-s*(1.58+6.75*Math.cos(b)),y+.039,-113.5+6.75*Math.sin(b)],.026,porcelain,'flat',true)
  }
  let u=x+s*1.453,g=x-s*1.169
  wall(u,y,-113.5,.772,.751,1.313,0x285960,'metal')
  line([u,y+.471,-113.5],[x+s*.883,y+3.58,-113.5],.115,0x386468,'metal',true)
  line([x+s*.883,y+3.533,-113.5],[g,y+3.533,-113.5],.097,0x386468,'metal',true)
  B(g,y+3.462,-113.5,.087,1.051,1.807,0xeff4df)
  for(let t of [-1,1])B(g-s*.048,y+3.326,-113.5+t*.291,.018,.425,.043,0xc23f2e)
  for(let t of [-1,1])B(g-s*.048,y+3.326+t*.218,-113.5,.018,.047,.618,0xc23f2e)
  hoop(g-s*.341,y+3.05,-113.5,.244,0xef5c32,pi/2)
  for(let i=0;i<14;i++){
   let a=i*2*pi/14
   line([g-s*.341+.232*Math.cos(a),y+3.052,-113.5+.232*Math.sin(a)],[g-s*.341+.154*Math.cos(a+.411),y+2.69,-113.5+.154*Math.sin(a+.411)],.006,porcelain)
  }
 }
 B(99,y+.012,-113.5,.061,.011,14.953,porcelain)
 hoop(99,y+.009,-113.5,1.82,porcelain,pi/2)
 chain(99,y,-124.75,37.46,3.476)
 for(let s of [-1,1])chain(99+s*18.74,y,-113.5,22.53,3.47,pi/2)
 chain(89.274,y,-102.357,18.05,3.58);chain(109.75,y,-102.357,16,3.58)
 sign(95.064,y+2.563,-102.123,3.45,1.289,'04 : 00','#202628','#fba044',1,'HOME   26          •         28   GUEST')
 wall(103.711,y,-102.117,1.99,2.212,.373,0x406564,'metal')
 sign(103.711,y+1.972,-101.88,1.84,.364,'球 场 公 告','#efebd0','#27424a')
 for(let t of [-1,1])for(let j=0;j<2;j++)B(103.711+t*.408,y+1.488-j*.525,-101.881,.711,.461,.043,pale)
 for(let i=0;i<5;i++)B(103.307,y+1.347+.062*i,-101.852,.57,.022,.029,ink)
 flush('Banyan Court')
 for(let x of [84.69,89.156,109.33,114.68])model('painted_wooden_bench',x,y,-103.852,.866,pi)
 for(let j=0;j<4;j++){
  let x=87.627+rand()*.6,z=-104.827+rand()*.705
  S(x,y+.133,z,.25,.25,.25,0xc36439);hoop(x,y+.133,z,.128,ebony,.21,j*.946)
 }
 for(let x of [81.978,116.175])tree(x,-104.331,y,1.688)
 tree(83.228,-122.182,y,1.6);tree(114.882,-122.139,y,1.576)
 detail('Court canopy',99,-113,102)
}
function flats(){
 const y=3.654,x=143,z=-102,top=y+19.821,flat=y+13.205
 shell(x,z,24,20,y,3.232,1,0,3.521,0xdfa982,0x38695e,'wall',false)
 B(x,y+8.271,-112,24,9.871,20,0xe3b784,'aged')
 B(x,y+17.984,-112,24,3.127,20,0xeabe91,'aged')
 for(let n=0;n<6;n++){
  let h=y+.071+3.284*n
  B(x,h-.101,-112,24.31,.214,20.5,0xdbcab7,'stone')
  if(n===4)continue
  for(let i=0;i<6;i++){
   if(n===0&&(i===2||i===3))continue
   let u=x-9.85+3.94*i
   fen(u,h+1.637,z+(n===0?.18:.032),2.754,1.776,0x3a554b,n%2===1)
   if(n>0&&i%3===0){
    B(u,h+.293,z+.628,3.664,.163,1.477,0xdaceab,'stone')
    B(u,h+.77,z+1.311,3.666,.899,.141,0x589e94,'wall')
    for(let s of [-1,1])B(u+s*1.784,h+.777,z+.644,.111,.882,1.33,0x589e94,'wall')
   }
  }
  for(let i=0;i<5;i++)for(let d of [-1,1]){
   B(x+d*12.036,h+1.67,-120+i*4,.093,1.682,2.167,0x456469,'pane')
   B(x+d*12.036,h+.757,-120+i*4,.467,.142,2.349,pale,'stone')
  }
 }
 for(let u of [131.32,138.82,147.227,154.684])C(u,y+9.91,z+.239,.107,19.927,0xa4846d,'metal')
 sign(143,y+2.925,-101.77,3.657,.617,'九 号 楼','#284f56','#ffe1a5')
 B(143,y+3.338,-101.14,5.418,.17,2.489,ivory,'wall')
 wall(138,flat,-112,.21,3.18,20,0x497064);wall(154.851,flat,-112,.244,3.18,20,cream)
 wall(134.505,flat,-112,6.922,3.18,20,0xf0bb87)
 wall(146.463,flat,-121.876,17,3.17,.251,0x5e7e74)
 for(let i=0;i<4;i++)fen(131.791+i*1.812,flat+1.671,-101.961,1.414,1.736,iron)
 for(let i=0;i<10;i++)B(138.112+i*1.855,flat+1.66,z+.031,.081,3.443,.074,iron,'metal')
 B(146.49,flat+1.628,z,16.799,3.182,.041,pale,'clear');solid(146.49,z,16.799,.176,flat,flat+3.2)
 B(146.49,flat+.53,z,16.799,1.061,.25,0xd3a176,'wall')
 for(let i=0;i<2;i++){
  let z0=-121.82+i*19.627
  railing(131.25,z0,154.75,z0,top,1.154)
  let sx=131.21+i*23.58
  railing(sx,-121.815,sx,-102.18,top,1.153)
 }
 B(143,top-.139,-112,24.654,.278,20.489,0xb9af97,'deck')
 wall(143,top,-115.387,5.134,3.229,4.011,0xe1be9e,'wall')
 lift(143,-113.207,[{y,name:'Courtyard',sign:'01　|　大厅'},{y:flat,rect:[138.212,-121.59,16.42,19.285],name:'Flat 502',sign:'05　|　502'},{y:top,rect:[131.24,-121.76,23.535,19.53],name:'Roof',sign:'06　|　天台'}])
 for(let u of [134.676,150.595]){
   for(let k=0;k<4;k++)C(u+Math.cos(k*pi*.5)*1.241,top+.71,-118.394+Math.sin(k*pi*.5)*1.241,.083,1.417,iron,'metal')
   disk(u,top+2.277,-118.394,1.568,2.676,steel,'metal');solid(u,-118.394,3.02,3.02,top,top+4)
   for(let k=0;k<9;k++)disk(u,top+1.222+.266*k,-118.394,1.594,.057,iron,'metal')
   S(u,top+3.576,-118.394,3.127,.467,3.127,steel,'metal')
 }
 flush('Block Nine • apartments')
 for(let k=0;k<3;k++){
  let zz=-105.364-k*2.761
  for(let u of [132.645,141.534])C(u,top+1.376,zz,.041,2.756,iron,'metal')
  cable([132.645,top+2.686,zz],[141.534,top+2.686,zz],.48)
  for(let j=0;j<6;j++){
   let u=133.592+j*1.31,dy=(j+.72)/6.82,hh=top+2.686-4*.48*dy*(1-dy)
   let length=.583+rand()*.958
   if(k===1&&j===4)continue
   B(u,hh-length/2,zz,1.056,length,.03,pick([0xf0ddce,0xb2c4cc,0xf3ebde,0x92afc1,0x6d8b78]),'wall',.058,0,.076*(j-2.5))
   for(let a of [-.434,.434])B(u+a,hh+.044,zz,.054,.188,.061,ochre,'wood')
  }
 }
 table(147.185,top,-109.502,2.995,1.441,antique,.818)
 paper(146.71,top+.825,-109.622,.088);paper(147.351,top+.825,-109.625,-.116)
 B(147.394,top+.848,-109.728,.169,.052,.064,0xff7a13)
 for(let j=0;j<6;j++)plant(141.546+j*1.67,top,-102.937,1.17+rand()*.503,.316)
 sofaBench(149.312,flat,-117.641,3.38,1,0x5d8269)
 table(149.443,flat,-115.535,2.104,1.167,antique,.48)
 model('vintage_suitcase',150,flat,-106.463,.591,.102)
 rack(153.666,flat,-115.617,4.148,2.542,.562,true,true)
 model('classic_laptop',148.965,flat+.48,-115.5,.33,.279)
 model('chinese_cabinet',139.579,flat,-117.316,1.83,pi*.5)
 plant(154.134,flat,-103.152,1.66,.425)
 for(let i=1;i<4;i++)frame(146.536+1.279*i,flat+1.67,-121.719,1.066,.777,0,1+i)
 for(let i=0;i<4;i++)for(let j=0;j<6;j++){let u=139.304+j*.343;B(u,y+1.042+.293*i,-105.943,.325,.277,.479,0x49665f,'metal');B(u,y+1.077+i*.293,-105.694,.195,.031,.03,ink)}
 wall(140.123,y,-106.344,2.982,2.659,.29,0x698d74,'wall')
 table(148.41,y,-109.3,2.8,1.31);paper(148.606,y+.752,-109.366)
 for(let h of [y,flat])trackLights(144,h+2.971,-111,12,14,3,3)
 detail('Block Nine • washing lines',143,-112,54)
}
const ivory=0xffe8b9
function steps(){
 for(let j=0;j<2;j++){
  let bottom=-21.6-j*33.44
  let h=height(20,bottom)-.05
  let rise=.154
  for(let k=0;k<9;k++){
   let z=bottom-.383*(k+.5),y=h+k*rise
   pad(20,y,z,4.823,.389,0xb8b5a7,'stone',1.7)
  }
  let top=h+8*rise
  for(let i=0;i<15;i++){
   let z=bottom-3.445-(i+.5)*2
   pad(20,top,z,4.826,2.006,0xb9a990,'deck',1.816)
   if(i%3===1)lamp(16.652,z)
  }
  for(let s of [-1,1]){
   let x=20+2.36*s
   line([x,h+.968,bottom],[x,top+.968,bottom-3.471],.052,iron,'metal')
   for(let k=0;k<10;k+=3)C(x,h+.471+rise*k,bottom-k*.378,.039,.995,iron,'metal')
   railing(x,bottom-3.478,x,bottom-13.04,top,.94,jade)
   railing(x,bottom-18.288,x,bottom-33.367,top,.94,jade)
   for(let k=0;k<12;k++)plant(x-.414*s,top,bottom-5.035-k*.861,.596+rand()*.467,.139)
  }
 }
 for(let k=0;k<7;k++)tree(20+5.154*(k%2?1:-1),-22.6-k*9.742,undefined,.817+rand()*.347)
 for(let k=0;k<4;k++)pad(15.996+k*.454,1.24+.15*k,-36,.459,2.478,0xc6b295,'stone',.995)
 function lamp(x,z){C(x,height(x,z)+1.775,z,.066,3.832,iron);lamps(x,height(x,z)+3.18,z,.636,green)}
 detail('Ridge Steps',20,-51,96)
}
export function eastRise(){blueHour();court();flats();steps()}
