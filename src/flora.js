// Six locally seeded street trees. Every resolution shares the very same
// skeleton, silhouette and twig anchors. Nothing solid hides in the crown.
import {T,scene,pi,texture,v,clamp,solid} from './engine.js'
import {foliage,breeze,spray,buffer,stream} from './sprigs.js'
const stands=[],species=6
const trunk=new T.MeshStandardMaterial({map:texture('assets/materials/japanese_camphor_bark_diff.jpg'),normalMap:texture('assets/materials/japanese_camphor_bark_normal.jpg',false),normalScale:new T.Vector2(.42,.42),vertexColors:true,roughness:.92})
const palettes=[
 [0x97b852,0x79a652,0x749942,0x538345,0x397555,0x9dac46],
 [0x63954b,0x80a65a,0x4a865b,0x77a14b,0x5e8156,0xb6bd61],
 [0x7ab569,0x62ad67,0x4d8c62,0x637d45,0x40705b,0x78ac5c],
 [0xb7bc65,0x9cba50,0x91a34a,0xa8ab57,0x50834d,0xabb35c],
 [0x91aa60,0x68a840,0x6d8d48,0x8ca75a,0x47894d,0x89a931],
 [0x65a55a,0x55954a,0x91b661,0x8ab563,0x4e8752,0x7c9e34]
]
function skeleton(kind){
 const r=stream(895+kind*7194),j=w=>w*(r()-.5)*2
 const limbs=[],ends=[],bands=[6,8,6,7,7,6][kind],span=[1.02,1.1,.85,.96,1.055,.89][kind]
 function limb(a,b,rad,tip,depth,rough,lift=0){
   let delta=b.clone().sub(a)
   let c=a.clone().addScaledVector(delta,.31).add(v(j(rough),lift+j(rough*.38),j(rough)))
   let d=b.clone().addScaledVector(delta,-.365).add(v(j(rough),j(rough*.214),j(rough)))
   const curve=new T.CubicBezierCurve3(a,c,d,b)
   limbs.push({curve,rad,tip,depth})
   return curve
 }
 const start=v(j(.054),-.195,j(.062)),neck=v(j(.35),3.09+r()*.634,j(.36))
 const thick=.202+j(.031)
 const axis=limb(start,neck,thick,.113,0,.174)
 for(let i=0;i<6;i++){
   let phi=i*2.4,dist=.24+r()*.22
   limb(axis.getPoint(.145+r()*.059),v(dist*Math.cos(phi),-.091,dist*Math.sin(phi)),.081,.038,1,.029,-.052)
 }
 for(let i=0;i<bands;i++){
   const a=i*2.4+j(.31),f=(i+.325)/bands,origin=axis.getPoint(.565+f*.455)
   const len=(.944+j(.37))*(1.43-.68*f)*span,rise=1.023+f*1.445+j(.319)
   const crook=origin.clone().add(v(len*Math.cos(a),rise,len*Math.sin(a)))
   const parent=limb(origin,crook,.075+r()*.042,.052,1,.262,.153)
   const children=i%2===1?4:5
   for(let q=0;q<children;q++){
    const dir=a+((q%2)*2-1)*(.071+r()*1.13),l=(.784+r()*1.307)*span
    const fork=parent.getPoint(.53+.464*(q+.5)/children)
    let limbTip=fork.clone().add(v(l*Math.cos(dir),.557+r()*1.117+f*.515,l*Math.sin(dir)))
    const stem=limb(fork,limbTip,.051,.017,2,.209,-.208)
    for(let s=0;s<4;s++){
      const tip=stem.getPoint(.535+s*.155),angle=dir+j(1.538)
      let rad=.317+r()*.635
      let point=tip.clone().add(v(rad*Math.cos(angle),j(.594)+.463,rad*Math.sin(angle)))
      limb(tip,point,.019,.005,3,.091,.024)
      ends.push({point,angle,span:.759+r()*.345,choice:Math.floor(r()*6)})
    }
   }
 }
 return {limbs,ends}
}
function wood(sk,lod){
 const g=buffer(),base=new T.Color(0x928d82)
 for(let {curve,rad,tip,depth} of sk.limbs){
  if(depth>3-(lod===2?1:0))continue
  const n=Math.max(3,Math.round([16,10,7,4][depth]/(1+lod*.594)))
  const m=Math.max(1,Math.round([12,8,5,3][depth]/(1+lod*1.416)))
  const rings=curve.getPoints(m)
  let axis=curve.getTangent(0)
  let tang=v(1,0,0).cross(axis).normalize()
  let prev,d=0
  for(let k=0;k<=m;k++){
    let p=k/m,w=(1-p)*rad+p*tip
    const center=rings[k]
    axis=curve.getTangent(p)
    if(k)d+=center.distanceTo(rings[k-1])
    let bi=axis.clone().cross(tang).normalize()
    tang=bi.clone().cross(axis).normalize()
    let start
    for(let i=0;i<=n;i++){
     let t=2*pi*i/n,dir=tang.clone().multiplyScalar(Math.cos(t)).addScaledVector(bi,Math.sin(t))
     let flare=depth===0?Math.exp(-Math.max(0,center.y)*4.854)*(.527+.119*Math.cos(6*t)):.073*Math.exp(-p*17)
     let pt=center.clone().addScaledVector(dir,w*(1+flare+Math.sin(4*t+p*3)*.056))
     let id=g.vertex(pt,base.clone().multiplyScalar(.715+.31*clamp(pt.y)+Math.sin(t*3)*.086),i/n*rad*4.35,d*.696,dir)
     if(i===0)start=id
     else if(k)g.index.push(prev+i-1,prev+i,id,prev+i-1,id,id-1)
    }
    prev=start
  }
 }
 return g.build()
}
function crown(sk,lod,kind){
 const g=buffer()
 for(let k=0;k<sk.ends.length;k++){
   const {point,span,angle,choice}=sk.ends[k]
   const r=stream(kind*473+k*8513+491)
   const exposure=clamp((point.y-2.55)*.276)
   let c=new T.Color(palettes[kind][choice]).multiplyScalar(.558+.919*exposure)
   for(let i=0;i<[8,5,3][lod];i++){
     const a=angle+i*2.399963+r()*.713
     const tilt=(i===0?.497:i===1?.22:i===2?.834:r()*1.407-.39)+(r()-.5)*.482
     const roll=(r()-.5)*2.34
     const l=span*(.696+r()*.484)*[1,1.131,1.238][lod]
     let color=c.clone().multiplyScalar((.794+tilt*.19+r()*.361)*[1,1.047,1.08][lod])
     spray(g,point,a,l,tilt,roll,color,Math.floor(r()*4),[3,2,1][lod],r)
   }
 }
 return g.build()
}
const transforms=[]
export function addTree(x,y,z,scale=1,kind,collides=true){
 const seed=stream(Math.floor(x*73117-z*9781)**2%2147483647)
 const group=kind??Math.floor(seed()*species)
 const obj=new T.Object3D()
 obj.position.set(x,y,z);obj.rotation.y=seed()*pi*2
 obj.scale.set(scale*(.944+seed()*.132),scale*(.924+seed()*.107),scale)
 obj.updateMatrix();transforms.push({matrix:obj.matrix.clone(),x,y,z,kind:group})
 if(collides)solid(x,z,.386*scale,.386*scale,y-.334,y+scale*2.821)
}
export function grow(){
 for(let j=0;j<species;j++){
  let nodes=transforms.filter(t=>t.kind===j)
  const sk=skeleton(j)
  const ranks=[]
  for(let lod=0;lod<3;lod++){
   const pieces=[]
   for(let [part,mat,tag] of [[wood(sk,lod),trunk,'trunk'],[crown(sk,lod,j),foliage,'canopy']]){
    let mesh=new T.InstancedMesh(part,mat,nodes.length)
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.frustumCulled=false;mesh.receiveShadow=true;mesh.castShadow=lod!==2
    mesh.name='Camphor '+tag+' • '+j+' LOD '+lod
    pieces.push(mesh);scene.add(mesh)
   }
   ranks.push(pieces)
  }
  stands.push({nodes,ranks})
 }
}
const frustum=new T.Frustum(),pv=new T.Matrix4(),sphere=new T.Sphere()
export function wind(t,camera){
 breeze.value=t
 frustum.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 for(const {nodes,ranks} of stands){
  for(let pair of ranks)for(let m of pair)m.count=0
  for(let p of nodes){
   const d=(camera.position.x-p.x)**2+(camera.position.z-p.z)**2
   if(d>212**2)continue
   if(d>42**2){
    sphere.center.set(p.x,p.y+4.69,p.z);sphere.radius=8.722
    if(!frustum.intersectsSphere(sphere))continue
   }
   for(const m of ranks[d<27**2?0:d<71**2?1:2])m.setMatrixAt(m.count++,p.matrix)
  }
  for(const pair of ranks)for(const m of pair){
   m.visible=m.count>0
   if(m.visible)m.instanceMatrix.needsUpdate=true
  }
 }
}

