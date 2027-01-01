import {apron} from './saltCurve.js'
import {paveSaltStreet} from './saltPaving.js'
import {screens} from './addresses.js'
import {verticalFloor} from './portals.js'
import {T,scene,rand,pick,mix,pi,clamp,texture,model,material,mats,instance,B,C,S,solid,line,flush,obj,light,label,v} from './engine.js'
export const floors=[]
const transforms=[]
export function ramp(x0,z0,x1,z1,get){transforms.push([x0,z0,x1,z1,get])}
export function fixedFloor(x,z){
 for(let i=transforms.length-1;i>=0;--i){let r=transforms[i];if(x>=r[0]&&x<=r[2]&&z>=r[1]&&z<=r[3])return r[4](x,z)}
 for(let i=floors.length-1;i>=0;--i){let r=floors[i];if(x>=r[0]&&x<=r[2]&&z>=r[1]&&z<=r[3])return r[4]}
}
export const ink=0x273837, teal=0x5fc698,blue=0x32686a,green=0x427659, antique=0xab7550,coffee=0x643f32
const beige=0xffebce,pale=0xe9efe0,roof=0x9d644c,brick=0xc47860,pipe=0x776e68
export function height(x,z){
 if(Math.abs(x+164)<5.1&&z>48&&z<132)return -2.091-clamp((z-110)/22)*.909
 const west=clamp((x+244)/176)
 return -3+3*west*clamp((132-z)/126)+3.6*west*clamp((-z-6)/90)+3.2*clamp((-z-112)/72)
}
export function floor(x,z){
 let upper=verticalFloor(x,z);if(upper!==undefined)return upper
 if(x>3.15&&x<4.745&&z>=-10.184&&z<=-5.78)return .24+3.65*clamp((z+10.184)/4.404)
 if(x>-5&&x<5&&z<.12&&z>=-16)return .256
 if(x>-.24&&x<2.76&&z<.83&&z>=0)return z>.47?.105:.19
 let fixed=fixedFloor(x,z)
 if(fixed!==undefined)return fixed
 if(x>=-136&&x<=280&&z>-.013&&z<12.14)return height(x,6)+apron(x,z)
 if(z>=48&&z<=132&&Math.abs(x+164)<3.5)return height(x,z)
 return height(x,z)-.10
}
export function cable(a,b,sag,r=.016,c=0x292931){
 let p=a;for(let i=1;i<=16;i++){let t=i/16,q=[mix(a[0],b[0],t),mix(a[1],b[1],t)-4*sag*t*(1-t),mix(a[2],b[2],t)];line(p,q,r,c);p=q}
}
// Lower grid samples touching the foundations. The sloped edges of a
// two-metre terrain tile must stay beneath the flat finished floor.
const foundations=[]
export function foundation(rect,base){foundations.push([...rect,base])}
function subgrade(x,z){
 let h=Math.min(height(x,z)-.16,(fixedFloor(x,z)??200)-.19)
 for(let [u,t,w,d,y]of foundations)if(x>=u-.098&&z>=t-.098&&x<=u+w+.098&&z<=t+d+.098)h=Math.min(h,y-.233)
 return h
}
export function ground(d){
 const positions=[],uv=[],indices=[]
 for(let z=-210;z<=186;z+=2)for(let x=-260;x<=298;x+=2){
   const i=positions.length/3;positions.push(x,subgrade(x,z),z);uv.push(x/3.672,z/3.672)
   if(z<186&&x<298&&!(x< -80&&z>=60&&z<120))indices.push(i,i+280,i+1,i+1,i+280,i+281)
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals()
 obj(g,mats.paving,0,0,0,false)

 paveSaltStreet(height)
}
export function fen(x,y,z,w,h,color,rail=false){
 B(x,y,z,w+.16,h+.17,.10,0x947767,'stone')
 B(x,y,z+.071,w,h,.08,pick([0x395260,0x2e4546,0x526067,0x3c504c]),'pane')
 for(let i=0;i<5;i++)B(x+w*(i/4-.5),y,z+.145,.048,h+.08,.058,color)
 for(let j of [-.5,.08,.33,.5])B(x,y+h*j,z+.15,w+.068,.052,.066,color)
 B(x,y-h/2-.1,z+.12,w+.38,.14,.36,0xe0cdaf,'wall')
 if(rail){
  for(let i=0;i<=18;i++)B(x+w*(i/18-.5),y-h*.32,z+.445,.025,h*.42,.026,color,'metal')
  for(let s of [-1,1])B(x+s*w*.5,y-h*.32,z+.26,.05,h*.42,.41,color,'metal')
  for(let yy of [-.52,-.44,-.16,-.11])B(x,y+h*yy,z+.445,w+.12,.04,.045,color,'metal')
  B(x,y+h*.56,z+.2,w+.44,.06,.65,0x968679,'metal',.24)
 }
}
function doorPanel(x,y,z,w,h,angle){
 const place=(dx,dy,dz,b,c,d,color,material='wood')=>B(x+dx*Math.cos(angle)+dz*Math.sin(angle),y+dy,z-dx*Math.sin(angle)+dz*Math.cos(angle),b,c,d,color,material,0,angle)
 for(let j of [-1,1])place(w*.45*j,0,0,.098,h,.10,teal)
 for(let yy of [-h*.48,-.44,.50,h*.48])place(0,yy,0,w,.084,.105,teal)
 place(0,-.85,0,w-.14,.76,.065,teal);place(0,.41,0,.04,1.62,.061,teal)
 place(0,.41,0,w-.12,1.62,.014,pale,'clear')
 place(.31,-.27,.07,.04,.31,.072,0xd8b480,'metal')
}
export const heroPhotos=[
 'references/02_time_photo_studio/Time_Photo_Studio_Interior_3.png',
 'references/03_neighborhood_hub/EP2_Reunion_at_the_New_Xialin_Noodle_House.png',
 'references/06_props_and_mechanics/EP3_Chen_Xiaos_Photo.png',
 'references/03_neighborhood_hub/EP3_Cheng_Xiaoshis_First_Shot.png',
 'references/04_episodic_crime_locations/EP41_Old_train_station.png',
 'references/04_episodic_crime_locations/EP30_Lu_Guang_returns_to_the_train_station.png',
 'references/04_episodic_crime_locations/EP25_At_the_Bridge.png',
 'references/05_characters/Cheng_Xiaoshi_S2_Character_Poster.png',
 'references/05_characters/lu_guang/Lu_Guang_Profile_S2.png',
 'references/05_characters/Qiao_Ling_S2_Character_Poster.png']
const pictureMats=[]
export function frame(x,y,z,w,h,ry=0,num=0){
 const sx=Math.sin(ry),cz=Math.cos(ry)
 B(x,y,z,w,h,.044,pick([ink,coffee,antique]),'wood',0,ry)
 B(x+.026*sx,y,z+.026*cz,w-.035,h-.035,.016,0xfffbef,'flat',0,ry)
 pictureMats[num]??=new T.MeshBasicMaterial({map:texture(encodeURI(heroPhotos[num])),color:0xded6be})
 const f=obj(new T.PlaneGeometry(w*.815,h*.8),pictureMats[num],x+.04*sx,y,z+.04*cz,false)
 f.rotation.y=ry
 return f
}
export function studio(){
 B(0,.05,-7.96,10,.38,16.06,beige,'stone')
 B(1.26,.094,.274,2.88,.19,.64,0xf3e4d6,'stone')
 B(1.26,.047,.673,3.01,.105,.31,0xe8d8c5,'stone')
 B(0,5.70,-.111,10,3.98,.227,0xffefd1,'aged')
 for(let x of [-4.88,4.88])B(x,5.70,-2.9,.23,3.98,5.8,0xffefd1,'aged')
 B(0,7.565,-2.884,10,.24,5.883,beige,'wall')
 for(let x of [-4.88,4.88]){
  B(x,2,-3.1,.24,3.6,6.2,0x31544f,'wall');solid(x,-3.1,.24,6.2)
  B(x,1.9,.02,.45,3.8,.48,beige,'aged')
  C(x+.18,3.9,.24,.068,7.73,pipe,'metal')
  for(let i=0;i<6;i++)C(x+.18,.5+1.25*i,.24,.078,.055,ink,'metal')
 }
 B(0,3.26,0,9.8,1.02,.33,beige,'aged')
 for(let [x,w] of [[-2.23,5.02],[3.41,2.5]]){
  solid(x,-.15,w,.36)
  B(x,.66,-.09,w,.84,.22,teal,'wood')
  const n=(x<0?6:3)
  for(let j=0;j<n;j++){
   let xx=x-w/2+w*(j+.5)/n
   B(xx,.665,.04,w/n-.107,.586,.055,0x3e8e7a,'wood')
   B(xx,.66,.078,w/n-.178,.495,.028,teal,'wood')
   B(xx,1.897,-.066,w/n,1.637,.022,0xfbfff8,'clear')
   let p=j%3?j%7:7+j%3
   const w1=p>=7?.346:.55,h1=p>=7?.52:.39
   frame(xx,1.337,-.25,w1,h1,0,p)
   B(xx,1.337,-.278,w1-.013,h1-.013,.016,0x946947,'honey')
   B(xx,1.34,-.292,w1-.071,h1-.078,.017,0x59635a,'flat')
   B(xx,1.196,-.377,.05,.386,.041,0x67442d,'wood',-.435)
  }
  for(let j=0;j<=n;j++)B(x-w/2+w*j/n,1.5,.031,.092,2.57,.125,teal,'wood')
  for(let yy of [.305,1.019,2.274,2.722])B(x,yy,.045,w+.16,.095,.169,teal,'wood')
  B(x,.999,-.255,w,.033,.49,0xdeac7e,'wood')
  B(x,1.066,.128,w+.08,.09,.22,0x58a38c,'wood')
 }
 doorPanel(.37,1.5,.5,.94,2.5,1.535)
 doorPanel(2.21,1.5,.5,.94,2.5,-1.535)
 for(let x of [.37,2.21])solid(x,.53,.1,.99)
 B(1.28,2.755,.022,1.955,.13,.17,teal,'wood')
 B(0,3.22,.242,5.83,1.10,.19,coffee,'wood')
 label(0,3.21,.345,5.64,.965,'余 光 照 相 馆','#433630','#f1dfb9',0,'Y U G U A N G    P H O T O    S T U D I O')
 for(let i=0;i<108;i++)B((i-53.5)*.089,2.862+(i%2?.014:0),.77,.091,.045,1.396,i%2?0x887767:0x97877d,'metal',.201)
 B(0,2.716,1.47,9.64,.088,.08,0x736353,'metal')
 for(let x of [-4.28,-2.2,.35,2.25,4.23])line([x,2.19,.042],[x,2.775,1.363],.023,ink,'metal')
 for(let [h,r] of [[3.84,.13],[4.045,.07],[7.106,.17],[7.258,.14]])B(0,h,.066,10.06,r,.32,0xc29874,'wall')
 for(let [x,ww] of [[-2.19,3.005],[2.19,2.31]])fen(x,5.54,.046,ww,2.15,0x6f936e,true)
 B(0,7.102,.76,10.459,.134,.194,0x6f5345,'wood')
 B(0,7.996,-1.817,10.448,.258,5.46,0xa79072,'iron',.349)
 for(let j=-34;j<=34;j++)C(j*.151,8.106,-1.817,.055,5.48,pick([0xa48466,0x987b65,0x9f886a]),'aged',pi/2+.349)
 B(0,3.773,-2.87,9.77,.22,5.84,beige,'wall')
 B(0,.232,-15.91,10,.514,.19,0xc5d2c9,'brick');solid(0,-15.91,10,.22)
 // Enamel exterior face and steel bars behind the frosted portrait glass.
 B(0,2.571,-15.968,9.817,4.283,.026,0x537875,'pane')
 for(let n=-5;n<=5;n++)B(n*.96,2.574,-16,.058,4.297,.088,ink,'metal')
 for(let h of [.527,1.437,3.662,4.589])B(0,h,-16.01,9.842,.083,.073,teal,'metal')
 for(let s of [-1,1]){
  B(s*4.89,2.452,-10.88,.18,4.589,10,0x9aa8a4,'brick')
  solid(s*4.89,-10.88,.19,10)
  for(let z=-15;z<-5;z++)B(s*4.84,2.5,z,.1,4.5,.059,ink)
  for(let t of [.3,1.4,3.6,4.59])B(s*4.84,t,-10.84,.1,.06,10,ink)
 }
 B(-1.036,4.71,-10.88,7.928,.06,10,pale,'clear')
 B(3.972,4.71,-13.492,2.094,.06,4.973,pale,'clear')
 for(let i=3;i<=5;i++)B(i,4.656,-13.489,.065,.15,4.947,ink,'metal')
 for(let z=-15;z<=-11;z++)B(3.968,4.645,z,2.041,.156,.064,ink,'metal')
 for(let k=-5;k<=3;k++)B(k,4.65,-10.88,.065,.15,10,ink,'metal')
 for(let i=-4;i<=4;i++)B(-1.046,4.65,-10.88+i,7.91,.15,.067,ink,'metal')
 B(-2.42,.74,-2.58,3.78,1,.73,0x86492c,'wood');solid(-2.42,-2.58,3.78,.76,.24,1.31)
 B(-2.42,1.261,-2.58,3.94,.072,.82,0xf0e8c5,'stone')
 B(-2.42,1.302,-2.58,3.918,.024,.806,0xd9ddc1,'stone')
 model('Camera_01',-1.834,1.315,-2.55,.144,.48);model('desk_lamp_arm_01',-3.72,1.315,-2.58,.669)
 model('potted_plant_01',-4.4,.01,.74,1.37)
 model('potted_plant_04',3.46,.01,.696,.825)
 model('potted_plant_02',-3.66,.01,.534,.718)
 model('painted_wooden_stool',2.75,.01,.825,.484)
 for(let i of [-3.42,-.89,3.466]){
  C(i,2.995,-.844,.016,1.279,coffee)
  C(i,2.386,-.844,.204,.104,ink,'metal');S(i,2.315,-.844,.231,.118,.231,0xffdd8a,'glow')
 }
 light(-2.03,2.871,-2.658,0xffcc8f,6.82,5.4);light(-1.379,3.576,-13.641,0xfff6d6,18.3,7.9)
 flush('Studio')
}
