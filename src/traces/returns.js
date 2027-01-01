// Permanent changes. All coordinates are local to the object that survived
// the cut. Each object can be revisited in free roam after closing its file.
import {T,scene,group,card,part,wire,pin,cyl,pad,still,folder,ticket,flat,brass,nickel,night,lead,teal,egg,ruby,pi,milk,buff,sage,rust,ink,sin,cos} from './kit.js'
import {gumboot} from './rubber.js'
const cash=0x3d655d,charcoal=0x192233
function key(g,x,y,z){
 g.hoop(x,y,z,.023,.0026,nickel,flat)
 g.hoop(x+.025,y,z+.017,.016,.0033,brass,flat)
 g.box(x+.079,y,z+.017,.084,.007,.014,brass)
 for(let j=0;j<4;j++)g.box(x+.092+.009*j,y,z+.026,.006,.006,.014+.008*(j%2),brass)
}
function hatch(root,good,partial){
 const tray=group(root,-42.013,1.229,-.054,[0,-.148])
 if(good){
   const hat=group(root,-42.013,1.228,-.167,[0,-.189])
   pad(hat,0,.001,.015,.437,.41)
   part(hat,'Qin’s helmet',g=>{
    const shell=new T.SphereGeometry(1,48,22,0,2*pi,0,pi*.542)
    g.append(shell,0,.069,0,.162,.179,.184,0x206282);shell.dispose()
    g.orb(0,.049,0,.165,.024,.188,0x112b37)
    g.orb(0,.102,.165,.151,.032,.107,0x297a9e,[-.13])
    g.orb(0,.09,.191,.148,.019,.086,0x122635,[-.11])
    for(let s of [-1,1]){
      g.rod([s*.146,.107,0],[s*.166,.107,0],.018,nickel,true)
      wire(g,[[s*.124,.047,.096],[s*.156,.011,.141],[s*.15,.012,.245],[s*.126,.015,.269]],.009,night)
      wire(g,[[s*.113,.181,.067],[s*.1,.209,-.011],[s*.086,.167,-.122]],.006,0xe8eebd)
      g.round(.127*s,.014,.271,.034,.017,.021,s<0?ruby:lead)
    }
   })
   card(hat,0,.155,.169,.108,.048,[-.479],milk,d=>d.text('Q I N   4 7',.5,.5,.122,rust))
   ticket(tray,0,.002,.233,.196,.097,flat,'49','19:12','铜 勺  /  SUPPER')
   part(tray,'Returned key',g=>key(g,-.083,.008,.22))
   const herbs=group(root,-42.473,1.372,-.006)
   part(herbs,'Fresh coriander',g=>{
     for(let j=0;j<9;j++){
       const a=j*2.4,x=.073*sin(a),z=.056*cos(a)
       wire(g,[[0,0,.021],[x*.7,.021,z*.47],[x,.027,z]],.0016,0x729635)
       for(let s=-1;s<=1;s++)g.orb(x+.005*s,.027+.007*cos(a),z+.006*s,.007,.002,.012,j%3?0x508637:0x7fab35,[.3,a+s*.696])
     }
   })
 }else if(partial){
   pad(tray,0,.001,.018,.546,.524)
   part(tray,'Cash box',g=>{
     g.round(0,.074,.02,.369,.146,.295,cash)
     g.round(0,.155,.02,.377,.045,.302,0x34625a)
     g.round(0,.125,.169,.078,.092,.012,nickel)
     g.rod([0,.11,.17],[0,.11,.182],.019,brass,true)
     g.box(0,.108,.183,.016,.004,.004,night)
     wire(g,[[-.063,.179,.021],[-.051,.204,.021],[.051,.204,.021],[.063,.179,.021]],.008,lead)
   })
   ticket(tray,0,.002,.22,.204,.085,flat,'49','19:12','代 收  /  MEI')
 }else{
   folder(tray,0,0,.043,.296,.353,.073,buff,d=>{
     d.text('寻 物',.5,.158,.152,rust)
     d.text('MISSING',.5,.31,.069,ink)
     d.rules(.396,.881,5)
     d.stamp('铜 勺',.724,.728,.416)
     d.text('¥ 1,480',.5,.52,.128)
   })
   part(tray,'Old lock',g=>key(g,-.112,.022,.134))
 }
}
function house(d,x,y,r){
 d.path([[x-r,y],[x,y-1.01*r],[x+r,y],[x+.74*r,y],[x+.73*r,y+.965*r],[x-.738*r,y+.88*r],[x-.74*r,y],[x-r,y]],.006,rust)
 d.path([[x-.11*r,y+.856*r],[x-.11*r,y+.22*r],[x+.182*r,y+.22*r],[x+.18*r,y+.893*r]],.004,rust)
}
function rooftop(root,good,partial){
 const desk=group(root,147.301,24.324,-109.541,[0,-.089])
 folder(desk,-.511,0,-.029,.367,.439,.081,milk,d=>{
   d.text(good?'屋 面 修 缮':'迁 出 通 知',.5,.112,.114)
   d.text(good?'REPAIR MEETING':'NOTICE TO VACATE',.5,.233,.053,sage)
   d.rules(.319,.91,9)
   d.stamp(good?'住 户':'复 查',.669,.762,.475)
 })
 const n=group(desk,-.034,.003,.064,[0,-.038])
 if(good){
   const w=.446,h=w*9/16
   part(n,'Banyan Court print',g=>g.box(0,0,0,w+.03,.006,h+.082,egg))
   still(n,'team',0,.004,-.021,w,h,flat)
   card(n,0,.004,.132,w,.051,flat,milk,d=>{
     d.text('For Dad     /     Block Nine',.436,.476,.048,ink,'italic')
     house(d,.888,.48,.033)
   })
   card(n,.177,.004,.128,.065,.05,flat,null,d=>house(d,.485,.476,.33))
 }else{
   folder(n,0,0,0,.356,.313,.01,milk,d=>{
     d.text('502',.457,.298,.198)
     d.rules(.361,.847,5)
     if(partial)d.stamp('更 正',.594,.639,.606)
     else{
       d.text('Sun',.317,.56,.173,ink,'italic')
       house(d,.752,.572,.101)
       d.path([[.136,.816],[.886,.812]],.014,rust)
     }
   })
 }
 part(n,'Spring clip',g=>{
   for(let j of [-1,1])g.round(.115,.016+j*.011,-.161,.053,.018,.134,0xe07523,[.062*j])
   g.rod([.082,.018,-.166],[.148,.018,-.166],.009,nickel,true)
   wire(g,[[.088,.016,-.178],[.079,.052,-.238],[.151,.052,-.238],[.146,.016,-.178]],.003,lead)
 })
}
function net(root,good,partial){
 if(good||partial)gumboot(root,-208.334,-2.541,42.862,true)
 const kit=group(root,-208.155,-2.536,43.112,[0,-.215])
 if(!good&&!partial){
   kit.position.x=-208.286;kit.position.z=42.957
   part(kit,'Broken hasp',g=>{
    g.round(.015,.017,-.001,.298,.033,.304,0x5a7776)
    g.round(.015,.034,-.001,.273,.009,.285,0x476160)
    g.round(-.039,.067,.003,.133,.051,.083,0x82531f)
    wire(g,[[-.069,.064,-.022],[-.079,.068,-.094],[-.024,.079,-.124],[.004,.082,-.079]],.012,nickel)
    g.round(.038,.064,.018,.04,.014,.22,lead,[0,.116])
   })
 }else{
   folder(kit,0,0,0,.219,.272,.037,milk,d=>{
     d.text('听 证   /   06:00',.5,.111,.073)
     d.rules(.171,.873,7)
     for(let j=0;j<6;j++){
       const y=.23+.118*j
       d.text('0'+(j+1),.166,y,.063)
       if(good)d.text('8 h     ✓',.613,y,.083,sage)
     }
     if(good)d.stamp('06 / 06',.742,.72,.452)
   })
   if(good)part(kit,'Tally chits',g=>{
     for(let j=0;j<6;j++){
       const k=j-.5
       g.round(-.128,.012+(.001*j),-.094+.037*k,.085,.005,.036,0xc6883d,[0,.31-j*.029])
       g.hoop(-.149,.016+.001*j,-.087+.037*k,.007,.0017,brass,flat,18)
     }
   })
 }
}

function credit(root,good,partial){
 const reel=group(root,-118.655,-1.858,143.113,[0,pi])
 if(good){
   part(reel,'Final optical track',g=>{
     g.box(0,-.003,0,1.269,.006,.139,0x441c1b)
     for(let j=-24;j<=24;j++)for(let s of [-1,1])g.box(.025*j,.0002,.059*s,.014,.001,.01,egg)
   })
   for(let i=0;i<3;i++){
     const u=i*.168-.104
     still(reel,['east','middle','west'][i],u,.001,0,.16,.09,flat)
   }
   const paper=group(reel,-.069,.011,.019,[0,.094])
   folder(paper,-.018,0,.129,.435,.136,.03,buff,d=>{
     d.text('HARBOUR PAN    /    1979',.5,.156,.042,ink)
     d.path([[.08,.284],[.93,.284]],.002,sage)
     d.text('Camera     Lin Wan',.411,.496,.068,ink,'italic')
     d.text('Cut     Yun',.412,.779,.064,ink,'italic')
     d.stamp('重 映',.831,.688,.233)
   })
 }else if(partial){
   part(reel,'Sealed print',g=>{
    cyl(g,0,.046,.053,.185,.095,lead)
    cyl(g,0,.092,.053,.187,.025,nickel)
    g.hoop(0,.103,.053,.173,.004,0x596463,flat)
    g.box(0,.108,.053,.072,.006,.365,0xe2c392)
    g.box(0,.056,.239,.072,.105,.004,0xe2c392)
   })
   card(reel,0,.112,.053,.197,.087,flat,buff,d=>d.stamp('暂 存',.5,.5,.847,-.092))
 }else{
   ticket(reel,-.11,.004,.029,.214,.089,[-pi/2,.102],'16','22:15','TIDE   /   晚 场')
   ticket(reel,.086,.008,.088,.213,.092,[-pi/2,-.24],'17','22:15','TIDE   /   晚 场')
 }
}
function station(root,good,partial){
 const board=group(root,227.42,.188,41.803)
 card(board,0,0,0,2.863,.708,[],good?'#17564c':'#963e26',d=>{
   d.rect(.014,.048,.972,.906,buff,.006,.004)
   d.text(good?'货 车   →':partial?'查 验 中':'临 时 封 路',.5,.39,.107,buff)
   d.text(good?'DELIVERIES   /   STAFFED BAY':partial?'CHECK LOG   /   02':'CLOSED   /   NO ENTRY',.5,.764,.036,buff)
   for(let i of [.033,.967])d.circle(i,.5,.008,ink)
   if(good)for(let j=0;j<3;j++)d.rect(.714+j*.023,.493,.002,.047+j*.038,'#f1d9a477')
 },1024)
 const chair=group(board,2.028,-1.019,-.26,[0,-.244])
 part(chair,'Collapsible stool',g=>{
   for(let s of [-1,1]){
    for(let b of [-1,1])g.rod([s*.206,.006,b*.212],[s*.206,.482,-b*.213],.016,lead,true)
    g.rod([s*.198,.249,0],[s*.232,.249,0],.027,brass,true)
    g.rod([s*.206,.469,-.211],[s*.206,.82,-.284],.017,lead)
   }
   g.round(0,.477,0,.476,.061,.443,0xa26438)
   g.round(0,.753,-.274,.484,.147,.035,cash,[-.196])
 })
 if(good||partial){
   const bag=group(chair,.013,.51,.005,[0,-.189])
   part(bag,'Paper sack and breakfast',g=>{
     g.round(0,.01,0,.33,.019,.288,0xd79e5a)
     for(let s of [-1,1]){
      g.round(.164*s,.043,0,.009,.071,.282,0xe5b369)
      g.round(0,.043,.142*s,.335,.077,.01,0xf0c184)
     }
     for(let x of good?[-.073,.074]:[.047]){
        g.orb(x,.073,0,.07,.064,.067,0xffedbe)
        for(let j=0;j<8;j++){
          const a=pi*j/4
          g.orb(x+.023*sin(a),.116,.023*cos(a),.012,.019,.03,0xffebba,[.56,a])
        }
     }
     cyl(g,-.053,.086,-.103,.049,.135,nickel)
     cyl(g,-.053,.15,-.103,.046,.009,0x0b615e)
     g.rod([-.053,.154,-.103],[.043,.329,-.126],.011,brass,true)
     g.round(.056,.34,-.131,.035,.045,.031,cash,[0,0,-.549])
   })
   card(bag,0,.042,.148,.284,.059,[],buff,d=>d.text('HAND MADE     /     01:08',.5,.48,.063,rust))
 }else{
  part(chair,'Binding strap',g=>{
   wire(g,[[-.201,.534,.161],[-.168,.576,-.087],[-.144,.812,-.232],[-.114,.835,-.283],[.105,.798,-.302],[.152,.542,.041]],.013,egg)
   g.round(0,.533,.051,.383,.043,.189,0xf4e5bd,[.025,0,.101])
   g.round(.127,.553,.065,.039,.034,.199,0x39769e,[.025,0,.101])
  })
 }
}
function bridge(root,good,partial){
 const post=group(root,-166.671,-.84,87.636,[0,.106])
 part(post,'Post 02 / spring clip',g=>{
   g.round(0,.032,-.008,.374,.049,.043,lead)
   wire(g,[[-.117,.054,.019],[-.076,.119,.013],[.054,.116,.013],[.107,.054,.018]],.0053,nickel)
   pin(g,-.158,.029,.013,.012);pin(g,.124,.029,.013,.012)
 })
 const sheet=group(post,.031,-.165,.007,[.042,0,.048])
 part(sheet,'Weather sleeve',g=>g.round(0,0,0,.343,.405,.009,good||partial?0xedd8ab:0xc5894b))
 if(good||partial){
   still(sheet,'glass',0,.064,.005,.303,.172)
   if(good)part(sheet,'Opaque crop',g=>g.box(.048,.094,.008,.079,.081,.004,night))
   card(sheet,0,-.109,.005,.311,.149,[],milk,d=>{
    d.text('02　 /　 23:18',.42,.211,.077)
    d.rules(.429,.828,3)
    d.stamp(good?'受 理':'公 开',.663,.6,.526,-.195,good?sage:rust)
    d.text(good?'MASKED':'PUBLIC',.199,.579,.064)
   })
 }else{
   card(sheet,0,0,.006,.323,.382,[],buff,d=>{
     d.path([[0,.109],[.478,.558],[1,.109]],.004,'#a27642')
     d.path([[0,.873],[.401,.493]],.003,'#956131')
     d.path([[1,.873],[.57,.493]],.003,'#956131')
     d.circle(.5,.526,.094,rust);d.text('封',.5,.527,.089,buff)
     d.text('C. LI    /    02',.5,.846,.069)
   })
 }
}
const settings=[hatch,rooftop,net,credit,station,bridge]
const anchors=[[-42,0],[147,-109],[-208,43],[-119,143],[227,42],[-166.7,87.63]]
export function consequence(id,ending){
 const which=Number(id)-1
 const node=group(scene),set=group(node)
 node.name='Timeline • '+id;node.userData.detail=[...anchors[which],37]
 node.userData.outcome=ending
 settings[which](set,ending==='saved',ending==='partial')
 return {node,set,ending}
}
// Camera in metres followed by the in-focus point and a vertical angle.
export const returnViews=[
 [-41.939,1.806,.862,-42.134,1.302,.015,42],
 [147.371,25.081,-109.067,147.209,24.31,-109.427,42],
 [-207.773,-1.637,44.073,-208.399,-2.341,42.995,42],
 [-118.707,-1.313,142.513,-118.614,-1.865,143.089,38],
 [229.819,.219,42.476,229.441,-.222,41.561,37],
 [-166.319,-.733,88.474,-166.632,-.977,87.643,42]
]

