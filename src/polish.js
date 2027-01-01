// Glazed stone floors. Trace the shallow reflection of the actual strip lights
// and windows in world space. The lobe broadens with distance from the viewer.
import {material,nocturne} from './engine.js'
const tile=material('porcelain',{roughness:.312,metalness:.038})
tile.onBeforeCompile=s=>{
 s.uniforms.afterDusk=nocturne
 s.vertexShader='varying vec3 finishPt;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
    finishPt=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;`)
 s.fragmentShader='varying vec3 finishPt; uniform float afterDusk;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 pt=finishPt;
 vec3 ray=reflect(normalize(pt-cameraPosition),vec3(0.,1.,0.));
 vec2 cell=pt.xz/.654;
 vec2 seam=abs(fract(cell+.5)-.5);
 vec2 sAA=fwidth(cell)*.522;
 vec2 mortar=1.-smoothstep(.004-max(sAA,vec2(.0005)),.008+max(sAA,vec2(.0005)),seam);
 float joint=max(mortar.x,mortar.y);
 float grain=fract(sin(dot(floor(cell),vec2(12.67,78.23)))*27438.684);
 float film=.91+.14*grain;
 float fre=pow(1.-clamp(ray.y,0.,1.),1.45);
 float scuff=sin(pt.x*20.713+sin(pt.z*12.31))*cos(pt.z*39.44+.17*sin(pt.x*27.));
 float sheen=(.64-.24*grain+scuff*.023)*fre+.16;
 vec3 window=vec3(.0),sky=vec3(.038,.084,.096);
 vec3 mirrorRay=ray+vec3(.001*scuff,.002*scuff+.004*(grain-.5),-.001*scuff);
 vec3 screen=pt+mirrorRay*((40.402-pt.z)/max(.01,mirrorRay.z));
 bool station=pt.x>87.&&pt.x<131.&&pt.z>25.&&pt.z<42.;
 if(station){
   vec2 q=pt.xz+mirrorRay.xz*(2.845/max(.032,mirrorRay.y));
   vec2 grid=abs(vec2(fract((q.x-90.131)/3.791+.5)-.5,(q.y-31.931)/3.791))*3.791;
   float band=1.-smoothstep(.72,1.123,grid.y);
   float weight=1.-smoothstep(18.,28.,abs(q.x-109.));
   float a=.05+.014*min(33.,distance(cameraPosition,pt));
   float strip=1.-smoothstep(.106-a,.167+a,grid.x);
   float diffuse=1.-smoothstep(.103,.873+2.*a,grid.x);
   float aisle=1.-smoothstep(1.021,1.628,abs(pt.z-31.932));
   window+=vec3(.47,.893,.817)*weight*band*(strip*.316+diffuse*.116)*aisle;
   float face=(1.-smoothstep(4.918,5.927,abs(screen.x-95.28)))*(1.-smoothstep(1.176,1.732,abs(screen.y-2.417)));
   if(mirrorRay.z>0.&&pt.z>33.4&&pt.x<102.2){
    window+=face*vec3(.091,.302,.45)*(.6+.4*sin(10.*screen.x));
   }
   if(pt.z>33.516&&pt.x<102.2)outgoingLight*=.414;
   outgoingLight*=mix(vec3(.891,.98,1.01),vec3(.677,.86,.705),aisle);
 }else{
   vec3 src=pt+mirrorRay*((-107.871-pt.z)/max(.041,mirrorRay.z));
   vec2 cut=abs(vec2(src.x-40.68,src.y-5.681));
   float w=(1.-smoothstep(7.473,9.,cut.x))*(1.-smoothstep(1.55,2.92,cut.y));
   w*=.417+.583*smoothstep(.039,.198,abs(fract((src.x-40.601)/1.306+.5)-.5));
   window+=w*vec3(.224,.368,.452)*(1.-.718*afterDusk);
   vec2 q=pt.xz+mirrorRay.xz*(3.908/max(.032,mirrorRay.y));
   vec2 grid=abs(fract((q-vec2(40.,-115.))/4.+.5)-.5)*4.;
   window+=vec3(.465,.611,.612)*.314*(1.-smoothstep(.571,1.271,grid.x))*(1.-smoothstep(.072,.469,grid.y));
 }
 outgoingLight=outgoingLight*film+(window+sky*.426)*sheen;
 outgoingLight*=1.-joint*.469;
 #include <opaque_fragment>`)
}
tile.customProgramCacheKey=()=>'glazed-plaza-06'
