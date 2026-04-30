// Initialize cart
let cart = [];

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add animation class
            entry.target.classList.add('in-view');
            
            // For stagger items, add class to all children
            if (entry.target.classList.contains('stagger-container')) {
                const children = entry.target.querySelectorAll('.stagger-item');
                children.forEach(child => {
                    child.classList.add('in-view');
                });
            }
            
            // Stop observing this element
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Function to observe elements
function observeElements() {
    // Observe section headings
    document.querySelectorAll('.about h2, .projects h2, .shop h2, .cta-section h2, .consultation h2, .newsletter h2, .showroom h2').forEach(el => {
        el.classList.add('slide-up');
        observer.observe(el);
    });
    
    // Observe intro text
    document.querySelectorAll('.projects-intro, .shop-intro').forEach(el => {
        el.classList.add('slide-up');
        observer.observe(el);
    });
    
    // Observe about content
    document.querySelectorAll('.about-text, .about-image').forEach(el => {
        el.classList.add('slide-up');
        observer.observe(el);
    });
    
    // Observe project cards with stagger
    const projectsGrid = document.querySelector('.projects-grid');
    if (projectsGrid) {
        projectsGrid.classList.add('stagger-container');
        projectsGrid.querySelectorAll('.project-card').forEach(card => {
            card.classList.add('stagger-item', 'scale-up');
        });
        observer.observe(projectsGrid);
    }
    
    // Observe product cards with stagger
    const productsGrid = document.querySelector('.products-grid');
    if (productsGrid) {
        productsGrid.classList.add('stagger-container');
        productsGrid.querySelectorAll('.product-card').forEach(card => {
            card.classList.add('stagger-item', 'scale-up');
        });
        observer.observe(productsGrid);
    }
    
    // Observe CTA buttons
    document.querySelectorAll('.cta-button').forEach(btn => {
        btn.classList.add('slide-up');
        observer.observe(btn);
    });
    
    // Observe consultation form
    document.querySelectorAll('.consultation-form, .newsletter-form').forEach(form => {
        form.classList.add('slide-up');
        observer.observe(form);
    });
    
    // Observe showroom details
    document.querySelectorAll('.showroom-details').forEach(el => {
        el.classList.add('slide-up');
        observer.observe(el);
    });
}

// Add 'in-view' class styling
const style = document.createElement('style');
style.textContent = `
    .slide-up.in-view,
    .fade-in.in-view {
        opacity: 1 !important;
        transform: translateY(0) !important;
        animation: slideUp 0.8s ease-out forwards !important;
    }
    
    .scale-up.in-view {
        opacity: 1 !important;
        transform: scale(1) !important;
        animation: scaleUp 0.8s ease-out forwards !important;
    }
    
    .stagger-item.in-view {
        opacity: 1 !important;
        transform: translateY(0) !important;
        animation: staggerIn 0.6s ease-out forwards !important;
    }
    
    .glow-effect.in-view {
        animation: glow 1s ease-out forwards !important;
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', () => {
    // Start observing elements
    observeElements();
    const video = document.getElementById('heroVideo');
    const hero = document.getElementById('hero');
    
    if (video) {
        // Play video on page load
        video.play().catch(err => console.log('Autoplay blocked:', err));
        
        // Freeze at 10 seconds
        video.addEventListener('timeupdate', () => {
            if (video.currentTime >= 10) {
                video.pause();
                video.currentTime = 10;
                
                // Add frozen class for overlay fade effect
                if (!hero.classList.contains('frozen')) {
                    hero.classList.add('frozen');
                }
            }
        });
        
        // Fallback: pause at 10 seconds
        setTimeout(() => {
            if (video) {
                video.pause();
                video.currentTime = 10;
                if (!hero.classList.contains('frozen')) {
                    hero.classList.add('frozen');
                }
            }
        }, 10000);
    }

    // Load cart from localStorage
    loadCart();
});

// Toggle Cart Sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('active');
}

// Add to Cart
function addToCart(productName) {
    cart.push({
        name: productName,
        price: 0,
        quantity: 1
    });
    
    updateCartDisplay();
    alert(`${productName} added to cart!`);
}

// Update Cart Display
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const subtotal = document.getElementById('subtotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        subtotal.textContent = '$0.00';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        html += `<div class="cart-item">
            <span class="cart-item-name">${item.name}</span>
            <br>
            <span>Qty: ${item.quantity}</span>
        </div>`;
        total += item.price * item.quantity;
    });
    
    // Apply 20% discount
    const discount = total * 0.20;
    const finalTotal = total - discount;
    
    cartItems.innerHTML = html;
    subtotal.textContent = `$${finalTotal.toFixed(2)} (20% off applied)`;
    
    saveCart();
}

// Save Cart to localStorage
function saveCart() {
    localStorage.setItem('emporiumCart', JSON.stringify(cart));
}

// Load Cart from localStorage
function loadCart() {
    const saved = localStorage.getItem('emporiumCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartDisplay();
    }
}

// Proceed to Checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Redirect to checkout page
    window.location.href = 'checkout.html';
}

// Account Modal Functions
function openAccount() {
    const modal = document.getElementById('accountModal');
    modal.style.display = 'block';
}

function closeAccount() {
    const modal = document.getElementById('accountModal');
    modal.style.display = 'none';
}

function switchTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// Handle Sign In
function handleSignIn(event) {
    event.preventDefault();
    alert('Demo: Sign in functionality would be implemented with a backend.');
    closeAccount();
}

// Handle Sign Up
function handleSignUp(event) {
    event.preventDefault();
    alert('Demo: Account creation would be implemented with a backend.');
    closeAccount();
}

// Handle Consultation
function handleConsultationSubmit(event) {
    event.preventDefault();
    alert('Thank you for your consultation request! A sales representative will contact you shortly.');
    event.target.reset();
}

// Handle Newsletter
function handleNewsletterSubmit(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    alert(`Thank you for signing up! Check ${email} for your exclusive 20% discount code.`);
    event.target.reset();
}

// Smooth scroll to consultation
function scrollToConsultation() {
    const consultation = document.getElementById('consultation');
    if (consultation) {
        consultation.scrollIntoView({ behavior: 'smooth' });
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('accountModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Add account link click handler
document.addEventListener('DOMContentLoaded', () => {
    const accountLink = document.querySelector('.account-link');
    if (accountLink) {
        accountLink.addEventListener('click', (e) => {
            e.preventDefault();
            openAccount();
        });
    }
});

console.log('Emporium website fully loaded with scroll animations!');

// Re-observe elements if DOM changes
if (window.MutationObserver) {
    const mutationObserver = new MutationObserver(() => {
        observeElements();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
}
