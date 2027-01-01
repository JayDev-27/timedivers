import {pi,sin,cos,mix,pow,abs,max,min,fade,part,clamp,curve,gradient,tint,sheet,inkMaterial,vector,gauss} from './drawing.js'
// Tapered 3D locks with a bevel, a cool under-plane and a narrow ink edge.
// Root, comb and tip are authored in the face coordinate system.
export function haircut(parent,ling){
 const hair=part(parent,'Hair'),base=sheet(),fine=sheet(),rear=sheet()
 const colour=ling?0x292535:0xf3f1fb
 const shaded=ling?0x191b2a:0xb6b9d6,shadow=ling?0x141526:0x989fbe
 const ink=ling?0x110f1d:0x747d9c,gleam=ling?0x504456:0xffffff
 const capH=ling?134:139,rx=ling?88:87
 base.patch(82,32,(u,v)=>{
  const a=(u-.5)*2*pi,b=cos(a)
  const low=ling?-39+79*fade(.09,.746,b):-18+49*fade(-.74,-.061,b)+27*fade(.13,.843,b)
  const y=low+(capH-low)*v
  const r=Math.sqrt(max(.0001,1-pow(max(0,y-37)/(capH-37),2)))
  const d=1+.012*sin(a*18+v*.914)
  let x=rx*r*sin(a)*d,z=-16+((b>0?102:108)*r*b*d)
  const c=gradient(shaded,colour,(.252+.798*fade(-20,86,y))*(.914+.086*cos(a*17.)))
  return [x,y,z,c]
 },colour,false,true)
 let count=0
 function lock(coords,w,normal=[0,0,1],opt={}){
  const shape=opt.rear?rear:base
  const steps=opt.steps||16,index=++count
  const fr=[]
  const n=vector(...normal).normalize(),depth=opt.depth??.469
  let dir
  for(let i=0;i<=steps;i++){
    const t=i/steps
    const center=vector(...curve(coords,t))
    const left=vector(...curve(coords,clamp(t-.003))),right=vector(...curve(coords,clamp(t+.003)))
    const tangent=right.sub(left).normalize()
    let a=vector().crossVectors(n,tangent).normalize()
    if(dir&&dir.dot(a)<0)a.negate()
    dir=a
    const b=vector().crossVectors(tangent,a).normalize()
    const twist=(opt.twist||.02)*(t-.31)
    a.applyAxisAngle(tangent,twist);b.applyAxisAngle(tangent,twist)
    const width=w*(.53+.47*fade(0,.31,t))*pow(max(.001,1.-pow(t,opt.heavy?6.9:2.24)),opt.heavy?.486:1.145)
    fr.push({a,b,center,width})
  }
  shape.patch(12,steps,(u,t,i,j)=>{
   const {center,a,b,width}=fr[j],angle=2*u*pi
   const k=sin(angle),z=cos(angle)
   const loc=center.clone().addScaledVector(a,k*width).addScaledVector(b,z*width*depth)
   const lobe=clamp(z*.91+.169*(1.-t)+.11*sin(index*2.29),0,1)
   const cool=opt.deep?shadow:shaded
   let c=gradient(opt.deep?ink:cool,opt.deep?shaded:colour,lobe)
   c.multiplyScalar((.95+.048*cos(index*7.143))*(.773+.227*fade(-55,33,loc.y)))
   const glint=gauss(loc.y-(ling?57:78)+sin(k*4.4)*2.4+k*6.1+14*sin(index*15.7),ling?8.1:18.8)
   c=gradient(c,gleam,glint*(.47+.24*sin(k*9.7))*lobe)
   if(opt.edge&&i===3)c=gradient(c,ink,.476)
   return [...loc.toArray(),c]
  },colour,true,true)
  if(opt.edge)for(let side of [-1,1]){
   let line=[]
   for(let j=0;j<fr.length;j+=2){
    const {center,a,b,width}=fr[j]
    line.push(center.clone().addScaledVector(a,.97*width*side).addScaledVector(b,width*depth*.19).toArray())
   }
   shape.strand(line,t=>.72*pow(max(.001,sin(t*pi)),.361)+.048,ink,16,4)
  }
 }
 if(ling){
  // High crown and long, straight bob. A few ends bend forward onto
  // the collar. Two pieces swing free of the main shell.
  // A second inside plane carries the silhouette between the long locks.
  rear.patch(56,14,(u,v)=>{
   const a=pi+(u-.5)*3.139,b=cos(a),x=sin(a)
   const y=-144+v*211+7*sin(a*4.1)+3.347*sin(a*19.3)
   const r=1-.067*pow(1-v,2.29)
   return [x*90*r,y,-24+b*109*r+24*pow(1-v,2),gradient(ink,shaded,v)]
  },shadow)
  for(let j=-10;j<=10;j++){
    const a=pi+j*.158,c=cos(a),s=sin(a),side=Math.sign(s)
    const x=94*s,z=-24+113*c,d=cos(j*7.13)
    const low=-148+6*sin(j*2.38)-6*s*s
    lock([[11+22*s,122,-3+18*c],[76*s,91,-18+94*c],[x,20,z],[x-.84*side,-69,z+6],[x-4*side+d*4,low,z+25+6*d]],17.81,[s,0,c],{heavy:true,twist:s*.41+d*.53,deep:j%4===2,rear:true,steps:23})
  }
  for(let [x,t,low,w]of [[-57,-66,-3,10],[-53,-56,6,8],[-39,-48,13,10],[-29,-31,9,10],[-17,-21,9,11],[-3,-8,11,9],[3,1,13,5],[14,14,11,10],[22,23,18,5.8],[25,42,25,9],[37,57,11,13],[55,59,-13,9]]){
   const edge=abs(t)/67,k=abs(x)/67
   lock([[10+x*.27,129,12],[x*.71+6,102,81-26*k*k],[x,62,93-39*k*k],[mix(x,t,.41),34,91-36*k*edge],[t,low,83-41*edge*edge]],w,[t/186,.08,1],{heavy:t<19,twist:.411*cos(x),edge:true,steps:21})
  }
  for(let s of [-1,1]){
   lock([[7,128,7],[53*s,106,52],[68*s,53,58],[64*s,2,48],[66*s,-42,26]],10.38,[.44*s,0,1],{edge:true})
   lock([[28*s,124,10],[78*s,77,30],[89*s,-27,-28],[88*s,-119,-16],[70*s,-159,12]],14.5,[s*.62,0,1],{heavy:true,edge:true,rear:true})
   lock([[49*s,108,4],[79*s,72,19],[82*s,17,21],[68*s,-82,21],[60*s,-140,41]],7.33,[s*.219,0,1],{edge:true,rear:true})
   lock([[78*s,59,17],[91*s,14,12],[89*s,-47,1],[78*s,-123,18]],6.71,[s,0,1],{rear:true,edge:true})
   fine.strand([[8,126,31],[56*s,109,48],[85*s,60,36],[84*s,16,27]],.626,0x5d4550,22)
   fine.strand([[27*s,125,8],[81*s,71,8],[93*s,0,4],[82*s,-86,39]],.841,ink,24)
  }
 }else{
  // Porcelain white, asymmetric lifted spikes. The comb opens in the
  // middle just far enough for both eyes to remain readable.
  for(let j=-6;j<=6;j++){
   const a=pi+j*.219,s=sin(a),c=cos(a),k=j*2.281
   const dir=[s,0,c],len=-76+14*cos(k)+32*pow(abs(s),9)
   lock([[18*s,75,-27+68*c],[80*s,31,-17+104*c],[79*s,-14,-22+97*c],[61*s,len,-24+67*c]],19.2,dir,{twist:cos(k)*.72,edge:true})
   lock([[48*s,87,-20+45*c],[78*s,58,-21+91*c],[89*s,24,-21+109*c],[(91+9*cos(k))*s,-22+13*sin(k),-23+119*c]],17.8,dir,{twist:.518*sin(k),edge:true})
   lock([[57*s,116,-3+38*c],[72*s,96,-20+78*c],[92*s,63,-26+109*c],[(107+7*sin(k))*s,39+21*cos(k),-21+125*c]],21.7,dir,{twist:.667*cos(k),edge:true})
   lock([[26*s,111,7],[52*s,134,-17+60*c],[71*s,114,-23+92*c],[94*s,102+18*cos(k),-36+101*c]],21.7,dir,{twist:.721*cos(k)})
  }
  for(let s of [-1,1]){
   lock([[57*s,82,23],[82*s,61,7],[93*s,57,-37],[112*s,68,-65]],11.81,[s,.33,-.2],{edge:true})
   lock([[29*s,117,15],[74*s,95,-21],[88*s,117,-43],[86*s,132,-67]],12.806,[s,.38,.1],{edge:true})
   lock([[28*s,131,-18],[70*s,111,-66],[75*s,77,-87],[102*s,81,-112]],19.728,[s,.164,.12],{edge:true})
   lock([[51*s,109,-21],[81*s,86,-38],[94*s,65,-67],[104*s,78,-82]],16.655,[s,.41,-.38],{edge:true})
   lock([[24*s,116,-78],[49*s,112,-102],[51*s,83,-132],[59*s,92,-153]],17.24,[s,.14,-.4],{edge:true})
   lock([[24*s,64,-93],[59*s,55,-97],[63*s,20,-111],[77*s,18,-128]],14.329,[s,.24,-.412],{edge:true})
   lock([[17*s,76,-91],[28*s,54,-125],[33*s,31,-124],[39*s,-16,-151]],16.76,[s,.34,-.326])
  }
  for(let j=-5;j<=5;j++){
   const x=j*16.1,k=abs(j)/5
   lock([[10,112,-3],[x*.753+9,127-k*23,21],[x+2,132-k*34,22],[x-21+21*sin(j*1.426),151-48*k+16*cos(j*7.719),11]],21.46,[.27*k,0,1],{twist:j*.208,edge:j%2===1})
  }
  const pieces=[
   [[28,112,21],[1,128,57],[-41,122,43],[-79,135,24]],
   [[16,117,16],[-14,112,71],[-64,103,55],[-101,113,36]],
   [[21,129,4],[56,104,34],[75,81,49],[105,73,21]],
   [[-6,118,52],[-39,100,68],[-79,66,47],[-111,69,15]],
   [[-12,107,69],[-17,77,89],[-54,53,76],[-91,43,46]],
   [[-9,106,60],[-36,74,89],[-65,31,55],[-96,23,23]],
   [[8,108,55],[-42,85,85],[-65,36,56],[-77,-23,17]],
   [[-21,107,53],[-19,85,97],[-47,44,75],[-61,-10,44]],
   [[6,109,66],[-26,89,98],[-35,53,98],[-49,18,72]],
   [[34,98,58],[18,74,98],[-2,47,108],[-15,-1,98]],
   [[28,116,45],[13,78,95],[-19,56,103],[-28,23,88]],
   [[36,102,50],[35,78,80],[23,39,91],[7,8,91]],
   [[23,111,51],[43,82,84],[40,52,84],[28,16,79]],
   [[23,107,40],[59,84,65],[59,45,62],[47,16,74]],
   [[45,106,42],[67,66,58],[72,30,43],[59,-15,48]],
   [[48,96,20],[79,59,47],[80,16,32],[71,-42,26]],
   [[20,113,13],[79,85,27],[85,42,22],[102,28,11]],
   [[-27,110,55],[1,120,56],[-6,149,20],[-32,164,11]],
   [[-4,102,25],[15,137,15],[12,156,-4],[-1,174,-15]],
   [[-31,91,23],[-61,109,43],[-93,124,22],[-113,154,16]],
   [[-43,52,12],[-72,82,41],[-104,87,19],[-129,102,12]],
   [[-18,112,46],[-41,83,66],[-92,48,19],[-118,61,-7]],
   [[3,102,34],[-16,82,85],[-29,61,93],[-48,32,91]],
   [[51,97,14],[79,56,49],[83,48,20],[106,21,-7]],
   [[48,92,24],[67,102,32],[71,132,17],[61,147,6]]
  ]
  for(let i=0;i<pieces.length;i++){
    const r=pieces[i][2][0]/108
    lock(pieces[i],i<7?21.5:i>14?12.37:16.8,[r*.557,.09,1],{twist:.372*sin(i*4.9),edge:true})
  }
  for(let s of [-1,1]){
   lock([[61*s,51,40],[72*s,18,36],[69*s,-12,24],[66*s,-34,15]],8.4,[s*.41,0,1],{edge:true})
   lock([[46*s,96,29],[77*s,47,22],[87*s,18,14],[109*s,11,6]],12.6,[s*.22,0,1],{edge:true})
   lock([[59*s,6,-66],[79*s,-23,-33],[78*s,-51,-34],[67*s,-72,-19]],12.91,[s,.16,.316])
  }
  fine.strand([[-48,95,75],[-62,68,83],[-68,27,58],[-62,-2,43]],.796,ink,25)
  fine.strand([[17,91,86],[42,74,93],[46,37,81],[38,13,80]],.664,ink,25)
 }
 const paint=inkMaterial('hair',{light:.198,rim:ling?.199:.097,edge:ling?.58:.76})
 base.build(hair,'Comb and fringe',paint)
 fine.build(hair,'Flyaway strands',paint)
 let bob=ling?rear.build(hair,'Loose hair',paint):null
 return {hair,sway(t){if(bob)bob.rotation.z=.008*sin(t*1.726)}}
}
