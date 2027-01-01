// A small electric city bus. The driver's side is to the left of the aisle.
// Front is +Z. The actual interior is visible from the street.
import {T,pi,scene} from './engine.js'
import {fabricate} from './fabricate.js'
import {softShade} from './actor.js'
const steel=0xbac5c3,ivory=0xf0eacc,ink=0x1d3034,navy=0x223942,
paint=0x236962,blue=0x306273,yellow=0xf4aa40,red=0xb13c2b,black=0x181e24,plum=0x5e483e
function card(str,color,bg,w,h,size=108){
 const c=document.createElement('canvas');c.width=1024;c.height=216
 const ctx=c.getContext('2d')
 ctx.fillStyle=bg;ctx.fillRect(0,0,1024,216);ctx.fillStyle=color
 ctx.font='bold '+size+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillText(str,512,101,956)
 const map=new T.CanvasTexture(c);map.anisotropy=4;map.colorSpace=T.SRGBColorSpace
 return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
}
export function routeSeven(){
 const root=new T.Group(),g=fabricate(),glass=fabricate(),lamp=fabricate()
 root.name='07 • Ridge electric';root.rotation.order='YXZ'
 const body=g.round,line=g.rod,box=g.box,doors=[]
 body(0,.612,0,2.121,.672,6.408,ivory)
 body(0,.372,0,2.057,.212,6.369,paint)
 box(0,.243,0,1.868,.199,6.036,ink)
 body(0,2.791,0,2.144,.257,6.398,ivory)
 body(0,2.993,-.689,1.525,.214,2.519,steel)
 for(let i=0;i<11;i++)box(0,3.101,-1.654+i*.194,1.103,.02,.077,ink)
 box(0,2.646,0,2.022,.072,6.121,0xe2e6d9)
 box(0,.921,.02,1.907,.087,6.064,0x495555)
 // Windows with deep reveals, a strip of sliding vents and sliding door lites.
 for(let s of [-1,1]){
  body(s*1.011,1.116,0,.122,.511,6.342,paint)
  box(s*1.077,.724,0,.022,.126,6.272,paint)
  box(s*1.079,.583,0,.019,.044,6.253,yellow)
  box(s*1.079,1.173,0,.026,.034,6.28,ivory)
  box(s*1.019,2.533,0,.114,.303,6.242,paint)
  for(let y of [1.342,2.352,2.626])box(s*1.021,y,0,.137,.053,6.344,ink)
  for(let j=0;j<6;j++){
   let z=-2.608+1.029*j
   if(s<0&&(j===5||j===1)){
     for(let a of [-1,1]){
      const door=fabricate()
      door.round(-1.114,1.473,z+a*.244,.051,2.011,.477,0x527c7a)
      door.box(-1.147,1.873,z+a*.244,.026,.942,.371,navy)
      door.box(-1.147,1.025,z+a*.244,.026,.536,.362,navy)
      door.rod([-1.183,1.31,z+a*.111],[-1.183,1.039,z+a*.111],.013,yellow)
      const panel=door.mesh('Sliding doors')
      root.add(panel);doors.push({panel,a})
     }
     box(-1.114,.348,z,.196,.054,1.088,steel)
     continue
   }
   glass.box(s*1.038,1.855,z,.015,1.068,.999,0x6a9e9f)
   box(s*1.044,2.131,z,.079,.037,1.027,ink)
   box(s*1.041,2.245,z-.051,.085,.229,.034,black)
   box(s*1.083,2.304,z-.091,.01,.028,.114,ivory)
  }
  for(let j=0;j<=6;j++){
   const z=-3.12+1.042*j
   box(s*1.01,1.868,z,.13,1.112,.092,ink)
   box(s*1.07,1.868,z,.026,1.075,.066,ivory)
   if(j<5)line([s*.939,1.633,z],[s*.939,1.633,z+1.058],.019,steel)
  }
  for(let k of [-1,1]){
   line([s*.434,2.5,k*2.364],[s*.434,1.083,k*2.364],.023,yellow)
   line([s*1.1,.344,k*1.927-.423],[s*1.1,.653,k*1.927-.423],.017,navy)
  }
  line([s*.414,2.398,-2.843],[s*.414,2.398,2.416],.025,yellow)
  for(let j=-4;j<4;j++){
   let z=.59*j
   line([s*.414,2.38,z],[s*.414,2.218,z],.015,ink)
   g.hoop(s*.414,2.158,z,.073,.011,yellow,[0,pi/2,0],13)
  }
  // Rear bench and high-backed moulded seats.
  for(let j=0;j<6;j++){
   let z=-2.573+.809*j
   if(s===-1&&j===1||j===5&&s<0)continue
   body(s*.692,1.367,z,.457,.119,.449,j===0?red:blue)
   body(s*.692,1.611,z-.229,.46,.605,.102,j===0?red:blue,[.116,0,0])
   box(s*.692,1.168,z,.087,.381,.172,ink)
   line([s*.692-.181,1.934,z-.261],[s*.692+.181,1.934,z-.261],.021,steel)
   for(let k of [-1,1])line([s*.692+.181*k,1.929,z-.261],[s*.692+.181*k,1.803,z-.239],.017,steel)
  }
  for(let j=-1;j<=1;j++)lamp.box(s*.584,2.615,1.829*j,.094,.048,1.351,0xffe6b0)
 }
 // Windshield and wipers.
 for(let k of [-1,1]){
  let front=k>0
  body(0,1.099,k*3.147,2.032,.621,.131,paint)
  box(0,2.498,k*3.114,2.058,.344,.172,ink)
  glass.box(0,1.892,k*3.142,2.011,.994,.018,0x627b87)
  for(let s of [-1,1]){
   box(s*.991,1.921,k*3.112,.106,1.321,.123,ivory)
   body(s*.775,.799,k*3.184,.445,.325,.156,ink)
   body(s*.923,.803,k*3.259,.089,.241,.035,yellow)
   for(let j of [-1,1])lamp.round(s*.71,.801+.067*j,k*3.268,.221,.097,.049,front?0xffeab9:0xe03524)
   box(s*.812,.411,k*3.216,.157,.027,.039,ivory)
   if(front){
    line([s*.672,1.338,3.252],[s*.477,1.711,3.25],.012,ink)
    line([s*.267,1.711,3.25],[s*.756,1.711,3.25],.018,ink)
    line([s*.972,2.405,2.828],[s*1.301,2.405,3.008],.023,ink)
    line([s*1.3,2.411,3.008],[s*1.316,2.088,3.063],.018,ink)
    body(s*1.308,2.105,3.068,.189,.302,.108,ink)
    body(s*1.307,2.103,3.021,.169,.27,.039,steel)
   }
  }
  for(let i=0;i<5;i++)box(0,.708+.056*i,k*3.213,.813,.022,.039,navy)
  if(!front)for(let i=0;i<8;i++)box(.529,1.039+.038*i,-3.233,.421,.02,.031,navy)
  const plate=card('闽 D  0716','#143f42','#b4dca6',.419,.116,153)
  plate.position.set(0,.547,k*3.236);plate.rotation.y=front?0:pi
  root.add(plate)
 }
 // A real driver silhouette, steering column, seats and fare box.
 body(.547,1.598,2.923,.819,.261,.464,ink)
 body(.544,1.283,2.249,.485,.561,.541,blue)
 body(.544,1.605,2.066,.484,.681,.119,blue)
 body(.551,1.719,2.241,.419,.589,.321,0x4f6e79,[.116,0,0])
 g.orb(.55,2.114,2.283,.134,.162,.145,0xe0b18d)
 g.orb(.55,2.192,2.251,.143,.107,.152,ink)
 g.round(.55,2.199,2.381,.283,.037,.238,ink)
 g.hoop(.571,1.783,2.686,.181,.017,black,[.836,0,0])
 for(let q of [-1,1]){
  line([.55+.175*q,1.865,2.233],[.55+.218*q,1.638,2.498],.061,0x4f6e79,true)
  line([.55+.218*q,1.638,2.498],[.55+.133*q,1.789,2.682],.041,0xe1b594,true)
 }
 box(-.07,1.336,2.697,.126,.736,.258,ink)
 body(-.07,1.665,2.697,.261,.336,.223,yellow)
 const signs=[card('07　 西 港   ·   榕 东 站','#ffdf9b','#202629',1.71,.267,133),card('07　鹭巢公交','#ffcd71','#202629',1.401,.267,149),card('鹭 巢 公 交　/　LUCHAO TRANSIT','#f2e0b9','#246964',2.311,.272,91)]
 signs[0].position.set(0,2.516,3.206);signs[1].position.set(0,2.516,-3.211);signs[1].rotation.y=pi
 signs[2].position.set(-1.093,.991,.482);signs[2].rotation.y=-pi/2;root.add(...signs)
 const glazing=new T.MeshStandardMaterial({transparent:true,vertexColors:true,opacity:.32,roughness:.116,depthWrite:false})
 const bulbs=new T.MeshBasicMaterial({vertexColors:true})
 const windows=glass.mesh('Tempered glazing',glazing)
 windows.renderOrder=2
 root.add(g.mesh('Coachwork'),lamp.mesh('Position lamps',bulbs),windows)
 // Four hubcaps with independent rolling angles.
 const tires=[]
 const base=fabricate()
 base.rod([-.094,0,0],[.091,0,0],.393,black,true)
 for(let s of [-1,1]){
  base.rod([s*.084,0,0],[s*.117,0,0],.25,steel,true)
  base.hoop(s*.106,0,0,.312,.077,black,[0,pi/2,0],32)
  base.rod([s*.106,0,0],[s*.126,0,0],.114,ink,true)
  for(let i=0;i<8;i++){
   let a=i*pi/4
   base.rod([s*.105,Math.sin(a)*.174,Math.cos(a)*.174],[s*.126,Math.sin(a)*.174,Math.cos(a)*.174],.032,ink,true)
  }
 }
 const wheel=base.mesh('Tire')
 for(let j of [-1,1])for(let k of [-1,1]){
   const tire=wheel.clone()
   tire.position.set(j*1.013,.387,k*1.927);root.add(tire);tires.push(tire)
 }
 const shade=softShade(0,.009,0,4.117,8.639,.84)
 delete shade.userData.detail;root.add(shade)
 root.traverse(a=>{if(a.isMesh)a.castShadow=false})
 scene.add(root)
 return {root,tires,bulbs,doors}
}

