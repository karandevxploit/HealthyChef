
function animatePage(menu,enabled){
 document.documentElement.dataset.motion=enabled?'on':'off'
 const all=s=>[...document.querySelectorAll(s)]
 const animations=new Set(),tracks=[]
 function play(el,frames,options){
 const a=el.animate(frames,options)
 animations.add(a)
 a.onfinish=()=>animations.delete(a)
 return a
 }
 function intro(selector,from,delay,step=115,duration=1000){
 all(selector).forEach((el,i)=>play(el,[from,{opacity:1,transform:'none',clipPath:'inset(0)'}],{delay:delay+step*i,duration,easing:'cubic-bezier(.2,.76,.24,1)',fill:'backwards'}))
 }
 const stage=$('[data-parallax-stage]')
 const layers=all('[data-parallax-layer]')
 const fine=matchMedia('(hover:hover) and (pointer:fine)').matches
 if(enabled){
 intro('header',{transform:'translateY(-90%)',opacity:0},0)
 intro('#home h1 b',{transform:'translateY(120%) rotate(5deg)',opacity:0},230,220,1120)
 intro('#home .gap-7>div:first-child>span',{transform:'translateX(-42px)',opacity:0},90)
 intro('#home p,#home a,#menu h1,#category-filters',{opacity:0,transform:'translateY(35px)'},590)
 intro('[data-parallax-layer=bowl]',{opacity:0,transform:'translate(38%,14%) scale(.56) rotate(-32deg)'},120,0,1550)
 intro('[data-parallax-layer]:not([data-parallax-layer=bowl])',{opacity:0,transform:'translateY(95px) scale(.25) rotate(-24deg)'},740,175,1200)

 function track(selector,from,to){
 all(selector).forEach((el,i)=>{
 const frame=play(el,[typeof from==='function'?from(i):from,to],{duration:1000,fill:'both'})
 frame.pause()
 tracks.push({el,frame})
 })
 }
 track('section:not(#home) h2,.grid-cols-5 a,[aria-label="Restaurant Highlights"]>div>div',i=>({opacity:.08,transform:`translateY(${45+i%3*12}px) scale(.91)`}),{opacity:1,transform:'none'})
 track('section article',i=>({opacity:.12,transform:`translate(${i%2?6:-6}%,65px) rotate(${i%2?2:-2}deg) scale(.94)`}),{opacity:1,transform:'none'})
 track('section article img,.h-96 img,.h-44 img',{clipPath:'inset(0 0 65% 0 round 20px)',scale:1.15},{clipPath:'inset(0 0 0 0 round 0px)',scale:1})
 track('#about p,#contact p,#contact a,#contact .h-80',{opacity:0,transform:'translateY(55px)'},{opacity:1,transform:'none'})
 }
 const header=$('header'),links=all('header nav a'),about=$('#about img')
 const anchors=all('section[id]')
 const clamp=n=>Math.min(1,Math.max(0,n))
 let raf=0,mouse=0
 function update(){
 raf=0
 const h=innerHeight
 const active=menu?'menu':anchors.filter(el=>el.getBoundingClientRect().top<210).at(-1)?.id||'home'
 const states=tracks.map(({el})=>clamp((h-el.getBoundingClientRect().top)/(h*.35)))
 const y=about?.parentElement.getBoundingClientRect()
 header.classList.toggle('solid',scrollY>20)
 links.forEach(a=>a.classList.toggle('active',active==='menu'?a.textContent.trim()==='Menu':a.hash==='#'+active))
 if(!enabled)return
 tracks.forEach(({frame},i)=>{const time=Math.round(1000*states[i]);if(frame.currentTime!==time)frame.currentTime=time})
 if(stage){
 const t=clamp(scrollY/(h*.85))
 stage.style.transform=`translate3d(${mouse*12}px,${t*95}px,0) rotate(${t*12}deg) scale(${1-.12*t})`
 layers.forEach((el,i)=>{el.style.transform=i?`translate(${(i%2?1:-1)*(t*52+mouse*16)}px,${-t*(60+25*i)}px)`:`rotate(${-t*34}deg)`})
 }
 if(y&&y.bottom>0&&y.top<h)about.style.transform=`scale(1.18) translateY(${14*((h-y.top)/(h+y.height)-.5)}%)`
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(update)}
 function pointer(e){mouse=e.clientX/innerWidth-.5;schedule()}
 if(fine&&enabled)stage?.addEventListener('pointermove',pointer)
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 update()
 return ()=>{
 cancelAnimationFrame(raf)
 animations.forEach(a=>a.cancel())
 ;[stage,about,...layers].forEach(el=>el?.style.removeProperty('transform'))
 stage?.removeEventListener('pointermove',pointer)
 removeEventListener('scroll',schedule);removeEventListener('resize',schedule)
 }
}

