// Замените номер ниже на свой номер WhatsApp в международном формате: код страны + номер, только цифры.
const WHATSAPP_NUMBER = "77000000000";

const products = [
  {id:1,name:"Активная колонка",category:"speakers",desc:"Мощный звук для мероприятий и выступлений",price:85000,image:"assets/portable-speaker.jpg"},
  {id:2,name:"Пассивная колонка",category:"speakers",desc:"Для сцены, зала и звуковых систем",price:65000,image:"assets/pro-speakers.jpg"},
  {id:3,name:"Микшерный пульт",category:"mixers",desc:"Удобное управление несколькими каналами",price:72000,image:"assets/mixer.jpg"},
  {id:4,name:"Беспроводной микрофон",category:"microphones",desc:"Свобода движения и чистый вокал",price:38000,image:"assets/microphone.jpg"},
  {id:5,name:"Студийный микрофон",category:"microphones",desc:"Для записи голоса и инструментов",price:55000,image:"assets/microphone.jpg"},
  {id:6,name:"Усилитель мощности",category:"amps",desc:"Надёжное усиление звука для акустики",price:95000,image:"assets/amplifier.jpg"},
  {id:7,name:"Синтезатор",category:"instruments",desc:"Для творчества, сцены и обучения",price:110000,image:"assets/keyboard.jpg"},
  {id:8,name:"Акустическая гитара",category:"instruments",desc:"Для занятий и живых выступлений",price:45000,image:"assets/guitar.jpg"},
  {id:9,name:"DJ-контроллер",category:"mixers",desc:"Для диджеинга и музыкальных сетов",price:125000,image:"assets/dj-mixer.jpg"}
];
let cart = [];
let activeCategory = "all";
const money = n => new Intl.NumberFormat("ru-RU").format(n) + " ₸";

function renderProducts(){
  const term = document.getElementById("search").value.toLowerCase().trim();
  const list = products.filter(p => (activeCategory==="all" || p.category===activeCategory) && p.name.toLowerCase().includes(term));
  document.getElementById("product-grid").innerHTML = list.length ? list.map(p => `
    <article class="product">
      <div class="product-art"><img src="${p.image}" alt="${p.name}" loading="lazy"></div><h3>${p.name}</h3>
      <div class="desc">${p.desc}</div>
      <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" onclick="addToCart(${p.id})">+ В корзину</button></div>
    </article>`).join("") : '<p class="empty">Ничего не найдено. Попробуйте другой запрос.</p>';
}
function addToCart(id){const p=products.find(x=>x.id===id);const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({...p,qty:1});renderCart();}
function removeFromCart(id){cart=cart.filter(x=>x.id!==id);renderCart();}
function renderCart(){
  const count=cart.reduce((s,p)=>s+p.qty,0),total=cart.reduce((s,p)=>s+p.price*p.qty,0);
  document.getElementById("cart-count").textContent=count;
  document.getElementById("cart-total").textContent=money(total);
  document.getElementById("cart-items").innerHTML=cart.length?cart.map(p=>`<div class="cart-row"><span>${p.name} × ${p.qty}</span><strong>${money(p.price*p.qty)}</strong><button onclick="removeFromCart(${p.id})">Удалить</button></div>`).join(""):'<p class="empty">Корзина пока пуста.</p>';
}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
document.getElementById("search").addEventListener("input",renderProducts);
document.getElementById("order-btn").addEventListener("click",()=>{
  if(!cart.length){alert("Сначала добавьте товары в корзину.");return;}
  const lines=cart.map(p=>`${p.name} × ${p.qty} — ${money(p.price*p.qty)}`).join("\n");
  const total=cart.reduce((s,p)=>s+p.price*p.qty,0);
  const message=`Здравствуйте! Хочу оформить заказ в bek Sound:\n${lines}\nИтого: ${money(total)}`;
  if(WHATSAPP_NUMBER==="77000000000"){alert("Перед заказом укажите свой номер WhatsApp в файле script.js (WHATSAPP_NUMBER).");return;}
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank");
});
document.getElementById("menu-btn").addEventListener("click",()=>document.querySelector(".nav").classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav").classList.remove("open")));
renderProducts();renderCart();
