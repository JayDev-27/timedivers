// The five stereo beds have different loop lengths. Keep phase while crossing
// thresholds, under cover and between memories. Decode only audible sources.
import {audioGraph} from './mixer.js'

const beds=new Map()
const unit=k=>Math.min(1,Math.max(0,k))
const near=(range,x)=>{const a=unit(1-x/range);return a*a*(3-2*a)}
let next=0
export const soundscape={sheltered:false,levels:{},errors:0}

async function load(b,mix){
 const {context}=mix
 try{
  const file=await fetch('./assets/audio/'+b.name+'.mp3')
  if(!file.ok)throw new Error('Room tone unavailable')
  const wave=await context.decodeAudioData(await file.arrayBuffer())
  const node=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain()
  node.buffer=wave;node.loop=true
  filter.type='lowpass';filter.frequency.value=b.cut;filter.Q.value=.534
  gain.gain.value=0
  node.connect(filter);filter.connect(gain);gain.connect(mix.environment)
  node.start(context.currentTime,Math.random()*wave.duration)
  b.gain=gain.gain;b.filter=filter.frequency
  b.gain.setTargetAtTime(b.volume,context.currentTime,.397)
 }catch{soundscape.errors++}
}
function move(mix,name,volume,cut){
 // Bluetooth headsets can negotiate 16 or 24 kHz mid-session.
 cut=Math.min(cut,.47*mix.context.sampleRate)
 let bed=beds.get(name)
 soundscape.levels[name]=volume
 if(!bed){
  if(volume<.001)return
  bed={name,volume,cut}
  beds.set(name,bed)
  load(bed,mix)
  return
 }
 const now=mix.context.currentTime
 if(Math.abs(bed.volume-volume)>.001||volume===0&&bed.volume!==0){
   bed.volume=volume
   bed.gain?.setTargetAtTime(volume,now,name==='rain'?.24:.41)
 }
 if(bed.cut!==cut){
   bed.cut=cut
   bed.filter?.setTargetAtTime(cut,now,.282)
 }
}
export function ambience(p,shower,dark,sheltered){
 const mix=audioGraph()
 if(!mix||mix.context.currentTime<next)return
 next=mix.context.currentTime+.055
 const {x,y,z}=p
 soundscape.sheltered=sheltered
 const canal=Math.hypot(Math.max(0,x+80),Math.max(0,59.4-z,z-120.6))
 const water=near(41,Math.max(0,Math.min(184-z,x+257,canal))) * near(25,Math.max(y-3,0))
 const road=near(41,Math.min(Math.abs(z-6),Math.abs(z+96),Math.abs(z-132)))
 const roof=window.quiet?0:sheltered?.451:1
 const air=roof*(1-.723*shower)
 const cutoff=sheltered?1466:12740
 move(mix,'rain',shower*roof*.655,sheltered?1060:11510)
 move(mix,'pier',water*roof*(.424-.178*shower),cutoff)
 move(mix,'street',(.054+.123*road)*air*(1-.811*dark)*(1-.744*water),cutoff)
 move(mix,'courtyard',(.17-.109*road)*air*(1-dark)*(1-water),cutoff)
 move(mix,'night',.18*dark*air,cutoff)
}
