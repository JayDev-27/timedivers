// Local, pre-rendered dialogue. The player never records, uploads or calls
// a speech service. Unavailable takes leave the subtitles fully playable.
import {audioGraph,focusSpeech,wakeAudio} from './mixer.js'
import {localFile} from './library.js'
import {prefs} from './preferences.js'
import {cast} from './lines.js'

const roles=new Map(Object.entries(cast).map(([role,name])=>[name,role]))
const index=new Map(),cache=new Map()
const id=(who,line)=>(roles.get(who)||who)+'\n'+line
let active=null
export const voiceReport={ready:0,plays:0,ended:0,missing:0,errors:0,cue:'',seconds:0}
export async function openVoices(){
 const path=localFile('dialogue')
 if(!path)return
 try{
  const catalog=await fetch(path).then(r=>r.json())
  const root=new URL('.',new URL(path,document.baseURI))
  for(const cue of catalog.clips){
   if(!/^[A-Za-z0-9_-]+\.mp3$/.test(cue.file)||!Object.hasOwn(cast,cue.speaker)||!Number.isFinite(cue.seconds))continue
   index.set(id(cue.speaker,cue.text),{...cue,src:new URL(cue.file,root).href})
  }
  voiceReport.ready=index.size
 }catch{voiceReport.errors++}
}
function buffer(cue){
 const key=cue.file
 if(cache.has(key)){
  const item=cache.get(key)
  cache.delete(key);cache.set(key,item)
  return item
 }
 const mix=wakeAudio()
 if(!mix)return null
 const request=fetch(cue.src).then(r=>{
  if(!r.ok)throw new Error('Missing dialogue')
  return r.arrayBuffer()
 }).then(raw=>mix.context.decodeAudioData(raw)).catch(()=>{
   voiceReport.errors++
   cache.delete(key)
   return null
 })
 cache.set(key,request)
 if(cache.size>32)cache.delete(cache.keys().next().value)
 return request
}
export function preloadVoice(who,line){
 if(window.quiet||!prefs.dialogue)return
 const cue=index.get(id(who,line))
 if(cue)buffer(cue)
}
export function voiceLength(who,line){
 if(window.quiet||!prefs.dialogue)return 0
 return index.get(id(who,line))?.seconds||0
}
export function stopVoice(channel){
 if(!active||channel&&channel!==active.channel)return
 const stale=active
 active=null
 if(stale.source){
  const t=stale.source.context.currentTime
  stale.level.gain.cancelScheduledValues(t)
  stale.level.gain.setTargetAtTime(.0001,t,.009)
  stale.source.stop(t+.046)
 }
 focusSpeech(false)
 voiceReport.cue=''
}
export function say(who,line,channel='scene',delay=0){
 stopVoice()
 if(window.quiet||!line||!prefs.dialogue)return 0
 const role=roles.get(who)||who
 if(!Object.hasOwn(cast,role))return 0
 const cue=index.get(id(role,line))
 if(!cue){
  if(index.size)voiceReport.missing++
  return 0
 }
 const audio=buffer(cue)
 if(!audio)return 0
 const slot=active={role,channel,cue,source:null,mouth:0,started:0}
 const g=audioGraph(),ctx=g.context
 const due=ctx.currentTime+delay
 audio.then(wav=>{
  if(active!==slot)return
  if(!wav||window.quiet){stopVoice();return}
  const source=ctx.createBufferSource(),level=ctx.createGain()
  const head=ctx.createBiquadFilter()
  head.type='highpass';head.frequency.value=channel==='radio'?148:69
  source.buffer=wav
  source.connect(head)
  if(channel==='radio'){
   const ear=ctx.createBiquadFilter()
   ear.type='lowpass';ear.frequency.value=6570;ear.Q.value=.41
   head.connect(ear);ear.connect(level)
  }else head.connect(level)
  level.gain.value=channel==='radio'?1.047:.983
  level.connect(g.dialogue)
  const started=Math.max(ctx.currentTime,due)
  Object.assign(slot,{source,level,started,wave:wav.getChannelData(0),rate:wav.sampleRate})
  source.onended=()=>{
   voiceReport.ended++
   if(active===slot){active=null;focusSpeech(false);voiceReport.cue=''}
  }
  voiceReport.plays++
  voiceReport.cue=cue.key;voiceReport.seconds=wav.duration
  focusSpeech(true)
  source.start(started)
 })
 return cue.seconds
}
// Read the uncompressed waveform at the playback head, including the
// leading pause. Motion is tied to syllables even if frame rate changes.
export function speaking(role,fallback=0){
 if(!active)return fallback
 if(active.role!==role||!active.source)return 0
 const pos=active.source.context.currentTime-active.started
 const a=Math.floor((pos-.013)*active.rate),b=Math.min(active.wave.length,a+Math.floor(active.rate*.063))
 let sum=0
 for(let n=Math.max(0,a);n<b;n+=3)sum+=active.wave[n]**2
 const rms=Math.sqrt(sum/Math.max(1,(b-a)/3))
 const m=Math.min(1,Math.max(0,(Math.pow(rms,.638)-.044)*2.443))
 active.mouth+=(m-active.mouth)*(m>active.mouth?.842:.546)
 return active.mouth
}
// Camera and gesture keyframes are in script seconds. Stretch only the
// beats whose natural reading would overlap the next line.
export function prepareScore(beats=[],end=Infinity){
 const spans=[]
 for(let i=0;i<beats.length;i++){
   const [a,role,line]=beats[i],b=beats[i+1]?.[0]??end
   preloadVoice(role,line)
   const duration=voiceLength(role,line)
   if(duration&&b>a&&duration+.275>b-a)spans.push({a,b,rate:(b-a)/(duration+.275)})
 }
 return s=>spans.find(q=>s>=q.a&&s<q.b)?.rate??1
}
