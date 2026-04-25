import { renderProductCard } from '../components/ProductCard.js';

export function renderHomePage(title = "Boutique Abuni") {
    return `
        <main class="container products-section">
            <h1 class="section-title">${title}</h1>
            <div class="product-grid" id="product-grid">
                <!-- Skeletons or loading state could go here -->
                <div style="text-align: center; grid-column: 1 / -1; padding: 2rem;">
                    <i class="fas fa-spinner fa-spin" style="font-size: 2rem; color: var(--accent-primary);"></i>
                </div>
            </div>
        </main>
    `;
}

export function renderProductList(products) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    if (products.length === 0) {
        grid.innerHTML = '<p>Aucun produit trouvé.</p>';
        return;
    }

    grid.innerHTML = products.map(product => renderProductCard(product)).join('');
}
