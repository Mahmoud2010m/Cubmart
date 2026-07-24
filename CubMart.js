// --- 1. COHESIVE DARK MODE TOGGLE & SYNC ---
const darkModeToggle = document.getElementById('darkModeToggle');
const darkModeIcon = document.getElementById('darkModeIcon');
const darkModeText = document.getElementById('darkModeText');

function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        if (darkModeIcon) darkModeIcon.textContent = '☀️';
        if (darkModeText) darkModeText.textContent = 'Light Mode';
    } else {
        document.body.classList.remove('dark-mode');
        if (darkModeIcon) darkModeIcon.textContent = '🌙';
        if (darkModeText) darkModeText.textContent = 'Dark Mode';
    }
}

// Check saved theme on load (default to light if not set)
const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

// Handle clicking the toggle button
if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        const isCurrentlyDark = document.body.classList.contains('dark-mode');
        const newTheme = isCurrentlyDark ? 'light' : 'dark';
        
        localStorage.setItem('theme', newTheme);
        applyTheme(newTheme);
    });
}

// --- 2. SCROLL INTEGRATED FADE-IN ANIMATION ---
const revealElements = document.querySelectorAll('.reveal');

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(el => scrollObserver.observe(el));

// --- 3. MOUSE SPOTLIGHT EFFECT ---
const spotlightContainer = document.getElementById('heroSpotlight');
if (spotlightContainer) {
    spotlightContainer.addEventListener('mousemove', (e) => {
        const rect = spotlightContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        spotlightContainer.style.setProperty('--mouse-x', `${x}px`);
        spotlightContainer.style.setProperty('--mouse-y', `${y}px`);
    });
}

// --- 4. PRODUCT DATABASE ---
const homeProductsDb = {
    // Fashion
    "blue skirt": { id: 101, name: "Blue Skirt", price: 89, category: "Fashion", desc: "A versatile piece that pairs beautifully with casual and dressy tops." },
    "green shirt": { id: 102, name: "Green Shirt", price: 149, category: "Fashion", desc: "A fresh take on a classic staple for a modern look." },
    
    // Electronics
    "wireless headphones": { id: 201, name: "Wireless Headphones", price: 120, category: "Electronics", desc: "Immerse yourself in rich sound with noise-canceling technology." },
    "pulse smartwatch": { id: 202, name: "Pulse Smartwatch", price: 199, category: "Electronics", desc: "Track your day in style with premium wellness features." },

    // Shoes
    "leather shoes": { id: 301, name: "Leather Shoes", price: 79, category: "Shoes", desc: "Classic craftsmanship meets modern comfort for all-day wear." },
    "sneakers": { id: 302, name: "Sneakers", price: 249, category: "Shoes", desc: "A versatile pair that blends sporty style with everyday comfort." },

    // Accessories
    "velvet bloom": { id: 401, name: "Velvet Bloom", price: 64, category: "Accessories", desc: "A soft floral fragrance that feels elegant and uplifting." },

    // Fruits
    "organic strawberries": { id: 501, name: "Organic Strawberries", price: 4.99, category: "Fruits", desc: "Sweet, juicy, and packed with vitamins straight from the farm." },

    // Vegetables
    "fresh crunchy broccoli": { id: 601, name: "Fresh Crunchy Broccoli", price: 2.49, category: "Vegetables", desc: "Vibrant green crisp crowns full of health benefits and fiber." }
};

// --- 5. CART STATE & LOCAL STORAGE SYNC ---
// Reads from 'cubmart_cart' to match Checkout.js
let cart = JSON.parse(localStorage.getItem('cubmart_cart')) || JSON.parse(localStorage.getItem('cartItems')) || [];

function saveCart() {
    // Save to both keys so both CubMart and Checkout remain synchronized
    localStorage.setItem('cartItems', JSON.stringify(cart));
    localStorage.setItem('cubmart_cart', JSON.stringify(cart));
    updateCartUI();
}

function executeAddToCart(product) {
    const existingIndex = cart.findIndex(item => item.name.toLowerCase() === product.name.toLowerCase());
    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({
            id: product.id || Date.now(),
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }
    saveCart();
}

function removeFromCart(productName) {
    cart = cart.filter(item => item.name.toLowerCase() !== productName.toLowerCase());
    saveCart();
}

function updateQuantity(productName, change) {
    const item = cart.find(i => i.name.toLowerCase() === productName.toLowerCase());
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productName);
        } else {
            saveCart();
        }
    }
}

function updateCartUI() {
    const cartBadge = document.getElementById('cartBadge');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartTotalPrice = document.getElementById('cartTotalPrice');

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (cartBadge) {
        cartBadge.textContent = totalCount;
    }

    if (cartTotalPrice) {
        cartTotalPrice.textContent = `$${totalPrice.toFixed(2)}`;
    }

    if (cartItemsList) {
        if (cart.length === 0) {
            cartItemsList.innerHTML = `
                <div class="text-center py-5 text-muted">
                    <p class="fs-1">🛒</p>
                    <p class="mb-0 fw-semibold">Your cart is empty.</p>
                </div>
            `;
            return;
        }

        cartItemsList.innerHTML = cart.map(item => `
            <div class="card mb-3 p-2 shadow-sm">
                <div class="card-body p-2 d-flex align-items-center justify-content-between">
                    <div>
                        <h6 class="mb-1 fw-bold">${item.name}</h6>
                        <small class="text-muted">$${item.price} x ${item.quantity} = <strong>$${(item.price * item.quantity).toFixed(2)}</strong></small>
                    </div>
                    <div class="d-flex align-items-center gap-2">
                        <button class="btn btn-sm btn-outline-secondary px-2 py-0" onclick="updateQuantity('${item.name}', -1)">-</button>
                        <span class="fw-bold">${item.quantity}</span>
                        <button class="btn btn-sm btn-outline-secondary px-2 py-0" onclick="updateQuantity('${item.name}', 1)">+</button>
                        <button class="btn btn-sm btn-outline-danger ms-2 py-0 px-2" onclick="removeFromCart('${item.name}')">🗑️</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// --- 6. GLOBAL ACTION LISTENERS WITH DYNAMIC FALLBACK ---
function setupStoreActionListeners() {
    document.addEventListener('click', (e) => {
        const target = e.target;
        if (!target) return;

        const isCartBtn = target.classList.contains('add-to-cart-btn') || 
                          target.textContent.trim().toLowerCase() === 'add to cart' ||
                          target.closest('.add-to-cart-btn');

        if (isCartBtn) {
            e.preventDefault();
            const card = target.closest('.card') || target.closest('.product-card') || target.closest('.card-body');
            if (!card) return;

            const itemTitleElement = card.querySelector('.card-title') || card.querySelector('h5, h6, .fw-bold');
            if (!itemTitleElement) return;

            const itemTitle = itemTitleElement.textContent.trim();
            const lookupKey = itemTitle.toLowerCase();
            let productData = homeProductsDb[lookupKey];

            // Dynamic Fallback: Parse name and price from DOM if not in homeProductsDb
            if (!productData) {
                let price = 0;
                const priceElement = card.querySelector('.price, .text-primary, .fw-bold');
                if (priceElement) {
                    const priceText = priceElement.textContent.replace(/[^0-9.]/g, '');
                    price = parseFloat(priceText) || 0;
                }
                productData = {
                    id: Date.now(),
                    name: itemTitle,
                    price: price
                };
            }

            executeAddToCart(productData);
        }
    });
}

// --- 7. INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
    setupStoreActionListeners();
});

// --- HERO IMAGE AUTOMATIC CAROUSEL ---
const productPhotos = [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1200&q=80"
];

let productPhotoIndex = 0;
const heroProductImg = document.getElementById('heroImage');

if (heroProductImg) {
    setInterval(() => {
        heroProductImg.style.opacity = '0.2';
        setTimeout(() => {
            productPhotoIndex = (productPhotoIndex + 1) % productPhotos.length;
            heroProductImg.src = productPhotos[productPhotoIndex];
            heroProductImg.style.opacity = '1';
        }, 500);
    }, 5000);
}
// --- LOGOUT FUNCTIONALITY ---
const logoutBtn = document.getElementById('logoutBtn');

if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        const confirmLogout = confirm("Are you sure you want to log out?");
        if (confirmLogout) {
            // Clear cart & session data
            localStorage.removeItem('cubmart_cart');
            localStorage.removeItem('cartItems');
            localStorage.removeItem('user_session'); // If you store logged-in user info

            alert("Logged out successfully!");
            
            // Reload page or redirect
            window.location.reload();
        }
    });
}
// --- CONTACT FORM SUBMISSION HANDLER ---
const contactForm = document.getElementById('contactForm');
const contactAlert = document.getElementById('contactAlert');
const contactSubmitBtn = document.getElementById('contactSubmitBtn');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent page reload

        // Disable button to indicate processing
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.innerHTML = 'Sending...';

        // Simulate form processing delay
        setTimeout(() => {
            // Show success message
            if (contactAlert) {
                contactAlert.className = 'alert alert-success mb-3';
                contactAlert.textContent = 'Thank you for reaching out! Your message has been sent successfully.';
                contactAlert.classList.remove('d-none');
            }

            // Reset inputs & restore button
            contactForm.reset();
            contactSubmitBtn.disabled = false;
            contactSubmitBtn.innerHTML = 'Send Message';

            // Auto-hide alert after 5 seconds
            setTimeout(() => {
                if (contactAlert) contactAlert.classList.add('d-none');
            }, 5000);
        }, 1000);
    });
}
// --- SCROLL ANIMATION OBSERVER ---
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.reveal');

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.15 // Triggers when 15% of the element is visible
    });

    revealElements.forEach(element => scrollObserver.observe(element));
});