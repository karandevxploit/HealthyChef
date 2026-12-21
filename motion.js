
if(!reduced){
 let delay=0
 try{
 if($('#home')&&(!location.hash||location.hash==='#home')&&(!sessionStorage.hcSeen||performance.getEntriesByType('navigation')[0]?.type==='reload')){
 sessionStorage.hcSeen=1
 document.body.insertAdjacentHTML('beforeend',`<div id="intro">${$('header a span').outerHTML}<b>Healthy Chef</b><p>Health. Taste. Nutrition.</p></div>`)
 delay=1000
 setTimeout(()=>$('#intro')?.remove(),1250)
 }
 }catch{}
 const enter=(s,from,ms)=>all(s).forEach((e,i)=>e.animate([from,{opacity:1,transform:'none'}],{duration:780,delay:delay+ms+i*105,fill:'backwards',easing:'cubic-bezier(.19,1,.32,1)'}))
 enter('header',{opacity:0},0)
 enter('#home b',{transform:'translateY(115%) rotate(3deg)',opacity:0},80)
 enter('#home .gap-7>div:first-child>span',{opacity:0,transform:'translateY(14px)'},100)
 enter('#menu h1,#category-filters',{opacity:0,transform:'translateY(24px)'},60)
 enter('#home p,#home a',{opacity:0,transform:'translateY(16px)'},280)
 enter('[data-parallax-layer=bowl]',{opacity:0,transform:'translate(54px,32px) scale(.94) rotate(-7deg)'},160)
 enter('[data-parallax-layer]:not([data-parallax-layer=bowl])',{opacity:0,transform:'translateY(40px) scale(.72) rotate(12deg)'},530)
 const layers=all('[data-parallax-layer]')
 if(layers.length&&matchMedia('(hover:hover) and (pointer:fine)').matches){
 layers.forEach((el,i)=>el.animate([{translate:'0 0',rotate:'0deg'},{translate:`0 ${i%2?7:-6}px`,rotate:i?'2deg':'0deg'}],{delay:delay+980,duration:4400+i*800,direction:'alternate',iterations:Infinity,easing:'ease-in-out'}))
 $('#home').onpointermove=e=>layers.forEach((el,i)=>{el.style.transition='transform .65s ease-out';el.style.transform=`translate(${(e.clientX/innerWidth-.5)*(10+i*5)}px,${(e.clientY/innerHeight-.5)*12}px)`})
 }
 const sections=all('section:not(#home)')
 const stage=$('[data-parallax-stage]')
 const about=$('#about img')
 let pending=false
 function depth(){
   pending=false
   if(!stage||!stage.offsetWidth)return
   const rect=stage.getBoundingClientRect()
   if(rect.bottom>-100&&rect.top<innerHeight){
     const progress=Math.min(1,scrollY/Math.max(500,innerHeight))
     const distance=stage.offsetWidth<420?32:64
     stage.style.translate='0 '+(progress*distance)+'px'
     layers.forEach((el,i)=>el.style.scale=1+progress*(i ? .045 : -.05))
     stage.style.rotate=(progress*3)+'deg'
   }
   if(about){
     const box=about.parentElement.getBoundingClientRect()
     if(box.bottom>0&&box.top<innerHeight){
       about.style.scale='1.12'
       about.style.translate='0 '+(10*((innerHeight-box.top)/(innerHeight+box.height)-.5))+'%'
     }
   }
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(depth)}}
 if(stage){
   addEventListener('scroll',schedule,{passive:true})
   addEventListener('resize',schedule)
   addEventListener('hashchange',schedule)
   schedule()
 }
 function reveal(g){
 if(g)g.registerPlugin(window.ScrollTrigger)
 const io=new IntersectionObserver(entries=>{
 let index=0
 for(const {target,isIntersecting} of entries){
 if(!isIntersecting)continue
 io.unobserve(target)
 const wait=Math.min(index++,5)*75
 const photo=target.matches('.h-96,.h-44,.h-72')
 const from=photo?{opacity:.2,clipPath:'inset(0 0 95% 0 round 12px)'}:
 {opacity:0,transform:target.closest('.grid-cols-5')?'translateY(32px) scale(.85)':'translateY(38px)'}
 const opts={duration:850,delay:wait,easing:'cubic-bezier(.2,.75,.25,1)',fill:'backwards'}
 target.animate([from,photo?{opacity:1,clipPath:'inset(0 0 0 0 round 12px)'}:{opacity:1,transform:'none'}],opts)
 if(target.matches('article')){
 const img=target.querySelector('img')
 img?.animate([{scale:1.09,clipPath:'inset(0 65% 0 0)'},{scale:1,clipPath:'inset(0 0 0 0)'}],{...opts,duration:970})
 }
 }
 },{rootMargin:'0px 0px -5% 0px'})
 for(const s of sections){
 const group=s.querySelectorAll('h2:not(:has(span)),h2 span,article,.grid-cols-5 a,#about p,#contact a')
 s.querySelectorAll('.h-96,.h-44,[aria-label="Restaurant Highlights"]>div>div').forEach(el=>io.observe(el))
 if(!g){s.querySelectorAll('article,h2:not(:has(span)),h2 span,.grid-cols-5 a,#about p,#contact p,#contact a,#contact .h-80').forEach(el=>io.observe(el));continue}
 const scrollTrigger={trigger:s,start:'top 90%',once:true}
 g.from(group,{opacity:0,y:25,duration:.72,stagger:.055,ease:'power3.out',scrollTrigger,clearProps:'opacity,transform'})
 const imgs=s.querySelectorAll('article img,.grid-cols-5 img')
 if(imgs.length)g.from(imgs,{clipPath:'inset(0 100% 0 0)',scale:.97,stagger:.07,duration:.85,scrollTrigger:{...scrollTrigger},clearProps:'clipPath,transform'})
 }
 }
 function load(name){
 return new Promise((resolve,reject)=>{
 const script=document.createElement('script')
 script.src=window.localMotion?name+'.min.js':'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/'+name+'.min.js'
 script.onload=resolve;script.onerror=reject;document.head.append(script)
 })
 }
 if(sections.length)load('gsap').then(()=>load('ScrollTrigger')).then(()=>reveal(window.gsap),()=>reveal(null))
}

