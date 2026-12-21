const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
await Promise.all([390,1440].map(async width=>{
const p=await b.newPage({viewport:{width,height:844},offline:true,...(width===390?{reducedMotion:'reduce'}:{})})
p.setDefaultTimeout(4000)
p.on('pageerror',console.error)
await p.addInitScript(()=>localStorage.setItem('hc.motion','off'))
await p.goto(require('url').pathToFileURL('HealthyChef-Motion.html').href)
for(const refresh of [false,true]){
 if(refresh)await p.reload()
 await p.waitForSelector('#home')
 assert.equal(await p.locator('.motion-tools,#replay').count(),0)
 assert(await p.locator('#home b').first().evaluate(e=>e.getAnimations().length>0))
}
const bowl=p.locator('[data-parallax-layer=bowl]')
await bowl.waitFor()
await p.waitForTimeout(2600)
const pos=()=>bowl.evaluate(e=>getComputedStyle(e).translate)
const y=await pos()
await p.waitForTimeout(850)
console.log(width,y,await pos())
assert.notEqual(y,await pos())
await p.mouse.wheel(0,260)
await p.waitForTimeout(300)
assert(await p.locator('[data-parallax-stage]').evaluate(e=>!e.style.transform.includes(', 0px, 0px)')))
console.log(width,'PASS')
}))
}finally{await b.close()}
})()
