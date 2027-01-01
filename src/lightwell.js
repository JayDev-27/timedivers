// Local lighting volume between the glass and the darkroom. A second bounce from the
// rear light court projects its steel window grid. The world-space mask stays on the floor
// and upholstery as the viewer walks by. Radiance is added before display mapping.
export const lightWell= /* glsl */ `
uniform mat4 eyeToWorld;
uniform float afternoon;
float reveal(vec2 q){
 float side=smoothstep(-4.8,-4.5,q.x)*(1.-smoothstep(4.46,4.81,q.x));
 side*=smoothstep(.3,.51,q.y)*(1.-smoothstep(4.37,4.614,q.y));
 vec3 b=abs(vec3(fract(q.x/.96+.5)-.5,q.y-1.434,q.y-3.661));
 float muntin=min(min(b.x,b.y),b.z);
 float soft=.03+.38*fwidth(q.x)+.48*fwidth(q.y);
 float shadows=.042+.958*smoothstep(.018,.048+soft,muntin);
 // Broad soft clusters in the projected foliage, limited to the edges of the glazing.
 float g=.5+.24*sin(q.x*4.87+q.y*2.31)+.18*sin(5.99*q.y-5.42*q.x)*cos(9.2*q.x)+.137*sin(q.y*14.+q.x*13.6);
 float edge=smoothstep(.79,2.931,abs(q.x))+.76*(1.-smoothstep(.97,2.255,q.y));
 float dapple=1.-min(.84,edge*(1.-smoothstep(.258,.602,g)));
 return side*shadows*dapple;
}
vec2 paneCoord(vec3 at){
  float u=at.z+15.786;
  return at.xy+vec2(-.37,.758)*u;
}
vec3 westernLight(vec3 col,vec3 eye,vec3 P){
 vec3 diff=P-eye;
 vec3 normal=cross(dFdx(P),dFdy(P));
 vec3 N=normal*inversesqrt(max(dot(normal,normal),1.e-22));
 // Project the panes of the green shop front onto the counter, floor,
 // and cabinet. Their transoms break the lit band and the open doors let
 // a wider pool through. Use linear luminance before tone mapping.
 float box=smoothstep(-4.93,-4.553,P.x)*(1.-smoothstep(4.547,4.923,P.x))*
           smoothstep(-6.079,-5.518,P.z)*(1.-smoothstep(-.027,.153,P.z))*
           smoothstep(.181,.298,P.y)*(1.-smoothstep(3.253,3.727,P.y));
 vec2 front=P.xy-vec2(.669,.403)*P.z;
 float h=front.y;
 float mask=smoothstep(1.04,1.194,h)*(1.-smoothstep(2.29,2.657,h));
 mask*=smoothstep(.025,.09,abs(h-2.281));
 float mullion=abs(fract((front.x+.553)*1.195+.5)-.5);
 mask*=smoothstep(.032,.081,mullion);
 float entrance=smoothstep(.34,.49,front.x)*(1.-smoothstep(2.056,2.218,front.x));
 float port=box*mix(mask,1.-smoothstep(2.603,2.757,h),entrance);
 port*=smoothstep(-4.56,-4.337,front.x)*(1.-smoothstep(4.542,4.722,front.x));
 float pickup=max(dot(N,normalize(vec3(.569,.388,1.))),0.);
 float lum=dot(col,vec3(.23,.62,.15));
 vec3 shade=mix(vec3(.612,.771,.914),vec3(.921,1.,1.008),smoothstep(.11,.947,lum));
 vec3 gain=vec3(1.41,1.135,.681)*(.012+col*3.59);
 gain*=mix(.195,1.,smoothstep(.032,.19,lum))*(.558+.473*max(0.,N.y));
 col=mix(col,col*shade,box*afternoon)+afternoon*port*(.216+pickup)*gain;
 // The light only falls on the surfaces facing the window.
 float u=P.z+15.784;
 float coverage=smoothstep(-.08,.16,u)*(1.-smoothstep(3.881,6.37,u))
                *smoothstep(-4.74,-4.457,P.x)*(1.-smoothstep(4.537,4.811,P.x))
                *(1.-smoothstep(3.91,4.658,P.y));
 float diffuse=clamp(dot(N,normalize(vec3(-.37,.758,-1.))),0.,1.);
 float amount=reveal(paneCoord(P))*coverage*diffuse;
 float leather=smoothstep(-15.684,-15.358,P.z)*(1.-smoothstep(-14.229,-14.023,P.z))
   *(1.-smoothstep(1.428,1.633,abs(P.x+.497)))*smoothstep(.349,.473,P.y)*(1.-smoothstep(1.41,1.663,P.y));
 float back=1.-smoothstep(.028,.723,diffuse);
 col*=mix(vec3(1.),vec3(.924,.716,.659),leather*back);
 float raking=pow(max(0.,1.-abs(dot(N,normalize(diff)))),3.);
 col+=vec3(.107,.079,.051)*raking*leather*(.19+.81*afternoon);
 // A softer ground shadow sits under the oval top and behind the sofa.
 float floorOnly=1.-smoothstep(.291,.37,P.y);
 float tableDistance=length((P.xz-vec2(-.497,-13.221))*vec2(.94,1.939));
 float shadow=floorOnly*(1.-smoothstep(.421,1.508,tableDistance));
 amount*=1.-shadow*.956;
 col*=1.-shadow*.44;
 col=mix(col,col*vec3(.521,.684,.826),coverage*afternoon*.868);
 // Warm diffuse and a small desaturated sheen on the glaze and leather.
 col+=afternoon*amount*(vec3(1.12,.946,.639)*min(col,vec3(1.))*3.91+vec3(.204,.152,.097));
 vec3 ray=diff/max(.0001,length(diff));
 vec3 den=sign(ray+vec3(.000001))*max(vec3(.00001),abs(ray));
 vec3 nearT=(vec3(-4.801,.265,-15.82)-eye)/den,farT=(vec3(4.727,4.644,-11.017)-eye)/den;
 vec3 a=min(nearT,farT),b=max(nearT,farT);
 float t0=max(0.,max(max(a.x,a.y),a.z));
 float t1=min(length(diff),min(min(b.x,b.y),b.z));
 float span=clamp(t1-t0,0.,14.);
 float fog=0.;
 // Integrate only the segment inside the light well. A fixed pattern avoids temporal noise.
 for(int j=0;j<9;j++){
  vec3 s=eye+ray*(t0+span*(float(j)+.5)/9.);
  vec2 q=paneCoord(s);
  float lit=smoothstep(.013,.12,abs(fract(q.x/.96+.5)-.5))*(1.-smoothstep(4.,4.7,q.y));
  fog+=lit*(1.-smoothstep(-15.79,-10.947,s.z));
 }
 float halo=pow(max(dot(ray,normalize(vec3(-.263,.424,-1.))),0.),3.);
 float haze=clamp(fog*span*.00154*(.81+halo*.95),0.,.385)*afternoon;
 return mix(col,vec3(1.33,1.35,1.067),haze);
}
`

