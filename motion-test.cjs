
const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const width of [390,1440]){
 const p=await b.newPage({viewport:{width,height:844},offline:true,reducedMotion:'no-preference'})
 p.setDefaultTimeout(3500)
 p.on('pageerror',console.log)
 await p.goto(require('url').pathToFileURL('HealthyChef.html').href)
 await p.reload()
 await p.waitForSelector('#home')
 await p.waitForTimeout(370)
 const snap=async n=>{
 const data=await p.screenshot()
 await require('sharp')(data).resize(width===390?220:460).toFile(process.env.TEMP+'/chef'+width+n+'.png')
 }
 await snap(1)
 await p.waitForTimeout(1800)
 await snap(2)
 const position=()=>p.locator('[data-parallax-stage]').evaluate(e=>e.style.transform)
 const start=await position()
 await p.mouse.wheel(0,290)
 await p.waitForTimeout(300)
 assert.notEqual(start,await position())
 await p.locator('section article').first().evaluate(e=>scrollTo({top:scrollY+e.getBoundingClientRect().top-innerHeight*.8,behavior:'instant'}))
 await p.waitForTimeout(180)
 await snap(3)
 await p.reload(); await p.waitForSelector('#home'); assert.equal(await p.locator('#replay,.motion-tools').count(),0)
 assert(await p.locator('#home b').first().evaluate(e=>e.getAnimations().length))
 console.log(width,'PASS')
 await p.close()
 }
 }finally{await b.close()}
})()



