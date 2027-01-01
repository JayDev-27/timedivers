// Eight Basket Market. Lip of a crate, sales label, product and order point
// use one transform. All subdivisions are local to a 4.92 m stall.
import {T,pi,scene,B,C,S,line,solid,instance as I,practical,flush,label} from './engine.js'
import {stream} from './sprigs.js'
import {cable} from './quarter.js'
import {iron,steel,cream,porcelain,lamps,detail,disk,clock} from './props.js'
import {stock,stockModels,goods} from './produce.js'
const teal=0x226964,brick=0x943528,ink=0x242e33,wood=0xae693f,rope=0x9b8059,y=-.53
const recipes=[
 ['新盛果行','FRESH FRUIT',0x236952,[3,0,2,10,0]],
 ['东岸水产','DAY BOATS',0x23587a,[6,11,7,6,11]],
 ['阿霞蔬菜','LEAF & ROOT',0x258163,[4,8,5,1,5]],
 ['青山土产','FARM SHOP',0xa4592a,[9,5,8,4,9]],
 ['老梁海味','SEAFOOD',0xa03528,[7,6,11,7,6]],
 ['鹭园瓜果','CITRUS',0xbd5623,[2,0,3,0,10]]
]
const shelves=[0,4,2,3,1,0,1,5,2,4,3,5,2,0,1,3]
const stampP=[],stampUV=[],stampF=[]
const prices=new Map(),designs=new Map()
let canvas,ctx,index=0
export const baskets=[]
function initialize(){
 canvas=document.createElement('canvas');canvas.width=2048;canvas.height=2048
 ctx=canvas.getContext('2d')
 for(let [id,[cn,name,cost]]of goods.entries()){
  const x=id%4*512,z=Math.floor(id/4)*238
  ctx.fillStyle='#fff0b9';ctx.fillRect(x,z,512,238)
  ctx.fillStyle='#b5331c';ctx.fillRect(x+8,z+8,496,8);ctx.fillRect(x+8,z+221,496,8)
  ctx.font='bold 89px system-ui';ctx.fillStyle='#2e3731';ctx.fillText(cn,x+22,z+137,263)
  ctx.fillStyle='#be2e15';ctx.font='italic bold 130px Georgia';ctx.fillText(cost,x+309,z+158,176)
  ctx.font='bold 32px system-ui';ctx.fillText('元 / 斤',x+344,z+199)
  ctx.fillStyle='#495649';ctx.font='bold 29px Arial';ctx.fillText(name.toUpperCase(),x+30,z+191,274)
  prices.set(id,[x,z,512,238])
 }
 for(let [j,[cn,name,col]]of recipes.entries()){
  const a=j%2*1024,b=744+Math.floor(j/2)*365
  const m='#'+col.toString(16).padStart(6,'0')
  ctx.fillStyle=m;ctx.fillRect(a,b,1024,365)
  ctx.lineWidth=5;ctx.strokeStyle='#f7d78e';ctx.strokeRect(a+13,b+13,998,339)
  ctx.fillStyle='#fff3c5';ctx.font='bold 181px serif';ctx.textAlign='center';ctx.fillText(cn,a+512,b+226,937)
  ctx.font='600 44px system-ui';ctx.fillText('八篓   /   '+name+'   /   在地鲜品',a+512,b+311)
  designs.set(j,[a,b,1024,365])
 }
}
function placard(at,x,h,z,w,d,angle=0){
 const [px,py,sx,sy]=at
 const start=stampP.length/3
 for(let j of [-.5,.5])for(let i of [-.5,.5]){
  stampP.push(x+w*i,h+d*j*Math.cos(angle),z+d*j*Math.sin(angle))
  stampUV.push((px+.5*sx+i*(sx-6))/2048,1.-(py+.5*sy-j*(sy-6))/2048)
 }
 stampF.push(start,start+1,start+2,start+1,start+3,start+2)
}
function signs(){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(stampP,3));g.setAttribute('uv',new T.Float32BufferAttribute(stampUV,2));g.setIndex(stampF)
 const t=new T.CanvasTexture(canvas);t.anisotropy=8;t.colorSpace=T.SRGBColorSpace
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xb88156,emissiveIntensity:.703,roughness:.512}))
 mesh.userData.detail=[-106,-12,58];mesh.name='Enamel shop names • market prices';scene.add(mesh)
}
function basket(x,z,id,n,j,r){
 const cold=[6,7,11].includes(id)
 const base=y+.927,col=cold?0x4f93ac:id===9?0xd4a753:[0xb46732,0xb67e49,0x909152][(n+j)%3]
 const baseMat=cold?'flat':'honey'
 for(let s of [-1,1]){
  B(x+s*.445,base+.083,z,.044,.167,1.518,col,baseMat)
  B(x,base+.088,z+s*.744,.914,.181,.044,col,baseMat)
  B(x,base+.171,z+s*.745,.934,.023,.062,cold?0xf6fffa:0xd8ab70)
  for(let k=-1;k<=1;k++)B(x+.405*k,base+.082,z+s*.768,.037,.186,.019,cold?0x245678:0x714c31,baseMat)
 }
 B(x,base+.026,z,.896,.033,1.439,cold?0xe3eae6:0x563926)
 for(let a of [-1,1])B(x+.408*a,base+.203,z+.723,.024,.263,.026,col,baseMat)
 if(cold)for(let n=0;n<29;n++){
  const dx=r()-.5,dz=r()-.5
  I('box',x+dx*.758,base+.081,z+dz*1.287,.075+r()*.056,.084,.129,n%3?0xe5f5ec:0xbadada,'glass',r()*.82,r(),r())
 }
 const h=base+(cold?.126:id===9?.088:.058)
 stock(id,x,h,z,j*17+n)
 const yTag=base+.239+(j%2?.026:0)
 B(x+.246,base+.134,z+.776,.018,.33,.024,ink)
 B(x+.246,yTag,z+.792,.263,.129,.018,ink,'flat',-.27)
 placard(prices.get(id),x+.246,yTag+.002,z+.804,.248,.117,-.27)
 baskets.push({x,y:h+.131,z:z+.426,id,name:goods[id][1],price:goods[id][2]})
}
export function stall(x,z){
 if(!index)initialize()
 const j=index++,style=shelves[j],r=stream(87901+j*149)
 const [cn,name,c,recipe]=recipes[style]
 const cold=style===1||style===4
 B(x,y+.413,z,4.92,.856,1.514,c,cold?'iron':'wood')
 solid(x,z,4.92,1.514,y,y+.952)
 B(x,y+.878,z,5.031,.085,1.786,cold?0xc9d7d1:cream,cold?'metal':'honey')
 for(let s of [-1,1]){
  B(x,y+.714,z+s*.764,4.821,.071,.087,steel,'metal')
  B(x,y+.157,z+s*.767,4.887,.193,.081,ink,'metal')
  for(let i=-3;i<=3;i++)B(x+.797*i,y+.44,z+.778*s,.037,.706,.047,cold?0xb0cccc:wood,'metal')
 }
 // A lightly sagging coated-cotton awning. Braces tie into the rear posts.
 for(let k=0;k<15;k++){
  const a=x+(k-7)*.347,h=y+2.817+.005*Math.abs(k-7)
  const tint=(k+j)%5===0||((k+j)%5===1&&j%3===0)?0xdac998:c
  B(a,h,z,.349,.066,2.214,tint,'twill',.114)
  B(a,h-.217,z+1.082,.349,.203,.043,tint,'twill')
  I('disc',a,h-.302,z+1.083,.343,.043,.127,tint,'twill',pi/2)
 }
 for(let t of [-1,1]){
  C(x+t*2.36,y+1.407,z-.805,.051,2.912,iron,'metal')
  line([x+t*2.36,y+2.003,z-.805],[x+t*2.36,y+2.676,z+.728],.029,iron)
  C(x+t*1.031,y+2.547,z+.934,.012,.354,ink)
  lamps(x+t*1.828,y+2.261,z+.4,.456,j%2?teal:brick)
  practical(x+t*1.828,y+2.127,z+.4,0xffbd78,2.32,2.834,.55,.044)
 }
 B(x,y+2.228,z+.924,2.115,.728,.096,c,'metal')
 placard(designs.get(style),x,y+2.227,z+.978,2.073,.693)
 for(let n=0;n<5;n++)basket(x-1.914+n*.957,z,recipe[n],n,j,r)
 // A hanging balance on the aisle end.
 const u=x+(j%2?2.388:-2.388),h=y+2.328
 C(u,h+.198,z+.46,.013,.407,ink)
 disk(u,h,z+.46,.137,.108,0x427171,'metal',pi/2)
 disk(u,h,z+.46,.116,.124,porcelain,'flat',pi/2)
 for(let i=0;i<16;i++){
  let a=i*pi/8
  B(u+.089*Math.sin(a),h+.089*Math.cos(a),z+.529,.006,.017,.006,ink,'flat',0,0,-a)
 }
 line([u,h,z+.529],[u+.049,h+.084,z+.529],.006,brick)
 for(let s of [-1,1])line([u,h-.129,z+.46],[u+s*.117,h-.51,z+.452],.005,iron)
 I('bowl',u,h-.51,z+.462,.271,.045,.27,steel,'metal')
}
function coldStorage(){
 for(let i=0;i<6;i++){
  const u=-124.061+i*7.224
  B(u,y+1.539,-22.714,6.838,3.069,.188,i%2?0x4a645f:0x3d6269,'iron')
  for(let j of [-1,1]){
   B(u+3.38*j,y+1.618,-22.592,.132,3.236,.149,iron,'metal')
   B(u+.127*j,y+1.402,-22.57,.048,.404,.093,steel,'metal')
  }
  B(u,y+1.524,-22.581,.061,3.114,.041,iron)
  B(u,y+3.114,-22.548,6.96,.208,.224,0xb8a57d,'metal')
  label(u,y+2.372,-22.587,1.596,.453,['冷库 01','冷库 02','清洁区','卸货区','冷库 03','冷库 04'][i],'#eae3cb','#305b64')
  if(i===2||i===3)continue
  for(let k=0;k<3;k++){
    let x=u-1.856+k*.957
    for(let h=0;h<1+(i+k)%4;h++){
     let a=y+.197+.386*h
     B(x,a,-21.823,.846,.361,.64,(h+k)%2?0x426b86:0x275142,'metal')
     for(let j=0;j<3;j++)B(x,a+.174-.099*j,-21.49,.887,.04,.064,0x75a497)
     B(x,a+.16,-21.834,.871,.041,.683,0x6595a4)
     B(x,a+.068,-21.487,.185,.063,.051,ink)
    }
    solid(x,-21.823,.85,.647,y,y+(1+(i+k)%4)*.386)
  }
 }
}
function gutters(){
 for(let dz of [-.714,-7.397,-14.241,-20.117]){
  // Breaks at the entrance and the service aisle.
  for(let u of [-125,-121,-117,-113,-109,-105,-101,-97,-93,-89]){
   B(u,y+.006,dz,3.997,.013,.143,ink)
   for(let k=0;k<31;k++)B(u-1.956+k*.129,y+.017,dz,.073,.019,.137,0x727672,'metal')
  }
 }
 for(let s of [-1,1]){
  for(let v of [-121,-112,-100,-91]){
   B(v+s*1.4,y+.007,-18.996,2.123,.014,.077,0xd4bc71)
   B(v+s*2.426,y+.007,-20.535,.077,.014,3.078,0xd4bc71)
  }
  for(let i=0;i<13;i++)B(-106+s*2.199,y+.006,-1.511-i*1.61,.084,.015,.981,0xd2ab55)
 }
}
function aisle(){
 // Rows of swallowtail pennants, laneway signs and lamps.
 const tints=[0xbf3b26,0xd49a2d,0x257878,0x913929,0xded197]
 let r=stream(142)
 const tri=[],col=[],f=[]
 for(let k=0;k<4;k++){
  const z=-3.243-5.782*k
  for(let i=0;i<4;i++){
   const x=-128+11*i,h=y+4.549
   cable([x,h,z],[x+11,h,z],.592,.014,ink)
   for(let j=0;j<16;j++){
    let q=(j+.5)/16,u=x+q*11,w=h-2.368*q*(1-q)
    let l=.398+r()*.163,n=tri.length/3
    const c=new T.Color(tints[(i+j+k*2)%5])
    tri.push(u-.25,w,z,u+.25,w,z,u-.177,w-l,z+.158,u,w-l*.72,z+.061,u+.177,w-l,z+.18)
    for(let j=0;j<5;j++)col.push(c.r,c.g,c.b)
    f.push(n,n+1,n+3,n,n+3,n+2,n+3,n+1,n+4)
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(tri,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(f);geo.computeVertexNormals()
 const flags=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.786}))
 flags.name='Awning flags';flags.receiveShadow=flags.castShadow=true;scene.add(flags)
 for(let i=0;i<3;i++){
  const z=-4.922-6.624*i
  for(let side of [-1,1]){
   const x=-106+side*2.784
   B(x,y+2.779,z,.834,1.956,.068,i%2?teal:brick,'twill')
   B(x,y+3.789,z,.987,.046,.064,iron)
   for(let s of [-1,1])C(x+s*.363,y+4.447,z,.013,1.392,ink)
   const cn=(side>0?['海鲜','蔬果','干货']:['鲜果','水产','出口'])[i]
   for(let k=0;k<2;k++)label(x,y+3.189-k*.824,z+.047,.664,.721,cn[k],'#ffeabe',i%2?'#285c5a':'#ae3726')
   for(let k=0;k<11;k++)C(x-.367+k*.073,y+1.724,z,.008,.173,rope)
  }
 }
 label(-106,y+3.742,-22.808,5.15,.947,'八 篓 街 坊 市 集','#ffda82','#b43728',0,'04:30  —  20:00')
 clock(-106,y+4.804,-22.76,.531,6,39)
}
export function marketDetails(){
 signs();stockModels();coldStorage();gutters();aisle()
 detail('Eight Basket • covered aisles',-106,-11,53)
}
