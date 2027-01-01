// Original supporting cast. Profiles describe a body in the +Z bind pose. A character
// is one skinned draw. No sprites, external character downloads or series animation clips.
import {T,pi,clamp,v} from './engine.js'
const cocoa=0x2e2024,shoe=0x372d30,white=0xfff3dd,brass=0xdb9855
const soft=(a,b,t)=>a+(b-a)*t
function builder(){
 const pos=[],col=[],indices=[],skin=[],weights=[],face=[]
 let bone=0,tone=0xffffff,blink=0
 const point=(x,y,z,c=tone)=>{
   const tint=c?.isColor?c:new T.Color(c)
   pos.push(x,y,z);col.push(tint.r,tint.g,tint.b)
   let b=typeof bone==='function'?bone(y,x,z):bone
   if(Array.isArray(b)){skin.push(b[0],b[1],0,0);weights.push(1-b[2],b[2],0,0)}
   else{skin.push(b,0,0,0);weights.push(1,0,0,0)}
   face.push(blink)
   return pos.length/3-1
 }
 // Clockwise cross-section with independently variable side depth, centre, and flare.
 function lathe(x,z,rows,c,n=16,lo=0,hi=pi*2){
  let prev,full=hi-lo>6.2829,total=full?n:n+1
  for(let [y,rx,rz,dz=0,dx=0,dy=0]of rows){
   let k=pos.length/3
   for(let j=0;j<total;j++){
    let a=lo+(hi-lo)*j/n
    const right=Math.sin(a),forward=Math.cos(a)
    point(x+dx+rx*right,y+dy*forward,z+dz+rz*forward,typeof c==='function'?c(a,y):c)
    let u=j===n-1&&full?0:j+1
    if(prev!==undefined&&j<n)indices.push(prev+j,prev+u,k+j,prev+u,k+u,k+j)
   }
   prev=k
  }
 }
 function blob(x,y,z,rx,ry,rz,c,dx=0,res=10){
  const rows=[]
  for(let t=0;t<=6;t++){let a=pi*t/6;rows.push([y-ry*Math.cos(a),Math.max(.0001,rx*Math.sin(a)),Math.max(.0001,rz*Math.sin(a)),0,dx*Math.cos(a)])}
  lathe(x,z,rows,c,res)
 }
 function ribbon(a,b,c,width,tip,clr,depth=.53,n=5,segs=5){
  const A=v(...a),B=v(...b),D=v(...c),axis=A.clone().sub(D).normalize()
  const dir=Math.abs(axis.z)<.88?v(0,0,1):v(1,0,0)
  let side=dir.clone().cross(axis).normalize(),up=axis.clone().cross(side).normalize(),q=v()
  const start=pos.length/3
  for(let i=0;i<=segs;i++){
   let f=i/segs
   let x=A.clone().multiplyScalar((1-f)*(1-f)).addScaledVector(B,2*(1-f)*f).addScaledVector(D,f*f)
   let r=soft(width,tip,f)*(.882+.51*Math.sin(f*3.46))
   for(let j=0;j<n;j++){
    let a=j*pi*2/n
    q.copy(x).addScaledVector(side,r*Math.cos(a)).addScaledVector(up,r*Math.sin(a)*depth)
    let k=point(q.x,q.y,q.z,clr)
    if(i){
     let u=start+i*n+(j+1)%n
     indices.push(k-n,k,u,k-n,u,u-n)
    }
   }
  }
 }
 function line(a,b,w,c){ribbon(a,a,b,w,w,c,1,5,1)}
 function eye(x,y,rx,ry,depth,c){
  function sample(u,t){
    let q=x+rx*u
    let k=clamp((y+t*ry-1.553)/.056)
    let z=-.001-k*.003+(.093+.004*k)*Math.sqrt(1.-Math.pow(q/(.092+.004*k),2))
    return point(q,y+t*ry,z+depth,c)
  }
  const base=sample(0,0)
  for(let j=0;j<=18;j++){
    const a=2*pi*j/18
    let k=sample(Math.cos(a),Math.sin(a))
    if(j>0)indices.push(base,k-1,k)
  }
 }
 function make(){
  let g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(col,3))
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(skin,4))
  g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
  g.setAttribute('eyelid',new T.Float32BufferAttribute(face,1))
  g.setIndex(indices);g.computeVertexNormals();return g
 }
 return {use(b,eye=false){bone=b;blink=Number(eye)},lathe,blob,ribbon,line,eye,make}
}
function portrait(b,spec){
 const {lathe,blob,ribbon,line}=b
 const {skin,hair,woman,style,old,glasses,accent}=spec
 const back=style==='tail'||style==='bob'||style==='bun'
 const edge=old?0x42434d:0x1a1b26
 const hair2=new T.Color(hair).multiplyScalar(.742)
 const hair3=new T.Color(hair).lerp(new T.Color(0xa7afc5),.065)
 b.use(3)
 // Slim jaw taper, cheekbones and a recessed brow line.
 lathe(0,0,[
  [1.475,.013,.018,.059],[1.493,.05,.061,.024],[1.522,.075,.079,.009],
  [1.553,.092,.093,-.001],[1.609,.096,.097,-.004],[1.649,.093,.095,-.006],
  [1.695,.074,.075,-.012],[1.723,.034,.041,-.012],[1.73,.001,.001]
 ],skin,26)
 for(let s of [-1,1]){
  blob(.092*s,1.561,-.003,.015,.027,.014,skin)
  if(woman)blob(.097*s,1.536,.003,.005,.006,.005,brass)
  b.use(3,true)
  const x=s*.039
  // Tapered sclera and iris, inlaid in the face. White catchlights stay on the gaze.
  b.eye(x,1.58,.0232,.0127,.0017,0xfffff6)
  b.eye(x*.948,1.581,.0094,.0118,.0028,edge)
  b.eye(x*.948,1.578,.0081,.0084,.00323,0x894d34)
  b.eye(x*.948,1.581,.0052,.0074,.00391,0x191724)
  b.eye(x*.893,1.585,.00269,.00277,.00443,0xfff8e8)
  ribbon([s*.016,1.581,.092],[s*.034,1.602,.095],[s*.064,1.586,.067],.0018,woman?.0033:.00197,edge,1,5,6)
  ribbon([s*.029,1.569,.09],[s*.051,1.564,.085],[s*.062,1.582,.071],.00057,.00093,cocoa,1)
  b.use(3)
  ribbon([s*.015,1.607,.094],[s*.041,1.618,.09],[s*.068,1.602,.066],woman?.0022:.0036,.0007,hair,1.15)
  if(glasses){
    for(let t=0;t<16;t++){
     const at=i=>[x+.031*Math.cos(i*pi/8),1.581+.024*Math.sin(i*pi/8),.105-.003*s*Math.cos(i*pi/8)]
     line(at(t),at(t+1),.00165,edge)
    }
    line([.069*s,1.587,.103],[.096*s,1.586,.002],.0019,edge)
   }
 }
 if(glasses)line([-.009,1.583,.105],[.009,1.583,.105],.0019,edge)
 blob(0,1.554,.092,.0052,.009,.0049,skin)
 ribbon([-.004,1.546,.095],[0,1.544,.095],[.004,1.547,.094],.00072,.00064,0xb16353)
 ribbon([-.016,1.522,.087],[.001,1.519,.0912],[.016,1.523,.087],.00105,.00153,woman?0xa14d49:0x873d3e,1,6,7)
 if(old&&!woman)ribbon([-.026,1.524,.086],[.001,1.543,.099],[.026,1.524,.086],.003,.002,hair,1.8)
 // The scalp, parting, nape locks and tapered fringe form a complete volume from all angles.
 lathe(0,0,[[1.522,.081,.067,-.033],[1.559,.106,.097,-.018],[1.641,.112,.119,-.009],
  [1.687,.108,.115,-.014],[1.727,.074,.084,-.011],[1.747,.029,.042,-.016],[1.749,.002,.002]],hair,24,.91,2*pi-.91)
 lathe(0,0,[[1.648,.095,.108,-.013],[1.682,.107,.114,-.009],[1.724,.081,.086,-.013],[1.746,.043,.057,-.015],[1.751,.001,.001]],hair,26)
 if(style!=='cap'&&style!=='worker')for(let j=0;j<11;j++){
   let f=(j-5)/5,x=f*.093,tall=style==='short'?1.633:1.599
   let fringe=tall+.016*Math.sin(j*2.381)+.017*Math.cos(f*4.51)+.004
   let start=style==='short'?.046:style==='bob'?.024:-.064
   const surf=z=>z*(1-.427*f*f)
   let endX=x+.021*Math.cos(j*.34)+.009
   ribbon([x*.469+start,1.734,.041],[x+Math.sin(j)*.013+.018,1.653,surf(.158)],[endX,fringe,surf(.101)],.024,.00038,j%3?hair:hair3,.557,6,7)
 }
 for(let j=0;j<15;j++){
   let a=.925+(pi*2-1.85)*j/14,x=Math.sin(a)*.109,z=Math.cos(a)*.112-.013
   let h=style==='bob'?1.45:back?1.491:1.546
   ribbon([x*.511,1.724,z*.47],[x*1.288,1.619,z*1.302],[x*(back?1.044:.941),h+.018*Math.cos(j*3.87),z*.993],.033,.0024,j%3===0?hair2:hair,.684,6,6)
 }
 if(style==='tail'||style==='bun'){
  blob(0,1.645,-.135,.061,.066,.065,hair)
  blob(0,1.6,-.164,.042,.017,.041,accent)
  if(style==='tail')for(let i=-3;i<=3;i++)ribbon([i*.009,1.632,-.154],[i*.028,1.511,-.274],[i*.013,1.303+.037*Math.cos(i),-.148],.023,.0011,i%2?hair:hair3,1.294)
 }
 if(style==='cap'||style==='worker'){
   lathe(0,0,[[1.628,.131,.139,-.007],[1.655,.139,.145,-.008],[1.72,.122,.13,-.012],[1.758,.079,.095,-.012],[1.773,.001,.001]],spec.coat,22)
   blob(0,1.639,.127,.112,.009,.079,spec.coat)
   lathe(0,0,[[1.671,.139,.146,-.007],[1.696,.133,.141,-.008]],accent,22)
   blob(0,1.772,-.013,.014,.008,.014,spec.coat)
 }
}

function clothes(b,spec){
 const {skin,woman,coat,pants,accent,job,bag}=spec,{use,blob,line,lathe,ribbon}=b
 const slim=woman?.885:.97,waist=woman?.144:.158
 use(2)
 lathe(0,0,[[1.321,.069,.054],[1.438,.051,.061],[1.528,.049,.051]],skin)
 use(y=>y<1.106?[0,1,clamp((y-.911)/.192)]:[1,2,clamp((y-1.107)/.186)])
 lathe(0,0,[
  [.849,.205,.137],[.863,.202,.14],[.866,.201,.139],[.943,.188,.129],[.989,waist+.016,.114],
  [1.019,waist,.112],[1.066,waist+.011,.116],[1.192,.18*slim,.126],
  [1.278,.192*slim,.132,.011],[1.358,.21*slim,.119],[1.403,.192*slim,.089],[1.431,.074,.068]
 ],(a,y)=>y<.865?accent:coat,22)
 lathe(0,0,[[1.39,.108,.103],[1.437,.079,.074],[1.451,.059,.067]],job==='worker'?accent:white)
 if(job==='shirt'){
  lathe(0,.001,[[.864,.208,.145],[.943,.195,.139],[1.044,waist+.023,.123],[1.191,.188,.137],[1.301,.202,.147],[1.411,.085,.093]],white,7,-.343,.343)
 }
 if(job==='chef'){
   lathe(0,0,[[.682,.222,.147,.013],[.729,.216,.14,.012],[.96,.189,.137],[1.048,waist+.042,.147],[1.128,.166,.14,.009],[1.264,.127,.16,.018],[1.306,.116,.161,.011]],accent,18,-1.529,1.529)
   for(let s of [-1,1]){
    ribbon([.079*s,1.29,.145],[.096*s,1.381,.145],[.097*s,1.421,.049],.014,.016,accent,.483)
    ribbon([.097*s,1.421,.059],[.1*s,1.45,.001],[.1*s,1.405,-.077],.016,.014,accent,.333)
   }
   lathe(0,.013,[[.768,.181,.166],[.831,.191,.151],[.85,.188,.149]],new T.Color(accent).multiplyScalar(.766),8,-.59,.59)
 }else if(job==='worker'||job==='clerk'){
  for(let y of [1.107,1.172])lathe(0,0,[[y,.184,.139],[y+.037,.187,.141]],accent)
  for(let s of [-1,1])ribbon([.104*s,1.105,.125],[.122*s,1.289,.128],[.112*s,1.426,.063],.022,.017,accent,.16,6)
  ribbon([-.055,1.273,.151],[0,1.267,.151],[.054,1.274,.151],.024,.022,white,.225)
 }else{
  for(let k=0;k<4;k++)blob(.003,1.318-k*.082,.145-.008*k,.006,.006,.006,job==='shirt'?brass:accent,0,6)
  ribbon([.064,1.29,.151],[.085,1.281,.139],[.122,1.29,.116],.007,.006,accent)
  for(let s of [-1,1])ribbon([.061*s,1.424,.061],[.162*s,1.389,.097],[.026*s,1.288,.15],.026,.0011,spec.coat,.39)
 }
 if(bag){
  ribbon([-.135,1.411,.079],[.025,1.254,.231],[.199,.933,.093],.021,.017,cocoa,.221)
  ribbon([-.142,1.415,-.052],[.019,1.251,-.178],[.19,.931,-.084],.022,.018,cocoa,.287)
  lathe(.181,0,[[.701,.043,.126],[.727,.078,.17],[.913,.078,.171],[.962,.054,.155]],0x875437,12)
  lathe(.196,0,[[.821,.073,.163],[.918,.073,.169],[.961,.057,.143]],0xb77b4b,12)
  blob(.267,.848,.013,.009,.023,.031,brass)
 }
 for(let s of [-1,1]){
   let i=s<0?4:10,x=.201*s*slim
   use(y=>y<.921?[i+2,i+1,clamp((y-.849)/.073)]:[i+1,i,clamp((y-1.047)/.162)])
   lathe(x,0,[[.836,.034,.041,.055,.049*s],[.93,.047,.044,.037,.046*s],[1.064,.051,.053,0,.029*s],[1.129,.052,.055,0,.028*s],[1.247,.062,.062,0,.018*s]],skin,12)
   let cuff=job==='chef'?1.164:.877
   lathe(x,0,[[cuff,.062,.072,cuff>1?0:.041,cuff>1?.022*s:.051*s],[cuff+.033,.067,.075,cuff>1?0:.041,cuff>1?.022*s:.049*s],[cuff+.034,.067,.075,cuff>1?0:.041,cuff>1?.022*s:.049*s],
    [cuff+.06,.07,.076,cuff>1?0:.03,cuff>1?.021*s:.041*s],
    ...(cuff<1?[[1.087,.074,.071,.002,.035*s],[1.123,.065,.062,.002,.031*s],[1.147,.069,.077,0,.034*s]]:[]),
    [1.263,.075,.076,0,.013*s],[1.352,.075,.089,0,-.008*s],[1.396,.065,.063,0,-.016*s],[1.412,.023,.026,0,-.022*s]
   ],(a,y)=>y<cuff+.0335?accent:coat,14)
   use(i+2)
   const hand=x+.048*s
   blob(hand,.831,.064,.027,.058,.043,skin)
   for(let k=0;k<4;k++){
     const z=.037+k*.019
     ribbon([hand,.823,z],[hand-.003*s,.763,z+.006],[hand-.022*s,.751+.016*Math.abs(k-1.4),z+.012],.011,.006,skin,.879,6,4)
   }
   blob(hand-.019*s,.821,.108,.0119,.033,.015,skin,-s*.008)
   let hip=.093*s
   use(y=>y<.271?[i+5,i+4,clamp((y-.059)/.1)]:y<.684?[i+4,i+3,clamp((y-.362)/.174)]:[i+3,0,clamp((y-.833)/.148)])
   lathe(hip,0,[
     [.094,.061,.069,-.016],[.149,.072,.072,-.017],[.177,.067,.073,-.02],[.214,.064,.073,-.029],[.312,.069,.078,-.024],
     [.404,.065,.079,-.001],[.449,.071,.087,.005],[.484,.076,.082,.001],[.639,.084,.102,-.011],[.846,.098,.116,-.009],[.923,.097,.113,-.013],[.978,.084,.105]
   ],(a,y)=>y<.15?new T.Color(pants).multiplyScalar(.677):pants,14)
   use(i+5)
   lathe(hip,.047,[
    [.007,.048,.126],[.016,.062,.137],[.039,.063,.139],[.057,.065,.138],[.081,.061,.118,-.017],[.129,.051,.078,-.057],[.15,.038,.058,-.069]
   ],(a,y)=>y<.041?0xd6c7b6:shoe,16)
   for(let k=0;k<3;k++)line([hip-.031,.079+k*.011,.133-k*.025],[hip+.031,.079+k*.011,.133-k*.025],.003,white)
 }
}
const looks=new Map()
let weft
function surface(){
 if(weft)return weft
 weft=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide})
 weft.onBeforeCompile=shader=>{
  shader.uniforms.slowTime=seconds
  shader.vertexShader='attribute float eyelid;uniform float slowTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    float f=mod(slowTime+modelMatrix[3].x*.667,4.4);
    if(eyelid>.5)transformed.y=mix(transformed.y,1.58,1.-smoothstep(.02,.112,abs(f-2.)));
  `)
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    float viewDot=abs(dot(normal,normalize(vViewPosition)));
    float lightY=dot(outgoingLight,vec3(.21,.722,.069));
    vec3 cel=diffuseColor.rgb*mix(vec3(.534,.568,.723),vec3(1.216,1.057,.948),smoothstep(.174,.237,lightY));
    outgoingLight=mix(outgoingLight,cel,.434)+diffuseColor.rgb*.092;
    outgoingLight*=.71+.29*smoothstep(.026,.29,viewDot);
    #include <opaque_fragment>`)
 }
 return weft
}
export const seconds={value:0}
export function tailor(key,spec){
 let g=looks.get(key)
 if(!g){
  let cut=builder()
  portrait(cut,spec);clothes(cut,spec)
  g=cut.make();looks.set(key,g)
 }
 const group=new T.Group(),bones=[],joins=[]
 function hinge(parent,x,y,z){
   let joint=new T.Bone(),rest=v(x,y,z)
   joint.position.copy(rest)
   if(parent<0)group.add(joint)
   else{joint.position.sub(joins[parent]);bones[parent].add(joint)}
   bones.push(joint);joins.push(rest)
 }
 hinge(-1,0,.913,-.013)
 hinge(0,0,1.065,-.013)
 hinge(1,0,1.261,-.012)
 hinge(2,0,1.484,0)
 for(let s of [-1,1]){
  let k=bones.length
  hinge(2,s*.182,1.361,-.015)
  hinge(k,s*.232,1.134,0)
  hinge(k+1,s*.245,.873,.047)
  hinge(0,s*.093,.893,-.013)
  hinge(k+3,s*.093,.446,.007)
  hinge(k+4,s*.093,.113,-.023)
 }
 group.updateMatrixWorld(true)
 const rig=new T.Skeleton(bones)
 const body=new T.SkinnedMesh(g,surface());body.bind(rig,new T.Matrix4())
 body.receiveShadow=true;body.frustumCulled=false
 group.add(body);group.scale.setScalar(spec.h/1.749)
 return {group,bones,body}
}
export function pose(p,t){
 const {bones:b,phase:a,effort:k,facing}=p
 const flex=Math.sin(t*2.447)*.013,cycle=Math.cos(a)*k
 b[0].position.y=.913-.034*k+.034*Math.sin(a)**2*k
 b[0].position.x=.026*Math.sin(a)*k+.019*(1-k)
 b[0].rotation.y=-.094*cycle
 b[1].rotation.set(.026+.027*k,.068*cycle,.016*Math.sin(a)*k)
 b[2].rotation.set(.021+flex,.193*cycle,-.018*Math.sin(a)*k)
 b[3].rotation.set(-.029+Math.sin(t*.63)*.036,facing-.058*cycle,-.034*Math.cos(t*.856))
 for(let s of [-1,1]){
  let i=s<0?4:10
  let swing=(.5+s*.5*Math.sin(a))*k,knee=.038+.082*k+Math.pow(swing,2.2)*.641
  b[i].rotation.set(.088+s*.056+s*.297*cycle+flex,0,s*(.008+(s===1&&p.spec.bag?.087:.011)))
  b[i+1].rotation.set(-.194-.104*k,.176*s,-s*.059)
  b[i+2].rotation.x=.064
  b[i+3].rotation.x=-s*.391*cycle-.446*knee
  b[i+3].rotation.z=s*.014
  b[i+4].rotation.x=knee
  b[i+5].rotation.x=s*.379*cycle-.531*knee+.253*swing
 }
}

