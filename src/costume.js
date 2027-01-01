import {pi,mix,sin,cos,pow,abs,max,fade,tint,clamp,part,sheet,inkMaterial,gauss,section} from './drawing.js'
const white=0xf8f2eb,navy=0x353443,flax=0xe0e3dd,graphite=0x565f6d,russet=0x983f48,lead=0x544746
export const measurements=ling=>ling?{eyes:1504,shoulder:1308,span:145,arm:242,forearm:229,waist:990,hip:866,skin:0xf1c1a8}:{eyes:1615,shoulder:1439,span:176,arm:272,forearm:251,waist:1015,hip:917,skin:0xeec4af}
export function dress(group,ling){
 const {shoulder,eyes,waist,skin}=measurements(ling),back=sheet(),line=sheet()
 const collar=ling?white:flax
 const trace=(f,d,col,N=20)=>line.strand(Array.from({length:N+1},(_,i)=>f(i/N).slice(0,3)),d,col,N+3)
 if(ling){
  back.ring([[shoulder-44,104,62,0,-14],[shoulder+12,77,54,0,-21],[shoulder+58,52,43,0,-28],[eyes-124,43,43,0,-23],[eyes-82,42,44,0,-25],[eyes-38,52,53,0,-23]],
   (u,v)=>tint(skin,(.98-.31*fade(.48,.86,v))*(.89+.1*cos(u*6.28))),40,18)
 }else{
  // The upper trapezius broadens into the collar. The short taper under
  // the ear remains behind the jaw when Lu inclines his head to the paper.
  back.ring([[1374,114,59,0,-19],[1424,83,55,0,-22],[1456,61,49,0,-22],[1482,49,44,0,-21],
    [1503,46,44,0,-23],[1528,46,45,0,-25],[1557,49,46,0,-26],[1591,57,54,0,-25],[1607,52,47,0,-23]],
    skin,76,34,([x,y,z],a,v)=>{
     const throat=gauss(x,13)*fade(-4,16,z)*gauss(y-1519,19)
     const tendon=gauss(abs(x)-30-(y-1510)*.216,6)*fade(-21,5,z)
     const jaw=fade(1492,1543,y+16*cos(a))
     return [x+1.29*sin(a)*tendon,y,z+2.5*throat+1.37*tendon,
       tint(skin,.765-.268*jaw+.066*cos(a)+.034*throat-.029*tendon)]
    })
 }
 const top=ling?
  [[960,104,78,-5],[997,104,76,-6],[1027,112,81,-7],[1044,113,79,-8],[1116,119,89,-5],[1189,127,101,-1],[1233,131,111,-4],[1268,137,96,-8],[1310,157,77,-14],[1337,134,65,-19],[1369,53,50,-22],[1371,46,48,-22]]:
  [[868,149,102,1],[899,151,103,0],[936,143,101,2],[948,148,102,0],[967,143,95,1],[1035,131,94,-2],[1170,133,97,-6],[1265,142,105,-5],[1324,153,104,-6],[1416,178,89,-12],[1443,155,79,-14],[1466,91,71,-18],[1484,57,53,-19]]
 const high=top.at(-1)[0],bottom=top[0][0]
 function knit(a,y,off=0){
  const [,rx,d,z]=section(top,y)
  const step=sin(3*a+y/81)+.5*cos(6*a-y/38)
  const strength=ling?gauss(y-1055,75):gauss(y-974,99)
  const f=strength*(.47*sin(a*13.5+y/22)+.358*cos(a*14+y/9)+.76*cos(y/7.54+a*6.1))+step*.21
  const scoop=ling?0:16.8*pow(.5+.5*cos(a),1.96)*fade(1366,1479,y)
  return [(rx+f*3.2)*sin(a),y-scoop,z+(d+f*3.6)*cos(a)+off,tint(ling?white:graphite,(.926+.121*f)*(.959+.041*cos(a*3.615)))]
 }
 back.patch(56,52,(u,t)=>knit(u*2*pi,mix(bottom,high,t)),white,false,true)
 if(!ling){
  // A continuous ribbed crew neck hugs the collarbone.
  const band=(a,f,d=0)=>{
   const h=1483.3-1.3*cos(a)-f*9.4
   return knit(a,h,1.84+1.13*sin(pi*f)+d)
  }
  back.patch(69,7,(u,v)=>band(2*pi*u,v),0x343647,true,true)
  for(let k of [0,1])trace(t=>band(t*2*pi,k,.129),k?1.39:2.11,k?0x414655:0x2c303b,63)
  // Outer shirt. Separate panels leave a long opening and form the falling lapel.
  const over=[[798,177,135,0],[884,174,134,2],[1024,159,119,2],[1194,154,113,0],[1343,175,119,-6],[1418,187,101,-8],[1452,152,81,-16],[1486,58,62,-19]]
  const surface=(s,u,y,add=0)=>{
   let [,rx,d,z]=section(over,y)
   const drift=2.8*sin(y*.0184+s)+2.3*sin(y*.0085+3.)
   const inner=51.1+6.1*sin(y*.0128)+s*drift+.219*max(0,845-y)
   const k=clamp(inner/rx,.27,.83),a=mix(Math.asin(k),pi,u)
   const f=gauss(y-988,182)
   const striation=1.186*cos(a*19+y/218.)+.14*sin(39*a)+1.68*f*sin(a*6.25-y/34)
   const pleat=5.7*gauss(u-.093,.024)*(.32+.68*f)-3.24*gauss(u-.071,.018)
   const x=(rx+2.27*striation)*sin(a)
   let depth=z+(d+striation+pleat+2)*cos(a)
   if(y>1400)depth+=6.31*(1.-fade(.043,.18,u))
   depth+=2.27*sin(y/29.+s)*gauss(u,.051)
   return [s*x,y+pow((1486-y)/688,9)*(7*sin(12*a+1.784*s)+7.395*s),depth+add,tint(flax,(.943+.067*striation+.022*pleat)*(.88+.1*cos(3*a)))]
  }
  for(let s of [-1,1]){
   back.patch(49,61,(u,v)=>surface(s,u,mix(798,1486,v)),flax,s<0)
   trace(t=>surface(s,.003,mix(800,1480,t),1.862),2.55,0x77848c,46)
   trace(t=>surface(s,.031,mix(800,1480,t),2.16),1.46,0xadb8b9,37)
   trace(t=>surface(s,t,804,1.13),2.5,0x969ea4,36)
   for(let j=0;j<5;j++){
     let p=surface(s,.024,881+113*j,3.8)
     if(s===1){
      line.oval(...p.slice(0,3),5.52,5.43,2.36,0xdce7e2,12,7)
      for(let dy of [-1.38,1.38])line.oval(p[0],p[1]+dy,p[2]+2.083,.801,.819,.51,0x6b7586,6,4)
     }else line.strand([[p[0],p[1]-5,p[2]],[p[0],p[1]+5,p[2]]],1.826,0x858c92)
   }
  }
  const pouch=(u,v)=>{
   const p=surface(1,.069+u*.184,1191+101*v+8*abs(u-.54),4.38)
   p[3]=tint(flax,.837+.1*sin(u*3.14))
   return p
  }
  back.patch(18,17,pouch,flax)
  for(let k of [0,1]){
   trace(t=>pouch(k,t),1.87,0x8f979e)
   trace(t=>pouch(t,k),k?5:1.37,k?0x69727d:0xb8c0bf)
  }
 }else{
   for(let s of [-1,1]){
    trace(t=>knit(.06*s+(t-.52)*.266,995+t*363,2.221),2.339,s===1?0x9a8b8c:0xc7bab6)
    for(let k of [0,1])trace(t=>knit(s*(.282+k*.659),1168+t*79+k*6,2.498),1.81,0xb1b6c6)
    trace(t=>knit(s*(.282+t*.659),1247+t*6,2.498),3.73,0x5a5360)
   }
   for(let j=0;j<5;j++)line.oval(...knit((j-2)*.045,1056+62*j,1.88).slice(0,3),3.085,3.26,2.044,0xbdad9b,12,7)
 }
 // The collar stand closes the gap between the neckline and the fold.
 // Keep the tips close to the shirt as it drops away over the clavicle.
 const edge=[[0,96,1425,94],[.103,83,1446,77],[.201,89,1458,60],
   [.324,104,1466,41],[.458,109,1475,1],[.605,95,1477,-43],
   [.781,59,1479,-79],[.926,21,1479,-88],[1,0,1479,-89]]
 for(let s of [-1,1]){
  const fold=u=>{
   const a=mix(.784,pi,u)
   return [s*54*sin(a),1511-22*fade(.451,0,u)+3*sin(a),-21+56*cos(a)]
  }
  if(!ling)back.patch(46,8,(u,v)=>{
    const [x,y,z]=fold(u),a=mix(.784,pi,u)
    return [mix(s*58*sin(a),x,v),mix(1466-9*fade(.21,0,u),y,v),
     mix(-21+71*cos(a),z,v),tint(flax,.581+.191*v)]
  },flax,s<0)
  const corner=(u,v)=>{
   if(ling){
    const a=mix(.069,pi,u)
    const x=sin(a)*52,z=-22+cos(a)*58
    const r=fade(.54,0,u),base=1402+7*sin(a)
    const y=mix(base-22*r,1346+37-53*r-32*gauss(u-.149,.154),v)
    return [s*(x+v*18+17*v*r),y,z+v*14*cos(a)+v*49*r,tint(collar,.83+.152*v)]
   }
   const [x,y,z]=fold(u),[,ex,ey,ez]=section(edge,u)
   const turn=sin(pi*v),a=mix(.784,pi,u),front=fade(.286,0,u)
   return [mix(x,s*ex,v)+s*5.8*sin(a)*turn,mix(y,ey,v)-turn*(.45+1.1*front),
    mix(z,ez,v)+(7.5*cos(a)+11*front)*turn,tint(flax,.928-.154*turn+.077*front)]
  }
  back.patch(46,12,corner,collar,s>0)
  trace(t=>corner(t,1),ling?2.33:1.76,0x717682,46)
  trace(t=>corner(0,t),ling?1.791:1.515,0x736e75,13)
  if(!ling)trace(t=>corner(t,0),1.1,0x90999b,35)
 }
 if(ling){
  back.ring([[721,164,131,0,6],[741,162,131,0,5],[847,149,121,0,2],[907,134,105,0,0],[978,110,85,0,0],[997,104,82,0,0]],russet,48)
  back.ring([[717,162,129,0,5],[723,162,129,0,5],[730,160,128,0,4]],0x873748,48)
  const skirt=(u,k,outer)=>{
   const a=mix(outer?1.261:1.34,outer?6.682:6.413,u)
   const low=outer?593+61*fade(6.41,6.68,a)+141*fade(2.8,1.05,a):291+25*sin(a-.31)+9*sin(5*a)
   const t=1-k,r=sin(a*(outer?14.13:16.4)+.91),folds=outer?2.046:5.33
   let w=(outer?112+85*t+20*sin(t*pi):142+56*t+6*sin(t*pi))+folds*r
   const d=(outer?86+71*t+25*sin(t*pi):111+40*t+7*sin(t*pi))+folds*r
   const x=sin(a)*w,z=cos(a)*d
   return [x,mix(low,outer?995:744,k),z,tint(outer?0x383a4c:white,.867+.108*r)]
  }
  for(let k=0;k<2;k++){
   back.patch(156,26,(u,v)=>skirt(u,v,k),navy)
   for(let n=0;n<=28;n++)trace(t=>{
    let p=skirt(n/28,.005+.985*t,k);p[0]*=1.012;p[2]*=1.012;return p
   },k?1.76:1.354,k?0x7a8599:0x88818b,19)
  }
  back.ring([[964,130,104],[979,123,98],[1008,114,90],[1010,111,85]],navy,48)
 }
 const cloth=inkMaterial('shirt',{light:.258,edge:.768,rim:.213})
 const trunk=part(group,'Shirt and collar',0,waist,0)
 for(const mesh of [back.build(trunk,'Woven panels',cloth),line.build(trunk,'Stitches and buttonholes',cloth)]){
   mesh.position.y=-waist
   if(ling)continue
   // Raise the shoulder yoke, collar and all sewn details together. Keep
   // the waist and hem unchanged for both the studio and walkable rigs.
   const p=mesh.geometry.attributes.position
   for(let i=0;i<p.count;i++){
    const y=p.getY(i)
    p.setY(i,y+21*fade(1210,1420,y))
   }
 }
 return trunk
}

export function legs(group,ling,spread=0){
 const m=measurements(ling),leg=sheet(),trim=sheet()
 for(let side of [-1,1]){
  const pos=side*(ling?67:81)
  let shift=(side>0?-11:14)
  let yaw=side*(ling?.082:.137)
  const foot=(x,y,z)=>[pos+x*cos(yaw)+z*sin(yaw),y,shift+z*cos(yaw)-x*sin(yaw)]
  const rows=ling?[
   [17,31,36,pos,shift],[55,26,34,pos,shift-4],[78,25,32,pos,shift-6],[118,24,31,pos,shift-5],
   [234,35,46,pos,shift-12],[305,44,53,pos,shift-9],[385,41,46,pos,shift+6],[435,38,46,pos,shift+12],
   [483,46,52,pos,shift+13],[640,64,74,pos,shift+3],[779,71,84,pos,-2],[897,65,79,pos,0]]:
   [[127,46,56,pos,shift],[142,46,56,pos,shift],[166,43,55,pos,shift-5],[184,46,57,pos,shift-9],
    [311,49,63,pos,shift-6],[420,46,58,pos,shift],[462,50,63,pos,shift+11],[489,48,58,pos,shift+9],[513,53,67,pos,shift+16],
    [585,55,69,pos,shift+13],[731,68,79,pos,shift+5],[816,73,85,pos,0],[904,78,91,pos,0],[952,77,88,pos,0]]
  const cloth=ling?m.skin:lead
  leg.ring(rows,cloth,30,52,([x,y,z],a,u)=>{
    const k=ling?0:gauss(y-486,56)*2.153+gauss(y-168,38)
    const n=sin(y/11.3+2*a)+.61*sin(y/7.-4.66*a)
    return [x+n*k*sin(a),y,z+1.67*n*k*cos(a),tint(cloth,.926+.092*cos(2*a)+k*n*.046)]
  })
  if(!ling){
   leg.ring([[38,32,36,pos,shift],[91,32,41,pos,shift],[166,35,44,pos,shift]],0x393744)
   leg.ring([[128,47,57,pos,shift],[135,48,58,pos,shift],[143,47,57,pos,shift]],0x483d40)
   const cord=[]
   for(let j=0;j<17;j++){
    const [y,rx,rz,x,z]=section(rows,138+j*46)
    cord.push([x+side*rx,y,z])
   }
   trim.strand(cord,2.66,0x332e34)
  }else{
   leg.ring([[116,29,36,pos,shift-4],[119,28,36,pos,shift-4],[146,29,35,pos,shift-6]],navy)
  }
  // A rolled rubber heel, a shaped vamp and a stitched foxing strip.
  const footScale=ling?.913:1
  const outsole=ling?0x382f3c:0xbabcc3
  const sole=(u,v,width,height,length,inset=0)=>{
    const a=2*pi*u,r=1-.183*gauss(cos(a)+.372,.391)
    let x=Math.sign(sin(a))*pow(abs(sin(a)),.777)*width*r,z=length*(cos(a)>=0?pow(cos(a),.781):-pow(-cos(a),.781))
    return foot(x,height(v)+max(0,z/length)**5*13.14,(z+49+inset)*footScale)
  }
  for(let [h1,h2,w,d,c]of [[5,16,48,124,0x353242],[16,27,49,126,outsole],[27,32,47,125,ling?navy:white]]){
   leg.patch(36,3,(u,v)=>sole(u,v,w,k=>mix(h1,h2,k),d),c,false,true)
  }
  const upper=(u,v)=>{
   const a=2*pi*u,k=max(0,cos(a)),toe=1-fade(0,.836,k)
   const rx=(47+2*sin(4.31*v))*(ling?1-.731*v*v:1-.16*v*v)
   const h=ling?59+toe*14:66+toe*48+24*gauss(k-.483,.279)+3*sin(a*2.71)
   return sole(u,v,rx,x=>mix(32,h,x),122-(ling?27:74)*v*v,-(ling?4:54)*v*v)
  }
  leg.patch(44,22,(u,v)=>upper(u,v),ling?m.skin:0xe9e6db,false,true)
  leg.patch(44,5,(u,v)=>{
    let p=upper(u,1)
    return [mix(p[0],pos,v),p[1]+v*6,mix(p[2],shift+(ling?41:0),v)]
  },ling?m.skin:navy,false,true)
  for(let band of ling?[77,120]:[72,87,102,117,132]){
   let y=ling?66:70+.45*(132-band)
   const coord=[]
   for(let j=-6;j<=6;j++){
    const v=j/6
    coord.push(foot(v*(ling?39:26),y+(1-v*v)*(ling?6:19)+j*.521,(band+3.12*sin(v*2.7))*footScale))
   }
   trim.strand(coord,ling?14:4.377,ling?navy:white,13,7)
  }
  for(let s of [-1,1]){
   const pts=[]
   for(let j=0;j<10;j++)pts.push(foot(s*44,42+21*sin(j/9*pi)+j*.965,109-j*14.112))
   trim.strand(pts,ling?8.663:5.6,ling?navy:0x757891,17)
  }
 }
 leg.build(group,'Hems and shoes',inkMaterial('hem',{edge:.75}))
 trim.build(group,'Laces',inkMaterial('lace'))
}
