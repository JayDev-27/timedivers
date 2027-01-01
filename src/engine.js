import {modelChunks} from './library.js'
import {scaleForScreen} from './preferences.js'
import {batch as staticBatch,prop as propBound} from './visibility.js'
import {seat,screens} from './addresses.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
export {T}
export let seed=71713
export function rand(){ seed=seed*16807%2147483647; return seed/2147483647 }
export const pick=a=>a[Math.floor(rand()*a.length)], mix=(a,b,t)=>a+(b-a)*t, clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), pi=Math.PI
export const scene=new T.Scene(), camera=new T.PerspectiveCamera(61,innerWidth/innerHeight,.048,1100)
export const canvas=document.querySelector('#world'),renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance"})
renderer.setSize(innerWidth,innerHeight,false)
renderer.setPixelRatio(scaleForScreen())
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18
scene.background=new T.Color(0xd9e8ef)
scene.fog=new T.FogExp2(0x8baabd,.0069)
export const sun=new T.DirectionalLight(0xffe4bc,3.62),skyLight=new T.HemisphereLight(0xc3dcff,0xf2c8bf,1.78)
sun.position.set(-19,17,10).multiplyScalar(2);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:0.2,far:152})
sun.shadow.mapSize.set(4096,4096);sun.shadow.normalBias=.014;sun.shadow.bias=-.00009;sun.shadow.radius=2
scene.add(sun,skyLight,sun.target)
export const v=(x,y,z)=>new T.Vector3(x,y,z), space=new T.TextureLoader(), mats={},texcache=new Map()
// Reserve a loading-manager slot while queued and between attempts. Otherwise
// a single failed download could prematurely finish the opening sequence.
const pendingImages=[]
let activeImages=0
async function retryAsset(path,read){
 const manager=T.DefaultLoadingManager
 manager.itemStart(path)
 try{
  for(let attempt=0;;attempt++){
   try{return await read(attempt?path+(path.includes('?')?'&':'?')+'retry='+attempt:path)}
   catch(error){
    if(attempt>=2||path.includes('references/'))throw error
    await new Promise(resolve=>setTimeout(resolve,420*(attempt+1)+Math.random()*270))
   }
  }
 }finally{manager.itemEnd(path)}
}
function nextImage(){
 while(activeImages<10&&pendingImages.length){
  const {path,resolve,reject}=pendingImages.shift()
  activeImages++
  function finish(){
   activeImages--
   nextImage()
  }
  const image=new Image()
  image.onload=()=>{resolve(image);finish()}
  image.onerror=()=>{reject(Error('Image unavailable '+path));finish()}
  image.src=path
 }
}
function streamedImage(path){
 const map=new T.Texture()
 retryAsset(path,url=>new Promise((resolve,reject)=>{
  pendingImages.push({path:url,resolve,reject})
  nextImage()
 })).then(image=>{map.image=image;map.needsUpdate=true}).catch(error=>console.error(error))
 return map
}
export function texture(path,color=true){
 if(texcache.has(path))return texcache.get(path)
 // references/ is optional and excluded from the public build: fall back to a
 // blank plate instead of a broken texture when those files are absent.
 let t=path.includes('references/')?space.load(path,undefined,undefined,()=>{
  const c=document.createElement('canvas');c.width=c.height=2
  const g=c.getContext('2d');g.fillStyle='#ded6be';g.fillRect(0,0,2,2)
  t.image=c;t.needsUpdate=true
 }):streamedImage(path)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4
 if(color)t.colorSpace=T.SRGBColorSpace
 texcache.set(path,t);return t
}
export const nocturne={value:0},lampsAtNight=[]
export function practical(x,y,z,tint=0xffab64,power=9,range=5.26,down=.45,halo=.31){
 lampsAtNight.push({x,y,z,col:new T.Color(tint),power,range,down,halo})
}
export function lightPhase(phase,gain){
 nocturne.value=gain??([0,0,.334,1,.12][phase]||0)
 for(let [o,f]of backlit)o.emissiveIntensity=f*nocturne.value
 mats.glow.color.setScalar(1+nocturne.value*1.38)
}
const backlit=[]
export const outdoor={value:null},skyOffset={value:.5},skyGain={value:v(1,1,1)}
export function sky({map,off,factor}){
 outdoor.value=map;skyOffset.value=off;skyGain.value.copy(factor)
}
const base=new T.MeshStandardMaterial({roughness:.83})
export const material=(id,params={})=>mats[id]=new T.MeshStandardMaterial(params)
export const surface=(id,file,scale,boost,n=.35,rough=.83)=>{
 const src='./assets/materials/'+file
 const m=material(id,{map:texture(src+'_diff.jpg'),normalMap:texture(src+'_normal.jpg',false),normalScale:new T.Vector2(n,n),roughness:rough})
 m.color.multiplyScalar(boost)
 m.onBeforeCompile=s=>{s.uniforms.tileLength={value:scale};s.vertexShader='uniform float tileLength;\n'+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
 #ifdef USE_INSTANCING
 vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
 vec3 q=abs(normalize(mat3(instanceMatrix)*normal));
 vec2 planar=q.y>max(q.x,q.z)?vec2(p.x,-p.z):(q.x>q.z?vec2(-p.z,p.y):p.xy);
 vMapUv=vNormalMapUv=planar/tileLength;
 #endif`)}
 m.customProgramCacheKey=()=>'world-uv'
}
mats.flat=base
surface('wall','white_plaster_02',3.5,3.0)
surface('aged','painted_plaster_wall',3.65,2.28,.22)
surface('peeling','worn_plaster_wall',4.2,3.55)
surface('stone','concrete_floor_worn_001',3.1,4.8)
surface('paving','concrete_pavement_02',2.85,1.385,.375,.81)
surface('lane','concrete_tiles_02',2.98,1.79,.388,.671)
surface('edge','concrete_pavers_02',2.95,1.859,.38,.701)
surface('brickway','brick_pavement_03',3.43,1.524,.36)
surface('road','asphalt_02',4.7,1.95,.4,.78)
surface('brick','brick_wall_10',2.8,6.8)
surface('wood','distressed_painted_planks',1.9,2.9)
surface('tile','clay_roof_tiles',3.8,4.5)
surface('squares','checkered_pavement_tiles',3.7,2.4,.23,.52)
surface('garden','leafy_grass',3.4,2.57,.57,.92)
surface('shingle','red_slate_roof_tiles_01',3.73,3.95)
surface('deck','seaworn_stone_tiles',4.25,2.48,.48,.53)
surface('iron','corrugated_iron_02',3.8,2.59,.42,.58)
surface('floorTile','brown_floor_tiles',3.3,3.56,.16,.41)
surface('bark','japanese_camphor_bark',2.1,1.14)
surface('chestnut','brown_leather',1.352,2.99,.397,.48)
surface('twill','denim_fabric_05',.792,6.131,.45,.831)
surface('honey','wood_table_worn',2.373,4.851,.45,.51)
for(const [key,id,size,boost] of [
 ['boxcar','rusty_painted_metal',2.346,3.13],['plate','metal_plate_02',3.764,3.787],
 ['oxide','green_metal_rust',1.974,5.77],['tread','metal_grate_rusty',1.026,3.261],['oak','oak_veneer_01',1.83,2.89],['laminate','laminate_floor_02',2.86,2.774]]){
 surface(key,id,size,boost,.313,.875)
 const m=mats[key],project=m.onBeforeCompile
 m.roughnessMap=m.aoMap=texture('./assets/materials/'+id+'_arm.jpg',false)
 m.aoMapIntensity=.54
 if(!['oak','laminate'].includes(key)){m.metalness=.247;m.roughness=.717}
 m.onBeforeCompile=s=>{
  project(s)
  s.vertexShader=s.vertexShader.replace('vMapUv=vNormalMapUv=planar','vAoMapUv=vRoughnessMapUv=vMapUv=vNormalMapUv=planar')
 }
 m.customProgramCacheKey=()=>'timber-planar'
}
material('metal',{roughness:.36,metalness:.25})
material('glass',{roughness:.13,metalness:.35})
// A low-cost reflection lobe for sealed panes. Keep the display case clear.
material('pane',{roughness:.22,metalness:.14})
mats.pane.onBeforeCompile=s=>{
 s.uniforms.outdoor=outdoor;s.uniforms.skyOffset=skyOffset;s.uniforms.skyGain=skyGain
 s.uniforms.dusk=nocturne
 s.vertexShader='varying vec3 paneKey;varying vec2 paneUv;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 paneKey=instanceMatrix[3].xyz;
 paneUv=vec2(position.x+position.z,position.y)+.5;`)
 s.fragmentShader='varying vec3 paneKey;varying vec2 paneUv;uniform float dusk;uniform sampler2D outdoor;uniform float skyOffset;uniform vec3 skyGain;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 incident=normalize(vViewPosition);
   vec3 reflectedRay=normalize(reflect(-incident,normal)*mat3(viewMatrix));
   float fresnel=pow(1.0-clamp(dot(incident,normal),0.,1.),3.5);
   vec2 lookup=vec2(atan(reflectedRay.z,reflectedRay.x)*0.159154943+skyOffset,asin(clamp(reflectedRay.y,-1.,1.))*.318309886+.5);
   vec3 skySample=texture2D(outdoor,lookup).rgb*skyGain*(1.-.3*dusk);
   float silhouette=smoothstep(-.12,.28,reflectedRay.y);
   outgoingLight=outgoingLight*.79+(skySample*.45+vec3(.06,.12,.16))*(.12+fresnel*.74)*(.28+.72*silhouette);
   float variant=fract(sin(dot(floor(paneKey*2.),vec3(4.333,9.653,7.325)))*256.13);
   vec2 uv=paneUv;
   float lamp=smoothstep(.155,.622,uv.y)*(.89+.14*sin(uv.x*39.));
   float occupied=step(.526,variant);
   float curtain=1.-.479*smoothstep(.273,.419,abs(uv.x-.49));
   vec3 bulb=mix(vec3(.226,.285,.314),vec3(.755,.413,.159),step(.69,variant));
   outgoingLight+=dusk*occupied*bulb*(.33+lamp*.69)*curtain;
   #include <opaque_fragment>`)
}
mats.glow=new T.MeshBasicMaterial({toneMapped:false})
mats.clear=new T.MeshStandardMaterial({color:0x8da4af,transparent:true,opacity:.16,roughness:.15,depthWrite:false,side:T.DoubleSide})
let stock={cushion:new RoundedBoxGeometry(1,1,1,3,.133),round:new RoundedBoxGeometry(1,1,1,1,.049),rim:new T.TorusGeometry(.478,.022,7,44),tire:new T.TorusGeometry(.46,.04,8,48),cone:new T.CylinderGeometry(.434,.5,1,24),bowl:new T.CylinderGeometry(.5,.277,1,24),disc:new T.CylinderGeometry(.5,.5,1,36),box:new T.BoxGeometry(),cyl:new T.CylinderGeometry(.5,.5,1,12),ball:new T.SphereGeometry(.5,12,7),leaf:new T.IcosahedronGeometry(.5,0),roof:new T.CylinderGeometry(.5,.5,1,6)}
const tmp=new T.Object3D(),col=new T.Color(),up=v(0,1,0)
let batches=new Map()
const bounded=[]
export function instance(shape,x,y,z,w,h,d,c,m='flat',rx=0,ry=0,rz=0){
 if(!(w>0&&h>0&&d>0))return
 if(!mats[m]||!stock[shape]||[x,y,z,w,h,d].some(i=>!Number.isFinite(i))||Math.max(w,h,d)>2500)throw new RangeError('Invalid '+shape+' '+m+' size '+[w,h,d]+' at '+[x,y,z])
 if(m==='glow'&&Math.max(w,h,d)>.142){
  let bulb=shape==='ball'||shape==='cone'
  let size=Math.max(w,h,d)
  if(bulb||size>.385&&size<3.55){
   practical(x,y-.079,z,c,bulb?(size>.325?36.2:6.98):4.1,bulb?(size>.325?8.32:4.33):3.67,bulb?.613:.36,bulb?.467:0)
  }
 }
 let k=shape+'-'+m
 let b=batches.get(k);if(!b){b={shape,m,matrices:[],colors:[]};batches.set(k,b)}
 tmp.position.set(x,y,z);tmp.scale.set(w,h,d)
 if(rx?.isQuaternion)tmp.quaternion.copy(rx);else tmp.rotation.set(rx,ry,rz,'YXZ')
 tmp.updateMatrix();b.matrices.push(...tmp.matrix.elements);col.set(c);b.colors.push(col.r,col.g,col.b)
}
export const B=(...args)=>instance('box',...args),C=(x,y,z,r,h,c,m='flat',...rot)=>instance('cyl',x,y,z,r*2,h,r*2,c,m,...rot),S=(...args)=>instance('ball',...args)
export function line(a,b,r,c,m='flat',square=false){
 const diff=v(b[0]-a[0],b[1]-a[1],b[2]-a[2]),len=diff.length()
 if(len<.0001)return
 instance(square?'box':'cyl',(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5,r*2,len,r*2,c,m,new T.Quaternion().setFromUnitVectors(up,diff.normalize()))
}
export function flush(tag='static',shadows=true,sector=0){
 if(sector){
   // Keep far-pier and block-level instances out of the central street frustum.
   const sorted=new Map()
   for(let [key,b]of batches){
    if(b.colors.length<1050){sorted.set(key,b);continue}
    for(let i=0;i<b.colors.length/3;i++){
     const k=key+'/'+Math.floor((b.matrices[i*16+12]+sector*.5)/sector)+'/'+Math.floor((b.matrices[i*16+14]+sector*.5)/sector)
     if(!sorted.has(k))sorted.set(k,{shape:b.shape,m:b.m,matrices:[],colors:[]})
     let part=sorted.get(k);part.matrices.push(...b.matrices.slice(i*16,i*16+16));part.colors.push(...b.colors.slice(i*3,i*3+3))
    }
   }
   batches=sorted
 }
 const g=new T.Group();g.name=tag
 for(let {shape,m,matrices,colors} of batches.values()){
  const mesh=new T.InstancedMesh(stock[shape],mats[m],colors.length/3)
  mesh.instanceMatrix.array.set(matrices);mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(colors),3)
  mesh.castShadow=shadows&&!['glow','clear'].includes(m)
  if(sector||['Salt Street shops','West Ferry','Tide Cinema','Banyan Court','Studio','Block Nine • apartments','Glass House','Old Platform','Engine Hall','Courier Bay','Net Loft','Bell Square','Public Records','East Line','Needle Bridge','Reed Tea','Blue Hour','Sea walk','Pontoon','Copper Spoon','Salt Arcade','Eight Basket Market'].includes(tag)){
   const max=tag==='City • courtyards'&&batches.size>12?(m==='bay'||m==='showcase'||m==='wood'||m==='metal'||m==='stone'?142:268):
    tag==='Harbour beyond the wall'?1170:tag==='Road furniture'||tag.includes('pits')||tag==='Salt Lane'?77:
    tag==='Sea walls'?211:tag==='Salt Street'?131:tag==='Studio'||tag==='Salt Street shops'?99:190
   mesh.computeBoundingSphere()
   const bc=mesh.boundingSphere
   bounded.push({mesh,x:bc.center.x,z:bc.center.z,r:(max+bc.radius)**2})
  }
  mesh.receiveShadow=true;mesh.name=tag+'/'+shape+'/'+m;g.add(mesh);staticBatch(mesh,shape,m,tag)
 }
 scene.add(g);batches.clear();return g
}
export function visibleSectors(p){
 for(const b of bounded)b.mesh.visible=(p.x-b.x)**2+(p.z-b.z)**2<=b.r
}
export const obstructions=[]
const grid=new Map()
const hash=(x,z)=>x*8192+z
export function solid(x,z,w,d,y0=-15,y1=80){
 if(!(w>0&&d>0&&w<1500&&d<1500&&y1>y0))throw new RangeError('Invalid obstruction '+[x,z,w,d,y0,y1])
 const box=[x-w/2,z-d/2,x+w/2,z+d/2,y0,y1]
 obstructions.push(box)
 // Register a half-meter margin so a walking or shoulder-camera query needs one cell.
 for(let i=Math.floor((box[0]-.5)/8);i<=Math.floor((box[2]+.5)/8);i++)
 for(let j=Math.floor((box[1]-.5)/8);j<=Math.floor((box[3]+.5)/8);j++){
  let h=hash(i,j);if(!grid.has(h))grid.set(h,[])
  grid.get(h).push(box)
 }
 return box
}
export function blocked(x,z,y,r=.24){
 const local=r>.5?obstructions:grid.get(hash(Math.floor(x/8),Math.floor(z/8)))
 if(local)for(const [a,b,c,d,lo,hi] of local)if(x+r>a&&x-r<c&&z+r>b&&z-r<d&&y+.13<hi&&y+1.55>lo)return true
 return false
}
// First time of contact for a camera sphere swept along a boom. Inflate
// the same local boxes as the player, testing each axis in continuous time.
// Only the (at most four) intersected spatial bins need to be inspected.
export function cameraSweep(x,y,z,u,v,w,r){
 const ix=Math.floor(x/8),iz=Math.floor(z/8)
 const ex=Math.floor((x+u)/8),ez=Math.floor((z+w)/8)
 const a=1/(Math.abs(u)<1e-9?1e-9:u),b=1/(Math.abs(w)<1e-9?1e-9:w),c=1/(Math.abs(v)<1e-9?1e-9:v)
 let t=1
 for(let i=Math.min(ix,ex);i<=Math.max(ix,ex);i++)
  for(let j=Math.min(iz,ez);j<=Math.max(iz,ez);j++){
   const boxes=grid.get(hash(i,j))
   if(!boxes)continue
   for(const q of boxes){
    const x0=(q[0]-r-x)*a,x1=(q[2]+r-x)*a
    const z0=(q[1]-r-z)*b,z1=(q[3]+r-z)*b
    const first=Math.max(0,Math.min(x0,x1),Math.min(z0,z1))
    if(first>=t)continue
    const last=Math.min(Math.max(x0,x1),Math.max(z0,z1))
    if(last<first)continue
    const y0=(q[4]-r-y)*c,y1=(q[5]+r-y)*c
    const near=Math.max(first,Math.min(y0,y1))
    if(near<t&&near<=Math.min(last,Math.max(y0,y1)))t=near
   }
  }
 return t
}
export const group=(...children)=>{let g=new T.Group();g.add(...children);scene.add(g);return g}
export function obj(geo,material,x,y,z,shadow=true){
 let mesh=new T.Mesh(geo,material);mesh.position.set(x,y,z);mesh.castShadow=shadow;mesh.receiveShadow=true
 scene.add(mesh);return mesh
}
export function label(x,y,z,w,h,text,fg,bg,ry=0,small='',font='serif'){
 const can=document.createElement('canvas');const scale=Math.min(1,Math.max(.25,w*.265),1.25*w/h);can.width=Math.ceil(1024*scale);can.height=Math.ceil(1024*scale*h/w)
 const ctx=can.getContext('2d');ctx.scale(scale,scale);const H=can.height/scale;ctx.fillStyle=bg;ctx.fillRect(0,0,1024,H);ctx.strokeStyle=fg;ctx.globalAlpha=.7;ctx.lineWidth=3;ctx.strokeRect(11,11,1002,H-22);ctx.globalAlpha=1
 const size=Math.floor(Math.min(850/text.length,H*(small?.49:.68)))
 ctx.fillStyle=fg;ctx.font='bold '+size+'px '+font;ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillText(text,512,H*(small?.406:.535),910)
 if(small){ctx.font='500 '+Math.floor(H*.121)+'px Arial';ctx.fillText(small,512,H*.797,930)}
 const t=new T.CanvasTexture(can);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 const o=obj(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.69}),x,y,z,false);
 if(w>1.629&&h>.309){
  o.material.emissiveMap=t;o.material.emissive.set(0xffebcf)
  let k=w>3.7?.654:.35
  o.material.emissiveIntensity=k*nocturne.value;backlit.push([o.material,k])
 }
 o.rotation.y=ry;o.userData.detail=[x,z,Math.max(25,Math.min(125,w*17))];return o
}
const gltf=new GLTFLoader(),cache={}
const arrivals=[]
let inflight=0
export function model(id,x,y,z,h,ry=0){
 if(id==='painted_wooden_bench'){
  seat(x,y,z,ry,1.256*h,.585*h)
  solid(x,z,Math.max(.433,Math.abs(Math.cos(ry))*1.31*h),Math.max(.433,Math.abs(Math.sin(ry))*1.31*h),y,y+.66*h)
 }
 const args=[id,x,y,z,h,ry]
 arrivals.push(args)
}
export function streamProps(p){
 if(!arrivals.length)return
 let batch=[]
 for(let j=arrivals.length-1;j>=0;j--){
  const [id,x,y,z,h]=arrivals[j]
  const indoor=Math.abs(x)<4.8&&z<0
  const range=indoor?(y>=3.8?6.1:z< -5.6?12.2:12.84):Math.max(18.5,Math.min(38,h*21))
  // Only load deep shop furnishings when approaching the glass or doorway.
  if(z< -3.3&&z>-12&&p.z>7.36&&x>-58&&x<51&&h<1.72)continue
  const d=(p.x-x)**2+(p.z-z)**2+.43*(p.y-y)**2
  if(d<range**2)batch.push([d,j])
 }
 if(!batch.length)return
 batch.sort((a,b)=>a[0]-b[0])
 const pending=new Set()
 for(const [,j]of batch){
  const id=arrivals[j][0]
  if(!cache[id]&&inflight>=5)continue
  const fresh=!cache[id];if(fresh)inflight++
  pending.add(j)
  placeModel(...arrivals[j]).catch(err=>console.error('Unable to stream '+id,err)).finally(()=>{if(fresh)inflight--})
 }
 for(const j of Array.from(pending).sort((a,b)=>b-a))arrivals.splice(j,1)
}
// These two small glass parts would independently enable a full extra
// transmission pass, even if an exterior wall hides them from the eye.
// The lamp is opal glass and the camera has a dark multicoated objective.
const objective=new T.MeshPhysicalMaterial({color:0x24404b,clearcoat:.96,clearcoatRoughness:.095,metalness:.26,roughness:.116,iridescence:.91,iridescenceIOR:1.433})
const opal=new T.MeshStandardMaterial({color:0xfff7d5,emissive:0xffb957,emissiveIntensity:.237,transparent:true,opacity:.332,depthWrite:false,roughness:.414})
async function loadProp(id){
 const file='assets/runtime/'+id+'.glb',pack=modelChunks(file)
 if(!pack)return retryAsset('./'+file,url=>gltf.loadAsync(url))
 const raw=new Uint8Array(pack.bytes)
 let offset=0
 for(let i=0;i<pack.parts.length;i+=4){
  const batch=await Promise.all(pack.parts.slice(i,i+4).map(part=>retryAsset(part,async url=>{
   const r=await fetch(url)
   if(!r.ok)throw Error('Model part unavailable '+url)
   return new Uint8Array(await r.arrayBuffer())
  })))
  for(const part of batch){raw.set(part,offset);offset+=part.length}
 }
 if(offset!==raw.length)throw Error('Incomplete model '+id)
 return gltf.parseAsync(raw.buffer,'./assets/runtime/')
}
async function placeModel(id,x,y,z,h,ry=0){
 const asset=await (cache[id]??=loadProp(id))
 let o=asset.scene.clone();if(id==='exterior_aircon_unit'&&o.children.length===2)o.remove(o.children[x<0?0:1])
 o.rotation.y=ry;o.updateMatrixWorld()
 let bb=new T.Box3().setFromObject(o,true),dim=bb.getSize(v()),center=bb.getCenter(v()),k=h/dim.y
 // The painted bench top sits at 75% of its original height.
 if(id==='painted_wooden_bench'){
  o.scale.y=.78
  y+=bb.min.y*k*.22
 }
 o.scale.multiplyScalar(k);o.position.set(x-center.x*k,y-bb.min.y*k,z-center.z*k)
 o.traverse(n=>{
  if(!n.isMesh)return
  if(n.material.transmission>0)n.material=id==='Camera_01'?objective:opal
  n.castShadow=n.material!==opal;n.receiveShadow=true
 })
 o.name='Prop • '+id;o.userData.detail=[x,z,Math.max(h*21,17)];scene.add(o);propBound(o);sun.shadow.needsUpdate=true;return o
}
// Only the closest high-impact practicals participate in forward shading. Keeping the same
// number of lights avoids a new material program when an investigation stages its evidence.
const practicals=new Set()
const bulbs=Array.from({length:4},()=>{const l=new T.PointLight(0xffe1a2,0,.01,2);scene.add(l);return l})
export function light(x,y,z,hex,i=6,d=6){
 const l={position:v(x,y,z),hex,i,d,removeFromParent:()=>practicals.delete(l)}
 practicals.add(l);return l
}
export function lightPool(p){
 const candidates=[]
 for(const lamp of practicals){
  let dist=lamp.position.distanceToSquared(p)
  if(dist<22*22){lamp.rank=dist/Math.sqrt(lamp.i);candidates.push(lamp)}
 }
 candidates.sort((a,b)=>a.rank-b.rank)
 for(let i=0;i<bulbs.length;i++){
  const lamp=candidates[i],l=bulbs[i]
  if(lamp){l.position.copy(lamp.position);l.color.set(lamp.hex);l.intensity=lamp.i;l.distance=lamp.d}
  else l.intensity=0
 }
}

export function occludes(x,z,y){
 const local=grid.get(hash(Math.floor(x/8),Math.floor(z/8)))
 if(local)for(const [a,b,c,d,lo,hi] of local){
  if(x>a&&x<c&&z>b&&z<d&&y<hi&&y>lo)return true
 }
 return false
}
