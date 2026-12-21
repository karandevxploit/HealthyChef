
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

