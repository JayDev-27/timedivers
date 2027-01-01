// Reusable market stock. Each shape is authored at table scale, then scattered
// into near and far batches. A carton of 42 satsumas still costs one draw.
import {T,scene,pi,v,clamp} from './engine.js'
import {fabricate} from './fabricate.js'
import {stream} from './sprigs.js'
const tilt=pi/2,red=0xdc3521,paper=0xfff0ca,green=0x54742a,pip=0x745234,leaf=0x78a438,steel=0x66868b
export const goods=[
 ['蜜橘','Mandarins',6,0xe95e17,6,10,.151],
 ['番茄','Tomatoes',4,red,5,9,.175],
 ['西瓜','Watermelon',3,green,3,4,.287],
 ['青柠','Limes',5,0x95be34,7,11,.128],
 ['茄子','Eggplant',5,0x562456,6,4,.13],
 ['青菜','Bok choy',3,leaf,5,5,.154],
 ['黄鱼','Croaker',16,0xd3ae60,4,3,.17],
 ['海蟹','Crab',22,0xae3828,3,4,.21],
 ['萝卜','Radish',4,0xf4f4c9,6,4,.122],
 ['鲜蛋','Eggs',7,0xdba978,8,13,.096],
 ['雪梨','Asian pears',6,0xd4aa47,5,8,.184],
 ['鲭鱼','Mackerel',14,steel,4,3,.169]
]
const seed=new T.SphereGeometry(1,8,4),budget=new T.SphereGeometry(1,5,3),sliver=new T.OctahedronGeometry(1)
function shape(id,full){
 const g=fabricate(),color=goods[id][3]
 const berry=(x,y,z,w,h,d,c,a)=>g.append(full?seed:budget,x,y,z,w,h,d,c,a)
 const taper=(x,y,z,w,h,d,c,a)=>g.append(sliver,x,y,z,w,h,d,c,a)
 function lathe(radii,h,c,a,segments=14){
  let p=radii.map((x,i)=>new T.Vector2(x,h*(i/(radii.length-1)-.5)))
  const geom=new T.LatheGeometry(p,full?segments:8)
  g.append(geom,0,0,0,1,1,1,c,a);geom.dispose()
 }
 if([0,1,2,3,10].includes(id)){
  const r=goods[id][6]*.5
  if(id===2){
   lathe([0,.104,.131,.14,.143,.14,.131,.104,0],.315,0x509039,[tilt,.224,0],32)
  }else{
   if(id===10)lathe([0,.064,.084,.089,.081,.072,.054,.036,0],.194,0xffd77a)
   else if(id===3)berry(0,0,0,r,.068,r,color,[0,.02,.363])
   else lathe([0,r*.756,r*.98,r,r*.959,r*.758,0],r*1.66,id===0?0xff8818:color)
   if(full){
    let h=id===10?.093:r*.782
    g.rod([0,h-.009,0],[.006,h+.021,.002],.005,id===10?pip:green,true)
    if(id!==10)for(let i=0;i<(id===1?5:2);i++){
     let a=(id===1?1.257:2.65)*i
     const t=id===0?.031:.017
     taper(t*Math.sin(a),h+.005,t*Math.cos(a),t*.626,.006,t*1.249,i%2?green:leaf,[-.223,a,0])
    }
   }
  }
 }else if(id===4){
  lathe([0,.048,.059,.061,.051,.042,.037,.029,0],.289,0x522450,[tilt,0,0])
  if(full){
   berry(0,0,.124,.038,.034,.035,green)
   g.rod([0,0,.139],[.013,.018,.177],.009,green,true)
   for(let i of [-1,1])taper(.021*i,.024,.107,.01,.012,.035,green,[.29,.27*i,0])
  }
 }else if(id===5||id===8){
  const choy=id===5
  berry(0,.006,-.034,.054,.066,.123,choy?0xdbe394:paper)
  if(choy&&full)for(let i of [-1,0,1])berry(i*.028,.035,.012,.023,.042,.111,0xe3ecb2,[-.323,i*.136,0])
  for(let k=0;k<(full?7:3);k++){
   const a=k*2.4
   let x=Math.sin(a)*.045,y=.034*Math.cos(a),r=.079+.017*Math.sin(5*a)
   if(choy)berry(x,y+.024,r,.044,.027,.102,k%2?0x5e9c39:0x81ab36,[-.258-y*8,x*8,a])
   else taper(x,y+.027,.116,.017,.019,.059,k%2?leaf:green,[-.11,x*8,a])
  }
 }else if(id===6||id===11){
  // Plump, silver-sided fish, tail fork and paired pectoral fins.
  const skin=id===6?0xefd183:0x628e9d
  lathe([0,.018,.022,.049,.072,.083,.087,.079,.066,.041,0],.401,skin,[tilt,0,0],14)
  for(let s of [-1,1]){
   taper(.042*s,.011,-.218,.036,.012,.075,id===6?0xffac45:steel,[0,-s*.713,0])
   if(!full)continue
   taper(.065*s,.041,.007,.038,.016,.071,id===6?0xffb640:0x94acb7,[.14,-s*.45,0])
   berry(.029*s,.054,.133,.015,.012,.016,paper)
   berry(.029*s,.065,.133,.009,.005,.009,0x1b3344)
  }
  if(full){
   g.rod([-.039,.032,.168],[.039,.032,.168],.0035,0x926e57)
   for(let i=-2;i<4;i++)taper(.028,.067,.03*i-.049,.039,.008,.008,id===6?0xd69d43:0x364f6d,[0,.43,0])
  }
 }else if(id===7){
  berry(0,.021,0,.091,.038,.066,0x913c2c)
  for(let s of [-1,1]){
   berry(.078*s,.034,.084,.042,.025,.045,0xd45933)
   if(!full)continue
   berry(.086*s,.048,.111,.013,.013,.021,0xf1b672)
   berry(.035*s,.041,.057,.008,.011,.008,0x252a29)
   for(let i=-2;i<2;i++){
    let u=i*.026,x=.121-Math.abs(u)*.55
    g.rod([.049*s,.029,u],[x*s,.038,u*1.29],.009,0xbb4730)
    g.rod([x*s,.038,u*1.29],[.136*s,-.01,u*1.638],.006,0xf1973b)
   }
   g.rod([0,.061,.019],[.041*s,.076,.018],.004,red)
  }
  if(full){g.box(0,.059,0,.014,.005,.14,0xc52117);g.box(0,.06,0,.184,.004,.016,0xc52117)}
 }else berry(0,0,0,.041,.056,.041,0xf5cf9c,[0,0,.12])
 const m=g.mesh('Produce • '+goods[id][1]),geo=m.geometry
 const {position:p,color:c}=geo.attributes
 for(let k=0;k<p.count;k++){
  const x=p.getX(k),z=p.getZ(k),y=p.getY(k)
  let grain=.919+.082*Math.cos(x*173+z*785+3.56*y)
  if(id===2){
   const t=Math.atan2(x*.975-z*.222,y)
   grain*=.987+.209*Math.sin(t*12+z*25)+.134*Math.cos(t*5-z*27)
  }
  if(id===6||id===11){
   let l=clamp(.375-x*8.)
   let a=clamp(.75-Math.abs(z+.002)*4.7)
   const ice=clamp(l*a*1.27)
   c.setXYZ(k,c.getX(k)+.62*ice,c.getY(k)+.474*ice,c.getZ(k)+.48*ice)
  }
  const f=grain*(.546+.515*clamp(y*10+.603))
  c.setXYZ(k,c.getX(k)*f,c.getY(k)*f,c.getZ(k)*f)
 }
 return geo
}
const models=[],groups=[],warehouse=new Map(),scratch=new T.Object3D(),tint=new T.Color()
export function stock(id,x,y,z,j){
 let [cn,name,cost,col,u,w,d]=goods[id]
 const r=stream(j*9181+7127),scatter=a=>(r()-.5)*a
 const tray=[]
 for(let level=0;level<(id===7||id===6||id===11||id===9||id===4||id===5||id===8?1:2);level++){
  for(let i=0;i<u-level;i++)for(let k=0;k<w-level;k++){
    let h=id===7?.022:id===9?.061:id===6||id===11?.08:id===8||id===4||id===5?.058:d*.435
    if(level&&r()<.331)continue
    let a=(i-(u-1-level)*.5)*(.837/u)+scatter(d*.174)
    let b=(k-(w-1-level)*.5)*(1.43/w)+scatter(d*.181)
    const m=(id===2||id===9?1:1.014)+scatter(.166)
    scratch.scale.set(m,m*(id===6||id===11?.754:1),m)
    scratch.position.set(x+a,y+h+level*d*.677+scatter(.021),z+b)
    const round=[0,1,3,9,10].includes(id)
    scratch.rotation.set(scatter(round?.677:.317),scatter(round?6.27:.368)+(j%2===0&&!round?pi:0),scatter(round?.614:.421),'YXZ')
    scratch.updateMatrix()
    tint.setRGB(1.08+scatter(.188),.97+scatter(.222),.938+scatter(.13))
    tray.push([scratch.matrix.clone(),tint.clone()])
  }
 }
 if(!warehouse.has(id))warehouse.set(id,[])
 warehouse.get(id).push({x,z,tray})
}
const previous=v(1e3,0,0)
export function stockModels(){
 for(let [id,trays]of warehouse){
  let n=trays.reduce((a,b)=>a+b.tray.length,0)
  const group=[]
  for(let near of [true,false]){
   const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:id===6||id===11?.254:.527,metalness:.041})
   const mesh=new T.InstancedMesh(shape(id,near),mat,n)
   if(near)models[id]=mesh
   mesh.name='Fresh stock • '+goods[id][1];mesh.castShadow=false;mesh.receiveShadow=true;mesh.frustumCulled=false
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.visible=false
   scene.add(mesh);group.push(mesh)
  }
  groups.push({group,trays})
 }
 warehouse.clear()
}
export function windowShopping(p){
 if(p.distanceToSquared(previous)<.754)return
 previous.copy(p)
 const distance=(p.x+106)**2+(p.z+10)**2
 for(let {group,trays}of groups){
   group[0].count=group[1].count=0
   if(distance<75**2)for(let {x,z,tray}of trays){
    const d=(x-p.x)**2+(z-p.z)**2
    if(d>53**2)continue
    let mesh=group[d<9.82**2?0:1]
    for(let [matrix,c]of tray){
     mesh.setMatrixAt(mesh.count,matrix)
     mesh.setColorAt(mesh.count++,c)
    }
   }
   for(let mesh of group){
    mesh.visible=!!mesh.count
    if(mesh.visible)mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=true
   }
 }
}

export function sample(id){
 const m=new T.Mesh(models[id].geometry,models[id].material)
 m.name='Packed • '+goods[id][1]
 m.castShadow=false;m.receiveShadow=true
 return m
}
