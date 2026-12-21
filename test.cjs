
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs')
const server=require('http').createServer((req,res)=>{
 const f=new URL(req.url,'http://localhost').pathname.slice(1)
 if(!/^[\w./-]+$/.test(f)||!fs.existsSync('dist/'+f)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',f.endsWith('.css')?'text/css':f.endsWith('.js')?'text/javascript':f.endsWith('.webp')?'image/webp':'text/html')
 fs.createReadStream('dist/'+f).pipe(res)
})
server.listen(0,'127.0.0.1',async()=>{
 let browser
 try{
 browser=await chromium.launch({channel:'chrome',headless:true})
 const root='http://127.0.0.1:'+server.address().port+'/'
 for(const width of [1440,390]){
 const p=await browser.newPage({viewport:{width,height:844},reducedMotion:width===390?'reduce':'no-preference'})
 p.setDefaultTimeout(3800)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>r.request().url().startsWith(root)?r.continue():r.abort())
 await p.addInitScript(()=>{window.open=()=>({location:{replace:url=>window.msg=url}})})
 const click=s=>p.locator(s).first().click(),fill=(k,v)=>p.fill(`[name="${k}"]`,v)
 async function layout(){
 await p.waitForLoadState("load");await p.waitForTimeout(300);const info=await p.evaluate(()=>[document.documentElement.scrollWidth,[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+2).slice(0,6).map(e=>e.className),document.querySelector('header').offsetHeight])
 console.log(width,info,errors)
 assert.equal(info[0],width)
 }
 await p.goto(root+'index.html')
 await p.waitForTimeout(1300)
 await layout()
 if(width<800)await click('#toggle')
 await click('nav a[href="#about"]')
 assert(p.url().endsWith('#about'))
 await click('[data-add]')
 await click('#bag')
 await click('[data-change="0"]')
 assert.equal(await p.locator('#checkout').count(),0)
 await p.keyboard.press('Escape')
 await click('a[href*="category=Breakfast"]')
 await layout()
 assert.equal(await p.locator('.menu-item:visible').count(),1)
 await click('[data-filter=all]')
 await click('[data-filter=veg]')
 assert.equal(await p.locator('.menu-item:visible').count(),6)
 await click('[data-filter="Power Bowls"]')
 assert.equal(await p.locator('.menu-item:visible').count(),3)
 await click('[data-filter=all]')
 await p.fill('#menu-search','grilled chicken breast meal')
 assert.equal(await p.locator('.menu-item:visible').count(),1)
 await click('.qty-inc');await click('.add-btn')
 await p.reload()
 assert.equal(await p.textContent('#count'),'2')
 await click('#bag');await click('[data-change="1"]');await click('[data-change="-1"]')
 await click('#checkout')
 await click('.action:visible')
 assert.equal(await p.locator('[aria-invalid=true]').count(),7)
 for(const [k,v] of Object.entries({name:'Test Person',phone:'9876543210',house:'12',area:'Sample',street:'Road',city:'Delhi',pin:'110058',notes:'Less salt & spice'}))await fill(k,v)
 await click('.action:visible')
 const msg=await p.evaluate(()=>window.msg)
 assert(msg.startsWith('https://wa.me/919911666326?text='))
 const body=new URL(msg).searchParams.get('text')
 for(const t of ['Total Amount: ₹901','Less salt & spice','PIN Code: 110058','Quantity: 2','Pending','HC-'])assert(body.includes(t),t)
 await click('input[value="Self Pickup"]')
 await click('.action:visible')
 assert(!decodeURIComponent(await p.evaluate(()=>window.msg)).includes('DELIVERY ADDRESS'))
 assert(!(await p.evaluate(()=>JSON.stringify(localStorage))).includes('9876543210'))
 await click('#back');await click('#clear');await click('#close')
 assert.deepEqual(errors,[])
 console.log('Passed',width)
 await p.close()
 }
 }catch(e){console.error(e);process.exitCode=1}finally{await browser?.close();server.close()}
})



