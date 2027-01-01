// File-based, reproducible PDF. Uses the guide data, SVG drawings and actual
// screenshots rather than an external publishing service. Regenerate after
// tools/survey.cjs, tools/plans.mjs and tools/book.mjs.
const {chromium}=require('playwright')
const path=require('node:path'),fs=require('node:fs')
const {pathToFileURL}=require('node:url')
const base=pathToFileURL(path.resolve('plan/index.html')).href
const dest='output/pdf/Timedivers-Field-Guide.pdf'
const ids=require('../plan/data/locations.json').map(l=>l.id).filter(id=>fs.existsSync('output/locations/'+id+'.jpg'))
const files=['lu-print','map','lounge','lounge-night','lens','readers','landing','cases','answer']
for(const name of files){
 if(!fs.existsSync('output/playtest/'+name+'.jpg'))throw Error('Missing local playtest capture '+name)
}
fs.mkdirSync(path.dirname(dest),{recursive:true})
;(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER==='bundled'?undefined:'chrome'})
 try{
  const p=await browser.newPage({viewport:{width:1512,height:1024}})
  p.on('pageerror',e=>{console.error(e.stack);process.exitCode=1})
  await p.goto(base)
  await p.evaluate(ids=>{
   window.highRes=ids
   const link=document.querySelector('link[rel=stylesheet]')
   link.href='edition.css'
   return new Promise((ok,no)=>{link.onload=ok;link.onerror=no})
  },ids)
  await p.addScriptTag({path:'plan/edition.js'})
  // An SVG in <img> does not inherit the document's fonts. Use the same
  // Unicode subset inside each drawing so copy/paste preserves shop names.
  const font=fs.readFileSync('plan/data/locations-sc.woff2').toString('base64')
  const maps=fs.readdirSync('plan/maps').filter(f=>f.endsWith('.svg')).map(f=>{
    const original=fs.readFileSync('plan/maps/'+f,'utf8')
    const style='<style>@font-face{font-family:GuideSC;src:url(data:font/woff2;base64,'+font+') format("woff2")}text{font-family:Arial,GuideSC,sans-serif}</style>'
    return [f,'data:image/svg+xml;base64,'+Buffer.from(original.replace('</title>','</title>'+style)).toString('base64')]
  })
  await p.evaluate(maps=>{
    const paths=new Map(maps)
    for(const img of document.querySelectorAll('.drawing img'))img.src=paths.get(img.src.split('/').at(-1))
  },maps)
  await p.emulateMedia({media:'print'})
  const report=await p.evaluate(async()=>{
   const broken=[]
   await document.fonts.ready
   for(const i of document.images)try{await i.decode()}catch{broken.push(i.src)}
   await document.fonts.ready
   const pages=[...document.querySelectorAll('article')]
   const rect=n=>n.getBoundingClientRect()
   const fitted=[],errors=[]
   for(const page of pages){
    const body=page.querySelector('.body')
    if(!body||page.classList.contains('jacket'))continue
    function bottom(){
     return Math.max(...Array.from(body.children,n=>rect(n).bottom))-rect(body).bottom
    }
    for(const cls of ['tight','dense'])if(bottom()>-10){
     body.classList.add(cls)
     fitted.push([page.id,cls])
    }
    if(bottom()>-6)errors.push([page.id,'bottom',Math.round(bottom())])
    const limit=rect(page)
    for(const child of body.querySelectorAll('*')){
     const r=rect(child)
     if(r.left<limit.left+45||r.right>limit.right-45||r.bottom>rect(body).bottom-3)errors.push([page.id,child.tagName,Math.round(r.left),Math.round(r.right),Math.round(r.bottom-rect(body).bottom),child.textContent.slice(0,40)])
    }
   }
   return {n:pages.length,errors,fitted,broken}
  })
  console.log(JSON.stringify(report,null,1))
  if(report.n!==114||report.errors.length||report.broken.length)throw Error('Check paged layout before exporting the guide.')
  await p.pdf({path:dest,preferCSSPageSize:true,printBackground:true,tagged:true,outline:true,timeout:150000})
  console.log('Printed '+report.n+' pages to '+dest)
 }finally{await browser.close()}
})()
