const items=[{"id":"grilled-chicken-breast-meal","name":"Grilled Chicken Breast Meal","category":"High Protein Meals","description":"Herb-marinated chicken breast grilled to perfection with roasted seasonal vegetables and quinoa.","price":429,"image":"01-5","vegetarian":false,"protein":null,"calories":null,"available":true},{"id":"lean-chicken-quinoa-bowl","name":"Lean Chicken Quinoa Bowl","category":"Power Bowls","description":"Tender lean chicken over tri-color quinoa, cucumber ribbons, cherry tomatoes, and citrus dressing.","price":399,"image":"01-6","vegetarian":false,"protein":null,"calories":null,"available":true},{"id":"avocado-paneer-nourish-bowl","name":"Avocado Paneer Nourish Bowl","category":"Power Bowls","description":"Char-grilled paneer, creamy avocado fan, roasted sweet potato, and fresh baby greens.","price":459,"image":"01-13","vegetarian":true,"protein":null,"calories":null,"available":true},{"id":"grilled-cottage-cheese-meal","name":"Grilled Cottage Cheese Meal","category":"High Protein Meals","description":"Seared cottage cheese steaks with herb chimichurri and sauteed bell peppers.","price":439,"image":"01-14","vegetarian":true,"protein":null,"calories":null,"available":true},{"id":"jumbo-meal","name":"Jumbo Meal","category":"High Protein Meals","description":"Double grilled chicken breast, sweet potato mash, steamed broccoli, and fresh greens.","price":569,"image":"01-15","vegetarian":false,"protein":null,"calories":null,"available":true},{"id":"avocado-toast","name":"Avocado Toast","category":"Breakfast","description":"Artisanal sourdough topped with smashed avocado, poached egg, and toasted sesame seeds.","price":379,"image":"01-16","vegetarian":false,"protein":null,"calories":null,"available":true},{"id":"hummus-harvest-bowl","name":"Hummus Harvest Bowl","category":"Power Bowls","description":"Creamy whipped hummus, roasted chickpeas, charred zucchini, and warm pita.","price":399,"image":"01-17","vegetarian":true,"protein":null,"calories":null,"available":true},{"id":"garden-crunch-organic-salad","name":"Garden Crunch Organic Salad","category":"Salads","description":"Crisp arugula, toasted walnuts, pomegranate, and house citrus vinaigrette.","price":329,"image":"02-8","vegetarian":true,"protein":null,"calories":null,"available":true},{"id":"green-vitality-smoothie","name":"Green Vitality Smoothie","category":"Beverages","description":"Baby spinach, avocado, green apple, fresh mint, and chia seeds blended cold.","price":249,"image":"02-9","vegetarian":true,"protein":null,"calories":null,"available":true},{"id":"mediterranean-power-bowl","name":"Mediterranean Power Bowl","category":"Power Bowls","description":"Herb falafel, feta, cucumber, kalamata olives, quinoa, and lemon tahini drizzle.","price":399,"image":"01-18","vegetarian":true,"protein":null,"calories":null,"available":true}];
window.localMotion=false;
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const settings={delivery:0,tax:.05,phone:'919911666326'}
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const key='hc.bag.v1'
let cart={},timer
try{
 const data=JSON.parse(localStorage.getItem(key))
 for(const i of items)if(i.available&&Number.isSafeInteger(data?.[i.id])&&data[i.id]>0)cart[i.id]=data[i.id]
}catch{}
const fields={name:'Full Name',phone:'Mobile Number',house:'House or Flat Number',street:'Street Address',area:'Area or Locality',city:'City',pin:'PIN Code',landmark:'Landmark (optional)'}
const field=k=>`<label>${fields[k]}<input name="${k}" maxlength="${k==='pin'?6:100}" ${['phone','pin'].includes(k)?'inputmode="numeric"':''}><small></small></label>`
document.body.insertAdjacentHTML('beforeend',`<aside role="status" id="toast"></aside>
<dialog aria-labelledby="heading"><button id="close" aria-label="Close">×</button><h2 id="heading"></h2>
<div id="basket"></div><form hidden novalidate><p>Order Type</p>
<div class="types"><label><input type="radio" name="kind" value="Home Delivery" checked> Home Delivery</label><label><input type="radio" name="kind" value="Self Pickup"> Self Pickup</label></div>
<div class="fields">${field('name')+field('phone')}</div>
<fieldset class="fields">${Object.keys(fields).slice(2).map(field).join('')}</fieldset>
<label>Special Instructions (optional)<textarea name="notes" maxlength="350"></textarea></label>
<h3>Order Summary</h3><div id="summary"></div>
<p>Payment pending. Healthy Chef will share payment instructions on WhatsApp after confirmation.</p>
<button class="action">Place Order on WhatsApp</button><p id="ready" role="status"></p>
<button type="button" id="back">Edit bag</button><p>Your details will be shared with Healthy Chef (+91 9911666326) when you send the message.</p></form></dialog>`)
const dialog=$('dialog'),form=$('form'),basket=$('#basket'),pickup=()=>form.elements.kind.value==='Self Pickup'
function totals(self=false){
 const rows=items.filter(i=>cart[i.id]).map(i=>({...i,qty:cart[i.id],sum:i.price*cart[i.id]}))
 const subtotal=rows.reduce((n,i)=>n+i.sum,0),delivery=self?0:settings.delivery,tax=Math.round(subtotal*settings.tax)
 const total=subtotal+delivery+tax
 return {rows,subtotal,delivery,tax,total,html:`<div class="bill">Subtotal <b>₹${subtotal}</b>Delivery Charges <b>₹${delivery}</b>Taxes (${settings.tax*100}%) <b>₹${tax}</b><strong>Total Amount</strong><strong>₹${total}</strong></div>`}
}
function sync(){
 $('#count').textContent=Object.values(cart).reduce((a,b)=>a+b,0)
 try{localStorage.setItem(key,JSON.stringify(cart))}catch{}
}
sync()
function showBag(){
 const t=totals()
 form.hidden=true
 basket.hidden=false
 $('#heading').textContent='Your Shopping Bag'
 basket.innerHTML=t.rows.length?t.rows.map(i=>`<article data-id="${i.id}"><img alt="${i.name}" width="76" height="76" src="images/${i.image}-360.webp"><div><b>${i.name}</b><p>₹${i.price} each</p><button data-change="-1" aria-label="Decrease">−</button> ${i.qty} <button data-change="1" aria-label="Increase">+</button></div><div><button data-change="0">Remove</button><br>₹${i.sum}</div></article>`).join('')+'<button id="clear">Clear bag</button>'+t.html+'<button class="action" id="checkout">Proceed to Checkout</button><button id="continue">Continue Shopping</button>':'<p>Your bag is empty</p><a class="action" href="menu.html">Explore Our Menu</a>'
 if(!dialog.open)dialog.showModal()
}
$('#bag').onclick=showBag
$('#back').onclick=showBag
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{
 if(e.target!==dialog)return
 const b=dialog.getBoundingClientRect()
 if(e.clientX<b.left||e.clientY<b.top||e.clientX>b.right||e.clientY>b.bottom)dialog.close()
}
function checkout(){
 const t=totals(pickup())
 if(!t.rows.length)return showBag()
 $('#heading').textContent='Complete Your Order'
 basket.hidden=true
 form.hidden=false
 $('fieldset').hidden=pickup()
 $('fieldset').disabled=pickup()
 $('#summary').innerHTML=t.rows.map(i=>`<p>${i.qty} × ${i.name} · ₹${i.sum}</p>`).join('')+t.html
 $('#ready').textContent=''
}
form.onchange=e=>{if(e.target.name==='kind')checkout()}
form.oninput=e=>{
 $('#ready').textContent=''
 if(e.target.nextElementSibling?.matches('small'))e.target.nextElementSibling.textContent=''
}
basket.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.id==='continue')return dialog.close()
 if(b.id==='checkout'){checkout();dialog.scrollTop=0;return}
 if(b.id==='clear')cart={}
 else{
 const id=b.closest('article').dataset.id
 if(!+b.dataset.change||(cart[id]+=+b.dataset.change)<=0)delete cart[id]
 }
 sync();showBag()
}
form.onsubmit=e=>{
 e.preventDefault()
 const t=totals(pickup())
 if(!t.rows.length)return showBag()
 const v=Object.fromEntries([...new FormData(form)].map(([k,x])=>[k,x.trim()]))
 v.phone=v.phone.replace(/[\s()-]/g,'').replace(/^(?:\+?91|0)(?=\d{10}$)/,'')
 let first
 for(const k of Object.keys(fields)){
 if(!(k in v))continue
 const input=form.elements[k]
 let error=!v[k]&&k!=='landmark'?'Required':''
 if(k==='phone'&&!/^[6-9]\d{9}$/.test(v.phone))error='Enter a valid Indian mobile number'
 if(k==='pin'&&!/^[1-9]\d{5}$/.test(v.pin))error='Enter a six-digit PIN code'
 input.nextElementSibling.textContent=error
 input.setAttribute('aria-invalid',!!error)
 if(error)first??=input
 }
 if(first)return first.focus()
 const id=Date.now().toString(36)+'-'+crypto.getRandomValues(new Uint32Array(1))[0].toString(36)
 const msg=`🍽️ NEW ORDER — HEALTHY CHEF

Order ID: HC-${id.toUpperCase()}

CUSTOMER DETAILS

Name: ${v.name}
Phone: ${v.phone}
Order Type: ${v.kind}

ORDER ITEMS

${t.rows.map((i,n)=>`${n+1}. ${i.name}
Quantity: ${i.qty}
Unit Price: ₹${i.price}
Total: ₹${i.sum}`).join('\n\n')}

ORDER SUMMARY

Subtotal: ₹${t.subtotal}
Delivery Charges: ₹${t.delivery}
Taxes: ₹${t.tax}
Total Amount: ₹${t.total}
${pickup()?'':`
DELIVERY ADDRESS

House/Flat: ${v.house}
Street: ${v.street}
Area: ${v.area}
City: ${v.city}
PIN Code: ${v.pin}
Landmark: ${v.landmark||'—'}
`}
SPECIAL INSTRUCTIONS

${v.notes||'—'}

PAYMENT STATUS

Pending — awaiting restaurant confirmation and payment instructions.

Please confirm my order and share payment details.`
 const url='https://wa.me/'+settings.phone+'?text='+encodeURIComponent(msg)
 const tab=window.open('about:blank','_blank')
 if(tab){tab.opener=null;tab.location.replace(url)}
 $('#ready').textContent=tab?'Your order is ready. Please press Send in WhatsApp to submit it to Healthy Chef.':'Pop-up blocked. '
 if(!tab){const a=document.createElement('a');a.href=url;a.textContent='Open WhatsApp';$('#ready').append(a)}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||dialog.open)return
 const id=b.dataset.add,val=b.closest('article')?.querySelector('.qty-val')
 if(b.matches('.qty-inc,.qty-dec'))val.textContent=Math.max(1,+val.textContent+(b.matches('.qty-inc')?1:-1))
 if(!id)return
 cart[id]=(cart[id]||0)+Number(val?.textContent||1)
 if(val)val.textContent=1
 sync()
 if(!reduced)$('#bag').animate({scale:[1,1.14,1]},{duration:350})
 b.textContent='Added'
 setTimeout(()=>b.textContent='Add to Bag',950)
 $('#toast').textContent=items.find(i=>i.id===id).name+' added to your bag.'
 clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2300)
})
if($('#menu-search')){
 const chips=all('[data-filter]'),cards=all('.menu-item')
 let category=new URLSearchParams(location.search).get('category')||'',diet=''
 if(!chips.some(c=>c.dataset.filter===category))category=''
 function filter(){
 const term=$('#menu-search').value.trim().toLowerCase()
 for(const c of chips)c.setAttribute('aria-pressed',[diet,category,!diet&&!category?'all':''].includes(c.dataset.filter))
 let n=0
 for(const card of cards){
 const d=card.dataset
 card.hidden=!!((category&&d.category!==category)||(diet&&d.diet!==diet)||!card.textContent.toLowerCase().includes(term))
 if(!card.hidden&&!reduced)card.animate({opacity:[0,1],translate:['0 8px','0 0']},{duration:270,delay:n++*24,fill:'backwards'})
 }
 $('#emptyResults').hidden=cards.some(c=>!c.hidden)
 }
 chips.forEach(c=>c.onclick=()=>{
 const f=c.dataset.filter
 if(f==='all'){diet=category='';$('#menu-search').value=''}
 else if(['veg','non-veg'].includes(f))diet=diet===f?'':f
 else category=category===f?'':f
 filter()
 })
 $('#menu-search').oninput=filter;filter()
}
const nav=$('nav'),toggle=$('#toggle')
function expand(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open)}
toggle.onclick=()=>expand(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(e.target!==toggle)expand(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)})
function highlight(){
 $('header').classList.toggle('solid',scrollY>15)
 const anchor=all('section[id]').filter(e=>e.getBoundingClientRect().top<200).at(-1)?.id
 all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(anchor||($('#home')?'home':'menu'))))
}
addEventListener('scroll',highlight,{passive:true});highlight()
document.addEventListener('error',e=>{
 const im=e.target
 if(im.tagName==='IMG'&&!im.dataset.failed){im.dataset.failed=1;im.removeAttribute('srcset');im.src='images/01-1-360.webp'}
},true)

;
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

