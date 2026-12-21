const settings={delivery:0,tax:.05,phone:'919911666326'}
const fields={name:'Full Name',phone:'Mobile Number',house:'House or Flat Number',street:'Street Address',area:'Area or Locality',city:'City',pin:'PIN Code',landmark:'Landmark (optional)'}
function submitOrder(e,t){
 const form=e.currentTarget,pickup=()=>form.elements.kind.value==="Self Pickup"
 e.preventDefault()
 
 if(!t.rows.length)return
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
