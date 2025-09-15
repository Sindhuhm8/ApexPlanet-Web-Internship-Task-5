const products = [
  { id: 1, name: "Smartphone", category: "electronics", price: 15000, oldPrice: 18000, rating: 4.5, img: "https://images.unsplash.com/photo-1719945421298-f03d3d80c3e1?w=600&auto=format&fit=crop&q=60" },
  { id: 2, name: "Laptop", category: "electronics", price: 55000, oldPrice: 62000, rating: 4.8, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&auto=format&fit=crop&q=80" },
  { id: 3, name: "Headphones", category: "electronics", price: 2500, oldPrice: 3200, rating: 4.2, img: "https://images.unsplash.com/photo-1577174881658-0f30ed549adc?w=600&auto=format&fit=crop&q=60" },
  { id: 4, name: "T-Shirt", category: "fashion", price: 700, oldPrice: 1000, rating: 4.0, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&auto=format&fit=crop&q=80" },
  { id: 5, name: "Sneakers", category: "fashion", price: 2500, oldPrice: 3500, rating: 4.6, img: [
    "https://images.unsplash.com/photo-1528701800489-20be9c1b2b48?w=600&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1606813902914-160681391111?w=600&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?w=600&auto=format&fit=crop&q=60"
  ]},
  { id: 6, name: "Backpack", category: "fashion", price: 1800, oldPrice: 2400, rating: 4.3, img: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&auto=format&fit=crop&q=60" },
  { id: 7, name: "Programming Book", category: "books", price: 900, oldPrice: 1200, rating: 4.7, img: "https://images.unsplash.com/photo-1580121441575-41bcb5c6b47c?w=600&auto=format&fit=crop&q=60" },
  { id: 8, name: "Novel", category: "books", price: 500, oldPrice: 800, rating: 4.1, img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&auto=format&fit=crop&q=80" },
  { id: 9, name: "Notebook", category: "books", price: 250, oldPrice: 400, rating: 3.9, img: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&auto=format&fit=crop&q=60" }
];

let cart = [];

function addToCart(id) { cart.push(products.find(p=>p.id===id)); updateCart(); }
function removeFromCart(i){ cart.splice(i,1); updateCart(); }

function updateCart(){
  document.getElementById("cart-count").innerText=cart.length;
  const cartItems=document.getElementById("cart-items"); const cartTotal=document.getElementById("cart-total");
  cartItems.innerHTML=""; let total=0;
  cart.forEach((item,i)=>{ total+=item.price;
    cartItems.innerHTML+=`${item.name} - ₹${item.price} <button class="remove-btn" onclick="removeFromCart(${i})">Remove</button><br>`;
  });
  cartTotal.textContent=`Total: ₹${total}`;
}

function toggleCartModal(){ const modal=document.getElementById("cart-modal"); modal.style.display=modal.style.display==="block"?"none":"block"; }
document.getElementById("cart-btn").addEventListener("click",toggleCartModal);
document.getElementById("close-cart").addEventListener("click",()=>document.getElementById("cart-modal").style.display="none");

function displayProducts(list){
  const productList=document.getElementById("product-list"); productList.innerHTML="";
  list.forEach(p=>{
    let stars="⭐".repeat(Math.floor(p.rating)); if(p.rating%1!==0) stars+="✨";
    const discount=Math.round(((p.oldPrice-p.price)/p.oldPrice)*100);
    let imgTag=Array.isArray(p.img)?`<img src="${p.img[0]}" loading="lazy" alt="${p.name}" id="sneakers-img">`:`<img src="${p.img}" loading="lazy" alt="${p.name}">`;
    productList.innerHTML+=`
      <div class="card">
        ${imgTag}
        <h3>${p.name}</h3>
        <p><span class="price">₹${p.price}</span> <span class="old-price">₹${p.oldPrice}</span> <span class="discount">-${discount}%</span></p>
        <p class="rating">${stars} (${p.rating})</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>`;
    if(p.id===5&&Array.isArray(p.img)){ let i=0; setInterval(()=>{ i=(i+1)%p.img.length; const s=document.getElementById("sneakers-img"); if(s) s.src=p.img[i]; },3000);}
  });
}

function filterCategory(c){ displayProducts(c==="all"?products:products.filter(p=>p.category===c)); }
function sortProducts(o){ let s=[...products]; if(o==="low-high")s.sort((a,b)=>a.price-b.price); else if(o==="high-low")s.sort((a,b)=>b.price-a.price); displayProducts(s); }
function toggleDarkMode(){ document.body.classList.toggle("dark-mode"); }
document.getElementById("dark-mode-btn").addEventListener("click",toggleDarkMode);

const hero=document.querySelector('.hero'), heroImages=[
  "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&auto=format&fit=crop&q=60",
  "https://plus.unsplash.com/premium_photo-1682435561654-20d84cef00eb?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=600&auto=format&fit=crop&q=60"
]; let heroIndex=0;
function changeHeroBackground(){ hero.style.backgroundImage=`url('${heroImages[heroIndex]}')`; heroIndex=(heroIndex+1)%heroImages.length; }
changeHeroBackground(); setInterval(changeHeroBackground,5000);

function checkout(){ localStorage.setItem("checkoutCart",JSON.stringify(cart)); window.location.href="checkout.html"; }
// ================= TOAST NOTIFICATION =================
function showToast(message) {
  let toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = message;
  document.body.appendChild(toast);

  // Trigger show
  setTimeout(() => toast.classList.add("show"), 100);

  // Remove after 3 sec
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}

displayProducts(products);
