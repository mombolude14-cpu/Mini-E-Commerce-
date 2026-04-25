import { formatCurrency } from '../utils/cartUtils.js';

export function renderOrdersPage() {
    const orders = JSON.parse(localStorage.getItem('abuni_orders') || '[]');

    if (orders.length === 0) {
        return `
            <main class="container products-section" style="max-width: 800px; margin: 0 auto; text-align: center;">
                <h1 class="section-title">Historique des Commandes</h1>
                <div class="product-card" style="padding: 3rem;">
                    <i class="fas fa-history" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                    <p>Aucune commande n'a été passée pour le moment.</p>
                </div>
            </main>
        `;
    }

    return `
        <main class="container products-section" style="max-width: 800px; margin: 0 auto;">
            <h1 class="section-title">Historique des Commandes</h1>
            <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                ${orders.reverse().map(order => `
                    <div class="product-card" style="padding: 1.5rem;">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem; margin-bottom: 1rem;">
                            <div>
                                <h3 style="font-size: 1.1rem; margin-bottom: 0.25rem;">Commande #${order.id}</h3>
                                <p style="font-size: 0.875rem; color: var(--text-secondary);">${new Date(order.date).toLocaleString('fr-FR')}</p>
                            </div>
                            <div style="text-align: right;">
                                <span style="font-weight: bold; color: var(--accent-primary); font-size: 1.25rem;">${formatCurrency(order.total)}</span>
                                <p style="font-size: 0.75rem; color: #10B981; font-weight: bold;"><i class="fas fa-check-circle"></i> Payé</p>
                            </div>
                        </div>
                        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                            ${order.items.map(item => `
                                <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
                                    <span>${item.name} x${item.quantity}</span>
                                    <span style="color: var(--text-secondary);">${formatCurrency(item.price * item.quantity)}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        </main>
    `;
}
