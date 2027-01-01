// Perspective-correct window rooms. Trace through the front of a sealed bay to
// its side, floor, ceiling or back wall. The texture contains only our own sets.
// Physical shops keep their real doors and sightlines.
import {T,material,texture,nocturne,outdoor,skyGain,skyOffset} from './engine.js'
const inputs=/* glsl */`
 varying vec2 windowUV;
 varying vec3 localRay;
 varying vec3 paneSeed;
 varying vec2 glassSize;
`
const header=/* glsl */`
 uniform float dusk,skyOffset;
 uniform sampler2D roomWall,outdoor;
 uniform vec3 skyGain;
 vec3 plate(float tile,vec2 uv){
   vec2 room=vec2(mod(tile,4.),3.-floor(tile*.25));
   vec2 d=vec2(.016,.019);
   return texture2D(roomWall,(room+mix(d,1.-d,clamp(uv,0.,1.)))*.25).rgb;
 }
 float hitLine(float v,float width,float aa){
   return 1.-smoothstep(width-aa,width+aa,abs(v));
 }
 vec3 paintRoom(vec2 uv,vec3 ray,float trade,float tile,float lamp){
   vec3 R=normalize(ray);
   vec3 start=vec3(uv,0.);
   // A wider box than the window itself leaves the reveal visible at grazing angles.
   vec2 side=vec2(.5)+sign(R.xy)*vec2(.694,.747);
   vec2 slope=(side-uv)/(R.xy+vec2(1e-7));
   slope=mix(slope,vec2(1e4),lessThan(abs(R.xy),vec2(.00001)));
   float depth=mix(.962,.723,trade);
   float back=depth/max(.0001,R.z);
   float t=min(back,min(slope.x,slope.y));
   vec3 P=start+t*R;
   vec2 wallP=(P.xy-.5)/vec2(1.388,1.494)+.5;
   float reflected=step(.5,paneSeed.y);
   vec3 rear=plate(tile,wallP);
   vec3 sideWall=plate(tile,vec2(.863-.745*P.z/depth,wallP.y));
   float stave=1.-smoothstep(.008,.026,abs(fract(P.z*4.)-.5));
   vec3 room=rear;
   if(t<back){
     if(slope.x<slope.y){
       room=mix(vec3(.29,.217,.167),sideWall,.683)*(.6+.116*stave);
       room*=mix(vec3(.654,.73,.786),vec3(.957,.869,.803),step(.577,paneSeed.y));
       if(wallP.y<.232)room=mix(vec3(.076,.048,.038),room,.295);
     }else if(R.y<0.){
       vec2 check=floor(P.xz*7.);
       room=mix(vec3(.328,.248,.181),vec3(.211,.148,.106),mod(check.x+check.y,2.));
       room*=.31+.619*P.z;
     }else{
       vec2 cove=abs(vec2(P.x-.5,P.z-.45));
       float strip=(1.-smoothstep(.302,.316,cove.x))*(1.-smoothstep(.024,.04,cove.y));
       room=vec3(.332,.273,.187)+vec3(.994,.766,.574)*strip;
     }
   }
   // A second, nearer depth gives the windowsill its own motion.
   vec2 nearAt=uv+.118*R.xy/max(.017,R.z);
   float sill=1.-smoothstep(.09,.113,nearAt.y);
   vec3 shade=vec3(.091,.059,.036);
   room=mix(room,shade,sill*.868);
   float occlusion=.376+.63*smoothstep(.021,.459,min(wallP.x,1.-wallP.x));
   occlusion*=.641+.412*smoothstep(.01,.341,wallP.y);
   vec3 tint=mix(vec3(.763,.793,.879),vec3(1.05,.883,.704),paneSeed.x);
   float daylight=mix(.349,.768,trade)*(1.-.847*dusk);
   vec3 light=mix(vec3(.694,.825,.998),vec3(1.482,1.042,.583),step(.32,paneSeed.y));
   vec3 glow=light*lamp*dusk*(1.28+.79*smoothstep(.06,.68,uv.y));
   return room*occlusion*(daylight*tint+glow);
 }
`
const glass=/* glsl */`
 vec2 p=windowUV;
 vec2 margin=min(p,1.-p);
 float eyeDist=length(vViewPosition);
 vec2 aa=clamp(.47*fwidth(p),vec2(.00098),vec2(.05));
 float ref=fract(paneSeed.x*8.938+paneSeed.z*2.74);
 float trade=0.;
 float tile=floor(paneSeed.x*4.)+8.;
 if(tile==9.)tile=12.;
 #ifdef RETAIL_GLASS
   tile=floor(paneSeed.z*16.);
   trade=1.;
 #endif
 float lamp=step(mix(.573,.327,trade),ref);
 float blind=step(.69,paneSeed.x)*(1.-trade);
 float shade=step(.617,paneSeed.y)*(1.-trade);
 vec3 room=paintRoom(p,localRay,trade,tile,lamp);
 float ripple=.513+.15*cos(p.x*89.+paneSeed.x*51.)+.247*sin(p.x*51.+p.y*.497);
 float folds=shade*smoothstep(.151,.186,abs(p.x-.5)-.078*sin(piVal*p.y));
 vec3 fabric=mix(vec3(.177,.239,.224),vec3(.403,.251,.172),step(.76,paneSeed.y));
 room=mix(room,fabric*ripple*(.651+1.189*lamp*dusk),folds);
 float strip=fract(p.y*28.);
 float slat=smoothstep(.022,.179,strip)*(1.-smoothstep(.692,.841,strip));
 float divider=blind*smoothstep(.16+ref*.4,.173+ref*.4,p.y);
 slat=mix(slat,.577,smoothstep(.013,.037,aa.y));
 room=mix(room,vec3(.261,.24,.216)*(.717+.837*dusk*lamp),.751*divider*slat);
 vec3 view=normalize(vViewPosition);
 vec3 r=normalize(reflect(-view,normal)*mat3(viewMatrix));
 float fre=pow(1.-clamp(dot(view,normal),0.,1.),3.45);
 vec2 at=vec2(atan(r.z,r.x)*.159154943+skyOffset,asin(clamp(r.y,-1.,1.))*.318309886+.5);
 vec3 sky=texture2D(outdoor,at).rgb*skyGain;
 vec2 path=vec2(dot(r.xz,vec2(.887,.666))*.663+.5,r.y*.791+.451);
 vec3 street=plate(13.+step(.472,paneSeed.y),vec2(fract(path.x+.046*paneSeed.x),path.y));
 float openSky=smoothstep(.026,.397,r.y);
 vec3 reflection=mix(street*.739+vec3(.04,.065,.081),sky*.678+vec3(.042,.062,.091),openSky);
 reflection*=1.-.716*dusk;
 float veil=(.143+.581*fre)*(1.-trade*.253);
 vec3 window=room*(.916-fre*.576)+reflection*veil+vec3(.014,.021,.028);
 window+=.072*outgoingLight;
 // Inset contact, a thin glazing bead and a set of operable sashes.
 vec2 wd=vec2(.04,.043)/max(glassSize,vec2(.574));
 float border=max(hitLine(margin.x,wd.x,aa.x),hitLine(margin.y,wd.y,aa.y));
 float bar=hitLine(p.y-mix(.679,.803,trade),wd.y*.613,aa.y);
 float split=hitLine(p.x-.5,wd.x*.635,aa.x);
 float pair=hitLine(abs(p.x-.5)-.239,wd.x*.579,aa.x);
 split=mix(split,pair,step(.602,paneSeed.x));
 border=max(max(split,bar),border);
 float rim=smoothstep(.0,.104,min(margin.x,margin.y));
 window*=.668+.332*rim;
 vec3 jamb=mix(vec3(.058,.069,.066),vec3(.407,.414,.356),step(.463,paneSeed.x));
 vec3 frameColor=jamb*mix(.624,1.21,step(.331,paneSeed.y))*(.832+.927*outgoingLight-.413*dusk);
 float distanceFade=1.-smoothstep(38.,96.,eyeDist);
 vec3 farGlass=reflection*.116+vec3(.026,.042,.05)+lamp*dusk*vec3(.372,.264,.158);
 outgoingLight=mix(mix(farGlass,window,distanceFade),frameColor,border);
 #include <opaque_fragment>
`
export function windowRooms(){
 const roomWall={value:texture('./assets/runtime/window-rooms.jpg')}
 for(let n of ['bay','showcase']){
  const m=material(n,{roughness:.309})
  if(n==='showcase')m.defines={RETAIL_GLASS:1}
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{dusk:nocturne,roomWall,outdoor,skyOffset,skyGain})
   s.vertexShader=inputs+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    mat4 pane=modelMatrix*instanceMatrix;
    vec3 origin=pane[3].xyz;
    vec3 ray=(pane*vec4(position,1.)).xyz-cameraPosition;
    vec3 I=pane[0].xyz,K=pane[2].xyz;
    bool turns=length(I)<length(K);
    vec3 x=turns?-K:I,z=turns?I:K;
    float side=sign(turns?normal.x:normal.z);
    windowUV=vec2((turns?-position.z:position.x)*side,position.y)+.5;
    if(side==0.)windowUV.x=0.;
    glassSize=vec2(length(x),length(pane[1].xyz));
    localRay=vec3(dot(ray,normalize(x))*side,ray.y*glassSize.x/glassSize.y,abs(dot(ray,normalize(z))));
    paneSeed=fract(origin.xzy*.7631+origin.zyx*.3219);
    #ifdef RETAIL_GLASS
      paneSeed.z=instanceColor.r;
    #endif
   `)
   s.fragmentShader=inputs+header+s.fragmentShader.replace('#include <opaque_fragment>',glass.replace('piVal','3.14159'))
  }
  m.customProgramCacheKey=()=>n+'-interior'
 }
}
