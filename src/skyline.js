// Outer islands behind Egret Ward. The ridge rises gradually out of sea haze. A separate
// building pass allows a broken skyline with a lower contrast than the walkable streets.
import {stream} from './sprigs.js'
import {T,scene,rand,pi,v,B,C,flush,material,mats,instance as I} from './engine.js'
const glow={value:new T.Color(0xd4d9d9)},deep={value:new T.Color(0x516d77)},sunAngle={value:.4},night={value:0}
const uniforms={air:glow,ink:deep,twilight:night,sunAngle}
const end=`
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`
const fog=`
 uniform vec3 air,ink;
 uniform float twilight,sunAngle;
 varying vec3 P;
 vec3 soften(vec3 c){
   float z=max(0.,length(cameraPosition-P)-130.);
   float veil=clamp(.119+.624*(1.-exp(-.00312*z))+.157*exp(-.044*max(0.,P.y)),0.,.951);
   vec3 direction=normalize(P-cameraPosition);
   return mix(c,air*(1.+.13*max(0.,direction.x*sunAngle)),veil);
 }
`
function mountain(ring,relief){
 const steps=403,rows=4,p=[],indices=[]
 for(let k=0;k<=steps;k++){
  const a=k/steps*pi*2
  let peak=0
  for(let j=0;j<7;j++){
   let phase=a*(5+(2<<j))+ring*18+j*.63
   peak+=Math.pow(.62,j)*(.55+.5*Math.sin(phase))
  }
  for(let l=0;l<rows;l++){
   let t=l/(rows-1),r=ring-(1-t)*38+(rand()-.5)*11
   p.push(Math.cos(a)*r,-21+t*(relief*peak+6.733),Math.sin(a)*r)
   if(l<rows-1&&k<steps){let id=k*rows+l;indices.push(id,id+1,id+rows,id+1,id+rows+1,id+rows)}
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setIndex(indices);g.computeVertexNormals()
 const m=new T.ShaderMaterial({uniforms,side:T.DoubleSide,vertexShader:`
  varying vec3 P;varying vec3 N;
  void main(){P=position;N=normal;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
 fragmentShader:fog+`
  varying vec3 N;
  void main(){
   vec3 c=ink*(.636+.44*max(0.,dot(normalize(N),vec3(-.83,.36,.28))));
   gl_FragColor=vec4(soften(c),1.);
 `+end})
 const mesh=new T.Mesh(g,m);mesh.name='Islands';scene.add(mesh)
}
export function outerHarbour(){
 mountain(539,38);mountain(635,62);mountain(709,73)
 mats.distant=new T.ShaderMaterial({uniforms,vertexColors:false,vertexShader:`
  varying vec3 P;varying vec2 F;varying float lightness,block;
  void main(){
   P=(instanceMatrix*vec4(position,1.)).xyz;
   vec3 N=normalize(mat3(instanceMatrix)*normal);
   block=fract(sin(dot(instanceMatrix[3].xyz,vec3(47.275,2.96,7.62)))*3461.74);
   F=vec2(position.y*length(instanceMatrix[1].xyz),position.x*length(instanceMatrix[0].xyz)+position.z*length(instanceMatrix[2].xyz));
   lightness=.324*dot(N,normalize(vec3(-.8,.5,.24)))+.92+.149*sin(instanceMatrix[3].z*1.399);
   gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
  }`,
  fragmentShader:fog+`
  varying vec2 F;varying float lightness,block;
  void main(){
   vec2 uv=F/vec2(3.46,2.729+block*.645);
   vec2 line=abs(fract(uv)-.5);
   vec2 aa=min(fwidth(uv)*.624,vec2(.45));
   vec2 w=1.-smoothstep(vec2(.204,.285)-aa,vec2(.239,.313)+aa,line);
   vec3 c=ink*(lightness*1.32-.22*w.x*w.y);
   float seed=fract(sin(dot(floor(uv),vec2(37.026,78.363)))*9191.132);
   float strip=fract(sin(floor(uv.x)*13.673+block)*4581.);
   float stair=fract(uv.y*.215+block);
   float on=mix(.757,.469,block);
   float hot=clamp(.12+.57*strip+.39*seed,.1,1.);
   float rooms=smoothstep(on-.12,on+.04,seed*.86+.14*strip)*.541;
   rooms+=step(.938,stair)*.3;
   c*=.59+.68*block;
   c+=twilight*mix(vec3(.56,.59,.77),vec3(1.04,.623,.311),step(.363,block))*hot*rooms*w.x*w.y;
   c+=twilight*vec3(.007,.017,.023)*step(.85,strip);

   gl_FragColor=vec4(soften(c),1.);
  `+end})
 for(let id of ['silhouette','distLamps']){
  mats[id]=new T.ShaderMaterial({uniforms,vertexShader:`
   varying vec3 P;
   void main(){P=(instanceMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
   fragmentShader:fog+`
   void main(){
    vec3 col=soften(ink*.634);
    ${id==='distLamps'?'col+=twilight*vec3(3.72,1.35,.38);':''}
    gl_FragColor=vec4(col,1.);
   `+end})
 }
 // Several distances instead of a continuous ring of equally tall towers.
 // Preserve a clear channel on either side of the leaning pair.
 const rng=stream(171487)
 const h=(a,b)=>a+rng()*(b-a)
 function tower(x,z,w,d,height,angle,type=0){
   let work=type===1
   B(x,(height-13)*.5,z,w,height+13,d,0xffffff,'distant',0,angle)
   if(type===2){
    B(x,height+1.116,z,w*.789,2.332,d*.91,0xffffff,'distant',0,angle)
    B(x,height+2.49,z,w*.32,1.443,d*.586,0xffffff,'distant',0,angle)
   }
   if(height<45||work)return
   B(x+.14*w*Math.cos(angle),height+1.441,z-.14*w*Math.sin(angle),w*.371,3.621,d*.613,0xffffff,'distant',0,angle)
   if(rng()>.276)B(x+w*.11,height+4.566,z,.358,7.469,.358,0xffffff,'distant')
   if(rng()>.612){
     const top=height+2.92
     for(let j=0;j<3;j++){
       let offset=(j-1)*w*.341
       B(x+offset*Math.cos(angle),height*.427,z-offset*Math.sin(angle),w*.047,height*1.137,d+.352,0xffffff,'silhouette',0,angle)
     }
     B(x,top-2.847,z,w+.153,1.491,d+.425,0xffffff,'silhouette',0,angle)
   }
 }
 for(let j=0;j<19;j++){
  let a=pi*2*(j+rng()*.311)/19
  if(j===4||j===3||j===9||j===16)continue
  let r=h(456,521),x=Math.cos(a)*r,z=Math.sin(a)*r
  const peak=h(36,128),size=Math.floor(h(3,7))
  for(let i=-size;i<=size;i++){
   const H=(peak-Math.abs(i)*3.86)*h(.412,1.15),w=h(11,24),d=h(10,20)
   let off=i*20.33+h(-7,7),shift=h(-31,29)
   let u=x+off*Math.sin(a)+Math.cos(a)*shift,t=z-off*Math.cos(a)+Math.sin(a)*shift
   tower(u,t,w,d,H,a+.062,2)
  }
 }
 for(let [x,z,n]of [[-234,462,7],[-120,487,8],[6,435,3],[238,471,6],[345,407,4],[-418,-51,6]]){
  for(let i=-n;i<=n;i++){
    const u=x+i*15+h(-6,6),w=h(9,21)
    const height=i===0?h(64,102):h(17,63)
    tower(u,z+h(-23,20),w,h(12,24),height,h(-.15,.28),2)
  }
 }
 // Terraces and warehouses along the distant bank.
 for(let k=0;k<3;k++){
  const z=400-21*k
  for(let i=-16;i<=16;i++){
   const x=i*24+17*k
   if(Math.sin(x*.074+k*.447)>.756)continue
   tower(x,z+h(-9,8),h(16,34),h(11,19),h(6,28)-k*3.1,h(-.14,.101),1)
  }
 }
 B(0,-6.341,373,883,8.73,24,0xffffff,'silhouette')
 for(let j=0;j<203;j++){
  let x=-437+j*4.34,z=355+h(-1.42,5.31),w=h(3,7.91)
  I('ball',x,-1.16+h(0,2.712),z,w,h(3.891,6.542),w,0xffffff,'silhouette')
  if(j%2===0){
   B(x,.17,351.29,.135,5.703,.181,0xffffff,'silhouette')
   B(x,2.969,351.29,.675,.353,.424,0xffffff,'distLamps')
  }
 }
 // Two sail-like towers seen across the outer channel.
 for(let k of [-1,1]){
  const geometry=new T.BufferGeometry(),p=[],n=[],u=[],tri=[]
  const N=28,stories=43
  for(let i=0;i<=stories;i++){
   const t=i/stories,rx=17.161-10.658*t*t,rz=13.181-t*6.069
   let a=.09+.671*t
   for(let j=0;j<=N;j++){
    const theta=j/N*pi*2,dx=Math.sin(theta),dz=Math.cos(theta)
    const x=rx*dx,z=rz*dz
    p.push(95+k*(21.7+14.9*t*t)+x*Math.cos(a)-z*Math.sin(a),-6.6+134*t,437+z*Math.cos(a)+x*Math.sin(a))
    n.push(dx*Math.cos(a)-dz*Math.sin(a),.042,dz*Math.cos(a)+dx*Math.sin(a))
    u.push(j/N,t)
    if(i<stories&&j<N){
     const s=i*(N+1)+j;tri.push(s,s+1,s+N+1,s+1,s+N+2,s+N+1)
    }
   }
  }
  for(let [key,arr,len]of [['position',p,3],['normal',n,3],['uv',u,2]])geometry.setAttribute(key,new T.Float32BufferAttribute(arr,len))
  geometry.setIndex(tri)
  const sails=new T.Mesh(geometry,new T.ShaderMaterial({
   uniforms,side:T.DoubleSide,
   vertexShader:`
   varying vec3 P; varying vec3 N; varying vec2 f;
   void main(){P=position;N=normal;f=uv;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
   fragmentShader:fog+`
   varying vec3 N; varying vec2 f;
   void main(){
    vec2 tile=f*vec2(32.,39.);
    vec2 dx=fwidth(tile);
    float sides=1.-smoothstep(.013,.093+dx.x*.031,abs(f.x-.464));
    float tier=smoothstep(.309-dx.y*.5,.371+dx.y*.5,abs(fract(tile.y)-.5));
    float lit=fract(sin(dot(floor(tile),vec2(7.31,29.73)))*1424.12);
    float reflectSky=.5+.5*dot(N,normalize(vec3(-.87,.42,.39)));
    vec3 c=mix(ink*.689,air,reflectSky*(.35+.416*f.y))*(1.-.34*tier);
    c+=twilight*mix(vec3(.279,.423,.591),vec3(.574,.239,.166),lit)*max(0.,lit-.677)*2.7*(1.-tier);
    float edge=1.-smoothstep(.013,.022,abs(f.x-.221));
    float taper=smoothstep(.853,.985,f.y);
    vec3 col=soften(c);
    col+=twilight*(vec3(.132,.542,.834)*(.54*edge+.071*sides)+taper*vec3(.153,.28,.337));
    col+=twilight*vec3(1.,.46,.243)*smoothstep(.982,.992,f.y);
    gl_FragColor=vec4(col,1.);
   `+end}))
  sails.name='Twin sails';scene.add(sails)
 }
 // Low arch crossing. A broken ribbon of warm lamps reflects in the strait.
 const deck=321,x0=-126
 for(let i=-4;i<=4;i++){
  let x=x0+63*i
  B(x,.429,deck,3.257,14.72,6.171,0xffffff,'silhouette')
  B(x,7.012,deck,7.714,1.761,8.116,0xffffff,'silhouette')
 }
 B(x0,8.031,deck,559.34,1.187,7.891,0xffffff,'silhouette')
 B(x0,8.792,deck-3.875,559.34,.238,.063,0xffffff,'distLamps')
 // Both approaches curve into the far waterfront.
 for(let d of [-1,1]){
   const step=16,a=Math.atan2(3,6)
   for(let i=0;i<9;i++){
    let u=(i+.5)*step,x=x0+d*(278+u*.894),y=deck+u*.447
    B(x,8.031,y,step+1.63,1.187,7.891,0xffffff,'silhouette',0,-d*a)
    B(x-d*4,1.381,y,2.024,13.4,7.189,0xffffff,'silhouette',0,-d*a)
    B(x+d*1.695,8.792,y-3.428,step+1.274,.238,.063,0xffffff,'distLamps',0,-d*a)
   }
 }
 for(let a=0;a<2;a++){
  for(let k=0;k<49;k++){
   const t=k/48,x=x0-126+a*126+126*t,y=8.519+21.441*Math.sin(pi*t)**.879
   if(k%2===1)B(x,(y+8.491)*.5,deck-3.73,.194,y-8.48+.033,.157,0xffffff,'silhouette')
   for(let s of [-1,1]){
    const turn=Math.atan2(Math.cos(pi*t)*.54,1)
    B(x,y,deck+s*3.88,3.659,.775,.711,0xffffff,'silhouette',0,0,turn)
    B(x,y+.466,deck+s*3.88,3.81,.425,.555,0xffffff,'distLamps',0,0,turn)
   }
  }
 }
 flush('Harbour beyond the wall',false,186)
}

const tones=[
 [0xb1c4d0,0x4d7085,.72,0],[0xbbd2e2,0x466a81,.22,0],[0xf1a68b,0x5d577a,.31,.296],[0x465477,0x182437,.18,.923],[0xe6c5af,0x685f6a,-.91,.086]
]
export const skylineTime=()=>[glow.value.clone(),deep.value.clone(),sunAngle.value,night.value]
export function horizon(period,last,k=1){
 let [a,b,t,lamp]=tones[period]
 glow.value.set(a);deep.value.set(b);sunAngle.value=t;night.value=lamp
 if(last){glow.value.lerp(last[0],1-k);deep.value.lerp(last[1],1-k);sunAngle.value=last[2]+(t-last[2])*k;night.value=last[3]+(lamp-last[3])*k}
}

