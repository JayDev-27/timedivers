// Street tenants. Keep a shop's fascia, night light, counter and adjacent
// display cases together. One painted sign texture serves all buildings.
import {T,v,pi,obj,texture,nocturne,practical,B,C,line,model} from './engine.js'
import {stream} from './sprigs.js'
import {shrub} from './understory.js'
import {newsprint} from './newsprint.js'
import {laundry} from './washline.js'
const ink=0x2c3839,steel=0x838b86,ivory=0xefe1be,wood=0x6f4d35,clay=0xa45e3e,brass=0xc79653
const tenants=[
 ['同安粮油','RICE & GRAIN',[1,0],0x47685a,0xe7c877],
 ['华南药房','HUA NAN PHARMACY',[7,11],0x296e63,0xfff1d4],
 ['老码头海味','DRIED SEAFOOD',[0,4],0x385c72,0xf3dfb1],
 ['小林钟表','LIN WATCH REPAIR',[10,11],0x634433,0xf7c479],
 ['鹭岛饼铺','PASTRY HOUSE',[5,1],0x9d3327,0xf3c076],
 ['春光美发','CHUN GUANG SALON',[8,10],0x43675f,0xffe0b7],
 ['榕城百货','DEPARTMENT STORE',[1,7],0xb05231,0xffdf9c],
 ['兴记裁缝','XING TAILORING',[10,12],0x4b5d66,0xffecd4],
 ['武夷茶庄','WUYI TEA',[2,6],0x594232,0xe9c587],
 ['东林文具','STATIONERY',[9,3],0x9d3628,0xffe7bf],
 ['永安修车','CYCLE REPAIRS',[11,0],0x424f5b,0xffca5c],
 ['香菇咸饭','RICE KITCHEN',[4,15],0x984031,0xfcd591],
 ['丽人布店','FINE TEXTILES',[12,10],0x715069,0xf5e4d3],
 ['长青电器','HOME APPLIANCES',[11,7],0x1f797b,0xffebbd],
 ['文昌书店','WEN CHANG BOOKS',[3,9],0x714538,0xf5e1c3],
 ['燕家馄饨','WONTON HOUSE',[15,4],0xaa362b,0xffd28e],
 ['阿婆杂货','A-PO GROCER',[0,1],0x3b6b68,0xffdfb0],
 ['新月西点','NEW MOON BAKERY',[5,6],0xad5636,0xfbdcab],
 ['远航邮社','POSTAGE & STAMPS',[11,3],0x326655,0xefe6cd],
 ['双喜糖行','CANDY HOUSE',[0,2],0xad3535,0xf6ce89],
 ['林海花店','FOREST FLOWERS',[10,8],0x386660,0xffedd5],
 ['南门旅社','SOUTH GATE INN',[8,11],0x664044,0xf3c674],
 ['爱华五金','HARDWARE',[1,11],0x2b637b,0xffebcf],
 ['海风磁带','SEA BREEZE RECORDS',[9,12],0x304f5b,0xffcc74],
 ['中山印务','ZHONGSHAN PRINT',[10,11],0x345673,0xf4e5c9],
 ['雪山冰室','SNOW CAP ICE',[6,5],0x317f84,0xfcf3d6],
 ['青石眼镜','QINGSHI OPTICS',[12,7],0x4a5a68,0xf5debf],
 ['红砖面馆','BRICK LANE NOODLES',[4,5],0xa73829,0xffe7a6],
 ['海兴客栈','SEAFARER LODGE',[8,11],0x306061,0xffdea5],
 ['永福陶瓷','FINE PORCELAIN',[2,10],0x385463,0xeedab9],
 ['南音琴行','NANYIN MUSIC',[12,8],0x714039,0xf5d7b8],
 ['泉水茶舍','SPRING TEA',[2,8],0x366352,0xf8e0b6]
]
const placed=[]
function shopType(x,z){
 const r=stream(Math.floor((x+357)*41847+(z+222)*71341))
 let k=Math.floor(r()*tenants.length)
 for(let i=0;i<tenants.length;i++){
  if(placed.every(o=>o.trade!==k||Math.hypot(o.x-x,o.z-z)>119))break
  k=(k+13)%tenants.length
 }
 placed.push({x,z,trade:k})
 return k
}
export function tenancy(x,z,w,b,face){
 const s=face<2?1:-1,edge=z+(s===1?b:0)
 if(face%2)return null
 const high=s===1&&Math.abs(edge+102)<4||s===-1&&edge>=-90&&edge< -85
 const quay=s===-1&&edge===138||s===1&&Math.abs(edge-169)<1.44
 const salt=s===1&&Math.abs(edge)<6||s===-1&&Math.abs(edge-12)<5
 const park=s<0&&edge===54||s>0&&Math.abs(edge-42)<.77
 if(!salt&&!high&&!quay&&!park)return null
 let k=shopType(x+w*.5,edge),[cn,en,plates,tint,light]=tenants[k]
 const style=stream(Math.floor((x+582.54)*70355+(z+264.801)*7307))
 const type=Math.floor(style()*5)
 const signColor=type===2?ivory:tint,paint=type===2?tint:light
 return {k,cn,en,tint,signColor,light:paint,type,plates,s,edge,quay,shade:style(),style,trade:true}
}
const colors=n=>'#'+n.toString(16).padStart(6,'0')
let signs
function signMaterial(){
 if(signs)return signs
 const canvas=document.createElement('canvas');canvas.width=3072;canvas.height=1792
 const c=canvas.getContext('2d')
 c.textBaseline='middle';c.textAlign='center'
 for(let [i,[cn,en,tiles,tint,light]] of tenants.entries()){
  c.save();c.translate((i%4)*768,Math.floor(i/4)*224)
  c.fillStyle='#131313';c.fillRect(0,0,768,224)
  c.fillStyle='#fff';c.strokeStyle='#fff';c.lineWidth=1.88
  c.strokeRect(6,6,756,113)
  // Offset the dark stroke for depth and give the glyphs room to breathe.
  c.font=(i%2?'800 79px serif':'800 76px sans-serif')
  const dx=Math.min(115,649/(cn.length+.61))
  for(let j=0;j<cn.length;j++)c.fillText(cn[j],384+(j-(cn.length-1)/2)*dx,64,103)
  if(i%3===0){
   c.lineWidth=2.5
   for(let x of [76,692]){c.beginPath();c.arc(x,61,23.5,0,2*pi);c.stroke();c.font='bold 27px serif';c.fillText(cn[0],x,62)}
  }else{
   for(let x of [32,665])for(let y of [53,64])c.fillRect(x,y,71,3)
  }
  c.font='700 24px Arial'
  c.fillText(en,384,159,662)
  c.fillRect(27,154,106,2);c.fillRect(635,154,106,2)
  c.font='bold 18px Arial'
  c.fillText('鹭 湾　   •   　'+(17+i*2)+' 号',384,204)
  c.restore()
 }
 const tex=new T.CanvasTexture(canvas);tex.anisotropy=4
 signs=new T.MeshStandardMaterial({map:tex,roughness:.646,vertexColors:true})
 signs.onBeforeCompile=s=>{
  s.uniforms.twilight=nocturne
  s.vertexShader='attribute vec3 lettering;varying vec3 signInk;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n signInk=lettering;')
  s.fragmentShader='varying vec3 signInk;uniform float twilight;\n'+s.fragmentShader.replace('#include <map_fragment>',`
  vec3 enamel=texture2D(map,vMapUv).rgb;
  diffuseColor.rgb=vec3(1.);
  `).replace('#include <color_fragment>',`
  diffuseColor.rgb=mix(vColor.rgb,signInk,smoothstep(.094,.84,enamel.r));
  `).replace('#include <opaque_fragment>',`
  outgoingLight+=twilight*(.139*vColor.rgb+enamel.r*signInk*.834);
  #include <opaque_fragment>`)
 }
 return signs
}
export function districtTrim(x,z){
 const q=stream(Math.floor((x+71.2)*67135+(z+61.2)*2970181))
 const laundryLine=laundry(Math.floor(q()*359825)),p=[],uv=[],index=[],bg=[],fg=[]
 const prints=newsprint()
 let count=0
 const placard=(x,y,z,w,h,s,shop,part=0)=>{
  const u0=shop.k%4*.25,v0=1-Math.floor(shop.k/4)/8,start=p.length/3
  const [first,last]=[[2,124],[132,184],[189,223]][part]
  for(let v of [0,1])for(let u of [0,1]){
   p.push(x+(u-.5)*w*s,y+(.5-v)*h,z)
   uv.push(u0+.00082+u*.2483,v0-(first*(1-v)+last*v)/1792)
   bg.push(...new T.Color(shop.signColor).toArray())
   fg.push(...new T.Color(shop.light).toArray())
  }
  index.push(start,start+2,start+1,start+1,start+2,start+3)
 }
 let printsMade=0
 function storefront(bay){
  const {cx,y,h,w,n,step,s,t,ff,doorPos,shop}=bay
  if(!shop)return
  const {type,tint,light,signColor,k,quay}=shop
  const a=s>0?0:pi,face=t+s*.237,r=shop.style
  const signH=type===2?.729:.819
  const crown=3.005+.081*shop.shade
  ff(0,crown,.16,w-.119,signH+.146,.263,type===2?wood:ink,'metal')
  ff(0,crown,.301,w-.182,signH,.101,signColor,'metal')
  const width=Math.min(w-.213,8.229)
  placard(cx,y+crown,t+.364*s,width,signH,s,shop)
  for(let hh of [-1,1])ff(0,crown+hh*(signH*.5+.041),.339,w-.217,.074,.157,type===4?ivory:brass,'metal')
  for(let u of [-1,1]){
   let x=u*(w*.5-.148)
   ff(x,1.37,.114,.196,2.74,.225,shop.type===3?wood:tint,'metal')
   ff(x,.441,.14,.263,.937,.294,ink,'stone')
   ff(x,2.527,.123,.332,.157,.416,brass,'metal')
   ff(x*.743,crown+.513,.478,.061,.044,.601,ink,'metal')
   ff(x*.743,crown+.453,.778,.204,.113,.202,ink,'metal',-.31*s)
   ff(x*.743,crown+.395,.763,.159,.025,.157,0xfde3b8,'glow')
   practical(cx+x*.746,y+crown+.323,t+s*.792,0xffd597,3.418,3.533,.752,.08)
  }
  let u=doorPos
  const w0=1.56
  ff(u,.143,.278,w0+.306,.342,.531,0xb3a78c,'stone')
  ff(u,.291,.494,w0+.337,.052,.19,0xc6b99b,'stone')
  for(let j of [-1,1]){
   ff(u+j*.807,1.343,.174,.095,2.393,.167,ink,'metal')
   ff(u+j*.746,1.341,.205,.036,2.337,.078,light,'metal')
   ff(u+.286*j,.593,.113,.474,.498,.051,wood,'honey')
  }
  ff(u,1.16,.181,1.497,.057,.09,ink,'metal')
  ff(u,2.285,.187,1.521,.057,.07,ivory,'metal')
  ff(u-.543*s,1.186,.239,.049,.428,.081,brass,'metal')
  for(let y0 of [.994,1.38])ff(u-.543*s,y0,.202,.068,.042,.173,brass,'metal')
  // The small address plate, shop poster and meter are real objects.
  const post=(doorPos<0?1:-1)*1.063+doorPos
  ff(post,1.643,.173,.355,.511,.124,steel,'metal')
  ff(post,1.716,.248,.251,.182,.073,ink,'metal')
  for(let i=0;i<3;i++)ff(post,1.478+.029*i,.239,.218,.012,.023,ink)
  ff(post,2.191,.126,.056,.695,.052,ink,'metal')
  ff(u+s*.257,1.964,.216,.359,.249,.027,signColor,'metal')
  placard(cx+u+s*.257,y+1.937,t+s*.237,.353,.131,s,shop,2)
  let xx=doorPos+(doorPos>0?-1:1)*step
  if(n>=2&&Math.abs(xx)<w*.5){
   ff(xx,1.028,.193,.731,.487,.027,ivory,'flat')
   prints.print(cx+xx,y+1.056,t+.216*s,.684,.375,a,(k+5)%24)
   printsMade++
  }
  // A shallow hood on the roller shops and a deep fabric valance on the others.
  const ext=type===0?.554:type===4?.808:1.255+.295*r(),count=Math.ceil((w-.377)/.494)
  const widthM=w-.314,slant=type===0?.116:.223
  const cloth=type===2?0x708176:shop.tint
  const top=2.606
  for(let i=0;i<count;i++){
   let dx=widthM/count,u=(i+.5)*dx-widthM*.5
   const shade=type===1&&i%2||type===2&&i%3===2?ivory:cloth
   ff(u,top+.058-ext*.507*Math.sin(slant),ext*.5+.248,dx+.003,.049,ext,shade,type===0?'metal':'twill',slant*s)
   ff(u,top-.031-ext*Math.sin(slant),ext+.23,dx+.001,.179,.044,shade,'twill')
  }
  let below=top-.213-ext*Math.sin(slant)
  ff(0,below+.078,ext+.23,widthM,.029,.058,ivory,'metal')
  ff(0,below+.237,ext+.213,widthM+.113,.044,.082,ink,'metal')
  for(let i=0;i<=n;i++){
   let x=(i/n-.5)*(w-.396)
   line([cx+x,y+2.023,t+.165*s],[cx+x,y+below+.173,t+(ext+.193)*s],.019,ink,'metal',true)
   ff(x,2.241,.16,.074,.569,.086,steel,'metal')
  }
  if(ext>1.1)placard(cx,y+below+.162,t+(ext+.268)*s,Math.min(w*.368,3.635),.144,s,shop,1)
  if(quay||shop.shade>.623){
    const d=doorPos<0?1:-1
    const ix=cx+d*(w*.5-.515)
    for(let q of [3.141,4.403])ff(ix-cx,q,.666,.054,.071,1.206,ink,'metal')
    let kw=ix-cx
    ff(kw,3.762,1.031,.194,1.117,.74,shop.tint,'metal')
    for(let j of [-1,1]){
     ff(kw+.101*j,3.762,1.032,.027,.917,.522,ivory,'metal')
     for(let s1 of [-1,0,1])ff(kw+.124*j,3.771+s1*.243,1.032,.032,.169,.199,shop.tint,'metal')
    }
  }
  practical(cx+u,y+2.294,t+s*.794,0xffc772,7.643,4.427,.647,.13)
 }

 function upper(bay){
  const {cx,z0,w,y,h,n,step,s,t,ff,shop,pitch,stories,balconies,ornate,facing}=bay
  const style=shop?.tint||[0x3e6159,0x4e6e7a,0x393c3a,0x7a5045][Math.floor(q()*4)]
  let rods=shop?.shade??q(),rail=rods>.469||facing
  if(stories<2||!facing&&q()>.413)return
  let high=q()>.7?Math.min(stories,5):Math.min(stories,3)
  const dry=shop?q()>.47:q()>.848
  for(let j=0;j<n;j++){
   let u=step*(j+.5)-w*.5,span=step*.571
   for(let k=1;k<high;k++){
    const a=k*pitch
    const g=ornate&&balconies&&j%2===1
    let r=span+.117
    ff(u,a+2.663,.191,r+.181,.079,.462,style,'metal',.129*s)
    if(!rail||k>1&&q()<.381)continue
    for(let i of [-1,1]){
     ff(u+i*r*.5,a+1.756,.188,.042,1.792,.229,style,'metal')
     ff(u+i*r*.498,a+1.798,.313,.076,1.765,.064,style,'metal')
    }
    for(let h of [.897,1.064,2.293,2.527])ff(u,a+h,.318,r+.057,.038,.059,style,'metal')
    const cnt=Math.max(7,Math.ceil(span/.178))
    for(let i=1;i<cnt;i++)ff(u+r*(i/cnt-.5),a+1.716,.319,.018,1.653,.021,style,'metal')
    if(q()<.37){
     const x=cx+u,z=t+s*(g?.719:.535)
     B(x,y+a+.796,z,1.242,.095,.563,steel,'metal')
     B(x,y+a+.97,z,1.078,.278,.269,q()>.5?clay:style,'metal')
     B(x,y+a+1.116,z,1.145,.067,.308,ivory,'metal')
     for(let j=-1;j<=1;j++)shrub(x+.309*j,y+a+1.148,z,.558,.319+q()*.261,.425,j===0?0x619349:0x649552)
    }
   }
  }
  // A dark narrow wash line stays below the upper rain hood.
  if(dry&&n>1){
   const dz=t+1.164*s,dx=cx-w*.5+1.024
   const h=y+pitch+2.436,len=Math.min(w-2.03,4.863)
   line([dx,h,dz],[dx+len,h,dz],.016,steel,'metal')
   for(let x of [dx,dx+len]){
    line([x,h,t+.121*s],[x,h,dz],.025,style,'metal')
    line([x,h-.522,t+.16*s],[x,h,dz],.018,ink,'metal')
   }
   let start=dx+.418
   for(let i=0;i<5&&start<dx+len-.358;i++){
    const shirt=q()>.489
    const w=shirt?.869:.632
    laundryLine.clothPanel(start,h,dz,w,shirt?.744:.851+q()*.196,s>0?0:pi,shirt?'shirt':'towel')
    start+=w+.147
   }
  }
  // Oxidised rain pipes, junction straps, brick tie plates and AC condensate.
  const u=w*.5-.339
  ff(u,h*.482,.178,.096,h*.952,.126,0x6a6d5e,'metal')
  for(let k=0;k<stories;k++){
   ff(u,k*pitch+1.382,.186,.154,.068,.188,steel,'metal')
   ff(u,k*pitch+2.475,.225,.197,.11,.166,style,'metal')
  }
  if(shop&&q()<.762){
   const x=cx-w*.5+.492,z=t+.611*s
   let a=[x,y+3.826,z],b=[x+w*.907,y+3.887,z]
   for(let h of [0,.095]){
    let last=[a[0],a[1]+h,a[2]]
    for(let i=1;i<=9;i++){
     let u=i/9,next=[x+w*.907*u,a[1]+u*.061-1.347*u*(1-u)+h,z]
     line(last,next,.014,ink,'metal');last=next
    }
   }
   for(let p of [a,b])B(p[0],p[1],p[2]-.214*s,.055,.114,.507,steel,'metal')
  }
 }
 function finish(){
   if(index.length){
    const geo=new T.BufferGeometry()
    for(let [name,a,n] of [['position',p,3],['uv',uv,2],['color',bg,3],['lettering',fg,3]])geo.setAttribute(name,new T.Float32BufferAttribute(a,n))
    geo.setIndex(index);geo.computeVertexNormals()
    const panels=obj(geo,signMaterial(),0,0,0,false)
    panels.name='Lane shop signs';panels.userData.detail=[x,z,132]
   }
   if(printsMade)prints.finish('Lane shop posters',x,z,56)
   laundryLine.finish('Washing at the transoms',x,z,71)
 }
 return {front(bay){storefront(bay);upper(bay)},finish}
}
