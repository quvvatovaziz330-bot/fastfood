let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentSlide = 0;

// 1. Mahsulotlarni chiqarish
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    document.getElementById('totalCount').textContent = products.length;

    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-[2rem] p-4 border border-slate-100 hover:shadow-xl transition-all';
        card.innerHTML = `
            <img src="${p.img}" class="h-48 w-full object-cover rounded-[1.5rem] mb-4">
            <h4 class="font-bold text-lg">${p.name}</h4>
            <div class="flex justify-between items-center mt-4">
                <span class="font-black text-indigo-600">${p.price.toLocaleString()} so'm</span>
                <button onclick="addToCart(${p.id})" class="w-10 h-10 bg-slate-900 text-white rounded-xl hover:bg-indigo-600 transition-all">
                    <i class="fas fa-plus text-xs"></i>
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// 2. Karusel funksiyasi
function moveCarousel(dir) {
    const track = document.getElementById('carouselTrack');
    const slides = track.children.length;
    currentSlide = (currentSlide + dir + slides) % slides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
}
setInterval(() => moveCarousel(1), 5000);

// 3. Admin Login
function loginAdmin() { document.getElementById('loginModal').classList.remove('hidden'); }
function closeLoginModal() { document.getElementById('loginModal').classList.add('hidden'); }
function handleLogin() {
    const u = document.getElementById('loginUser').value;
    const p = document.getElementById('loginPass').value;
    if (u === "admin" && p === "7777") {
        localStorage.setItem('isAdmin', 'true');
        alert("Xush kelibsiz!");
        closeLoginModal();
    } else { alert("Xato!"); }
}

// 4. Savat funksiyalari
function addToCart(id) {
    const p = products.find(i => i.id === id);
    const exist = cart.find(i => i.id === id);
    exist ? exist.quantity++ : cart.push({...p, quantity: 1});
    updateCart();
    openCart();
}

function updateCart() {
    const list = document.getElementById('cartItemsList');
    list.innerHTML = '';
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'flex items-center gap-4 bg-slate-50 p-4 rounded-2xl';
        div.innerHTML = `
            <img src="${item.img}" class="w-12 h-12 rounded-lg object-cover">
            <div class="flex-1 font-bold text-sm">${item.name}</div>
            <div class="flex items-center gap-2">
                <button onclick="changeQty(${item.id}, -1)" class="w-6 h-6 bg-white rounded shadow">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQty(${item.id}, 1)" class="w-6 h-6 bg-white rounded shadow">+</button>
            </div>
        `;
        list.appendChild(div);
    });
    const total = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
    document.getElementById('totalPrice').textContent = total.toLocaleString() + ' so\'m';
    document.getElementById('cartCount').textContent = cart.reduce((s, i) => s + i.quantity, 0);
    localStorage.setItem('cart', JSON.stringify(cart));
}

function changeQty(id, d) {
    const i = cart.find(x => x.id === id);
    if(i) {
        i.quantity += d;
        if(i.quantity <= 0) cart = cart.filter(x => x.id !== id);
        updateCart();
    }
}

function openCart() {
    document.getElementById('cartSidebar').classList.remove('invisible');
    document.getElementById('cartOverlay').style.opacity = '1';
    document.getElementById('cartContent').style.transform = 'translateX(0)';
}
function closeCart() {
    document.getElementById('cartOverlay').style.opacity = '0';
    document.getElementById('cartContent').style.transform = 'translateX(100%)';
    setTimeout(() => document.getElementById('cartSidebar').classList.add('invisible'), 300);
}

document.getElementById('cartToggle').onclick = openCart;
document.getElementById('checkoutBtn').onclick = () => {
    window.open(`https://wa.me/998930048811?text=${encodeURIComponent("Yangi buyurtma!")}`);
};

renderProducts();
updateCart();