import {wells,kerb,middle,slopeAt} from './saltCurve.js'
import {T,scene,v,pi,mats,model,instance as I,B,C,S,line,solid,label,flush} from './engine.js'
import {disk,hoop,detail,iron,steel,rust,cream} from './props.js'
import {shrub,verge} from './understory.js'
import {stream} from './sprigs.js'
import {climbers} from './climbers.js'
import {height,cable,ink} from './quarter.js'
const r=stream(210756),pick=a=>a[Math.floor(r()*a.length)]
const dark=0x35312f,stone=0xb5a18a,bronze=0x7c5741,hide=0x472f24,red=0xb43f2d
function raincap(x,y,z,w){
 const n=Math.floor(w/.098)
 for(let i=0;i<n;i++){
  B(x+w*((i+.5)/n-.5),y+((i+1)%2)*.017,z,w/n+.004,.019,.755,pick([0x7d6652,0x968477,0x877363,0x936f56]),'iron',.253)
 }
 B(x,y-.077,z+.375,w+.022,.061,.052,bronze,'metal')
 for(let s of [-1,1])line([x+s*w*.407,y-.419,z-.248],[x+s*w*.407,y-.122,z+.314],.018,dark,'metal')
}
function studioRoof(){
 const drape=climbers('Yuguang • roof runners',0,0)
 drape.crown(4.215,7.357,.178,1.657,1.022,87,.721)
 drape.crown(3.822,8.02,-1.413,.899,1.421,48,.829)
 drape.crown(-4.314,7.513,-.22,.911,1.124,42,.713)
 for(let i=0;i<18;i++){
  const u=r(),x=2.85+u*2.166
  drape.trail(x,7.349,.55,.339+u*(1.269+2.115*r()),.887*(1-u),.011,i%8===0)
 }
 for(let j=0;j<7;j++)drape.trail(-4.837+j*.213,7.301,.643,.342+1.174*r(),-.316,.033)
 for(let i=0;i<7;i++){
  drape.trail(4.1+r()*.618,4.116,.356,.43+1.686*r(),.379,.083,i%3===0)
 }
 for(let j=0;j<6;j++){
  let x=-3.464+j*.314
  B(x,4.438,.395,.301,.232,.301,j%2?0x876441:0xb35d3c,'aged')
  B(x,4.527,.395,.321,.043,.321,stone,'aged')
  drape.trail(x,4.584,.517,r()*.517,.157,.121)
  drape.crown(x,4.55,.356,.3,.269,7,.364)
 }
 for(let j=0;j<2;j++){
  let x=j?2.19:-2.19,w=j?2.31:3.005
  raincap(x,6.763,.379,w+.436)
  // Physical cage added above the original rail. The bars stop short of the hood.
  for(let k=0;k<14;k++)B(x+w*(k/13-.5),5.834,.499,.017,1.576,.017,0x789b81,'metal')
  for(let y of [5.362,5.892,6.451])B(x,y,.499,w+.042,.022,.024,0x65816a,'metal')
 }
 // Edged gutter, leaf strainer, downpipes and paired roof purlins.
 C(0,7.013,.863,.073,10.731,0x574b45,'metal',0,0,pi/2)
 for(let i=-5;i<=5;i++)C(i,7.004,.863,.084,.041,0x92705a,'metal',0,0,pi/2)
 line([-5.38,7.02,.86],[-5.278,6.912,.817],.075,bronze,'metal')
 line([-5.278,6.912,.817],[-5.224,6.63,.233],.075,bronze,'metal')
 C(-5.224,3.371,.233,.063,6.671,0x735f53,'metal')
 for(let j=0;j<4;j++)C(-5.224,1.059+j*1.514,.233,.082,.065,iron,'metal')
 // Small articulated flood lamps. Keep the sign face and title clear.
 for(let u of [-2.731,2.716]){
  B(u,3.823,.419,.088,.068,.494,iron,'metal')
  B(u,3.756,.68,.183,.111,.222,ink,'metal',-.41)
  B(u,3.702,.631,.157,.021,.141,0xffe1b8,'glow',-.41)
 }
 // Paper notice, drain clean-out, stamped connection plates.
 label(-4.855,.916,.272,.334,.683,'冲 印','#813729','#f2e4bb',0,'24 H')
 B(-4.416,1.823,.131,.282,.487,.158,0x7a8a80,'metal')
 B(-4.416,1.843,.219,.242,.396,.032,0x9c9b86,'metal')
 for(let j=0;j<6;j++)B(-4.415,1.715+j*.021,.244,.171,.006,.01,ink)
 B(-4.416,1.951,.241,.122,.059,.018,0x364049,'pane')
 line([-4.438,2.09,.152],[-4.438,2.671,.154],.013,ink)
 cable([-4.438,2.652,.156],[-5.11,3.34,.275],.29,.009)
 for(let k of [3.958,6.903]){
  let last
  for(let d of [-12.452,-8.584,-5.076,-2.988,1.974,4.974,8.627,13.319]){
   let a=[d,k+(r()-.5)*.121,.549]
   if(last)cable(last,a,.043+r()*.149,.007+r()*.006,0x47423c)
   last=a
  }
 }
 // Soil left in the tree wells. Low herbs catch the street light.
 for(let [x,z]of wells){
  for(let j=0;j<6;j++){
   const t=j*2.399,dx=Math.cos(t)*.399,dz=Math.sin(t)*.315
   drape.crown(x+dx,.049,z+dz,.213,.19,6+j%3,.153+r()*.135)
   if(j===1||j===3)verge(x+dx*.3,.025,z+dz*.27)
  }
 }
 drape.finish()
 detail('Salt • tiles and downpipes',-1,1,68)
}
function signsOfLife(){
 const vines=climbers('Tea district • balcony plants',-27,0,99)
 for(let [x,y,z,w]of [[-11.27,7.123,.354,2.36],[-27.171,7.594,.222,5.26],[-38.827,7.743,.344,3.463],[-50.31,10.83,.347,5.21],[10.61,7.966,.512,3.723],[25.53,7.074,-.057,1.867]]){
   let n=Math.ceil(w/.87)
   for(let i=0;i<n;i++){
     let xx=x+w*((i+.5)/n-.5)
     B(xx,y+.063,z,w/n-.053,.23,.297,i%2?0x814e3a:0xa66f4c,'stone')
     B(xx,y+.181,z,w/n-.011,.062,.333,0xdbad79,'stone')
     B(xx,y-.094,z,w/n-.023,.051,.348,iron,'metal')
     vines.crown(xx,y+.139,z,w/n,.289,21,.507+r()*.089,i%3===0)
     if(i%2===0)vines.trail(xx-.229,y+.191,z+.138,.24+r()*1.323,r()*.421-.057,.056,i%4===0)
   }
 }
 vines.finish()
 // Projecting shop flags set back under the verandah.
 const flags=[[-12.55,-.087,'茶　叶','#3a5444'],[-31.73,-.451,'杂　货','#90472f'],[-44.87,.057,'茶　面','#a03623'],[-47.94,-.201,'西　点','#bd612d'],[13.176,-.104,'早　点','#9e2f1f'],[25.141,-.367,'书　店','#34504e']]
 for(let [x,z,text,bg]of flags){
   B(x,4.318,z+.615,.067,.074,1.241,iron,'metal')
   B(x,3.569,z+.779,.131,1.239,.75,0x725545,'metal')
   for(let q of [-1,1]){
    label(x+.067*q,3.57,z+.78,.723,1.191,text,'#fff3cb',bg,pi*.5*q)
    B(x,4.183,z+.779+q*.225,.042,.289,.042,iron,'metal')
   }
 }
 for(let u of [-13.153,13.815,-33.081,-56.85]){
  B(u,1.216,.244,.274,2.423,.297,stone,'aged')
  for(let yy of [.415,2.189])B(u,yy,.25,.31,.061,.353,iron,'metal')
  model('industrial_caged_sconce',u,1.742,.454,.308)
  solid(u,.244,.274,.297,-.08,2.421)
 }
 for(let [x,z,a] of [[-12.944,.594,.145],[4.53,.508,-.17],[13.722,.811,-1.024],[-33.723,.142,.09],[-55.601,.238,.18]]){
   model('planter_pot_clay',x,.011,z,.398,a)
   shrub(x,.356,z,.37,.506,.398,0x699442)
   solid(x,z,.349,.349,0,.41)
 }
 model('utility_box_01',-5.42,.021,.439,1.072,.072);solid(-5.42,.439,.487,.424,.01,1.114)
 model('power_box_01',13.977,.016,.293,.724,-.196)
 model('utility_box_02',-56.83,.08,.674,.788)
 model('fire_hydrant',-9.527,.025,2.503,.677,pi/2)
 solid(-9.527,2.503,.311,.536,0,.683)
 // The second-hand grocer's hand trolley and milk crates.
 model('industrial_storage_cart',-31.219,.025,.958,.898,.187)
 solid(-31.219,.958,.913,.683,.01,.748)
 model('plastic_crate_02',-30.326,.019,.655,.258,.2)
 model('cardboard_box_01',-30.352,.28,.638,.239,-.395)
 model('metal_trash_can',33.643,.042,.832,.689,.139)
 solid(33.643,.832,1.291,.446,0,.696)
 detail('Shop trimmings',-12,0,83)
}
function drain(x,y,z,angle){
 const ca=Math.cos(angle),sa=Math.sin(angle)
 const bar=(du,dv,h,w,d,e,c)=>B(x+ca*du+sa*dv,y+h,z-sa*du+ca*dv,w,d,e,c,'metal',0,angle)
 bar(0,0,0,.787,.011,.39,0x443d36)
 for(let k=0;k<13;k++)bar((k-6)*.055,0,.012,.028,.017,.357,0x847a64)
 for(let s of [-1,1]){
  bar(0,s*.189,.014,.778,.018,.023,0x887765)
  bar(s*.381,0,.014,.026,.018,.388,0x887765)
 }
}
function manhole(x,y,z){
 disk(x,y,z,.411,.027,0x625b54,'metal')
 disk(x,y+.012,z,.384,.017,iron,'metal')
 for(let i of [.109,.156,.27,.36])hoop(x,y+.02,z,i,0x837868,pi/2)
 for(let j=0;j<24;j++){
  const a=j*pi/12
  B(x+Math.sin(a)*.214,y+.024,z+Math.cos(a)*.214,.024,.02,.093,0x837867,'metal',0,a)
  if(j%3===0)B(x+Math.sin(a)*.315,y+.021,z+Math.cos(a)*.315,.059,.019,.032,0x231e1b,'metal',0,a)
 }
}
function drainage(){
 for(let i=-128;i<277;i+=13.713){
  for(let s of [-1,1]){
   const x=i+s*1.636
   drain(x,height(x,6)-.102,kerb(x,s)-s*.328,-Math.atan(slopeAt(x,s)))
  }
 }
 for(let i=-126;i<275;i+=23.727){
  const x=i+1.722
  manhole(x,height(x,6)-.119,middle(x)-.98+r()*2.224)
 }
 flush('Salt Street • surface ironwork',true,44)
}
export function oldtown(){studioRoof();signsOfLife();drainage()}

