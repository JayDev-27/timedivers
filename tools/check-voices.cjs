// Compare the shipped takes with the full local master and decode in Chrome.
const {chromium}=require('playwright'),fs=require('node:fs'),crypto=require('node:crypto')
const root='references/13_performances/'
const clips=JSON.parse(fs.readFileSync(root+'dialogue.json')).clips
async function run(){
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage()
  await p.goto(new URL(root+'dialogue.json',process.env.SERVER||'http://127.0.0.1:5173/').href)
  const totals=await p.evaluate(async bank=>{
   const {clips}=await fetch(location.href).then(r=>r.json())
   if(clips.length!==bank.length)throw Error('Catalog size mismatch')
   const ctx=new OfflineAudioContext(1,1,44100),counts={}
   await Promise.all(Array.from({length:8},async()=>{
    while(bank.length){
     const {cue,hash}=bank.pop()
     if(!clips.some(c=>JSON.stringify(c)===JSON.stringify(cue)))throw Error(cue.key+' metadata')
     const bytes=await fetch(cue.file).then(r=>r.arrayBuffer())
     const digest=await crypto.subtle.digest('SHA-256',bytes)
     if(btoa(String.fromCharCode(...new Uint8Array(digest)))!==hash)throw Error(cue.file+' data')
     const audio=await ctx.decodeAudioData(bytes)
     if(Math.abs(audio.duration-cue.seconds)>.12||!audio.getChannelData(0).some(v=>Math.abs(v)>.02))throw Error(cue.file+' audio')
     counts[cue.speaker]=(counts[cue.speaker]||0)+1
    }
   }))
   return counts
  },clips.map(cue=>({cue,hash:crypto.createHash('sha256').update(fs.readFileSync(root+cue.file)).digest('base64')})))
  console.log('Matched and decoded',totals)
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
