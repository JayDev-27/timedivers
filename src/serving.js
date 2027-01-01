// Real 3D items, kept under the scene lights while held up to the eye.
import {fabricate} from './fabricate.js'
import {T,scene,v,pi} from './engine.js'
const china=0xffefcc,chrome=0xb9c5c7,black=0x262b30,bean=0x7b3925
const ball=(g,x,y,z,a,c)=>g.orb(x,y,z,a,a,a,c)
function can(g,c,k){
 g.rod([0,-.067,0],[0,.065,0],.038,c,true)
 for(let s of [-1,1]){
   g.rod([0,.064*s,0],[0,.071*s,0],.034,chrome,true)
   g.hoop(0,s*.071,0,.034,.0019,0xe5eae8,[pi/2,0,0],30)
   g.hoop(0,s*.06,0,.037,.0012,china,[pi/2,0,0],30)
 }
 g.hoop(0,.072,-.005,.007,.0024,0x777b80,[pi/2,0,0],16)
 g.orb(0,.071,.014,.009,.002,.012,black)
 for(let j=0;j<3;j++)g.hoop(0,-.048+j*.003,0,.0379,.0007,china,[pi/2,0,0],28)
 g.orb(0,0,.036,.023,.028,.003,0xffe7aa)
 for(let s of [-1,1])g.orb(s*.006,.001,.039,.0065,.013,.002,c,[0,0,-s*.67])
 g.orb(.001,-.011,.04,.003,.007,.001,c)
 for(let j=0;j<13;j++){
   let a=j*2.4,b=j*.006
   g.orb(.038*Math.sin(a),b-.033,.038*Math.cos(a),.002,.002,.002,0xb4d4db)
 }
}
function cup(g,c,k,ice=false){
 const r=ice?.045:.056,h=ice?.137:.075
 let bottom=-h*.5,top=-bottom
 g.rod([0,bottom,0],[0,top,0],r,china,true)
 g.rod([0,bottom,0],[0,top-.028,0],r+.001,c,true)
 g.hoop(0,top,0,r,.003,china,[pi/2,0,0])
 if(!ice){
  g.rod([0,top,0],[0,top+.001,0],r-.003,[0xb3652d,0xd79229,0x7e5426][k],true)
  g.hoop(r+.014,.002,0,.021,.005,c)
  for(let i=0;i<4;i++)g.orb((i-1.33)*.013,top+.001,-.021+i*.004,.004,.002,.003,china)
  g.hoop(0,top-.009,0,r+.0005,.001,c,[pi/2,0,0])
 }else{
  g.rod([0,top,0],[0,top+.008,0],r+.004,c,true)
  g.rod([-.024,top+.001,.005],[-.034,top+.093,.005],.005,0xf4b662,true)
 }
 for(let j=0;j<6;j++){
  let a=j*pi/3
  g.orb(.011*Math.cos(a),-.01+.011*Math.sin(a),r+.001,.008,.008,.002,0xf1d9a9)
 }
}
function plate(g,c,k,shop){
 const metal=0x493532
 g.rod([0,-.011,0],[0,.002,0],.111,china,true)
 g.hoop(0,.001,0,.113,.006,c,[pi/2,0,0])
 g.hoop(0,.004,0,.104,.002,0x4c655b,[pi/2,0,0])
 if(shop==='noodles'){
  g.rod([0,.011,0],[0,.099,0],.089,c,true)
  g.hoop(0,.098,0,.088,.006,china,[pi/2,0,0])
  g.rod([0,.099,0],[0,.1,0],.085,bean,true)
  for(let i=0;i<12;i++){
   let a=i*2.4
   g.hoop(.041*Math.cos(a),.104,.042*Math.sin(a),.021+i*.001,.003,0xeac577,[pi/2,0,Math.cos(a)*.32],18)
   ball(g,.027*Math.cos(a),.109,.031*Math.sin(a),.005,0x669545)
  }
  g.orb(-.033,.111,.034,.033,.012,.031,china)
  g.orb(-.033,.122,.034,.015,.005,.015,0xf2b133)
  for(let j of [-1,1])g.rod([.053,.09,j*.011],[.103+j*.011,.224,.059+j*.018],.0028,metal,true)
 }else if(shop==='bread'){
  g.orb(0,.039,0,.08,.04,.056,0xb97334)
  for(let j=-1;j<=1;j++)g.orb(j*.031,.074-j*j*.003,0,.006,.006,.027,0xffdea3,[0,.511,0])
 }else{
  for(let j=-1;j<2;j++){
   let x=.051*j,z=Math.abs(j)*.064-.038
   g.orb(x,.037,z,.041,.036,.041,[0xffebc7,0xf2ce86,0xe3bd8a][k])
   for(let j=0;j<8;j++){
    let a=pi*j/4
    g.orb(x+.01*Math.cos(a),.068,z+.01*Math.sin(a),.005,.007,.005,0xfce4b2)
   }
  }
 }
}
function pearls(g,c,k){
 const body=new T.CylinderGeometry(.047,.036,.154,40)
 g.append(body,0,0,0,1,1,1,c)
 body.dispose()
 const syrup=[0x8c411d,0x546739,0x974974][k]
 for(let i=0;i<22;i++){
  let a=i*2.4,h=.015+.044*(.5+.5*Math.sin(i*1.73))
  const pt=y=>[(.0419+.073*y)*Math.cos(a),y,(.0419+.073*y)*Math.sin(a)]
  g.rod(pt(-.066),pt(h-.071),.0024,syrup,true)
 }
 for(let j=0;j<62;j++){
  const a=j*2.4,y=.0112*Math.floor(j/21)-.07,e=.037+.082*(y+.07)
  const x=Math.sin(a)*e,z=Math.cos(a)*e
  g.orb(x,y,z,.0054,.0052,.0054,j%3===0?0x43241b:0x251b20)
  g.orb(x*1.106,y+.0021,z*1.106,.0013,.0011,.0014,0xcfaba1)
 }
 g.hoop(0,-.077,0,.0358,.0016,china,[pi/2,0,0])
 g.rod([0,.051,0],[0,.076,0],.0468,0xf9deb8,true)
 for(let i=0;i<23;i++){
  let a=2.4*i
  g.orb(.042*Math.sin(a),.053+.004*Math.cos(i*2.77),.042*Math.cos(a),.005,.011,.005,0xffe8cb)
 }
 g.rod([0,.077,0],[0,.083,0],.049,0xf2efe2,true)
 g.hoop(0,.083,0,.048,.0018,0x265942,[pi/2,0,0])
 g.hoop(0,.083,0,.032,.0008,0x6a8654,[pi/2,0,0])
 g.rod([.024,.082,-.014],[.04,.161,-.015],.0063,0x355b38,true)
 g.rod([.038,.154,-.015],[.0401,.1616,-.015],.0045,black,true)
 // Two offset leaves printed on a cream medallion.
 g.orb(0,.009,.041,.026,.027,.0064,0xf9ede1)
 for(let s of [-1,1])g.orb(s*.006,.011+s*.002,.047,.005,.011,.0012,0x246543,[0,0,-s*.77])
 g.rod([0,-.003,.048],[.002,.01,.048],.0013,0x246543,true)
 for(let i=0;i<29;i++){
  let a=2.4*i,y=.041*Math.cos(i*1.811),r=.0412+.0714*y
  if(Math.cos(a)>.713)continue
  g.orb(Math.sin(a)*r,y,Math.cos(a)*r,.0016,.0018,.0016,china)
 }
}
const cache=new Map()
export function order(kind,k,colour){
 const key=kind+'/'+k
 if(!cache.has(key)){
  let g=fabricate()
  if(kind==='vending'||kind==='grocery')can(g,colour,k)
  else if(kind==='sprout')pearls(g,colour,k)
  else if(kind==='tea'||kind==='reed')cup(g,colour,k,kind==='reed')
  else plate(g,colour,k,kind)
  const m=g.mesh('Tasting tray • '+kind)
  m.castShadow=false;m.frustumCulled=false;cache.set(key,m)
 }
 let item=cache.get(key)
 scene.add(item);item.visible=true
 return item
}
