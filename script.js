const products = [
  {id:1,name:"Classic Truffle Box",description:"Silky smooth chocolate truffles with a cocoa finish.",price:349,emoji:"🍫",tag:"Bestseller",color:"#ead8c4"},
  {id:2,name:"Caramel Crunch",description:"Golden caramel notes with a satisfying little crunch.",price:299,emoji:"🍬",tag:"Customer love",color:"#f0dfc2"},
  {id:3,name:"Hazelnut Dream",description:"Roasted hazelnut goodness wrapped in creamy chocolate.",price:399,emoji:"🌰",tag:"Rich & nutty",color:"#dfc5aa"},
  {id:4,name:"Berry Bliss Bites",description:"A fruity twist for those who love a playful treat.",price:329,emoji:"🍓",tag:"A little fruity",color:"#efd3cf"},
  {id:5,name:"Dark Cocoa Squares",description:"Deep cocoa flavour for the true chocolate enthusiast.",price:279,emoji:"🟫",tag:"Dark & lovely",color:"#d6c1b0"},
  {id:6,name:"Choco Almond Bark",description:"Crunchy almonds meet generous layers of chocolate.",price:359,emoji:"🥜",tag:"Crunchy pick",color:"#e7d8bd"},
  {id:7,name:"Mini Gift Collection",description:"A thoughtful little box for someone extra special.",price:549,emoji:"🎁",tag:"Perfect gift",color:"#e8d0c1"},
  {id:8,name:"White Choco Clouds",description:"Creamy, mellow and wonderfully melt-in-your-mouth.",price:319,emoji:"☁️",tag:"Sweet treat",color:"#eee6d8"}
];

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const drawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("cartOverlay");
const toast = document.getElementById("toast");
let cart = JSON.parse(localStorage.getItem("chocoBlissCart") || "[]");

function money(value){ return "₹" + value.toLocaleString("en-IN"); }
function renderProducts(){
  productGrid.innerHTML = products.map(p => `
    <article class="product-card">
      <div class="product-visual" style="--visual:${p.color}">
        <span class="product-tag">${p.tag}</span><span class="product-emoji" aria-hidden="true">${p.emoji}</span>
      </div>
      <div class="product-info"><h3>${p.name}</h3><p>${p.description}</p>
        <div class="product-bottom"><span class="price">${money(p.price)}</span>
          <button class="add-button" data-add="${p.id}">+ Add to cart</button></div>
      </div>
    </article>`).join("");
}
function saveCart(){ localStorage.setItem("chocoBlissCart", JSON.stringify(cart)); renderCart(); }
function addToCart(id){
  const item = cart.find(x => x.id === id);
  if(item) item.qty++; else cart.push({id,qty:1});
  saveCart(); showToast("Added to your cart. Sweet choice!");
}
function changeQty(id,delta){
  const item = cart.find(x => x.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) cart = cart.filter(x => x.id !== id);
  saveCart();
}
function renderCart(){
  const count = cart.reduce((sum,item)=>sum+item.qty,0);
  const total = cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);
  cartCount.textContent = count;
  cartTotal.textContent = money(total);
  if(!cart.length){ cartItems.innerHTML = '<p class="empty-cart">Your cart is waiting for something sweet. 🍫</p>'; return; }
  cartItems.innerHTML = cart.map(item=>{
    const p = products.find(x=>x.id===item.id);
    return `<div class="cart-item"><div class="cart-item-emoji">${p.emoji}</div>
      <div><h3>${p.name}</h3><small>${money(p.price)} each</small>
        <div class="quantity"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div>
      </div><span class="cart-item-price">${money(p.price*item.qty)}</span></div>`;
  }).join("");
}
function openCart(){ drawer.classList.add("open");overlay.classList.add("open");drawer.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"; }
function closeCart(){ drawer.classList.remove("open");overlay.classList.remove("open");drawer.setAttribute("aria-hidden","true");document.body.style.overflow=""; }
function showToast(message){ toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2200); }

productGrid.addEventListener("click",e=>{const btn=e.target.closest("[data-add]");if(btn)addToCart(Number(btn.dataset.add));});
cartItems.addEventListener("click",e=>{const btn=e.target.closest("[data-qty]");if(btn)changeQty(Number(btn.dataset.qty),Number(btn.dataset.delta));});
document.getElementById("cartButton").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
document.getElementById("checkoutButton").addEventListener("click",()=>{
  if(!cart.length){showToast("Your cart is empty.");return;}
  const lines=cart.map(item=>{const p=products.find(x=>x.id===item.id);return `${p.name} x ${item.qty} - ${money(p.price*item.qty)}`;});
  const total=cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);
  const body=encodeURIComponent(`Hello Choco Bliss,\n\nI'd like to place an order:\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\n\nPlease contact me to confirm delivery and payment.`);
  window.location.href=`mailto:hello@chocobliss.example?subject=${encodeURIComponent("Choco Bliss order enquiry")}&body=${body}`;
});
document.getElementById("contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("customerName").value.trim();
  const email=document.getElementById("customerEmail").value.trim();
  const message=document.getElementById("customerMessage").value.trim();
  const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href=`mailto:hello@chocobliss.example?subject=${encodeURIComponent("Message from Choco Bliss website")}&body=${body}`;
});
const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{const opened=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(opened));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
