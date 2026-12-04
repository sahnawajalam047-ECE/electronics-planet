(function(){
 const keys={users:'ep_users',session:'ep_session',cart:'ep_cart',wishlist:'ep_wishlist',orders:'ep_orders'};
 const read=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}};
 const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
 const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(n)||0);
 const getCart=()=>read(keys.cart,[]),getWishlist=()=>read(keys.wishlist,[]);
 function addToCart(p){if(!p||!p.id||!p.name||!Number.isFinite(Number(p.price)))return false;let a=getCart(),x=a.find(i=>i.id===String(p.id));if(x)x.qty++;else a.push({...p,id:String(p.id),price:Number(p.price),qty:1});write(keys.cart,a);updateCounts();return true}
 function addToWishlist(p){if(!p||!p.id)return false;let a=getWishlist();if(!a.some(i=>i.id===String(p.id)))a.push({...p,id:String(p.id),price:Number(p.price)||0});write(keys.wishlist,a);return true}
 function updateCounts(){let el=document.getElementById('header-cart-count');if(el)el.textContent=getCart().reduce((s,p)=>s+p.qty,0)}
 function toast(msg){let el=document.querySelector('.toast');if(!el){el=document.createElement('div');el.className='toast';document.body.appendChild(el)}el.textContent=msg;el.classList.add('show');clearTimeout(window.__epToast);window.__epToast=setTimeout(()=>el.classList.remove('show'),2400)}
 function currentUser(){let email=localStorage.getItem(keys.session);return read(keys.users,[]).find(u=>u.email===email)||null}
 function initials(name){return (name||'EP').trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase()}
 window.EP={keys,read,write,money,getCart,getWishlist,addToCart,addToWishlist,updateCounts,toast,currentUser,initials};
 document.addEventListener('DOMContentLoaded',updateCounts);
})();
