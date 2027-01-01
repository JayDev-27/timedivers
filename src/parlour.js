// Furniture and live potted plants in the glazed light court. Positive local
// z points from a chair's back toward the table. Dimensions are in metres.
import {T,v,clamp,pi,texture,instance as I,C,S,B,line,solid,mats,obj,label,model} from './engine.js'
import {seat} from './addresses.js'
import {iron,steel,disk,hoop} from './props.js'
import {stream,buffer,breeze} from './sprigs.js'
import {softShade} from './actor.js'
const honey=0xa27648,sea=0x274946,dark=0x38322d,elm=0x5b3928
const r=stream(249745),base=.256
function ellipse(x,y,z,w,h,d,col,mat='wood'){I('disc',x,y,z,d,h,w,col,mat)}
export function oval(x,z){
 // Edge-banded top with a narrow brass inlay and intersecting metal trestles.
 ellipse(x,.659,z,.941,.056,1.873,elm,'wood')
 ellipse(x,.691,z,.998,.042,1.935,honey,'honey')
 ellipse(x,.711,z,.991,.017,1.929,0xb69b69,'metal')
 ellipse(x,.719,z,.979,.021,1.917,0xffe1a9,'stone')
 for(let s of [-1,1]){
  for(let t of [-1,1]){
   const a=[x+t*.612,.28,z+s*.312],b=[x+t*.474,.646,z-s*.224]
   line(a,b,.019,iron,'metal')
   C(a[0],.288,a[2],.034,.032,0x1a211f,'metal')
   line([x+t*.482,.617,z+s*.219],[x-t*.597,.304,z+s*.096],.012,sea,'metal')
  }
  B(x+.474*s,.626,z,.046,.041,.542,0x4c4a43,'metal')
 }
 solid(x,z,1.707,.859,base,.731)
 softShade(x,.282,z,2.562,1.413,.408)
}
export function easyChair(x,y,z,a,col,wide=1,canSit=true){
 const cs=Math.cos(a),sn=Math.sin(a)
 const p=(u,h,t)=>[x+u*cs+t*sn,y+h,z-u*sn+t*cs]
 const pad=(u,h,t,w,b,d,c,rx=0)=>I('cushion',...p(u,h,t),w,b,d,c,'twill',rx,a)
 const bar=(u,h,t,w,b,d,c,rx=0)=>I('round',...p(u,h,t),w,b,d,c,'honey',rx,a)
 const half=.277*wide
 pad(0,.476,.016,.556*wide,.114,.587,col)
 pad(0,.789,-.291,.545*wide,.642,.119,col,-.137)
 pad(0,.628,-.224,.553*wide,.151,.134,col,-.169)
 bar(0,.376,0,.607*wide,.059,.594,elm)
 bar(0,.769,-.381,.545*wide,.562,.047,elm,-.137)
 for(let s of [-1,1]){
  line(p(s*half,.034,.305),p(s*half,.651,.167),.021,sea,'metal')
  line(p(s*half,.033,-.347),p(s*half,.647,-.216),.02,sea,'metal')
  line(p(s*half,.338,-.282),p(s*half,.33,.238),.018,iron,'metal')
  line(p(s*half,.658,-.242),p(s*half,.658,.231),.014,steel,'metal')
  bar(s*half,.677,-.011,.079,.051,.657,honey,.012)
  for(let t of [-.351,.305])C(...p(s*half,.022,t),.028,.044,dark,'metal')
  C(...p(s*half,.705,.219),.008,.009,0xb28a59,'metal')
 }
 solid(x,z,.671*wide,.639,y,y+1.09)
 softShade(x,y+.004,z,1.159,1.114,.41)
 if(canSit)seat(x,y,z,a,.543*wide,.516)
}
export function buttonBack(x0,z0){
 // Dented leather between the two rows of studs, on a gently raked back.
 const p=[],uv=[],rgb=[],tri=[],W=168,H=44
 for(let j=0;j<=H;j++)for(let i=0;i<=W;i++){
  let t=i/W,w=j/H,a=(t-.5)*2.613,y=.691+w*.781
  let distance=99
  for(let row of [0,1]){
   const b=(a-.094*row)/.291,delta=a-(Math.round(b)*.291+.094*row)
   const d=Math.hypot(delta,(y-.938-row*.274)*1.12)
   distance=Math.min(distance,d)
  }
  const dent=Math.exp(-distance*distance*493)
  const bias=.019*Math.pow(Math.sin(t*pi*9)*Math.cos(w*7.796-.245),2)
  const edge=Math.min(1,Math.sqrt(Math.max(0,1-(clamp((w-.839)/.161))**2)))
  const x=-4.188-(y-.921)*.074+edge*(.119-.078*dent+bias)+.008*Math.sin(45*a)
  p.push(x0-a,y,z0+x+3.943);uv.push(a/1.239,y/1.239)
  const light=(.868-.67*dent)*(.76+.27*w)
  rgb.push(light,light*.884,light*.744)
  if(i&&j){
    const k=j*(W+1)+i
    tri.push(k-W-2,k-1,k-W-1,k-W-1,k-1,k)
  }
 }
 const g=new T.BufferGeometry()
 for(let [k,v,w] of [['position',p,3],['uv',uv,2],['color',rgb,3]])g.setAttribute(k,new T.Float32BufferAttribute(v,w))
 g.setIndex(tri);g.computeVertexNormals()
 const m=mats.chestnut.clone();m.vertexColors=true;m.roughness=.615
 const mesh=obj(g,m,0,0,0)
 mesh.name='Hand tufted back';mesh.userData.detail=[x0,z0,27]
 for(let k=0;k<2;k++)for(let j=-4;j<=4;j++){
  const y=.938+k*.274,d=x0-.291*j-k*.094,x=z0-.169-(y-.921)*.074
  S(d,y,x,.052,.052,.059,0x51301f,'chestnut')
  S(d,y,x+.021,.017,.018,.017,0x916449,'metal')
 }
}
// A dracaena rosette has arched, tapered leaf strips with a folded midrib.
// Broadleaf shrubs below the stair use the same mesh with shorter internodes.
export function patioGarden(){
 const leaves=buffer()
 function blade(start,azimuth,axis,length,width,fall,colour,twist,round=false){
  let dir=v(Math.cos(azimuth),0,Math.sin(azimuth))
  const side=v(-dir.z,0,dir.x),top=v(0,1,0)
  const c=new T.Color(colour).multiplyScalar(.74+.41*r()),segments=round?6:9
  let prev
  for(let i=0;i<=segments;i++){
   const k=i/segments
   const tip=start.clone().addScaledVector(dir,length*k*(1-axis*.383)).addScaledVector(top,length*k*(axis-fall*k*k*.687))
   const dx=side.clone().applyAxisAngle(dir,twist*k+.135)
   const f=width*Math.pow(Math.max(.004,Math.sin(k*pi)),round?.72:.474)*(1.03-k*.386)
   const n=top.clone().addScaledVector(dir,-axis+2.06*fall*k*k).normalize()
   const cc=c.clone().multiplyScalar((.62+.551*k)*(.987+.069*Math.sin(k*pi)))
   let a=leaves.vertex(tip.clone().addScaledVector(dx,-f),cc,0,k,n.clone().addScaledVector(dx,-.39).normalize())
   leaves.vertex(tip.clone().addScaledVector(n,.22*f),cc.clone().multiplyScalar(1.48),.5,k,n)
   leaves.vertex(tip.clone().addScaledVector(dx,f),cc,1,k,n.clone().addScaledVector(dx,.39).normalize())
   if(i)leaves.index.push(prev,a,prev+1,a,a+1,prev+1,prev+1,a+1,prev+2,a+1,a+2,prev+2)
   prev=a
  }
 }
 function planter(x,z,radius=.28,yt=base,colour=0x82523d){
  const w=radius*2
  I('bowl',x,yt+.211,z,w,.422,w,colour,'aged')
  C(x,yt+.411,z,radius+.017,.077,0xae7857,'aged')
  C(x,yt+.45,z,radius*.903,.01,0x302c25,'stone')
  disk(x,yt+.033,z,radius*.904,.052,0x8a5133,'aged')
  for(let i=0;i<17;i++){
   const a=i*2.4
   let d=Math.sqrt(r())*radius*.85
   S(x+Math.cos(a)*d,yt+.455,z+Math.sin(a)*d,.044,.031,.046,i%2?0x746557:0x5b5348,'stone')
  }
  softShade(x,yt+.005,z,w*1.921,w*1.781,.615)
  solid(x,z,2*radius,2*radius,yt,yt+.551)
  return v(x,yt+.454,z)
 }
 const trunk=planter(1.927,-14.933,.303,base,0x52625a)
 for(let k=0;k<3;k++){
  const top=trunk.clone().add(v(.103+k*.079,1.439+.217*k,-.235+.243*k))
  const mid=trunk.clone().lerp(top,.652).add(v(.077,0,.127))
  line(trunk.toArray(),mid.toArray(),.031,elm,'wood')
  line(mid.toArray(),top.toArray(),.025,0x8b7649,'wood')
  for(let j=0;j<55;j++){
   let a=j*2.399+k,h=j/55
   let origin=top.clone().add(v(.041*Math.cos(a),.193*h,.042*Math.sin(a)))
   let c=[0x628d37,0x7e9d39,0x9eb651,0x97bd54,0x487939,0x47612e][Math.floor(r()*6)]
   blade(origin,a,.431+.985*h,.618+r()*.381,.044+r()*.032,1.998-.92*h,c,(r()-.5)*1.671)
  }
 }
 function fig(x,z,y,scale){
  const o=planter(x,z,.236*scale,y)
  const root=o.clone().add(v(-.062,1.179*scale,.059))
  line(o.toArray(),root.toArray(),.028*scale,elm,'wood')
  for(let j=0;j<14;j++){
   const a=j*2.39825,t=(j+.35)/14
   let at=o.clone().lerp(root,.326+t*.674)
   const reach=.11+.316*(1-t)+.123*r()
   let branch=at.clone().add(v(reach*Math.cos(a),.243+.263*r(),reach*Math.sin(a)).multiplyScalar(scale))
   line(at.toArray(),branch.toArray(),.011*scale,0x58462b,'wood')
   for(let i=0;i<15;i++){
    const u=(i+.2)/15
    let k=a+(i%2===0?-1:1)*(.479+1.811*r())
    let c=[0x3b753e,0x598443,0x63943e,0x316e42,0x435f34][Math.floor(r()*5)]
    const p=at.clone().lerp(branch,.23+.794*u)
    blade(p,k,r()*1.648-.311,(.16+.202*r())*scale,.062+.053*r(),.94,c,.95-r()*2.15,true)
   }
  }
 }
 fig(-3.229,-14.748,base,1.077)
 fig(2.698,-6.709,base,.908)
 fig(-4.259,-12.021,base,.866)
 fig(1.273,-2.241,3.89,.749)
 const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=s=>{
  s.uniforms.seconds=breeze
  s.vertexShader='uniform float seconds;\n'+s.vertexShader.replace('#include <begin_vertex>','\n#include <begin_vertex>\ntransformed.x+=.0125*uv.y*uv.y*sin(seconds*1.473+position.z*3.91);')
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    float sunlit=max(0.,dot(-normalize(vViewPosition),directionalLights[0].direction));
    outgoingLight+=diffuseColor.rgb*(vec3(.059,.089,.036)+directionalLights[0].color*.29*sunlit);
    #include <opaque_fragment>`)
 }
 const mesh=obj(leaves.build(),m,0,0,0)
 mesh.name='Window plants • dracaena and ficus';mesh.userData.detail=[0,-8,23]
}

// Slender glass-fronted cabinet behind the counter, seen along the stair axis.
export function plateCabinet(){
 const x=-4.461,z=-4.119,y=.256,w=2.194
 const block=(dx,h,d,length,tall,deep,col,mat='wood')=>B(x+dx,y+h,z+d,deep,tall,length,col,mat)
 block(-.224,1.105,0,w,2.193,.039,0x53695d)
 for(let i=0;i<6;i++){
  let h=.11+i*.379
  block(0,h,0,w,.048,.474,i===0||i===5?elm:0x344340)
  block(.223,h,0,w,.025,.029,0x7b6658,'metal')
  if(i===0||i===5)continue
  let n=i===3?4:6
  for(let j=0;j<n;j++){
   let zz=z-1.017+(j+.5)*2.034/n
   if(i===1||i===4){
    let col=[0xdfaa57,0xb76e49,0xcbcb9e,0x637371][(j+i)%4]
    for(let t=0;t<2;t++){
     B(x+.017,y+h+.087+t*.115,zz,.322,.107,.282,col,'flat')
     B(x+.181,y+h+.085+t*.115,zz,.008,.071,.176,0xeadfbc)
     B(x+.19,y+h+.085+t*.115,zz,.008,.021,.115,0x453337)
    }
   }else{
    let width=i===2?.224:.293
    B(x,y+h+.129,zz,.154,.149,width,0x23252e,'metal')
    B(x,y+h+.197,zz,.162,.041,width,steel,'metal')
    C(x+.116,y+h+.126,zz,.081,.118,0x212124,'metal',0,0,pi/2)
    C(x+.174,y+h+.126,zz,.056,.027,0x35454a,'pane',0,0,pi/2)
   }
  }
 }
 block(0,.239,0,w,.289,.488,elm)
 block(0,2.091,0,w+.078,.191,.558,0x45322a)
 for(let j of [-1,0,1])block(.245,1.118,j*1.086,.062,1.86,.053,elm)
 block(.242,1.17,0,w,1.563,.016,0x99b4c6,'clear')
 solid(x,z,.527,w,y,2.416)
 model('standing_picture_frame_01',-4.396,2.438,-4.787,.397,pi/2)
 model('standing_picture_frame_01',-4.384,2.438,-4.314,.317,pi/2)
 for(let i=0;i<4;i++){
  B(-4.431,2.479+.062*i,-3.577,.306,.06,.497,0x7e6441,'honey',0,.148*i)
 }
 // A ribbed fanlight admits broken bands of side light.
 for(let j=0;j<4;j++)B(-3.703+.329*j,2.919,-5.603,.248,.289,.017,0x3e7166,'clear')
 B(-3.19,2.48,-5.611,1.253,.047,.069,0x5f8872,'wood')
 B(-3.19,2.19,-5.612,1.246,.042,.053,0x5f8872,'wood')
 for(let j=0;j<5;j++)B(-3.811+.298*j,2.28,-5.615,.034,.422,.044,0x598472,'wood')
 for(let j=0;j<3;j++)B(-3.59+j*.288,2.261,-5.634,.261,.278,.015,0xc3e0ce,'clear')
 solid(-3.191,-5.611,1.238,.082,2.17,2.577)

}
