// Two image planes of branches projected behind the milk glass. The parallax
// is measured in metres and depends on the position of the viewer. Each
// plane carries an independent depth, leaf density, focus and wind phase.
import {T,pi} from './engine.js'
import {breeze,stream} from './sprigs.js'
function branches(seed,n,near){
 const r=stream(seed),can=document.createElement('canvas')
 can.width=2048;can.height=1024
 const c=can.getContext('2d')
 function leaf(x,y,a,l){
   c.save()
   c.translate(x,y);c.rotate(a)
   const w=l*(.189+r()*.196)
   const paints=near?['#417d35','#6a9132','#74983c','#89ad49','#97b455','#c4c95e']:['#9ea659','#a7b86c','#558448','#7a9a54','#b5b666']
   c.fillStyle=paints[Math.floor(r()*paints.length)]
   c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(w,-l*.689,0,-l);c.quadraticCurveTo(-w*1.438,-l*.425,0,0);c.fill()
   c.restore()
 }
 function stalk(x,y,a,l,k,thick){
   const tx=x+Math.sin(a)*l,ty=y-Math.cos(a)*l
   const mx=.5*(x+tx)+(r()-.5)*.18*l,my=.5*(y+ty)+(r()-.5)*.22*l
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(mx,my,tx,ty)
   c.lineWidth=thick;c.strokeStyle=k>3?'#6a6352':'#758246';c.stroke()
   if(k<3){
    for(let j=0;j<7;j++){
     const f=(j+.7)/8
     const ox=(1-f)**2*x+2*f*(1-f)*mx+f*f*tx,oy=(1-f)**2*y+2*f*(1-f)*my+f*f*ty
     const length=(near?32:21)*(.412+r()*.91)
     leaf(ox,oy,a+(j%2?1:-1)*(.44+.981*r()),length)
     if(j%2===0)leaf(ox,oy,a+(r()-.5)*.799,length*.717)
    }
   }
   if(!k)return
   stalk(tx,ty,a-.706+r()*.646,l*(.619+r()*.243),k-1,Math.max(.84,thick*.732))
   stalk(tx,ty,a+.227+r()*.534,l*(.589+r()*.231),k-1,Math.max(.84,thick*.625))
   if(k>1&&r()<.379)stalk(mx,my,a+r()*1.854-.927,l*.683,k-1,Math.max(.6,thick*.531))
 }
 for(let i=0;i<n;i++){
   const x=1805*(i+.381+.772*r())/n+40
   const low=i%5!==2,angle=(r()-.5)*1.427+(low?0:pi)
   const h=(.55+1.24*r())*(near?146:168)
   stalk(x,low?1082:-84,angle,h,near?6:6,near?4:6)
 }
 const t=new T.CanvasTexture(can);t.colorSpace=T.SRGBColorSpace
 t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter
 return t
}
export function courtGlass(){
 const m=new T.MeshBasicMaterial({color:0xfff7e2,toneMapped:false})
 const far={value:branches(9174,18,false)},near={value:branches(917,13,true)}
 m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{nearLayer:near,farLayer:far,windClock:breeze})
   s.vertexShader='varying vec3 atGlass;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    atGlass=(modelMatrix*vec4(position,1.)).xyz;`)
   s.fragmentShader='varying vec3 atGlass; uniform float windClock;uniform sampler2D nearLayer,farLayer;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 dv=(atGlass-cameraPosition)/max(.34,abs(cameraPosition.z-atGlass.z));
     vec2 p=(atGlass.xy+vec2(0.,-2.291))*vec2(.067,.187);
     vec2 drift=dv.xy*vec2(.049,.097);
     float wind=.175*sin(windClock*.591)+.372*sin(windClock*1.841+p.x*19.)+.21*sin(windClock*2.701+p.y*15.);
     vec4 fogLeaf=texture2D(farLayer,.5+p+drift*1.132+vec2(.007,.004)*wind,1.54);
     vec4 sharpLeaf=texture2D(nearLayer,.5+p+drift*.39+vec2(.004,.0012)*wind,.377);
     float gradient=smoothstep(.2,4.1,atGlass.y);
     vec3 sky=mix(vec3(.97,1.,.886),vec3(.737,.868,1.194),gradient);
     float brightness=smoothstep(.16,1.327,outgoingLight.g);
     // Let the skyline show through the top, and keep the lower foliage
     // dark enough to silhouette a shoulder against the garden.
     float low=1.-smoothstep(.531,2.19,atGlass.y);
     float rim=smoothstep(1.563,4.983,abs(atGlass.x));
     vec3 hedge=mix(vec3(.364,.503,.24),vec3(.038,.123,.096),low);
     vec3 c=mix(sky,hedge,clamp(.756*low+.158*rim,0.,1.));
     vec3 cluster=vec3(.032,.068,.041)+fogLeaf.rgb*(.76-.49*low);
     c=mix(c,cluster,.946*pow(fogLeaf.a,.79));
     c=mix(c,sharpLeaf.rgb*(.932-.471*low)+vec3(.021,.046,.018),.98*sharpLeaf.a);
     outgoingLight*=c*(.745+.673*brightness);
     #include <opaque_fragment>`)
 }
 return m
}
