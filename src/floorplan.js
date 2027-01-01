// Shared by the in-world guide and the offline survey sheets. Horizontal
// positions always use world X,Z in metres. Only symbols change with scale.
const f=n=>Math.round(1000*n)/1000
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const box=(x,z,w,h,fill,more='')=>'<rect x="'+f(x)+'" y="'+f(z)+'" width="'+f(w)+'" height="'+f(h)+'" fill="'+fill+'" '+more+'/>'
const point=(x,z,r,c,stroke='none',sw=0)=>'<circle cx="'+f(x)+'" cy="'+f(z)+'" r="'+f(r)+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+f(sw)+'"/>'
const centre=(x,z,content,size=1)=>'<g transform="translate('+f(x)+' '+f(z)+') scale('+f(size)+')">'+content+'</g>'
const group=(tip,content)=>'<g><title>'+esc(tip)+'</title>'+content+'</g>'
const path=(rects,m,c)=>!rects.length?'':'<path fill="'+c+'" transform="translate('+m.rect.slice(0,2).join(' ')+') scale('+m.step+')" d="'+rects.map(([x,z,w,h])=>'M'+x+' '+z+'h'+w+'v'+h+'h-'+w+'Z').join('')+'"/>'
const navy='#0d2635',jade='#174956',teal='#69e4c4',amber='#ffc37d'
const white='#fcf7e8',apricot='#ffac86'
export function isHere(m,p){
 const [x,z,w,h]=m.rect
 return p&&p.level===m.name&&p.x>=x&&p.x<=x+w&&p.z>=z&&p.z<=z+h
}
export function validView(m,ev){
 return ev&&m.name===ev.level
}
export function floorLayer(place,m,{ev,player,detail=false,uid='survey',symbol}={}){
 const [x,z,w,h]=m.rect,s= Math.max(w,h)
 const dot=symbol??Math.min(.49,s/55),sw=Math.max(.013,dot*.073),grid=s>58?5:s>23?2:1
 const upper=m.name!=='Street',features=[]
 const prefix='<defs><pattern id="'+uid+'" width="'+grid+'" height="'+grid+'" patternUnits="userSpaceOnUse">'+
  '<path fill="none" d="M0 '+grid+'V0H'+grid+'" stroke="#c1eadd" stroke-opacity=".29" stroke-width="'+sw+'"/></pattern></defs>'
 const ink=box(x,z,w,h,'#416970')+box(x,z,w,h,'url(#'+uid+')')+
  path(m.void,m,navy)+path(m.margin,m,'#30505a')+path(m.walls,m,'#142f3d')
 if(!upper)features.push(box(...place.rect,'none','stroke="#c6e0d9" stroke-opacity=".68" stroke-dasharray="'+sw*6+', '+sw*6+'" stroke-width="'+sw*1.3+'"'))
 const tag=(x,z,tip,shape,size=dot)=>features.push(group(tip,centre(x,z,shape,size)))
 const line=(a,b,c,d,color,width)=>'<path d="M'+f(a)+' '+f(b)+'L'+f(c)+' '+f(d)+'" fill="none" stroke="'+color+'" stroke-width="'+f(width)+'"/>'
 function stair([x,z,u,v,b,t,name]){
   let count=Math.ceil((v-z)/.327),g=box(x,z,u-x,v-z,jade)
   for(let i=1;i<count;i++){
    const y=z+(v-z)*i/count
    g+=line(x,y,u,y,'#99b6b1',.033)
   }
   const mid=(u+x)*.5
   g+=line(mid,b,mid,t,white,sw*2)
   g+=centre(mid,t,'<path d="M-.8 1L0 -.8  .8 1" fill="none" stroke="'+white+'" stroke-width=".34" transform="scale(1 '+(t<b?1:-1)+')"/>',Math.min(dot,.43))
   features.push(group('Stairs to '+name,g))
 }
 for(const st of m.stairs)stair(st)
 if(place.id==='L08'){
   for(const bottom of [-21.6,-55.04])stair([17.59,bottom-3.447,22.41,bottom,bottom,bottom-3.447,'the ridge'])
 }
 if(place.id==='L22'){
   for(let [a,b] of [[78.18,87.845],[92.155,101.82]])for(let i=1;i<8;i++){
    const u=-76.59+4.59*i/8
    features.push(line(u,a,u,b,'#9ebfc1',.061))
   }
 }
 if(place.id==='L06'){
   const cx=99,cz=-113.5
   let g=box(85,cz-7.5,28,15,'none','stroke="#91bcbc" stroke-width=".08"')
   g+=point(cx,cz,1.8,'none','#91bcbc',.08)+line(cx,cz-7.5,cx,cz+7.5,'#91bcbc',.08)
   for(const u of [85,107.2])g+=box(u,cz-2.45,5.8,4.9,'none','stroke="#91bcbc" stroke-width=".08"')
   features.push(g)
 }
 const diamond='<path d="M0 -1.09L1.09 0 0 1.09 -1.09 0Z" fill="'+amber+'" stroke="'+navy+'" stroke-width=".16"/>'
 for(const [a,b,k,title]of m.spots){
   if(k==='seat')tag(a,b,title,point(0,0,.479,'#98cede',navy,.145),Math.min(dot,.374))
   else if(k==='basket')tag(a,b,title,diamond,.279)
   else tag(a,b,title,diamond,Math.min(dot,k==='field'?.501:.411))
 }
 for(const [u,v,to]of m.lifts)tag(u,v,'Lift to '+to,
   '<rect x="-1.2" y="-1.2" width="2.4" height="2.4" rx=".24" fill="'+white+'" stroke="'+navy+'" stroke-width=".19"/><path d="M-.61 -.07 0 -.71 .61 -.07 M-.61 .13 0 .77 .61 .13" fill="none" stroke="'+jade+'" stroke-width=".213"/>')
 if(!upper)tag(place.at[0],place.at[2],'Street access',point(0,0,1,navy,white,.199)+point(0,0,.398,white))
 if(validView(m,ev)){
  for(let [i,item]of ev.views.entries()){
   const [u,v]=item.stand,[a,,b]=item.target,n=.227,dx=v-b,dz=a-u
   const cone='<path d="M'+[f(u),f(v)]+'L'+[f(a-dx*n),f(b-dz*n)]+' '+[f(a+dx*n),f(b+dz*n)]+'Z" fill="'+teal+'" fill-opacity=".295" stroke="'+teal+'" stroke-width="'+sw+'"/>'
   const form=point(0,0,.934,teal,navy,.154)+'<text y=".417" font-family="Arial,sans-serif" font-weight="700" font-size="1.196" text-anchor="middle" fill="'+navy+'">'+(i+1)+'</text>'
   features.push(group('Photo angle '+(i+1),cone+centre(u,v,form,Math.min(.368,dot*1.031))))
  }
  const clusters=[]
  if(detail)for(const item of ev.clues){
   const [a,,b]=item.target
   const near=clusters.find(c=>Math.hypot(a-c.a,b-c.b)<Math.min(.49,dot*1.16))
   if(near)near.titles.push(item.name)
   else clusters.push({a,b,titles:[item.name]})
  }
  for(const {a,b,titles} of clusters){
   tag(a,b,titles.join(' · '),'<path d="M-1 0H1M0 -1V1" stroke="'+navy+'" stroke-width=".68"/><path d="M-1 0H1M0 -1V1" stroke="'+apricot+'" stroke-width=".414"/>'+(titles.length>1?'<text x="1.03" y=".11" font-size="1.5" font-weight="700" fill="#ffddba">×'+titles.length+'</text>':''),Math.min(.26,dot*.69))
  }
 }
 if(isHere(m,player)){
  const shape=point(0,0,1.421,'#153443',teal,.158)+'<path d="M0 -1.14L.815 .909 0 .551 -.815 .909Z" fill="'+teal+'" transform="rotate('+f(player.angle)+')"/>'
  tag(player.x,player.z,'Your position',shape,Math.min(dot*1.31,.772))
 }
 return prefix+ink+features.join('')
}
