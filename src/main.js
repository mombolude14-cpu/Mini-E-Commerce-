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
import { userStore } from './store/userStore.js';
import { showNotification } from './utils/notificationUtils.js';

let currentPage = 'home';

// Initialize the application
async function initApp() {
    const app = document.getElementById('app');
    
    // 1. Render layout
    app.innerHTML = `
        <div id="navbar-container">${renderNavbar(userStore.user)}</div>
        <div id="page-content">
            ${renderHomePage()}
        </div>
        <footer style="padding: 2rem; text-align: center; border-top: 1px solid var(--border-color); margin-top: 4rem; color: var(--text-secondary); font-size: 0.9rem;">
            <p>&copy; 2026 Abuni - Tous droits réservés</p>
            <p style="margin-top: 0.5rem;">Développé par <span style="color: var(--accent-primary); font-weight: 600;">LUDE MOMBO</span></p>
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

    userStore.subscribe((user) => {
        const navContainer = document.getElementById('navbar-container');
        if (navContainer) {
            navContainer.innerHTML = renderNavbar(user);
            setupEventListeners(); // Re-attach listeners for dynamic navbar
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
        content.innerHTML = renderBrandsPage(productStore.products);
    } else if (page === 'orders') {
        content.innerHTML = renderOrdersPage();
    } else if (page === 'profile') {
        content.innerHTML = renderProfilePage();
        
        // Setup Profile Handlers
        setTimeout(() => {
            const profileForm = document.getElementById('profile-form');
            const passwordForm = document.getElementById('password-form');
            const avatarUpload = document.getElementById('avatar-upload');
            const avatarDisplay = document.getElementById('profile-avatar-display');

            if (avatarUpload) {
                avatarUpload.addEventListener('change', (e) => {
                    const file = e.target.files[0];
                    if (file) {
                        const reader = new FileReader();
                        reader.onload = (event) => {
                            const avatarData = event.target.result;
                            userStore.updateProfile({ avatar: avatarData });
                            avatarDisplay.innerHTML = `<img src="${avatarData}" style="width: 100%; height: 100%; object-fit: cover;">`;
                            showNotification('Photo de profil mise à jour !');
                        };
                        reader.readAsDataURL(file);
                    }
                });
            }

            if (profileForm) {
                profileForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const name = document.getElementById('user-name').value;
                    const email = document.getElementById('user-email').value;
                    const phone = document.getElementById('user-phone').value;
                    const role = document.getElementById('user-role').value;

                    userStore.updateProfile({ name, email, phone, role });
                    showNotification('Profil mis à jour avec succès !');
                });
            }

            if (passwordForm) {
                passwordForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const oldPass = document.getElementById('old-pass').value;
                    const newPass = document.getElementById('new-pass').value;

                    if (oldPass === userStore.user.password) {
                        userStore.updatePassword(newPass);
                        showNotification('Mot de passe changé !', 'success');
                        passwordForm.reset();
                    } else {
                        showNotification('Ancien mot de passe incorrect', 'error');
                    }
                });
            }

            const paymentMethodsForm = document.getElementById('payment-methods-form');
            if (paymentMethodsForm) {
                paymentMethodsForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const momoNumber = document.getElementById('user-momo').value;
                    const airtelNumber = document.getElementById('user-airtel').value;
                    const bankAccount = document.getElementById('user-bank').value;

                    userStore.updateProfile({ momoNumber, airtelNumber, bankAccount });
                    showNotification('Modes de paiement mis à jour !');
                });
            }
        }, 100);
    } else if (page === 'about') {
        content.innerHTML = renderAboutPage();
    } else if (page === 'admin') {
        content.innerHTML = renderAdminPage(productStore.products);
        
        // Setup Admin Handlers
        setTimeout(() => {
            const form = document.getElementById('add-product-form');
            const fileInput = document.getElementById('prod-image-file');
            const imageDataInput = document.getElementById('prod-image-data');
            const fileNameDisplay = document.getElementById('file-name-display');
            const previewContainer = document.getElementById('image-preview-container');
            const previewImage = document.getElementById('image-preview');
            const cancelEditBtn = document.getElementById('cancel-edit-btn');
            const formTitle = document.getElementById('admin-form-title');
            const submitBtn = document.getElementById('submit-product-btn');

            if (!form) return;

            // Handle Image Upload
            fileInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    fileNameDisplay.textContent = file.name;
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        imageDataInput.value = event.target.result;
                        previewImage.src = event.target.result;
                        previewContainer.style.display = 'block';
                    };
                    reader.readAsDataURL(file);
                }
            });

            // Handle Form Submit (Add/Update)
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const id = document.getElementById('prod-id').value;
                const name = document.getElementById('prod-name').value;
                const brand = document.getElementById('prod-brand').value;
                const price = parseFloat(document.getElementById('prod-price').value);
                const image = imageDataInput.value || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500';
                const description = document.getElementById('prod-desc').value;

                if (id) {
                    productStore.updateProduct(id, { name, brand, price, image, description });
                    showNotification('Produit mis à jour !');
                } else {
                    productStore.addProduct({ name, brand, price, image, description });
                    showNotification('Produit ajouté avec succès !');
                }
                
                resetAdminForm();
                navigateTo('admin'); // Refresh list
            });

            // Handle Edit/Delete Button Clicks
            const adminProductList = document.getElementById('admin-product-list');
            adminProductList.addEventListener('click', (e) => {
                const editBtn = e.target.closest('.edit-product-btn');
                const deleteBtn = e.target.closest('.delete-product-btn');

                if (editBtn) {
                    const id = editBtn.dataset.id;
                    const product = productStore.getProductById(id);
                    if (product) {
                        fillFormForEdit(product);
                    }
                }

                if (deleteBtn) {
                    const id = deleteBtn.dataset.id;
                    if (confirm('Voulez-vous vraiment supprimer ce produit ?')) {
                        productStore.deleteProduct(id);
                        showNotification('Produit supprimé', 'info');
                        navigateTo('admin'); // Refresh list
                    }
                }
            });

            cancelEditBtn.addEventListener('click', resetAdminForm);

            function fillFormForEdit(product) {
                document.getElementById('prod-id').value = product.id;
                document.getElementById('prod-name').value = product.name;
                document.getElementById('prod-brand').value = product.brand || '';
                document.getElementById('prod-price').value = product.price;
                document.getElementById('prod-desc').value = product.description;
                imageDataInput.value = product.image;
                
                previewImage.src = product.image;
                previewContainer.style.display = 'block';
                fileNameDisplay.textContent = "Image actuelle conservée";
                
                formTitle.textContent = "Modifier le Produit";
                submitBtn.textContent = "Mettre à jour le produit";
                cancelEditBtn.style.display = 'block';
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }

            function resetAdminForm() {
                form.reset();
                document.getElementById('prod-id').value = '';
                imageDataInput.value = '';
                previewContainer.style.display = 'none';
                fileNameDisplay.textContent = "Choisir une image ou glisser-déposer";
                formTitle.textContent = "Ajouter un Produit";
                submitBtn.textContent = "Enregistrer le produit";
                cancelEditBtn.style.display = 'none';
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

                    // Pre-fill numbers from profile
                    const momoInput = document.getElementById('checkout-momo-number');
                    const airtelInput = document.getElementById('checkout-airtel-number');
                    if (momoInput) momoInput.value = userStore.user.momoNumber || '';
                    if (airtelInput) airtelInput.value = userStore.user.airtelNumber || '';
                }
            } else {
                showNotification('Fonctionnalité bientôt disponible', 'info');
            }
            return;
        }

        // Checkout Payment Tabs
        const paymentTab = e.target.closest('.payment-tab');
        if (paymentTab) {
            const method = paymentTab.dataset.method;
            const tabs = document.querySelectorAll('.payment-tab');
            const cardFields = document.getElementById('card-fields');
            const momoFields = document.getElementById('momo-fields');
            const airtelFields = document.getElementById('airtel-fields');

            tabs.forEach(t => {
                t.classList.remove('active');
                t.style.border = '1px solid var(--border-color)';
                t.style.background = 'var(--bg-main)';
                t.style.color = 'var(--text-secondary)';
            });

            paymentTab.classList.add('active');
            paymentTab.style.border = '1px solid var(--accent-primary)';
            paymentTab.style.background = 'rgba(59, 130, 246, 0.1)';
            paymentTab.style.color = 'var(--text-main)';

            cardFields.style.display = method === 'card' ? 'block' : 'none';
            momoFields.style.display = method === 'momo' ? 'block' : 'none';
            airtelFields.style.display = method === 'airtel' ? 'block' : 'none';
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
