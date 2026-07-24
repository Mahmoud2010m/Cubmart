// Product Database - Expanded to 10 products per category (30 products total)
const products = [
    // === Fruits Category (IDs 1-10) ===
    { id: 1, name: "Apple", category: "Fruits", price: 20, stock: 15 },
    { id: 2, name: "Banana", category: "Fruits", price: 10, stock: 20 },
    { id: 3, name: "Orange", category: "Fruits", price: 15, stock: 25 },
    { id: 4, name: "Strawberry", category: "Fruits", price: 30, stock: 12 },
    { id: 5, name: "Mango", category: "Fruits", price: 40, stock: 8 },
    { id: 6, name: "Grape", category: "Fruits", price: 25, stock: 18 },
    { id: 7, name: "Watermelon", category: "Fruits", price: 50, stock: 6 },
    { id: 8, name: "Peach", category: "Fruits", price: 35, stock: 14 },
    { id: 9, name: "Pineapple", category: "Fruits", price: 45, stock: 10 },
    { id: 10, name: "Kiwi", category: "Fruits", price: 55, stock: 15 },

    // === Dairy Category (IDs 11-20) ===
    { id: 11, name: "Milk", category: "Dairy", price: 35, stock: 10 },
    { id: 12, name: "Cheese", category: "Dairy", price: 60, stock: 8 },
    { id: 13, name: "Yogurt", category: "Dairy", price: 12, stock: 30 },
    { id: 14, name: "Butter", category: "Dairy", price: 80, stock: 12 },
    { id: 15, name: "Cream", category: "Dairy", price: 45, stock: 15 },
    { id: 16, name: "Sour Cream", category: "Dairy", price: 25, stock: 20 },
    { id: 17, name: "Mozzarella", category: "Dairy", price: 70, stock: 10 },
    { id: 18, name: "Feta Cheese", category: "Dairy", price: 50, stock: 14 },
    { id: 19, name: "Milkshake", category: "Dairy", price: 30, stock: 16 },
    { id: 20, name: "Condensed Milk", category: "Dairy", price: 40, stock: 11 },

    // === Bakery Category (IDs 21-30) ===
    { id: 21, name: "Bread", category: "Bakery", price: 25, stock: 12 },
    { id: 22, name: "Cake", category: "Bakery", price: 90, stock: 5 },
    { id: 23, name: "Croissant", category: "Bakery", price: 15, stock: 25 },
    { id: 24, name: "Cupcake", category: "Bakery", price: 20, stock: 18 },
    { id: 25, name: "Muffin", category: "Bakery", price: 18, stock: 22 },
    { id: 26, name: "Cookie", category: "Bakery", price: 8, stock: 50 },
    { id: 27, name: "Bagel", category: "Bakery", price: 12, stock: 30 },
    { id: 28, name: "Donut", category: "Bakery", price: 14, stock: 24 },
    { id: 29, name: "Pancake", category: "Bakery", price: 22, stock: 15 },
    { id: 30, name: "Waffle", category: "Bakery", price: 26, stock: 12 }
];

let cart = [];

// Initialize Page
document.addEventListener("DOMContentLoaded", () => {
    const savedCart = localStorage.getItem('cubmart_cart');
    
    if (savedCart) {
        cart = JSON.parse(savedCart);
        if (cart.length > 0) {
            // Render the receipt immediately for items added from the homepage
            displayReceipt(cart);
            return;
        }
    }
    
    // If the cart is empty, show empty state message and Fast Shopping option
    displayEmptyState();
});

// Display empty state layout
function displayEmptyState() {
    const itemsContainer = document.getElementById("receipt-items");
    const summaryContainer = document.getElementById("receipt-summary");
    const actionsContainer = document.getElementById("receipt-actions");

    if (itemsContainer) {
        itemsContainer.innerHTML = `
            <div class="text-center py-4">
                <span class="fs-1">🛒</span>
                <h5 class="mt-3 fw-bold">Your cart is empty</h5>
                <p class="text-muted small">Go back to the homepage to add products, or try our interactive Fast Shopping helper below!</p>
            </div>
        `;
    }
    if (summaryContainer) summaryContainer.innerHTML = "";
    
    if (actionsContainer) {
        actionsContainer.classList.remove("d-none");
        const primaryBtn = actionsContainer.querySelector(".btn-primary");
        if (primaryBtn) {
            primaryBtn.textContent = "Start Fast Shopping";
            primaryBtn.setAttribute("onclick", "startFastShopping()");
        }
    }
}

// ----------------------------------------------------
// JOURNEY A: Fast Shopping Flow (Prompt-Based)
// ----------------------------------------------------
function startFastShopping() {
    cart = []; 
    let continueShopping = true;

    while (continueShopping) {
        const categoryInput = prompt(`Choose a Category:\n1- Fruits\n2- Dairy\n3- Bakery\n\n(Click Cancel to Exit)`);
        
        if (categoryInput === null) {
            break;
        }

        const categoryChoice = Number(categoryInput);
        let category = "";
        if (categoryChoice === 1) category = "Fruits";
        else if (categoryChoice === 2) category = "Dairy";
        else if (categoryChoice === 3) category = "Bakery";

        if (!category) {
            alert("Invalid choice! Please select 1, 2, or 3.");
            continue;
        }

        const filteredProducts = products.filter(p => p.category === category);
        let productOptions = `Available products in ${category}:\n`;
        filteredProducts.forEach((p, index) => {
            productOptions += `${index + 1}- ${p.name} (${p.price} EGP) - Stock: ${p.stock}\n`;
        });

        const productInput = prompt(`${productOptions}\nSelect product number (or Click Cancel to go back):`);
        if (productInput === null) continue;

        const productIndex = Number(productInput) - 1;
        if (productIndex < 0 || productIndex >= filteredProducts.length) {
            alert("Invalid product selection!");
            continue;
        }

        const selectedProduct = filteredProducts[productIndex];

        if (selectedProduct.stock <= 0) {
            alert("Sorry, this item is out of stock!");
            continue;
        }

        const quantityInput = prompt(`How many ${selectedProduct.name}s would you like? (Available stock: ${selectedProduct.stock})`);
        if (quantityInput === null) continue;

        const quantity = Number(quantityInput);
        if (isNaN(quantity) || quantity <= 0) {
            alert("Please enter a valid positive number!");
            continue;
        }

        if (quantity > selectedProduct.stock) {
            alert(`We only have ${selectedProduct.stock} items left in stock.`);
            continue;
        }

        selectedProduct.stock -= quantity;
        const existingItem = cart.find(item => item.id === selectedProduct.id);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ ...selectedProduct, quantity });
        }

        alert(`${quantity}x ${selectedProduct.name} added to cart!`);
        
        const keepShoppingInput = prompt("Do you want to continue shopping? (yes/no)").toLowerCase();
        if (keepShoppingInput !== "yes" && keepShoppingInput !== "y") {
            continueShopping = false;
        }
    }

    if (cart.length > 0) {
        localStorage.setItem('cubmart_cart', JSON.stringify(cart));
        displayReceipt(cart);
    } else {
        displayEmptyState();
    }
}

// ----------------------------------------------------
// JOURNEY B: Dynamic Receipt Display
// ----------------------------------------------------
function displayReceipt(cartItems) {
    const itemsContainer = document.getElementById("receipt-items");
    const summaryContainer = document.getElementById("receipt-summary");
    const actionsContainer = document.getElementById("receipt-actions");

    if (!itemsContainer || !summaryContainer || !actionsContainer) return;

    itemsContainer.innerHTML = "";
    let subtotal = 0;

    cartItems.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const row = document.createElement("div");
        row.className = "d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom border-light";
        row.innerHTML = `
            <div>
                <h6 class="mb-0 fw-semibold text-dark">${item.name}</h6>
                <small class="text-muted">${item.quantity} x ${item.price.toFixed(2)} EGP</small>
            </div>
            <span class="fw-bold text-dark">${itemTotal.toFixed(2)} EGP</span>
        `;
        itemsContainer.appendChild(row);
    });

    const discount = subtotal > 150 ? subtotal * 0.10 : 0; 
    const taxRate = 0.14; 
    const taxableAmount = subtotal - discount;
    const tax = taxableAmount * taxRate;
    const finalTotal = taxableAmount + tax;

    summaryContainer.innerHTML = `
        <div class="d-flex justify-content-between text-muted mb-1">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)} EGP</span>
        </div>
        ${discount > 0 ? `
        <div class="d-flex justify-content-between text-success mb-1">
            <span>Discount (10%):</span>
            <span>-${discount.toFixed(2)} EGP</span>
        </div>` : ''}
        <div class="d-flex justify-content-between text-muted mb-2">
            <span>Tax (14%):</span>
            <span>${tax.toFixed(2)} EGP</span>
        </div>
        <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top border-dark-subtle">
            <h5 class="fw-bold mb-0">Final Total:</h5>
            <h4 class="fw-bold text-success mb-0">${finalTotal.toFixed(2)} EGP</h4>
        </div>
    `;

    const primaryBtn = actionsContainer.querySelector(".btn-primary");
    if (primaryBtn) {
        primaryBtn.textContent = "Place a New Order";
        primaryBtn.setAttribute("onclick", "handleRestartChoice(true)");
    }

    actionsContainer.classList.remove("d-none");
}

function handleRestartChoice(shouldRestart) {
    localStorage.removeItem('cubmart_cart');
    
    if (shouldRestart) {
        startFastShopping();
    } else {
        alert("Thank you for shopping at CubMart!");
        window.location.href = "CubMart.html";
    }
}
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

        // Initialize state from localStorage
        const savedTheme = localStorage.getItem('theme') || 'light';
        applyTheme(savedTheme);

        // Toggle state and save
        darkModeToggle.addEventListener('click', () => {
            const isCurrentlyDark = document.body.classList.contains('dark-mode');
            const newTheme = isCurrentlyDark ? 'light' : 'dark';
            
            localStorage.setItem('theme', newTheme);
            applyTheme(newTheme);
        });
    function handleRestartChoice(shouldRestart) {
    // Clear both localStorage keys to ensure cart counter resets across all pages
    localStorage.removeItem('cubmart_cart');
    localStorage.removeItem('cartItems');
    
    if (shouldRestart) {
        startFastShopping();
    } else {
        alert("Thank you for shopping at CubMart!");
        window.location.href = "CubMart.html";
    }
}