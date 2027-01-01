// Chinese fan palms. Fluted sections form a continuous fan at the base and
// split into individual pendulous tips. The far shape keeps the same anchors.
import {T,scene,v,pi,solid,clamp,texture} from './engine.js'
import {breeze,stream,buffer} from './sprigs.js'

const stem=new T.MeshStandardMaterial({map:texture('assets/materials/japanese_camphor_bark_diff.jpg'),roughness:.887,vertexColors:true})
const leaf=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
leaf.onBeforeCompile=s=>{
 s.uniforms.windClock=breeze
 s.vertexShader='varying float vein;uniform float windClock;\n'+s.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  vein=uv.x;
  vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
  float phase=dot(p.xz,vec2(.76,.483));
  float swing=.7*sin(1.746*windClock+phase)+.31*sin(3.727*windClock+2.*phase);
  float wave=sin(4.128*windClock+dot(p.xz,vec2(3.26,2.61)));
  float bend=uv.y*uv.y;
  transformed+=bend*vec3(.119*swing,.066*wave,.095*swing);
 `)
 s.fragmentShader='varying float vein;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
  float tint=.929+.039*cos(vein*6.28318);
  vec3 albedo=diffuseColor.rgb;
  vec3 incoming=directionalLights[0].direction;
  float translucent=pow(max(0.,dot(incoming,normalize(-vViewPosition))),2.8);
  outgoingLight=tint*(.867*outgoingLight+albedo*(vec3(.124,.198,.203)+vec3(.372,.32,.176)*directionalLights[0].color*translucent));
  #include <opaque_fragment>
 `)
}
const woodBase=0xcab091,straw=0xa18555
const all=[],buds=[[],[]],models=[]
export function palm(x,y,z,scale=1){
 const r=stream((x*13.038+z*67855)*719)
 const o=new T.Object3D()
 o.position.set(x,y,z);o.rotation.y=r()*2*pi
 o.scale.set(scale*(.92+r()*.146),scale*(.94+r()*.13),scale)
 o.updateMatrix()
 solid(x,z,.511*scale,.511*scale,y-.24,y+3.861*scale)
 buds[r()<.52?0:1].push({x,z,matrix:o.matrix.clone()})
}
function petiole(g,a,b,radius,colour,n){
 const side=v().subVectors(b,a).normalize(),across=v(0,1,0).cross(side).normalize(),up=v().crossVectors(side,across)
 let start
 for(let j=0;j<=n;j++){
  let theta=2*pi*j/n,normal=up.clone().multiplyScalar(Math.sin(theta)).addScaledVector(across,Math.cos(theta))
  let ia=g.vertex(a.clone().addScaledVector(normal,radius),colour,0,0,normal)
  g.vertex(b.clone().addScaledVector(normal,radius*.326),colour,.113,.532,normal)
  if(j)g.index.push(ia-2,ia,ia+1,ia-2,ia+1,ia-1)
 }
}
function build(season,far){
 const r=stream(season*731+3721),bark=buffer(),fans=buffer()
 const mature=season?4.624:5.689,lean=season?.327:.749
 const at=t=>v(lean*t*(1.63-.63*t),-.149+t*mature,.257*Math.sin(4.1*t))
 let last
 const m=far?16:63,n=far?7:16
 for(let k=0;k<=m;k++){
   const t=k/m,base=at(t),radius=.178+.067*(1-t)+.149*Math.exp(-t*13.4)+.073*t**6
   const rr=radius*(far?1:(k%2?.934:1.057))
   let first
   for(let j=0;j<=n;j++){
    const a=j*2*pi/n,normal=v(Math.cos(a),0,Math.sin(a)),p=base.clone().addScaledVector(normal,rr)
    const c=new T.Color(woodBase).multiplyScalar((far?1:k%2?.591:1.19)*(1-.322*t**4))
    p.y+=.016*Math.cos(3*a+t*21)
    let i=bark.vertex(p,c,1.23*j/n,t*3.735,normal)
    if(!j)first=i
    else if(k)bark.index.push(last+j-1,i-1,i,last+j-1,i,last+j)
   }
   last=first
 }
 // Old leaf bases forming open triangular scars up the upper stem.
 for(let i=0;i<73;i++){
   const a=i*2.39996,t=.61+.375*i/73,base=at(t)
   let dir=v(Math.cos(a),0,Math.sin(a)),side=v(-dir.z,0,dir.x)
   let c=new T.Color(i%3?0x806444:straw).multiplyScalar(.67+r()*.479)
   if(far&&i%2)continue
   let k=fans.vertex(base.clone().addScaledVector(dir,.166).addScaledVector(side,-.154),c,0,0,dir)
   fans.vertex(base.clone().addScaledVector(dir,.227+.075*(i%4/3)).add(v(0,.28,0)),c,.5,.124,dir)
   fans.vertex(base.clone().addScaledVector(dir,.166).addScaledVector(side,.144),c,1,0,dir)
   fans.index.push(k,k+1,k+2)
 }
 const cnt=season?34:37
 for(let i=0;i<cnt;i++){
  const stage=i/(cnt-1),a=i*2.39996+r()*.562
  const h=(stage<.144?-1.107+stage*3.4:-.539+1.944*stage)+(r()-.5)*.304
  const length=(.99+.564*r())*(season?.88:1)*(stage<.131?.71:1)
  const radius=1.156+r()*.496,side=v(-Math.sin(a),0,Math.cos(a))
  const origin=at(.937+stage*.094)
  const along=v(Math.cos(a)*Math.cos(h),Math.sin(h),Math.sin(a)*Math.cos(h))
  side.applyAxisAngle(along,(r()-.5)*.455)
  const tip=origin.clone().addScaledVector(along,length)
  const rho=.951+.34*r(),fall=.487+.526*r(),bleach=i<3
  let c=new T.Color(bleach?0x906640:[0x8ea449,0x529066,0x7eae58,0x367865,0x91b969][Math.floor(r()*5)])
  c.multiplyScalar(.593+stage*.684)
  if(far&&i%5===1)continue
  petiole(fans,origin,tip,.034,bleach?new T.Color(straw):new T.Color(0x95a359),far?3:5)
  const normal=side.clone().cross(along).normalize()
  let fn=stream(27591+i*911+season)
  const count=far?14:32
  function node(a,t,k,fold,edge,shade){
   const l=radius*(1-.279*a*a)*t
   let tangent=along.clone().multiplyScalar(Math.cos(a*rho)).addScaledVector(side,Math.sin(a*rho))
   const pt=tip.clone().addScaledVector(tangent,l)
   pt.addScaledVector(normal,fold*l*.035)
   const sag=(.171*t*t+edge*fall)*(.97+.183*Math.sin(6.77*a))
   pt.y-=sag
   const n=normal.clone().addScaledVector(side,.48*fold).addScaledVector(tangent,2.211*sag).normalize()
   return fans.vertex(pt,c.clone().multiplyScalar((.741+.48*t)*shade),k,.45+.54*t,n)
  }
  const hinge=fans.vertex(tip,c,0,.41,normal)
  let left=node(-1,.552,0,-1,0,.749)
  for(let j=0;j<count;j++){
    const t=j/count*2-1,w=2/count
    let right=node(t+w,.552,j+1,-1,0,.654)
    let ridge=node(t+.5*w,.556,j+.5,1,0,1.139)
    fans.index.push(hinge,left,ridge,hinge,ridge,right)
    const factor=.839+.206*fn()
    const free=t+w*(.39+.237*fn())
    const end=node(free,factor,j+.53,0,.391+.58*fn(),.8+.41*fn())
    if(far){fans.index.push(left,end,right)}
    else{
     const elbow=node(t+.053*w,(.55+factor)*.5,j+.1,-.21,.154,1.036)
     const bent=node(t+.893*w,(.55+factor)*.5,j+.919,.21,.163,.946)
     fans.index.push(left,elbow,ridge,ridge,elbow,bent,ridge,bent,right,elbow,end,bent)
    }
    left=right
  }
 }
 return [bark.build(),fans.build()]
}
export function palmsReady(){
 for(let i=0;i<buds.length;i++){
  let batches=[]
  for(let far of [false,true]){
    const pair=build(i,far).map((g,j)=>{
     let mesh=new T.InstancedMesh(g,j?leaf:stem,buds[i].length)
     mesh.name=(j?'Palm fans':'Palm trunks')+' • '+i
     mesh.castShadow=!far;mesh.receiveShadow=true;mesh.frustumCulled=false;mesh.visible=false
     scene.add(mesh);return mesh
    })
    batches.push(pair)
  }
  models.push({batches,nodes:buds[i]})
 }
}
const previous=v(1e3,0,0)
export function seaside(p){
 if(p.distanceToSquared(previous)<.984)return
 previous.copy(p)
 for(let {batches,nodes}of models){
  for(let pair of batches)for(let mesh of pair)mesh.count=0
  if(p.z> -15)for(let {x,z,matrix}of nodes){
   const d=(p.x-x)**2+(p.z-z)**2
   if(d>217**2)continue
   for(let mesh of batches[d<36**2?0:1])mesh.setMatrixAt(mesh.count++,matrix)
  }
  for(let pair of batches)for(let mesh of pair){
   mesh.visible=!!mesh.count
   if(mesh.visible)mesh.instanceMatrix.needsUpdate=true
  }
 }
}
