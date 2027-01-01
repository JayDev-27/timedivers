// Curved sprays for subtropical street trees. One texture holds four actual
// arrangements of a stem, side branches and vein-striped overlapping leaves.
// The shadow and beauty passes use the same holes between the leaves.
import {T,v,pi,clamp} from './engine.js'

export const stream=n=>()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296)
export const breeze={value:0}
function sprigs(){
 const can=document.createElement('canvas')
 can.width=can.height=1024
 const c=can.getContext('2d')
 for(let i=0;i<4;i++){
  c.save();c.translate((i%2)*512,512+Math.floor(i/2)*512);c.scale(1,-1)
  c.beginPath();c.rect(2,2,508,508);c.clip()
  const r=stream(9711*i+519)
  const jit=n=>n*(r()*2-1)
  let leaves=[]
  function stem(x,y,q,t,u,h,w){
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(q,t,u,h)
   c.strokeStyle='#b2a992';c.lineWidth=w;c.lineCap='round';c.stroke()
  }
  function leaf(x,y,azimuth,L,w,t){
   // Two halves of the lamina lift and catch different amounts of light.
   const bend=jit(.21)*w
   c.save();c.translate(x,y);c.rotate(azimuth)
   const shade=clamp(.69+t*.18+jit(.115),.48,.97)
   const tone=k=>{let l=Math.round(255*clamp(shade*k));return 'rgb('+l+','+l+','+Math.floor(l*.94)+')'}
   const k=r()<.48?.082:-.082
   for(let sign of [-1,1]){
    const g=c.createLinearGradient(0,0,L,bend)
    g.addColorStop(0,tone(.77+k*sign));g.addColorStop(.67,tone(1.+k*sign));g.addColorStop(1,tone(1.19))
    c.beginPath();c.moveTo(0,0)
    c.bezierCurveTo(L*.127,sign*w*.67,L*.51,sign*w*.72+bend,L,bend)
    c.quadraticCurveTo(L*.54,bend*.9-sign*1.8,0,0);c.fillStyle=g;c.fill()
   }
   c.strokeStyle='rgba(255,252,209,.43)';c.lineWidth=.87
   c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.48,bend*.84,L*.86,bend);c.stroke()
   if(w>=32){
    c.strokeStyle='rgba(255,255,225,.2)';c.lineWidth=.69
    for(let a=.16;a<.72;a+=.164){
      c.beginPath();c.moveTo(a*L,bend*a);c.lineTo((a+.117)*L,bend*a+w*.32);c.stroke()
      c.beginPath();c.moveTo(a*L,bend*a);c.lineTo((a+.142)*L,bend*a-w*.28);c.stroke()
    }
   }
   c.restore()
  }
  const centralX=256+jit(39),fronds=7+i%3,skew=jit(35)
  stem(256,2,centralX+skew,226,centralX,423,4.81)
  for(let j=0;j<=fronds;j++){
   const side=j%2?1:-1,t=.064+.847*j/fronds
   const start=256*(1-t)*(1-t)+2*(1-t)*t*(centralX+skew)+t*t*centralX
   const rise=423*t, width=side*(127+Math.sin(3.73*t)*45+jit(23))
   const xEnd=start+width,yEnd=rise+Math.min(421-rise,87+jit(36))
   const dx=xEnd-start,dy=yEnd-rise
   stem(start,rise,start+dx*.537,rise+dy*.203,xEnd,yEnd,2.94)
   const m=6+Math.floor(3*r())
   for(let k=0;k<m;k++){
    const a=.051+.927*(k+jit(.22))/(m-1)
    const x=start+dx*a, y=rise+dy*(.406*a+.594*a*a)
    const angle=Math.atan2(dy*(.406+1.188*a),dx)+side*(k%2?1:-1)*(.925+jit(.45))
    const len=(56+jit(20))*(1.16-.181*a)*(i===3?.884:1)
    leaves.push([x,y,angle,len,len*(.523+jit(.13)),t+a*.24])
   }
   leaves.push([xEnd,yEnd,Math.atan2(dy,dx)+jit(.35),67+jit(10),34+jit(4),.88])
  }
  for(let j=0;j<10;j++){
   const t=j*.113
   leaves.push([centralX,258+t*166,pi/2+(j%2?1:-1)*(.15+jit(.9)),62+jit(18),35+jit(6),.88])
  }
  for(let args of leaves)leaf(...args)
  c.restore()
 }
 const tex=new T.CanvasTexture(can)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2
 return tex
}
export const foliage=new T.MeshLambertMaterial({map:sprigs(),alphaTest:.292,vertexColors:true,side:T.DoubleSide,alphaToCoverage:true})
foliage.onBeforeCompile=s=>{
 s.uniforms.windClock=breeze
 s.vertexShader='uniform float windClock;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec3 at=(instanceMatrix*vec4(position,1.)).xyz;
    float sway=sin(dot(at.xz,vec2(.193,.316))+windClock*1.204);
    float ripple=sin(dot(at,vec3(2.409,4.81,1.567))+windClock*2.741);
    float gust=0.65+0.35*sin(windClock*.67+dot(at.xz,vec2(.55,-.28)));
    transformed+=vec3(.058*sway+.023*ripple,.013*ripple,.027*sway)*clamp(position.y-.25,.06,1.)*gust;`)
 s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',`
     // Branch normals are authored in crown space, independent of the
     // winding of each twig. Both leaf faces receive scattered light.
     vec3 normal=normalize(vNormal);
     float faceDirection=1.;
   `).replace('#include <opaque_fragment>',`
   vec3 nW=normal*mat3(viewMatrix);
   vec3 view=normalize(vViewPosition);
   float rim=1.-abs(dot(view,normal));
   float sunlight=max(0.,dot(-view,directionalLights[0].direction));
   vec3 backlight=pow(sunlight,3.)*directionalLights[0].color*vec3(.219,.145,.044);
   vec3 thru=diffuseColor.rgb*(vec3(.077,.118,.121)+backlight);
   outgoingLight=outgoingLight*.934+thru+rim*rim*diffuseColor.rgb*.125;
   #include <opaque_fragment>`)
}

export function buffer(){
 const p=[],u=[],col=[],index=[],normal=[]
 function vertex(pt,clr,x,y,n){
   p.push(pt.x,pt.y,pt.z);col.push(clr.r,clr.g,clr.b);u.push(x,y)
   normal.push(n.x,n.y,n.z)
   return p.length/3-1
 }
 function build(){
   const g=new T.BufferGeometry()
   for(let [key,a,n] of [['position',p,3],['normal',normal,3],['color',col,3],['uv',u,2]])g.setAttribute(key,new T.Float32BufferAttribute(a,n))
   g.setIndex(index);g.computeBoundingSphere()
   return g
 }
 return {vertex,index,build}
}
// A bent, twisting shoot with a narrow root and broad, drooping tip. Each
// segment follows the twig even when it is seen directly alongside the limb.
export function spray(g,o,a,len,tilt,roll,shade,tile,div,rnd){
 let across=v(-Math.sin(a),0,Math.cos(a)),along=v(Math.cos(a)*Math.cos(tilt),Math.sin(tilt),Math.sin(a)*Math.cos(tilt))
 across.applyAxisAngle(along,roll)
 const normal=across.clone().cross(along).normalize()
 let tipNormal=v(Math.cos(a)*.64,.59+tilt*.56,Math.sin(a)*.64).normalize()
 const twirl=(rnd()-.5)*1.52,w=(.857+rnd()*.23)*len,droop=(.12+rnd()*.411)*len
 const fx=(tile%2)*.5,fy=Math.floor(tile/2)*.5
 let prev
 for(let j=0;j<=div;j++){
   const t=j/div
   let ctr=o.clone().addScaledVector(along,len*t)
   ctr.y+=t*len*.139-droop*t*t
   let lateral=across.clone().applyAxisAngle(along,t*twirl)
   let c=shade.clone().multiplyScalar(.65+.61*t)
   for(let side of [-1,1]){
     const pt=ctr.clone().addScaledVector(lateral,side*w*.5*(div>1&&j===0?.653:1))
     const n=tipNormal.clone().addScaledVector(lateral,side*.5).addScaledVector(normal,.314-.433*t).normalize()
     let id=g.vertex(pt,c,fx+(side>0?.499:.001),fy+.001+t*.498,n)
     if(j&&side===1)g.index.push(prev,prev+1,id-1,prev+1,id,id-1)
     if(side===1)prev=id-1
   }
 }
}
