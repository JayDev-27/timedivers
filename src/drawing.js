// Small parametric surface library for the principal cast. Artist measurements
// are millimetres. Local +Z is forward. A sheet can be a shirt panel, an ear,
// the rolled edge of a collar or the front and underside of a lock of hair.
import * as T from 'three'
import {sun,skyLight,nocturne} from './engine.js'
export {T}
export const vector=(...a)=>new T.Vector3(...a),pi=Math.PI
export const {sin,cos,pow,abs,min,max,sqrt}=Math
export const clamp=(n,a=0,b=1)=>min(b,max(a,n)),mix=(a,b,t)=>a+(b-a)*t
export const fade=(a,b,t)=>{const k=clamp((t-a)/(b-a));return k*k*(3-2*k)}
export const color=c=>c?.isColor?c:new T.Color(c)
export const tint=(c,v)=>color(c).clone().multiplyScalar(v)
export const gradient=(a,b,t)=>color(a).clone().lerp(color(b),clamp(t))
export const gauss=(x,w)=>Math.exp(-x*x/(w*w))
export function part(parent,name,x=0,y=0,z=0){
 const item=new T.Group()
 item.name=name;item.position.set(x,y,z)
 if(parent)parent.add(item)
 return item
}
export function curve(samples,t){
 const end=samples.length-1,index=clamp(t)*end,k=min(end-1,Math.floor(index)),a=index-k
 const p=samples[max(0,k-1)],q=samples[k],r=samples[k+1],s=samples[min(end,k+2)]
 return q.map((y,i)=>y+.5*a*((r[i]-p[i])+a*(2*p[i]-5*y+4*r[i]-s[i]+a*(3*(y-r[i])+s[i]-p[i]))))
}
export function section(sections,y){
 let j=0
 while(j<sections.length-2&&y>sections[j+1][0])j++
 const p=sections[max(0,j-1)],q=sections[j],r=sections[j+1],s=sections[min(sections.length-1,j+2)]
 let len=r[0]-q[0],k=clamp((y-q[0])/len)
 return q.map((v,i)=>{
  const a=len*(r[i]-p[i])/(r[0]-p[0]),b=len*(s[i]-v)/(s[0]-q[0])
  return mix(v,r[i],k*k*(3-2*k))+k*(1-k)*((1-k)*a-k*b)
 })
}
export function inkMaterial(kind='cloth',options={}){
 // Preserve painted albedo in strong sun and keep a cool shadow colour on
 // the night side. The rim follows the view and the world light.
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.778})
 m.name='Ink / '+kind
 // Light, rim and edge are compiled as constants. Sharing the hair program
 // used to give both partners the rim of whichever one drew first.
 const key=[kind,options.light,options.rim,options.edge,options.glsl,options.pattern].join('|')
 m.customProgramCacheKey=()=>'ink-5-'+key
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{late:nocturne},options.uniforms||{})
  s.vertexShader='varying vec3 brush;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbrush=position;')
  s.fragmentShader='varying vec3 brush;uniform float late;\n'+(options.glsl||'')+'\n'+s.fragmentShader
  if(options.pattern)s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+options.pattern)
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 paintColour=diffuseColor.rgb;
   vec3 naturalLight=clamp(outgoingLight,vec3(0.),2.06*paintColour+.042);
   float nv=max(0.,dot(normal,normalize(vViewPosition)));
   float edge=smoothstep(.055,.406,nv);
   float shape=smoothstep(-.33,.84,dot(normal,vec3(-.52,.53,.69)));
   vec3 reflectance=paintColour*mix(vec3(.739,.775,.923),vec3(1.045,1.038,1.076),shape);
   vec3 pigment=mix(reflectance,naturalLight,${options.light??.278});
   pigment=mix(pigment,pigment*vec3(.418,.505,.684),late*.896);
   float backlit=smoothstep(.11,.984,dot(normal,vec3(.864,.214,.19)));
   pigment+=vec3(.82,.472,.171)*(1.-edge)*backlit*${options.rim??.187};
   pigment*=mix(${options.edge??.714},1.,edge);
   outgoingLight=pigment;
   #include <opaque_fragment>`)
 }
 return m
}
export function sheet(){
 const p=[],c=[],tri=[],weld=[]
 const count=()=>p.length/3
 function add(pos,col){
  const tone=color(col)
  p.push(pos[0],pos[1],pos[2]);c.push(tone.r,tone.g,tone.b)
 }
 function patch(m,n,surface,col,reverse=false,wrap=false){
  const base=count()
  for(let j=0;j<=n;j++){
   for(let i=0;i<=m;i++){
    const u=i/m,v=j/n,point=surface(u,v,i,j)
    add(point,point[3]??(typeof col==='function'?col(u,v):col))
    if(i&&j){
     const a=base+(m+1)*(j-1)+i-1,b=a+1,d=b+m,e=d+1
     if(reverse)tri.push(a,d,b,d,e,b)
     else tri.push(a,b,d,d,b,e)
    }
   }
   if(wrap)weld.push([base+j*(m+1),base+j*(m+1)+m])
  }
 }
 function oval(x,y,z,w,h,d,col,seg=16,rows=10,tilt=0){
  patch(seg,rows,(u,v)=>{
   const a=u*pi*2,b=(v-.5)*pi,r=cos(b),px=w*r*sin(a),py=h*sin(b)
   return [x+px*cos(tilt)-py*sin(tilt),y+px*sin(tilt)+py*cos(tilt),z+d*r*cos(a)]
  },col,false,true)
 }
 function strand(coords,diameter,col,steps=0,sides=6){
  let spans=steps||max(1,coords.length*3-4),frame=[]
  let B
  for(let j=0;j<=spans;j++){
   const v=j/spans,p=curve(coords,v),l=vector(...curve(coords,max(0,v-.002))),h=vector(...curve(coords,min(1,v+.002)))
   const T=h.sub(l).normalize()
   if(!B||abs(B.dot(T))>.962)B=abs(T.z)<.848?vector(0,0,1):vector(0,1,0)
   let A=vector().crossVectors(T,B).normalize()
   B=vector().crossVectors(A,T).normalize()
   const r=typeof diameter==='function'?diameter(v):diameter
   frame.push([p,A,B,r*.5])
  }
  patch(sides,spans,(u,v,i,j)=>{
   const [p,a,b,r]=frame[j],theta=2*pi*u,x=r*sin(theta),y=r*cos(theta)
   return [p[0]+a.x*x+b.x*y,p[1]+a.y*x+b.y*y,p[2]+a.z*x+b.z*y]
  },col,false,true)
 }
 function ring(rows,col,sides=32,levels=0,shift=null){
   const N=levels||max(4,rows.length*2)
   let section=[]
   rows=rows.map(([y,w,d,x=0,z=0])=>[y,w,d,x,z])
   for(let i=0;i<=N;i++)section.push(curve(rows,i/N))
   patch(sides,N,(u,v,i,j)=>{
    const [y,rx,rz,dx=0,dz=0]=section[j],a=2*pi*u
    const point=[dx+sin(a)*rx,y,dz+cos(a)*rz]
    return shift?shift(point,a,v,u):point
   },col,false,true)
 }
 function build(parent,name,material=inkMaterial()){
  if(p.some(n=>!Number.isFinite(n))||c.some(n=>!Number.isFinite(n)))throw Error('Invalid vertex in '+name)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
  geo.setIndex(tri);geo.computeVertexNormals()
  const norm=geo.attributes.normal,v1=vector(),v2=vector()
  for(let [i,j] of weld){
   v1.fromBufferAttribute(norm,i).add(v2.fromBufferAttribute(norm,j)).normalize()
   norm.setXYZ(i,v1.x,v1.y,v1.z);norm.setXYZ(j,v1.x,v1.y,v1.z)
  }
  const mesh=new T.Mesh(geo,material)
  mesh.name=name;mesh.receiveShadow=true;mesh.frustumCulled=true
  if(parent)parent.add(mesh)
  return mesh
 }
 return {patch,oval,strand,ring,build,count}
}
