import { renderNavbar, updateCartBadge } from './layout/Navbar.js';
import { renderSidebarCart, renderCartItems, updateCartTotals, toggleCart, closeCart } from './layout/SidebarCart.js';
import { renderHomePage, renderProductList } from './pages/Home.js';
import { renderAboutPage } from './pages/About.js';
import { renderAdminPage } from './pages/Admin.js';
import { renderProfilePage } from './pages/Profile.js';
import { renderBrandsPage } from './pages/Brands.js';
import { renderOrdersPage } from './pages/Orders.js';
import { renderCheckoutModal } from './components/Checkout.js';
import { productStore } from './store/productStore.js';
import { cartStore } from './store/cartStore.js';
import { showNotification } from './utils/notificationUtils.js';

let currentPage = 'home';

// Initialize the application
async function initApp() {
    const app = document.getElementById('app');
    
    // 1. Render layout
    app.innerHTML = `
        ${renderNavbar()}
        <div id="page-content">
            ${renderHomePage()}
        </div>
        <footer style="padding: 2rem; text-align: center; border-top: 1px solid var(--border-color); margin-top: 4rem; color: var(--text-secondary); font-size: 0.9rem;">
            <p>&copy; 2026 Abuni - Tous droits réservés</p>
            <p style="margin-top: 0.5rem;">Développé par <span style="color: var(--accent-color); font-weight: 600;">LUDE MOMBO</span></p>
        </footer>
        ${renderSidebarCart()}
        ${renderCheckoutModal()}
    `;

    // 2. Setup event listeners
    setupEventListeners();
    setupSearch();

    // 3. Subscribe to stores
    cartStore.subscribe((items, totals) => {
        updateCartBadge(cartStore.getCartCount());
        renderCartItems(items);
        updateCartTotals(totals);
    });

    productStore.subscribe((products) => {
        if (currentPage === 'home') {
            renderProductList(products);
        } else if (currentPage === 'new') {
            renderProductList(products.slice(0, 3)); // Only show top 3 for New
        }
    });

    // 4. Initial render for cart state
    const initialCartData = cartStore.getCartData();
    updateCartBadge(cartStore.getCartCount());
    renderCartItems(initialCartData.items);
    updateCartTotals(initialCartData.totals);

    // 5. Load products
    await productStore.loadProducts();

    // 6. Initialize Theme
    const savedTheme = localStorage.getItem('abuni_theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        updateThemeIcon(true);
    }
}

function navigateTo(page) {
    currentPage = page;
    const content = document.getElementById('page-content');
    if (!content) return;

    if (page === 'home') {
        content.innerHTML = renderHomePage("Tous nos produits");
        renderProductList(productStore.products);
    } else if (page === 'new') {
        content.innerHTML = renderHomePage("Nouveautés");
        renderProductList(productStore.products.slice(0, 3)); // Show only first 3
    } else if (page === 'brands') {
        content.innerHTML = renderBrandsPage();
    } else if (page === 'orders') {
        content.innerHTML = renderOrdersPage();
    } else if (page === 'profile') {
        content.innerHTML = renderProfilePage();
    } else if (page === 'about') {
        content.innerHTML = renderAboutPage();
    } else if (page === 'admin') {
        content.innerHTML = renderAdminPage();
        
        // Setup Admin Form listener
        setTimeout(() => {
            const form = document.getElementById('add-product-form');
            if (form) {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const name = document.getElementById('prod-name').value;
                    const price = parseFloat(document.getElementById('prod-price').value);
                    const image = document.getElementById('prod-image').value;
                    const description = document.getElementById('prod-desc').value;

                    productStore.addProduct({ name, price, image, description });
                    showNotification('Produit ajouté avec succès !');
                    navigateTo('home');
                });
            }
        }, 100);
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateThemeIcon(isLight) {
    const themeIcon = document.querySelector('#theme-toggle-btn i');
    if (themeIcon) {
        if (isLight) {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        } else {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }
}

function setupEventListeners() {
    // Cart Toggle Events
    document.getElementById('cart-toggle-btn').addEventListener('click', toggleCart);
    document.getElementById('close-cart-btn').addEventListener('click', closeCart);
    document.getElementById('cart-overlay').addEventListener('click', closeCart);

    // Theme Toggle Event
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isLight = document.body.classList.toggle('light-theme');
            localStorage.setItem('abuni_theme', isLight ? 'light' : 'dark');
            updateThemeIcon(isLight);
        });
    }

    // Mobile Menu Toggle
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (hamburgerBtn && mobileMenu) {
        hamburgerBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const icon = hamburgerBtn.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }

    // Use event delegation for dynamic elements
    
    // Product Grid - Add to Cart
    document.getElementById('app').addEventListener('click', (e) => {
        // Add to cart button
        const addBtn = e.target.closest('.add-to-cart-btn');
        if (addBtn) {
            const productId = addBtn.dataset.id;
            const product = productStore.getProductById(productId);
            if (product) {
                cartStore.addToCart(product);
                showNotification(`${product.name} ajouté au panier !`);
            }
            return;
        }

        // Cart Item - Increase Quantity
        const increaseBtn = e.target.closest('.qty-increase');
        if (increaseBtn) {
            const productId = increaseBtn.dataset.id;
            const item = cartStore.items.find(i => i.id === productId);
            if (item) {
                cartStore.updateQuantity(productId, item.quantity + 1);
            }
            return;
        }

        // Cart Item - Decrease Quantity
        const decreaseBtn = e.target.closest('.qty-decrease');
        if (decreaseBtn) {
            const productId = decreaseBtn.dataset.id;
            const item = cartStore.items.find(i => i.id === productId);
            if (item && item.quantity > 1) {
                cartStore.updateQuantity(productId, item.quantity - 1);
            } else if (item && item.quantity === 1) {
                // Optionally remove if it goes below 1, or just do nothing
                // cartStore.removeFromCart(productId);
            }
            return;
        }

        // Cart Item - Remove
        const removeBtn = e.target.closest('.remove-btn');
        if (removeBtn) {
            const productId = removeBtn.dataset.id;
            cartStore.removeFromCart(productId);
            showNotification('Article retiré du panier', 'info');
            return;
        }

        // Continue Shopping Button (in empty cart)
        const continueBtn = e.target.closest('#continue-shopping-btn');
        if (continueBtn) {
            closeCart();
            return;
        }

        // Nav Links
        const navLink = e.target.closest('.nav-link');
        if (navLink) {
            e.preventDefault();
            const page = navLink.dataset.page;
            if (page) {
                navigateTo(page);
                closeCart();
                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobile-menu');
                const hamburgerBtn = document.getElementById('hamburger-btn');
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    hamburgerBtn.querySelector('i').classList.replace('fa-times', 'fa-bars');
                }
            }
            return;
        }

        // Nav Actions (Search, Profile, Checkout)
        const navAction = e.target.closest('.nav-action');
        if (navAction) {
            e.preventDefault();
            if (navAction.classList.contains('checkout-btn')) {
                if (cartStore.items.length === 0) {
                    showNotification('Votre panier est vide', 'info');
                    return;
                }
                closeCart();
                const overlay = document.getElementById('checkout-overlay');
                const modal = document.getElementById('checkout-modal');
                if (overlay && modal) {
                    overlay.style.display = 'block';
                    setTimeout(() => overlay.classList.add('active'), 10);
                    modal.style.display = 'block';
                }
            } else {
                showNotification('Fonctionnalité bientôt disponible', 'info');
            }
            return;
        }

        // Close Checkout Modal
        if (e.target.closest('#close-checkout-btn') || e.target.id === 'checkout-overlay') {
            const overlay = document.getElementById('checkout-overlay');
            const modal = document.getElementById('checkout-modal');
            if (overlay && modal) {
                overlay.classList.remove('active');
                setTimeout(() => {
                    overlay.style.display = 'none';
                    modal.style.display = 'none';
                }, 300);
            }
            return;
        }
    });
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            if (currentPage !== 'home') {
                navigateTo('home');
            }
            const filtered = productStore.products.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.description.toLowerCase().includes(query)
            );
            renderProductList(filtered);
        });
    }
}

// Handle Checkout Form Submission
    document.addEventListener('submit', (e) => {
        if (e.target.id === 'checkout-form') {
            e.preventDefault();
            // Simulate successful payment
            const currentCart = cartStore.getCartData();
            const newOrder = {
                id: Math.floor(Math.random() * 1000000),
                date: new Date().toISOString(),
                items: [...currentCart.items],
                total: currentCart.totals.total
            };

            // Save order to history
            const orders = JSON.parse(localStorage.getItem('abuni_orders') || '[]');
            orders.push(newOrder);
            localStorage.setItem('abuni_orders', JSON.stringify(orders));

            const overlay = document.getElementById('checkout-overlay');
            const modal = document.getElementById('checkout-modal');
            if (overlay && modal) {
                overlay.classList.remove('active');
                setTimeout(() => {
                    overlay.style.display = 'none';
                    modal.style.display = 'none';
                }, 300);
            }
            cartStore.items.forEach(item => cartStore.removeFromCart(item.id));
            localStorage.removeItem('abuni_items');
            e.target.reset();
            showNotification('Paiement réussi ! Commande enregistrée.', 'success');
            navigateTo('orders');
        }
    });

// Boot the app when DOM is fully loaded
document.addEventListener('DOMContentLoaded', initApp);
