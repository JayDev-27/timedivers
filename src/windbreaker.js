// The photographer's second outfit. This mesh has the same rest landmarks
// as the local model. Measurements below are millimetres in bind space.
// Separate tailoring panels keep a raised arm from pulling the shirt open.
import {T,pi,mix,sin,cos,abs,fade,clamp,gauss,sheet,tint,section,inkMaterial,vector} from './drawing.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {tailoredSleeve,digits} from './gestures.js'
import {legs,dress} from './costume.js'
import {portrait} from './portrait.js'

const skin=0xedbda7,hood=0xeee5d7,white=0xfbf6ee,ink=0x1f2334,silver=0xa8b1bd
const uniform={coat:0x2d3349,sleeve:0xe2e0de,rib:0x29314a,trim:0xe2b96a,pants:0x2d2e40}

function layer(geo,binding){
 const attr=geo.attributes.position
 const index=new Uint16Array(attr.count*4),weight=new Float32Array(attr.count*4)
 for(let i=0,j=0;i<attr.count;i++,j+=4){
  const [a,b=0,t=0]=binding(attr.getX(i),attr.getY(i),attr.getZ(i))
  index[j]=a;index[j+1]=b;weight[j]=1-t;weight[j+1]=t
 }
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(index,4))
 geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weight,4))
 geo.scale(.001,.001,.001)
 return geo
}
const thread=(tone,n=.071)=>(u,v)=>tint(tone,.922+n*cos(4*pi*u)+.021*sin(71*pi*u))
function body(p){
 const g=sheet()
 g.ring([[804,71,68,0,-18],[841,134,94,0,-16],[904,153,106,0,-18],[978,137,89,0,-14]],p.pants)
 g.ring([[1448,67,59,0,-20],[1493,56,54,0,-22],[1562,41,49,0,-23],[1624,46,57,0,-21],[1674,56,60,0,-18]],
  (u,v)=>tint(skin,.62+.382*sin(v*pi)+.09*cos(u*pi*2)))
 // The undershirt pools over the waistband. A cord shadows the front.
 g.ring([[895,138,91,0,-13],[912,152,104,0,-10],[935,154,106,0,-8],[948,146,105,0,-8],
  [978,151,109,0,-7],[1108,133,99,0,-11],[1268,141,99,0,-11],[1383,162,109,0,-16],
  [1452,155,97,0,-21],[1496,106,79,0,-19],[1509,59,53,0,-19]],thread(hood),42,36,([x,y,z],a,v)=>{
    const k=1.63*cos(a*16)*sin(a*2.32+y*.018)
    return [x,y,z+k,tint(hood,.96+.046*k-.266*gauss(y-1458,67)-.19*gauss(y-940,9))]
  })
 const rows=[[884,155,124,0,-11,80],[928,168,127,0,-11,77],[959,164,129,0,-11,74],
  [990,178,133,0,-11,78],[1018,172,126,0,-11,74],[1042,170,128,0,-11,78],
  [1096,158,126,0,-11,72],[1196,151,121,0,-14,68],[1283,166,126,0,-16,58],
  [1374,176,128,0,-19,56],[1439,189,121,0,-23,61],[1466,192,110,0,-23,65],
  [1491,169,91,0,-19,68],[1512,111,82,0,-17,68],[1520,85,64,0,-17,64]]
 // A surface coordinate is shared by the placket, welt pockets, snaps,
 // darts and the stitched insignia. All curve around the chest.
 function sample(s,y,u,bias=0){
  const [,rx,rz,,oz,gap]=section(rows,y)
  const a=mix(Math.asin(Math.min(.955,gap/rx)),pi,u)
  const wave=(.9*sin(14*a+y*.012)+.589*sin(23*a-y*.023))*(1.27+1.376*gauss(y-1031,99))
  const ridge=3.6*Math.sin(y*.084+4.78*a)*gauss(y-1006-27*cos(a),68)
  const r=wave+ridge+bias
  return [s*(rx+r)*sin(a),y,oz+cos(a)*(rz+r),tint(y<957?p.rib:p.coat,.965+.058*wave+.019*ridge-.15*sin(a)**4)]
 }
 for(let s of [-1,1]){
  g.patch(44,64,(u,v)=>sample(s,mix(884,1520,v),u),p.coat,s<0)
  const along=(y,u,bias=3)=>sample(s,y,u,bias).slice(0,3)
  const stitch=(a,b,d,col,n=20)=>{
   const line=Array.from({length:n+1},(_,j)=>along(mix(a[0],b[0],j/n),mix(a[1],b[1],j/n),a[2]))
   g.strand(line,d,col,n*2,6)
  }
  stitch([885,0,1],[1516,0],7.45,ink,34)
  stitch([886,.009],[1493,.009],2.063,silver,42)
  stitch([888,.057],[1490,.057],1.112,0x4c586a,46)
  stitch([884,.483],[1446,.464],2.783,ink,35)
  for(let y of [891,929,948])stitch([y,0],[y,1],y===929?5.6:2,s===1&&y===929?p.trim:silver,45)
  for(let y=915;y<1445;y+=86){
   g.oval(...along(y,.033,2.6),6.2,6.86,4.38,silver,10,8)
   g.oval(...along(y+.74,.033,5.01),3.98,4.73,2.43,s<0?ink:0xe8dfc8,10,7)
  }
  stitch([980,.129,2.3],[1090,.271],21.6,ink)
  stitch([978,.124,2.8],[1087,.266],13.4,p.sleeve)
  stitch([979,.139,8],[1089,.284],2.29,p.trim)
  // Embroidered camera iris and one brass pin.
  if(s>0){
   for(let r of [25.3,30.5]){
    const circle=[]
    for(let i=0;i<=32;i++)circle.push(along(1353+r*sin(i*pi/16),.151+.00225*r*cos(i*pi/16),4.2))
    g.strand(circle,r===30.5?1.32:3.8,r===30.5?p.trim:white,35)
   }
   for(let j=0;j<6;j++){
    const a=j*pi/3
    g.strand([along(1353+22*sin(a),.151+.049*cos(a),4.8),along(1353+11*sin(a+1.51),.151+.024*cos(a+1.51),4.8)],3.8,white,5)
   }
  }else{
   stitch([1351,.117,4],[1351,.194],10,ink)
   stitch([1351,.118,8],[1351,.193],4.781,p.trim)
  }
 }
 // Soft folded hood, four overlaid seams and a front notch.
 g.ring([[1444,93,105,0,-25],[1464,133,111,0,-27],[1502,120,114,0,-31],[1538,99,104,0,-29],
  [1546,92,101,0,-24],[1538,86,91,0,-25],[1509,68,79,0,-17],[1486,38,49,0,-17]],
  hood,76,25,([x,y,z],a,v)=>{
   const n=gauss(x,33)*fade(10,63,z),b=fade(0,1,v)
   const back=(1-cos(a))*.5,fold=2.7*cos(3*a+9*v)
   return [x,y+back*92*(b-.86)-42*n+fold,z-back*32+12*n+fold,tint(hood,.94+.037*fold-.288*b-.091*n)]
  })
 for(let s of [-1,1]){
  g.strand([[s*14,1476,83],[s*65,1491,64],[s*98,1519,-38],[s*69,1489,-142],[0,1481,-163]],3.98,white,29)
  const end=s>0?1265:1292
  g.oval(33*s,1466,83,7.33,6.83,4.66,silver,12)
  g.oval(33*s,1466,86,4.96,4.78,2.29,ink,12)
  g.strand([[33*s,1466,87],[32*s,1459,92],[47*s,1413,105],[41*s,1347,104],[40*s,end,100]],5.74,0xd7cbb9,23)
  g.strand([[40*s,end,100],[40*s,end-17,100]],6.32,p.trim,3)
 }
 return layer(g.build(null,'Placket and hood').geometry,(x,y)=>y>1550?[2,3,fade(1550,1624,y)]:y<1250?[0,1,fade(975,1132,y)]:[1,2,fade(1251,1387,y)])
}

// Place the elbows, wrist bones, cuffs and the watch on the same rest
// landmarks as the bicycle, stair and high-five IK solvers.
function sleeve(s,lu){
 const first=s===1?10:4
 const cloth=sheet()
 let geo
 if(lu)geo=tailoredSleeve(false,s).geometry
 else{
  const rows=[[-534,20,16],[-491,25,23],[-460,33,27],[-455,43,48],[-398,43,51],
   [-385,55,58],[-344,61,61],[-311,55,59],[-298,59,62],[-280,56,64],[-258,64,68],
   [-187,57,64],[-89,65,69],[-35,73,73],[5,66,71],[26,51,62],[48,21,33],[50,4,8]]
  cloth.ring(rows,uniform.sleeve,36,53,([x,y,z],a,v)=>{
    const r=gauss(y+311,99)*(3.62*sin(y*.123+2.191*a)+2.61*cos(3.089*a-y*.056))
    const colour=y< -457?skin:y< -392?uniform.rib:uniform.sleeve
    return [x+sin(a)*r,y,z+cos(a)*r,tint(colour,.911+.028*r+.091*sin(2*a))]
  })
  for(const [y,r,c]of [[-446,45,uniform.trim],[-437,45,uniform.sleeve],[-402,47,ink],[-394,52,silver]]){
   cloth.ring([[y-3,r,r+6],[y+3,r,r+6]],c,32,2)
  }
  for(const [x,r,c]of [[56,7.3,uniform.rib],[60,2.91,uniform.trim]]){
    cloth.strand([[-s*x,-357,22],[-s*(x+3),-319,22],[-s*(x+6),-261,22],[-s*(x+2),-155,22],
     [-s*(x+7),-59,22],[-s*(x+7),-14,22],[-s*(x+2),2,22],[-s*(x-7),28,22]],r,c,50)
  }
  geo=cloth.build(null,'Ribbed cuff').geometry
 }
 const p=geo.attributes.position
 for(let j=0;j<p.count;j++){
   const x=p.getX(j),y=p.getY(j),z=p.getZ(j)
   const along=161-472*y/523
   const h=1468-16*fade(150,399,along),back=-26-13*fade(160,400,along)+38*fade(400,633,along)
   p.setXYZ(j,s*along,h+s*x,back+z)
 }
 geo.computeVertexNormals()
 return layer(geo,x=>{
   const d=abs(x)
   if(d<256)return [2,first,fade(98,198,d)]
   if(d<544)return [first,first+1,fade(320,479,d)]
   return [first+1,first+2,fade(601,661,d)]
 })
}
function hand(s,lu){
 const geo=digits(null,-s,lu?0xeec4af:skin,false).geometry
 const axes=new T.Matrix4().makeBasis(vector(0,0,s),vector(s,0,0),vector(0,1,0))
 geo.applyMatrix4(axes.setPosition(s*633,1452,-1))
 return layer(geo,x=>[s>0?11:5,s>0?12:6,fade(602,660,abs(x))])
}
function bindLeg(x,y){
 const start=x<0?7:13
 if(y<218)return [start+2,start+1,fade(98,173,y)]
 if(y<764)return [start+1,start,fade(394,566,y)]
 return [start,0,Math.max(fade(795,955,y),1-fade(0,55,abs(x)))]
}
function bindShirt(x,y){
 if(y>1550)return [2,3,fade(1551,1616,y)]
 return y<1241?[0,1,fade(975,1132,y)]:[1,2,fade(1251,1387,y)]
}
export function tailor(group,bones,skeleton,lu){
 const parts=[]
 const trousers=new T.Group()
 legs(trousers,false)
 for(const leg of trousers.children)parts.push(layer(leg.geometry.translate(0,0,-15),bindLeg))
 if(lu){
  const shirt=dress(null,false)
  for(const panel of shirt.children)parts.push(layer(panel.geometry.scale(1,1.0235,1).translate(0,0,-8),bindShirt))
 }else parts.push(body(uniform))
 for(const s of [-1,1])parts.push(sleeve(s,lu),hand(s,lu))
 const cloth=mergeGeometries(parts)
 const mesh=new T.SkinnedMesh(cloth,inkMaterial('Street clothes',{edge:.726,rim:.136}))
 mesh.name=lu?'White shirt and watch':'Camera jacket'
 mesh.receiveShadow=true;mesh.frustumCulled=false
 mesh.bind(skeleton,new T.Matrix4())
 group.add(mesh)
 const face=portrait(bones[3],false,!lu)
 face.skull.scale.setScalar(.001)
 face.skull.position.set(0,lu?.079:.131,.016)
 return face
}
