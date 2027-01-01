// Focus is the distance to a plane normal to the viewing direction.
// For the same aperture the blur circle grows with focal length and the
// difference in reciprocal distances. Use the resolved scene depth.
export const optical={
 flux:{value:0},focusMetres:{value:0},pupil:{value:0},exposureCompensation:{value:1}
}
export function setFocus(distance=0,diameter=0,ev=0){
 optical.focusMetres.value=distance
 optical.pupil.value=diameter
 optical.exposureCompensation.value=Math.pow(2,ev)
}
export const lensKernel=/* glsl */`
 uniform float flux,focusMetres,pupil,exposureCompensation;
 float defocus(float z){
    return clamp(.5*pupil*(1./max(.05,focusMetres)-1./max(.05,z))/scaleXY.y,-.018,.018);
 }
 vec3 irisTap(vec2 uv,vec3 src,float z,float radius){
   float coc=abs(radius);
   if(coc<.531*stepUV.y)return src;
   vec2 shift=vec2(stepUV.x/stepUV.y,1.)*coc;
   vec2 dir=vec2(.621,.784);
   vec3 accum=src;
   float total=1.;
   for(int i=0;i<34;++i){
     float r=sqrt((float(i)+.626)/34.);
     dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
     vec2 p=uv+dir*shift*r;
     float plane=viewZ(p),kernel=defocus(plane);
     // Reject the nearer sharp subject when gathering the out-of-focus
     // background. Preserve a separate layer for close foregrounds.
     float slip=stepUV.y*.46;
     float w=smoothstep(coc*r-slip,coc*r+slip,max(.0,sign(radius)*kernel)+slip);
     w=mix(w,1.,1.-smoothstep(.017,.09,abs(plane/z-1.)));
     vec3 spot=texture2D(frame,p).rgb;
     w*=1.+min(1.12,.24*dot(spot,vec3(.22,.71,.07)));
     accum+=w*spot;
     total+=w;
   }
   return mix(src,accum/total,smoothstep(.51,1.69,coc/stepUV.y));
 }
`
