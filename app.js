let savedProducts=new Set();try{savedProducts=new Set(JSON.parse(localStorage.getItem('wb_wishlist')||'[]'))}catch{}function decodeText(s){const e=document.createElement('textarea');e.innerHTML=s;return e.value}
// Product Database - Nutraceuticals
const products = [];

// State Management
let cart = []; try { cart = JSON.parse(localStorage.getItem('store_cart_v2')) || []; } catch {}

// DOM Elements
const productContainer = document.getElementById('product-container');
const cartCountBadge = document.getElementById('cart-badge');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalAmount = document.getElementById('cart-total-amount');
const filters = document.querySelectorAll('.filter-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    loadCatalogue();
});

// Setup Event Listeners
function setupEventListeners() {
    // Scroll navbar effect
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    });

    // Cart Sidebar toggle
    document.getElementById('open-cart').addEventListener('click', () => {
        cartSidebar.classList.add('active');
    });

    document.getElementById('close-cart').addEventListener('click', () => {
        cartSidebar.classList.remove('active');
    });

    // Filtering
    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            filters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.category);
        });
    });

    // Checkout Modal
    document.getElementById('go-to-checkout').addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        document.getElementById('checkout-modal').classList.add('active');
    });

    // Modals Close
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.modal-overlay')?.classList.remove('active');
            // Specific for cart close button in header
            if (btn.id === 'close-cart') cartSidebar.classList.remove('active');
        });
    });

    const form=document.getElementById('checkout-form'); const review=document.getElementById('enquiry-review'); const date=form.elements.date;const now=new Date();date.min=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
    form.addEventListener('input',()=>{review.hidden=true;review.replaceChildren()});
    form.addEventListener('submit',e=>{e.preventDefault();if(!cart.length)return alert('Your cart is empty');const f=Object.fromEntries(new FormData(form));if(!/^(?:\+?91)?[6-9]\d{9}$/.test(f.phone.replace(/[^\d+]/g,'')))return alert('Enter a valid Indian mobile number');if(f.date<date.min)return alert('Choose a current or future date');const ref='WB-'+crypto.randomUUID().slice(0,8).toUpperCase();const message=['Family Treasures Wellbeing enquiry','Reference: '+ref,'Name: '+f.customer,'Phone: '+f.phone,'For: '+f.purpose,'Fulfilment: '+f.fulfilment,'Area: '+f.area,'Needed by: '+f.date,'Items:',...cart.map(p=>p.quantity+' × '+decodeText(p.name)+' (ID '+p.id+')'),'Notes: '+f.notes,'Please confirm prices, availability and delivery.'].join('\n');const pre=document.createElement('pre');pre.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;margin:16px 0';pre.textContent=message;const link=document.createElement('a');link.className='checkout-btn';link.style.display='block';link.style.textAlign='center';link.href='https://wa.me/919633391222?text='+encodeURIComponent(message);link.target='_blank';link.rel='noopener noreferrer';link.textContent='Continue on WhatsApp';const note=document.createElement('p');note.textContent='Nothing is sent until you send the message in WhatsApp. Your basket is retained.';review.replaceChildren(pre,link,note);review.hidden=false;review.scrollIntoView({block:'nearest'});});
    document.getElementById('close-success').addEventListener('click', () => {
        document.getElementById('success-modal').classList.remove('active');
        cartSidebar.classList.remove('active');
    });

    // Shop Now scroll
    document.getElementById('explore-btn').addEventListener('click', () => {
        document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    });

    // Logo Home Link
    document.getElementById('home-link').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderProducts('all');
        filters.forEach(b => b.classList.remove('active'));
        document.querySelector('[data-category="all"]').classList.add('active');
    });

    // Payment Selection
    document.querySelectorAll('.payment-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.payment-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            const radio = card.querySelector('input');
            radio.checked = true;
        });
    });

    // Search Logic
    const searchBtn = document.querySelector('[aria-label="Search"]');
    const searchOverlay = document.getElementById('search-overlay');
    const closeSearch = document.getElementById('close-search');
    const searchInput = document.getElementById('search-input');

    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        searchInput.focus();
    });

    closeSearch.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
    });

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = products.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.description.toLowerCase().includes(query)
        );
        renderFilteredProducts(filtered);
    });

    // Login Modal Logic
    const accountBtn = document.getElementById('account-btn');
    const loginModal = document.getElementById('login-modal');
    const loginSection = document.getElementById('login-section');
    const signupSection = document.getElementById('signup-section');
    const showSignup = document.getElementById('show-signup');
    const showLogin = document.getElementById('show-login');

    accountBtn.addEventListener('click', () => {
        loginModal.classList.add('active');
    });

    showSignup.addEventListener('click', (e) => {
        e.preventDefault();
        loginSection.style.display = 'none';
        signupSection.style.display = 'block';
    });

    showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        signupSection.style.display = 'none';
        loginSection.style.display = 'block';
    });

    // Modal Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderTabContent(btn.dataset.tab);
        });
    });
}

function renderFilteredProducts(filteredList) {
    productContainer.innerHTML = '';
    if (filteredList.length === 0) {
        productContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 3rem;">No supplements found matching your search.</p>';
        return;
    }
    
    filteredList.forEach((product, index) => {
        createProductCard(product, index);
    });
}

// Current Product State for Modal
let currentProduct = null;

// Location Detection Logic
function detectLocation() {
    const btn = document.getElementById('detect-location');
    const input = document.getElementById('shipping-address');
    const icon = btn.querySelector('i');
    
    icon.className = 'fa-solid fa-spinner fa-spin';
    
    if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser");
        icon.className = 'fa-solid fa-location-crosshairs';
        return;
    }

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;
            input.value = `Lat: ${latitude.toFixed(4)}, Long: ${longitude.toFixed(4)} (Detecting Address...)`;
            
            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);
                const data = await res.json();
                if (data.display_name) {
                    input.value = data.display_name;
                }
            } catch (err) {
                console.error("Geocoding failed", err);
                input.value = `Lat: ${latitude.toFixed(4)}, Long: ${longitude.toFixed(4)} (Location detected)`;
            }
            icon.className = 'fa-solid fa-check';
            setTimeout(() => icon.className = 'fa-solid fa-location-crosshairs', 2000);
        },
        (error) => {
            alert("Unable to retrieve your location. Please check your permissions.");
            icon.className = 'fa-solid fa-location-crosshairs';
        }
    );
}
document.getElementById('detect-location')?.addEventListener('click', detectLocation);

// Currency Formatter
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price / 100); // Assuming stored price is in cents to look reasonable, or we can just divide if we want. Actually let's just format it directly.
    // wait, price 4999 in INR was fine, in USD maybe just $49.99
}

function formatPriceDisplay(price) {
    return '$' + (price / 100).toFixed(2);
}


// Render Products
function renderProducts(category) {
    productContainer.innerHTML = '';
    const filtered = category === 'saved' ? products.filter(p=>savedProducts.has(p.id)) : category === 'all' 
        ? products 
        : products.filter(p => p.category === category);

    filtered.forEach((product, index) => {
        createProductCard(product, index);
    });
}

function createProductCard(product, index) {
    const card = document.createElement('div');
    card.className = 'product-card new-entry';
    card.style.animationDelay = `${index * 0.1}s`;
    card.innerHTML = `
        <div class="product-img">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info">
            <div style="display: flex; align-items: center; gap: 0.5rem; color: #ffb800; font-size: 0.9rem; margin-bottom: 0.5rem;">
                <span style="color: var(--text-secondary); font-weight: 500;">No reviews</span>
            </div>
            <h3>${product.name}</h3>
            <p>${product.description.substring(0, 70)}...</p>
            <div class="product-footer">
                <span class="price">${formatPriceDisplay(product.price)}</span>
                <button class="add-btn" onclick="addToCart(${product.id}, event)">
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>
        </div>
    `;
    const save=document.createElement('button');save.type='button';save.className='filter-btn';save.textContent=savedProducts.has(product.id)?'♥ Saved':'♡ Save';save.onclick=e=>{e.stopPropagation();if(savedProducts.has(product.id))savedProducts.delete(product.id);else savedProducts.add(product.id);localStorage.setItem('wb_wishlist',JSON.stringify([...savedProducts]));save.textContent=savedProducts.has(product.id)?'♥ Saved':'♡ Save';if(document.querySelector('[data-category="saved"]').classList.contains('active'))renderProducts('saved')};card.querySelector('.product-info').append(save);card.onclick = () => {history.replaceState(null,'','#product-'+product.id);openProductModal(product.id)};
    productContainer.appendChild(card);
}

// Add to Cart
window.addToCart = (id, event) => {
    if (event) event.stopPropagation();
    
    const product = products.find(p => p.id === id);
    if (!product || product.stock <= 0) return alert('Out of stock');
    const cartItem = cart.find(item => item.id === id);
    if (cartItem && cartItem.quantity >= product.stock) return alert('Stock limit reached');

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateLocalStorage();
    updateCartUI();
    
    // Cart Pop Animation
    const cartBtn = document.getElementById('open-cart');
    cartBtn.style.transform = 'scale(1.2)';
    setTimeout(() => cartBtn.style.transform = 'scale(1)', 200);

    // Quick notification logic
    const btn = event?.currentTarget || document.querySelector(`.add-btn[onclick*="addToCart(${id}"]`);
    if(btn) {
        const icon = btn.querySelector('i');
        icon.className = 'fa-solid fa-check';
        setTimeout(() => icon.className = 'fa-solid fa-plus', 1000);
    }
};

// Update Cart
function updateCartUI() {
    cartCountBadge.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; color: var(--text-secondary); margin-top: 2rem;">Your cart is empty.</p>';
        cartTotalAmount.innerText = formatPriceDisplay(0);
        return;
    }

    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${formatPriceDisplay(item.price)} x ${item.quantity}</p>
                <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
                    <button onclick="changeQty(${item.id}, -1)" style="border:1px solid var(--border); padding:2px 8px; border-radius:5px; cursor:pointer; background:var(--bg-main)">-</button>
                    <button onclick="changeQty(${item.id}, 1)" style="border:1px solid var(--border); padding:2px 8px; border-radius:5px; cursor:pointer; background:var(--bg-main)">+</button>
                </div>
            </div>
            <button onclick="removeFromCart(${item.id})" style="background:none; border:none; cursor:pointer; color:var(--text-secondary)"><i class="fa-solid fa-trash"></i></button>
        `;
        cartItemsContainer.appendChild(div);
    });

    cartTotalAmount.innerText = formatPriceDisplay(total);
}

window.changeQty = (id, delta) => {
    const item = cart.find(i => i.id === id);
    if (item) {
        if(delta>0 && item.quantity >= (products.find(p=>p.id===id)?.stock||0)) return;
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    updateLocalStorage();
    updateCartUI();
};

window.removeFromCart = (id) => {
    cart = cart.filter(item => item.id !== id);
    updateLocalStorage();
    updateCartUI();
};

function updateLocalStorage() {
    localStorage.setItem('store_cart_v2', JSON.stringify(cart));
}

// Product Details Modal
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    currentProduct = product;
    const modal = document.getElementById('product-modal');
    const content = document.getElementById('modal-content');

    content.innerHTML = `
        <div class="detail-grid">
            <div class="detail-image"><img src="${product.image}" alt="${product.name}">${(product.extraImages||[]).map(x=>`<img loading="lazy" src="${x}" alt="Additional product image" style="max-width:100%;margin-top:8px">`).join("")}</div>
            <div class="detail-info">
                <span class="detail-category">${product.category}</span>
                <h2>${product.name}</h2>
                <p class="detail-review">No verified reviews yet</p>
                <p class="detail-description">${product.description}</p>
                <div class="detail-price">${formatPriceDisplay(product.price)}</div>
                <button class="checkout-btn detail-cart" ${product.stock>0?'':'disabled'} onclick="addToCart(${product.id}); document.getElementById('product-modal').classList.remove('active');">${product.stock>0?'Add to Cart':'Out of stock'}</button>
            </div>
        </div>
    `;

    // Default to Specs tab
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('[data-tab="specs"]').classList.add('active');
    renderTabContent('specs');

    modal.classList.add('active');
}

function renderTabContent(tab) {
    const container = document.getElementById('tab-content');
    if (!currentProduct) return;

    if (tab === 'specs') {
        if (!Object.keys(currentProduct.specs||{}).length) {container.textContent='Ingredient information is not available yet.';return;}
        let specsHtml = '<table style="width: 100%; border-collapse: collapse; margin-top: 1rem;">';
        for (const [key, value] of Object.entries(currentProduct.specs)) {
            specsHtml += `<tr style="border-bottom: 1px solid var(--border);"><td style="padding: 1rem 0; font-weight: 600; width: 30%; color: var(--text-secondary);">${key}</td><td style="padding: 1rem 0;">${value}</td></tr>`;
        }
        specsHtml += '</table>';
        container.innerHTML = specsHtml;
    } else if (tab === 'reviews') {
        let reviewsHtml = '<div style="margin-top: 1rem;">';
        currentProduct.reviews.forEach(r => {
            reviewsHtml += `
                <div style="margin-bottom: 2rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--border);">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <span style="font-weight: 700; color: var(--primary-dark);">${r.user}</span>
                        <div style="color: #ffb800;">
                            ${Array(r.rating).fill('<i class="fa-solid fa-star"></i>').join('')}
                        </div>
                    </div>
                    <p style="color: var(--text-secondary); line-height: 1.6;">${r.comment}</p>
                </div>
            `;
        });
        if(!currentProduct.reviews.length) reviewsHtml += '<p>No reviews yet.</p>';
        reviewsHtml += '</div>';
        container.innerHTML = reviewsHtml || '<p style="margin-top: 1rem; color: var(--text-secondary);">No reviews yet.</p>';
    }
}

function escapeText(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function loadCatalogue(){try{const r=await fetch('https://dphbyjgibwxdycwmndke.supabase.co/rest/v1/store_products?select=*&active=eq.true&order=id',{headers:{apikey:'sb_publishable__qfqM6IVkC9usSa7tuCVeQ_cuGd-MV1'}});if(!r.ok)throw Error('Catalogue unavailable');const rows=await r.json();products.splice(0,products.length,...rows.map(p=>({id:Number(p.id),name:escapeText(p.name),category:escapeText(p.category),description:escapeText(p.description),image:/^https:\/\//i.test(p.image||'')||/^assets\/[\w.-]+$/.test(p.image||'')?escapeText(p.image):'assets/product-1.svg',price:Math.round(Number(p.price)*100),stock:p.stock,specs:Object.fromEntries([['Ingredients',p.ingredients],['Directions',p.instructions],['Warnings',p.warnings]].filter(x=>x[1]).map(([k,v])=>[k,escapeText(v)])),extraImages:(p.extra_images||[]).filter(x=>typeof x==='string'&&/^https:\/\//i.test(x)).map(escapeText),reviews:[]})));cart=cart.flatMap(i=>{const p=products.find(p=>p.id===i.id);return p&&p.stock>0?[{...p,quantity:Math.min(p.stock,Math.max(1,Number(i.quantity)||1))}]:[]});updateLocalStorage();renderProducts('all');updateCartUI();const match=location.hash.match(/^#product-(\d+)$/);if(match&&products.some(p=>p.id===Number(match[1])))openProductModal(Number(match[1]))}catch(e){productContainer.textContent='Catalogue temporarily unavailable. Please refresh.'}}
