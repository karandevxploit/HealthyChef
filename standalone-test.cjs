
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const width of [390,1440]){
 const p=await b.newPage({viewport:{width,height:844},offline:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(3500)
 await p.goto(require('url').pathToFileURL('HealthyChef.html').href)
 await p.waitForTimeout(1300)
 console.log(width,errors)
 assert(await p.evaluate(()=>getComputedStyle(document.body).backgroundColor==='rgb(248, 245, 236)'&&document.documentElement.scrollWidth===innerWidth))
 assert(await p.evaluate(async()=>{await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}));return true}))
 await p.locator('[href*="category=Breakfast"]').click()
 await p.waitForSelector('#menu:visible')
 assert.equal(await p.locator('.menu-item:visible').count(),1)
 await p.click('.menu-item:visible .add-btn')
 await p.click('#bag')
 await p.locator('#basket img').evaluate(i=>i.decode())
 await p.click('#checkout')
 await p.click('input[value="Self Pickup"]')
 await p.click('#close')
 if(width<900)await p.click('#toggle')
 await p.click('nav a[href="#about"]')
 await p.waitForSelector('#about:visible')
 assert.deepEqual(errors,[])
 console.log('PASS',width)
 await p.close()
 }
 }finally{await b.close()}
})()

