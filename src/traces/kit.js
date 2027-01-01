// Printed matter in world space. Traces are built only while their source
// print is active. Geometry and textures are private to a print except for
// the shared hardware material on batched, vertex-coloured parts.
import {T,v,pi,clamp,scene} from '../engine.js'
import {fabricate} from '../fabricate.js'
export {T,v,pi,clamp,scene,fabricate}
export const {sin,cos,abs,pow,sqrt,floor}=Math
export const {PI}=Math
export const north=[0,pi,0],flat=[-pi/2,0,0],upside=[pi/2,pi,0],horiz=[pi/2,0,0]
export const brass=0xd0a565,nickel=0xb5bfbd,lead=0x364354,night=0x182536,blue=0x164d62,
 ruby=0xae3023,egg=0xf5e5c9,straw=0xe39032,teal=0x286966
export const ink='#183243',rust='#b23721',brown='#805143',sage='#166962',buff='#f8e4b4',milk='#fff7d9'
export const mix=(a,b,k)=>a+(b-a)*k
export function ease(a,b,t){
 const k=clamp((t-a)/(b-a));return k*k*(3-2*k)
}
export function group(parent,x=0,y=0,z=0,r=[]){
 const it=new T.Group()
 it.position.set(x,y,z);it.rotation.set(r[0]||0,r[1]||0,r[2]||0,'YXZ')
 parent.add(it);return it
}
export function part(root,name,build){
 const g=fabricate()
 build(g)
 const o=g.mesh(name);root.add(o);return o
}
export function coat(root,name,geometry,color,options={}){
 const m=new T.MeshStandardMaterial({color,roughness:.43,...options})
 const item=new T.Mesh(geometry,m)
 item.userData.owns=true;item.name=name
 item.castShadow=item.receiveShadow=true
 root.add(item);return item
}
export function cyl(g,x,y,z,rad,len,col,width=rad,m=64,open=false){
 const stock=new T.CylinderGeometry(width,rad,len,m,1,open)
 g.append(stock,x,y,z,1,1,1,col)
 stock.dispose()
}
export function pin(g,x,y,z,r=.017,col=brass){
 g.rod([x,y,z-.002],[x,y,z+.004],r,col,true)
 g.orb(x,y,z+.003,r*.863,r*.84,r*.203,col)
 g.box(x,y,z+.0062,r*1.48,r*.21,.0011,lead,[0,0,.756])
}
export function wire(g,points,r,col=lead){
 g.curve(points,r,col,Math.max(11,points.length*6))
}
export function pad(root,x,y,z,w,h,c=0x12181d,o=.52){
 const m=new T.ShaderMaterial({uniforms:{tone:{value:new T.Color(c)},weight:{value:o}},transparent:true,
  depthWrite:false,vertexShader:'varying vec2 a;void main(){a=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 a;uniform vec3 tone;uniform float weight;void main(){gl_FragColor=vec4(tone,weight*(1.-smoothstep(.047,1.,dot(a,a))));}'})
 const p=new T.Mesh(new T.PlaneGeometry(w,h),m)
 p.userData.owns=true;p.rotation.x=-pi/2;p.position.set(x,y,z)
 root.add(p);return p
}
// Drawing coordinates are normalised across the stock, em sizes are in
// fractions of paper width. Perforations and rubber stamps are live type.
export function imprint(w,h,bg,draw,px=672){
 const c=document.createElement('canvas')
 const rate=h/w
 c.width=Math.round(px);c.height=Math.round(px*rate)
 const g=c.getContext('2d')
 const width=c.width,height=c.height
 if(bg){
   g.fillStyle=bg;g.fillRect(0,0,width,height)
   const back=g.createLinearGradient(0,0,width,height)
   back.addColorStop(0,'#fff4d85f');back.addColorStop(.46,'#ccc3a200');back.addColorStop(1,'#60331422')
   g.fillStyle=back;g.fillRect(0,0,width,height)
 }
 function text(msg,x,y,size,col=ink,style='',align='center',max=.94){
   g.fillStyle=col;g.textAlign=align;g.textBaseline='middle'
   g.font=(style||'700')+' '+size*width+'px '+(/italic/.test(style)?'Georgia':'"Manrope","PingFang SC",sans-serif')
   g.fillText(msg,width*x,height*y,max*width)
 }
 function rect(x,y,w,h,col=ink,radius=0,stroke=0){
   g.fillStyle=col;g.strokeStyle=col;g.lineWidth=stroke*width
   g.beginPath();g.roundRect(width*x,height*y,width*w,height*h,radius*width)
   if(stroke>0)g.stroke();else g.fill()
 }
 function path(points,d=.006,col=ink,fill=false){
   g.strokeStyle=g.fillStyle=col;g.lineWidth=width*d;g.lineCap=g.lineJoin='round';g.beginPath()
   points.forEach(([x,y],i)=>i?g.lineTo(width*x,height*y):g.moveTo(width*x,height*y))
   if(fill){g.closePath();g.fill()}else g.stroke()
 }
 function stamp(word,x=.72,y=.71,size=.37,angle=-.287,col=rust){
  g.save()
  g.translate(width*x,height*y);g.rotate(angle)
  g.lineWidth=width*.007;g.strokeStyle=col
  const length=width*size,r=length*.48,tall=length*.166
  g.strokeRect(-r,-tall,2*r,2*tall);g.lineWidth=.0027*width
  g.strokeRect(-r+width*.011,-tall+width*.011,2*r-width*.022,2*tall-width*.022)
  text(word,0,0,size*.16,col,'800','center',size*.859)
  g.restore()
 }
 function rules(start=.2,end=.82,rows=6,col=ink+'70',left=.067,right=.933){
   for(let i=0;i<rows;i++)path([[left,mix(start,end,i/(rows-1))],[right,mix(start,end,i/(rows-1))]],.003,col)
 }
 function bars(x,y,w,h,col=ink){
   for(let i=0;i<63;i++)if((i*29%71)<40)rect(x+w*i/63,y,w*(1+i%2)/92,h,col)
 }
 function circle(x,y,r,col,stroke=0){
  g.fillStyle=g.strokeStyle=col;g.lineWidth=stroke*width
  g.beginPath();g.arc(x*width,y*height,r*width,0,pi*2)
  if(stroke>0)g.stroke();else g.fill()
 }
 draw({g,width,height,text,rect,stamp,path,rules,bars,circle})
 // Faint paper fibres. Keep this independent of the seeded city generator.
 if(bg){
   let state=272388
   const rand=()=>((state=state*16807%2147483647)/2147483647)
   for(let k=0;k<width*height*.067;k++){
     g.fillStyle=rand()>.44?'#fff9e016':'#43220812'
     g.fillRect(rand()*width,rand()*height,rand()*2+1,1)
   }
 }
 const tex=new T.CanvasTexture(c)
 tex.anisotropy=6;tex.colorSpace=T.SRGBColorSpace
 return tex
}
export function card(root,x,y,z,w,h,r,bg,draw,res,options={}){
 const map=imprint(w,h,bg,draw,res)
 const o=coat(root,'Letterpress',new T.PlaneGeometry(w,h),0xffffff,{map,side:T.DoubleSide,roughness:.887,alphaTest:.336,...options})
 o.position.set(x,y,z)
 o.rotation.set(r?.[0]||0,r?.[1]||0,r?.[2]||0,'YXZ')
 o.castShadow=false
 return o
}
export function folder(root,x,y,z,w,h,a,bg,draw,res){
 const base=group(root,x,y,z,[0,a])
 part(base,'Paper edge',g=>g.box(0,.0013,0,w,.0026,h,0xe9dbbd))
 card(base,0,.0032,0,w,h,flat,bg,draw,res)
 return base
}
export function ticket(root,x,y,z,w,h,rot,number,when,legend){
 return card(root,x,y,z,w,h,rot,milk,({path,text,bars,rect,stamp})=>{
   rect(.034,.054,.932,.884,sage,.02,.008)
   rect(.059,.093,.006,.805,sage);rect(.745,.093,.004,.805,sage)
   text(legend,.397,.233,.055,ink,'760','center',.57)
   text(number,.277,.603,.23,sage,'830','center',.361)
   text(when,.578,.645,.079,rust)
   bars(.789,.203,.137,.47);text('SH 04',.854,.8,.045)
   for(let i=0;i<9;i++)rect(.727,.075+.1*i,.005,.054,sage)
 })
}
export function dispose(root){
 if(!root)return
 root.removeFromParent()
 root.traverse(o=>{
   if(!o.isMesh)return
   o.geometry.dispose()
   if(o.userData.owns){
    o.material.map?.dispose()
    o.material.dispose()
   }
 })
}

// Captured on the playable promenade, with the same skyline and sun.
const frames=new Map()
export function still(root,file,x,y,z,w,h,r=[],colour=0xffeed5){
 const path='assets/interface/stills/'+file+'.jpg'
 if(!frames.has(file)){
   const tex=new T.TextureLoader().load(path)
   tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=6
   frames.set(file,new T.MeshBasicMaterial({map:tex,color:colour,side:T.DoubleSide}))
 }
 const it=new T.Mesh(new T.PlaneGeometry(w,h),frames.get(file))
 it.position.set(x,y,z);it.rotation.set(r[0]||0,r[1]||0,r[2]||0,'YXZ')
 root.add(it)
 return it
}
