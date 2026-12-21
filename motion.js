
if(!reduced){
 let delay=0
 try{
 if($('#home')&&!location.hash&&!sessionStorage.hcSeen){
 sessionStorage.hcSeen=1
 document.body.insertAdjacentHTML('beforeend',`<div id="intro">${$('header a span').outerHTML}<b>Healthy Chef</b><p>Health. Taste. Nutrition.</p></div>`)
 delay=1000
 setTimeout(()=>$('#intro')?.remove(),1250)
 }
 }catch{}
 const enter=(s,from,ms)=>all(s).forEach((e,i)=>e.animate([from,{opacity:1,transform:'none'}],{duration:780,delay:delay+ms+i*105,fill:'backwards',easing:'cubic-bezier(.19,1,.32,1)'}))
 enter('header',{opacity:0},0)
 enter('#home b',{transform:'translateY(110%)'},80)
 enter('#home p,#home a',{opacity:0,transform:'translateY(16px)'},280)
 enter('[data-parallax-layer]',{opacity:0,transform:'translateX(36px) scale(.94)'},170)
 const layers=all('[data-parallax-layer]')
 if(layers.length&&matchMedia('(hover:hover) and (pointer:fine)').matches){
 layers.forEach((el,i)=>el.animate([{translate:'0 0',rotate:'0deg'},{translate:`0 ${i%2?7:-6}px`,rotate:i?'2deg':'0deg'}],{delay:delay+980,duration:4400+i*800,direction:'alternate',iterations:Infinity,easing:'ease-in-out'}))
 $('#home').onpointermove=e=>layers.forEach((el,i)=>{el.style.transition='transform .65s ease-out';el.style.transform=`translate(${(e.clientX/innerWidth-.5)*(10+i*5)}px,${(e.clientY/innerHeight-.5)*12}px)`})
 }
 const sections=all('section:not(#home)')
 function reveal(g){
 if(g)g.registerPlugin(window.ScrollTrigger)
 const io=!g&&new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 io.unobserve(target)
 target.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:680,easing:'ease-out'})
 }))
 for(const s of sections){
 const group=s.querySelectorAll('h2:not(:has(span)),h2 span,article>div,article>p,.grid-cols-5 a,.grid-cols-12>div:not(:has(article)),#contact a')
 if(!g){group.forEach(el=>io.observe(el));continue}
 const scrollTrigger={trigger:s,start:'top 90%',once:true}
 g.from(group,{opacity:0,y:25,duration:.72,stagger:.055,ease:'power3.out',scrollTrigger,clearProps:'opacity,transform'})
 const imgs=s.querySelectorAll('article img,.grid-cols-5 img')
 if(imgs.length)g.from(imgs,{clipPath:'inset(0 100% 0 0)',scale:.97,stagger:.07,duration:.85,scrollTrigger:{...scrollTrigger},clearProps:'clipPath,transform'})
 }
 if(g&&$('#about img'))g.fromTo('#about img',{scale:1.08,yPercent:-3},{yPercent:3,ease:'none',scrollTrigger:{trigger:'#about',scrub:true}})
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

