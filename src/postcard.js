// Typeset a player photograph into a local print. Export and the little card
// in the stall use the same canvas, so the text and the crop stay together.
const stamps=[
 ['Salt Street','盐 街','#b74330'],['North Quay','北 岸','#216459'],['Blue Hour','暮 色','#345082']
]
export function drawCard(canvas,photo,preset,note){
 const [name,han,ink]=stamps[preset]
 const c=canvas.getContext('2d')
 canvas.width=1800;canvas.height=1120
 c.fillStyle='#f9edcf';c.fillRect(0,0,1800,1120)
 if(photo.naturalWidth===0)return
 const w=1708,h=891,s=Math.max(w/photo.naturalWidth,h/photo.naturalHeight)
 c.save();c.beginPath();c.rect(46,46,w,h);c.clip()
 c.drawImage(photo,900-s*photo.naturalWidth*.5,491.5-s*photo.naturalHeight*.5,photo.naturalWidth*s,photo.naturalHeight*s)
 c.restore()
 c.save()
 c.fillStyle=ink;c.font='600 24px system-ui'
 c.fillText('余 光 照 相 馆       /       E G R E T    W A R D     '+String(preset+1).padStart(2,'0'),54,988)
 c.font='italic 54px Georgia, serif';c.fillStyle='#183b3c'
 c.fillText(note||name,51,1060,1322)
 c.translate(1574,972);c.rotate(-.206)
 c.fillStyle='#f9edcf';c.strokeStyle=ink;c.lineWidth=6
 c.beginPath();c.arc(0,0,122,0,2*Math.PI);c.fill();c.stroke()
 c.lineWidth=2;c.beginPath();c.arc(0,0,111,0,2*Math.PI);c.stroke()
 c.fillStyle=ink;c.textAlign='center'
 c.font='600 24px Georgia, serif';c.fillText('EGRET',0,-53)
 c.fillRect(-86,-37,172,4);c.fillRect(-86,36,172,4)
 c.font='700 42px serif';c.fillText(han,0,16)
 c.font='600 18px system-ui';c.fillText('POST • 0'+(preset+1),0,70)
 for(let j=0;j<3;j++){
  const y=-37+j*37
  c.beginPath();c.moveTo(84,y);c.bezierCurveTo(128,y-27,199,y+27,309,y);c.stroke()
 }
 c.restore()
}
export function postcardDesk({album,print,p,number,total,note,preset,change,done,escapeHTML}){
 const safe=escapeHTML
 album.innerHTML='<article class="postcard"><header><div><small>鹭湾报刊亭　/　EGRET NEWS</small><h1>A postcard from the ward</h1></div><button data-do="back">Close　P</button></header>'+
  (!p?'<div class="noplate"><h2>Take your first street photograph</h2><p>Press C to lift your camera, then Space for the shutter. Bring a print back here to add your own message and postmark.</p><button data-do="back">Back to the street</button></div>':
  '<figure><canvas aria-label="Your postcard" width="1800" height="1120"></canvas>'+(total>1?'<div class="arrows"><button data-do="left" aria-label="Previous print">‹</button><button data-do="right" aria-label="Next print">›</button></div>':'')+'</figure>'+
  '<section><label><small>Print '+number+' / '+total+'　　 Message</small><input type="text" maxlength="58" autocomplete="off" value="'+safe(note)+'" placeholder="'+safe(p.name)+'"></label><footer><button data-stamp>Postmark</button><button data-counter class="primary">Print at counter</button><button data-save>Save JPEG</button></footer></section>')+'</article>'
 if(!p)return
 const photo=new Image(),canvas=album.querySelector('canvas'),input=album.querySelector('input')
 const counter=album.querySelector('[data-counter]'),save=album.querySelector('[data-save]')
 const update=()=>{
  change(input.value,preset)
  album.querySelector('[data-stamp]').textContent='Postmark　'+stamps[preset][0]
  drawCard(canvas,photo,preset,input.value.trim()||p.name)
 }
 input.oninput=update
 album.querySelector('[data-stamp]').onclick=()=>{preset=(preset+1)%stamps.length;update()}
 counter.disabled=save.disabled=true
 photo.onload=()=>{counter.disabled=save.disabled=false;update()}
 photo.src=p.src
 save.onclick=()=>{
  const a=document.createElement('a')
  a.download='EGRET-POST-'+p.id+'.jpg';a.href=canvas.toDataURL('image/jpeg',.956);a.click()
 }
 counter.onclick=()=>{print({id:p.id,note:input.value,preset},canvas);done()}
}
