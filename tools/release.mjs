// Package only the public game and field guide, using the Git index as the allowlist.
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,rmSync,mkdirSync,statSync} from 'node:fs'
import {dirname,join} from 'node:path'
const site='output/timedivers'
const names=execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0')
const paths=names.filter(p=>/^(index\.html$|CREDITS\.md$|LICENSE$|src\/|vendor\/|assets\/(?!models\/)|docs\/assets\/screenshots\/|plan\/(?!validation\/))/.test(p))
const sources={}
let plates
if(process.argv.includes('--full')){
 Object.assign(sources,JSON.parse(readFileSync('assets/library.json')).sources)
 const {clips}=JSON.parse(readFileSync(sources.dialogue))
 if(!['lu','cheng','qiao'].every(role=>clips.some(c=>c.speaker===role)))throw Error('Incomplete cast')
 const ids=['B000','A015','A077','B025','B082','E012','B167','B190','B203']
 plates=JSON.parse(readFileSync(sources.plates)).filter(a=>ids.includes(a.id))
  .map(({id,path,creator,license,source})=>({id,path,creator,license,source}))
 const files=new Set([...Object.values(sources),...plates.map(a=>a.path)])
 for(const {file} of clips){
  if(!/^[a-zA-Z0-9_-]+\.mp3$/.test(file))throw Error('Invalid clip')
  files.add(join(dirname(sources.dialogue),file))
 }
 for(const file of files){
  if(!/^references\/(?!.*\.\.).+\.(glb|png|jpg|jpeg|webp|mp3|json)$/i.test(file))throw Error(file)
  paths.push(file)
 }
 console.log(clips.length,'voice cues',plates.length,'plates')
}
let bytes=0
const chunks={}
rmSync(site,{recursive:true,force:true})
for(const file of paths){
 if(!statSync(file).isFile()||/\.(py|cjs|mjs)$/.test(file))continue
 let data=file===sources.plates?Buffer.from(JSON.stringify(plates)):readFileSync(file)
 if(file==='plan/atlas/index.html')data=Buffer.from(data.toString().replace(/<script src="[^"]*atlas-local.js"><\/script>/,''))
 if(file.endsWith('.html'))data=Buffer.from(data.toString().replaceAll('http://127.0.0.1:5173/','/'))
 if(file==='assets/library.json')data=Buffer.from('{"sources":{}}')
 if(data.length>25*1024*1024)throw Error(file+' is too large')
 if(/\.(js|json|html|md|css|csv)$/.test(file)&&/(?:sk_[A-Za-z0-9_-]{25,}|\/Users\/[^/]+\/)/.test(data.toString()))throw Error('Review '+file)
 const dest=join(site,file)
 mkdirSync(dirname(dest),{recursive:true})
 // Avoid long cold reads for the two slowest props. Keep their original
 // GLBs in source control. No mesh or texture is re-encoded.
 if(/^assets\/runtime\/(metal_trash_can|modular_street_seating)\.glb$/.test(file)){
  const size=512*1024,parts=[]
  for(let start=0;start<data.length;start+=size){
   const part=file+'.'+parts.length+'.bin'
   writeFileSync(join(site,part),data.subarray(start,start+size))
   parts.push(part)
  }
  chunks[file]={parts,bytes:data.length}
 }else writeFileSync(dest,data)
 bytes+=data.length
}
writeFileSync(join(site,'assets/library.json'),JSON.stringify({sources,available:Object.keys(sources),chunks}))
writeFileSync(join(site,'_headers'),`/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/assets/runtime/*
  Cache-Control: public, max-age=86400
/assets/materials/*
  Cache-Control: public, max-age=86400
/assets/audio/*
  Cache-Control: public, max-age=86400
/assets/skies/*
  Cache-Control: public, max-age=86400
/assets/interface/*
  Cache-Control: public, max-age=3600
`)
console.log(site,paths.length,'entries',Math.round(bytes/1048576),'MiB')
