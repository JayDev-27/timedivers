import {T,group,pi,cos,sin,abs,pow,clamp,scene,imprint,part,coat,cyl,pin,pad,card,folder,wire,flat,north,egg,brass,ruby,nickel,blue,lead,teal,night,straw,ink,rust,milk,buff,sage,brown} from './kit.js'
const orange=0xe57420
function house({path,rect},x,y,w){
 path([[x-.68*w,y+.11*w],[x+.02*w,y-.49*w],[x+.674*w,y+.06*w]],.008,ink)
 path([[x-.43*w,y-.074*w],[x-.43*w,y+.451*w],[x+.41*w,y+.441*w],[x+.39*w,y-.117*w]],.008,ink)
 rect(x-.11*w,y+.131*w,.195*w,.321*w,ink,0,.005)
}
function basketball(d,x,y,r){
 const {circle,path,height,width}=d
 circle(x,y,r,'#eb813b')
 circle(x,y,r,ink,.007)
 for(let i of [-1,1]){
  path(Array.from({length:21},(_,j)=>{
   const t=j/10-1
   return [x+i*r*(.39+.556*t*t),y+t*r*.775*width/height]
  }),.008)
 }
 path([[x,y-r*width/height],[x,y+r*width/height]],.007)
 path([[x-r,y],[x+r,y]],.007)
}
function peg(root,x,y,z,angle=0){
 const o=group(root,x,y,z,[0,0,angle])
 part(o,'Clothespin',g=>{
   for(let j of [-1,1]){
     g.box(0,0,j*.014,.041,.184,.025,orange,[j*.036])
     for(let i=0;i<5;i++)g.box(0,.039+i*.011,j*.027,.039,.0017,.002,0xf59d36)
   }
   for(let k=-3;k<=3;k++)g.hoop(k*.004,.016,0,.014,.0025,lead,[0,pi/2,0],18)
   for(let j of [-1,1])wire(g,[[j*.012,.016,0],[j*.024,.022,j*.01],[j*.025,.031,j*.029],[-j*.018,.033,j*.031]],.002,lead)
 })
 return o
}
function roll(d){
 const {text,rect,path,stamp,rules}=d
 rect(.034,.036,.93,.927,ink,0,.004)
 rect(.064,.07,.144,.111,sage)
 basketball(d,.136,.127,.06)
 text('BANYAN    /    COURT',.584,.102,.064,sage)
 text('D O N A T I O N S',.597,.157,.041)
 rules(.232,.849,8)
 path([[.282,.214],[.282,.84]],.0024)
 for(let i=0;i<7;i++){
   let y=.276+i*.088
   text(['502','316','021','310','518','415','055'][i],.159,y,.052)
   text(['Sun','Mei','Xu','Shi','Wei','Ye','Xia'][i],.431,y,.072,ink,'italic')
   if(i===0)house(d,.641,y,.065)
 }
 stamp('秋 季 募 捐',.699,.811,.426)
}
function copier({root,frame,action}){
 action(0,'Lift the fold','There are two edges to that sheet. Can you see what the copier missed?')
 frame(0,[44.399,1.761,-.813],[44.298,1.304,-1.203],54)
 frame(1,[45.735,1.526,-2.165],[45.65,1.288,-2.438],45)
 frame(2,[46.657,1.701,-1.933],[46.42,1.302,-2.471],41)
 const sheet=group(root,44.275,1.203,-1.163,[0,-.024])
 card(sheet,0,0,0,.309,.398,flat,buff,d=>{
   d.rules(.116,.94,8)
   d.path([[.263,.11],[.262,.94]],.005)
   d.text('502',.15,.173,.061)
   d.text('Sun',.441,.173,.082,ink,'italic')
   house(d,.634,.178,.096)
   d.text('316',.152,.297,.064);d.text('Mei',.467,.298,.073,ink,'italic')
   d.stamp('蓝  队',.746,.745,.301)
   d.rect(.04,.076,.92,.882,'#64513b',0,.004)
 })
 const fold=group(sheet,0,.004,-.189)
 // Two-sided hinge. Its underside has the near-white reflected toner.
 card(fold,0,0,-.067,.309,.134,flat,buff,d=>{
   d.rect(.041,.064,.918,.93,sage,0,.007)
   d.rect(.071,.413,.892,.051,ink)
   d.text('秋 季    ·    捐 赠 名 册',.498,.238,.063)
   d.text('BANYAN     /     09',.5,.731,.077,sage)
 })
 card(fold,0,-.001,-.067,.309,.134,[pi/2,0,0],'#dfcfab',d=>{d.rules(.15,.916,4,ink+'28')})
 const tab=group(root,45.651,1.293,-2.469,[0,.218])
 card(tab,0,.002,.017,.163,.184,flat,milk,d=>{
   d.rect(.021,.024,.961,.949,rust,.023,.004)
   d.text('18:04',.245,.294,.115,rust)
   d.text('4 min',.806,.294,.096)
   d.text('Sun',.34,.693,.216,ink,'italic');house(d,.773,.658,.197)
   d.bars(.173,.867,.631,.061)
 })
 const print=group(root,46.42,1.086,-2.446,[0,-.103])
 part(print,'Countertop scanner',g=>{
  g.round(0,.034,0,.476,.061,.358,lead)
  g.round(0,.197,-.067,.417,.302,.054,0x374f59,[-.38])
  g.box(0,.089,.041,.378,.054,.069,0x282329)
 })
 card(print,0,.215,-.03,.394,.267,[-.38],buff,d=>{
  d.rect(0,0,1,.146,ink)
  d.text('LAST SCAN    /    0001',.5,.078,.049,milk)
  d.rect(.625,.147,.372,.846,'#6d818a')
  basketball(d,.038,.354,.147)
  d.rules(.628,.881,4,ink+'55',.054,.58)
  d.text('Sun',.379,.48,.128,ink,'italic')
  house(d,.536,.463,.091)
  d.text('04:00',.81,.495,.11,milk)
  d.text('COURT',.801,.715,.058,buff)
 })
 return {tick([a]){fold.rotation.x=pi-.026-a*2.237}}
}
function court({root,frame,action}){
 action(2,'Lift the peg','See the corner trapped behind the clip? I can just make out a date.')
 frame(0,[103.188,5.281,-101.071],[103.281,5.113,-101.795],57)
 frame(1,[96.39,5.332,-97.879],[95.061,6.167,-102.064],26)
 frame(2,[104.307,5.268,-101.245],[104.189,5.126,-101.784],45)
 card(root,103.279,5.087,-101.805,.428,.559,[0,0,-.056],milk,roll)
 card(root,104.139,5.093,-101.792,.377,.281,[0,0,.033],buff,d=>{
   d.text('天 台  /  预 约',.5,.121,.071)
   d.text('ROOF   ·   18:42',.5,.411,.093,sage)
   d.text('WEI',.744,.672,.112,ink,'italic')
   d.stamp('02  MIN',.294,.698,.373)
   d.rules(.261,.835,2)
 })
 part(root,'Notice pins',g=>{
    pin(g,103.281,5.346,-101.799,.014,ruby)
    pin(g,104.14,5.204,-101.783,.013)
 })
 const clip=peg(root,104.225,5.177,-101.748,.104)
 return {tick([,,a]){clip.position.x=104.225+a*.142;clip.rotation.z=.104-.42*a;clip.position.y=5.177+.098*a}}
}
function roof({root,frame,action}){
 action(1,'Hold the sheet','If the wind catches this, nobody at the door will see the table.','rise',.858)
 action(2,'Lift the corner','There’s a paler sheet just underneath. Check the page number.','page')
 frame(0,[146.645,24.882,-109.089],[146.75,24.32,-109.575],42)
 frame(1,[136.826,25.44,-106.265],[137.996,25.224,-108.157],47)
 frame(2,[147.404,24.893,-109.047],[147.317,24.345,-109.535],41)
 for(let i=0;i<2;i++)folder(root,146.742+.599*i,24.333,-109.551,.334,.427,.104-.174*i,milk,d=>{
    d.rect(.057,.041,.892,.911,ink,.013,.005)
    d.text('九 号 楼     ·    维 修',.501,.105,.061)
    d.text('ROOF   REPAIR',.5,.194,.088,sage)
    d.rules(.275,.686,7)
    d.text((i+1)+' / 2',.726,.844,.119)
    if(!i)d.stamp('RESIDENT',.304,.802,.389,-.311)
 })
 const leaf=group(root,147.167,24.345,-109.55,[0,-.067])
 const slip=card(leaf,.174,0,0,.348,.428,flat,'#e7ceb0',d=>{
   d.text('搬  迁    /    CONSENT',.501,.16,.081,brown)
   d.rules(.293,.883,9)
   d.text('Sun',.255,.345,.085,ink,'italic')
   d.stamp('09',.726,.686,.32)
 })
 const clip=peg(root,146.975,24.328,-109.723,.03);clip.rotation.x=pi/2
 const cloth=coat(root,'Wind in the sheets',new T.PlaneGeometry(1.353,1.41,36,32),0xf9f4e5,{side:T.DoubleSide,roughness:1})
 cloth.position.set(138.826,25.093,-108.006)
 const p=cloth.geometry.attributes.position,orig=p.clone()
 for(let s of [-1,1])peg(root,138.816+s*.548,25.703,-108.054,s*.117)
 return {tick([,b,c],t){
   leaf.rotation.z=.021+c*2.125
   for(let i=0;i<p.count;i++){
     const x=orig.getX(i),y=orig.getY(i),v=(.705-y)/1.41
     const wave=.243*sin(5*t+3*x-8*v)+.12*cos(x*11-2*v+t*3.236)
     p.setXYZ(i,x+b*v*.51+.028*sin(y*6+t*3)*v,y+v*v*(.146+.74*b+.128*wave),v*wave+.71*b*v)
   }
   p.needsUpdate=true;cloth.geometry.computeVertexNormals()
 }}
}
export const sky={'02A':copier,'02B':court,'02C':roof}
