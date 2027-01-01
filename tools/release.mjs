// Package only the public game and field guide, using the Git index as the allowlist.
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,rmSync,mkdirSync,statSync} from 'node:fs'
import {dirname,join} from 'node:path'
const site='output/timedivers'
const names=execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0')
const paths=names.filter(p=>/^(index\.html$|CREDITS\.md$|LICENSE$|src\/|vendor\/|assets\/(?!models\/)|docs\/assets\/screenshots\/|plan\/(?!validation\/))/.test(p))
let bytes=0
rmSync(site,{recursive:true,force:true})
for(const file of paths){
 if(!statSync(file).isFile()||/\.(py|cjs|mjs)$/.test(file))continue
 let data=readFileSync(file)
 if(file==='plan/atlas/index.html')data=Buffer.from(data.toString().replace(/<script src="[^"]*atlas-local.js"><\/script>/,''))
 if(file.endsWith('.html'))data=Buffer.from(data.toString().replaceAll('http://127.0.0.1:5173/','/'))
 if(file==='assets/library.json')data=Buffer.from('{"sources":{}}')
 if(data.length>25*1024*1024)throw Error(file+' is too large')
 if(/\.(js|json|html|md|css|csv)$/.test(file)&&/(?:sk_[A-Za-z0-9_-]{25,}|\/Users\/[^/]+\/)/.test(data.toString()))throw Error('Review '+file)
 const dest=join(site,file)
 mkdirSync(dirname(dest),{recursive:true})
 writeFileSync(dest,data)
 bytes+=data.length
}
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
