const fs=require('fs'),page=require('./page.cjs'),items=require('./menu.json')
const read=f=>fs.readFileSync(f,'utf8'),write=(f,s)=>fs.writeFileSync('dist/'+f,s)
const home=page(1),menu=page(2),classes=new Set()
const theme=require('vm').runInNewContext(home.querySelector('#tailwind-config').textContent+';tailwind.config',{})
const origin=process.env.SITE_URL?.replace(/\/$/,'')
const info={'@context':'https://schema.org','@type':'Restaurant',name:'Healthy Chef',telephone:'+919911666326',address:{'@type':'PostalAddress',streetAddress:'C2B/65A, Block C2B, Janakpuri',addressLocality:'New Delhi',postalCode:'110058',addressCountry:'IN'}}
for(const d of [home,menu]){
 const isHome=d===home, q=s=>d.querySelector(s), all=s=>[...d.querySelectorAll(s)]
 all('script').forEach(e=>e.remove())
 d.body.classList.toggle('catalog',!isHome)
 if(isHome){
 d.title='Healthy Chef Janakpuri | Healthy Food & High Protein Meals'
 q('h1').innerHTML='<span><b>Eat Clean.</b></span><span><b>Live Strong.</b></span>'
 q('#about h2').innerHTML='<span>Healthy Doesn’t Have</span> <span>to Mean Boring.</span>'
 }else{
 const card=q('article')
 card.parentNode.append(card.cloneNode(true))
 card.parentNode.insertAdjacentHTML('afterend','<p id="emptyResults" hidden>No matching dishes. Try another filter or search.</p>')
 }
 const desc='Explore Healthy Chef in Janakpuri, New Delhi. Browse meals, bowls and salads and order for delivery or pickup on WhatsApp.'
 d.head.insertAdjacentHTML('beforeend',`<meta name="description" content="${desc}"><meta property="og:title" content="${d.title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">${origin?'<meta property="og:image" content="'+origin+'/images/01-1-840.webp">':''}<script type="application/ld+json">${JSON.stringify(info)}</script><link rel="stylesheet" href="site.css"><script defer src="app.js"></script>`)
 all('a').forEach(a=>{
 let href=a.getAttribute('href')
 if(href.includes('shopping-bag')){
 a.outerHTML='<button id="bag" aria-label="Open shopping bag" class="'+a.className+'"><svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7"><path d="M4 7h16l1 14H3zM8 10V6a4 4 0 0 1 8 0v4"/></svg><span id="count" class="absolute -top-1 -right-1 rounded-full bg-secondary text-primary text-label-sm px-1">0</span></button>'
 }else if(href.includes('homepage-desktop'))a.href='index.html'+(href.match(/#.*/)?.[0]||'#home')
 else if(href.startsWith('../'))a.href='menu.html'+(href.match(/\?.*/)?.[0]||'')
 else if(href.includes('maps.google'))a.href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent('Healthy Chef, C2B/65A, Block C2B, Janakpuri, New Delhi 110058')
 })
 q('nav').insertAdjacentHTML('afterend','<button id="toggle" aria-label="Navigation" aria-expanded="false">☰</button>')
 all('nav a').forEach(a=>a.classList.remove('border-b-2'))
 all(isHome?'article:has(button)':'article').forEach((card,i)=>{
 const item=items[isHome&&i===7?9:i]
 const button=card.querySelector('.add-btn')||card.querySelector('button')
 button.removeAttribute('onclick')
 button.dataset.add=item.id
 button.disabled=!item.available
 if(!item.available)button.textContent='Unavailable'
 card.dataset.name=item.name
 card.dataset.category=item.category
 card.dataset.diet=item.vegetarian?'veg':'non-veg'
 card.querySelector('h2,h3').textContent=item.name
 card.querySelector('p').textContent=item.description
 card.querySelector('img').alt=item.name
 card.querySelector('img').dataset.image=item.image
 card.querySelectorAll('span').forEach(e=>{
 if(/^₹/.test(e.textContent.trim()))e.textContent='₹'+item.price
 if(e.className.includes('veg-indicator'))e.className=e.className.replace(/(non-)?veg-indicator/,card.dataset.diet+'-indicator')
 })
 const stats=card.querySelector('.font-stat')
 stats.textContent=[item.protein&&item.protein+'g Protein',item.calories&&item.calories+' kcal'].filter(Boolean).join(' • ')||(isHome?(item.vegetarian?'Vegetarian':'Non-Vegetarian'):'')
 })
 all('img').forEach((e,i)=>{
 const key=e.dataset.image||'01-'+(e.src.match(/image_(\d+)/)?.[1]||0)
 e.src='images/'+key+'-840.webp'
 e.srcset='images/'+key+'-360.webp 360w, '+e.src+' 840w'
 e.sizes=e.closest('.grid-cols-5')||i>0&&i<4&&isHome?'160px':'(max-width: 700px) 94vw, 480px'
 e.width=e.height=840
 if(i>3)e.loading='lazy'
 if(!i)e.fetchPriority='high'
 })
 require('./icons.cjs')(d); all('[class]').forEach(e=>e.classList.forEach(c=>classes.add(c)))
 write(isHome?'index.html':'menu.html','<!DOCTYPE html>'+d.documentElement.outerHTML)
}
async function css(){
 const tw=require('tailwindcss')
 const src=read(require.resolve('tailwindcss/index.css')).replace(/@import [^;]+;/g,'')
 const compiler=await tw.compile(src+'\n@config "stitch";',{loadModule:async()=>({module:theme,base:process.cwd()})})
 write('site.css',compiler.build([...classes])+read('style.css'))
}
css()
write('app.js','const items='+JSON.stringify(items)+';\n'+'window.localMotion='+fs.existsSync('node_modules/gsap/dist/gsap.min.js')+';'+read('app.js')+';'+read('motion.js'))
for(const file of ['gsap','ScrollTrigger']){
 const path='node_modules/gsap/dist/'+file+'.min.js'
 if(fs.existsSync(path))fs.copyFileSync(path,'dist/'+file+'.min.js')
}
write('robots.txt','User-agent: *\nAllow: /\n'+(origin?'Sitemap: '+origin+'/sitemap.xml':''))
write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['index.html','menu.html'].map(p=>'<url><loc>'+(origin||'')+'/'+p+'</loc></url>').join('')+'</urlset>')




