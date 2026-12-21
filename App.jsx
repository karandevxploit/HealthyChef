const {useState,useLayoutEffect,useEffect,useRef}=React
const $=s=>document.querySelector(s)
const single=!!window.chefPhotos
const photo=id=>single?window.chefPhotos[id]:'images/'+id+'-840.webp'
const menuLink=(query='')=>(single?'#menu':'menu.html')+query
const key='hc.bag.v1'
function readCart(){
 try{
 const data=JSON.parse(localStorage.getItem(key))
 return Object.fromEntries(items.filter(i=>i.available&&Number.isSafeInteger(data?.[i.id])&&data[i.id]>0).map(i=>[i.id,data[i.id]]))
 }catch{return {}}
}
function AddButton({id,add,qty=1,reset}){
 const [added,setAdded]=useState(false)
 useEffect(()=>{if(added){const t=setTimeout(()=>setAdded(false),900);return()=>clearTimeout(t)}},[added])
 const available=items.find(i=>i.id===id)?.available
 return <button disabled={!available} data-add={id} className="add-btn rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-veg-indicator px-4 py-2.5" onClick={()=>{add(id,qty);setAdded(true);reset?.()}}>{available?(added?'Added':'Add to Bag'):'Unavailable'}</button>
}
function Dish({item:i,add}){
 const [qty,setQty]=useState(1)
 return <article className="menu-item bg-pure-white rounded-md overflow-hidden border border-outline-variant/40 flex flex-col" data-diet={i.vegetarian?'veg':'non-veg'}>
 <img src={photo(i.image)} alt={i.name} className="w-full h-56 object-cover" loading="lazy"/>
 <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
 <div><div className="flex justify-between gap-2"><h2 className="font-title text-title-lg text-primary"><span aria-label={i.vegetarian?'Vegetarian':'Non vegetarian'} style={{color:i.vegetarian?'#287642':'#a83227'}}>● </span>{i.name}</h2><b>₹{i.price}</b></div><p className="text-body-sm text-on-surface-variant mt-2">{i.description}</p></div>
 <div className="pt-4 border-t border-outline-variant/40 flex items-center justify-between gap-3"><div className="inline-flex items-center border border-outline-variant rounded-full px-2 py-1 gap-3">
 <button className="qty-dec w-6 h-6" onClick={()=>setQty(Math.max(1,qty-1))}>−</button>{qty}<button className="qty-inc w-6 h-6" onClick={()=>setQty(qty+1)}>+</button></div>
 <AddButton id={i.id} qty={qty} add={add} reset={()=>setQty(1)}/></div></div></article>
}
function Field({name}){
 return <label>{fields[name]}<input name={name} inputMode={['phone','pin'].includes(name)?'numeric':'text'} maxLength={name==='pin'?6:100}/><small/></label>
}
function Bag({cart,setCart,close}){
 const ref=useRef()
 const [checkout,setCheckout]=useState(false),[pickup,setPickup]=useState(false)
 const rows=items.filter(i=>cart[i.id]).map(i=>({...i,qty:cart[i.id],sum:i.price*cart[i.id]}))
 const subtotal=rows.reduce((n,i)=>n+i.sum,0),delivery=pickup?0:settings.delivery,tax=Math.round(subtotal*settings.tax),total=subtotal+delivery+tax
 const bill=<div className="bill">Subtotal <b>₹{subtotal}</b>Delivery Charges <b>₹{delivery}</b>Taxes ({settings.tax*100}%) <b>₹{tax}</b><strong>Total Amount</strong><strong>₹{total}</strong></div>
 useLayoutEffect(()=>{ref.current.showModal()},[])
 useLayoutEffect(()=>{ref.current.scrollTop=0;$('#ready').textContent=''},[checkout])
 function change(i,n){const next={...cart};if(n>0)next[i.id]=n;else delete next[i.id];setCart(next)}
 return <dialog ref={ref} aria-labelledby="heading" onCancel={close} onClick={e=>{
 const b=ref.current.getBoundingClientRect()
 if(e.target===ref.current&&(e.clientX<b.left||e.clientY<b.top||e.clientX>b.right||e.clientY>b.bottom))close()
 }}>
 <button id="close" aria-label="Close" onClick={close}>×</button><h2 id="heading">{checkout?'Complete Your Order':'Your Shopping Bag'}</h2>
 <div id="basket" hidden={checkout}>{rows.length?<>{rows.map(i=><article key={i.id}><img alt={i.name} width="76" height="76" src={photo(i.image)}/><div><b>{i.name}</b><p>₹{i.price} each</p><button data-change="-1" onClick={()=>change(i,i.qty-1)}>−</button> {i.qty} <button data-change="1" onClick={()=>change(i,i.qty+1)}>+</button></div><div><button data-change="0" onClick={()=>change(i,0)}>Remove</button><br/>₹{i.sum}</div></article>)}
 <button id="clear" onClick={()=>setCart({})}>Clear bag</button>{bill}<button className="action" id="checkout" onClick={()=>setCheckout(true)}>Proceed to Checkout</button><button id="continue" onClick={close}>Continue Shopping</button></>:<><p>Your bag is empty</p><a className="action" href={menuLink()} onClick={close}>Explore Our Menu</a></>}</div>
 <form hidden={!checkout} noValidate onSubmit={e=>submitOrder(e,{rows,subtotal,tax,delivery,total})} onInput={e=>{$('#ready').textContent='';if(e.target.nextElementSibling?.matches('small'))e.target.nextElementSibling.textContent=''}}>
 <p>Order Type</p><div className="types">{['Home Delivery','Self Pickup'].map((k,n)=><label key={k}><input type="radio" name="kind" value={k} checked={pickup===!!n} onChange={()=>setPickup(!!n)}/> {k}</label>)}</div>
 <div className="fields"><Field name="name"/><Field name="phone"/></div>
 <fieldset className="fields" hidden={pickup} disabled={pickup}>{Object.keys(fields).slice(2).map(k=><Field key={k} name={k}/>)}</fieldset>
 <label>Special Instructions (optional)<textarea name="notes" maxLength="350"/></label>
 <h3>Order Summary</h3><div id="summary">{rows.map(i=><p key={i.id}>{i.qty} × {i.name} · ₹{i.sum}</p>)}{bill}</div>
 <p>Payment pending. Healthy Chef will share payment instructions on WhatsApp after confirmation.</p>
 <button className="action">Place Order on WhatsApp</button><p id="ready" role="status"/>
 <button type="button" id="back" onClick={()=>setCheckout(false)}>Edit bag</button><p>Your details will be shared with Healthy Chef (+91 9911666326) when you send the message.</p></form></dialog>
}
function App(){
 const [motion,setMotion]=useState(()=>{
 try{const saved=localStorage.getItem('hc.motion');if(saved)return saved==='on'}catch{}
 return !!window.chefMotionDemo||!matchMedia('(prefers-reduced-motion: reduce)').matches
 })
 function toggleMotion(){
 try{localStorage.setItem('hc.motion',motion?'off':'on')}catch{}
 setMotion(!motion)
 }
 const [cart,setCart]=useState(readCart),[bag,setBag]=useState(false),[open,setOpen]=useState(false),[hash,setHash]=useState(location.hash)
 const [notice,notify]=useState(null),[replay,setReplay]=useState(0)
 const menu=single?hash.startsWith('#menu'):location.pathname.endsWith('/menu.html')
 const count=Object.values(cart).reduce((x,y)=>x+y,0)
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(cart))}catch{}},[cart])
 useEffect(()=>{if(notice){const t=setTimeout(()=>notify(null),2100);return()=>clearTimeout(t)}},[notice])
 useEffect(()=>{
 function route(){setHash(location.hash);setOpen(false);setBag(false)}
 function escape(e){if(e.key==='Escape')setOpen(false)}
 addEventListener('hashchange',route);addEventListener('keydown',escape)
 return()=>{removeEventListener('hashchange',route);removeEventListener('keydown',escape)}
 },[])
 useLayoutEffect(()=>{
 document.body.classList.toggle('catalog',menu)
 if(!single&&menu)document.querySelectorAll('header a,footer a').forEach(a=>{if(a.hash)a.href='index.html'+a.hash})
 if(!menu&&['#about','#contact','#home'].includes(hash))$(hash)?.scrollIntoView({behavior:'smooth'})
 else scrollTo({top:0,behavior:'instant'})
 },[hash,menu])
 useLayoutEffect(()=>animatePage(menu,motion),[menu,replay,motion])
 function add(id,n){setCart(c=>({...c,[id]:(c[id]||0)+n}));notify({text:items.find(i=>i.id===id).name+' added to your bag.'})}
 return <><Header count={count} show={()=>{setOpen(false);setBag(true)}} open={open} setOpen={setOpen}/>
 {menu?<Menu key={hash} add={add}/>:<Homepage add={add}/>}
 <Footer/>
 {!menu&&<div className="motion-tools">
 <button aria-pressed={motion} onClick={toggleMotion}>{motion?'Ⅱ Pause':'▶ Play motion'}</button>
 {motion&&<button id="replay" aria-label="Replay animation" onClick={()=>{scrollTo({top:0,behavior:'instant'});setReplay(n=>n+1)}}>↻ Replay</button>}
 </div>}
 {bag&&<Bag cart={cart} setCart={setCart} close={()=>setBag(false)}/>}
 {notice&&<aside role="status" id="toast">{notice.text}</aside>}</>
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>)

