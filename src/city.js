import {T,scene,nocturne,rand,pick,mix,pi,clamp,model,material,mats,instance as I,B,C,S,solid,line,flush,obj,label,v} from './engine.js'
import {height,floor,ink,teal,blue,green,antique,coffee,fen,cable,frame} from './quarter.js'
import {iron,steel,porcelain,ebony,rust,cream,disk,hoop,wall,table,stool,lamps,clock,bike,plant,lunch,postbox,vase,paper,detail} from './props.js'
import {walls} from './lane.js'
const paint=[0x4d776a,0x6a4940,0xa34638,0x436d79,0xd48242,0x48604a],pale=0xefdfc2
import {windowRooms} from './interior.js'
import {tenancy,districtTrim} from './trades.js'
const names=['粮油','华南药房','海味行','小林钟表','老街饼铺','美发','榕城百货','兴记裁缝','茶叶','东林文具','修车','咸饭','花溪服饰','长青照明','文昌书店','馄饨店','阿婆杂货']
const fronts=new Map(),interior=(tile)=>new T.Color().setRGB((tile+.5)/16,.319,.279)
function shops(x,z,w,b,y,h,pal,fittings,phase){
 const cx=x+w*.5,cz=z+b*.5
 const c=pick(paint),trim=pick([0xf0dfc7,0x997250,0xd0ab8a,0x917a6a,0xe0bf94])
 const stories=Math.round(h/3.24),pitch=h/stories
 const ornate=h<14&&rand()<.46,balconies=rand()>.51
 if(phase===0){
   const col=walls[pal],m=pal===0&&rand()>.44?'brick':pal===2?'aged':'wall'
   B(cx,y+h*.5-.67,cz,w,h+1.34,b,col,m)
   solid(cx,cz,w,b)
   B(cx,y+h-.176,cz,w+.434,.229,b+.439,trim,'stone')
   B(cx,y+h+.143,cz,w+.142,.275,b+.134,0xcbb699,'flat')
   B(cx,y+.258,cz,w+.055,.678,b+.055,0x928576,'stone')
   if(ornate){
     B(cx,y+h+.831,cz+b*.244,w+.728,.264,b*.585,0xc98773,'tile',.277)
     B(cx,y+h+.831,cz-b*.244,w+.728,.264,b*.585,0xcc8663,'tile',-.277)
   }else{
     B(cx-w*.202,y+h+.913,cz,w*.45,1.87,b*.544,col,'wall')
     if(rand()<.59){C(cx+w*.267,y+h+1.24,cz-b*.264,.946,2.08,0x9b9e93,'metal');C(cx+w*.267,y+h+2.241,cz-b*.264,.989,.082,iron)}
   }
   if(h>17){
    let tx=cx+w*.13;C(tx,y+h+3.66,cz,.081,7.42,iron,'metal')
    for(let j=0;j<3;j++)B(tx,y+h+5.02+j*.658,cz,2.155,.066,.093,steel)
   }
   for(let k=1;k<stories;k++)B(cx,y+pitch*k+.167,cz,w+.201,.146,b+.21,trim,'stone')
 }
 for(let face=0;face<4;face++){
   const sign=face>1?-1:1,turned=face%2===1
   let length=turned?b:w,off=turned?w/2:b/2
   let n=Math.floor(length/2.96),step=length/n
   const ff=(pos,dy,t,ww,hh,dd,clr,mat='flat',rx=0)=>{
    let ox=turned?(off+t)*sign:pos,oz=turned?pos:(off+t)*sign
    B(cx+ox,y+dy,cz+oz,ww,hh,dd,clr,mat,rx,turned?pi/2:0)
   }
   const shutter=face===0&&Math.abs(z+b)<6||face===2&&Math.abs(z-12)<5||face===0&&Math.abs(z+b+102)<4||face===2&&z===-90||face===2&&z===138
   const key=x+'/'+z+'/'+face
   if(!phase){
    const trader=tenancy(x,z,w,b,face)
    const door=trader&&n>=3?(trader.k%3===2?0:trader.k%3===1?n-1:Math.floor(n/2)):Math.floor(n/2)
    fronts.set(key,{shop:trader,door,trim,c,ornate,balconies})
   }
   const opts=fronts.get(key),shop=opts.shop
   if(phase>0&&!turned)fittings.front({cx,y,h,w,n,step,s:sign,t:cz+sign*off,ff,doorPos:step*(opts.door+.5)-length*.5,pitch,stories,ornate:opts.ornate,balconies:opts.balconies,shop,facing:!!shop||Math.abs(z-12)<7||Math.abs(z+b)<6})
   for(let j=0;j<n;j++){
     let u=step*(j+.5)-length*.5
     if(phase===0){
      for(let k=0;k<stories;k++){
       let door=k===0&&j===opts.door,front=shop&&!k,hh=k*pitch+(door?1.236:front?1.451:1.736)
       let ww=door?Math.min(1.563,step*.716):step*(front?.81:.569)
       let col=pick([0x304554,0x4b5f61,0x646564,0x2e454f,0x454a4e])
       const tint=front?interior(shop.plates[j%2]):col
       ff(u,hh,.039,ww,door?2.477:front?1.871:1.713,.128,door?(front?shop.tint:c):tint,door?'wood':front?'showcase':'bay')
       if(!door){
        ff(u,k*pitch+(front?.491:.81),.142,ww+.188,.139,.345,front?shop.tint:trim,front?'metal':'stone')
        if(front){
         ff(u,.263,.098,ww+.057,.462,.181,shop.tint,'metal')
         for(let side of [-1,1])ff(u+side*(ww*.5-.023),1.424,.14,.084,1.995,.154,shop.tint,'metal')
         ff(u,2.357,.162,ww+.017,.079,.141,shop.tint,'metal')
         ff(u,.437,.212,ww+.079,.033,.084,shop.light,'metal')
        }
       }else{
        ff(u,2.513,.124,ww+.364,.165,.654,front?shop.tint:trim,'stone')
        ff(u,1.72,.106,ww-.248,front?1.136:.924,.044,front?tint:0x263e45,front?'showcase':'bay')
        if(!front){
         ff(u+.56,1.202,.154,.055,.297,.051,0xb78649,'metal')
         ff(u,.301,.218,ww+.146,.101,.483,trim,'stone')
        }
       }
       if(!k||!balconies||j%2!==1||!ornate)continue
       ff(u,k*pitch+.293,.409,step*.779,.169,1.02,pale,'wall')
       ff(u,k*pitch+.746,.889,step*.764,.775,.135,c,'wall')
       ff(u,k*pitch+1.16,.899,step*.79,.085,.202,pale,'stone')
      }
     }else{
      if(j===0){
       ff(-length/2+.264,h*.5,.086,.102,h,.172,0x787166,'metal')
       for(let k=0;k<stories;k++)ff(-length/2+.264,k*pitch+.675,.124,.133,.084,.174,iron,'metal')
      }
      if(face===1||face===3)continue
      let u0=cx+u,z0=cz+sign*(off+.417)
      // Retain the next legacy palette pick so the district seed stays stable.
      if(shutter&&j===0)pick(names)
      if(j===1&&stories>1){
       ff(u+.857,pitch+1.468,.287,.829,.524,.426,0xb2b2a6,'metal')
       for(let i=0;i<5;i++)ff(u+.804,pitch+1.281+i*.084,.514,.684,.031,.033,iron)
      }
      if(n>2&&j===0&&pal%2===0)for(let k=0;k<3;k++)rand()
     }
   }
 }
}
export function blocks(d){
 windowRooms()
 const regular=d.massing.filter(([x,z,w,b])=>!(z>-15.95&&z<0&&x>=-34&&x<39)&&!(z>-16&&z<0&&x>-64&&x<-46)&&!(x===-3.5&&z===12))
 const add=[[11.15,12,5.21,12,-.13,10.05,1],[-61.85,-13.75,5.01,13.58,0,7.32,2],[-21.565,-12.07,6.642,11.955,.0,10.35,3],[36.57,-11.553,5.56,11.348,.0,7.56,2]]
 const lots=regular.concat(add)
 for(let p of lots)shops(...p,false,0)
 flush('City • courtyards',true,73)
 const cells=new Map()
 for(let lot of lots){
  let [x,z,w,b]=lot;const u=Math.round((x+w/2)/48)*48,t=Math.round((z+b/2)/48)*48,key=u+'/'+t
  if(!cells.has(key))cells.set(key,{u,t,lots:[]})
  cells.get(key).lots.push(lot)
 }
 for(let {u,t,lots} of cells.values()){
  const fittings=districtTrim(u,t)
  for(let lot of lots)shops(...lot,fittings,1)
  fittings.finish()
  flush('Block details').userData.detail=[u,t,85]
 }
}
