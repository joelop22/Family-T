// Product Database - Nutraceuticals
const products = [
    {
        id: 1,
        name: "Premium Whey Protein Isolate",
        category: "proteins",
        price: 4999,
        image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=400",
        rating: 4.8,
        description: "100% pure whey protein isolate for rapid muscle recovery. 25g protein per scoop with zero added sugar.",
        specs: {
            "Protein": "25g per serving",
            "BCAAs": "5.5g",
            "Servings": "30 scoops",
            "Flavor": "Double Rich Chocolate"
        },
        reviews: [
            { user: "Rahul S.", rating: 5, comment: "Mixes perfectly. The taste is amazing and no bloating!" },
            { user: "Priya M.", rating: 4, comment: "Great protein, but the tub is a bit too large to store." }
        ]
    },
    {
        id: 2,
        name: "Advanced Multivitamin Complex",
        category: "vitamins",
        price: 1299,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400",
        rating: 4.9,
        description: "A comprehensive daily multivitamin designed to bridge the nutrient gap and boost your immune system.",
        specs: {
            "Vitamins": "A, C, D3, E, K, B-Complex",
            "Minerals": "Zinc, Magnesium, Iron",
            "Form": "Vegan Capsules",
            "Quantity": "60 Capsules"
        },
        reviews: [
            { user: "Amit K.", rating: 5, comment: "Felt a noticeable increase in my energy levels throughout the day." }
        ]
    },
    {
        id: 3,
        name: "Omega-3 Fish Oil Extract",
        category: "wellness",
        price: 1499,
        image: "https://images.unsplash.com/photo-1550572017-edb94569ce0f?auto=format&fit=crop&q=80&w=400",
        rating: 4.7,
        description: "Triple-strength Omega-3 extracted from deep ocean fish for cardiovascular health and brain support.",
        specs: {
            "EPA": "600mg",
            "DHA": "400mg",
            "Purity": "Mercury-Free, Molecularly Distilled",
            "Quantity": "90 Softgels"
        },
        reviews: [
            { user: "Sanjana V.", rating: 5, comment: "No fishy burps at all. Very high quality product." }
        ]
    },
    {
        id: 4,
        name: "Vegan Plant Protein",
        category: "proteins",
        price: 3899,
        image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=400",
        rating: 4.6,
        description: "A blend of pea, brown rice, and quinoa protein. Perfectly formulated for the vegan athlete.",
        specs: {
            "Protein": "22g per serving",
            "Source": "Pea & Rice Blend",
            "Digestibility": "Contains Digestive Enzymes",
            "Flavor": "Vanilla Bean"
        },
        reviews: [
            { user: "Rajesh M.", rating: 4, comment: "Good taste for a plant protein. Blends well in smoothies." }
        ]
    },
    {
        id: 5,
        name: "Vitamin C + Zinc Gummies",
        category: "vitamins",
        price: 899,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400",
        rating: 4.8,
        description: "Delicious orange-flavored gummies packed with immune-boosting Vitamin C and Zinc.",
        specs: {
            "Vitamin C": "250mg",
            "Zinc": "10mg",
            "Sugar": "Low Sugar Formula",
            "Quantity": "60 Gummies"
        },
        reviews: [
            { user: "Neha G.", rating: 5, comment: "My kids love them, and I take them too. Very tasty!" }
        ]
    },
    {
        id: 6,
        name: "Ashwagandha KSM-66",
        category: "wellness",
        price: 1199,
        image: "https://images.unsplash.com/photo-1550572017-edb94569ce0f?auto=format&fit=crop&q=80&w=400",
        rating: 4.9,
        description: "Clinically proven Ashwagandha extract to reduce stress, improve sleep, and enhance vitality.",
        specs: {
            "Extract": "500mg KSM-66",
            "Withanolides": "5%",
            "Benefits": "Stress Relief, Sleep Support",
            "Quantity": "60 Veg Capsules"
        },
        reviews: [
            { user: "Vikram P.", rating: 5, comment: "Really helped me manage my anxiety levels naturally." }
        ]
    }
];

// State Management
let cart = JSON.parse(localStorage.getItem('vitality_cart')) || [];

// DOM Elements
const productContainer = document.getElementById('product-container');
const cartCountBadge = document.getElementById('cart-badge');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalAmount = document.getElementById('cart-total-amount');
const filters = document.querySelectorAll('.filter-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    updateCartUI();
    setupEventListeners();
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

    // Form Submission
    document.getElementById('checkout-form').addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('checkout-modal').classList.remove('active');
        document.getElementById('success-modal').classList.add('active');
        cart = [];
        updateLocalStorage();
        updateCartUI();
    });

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
    const filtered = category === 'all' 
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
                <i class="fa-solid fa-star"></i>
                <span style="color: var(--text-secondary); font-weight: 600;">${product.rating}</span>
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
    card.onclick = () => openProductModal(product.id);
    productContainer.appendChild(card);
}

// Add to Cart
window.addToCart = (id, event) => {
    if (event) event.stopPropagation();
    
    const product = products.find(p => p.id === id);
    const cartItem = cart.find(item => item.id === id);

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
    localStorage.setItem('vitality_cart', JSON.stringify(cart));
}

// Product Details Modal
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    currentProduct = product;
    const modal = document.getElementById('product-modal');
    const content = document.getElementById('modal-content');

    content.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center;">
            <div style="background: var(--bg-main); border-radius: 20px; padding: 2rem; display: flex; justify-content: center;">
                <img src="${product.image}" alt="${product.name}" style="max-width: 100%; border-radius: 16px;">
            </div>
            <div>
                <span style="text-transform: uppercase; color: var(--primary); font-weight: 700; font-size: 0.85rem; letter-spacing: 2px;">${product.category}</span>
                <h2 style="font-size: 2.2rem; margin: 1rem 0; color: var(--primary-dark);">${product.name}</h2>
                <div style="display: flex; align-items: center; gap: 0.5rem; color: #ffb800; font-size: 1.1rem; margin-bottom: 1.5rem;">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>
                    <span style="margin-left: 0.5rem; color: var(--text-secondary); font-size: 0.95rem;">${product.rating} (Verified Purchase)</span>
                </div>
                <p style="color: var(--text-secondary); font-size: 1.05rem; margin-bottom: 2rem; line-height: 1.7;">${product.description}</p>
                <div style="font-size: 2.2rem; font-weight: 800; margin-bottom: 2rem; color: var(--primary-dark);">${formatPriceDisplay(product.price)}</div>
                <button class="checkout-btn" onclick="addToCart(${product.id}); document.getElementById('product-modal').classList.remove('active');">Add to Cart</button>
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
        reviewsHtml += '</div>';
        container.innerHTML = reviewsHtml || '<p style="margin-top: 1rem; color: var(--text-secondary);">No reviews yet.</p>';
    }
}
