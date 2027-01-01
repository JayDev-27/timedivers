// Furnishings from the waiting-room and hall studies. All furniture sits on
// the .256 m finish plane. The walk to the negative store stays open.
import {T,instance as I,B,C,S,line,v,solid,material,light,obj,label,pi,clamp} from './engine.js'
import {seat} from './addresses.js'
import {frame,ink,green,coffee} from './quarter.js'
import {paper,disk,hoop,iron,steel,porcelain} from './props.js'
import {softShade} from './actor.js'
import {animateNear,fieldStop} from './fieldwork.js'
const brass=0xb18943,walnut=0x553529,lip=0xf2e8d7,sage=0x628683
material('enamel',{roughness:.219,metalness:.061})
const pad=(...args)=>I('cushion',...args)
const bar=(...args)=>I('round',...args)

export function visitors(){
 const x=4.166,z=-2.759
 for(let i of [-1,1]){
  for(let j of [-1,1]){
   C(x+.323*i,.376,z+j*.979,.045,.243,walnut,'wood')
   C(x+.323*i,.304,z+j*.979,.046,.081,brass,'metal')
  }
  const a=z+1.04*i
  pad(x,.754,a,.856,.462,.145,0x9a7253,'chestnut')
  bar(x,.971,a,.912,.057,.155,walnut,'honey')
  pad(x-.058,.641,z+i*.475,.746,.171,.936,0xc59863,'chestnut')
  pad(x+.294,.971,z+i*.475,.215,.667,.946,0xaa815f,'chestnut',0,0,-.143)
  for(let n=0;n<3;n++)S(x+.193,1.014,z+i*(.167+n*.311),.031,.039,.042,0x553931,'chestnut')
 }
 bar(x,.49,z,.873,.167,2.229,walnut,'honey')
 bar(x+.409,.942,z,.09,.807,2.158,walnut,'honey',0,0,-.117)
 bar(x-.435,.483,z,.014,.016,2.162,brass,'metal')
 pad(x+.081,.895,z-.683,.22,.476,.429,0x2f6467,'twill',.242,.295,-.324)
 pad(x+.037,.923,z+.714,.209,.423,.423,0xcbab7d,'twill',-.156,-.251,-.457)
 for(let i=-2;i<=2;i++)pad(x-.053,.908,z+.735+i*.062,.008,.414,.014,i%2?0xc3b29a:0x394043,'twill',-.156,-.251,-.457)
 seat(x-.068,.256,z,-pi/2,1.767,.466)
 solid(x,z,.871,2.206,.256,1.244);softShade(x,.264,z,1.852,3.388,.592)
 const u=3.037,t=z+.087
 for(let s of [-1,1]){
  line([u-.193,.27,t+.555*s],[u+.207,.657,t+.555*s],.015,brass,'metal')
  line([u+.193,.27,t+.555*s],[u-.207,.657,t+.555*s],.015,brass,'metal')
  B(u,.277,t+.555*s,.438,.028,.045,iron,'metal')
 }
 bar(u,.646,t,.518,.041,1.359,0xb99d75,'honey')
 bar(u,.673,t,.538,.032,1.394,lip,'enamel')
 for(let i=0;i<3;i++){bar(u,.699+i*.018,z+.381,.282,.014,.326,[0x32596b,0xd2ad7b,0xb46041][i],'twill',0,.108*i);paper(u,.706+i*.018,z+.381,.108*i)}
 disk(u,.693,t-.378,.107,.014,porcelain)
 I('bowl',u,.748,t-.378,.136,.098,.136,0x567b70,'glass')
 disk(u,.796,t-.378,.059,.005,0x97412e,'glass')
 hoop(u,.752,t-.439,.03,sage,0,pi/2)
 solid(u,t,.519,1.383,.256,.688);softShade(u,.266,t,.994,2.172,.329)
}
export function galleryCorner(){
 // Four different echelons of portrait and landscape frames. Keep the two
 // faces registered at the corner, including their trim and cast shadows.
 const front=[
  [.314,.832,.443,.381,5],[.801,.964,.338,.572,8],[1.316,.831,.478,.408,3],[1.885,.982,.449,.49,6],
  [.333,1.526,.475,.693,7],[.851,1.622,.379,.486,4],[1.369,1.413,.412,.491,0],[1.885,1.509,.463,.375,1],
  [.32,2.221,.472,.482,3],[.833,2.467,.38,.912,9],[1.326,2.043,.421,.491,5],[1.865,2.182,.407,.545,2],
  [.319,2.828,.391,.511,4],[1.355,2.721,.472,.511,0],[1.884,2.838,.384,.481,7]]
 const passage=[
  [.462,.876,.647,.397,0],[1.114,1.099,.418,.704,9],[1.731,.86,.541,.386,6],[2.331,1.036,.429,.538,5],[2.928,.925,.496,.406,3],
  [.328,1.496,.39,.578,2],[.739,1.879,.279,.448,6],[1.543,1.752,.988,.554,4],[2.386,1.607,.491,.388,1],[2.989,1.565,.424,.63,7],
  [.37,2.301,.466,.53,5],[.988,2.508,.507,.559,0],[1.659,2.438,.525,.523,3],[2.336,2.314,.529,.781,9],[2.94,2.363,.394,.574,2],
  [.419,2.936,.489,.435,1],[1.546,3.011,.462,.355,6],[2.295,2.983,.543,.326,4]]
 for(let side of [0,1])for(let [u,h,w,b,k]of side?passage:front){
   const x=side?-.375:-.412-u,z=side?-5.62-u:-5.585,a=side?pi/2:0
   frame(x,h,z,w,b,a,k)
   for(let d of [-1,1]){
    B(x+side*.026,h+d*(b-.017)/2,z+(1-side)*.026,w,.015,.022,walnut,'wood',0,a)
    B(x+(1-side)*d*(w-.019)/2+side*.026,h,z-side*d*(w-.019)/2+(1-side)*.026,.018,b,.022,walnut,'wood',0,a)
   }
 }
 B(-.387,.369,-7.421,.07,.227,3.542,0x2e534d,'wood')
 B(-.353,.492,-7.421,.04,.027,3.56,0x687d60,'wood')
 B(-.396,1.933,-5.595,.037,3.412,.047,0x7e775b,'metal')
}

// A small enamel wash station with a timed push tap, suspended mirror,
// tiled dado, louvred door panels and linen rails.
export function washroom(){
 const x=-1.998,z=-10.589,white=0xe5ebe2
 B(-2.678,.275,-10.034,4.173,.028,1.944,0x899d98,'squares')
 for(let j=0;j<2;j++){
  const t=j?-9.09:-10.944
  B(-2.662,2.475,t,4.222,2.08,.048,0xa9c4b7,'aged')
  for(let i=0;i<18;i++)for(let h=0;h<5;h++){
   B(-.691-i*.232,.409+h*.231,t,.227,.226,.061,[0xaec8bd,0xbaccc5,0xb8d1c9][(i*(h+1)+j)%3],'enamel')
  }
  B(-2.645,1.462,t,4.22,.058,.068,0x41635c,'metal')
 }
 B(-4.738,1.922,-10.014,.068,3.208,1.924,0xb3c9c3,'aged')
 for(let i=0;i<4;i++)B(-3.623+i*.313,2.572,-10.926,.286,.581,.026,0xb6d9c4,'pane')
 for(let h of [2.248,2.901])B(-3.157,h,-10.914,1.294,.06,.064,0x52645e,'wood')
 for(let i=0;i<5;i++)B(-3.78+i*.313,2.563,-10.914,.035,.617,.053,0x52645e,'wood')
 for(let i=0;i<7;i++)B(-3.156,2.309+i*.087,-10.844,1.249,.02,.147,sage,'metal',.236)
 bar(x,.713,z-.037,1.132,.751,.569,0x9d8156,'honey')
 solid(x,z,1.152,.614,.266,1.197)
 for(let side of [-1,1]){
   bar(x+.272*side,.728,z+.248,.518,.677,.032,0xb89a74,'honey')
   C(x+.067*side,.894,z+.281,.023,.037,brass,'metal',pi/2)
 }
 bar(x,1.071,z,1.217,.093,.676,0xdecfae,'stone')
 for(let [w,h,d,y,col,mat] of [[.72,.112,.423,1.137,white,'enamel'],[.693,.03,.391,1.185,white,'flat'],[.64,.025,.34,1.196,0x9dbeb6,'glass']])I('disc',x,y,z+.047,w,h,d,col,mat)
 let ring=obj(new T.TorusGeometry(.335,.018,6,42),new T.MeshStandardMaterial({color:white}),x,1.203,z+.047)
 ring.rotation.x=pi/2;ring.scale.y=.557;ring.userData.detail=[x,z,9]
 disk(x,1.216,z+.04,.038,.006,steel,'metal');disk(x,1.221,z+.04,.023,.006,iron,'metal')
 for(let side of [-1,1]){
  disk(x+.213*side,1.151,z-.216,.033,.098,steel,'metal')
  disk(x+.213*side,1.204,z-.216,.034,.009,side===1?0x4c8aad:0xc86654)
  B(x+.272*side,1.195,z-.217,.116,.017,.032,steel,'metal')
 }
 disk(x,1.242,z-.173,.024,.287,steel,'metal')
 const curve=new T.CubicBezierCurve3(v(x,1.378,z-.173),v(x,1.556,z-.173),v(x,1.556,z+.041),v(x,1.402,z+.041))
 const neck=obj(new T.TubeGeometry(curve,16,.018,8,false),new T.MeshStandardMaterial({color:0xdccabe,roughness:.241,metalness:.407}),0,0,0)
 neck.userData.detail=[x,z,17]
 disk(x,1.407,z+.043,.024,.035,iron,'metal')
 for(let [y,h,r,c]of [[1.171,.102,.041,0x687f6e],[1.238,.062,.018,brass],[1.268,.013,.023,white]])disk(x-.484,y,z-.081,r,h,c,'metal')
 // Silvered panel with narrow chamfered edges and a ceramic lip.
 bar(x,2.04,z-.316,1.013,1.019,.078,0x785d38,'honey')
 B(x,2.046,z-.263,.933,.935,.031,0x809a9f,'pane')
 for(let j of [-1,1])B(x+j*.481,2.045,z-.25,.015,.97,.027,brass,'metal')
 B(x,1.499,z-.274,1.134,.032,.206,lip,'enamel')
 B(x,2.638,z-.279,.818,.083,.144,iron,'metal')
 B(x,2.63,z-.201,.765,.059,.03,0xffe4b8,'glow')
 light(x,2.542,z+.151,0xffe8bc,2.91,1.826)
 for(let i=0;i<2;i++){
  let u=-1.743-i*1.064
  B(u,1.629,-9.213,.77,.033,.041,brass,'metal')
  for(let s of [-1,1])B(u+.375*s,1.629,-9.15,.022,.041,.132,brass,'metal')
  for(let k=0;k<17;k++){
   let a=u-.248+k*.031
   B(a,1.31,-9.231+.014*Math.cos(k*1.68),.035,.684+.021*Math.cos(k*.981),.051,i?0xb7a686:0x537d76,'twill')
   B(a,1.029,-9.257+.014*Math.cos(k*1.68),.035,.024,.019,lip,'twill')
  }
 }
 // Low cistern, fluted pedestal and covered oval bowl.
 const t=-9.736
 bar(-4.562,.922,t,.244,.669,.446,white,'enamel')
 bar(-4.562,1.272,t,.257,.044,.467,white,'enamel')
 disk(-4.566,1.304,t,.038,.025,steel,'metal')
 I('cone',-4.253,.467,t,.375,.361,.303,white,'enamel')
 S(-4.182,.612,t,.618,.286,.441,white,'enamel')
 I('disc',-4.149,.739,t,.599,.047,.436,0x87a2a2,'flat')
 I('disc',-4.144,.772,t,.599,.034,.441,white,'enamel')
 solid(-4.321,t,.789,.469,.265,1.029)
 B(-4.427,1.122,-9.206,.054,.053,.245,brass,'metal')
 C(-4.405,1.122,-9.322,.071,.143,white,'twill',0,0,pi/2)
 for(let j=0;j<7;j++)B(-3.379,.296,z+.241+j*.019,.133,.012,.008,iron,'metal')
 // Folded pocket door on a brass track.
 for(let i=0;i<3;i++){
  const k=-10.433-i*.144
  B(-.627,1.41,k,.058,2.323,.213,0x476557,'wood',0,i%2?.648:-.648)
  for(let h of [1.018,1.984])B(-.586,h,k,.023,.739,.145,0x94afa0,'wood',0,i%2?.648:-.648)
 }
 disk(-.624,1.273,-10.33,.027,.244,brass,'metal')
 const water=obj(new T.CylinderGeometry(.008,.013,.177,9),new T.MeshStandardMaterial({color:0xd2ffff,transparent:true,opacity:.692,roughness:.09}),x,1.304,z+.042,false)
 const ripples=Array.from({length:3},()=>obj(new T.TorusGeometry(.09,.002,4,26),new T.MeshBasicMaterial({color:0xdfeeee,transparent:true}),x,1.218,z+.042,false))
 for(let a of [water,...ripples])a.visible=false
 let seconds=0
 const tap=fieldStop(x,1.386,z,'Run the tap',({sound})=>{
   if(seconds>0){seconds=0;sound('cup')}
   else {seconds=6.8;sound('water')}
   tap.verb=seconds?'Turn off the tap':'Run the tap'
 },1.62)
 animateNear(x,z,16,(t,dt)=>{
  const running=seconds>0
  water.visible=running;for(let a of ripples)a.visible=running
  if(running){
   water.scale.x=1+.177*Math.sin(t*24);water.scale.z=1+.123*Math.cos(t*27)
   for(let i=0;i<3;i++){
    const a=ripples[i],k=(t*1.54+i/3)%1
    a.rotation.x=-pi/2;a.scale.set(k*1.89,k,1);a.material.opacity=.71*(1-k)
   }
   seconds-=dt
   if(seconds<=0)tap.verb='Run the tap'
  }
 })
}
