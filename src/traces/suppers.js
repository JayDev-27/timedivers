// Keep It Warm. The two tins share their printed stock but only one has a
// crease in the rolled lip. A hinge at the back exposes the physical contents.
import {T,group,fabricate,pi,cos,sin,abs,pow,clamp,scene,imprint,part,coat,cyl,pin,pad,card,ticket,folder,wire,flat,north,egg,brass,ruby,nickel,blue,lead,teal,night,straw,ink,rust,milk,buff,sage,brown} from './kit.js'
const lids=[]
let diner
function fish({path,circle},x,y,w,h,col=buff){
 const p=(a,b)=>[x+w*a,y+h*b]
 path([p(.357,0),p(.626,-.323),p(.626,.312)],0,col,true)
 path([p(-.565,.022),p(-.461,-.228),p(-.253,-.364),p(.021,-.325),p(.491,-.042),p(.49,.041),p(.093,.329),p(-.251,.344),p(-.421,.231)],0,col,true)
 path([p(-.107,-.289),p(.033,-.53),p(.203,-.283),p(.247,-.132)],0,col,true)
 circle(x-w*.312,y-h*.066,w*.036,rust)
 path([p(-.183,-.194),p(-.074,.018),p(-.165,.192)],w*.024,rust)
 for(let j=0;j<3;j++)path([p(.008+j*.106,-.095),p(.064+j*.106,0),p(.008+j*.106,.091)],w*.016,rust)
}
function tin(parent,x,dent){
 const root=group(parent,x,1.228,-.102)
 pad(root,0,.00031,0,.554,.45)
 function dented(geo,cap=false){
  if(!dent)return geo
  const p=geo.attributes.position
  for(let i=0;i<p.count;i++){
   const r=Math.atan2(p.getX(i),p.getZ(i))-.384
   const mask=Math.exp(-r*r*34)*(cap?1:Math.pow(clamp(.55+p.getY(i)*3.3),4))
   p.setXYZ(i,p.getX(i)-.012*mask,p.getY(i)-.012*mask,p.getZ(i)-.027*mask)
  }
  geo.computeVertexNormals();return geo
 }
 const wrap=imprint(1.134,.302,'#bd3421',d=>{
    const {rect,path,text,circle}=d
    for(let j=0;j<=12;j++){
      const x=j/12
      for(let i=0;i<3;i++){
       for(let l=0;l<2;l++)path(Array.from({length:15},(_,t)=>[x+l/24+.04*cos(t*pi/14),.856-l*.061-.12*sin(t*pi/14)+.024*i]),.0017,'#ffab4f8a')
      }
    }
    for(let y of [.04,.068,.839,.859])rect(0,y,1,.011,buff)
    for(let s of [-1,1]){
      rect(.5+.141*s-.021,.242,.042,.44,buff)
      text('铜',.5+.141*s,.353,.022,rust);text('勺',.5+.141*s,.529,.021,rust)
    }
    circle(.5,.424,.081,buff,.002)
    fish(d,.5,.431,.102,.339)
    text('C O P P E R     S P O O N',.5,.911,.016,buff)
    text('餐　券　互　助　计　划',.25,.462,.032,buff)
    text('沙　茶　面　　•　　厦　门',.747,.469,.03,buff)
    rect(.004,.0,.003,1,'#742420')
 },1536)
 const side=new T.CylinderGeometry(.175,.177,.3,90,14,true)
 // CylinderGeometry has its seam at +Z. Rotate the UVs so the logo faces the counter.
 const uv=side.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)+.5)
 wrap.wrapS=T.RepeatWrapping
 const tin=coat(root,'Enamel',dented(side),0xffffff,{map:wrap,metalness:.169,roughness:.429,side:T.DoubleSide})
 tin.position.y=.157
 const hinge=group(root,0,.306,-.175)
 const cover=group(hinge,0,0,.175)
 lids[dent?0:1]=hinge
 part(root,'Food tin',g=>{
   cyl(g,0,.008,0,.181,.014,0x943421)
   cyl(g,0,.194,0,.167,.018,0x672a24)

   g.hoop(0,.017,0,.177,.004,brass,[pi/2,0,0],88)
   for(let t of [-1,1])g.rod([t*.021,.302,-.174],[t*.073,.302,-.174],.0073,brass,true)
   if(dent){
    for(let j=0;j<22;j++){
      const a=j*.351+1.76
      g.box(.053*sin(a),.206+j*.0021,.053*cos(a),.142,.003,.073,j%2?0xd2b99a:0xf57d51,[.014,a,.04])
    }
   }else{
     for(let j=0;j<92;j++){
       const a=j*2.4,r=Math.sqrt(j%16)*.035
       const u=r*sin(a),v=r*cos(a),y=.204+Math.floor(j/16)*.009
       const c=j%2?nickel:brass
       g.rod([u,y,v],[u,y+.006,v],.027,c,true)
       if(j>56)g.hoop(u,y+.006,v,.021,.0016,0xdbca92,[pi/2,0,0],20)
     }
   }
 })
 if(dent)for(let j=0;j<4;j++){
   const a=j*1.36
   ticket(root,.058*sin(a),.255+j*.007,.044*cos(a),.175,.074,[-pi/2,a,.04],47-j,'晚餐','铜勺 • SUPPER')
 }
 const edge=coat(cover,'Rolled rim',dented(new T.CylinderGeometry(.184,.182,.028,86,2,true),true),0xb53527,{side:T.DoubleSide})
 edge.position.y=.002
 const top=coat(cover,'Lid',dented(new T.CylinderGeometry(.18,.18,.005,92),true),0xc13720)
 top.position.y=.014
 for(const [y,r]of [[.017,.18],[.017,.152],[-.009,.182]]){
    const geom=new T.TorusGeometry(r,.0031,7,80).rotateX(pi/2)
    const ring=coat(cover,'Crimp',dented(geom,true),y>0?0x91271f:brass)
    ring.position.y=y
 }
 card(cover,0,.0178,0,.21,.198,flat,null,d=>{fish(d,.5,.501,.578,.537);d.text('一人一餐',.5,.851,.085,milk)},388)
 card(cover,0,.009,0,.229,.199,[pi/2,pi,0],null,d=>{fish(d,.5,.486,.628,.566);d.text('1984',.5,.916,.128,milk)},366)
}
function rimBowl(root,x){
 const g=group(root,x,1.228,-.036)
 pad(g,0,.001,0,.36,.349)
 part(g,'Scallion oil',s=>{
  for(let j=0;j<39;j++){
   const a=j*2.4,r=.101*Math.sqrt((j+1)/40)
   s.orb(sin(a)*r,.129,cos(a)*r,.008,.003,.0055,j%3?0x336327:0xeec069,[0,a])
  }
  for(let j=0;j<9;j++){
   const a=j*1.94
   wire(s,Array.from({length:11},(_,k)=>[.041*cos(a)+.042*sin(k*.734+a),.132+.005*cos(k+.33*j),.057*sin(a)+.049*cos(k*.732+a)]),.0034,0xffd787)
  }
  s.orb(.026,.143,-.046,.047,.014,.035,0xfff6d4)
  s.orb(.025,.151,-.044,.022,.012,.022,0xeb9a2d)
  s.hoop(0,.111,0,.129,.0022,0x216285,[pi/2,0,0],58)
  s.hoop(0,.097,0,.122,.0023,0x216285,[pi/2,0,0],58)
  for(let k=0;k<12;k++){
   const a=k*pi/6.0
   for(let sgn of [-1,1])s.orb(.11*sin(a+sgn*.047),.075,.11*cos(a+sgn*.047),.005,.011,.0019,0x265a79,[.43,a,sgn*.62])
  }
  for(let j of [0,1])s.rod([-.192,.015,.109+j*.017],[.151,.022,.176+j*.015],.0058,0x431f19,true)
 })
}
export function kitchen(){
 diner=group(scene);diner.name='Copper Spoon counter';diner.userData.detail=[-41,0,36]
 tin(diner,-40.552,true);tin(diner,-40.124,false)
 rimBowl(diner,-41.688);rimBowl(diner,-42.444)
}
function supper({root,action,frame}){
 const x=-40.124,z=-.102
 action(0,'Lift the lid','Listen to the dented one. See if the weight matches the sound.','rattle',.79)
 action(2,'Check the other tin','The corner of a dispatch slip is caught under the smooth tin. What’s weighing it down?','cup',.75)
 frame(0,[x-.302,1.995,.498],[x-.443,1.476,z],37)
 frame(1,[-42.239,1.693,.508],[-42.443,1.331,-.052],37)
 frame(2,[x+.232,2.124,.451],[x+.028,1.338,.079],41.3)
 const stub=group(root,x+.039,1.229,.124,[0,.035])
 ticket(stub,0,.002,0,.262,.136,flat,'47','18:35','铜勺   /   MEAL EXCHANGE')
 part(stub,'Tear-off lip',g=>g.box(0,0,0,.265,.002,.139,0xf9efde))
 return {tick([a,,b]){
    lids[0].rotation.x=-a*1.636
    lids[1].rotation.x=-b*1.63
    stub.position.z=.124+.067*b
    stub.rotation.x=b*.194
    stub.position.y=1.229+b*.024
 },exit(){for(let l of lids)l.rotation.x=0}}
}
export const suppers={'01A':supper,'01B':dispatch,'01C':arcade}

function dispatch({root,action,frame}){
 action(1,'Turn it over','Someone turned that badge against the post. Is the collector still on duty?','page',.53)
 frame(0,[-108.66,.973,-.426],[-108.619,.422,-.978],39)
 frame(1,[-103.427,1.038,-1.245],[-103.42,.874,-1.819],39)
 frame(2,[-109.309,1.246,-.696],[-109.55,1.064,-1.479],41)
 pad(root,-108.942,.404,-.922,.622,.651)
 folder(root,-108.613,.407,-1.039,.413,.541,-.099,buff,d=>{
   d.rect(.039,.04,.922,.102,sage)
   d.text('八 市     /     RUN SHEET',.5,.096,.072,milk)
   d.rules(.201,.808,7)
   d.path([[.266,.147],[.266,.81]],.003,ink)
   d.path([[.586,.147],[.586,.81]],.003,ink)
   for(let i=0;i<6;i++){
    const y=.249+.101*i
    d.text(44+i,.16,y,.065)
    d.text('18:'+(23+i*4),.426,y,.056)
    d.text(['HY','KOU','XIA','QIN','YU','LIN'][i],.736,y,.061,ink,'italic')
   }
   d.stamp('票　券',.758,.55,.346,-.408)
   d.bars(.115,.85,.396,.091);fish(d,.791,.878,.144,.142,rust)
 })
 const id=group(root,-103.416,.86,-1.759,[0,.011,-.082])
 part(id,'Badge',g=>{
   g.round(0,0,0,.15,.196,.012,lead)
   g.box(0,.064,-.007,.149,.032,.006,0xe4c76d)
   g.hoop(0,.105,0,.011,.0035,brass)
 })
 part(root,'Lanyard',g=>{
   wire(g,[[-103.46,1.199,-1.922],[-103.384,1.162,-1.89],[-103.356,1.121,-1.811],[-103.405,.96,-1.754]],.008,0x388584)
   wire(g,[[-103.461,1.188,-1.919],[-103.49,1.133,-1.849],[-103.421,1.012,-1.78],[-103.401,.959,-1.75]],.007,0x21646d)
 })
 card(id,0,0,.0069,.133,.176,[],'#105367',d=>{
   d.text('EGRET  /  04',.5,.124,.112,milk)
   d.circle(.5,.471,.316,buff,.021);fish(d,.493,.471,.442,.286)
   d.text('收 款 员',.5,.832,.149,milk);d.text('C O L L E C T O R',.5,.935,.058,milk)
 },448)
 card(id,0,0,-.011,.133,.176,north,milk,d=>{
  d.text('P E N G',.5,.104,.162,ink)
  d.bars(.164,.177,.672,.116)
  d.text('18:00',.5,.469,.299,rust)
  d.stamp('EXPIRED',.51,.69,.917,-.177)
  d.text('已 注 销',.5,.906,.107,rust)
 },448)
 card(root,-109.58,1.028,-1.511,.736,.438,[0,0,-.036],milk,d=>{
  d.rect(.034,.058,.931,.86,ink,.019,.006)
  d.text('交 接 单    /    SALT ARCADE',.5,.199,.064,sage)
  d.text('18:50',.351,.541,.196)
  d.text('COOK     +',.73,.443,.051);d.text('COLLECTOR',.742,.568,.049)
  d.stamp('复  核',.715,.77,.265,-.119)
  d.path([[.089,.815],[.52,.815]],.004,ink)
 })
 part(root,'Clips',g=>{for(let s of [-1,1])pin(g,-109.577+s*.311,1.217-s*.011,-1.495,.015)})
 return {tick([,b],t){
   id.rotation.y=b*pi+.035*sin(t*3.2)
   id.rotation.z=-.053+.023*sin(t*2.48)
   id.position.z=-1.759+.129*sin(pi*b)
 }}
}
function arcade({root,action,frame}){
 action(0,'Unfold register','He says the cook can sign later. Check the carbon copy for a second line.','page')
 action(2,'Check call panel','Open the weather cover. Which number is still lit?','request')
 frame(0,[-19.94,1.264,17.169],[-20.079,.696,17.449],48)
 frame(1,[-21.276,.736,14.948],[-21.02,.583,13.64],50.1)
 frame(2,[-20.414,1.46,17.49],[-20.419,1.468,18.11],36)
 const book=group(root,-20.071,.681,17.435,[0,pi+.027])
 part(book,'Ledger and pen',g=>{
  g.round(0,0,0,.321,.012,.424,0x234950)
  g.box(0,.011,0,.289,.013,.408,0xd2be98)
  g.rod([-.203,.003,-.046],[-.179,.005,.159],.007,lead,true)
  g.rod([-.205,.003,-.059],[-.203,.003,-.043],.006,brass)
  g.rod([-.185,.005,.138],[-.18,.005,.159],.009,brass)
 })
 card(book,0,.019,0,.287,.393,flat,buff,d=>{
  d.text('SALT ARCADE',.5,.081,.076);d.text('公　开　交　接',.5,.16,.088,ink)
  d.rules(.206,.749,5)
  for(let [i,a]of ['18:50   /    NO. 03','MEI     ______','CLERK   ______','WITNESS     +'].entries())d.text(a,.483,.275+i*.136,.074,i?ink:rust)
  d.stamp('两 人 签 字',.62,.817,.697)
 })
 const cover=group(book,.149,.021,0)
 part(cover,'Cover',g=>{g.box(-.148,.002,0,.296,.007,.403,0x194958)})
 card(cover,-.147,.007,0,.282,.39,flat,'#28535b',d=>{
  d.rect(.061,.046,.878,.91,buff,.03,.004)
  d.text('收 款 簿',.5,.335,.128,buff);d.text('EGRET     0 3',.5,.676,.065,buff)
  d.circle(.5,.694,.288,buff,.006)
 })
 const front=group(root,-20.406,1.467,18.121,north)
 part(front,'Call box',g=>{
   g.round(0,0,0,.251,.32,.108,lead)
   g.round(0,.016,.045,.23,.257,.043,0x31534f)
   g.rod([0,-.141,-.038],[0,-.731,-.038],.013,lead)
   for(let i=0;i<4;i++)g.round(-.041+i*.028,-.097,.07,.012,.042,.008,night)
   for(let x of [-1,1])pin(g,x*.102,.119,.057,.009)
   g.rod([0,-.018,.054],[0,-.018,.088],.048,night,true)
   g.rod([0,-.018,.084],[0,-.018,.103],.038,0xffbc48,true)
 })
 card(front,0,.085,.067,.168,.07,[],'#163d37',d=>d.text('03   ·   当值',.5,.501,.185,'#fff6b0'),412,{emissive:0x8a8538,emissiveIntensity:.203})
 const visor=group(front,-.122,.002,.117)
 part(visor,'Rain shield',g=>{
   g.round(.122,0,0,.248,.298,.022,0x2a686d)
   g.rod([0,-.159,0],[0,.159,0],.011,brass,true)
   g.round(.221,-.092,.014,.021,.067,.028,brass)
 })
 card(visor,.123,.012,.012,.179,.197,[],'#f3d59b',d=>{
   d.text('值 班 员',.5,.2,.181,ink)
   d.text('CALL',.5,.498,.211,rust);d.rules(.383,.621,2)
   d.text('请 按 铃',.5,.806,.151)
 })
 return {tick([a,,c]){cover.rotation.z=-a*2.646;visor.rotation.y=-2.19*c}}
}
