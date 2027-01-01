// One output graph, created inside the activation task. A zero master gain
// remains silent across pause, resumption and a background tab.
let graph=null,paused=false,talking=false
const levels={master:.76,ambience:.68,steps:.79,dialogue:1}
const clamp=k=>Math.max(0,Math.min(1,k))
export const audioGraph=()=>graph
const activate=[]
export function onAudioReady(fn){
 if(graph)fn(graph)
 else activate.push(fn)
}
export function mixLevel(gain,ambience,steps=levels.steps,dialogue=levels.dialogue){
 Object.assign(levels,{master:clamp(gain),ambience:clamp(ambience),steps:clamp(steps),dialogue:clamp(dialogue)})
 level()
}
function level(){
 if(!graph)return
 const now=graph.context.currentTime
 const ride=(ch,f,t=.048)=>{
   const gain=graph[ch].gain
   // Silence must be exact and independent of the render loop. A short ramp
   // removes clicks while knob changes replace any unfinished automation.
   if(gain.cancelAndHoldAtTime)gain.cancelAndHoldAtTime(now)
   else{
    const at=gain.value
    gain.cancelScheduledValues(now)
    gain.setValueAtTime(at,now)
   }
   if(f===0)gain.linearRampToValueAtTime(0,now+.016)
   else gain.setTargetAtTime(f,now,t)
 }
 ride('master',levels.master*(paused?.081:1))
 ride('environment',levels.ambience*(talking?.43:1),talking?.066:.27)
 ride('steps',levels.steps*(talking?.62:1))
 ride('effects',talking?.684:1)
 ride('dialogue',levels.dialogue)
}
export function duck(value){
 paused=value
 level()
}
export function focusSpeech(active){
 talking=active
 level()
}
function roomImpulse(ctx){
 // Early reflections followed by a diffuse tail. Independent stereo decay
 // avoids phasey taps when the player's headphones are downmixed to mono.
 const ir=ctx.createBuffer(2,Math.round(ctx.sampleRate*.629),ctx.sampleRate)
 let seed=13649
 for(let s=0;s<2;s++){
  const samples=ir.getChannelData(s)
  for(let i=0;i<samples.length;i++){
   const t=i/ctx.sampleRate
   seed=seed*16807%2147483647
   samples[i]=t<.019?0:(seed/1073741824-1)*.0208*Math.exp(-t*10.8)
  }
  for(const [d,f] of [[.014,.44],[.026,-.22],[.032,.3],[.053,.224],[.079,-.126],[.115,.094]]){
   samples[Math.floor(ctx.sampleRate*(d+.003*s))]=f
  }
 }
 return ir
}
export function wakeAudio(){
 if(window.quiet||!window.AudioContext)return null
 if(!graph){
  if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return null
  let context
  try{context=new AudioContext({latencyHint:'interactive'})}catch{return null}
  const master=context.createGain()
  const limit=context.createDynamicsCompressor()
  limit.threshold.value=-6;limit.knee.value=4;limit.ratio.value=7;limit.attack.value=.004;limit.release.value=.159
  master.connect(limit);limit.connect(context.destination)
  const bus=(g=1)=>{const node=context.createGain();node.gain.value=g;node.connect(master);return node}
  const noise=context.createBuffer(1,Math.floor(context.sampleRate*4.7),context.sampleRate)
  const a=noise.getChannelData(0)
  for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
  const room=context.createConvolver(),dark=context.createBiquadFilter()
  room.normalize=false;room.buffer=roomImpulse(context)
  dark.type='lowpass';dark.frequency.value=4910
  master.gain.value=levels.master*(paused?.081:1)
  const steps=bus(levels.steps)
  room.connect(dark);dark.connect(steps)
  graph={context,noise,steps,room,effects:bus(),environment:bus(levels.ambience),dialogue:bus(levels.dialogue),master,limit}
  level()
  for(const init of activate.splice(0))init(graph)
 }
 if(graph.context.state==='suspended'||graph.context.state==='interrupted')graph.context.resume().catch(()=>{})
 return graph
}
function gesture(e){
 if(!e.isTrusted||e.metaKey||e.ctrlKey||e.repeat)return
 if(!graph||graph.context.state!=='running')wakeAudio()
}
for(const kind of ['pointerdown','keydown','touchend'])document.addEventListener(kind,gesture,{capture:true,passive:true})
document.addEventListener('visibilitychange',()=>{
 if(!graph)return
 if(document.hidden)graph.context.suspend().catch(()=>{})
 else if(!window.quiet)graph.context.resume().catch(()=>{})
})
