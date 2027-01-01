// File URLs exercise the same offline path as opening the atlas in Finder.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const base=pathToFileURL(path.resolve('plan/atlas/index.html')).href
const out=process.env.OUTPUT||'output/checks'
fs.mkdirSync(out,{recursive:true})
;(async()=>{
 const b=await chromium.launch({channel:process.env.BROWSER==='bundled'?undefined:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:1440,height:907}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const screenshot=async name=>{await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.querySelectorAll('img')].filter(i=>i.getBoundingClientRect().top<innerHeight&&i.clientWidth).map(i=>i.decode().catch(()=>{}))) });await p.waitForTimeout(80);await p.screenshot({path:path.join(out,name+'.jpg'),quality:91})}
  const check=async()=>{
   const result=await p.evaluate(()=>({
    frame:document.documentElement.scrollWidth-innerWidth,viewer:viewer.open?viewer.scrollWidth-viewer.clientWidth:0,
    head:viewer.open?viewer.querySelector('form').scrollWidth-viewer.clientWidth:0
   }))
   assert.ok(Object.values(result).every(x=>x<=1),JSON.stringify(result))
  }
  await p.goto(base)
  if(fs.existsSync('references/atlas-local.js')){
   await screenshot('library')
   const n=await p.evaluate(()=>window.studyLibrary.length)
   assert.equal(n,JSON.parse(fs.readFileSync('references/INDEX.json')).length)
   await p.keyboard.press('/')
   await p.keyboard.type('XC05')
   assert.equal(await p.locator('.tile').count(),1)
   await p.locator('.tile').click()
   await p.keyboard.press('c')
   assert.equal(await p.locator('#images img').count(),2)
   assert.equal(await p.locator('#detail select').inputValue(),'webgl-lounge')
   await screenshot('comparison')
   await p.reload()
   assert.equal(await p.locator('#images img').count(),2)
   await p.selectOption('#detail select','J001')
   assert.equal(await p.locator('#images img').count(),2)
   await p.locator('.tags button').first().click()
   await p.waitForFunction(()=>!document.querySelector('dialog').open)
   await screenshot('libraryL01')
   await p.locator('#next').click()
   assert.match(await p.locator('#page').innerText(),/^2 /)
   await p.locator('.tile').first().click()
   await p.keyboard.press('ArrowLeft')
   await p.keyboard.press('Escape')
   await p.waitForFunction(()=>!document.querySelector('dialog').open)
   await p.waitForTimeout(140)
   assert.match(await p.locator('#page').innerText(),/^1 /)
   await p.selectOption('#order','pixels')
   await p.selectOption('#shelf',{index:1})
   await p.click('#reset')
   const places=await p.evaluate(()=>guide.locations.map(p=>[p.id,p.references.length]))
   for(const [id,count] of places){
    await p.selectOption('#locations',id)
    assert.match(await p.innerText('#total'),new RegExp('of '+count+' '),id)
   }
   for(const [w,h] of [[1920,1080],[1090,640],[768,1024],[390,844],[320,568]]){
    await p.setViewportSize({width:w,height:h})
    await check()
    await p.goto(base+'?id=XC05&with=game')
    await check()
    assert.equal(await p.locator('#images img').count(),2)
    if(w===390)await screenshot('atlas-compact')
    await p.keyboard.press('Escape')
    await p.waitForFunction(()=>!document.querySelector('dialog').open)
    await check()
   }
   // Check real file decoding in bounded batches. Some supplied PNGs use
   // WebP data. Browser decode is a stronger check than the extension.
   if(process.argv.includes('--decode')){
    const failed=await p.evaluate(async()=>{
     const bad=[]
     const all=[...studyLibrary,...studyComparisons]
     for(let i=0;i<all.length;i+=6)await Promise.all(all.slice(i,i+6).map(async r=>{
      const img=new Image()
      img.src='../../'+r.path.split('/').map(encodeURIComponent).join('/')
      try{await img.decode();if(!img.naturalWidth)throw Error('Empty image')}catch{bad.push(r.id)}
     }))
     return bad
    })
    assert.deepEqual(failed,[])
   }
   console.log(n+' references, '+places.length+' location filters, five viewport sizes and the comparison viewer passed.')
  }
  const pub=await b.newPage()
  pub.on('pageerror',e=>errors.push(e.message))
  await pub.route('**/references/**',r=>r.abort())
  await pub.goto(base)
  assert.equal(await pub.locator('.tile').count(),30)
  await pub.selectOption('#locations','L22')
  await pub.click('.tile')
  assert.match(await pub.locator('#detail h2').innerText(),/Basin/)
  assert.deepEqual(errors,[])
  console.log('Public fallback shows 30 WebGL views.')
 }finally{await b.close()}
})()
