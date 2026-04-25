import { formatCurrency } from '../utils/cartUtils.js';

export function renderSidebarCart() {
    return `
        <div class="cart-overlay" id="cart-overlay"></div>
        <aside class="cart-sidebar" id="cart-sidebar">
            <div class="cart-header">
                <h2 class="cart-title font-bold">Votre Panier</h2>
                <button class="close-cart" id="close-cart-btn" aria-label="Fermer le panier">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="cart-items" id="cart-items-container">
                <!-- Cart items will be injected here -->
            </div>
            <div class="cart-footer">
                <div class="summary-row">
                    <span>Sous-total</span>
                    <span id="cart-subtotal">0 FCFA</span>
                </div>
                <div class="summary-row">
                    <span>Taxes (8%)</span>
                    <span id="cart-tax">0 FCFA</span>
                </div>
                <div class="summary-row">
                    <span>Livraison</span>
                    <span id="cart-shipping">0 FCFA</span>
                </div>
                <div class="summary-total">
                    <span>Total</span>
                    <span id="cart-total">0 FCFA</span>
                </div>
                <button class="btn btn-primary checkout-btn nav-action">Passer la commande</button>
            </div>
        </aside>
    `;
}

export function renderCartItems(items) {
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    if (items.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-basket" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>Votre panier est vide.</p>
                <button class="btn btn-primary" style="margin-top: 1rem;" id="continue-shopping-btn">Continuer vos achats</button>
            </div>
        `;
        return;
    }

    container.innerHTML = items.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${formatCurrency(item.price)}</div>
                <div class="cart-item-controls">
                    <button class="qty-btn qty-decrease" data-id="${item.id}">
                        <i class="fas fa-minus" style="font-size: 0.75rem;"></i>
                    </button>
                    <span class="item-qty">${item.quantity}</span>
                    <button class="qty-btn qty-increase" data-id="${item.id}">
                        <i class="fas fa-plus" style="font-size: 0.75rem;"></i>
                    </button>
                </div>
            </div>
            <button class="remove-btn" data-id="${item.id}" aria-label="Remove item">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
    `).join('');
}

export function updateCartTotals(totals) {
    const subtotalEl = document.getElementById('cart-subtotal');
    const taxEl = document.getElementById('cart-tax');
    const shippingEl = document.getElementById('cart-shipping');
    const totalEl = document.getElementById('cart-total');

    if (subtotalEl) subtotalEl.textContent = formatCurrency(totals.subtotal);
    if (taxEl) taxEl.textContent = formatCurrency(totals.tax);
    if (shippingEl) shippingEl.textContent = totals.shipping === 0 && totals.subtotal > 0 ? 'Gratuit' : formatCurrency(totals.shipping);
    if (totalEl) totalEl.textContent = formatCurrency(totals.total);
}

export function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    
    if (sidebar && overlay) {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
        
        // Prevent body scrolling when cart is open
        if (sidebar.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
}

export function closeCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    
    if (sidebar && overlay) {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}
