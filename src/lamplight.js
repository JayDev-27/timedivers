// Twenty metres of lamps may hit the same street. Draw the influence volumes
// as a single additive light pass instead of compiling a shader for each count.
// Depth rejects fragments outside a bulb's radius. The neighbouring samples
// reconstruct a surface normal. Small falloff lobes model scattering in humid air.
import {T,v,lampsAtNight,nocturne,camera,renderer,scene} from './engine.js'
const lights=new T.Scene(),pixel=new T.Vector2(),lamp=v(),saved=new T.Color()
const target=new T.WebGLRenderTarget(1,1,{depthBuffer:false,type:T.HalfFloatType})
export const nightpass={afterDark:nocturne,nightLight:{value:target.texture}}
let batch
const projScale=new T.Vector2()
const uniforms={imageDepth:{value:null},perPixel:{value:pixel},scaleXY:{value:projScale},clip:{value:new T.Vector2(camera.near,camera.far)}}
const mat=new T.ShaderMaterial({uniforms,blending:T.AdditiveBlending,premultipliedAlpha:true,side:T.BackSide,transparent:true,depthTest:false,depthWrite:false,
 vertexShader:`
 attribute vec4 energy;
 attribute vec2 lobe;
 varying vec4 source;
 varying vec4 watts;
 varying vec2 beam;
 void main(){
   source=vec4((viewMatrix*vec4(instanceMatrix[3].xyz,1.)).xyz,instanceMatrix[0].x);
   watts=energy;beam=lobe;
   gl_Position=projectionMatrix*vec4(source.xyz+position*source.w*1.121,1.);
 }`,
 fragmentShader:`
 varying vec4 source;
 varying vec4 watts;
 varying vec2 beam;
 uniform vec2 perPixel,scaleXY,clip;
 uniform sampler2D imageDepth;
 vec3 viewPosition(vec2 uv){
   float d=texture2D(imageDepth,uv).x;
   float z=clip.x*clip.y/(clip.y-d*(clip.y-clip.x));
   return vec3(scaleXY*(uv*2.-1.),-1.)*z;
 }
 void main(){
   vec2 uv=gl_FragCoord.xy*perPixel;
   vec3 p=viewPosition(uv);
   vec3 offset=source.xyz-p;
   float r2=dot(offset,offset);
   vec3 ray=normalize(p);
   float closest=dot(source.xyz,ray);
   vec3 closestPoint=ray*closest;
   float impact=distance(closestPoint,source.xyz);
   float air=0.;
   if(beam.y>.0&&closest>0.&&closest<length(p)+.28){
    float blur=beam.y*(.56+.010*closest);
    float q=impact/blur;
    air=(pow(max(0.,1.-q*.41),3.)*.21+.38/(1.+q*q*18.))*smoothstep(0.,1.,closest);
   }
   if(r2>source.w*source.w&&air<.0008)discard;
   float value=0.;
   if(r2<source.w*source.w){
    vec3 dpX=viewPosition(uv+vec2(perPixel.x*.71,0.))-p;
    vec3 dpY=viewPosition(uv+vec2(0.,perPixel.y*.71))-p;
    vec3 normal=normalize(cross(dpX,dpY)+vec3(.0000001));
    float facing=max(0.,dot(normal,normalize(offset)));
    float height=(offset*mat3(viewMatrix)).y;
    float cone=mix(1.,smoothstep(-.68,.44,height/max(.1,sqrt(r2))),beam.x);
    float f=1.-r2/(source.w*source.w);
    value=watts.a*f*f*(.41+.89*facing)*cone/(1.+r2);
   }
   gl_FragColor=vec4(watts.rgb*value,air);
 }`})
function setup(){
 const g=new T.SphereGeometry(1,10,7)
 const n=lampsAtNight.length
 g.setAttribute('energy',new T.InstancedBufferAttribute(new Float32Array(n*4),4))
 g.setAttribute('lobe',new T.InstancedBufferAttribute(new Float32Array(n*2),2))
 batch=new T.InstancedMesh(g,mat,n);batch.frustumCulled=false
 batch.name='Standing lights • practical falloff';lights.add(batch)
}
const pose=new T.Matrix4()
export function illuminate(depth,size){
 if(nocturne.value<.001)return
 if(!batch)setup()
 const w=Math.ceil(size.x/2),h=Math.ceil(size.y/2)
 target.setSize(w,h);pixel.set(1/w,1/h)
 uniforms.imageDepth.value=depth
 const scale=Math.tan(camera.fov*Math.PI/360)
 projScale.set(camera.aspect*scale,scale)
 const inspecting=document.body.classList.contains('looking')
 let count=0;const {energy,lobe}=batch.geometry.attributes
 for(let q of lampsAtNight){
   lamp.set(q.x,q.y,q.z)
   const d=lamp.distanceToSquared(camera.position)
   if(d>107*107||lamp.applyMatrix4(camera.matrixWorldInverse).z>q.range)continue
   let fade=Math.min(1,Math.max(0,(107-Math.sqrt(d))/33))
   // Stay legible when the eye leans up against a luminous object.
   const rim=inspecting?Math.max(.028,Math.min(1,(d-.37)*.18)):1
   fade*=rim
   energy.setXYZW(count,q.col.r*fade,q.col.g*fade,q.col.b*fade,q.power)
   lobe.setXY(count,q.down,q.halo*rim)
   pose.makeScale(q.range,q.range,q.range).setPosition(q.x,q.y,q.z)
   batch.setMatrixAt(count++,pose)
 }
 batch.count=count;batch.instanceMatrix.needsUpdate=energy.needsUpdate=lobe.needsUpdate=true
 renderer.setRenderTarget(target)
 renderer.getClearColor(saved);let a=renderer.getClearAlpha();renderer.setClearColor(0x000000,0)
 renderer.render(lights,camera);renderer.setClearColor(saved,a)
}
