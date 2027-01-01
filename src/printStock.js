import {T,sheet,inkMaterial,cos,sin,pi} from './drawing.js'

// A small stamp and writing guides printed into the stock. Raised geometry
// here used to sparkle at a grazing angle and cross the reader's fingers.
function makeBacking(){
 const canvas=document.createElement('canvas')
 canvas.width=848;canvas.height=548
 const g=canvas.getContext('2d')
 g.fillStyle='#f5ecdc';g.fillRect(0,0,848,548)
 g.fillStyle='#bcb099'
 g.fillRect(424,98,2,352)
 g.fillStyle='#b2a08c'
 g.font='500 16px sans-serif'
 g.fillText('Y U G U A N G',73,103)
 g.font='11px sans-serif'
 g.fillText('P H O T O   S T U D I O',73,125)
 g.fillStyle='#ccc1ac'
 for(let y of [188,229,270])g.fillRect(506,y,251,1.65)
 for(let i=0;i<6;i++)g.fillRect(73+i*18,151,12,2)
 const t=new T.CanvasTexture(canvas)
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return t
}

// Local occlusion is evaluated in card coordinates, so shadows stay with
// each pad at any camera angle. Lift the moving hand's shadow on release.
const lighting=`
 uniform float pressure;
 float pad(vec2 p, vec2 a, vec2 b, float radius) {
   vec2 axis=b-a;
   float t=clamp(dot(p-a,axis)/dot(axis,axis),0.,1.);
   vec2 delta=p-a-axis*t;
   return 1.-smoothstep(radius*.4,radius*1.5,length(delta));
 }
 float thumbShade(vec2 q) {
   vec2 p=vec2(abs(q.x),q.y);
   float side=q.x<0.?pressure:1.;
   p.y-=q.x<0.?3.:-1.;
   return side*pad(p,vec2(84.6,-41.),vec2(95.,-64.),11.4);
 }
 float fingerShade(vec2 q){
   vec2 p=vec2(abs(q.x),q.y);
   float side=q.x<0.?pressure:1.;
   p.y+=q.x<0.?0.:3.;
   float i=pad(p,vec2(66.,-.4),vec2(86.,-58.),10.);
   float m=pad(p,vec2(83.3,9.),vec2(101.4,-51.),10.);
   float r=pad(p,vec2(101.,6.),vec2(118.,-44.),9.7);
   float heel=pad(p,vec2(91.,-68.),vec2(112.,-61.),21.);
   return side*min(1.,(i+m+r)*mix(.52,1.,smoothstep(-52.,-8.,p.y))+.54*heel);
 }
 vec3 softShadow(float k){return mix(vec3(1.),vec3(.57,.49,.52),.86*k);}
`

export function printStock(holder,map){
 const pressure={value:1},paper=sheet()
 const halfWidth=106,halfHeight=68.5,r=1.93
 const edge=u=>{
   if(u===1)u=0
   const k=Math.floor(4*u),a=(k+Math.min(1,(4*u-k)/.9))*pi*.5
   return [(k===0||k===3?1:-1)*(halfWidth-r)+r*cos(a),
           (k<2?1:-1)*(halfHeight-r)+r*sin(a)]
 }
 for(let front of [true,false]){
   paper.patch(40,1,(u,v)=>{
      const [x,y]=edge(u)
      return [x*v,y*v,front?0:-.6]
   },0xffffff,front,true)
 }
 paper.patch(40,1,(u,v)=>[...edge(u),-.6*(1-v)],0xd4c8b5,false,true)
 const finish=inkMaterial('fibre',{
  uniforms:{pressure},glsl:lighting,rim:.045,
  pattern:'diffuseColor.rgb*=softShadow(brush.z<-.3?thumbShade(brush.xy):fingerShade(brush.xy));'
 })
 finish.map=makeBacking()
 const back=paper.build(holder,'Fibre paper',finish)
 const p=back.geometry.attributes.position,uv=new Float32Array(p.count*2)
 for(let i=0;i<p.count;i++){
  uv[2*i]=.5+p.getX(i)/212
  uv[2*i+1]=.5+p.getY(i)/137
 }
 back.geometry.setAttribute('uv',new T.BufferAttribute(uv,2))
 const mat=new T.MeshBasicMaterial({map,color:0xd4cfc9,polygonOffset:true,polygonOffsetFactor:-.2,polygonOffsetUnits:-1})
 mat.customProgramCacheKey=()=>'print-emulsion-v1'
 mat.onBeforeCompile=s=>{
  s.uniforms.pressure=pressure
  s.fragmentShader=lighting+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    vec2 onCard=(vMapUv-.5)*vec2(-199.,112.)+vec2(0.,3.);
    // Compensate for the film curve already present in the captured JPEG.
    diffuseColor.rgb=pow(diffuseColor.rgb,vec3(1.064))*vec3(.866,.894,.917);
    diffuseColor.rgb*=softShadow(thumbShade(onCard));
  `)
 }
 const emulsion=new T.Mesh(new T.PlaneGeometry(199,112),mat)
 emulsion.position.set(0,3,-.68);emulsion.rotation.y=pi
 holder.add(emulsion)
 return {emulsion,mat,pressure}
}
