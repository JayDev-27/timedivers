// Walk all field-guide pages from disk. Validate references and geometry even
// when the optional study library is absent.
const {chromium}=require('playwright')
const {pathToFileURL,fileURLToPath}=require('node:url')
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const base=pathToFileURL(path.resolve('plan/index.html')).href
const out=process.env.OUTPUT||'output/checks'
fs.mkdirSync(out,{recursive:true})
;(async()=>{
 const b=await chromium.launch({channel:process.env.BROWSER==='bundled'?undefined:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:1440,height:907}})
  const errors=[],links=new Set()
  p.on('pageerror',e=>errors.push(e.message))
  const screenshot=async name=>{await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(90);await p.screenshot({path:path.join(out,name+'.jpg'),quality:94})}
  await p.goto(base)
  const ids=await p.evaluate(()=>['home','locations','stories','build','test','sources',...guide.locations.map(r=>r.id),...guide.cases.map(r=>'case-'+r.id),...guide.production.chapters.map((_,i)=>'production-'+(i+1))])
  assert.equal(ids.length,52)
  const navigate=async id=>{
   await p.goto(base+'#'+id)
   await p.waitForFunction(id=>document.querySelector('main')?.dataset.page===id,id,{timeout:2000})
  }
  const sizes=[[1440,907],[1130,683],[855,600],[390,844],[320,592]]
  for(const [w,h] of sizes){
   await p.setViewportSize({width:w,height:h})
   for(const id of ids){
    await navigate(id)
    const result=await p.evaluate(async ([id,w])=>{
     if(id.startsWith('case-')&&document.querySelectorAll('.dive').length!==3)throw Error('Incomplete case '+id)
     const sheets=[...document.querySelectorAll('details')]
     if(sheets.some(t=>t.open))throw Error('Spoiler visible in '+id)
     sheets.forEach(t=>t.open=true)
     const bad=[]
     if(w===1440){
      await Promise.all([...document.images].map(async i=>{
       i.loading='eager'
       try{await i.decode()}catch{bad.push(i.src)}
      }))
     }
     const tooWide=[...document.querySelectorAll('main *,header *,footer *')].filter(n=>{
      const r=n.getBoundingClientRect()
      return r.width>0&&(r.x< -2||r.right>innerWidth+2)
     }).map(n=>[n.tagName,n.className,n.innerText?.slice(0,44)])
     return {bad,overflow:document.documentElement.scrollWidth-innerWidth,tooWide,links:w===1440?[...document.links].map(l=>l.href):[]}
    },[id,w])
    if(result.overflow>0||result.bad.length||result.tooWide.length)errors.push({w,id,overflow:result.overflow,images:result.bad,nodes:result.tooWide.slice(0,3)})
    for(const link of result.links)links.add(link)
    if((w===1440&&['home','case-01','L01','L14','locations','production-4','stories','test'].includes(id))||(w===390&&['home','case-01','L14'].includes(id)))await screenshot('book-'+id+'-'+w)
    if(w===1440&&id==='locations'){
     await p.fill('#search','basin steps')
     assert.equal(await p.locator('#results .tile').count(),1)
     await p.selectOption('#zone',{index:1})
     await p.fill('#search','')
     assert.ok(await p.locator('#results .tile').count()>0)
    }
   }
   console.log('Checked '+ids.length+' pages at '+w+' × '+h)
  }
  for(const link of links){
   if(!link.startsWith('file:'))continue
   const url=new URL(link)
   if(!fs.existsSync(fileURLToPath(url)))errors.push('Missing '+link)
   else if(url.pathname===new URL(base).pathname&&url.hash&&!ids.includes(url.hash.slice(1))&&url.hash!=='#page')errors.push('Broken page '+link)
  }
  if(errors.length)console.error(JSON.stringify(errors.slice(0,10),null,2))
  assert.equal(errors.length,0)
  console.log(links.size+' distinct destinations checked for local links and routes.')
 }finally{await b.close()}
})()
