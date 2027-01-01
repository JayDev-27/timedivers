import {T,group,part,card,pad,pi,sin,cos,wire,brass,buff,rust,night,lead,egg} from './kit.js'
// A continuous welt, vamp, shaft and hollow cuff. The last four rows of
// the section bend back into the boot and share the silhouette of the rim.
const outline=[
 [ .026,.084,-.117,.285],[ .034,.094,-.122,.294],
 [ .048,.094,-.123,.295],[ .049,.093,-.122,.294],
 [ .061,.092,-.119,.291],[ .071,.088,-.117,.286],
 [ .083,.087,-.116,.282],[ .105,.085,-.112,.273],
 [ .121,.084,-.109,.254],[ .134,.081,-.108,.222],
 [ .149,.078,-.106,.171],[ .171,.076,-.104,.133],
 [ .192,.075,-.106,.104],[ .207,.078,-.109,.095],
 [ .217,.081,-.11,.095],[ .224,.079,-.11,.092],
 [ .246,.078,-.113,.088],[ .281,.082,-.119,.089],
 [ .349,.088,-.13,.094],[ .405,.093,-.138,.099],
 [ .446,.1,-.145,.103],[ .456,.103,-.149,.106],
 [ .464,.103,-.149,.106],[ .468,.098,-.145,.102],
 [ .466,.091,-.138,.095],[ .46,.089,-.135,.093],
 [ .442,.089,-.135,.093],[ .385,.082,-.122,.089],
 [ .221,.069,-.115,.075],[ .165,.063,-.112,.063],[.155,0,-.033,-.033]]
function skin(g,from,to,c,k=0){
 const coords=[],faces=[],ring=52
 for(let j=from;j<=to;j++){
   const [y,rx,back,tip]=outline[j],r=(tip-back)*.5
   for(let i=0;i<ring;i++){
     const a=i*pi*2/ring,s=sin(a),h=cos(a),stretch=j<11?.727:.936
     const z=(tip+back)*.5+(r+k)*Math.sign(h)*Math.pow(Math.abs(h),stretch)
     const x=(rx+k)*Math.sign(s)*Math.pow(Math.abs(s),stretch)*(1+.093*h*(j<12?1:0))
     coords.push(x,y+(j>12?.014*h*Math.min(1,(j-12)*.13):0),z)
     if(j>from){
       const u=(j-from-1)*ring+i,v=(j-from-1)*ring+(i+1)%ring
       faces.push(u,v,u+ring,v,v+ring,u+ring)
     }
   }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 geo.setIndex(faces);geo.computeVertexNormals();g.append(geo,0,0,0,1,1,1,c)
 geo.dispose()
}
export function gumboot(parent,x,y,z,right=false){
 const it=group(parent,x,y,z,[0,right?.227:-.17])
 part(it,'Vulcanised rubber • 06',g=>{
   for(const [i,j,c]of [[0,3,0x292933],[3,4,0xb76619],[4,6,0xffbb24],[6,20,0xec9c1a],[20,21,0x85431e],[21,24,0x432828],[24,26,0x8e6436],[26,27,0x493021],[27,30,0x271c1a]])skin(g,i,j,c)
   for(let i=0;i<10;i++){
     const z=-.093+i*.039
     for(let s of [-1,1]){
       const w=.075-(i===0||i===9?.022:i===1?.008:0)
       g.round(s*w*.5,.019,z,w,.035,.026,0x252732,[0,.252*s])
     }
   }
   g.round(0,.029,.07,.137,.016,.344,night)
   for(const s of [-1,1]){
     wire(g,[[s*.074,.184,-.012],[s*.077,.212,-.012],[s*.079,.263,-.016],[s*.091,.382,-.017],[s*.101,.453,-.021]],.0032,0xe38e15)
     for(let j=0;j<3;j++)g.curve([[s*.073,.068+j*.012,.246-j*.005],[s*.087,.068+j*.012,.181-j*.003],[s*.087,.068+j*.012,.104]],.0027,0xf7b12e)
   }
   skin(g,18,19,0xffcb42,.002)
   const stripe=[[.335,.088,-.127,.092],[.345,.088,-.131,.096],[.402,.094,-.139,.101],[.412,.096,-.141,.103]]
   for(let k=0;k<4;k+=2){
    const first=outline.length
    outline.push(stripe[k],stripe[k+1]);skin(g,first,first+1,0x613426,.0045)
    outline.length=first
   }
   g.round(0,.426,-.149,.049,.109,.011,0x623027)
   g.rod([0,.403,-.155],[0,.403,-.165],.008,brass,true)
   for(let j=0;j<25;j++){
    const u=(j*13%49)/850-.028
    const p=.153+.103*((j*7%25)/25)
    const a=.136-.48*(p-.202)-.675*Math.abs(u)
    g.orb(u-.03,a,p,.006,.0026,.004,0xc08734)
   }
 })
 const tag=group(it,0,.282,.092,[-.101,0,-.057])
 part(tag,'Stitched work number',g=>g.round(0,0,-.001,.117,.065,.016,0x95401d))
 card(tag,0,0,.0086,.107,.052,[],buff,d=>{
   d.text('B A O   /   0 6',.5,.354,.129)
   d.text('西 港 织 网 间',.5,.73,.083,rust)
 },328)
 pad(it,0,.003,.071,.389,.621)
 pad(it,0,.004,.073,.277,.554,night,.51)
 return it
}

