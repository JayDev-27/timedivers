// Quiet step-through electric scooter. Both wheels share the die-cast rim.
// All motion is local to the frame, including the steering, levers and mirrors.
import {T,pi,scene,v,nocturne,clamp} from './engine.js'
import {fabricate} from './fabricate.js'
const tyre=0x25252a,steel=0x646667,silver=0xb5b9b6,chrome=0xd1d4d1,black=0x272b30
const leather=0x59382f,stitch=0xd8a36c,red=0xcb281c,amber=0xf09636,cream=0xf7e6bc
const axle=[0,pi/2,0]
let casting
function rim(){
 const {hoop,rod,box,orb,mesh}=fabricate()
 hoop(0,0,0,.183,.052,tyre,axle,56)
 hoop(0,0,0,.149,.021,steel,axle,48)
 for(let s of [-1,1]){
  hoop(s*.047,0,0,.179,.004,cream,axle,51)
  hoop(s*.041,0,0,.149,.008,chrome,axle,46)
  hoop(s*.057,0,0,.096,.009,black,axle)
  for(let i=0;i<28;i++){
   let a=pi*i/14
   box(s*.014,.2335*Math.cos(a),.2335*Math.sin(a),.035,.004,.013,0x17191d,[a,0,.176*s])
  }
 }
 for(let j=0;j<8;j++){
  let a=j*pi/4
  rod([.002,.041*Math.sin(a),.041*Math.cos(a)],[0,.164*Math.sin(a+.178),.164*Math.cos(a+.178)],.019,silver,true)
  orb(.071,.046*Math.sin(a),.046*Math.cos(a),.007,.008,.008,chrome)
 }
 rod([-.068,0,0],[.068,0,0],.066,steel,true)
 rod([-.086,0,0],[.086,0,0],.032,silver,true)
 return mesh('Ten-inch road wheel')
}
function body(c){
 const {rod,round,box,hoop,curve,orb,mesh,append}=fabricate()
 // The side shell is lofted over longitudinal frames, each with a rounded shoulder.
 const shape=(sections,tint)=>{
  const pt=[],tri=[],n=24
  const round=x=>Math.sign(x)*Math.abs(x)**.71
  for(let [j,[z,y,half,h]]of sections.entries()){
   for(let k=0;k<n;k++){
    const a=k*2*pi/n
    pt.push(half*round(Math.cos(a)),y+h*round(Math.sin(a)),z)
    if(j){
     let i=(j-1)*n+k,u=(j-1)*n+(k+1)%n
     tri.push(i,u,i+n,u,u+n,i+n)
    }
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pt,3));g.setIndex(tri);g.computeVertexNormals()
  append(g,0,0,0,1,1,1,tint)
  g.dispose()
 }
 shape([[-.893,.553,.018,.026],[-.806,.579,.177,.116],[-.63,.592,.242,.128],[-.494,.563,.249,.172],[-.366,.487,.255,.242],[-.214,.481,.229,.253],[-.066,.459,.153,.219],[.041,.386,.114,.18],[.117,.313,.03,.041]],c)
 shape([[-.789,.733,.01,.006],[-.764,.757,.164,.054],[-.697,.768,.221,.087],[-.577,.769,.227,.099],[-.394,.756,.214,.083],[-.201,.751,.196,.074],[-.138,.744,.171,.068],[-.067,.747,.097,.047],[-.042,.744,.007,.014]],leather)
 round(0,.218,.126,.418,.097,.727,c)
 round(0,.279,.157,.403,.042,.563,black)
 round(0,.189,-.073,.344,.045,.624,tyre)
 // Bent leg shield in front of the footboard, with a cream pinstripe.
 curve([[0,.205,.343],[0,.286,.491],[0,.451,.539],[0,.667,.549],[0,.897,.503]],.084,c)
 round(0,.587,.493,.447,.562,.152,c,[-.064,0,0])
 orb(0,.783,.523,.219,.153,.114,c)
 round(0,.638,.569,.113,.461,.043,cream,[-.066,0,0])
 for(let k=0;k<6;k++)box(0,.62+k*.034,.598-k*.002,.079,.013,.017,steel)
 round(0,.726,.408,.382,.146,.086,black)
 round(0,.81,.408,.31,.032,.094,steel)
 round(0,.735,.345,.092,.071,.053,silver)
 for(let s of [-1,1]){
  let dx=s*.176
  curve([[dx*.832,.691,-.757],[dx*1.208,.723,-.589],[dx*1.173,.695,-.393],[dx,.688,-.172],[dx*.454,.719,-.081]],.007,stitch)
  curve([[dx*.91,.534,-.827],[dx*1.341,.527,-.674],[dx*1.438,.526,-.362],[dx*1.287,.51,-.196]],.009,cream)
  curve([[dx*.879,.61,-.792],[dx*1.294,.621,-.621],[dx*1.461,.614,-.383],[dx*1.156,.597,-.206]],.013,silver)
  for(let j=0;j<3;j++)box(dx*.912*s*s,.304,.036+.107*j,.036,.016,.074,steel)
  rod([s*.103,.251,-.612],[s*.125,.712,-.486],.023,black,true)
  rod([s*.101,.22,-.633],[s*.166,.217,-.078],.044,steel,true)
  for(let i=0;i<9;i++)rod([s*.094,.332+i*.024,-.585+i*.006],[s*.119,.344+i*.024,-.585+i*.006],.028,silver,true)
  round(s*.209,.569,-.726,.084,.059,.177,amber)
  round(s*.199,.361,-.338,.088,.093,.226,0x212022)
  for(let i=0;i<5;i++)box(s*.24,.353,-.423+.036*i,.012,.063,.013,steel,[.522,0,0])
  rod([s*.189,.236,.028],[s*.194,.727,.502],.013,silver)
  curve([[s*.199,.293,.385],[s*.213,.454,.569],[s*.211,.766,.571],[s*.16,.868,.546]],.011,chrome)
  curve([[s*.214,.686,-.577],[s*.213,.795,-.716],[s*.17,.871,-.886],[0,.872,-.921]],.015,silver)
 }
 round(0,.572,-.869,.235,.096,.052,red)
 round(0,.444,-.862,.198,.123,.014,cream,[.21,0,0])
 for(let i=-3;i<=3;i++)box(i*.021,.431,-.877,.013,.04,.005,inkPlate)
 rod([0,.62,.619],[0,.62,.641],.023,red,true)
 return mesh('Roundback • lacquered step-through')
}
const inkPlate=0x294253
function fork(c){
 const {round,orb,box,rod,curve,hoop,mesh}=fabricate()
 const t=Math.PI*.5
 // A shell of short stamped sections traces the wheel without clipping the tread.
 for(let i=-9;i<=10;i++){
  let a=i*.102
  round(0,.235+.258*Math.cos(a),.123+.258*Math.sin(a),.162,.028,.038,c,[a,0,0])
 }
 for(let s of [-1,1]){
  let u=s*.099
  rod([u,.235,.123],[u,.382,.091],.027,steel,true)
  rod([u,.365,.095],[u,.651,.022],.033,silver,true)
  rod([u,.226,.124],[u,.442,.079],.021,c,true)
  rod([u,.235,.123],[u*1.32,.235,.123],.022,chrome,true)
  // Steering stem, grips, swept levers and their cables.
  curve([[0,.904,0],[s*.143,1.025,-.019],[s*.211,1.071,-.089],[s*.326,1.058,-.191]],.018,chrome)
  curve([[s*.205,1.073,-.081],[s*.269,1.074,-.073],[s*.37,1.054,-.142]],.008,steel)
  orb(s*.37,1.054,-.142,.013,.013,.013,silver)
  curve([[s*.213,1.071,-.079],[s*.158,.998,.019],[s*.184,.856,.04],[s*.119,.58,.088]],.006,black)
  rod([s*.232,1.069,-.107],[s*.354,1.057,-.212],.025,black,true)
  for(let j=0;j<8;j++){
   const a=v(s*.015,-.0015,-.013)
   const b=v(s*.232,1.069,-.107).addScaledVector(a,j)
   rod(b.toArray(),b.addScaledVector(a,.172).toArray(),.0264,j%7===0?silver:steel,true)
  }
  round(s*.221,1.07,-.098,.06,.061,.057,black)
  box(s*.218,1.085,-.129,.021,.014,.008,s>0?red:amber)
  curve([[s*.205,1.094,-.072],[s*.212,1.188,-.057],[s*.291,1.272,-.046],[s*.335,1.295,-.037]],.007,chrome)
  orb(s*.353,1.297,-.046,.086,.058,.021,c,[-.14,.312*s,-.13*s])
  orb(s*.346,1.301,-.058,.081,.054,.013,silver,[-.14,.312*s,-.13*s])
  orb(s*.342,1.303,-.064,.075,.05,.012,0x8cabb7,[-.14,.312*s,-.13*s])
  round(s*.158,1.011,.059,.067,.047,.055,amber)
 }
 rod([0,.603,.008],[0,1.053,-.015],.046,steel,true)
 orb(0,1.049,-.031,.195,.104,.122,c)
 rod([0,1.04,.011],[0,1.04,.116],.092,silver,true)
 hoop(0,1.04,.117,.083,.009,chrome)
 // Small cream dial, with raised ticks visible between the bars.
 round(0,1.082,-.119,.207,.087,.076,steel,[.612,0,0])
 const q=[-.919,0,0]
 rod([0,1.099,-.142],[0,1.122,-.16],.063,black,true)
 rod([0,1.114,-.154],[0,1.125,-.163],.056,cream,true)
 for(let j=0;j<15;j++){
  const a=-2.039+.291*j,w=.049*Math.sin(a),d=.049*Math.cos(a)
  box(w,1.128+.62*d,-.165+.791*d,.004,.004,.007,black,q)
 }
 return mesh('Steering • chrome levers and oval mirrors')
}
export const headlights={lampOrigin:{value:new T.Vector4()},lampAxis:{value:new T.Vector2()}}
export function lightsOff(){headlights.lampOrigin.value.w=0}
export function scooter(colour){
 casting??=rim()
 const root=new T.Group(),handle=fork(colour),base=body(colour)
 const front=casting.clone(),back=casting.clone()
 const head=new T.Mesh(new T.SphereGeometry(1,24,12),new T.MeshBasicMaterial({color:0xcdc29f}))
 const stop=new T.Mesh(new T.SphereGeometry(1,20,8),new T.MeshBasicMaterial({color:0x9e1914}))
 const needle=new T.Mesh(new T.BoxGeometry(.003,.003,.047),new T.MeshBasicMaterial({color:0xb23621}))
 needle.geometry.translate(0,0,.021)
 needle.position.set(0,1.13,-.168)
 head.scale.set(.081,.081,.027);head.position.set(0,1.04,.119)
 stop.scale.set(.104,.035,.017);stop.position.set(0,.57,-.896)
 root.name='Electric scooter'
 root.add(base,handle,back,stop);handle.add(front,head,needle);scene.add(root)
 handle.position.z=.494;front.position.set(0,.235,.123);back.position.set(0,.235,-.61)
 const pedals=[{position:v(-.135,.312,.208)},{position:v(.135,.312,.208)}]
 function pose(turn,spin,crank,brake=false,speed=null){
  handle.rotation.y=turn
  front.rotation.x=back.rotation.x=spin
  const awake=speed!==null,n=awake?nocturne.value:0
  stop.material.color.set(brake?0xff3c18:awake?0xd32013:0x9e1914).multiplyScalar(brake?5:1+n)
  head.material.color.set(awake?0xfff3ce:0xc1b99e).multiplyScalar(1+n*8)
  needle.rotation.set(-.671,-1.982+Math.abs(speed||0)*.25,0,'XYZ')
  if(awake){
   const a=root.rotation.y+turn*.675,q=root.position
   headlights.lampOrigin.value.set(q.x,q.y+1.045,q.z,n)
   headlights.lampAxis.value.set(Math.sin(a),Math.cos(a))
  }
 }
 return {motor:true,root,handle,pose,pedals}
}
