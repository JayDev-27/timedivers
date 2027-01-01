// The bookkeeper and the reader are based on supplied turnarounds S102
// and S094. These are 3D heads. Expressions stay attached to the curved
// cheeks and brow. No photograph or screen-space face is used.
import {T,vector,pi,mix,cos,sin,max,min,abs,pow,fade,section,clamp,part,inkMaterial,tint,gradient,sheet,gauss} from './drawing.js'
import {haircut} from './locks.js'
const male=[
 [-96,1,58,48],[-93,8,65,42],[-82,20,68,22],[-65,35,75,-9],[-49,50,75.2,-53],[-37,58,74,-76],[-23,66,75,-91],
 [0,73.9,73,-103],[21,76.4,78,-110],[48,77,77,-109],[76,71,69,-99],[94,60,54,-86],[111,39,30,-61],[119,19,7,-37],[122,.5,-13,-15]]
const female=[
 [-84,1,57,50],[-81,10,63,42],[-72,24,67,23],[-60,38,71,-11],[-44,53,71,-59],[-27,64,72,-84],[-14,69,73,-94],
 [0,72.5,72,-101],[24,73,74,-103],[46,72,73,-102],[72,68,67,-98],[93,55,53,-84],[110,34,28,-59],[119,15,5,-35],[121,.5,-12,-15]]

const facePaint=/* glsl */`
uniform float blink,ling,photographer,linkPower,smile,speak,feeling;
uniform vec2 iris;
float band(float x,float w){return 1.-smoothstep(w-.31,w+.35,abs(x));}
float ell(vec2 d,vec2 spans){return 1.-smoothstep(.82,1.,length(d/spans));}
vec3 features(vec3 skin,vec3 q){
 float side=sign(q.x);
 vec2 p=vec2(abs(q.x),q.y);
 float aa=clamp(.54*fwidth(brush.x)+.08,.29,1.1);
 vec3 stroke=mix(vec3(.046,.032,.043),vec3(.024,.017,.035),ling);
 vec3 umber=vec3(.264,.133,.113);
 // Hair shadow. The terminator is feathered at the outer corners.
 float fringe=mix(32.,16.,ling)-photographer*7.+.097*q.x+4.6*sin(q.x*.102)+1.36*sin(q.x*.198);
 skin*=mix(vec3(1.),vec3(.787,.701,.796),smoothstep(fringe-5.,fringe+3.,q.y));
 float heat=ell(p-vec2(44.,-19.),vec2(23.,12.));
 skin=mix(skin,vec3(.903,.31,.274),heat*(.061+.112*ling));
 vec2 eye=p-vec2(mix(34.6,34.,ling),0.);
 float span=18.2+2.1*ling+.95*photographer;
 float u=(eye.x/span)*.5+.5,t=clamp(u,.0,1.);
 float arch=pow(max(.0001,sin(t*3.14159)),.71);
 float incline=mix(2.95,1.075,ling)*(t-.47);
 float fall=mix(6.1,9.81,ling)+1.06*feeling+1.159*photographer;
 float crest=mix(4.39,9.66,ling)+1.47*feeling+1.873*photographer;
 float shut=1.-blink;
 float baseline=incline-.911*arch+blink*arch*smile*2.46;
 float upper=baseline+(crest*arch+1.)*shut;
 float lower=baseline-(fall*arch+.13)*shut;
 float pigment=1.-smoothstep(span-.39,span+aa,abs(eye.x));
 float canthus=max(1.-smoothstep(.01,.27,t),smoothstep(.73,.982,t));
 float white=pigment*smoothstep(lower-aa,lower+aa,eye.y)*(1.-smoothstep(upper-aa,upper+aa,eye.y))*smoothstep(.07,.24,shut);
 vec3 ball=mix(vec3(.958,.979,1.),vec3(.599,.61,.735),smoothstep(upper-4.6,upper-.6,eye.y));
 ball*=1.-.111*canthus;
 vec2 xy=(eye-vec2((iris.x*side*6.)-1.285,.46+iris.y*3.8))/mix(vec2(7.23,8.51),vec2(9.66,11.94),ling);
 float r=length(xy),theta=atan(xy.y,xy.x);
 float stripes=(sin(theta*23.1)+.7*sin(theta*43.2+r*3.))*.051;
 vec3 core=mix(vec3(.098,.179,.266),vec3(.427,.142,.108),ling);
 core=mix(core,vec3(.192,.116,.099),photographer);
 vec3 ray=mix(vec3(.019,.682,1.75),vec3(1.54,.538,.033),photographer);
 core=mix(core,ray,linkPower);
 vec3 ring=core*(.195+1.051*(1.-smoothstep(-.84,.85,xy.y))+stripes);
 ring+=vec3(.108,.195,.211)*pow(max(0.,-xy.y),3.);
 ring=mix(ring,stroke,smoothstep(.713,1.019,r));
 ring=mix(ring,stroke*.339,1.-smoothstep(.267,.425,r));
 ring+=mix(vec3(.073,.145,.23),vec3(.294,.099,.04),ling)*band(r-.69,.067)*smoothstep(.19,.66,-xy.y);
 ring+=ray*band(r-.74,.071)*linkPower;
 ring+=vec3(.61,.822,1.02)*ell(xy-vec2(-.38*side,.28),vec2(.178,.183));
 ring+=vec3(1.,.876,.73)*ell(xy-vec2(.46*side,-.41),vec2(.099,.118));
 ring+=vec3(.83,.876,1.)*ell(xy-vec2(-.136*side,.374),vec2(.042,.044));
 ball=mix(ball,ring,1.-smoothstep(.935,1.056,r));
 skin=mix(skin,ball,white);
 // Lower lid, lashes, short crease and brows have separate control curves.
 float lid=band(eye.y-lower+.36,.51)*pigment*smoothstep(.012,.282,t);
 float lash=band(eye.y-upper-.891,.496+(.893+.533*ling)*t+.354*arch)*pigment;
 float fork=1.-smoothstep(.0,.55,abs(u-1.017)*5.);
 lash=max(lash,band(eye.y-incline-1.86-34.*(u-1.),.915)*fork);
 if(ling>.5)lash=max(lash,band(eye.y-incline+1.1-16.*(u-1.),.667)*fork);
 float crease=band(eye.y-upper-4.65-1.28*arch,.355)*smoothstep(.13,.46,u)*(1.-smoothstep(.752,1.02,u))*shut;
 skin=mix(skin,umber,max(lid*.88,crease*.69));
 skin=mix(skin,stroke,lash);
 float bx=(p.x-12.)/43.,b=clamp(bx,0.,1.);
 float brow=mix(16.4+4.7*b,24.9-2.91*b,ling)+5.35*sin(b*2.852)+feeling*(6.3-4.*b);
 brow+=photographer*(1.44-3.98*b);
 float browSize=(.86+1.11*(1.-b)+.687*sin(b*3.14159))*(1.-.39*ling+.23*photographer);
 skin=mix(skin,mix(stroke,vec3(.082,.057,.068),.73-ling*.611-.52*photographer),band(p.y-brow,browSize)*smoothstep(-.03,.049,bx)*(1.-smoothstep(.87,1.024,bx)));
 // Nose tip, small cast shadow and lower lip glint.
 float tip=p.y+mix(28.8,25.2,ling);
 skin=mix(skin,vec3(.354,.167,.136),ell(vec2(p.x,tip+1.92),vec2(3.72,1.7))*.731);
 skin+=vec3(.19,.144,.122)*ell(vec2(p.x,tip-1.842),vec2(1.23,1.67));
 float mx=p.x/(15.326+smile*3.617),base=-58.9+ling*8.66+photographer*(3.6+.068*q.x*smile)+.539*sin(q.x*.123);
 float my=p.y-base-smile*mx*mx*3.65+.965*(1.-smile)*mx*mx;
 float corners=1.-smoothstep(.867,1.061,mx);
 float gape=(1.-smoothstep(.28,1.,mx))*speak;
 float lip=band(my+gape*3.6,.604+gape*4.35)*corners;
 vec3 openMouth=mix(vec3(.122,.046,.049),vec3(.449,.117,.129),smoothstep(2.1,5.3,-my));
 openMouth=mix(openMouth,vec3(.955,.79,.717),smoothstep(-2.07,-.2,my)*gape*.96);
 skin=mix(skin,mix(umber*.711,openMouth,smoothstep(.05,.5,gape)),lip);
 skin+=vec3(.112,.087,.077)*ell(vec2(p.x,my+4.3+gape*5.),vec2(4.934,.726));
 return skin;
}`
export function portrait(parent,isLing=false,photographer=false){
 const ling=Number(isLing),skull=part(parent,photographer?'Photographer · expression':isLing?'Qiao Ling · expression':'Lu Guang · expression')
 const mask=sheet(),details=sheet()
 const profile=isLing?female:male,base=isLing?0xf2c2ac:photographer?0xefbcaa:0xf0c5b3
 const at=(x,y,z,t,front)=>{
  const nose=gauss(x,isLing?5.86:6.1)*((isLing?10.76:15.46)*gauss(y+(isLing?24.32:27.78),6.437)+6.021*gauss(y+14,21.342))
  const eye=gauss(abs(x)-34,16.7)*gauss(y,10.3)
  const lip=gauss(x,18)*gauss(y+(isLing?50:59),7.248)*2.379
  const zz=z+front*(nose-3.45*eye+lip)
  const n=fade(.1,.9,front)
  let shadow=.68+.32*n
  shadow*=1.-.122*eye
  if(y< -30&&abs(x)<11)shadow*=1.-.203*gauss(x,7)*gauss(y+(isLing?28.6:31.9),3.)
  shadow*=1.-.152*fade(.631,.856,abs(t))*n
  return [x,y,zz,tint(base,shadow)]
 }
 // Denser samples at the nose and eyelids, flatter planes near the temples.
 const rows=122,shape=Array.from({length:rows+1},(_,j)=>section(profile,mix(profile[0][0],profile.at(-1)[0],j/rows)))
 mask.patch(132,rows,(u,v,i,j)=>{
  let a=(u-.5)*pi*2,f=cos(a)
  const [y,rx,n,s]=shape[j],x=rx*sin(a)
  const z=(n+s)*.5+(n-s)*.5*(f>0?pow(f,.679):f)
  return at(x,y,z,sin(a),max(0,f))
 },base,false,true)
 const controls={blink:{value:0},ling:{value:ling},photographer:{value:Number(photographer)},linkPower:{value:0},smile:{value:ling*.48},speak:{value:0},feeling:{value:0},iris:{value:new T.Vector2()}}
 const skin=inkMaterial('portrait',{glsl:facePaint,pattern:'if(brush.z>23.)diffuseColor.rgb=features(diffuseColor.rgb,brush);',uniforms:controls,light:.176,edge:.8,rim:.15})
 const face=mask.build(skull,'Expression mask',skin)
 const border=new T.MeshBasicMaterial({color:0x623f49,side:T.BackSide})
 border.onBeforeCompile=s=>s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*.83;')
 const line=new T.Mesh(face.geometry,border)
 line.name='Jaw line';skull.add(line)
 const dark=isLing?0xab776f:0xb97b71
 for(let s of [-1,1]){
  details.oval(72*s,-7,-3,12,25,12,tint(base,.834),18,16,-s*.26)
  details.oval(77*s,-7,3,6.3,17.8,5.2,dark,16,12,-s*.226)
  details.oval(73*s,-16,4,4.68,9.72,5.1,tint(base,.89))
  details.oval(78*s,-4,6,3.169,10.757,2.344,tint(base,.826),12,10,-s*.31)
  details.oval(75*s,-12,5,2.872,6.781,4.594,tint(base,.782))
  const ear=[[69*s,-24,3],[79*s,-7,2],[81*s,9,-2],[75*s,15,-4],[67*s,9,-.7]]
  details.strand(ear,3.14,tint(base,.98),21)
  details.strand([[72*s,-11,8],[75*s,1,7],[73*s,5,6]],1.86,tint(base,.947))
 }
 details.build(skull,'Ear folds',inkMaterial('skin',{light:.156}))
 const hair=haircut(skull,isLing,photographer)
 function express(t,{blink=0,smile=.281*ling,talk=0,x=0,y=-.14,look=0,link=0}={}){
  controls.blink.value=blink;controls.smile.value=smile;controls.speak.value=talk;controls.feeling.value=look
  controls.iris.value.set(clamp(x,-1,1),clamp(y,-1,1));controls.linkPower.value=link
  hair.sway(t)
 }
 return {skull,express,controls,hair}
}
