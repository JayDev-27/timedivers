import {clockHands} from './dials.js'
import {parkBike} from './cycling.js'
import {T,scene,rand,pick,mix,pi,clamp,model,material,mats,instance as I,B,C,S,solid,line,flush,obj,light,label,v} from './engine.js'
import {height,ink,teal,blue,green,antique,coffee,fen,cable} from './quarter.js'
import {greens,leafy} from './lane.js'
export const iron=0x384244, steel=0x9eaaab, porcelain=0xeaf1de, ebony=0x211e25,rust=0x99392c,cream=0xffdfac
export const disk=(x,y,z,r,h,c,mat='flat',rx=0,ry=0,rz=0)=>I('disc',x,y,z,2*r,h,2*r,c,mat,rx,ry,rz)
export const hoop=(x,y,z,r,c,rx=0,ry=0)=>I('rim',x,y,z,2*r,2*r,2*r,c,'metal',rx,ry)
export const wall=(x,y,z,w,h,d,c,m='wall')=>{B(x,y+h/2,z,w,h,d,c,m);solid(x,z,w,d,y,y+h)}
export const table=(x,y,z,w,d,c=0x9b6841,h=.748)=>{
 B(x,y+h-.039,z,w,.078,d,c,'wood');B(x,y+h-.108,z,w-.08,.091,d-.079,coffee,'wood')
 for(let a of [-1,1])for(let b of [-1,1])B(x+a*(w/2-.085),y+h*.445,z+b*(d/2-.079),.081,h*.89,.078,coffee,'wood')
 solid(x,z,w,d,y,y+h)
}
export function stool(x,y,z,c=0xa76546){
 disk(x,y+.414,z,.184,.052,c,'wood')
 for(let j=0;j<4;j++){let a=j*pi*.5;line([x+.151*Math.cos(a),y,z+.151*Math.sin(a)],[x+.102*Math.cos(a),y+.409,z+.102*Math.sin(a)],.023,c,'wood')}
 hoop(x,y+.173,z,.135,iron,pi/2);solid(x,z,.27,.27,y,y+.43)
}
export function lamps(x,y,z,len=1,col=0x407761){
 C(x,y+len*.5,z,.017,len,iron)
 I('cone',x,y+.084,z,.142,.183,.142,iron,'metal')
 I('bowl',x,y+.073,z,.471,.141,.471,col,'metal',pi)
 disk(x,y+.011,z,.237,.024,col,'metal')
 S(x,y-.024,z,.165,.161,.165,0xffdf99,'glow')
}
export function clock(x,y,z,r=.30,hr=7,min=6,offset){
 for(let [a,b,c]of [[1,0,iron],[.941,.031,0xa68763],[.897,.063,porcelain]])disk(x,y,z+b,r*a,.05,c,'flat',pi/2)
 for(let i=0;i<60;i++){
   let a=pi*i/30
   B(x+.783*r*Math.sin(a),y+.783*r*Math.cos(a),z+.094,(i%5?.014:.043)*r,(i%5?.055:.177)*r,.009,ink,'flat',0,0,-a)
 }
 clockHands(x,y,z,r,hr,min,offset)
 disk(x,y,z+.109,.056*r,.016,rust,'flat',pi/2)
}
export function bike(x,y,z,c=0x2a8194,a=0){
 if(z>0&&x!==-21.04)return parkBike(x,y,z,c,a)
 let u=Math.cos(a),t=Math.sin(a)
 const p=(j,k,l=0)=>[x+u*j+t*l,y+k,z-t*j+u*l]
 const rod=(A,D,r=.018,col=c)=>line(p(...A),p(...D),r,col,'metal')
 const box=(j,k,l,b,h,d,col,m='metal')=>B(...p(j,k,l),b,h,d,col,m,0,a)
 for(let s of [-1,1]){
  let i=s*.55
  I('tire',...p(i,.337),.674,.674,.68,0x29292d,'flat',0,a)
  hoop(...p(i,.337),.293,0xd5d3c3,0,a)
  for(let j=0;j<16;j++){
   let phi=j*pi/8;rod([i,.337,j%2?.038:-.038],[i+.279*Math.sin(phi),.337+.279*Math.cos(phi)],.0026,steel)
  }
  S(...p(i,.337),.087,.087,.142,steel,'metal',0,a)
  let b=s<0?[-.238,.742]:[.398,.831]
  for(let t of [-1,1]){
   rod([i,.337,.052*t],[b[0],b[1],.047*t],.013)
   if(s===-1){rod([i,.337,.051*t],[-.076,.304,.048*t],.011);rod([i,.337,.051*t],[-.738,.716,.063*t],.009,iron)}
  }
  rod([b[0],b[1],-.05],[b[0],b[1],.05],.018)
 }
 rod([-.24,.75],[-.076,.304],.022)
 rod([-.078,.304],[.463,.618],.036)
 rod([-.188,.612],[.402,.795],.017)
 rod([.459,.61],[.395,.89],.024);rod([.395,.88],[.384,1.054],.014,steel)
 rod([.384,1.054],[.271,1.083],.018,steel)
 rod([.271,1.083,-.271],[.271,1.083,.271],.014,steel)
 rod([-.238,.723],[-.301,.913],.017,steel)
 S(...p(-.279,.915),.27,.091,.174,0x543e34,'flat',0,a)
 box(-.601,.719,0,.435,.03,.176,iron)
 box(-.817,.685,0,.036,.045,.098,0xe83221)
 for(let s of [-1,1]){
  rod([.271,1.083,s*.26],[.145,1.061,s*.269],.023,coffee)
  rod([-.076,.304,s*.081],[-.064+.13*s,.304-.10*s,.086*s],.012,steel)
  box(-.064+.13*s,.30-.1*s,.143*s,.081,.026,.111,ebony)
 }
 hoop(...p(-.076,.304,.064),.102,iron,0,a)
 for(let k of [.24,.36])rod([-.553,k+.067,.061],[-.07,k,.061],.007,iron)
 for(let j=0;j<=5;j++){
  let h=j*.039
  for(let i of [-1,1]){
   box(.589,.746+h,i*(.15+h*.23),.263+.39*h,.008,.008,iron)
   box(.589+i*(.13+.195*h),.746+h,0,.008,.008,.3+h*.46,iron)
   rod([.589+i*.13,.746,-.15],[.589+i*.168,.94,-.195],.006,iron)
   rod([.589+i*.13,.746,.15],[.589+i*.168,.94,.195],.006,iron)
  }
 }
 box(.59,.74,0,.27,.023,.302,iron);rod([.547,.338],[.638,.75],.011,steel)
 rod([-.25,.32,-.044],[-.36,.01,-.238],.012,iron)
 solid(x,z,1.57*Math.abs(u)+.32*Math.abs(t),1.57*Math.abs(t)+.32*Math.abs(u),y,y+1)
}
export function plant(x,y,z,h=.76,w=.24,clay=0xb76549){
 I('bowl',x,y+w*.61,z,w*2,w*1.22,w*2,clay,'stone')
 C(x,y+w*1.23,z,w*1.077,w*.193,clay,'stone');C(x,y+w*1.337,z,.94*w,.018,0x422e2c)
 let hh=h-w*1.27
 for(let i=0;i<9;i++){
   let a=i*2.4,r=w*(.1+rand()*1.1),k=hh*(.35+rand()*.61),u=x+r*Math.sin(a),v=z+r*Math.cos(a)
   line([x,y+w*1.3,z],[u,y+w*1.26+k,v],.007,0x487030)
   leafy(u,y+w*1.26+k,v,w*.73,.21*hh,w*.7,13,[0x286542,0x66852c,0x80a93d,0x648946],w*.81)
 }
}
export function lunch(x,y,z,chip=false){
 I('bowl',x,y+.065,z,.272,.125,.272,porcelain)
 hoop(x,y+.124,z,.138,0x344c73,pi/2)
 disk(x,y+.117,z,.125,.007,0xbf723a)
 for(let i=0;i<6;i++){
  let a=i*2.399,u=x+.072*Math.sin(a),v=z+.074*Math.cos(a)
  S(u,y+.126,v,.05,.018,.031,pick([0xf0ce7c,0x9a5d32,0x587437,0xf7df9e]))
 }
 if(chip)B(x+.006,y+.128,z+.13,.035,.021,.01,0x1e3f6a)
 for(let t of [-1,1])line([x-.198,y+.013,z+.145+t*.009],[x+.132,y+.027,z+.194+t*.009],.006,coffee)
}
export function postbox(x,y,z,c=rust){
 I('disc',x,y+.626,z,.395,1.24,.395,c,'metal')
 for(let j of [.054,.84,1.207])disk(x,y+j,z,.224,.052,c,'metal')
 S(x,y+1.252,z,.438,.133,.438,c,'metal')
 B(x,y+1.092,z+.188,.262,.034,.11,0x24272c)
 B(x,y+1.135,z+.184,.334,.041,.159,c,'metal',.11)
 B(x,y+.704,z+.181,.24,.153,.03,porcelain)
 solid(x,z,.44,.44)
}
export function vase(x,y,z,c=0xa87d49,h=.326){
 C(x,y+h*.361,z,h*.22,h*.72,c,'glass');S(x,y+h*.697,z,h*.44,h*.29,h*.44,c,'glass')
 C(x,y+h*.86,z,h*.085,h*.25,c,'glass');C(x,y+h,z,h*.101,h*.059,iron,'metal')
 C(x,y+h*.372,z,h*.221,h*.301,0xffecb4)
}
export function paper(x,y,z,r=0,c=0xffefcf){
 B(x,y+.003,z,.216,.006,.292,c,'flat',0,r)
 for(let j=-3;j<5;j++){let d=j*.017;B(x+Math.sin(r)*d,y+.007,z+Math.cos(r)*d,j===4?.087:.164,.001,.003,0x847567,'flat',0,r)}
}
export function detail(tag,x,z,limit=48,shadow=true){
 greens()?.userData && (scene.children.at(-1).userData.detail=[x,z,limit])
 const g=flush(tag,shadow)
 g.userData.detail=[x,z,limit];return g
}
