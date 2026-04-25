import { renderRating } from './Rating.js';
import { formatCurrency } from '../utils/cartUtils.js';

export function renderProductCard(product) {
    return `
        <article class="product-card" data-id="${product.id}">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-name font-bold">${product.name}</h3>
                ${renderRating(product.rating)}
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${formatCurrency(product.price)}</span>
                    <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">
                        <i class="fas fa-cart-plus"></i> Ajouter
                    </button>
                </div>
            </div>
        </article>
    `;
}
