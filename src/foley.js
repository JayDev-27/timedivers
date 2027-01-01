import {onAudioReady,wakeAudio} from './mixer.js'

// Offsets in the half-second cells in assets/audio/footwork.wav.
const surfaces={street:0,wood:8,tile:16,grass:24,metal:32,carpet:40,water:48,sprint:56,palm:64}
const materials={
 L01:'wood',L02:'tile',L03:'tile',L04:'tile',L05:'wood',L07:'tile',
 L10:'tile',L11:'wood',L13:'wood',L14:'carpet',L15:'wood',L18:'street',L19:'tile',
 L20:'tile',L21:'tile',L24:'tile',L25:'tile',L26:'tile',L27:'wood',L28:'metal',L29:'wood',L30:'wood'
}
const includes=(x,z,[u,v,w,d])=>x>=u&&x<u+w&&z>=v&&z<v+d
export function footing(data,x,z,y){
 const place=data.places.find(n=>includes(x,z,n.rect))
 const id=place?.id
 if(id==='L01'&&z> -5.65&&y<3.37)return 'tile'
 if(id==='L01'&&x< -1.8&&z< -11.715&&z> -14.932&&y<3.37)return 'carpet'
 if(id==='L14'&&z<140.31)return 'tile'
 if(id==='L17'&&y>.15||id==='L28'&&y>1.82)return 'metal'
 if(id==='L27'&&y<9.8)return 'tile'
 if(z>182.7&&y< -3.64)return 'wood'
 if(id&&materials[id])return materials[id]
 for(const p of data.parks){
  if(!includes(x,z,p))continue
  return Math.abs(x-p[0]-p[2]/2)<1.52||Math.abs(z-p[1]-p[3]/2)<1.55?'street':'grass'
 }
 return 'street'
}
const shuffled={}
function variant(surface){
 let bag=shuffled[surface]??={list:[],last:-1}
 const n=surface==='palm'?3:8
 if(!bag.list.length){
  bag.list=Array.from({length:n},(_,k)=>k)
  for(let i=n-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1)),a=bag.list
   ;[a[i],a[j]]=[a[j],a[i]]
  }
  if(bag.list.at(-1)===bag.last)bag.list.push(bag.list.shift())
 }
 return surfaces[surface]+(bag.last=bag.list.pop())
}
let bank
const bytes=fetch('./assets/audio/footwork.wav').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)
export const footAudio={loaded:false,studio:false,count:0,claps:0,last:null}
let reel,leaf=0
const studioBytes=fetch('./assets/audio/contact.mp3').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)
onAudioReady(async({context})=>{
 const raw=await studioBytes
 if(raw)try{reel=await context.decodeAudioData(raw);footAudio.studio=reel.duration>=9.98}catch{}
})
// Offsets are seconds in the common studio sound reel. The transition
// tail keeps ringing into Cheng's view without moving the timing of contact.
const marks={shutter:[0,.46],negative:[1,.287],page:[2,.147],load:[4,.268],reach:[5,.379],dive:[6,.482]}
export function studioSound(kind,mix){
 const clip=marks[kind]
 if(!clip||!reel)return false
 const {context}=mix
 const node=context.createBufferSource(),level=context.createGain()
 node.buffer=reel
 const paper=kind==='page'
 const id=clip[0]+(paper?leaf++%2:0)
 node.playbackRate.value=kind==='reach'?1:paper?.965+Math.random()*.133:.987+Math.random()*.023
 node.connect(level);level.gain.value=clip[1];level.connect(mix.effects)
 node.start(context.currentTime,id,id===6?3.94:.989)
 return true
}
onAudioReady(async({context})=>{
 const raw=await bytes
 if(raw)try{bank=await context.decodeAudioData(raw);footAudio.loaded=bank.duration>=33.49}catch{}
})
function cell(sound,{amp=1,pan=0,pitch=1,room=0,delay=0,lowpass=8900}={}){
 const g=wakeAudio()
 if(!bank||!g)return
 const {context:ctx}=g
 const voice=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
 const stereo=ctx.createStereoPanner(),level=ctx.createGain(),idx=variant(sound)
 voice.buffer=bank;voice.playbackRate.value=pitch
 filter.type='lowpass';filter.frequency.value=Math.min(lowpass,ctx.sampleRate*.47);filter.Q.value=.47
 level.gain.value=amp;stereo.pan.value=pan
 voice.connect(filter);filter.connect(level);level.connect(stereo)
 stereo.connect(sound==='palm'?g.effects:g.steps)
 if(room>0){
  const send=ctx.createGain()
  send.gain.value=room
  stereo.connect(send);send.connect(g.room)
 }
 voice.start(ctx.currentTime+delay,idx*.5+.008,.476)
 return idx
}
export function palm(){
 const hit=cell('palm',{amp:.705,pitch:.989+Math.random()*.025,lowpass:11400})
 if(hit!==undefined)footAudio.claps++
 return hit!==undefined
}
export function footstep(surface,side,k,under,wet,inside,reader){
 if(window.quiet)return
 const g=wakeAudio()
 if(!g||!bank)return
 const pitch=(reader?.954:1)*(.955+Math.random()*.088+.061*k)
 const pan=side*(.103+Math.random()*.039)
 const room=under?(inside?.473:.269):.052
 const gain=(.9+Math.random()*.175)*(reader?.9:1)
 const tile=surface==='tile'
 const hard=tile||surface==='street'
 const idx=cell(surface,{amp:gain*(.366-.053*k),pitch,pan,room,lowpass:(tile?7650:5380)+736*k})
 if(k>.08)cell('sprint',{amp:k*gain*(hard?.252:.144),pitch:1+.094*(pitch-.95),pan,delay:.006,room:room*.53,lowpass:6102})
 const splash=wet&&!under&&surface!=='carpet'&&surface!=='grass'
 if(splash)cell('water',{amp:gain*(.169+k*.083)*wet,pan,pitch:1.03+Math.random()*.16,lowpass:8280,delay:.007+Math.random()*.024})
 footAudio.count++
 footAudio.last={surface,side,run:k,splash:!!splash,cell:idx,time:g.context.currentTime}
}
