
const fs=require('fs')
const read=file=>fs.readFileSync('dist/'+file,'utf8')
const photos={}
function image(key){
 return photos[key]??='data:image/webp;base64,'+fs.readFileSync('dist/images/'+key+'-840.webp').toString('base64')
}
function embed(s){
 return s.replace(/ (srcset|sizes)="[^"]*"/g,'').replace(/src="images\/([\d-]+)-840.webp"/g,(_,key)=>`src="${image(key)}"`)
}
const menu=read('menu.html').match(/<main [^]*?<\/main>/)[0].replace('<main ','<main hidden ')
let html=read('index.html')
 .replace(/<link href="https:\/\/fonts[^>]+>/g,'')
 .replace('<link rel="stylesheet" href="site.css"><script defer="" src="app.js"></script>',()=>`<style>${read('site.css')}\n:root{color-scheme:light}body.catalog header{position:sticky;background:#f8f5ec}</style>`)
 .replace('</main>',()=>'</main>'+menu)
 .replaceAll('href="menu.html','href="#menu')
html=embed(html)
const routing=()=>{
 function route(){
 const menu=location.hash.split('?')[0]==='#menu'
 document.body.classList.toggle('catalog',menu)
 $('main').hidden=menu
 $('#menu').hidden=!menu
 if(dialog.open)dialog.close()
 if(menu){
 const cat=new URLSearchParams(location.hash.split('?')[1]).get('category')
 $('[data-filter="all"]').click()
 if(cat)all('[data-filter]').find(e=>e.dataset.filter===cat)?.click()
 window.scrollTo({top:0,behavior:'instant'})
 }else if(['#about','#contact','#home'].includes(location.hash)){
 $(location.hash).scrollIntoView({behavior:'instant'})
 }else window.scrollTo({top:0,behavior:'instant'})
 highlight()
 }
 addEventListener('hashchange',route)
 document.addEventListener('click',e=>{
 const link=e.target.closest('a')
 if(link&&link.hash===location.hash&&link.hash.startsWith('#menu'))route()
 })
 route()
}
const app=read('app.js')
 .replace('images/${i.image}-360.webp','${photos[i.image]}')
 .replace("'images/01-1-360.webp'","photos['01-1']")
 .replace('href="menu.html"','href="#menu"')
 .replace("const anchor=all","const anchor=document.body.classList.contains('catalog')?'menu':all")
 .replace(/if\(sections.length\)load[^\n]+/,'if(sections.length)reveal(null)')
const assets=Object.fromEntries(require('./menu.json').map(i=>[i.image,'data:image/webp;base64,'+fs.readFileSync('dist/images/'+i.image+'-360.webp').toString('base64')]))
const js=`const photos=${JSON.stringify(assets)};photos['01-1']=document.querySelector('#home img').src;\n${app}\n;(${routing.toString()})()`
fs.writeFileSync('HealthyChef.html',html.replace('</body>',()=>`<script>${js}</script></body>`))

