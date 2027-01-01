// Line-dried bedding, towels and shirts. Folds get deeper at the hems.
// Garment outlines are meshes. The top edge is pinned at the two clothes pegs.
import {T,pi,v,obj,texture,C,B,line,scene} from './engine.js'
import {breeze,stream} from './sprigs.js'
const cloth=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.924})
const shadow=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide})
function wave(s){
 s.uniforms.windClock=breeze
 s.vertexShader='uniform float windClock;attribute vec3 freedom;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float phase=dot(position.xz,vec2(1.62,2.11));
   float gust=sin(windClock*.792+phase*.233);
   float wave=sin(5.751*uv.y-windClock*3.5+1.61*uv.x+phase)*.027;
   float angle=wave+.069*gust+.035*sin(phase+windClock*1.721);
   transformed+=freedom*angle;
   transformed.y+=freedom.y*.23*abs(gust);
 `)
}
cloth.onBeforeCompile=s=>{
 wave(s)
 s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   float hem=1.-smoothstep(.005,.011,abs(vUv.y-.937));
   float band=1.-smoothstep(.009,.018,abs(vUv.y-.108));
   outgoingLight*=1.-hem*.44-band*.157;
   outgoingLight+=diffuseColor.rgb*.05;
   #include <opaque_fragment>`)
}
cloth.defines={USE_UV:1}
shadow.onBeforeCompile=wave
export function laundry(seed){
 const r=stream(seed),xyz=[],uv=[],colour=[],freedom=[],idx=[]
 const dyes=[0xf3ead4,0x79a6b3,0xb3b09b,0xd18d83,0x365283,0x9c614e,0x69937c,0xe3b192,0x8daec9]
 function clothPanel(x,y,z,w,h,angle,style='sheet',paint=null,peg=true){
  const col=new T.Color(paint??dyes[Math.floor(r()*dyes.length)])
  const sn=Math.sin(angle),cs=Math.cos(angle)
  const xx=v(cs,0,-sn),zz=v(sn,0,cs)
  const folds=2+Math.round(w*2.71),offset=r()*1.71
  const shirt=style==='shirt',towel=style==='towel',count=shirt?16:12
  let u0
  for(let i=0;i<=count;i++){
   const u=i/count,a=u*2-1
   let last
   for(let j=0;j<10;j++){
    const t=j/9
    let side=a*.5*w,drop=t*h
    const broad=Math.abs(a)
    if(shirt){
     if(broad>.676){
      side=Math.sign(a)*w*(.35+(broad-.676)*(.759-.131*t))
      drop=h*(.047+.612*(broad-.676)+t*.239)
     }else{
      drop+=h*(1-t)*(.048*Math.abs(a)+.061*Math.exp(-a*a*51))
      side*=1.-.077*Math.sin(t*pi)
     }
    }
    const centre=.045*(1-a*a)*Math.max(0,1-1.15*t)
    const diagonal=.036*t*a*Math.sin(offset)
    const bulge=Math.sin(pi*u)*Math.cos(offset)*.094
    const pleat=(.036+.022*t)*Math.cos((u+.036*Math.sin(pi*t))*pi*folds*2+offset)
    const sag=bulge+pleat+.084*t*t-.019*Math.sin(7*t+u*6.5)
    const p=v(x,y-drop-centre-diagonal,z).addScaledVector(xx,side).addScaledVector(zz,sag)
    const light=.82+.092*Math.cos(2*pi*folds*u+offset)+.04*t
    const shade=col.clone().multiplyScalar(light)
    if(towel&&(j===1||j===8))shade.lerp(new T.Color(0xf3dcc9),.621)
    const k=xyz.length/3
    xyz.push(p.x,p.y,p.z);uv.push(u,t);colour.push(shade.r,shade.g,shade.b)
    const flex=drop*drop
    freedom.push(sn*flex,flex*.17,cs*flex)
    if(i&&j)idx.push(k-11,k-10,k-1,k-1,k-10,k)
    last=k
   }
   u0=last
  }
  if(peg)for(let s of [-1,1]){
   const a=s*(shirt?.268:.432)*w
   B(x+cs*a,y-.031,z-sn*a,.031,.119,.043,s===1?0xce8453:0xdbb365,'wood',.114,angle,s*.114)
   B(x+cs*a,y-.037,z-sn*a,.037,.011,.048,0x796d60,'metal',0,angle,s*.114)
  }
 }
 function finish(name,x,z,range=52){
  if(!xyz.length)return
  const g=new T.BufferGeometry()
  for(let [k,arr,w] of [['position',xyz,3],['color',colour,3],['uv',uv,2],['freedom',freedom,3]])g.setAttribute(k,new T.Float32BufferAttribute(arr,w))
  g.setIndex(idx);g.computeVertexNormals()
  let o=obj(g,cloth,0,0,0)
  o.name=name;o.customDepthMaterial=shadow
  o.userData.detail=[x,z,range]
  return o
 }
 return {clothPanel,finish}
}
