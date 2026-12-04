const menuBtn=document.getElementById('menuBtn');
const nav=document.getElementById('nav');
menuBtn.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const searchbar=document.getElementById('searchbar');
document.getElementById('searchBtn').addEventListener('click',()=>searchbar.classList.toggle('open'));
function filterProducts(category){document.querySelectorAll('.product').forEach(card=>{card.style.display=category==='All'||card.dataset.category===category?'':'none'});document.querySelectorAll('.filter').forEach(btn=>btn.classList.toggle('active',btn.dataset.filter===category))}
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>filterProducts(btn.dataset.filter)));
document.querySelectorAll('.category').forEach(card=>card.addEventListener('click',()=>filterProducts(card.dataset.category)));
const search=()=>{const q=document.getElementById('searchInput').value.trim().toLowerCase();let found=0;document.querySelectorAll('.product').forEach(card=>{const match=card.dataset.name.toLowerCase().includes(q);card.style.display=(!q||match)?'':'none';if(!q||match)found++});document.getElementById('products').scrollIntoView({behavior:'smooth'});showToast(q?(found?`${found} matching product(s) found`:'No matching products found'):'Showing all laptops')};
document.getElementById('doSearch').addEventListener('click',search);
document.getElementById('searchInput').addEventListener('keydown',e=>{if(e.key==='Enter')search()});
let cartCount=0;const cartNames=[];
document.querySelectorAll('.add').forEach(btn=>btn.addEventListener('click',()=>{cartCount++;cartNames.push(btn.dataset.name);document.getElementById('cartCount').textContent=cartCount;document.getElementById('cartItems').textContent=cartNames.join(' • ');showToast(`${btn.dataset.name} added to demo cart`)}));
let toastTimer;function showToast(message){const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400)}
